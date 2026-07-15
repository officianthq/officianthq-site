export const prerender = false;

import type { APIRoute } from "astro";
import { createClient } from "@supabase/supabase-js";

const GITHUB_OWNER = "officianthq";
const GITHUB_REPO = "officianthq-site";
const GITHUB_BRANCH = "main";

function toBase64(str: string) {
  return Buffer.from(str, "utf-8").toString("base64");
}

function buildFrontmatter(input: {
  title: string;
  description: string;
  pubDate: string;
  category: string;
  product: string;
}) {
  const iso = new Date(input.pubDate).toISOString().slice(0, 10);
  return `---
title: ${JSON.stringify(input.title)}
description: ${JSON.stringify(input.description)}
pubDate: ${iso}
category: ${input.category}
product: ${input.product}
---

`;
}

async function verifyAdmin(request: Request) {
  const authHeader = request.headers.get("Authorization") || "";
  const token = authHeader.replace(/^Bearer\s+/i, "");
  const supabaseUrl = import.meta.env.PUBLIC_SUPABASE_URL;
  const anonKey = import.meta.env.PUBLIC_SUPABASE_ANON_KEY;
  if (!token || !supabaseUrl || !anonKey) return false;
  const supabase = createClient(supabaseUrl, anonKey, {
    global: { headers: { Authorization: `Bearer ${token}` } },
  });
  const { data, error } = await supabase.auth.getUser(token);
  return !error && !!data?.user;
}

function parseFrontmatter(content: string) {
  const titleMatch = content.match(/title:\s*"(.*?)"/);
  const dateMatch = content.match(/pubDate:\s*(\S+)/);
  const categoryMatch = content.match(/category:\s*(\S+)/);
  return {
    title: titleMatch?.[1] || "(untitled)",
    pubDate: dateMatch?.[1] || null,
    category: categoryMatch?.[1] || null,
  };
}

export const GET: APIRoute = async ({ request }) => {
  const ok = await verifyAdmin(request);
  if (!ok) return new Response(JSON.stringify({ error: "Not authenticated" }), { status: 401 });

  const githubToken = import.meta.env.GITHUB_TOKEN;
  if (!githubToken) {
    return new Response(JSON.stringify({ error: "GITHUB_TOKEN is not configured" }), { status: 500 });
  }

  try {
    const listUrl = `https://api.github.com/repos/${GITHUB_OWNER}/${GITHUB_REPO}/contents/src/content/blog`;
    const listRes = await fetch(listUrl, {
      headers: { Authorization: `Bearer ${githubToken}`, Accept: "application/vnd.github+json" },
    });
    if (!listRes.ok) throw new Error(`GitHub list failed: ${listRes.status}`);
    const files: any[] = await listRes.json();
    const mdFiles = files.filter((f) => f.name.endsWith(".md"));

    // Sort by filename mtime isn't available from this endpoint cheaply; instead read
    // frontmatter for the most recently added files (GitHub returns them in tree order,
    // so we just take a reasonable sample and sort by pubDate client-side).
    const sample = mdFiles.slice(-40);
    const results = await Promise.all(
      sample.map(async (f) => {
        try {
          const fileRes = await fetch(f.url, {
            headers: { Authorization: `Bearer ${githubToken}`, Accept: "application/vnd.github+json" },
          });
          const fileJson = await fileRes.json();
          const content = Buffer.from(fileJson.content, "base64").toString("utf-8");
          const fm = parseFrontmatter(content);
          return { slug: f.name.replace(/\.md$/, ""), ...fm };
        } catch {
          return null;
        }
      })
    );
    const now = new Date();
    const items = results
      .filter(Boolean)
      .filter((r: any) => r.pubDate)
      .sort((a: any, b: any) => new Date(b.pubDate).getTime() - new Date(a.pubDate).getTime())
      .slice(0, 15)
      .map((r: any) => ({ ...r, scheduled: new Date(r.pubDate) > now }));

    return new Response(JSON.stringify({ items }), { status: 200 });
  } catch (err: any) {
    return new Response(JSON.stringify({ error: err.message || "Unknown error" }), { status: 500 });
  }
};

export const POST: APIRoute = async ({ request }) => {
  try {
    // 1. Verify the caller is the logged-in admin via their Supabase session token.
    const authHeader = request.headers.get("Authorization") || "";
    const token = authHeader.replace(/^Bearer\s+/i, "");
    const supabaseUrl = import.meta.env.PUBLIC_SUPABASE_URL;
    const anonKey = import.meta.env.PUBLIC_SUPABASE_ANON_KEY;
    if (!token || !supabaseUrl || !anonKey) {
      return new Response(JSON.stringify({ error: "Not authenticated" }), { status: 401 });
    }
    const supabase = createClient(supabaseUrl, anonKey, {
      global: { headers: { Authorization: `Bearer ${token}` } },
    });
    const { data: userData, error: userError } = await supabase.auth.getUser(token);
    if (userError || !userData?.user) {
      return new Response(JSON.stringify({ error: "Invalid session" }), { status: 401 });
    }

    // 2. Read and validate the article payload.
    const body = await request.json();
    const { title, slug, description, category, product, pubDate, body: markdown } = body;
    if (!title || !slug || !description || !category || !product || !pubDate || !markdown) {
      return new Response(JSON.stringify({ error: "Missing required fields" }), { status: 400 });
    }
    const safeSlug = String(slug).toLowerCase().replace(/[^a-z0-9-]/g, "");
    if (!safeSlug) {
      return new Response(JSON.stringify({ error: "Invalid slug" }), { status: 400 });
    }

    // 3. Commit the new markdown file to GitHub via the Contents API.
    const githubToken = import.meta.env.GITHUB_TOKEN;
    if (!githubToken) {
      return new Response(
        JSON.stringify({ error: "GITHUB_TOKEN is not configured on the server" }),
        { status: 500 }
      );
    }
    const fileContent = buildFrontmatter({ title, description, pubDate, category, product }) + markdown;
    const path = `src/content/blog/${safeSlug}.md`;
    const apiUrl = `https://api.github.com/repos/${GITHUB_OWNER}/${GITHUB_REPO}/contents/${path}`;

    const commitRes = await fetch(apiUrl, {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${githubToken}`,
        Accept: "application/vnd.github+json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        message: `Publish article: ${title}`,
        content: toBase64(fileContent),
        branch: GITHUB_BRANCH,
      }),
    });

    if (!commitRes.ok) {
      const errText = await commitRes.text();
      return new Response(JSON.stringify({ error: `GitHub commit failed: ${errText}` }), { status: 502 });
    }

    // 4. Trigger a Vercel deploy so the new/scheduled article gets picked up.
    const deployHook = import.meta.env.VERCEL_DEPLOY_HOOK_URL;
    if (deployHook) {
      await fetch(deployHook, { method: "POST" }).catch(() => {});
    }

    return new Response(JSON.stringify({ ok: true, slug: safeSlug }), { status: 200 });
  } catch (err: any) {
    return new Response(JSON.stringify({ error: err.message || "Unknown error" }), { status: 500 });
  }
};

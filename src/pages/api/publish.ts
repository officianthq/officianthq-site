export const prerender = false;

import type { APIRoute } from "astro";
import { createClient } from "@supabase/supabase-js";
import { getCollection } from "astro:content";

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

const PAGE_SIZE = 20;

export const GET: APIRoute = async ({ request, url }) => {
  const ok = await verifyAdmin(request);
  if (!ok) return new Response(JSON.stringify({ error: "Not authenticated" }), { status: 401 });

  try {
    // Read straight from the local content collection — every article, every field,
    // no GitHub API rate limits and no arbitrary sampling. This route runs server-side
    // in the deployed function, so the collection is always the exact set of files that
    // shipped with the current deploy.
    const posts = await getCollection("blog");
    const now = new Date();

    const filterParam = (url.searchParams.get("filter") || "all").toLowerCase();
    const page = Math.max(1, parseInt(url.searchParams.get("page") || "1", 10) || 1);

    let all = posts
      .map((p) => ({
        slug: p.id,
        title: p.data.title,
        pubDate: p.data.pubDate.toISOString(),
        category: p.data.category,
        scheduled: p.data.pubDate > now,
      }))
      .sort((a, b) => new Date(b.pubDate).getTime() - new Date(a.pubDate).getTime());

    if (filterParam === "scheduled") all = all.filter((p) => p.scheduled);
    if (filterParam === "published") all = all.filter((p) => !p.scheduled);

    const total = all.length;
    const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
    const safePage = Math.min(page, totalPages);
    const start = (safePage - 1) * PAGE_SIZE;
    const items = all.slice(start, start + PAGE_SIZE);

    return new Response(
      JSON.stringify({ items, total, page: safePage, totalPages, pageSize: PAGE_SIZE }),
      { status: 200 }
    );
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

    let existingSha: string | undefined; const existingRes = await fetch(`${apiUrl}?ref=${GITHUB_BRANCH}`, { headers: { Authorization: `Bearer ${githubToken}`, Accept: "application/vnd.github+json" } }); if (existingRes.ok) { const existing = await existingRes.json(); if (existing && typeof existing.sha === "string") existingSha = existing.sha; } else if (existingRes.status !== 404) { const errText = await existingRes.text(); return new Response(JSON.stringify({ error: `GitHub lookup failed: ${errText}` }), { status: 502 }); } const commitRes = await fetch(apiUrl, {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${githubToken}`,
        Accept: "application/vnd.github+json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        message: existingSha ? `Update article: ${title}` : `Publish article: ${title}`,
        content: toBase64(fileContent),
        branch: GITHUB_BRANCH, ...(existingSha ? { sha: existingSha } : {}),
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

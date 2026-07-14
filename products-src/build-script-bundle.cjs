const { Document, Packer, Paragraph, TextRun, HeadingLevel, AlignmentType, PageBreak, BorderStyle } = require("docx");
const fs = require("fs");

const US_LETTER = { width: 12240, height: 15840 };
const PURPLE = "7C5CBF";

function h1(text) {
  return new Paragraph({ text, heading: HeadingLevel.HEADING_1, spacing: { before: 400, after: 200 } });
}
function h2(text) {
  return new Paragraph({ text, heading: HeadingLevel.HEADING_2, spacing: { before: 300, after: 150 } });
}
function p(text, opts = {}) {
  return new Paragraph({ children: [new TextRun({ text, ...opts })], spacing: { after: 160 } });
}
function italic(text) {
  return new Paragraph({ children: [new TextRun({ text, italics: true })], spacing: { after: 160 } });
}
function pageBreak() {
  return new Paragraph({ children: [new PageBreak()] });
}
function rule() {
  return new Paragraph({ text: "", border: { bottom: { color: "CCCCCC", space: 1, style: BorderStyle.SINGLE, size: 6 } }, spacing: { after: 300 } });
}

function scriptSection(title, subtitle, lines) {
  const out = [pageBreak(), h1(title), italic(subtitle), rule()];
  for (const [label, text] of lines) {
    if (label) out.push(new Paragraph({ children: [new TextRun({ text: label, bold: true })], spacing: { before: 200, after: 60 } }));
    out.push(italic(text));
  }
  return out;
}

const cover = [
  new Paragraph({ text: "", spacing: { before: 2000 } }),
  new Paragraph({ text: "The Wedding Ceremony Script Bundle", heading: HeadingLevel.TITLE, alignment: AlignmentType.CENTER }),
  new Paragraph({ children: [new TextRun({ text: "6 Complete Ceremony Scripts for First-Time Officiants", italics: true, size: 28 })], alignment: AlignmentType.CENTER, spacing: { before: 200, after: 400 } }),
  new Paragraph({ children: [new TextRun({ text: "Officiant HQ", bold: true, size: 24, color: PURPLE })], alignment: AlignmentType.CENTER }),
  pageBreak(),
  h1("How to Use This Bundle"),
  p("Each script below is complete and ready to read word-for-word, or you can freely edit any section. Wherever you see [Partner A] or [Partner B], replace it with the couple's actual names."),
  p("Not sure which script fits? Start with the personalization worksheet at the end of this document — five minutes with the couple will point you to the right style."),
  p("Every script includes: an opening, a reflection on the couple, the declaration of intent, space for vows, a ring exchange, and a pronouncement. Swap sections between scripts freely — that's what the Mix-and-Match Library (also at the end) is for."),
];

const script1 = scriptSection(
  "Script 1: Classic Traditional",
  "Non-denominational · approx. 18-20 minutes · formal tone",
  [
    ["OPENING", "Welcome, everyone. Please, be seated. We are gathered here today, surrounded by family and friends, to witness and celebrate the union of [Partner A] and [Partner B] in marriage."],
    ["", "Marriage is a solemn and joyful institution, not to be entered into lightly, but thoughtfully and with a full understanding of the trust, love, and respect it requires. [Partner A] and [Partner B] come before you today, having found in each other a partner worthy of that trust."],
    ["REFLECTION", "I have had the privilege of knowing [Partner A] and [Partner B] for [X years], and in that time I have watched a friendship deepen into a partnership, and a partnership deepen into the kind of love that stands here today, ready to be spoken aloud in front of everyone who matters most."],
    ["", "Love, at its best, is not simply a feeling but a daily decision — to be patient, to be kind, to forgive quickly, and to choose one another again and again, through all that life brings."],
    ["CHARGE TO THE COUPLE", "[Partner A] and [Partner B], as you enter into this covenant, I charge you to remember this day — not only the joy of it, but the promise. Let your marriage be a refuge for each other, a place of honesty, patience, and unwavering support."],
    ["DECLARATION OF INTENT", "[Partner A], do you take [Partner B] to be your lawfully wedded spouse, to have and to hold, from this day forward, for better or for worse, for richer or for poorer, in sickness and in health, to love and to cherish, for as long as you both shall live?"],
    ["", "Response: I do."],
    ["", "[Partner B], do you take [Partner A] to be your lawfully wedded spouse, to have and to hold, from this day forward, for better or for worse, for richer or for poorer, in sickness and in health, to love and to cherish, for as long as you both shall live?"],
    ["", "Response: I do."],
    ["VOWS", "[Insert traditional or personal vows here. If using traditional vows, the officiant may lead the couple line by line.]"],
    ["RING EXCHANGE", "These rings are the outward and visible sign of an inward and invisible bond — the union of two hearts, now and always. [Partner A], place this ring on [Partner B]'s hand and repeat after me: With this ring, I thee wed, and pledge to you my faithful love, from this day forward."],
    ["", "[Repeat for Partner B.]"],
    ["PRONOUNCEMENT", "By the power vested in me, and in the presence of everyone gathered here today, I now pronounce you husband and wife — or spouses, married partners, life together — [Partner A], you may kiss your spouse!"],
  ]
);

const script2 = scriptSection(
  "Script 2: Modern & Heartfelt",
  "Secular · approx. 12-15 minutes · warm tone",
  [
    ["OPENING", "Welcome, everyone — thank you for being here. We're gathered today for something wonderfully simple and wonderfully rare: to watch two people who already know they've found their person make it official."],
    ["REFLECTION", "[Partner A] and [Partner B], love like yours doesn't happen by accident. It's built — in quiet moments and loud ones, in the ordinary Tuesdays as much as the big occasions. Everyone here has watched you build it, and today we get to celebrate it."],
    ["", "What makes a marriage isn't the ceremony itself — it's everything that happens after. The choosing, over and over, on the easy days and the hard ones."],
    ["DECLARATION", "[Partner A], do you choose [Partner B] — not because you have to, but because you want to, today and every day after?"],
    ["", "Response: I do."],
    ["", "[Partner B], do you choose [Partner A] — not because you have to, but because you want to, today and every day after?"],
    ["", "Response: I do."],
    ["VOWS", "[Insert personal vows here.]"],
    ["RING EXCHANGE", "A ring has no beginning and no end — just like the commitment you're making today. [Partner A], place this ring on [Partner B]'s hand and say: With this ring, I choose you, today and always."],
    ["", "[Repeat for Partner B.]"],
    ["PRONOUNCEMENT", "By the power vested in me, and surrounded by everyone who loves you most, I now pronounce you married. Go ahead — kiss your spouse!"],
  ]
);

const script3 = scriptSection(
  "Script 3: Short & Sweet",
  "Any tone · approx. 7-8 minutes · ideal for small or casual weddings",
  [
    ["OPENING", "We're here for one reason: to watch [Partner A] and [Partner B] make it official. Thank you for being part of it."],
    ["REFLECTION", "[Partner A] and [Partner B] didn't need a big ceremony to prove what they already know — they found their person. Today's just the paperwork catching up to what's been true for a while."],
    ["DECLARATION", "[Partner A], do you take [Partner B], today and always? — I do."],
    ["", "[Partner B], do you take [Partner A], today and always? — I do."],
    ["RING EXCHANGE", "These rings say what words sometimes can't. Wear them as a reminder of this exact moment."],
    ["PRONOUNCEMENT", "By the power vested in me — you're married. Go kiss your spouse."],
  ]
);

const script4 = scriptSection(
  "Script 4: Interfaith / Blended Families",
  "Inclusive · approx. 15 minutes · honors multiple traditions",
  [
    ["OPENING", "Welcome, everyone. Today we celebrate not just the union of [Partner A] and [Partner B], but the joining of two families, two histories, and — for many of us here — two traditions."],
    ["REFLECTION", "[Partner A] and [Partner B] have built a relationship that honors where each of them comes from, while creating something entirely their own. That's no small thing, and it's worth celebrating fully today."],
    ["OPTIONAL RITUAL", "[Insert a ritual meaningful to either family's tradition here — a blessing, a reading, a symbolic gesture such as a unity candle or shared cup.]"],
    ["DECLARATION", "[Partner A], do you take [Partner B], honoring both where you come from and the life you're building together, to be your partner for as long as you both shall live?"],
    ["", "Response: I do."],
    ["", "[Partner B], do you take [Partner A], honoring both where you come from and the life you're building together, to be your partner for as long as you both shall live?"],
    ["", "Response: I do."],
    ["VOWS", "[Insert personal vows here.]"],
    ["RING EXCHANGE", "These rings represent not only the two of you, but the families you now belong to together."],
    ["PRONOUNCEMENT", "By the power vested in me, I now pronounce you married. One family, from this moment forward."],
  ]
);

const script5 = scriptSection(
  "Script 5: Elopement & Tiny Wedding",
  "2-10 guests · approx. 8-10 minutes · intimate tone",
  [
    ["OPENING", "We're gathered here in the smallest, truest way a wedding can happen — just the people who matter most, watching [Partner A] and [Partner B] make a promise to each other."],
    ["REFLECTION", "There's something honest about a small wedding. No performance, no crowd to please — just two people and the people who love them most, witnessing something real."],
    ["DECLARATION", "[Partner A], do you take [Partner B] to be your partner, exactly as you are, for the rest of your life? — I do."],
    ["", "[Partner B], do you take [Partner A] to be your partner, exactly as you are, for the rest of your life? — I do."],
    ["VOWS", "[Insert personal vows here — elopements often favor shorter, more intimate vows.]"],
    ["RING EXCHANGE", "Small rings, small ceremony, enormous promise. [Partner A], place this ring on [Partner B]'s hand and say: I choose you."],
    ["PRONOUNCEMENT", "By the power vested in me, and in front of the people who mean the most to you both, I now pronounce you married."],
  ]
);

const script6 = scriptSection(
  "Script 6: Vow Renewal",
  "For established couples · approx. 10 minutes · celebratory tone",
  [
    ["OPENING", "Welcome, everyone. We're not here to marry [Partner A] and [Partner B] — that already happened, [X years] ago. We're here because they wanted to say it again, out loud, in front of you."],
    ["REFLECTION", "After [X years] together, [Partner A] and [Partner B] know exactly what they signed up for — and they're doing it again anyway. That's the whole point of a renewal: not new promises, but proof that the old ones still hold."],
    ["RENEWAL OF VOWS", "[Partner A], do you continue to choose [Partner B], today just as you did on your wedding day? — I do."],
    ["", "[Partner B], do you continue to choose [Partner A], today just as you did on your wedding day? — I do."],
    ["", "[Insert updated or original vows here.]"],
    ["CLOSING", "By the power of everything you've built together over these [X years], I now reaffirm you as married. Kiss your spouse — again."],
  ]
);

const library = [
  pageBreak(),
  h1("Mix-and-Match Section Library"),
  p("Build a fully custom ceremony by combining sections from different scripts, or swap in an option below."),
  h2("Openings"),
  italic("1. \"Welcome, everyone. Please, take your seats — we're about to get started.\""),
  italic("2. \"Thank you all for being here to witness something wonderful.\""),
  italic("3. \"We're gathered today to celebrate love, in its most official form.\""),
  italic("4. \"If you're wondering whether I'm a real officiant — technically, yes.\" (playful)"),
  italic("5. \"Take a breath, everyone — even you two up here. We've got this.\""),
  h2("Readings"),
  italic("1. A short quote or poem chosen by the couple about love or partnership."),
  italic("2. A passage from a book, song, or film meaningful to the couple."),
  italic("3. A brief reflection written by a close friend or family member, read aloud."),
  h2("Vow Styles"),
  italic("1. Traditional (repeated line-by-line after the officiant)."),
  italic("2. Personal (written individually and read aloud by each partner)."),
  italic("3. One-sentence promise (a single, powerful line each partner writes)."),
  italic("4. Written but sealed (vows written and exchanged privately, not read aloud)."),
  h2("Ring Exchange Lines"),
  italic("1. \"These rings are a symbol — a circle with no beginning and no end.\""),
  italic("2. \"A ring has no beginning and no end, just like this commitment.\""),
  italic("3. \"Time for the bling — make it official.\" (playful)"),
  h2("Pronouncements"),
  italic("1. \"By the power vested in me, I now pronounce you married.\""),
  italic("2. \"By the power vested in me, I now pronounce you husband and wife.\""),
  italic("3. \"Surrounded by everyone who loves you most, I now pronounce you married.\""),
  italic("4. \"By the power vested in me by the internet, I now pronounce you married.\" (playful)"),
];

const worksheet = [
  pageBreak(),
  h1("Couple Personalization Worksheet"),
  p("Send these questions to the couple ahead of time (or ask in a short call) to gather the details that make a ceremony feel personal."),
  ...[
    "How did you two meet, and what was your first impression of each other?",
    "When did you know this was the person you wanted to marry?",
    "What tone do you want for the ceremony — funny, formal, emotional, brief, or a mix?",
    "Do you want any religious or spiritual elements included?",
    "Are there any rituals you'd like (unity candle, sand ceremony, handfasting, etc.)?",
    "Do you want traditional vows, personal vows, or both?",
    "Is there anyone you'd like acknowledged (a deceased parent, someone who couldn't attend)?",
    "Are there any topics or phrases you specifically don't want mentioned?",
    "How long do you want the ceremony to run?",
    "Do you have a reading, quote, or song lyric that's meaningful to you?",
    "Is there anything about your relationship you want guests to understand that they might not already know?",
  ].map((q, i) => p(`${i + 1}. ${q}`)),
  new Paragraph({ text: "", spacing: { before: 400 } }),
  italic("© Officiant HQ — for personal use. Please don't redistribute or resell."),
];

const doc = new Document({
  sections: [{
    properties: { page: { size: US_LETTER, margin: { top: 1440, bottom: 1440, left: 1440, right: 1440 } } },
    children: [...cover, ...script1, ...script2, ...script3, ...script4, ...script5, ...script6, ...library, ...worksheet],
  }],
});

Packer.toBuffer(doc).then((buf) => {
  fs.writeFileSync(__dirname + "/01-ceremony-script-bundle/Wedding-Ceremony-Script-Bundle.docx", buf);
  console.log("done");
});

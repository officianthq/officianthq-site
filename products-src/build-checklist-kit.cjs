const { Document, Packer, Paragraph, TextRun, HeadingLevel, AlignmentType, PageBreak, BorderStyle } = require("docx");
const fs = require("fs");

const US_LETTER = { width: 12240, height: 15840 };
const GOLD = "C9A227";

function h1(text) { return new Paragraph({ text, heading: HeadingLevel.HEADING_1, spacing: { before: 400, after: 200 } }); }
function h2(text) { return new Paragraph({ text, heading: HeadingLevel.HEADING_2, spacing: { before: 300, after: 150 } }); }
function p(text) { return new Paragraph({ children: [new TextRun({ text })], spacing: { after: 140 } }); }
function bullet(text) { return new Paragraph({ children: [new TextRun({ text: "☐  " + text })], spacing: { after: 100 } }); }
function pageBreak() { return new Paragraph({ children: [new PageBreak()] }); }

const cover = [
  new Paragraph({ text: "", spacing: { before: 2000 } }),
  new Paragraph({ text: "First-Time Officiant", heading: HeadingLevel.TITLE, alignment: AlignmentType.CENTER }),
  new Paragraph({ text: "Checklist & Timeline Kit", heading: HeadingLevel.TITLE, alignment: AlignmentType.CENTER }),
  new Paragraph({ children: [new TextRun({ text: "Officiant HQ", bold: true, size: 24, color: GOLD })], alignment: AlignmentType.CENTER, spacing: { before: 300 } }),
  pageBreak(),
];

const timeline = [
  h1("12-Week Countdown Timeline"),
  h2("Weeks 12-10: Get Legally Ready"),
  bullet("Get ordained online (Universal Life Church, American Marriage Ministries, or similar)."),
  bullet("Check your state and county's specific officiant requirements (some states require registration — see officianthq.space/legal-ordination)."),
  bullet("Confirm with the couple who is responsible for returning the signed marriage license after the ceremony."),
  h2("Weeks 10-8: Get to Know the Couple"),
  bullet("Schedule a call or meeting with the couple to talk through their relationship and vision for the ceremony."),
  bullet("Send them the Personalization Worksheet (included in the Ceremony Script Bundle) if you have it."),
  bullet("Ask about tone, length, religious/secular preference, and any must-include or must-avoid elements."),
  h2("Weeks 8-5: Write or Choose the Script"),
  bullet("Pick a base ceremony style (traditional, modern, short, interfaith, elopement, or vow renewal)."),
  bullet("Personalize it with 2-3 specific details from your conversation with the couple."),
  bullet("Read it out loud once, start to finish, to check pacing and length."),
  h2("Weeks 5-3: Refine and Confirm Logistics"),
  bullet("Send a draft to the couple for their approval — give them a chance to request changes."),
  bullet("Confirm the ceremony's exact time, location, and any weather backup plan."),
  bullet("Confirm whether you'll be using a microphone, and if so, what kind."),
  h2("Week 2: Rehearse"),
  bullet("Attend the rehearsal (usually the day before or morning of)."),
  bullet("Walk the processional and recessional order."),
  bullet("Confirm exactly where you'll stand and where the couple will stand relative to you."),
  bullet("Confirm who is holding the rings and when they're handed over."),
  h2("Week 1: Final Prep"),
  bullet("Print two copies of your final script."),
  bullet("Confirm what to wear (see officianthq.space guide on officiant attire)."),
  bullet("Pack your officiant day-of bag: script, pen, ordination proof, water, tissues."),
  h2("Day Before"),
  bullet("Do one final read-through out loud."),
  bullet("Get a full night's sleep — nerves are worse on low sleep."),
  h2("Wedding Day"),
  bullet("Arrive 30-60 minutes early."),
  bullet("Do a sound check if using a microphone."),
  bullet("Take a breath. You're ready."),
];

const legalChecklist = [
  pageBreak(),
  h1("Legal To-Do Checklist"),
  bullet("Get ordained online."),
  bullet("Confirm any state/county-specific registration requirements."),
  bullet("Confirm the couple has applied for their marriage license (this is the couple's responsibility, not yours — but worth confirming)."),
  bullet("Know the marriage license's validity window (some states expire licenses after 30-90 days)."),
  bullet("Bring proof of ordination to the ceremony, in case it's requested."),
  bullet("Coordinate the license signing immediately after the ceremony with the couple and witnesses."),
  bullet("Confirm who is filing the signed license with the county, and the filing deadline."),
  bullet("Follow up after the wedding to confirm the license was successfully filed."),
];

const rehearsalGuide = [
  pageBreak(),
  h1("30-Minute Rehearsal Guide"),
  h2("1. Walk the space (5 min)"),
  p("Show everyone exactly where they'll stand. Point out any tricky spots — uneven ground, stairs, tight turns."),
  h2("2. Practice the processional (10 min)"),
  p("Run through the walking order twice: once slowly with explanation, once at closer-to-real pace. Confirm the music cue."),
  h2("3. Walk through the ceremony structure (10 min)"),
  p("Summarize each section rather than reading the full script. Practice the ring hand-off specifically."),
  h2("4. Confirm the recessional (5 min)"),
  p("Confirm exit order for the couple and wedding party."),
];

const runSheet = [
  pageBreak(),
  h1("Day-Of Run Sheet"),
  p("Print this page and keep it with your script."),
  h2("Before the Ceremony"),
  bullet("Arrive 30-60 min early"),
  bullet("Sound check (if using mic)"),
  bullet("Confirm cue for walking to your spot"),
  bullet("Confirm who has the rings"),
  h2("Processional Order"),
  p("_________________________________________________"),
  p("_________________________________________________"),
  h2("Ceremony Order"),
  bullet("Opening remarks"),
  bullet("Reflection on the couple"),
  bullet("Reading(s), if any"),
  bullet("Declaration of intent"),
  bullet("Vows"),
  bullet("Ring exchange"),
  bullet("Pronouncement + kiss"),
  h2("Immediately After"),
  bullet("Sign the marriage license with couple + witnesses"),
  bullet("Confirm who returns the license to the county"),
  h2("If Something Goes Wrong"),
  p("Pause. Breathe. Glance at your script. A short silence feels longer to you than to anyone watching. Keep going."),
];

const doc = new Document({
  sections: [{
    properties: { page: { size: US_LETTER, margin: { top: 1440, bottom: 1440, left: 1440, right: 1440 } } },
    children: [...cover, ...timeline, ...legalChecklist, ...rehearsalGuide, ...runSheet],
  }],
});

Packer.toBuffer(doc).then((buf) => {
  fs.writeFileSync(__dirname + "/02-checklist-timeline-kit/Officiant-Checklist-Timeline-Kit.docx", buf);
  console.log("done");
});

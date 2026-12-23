/**
 * Awakened Website Simplification & Unified Journey QA Check
 * Verifies post-build prerendered HTML in dist/ without submitting live forms or payments.
 */
import fs from "node:fs";
import path from "node:path";
import assert from "node:assert/strict";

const distDir = path.resolve("dist");

const routesToCheck = [
  {
    route: "/",
    file: "index.html",
    mustInclude: ["Wellbeing Begins With the Right Support", "Assess", "Match", "Propose", "Coordinate &amp; Execute", "Review &amp; Follow Up", "2026-12-20"],
  },
  {
    route: "/about",
    file: "about.html",
    mustInclude: ["Assess", "Match", "Propose", "Coordinate &amp; Execute", "Review &amp; Follow Up", "from QAR 600"],
  },
  {
    route: "/organizations",
    file: "organizations.html",
    mustInclude: [
      "What We Offer",
      "Illustrative Programme Formats",
      "How We Work",
      "How We Scope Your Programme",
      "Total Workforce",
      "Actual Unique Participants",
      "Completed Participants",
      "Assess",
      "Match",
      "Propose",
      "Coordinate &amp; Execute",
      "Review &amp; Follow Up",
      "Request a Corporate Proposal",
      "Corporate enquiry",
      "Introductory scoping conversation",
      "Organisational needs assessment",
      "Tailored proposal and QAR quotation",
      "Written approval, SOW and programme commencement",
      "how your organisation becomes a client",
    ],
    mustExclude: [
      "Programme delivery and reporting",
    ],
  },
  {
    route: "/individuals",
    file: "individuals.html",
    mustInclude: [
      "The Right Professional Support Starts With Understanding Your Needs",
      "Book Your Free Discovery Call",
      "QAR 1,250",
      "From QAR 600",
      "Four-session coaching plan",
      "Eight-session coaching plan",
      "Tailored quotation",
      "Frequently Asked Questions",
      "href=\"/book#coaching\"",
    ],
    mustExclude: [
      "Why Start With Awakened?",
      "Completed Discovery? Book Needs Assessment",
      "Who conducts the assessment &amp; what you receive",
      "/book#matching",
    ],
  },
  {
    route: "/retreats",
    file: "retreats.html",
    mustInclude: [
      "Assess",
      "Match",
      "Propose",
      "Coordinate &amp; Execute",
      "Review &amp; Follow Up",
      "Status: Enquiry open",
      "Applicable payment, cancellation and refund terms will be provided in writing with your confirmed itinerary and quotation before any booking commitment.",
      "Reservation Scope, Client Direct-Booking Right &amp; Partner Notice",
      "book accommodation or partner venues directly on their own",
      "Enquire",
    ],
    mustExclude: [
      "Paid to Awakened for Consultations and Reservations W.L.L. via SkipCash",
      "Partner boutique/resort accommodation packages clearly specified",
    ],
  },
  {
    route: "/events",
    file: "events.html",
    mustInclude: [
      "Stillness in Motion",
      "22–23 January",
      "QAR 1,620",
      "Coming Soon — Join the Waitlist",
      "Applicable payment, cancellation and refund terms will be provided in writing with your confirmed itinerary and quotation before any booking commitment.",
      "book and settle your venue or hotel room directly on your own",
    ],
    mustExclude: [
      "QAR 450",
      "45,000",
    ],
  },
  {
    route: "/experts",
    file: "experts.html",
    mustInclude: [
      "noindex",
      "Awakened does not operate as an open professional directory",
      "Areas of Expertise",
      "Professional Experience",
      "Approach",
      "Book Your Free Discovery Call",
    ],
  },
  {
    route: "/services",
    file: "services.html",
    mustInclude: [
      "Corporate Wellness &amp; Employee Wellbeing",
      "Confidential Coaching &amp; Professional Matching",
      "Curated Wellness Retreats &amp; Experiences",
    ],
    mustExclude: [
      "04 ·",
      "Events &amp; Community",
    ],
  },
  {
    route: "/book",
    file: "book.html",
    mustInclude: [
      "Tell us about your organisation’s priorities and workforce",
      "Book Free Discovery Call",
      "Book Coaching Needs Assessment",
      "Enquire After Matching",
      "QAR 1,250",
      "From QAR 600",
      "Request an Itinerary &amp; Quotation",
      "Applicable payment, cancellation and refund terms will be provided in writing",
      "book accommodation or venues independently on their own",
    ],
    mustExclude: [
      "Needs Assessment, Coaching Sessions &amp; Plans",
    ],
  },
  {
    route: "/contact",
    file: "contact.html",
    mustInclude: ["Corporate Enquiry", "Private Consultation", "Retreat &amp; Experience"],
  },
  {
    route: "/terms",
    file: "terms.html",
    mustInclude: [
      "Qatari Riyals (QAR)",
      "from QAR 600",
      "4-session or 8-session",
      "activity codes 702090 and 799019",
      "Initial corporate enquiries and scoping discussions do not require an upfront payment or deposit",
      "reserves and sells reserved participant spots",
      "book and pay accommodation or venues independently on their own",
      "Assess, Match, Propose, Coordinate &amp; Execute, Review &amp; Follow Up",
      "Ministry of Commerce and Industry (MOCI) Consumer Protection Department",
    ],
    mustExclude: [
      "Corporate bookings require an initial planning deposit",
    ],
  },
  {
    route: "/privacy",
    file: "privacy.html",
    mustInclude: [
      "Personal Coaching Action Plan",
      "Confidential Coach Session Report",
      "Professional network credentials &amp; verification records",
      "pending formal Qatar legal confirmation of exact statutory periods",
      "Question-based coaching scores across wellbeing and lifestyle domains",
      "no medical diagnoses, therapy, treatment records",
    ],
    mustExclude: [
      "session/mentoring",
      "standing tier",
      "classification records",
      "10-point verification",
      "access-logged mapping",
    ],
  },
  {
    route: "/refund-policy",
    file: "refund-policy.html",
    mustInclude: [
      "B1. Coaching Needs &amp; Matching Assessment",
      "B2. Subsequent Advisory Sessions (Post-Assessment)",
      "B3. Individual Coaching Sessions",
      "4-session and 8-session",
      "Fair Pro-Rata Unused-Balance",
      "reserves and sells reserved participant spots",
      "book and settle accommodation or venue arrangements independently on their own",
      "B6. Community Memberships &amp; Curated Book Club (Coming Soon — Waitlist Only)",
      "Qatar Consumer Protection Law",
    ],
    mustExclude: [
      "B1. Coaching Needs &amp; Matching Session",
      "After the assessment has taken place: the fee is not refundable, because the assessment and matching work has been delivered.",
      "package discount applies only to sessions",
      "Membership payments recur through SkipCash",
      "Fewer than 30 days before start",
    ],
  },
  {
    route: "/community",
    file: "community.html",
    mustInclude: ["Forthcoming", "Waitlist"],
  },
  {
    route: "/library",
    file: "library.html",
    mustInclude: [
      "Official Company Profile 2026",
      "Unified Bilingual (EN &amp; AR)",
      "/documents/Awakened_Company_Profile_Bilingual.pdf",
      "/documents/Awakened_Company_Profile.pdf",
      "/documents/Awakened_Company_Profile_AR.pdf",
    ],
  },
];

const forbiddenPublicTerms = [
  "Organizational discovery",
  "Recommend &amp; Match",
  "Understand — Free 15-Minute Discovery Call",
  "Focused Expertise",
  "Integrated Expertise",
  "Established Network Professional",
  "Advanced Specialist",
  "Signature Professional",
  "Premium Starter",
  "Premium Core",
  "Premium Immersive",
  "4,150",
  "8,250",
  "16,250",
  "Long-Term Mentoring",
  "Top-3",
  "Top 3",
  "advisor shortlist",
  "أفضل ٣",
  "أفضل 3",
  "20% planning deposit",
  "20% deposit",
  "planning deposit allocation",
  "hreflang=\"ar\"",
];

let checked = 0;
for (const item of routesToCheck) {
  const fullPath = path.join(distDir, item.file);
  assert.ok(fs.existsSync(fullPath), `Missing prerendered HTML: ${item.file}`);
  const rawHtml = fs.readFileSync(fullPath, "utf8");
  const html = rawHtml.replace(/<!--[\s\S]*?-->/g, "");
  for (const token of item.mustInclude) {
    assert.ok(html.includes(token), `Route ${item.route} missing expected token: ${token}`);
  }
  for (const excl of item.mustExclude || []) {
    assert.ok(!html.includes(excl), `Route ${item.route} still contains excluded token: ${excl}`);
  }
  for (const forbidden of forbiddenPublicTerms) {
    assert.ok(!html.includes(forbidden), `Route ${item.route} still contains forbidden public term: ${forbidden}`);
  }
  checked += 1;
  console.log(`PASS [${checked}] Prerendered QA verified: ${item.route}`);
}

// SEO artifacts verification (sitemap.xml + robots.txt)
const sitemap = fs.readFileSync(path.join(distDir, "sitemap.xml"), "utf8");
assert.ok(sitemap.includes("https://gotawakened.com/individuals"), "sitemap missing /individuals");
assert.ok(sitemap.includes("https://gotawakened.com/retreats"), "sitemap missing /retreats");
assert.ok(!sitemap.includes("/checkout"), "sitemap must exclude /checkout");
assert.ok(!sitemap.includes("/experts"), "sitemap must exclude noindex /experts");
const robotsTxt = fs.readFileSync(path.join(distDir, "robots.txt"), "utf8");
assert.ok(robotsTxt.includes("Sitemap: https://gotawakened.com/sitemap.xml"), "robots.txt missing sitemap");
assert.ok(robotsTxt.includes("Disallow: /checkout/"), "robots.txt missing /checkout/ disallow");
console.log("PASS [SEO] sitemap.xml (noindex/checkout exclusions) and robots.txt verified.");

// Safe unit verification of API payment guardrails & enquiry validation (no external API calls)
const { default: paymentCreateHandler } = await import("../api/payment/create.js");
const { default: enquiryReplyHandler } = await import("../api/enquiry/reply.js");

function makeMockRes() {
  const res = {
    statusCode: 200,
    body: null,
    status(code) {
      this.statusCode = code;
      return this;
    },
    json(payload) {
      this.body = payload;
      return this;
    },
  };
  return res;
}

for (const blockedCase of [
  { skuId: "sku-pkg-starter-4150qar", item: { skuId: "sku-pkg-starter-4150qar", title: "Legacy Starter" } },
  { skuId: "019dce11-33ea-74f8-938f-5c60c3ac7dee", item: { skuId: "019dce11-33ea-74f8-938f-5c60c3ac7dee", title: "Stillness Retreat" } },
  { skuId: "custom-stay", item: { title: "Retreat + Hotel Accommodation Package" } },
]) {
  const res = makeMockRes();
  await paymentCreateHandler({ method: "POST", body: blockedCase }, res);
  assert.equal(res.statusCode, 400, `Blocked SKU/title should return 400: ${blockedCase.skuId}`);
  assert.equal(res.body?.success, false);
}

const missingEmailRes = makeMockRes();
await enquiryReplyHandler({ method: "POST", body: { name: "QA Placeholder" } }, missingEmailRes);
assert.equal(missingEmailRes.statusCode, 400, "Enquiry auto-reply without email must return 400");

const wrongMethodRes = makeMockRes();
await enquiryReplyHandler({ method: "GET", body: {} }, wrongMethodRes);
assert.equal(wrongMethodRes.statusCode, 405, "Enquiry auto-reply GET must return 405");

console.log("PASS [API] Payment guardrail (blocked retreats/hotel/legacy SKUs) & enquiry validation verified safely.");
console.log(`\nALL ${checked}/${checked} PRERENDERED + SEO + API GUARDRAIL CHECKS PASSED.`);

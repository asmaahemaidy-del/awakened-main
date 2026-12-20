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
      "Assess",
      "Match",
      "Propose",
      "Coordinate &amp; Execute",
      "Review &amp; Follow Up",
      "Request a Corporate Wellbeing Consultation",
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
      "4-session plan",
      "8-session plan",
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
      "Accommodation &amp; Third-Party Partner Payment Notice",
      "Enquire",
    ],
  },
  {
    route: "/experts",
    file: "experts.html",
    mustInclude: [
      "noindex",
      "Areas of Expertise",
      "Professional Experience",
      "Approach",
      "Book Your Free Discovery Call",
    ],
  },
  {
    route: "/services",
    file: "services.html",
    mustInclude: ["Assess", "Match", "Propose", "Coordinate &amp; Execute", "Review &amp; Follow Up"],
  },
  {
    route: "/book",
    file: "book.html",
    mustInclude: [
      "QAR 1,250",
      "From QAR 600",
      "4-Session Plan",
      "8-Session Plan",
      "Free Discovery Call",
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
      "Assess, Match, Propose, Coordinate &amp; Execute, Review &amp; Follow Up",
    ],
  },
  {
    route: "/refund-policy",
    file: "refund-policy.html",
    mustInclude: ["B3. Individual Coaching Sessions", "4-session and 8-session", "Qatar Consumer Protection Law"],
  },
  {
    route: "/community",
    file: "community.html",
    mustInclude: ["Forthcoming", "Waitlist"],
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
  "hreflang=\"ar\"",
];

let checked = 0;
for (const item of routesToCheck) {
  const fullPath = path.join(distDir, item.file);
  assert.ok(fs.existsSync(fullPath), `Missing prerendered HTML: ${item.file}`);
  const html = fs.readFileSync(fullPath, "utf8");
  for (const token of item.mustInclude) {
    assert.ok(html.includes(token), `Route ${item.route} missing expected token: ${token}`);
  }
  for (const forbidden of forbiddenPublicTerms) {
    assert.ok(!html.includes(forbidden), `Route ${item.route} still contains forbidden public term: ${forbidden}`);
  }
  checked += 1;
  console.log(`PASS [${checked}] Prerendered QA verified: ${item.route}`);
}

console.log(`\nALL ${checked}/${checked} WEBSITE SIMPLIFICATION QA CHECKS PASSED.`);

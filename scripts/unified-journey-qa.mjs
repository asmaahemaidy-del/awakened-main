/**
 * Unified Five-Step Methodology Website QA Check (Prerendered HTML + Source Check)
 * Verifies post-build artifacts in dist/ without submitting live forms or payments.
 */
import fs from "node:fs";
import path from "node:path";
import assert from "node:assert/strict";

const distDir = path.resolve("dist");
const routesToCheck = [
  { route: "", file: "index.html", mustInclude: ["Assess", "Match", "Propose", "Coordinate &amp; Execute", "Review &amp; Follow Up", "QAR"] },
  { route: "/about", file: "about.html", mustInclude: ["Assess", "Match", "Propose", "Coordinate &amp; Execute", "Review &amp; Follow Up"] },
  { route: "/organizations", file: "organizations.html", mustInclude: ["Assess", "Match", "Propose", "Coordinate &amp; Execute", "Review &amp; Follow Up", "Request a Corporate Proposal"] },
  { route: "/individuals", file: "individuals.html", mustInclude: ["Assess", "Match", "Propose", "Coordinate &amp; Execute", "Review &amp; Follow Up", "1,250"] },
  { route: "/retreats", file: "retreats.html", mustInclude: ["Assess", "Match", "Propose", "Coordinate &amp; Execute", "Review &amp; Follow Up", "Enquire"] },
  { route: "/experts", file: "experts.html", mustInclude: ["noindex", "Assess", "Match", "Propose"] },
  { route: "/services", file: "services.html", mustInclude: ["Assess", "Match", "Propose", "Coordinate &amp; Execute", "Review &amp; Follow Up"] },
  { route: "/book", file: "book.html", mustInclude: ["Step 01 (Assess)", "1,250", "QAR"] },
  { route: "/contact", file: "contact.html", mustInclude: ["Corporate Enquiry", "Private Consultation", "Retreat &amp; Experience"] },
  { route: "/terms", file: "terms.html", mustInclude: ["Qatari Riyals (QAR)", "Assess, Match, Propose, Coordinate &amp; Execute, Review &amp; Follow Up"] },
];

const forbiddenLegacy = [
  "Organizational discovery",
  "Recommend &amp; Match",
  "Understand — Free 15-Minute Discovery Call",
];

let checked = 0;
for (const item of routesToCheck) {
  const fullPath = path.join(distDir, item.file);
  assert.ok(fs.existsSync(fullPath), `Missing prerendered HTML: ${item.file}`);
  const html = fs.readFileSync(fullPath, "utf8");
  for (const token of item.mustInclude) {
    assert.ok(html.includes(token), `Route ${item.route || "/"} missing expected token: ${token}`);
  }
  for (const legacy of forbiddenLegacy) {
    assert.ok(!html.includes(legacy), `Route ${item.route || "/"} still contains legacy token: ${legacy}`);
  }
  checked += 1;
  console.log(`PASS [${checked}] Prerendered QA verified: /${item.route.replace(/^\//, "")}`);
}

console.log(`\nALL ${checked}/${checked} WEBSITE PRERENDERED QA CHECKS PASSED.`);

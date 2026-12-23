import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const puppeteer = require("C:/Users/asmaa/.gemini/antigravity/scratch/awakened-doc-gen/node_modules/puppeteer-core");
const { PDFDocument } = require("C:/Users/asmaa/.gemini/antigravity/scratch/awakened-doc-gen/node_modules/pdf-lib");

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const LOGO_PATH = path.join(ROOT, "public", "images", "awakened-gold-logo.png");
const OUT_EN_PDF = path.join(ROOT, "public", "documents", "Awakened_Company_Profile.pdf");
const OUT_AR_PDF = path.join(ROOT, "public", "documents", "Awakened_Company_Profile_AR.pdf");
const OUT_BI_PDF = path.join(ROOT, "public", "documents", "Awakened_Company_Profile_Bilingual.pdf");

const logoDataUri = `data:image/png;base64,${fs.readFileSync(LOGO_PATH).toString("base64")}`;

const FONTS_HEAD = `
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,600&family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,600;9..40,700&family=IBM+Plex+Sans+Arabic:wght@300;400;500;600;700&family=Scheherazade+New:wght@400;500;600;700&display=swap" />
`;

function sharedStyles(isAr) {
  const headFont = isAr
    ? "'Scheherazade New', 'IBM Plex Sans Arabic', Georgia, serif"
    : "'Cormorant Garamond', Georgia, serif";
  const bodyFont = isAr
    ? "'IBM Plex Sans Arabic', 'DM Sans', Tahoma, Arial, sans-serif"
    : "'DM Sans', 'IBM Plex Sans Arabic', -apple-system, Arial, sans-serif";

  return `
  @page { size: A4; margin: 0; }
  * { box-sizing: border-box; }
  body {
    margin: 0;
    padding: 0;
    color: #222A23;
    font-family: ${bodyFont};
    direction: ${isAr ? "rtl" : "ltr"};
    text-align: ${isAr ? "right" : "left"};
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
  .ltr { direction: ltr; unicode-bidi: embed; display: inline-block; }

  .page {
    width: 210mm;
    height: 297mm;
    position: relative;
    overflow: hidden;
    page-break-after: always;
  }
  .page:last-child { page-break-after: auto; }

  /* ── DARK LUXURY COVER & BACK COVER (RETAINED DESIGN) ─────────────────── */
  .cover-page {
    background: #1A2B1C;
    color: #FAF7F2;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 28mm 24mm;
    text-align: center;
  }
  .frame-outer {
    position: absolute;
    inset: 11mm;
    border: 0.75pt solid rgba(201,168,76,0.72);
    pointer-events: none;
  }
  .frame-inner {
    position: absolute;
    inset: 13.5mm;
    border: 0.35pt solid rgba(201,168,76,0.35);
    pointer-events: none;
  }
  .corner-dot {
    position: absolute;
    width: 3pt;
    height: 3pt;
    background: #C9A84C;
    border-radius: 50%;
  }
  .cd-tl { top: 15.5mm; left: 15.5mm; }
  .cd-tr { top: 15.5mm; right: 15.5mm; }
  .cd-bl { bottom: 15.5mm; left: 15.5mm; }
  .cd-br { bottom: 15.5mm; right: 15.5mm; }

  .cover-logo {
    width: 96mm;
    height: auto;
    margin-bottom: 16mm;
  }
  .cover-eyebrow {
    font-family: ${bodyFont};
    font-size: ${isAr ? "11pt" : "8.5pt"};
    letter-spacing: ${isAr ? "0" : "0.26em"};
    text-transform: ${isAr ? "none" : "uppercase"};
    color: #E2D5B5;
    margin-bottom: 9mm;
  }
  .cover-title {
    font-family: ${headFont};
    font-size: ${isAr ? "30pt" : "29pt"};
    font-weight: 600;
    color: #C9A84C;
    margin: 0 0 13mm 0;
    line-height: 1.2;
  }
  .cover-meta {
    font-family: ${bodyFont};
    font-size: ${isAr ? "9.5pt" : "8.8pt"};
    color: #D2DFD0;
    line-height: 1.85;
    margin-bottom: 8mm;
  }
  .cover-rule {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    width: 64mm;
    margin-top: 2mm;
  }
  .cover-rule span.line { flex: 1; height: 0.5pt; background: rgba(201,168,76,0.55); }
  .cover-rule span.diamond { color: #C9A84C; font-size: 7pt; }

  /* ── EDITORIAL WHITE INTERIOR PAGES (ONE TOPIC PER PAGE) ──────────────── */
  .inner-page {
    background: #FFFFFF;
    padding: 18mm 21mm 16mm 21mm;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }
  .page-top {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    font-size: ${isAr ? "8.5pt" : "8pt"};
    color: #6B756D;
    border-bottom: 0.5pt solid #E7E1D6;
    padding-bottom: 2.5mm;
    margin-bottom: 6mm;
  }
  .page-body { flex: 1; }
  .page-foot {
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: ${isAr ? "8pt" : "7.6pt"};
    color: #7A847C;
    border-top: 0.5pt solid #E7E1D6;
    padding-top: 2.5mm;
    margin-top: 4mm;
  }

  .eyebrow {
    font-size: ${isAr ? "8.8pt" : "7.4pt"};
    letter-spacing: ${isAr ? "0" : "0.22em"};
    text-transform: ${isAr ? "none" : "uppercase"};
    color: #9E7B2F;
    font-weight: 700;
    margin-bottom: 2mm;
  }
  h2 {
    margin: 0 0 5mm 0;
    font-family: ${headFont};
    font-size: ${isAr ? "25pt" : "22.5pt"};
    font-weight: 600;
    color: #9E7B2F;
    line-height: 1.18;
    border-bottom: 0.75pt solid rgba(201,168,76,0.45);
    padding-bottom: 2.5mm;
  }
  h3 {
    margin: 5mm 0 2mm 0;
    font-family: ${headFont};
    font-size: ${isAr ? "15.5pt" : "13.5pt"};
    font-weight: 600;
    color: #1A2B1C;
    line-height: 1.28;
  }
  p {
    margin: 0 0 3.2mm 0;
    font-size: ${isAr ? "10.1pt" : "9.5pt"};
    line-height: ${isAr ? "1.82" : "1.65"};
    color: #252E26;
  }
  ul.clean-list {
    margin: 2mm 0 4.5mm 0;
    padding-inline-start: 5mm;
  }
  ul.clean-list li {
    margin-bottom: 2.5mm;
    font-size: ${isAr ? "9.9pt" : "9.4pt"};
    line-height: ${isAr ? "1.78" : "1.62"};
    color: #252E26;
  }

  /* TOC styles matching original dot-leaders */
  .toc-list { margin-top: 5mm; }
  .toc-row {
    display: flex;
    align-items: baseline;
    gap: 3mm;
    padding: 2.5mm 0;
    font-size: ${isAr ? "10.2pt" : "9.6pt"};
  }
  .toc-row.major { font-weight: 700; color: #1A2B1C; margin-top: 2mm; }
  .toc-row.sub { color: #3D4A3F; font-size: ${isAr ? "9.6pt" : "9pt"}; padding-inline-start: 6mm; }
  .toc-dots { flex: 1; border-bottom: 0.75pt dotted #B7B0A4; margin: 0 2mm; }
  .toc-pg { font-weight: 700; color: #8E6E22; min-width: 8mm; text-align: ${isAr ? "left" : "right"}; }

  /* Luxury forest-green table */
  table.lux-table {
    width: 100%;
    border-collapse: collapse;
    margin: 3mm 0 4.5mm 0;
    font-size: ${isAr ? "9.3pt" : "8.8pt"};
  }
  table.lux-table th {
    background: #1A2B1C;
    color: #C9A84C;
    padding: 2.5mm 3.2mm;
    text-align: ${isAr ? "right" : "left"};
    font-weight: 600;
    border: 0.5pt solid #1A2B1C;
  }
  table.lux-table td {
    padding: 2.4mm 3.2mm;
    border-bottom: 0.5pt solid #DFD7C9;
    vertical-align: top;
    line-height: ${isAr ? "1.68" : "1.5"};
  }
  table.lux-table tr:nth-child(even) td { background: #FAF7F2; }
  .bold-forest { font-weight: 700; color: #1A2B1C; }

  /* Cards & Highlights */
  .callout-gold {
    background: #FAF7F2;
    border: 0.75pt solid #C9A84C;
    border-inline-start: 3.5pt solid #C9A84C;
    padding: 4.5mm 5.5mm;
    margin: 5mm 0;
  }
  .callout-gold h3 { margin-top: 0; color: #8E6E22; }
  .step-grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: 3mm;
    margin: 4mm 0;
  }
  .step-card {
    background: #FAF7F2;
    border: 0.5pt solid #E0D9CE;
    border-inline-start: 2.5pt solid #1A2B1C;
    padding: 3mm 4.5mm;
  }
  .step-num {
    font-family: ${headFont};
    font-weight: 700;
    color: #9E7B2F;
    font-size: ${isAr ? "13pt" : "11.5pt"};
    margin-inline-end: 2mm;
  }
  .contact-card {
    background: #F3ECE0;
    border: 0.75pt solid #DFD4BF;
    padding: 7mm 8mm;
    margin-top: 5mm;
  }
  .c-row {
    margin-bottom: 3.2mm;
    font-size: ${isAr ? "10.3pt" : "9.8pt"};
    line-height: ${isAr ? "1.8" : "1.6"};
  }
  .c-lbl { color: #8E6E22; font-weight: 700; margin-inline-end: 2mm; }
  .adv-note {
    margin-top: 5mm;
    padding-top: 4mm;
    border-top: 0.5pt solid #D9CEB8;
    font-size: ${isAr ? "9.3pt" : "8.8pt"};
    line-height: ${isAr ? "1.75" : "1.6"};
    color: #3D4A3F;
  }
`;
}

function buildEnglishHtml() {
  return `<!doctype html>
<html lang="en" dir="ltr">
<head>
<meta charset="utf-8" />
${FONTS_HEAD}
<style>${sharedStyles(false)}</style>
</head>
<body>

<!-- PAGE 1: COVER -->
<section class="page cover-page">
  <div class="frame-outer"></div>
  <div class="frame-inner"></div>
  <div class="corner-dot cd-tl"></div>
  <div class="corner-dot cd-tr"></div>
  <div class="corner-dot cd-bl"></div>
  <div class="corner-dot cd-br"></div>

  <img src="${logoDataUri}" class="cover-logo" alt="Awakened" />
  <div class="cover-eyebrow">Wellness Advisory, Professional Matching &amp; Curated Experiences</div>
  <h1 class="cover-title">Company Profile</h1>
  <div class="cover-meta">
    Corporate Wellness &nbsp;·&nbsp; Confidential Individual Coaching &nbsp;·&nbsp; Curated Retreats<br/>
    Qatar &amp; Worldwide &nbsp;·&nbsp; CR: 241070 &nbsp;·&nbsp; www.gotawakened.com
  </div>
  <div class="cover-rule">
    <span class="line"></span><span class="diamond">◆</span><span class="line"></span>
  </div>
</section>

<!-- PAGE 2: CONTENTS -->
<section class="page inner-page">
  <div>
    <div class="page-top">
      <span>Awakened · Company Profile 2026</span>
      <span>English Edition</span>
    </div>
    <div class="page-body">
      <h2>Contents</h2>
      <div class="toc-list">
        <div class="toc-row major"><span>About Awakened</span><span class="toc-dots"></span><span class="toc-pg">3</span></div>
        <div class="toc-row sub"><span>Identity, Vision &amp; Mission</span><span class="toc-dots"></span><span class="toc-pg">3</span></div>
        <div class="toc-row sub"><span>Our Three Service Divisions &amp; Five Focus Areas</span><span class="toc-dots"></span><span class="toc-pg">3</span></div>

        <div class="toc-row major"><span>01 · Corporate Wellness &amp; Employee Wellbeing</span><span class="toc-dots"></span><span class="toc-pg">4</span></div>
        <div class="toc-row sub"><span>Programme Pillars &amp; Delivery Formats</span><span class="toc-dots"></span><span class="toc-pg">4</span></div>
        <div class="toc-row sub"><span>Workforce Sizing &amp; Privacy Firewall</span><span class="toc-dots"></span><span class="toc-pg">4</span></div>

        <div class="toc-row major"><span>02 · Confidential Individual Coaching &amp; Matching</span><span class="toc-dots"></span><span class="toc-pg">5</span></div>
        <div class="toc-row sub"><span>Four-Stage Client Journey &amp; Simple Public Pricing (QAR)</span><span class="toc-dots"></span><span class="toc-pg">5</span></div>
        <div class="toc-row sub"><span>Unified Five-Step Methodology</span><span class="toc-dots"></span><span class="toc-pg">5</span></div>

        <div class="toc-row major"><span>03 · Curated Retreats &amp; Experiences</span><span class="toc-dots"></span><span class="toc-pg">6</span></div>
        <div class="toc-row sub"><span>Private, Small-Group, Corporate &amp; Catering Partners</span><span class="toc-dots"></span><span class="toc-pg">6</span></div>
        <div class="toc-row sub"><span>Accommodation &amp; Direct Payment Clarity</span><span class="toc-dots"></span><span class="toc-pg">6</span></div>

        <div class="toc-row major"><span>Our Values &amp; Non-Medical Scope</span><span class="toc-dots"></span><span class="toc-pg">7</span></div>

        <div class="toc-row major"><span>Our Network &amp; Professional Standards</span><span class="toc-dots"></span><span class="toc-pg">8</span></div>
        <div class="toc-row sub"><span>Curated Matching vs. Open Directory</span><span class="toc-dots"></span><span class="toc-pg">8</span></div>
        <div class="toc-row sub"><span>Vetting, Confidentiality &amp; Non-Recording Safeguards</span><span class="toc-dots"></span><span class="toc-pg">8</span></div>

        <div class="toc-row major"><span>Contact &amp; Registered Details</span><span class="toc-dots"></span><span class="toc-pg">9</span></div>
      </div>
    </div>
  </div>
  <div class="page-foot">
    <span>CR 241070 · Doha, Qatar &amp; Worldwide</span>
    <span>Page 2 of 10</span>
  </div>
</section>

<!-- PAGE 3: ABOUT AWAKENED -->
<section class="page inner-page">
  <div>
    <div class="page-top">
      <span>Awakened · Company Profile 2026</span>
      <span>About Awakened</span>
    </div>
    <div class="page-body">
      <div class="eyebrow">Wellbeing Begins With the Right Support</div>
      <h2>About Awakened</h2>
      <p><strong>Awakened for Consultations and Reservations W.L.L.</strong> (CR 241070, Doha, Qatar) is a Qatar-based wellness advisory, professional matching and curated experiences company serving individuals and organisations in Qatar and worldwide.</p>
      <p>We connect individuals and organizations with suitable independent wellness professionals, tailored wellbeing programmes and carefully curated experiences. Awakened operates strictly as an advisory, matching and coordination company — not a clinical clinic, therapy provider, medical facility or open directory of professionals.</p>

      <h3>Our Vision &amp; Mission</h3>
      <p><strong>Our Vision:</strong> To contribute to healthier, more resilient and fulfilled individuals and workplaces by making trusted, discreet personal and organisational wellbeing support accessible through structured guidance.</p>
      <p><strong>Our Mission:</strong> To understand each client's needs thoroughly before recommending solutions, verify independent expertise carefully, publish clear QAR pricing upfront, and coordinate tailored support with complete discretion and zero sales pressure.</p>

      <h3>Our Three Service Divisions</h3>
      <table class="lux-table">
        <thead>
          <tr>
            <th style="width:34%">Division</th>
            <th style="width:66%">Scope &amp; Commercial Priority</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><span class="bold-forest">01 · Corporate Wellness &amp; Employee Wellbeing</span></td>
            <td><strong>Primary Commercial Priority:</strong> Strategic corporate wellbeing programmes, leadership wellbeing support, confidential 1:1 coaching allocations, specialist workshops, organisational assessments and corporate off-site retreats.</td>
          </tr>
          <tr>
            <td><span class="bold-forest">02 · Confidential Individual Coaching &amp; Matching</span></td>
            <td>Complimentary 15-minute discovery call, paid 90-minute question-based coaching scoring assessment (QAR 1,250, non-clinical), up to three curated independent matches, and coordinated coaching journeys.</td>
          </tr>
          <tr>
            <td><span class="bold-forest">03 · Curated Retreats &amp; Experiences</span></td>
            <td>Reserved participant spots in private retreats, small-group cohorts (8–12 participants max), corporate retreats, seasonal workshops, masterclasses and community gatherings, while upholding every client's right to book venues directly.</td>
          </tr>
        </tbody>
      </table>

      <h3>Five Individual Coaching Focus Areas</h3>
      <p>Personal Growth &amp; Confidence &nbsp;·&nbsp; Career Growth &amp; Transitions &nbsp;·&nbsp; Leadership &amp; Executive Presence &nbsp;·&nbsp; Wellbeing &amp; Lifestyle Integration &nbsp;·&nbsp; Parenting &amp; Family Guidance.</p>
    </div>
  </div>
  <div class="page-foot">
    <span>CR 241070 · Doha, Qatar &amp; Worldwide</span>
    <span>Page 3 of 10</span>
  </div>
</section>

<!-- PAGE 4: CORPORATE WELLNESS -->
<section class="page inner-page">
  <div>
    <div class="page-top">
      <span>Awakened · Company Profile 2026</span>
      <span>01 · Corporate Wellness</span>
    </div>
    <div class="page-body">
      <div class="eyebrow">Division 01 · Primary Commercial Priority</div>
      <h2>Corporate Wellness &amp; Employee Wellbeing</h2>
      <p>Awakened works with businesses, government entities and institutions in Qatar and internationally as a strategic corporate wellness coordination partner — assessing organisational structure and workforce priorities before proposing tailored initiatives.</p>

      <table class="lux-table">
        <thead>
          <tr>
            <th style="width:28%">Service Pillar</th>
            <th style="width:50%">What It Covers</th>
            <th style="width:22%">Delivery Format</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><span class="bold-forest">Employee Wellbeing Programmes</span></td>
            <td>Structured wellbeing initiatives supporting stress awareness, practical daily habits, resilience and sustained engagement across targeted employee groups.</td>
            <td>Multi-month / Annual SOW</td>
          </tr>
          <tr>
            <td><span class="bold-forest">Leadership &amp; Executive Wellbeing</span></td>
            <td>Confidential 1:1 executive coaching allocations starting with individual needs assessment, plus leadership resilience briefings.</td>
            <td>1:1 / Small Leadership Cohort</td>
          </tr>
          <tr>
            <td><span class="bold-forest">Specialist Workshops &amp; Activations</span></td>
            <td>Expert-led talks and practical workshops addressing stress management, communication, sleep habits, movement and work-family balance.</td>
            <td>On-site, Off-site, or Remote</td>
          </tr>
          <tr>
            <td><span class="bold-forest">Organisational Assessments</span></td>
            <td>Structured corporate discovery reviewing workforce profile, existing initiatives and measurable wellbeing indicators before proposal scoping.</td>
            <td>Consultative Proposal &amp; SOW</td>
          </tr>
          <tr>
            <td><span class="bold-forest">Corporate Off-Site Retreats</span></td>
            <td>Leadership and team off-site experiences coordinated with partner venues and caterers. Quotations separate Awakened fees from hotel and direct venue charges.</td>
            <td>Custom Scoped SOW</td>
          </tr>
        </tbody>
      </table>

      <h3>Workforce Scope Fairness</h3>
      <p>Every corporate proposal separates <strong>total workforce</strong>, <strong>eligible employees</strong>, <strong>targeted employees</strong> and <strong>expected participants</strong> — never automatically pricing un-targeted company headcount and never requesting employee-level health histories during scoping.</p>

      <h3>Strict Confidentiality Firewall</h3>
      <p>Individual employee coaching conversations, session reports and Personal Coaching Action Plans remain strictly confidential between client and independent coach. Employers receive only aggregated participation metrics and anonymised feedback above minimum group-size thresholds.</p>
    </div>
  </div>
  <div class="page-foot">
    <span>CR 241070 · Doha, Qatar &amp; Worldwide</span>
    <span>Page 4 of 10</span>
  </div>
</section>

<!-- PAGE 5: INDIVIDUAL COACHING -->
<section class="page inner-page">
  <div>
    <div class="page-top">
      <span>Awakened · Company Profile 2026</span>
      <span>02 · Individual Coaching</span>
    </div>
    <div class="page-body">
      <div class="eyebrow">Division 02 · Personalised &amp; Confidential</div>
      <h2>Confidential Individual Coaching &amp; Matching</h2>
      <p>Awakened identifies your support requirements through a confidential assessment and recommends suitable independent professionals. Awakened coordinates the process, coded communications and follow-up; your chosen independent professional delivers the coaching sessions.</p>

      <h3>Four-Stage Client Journey &amp; Public Pricing (QAR)</h3>
      <table class="lux-table">
        <thead>
          <tr>
            <th style="width:28%">Service / Stage</th>
            <th style="width:24%">Public Price (QAR)</th>
            <th style="width:48%">Scope &amp; Client Rights</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><span class="bold-forest">1. Discovery Call</span></td>
            <td><span class="bold-forest">Free · 15 minutes</span></td>
            <td>Complimentary introductory call to understand initial needs and explain how Awakened works — no commitment.</td>
          </tr>
          <tr>
            <td><span class="bold-forest">2. Needs Assessment</span></td>
            <td><span class="bold-forest">QAR 1,250 · 90 minutes</span></td>
            <td>Distinct non-clinical, question-based coaching scoring assessment led by Awakened (separate from coaching plans) where lower scores identify priority domains to match suitable coaches — including health &amp; wellness coaches strictly for coaching only, with no diagnosis or therapy intended.</td>
          </tr>
          <tr>
            <td><span class="bold-forest">3. Professional Matching</span></td>
            <td><span class="bold-forest">Up to 3 recommendations</span></td>
            <td>Based on suitability, experience, expertise and client requirements — never price alone. You may accept, request another match, or decline without pressure.</td>
          </tr>
          <tr>
            <td><span class="bold-forest">4. Your Coaching Journey</span></td>
            <td><span class="bold-forest">Individual 60-min: From QAR 600<br/>4- &amp; 8-Session Plans: Tailored quotation</span></td>
            <td>Delivered by your chosen independent coach. Exact QAR plan totals are calculated post-match from your coach's agreed rate and confirmed in writing prior to payment.</td>
          </tr>
        </tbody>
      </table>

      <div class="callout-gold">
        <p style="margin:0"><strong>Contractual Currency Policy:</strong> All prices and payments are denominated in Qatari Riyals (QAR). Any USD amount displayed is an indicative conversion for convenience only. The applicable QAR price is the contractual amount payable.</p>
      </div>

      <h3>Unified Five-Step Methodology (Applied Across All Divisions)</h3>
      <p><span class="step-num">01 Assess</span> Understand requirements before recommending &nbsp;·&nbsp; <span class="step-num">02 Match</span> Identify suitable vetted professionals &amp; partners &nbsp;·&nbsp; <span class="step-num">03 Propose</span> Issue clear QAR scope &amp; terms &nbsp;·&nbsp; <span class="step-num">04 Coordinate &amp; Execute</span> Align scheduling &amp; delivery &nbsp;·&nbsp; <span class="step-num">05 Review &amp; Follow Up</span> Confirm satisfaction &amp; next steps.</p>
    </div>
  </div>
  <div class="page-foot">
    <span>CR 241070 · Doha, Qatar &amp; Worldwide</span>
    <span>Page 5 of 10</span>
  </div>
</section>

<!-- PAGE 6: CURATED RETREATS & EXPERIENCES -->
<section class="page inner-page">
  <div>
    <div class="page-top">
      <span>Awakened · Company Profile 2026</span>
      <span>03 · Retreats &amp; Experiences</span>
    </div>
    <div class="page-body">
      <div class="eyebrow">Division 03 · Qatar &amp; Worldwide</div>
      <h2>Curated Retreats &amp; Experiences</h2>
      <p>Awakened designs and coordinates curated wellness retreats, seasonal workshops, masterclasses and community gatherings in Qatar and internationally — operated on an enquiry-first basis until dates, partner venues and availability are confirmed in writing.</p>

      <h3>Offerings Within This Division</h3>
      <ul class="clean-list">
        <li><strong>Private Curated Retreats:</strong> Bespoke 2–7 night itineraries for 1–4 guests combining personal consultancy touchpoints and restorative programming.</li>
        <li><strong>Small-Group Curated Retreats:</strong> Facilitated cohorts (8–12 participants max) hosted at vetted partner venues in Qatar and regionally.</li>
        <li><strong>Corporate Off-Site Retreats:</strong> Custom leadership and cross-functional team off-sites scoped under a formal Corporate Statement of Work.</li>
        <li><strong>Seasonal Workshops, Masterclasses &amp; Book Club:</strong> Structured learning experiences including <em>Stillness in Motion</em>, <em>Leadership &amp; Longevity</em>, <em>The Art of Rest</em>, plus our upcoming Curated Book Club (coming soon — waitlist open).</li>
        <li><strong>Meal-Prep &amp; Catering Coordination:</strong> Where nutrition or meal plans are requested, Awakened coordinates with vetted external meal-prep and catering companies for healthy food and subscription options.</li>
      </ul>

      <div class="callout-gold">
        <h3>Reserved Spots &amp; Accommodation Payment Clarity (CR Activity 799019)</h3>
        <p>Awakened curates retreat experiences and sells <strong>reserved participant spots</strong> with optional hotel/venue reservation facilitation where arranged, while <strong>preserving every client's full right to book and settle hotel accommodation or partner venues directly in their own right</strong>.</p>
        <p style="margin-bottom:0">Awakened does not own hotels or offer bundled tour-operator packages or combined hotel checkouts. Every written quotation itemises Awakened's reserved-spot and coordination fees separately from third-party venue/accommodation arrangements and clearly states payment recipients and cancellation terms before commitment.</p>
      </div>
    </div>
  </div>
  <div class="page-foot">
    <span>CR 241070 · Doha, Qatar &amp; Worldwide</span>
    <span>Page 6 of 10</span>
  </div>
</section>

<!-- PAGE 7: OUR VALUES & NON-MEDICAL SCOPE -->
<section class="page inner-page">
  <div>
    <div class="page-top">
      <span>Awakened · Company Profile 2026</span>
      <span>Values &amp; Scope</span>
    </div>
    <div class="page-body">
      <div class="eyebrow">Guiding Principles</div>
      <h2>Our Values &amp; Non-Medical Scope</h2>
      <p>Every Awakened engagement is shaped by quiet professionalism, clear boundaries and respect for the people and organisations we serve.</p>

      <div class="step-grid">
        <div class="step-card">
          <span class="step-num">01</span> <strong>Discretion Above All</strong> — Sensitive contexts, executive enquiries and individual coaching goals are handled privately and systematically separated from third-party disclosures.
        </div>
        <div class="step-card">
          <span class="step-num">02</span> <strong>Assess Before Recommending</strong> — We do not sell generic templates or push pre-packed catalogues. Every corporate proposal, individual match or retreat begins with structured discovery.
        </div>
        <div class="step-card">
          <span class="step-num">03</span> <strong>Clarity Before Commitment</strong> — Contractual QAR pricing, payment recipients, provider roles and cancellation terms are presented plainly in writing before any financial commitment.
        </div>
        <div class="step-card">
          <span class="step-num">04</span> <strong>Independent Accountability</strong> — Awakened focuses on curation, matching and coordination while vetted independent practitioners and hospitality venues remain accountable within their own specialist domains.
        </div>
      </div>

      <h3>Explicit Non-Clinical Scope &amp; Medical-Data Exclusion</h3>
      <p>Awakened's question-based coaching scoring assessment, coaching plans (including non-clinical health &amp; wellness coaching), corporate wellbeing advisory and curated retreats support personal development, leadership resilience and lifestyle goals solely. They do NOT constitute medical care, psychotherapy, psychological diagnosis, or clinical treatment, and Awakened does not solicit medical records, diagnoses, or clinical histories across its online forms or coaching assessments.</p>
      <p>Where clinical care is needed, clients are encouraged to consult appropriately licensed healthcare professionals alongside or instead of coaching. <strong>In any urgent health or safety emergency in Qatar, please call 999 or your local emergency service immediately.</strong></p>
    </div>
  </div>
  <div class="page-foot">
    <span>CR 241070 · Doha, Qatar &amp; Worldwide</span>
    <span>Page 7 of 10</span>
  </div>
</section>

<!-- PAGE 8: OUR NETWORK & PROFESSIONAL STANDARDS -->
<section class="page inner-page">
  <div>
    <div class="page-top">
      <span>Awakened · Company Profile 2026</span>
      <span>Our Network &amp; Standards</span>
    </div>
    <div class="page-body">
      <div class="eyebrow">Quality &amp; Confidentiality Safeguards</div>
      <h2>Our Network &amp; Professional Standards</h2>

      <div class="callout-gold">
        <h3>Curated Matching — Not an Open Directory</h3>
        <p style="margin-bottom:0">Awakened does not operate as an open professional directory. We identify and recommend suitable independent professionals based on your needs, preferences and the requirements of your engagement.</p>
      </div>

      <h3>Rigorous Independent Vetting</h3>
      <p>Every independent advisor, coach and workshop facilitator in our network is reviewed for relevant qualifications, practical experience, scope of practice and ethical conduct before any client match is made. Public individual profiles appear only once vetting, partnership agreements and explicit listing consent are completed.</p>

      <h3>Privacy, Non-Recording &amp; Documentation Architecture</h3>
      <ul class="clean-list">
        <li><strong>No Routine Recording or Transcripts:</strong> Coaching sessions are not routinely audio- or video-recorded, and transcripts are not automatically generated.</li>
        <li><strong>Coded Client Coordination:</strong> Individual coaching clients receive a personalised coded email address for session scheduling using neutral subject lines with zero personal health details.</li>
        <li><strong>Three-Tier Confidentiality Discipline:</strong> Client-facing Personal Coaching Action Plans are kept strictly separate from concise internal Coach Session Reports and restricted-access Incident/Safeguarding records.</li>
        <li><strong>Lawful Limits Explained Transparently:</strong> Awakened never promises absolute confidentiality; narrow statutory exceptions apply where disclosure is required by Qatari law, court order, or imminent risk to life or safety.</li>
      </ul>
    </div>
  </div>
  <div class="page-foot">
    <span>CR 241070 · Doha, Qatar &amp; Worldwide</span>
    <span>Page 8 of 10</span>
  </div>
</section>

<!-- PAGE 9: CONTACT -->
<section class="page inner-page">
  <div>
    <div class="page-top">
      <span>Awakened · Company Profile 2026</span>
      <span>Contact</span>
    </div>
    <div class="page-body">
      <div class="eyebrow">Enquiries &amp; Partnerships</div>
      <h2>Contact Awakened</h2>
      <p>To request a corporate wellbeing proposal, schedule a complimentary 15-minute individual discovery call, or enquire about curated retreats and network partnerships, please contact us directly. Our team responds personally within 24 business hours.</p>

      <div class="contact-card">
        <div class="c-row"><span class="c-lbl">Company:</span> Awakened for Consultations and Reservations W.L.L.</div>
        <div class="c-row"><span class="c-lbl">Commercial Registration:</span> CR 241070 (Doha, Qatar)</div>
        <div class="c-row"><span class="c-lbl">Telephone / WhatsApp:</span> <span class="ltr">+974 7710 6177</span></div>
        <div class="c-row"><span class="c-lbl">Email:</span> info@gotawakened.com</div>
        <div class="c-row"><span class="c-lbl">Website:</span> www.gotawakened.com</div>
        <div class="c-row"><span class="c-lbl">Office Address:</span> Zone 53, Street 627, Building 23, 2nd Floor, Office 1, Doha, Qatar</div>
        <div class="adv-note">
          <strong>Advisory Notice:</strong> Awakened coaching and wellbeing services are designed to support personal development, organisational wellbeing and lifestyle goals. They are not a substitute for medical, psychiatric or emergency care. Please consult an appropriately qualified healthcare professional for medical diagnosis, treatment or urgent health concerns. In an emergency, call 999.
        </div>
      </div>

      <h3>Dedicated Enquiry Pathways Online</h3>
      <p><strong>Corporate Enquiries:</strong> www.gotawakened.com/organizations &nbsp;·&nbsp; <strong>Individual Coaching:</strong> www.gotawakened.com/individuals &nbsp;·&nbsp; <strong>Retreats &amp; Experiences:</strong> www.gotawakened.com/retreats &nbsp;·&nbsp; <strong>General Contact:</strong> www.gotawakened.com/contact</p>
    </div>
  </div>
  <div class="page-foot">
    <span>CR 241070 · Doha, Qatar &amp; Worldwide</span>
    <span>Page 9 of 10</span>
  </div>
</section>

<!-- PAGE 10: BACK COVER -->
<section class="page cover-page">
  <div class="frame-outer"></div>
  <div class="frame-inner"></div>
  <div class="corner-dot cd-tl"></div>
  <div class="corner-dot cd-tr"></div>
  <div class="corner-dot cd-bl"></div>
  <div class="corner-dot cd-br"></div>

  <img src="${logoDataUri}" class="cover-logo" alt="Awakened" style="margin-bottom:18mm" />
  <h2 class="cover-title" style="font-size:25pt; border:none; padding:0; margin-bottom:5mm">Awakened</h2>
  <p style="font-family:'Cormorant Garamond',Georgia,serif; font-style:italic; font-size:14pt; color:#FAF7F2; margin:0 0 12mm 0">“Wellbeing Begins With the Right Support.”</p>
  <div class="cover-meta" style="margin-bottom:0">
    info@gotawakened.com &nbsp;·&nbsp; <span class="ltr">+974 7710 6177</span><br/>
    www.gotawakened.com<br/>
    CR: 241070 &nbsp;·&nbsp; Doha, Qatar &amp; Worldwide
  </div>
</section>

</body>
</html>`;
}

function buildArabicHtml() {
  return `<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8" />
${FONTS_HEAD}
<style>${sharedStyles(true)}</style>
</head>
<body>

<!-- PAGE 1: COVER -->
<section class="page cover-page">
  <div class="frame-outer"></div>
  <div class="frame-inner"></div>
  <div class="corner-dot cd-tl"></div>
  <div class="corner-dot cd-tr"></div>
  <div class="corner-dot cd-bl"></div>
  <div class="corner-dot cd-br"></div>

  <img src="${logoDataUri}" class="cover-logo" alt="Awakened" />
  <div class="cover-eyebrow">استشارات العافية &nbsp;·&nbsp; المواءمة المهنية &nbsp;·&nbsp; التجارب المختارة</div>
  <h1 class="cover-title">الملف التعريفي للشركة</h1>
  <div class="cover-meta">
    العافية المؤسسية &nbsp;·&nbsp; التوجيه الفردي السري &nbsp;·&nbsp; الرحلات والتجارب المختارة<br/>
    قطر وحول العالم &nbsp;·&nbsp; السجل التجاري: <span class="ltr">241070</span> &nbsp;·&nbsp; <span class="ltr">www.gotawakened.com</span>
  </div>
  <div class="cover-rule">
    <span class="line"></span><span class="diamond">◆</span><span class="line"></span>
  </div>
</section>

<!-- PAGE 2: CONTENTS -->
<section class="page inner-page">
  <div>
    <div class="page-top">
      <span>أوايكند · الملف التعريفي للشركة ٢٠٢٦</span>
      <span>النسخة العربية</span>
    </div>
    <div class="page-body">
      <h2>المحتويات</h2>
      <div class="toc-list">
        <div class="toc-row major"><span>نبذة عن أوايكند</span><span class="toc-dots"></span><span class="toc-pg">٣</span></div>
        <div class="toc-row sub"><span>الهوية والرؤية والرسالة</span><span class="toc-dots"></span><span class="toc-pg">٣</span></div>
        <div class="toc-row sub"><span>أقسام الخدمات الثلاثة ومجالات التوجيه الخمسة</span><span class="toc-dots"></span><span class="toc-pg">٣</span></div>

        <div class="toc-row major"><span>٠١ · العافية المؤسسية ورفاهية الموظفين</span><span class="toc-dots"></span><span class="toc-pg">٤</span></div>
        <div class="toc-row sub"><span>محاور البرامج وصيغ التنفيذ</span><span class="toc-dots"></span><span class="toc-pg">٤</span></div>
        <div class="toc-row sub"><span>عدالة تسعير القوى العاملة وحاجز السرية المؤسسية</span><span class="toc-dots"></span><span class="toc-pg">٤</span></div>

        <div class="toc-row major"><span>٠٢ · التوجيه الفردي السري والمواءمة المهنية</span><span class="toc-dots"></span><span class="toc-pg">٥</span></div>
        <div class="toc-row sub"><span>رحلة العميل من أربع خطوات والأسعار المعلنة بالريال القطري</span><span class="toc-dots"></span><span class="toc-pg">٥</span></div>
        <div class="toc-row sub"><span>المنهجية التشغيلية الموحدة (٥ خطوات)</span><span class="toc-dots"></span><span class="toc-pg">٥</span></div>

        <div class="toc-row major"><span>٠٣ · رحلات العافية والتجارب المختارة</span><span class="toc-dots"></span><span class="toc-pg">٦</span></div>
        <div class="toc-row sub"><span>الرحلات الخاصة والجماعية والمؤسسية وورش العمل والتموين</span><span class="toc-dots"></span><span class="toc-pg">٦</span></div>
        <div class="toc-row sub"><span>وضوح الحجز الفندقي والمدفوعات المباشرة</span><span class="toc-dots"></span><span class="toc-pg">٦</span></div>

        <div class="toc-row major"><span>قيمنا الجوهرية والنطاق غير الطبي</span><span class="toc-dots"></span><span class="toc-pg">٧</span></div>

        <div class="toc-row major"><span>شبكتنا المهنية ومعايير الجودة</span><span class="toc-dots"></span><span class="toc-pg">٨</span></div>
        <div class="toc-row sub"><span>مواءمة مخصصة وليس دليلاً عاماً مفتوحاً</span><span class="toc-dots"></span><span class="toc-pg">٨</span></div>
        <div class="toc-row sub"><span>التحقق المهني والخصوصية وعدم التسجيل الروتيني</span><span class="toc-dots"></span><span class="toc-pg">٨</span></div>

        <div class="toc-row major"><span>التواصل والبيانات الرسمية</span><span class="toc-dots"></span><span class="toc-pg">٩</span></div>
      </div>
    </div>
  </div>
  <div class="page-foot">
    <span>السجل التجاري ٢٤١٠٧٠ · الدوحة، قطر وحول العالم</span>
    <span>صفحة ٢ من ١٠</span>
  </div>
</section>

<!-- PAGE 3: ABOUT AWAKENED -->
<section class="page inner-page">
  <div>
    <div class="page-top">
      <span>أوايكند · الملف التعريفي للشركة ٢٠٢٦</span>
      <span>نبذة عن أوايكند</span>
    </div>
    <div class="page-body">
      <div class="eyebrow">تبدأ العافية بالدعم المناسب</div>
      <h2>نبذة عن أوايكند</h2>
      <p><strong>شركة أوايكند للاستشارات والحجوزات ذ.م.م</strong> (السجل التجاري ٢٤١٠٧٠، الدوحة، قطر) هي شركة استشارات عافية ومواءمة مهنية وتنسيق تجارب مختارة تخدم الأفراد والمؤسسات في دولة قطر وحول العالم.</p>
      <p>نربط الأفراد والمؤسسات بالمختصين المستقلين المناسبين، وبرامج العافية المصممة حسب الحاجة، والتجارب المختارة بعناية. وتعمل أوايكند حصرياً كشركة استشارية وتنسيقية للمواءمة — وليست عيادة طبية أو مركز علاج نفسي أو دليلاً عاماً مفتوحاً للمختصين.</p>

      <h3>رؤيتنا ورسالتنا</h3>
      <p><strong>رؤيتنا:</strong> الإسهام في بناء حياة أكثر توازناً وإنتاجية للأفراد وبيئات العمل من خلال إتاحة دعم موثوق وخصوصي للعافية عبر التوجيه المنظم.</p>
      <p><strong>رسالتنا:</strong> فهم احتياجات كل عميل بدقة قبل تقديم التوصيات، والتحقق الصارم من مؤهلات المختصين المستقلين، وإعلان الأسعار بوضوح بالريال القطري مسبقاً، وتنسيق الدعم المناسب بسرية تامة ودون أي ضغط بيعي.</p>

      <h3>أقسام الخدمات الثلاثة</h3>
      <table class="lux-table">
        <thead>
          <tr>
            <th style="width:34%">القسم</th>
            <th style="width:66%">النطاق والأولوية التجارية</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><span class="bold-forest">٠١ · العافية المؤسسية ورفاهية الموظفين</span></td>
            <td><strong>الأولوية التجارية الرئيسية:</strong> برامج استراتيجية لرفاهية الموظفين، ودعم رفاهية القيادات، ومخصصات التوجيه السري الفردي، وورش العمل التخصصية، والتقييمات المؤسسية، والرحلات المؤسسية.</td>
          </tr>
          <tr>
            <td><span class="bold-forest">٠٢ · التوجيه الفردي السري والمواءمة المهنية</span></td>
            <td>مكالمة استكشافية مجانية لمدة ١٥ دقيقة، وتقييم احتياجات غير سريري يعتمد على نظام الأسئلة والدرجات لمدة ٩٠ دقيقة (١٬٢٥٠ ر.ق)، وما يصل إلى ٣ ترشيحات لمختصين مستقلين مناسبين، وتنسيق رحلة التوجيه.</td>
          </tr>
          <tr>
            <td><span class="bold-forest">٠٣ · رحلات العافية والتجارب المختارة</span></td>
            <td>مقاعد مشاركة محجوزة في رحلات خاصة، ومجموعات محدودة (٨–١٢ مشاركاً بحد أقصى)، ورحلات مؤسسية، وورش عمل موسمية وماستركلاس ولقاءات مجتمعية، مع صون حق العميل الكامل في حجز المواقع أو الفنادق مباشرة.</td>
          </tr>
        </tbody>
      </table>

      <h3>مجالات التوجيه الفردي الخمسة</h3>
      <p>النمو الشخصي والثقة &nbsp;·&nbsp; التطور المهني والتحولات الوظيفية &nbsp;·&nbsp; القيادة والحضور التنفيذي &nbsp;·&nbsp; توازن نمط الحياة &nbsp;·&nbsp; التوجيه الأسري والتربوي.</p>
    </div>
  </div>
  <div class="page-foot">
    <span>السجل التجاري ٢٤١٠٧٠ · الدوحة، قطر وحول العالم</span>
    <span>صفحة ٣ من ١٠</span>
  </div>
</section>

<!-- PAGE 4: CORPORATE WELLNESS -->
<section class="page inner-page">
  <div>
    <div class="page-top">
      <span>أوايكند · الملف التعريفي للشركة ٢٠٢٦</span>
      <span>٠١ · العافية المؤسسية</span>
    </div>
    <div class="page-body">
      <div class="eyebrow">القسم ٠١ · الأولوية التجارية الرئيسية</div>
      <h2>العافية المؤسسية ورفاهية الموظفين</h2>
      <p>تتعاون أوايكند مع الشركات والجهات الحكومية والمؤسسات في قطر وحول العالم كشريك تنسيقي استراتيجي للعافية المؤسسية — حيث نقيم أولويات المؤسسة وهيكلتها أولاً قبل اقتراح الورش أو البرامج أو مخصصات التوجيه.</p>

      <table class="lux-table">
        <thead>
          <tr>
            <th style="width:28%">محور الخدمة</th>
            <th style="width:50%">ما يشمله المحور</th>
            <th style="width:22%">صيغة التنفيذ</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><span class="bold-forest">برامج رفاهية الموظفين</span></td>
            <td>مبادرات منظمة تدعم الوعي بالضغوط، والعادات اليومية المستدامة، والمرونة النفسية، وتفاعل الفرق المستهدفة.</td>
            <td>برامج ممتدة / سنوية (SOW)</td>
          </tr>
          <tr>
            <td><span class="bold-forest">رفاهية القيادات والتنفيذيين</span></td>
            <td>مخصصات توجيه فردي سري لكبار القادة تبدأ بتقييم خاص، إلى جانب جلسات مرونة وتوازن للفرق القيادية.</td>
            <td>فردي / مجموعة قيادية</td>
          </tr>
          <tr>
            <td><span class="bold-forest">ورش العمل التخصصية والفعاليات</span></td>
            <td>لقاءات وورش عملية يقودها مختصون حول إدارة الضغوط، والتواصل الفعّال، وجودة النوم، والحركة، والتوازن الأسري.</td>
            <td>حضوري أو خارج المقر أو عن بُعد</td>
          </tr>
          <tr>
            <td><span class="bold-forest">التقييم المؤسسي واستراتيجية العافية</span></td>
            <td>دراسة استكشافية لملف القوى العاملة والمبادرات القائمة وتحديد مؤشرات القياس الإدارية قبل تسعير المقترح.</td>
            <td>مقترح استشاري ونطاق عمل</td>
          </tr>
          <tr>
            <td><span class="bold-forest">الرحلات المؤسسية خارج المقر</span></td>
            <td>تجارب قيادية وجماعية بالتنسيق مع مواقع وشركات تموين معتمدة، مع فصل أتعاب أوايكند عن رسوم الفنادق والمواقع المباشرة.</td>
            <td>وثيقة نطاق عمل مخصصة</td>
          </tr>
        </tbody>
      </table>

      <h3>عدالة تسعير القوى العاملة</h3>
      <p>يفصل كل مقترح مؤسسي بين <strong>إجمالي عدد الموظفين</strong>، و<strong>الموظفين المؤهلين</strong>، و<strong>الفئة المستهدفة</strong>، و<strong>المشاركة المتوقعة</strong> — دون تسعير تلقائي لكامل كادر الشركة، ودون طلب أي ملفات أو معلومات صحية فردية أثناء الدراسة التجارية.</p>

      <h3>حاجز السرية التامة</h3>
      <p>تبقى جلسات التوجيه الفردي للموظفين وتقاريرهم وخطط عملهم سرية بالكامل بين المشارك والمستشار المستقل؛ ولا تتلقى جهة العمل سوى تقارير حضور وإفادات مجمّعة مجهولة الهوية وفق حدود تجميع دنيا.</p>
    </div>
  </div>
  <div class="page-foot">
    <span>السجل التجاري ٢٤١٠٧٠ · الدوحة، قطر وحول العالم</span>
    <span>صفحة ٤ من ١٠</span>
  </div>
</section>

<!-- PAGE 5: INDIVIDUAL COACHING -->
<section class="page inner-page">
  <div>
    <div class="page-top">
      <span>أوايكند · الملف التعريفي للشركة ٢٠٢٦</span>
      <span>٠٢ · التوجيه الفردي</span>
    </div>
    <div class="page-body">
      <div class="eyebrow">القسم ٠٢ · التوجيه السري والمواءمة</div>
      <h2>التوجيه الفردي السري والمواءمة المهنية</h2>
      <p>تحدد أوايكند احتياجاتك عبر تقييم سري منظم وترشّح المختصين المستقلين الأنسب لحالتك. وتتولى أوايكند المواءمة والتنسيق والبريد المرمّز والمتابعة، بينما يقدّم المختص المستقل المختار جلسات التوجيه الفردية.</p>

      <h3>رحلة العميل من أربع خطوات والأسعار المعلنة بالريال القطري</h3>
      <table class="lux-table">
        <thead>
          <tr>
            <th style="width:28%">المرحلة / الخدمة</th>
            <th style="width:24%">السعر المعلن (ر.ق)</th>
            <th style="width:48%">النطاق وحقوق العميل</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><span class="bold-forest">١. المكالمة الاستكشافية</span></td>
            <td><span class="bold-forest">مجانية · ١٥ دقيقة</span></td>
            <td>محادثة تعريفية مجانية لفهم احتياجاتك الأولية وتوضيح آلية عمل أوايكند دون أي التزام.</td>
          </tr>
          <tr>
            <td><span class="bold-forest">٢. تقييم الاحتياجات</span></td>
            <td><span class="bold-forest">١٬٢٥٠ ر.ق · ٩٠ دقيقة</span></td>
            <td>تقييم مستقل غير سريري يعتمد على نظام الأسئلة والدرجات (منفصل عن خطط التوجيه) لتحديد المجالات ذات الدرجات الأقل ومطابقة العميل مع المستشار الأنسب — بمن فيهم مستشارو الصحة والعافية لأغراض التوجيه فقط دون تشخيص أو علاج.</td>
          </tr>
          <tr>
            <td><span class="bold-forest">٣. المواءمة المهنية</span></td>
            <td><span class="bold-forest">حتى ٣ ترشيحات مناسبة</span></td>
            <td>تعتمد على الملاءمة والخبرة والتخصص ومتطلباتك الفردية — وليس السعر وحده. ولك حرية القبول أو طلب بديل أو الرفض دون ضغط.</td>
          </tr>
          <tr>
            <td><span class="bold-forest">٤. رحلة التوجيه الفردي</span></td>
            <td><span class="bold-forest">الجلسة (٦٠ د): ابتداءً من ٦٠٠ ر.ق<br/>خطط ٤ و٨ جلسات: عرض سعر مخصص</span></td>
            <td>يقدّمها المختص المستقل المختار؛ وتُحتسب الأسعار النهائية لخطط ٤ أو ٨ جلسات بالريال بعد المواءمة وتُؤكَّد كتابياً قبل الدفع.</td>
          </tr>
        </tbody>
      </table>

      <div class="callout-gold">
        <p style="margin:0"><strong>سياسة العملة التعاقدية:</strong> تُحدَّد جميع الأسعار والمدفوعات بالريال القطري (QAR). وأي مبلغ يُعرض بالدولار الأمريكي هو تحويل تقديري استرشادي للتيسير فقط، ويُعد السعر بالريال القطري هو القيمة التعاقدية المستحقة للدفع.</p>
      </div>

      <h3>المنهجية الموحدة من خمس خطوات (عبر جميع الأقسام)</h3>
      <p><span class="step-num">٠١ التقييم</span> فهم الاحتياجات قبل التوصية &nbsp;·&nbsp; <span class="step-num">٠٢ المواءمة</span> اختيار المختصين والشركاء المعتمدين &nbsp;·&nbsp; <span class="step-num">٠٣ العرض</span> تقديم النطاق والأسعار بالريال &nbsp;·&nbsp; <span class="step-num">٠٤ التنسيق والتنفيذ</span> إدارة المواعيد والتنفيذ &nbsp;·&nbsp; <span class="step-num">٠٥ المراجعة والمتابعة</span> تقييم الأثر والخطوات اللاحقة.</p>
    </div>
  </div>
  <div class="page-foot">
    <span>السجل التجاري ٢٤١٠٧٠ · الدوحة، قطر وحول العالم</span>
    <span>صفحة ٥ من ١٠</span>
  </div>
</section>

<!-- PAGE 6: CURATED RETREATS & EXPERIENCES -->
<section class="page inner-page">
  <div>
    <div class="page-top">
      <span>أوايكند · الملف التعريفي للشركة ٢٠٢٦</span>
      <span>٠٣ · الرحلات والتجارب</span>
    </div>
    <div class="page-body">
      <div class="eyebrow">القسم ٠٣ · قطر وحول العالم</div>
      <h2>رحلات العافية والتجارب المختارة</h2>
      <p>تصمم أوايكند وتنسق رحلات العافية المخصصة، وورش العمل الموسمية، والدروس الرئيسية (ماستركلاس)، واللقاءات المجتمعية المختارة في قطر وحول العالم — وتُدار بنظام الاستفسار المسبق حتى تأكيد التواريخ والمواقع الشريكة كتابياً.</p>

      <h3>الخدمات والبرامج ضمن هذا القسم</h3>
      <ul class="clean-list">
        <li><strong>الرحلات الخاصة المخصصة:</strong> برامج مخصصة من ٢ إلى ٧ ليالٍ لـ ١ إلى ٤ ضيوف تجمع بين الاستشارات الشخصية وممارسات التوازن.</li>
        <li><strong>الرحلات الجماعية المحدودة:</strong> مجموعات من ٨ إلى ١٢ مشاركاً بحد أقصى في مواقع شريكة منتقاة داخل قطر وإقليمياً.</li>
        <li><strong>الرحلات المؤسسية خارج المقر:</strong> برامج للقيادات والفرق تُصمَّم وتُسعَّر وفق وثيقة نطاق عمل مؤسسية معتمدة.</li>
        <li><strong>ورش العمل والماستركلاس ونادي الكتاب:</strong> تجارب تعليمية موسمية مثل «السكون في الحركة» و«القيادة والاستدامة الشخصية» و«فن الراحة»، بالإضافة إلى نادي الكتاب المختار (قريباً — قائمة الانتظار متاحة).</li>
        <li><strong>شركاء الوجبات الصحية والتموين:</strong> عند طلب خيارات غذائية، تنسّق أوايكند مع شركات شريكة لتجهيز الوجبات والتموين لتوفير طعام صحي واشتراكات غذائية.</li>
      </ul>

      <div class="callout-gold">
        <h3>المقاعد المحجوزة ووضوح الحجز الفندقي المباشر (نشاط السجل 799019)</h3>
        <p>تتولى أوايكند تصميم تجارب الرحلات وبيع <strong>مقاعد مشاركة محجوزة</strong> مع إتاحة تسهيل اختياري لحجز الفندق أو الموقع عند الطلب، <strong>مع صون حق كل عميل الكامل في حجز وسداد الإقامة الفندقية أو المواقع الشريكة مباشرة بنفسه</strong>.</p>
        <p style="margin-bottom:0">لا تمتلك أوايكند فنادق ولا تبيع باقات سياحية مدمجة ولا تفرض دفعاً إلكترونياً موحداً للإقامة. ويفصل كل عرض مكتوب رسوم المقعد والتنسيق من أوايكند عن ترتيبات الإقامة لدى الأطراف الثالثة مع بيان المستلم وشروط الإلغاء قبل أي التزام.</p>
      </div>
    </div>
  </div>
  <div class="page-foot">
    <span>السجل التجاري ٢٤١٠٧٠ · الدوحة، قطر وحول العالم</span>
    <span>صفحة ٦ من ١٠</span>
  </div>
</section>

<!-- PAGE 7: OUR VALUES & NON-MEDICAL SCOPE -->
<section class="page inner-page">
  <div>
    <div class="page-top">
      <span>أوايكند · الملف التعريفي للشركة ٢٠٢٦</span>
      <span>القيم والنطاق غير الطبي</span>
    </div>
    <div class="page-body">
      <div class="eyebrow">المبادئ الحاكمة</div>
      <h2>قيمنا الجوهرية والنطاق غير الطبي</h2>
      <p>يُبنى كل تعاون مع أوايكند على المهنية الهادئة، ووضوح الحدود التعاقدية، واحترام خصوصية الأفراد والمؤسسات.</p>

      <div class="step-grid">
        <div class="step-card">
          <span class="step-num">٠١</span> <strong>الخصوصية أولاً</strong> — تُدار بيانات العملاء واستشارات التنفيذيين وأهداف التوجيه بتقدير صارم مع فصل كامل للسجلات الفردية عن أي أطراف خارجية.
        </div>
        <div class="step-card">
          <span class="step-num">٠٢</span> <strong>الفهم والتقييم قبل التوصية</strong> — لا نبيع قوالب جاهزة؛ بل يبدأ كل مقترح مؤسسي أو مواءمة فردية أو رحلة عافية بدراسة احتياجات فعلية.
        </div>
        <div class="step-card">
          <span class="step-num">٠٣</span> <strong>الوضوح قبل الالتزام</strong> — تُعرض الأسعار بالريال القطري، والجهات المستلمة للدفع، وأدوار المزودين، وشروط الإلغاء بوضوح كتابي قبل أي دفع.
        </div>
        <div class="step-card">
          <span class="step-num">٠٤</span> <strong>استقلالية واضحة</strong> — تتولى أوايكند الاستشارة والمواءمة والتنسيق، بينما يتحمل المختصون المستقلون ومواقع الضيافة مسؤولية خدماتهم التخصصية.
        </div>
      </div>

      <h3>النطاق غير الطبي واستبعاد السجلات الطبية</h3>
      <p>تهدف خدمات التقييم بالدرجات، والتوجيه الفردي (بما فيه توجيه الصحة والعافية غير السريري)، والعافية المؤسسية، والرحلات من أوايكند إلى دعم التطوير الشخصي ومرونة القيادة وأهداف نمط الحياة فقط؛ وليست رعاية طبية أو علاجاً نفسياً أو تشخيصاً سريرياً، ولا تطلب أوايكند أي سجلات أو تشخيصات طبية عبر استمارات الموقع أو التقييم.</p>
      <p>وعند الحاجة إلى رعاية طبية متخصصة، يُنصح العميل بمراجعة مختص رعاية صحية مرخص. <strong>وفي حالات الطوارئ الصحية أو الأمنية في قطر، يُرجى الاتصال فوراً بالرقم <span class="ltr">999</span> أو رقم الطوارئ المحلي.</strong></p>
    </div>
  </div>
  <div class="page-foot">
    <span>السجل التجاري ٢٤١٠٧٠ · الدوحة، قطر وحول العالم</span>
    <span>صفحة ٧ من ١٠</span>
  </div>
</section>

<!-- PAGE 8: OUR NETWORK & PROFESSIONAL STANDARDS -->
<section class="page inner-page">
  <div>
    <div class="page-top">
      <span>أوايكند · الملف التعريفي للشركة ٢٠٢٦</span>
      <span>شبكتنا المهنية ومعاييرنا</span>
    </div>
    <div class="page-body">
      <div class="eyebrow">ضوابط الجودة والخصوصية</div>
      <h2>شبكتنا المهنية ومعايير الجودة</h2>

      <div class="callout-gold">
        <h3>مواءمة مخصصة — وليست دليلاً عاماً</h3>
        <p style="margin-bottom:0">لا تعمل أوايكند كدليل عام مفتوح للمختصين، بل نتولى تحديد وترشيح مختصين مستقلين ملائمين بناءً على احتياجاتك وتفضيلاتك ومتطلبات خدمتك.</p>
      </div>

      <h3>مراجعة صارمة للمختصين المستقلين</h3>
      <p>يخضع كل مستشار ومدرب وميسّر ورش عمل في شبكتنا لمراجعة شاملة للمؤهلات العلمية، والخبرة العملية، ونطاق الممارسة، والمعايير الأخلاقية قبل إجراء أي مواءمة. ولا تُنشر الملفات الفردية علناً إلا بعد إتمام التحقق وتوقيع الاتفاقيات وأخذ موافقة النشر الصريحة.</p>

      <h3>الخصوصية وعدم التسجيل وبنية التوثيق</h3>
      <ul class="clean-list">
        <li><strong>عدم التسجيل الروتيني أو التفريغ:</strong> لا تُسجَّل جلسات التوجيه صوتياً أو مرئياً بشكل روتيني، ولا تُنشأ لها نصوص تفريغ آلية.</li>
        <li><strong>بريد تنسيقي مرمّز:</strong> يحصل كل عميل على عنوان بريد إلكتروني مرمّز لمراسلات الجلسات بعناوين محايدة خالية من أي تفاصيل صحية.</li>
        <li><strong>فصل ثلاثي للملفات:</strong> تُفصل خطة العمل الشخصية للعميل تماماً عن تقارير الجلسات السرية الداخلية وسجلات الحوادث أو السلامة المقيّدة.</li>
        <li><strong>حدود السرية القانونية:</strong> لا تعد أوايكند بسرية مطلقة، حيث تنطبق استثناءات قانونية محددة متى فرض القانون القطري أو أمر قضائي الإفصاح أو لدرء خطر داهم على الحياة أو السلامة.</li>
      </ul>
    </div>
  </div>
  <div class="page-foot">
    <span>السجل التجاري ٢٤١٠٧٠ · الدوحة، قطر وحول العالم</span>
    <span>صفحة ٨ من ١٠</span>
  </div>
</section>

<!-- PAGE 9: CONTACT -->
<section class="page inner-page">
  <div>
    <div class="page-top">
      <span>أوايكند · الملف التعريفي للشركة ٢٠٢٦</span>
      <span>التواصل</span>
    </div>
    <div class="page-body">
      <div class="eyebrow">الاستفسارات والشراكات</div>
      <h2>تواصل مع أوايكند</h2>
      <p>لطلب مقترح عافية مؤسسية، أو حجز مكالمتك الاستكشافية المجانية لمدة ١٥ دقيقة، أو الاستفسار عن الرحلات المختارة والشراكات المهنية، يُرجى التواصل معنا مباشرة. يرد فريقنا شخصياً خلال ٢٤ ساعة عمل.</p>

      <div class="contact-card">
        <div class="c-row"><span class="c-lbl">الشركة:</span> أوايكند للاستشارات والحجوزات ذ.م.م</div>
        <div class="c-row"><span class="c-lbl">السجل التجاري:</span> <span class="ltr">241070</span> (الدوحة، قطر)</div>
        <div class="c-row"><span class="c-lbl">الهاتف / واتساب:</span> <span class="ltr">+974 7710 6177</span></div>
        <div class="c-row"><span class="c-lbl">البريد الإلكتروني:</span> <span class="ltr">info@gotawakened.com</span></div>
        <div class="c-row"><span class="c-lbl">الموقع الإلكتروني:</span> <span class="ltr">www.gotawakened.com</span></div>
        <div class="c-row"><span class="c-lbl">العنوان:</span> المنطقة ٥٣، شارع ٦٢٧، مبنى ٢٣، الطابق الثاني، مكتب ١، الدوحة، قطر</div>
        <div class="adv-note">
          <strong>تنبيه استشاري:</strong> تهدف خدمات التوجيه والعافية من أوايكند إلى دعم التطوير الشخصي والرفاهية المؤسسية وأهداف نمط الحياة فقط، وليست بديلاً عن الرعاية الطبية أو النفسية أو رعاية الطوارئ. يُرجى استشارة مختص رعاية صحية مؤهل للتشخيص الطبي أو العلاج. وفي حالات الطوارئ يُرجى الاتصال بالرقم <span class="ltr">999</span>.
        </div>
      </div>

      <h3>مسارات الاستفسار المخصصة على الموقع</h3>
      <p><strong>استفسارات الشركات:</strong> <span class="ltr">gotawakened.com/organizations</span> &nbsp;·&nbsp; <strong>التوجيه الفردي:</strong> <span class="ltr">gotawakened.com/individuals</span> &nbsp;·&nbsp; <strong>الرحلات والتجارب:</strong> <span class="ltr">gotawakened.com/retreats</span> &nbsp;·&nbsp; <strong>التواصل العام:</strong> <span class="ltr">gotawakened.com/contact</span></p>
    </div>
  </div>
  <div class="page-foot">
    <span>السجل التجاري ٢٤١٠٧٠ · الدوحة، قطر وحول العالم</span>
    <span>صفحة ٩ من ١٠</span>
  </div>
</section>

<!-- PAGE 10: BACK COVER -->
<section class="page cover-page">
  <div class="frame-outer"></div>
  <div class="frame-inner"></div>
  <div class="corner-dot cd-tl"></div>
  <div class="corner-dot cd-tr"></div>
  <div class="corner-dot cd-bl"></div>
  <div class="corner-dot cd-br"></div>

  <img src="${logoDataUri}" class="cover-logo" alt="Awakened" style="margin-bottom:18mm" />
  <h2 class="cover-title" style="font-size:27pt; border:none; padding:0; margin-bottom:5mm">أوايكند</h2>
  <p style="font-family:'Scheherazade New','IBM Plex Sans Arabic',Georgia,serif; font-size:16pt; color:#FAF7F2; margin:0 0 12mm 0">«تبدأ العافية بالدعم المناسب.»</p>
  <div class="cover-meta" style="margin-bottom:0">
    <span class="ltr">info@gotawakened.com</span> &nbsp;·&nbsp; <span class="ltr">+974 7710 6177</span><br/>
    <span class="ltr">www.gotawakened.com</span><br/>
    السجل التجاري: <span class="ltr">241070</span> &nbsp;·&nbsp; الدوحة، قطر وحول العالم
  </div>
</section>

</body>
</html>`;
}

async function renderProfilePdf(browser, htmlContent, outPath, label) {
  const page = await browser.newPage();
  await page.setContent(htmlContent, { waitUntil: "networkidle0" });
  const fontStatus = await page.evaluate(async () => {
    await document.fonts.ready;
    return {
      cormorant: document.fonts.check("16px 'Cormorant Garamond'"),
      dmSans: document.fonts.check("16px 'DM Sans'"),
      scheherazade: document.fonts.check("16px 'Scheherazade New'"),
      ibmPlexAr: document.fonts.check("16px 'IBM Plex Sans Arabic'"),
      loadedCount: document.fonts.size,
    };
  });
  await page.pdf({
    path: outPath,
    format: "A4",
    printBackground: true,
    margin: { top: "0", bottom: "0", left: "0", right: "0" },
  });
  await page.close();
  const sizeKB = Math.round(fs.statSync(outPath).size / 1024);
  console.log(`Generated ${label}: ${outPath} (${sizeKB} KB) | Fonts:`, JSON.stringify(fontStatus));
}

const browser = await puppeteer.launch({
  executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe",
  headless: true,
  args: ["--no-sandbox", "--disable-setuid-sandbox"],
});

try {
  await renderProfilePdf(browser, buildEnglishHtml(), OUT_EN_PDF, "English Edition");
  await renderProfilePdf(browser, buildArabicHtml(), OUT_AR_PDF, "Arabic Edition");

  // Combine into unified Bilingual EN + AR interleaved PDF (matching-page pairing)
  const enDoc = await PDFDocument.load(fs.readFileSync(OUT_EN_PDF));
  const arDoc = await PDFDocument.load(fs.readFileSync(OUT_AR_PDF));
  const biDoc = await PDFDocument.create();
  const maxPages = Math.max(enDoc.getPageCount(), arDoc.getPageCount());
  for (let i = 0; i < maxPages; i++) {
    if (i < enDoc.getPageCount()) {
      const [pEn] = await biDoc.copyPages(enDoc, [i]);
      biDoc.addPage(pEn);
    }
    if (i < arDoc.getPageCount()) {
      const [pAr] = await biDoc.copyPages(arDoc, [i]);
      biDoc.addPage(pAr);
    }
  }
  fs.writeFileSync(OUT_BI_PDF, await biDoc.save());
  const biKB = Math.round(fs.statSync(OUT_BI_PDF).size / 1024);
  console.log(`Generated Bilingual Edition: ${OUT_BI_PDF} (${biKB} KB, ${biDoc.getPageCount()} pages)`);
} finally {
  await browser.close();
}

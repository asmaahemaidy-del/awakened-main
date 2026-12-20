import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const puppeteer = require("C:/Users/asmaa/.gemini/antigravity/scratch/awakened-doc-gen/node_modules/puppeteer-core");

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const LOGO_PATH = path.join(ROOT, "public", "images", "awakened-gold-logo.png");
const OUT_PDF = path.join(ROOT, "public", "documents", "Awakened_Company_Profile.pdf");
const OLD_AR_PDF = path.join(ROOT, "public", "documents", "Awakened_Company_Profile_AR.pdf");

const logoDataUri = `data:image/png;base64,${fs.readFileSync(LOGO_PATH).toString("base64")}`;

const html = `<!doctype html>
<html lang="en" dir="ltr">
<head>
<meta charset="utf-8" />
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400&family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,600&family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&display=swap" />
<style>
  @page { size: A4; margin: 0; }
  * { box-sizing: border-box; }
  body {
    margin: 0;
    padding: 0;
    color: #222A23;
    font-family: 'DM Sans', 'Calibri', 'Segoe UI', Arial, sans-serif;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
  .ar, [dir="rtl"] {
    font-family: 'IBM Plex Sans Arabic', 'Tahoma', 'Arial', sans-serif;
    direction: rtl;
    text-align: right;
  }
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
    padding: 24mm 20mm;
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
    margin-bottom: 13mm;
  }
  .cover-eyebrow-en {
    font-family: 'DM Sans', Arial, sans-serif;
    font-size: 8pt;
    letter-spacing: 0.28em;
    text-transform: uppercase;
    color: #E2D5B5;
    margin-bottom: 2.5mm;
  }
  .cover-eyebrow-ar {
    font-family: 'IBM Plex Sans Arabic', Tahoma, sans-serif;
    font-size: 9.5pt;
    color: #C9A84C;
    margin-bottom: 9mm;
  }
  .cover-title-en {
    font-family: 'Cormorant Garamond', Georgia, serif;
    font-size: 27pt;
    font-weight: 600;
    color: #C9A84C;
    margin: 0 0 2mm 0;
    line-height: 1.1;
  }
  .cover-title-ar {
    font-family: 'IBM Plex Sans Arabic', Tahoma, sans-serif;
    font-size: 20pt;
    font-weight: 600;
    color: #FAF7F2;
    margin: 0 0 11mm 0;
    line-height: 1.3;
  }
  .cover-meta {
    font-size: 8.2pt;
    color: #D2DFD0;
    line-height: 1.7;
    margin-bottom: 7mm;
  }
  .cover-rule {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    width: 68mm;
    margin-top: 2mm;
  }
  .cover-rule span.line { flex: 1; height: 0.5pt; background: rgba(201,168,76,0.55); }
  .cover-rule span.diamond { color: #C9A84C; font-size: 7pt; }

  /* ── EDITORIAL WHITE INTERIOR PAGES (RETAINED DESIGN + BILINGUAL GRID) ── */
  .inner-page {
    background: #FFFFFF;
    padding: 17mm 15mm 16mm 15mm;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }
  .page-top {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    font-size: 7.4pt;
    color: #6B756D;
    border-bottom: 0.5pt solid #E7E1D6;
    padding-bottom: 2.5mm;
    margin-bottom: 5mm;
  }
  .page-body { flex: 1; }
  .page-foot {
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 7.2pt;
    color: #7A847C;
    border-top: 0.5pt solid #E7E1D6;
    padding-top: 2.5mm;
    margin-top: 4mm;
  }

  .bi-head {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 10mm;
    align-items: baseline;
    margin: 0 0 3.5mm 0;
  }
  .bi-head h2 {
    margin: 0;
    font-family: 'Cormorant Garamond', Georgia, serif;
    font-size: 17.5pt;
    font-weight: 700;
    color: #9E7B2F;
    line-height: 1.15;
  }
  .bi-head h2.ar {
    font-family: 'IBM Plex Sans Arabic', Tahoma, sans-serif;
    font-size: 14.5pt;
    font-weight: 700;
    color: #9E7B2F;
  }
  .bi-subhead {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 10mm;
    align-items: baseline;
    margin: 4mm 0 1.8mm 0;
  }
  .bi-subhead h3 {
    margin: 0;
    font-family: 'Cormorant Garamond', Georgia, serif;
    font-size: 11.8pt;
    font-weight: 700;
    color: #1A2B1C;
  }
  .bi-subhead h3.ar {
    font-family: 'IBM Plex Sans Arabic', Tahoma, sans-serif;
    font-size: 10.6pt;
    font-weight: 700;
    color: #1A2B1C;
  }

  .bi-col-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 9mm;
    align-items: start;
    margin-bottom: 2.8mm;
  }
  .bi-col-grid p {
    margin: 0;
    font-size: 8.4pt;
    line-height: 1.56;
    color: #252E26;
  }
  .bi-col-grid p.ar {
    font-size: 8.6pt;
    line-height: 1.72;
  }
  .en-col { border-right: 0.5pt solid #EFEAE0; padding-right: 4.5mm; }
  .ar-col { padding-left: 1mm; }

  /* TOC styles */
  .toc-list { margin-top: 4mm; }
  .toc-row {
    display: grid;
    grid-template-columns: 1fr auto 1fr;
    gap: 6mm;
    align-items: baseline;
    padding: 2.2mm 0;
    border-bottom: 0.5pt dotted #D6CFC4;
    font-size: 8.8pt;
  }
  .toc-row.major { font-weight: 700; color: #1A2B1C; margin-top: 1.5mm; }
  .toc-row.sub { color: #3D4A3F; font-size: 8.3pt; }
  .toc-row.sub .t-en { padding-left: 5mm; }
  .toc-row.sub .t-ar { padding-right: 5mm; }
  .toc-pg {
    font-family: 'Cormorant Garamond', Georgia, serif;
    font-weight: 700;
    font-size: 10pt;
    color: #9E7B2F;
    min-width: 14mm;
    text-align: center;
  }

  /* Tables matching original Profile luxury green-header style */
  table.lux-table {
    width: 100%;
    border-collapse: collapse;
    margin: 3mm 0 3.5mm 0;
    font-size: 7.7pt;
  }
  table.lux-table th {
    background: #1A2B1C;
    color: #C9A84C;
    padding: 2.4mm 2.6mm;
    text-align: left;
    font-weight: 600;
    border: 0.5pt solid #1A2B1C;
    vertical-align: top;
  }
  table.lux-table th .th-ar {
    display: block;
    font-family: 'IBM Plex Sans Arabic', Tahoma, sans-serif;
    color: #FAF7F2;
    font-size: 7.5pt;
    margin-top: 1px;
    direction: rtl;
    text-align: right;
  }
  table.lux-table td {
    padding: 2.2mm 2.6mm;
    border-bottom: 0.5pt solid #DFD7C9;
    vertical-align: top;
    line-height: 1.45;
  }
  table.lux-table tr:nth-child(even) td { background: #FAF7F2; }
  .td-ar {
    font-family: 'IBM Plex Sans Arabic', Tahoma, sans-serif;
    direction: rtl;
    text-align: right;
    color: #2E4A32;
    margin-top: 1.2mm;
    font-size: 7.7pt;
    line-height: 1.6;
  }
  .bold-forest { font-weight: 700; color: #1A2B1C; }

  .callout-gold {
    background: #FAF7F2;
    border: 0.75pt solid #C9A84C;
    border-left: 3pt solid #C9A84C;
    border-right: 3pt solid #C9A84C;
    padding: 3mm 4mm;
    margin: 3mm 0;
  }
  .contact-card {
    background: #F3ECE0;
    border: 0.75pt solid #DFD4BF;
    padding: 4.5mm 5.5mm;
    margin-top: 3mm;
  }
  .c-row {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 8mm;
    margin-bottom: 1.6mm;
    font-size: 8.2pt;
    line-height: 1.5;
  }
  .c-lbl { color: #8E6E22; font-weight: 700; }
  .step-tag {
    color: #9E7B2F;
    font-family: 'Cormorant Garamond', Georgia, serif;
    font-weight: 700;
    font-size: 10pt;
  }
  .division-pill {
    display: inline-block;
    font-size: 7pt;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: #9E7B2F;
    font-weight: 700;
    margin-bottom: 1mm;
  }
</style>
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

  <div class="cover-eyebrow-en">Wellness Advisory, Professional Matching &amp; Curated Experiences</div>
  <div class="cover-eyebrow-ar">استشارات العافية &nbsp;·&nbsp; المواءمة المهنية &nbsp;·&nbsp; التجارب المختارة</div>

  <h1 class="cover-title-en">Company Profile</h1>
  <div class="cover-title-ar">الملف التعريفي للشركة</div>

  <div class="cover-meta">
    Corporate Wellness &nbsp;·&nbsp; Confidential Coaching &nbsp;·&nbsp; Curated Retreats<br/>
    <span class="ar">العافية المؤسسية &nbsp;·&nbsp; التوجيه الفردي السري &nbsp;·&nbsp; الرحلات والتجارب المختارة</span><br/>
    CR: 241070 &nbsp;·&nbsp; Doha, Qatar &amp; Worldwide &nbsp;·&nbsp; www.gotawakened.com
  </div>

  <div class="cover-rule">
    <span class="line"></span><span class="diamond">◆</span><span class="line"></span>
  </div>
</section>

<!-- PAGE 2: CONTENTS -->
<section class="page inner-page">
  <div>
    <div class="page-top">
      <span>Awakened · Bilingual Company Profile 2026</span>
      <span class="ar">أوايكند · الملف التعريفي ثنائي اللغة ٢٠٢٦</span>
    </div>
    <div class="page-body">
      <div class="bi-head">
        <h2>Contents</h2>
        <h2 class="ar">المحتويات</h2>
      </div>
      <div class="toc-list">
        <div class="toc-row major"><span class="t-en">About Awakened</span><span class="toc-pg">3</span><span class="t-ar ar">نبذة عن أوايكند</span></div>
        <div class="toc-row sub"><span class="t-en">Identity, Purpose &amp; Scope</span><span class="toc-pg">3</span><span class="t-ar ar">الهوية والرسالة ونطاق العمل</span></div>
        <div class="toc-row sub"><span class="t-en">Our Three Service Divisions</span><span class="toc-pg">3</span><span class="t-ar ar">أقسام الخدمات الثلاثة</span></div>
        <div class="toc-row sub"><span class="t-en">Five Coaching Focus Areas</span><span class="toc-pg">3</span><span class="t-ar ar">مجالات التوجيه الخمسة</span></div>

        <div class="toc-row major"><span class="t-en">01 · Corporate Wellness &amp; Employee Wellbeing</span><span class="toc-pg">4</span><span class="t-ar ar">٠١ · العافية المؤسسية ورفاهية الموظفين</span></div>
        <div class="toc-row sub"><span class="t-en">Programme Pillars &amp; Formats</span><span class="toc-pg">4</span><span class="t-ar ar">محاور البرامج وصيغ التنفيذ</span></div>
        <div class="toc-row sub"><span class="t-en">Workforce Sizing &amp; Confidentiality Firewall</span><span class="toc-pg">4</span><span class="t-ar ar">نطاق القوى العاملة وحاجز السرية</span></div>

        <div class="toc-row major"><span class="t-en">02 · Confidential Individual Coaching &amp; Matching</span><span class="toc-pg">5</span><span class="t-ar ar">٠٢ · التوجيه الفردي السري والمواءمة المهنية</span></div>
        <div class="toc-row sub"><span class="t-en">Four-Stage Client Journey &amp; Public QAR Pricing</span><span class="toc-pg">5</span><span class="t-ar ar">رحلة العميل من أربع خطوات والأسعار المعلنة</span></div>
        <div class="toc-row sub"><span class="t-en">Unified Five-Step Methodology</span><span class="toc-pg">5</span><span class="t-ar ar">المنهجية الموحدة من خمس خطوات</span></div>

        <div class="toc-row major"><span class="t-en">03 · Curated Retreats &amp; Experiences</span><span class="toc-pg">6</span><span class="t-ar ar">٠٣ · رحلات العافية والتجارب المختارة</span></div>
        <div class="toc-row sub"><span class="t-en">Retreats, Workshops &amp; Catering Partners</span><span class="toc-pg">6</span><span class="t-ar ar">الرحلات وورش العمل وشركاء الضيافة والوجبات</span></div>
        <div class="toc-row sub"><span class="t-en">Accommodation Direct-Settlement Policy &amp; Non-Medical Scope</span><span class="toc-pg">6</span><span class="t-ar ar">سياسة السداد الفندقي المباشر والنطاق غير الطبي</span></div>

        <div class="toc-row major"><span class="t-en">Our Network, Confidentiality &amp; Contact</span><span class="toc-pg">7</span><span class="t-ar ar">شبكتنا المهنية ومعاييرنا والتواصل</span></div>
        <div class="toc-row sub"><span class="t-en">Curated Matching vs. Open Directory</span><span class="toc-pg">7</span><span class="t-ar ar">مواءمة مخصصة وليس دليلاً عاماً</span></div>
        <div class="toc-row sub"><span class="t-en">Privacy, Non-Recording &amp; Contact Details</span><span class="toc-pg">7</span><span class="t-ar ar">الخصوصية وعدم التسجيل وبيانات التواصل</span></div>
      </div>
    </div>
  </div>
  <div class="page-foot">
    <span>CR 241070 · Doha, Qatar &amp; Worldwide</span>
    <span>Page 2 of 8 &nbsp;|&nbsp; صفحة ٢ من ٨</span>
  </div>
</section>

<!-- PAGE 3: ABOUT AWAKENED -->
<section class="page inner-page">
  <div>
    <div class="page-top">
      <span>Awakened · Bilingual Company Profile 2026</span>
      <span class="ar">أوايكند · الملف التعريفي ثنائي اللغة ٢٠٢٦</span>
    </div>
    <div class="page-body">
      <div class="bi-head">
        <h2>About Awakened</h2>
        <h2 class="ar">نبذة عن أوايكند</h2>
      </div>

      <div class="bi-col-grid">
        <div class="en-col">
          <p><strong>Wellbeing Begins With the Right Support.</strong> Awakened for Consultations and Reservations W.L.L. (CR 241070, Doha, Qatar) is a wellness advisory, professional matching and curated experiences company serving clients in Qatar and worldwide.</p>
          <p style="margin-top:2.2mm">We connect individuals and organizations with suitable vetted professionals, tailored wellbeing programmes and carefully curated experiences. Awakened operates strictly as an advisory, matching and coordination partner — not a clinical clinic, therapy provider, medical facility or open professional directory.</p>
        </div>
        <div class="ar-col ar">
          <p class="ar"><strong>تبدأ العافية بالدعم المناسب.</strong> شركة أوايكند للاستشارات والحجوزات ذ.م.م (السجل التجاري ٢٤١٠٧٠، الدوحة، قطر) هي شركة استشارات عافية ومواءمة مهنية وتنسيق تجارب تخدم الأفراد والمؤسسات في قطر وحول العالم.</p>
          <p class="ar" style="margin-top:2.2mm">نصل الأفراد والمؤسسات بالمختصين المستقلين المناسبين، وبرامج العافية المخصصة، والتجارب المختارة بعناية. وتعمل أوايكند حصرياً كجهة استشارية وتنسيقية — وليست عيادة طبية أو مركز علاج نفسي أو دليلاً عاماً مفتوحاً للمختصين.</p>
        </div>
      </div>

      <div class="bi-subhead">
        <h3>Our Vision &amp; Mission</h3>
        <h3 class="ar">رؤيتنا ورسالتنا</h3>
      </div>
      <div class="bi-col-grid">
        <div class="en-col">
          <p><strong>Vision:</strong> To make trusted, discreet personal and organisational wellbeing support accessible through structured guidance and meaningful experiences.</p>
          <p style="margin-top:1.8mm"><strong>Mission:</strong> To understand each client's needs before recommending solutions, verify independent expertise rigorously, publish clear QAR pricing upfront, and coordinate tailored support without sales pressure.</p>
        </div>
        <div class="ar-col ar">
          <p class="ar"><strong>الرؤية:</strong> إتاحة الدعم الموثوق والخصوصي للعافية الفردية والمؤسسية من خلال التوجيه المنظم والتجارب المدروسة ذات الأثر.</p>
          <p class="ar" style="margin-top:1.8mm"><strong>الرسالة:</strong> فهم احتياجات كل عميل قبل تقديم التوصيات، والتحقق الدقيق من مؤهلات المختصين المستقلين، وإعلان الأسعار بوضوح بالريال القطري، وتنسيق الدعم دون أي ضغط بيعي.</p>
        </div>
      </div>

      <div class="bi-subhead">
        <h3>Three Core Service Divisions</h3>
        <h3 class="ar">أقسام الخدمات الثلاثة</h3>
      </div>
      <table class="lux-table">
        <thead>
          <tr>
            <th style="width:28%">Division<span class="th-ar">القسم</span></th>
            <th style="width:72%">Scope &amp; Positioning<span class="th-ar">النطاق والتموضع</span></th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><span class="bold-forest">01 · Corporate Wellness &amp; Employee Wellbeing</span><div class="td-ar bold-forest">٠١ · العافية المؤسسية ورفاهية الموظفين</div></td>
            <td><strong>Primary Commercial Priority:</strong> Tailored employee wellbeing programmes, leadership coaching allocations, specialist workshops, organisational assessments and corporate off-site retreats.<div class="td-ar"><strong>الأولوية التجارية الرئيسية:</strong> برامج رفاهية الموظفين المخصصة، وتوجيه القيادات، وورش العمل التخصصية، والتقييمات المؤسسية، والرحلات المؤسسية خارج المقر.</div></td>
          </tr>
          <tr>
            <td><span class="bold-forest">02 · Confidential Individual Coaching &amp; Matching</span><div class="td-ar bold-forest">٠٢ · التوجيه الفردي السري والمواءمة المهنية</div></td>
            <td>Free 15-minute discovery call, paid 90-minute Coaching Needs Assessment (QAR 1,250), up to three vetted independent recommendations, and coordinated sessions or 4-/8-session plans.<div class="td-ar">مكالمة استكشافية مجانية (١٥ دقيقة)، وتقييم احتياجات مدفوع (٩٠ دقيقة · ١٬٢٥٠ ر.ق)، وما يصل إلى ٣ ترشيحات معتمدة، وجلسات أو خطط ٤ و٨ جلسات.</div></td>
          </tr>
          <tr>
            <td><span class="bold-forest">03 · Curated Retreats &amp; Experiences</span><div class="td-ar bold-forest">٠٣ · رحلات العافية والتجارب المختارة</div></td>
            <td>Private retreats, small-group cohorts (8–12 max), corporate off-sites, seasonal workshops, masterclasses and curated gatherings coordinated with partner venues and caterers.<div class="td-ar">رحلات خاصة ومجموعات محدودة (٨–١٢ بحد أقصى)، ورحلات مؤسسية، وورش عمل وماستركلاس ولقاءات مختارة بالتنسيق مع مواقع وشركات تموين شريكة.</div></td>
          </tr>
        </tbody>
      </table>

      <div class="bi-subhead">
        <h3>Five Coaching Focus Areas (Individuals)</h3>
        <h3 class="ar">مجالات التوجيه الفردي الخمسة</h3>
      </div>
      <div class="bi-col-grid" style="margin-bottom:0">
        <div class="en-col">
          <p>Personal Growth &amp; Confidence · Career Growth &amp; Transitions · Leadership &amp; Executive Presence · Wellbeing &amp; Lifestyle Integration · Parenting &amp; Family Guidance.</p>
        </div>
        <div class="ar-col ar">
          <p class="ar">النمو الشخصي والثقة · التطور المهني والتحولات الوظيفية · القيادة والحضور التنفيذي · توازن نمط الحياة · التوجيه الأسري والتربوي.</p>
        </div>
      </div>
    </div>
  </div>
  <div class="page-foot">
    <span>CR 241070 · Doha, Qatar &amp; Worldwide</span>
    <span>Page 3 of 8 &nbsp;|&nbsp; صفحة ٣ من ٨</span>
  </div>
</section>

<!-- PAGE 4: CORPORATE WELLNESS -->
<section class="page inner-page">
  <div>
    <div class="page-top">
      <span>Awakened · Bilingual Company Profile 2026</span>
      <span class="ar">أوايكند · الملف التعريفي ثنائي اللغة ٢٠٢٦</span>
    </div>
    <div class="page-body">
      <div class="division-pill">Primary Commercial Division · القسم التجاري الرئيسي</div>
      <div class="bi-head">
        <h2>Corporate &amp; Organizational Wellbeing</h2>
        <h2 class="ar">العافية المؤسسية ورفاهية الموظفين</h2>
      </div>

      <div class="bi-col-grid">
        <div class="en-col">
          <p>Awakened partners with businesses, government entities and institutions in Qatar and internationally as a strategic corporate wellness coordination partner — assessing organisational priorities before proposing workshops, coaching allocations or multi-month programmes.</p>
        </div>
        <div class="ar-col ar">
          <p class="ar">تتعاون أوايكند مع الشركات والجهات الحكومية والمؤسسات في قطر وحول العالم كشريك تنسيقي استراتيجي للعافية المؤسسية — حيث نقيم أولويات المؤسسة أولاً قبل اقتراح الورش أو مخصصات التوجيه أو البرامج الممتدة.</p>
        </div>
      </div>

      <table class="lux-table">
        <thead>
          <tr>
            <th style="width:26%">Service Pillar<span class="th-ar">المحور</span></th>
            <th style="width:52%">Scope &amp; Deliverables<span class="th-ar">النطاق والمخرجات</span></th>
            <th style="width:22%">Delivery Format<span class="th-ar">صيغة التنفيذ</span></th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><span class="bold-forest">Employee Wellbeing Programmes</span><div class="td-ar bold-forest">برامج رفاهية الموظفين</div></td>
            <td>Structured initiatives supporting stress management, sustainable habits, resilience and engagement across targeted workforce groups.<div class="td-ar">مبادرات منظمة لإدارة الضغوط والعادات المستدامة والمرونة النفسية للمجموعات المستهدفة من الموظفين.</div></td>
            <td>Multi-month / Annual SOW<div class="td-ar">برامج فصلية / سنوية</div></td>
          </tr>
          <tr>
            <td><span class="bold-forest">Leadership &amp; Executive Wellbeing</span><div class="td-ar bold-forest">رفاهية القيادات والتنفيذيين</div></td>
            <td>Confidential 1:1 executive coaching allocations beginning with individual assessment, plus senior team resilience briefings.<div class="td-ar">مخصصات توجيه فردي سري للقيادات التنفيذية تبدأ بتقييم خاص، وجلسات مرونة للفرق القيادية.</div></td>
            <td>1:1 / Small Leadership Cohort<div class="td-ar">فردي / مجموعة قيادية</div></td>
          </tr>
          <tr>
            <td><span class="bold-forest">Specialist Workshops &amp; Activations</span><div class="td-ar bold-forest">ورش العمل التخصصية والفعاليات</div></td>
            <td>Practical specialist-led workshops covering stress awareness, communication, sleep, movement habits and family wellbeing.<div class="td-ar">ورش عملية يقودها مختصون حول الضغوط والتواصل والنوم والحركة وتوازن العمل والأسرة.</div></td>
            <td>On-site, Off-site, or Remote<div class="td-ar">حضوري أو خارج المقر أو عن بُعد</div></td>
          </tr>
          <tr>
            <td><span class="bold-forest">Organisational Needs Assessment</span><div class="td-ar bold-forest">التقييم المؤسسي واستراتيجية العافية</div></td>
            <td>Workforce and priorities discovery auditing existing wellbeing initiatives and defining measurable programme indicators.<div class="td-ar">تقييم هيكلة القوى العاملة والأولويات ومراجعة المبادرات القائمة وتحديد مؤشرات الأداء.</div></td>
            <td>Consultative Scoping &amp; Proposal<div class="td-ar">دراسة نطاق وعرض عمل مخصص</div></td>
          </tr>
          <tr>
            <td><span class="bold-forest">Corporate Off-Site Retreats</span><div class="td-ar bold-forest">الرحلات المؤسسية خارج المقر</div></td>
            <td>Leadership and team off-sites coordinated with vetted venues and caterers. Quotations separate Awakened fees from direct hotel/venue charges.<div class="td-ar">رحلات قيادية وجماعية عبر مواقع شريكة، مع فصل أتعاب أوايكند عن رسوم الفنادق المباشرة.</div></td>
            <td>Custom Corporate SOW<div class="td-ar">وفق وثيقة نطاق العمل</div></td>
          </tr>
        </tbody>
      </table>

      <div class="bi-subhead">
        <h3>Workforce Scope &amp; Privacy Firewall</h3>
        <h3 class="ar">تسعير القوى العاملة وحاجز السرية المؤسسية</h3>
      </div>
      <div class="bi-col-grid" style="margin-bottom:0">
        <div class="en-col">
          <p><strong>Fair Commercial Sizing:</strong> Proposals separate total workforce, eligible employees, targeted scope and expected participants — never automatically billing un-targeted headcount, and never requesting employee-level health records.</p>
          <p style="margin-top:1.8mm"><strong>Strict Confidentiality Firewall:</strong> Individual employee coaching sessions remain strictly confidential. Employers receive only aggregated attendance and anonymised feedback above minimum group-size thresholds.</p>
        </div>
        <div class="ar-col ar">
          <p class="ar"><strong>تسعير عادل حسب النطاق:</strong> تفصل عروضنا بين إجمالي الموظفين والمؤهلين والمستهدفين والمشاركين المتوقعين — دون تسعير تلقائي على كامل الكادر، ودون طلب أي بيانات صحية فردية للموظفين.</p>
          <p class="ar" style="margin-top:1.8mm"><strong>حاجز السرية التامة:</strong> تبقى جلسات الموظفين الفردية سرية بالكامل؛ ولا تتلقى جهة العمل سوى تقارير حضور وتغذية راجعة مجمّعة ومجهولة الهوية فوق الحد الأدنى لحجم المجموعة.</p>
        </div>
      </div>
    </div>
  </div>
  <div class="page-foot">
    <span>CR 241070 · Doha, Qatar &amp; Worldwide</span>
    <span>Page 4 of 8 &nbsp;|&nbsp; صفحة ٤ من ٨</span>
  </div>
</section>

<!-- PAGE 5: INDIVIDUAL COACHING & UNIFIED 5-STEP METHODOLOGY -->
<section class="page inner-page">
  <div>
    <div class="page-top">
      <span>Awakened · Bilingual Company Profile 2026</span>
      <span class="ar">أوايكند · الملف التعريفي ثنائي اللغة ٢٠٢٦</span>
    </div>
    <div class="page-body">
      <div class="division-pill">Division 02 · القسم ٠٢</div>
      <div class="bi-head">
        <h2>Confidential Individual Coaching &amp; Matching</h2>
        <h2 class="ar">التوجيه الفردي السري والمواءمة المهنية</h2>
      </div>

      <div class="bi-col-grid">
        <div class="en-col">
          <p>Awakened identifies your requirements through a structured assessment and recommends suitable independent professionals. Awakened coordinates the matching, coded communication and follow-up; your chosen independent professional delivers the coaching sessions.</p>
        </div>
        <div class="ar-col ar">
          <p class="ar">تحدد أوايكند احتياجاتك عبر تقييم منظم وترشّح المختصين المستقلين الأنسب. تتولى أوايكند المواءمة والتنسيق والبريد المرمّز والمتابعة، بينما يقدّم المختص المستقل المختار جلسات التوجيه الفردية.</p>
        </div>
      </div>

      <div class="bi-subhead">
        <h3>Four-Stage Client Journey &amp; Simple Public Pricing (QAR)</h3>
        <h3 class="ar">رحلة العميل من أربع خطوات والأسعار المعلنة (بالريال القطري)</h3>
      </div>

      <table class="lux-table">
        <thead>
          <tr>
            <th style="width:28%">Client Stage / Service<span class="th-ar">المرحلة / الخدمة</span></th>
            <th style="width:22%">Public Price (QAR)<span class="th-ar">السعر المعلن</span></th>
            <th style="width:50%">What Happens<span class="th-ar">التفاصيل والنطاق</span></th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><span class="bold-forest">1. Free Discovery Call</span><div class="td-ar bold-forest">١. المكالمة الاستكشافية المجانية</div></td>
            <td><span class="bold-forest">Free · 15 min</span><div class="td-ar">مجانية · ١٥ دقيقة</div></td>
            <td>Introductory overview of your goals and how Awakened works — no obligation or sales pitch.<div class="td-ar">محادثة تعريفية لفهم احتياجاتك الأولية وتوضيح آلية عمل أوايكند دون أي التزام.</div></td>
          </tr>
          <tr>
            <td><span class="bold-forest">2. Coaching Needs Assessment</span><div class="td-ar bold-forest">٢. تقييم احتياجات التوجيه</div></td>
            <td><span class="bold-forest">QAR 1,250 · 90 min</span><div class="td-ar">١٬٢٥٠ ر.ق · ٩٠ دقيقة</div></td>
            <td>Distinct paid 90-minute assessment led by Awakened (separate from ongoing coaching plans) to map objectives, preferences and support needs.<div class="td-ar">خدمة تقييم مدفوعة مستقلة لمدة ٩٠ دقيقة تجريها أوايكند لتحديد أهدافك وتفضيلاتك ونوع الدعم الأنسب.</div></td>
          </tr>
          <tr>
            <td><span class="bold-forest">3. Professional Matching</span><div class="td-ar bold-forest">٣. المواءمة المهنية</div></td>
            <td><span class="bold-forest">Included post-assessment</span><div class="td-ar">مشمولة بعد التقييم</div></td>
            <td>Up to three vetted independent recommendations based on suitability, experience and goals — never price alone. You may accept, request another match, or decline.<div class="td-ar">حتى ثلاثة ترشيحات من مختصين مستقلين بناءً على الملاءمة والخبرة، مع حريتك في القبول أو طلب بديل أو الرفض.</div></td>
          </tr>
          <tr>
            <td><span class="bold-forest">4. Your Coaching Journey</span><div class="td-ar bold-forest">٤. رحلة التوجيه الفردي</div></td>
            <td><span class="bold-forest">Individual 60-min: From QAR 600<br/>4- &amp; 8-Session Plans: Tailored quotation</span><div class="td-ar">الجلسة (٦٠ د): ابتداءً من ٦٠٠ ر.ق<br/>خطط ٤ و٨ جلسات: عرض سعر مخصص</div></td>
            <td>Delivered by your chosen independent professional. Exact QAR plan totals are calculated after matching and confirmed in writing prior to payment.<div class="td-ar">يقدّمها المختص المستقل المختار؛ وتُحسب الأسعار النهائية لخطط ٤ و٨ جلسات بالريال بعد المواءمة وتُؤكَّد كتابياً قبل الدفع.</div></td>
          </tr>
        </tbody>
      </table>

      <div class="callout-gold">
        <div class="bi-col-grid" style="margin-bottom:0">
          <div class="en-col">
            <p><strong>Currency Policy:</strong> All prices and payments are denominated in Qatari Riyals (QAR). Any USD amount displayed is an indicative conversion for convenience only.</p>
          </div>
          <div class="ar-col ar">
            <p class="ar"><strong>سياسة العملة:</strong> تُحدَّد جميع الأسعار والمدفوعات بالريال القطري (QAR). وأي مبلغ يُعرض بالدولار الأمريكي هو قيمة تحويل تقديرية استرشادية فقط.</p>
          </div>
        </div>
      </div>

      <div class="bi-subhead">
        <h3>Unified Five-Step Operating Methodology (All Three Divisions)</h3>
        <h3 class="ar">المنهجية التشغيلية الموحدة (عبر جميع الأقسام)</h3>
      </div>
      <div class="bi-col-grid" style="margin-bottom:0">
        <div class="en-col">
          <p><span class="step-tag">01 Assess</span> Understand requirements before recommending. &nbsp;·&nbsp; <span class="step-tag">02 Match</span> Identify suitable vetted expertise &amp; partners. &nbsp;·&nbsp; <span class="step-tag">03 Propose</span> Present preliminary or final QAR proposal &amp; terms. &nbsp;·&nbsp; <span class="step-tag">04 Coordinate &amp; Execute</span> Manage scheduling &amp; delivery roles. &nbsp;·&nbsp; <span class="step-tag">05 Review &amp; Follow Up</span> Evaluate satisfaction &amp; next steps.</p>
        </div>
        <div class="ar-col ar">
          <p class="ar"><span class="step-tag">٠١ التقييم</span> فهم الاحتياجات أولاً &nbsp;·&nbsp; <span class="step-tag">٠٢ المواءمة</span> اختيار المختصين والشركاء الملائمين &nbsp;·&nbsp; <span class="step-tag">٠٣ العرض</span> تقديم العرض والأسعار بالريال &nbsp;·&nbsp; <span class="step-tag">٠٤ التنسيق والتنفيذ</span> إدارة الجدولة والتنفيذ &nbsp;·&nbsp; <span class="step-tag">٠٥ المراجعة والمتابعة</span> تقييم التجربة والخطوات التالية.</p>
        </div>
      </div>
    </div>
  </div>
  <div class="page-foot">
    <span>CR 241070 · Doha, Qatar &amp; Worldwide</span>
    <span>Page 5 of 8 &nbsp;|&nbsp; صفحة ٥ من ٨</span>
  </div>
</section>

<!-- PAGE 6: CURATED RETREATS & VALUES -->
<section class="page inner-page">
  <div>
    <div class="page-top">
      <span>Awakened · Bilingual Company Profile 2026</span>
      <span class="ar">أوايكند · الملف التعريفي ثنائي اللغة ٢٠٢٦</span>
    </div>
    <div class="page-body">
      <div class="division-pill">Division 03 · القسم ٠٣</div>
      <div class="bi-head">
        <h2>Curated Retreats &amp; Experiences</h2>
        <h2 class="ar">رحلات العافية والتجارب المختارة</h2>
      </div>

      <div class="bi-col-grid">
        <div class="en-col">
          <p>Awakened designs and coordinates tailored wellness retreats, seasonal workshops, masterclasses and curated community gatherings in Qatar and internationally — enquiry-only until dates, venues and participant spaces are confirmed in writing.</p>
          <p style="margin-top:2mm"><strong>Three Retreat Formats &amp; Curated Gatherings:</strong><br/>
          • <strong>Private Curated Retreats:</strong> Bespoke 2–7 night programmes for 1–4 guests.<br/>
          • <strong>Small-Group Curated Retreats:</strong> Facilitated cohorts (8–12 participants max) combining workshops and 1:1 consultancy touchpoints.<br/>
          • <strong>Corporate Off-Site Retreats &amp; Workshops:</strong> Executive/team off-sites, seasonal masterclasses (e.g. <em>Stillness in Motion</em>, <em>Leadership &amp; Longevity</em>, <em>The Art of Rest</em>) and our curated book club.<br/>
          • <strong>External Meal-Prep &amp; Catering Partners:</strong> Where meal plans are requested, Awakened coordinates with vetted external catering and meal-prep companies for healthy food and subscription options.</p>
        </div>
        <div class="ar-col ar">
          <p class="ar">تصمم أوايكند وتنسق رحلات العافية المخصصة، وورش العمل الموسمية، والدروس الرئيسية (ماستركلاس)، واللقاءات المجتمعية المختارة في قطر وحول العالم — وذلك عبر الاستفسار المسبق حتى تأكيد التواريخ والمواقع والمقاعد كتابياً.</p>
          <p class="ar" style="margin-top:2mm"><strong>صيغ الرحلات والتجارب المختارة:</strong><br/>
          • <strong>الرحلات الخاصة:</strong> برامج مخصصة من ٢ إلى ٧ ليالٍ لـ ١–٤ ضيوف.<br/>
          • <strong>الرحلات الجماعية المحدودة:</strong> مجموعات من ٨ إلى ١٢ مشاركاً بحد أقصى.<br/>
          • <strong>الرحلات المؤسسية وورش العمل:</strong> برامج خارج المقر للقيادات والفرق، وفعاليات موسمية ونادي الكتاب المختار.<br/>
          • <strong>شركاء الوجبات الصحية والتموين:</strong> عند الطلب، تنسّق أوايكند مع شركات تجهيز الوجبات والتموين الشريكة لتوفير خيارات طعام صحي واشتراكات غذائية.</p>
        </div>
      </div>

      <div class="callout-gold">
        <div class="bi-subhead" style="margin-top:0">
          <h3 style="color:#8E6E22">Accommodation &amp; Third-Party Payment Clarity</h3>
          <h3 class="ar" style="color:#8E6E22">وضوح الحجز الفندقي والمدفوعات المباشرة</h3>
        </div>
        <div class="bi-col-grid" style="margin-bottom:0">
          <div class="en-col">
            <p>Awakened curates and coordinates retreat experiences with selected venues and independent service providers. <strong>Accommodation arrangements and payments are made directly with the relevant accommodation provider</strong> unless an alternative arrangement is expressly confirmed and legally authorised.</p>
            <p style="margin-top:1.5mm">Awakened does not own hotels or operate direct lodging facilities. Every quotation separates Awakened's coordination fees from hotel accommodation and third-party charges and identifies the payment recipient prior to commitment.</p>
          </div>
          <div class="ar-col ar">
            <p class="ar">تتولى أوايكند تصميم تجارب الرحلات وتنسيقها مع المواقع المختارة ومقدمي الخدمات المستقلين. <strong>وتُجرى ترتيبات وسداد الإقامة الفندقية مباشرة مع مزود الإقامة المعني</strong> ما لم يُؤكَّد ترتيب بديل صراحةً وبشكل مرخَّص قانونياً.</p>
            <p class="ar" style="margin-top:1.5mm">لا تمتلك أوايكند فنادق ولا تدير منشآت إيواء مباشرة، وتفصل جميع العروض أتعاب التنسيق من أوايكند عن رسوم الفنادق والأطراف الثالثة وتوضح الجهة المستلمة قبل أي التزام.</p>
          </div>
        </div>
      </div>

      <div class="bi-subhead">
        <h3>Our Core Values &amp; Non-Medical Scope</h3>
        <h3 class="ar">قيمنا الجوهرية والنطاق غير الطبي</h3>
      </div>
      <div class="bi-col-grid" style="margin-bottom:0">
        <div class="en-col">
          <p><strong>Privacy Above All · Clarity Over Noisy Promises · Tailored Before Recommended · Verified Independence.</strong> Awakened advisory, coaching and retreat services support personal development and wellbeing goals only — never medical diagnosis, psychotherapy, clinical treatment or emergency care (call 999 in emergencies).</p>
        </div>
        <div class="ar-col ar">
          <p class="ar"><strong>الخصوصية أولاً · الوضوح قبل التكلّف · التخصيص قبل التوصية · استقلالية معتمدة.</strong> تدعم خدمات أوايكند أهداف التطوير والرفاهية فقط، وليست بديلاً عن التشخيص الطبي أو العلاج النفسي أو رعاية الطوارئ (في الطوارئ يُرجى الاتصال بالرقم 999).</p>
        </div>
      </div>
    </div>
  </div>
  <div class="page-foot">
    <span>CR 241070 · Doha, Qatar &amp; Worldwide</span>
    <span>Page 6 of 8 &nbsp;|&nbsp; صفحة ٦ من ٨</span>
  </div>
</section>

<!-- PAGE 7: PROFESSIONAL NETWORK, STANDARDS & CONTACT -->
<section class="page inner-page">
  <div>
    <div class="page-top">
      <span>Awakened · Bilingual Company Profile 2026</span>
      <span class="ar">أوايكند · الملف التعريفي ثنائي اللغة ٢٠٢٦</span>
    </div>
    <div class="page-body">
      <div class="bi-head">
        <h2>Our Network, Standards &amp; Contact</h2>
        <h2 class="ar">شبكتنا المهنية ومعاييرنا والتواصل</h2>
      </div>

      <div class="callout-gold">
        <div class="bi-col-grid" style="margin-bottom:0">
          <div class="en-col">
            <p><strong>Curated Professional Network:</strong> Awakened does not operate as an open professional directory. We identify and recommend suitable independent professionals based on your needs, preferences and the requirements of your engagement.</p>
          </div>
          <div class="ar-col ar">
            <p class="ar"><strong>شبكة مهنية مدروسة:</strong> لا تعمل أوايكند كدليل عام مفتوح للمختصين، بل نتولى تحديد وترشيح مختصين مستقلين ملائمين بناءً على احتياجاتك وتفضيلاتك ومتطلبات خدمتك.</p>
          </div>
        </div>
      </div>

      <div class="bi-subhead">
        <h3>Vetting, Confidentiality &amp; Non-Recording Safeguards</h3>
        <h3 class="ar">التحقق المهني والسرية وضوابط عدم التسجيل</h3>
      </div>
      <div class="bi-col-grid">
        <div class="en-col">
          <p><strong>Professional Vetting:</strong> Every independent advisor in our network is reviewed for qualifications, practical experience and ethical practice before any client match is made. Verified individual profiles are published only upon completion of agreements and explicit listing consent.</p>
          <p style="margin-top:2mm"><strong>No Routine Recording:</strong> Coaching sessions are not routinely audio- or video-recorded, and transcripts are not automatically generated. Clients receive a Personal Coaching Action Plan and a personalised coded coordination email address. Confidentiality respects narrow legal and safety exceptions under Qatari law.</p>
        </div>
        <div class="ar-col ar">
          <p class="ar"><strong>مراجعة المؤهلات والمعايير:</strong> يخضع كل مختص مستقل في شبكتنا لمراجعة دقيقة للمؤهلات والخبرة العملية والممارسة الأخلاقية قبل إجراء أي مواءمة. ولا تُنشر الملفات الفردية علناً إلا بعد إتمام الاتفاقيات وموافقة النشر الصريحة.</p>
          <p class="ar" style="margin-top:2mm"><strong>عدم التسجيل الروتيني:</strong> لا تُسجَّل جلسات التوجيه صوتياً أو مرئياً بشكل روتيني ولا تُنشأ لها نصوص تفريغ، ويحصل العميل على خطة عمل شخصية وعنوان بريد مرمّز لتنسيق الجلسات، مع الالتزام بالاستثناءات القانونية ومتطلبات السلامة في قطر.</p>
        </div>
      </div>

      <div class="bi-subhead">
        <h3>Contact &amp; Registered Details</h3>
        <h3 class="ar">بيانات التواصل والتسجيل الرسمي</h3>
      </div>

      <div class="contact-card">
        <div class="c-row">
          <div><span class="c-lbl">Company:</span> Awakened for Consultations and Reservations W.L.L.</div>
          <div class="ar"><span class="c-lbl">الشركة:</span> أوايكند للاستشارات والحجوزات ذ.م.م</div>
        </div>
        <div class="c-row">
          <div><span class="c-lbl">Commercial Registration:</span> CR 241070 (Doha, Qatar)</div>
          <div class="ar"><span class="c-lbl">السجل التجاري:</span> <span dir="ltr">241070</span> (الدوحة، قطر)</div>
        </div>
        <div class="c-row">
          <div><span class="c-lbl">Telephone / WhatsApp:</span> <span dir="ltr">+974 7710 6177</span></div>
          <div class="ar"><span class="c-lbl">الهاتف / واتساب:</span> <span dir="ltr">+974 7710 6177</span></div>
        </div>
        <div class="c-row">
          <div><span class="c-lbl">Email:</span> info@gotawakened.com</div>
          <div class="ar"><span class="c-lbl">البريد الإلكتروني:</span> <span dir="ltr">info@gotawakened.com</span></div>
        </div>
        <div class="c-row">
          <div><span class="c-lbl">Website:</span> www.gotawakened.com</div>
          <div class="ar"><span class="c-lbl">الموقع الإلكتروني:</span> <span dir="ltr">www.gotawakened.com</span></div>
        </div>
        <div class="c-row" style="margin-bottom:2.5mm">
          <div><span class="c-lbl">Office Address:</span> Zone 53, Street 627, Building 23, 2nd Floor, Office 1, Doha, Qatar</div>
          <div class="ar"><span class="c-lbl">العنوان:</span> المنطقة ٥٣، شارع ٦٢٧، مبنى ٢٣، الطابق الثاني، مكتب ١، الدوحة، قطر</div>
        </div>
        <div class="bi-col-grid" style="margin-bottom:0; border-top:0.5pt solid #D9CEB8; padding-top:2.2mm">
          <div class="en-col">
            <p style="font-size:7.6pt; color:#3D4A3F"><strong>Advisory Notice:</strong> Awakened services support personal development, organisational wellbeing and lifestyle goals only. They are not a substitute for medical, psychiatric or emergency care. In an emergency, call 999.</p>
          </div>
          <div class="ar-col ar">
            <p class="ar" style="font-size:7.6pt; color:#3D4A3F"><strong>تنبيه استشاري:</strong> تدعم خدمات أوايكند التطوير الشخصي والرفاهية المؤسسية وأهداف نمط الحياة فقط، وليست بديلاً عن الرعاية الطبية أو النفسية أو الطوارئ. وفي حالات الطوارئ يُرجى الاتصال بالرقم 999.</p>
          </div>
        </div>
      </div>
    </div>
  </div>
  <div class="page-foot">
    <span>CR 241070 · Doha, Qatar &amp; Worldwide</span>
    <span>Page 7 of 8 &nbsp;|&nbsp; صفحة ٧ من ٨</span>
  </div>
</section>

<!-- PAGE 8: BACK COVER -->
<section class="page cover-page">
  <div class="frame-outer"></div>
  <div class="frame-inner"></div>
  <div class="corner-dot cd-tl"></div>
  <div class="corner-dot cd-tr"></div>
  <div class="corner-dot cd-bl"></div>
  <div class="corner-dot cd-br"></div>

  <img src="${logoDataUri}" class="cover-logo" alt="Awakened" style="margin-bottom:16mm" />

  <h2 class="cover-title-en" style="font-size:22pt; margin-bottom:2mm">Awakened &nbsp;·&nbsp; <span class="ar" style="color:#C9A84C; font-size:20pt">أوايكند</span></h2>
  <p style="font-family:'Cormorant Garamond',Georgia,serif; font-style:italic; font-size:12pt; color:#FAF7F2; margin:0 0 2mm 0">“Wellbeing Begins With the Right Support.”</p>
  <p class="ar" style="font-size:10.5pt; color:#D2DFD0; margin:0 0 11mm 0">«تبدأ العافية بالدعم المناسب.»</p>

  <div class="cover-meta" style="margin-bottom:0">
    info@gotawakened.com &nbsp;·&nbsp; <span dir="ltr">+974 7710 6177</span><br/>
    www.gotawakened.com<br/>
    CR: 241070 &nbsp;·&nbsp; Doha, Qatar &amp; Worldwide &nbsp;·&nbsp; قطر وحول العالم
  </div>
</section>

</body>
</html>`;

const browser = await puppeteer.launch({
  executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe",
  headless: true,
  args: ["--no-sandbox", "--disable-setuid-sandbox"],
});

try {
  const page = await browser.newPage();
  await page.setContent(html, { waitUntil: "networkidle0" });
  await page.pdf({
    path: OUT_PDF,
    format: "A4",
    printBackground: true,
    margin: { top: "0", bottom: "0", left: "0", right: "0" },
  });
} finally {
  await browser.close();
}

if (fs.existsSync(OLD_AR_PDF)) {
  fs.unlinkSync(OLD_AR_PDF);
  console.log(`Removed separate Arabic file: ${OLD_AR_PDF}`);
}

const sizeKB = Math.round(fs.statSync(OUT_PDF).size / 1024);
console.log(`Generated unified Bilingual Company Profile: ${OUT_PDF} (${sizeKB} KB)`);

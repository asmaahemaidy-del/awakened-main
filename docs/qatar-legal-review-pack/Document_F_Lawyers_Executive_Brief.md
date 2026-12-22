# DOCUMENT F: LAWYER’S EXECUTIVE BRIEF

- **Client:** Awakened for Consultations and Reservations W.L.L. (`CR 241070`, Est. `20/04/2026`, Expiry `20/04/2027`, Micro W.L.L., Capital `QAR 15,000`, Entity No. `17-3122-80`, Tax Reg. `5008681223`, Doha, State of Qatar)
- **Supplied Business Activity Codes:**
  1. `702090` — Business management & administrative advice/planning *(explicitly excluding `6910` legal, `7810` executive placement/search, `8550` educational consulting)*
  2. `799019` — Other activities of provision of other travel-related reservation services
- **Website:** `https://gotawakened.com` (Live bilingual EN/AR React + Vercel platform; `awakened-admin` inquiry backend on Neon Postgres + `Resend` + `Microsoft 365` + `SkipCash`)
- **Date:** 22 December 2026
- **Purpose of This Brief:** Enable external Qatar legal counsel to evaluate Awakened's actual business model, payment flows, licensing boundaries, contracts, and data privacy posture without reconstructing company operations from scratch.

---

## 1. Business Model Overview (Three Core Service Divisions)

Awakened positions itself strictly as a **non-clinical wellness advisory, professional matching, and experience-coordination company** (not a medical clinic, therapy provider, employer of coaches, or hotel/facility owner).

| Division | Core Customer Flow | Pricing & Current Payment Activation |
| :--- | :--- | :--- |
| **1. Corporate Wellness & Employee Wellbeing** *(Primary Commercial Focus)* | Corporate enquiry → Introductory scoping (`free`) → Organisational needs assessment → Tailored QAR proposal (`Workforce & Programme Scope Summary`) → Executed SOW → Delivery & **aggregated** reporting only. | Proposal-first (`QAR`). Initial scoping is free. **No automated online corporate checkout**; invoicing via corporate milestone/SOW bank transfer (`§7`). |
| **2. Confidential Individual Coaching & Matching** | `(1)` Free `15`-min discovery call → `(2)` Paid `90`-min Needs Assessment (`QAR 1,250`) → `(3)` Up to `3` suitable independent professional recommendations → `(4)` Coaching sessions (`from QAR 600` / `60` min) or tailored `4`/`8`-session plans. | **Live online checkout (`SkipCash`) is enabled ONLY for the `QAR 1,250` Needs Assessment** (and an `QAR 11` digital parenting guide). Post-matching coaching sessions & `4`/`8`-session plans are quoted individually in QAR in writing (`legacy fixed package SKUs disabled HTTP 400`). |
| **3. Curated Wellness Retreats & Experiences** | Enquiry-first across Private (`1–4` guests), Small-Group (`8–12` guests), Corporate off-site retreats, and scheduled workshops (`Stillness in Motion` QAR `1,620`, `Leadership & Longevity` QAR `855`, `The Art of Rest` QAR `675`, `Book Club` Waitlist). | **Strictly enquiry-only.** Online checkout for retreats/events/accommodation is **hard-blocked (`HTTP 400`)**. Currently operates on **`Model B`**: clients pay hotels directly for rooms, and pay Awakened separately for curated programme/coordination fees. |

---

## 2. How Money Flows Today vs. Contemplated Retreat Payment Expansion

- **Active Coaching Money Flow:** Client pays Awakened (`SkipCash` / bank transfer in **QAR** contractual currency; USD shown only indicatively at `~3.64`) for the `QAR 1,250` Needs Assessment or subsequent quoted coaching sessions/plans. Awakened independently contracts and pays the vetted coach their session fee, retaining Awakened's coordination margin.
- **Needs Assessment Scoring Clarification (`QAR 1,250`):** The `90`-minute Coaching Needs Assessment is a **non-clinical, question-based coaching scoring questionnaire** (NOT a clinical diagnostic tool, psychological screening, or therapy intake). It scores client focus domains so Awakened can identify the client's **lowest-scoring (highest-priority) areas** and match them with the right independent coach — which can include **non-clinical health & wellness coaches**, lifestyle, career, leadership, or family coaches — strictly for coaching only, with zero medical treatment or therapy intended. Counsel must audit the underlying questionnaire prompts to confirm zero exposure under **Law No. `8` of `1991` (`MoPH`)** and **Law No. `13` of `2016` Art. `16` (`NCSA Special Nature` health data)**.
- **Active Retreat & Reservation Flow (`799019`):** Currently, website text restricts hotel accommodation to direct client booking/payment (`Model B`) and disables retreat checkout (`HTTP 400`). However, the owner notes that CR `241070` explicitly carries code **`799019`** (*Other travel-related reservation services*, matching UN ISIC `7990`: hotel/venue/entertainment reservations and spot/ticket reservations, excluding `7911`/`7912` travel agencies/tour operators and `8230` conference management).
- **Clarified Operational Model for Counsel Assessment:** Awakened intends to sell **reserved spots** for curated experiences and **offer reservation services for partner venues/hotels** (under `799019`), **while also preserving the client's right/option to book their own venue/hotel directly** if they prefer — without positioning Awakened as an unlicensed `7912` packaged tour operator (`Model A` bundled package collection remains disabled pending Qatar Tourism & MOCI written confirmation).

---

## 3. Contractual Architecture Currently in Force

1. **Online Consumer Checkout & Enquiries:** Interactive `CheckoutModal` (captures `Terms/Refund Policy`, `Non-Medical Disclaimer`, `Privacy Policy`, `18+` mandatory consents, plus optional separate checkboxes for `Health Context`, `De-Identified Research`, and `Marketing`) and `ContactPage` / `RetreatEnquiryModal` privacy/terms notices.
2. **Public Website Policies:** Bilingual EN/AR `/terms` (`§1`–`§15`), `/refund-policy` (`B1`–`B10`), and `/privacy` (`A1`–`A12`). Every legally unconfirmed commercial formula (notably `B4` coaching-plan `14`-day cooling-off/deductions, `B5` retreat deposits/supplier pass-throughs, and `§7g` non-solicitation) is explicitly flagged online as subject to / pending Qatar legal review.
3. **Offline Agreements Requiring Counsel Template Drafting/Audit:**
   - Standard **Corporate Wellness Master Services Agreement & Statement of Work (`SOW`)**
   - **Independent Professional Partnership & Confidentiality Agreement** (indemnities, credential warranties, non-recording, `PDPPL` compliance, complaint cooperation)
   - **Partner Venue / Hotel & Catering Coordination Agreements** (`Model B` direct-pay vs `Model C` intermediary).

---

## 4. Top Priority Legal Questions Requiring Counsel Determination

1. **Licensing & Activity Scope (`CR 241070`, `702090` & `799019`):** Confirm whether all `3` divisions fit safely inside `702090` & `799019` (specifically checking `702090`'s explicit `7810` executive-placement and `8550` educational-consulting exclusions, `Law No. 20 of 2018` tourism rules for retreats/workshops/commissions, and `Law No. 8 of 1991` / MoPH non-clinical coaching boundaries).
2. **Hotel + Retreat Collection (`Model A` vs `Model B`/`Model C`):** Give a definitive written opinion on whether `799019` permits collecting combined retreat + accommodation funds (`Model A`) or receiving hotel referral commissions without adding Qatar Tourism `7911`/`7912` licences.
3. **Enforceability of Core Contractual Clauses (`Terms` & `Refund Policy`):** Advise on (a) `12`-month network-wide B2B non-solicitation (`§7g`), (b) B2C vs B2B liability caps & third-party supplier risk allocation (`§11` under `CPL-2008` & `QCC-2004`), (c) `4`-/`8`-session plan `B4` refund calculations (`single-session reference rate deduction`, `14`-day cooling-off waivers, expiry & extensions), (d) permissible retreat deposits/cancellation timelines (`B5`), and (e) principal-vs-agent consumer liability where Awakened collects coaching fees.
4. **Data Privacy & Special Nature Authorization (`PDPPL` Law No. `13` of `2016`):** Advise immediately whether optional client health/medication context discussed in Needs Assessments triggers mandatory **prior NCSA/NDPO authorization under Article `16`**, approve exact retention schedules (`A9`) before automation, and confirm DPA/cross-border safeguards (`Microsoft 365`, `Vercel`/`Neon`, `Resend`, `WhatsApp Business`).

---

## 5. Package Inventory Included for Counsel

- [Document A — Terms of Service Legal Review](file:///C:/Users/asmaa/OneDrive/Desktop/Awakened/Website/awakened-main/docs/qatar-legal-review-pack/Document_A_Terms_of_Service_Qatar_Legal_Review.md)
- [Document B — Refund & Cancellation Policy Legal Review](file:///C:/Users/asmaa/OneDrive/Desktop/Awakened/Website/awakened-main/docs/qatar-legal-review-pack/Document_B_Refund_and_Cancellation_Policy_Qatar_Legal_Review.md)
- [Document C — Business Activities, CR & Licensing Assessment](file:///C:/Users/asmaa/OneDrive/Desktop/Awakened/Website/awakened-main/docs/qatar-legal-review-pack/Document_C_Business_Activities_CR_and_Licensing_Assessment.md)
- [Document D — Privacy & Personal Data Protection Legal Review](file:///C:/Users/asmaa/OneDrive/Desktop/Awakened/Website/awakened-main/docs/qatar-legal-review-pack/Document_D_Privacy_and_Personal_Data_Protection_Legal_Review.md)
- [Document E — Consolidated Legal Questions & Risk Register](file:///C:/Users/asmaa/OneDrive/Desktop/Awakened/Website/awakened-main/docs/qatar-legal-review-pack/Document_E_Consolidated_Legal_Questions_and_Risk_Register.md)
- **Supporting Primary Records to Attach When Sending to Counsel:** `Commercial_Registration.pdf` (`CR 241070`), `Commercial_Permit.pdf`, existing internal Corporate SOW & Professional Agreement drafts.

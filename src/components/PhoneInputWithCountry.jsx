import React, { useState, useRef, useEffect } from "react";
import { useLanguage } from "../i18n/LanguageContext";

// Priority GCC & regional countries shown first, followed by all other countries/territories alphabetically.
const PRIORITY_COUNTRY_PAIRS = [
  ["QA", "+974"], ["AE", "+971"], ["SA", "+966"], ["KW", "+965"], ["BH", "+973"], ["OM", "+968"],
  ["JO", "+962"], ["LB", "+961"], ["EG", "+20"], ["PS", "+970"], ["IQ", "+964"], ["SY", "+963"],
  ["YE", "+967"], ["MA", "+212"], ["TN", "+216"], ["DZ", "+213"], ["LY", "+218"], ["SD", "+249"],
];

const WORLD_COUNTRY_PAIRS = [
  ["AF", "+93"], ["AX", "+358"], ["AL", "+355"], ["AS", "+1684"], ["AD", "+376"], ["AO", "+244"],
  ["AI", "+1264"], ["AG", "+1268"], ["AR", "+54"], ["AM", "+374"], ["AW", "+297"], ["AU", "+61"],
  ["AT", "+43"], ["AZ", "+994"], ["BS", "+1242"], ["BD", "+880"], ["BB", "+1246"], ["BY", "+375"],
  ["BE", "+32"], ["BZ", "+501"], ["BJ", "+229"], ["BM", "+1441"], ["BT", "+975"], ["BO", "+591"],
  ["BQ", "+599"], ["BA", "+387"], ["BW", "+267"], ["BR", "+55"], ["IO", "+246"], ["VG", "+1284"],
  ["BN", "+673"], ["BG", "+359"], ["BF", "+226"], ["BI", "+257"], ["KH", "+855"], ["CM", "+237"],
  ["CA", "+1"], ["CV", "+238"], ["KY", "+1345"], ["CF", "+236"], ["TD", "+235"], ["CL", "+56"],
  ["CN", "+86"], ["CX", "+61"], ["CC", "+61"], ["CO", "+57"], ["KM", "+269"], ["CG", "+242"],
  ["CD", "+243"], ["CK", "+682"], ["CR", "+506"], ["CI", "+225"], ["HR", "+385"], ["CU", "+53"],
  ["CW", "+599"], ["CY", "+357"], ["CZ", "+420"], ["DK", "+45"], ["DJ", "+253"], ["DM", "+1767"],
  ["DO", "+1809"], ["EC", "+593"], ["SV", "+503"], ["GQ", "+240"], ["ER", "+291"], ["EE", "+372"],
  ["SZ", "+268"], ["ET", "+251"], ["FK", "+500"], ["FO", "+298"], ["FJ", "+679"], ["FI", "+358"],
  ["FR", "+33"], ["GF", "+594"], ["PF", "+689"], ["GA", "+241"], ["GM", "+220"], ["GE", "+995"],
  ["DE", "+49"], ["GH", "+233"], ["GI", "+350"], ["GR", "+30"], ["GL", "+299"], ["GD", "+1473"],
  ["GP", "+590"], ["GU", "+1671"], ["GT", "+502"], ["GG", "+44"], ["GN", "+224"], ["GW", "+245"],
  ["GY", "+592"], ["HT", "+509"], ["HN", "+504"], ["HK", "+852"], ["HU", "+36"], ["IS", "+354"],
  ["IN", "+91"], ["ID", "+62"], ["IR", "+98"], ["IE", "+353"], ["IM", "+44"], ["IT", "+39"],
  ["JM", "+1876"], ["JP", "+81"], ["JE", "+44"], ["KZ", "+7"], ["KE", "+254"], ["KI", "+686"],
  ["KP", "+850"], ["KR", "+82"], ["XK", "+383"], ["KG", "+996"], ["LA", "+856"], ["LV", "+371"],
  ["LS", "+266"], ["LR", "+231"], ["LI", "+423"], ["LT", "+370"], ["LU", "+352"], ["MO", "+853"],
  ["MG", "+261"], ["MW", "+265"], ["MY", "+60"], ["MV", "+960"], ["ML", "+223"], ["MT", "+356"],
  ["MH", "+692"], ["MQ", "+596"], ["MR", "+222"], ["MU", "+230"], ["YT", "+262"], ["MX", "+52"],
  ["FM", "+691"], ["MD", "+373"], ["MC", "+377"], ["MN", "+976"], ["ME", "+382"], ["MS", "+1664"],
  ["MZ", "+258"], ["MM", "+95"], ["NA", "+264"], ["NR", "+674"], ["NP", "+977"], ["NL", "+31"],
  ["NC", "+687"], ["NZ", "+64"], ["NI", "+505"], ["NE", "+227"], ["NG", "+234"], ["NU", "+683"],
  ["NF", "+672"], ["MK", "+389"], ["MP", "+1670"], ["NO", "+47"], ["PK", "+92"], ["PW", "+680"],
  ["PA", "+507"], ["PG", "+675"], ["PY", "+595"], ["PE", "+51"], ["PH", "+63"], ["PL", "+48"],
  ["PT", "+351"], ["PR", "+1787"], ["RE", "+262"], ["RO", "+40"], ["RU", "+7"], ["RW", "+250"],
  ["BL", "+590"], ["SH", "+290"], ["KN", "+1869"], ["LC", "+1758"], ["MF", "+590"], ["PM", "+508"],
  ["VC", "+1784"], ["WS", "+685"], ["SM", "+378"], ["ST", "+239"], ["SN", "+221"], ["RS", "+381"],
  ["SC", "+248"], ["SL", "+232"], ["SG", "+65"], ["SX", "+1721"], ["SK", "+421"], ["SI", "+386"],
  ["SB", "+677"], ["SO", "+252"], ["ZA", "+27"], ["SS", "+211"], ["ES", "+34"], ["LK", "+94"],
  ["SR", "+597"], ["SJ", "+47"], ["SE", "+46"], ["CH", "+41"], ["TW", "+886"], ["TJ", "+992"],
  ["TZ", "+255"], ["TH", "+66"], ["TL", "+670"], ["TG", "+228"], ["TK", "+690"], ["TO", "+676"],
  ["TT", "+1868"], ["TR", "+90"], ["TM", "+993"], ["TC", "+1649"], ["TV", "+688"], ["UG", "+256"],
  ["UA", "+380"], ["GB", "+44"], ["US", "+1"], ["UY", "+598"], ["VI", "+1340"], ["UZ", "+998"],
  ["VU", "+678"], ["VA", "+379"], ["VE", "+58"], ["VN", "+84"], ["WF", "+681"], ["EH", "+212"],
  ["ZM", "+260"], ["ZW", "+263"],
];

const PRIMARY_ISO_BY_CODE = {
  "+1": "US",
  "+7": "RU",
  "+44": "GB",
  "+47": "NO",
  "+61": "AU",
  "+212": "MA",
  "+262": "RE",
  "+358": "FI",
  "+590": "GP",
  "+599": "CW",
};

const isoToFlag = (iso) =>
  iso.replace(/./g, (ch) => String.fromCodePoint(127397 + ch.charCodeAt(0)));

const regionNamesEn =
  typeof Intl !== "undefined" && Intl.DisplayNames
    ? new Intl.DisplayNames(["en"], { type: "region" })
    : null;
const regionNamesAr =
  typeof Intl !== "undefined" && Intl.DisplayNames
    ? new Intl.DisplayNames(["ar"], { type: "region" })
    : null;

const buildCountryEntry = ([iso, code]) => ({
  code,
  iso,
  flag: isoToFlag(iso),
  country: regionNamesEn?.of(iso) || iso,
  countryAr: regionNamesAr?.of(iso) || iso,
});

export const COUNTRY_CODES = [
  ...PRIORITY_COUNTRY_PAIRS.map(buildCountryEntry),
  ...WORLD_COUNTRY_PAIRS.map(buildCountryEntry).sort((a, b) =>
    a.country.localeCompare(b.country, "en"),
  ),
];

const SORTED_BY_CODE_LEN = [...COUNTRY_CODES].sort((a, b) => b.code.length - a.code.length);

/**
 * PhoneInputWithCountry
 * Elegant, luxury-styled phone input with searchable country code picker.
 *
 * Props:
 * - value: string (e.g. "+974 7710 6177")
 * - onChange: (fullPhoneValue: string) => void
 * - required?: boolean
 * - id?: string
 * - placeholder?: string
 * - variant?: "light" | "cream" | "dark" (default "light")
 * - error?: string
 */
export function PhoneInputWithCountry({
  value = "",
  onChange,
  required = false,
  id,
  placeholder,
  variant = "light",
  error,
}) {
  const { lang, t } = useLanguage();
  const isAr = lang === "ar";
  const fontBody = isAr ? "var(--font-arabic)" : "var(--font-sans)";

  const findIsoForCode = (code, preferredIso) => {
    if (preferredIso) {
      const exact = COUNTRY_CODES.find((c) => c.iso === preferredIso && c.code === code);
      if (exact) return exact.iso;
    }
    if (PRIMARY_ISO_BY_CODE[code]) return PRIMARY_ISO_BY_CODE[code];
    return COUNTRY_CODES.find((c) => c.code === code)?.iso || "";
  };

  // Parse existing value or default to +974 (QA)
  const extractCodeAndNumber = (fullVal, preferredIso) => {
    if (!fullVal) return { code: "+974", iso: "QA", number: "" };
    const cleaned = fullVal.trim();
    for (const c of SORTED_BY_CODE_LEN) {
      if (cleaned.startsWith(c.code)) {
        return {
          code: c.code,
          iso: findIsoForCode(c.code, preferredIso),
          number: cleaned.slice(c.code.length).replace(/^[\s-]+/, ""),
        };
      }
    }
    const plusMatch = cleaned.match(/^(\+\d{1,4})\s*(.*)$/);
    if (plusMatch) {
      return {
        code: plusMatch[1],
        iso: findIsoForCode(plusMatch[1], preferredIso),
        number: plusMatch[2],
      };
    }
    return { code: "+974", iso: "QA", number: cleaned };
  };

  const initial = extractCodeAndNumber(value);
  const [selectedCode, setSelectedCode] = useState(initial.code);
  const [selectedIso, setSelectedIso] = useState(initial.iso);
  const [localNumber, setLocalNumber] = useState(initial.number);
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const dropdownRef = useRef(null);

  // Sync state if external value changes significantly
  useEffect(() => {
    const parsed = extractCodeAndNumber(value, selectedIso);
    setSelectedCode(parsed.code);
    setSelectedIso(parsed.iso);
    setLocalNumber(parsed.number);
  }, [value]);

  // Close dropdown on click outside
  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    if (isOpen) {
      document.addEventListener("mousedown", handleOutsideClick);
    }
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, [isOpen]);

  const handleCountrySelect = (item) => {
    setSelectedCode(item.code);
    setSelectedIso(item.iso);
    setIsOpen(false);
    setSearchQuery("");
    const combined = localNumber.trim() ? `${item.code} ${localNumber.trim()}` : item.code;
    onChange?.(combined);
  };

  const handleNumberChange = (e) => {
    const inputVal = e.target.value;
    setLocalNumber(inputVal);
    const combined = inputVal.trim() ? `${selectedCode} ${inputVal.trim()}` : "";
    onChange?.(combined);
  };

  const currentCountry =
    COUNTRY_CODES.find((c) => c.iso === selectedIso && c.code === selectedCode) ||
    COUNTRY_CODES.find((c) => c.code === selectedCode) || {
      code: selectedCode,
      iso: "",
      country: "International",
      countryAr: "دولي",
      flag: "🌐",
    };

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredCodes = COUNTRY_CODES.filter((c) => {
    if (!normalizedQuery) return true;
    return (
      c.country.toLowerCase().includes(normalizedQuery) ||
      c.countryAr.includes(searchQuery.trim()) ||
      c.code.includes(normalizedQuery) ||
      c.code.slice(1).includes(normalizedQuery) ||
      c.iso.toLowerCase().includes(normalizedQuery)
    );
  });

  // Variant themes
  const themes = {
    light: {
      bg: "#FFFFFF",
      border: error ? "#C0392B" : "#C8C0B4",
      focusBorder: "#C9A84C",
      text: "#141F15",
      dropdownBg: "#FFFFFF",
      hoverBg: "#F5F2EB",
      codeBg: "#FAF8F5",
      placeholder: "#8E887E",
    },
    cream: {
      bg: "var(--brand-cream, #FAF7F2)",
      border: error ? "#C0392B" : "var(--brand-cream-warm, #E8E2D8)",
      focusBorder: "var(--brand-gold, #C9A84C)",
      text: "var(--brand-forest, #141F15)",
      dropdownBg: "#FAF7F2",
      hoverBg: "#EDE7DC",
      codeBg: "#F0EAE1",
      placeholder: "#8E887E",
    },
    dark: {
      bg: "var(--brand-forest-input, #1C2B1E)",
      border: error ? "#C0392B" : "var(--brand-gold-border, rgba(201,168,76,0.3))",
      focusBorder: "var(--brand-gold, #C9A84C)",
      text: "var(--brand-cream, #FAF7F2)",
      dropdownBg: "#141F15",
      hoverBg: "#223525",
      codeBg: "#172519",
      placeholder: "#7D8C80",
    },
  };

  const theme = themes[variant] || themes.light;

  return (
    <div className="relative w-full" ref={dropdownRef}>
      <div
        className="flex items-center w-full transition-colors rounded-none"
        style={{
          background: theme.bg,
          border: `1px solid ${theme.border}`,
          direction: "ltr", // Country codes and phone numbers are standardized LTR
        }}
      >
        {/* Country Code Selector Button */}
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center gap-1.5 px-3 py-2.5 sm:py-3 transition-colors shrink-0 text-xs sm:text-sm font-medium border-r"
          style={{
            fontFamily: fontBody,
            background: theme.codeBg,
            borderColor: theme.border,
            color: theme.text,
            cursor: "pointer",
          }}
          aria-expanded={isOpen}
          aria-label="Select Country Code"
        >
          <span className="text-base leading-none">{currentCountry.flag}</span>
          <span dir="ltr" className="font-semibold tracking-wide" style={{ direction: "ltr", unicodeBidi: "isolate" }}>{currentCountry.code}</span>
          <svg
            className={`w-3.5 h-3.5 transition-transform duration-200 text-stone-500 ${
              isOpen ? "rotate-180" : ""
            }`}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>

        {/* Local Number Input */}
        <input
          id={id}
          type="tel"
          dir="ltr"
          required={required}
          value={localNumber}
          onChange={handleNumberChange}
          placeholder={placeholder || (isAr ? "رقم الهاتف" : "Phone number")}
          className="w-full px-3 py-2.5 sm:py-3 text-xs sm:text-sm outline-none bg-transparent"
          style={{
            fontFamily: fontBody,
            color: theme.text,
            direction: "ltr",
            unicodeBidi: "isolate",
            textAlign: "left",
          }}
        />
      </div>

      {/* Dropdown Menu */}
      {isOpen && (
        <div
          className="absolute z-50 left-0 top-full mt-1.5 w-72 max-w-[90vw] shadow-2xl overflow-hidden border"
          style={{
            background: theme.dropdownBg,
            borderColor: theme.border,
            borderRadius: "4px",
          }}
        >
          {/* Search box inside dropdown */}
          <div className="p-2 border-b" style={{ borderColor: theme.border }}>
            <input
              type="text"
              autoFocus
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t("Search country or code...", "ابحث عن الدولة أو الرمز...")}
              className="w-full px-2.5 py-1.5 text-xs outline-none rounded border"
              style={{
                fontFamily: fontBody,
                background: theme.bg,
                borderColor: theme.border,
                color: theme.text,
                direction: isAr ? "rtl" : "ltr",
              }}
            />
          </div>

          {/* List of Countries */}
          <div className="max-h-56 overflow-y-auto">
            {filteredCodes.length === 0 ? (
              <div className="p-3 text-xs text-center text-stone-400 font-sans">
                {t("No countries found", "لم يتم العثور على نتائج")}
              </div>
            ) : (
              filteredCodes.map((item) => {
                const isSelected =
                  item.code === selectedCode && (!currentCountry.iso || item.iso === currentCountry.iso);
                return (
                  <button
                    key={`${item.iso}-${item.code}`}
                    type="button"
                    onClick={() => handleCountrySelect(item)}
                    className="w-full flex items-center justify-between px-3 py-2 text-left text-xs transition-colors"
                    style={{
                      fontFamily: fontBody,
                      background: isSelected ? theme.hoverBg : "transparent",
                      color: theme.text,
                      cursor: "pointer",
                      borderBottom: "1px solid rgba(0,0,0,0.03)",
                    }}
                  >
                    <div className="flex items-center gap-2">
                      <span className="text-base">{item.flag}</span>
                      <span className="font-medium">
                        {isAr ? item.countryAr : item.country}
                      </span>
                    </div>
                    <span
                      dir="ltr"
                      className="font-mono text-xs font-semibold px-1.5 py-0.5 rounded"
                      style={{
                        background: isSelected ? "var(--brand-gold, #C9A84C)" : "transparent",
                        color: isSelected ? "#FFFFFF" : theme.placeholder,
                        direction: "ltr",
                        unicodeBidi: "isolate",
                      }}
                    >
                      {item.code}
                    </span>
                  </button>
                );
              })
            )}
          </div>
        </div>
      )}

      {error && (
        <p className="text-[11px] text-[#C0392B] mt-1 font-medium">
          {error}
        </p>
      )}
    </div>
  );
}

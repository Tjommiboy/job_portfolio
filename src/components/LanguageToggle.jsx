import { useLanguage } from "../i18n/LanguageContext";

const LANGUAGES = [
  { code: "en", short: "EN", name: "English" },
  { code: "no", short: "NO", name: "Norsk" },
  { code: "th", short: "TH", name: "ไทย" },
];

// A small slider like the dark/light switch, but with three stops.
// Each click moves the knob one step: EN → NO → TH → back to EN.
export default function LanguageToggle() {
  const { lang, setLang, t } = useLanguage();
  const index = LANGUAGES.findIndex((l) => l.code === lang);
  const current = LANGUAGES[index];
  const next = LANGUAGES[(index + 1) % LANGUAGES.length];

  // Knob positions for the three stops (left, middle, right)
  const knobPosition = ["translate-x-0.5", "translate-x-[16px]", "translate-x-[30px]"][index];

  return (
    <button
      type="button"
      onClick={() => setLang(next.code)}
      // Screen readers hear e.g. "Language: English. Switch to Norsk"
      aria-label={`${t("lang.label")}: ${current.name}. → ${next.name}`}
      title={`${t("lang.label")}: ${current.name}`}
      className="relative inline-flex h-5 w-12 shrink-0 items-center rounded-full border transition-colors duration-300 bg-slate-700 border-slate-400"
    >
      <span
        aria-hidden="true"
        className={`flex size-4 items-center justify-center rounded-full bg-white shadow text-[7px] font-bold text-slate-800 transition-transform duration-300 ${knobPosition}`}
      >
        {current.short}
      </span>
    </button>
  );
}

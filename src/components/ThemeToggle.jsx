import { useEffect, useState } from "react";
import { Sun, Moon } from "lucide-react";
import { useLanguage } from "../i18n/LanguageContext";

export default function ThemeToggle() {
  const { t } = useLanguage();
  const [theme, setTheme] = useState("dark"); // the site always starts in dark mode

  // Every time the theme changes: put the "light" class on <html> (or take
  // it off). The choice isn't saved, so every visit starts dark again.
  useEffect(() => {
    document.documentElement.classList.toggle("light", theme === "light");
  }, [theme]);

  const isLight = theme === "light";

  return (
    // A switch: role="switch" + aria-checked tells screen readers it is an
    // on/off control. "On" here means light mode.
    <button
      type="button"
      role="switch"
      aria-checked={isLight}
      aria-label={t("theme.label")}
      title={isLight ? t("theme.toDark") : t("theme.toLight")}
      onClick={() => setTheme(isLight ? "dark" : "light")}
      className="relative inline-flex h-5 w-9 shrink-0 items-center rounded-full border transition-colors duration-300 bg-slate-700 border-slate-400"
    >
      {/* The knob: slides right when light mode is on */}
      <span
        aria-hidden="true"
        className={`flex size-4 items-center justify-center rounded-full bg-white shadow transition-transform duration-300 ${
          isLight ? "translate-x-[18px]" : "translate-x-0.5"
        }`}
      >
        {isLight ? (
          <Sun className="size-2.5 text-slate-800" />
        ) : (
          <Moon className="size-2.5 text-slate-800" />
        )}
      </span>
    </button>
  );
}

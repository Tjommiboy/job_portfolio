import { useEffect, useState } from "react";
import { Sun, Moon } from "lucide-react";

// Which theme to start with: the visitor's saved choice if there is one,
// otherwise whatever their computer is set to (light or dark).
function getInitialTheme() {
  const saved = localStorage.getItem("theme");
  if (saved === "light" || saved === "dark") return saved;
  return window.matchMedia("(prefers-color-scheme: light)").matches
    ? "light"
    : "dark";
}

export default function ThemeToggle() {
  const [theme, setTheme] = useState(getInitialTheme);

  // Every time the theme changes: put the "light" class on <html> (or take it
  // off), and remember the choice for the next visit.
  useEffect(() => {
    document.documentElement.classList.toggle("light", theme === "light");
    localStorage.setItem("theme", theme);
  }, [theme]);

  const isLight = theme === "light";

  return (
    // A switch: role="switch" + aria-checked tells screen readers it is an
    // on/off control. "On" here means light mode.
    <button
      type="button"
      role="switch"
      aria-checked={isLight}
      aria-label="Light mode"
      title={isLight ? "Switch to dark mode" : "Switch to light mode"}
      onClick={() => setTheme(isLight ? "dark" : "light")}
      className={`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full border transition-colors duration-300 ${
        isLight
          ? "bg-amber-200 border-amber-700"
          : "bg-slate-700 border-slate-400"
      }`}
    >
      {/* The knob: slides right when light mode is on */}
      <span
        aria-hidden="true"
        className={`flex size-4 items-center justify-center rounded-full bg-white shadow transition-transform duration-300 ${
          isLight ? "translate-x-[18px]" : "translate-x-0.5"
        }`}
      >
        {isLight ? (
          <Sun className="size-2.5 text-amber-700" />
        ) : (
          <Moon className="size-2.5 text-slate-700" />
        )}
      </span>
    </button>
  );
}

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
    <button
      type="button"
      onClick={() => setTheme(isLight ? "dark" : "light")}
      aria-label={isLight ? "Switch to dark mode" : "Switch to light mode"}
      title={isLight ? "Dark mode" : "Light mode"}
      className="p-1.5 rounded-ui text-[var(--text-muted)] hover:text-zinc-800 hover:bg-amber-50/80"
    >
      {isLight ? (
        <Moon className="size-4" aria-hidden="true" />
      ) : (
        <Sun className="size-4" aria-hidden="true" />
      )}
    </button>
  );
}

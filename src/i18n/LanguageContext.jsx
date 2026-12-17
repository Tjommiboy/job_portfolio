import { createContext, useContext, useEffect, useState } from "react";
import { strings } from "./strings";

// A React "context" shares one value (here: the chosen language) with every
// component, without passing it down as props through each level.
const LanguageContext = createContext(null);

function getInitialLanguage() {
  const saved = localStorage.getItem("lang");
  return ["en", "no", "th"].includes(saved) ? saved : "en";
}

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(getInitialLanguage);

  useEffect(() => {
    localStorage.setItem("lang", lang); // remember the choice for next visit
    // Tell browsers and screen readers which language the page is in.
    document.documentElement.lang = { en: "en", no: "nb", th: "th" }[lang];
  }, [lang]);

  // t("nav.home") looks up strings[lang].nav.home
  const t = (key) =>
    key.split(".").reduce((obj, part) => obj?.[part], strings[lang]) ?? key;

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export const useLanguage = () => useContext(LanguageContext);

import React, { useState, useEffect, useRef } from "react";
import NavItem from "./NavItem";
import { FaLinkedin, FaGithub, FaFileAlt } from "react-icons/fa";
import Calender from "./Calender";
import ChatBot from "./ChatBot";
import ThemeToggle from "./ThemeToggle";
import LanguageToggle from "./LanguageToggle";
import { useLanguage } from "../i18n/LanguageContext";
import { Menu, X } from "lucide-react";
import { Link } from "react-router-dom";

const NavBar = () => {
  const { t } = useLanguage();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const sidebarRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (sidebarRef.current && !sidebarRef.current.contains(event.target)) {
        setIsSidebarOpen(false);
      }
    };

    // Escape closes the menu (keyboard users)
    const handleEscape = (event) => {
      if (event.key === "Escape") setIsSidebarOpen(false);
    };

    if (isSidebarOpen) {
      document.addEventListener("mousedown", handleClickOutside);
      document.addEventListener("keydown", handleEscape);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [isSidebarOpen]);

  const closeSidebar = () => {
    setIsSidebarOpen(false);
  };

  return (
    <>
      {/* Language and theme switches: top right of the page, level with the
          "My Portfolio" title. On phones they sit left of the menu button,
          and hide while the menu is open. */}
      <div
        className={`fixed z-[60] top-4 right-[60px] md:top-5 md:right-5 flex items-center gap-3 ${
          isSidebarOpen ? "max-md:hidden" : ""
        }`}
      >
        <LanguageToggle />
        <ThemeToggle />
      </div>
      {/* Toggle Button (Mobile Only) */}
      {!isSidebarOpen && (
        <header className="md:hidden glass sticky top-0 z-50 flex items-center justify-between px-3 py-2 border-x-0 border-t-0">
          <Link
            to="/"
            className="font-display text-lg text-gradient-secondary font-bold"
          >
            {t("title")}
          </Link>
          <button
            onClick={() => setIsSidebarOpen(true)}
            className="size-9 shrink-0 flex items-center justify-center bg-gradient-title text-[var(--on-accent)] rounded-ui"
            aria-label={t("menu.open")}
            aria-expanded={isSidebarOpen}
          >
            <Menu className="size-5" aria-hidden="true" />
          </button>
        </header>
      )}

      {/* Overlay (Mobile Only) */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-30 z-30 md:hidden"
          onClick={closeSidebar}
        />
      )}

      {/* Sidebar */}
      <aside
        ref={sidebarRef}
        className={`text-[var(--natural-4)] p-4 transition-all duration-300 z-40
          ${isSidebarOpen ? "block" : "hidden"} md:block
          fixed md:sticky md:self-start overflow-y-auto top-0 max-md:right-0 md:left-0 h-full md:h-screen md:w-[13rem] md:shrink-0 w-[90%] max-w-[230px]
          max-md:bg-[rgb(var(--color-bg))] md:glass md:border-y-0 md:border-l-0 space-y-4
        `}
      >
        {/* Close Button (Mobile Only) */}
        {isSidebarOpen && (
          <div className="md:hidden flex justify-end">
            <button
              onClick={closeSidebar}
              className="size-9 shrink-0 flex items-center justify-center bg-gradient-title text-[var(--on-accent)] rounded-ui"
              aria-label={t("menu.close")}
            >
              <X className="size-5" aria-hidden="true" />
            </button>
          </div>
        )}

        <nav className="flex flex-col justify-between h-full">
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-2 w-full mb-4">
              <h2 className="text-xl text-gradient-secondary font-bold whitespace-nowrap">
                {/* The title doubles as a "home" link, a common website habit */}
                <Link to="/" onClick={closeSidebar}>
                  {t("title")}
                </Link>
              </h2>
            </div>

            <NavItem to="/" label={t("nav.home")} onClick={closeSidebar} />
            <NavItem to="/Projects" label={t("nav.projects")} onClick={closeSidebar} />

            <NavItem to="/Contact" label={t("nav.contact")} onClick={closeSidebar} />
          </div>
          <div className="nav-links">
            <a
              href="https://anandchetty-cv.netlify.app/"
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeSidebar}
              className="w-[90%] mb-1 flex items-center gap-2 px-2 py-2 bg-sky-400/10 rounded-ui
                          text-[var(--text-muted)]
                           hover:text-[#8B0000]
                            hover:bg-amber-50/80"
            >
              <FaFileAlt className="text-xl" />
              CV
            </a>
            <a
              href="https://www.linkedin.com/in/anand-chetty-0666a8106/"
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeSidebar}
              className="w-[90%] mb-1 flex items-center gap-2  px-2 py-2 bg-sky-400/10 rounded-ui text-[var(--text-muted)] hover:text-blue-800 hover:bg-amber-50/80"
            >
              <FaLinkedin className="text-xl" />
              LinkedIn
            </a>
            <a
              href="https://github.com/Tjommiboy"
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeSidebar}
              className="w-[90%] flex items-center gap-2  px-2 py-2 bg-sky-400/10 rounded-ui text-[var(--text-muted)] hover:text-zinc-800
              hover:bg-amber-50/80"
            >
              <FaGithub className="text-xl" />
              Github
            </a>
            <ChatBot className="mt-2" />
            <Calender />
          </div>
        </nav>
      </aside>
    </>
  );
};

export default NavBar;

import React, { useState, useEffect, useRef } from "react";
import NavItem from "./NavItem";
import { FaLinkedin, FaGithub, FaFileAlt } from "react-icons/fa";
import Calender from "./Calender";
import ChatBot from "./ChatBot";
import ThemeToggle from "./ThemeToggle";

const NavBar = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const sidebarRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (sidebarRef.current && !sidebarRef.current.contains(event.target)) {
        setIsSidebarOpen(false);
      }
    };

    if (isSidebarOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isSidebarOpen]);

  const closeSidebar = () => {
    setIsSidebarOpen(false);
  };

  return (
    <>
      {/* Toggle Button (Mobile Only) */}
      {!isSidebarOpen && (
        <div className="md:hidden p-1 z-50 sticky top-0">
          <button
            onClick={() => setIsSidebarOpen(true)}
            className="bg-orange-700     text-orange-300 px-3 py-1 rounded"
            aria-label="Open menu"
            aria-expanded={isSidebarOpen}
          >
            <span aria-hidden="true">☰</span>
          </button>
        </div>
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
          fixed md:static top-0 left-0 h-full md:h-screen md:w-[13rem] md:shrink-0 w-[90%] max-w-[230px]
          bg-[rgb(var(--color-bg))] md:bg-[rgb(var(--color-bg)/0.6)] space-y-4
        `}
      >
        {/* Close Button (Mobile Only) */}
        {isSidebarOpen && (
          <div className="md:hidden flex">
            <button
              onClick={closeSidebar}
              className="bg-orange-700     text-orange-300 px-3 py-1 rounded"
              aria-label="Close menu"
            >
              <span aria-hidden="true">✕</span>
            </button>
          </div>
        )}

        <nav className="flex flex-col justify-between h-full">
          <div className="space-y-2">
            <div className="flex items-center justify-between w-[90%] mb-4">
              <h2 className="text-xl text-gradient-secondary font-bold">
                My Portfolio
              </h2>
              <ThemeToggle />
            </div>

            <NavItem to="/" label="Home" onClick={closeSidebar} />
            <NavItem to="/Projects" label="Projects" onClick={closeSidebar} />

            <NavItem to="/Contact" label="Contact" onClick={closeSidebar} />
          </div>
          <div className="nav-links">
            <a
              href="https://anandchetty-cv.netlify.app/"
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeSidebar}
              className="w-[90%] mb-1 flex items-center gap-2 px-2 py-2 bg-sky-400/10 rounded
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
              className="w-[90%] mb-1 flex items-center gap-2  px-2 py-2 bg-sky-400/10 rounded text-[var(--text-muted)] hover:text-blue-800 hover:bg-amber-50/80"
            >
              <FaLinkedin className="text-xl" />
              LinkedIn
            </a>
            <a
              href="https://github.com/Tjommiboy"
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeSidebar}
              className="w-[90%] flex items-center gap-2  px-2 py-2 bg-sky-400/10 rounded text-[var(--text-muted)] hover:text-zinc-800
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

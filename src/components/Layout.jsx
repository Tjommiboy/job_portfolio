import { useEffect, useRef } from "react";
import { useLocation, useOutlet } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import NavBar from "./NavBar";

// The order of the pages in the menu. Going "forward" in this list slides the
// new page in from the right (and the old one out to the left); going "back"
// does the opposite, like flipping through a carousel.
const PAGE_ORDER = ["/", "/projects", "/contact"];

function pageIndex(pathname) {
  const path = pathname.toLowerCase();
  if (path.startsWith("/projects/")) return 1.5; // a project page sits "after" Projects
  const index = PAGE_ORDER.indexOf(path);
  return index === -1 ? 0 : index;
}

// The three states of a page. "direction" is 1 (forward) or -1 (back).
const slide = {
  enter: (direction) => ({ x: direction > 0 ? "100%" : "-100%", opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (direction) => ({ x: direction > 0 ? "-100%" : "100%", opacity: 0 }),
};

// For visitors who turned on "Reduce motion": fade only, no movement (WCAG 2.3.3).
const fade = {
  enter: { opacity: 0 },
  center: { opacity: 1 },
  exit: { opacity: 0 },
};

export default function Layout() {
  const location = useLocation();
  const page = useOutlet(); // the current page, as an element we can animate
  const reduceMotion = useReducedMotion();

  // useRef remembers values between renders without causing a re-render.
  const previousPath = useRef(location.pathname);
  const previousIndex = useRef(pageIndex(location.pathname));
  const direction = useRef(1);

  // Every new page starts at the top. useEffect runs after React has drawn the
  // page; [location.pathname] means "run again whenever the URL changes".
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [location.pathname]);

  // When the URL changes, work out which way the pages should slide.
  if (location.pathname !== previousPath.current) {
    const newIndex = pageIndex(location.pathname);
    direction.current = newIndex >= previousIndex.current ? 1 : -1;
    previousIndex.current = newIndex;
    previousPath.current = location.pathname;
  }

  return (
    <div className="flex flex-col md:flex-row min-h-screen relative">
      <NavBar />

      {/* relative: the leaving page is positioned inside <main>.
          overflow-x-hidden: hides pages while they are off to the side. */}
      <main className="flex-grow p-3 md:p-6 md:pt-[60px] overflow-x-hidden relative">
        {/* AnimatePresence keeps the old page on screen until its "exit"
            animation is done. mode="popLayout" lets the old and new page
            move at the same time. initial={false}: no slide on first load. */}
        <AnimatePresence mode="popLayout" initial={false} custom={direction.current}>
          <motion.div
            key={location.pathname}
            custom={direction.current}
            variants={reduceMotion ? fade : slide}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            {page}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}

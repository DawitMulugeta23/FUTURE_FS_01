import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  setActiveSection,
  toggleDarkMode,
} from "../features/navSlice";

const NAV_ITEMS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

const Navbar = () => {
  const { darkMode, activeSection } = useSelector(
    (state) => state.nav
  );

  const dispatch = useDispatch();
  const [isOpen, setIsOpen] = useState(false);

  const handleNavClick = (sectionId) => {
    dispatch(setActiveSection(sectionId));
    setIsOpen(false);

    document.getElementById(sectionId)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  // Track the currently visible section.
  useEffect(() => {
    const handleScroll = () => {
      const offset = 140;
      let currentSection = "home";

      for (const item of NAV_ITEMS) {
        const section = document.getElementById(item.id);

        if (section && window.scrollY + offset >= section.offsetTop) {
          currentSection = item.id;
        }
      }

      // Keep the final section active when reaching the bottom.
      const reachedBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 10;

      if (reachedBottom) {
        currentSection = "contact";
      }

      dispatch(setActiveSection(currentSection));
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [dispatch]);

  // Close mobile navigation with Escape.
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  // Prevent background scrolling while the mobile menu is open.
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const textColor = darkMode
    ? "text-slate-200"
    : "text-slate-700";

  const mutedColor = darkMode
    ? "text-slate-400"
    : "text-slate-500";

  return (
    <>
      <nav
        aria-label="Main navigation"
        className={`fixed inset-x-0 top-0 z-50 border-b backdrop-blur-xl transition-colors duration-300 ${
          darkMode
            ? "border-white/[0.07] bg-[#080d1a]/90"
            : "border-slate-200 bg-white/90 shadow-sm"
        }`}
      >
        <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">

          {/* Brand */}
          <button
            type="button"
            onClick={() => handleNavClick("home")}
            aria-label="Go to homepage"
            className="group flex items-center gap-2 text-xl font-extrabold tracking-tight"
          >
            <span className={darkMode ? "text-white" : "text-slate-900"}>
              Dawit
            </span>

            <span className="text-blue-500">.</span>

            <span className={`hidden text-xs font-medium tracking-wider sm:inline ${mutedColor}`}>
              DEV
            </span>
          </button>

          {/* Desktop navigation */}
          <div className="hidden items-center gap-1 md:flex">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  aria-current={isActive ? "location" : undefined}
                  className={`relative rounded-lg px-4 py-2 text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? darkMode
                        ? "bg-blue-500/10 text-blue-400"
                        : "bg-blue-50 text-blue-700"
                      : `${mutedColor} hover:text-blue-500`
                  }`}
                >
                  {item.label}

                  {isActive && (
                    <span className="absolute bottom-0 left-1/2 h-0.5 w-5 -translate-x-1/2 rounded-full bg-blue-500" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3">

            {/* Theme toggle */}
            <button
              type="button"
              onClick={() => dispatch(toggleDarkMode())}
              aria-label={
                darkMode ? "Switch to light mode" : "Switch to dark mode"
              }
              title={
                darkMode ? "Switch to light mode" : "Switch to dark mode"
              }
              className={`flex h-10 w-10 items-center justify-center rounded-xl border transition-all duration-200 hover:-translate-y-0.5 ${
                darkMode
                  ? "border-white/10 bg-white/5 text-yellow-400 hover:bg-white/10"
                  : "border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
              }`}
            >
              {darkMode ? (
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  className="h-5 w-5"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
                </svg>
              ) : (
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  className="h-5 w-5"
                  aria-hidden="true"
                >
                  <path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5 8.5 8.5 0 1 0 20.5 14.5Z" />
                </svg>
              )}
            </button>

            {/* Mobile menu toggle */}
            <button
              type="button"
              onClick={() => setIsOpen((previous) => !previous)}
              aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={isOpen}
              aria-controls="mobile-navigation"
              className={`flex h-10 w-10 items-center justify-center rounded-xl border md:hidden ${
                darkMode
                  ? "border-white/10 bg-white/5 text-white"
                  : "border-slate-200 bg-slate-50 text-slate-800"
              }`}
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                className="h-5 w-5"
                aria-hidden="true"
              >
                {isOpen ? (
                  <path d="M18 6 6 18M6 6l12 12" />
                ) : (
                  <path d="M4 7h16M4 12h16M4 17h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile backdrop */}
      {isOpen && (
        <button
          type="button"
          aria-label="Close navigation menu"
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 z-[55] bg-black/60 backdrop-blur-sm md:hidden"
        />
      )}

      {/* Mobile navigation drawer */}
      <div
        id="mobile-navigation"
        aria-label="Mobile navigation"
        aria-hidden={!isOpen}
        className={`fixed right-0 top-0 z-[60] h-dvh w-[min(85%,360px)] border-l p-7 pt-28 shadow-2xl transition-transform duration-300 ease-out md:hidden ${
          darkMode
            ? "border-white/10 bg-[#101a2d] text-white"
            : "border-slate-200 bg-white text-slate-900"
        } ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <p className={`mb-7 text-xs font-semibold uppercase tracking-[0.25em] ${mutedColor}`}>
          Navigation
        </p>

        <div className="flex flex-col gap-2">
          {NAV_ITEMS.map((item, index) => {
            const isActive = activeSection === item.id;

            return (
              <button
                key={item.id}
                type="button"
                tabIndex={isOpen ? 0 : -1}
                onClick={() => handleNavClick(item.id)}
                className={`flex items-center gap-4 rounded-xl px-4 py-4 text-left text-base font-semibold transition-all ${
                  isActive
                    ? "bg-blue-500/10 text-blue-500"
                    : darkMode
                      ? "text-slate-300 hover:bg-white/5"
                      : "text-slate-600 hover:bg-slate-100"
                }`}
              >
                <span className="text-xs font-medium text-blue-500/70">
                  0{index + 1}
                </span>

                {item.label}

                {isActive && (
                  <span className="ml-auto h-2 w-2 rounded-full bg-blue-500" />
                )}
              </button>
            );
          })}
        </div>

        <div className={`absolute bottom-10 left-7 right-7 border-t pt-6 text-sm ${darkMode ? "border-white/10 text-slate-500" : "border-slate-200 text-slate-400"}`}>
          <p>Building meaningful digital experiences.</p>
          <p className="mt-2 font-medium text-blue-500">
            Dawit Mulugeta
          </p>
        </div>
      </div>
    </>
  );
};

export default Navbar;

import { useEffect, useState } from "react";
import demLogo from "../assets/nightbreach_gui_assets/branding/dem_logo.png";
import sidebarMountains from "../assets/nightbreach_gui_assets/decorative/sidebar_mountains.png";
import { useDispatch, useSelector } from "react-redux";
import {
  setActiveSection,
  toggleDarkMode,
} from "../features/navSlice";

const NAV_ITEMS = [
  { id: "home", label: "Overview", number: "01", description: "Introduction" },
  { id: "about", label: "About", number: "02", description: "My background" },
  { id: "experience", label: "Experience", number: "03", description: "Education & projects" },
  { id: "skills", label: "Expertise", number: "04", description: "Tools & technologies" },
  { id: "projects", label: "Projects", number: "05", description: "Selected work" },
  { id: "contact", label: "Contact", number: "06", description: "Get in touch" },
];

const Navbar = () => {
  const { darkMode, activeSection } = useSelector((state) => state.nav);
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

      const reachedBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 10;

      if (reachedBottom) {
        currentSection = "contact";
      }

      dispatch(setActiveSection(currentSection));
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, [dispatch]);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const themeClasses = darkMode
    ? {
        panel: "border-white/[0.08] bg-[#0b1120] text-white",
        muted: "text-slate-400",
        subtle: "text-slate-500",
        hover: "hover:bg-white/[0.05] hover:text-white",
        active: "bg-blue-500/10 text-blue-400",
        action: "border-white/10 bg-white/[0.04] text-slate-300 hover:bg-white/10",
        divider: "border-white/[0.08]",
      }
    : {
        panel: "border-slate-200 bg-white text-slate-900",
        muted: "text-slate-600",
        subtle: "text-slate-400",
        hover: "hover:bg-slate-100 hover:text-slate-900",
        active: "bg-blue-50 text-blue-700",
        action: "border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100",
        divider: "border-slate-200",
      };

  const renderNavigationLinks = (mobile = false) => (
    <div className="flex flex-col gap-2">
      {NAV_ITEMS.map((item) => {
        const isActive = activeSection === item.id;

        return (
          <button
            key={item.id}
            type="button"
            tabIndex={mobile && !isOpen ? -1 : 0}
            onClick={() => handleNavClick(item.id)}
            aria-current={isActive ? "location" : undefined}
            className={`group flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left transition-all duration-200 ${
              isActive
                ? themeClasses.active
                : `${themeClasses.muted} ${themeClasses.hover}`
            }`}
          >
            <span
              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-xs font-bold transition-colors ${
                isActive
                  ? "bg-blue-500 text-white"
                  : darkMode
                    ? "bg-white/[0.05] text-slate-500 group-hover:text-blue-400"
                    : "bg-slate-100 text-slate-500 group-hover:text-blue-600"
              }`}
            >
              {item.number}
            </span>

            <span className="min-w-0 flex-1">
              <span className="block text-sm font-semibold">
                {item.label}
              </span>
              <span
                className={`mt-0.5 block text-[11px] ${
                  isActive ? "opacity-75" : themeClasses.subtle
                }`}
              >
                {item.description}
              </span>
            </span>

            {isActive && (
              <span className="h-2 w-2 shrink-0 rounded-full bg-blue-500" />
            )}
          </button>
        );
      })}
    </div>
  );

  const renderThemeButton = () => (
    <button
      type="button"
      onClick={() => dispatch(toggleDarkMode())}
      aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}
      title={darkMode ? "Switch to light mode" : "Switch to dark mode"}
      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-all duration-200 hover:-translate-y-0.5 ${themeClasses.action}`}
    >
      {darkMode ? (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          className="h-5 w-5 text-yellow-400"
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
  );

  return (
    <>
      {/* Desktop sidebar */}
      <aside
        className={`portfolio-sidebar fixed inset-y-0 left-0 z-40 hidden w-[270px] flex-col border-r px-6 py-7 transition-colors duration-300 lg:flex ${themeClasses.panel}`}
      >
        <img
          src={sidebarMountains}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute bottom-20 left-0 z-0 w-full opacity-30"
        />
        <button
          type="button"
          onClick={() => handleNavClick("home")}
          aria-label="Go to homepage"
          className="group flex w-fit items-center gap-2 text-left"
        >
          <img
            src={demLogo}
            alt="DEM logo"
            className="h-12 w-12 shrink-0 object-contain"
          />

          <span>
            <span className="block text-lg font-extrabold tracking-tight">
              Dawit<span className="text-blue-500">.</span>
            </span>
            <span className={`block text-[10px] font-semibold uppercase tracking-[0.2em] ${themeClasses.subtle}`}>
              Developer portfolio
            </span>
          </span>
        </button>

        <div className={`my-8 border-t ${themeClasses.divider}`} />

        <div className="mb-4 flex items-center justify-between px-1">
          <span className={`text-[10px] font-bold uppercase tracking-[0.22em] ${themeClasses.subtle}`}>
            Main menu
          </span>
          <span className={`text-[10px] ${themeClasses.subtle}`}>01 — 06</span>
        </div>

        {renderNavigationLinks()}

        <div className="mt-auto">
          <div className={`mb-5 rounded-2xl border p-4 ${
            darkMode
              ? "border-blue-400/15 bg-gradient-to-br from-blue-500/10 to-violet-500/10"
              : "border-blue-100 bg-gradient-to-br from-blue-50 to-violet-50"
          }`}>
            <div className="mb-3 flex items-center gap-2">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-50" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
              </span>
              <span className={`text-xs font-semibold ${themeClasses.muted}`}>
                Open to opportunities
              </span>
            </div>

            <p className={`text-xs leading-5 ${themeClasses.subtle}`}>
              Interested in building useful products and solving real-world problems.
            </p>

            <button
              type="button"
              onClick={() => handleNavClick("contact")}
              className="mt-3 text-xs font-bold text-blue-500 transition-colors hover:text-violet-500"
            >
              Let’s connect →
            </button>
          </div>

          <div className={`flex items-center justify-between border-t pt-5 ${themeClasses.divider}`}>
            <div>
              <p className={`text-xs font-semibold ${themeClasses.muted}`}>
                Dawit Mulugeta
              </p>
              <p className={`mt-1 text-[10px] ${themeClasses.subtle}`}>
                Full-Stack Developer
              </p>
            </div>
            {renderThemeButton()}
          </div>
        </div>
      </aside>

      {/* Mobile top navigation */}
      <header
        className={`portfolio-mobile-header fixed inset-x-0 top-0 z-50 flex h-[72px] items-center justify-between border-b px-5 backdrop-blur-xl transition-colors duration-300 lg:hidden ${themeClasses.panel}`}
      >
        <button
          type="button"
          onClick={() => handleNavClick("home")}
          aria-label="Go to homepage"
          className="flex items-center gap-2 text-lg font-extrabold tracking-tight"
        >
          Dawit<span className="text-blue-500">.</span>
        </button>

        <div className="flex items-center gap-2">
          {renderThemeButton()}

          <button
            type="button"
            onClick={() => setIsOpen((previous) => !previous)}
            aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
            className={`flex h-10 w-10 items-center justify-center rounded-xl border ${themeClasses.action}`}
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
      </header>

      {/* Mobile backdrop */}
      {isOpen && (
        <button
          type="button"
          aria-label="Close navigation menu"
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 z-[55] bg-black/60 backdrop-blur-sm lg:hidden"
        />
      )}

      {/* Mobile navigation drawer */}
      <aside
        id="mobile-navigation"
        aria-label="Mobile navigation"
        aria-hidden={!isOpen}
        className={`fixed right-0 top-0 z-[60] flex h-dvh w-[min(88%,360px)] flex-col border-l p-6 pt-24 shadow-2xl transition-transform duration-300 ease-out lg:hidden ${themeClasses.panel} ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="mb-7">
          <p className={`text-[10px] font-bold uppercase tracking-[0.22em] ${themeClasses.subtle}`}>
            Navigate
          </p>
          <h2 className="mt-2 text-xl font-bold">Explore my portfolio</h2>
        </div>

        {renderNavigationLinks(true)}

        <div className={`mt-auto border-t pt-6 ${themeClasses.divider}`}>
          <p className={`text-xs leading-5 ${themeClasses.subtle}`}>
            Building meaningful digital experiences through technology.
          </p>
          <p className="mt-3 text-sm font-semibold text-blue-500">
            Dawit Mulugeta
          </p>
        </div>
      </aside>
    </>
  );
};

export default Navbar;

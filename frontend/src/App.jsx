import "./App.css";
import { useSelector } from "react-redux";
import { Route, HashRouter as Router, Routes } from "react-router-dom";

import About from "./components/About";
import AdminPanel from "./components/AdminPanel";
import Contact from "./components/Contact";
import Experience from "./components/Experience";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Activity from "./components/Activity";

const MainApp = () => {
  const isDark = useSelector((state) => state.nav.darkMode);

  return (
    <div
      className={`app-shell min-h-screen font-sans transition-colors duration-300 ${
        isDark
          ? "bg-[#080d1a] text-white"
          : "bg-[#f8faff] text-slate-900"
      }`}
    >
      <Navbar />

      <main className="portfolio-main">
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <Activity />
        <Contact />
      </main>

      <footer
        className={`portfolio-footer border-t px-6 py-8 transition-colors duration-300 ${
          isDark
            ? "border-white/10 bg-[#080d1a]"
            : "border-slate-200 bg-white"
        }`}
      >
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 text-center sm:flex-row sm:text-left">
          <div>
            <button
              type="button"
              onClick={() =>
                document.getElementById("home")?.scrollIntoView({
                  behavior: "smooth",
                })
              }
              className="text-lg font-black tracking-tight transition-colors hover:text-blue-500"
            >
              Dawit<span className="text-blue-500">.</span>
            </button>

            <p className="mt-1 text-xs text-slate-500">
              Building practical solutions through technology.
            </p>
          </div>

          <div className="text-xs text-slate-500">
            © {new Date().getFullYear()} Dawit Mulugeta. All rights reserved.
          </div>

          <button
            type="button"
            onClick={() =>
              document.getElementById("home")?.scrollIntoView({
                behavior: "smooth",
              })
            }
            className="group flex items-center gap-2 text-xs font-semibold text-blue-500 transition-colors hover:text-blue-400"
          >
            Back to top
            <svg
              className="h-4 w-4 transition-transform group-hover:-translate-y-1"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <path
                d="M12 19V5m-7 7 7-7 7 7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
      </footer>
    </div>
  );
};

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/love" element={<AdminPanel />} />
        <Route path="/admin" element={<AdminPanel />} />
        <Route path="/*" element={<MainApp />} />
      </Routes>
    </Router>
  );
}

export default App;

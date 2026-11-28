import "./App.css";
import { useEffect } from "react";
import { useSelector } from "react-redux";
import { Route, HashRouter as Router, Routes } from "react-router-dom";

import AdminPanel from "./components/AdminPanel";
import AboutCard from "./components/dashboard/AboutCard";
import ActivityCard from "./components/dashboard/ActivityCard";
import ContactCard from "./components/dashboard/ContactCard";
import ExperienceCard from "./components/dashboard/ExperienceCard";
import Footer from "./components/dashboard/Footer";
import Hero from "./components/dashboard/Hero";
import ProjectsCard from "./components/dashboard/ProjectsCard";
import Sidebar from "./components/dashboard/Sidebar";
import SkillsCard from "./components/dashboard/SkillsCard";

const MainApp = () => {
  const isDark = useSelector((state) => state.nav.darkMode);

  useEffect(() => {
    const theme = isDark ? "dark" : "light";
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem("portfolio-theme", theme);
  }, [isDark]);

  return (
    <div className={`app-shell ${isDark ? "theme-dark" : "theme-light"}`}>
      <Sidebar />
      <div className="dashboard-main">
        <Hero />
        <main className="dashboard-content" aria-label="Portfolio overview">
          <div className="dashboard-row dashboard-row-middle">
            <AboutCard />
            <SkillsCard />
            <ExperienceCard />
          </div>
          <div className="dashboard-row dashboard-row-bottom">
            <ProjectsCard />
            <ActivityCard />
            <ContactCard />
          </div>
        </main>
        <Footer />
      </div>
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

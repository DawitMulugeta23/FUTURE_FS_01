import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowDownToLine,
  Code2,
  Rocket,
  Trophy,
  UsersRound,
} from "lucide-react";
import profilePhoto from "../../assets/download.png";
import { settingsAPI } from "../../services/api";

const statistics = [
  { value: "15+", label: "Projects", icon: Code2 },
  { value: "2+", label: "Years Experience", icon: Trophy },
  { value: "5+", label: "Certifications", icon: Trophy },
  { value: "Top 5%", label: "in Challenges", icon: UsersRound },
];

export default function Hero() {
  const [workStatus, setWorkStatus] = useState(null);
  const [cvUrl, setCvUrl] = useState("");
  const [portraitUrl, setPortraitUrl] = useState(profilePhoto);

  useEffect(() => {
    let active = true;
    const loadSettings = async () => {
      const results = await Promise.allSettled([
        settingsAPI.getWorkStatus(),
        settingsAPI.getCV(),
        settingsAPI.getProfileImage(),
      ]);
      if (!active) return;

      if (results[0].status === "fulfilled") {
        setWorkStatus(results[0].value.data?.workStatus ?? null);
      } else {
        console.error("Could not load availability status:", results[0].reason);
      }

      if (results[1].status === "fulfilled") {
        setCvUrl(results[1].value.data?.cvUrl || "");
      } else {
        console.error("Could not load CV:", results[1].reason);
      }

      if (results[2].status === "fulfilled") {
        const configuredImage = results[2].value.data?.profileImage;
        if (configuredImage) setPortraitUrl(configuredImage);
      } else {
        console.error("Could not load profile image:", results[2].reason);
      }
    };

    loadSettings();
    return () => {
      active = false;
    };
  }, []);

  return (
    <section className="hero-section" id="home">
      <div className="hero-topbar">
        <div className="availability-label">
          <span
            className={`availability-dot ${workStatus === true ? "is-available" : ""}`}
          />
          <span>
            {workStatus === null
              ? "Availability status unavailable"
              : workStatus
                ? "Available for opportunities"
                : "Currently unavailable"}
          </span>
        </div>
        <p className="hero-tagline">
          Turning Ideas into Secure &amp; Scalable Solutions
          <span aria-hidden="true">//</span>
        </p>
      </div>

      <div className="hero-content">
        <motion.div
          className="hero-copy"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
        >
          <p className="hero-greeting">Hello, I’m <span aria-hidden="true">👋</span></p>
          <h2 className="hero-name">
            Dawit <span>Mulugeta</span>
          </h2>
          <p className="hero-role">Full Stack Developer &amp; Cybersecurity Enthusiast</p>
          <p className="hero-description">
            I build secure, scalable, and innovative solutions for the web,
            with a passion for cybersecurity, problem-solving, and technology.
          </p>

          <div className="hero-actions">
            <button
              className="button-primary"
              type="button"
              onClick={() =>
                document.getElementById("projects")?.scrollIntoView({
                  behavior: "smooth",
                })
              }
            >
              <Rocket size={17} aria-hidden="true" />
              View My Projects
              <span aria-hidden="true">→</span>
            </button>
            {cvUrl && (
              <a
                className="button-outline"
                href={cvUrl}
                target="_blank"
                rel="noreferrer"
                download="Dawit_Mulugeta_CV"
              >
                <ArrowDownToLine size={17} aria-hidden="true" />
                Download CV
              </a>
            )}
          </div>

          <div className="hero-statistics" aria-label="Portfolio statistics">
            {statistics.map(({ value, label, icon: Icon }) => (
              <div className="hero-stat" key={label}>
                <Icon size={20} aria-hidden="true" />
                <div>
                  <strong>{value}</strong>
                  <span>{label}</span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        <div className="hero-visual" aria-label="Developer portrait illustration">
          <div className="monitor-glow" aria-hidden="true">
            <span className="monitor-code-line" />
            <span className="monitor-code-line" />
            <span className="monitor-code-line" />
            <span className="monitor-code-line" />
          </div>
          <motion.div
            className="hero-hexagon"
            animate={{ y: [0, -8, 0], rotate: [0, 1.2, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            aria-hidden="true"
          />
          <div className="portrait-frame">
            {portraitUrl ? (
              <img
                className="hero-portrait"
                src={portraitUrl}
                alt="Portrait of Dawit Mulugeta"
                onError={() => setPortraitUrl("")}
              />
            ) : (
              <div className="portrait-placeholder">
                <Code2 size={54} strokeWidth={1.2} aria-hidden="true" />
                <span>Portrait coming soon</span>
                <code>&lt;developer /&gt;</code>
              </div>
            )}
          </div>
          <div className="hero-handwritten" aria-hidden="true">
            <span>Code.</span>
            <span>Hack.</span>
            <span>Innovate.</span>
            <i />
          </div>
          <div className="hero-focus-tag">
            <span className="focus-tag-icon">&lt;/&gt;</span>
            <span>
              <small>BUILDING WITH PURPOSE</small>
              <strong>Secure by design</strong>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

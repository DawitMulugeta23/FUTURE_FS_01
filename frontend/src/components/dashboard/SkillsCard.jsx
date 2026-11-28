import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Award, Wrench } from "lucide-react";
import { certificatesAPI, skillsAPI } from "../../services/api";
import { skillItems } from "../../data";
import programmingCertificateImage from "../../assets/funprog.png";
import aiCertificateImage from "../../assets/aicetify.png";

const normalize = (value = "") => value.toLowerCase().replace(/[^a-z0-9]/g, "");

function getLocalCertificateImage(title = "") {
  const normalizedTitle = title.toLowerCase();
  if (
    normalizedTitle.includes("fundamental programming") ||
    normalizedTitle.includes("programming fundamentals")
  ) {
    return programmingCertificateImage;
  }
  if (
    normalizedTitle.includes("artificial intelligence") ||
    normalizedTitle.includes("ai certificate") ||
    normalizedTitle.includes("ai fundamentals")
  ) {
    return aiCertificateImage;
  }
  return "";
}

function findImage(skillName) {
  const key = normalize(skillName);
  return skillItems.find(({ name }) => normalize(name) === key)?.image;
}

export default function SkillsCard() {
  const [skills, setSkills] = useState(skillItems);
  const [certificates, setCertificates] = useState([]);
  const [loadingCertificates, setLoadingCertificates] = useState(true);
  const [certificatesOpen, setCertificatesOpen] = useState(false);

  useEffect(() => {
    let active = true;
    const loadPortfolioData = async () => {
      const [skillsResult, certificatesResult] = await Promise.allSettled([
        skillsAPI.getAll(),
        certificatesAPI.getAll(),
      ]);
      if (!active) return;

      if (skillsResult.status === "fulfilled") {
        const apiSkills = Array.isArray(skillsResult.value.data)
          ? skillsResult.value.data
          : [];
        if (apiSkills.length) setSkills(apiSkills);
      } else {
        console.error("Unable to load skills:", skillsResult.reason);
      }

      if (certificatesResult.status === "fulfilled") {
        setCertificates(
          Array.isArray(certificatesResult.value.data)
            ? certificatesResult.value.data
            : [],
        );
      } else {
        console.error("Unable to load certificates:", certificatesResult.reason);
      }
      setLoadingCertificates(false);
    };

    loadPortfolioData();
    return () => {
      active = false;
    };
  }, []);

  return (
    <motion.article
      className="dashboard-card skills-card"
      id="skills"
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.45, delay: 0.05 }}
    >
      <div className="card-heading">
        <Wrench size={20} className="icon-cyan" aria-hidden="true" />
        <h2>My Skills</h2>
      </div>
      <div className="skills-grid">
        {skills.map((skill, index) => {
          const label = skill.name || "Skill";
          const image = findImage(label);
          return (
            <div
              className="skill-tile"
              key={skill._id || `${label}-${index}`}
              title={skill.category || label}
            >
              {image ? (
                <img
                  src={image}
                  alt={`${label} icon`}
                  loading="lazy"
                  className="skill-icon"
                />
              ) : (
                <span className="skill-icon-placeholder" aria-hidden="true">
                  {label.slice(0, 2).toUpperCase()}
                </span>
              )}
              <span className="skill-name">{label}</span>
              {skill.level && <span className="skill-level">{skill.level}</span>}
            </div>
          );
        })}
      </div>
      <button
        className="certificate-summary"
        id="certifications"
        type="button"
        onClick={() => setCertificatesOpen((open) => !open)}
        aria-expanded={certificatesOpen}
        aria-controls="certificate-list"
      >
        <Award size={15} aria-hidden="true" />
        <span>
          {loadingCertificates
            ? "Loading certifications…"
            : `${certificates.length} ${certificates.length === 1 ? "certification" : "certifications"}`}
        </span>
        {certificates.length > 0 && (
          <div className="certificate-dots" aria-label="Certificates available">
            {certificates.slice(0, 5).map((certificate, index) => (
              <span
                className="certificate-dot"
                key={certificate._id || certificate.title || index}
                title={certificate.title || "Certificate"}
              />
            ))}
          </div>
        )}
      </button>
      {certificatesOpen && (
        <div className="certificate-list" id="certificate-list">
          {certificates.length ? (
            certificates.map((certificate, index) => {
              const image =
                certificate.img && certificate.img !== "#"
                  ? certificate.img
                  : getLocalCertificateImage(certificate.title);
              return (
                <article
                  className="certificate-item"
                  key={certificate._id || certificate.title || index}
                >
                  {image && (
                    <img
                      src={image}
                      alt={`${certificate.title || "Certificate"} image`}
                      loading="lazy"
                    />
                  )}
                  <div>
                    <strong>{certificate.title || "Untitled certificate"}</strong>
                    {certificate.provider && <span>{certificate.provider}</span>}
                  </div>
                  {certificate.link && certificate.link !== "#" && (
                    <a
                      href={certificate.link}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`View ${certificate.title || "certificate"}`}
                    >
                      ↗
                    </a>
                  )}
                </article>
              );
            })
          ) : (
            <p className="certificate-empty-state">
              {loadingCertificates
                ? "Loading certificates…"
                : "No certificates are available yet."}
            </p>
          )}
        </div>
      )}
    </motion.article>
  );
}

import { motion } from "framer-motion";
import { BriefcaseBusiness } from "lucide-react";
import serverIllustration from "../../assets/nightbreach_gui_assets/illustrations/cloud_server.png";

const experienceItems = [
  {
    title: "Full Stack Developer",
    organization: "NightBreach Project",
    period: "2024 – Present",
  },
  {
    title: "Cybersecurity Researcher",
    organization: "Self-Projects",
    period: "2023 – Present",
  },
  {
    title: "DevOps & Cloud Enthusiast",
    organization: "AWS / Docker",
    period: "2023 – Present",
  },
];

export default function ExperienceCard() {
  return (
    <motion.article
      className="dashboard-card experience-card"
      id="experience"
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.45, delay: 0.1 }}
    >
      <img
        className="card-illustration server-illustration"
        src={serverIllustration}
        alt="Cloud and server rack illustration"
        loading="lazy"
      />
      <div className="card-content-layer experience-content">
        <div className="card-heading">
          <BriefcaseBusiness size={20} className="icon-green" aria-hidden="true" />
          <h2>My Experience</h2>
        </div>
        <ol className="experience-timeline">
          {experienceItems.map((item) => (
            <li key={item.title}>
              <span className="timeline-dot" aria-hidden="true" />
              <div>
                <h3>{item.title}</h3>
                <p>
                  {item.organization}
                  <span className="timeline-separator"> • </span>
                  {item.period}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </motion.article>
  );
}

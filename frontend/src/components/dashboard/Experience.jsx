import { motion } from "framer-motion";
import { BriefcaseBusiness } from "lucide-react";
import { experienceTimeline } from "../../data";
import SectionHeading from "./SectionHeading";

export default function Experience() {
  return (
    <motion.section
      className="portfolio-section experience-section"
      id="experience"
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.5 }}
    >
      <SectionHeading
        icon={BriefcaseBusiness}
        title="Experience & Education"
        subtitle="My path through software, security, and continuous learning"
      />
      <ol className="experience-list">
        {experienceTimeline.map((item) => (
          <li className="experience-entry" key={item.period}>
            <span className="experience-node" aria-hidden="true" />
            <div className="experience-entry-body">
              <span className="experience-period">{item.period}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          </li>
        ))}
      </ol>
    </motion.section>
  );
}

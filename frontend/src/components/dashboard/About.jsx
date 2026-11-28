import { motion } from "framer-motion";
import {
  ArrowRight,
  BookOpenCheck,
  Code2,
  Lightbulb,
  ShieldCheck,
  UserRound,
} from "lucide-react";
import aboutIllustration from "../../assets/nightbreach_gui_assets/illustrations/about_cybersecurity_laptop.png";

const focusAreas = [
  {
    title: "Cybersecurity Focus",
    description: "Protecting systems and data in a digital world.",
    icon: ShieldCheck,
  },
  {
    title: "Full Stack Development",
    description: "Building modern and scalable web applications.",
    icon: Code2,
  },
  {
    title: "Problem Solver",
    description: "Turning complex challenges into simple solutions.",
    icon: Lightbulb,
  },
  {
    title: "Continuous Learner",
    description: "Always exploring, learning, and growing.",
    icon: BookOpenCheck,
  },
];

export default function About() {
  return (
    <motion.section
      className="portfolio-section about-section"
      id="about"
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.5 }}
    >
      <article className="about-panel">
        <div className="about-intro">
          <div className="about-heading">
            <UserRound size={20} aria-hidden="true" />
            <span>About Me</span>
          </div>
          <h2>Passionate Developer on a Mission to Secure the Digital World</h2>
          <p>
            I’m Dawit Mulugeta, a Full Stack Developer and Cybersecurity
            Enthusiast. I enjoy building secure web applications, exploring new
            technologies, and solving real-world problems through code.
          </p>
          <button
            className="button-small-outline"
            type="button"
            onClick={() =>
              document.getElementById("experience")?.scrollIntoView({
                behavior: "smooth",
              })
            }
          >
            Learn More <ArrowRight size={14} aria-hidden="true" />
          </button>
        </div>
        <div className="about-art-frame">
          <img
            src={aboutIllustration}
            alt="Laptop with a glowing cybersecurity shield"
            loading="lazy"
          />
          <span className="about-art-orbit" aria-hidden="true" />
        </div>
        <div className="about-focus-list">
          {focusAreas.map(({ title, description, icon: Icon }) => (
            <div className="about-focus-item" key={title}>
              <span className="about-focus-icon">
                <Icon size={18} aria-hidden="true" />
              </span>
              <span>
                <strong>{title}</strong>
                <small>{description}</small>
              </span>
            </div>
          ))}
        </div>
      </article>
    </motion.section>
  );
}

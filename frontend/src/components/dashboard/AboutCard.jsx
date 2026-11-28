import { motion } from "framer-motion";
import { ArrowRight, UserRound } from "lucide-react";
import aboutIllustration from "../../assets/nightbreach_gui_assets/illustrations/about_cybersecurity_laptop.png";

export default function AboutCard() {
  return (
    <motion.article
      className="dashboard-card about-card"
      id="about"
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.45 }}
    >
      <img
        className="card-illustration about-illustration"
        src={aboutIllustration}
        alt="Laptop displaying a glowing cybersecurity shield"
        loading="lazy"
      />
      <div className="card-content-layer">
        <div className="card-heading">
          <UserRound size={20} className="icon-purple" aria-hidden="true" />
          <h2>About Me</h2>
        </div>
        <p className="about-copy">
          I’m a dedicated developer and cybersecurity enthusiast, focused on
          building secure systems, exploring new technologies, and solving
          real-world problems through code.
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
    </motion.article>
  );
}

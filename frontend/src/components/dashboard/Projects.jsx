import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, LockKeyhole, FolderOpen } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { featuredProjects } from "../../data";
import { projectsAPI } from "../../services/api";
import SectionHeading from "./SectionHeading";

const priority = ["nightbreach", "securevault", "clouddeploy"];
const normalized = (text = "") => text.toLowerCase().replace(/[^a-z0-9]/g, "");

function getSeedProject(title = "") {
  const key = priority.find((name) => normalized(title).includes(name));
  return featuredProjects.find(
    (project) => normalized(project.title) === key,
  );
}

function ProjectBanner({ project }) {
  const customImage = project.image && project.image !== "#" ? project.image : null;
  const banner = customImage || project.banner;
  const bannerType = project.bannerType || getSeedProject(project.title)?.bannerType;

  if (bannerType === "lock" && !customImage) {
    return (
      <div className="project-banner project-banner-lock">
        <div className="code-pattern" aria-hidden="true">
          01011010 00101101 101001
          <br />
          &lt;secure data /&gt; 011010
          <br />
          encrypt(); protect(); verify();
        </div>
        <LockKeyhole size={57} strokeWidth={1.3} aria-hidden="true" />
      </div>
    );
  }

  if (bannerType === "cybersecurity" && !customImage) {
    return (
      <div className="project-banner project-banner-cyber">
        {banner && (
          <img
            src={banner}
            alt="Cybersecurity shield icon"
            loading="lazy"
            className="project-banner-shield"
          />
        )}
        <span className="project-banner-orbit" aria-hidden="true" />
      </div>
    );
  }

  if (banner) {
    return (
      <div className={`project-banner ${bannerType === "cloud" ? "project-banner-cloud" : ""}`}>
        <img
          src={banner}
          alt={`${project.title} project banner`}
          loading="lazy"
          className="project-banner-image"
        />
        {bannerType === "cloud" && (
          <span className="project-banner-glow" aria-hidden="true" />
        )}
      </div>
    );
  }

  return (
    <div className="project-banner project-banner-lock">
      <div className="code-pattern" aria-hidden="true">
        &lt;secure systems /&gt; 010101
      </div>
      <LockKeyhole size={57} strokeWidth={1.3} aria-hidden="true" />
    </div>
  );
}

function ProjectCard({ project }) {
  const tags = Array.isArray(project.tech)
    ? project.tech
    : (project.tech || "").split(",").map((tag) => tag.trim()).filter(Boolean);
  const githubUrl =
    project.githubUrl ||
    project.github ||
    (project.link && project.link !== "#" ? project.link : "");
  const liveUrl = project.liveUrl || project.demoUrl || project.demo || "";

  return (
    <article className="featured-project-card">
      <ProjectBanner project={project} />
      <div className="featured-project-body">
        <div className="featured-project-title-line">
          <h3>{project.title || "Untitled project"}</h3>
          <span className="project-status-dot" aria-label="Featured project" />
        </div>
        <p>{project.desc || "A software project built with a focus on practical solutions."}</p>
        <div className="project-tech-tags">
          {tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
        <div className="project-actions">
          {liveUrl ? (
            <a className="project-live-link" href={liveUrl} target="_blank" rel="noreferrer">
              Live Demo <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          ) : (
            <span className="project-live-link is-disabled" aria-disabled="true">
              Live Demo <ArrowUpRight size={14} aria-hidden="true" />
            </span>
          )}
          {githubUrl ? (
            <a className="project-github-link" href={githubUrl} target="_blank" rel="noreferrer">
              <FaGithub size={15} aria-hidden="true" /> GitHub
            </a>
          ) : (
            <span className="project-github-link is-disabled" aria-disabled="true">
              <FaGithub size={15} aria-hidden="true" /> GitHub
            </span>
          )}
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  const [projects, setProjects] = useState(featuredProjects);
  const [apiUnavailable, setApiUnavailable] = useState(false);

  useEffect(() => {
    let active = true;
    projectsAPI
      .getAll()
      .then(({ data }) => {
        if (!active) return;
        const apiProjects = Array.isArray(data) ? data : [];
        setProjects(
          apiProjects.map((project) => {
            const seed = getSeedProject(project.title);
            return {
              ...seed,
              ...project,
              desc: project.desc || seed?.desc || "",
              tech: project.tech || seed?.tech || "",
              banner: seed?.banner || "",
              bannerType: seed?.bannerType || "image",
            };
          }),
        );
      })
      .catch((error) => {
        console.error("Could not load projects:", error);
        if (active) setApiUnavailable(true);
      });

    return () => {
      active = false;
    };
  }, []);

  const orderedProjects = useMemo(
    () =>
      [...projects].sort((a, b) => {
        const getPriority = (title) => {
          const index = priority.findIndex((key) => normalized(title).includes(key));
          return index < 0 ? priority.length : index;
        };
        return getPriority(a.title) - getPriority(b.title);
      }),
    [projects],
  );

  return (
    <motion.section
      className="portfolio-section projects-section"
      id="projects"
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.06 }}
      transition={{ duration: 0.5 }}
    >
      <SectionHeading
        icon={FolderOpen}
        title="Featured Projects"
        subtitle="Real-world projects showcasing my skills and creativity"
        action={
          <a
            className="section-action-link"
            href="https://github.com/DawitMulugeta23"
            target="_blank"
            rel="noreferrer"
          >
            View All Projects <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        }
      />
      {apiUnavailable && (
        <p className="api-fallback-note" role="status">
          Showing the featured projects while the portfolio API is unavailable.
        </p>
      )}
      <div className="featured-project-grid">
        {orderedProjects.length ? (
          orderedProjects.map((project, index) => (
            <ProjectCard key={project._id || `${project.title}-${index}`} project={project} />
          ))
        ) : (
          <p className="empty-section-state">No projects have been added yet.</p>
        )}
      </div>
    </motion.section>
  );
}

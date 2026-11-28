import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Fish,
  FolderKanban,
  LockKeyhole,
  Shield,
} from "lucide-react";
import nightBreachImage from "../../assets/night.png";
import ecommerceImage from "../../assets/ecommerce.png";
import hrmsImage from "../../assets/hrms.jpg";
import examImage from "../../assets/images.jpg";
import videoPostImage from "../../assets/images.png";
import { featuredProjectInfo } from "../../data";
import { projectsAPI } from "../../services/api";

const projectIcons = { shield: Shield, lock: LockKeyhole, fish: Fish };

function getFeaturedInfo(title = "") {
  const normalizedTitle = title.toLowerCase().replace(/[^a-z0-9]/g, "");
  const key = Object.keys(featuredProjectInfo).find((name) =>
    normalizedTitle.includes(name),
  );
  return key ? { key, ...featuredProjectInfo[key] } : null;
}

function getLocalImage(title = "") {
  const name = title.toLowerCase();
  if (name.includes("nightbreach") || name.includes("night breach")) return nightBreachImage;
  if (name.includes("ecommerce") || name.includes("e-commerce")) return ecommerceImage;
  if (name.includes("hrms") || name.includes("human resource")) return hrmsImage;
  if (name.includes("exam")) return examImage;
  if (name.includes("video post") || name.includes("video-post")) return videoPostImage;
  return "";
}

export default function ProjectsCard() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let active = true;
    projectsAPI
      .getAll()
      .then(({ data }) => {
        if (active) setProjects(Array.isArray(data) ? data : []);
      })
      .catch((requestError) => {
        console.error("Could not load projects:", requestError);
        if (active) setError(true);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const orderedProjects = useMemo(() => {
    const priority = ["nightbreach", "securevault", "phishguard"];
    return [...projects].sort((a, b) => {
      const getPriority = (title) => {
        const info = getFeaturedInfo(title);
        return info ? priority.indexOf(info.key) : priority.length;
      };
      return getPriority(a.title) - getPriority(b.title);
    });
  }, [projects]);

  return (
    <motion.article
      className="dashboard-card projects-card"
      id="projects"
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.45 }}
    >
      <div className="card-heading card-heading-spread">
        <div className="heading-with-icon">
          <FolderKanban size={20} className="icon-purple" aria-hidden="true" />
          <h2>Featured Projects</h2>
        </div>
        <a
          href="https://github.com/DawitMulugeta23"
          target="_blank"
          rel="noreferrer"
          className="text-link"
        >
          View All Projects <ArrowUpRight size={14} aria-hidden="true" />
        </a>
      </div>

      {loading ? (
        <p className="project-empty-state" role="status">Loading projects…</p>
      ) : error ? (
        <p className="project-empty-state" role="alert">
          Projects could not be loaded from the portfolio API.
        </p>
      ) : orderedProjects.length ? (
        <div className="project-mini-grid">
          {orderedProjects.map((project, index) => {
            const info = getFeaturedInfo(project.title);
            const Icon = projectIcons[info?.icon] || FolderKanban;
            const sourceImage =
              (project.image && project.image !== "#" && project.image) ||
              getLocalImage(project.title);
            const description = project.desc || info?.description || "";
            const projectLink =
              project.link && project.link !== "#" ? project.link : "";

            return (
              <article
                className={`project-mini-card ${index === 0 ? "project-mini-featured" : ""}`}
                key={project._id || `${project.title}-${index}`}
              >
                <span className="project-art-wrap">
                  {sourceImage && (
                    <img
                      className="project-mini-art"
                      src={sourceImage}
                      alt={`${project.title} project artwork`}
                      loading="lazy"
                      onError={(event) => {
                        event.currentTarget.hidden = true;
                      }}
                    />
                  )}
                  <span className="project-mini-icon" aria-hidden="true">
                    <Icon size={27} strokeWidth={1.7} />
                  </span>
                </span>
                <h3>{project.title || "Untitled project"}</h3>
                <p>{description}</p>
                {projectLink ? (
                  <a
                    href={projectLink}
                    target="_blank"
                    rel="noreferrer"
                    className="project-view-link"
                  >
                    View Project <ArrowUpRight size={13} aria-hidden="true" />
                  </a>
                ) : (
                  <span className="project-link-unavailable">Link unavailable</span>
                )}
              </article>
            );
          })}
        </div>
      ) : (
        <p className="project-empty-state">No projects are available yet.</p>
      )}
    </motion.article>
  );
}

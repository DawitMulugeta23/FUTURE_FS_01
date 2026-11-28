import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { projectsAPI } from "../services/api";

import ecommerceImage from "../assets/ecommerce.png";
import hrmsImage from "../assets/hrms.jpg";
import examImage from "../assets/images.jpg";
import videoPostImage from "../assets/images.png";
import nightBreachImage from "../assets/night.png";

const getLocalProjectImage = (title = "") => {
  const name = title.toLowerCase();

  if (name.includes("nightbreach") || name.includes("night breach")) {
    return nightBreachImage;
  }

  if (name.includes("ecommerce") || name.includes("e-commerce")) {
    return ecommerceImage;
  }

  if (
    name.includes("tkinter") ||
    name.includes("hrms") ||
    name.includes("human resource")
  ) {
    return hrmsImage;
  }

  if (name.includes("exam")) {
    return examImage;
  }

  if (name.includes("video post") || name.includes("video-post")) {
    return videoPostImage;
  }

  return null;
};

const nightBreachProject = {
  _id: "nightbreach-featured",
  title: "NightBreach",
  tech: "Python, FastAPI, React, PostgreSQL, Docker",
  link: "https://github.com/DawitMulugeta23/NightBreach",
  image: "",
  desc: "A hands-on cybersecurity learning platform designed to help learners develop practical security skills through structured learning paths, interactive labs, and realistic training environments.",
};

const Projects = () => {
  const isDark = useSelector((state) => state.nav.darkMode);

  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [failedImages, setFailedImages] = useState({});
  const displayedProjects = [
    nightBreachProject,
    ...projects.filter(
      (project) =>
        !project.title?.toLowerCase().includes("nightbreach") &&
        !project.title?.toLowerCase().includes("night breach")
    ),
  ];

  useEffect(() => {
    let active = true;

    const fetchProjects = async () => {
      try {
        const response = await projectsAPI.getAll();

        if (active) {
          setProjects(Array.isArray(response.data) ? response.data : []);
        }
      } catch (err) {
        console.error("Error fetching projects:", err);
        if (active) setError(true);
      } finally {
        if (active) setLoading(false);
      }
    };

    fetchProjects();

    return () => {
      active = false;
    };
  }, []);

  const theme = isDark
    ? {
        section: "bg-[#080d1a] text-white",
        muted: "text-slate-400",
        card: "bg-[#101a2d] border-white/[0.07] hover:border-blue-400/40",
        image: "bg-[#17243b]",
        tag: "bg-blue-500/10 text-blue-300 border-blue-400/10",
        button:
          "bg-blue-500/10 text-blue-300 border-blue-400/20 hover:bg-blue-600 hover:text-white",
      }
    : {
        section: "bg-[#f6f8fc] text-slate-900",
        muted: "text-slate-500",
        card: "bg-white border-slate-200 hover:border-blue-300",
        image: "bg-slate-100",
        tag: "bg-blue-50 text-blue-700 border-blue-100",
        button:
          "bg-slate-900 text-white border-slate-900 hover:bg-blue-600 hover:border-blue-600",
      };

  if (loading) {
    return (
      <section
        id="projects"
        className={`min-h-[400px] px-6 py-24 ${theme.section}`}
      >
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-center">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-blue-500/20 border-t-blue-500" />
          <p className={`mt-5 text-sm ${theme.muted}`}>
            Loading selected projects...
          </p>
        </div>
      </section>
    );
  }

  return (
    <section
      id="projects"
      className={`relative overflow-hidden px-6 py-24 transition-colors duration-500 sm:py-28 ${theme.section}`}
    >
      <div className="pointer-events-none absolute -left-40 top-40 h-80 w-80 rounded-full bg-blue-500/[0.06] blur-[100px]" />
      <div className="pointer-events-none absolute -right-40 bottom-20 h-80 w-80 rounded-full bg-violet-500/[0.06] blur-[100px]" />

      <div className="relative mx-auto max-w-7xl">
        <div className="mb-14 max-w-2xl">
          <div className="mb-5 flex items-center gap-3">
            <span className="h-px w-10 bg-blue-500" />
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-blue-500">
              Portfolio / Selected Work
            </span>
          </div>

          <h2 className="text-4xl font-black tracking-tight sm:text-5xl lg:text-6xl">
            Projects I've
            <span className="text-blue-500"> Built.</span>
          </h2>

          <p className={`mt-6 max-w-xl text-base leading-8 ${theme.muted}`}>
            A collection of practical applications and engineering projects
            focused on solving real problems through software development,
            backend systems, and modern web technologies.
          </p>

          <div className="mt-8 flex flex-wrap gap-8">
            <div>
              <p className="text-2xl font-black">{displayedProjects.length}</p>
              <p className={`mt-1 text-xs ${theme.muted}`}>
                Featured projects
              </p>
            </div>

            <div>
              <p className="text-2xl font-black">Full Stack</p>
              <p className={`mt-1 text-xs ${theme.muted}`}>
                Development focus
              </p>
            </div>
          </div>
        </div>

        {error && displayedProjects.length === 0 && (
          <div className="rounded-2xl border border-red-500/20 bg-red-500/5 p-8 text-center">
            <p className="font-semibold text-red-500">
              Unable to load projects.
            </p>
            <p className={`mt-2 text-sm ${theme.muted}`}>
              Please check your backend connection and try again.
            </p>
          </div>
        )}

        {!error && displayedProjects.length === 0 && (
          <div className={`rounded-2xl border p-12 text-center ${theme.card}`}>
            <p className="text-lg font-bold">No projects yet</p>
            <p className={`mt-2 text-sm ${theme.muted}`}>
              New projects will appear here soon.
            </p>
          </div>
        )}

        {displayedProjects.length > 0 && (
          <div className="grid gap-7 md:grid-cols-2">
            {displayedProjects.map((project, index) => {
              const technologies = (project.tech || "")
                .split(",")
                .map((technology) => technology.trim())
                .filter(Boolean);

              const localImage = getLocalProjectImage(project.title);
              const imageStatus = failedImages[project._id] || {};

              const databaseImage =
                project.image && project.image !== "#" ? project.image : null;

              const imageSrc =
                localImage && !imageStatus.local
                  ? localImage
                  : !imageStatus.database
                    ? databaseImage
                    : null;

              const handleImageError = () => {
                if (localImage && !imageStatus.local) {
                  setFailedImages((previous) => ({
                    ...previous,
                    [project._id]: {
                      ...previous[project._id],
                      local: true,
                    },
                  }));
                } else {
                  setFailedImages((previous) => ({
                    ...previous,
                    [project._id]: {
                      ...previous[project._id],
                      database: true,
                    },
                  }));
                }
              };

              return (
                <article
                  key={project._id}
                  className={`group flex min-w-0 flex-col overflow-hidden rounded-3xl border transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl ${
                    isDark
                      ? "shadow-black/10 hover:shadow-blue-950/20"
                      : "shadow-slate-200/60 hover:shadow-blue-100"
                  } ${theme.card}`}
                >
                  <div
                    className={`relative aspect-[16/9] overflow-hidden ${theme.image}`}
                  >
                    {imageSrc ? (
                      <img
                        src={imageSrc}
                        alt={`${project.title} project preview`}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                        onError={handleImageError}
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center">
                        <div className="text-center">
                          <div className="mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-500/10 text-2xl font-black text-blue-500">
                            {project.title?.charAt(0)?.toUpperCase() || "P"}
                          </div>
                          <p className={`text-sm font-semibold ${theme.muted}`}>
                            {project.title}
                          </p>
                        </div>
                      </div>
                    )}

                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-70" />

                    <div className="absolute left-5 top-5">
                      <span className="rounded-lg border border-white/20 bg-black/30 px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest text-white backdrop-blur-md">
                        Project {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col p-6 sm:p-7">
                    <div className="mb-5 flex flex-wrap gap-2">
                      {technologies.map((technology) => (
                        <span
                          key={technology}
                          className={`rounded-md border px-2.5 py-1 text-[10px] font-bold tracking-wide ${theme.tag}`}
                        >
                          {technology}
                        </span>
                      ))}
                    </div>

                    <h3 className="text-xl font-bold tracking-tight transition-colors group-hover:text-blue-500 sm:text-2xl">
                      {project.title}
                    </h3>

                    <p className={`mt-3 flex-1 text-sm leading-7 ${theme.muted}`}>
                      {project.desc}
                    </p>

                    <div className="mt-7 flex items-center justify-between border-t border-current/10 pt-5">
                      <span className={`text-xs font-medium ${theme.muted}`}>
                        Source code
                      </span>

                      {project.link && project.link !== "#" ? (
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`View ${project.title} source code on GitHub`}
                          className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-bold transition-all duration-200 ${theme.button}`}
                        >
                          View on GitHub
                          <span aria-hidden="true">↗</span>
                        </a>
                      ) : (
                        <span className={`text-xs ${theme.muted}`}>
                          Link unavailable
                        </span>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        <div
          className={`mt-14 flex flex-col items-start justify-between gap-4 border-t pt-7 sm:flex-row sm:items-center ${
            isDark ? "border-white/10" : "border-slate-200"
          }`}
        >
          <p className={`text-sm ${theme.muted}`}>
            Always learning. Always building. Always improving.
          </p>

          <a
            href="https://github.com/DawitMulugeta23"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-bold text-blue-500 transition-colors hover:text-blue-400"
          >
            Explore my GitHub profile ↗
          </a>
        </div>
      </div>
    </section>
  );
};

export default Projects;

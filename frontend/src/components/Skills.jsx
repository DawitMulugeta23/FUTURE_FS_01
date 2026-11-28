import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { certificatesAPI, skillsAPI } from "../services/api";
import funprogImage from "../assets/funprog.png";
import aiCertificateImage from "../assets/aicetify.png";
import cybersecurityIcon from "../assets/nightbreach_gui_assets/skills/cybersecurity_icon.png";
import dockerIcon from "../assets/nightbreach_gui_assets/skills/docker_icon.png";
import javaIcon from "../assets/nightbreach_gui_assets/skills/java_icon.png";
import javascriptIcon from "../assets/nightbreach_gui_assets/skills/javascript_icon.png";
import linuxIcon from "../assets/nightbreach_gui_assets/skills/linux_icon.png";
import networkingIcon from "../assets/nightbreach_gui_assets/skills/networking_icon.png";
import pythonIcon from "../assets/nightbreach_gui_assets/skills/python_icon.png";
import reactIcon from "../assets/nightbreach_gui_assets/skills/react_icon.png";

const categoryIcons = {
  frontend: "◈",
  backend: "⚙",
  database: "▤",
  devops: "⌘",
  tools: "⌘",
  other: "◇",
};


const getSkillIcon = (name = "") => {
  const value = name.toLowerCase().replace(/[^a-z0-9]/g, "");

  const icons = [
    { names: ["javascript", "js"], image: javascriptIcon },
    { names: ["react", "reactjs"], image: reactIcon },
    { names: ["python", "python3"], image: pythonIcon },
    { names: ["java"], image: javaIcon },
    { names: ["linux", "ubuntu", "kali"], image: linuxIcon },
    { names: ["docker", "containers"], image: dockerIcon },
    { names: ["networking", "network", "computernetworks"], image: networkingIcon },
    { names: ["cybersecurity", "informationsecurity", "security"], image: cybersecurityIcon },
  ];

  const match = icons.find((item) => item.names.includes(value));
  return match?.image || null;
};

const getLocalCertificateImage = (title = "") => {
  const normalized = title.toLowerCase();

  if (
    normalized.includes("fundamental programming") ||
    normalized.includes("programming fundamentals")
  ) {
    return funprogImage;
  }

  if (
    normalized.includes("artificial intelligence") ||
    normalized.includes("ai certificate") ||
    normalized.includes("ai fundamentals")
  ) {
    return aiCertificateImage;
  }

  return null;
};

const getLevelStyle = (level, isDark) => {
  const normalized = level?.toLowerCase();

  const styles = {
    beginner: isDark
      ? "bg-amber-400/10 text-amber-300"
      : "bg-amber-50 text-amber-700",
    intermediate: isDark
      ? "bg-blue-400/10 text-blue-300"
      : "bg-blue-50 text-blue-700",
    advanced: isDark
      ? "bg-emerald-400/10 text-emerald-300"
      : "bg-emerald-50 text-emerald-700",
    expert: isDark
      ? "bg-purple-400/10 text-purple-300"
      : "bg-purple-50 text-purple-700",
  };

  return styles[normalized] || (
    isDark
      ? "bg-slate-700 text-slate-300"
      : "bg-slate-100 text-slate-600"
  );
};

const Skills = () => {
  const isDark = useSelector((state) => state.nav.darkMode);

  const [skills, setSkills] = useState([]);
  const [certificates, setCertificates] = useState([]);
  const [skillsLoading, setSkillsLoading] = useState(true);
  const [certificatesLoading, setCertificatesLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    const fetchData = async () => {
      const [skillsResult, certificatesResult] = await Promise.allSettled([
        skillsAPI.getAll(),
        certificatesAPI.getAll(),
      ]);

      if (!isMounted) return;

      if (skillsResult.status === "fulfilled") {
        setSkills(
          Array.isArray(skillsResult.value.data)
            ? skillsResult.value.data
            : []
        );
      } else {
        console.error("Unable to load skills:", skillsResult.reason);
      }

      if (certificatesResult.status === "fulfilled") {
        setCertificates(
          Array.isArray(certificatesResult.value.data)
            ? certificatesResult.value.data
            : []
        );
      } else {
        console.error(
          "Unable to load certificates:",
          certificatesResult.reason
        );
      }

      setSkillsLoading(false);
      setCertificatesLoading(false);
    };

    fetchData();

    return () => {
      isMounted = false;
    };
  }, []);

  const groupedSkills = skills.reduce((groups, skill) => {
    const category = skill.category || "Other";

    if (!groups[category]) {
      groups[category] = [];
    }

    groups[category].push(skill);
    return groups;
  }, {});

  const surfaceClass = isDark
    ? "border-slate-800 bg-[#101a2d]"
    : "border-slate-200 bg-white";

  return (
    <section
      id="skills"
      className={`scroll-mt-20 px-6 py-24 transition-colors duration-300 ${
        isDark ? "bg-[#0b1220] text-white" : "bg-slate-50 text-slate-900"
      }`}
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-14 text-center">
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.25em] text-blue-500">
            My technical toolkit
          </p>
          <h2 className="text-4xl font-black tracking-tight sm:text-5xl">
            Skills & <span className="text-blue-500">Technologies</span>
          </h2>
          <p
            className={`mx-auto mt-5 max-w-2xl leading-7 ${
              isDark ? "text-slate-400" : "text-slate-600"
            }`}
          >
            Technologies and tools I’m learning and using to build web
            applications and develop my software engineering skills.
          </p>
        </div>

        {skillsLoading ? (
          <div className="py-12 text-center">
            <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-blue-500 border-t-transparent" />
            <p className="mt-4 text-sm text-slate-500">Loading skills...</p>
          </div>
        ) : Object.keys(groupedSkills).length > 0 ? (
          <div className="space-y-12">
            {Object.entries(groupedSkills).map(([category, categorySkills]) => (
              <div key={category}>
                <div className="mb-5 flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600/10 text-xl font-bold text-blue-500">
                    {categoryIcons[category.toLowerCase()] || "◇"}
                  </span>
                  <div>
                    <h3 className="text-xl font-bold">{category}</h3>
                    <p
                      className={`text-xs ${
                        isDark ? "text-slate-500" : "text-slate-500"
                      }`}
                    >
                      {categorySkills.length}{" "}
                      {categorySkills.length === 1 ? "technology" : "technologies"}
                    </p>
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {categorySkills.map((skill) => (
                    <article
                      key={skill._id || `${category}-${skill.name}`}
                      className={`group rounded-2xl border p-5 transition duration-300 hover:-translate-y-1 hover:border-blue-500/50 ${
                        surfaceClass
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <h4 className="font-bold">{skill.name}</h4>
                          <p
                            className={`mt-2 text-xs ${
                              isDark ? "text-slate-500" : "text-slate-500"
                            }`}
                          >
                            {category}
                          </p>
                        </div>

                        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-blue-500/15 bg-blue-500/[0.07] transition duration-300 group-hover:scale-110 group-hover:border-blue-500/40">
                          {getSkillIcon(skill.name) ? (
                            <img
                              src={getSkillIcon(skill.name)}
                              alt={`${skill.name} icon`}
                              className="h-8 w-8 object-contain"
                              loading="lazy"
                            />
                          ) : (
                            <span className="text-xl text-blue-500">
                              {categoryIcons[category.toLowerCase()] || "◇"}
                            </span>
                          )}
                        </span>
                      </div>

                      {skill.level && (
                        <div className="mt-5">
                          <span
                            className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold capitalize ${getLevelStyle(
                              skill.level,
                              isDark
                            )}`}
                          >
                            {skill.level}
                          </span>
                        </div>
                      )}
                    </article>
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p
            className={`rounded-2xl border p-8 text-center ${
              surfaceClass
            } ${isDark ? "text-slate-400" : "text-slate-600"}`}
          >
            No skills are available yet.
          </p>
        )}

        <div className="mt-24">
          <div className="mb-8 text-center">
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.25em] text-blue-500">
              Learning milestones
            </p>
            <h3 className="text-3xl font-black sm:text-4xl">
              Certificates & <span className="text-blue-500">Achievements</span>
            </h3>
          </div>

          {certificatesLoading ? (
            <p className="py-10 text-center text-sm text-slate-500">
              Loading certificates...
            </p>
          ) : certificates.length > 0 ? (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {certificates.map((cert) => {
                const localImage = getLocalCertificateImage(cert.title);
                const imageSrc = localImage || (
                  cert.img && cert.img !== "#" ? cert.img : null
                );

                return (
                <article
                  key={cert._id || cert.title}
                  className={`overflow-hidden rounded-2xl border transition duration-300 hover:-translate-y-1 hover:border-blue-500/50 ${
                    surfaceClass
                  }`}
                >
                  <div className="flex aspect-[16/10] items-center justify-center overflow-hidden bg-gradient-to-br from-blue-600/10 to-purple-600/10 p-5">
                    {imageSrc ? (
                      <img
                        src={imageSrc}
                        alt={cert.title || "Certificate"}
                        loading="lazy"
                        className="h-full w-full object-contain"
                        onError={(event) => {
                          event.currentTarget.style.display = "none";
                        }}
                      />
                    ) : (
                      <div className="text-center">
                        <span className="text-4xl text-blue-500">✧</span>
                        <p className="mt-2 text-sm font-semibold">
                          Certificate
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="p-5">
                    <h4 className="font-bold leading-6">
                      {cert.title || "Untitled certificate"}
                    </h4>

                    {cert.provider && (
                      <p className="mt-2 text-sm font-medium text-blue-500">
                        {cert.provider}
                      </p>
                    )}

                    {cert.link && cert.link !== "#" && (
                      <a
                        href={cert.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-blue-500 transition hover:text-blue-400"
                      >
                        View certificate <span aria-hidden="true">↗</span>
                      </a>
                    )}
                  </div>
                </article>
                );
              })}
            </div>
          ) : (
            <p
              className={`rounded-2xl border p-8 text-center ${
                surfaceClass
              } ${isDark ? "text-slate-400" : "text-slate-600"}`}
            >
              No certificates are available yet.
            </p>
          )}
        </div>
      </div>
    </section>
  );
};

export default Skills;

import { useSelector } from "react-redux";

const activities = [
  {
    number: "01",
    label: "PROJECT DEVELOPMENT",
    title: "NightBreach",
    description:
      "Developing a cybersecurity learning platform focused on structured learning paths, practical challenges, and realistic training environments.",
    technologies: ["Python", "FastAPI", "React", "PostgreSQL", "Docker"],
    accent: "from-blue-500 to-cyan-400",
  },
  {
    number: "02",
    label: "PORTFOLIO ENGINEERING",
    title: "Personal Developer Portfolio",
    description:
      "Building a responsive portfolio with a React frontend and Express backend, including project management, skills, certificates, and contact functionality.",
    technologies: ["React", "Redux", "Express.js", "Tailwind CSS"],
    accent: "from-violet-500 to-fuchsia-400",
  },
  {
    number: "03",
    label: "CONTINUOUS LEARNING",
    title: "Backend & Full-Stack Engineering",
    description:
      "Strengthening practical skills in API development, database integration, application architecture, and building maintainable software.",
    technologies: ["REST APIs", "Node.js", "Databases", "System Design"],
    accent: "from-emerald-500 to-teal-400",
  },
];

const Activity = () => {
  const isDark = useSelector((state) => state.nav.darkMode);

  const panel = isDark
    ? "border-white/[0.08] bg-[#101a2d]"
    : "border-slate-200 bg-white";

  const muted = isDark ? "text-slate-400" : "text-slate-600";

  return (
    <section
      id="activity"
      className={`px-6 py-24 transition-colors duration-300 sm:px-8 lg:px-10 ${
        isDark ? "bg-[#0b1220] text-white" : "bg-white text-slate-900"
      }`}
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-14 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div className="max-w-3xl">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-blue-500">
              Current activity
            </p>
            <h2 className="text-4xl font-black tracking-tight sm:text-5xl">
              What I'm{" "}
              <span className="bg-gradient-to-r from-blue-500 to-violet-500 bg-clip-text text-transparent">
                working on.
              </span>
            </h2>
            <p className={`mt-5 max-w-2xl text-base leading-8 sm:text-lg ${muted}`}>
              A look at the projects and technical areas shaping my development
              journey.
            </p>
          </div>

          <span className={`inline-flex w-fit items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold ${
            isDark
              ? "border-emerald-400/20 bg-emerald-400/10 text-emerald-400"
              : "border-emerald-200 bg-emerald-50 text-emerald-700"
          }`}>
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
            Learning by building
          </span>
        </div>

        <div className="space-y-5">
          {activities.map((item) => (
            <article
              key={item.number}
              className={`group relative overflow-hidden rounded-3xl border p-6 transition-all duration-300 hover:border-blue-500/30 sm:p-8 ${panel}`}
            >
              <div className="flex flex-col gap-6 md:flex-row md:items-start">
                <div className="flex shrink-0 items-center gap-4 md:w-44 md:flex-col md:items-start">
                  <span className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${item.accent} text-sm font-black text-white shadow-lg`}>
                    {item.number}
                  </span>
                  <span className={`text-[10px] font-bold tracking-[0.16em] ${muted}`}>
                    {item.label}
                  </span>
                </div>

                <div className="min-w-0 flex-1">
                  <h3 className="text-xl font-bold tracking-tight sm:text-2xl">
                    {item.title}
                  </h3>
                  <p className={`mt-3 max-w-3xl text-sm leading-7 sm:text-base ${muted}`}>
                    {item.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {item.technologies.map((technology) => (
                      <span
                        key={technology}
                        className={`rounded-lg border px-3 py-1.5 text-xs font-medium ${
                          isDark
                            ? "border-white/[0.08] bg-white/[0.03] text-slate-300"
                            : "border-slate-200 bg-slate-50 text-slate-600"
                        }`}
                      >
                        {technology}
                      </span>
                    ))}
                  </div>
                </div>

                <span className="hidden text-2xl font-light text-slate-500/50 transition-transform duration-300 group-hover:translate-x-1 md:block">
                  ↗
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Activity;

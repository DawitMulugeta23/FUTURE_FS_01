import { useSelector } from "react-redux";

const experiences = [
  {
    number: "01",
    category: "EDUCATION",
    title: "Computer Science",
    organization: "Debre Berhan University",
    description:
      "Developing a foundation in computing, software development, and problem-solving while studying Computer Science.",
    details: ["Computer Science", "Software Development", "Problem Solving"],
  },
  {
    number: "02",
    category: "INDEPENDENT DEVELOPMENT",
    title: "Full-Stack Developer",
    organization: "Independent Project Work",
    description:
      "Designing and developing practical web applications, connecting responsive interfaces with backend services, APIs, and databases.",
    details: ["React", "Node.js & Express", "API Development", "Database Integration"],
  },
  {
    number: "03",
    category: "TECHNICAL FOCUS",
    title: "Backend Engineering",
    organization: "Continuous Learning & Practice",
    description:
      "Exploring backend architecture, application structure, data management, and the engineering practices needed to build maintainable systems.",
    details: ["Backend Architecture", "REST APIs", "Database Design", "System Design"],
  },
];

const Experience = () => {
  const isDark = useSelector((state) => state.nav.darkMode);

  const card = isDark
    ? "border-white/[0.08] bg-[#101a2d] hover:border-blue-400/30"
    : "border-slate-200 bg-white hover:border-blue-300";

  const muted = isDark ? "text-slate-400" : "text-slate-600";

  return (
    <section
      id="experience"
      className={`px-6 py-24 transition-colors duration-300 sm:px-8 lg:px-10 ${
        isDark ? "bg-[#080d1a] text-white" : "bg-[#f5f8ff] text-slate-900"
      }`}
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-14 max-w-3xl">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-blue-500">
            Education & development
          </p>
          <h2 className="text-4xl font-black tracking-tight sm:text-5xl">
            My journey in{" "}
            <span className="bg-gradient-to-r from-blue-500 to-violet-500 bg-clip-text text-transparent">
              technology.
            </span>
          </h2>
          <p className={`mt-5 max-w-2xl text-base leading-8 sm:text-lg ${muted}`}>
            My experience combines academic study, independent software
            development, and continuous technical learning.
          </p>
        </div>

        <div className="grid gap-5 lg:grid-cols-3">
          {experiences.map((item) => (
            <article
              key={item.number}
              className={`group relative overflow-hidden rounded-3xl border p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-950/10 ${card}`}
            >
              <div className="mb-8 flex items-center justify-between">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-500/10 text-sm font-black text-blue-500">
                  {item.number}
                </span>
                <span className={`text-[10px] font-bold tracking-[0.16em] ${muted}`}>
                  {item.category}
                </span>
              </div>

              <h3 className="text-xl font-bold tracking-tight">{item.title}</h3>
              <p className="mt-2 text-sm font-semibold text-blue-500">
                {item.organization}
              </p>
              <p className={`mt-5 text-sm leading-7 ${muted}`}>
                {item.description}
              </p>

              <div className="mt-7 flex flex-wrap gap-2">
                {item.details.map((detail) => (
                  <span
                    key={detail}
                    className={`rounded-lg border px-3 py-1.5 text-[11px] font-medium ${
                      isDark
                        ? "border-white/[0.08] bg-white/[0.03] text-slate-300"
                        : "border-slate-200 bg-slate-50 text-slate-600"
                    }`}
                  >
                    {detail}
                  </span>
                ))}
              </div>

              <div className="absolute bottom-0 left-0 h-0.5 w-0 bg-gradient-to-r from-blue-500 to-violet-500 transition-all duration-500 group-hover:w-full" />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;

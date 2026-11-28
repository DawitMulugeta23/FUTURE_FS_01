import { useSelector } from "react-redux";
import aboutIllustration from "../assets/nightbreach_gui_assets/illustrations/about_cybersecurity_laptop.png";

const journey = [
  {
    number: "01",
    period: "FOUNDATION",
    title: "Computer Science",
    description:
      "Building a strong foundation in computing, software development, algorithms, and problem-solving at Debre Berhan University.",
  },
  {
    number: "02",
    period: "APPLICATION",
    title: "Full-Stack Development",
    description:
      "Creating practical web applications using React, JavaScript, Node.js, Express, and database technologies.",
  },
  {
    number: "03",
    period: "SPECIALIZATION",
    title: "Backend Engineering",
    description:
      "Developing reliable APIs, database-driven applications, and exploring software architecture with Express.js and C#.",
  },
];

const focusAreas = [
  {
    number: "01",
    title: "Frontend",
    description: "React, JavaScript, HTML, CSS",
    icon: "◈",
  },
  {
    number: "02",
    title: "Backend",
    description: "Node.js, Express.js, C#",
    icon: "⌘",
  },
  {
    number: "03",
    title: "Databases",
    description: "MongoDB, SQL fundamentals",
    icon: "▤",
  },
  {
    number: "04",
    title: "Tools & Systems",
    description: "Git, GitHub, Linux",
    icon: "⌁",
  },
];

const About = () => {
  const isDark = useSelector((state) => state.nav.darkMode);

  const surface = isDark
    ? "border-white/[0.08] bg-[#101827]"
    : "border-slate-200 bg-white";

  const muted = isDark ? "text-slate-400" : "text-slate-600";
  const subtle = isDark ? "text-slate-500" : "text-slate-500";

  return (
    <section
      id="about"
      className={`relative overflow-hidden px-5 py-24 transition-colors duration-300 sm:px-8 sm:py-28 lg:px-12 ${
        isDark ? "bg-[#0b1220] text-white" : "bg-[#f5f7fc] text-slate-950"
      }`}
    >
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-blue-600/[0.07] blur-[130px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-violet-600/[0.07] blur-[130px]" />

      <div className="relative mx-auto max-w-[1350px]">
        {/* Section heading */}
        <div className="mb-14 max-w-3xl">
          <div className="mb-5 flex items-center gap-3">
            <span className="h-px w-10 bg-blue-500" />
            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-blue-500">
              02 / About me
            </span>
          </div>

          <h2 className="text-4xl font-black leading-tight tracking-[-0.055em] sm:text-5xl lg:text-7xl">
            Beyond the
            <span className="block bg-gradient-to-r from-blue-500 to-violet-500 bg-clip-text text-transparent">
              code.
            </span>
          </h2>

          <p className={`mt-6 max-w-2xl text-base leading-8 sm:text-lg ${muted}`}>
            My background, development journey, and the technical areas
            shaping the way I build software.
          </p>
        </div>

        {/* Biography and journey */}
        <div className="grid gap-7 lg:grid-cols-[0.85fr_1.15fr]">
          <article className={`relative overflow-hidden rounded-[1.75rem] border p-7 sm:p-9 ${surface}`}>
            <img
              src={aboutIllustration}
              alt="Cybersecurity laptop illustration"
              className="pointer-events-none absolute bottom-0 right-0 z-0 w-40 opacity-20 sm:w-52"
            />
            <div className="absolute -right-16 -top-16 h-52 w-52 rounded-full border border-blue-500/10" />
            <div className="absolute -right-8 -top-8 h-36 w-36 rounded-full border border-violet-500/10" />

            <div className="relative z-10">
              <span className="inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/10 px-3 py-2 text-[10px] font-bold uppercase tracking-[0.18em] text-blue-400">
                <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />
                Introduction
              </span>

              <h3 className="mt-8 text-2xl font-black leading-tight sm:text-3xl">
                Hello, I'm Dawit
                <span className="text-blue-500">.</span>
              </h3>

              <p className={`mt-6 text-sm leading-8 sm:text-base ${muted}`}>
                I'm a Computer Science student at Debre Berhan University
                with a strong interest in full-stack development and backend
                engineering.
              </p>

              <p className={`mt-4 text-sm leading-8 sm:text-base ${muted}`}>
                I enjoy understanding how applications work behind the
                scenes, designing useful features, solving technical
                problems, and turning ideas into practical software.
              </p>

              <p className={`mt-4 text-sm leading-8 sm:text-base ${muted}`}>
                My goal is to grow as a software developer by building
                maintainable applications, strengthening my engineering
                fundamentals, and continuously learning new technologies.
              </p>

              <div className={`mt-9 border-t pt-7 ${isDark ? "border-white/10" : "border-slate-200"}`}>
                <p className={`text-[10px] font-bold uppercase tracking-[0.22em] ${subtle}`}>
                  Current direction
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {["Full-Stack Development", "Backend Engineering", "Software Architecture"].map((item) => (
                    <span
                      key={item}
                      className={`rounded-lg border px-3 py-2 text-[10px] font-semibold ${
                        isDark
                          ? "border-white/10 bg-white/[0.04] text-slate-300"
                          : "border-slate-200 bg-slate-50 text-slate-700"
                      }`}
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </article>

          {/* Development journey */}
          <article className={`rounded-[1.75rem] border p-7 sm:p-9 ${surface}`}>
            <div className="mb-9 flex items-center justify-between gap-4">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-blue-500">
                  My journey
                </p>
                <h3 className="mt-2 text-2xl font-black sm:text-3xl">
                  Development path
                </h3>
              </div>
              <span className={`hidden rounded-xl border px-3 py-2 text-[10px] font-bold uppercase tracking-wider sm:block ${
                isDark ? "border-white/10 text-slate-400" : "border-slate-200 text-slate-500"
              }`}>
                03 stages
              </span>
            </div>

            <div className="space-y-8">
              {journey.map((item, index) => (
                <div key={item.number} className="relative flex gap-5">
                  <div className="flex shrink-0 flex-col items-center">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-blue-500/20 bg-blue-500/10 text-sm font-black text-blue-400">
                      {item.number}
                    </span>
                    {index !== journey.length - 1 && (
                      <span className={`mt-3 h-full min-h-12 w-px ${
                        isDark ? "bg-white/10" : "bg-slate-200"
                      }`} />
                    )}
                  </div>

                  <div className="pb-2">
                    <p className="text-[9px] font-bold tracking-[0.2em] text-blue-500">
                      {item.period}
                    </p>
                    <h4 className="mt-2 text-lg font-bold sm:text-xl">
                      {item.title}
                    </h4>
                    <p className={`mt-2 text-sm leading-7 ${muted}`}>
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </article>
        </div>

        {/* Technical focus */}
        <div className="mt-16">
          <div className="mb-7 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-blue-500">
                Technical interests
              </p>
              <h3 className="mt-2 text-2xl font-black sm:text-3xl">
                Areas I work with.
              </h3>
            </div>
            <p className={`max-w-md text-sm leading-6 ${muted}`}>
              The technologies and tools I use while learning and building
              practical software projects.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {focusAreas.map((item) => (
              <article
                key={item.number}
                className={`group rounded-2xl border p-6 transition duration-300 hover:-translate-y-1 hover:border-blue-500/40 ${surface}`}
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500/15 to-violet-500/15 text-xl text-blue-400">
                    {item.icon}
                  </span>
                  <span className={`text-[10px] font-bold tracking-widest ${subtle}`}>
                    {item.number}
                  </span>
                </div>

                <h4 className="mt-6 text-lg font-bold transition-colors group-hover:text-blue-500">
                  {item.title}
                </h4>
                <p className={`mt-2 text-sm leading-6 ${muted}`}>
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>

        {/* Section actions */}
        <div className={`mt-12 flex flex-wrap gap-3 border-t pt-8 ${
          isDark ? "border-white/10" : "border-slate-200"
        }`}>
          <a
            href="#skills"
            className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-blue-500"
          >
            Explore my skills <span>↗</span>
          </a>
          <a
            href="#contact"
            className={`inline-flex items-center gap-2 rounded-xl border px-6 py-3.5 text-sm font-bold transition hover:-translate-y-0.5 ${
              isDark
                ? "border-white/10 bg-white/[0.03] text-slate-200 hover:border-blue-500/50 hover:text-blue-400"
                : "border-slate-200 bg-white text-slate-800 hover:border-blue-400 hover:text-blue-700"
            }`}
          >
            Get in touch <span>↗</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default About;

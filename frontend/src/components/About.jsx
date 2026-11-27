import { useSelector } from "react-redux";

const journey = [
  {
    number: "01",
    title: "Computer Science",
    description: "Building a strong foundation in computing and problem-solving.",
  },
  {
    number: "02",
    title: "Full-Stack Development",
    description: "Creating web applications with React, Node.js, Express, and databases.",
  },
  {
    number: "03",
    title: "Backend Engineering",
    description: "Developing reliable APIs and exploring application architecture with Express.js and C#.",
  },
];

const About = () => {
  const isDark = useSelector((state) => state.nav.darkMode);

  return (
    <section
      id="about"
      className={`scroll-mt-20 px-6 py-24 transition-colors duration-300 ${
        isDark ? "bg-[#0b1220] text-white" : "bg-white text-slate-900"
      }`}
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-14 max-w-2xl">
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.25em] text-blue-500">
            A little about me
          </p>
          <h2 className="text-4xl font-black tracking-tight sm:text-5xl">
            Building my path in{" "}
            <span className="text-blue-500">technology.</span>
          </h2>
          <p
            className={`mt-5 text-lg leading-8 ${
              isDark ? "text-slate-400" : "text-slate-600"
            }`}
          >
            I’m a Computer Science student at Debre Berhan University with a
            strong interest in full-stack development and backend engineering.
            I enjoy understanding how applications work behind the scenes,
            building useful features, and improving my problem-solving skills
            through practical projects.
          </p>
        </div>

        <div className="grid gap-12 md:grid-cols-[0.9fr_1.1fr] md:items-start">
          <div
            className={`rounded-3xl border p-7 sm:p-9 ${
              isDark
                ? "border-slate-800 bg-[#101a2d]"
                : "border-slate-200 bg-slate-50"
            }`}
          >
            <p className="mb-7 text-xs font-bold uppercase tracking-[0.2em] text-blue-500">
              My development journey
            </p>

            <div className="space-y-8">
              {journey.map((item, index) => (
                <div key={item.number} className="flex gap-5">
                  <div className="flex flex-col items-center">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-600/10 text-sm font-black text-blue-500">
                      {item.number}
                    </span>
                    {index !== journey.length - 1 && (
                      <span
                        className={`mt-2 h-full min-h-8 w-px ${
                          isDark ? "bg-slate-700" : "bg-slate-200"
                        }`}
                      />
                    )}
                  </div>

                  <div className="pb-2">
                    <h3 className="text-lg font-bold">{item.title}</h3>
                    <p
                      className={`mt-2 text-sm leading-6 ${
                        isDark ? "text-slate-400" : "text-slate-600"
                      }`}
                    >
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-2">
            <h3 className="text-2xl font-bold sm:text-3xl">
              What I’m focused on
            </h3>

            <p
              className={`mt-5 leading-8 ${
                isDark ? "text-slate-400" : "text-slate-600"
              }`}
            >
              My goal is to become a capable full-stack developer with a
              particular interest in backend systems. I’m working on improving
              my ability to design APIs, work with databases, structure
              applications, and connect reliable backend services to
              responsive user interfaces.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {[
                ["Frontend", "React, JavaScript, HTML, CSS"],
                ["Backend", "Node.js, Express.js, C#"],
                ["Databases", "MongoDB, SQL fundamentals"],
                ["Tools", "Git, GitHub, Linux"],
              ].map(([title, description]) => (
                <div
                  key={title}
                  className={`rounded-2xl border p-5 ${
                    isDark
                      ? "border-slate-800 bg-slate-900/60"
                      : "border-slate-200 bg-white"
                  }`}
                >
                  <h4 className="font-bold text-blue-500">{title}</h4>
                  <p
                    className={`mt-2 text-sm leading-6 ${
                      isDark ? "text-slate-400" : "text-slate-600"
                    }`}
                  >
                    {description}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-9 flex flex-wrap gap-3">
              <a
                href="#skills"
                className="rounded-xl bg-blue-600 px-6 py-3 text-sm font-bold text-white transition hover:bg-blue-500"
              >
                Explore my skills
              </a>
              <a
                href="#contact"
                className={`rounded-xl border px-6 py-3 text-sm font-bold transition ${
                  isDark
                    ? "border-slate-700 hover:border-blue-500 hover:bg-slate-800"
                    : "border-slate-300 hover:border-blue-500 hover:bg-blue-50"
                }`}
              >
                Contact me
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

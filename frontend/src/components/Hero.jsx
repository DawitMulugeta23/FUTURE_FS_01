import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import profilePhoto from "../assets/download.png";
import { settingsAPI } from "../services/api";

const SOCIAL_LINKS = [
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/dawit-mulugeta-219a89364",
    external: true,
    icon: (
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6ZM2 9h4v12H2zM4 2a2 2 0 1 1 0 4 2 2 0 0 1 0-4Z" />
    ),
  },
  {
    name: "GitHub",
    url: "https://github.com/DawitMulugeta23",
    external: true,
    icon: (
      <path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 6v-3.9a3.4 3.4 0 0 0-1-2.6c3.3-.4 6.8-1.6 6.8-7.2a5.6 5.6 0 0 0-1.5-3.9 5.2 5.2 0 0 0-.1-3.9S18 0 15 2.3a13.4 13.4 0 0 0-7 0C5 0 3.8.5 3.8.5a5.2 5.2 0 0 0-.1 3.9 5.6 5.6 0 0 0-1.5 3.9c0 5.6 3.5 6.8 6.8 7.2a3.4 3.4 0 0 0-1 2.6V22" />
    ),
  },
  {
    name: "Email",
    url: "mailto:dawitmulugetas23@gmail.com",
    external: false,
    icon: (
      <>
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <path d="m22 7-10 6L2 7" />
      </>
    ),
  },
  {
    name: "Telegram",
    url: "https://t.me/Ye_23_C",
    external: true,
    icon: (
      <path d="m21.5 3.5-3.2 16.1c-.2 1.1-.9 1.4-1.8.9l-5-3.7-2.4 2.3c-.3.3-.5.5-1 .5l.4-5.1 9.3-8.4c.4-.4-.1-.6-.6-.2L6.7 17.1l-5-1.6c-1.1-.4-1.1-1.1.2-1.6L20.5 2.8c.9-.3 1.6.2 1 1.7Z" />
    ),
  },
];

const Hero = () => {
  const isDark = useSelector((state) => state.nav.darkMode);

  const [workStatus, setWorkStatus] = useState(true);
  const [cvUrl, setCvUrl] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    const fetchData = async () => {
      const results = await Promise.allSettled([
        settingsAPI.getWorkStatus(),
        settingsAPI.getCV(),
      ]);

      if (!isMounted) return;

      const [statusResult, cvResult] = results;

      if (statusResult.status === "fulfilled") {
        setWorkStatus(statusResult.value.data?.workStatus ?? true);
      } else {
        console.error("Could not load work status:", statusResult.reason);
      }

      if (cvResult.status === "fulfilled") {
        setCvUrl(cvResult.value.data?.cvUrl || "");
      } else {
        console.error("Could not load CV:", cvResult.reason);
      }

      setLoading(false);
    };

    fetchData();

    return () => {
      isMounted = false;
    };
  }, []);

  const scrollToSection = (sectionId) => {
    document.getElementById(sectionId)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const surface = isDark
    ? "bg-[#101a2d] border-white/[0.07]"
    : "bg-white border-slate-200";

  const heading = isDark ? "text-white" : "text-slate-950";
  const muted = isDark ? "text-slate-400" : "text-slate-600";

  return (
    <section
      id="home"
      className={`relative overflow-hidden px-5 pb-20 pt-32 transition-colors duration-300 sm:px-8 lg:px-10 ${
        isDark ? "bg-[#080d1a]" : "bg-[#f5f8ff]"
      }`}
    >
      {/* Background decoration */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-blue-600/10 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-violet-600/10 blur-[120px]"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">

        {/* Introduction */}
        <div className="animate-fade-up">
          <div className={`mb-7 inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold tracking-wide ${
            isDark
              ? "border-blue-400/20 bg-blue-400/10 text-blue-300"
              : "border-blue-200 bg-blue-50 text-blue-700"
          }`}>
            <span className="h-2 w-2 rounded-full bg-blue-500" />
            COMPUTER SCIENCE STUDENT · DEVELOPER
          </div>

          <p className={`mb-3 text-lg font-medium ${muted}`}>
            Hello, I'm
          </p>

          <h1 className={`max-w-3xl text-5xl font-black leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl ${heading}`}>
            Dawit
            <span className="block bg-gradient-to-r from-blue-500 via-indigo-500 to-violet-500 bg-clip-text text-transparent">
              Mulugeta.
            </span>
          </h1>

          <h2 className={`mt-6 text-xl font-semibold sm:text-2xl ${isDark ? "text-slate-200" : "text-slate-800"}`}>
            Full-Stack Developer
            <span className="text-blue-500"> · </span>
            Backend Focused
          </h2>

          <p className={`mt-6 max-w-xl text-base leading-8 sm:text-lg ${muted}`}>
            I'm a Computer Science student at Debre Berhan University,
            interested in building reliable, practical web applications.
            I enjoy working across the stack, with a particular focus on
            backend development, APIs, and application architecture.
          </p>

          {/* Technology focus */}
          <div className="mt-7 flex flex-wrap gap-2">
            {["JavaScript", "React", "Node.js", "Express.js", "MongoDB", "C#"].map(
              (technology) => (
                <span
                  key={technology}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-medium ${
                    isDark
                      ? "border-white/10 bg-white/[0.04] text-slate-300"
                      : "border-slate-200 bg-white text-slate-700"
                  }`}
                >
                  {technology}
                </span>
              )
            )}
          </div>

          {/* Work availability */}
          <div className="mt-7 min-h-7">
            {!loading && (
              <div className={`inline-flex items-center gap-2 text-sm font-medium ${
                workStatus
                  ? isDark ? "text-emerald-400" : "text-emerald-700"
                  : isDark ? "text-slate-400" : "text-slate-500"
              }`}>
                <span className={`h-2.5 w-2.5 rounded-full ${
                  workStatus ? "bg-emerald-500 animate-pulse" : "bg-slate-400"
                }`} />
                {workStatus ? "Open to opportunities" : "Currently unavailable"}
              </div>
            )}
          </div>

          {/* Main actions */}
          <div className="mt-8 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => scrollToSection("projects")}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition-all duration-200 hover:-translate-y-1 hover:bg-blue-700"
            >
              Explore My Work
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="h-4 w-4"
                aria-hidden="true"
              >
                <path d="M5 12h14m-6-6 6 6-6 6" />
              </svg>
            </button>

            <button
              type="button"
              onClick={() => scrollToSection("contact")}
              className={`rounded-xl border px-6 py-3.5 text-sm font-bold transition-all duration-200 hover:-translate-y-1 ${
                isDark
                  ? "border-white/15 bg-white/[0.04] text-white hover:bg-white/10"
                  : "border-slate-300 bg-white text-slate-800 hover:border-blue-300 hover:text-blue-700"
              }`}
            >
              Contact Me
            </button>

            {cvUrl && (
              <a
                href={cvUrl}
                download="Dawit_Mulugeta_CV"
                target="_blank"
                rel="noreferrer"
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-3.5 text-sm font-semibold transition-colors ${
                  isDark
                    ? "text-slate-300 hover:text-blue-400"
                    : "text-slate-600 hover:text-blue-700"
                }`}
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  className="h-5 w-5"
                  aria-hidden="true"
                >
                  <path d="M12 3v12m-5-5 5 5 5-5M5 17v4h14v-4" />
                </svg>
                Download CV
              </a>
            )}
          </div>

          {/* Social links */}
          <div className={`mt-10 flex items-center gap-4 border-t pt-7 ${
            isDark ? "border-white/10" : "border-slate-200"
          }`}>
            <span className={`text-xs font-semibold uppercase tracking-wider ${muted}`}>
              Find me on
            </span>

            <div className="flex items-center gap-2">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target={social.external ? "_blank" : undefined}
                  rel={social.external ? "noopener noreferrer" : undefined}
                  aria-label={social.name}
                  title={social.name}
                  className={`flex h-10 w-10 items-center justify-center rounded-xl border transition-all duration-200 hover:-translate-y-1 hover:border-blue-500 hover:text-blue-500 ${
                    isDark
                      ? "border-white/10 bg-white/[0.04] text-slate-400"
                      : "border-slate-200 bg-white text-slate-600"
                  }`}
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    stroke={social.name === "Email" || social.name === "Telegram" ? "currentColor" : "none"}
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-4 w-4"
                    aria-hidden="true"
                  >
                    {social.icon}
                  </svg>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Profile presentation */}
        <div className="relative mx-auto w-full max-w-md animate-fade-up lg:ml-auto">
          <div className={`absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-blue-500/20 via-indigo-500/10 to-violet-500/20 blur-2xl`} />

          <div className={`relative overflow-hidden rounded-[2rem] border p-3 shadow-2xl ${
            isDark
              ? "border-white/10 bg-[#101a2d]"
              : "border-slate-200 bg-white"
          }`}>
            <div className="relative flex min-h-[430px] items-center justify-center overflow-hidden rounded-[1.5rem] bg-gradient-to-br from-[#123b80] via-[#1747a5] to-[#4338a4] sm:min-h-[500px]">

              {/* Decorative shapes */}
              <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full border border-white/10" />
              <div className="absolute -bottom-24 -left-16 h-72 w-72 rounded-full border border-white/10" />
              <div className="absolute right-10 top-10 h-3 w-3 rounded-full bg-blue-200/70" />
              <div className="absolute bottom-28 right-12 h-2 w-2 rounded-full bg-violet-200/70" />

              <img
                src={profilePhoto}
                alt="Portrait of Dawit Mulugeta"
                className="relative z-10 max-h-[460px] w-full self-end object-contain object-bottom scale-x-[-1]"
              />

              {/* Developer label */}
              <div className="absolute bottom-5 left-5 right-5 z-20 flex items-center justify-between rounded-2xl border border-white/20 bg-slate-950/35 px-4 py-3 backdrop-blur-lg">
                <div>
                  <p className="text-xs font-medium text-blue-200">
                    CURRENT FOCUS
                  </p>
                  <p className="mt-1 text-sm font-bold text-white">
                    Backend & Web Development
                  </p>
                </div>
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-lg font-bold text-white">
                  {"</>"}
                </span>
              </div>
            </div>
          </div>

          {/* Floating code card */}
          <div className={`absolute -left-5 top-12 hidden rounded-xl border px-4 py-3 shadow-xl sm:block ${
            isDark
              ? "border-white/10 bg-[#101a2d] text-slate-200"
              : "border-slate-200 bg-white text-slate-800"
          }`}>
            <p className="text-[10px] font-semibold uppercase tracking-wider text-blue-500">
              Building
            </p>
            <p className="mt-1 text-sm font-bold">Useful solutions.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

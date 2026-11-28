import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import profilePhoto from "../assets/nightbreach_gui_assets/illustrations/developer_portrait.png";
import { settingsAPI } from "../services/api";

const SOCIAL_LINKS = [
  {
    name: "GitHub",
    url: "https://github.com/DawitMulugeta23",
    icon: (
      <path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 6v-3.9a3.4 3.4 0 0 0-1-2.6c3.3-.4 6.8-1.6 6.8-7.2a5.6 5.6 0 0 0-1.5-3.9 5.2 5.2 0 0 0-.1-3.9S18 0 15 2.3a13.4 13.4 0 0 0-7 0C5 0 3.8.5 3.8.5a5.2 5.2 0 0 0-.1 3.9 5.6 5.6 0 0 0-1.5 3.9c0 5.6 3.5 6.8 6.8 7.2a3.4 3.4 0 0 0-1 2.6V22" />
    ),
  },
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/dawit-mulugeta-219a89364",
    icon: (
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6ZM2 9h4v12H2zM4 2a2 2 0 1 1 0 4 2 2 0 0 1 0-4Z" />
    ),
  },
  {
    name: "Telegram",
    url: "https://t.me/Ye_23_C",
    icon: (
      <path d="m21.5 3.5-3.2 16.1c-.2 1.1-.9 1.4-1.8.9l-5-3.7-2.4 2.3c-.3.3-.5.5-1 .5l.4-5.1 9.3-8.4c.4-.4-.1-.6-.6-.2L6.7 17.1l-5-1.6c-1.1-.4-1.1-1.1.2-1.6L20.5 2.8c.9-.3 1.6.2 1 1.7Z" />
    ),
  },
  {
    name: "Email",
    url: "mailto:dawitmulugetas23@gmail.com",
    icon: (
      <>
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <path d="m22 7-10 6L2 7" />
      </>
    ),
  },
];

const TECHNOLOGIES = [
  "JavaScript",
  "React",
  "Node.js",
  "Express.js",
  "MongoDB",
  "Python",
  "FastAPI",
  "PostgreSQL",
];

const Hero = () => {
  const isDark = useSelector((state) => state.nav.darkMode);

  const [workStatus, setWorkStatus] = useState(true);
  const [cvUrl, setCvUrl] = useState("");
  const [profileImage, setProfileImage] = useState(profilePhoto);

  useEffect(() => {
    let mounted = true;

    const loadSettings = async () => {
      const results = await Promise.allSettled([
        settingsAPI.getWorkStatus(),
        settingsAPI.getCV(),
        settingsAPI.getProfileImage(),
      ]);

      if (!mounted) return;

      if (results[0].status === "fulfilled") {
        setWorkStatus(results[0].value.data?.workStatus ?? true);
      } else {
        console.error("Could not load work status:", results[0].reason);
      }

      if (results[1].status === "fulfilled") {
        setCvUrl(results[1].value.data?.cvUrl || "");
      } else {
        console.error("Could not load CV:", results[1].reason);
      }

      if (results[2].status === "fulfilled") {
        setProfileImage(results[2].value.data?.profileImage || profilePhoto);
      } else {
        console.error("Could not load profile image:", results[2].reason);
      }
    };

    loadSettings();

    return () => {
      mounted = false;
    };
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const colors = isDark
    ? {
        background: "bg-[#080b14]",
        text: "text-white",
        muted: "text-slate-400",
        subtle: "text-slate-500",
        panel: "border-white/[0.08] bg-[#101827]",
        divider: "border-white/10",
        chip: "border-white/10 bg-white/[0.035] text-slate-300",
      }
    : {
        background: "bg-[#f5f7fc]",
        text: "text-slate-950",
        muted: "text-slate-600",
        subtle: "text-slate-500",
        panel: "border-slate-200 bg-white",
        divider: "border-slate-200",
        chip: "border-slate-200 bg-white text-slate-700",
      };

  return (
    <section
      id="home"
      className={`relative isolate min-h-screen overflow-hidden px-5 pb-20 pt-28 transition-colors duration-300 sm:px-8 lg:px-12 lg:pt-24 ${colors.background}`}
    >
      {/* Background atmosphere */}
      <div className="pointer-events-none absolute -left-48 top-20 h-[480px] w-[480px] rounded-full bg-blue-600/[0.10] blur-[150px]" />
      <div className="pointer-events-none absolute -right-40 top-40 h-[500px] w-[500px] rounded-full bg-violet-600/[0.10] blur-[150px]" />
      <div
        className={`pointer-events-none absolute inset-0 opacity-[0.035] ${
          isDark
            ? "bg-[linear-gradient(rgba(148,163,184,0.4)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,0.4)_1px,transparent_1px)]"
            : "bg-[linear-gradient(rgba(15,23,42,0.3)_1px,transparent_1px),linear-gradient(90deg,rgba(15,23,42,0.3)_1px,transparent_1px)]"
        } bg-[size:54px_54px]`}
      />

      <div className="relative mx-auto max-w-[1450px]">
        {/* Top label */}
        <div className="mb-12 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="h-px w-9 bg-blue-500" />
            <span className="text-[11px] font-bold uppercase tracking-[0.3em] text-blue-500">
              Personal Portfolio / 2026
            </span>
          </div>

          <div
            className={`flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold ${colors.panel}`}
          >
            <span
              className={`h-2 w-2 rounded-full ${
                workStatus ? "animate-pulse bg-emerald-500" : "bg-slate-400"
              }`}
            />
            <span className={colors.muted}>
              {workStatus ? "Open to opportunities" : "Currently unavailable"}
            </span>
          </div>
        </div>

        {/* Main hero composition */}
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14 xl:gap-20">
          {/* Text side */}
          <div className="relative z-10">
            <p className={`mb-5 text-base font-medium ${colors.muted}`}>
              Hello, I'm
            </p>

            <h1
              className={`max-w-4xl text-[clamp(3.6rem,8vw,7.5rem)] font-black leading-[0.91] tracking-[-0.075em] ${colors.text}`}
            >
              Dawit
              <span className="mt-2 block bg-gradient-to-r from-blue-500 via-indigo-500 to-violet-500 bg-clip-text pb-2 text-transparent">
                Mulugeta<span className="text-blue-500">.</span>
              </span>
            </h1>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <span className="text-lg font-bold text-blue-500 sm:text-xl">
                Full-Stack Developer
              </span>
              <span className={`h-1 w-1 rounded-full ${isDark ? "bg-slate-600" : "bg-slate-400"}`} />
              <span className={`text-base font-medium sm:text-lg ${colors.muted}`}>
                Backend Focused
              </span>
            </div>

            <p className={`mt-7 max-w-2xl text-base leading-8 sm:text-lg ${colors.muted}`}>
              I am a Computer Science student at Debre Berhan University,
              passionate about engineering useful software. I build web
              applications, develop backend services, and explore how
              well-designed systems solve real-world problems.
            </p>

            {/* Primary actions */}
            <div className="mt-9 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => scrollTo("projects")}
                className="group inline-flex items-center gap-3 rounded-xl bg-blue-600 px-6 py-4 text-sm font-bold text-white shadow-xl shadow-blue-600/20 transition duration-300 hover:-translate-y-1 hover:bg-blue-500 hover:shadow-blue-500/30"
              >
                Explore my work
                <span className="transition-transform group-hover:translate-x-1">↗</span>
              </button>

              <button
                type="button"
                onClick={() => scrollTo("contact")}
                className={`inline-flex items-center gap-3 rounded-xl border px-6 py-4 text-sm font-bold transition duration-300 hover:-translate-y-1 ${
                  isDark
                    ? "border-white/15 bg-white/[0.04] text-white hover:border-blue-400/50 hover:bg-white/[0.08]"
                    : "border-slate-300 bg-white text-slate-800 hover:border-blue-400 hover:text-blue-700"
                }`}
              >
                Let's talk
                <span aria-hidden="true">↗</span>
              </button>

              {cvUrl && (
                <a
                  href={cvUrl}
                  download="Dawit_Mulugeta_CV"
                  target="_blank"
                  rel="noreferrer"
                  className={`inline-flex items-center gap-2 rounded-xl px-4 py-4 text-sm font-semibold transition hover:text-blue-500 ${colors.muted}`}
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
            <div className={`mt-12 flex flex-wrap items-center gap-4 border-t pt-7 ${colors.divider}`}>
              <span className={`mr-2 text-[10px] font-bold uppercase tracking-[0.2em] ${colors.subtle}`}>
                Connect
              </span>

              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  title={social.name}
                  className={`flex h-10 w-10 items-center justify-center rounded-xl border transition duration-200 hover:-translate-y-1 hover:border-blue-500 hover:bg-blue-500 hover:text-white ${
                    isDark
                      ? "border-white/10 bg-white/[0.035] text-slate-400"
                      : "border-slate-200 bg-white text-slate-600"
                  }`}
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    stroke="currentColor"
                    strokeWidth="1.2"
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

          {/* Profile image side */}
          <div className="relative mx-auto w-full max-w-[510px] lg:ml-auto">
            <div className="absolute -inset-8 rounded-[3rem] bg-gradient-to-br from-blue-600/20 via-indigo-500/10 to-violet-600/20 blur-3xl" />

            <div className={`relative overflow-hidden rounded-[2rem] border p-3 shadow-2xl ${
              isDark
                ? "border-white/10 bg-[#111b2c] shadow-black/40"
                : "border-white bg-white shadow-slate-300/50"
            }`}>
              <div className="relative flex min-h-[450px] items-end justify-center overflow-hidden rounded-[1.5rem] bg-gradient-to-br from-[#102e61] via-[#1747a5] to-[#382b83] sm:min-h-[560px]">
                <div className="absolute inset-0 opacity-30">
                  <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full border border-white/30" />
                  <div className="absolute -right-12 -top-12 h-56 w-56 rounded-full border border-white/20" />
                  <div className="absolute -bottom-32 -left-20 h-96 w-96 rounded-full border border-white/20" />
                  <div className="absolute left-10 top-16 h-2 w-2 rounded-full bg-white" />
                  <div className="absolute right-16 top-40 h-3 w-3 rounded-full bg-blue-200" />
                </div>

                <div className="absolute bottom-0 left-0 right-0 h-2/3 bg-gradient-to-t from-[#080b14]/50 to-transparent" />

                <img
                  src={profileImage}
                  alt="Portrait of Dawit Mulugeta"
                  className="relative z-10 max-h-[540px] w-full object-contain object-bottom"
                />

                {/* Portrait caption */}
                <div className="absolute bottom-5 left-5 right-5 z-20 rounded-2xl border border-white/20 bg-[#080b14]/65 p-4 backdrop-blur-xl sm:bottom-6 sm:left-6 sm:right-6">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-blue-300">
                        Current focus
                      </p>
                      <p className="mt-1 text-sm font-bold text-white sm:text-base">
                        Backend & Web Development
                      </p>
                    </div>
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/10 font-mono text-sm font-bold text-white">
                      {"</>"}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating information cards */}
            <div className={`absolute -left-5 top-16 hidden rounded-2xl border px-4 py-3 shadow-xl sm:block ${
              isDark ? "border-white/10 bg-[#101827]" : "border-slate-200 bg-white"
            }`}>
              <p className="text-[10px] font-bold uppercase tracking-widest text-blue-500">
                Based in
              </p>
              <p className={`mt-1 text-sm font-bold ${colors.text}`}>
                Ethiopia
              </p>
            </div>

            <div className={`absolute -right-4 top-1/2 hidden -translate-y-1/2 rounded-2xl border px-4 py-3 shadow-xl sm:block ${
              isDark ? "border-white/10 bg-[#101827]" : "border-slate-200 bg-white"
            }`}>
              <p className="font-mono text-xs font-bold text-blue-500">
                {"{ developer }"}
              </p>
              <p className={`mt-1 text-xs ${colors.muted}`}>
                Building useful solutions
              </p>
            </div>
          </div>
        </div>

        {/* Technology strip */}
        <div className={`mt-20 border-t pt-8 ${colors.divider}`}>
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <p className={`text-[10px] font-bold uppercase tracking-[0.25em] ${colors.subtle}`}>
              Technologies I work with
            </p>
            <p className={`text-xs ${colors.subtle}`}>
              Tools for building modern applications
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5">
            {TECHNOLOGIES.map((technology) => (
              <span
                key={technology}
                className={`rounded-lg border px-4 py-2.5 text-xs font-semibold transition duration-200 hover:-translate-y-1 hover:border-blue-500/50 hover:text-blue-500 ${colors.chip}`}
              >
                {technology}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

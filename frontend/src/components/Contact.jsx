import { useState } from "react";
import { useSelector } from "react-redux";
import githubIcon from "../assets/github.png";
import linkedinIcon from "../assets/linkedin.png";
import telegramIcon from "../assets/telegram.jpg";
import gmailIcon from "../assets/Untitled.jpg";
import { contactAPI } from "../services/api";

const Contact = () => {
  const isDark = useSelector((state) => state.nav.darkMode);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [status, setStatus] = useState({
    type: "",
    message: "",
    loading: false,
  });

  const contacts = [
    {
      name: "LinkedIn",
      description: "Professional network",
      icon: linkedinIcon,
      url: "https://www.linkedin.com/in/dawit-mulugeta-219a89364",
      external: true,
    },
    {
      name: "GitHub",
      description: "Explore my projects",
      icon: githubIcon,
      url: "https://github.com/DawitMulugeta23",
      external: true,
    },
    {
      name: "Email",
      description: "Send me an email",
      icon: gmailIcon,
      url: "mailto:dawitmulugetas23@gmail.com",
      external: false,
    },
    {
      name: "Telegram",
      description: "Let's chat",
      icon: telegramIcon,
      url: "https://t.me/Ye_23_C",
      external: true,
    },
  ];

  const surface = isDark
    ? "border-white/10 bg-[#101a2d]"
    : "border-slate-200 bg-white";

  const mutedText = isDark ? "text-slate-400" : "text-slate-500";

  const inputStyle = `w-full rounded-xl border px-4 py-3 text-sm outline-none transition-all duration-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 ${
    isDark
      ? "border-white/10 bg-[#080d1a] text-white placeholder:text-slate-500"
      : "border-slate-200 bg-slate-50 text-slate-900 placeholder:text-slate-400"
  }`;

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (status.loading) return;

    setStatus({
      type: "",
      message: "",
      loading: true,
    });

    try {
      const response = await contactAPI.sendMessage(formData);

      setStatus({
        type: "success",
        message:
          response.data.message ||
          "Message sent successfully! I will get back to you soon.",
        loading: false,
      });

      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
      });
    } catch (error) {
      console.error("Error sending message:", error);

      let errorMessage = "Failed to send your message. Please try again.";

      if (error.response) {
        errorMessage = error.response.data?.error || errorMessage;
      } else if (error.request) {
        errorMessage =
          "Cannot connect to the server. Please try again later.";
      }

      setStatus({
        type: "error",
        message: errorMessage,
        loading: false,
      });
    }
  };

  return (
    <section
      id="contact"
      className={`relative overflow-hidden px-6 py-24 transition-colors duration-300 ${
        isDark ? "bg-[#080d1a] text-white" : "bg-[#f8faff] text-slate-900"
      }`}
    >
      {/* Background decoration */}
      <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-blue-600/10 blur-[100px]" />
      <div className="pointer-events-none absolute -right-40 bottom-10 h-80 w-80 rounded-full bg-violet-600/10 blur-[100px]" />

      <div className="relative mx-auto max-w-6xl">
        {/* Section heading */}
        <div className="mb-14 text-center">
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-blue-500">
            <span className="h-2 w-2 rounded-full bg-blue-500" />
            Contact
          </span>

          <h2 className="text-4xl font-black tracking-tight sm:text-5xl lg:text-6xl">
            Let's work <span className="text-blue-500">together.</span>
          </h2>

          <p
            className={`mx-auto mt-5 max-w-2xl text-base leading-7 sm:text-lg ${mutedText}`}
          >
            Have an idea, a project, or an opportunity? I'd love to hear from
            you. Send me a message and let's make something meaningful.
          </p>
        </div>

        {/* Main content */}
        <div className="grid items-start gap-8 lg:grid-cols-[1.15fr_0.85fr]">
          {/* Contact form */}
          <div
            className={`rounded-3xl border p-6 shadow-xl shadow-slate-950/5 sm:p-9 ${surface}`}
          >
            <div className="mb-8">
              <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-blue-500">
                Get in touch
              </p>

              <h3 className="text-2xl font-bold sm:text-3xl">
                Send me a message
              </h3>

              <p className={`mt-2 text-sm ${mutedText}`}>
                Fill out the form below. I'll get back to you as soon as I can.
              </p>
            </div>

            {status.message && (
              <div
                role="status"
                aria-live="polite"
                className={`mb-6 rounded-xl border p-4 text-sm ${
                  status.type === "success"
                    ? "border-green-500/20 bg-green-500/10 text-green-600 dark:text-green-400"
                    : "border-red-500/20 bg-red-500/10 text-red-600 dark:text-red-400"
                }`}
              >
                {status.message}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block text-sm font-semibold"
                  >
                    Your name
                  </label>

                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    maxLength={100}
                    autoComplete="name"
                    placeholder="John Doe"
                    className={inputStyle}
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block text-sm font-semibold"
                  >
                    Email address
                  </label>

                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    maxLength={254}
                    autoComplete="email"
                    placeholder="you@example.com"
                    className={inputStyle}
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-2 block text-sm font-semibold"
                >
                  Subject
                </label>

                <input
                  id="contact-subject"
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  maxLength={150}
                  placeholder="What would you like to discuss?"
                  className={inputStyle}
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-2 block text-sm font-semibold"
                >
                  Message
                </label>

                <textarea
                  id="contact-message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  minLength={5}
                  maxLength={5000}
                  rows={6}
                  placeholder="Tell me about your project or idea..."
                  className={`${inputStyle} min-h-[150px] resize-y`}
                />

                <p className={`mt-2 text-right text-xs ${mutedText}`}>
                  {formData.message.length}/5000
                </p>
              </div>

              <button
                type="submit"
                disabled={status.loading}
                className="group flex w-full items-center justify-center gap-3 rounded-xl bg-blue-600 px-6 py-4 font-bold text-white shadow-lg shadow-blue-600/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-blue-600/30 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {status.loading ? (
                  <>
                    <svg
                      className="h-5 w-5 animate-spin"
                      viewBox="0 0 24 24"
                      fill="none"
                      aria-hidden="true"
                    >
                      <circle
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                        className="opacity-25"
                      />
                      <path
                        d="M4 12a8 8 0 018-8"
                        stroke="currentColor"
                        strokeWidth="4"
                        strokeLinecap="round"
                      />
                    </svg>
                    Sending message...
                  </>
                ) : (
                  <>
                    Send message
                    <svg
                      className="h-5 w-5 transition-transform group-hover:translate-x-1"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      aria-hidden="true"
                    >
                      <path
                        d="M7 17L17 7M7 7h10v10"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Contact information */}
          <div className="space-y-6">
            <div
              className={`rounded-3xl border p-6 shadow-xl shadow-slate-950/5 sm:p-8 ${surface}`}
            >
              <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-blue-500">
                Contact information
              </p>

              <h3 className="text-2xl font-bold">Let's connect</h3>

              <p className={`mt-3 text-sm leading-7 ${mutedText}`}>
                You can reach me directly through email or connect with me on
                my social platforms.
              </p>

              <div className="mt-8 space-y-6">
                <a
                  href="mailto:dawitmulugetas23@gmail.com"
                  className="group flex items-start gap-4"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-blue-500/10 text-blue-500">
                    <svg
                      className="h-6 w-6"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      aria-hidden="true"
                    >
                      <rect x="3" y="5" width="18" height="14" rx="2" />
                      <path d="m3 7 9 6 9-6" />
                    </svg>
                  </span>

                  <span className="min-w-0">
                    <span className={`block text-xs ${mutedText}`}>Email</span>
                    <span className="mt-1 block break-all text-sm font-semibold transition-colors group-hover:text-blue-500">
                      dawitmulugetas23@gmail.com
                    </span>
                  </span>
                </a>

                <div className="flex items-start gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-green-500/10 text-green-500">
                    <svg
                      className="h-6 w-6"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      aria-hidden="true"
                    >
                      <path d="M5 3h4l2 5-3 2a15 15 0 006 6l2-3 5 2v4a2 2 0 01-2 2C10 21 3 14 3 5a2 2 0 012-2Z" />
                    </svg>
                  </span>

                  <span>
                    <span className={`block text-xs ${mutedText}`}>Phone</span>
                    <a
                      href="tel:+251709700335"
                      className="mt-1 block text-sm font-semibold hover:text-blue-500"
                    >
                      +251 709 700 335
                    </a>
                    <a
                      href="tel:+251968871794"
                      className="mt-1 block text-sm font-semibold hover:text-blue-500"
                    >
                      +251 968 871 794
                    </a>
                  </span>
                </div>

                <div className="flex items-start gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-violet-500/10 text-violet-500">
                    <svg
                      className="h-6 w-6"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      aria-hidden="true"
                    >
                      <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1116 0Z" />
                      <circle cx="12" cy="10" r="2.5" />
                    </svg>
                  </span>

                  <span>
                    <span className={`block text-xs ${mutedText}`}>
                      Location
                    </span>
                    <span className="mt-1 block text-sm font-semibold">
                      Debre Berhan, Ethiopia
                    </span>
                  </span>
                </div>
              </div>
            </div>

            {/* Availability card */}
            <div className="rounded-3xl border border-blue-500/20 bg-gradient-to-br from-blue-600/10 to-violet-600/10 p-6 sm:p-8">
              <div className="flex items-center gap-3">
                <span className="relative flex h-3 w-3">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-500 opacity-50" />
                  <span className="relative inline-flex h-3 w-3 rounded-full bg-green-500" />
                </span>

                <span className="text-sm font-bold">Open to opportunities</span>
              </div>

              <h3 className="mt-4 text-xl font-bold">
                Have an interesting project?
              </h3>

              <p className={`mt-2 text-sm leading-7 ${mutedText}`}>
                I'm always interested in discussing new ideas, collaborations,
                and opportunities to build useful solutions.
              </p>

              <p className="mt-4 text-sm font-semibold text-blue-500">
                Typical response time: 24–48 hours
              </p>
            </div>
          </div>
        </div>

        {/* Social links */}
        <div className="mt-16">
          <div className="mb-7 text-center">
            <h3 className="text-xl font-bold">Find me online</h3>
            <p className={`mt-2 text-sm ${mutedText}`}>
              Follow my work and connect with me.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {contacts.map((item) => (
              <a
                key={item.name}
                href={item.url}
                target={item.external ? "_blank" : undefined}
                rel={item.external ? "noopener noreferrer" : undefined}
                aria-label={`Connect with me on ${item.name}`}
                className={`group flex items-center gap-3 rounded-2xl border p-4 transition-all duration-300 hover:-translate-y-1 hover:border-blue-500/40 hover:shadow-lg hover:shadow-blue-500/5 sm:p-5 ${surface}`}
              >
                <img
                  src={item.icon}
                  alt=""
                  loading="lazy"
                  className="h-11 w-11 shrink-0 rounded-xl object-cover transition-transform duration-300 group-hover:scale-110"
                />

                <span className="min-w-0">
                  <span className="block text-sm font-bold transition-colors group-hover:text-blue-500">
                    {item.name}
                  </span>
                  <span className={`mt-1 block text-xs ${mutedText}`}>
                    {item.description}
                  </span>
                </span>

                <svg
                  className={`ml-auto h-4 w-4 shrink-0 transition-all group-hover:translate-x-1 group-hover:text-blue-500 ${mutedText}`}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <path
                    d="M7 17 17 7M7 7h10v10"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;

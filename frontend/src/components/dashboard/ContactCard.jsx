import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, LoaderCircle, Mail } from "lucide-react";
import { contactAPI } from "../../services/api";
import { SocialLinks } from "./Sidebar";

const initialForm = { name: "", email: "", message: "" };

export default function ContactCard() {
  const [form, setForm] = useState(initialForm);
  const [formOpen, setFormOpen] = useState(false);
  const [status, setStatus] = useState({ type: "", message: "", loading: false });

  const updateForm = (event) => {
    setForm((previous) => ({
      ...previous,
      [event.target.name]: event.target.value,
    }));
  };

  const submitForm = async (event) => {
    event.preventDefault();
    if (status.loading) return;
    setStatus({ type: "", message: "", loading: true });

    try {
      const response = await contactAPI.sendMessage({
        ...form,
        subject: "Portfolio contact",
      });
      setStatus({
        type: "success",
        message:
          response.data?.message ||
          "Message sent. I’ll get back to you soon.",
        loading: false,
      });
      setForm(initialForm);
    } catch (error) {
      console.error("Could not send contact message:", error);
      setStatus({
        type: "error",
        message:
          error.response?.data?.error ||
          (error.request
            ? "Could not connect to the server. Please try again later."
            : "Message failed to send. Please try again."),
        loading: false,
      });
    }
  };

  return (
    <motion.article
      className={`dashboard-card contact-card ${formOpen ? "contact-card-expanded" : ""}`}
      id="contact"
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.45, delay: 0.1 }}
    >
      <div className="card-heading">
        <Mail size={20} className="icon-blue" aria-hidden="true" />
        <h2>Get In Touch</h2>
      </div>
      <p className="contact-intro">
        Let’s work together. Feel free to reach out for collaborations,
        opportunities, or just a chat.
      </p>
      <a className="contact-email" href="mailto:dawitmulugetas23@gmail.com">
        dawitmulugetas23@gmail.com
      </a>
      <button
        className="button-primary contact-action"
        type="button"
        onClick={() => {
          setFormOpen((open) => !open);
          setStatus({ type: "", message: "", loading: false });
        }}
        aria-expanded={formOpen}
        aria-controls="contact-form"
      >
        {formOpen ? "Close Form" : "Contact Me"}
        <ArrowRight size={15} aria-hidden="true" />
      </button>
      <SocialLinks compact />

      {formOpen && (
        <form
          className="contact-form"
          id="contact-form"
          onSubmit={submitForm}
        >
          <label>
            <span>Your name</span>
            <input
              name="name"
              value={form.name}
              onChange={updateForm}
              autoComplete="name"
              maxLength={100}
              required
            />
          </label>
          <label>
            <span>Email address</span>
            <input
              name="email"
              type="email"
              value={form.email}
              onChange={updateForm}
              autoComplete="email"
              maxLength={254}
              required
            />
          </label>
          <label>
            <span>Message</span>
            <textarea
              name="message"
              value={form.message}
              onChange={updateForm}
              minLength={5}
              maxLength={5000}
              rows={3}
              required
            />
          </label>
          {status.message && (
            <p
              className={`form-status form-status-${status.type}`}
              role={status.type === "error" ? "alert" : "status"}
            >
              {status.message}
            </p>
          )}
          <button
            className="button-primary contact-submit"
            type="submit"
            disabled={status.loading}
          >
            {status.loading && <LoaderCircle size={16} className="spin" />}
            {status.loading ? "Sending…" : "Send message"}
          </button>
        </form>
      )}
    </motion.article>
  );
}

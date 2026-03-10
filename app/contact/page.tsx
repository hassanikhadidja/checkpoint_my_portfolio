// app/contact/page.tsx
"use client";

import { useState, type FormEvent } from "react";
import SocialLinks from "@/components/Sociallinks";

type FormState = "idle" | "loading" | "success" | "error";

export default function ContactPage() {
  const [state, setState] = useState<FormState>("idle");
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [errorMsg, setErrorMsg] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setState("loading");
    setErrorMsg("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error ?? "Something went wrong");
      }

      setState("success");
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch (err: unknown) {
      setState("error");
      setErrorMsg(err instanceof Error ? err.message : "Unknown error");
    }
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800;900&family=Pacifico&display=swap');

        .contact-page { font-family: 'Nunito', sans-serif; }

        /* ── Banner ── */
        .contact-banner {
          padding: 7rem 2rem 4rem;
          background: linear-gradient(160deg, #fff0f8, #ffd6f0, #f4d8ff);
          text-align: center;
          position: relative;
          overflow: hidden;
        }

        .contact-blob {
          position: absolute;
          border-radius: 50%;
          filter: blur(60px);
          opacity: 0.35;
          pointer-events: none;
        }

        .banner-inner { position: relative; z-index: 2; }

        .page-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          background: rgba(255,110,180,0.1);
          border: 1.5px solid rgba(255,110,180,0.28);
          color: #c040a0;
          font-size: 0.74rem;
          font-weight: 800;
          padding: 0.3rem 1rem;
          border-radius: 9999px;
          text-transform: uppercase;
          letter-spacing: 0.8px;
          margin-bottom: 1rem;
        }

        .page-heading {
          font-family: 'Pacifico', cursive;
          font-size: clamp(2.2rem, 5vw, 3.5rem);
          background: linear-gradient(135deg, #ff6eb4, #d060c0, #8040b8);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          margin-bottom: 0.7rem;
        }

        .page-sub { color: #b07090; font-size: 1rem; font-weight: 600; max-width: 420px; margin: 0 auto; }

        /* ── Main content ── */
        .contact-body {
          padding: 5rem 2rem;
          background: #fff8fc;
        }

        .contact-body-inner {
          max-width: 1000px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 1fr 1.4fr;
          gap: 3.5rem;
          align-items: start;
        }

        /* ── Sidebar ── */
        .contact-sidebar { display: flex; flex-direction: column; gap: 2rem; }

        .contact-info-card {
          background: white;
          border-radius: 24px;
          border: 1.5px solid rgba(255,182,215,0.35);
          padding: 2rem;
          box-shadow: 0 4px 18px rgba(255,150,190,0.09);
        }

        .contact-info-title {
          font-family: 'Pacifico', cursive;
          font-size: 1.25rem;
          background: linear-gradient(135deg, #ff6eb4, #d060c0);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          margin-bottom: 1rem;
        }

        .contact-info-text {
          font-size: 0.875rem;
          color: #9a6080;
          font-weight: 600;
          line-height: 1.75;
          margin-bottom: 1.4rem;
        }

        .contact-detail {
          display: flex;
          align-items: center;
          gap: 0.7rem;
          font-size: 0.85rem;
          font-weight: 700;
          color: #7a4060;
          margin-bottom: 0.7rem;
        }

        .contact-detail a { color: #c040a0; text-decoration: none; transition: color 0.2s; }
        .contact-detail a:hover { color: #e0458a; }

        .contact-detail-icon {
          width: 36px; height: 36px;
          border-radius: 50%;
          background: rgba(255,110,180,0.1);
          display: flex; align-items: center; justify-content: center;
          font-size: 1rem; flex-shrink: 0;
        }

        /* ── Form card ── */
        .contact-form-card {
          background: white;
          border-radius: 28px;
          border: 1.5px solid rgba(255,182,215,0.35);
          padding: 2.5rem;
          box-shadow: 0 6px 28px rgba(255,150,190,0.11);
        }

        .form-title {
          font-family: 'Pacifico', cursive;
          font-size: 1.35rem;
          background: linear-gradient(135deg, #ff6eb4, #d060c0);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          margin-bottom: 1.8rem;
        }

        .form-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1rem;
        }

        .form-group { display: flex; flex-direction: column; gap: 0.45rem; margin-bottom: 1.2rem; }

        .form-label {
          font-size: 0.8rem;
          font-weight: 800;
          color: #9a5070;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .form-input, .form-textarea {
          font-family: 'Nunito', sans-serif;
          font-size: 0.9rem;
          font-weight: 600;
          color: #2d1a30;
          background: #fff8fc;
          border: 1.5px solid rgba(255,182,215,0.4);
          border-radius: 14px;
          padding: 0.7rem 1rem;
          transition: all 0.22s ease;
          outline: none;
          width: 100%;
        }

        .form-input:focus, .form-textarea:focus {
          border-color: #ff6eb4;
          background: white;
          box-shadow: 0 0 0 3px rgba(255,110,180,0.14);
        }

        .form-input::placeholder, .form-textarea::placeholder { color: #d0a0b8; }

        .form-textarea { resize: vertical; min-height: 130px; }

        .submit-btn {
          width: 100%;
          padding: 0.85rem;
          border-radius: 9999px;
          background: linear-gradient(135deg, #ff6eb4, #d060c0, #b050d0);
          color: white;
          font-family: 'Nunito', sans-serif;
          font-size: 1rem;
          font-weight: 900;
          border: none;
          cursor: pointer;
          box-shadow: 0 6px 24px rgba(255,110,180,0.4);
          transition: all 0.3s ease;
          letter-spacing: 0.3px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
        }

        .submit-btn:hover:not(:disabled) {
          transform: translateY(-3px);
          box-shadow: 0 12px 32px rgba(255,110,180,0.52);
        }

        .submit-btn:disabled { opacity: 0.7; cursor: not-allowed; }

        .form-feedback {
          margin-top: 1rem;
          padding: 0.8rem 1.1rem;
          border-radius: 14px;
          font-size: 0.875rem;
          font-weight: 700;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .form-feedback.success {
          background: rgba(100, 220, 150, 0.12);
          border: 1.5px solid rgba(80, 200, 120, 0.3);
          color: #2a7a50;
        }

        .form-feedback.error {
          background: rgba(255,80,120,0.1);
          border: 1.5px solid rgba(255,80,120,0.28);
          color: #c03060;
        }

        .spinner {
          width: 18px; height: 18px;
          border: 2.5px solid rgba(255,255,255,0.4);
          border-top-color: white;
          border-radius: 50%;
          animation: spin 0.7s linear infinite;
          flex-shrink: 0;
        }

        @keyframes spin { to { transform: rotate(360deg); } }

        @media (max-width: 768px) {
          .contact-body-inner { grid-template-columns: 1fr; }
          .form-row { grid-template-columns: 1fr; }
        }
      `}</style>

      <div className="contact-page">
        {/* ── Banner ── */}
        <section className="contact-banner">
          <div className="contact-blob" style={{ width: 360, height: 360, background: "radial-gradient(#ffb6d9,#ff80c0)", top: -80, left: -80 }} />
          <div className="contact-blob" style={{ width: 260, height: 260, background: "radial-gradient(#e8b4ff,#d070f0)", bottom: -50, right: -50 }} />
          <div className="banner-inner">
            <p className="page-eyebrow">💌 Reach out</p>
            <h1 className="page-heading">Contact Me</h1>
            <p className="page-sub">Have a project in mind? Let's create something beautiful together 🌸</p>
          </div>
        </section>

        {/* ── Body ── */}
        <section className="contact-body">
          <div className="contact-body-inner">
            {/* Sidebar */}
            <div className="contact-sidebar">
              <div className="contact-info-card">
                <h2 className="contact-info-title">Let's talk 💬</h2>
                <p className="contact-info-text">
                  I'm always happy to hear about new opportunities, collaborations, or just a
                  friendly hello. Fill in the form and I'll get back to you ASAP!
                </p>

                <div className="contact-detail">
                  <span className="contact-detail-icon">💌</span>
                  <a href="mailto:khadidja@example.com">khadidja@example.com</a>
                </div>
                <div className="contact-detail">
                  <span className="contact-detail-icon">📍</span>
                  <span>Algiers, Algeria</span>
                </div>
                <div className="contact-detail">
                  <span className="contact-detail-icon">🕐</span>
                  <span>Replies within 24 hours</span>
                </div>
              </div>

              <div className="contact-info-card">
                <h3 className="contact-info-title" style={{ fontSize: "1rem" }}>Find me on 🌐</h3>
                <SocialLinks variant="pills" />
              </div>
            </div>

            {/* Form */}
            <div className="contact-form-card">
              <h2 className="form-title">Send a message ✉️</h2>

              <form onSubmit={handleSubmit} noValidate>
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label" htmlFor="name">Your name</label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      className="form-input"
                      placeholder="Your friend"
                      value={form.name}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="email">Email address</label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      className="form-input"
                      placeholder="hello@example.com"
                      value={form.email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="subject">Subject</label>
                  <input
                    id="subject"
                    name="subject"
                    type="text"
                    className="form-input"
                    placeholder="Let's collab on something ✨"
                    value={form.subject}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="message">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    className="form-textarea"
                    placeholder="Tell me about your project, idea, or just say hi! 🌸"
                    value={form.message}
                    onChange={handleChange}
                    required
                  />
                </div>

                <button type="submit" className="submit-btn" disabled={state === "loading"}>
                  {state === "loading" ? (
                    <><span className="spinner" /> Sending…</>
                  ) : (
                    <>💌 Send Message</>
                  )}
                </button>

                {state === "success" && (
                  <div className="form-feedback success">
                    ✅ Message sent! I'll reply soon 🌸
                  </div>
                )}
                {state === "error" && (
                  <div className="form-feedback error">
                    ❌ {errorMsg || "Something went wrong. Please try again."}
                  </div>
                )}
              </form>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
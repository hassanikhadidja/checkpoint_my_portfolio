// app/about/page.tsx
import type { Metadata } from "next";
import Image from "next/image";
import SocialLinks from "@/components/Sociallinks";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn more about Hassani Khadidja — her story, skills, and what drives her as a developer.",
};

const timeline = [
  {
    year: "2022",
    emoji: "🎓",
    title: "Started CS Degree",
    desc: "Enrolled in Computer Science, fell in love with web development from day one.",
  },
  {
    year: "2023",
    emoji: "💻",
    title: "First Freelance Project",
    desc: "Built a full e-commerce site for a local bakery using React and Stripe.",
  },
  {
    year: "2024",
    emoji: "🚀",
    title: "Open-Source Contribution",
    desc: "Contributed to Petal UI and maintained my own npm component library.",
  },
  {
    year: "2025",
    emoji: "🌸",
    title: "Now",
    desc: "Looking for exciting opportunities to grow and build meaningful products.",
  },
];

const values = [
  { emoji: "🎨", label: "Design matters", desc: "Great code deserves great visuals." },
  { emoji: "♿", label: "Accessibility first", desc: "Everyone deserves the web." },
  { emoji: "📚", label: "Always learning", desc: "Curiosity is my superpower." },
  { emoji: "🤝", label: "Collaboration", desc: "Best work happens together." },
];

export default function AboutPage() {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800;900&family=Pacifico&display=swap');

        .about-page { font-family: 'Nunito', sans-serif; }

        /* ── Hero banner ── */
        .about-hero {
          min-height: 55vh;
          display: flex;
          align-items: center;
          background: linear-gradient(160deg, #fff0f8, #ffd6f0, #f4d8ff);
          padding: 7rem 2rem 4rem;
          position: relative;
          overflow: hidden;
        }

        .about-hero-blob {
          position: absolute;
          border-radius: 50%;
          filter: blur(70px);
          opacity: 0.35;
          pointer-events: none;
        }

        .about-hero-inner {
          max-width: 1100px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 4rem;
          align-items: center;
          position: relative;
          z-index: 2;
          width: 100%;
        }

        .about-heading {
          font-family: 'Pacifico', cursive;
          font-size: clamp(2.4rem, 5vw, 3.5rem);
          background: linear-gradient(135deg, #ff6eb4, #d060c0, #8040b8);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          margin-bottom: 1.2rem;
        }

        .about-lead {
          font-size: 1.05rem;
          color: #8a5070;
          line-height: 1.8;
          font-weight: 600;
          max-width: 480px;
          margin-bottom: 1.8rem;
        }

        .about-lead strong { color: #d04090; }

        .about-image-wrap {
          display: flex;
          justify-content: center;
          position: relative;
        }

        .about-image-card {
          width: 300px;
          height: 360px;
          border-radius: 30px;
          background: linear-gradient(135deg, #ffe0f4, #f4d0ff);
          border: 2px solid rgba(255,182,215,0.4);
          box-shadow: 0 20px 60px rgba(255,110,180,0.2);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 8rem;
          line-height: 1;
          position: relative;
          overflow: hidden;
        }

        .about-image-card::after {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(180deg, transparent 50%, rgba(255,110,180,0.08));
        }

        .about-sticker {
          position: absolute;
          font-size: 2rem;
          background: white;
          border-radius: 50%;
          width: 60px;
          height: 60px;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 6px 20px rgba(255,110,180,0.25);
          animation: floatSt 4s ease-in-out infinite;
        }

        .about-sticker-1 { top: -15px; right: -15px; animation-delay: 0s; }
        .about-sticker-2 { bottom: 30px; left: -18px; animation-delay: -1.8s; }

        @keyframes floatSt {
          0%,100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-10px) rotate(8deg); }
        }

        /* ── Values ── */
        .about-values {
          padding: 5rem 2rem;
          background: #fff8fc;
        }

        .about-values-inner { max-width: 1100px; margin: 0 auto; }

        .values-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 1.4rem;
          margin-top: 3rem;
        }

        .value-card {
          background: white;
          border-radius: 22px;
          border: 1.5px solid rgba(255,182,215,0.35);
          padding: 1.8rem 1.4rem;
          text-align: center;
          box-shadow: 0 3px 14px rgba(255,150,190,0.08);
          transition: all 0.3s cubic-bezier(0.34,1.56,0.64,1);
        }

        .value-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 16px 40px rgba(255,110,180,0.2);
        }

        .value-emoji { font-size: 2.4rem; margin-bottom: 0.7rem; }
        .value-label { font-size: 0.95rem; font-weight: 900; color: #2d1a30; margin-bottom: 0.4rem; }
        .value-desc  { font-size: 0.8rem; color: #9a6080; font-weight: 600; line-height: 1.6; }

        /* ── Timeline ── */
        .about-timeline {
          padding: 5rem 2rem;
          background: linear-gradient(180deg, #fff0f8, #fce8ff);
        }

        .about-timeline-inner { max-width: 680px; margin: 0 auto; }

        .timeline-list {
          position: relative;
          margin-top: 3rem;
          padding-left: 2.5rem;
        }

        .timeline-list::before {
          content: '';
          position: absolute;
          left: 11px;
          top: 0;
          bottom: 0;
          width: 2.5px;
          background: linear-gradient(to bottom, #ff6eb4, #d060c0, #b050d0);
          border-radius: 9999px;
        }

        .timeline-item {
          position: relative;
          padding: 0 0 2.4rem 1.4rem;
        }

        .timeline-item:last-child { padding-bottom: 0; }

        .timeline-dot {
          position: absolute;
          left: -2.1rem;
          top: 2px;
          width: 26px;
          height: 26px;
          border-radius: 50%;
          background: linear-gradient(135deg, #ff6eb4, #d060c0);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.85rem;
          box-shadow: 0 3px 12px rgba(255,110,180,0.4);
          border: 3px solid #fff0f8;
        }

        .timeline-year {
          font-size: 0.72rem;
          font-weight: 900;
          text-transform: uppercase;
          letter-spacing: 0.8px;
          color: #c040a0;
          margin-bottom: 0.25rem;
        }

        .timeline-title {
          font-size: 1.05rem;
          font-weight: 900;
          color: #2d1a30;
          margin-bottom: 0.35rem;
        }

        .timeline-desc {
          font-size: 0.875rem;
          color: #9a6080;
          font-weight: 600;
          line-height: 1.65;
        }

        /* Section shared */
        .section-eyebrow {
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
          margin-bottom: 0.8rem;
        }

        .section-heading {
          font-family: 'Pacifico', cursive;
          font-size: clamp(1.9rem, 3.5vw, 2.5rem);
          background: linear-gradient(135deg, #ff6eb4, #d060c0, #b050d0);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          margin-bottom: 0.5rem;
        }

        .section-sub { color: #b07090; font-weight: 600; font-size: 0.95rem; }

        .btn-primary {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          background: linear-gradient(135deg, #ff6eb4, #d060c0, #b050d0);
          color: white;
          font-family: 'Nunito', sans-serif;
          font-size: 0.9rem;
          font-weight: 800;
          padding: 0.75rem 1.8rem;
          border-radius: 9999px;
          text-decoration: none;
          box-shadow: 0 6px 24px rgba(255,110,180,0.4);
          transition: all 0.3s ease;
        }

        .btn-primary:hover {
          transform: translateY(-3px);
          box-shadow: 0 12px 32px rgba(255,110,180,0.52);
        }

        @media (max-width: 768px) {
          .about-hero-inner { grid-template-columns: 1fr; text-align: center; }
          .about-image-wrap { order: -1; }
          .about-lead { margin: 0 auto 1.8rem; }
          .values-grid { grid-template-columns: repeat(2, 1fr); }
        }

        @media (max-width: 480px) {
          .values-grid { grid-template-columns: 1fr; }
          .about-image-card { width: 240px; height: 290px; font-size: 6rem; }
        }
      `}</style>

      <div className="about-page">
        {/* ── Hero ── */}
        <section className="about-hero">
          <div
            className="about-hero-blob"
            style={{ width: 400, height: 400, background: "radial-gradient(#ffb6d9,#ff80c0)", top: -100, left: -100 }}
          />
          <div
            className="about-hero-blob"
            style={{ width: 300, height: 300, background: "radial-gradient(#e8b4ff,#d070f0)", bottom: -60, right: -60 }}
          />

          <div className="about-hero-inner">
            <div>
              <p className="section-eyebrow">🌸 Nice to meet you</p>
              <h1 className="about-heading">About Me</h1>
              <p className="about-lead">
                Hey! I'm <strong>Khadidja</strong>, a Computer Science student and
                self-taught Full-Stack Developer from Algeria. I love turning ideas into
                beautiful, functional web apps — with a passion for{" "}
                <strong>clean code</strong>, thoughtful design, and delightful UX.
              </p>
              <p className="about-lead" style={{ marginBottom: "2rem" }}>
                When I'm not coding, you'll find me sketching UI concepts, reading
                about new web APIs, or watching too many cat videos. 🐱
              </p>
              <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
                <Link href="/contact" className="btn-primary">💌 Get in touch</Link>
                <SocialLinks variant="icons" />
              </div>
            </div>

            <div className="about-image-wrap">
              <div className="about-image-card">
                👩‍💻
                <Image src="/picture.png" alt="Khadidja" fill style={{objectFit:"cover"}} /> 
              </div>
              <div className="about-sticker about-sticker-1">🌸</div>
              <div className="about-sticker about-sticker-2">⭐</div>
            </div>
          </div>
        </section>

        {/* ── Values ── */}
        <section className="about-values">
          <div className="about-values-inner">
            <div style={{ textAlign: "center" }}>
              <p className="section-eyebrow">💜 What I believe in</p>
              <h2 className="section-heading">My Values</h2>
              <p className="section-sub">Principles I build everything around</p>
            </div>
            <div className="values-grid">
              {values.map((v) => (
                <div key={v.label} className="value-card">
                  <div className="value-emoji">{v.emoji}</div>
                  <div className="value-label">{v.label}</div>
                  <div className="value-desc">{v.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Timeline ── */}
        <section className="about-timeline">
          <div className="about-timeline-inner">
            <div style={{ textAlign: "center" }}>
              <p className="section-eyebrow">✨ My journey</p>
              <h2 className="section-heading">Timeline</h2>
              <p className="section-sub">A little history of how I got here</p>
            </div>
            <div className="timeline-list">
              {timeline.map((item) => (
                <div key={item.year} className="timeline-item">
                  <div className="timeline-dot">{item.emoji}</div>
                  <p className="timeline-year">{item.year}</p>
                  <h3 className="timeline-title">{item.title}</h3>
                  <p className="timeline-desc">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
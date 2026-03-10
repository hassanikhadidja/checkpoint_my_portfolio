// app/page.tsx
import type { Metadata } from "next";
import Hero from "@/components/Hero";
import ProjectCard from "../components/Projectcard";
import SocialLinks from "../components/Sociallinks";
import Link from "next/link";
import { featuredProjects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Home",
  description:
    "Welcome to Khadidja's portfolio — Full-Stack Developer specialising in React and Next.js.",
};

export default function HomePage() {
  return (
    <>
      <style>{`
        /* ── Featured Projects Section ─────────────────── */
        .home-featured {
          padding: 5rem 2rem;
          background: linear-gradient(180deg, #ffd6f0 0%, #fff0f8 100%);
          position: relative;
          overflow: hidden;
        }

        .home-featured::before {
          content: '';
          position: absolute;
          inset: 0;
          background-image: radial-gradient(circle, rgba(255,110,180,0.07) 1px, transparent 1px);
          background-size: 28px 28px;
          pointer-events: none;
        }

        .home-featured-inner {
          max-width: 1100px;
          margin: 0 auto;
          position: relative;
          z-index: 1;
        }

        .home-featured-header {
          text-align: center;
          margin-bottom: 3rem;
        }

        .section-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          background: rgba(255,110,180,0.1);
          border: 1.5px solid rgba(255,110,180,0.28);
          color: #c040a0;
          font-size: 0.75rem;
          font-weight: 800;
          padding: 0.3rem 1rem;
          border-radius: 9999px;
          text-transform: uppercase;
          letter-spacing: 0.8px;
          margin-bottom: 0.9rem;
        }

        .section-heading {
          font-family: 'Pacifico', cursive;
          font-size: clamp(1.9rem, 3.5vw, 2.7rem);
          background: linear-gradient(135deg, #ff6eb4, #d060c0, #b050d0);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          margin-bottom: 0.6rem;
        }

        .section-sub {
          color: #b07090;
          font-weight: 600;
          font-size: 1rem;
        }

        .featured-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
          gap: 1.8rem;
        }

        .featured-cta {
          text-align: center;
          margin-top: 2.8rem;
        }

        .btn-outline-pink {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          background: white;
          color: #d050a0;
          font-family: 'Nunito', sans-serif;
          font-size: 0.9rem;
          font-weight: 800;
          padding: 0.75rem 2rem;
          border-radius: 9999px;
          border: 2px solid rgba(255,110,180,0.35);
          text-decoration: none;
          box-shadow: 0 4px 16px rgba(255,110,180,0.12);
          transition: all 0.28s cubic-bezier(0.34,1.56,0.64,1);
          letter-spacing: 0.3px;
        }

        .btn-outline-pink:hover {
          background: linear-gradient(135deg, #ff6eb4, #d060c0);
          color: white;
          border-color: transparent;
          transform: translateY(-3px);
          box-shadow: 0 10px 28px rgba(255,110,180,0.38);
        }

        /* ── Skills Section ────────────────────────────── */
        .home-skills {
          padding: 5rem 2rem;
          background: #fff0f8;
        }

        .home-skills-inner {
          max-width: 1100px;
          margin: 0 auto;
        }

        .skills-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
          gap: 1.4rem;
          margin-top: 3rem;
        }

        .skill-card {
          background: white;
          border-radius: 20px;
          border: 1.5px solid rgba(255,182,215,0.35);
          padding: 1.6rem;
          box-shadow: 0 3px 14px rgba(255,150,190,0.09);
          transition: all 0.3s cubic-bezier(0.34,1.56,0.64,1);
        }

        .skill-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 14px 36px rgba(255,110,180,0.2);
          border-color: rgba(255,110,180,0.42);
        }

        .skill-icon {
          font-size: 2.2rem;
          margin-bottom: 0.9rem;
          line-height: 1;
        }

        .skill-title {
          font-size: 1rem;
          font-weight: 900;
          color: #2d1a30;
          margin-bottom: 0.4rem;
        }

        .skill-desc {
          font-size: 0.82rem;
          color: #9a6080;
          line-height: 1.65;
          font-weight: 600;
        }

        .skill-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 0.4rem;
          margin-top: 0.8rem;
        }

        .skill-tag {
          background: rgba(255,110,180,0.09);
          border: 1px solid rgba(255,110,180,0.22);
          color: #c050a0;
          font-size: 0.7rem;
          font-weight: 800;
          padding: 0.2rem 0.6rem;
          border-radius: 9999px;
        }

        /* ── Connect Section ───────────────────────────── */
        .home-connect {
          padding: 5rem 2rem;
          background: linear-gradient(135deg, #ffe4f4 0%, #f4d8ff 100%);
          text-align: center;
          position: relative;
          overflow: hidden;
        }

        .home-connect::after {
          content: '🌸 ✨ 💜 ✨ 🌸';
          position: absolute;
          bottom: 1.5rem;
          left: 50%;
          transform: translateX(-50%);
          font-size: 1.1rem;
          letter-spacing: 1.2rem;
          opacity: 0.35;
          white-space: nowrap;
        }

        .home-connect-inner {
          max-width: 520px;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1.4rem;
          position: relative;
          z-index: 1;
        }

        .connect-text {
          font-size: 1rem;
          color: #9a6080;
          font-weight: 600;
          line-height: 1.7;
        }

        @media (max-width: 640px) {
          .featured-grid { grid-template-columns: 1fr; }
          .skills-grid { grid-template-columns: 1fr; }
          .home-connect::after { display: none; }
        }
      `}</style>

      {/* ── Hero ── */}
      <Hero />

      {/* ── Featured Projects ── */}
      <section className="home-featured">
        <div className="home-featured-inner">
          <div className="home-featured-header">
            <p className="section-eyebrow">✨ Selected work</p>
            <h2 className="section-heading">Featured Projects</h2>
            <p className="section-sub">A few things I'm proud of 🌸</p>
          </div>

          <div className="featured-grid">
            {featuredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>

          <div className="featured-cta">
            <Link href="/projects" className="btn-outline-pink">
              🌺 See all projects
            </Link>
          </div>
        </div>
      </section>

      {/* ── Skills ── */}
      <section className="home-skills">
        <div className="home-skills-inner">
          <div style={{ textAlign: "center" }}>
            <p className="section-eyebrow">💻 What I work with</p>
            <h2 className="section-heading">Skills & Tools</h2>
            <p className="section-sub">Technologies I love using every day</p>
          </div>

          <div className="skills-grid">
            {[
              {
                icon: "⚛️",
                title: "Frontend",
                desc: "Building polished, accessible UIs with modern frameworks and animation.",
                tags: ["React", "Next.js", "TypeScript", "Tailwind", "Framer Motion"],
              },
              {
                icon: "🛠️",
                title: "Backend",
                desc: "Designing robust REST & GraphQL APIs with clean architecture.",
                tags: ["Node.js", "Express", "PostgreSQL", "MongoDB", "Prisma"],
              },
              {
                icon: "🎨",
                title: "Design",
                desc: "Crafting delightful designs from concept to pixel-perfect implementation.",
                tags: ["Figma", "CSS Modules", "Styled Components", "GSAP"],
              },
              {
                icon: "☁️",
                title: "DevOps & Cloud",
                desc: "Deploying and scaling apps with confidence.",
                tags: ["Vercel", "Docker", "GitHub Actions", "AWS S3"],
              },
            ].map((s) => (
              <div key={s.title} className="skill-card">
                <div className="skill-icon">{s.icon}</div>
                <h3 className="skill-title">{s.title}</h3>
                <p className="skill-desc">{s.desc}</p>
                <div className="skill-tags">
                  {s.tags.map((t) => (
                    <span key={t} className="skill-tag">{t}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Connect ── */}
      <section className="home-connect">
        <div className="home-connect-inner">
          <p className="section-eyebrow">💌 Say hello</p>
          <h2 className="section-heading">Let's work together</h2>
          <p className="connect-text">
            I'm always open to new opportunities, collaborations, or just a friendly
            chat about tech and design. Don't be shy!
          </p>
          <SocialLinks variant="cards" />
          <Link href="/contact" className="btn-outline-pink" style={{ marginTop: "0.5rem" }}>
            ✉️ Send me a message
          </Link>
        </div>
      </section>
    </>
  );
}
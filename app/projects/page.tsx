// app/projects/page.tsx
"use client";

import { useState } from "react";
import ProjectCard from "@/components/Projectcard";
import { projects, categories, type Category } from "@/data/projects";

// Note: Because this page uses client-side state for filtering,
// metadata is defined in a separate layout or via generateMetadata in a
// server wrapper if needed. For a quick solution, set it in the layout.

const categoryLabels: Record<Category, string> = {
  all: "🌸 All",
  web: "🌐 Web",
  mobile: "📱 Mobile",
  design: "🎨 Design",
  other: "✨ Other",
};

export default function ProjectsPage() {
  const [active, setActive] = useState<Category>("all");

  const filtered =
    active === "all" ? projects : projects.filter((p) => p.category === active);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800;900&family=Pacifico&display=swap');

        .projects-page { font-family: 'Nunito', sans-serif; }

        /* ── Banner ── */
        .projects-banner {
          padding: 7rem 2rem 4rem;
          background: linear-gradient(160deg, #fff0f8, #ffd6f0, #f4d8ff);
          text-align: center;
          position: relative;
          overflow: hidden;
        }

        .projects-banner-blob {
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

        .page-sub {
          color: #b07090;
          font-size: 1rem;
          font-weight: 600;
          max-width: 420px;
          margin: 0 auto;
        }

        /* ── Filter bar ── */
        .projects-filter {
          display: flex;
          gap: 0.6rem;
          flex-wrap: wrap;
          justify-content: center;
          margin-top: 2rem;
          padding-bottom: 0.25rem;
        }

        .filter-btn {
          font-family: 'Nunito', sans-serif;
          font-size: 0.82rem;
          font-weight: 800;
          padding: 0.45rem 1.2rem;
          border-radius: 9999px;
          border: 1.5px solid rgba(255,110,180,0.28);
          background: white;
          color: #b07090;
          cursor: pointer;
          transition: all 0.25s cubic-bezier(0.34,1.56,0.64,1);
          letter-spacing: 0.2px;
        }

        .filter-btn:hover {
          border-color: rgba(255,110,180,0.5);
          color: #e0458a;
          transform: translateY(-2px);
          box-shadow: 0 4px 14px rgba(255,110,180,0.15);
        }

        .filter-btn.active {
          background: linear-gradient(135deg, #ff6eb4, #d060c0);
          color: white;
          border-color: transparent;
          box-shadow: 0 5px 18px rgba(255,110,180,0.38);
          transform: translateY(-2px);
        }

        /* ── Grid ── */
        .projects-grid-section {
          padding: 4rem 2rem 5rem;
          background: #fff8fc;
        }

        .projects-grid-inner {
          max-width: 1100px;
          margin: 0 auto;
        }

        .projects-count {
          font-size: 0.82rem;
          font-weight: 700;
          color: #b07090;
          text-align: center;
          margin-bottom: 2rem;
        }

        .projects-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
          gap: 1.8rem;
        }

        .projects-empty {
          text-align: center;
          padding: 4rem;
          color: #c07098;
          font-size: 1rem;
          font-weight: 700;
        }

        .projects-empty-emoji { font-size: 4rem; margin-bottom: 1rem; }

        /* Card enter animation */
        .projects-grid > * {
          animation: cardIn 0.4s cubic-bezier(0.34,1.56,0.64,1) both;
        }

        @keyframes cardIn {
          from { opacity: 0; transform: scale(0.94) translateY(16px); }
          to   { opacity: 1; transform: scale(1) translateY(0); }
        }

        @media (max-width: 640px) {
          .projects-grid { grid-template-columns: 1fr; }
        }
      `}</style>

      <div className="projects-page">
        {/* ── Banner ── */}
        <section className="projects-banner">
          <div
            className="projects-banner-blob"
            style={{ width: 380, height: 380, background: "radial-gradient(#ffb6d9,#ff80c0)", top: -100, left: -80 }}
          />
          <div
            className="projects-banner-blob"
            style={{ width: 280, height: 280, background: "radial-gradient(#e8b4ff,#d070f0)", bottom: -60, right: -60 }}
          />

          <div className="banner-inner">
            <p className="page-eyebrow">✨ My work</p>
            <h1 className="page-heading">Projects</h1>
            <p className="page-sub">
              Things I've built with love, curiosity, and probably too much coffee ☕
            </p>

            {/* Filter buttons */}
            <div className="projects-filter">
              {categories.map((cat) => (
                <button
                  key={cat}
                  className={`filter-btn${active === cat ? " active" : ""}`}
                  onClick={() => setActive(cat)}
                >
                  {categoryLabels[cat]}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* ── Grid ── */}
        <section className="projects-grid-section">
          <div className="projects-grid-inner">
            <p className="projects-count">
              Showing {filtered.length} project{filtered.length !== 1 ? "s" : ""}
            </p>

            {filtered.length > 0 ? (
              <div className="projects-grid">
                {filtered.map((project, i) => (
                  <div key={project.id} style={{ animationDelay: `${i * 0.07}s` }}>
                    <ProjectCard project={project} />
                  </div>
                ))}
              </div>
            ) : (
              <div className="projects-empty">
                <div className="projects-empty-emoji">🌸</div>
                <p>No projects in this category yet — coming soon!</p>
              </div>
            )}
          </div>
        </section>
      </div>
    </>
  );
}
"use client";

import Image from "next/image";
import Link from "next/link";

export interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  tags: string[];
  liveUrl?: string;
  githubUrl?: string;
  featured?: boolean;
  emoji?: string;
}

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800;900&family=Quicksand:wght@500;600;700&display=swap');

        .project-card {
          position: relative;
          background: white;
          border-radius: 24px;
          overflow: hidden;
          border: 1.5px solid rgba(255, 182, 215, 0.35);
          box-shadow: 0 4px 20px rgba(255, 150, 190, 0.1);
          transition: all 0.35s cubic-bezier(0.34, 1.56, 0.64, 1);
          font-family: 'Nunito', sans-serif;
          display: flex;
          flex-direction: column;
        }

        .project-card:hover {
          transform: translateY(-8px) scale(1.01);
          box-shadow: 0 20px 50px rgba(255, 110, 180, 0.22);
          border-color: rgba(255, 110, 180, 0.45);
        }

        .project-card.featured {
          border-color: rgba(255, 110, 180, 0.5);
          background: linear-gradient(180deg, rgba(255, 240, 250, 0.6) 0%, white 30%);
        }

        /* Featured badge */
        .featured-badge {
          position: absolute;
          top: 16px;
          left: 16px;
          z-index: 3;
          background: linear-gradient(135deg, #ff6eb4, #d966b0);
          color: white;
          font-size: 0.7rem;
          font-weight: 800;
          padding: 0.25rem 0.75rem;
          border-radius: 50px;
          letter-spacing: 0.8px;
          text-transform: uppercase;
          box-shadow: 0 3px 12px rgba(255, 110, 180, 0.45);
        }

        /* Image area */
        .card-image-wrap {
          position: relative;
          width: 100%;
          height: 200px;
          overflow: hidden;
          background: linear-gradient(135deg, #ffe8f5, #f8d6ff, #ffd6ec);
          flex-shrink: 0;
        }

        .card-image-emoji {
          position: absolute;
          inset: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 5rem;
          transition: transform 0.4s ease;
        }

        .project-card:hover .card-image-emoji {
          transform: scale(1.15) rotate(6deg);
        }

        .card-image-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(to top, rgba(220, 80, 150, 0.08), transparent);
        }

        /* Shine effect on hover */
        .card-image-wrap::after {
          content: '';
          position: absolute;
          top: -60%;
          left: -60%;
          width: 60%;
          height: 180%;
          background: linear-gradient(
            105deg,
            transparent 40%,
            rgba(255, 255, 255, 0.4) 50%,
            transparent 60%
          );
          transform: skewX(-15deg);
          transition: left 0.5s ease;
          pointer-events: none;
        }

        .project-card:hover .card-image-wrap::after {
          left: 130%;
        }

        /* Card body */
        .card-body {
          padding: 1.4rem 1.4rem 1rem;
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
          flex: 1;
        }

        .card-title {
          font-size: 1.1rem;
          font-weight: 900;
          color: #2d1a30;
          line-height: 1.3;
          margin: 0;
        }

        .card-description {
          font-size: 0.875rem;
          color: #8a5070;
          line-height: 1.7;
          font-weight: 600;
          margin: 0;
          flex: 1;
        }

        /* Tags */
        .card-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 0.4rem;
        }

        .card-tag {
          background: rgba(255, 110, 180, 0.09);
          border: 1px solid rgba(255, 110, 180, 0.22);
          color: #c050a0;
          font-size: 0.72rem;
          font-weight: 800;
          padding: 0.22rem 0.65rem;
          border-radius: 50px;
          letter-spacing: 0.3px;
          transition: all 0.2s ease;
        }

        .card-tag:hover {
          background: rgba(255, 110, 180, 0.18);
          border-color: rgba(255, 110, 180, 0.45);
        }

        /* Footer */
        .card-footer {
          padding: 0 1.4rem 1.4rem;
          display: flex;
          gap: 0.65rem;
        }

        .card-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          text-decoration: none;
          font-size: 0.8rem;
          font-weight: 800;
          padding: 0.5rem 1.1rem;
          border-radius: 50px;
          transition: all 0.25s ease;
          font-family: 'Nunito', sans-serif;
          letter-spacing: 0.2px;
        }

        .card-btn-primary {
          background: linear-gradient(135deg, #ff6eb4, #d060c0);
          color: white;
          box-shadow: 0 4px 14px rgba(255, 110, 180, 0.35);
        }

        .card-btn-primary:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 22px rgba(255, 110, 180, 0.5);
        }

        .card-btn-secondary {
          background: white;
          color: #c050a0;
          border: 1.5px solid rgba(255, 110, 180, 0.28);
        }

        .card-btn-secondary:hover {
          border-color: #ff6eb4;
          background: rgba(255, 110, 180, 0.06);
          transform: translateY(-2px);
        }

        /* Decorative corner */
        .card-deco-corner {
          position: absolute;
          bottom: 0;
          right: 0;
          width: 60px;
          height: 60px;
          pointer-events: none;
          opacity: 0.07;
          background: radial-gradient(circle at bottom right, #ff6eb4, transparent 70%);
        }
      `}</style>

      <article className={`project-card${project.featured ? " featured" : ""}`}>
        {project.featured && (
          <span className="featured-badge">⭐ Featured</span>
        )}

        {/* Image / preview area */}
        <div className="card-image-wrap">
          {project.image && project.image !== "" ? (
            <Image
              src={project.image}
              alt={project.title}
              fill
              style={{ objectFit: "cover" }}
            />
          ) : (
            <div className="card-image-emoji">
              {project.emoji || "🌸"}
            </div>
          )}
          <div className="card-image-overlay" />
        </div>

        {/* Body */}
        <div className="card-body">
          <h3 className="card-title">{project.title}</h3>
          <p className="card-description">{project.description}</p>

          <div className="card-tags">
            {project.tags.map((tag) => (
              <span key={tag} className="card-tag">
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Footer links */}
        {(project.liveUrl || project.githubUrl) && (
          <div className="card-footer">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="card-btn card-btn-primary"
              >
                🌐 Live Demo
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="card-btn card-btn-secondary"
              >
                🐱 GitHub
              </a>
            )}
          </div>
        )}

        <div className="card-deco-corner" />
      </article>
    </>
  );
}
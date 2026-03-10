"use client";

interface SocialLink {
  label: string;
  href: string;
  icon: string;
  color: string;
}

const socialLinks: SocialLink[] = [
  {
    label: "GitHub",
    href: "https://github.com/hassanikhadidja",
    icon: "🐱",
    color: "#2d1a30",
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/hassanikhadidja",
    icon: "💼",
    color: "#0a66c2",
  },
  {
    label: "Twitter / X",
    href: "https://twitter.com/hassanikhadidja",
    icon: "🐦",
    color: "#1d9bf0",
  },
  {
    label: "Email",
    href: "mailto:khadidja@example.com",
    icon: "💌",
    color: "#e0458a",
  },
];

interface SocialLinksProps {
  variant?: "icons" | "pills" | "cards";
  className?: string;
}

export default function SocialLinks({
  variant = "pills",
  className = "",
}: SocialLinksProps) {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@700;800&display=swap');

        .social-links-wrap {
          display: flex;
          align-items: center;
          gap: 0.6rem;
          flex-wrap: wrap;
          font-family: 'Nunito', sans-serif;
        }

        /* ── ICONS variant ── */
        .social-links-wrap.icons .social-item {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 44px;
          height: 44px;
          border-radius: 50%;
          background: white;
          border: 1.5px solid rgba(255, 182, 215, 0.4);
          font-size: 1.3rem;
          text-decoration: none;
          box-shadow: 0 3px 12px rgba(255, 150, 190, 0.12);
          transition: all 0.28s cubic-bezier(0.34, 1.56, 0.64, 1);
        }

        .social-links-wrap.icons .social-item:hover {
          transform: translateY(-4px) scale(1.12);
          box-shadow: 0 10px 26px rgba(255, 110, 180, 0.3);
          border-color: rgba(255, 110, 180, 0.5);
          background: linear-gradient(135deg, #fff0fa, #ffd6f0);
        }

        /* ── PILLS variant ── */
        .social-links-wrap.pills .social-item {
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          padding: 0.4rem 1rem;
          border-radius: 50px;
          background: white;
          border: 1.5px solid rgba(255, 182, 215, 0.35);
          color: #8a5070;
          font-size: 0.82rem;
          font-weight: 800;
          text-decoration: none;
          box-shadow: 0 2px 10px rgba(255, 150, 190, 0.1);
          transition: all 0.28s cubic-bezier(0.34, 1.56, 0.64, 1);
          letter-spacing: 0.2px;
        }

        .social-links-wrap.pills .social-item:hover {
          background: linear-gradient(135deg, #ff6eb4, #d060c0);
          color: white;
          border-color: transparent;
          transform: translateY(-3px);
          box-shadow: 0 8px 22px rgba(255, 110, 180, 0.38);
        }

        .social-links-wrap.pills .social-icon {
          font-size: 1rem;
          transition: transform 0.2s ease;
        }

        .social-links-wrap.pills .social-item:hover .social-icon {
          transform: scale(1.25) rotate(-8deg);
        }

        /* ── CARDS variant ── */
        .social-links-wrap.cards {
          gap: 0.8rem;
        }

        .social-links-wrap.cards .social-item {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.35rem;
          padding: 1rem 1.2rem;
          border-radius: 20px;
          background: white;
          border: 1.5px solid rgba(255, 182, 215, 0.35);
          color: #8a5070;
          font-size: 0.78rem;
          font-weight: 800;
          text-decoration: none;
          box-shadow: 0 3px 14px rgba(255, 150, 190, 0.1);
          transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
          min-width: 72px;
          letter-spacing: 0.2px;
        }

        .social-links-wrap.cards .social-item:hover {
          transform: translateY(-6px) scale(1.05);
          box-shadow: 0 14px 32px rgba(255, 110, 180, 0.28);
          border-color: rgba(255, 110, 180, 0.45);
          background: linear-gradient(160deg, #fff0fa, #ffd6f0);
          color: #c040a0;
        }

        .social-links-wrap.cards .social-icon {
          font-size: 1.6rem;
          transition: transform 0.25s ease;
          line-height: 1;
        }

        .social-links-wrap.cards .social-item:hover .social-icon {
          transform: scale(1.2) rotate(-5deg);
        }

        .sr-only {
          position: absolute;
          width: 1px;
          height: 1px;
          padding: 0;
          margin: -1px;
          overflow: hidden;
          clip: rect(0, 0, 0, 0);
          white-space: nowrap;
          border-width: 0;
        }
      `}</style>

      <div className={`social-links-wrap ${variant} ${className}`}>
        {socialLinks.map((link) => (
          <a
            key={link.label}
            href={link.href}
            target={link.href.startsWith("mailto") ? undefined : "_blank"}
            rel={link.href.startsWith("mailto") ? undefined : "noopener noreferrer"}
            className="social-item"
            title={link.label}
          >
            <span className="social-icon" aria-hidden="true">
              {link.icon}
            </span>
            {variant !== "icons" && (
              <span>{link.label}</span>
            )}
            {variant === "icons" && (
              <span className="sr-only">{link.label}</span>
            )}
          </a>
        ))}
      </div>
    </>
  );
}
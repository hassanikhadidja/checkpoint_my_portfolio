"use client";

import Link from "next/link";
import SocialLinks from "../components/Sociallinks";

const footerLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800;900&family=Pacifico&display=swap');

        .footer {
          position: relative;
          overflow: hidden;
          background: linear-gradient(160deg, #fff0f8 0%, #fce4f7 50%, #f8d6ff 100%);
          border-top: 1.5px solid rgba(255, 182, 215, 0.4);
          font-family: 'Nunito', sans-serif;
          padding: 3.5rem 2rem 2rem;
        }

        /* Top decorative wave */
        .footer-wave {
          position: absolute;
          top: -1px;
          left: 0;
          right: 0;
          height: 40px;
          pointer-events: none;
        }

        /* Background blobs */
        .footer-blob {
          position: absolute;
          border-radius: 50%;
          filter: blur(50px);
          opacity: 0.25;
          pointer-events: none;
        }

        .footer-blob-1 {
          width: 300px;
          height: 300px;
          background: radial-gradient(circle, #ffb6d9, #ff80c0);
          bottom: -80px;
          left: -80px;
        }

        .footer-blob-2 {
          width: 250px;
          height: 250px;
          background: radial-gradient(circle, #e8b4ff, #d070f0);
          top: -60px;
          right: -60px;
        }

        .footer-inner {
          max-width: 1100px;
          margin: 0 auto;
          position: relative;
          z-index: 2;
          display: grid;
          grid-template-columns: 1.4fr 1fr 1fr;
          gap: 3rem;
        }

        /* Brand column */
        .footer-brand { display: flex; flex-direction: column; gap: 1rem; }

        .footer-logo {
          font-family: 'Pacifico', cursive;
          font-size: 1.6rem;
          background: linear-gradient(135deg, #ff6eb4, #d060c0, #a040c8);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          text-decoration: none;
          display: flex;
          align-items: center;
          gap: 0.4rem;
        }

        .footer-tagline {
          font-size: 0.875rem;
          color: #9a607a;
          line-height: 1.7;
          font-weight: 600;
          max-width: 240px;
        }

        .footer-tagline strong {
          color: #d04090;
        }

        /* Nav column */
        .footer-nav-title,
        .footer-contact-title {
          font-size: 0.78rem;
          font-weight: 900;
          color: #d04090;
          text-transform: uppercase;
          letter-spacing: 1.2px;
          margin-bottom: 0.6rem;
        }

        .footer-nav-list {
          list-style: none;
          padding: 0;
          margin: 0;
          display: flex;
          flex-direction: column;
          gap: 0.45rem;
        }

        .footer-nav-link {
          text-decoration: none;
          color: #9a607a;
          font-size: 0.875rem;
          font-weight: 700;
          display: inline-flex;
          align-items: center;
          gap: 0.35rem;
          transition: all 0.2s ease;
        }

        .footer-nav-link::before {
          content: '✿';
          font-size: 0.65rem;
          opacity: 0;
          transform: translateX(-6px);
          transition: all 0.2s ease;
        }

        .footer-nav-link:hover {
          color: #e0458a;
          transform: translateX(4px);
        }

        .footer-nav-link:hover::before {
          opacity: 1;
          transform: translateX(0);
        }

        /* Contact column */
        .footer-contact { display: flex; flex-direction: column; gap: 0.8rem; }

        .footer-contact-email {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          font-size: 0.85rem;
          font-weight: 700;
          color: #9a607a;
          text-decoration: none;
          transition: color 0.2s ease;
        }

        .footer-contact-email:hover {
          color: #e0458a;
        }

        /* Bottom bar */
        .footer-bottom {
          max-width: 1100px;
          margin: 2.5rem auto 0;
          padding-top: 1.5rem;
          border-top: 1px solid rgba(255, 182, 215, 0.3);
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 0.8rem;
          position: relative;
          z-index: 2;
        }

        .footer-copyright {
          font-size: 0.8rem;
          color: #b07090;
          font-weight: 700;
          display: flex;
          align-items: center;
          gap: 0.3rem;
        }

        .footer-heart {
          display: inline-block;
          color: #e0458a;
          animation: heartbeat 1.4s ease-in-out infinite;
        }

        @keyframes heartbeat {
          0%, 100% { transform: scale(1); }
          14% { transform: scale(1.3); }
          28% { transform: scale(1); }
          42% { transform: scale(1.15); }
          70% { transform: scale(1); }
        }

        .footer-made-with {
          font-size: 0.78rem;
          color: #b07090;
          font-weight: 700;
        }

        /* Decorative top flowers */
        .footer-deco-row {
          display: flex;
          justify-content: center;
          gap: 1.2rem;
          margin-bottom: 2.5rem;
          font-size: 1.1rem;
          opacity: 0.55;
          position: relative;
          z-index: 2;
        }

        @media (max-width: 768px) {
          .footer-inner {
            grid-template-columns: 1fr 1fr;
            gap: 2rem;
          }
          .footer-brand { grid-column: 1 / -1; }
          .footer-bottom { justify-content: center; text-align: center; }
        }

        @media (max-width: 480px) {
          .footer-inner { grid-template-columns: 1fr; }
        }
      `}</style>

      <footer className="footer">
        <div className="footer-blob footer-blob-1" />
        <div className="footer-blob footer-blob-2" />

        {/* Decorative row */}
        <div className="footer-deco-row">
          {["🌸", "✿", "🌷", "✨", "💜", "✿", "🌸"].map((d, i) => (
            <span key={i}>{d}</span>
          ))}
        </div>

        <div className="footer-inner">
          {/* Brand */}
          <div className="footer-brand">
            <Link href="/" className="footer-logo">
              <span>✿</span>
              khadidja
            </Link>
            <p className="footer-tagline">
              Building <strong>beautiful web experiences</strong> with passion,
              creativity, and a whole lot of pink. 🌸
            </p>
            <SocialLinks variant="icons" />
          </div>

          {/* Navigation */}
          <div>
            <p className="footer-nav-title">Pages</p>
            <ul className="footer-nav-list">
              {footerLinks.map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} className="footer-nav-link">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="footer-contact">
            <p className="footer-contact-title">Get In Touch</p>
            <a
              href="mailto:khadidja@example.com"
              className="footer-contact-email"
            >
              💌 khadidja@example.com
            </a>
            <a
              href="https://github.com/hassanikhadidja"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-contact-email"
            >
              🐱 github/hassanikhadidja
            </a>
            <a
              href="https://linkedin.com/in/hassanikhadidja"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-contact-email"
            >
              💼 linkedin/hassanikhadidja
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="footer-bottom">
          <p className="footer-copyright">
            © {year} Hassani Khadidja{" "}
            <span className="footer-heart">♥</span>{" "}
            All rights reserved
          </p>
          <p className="footer-made-with">
            Made with 💖 using Next.js & lots of pink
          </p>
        </div>
      </footer>
    </>
  );
}
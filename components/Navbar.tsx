"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navLinks = [
  { href: "/", label: "Home", emoji: "🏠" },
  { href: "/about", label: "About", emoji: "🌸" },
  { href: "/projects", label: "Projects", emoji: "✨" },
  { href: "/contact", label: "Contact", emoji: "💌" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800&family=Pacifico&display=swap');

        .navbar {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 100;
          padding: 0 2rem;
          height: 70px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          transition: all 0.4s ease;
          font-family: 'Nunito', sans-serif;
        }

        .navbar.scrolled {
          background: rgba(255, 240, 248, 0.85);
          backdrop-filter: blur(16px);
          box-shadow: 0 4px 24px rgba(255, 150, 190, 0.18);
          border-bottom: 1.5px solid rgba(255, 182, 215, 0.35);
        }

        .navbar-logo {
          font-family: 'Pacifico', cursive;
          font-size: 1.5rem;
          background: linear-gradient(135deg, #ff6eb4, #ff9ed2, #c86dd7);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          text-decoration: none;
          letter-spacing: 0.5px;
          display: flex;
          align-items: center;
          gap: 0.4rem;
        }

        .logo-star {
          font-size: 1.1rem;
          animation: twinkle 2s ease-in-out infinite;
          display: inline-block;
        }

        @keyframes twinkle {
          0%, 100% { transform: scale(1) rotate(0deg); opacity: 1; }
          50% { transform: scale(1.25) rotate(15deg); opacity: 0.8; }
        }

        .nav-links {
          display: flex;
          align-items: center;
          gap: 0.25rem;
          list-style: none;
          margin: 0;
          padding: 0;
        }

        .nav-link {
          text-decoration: none;
          color: #b05090;
          font-weight: 700;
          font-size: 0.9rem;
          padding: 0.45rem 1rem;
          border-radius: 50px;
          display: flex;
          align-items: center;
          gap: 0.35rem;
          transition: all 0.25s ease;
          position: relative;
          letter-spacing: 0.3px;
        }

        .nav-link:hover {
          color: #e0458a;
          background: rgba(255, 110, 180, 0.12);
          transform: translateY(-1px);
        }

        .nav-link.active {
          color: #fff;
          background: linear-gradient(135deg, #ff6eb4, #d966b0);
          box-shadow: 0 4px 14px rgba(255, 110, 180, 0.4);
        }

        .nav-link-emoji {
          font-size: 0.85rem;
          transition: transform 0.25s ease;
        }

        .nav-link:hover .nav-link-emoji {
          transform: scale(1.3) rotate(-5deg);
        }

        .burger {
          display: none;
          flex-direction: column;
          gap: 5px;
          cursor: pointer;
          padding: 6px;
          background: none;
          border: none;
        }

        .burger span {
          display: block;
          width: 24px;
          height: 2.5px;
          border-radius: 4px;
          background: #e0458a;
          transition: all 0.3s ease;
        }

        .burger.open span:nth-child(1) { transform: translateY(7.5px) rotate(45deg); }
        .burger.open span:nth-child(2) { opacity: 0; transform: scaleX(0); }
        .burger.open span:nth-child(3) { transform: translateY(-7.5px) rotate(-45deg); }

        .mobile-menu {
          display: none;
          position: fixed;
          top: 70px;
          left: 0;
          right: 0;
          background: rgba(255, 240, 248, 0.97);
          backdrop-filter: blur(20px);
          padding: 1rem 1.5rem 1.5rem;
          border-bottom: 1.5px solid rgba(255, 182, 215, 0.4);
          box-shadow: 0 12px 32px rgba(255, 150, 190, 0.2);
          flex-direction: column;
          gap: 0.4rem;
          z-index: 99;
        }

        .mobile-menu.open { display: flex; }

        .mobile-nav-link {
          text-decoration: none;
          color: #b05090;
          font-weight: 700;
          font-size: 1rem;
          padding: 0.7rem 1.2rem;
          border-radius: 16px;
          display: flex;
          align-items: center;
          gap: 0.6rem;
          transition: all 0.2s ease;
        }

        .mobile-nav-link:hover,
        .mobile-nav-link.active {
          background: linear-gradient(135deg, #ff6eb4, #d966b0);
          color: white;
        }

        @media (max-width: 640px) {
          .nav-links { display: none; }
          .burger { display: flex; }
        }

        .navbar-deco {
          position: absolute;
          pointer-events: none;
          font-size: 1.1rem;
          opacity: 0.4;
          animation: floatDeco 4s ease-in-out infinite;
        }

        @keyframes floatDeco {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-6px); }
        }
      `}</style>

      <nav className={`navbar${scrolled ? " scrolled" : ""}`}>
        <Link href="/" className="navbar-logo">
          <span className="logo-star">✿</span>
          khadidja
        </Link>

        <ul className="nav-links">
          {navLinks.map(({ href, label, emoji }) => (
            <li key={href}>
              <Link
                href={href}
                className={`nav-link${pathname === href ? " active" : ""}`}
              >
                <span className="nav-link-emoji">{emoji}</span>
                {label}
              </Link>
            </li>
          ))}
        </ul>

        <button
          className={`burger${menuOpen ? " open" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span />
          <span />
          <span />
        </button>
      </nav>

      <div className={`mobile-menu${menuOpen ? " open" : ""}`}>
        {navLinks.map(({ href, label, emoji }) => (
          <Link
            key={href}
            href={href}
            className={`mobile-nav-link${pathname === href ? " active" : ""}`}
            onClick={() => setMenuOpen(false)}
          >
            {emoji} {label}
          </Link>
        ))}
      </div>
    </>
  );
}
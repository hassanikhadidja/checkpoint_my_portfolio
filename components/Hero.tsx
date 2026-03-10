"use client";

import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800;900&family=Pacifico&family=Quicksand:wght@500;600;700&display=swap');

        .hero-section {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
          overflow: hidden;
          padding: 6rem 2rem 4rem;
          background: linear-gradient(160deg, #fff0f8 0%, #ffe4f4 40%, #ffd6f0 70%, #fce8ff 100%);
          font-family: 'Nunito', sans-serif;
        }

        /* Decorative blobs */
        .blob {
          position: absolute;
          border-radius: 50%;
          filter: blur(60px);
          opacity: 0.45;
          pointer-events: none;
          animation: blobDrift 8s ease-in-out infinite alternate;
        }
        .blob-1 {
          width: 420px; height: 420px;
          background: radial-gradient(circle, #ffb6d9, #ff80c0);
          top: -100px; left: -120px;
          animation-delay: 0s;
        }
        .blob-2 {
          width: 320px; height: 320px;
          background: radial-gradient(circle, #e8b4ff, #d070f0);
          bottom: -60px; right: -80px;
          animation-delay: -3s;
        }
        .blob-3 {
          width: 200px; height: 200px;
          background: radial-gradient(circle, #ffd6e8, #ffaad4);
          top: 40%; left: 55%;
          animation-delay: -5s;
        }
        @keyframes blobDrift {
          0% { transform: translate(0, 0) scale(1); }
          100% { transform: translate(30px, 20px) scale(1.08); }
        }

        /* Floating decorations */
        .floating-deco {
          position: absolute;
          pointer-events: none;
          font-size: 1.5rem;
          animation: floatUp 5s ease-in-out infinite;
          opacity: 0.7;
        }
        .deco-1 { top: 15%; left: 8%; animation-delay: 0s; font-size: 2rem; }
        .deco-2 { top: 25%; right: 10%; animation-delay: -1.5s; font-size: 1.2rem; }
        .deco-3 { bottom: 28%; left: 12%; animation-delay: -2.5s; font-size: 1.4rem; }
        .deco-4 { top: 60%; right: 7%; animation-delay: -0.8s; font-size: 1.8rem; }
        .deco-5 { bottom: 18%; right: 22%; animation-delay: -3.5s; font-size: 1.1rem; }
        .deco-6 { top: 8%; right: 30%; animation-delay: -2s; font-size: 1.3rem; }

        @keyframes floatUp {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          33% { transform: translateY(-12px) rotate(5deg); }
          66% { transform: translateY(-6px) rotate(-3deg); }
        }

        .hero-container {
          max-width: 1100px;
          width: 100%;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 4rem;
          align-items: center;
          position: relative;
          z-index: 2;
        }

        .hero-text { display: flex; flex-direction: column; gap: 1.4rem; }

        .hero-badge {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          background: rgba(255, 110, 180, 0.12);
          border: 1.5px solid rgba(255, 110, 180, 0.35);
          color: #c0408a;
          font-size: 0.82rem;
          font-weight: 700;
          padding: 0.35rem 1rem;
          border-radius: 50px;
          width: fit-content;
          letter-spacing: 0.5px;
          text-transform: uppercase;
          animation: fadeSlideUp 0.6s ease both;
        }

        .hero-greeting {
          font-family: 'Pacifico', cursive;
          font-size: clamp(2.6rem, 5vw, 4rem);
          line-height: 1.15;
          background: linear-gradient(135deg, #ff4da6 0%, #e040b0 40%, #b040d0 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          animation: fadeSlideUp 0.6s 0.1s ease both;
        }

        .hero-name {
          display: block;
          font-family: 'Pacifico', cursive;
          font-size: clamp(2rem, 4vw, 3rem);
          background: linear-gradient(135deg, #c040c0, #8040d0, #6060e0);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .hero-tagline {
          font-size: 1.05rem;
          color: #8a5070;
          line-height: 1.75;
          font-weight: 600;
          max-width: 440px;
          animation: fadeSlideUp 0.6s 0.2s ease both;
        }

        .hero-tagline strong {
          color: #d04090;
          font-weight: 800;
        }

        .hero-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
          animation: fadeSlideUp 0.6s 0.3s ease both;
        }

        .hero-tag {
          background: white;
          border: 1.5px solid rgba(255, 110, 180, 0.3);
          color: #c050a0;
          font-size: 0.8rem;
          font-weight: 700;
          padding: 0.3rem 0.85rem;
          border-radius: 50px;
          box-shadow: 0 2px 8px rgba(255, 110, 180, 0.1);
          transition: all 0.2s ease;
        }

        .hero-tag:hover {
          background: linear-gradient(135deg, #ff6eb4, #d966b0);
          color: white;
          border-color: transparent;
          transform: translateY(-2px);
          box-shadow: 0 6px 18px rgba(255, 110, 180, 0.35);
        }

        .hero-cta {
          display: flex;
          gap: 1rem;
          flex-wrap: wrap;
          animation: fadeSlideUp 0.6s 0.4s ease both;
        }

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
          border-radius: 50px;
          text-decoration: none;
          box-shadow: 0 6px 24px rgba(255, 110, 180, 0.45);
          transition: all 0.3s ease;
          letter-spacing: 0.3px;
        }

        .btn-primary:hover {
          transform: translateY(-3px);
          box-shadow: 0 12px 32px rgba(255, 110, 180, 0.55);
        }

        .btn-secondary {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          background: white;
          color: #d050a0;
          font-family: 'Nunito', sans-serif;
          font-size: 0.9rem;
          font-weight: 800;
          padding: 0.75rem 1.8rem;
          border-radius: 50px;
          text-decoration: none;
          border: 2px solid rgba(255, 110, 180, 0.3);
          transition: all 0.3s ease;
          box-shadow: 0 4px 16px rgba(255, 110, 180, 0.12);
        }

        .btn-secondary:hover {
          border-color: #ff6eb4;
          background: rgba(255, 110, 180, 0.06);
          transform: translateY(-3px);
          box-shadow: 0 8px 24px rgba(255, 110, 180, 0.22);
        }

        /* Profile image */
        .hero-image-wrap {
          display: flex;
          justify-content: center;
          align-items: center;
          position: relative;
          animation: fadeSlideRight 0.7s 0.2s ease both;
        }

        .image-outer-ring {
          position: relative;
          width: 320px;
          height: 320px;
        }

        .image-outer-ring::before {
          content: '';
          position: absolute;
          inset: -12px;
          border-radius: 50%;
          background: conic-gradient(from 0deg, #ff6eb4, #d966b0, #b050d0, #ff6eb4);
          animation: spinRing 6s linear infinite;
          opacity: 0.6;
        }

        @keyframes spinRing {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        .image-inner {
          position: absolute;
          inset: 6px;
          border-radius: 50%;
          background: linear-gradient(135deg, #ffe0f4, #ffd0ee);
          overflow: hidden;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .profile-emoji {
          font-size: 7rem;
          line-height: 1;
          animation: floatUp 4s ease-in-out infinite;
        }

        .image-sticker {
          position: absolute;
          font-size: 1.8rem;
          background: white;
          border-radius: 50%;
          width: 52px;
          height: 52px;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 4px 16px rgba(255, 110, 180, 0.3);
          animation: floatUp 3.5s ease-in-out infinite;
        }

        .sticker-1 { top: 0; right: 10px; animation-delay: 0s; }
        .sticker-2 { bottom: 20px; left: 0px; animation-delay: -1.5s; }
        .sticker-3 { top: 50%; right: -10px; animation-delay: -2.8s; font-size: 1.4rem; width: 44px; height: 44px; }

        /* Stats row */
        .hero-stats {
          display: flex;
          gap: 1.5rem;
          animation: fadeSlideUp 0.6s 0.5s ease both;
        }

        .stat-item {
          display: flex;
          flex-direction: column;
          gap: 0.1rem;
        }

        .stat-num {
          font-size: 1.4rem;
          font-weight: 900;
          color: #d04090;
          font-family: 'Pacifico', cursive;
        }

        .stat-label {
          font-size: 0.72rem;
          font-weight: 700;
          color: #b07090;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .stat-divider {
          width: 1px;
          background: rgba(255, 110, 180, 0.2);
          align-self: stretch;
          margin: 4px 0;
        }

        @keyframes fadeSlideUp {
          from { opacity: 0; transform: translateY(24px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes fadeSlideRight {
          from { opacity: 0; transform: translateX(32px); }
          to { opacity: 1; transform: translateX(0); }
        }

        @media (max-width: 768px) {
          .hero-container {
            grid-template-columns: 1fr;
            gap: 2.5rem;
            text-align: center;
          }
          .hero-image-wrap { order: -1; }
          .image-outer-ring { width: 240px; height: 240px; }
          .profile-emoji { font-size: 5.5rem; }
          .hero-badge, .hero-cta, .hero-stats, .hero-tags { justify-content: center; }
          .hero-tagline { margin: 0 auto; }
          .btn-primary, .btn-secondary { font-size: 0.85rem; padding: 0.65rem 1.4rem; }
        }
      `}</style>

      <section className="hero-section">
        {/* Background blobs */}
        <div className="blob blob-1" />
        <div className="blob blob-2" />
        <div className="blob blob-3" />

        {/* Floating decorations */}
        <span className="floating-deco deco-1">🌸</span>
        <span className="floating-deco deco-2">⭐</span>
        <span className="floating-deco deco-3">🦋</span>
        <span className="floating-deco deco-4">💖</span>
        <span className="floating-deco deco-5">✨</span>
        <span className="floating-deco deco-6">🌷</span>

        <div className="hero-container">
          {/* Text side */}
          <div className="hero-text">
            <span className="hero-badge">✿ Portfolio 2025 ✿</span>

            <h1 className="hero-greeting">
              Hi, I'm
              <span className="hero-name"> Khadidja!</span>
            </h1>

            <p className="hero-tagline">
              A passionate <strong>Full-Stack Developer</strong> who loves
              crafting beautiful & functional web experiences with care,
              creativity, and a sprinkle of ✨ magic.
            </p>

            <div className="hero-tags">
              {["React", "Next.js", "TypeScript", "Node.js", "UI/UX"].map((tag) => (
                <span key={tag} className="hero-tag">
                  {tag}
                </span>
              ))}
            </div>

            <div className="hero-stats">
              <div className="stat-item">
                <span className="stat-num">15+</span>
                <span className="stat-label">Projects</span>
              </div>
              <div className="stat-divider" />
              <div className="stat-item">
                <span className="stat-num">2+</span>
                <span className="stat-label">Years Exp.</span>
              </div>
              <div className="stat-divider" />
              <div className="stat-item">
                <span className="stat-num">∞</span>
                <span className="stat-label">Passion</span>
              </div>
            </div>

            <div className="hero-cta">
              <Link href="/projects" className="btn-primary">
                ✨ View My Work
              </Link>
              <Link href="/contact" className="btn-secondary">
                💌 Say Hello
              </Link>
            </div>
          </div>

          {/* Image side */}
          <div className="hero-image-wrap">
            <div className="image-outer-ring">
              <div className="image-inner">
                {/* Replace with actual <Image> once profile.jpg is added */}
                <span className="profile-emoji">👩‍💻</span>
              </div>

              <div className="image-sticker sticker-1">🌸</div>
              <div className="image-sticker sticker-2">💜</div>
              <div className="image-sticker sticker-3">⭐</div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
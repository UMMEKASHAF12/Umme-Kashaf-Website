import { useState, useEffect, memo } from "react";
import newkashafImg from "./assets/PP2-02.jpg";

import client1 from "./assets/Jacob Img.jpg";
import client2 from "./assets/Imama.jpg";
import client3 from "./assets/GeraldImg.jpg";
import client4 from "./assets/Hera.jpg";
import client5 from "./assets/Brian Img.jpg";
import client6 from "./assets/Ruben Img.jpg";

import cisco from "./assets/cisco.png";
import forbes from "./assets/Forbes.png";
import dropbox from "./assets/dropbox.png";
import splunk from "./assets/splunk.png";
import netapp from "./assets/netapp.png";

const clientAvatars = [client1, client2, client3, client4, client5, client6];

const topBrands = [
  { name: "CISCO", logo: cisco, h: 24, w: 96, scale: 1 },
  { name: "FORBES", logo: forbes, h: 22, w: 100, scale: 1 },
  { name: "DROPBOX", logo: dropbox, h: 42, w: 170, scale: 1.55 },
  { name: "SPLUNK", logo: splunk, h: 24, w: 106, scale: 1 },
  { name: "NETAPP", logo: netapp, h: 34, w: 135, scale: 1.12 },
  { name: "MICHELIN", logo: null, h: 24, w: 110, scale: 1 },
];

const flags = [
  { code: "pk", name: "Pakistan" },
  { code: "us", name: "USA" },
  { code: "gb", name: "UK" },
  { code: "de", name: "Germany" },
  { code: "ae", name: "UAE" },
  { code: "sa", name: "Saudi Arabia" },
];

const CALENDLY = "https://calendly.com/ummekashafofficial/new-meeting";

function scrollToId(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export default memo(function HeroSection() {
  const [navScrolled, setNavScrolled] = useState(false);

  useEffect(() => {
    document.title = "Umme Kashaf | Presence Pro: LinkedIn profile and content, done for you";
    let link = document.querySelector("link[rel~='icon']");
    if (!link) {
      link = document.createElement("link");
      link.rel = "icon";
      document.head.appendChild(link);
    }
    link.href = newkashafImg;
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const next = window.scrollY > 40;
      setNavScrolled((prev) => (prev === next ? prev : next));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <style>{`
        :root {
          --cherry-red: #8E1825;
          --columbia-blue: #C8D9EC;
          --butter-yellow: #FFEDAD;
          --dark-chocolate: #3D2722;
          --espresso: #1C110E;
          --espresso-2: #26170F;
          --cream: #FFF7E6;
          --ruby: #C42A3B;
        }

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }
        html, body {
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
          background: var(--espresso);
          color: var(--cream);
          overflow-x: hidden;
        }

        .cormorant-italic {
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-style: italic;
          font-weight: 700;
          color: var(--butter-yellow);
        }

        /* NAV */
        .nav {
          position: fixed; top: 0; left: 0; right: 0; z-index: 999;
          display: flex; justify-content: center; align-items: center;
          padding: 12px 24px; gap: 12px; max-width: 100vw;
        }
        .nav.scrolled {
          background: #1C110E;
          box-shadow: 0 4px 16px rgba(0, 0, 0, 0.4);
          padding: 8px 16px;
        }
        .nav-links {
          display: flex; align-items: center;
          background: #26170F;
          border: 1px solid rgba(255, 237, 173, 0.25);
          border-radius: 999px; padding: 8px 20px; gap: 16px;
        }
        .nav-links a {
          color: var(--cream); font-size: 0.82rem; font-weight: 600;
          white-space: nowrap; cursor: pointer; text-decoration: none;
        }
        .nav-links a:hover { color: var(--butter-yellow); }
        .nav-cta {
          display: inline-flex; align-items: center; gap: 8px;
          background: var(--butter-yellow); color: var(--espresso);
          border-radius: 999px; padding: 6px 16px 6px 6px;
          font-size: 0.8rem; font-weight: 800; text-decoration: none;
          white-space: nowrap; flex-shrink: 0;
        }
        .nav-avatar {
          width: 26px; height: 26px; border-radius: 50%;
          object-fit: cover; border: 1.5px solid var(--espresso);
        }
        .page-top-spacer { height: 75px; }

        /* HERO */
        .hero-outer {
          position: relative; margin: 0 12px; min-height: 530px;
          border: 1px solid rgba(255, 237, 173, 0.22); border-radius: 24px;
          overflow: hidden; display: flex; align-items: center; justify-content: center;
          background: linear-gradient(180deg, var(--espresso-2), var(--espresso));
        }
        .hero-center {
          position: relative; z-index: 5; text-align: center;
          max-width: 740px; width: 100%; padding: 44px 16px;
          display: flex; flex-direction: column; align-items: center;
        }
        .social-proof {
          display: flex; align-items: center; justify-content: center;
          gap: 10px; margin-bottom: 22px;
        }
        .avatar-stack { display: flex; align-items: center; }
        .avatar-stack img {
          width: 34px; height: 34px; border-radius: 50%;
          border: 2px solid var(--butter-yellow); margin-left: -10px; object-fit: cover;
        }
        .avatar-stack img:first-child { margin-left: 0; }
        .proof-label { font-size: 0.78rem; color: var(--columbia-blue); font-weight: 600; }

        .hero-headline {
          font-size: clamp(2rem, 4.4vw, 3.4rem);
          font-weight: 800; line-height: 1.14; letter-spacing: -0.02em;
          color: var(--cream); margin-bottom: 16px;
        }
        .hero-subdescription {
          font-size: clamp(0.95rem, 1.8vw, 1.08rem);
          color: var(--columbia-blue); line-height: 1.65;
          margin-bottom: 24px; max-width: 620px;
        }

        .flags-row {
          display: flex; align-items: center; justify-content: center;
          gap: 10px; margin-bottom: 26px; flex-wrap: wrap;
        }
        .flag-item { display: flex; flex-direction: column; align-items: center; gap: 2px; }
        .flag-img { width: 30px; height: 18px; border-radius: 2px; object-fit: cover; display: block; }
        .flag-name { font-size: 0.48rem; color: var(--columbia-blue); font-weight: 700; }

        .cta-container { display: flex; flex-direction: column; align-items: center; gap: 10px; }
        .hero-cta {
          display: inline-flex; align-items: center; justify-content: center; gap: 12px;
          background: var(--butter-yellow); color: var(--espresso);
          border-radius: 999px; padding: 13px 14px 13px 30px;
          font-size: 0.98rem; font-weight: 800; text-decoration: none;
          border: none; cursor: pointer; font-family: inherit;
        }
        .arrow-circle {
          width: 32px; height: 32px; background: var(--cherry-red);
          border-radius: 50%; display: flex; align-items: center; justify-content: center;
        }
        .arrow-circle svg {
          width: 14px; height: 14px; stroke: var(--butter-yellow);
          fill: none; stroke-width: 2.5; stroke-linecap: round; stroke-linejoin: round;
        }
        .secondary-link {
          background: none; border: none; font-family: inherit;
          color: var(--columbia-blue); font-size: 0.84rem; font-weight: 600;
          text-decoration: underline; text-underline-offset: 3px; cursor: pointer;
        }

        /* STATIC LOGOS - BALANCED SIZE & WHITE */
        .logos-section { background: var(--espresso); }
        .logos-caption {
          text-align: center; font-size: 0.76rem; color: var(--columbia-blue);
          font-weight: 600; padding: 22px 20px 16px;
          border-top: 1px solid rgba(255, 237, 173, 0.15);
        }
        .brands-row {
          display: flex; align-items: center; justify-content: center;
          flex-wrap: wrap; gap: 20px 48px; padding: 6px 24px 32px;
          max-width: 1000px; margin: 0 auto;
        }
        .brand-item {
          display: inline-flex; align-items: center; justify-content: center;
          min-width: 84px; height: 38px;
        }
        .brand-item img {
          object-fit: contain;
          filter: brightness(0) invert(1);
          opacity: 0.92;
          display: block;
        }
        .brand-text {
          font-size: 1rem;
          font-weight: 800;
          letter-spacing: 0.08em;
          color: #FFFFFF;
          opacity: 0.92;
          line-height: 24px;
          white-space: nowrap;
        }

        @media (max-width: 820px) {
          .hero-center { max-width: 100%; padding: 32px 14px; }
          .hero-outer { min-height: 380px; }
          .nav { flex-wrap: wrap; padding: 8px 12px; justify-content: space-between; }
          .nav-links {
            order: 2; width: 100%; overflow-x: auto; justify-content: flex-start;
            padding: 6px 12px; gap: 12px; margin-top: 4px;
          }
          .nav-links::-webkit-scrollbar { display: none; }
          .nav-cta { order: 1; padding: 5px 12px 5px 5px; font-size: 0.75rem; }
          .page-top-spacer { height: 100px; }
          .brands-row { gap: 18px 28px; }
        }
      `}</style>

      <nav className={`nav ${navScrolled ? "scrolled" : ""}`}>
        <div className="nav-links">
          <a onClick={() => scrollToId("quiz-section")}>Gap quiz</a>
          <a onClick={() => scrollToId("projects-section")}>Proof</a>
          <a onClick={() => scrollToId("packages-section")}>Presence Pro</a>
          <a onClick={() => scrollToId("testimonials-section")}>Reviews</a>
          <a onClick={() => scrollToId("faqs-section")}>FAQ</a>
        </div>
        <a href={CALENDLY} target="_blank" rel="noopener noreferrer" className="nav-cta">
          <img src={newkashafImg} alt="Umme Kashaf" className="nav-avatar" />
          <span>Book 1:1 Call Here</span>
        </a>
      </nav>

      <div className="page-top-spacer" />

      <div className="hero-outer">
        <div className="hero-center">
          <div className="social-proof">
            <div className="avatar-stack">
              {clientAvatars.map((src, i) => (
                <img key={i} src={src} alt="Client" width="34" height="34" />
              ))}
            </div>
            <div className="proof-label">Trusted by 70+ clients Worldwide</div>
          </div>

          <h1 className="hero-headline">
            <span className="cormorant-italic">Your expertise deserves</span> better than a quiet LinkedIn.
          </h1>

          <p className="hero-subdescription">
            I rebuild your profile and write your posts in your voice, so the right people start conversations with you. Done for you in 60 days.
          </p>

          <div className="flags-row">
            {flags.map((f) => (
              <div key={f.code} className="flag-item">
                <img
                  className="flag-img"
                  src={`https://flagcdn.com/w80/${f.code}.png`}
                  alt={f.name}
                  title={f.name}
                  width="30"
                  height="18"
                />
                <span className="flag-name">{f.name}</span>
              </div>
            ))}
          </div>

          <div className="cta-container">
            <a href={CALENDLY} target="_blank" rel="noopener noreferrer" className="hero-cta">
              Get your 60-day Presence Pro
              <span className="arrow-circle" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <line x1="7" y1="17" x2="17" y2="7" />
                  <polyline points="7 7 17 7 17 17" />
                </svg>
              </span>
            </a>
            <button className="secondary-link" onClick={() => scrollToId("quiz-section")}>
              Not ready? Take the free Gap Check quiz.
            </button>
          </div>
        </div>
      </div>

      <div className="logos-section">
        <p className="logos-caption">Clients have worked at</p>
        <div className="brands-row">
          {topBrands.map((brand) => (
            <div key={brand.name} className="brand-item">
              {brand.logo ? (
                <img
                  src={brand.logo}
                  alt={brand.name}
                  style={{
                    height: `${brand.h}px`,
                    maxWidth: `${brand.w}px`,
                    width: "auto",
                    transform: brand.scale !== 1 ? `scale(${brand.scale})` : undefined,
                  }}
                  onError={(e) => {
                    e.target.style.display = "none";
                    if (e.target.nextSibling) e.target.nextSibling.style.display = "inline-block";
                  }}
                />
              ) : null}
              <span className="brand-text" style={{ display: brand.logo ? "none" : "inline-block" }}>
                {brand.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </>
  );
});
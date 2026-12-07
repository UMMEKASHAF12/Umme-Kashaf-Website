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
  { name: "CISCO", logo: cisco, h: 20, w: 88, scale: 1 },
  { name: "FORBES", logo: forbes, h: 18, w: 92, scale: 1 },
  { name: "DROPBOX", logo: dropbox, h: 32, w: 136, scale: 1.3 },
  { name: "SPLUNK", logo: splunk, h: 20, w: 96, scale: 1 },
  { name: "NETAPP", logo: netapp, h: 26, w: 112, scale: 1.05 },
  { name: "MICHELIN", logo: null, h: 20, w: 100, scale: 1 },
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

function scrollToId(e, id) {
  if (e) e.preventDefault();
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  } else {
    window.location.hash = `#${id}`;
  }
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
    const id = window.location.hash.slice(1);
    if (!id) return;
    let tries = 0;
    const timer = setInterval(() => {
      const el = document.getElementById(id);
      tries += 1;
      if (el || tries > 25) {
        clearInterval(timer);
        if (el) {
          el.scrollIntoView({ block: "start" });
          setTimeout(() => el.scrollIntoView({ block: "start" }), 700);
        }
      }
    }, 150);
    return () => clearInterval(timer);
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
        html { scroll-behavior: smooth; font-size: 15px; }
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

        section[id] { scroll-margin-top: 72px; }
        /* NAV */
        .nav {
          position: fixed; top: 0; left: 0; right: 0; z-index: 999;
          display: flex; justify-content: center; align-items: center;
          padding: 10px 20px; gap: 10px; max-width: 100vw;
          transition: background-color 0.2s ease, padding 0.2s ease;
        }
        .nav.scrolled {
          background: rgba(28, 17, 14, 0.96);
          box-shadow: 0 4px 16px rgba(0, 0, 0, 0.4);
          padding: 8px 16px;
        }
        .nav-links {
          display: flex; align-items: center;
          background: #26170F;
          border: 1px solid rgba(255, 237, 173, 0.25);
          border-radius: 999px; padding: 6px 18px; gap: 16px;
        }
        .nav-links a {
          color: var(--cream); font-size: 0.8rem; font-weight: 600;
          white-space: nowrap; cursor: pointer; text-decoration: none;
        }
        .nav-links a:hover { color: var(--butter-yellow); }
        .nav-cta {
          display: inline-flex; align-items: center; gap: 8px;
          background: var(--butter-yellow); color: var(--espresso);
          border-radius: 999px; padding: 5px 14px 5px 5px;
          font-size: 0.78rem; font-weight: 800; text-decoration: none;
          white-space: nowrap; flex-shrink: 0;
        }
        .nav-avatar {
          width: 24px; height: 24px; border-radius: 50%;
          object-fit: cover; border: 1.5px solid var(--espresso);
        }
        .page-top-spacer { height: 0; }

        /* HERO */
        .hero-outer {
          position: relative; width: 100%; box-sizing: border-box;
          min-height: clamp(460px, 72vh, 700px); padding-top: 64px;
          border: none; border-radius: 0;
          overflow: hidden; display: flex; align-items: center; justify-content: center;
          background: linear-gradient(180deg, var(--espresso-2), var(--espresso));
        }
        .hero-center {
          position: relative; z-index: 5; text-align: center;
          max-width: 760px; width: 100%; padding: 34px 20px;
          display: flex; flex-direction: column; align-items: center;
        }
        .social-proof {
          display: flex; align-items: center; justify-content: center;
          gap: 10px; margin-bottom: 16px;
        }
        .avatar-stack { display: flex; align-items: center; }
        .avatar-stack img {
          width: 30px; height: 30px; border-radius: 50%;
          border: 2px solid var(--butter-yellow); margin-left: -8px; object-fit: cover;
        }
        .avatar-stack img:first-child { margin-left: 0; }
        .proof-label { font-size: 0.78rem; color: var(--columbia-blue); font-weight: 600; }

        .hero-headline {
          font-size: clamp(1.75rem, 3.6vw, 3rem);
          font-weight: 800; line-height: 1.15; letter-spacing: -0.02em;
          color: var(--cream); margin-bottom: 12px;
        }
        .hero-subdescription {
          font-size: clamp(0.9rem, 1.3vw, 0.98rem);
          color: var(--columbia-blue); line-height: 1.6;
          margin-bottom: 18px; max-width: 560px;
        }

        .flags-row {
          display: flex; align-items: center; justify-content: center;
          gap: 10px; margin-bottom: 20px; flex-wrap: wrap;
        }
        .flag-item { display: flex; flex-direction: column; align-items: center; gap: 3px; }
        .flag-img { width: 26px; height: 16px; border-radius: 2px; object-fit: cover; display: block; }
        .flag-name { font-size: 0.56rem; color: var(--columbia-blue); font-weight: 700; }

        .cta-container { display: flex; flex-direction: column; align-items: center; gap: 8px; }
        .hero-cta {
          display: inline-flex; align-items: center; justify-content: center; gap: 10px;
          background: var(--butter-yellow); color: var(--espresso);
          border-radius: 999px; padding: 10px 12px 10px 24px;
          font-size: 0.9rem; font-weight: 800; text-decoration: none;
          border: none; cursor: pointer; font-family: inherit;
          transition: transform 0.15s ease, background-color 0.15s ease;
        }
        .hero-cta:hover { transform: translateY(-1px); background: #FFFDF2; }
        .arrow-circle {
          width: 26px; height: 26px; background: var(--cherry-red);
          border-radius: 50%; display: flex; align-items: center; justify-content: center;
        }
        .arrow-circle svg {
          width: 12px; height: 12px; stroke: var(--butter-yellow);
          fill: none; stroke-width: 2.5; stroke-linecap: round; stroke-linejoin: round;
        }
        .secondary-link {
          background: none; border: none; font-family: inherit;
          color: var(--columbia-blue); font-size: 0.82rem; font-weight: 600;
          text-decoration: underline; text-underline-offset: 3px; cursor: pointer;
        }
        .secondary-link:hover { color: var(--butter-yellow); }

        /* STATIC LOGOS - BALANCED SIZE & WHITE */
        .logos-section { background: var(--espresso); }
        .logos-caption {
          text-align: center; font-size: 0.76rem; color: var(--columbia-blue);
          font-weight: 600; padding: 18px 20px 12px;
          border-top: 1px solid rgba(255, 237, 173, 0.15);
        }
        .brands-row {
          display: flex; align-items: center; justify-content: center;
          flex-wrap: wrap; gap: 16px 40px; padding: 4px 24px 26px;
          max-width: 960px; margin: 0 auto;
        }
        .brand-item {
          display: inline-flex; align-items: center; justify-content: center;
          min-width: 76px; height: 32px;
        }
        .brand-item img {
          object-fit: contain;
          filter: brightness(0) invert(1);
          opacity: 0.92;
          display: block;
        }
        .brand-text {
          font-size: 0.92rem;
          font-weight: 800;
          letter-spacing: 0.08em;
          color: #FFFFFF;
          opacity: 0.92;
          line-height: 20px;
          white-space: nowrap;
        }

        @media (max-width: 820px) {
          .hero-center { max-width: 100%; padding: 28px 14px; }
          .hero-outer { min-height: 420px; padding-top: 92px; }
          .nav { flex-wrap: wrap; padding: 8px 12px; justify-content: space-between; }
          .nav-links {
            order: 2; width: 100%; overflow-x: auto; justify-content: flex-start;
            padding: 6px 12px; gap: 12px; margin-top: 4px;
          }
          .nav-links::-webkit-scrollbar { display: none; }
          .nav-cta { order: 1; padding: 5px 12px 5px 5px; font-size: 0.74rem; }
          .page-top-spacer { height: 0; }
          .brands-row { gap: 14px 24px; }
        }
      `}</style>

      <nav className={`nav ${navScrolled ? "scrolled" : ""}`}>
        <div className="nav-links">
          <a href="#projects-section" onClick={(e) => scrollToId(e, "projects-section")}>Proof</a>
          <a href="#testimonials-section" onClick={(e) => scrollToId(e, "testimonials-section")}>Reviews</a>
          <a href="#stranger-test-quiz" onClick={(e) => scrollToId(e, "stranger-test-quiz")}>Gap quiz</a>
          <a href="#packages-section" onClick={(e) => scrollToId(e, "packages-section")}>Presence Pro</a>
          <a href="#final-section" onClick={(e) => scrollToId(e, "final-section")}>Free Gap Check</a>
          <a href="#faqs-section" onClick={(e) => scrollToId(e, "faqs-section")}>FAQ</a>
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
                <img key={i} src={src} alt="Client" width="30" height="30" />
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
                  width="26"
                  height="16"
                />
                <span className="flag-name">{f.name}</span>
              </div>
            ))}
          </div>

          <div className="cta-container">
            <a
              href="#packages-section"
              onClick={(e) => scrollToId(e, "packages-section")}
              className="hero-cta"
            >
              Get your 60-day Presence Pro
              <span className="arrow-circle" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <line x1="7" y1="17" x2="17" y2="7" />
                  <polyline points="7 7 17 7 17 17" />
                </svg>
              </span>
            </a>
            <button
              type="button"
              className="secondary-link"
              onClick={(e) => scrollToId(e, "stranger-test-quiz")}
            >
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

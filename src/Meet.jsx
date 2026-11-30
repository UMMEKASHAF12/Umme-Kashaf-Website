import React, { memo } from "react";
import ummePic from "./assets/PP2-02.jpg";

const CALENDLY = "https://calendly.com/ummekashafofficial/new-meeting";
const LINKEDIN_URL = "https://www.linkedin.com/in/ummekashafofficial/";

export default memo(function MeetSection() {
  return (
    <>
      <style>{`
        .meet-section {
          background-color: #1C110E;
          padding: 96px 24px;
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
          border-top: 1px solid rgba(142,24,37,0.3);
          border-bottom: 1px solid rgba(142,24,37,0.3);
          overflow: hidden;
          contain: layout style;
        }

        .meet-container {
          max-width: 1100px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 1.2fr 0.8fr;
          gap: 48px;
          align-items: center;
        }

        .meet-content {
          text-align: left;
        }

        .meet-tag {
          display: inline-block;
          font-family: monospace;
          font-size: 0.76rem;
          font-weight: 700;
          color: var(--butter-yellow, #FFEDAD);
          background: var(--cherry-red, #8E1825);
          padding: 5px 14px;
          border-radius: 999px;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          margin-bottom: 18px;
        }

        .meet-title {
          color: var(--cream, #FFF7E6);
          font-size: clamp(2.1rem, 4vw, 3.1rem);
          font-weight: 900;
          line-height: 1.15;
          margin: 0 0 24px;
          letter-spacing: -0.02em;
        }

        .meet-title span {
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-style: italic;
          font-weight: 700;
          color: var(--butter-yellow, #FFEDAD);
        }

        .meet-story {
          display: flex;
          flex-direction: column;
          gap: 16px;
          color: #E3EEF9;
          font-size: 1.02rem;
          line-height: 1.65;
          margin-bottom: 34px;
        }

        .meet-story p {
          margin: 0;
        }

        .meet-highlight {
          color: var(--butter-yellow, #FFEDAD);
          font-weight: 700;
        }

        .meet-actions {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 14px;
        }

        .meet-primary-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          background: var(--butter-yellow, #FFEDAD);
          color: #1C110E;
          padding: 15px 28px;
          border-radius: 999px;
          font-size: 0.98rem;
          font-weight: 800;
          text-decoration: none;
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.38);
          transition: transform 0.15s ease, background-color 0.15s ease;
        }

        .meet-primary-btn:hover {
          transform: translateY(-2px);
          background-color: #FFFDF2;
        }

        .meet-secondary-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          background: #2A1A17;
          border: 1.5px solid rgba(255, 237, 173, 0.25);
          color: var(--cream, #FFF7E6);
          padding: 13px 20px;
          border-radius: 999px;
          font-size: 0.9rem;
          font-weight: 700;
          text-decoration: none;
          transition: border-color 0.15s ease, background-color 0.15s ease;
        }

        .meet-secondary-btn:hover {
          background: rgba(142, 24, 37, 0.35);
          border-color: var(--butter-yellow, #FFEDAD);
          color: var(--butter-yellow, #FFEDAD);
        }

        .meet-secondary-btn svg {
          width: 16px;
          height: 16px;
          fill: currentColor;
          flex-shrink: 0;
        }

        .meet-image-wrapper {
          position: relative;
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .meet-image-card {
          width: 100%;
          max-width: 400px;
          aspect-ratio: 1 / 1;
          border-radius: 24px;
          overflow: hidden;
          background: #2A1A17;
          border: 2px solid rgba(255, 237, 173, 0.25);
          box-shadow: 0 18px 42px rgba(0, 0, 0, 0.52);
        }

        .meet-image-card img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        @media (max-width: 900px) {
          .meet-section {
            padding: 64px 16px;
          }
          .meet-container {
            grid-template-columns: 1fr;
            text-align: center;
            gap: 36px;
          }
          .meet-content {
            text-align: center;
          }
          .meet-story {
            font-size: 1rem;
            line-height: 1.68;
            margin-bottom: 28px;
          }
          .meet-actions {
            flex-direction: column;
            align-items: center;
            gap: 12px;
          }
          .meet-primary-btn {
            width: 100%;
            max-width: 360px;
            font-size: 0.96rem;
            padding: 14px 24px;
          }
          .meet-secondary-btn {
            font-size: 0.88rem;
            padding: 11px 18px;
          }
        }
      `}</style>

      <section className="meet-section" id="meet-umme">
        <div className="meet-container">
          <div className="meet-content">
            <span className="meet-tag">// FOUNDER STORY</span>
            <h2 className="meet-title">
              Meet <span>Umme</span>
            </h2>

            <div className="meet-story">
              <p>
                I fix LinkedIn profiles and content that don’t sound like the expert behind them. I’m Umme Kashaf, based in Pakistan, and I’ve worked on 70+ client profiles and visual setups.
              </p>
              <p>
                I started in design in 2023 and made my first LinkedIn banner in 2024. A sharp banner looked great on its own.
              </p>
              <p>
                Soon I kept seeing the same gap: a fresh banner on a profile that didn’t match the founder’s own site, with no consistent posts behind it.
              </p>
              <p>
                Clients kept asking me: <span className="meet-highlight">“Can you also write and design the posts? I just don’t have the time.”</span>
              </p>
              <p>
                So I built <span className="meet-highlight">Presence Pro</span> one person, one system. I start from your site and your words, rebuild your profile, and produce posts around a short brief and your quick approval.
              </p>
              <p>
                I’m taking on a small number of new clients <span className="meet-highlight">in December</span> so each one gets direct, hands-on attention.
              </p>
            </div>

            <div className="meet-actions">
              <a
                href={CALENDLY}
                target="_blank"
                rel="noopener noreferrer"
                className="meet-primary-btn"
              >
                Book a free 30-min profile call →
              </a>

              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="meet-secondary-btn"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
                Connect on LinkedIn
              </a>
            </div>
          </div>

          <div className="meet-image-wrapper">
            <div className="meet-image-card">
              <img src={ummePic} alt="Umme Kashaf" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
});
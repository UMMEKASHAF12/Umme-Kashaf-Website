import React, { memo } from "react";

// Apne Whop checkout links yahan paste karein
const WHOP_PRO_URL = "https://whop.com/checkout/plan_5Mg0SqNa9u9uI";
const WHOP_START_URL = "https://whop.com/checkout/plan_dY6neovjHhmAP";
const WHOP_START_SPLIT_URL = "https://whop.com/checkout/plan_YGVUPLbXSS9EY";
const WHOP_PRO_SPLIT_URL = "https://whop.com/checkout/plan_rShCcXa5SJ9FH";

export default memo(function ClosingSection() {
  const handleGapCheck = (e) => {
    e.preventDefault();
    const target =
      document.getElementById("final-section") ||
      document.getElementById("quiz-section");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      window.location.hash = "#final-section";
    }
  };

  return (
    <>
      <style>{`
        .closing-section {
          background-color: #1C110E;
          position: relative;
          padding: 110px 24px 130px;
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
          overflow: hidden;
          text-align: center;
          border-top: 1px solid rgba(142,24,37,0.35);
          contain: layout style;
        }

        .closing-section::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 50%;
          transform: translateX(-50%);
          width: 800px;
          height: 340px;
          background: radial-gradient(circle, rgba(255, 237, 173, 0.12) 0%, rgba(28, 17, 14, 0) 70%);
          pointer-events: none;
          z-index: 1;
        }

        .closing-container {
          position: relative;
          z-index: 2;
          max-width: 780px;
          margin: 0 auto;
        }

        .closing-tag {
          display: inline-block;
          font-size: 0.75rem;
          font-weight: 800;
          color: var(--butter-yellow, #FFEDAD);
          background: var(--cherry-red, #8E1825);
          padding: 5px 15px;
          border-radius: 999px;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          margin-bottom: 20px;
        }

        .closing-title {
          color: var(--cream, #FFF7E6);
          font-size: clamp(2.1rem, 4.4vw, 3.25rem);
          font-weight: 900;
          line-height: 1.16;
          margin: 0 auto 18px;
          letter-spacing: -0.02em;
          max-width: 720px;
        }

        .closing-subtitle {
          color: #E3EEF9;
          font-size: 1.06rem;
          line-height: 1.6;
          margin: 0 auto 34px;
          max-width: 620px;
        }

        .closing-btn-group {
          display: flex;
          align-items: center;
          justify-content: center;
          flex-wrap: wrap;
          gap: 14px;
        }

        .closing-btn-primary {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          background-color: var(--butter-yellow, #FFEDAD);
          color: #1C110E;
          font-size: 1rem;
          font-weight: 800;
          padding: 16px 32px;
          border-radius: 999px;
          text-decoration: none;
          box-shadow: 0 8px 26px rgba(255, 237, 173, 0.22);
          transition: transform 0.15s ease, background-color 0.15s ease;
        }

        .closing-btn-primary:hover {
          transform: translateY(-2px);
          background-color: #FFFDF2;
        }

        .closing-btn-secondary {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          background-color: #2A1A17;
          color: var(--cream, #FFF7E6);
          border: 1.5px solid rgba(255, 237, 173, 0.35);
          font-size: 0.96rem;
          font-weight: 800;
          padding: 15px 26px;
          border-radius: 999px;
          text-decoration: none;
          transition: transform 0.15s ease, border-color 0.15s ease, background-color 0.15s ease;
        }

        .closing-btn-secondary:hover {
          transform: translateY(-2px);
          border-color: var(--butter-yellow, #FFEDAD);
          background-color: #3D2722;
        }

        .closing-offer-line {
          display: block;
          margin-top: 18px;
          font-size: 0.96rem;
          color: var(--butter-yellow, #FFEDAD);
          font-weight: 700;
        }

        .closing-note {
          display: block;
          margin-top: 8px;
          font-size: 0.94rem;
          color: #FFF7E6;
          font-weight: 600;
          line-height: 1.55;
        }

        .closing-link-wrap {
          margin-top: 28px;
        }

        .closing-secondary-link {
          color: var(--butter-yellow, #FFEDAD);
          font-size: 0.98rem;
          font-weight: 700;
          text-decoration: underline;
          text-underline-offset: 3px;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          transition: color 0.15s ease;
        }

        .closing-secondary-link:hover {
          color: #FFFDF2;
        }

        @media (max-width: 600px) {
          .closing-section {
            padding: 72px 16px 96px;
          }
          .closing-subtitle {
            font-size: 1rem;
            margin-bottom: 26px;
          }
          .closing-btn-group {
            flex-direction: column;
            gap: 12px;
          }
          .closing-btn-primary,
          .closing-btn-secondary {
            width: 100%;
            max-width: 360px;
            font-size: 0.96rem;
            padding: 15px 24px;
          }
          .closing-offer-line,
          .closing-note,
          .closing-secondary-link {
            font-size: 0.95rem;
          }
        }
      `}</style>

      <section className="closing-section" id="closing-cta">
        <div className="closing-container">
          <span className="closing-tag">The Final Step</span>

          <h2 className="closing-title">
            Make your LinkedIn say what your work already says.
          </h2>

          <p className="closing-subtitle">
            Ready? Get Presence Pro. Not sure yet? Start with a free Gap Check.
          </p>

          <div className="closing-btn-group">
            <a
              href={WHOP_PRO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="closing-btn-primary"
            >
              Get Presence Pro, $599 →
            </a>

            <a
              href={WHOP_START_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="closing-btn-secondary"
            >
              Start with Presence Start, $199
            </a>
          </div>

          <span className="closing-offer-line">
            Prefer to split it? Pay 50% now and 50% later:{" "}
            <a href={WHOP_PRO_SPLIT_URL} target="_blank" rel="noopener noreferrer" style={{ color: "inherit", textDecoration: "underline", textUnderlineOffset: 3, fontWeight: 600 }}>
              Presence Pro (day 40)
            </a>
            {" · "}
            <a href={WHOP_START_SPLIT_URL} target="_blank" rel="noopener noreferrer" style={{ color: "inherit", textDecoration: "underline", textUnderlineOffset: 3, fontWeight: 600 }}>
              Presence Start (3 days)
            </a>
          </span>

          <span className="closing-offer-line">
            December offer, until 31 December.
          </span>
          <span className="closing-note">
            Payment first, then I get to work · 5 founding clients, December offer until 31 Dec
          </span>

          <div className="closing-link-wrap">
            <a
              href="#final-section"
              onClick={handleGapCheck}
              className="closing-secondary-link"
            >
              Not ready? Take the free Gap Check →
            </a>
          </div>
        </div>
      </section>
    </>
  );
});

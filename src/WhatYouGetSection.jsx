import React, { memo } from "react";

const items = [
  {
    step: "01",
    title: "Profile review",
    desc: "I review your profile, your website (if you have one) and your own words first.",
    badge: "Audit & Analysis",
  },
  {
    step: "02",
    title: "New banner, headline, About and Featured section",
    desc: "Complete visual and text overhaul so a visitor understands who you help in seconds.",
    badge: "Profile Overhaul",
  },
  {
    step: "03",
    title: "3 to 4 posts a week for 60 days",
    desc: "Posts crafted in your voice and matched to your visual system, built around what you actually share.",
    badge: "Content OS",
  },
  {
    step: "04",
    title: "Editable design files",
    desc: "Access to your templates and design assets for your ongoing use (subject to any third-party font or stock asset terms).",
    badge: "Templates & Assets",
  },
  {
    step: "05",
    title: "2 revision rounds on every piece",
    desc: "2 rounds of changes on text and visuals.",
    badge: "Refinements",
  },
  {
    step: "06",
    title: "60-day summary and next-step plan",
    desc: "A summary of what went live and a practical plan for the next 60 days.",
    badge: "Next Steps",
  },
];

export default memo(function WhatYouGetSection() {
  const handleStart = (e) => {
    e.preventDefault();
    const target = document.getElementById("packages-section");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      window.location.hash = "#packages-section";
    }
  };

  return (
    <>
      <style>{`
        .wyg-section {
          padding: 96px 20px 110px;
          background: #1C110E;
          display: flex;
          justify-content: center;
          contain: layout style;
        }
        .wyg-container {
          max-width: 900px;
          width: 100%;
          text-align: center;
        }
        .wyg-tag {
          display: inline-block;
          font-size: 0.75rem;
          font-weight: 800;
          color: var(--butter-yellow, #FFEDAD);
          background: var(--cherry-red, #8E1825);
          padding: 5px 15px;
          border-radius: 999px;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          margin-bottom: 16px;
        }
        .wyg-title {
          font-size: clamp(2.1rem, 4vw, 3.1rem);
          font-weight: 900;
          color: var(--butter-yellow, #FFEDAD);
          margin-bottom: 48px;
          letter-spacing: -0.02em;
          line-height: 1.18;
        }

        .wyg-list {
          display: flex;
          flex-direction: column;
          gap: 20px;
          text-align: left;
        }

        .wyg-card {
          background: #26170F;
          border: 1.5px solid rgba(255, 237, 173, 0.22);
          border-radius: 22px;
          padding: 32px 32px;
          box-shadow: 0 10px 28px rgba(0, 0, 0, 0.38);
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 20px;
          transition: transform 0.2s ease, border-color 0.2s ease;
        }

        .wyg-card:hover {
          transform: translateY(-3px);
          border-color: var(--cherry-red, #8E1825);
        }

        .wyg-card-left {
          max-width: 640px;
        }

        .wyg-card-header {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 12px;
          flex-wrap: wrap;
        }

        .wyg-step-num {
          font-size: 0.85rem;
          font-weight: 900;
          color: var(--cherry-red, #8E1825);
          background: var(--butter-yellow, #FFEDAD);
          padding: 3px 10px;
          border-radius: 6px;
        }

        .wyg-card-badge {
          font-size: 0.8rem;
          font-weight: 700;
          color: #FFE48A;
          letter-spacing: 0.05em;
          text-transform: uppercase;
        }

        .wyg-card-title {
          font-size: clamp(1.28rem, 2.2vw, 1.58rem);
          font-weight: 800;
          color: var(--cream, #FFF7E6);
          margin-bottom: 10px;
          line-height: 1.3;
        }

        .wyg-card-desc {
          font-size: 1rem;
          color: #E3EEF9;
          line-height: 1.62;
        }

        .wyg-check-icon {
          width: 48px;
          height: 48px;
          border-radius: 50%;
          background: rgba(142, 24, 37, 0.3);
          border: 1.5px solid var(--cherry-red, #8E1825);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          color: var(--butter-yellow, #FFEDAD);
          font-size: 1.2rem;
          font-weight: 800;
        }

        .wyg-cta-wrap {
          margin-top: 42px;
          display: flex;
          justify-content: center;
        }

        .wyg-cta-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          background: var(--butter-yellow, #FFEDAD);
          color: #1C110E;
          font-size: 1rem;
          font-weight: 800;
          padding: 15px 32px;
          border-radius: 999px;
          text-decoration: none;
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.35);
          transition: transform 0.15s ease, background-color 0.15s ease;
        }

        .wyg-cta-btn:hover {
          transform: translateY(-2px);
          background-color: #FFFDF2;
        }

        @media (max-width: 768px) {
          .wyg-section {
            padding: 64px 16px 80px;
          }
          .wyg-title {
            margin-bottom: 34px;
          }
          .wyg-card {
            padding: 22px 20px;
            flex-direction: column;
            align-items: flex-start;
          }
          .wyg-step-num {
            font-size: 0.86rem;
          }
          .wyg-card-badge {
            font-size: 0.82rem;
          }
          .wyg-card-desc {
            font-size: 1rem;
            line-height: 1.65;
          }
          .wyg-check-icon {
            display: none;
          }
          .wyg-cta-wrap {
            margin-top: 30px;
          }
          .wyg-cta-btn {
            width: 100%;
            max-width: 360px;
            font-size: 0.96rem;
            padding: 14px 24px;
          }
        }
      `}</style>

      <section className="wyg-section" id="what-you-get-section">
        <div className="wyg-container">
          <span className="wyg-tag">Deliverables</span>
          <h2 className="wyg-title">What you get</h2>

          <div className="wyg-list">
            {items.map((item, index) => (
              <div key={index} className="wyg-card">
                <div className="wyg-card-left">
                  <div className="wyg-card-header">
                    <span className="wyg-step-num">{item.step}</span>
                    <span className="wyg-card-badge">{item.badge}</span>
                  </div>
                  <h3 className="wyg-card-title">{item.title}</h3>
                  <p className="wyg-card-desc">{item.desc}</p>
                </div>
                <div className="wyg-check-icon" aria-hidden="true">✓</div>
              </div>
            ))}
          </div>

          <div className="wyg-cta-wrap">
            <a
              href="#packages-section"
              onClick={handleStart}
              className="wyg-cta-btn"
            >
              Start My 60 Days →
            </a>
          </div>
        </div>
      </section>
    </>
  );
});
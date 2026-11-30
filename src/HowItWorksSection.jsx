import React, { memo } from "react";

const CALENDLY = "https://calendly.com/ummekashafofficial/new-meeting";

const steps = [
  {
    days: "Days 1-7",
    title: "Build",
    desc: "I rebuild your profile from scratch: banner, headline, About, Featured, skills, experience."
  },
  {
    days: "Days 8-60",
    title: "Post",
    desc: "3 to 4 posts a week: carousels, cheatsheets and single-image posts, each with a clear hook. You approve, then they go live."
  },
  {
    days: "Throughout",
    title: "Track",
    desc: "I track impressions, your best-performing post and your best-performing format for your niche, and adjust toward what works."
  },
  {
    days: "Day 60",
    title: "Report",
    desc: "You get a summary of what went live and a plan for the next 60 days."
  }
];

export default memo(function HowItWorksSection() {
  return (
    <>
      <style>{`
        .how-it-works-section {
          padding: 90px 20px;
          background: #3D2722;
          display: flex;
          justify-content: center;
          align-items: center;
          border-top: 1px solid rgba(142,24,37,0.3);
          border-bottom: 1px solid rgba(142,24,37,0.3);
          contain: layout style;
        }
        .hiw-container {
          max-width: 1000px;
          width: 100%;
          text-align: center;
        }
        .hiw-tag {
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
        .hiw-title {
          font-size: clamp(2rem, 3.8vw, 3rem);
          font-weight: 900;
          color: var(--butter-yellow, #FFEDAD);
          margin-bottom: 48px;
          letter-spacing: -0.02em;
          line-height: 1.2;
        }

        /* 4 Steps Grid */
        .hiw-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 24px;
          text-align: left;
        }
        .hiw-card {
          background: #2A1A17;
          border: 1.5px solid rgba(142, 24, 37, 0.45);
          border-radius: 20px;
          padding: 34px 28px;
          display: flex;
          flex-direction: column;
          box-shadow: 0 10px 28px rgba(0, 0, 0, 0.35);
          transition: transform 0.2s ease, border-color 0.2s ease;
        }
        .hiw-card:hover {
          transform: translateY(-4px);
          border-color: var(--cherry-red, #8E1825);
        }
        .hiw-badge {
          display: inline-block;
          background: var(--cherry-red, #8E1825);
          color: var(--butter-yellow, #FFEDAD);
          font-size: 0.78rem;
          font-weight: 800;
          padding: 5px 14px;
          border-radius: 999px;
          margin-bottom: 18px;
          width: max-content;
        }
        .hiw-card-title {
          font-size: 1.38rem;
          font-weight: 800;
          color: var(--butter-yellow, #FFEDAD);
          margin-bottom: 12px;
        }
        .hiw-card-desc {
          font-size: 0.98rem;
          color: #E3EEF9;
          line-height: 1.65;
        }

        /* Low Effort Note + CTA */
        .hiw-effort-box {
          margin-top: 32px;
          padding: 18px 24px;
          border-radius: 14px;
          background: rgba(42, 26, 23, 0.75);
          border: 1px solid rgba(255, 237, 173, 0.22);
          font-size: 0.98rem;
          color: #FFF7E6;
          line-height: 1.55;
        }
        .hiw-effort-box strong {
          color: var(--butter-yellow, #FFEDAD);
          font-weight: 800;
        }
        .hiw-cta-wrap {
          margin-top: 30px;
          display: flex;
          justify-content: center;
        }
        .hiw-cta-btn {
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
        .hiw-cta-btn:hover {
          transform: translateY(-2px);
          background-color: #FFFDF2;
        }

        @media (max-width: 900px) {
          .hiw-grid {
            grid-template-columns: 1fr;
            gap: 18px;
          }
          .how-it-works-section {
            padding: 60px 16px;
          }
          .hiw-title {
            margin-bottom: 34px;
          }
          .hiw-card {
            padding: 24px 20px;
          }
          .hiw-card-desc {
            font-size: 1rem;
            line-height: 1.68;
          }
          .hiw-effort-box {
            padding: 16px 18px;
            font-size: 0.98rem;
          }
          .hiw-cta-btn {
            width: 100%;
            max-width: 360px;
            font-size: 0.96rem;
            padding: 14px 24px;
          }
        }
      `}</style>

      <section className="how-it-works-section" id="how-it-works-section">
        <div className="hiw-container">
          <span className="hiw-tag">The Blueprint</span>
          <h2 className="hiw-title">How it works (4 steps)</h2>

          <div className="hiw-grid">
            {steps.map((item, index) => (
              <div key={index} className="hiw-card">
                <span className="hiw-badge">{item.days}</span>
                <h3 className="hiw-card-title">{item.title}</h3>
                <p className="hiw-card-desc">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="hiw-effort-box">
            <strong>What I need from you:</strong> a short brief to start and a quick yes on each post.
          </div>

          <div className="hiw-cta-wrap">
            <a
              href={CALENDLY}
              target="_blank"
              rel="noopener noreferrer"
              className="hiw-cta-btn"
            >
              Talk through your profile (30 min) →
            </a>
          </div>
        </div>
      </section>
    </>
  );
});
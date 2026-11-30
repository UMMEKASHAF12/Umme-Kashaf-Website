import React, { memo } from "react";

const comparisons = [
  {
    typical: "Write posts to your brief or from generic templates",
    pro: "Start from your website and your own words",
  },
  {
    typical: "Deliver a banner or text, rarely both",
    pro: "Premium profile built from scratch, then 3 to 4 posts a week for 60 days in the same system",
  },
  {
    typical: "Content only, profile left as it was",
    pro: "Headline, About, Featured and banner matched first",
  },
  {
    typical: "Adapt templates to sound like you",
    pro: "Built from your content brief, so every post sounds like you",
  },
  {
    typical: "Ask for hours of your time each week",
    pro: "One short brief from you each month. Want extra posts? Add a quick note any week.",
  },
  {
    typical: "Report impressions and likes",
    pro: "Review performance and double down on what works",
  },
  {
    typical: "You manage two people and pass your voice between them",
    pro: "One person, one system, one voice",
  },
];

export default memo(function WhySection() {
  const handleSeePackages = (e) => {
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
        .why-section {
          background: #1C110E;
          padding: 90px 24px;
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
          border-top: 1px solid rgba(142,24,37,0.3);
          border-bottom: 1px solid rgba(142,24,37,0.3);
          contain: layout style;
        }
        .why-container {
          max-width: 900px;
          margin: 0 auto;
        }
        .why-header {
          text-align: center;
          margin-bottom: 52px;
        }
        .why-tag {
          display: inline-block;
          color: var(--butter-yellow, #FFEDAD);
          background: var(--cherry-red, #8E1825);
          font-size: 0.75rem;
          font-weight: 800;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          padding: 5px 15px;
          border-radius: 999px;
          margin-bottom: 16px;
        }
        .why-title {
          color: var(--cream, #FFF7E6);
          font-size: clamp(1.9rem, 4vw, 2.9rem);
          font-weight: 900;
          margin: 0 auto;
          max-width: 720px;
          line-height: 1.18;
          letter-spacing: -0.02em;
        }
        .why-title span {
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-style: italic;
          font-weight: 700;
          color: var(--butter-yellow, #FFEDAD);
        }
        .why-table {
          background: #2A1A17;
          border: 1.5px solid rgba(142, 24, 37, 0.45);
          border-radius: 20px;
          overflow: hidden;
          box-shadow: 0 12px 32px rgba(0, 0, 0, 0.42);
        }
        .why-table-header {
          display: grid;
          grid-template-columns: 1fr 1fr;
          background: #3D2722;
          border-bottom: 1.5px solid rgba(142, 24, 37, 0.5);
        }
        .why-col-head {
          padding: 18px 22px;
          font-size: 0.84rem;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 0.08em;
        }
        .why-col-head.typical {
          color: #E3EEF9;
          border-right: 1px solid rgba(255, 237, 173, 0.14);
        }
        .why-col-head.pro {
          color: var(--butter-yellow, #FFEDAD);
          background: rgba(142, 24, 37, 0.25);
        }
        .why-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          border-bottom: 1px solid rgba(255, 237, 173, 0.1);
          transition: background-color 0.15s ease;
        }
        .why-row:hover {
          background: rgba(255, 237, 173, 0.03);
        }
        .why-row:last-child {
          border-bottom: none;
        }
        .why-cell {
          padding: 18px 22px;
          font-size: 0.96rem;
          line-height: 1.55;
          display: flex;
          align-items: flex-start;
          gap: 10px;
        }
        .why-cell.typical {
          color: #D8E4F0;
          border-right: 1px solid rgba(255, 237, 173, 0.1);
        }
        .why-cell.pro {
          color: var(--cream, #FFF7E6);
          font-weight: 600;
          background: rgba(142, 24, 37, 0.09);
        }
        .why-arrow {
          color: var(--butter-yellow, #FFEDAD);
          font-weight: 800;
          flex-shrink: 0;
          line-height: 1.55;
        }
        .why-cta-wrap {
          margin-top: 38px;
          text-align: center;
        }
        .why-cta-btn {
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
        .why-cta-btn:hover {
          transform: translateY(-2px);
          background-color: #FFFDF2;
        }

        @media (max-width: 768px) {
          .why-section {
            padding: 60px 16px;
          }
          .why-header {
            margin-bottom: 36px;
          }
          .why-table-header,
          .why-row {
            grid-template-columns: 1fr;
          }
          .why-col-head {
            padding: 15px 18px;
            font-size: 0.8rem;
          }
          .why-col-head.typical,
          .why-cell.typical {
            border-right: none;
            border-bottom: 1px solid rgba(255, 237, 173, 0.12);
          }
          .why-cell {
            padding: 16px 18px;
            font-size: 0.98rem;
            line-height: 1.58;
          }
          .why-cell.typical {
            color: #E3EEF9;
          }
          .why-cta-wrap {
            margin-top: 28px;
          }
          .why-cta-btn {
            width: 100%;
            max-width: 360px;
            font-size: 0.96rem;
            padding: 14px 24px;
          }
        }
      `}</style>

      <section className="why-section" id="why-section">
        <div className="why-container">
          <div className="why-header">
            <span className="why-tag">The Difference</span>
            <h2 className="why-title">
              Not a template. <span>Not two people.</span>
            </h2>
          </div>

          <div className="why-table">
            <div className="why-table-header">
              <div className="why-col-head typical">Typical ghostwriters and designers</div>
              <div className="why-col-head pro">Presence Pro</div>
            </div>

            {comparisons.map((item, index) => (
              <div className="why-row" key={index}>
                <div className="why-cell typical">{item.typical}</div>
                <div className="why-cell pro">
                  <span className="why-arrow" aria-hidden="true">▶</span>
                  <span>{item.pro}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="why-cta-wrap">
            <a
              href="#packages-section"
              onClick={handleSeePackages}
              className="why-cta-btn"
            >
              Get your 60-day Presence Pro →
            </a>
          </div>
        </div>
      </section>
    </>
  );
});
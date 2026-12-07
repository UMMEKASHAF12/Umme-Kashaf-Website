import React, { memo } from "react";

const CALENDLY = "https://calendly.com/ummekashafofficial/new-meeting";
const WHOP_START_URL = "https://whop.com/checkout/plan_dY6neovjHhmAP";
const WHOP_PRO_URL = "https://whop.com/checkout/plan_5Mg0SqNa9u9uI";
const WHOP_START_SPLIT_URL = "https://whop.com/checkout/plan_YGVUPLbXSS9EY";
const WHOP_PRO_SPLIT_URL = "https://whop.com/checkout/plan_rShCcXa5SJ9FH";

const startFeatures = [
  "New premium banner built around one clear promise",
  "Headline and About, rewritten in your voice",
  "Featured section set up (with 2 designed cover items)",
  "Experience and skills sections rewritten",
  "3 posts, written and designed in your voice",
  "Editable design files (Canva link)",
  "Profile photo / avatar not included"
];

const proFeatures = [
  "Everything in Presence Start, plus:",
  "3 to 4 posts a week for 60 days: carousels, cheatsheets and single-image posts with strong hooks",
  "Written from your short brief, so every post sounds like you",
  "Weekly batch delivery: posts ready every Monday",
  "Weekly tracking: impressions, your top post and your best format",
  "Editable design files (Canva link) for every post",
  "1 revision round on every post (extra rounds quoted separately)",
  "Day-60 report and a plan for what comes next"
];

export default memo(function PricingSection() {
  return (
    <>
      <style>{`
        .pricing-section {
          padding: 90px 20px;
          background: #3D2722;
          display: flex;
          justify-content: center;
          align-items: center;
          border-top: 1px solid rgba(142,24,37,0.3);
          border-bottom: 1px solid rgba(142,24,37,0.3);
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
          contain: layout style;
        }
        .pricing-container {
          max-width: 1100px;
          width: 100%;
          text-align: center;
        }
        .pricing-header {
          margin-bottom: 44px;
        }
        .pricing-tag {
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
        .pricing-headline {
          font-size: clamp(2rem, 4vw, 3rem);
          font-weight: 900;
          color: var(--cream, #FFF7E6);
          line-height: 1.15;
          letter-spacing: -0.02em;
          margin: 0 auto 12px;
          max-width: 780px;
        }
        .pricing-headline span {
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-style: italic;
          font-weight: 700;
          color: var(--butter-yellow, #FFEDAD);
        }
        .pricing-subline {
          font-size: 1rem;
          color: #FFF7E6;
          font-weight: 700;
          margin: 0;
        }
        .pricing-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
          gap: 30px;
          align-items: stretch;
          text-align: left;
        }
        .pricing-card {
          background: #2A1A17;
          border: 2px solid rgba(142, 24, 37, 0.65);
          border-radius: 24px;
          padding: 36px 28px;
          box-shadow: 0 12px 36px rgba(0, 0, 0, 0.45);
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          position: relative;
          transition: transform 0.2s ease, border-color 0.2s ease;
        }
        .pricing-card.featured {
          border-color: var(--butter-yellow, #FFEDAD);
          background: linear-gradient(180deg, #321F1B 0%, #2A1A17 100%);
        }
        .pricing-card:hover {
          transform: translateY(-4px);
        }
        .card-top {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          border-bottom: 1px solid rgba(255, 237, 173, 0.15);
          padding-bottom: 20px;
          margin-bottom: 24px;
          flex-wrap: wrap;
          gap: 12px;
        }
        .plan-title {
          font-size: 1.65rem;
          font-weight: 900;
          color: var(--butter-yellow, #FFEDAD);
          margin-bottom: 4px;
        }
        .plan-duration {
          font-size: 0.9rem;
          color: #E3EEF9;
          font-weight: 600;
        }
        .plan-price-wrap {
          text-align: right;
        }
        .price-row {
          display: inline-flex;
          align-items: baseline;
          gap: 8px;
        }
        .old-price {
          font-size: 1.15rem;
          font-weight: 700;
          color: #C8D9EC;
          opacity: 0.72;
          text-decoration: line-through;
          text-decoration-thickness: 2px;
          text-decoration-color: var(--butter-yellow, #FFEDAD);
        }
        .plan-price {
          font-size: 2.05rem;
          font-weight: 900;
          color: var(--butter-yellow, #FFEDAD);
          line-height: 1;
        }
        .founding-badge {
          font-size: 0.78rem;
          color: #FFF7E6;
          font-weight: 700;
          margin-top: 8px;
          background: rgba(142, 24, 37, 0.5);
          padding: 4px 10px;
          border-radius: 6px;
          display: inline-block;
        }
        .features-list {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 14px;
          margin-bottom: 30px;
          padding: 0;
          flex-grow: 1;
        }
        .feature-item {
          display: flex;
          align-items: flex-start;
          gap: 10px;
          font-size: 0.96rem;
          color: #E3EEF9;
          line-height: 1.55;
        }
        .feature-check {
          color: var(--butter-yellow, #FFEDAD);
          font-weight: 900;
          flex-shrink: 0;
        }
        .cta-wrap {
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 12px;
          margin-top: auto;
        }
        .pricing-cta {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          background: var(--cherry-red, #8E1825);
          color: var(--butter-yellow, #FFEDAD);
          border-radius: 999px;
          padding: 15px 28px;
          font-size: 0.96rem;
          font-weight: 800;
          text-decoration: none;
          border: 1px solid var(--butter-yellow, #FFEDAD);
          width: 100%;
          transition: transform 0.15s ease, background-color 0.15s ease, color 0.15s ease;
        }
        .pricing-card.featured .pricing-cta {
          background: var(--butter-yellow, #FFEDAD);
          color: #1C110E;
          border-color: var(--butter-yellow, #FFEDAD);
        }
        .pricing-cta:hover {
          background: #FFFDF2;
          color: #1C110E;
          transform: translateY(-2px);
        }
        .payment-terms {
          font-size: 0.86rem;
          color: #FFF7E6;
          font-weight: 600;
          margin: 0;
          line-height: 1.55;
        }
        .pricing-bottom-note {
          margin-top: 38px;
          font-size: 0.98rem;
          color: #E3EEF9;
          font-weight: 600;
        }
        .pricing-bottom-note a {
          color: var(--butter-yellow, #FFEDAD);
          font-weight: 700;
          text-decoration: underline;
          text-underline-offset: 3px;
        }
        .pricing-bottom-note a:hover {
          color: #FFFDF2;
        }

        @media (max-width: 768px) {
          .pricing-section {
            padding: 60px 16px;
          }
          .pricing-header {
            margin-bottom: 30px;
          }
          .pricing-grid {
            grid-template-columns: 1fr;
          }
          .pricing-card {
            padding: 26px 20px;
          }
          .plan-price-wrap {
            text-align: left;
            margin-top: 8px;
          }
          .feature-item {
            font-size: 0.98rem;
          }
          .payment-terms,
          .pricing-bottom-note,
          .pricing-subline {
            font-size: 0.94rem;
          }
        }
      `}</style>

      <section className="pricing-section" id="packages-section">
        <div className="pricing-container">
          <div className="pricing-header">
            <span className="pricing-tag">Simple Investment</span>
            <h2 className="pricing-headline">
              Start 2027 with a <span>LinkedIn that's ready.</span>
            </h2>
            <p className="pricing-subline">December offer, until 31 December.</p>
          </div>

          <div className="pricing-grid">
            {/* Presence Start Card */}
            <div className="pricing-card">
              <div className="card-top">
                <div>
                  <h3 className="plan-title">Presence Start</h3>
                  <span className="plan-duration">Your whole profile, rebuilt</span>
                </div>
                <div className="plan-price-wrap">
                  <div className="price-row">
                    <del className="old-price">$299</del>
                    <div className="plan-price">$199</div>
                  </div>
                </div>
              </div>

              <ul className="features-list">
                {startFeatures.map((feat, index) => (
                  <li key={index} className="feature-item">
                    <span className="feature-check" aria-hidden="true">✓</span>
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>

              <div className="cta-wrap">
                <a
                  href={WHOP_START_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pricing-cta"
                >
                  Get Presence Start, $199 →
                </a>
                <a
                  href={WHOP_START_SPLIT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ display: "block", marginTop: 10, textAlign: "center", fontSize: "0.88rem", fontWeight: 600, textDecoration: "underline", textUnderlineOffset: 3, color: "inherit" }}
                >
                  Or pay in 2 parts: $99.50 now, $99.50 in 3 days
                </a>
                <p className="payment-terms">
                  From a short intake form. Delivered in 2 days after I get your details. 3 revision rounds.
                </p>
              </div>
            </div>

            {/* Presence Pro Card (Featured) */}
            <div className="pricing-card featured">
              <div className="card-top">
                <div>
                  <h3 className="plan-title">Presence Pro</h3>
                  <span className="plan-duration">60 days, done with you</span>
                </div>
                <div className="plan-price-wrap">
                  <div className="price-row">
                    <del className="old-price">$699</del>
                    <div className="plan-price">$599</div>
                  </div>
                </div>
              </div>

              <ul className="features-list">
                {proFeatures.map((feat, index) => (
                  <li key={index} className="feature-item">
                    <span className="feature-check" aria-hidden="true">✓</span>
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>

              <div className="cta-wrap">
                <a
                  href={WHOP_PRO_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pricing-cta"
                >
                  Start Presence Pro, $599 →
                </a>
                <a
                  href={WHOP_PRO_SPLIT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ display: "block", marginTop: 10, textAlign: "center", fontSize: "0.88rem", fontWeight: 600, textDecoration: "underline", textUnderlineOffset: 3, color: "inherit" }}
                >
                  Or pay in 2 parts: $299.50 now, $299.50 on day 40
                </a>
                <p className="payment-terms">
                  Pay in full, or 50% to start and 50% on day 40.
                </p>
              </div>
            </div>
          </div>

          <p className="pricing-bottom-note">
            Not sure?{" "}
            <a href={CALENDLY} target="_blank" rel="noopener noreferrer">
              Book a free 30-min profile call.
            </a>
          </p>
        </div>
      </section>
    </>
  );
});

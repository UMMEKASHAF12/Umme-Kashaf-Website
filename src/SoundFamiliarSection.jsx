import React, { memo } from "react";

export default memo(function SoundFamiliarSection() {
  const painPoints = [
    {
      quote: "I know I should post. Then the week disappears.",
      expl: "Your best ideas never leave your head, so the people who’d hire you never hear them."
    },
    {
      quote: "My profile describes who I was three years ago.",
      expl: "Every visitor meets an older, smaller version of you."
    },
    {
      quote: "I opened a blank post, stared at it, and closed it.",
      expl: "Writing about yourself feels harder than doing the work, so it doesn’t happen."
    },
    {
      quote: "I hired someone once. The result sounded like a stranger.",
      expl: "Generic words don’t build trust. People can tell when it isn’t you."
    },
    {
      quote: "I’m better in person than I am online.",
      expl: "People who meet you trust you. People who find you online can’t tell."
    }
  ];

  const handleSeeFix = (e) => {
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
        .sound-familiar-section {
          padding: 90px 20px;
          background: #3D2722;
          display: flex;
          justify-content: center;
          align-items: center;
          border-top: 1px solid rgba(142,24,37,0.3);
          border-bottom: 1px solid rgba(142,24,37,0.3);
        }
        .sf-container {
          max-width: 900px;
          width: 100%;
          text-align: center;
        }
        .sf-tag {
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
        .sf-title {
          font-size: clamp(1.85rem, 3.5vw, 2.6rem);
          font-weight: 900;
          color: var(--butter-yellow, #FFEDAD);
          margin-bottom: 16px;
          letter-spacing: -0.02em;
          line-height: 1.25;
        }
        .sf-subtitle {
          font-size: clamp(1rem, 1.7vw, 1.12rem);
          color: #E3EEF9;
          line-height: 1.6;
          max-width: 720px;
          margin: 0 auto 50px;
        }
        .sf-list {
          display: flex;
          flex-direction: column;
          gap: 14px;
          text-align: left;
          margin-bottom: 50px;
        }
        .sf-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 30px;
          padding: 24px 22px;
          border-bottom: 1px solid rgba(255, 237, 173, 0.16);
          align-items: center;
          background: rgba(42, 26, 23, 0.55);
          border-radius: 12px;
          transition: background 0.2s ease, border-color 0.2s ease;
        }
        .sf-row:hover {
          background: rgba(42, 26, 23, 0.85);
          border-color: rgba(142, 24, 37, 0.7);
        }
        .sf-quote-col {
          border-left: 3px solid var(--cherry-red, #8E1825);
          padding-left: 14px;
        }
        .sf-quote {
          font-size: 1.08rem;
          font-weight: 700;
          color: #FFF7E6;
          line-height: 1.45;
        }
        .sf-cost-header {
          display: block;
          font-size: 0.78rem;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          color: #FFE48A;
          margin-bottom: 6px;
        }
        .sf-expl {
          font-size: 1.02rem;
          color: #FFF7E6;
          line-height: 1.58;
        }
        .sf-conclusion-box {
          background: rgba(142, 24, 37, 0.24);
          padding: 24px 28px;
          border-radius: 16px;
          border: 1.5px dashed var(--cherry-red, #8E1825);
          margin-bottom: 20px;
        }
        .sf-conclusion {
          font-size: clamp(1.05rem, 2vw, 1.18rem);
          color: var(--butter-yellow, #FFEDAD);
          line-height: 1.6;
          font-weight: 700;
        }
        .sf-transition-line {
          font-size: 1rem;
          color: #E3EEF9;
          font-weight: 600;
          font-style: italic;
          margin-bottom: 28px;
        }
        .sf-cta-wrap {
          display: flex;
          justify-content: center;
        }
        .sf-cta-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          background: var(--butter-yellow, #FFEDAD);
          color: #1C110E;
          font-size: 0.98rem;
          font-weight: 800;
          padding: 14px 30px;
          border-radius: 999px;
          text-decoration: none;
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.35);
          transition: transform 0.15s ease, background-color 0.15s ease;
        }
        .sf-cta-btn:hover {
          transform: translateY(-2px);
          background-color: #FFFDF2;
        }

        @media(max-width: 768px) {
          .sound-familiar-section { padding: 52px 16px; }
          .sf-row { grid-template-columns: 1fr; gap: 16px; padding: 20px 18px; }
          .sf-quote { font-size: 1.05rem; }
          .sf-cost-header { font-size: 0.82rem; }
          .sf-expl { font-size: 1rem; line-height: 1.6; }
          .sf-conclusion-box { padding: 20px 18px; }
          .sf-transition-line { font-size: 0.98rem; }
          .sf-cta-btn { width: 100%; max-width: 360px; font-size: 0.96rem; padding: 14px 24px; }
        }
      `}</style>

      <section className="sound-familiar-section" id="sound-familiar-section">
        <div className="sf-container">
          <span className="sf-tag">Sound familiar?</span>
          <h2 className="sf-title">You’re not bad at LinkedIn.<br />You’re busy being good at your job.</h2>
          <p className="sf-subtitle">
            You have the work, the track record and the expertise. What you don’t have is the time to make LinkedIn show it.
          </p>

          <div className="sf-list">
            {painPoints.map((item, index) => (
              <div key={index} className="sf-row">
                <div className="sf-quote-col">
                  <div className="sf-quote">{item.quote}</div>
                </div>
                <div className="sf-expl-col">
                  <span className="sf-cost-header">What it costs you</span>
                  <div className="sf-expl">{item.expl}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="sf-conclusion-box">
            <div className="sf-conclusion">
              The problem isn’t that you need to do more LinkedIn. It’s that your profile and your content don’t sound like you. That’s the part I fix.
            </div>
          </div>

          <div className="sf-transition-line">
            “If one of these felt a little too accurate, you’re in the right place.”
          </div>

          <div className="sf-cta-wrap">
            <a href="#packages-section" onClick={handleSeeFix} className="sf-cta-btn">
              See how Presence Pro fixes this →
            </a>
          </div>
        </div>
      </section>
    </>
  );
});
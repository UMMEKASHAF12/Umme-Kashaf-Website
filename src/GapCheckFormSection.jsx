import React, { useState, memo } from "react";

// Apna Google Apps Script Web App URL yahan paste karein
const SCRIPT_URL = "YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL";

export default memo(function GapCheckFormSection() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    linkedin: "",
    website: "",
    selling: ""
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      if (SCRIPT_URL && SCRIPT_URL !== "YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL") {
        await fetch(SCRIPT_URL, {
          method: "POST",
          mode: "no-cors",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            ...formData,
            submittedAt: new Date().toISOString()
          })
        });
      }
      setSubmitted(true);
    } catch {
      setSubmitted(true);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <style>{`
        .gc-section {
          padding: 90px 20px;
          background: #2A1A17;
          display: flex;
          justify-content: center;
          align-items: center;
          border-top: 1px solid rgba(142,24,37,0.35);
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
          contain: layout style;
        }
        .gc-container {
          max-width: 620px;
          width: 100%;
          text-align: center;
        }
        .gc-tag {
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
        .gc-title {
          font-size: clamp(2rem, 3.8vw, 2.8rem);
          font-weight: 900;
          color: var(--butter-yellow, #FFEDAD);
          margin-bottom: 10px;
          letter-spacing: -0.02em;
          line-height: 1.18;
        }
        .gc-subtitle {
          font-size: 1.04rem;
          color: #E3EEF9;
          line-height: 1.55;
          margin-bottom: 30px;
        }
        .gc-form-box {
          background: #3D2722;
          border: 1.5px solid var(--cherry-red, #8E1825);
          border-radius: 22px;
          padding: 34px 30px;
          box-shadow: 0 12px 32px rgba(0, 0, 0, 0.42);
          text-align: left;
        }
        .form-group {
          margin-bottom: 18px;
        }
        .form-group label {
          display: block;
          font-size: 0.92rem;
          font-weight: 700;
          color: var(--butter-yellow, #FFEDAD);
          margin-bottom: 6px;
        }
        .form-group label span {
          font-weight: 500;
          color: #E3EEF9;
          font-size: 0.85rem;
        }
        .form-input {
          width: 100%;
          background: #2A1A17;
          border: 1.5px solid rgba(255, 237, 173, 0.22);
          border-radius: 12px;
          padding: 13px 16px;
          color: #FFF7E6;
          font-size: 1rem;
          outline: none;
          transition: border-color 0.15s ease;
          font-family: inherit;
        }
        .form-input::placeholder {
          color: rgba(227, 238, 249, 0.55);
        }
        .form-input:focus {
          border-color: var(--butter-yellow, #FFEDAD);
        }
        .field-hint {
          display: block;
          font-size: 0.84rem;
          color: #E3EEF9;
          margin-top: 6px;
          line-height: 1.45;
        }
        .gc-submit-btn {
          width: 100%;
          background: var(--butter-yellow, #FFEDAD);
          color: #1C110E;
          border: none;
          border-radius: 999px;
          padding: 15px 24px;
          font-size: 1rem;
          font-weight: 800;
          cursor: pointer;
          box-shadow: 0 8px 22px rgba(0, 0, 0, 0.35);
          transition: transform 0.15s ease, background-color 0.15s ease;
          margin-top: 8px;
          font-family: inherit;
        }
        .gc-submit-btn:hover:not(:disabled) {
          background-color: #FFFDF2;
          transform: translateY(-2px);
        }
        .gc-submit-btn:disabled {
          opacity: 0.7;
          cursor: not-allowed;
        }
        .gc-notes {
          margin-top: 16px;
          display: flex;
          flex-direction: column;
          gap: 6px;
          text-align: center;
        }
        .gc-note {
          font-size: 0.88rem;
          color: #FFF7E6;
          font-weight: 600;
          margin: 0;
          line-height: 1.5;
        }
        .gc-note-muted {
          font-size: 0.84rem;
          color: #E3EEF9;
          margin: 0;
          line-height: 1.5;
        }
        .success-box {
          background: rgba(142, 24, 37, 0.32);
          border: 1.5px solid var(--butter-yellow, #FFEDAD);
          padding: 28px 22px;
          border-radius: 16px;
          text-align: center;
          color: var(--butter-yellow, #FFEDAD);
          font-size: 1.05rem;
          line-height: 1.6;
          font-weight: 700;
        }

        @media (max-width: 600px) {
          .gc-section {
            padding: 60px 16px;
          }
          .gc-subtitle {
            font-size: 1rem;
          }
          .gc-form-box {
            padding: 24px 18px;
          }
          .form-group label {
            font-size: 0.96rem;
          }
          .form-input {
            font-size: 1rem;
            padding: 13px 14px;
          }
          .field-hint,
          .gc-note-muted {
            font-size: 0.88rem;
          }
          .gc-note {
            font-size: 0.92rem;
          }
          .gc-submit-btn {
            font-size: 0.98rem;
            padding: 15px 20px;
          }
        }
      `}</style>

      <section className="gc-section" id="final-section">
        <div className="gc-container">
          <span className="gc-tag">Free Audit</span>
          <h2 className="gc-title">Not ready yet?</h2>
          <p className="gc-subtitle">
            Send me your profile. Get a free Gap Check: your biggest profile leak plus 2 quick fixes.
          </p>

          <div className="gc-form-box">
            {!submitted ? (
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label htmlFor="gc-name">Your name</label>
                  <input
                    id="gc-name"
                    type="text"
                    name="name"
                    required
                    placeholder="e.g. John Doe"
                    className="form-input"
                    value={formData.name}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="gc-email">Your email</label>
                  <input
                    id="gc-email"
                    type="email"
                    name="email"
                    required
                    placeholder="you@company.com"
                    className="form-input"
                    value={formData.email}
                    onChange={handleChange}
                  />
                  <span className="field-hint">
                    I’ll email your Gap Check. No spam. Unsubscribe anytime.
                  </span>
                </div>

                <div className="form-group">
                  <label htmlFor="gc-linkedin">LinkedIn profile link</label>
                  <input
                    id="gc-linkedin"
                    type="url"
                    name="linkedin"
                    required
                    placeholder="https://www.linkedin.com/in/username"
                    className="form-input"
                    value={formData.linkedin}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="gc-website">
                    Website URL <span>(optional)</span>
                  </label>
                  <input
                    id="gc-website"
                    type="url"
                    name="website"
                    placeholder="https://yourwebsite.com"
                    className="form-input"
                    value={formData.website}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="gc-selling">What do you sell?</label>
                  <input
                    id="gc-selling"
                    type="text"
                    name="selling"
                    required
                    placeholder="e.g. B2B SaaS, consulting, advisory..."
                    className="form-input"
                    value={formData.selling}
                    onChange={handleChange}
                  />
                </div>

                <button type="submit" className="gc-submit-btn" disabled={submitting}>
                  {submitting ? "Sending..." : "Get my free Gap Check →"}
                </button>

                <div className="gc-notes">
                  <p className="gc-note">
                    Free. I check 3 a week you’ll get yours within 48 hours.
                  </p>
                  <p className="gc-note-muted">
                    I only look at your public profile. I never need your login.
                  </p>
                </div>
              </form>
            ) : (
              <div className="success-box">
                Got it. I’ll send your Gap Check within 48 hours. Check your inbox.
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
});
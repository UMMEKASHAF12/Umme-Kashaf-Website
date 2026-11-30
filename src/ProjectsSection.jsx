import React, { memo } from "react";

import img1 from "./assets/work1.jpg";
import img2 from "./assets/work2.jpg";
import img3 from "./assets/work3.jpg";
import img4 from "./assets/work4.jpg";
import img5 from "./assets/work5.jpg";
import img6 from "./assets/work6.jpg";
import img7 from "./assets/work7.jpg";
import img8 from "./assets/work8.jpg";
import img9 from "./assets/work9.jpg";

const imgs = [img1, img2, img3, img4, img5, img6, img7, img8, img9];
const revImgs = [...imgs].reverse();

export default memo(function ProjectsSection() {
  return (
    <section className="proj-sec" id="projects-section">
      <style>{`
        .proj-sec {
          background: #120e0c;
          padding: 60px 0;
          font-family: 'Inter', sans-serif;
          overflow: hidden;
        }
        .proj-head {
          text-align: center;
          max-width: 650px;
          margin: 0 auto 35px;
          padding: 0 20px;
          font-size: clamp(1.8rem, 3.2vw, 2.6rem);
          font-weight: 800;
          color: #FFF7E6;
          line-height: 1.3;
          letter-spacing: -0.02em;
        }
        .proj-head .cormorant-italic {
          font-family: 'Cormorant Garamond', serif;
          font-style: italic;
          font-weight: 700;
          color: #FFEDAD;
        }
        .proj-wrap {
          display: flex;
          flex-direction: column;
          gap: 10px;
          overflow: hidden;
        }
        .proj-track {
          display: flex;
          gap: 10px;
          width: max-content;
          animation: projMove 45s linear infinite;
        }
        .proj-track.rev {
          animation-direction: reverse;
        }
        .proj-track:hover {
          animation-play-state: paused;
        }
        .proj-card {
          width: 280px;
          flex-shrink: 0;
          border-radius: 8px;
          overflow: hidden;
        }
        .proj-card img {
          width: 100%;
          height: auto;
          display: block;
          object-fit: contain;
        }
        @keyframes projMove {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        @media (max-width: 768px) {
          .proj-card { width: 220px; }
        }
      `}</style>

      <h2 className="proj-head">
        You see your <span className="cormorant-italic">new banner</span> and <br />
        <span className="cormorant-italic">headline</span> before you pay.
      </h2>

      <div className="proj-wrap">
        <div className="proj-track">
          {[...imgs, ...imgs].map((src, i) => (
            <div key={i} className="proj-card">
              <img src={src} alt={`Work ${(i % 9) + 1}`} />
            </div>
          ))}
        </div>

        <div className="proj-track rev">
          {[...revImgs, ...revImgs].map((src, i) => (
            <div key={i} className="proj-card">
              <img src={src} alt={`Work ${9 - (i % 9)}`} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
});
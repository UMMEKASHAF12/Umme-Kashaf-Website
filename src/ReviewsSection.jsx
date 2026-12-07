import jacobImg from "./assets/Jacob Img.jpg";
import brianImg from "./assets/Brian Img.jpg";
import rubenImg from "./assets/Ruben Img.jpg";
import geraldImg from "./assets/GeraldImg.jpg";
import imamaImg from "./assets/Imama.jpg";

const reviews = [
  {
    id: 1,
    name: "Jacob Ferguson",
    role: "IT Engineer · Rudick Innovation & Technology",
    avatar: jacobImg,
    text: "UMME did an amazing job with my profile. Before my profile was cluttered and had no real direction. UMME was able to take my profile in turn it into a masterpiece. Thank you UMME for all of your hard work.",
  },
  {
    id: 2,
    name: "Brian Wilson",
    role: "Founder · BGP Engineering",
    avatar: brianImg,
    text: "Umme did a great job upgrading my LinkedIn banner to look more professional. I particularly liked the picture of me and pose she had next to the headline. It makes me look authoritative, like I know what I'm doing. :) It could be a billboard now.",
  },
  {
    id: 3,
    name: "Ruben Clarke",
    role: "GRC Engineer · Information Security Consultant",
    avatar: rubenImg,
    text: "Umme redid my LinkedIn profile and the difference is obvious. Before, it was cluttered and didn't say much about what I actually do. She fixed the messaging and the visuals so it looks like a real brand instead of a half-filled template. She was patient through a few rounds of revisions and delivered when she said she would. Recommend her if your profile needs work.",
  },
  {
    id: 4,
    name: "Gerald Wood",
    role: "CEO · AC Authentic",
    avatar: geraldImg,
    text: "From the start, she just got it. It felt like she already understood what I wanted without me having to over-explain. Super hardworking and helpful.",
  },
  {
    id: 5,
    name: "Imama Ansari",
    role: "Co-Founder · 4x-Vision",
    avatar: imamaImg,
    text: "Working with Umme Kashaf was a wonderful experience. Her creativity, professionalism, and strong understanding of visual storytelling truly stand out. She knows how to turn ideas into impactful designs that help personal brands and businesses attract attention and connect with their audience effectively.",
  },
  {
    id: 6,
    name: "Irene Bonjeh Azong-Wara",
    role: "Communications strategist · Corporates, NGOs & INGOs",
    avatar: "data:image/jpeg;base64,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",
    text: "I recently had the pleasure of working with this young lady on a collaboration, and I must say, I was genuinely impressed. She is passionate about design, but what stood out to me even more was how clear and intentional she was about what she wanted to achieve. …",
  },
  {
    id: 7,
    name: "Kashif Nazir",
    role: "Link building for SaaS & e-commerce brands",
    avatar: "data:image/jpeg;base64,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",
    text: "I recently worked with Umme on revamping my LinkedIn profile, and she did an excellent job. She completely refreshed my profile, including the profile picture, banner, and Featured section cards. What I appreciated most was how she made everything feel consistent and aligned with my personal brand instead of simply making it “look good.” …",
  },
  {
    id: 8,
    name: "Faisal Arshad",
    role: "Senior Flutter Engineer · Mobile apps for startups",
    avatar: "data:image/jpeg;base64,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",
    text: "I highly recommend UMME KASHAF to anyone looking to strengthen their LinkedIn presence and personal brand. Even though we had never worked together before, she took the time to review my LinkedIn profile, portfolio, and overall online presence from a client’s perspective. Instead of giving generic advice, she prepared a detailed audit with practical, personalized recommendations that highlighted gaps in my positioning, messaging, and first impression. …",
  },
  {
    id: 9,
    name: "Hera Iqram",
    role: "Front-end Developer · Trainer at SMIT",
    avatar: "data:image/jpeg;base64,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",
    text: "I highly recommend Kashaf for designing. She is incredibly passionate about her work, patient throughout the process, and delivers top-notch quality. If you need a professional design, she is the one to go to!",
  },
  {
    id: 10,
    name: "Syed Qirat Khalil",
    role: "Full-Stack MERN Developer",
    avatar: "data:image/jpeg;base64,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",
    text: "UMME KASHAF did an amazing job transforming my LinkedIn banner into a professional and impactful personal brand identity. Her creativity and understanding of visual storytelling are impressive. Highly recommended!",
  },
  {
    id: 11,
    name: "Abiha Sheikhani",
    role: "MERN Stack Developer · AI Video Creator",
    avatar: null,
    text: "I highly recommend Umme Kashaf for her excellent work on my LinkedIn profile. She has a great understanding of personal branding and presents skills and experience in a clear, professional way. If you want to strengthen your LinkedIn presence, Kashaf is someone you can trust.",
  },
];

export default function ReviewsSection() {
  return (
    <section id="testimonials-section" className="rv-section">
      <style>{`
        .rv-section { background: #1C110E; padding: 80px 24px 88px; font-family: 'Inter', sans-serif; border-bottom: 1px solid rgba(142,24,37,0.3); }
        .rv-header { text-align: center; margin-bottom: 40px; }
        .rv-tag { display: inline-block; color: var(--butter-yellow, #FFEDAD); background: var(--cherry-red, #8E1825); font-size: 0.72rem; font-weight: 800; letter-spacing: 0.1em; text-transform: uppercase; padding: 4px 14px; border-radius: 999px; margin-bottom: 12px; }
        .rv-header h2 { color: var(--cream, #FFF7E6); font-size: clamp(1.8rem, 4vw, 2.8rem); font-weight: 900; margin: 0 0 12px; }
        .rv-header h2 span { font-family: 'Cormorant Garamond', serif; font-style: italic; color: var(--butter-yellow, #FFEDAD); }
        .rv-header p { color: var(--columbia-blue, #C8D9EC); font-size: 0.88rem; margin: 0; }
        .rv-grid { max-width: 1040px; margin: 0 auto; display: grid; grid-template-columns: repeat(auto-fit, minmax(290px, 1fr)); gap: 16px; }
        .rv-card { background: #2A1A17; border: 1.5px solid rgba(142,24,37,0.4); border-radius: 16px; padding: 22px; box-shadow: 0 8px 25px rgba(0,0,0,0.3); display: flex; flex-direction: column; gap: 14px; }
        .rv-author { display: flex; align-items: center; gap: 12px; padding-bottom: 12px; border-bottom: 1px solid rgba(200,217,236,0.12); }
        .rv-avatar { width: 44px; height: 44px; border-radius: 50%; object-fit: cover; flex-shrink: 0; border: 1.5px solid rgba(255,237,173,0.35); }
        .rv-initial { display: inline-flex; align-items: center; justify-content: center; background: #3A2420; color: var(--butter-yellow, #FFEDAD); font-weight: 800; font-size: 1.05rem; }
        .rv-name { display: block; color: var(--cream, #FFF7E6); font-size: 0.95rem; font-weight: 800; }
        .rv-role { display: block; color: var(--butter-yellow, #FFEDAD); font-size: 0.72rem; font-weight: 700; margin-top: 2px; }
        .rv-text { color: var(--columbia-blue, #C8D9EC); font-size: 0.88rem; line-height: 1.6; font-style: italic; margin: 0; }
        .rv-footer { text-align: center; margin-top: 28px; }
        .rv-link { display: inline-block; color: var(--butter-yellow, #FFEDAD); font-size: 0.85rem; font-weight: 700; text-decoration: underline; text-underline-offset: 3px; }
      `}</style>

      <div className="rv-header">
        <span className="rv-tag">Reviews</span>
        <h2>What people <span>say</span></h2>
        <p>Recommendations from people I have worked with. 14 are also on my LinkedIn profile.</p>
      </div>

      <div className="rv-grid">
        {reviews.map((r) => (
          <div className="rv-card" key={r.id}>
            <div className="rv-author">
              {r.avatar ? (
                <img src={r.avatar} alt={r.name} className="rv-avatar" loading="lazy" />
              ) : (
                <span className="rv-avatar rv-initial" aria-hidden="true">{r.name.charAt(0)}</span>
              )}
              <div>
                <span className="rv-name">{r.name}</span>
                <span className="rv-role">{r.role}</span>
              </div>
            </div>
            <p className="rv-text">“{r.text}”</p>
          </div>
        ))}
      </div>

      <div className="rv-footer">
        <a className="rv-link" href="https://www.linkedin.com/in/ummekashafofficial/" target="_blank" rel="noopener noreferrer">See all recommendations on LinkedIn</a>
      </div>
    </section>
  );
}

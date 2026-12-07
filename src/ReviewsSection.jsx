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
    avatar: null,
    text: "I recently had the pleasure of working with this young lady on a collaboration, and I must say, I was genuinely impressed. She is passionate about design, but what stood out to me even more was how clear and intentional she was about what she wanted to achieve. …",
  },
  {
    id: 7,
    name: "Kashif Nazir",
    role: "Link building for SaaS & e-commerce brands",
    avatar: null,
    text: "I recently worked with Umme on revamping my LinkedIn profile, and she did an excellent job. She completely refreshed my profile, including the profile picture, banner, and Featured section cards. What I appreciated most was how she made everything feel consistent and aligned with my personal brand instead of simply making it “look good.” …",
  },
  {
    id: 8,
    name: "Faisal Arshad",
    role: "Senior Flutter Engineer · Mobile apps for startups",
    avatar: null,
    text: "I highly recommend UMME KASHAF to anyone looking to strengthen their LinkedIn presence and personal brand. Even though we had never worked together before, she took the time to review my LinkedIn profile, portfolio, and overall online presence from a client’s perspective. Instead of giving generic advice, she prepared a detailed audit with practical, personalized recommendations that highlighted gaps in my positioning, messaging, and first impression. …",
  },
  {
    id: 9,
    name: "Hera Iqram",
    role: "Front-end Developer · Trainer at SMIT",
    avatar: null,
    text: "I highly recommend Kashaf for designing. She is incredibly passionate about her work, patient throughout the process, and delivers top-notch quality. If you need a professional design, she is the one to go to!",
  },
  {
    id: 10,
    name: "Syed Qirat Khalil",
    role: "Full-Stack MERN Developer",
    avatar: null,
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

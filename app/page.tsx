"use client";

import { useState, useEffect, useRef } from "react";

function smoothScrollTo(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const top = el.getBoundingClientRect().top + window.scrollY - 72;
  window.scrollTo({ top, behavior: "smooth" });
}

function addRipple(e: React.MouseEvent<HTMLButtonElement>) {
  const btn = e.currentTarget;
  const ripple = document.createElement("span");
  ripple.className = "ripple-effect";
  const rect = btn.getBoundingClientRect();
  ripple.style.left = `${e.clientX - rect.left}px`;
  ripple.style.top = `${e.clientY - rect.top}px`;
  btn.appendChild(ripple);
  setTimeout(() => ripple.remove(), 600);
}

const services = [
  {
    icon: "⚖️",
    title: "Weight Management",
    desc: "Sustainable, science-backed plans that fit your lifestyle — no crash diets, just lasting results.",
  },
  {
    icon: "🩸",
    title: "Diabetes & Metabolic Health",
    desc: "Personalised nutrition strategies to regulate blood sugar and improve long-term metabolic markers.",
  },
  {
    icon: "🌸",
    title: "PCOS & Hormonal Health",
    desc: "Targeted dietary guidance to balance hormones, reduce inflammation, and restore your wellbeing.",
  },
  {
    icon: "🏃",
    title: "Sports Nutrition",
    desc: "Fuel your performance with precision — whether you're training, competing, or recovering.",
  },
  {
    icon: "🧒",
    title: "Child & Teen Nutrition",
    desc: "Age-appropriate plans that support healthy growth, focus, and energy for young ones.",
  },
  {
    icon: "🌿",
    title: "Gut Health",
    desc: "Rebuild your microbiome and address digestive issues with evidence-based nutrition therapy.",
  },
];

const steps = [
  { num: "01", title: "Book a free call", desc: "15-minute intro call to understand your goals and see if we're a good fit." },
  { num: "02", title: "Detailed assessment", desc: "We dive deep into your health history, lifestyle, and food habits." },
  { num: "03", title: "Your personalised plan", desc: "Receive a custom nutrition plan built around your life — not a template." },
  { num: "04", title: "Ongoing support", desc: "Regular check-ins, plan adjustments, and unlimited WhatsApp support." },
];

const testimonials = [
  {
    name: "Sneha R.",
    tag: "Lost 14 kg in 4 months",
    quote: "Dr. Vandana completely changed how I think about food. I never felt deprived — the plan was so practical.",
  },
  {
    name: "Arjun M.",
    tag: "Athlete, Triathlete",
    quote: "My performance improved dramatically after working with her. She understands the demands of sport nutrition.",
  },
  {
    name: "Priya K.",
    tag: "PCOS management",
    quote: "After struggling for years, her holistic approach finally helped me regulate my cycle and feel like myself again.",
  },
];

const faqs = [
  {
    q: "How are online consultations conducted?",
    a: "All sessions happen via Google Meet or Zoom. You'll receive a link 24 hours before your appointment.",
  },
  {
    q: "How long before I see results?",
    a: "Most clients notice meaningful changes within 3–4 weeks. Lasting transformation typically happens over 3–6 months.",
  },
  {
    q: "Do you provide meal plans?",
    a: "Yes — every client receives a detailed, customised meal plan with Indian food options and practical recipes.",
  },
  {
    q: "Can you work with my existing medical treatment?",
    a: "Absolutely. I coordinate with your doctor to ensure the nutrition plan complements your medical care.",
  },
];

export default function Page() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [visible, setVisible] = useState(false);
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setVisible(true);
  }, []);

  return (
    <main
      style={{
        fontFamily: "'Lora', Georgia, serif",
        background: "#FDFAF6",
        color: "#1C1C1C",
        overflowX: "hidden",
      }}
    >
      {/* Google Fonts */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Lora:ital,wght@0,400;0,500;0,600;1,400&family=DM+Sans:wght@300;400;500&display=swap');

        html { scroll-behavior: smooth; }
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        .sans { font-family: 'DM Sans', sans-serif; }

        .fade-up {
          opacity: 0;
          transform: translateY(28px);
          transition: opacity 0.7s ease, transform 0.7s ease;
        }
        .fade-up.visible {
          opacity: 1;
          transform: translateY(0);
        }
        .delay-1 { transition-delay: 0.1s; }
        .delay-2 { transition-delay: 0.22s; }
        .delay-3 { transition-delay: 0.34s; }
        .delay-4 { transition-delay: 0.46s; }

        .nav-link {
          font-family: 'DM Sans', sans-serif;
          font-size: 15px;
          color: #4A4A4A;
          text-decoration: none;
          letter-spacing: 0.01em;
          transition: color 0.2s;
          padding: 0;
        }
        .nav-link:hover { color: #2E6B4F; }

        .btn-primary {
          background: #2E6B4F;
          color: #fff;
          border: none;
          border-radius: 50px;
          padding: 14px 32px;
          font-family: 'DM Sans', sans-serif;
          font-size: 15px;
          font-weight: 500;
          cursor: pointer;
          letter-spacing: 0.02em;
          transition: background 0.2s, transform 0.15s, box-shadow 0.2s;
          text-decoration: none;
          display: inline-block;
          position: relative;
          overflow: hidden;
        }
        .btn-primary:hover { background: #235438; transform: translateY(-2px); box-shadow: 0 6px 20px rgba(46,107,79,0.25); }
        .btn-primary:active { transform: translateY(0) scale(0.97); box-shadow: none; }

        .btn-outline {
          background: transparent;
          color: #2E6B4F;
          border: 1.5px solid #2E6B4F;
          border-radius: 50px;
          padding: 13px 30px;
          font-family: 'DM Sans', sans-serif;
          font-size: 15px;
          font-weight: 500;
          cursor: pointer;
          letter-spacing: 0.02em;
          transition: all 0.2s, transform 0.15s;
          text-decoration: none;
          display: inline-block;
          position: relative;
          overflow: hidden;
        }
        .btn-outline:hover { background: #2E6B4F; color: #fff; transform: translateY(-2px); box-shadow: 0 6px 20px rgba(46,107,79,0.2); }
        .btn-outline:active { transform: translateY(0) scale(0.97); box-shadow: none; }

        @keyframes ripple {
          0% { transform: scale(0); opacity: 0.5; }
          100% { transform: scale(4); opacity: 0; }
        }
        .ripple-effect {
          position: absolute;
          border-radius: 50%;
          width: 60px;
          height: 60px;
          background: rgba(255,255,255,0.35);
          transform: scale(0);
          animation: ripple 0.55s linear;
          pointer-events: none;
          margin-left: -30px;
          margin-top: -30px;
        }

        .service-card {
          background: #fff;
          border: 1px solid #E8E0D5;
          border-radius: 16px;
          padding: 32px 28px;
          transition: box-shadow 0.25s, transform 0.25s;
        }
        .service-card:hover {
          box-shadow: 0 8px 32px rgba(46,107,79,0.10);
          transform: translateY(-4px);
        }

        .testimonial-card {
          background: #fff;
          border: 1px solid #E8E0D5;
          border-radius: 16px;
          padding: 32px 28px;
        }

        .faq-item {
          border-bottom: 1px solid #E8E0D5;
        }
        .faq-btn {
          width: 100%;
          background: none;
          border: none;
          padding: 22px 0;
          text-align: left;
          cursor: pointer;
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-family: 'Lora', serif;
          font-size: 17px;
          color: #1C1C1C;
          font-weight: 500;
        }
        .faq-answer {
          font-family: 'DM Sans', sans-serif;
          font-size: 15px;
          color: #555;
          line-height: 1.75;
          padding-bottom: 20px;
          max-width: 680px;
        }

        .pill-tag {
          display: inline-block;
          background: #EAF4EE;
          color: #2E6B4F;
          font-family: 'DM Sans', sans-serif;
          font-size: 12px;
          font-weight: 500;
          border-radius: 50px;
          padding: 4px 12px;
          letter-spacing: 0.04em;
          text-transform: uppercase;
        }

        @media (max-width: 768px) {
          .hero-grid { flex-direction: column !important; }
          .services-grid { grid-template-columns: 1fr 1fr !important; }
          .steps-grid { grid-template-columns: 1fr 1fr !important; }
          .testimonials-grid { grid-template-columns: 1fr !important; }
        }

        @media (max-width: 520px) {
          .services-grid { grid-template-columns: 1fr !important; }
          .steps-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>

      {/* ── NAV ── */}
      <nav
        style={{
          position: "sticky",
          top: 0,
          zIndex: 100,
          background: "rgba(253,250,246,0.92)",
          backdropFilter: "blur(12px)",
          borderBottom: "1px solid #E8E0D5",
          padding: "0 6vw",
          height: 64,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <span style={{ fontFamily: "'Lora', serif", fontSize: 20, fontWeight: 600, color: "#2E6B4F" }}>
          Dr. Vandana Gupta
        </span>
        <div style={{ display: "flex", gap: 32, alignItems: "center" }}>
          <button onClick={(e) => { addRipple(e); smoothScrollTo("services"); }} className="nav-link" style={{ background: "none", border: "none", cursor: "pointer" }}>Services</button>
          <button onClick={(e) => { addRipple(e); smoothScrollTo("how-it-works"); }} className="nav-link" style={{ background: "none", border: "none", cursor: "pointer" }}>How it works</button>
          <button onClick={(e) => { addRipple(e); smoothScrollTo("testimonials"); }} className="nav-link" style={{ background: "none", border: "none", cursor: "pointer" }}>Stories</button>
          <button onClick={(e) => { addRipple(e); smoothScrollTo("contact"); }} className="btn-primary" style={{ padding: "9px 22px", fontSize: 14 }}>
            Book a call
          </button>
        </div>
      </nav>

      {/* ── HERO ── */}
      <section
        ref={heroRef}
        style={{
          padding: "80px 6vw 60px",
          maxWidth: 1200,
          margin: "0 auto",
        }}
      >
        <div
          className="hero-grid"
          style={{ display: "flex", gap: 60, alignItems: "center" }}
        >
          <div style={{ flex: 1 }}>
            <span className={`pill-tag fade-up ${visible ? "visible" : ""}`}>
              Online Nutrition Consultations
            </span>
            <h1
              className={`fade-up delay-1 ${visible ? "visible" : ""}`}
              style={{
                fontSize: "clamp(38px, 5vw, 60px)",
                fontWeight: 600,
                lineHeight: 1.18,
                marginTop: 20,
                marginBottom: 22,
                letterSpacing: "-0.02em",
              }}
            >
              Eat well.<br />
              <em style={{ color: "#2E6B4F", fontStyle: "italic" }}>Live better.</em><br />
              Feel like you.
            </h1>
            <p
              className={`sans fade-up delay-2 ${visible ? "visible" : ""}`}
              style={{
                fontSize: 17,
                color: "#555",
                lineHeight: 1.75,
                maxWidth: 460,
                marginBottom: 36,
              }}
            >
              I'm Dr. Vandana Gupta, a clinical dietician with 10+ years of experience helping
              people transform their health through food — without giving up the flavours they love.
            </p>
            <div
              className={`fade-up delay-3 ${visible ? "visible" : ""}`}
              style={{ display: "flex", gap: 14, flexWrap: "wrap" }}
            >
              <button onClick={(e) => { addRipple(e); smoothScrollTo("contact"); }} className="btn-primary">Book a free intro call</button>
              <button onClick={(e) => { addRipple(e); smoothScrollTo("services"); }} className="btn-outline">See all services</button>
            </div>
            <div
              className={`sans fade-up delay-4 ${visible ? "visible" : ""}`}
              style={{
                display: "flex",
                gap: 32,
                marginTop: 48,
                flexWrap: "wrap",
              }}
            >
              {[["500+", "Clients helped"], ["10+", "Years experience"], ["6", "Specialisations"]].map(
                ([num, label]) => (
                  <div key={label}>
                    <div style={{ fontSize: 26, fontWeight: 600, color: "#2E6B4F", fontFamily: "'Lora', serif" }}>{num}</div>
                    <div style={{ fontSize: 13, color: "#888", marginTop: 2 }}>{label}</div>
                  </div>
                )
              )}
            </div>
          </div>

          {/* Hero visual */}
          <div
            className={`fade-up delay-2 ${visible ? "visible" : ""}`}
            style={{ flex: "0 0 380px", position: "relative" }}
          >
            <svg viewBox="0 0 340 400" width="340" height="400" xmlns="http://www.w3.org/2000/svg" style={{ borderRadius: 24, display: "block" }}>
              {/* Background */}
              <rect width="340" height="400" fill="#D4EDD9" rx="24"/>

              {/* Scattered leaves top-left */}
              <ellipse cx="40" cy="55" rx="20" ry="9" fill="#81C784" transform="rotate(-35 40 55)"/>
              <ellipse cx="58" cy="36" rx="15" ry="7" fill="#A5D6A7" transform="rotate(-60 58 36)"/>
              <ellipse cx="22" cy="74" rx="12" ry="5" fill="#66BB6A" transform="rotate(-10 22 74)"/>

              {/* Scattered leaves top-right */}
              <ellipse cx="298" cy="50" rx="20" ry="9" fill="#81C784" transform="rotate(35 298 50)"/>
              <ellipse cx="316" cy="70" rx="15" ry="7" fill="#A5D6A7" transform="rotate(60 316 70)"/>
              <ellipse cx="278" cy="32" rx="12" ry="5" fill="#66BB6A" transform="rotate(10 278 32)"/>

              {/* Floating fruits top */}
              {/* Strawberry */}
              <ellipse cx="100" cy="48" rx="14" ry="16" fill="#E53935"/>
              <ellipse cx="100" cy="34" rx="8" ry="5" fill="#66BB6A"/>
              <circle cx="95" cy="44" r="1.5" fill="rgba(255,255,255,0.4)"/>
              <circle cx="103" cy="52" r="1.5" fill="rgba(255,255,255,0.35)"/>
              <circle cx="96" cy="55" r="1.5" fill="rgba(255,255,255,0.3)"/>

              {/* Blueberry cluster top-right area */}
              <circle cx="248" cy="52" r="10" fill="#5C6BC0"/>
              <circle cx="245" cy="48" r="3" fill="rgba(255,255,255,0.25)"/>
              <circle cx="262" cy="44" r="8" fill="#7986CB"/>
              <circle cx="259" cy="41" r="2.5" fill="rgba(255,255,255,0.2)"/>
              <circle cx="254" cy="62" r="9" fill="#5C6BC0"/>

              {/* Chopsticks / spoon top */}
              <rect x="166" y="20" width="4" height="44" fill="#BCAAA4" rx="2"/>
              <ellipse cx="168" cy="68" rx="10" ry="6" fill="#D7CCC8"/>

              {/* Bowl shadow */}
              <ellipse cx="170" cy="318" rx="100" ry="12" fill="rgba(0,0,0,0.08)"/>

              {/* Bowl outer body */}
              <path d="M62 210 Q62 330 170 338 Q278 330 278 210 Z" fill="#FAFAFA"/>
              {/* Bowl rim ellipse */}
              <ellipse cx="170" cy="210" rx="108" ry="28" fill="#F5F5F5"/>
              <ellipse cx="170" cy="210" rx="108" ry="28" fill="none" stroke="#E0E0E0" strokeWidth="2"/>
              {/* Bowl inner rim highlight */}
              <ellipse cx="170" cy="210" rx="90" ry="22" fill="none" stroke="#EEEEEE" strokeWidth="1.5"/>

              {/* Bowl contents base – broth / grain */}
              <ellipse cx="170" cy="210" rx="90" ry="22" fill="#FFF8E1"/>

              {/* Noodles / grain swirl */}
              <path d="M120 205 Q140 195 160 205 Q180 215 200 205 Q220 195 240 205" fill="none" stroke="#FFE082" strokeWidth="5" strokeLinecap="round"/>
              <path d="M115 215 Q135 205 155 215 Q175 225 195 215 Q215 205 235 215" fill="none" stroke="#FFCA28" strokeWidth="4" strokeLinecap="round"/>
              <path d="M125 222 Q145 212 165 222 Q185 232 205 222 Q220 214 232 220" fill="none" stroke="#FFE082" strokeWidth="3" strokeLinecap="round"/>

              {/* Avocado slices in bowl */}
              <ellipse cx="148" cy="204" rx="18" ry="24" fill="#8BC34A" transform="rotate(-10 148 204)"/>
              <ellipse cx="148" cy="204" rx="11" ry="16" fill="#DCEDC8" transform="rotate(-10 148 204)"/>
              <ellipse cx="148" cy="204" rx="6" ry="9" fill="#795548" transform="rotate(-10 148 204)"/>

              {/* Cherry tomato halves in bowl */}
              <circle cx="196" cy="198" r="11" fill="#EF5350"/>
              <ellipse cx="196" cy="198" rx="11" ry="4" fill="#B71C1C" opacity="0.3"/>
              <circle cx="192" cy="194" r="3" fill="rgba(255,255,255,0.3)"/>

              <circle cx="182" cy="220" r="9" fill="#FF7043"/>
              <circle cx="178" cy="216" r="2.5" fill="rgba(255,255,255,0.3)"/>

              {/* Edamame / peas */}
              <ellipse cx="155" cy="222" rx="10" ry="6" fill="#558B2F" transform="rotate(20 155 222)"/>
              <circle cx="150" cy="220" r="4" fill="#7CB342"/>
              <circle cx="158" cy="223" r="4" fill="#7CB342"/>
              <circle cx="165" cy="221" r="4" fill="#689F38"/>

              {/* Sesame seeds scattered */}
              <ellipse cx="172" cy="207" rx="3" ry="2" fill="#FFF9C4" transform="rotate(30 172 207)"/>
              <ellipse cx="185" cy="212" rx="3" ry="2" fill="#FFF9C4" transform="rotate(-20 185 212)"/>
              <ellipse cx="163" cy="214" rx="3" ry="2" fill="#FFF9C4" transform="rotate(10 163 214)"/>
              <ellipse cx="205" cy="208" rx="3" ry="2" fill="#FFF9C4" transform="rotate(40 205 208)"/>

              {/* Spring onion garnish peeking out */}
              <path d="M215 188 Q220 175 218 160" fill="none" stroke="#66BB6A" strokeWidth="3" strokeLinecap="round"/>
              <path d="M222 190 Q228 176 225 158" fill="none" stroke="#81C784" strokeWidth="2.5" strokeLinecap="round"/>
              <ellipse cx="218" cy="158" rx="5" ry="3" fill="#A5D6A7" transform="rotate(-20 218 158)"/>
              <ellipse cx="225" cy="156" rx="4" ry="2.5" fill="#C8E6C9" transform="rotate(15 225 156)"/>

              {/* Chopsticks resting on bowl */}
              <rect x="80" y="196" width="5" height="60" fill="#A1887F" rx="2.5" transform="rotate(-30 80 196)"/>
              <rect x="96" y="192" width="5" height="60" fill="#BCAAA4" rx="2.5" transform="rotate(-30 96 192)"/>

              {/* Scattered ingredients around bowl */}
              {/* Lime wedge left */}
              <path d="M44 270 Q36 252 56 248 Q72 244 74 260 Z" fill="#AED581"/>
              <path d="M44 270 Q36 252 56 248 Q72 244 74 260 Z" fill="none" stroke="#8BC34A" strokeWidth="1"/>
              <line x1="44" y1="270" x2="65" y2="252" stroke="#C5E1A5" strokeWidth="1"/>

              {/* Ginger root right */}
              <ellipse cx="286" cy="268" rx="16" ry="10" fill="#FFF9C4" transform="rotate(25 286 268)"/>
              <ellipse cx="298" cy="276" rx="10" ry="7" fill="#FFFDE7" transform="rotate(10 298 276)"/>
              <ellipse cx="276" cy="278" rx="8" ry="6" fill="#FFF9C4" transform="rotate(-15 276 278)"/>

              {/* Herbs bottom-left */}
              <ellipse cx="70" cy="330" rx="13" ry="5" fill="#66BB6A" transform="rotate(15 70 330)"/>
              <ellipse cx="88" cy="344" rx="11" ry="4" fill="#81C784" transform="rotate(-20 88 344)"/>
              <ellipse cx="54" cy="348" rx="9" ry="4" fill="#A5D6A7" transform="rotate(5 54 348)"/>

              {/* Herbs bottom-right */}
              <ellipse cx="268" cy="336" rx="13" ry="5" fill="#66BB6A" transform="rotate(-15 268 336)"/>
              <ellipse cx="250" cy="350" rx="11" ry="4" fill="#81C784" transform="rotate(20 250 350)"/>
              <ellipse cx="284" cy="352" rx="9" ry="4" fill="#A5D6A7" transform="rotate(-5 284 352)"/>

              {/* Red chilli bottom-center */}
              <path d="M158 370 Q155 355 165 345 Q175 335 178 350 Q180 365 170 375 Z" fill="#E53935"/>
              <ellipse cx="165" cy="344" rx="5" ry="4" fill="#66BB6A" transform="rotate(-20 165 344)"/>
              <path d="M162 362 Q164 352 170 354" fill="none" stroke="#FFCDD2" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
            {/* Floating badge */}
            <div
              style={{
                position: "absolute",
                bottom: 32,
                left: -24,
                background: "#fff",
                border: "1px solid #E8E0D5",
                borderRadius: 14,
                padding: "14px 20px",
                boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
                fontFamily: "'DM Sans', sans-serif",
              }}
            >
              <div style={{ fontSize: 11, color: "#888", textTransform: "uppercase", letterSpacing: "0.06em" }}>Next available</div>
              <div style={{ fontSize: 15, fontWeight: 500, color: "#1C1C1C", marginTop: 2 }}>Tomorrow, 10:00 AM</div>
            </div>
          </div>
        </div>
      </section>

      {/* ── SERVICES ── */}
      <section
        id="services"
        style={{ background: "#F5F0E8", padding: "80px 6vw" }}
      >
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <span className="pill-tag">What I help with</span>
          <h2 style={{ fontSize: "clamp(28px, 4vw, 44px)", fontWeight: 600, marginTop: 16, marginBottom: 12, letterSpacing: "-0.02em" }}>
            Specialisations
          </h2>
          <p className="sans" style={{ color: "#666", fontSize: 16, maxWidth: 500, marginBottom: 48, lineHeight: 1.7 }}>
            Every condition, every goal — approached with individual care and clinical expertise.
          </p>
          <div
            className="services-grid"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: 20,
            }}
          >
            {services.map((s) => (
              <div key={s.title} className="service-card">
                <div style={{ fontSize: 32, marginBottom: 16 }}>{s.icon}</div>
                <h3 style={{ fontSize: 18, fontWeight: 600, marginBottom: 10 }}>{s.title}</h3>
                <p className="sans" style={{ fontSize: 14, color: "#666", lineHeight: 1.7 }}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section id="how-it-works" style={{ padding: "80px 6vw" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <span className="pill-tag">The process</span>
          <h2 style={{ fontSize: "clamp(28px, 4vw, 44px)", fontWeight: 600, marginTop: 16, marginBottom: 48, letterSpacing: "-0.02em" }}>
            How it works
          </h2>
          <div
            className="steps-grid"
            style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 24 }}
          >
            {steps.map((step, i) => (
              <div key={step.num} style={{ position: "relative" }}>
                <div
                  style={{
                    fontFamily: "'Lora', serif",
                    fontSize: 48,
                    fontWeight: 600,
                    color: "#E8E0D5",
                    lineHeight: 1,
                    marginBottom: 16,
                  }}
                >
                  {step.num}
                </div>
                <h3 style={{ fontSize: 17, fontWeight: 600, marginBottom: 10 }}>{step.title}</h3>
                <p className="sans" style={{ fontSize: 14, color: "#666", lineHeight: 1.7 }}>{step.desc}</p>
                {i < steps.length - 1 && (
                  <div
                    style={{
                      position: "absolute",
                      top: 22,
                      right: -12,
                      width: 24,
                      color: "#C8C0B5",
                      fontSize: 20,
                    }}
                  >
                    →
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section
        id="testimonials"
        style={{ background: "#F5F0E8", padding: "80px 6vw" }}
      >
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <span className="pill-tag">Client stories</span>
          <h2 style={{ fontSize: "clamp(28px, 4vw, 44px)", fontWeight: 600, marginTop: 16, marginBottom: 48, letterSpacing: "-0.02em" }}>
            Real results, real people
          </h2>
          <div
            className="testimonials-grid"
            style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }}
          >
            {testimonials.map((t) => (
              <div key={t.name} className="testimonial-card">
                <div style={{ fontSize: 32, color: "#2E6B4F", marginBottom: 16, fontFamily: "'Lora', serif" }}>"</div>
                <p className="sans" style={{ fontSize: 15, color: "#444", lineHeight: 1.8, marginBottom: 24 }}>
                  {t.quote}
                </p>
                <div>
                  <div style={{ fontSize: 15, fontWeight: 600 }}>{t.name}</div>
                  <span className="pill-tag" style={{ marginTop: 6 }}>{t.tag}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section style={{ padding: "80px 6vw" }}>
        <div style={{ maxWidth: 760, margin: "0 auto" }}>
          <span className="pill-tag">FAQ</span>
          <h2 style={{ fontSize: "clamp(28px, 4vw, 44px)", fontWeight: 600, marginTop: 16, marginBottom: 48, letterSpacing: "-0.02em" }}>
            Common questions
          </h2>
          {faqs.map((faq, i) => (
            <div key={i} className="faq-item">
              <button
                className="faq-btn"
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
              >
                <span>{faq.q}</span>
                <span style={{ fontSize: 22, color: "#2E6B4F", fontWeight: 300, lineHeight: 1 }}>
                  {openFaq === i ? "−" : "+"}
                </span>
              </button>
              {openFaq === i && (
                <p className="faq-answer">{faq.a}</p>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA ── */}
      <section
        id="contact"
        style={{
          background: "#2E6B4F",
          padding: "80px 6vw",
          textAlign: "center",
        }}
      >
        <div style={{ maxWidth: 640, margin: "0 auto" }}>
          <h2
            style={{
              fontSize: "clamp(30px, 4vw, 48px)",
              fontWeight: 600,
              color: "#fff",
              lineHeight: 1.2,
              marginBottom: 16,
              letterSpacing: "-0.02em",
            }}
          >
            Ready to start your <em style={{ fontStyle: "italic" }}>health journey?</em>
          </h2>
          <p
            className="sans"
            style={{ color: "rgba(255,255,255,0.75)", fontSize: 16, marginBottom: 36, lineHeight: 1.7 }}
          >
            Book a free 15-minute intro call. No pressure, no commitment — just a conversation
            about where you are and where you want to be.
          </p>
          <a
            href="mailto:hello@drvandanagupta.com"
            style={{
              background: "#fff",
              color: "#2E6B4F",
              border: "none",
              borderRadius: 50,
              padding: "16px 40px",
              fontFamily: "'DM Sans', sans-serif",
              fontSize: 16,
              fontWeight: 500,
              cursor: "pointer",
              textDecoration: "none",
              display: "inline-block",
              transition: "transform 0.15s",
            }}
          >
            Book a free call →
          </a>
          <p className="sans" style={{ color: "rgba(255,255,255,0.5)", fontSize: 13, marginTop: 16 }}>
            Or email: hello@drvandanagupta.com
          </p>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer
        style={{
          background: "#1A1A1A",
          padding: "36px 6vw",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 16,
        }}
      >
        <span style={{ fontFamily: "'Lora', serif", fontSize: 18, color: "#fff" }}>
          Dr. Vandana Gupta
        </span>
        <span className="sans" style={{ fontSize: 13, color: "#888" }}>
          © {new Date().getFullYear()} · Clinical Dietician · Online Consultations
        </span>
      </footer>
    </main>
  );
}
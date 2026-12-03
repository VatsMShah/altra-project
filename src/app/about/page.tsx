"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";

// Fallback Image Component to prevent broken images before user uploads them
function DynamicImage({ src, alt, className }: { src: string; alt: string; className?: string }) {
  const [error, setError] = useState(false);

  if (error) {
    return (
      <div className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#1A1A1A]/5 to-[#1A1A1A]/10 text-[#5f5e5e] border border-black/5 text-center p-6 ${className}`}>
        <span className="material-symbols-outlined text-4xl mb-2 text-[#af101a] opacity-75">image</span>
        <span className="font-semibold text-xs uppercase tracking-wider">{alt}</span>
        <span className="text-[10px] text-[#5f5e5e]/60 mt-1">Place at: {src}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      onError={() => setError(true)}
      loading="lazy"
    />
  );
}

// Scroll Intersection Counter component
function Counter({ target }: { target: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let started = false;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          started = true;
          const duration = 2000;
          const startTime = performance.now();
          const tick = (now: number) => {
            const progress = Math.min((now - startTime) / duration, 1);
            const easeOut = 1 - Math.pow(1 - progress, 3);
            setCount(Math.floor(easeOut * target));
            if (progress < 1) {
              requestAnimationFrame(tick);
            } else {
              setCount(target);
            }
          };
          requestAnimationFrame(tick);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.5 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }
    return () => observer.disconnect();
  }, [target]);

  return <span ref={ref}>{count}</span>;
}

const timelineData = {
  "2000": {
    year: "2000",
    title: "Altra Pure-Chem — Trading Operations Founded",
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    description: "The Group began as a trading entity supplying solvents and industrial chemicals, laying the foundation for a leading chemistry group.",
    points: ["Trading operations established", "Solvents & industrial chemicals supply", "Customer-first philosophy from day one"]
  },
  "2008": {
    year: "2008",
    title: "Distillation Plant Commissioned",
    image: "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    description: "Strategic expansion into manufacturing with advanced distillation capabilities, transitioning from trading to production.",
    points: ["Advanced distillation capabilities", "Transition from trading to manufacturing", "Enhanced production infrastructure"]
  },
  "2012": {
    year: "2012",
    title: "Altra Pharma-Chem Pvt. Ltd. Incorporated",
    image: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    description: "Entry into pharmaceutical and biopharma chemical intermediates with dedicated R&D capabilities.",
    points: ["Pharma & biopharma intermediates", "Dedicated R&D division established", "Regulatory compliance & quality systems"]
  },
  "2026": {
    year: "2026",
    title: "Altra Group — Four Entities, Global Reach",
    image: "https://images.unsplash.com/photo-1581092335895-b51a0b2f6c2c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    description: "Fully integrated group spanning pharma, agro, solvents, and organics — ISO 9001:2015 certified, serving domestic and international markets.",
    points: ["Four integrated entities under one group", "ISO 9001:2015 certified operations", "Domestic & international market presence"]
  }
};

type TimelineYear = "2000" | "2008" | "2012" | "2026";

const testimonials = [
  {
    title: "Best Company!",
    desc: "Podcasting operational change management inside workflows to establish a framework. Taking seamless key performance indicators offline.",
    name: "John Maxwell",
    role: "Team Manager",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80"
  },
  {
    title: "Outstanding Quality!",
    desc: "Altra's commitment to high-purity intermediates is unmatched. Their operational efficiency and quality control set a new benchmark in the industry.",
    name: "Sarah Jenkins",
    role: "Director of Procurement",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80"
  },
  {
    title: "Highly Reliable Partner",
    desc: "We've partnered with Altra for over 5 years. Their consistent delivery and strict safety standards make them our go-to supplier for intermediates.",
    name: "David Chen",
    role: "VP of Operations",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80"
  },
  {
    title: "Seamless Supply Chain",
    desc: "Altra Group has streamlined our supply chain with on-time deliveries and zero defects. Their technical support team is incredibly responsive and knowledgeable.",
    name: "Robert Miles",
    role: "Supply Chain Director",
    avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80"
  }
];

const partners = [
  "Aella",
  "Aero",
  "Fsdb Merchant",
  "Dangote",
  "Hall",
  "Arik",
  "Aella",
  "Aero"
];

interface TeamMember {
  name: string;
  role: string;
  desc: string;
}

const teamData: Record<string, TeamMember> = {
  mithun: {
    name: "Mithun Patil",
    role: "Managing Director & Chief Executive Officer (CEO)",
    desc: "Mithun Patil brings over 25 years of leadership experience in the chemical manufacturing industry. As the Managing Director and CEO, he drives the company's strategic vision, operational excellence, and global expansion initiatives.",
  },
  avinash: {
    name: "Dr. Avinash Mane",
    role: "Director — Technical, Ph.D. Organic Chemistry",
    desc: "Dr. Avinash Mane is a distinguished organic chemist with a Ph.D. in Organic Chemistry. He leads the technical and R&D functions, ensuring innovation, quality, and scientific excellence in all product development and manufacturing processes.",
  },
  saumya: {
    name: "Saumya Bhatt",
    role: "Director & Chief Business Officer (CBO)",
    desc: "Saumya Bhatt is a seasoned business leader with expertise in strategic planning, business development, and global market expansion. As CBO, she oversees commercial operations, client relationships, and new market penetration strategies.",
  },
  kunal: {
    name: "Kunal Mehta",
    role: "Director",
    desc: "Kunal Mehta is a visionary leader with extensive experience in corporate strategy and operational management. He plays a key role in shaping the company's long-term vision and ensuring sustainable growth across all business verticals.",
  },
};

export default function About() {
  // Scroll reveal animations observer
  useEffect(() => {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("active");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    document.querySelectorAll(".reveal, .reveal-up, .reveal-left, .reveal-right").forEach((el) => revealObserver.observe(el));
    return () => revealObserver.disconnect();
  }, []);

  // Leadership Team Modal states
  const [activeTeamMember, setActiveTeamMember] = useState<"mithun" | "avinash" | "saumya" | "kunal" | null>(null);

  const handleOpenTeamModal = (id: "mithun" | "avinash" | "saumya" | "kunal") => {
    setActiveTeamMember(id);
    document.body.style.overflow = "hidden";
  };

  const handleCloseTeamModal = () => {
    setActiveTeamMember(null);
    document.body.style.overflow = "";
  };

  // Timeline year state switcher logic
  const [activeYear, setActiveYear] = useState<TimelineYear>("2000");
  const [isTimelineSwitching, setIsTimelineSwitching] = useState(false);
  const [displayedTimeline, setDisplayedTimeline] = useState(timelineData["2000"]);
  const navRef = useRef<HTMLDivElement>(null);
  const btnRefs = useRef<{ [key: string]: HTMLButtonElement | null }>({});
  const [indicatorStyle, setIndicatorStyle] = useState<React.CSSProperties>({});

  const handleYearChange = (year: TimelineYear) => {
    if (year === activeYear) return;
    setIsTimelineSwitching(true);
    setActiveYear(year);
    setTimeout(() => {
      setDisplayedTimeline(timelineData[year]);
      setIsTimelineSwitching(false);
    }, 400);
  };

  useEffect(() => {
    const updateIndicator = () => {
      const activeBtn = btnRefs.current[activeYear];
      const navEl = navRef.current;
      if (activeBtn && navEl) {
        const navRect = navEl.getBoundingClientRect();
        const btnRect = activeBtn.getBoundingClientRect();
        setIndicatorStyle({
          transform: `translateX(${btnRect.left - navRect.left}px)`,
          width: `${btnRect.width}px`
        });
      }
    };
    updateIndicator();
    window.addEventListener("resize", updateIndicator);
    return () => window.removeEventListener("resize", updateIndicator);
  }, [activeYear]);

  // Testimonials Slider state and animation logic
  const [currentSlide, setCurrentSlide] = useState(0);
  const [animating, setAnimating] = useState(false);
  const [prevSlide, setPrevSlide] = useState<number | null>(null);
  const [slideDirection, setSlideDirection] = useState<"next" | "prev">("next");

  const handlePrev = () => {
    if (animating) return;
    setAnimating(true);
    setSlideDirection("prev");
    setPrevSlide(currentSlide);
    setCurrentSlide((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const handleNext = () => {
    if (animating) return;
    setAnimating(true);
    setSlideDirection("next");
    setPrevSlide(currentSlide);
    setCurrentSlide((prev) => (prev + 1) % testimonials.length);
  };

  useEffect(() => {
    if (prevSlide !== null) {
      const timer = setTimeout(() => {
        setAnimating(false);
        setPrevSlide(null);
      }, 600);
      return () => clearTimeout(timer);
    }
  }, [prevSlide]);

  return (
    <>
      {/* ======================= 1. HERO ======================= */}
      <section className="about-hero" id="hero">
        <div className="about-hero-bg">
          <DynamicImage src="https://static.wixstatic.com/media/8db47d_2e98f798f99b4d09a685f628fa154170~mv2.jpeg" alt="About Altra Group" />
        </div>
        <div className="about-overlay"></div>
        <div className="about-hero-container">
          <div className="breadcrumb reveal" style={{ transitionDelay: ".2s" }}>
            <Link href="/">Home</Link>
            <span className="separator">/</span>
            <span>About Us</span>
          </div>
          <h1 className="about-title reveal" style={{ transitionDelay: ".4s" }}>About Us</h1>
          <div className="hero-accent-line reveal" style={{ transitionDelay: ".6s" }}></div>
        </div>
      </section>

      {/* ======================= 2. ABOUT ALTRA GROUP ======================= */}
      <section className="about-intro" id="about">
        <div className="about-glow"></div>
        <div className="about-glow-secondary"></div>
        <div className="about-container">
          <span className="section-tag reveal">ABOUT ALTRA GROUP</span>
          <h2 className="section-heading reveal">For over 25 years, Altra Group has been the silent engine behind industrial progress, combining scientific precision with sustainable innovation.</h2>
          <div className="intro-grid">
            <div className="intro-item reveal-left">
              <div className="intro-image">
                <DynamicImage src="https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Altra Group Mission" />
              </div>
              <div className="intro-card">
                <h3 className="section-subheading">Our Foundation</h3>
                <p className="section-desc">Established in Ambarnath, Altra Group was built on the belief that chemical manufacturing should be transparent, reliable and driven by uncompromising quality standards.</p>
              </div>
            </div>
            <div className="intro-item reveal-right">
              <div className="intro-image">
                <DynamicImage src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Altra Group Vision" />
              </div>
              <div className="intro-card">
                <h3 className="section-subheading">Our Vision</h3>
                <p className="section-desc">We continue to redefine industrial chemistry through advanced formulations, sustainable practices and customer-focused innovation that delivers long-term value.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ======================= 3. JOURNEY ======================= */}
      <section className="journey-section" id="journey">
        <div className="journey-glow"></div>
        <div className="journey-container">
          <span className="section-tag reveal">OUR JOURNEY</span>
          <h2 className="section-heading reveal">Building Trust Through Decades Of Innovation</h2>

          <div className="timeline-nav reveal" id="timelineNavWrapper" ref={navRef}>
            {(["2000", "2008", "2012", "2026"] as TimelineYear[]).map((yr) => (
              <button
                key={yr}
                ref={(el) => {
                  btnRefs.current[yr] = el;
                }}
                className={`timeline-btn ${activeYear === yr ? "active" : ""}`}
                onClick={() => handleYearChange(yr)}
              >
                {yr}
              </button>
            ))}
            <div
              style={{
                position: "absolute",
                bottom: 0,
                left: 0,
                height: "3px",
                backgroundColor: "#af101a",
                background: "linear-gradient(90deg, #af101a, #ff3b4d)",
                transition: "transform .4s cubic-bezier(.22,1,.36,1), width .4s cubic-bezier(.22,1,.36,1)",
                zIndex: 2,
                ...indicatorStyle
              }}
            ></div>
          </div>

          <div className={`timeline-content ${isTimelineSwitching ? "switching" : ""}`} id="timelineContent">
            <div className="timeline-image reveal-left">
              <DynamicImage src={displayedTimeline.image} alt={`Altra Journey ${displayedTimeline.year}`} />
            </div>
            <div className="timeline-text reveal-right">
              <span className="timeline-year" id="timelineYear">{displayedTimeline.year}</span>
              <h3 id="timelineTitle">{displayedTimeline.title}</h3>
              <p id="timelineDescription">{displayedTimeline.description}</p>
              <ul id="timelineList">
                {displayedTimeline.points.map((pt, i) => (
                  <li key={i}>{pt}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ======================= 4. ACHIEVEMENT ======================= */}
      <section className="achievement-section" id="achievement">
        <div className="bg-map"></div>
        <div className="bg-rig"></div>
        <div className="achievement-container">
          <div className="reveal" style={{ width: "100%" }}>
            <span className="section-tag">ACHIEVEMENT</span>
            <h2 className="section-heading">Company Achievement</h2>
          </div>

          <div className="achievement-grid">
            <div className="achievement-item reveal">
              <h3><Counter target={50} />+</h3>
              <div className="line"></div>
              <p>Drilling Fields</p>
            </div>
            <div className="achievement-item reveal">
              <h3><Counter target={49} />%</h3>
              <div className="line"></div>
              <p>Market Share</p>
            </div>
            <div className="achievement-item reveal">
              <h3><Counter target={20} />m</h3>
              <div className="line"></div>
              <p>Tons Produced</p>
            </div>
            <div className="achievement-item reveal">
              <h3><Counter target={25} />k</h3>
              <div className="line"></div>
              <p>Active Projects</p>
            </div>
          </div>

          <div className="achievement-bottom-grid">
            <div className="promo-card reveal-left">
              <DynamicImage src="https://static.wixstatic.com/media/8db47d_5cb8bceb824f4b3cae74b8b14bebaa34~mv2.jpeg" alt="Industrial Factory" />
              <div className="promo-overlay">
                <span className="section-tag" style={{ color: "#ff3b4d" }}>START YOUR PROJECT</span>
                <h3 className="section-subheading" style={{ fontSize: "clamp(1.5rem, 2.5vw, 1.75rem)" }}>Metallurgical products of the highest class</h3>
                <Link href="/#contact" className="section-btn">
                  Contact Us <span className="material-symbols-outlined">arrow_forward</span>
                </Link>
              </div>
            </div>
            <div className="graph-card reveal-right">
              <div className="chart-container">
                <svg width="100%" height="100%" viewBox="0 0 400 200" preserveAspectRatio="none">
                  <line x1="0" y1="50" x2="400" y2="50" stroke="#333333" strokeWidth={1} />
                  <line x1="0" y1="100" x2="400" y2="100" stroke="#333333" strokeWidth={1} />
                  <line x1="0" y1="150" x2="400" y2="150" stroke="#333333" strokeWidth={1} />
                  <defs>
                    <linearGradient id="grad1" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="rgba(175,16,26,0.3)" stopOpacity={1} />
                      <stop offset="100%" stopColor="rgba(175,16,26,0)" stopOpacity={1} />
                    </linearGradient>
                  </defs>
                  <path d="M0,150 L50,120 L100,140 L150,80 L200,100 L250,40 L300,60 L350,20 L400,30 L400,200 L0,200 Z" fill="url(#grad1)" />
                  <polyline points="0,150 50,120 100,140 150,80 200,100 250,40 300,60 350,20 400,30" fill="none" stroke="#af101a" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
                  <circle cx={150} cy={80} r={4} fill="#1A1A1A" stroke="#af101a" strokeWidth={2} />
                  <circle cx={250} cy={40} r={4} fill="#1A1A1A" stroke="#af101a" strokeWidth={2} />
                  <circle cx={350} cy={20} r={4} fill="#1A1A1A" stroke="#af101a" strokeWidth={2} />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ======================= 5. PARTNERS ======================= */}
      <section className="partners-section" id="partners">
        <div className="bg-industrial-illustration"></div>
        <div className="partners-container">
          <div className="partners-content reveal-left">
            <span className="section-tag">OUR CLIENTS & PARTNERS</span>
            <h2 className="section-heading">Trusted By Industry Leaders</h2>
            <p className="section-desc">Delivering precision intermediates and reliable manufacturing solutions to global pharmaceutical and industrial giants.</p>
          </div>
          <div className="partners-grid">
            {partners.map((partner, index) => (
              <div key={index} className="logo-tile reveal-right">
                <span className={`logo-placeholder ${partner.length > 8 ? "small-text" : ""}`}>{partner}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ======================= LEADERSHIP TEAM ======================= */}
      <section className="strengths-section">
        <div className="strengths-container">
          <div className="strengths-header">
            <div className="reveal">
              <span className="section-tag">Management</span>
              <h2 className="section-heading">Leadership Team</h2>
            </div>
          </div>
          <div className="strengths-grid">
            <div className="strength-card reveal-up" style={{ transitionDelay: ".1s" }} onClick={() => handleOpenTeamModal("mithun")}>
              <div className="card-image">
                <DynamicImage src="/assets/images/team-mithun.jpg" alt="Mithun Patil" />
              </div>
              <div className="card-socials">
                <a href="#" aria-label="LinkedIn" onClick={(e) => e.stopPropagation()}>
                  <svg viewBox="0 0 24 24">
                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.77 3.77 0 0 0-3.34-3.73 3.64 3.64 0 0 0-3.14 1.68V10.5H8.5v7h3.52v-3.88c0-1 .19-1.96 1.42-1.96 1.24 0 1.26 1.16 1.26 2v3.84h3.52M6.5 10.5v7h2.5v-7H6.5M7.75 6.5a1.25 1.25 0 1 0 0 2.5 1.25 1.25 0 0 0 0-2.5z" />
                  </svg>
                </a>
                <a href="#" aria-label="Twitter" onClick={(e) => e.stopPropagation()}>
                  <svg viewBox="0 0 24 24">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                  </svg>
                </a>
              </div>
              <div className="card-info">
                <h3 className="card-name">Mithun Patil</h3>
                <span className="card-position">
                  Managing Director &<br />
                  Chief Executive Officer (CEO)
                </span>
              </div>
            </div>

            <div className="strength-card reveal-up" style={{ transitionDelay: ".25s" }} onClick={() => handleOpenTeamModal("avinash")}>
              <div className="card-image">
                <DynamicImage src="/assets/images/team-avinash.jpg" alt="Dr. Avinash Mane" />
              </div>
              <div className="card-socials">
                <a href="#" aria-label="LinkedIn" onClick={(e) => e.stopPropagation()}>
                  <svg viewBox="0 0 24 24">
                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.77 3.77 0 0 0-3.34-3.73 3.64 3.64 0 0 0-3.14 1.68V10.5H8.5v7h3.52v-3.88c0-1 .19-1.96 1.42-1.96 1.24 0 1.26 1.16 1.26 2v3.84h3.52M6.5 10.5v7h2.5v-7H6.5M7.75 6.5a1.25 1.25 0 1 0 0 2.5 1.25 1.25 0 0 0 0-2.5z" />
                  </svg>
                </a>
                <a href="#" aria-label="Twitter" onClick={(e) => e.stopPropagation()}>
                  <svg viewBox="0 0 24 24">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                  </svg>
                </a>
              </div>
              <div className="card-info">
                <h3 className="card-name">Dr. Avinash Mane</h3>
                <span className="card-position">
                  Director — Technical<br />
                  Ph.D. Organic Chemistry
                </span>
              </div>
            </div>

            <div className="strength-card reveal-up" style={{ transitionDelay: ".4s" }} onClick={() => handleOpenTeamModal("saumya")}>
              <div className="card-image">
                <DynamicImage src="/assets/images/team-saumya.jpg" alt="Saumya Bhatt" />
              </div>
              <div className="card-socials">
                <a href="#" aria-label="LinkedIn" onClick={(e) => e.stopPropagation()}>
                  <svg viewBox="0 0 24 24">
                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.77 3.77 0 0 0-3.34-3.73 3.64 3.64 0 0 0-3.14 1.68V10.5H8.5v7h3.52v-3.88c0-1 .19-1.96 1.42-1.96 1.24 0 1.26 1.16 1.26 2v3.84h3.52M6.5 10.5v7h2.5v-7H6.5M7.75 6.5a1.25 1.25 0 1 0 0 2.5 1.25 1.25 0 0 0 0-2.5z" />
                  </svg>
                </a>
                <a href="#" aria-label="Twitter" onClick={(e) => e.stopPropagation()}>
                  <svg viewBox="0 0 24 24">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                  </svg>
                </a>
              </div>
              <div className="card-info">
                <h3 className="card-name">Saumya Bhatt</h3>
                <span className="card-position">
                  Director &<br />
                  Chief Business Officer (CBO)
                </span>
              </div>
            </div>

            <div className="strength-card reveal-up" style={{ transitionDelay: ".55s" }} onClick={() => handleOpenTeamModal("kunal")}>
              <div className="card-image">
                <DynamicImage src="/assets/images/team-kunal.jpg" alt="Kunal Mehta" />
              </div>
              <div className="card-socials">
                <a href="#" aria-label="LinkedIn" onClick={(e) => e.stopPropagation()}>
                  <svg viewBox="0 0 24 24">
                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.77 3.77 0 0 0-3.34-3.73 3.64 3.64 0 0 0-3.14 1.68V10.5H8.5v7h3.52v-3.88c0-1 .19-1.96 1.42-1.96 1.24 0 1.26 1.16 1.26 2v3.84h3.52M6.5 10.5v7h2.5v-7H6.5M7.75 6.5a1.25 1.25 0 1 0 0 2.5 1.25 1.25 0 0 0 0-2.5z" />
                  </svg>
                </a>
                <a href="#" aria-label="Twitter" onClick={(e) => e.stopPropagation()}>
                  <svg viewBox="0 0 24 24">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                  </svg>
                </a>
              </div>
              <div className="card-info">
                <h3 className="card-name">Kunal Mehta</h3>
                <span className="card-position">Director</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ======================= TEAM BIO MODAL OVERLAY ======================= */}
      {activeTeamMember && (
        <div className="team-modal-overlay active" onClick={(e) => e.target === e.currentTarget && handleCloseTeamModal()}>
          <div className="team-modal-shell">
            <div className="team-modal-rig">
              <div className="team-modal-string-glow"></div>
              <div className="team-modal-string"></div>
              <div className="team-modal-string-dot"></div>
              <div className="team-modal-content">
                <button className="team-modal-close" onClick={handleCloseTeamModal}>
                  ✕
                </button>
                <div className="team-modal-body">
                  <h3 className="team-modal-name">
                    {teamData[activeTeamMember].name}
                  </h3>
                  <span className="team-modal-role">
                    {teamData[activeTeamMember].role}
                  </span>
                  <div className="team-modal-divider"></div>
                  <p className="team-modal-desc">
                    {teamData[activeTeamMember].desc}
                  </p>
                  <div className="team-modal-socials">
                    <a href="#" aria-label="LinkedIn">
                      <svg viewBox="0 0 24 24">
                        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.77 3.77 0 0 0-3.34-3.73 3.64 3.64 0 0 0-3.14 1.68V10.5H8.5v7h3.52v-3.88c0-1 .19-1.96 1.42-1.96 1.24 0 1.26 1.16 1.26 2v3.84h3.52M6.5 10.5v7h2.5v-7H6.5M7.75 6.5a1.25 1.25 0 1 0 0 2.5 1.25 1.25 0 0 0 0-2.5z" />
                      </svg>
                    </a>
                    <a href="#" aria-label="Twitter">
                      <svg viewBox="0 0 24 24">
                        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                      </svg>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ======================= 6. TESTIMONIALS ======================= */}
      <section className="testimonial-section" id="testimonials">
        <div className="testimonial-container">
          <div className="testimonial-image reveal" style={{ transitionDelay: ".1s" }}>
            <DynamicImage src="https://images.unsplash.com/photo-1581091226033-d5c48150dbaa?ixlib=rb-4.0.3&auto=format&fit=crop&w=1400&q=80" alt="Industrial Worker" />
          </div>
          <div className="testimonial-content reveal" style={{ transitionDelay: ".3s" }}>
            <div className="bg-pattern"></div>
            <div className="content-wrapper">
              <span className="section-tag"><span className="material-symbols-outlined">settings</span>Testimonials</span>
              <h2 className="section-heading">What Client Say</h2>

              <div id="testimonialSlider">
                {testimonials.map((test, index) => {
                  let className = "slide-content";
                  if (index === currentSlide) {
                    className += " active";
                  } else if (index === prevSlide) {
                    className += slideDirection === "next" ? " exit-left" : " exit-right";
                  } else {
                    if (animating && index === currentSlide) {
                      className += slideDirection === "next" ? " prepare-right" : " prepare-left";
                    }
                  }

                  return (
                    <div key={index} className={className}>
                      <div className="review-block">
                        <div className="avatar">
                          <DynamicImage src={test.avatar} alt={test.name} />
                        </div>
                        <div className="review-text-wrapper">
                          <h4 className="review-title">{test.title}</h4>
                          <p className="review-desc">{test.desc}</p>
                          <div className="quote-icon">&quot;</div>
                        </div>
                      </div>
                      <hr className="divider" />
                      <div className="client-info">
                        <h5 className="client-name">{test.name}</h5>
                        <span className="client-role">{test.role}</span>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="nav-buttons">
                <button className="nav-btn" id="prevBtn" aria-label="Previous" onClick={handlePrev}>
                  <span className="material-symbols-outlined">arrow_back</span>
                </button>
                <button className="nav-btn" id="nextBtn" aria-label="Next" onClick={handleNext}>
                  <span className="material-symbols-outlined">arrow_forward</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

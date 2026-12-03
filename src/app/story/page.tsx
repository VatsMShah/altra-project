"use client";

import React, { useEffect, useState, useRef } from "react";
import Link from "next/link";

// Fallback Image Component to prevent broken images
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

export default function StoryPage() {
  // Intersection reveal animations observer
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

  return (
    <>
      {/* ======================= 1. HERO ======================= */}
      <section className="story-page-hero" id="hero">
        <div className="story-page-hero-bg">
          <DynamicImage src="https://static.wixstatic.com/media/8db47d_2e98f798f99b4d09a685f628fa154170~mv2.jpeg" alt="Our Story" />
        </div>
        <div className="story-page-hero-overlay"></div>
        <div className="story-page-hero-container">
          <div className="breadcrumb reveal" style={{ transitionDelay: ".2s" }}>
            <Link href="/">Home</Link>
            <span className="separator">/</span>
            <span>Our Story</span>
          </div>
          <h1 className="story-page-hero-title reveal" style={{ transitionDelay: ".4s" }}>Our Story</h1>
          <div className="story-page-hero-accent-line reveal" style={{ transitionDelay: ".6s" }}></div>
        </div>
      </section>

      {/* ======================= 2. OUR JOURNEY TIMELINE ======================= */}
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
    </>
  );
}

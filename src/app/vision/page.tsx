"use client";

import React, { useEffect, useState } from "react";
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

export default function VisionPage() {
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

  return (
    <>
      {/* ======================= 1. HERO ======================= */}
      <section className="vision-page-hero" id="hero">
        <div className="vision-page-hero-bg">
          <DynamicImage src="https://static.wixstatic.com/media/8db47d_2e98f798f99b4d09a685f628fa154170~mv2.jpeg" alt="Vision & Mission" />
        </div>
        <div className="vision-page-hero-overlay"></div>
        <div className="vision-page-hero-container">
          <div className="breadcrumb reveal" style={{ transitionDelay: ".2s" }}>
            <Link href="/">Home</Link>
            <span className="separator">/</span>
            <span>Vision & Mission</span>
          </div>
          <h1 className="vision-page-hero-title reveal" style={{ transitionDelay: ".4s" }}>Vision & Mission</h1>
          <div className="vision-page-hero-accent-line reveal" style={{ transitionDelay: ".6s" }}></div>
        </div>
      </section>

      {/* ======================= 2. VISION & MISSION CARD SECTION ======================= */}
      <section className="vm-wrapper">
        <div className="vm-card reveal" style={{ transitionDelay: ".1s" }}>
          <div className="vm-bg-text">VISION</div>
          <div className="vm-content">
            <span className="vm-number">01</span>
            <div className="vm-title">Strategic Vision</div>
            <p className="vm-desc">
              To become the global benchmark for sustainable chemistry by integrating green innovation and smart manufacturing, ensuring a healthier planet for future generations.
            </p>
            <div className="vm-line"></div>
          </div>
        </div>
        <div className="vm-card reveal" style={{ transitionDelay: ".3s" }}>
          <div className="vm-bg-text">MISSION</div>
          <div className="vm-content">
            <span className="vm-number">02</span>
            <div className="vm-title">Our Mission</div>
            <p className="vm-desc">
              To deliver unmatched value to our stakeholders through technical excellence, ethical partnerships, and a zero-incident safety mindset in every operation we undertake.
            </p>
            <div className="vm-line"></div>
          </div>
        </div>
      </section>
    </>
  );
}

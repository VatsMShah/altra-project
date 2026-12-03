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

export default function SafetyPage() {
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
      <section className="safety-page-hero" id="hero">
        <div className="safety-page-hero-bg">
          <DynamicImage src="https://static.wixstatic.com/media/8db47d_2e98f798f99b4d09a685f628fa154170~mv2.jpeg" alt="Our Safety" />
        </div>
        <div className="safety-page-hero-overlay"></div>
        <div className="safety-page-hero-container">
          <div className="breadcrumb reveal" style={{ transitionDelay: ".2s" }}>
            <Link href="/">Home</Link>
            <span className="separator">/</span>
            <span>Our Safety</span>
          </div>
          <h1 className="safety-page-hero-title reveal" style={{ transitionDelay: ".4s" }}>Our Safety</h1>
          <div className="safety-page-hero-accent-line reveal" style={{ transitionDelay: ".6s" }}></div>
        </div>
      </section>

      {/* ======================= 2. SAFETY DETAILED CONTENT ======================= */}
      <section className="safety-section">
        {/* Decorative Background Glow */}
        <div className="safety-glow"></div>

        <div className="safety-container">
          
          {/* INTRO SECTION */}
          <div className="safety-intro reveal">
            <span className="section-tag">OUR COMMITMENT</span>
            <h2 className="safety-intro-heading">Safety First,<br />Always</h2>
            <p className="safety-intro-text">At Altra Group, safety is not just a compliance requirement—it is the core of our operational philosophy. We prioritize the well-being of our people, communities, and the environment through rigorous standards and continuous innovation in industrial safety.</p>
          </div>

          {/* SAFETY CARDS GRID */}
          <div className="safety-grid">
            
            {/* Card 1 */}
            <div className="safety-card reveal" style={{ transitionDelay: "0.1s" }}>
              <span className="material-symbols-outlined safety-card-icon">health_and_safety</span>
              <h3 className="safety-card-title">Occupational Health & Safety</h3>
              <ul className="safety-card-list">
                <li>Mandatory PPE enforcement across all facilities</li>
                <li>Periodic health surveillance and check-ups</li>
                <li>SDS & GHS labelling compliance</li>
                <li>Safe chemical storage protocols</li>
                <li>Industrial-grade ventilation systems</li>
              </ul>
            </div>

            {/* Card 2 */}
            <div className="safety-card reveal" style={{ transitionDelay: "0.2s" }}>
              <span className="material-symbols-outlined safety-card-icon">precision_manufacturing</span>
              <h3 className="safety-card-title">Process & Equipment Safety</h3>
              <ul className="safety-card-list">
                <li>Regular equipment calibration and certification</li>
                <li>Automated fail-safe mechanisms</li>
                <li>Hazard operability studies (HAZOP)</li>
                <li>Pressure vessel integrity checks</li>
                <li>Strict preventive maintenance schedules</li>
              </ul>
            </div>

            {/* Card 3 */}
            <div className="safety-card reveal" style={{ transitionDelay: "0.3s" }}>
              <span className="material-symbols-outlined safety-card-icon">local_fire_department</span>
              <h3 className="safety-card-title">Chemical & Fire Safety</h3>
              <ul className="safety-card-list">
                <li>Advanced fire suppression systems</li>
                <li>Chemical compatibility matrices enforced</li>
                <li>Static electricity control measures</li>
                <li>Spill containment infrastructure</li>
                <li>Real-time gas leak monitoring</li>
              </ul>
            </div>

            {/* Card 4 */}
            <div className="safety-card reveal" style={{ transitionDelay: "0.4s" }}>
              <span className="material-symbols-outlined safety-card-icon">eco</span>
              <h3 className="safety-card-title">Environmental & Waste</h3>
              <ul className="safety-card-list">
                <li>Zero Liquid Discharge (ZLD) operations</li>
                <li>Effluent treatment plants (ETP)</li>
                <li>Hazardous waste segregation and disposal</li>
                <li>Emission control and monitoring</li>
                <li>Resource recovery and recycling programs</li>
              </ul>
            </div>

            {/* Card 5 */}
            <div className="safety-card reveal" style={{ transitionDelay: "0.5s" }}>
              <span className="material-symbols-outlined safety-card-icon">warning</span>
              <h3 className="safety-card-title">Emergency Preparedness</h3>
              <ul className="safety-card-list">
                <li>Comprehensive ERP manuals and protocols</li>
                <li>On-site emergency mock drills</li>
                <li>Mutual aid agreements with local agencies</li>
                <li>Dedicated emergency response teams</li>
                <li>Crisis communication infrastructure</li>
              </ul>
            </div>

            {/* Card 6 */}
            <div className="safety-card reveal" style={{ transitionDelay: "0.6s" }}>
              <span className="material-symbols-outlined safety-card-icon">school</span>
              <h3 className="safety-card-title">Safety Culture & Training</h3>
              <ul className="safety-card-list">
                <li>Behavioral-based safety programs</li>
                <li>Monthly safety audits and inspections</li>
                <li>Leadership safety walks</li>
                <li>Near-miss reporting system</li>
                <li>Continuous skill development workshops</li>
              </ul>
            </div>

          </div>

          {/* CERTIFICATIONS STRIP */}
          <div className="safety-cert-strip reveal" style={{ transitionDelay: "0.2s" }}>
            <h3 className="safety-cert-heading">Certifications & Compliance</h3>
            <div className="safety-cert-badges">
              <div className="safety-cert-badge">
                <span className="material-symbols-outlined">verified</span>
                ISO 9001:2015
              </div>
              <div className="safety-cert-badge">
                <span className="material-symbols-outlined">verified</span>
                ISO 14001:2015
              </div>
              <div className="safety-cert-badge">
                <span className="material-symbols-outlined">verified</span>
                ISO 45001:2018
              </div>
              <div className="safety-cert-badge">
                <span className="material-symbols-outlined">gavel</span>
                Factories Act
              </div>
              <div className="safety-cert-badge">
                <span className="material-symbols-outlined">gavel</span>
                MPCB & CPCB Norms
              </div>
            </div>
          </div>

        </div>
      </section>
    </>
  );
}

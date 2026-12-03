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

export default function RndPage() {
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
      <section className="rnd-page-hero" id="hero">
        <div className="rnd-page-hero-bg">
          <DynamicImage src="https://static.wixstatic.com/media/8db47d_2e98f798f99b4d09a685f628fa154170~mv2.jpeg" alt="R&D Facility" />
        </div>
        <div className="rnd-page-hero-overlay"></div>
        <div className="rnd-page-hero-container">
          <div className="breadcrumb reveal" style={{ transitionDelay: ".2s" }}>
            <Link href="/">Home</Link>
            <span className="separator">/</span>
            <span>R&D Facility</span>
          </div>
          <h1 className="rnd-page-hero-title reveal" style={{ transitionDelay: ".4s" }}>R&D Facility</h1>
          <div className="rnd-page-hero-accent-line reveal" style={{ transitionDelay: ".6s" }}></div>
        </div>
      </section>

      {/* ======================= 2. QUALITY CONTROL LAB ======================= */}
      <section className="rnd-split-section" id="qc-lab">
        <div className="rnd-split-container">
          <div className="rnd-split-image-panel">
            <div className="rnd-image-frame clip-bottom-right reveal-left" style={{ transitionDelay: ".3s" }}>
              <div className="rnd-image-wrapper">
                <DynamicImage
                  src="/assets/images/ChatGPT Image Jul 14, 2026, 08_36_39 AM (1).png"
                  alt="Quality Control Lab in R&D"
                />
              </div>
            </div>
          </div>
          <div className="rnd-split-text-panel reveal" style={{ transitionDelay: ".2s" }}>
            <span className="rnd-section-tag">R&D Labs</span>
            <h2 className="rnd-section-heading">Quality Control Lab in R&D</h2>
            <p className="rnd-section-subtext">
              Our state-of-the-art Quality Control (QC) laboratory plays a pivotal role in our Research & Development process, ensuring every product meets the highest standards of identity, purity, potency, and safety.
            </p>
            <div className="rnd-features-list">
              <div className="rnd-feature-item">
                <h4 className="rnd-feature-title">Identity, Purity, Potency & Safety</h4>
                <p className="rnd-feature-desc">Ensure identity, purity, potency, and safety of agro and pharma products.</p>
              </div>
              <div className="rnd-feature-item">
                <h4 className="rnd-feature-title">In-Process Material Monitoring</h4>
                <p className="rnd-feature-desc">Monitor in-process materials and guide process optimization.</p>
              </div>
              <div className="rnd-feature-item">
                <h4 className="rnd-feature-title">Impurity Characterization</h4>
                <p className="rnd-feature-desc">Characterize impurities, degradants, and residual solvents.</p>
              </div>
              <div className="rnd-feature-item">
                <h4 className="rnd-feature-title">Regulatory Support</h4>
                <p className="rnd-feature-desc">Support regulatory submissions (e.g., DMFs, ANDAs).</p>
              </div>
              <div className="rnd-feature-item">
                <h4 className="rnd-feature-title">Stability Studies</h4>
                <p className="rnd-feature-desc">Enable stability studies under ICH guidelines.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ======================= 3. INSTRUMENTS IN QC LAB ======================= */}
      <section className="rnd-split-section" id="qc-instruments">
        <div className="rnd-split-container reverse">
          <div className="rnd-split-image-panel">
            <div className="rnd-image-frame clip-top-right reveal-right" style={{ transitionDelay: ".3s" }}>
              <div className="rnd-image-wrapper">
                <DynamicImage
                  src="/assets/images/ChatGPT Image Jul 14, 2026, 09_00_29 AM (1).png"
                  alt="Instruments in Our QC Lab"
                />
              </div>
            </div>
          </div>
          <div className="rnd-split-text-panel reveal" style={{ transitionDelay: ".2s" }}>
            <span className="rnd-section-tag">Analytical Suite</span>
            <h2 className="rnd-section-heading">Instruments in Our QC Lab</h2>
            <p className="rnd-section-subtext">
              Our state-of-the-art Quality Control laboratory is equipped with advanced analytical instruments to ensure precision, accuracy, and compliance in every product we develop and distribute.
            </p>
            <div className="rnd-features-grid">
              <div className="rnd-feature-item">
                <h4 className="rnd-feature-title">HPLC/UPLC</h4>
                <p className="rnd-feature-desc">Assay, purity, related substances, degradation product</p>
              </div>
              <div className="rnd-feature-item">
                <h4 className="rnd-feature-title">GC</h4>
                <p className="rnd-feature-desc">Residual solvents, volatile impurities</p>
              </div>
              <div className="rnd-feature-item">
                <h4 className="rnd-feature-title">LC-MS/GC-MS</h4>
                <p className="rnd-feature-desc">Structural elucidation of unknowns, impurity ID</p>
              </div>
              <div className="rnd-feature-item">
                <h4 className="rnd-feature-title">NMR (1H, 13C)</h4>
                <p className="rnd-feature-desc">Structure confirmation, impurity analysis</p>
              </div>
              <div className="rnd-feature-item">
                <h4 className="rnd-feature-title">IR/FTIR</h4>
                <p className="rnd-feature-desc">Functional group analysis, material ID</p>
              </div>
              <div className="rnd-feature-item">
                <h4 className="rnd-feature-title">UV-Vis</h4>
                <p className="rnd-feature-desc">API assay, stability checks</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ======================= 4. SCALE-UP & PILOT PLANT ======================= */}
      <section className="rnd-split-section" id="pilot-plant">
        <div className="rnd-split-container">
          <div className="rnd-split-image-panel">
            <div className="rnd-image-frame clip-bottom-right reveal-left" style={{ transitionDelay: ".3s" }}>
              <div className="rnd-image-wrapper">
                <DynamicImage
                  src="/assets/images/ChatGPT Image Jul 14, 2026, 09_06_20 AM (1).png"
                  alt="R&D Pilot Facility"
                />
              </div>
            </div>
          </div>
          <div className="rnd-split-text-panel reveal" style={{ transitionDelay: ".2s" }}>
            <span className="rnd-section-tag">Scale-Up & Characterization</span>
            <h2 className="rnd-section-heading">Analytical Equipment & Scale-Up</h2>
            <p className="rnd-section-subtext">
              Our scale-up processes and pilot facility are backed by high-precision equipment to validate product parameters under strict safety guidelines.
            </p>
            <div className="rnd-features-grid">
              <div className="rnd-feature-item">
                <h4 className="rnd-feature-title">KF Titration</h4>
                <p className="rnd-feature-desc">Moisture content (Karl Fischer)</p>
              </div>
              <div className="rnd-feature-item">
                <h4 className="rnd-feature-title">Melting Point/DSC</h4>
                <p className="rnd-feature-desc">Purity, polymorph identification</p>
              </div>
              <div className="rnd-feature-item">
                <h4 className="rnd-feature-title">XRD</h4>
                <p className="rnd-feature-desc">Polymorph, crystallinity analysis</p>
              </div>
              <div className="rnd-feature-item">
                <h4 className="rnd-feature-title">TGA</h4>
                <p className="rnd-feature-desc">Thermal stability, water content (loss on drying)</p>
              </div>
              <div className="rnd-feature-item">
                <h4 className="rnd-feature-title">pH Meter</h4>
                <p className="rnd-feature-desc">pH of solutions/suspensions</p>
              </div>
              <div className="rnd-feature-item">
                <h4 className="rnd-feature-title">TOC Analyzer</h4>
                <p className="rnd-feature-desc">Cleaning validation, water quality</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

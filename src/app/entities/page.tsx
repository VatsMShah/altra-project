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

export default function EntitiesPage() {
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
      <section className="entities-page-hero" id="hero">
        <div className="entities-page-hero-bg">
          <DynamicImage src="https://static.wixstatic.com/media/8db47d_2e98f798f99b4d09a685f628fa154170~mv2.jpeg" alt="Our Entities" />
        </div>
        <div className="entities-page-hero-overlay"></div>
        <div className="entities-page-hero-container">
          <div className="breadcrumb reveal" style={{ transitionDelay: ".2s" }}>
            <Link href="/">Home</Link>
            <span className="separator">/</span>
            <span>Our Entities</span>
          </div>
          <h1 className="entities-page-hero-title reveal" style={{ transitionDelay: ".4s" }}>Our Entities</h1>
          <div className="entities-page-hero-accent-line reveal" style={{ transitionDelay: ".6s" }}></div>
        </div>
      </section>

      {/* ======================= 2. FOUR ENTITIES ======================= */}
      <section className="section-fixed-entities" id="portfolio">
        <div className="entities-container">
          <div className="text-center mb-8 sm:mb-12 lg:mb-14 reveal">
            <span className="entities-tag">The Four Entities</span>
            <h2 className="entities-headline">Strategic Business Pillars</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5 sm:gap-6 lg:gap-8">
            <Link href="/agro" className="entity-card reveal cursor-pointer block text-left">
              <div className="relative overflow-hidden aspect-[4/3]">
                <DynamicImage src="/assets/images/1.avif" alt="Agro-Chem" className="w-full h-full object-cover" />
                <div className="entity-corner-accent"></div>
              </div>
              <div className="p-5 sm:p-6">
                <h3 className="font-headline-md text-charcoal-black mb-3 entities-title">Altra Agro-Chem</h3>
                <p className="text-secondary font-body-md mb-5 entities-desc">
                  Driving agricultural efficiency through advanced agro-chemical formulations.
                </p>
                <span className="entities-link text-primary">
                  View Products <span className="material-symbols-outlined text-sm align-middle">arrow_forward</span>
                </span>
              </div>
            </Link>
            <Link href="/pharma" className="entity-card reveal cursor-pointer block text-left">
              <div className="relative overflow-hidden aspect-[4/3]">
                <DynamicImage src="/assets/images/2.avif" alt="Pharma-Chem" className="w-full h-full object-cover" />
                <div className="entity-corner-accent"></div>
              </div>
              <div className="p-5 sm:p-6">
                <h3 className="font-headline-md text-charcoal-black mb-3 entities-title">Altra Pharma-Chem</h3>
                <p className="text-secondary font-body-md mb-5 entities-desc">
                  Specialized intermediates for global pharmaceutical active ingredients.
                </p>
                <span className="entities-link text-primary">
                  View Products <span className="material-symbols-outlined text-sm align-middle">arrow_forward</span>
                </span>
              </div>
            </Link>
            <Link href="/pharma" className="entity-card reveal cursor-pointer block text-left">
              <div className="relative overflow-hidden aspect-[4/3]">
                <DynamicImage src="/assets/images/3.avif" alt="Pure-Chem" className="w-full h-full object-cover" />
                <div className="entity-corner-accent"></div>
              </div>
              <div className="p-5 sm:p-6">
                <h3 className="font-headline-md text-charcoal-black mb-3 entities-title">Altra Pure-Chem</h3>
                <p className="text-secondary font-body-md mb-5 entities-desc">
                  Ultra-high purity chemicals for precision research and analysis.
                </p>
                <span className="entities-link text-primary">
                  View Products <span className="material-symbols-outlined text-sm align-middle">arrow_forward</span>
                </span>
              </div>
            </Link>
            <Link href="/pharma" className="entity-card reveal cursor-pointer block text-left">
              <div className="relative overflow-hidden aspect-[4/3]">
                <DynamicImage src="/assets/images/photo-1581091226825-a6a2a5aee158.avif" alt="Organics" className="w-full h-full object-cover" />
                <div className="entity-corner-accent"></div>
              </div>
              <div className="p-5 sm:p-6">
                <h3 className="font-headline-md text-charcoal-black mb-3 entities-title">Altra Organics</h3>
                <p className="text-secondary font-body-md mb-5 entities-desc">
                  Organic synthesis solutions for diverse industrial applications.
                </p>
                <span className="entities-link text-primary">
                  View Products <span className="material-symbols-outlined text-sm align-middle">arrow_forward</span>
                </span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* ======================= 3. READY TO PARTNER (CTA) ======================= */}
      <section className="cta-section">
        <div className="cta-container reveal">
          <span className="section-tag">Get In Touch</span>
          <h2>
            Ready to Partner
            <br className="hidden sm:block" />
            with Altra Group?
          </h2>
          <p>
            Whether you need custom synthesis, large-scale manufacturing, or high-purity intermediates, our technical team is ready to discuss your specific requirements.
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <a href="mailto:info@altragroup.com" className="primary-btn">
              <span className="material-symbols-outlined">mail</span> Send Inquiry
            </a>
            <a href="tel:+1234567890" className="outline-btn">
              <span className="material-symbols-outlined">call</span> Contact Sales
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

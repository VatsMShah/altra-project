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

export default function LeadershipPage() {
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

  return (
    <>
      {/* ======================= 1. HERO ======================= */}
      <section className="leadership-page-hero" id="hero">
        <div className="leadership-page-hero-bg">
          <DynamicImage src="https://static.wixstatic.com/media/8db47d_2e98f798f99b4d09a685f628fa154170~mv2.jpeg" alt="Leadership" />
        </div>
        <div className="leadership-page-hero-overlay"></div>
        <div className="leadership-page-hero-container">
          <div className="breadcrumb reveal" style={{ transitionDelay: ".2s" }}>
            <Link href="/">Home</Link>
            <span className="separator">/</span>
            <span>Leadership</span>
          </div>
          <h1 className="leadership-page-hero-title reveal" style={{ transitionDelay: ".4s" }}>Leadership</h1>
          <div className="leadership-page-hero-accent-line reveal" style={{ transitionDelay: ".6s" }}></div>
        </div>
      </section>

      {/* ======================= 2. LEADERSHIP TEAM ======================= */}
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
                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.77 3.77 0 0 0-3.34-3.73 3.64 3.64 0 0 0-3.14 1.68V10.5H8.5v7h3.52v-3.88c0-1 .19-1.96(e) => e.stopPropagation()1.42-1.96 1.24 0 1.26 1.16 1.26 2v3.84h3.52M6.5 10.5v7h2.5v-7H6.5M7.75 6.5a1.25 1.25 0 1 0 0 2.5 1.25 1.25 0 0 0 0-2.5z" />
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
    </>
  );
}

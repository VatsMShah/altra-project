"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";

// Fallback Image Component to prevent broken images
function DynamicImage({ src, alt, className }: { src: string; alt: string; className?: string }) {
  const [error, setError] = useState(false);

  if (error) {
    return (
      <div className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#1A1A1A]/5 to-[#1A1A1A]/10 text-[#5f5e5e] border border-black/5 text-center p-6 ${className}`}>
        <span className="material-symbols-outlined text-4xl mb-2 text-[#af101a] opacity-75">image</span>
        <span className="font-semibold text-xs uppercase tracking-wider">${alt}</span>
        <span className="text-[10px] text-[#5f5e5e]/60 mt-1">Place at: ${src}</span>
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

interface ProductA {
  id: number;
  name: string;
  cas: string;
  application: string;
  pdf: string;
}

interface ProductB {
  id: number;
  name: string;
  cas: string;
  pdf: string;
}

interface TeamMember {
  name: string;
  role: string;
  desc: string;
}

const setAProducts: ProductA[] = [
  {
    "id": 1,
    "name": "3-Nitro-o-xylene (3-NOX)",
    "cas": "83-41-0",
    "application": "Pesticides",
    "pdf": "#"
  },
  {
    "id": 2,
    "name": "4-Nitro-o-xylene (4-NOX)",
    "cas": "99-51-4",
    "application": "Pendimethalin",
    "pdf": "#"
  },
  {
    "id": 3,
    "name": "3-Methyl-2-nitrobenzoic acid (MNBA)",
    "cas": "5437-38-7",
    "application": "Chlorantraniliprole",
    "pdf": "#"
  },
  {
    "id": 4,
    "name": "2-Amino-5-cyano-N,3-dimethylbenzamide (ACNMBA)",
    "cas": "890707-29-6",
    "application": "Cyantraniliprole",
    "pdf": "#"
  },
  {
    "id": 5,
    "name": "2-amino-5-chloro-3-methylbenzoic acid (ACMB)",
    "cas": "20776-67-4",
    "application": "Chlorantraniliprole",
    "pdf": "#"
  },
  {
    "id": 6,
    "name": "2-Amino-5-chloro-N,3-dimethylbenzamide (ACLMBA)",
    "cas": "890707-28-5",
    "application": "Chlorantraniliprole",
    "pdf": "#"
  },
  {
    "id": 7,
    "name": "2,4-Xylidine",
    "cas": "95-68-1",
    "application": "Pesticides",
    "pdf": "#"
  },
  {
    "id": 8,
    "name": "3,4-Xylidine",
    "cas": "95-64-7",
    "application": "Pesticides",
    "pdf": "#"
  },
  {
    "id": 9,
    "name": "2,3-Xylidine",
    "cas": "87-59-2",
    "application": "Pesticides",
    "pdf": "#"
  },
  {
    "id": 10,
    "name": "3-BroMo-1-(3-chloropyridin-2-yl)-1H-pyrazole-5-carboxylic acid",
    "cas": "500011-86-9",
    "application": "Chlorantraniliprole",
    "pdf": "#"
  },
  {
    "id": 11,
    "name": "3-nitrophthalic acid",
    "cas": "603-11-2",
    "application": "Flubendiamide",
    "pdf": "#"
  },
  {
    "id": 12,
    "name": "3-Nitrophthalic Anhydride",
    "cas": "641-70-3",
    "application": "Flubendiamide",
    "pdf": "#"
  },
  {
    "id": 13,
    "name": "3-Aminophthalic Acid",
    "cas": "5434-20-8",
    "application": "Flubendiamide",
    "pdf": "#"
  },
  {
    "id": 14,
    "name": "4-Aminoisobenzofuran-1,3-dione",
    "cas": "17395-99-2",
    "application": "Flubendiamide",
    "pdf": "#"
  }
];
const setBProducts: ProductB[] = [
  {
    "id": 1,
    "name": "N'-tert-Butyl-N'-(3,5-dimethylbenzoyl)-3-methoxy-2-methylbenzohydrazide",
    "cas": "161050-58-4",
    "pdf": "#"
  },
  {
    "id": 2,
    "name": "3-Bromo-N-[4-chloro-2-methyl-6-[(methylamino)carbonyl]phenyl]-1-(3-chloro-2-pyridinyl)-1H-pyrazole-5-carboxamide",
    "cas": "500008-45-7",
    "pdf": "#"
  },
  {
    "id": 3,
    "name": "3-Bromo-1-(3-chloro-2-pyridyl)-4'-cyano-2'-methyl-6'-(methylcarbamoyl)pyrazole-5-carboxanilide",
    "cas": "736994-63-1",
    "pdf": "#"
  },
  {
    "id": 4,
    "name": "1-(3-chloropyridin-2-yl)-N-[4-cyano-2-methyl-6-(methylcarbamoyl)phenyl]-3-{[5-(trifluoromethyl)-2H-tetrazol-2-yl]methyl}-1H-pyrazole-5-carboxamide",
    "cas": "1229654-66-3",
    "pdf": "#"
  },
  {
    "id": 5,
    "name": "(E)-1-(2-Chloro-1,3-thiazol-5-yl methyl)-3-methyl-2-nitroguanidine",
    "cas": "1031756-98-5",
    "pdf": "#"
  },
  {
    "id": 6,
    "name": "3-[(2-Chloro-5-thiazolyl)methyl]-5-methyl-4-nitroiminotetrahydro-1,3,5-oxadiazine",
    "cas": "210880-92-5",
    "pdf": "#"
  },
  {
    "id": 7,
    "name": "3-Iodo-N2-(2-methyl-1-(methylsulfonyl)propan-2-yl)-N1-(2-methyl-4-(perfluoropropan-2-yl)phenyl)phthalamide",
    "cas": "153719-23-4",
    "pdf": "#"
  },
  {
    "id": 8,
    "name": "Methyl N-[2-[[1-(4-chlorophenyl)pyrazol-3-yl]oxymethyl]phenyl]-N-methoxycarbamate",
    "cas": "272451-65-7",
    "pdf": "#"
  },
  {
    "id": 9,
    "name": "3-[5-(Difluoromethoxy)-1-methyl-3-(trifluoromethyl)pyrazol-4-ylmethylsulfonyl]-4,5-dihydro-5,5-dimethyl-1,2-oxazole",
    "cas": "175013-18-0",
    "pdf": "#"
  },
  {
    "id": 10,
    "name": "3-BroMo-1-(3-chloropyridin-2-yl)-1H-pyrazole-5-carboxylic acid",
    "cas": "447399-55-5",
    "pdf": "#"
  }
];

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

export default function AgroPage() {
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

  // Tabs states ("a" or "b")
  const [activeTab, setActiveTab] = useState<"a" | "b">("a");

  // Application/AI filter states for Set A
  const [activeFilter, setActiveFilter] = useState("All");

  const uniqueApplications = ["All", ...Array.from(new Set(setAProducts.map((p) => p.application)))];

  const filteredSetA = activeFilter === "All"
    ? setAProducts
    : setAProducts.filter((p) => p.application === activeFilter);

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
      <section className="agro-hero" id="hero">
        <div className="agro-hero-bg">
          <DynamicImage src="https://static.wixstatic.com/media/8db47d_2e98f798f99b4d09a685f628fa154170~mv2.jpeg" alt="Altra Agro-Chem" />
        </div>
        <div className="agro-hero-overlay"></div>
        <div className="agro-hero-container">
          <div className="breadcrumb reveal" style={{ transitionDelay: ".2s" }}>
            <Link href="/">Home</Link>
            <span className="separator">/</span>
            <span>Products</span>
          </div>
          <h1 className="agro-hero-title reveal" style={{ transitionDelay: ".4s" }}>Altra Agro</h1>
          <div className="agro-hero-accent-line reveal" style={{ transitionDelay: ".6s" }}></div>
        </div>
      </section>

      {/* ======================= 2. AGRO-CHEM INTRO ======================= */}
      <section className="agro-intro-section" id="intro">
        <div className="agro-intro-text-panel">
          <div className="agro-intro-badge reveal" style={{ transitionDelay: ".1s" }}>ISO 9001:2015 Certified</div>
          <span className="agro-intro-tag reveal" style={{ transitionDelay: ".2s" }}>ALTRA AGRO-CHEM</span>
          <h1 className="agro-intro-title reveal" style={{ transitionDelay: ".4s" }}>Doing Chemistry<br />Differently</h1>
          <p className="agro-intro-body reveal" style={{ transitionDelay: ".6s" }}>
            Manufacturer of high-quality agrochemicals and intermediates. Driving sustainable agriculture through innovative chemical solutions.
          </p>
          <div className="agro-intro-cta reveal" style={{ transitionDelay: ".8s" }}>
            <Link href="/#contact" className="agro-intro-btn">Contact Us <span className="arrow">→</span></Link>
          </div>
        </div>
        <div className="agro-intro-image-panel">
          <div className="image-frame reveal-right" style={{ transitionDelay: ".4s" }}>
            <DynamicImage src="/assets/images/1.avif" alt="Altra Agro-Chem Facility" />
          </div>
        </div>
      </section>

      {/* ======================= 3. ABOUT COMPANY ======================= */}
      <section className="agro-about-section" id="about-company">
        <div className="bg-dots"></div>
        <div className="agro-about-container">
          <div className="agro-about-grid">
            <div className="reveal" style={{ transitionDelay: ".1s" }}>
              <span className="section-tag">About Company</span>
              <div className="tag-line"></div>
              <h2 className="section-heading">Precision Chemistry<br />at Scale</h2>
              <p className="section-body">
                We manufacture and supply high-quality Specialty Chemicals, Intermediates and Regulatory Starting Materials (RSMs) of Active Ingredients to domestic and global Agricultural sectors.
              </p>
              <p className="section-body">
                Our focus is on manufacturing high-end products involving complex chemistries, backed by an in-house state-of-the-art R&D Centre that ensures innovation, precision, and compliance.
              </p>
              <p className="section-body">
                We build lasting partnerships through customer-centric solutions tailored to each client's requirements.
              </p>
            </div>
            <div className="reveal" style={{ transitionDelay: ".3s" }}>
              <span className="section-tag">By the Numbers</span>
              <div className="tag-line"></div>
              <p className="section-body">
                A dedicated technical team covering Project, R&D, Manufacturing, QC, and QA ensures swift, customized solutions — delivered as per agreed timelines and quality standards.
              </p>
              <div className="agro-highlight-block">
                <p>Innovation-driven manufacturing with a relentless focus on quality, compliance, and customer partnership.</p>
              </div>
            </div>
          </div>
          <div className="agro-stats-grid">
            <div className="agro-stat-card reveal" style={{ transitionDelay: ".2s" }}>
              <span className="agro-stat-number">24+</span>
              <div className="agro-stat-divider"></div>
              <span className="agro-stat-label">Agro Intermediates</span>
            </div>
            <div className="agro-stat-card reveal" style={{ transitionDelay: ".35s" }}>
              <span className="agro-stat-number">Tier-1</span>
              <div className="agro-stat-divider"></div>
              <span className="agro-stat-label">Global Partners</span>
            </div>
            <div className="agro-stat-card reveal" style={{ transitionDelay: ".5s" }}>
              <span className="agro-stat-number">CDMO</span>
              <div className="agro-stat-divider"></div>
              <span className="agro-stat-label">/ CRO Services</span>
            </div>
            <div className="agro-stat-card reveal" style={{ transitionDelay: ".65s" }}>
              <span className="agro-stat-number">100%</span>
              <div className="agro-stat-divider"></div>
              <span className="agro-stat-label">Quality Compliance</span>
            </div>
          </div>
        </div>
      </section>

      {/* ======================= 4. WHO WE ARE ======================= */}
      <section className="agro-who-section" id="who-we-are">
        <div className="bg-dots"></div>
        <div className="agro-who-container">
          <div className="agro-who-grid">
            <div className="agro-who-image reveal-left" style={{ transitionDelay: ".2s" }}>
              <div className="image-frame">
                <DynamicImage src="/assets/images/1.avif" alt="Science Driven Agriculture Lab" />
              </div>
            </div>
            <div className="agro-who-text">
              <span className="section-tag reveal" style={{ transitionDelay: ".1s" }}>WHO WE ARE</span>
              <h2 className="section-heading reveal" style={{ transitionDelay: ".3s" }}>Science Driven<br />Agriculture</h2>
              <p className="section-body reveal" style={{ transitionDelay: ".5s" }}>
                At Altra Agro-Chem, we bridge the gap between cutting-edge chemical research and practical agricultural solutions. Our state-of-the-art facilities and dedicated R&D team ensure that every product we manufacture meets the highest global standards for efficacy, safety, and environmental sustainability.
              </p>
              <ul className="agro-feature-list reveal" style={{ transitionDelay: ".6s" }}>
                <li>Advanced Agrochemical Formulations</li>
                <li>Stringent Quality Control Protocols</li>
                <li>Sustainable Farming Solutions</li>
                <li>Eco-friendly Chemical Synthesis</li>
              </ul>
              <div className="agro-accent-line reveal" style={{ transitionDelay: ".8s" }}></div>
            </div>
          </div>
        </div>
      </section>

      {/* ======================= VISION & MISSION ======================= */}
      <section className="vm-wrapper">
        <div className="vm-card">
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
        <div className="vm-card">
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

      {/* ======================= 5. PRODUCT PORTFOLIO ======================= */}
      <section className="agro-product-section" id="products">
        <div className="bg-dots"></div>
        <div className="agro-product-container">
          <div className="reveal">
            <span className="section-tag">Product Portfolio</span>
            <h2 className="section-heading">Range of Agro Intermediates</h2>
            <p className="section-subtext">High-quality agrochemical intermediates across multiple active ingredient applications</p>
          </div>
          <div className="reveal" style={{ transitionDelay: ".2s" }}>
            {/* Tabs Selector */}
            <div className="agro-tab-nav">
              <button
                className={`agro-tab-btn ${activeTab === "a" ? "active" : ""}`}
                onClick={() => { setActiveTab("a"); setActiveFilter("All"); }}
              >
                Set A — Intermediates
              </button>
              <button
                className={`agro-tab-btn ${activeTab === "b" ? "active" : ""}`}
                onClick={() => { setActiveTab("b"); }}
              >
                Set B — Advanced
              </button>
            </div>

            {/* Filter bar only shows on Set A */}
            {activeTab === "a" && (
              <>
                <div className="agro-filter-bar" id="filterBar">
                  <div className="agro-filter-label">
                    <span className="material-symbols-outlined">tune</span>
                    <span>Filter by Application</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {uniqueApplications.map((api) => (
                      <button
                        key={api}
                        className={`agro-api-chip ${api === activeFilter ? "active" : ""}`}
                        onClick={() => setActiveFilter(api)}
                      >
                        {api}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="agro-result-count">
                  <p>Showing <span style={{ fontWeight: 700, color: "#111111" }}>{filteredSetA.length}</span> intermediates</p>
                </div>
              </>
            )}

            <div className="agro-table-wrapper">
              <table className="agro-prod-table w-full text-left">
                <thead>
                  {activeTab === "a" ? (
                    <tr>
                      <th className="w-12 text-center">#</th>
                      <th>Agro Intermediate</th>
                      <th>CAS No</th>
                      <th>Application / AI</th>
                      <th className="text-center">PDF</th>
                    </tr>
                  ) : (
                    <tr>
                      <th className="w-12 text-center">#</th>
                      <th>Agro Intermediate</th>
                      <th>CAS No</th>
                      <th className="text-center">PDF</th>
                    </tr>
                  )}
                </thead>
                <tbody>
                  {activeTab === "a" ? (
                    filteredSetA.map((p, idx) => (
                      <tr key={p.id}>
                        <td className="agro-row-id">{idx + 1}</td>
                        <td style={{ fontWeight: 500 }}>{p.name}</td>
                        <td className="agro-cas-no">{p.cas}</td>
                        <td>
                          <span className="agro-app-badge">{p.application}</span>
                        </td>
                        <td className="text-center">
                          <a href={p.pdf} target="_blank" rel="noopener noreferrer" className="agro-pdf-btn">
                            <span className="material-symbols-outlined">picture_as_pdf</span>View PDF
                          </a>
                        </td>
                      </tr>
                    ))
                  ) : (
                    setBProducts.map((p, idx) => (
                      <tr key={p.id}>
                        <td className="agro-row-id">{idx + 1}</td>
                        <td style={{ fontWeight: 500 }}>{p.name}</td>
                        <td className="agro-cas-no">{p.cas}</td>
                        <td className="text-center">
                          <a href={p.pdf} target="_blank" rel="noopener noreferrer" className="agro-pdf-btn">
                            <span className="material-symbols-outlined">picture_as_pdf</span>View PDF
                          </a>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* ======================= 6. OUR USP ======================= */}
      <section className="agro-usp-section" id="usp">
        <div className="bg-dots"></div>
        <div className="agro-usp-container">
          <div className="reveal">
            <span className="section-tag">Our USP</span>
            <h2 className="section-heading">Why Choose Altra Agro</h2>
          </div>
          <div className="agro-usp-grid">
            <div className="agro-usp-card reveal" style={{ transitionDelay: ".1s" }}>
              <div className="agro-card-icon-box">
                <span className="material-symbols-outlined">factory</span>
              </div>
              <h3 className="agro-card-title">State-of-the-Art Facility</h3>
              <p className="agro-card-body">Modern manufacturing infrastructure built for precision, safety, and large-scale agro chemical production.</p>
            </div>
            <div className="agro-usp-card reveal" style={{ transitionDelay: ".2s" }}>
              <div className="agro-card-icon-box">
                <span className="material-symbols-outlined">route</span>
              </div>
              <h3 className="agro-card-title">Route Scouting & Feasibility</h3>
              <p className="agro-card-body">In-depth feasibility studies and synthesis route development for complex agro intermediates.</p>
            </div>
            <div className="agro-usp-card reveal" style={{ transitionDelay: ".3s" }}>
              <div className="agro-card-icon-box">
                <span className="material-symbols-outlined">tune</span>
              </div>
              <h3 className="agro-card-title">Process Optimization</h3>
              <p className="agro-card-body">Fit-for-purpose optimization ensuring maximum yield, efficiency, and compliance at every step.</p>
            </div>
            <div className="agro-usp-card reveal" style={{ transitionDelay: ".4s" }}>
              <div className="agro-card-icon-box">
                <span className="material-symbols-outlined">height</span>
              </div>
              <h3 className="agro-card-title">Scale Up & Tech Transfer</h3>
              <p className="agro-card-body">Seamless transition from lab-scale to commercial-scale with complete technical documentation.</p>
            </div>
            <div className="agro-usp-card reveal" style={{ transitionDelay: ".5s" }}>
              <div className="agro-card-icon-box">
                <span className="material-symbols-outlined">verified</span>
              </div>
              <h3 className="agro-card-title">Quality Control</h3>
              <p className="agro-card-body">Rigorous QC with batch-to-batch consistency, purity verification, and full compliance tracking.</p>
            </div>
            <div className="agro-usp-card reveal" style={{ transitionDelay: ".6s" }}>
              <div className="agro-card-icon-box">
                <span className="material-symbols-outlined">science</span>
              </div>
              <h3 className="agro-card-title">In-House R&D Centre</h3>
              <p className="agro-card-body">State-of-the-art R&D ensuring continuous innovation, precision synthesis, and regulatory compliance.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ======================= 7. CUSTOM CDMO / CRO SERVICES ======================= */}
      <section className="agro-cdmo-section" id="what-we-offer">
        <div className="agro-cdmo-wrapper">
          <div className="agro-cdmo-image-panel">
            <div className="agro-cdmo-image-bg">
              <DynamicImage src="/assets/images/1.avif" alt="Altra Agro Manufacturing Facility" />
            </div>
            <div className="agro-cdmo-overlay"></div>
            <div className="agro-cdmo-image-content">
              <span className="agro-intro-tag reveal" style={{ transitionDelay: ".1s" }}>CUSTOM MANUFACTURING</span>
              <h1 className="agro-cdmo-title reveal" style={{ transitionDelay: ".3s" }}>CDMO / CRO<br />Services</h1>
              <p className="agro-cdmo-intro reveal" style={{ transitionDelay: ".5s" }}>
                We deliver timely, customized, and compliant agrochemical solutions through our dedicated CDMO/CRO vertical — tailored to each client's exact specifications and timelines.
              </p>
            </div>
          </div>
          <div className="agro-cdmo-details-panel">
            <span className="agro-detail-tag reveal" style={{ transitionDelay: ".2s" }}>What We Offer</span>
            <h2 className="agro-detail-heading reveal" style={{ transitionDelay: ".4s" }}>End-to-End Chemical<br />Manufacturing Solutions</h2>
            <div className="agro-services-list">
              <div className="agro-service-block reveal-right" style={{ transitionDelay: ".3s" }}>
                <span className="agro-block-number">01</span>
                <div className="agro-block-content">
                  <h4>Route Scouting & Feasibility Studies</h4>
                  <p>Assessing multiple synthesis routes to optimize yield, purity, and cost-efficiency for complex agro intermediates.</p>
                </div>
              </div>
              <div className="agro-service-block reveal-right" style={{ transitionDelay: ".45s" }}>
                <span className="agro-block-number">02</span>
                <div className="agro-block-content">
                  <h4>Process Optimization</h4>
                  <p>Optimizing processes for scalability, safety, and regulatory compliance from initial concept to commercial production.</p>
                </div>
              </div>
              <div className="agro-service-block reveal-right" style={{ transitionDelay: ".6s" }}>
                <span className="agro-block-number">03</span>
                <div className="agro-block-content">
                  <h4>Scale Up & Tech Transfer</h4>
                  <p>Seamless transition from lab-scale to commercial-scale manufacturing with complete technical documentation and robust protocols.</p>
                </div>
              </div>
              <div className="agro-service-block reveal-right" style={{ transitionDelay: ".75s" }}>
                <span className="agro-block-number">04</span>
                <div className="agro-block-content">
                  <h4>Quality Control & Assurance</h4>
                  <p>Rigorous QC at every stage ensuring batch-to-batch consistency, purity verification, and full compliance tracking.</p>
                </div>
              </div>
            </div>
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
    </>
  );
}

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

interface PharmaProduct {
  id: number;
  name: string;
  cas: string;
  api: string;
  pdf: string;
}

const pharmaProducts: PharmaProduct[] = [
  {
    "id": 1,
    "name": "Methyl 6-methylnicotinate (M6MN)",
    "cas": "5470-70-2",
    "api": "Etoricoxib",
    "pdf": "#"
  },
  {
    "id": 2,
    "name": "1-(6-Methylpyridin-3-yl)-2-[4-(methylsulfonyl)phenyl]ethanone (Ketosulfone)",
    "cas": "221615-75-4",
    "api": "Etoricoxib",
    "pdf": "#"
  },
  {
    "id": 3,
    "name": "4-(Methylsulfonyl)phenylacetic acid (MSP)",
    "cas": "90536-66-6",
    "api": "Etoricoxib",
    "pdf": "#"
  },
  {
    "id": 4,
    "name": "4-(Methylthio)benzeneacetonitrile (MTBC)",
    "cas": "38746-92-8",
    "api": "Etoricoxib",
    "pdf": "#"
  },
  {
    "id": 5,
    "name": "2-Chloro-1,3 Bis(Dimethylamino) Trimethinium Hexafluorophosphate",
    "cas": "249561-98-6",
    "api": "Etoricoxib",
    "pdf": "#"
  },
  {
    "id": 6,
    "name": "6-methylnicotinic acid (6MNA)",
    "cas": "3222-47-7",
    "api": "Etoricoxib",
    "pdf": "#"
  },
  {
    "id": 7,
    "name": "2-chloro-6-methylbenzoic acid (CMBA)",
    "cas": "21327-86-6",
    "api": "Duvelisib",
    "pdf": "#"
  },
  {
    "id": 8,
    "name": "3-(2-Chloroethyl)-2-methyl-9-(phenylmethoxy)-4H-pyrido[1,2-a]pyrimidin-4-one",
    "cas": "147687-17-0",
    "api": "Paliperidone",
    "pdf": "#"
  },
  {
    "id": 9,
    "name": "3-(2-Chloroethyl)-9-hydroxy-2-methyl-6,7,8,9-tetrahydro-4H-pyrido[1,2-a]pyrimidin-4-one",
    "cas": "130049-82-0",
    "api": "Paliperidone",
    "pdf": "#"
  },
  {
    "id": 10,
    "name": "4,5,6,7-tetrahydrothieno[3,2-c]pyridine-2-carboxylic acid",
    "cas": "116118-98-0",
    "api": "Edoxaban",
    "pdf": "#"
  },
  {
    "id": 11,
    "name": "Ethyl [(5-chloropyridin-2-yl)amino](oxo)acetate",
    "cas": "349125-08-2",
    "api": "Edoxaban",
    "pdf": "#"
  },
  {
    "id": 12,
    "name": "1-(2-Pyrimidinyl)piperazine",
    "cas": "20980-22-7",
    "api": "Buspirone",
    "pdf": "#"
  },
  {
    "id": 13,
    "name": "2-[4-(4-Bromobutyl)-1-piperazinyl]pyrimidine",
    "cas": "87789-48-8",
    "api": "Buspirone",
    "pdf": "#"
  },
  {
    "id": 14,
    "name": "[(3S)-3-amino-2-oxo-2,3,4,5-tetrahydro-1H-1-benzazepin-1-yl]acetic acid",
    "cas": "88372-47-8",
    "api": "Benazepril",
    "pdf": "#"
  },
  {
    "id": 15,
    "name": "2-[2-(2,2,2-Trifluoroethoxy)phenoxy]ethyl Methanesulfonate",
    "cas": "160969-03-9",
    "api": "Silodosin",
    "pdf": "#"
  },
  {
    "id": 16,
    "name": "5-[(2R)-2-aminopropyl]-1-[3-(benzoyloxy)propyl]-2,3-dihydro-1H-indole-7-carbonitrile",
    "cas": "239463-85-5",
    "api": "Silodosin",
    "pdf": "#"
  },
  {
    "id": 17,
    "name": "1-[3-(Benzoyloxy)propyl]-2,3-dihydro-5-(2-nitropropyl)-1H-indole-7-carbonitrile",
    "cas": "350797-56-7",
    "api": "Silodosin",
    "pdf": "#"
  },
  {
    "id": 18,
    "name": "1-[3-(Benzoyloxy)propyl]-2,3-dihydro-5-(2-oxopropyl)-1H-indole-7-carbonitrile",
    "cas": "350797-57-8",
    "api": "Silodosin",
    "pdf": "#"
  },
  {
    "id": 19,
    "name": "2-(2,2,2-Trifluoroethoxy)phenol",
    "cas": "160968-99-0",
    "api": "Silodosin",
    "pdf": "#"
  },
  {
    "id": 20,
    "name": "2-(4-Nitrophenyl) butyric acid (NPBA)",
    "cas": "7463-53-8",
    "api": "Indobufen",
    "pdf": "#"
  },
  {
    "id": 21,
    "name": "2,3-Xylidine",
    "cas": "87-59-2",
    "api": "Mefanamic Acid",
    "pdf": "#"
  },
  {
    "id": 22,
    "name": "2-(hydroxymethyl)-3-nitrobenzoic acid",
    "cas": "2385152-82-7",
    "api": "Lenalidomide",
    "pdf": "#"
  },
  {
    "id": 23,
    "name": "Methyl 2-(hydroxymethyl)-3-nitrobenzoate",
    "cas": "1628915-10-5",
    "api": "Lenalidomide",
    "pdf": "#"
  },
  {
    "id": 24,
    "name": "3-amino-2-(hydroxymethyl)benzoic acid",
    "cas": "1780762-90-4",
    "api": "Lenalidomide",
    "pdf": "#"
  },
  {
    "id": 25,
    "name": "Methyl 3-amino-2-(hydroxymethyl)benzoate",
    "cas": "2091024-66-5",
    "api": "Lenalidomide",
    "pdf": "#"
  },
  {
    "id": 26,
    "name": "2,2,2-Trifluoro ethylamine",
    "cas": "753-90-2",
    "api": "Afoxolaner/Fluralaner",
    "pdf": "#"
  },
  {
    "id": 27,
    "name": "1-(3-Chloro-5-(trifluoromethyl)phenyl)-2,2,2-trifluoroethanone",
    "cas": "1125812-58-9",
    "api": "Afoxolaner",
    "pdf": "#"
  },
  {
    "id": 28,
    "name": "1-(3,4-Dichlorophenyl)-2,2,2-trifluoroethanone",
    "cas": "130336-16-2",
    "api": "Fluralaner",
    "pdf": "#"
  },
  {
    "id": 29,
    "name": "1-(3,4-Dimethylphenyl)hydrazine hydrochloride",
    "cas": "60481-51-8",
    "api": "Eltrombopag",
    "pdf": "#"
  },
  {
    "id": 30,
    "name": "4-Aminobenzamidine dihydrochloride",
    "cas": "2498-50-2",
    "api": "Dabigatron",
    "pdf": "#"
  },
  {
    "id": 31,
    "name": "3-[(3-Amino-4-methylamino-benzoyl)-pyridin-2-yl-amino]-propionic acid ethyl ester",
    "cas": "212322-56-0",
    "api": "Dabigatron",
    "pdf": "#"
  },
  {
    "id": 32,
    "name": "Ethyl 3-((4-(methylamino)-3-nitrobenzoyl)(pyridin-2-yl)amino)propanoate",
    "cas": "429659-01-8",
    "api": "Dabigatron",
    "pdf": "#"
  }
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

export default function PharmaPage() {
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

  // Filter chips logic
  const [activeFilter, setActiveFilter] = useState("All");

  const uniqueApis = ["All", ...Array.from(new Set(pharmaProducts.map((p) => p.api)))];

  const filteredProducts = activeFilter === "All"
    ? pharmaProducts
    : pharmaProducts.filter((p) => p.api === activeFilter);

  return (
    <>
      {/* ======================= 1. HERO ======================= */}
      <section className="pharma-hero" id="hero">
        <div className="pharma-hero-bg">
          <DynamicImage src="https://static.wixstatic.com/media/8db47d_2e98f798f99b4d09a685f628fa154170~mv2.jpeg" alt="Altra Pharma" />
        </div>
        <div className="pharma-hero-overlay"></div>
        <div className="pharma-hero-container">
          <div className="breadcrumb reveal" style={{ transitionDelay: ".2s" }}>
            <Link href="/">Home</Link>
            <span className="separator">/</span>
            <span>Products</span>
          </div>
          <h1 className="pharma-hero-title reveal" style={{ transitionDelay: ".4s" }}>Altra Pharma</h1>
          <div className="pharma-hero-accent-line reveal" style={{ transitionDelay: ".6s" }}></div>
        </div>
      </section>

      {/* ======================= 2. PHARMA-CHEM INTRO ======================= */}
      <section className="pharma-intro-section" id="intro">
        <div className="pharma-intro-text-panel">
          <div className="pharma-intro-badge reveal" style={{ transitionDelay: ".1s" }}>ISO 9001:2015 Certified</div>
          <span className="pharma-intro-tag reveal" style={{ transitionDelay: ".2s" }}>ALTRA PHARMA-CHEM</span>
          <h1 className="pharma-intro-title reveal" style={{ transitionDelay: ".4s" }}>Doing Chemistry<br />Differently</h1>
          <p className="pharma-intro-body reveal" style={{ transitionDelay: ".6s" }}>
            Manufacturer of high-quality pharmaceutical intermediates. Driving healthcare innovation through precise chemical synthesis.
          </p>
          <div className="pharma-intro-cta reveal" style={{ transitionDelay: ".8s" }}>
            <Link href="/#contact" className="pharma-intro-btn">Contact Us <span className="arrow">→</span></Link>
          </div>
        </div>
        <div className="pharma-intro-image-panel">
          <div className="image-frame reveal-right" style={{ transitionDelay: ".4s" }}>
            <DynamicImage src="https://static.wixstatic.com/media/8db47d_f09ea18228344591b9dac1d0368cff00~mv2.jpeg" alt="Altra Pharma-Chem Facility" />
          </div>
        </div>
      </section>

      {/* ======================= 3. ABOUT COMPANY ======================= */}
      <section className="pharma-about-section" id="about-company">
        <div className="bg-dots"></div>
        <div className="pharma-about-container">
          <div className="pharma-about-grid">
            <div className="reveal" style={{ transitionDelay: ".1s" }}>
              <span className="section-tag">About Company</span>
              <div className="tag-line"></div>
              <h2 className="section-heading">Precision Chemistry<br />at Scale</h2>
              <p className="section-body">
                We manufacture and supply high-quality Specialty Chemicals, Intermediates and Regulatory Starting Materials (RSMs) of Active Pharmaceutical Ingredients (APIs) to domestic and global Biopharma and Pharmaceutical sectors.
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
              <div className="pharma-highlight-block">
                <p>Innovation-driven manufacturing with a relentless focus on quality, compliance, and customer partnership.</p>
              </div>
            </div>
          </div>
          <div className="pharma-stats-grid">
            <div className="pharma-stat-card reveal" style={{ transitionDelay: ".2s" }}>
              <span className="pharma-stat-number">32+</span>
              <div className="pharma-stat-divider"></div>
              <span className="pharma-stat-label">Pharma Intermediates</span>
            </div>
            <div className="pharma-stat-card reveal" style={{ transitionDelay: ".35s" }}>
              <span className="pharma-stat-number">Tier-1</span>
              <div className="pharma-stat-divider"></div>
              <span className="pharma-stat-label">Global Partners</span>
            </div>
            <div className="pharma-stat-card reveal" style={{ transitionDelay: ".5s" }}>
              <span className="pharma-stat-number">CDMO</span>
              <div className="pharma-stat-divider"></div>
              <span className="pharma-stat-label">/ CRO Services</span>
            </div>
            <div className="pharma-stat-card reveal" style={{ transitionDelay: ".65s" }}>
              <span className="pharma-stat-number">100%</span>
              <div className="pharma-stat-divider"></div>
              <span className="pharma-stat-label">Quality Compliance</span>
            </div>
          </div>
        </div>
      </section>

      {/* ======================= 4. WHO WE ARE ======================= */}
      <section className="pharma-who-section" id="who-we-are">
        <div className="bg-dots"></div>
        <div className="pharma-who-container">
          <div className="pharma-who-grid">
            <div className="pharma-who-image reveal-left" style={{ transitionDelay: ".2s" }}>
              <div className="image-frame">
                <DynamicImage src="https://static.wixstatic.com/media/8db47d_11d175ece1be417998fb2d803aab0a30~mv2.webp" alt="Science Driven Pharmaceuticals Lab" />
              </div>
            </div>
            <div className="pharma-who-text">
              <span className="section-tag reveal" style={{ transitionDelay: ".1s" }}>WHO WE ARE</span>
              <h2 className="section-heading reveal" style={{ transitionDelay: ".3s" }}>Science Driven<br />Pharmaceuticals</h2>
              <p className="section-body reveal" style={{ transitionDelay: ".5s" }}>
                At Altra Pharma-Chem, we bridge the gap between cutting-edge chemical research and practical pharmaceutical solutions. Our state-of-the-art facilities and dedicated R&D team ensure that every product we manufacture meets the highest global standards for efficacy, safety, and regulatory compliance.
              </p>
              <ul className="pharma-feature-list reveal" style={{ transitionDelay: ".6s" }}>
                <li>Advanced Pharmaceutical Intermediates</li>
                <li>Stringent Quality Control Protocols</li>
                <li>Innovative Chemical Synthesis</li>
                <li>Global Regulatory Compliance</li>
              </ul>
              <div className="pharma-accent-line reveal" style={{ transitionDelay: ".8s" }}></div>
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
      <section className="pharma-product-section" id="products">
        <div className="bg-dots"></div>
        <div className="pharma-product-container">
          <div className="reveal">
            <span className="section-tag">Product Portfolio</span>
            <h2 className="section-heading">Range of Pharma Intermediates</h2>
            <p className="section-subtext">32 high-quality intermediates across 12 API applications</p>
          </div>
          <div className="reveal" style={{ transitionDelay: ".2s" }}>
            <div className="pharma-filter-bar" id="filterBar">
              <div className="pharma-filter-label">
                <span className="material-symbols-outlined">tune</span>
                <span>Filter by Application / API</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {uniqueApis.map((api) => (
                  <button
                    key={api}
                    className={`pharma-api-chip ${api === activeFilter ? "active" : ""}`}
                    onClick={() => setActiveFilter(api)}
                  >
                    {api}
                  </button>
                ))}
              </div>
            </div>
            <div className="pharma-result-count">
              <p>Showing <span style={{ fontWeight: 700, color: "#111111" }}>{filteredProducts.length}</span> intermediates</p>
            </div>
            <div className="pharma-table-wrapper">
              <table className="pharma-prod-table w-full text-left">
                <thead>
                  <tr>
                    <th className="w-12 text-center">#</th>
                    <th>Pharma Intermediate</th>
                    <th>CAS No</th>
                    <th>Application / API</th>
                    <th className="text-center">PDF</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredProducts.map((p, idx) => (
                    <tr key={p.id}>
                      <td className="pharma-row-id">{idx + 1}</td>
                      <td style={{ fontWeight: 500 }}>{p.name}</td>
                      <td className="pharma-cas-no">{p.cas}</td>
                      <td>
                        <span className="pharma-app-badge">{p.api}</span>
                      </td>
                      <td className="text-center">
                        <a href={p.pdf} target="_blank" rel="noopener noreferrer" className="pharma-pdf-btn">
                          <span className="material-symbols-outlined">picture_as_pdf</span>View PDF
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* ======================= 6. OUR USP ======================= */}
      <section className="pharma-usp-section" id="usp">
        <div className="bg-dots"></div>
        <div className="pharma-usp-container">
          <div className="reveal">
            <span className="section-tag">Our USP</span>
            <h2 className="section-heading">Why Choose Altra Pharma</h2>
          </div>
          <div className="pharma-usp-grid">
            <div className="pharma-usp-card reveal" style={{ transitionDelay: ".1s" }}>
              <div className="pharma-card-icon-box">
                <span className="material-symbols-outlined">factory</span>
              </div>
              <h3 className="pharma-card-title">State-of-the-Art Facility</h3>
              <p className="pharma-card-body">Modern manufacturing infrastructure built for precision, safety, and large-scale pharmaceutical intermediate production.</p>
            </div>
            <div className="pharma-usp-card reveal" style={{ transitionDelay: ".2s" }}>
              <div className="pharma-card-icon-box">
                <span className="material-symbols-outlined">route</span>
              </div>
              <h3 className="pharma-card-title">Route Scouting & Feasibility</h3>
              <p className="pharma-card-body">In-depth feasibility studies and synthesis route development for complex pharmaceutical intermediates.</p>
            </div>
            <div className="pharma-usp-card reveal" style={{ transitionDelay: ".3s" }}>
              <div className="pharma-card-icon-box">
                <span className="material-symbols-outlined">tune</span>
              </div>
              <h3 className="pharma-card-title">Process Optimization</h3>
              <p className="pharma-card-body">Fit-for-purpose optimization ensuring maximum yield, efficiency, and compliance at every step.</p>
            </div>
            <div className="pharma-usp-card reveal" style={{ transitionDelay: ".4s" }}>
              <div className="pharma-card-icon-box">
                <span className="material-symbols-outlined">height</span>
              </div>
              <h3 className="pharma-card-title">Scale Up & Tech Transfer</h3>
              <p className="pharma-card-body">Seamless transition from lab-scale to commercial-scale with complete technical documentation.</p>
            </div>
            <div className="pharma-usp-card reveal" style={{ transitionDelay: ".5s" }}>
              <div className="pharma-card-icon-box">
                <span className="material-symbols-outlined">verified</span>
              </div>
              <h3 className="pharma-card-title">Quality Control</h3>
              <p className="pharma-card-body">Rigorous QC with batch-to-batch consistency, purity verification, and full compliance tracking.</p>
            </div>
            <div className="pharma-usp-card reveal" style={{ transitionDelay: ".6s" }}>
              <div className="pharma-card-icon-box">
                <span className="material-symbols-outlined">science</span>
              </div>
              <h3 className="pharma-card-title">In-House R&D Centre</h3>
              <p className="pharma-card-body">State-of-the-art R&D ensuring continuous innovation, precision synthesis, and regulatory compliance.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ======================= 7. CUSTOM CDMO / CRO SERVICES ======================= */}
      <section className="pharma-cdmo-section" id="what-we-offer">
        <div className="pharma-cdmo-wrapper">
          <div className="pharma-cdmo-image-panel">
            <div className="pharma-cdmo-image-bg">
              <DynamicImage src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2070&auto=format&fit=crop" alt="Altra Pharma Manufacturing Facility" />
            </div>
            <div className="pharma-cdmo-overlay"></div>
            <div className="pharma-cdmo-image-content">
              <span className="pharma-intro-tag reveal" style={{ transitionDelay: ".1s" }}>CUSTOM MANUFACTURING</span>
              <h1 className="pharma-cdmo-title reveal" style={{ transitionDelay: ".3s" }}>CDMO / CRO<br />Services</h1>
              <p className="pharma-cdmo-intro reveal" style={{ transitionDelay: ".5s" }}>
                We deliver timely, customized, and compliant pharmaceutical solutions through our dedicated CDMO/CRO vertical — tailored to each client's exact specifications and timelines.
              </p>
            </div>
          </div>
          <div className="pharma-cdmo-details-panel">
            <span className="pharma-detail-tag reveal" style={{ transitionDelay: ".2s" }}>What We Offer</span>
            <h2 className="pharma-detail-heading reveal" style={{ transitionDelay: ".4s" }}>End-to-End Chemical<br />Manufacturing Solutions</h2>
            <div className="pharma-services-list">
              <div className="pharma-service-block reveal-right" style={{ transitionDelay: ".3s" }}>
                <span className="pharma-block-number">01</span>
                <div className="pharma-block-content">
                  <h4>Route Scouting & Feasibility Studies</h4>
                  <p>Assessing multiple synthesis routes to optimize yield, purity, and cost-efficiency for complex pharmaceutical intermediates.</p>
                </div>
              </div>
              <div className="pharma-service-block reveal-right" style={{ transitionDelay: ".45s" }}>
                <span className="pharma-block-number">02</span>
                <div className="pharma-block-content">
                  <h4>Process Optimization</h4>
                  <p>Optimizing processes for scalability, safety, and regulatory compliance from initial concept to commercial production.</p>
                </div>
              </div>
              <div className="pharma-service-block reveal-right" style={{ transitionDelay: ".6s" }}>
                <span className="pharma-block-number">03</span>
                <div className="pharma-block-content">
                  <h4>Scale Up & Tech Transfer</h4>
                  <p>Seamless transition from lab-scale to commercial-scale manufacturing with complete technical documentation and robust protocols.</p>
                </div>
              </div>
              <div className="pharma-service-block reveal-right" style={{ transitionDelay: ".75s" }}>
                <span className="pharma-block-number">04</span>
                <div className="pharma-block-content">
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

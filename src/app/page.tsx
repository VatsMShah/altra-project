"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";

// Types
interface Product {
  id: number;
  name: string;
  cas: string;
  application: string;
}

interface TeamMember {
  name: string;
  role: string;
  desc: string;
}

// Fallback Image Component to prevent broken images before user uploads them
function DynamicImage({ src, alt, className }: { src: string; alt: string; className?: string }) {
  const [error, setError] = useState(false);

  if (error) {
    return (
      <div className={`flex flex-col items-center justify-center bg-gradient-to-br from-charcoal-black/5 to-charcoal-black/10 text-secondary border border-black/5 text-center p-6 ${className}`}>
        <span className="material-symbols-outlined text-4xl mb-2 text-primary opacity-75">image</span>
        <span className="font-semibold text-xs uppercase tracking-wider">{alt}</span>
        <span className="text-[10px] text-secondary/60 mt-1">Place at: {src}</span>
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

export default function Home() {
  // Reveal animations on scroll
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
    document.querySelectorAll(".reveal, .reveal-up").forEach((el) => revealObserver.observe(el));
    return () => revealObserver.disconnect();
  }, []);

  // Video and Quote Button states
  const [isCorePlaying, setIsCorePlaying] = useState(false);
  const [isCorePlaying2, setIsCorePlaying2] = useState(false);
  const [quoteStatus, setQuoteStatus] = useState<"idle" | "success">("idle");

  // Product Catalog Modal states
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [productCategory, setProductCategory] = useState<"pharma" | "agro">("pharma");
  const [productFilter, setProductFilter] = useState("All");

  // Leadership Team Modal states
  const [activeTeamMember, setActiveTeamMember] = useState<"mithun" | "avinash" | "saumya" | "kunal" | null>(null);

  // Industries Serve Slider state
  const [sliderIndex, setSliderIndex] = useState(0);

  // Data Constants
  const pharmaProducts: Product[] = [
    { id: 1, name: "Methyl 6-methylnicotinate (M6MN)", cas: "5470-70-2", application: "Etoricoxib" },
    { id: 2, name: "1-(6-Methylpyridin-3-yl)-2-[4-(methylsulfonyl)phenyl]ethanone (Ketosulfone)", cas: "221615-75-4", application: "Etoricoxib" },
    { id: 3, name: "4-(Methylsulfonyl)phenylacetic acid (MSP)", cas: "90536-66-6", application: "Etoricoxib" },
    { id: 4, name: "4-(Methylthio)benzeneacetonitrile (MTBC)", cas: "38746-92-8", application: "Etoricoxib" },
    { id: 5, name: "2-Chloro-1,3 Bis(Dimethylamino) Trimethinium Hexafluorophosphate", cas: "249561-98-6", application: "Etoricoxib" },
    { id: 6, name: "6-methylnicotinic acid (6MNA)", cas: "3222-47-7", application: "Etoricoxib" },
    { id: 7, name: "2-chloro-6-methylbenzoic acid (CMBA)", cas: "21327-86-6", application: "Duvelisib" },
    { id: 8, name: "3-(2-Chloroethyl)-2-methyl-9-(phenylmethoxy)-4H-pyrido[1,2-a]pyrimidin-4-one", cas: "147687-17-0", application: "Paliperidone" },
    { id: 9, name: "3-(2-Chloroethyl)-9-hydroxy-2-methyl-6,7,8,9-tetrahydro-4H-pyrido[1,2-a]pyrimidin-4-one", cas: "130049-82-0", application: "Paliperidone" },
    { id: 10, name: "4,5,6,7-tetrahydrothieno[3,2-c]pyridine-2-carboxylic acid", cas: "116118-98-0", application: "Edoxaban" },
    { id: 11, name: "Ethyl [(5-chloropyridin-2-yl)amino](oxo)acetate", cas: "349125-08-2", application: "Edoxaban" },
    { id: 12, name: "1-(2-Pyrimidinyl)piperazine", cas: "20980-22-7", application: "Buspirone" },
    { id: 13, name: "2-[4-(4-Bromobutyl)-1-piperazinyl]pyrimidine", cas: "87789-48-8", application: "Buspirone" },
    { id: 14, name: "[(3S)-3-amino-2-oxo-2,3,4,5-tetrahydro-1H-1-benzazepin-1-yl]acetic acid", cas: "88372-47-8", application: "Benazepril" },
    { id: 15, name: "2-[2-(2,2,2-Trifluoroethoxy)phenoxy]ethyl Methanesulfonate", cas: "160969-03-9", application: "Silodosin" },
    { id: 16, name: "5-[(2R)-2-aminopropyl]-1-[3-(benzoyloxy)propyl]-2,3-dihydro-1H-indole-7-carbonitrile", cas: "239463-85-5", application: "Silodosin" },
    { id: 17, name: "1-[3-(Benzoyloxy)propyl]-2,3-dihydro-5-(2-nitropropyl)-1H-indole-7-carbonitrile", cas: "350797-56-7", application: "Silodosin" },
    { id: 18, name: "1-[3-(Benzoyloxy)propyl]-2,3-dihydro-5-(2-oxopropyl)-1H-indole-7-carbonitrile", cas: "350797-57-8", application: "Silodosin" },
    { id: 19, name: "2-(2,2,2-Trifluoroethoxy)phenol", cas: "160968-99-0", application: "Silodosin" },
    { id: 20, name: "2-(4-Nitrophenyl) butyric acid (NPBA)", cas: "7463-53-8", application: "Indobufen" },
    { id: 21, name: "2,3-Xylidine", cas: "87-59-2", application: "Mefanamic Acid" },
    { id: 22, name: "2-(hydroxymethyl)-3-nitrobenzoic acid", cas: "2385152-82-7", application: "Lenalidomide" },
    { id: 23, name: "Methyl 2-(hydroxymethyl)-3-nitrobenzoate", cas: "1628915-10-5", application: "Lenalidomide" },
    { id: 24, name: "3-amino-2-(hydroxymethyl)benzoic acid", cas: "1780762-90-4", application: "Lenalidomide" },
    { id: 25, name: "Methyl 3-amino-2-(hydroxymethyl)benzoate", cas: "2091024-66-5", application: "Lenalidomide" },
    { id: 26, name: "2,2,2-Trifluoro ethylamine", cas: "753-90-2", application: "Afoxolaner/Fluralaner" },
    { id: 27, name: "1-(3-Chloro-5-(trifluoromethyl)phenyl)-2,2,2-trifluoroethanone", cas: "1125812-58-9", application: "Afoxolaner" },
    { id: 28, name: "1-(3,5-Dichlorophenyl)-2,2,2-trifluoroethanone", cas: "130336-16-2", application: "Fluralaner" },
    { id: 29, name: "1-(3,4-Dimethylphenyl)hydrazine hydrochloride", cas: "60481-51-8", application: "Eltrombopag" },
    { id: 30, name: "4-Aminobenzamidine dihydrochloride", cas: "2498-50-2", application: "Dabigatron" },
    { id: 31, name: "3-[(3-Amino-4-methylamino-benzoyl)-pyridin-2-yl-amino]-propionic acid ethyl ester", cas: "212322-56-0", application: "Dabigatron" },
    { id: 32, name: "Ethyl 3-((4-(methylamino)-3-nitrobenzoyl)(pyridin-2-yl)amino)propanoate", cas: "429659-01-8", application: "Dabigatron" },
  ];

  const agroProducts: Product[] = [
    { id: 1, name: "3-Nitro-o-xylene (3-NOX)", cas: "83-41-0", application: "Pesticides" },
    { id: 2, name: "4-Nitro-o-xylene (4-NOX)", cas: "99-51-4", application: "Pendimethalin" },
    { id: 3, name: "3-Methyl-2-nitrobenzoic acid (MNBA)", cas: "5437-38-7", application: "Chlorantraniliprole" },
    { id: 4, name: "2-Amino-5-cyano-N,3-dimethylbenzamide (ACNMBA)", cas: "890707-29-6", application: "Cyantraniliprole" },
    { id: 5, name: "2-amino-5-chloro-3-methylbenzoic acid (ACMB)", cas: "20776-67-4", application: "Chlorantraniliprole" },
    { id: 6, name: "2-Amino-5-chloro-N,3-dimethylbenzamide (ACLMBA)", cas: "890707-28-5", application: "Chlorantraniliprole" },
    { id: 7, name: "2,4-Xylidine", cas: "95-68-1", application: "Pesticides" },
    { id: 8, name: "3,4-Xylidine", cas: "95-64-7", application: "Pesticides" },
    { id: 9, name: "2,3-Xylidine", cas: "87-59-2", application: "Pesticides" },
    { id: 10, name: "3-BroMo-1-(3-chloropyridin-2-yl)-1H-pyrazole-5-carboxylic acid", cas: "500011-86-9", application: "Chlorantraniliprole" },
    { id: 11, name: "3-nitrophthalic acid", cas: "603-11-2", application: "Flubendiamide" },
    { id: 12, name: "3-Nitrophthalic Anhydride", cas: "641-70-3", application: "Flubendiamide" },
    { id: 13, name: "3-Aminophthalic Acid", cas: "5434-20-8", application: "Flubendiamide" },
    { id: 14, name: "4-Aminoisobenzofuran-1,3-dione", cas: "17395-99-2", application: "Flubendiamide" },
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

  const industries = [
    { id: "01", title: "Pharmaceuticals", img: "/assets/images/2.avif" },
    { id: "02", title: "Agrochemicals", img: "/assets/images/1.avif" },
    { id: "03", title: "Manufacturing", img: "/assets/images/photo-1581091226033-d5c48150dbaa.avif" },
    { id: "04", title: "Specialty Chemicals", img: "/assets/images/photo-1588196749597-9ff075ee6b5b.avif" },
    { id: "05", title: "Research & Development", img: "/assets/images/photo-1562408590-e32931084e23.avif" },
    { id: "06", title: "Industrial Engineering", img: "/assets/images/photo-1504328345606-18bbc8c9d7d1.avif" },
  ];

  // Helper functions for modal logic
  const handleOpenProductModal = (category: "pharma" | "agro") => {
    setProductCategory(category);
    setProductFilter("All");
    setIsProductModalOpen(true);
    document.body.style.overflow = "hidden";
  };

  const handleCloseProductModal = () => {
    setIsProductModalOpen(false);
    document.body.style.overflow = "";
  };

  const handleOpenTeamModal = (id: "mithun" | "avinash" | "saumya" | "kunal") => {
    setActiveTeamMember(id);
    document.body.style.overflow = "hidden";
  };

  const handleCloseTeamModal = () => {
    setActiveTeamMember(null);
    document.body.style.overflow = "";
  };

  const handleQuoteClick = () => {
    setQuoteStatus("success");
    setTimeout(() => setQuoteStatus("idle"), 1800);
  };

  // Filter application calculations
  const activeProducts = productCategory === "pharma" ? pharmaProducts : agroProducts;
  const uniqueApplications = ["All", ...Array.from(new Set(activeProducts.map((p) => p.application)))];
  const filteredProducts = activeProducts.filter((p) => productFilter === "All" || p.application === productFilter);

  // Industries slider index calculation
  const getVisibleCount = () => {
    if (typeof window === "undefined") return 3;
    const vw = window.innerWidth;
    if (vw >= 1280) return 3.2;
    if (vw >= 1024) return 2.8;
    if (vw >= 768) return 2.3;
    if (vw >= 640) return 1.6;
    return 1.2;
  };

  const maxIndex = Math.max(0, industries.length - Math.floor(getVisibleCount()));

  const slideNext = () => {
    setSliderIndex((prev) => Math.min(prev + 1, maxIndex));
  };

  const slidePrev = () => {
    setSliderIndex((prev) => Math.max(prev - 1, 0));
  };

  return (
    <>
      {/* ======================= 1. HERO ======================= */}
      <section className="hero">
        <video className="hero-video" autoPlay loop muted playsInline>
          <source src="/assets/video/hero.mp4" type="video/mp4" />
        </video>
        <div className="hero-container">
          <div className="hero-content">
            <span className="hero-tag">Established Legacy Since 1999</span>
            <h1 className="hero-headline">
              DOING <span className="hero-text-red">CHEMISTRY</span>
              <br />
              DIFFERENTLY
            </h1>
            <p className="hero-body">
              Pioneering precision manufacturing of high-purity intermediates for the Pharmaceutical and Agro-chemical sectors with a relentless focus on quality and safety.
            </p>
            <a href="#portfolio" className="hero-btn">
              <span>Discover More</span>
              <span className="material-symbols-outlined">arrow_forward</span>
            </a>
          </div>
          <div className="hero-right-col">
            <div className="hero-divider-line"></div>
            <div className="hero-stats">
              <div className="hero-stat-item">
                <div className="hero-stat-value">
                  <Counter target={25} />+
                </div>
                <div className="hero-stat-label">Years of Excellence</div>
              </div>
              <div className="hero-stat-item">
                <div className="hero-stat-value">
                  <Counter target={98} />%
                </div>
                <div className="hero-stat-label">Purity Standards Met</div>
              </div>
              <div className="hero-stat-item">
                <div className="hero-stat-value">
                  <Counter target={40} />+
                </div>
                <div className="hero-stat-label">Global Export Markets</div>
              </div>
            </div>
          </div>
        </div>
        <div className="hero-bottom-bar">
          <div className="hero-feature-strip">
            <div className="hero-feature-item">
              <span className="material-symbols-outlined hero-feature-icon">precision_manufacturing</span>
              <span className="hero-feature-text">Advanced Manufacturing Solutions</span>
            </div>
            <div className="hero-feature-item">
              <span className="material-symbols-outlined hero-feature-icon">verified</span>
              <span className="hero-feature-text">Quality Assurance Systems</span>
            </div>
            <div className="hero-feature-item">
              <span className="material-symbols-outlined hero-feature-icon">memory</span>
              <span className="hero-feature-text">State-of-the-Art Technology</span>
            </div>
          </div>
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

      {/* ======================= 3. CORE VALUES ======================= */}
      <section className="premium-core-section">
        <div className="premium-core-container">
          {/* Left Column: Video Card Showcase */}
          <div className="premium-core-video-wrapper">
            <div className="premium-core-video-card" onClick={() => setIsCorePlaying(true)}>
              {!isCorePlaying ? (
                <>
                  <div className="premium-core-video-image-container">
                    <DynamicImage 
                      src="/assets/images/magnific_remove-the-leaves-from-th_3GwfWQDREY.jpeg" 
                      alt="Industrial Construction Site" 
                      className="premium-core-video-image" 
                    />
                    <div className="premium-core-video-overlay"></div>
                  </div>
                  <div className="premium-core-play-button" role="button" aria-label="Play YouTube video">
                    <div className="play-pulse-ring ring-1"></div>
                    <div className="play-pulse-ring ring-2"></div>
                    <div className="play-button-icon-wrapper">
                      <svg viewBox="0 0 24 24" className="play-icon-svg">
                        <polygon points="8,5 8,19 19,12" />
                      </svg>
                    </div>
                  </div>
                </>
              ) : (
                <iframe
                  src="https://www.youtube.com/embed/YOUTUBE_VIDEO_ID?autoplay=1&rel=0&modestbranding=1"
                  title="YouTube video player"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="premium-core-video-iframe"
                />
              )}
            </div>

            {/* Experience Glassmorphic Badge */}
            <div className="premium-core-experience-badge">
              <div className="badge-glow-effect"></div>
              <div className="badge-content">
                <div className="badge-number">
                  25<span className="badge-star">★</span>
                </div>
                <div className="badge-divider"></div>
                <div className="badge-text">
                  <span>Years Of</span>
                  <strong className="badge-accent">Experience</strong>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Content Showcase */}
          <div className="premium-core-content-side">
            <div className="premium-core-tag-wrapper">
              <span className="premium-core-tag-line"></span>
              <span className="premium-core-tag">Core Values</span>
            </div>
            
            <h2 className="premium-core-main-heading">
              Trusted Global Partner For <span className="highlight-dark">Manufacturing</span> <span className="highlight-conjunction">And</span> <span className="highlight-accent">Construction</span>
            </h2>

            <p className="premium-core-description">
              With a wealth of experience and a strong commitment to excellence, we have consistently built a reputation as a{" "}
              <strong>trusted partner</strong> for businesses worldwide.
            </p>

            <button
              className="premium-core-quote-btn"
              onClick={handleQuoteClick}
              style={{
                background: quoteStatus === "success" ? "linear-gradient(135deg, #10b981, #059669)" : undefined,
              }}
            >
              {quoteStatus === "success" ? (
                <span className="btn-success-text">
                  <span className="material-symbols-outlined check-icon">check_circle</span>
                  Thank You!
                </span>
              ) : (
                <>
                  <span className="btn-text">Get Your Free Quote</span>
                  <span className="btn-arrow-icon">→</span>
                </>
              )}
            </button>

            {/* Premium Interactive Value Cards */}
            <div className="premium-core-value-cards">
              {/* Card 1 */}
              <div className="premium-value-card">
                <div className="card-border-glow"></div>
                <div className="card-left-accent"></div>
                <div className="value-card-icon-container">
                  <span className="material-symbols-outlined value-card-icon">factory</span>
                </div>
                <div className="value-card-text">
                  <h3>Reliable Manufacturing</h3>
                  <p>Manufacturing at scale, built for consistency.</p>
                </div>
              </div>

              {/* Card 2 */}
              <div className="premium-value-card">
                <div className="card-border-glow"></div>
                <div className="card-left-accent"></div>
                <div className="value-card-icon-container">
                  <span className="material-symbols-outlined value-card-icon">verified</span>
                </div>
                <div className="value-card-text">
                  <h3>Zero-Compromise Safety</h3>
                  <p>Safety protocols at every stage of production.</p>
                </div>
              </div>

              {/* Card 3 */}
              <div className="premium-value-card">
                <div className="card-border-glow"></div>
                <div className="card-left-accent"></div>
                <div className="value-card-icon-container">
                  <span className="material-symbols-outlined value-card-icon">eco</span>
                </div>
                <div className="value-card-text">
                  <h3>ISO 14001:2015</h3>
                  <p>Certified environmental standards, ISO compliant.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ======================= 3B. CORE VALUES (SPLIT LAYOUT) ======================= */}
      <section className="premium-split-section">
        <div className="premium-split-container">
          
          {/* Left Column: Image with embedded badge and play button */}
          <div className="split-image-wrapper">
            <div className="split-image-card" onClick={() => setIsCorePlaying2(true)}>
              {!isCorePlaying2 ? (
                <>
                  <div className="split-image-container">
                    <DynamicImage 
                      src="/assets/images/industrial_workers_welding.png" 
                      alt="Industrial Workers Welding" 
                      className="split-workers-image" 
                    />
                    <div className="split-image-overlay"></div>
                  </div>
                  
                  {/* YouTube Play Button overlay */}
                  <div className="split-play-button" role="button" aria-label="Play YouTube video">
                    <div className="play-pulse-ring ring-1"></div>
                    <div className="play-pulse-ring ring-2"></div>
                    <div className="play-button-icon-wrapper">
                      <svg viewBox="0 0 24 24" className="play-icon-svg">
                        <polygon points="8,5 8,19 19,12" />
                      </svg>
                    </div>
                  </div>
                </>
              ) : (
                <iframe
                  src="https://www.youtube.com/embed/YOUTUBE_VIDEO_ID?autoplay=1&rel=0&modestbranding=1"
                  title="YouTube video player"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="split-video-iframe"
                />
              )}

              {/* Overlaid 25 Years Badge (bottom-right exactly like the image) */}
              <div className="split-experience-badge">
                <span className="split-exp-number">25</span>
                <span className="split-exp-text">Years of<br />Experience</span>
              </div>
            </div>
          </div>

          {/* Right Column: Info blocks */}
          <div className="split-info-wrapper">
            {/* Top part */}
            <div className="split-info-top">
              <span className="split-category-tag">Core Values</span>
              <h2 className="split-main-heading">Trusted Global Partner For Manufacturing And Construction</h2>
              <p className="split-description">
                With a wealth of experience and a strong commitment to excellence, we have consistently built a reputation as a <strong>trusted partner</strong> for businesses worldwide.
              </p>
              
              <button
                className="premium-core-quote-btn split-quote-btn"
                onClick={handleQuoteClick}
                style={{
                  background: quoteStatus === "success" ? "linear-gradient(135deg, #10b981, #059669)" : undefined,
                }}
              >
                {quoteStatus === "success" ? (
                  <span className="btn-success-text">
                    <span className="material-symbols-outlined check-icon">check_circle</span>
                    Thank You!
                  </span>
                ) : (
                  <>
                    <span className="btn-text">Get Your Free Quote</span>
                    <span className="btn-arrow-icon">→</span>
                  </>
                )}
              </button>
            </div>

            {/* Bottom part: Three Core Values gray container card */}
            <div className="split-mission-vision-card">
              {/* Reliable Manufacturing */}
              <div className="split-card-column">
                <div className="split-card-icon-box">
                  <span className="material-symbols-outlined split-card-icon">factory</span>
                </div>
                <div className="split-card-content">
                  <h3>Reliable Manufacturing</h3>
                  <p>Manufacturing at scale, built for consistency.</p>
                </div>
              </div>

              <div className="split-card-separator"></div>

              {/* Zero-Compromise Safety */}
              <div className="split-card-column">
                <div className="split-card-icon-box">
                  <span className="material-symbols-outlined split-card-icon">verified</span>
                </div>
                <div className="split-card-content">
                  <h3>Zero-Compromise Safety</h3>
                  <p>Safety protocols at every stage of production.</p>
                </div>
              </div>

              <div className="split-card-separator"></div>

              {/* ISO 14001:2015 */}
              <div className="split-card-column">
                <div className="split-card-icon-box">
                  <span className="material-symbols-outlined split-card-icon">eco</span>
                </div>
                <div className="split-card-content">
                  <h3>ISO 14001:2015</h3>
                  <p>Certified environmental standards, ISO compliant.</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* ======================= 4. PRODUCT PORTFOLIO ======================= */}
      <section className="products-section">
        <div className="products-container">
          <div className="section-header reveal">
            <span className="section-tag">Product Portfolio</span>
            <h2>Advanced Chemical Intermediates</h2>
            <p>Supplying high-purity intermediates to global pharmaceutical and agrochemical manufacturers.</p>
          </div>
          <div className="product-grid">
            <Link href="/pharma" className="product-card reveal block text-left">
              <div className="card-image">
                <DynamicImage src="/assets/images/2.avif" alt="Pharmaceutical Lab" className="w-full h-full object-cover" />
                <div className="card-overlay absolute inset-0 bg-black/0 transition-colors duration-500"></div>
              </div>
              <div className="product-card-content">
                <h3 className="font-headline-md text-charcoal-black mb-2" style={{ fontSize: "clamp(1.25rem, 1.5vw, 1.75rem)" }}>Altra Pharma Intermediates</h3>
                <p className="product-count">32 Products</p>
                <span className="product-cta">
                  Explore Portfolio <span className="material-symbols-outlined text-sm">arrow_forward</span>
                </span>
              </div>
            </Link>
            <Link href="/agro" className="product-card reveal block text-left">
              <div className="card-image">
                <DynamicImage src="/assets/images/1.avif" alt="Agro Chemical Fields" className="w-full h-full object-cover" />
                <div className="card-overlay absolute inset-0 bg-black/0 transition-colors duration-500"></div>
              </div>
              <div className="product-card-content">
                <h3 className="font-headline-md text-charcoal-black mb-2" style={{ fontSize: "clamp(1.25rem, 1.5vw, 1.75rem)" }}>Altra Agro Intermediates</h3>
                <p className="product-count">14 Products</p>
                <span className="product-cta">
                  Explore Portfolio <span className="material-symbols-outlined text-sm">arrow_forward</span>
                </span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* ======================= PRODUCT MODAL OVERLAY ======================= */}
      {isProductModalOpen && (
        <div className="prod-modal-overlay active" onClick={(e) => e.target === e.currentTarget && handleCloseProductModal()}>
          <div className="prod-modal-content">
            <div className="prod-modal-top-accent"></div>
            <div className="prod-modal-header bg-white">
              <div>
                <span className="prod-modal-title-tag">
                  {productCategory === "pharma" ? "32 Products" : "14 Products"}
                </span>
                <h3 className="prod-modal-title">
                  {productCategory === "pharma" ? "Altra Pharma Intermediates" : "Altra Agro Intermediates"}
                </h3>
              </div>
              <button className="prod-modal-close" onClick={handleCloseProductModal}>
                ✕
              </button>
            </div>
            <div className="prod-modal-body bg-white">
              <div className="filter-section">
                <div className="flex items-center gap-2 mb-4">
                  <span className="material-symbols-outlined text-secondary text-base">tune</span>
                  <span className="font-body-md text-xs text-secondary uppercase tracking-widest font-bold">Filter by Application</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {uniqueApplications.map((api) => (
                    <button
                      key={api}
                      className={`api-chip ${productFilter === api ? "active" : ""}`}
                      onClick={() => setProductFilter(api)}
                    >
                      {api}
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex items-center justify-between mb-4 px-1">
                <p className="font-body-md text-sm text-secondary">
                  Showing <span className="font-bold text-charcoal-black">{filteredProducts.length}</span> intermediates
                </p>
              </div>
              <div className="table-container bg-white">
                <table className="prod-table w-full text-left font-body-md text-sm" style={{ minWidth: "600px" }}>
                  <thead className="bg-charcoal-black">
                    <tr>
                      <th className="px-5 py-4 text-white font-headline-md font-semibold text-[11px] tracking-wider uppercase w-16 text-center">#</th>
                      <th className="px-5 py-4 text-white font-headline-md font-semibold text-[11px] tracking-wider uppercase">Product Name</th>
                      <th className="px-5 py-4 text-white font-headline-md font-semibold text-[11px] tracking-wider uppercase">CAS No.</th>
                      <th className="px-5 py-4 text-white font-headline-md font-semibold text-[11px] tracking-wider uppercase">Application</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {filteredProducts.map((p) => (
                      <tr key={p.id} className="prod-row hover:bg-gray-50 transition duration-150">
                        <td className="px-5 py-4 text-center text-primary font-bold text-xs">{p.id}</td>
                        <td className="px-5 py-4 text-gray-800 font-medium text-[13px]">{p.name}</td>
                        <td className="px-5 py-4 text-gray-500 font-mono text-[11px] tracking-wide">{p.cas}</td>
                        <td className="px-5 py-4">
                          <span className="bg-charcoal-black text-white text-[9px] px-2.5 py-1 font-bold tracking-wider uppercase rounded-sm">
                            {p.application}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ======================= 5. VISION & MISSION ======================= */}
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

      {/* ======================= 6. INDUSTRIES WE SERVE ======================= */}
      <section className="industries-section">
        <div className="industries-container">
          <div className="industries-header-wrapper">
            <div className="industries-header-left">
              <span className="section-tag">Industries We Serve</span>
              <h2 className="text-[clamp(2rem,4vw,3.25rem)] font-[800] leading-[1.05] tracking-[-0.03em] text-[#111] m-0">Global Sector Impact</h2>
            </div>
            <div className="industries-header-right">
              <button
                onClick={slidePrev}
                disabled={sliderIndex === 0}
                style={{ opacity: sliderIndex === 0 ? 0.4 : 1 }}
                className="industries-nav-arrow"
                aria-label="Previous"
              >
                <span className="material-symbols-outlined text-charcoal-black text-xl">arrow_back</span>
              </button>
              <button
                onClick={slideNext}
                disabled={sliderIndex >= maxIndex}
                style={{ opacity: sliderIndex >= maxIndex ? 0.4 : 1 }}
                className="industries-nav-arrow"
                aria-label="Next"
              >
                <span className="material-symbols-outlined text-charcoal-black text-xl">arrow_forward</span>
              </button>
            </div>
          </div>
          <div className="industries-slider-viewport">
            <div
              className="industries-slider-track"
              style={{
                transform: `translateX(-${sliderIndex * 280}px)`,
              }}
            >
              {industries.map((ind) => (
                <div
                  key={ind.id}
                  className="industry-card group"
                  style={{ width: "280px", height: "380px" }}
                >
                  <DynamicImage src={ind.img} alt={ind.title} className="w-full h-full object-cover" />
                  <div className="industry-card-overlay absolute inset-0"></div>
                  <div className="absolute bottom-0 left-0 right-0 p-6 flex flex-col items-start z-10">
                    <div className="industry-line-wrapper">
                      <div className="industry-line"></div>
                      <span className="industry-num">{ind.id}</span>
                    </div>
                    <h3 className="industry-card-title mb-5">
                      {ind.title}
                    </h3>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ======================= 7. LEADERSHIP TEAM ======================= */}
      <section className="strengths-section">
        <div className="strengths-container">
          <div className="strengths-header reveal-up">
            <div>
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

      {/* ======================= 8. READY TO PARTNER (CTA) ======================= */}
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

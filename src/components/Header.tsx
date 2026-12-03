"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Header() {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeMobileSub, setActiveMobileSub] = useState<string | null>(null);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const toggleMobileSub = (menuId: string) => {
    if (activeMobileSub === menuId) {
      setActiveMobileSub(null);
    } else {
      setActiveMobileSub(menuId);
    }
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
    setActiveMobileSub(null);
  };

  return (
    <>
      <div className="top-bar">
        <div className="top-bar-inner">
          <div className="top-bar-item">
            <strong>Email.</strong>
            <a href="mailto:info@altragroup.in">info@altragroup.in</a>
          </div>
          <div className="top-bar-divider"></div>
          <div className="top-bar-item">
            <strong>Call.</strong>
            <a href="tel:+919820808184">+91 98208 08184</a>
          </div>
        </div>
      </div>

      <header className="main-nav">
        <div className="nav-inner">
          <Link href="/" className="logo">
            <img 
              src="/assets/images/altra group logo (2).png" 
              alt="Altra Group" 
              className="logo-img" 
            />
          </Link>
          
          <ul className="nav-links">
            <li>
              <Link href="/" className={pathname === "/" ? "active" : ""}>
                Home
              </Link>
            </li>
            
            <li
              className={activeDropdown === "about" ? "dropdown-open" : ""}
              onMouseEnter={() => setActiveDropdown("about")}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <Link href="/about" className={pathname === "/about" ? "active" : ""}>
                About <span className="chevron"></span>
              </Link>
              <div className="dropdown">
                <Link href="/rnd" onClick={() => setActiveDropdown(null)}>
                  R&D Facility
                </Link>
              </div>
            </li>
            
            <li
              className={activeDropdown === "entities" ? "dropdown-open" : ""}
              onMouseEnter={() => setActiveDropdown("entities")}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button type="button">
                Entities <span className="chevron"></span>
              </button>
              <div className="dropdown">
                <Link href="/story" onClick={() => setActiveDropdown(null)}>Our Story</Link>
                <Link href="/team" onClick={() => setActiveDropdown(null)}>Team</Link>
                <Link href="/vision" onClick={() => setActiveDropdown(null)}>Mission & Vision</Link>
              </div>
            </li>
            
            <li
              className={activeDropdown === "products" ? "dropdown-open" : ""}
              onMouseEnter={() => setActiveDropdown("products")}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button type="button">
                Products <span className="chevron"></span>
              </button>
              <div className="dropdown">
                <Link href="/agro" onClick={() => setActiveDropdown(null)}>Altra Agro</Link>
                <Link href="/pharma" onClick={() => setActiveDropdown(null)}>Altra Pharma</Link>
              </div>
            </li>
            
            <li>
              <Link href="/leadership" className={pathname === "/leadership" ? "active" : ""}>
                Leadership
              </Link>
            </li>
            
            <li>
              <Link href="/safety" className={pathname === "/safety" ? "active" : ""}>
                Safety
              </Link>
            </li>
            
            <li>
              <Link href="/contact" className={pathname === "/contact" ? "active" : ""}>
                Contact
              </Link>
            </li>
          </ul>

          <div className="nav-right">
            <Link href="/contact" className="cta-btn">
              Get In Touch
              <svg viewBox="0 0 24 24"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
            </Link>
            <button 
              className={`hamburger ${isMobileMenuOpen ? "open" : ""}`}
              onClick={toggleMobileMenu} 
              aria-label="Toggle menu"
            >
              <span></span><span></span><span></span>
            </button>
          </div>
        </div>

        <div className={`mobile-menu ${isMobileMenuOpen ? "open" : ""}`}>
          <Link 
            href="/" 
            className={`mobile-nav-link ${pathname === "/" ? "active" : ""}`}
            onClick={closeMobileMenu}
          >
            Home
          </Link>
          
          <Link 
            href="/about" 
            className={`mobile-nav-link ${pathname === "/about" ? "active" : ""}`}
            onClick={closeMobileMenu}
          >
            About Us
          </Link>

          <Link 
            href="/rnd" 
            className={`mobile-nav-link ${pathname === "/rnd" ? "active" : ""}`}
            onClick={closeMobileMenu}
          >
            R&D Facility
          </Link>

          <button 
            className={`mobile-nav-link ${activeMobileSub === "sub-entities" ? "expanded" : ""}`} 
            onClick={() => toggleMobileSub("sub-entities")}
          >
            Entities <span className="chevron"></span>
          </button>
          <div className={`mobile-sub ${activeMobileSub === "sub-entities" ? "open" : ""}`}>
            <Link href="/story" onClick={closeMobileMenu}>Our Story</Link>
            <Link href="/team" onClick={closeMobileMenu}>Team</Link>
            <Link href="/vision" onClick={closeMobileMenu}>Mission & Vision</Link>
          </div>

          <button 
            className={`mobile-nav-link ${activeMobileSub === "sub-products" ? "expanded" : ""}`} 
            onClick={() => toggleMobileSub("sub-products")}
          >
            Products <span className="chevron"></span>
          </button>
          <div className={`mobile-sub ${activeMobileSub === "sub-products" ? "open" : ""}`}>
            <Link href="/agro" onClick={closeMobileMenu}>Altra Agro</Link>
            <Link href="/pharma" onClick={closeMobileMenu}>Altra Pharma</Link>
          </div>

          <Link 
            href="/leadership" 
            className={`mobile-nav-link ${pathname === "/leadership" ? "active" : ""}`}
            onClick={closeMobileMenu}
          >
            Leadership
          </Link>
          
          <Link 
            href="/safety" 
            className={`mobile-nav-link ${pathname === "/safety" ? "active" : ""}`}
            onClick={closeMobileMenu}
          >
            Safety
          </Link>
          
          <Link 
            href="/contact" 
            className={`mobile-nav-link ${pathname === "/contact" ? "active" : ""}`}
            onClick={closeMobileMenu}
          >
            Contact
          </Link>

          <div className="mobile-divider"></div>
          <div className="mobile-contact-info">
            <div className="mobile-contact-item"><strong>Email.</strong> info@altragroup.in</div>
            <div className="mobile-contact-item"><strong>Call.</strong> +91 98208 08184</div>
          </div>
          <Link href="/contact" className="mobile-cta" onClick={closeMobileMenu}>
            Get In Touch →
          </Link>
        </div>
      </header>
    </>
  );
}

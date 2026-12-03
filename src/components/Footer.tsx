"use client";

import React from "react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="premium-footer">
      {/* Top Accent Line */}
      <div className="footer-accent-line"></div>
      {/* Background Grid */}
      <div className="footer-bg-grid"></div>

      <div className="footer-container">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-16">
          
          {/* Column 1: Brand */}
          <div className="sm:col-span-2 lg:col-span-4 reveal">
            <h2 className="footer-brand-name">Altra <span>Group</span></h2>
            <p className="footer-desc">
              Leading the way in industrial chemical excellence through technical precision, safety, and sustainable innovation.
            </p>
            <div className="flex gap-3">
              <a href="#" className="social-icon">
                <span className="material-symbols-outlined text-lg">language</span>
              </a>
              <a href="#" className="social-icon">
                <span className="material-symbols-outlined text-lg">business</span>
              </a>
              <a href="mailto:info@altragroup.in" className="social-icon">
                <span className="material-symbols-outlined text-lg">mail</span>
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2 reveal" style={{ transitionDelay: "0.1s" }}>
            <span className="footer-tag">Quick Links</span>
            <div className="flex flex-col">
              <Link href="/" className="footer-link-item">Home</Link>
              <Link href="/about" className="footer-link-item">About Us</Link>
              <Link href="/rnd" className="footer-link-item">R&D Facility</Link>
              <Link href="/team" className="footer-link-item">Our Team</Link>
              <Link href="/vision" className="footer-link-item">Vision & Mission</Link>
              <Link href="/story" className="footer-link-item">Our Story</Link>
            </div>
          </div>

          {/* Column 3: Compliance & Products */}
          <div className="lg:col-span-2 reveal" style={{ transitionDelay: "0.2s" }}>
            <span className="footer-tag">Products & Safety</span>
            <div className="flex flex-col">
              <Link href="/agro" className="footer-link-item">Altra Agro</Link>
              <Link href="/pharma" className="footer-link-item">Altra Pharma</Link>
              <Link href="/safety" className="footer-link-item">Safety Policy</Link>
              <Link href="/leadership" className="footer-link-item">Leadership</Link>
              <Link href="/contact" className="footer-link-item">Contact Us</Link>
            </div>
          </div>

          {/* Column 4: Contact HQ */}
          <div className="sm:col-span-2 lg:col-span-4 reveal" style={{ transitionDelay: "0.3s" }}>
            <span className="footer-tag">Contact Information</span>
            <div className="flex flex-col gap-4">
              <div className="contact-item">
                <span className="material-symbols-outlined">location_on</span>
                <div>
                  <strong className="block text-white text-[11px] uppercase tracking-wider mb-1">Regd Office</strong>
                  <span className="text-white/80">W-31 Phase-II, MIDC, Manpada Road, Dombivli (East), Thane, Maharashtra — 421204</span>
                </div>
              </div>
              <div className="contact-item">
                <span className="material-symbols-outlined">business</span>
                <div>
                  <strong className="block text-white text-[11px] uppercase tracking-wider mb-1">Mfg Facility</strong>
                  <span className="text-white/80">Plot No: N-67, Additional Ambernath MIDC, Anand Nagar, Ambernath (E), Dist: Thane, Maharashtra – 421505</span>
                </div>
              </div>
              <div className="contact-item">
                <span className="material-symbols-outlined">call</span>
                <a href="tel:+919820808184" className="text-white/80 hover:text-white transition-colors">+91 98208 08184</a>
              </div>
              <div className="contact-item">
                <span className="material-symbols-outlined">mail</span>
                <a href="mailto:info@altragroup.in" className="text-white/80 hover:text-white transition-colors">info@altragroup.in</a>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="footer-bottom flex flex-col sm:flex-row justify-between items-center gap-4 reveal" style={{ transitionDelay: "0.1s" }}>
          <p className="copyright-text">&copy; {new Date().getFullYear()} Altra Group. All Rights Reserved.</p>
          <p className="copyright-text">ISO 9001:2015 &amp; ISO 14001:2015 Certified Company</p>
        </div>
      </div>
    </footer>
  );
}

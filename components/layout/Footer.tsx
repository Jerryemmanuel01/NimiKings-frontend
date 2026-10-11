"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Send, Check } from "lucide-react";

export function Footer() {
  const pathname = usePathname();
  const [subscribed, setSubscribed] = useState(false);
  const [email, setEmail] = useState("");

  if (pathname.startsWith("/auth") || pathname.startsWith("/dashboard")) {
    return null;
  }

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setTimeout(() => {
      setSubscribed(false);
      setEmail("");
    }, 4000);
  };

  return (
    <footer className="site-footer bg-[#0A6033] text-white/65 pt-20 pb-8 border-t border-white/10" role="contentinfo">
      <div className="max-w-[1240px] mx-auto px-6">
        {/* Footer Top Grid */}
        <div className="footer-top grid grid-cols-1 lg:grid-cols-[300px_1fr] gap-16 pb-12 border-b border-white/10 mb-8">
          {/* Brand & Socials Column */}
          <div>
            <Link href="/" className="nav-logo footer-logo inline-flex items-center gap-3 mb-4" aria-label="NIMI KINGS home">
              <div className="relative w-9 h-9 rounded overflow-hidden shrink-0">
                <Image src="/logo.jpg" alt="Nimi Kings Logo" fill className="object-contain" />
              </div>
              <span className="logo-text font-bold text-lg tracking-wider uppercase text-white font-sans">
                NIMI <span className="logo-accent text-[#C9A84C]">KINGS</span>
              </span>
            </Link>
            <p className="footer-tagline text-sm text-white/85 leading-[1.75] mb-6">
              Real estate, construction, and agriculture, integrated across Nigeria.
            </p>

            {/* Social Links */}
            <div className="footer-socials flex items-center gap-3" aria-label="Social media links">
              <a
                href="https://www.linkedin.com/in/attah-johnpaul-b8595040b/"
                target="_blank"
                rel="noopener noreferrer"
                className="social-link w-9 h-9 border border-white/25 rounded-md flex items-center justify-center text-white hover:border-[#C9A84C] hover:text-[#C9A84C] hover:bg-[#C9A84C]/10 transition-all"
                aria-label="LinkedIn"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect x="2" y="9" width="4" height="12" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </a>
              <a
                href="https://www.tiktok.com/@nimi.kings.limite"
                target="_blank"
                rel="noopener noreferrer"
                className="social-link w-9 h-9 border border-white/25 rounded-md flex items-center justify-center text-white hover:border-[#C9A84C] hover:text-[#C9A84C] hover:bg-[#C9A84C]/10 transition-all"
                aria-label="TikTok"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                  <path d="M16 3v11.5a3.5 3.5 0 1 1-3-3.46" />
                  <path d="M16 3c.3 2.6 2 4.5 4.5 4.8" />
                </svg>
              </a>
              <a
                href="https://wa.me/2349049653231"
                target="_blank"
                rel="noopener noreferrer"
                className="social-link w-9 h-9 border border-white/25 rounded-md flex items-center justify-center text-white hover:border-[#C9A84C] hover:text-[#C9A84C] hover:bg-[#C9A84C]/10 transition-all"
                aria-label="WhatsApp"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 448 512" fill="currentColor" aria-hidden="true">
                  <path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Footer Nav (Services, Company, Newsletter) */}
          <nav className="footer-nav grid grid-cols-1 sm:grid-cols-3 gap-8" aria-label="Footer navigation">
            {/* Services */}
            <div>
              <h3 className="footer-nav-title text-xs font-bold tracking-[0.12em] uppercase text-white mb-5 font-sans">
                Services
              </h3>
              <ul className="footer-nav-list flex flex-col gap-3 text-sm" role="list">
                <li><Link href="/properties" className="footer-link text-white/85 hover:text-[#C9A84C] transition-colors">Properties Network</Link></li>
                <li><Link href="/real-estate" className="footer-link text-white/85 hover:text-[#C9A84C] transition-colors">Real Estate</Link></li>
                <li><Link href="/construction" className="footer-link text-white/85 hover:text-[#C9A84C] transition-colors">Construction</Link></li>
                <li><Link href="/agriculture" className="footer-link text-white/85 hover:text-[#C9A84C] transition-colors">Agriculture</Link></li>
                <li><Link href="/technology" className="footer-link text-white/85 hover:text-[#C9A84C] transition-colors">Technology</Link></li>
              </ul>
            </div>

            {/* Company */}
            <div>
              <h3 className="footer-nav-title text-xs font-bold tracking-[0.12em] uppercase text-white mb-5 font-sans">
                Company
              </h3>
              <ul className="footer-nav-list flex flex-col gap-3 text-sm" role="list">
                <li><Link href="/about" className="footer-link text-white/85 hover:text-[#C9A84C] transition-colors">About Us</Link></li>
                <li><Link href="/contact" className="footer-link text-white/85 hover:text-[#C9A84C] transition-colors">Contact</Link></li>
                <li><a href="#" className="footer-link text-white/85 hover:text-[#C9A84C] transition-colors">Careers</a></li>
                <li><a href="#" className="footer-link text-white/85 hover:text-[#C9A84C] transition-colors">Press</a></li>
              </ul>
            </div>

            {/* Newsletter */}
            <div>
              <h3 className="footer-nav-title text-xs font-bold tracking-[0.12em] uppercase text-white mb-5 font-sans">
                Newsletter
              </h3>
              <p className="footer-newsletter-desc text-sm text-white/85 leading-[1.65] mb-4">
                Property intelligence, market analysis, and investment insights delivered to your inbox.
              </p>
              {subscribed ? (
                <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs flex items-center gap-2">
                  <Check className="w-4 h-4 shrink-0" />
                  <span>You're subscribed — thank you!</span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="newsletter-wrap flex gap-2" aria-label="Newsletter signup">
                  <input
                    type="email"
                    className="newsletter-input flex-1 bg-white/[0.06] border border-white/10 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder:text-white/22 focus:outline-none focus:border-[#C9A84C] font-sans transition-colors"
                    placeholder="Your email address"
                    aria-label="Email for newsletter"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                  <button
                    type="submit"
                    className="newsletter-btn w-[42px] h-[42px] bg-[#C9A84C] hover:bg-[#E8C96A] text-[#0A6033] rounded-xl flex items-center justify-center shrink-0 transition-colors cursor-pointer border-none"
                    aria-label="Subscribe"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>
          </nav>
        </div>

        {/* Footer Bottom Row */}
        <div className="footer-bottom flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-white/65">
          <p className="footer-copy text-white/65">© {new Date().getFullYear()} NIMI KINGS. All rights reserved. Registered with CAC & SCUML.</p>
          <p className="footer-made font-serif-display italic text-sm text-[#C9A84C]">Real Estate. Construction. Agriculture.</p>
          <div className="footer-legal flex items-center gap-4">
            <a href="#" className="footer-link text-white/65 hover:text-[#C9A84C] transition-colors">Privacy Policy</a>
            <a href="#" className="footer-link text-white/65 hover:text-[#C9A84C] transition-colors">Terms of Service</a>
            <a href="#" className="footer-link text-white/65 hover:text-[#C9A84C] transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

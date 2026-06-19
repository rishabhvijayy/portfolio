"use client";

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Certifications", href: "#certifications" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 transition-all duration-500 w-[calc(100%-2rem)] max-w-5xl ${
        scrolled
          ? "bg-[#08080f]/80 backdrop-blur-xl border border-[rgba(124,58,237,0.25)] shadow-[0_0_40px_rgba(124,58,237,0.15)]"
          : "bg-transparent border border-transparent"
      } rounded-2xl`}
    >
      <div className="flex items-center justify-between px-6 py-3">
        <a
          href="#hero"
          className="font-[family-name:var(--font-space-grotesk)] font-bold text-lg tracking-tight"
        >
          <span className="gradient-text">RR</span>
          <span className="text-white/50 ml-1 text-sm font-normal">/ portfolio</span>
        </a>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className="px-4 py-2 text-sm text-[#94a3b8] hover:text-white rounded-lg hover:bg-white/5 transition-all duration-200 cursor-pointer"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#contact"
          className="hidden md:block px-4 py-2 text-sm font-medium rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 text-white hover:opacity-90 transition-opacity duration-200 cursor-pointer"
        >
          Hire me
        </a>

        {/* Mobile toggle */}
        <button
          className="md:hidden p-2 text-white/70 hover:text-white cursor-pointer"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden px-6 pb-4 flex flex-col gap-1">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="py-3 text-sm text-[#94a3b8] hover:text-white border-b border-white/5 cursor-pointer transition-colors duration-150"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setMobileOpen(false)}
            className="mt-3 text-center px-4 py-2 text-sm font-medium rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 text-white cursor-pointer"
          >
            Hire me
          </a>
        </div>
      )}
    </nav>
  );
}

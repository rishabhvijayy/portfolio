"use client";

import { ArrowDown, Mail, Sparkles } from "lucide-react";

function LinkedInIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
      <rect x="2" y="9" width="4" height="12"/>
      <circle cx="4" cy="4" r="2"/>
    </svg>
  );
}

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center px-6 overflow-hidden"
    >
      {/* Background orbs */}
      <div
        className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(124,58,237,0.15) 0%, transparent 70%)",
          filter: "blur(60px)",
        }}
      />
      <div
        className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(6,182,212,0.12) 0%, transparent 70%)",
          filter: "blur(60px)",
        }}
      />

      {/* Grid overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-violet-500/30 bg-violet-500/10 text-violet-300 text-sm font-medium mb-8 animate-fade-in">
          <Sparkles size={14} className="text-violet-400" />
          AI-Focused Developer · Open to Opportunities
        </div>

        {/* Name */}
        <h1
          className="font-[family-name:var(--font-space-grotesk)] font-bold text-5xl sm:text-6xl md:text-7xl lg:text-8xl leading-[0.95] tracking-tight mb-6 animate-slide-up"
          style={{ animationDelay: "0.1s", opacity: 0 }}
        >
          Rishabh
          <br />
          <span className="gradient-text">Ramachandran</span>
        </h1>

        {/* Tagline */}
        <p
          className="text-lg sm:text-xl text-[#94a3b8] max-w-2xl mx-auto leading-relaxed mb-10 animate-slide-up"
          style={{ animationDelay: "0.25s", opacity: 0 }}
        >
          Building intelligent systems with{" "}
          <span className="text-violet-400 font-medium">LLMs, FastAPI</span> &{" "}
          <span className="text-cyan-400 font-medium">React</span> — turning AI into
          products that actually solve problems.
        </p>

        {/* CTA buttons */}
        <div
          className="flex flex-wrap items-center justify-center gap-4 mb-14 animate-slide-up"
          style={{ animationDelay: "0.4s", opacity: 0 }}
        >
          <a
            href="#projects"
            className="px-6 py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-violet-600 to-cyan-500 hover:opacity-90 transition-opacity duration-200 cursor-pointer text-sm sm:text-base"
          >
            View Projects
          </a>
          <a
            href="mailto:rishabh.chandran@gmail.com"
            className="px-6 py-3 rounded-xl font-semibold text-white/80 border border-white/15 hover:border-violet-500/50 hover:text-white hover:bg-white/5 transition-all duration-200 cursor-pointer text-sm sm:text-base"
          >
            Get in Touch
          </a>
        </div>

        {/* Social links */}
        <div
          className="flex items-center justify-center gap-4 animate-fade-in"
          style={{ animationDelay: "0.6s", opacity: 0 }}
        >
          <a
            href="https://linkedin.com/in/rishabhvijayy/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            className="p-3 rounded-xl border border-white/10 text-[#94a3b8] hover:text-violet-400 hover:border-violet-500/40 hover:bg-violet-500/10 transition-all duration-200 cursor-pointer"
          >
            <LinkedInIcon size={18} />
          </a>
          <a
            href="mailto:rishabh.chandran@gmail.com"
            aria-label="Email"
            className="p-3 rounded-xl border border-white/10 text-[#94a3b8] hover:text-cyan-400 hover:border-cyan-500/40 hover:bg-cyan-500/10 transition-all duration-200 cursor-pointer"
          >
            <Mail size={18} />
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#about"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/30 hover:text-white/60 transition-colors duration-200 animate-float cursor-pointer"
        aria-label="Scroll to about section"
      >
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <ArrowDown size={14} />
      </a>
    </section>
  );
}

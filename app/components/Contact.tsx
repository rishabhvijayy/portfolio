import { Mail, ArrowUpRight } from "lucide-react";

function LinkedInIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
      <rect x="2" y="9" width="4" height="12"/>
      <circle cx="4" cy="4" r="2"/>
    </svg>
  );
}

export default function Contact() {
  return (
    <section id="contact" className="py-24 px-6 relative">
      {/* Glow orb */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] pointer-events-none"
        style={{
          background: "radial-gradient(ellipse, rgba(124,58,237,0.08) 0%, transparent 70%)",
          filter: "blur(40px)",
        }}
      />

      <div className="max-w-3xl mx-auto relative z-10 text-center">
        <div className="flex items-center justify-center gap-3 mb-4">
          <div className="h-px w-16 bg-gradient-to-r from-transparent to-violet-500/30" />
          <span className="text-sm font-semibold text-violet-400 tracking-widest uppercase">
            Contact
          </span>
          <div className="h-px w-16 bg-gradient-to-l from-transparent to-violet-500/30" />
        </div>

        <h2 className="font-[family-name:var(--font-space-grotesk)] font-bold text-4xl sm:text-5xl mb-5">
          Let&apos;s <span className="gradient-text">work together</span>
        </h2>

        <p className="text-[#94a3b8] text-lg leading-relaxed mb-12 max-w-xl mx-auto">
          I&apos;m open to internships, freelance projects, and collaborations. If you
          have something interesting in mind, I&apos;d love to hear from you.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
          <a
            href="mailto:rishabh.chandran@gmail.com"
            className="group flex items-center gap-3 px-6 py-4 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 text-white font-semibold hover:opacity-90 transition-opacity duration-200 cursor-pointer w-full sm:w-auto justify-center"
          >
            <Mail size={18} />
            rishabh.chandran@gmail.com
            <ArrowUpRight size={16} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
          </a>

          <a
            href="https://linkedin.com/in/rishabhvijayy/"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-3 px-6 py-4 rounded-xl border border-white/15 text-white/70 hover:text-white hover:border-violet-500/50 hover:bg-violet-500/5 transition-all duration-200 cursor-pointer w-full sm:w-auto justify-center"
          >
            <LinkedInIcon size={18} />
            LinkedIn
            <ArrowUpRight size={16} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
          </a>
        </div>

        {/* Availability indicator */}
        <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          Available for opportunities
        </div>
      </div>
    </section>
  );
}

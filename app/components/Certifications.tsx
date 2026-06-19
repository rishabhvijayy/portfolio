import { Award } from "lucide-react";

const certs = [
  {
    title: "Google Data Analytics Certificate",
    issuer: "Coursera",
    year: "2025",
    description:
      "Hands-on experience in data cleaning, analysis, and visualization using real-world datasets.",
    color: "violet",
  },
  {
    title: "Generative AI Certification",
    issuer: "Infosys Springboard",
    year: "2025",
    description:
      "Fundamentals of LLMs, NLP, and practical applications of AI systems.",
    color: "cyan",
  },
  {
    title: "Artificial Intelligence Primer",
    issuer: "Infosys Springboard",
    year: "2025",
    description:
      "Supervised and unsupervised learning concepts and AI system foundations.",
    color: "pink",
  },
];

const colorMap: Record<string, { icon: string; badge: string; dot: string }> = {
  violet: {
    icon: "bg-violet-500/15 text-violet-400",
    badge: "text-violet-300 bg-violet-500/10 border-violet-500/20",
    dot: "bg-violet-400",
  },
  cyan: {
    icon: "bg-cyan-500/15 text-cyan-400",
    badge: "text-cyan-300 bg-cyan-500/10 border-cyan-500/20",
    dot: "bg-cyan-400",
  },
  pink: {
    icon: "bg-pink-500/15 text-pink-400",
    badge: "text-pink-300 bg-pink-500/10 border-pink-500/20",
    dot: "bg-pink-400",
  },
};

export default function Certifications() {
  return (
    <section id="certifications" className="py-24 px-6 relative">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 50% 40% at 50% 50%, rgba(6,182,212,0.04) 0%, transparent 70%)",
        }}
      />
      <div className="max-w-5xl mx-auto relative z-10">
        <div className="flex items-center gap-3 mb-4">
          <span className="text-sm font-semibold text-violet-400 tracking-widest uppercase">
            Certifications
          </span>
          <div className="h-px flex-1 bg-gradient-to-r from-violet-500/30 to-transparent" />
        </div>

        <h2 className="font-[family-name:var(--font-space-grotesk)] font-bold text-4xl sm:text-5xl mb-12">
          Awards & <span className="gradient-text">recognition</span>
        </h2>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-5">
          {certs.map((cert) => {
            const c = colorMap[cert.color];
            return (
              <div
                key={cert.title}
                className="glass-card p-6 flex flex-col gap-4 transition-all duration-300 hover:scale-[1.02] cursor-default"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className={`p-2.5 rounded-lg shrink-0 ${c.icon}`}>
                    <Award size={18} />
                  </div>
                  <span className={`text-xs font-semibold px-2 py-0.5 rounded border ${c.badge}`}>
                    {cert.year}
                  </span>
                </div>

                <div>
                  <h3 className="font-[family-name:var(--font-space-grotesk)] font-semibold text-white text-sm leading-snug mb-1">
                    {cert.title}
                  </h3>
                  <p className="text-xs text-[#64748b] mb-3">{cert.issuer}</p>
                  <p className="text-xs text-[#94a3b8] leading-relaxed">{cert.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

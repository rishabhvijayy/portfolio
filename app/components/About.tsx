import { GraduationCap, Briefcase, Brain } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="py-24 px-6 relative">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center gap-3 mb-4">
          <span className="text-sm font-semibold text-violet-400 tracking-widest uppercase">
            About
          </span>
          <div className="h-px flex-1 bg-gradient-to-r from-violet-500/30 to-transparent" />
        </div>

        <h2 className="font-[family-name:var(--font-space-grotesk)] font-bold text-4xl sm:text-5xl mb-12">
          A little about{" "}
          <span className="gradient-text">me</span>
        </h2>

        <div className="grid md:grid-cols-2 gap-8 items-start">
          {/* Bio */}
          <div className="space-y-5">
            <p className="text-[#94a3b8] leading-relaxed text-lg">
              I&apos;m an AI-focused developer studying{" "}
              <span className="text-white font-medium">Computer & Communication Engineering</span> at
              KJ Somaiya College of Engineering, Mumbai. I&apos;m in my 2nd year with a CGPA of{" "}
              <span className="text-violet-400 font-semibold">8.2/10</span>.
            </p>
            <p className="text-[#94a3b8] leading-relaxed">
              My work sits at the intersection of backend engineering and AI — building
              systems that use LLMs (Claude, OpenAI), NLP, and structured APIs to turn
              messy real-world problems into clean, working software.
            </p>
            <p className="text-[#94a3b8] leading-relaxed">
              I gained practical experience interning at{" "}
              <span className="text-white font-medium">Konnect Books and Taxes, Pune</span>{" "}
              where I worked on financial data validation and compliance workflows — which
              directly inspired my AI Expense Intelligence project.
            </p>
          </div>

          {/* Cards */}
          <div className="space-y-4">
            <div className="glass-card p-5 transition-all duration-300 cursor-default">
              <div className="flex items-start gap-4">
                <div className="p-2.5 rounded-lg bg-violet-500/15 text-violet-400 shrink-0">
                  <GraduationCap size={20} />
                </div>
                <div>
                  <p className="font-semibold text-white mb-1">KJ Somaiya College of Engineering</p>
                  <p className="text-sm text-[#94a3b8]">B.Tech — Computer & Communication Engineering</p>
                  <p className="text-sm text-[#94a3b8]">2nd Year · CGPA 8.2/10 · 2024–2028</p>
                </div>
              </div>
            </div>

            <div className="glass-card p-5 transition-all duration-300 cursor-default">
              <div className="flex items-start gap-4">
                <div className="p-2.5 rounded-lg bg-cyan-500/15 text-cyan-400 shrink-0">
                  <Briefcase size={20} />
                </div>
                <div>
                  <p className="font-semibold text-white mb-1">Konnect Books and Taxes</p>
                  <p className="text-sm text-[#94a3b8]">Finance Intern · Pune</p>
                  <p className="text-sm text-[#94a3b8]">May 2025 – Jul 2025</p>
                  <p className="text-sm text-[#94a3b8] mt-2">
                    Financial records, GST filings, audit report preparation.
                  </p>
                </div>
              </div>
            </div>

            <div className="glass-card p-5 transition-all duration-300 cursor-default">
              <div className="flex items-start gap-4">
                <div className="p-2.5 rounded-lg bg-pink-500/15 text-pink-400 shrink-0">
                  <Brain size={20} />
                </div>
                <div>
                  <p className="font-semibold text-white mb-1">Current Focus</p>
                  <p className="text-sm text-[#94a3b8]">
                    LLM application development, NLP pipelines, and building
                    full-stack AI products with FastAPI + React.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

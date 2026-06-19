import { ExternalLink, Bot, BookOpen, FileSearch } from "lucide-react";

const projects = [
  {
    icon: Bot,
    title: "AI Expense Intelligence System",
    description:
      "A backend-driven system that categorizes financial transactions using NLP and rule-based classification. Includes a React dashboard to visualize spending patterns and user insights.",
    tags: ["Python", "FastAPI", "React.js", "SQL", "NLP"],
    accent: "violet",
    highlights: [
      "NLP transaction categorization",
      "FastAPI REST backend",
      "React analytics dashboard",
    ],
  },
  {
    icon: BookOpen,
    title: "LLM-Based Adaptive Study Planner",
    description:
      "A GenAI-powered system that generates personalized study plans using LLM APIs. Features adaptive scheduling that updates based on user progress and inputs.",
    tags: ["FastAPI", "React.js", "Claude API", "OpenAI API"],
    accent: "cyan",
    highlights: [
      "Claude & OpenAI integration",
      "Structured prompt engineering",
      "Adaptive progress tracking",
    ],
  },
  {
    icon: FileSearch,
    title: "Resume–Job Matching Engine",
    description:
      "An NLP-based system that evaluates resume-job alignment and generates match scores. Uses text preprocessing and keyword extraction for skill-gap detection.",
    tags: ["Python", "FastAPI", "NLP"],
    accent: "pink",
    highlights: [
      "Resume-JD alignment scoring",
      "Keyword extraction & skill gaps",
      "Reusable backend logic",
    ],
  },
];

const accentMap: Record<string, { tag: string; border: string; icon: string; highlight: string; glow: string }> = {
  violet: {
    tag: "bg-violet-500/10 text-violet-300 border border-violet-500/20",
    border: "hover:border-violet-500/50",
    icon: "bg-violet-500/15 text-violet-400",
    highlight: "text-violet-400",
    glow: "hover:shadow-[0_0_40px_rgba(124,58,237,0.12)]",
  },
  cyan: {
    tag: "bg-cyan-500/10 text-cyan-300 border border-cyan-500/20",
    border: "hover:border-cyan-500/50",
    icon: "bg-cyan-500/15 text-cyan-400",
    highlight: "text-cyan-400",
    glow: "hover:shadow-[0_0_40px_rgba(6,182,212,0.12)]",
  },
  pink: {
    tag: "bg-pink-500/10 text-pink-300 border border-pink-500/20",
    border: "hover:border-pink-500/50",
    icon: "bg-pink-500/15 text-pink-400",
    highlight: "text-pink-400",
    glow: "hover:shadow-[0_0_40px_rgba(244,114,182,0.12)]",
  },
};

export default function Projects() {
  return (
    <section id="projects" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center gap-3 mb-4">
          <span className="text-sm font-semibold text-violet-400 tracking-widest uppercase">
            Projects
          </span>
          <div className="h-px flex-1 bg-gradient-to-r from-violet-500/30 to-transparent" />
        </div>

        <h2 className="font-[family-name:var(--font-space-grotesk)] font-bold text-4xl sm:text-5xl mb-4">
          Things I&apos;ve <span className="gradient-text">built</span>
        </h2>
        <p className="text-[#94a3b8] mb-12 max-w-xl">
          Projects that apply AI and backend engineering to solve real problems.
        </p>

        <div className="grid md:grid-cols-3 gap-6">
          {projects.map((project) => {
            const a = accentMap[project.accent];
            const Icon = project.icon;
            return (
              <article
                key={project.title}
                className={`glass-card p-6 flex flex-col gap-5 transition-all duration-300 ${a.border} ${a.glow}`}
              >
                <div className={`p-3 rounded-xl w-fit ${a.icon}`}>
                  <Icon size={22} />
                </div>

                <div className="flex-1">
                  <h3 className="font-[family-name:var(--font-space-grotesk)] font-semibold text-white text-lg leading-snug mb-3">
                    {project.title}
                  </h3>
                  <p className="text-sm text-[#94a3b8] leading-relaxed mb-4">
                    {project.description}
                  </p>

                  <ul className="space-y-1.5 mb-4">
                    {project.highlights.map((h) => (
                      <li key={h} className="flex items-center gap-2 text-xs text-[#64748b]">
                        <span className={`w-1 h-1 rounded-full shrink-0 ${a.highlight} bg-current`} />
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <span key={tag} className={`px-2 py-0.5 rounded text-xs font-medium ${a.tag}`}>
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

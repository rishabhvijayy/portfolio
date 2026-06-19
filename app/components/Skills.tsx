const skillGroups = [
  {
    label: "Backend & Core",
    color: "violet",
    skills: [
      { name: "Python", level: 90 },
      { name: "FastAPI", level: 85 },
      { name: "SQL", level: 75 },
    ],
  },
  {
    label: "Frontend",
    color: "cyan",
    skills: [
      { name: "React.js", level: 80 },
      { name: "HTML & CSS", level: 85 },
    ],
  },
  {
    label: "AI / LLM",
    color: "pink",
    skills: [
      { name: "LLM APIs (Claude, OpenAI)", level: 88 },
      { name: "NLP & Text Processing", level: 82 },
      { name: "Prompt Engineering", level: 85 },
    ],
  },
];

const colorMap: Record<string, { bar: string; badge: string; label: string }> = {
  violet: {
    bar: "from-violet-600 to-violet-400",
    badge: "bg-violet-500/10 border-violet-500/25 text-violet-300",
    label: "text-violet-400",
  },
  cyan: {
    bar: "from-cyan-600 to-cyan-400",
    badge: "bg-cyan-500/10 border-cyan-500/25 text-cyan-300",
    label: "text-cyan-400",
  },
  pink: {
    bar: "from-pink-600 to-pink-400",
    badge: "bg-pink-500/10 border-pink-500/25 text-pink-300",
    label: "text-pink-400",
  },
};

const techBadges = [
  "Python", "FastAPI", "React.js", "SQL", "HTML/CSS",
  "Claude API", "OpenAI API", "NLP", "REST APIs", "Git",
  "Excel", "Tally", "Data Analytics",
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-6 relative">
      {/* Subtle background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% 50%, rgba(124,58,237,0.05) 0%, transparent 70%)",
        }}
      />

      <div className="max-w-5xl mx-auto relative z-10">
        <div className="flex items-center gap-3 mb-4">
          <span className="text-sm font-semibold text-violet-400 tracking-widest uppercase">
            Skills
          </span>
          <div className="h-px flex-1 bg-gradient-to-r from-violet-500/30 to-transparent" />
        </div>

        <h2 className="font-[family-name:var(--font-space-grotesk)] font-bold text-4xl sm:text-5xl mb-12">
          What I <span className="gradient-text">work with</span>
        </h2>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {skillGroups.map((group) => {
            const c = colorMap[group.color];
            return (
              <div key={group.label} className="glass-card p-6 transition-all duration-300">
                <h3 className={`font-semibold text-sm uppercase tracking-wider mb-5 ${c.label}`}>
                  {group.label}
                </h3>
                <div className="space-y-4">
                  {group.skills.map((skill) => (
                    <div key={skill.name}>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm text-white/80">{skill.name}</span>
                        <span className="text-xs text-white/40">{skill.level}%</span>
                      </div>
                      <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
                        <div
                          className={`h-full rounded-full bg-gradient-to-r ${c.bar}`}
                          style={{ width: `${skill.level}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Tech badge cloud */}
        <div className="flex flex-wrap gap-2">
          {techBadges.map((tech) => (
            <span
              key={tech}
              className="px-3 py-1.5 rounded-lg text-xs font-medium border bg-white/3 border-white/10 text-[#94a3b8] hover:border-violet-500/40 hover:text-violet-300 transition-all duration-200 cursor-default"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

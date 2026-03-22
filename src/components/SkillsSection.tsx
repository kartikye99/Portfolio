import ScrollReveal from "@/components/ScrollReveal";
import { Code2, Globe, Server, Wrench } from "lucide-react";

const skillCategories = [
  {
    title: "Languages",
    icon: Code2,
    color: "from-blue-500 to-cyan-400",
    skills: [
      { name: "C++", level: 90 },
      { name: "Python", level: 75 },
      { name: "Java", level: 80 },
      { name: "JavaScript", level: 85 },
      { name: "C", level: 70 },
      { name: "PHP", level: 60 },
    ],
  },
  {
    title: "Frontend",
    icon: Globe,
    color: "from-emerald-500 to-teal-400",
    skills: [
      { name: "React", level: 80 },
      { name: "HTML5", level: 95 },
      { name: "CSS3", level: 90 },
      { name: "Tailwind CSS", level: 85 },
    ],
  },
  {
    title: "Backend",
    icon: Server,
    color: "from-orange-500 to-amber-400",
    skills: [
      { name: "Node.js", level: 80 },
      { name: "Express.js", level: 78 },
      { name: "MongoDB", level: 75 },
      { name: "MySQL", level: 70 },
    ],
  },
  {
    title: "Tools & Concepts",
    icon: Wrench,
    color: "from-rose-500 to-pink-400",
    skills: [
      { name: "Git", level: 85 },
      { name: "GitHub", level: 90 },
      { name: "VS Code", level: 95 },
      { name: "DSA", level: 80 },
      { name: "OOP", level: 85 },
      { name: "DBMS", level: 75 },
    ],
  },
];

const SkillsSection = () => {
  return (
    <section id="skills" className="section-padding relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="container relative z-10">
        <ScrollReveal>
          <div className="text-center mb-16">
            <p className="font-display text-sm uppercase tracking-widest text-primary mb-2">Skills</p>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4" style={{ lineHeight: 1.1 }}>
              Technologies I work with
            </h2>
            <p className="text-muted-foreground max-w-md mx-auto text-sm">
              A toolkit refined through building real projects and solving hundreds of coding challenges.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid sm:grid-cols-2 gap-6">
          {skillCategories.map((cat, ci) => (
            <ScrollReveal key={cat.title} delay={ci * 100}>
              <div className="glass glass-hover rounded-2xl p-7 h-full transition-all duration-300 hover:glow-blue group">
                {/* Header */}
                <div className="flex items-center gap-3 mb-6">
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${cat.color} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                    <cat.icon size={20} className="text-background" />
                  </div>
                  <h3 className="font-display text-base font-semibold text-foreground">{cat.title}</h3>
                </div>

                {/* Skills with animated bars */}
                <div className="space-y-3.5">
                  {cat.skills.map((skill, si) => (
                    <div key={skill.name} className="group/skill">
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-sm text-muted-foreground group-hover/skill:text-foreground transition-colors duration-200">
                          {skill.name}
                        </span>
                        <span className="text-xs font-display text-muted-foreground/60">
                          {skill.level}%
                        </span>
                      </div>
                      <div className="h-1.5 rounded-full bg-muted overflow-hidden">
                        <div
                          className={`h-full rounded-full bg-gradient-to-r ${cat.color} transition-all duration-700 ease-out`}
                          style={{
                            width: `${skill.level}%`,
                            transitionDelay: `${ci * 100 + si * 80}ms`,
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;

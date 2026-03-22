import { Download, GraduationCap, Briefcase, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import ScrollReveal from "@/components/ScrollReveal";

interface TimelineItem {
  title: string;
  org: string;
  location: string;
  date: string;
  points: string[];
  tags?: string[];
}

const training: TimelineItem[] = [
  {
    title: "Summer Training — UI/UX Design",
    org: "Lovely Professional University",
    location: "Punjab, India",
    date: "July 2025",
    points: [
      "Strengthened design thinking and problem-solving skills by practicing core UI/UX principles.",
      "Gained conceptual and practical understanding of user interface design, layouts, typography, and color use.",
      "Designed wireframes and high-fidelity UI screens for web applications using Figma.",
    ],
    tags: ["Figma", "UI/UX", "Wireframing"],
  },
];

const education: TimelineItem[] = [
  {
    title: "B.Tech — Computer Science & Engineering",
    org: "Lovely Professional University",
    location: "Phagwara, Punjab",
    date: "Aug 2023 — Present",
    points: [
      "CGPA: 7.85 — pursuing a full-stack and systems-focused curriculum.",
      "Built production-grade web apps including real-time chat and AI-powered design tools.",
      "Solved 200+ DSA problems on LeetCode; 5 stars in C++ & SQL on HackerRank.",
    ],
    tags: ["Full Stack", "DSA", "React", "Node.js"],
  },
  {
    title: "Intermediate — PCM",
    org: "Asha Modern International",
    location: "U.P, Saharanpur",
    date: "March 2022 — May 2023",
    points: ["Percentage: 75%"],
  },
  {
    title: "Matriculation",
    org: "Asha Modern International",
    location: "U.P, Saharanpur",
    date: "March 2020 — May 2021",
    points: ["Percentage: 75%"],
  },
];

const TimelineCard = ({ item, index }: { item: TimelineItem; index: number }) => (
  <ScrollReveal delay={index * 100}>
    <div className="relative pl-8 pb-10 last:pb-0">
      {/* Timeline line */}
      <div className="absolute left-0 top-2.5 bottom-0 w-px bg-border" />
      {/* Dot */}
      <div className="absolute left-[-4px] top-2.5 w-2.5 h-2.5 rounded-full bg-primary shadow-lg shadow-primary/30" />

      <div className="glass glass-hover rounded-xl p-6 transition-all duration-300 hover:glow-blue">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-3">
          <div>
            <h4 className="text-base font-semibold text-foreground">{item.title}</h4>
            <p className="text-sm text-primary font-medium">{item.org}</p>
            <p className="text-xs text-muted-foreground">{item.location}</p>
          </div>
          <span className="text-xs font-display text-muted-foreground bg-muted px-3 py-1 rounded-md whitespace-nowrap self-start">
            {item.date}
          </span>
        </div>

        <ul className="space-y-2 mb-4">
          {item.points.map((p, i) => (
            <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground leading-relaxed">
              <span className="text-primary mt-1 shrink-0">→</span>
              {p}
            </li>
          ))}
        </ul>

        {item.tags && (
          <div className="flex flex-wrap gap-2">
            {item.tags.map((tag) => (
              <span key={tag} className="text-xs px-3 py-1 rounded-md border border-primary/20 text-primary font-display">
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  </ScrollReveal>
);

const ResumeSection = () => {
  return (
    <section id="resume" className="section-padding">
      <div className="container max-w-3xl">
        {/* Header */}
        <ScrollReveal>
          <div className="text-center mb-8">
            <p className="font-display text-sm uppercase tracking-widest text-primary mb-3">// Resume</p>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-4" style={{ lineHeight: 1.05 }}>
              Experience
            </h2>
            <p className="text-muted-foreground max-w-lg mx-auto">
              My professional journey — training, projects, and academic background.
            </p>
            <div className="w-16 h-1 bg-primary mx-auto mt-6 rounded-full" />
          </div>
        </ScrollReveal>

        {/* Download button */}
        <ScrollReveal>
          <div className="flex justify-center mb-14">
            <Button variant="heroOutline" size="lg" asChild>
              <a href="/resume.pdf" download>
                <Download size={18} /> Download Full Resume (PDF)
              </a>
            </Button>
          </div>
        </ScrollReveal>

        {/* Training */}
        <ScrollReveal>
          <div className="flex items-center gap-3 mb-6">
            <Briefcase size={22} className="text-primary" />
            <h3 className="text-xl md:text-2xl font-bold text-foreground">Training</h3>
          </div>
        </ScrollReveal>
        <div className="mb-14">
          {training.map((item, i) => (
            <TimelineCard key={item.title} item={item} index={i} />
          ))}
        </div>

        {/* Education */}
        <ScrollReveal>
          <div className="flex items-center gap-3 mb-6">
            <GraduationCap size={22} className="text-primary" />
            <h3 className="text-xl md:text-2xl font-bold text-foreground">Education</h3>
          </div>
        </ScrollReveal>
        <div>
          {education.map((item, i) => (
            <TimelineCard key={item.title} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ResumeSection;

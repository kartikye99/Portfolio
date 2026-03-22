import { useState } from "react";
import { ExternalLink, X, Award } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";
import certLpuFigma from "@/assets/cert-lpu-figma.png";
import certFreecodecamp from "@/assets/cert-freecodecamp.png";
import certNptelCloud from "@/assets/cert-nptel-cloud.png";
import certJavaNeo from "@/assets/cert-java-neo.png";
import certCppNeo from "@/assets/cert-cpp-neo.png";
import certCssHr from "@/assets/cert-css-hr.png";
import certJsHr from "@/assets/cert-js-hr.png";
import certSqlHr from "@/assets/cert-sql-hr.png";
import certJavaHr from "@/assets/cert-java-hr.png";

type CertCategory = "All" | "Cloud" | "Frontend" | "DSA" | "Languages" | "Database" | "Design";

interface Certificate {
  title: string;
  issuer: string;
  date: string;
  category: Exclude<CertCategory, "All">;
  link: string;
  description: string;
  tags: string[];
  previewImage?: string;
}

const certificates: Certificate[] = [
  {
    title: "Design Thinking & Figma",
    issuer: "Lovely Professional University",
    date: "July 2025",
    category: "Design",
    link: "#",
    description: "Summer training on UI/UX design thinking, prototyping, and high-fidelity screens using Figma — Grade O",
    tags: ["Figma", "UI/UX", "LPU"],
    previewImage: certLpuFigma,
  },
  {
    title: "Cloud Computing",
    issuer: "NPTEL",
    date: "Nov 2025",
    category: "Cloud",
    link: "https://archive.nptel.ac.in/content/noc/NOC25/SEM2/Ecertificates/106/noc25-cs107/Course/NPTEL25CS107S45370057410571203.pdf",
    description: "Fundamentals of cloud architecture, services, and deployment models",
    tags: ["Cloud", "NPTEL"],
    previewImage: certNptelCloud,
  },
  {
    title: "Java Programming",
    issuer: "Neo Colab",
    date: "May 2025",
    category: "Languages",
    link: "#",
    description: "Core Java programming concepts including OOP, collections, and multithreading",
    tags: ["Java", "OOP", "Neo Colab"],
    previewImage: certJavaNeo,
  },
  {
    title: "Data Structures & Algorithms (C++)",
    issuer: "Neo Colab",
    date: "Dec 2024",
    category: "DSA",
    link: "#",
    description: "Comprehensive DSA training covering arrays, trees, graphs, and dynamic programming",
    tags: ["C++", "DSA", "Neo Colab"],
    previewImage: certCppNeo,
  },
  {
    title: "Responsive Web Design",
    issuer: "FreeCodeCamp",
    date: "Oct 2023",
    category: "Frontend",
    link: "https://www.freecodecamp.org/certification/kartikye/responsive-web-design",
    description: "HTML, CSS, Flexbox, Grid, and responsive design principles — 300 hours of coursework",
    tags: ["HTML", "CSS", "FreeCodeCamp"],
    previewImage: certFreecodecamp,
  },
  {
    title: "CSS (Basic)",
    issuer: "HackerRank",
    date: "2024",
    category: "Frontend",
    link: "https://www.hackerrank.com/certificates/a9cff7094b18",
    description: "CSS fundamentals including selectors, box model, positioning, and layouts",
    tags: ["CSS", "HackerRank"],
    previewImage: certCssHr,
  },
  {
    title: "JavaScript (Basic)",
    issuer: "HackerRank",
    date: "2024",
    category: "Frontend",
    link: "https://www.hackerrank.com/certificates/d3c1fec1b6b4",
    description: "Core JavaScript concepts including closures, hoisting, and ES6+ features",
    tags: ["JavaScript", "HackerRank"],
    previewImage: certJsHr,
  },
  {
    title: "SQL (Basic)",
    issuer: "HackerRank",
    date: "2024",
    category: "Database",
    link: "https://www.hackerrank.com/certificates/449ba57ea905",
    description: "SQL fundamentals covering queries, joins, aggregations, and subqueries",
    tags: ["SQL", "Database", "HackerRank"],
    previewImage: certSqlHr,
  },
  {
    title: "Java (Basic)",
    issuer: "HackerRank",
    date: "2024",
    category: "Languages",
    link: "https://www.hackerrank.com/certificates/3f3888c8b202",
    description: "Java basics including data types, control flow, and object-oriented programming",
    tags: ["Java", "HackerRank"],
    previewImage: certJavaHr,
  },
];

const categories: CertCategory[] = ["All", "Design", "Cloud", "Frontend", "DSA", "Languages", "Database"];

const CertificatesSection = () => {
  const [activeFilter, setActiveFilter] = useState<CertCategory>("All");
  const [previewData, setPreviewData] = useState<{ url: string; image?: string } | null>(null);

  const filtered = activeFilter === "All"
    ? certificates
    : certificates.filter((c) => c.category === activeFilter);

  return (
    <section id="certificates" className="section-padding">
      <div className="container">
        {/* Header */}
        <ScrollReveal>
          <div className="text-center mb-12">
            <p className="font-display text-sm uppercase tracking-widest text-primary mb-3">
              // Certificates
            </p>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4" style={{ lineHeight: 1.05 }}>
              Certifications
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Professional certifications validating expertise across cloud, frontend, backend, and algorithms.
            </p>
            <div className="w-12 h-1 bg-primary mx-auto mt-6 rounded-full" />
          </div>
        </ScrollReveal>

        {/* Filter Pills */}
        <ScrollReveal>
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`px-5 py-2 rounded-full text-sm font-medium border transition-all duration-300 active:scale-95 ${
                  activeFilter === cat
                    ? "bg-primary text-primary-foreground border-primary shadow-lg shadow-primary/20"
                    : "bg-transparent text-muted-foreground border-border hover:border-primary/40 hover:text-foreground"
                }`}
              >
                {cat === "All" ? "All Certifications" : cat}
              </button>
            ))}
          </div>
        </ScrollReveal>

        {/* Certificate Cards Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-6xl mx-auto">
          {filtered.map((cert, i) => (
            <ScrollReveal key={cert.title} delay={i * 70}>
              <div className="glass rounded-xl overflow-hidden group hover:border-primary/20 transition-all duration-300 hover:shadow-xl hover:shadow-primary/5 flex flex-col h-full">
                {/* Preview Image Area */}
                <div
                  className="relative h-44 overflow-hidden cursor-pointer bg-muted/30"
                  onClick={() => setPreviewData({ url: cert.link, image: cert.previewImage })}
                >
                  {cert.previewImage ? (
                    <img
                      src={cert.previewImage}
                      alt={cert.title}
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-muted/40 to-muted/10">
                      <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center">
                        <Award className="text-primary" size={28} />
                      </div>
                      <span className="text-xs text-muted-foreground font-medium">{cert.issuer}</span>
                    </div>
                  )}
                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
                    <span className="text-white text-xs font-medium bg-black/50 px-3 py-1.5 rounded-full backdrop-blur-sm">
                      Click to preview
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5 flex flex-col flex-1">
                  <h3 className="font-bold text-foreground text-base leading-snug mb-1.5">
                    {cert.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-4 flex-1">
                    {cert.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {cert.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[11px] font-medium px-2.5 py-1 rounded-md bg-muted/50 text-muted-foreground border border-border/50"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* View Link */}
                  <a
                    href={cert.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm text-primary font-medium hover:underline active:scale-95 transition-all duration-200 w-fit"
                  >
                    <ExternalLink size={14} />
                    View Certificate
                  </a>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>

      {/* Preview Modal */}
      {previewData && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
          onClick={() => setPreviewData(null)}
        >
          <div
            className="relative w-full max-w-4xl h-[80vh] rounded-2xl overflow-hidden border border-border bg-background shadow-2xl flex items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setPreviewData(null)}
              className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-background/80 border border-border flex items-center justify-center text-foreground hover:bg-destructive hover:text-destructive-foreground transition-all duration-200 active:scale-95"
              aria-label="Close preview"
            >
              <X size={18} />
            </button>
            {previewData.image ? (
              <img
                src={previewData.image}
                alt="Certificate Preview"
                className="max-w-full max-h-full object-contain p-4"
              />
            ) : (
              <iframe
                src={previewData.url}
                className="w-full h-full"
                title="Certificate Preview"
              />
            )}
          </div>
        </div>
      )}
    </section>
  );
};

export default CertificatesSection;

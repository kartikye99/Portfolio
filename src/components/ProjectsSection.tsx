import { useState } from "react";
import { ChevronLeft, ChevronRight, ExternalLink, Github } from "lucide-react";
import { Button } from "@/components/ui/button";
import ScrollReveal from "@/components/ScrollReveal";
import roomifyImg from "@/assets/roomify.jpg";
import chatAppImg from "@/assets/chatapp.jpg";

const projects = [
  {
    title: "Roomify – AI-Powered 3D Room Design",
    description:
      "An AI-powered web application that converts 2D room layouts into structured 3D architectural concepts, automating layout visualization and reducing manual design time. Features drag-and-drop uploads, dynamic state management, and automated AI prompt workflows.",
    tech: ["React.js", "JavaScript", "AI Integration", "Serverless Workers"],
    image: roomifyImg,
    github: "https://github.com/kartikye99/roomify",
    live: "https://roomify-ashen.vercel.app/",
    stats: "100+ layout submissions processed",
  },
  {
    title: "Full-Stack Real-Time Chat Application",
    description:
      "A scalable full-stack real-time chat platform supporting secure user authentication, instant messaging, and dynamic conversation management. Uses WebSocket-based messaging via Socket.io for low-latency communication.",
    tech: ["React", "Node.js", "Express.js", "MongoDB", "Socket.io", "JWT"],
    image: chatAppImg,
    github: "https://github.com/kartikye99/Chatify---A-real-time-chat-web-app",
    live: "https://chatify-a-real-time-chat-web-app-production.up.railway.app/",
    stats: "50+ simulated multi-user interactions",
  },
];

const ProjectsSection = () => {
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent((c) => (c === 0 ? projects.length - 1 : c - 1));
  const next = () => setCurrent((c) => (c === projects.length - 1 ? 0 : c + 1));

  const project = projects[current];

  return (
    <section id="projects" className="section-padding">
      <div className="container">
        <ScrollReveal>
          <p className="font-display text-sm uppercase tracking-widest text-primary mb-2">Projects</p>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-12" style={{ lineHeight: 1.1 }}>
            Things I've built
          </h2>
        </ScrollReveal>

        <ScrollReveal>
          <div className="glass rounded-2xl overflow-hidden">
            <div className="grid lg:grid-cols-2">
              {/* Image */}
              <div className="relative aspect-video lg:aspect-auto overflow-hidden bg-muted">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                />
                <div className="absolute bottom-4 right-4 bg-background/80 backdrop-blur-sm text-xs text-muted-foreground px-3 py-1.5 rounded-full">
                  {current + 1} / {projects.length}
                </div>
              </div>

              {/* Details */}
              <div className="p-8 lg:p-10 flex flex-col justify-between">
                <div>
                  <h3 className="text-xl md:text-2xl font-bold text-foreground mb-3" style={{ lineHeight: 1.2 }}>
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                    {project.description}
                  </p>
                  <p className="text-xs text-primary font-display mb-5">✦ {project.stats}</p>
                  <div className="flex flex-wrap gap-2 mb-8">
                    {project.tech.map((t) => (
                      <span key={t} className="text-xs px-3 py-1 rounded-md bg-primary/10 text-primary">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex gap-3">
                    <Button variant="outline" size="sm" asChild>
                      <a href={project.github} target="_blank" rel="noopener noreferrer">
                        <Github size={16} /> Code
                      </a>
                    </Button>
                    <Button size="sm" asChild>
                      <a href={project.live} target="_blank" rel="noopener noreferrer">
                        <ExternalLink size={16} /> Live Demo
                      </a>
                    </Button>
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={prev}
                      className="w-9 h-9 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-primary/30 transition-all duration-200 active:scale-95"
                      aria-label="Previous project"
                    >
                      <ChevronLeft size={18} />
                    </button>
                    <button
                      onClick={next}
                      className="w-9 h-9 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-primary/30 transition-all duration-200 active:scale-95"
                      aria-label="Next project"
                    >
                      <ChevronRight size={18} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default ProjectsSection;

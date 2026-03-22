import { ArrowDown, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import useTypingAnimation from "@/hooks/useTypingAnimation";
import profileImg from "@/assets/profile.jpg";

const HeroSection = () => {
  const typedText = useTypingAnimation([
    "Full Stack Developer",
    "Problem Solver",
    "CSE Student at LPU",
    "DSA Enthusiast",
  ]);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Gradient orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-secondary/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="container relative z-10 text-center">
        {/* Profile picture */}
        <div className="mb-8 animate-fade-up flex justify-center">
          <div className="relative group">
            <div className="absolute -inset-1 rounded-full bg-gradient-to-br from-primary via-secondary to-primary opacity-60 blur-sm group-hover:opacity-100 transition-opacity duration-500" />
            <img
              src={profileImg}
              alt="Kartikye Saini"
              className="relative w-32 h-32 md:w-40 md:h-40 rounded-full object-cover border-2 border-background"
            />
          </div>
        </div>

        <p className="font-display text-sm tracking-widest uppercase text-primary mb-4 animate-fade-up" style={{ animationDelay: "100ms" }}>
          Hello, I'm
        </p>
        <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold text-foreground mb-4 animate-fade-up" style={{ animationDelay: "200ms", lineHeight: "1.05" }}>
          Kartikye Saini
        </h1>
        <div className="h-10 mb-6">
          <span className="font-display text-xl md:text-2xl text-muted-foreground typing-cursor">
            {typedText}
          </span>
        </div>
        <p className="text-muted-foreground max-w-xl mx-auto mb-10 animate-fade-up" style={{ animationDelay: "300ms" }}>
          Building scalable web applications and solving real-world problems through clean code and innovative thinking.
        </p>
        <div className="flex items-center justify-center gap-4 animate-fade-up" style={{ animationDelay: "400ms" }}>
          <Button variant="hero" size="lg" asChild>
            <a href="#projects">
              View Projects <ArrowDown size={18} />
            </a>
          </Button>
          <Button variant="heroOutline" size="lg" asChild>
            <a href="/resume.pdf" download>
              Download Resume <Download size={18} />
            </a>
          </Button>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-float">
        <div className="w-6 h-10 rounded-full border-2 border-muted-foreground/30 flex justify-center pt-2">
          <div className="w-1 h-2.5 rounded-full bg-muted-foreground/50 animate-bounce" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;

import ScrollReveal from "@/components/ScrollReveal";
import { Mail, MapPin, Phone, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import profileImg from "@/assets/profile.jpg";

const AboutSection = () => {
  return (
    <section id="about" className="section-padding">
      <div className="container">
        {/* Header */}
        <ScrollReveal>
          <div className="text-center mb-16">
            <p className="font-display text-sm uppercase tracking-widest text-primary mb-3">// About Me</p>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-4" style={{ lineHeight: 1.05 }}>
              Who I Am
            </h2>
            <p className="text-muted-foreground max-w-lg mx-auto">
              A full-stack developer driven by curiosity, precision, and the craft of building great software.
            </p>
            <div className="w-16 h-1 bg-primary mx-auto mt-6 rounded-full" />
          </div>
        </ScrollReveal>

        <div className="grid lg:grid-cols-5 gap-10 lg:gap-14 items-start">
          {/* Left — Photo + Contact card */}
          <ScrollReveal direction="left" className="lg:col-span-2">
            <div className="glass rounded-2xl overflow-hidden">
              {/* Photo */}
              <div className="p-6 pb-0 flex justify-center">
                <div className="relative w-full aspect-[4/5] max-w-sm rounded-xl overflow-hidden">
                  <img
                    src={profileImg}
                    alt="Kartikye Saini"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              {/* Contact info */}
              <div className="p-6 space-y-3">
                <a href="mailto:kartikyesaini@gmail.com" className="flex items-center gap-3 text-sm text-muted-foreground hover:text-foreground transition-colors">
                  <Mail size={16} className="text-primary shrink-0" />
                  kartikyesaini@gmail.com
                </a>
                <div className="flex items-center gap-3 text-sm text-muted-foreground">
                  <Phone size={16} className="text-primary shrink-0" />
                  +91 7906913880
                </div>
                <div className="flex items-center gap-3 text-sm text-muted-foreground">
                  <MapPin size={16} className="text-primary shrink-0" />
                  Punjab, India
                </div>

                <div className="flex items-center gap-3 pt-2">
                  <a href="https://github.com/kartikye99" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground transition-colors">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>
                  </a>
                  <a href="https://www.linkedin.com/in/kartikye-saini" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground transition-colors">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                  </a>
                </div>

                <Button variant="outline" className="w-full mt-3" asChild>
                  <a href="/resume.pdf" download>
                    <Download size={16} /> Download Resume
                  </a>
                </Button>
              </div>
            </div>
          </ScrollReveal>

          {/* Right — The Story */}
          <ScrollReveal direction="right" className="lg:col-span-3">
            <div className="space-y-6">
              <h3 className="font-display text-2xl md:text-3xl font-bold text-foreground">The Story</h3>

              <p className="text-muted-foreground leading-relaxed">
                I am a Computer Science undergraduate at{" "}
                <span className="text-primary font-medium">Lovely Professional University</span>, with a strong focus on building production-grade full-stack web applications using modern technologies such as Node.js, React, and scalable database systems.
              </p>

              <p className="text-muted-foreground leading-relaxed">
                I have developed real-world applications, including a{" "}
                <span className="text-primary font-medium">full-stack real-time chat platform</span>{" "}
                featuring secure authentication, low-latency communication, and scalable backend architecture. My work involves designing robust RESTful APIs, implementing real-time systems, and ensuring efficient data handling.
              </p>

              <p className="text-muted-foreground leading-relaxed">
                Additionally, I have worked on{" "}
                <span className="text-primary font-medium">AI-integrated applications</span>, leveraging modern tools and services to automate workflows and enhance user experience. These projects have strengthened my understanding of backend architecture, asynchronous processing, and production-level system design.
              </p>

              <p className="text-muted-foreground leading-relaxed">
                Beyond development, I actively practice problem-solving and have solved{" "}
                <span className="text-primary font-medium">200+ Data Structures and Algorithms</span>{" "}
                problems on platforms like LeetCode. I have also earned{" "}
                <span className="text-primary font-medium">5-star ratings in C++ and SQL</span>{" "}
                on HackerRank, demonstrating strong analytical and programming skills.
              </p>

              <p className="text-muted-foreground leading-relaxed">
                I continuously strive to build efficient, scalable, and impactful software solutions.
              </p>

              {/* GitHub stats */}
              <div className="pt-4">
                <h4 className="font-display text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="text-primary"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>
                  GitHub
                </h4>
                <div className="grid grid-cols-3 gap-3">
                  <a
                    href="https://github.com/kartikye99?tab=repositories"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glass glass-hover rounded-xl p-4 text-center transition-all duration-300 group"
                  >
                    <p className="text-xl font-bold text-primary font-display group-hover:scale-110 transition-transform duration-200">8+</p>
                    <p className="text-xs text-muted-foreground mt-1">Repositories</p>
                  </a>
                  <div className="glass rounded-xl p-4 text-center">
                    <p className="text-xl font-bold text-primary font-display">200+</p>
                    <p className="text-xs text-muted-foreground mt-1">DSA Solved</p>
                  </div>
                  <a
                    href="https://github.com/kartikye99"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glass glass-hover rounded-xl p-4 text-center transition-all duration-300 group"
                  >
                    <p className="text-sm font-bold text-primary font-display group-hover:scale-110 transition-transform duration-200">View</p>
                    <p className="text-xs text-muted-foreground mt-1">@kartikye99</p>
                  </a>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;

import { useState } from "react";
import { Mail, Send, Sparkles, CheckCircle, Loader2, MapPin, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import ScrollReveal from "@/components/ScrollReveal";
import { toast } from "@/hooks/use-toast";

const ContactSection = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);

    try {
      const response = await fetch("https://formsubmit.co/ajax/kartikyesaini@gmail.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          message: form.message,
          _subject: `Portfolio Contact: ${form.name}`,
          _template: "table",
        }),
      });

      if (response.ok) {
        setSent(true);
        setForm({ name: "", email: "", message: "" });
        toast({
          title: "Message sent! 🎉",
          description: "Thanks for reaching out! I'll get back to you soon.",
        });
        setTimeout(() => setSent(false), 4000);
      } else {
        throw new Error("Failed to send");
      }
    } catch {
      toast({
        title: "Oops! Something went wrong",
        description: "Please try again or email me directly.",
        variant: "destructive",
      });
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact" className="section-padding relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-10 w-64 h-64 bg-primary/5 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-80 h-80 bg-primary/3 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1s" }} />
      </div>

      <div className="container relative z-10">
        <ScrollReveal>
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-1.5 mb-4">
              <Sparkles size={14} className="text-primary" />
              <span className="font-display text-xs uppercase tracking-widest text-primary">Get in Touch</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4" style={{ lineHeight: 1.1 }}>
              Let's build something
              <span className="text-primary block mt-1">amazing together</span>
            </h2>
            <p className="text-muted-foreground max-w-md mx-auto">
              Have a project idea, want to collaborate, or just say hi? I'd love to hear from you.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid lg:grid-cols-5 gap-12 max-w-5xl mx-auto">
          {/* Form - takes 3 cols */}
          <ScrollReveal direction="left" className="lg:col-span-3">
            <div className="glass rounded-2xl p-8 relative group">
              {/* Glow effect on hover */}
              <div className="absolute -inset-0.5 bg-gradient-to-r from-primary/20 to-primary/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-sm -z-10" />

              {sent ? (
                <div className="flex flex-col items-center justify-center py-16 gap-4 animate-in fade-in zoom-in duration-500">
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                    <CheckCircle className="text-primary" size={32} />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground">Message Sent!</h3>
                  <p className="text-muted-foreground text-sm text-center">
                    Thanks for reaching out! I'll get back to you as soon as possible.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div className="relative">
                      <label className={`absolute left-4 transition-all duration-200 pointer-events-none ${focusedField === "name" || form.name ? "top-2 text-[10px] text-primary font-medium" : "top-3.5 text-sm text-muted-foreground"}`}>
                        Your name
                      </label>
                      <input
                        type="text"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        onFocus={() => setFocusedField("name")}
                        onBlur={() => setFocusedField(null)}
                        className="w-full bg-background/50 border border-border rounded-xl px-4 pt-6 pb-2 text-sm text-foreground outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/50 transition-all duration-200"
                        required
                      />
                    </div>
                    <div className="relative">
                      <label className={`absolute left-4 transition-all duration-200 pointer-events-none ${focusedField === "email" || form.email ? "top-2 text-[10px] text-primary font-medium" : "top-3.5 text-sm text-muted-foreground"}`}>
                        Your email
                      </label>
                      <input
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        onFocus={() => setFocusedField("email")}
                        onBlur={() => setFocusedField(null)}
                        className="w-full bg-background/50 border border-border rounded-xl px-4 pt-6 pb-2 text-sm text-foreground outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/50 transition-all duration-200"
                        required
                      />
                    </div>
                  </div>
                  <div className="relative">
                    <label className={`absolute left-4 transition-all duration-200 pointer-events-none ${focusedField === "message" || form.message ? "top-2 text-[10px] text-primary font-medium" : "top-3.5 text-sm text-muted-foreground"}`}>
                      Your message
                    </label>
                    <textarea
                      rows={5}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      onFocus={() => setFocusedField("message")}
                      onBlur={() => setFocusedField(null)}
                      className="w-full bg-background/50 border border-border rounded-xl px-4 pt-6 pb-2 text-sm text-foreground outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/50 transition-all duration-200 resize-none"
                      required
                    />
                  </div>
                  <Button
                    type="submit"
                    size="lg"
                    disabled={sending}
                    className="w-full sm:w-auto group/btn"
                  >
                    {sending ? (
                      <>
                        <Loader2 size={16} className="animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        Send Message
                        <Send size={16} className="group-hover/btn:translate-x-1 group-hover/btn:-translate-y-0.5 transition-transform duration-200" />
                      </>
                    )}
                  </Button>
                </form>
              )}
            </div>
          </ScrollReveal>

          {/* Contact info - takes 2 cols */}
          <ScrollReveal direction="right" className="lg:col-span-2">
            <div className="space-y-4 h-full flex flex-col justify-center">
              <a
                href="mailto:kartikyesaini@gmail.com"
                className="glass rounded-xl p-5 flex items-center gap-4 transition-all duration-300 group block hover:scale-[1.02] active:scale-[0.98]"
              >
                <div className="w-11 h-11 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors">
                  <Mail className="text-primary" size={20} />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-muted-foreground mb-0.5">Email</p>
                  <p className="text-sm text-foreground truncate">kartikyesaini@gmail.com</p>
                </div>
              </a>

              <a
                href="https://www.linkedin.com/in/kartikye-saini"
                target="_blank"
                rel="noopener noreferrer"
                className="glass rounded-xl p-5 flex items-center gap-4 transition-all duration-300 group block hover:scale-[1.02] active:scale-[0.98]"
              >
                <div className="w-11 h-11 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors">
                  <svg className="text-primary" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                  </svg>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-0.5">LinkedIn</p>
                  <p className="text-sm text-foreground">kartikye-saini</p>
                </div>
              </a>

              <a
                href="https://github.com/kartikye99"
                target="_blank"
                rel="noopener noreferrer"
                className="glass rounded-xl p-5 flex items-center gap-4 transition-all duration-300 group block hover:scale-[1.02] active:scale-[0.98]"
              >
                <div className="w-11 h-11 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors">
                  <svg className="text-primary" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
                  </svg>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-0.5">GitHub</p>
                  <p className="text-sm text-foreground">kartikye99</p>
                </div>
              </a>

              <a
                href="https://leetcode.com/u/kartikye_99/"
                target="_blank"
                rel="noopener noreferrer"
                className="glass rounded-xl p-5 flex items-center gap-4 transition-all duration-300 group block hover:scale-[1.02] active:scale-[0.98]"
              >
                <div className="w-11 h-11 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors">
                  <svg className="text-primary" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l.842.695a1.38 1.38 0 0 0 1.913-.153 1.381 1.381 0 0 0-.153-1.912l-.842-.697c-2.166-1.755-5.25-1.467-7.104.49l-2.425 2.597a5.263 5.263 0 0 0-.089.095l-.003.003a5.404 5.404 0 0 0-.974 1.84 5.327 5.327 0 0 0-.163.63c-.084.434-.115.891-.089 1.37a5.27 5.27 0 0 0 .158.946 5.273 5.273 0 0 0 .442 1.09l-4.306-4.226a2.88 2.88 0 0 1-.614-.885 2.73 2.73 0 0 1-.163-.487 2.65 2.65 0 0 1-.03-1.138 2.552 2.552 0 0 1 .584-1.015l3.854-4.126 5.406-5.788A1.38 1.38 0 0 0 13.483 0zm4.003 5.204a1.38 1.38 0 0 0-.96.442l-3.854 4.126-1.476 1.58a1.38 1.38 0 1 0 2.016 1.882l1.476-1.58 3.854-4.126a1.38 1.38 0 0 0-.003-1.952 1.374 1.374 0 0 0-1.053-.372z"/>
                  </svg>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-0.5">LeetCode</p>
                  <p className="text-sm text-foreground">kartikye_99</p>
                </div>
              </a>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;

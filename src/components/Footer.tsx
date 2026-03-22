const Footer = () => {
  return (
    <footer className="border-t border-border py-8">
      <div className="container flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} Kartikye Saini. Built with React & Tailwind.
        </p>
        <div className="flex items-center gap-6">
          <a href="https://github.com/kartikye99" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground transition-colors text-sm">
            GitHub
          </a>
          <a href="https://www.linkedin.com/in/kartikye-saini" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground transition-colors text-sm">
            LinkedIn
          </a>
          <a href="mailto:kartikyesaini@gmail.com" className="text-muted-foreground hover:text-foreground transition-colors text-sm">
            Email
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

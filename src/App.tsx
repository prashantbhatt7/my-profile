import { motion, useScroll, useSpring, useTransform, AnimatePresence } from "motion/react";
import { 
  Github, 
  Linkedin, 
  Twitter, 
  Instagram, 
  Mail, 
  ExternalLink, 
  Code2, 
  Cpu, 
  Globe, 
  Rss,
  ChevronRight,
  Send,
  Briefcase,
  Terminal,
  Zap,
  Layers,
  Star,
  Coffee,
  Heart,
  Sun,
  Moon,
  Droplets,
  Palette
} from "lucide-react";
import React, { useState, useRef, useEffect, useMemo } from "react";

// --- Components ---

const BlobBackground = () => {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      <div className="blob w-[500px] h-[500px] bg-[var(--blob-1)] -top-[100px] -left-[100px]" style={{ animationDelay: "0s" }} />
      <div className="blob w-[400px] h-[400px] bg-[var(--blob-2)] -bottom-[100px] right-[100px]" style={{ animationDelay: "-3s" }} />
      <div className="blob w-[300px] h-[300px] bg-[var(--blob-3)] top-1/2 -right-[50px]" style={{ animationDelay: "-5s" }} />
      <div className="blob w-[250px] h-[250px] bg-[var(--blob-4)] bottom-[100px] left-[200px]" style={{ animationDelay: "-2s" }} />
    </div>
  );
};

const TiltCard = ({ children, className = "" }: { children: React.ReactNode, className?: string, key?: any }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [rotate, setRotate] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = (y - centerY) / 20;
    const rotateY = (centerX - x) / 20;
    setRotate({ x: rotateX, y: rotateY });
  };

  const handleMouseLeave = () => {
    setRotate({ x: 0, y: 0 });
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ rotateX: rotate.x, rotateY: rotate.y }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
      className={`glass-card p-8 relative overflow-hidden group ${className}`}
      style={{ transformStyle: "preserve-3d" }}
    >
      <div style={{ transform: "translateZ(20px)" }}>
        {children}
      </div>
    </motion.div>
  );
};

const CountUp = ({ value, duration = 2 }: { value: number, duration?: number }) => {
  const [count, setCount] = useState(0);
  const nodeRef = useRef(null);
  const isInView = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          isInView.current = true;
          startCount();
        }
      },
      { threshold: 0.1 }
    );

    if (nodeRef.current) observer.observe(nodeRef.current);
    return () => observer.disconnect();
  }, [value]);

  const startCount = () => {
    let start = 0;
    const end = value;
    const totalFrames = duration * 60;
    let frame = 0;

    const counter = setInterval(() => {
      frame++;
      const progress = frame / totalFrames;
      const currentCount = Math.round(end * progress);
      setCount(currentCount);

      if (frame === totalFrames) {
        clearInterval(counter);
      }
    }, 1000 / 60);
  };

  return <span ref={nodeRef}>{count}</span>;
};

// --- Main App ---

export default function App() {
  const [activeSection, setActiveSection] = useState("home");
  const [theme, setTheme] = useState("light");
  const [showThemeToggle, setShowThemeToggle] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

  useEffect(() => {
    const savedTheme = localStorage.getItem("portfolio-theme") || "light";
    setTheme(savedTheme);
    document.documentElement.className = savedTheme === "light" ? "" : `theme-${savedTheme}`;
  }, []);

  const handleThemeChange = (newTheme: string) => {
    setTheme(newTheme);
    localStorage.setItem("portfolio-theme", newTheme);
    document.documentElement.className = newTheme === "light" ? "" : `theme-${newTheme}`;
  };

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["home", "about", "projects", "skills", "experience", "contact"];
      const current = sections.find(section => {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const navItems = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "projects", label: "Projects" },
    { id: "skills", label: "Skills" },
    { id: "experience", label: "Experience" },
    { id: "contact", label: "Contact" },
  ];

  return (
    <div className="min-h-screen selection:bg-purple-500/20 mobile-frame">
      <div className="noise" />
      <BlobBackground />
      
      {/* Scroll Progress */}
      <motion.div className="scroll-progress" style={{ scaleX }} />

      {/* Navigation */}
      <nav className="nav-glass">
        {navItems.map(item => (
          <a 
            key={item.id}
            href={`#${item.id}`}
            className={`nav-link ${activeSection === item.id ? "active" : ""}`}
          >
            {item.label}
          </a>
        ))}
      </nav>

      {/* Theme Toggle */}
      <div className="fixed bottom-8 right-8 z-[100] flex flex-col items-end gap-3">
        <AnimatePresence>
          {showThemeToggle && (
            <motion.div 
              className="flex flex-col gap-3 p-2 rounded-3xl bg-[var(--glass-bg)] border border-[var(--glass-border)] backdrop-blur-xl shadow-2xl mb-2"
              initial={{ opacity: 0, scale: 0.8, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, y: 20 }}
            >
              {[
                { id: "light", icon: Sun },
                { id: "dark", icon: Moon },
                { id: "sepia", icon: Coffee },
                { id: "ocean", icon: Droplets },
                { id: "midnight", icon: Zap },
                { id: "sunset", icon: Palette },
              ].map((t) => (
                <button
                  key={t.id}
                  onClick={() => handleThemeChange(t.id)}
                  className={`p-3 rounded-full transition-all duration-300 relative group ${
                    theme === t.id 
                      ? "bg-[var(--accent-color)] text-white shadow-lg scale-110" 
                      : "hover:bg-white/20 text-[var(--text-muted)]"
                  }`}
                  title={`${t.id.charAt(0).toUpperCase() + t.id.slice(1)} Theme`}
                >
                  <t.icon size={20} />
                  <span className="absolute right-full mr-4 px-2 py-1 rounded bg-black/80 text-white text-[10px] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">
                    {t.id.charAt(0).toUpperCase() + t.id.slice(1)}
                  </span>
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
        
        <button
          onClick={() => setShowThemeToggle(!showThemeToggle)}
          className="p-4 rounded-full bg-[var(--accent-color)] text-white shadow-xl hover:scale-110 transition-transform active:scale-95"
        >
          <Palette size={24} />
        </button>
      </div>

      <main className="relative z-10 max-w-[980px] mx-auto px-6">
        
        {/* Hero Section */}
        <section id="home" className="min-h-screen flex flex-col items-center justify-center pt-20 pb-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex flex-col items-center text-center"
          >
            <div className="badge-glass mb-8">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              Available for new projects
            </div>

            <div className="avatar-glass mb-10">
              <img 
                src="/profile.jpg" 
                onError={(e) => {
                  (e.target as HTMLImageElement).src = "https://picsum.photos/seed/prashant/400/400";
                }}
                alt="Prashant Bhatt" 
                className="avatar-inner"
                referrerPolicy="no-referrer"
              />
              <div className="status-dot-pulse" />
            </div>

            <h1 className="text-5xl md:text-8xl font-display font-black tracking-tighter mb-6 bg-gradient-to-b from-[var(--text-main)] to-[var(--text-main)]/60 bg-clip-text text-transparent">
              Prashant Bhatt
            </h1>
            
            <p className="text-base md:text-xl text-[var(--text-main)]/60 max-w-2xl font-medium leading-relaxed mb-12 px-4">
              Building AI-powered tools & automations. <br className="hidden md:block" />
              Digital Explorer from Blockchain to Agentic AI.
            </p>

            <div className="flex flex-wrap justify-center gap-4">
              {[
                { icon: Github, label: "GitHub", href: "https://github.com/iprashantbhatt", color: "#24292e" },
                { icon: Twitter, label: "X", href: "https://x.com/iamprashantb", color: "#000000" },
                { icon: Rss, label: "Blog", href: "https://prashant-bhatt.blogspot.com/", color: "#f57d00" },
                { icon: Linkedin, label: "LinkedIn", href: "https://www.linkedin.com/in/prashantbhatt1/", color: "#0077B5" },
                { icon: Mail, label: "Email", href: "mailto:info@prashantbhatt.net", color: "#EA4335" },
                { icon: Instagram, label: "Instagram", href: "https://www.instagram.com/iprashantbhatt/", color: "#E4405F" },
              ].map((link, i) => (
                <motion.a 
                  key={i}
                  href={link.href} 
                  target={link.href.startsWith("http") ? "_blank" : undefined}
                  className="social-btn-glass flex items-center gap-3 px-6 py-3 group"
                  whileHover={{ 
                    scale: 1.05,
                    backgroundColor: "rgba(255, 255, 255, 0.8)",
                  }}
                  whileTap={{ scale: 0.95 }}
                >
                  <link.icon 
                    size={20} 
                    className="transition-colors duration-300"
                    style={{ color: link.color }} 
                  />
                  <span 
                    className="text-xs font-bold uppercase tracking-widest transition-colors duration-300"
                    style={{ color: link.color }}
                  >
                    {link.label}
                  </span>
                </motion.a>
              ))}
            </div>
          </motion.div>
        </section>

        {/* Stats Section */}
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-32 px-2 mt-10">
          {[
            { label: "Years Exp", value: 5, suffix: "+" },
            { label: "Projects", value: 20, suffix: "+" },
            { label: "Stars", value: 100, suffix: "+" },
            { label: "Coffee", value: 500, suffix: "+" },
          ].map((stat, i) => (
            <TiltCard key={i} className="text-center py-8 md:py-10">
              <div className="text-2xl md:text-3xl font-display font-black mb-1 text-[var(--text-main)]">
                <CountUp value={stat.value} />{stat.suffix}
              </div>
              <div className="text-[9px] md:text-[10px] uppercase tracking-[0.2em] text-[var(--text-main)]/40 font-bold">{stat.label}</div>
            </TiltCard>
          ))}
        </section>

        {/* About Section */}
        <section id="about" className="py-32">
          <div className="text-[11px] font-bold text-[var(--accent-color)] uppercase tracking-widest mb-12">01 / About</div>
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="space-y-6 text-[var(--text-main)]/60 leading-relaxed text-lg font-medium">
              <p>
                I operate at the intersection of Finance × AI × Automation — continuously building, experimenting, and evolving. My journey began early, writing blogs in 2008 when the internet was still simple and raw.
              </p>
              <p>
                Today, I am a Banker by profession, actively working with AI systems and agentic workflows to redefine the future of finance. As a "vibe coder," I focus on rapid experimentation and shipping ideas using modern tools.
              </p>
              <div className="pt-6">
                <a href="#contact" className="cta-btn-glass">Get in touch</a>
              </div>
            </div>
            <div className="relative">
              <TiltCard className="aspect-square p-0">
                <img 
                  src="https://picsum.photos/seed/tech/800/800" 
                  alt="Tech" 
                  className="w-full h-full object-cover opacity-80 grayscale hover:grayscale-0 transition-all duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-main)]/80 to-transparent" />
                <div className="absolute bottom-8 left-8">
                  <div className="text-xs font-bold text-[var(--text-main)]/40 uppercase tracking-widest mb-2">Current Focus</div>
                  <div className="text-2xl font-display font-black text-[var(--text-main)]">Agentic AI & LLMs</div>
                </div>
              </TiltCard>
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="py-32">
          <div className="text-[11px] font-bold text-[var(--accent-color)] uppercase tracking-widest mb-12">02 / Skills</div>
          <div className="grid md:grid-cols-2 gap-x-20 gap-y-10">
            {[
              { name: "React / Next.js", level: 95 },
              { name: "TypeScript", level: 90 },
              { name: "Node.js", level: 85 },
              { name: "Python / AI", level: 88 },
              { name: "Tailwind CSS", level: 92 },
              { name: "Framer Motion", level: 85 },
            ].map((skill, i) => (
              <div key={i} className="space-y-3">
                <div className="flex justify-between text-sm font-bold tracking-wide text-[var(--text-main)]">
                  <span>{skill.name}</span>
                  <span className="text-[var(--text-main)]/40">{skill.level}%</span>
                </div>
                <div className="skill-bar-bg">
                  <motion.div 
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    className="skill-fill"
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Experience Section */}
        <section id="experience" className="py-32">
          <div className="text-[11px] font-bold text-[var(--accent-color)] uppercase tracking-widest mb-12">03 / Experience</div>
          <div className="space-y-0">
            {[
              { company: "Finance × AI × Automation", role: "Banker & AI Explorer", period: "Today", desc: "Actively working with AI systems, agentic workflows, and automation, exploring how intelligent systems can redefine the future of finance." },
              { company: "Independent Builder", role: "Vibe Coder", period: "Evolution", desc: "Focusing on rapid experimentation, building, and shipping ideas using modern tools instead of traditional development paths." },
              { company: "Decentralized Systems", role: "Blockchain Researcher", period: "2016 – 2017", desc: "Exploring blockchain technology and smart contracts, diving into decentralized systems during their early days. This curiosity evolved into a builder mindset." },
              { company: "Google Blogspot", role: "Early Blogger", period: "2008 – 2009", desc: "Writing blogs when the internet was simple and raw, building curiosity and the habit of exploring ideas independently." },
            ].map((exp, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="timeline-item"
              >
                <div className="timeline-dot" />
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-2">
                  <h3 className="text-xl font-display font-black text-[var(--text-main)]">{exp.role}</h3>
                  <span className="text-xs font-bold text-[var(--text-main)]/30 uppercase tracking-widest">{exp.period}</span>
                </div>
                <div className="text-[var(--accent-color)] font-bold text-sm mb-4">{exp.company}</div>
                <p className="text-[var(--text-main)]/50 leading-relaxed font-medium">{exp.desc}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="py-32">
          <div className="text-[11px] font-bold text-[var(--accent-color)] uppercase tracking-widest mb-12">04 / Projects</div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { 
                title: "OmniView", 
                tags: ["Next.js", "AI", "Dashboard"], 
                desc: "Advanced data visualization and monitoring platform for intelligent insights.",
                link: "https://omniview.prashantbhatt.net/",
                icon: Globe,
                accent: "var(--color-teal)",
                bg: "url('https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&q=80&w=800&opacity=0.1')"
              },
              { 
                title: "AI Agent Orchestrator", 
                tags: ["React", "Python", "LLM"], 
                desc: "Multi-agent system for complex task automation.",
                link: "https://github.com/iprashantbhatt",
                icon: Cpu,
                accent: "var(--accent-color)",
                bg: "radial-gradient(circle at top right, var(--accent-color)05, transparent 70%)"
              },
              { 
                title: "Liquid Glass UI Kit", 
                tags: ["TypeScript", "Tailwind"], 
                desc: "Premium component library for modern web apps.",
                link: "https://github.com/iprashantbhatt",
                icon: Palette,
                accent: "var(--color-pink)",
                bg: "linear-gradient(135deg, var(--color-pink)05, transparent 50%)"
              },
              { 
                title: "Blockchain Explorer", 
                tags: ["Next.js", "Web3"], 
                desc: "Real-time visualization of on-chain transactions.",
                link: "https://github.com/iprashantbhatt",
                icon: Layers,
                accent: "var(--color-purple)",
                bg: "repeating-linear-gradient(45deg, var(--color-purple)03, transparent 10px, transparent 20px)"
              },
            ].map((project, i) => (
              <TiltCard key={i} className="flex flex-col h-full relative overflow-hidden group">
                {/* Unique Backgrounds */}
                {project.title === "OmniView" ? (
                  <div 
                    className="absolute inset-0 opacity-[0.07] grayscale pointer-events-none transition-transform duration-700 group-hover:scale-110"
                    style={{ 
                      backgroundImage: project.bg,
                      backgroundSize: 'cover',
                      backgroundPosition: 'center'
                    }}
                  />
                ) : (
                  <div 
                    className="absolute inset-0 opacity-40 pointer-events-none"
                    style={{ background: project.bg }}
                  />
                )}

                <div className="relative z-10 flex flex-col h-full">
                  <div className="flex justify-between items-start mb-6">
                    <div 
                      className="p-3 rounded-2xl bg-[var(--glass-bg)] border border-[var(--glass-border)] shadow-sm"
                      style={{ color: project.accent }}
                    >
                      <project.icon size={24} />
                    </div>
                    <a href={project.link} target="_blank" rel="noopener noreferrer">
                      <ExternalLink size={20} className="text-[var(--text-main)]/20 hover:text-[var(--text-main)] transition-colors cursor-pointer" />
                    </a>
                  </div>
                  <h3 className="text-2xl font-display font-black text-[var(--text-main)] mb-3">{project.title}</h3>
                  <p className="text-[var(--text-main)]/50 text-sm mb-8 flex-grow leading-relaxed font-medium">{project.desc}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map(tag => (
                      <span key={tag} className="px-3 py-1 rounded-full bg-[var(--glass-bg)] border border-[var(--glass-border)] text-[10px] font-bold uppercase tracking-widest text-[var(--text-main)]/40">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </TiltCard>
            ))}
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-32">
          <div className="glass-panel p-10 md:p-16 text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-[var(--accent-color)]/10 blur-[100px] -mr-32 -mt-32" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-[var(--color-teal)]/10 blur-[100px] -ml-32 -mb-32" />
            
            <div className="relative z-10">
              <h2 className="text-4xl md:text-6xl font-display font-black tracking-tighter mb-6 text-[var(--text-main)]">
                Let's build the future together.
              </h2>
              <p className="text-[var(--text-main)]/50 text-lg mb-12 max-w-xl mx-auto font-medium">
                I'm currently open to new opportunities and collaborations. Whether you have a question or just want to say hi, my inbox is always open.
              </p>
              
              <div className="flex flex-col md:flex-row items-center justify-center gap-6">
                <a href="mailto:info@prashantbhatt.net" className="cta-btn-glass flex items-center gap-2">
                  <Mail size={18} /> Say Hello
                </a>
                <div className="flex gap-4">
                  <a href="https://github.com/iprashantbhatt" target="_blank" className="social-btn-glass"><Github size={20} /></a>
                  <a href="https://www.linkedin.com/in/prashantbhatt1/" target="_blank" className="social-btn-glass"><Linkedin size={20} /></a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-20 border-t border-[var(--glass-border)] text-center">
          <div className="flex justify-center gap-8 mb-10">
            <a href="#home" className="text-xs font-bold text-[var(--text-main)]/30 hover:text-[var(--text-main)] transition-colors uppercase tracking-widest">Home</a>
            <a href="#projects" className="text-xs font-bold text-[var(--text-main)]/30 hover:text-[var(--text-main)] transition-colors uppercase tracking-widest">Projects</a>
            <a href="#blog" className="text-xs font-bold text-[var(--text-main)]/30 hover:text-[var(--text-main)] transition-colors uppercase tracking-widest">Blog</a>
          </div>
          <p className="text-[10px] text-[var(--text-main)]/20 uppercase tracking-[0.3em] font-bold mb-4">
            &copy; 2026 Prashant Bhatt &bull; All Rights Reserved
          </p>
          <div className="flex items-center justify-center gap-2 text-[10px] text-[var(--text-main)]/10 uppercase tracking-widest font-bold">
            Built with <Heart size={10} className="text-[var(--color-pink)]/50" /> using React & Tailwind
          </div>
        </footer>

      </main>
    </div>
  );
}



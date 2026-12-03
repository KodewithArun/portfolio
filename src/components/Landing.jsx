import { useEffect, useRef, useState } from "react";
import {
  FiActivity,
  FiArrowUpRight,
  FiAward,
  FiBarChart2,
  FiClock,
  FiCpu,
  FiDatabase,
  FiDownload,
  FiGitBranch,
  FiLayers,
  FiMenu,
  FiX,
  FiZap,
} from "react-icons/fi";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import {
  SiBootstrap,
  SiCelery,
  SiDjango,
  SiDocker,
  SiElasticsearch,
  SiFastapi,
  SiGit,
  SiGithub,
  SiGithubactions,
  SiHtml5,
  SiJavascript,
  SiLangchain,
  SiMysql,
  SiNumpy,
  SiPandas,
  SiPostgresql,
  SiPytorch,
  SiReact,
  SiRedis,
  SiScikitlearn,
  SiSqlite,
  SiTailwindcss,
  SiTensorflow,
} from "react-icons/si";
import profileImg from "../assets/images/profile.jpg";
import {
  gsap,
  useGSAP,
  ScrollTrigger,
  SplitText,
  scrollToSection,
  handleSpotlightMove,
} from "../lib/gsap";

const navItems = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "services", label: "Services" },
  { id: "experiences", label: "Experiences" },
  { id: "projects", label: "Projects" },
  { id: "blog", label: "Blog" },
  { id: "contact", label: "Contact" },
];

const engineeringPillars = [
  {
    num: "01",
    title: "Backend & API Architecture",
    detail:
      "Designing secure, versioned REST APIs with Django, DRF, Django Ninja, and FastAPI—paired with relational PostgreSQL & MySQL schema design, JWT/OAuth authentication, Redis caching, Celery async task queues, and Dockerized CI/CD pipelines built for production scale.",
  },
  {
    num: "02",
    title: "AI, RAG & Multi-Agent Systems",
    detail:
      "Engineering stateful multi-agent workflows with LangGraph, Google ADK, CrewAI, and LangChain—featuring MCP tool integrations, grounded RAG pipelines across pgvector, Qdrant, and Elasticsearch, plus full tracing, observability, and monitoring via LangSmith.",
  },
  {
    num: "03",
    title: "Data Science & Machine Learning",
    detail:
      "Building end-to-end data cleaning, exploratory analysis, and predictive modeling pipelines using NumPy, Pandas, Matplotlib, Seaborn, Scikit-learn, TensorFlow, and PyTorch—from feature engineering and cross-validation to API-served inference.",
  },
];

// Ordered tech stack list (no categories) with icons + names
const marqueeStack = [
  { name: "HTML", icon: SiHtml5 },
  { name: "JavaScript", icon: SiJavascript },
  { name: "Tailwind CSS", icon: SiTailwindcss },
  { name: "Bootstrap", icon: SiBootstrap },
  { name: "React JS", icon: SiReact },
  { name: "FastAPI", icon: SiFastapi },
  { name: "Django", icon: SiDjango },
  { name: "Django REST Framework", icon: SiDjango },
  { name: "Django Ninja", icon: FiZap },
  { name: "MySQL", icon: SiMysql },
  { name: "SQLite", icon: SiSqlite },
  { name: "PostgreSQL", icon: SiPostgresql },
  { name: "Elasticsearch", icon: SiElasticsearch },
  { name: "Qdrant", icon: FiDatabase },
  { name: "pgvector", icon: SiPostgresql },
  { name: "LangChain", icon: SiLangchain },
  { name: "LangGraph", icon: FiGitBranch },
  { name: "LangSmith", icon: FiActivity },
  { name: "Google ADK", icon: FiCpu },
  { name: "CrewAI", icon: FiLayers },
  { name: "Redis", icon: SiRedis },
  { name: "Celery", icon: SiCelery },
  { name: "CI Pipeline", icon: FiGitBranch },
  { name: "Docker", icon: SiDocker },
  { name: "GitHub Actions", icon: SiGithubactions },
  { name: "Git", icon: SiGit },
  { name: "GitHub", icon: SiGithub },
  { name: "NumPy", icon: SiNumpy },
  { name: "Pandas", icon: SiPandas },
  { name: "Matplotlib", icon: FiBarChart2 },
  { name: "Seaborn", icon: FiBarChart2 },
  { name: "Scikit-learn", icon: SiScikitlearn },
  { name: "TensorFlow", icon: SiTensorflow },
  { name: "PyTorch", icon: SiPytorch },
];

const seniorHighlights = [
  {
    badge: "Jun – Sep 2026",
    title: "Elevate-X Innovation",
    meta: "AI Engineer & Software Developer · Built Enterprise LLM Wiki, Semantic Matching & Scalable Backend APIs using Multi-Agents, MCP, RAG, Observability & Monitoring, Django, DRF, FastAPI, PostgreSQL & Docker",
    target: "experiences",
  },
  {
    badge: "Nov 2025 – Feb 2026",
    title: "Inspiring Lab",
    meta: "AI/ML Intern · Built Customer Support Agent & Social Media Agentic Content Generation Platform using LangGraph, Google ADK, FastAPI, Elasticsearch, Shopify/WooCommerce & Celery",
    target: "experiences",
  },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const progressRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 16);
      const scrollPosition = window.scrollY + 140;

      for (const item of navItems) {
        const el = document.getElementById(item.id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(item.id);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useGSAP(() => {
    if (!progressRef.current) return;
    gsap.set(progressRef.current, { scaleX: 0, transformOrigin: "left center" });
    ScrollTrigger.create({
      trigger: document.documentElement,
      start: "top top",
      end: "bottom bottom",
      scrub: 0.15,
      onUpdate: (self) => {
        if (progressRef.current) {
          gsap.set(progressRef.current, { scaleX: self.progress });
        }
      },
    });
  }, []);

  const handleNavClick = (id) => {
    setOpen(false);
    scrollToSection(id);
  };

  return (
    <nav
      className={`w-full sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#F8F3F0]/92 backdrop-blur-xl border-b border-[#014ABA]/15 shadow-[0_6px_24px_-16px_rgba(1,74,186,0.2)]"
          : "bg-[#F8F3F0]/85 backdrop-blur-md border-b border-[#014ABA]/10"
      }`}
    >
      <div
        ref={progressRef}
        aria-hidden="true"
        className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#014ABA] pointer-events-none"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-[68px] flex items-center justify-between">
        {/* Clean Brand Wordmark Only */}
        <button
          onClick={() => handleNavClick("home")}
          className="font-display text-lg font-bold tracking-tight text-[#0B1A33] cursor-pointer"
          aria-label="Go to top"
        >
          ARUN<span className="text-[#014ABA]">.</span>
        </button>

        <ul className="hidden md:flex items-center gap-1 text-sm">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <li key={item.id}>
                <button
                  onClick={() => handleNavClick(item.id)}
                  className={`relative px-3.5 py-2 rounded-lg transition-colors duration-200 cursor-pointer ${
                    isActive
                      ? "text-[#014ABA] font-semibold bg-[#014ABA]/8"
                      : "text-[#4D5E7A] hover:text-[#0B1A33] font-medium"
                  }`}
                >
                  {item.label}
                </button>
              </li>
            );
          })}
        </ul>

        <div className="hidden md:flex items-center gap-3">
          <button
            onClick={() => handleNavClick("contact")}
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg bg-[#014ABA] text-[#F8F3F0] text-sm font-semibold hover:bg-[#013385] transition-colors duration-200 cursor-pointer"
          >
            Hire Me
            <FiArrowUpRight className="text-base" />
          </button>
        </div>

        <button
          className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#014ABA]/20 bg-white text-[#014ABA]"
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? <FiX /> : <FiMenu />}
        </button>
      </div>

      {open && (
        <div className="md:hidden fixed inset-0 top-[68px] z-40 bg-[#0B1A33]/25 backdrop-blur-sm">
          <div className="absolute inset-x-0 top-0 bg-[#F8F3F0] border-b border-[#014ABA]/15 px-4 sm:px-6 py-5 shadow-xl">
            <ul className="flex flex-col gap-1.5 text-base mb-5">
              {navItems.map((item) => (
                <li key={item.id}>
                  <button
                    onClick={() => handleNavClick(item.id)}
                    className={`w-full text-left px-4 py-2.5 rounded-lg transition-colors duration-200 ${
                      activeSection === item.id
                        ? "bg-[#014ABA] text-[#F8F3F0] font-semibold"
                        : "text-[#4D5E7A] hover:bg-[#014ABA]/8 hover:text-[#014ABA]"
                    }`}
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
            <div className="pt-4 border-t border-[#014ABA]/12">
              <button
                onClick={() => handleNavClick("contact")}
                className="px-5 py-3 rounded-lg bg-[#014ABA] text-[#F8F3F0] text-sm font-semibold w-full text-center hover:bg-[#013385] transition-colors"
              >
                Hire Me
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}

export function Hero() {
  const heroRef = useRef(null);
  const headingRef = useRef(null);
  const pillarDetailRef = useRef(null);
  const marqueeTrackRef = useRef(null);
  const [activePillar, setActivePillar] = useState(0);
  const [kathmanduTime, setKathmanduTime] = useState("");

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat("en-US", {
          timeZone: "Asia/Kathmandu",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: true,
        }).format(new Date());
        setKathmanduTime(formatted);
      } catch {
        setKathmanduTime("UTC+5:45");
      }
    };
    updateClock();
    const timer = setInterval(updateClock, 1000);
    return () => clearInterval(timer);
  }, []);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-bento-card]", {
          y: 22,
          opacity: 0,
          duration: 0.7,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform",
        });

        if (headingRef.current) {
          document.fonts.ready.then(() => {
            if (!headingRef.current) return;
            SplitText.create(headingRef.current, {
              type: "lines",
              mask: "lines",
              autoSplit: true,
              onSplit(self) {
                return gsap.from(self.lines, {
                  yPercent: 110,
                  opacity: 0,
                  duration: 0.85,
                  stagger: 0.09,
                  ease: "power4.out",
                });
              },
            });
          });
        }

        // Smooth infinite GSAP marquee for ordered tech stack
        if (marqueeTrackRef.current) {
          const marqueeTween = gsap.to(marqueeTrackRef.current, {
            xPercent: -50,
            duration: 42,
            repeat: -1,
            ease: "none",
          });
          marqueeTrackRef.current.addEventListener("mouseenter", () => marqueeTween.pause());
          marqueeTrackRef.current.addEventListener("mouseleave", () => marqueeTween.resume());
        }
      });
    },
    { scope: heroRef }
  );

  useGSAP(
    () => {
      if (!pillarDetailRef.current) return;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          pillarDetailRef.current,
          { y: 8, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.35, ease: "power2.out" }
        );
      });
    },
    { dependencies: [activePillar], scope: heroRef }
  );

  return (
    <section
      ref={heroRef}
      className="relative bg-architectural-grid border-b border-[#014ABA]/12"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-8 pb-14 sm:pt-10 sm:pb-16">
        {/* TOP BENTO ROW: Executive Thesis + Clean Portrait */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 mb-5">
          {/* Primary Statement Card */}
          <div
            data-bento-card
            onMouseMove={handleSpotlightMove}
            className="spotlight-card lg:col-span-7 bg-white border border-[#014ABA]/15 rounded-2xl p-6 sm:p-10 flex flex-col justify-between shadow-[0_12px_36px_-22px_rgba(1,74,186,0.2)]"
          >
            <div>
              {/* Content Head: Greeting left, Available for work + Socials right */}
              <div className="flex flex-wrap items-center justify-between gap-3 mb-7">
                <span className="font-mono-tech text-xs font-semibold tracking-wider text-[#014ABA] uppercase">
                  Hi, Arun Here 👋
                </span>

                <div className="flex items-center gap-2.5">
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#F8F3F0] border border-[#014ABA]/18 text-xs font-semibold text-[#0B1A33]">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    Available for work
                  </div>

                  <a
                    href="https://github.com/KodewithArun"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub"
                    className="w-8 h-8 rounded-full border border-[#014ABA]/18 flex items-center justify-center text-[#4D5E7A] hover:text-[#014ABA] hover:border-[#014ABA] transition-colors"
                  >
                    <FaGithub className="text-sm" />
                  </a>
                  <a
                    href="https://www.linkedin.com/in/arun-pandey-laudari-214a9832a"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className="w-8 h-8 rounded-full border border-[#014ABA]/18 flex items-center justify-center text-[#4D5E7A] hover:text-[#014ABA] hover:border-[#014ABA] transition-colors"
                  >
                    <FaLinkedin className="text-sm" />
                  </a>
                </div>
              </div>

              <h1
                ref={headingRef}
                className="gsap-split font-display text-3xl sm:text-4xl lg:text-[2.95rem] font-bold leading-[1.1] text-[#0B1A33] mb-6"
              >
                Building{" "}
                <span className="font-serif-accent italic font-normal text-[#014ABA] text-[1.08em]">
                  resilient backend systems,
                </span>{" "}
                full-stack apps, data science &amp;{" "}
                <span className="font-serif-accent italic font-normal text-[#014ABA] text-[1.08em]">
                  multi-agent AI.
                </span>
              </h1>

              <p className="text-[#4D5E7A] max-w-2xl text-base sm:text-[17px] leading-relaxed mb-8">
                Designing scalable REST APIs, relational &amp; vector databases, data pipelines, and multi-agent workflows engineered for production reliability.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-[#014ABA]/10">
              <button
                onClick={() => scrollToSection("contact")}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#014ABA] text-[#F8F3F0] text-sm font-semibold hover:bg-[#013385] transition-colors cursor-pointer"
              >
                Start a Conversation
                <FiArrowUpRight className="text-base" />
              </button>

              <a
                href="/Arun_Pandey_Laudari.pdf"
                download
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#F8F3F0] text-[#014ABA] text-sm font-semibold hover:bg-[#014ABA] hover:text-[#F8F3F0] transition-colors border border-[#014ABA]/20"
                style={{ textDecoration: "none" }}
              >
                <FiDownload className="text-base" />
                Download Resume
              </a>
            </div>
          </div>

          {/* Clean Portrait Card */}
          <div
            data-bento-card
            onMouseMove={handleSpotlightMove}
            className="spotlight-card lg:col-span-5 bg-white border border-[#014ABA]/15 rounded-2xl p-3.5 flex flex-col justify-between shadow-[0_12px_36px_-22px_rgba(1,74,186,0.2)]"
          >
            <div className="relative w-full h-[320px] sm:h-[400px] lg:h-[420px] bg-[#EFE7E1] rounded-xl overflow-hidden">
              <img
                src={profileImg}
                alt="Arun Pandey Laudari"
                className="w-full h-full object-cover object-[50%_15%] contrast-[1.04] saturate-[1.06]"
              />
              {/* Editorial color shading & subtle vignette */}
              <div
                aria-hidden="true"
                className="absolute inset-0 pointer-events-none bg-gradient-to-t from-[#014ABA]/25 via-transparent to-[#014ABA]/8 mix-blend-multiply"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 pointer-events-none bg-gradient-to-tr from-[#0B1A33]/18 via-transparent to-[#F8F3F0]/15 ring-1 ring-inset ring-[#014ABA]/15 rounded-xl"
              />
            </div>

            <div className="mt-3 px-2 py-1.5 flex items-center justify-between gap-3">
              <div>
                <p className="font-display text-sm font-bold text-[#0B1A33]">
                  Arun Pandey Laudari
                </p>
                <p className="font-mono-tech text-[11px] text-[#4D5E7A]">
                  Kathmandu, Nepal
                </p>
              </div>
              <div className="text-right">
                <div className="font-mono-tech text-xs font-semibold text-[#014ABA] flex items-center justify-end gap-1.5">
                  <FiClock className="text-xs" />
                  <span>{kathmanduTime || "NPT"}</span>
                </div>
                <p className="font-mono-tech text-[10px] text-[#4D5E7A] uppercase tracking-wider">
                  Local Time
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* BOTTOM BENTO ROW: Engineering Focus + Ordered Icon Stack Marquee + Production Track Record */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Left: Engineering Focus + Ordered Tech Stack Marquee */}
          <div
            data-bento-card
            onMouseMove={handleSpotlightMove}
            className="spotlight-card lg:col-span-7 bg-white border border-[#014ABA]/15 rounded-2xl p-6 sm:p-8 flex flex-col justify-between shadow-[0_12px_36px_-22px_rgba(1,74,186,0.2)] overflow-hidden"
          >
            <div>
              <div className="flex items-center justify-between gap-3 mb-5">
                <div className="flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-widest text-[#014ABA] font-semibold">
                  <FiLayers className="text-sm" />
                  <span>Engineering Focus</span>
                </div>
                <button
                  onClick={() => scrollToSection("projects")}
                  className="font-mono-tech text-[11px] text-[#014ABA] hover:underline inline-flex items-center gap-1 cursor-pointer"
                >
                  View All Work <FiArrowUpRight className="text-xs" />
                </button>
              </div>

              <div className="flex flex-wrap lg:flex-nowrap items-center gap-2 mb-5">
                {engineeringPillars.map((pillar, idx) => {
                  const isSelected = activePillar === idx;
                  return (
                    <button
                      key={pillar.num}
                      onClick={() => setActivePillar(idx)}
                      className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border transition-all duration-200 cursor-pointer whitespace-nowrap ${
                        isSelected
                          ? "bg-[#014ABA] text-[#F8F3F0] border-[#014ABA] shadow-sm"
                          : "bg-[#F8F3F0]/75 text-[#0B1A33] border-[#014ABA]/12 hover:border-[#014ABA]/35"
                      }`}
                    >
                      <span
                        className={`font-mono-tech text-[10px] font-semibold ${
                          isSelected ? "text-[#F8F3F0]/80" : "text-[#014ABA]"
                        }`}
                      >
                        {pillar.num}
                      </span>
                      <span className="font-display text-xs font-bold">
                        {pillar.title}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div
                ref={pillarDetailRef}
                className="p-4 rounded-xl bg-[#F8F3F0]/60 border border-[#014ABA]/10 mb-6"
              >
                <p className="text-sm text-[#4D5E7A] leading-relaxed">
                  {engineeringPillars[activePillar].detail}
                </p>
              </div>
            </div>

            {/* Ordered Kinetic Tech Stack Marquee (Icons + Names, No Categories) */}
            <div className="relative overflow-hidden border-t border-[#014ABA]/10 pt-4">
              <div className="flex w-max items-center" ref={marqueeTrackRef}>
                {[...marqueeStack, ...marqueeStack].map((tech, idx) => {
                  const Icon = tech.icon;
                  return (
                    <span
                      key={`${tech.name}-${idx}`}
                      className="inline-flex items-center gap-2 font-mono-tech text-xs font-medium text-[#0B1A33] px-3.5 py-2 mr-2.5 rounded-full bg-[#F8F3F0] border border-[#014ABA]/15 hover:border-[#014ABA] transition-colors whitespace-nowrap"
                    >
                      <Icon className="text-[#014ABA] text-sm shrink-0" />
                      <span>{tech.name}</span>
                    </span>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right: Clean Production Track Record Card */}
          <div
            data-bento-card
            onMouseMove={handleSpotlightMove}
            className="spotlight-card lg:col-span-5 bg-white border border-[#014ABA]/15 rounded-2xl p-6 sm:p-7 flex flex-col justify-between shadow-[0_12px_36px_-22px_rgba(1,74,186,0.2)]"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-5">
                <div className="flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-widest text-[#014ABA] font-semibold">
                  <FiAward className="text-sm" />
                  <span>Production Track Record</span>
                </div>
                <span className="font-mono-tech text-[10px] uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#014ABA]/8 text-[#014ABA] font-semibold">
                  Verified
                </span>
              </div>

              <div className="divide-y divide-[#014ABA]/10">
                {seniorHighlights.map((item) => (
                  <button
                    key={item.title}
                    onClick={() => scrollToSection(item.target)}
                    className="w-full text-left py-3.5 first:pt-0 last:pb-0 group flex items-start justify-between gap-3 cursor-pointer"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 mb-0.5">
                        <span className="font-display text-sm font-bold text-[#0B1A33] group-hover:text-[#014ABA] transition-colors">
                          {item.title}
                        </span>
                        <span className="font-mono-tech text-[10px] px-2 py-0.5 rounded bg-[#F8F3F0] border border-[#014ABA]/15 text-[#014ABA]">
                          {item.badge}
                        </span>
                      </div>
                      <p className="text-xs text-[#4D5E7A] leading-relaxed">{item.meta}</p>
                    </div>
                    <FiArrowUpRight className="text-[#4D5E7A] group-hover:text-[#014ABA] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0 mt-1" />
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-[#014ABA]/12 flex flex-wrap items-center justify-between gap-2">
              <a
                href="https://github.com/KodewithArun"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-mono-tech text-xs font-semibold text-[#0B1A33] hover:text-[#014ABA] transition-colors"
              >
                <FaGithub className="text-sm text-[#014ABA]" />
                @KodewithArun
              </a>

              <div className="flex items-center gap-3 font-mono-tech text-xs">
                <button
                  onClick={() => scrollToSection("projects")}
                  className="text-[#4D5E7A] hover:text-[#014ABA] transition-colors cursor-pointer"
                >
                  11+ Projects
                </button>
                <span className="text-[#014ABA]/35">·</span>
                <button
                  onClick={() => scrollToSection("blog")}
                  className="text-[#4D5E7A] hover:text-[#014ABA] transition-colors cursor-pointer"
                >
                  7+ Blogs
                </button>
                <span className="text-[#014ABA]/35">·</span>
                <button
                  onClick={() => scrollToSection("testimonials")}
                  className="text-[#4D5E7A] hover:text-[#014ABA] transition-colors cursor-pointer"
                >
                  Clients
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Landing() {
  return (
    <div id="home">
      <Hero />
    </div>
  );
}

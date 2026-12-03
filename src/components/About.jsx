import { useRef } from "react";
import { FiAward, FiBook, FiCheckCircle, FiCompass } from "react-icons/fi";
import { gsap, useGSAP, ScrollTrigger, animateSectionHeader, handleSpotlightMove } from "../lib/gsap";

const competencies = [
  {
    title: "Backend & API Engineering",
    detail: "Django, DRF, Django Ninja, FastAPI, JWT/OAuth, Redis & Celery",
  },
  {
    title: "Relational & Vector Databases",
    detail: "PostgreSQL, MySQL, SQLite, pgvector, Qdrant & Elasticsearch",
  },
  {
    title: "Multi-Agent AI & Observability",
    detail: "LangGraph, Google ADK, CrewAI, MCP, RAG & LangSmith monitoring",
  },
  {
    title: "Data Science, Analysis & ML",
    detail: "NumPy, Pandas, Matplotlib, Seaborn, Scikit-learn, TensorFlow & PyTorch",
  },
];

const education = [
  {
    degree: "Bachelor of Computer Application (BCA)",
    institution: "Tribhuvan University Affiliate College",
    duration: "2022 – Present",
    gpa: "3.6 GPA",
    note: "Software Engineering, Database Management, Machine Learning & AI",
  },
  {
    degree: "Higher Secondary (+2 Science)",
    institution: "Aroma College",
    duration: "2019 – 2021",
    gpa: "3.43 GPA",
    note: "Physics, Chemistry, Mathematics & Computer Science",
  },
  {
    degree: "Secondary Education Exam (SEE)",
    institution: "Usha English Boarding School",
    duration: "2019",
    gpa: "3.45 GPA",
    note: "Distinction with Honors in Mathematics & Computer Studies",
  },
];

const achievements = [
  {
    year: "2025",
    title: "Hackathon Winner – United Technical College",
    detail: "Led Team ByteForce to 1st place in a 36-hour innovation build.",
  },
  {
    year: "2025",
    title: "Mentor – Chitwan Utsav 2.0 Hackathon",
    detail: "Guided teams on system architecture, APIs, and ML prototype integration.",
  },
  {
    year: "2025",
    title: "ML, Deep Learning & RAG Frameworks",
    detail: "Agentic workflows with LangGraph, Agno & grounded RAG architectures.",
  },
  {
    year: "2025",
    title: "Data Science, ML, DL & NLP Bootcamp",
    detail: "End-to-end data pipelines, model deployment & NLP (Krish Naik).",
  },
];

export default function AboutMeSection() {
  const sectionRef = useRef(null);

  useGSAP(
    () => {
      animateSectionHeader(sectionRef.current);

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const cards = gsap.utils.toArray("[data-about-card]");
        gsap.set(cards, { y: 24, opacity: 0 });
        ScrollTrigger.batch(cards, {
          start: "top 86%",
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, {
              y: 0,
              opacity: 1,
              duration: 0.65,
              stagger: 0.1,
              ease: "power3.out",
              overwrite: true,
            }),
        });
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="about"
      ref={sectionRef}
      className="w-full py-16 sm:py-24 bg-white border-b border-[#014ABA]/12"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Editorial Intro Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 mb-12 pb-10 border-b border-[#014ABA]/12 items-end">
          <div className="lg:col-span-7">
            <span
              data-anim="eyebrow"
              className="font-mono-tech text-xs uppercase tracking-widest font-semibold text-[#014ABA] block mb-3"
            >
              About Me
            </span>
            <h2
              data-anim="heading"
              className="gsap-split font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-bold leading-[1.12] text-[#0B1A33]"
            >
              Engineering{" "}
              <span className="font-serif-accent italic font-normal text-[#014ABA] text-[1.08em]">
                reliable backends,
              </span>{" "}
              full-stack products, and intelligent AI systems.
            </h2>
          </div>

          <div className="lg:col-span-5" data-anim="lead">
            <p className="text-[#4D5E7A] text-base leading-relaxed">
              From relational PostgreSQL &amp; MySQL schemas, RESTful APIs, and Dockerized CI pipelines to React interfaces, ML models, and multi-agent RAG workflows — I build software designed for clarity, speed, and scale.
            </p>
          </div>
        </div>

        {/* Unified 3-Column Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Column 1: Engineering Approach & Structured Stack */}
          <div
            data-about-card
            className="lg:col-span-4 bg-[#014ABA] text-[#F8F3F0] rounded-2xl p-6 sm:p-8 flex flex-col justify-between shadow-[0_18px_45px_-20px_rgba(1,74,186,0.55)]"
          >
            <div>
              <div className="flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-widest text-[#F8F3F0]/80 mb-5">
                <FiCompass className="text-sm" />
                <span>Engineering Approach</span>
              </div>

              <p className="text-sm sm:text-[15px] text-[#F8F3F0]/92 leading-relaxed mb-6">
                Grounded in computer science, data analysis, and clean system design, I prioritize maintainable backend architecture, automated CI/CD deployment, and observable AI/ML integration.
              </p>
            </div>

            <div className="space-y-3.5 pt-5 border-t border-[#F8F3F0]/18">
              <span className="font-mono-tech text-[10px] uppercase tracking-widest text-[#F8F3F0]/70 block">
                Core Capabilities
              </span>
              {competencies.map((item) => (
                <div key={item.title} className="flex items-start gap-2.5">
                  <FiCheckCircle className="text-[#F8F3F0] mt-0.5 shrink-0 text-sm" />
                  <div>
                    <p className="font-display text-xs sm:text-sm font-bold text-[#F8F3F0] leading-snug">
                      {item.title}
                    </p>
                    <p className="font-mono-tech text-[11px] text-[#F8F3F0]/75 leading-relaxed mt-0.5">
                      {item.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Column 2: Education Timeline */}
          <div
            data-about-card
            onMouseMove={handleSpotlightMove}
            className="spotlight-card lg:col-span-4 bg-[#F8F3F0]/65 border border-[#014ABA]/15 rounded-2xl p-6 sm:p-8 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-widest text-[#014ABA] font-semibold mb-6">
                <FiBook className="text-sm" />
                <span>Education</span>
              </div>

              <div className="relative pl-5 border-l border-[#014ABA]/25 space-y-5">
                {education.map((edu, idx) => (
                  <div
                    key={idx}
                    className="relative bg-white/85 border border-[#014ABA]/10 rounded-xl p-4"
                  >
                    <span className="absolute -left-[25px] top-5 w-2.5 h-2.5 rounded-full bg-[#014ABA] ring-4 ring-[#F8F3F0]" />
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span className="font-mono-tech text-[11px] font-semibold text-[#014ABA]">
                        {edu.duration}
                      </span>
                      <span className="font-mono-tech text-[10px] font-semibold px-2 py-0.5 rounded bg-[#F8F3F0] border border-[#014ABA]/15 text-[#0B1A33]">
                        {edu.gpa}
                      </span>
                    </div>
                    <h3 className="font-display text-sm font-bold text-[#0B1A33] leading-snug">
                      {edu.degree}
                    </h3>
                    <p className="text-xs font-medium text-[#4D5E7A] mt-0.5">{edu.institution}</p>
                    <p className="text-xs text-[#4D5E7A]/85 mt-1.5 leading-relaxed">{edu.note}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Column 3: Achievements & Certifications */}
          <div
            data-about-card
            onMouseMove={handleSpotlightMove}
            className="spotlight-card lg:col-span-4 bg-[#F8F3F0]/65 border border-[#014ABA]/15 rounded-2xl p-6 sm:p-8 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-widest text-[#014ABA] font-semibold mb-6">
                <FiAward className="text-sm" />
                <span>Achievements &amp; Certs</span>
              </div>

              <div className="space-y-3.5">
                {achievements.map((item, idx) => (
                  <div
                    key={idx}
                    className="bg-white/85 border border-[#014ABA]/10 rounded-xl p-4 hover:border-[#014ABA]/35 transition-colors"
                  >
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <h3 className="font-display text-sm font-bold text-[#0B1A33] leading-snug">
                        {item.title}
                      </h3>
                      <span className="font-mono-tech text-[10px] font-semibold px-2 py-0.5 rounded bg-[#F8F3F0] border border-[#014ABA]/15 text-[#014ABA] shrink-0">
                        {item.year}
                      </span>
                    </div>
                    <p className="text-xs text-[#4D5E7A] leading-relaxed">{item.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import { useRef, useState } from "react";
import { FiArrowUpRight, FiCode, FiExternalLink } from "react-icons/fi";
import ruralHealthAIImg from "../assets/images/ruralhealthai.png";
import agenticRagImg from "../assets/images/agenticragusinglanggraph.png";
import sqlsAgentImg from "../assets/images/sqlsagent.png";
import multidocImg from "../assets/images/multidoc.png";
import movierecImg from "../assets/images/movierecommand.png";
import churnImg from "../assets/images/customerchurnusingann.jpeg";
import segKnnImg from "../assets/images/customersegmanation singknn.png";
import diabetesImg from "../assets/images/dibatiesuisnglogistic.png";
import namunaBakeryImg from "../assets/images/namunabakery.png";
import schoolCmsImg from "../assets/images/schoolcms.png";
import restaurantSaaSImg from "../assets/images/multitanentresturentmanagementsystem.png";
import { gsap, useGSAP, animateSectionHeader, handleSpotlightMove } from "../lib/gsap";

const projects = [
  {
    id: "rural-health-ai",
    order: 1,
    categories: ["Artificial Intelligence", "Full Stack"],
    title: "Rural Health AI — Smart Healthcare Solutions",
    summary: "AI-driven platform improving rural healthcare access, triage, and scheduling.",
    image: ruralHealthAIImg,
    github: "https://github.com/KodewithArun/rural-health-ai",
    technologies: ["Django", "LangGraph", "pgvector", "Gemini", "SerpAPI", "Celery", "Redis", "PostgreSQL"],
  },
  {
    id: "agentic-rag",
    order: 2,
    categories: ["Artificial Intelligence", "Full Stack"],
    title: "Agentic RAG Using LangGraph",
    summary: "Adaptive RAG pipeline using LangGraph agents for context-aware retrieval.",
    image: agenticRagImg,
    github: "https://github.com/KodewithArun/agentic-rag",
    technologies: ["Python", "LangChain", "HuggingFace", "LangGraph", "Gemini", "RAG", "SerpAPI", "FastAPI", "React"],
  },
  {
    id: "sql-sage",
    order: 6,
    categories: ["Artificial Intelligence", "Data Analysis"],
    title: "SQL Sage — Intelligent DB Agent",
    summary: "Natural-language to SQL assistant that generates optimized, validated queries.",
    image: sqlsAgentImg,
    github: "https://github.com/KodewithArun/sql-sage",
    technologies: ["Python", "LangChain", "HuggingFace", "LangGraph", "GROQ", "RAG", "SQLite", "Streamlit"],
  },
  {
    id: "multi-doc-chatbot",
    order: 7,
    categories: ["Artificial Intelligence"],
    title: "Multi-Document Chatbot",
    summary: "Chatbot that answers queries across PDFs, DOCX, PPTX, XLSX, Markdown and more.",
    image: multidocImg,
    github: "https://github.com/KodewithArun/multi-doc-chatbot",
    technologies: ["Python", "LangChain", "LlamaParse", "HuggingFace", "pgvector", "Groq LLM", "RAG"],
  },
  {
    id: "churn-prediction",
    order: 5,
    categories: ["Machine Learning", "Data Analysis"],
    title: "Customer Churn Prediction",
    summary: "ANN-based churn prediction with preprocessing and a Streamlit dashboard.",
    image: churnImg,
    github: "https://github.com/KodewithArun/churn-prediction",
    technologies: ["Python", "TensorFlow", "Keras", "Scikit-learn", "Streamlit"],
  },
  {
    id: "movie-rec",
    order: 4,
    categories: ["Machine Learning", "Full Stack"],
    title: "Movie Recommendation System",
    summary: "Content-based recommender using TF-IDF and TMDB metadata for posters.",
    image: movierecImg,
    github: "https://github.com/KodewithArun/movie-rec",
    technologies: ["Python", "Flask", "Scikit-learn", "Pandas", "NumPy", "TMDB API", "Docker"],
  },
  {
    id: "customer-seg",
    order: 3,
    categories: ["Machine Learning", "Data Analysis"],
    title: "Customer Segmentation",
    summary: "K-Means clustering pipeline for customer segmentation and visualization.",
    image: segKnnImg,
    github: "https://github.com/KodewithArun/customer-seg",
    technologies: ["Python", "Scikit-learn", "Pandas", "Matplotlib", "Seaborn", "Streamlit"],
  },
  {
    id: "diabetes-pred",
    order: 8,
    categories: ["Machine Learning", "Data Analysis", "Full Stack"],
    title: "Diabetes Risk Prediction",
    summary: "Logistic regression model for diabetes risk prediction, served via Flask.",
    image: diabetesImg,
    github: "https://github.com/KodewithArun/diabetes-pred",
    technologies: ["Python", "Scikit-learn", "Pandas", "Seaborn", "Flask"],
  },
  {
    id: "namuna-bakery",
    order: 9,
    categories: ["E-Commerce", "Full Stack"],
    title: "Namuna Bakery — E-Commerce Platform",
    summary: "Full-stack bakery store with product catalog, search, cart, customer accounts, and order management.",
    image: namunaBakeryImg,
    live: "https://www.namunabakery.com/",
    technologies: ["Laravel", "PHP", "Tailwind CSS", "JavaScript", "GSAP", "Swiper"],
  },
  {
    id: "school-cms",
    order: 10,
    categories: ["Content Management System", "Full Stack"],
    title: "Gyan Jyoti Boarding School — Content Management System",
    summary: "Django-powered school content management system with admissions, academics, gallery, news, and role-based admin.",
    image: schoolCmsImg,
    imageFit: "contain",
    technologies: ["Django", "Python", "Django Admin", "HTML", "CSS", "JavaScript"],
  },
  {
    id: "restaurant-saas",
    order: 11,
    categories: ["E-Commerce", "Full Stack", "Data Analysis"],
    title: "Multi-Tenant Restaurant Management System",
    summary: "Multi-tenant SaaS platform with menus, orders, reservations, Stripe payments, and tenant-level analytics.",
    image: restaurantSaaSImg,
    imageFit: "contain",
    technologies: ["Next.js", "React", "Django", "Django REST Framework", "MongoDB", "Tailwind CSS", "Stripe", "Socket.IO"],
  },
];

const categoryOrder = [
  "Artificial Intelligence",
  "Machine Learning",
  "Data Analysis",
  "E-Commerce",
  "Content Management System",
  "Full Stack",
];
const usedCategories = Array.from(new Set(projects.flatMap((p) => p.categories)));
const projectCategories = [
  "All",
  ...categoryOrder,
  ...usedCategories.filter((cat) => !categoryOrder.includes(cat)).sort((a, b) => a.localeCompare(b)),
];

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [page, setPage] = useState(1);
  const pageSize = 3;
  const sectionRef = useRef(null);
  const gridRef = useRef(null);

  const sorted = [...projects].sort((a, b) => a.order - b.order);
  const filtered =
    activeCategory === "All" ? sorted : sorted.filter((p) => p.categories.includes(activeCategory));
  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const startIndex = (page - 1) * pageSize;
  const visibleProjects = filtered.slice(startIndex, startIndex + pageSize);

  const handleCategoryChange = (cat) => {
    setActiveCategory(cat);
    setPage(1);
  };

  useGSAP(
    () => {
      animateSectionHeader(sectionRef.current);
    },
    { scope: sectionRef }
  );

  useGSAP(
    () => {
      if (!gridRef.current) return;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const cards = gridRef.current.querySelectorAll("[data-project-card]");
        gsap.fromTo(
          cards,
          { y: 18, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.45,
            stagger: 0.06,
            ease: "power3.out",
            clearProps: "transform",
          }
        );
      });
    },
    { dependencies: [activeCategory, page], scope: gridRef }
  );

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-24 border-t border-[#014ABA]/12"
    >
      <div className="mb-10 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="max-w-2xl">
          <span
            data-anim="eyebrow"
            className="font-mono-tech text-xs uppercase tracking-widest font-semibold text-[#014ABA] block mb-3"
          >
            Portfolio
          </span>
          <h2
            data-anim="heading"
            className="gsap-split font-display text-3xl md:text-4xl font-bold leading-tight text-[#0B1A33] mb-3"
          >
            Featured{" "}
            <span className="font-serif-accent italic font-normal text-[#014ABA]">
              projects
            </span>
          </h2>
          <p data-anim="lead" className="text-[#4D5E7A] text-sm sm:text-base leading-relaxed">
            A selection of systems I&apos;ve built — from AI agents and RAG pipelines to ML models and backend services.
          </p>
        </div>

        <a
          data-anim="action"
          href="https://github.com/KodewithArun"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 self-start lg:self-auto px-4 py-2 rounded-lg bg-white border border-[#014ABA]/20 text-xs font-semibold text-[#014ABA] hover:bg-[#014ABA] hover:text-[#F8F3F0] transition-colors"
        >
          View GitHub
          <FiArrowUpRight className="text-sm" />
        </a>
      </div>

      <div
        role="tablist"
        aria-label="Project categories"
        className="flex flex-wrap items-center gap-2 mb-10"
      >
        {projectCategories.map((cat) => (
          <button
            key={cat}
            role="tab"
            aria-selected={activeCategory === cat}
            onClick={() => handleCategoryChange(cat)}
            className={`font-mono-tech text-xs font-semibold uppercase tracking-wider px-3.5 py-1.5 rounded-full transition-colors cursor-pointer ${activeCategory === cat
              ? "bg-[#014ABA] text-[#F8F3F0]"
              : "bg-white text-[#0B1A33]/75 border border-[#014ABA]/15 hover:border-[#014ABA] hover:text-[#014ABA]"
              }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 auto-rows-fr gap-6">
        {visibleProjects.map((project) => {
          const maxTech = 5;
          const displayedTech = project.technologies.slice(0, maxTech);
          const hasMoreTech = project.technologies.length > maxTech;
          const projectUrl = project.live || project.github;
          const isLive = Boolean(project.live);
          const mediaProps = projectUrl
            ? { href: projectUrl, target: "_blank", rel: "noopener noreferrer" }
            : {};
          const MediaWrapper = projectUrl ? "a" : "div";

          return (
            <div
              key={project.id}
              data-project-card
              onMouseMove={handleSpotlightMove}
              className="spotlight-card group flex flex-col h-full bg-white border border-[#014ABA]/14 rounded-2xl overflow-hidden hover:border-[#014ABA]/40 hover:-translate-y-1 hover:shadow-[0_18px_40px_-22px_rgba(1,74,186,0.22)] transition-all duration-300"
            >
              <MediaWrapper
                {...mediaProps}
                className="relative w-full aspect-[16/10] bg-[#EFE7E1]/60 overflow-hidden block border-b border-[#014ABA]/10"
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className={`w-full h-full ${project.imageFit === "contain"
                    ? "object-contain p-2"
                    : "object-cover transition-transform duration-500 group-hover:scale-105"
                    }`}
                />
                {projectUrl && (
                  <div className="absolute inset-0 bg-[#014ABA]/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-[2px]">
                    <span className="flex items-center gap-2 bg-[#F8F3F0] text-[#014ABA] px-4 py-2 rounded-full text-sm font-semibold shadow">
                      {isLive ? <FiExternalLink size={14} /> : <FiCode size={14} />}
                      {isLive ? "Visit Website" : "View on GitHub"}
                    </span>
                  </div>
                )}
              </MediaWrapper>

              <div className="p-5 sm:p-6 flex flex-col flex-1 min-h-[220px]">
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {project.categories.map((category) => (
                    <span
                      key={category}
                      className="font-mono-tech text-[10px] font-semibold uppercase tracking-wider text-[#014ABA] bg-[#014ABA]/8 px-2.5 py-0.5 rounded-full"
                    >
                      {category}
                    </span>
                  ))}
                </div>
                <h3 className="font-display text-base sm:text-lg font-bold text-[#0B1A33] mb-2">
                  {project.title}
                </h3>

                {project.summary && (
                  <p className="text-sm text-[#4D5E7A] mb-4 leading-relaxed">{project.summary}</p>
                )}

                <div className="flex flex-wrap gap-1.5 mt-auto">
                  {displayedTech.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono-tech px-2 py-0.5 bg-[#F8F3F0] text-[#0B1A33]/75 text-[11px] font-medium rounded-md"
                    >
                      {tech}
                    </span>
                  ))}
                  {hasMoreTech && (
                    <span className="font-mono-tech px-2 py-0.5 bg-[#F8F3F0] text-[#014ABA] text-[11px] font-semibold rounded-md">
                      +{project.technologies.length - maxTech}
                    </span>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <p className="text-center text-[#4D5E7A] mt-12">No projects in this category yet.</p>
      )}

      {totalPages > 1 && (
        <div className="mt-12 flex items-center justify-center gap-3">
          <button
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page === 1}
            className="px-4 py-2 text-sm font-semibold text-[#014ABA] bg-white border border-[#014ABA]/20 rounded-lg disabled:opacity-40 disabled:cursor-not-allowed hover:border-[#014ABA] transition-colors cursor-pointer"
          >
            Previous
          </button>

          <div className="flex items-center gap-1.5">
            {Array.from({ length: totalPages }).map((_, i) => (
              <button
                key={i}
                onClick={() => setPage(i + 1)}
                className={`w-8 h-8 text-sm font-semibold rounded-lg transition-colors cursor-pointer ${page === i + 1
                  ? "bg-[#014ABA] text-[#F8F3F0]"
                  : "bg-white text-[#4D5E7A] border border-[#014ABA]/15 hover:border-[#014ABA]/40"
                  }`}
              >
                {i + 1}
              </button>
            ))}
          </div>

          <button
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={page === totalPages}
            className="px-4 py-2 text-sm font-semibold text-[#014ABA] bg-white border border-[#014ABA]/20 rounded-lg disabled:opacity-40 disabled:cursor-not-allowed hover:border-[#014ABA] transition-colors cursor-pointer"
          >
            Next
          </button>
        </div>
      )}
    </section>
  );
}

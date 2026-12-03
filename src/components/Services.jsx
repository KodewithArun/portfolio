import { useRef } from "react";
import {
  FiServer,
  FiCode,
  FiLayers,
  FiCpu,
  FiZap,
  FiTrendingUp,
  FiBarChart2,
  FiShoppingBag,
  FiEdit3,
  FiArrowRight,
} from "react-icons/fi";
import { gsap, useGSAP, ScrollTrigger, animateSectionHeader, scrollToSection } from "../lib/gsap";

const services = [
  {
    icon: FiServer,
    title: "Backend Development",
    desc: "Scalable backend systems with Django, DRF, PostgreSQL, authentication, background tasks, and clean architecture built for production.",
    tags: ["Django", "DRF", "PostgreSQL", "Redis", "Celery"],
  },
  {
    icon: FiCode,
    title: "REST API Development",
    desc: "Secure, well-structured REST APIs with validation, pagination, versioning, error handling, and clear documentation.",
    tags: ["DRF", "FastAPI", "Django Ninja", "JWT", "OpenAPI"],
  },
  {
    icon: FiLayers,
    title: "Full-Stack Development",
    desc: "End-to-end web applications with React JS, Django, Laravel, and PostgreSQL — from UI and authentication to deployment.",
    tags: ["React JS", "Django", "Laravel", "PostgreSQL", "Docker"],
  },
  {
    icon: FiCpu,
    title: "AI Agent Development",
    desc: "Autonomous multi-agent workflows with tool use, stateful reasoning, memory, and observability for real business tasks.",
    tags: ["LangGraph", "Google ADK", "CrewAI", "MCP", "LangSmith"],
  },
  {
    icon: FiZap,
    title: "RAG & GenAI Solutions",
    desc: "Retrieval-augmented generation with chunking, embeddings, vector search, and grounded answers from your own data.",
    tags: ["RAG", "pgvector", "Qdrant", "Elasticsearch", "LangChain"],
  },
  {
    icon: FiTrendingUp,
    title: "Machine Learning",
    desc: "Model development, feature engineering, training pipelines, evaluation, and performance optimization for real datasets.",
    tags: ["Scikit-learn", "TensorFlow", "PyTorch", "Pandas"],
  },
  {
    icon: FiBarChart2,
    title: "Data Analysis",
    desc: "Actionable insights through data cleaning, exploration, visualization, dashboards, and clear reporting.",
    tags: ["Pandas", "NumPy", "Matplotlib", "Seaborn", "Streamlit"],
  },
  {
    icon: FiShoppingBag,
    title: "E-Commerce Development",
    desc: "Storefronts with product catalogs, search, cart, checkout, payments, order management, and admin dashboards.",
    tags: ["Laravel", "Django", "Payments", "Orders", "Admin"],
  },
  {
    icon: FiEdit3,
    title: "Content Management System",
    desc: "Content platforms with publishing workflows, role-based access, media handling, and SEO-ready pages.",
    tags: ["Laravel", "Django", "RBAC", "Media", "SEO"],
  },
];

export default function Services() {
  const sectionRef = useRef(null);

  useGSAP(
    () => {
      animateSectionHeader(sectionRef.current);

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const cards = gsap.utils.toArray("[data-service-card]");
        gsap.set(cards, { y: 20, opacity: 0 });
        ScrollTrigger.batch(cards, {
          start: "top 88%",
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, {
              y: 0,
              opacity: 1,
              duration: 0.6,
              stagger: 0.06,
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
      id="services"
      ref={sectionRef}
      className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-24"
    >
      <div className="mb-14 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <span
            data-anim="eyebrow"
            className="font-mono-tech text-xs uppercase tracking-widest font-semibold text-[#014ABA] block mb-3"
          >
            What I Do
          </span>
          <h2
            data-anim="heading"
            className="gsap-split font-display text-3xl md:text-4xl font-bold leading-tight text-[#0B1A33] mb-4"
          >
            Services &amp;{" "}
            <span className="font-serif-accent italic font-normal text-[#014ABA]">
              expertise
            </span>
          </h2>
          <p data-anim="lead" className="text-[#4D5E7A] text-sm sm:text-base leading-relaxed">
            From backend architecture and full-stack products to AI agents and RAG — I build production-ready systems that scale.
          </p>
        </div>

        <button
          data-anim="action"
          onClick={() => scrollToSection("contact")}
          className="inline-flex items-center gap-2 self-start text-sm font-semibold text-[#014ABA] hover:gap-3 transition-all duration-300 lg:self-auto cursor-pointer"
        >
          Start a project <FiArrowRight />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((service, index) => {
          const Icon = service.icon;
          return (
            <div
              key={service.title}
              data-service-card
              className="group flex flex-col p-6 sm:p-8 rounded-2xl border border-[#014ABA]/12 bg-white hover:border-[#014ABA]/35 hover:shadow-md transition-all duration-300"
            >
              <div className="flex items-start justify-between mb-5">
                <div className="w-10 h-10 rounded-xl bg-[#014ABA]/8 flex items-center justify-center text-[#014ABA] group-hover:bg-[#014ABA] group-hover:text-[#F8F3F0] transition-colors duration-300">
                  <Icon className="text-lg" />
                </div>
                <span className="font-mono-tech text-[11px] font-semibold tracking-widest text-[#014ABA]/25 group-hover:text-[#014ABA]/60 transition-colors duration-300">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>

              <h3 className="font-display font-bold text-base sm:text-lg text-[#0B1A33] mb-3">
                {service.title}
              </h3>

              <p className="text-sm text-[#4D5E7A] leading-relaxed">
                {service.desc}
              </p>

              <div className="flex flex-wrap gap-1.5 mt-auto pt-5">
                {service.tags.map((tag) => (
                  <span
                    key={tag}
                    className="font-mono-tech px-2.5 py-0.5 bg-[#F8F3F0] text-[#0B1A33]/75 text-[11px] font-medium rounded-md"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

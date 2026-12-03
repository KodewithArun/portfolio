import { useRef, useState } from "react";
import { FiMapPin, FiExternalLink, FiBriefcase } from "react-icons/fi";
import elevatexCo from "../assets/images/elevatex-co.svg";
import inspiringlabLogo from "../assets/images/InspiringLab.png";
import { gsap, useGSAP, animateSectionHeader } from "../lib/gsap";

const experiences = [
  {
    id: "elevatex",
    tabLabel: "Elevate-X Innovation",
    role: "AI Engineer & Software Developer",
    company: "Elevate-X Innovation Pvt. Ltd.",
    logo: elevatexCo,
    fillLogo: true,
    logoBoxClassName: "h-11 w-40",
    logoBg: "bg-[#F8F3F0] border border-[#014ABA]/12",
    duration: "Jun 2026 – Sep 2026",
    location: "Bharatpur, Chitwan, Nepal",
    website: "https://elevate-x.co",
    tags: [
      "Django",
      "DRF",
      "Django Ninja",
      "FastAPI",
      "PostgreSQL",
      "Multi-Agents",
      "RAG",
      "MCP",
      "Observability & Monitoring",
      "LLMs",
      "Docker",
      "Redis",
      "Celery",
    ],
    description:
      "Engineered production backend APIs and Generative AI systems—spanning multi-agent workflows, MCP tool integrations, RAG pipelines, and end-to-end observability.",
    bullets: [
      "Developed an enterprise LLM Wiki and knowledge-grounding platform for structured knowledge management, semantic retrieval, contextual understanding, and automated documentation generation.",
      "Built semantic recommendation and matching pipelines using open-source LLMs, vector databases, embeddings, and intelligent scoring algorithms for candidate and job-profile analysis.",
      "Designed and developed scalable RESTful backend APIs using Django, Django REST Framework (DRF), Django Ninja, and FastAPI, with PostgreSQL for relational data management and schema design.",
      "Implemented AI-powered backend workflows integrating LLM inference, RAG pipelines, vector search, prompt engineering, and multi-agent architectures with observability and monitoring.",
      "Developed MCP-based integrations and multi-agent workflows with tracing and performance monitoring to connect language models with external tools, APIs, and knowledge sources.",
      "Worked with Docker, Git, Redis, and Celery to build maintainable, scalable, and asynchronous software systems.",
    ],
  },
  {
    id: "inspiringlab",
    tabLabel: "Inspiring Lab",
    role: "AI/ML Intern",
    company: "Inspiring Lab Pvt. Ltd.",
    logo: inspiringlabLogo,
    logoBg: "bg-[#0B1A33]",
    duration: "Nov 2025 – Feb 2026",
    location: "Kathmandu, Nepal",
    website: "https://inspiringlab.com.np",
    tags: [
      "LangGraph",
      "Google ADK",
      "FastAPI",
      "PostgreSQL",
      "Elasticsearch & Kibana",
      "Redis & Celery",
      "Shopify & WooCommerce",
    ],
    description:
      "Built agentic AI platforms and FastAPI backend services—delivering a Customer Support Agent, a Social Media Agentic Content Generation Platform, and e-commerce webhook automation.",
    bullets: [
      "Worked extensively with agent orchestration frameworks such as LangGraph and Google ADK, building multi-agent workflows for adaptive reasoning and task execution.",
      "Engineered backend services using FastAPI and managed structured data with PostgreSQL for high-performance applications.",
      "Implemented vector search and retrieval pipelines using Elasticsearch, along with Kibana for monitoring and analytics.",
      "Designed and deployed a Social Media Agentic Content Generation Platform leveraging real-time search, trend analysis, and content optimization.",
      "Integrated Shopify and WooCommerce APIs with webhooks to automate e-commerce workflows and business processes.",
      "Built a Customer Support Agent powered by Redis conversational memory and Celery asynchronous background task processing.",
    ],
  },
];

export default function Experiences() {
  const [activeId, setActiveId] = useState(experiences[0].id);
  const sectionRef = useRef(null);
  const panelRef = useRef(null);
  const activeExp = experiences.find((e) => e.id === activeId) || experiences[0];

  useGSAP(
    () => {
      animateSectionHeader(sectionRef.current);
    },
    { scope: sectionRef }
  );

  useGSAP(
    () => {
      if (!panelRef.current) return;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          panelRef.current,
          { y: 12, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.35, ease: "power3.out", clearProps: "transform" }
        );
      });
    },
    { dependencies: [activeId], scope: sectionRef }
  );

  return (
    <section
      id="experiences"
      ref={sectionRef}
      className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-24 border-t border-[#014ABA]/12"
    >
      {/* Section Header + Clean Tabs */}
      <div className="mb-10 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="max-w-2xl">
          <span
            data-anim="eyebrow"
            className="font-mono-tech text-xs uppercase tracking-widest font-semibold text-[#014ABA] block mb-3"
          >
            Professional Journey
          </span>
          <h2
            data-anim="heading"
            className="gsap-split font-display text-3xl md:text-4xl font-bold leading-tight mb-4 text-[#0B1A33]"
          >
            Experience &amp;{" "}
            <span className="font-serif-accent italic font-normal text-[#014ABA]">
              Engineering Impact
            </span>
          </h2>
          <p data-anim="lead" className="text-[#4D5E7A] text-sm sm:text-base leading-relaxed">
            A proven track record of building scalable REST APIs, asynchronous backend systems, and production AI workflows.
          </p>
        </div>

        {/* Clean Formal Tab Switcher */}
        <div
          role="tablist"
          aria-label="Work experience"
          className="inline-flex p-1.5 rounded-xl bg-white border border-[#014ABA]/15 self-start lg:self-auto"
        >
          {experiences.map((exp, idx) => {
            const isActive = exp.id === activeId;
            const num = String(idx + 1).padStart(2, "0");
            return (
              <button
                key={exp.id}
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveId(exp.id)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer whitespace-nowrap ${
                  isActive
                    ? "bg-[#014ABA] text-[#F8F3F0] shadow-sm"
                    : "text-[#4D5E7A] hover:text-[#0B1A33]"
                }`}
              >
                <span
                  className={`font-mono-tech text-[11px] ${
                    isActive ? "text-[#F8F3F0]/80" : "text-[#014ABA]"
                  }`}
                >
                  {num}
                </span>
                <span>{exp.tabLabel}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Experience Card */}
      <div
        ref={panelRef}
        className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 p-6 sm:p-8 lg:p-10 rounded-2xl bg-white border border-[#014ABA]/14"
      >
        {/* Left Column: Company & Role Metadata */}
        <div className="lg:col-span-4 space-y-4">
          {activeExp.logo && (
            <div
              className={`${activeExp.logoBoxClassName || "h-11 w-36"} flex items-center justify-center rounded-xl p-2 overflow-hidden ${activeExp.logoBg || "bg-[#0B1A33]"}`}
            >
              <img
                src={activeExp.logo}
                alt={`${activeExp.company} Logo`}
                className={`${activeExp.fillLogo ? "w-full h-full" : "h-full w-auto"} object-contain`}
              />
            </div>
          )}

          <span className="font-mono-tech inline-block px-3 py-1 bg-[#F8F3F0] border border-[#014ABA]/12 text-xs font-semibold text-[#014ABA] rounded-full">
            {activeExp.duration}
          </span>

          <h3 className="font-display text-xl sm:text-2xl font-bold text-[#0B1A33] leading-tight pt-1">
            {activeExp.company}
          </h3>

          <div className="flex flex-col gap-2 text-sm text-[#4D5E7A]">
            <div className="flex items-center gap-2">
              <FiBriefcase className="text-[#014ABA] shrink-0" />
              <span className="font-semibold text-[#0B1A33]">{activeExp.role}</span>
            </div>
            <div className="flex items-center gap-2">
              <FiMapPin className="text-[#014ABA] shrink-0" />
              <span>{activeExp.location}</span>
            </div>
          </div>

          <div className="pt-2">
            <a
              href={activeExp.website}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-[#014ABA] bg-[#F8F3F0] border border-[#014ABA]/20 rounded-lg hover:bg-[#014ABA] hover:text-[#F8F3F0] transition-colors"
            >
              Visit Website <FiExternalLink className="text-xs" />
            </a>
          </div>
        </div>

        {/* Right Column: Overview, Contributions & Stack */}
        <div className="lg:col-span-8 space-y-6">
          <p className="text-[#0B1A33] text-sm sm:text-base leading-relaxed font-medium">
            {activeExp.description}
          </p>

          <ul className="space-y-3">
            {activeExp.bullets.map((bullet, i) => (
              <li key={i} className="flex items-start gap-3 text-sm text-[#4D5E7A] leading-relaxed">
                <span className="font-mono-tech text-[11px] font-semibold text-[#014ABA] mt-0.5 shrink-0">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span>{bullet}</span>
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap gap-1.5 pt-4 border-t border-[#014ABA]/10">
            {activeExp.tags.map((tag) => (
              <span
                key={tag}
                className="font-mono-tech px-2.5 py-1 bg-[#F8F3F0] border border-[#014ABA]/10 text-[11px] text-[#0B1A33]/80 rounded-md font-medium"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

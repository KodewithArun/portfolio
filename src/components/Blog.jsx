import { useRef, useState } from "react";
import { FiArrowUpRight, FiCalendar } from "react-icons/fi";
import blogImg1 from "../assets/images/blog1.png";
import blogImg2 from "../assets/images/blog2.png";
import blogImg3 from "../assets/images/blog3.png";
import blogImg4 from "../assets/images/blog4.png";
import blogImg6 from "../assets/images/blog6.png";
import blogImg7 from "../assets/images/blog7.jpg";
import blogImg8 from "../assets/images/blog8.png";
import { gsap, useGSAP, animateSectionHeader, handleSpotlightMove } from "../lib/gsap";

const categories = ["All", "Achievement", "Data Analysis", "Machine Learning", "Model Context Protocol", "AI Engineering", "RAG"];

const posts = [
  {
    id: "b7",
    priority: 2,
    image: blogImg7,
    title: "Loop Engineering: The AI Skill Nobody Told You That You'd Need Next",
    excerpt:
      "Why the smartest people in AI just stopped writing prompts. From prompt to context, agent, and harness engineering — designing self-running systems that verify, reflect, and improve.",
    date: "Aug 3, 2026",
    category: "AI Engineering",
    source: "Medium",
    link: "https://medium.com/@contactwitharunlaudari/loop-engineering-the-ai-skill-nobody-told-you-that-youd-need-next-a05a5f07878c",
  },
  {
    id: "b8",
    priority: 3,
    image: blogImg8,
    title: "From RAG to LLM Wiki: Why Andrej Karpathy's Idea Could Change How AI Learns Forever",
    excerpt:
      "RAG answers 'what's relevant to this query.' The LLM Wiki pattern answers a deeper question: compiling structured knowledge instead of re-deriving it on every query.",
    date: "Jul 20, 2026",
    category: "RAG",
    source: "Medium",
    link: "https://medium.com/@contactwitharunlaudari/from-rag-to-llm-wiki-why-andrej-karpathys-idea-could-change-how-ai-learns-forever-9c9735cf8ac3",
  },
  {
    id: "b1",
    priority: 1,
    image: blogImg1,
    title: "Hackathon Winner — Led Team ByteForce to 1st Place",
    excerpt:
      "Led team ByteForce from Lumbini ICT College to victory at the 36-hour Hackathon Beta hosted by United Technical College, Bharatpur, securing 1st place among 10 teams.",
    date: "Dec 8, 2024",
    category: "Achievement",
    source: "Chitwan Post",
    link: "https://www.chitwanpost.com.np/20241208-12739",
  },
  {
    id: "b4",
    priority: 4,
    image: blogImg4,
    title: "MCP: The USB-C for AI — Why Models Needed a Standard Bridge to Real-World Context",
    excerpt:
      "LLMs solved intelligence. MCP solves access. A deep dive into why Model Context Protocol exists and how it gives models standardized, secure access to tools and data.",
    date: "Jun 28, 2026",
    category: "Model Context Protocol",
    source: "Medium",
    link: "https://medium.com/@contactwitharunlaudari/mcp-the-usb-c-for-ai-why-models-needed-a-standard-bridge-to-real-world-context-831638a5d877",
  },
  {
    id: "b6",
    priority: 5,
    image: blogImg6,
    title: "MCP Explained: The Universal Protocol Powering the Next Generation of AI Agents (2026 Edition)",
    excerpt:
      "How the Model Context Protocol (MCP) is standardizing connections between LLMs and external tools, data, and workflows — from architecture details to FastMCP examples.",
    date: "Jun 29, 2026",
    category: "Model Context Protocol",
    source: "Medium",
    link: "https://medium.com/@contactwitharunlaudari/mcp-explained-the-universal-protocol-powering-the-next-generation-of-ai-agents-2026-edition-89dc11cea9e3?sharedUserId=contactwitharunlaudari",
  },
  {
    id: "b2",
    priority: 6,
    image: blogImg2,
    title: "Beginner's Guide to Data Analysis: The Foundation of AI and ML",
    excerpt:
      "A comprehensive guide covering data types, the data analysis process, key concepts, and a practical roadmap based on hands-on work with Pandas, NumPy, and Kaggle datasets.",
    date: "Jan 3, 2026",
    category: "Data Analysis",
    source: "Medium",
    link: "https://medium.com/@contactwitharunlaudari/beginners-guide-to-data-analysis-the-foundation-of-ai-and-machine-learning-c49c440b4565",
  },
  {
    id: "b3",
    priority: 7,
    image: blogImg3,
    title: "The Ultimate Beginner's Guide to Machine Learning: From Pipeline to Advanced Concepts",
    excerpt:
      "A comprehensive theoretical guide covering the ML pipeline, regression vs classification, popular models, cross-validation, and evaluation metrics with real-world use cases.",
    date: "Jan 3, 2026",
    category: "Machine Learning",
    source: "Medium",
    link: "https://medium.com/@contactwitharunlaudari/the-ultimate-beginners-guide-to-machine-learning-from-pipeline-to-advanced-concepts-52bfb0ce175b",
  },
].sort((a, b) => a.priority - b.priority);

export default function Blog() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [page, setPage] = useState(1);
  const pageSize = 3;
  const filteredPosts = activeCategory === "All" ? posts : posts.filter((p) => p.category === activeCategory);
  const totalPages = Math.max(1, Math.ceil(filteredPosts.length / pageSize));
  const startIndex = (page - 1) * pageSize;
  const visiblePosts = filteredPosts.slice(startIndex, startIndex + pageSize);
  const sectionRef = useRef(null);
  const gridRef = useRef(null);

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
        const cards = gridRef.current.querySelectorAll("[data-blog-card]");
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
      id="blog"
      ref={sectionRef}
      className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-24 border-t border-[#014ABA]/12"
    >
      {/* Header */}
      <div className="mb-10 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="max-w-2xl">
          <span
            data-anim="eyebrow"
            className="font-mono-tech text-xs uppercase tracking-widest font-semibold text-[#014ABA] block mb-3"
          >
            Writing &amp; Publications
          </span>
          <h2
            data-anim="heading"
            className="gsap-split font-display text-3xl md:text-4xl font-bold leading-tight text-[#0B1A33] mb-3"
          >
            Insights &amp;{" "}
            <span className="font-serif-accent italic font-normal text-[#014ABA]">
              articles
            </span>
          </h2>
          <p data-anim="lead" className="text-[#4D5E7A] text-sm sm:text-base leading-relaxed">
            Technical deep dives, hackathon milestones, and practical guides on backend systems, data analysis, and AI engineering.
          </p>
        </div>

        <a
          data-anim="action"
          href="https://medium.com/@contactwitharunlaudari"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 self-start lg:self-auto px-4 py-2 rounded-lg bg-white border border-[#014ABA]/20 text-xs font-semibold text-[#014ABA] hover:bg-[#014ABA] hover:text-[#F8F3F0] transition-colors"
        >
          Follow on Medium
          <FiArrowUpRight className="text-sm" />
        </a>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap items-center gap-2 mb-10">
        {categories.map((cat) => (
          <button
            key={cat}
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

      {/* Uniform 3-Column Editorial Grid */}
      <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {visiblePosts.map((post) => (
          <a
            key={post.id}
            data-blog-card
            onMouseMove={handleSpotlightMove}
            href={post.link}
            target="_blank"
            rel="noopener noreferrer"
            className="spotlight-card group flex flex-col rounded-2xl border border-[#014ABA]/14 bg-white hover:border-[#014ABA]/40 hover:-translate-y-1 hover:shadow-[0_18px_40px_-22px_rgba(1,74,186,0.22)] transition-all duration-300 overflow-hidden"
          >
            <div className="relative w-full aspect-[16/10] overflow-hidden bg-[#EFE7E1]/60 border-b border-[#014ABA]/10">
              <img
                src={post.image}
                alt={post.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <span className="font-mono-tech absolute top-3 left-3 text-[10px] font-semibold uppercase tracking-wider text-[#014ABA] bg-[#F8F3F0]/95 backdrop-blur-sm border border-[#014ABA]/15 px-2.5 py-1 rounded-md shadow-sm">
                {post.category}
              </span>
            </div>

            <div className="flex flex-col flex-1 p-5 sm:p-6">
              <h3 className="font-display text-base sm:text-[17px] font-bold text-[#0B1A33] mb-2.5 group-hover:text-[#014ABA] transition-colors leading-snug line-clamp-2">
                {post.title}
              </h3>

              <p className="text-xs sm:text-sm text-[#4D5E7A] leading-relaxed mb-5 flex-1 line-clamp-3">
                {post.excerpt}
              </p>

              <div className="flex items-center justify-between pt-3.5 border-t border-[#014ABA]/10">
                <div className="font-mono-tech flex items-center gap-1.5 text-[11px] text-[#4D5E7A]">
                  <FiCalendar size={12} className="text-[#014ABA]" />
                  {post.date}
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#014ABA]">
                  {post.source}
                  <FiArrowUpRight size={13} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </span>
              </div>
            </div>
          </a>
        ))}
      </div>

      {filteredPosts.length === 0 && (
        <p className="text-center text-[#4D5E7A] mt-12">No posts in this category yet.</p>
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

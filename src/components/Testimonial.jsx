import { useRef } from "react";
import { FiStar } from "react-icons/fi";
import clientBala from "../assets/images/clientbalajoshi.png";
import inspiringlabLogo from "../assets/images/InspiringLab.png";
import elevatexCo from "../assets/images/elevatex-co.svg";
import { gsap, useGSAP, ScrollTrigger, animateSectionHeader } from "../lib/gsap";

const testimonials = [
  {
    id: "t1",
    name: "Bala Joshi",
    image: clientBala,
    role: "Namuna Bakery, Rijal Chowk, Bharatpur",
    category: "Client",
    rating: 5,
    quote:
      "Arun helped us by building a full stack e-commerce platform so we could sell our delicious baked goods online. The system is fast, secure, and easy to use. Highly recommended!",
  },
  {
    id: "t2",
    name: "Inspiring Lab",
    image: inspiringlabLogo,
    role: "AI/ML Intern",
    category: "Company",
    rating: 5,
    quote:
      "During his internship, Arun successfully developed and implemented advanced AI solutions involving Agentic AI, RAG architectures, and automation workflows. His technical competence, creativity, and commitment to excellence left a lasting positive impact on our organization.",
  },
  {
    id: "t3",
    name: "Elevate-X Innovation",
    image: elevatexCo,
    logoBg: "bg-white",
    role: "AI Engineer & Software Developer",
    category: "Company",
    rating: 5,
    quote:
      "Arun was a key part of our AI product work, contributing to everything from the enterprise LLM Wiki and semantic RAG pipelines to scalable APIs built with Django, DRF, Django Ninja, and FastAPI. He has a real talent for turning complex requirements into reliable, production-ready systems, and he made a lasting impact on our team.",
  },
];

export default function Testimonial() {
  const sectionRef = useRef(null);

  useGSAP(
    () => {
      animateSectionHeader(sectionRef.current);

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const cards = gsap.utils.toArray("[data-testimonial-card]");
        gsap.set(cards, { y: 20, opacity: 0 });
        ScrollTrigger.batch(cards, {
          start: "top 88%",
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, {
              y: 0,
              opacity: 1,
              duration: 0.6,
              stagger: 0.08,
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
      id="testimonials"
      ref={sectionRef}
      className="py-16 sm:py-24 bg-[#EFE7E1]/50 border-t border-[#014ABA]/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="mb-12 max-w-2xl">
          <span
            data-anim="eyebrow"
            className="font-mono-tech text-xs uppercase tracking-widest font-semibold text-[#014ABA] block mb-3"
          >
            Testimonials
          </span>
          <h2
            data-anim="heading"
            className="gsap-split font-display text-3xl md:text-4xl font-bold leading-tight text-[#0B1A33] mb-4"
          >
            Kind words from{" "}
            <span className="font-serif-accent italic font-normal text-[#014ABA]">
              clients, mentors, and collaborators
            </span>
          </h2>
          <p data-anim="lead" className="text-[#4D5E7A] text-sm sm:text-base max-w-xl leading-relaxed">
            Real feedback from people I&apos;ve worked with across companies, projects, and collaborations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div
              key={t.id}
              data-testimonial-card
              className="flex flex-col rounded-2xl bg-white border border-[#014ABA]/12 p-6 hover:border-[#014ABA]/30 transition-colors"
            >
              <div className="flex items-start gap-4 pb-4">
                {t.image && (
                  <div
                    className={`w-11 h-11 rounded-full ${t.logoBg || "bg-[#0B1A33]"} flex items-center justify-center overflow-hidden shrink-0 ${t.category === "Company" ? "p-1.5 border border-[#014ABA]/15" : ""
                      }`}
                  >
                    <img
                      src={t.image}
                      alt={t.name}
                      className={`w-full h-full ${t.category === "Company" ? "object-contain" : "object-cover"}`}
                    />
                  </div>
                )}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <p className="font-display text-sm font-bold text-[#0B1A33]">{t.name}</p>
                    <span className="font-mono-tech text-[10px] font-semibold uppercase tracking-wider text-[#014ABA] bg-[#014ABA]/8 px-2 py-0.5 rounded-full">
                      {t.category}
                    </span>
                  </div>
                  <p className="text-xs text-[#4D5E7A] truncate mt-0.5">{t.role}</p>
                  <div className="flex items-center gap-0.5 mt-1.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <FiStar
                        key={i}
                        size={12}
                        className={i < t.rating ? "text-amber-400 fill-amber-400" : "text-[#EFE7E1]"}
                      />
                    ))}
                  </div>
                </div>
              </div>

              <p className="text-sm text-[#4D5E7A] leading-relaxed pt-2 border-t border-[#014ABA]/8">
                &ldquo;{t.quote}&rdquo;
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

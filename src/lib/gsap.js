import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { ScrambleTextPlugin } from "gsap/ScrambleTextPlugin";

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText, ScrollToPlugin, ScrambleTextPlugin);

export { gsap, useGSAP, ScrollTrigger, SplitText, ScrollToPlugin, ScrambleTextPlugin };

/**
 * Updates CSS variables for mouse-tracking spotlight cards.
 */
export function handleSpotlightMove(e) {
  const card = e.currentTarget;
  const rect = card.getBoundingClientRect();
  card.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
  card.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
}

/**
 * Smoothly scrolls to a section by DOM id using GSAP ScrollToPlugin.
 * Falls back to instant scroll when prefers-reduced-motion is enabled.
 */
export function scrollToSection(id, offsetY = 84) {
  const target = document.getElementById(id);
  if (!target) return;

  const prefersReduced =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (prefersReduced) {
    target.scrollIntoView({ behavior: "auto" });
    return;
  }

  gsap.to(window, {
    duration: 0.85,
    scrollTo: { y: target, offsetY },
    ease: "power3.inOut",
  });
}

/**
 * Animates a section header (eyebrow, masked SplitText heading, and lead copy)
 * when it enters the viewport. Respects prefers-reduced-motion.
 */
export function animateSectionHeader(scopeEl) {
  if (!scopeEl) return;

  const mm = gsap.matchMedia();
  mm.add("(prefers-reduced-motion: no-preference)", () => {
    const eyebrow = scopeEl.querySelector("[data-anim='eyebrow']");
    const heading = scopeEl.querySelector("[data-anim='heading']");
    const lead = scopeEl.querySelector("[data-anim='lead']");
    const action = scopeEl.querySelector("[data-anim='action']");

    if (eyebrow) {
      gsap.from(eyebrow, {
        y: 12,
        opacity: 0,
        duration: 0.55,
        ease: "power3.out",
        scrollTrigger: {
          trigger: scopeEl,
          start: "top 86%",
          once: true,
        },
      });
    }

    if (heading) {
      document.fonts.ready.then(() => {
        if (!heading.isConnected) return;
        SplitText.create(heading, {
          type: "lines",
          mask: "lines",
          autoSplit: true,
          onSplit(self) {
            return gsap.from(self.lines, {
              yPercent: 108,
              opacity: 0,
              duration: 0.8,
              stagger: 0.08,
              ease: "power4.out",
              scrollTrigger: {
                trigger: heading,
                start: "top 86%",
                once: true,
              },
            });
          },
        });
      });
    }

    if (lead) {
      gsap.from(lead, {
        y: 16,
        opacity: 0,
        duration: 0.65,
        delay: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: scopeEl,
          start: "top 85%",
          once: true,
        },
      });
    }

    if (action) {
      gsap.from(action, {
        y: 12,
        opacity: 0,
        duration: 0.6,
        delay: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: scopeEl,
          start: "top 85%",
          once: true,
        },
      });
    }
  });

  return mm;
}

import { useState, useRef } from "react";
import { FiMail, FiMapPin, FiSend, FiCheckCircle, FiXCircle, FiCopy, FiCheck } from "react-icons/fi";
import { FaGithub, FaLinkedin, FaFacebook } from "react-icons/fa";
import emailjs from "@emailjs/browser";
import { gsap, useGSAP, animateSectionHeader } from "../lib/gsap";

export default function Contact() {
  const sectionRef = useRef(null);
  const formRef = useRef();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);
  const [copied, setCopied] = useState(false);

  useGSAP(
    () => {
      animateSectionHeader(sectionRef.current);

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-contact-panel]", {
          y: 20,
          opacity: 0,
          duration: 0.6,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: "[data-contact-grid]",
            start: "top 86%",
            once: true,
          },
        });
      });
    },
    { scope: sectionRef }
  );

  const copyEmail = () => {
    navigator.clipboard?.writeText("contactwitharunlaudari@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const sendEmail = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    emailjs
      .sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        formRef.current,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      )
      .then(
        () => {
          setSubmitStatus("success");
          setIsSubmitting(false);
          formRef.current.reset();

          setTimeout(() => {
            setSubmitStatus(null);
          }, 5000);
        },
        (error) => {
          console.error("EmailJS Error:", error.text);
          setSubmitStatus("error");
          setIsSubmitting(false);

          setTimeout(() => {
            setSubmitStatus(null);
          }, 5000);
        }
      );
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-24 border-t border-[#014ABA]/12"
    >
      <div className="mb-12 max-w-2xl">
        <span
          data-anim="eyebrow"
          className="font-mono-tech text-xs uppercase tracking-widest font-semibold text-[#014ABA] block mb-3"
        >
          Get in Touch
        </span>
        <h2
          data-anim="heading"
          className="gsap-split font-display text-3xl md:text-4xl font-bold leading-tight mb-4 text-[#0B1A33]"
        >
          Let&apos;s Build Something{" "}
          <span className="font-serif-accent italic font-normal text-[#014ABA]">
            Amazing Together
          </span>
        </h2>
        <p data-anim="lead" className="text-[#4D5E7A] text-sm sm:text-base leading-relaxed">
          Whether you have a project in mind, need technical consultation, or want to discuss new opportunities, feel free to reach out.
        </p>
      </div>

      <div data-contact-grid className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Clean White Contact Details Card */}
        <div data-contact-panel className="lg:col-span-5">
          <div className="h-full bg-white border border-[#014ABA]/14 rounded-2xl p-6 sm:p-8 lg:p-10 flex flex-col justify-between space-y-8">
            <div className="space-y-6">
              <h3 className="font-display text-xl font-bold text-[#0B1A33]">Contact Details</h3>

              <div className="space-y-5">
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 bg-[#014ABA]/8 rounded-xl flex items-center justify-center text-[#014ABA] shrink-0">
                    <FiMail className="text-lg" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-mono-tech text-[11px] text-[#4D5E7A] uppercase tracking-wider mb-1">
                      Email
                    </p>
                    <a
                      href="mailto:contactwitharunlaudari@gmail.com"
                      className="block text-sm sm:text-base font-semibold text-[#0B1A33] hover:text-[#014ABA] transition-colors break-all"
                    >
                      contactwitharunlaudari@gmail.com
                    </a>
                    <button
                      type="button"
                      onClick={copyEmail}
                      className="mt-1.5 inline-flex items-center gap-1.5 font-mono-tech text-[11px] text-[#014ABA] hover:underline cursor-pointer"
                    >
                      {copied ? <FiCheck className="text-xs" /> : <FiCopy className="text-xs" />}
                      {copied ? "Copied to clipboard" : "Copy email"}
                    </button>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 bg-[#014ABA]/8 rounded-xl flex items-center justify-center text-[#014ABA] shrink-0">
                    <FiMapPin className="text-lg" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-mono-tech text-[11px] text-[#4D5E7A] uppercase tracking-wider mb-1">
                      Location
                    </p>
                    <p className="text-sm sm:text-base font-semibold text-[#0B1A33]">
                      Kathmandu, Nepal
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-[#014ABA]/12">
              <h4 className="font-display text-base font-bold text-[#0B1A33] mb-4">Social Profiles</h4>
              <div className="flex flex-wrap gap-3">
                <a
                  href="https://github.com/KodewithArun"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="w-10 h-10 rounded-lg bg-[#F8F3F0] border border-[#014ABA]/15 flex items-center justify-center text-[#0B1A33] hover:bg-[#014ABA] hover:text-[#F8F3F0] transition-colors"
                >
                  <FaGithub className="text-lg" />
                </a>
                <a
                  href="https://www.linkedin.com/in/arun-pandey-laudari-214a9832a"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="w-10 h-10 rounded-lg bg-[#F8F3F0] border border-[#014ABA]/15 flex items-center justify-center text-[#0B1A33] hover:bg-[#014ABA] hover:text-[#F8F3F0] transition-colors"
                >
                  <FaLinkedin className="text-lg" />
                </a>
                <a
                  href="https://www.facebook.com/p/Arun-Pandey-Laudari-100035424161345/?locale=cx_PH"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="w-10 h-10 rounded-lg bg-[#F8F3F0] border border-[#014ABA]/15 flex items-center justify-center text-[#0B1A33] hover:bg-[#014ABA] hover:text-[#F8F3F0] transition-colors"
                >
                  <FaFacebook className="text-lg" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div data-contact-panel className="lg:col-span-7">
          <form
            ref={formRef}
            className="bg-white border border-[#014ABA]/14 rounded-2xl p-6 sm:p-8 lg:p-10"
            onSubmit={sendEmail}
          >
            {submitStatus === "success" && (
              <div className="mb-6 p-4 rounded-xl bg-emerald-50 text-emerald-700 flex items-center gap-3 border border-emerald-200">
                <FiCheckCircle className="text-xl shrink-0" />
                <p className="text-sm font-medium">Message sent successfully! I&apos;ll get back to you soon.</p>
              </div>
            )}

            {submitStatus === "error" && (
              <div className="mb-6 p-4 rounded-xl bg-red-50 text-red-700 flex items-center gap-3 border border-red-200">
                <FiXCircle className="text-xl shrink-0" />
                <p className="text-sm font-medium">Oops! Something went wrong. Please try again later.</p>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
              <div className="space-y-2">
                <label
                  htmlFor="name"
                  className="font-mono-tech text-xs font-semibold text-[#0B1A33] uppercase tracking-wider"
                >
                  Full Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="user_name"
                  placeholder="John Doe"
                  className="w-full bg-[#F8F3F0]/70 border border-[#014ABA]/18 rounded-xl px-4 py-3 text-sm text-[#0B1A33] placeholder:text-[#4D5E7A]/60 focus:outline-none focus:ring-2 focus:ring-[#014ABA] focus:border-transparent transition-all"
                  required
                />
              </div>
              <div className="space-y-2">
                <label
                  htmlFor="email"
                  className="font-mono-tech text-xs font-semibold text-[#0B1A33] uppercase tracking-wider"
                >
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="user_email"
                  placeholder="john@example.com"
                  className="w-full bg-[#F8F3F0]/70 border border-[#014ABA]/18 rounded-xl px-4 py-3 text-sm text-[#0B1A33] placeholder:text-[#4D5E7A]/60 focus:outline-none focus:ring-2 focus:ring-[#014ABA] focus:border-transparent transition-all"
                  required
                />
              </div>
            </div>

            <div className="space-y-2 mb-5">
              <label
                htmlFor="subject"
                className="font-mono-tech text-xs font-semibold text-[#0B1A33] uppercase tracking-wider"
              >
                Subject
              </label>
              <input
                type="text"
                id="subject"
                name="subject"
                placeholder="How can I help you?"
                className="w-full bg-[#F8F3F0]/70 border border-[#014ABA]/18 rounded-xl px-4 py-3 text-sm text-[#0B1A33] placeholder:text-[#4D5E7A]/60 focus:outline-none focus:ring-2 focus:ring-[#014ABA] focus:border-transparent transition-all"
                required
              />
            </div>

            <div className="space-y-2 mb-7">
              <label
                htmlFor="message"
                className="font-mono-tech text-xs font-semibold text-[#0B1A33] uppercase tracking-wider"
              >
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows="5"
                placeholder="Tell me about your project..."
                className="w-full bg-[#F8F3F0]/70 border border-[#014ABA]/18 rounded-xl px-4 py-3 text-sm text-[#0B1A33] placeholder:text-[#4D5E7A]/60 focus:outline-none focus:ring-2 focus:ring-[#014ABA] focus:border-transparent transition-all resize-none"
                required
              ></textarea>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className={`w-full sm:w-auto inline-flex items-center justify-center gap-2 text-[#F8F3F0] px-7 py-3.5 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${isSubmitting ? "bg-[#4D5E7A] cursor-not-allowed" : "bg-[#014ABA] hover:bg-[#013385]"
                }`}
            >
              {isSubmitting ? (
                <div className="w-5 h-5 border-2 border-[#F8F3F0] border-t-transparent rounded-full animate-spin"></div>
              ) : (
                <FiSend className="text-base" />
              )}
              {isSubmitting ? "Sending..." : "Send Message"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

import { useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";

export default function HeroSection() {
  const { t } = useTranslation();
  const parallaxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (parallaxRef.current) {
        const scrollY = window.scrollY;
        parallaxRef.current.style.transform = `translateY(${scrollY * 0.35}px)`;
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleReserve = () => {
    const el = document.querySelector("#contact");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const handleMenu = () => {
    const el = document.querySelector("#drinks");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="hero" className="relative w-full overflow-hidden" style={{ height: "100vh", minHeight: "700px" }}>
      {/* Background photo with parallax */}
      <div className="absolute inset-0 overflow-hidden">
        <div ref={parallaxRef} className="absolute inset-0" style={{ top: "-15%", bottom: "-15%" }}>
          <img
            src="/assets/img_4119_2.jpg"
            alt="Бюргер интерьер — массивный дуб и теплый свет"
            className="w-full h-full object-cover object-center"
          />
        </div>
        {/* Refined vignette for balanced contrast */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/25 to-transparent" />
        {/* Stronger softening overlay for the bright chandeliers in the top-right */}
        <div className="absolute inset-0 bg-gradient-to-bl from-black/65 via-transparent to-transparent pointer-events-none" />
      </div>

      {/* Architectural beam overlay — made even more subtle (2% opacity) */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-[38%] w-px h-full bg-white/[0.02]" />
        <div className="absolute top-0 left-[62%] w-px h-full bg-white/[0.02]" />
        <div className="absolute top-[30%] left-0 right-0 h-px bg-white/[0.02]" />
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col justify-center px-8 md:px-16 lg:px-24 max-w-[1400px] mx-auto">
        <div className="max-w-[700px]">
          {/* Label */}
          <div className="flex items-center gap-3 mb-8">
            <span className="w-8 h-px bg-[#B87333]" />
            <span
              className="text-[#B87333] text-xs tracking-[0.25em] uppercase font-medium"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              {t("hero.label")}
            </span>
          </div>

          {/* Headline */}
          <h1
            className="text-[#FAF8F5] leading-[1.1] mb-6 drop-shadow-[0_2px_10px_rgba(0,0,0,0.3)]"
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "clamp(52px, 7vw, 88px)",
              fontWeight: 500,
            }}
          >
            {t("hero.title_1")}
            <br />
            <em>{t("hero.title_2")}</em>
          </h1>

          {/* Subheadline */}
          <p
            className="text-[#FAF8F5]/90 text-lg leading-relaxed mb-10 max-w-[540px] drop-shadow-[0_1px_5px_rgba(0,0,0,0.2)]"
            style={{ fontFamily: "'Inter', sans-serif", fontWeight: 300 }}
          >
            {t("hero.subtitle")}
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={handleReserve}
              className="min-w-[220px] px-8 py-4 bg-[#B87333] text-white text-sm font-medium tracking-wide rounded-md hover:bg-[#a06828] transition-all duration-300 cursor-pointer whitespace-nowrap"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              {t("hero.cta_reserve")}
            </button>
            <button
              onClick={handleMenu}
              className="min-w-[220px] px-8 py-4 border border-[#FAF8F5]/50 text-[#FAF8F5] text-sm font-medium tracking-wide rounded-md hover:border-[#FAF8F5] hover:bg-white/10 transition-all duration-300 cursor-pointer whitespace-nowrap"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              {t("hero.cta_explore")}
            </button>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10">
        <span
          className="text-[#FAF8F5]/50 text-[10px] tracking-[0.2em] uppercase"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          {t("hero.scroll")}
        </span>
        <div className="w-px h-10 bg-gradient-to-b from-[#B87333] to-transparent animate-pulse" />
      </div>
    </section>
  );
}

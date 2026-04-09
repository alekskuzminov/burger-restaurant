import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";

export default function AtmosphereSection() {
  const { t } = useTranslation();
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  const atmosphereImages = [
    {
      src: "/warmth_in_every_detail/main_home.jpg",
      alt: "Brauhaus main hall — arched walls and warm amber light",
      caption: t("atmosphere.captions.hall"),
    },
    {
      src: "/warmth_in_every_detail/legacy_and_craftsmanship.jpg",
      alt: "Brauhaus staircase — hand-crafted wooden balusters",
      caption: t("atmosphere.captions.heritage"),
    },
    {
      src: "/warmth_in_every_detail/evening_service.jpg",
      alt: "Table setting — white plates and linen napkins",
      caption: t("atmosphere.captions.set"),
    },
    {
      src: "/warmth_in_every_detail/architectural_soul.jpg",
      alt: "Architectural detail — wooden beams and arched alcove",
      caption: t("atmosphere.captions.soul"),
    },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="atmosphere" ref={ref} className="bg-cream py-24 px-6 md:px-10">
      <div className="max-w-[1400px] mx-auto">
        {/* Header */}
        <div
          className={`mb-16 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <div className="flex items-center gap-3 mb-5">
            <span className="w-2 h-2 rounded-full bg-copper" />
            <span className="text-copper text-xs tracking-[0.25em] uppercase">
              {t("atmosphere.label")}
            </span>
          </div>
          <h2
            className="font-serif text-dark max-w-[520px]"
            style={{
              fontSize: "clamp(36px, 4.5vw, 56px)",
              fontWeight: 500,
              lineHeight: 1.15,
            }}
          >
            {t("atmosphere.title")}
          </h2>
        </div>

        {/* Asymmetric photo grid */}
        <div className="grid grid-cols-1 lg:grid-cols-[2fr_1.6fr_1.2fr] gap-5 items-start">
          {/* Column 1 — tall portrait */}
          <div
            className={`relative overflow-hidden rounded-lg transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
            style={{ transitionDelay: "100ms", height: "680px" }}
          >
            <img
              src={atmosphereImages[0].src}
              alt={atmosphereImages[0].alt}
              loading="lazy"
              className="w-full h-full object-cover object-top hover:scale-[1.03] transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-dark/40 to-transparent" />
            <span className="absolute bottom-5 left-5 text-white/80 text-xs tracking-[0.15em] uppercase">
              {atmosphereImages[0].caption}
            </span>
          </div>

          {/* Column 2 — two stacked */}
          <div className="flex flex-col gap-5">
            {[atmosphereImages[1], atmosphereImages[2]].map((img, i) => (
              <div
                key={img.caption}
                className={`relative overflow-hidden rounded-lg transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
                style={{ transitionDelay: `${(i + 1) * 150 + 100}ms`, height: "320px" }}
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  className="w-full h-full object-cover object-top hover:scale-[1.03] transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark/35 to-transparent" />
                <span className="absolute bottom-4 left-4 text-white/80 text-xs tracking-[0.15em] uppercase">
                  {img.caption}
                </span>
              </div>
            ))}
          </div>

          {/* Column 3 — medium portrait + text */}
          <div className="flex flex-col gap-8">
            <div
              className={`relative overflow-hidden rounded-lg transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
              style={{ transitionDelay: "450ms", height: "420px" }}
            >
              <img
                src={atmosphereImages[3].src}
                alt={atmosphereImages[3].alt}
                loading="lazy"
                className="w-full h-full object-cover object-top hover:scale-[1.03] transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark/35 to-transparent" />
              <span className="absolute bottom-4 left-4 text-white/80 text-xs tracking-[0.15em] uppercase">
                {atmosphereImages[3].caption}
              </span>
            </div>

            {/* Text block */}
            <div
              className={`transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
              style={{ transitionDelay: "550ms" }}
            >
              <p
                className="text-[#666] text-base leading-[1.8] mb-5"
                style={{ fontWeight: 300 }}
              >
                {t("atmosphere.text")}
              </p>
              <button
                onClick={() => {
                  const el = document.querySelector("#gallery");
                  if (el) el.scrollIntoView({ behavior: "smooth" });
                }}
                className="flex items-center gap-2 text-copper text-sm font-medium tracking-wide cursor-pointer whitespace-nowrap group"
              >
                {t("atmosphere.more")}
                <i className="ri-arrow-right-line transition-transform duration-200 group-hover:translate-x-1" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

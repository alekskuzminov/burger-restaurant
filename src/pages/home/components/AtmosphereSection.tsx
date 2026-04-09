import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";

export default function AtmosphereSection() {
  const { t } = useTranslation();
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  const atmosphereImages = [
    {
      src: "https://readdy.ai/api/search-image?query=European%20brauhaus%20interior%20wide%20hall%20view%2C%20solid%20dark%20wooden%20tables%20set%20with%20white%20plates%20and%20wine%20glasses%2C%20cream%20arched%20walls%2C%20warm%20amber%20pendant%20lights%2C%20traditional%20wooden%20chairs%2C%20architectural%20photography%2C%20editorial%20hospitality%2C%20soft%20warm%20tones%2C%20no%20people&width=800&height=1100&seq=atm001&orientation=portrait",
      alt: "Brauhaus main hall — arched walls and warm amber light",
      caption: t("atmosphere.captions.hall"),
    },
    {
      src: "https://readdy.ai/api/search-image?query=German%20wirtshaus%20wooden%20staircase%20with%20turned%20balusters%2C%20dark%20oak%20handrail%2C%20cream%20plaster%20walls%2C%20warm%20interior%20lighting%2C%20architectural%20detail%2C%20traditional%20European%20restaurant%2C%20editorial%20photography&width=700&height=520&seq=atm002&orientation=landscape",
      alt: "Brauhaus staircase — hand-crafted wooden balusters",
      caption: t("atmosphere.captions.heritage"),
    },
    {
      src: "https://readdy.ai/api/search-image?query=traditional%20European%20restaurant%20table%20setting%20close%20up%2C%20white%20ceramic%20plates%2C%20folded%20linen%20napkins%2C%20wine%20glasses%2C%20wooden%20table%20surface%2C%20warm%20candlelight%2C%20intimate%20dining%20atmosphere%2C%20editorial%20food%20photography&width=700&height=520&seq=atm003&orientation=landscape",
      alt: "Table setting — white plates and linen napkins",
      caption: t("atmosphere.captions.set"),
    },
    {
      src: "https://readdy.ai/api/search-image?query=brauhaus%20interior%20architectural%20detail%2C%20wooden%20beam%20ceiling%20with%20warm%20pendant%20lights%2C%20cream%20plaster%20arched%20alcove%2C%20antler%20wall%20decoration%2C%20amber%20glow%2C%20traditional%20European%20pub%20atmosphere%2C%20editorial%20photography&width=600&height=700&seq=atm004&orientation=portrait",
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
    <section id="atmosphere" ref={ref} className="bg-[#FAF8F5] py-24 px-6 md:px-10">
      <div className="max-w-[1400px] mx-auto">
        {/* Header */}
        <div
          className={`mb-16 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <div className="flex items-center gap-3 mb-5">
            <span className="w-2 h-2 rounded-full bg-[#B87333]" />
            <span
              className="text-[#B87333] text-xs tracking-[0.25em] uppercase"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              {t("atmosphere.label")}
            </span>
          </div>
          <h2
            className="text-[#1A1A1A] max-w-[520px]"
            style={{
              fontFamily: "'Cormorant Garamond', serif",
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
              className="w-full h-full object-cover object-top hover:scale-[1.03] transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A]/40 to-transparent" />
            <span
              className="absolute bottom-5 left-5 text-white/80 text-xs tracking-[0.15em] uppercase"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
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
                  className="w-full h-full object-cover object-top hover:scale-[1.03] transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A]/35 to-transparent" />
                <span
                  className="absolute bottom-4 left-4 text-white/80 text-xs tracking-[0.15em] uppercase"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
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
                className="w-full h-full object-cover object-top hover:scale-[1.03] transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A]/35 to-transparent" />
              <span
                className="absolute bottom-4 left-4 text-white/80 text-xs tracking-[0.15em] uppercase"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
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
                style={{ fontFamily: "'Inter', sans-serif", fontWeight: 300 }}
              >
                {t("atmosphere.text")}
              </p>
              <button
                onClick={() => {
                  const el = document.querySelector("#gallery");
                  if (el) el.scrollIntoView({ behavior: "smooth" });
                }}
                className="flex items-center gap-2 text-[#B87333] text-sm font-medium tracking-wide cursor-pointer whitespace-nowrap group"
                style={{ fontFamily: "'Inter', sans-serif" }}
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

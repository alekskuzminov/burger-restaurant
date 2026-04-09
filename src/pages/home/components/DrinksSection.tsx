import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";

const beers = [
  {
    name: "Bavarian Lager",
    style: "Helles · 4.8% ABV",
    desc: "Crisp, golden, and refreshingly clean. Brewed in the classic Munich tradition with noble Hallertau hops and soft Bavarian water.",
    src: "https://readdy.ai/api/search-image?query=golden%20Bavarian%20lager%20beer%20in%20traditional%20German%20glass%20mug%2C%20amber%20liquid%20with%20white%20foam%20head%2C%20dark%20moody%20bar%20background%20with%20warm%20amber%20backlighting%2C%20premium%20craft%20beer%20photography%2C%20editorial%20style&width=600&height=600&seq=beer001&orientation=squarish",
  },
  {
    name: "Seasonal Draft",
    style: "Märzen · 5.6% ABV",
    desc: "Rich amber malt character with a smooth, toasty finish. Our seasonal rotating draft celebrates the best of European brewing heritage.",
    src: "https://readdy.ai/api/search-image?query=amber%20M%C3%A4rzen%20beer%20in%20tall%20pilsner%20glass%2C%20rich%20copper%20color%2C%20creamy%20foam%2C%20dark%20premium%20bar%20background%2C%20warm%20amber%20light%2C%20craft%20beer%20editorial%20photography%2C%20moody%20atmosphere&width=600&height=600&seq=beer002&orientation=squarish",
  },
  {
    name: "Classic Pilsner",
    style: "Pilsner · 4.4% ABV",
    desc: "Bright, hoppy, and elegantly bitter. A faithful interpretation of the Bohemian original — light in body, long in finish.",
    src: "https://readdy.ai/api/search-image?query=classic%20Czech%20pilsner%20beer%20in%20tall%20glass%2C%20pale%20golden%20color%2C%20fine%20white%20foam%2C%20dark%20background%20with%20copper%20warm%20light%2C%20premium%20beer%20photography%2C%20editorial%20hospitality%20style&width=600&height=600&seq=beer003&orientation=squarish",
  },
];

const menuHighlights = [
  { label: "Weissbier", note: "Wheat · 5.1%" },
  { label: "Dunkel", note: "Dark Lager · 5.3%" },
  { label: "Bock", note: "Strong · 6.8%" },
  { label: "Radler", note: "Lemon Mix · 2.5%" },
  { label: "Alkoholfrei", note: "Non-Alcoholic" },
  { label: "House Wine", note: "Red & White" },
];

export default function DrinksSection() {
  const { t } = useTranslation();
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="drinks" ref={ref} className="bg-[#1A1A1A] py-28 px-6 md:px-10">
      <div className="max-w-[1300px] mx-auto">
        {/* Header */}
        <div
          className={`text-center mb-20 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <div className="flex items-center justify-center gap-4 mb-6">
            <span className="w-12 h-px bg-[#B87333]" />
            <span
              className="text-[#B87333] text-xs tracking-[0.25em] uppercase"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              {t("drinks.label")}
            </span>
            <span className="w-12 h-px bg-[#B87333]" />
          </div>
          <h2
            className="text-[#FAF8F5] mb-5"
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "clamp(40px, 5.5vw, 68px)",
              fontWeight: 500,
              lineHeight: 1.1,
            }}
          >
            {t("drinks.title")}
          </h2>
          <p
            className="text-[#FAF8F5]/55 text-lg max-w-[520px] mx-auto"
            style={{ fontFamily: "'Inter', sans-serif", fontWeight: 300 }}
          >
            {t("drinks.subtitle")}
          </p>
        </div>

        {/* Beer cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {beers.map((beer, i) => (
            <div
              key={beer.name}
              className={`group transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
              style={{ transitionDelay: `${i * 130 + 200}ms` }}
            >
              {/* Image */}
              <div className="relative overflow-hidden rounded-lg mb-6" style={{ height: "280px" }}>
                <img
                  src={beer.src}
                  alt={beer.name}
                  className="w-full h-full object-cover object-center group-hover:scale-[1.04] transition-transform duration-700"
                />
                <div className="absolute inset-0 border border-[#B87333]/30 rounded-lg pointer-events-none" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A]/60 to-transparent" />
              </div>
              {/* Text */}
              <div className="px-1">
                <span
                  className="text-[#B87333] text-xs tracking-[0.2em] uppercase mb-2 block"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  {beer.style}
                </span>
                <h3
                  className="text-[#FAF8F5] text-2xl mb-3 font-medium"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  {beer.name}
                </h3>
                <p
                  className="text-[#FAF8F5]/50 text-sm leading-relaxed"
                  style={{ fontFamily: "'Inter', sans-serif", fontWeight: 300 }}
                >
                  {beer.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Menu highlights row */}
        <div
          className={`border-t border-white/10 pt-12 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
          style={{ transitionDelay: "600ms" }}
        >
          <p
            className="text-[#FAF8F5]/40 text-xs tracking-[0.2em] uppercase mb-8 text-center"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            {t("drinks.also")}
          </p>
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {menuHighlights.map((item) => (
              <div
                key={item.label}
                className="flex items-center gap-3 px-5 py-3 border border-white/10 rounded-full hover:border-[#B87333]/50 transition-colors duration-200"
              >
                <span
                  className="text-[#FAF8F5] text-sm font-medium"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  {item.label}
                </span>
                <span className="w-px h-3 bg-white/20" />
                <span
                  className="text-[#FAF8F5]/45 text-xs"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  {item.note}
                </span>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="text-center">
            <button
              onClick={() => {
                const el = document.querySelector("#contact");
                if (el) el.scrollIntoView({ behavior: "smooth" });
              }}
              className="px-10 py-4 bg-[#B87333] text-white text-sm font-medium tracking-wide rounded-md hover:bg-[#a06828] transition-all duration-300 cursor-pointer whitespace-nowrap"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              {t("drinks.cta")}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

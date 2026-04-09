import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";

const beers = [
  {
    name: "Bavarian Lager",
    style: "Helles · 4.8% ABV",
    desc: "Crisp, golden, and refreshingly clean. Brewed in the classic Munich tradition with noble Hallertau hops and soft Bavarian water.",
    src: "/from_tap_to_table/bavarian_lager.jpg",
  },
  {
    name: "Seasonal Draft",
    style: "Märzen · 5.6% ABV",
    desc: "Rich amber malt character with a smooth, toasty finish. Our seasonal rotating draft celebrates the best of European brewing heritage.",
    src: "/from_tap_to_table/seasonal_draft.jpg",
  },
  {
    name: "Classic Pilsner",
    style: "Pilsner · 4.4% ABV",
    desc: "Bright, hoppy, and elegantly bitter. A faithful interpretation of the Bohemian original — light in body, long in finish.",
    src: "/from_tap_to_table/classic_pilsner.jpg",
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
    <section id="drinks" ref={ref} className="bg-dark py-28 px-6 md:px-10">
      <div className="max-w-[1300px] mx-auto">
        {/* Header */}
        <div
          className={`text-center mb-20 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <div className="flex items-center justify-center gap-4 mb-6">
            <span className="w-12 h-px bg-copper" />
            <span className="text-copper text-xs tracking-[0.25em] uppercase">
              {t("drinks.label")}
            </span>
            <span className="w-12 h-px bg-copper" />
          </div>
          <h2
            className="font-serif text-cream mb-5"
            style={{
              fontSize: "clamp(40px, 5.5vw, 68px)",
              fontWeight: 500,
              lineHeight: 1.1,
            }}
          >
            {t("drinks.title")}
          </h2>
          <p
            className="text-cream/55 text-lg max-w-[520px] mx-auto"
            style={{ fontWeight: 300 }}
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
                  loading="lazy"
                  className="w-full h-full object-cover object-center group-hover:scale-[1.04] transition-transform duration-700"
                />
                <div className="absolute inset-0 border border-copper/30 rounded-lg pointer-events-none" />
                <div className="absolute inset-0 bg-gradient-to-t from-dark/60 to-transparent" />
              </div>
              {/* Text */}
              <div className="px-1">
                <span className="text-copper text-xs tracking-[0.2em] uppercase mb-2 block">
                  {beer.style}
                </span>
                <h3 className="font-display text-cream text-2xl mb-3 font-medium">
                  {beer.name}
                </h3>
                <p
                  className="text-cream/50 text-sm leading-relaxed"
                  style={{ fontWeight: 300 }}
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
          <p className="text-cream/40 text-xs tracking-[0.2em] uppercase mb-8 text-center">
            {t("drinks.also")}
          </p>
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {menuHighlights.map((item) => (
              <div
                key={item.label}
                className="flex items-center gap-3 px-5 py-3 border border-white/10 rounded-full hover:border-copper/50 transition-colors duration-200"
              >
                <span className="text-cream text-sm font-medium">
                  {item.label}
                </span>
                <span className="w-px h-3 bg-white/20" />
                <span className="text-cream/45 text-xs">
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
              className="px-10 py-4 bg-copper text-white text-sm font-medium tracking-wide rounded-md hover:bg-copper-dark transition-all duration-300 cursor-pointer whitespace-nowrap"
            >
              {t("drinks.cta")}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

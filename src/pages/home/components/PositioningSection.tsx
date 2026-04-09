import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";

export default function PositioningSection() {
  const { t } = useTranslation();
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  const pillars = [
    {
      icon: "ri-building-2-line",
      title: t("positioning.pillars.heritage.title"),
      desc: t("positioning.pillars.heritage.desc"),
    },
    {
      icon: "ri-goblet-line",
      title: t("positioning.pillars.craft.title"),
      desc: t("positioning.pillars.craft.desc"),
    },
    {
      icon: "ri-restaurant-line",
      title: t("positioning.pillars.kitchen.title"),
      desc: t("positioning.pillars.kitchen.desc"),
    },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      className="bg-[#FAF8F5] py-28 px-6 md:px-10"
    >
      <div className="max-w-[1200px] mx-auto">
        {/* Top label + headline */}
        <div
          className={`text-center mb-20 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <div className="flex items-center justify-center gap-4 mb-6">
            <span className="w-12 h-px bg-[#B87333]" />
            <span
              className="text-[#B87333] text-xs tracking-[0.25em] uppercase"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              {t("positioning.label")}
            </span>
            <span className="w-12 h-px bg-[#B87333]" />
          </div>
          <h2
            className="text-[#1A1A1A] mb-8"
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "clamp(38px, 5vw, 60px)",
              fontWeight: 500,
              lineHeight: 1.15,
            }}
          >
            {t("positioning.title")}
          </h2>
          <div className="max-w-[750px] mx-auto">
            <p
              className="text-[#555] text-lg leading-[1.85] mb-6"
              style={{ fontFamily: "'Inter', sans-serif", fontWeight: 300 }}
            >
              {t("positioning.text_1")}
            </p>
            <p
              className="text-[#555] text-lg leading-[1.85]"
              style={{ fontFamily: "'Inter', sans-serif", fontWeight: 300 }}
            >
              {t("positioning.text_2")}
            </p>
          </div>
        </div>

        {/* Three pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {pillars.map((p, i) => (
            <div
              key={p.title}
              className={`flex flex-col items-start transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
              style={{ transitionDelay: `${i * 120 + 200}ms` }}
            >
              <div className="w-12 h-12 flex items-center justify-center mb-5">
                <i className={`${p.icon} text-[#B87333] text-2xl`} />
              </div>
              <div className="w-8 h-px bg-[#B87333] mb-5" />
              <h3
                className="text-[#1A1A1A] text-xl mb-3 font-medium"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                {p.title}
              </h3>
              <p
                className="text-[#666] text-base leading-relaxed"
                style={{ fontFamily: "'Inter', sans-serif", fontWeight: 300 }}
              >
                {p.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

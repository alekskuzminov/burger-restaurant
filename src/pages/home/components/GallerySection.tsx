import { useEffect, useRef, useState } from "react";

const galleryImages = [
  {
    src: "https://readdy.ai/api/search-image?query=European%20brauhaus%20wide%20panoramic%20dining%20hall%2C%20wooden%20beam%20ceiling%2C%20cream%20arched%20walls%2C%20warm%20amber%20pendant%20lights%2C%20solid%20oak%20tables%20set%20for%20dinner%2C%20no%20people%2C%20architectural%20editorial%20photography&width=820&height=680&seq=gal001&orientation=landscape",
    alt: "Brauhaus main dining hall panoramic view",
  },
  {
    src: "https://readdy.ai/api/search-image?query=traditional%20German%20wirtshaus%20bar%20counter%2C%20wooden%20bar%20top%2C%20beer%20taps%2C%20bottles%20on%20shelves%2C%20warm%20amber%20backlighting%2C%20dark%20wood%20paneling%2C%20editorial%20hospitality%20photography&width=520&height=680&seq=gal002&orientation=portrait",
    alt: "Brauhaus bar counter with beer taps",
  },
  {
    src: "https://readdy.ai/api/search-image?query=European%20restaurant%20arched%20alcove%20interior%2C%20cream%20plaster%20walls%2C%20antler%20wall%20decoration%2C%20wooden%20chairs%20and%20tables%2C%20warm%20candlelight%2C%20intimate%20dining%20nook%2C%20editorial%20photography&width=520&height=680&seq=gal003&orientation=portrait",
    alt: "Intimate arched alcove dining area",
  },
  {
    src: "https://readdy.ai/api/search-image?query=brauhaus%20wooden%20ceiling%20beams%20close%20up%20architectural%20detail%2C%20warm%20amber%20pendant%20light%20fixture%2C%20cream%20plaster%20ceiling%2C%20traditional%20European%20restaurant%20interior%2C%20editorial%20photography&width=820&height=520&seq=gal004&orientation=landscape",
    alt: "Wooden beam ceiling architectural detail",
  },
  {
    src: "https://readdy.ai/api/search-image?query=traditional%20European%20restaurant%20window%20with%20amber%20stained%20glass%2C%20warm%20light%20filtering%20through%2C%20wooden%20frame%2C%20cream%20plaster%20wall%2C%20cozy%20brauhaus%20atmosphere%2C%20editorial%20photography&width=520&height=520&seq=gal005&orientation=squarish",
    alt: "Amber stained glass window",
  },
  {
    src: "https://readdy.ai/api/search-image?query=German%20brauhaus%20upper%20level%20mezzanine%2C%20wooden%20balustrade%20with%20turned%20spindles%2C%20warm%20interior%20lighting%2C%20cream%20walls%2C%20traditional%20architecture%2C%20editorial%20hospitality%20photography&width=520&height=520&seq=gal006&orientation=squarish",
    alt: "Mezzanine level with wooden balustrade",
  },
];

export default function GallerySection() {
  const { t } = useTranslation();
  const ref = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [counter, setCounter] = useState(1);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const handleScroll = () => {
      const progress = el.scrollLeft / (el.scrollWidth - el.clientWidth);
      setCounter(Math.round(progress * (galleryImages.length - 1)) + 1);
    };
    el.addEventListener("scroll", handleScroll);
    return () => el.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section id="gallery" ref={ref} className="bg-[#FAF8F5] py-24 overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 mb-12">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <div
            className={`transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
          >
            <div className="flex items-center gap-3 mb-5">
              <span className="w-2 h-2 rounded-full bg-[#B87333]" />
              <span
                className="text-[#B87333] text-xs tracking-[0.25em] uppercase"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                {t("gallery.label")}
              </span>
            </div>
            <h2
              className="text-[#1A1A1A]"
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "clamp(34px, 4vw, 52px)",
                fontWeight: 500,
                lineHeight: 1.15,
              }}
            >
              {t("gallery.title")}
              <br />
              <em>{t("gallery.italic")}</em>
            </h2>
          </div>
          <div
            className={`flex items-center gap-3 transition-all duration-700 ${visible ? "opacity-100" : "opacity-0"}`}
            style={{ transitionDelay: "200ms" }}
          >
            <span
              className="text-[#B87333] text-2xl font-medium"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              {String(counter).padStart(2, "0")}
            </span>
            <span className="text-[#1A1A1A]/25 text-sm" style={{ fontFamily: "'Inter', sans-serif" }}>
              / {String(galleryImages.length).padStart(2, "0")}
            </span>
          </div>
        </div>
      </div>

      {/* Horizontal scroll strip */}
      <div
        ref={scrollRef}
        className="flex gap-5 overflow-x-auto pb-4 px-6 md:px-10"
        style={{ scrollbarWidth: "none", msOverflowStyle: "none", scrollSnapType: "x mandatory" }}
      >
        {galleryImages.map((img, i) => (
          <div
            key={img.alt}
            className={`flex-shrink-0 overflow-hidden rounded-lg transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
            style={{
              width: i % 3 === 0 ? "620px" : "420px",
              height: "520px",
              transitionDelay: `${i * 80}ms`,
              scrollSnapAlign: "start",
            }}
          >
            <img
              src={img.src}
              alt={img.alt}
              className="w-full h-full object-cover object-top hover:scale-[1.04] transition-transform duration-700"
            />
          </div>
        ))}
        {/* Fade edge */}
        <div className="flex-shrink-0 w-16" />
      </div>

      <style>{`div::-webkit-scrollbar { display: none; }`}</style>
    </section>
  );
}

import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";

const galleryImages = [
  {
    src: "/every_corner_tells_a_story/long_hall.jpg",
    alt: "Brauhaus main dining hall panoramic view",
  },
  {
    src: "/every_corner_tells_a_story/beer_tap.jpg",
    alt: "Brauhaus bar counter with beer taps",
  },
  {
    src: "/every_corner_tells_a_story/antlers_of_a_deer.jpg",
    alt: "Intimate arched alcove dining area",
  },
  {
    src: "/every_corner_tells_a_story/lamp_on_the_background_of_beams.jpg",
    alt: "Wooden beam ceiling architectural detail",
  },
  {
    src: "/every_corner_tells_a_story/stained_glass.jpg",
    alt: "Amber stained glass window",
  },
  {
    src: "/every_corner_tells_a_story/handrails_in_the_hall.jpg",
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
      const range = el.scrollWidth - el.clientWidth;
      const progress = range > 0 ? el.scrollLeft / range : 0;
      setCounter(Math.round(progress * (galleryImages.length - 1)) + 1);
    };
    el.addEventListener("scroll", handleScroll, { passive: true });
    return () => el.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section id="gallery" ref={ref} className="bg-cream py-24 overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 mb-12">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <div
            className={`transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
          >
            <div className="flex items-center gap-3 mb-5">
              <span className="w-2 h-2 rounded-full bg-copper" />
              <span className="text-copper text-xs tracking-[0.25em] uppercase">
                {t("gallery.label")}
              </span>
            </div>
            <h2
              className="font-serif text-dark"
              style={{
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
            <span className="font-serif text-copper text-2xl font-medium">
              {String(counter).padStart(2, "0")}
            </span>
            <span className="text-dark/25 text-sm">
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
              loading="lazy"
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

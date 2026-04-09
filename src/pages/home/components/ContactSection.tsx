import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";

export default function ContactSection() {
  const { t } = useTranslation();
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    // Simulation of submission since EmailJS/backend isn't set up yet
    setTimeout(() => {
      setSubmitted(true);
      setSubmitting(false);
    }, 1500);
  };

  const contactInfo = [
    { icon: "ri-map-pin-line", label: t("contact.info.address.label"), value: t("contact.info.address.value") },
    { icon: "ri-phone-line", label: t("contact.info.phone.label"), value: t("contact.info.phone.value") },
    { icon: "ri-whatsapp-line", label: t("contact.info.manager.label"), value: t("contact.info.manager.value") },
    { icon: "ri-time-line", label: t("contact.info.hours.label"), value: t("contact.info.hours.value") },
  ];

  return (
    <section id="contact" ref={ref} className="bg-[#FAF8F5] py-0">
      <div className="flex flex-col lg:flex-row min-h-[700px]">
        {/* Left — dark CTA panel */}
        <div
          className={`lg:w-1/2 bg-[#1A1A1A] flex flex-col justify-center px-10 md:px-16 py-20 transition-all duration-700 ${visible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"}`}
        >
          <div className="flex items-center gap-3 mb-8">
            <span className="w-8 h-px bg-[#B87333]" />
            <span className="text-[#B87333] text-xs tracking-[0.25em] uppercase" style={{ fontFamily: "'Inter', sans-serif" }}>
              {t("contact.label")}
            </span>
          </div>
          <h2
            className="text-[#FAF8F5] mb-6"
            style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(40px, 5vw, 62px)", fontWeight: 500, lineHeight: 1.1 }}
          >
            {t("contact.title")}
          </h2>
          <p className="text-[#FAF8F5]/55 text-base leading-relaxed mb-10 max-w-[400px]" style={{ fontFamily: "'Inter', sans-serif", fontWeight: 300 }}>
            {t("contact.subtitle")}
          </p>

          {/* Info blocks */}
          <div className="flex flex-col gap-6 mb-10">
            {contactInfo.map((item) => (
              <div key={item.label} className="flex items-start gap-4">
                <div className="w-8 h-8 flex items-center justify-center flex-shrink-0">
                  <i className={`${item.icon} text-[#B87333] text-lg`} />
                </div>
                <div>
                  <p className="text-[#FAF8F5]/40 text-xs tracking-widest uppercase mb-1" style={{ fontFamily: "'Inter', sans-serif" }}>{item.label}</p>
                  <p className="text-[#FAF8F5]/80 text-sm leading-relaxed" style={{ fontFamily: "'Inter', sans-serif", fontWeight: 300 }}>{item.value}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="flex gap-4">
             <a href="https://wa.me/79209213535" target="_blank" rel="nofollow" className="w-10 h-10 flex items-center justify-center border border-white/15 rounded-full hover:border-[#25D366] transition-colors duration-200 cursor-pointer">
                <i className="ri-whatsapp-line text-[#FAF8F5]/60 text-lg hover:text-[#25D366]" />
              </a>
            {["ri-instagram-line", "ri-facebook-circle-line"].map((icon) => (
              <a key={icon} href="#" rel="nofollow" className="w-10 h-10 flex items-center justify-center border border-white/15 rounded-full hover:border-[#B87333] transition-colors duration-200 cursor-pointer">
                <i className={`${icon} text-[#FAF8F5]/60 text-lg`} />
              </a>
            ))}
          </div>
        </div>

        {/* Right — reservation form */}
        <div
          className={`lg:w-1/2 bg-[#FAF8F5] flex flex-col justify-center px-10 md:px-16 py-20 transition-all duration-700 ${visible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"}`}
          style={{ transitionDelay: "150ms" }}
        >
          <h3
            className="text-[#1A1A1A] mb-2"
            style={{ fontFamily: "'Playfair Display', serif", fontSize: "28px", fontWeight: 500 }}
          >
            {t("contact.form.title")}
          </h3>
          <p className="text-[#888] text-sm mb-8" style={{ fontFamily: "'Inter', sans-serif" }}>
            {t("contact.form.subtitle")}
          </p>

          {submitted ? (
            <div className="flex flex-col items-center justify-center py-16 gap-4">
              <div className="w-14 h-14 flex items-center justify-center rounded-full bg-[#B87333]/10">
                <i className="ri-check-line text-[#B87333] text-2xl" />
              </div>
              <p className="text-[#1A1A1A] text-lg font-medium" style={{ fontFamily: "'Playfair Display', serif" }}>{t("contact.form.success_title")}</p>
              <p className="text-[#888] text-sm text-center" style={{ fontFamily: "'Inter', sans-serif" }}>{t("contact.form.success_desc")}</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[#1A1A1A] text-xs tracking-widest uppercase" style={{ fontFamily: "'Inter', sans-serif" }}>{t("contact.form.name")}</label>
                  <input name="full_name" required type="text" placeholder="Иван Иванов" className="border border-[#1A1A1A]/15 rounded-md px-4 py-3 text-sm text-[#1A1A1A] bg-white focus:outline-none focus:border-[#B87333] transition-colors duration-200" style={{ fontFamily: "'Inter', sans-serif" }} />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[#1A1A1A] text-xs tracking-widest uppercase" style={{ fontFamily: "'Inter', sans-serif" }}>{t("contact.form.email")}</label>
                  <input name="email" required type="email" placeholder="ivan@example.com" className="border border-[#1A1A1A]/15 rounded-md px-4 py-3 text-sm text-[#1A1A1A] bg-white focus:outline-none focus:border-[#B87333] transition-colors duration-200" style={{ fontFamily: "'Inter', sans-serif" }} />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[#1A1A1A] text-xs tracking-widest uppercase" style={{ fontFamily: "'Inter', sans-serif" }}>{t("contact.form.date")}</label>
                  <input name="date" required type="date" className="border border-[#1A1A1A]/15 rounded-md px-4 py-3 text-sm text-[#1A1A1A] bg-white focus:outline-none focus:border-[#B87333] transition-colors duration-200" style={{ fontFamily: "'Inter', sans-serif" }} />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[#1A1A1A] text-xs tracking-widest uppercase" style={{ fontFamily: "'Inter', sans-serif" }}>{t("contact.form.time")}</label>
                  <select name="time" required className="border border-[#1A1A1A]/15 rounded-md px-4 py-3 text-sm text-[#1A1A1A] bg-white focus:outline-none focus:border-[#B87333] transition-colors duration-200 cursor-pointer" style={{ fontFamily: "'Inter', sans-serif" }}>
                    <option value="">{t("contact.form.select_time")}</option>
                    {["12:00","13:00","14:00","15:00","17:00","18:00","19:00","20:00","21:00","22:00"].map(t => <option key={t} value={t}>{t}</option>)}
                  </select>
                </div>
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-[#1A1A1A] text-xs tracking-widest uppercase" style={{ fontFamily: "'Inter', sans-serif" }}>{t("contact.form.guests")}</label>
                <select name="guests" required className="border border-[#1A1A1A]/15 rounded-md px-4 py-3 text-sm text-[#1A1A1A] bg-white focus:outline-none focus:border-[#B87333] transition-colors duration-200 cursor-pointer" style={{ fontFamily: "'Inter', sans-serif" }}>
                  <option value="">{t("contact.form.guests_select")}</option>
                  {[1,2,3,4,5,6,7,8,9,10].map(n => <option key={n} value={n}>{n} {n === 1 ? t("contact.form.guest_single") : t("contact.form.guest_plural")}</option>)}
                  <option value="10+">{t("contact.form.guests_more")}</option>
                </select>
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-[#1A1A1A] text-xs tracking-widest uppercase" style={{ fontFamily: "'Inter', sans-serif" }}>{t("contact.form.requests")}</label>
                <textarea name="special_requests" maxLength={500} rows={3} placeholder={t("contact.form.requests_placeholder")} className="border border-[#1A1A1A]/15 rounded-md px-4 py-3 text-sm text-[#1A1A1A] bg-white focus:outline-none focus:border-[#B87333] transition-colors duration-200 resize-none" style={{ fontFamily: "'Inter', sans-serif" }} />
              </div>
              <button
                type="submit"
                disabled={submitting}
                className="mt-2 px-8 py-4 bg-[#B87333] text-white text-sm font-medium tracking-wide rounded-md hover:bg-[#a06828] transition-colors duration-200 cursor-pointer whitespace-nowrap disabled:opacity-60"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                {submitting ? t("contact.form.sending") : t("contact.form.submit")}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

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

  const socialLinks = [
    { icon: "ri-whatsapp-line", href: "https://wa.me/79209213535", label: "WhatsApp", hoverBorder: "hover:border-[#25D366]", hoverText: "hover:text-[#25D366]", target: "_blank" },
    { icon: "ri-instagram-line", href: "#", label: "Instagram", hoverBorder: "hover:border-copper", hoverText: "", target: undefined },
    { icon: "ri-facebook-circle-line", href: "#", label: "Facebook", hoverBorder: "hover:border-copper", hoverText: "", target: undefined },
  ];

  return (
    <section id="contact" ref={ref} className="bg-cream py-0">
      <div className="flex flex-col lg:flex-row min-h-[700px]">
        {/* Left — dark CTA panel */}
        <div
          className={`lg:w-1/2 bg-dark flex flex-col justify-center px-10 md:px-16 py-20 transition-all duration-700 ${visible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"}`}
        >
          <div className="flex items-center gap-3 mb-8">
            <span className="w-8 h-px bg-copper" />
            <span className="text-copper text-xs tracking-[0.25em] uppercase">
              {t("contact.label")}
            </span>
          </div>
          <h2
            className="font-serif text-cream mb-6"
            style={{ fontSize: "clamp(40px, 5vw, 62px)", fontWeight: 500, lineHeight: 1.1 }}
          >
            {t("contact.title")}
          </h2>
          <p
            className="text-cream/55 text-base leading-relaxed mb-10 max-w-[400px]"
            style={{ fontWeight: 300 }}
          >
            {t("contact.subtitle")}
          </p>

          {/* Info blocks */}
          <div className="flex flex-col gap-6 mb-10">
            {contactInfo.map((item) => (
              <div key={item.label} className="flex items-start gap-4">
                <div className="w-8 h-8 flex items-center justify-center flex-shrink-0">
                  <i className={`${item.icon} text-copper text-lg`} />
                </div>
                <div>
                  <p className="text-cream/40 text-xs tracking-widest uppercase mb-1">{item.label}</p>
                  <p className="text-cream/80 text-sm leading-relaxed" style={{ fontWeight: 300 }}>{item.value}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="flex gap-4">
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                aria-label={link.label}
                rel={link.target ? "nofollow noopener" : "nofollow"}
                target={link.target}
                className={`w-10 h-10 flex items-center justify-center border border-white/15 rounded-full ${link.hoverBorder} transition-colors duration-200 cursor-pointer`}
              >
                <i className={`${link.icon} text-cream/60 text-lg ${link.hoverText}`} />
              </a>
            ))}
          </div>
        </div>

        {/* Right — reservation form */}
        <div
          className={`lg:w-1/2 bg-cream flex flex-col justify-center px-10 md:px-16 py-20 transition-all duration-700 ${visible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"}`}
          style={{ transitionDelay: "150ms" }}
        >
          <h3
            className="font-display text-dark mb-2"
            style={{ fontSize: "28px", fontWeight: 500 }}
          >
            {t("contact.form.title")}
          </h3>
          <p className="text-[#888] text-sm mb-8">
            {t("contact.form.subtitle")}
          </p>

          {submitted ? (
            <div className="flex flex-col items-center justify-center py-16 gap-4">
              <div className="w-14 h-14 flex items-center justify-center rounded-full bg-copper/10">
                <i className="ri-check-line text-copper text-2xl" />
              </div>
              <p className="font-display text-dark text-lg font-medium">{t("contact.form.success_title")}</p>
              <p className="text-[#888] text-sm text-center">{t("contact.form.success_desc")}</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="full_name" className="text-dark text-xs tracking-widest uppercase">{t("contact.form.name")}</label>
                  <input id="full_name" name="full_name" required type="text" placeholder="Иван Иванов" className="border border-dark/15 rounded-md px-4 py-3 text-sm text-dark bg-white focus:outline-none focus:border-copper transition-colors duration-200" />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="email" className="text-dark text-xs tracking-widest uppercase">{t("contact.form.email")}</label>
                  <input id="email" name="email" required type="email" placeholder="ivan@example.com" className="border border-dark/15 rounded-md px-4 py-3 text-sm text-dark bg-white focus:outline-none focus:border-copper transition-colors duration-200" />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="date" className="text-dark text-xs tracking-widest uppercase">{t("contact.form.date")}</label>
                  <input id="date" name="date" required type="date" className="border border-dark/15 rounded-md px-4 py-3 text-sm text-dark bg-white focus:outline-none focus:border-copper transition-colors duration-200" />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="time" className="text-dark text-xs tracking-widest uppercase">{t("contact.form.time")}</label>
                  <select id="time" name="time" required className="border border-dark/15 rounded-md px-4 py-3 text-sm text-dark bg-white focus:outline-none focus:border-copper transition-colors duration-200 cursor-pointer">
                    <option value="">{t("contact.form.select_time")}</option>
                    {["12:00","13:00","14:00","15:00","17:00","18:00","19:00","20:00","21:00","22:00"].map(time => <option key={time} value={time}>{time}</option>)}
                  </select>
                </div>
              </div>
              <div className="flex flex-col gap-1.5">
                <label htmlFor="guests" className="text-dark text-xs tracking-widest uppercase">{t("contact.form.guests")}</label>
                <select id="guests" name="guests" required className="border border-dark/15 rounded-md px-4 py-3 text-sm text-dark bg-white focus:outline-none focus:border-copper transition-colors duration-200 cursor-pointer">
                  <option value="">{t("contact.form.guests_select")}</option>
                  {[1,2,3,4,5,6,7,8,9,10].map(n => <option key={n} value={n}>{n} {n === 1 ? t("contact.form.guest_single") : t("contact.form.guest_plural")}</option>)}
                  <option value="10+">{t("contact.form.guests_more")}</option>
                </select>
              </div>
              <div className="flex flex-col gap-1.5">
                <label htmlFor="special_requests" className="text-dark text-xs tracking-widest uppercase">{t("contact.form.requests")}</label>
                <textarea id="special_requests" name="special_requests" maxLength={500} rows={3} placeholder={t("contact.form.requests_placeholder")} className="border border-dark/15 rounded-md px-4 py-3 text-sm text-dark bg-white focus:outline-none focus:border-copper transition-colors duration-200 resize-none" />
              </div>
              <button
                type="submit"
                disabled={submitting}
                className="mt-2 px-8 py-4 bg-copper text-white text-sm font-medium tracking-wide rounded-md hover:bg-copper-dark transition-colors duration-200 cursor-pointer whitespace-nowrap disabled:opacity-60"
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

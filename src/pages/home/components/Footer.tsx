import { useTranslation } from "react-i18next";

export default function Footer() {
  const { t } = useTranslation();
  
  return (
    <footer className="bg-[#1A1A1A] py-20 px-6 md:px-10 border-t border-white/5">
      <div className="max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-[2fr_1fr_1fr_1.5fr] gap-12 mb-16">
          {/* Logo & Desc */}
          <div className="flex flex-col gap-6">
            <img
              src="https://static.readdy.ai/image/256c1827c8dbb947fa0f657e67320584/1a33c16c8ca4691cf0145a00aaf4d581.png"
              alt="Bürger Logo"
              className="h-10 w-auto object-contain self-start"
            />
            <p
              className="text-[#FAF8F5]/40 text-sm leading-relaxed max-w-[280px]"
              style={{ fontFamily: "'Inter', sans-serif", fontWeight: 300 }}
            >
              {t("footer.desc")}
            </p>
          </div>

          {/* Nav Links */}
          <div className="flex flex-col gap-5">
            <h4
              className="text-[#FAF8F5] text-xs tracking-[0.2em] uppercase font-medium"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              {t("nav.glavnaya")}
            </h4>
            <div className="flex flex-col gap-3">
              {[
                { label: t("nav.menu"), href: "https://burger-rest.ru/menu" },
                { label: t("nav.bronirovanie"), href: "#contact" },
                { label: t("nav.galereya"), href: "#gallery" },
                { label: t("nav.akcii"), href: "#gallery" },
              ].map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-[#FAF8F5]/50 hover:text-[#B87333] text-sm transition-colors duration-200"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div className="flex flex-col gap-5">
            <h4
              className="text-[#FAF8F5] text-xs tracking-[0.2em] uppercase font-medium"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              {t("nav.kontakty")}
            </h4>
            <div className="flex flex-col gap-3">
              <p
                className="text-[#FAF8F5]/50 text-sm leading-relaxed"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                {t("contact.info.address.value")}
              </p>
              <a
                href={`tel:${t("contact.info.phone.value").replace(/\s/g, "")}`}
                className="text-[#FAF8F5]/50 hover:text-[#B87333] text-sm transition-colors duration-200"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                {t("contact.info.phone.value")}
              </a>
            </div>
          </div>

          {/* Newsletter / Social */}
          <div className="flex flex-col gap-6">
            <h4
              className="text-[#FAF8F5] text-xs tracking-[0.2em] uppercase font-medium"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Social
            </h4>
            <div className="flex gap-4">
               <a href="https://wa.me/79209213535" target="_blank" rel="nofollow" className="w-10 h-10 flex items-center justify-center border border-white/10 rounded-full hover:border-[#25D366] transition-colors duration-200 cursor-pointer">
                <i className="ri-whatsapp-line text-white/50 text-lg hover:text-[#25D366]" />
              </a>
              {["ri-instagram-line", "ri-facebook-circle-line"].map((icon) => (
                <a
                  key={icon}
                  href="#"
                  className="w-10 h-10 flex items-center justify-center border border-white/10 rounded-full hover:border-[#B87333] transition-colors duration-200 cursor-pointer"
                >
                  <i className={`${icon} text-white/50 text-lg`} />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between gap-6">
          <p
            className="text-white/20 text-[10px] tracking-widest uppercase"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            © 2026 {t("hero.label")}. {t("footer.rights")}
          </p>
          <div className="flex gap-6">
            {["Privacy Policy", "Terms of Service"].map((text) => (
              <a
                key={text}
                href="#"
                className="text-white/20 hover:text-white/40 text-[10px] tracking-widest uppercase transition-colors duration-200"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                {text}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

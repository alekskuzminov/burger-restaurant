import { useTranslation } from "react-i18next";

export default function Footer() {
  const { t } = useTranslation();

  const socialLinks = [
    { icon: "ri-whatsapp-line", href: "https://wa.me/79209213535", label: "WhatsApp", hoverBorder: "hover:border-[#25D366]", hoverText: "hover:text-[#25D366]", target: "_blank" },
    { icon: "ri-instagram-line", href: "#", label: "Instagram", hoverBorder: "hover:border-copper", hoverText: "", target: undefined },
    { icon: "ri-facebook-circle-line", href: "#", label: "Facebook", hoverBorder: "hover:border-copper", hoverText: "", target: undefined },
  ];

  return (
    <footer className="bg-dark py-20 px-6 md:px-10 border-t border-white/5">
      <div className="max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-[2fr_1fr_1fr_1.5fr] gap-12 mb-16">
          {/* Logo & Desc */}
          <div className="flex flex-col gap-6">
            <img
              src="/assets/logo-byrger-lg-white1.png"
              alt="Bürger Logo"
              className="h-10 w-auto object-contain self-start"
            />
            <p
              className="text-cream/40 text-sm leading-relaxed max-w-[280px]"
              style={{ fontWeight: 300 }}
            >
              {t("footer.desc")}
            </p>
          </div>

          {/* Nav Links */}
          <div className="flex flex-col gap-5">
            <h4 className="text-cream text-xs tracking-[0.2em] uppercase font-medium">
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
                  className="text-cream/50 hover:text-copper text-sm transition-colors duration-200"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div className="flex flex-col gap-5">
            <h4 className="text-cream text-xs tracking-[0.2em] uppercase font-medium">
              {t("nav.kontakty")}
            </h4>
            <div className="flex flex-col gap-3">
              <p className="text-cream/50 text-sm leading-relaxed">
                {t("contact.info.address.value")}
              </p>
              <a
                href={`tel:${t("contact.info.phone.value").replace(/\s/g, "")}`}
                className="text-cream/50 hover:text-copper text-sm transition-colors duration-200"
              >
                {t("contact.info.phone.value")}
              </a>
            </div>
          </div>

          {/* Social */}
          <div className="flex flex-col gap-6">
            <h4 className="text-cream text-xs tracking-[0.2em] uppercase font-medium">
              Social
            </h4>
            <div className="flex gap-4">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  aria-label={link.label}
                  rel={link.target ? "nofollow noopener" : "nofollow"}
                  target={link.target}
                  className={`w-10 h-10 flex items-center justify-center border border-white/10 rounded-full ${link.hoverBorder} transition-colors duration-200 cursor-pointer`}
                >
                  <i className={`${link.icon} text-white/50 text-lg ${link.hoverText}`} />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between gap-6">
          <p className="text-white/20 text-[10px] tracking-widest uppercase">
            © 2026 {t("hero.label")}. {t("footer.rights")}
          </p>
          <div className="flex gap-6">
            {["Privacy Policy", "Terms of Service"].map((text) => (
              <a
                key={text}
                href="#"
                className="text-white/20 hover:text-white/40 text-[10px] tracking-widest uppercase transition-colors duration-200"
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

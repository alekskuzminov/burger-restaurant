import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";

export default function Navbar() {
  const { t } = useTranslation();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { label: t("nav.glavnaya"), href: "#hero" },
    { label: t("nav.menu"), href: "https://burger-rest.ru/menu", external: true },
    { label: t("nav.bronirovanie"), href: "#contact" },
    { label: t("nav.dostavka"), href: "https://burger-rest.ru/delivery", external: true },
    { label: t("nav.bankety"), href: "#contact" },
    { label: t("nav.o_restorane"), href: "#atmosphere" },
    { label: t("nav.kontakty"), href: "#contact" },
    { label: t("nav.galereya"), href: "#gallery" },
    { label: t("nav.akcii"), href: "#gallery" },
  ];

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNav = (href: string, external?: boolean) => {
    setMenuOpen(false);
    if (external) {
      window.open(href, "_blank");
      return;
    }
    const targetId = href.startsWith("#") ? href : `#${href}`;
    const el = document.querySelector(targetId);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#FAF8F5]/95 backdrop-blur-md border-b border-[#1A1A1A]/8 shadow-sm"
          : "bg-transparent"
      }`}
      style={{ height: "80px" }}
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 h-full flex items-center justify-between">
        {/* Logo */}
        <a href="/" className="flex items-center gap-3 cursor-pointer">
          <img
            src="https://static.readdy.ai/image/256c1827c8dbb947fa0f657e67320584/1a33c16c8ca4691cf0145a00aaf4d581.png"
            alt="Brauhaus Logo"
            className="h-16 w-auto object-contain"
          />
        </a>

        {/* Desktop Nav */}
        <div className="hidden xl:flex items-center gap-6">
          {navLinks.map((link) => (
            <button
              key={link.label}
              onClick={() => handleNav(link.href, link.external)}
              className={`text-xs font-medium tracking-wide transition-colors duration-200 relative group cursor-pointer whitespace-nowrap ${
                scrolled ? "text-[#1A1A1A]" : "text-[#FAF8F5]"
              }`}
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              {link.label}
              <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-[#B87333] transition-all duration-300 group-hover:w-full" />
            </button>
          ))}
          <button
            onClick={() => handleNav("#contact")}
            className="ml-4 px-5 py-2.5 bg-[#B87333] text-white text-xs font-medium tracking-wide rounded-md hover:bg-[#a06828] transition-colors duration-200 cursor-pointer whitespace-nowrap"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            {t("nav.zablokat_stol")}
          </button>
        </div>

        {/* Mobile Hamburger */}
        <button
          className="xl:hidden flex items-center justify-center w-10 h-10 cursor-pointer"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <i className={`text-xl ${scrolled ? "text-[#1A1A1A]" : "text-[#FAF8F5]"} ${menuOpen ? "ri-close-line" : "ri-menu-3-line"}`} />
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="xl:hidden bg-[#FAF8F5] border-t border-[#1A1A1A]/10 px-6 py-6 flex flex-col gap-5 overflow-y-auto max-h-[calc(100vh-80px)]">
          {navLinks.map((link) => (
            <button
              key={link.label}
              onClick={() => handleNav(link.href, link.external)}
              className="text-left text-base font-medium text-[#1A1A1A] tracking-wide cursor-pointer whitespace-nowrap"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              {link.label}
            </button>
          ))}
          <button
            onClick={() => handleNav("#contact")}
            className="mt-2 px-5 py-3 bg-[#B87333] text-white text-sm font-medium tracking-wide rounded-md cursor-pointer whitespace-nowrap text-center"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
             {t("nav.zablokat_stol")}
          </button>
        </div>
      )}
    </nav>
  );
}

import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";

export default function NotFound() {
  const { t } = useTranslation();

  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] px-6 text-center">
      <div className="max-w-[500px]">
        <h1
          className="text-[#1A1A1A] mb-4"
          style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "42px", fontWeight: 500 }}
        >
          {t("notFound.title")}
        </h1>
        <p
          className="text-[#555] mb-8"
          style={{ fontFamily: "'Inter', sans-serif", fontWeight: 300 }}
        >
          {t("notFound.desc")}
        </p>
        <Link
          to="/"
          className="px-8 py-4 bg-[#B87333] text-white text-sm font-medium tracking-wide rounded-md hover:bg-[#a06828] transition-colors duration-200"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          {t("notFound.back")}
        </Link>
      </div>
    </div>
  );
}
import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import { useLanguage } from "@/contexts/LanguageContext";

const NotFound = () => {
  const location = useLocation();
  const { t } = useLanguage();

  useEffect(() => {
    console.error("404 Error:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-muted">
      <div className="text-center">
        <h1 className="mb-4 text-6xl font-display font-bold text-primary">404</h1>
        <p className="mb-4 text-xl text-muted-foreground">{t("الصفحة غير موجودة", "Page not found")}</p>
        <Link to="/" className="text-primary font-display font-semibold underline hover:text-primary-light transition-colors">
          {t("العودة للرئيسية", "Return to Home")}
        </Link>
      </div>
    </div>
  );
};

export default NotFound;

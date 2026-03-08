import { Link } from "react-router-dom";
import { Facebook, Instagram, Youtube, Twitter, Mail, Phone, MapPin } from "lucide-react";
import logoWhite from "@/assets/logo-white.png";
import decorationSmall from "@/assets/decoration-small.svg";
import decorationScattered from "@/assets/decoration-scattered.svg";
import decorationWide from "@/assets/decoration-wide.svg";
import { useLanguage } from "@/contexts/LanguageContext";

const socialLinks = [
  { icon: Twitter, href: "https://x.com/RefqYemen", label: "X" },
  { icon: Facebook, href: "https://www.facebook.com/RefqYemen", label: "Facebook" },
  { icon: Instagram, href: "https://www.instagram.com/refqyemen", label: "Instagram" },
  { icon: Youtube, href: "https://youtube.com/@refqyemen", label: "YouTube" },
];

const Footer = () => {
  const { t } = useLanguage();

  const quickLinks = [
    { label: t("الرئيسية", "Home"), path: "/" },
    { label: t("من نحن", "About Us"), path: "/about" },
    { label: t("برامجنا", "Programs"), path: "/programs" },
    { label: t("أخبار المشاريع", "Project News"), path: "/news" },
    { label: t("تواصل معنا", "Contact Us"), path: "/contact" },
  ];

  return (
    <footer className="gradient-brand text-primary-foreground relative overflow-hidden">
      {/* Decorative SVG backgrounds */}
      <img src={decorationScattered} alt="" className="absolute inset-0 w-full h-full object-cover opacity-[0.04] pointer-events-none" />
      <img src={decorationWide} alt="" className="absolute bottom-0 left-0 w-full opacity-[0.06] pointer-events-none" />
      <img src={decorationSmall} alt="" className="absolute top-6 left-8 w-40 opacity-[0.07] pointer-events-none animate-float" />
      <img src={decorationSmall} alt="" className="absolute bottom-8 right-8 w-32 opacity-[0.07] pointer-events-none rotate-180 animate-float-reverse" />

      <div className="container mx-auto px-4 py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="space-y-4">
            <img src={logoWhite} alt={t("رفق", "Refq")} className="h-20 w-auto" />
            <p className="text-primary-foreground/80 text-sm leading-relaxed max-w-xs">
              {t(
                "مؤسسة يمنية مستقلة غير حكومية وغير ربحية، تسعى لتحسين جودة حياة الفئات الأشد ضعفاً والمساهمة في تنمية المجتمع.",
                "An independent, non-governmental, non-profit Yemeni organization striving to improve the quality of life for the most vulnerable communities."
              )}
            </p>
            <div className="flex gap-3 pt-2">
              {socialLinks.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-primary-foreground/10 hover:bg-primary-foreground/20 flex items-center justify-center transition-colors"
                  aria-label={s.label}
                >
                  <s.icon size={18} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-display text-lg font-bold mb-4">{t("روابط سريعة", "Quick Links")}</h4>
            <div className="flex flex-col gap-2">
              {quickLinks.map((l) => (
                <Link
                  key={l.path}
                  to={l.path}
                  className="text-primary-foreground/70 hover:text-primary-foreground text-sm transition-colors"
                >
                  {l.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-display text-lg font-bold mb-4">{t("تواصل معنا", "Contact Us")}</h4>
            <div className="space-y-3 text-sm">
              <div className="flex items-center gap-3 text-primary-foreground/80">
                <MapPin size={16} className="shrink-0" />
                <span>{t("شارع جمال، جولة الاخوة، تعز، اليمن", "Jamal St., Al-Ikhwa Roundabout, Taiz, Yemen")}</span>
              </div>
              <div className="flex items-center gap-3 text-primary-foreground/80">
                <Phone size={16} className="shrink-0" />
                <span dir="ltr">+967 737 999 013</span>
              </div>
              <div className="flex items-center gap-3 text-primary-foreground/80">
                <Mail size={16} className="shrink-0" />
                <span>rfsd.org@gmail.com</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-primary-foreground/10 text-center text-primary-foreground/50 text-xs">
          © {new Date().getFullYear()} {t("مؤسسة رفق للتنمية الاجتماعية. جميع الحقوق محفوظة.", "Refq for Social Development. All rights reserved.")}
        </div>
      </div>
    </footer>
  );
};

export default Footer;

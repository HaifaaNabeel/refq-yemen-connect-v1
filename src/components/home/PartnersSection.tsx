import { motion } from "framer-motion";
import SectionTitle from "@/components/SectionTitle";
import { useLanguage } from "@/contexts/LanguageContext";
import decorationSmall from "@/assets/decoration-small.svg";

import ochaLogo from "@/assets/partners/ocha.png";
import wfpLogo from "@/assets/partners/wfp.png";
import unicefLogo from "@/assets/partners/unicef.png";
import whoLogo from "@/assets/partners/who.png";
import undpLogo from "@/assets/partners/undp.png";
import iomLogo from "@/assets/partners/iom.png";
import unhcrLogo from "@/assets/partners/unhcr.png";
import sfdLogo from "@/assets/partners/sfd.png";

const partners = [
  { name: "OCHA", nameAr: "مكتب تنسيق الشؤون الإنسانية", logo: ochaLogo, url: "https://www.unocha.org" },
  { name: "WFP", nameAr: "برنامج الأغذية العالمي", logo: wfpLogo, url: "https://www.wfp.org" },
  { name: "UNICEF", nameAr: "منظمة اليونيسف", logo: unicefLogo, url: "https://www.unicef.org" },
  { name: "WHO", nameAr: "منظمة الصحة العالمية", logo: whoLogo, url: "https://www.who.int" },
  { name: "UNDP", nameAr: "برنامج الأمم المتحدة الإنمائي", logo: undpLogo, url: "https://www.undp.org" },
  { name: "IOM", nameAr: "المنظمة الدولية للهجرة", logo: iomLogo, url: "https://www.iom.int" },
  { name: "UNHCR", nameAr: "المفوضية السامية للاجئين", logo: unhcrLogo, url: "https://www.unhcr.org" },
  { name: "SFD", nameAr: "الصندوق الاجتماعي للتنمية", logo: sfdLogo, url: "https://www.sfd-yemen.org" },
];

const PartnersSection = () => {
  const { t } = useLanguage();

  const PartnerCard = ({ partner, index, prefix }: { partner: typeof partners[0]; index: number; prefix: string }) => (
    <motion.a
      key={`${prefix}-${index}`}
      href={partner.url}
      target="_blank"
      rel="noopener noreferrer"
      className="flex-shrink-0 w-52 h-32 rounded-xl bg-card border border-border shadow-card flex flex-col items-center justify-center px-4 gap-2 hover:shadow-elevated hover:border-primary/20 transition-all duration-300 cursor-pointer no-underline"
      whileHover={{ scale: 1.08, y: -4 }}
    >
      <img src={partner.logo} alt={partner.name} className="h-14 w-auto object-contain" />
      <span className="text-muted-foreground text-xs text-center leading-tight">{t(partner.nameAr, partner.name)}</span>
    </motion.a>
  );

  return (
    <section className="py-20 bg-background relative overflow-hidden">
      <motion.img
        src={decorationSmall}
        alt=""
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-64 opacity-[0.02] pointer-events-none"
        animate={{ rotate: -360 }}
        transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
      />

      <div className="container mx-auto px-4">
        <SectionTitle
          title={t("شركاء النجاح", "Partners of Success")}
          subtitle={t("نعمل مع شركاء محليين ودوليين لتحقيق أثر إنساني أكبر", "We work with local and international partners for greater humanitarian impact")}
        />

        {/* Marquee row 1 */}
        <div className="relative overflow-hidden py-4">
          <div className="flex animate-marquee gap-6">
            {[...partners, ...partners].map((partner, i) => (
              <PartnerCard key={`a-${i}`} partner={partner} index={i} prefix="a" />
            ))}
          </div>
        </div>

        {/* Marquee row 2 - reverse */}
        <div className="relative overflow-hidden py-4 mt-2">
          <div className="flex animate-marquee-reverse gap-6">
            {[...partners.slice().reverse(), ...partners.slice().reverse()].map((partner, i) => (
              <PartnerCard key={`b-${i}`} partner={partner} index={i} prefix="b" />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PartnersSection;

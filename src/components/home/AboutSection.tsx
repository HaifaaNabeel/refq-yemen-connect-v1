import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Calendar, FileCheck, MapPin, Users } from "lucide-react";
import SectionTitle from "@/components/SectionTitle";
import decorationWide from "@/assets/decoration-wide.svg";
import { useLanguage } from "@/contexts/LanguageContext";

const AboutSection = () => {
  const { t, isRTL } = useLanguage();
  const Arrow = isRTL ? ArrowLeft : ArrowRight;

  const highlights = [
    { icon: Calendar, label: t("تأسست", "Established"), value: t("2020", "2020") },
    { icon: FileCheck, label: t("الترخيص", "License"), value: t("96/م/2020", "96/M/2020") },
    { icon: MapPin, label: t("النطاق الجغرافي", "Coverage"), value: t("5 محافظات", "5 Governorates") },
    { icon: Users, label: t("الفئات المستهدفة", "Target Groups"), value: t("الأشد ضعفاً", "Most Vulnerable") },
  ];

  return (
    <section className="py-24 bg-background relative overflow-hidden">
      <img src={decorationWide} alt="" className="absolute top-0 left-0 w-full opacity-[0.02] pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        <SectionTitle
          title={t("من نحن", "About Us")}
          subtitle={t(
            "مؤسسة رفق للتنمية الاجتماعية - مؤسسة يمنية مستقلة غير حكومية وغير ربحية",
            "Refq for Social Development - An independent, non-governmental, non-profit Yemeni organization"
          )}
        />
        <div className="grid md:grid-cols-2 gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, x: isRTL ? 30 : -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="space-y-5"
          >
            <p className="text-muted-foreground leading-relaxed text-[15px]">
              {t(
                "تأسست مؤسسة رفق عام 2020 وهي مرخصة من وزارة الشؤون الاجتماعية برقم (96/م/2020). تؤمن المؤسسة أن قيمة الرفق هي منهج عمل إنساني وتنموي أساسي تسعى من خلاله لتحسين جودة حياة الفئات الأشد ضعفاً وإحداث أثر إيجابي في حياتهم والمساهمة في تنمية المجتمع ونهضته.",
                "Refq Foundation was established in 2020 and is licensed by the Ministry of Social Affairs No. (96/M/2020). The organization believes that compassion is a fundamental humanitarian and developmental approach, through which it seeks to improve the quality of life for the most vulnerable and make a positive impact on their lives."
              )}
            </p>
            <p className="text-muted-foreground leading-relaxed text-[15px]">
              {t(
                "تعمل المؤسسة على تقديم برامج متعددة القطاعات تركز على مساعدة الفئات الأشد ضعفاً وتقديم المساعدات الطارئة العينية والنقدية والتمكين الاقتصادي وتعزيز سبل العيش، مع المساهمة في تحسين الخدمات الاجتماعية والبنية التحتية للخدمات الأساسية.",
                "The organization implements multi-sector programs focused on helping the most vulnerable, providing emergency in-kind and cash assistance, economic empowerment, and enhancing livelihoods, while contributing to improving social services and basic infrastructure."
              )}
            </p>
            <p className="text-muted-foreground leading-relaxed text-[15px]">
              {t(
                "منذ تأسيسها عام 2020، وسّعت رفق نطاق تدخلاتها لتشمل عشرات المديريات في محافظات يمنية متعددة، من خلال شراكات محلية ودولية، وبرامج تعزز الشمولية والاستدامة.",
                "Since its founding in 2020, Refq has expanded its interventions to cover dozens of districts across multiple Yemeni governorates, through local and international partnerships, and programs that promote inclusivity and sustainability."
              )}
            </p>
            <Link
              to="/about"
              className="inline-flex items-center gap-2 text-primary font-display font-semibold text-sm hover:text-primary-light transition-colors mt-2"
            >
              {t("اقرأ المزيد", "Read More")}
              <Arrow size={16} />
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: isRTL ? -30 : 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="grid grid-cols-2 gap-4"
          >
            {highlights.map((h, i) => (
              <motion.div
                key={i}
                className="bg-card p-6 rounded-xl shadow-card border border-border hover:shadow-elevated transition-all duration-300 text-center group"
                whileHover={{ y: -6, scale: 1.02 }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 + i * 0.1 }}
              >
                <motion.div
                  className="w-12 h-12 rounded-lg gradient-brand mx-auto mb-3 flex items-center justify-center"
                  whileHover={{ rotate: 10 }}
                  transition={{ type: "spring" }}
                >
                  <h.icon size={20} className="text-primary-foreground" />
                </motion.div>
                <div className="font-display font-bold text-lg text-primary mb-1">{h.value}</div>
                <p className="text-muted-foreground text-xs">{h.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;

import Layout from "@/components/Layout";
import SectionTitle from "@/components/SectionTitle";
import { motion } from "framer-motion";
import { Target, Eye, Heart, Shield, RefreshCw, Handshake } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import decorationScattered from "@/assets/decoration-scattered.svg";

const About = () => {
  const { t, isRTL } = useLanguage();

  const objectives = [
    t("الريادة في تنفيذ برامج ومشاريع التمكين الاقتصادي في الأوساط المجتمعية الفقيرة والمحرومة", "Pioneering in implementing economic empowerment programs in poor and marginalized communities"),
    t("المساهمة الفاعلة في إدارة الأزمات الطارئة والتقليل من آثارها السلبية في المجتمعات المتضررة", "Actively contributing to emergency crisis management and reducing their negative impacts on affected communities"),
    t("التوسع في تقديم خدمات الرعاية الاجتماعية والتأهيل والتدريب ونشر المعرفة بين الشرائح الاجتماعية", "Expanding social care services, rehabilitation, training, and knowledge dissemination across social segments"),
  ];

  const values = [
    { icon: Heart, title: t("الإنسانية والرفق", "Humanity & Compassion"), desc: t("نضع الإنسان في صميم كل ما نقوم به، ونتعامل بروح الرفق والرحمة", "We put people at the heart of everything we do, with compassion and mercy") },
    { icon: Shield, title: t("الحياد والاستقلالية", "Neutrality & Independence"), desc: t("نعمل بشكل مستقل ومحايد لخدمة الجميع دون تمييز", "We work independently and impartially to serve everyone without discrimination") },
    { icon: RefreshCw, title: t("التحسين المستمر", "Continuous Improvement"), desc: t("نسعى دائماً لتطوير أساليبنا وتحسين أدائنا لتقديم أفضل الخدمات", "We constantly strive to develop our methods and improve performance") },
    { icon: Handshake, title: t("الشراكة والتكامل", "Partnership & Integration"), desc: t("نؤمن بقوة العمل التشاركي والتكامل مع الشركاء لتحقيق أثر أكبر", "We believe in collaborative work with partners for greater impact") },
  ];

  const cities = [
    t("تعز", "Taiz"),
    t("عدن", "Aden"),
    t("لحج", "Lahj"),
    t("مأرب", "Marib"),
    t("الحديدة", "Al-Hudaydah"),
  ];

  return (
    <Layout>
      <section className="gradient-brand py-20 relative overflow-hidden">
        <img src={decorationScattered} alt="" className="absolute top-0 end-0 w-64 opacity-5 pointer-events-none" />
        <div className="container mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl">
            <h1 className="font-display text-4xl md:text-5xl font-bold text-primary-foreground mb-4">{t("من نحن", "About Us")}</h1>
            <p className="text-primary-foreground/80 text-lg leading-relaxed">
              {t("مؤسسة رفق للتنمية الاجتماعية - مؤسسة يمنية مستقلة غير حكومية وغير ربحية", "Refq for Social Development - An independent, non-governmental, non-profit Yemeni organization")}
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto space-y-6">
            <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-muted-foreground leading-loose text-lg">
              {t(
                "مؤسسة رفق للتنمية الاجتماعية هي مؤسسة يمنية مستقلة، غير حكومية وغير ربحية، مرخصة من وزارة الشؤون الاجتماعية بمنصة رقم (96/م/2020). تؤمن المؤسسة أن قيمة الرفق هي منهج عمل إنساني وتنموي أساسي.",
                "Refq for Social Development is an independent, non-governmental, non-profit Yemeni organization licensed by the Ministry of Social Affairs No. (96/M/2020). The organization believes that compassion is a fundamental humanitarian and development work methodology."
              )}
            </motion.p>
            <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="text-muted-foreground leading-loose text-lg">
              {t(
                "تعمل المؤسسة على تقديم برامج متعددة القطاعات تركز على مساعدة الفئات الأشد ضعفاً وتقديم المساعدات الطارئة العينية والنقدية والتمكين الاقتصادي وتعزيز سبل العيش.",
                "The organization implements multi-sector programs focused on helping the most vulnerable, providing emergency in-kind and cash assistance, economic empowerment, and livelihood enhancement."
              )}
            </motion.p>
            <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }} className="text-muted-foreground leading-loose text-lg">
              {t(
                "منذ تأسيسها في عام 2020، وسّعت رفق نطاق تدخلاتها لتشمل عشرات المديريات في محافظات يمنية متعددة، من خلال شراكات محلية ودولية.",
                "Since its establishment in 2020, Refq has expanded its interventions to include dozens of districts across multiple Yemeni governorates through local and international partnerships."
              )}
            </motion.p>
          </div>
        </div>
      </section>

      <section className="py-20 bg-card">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <motion.div initial={{ opacity: 0, x: isRTL ? 30 : -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="bg-background p-8 rounded-2xl shadow-card border border-border">
              <div className="w-14 h-14 rounded-2xl gradient-brand flex items-center justify-center mb-4">
                <Eye size={24} className="text-primary-foreground" />
              </div>
              <h3 className="font-display text-2xl font-bold text-foreground mb-3">{t("الرؤية", "Vision")}</h3>
              <p className="text-muted-foreground leading-relaxed">
                {t(
                  "مجتمع يمني متماسك ومُمكَّن، تسوده قيم الرفق والعدالة، يتمتع بالكرامة الإنسانية وسبل العيش الكريم، وقادر على تحقيق التنمية المستدامة.",
                  "A cohesive and empowered Yemeni society, governed by values of compassion and justice, enjoying human dignity and decent livelihoods, capable of achieving sustainable development."
                )}
              </p>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: isRTL ? -30 : 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="bg-background p-8 rounded-2xl shadow-card border border-border">
              <div className="w-14 h-14 rounded-2xl gradient-green flex items-center justify-center mb-4">
                <Target size={24} className="text-primary-foreground" />
              </div>
              <h3 className="font-display text-2xl font-bold text-foreground mb-3">{t("الرسالة", "Mission")}</h3>
              <p className="text-muted-foreground leading-relaxed">
                {t(
                  "نسعى لتحسين جودة حياة أفراد المجتمع والفئات الأشد ضعفاً وتحقيق أثر إيجابي من خلال برامج إنسانية وتنموية مبتكرة ومستدامة.",
                  "We strive to improve the quality of life for community members and the most vulnerable through innovative and sustainable humanitarian and development programs."
                )}
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <SectionTitle title={t("قيمنا", "Our Values")} subtitle={t("القيم التي تقود عملنا وتوجه مسيرتنا", "The values that guide our work and direction")} />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -5 }}
                className="bg-card p-6 rounded-xl shadow-card border border-border text-center hover:shadow-elevated transition-shadow"
              >
                <div className="w-12 h-12 rounded-xl gradient-brand mx-auto mb-3 flex items-center justify-center">
                  <v.icon size={22} className="text-primary-foreground" />
                </div>
                <h4 className="font-display font-bold text-foreground mb-2">{v.title}</h4>
                <p className="text-muted-foreground text-sm leading-relaxed">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-card">
        <div className="container mx-auto px-4">
          <SectionTitle title={t("أهدافنا", "Our Objectives")} subtitle={t("نعمل على تحقيق أهداف استراتيجية تخدم المجتمع اليمني", "We work to achieve strategic goals that serve Yemeni society")} />
          <div className="max-w-3xl mx-auto space-y-4">
            {objectives.map((obj, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: isRTL ? 20 : -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex items-start gap-4 bg-background p-5 rounded-xl shadow-card border border-border"
              >
                <div className="w-8 h-8 rounded-lg gradient-green flex items-center justify-center shrink-0 mt-1">
                  <span className="text-primary-foreground font-display font-bold text-sm">{i + 1}</span>
                </div>
                <p className="text-foreground leading-relaxed">{obj}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 gradient-brand relative overflow-hidden">
        <img src={decorationScattered} alt="" className="absolute bottom-0 start-0 w-56 opacity-5 pointer-events-none animate-float" />
        <div className="container mx-auto px-4 text-center">
          <SectionTitle title={t("النطاق الجغرافي", "Geographic Scope")} subtitle={t("نعمل في عدة محافظات يمنية لنصل إلى أكبر عدد من المستفيدين", "We work in several Yemeni governorates to reach the maximum number of beneficiaries")} light />
          <div className="flex flex-wrap justify-center gap-4 max-w-2xl mx-auto">
            {cities.map((city, i) => (
              <motion.div
                key={city}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ scale: 1.1 }}
                className="px-8 py-4 rounded-xl bg-primary-foreground/10 border border-primary-foreground/20 text-primary-foreground font-display font-bold"
              >
                {city}
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default About;

import { motion } from "framer-motion";
import { Eye, Target, Star, Handshake, RefreshCw, Shield } from "lucide-react";
import decorationScattered from "@/assets/decoration-scattered.svg";
import decorationSmall from "@/assets/decoration-small.svg";
import { useLanguage } from "@/contexts/LanguageContext";

const VisionMissionSection = () => {
  const { t } = useLanguage();

  const values = [
    {
      icon: Shield,
      title: t("الإنسانية والرفق", "Humanity & Compassion"),
      desc: t("نضع الإنسان في صميم كل ما نقوم به ونعمل بمبادئ الرفق والرحمة", "We put people at the heart of everything with compassion and care"),
    },
    {
      icon: Star,
      title: t("الحياد والاستقلالية", "Neutrality & Independence"),
      desc: t("نعمل بشكل مستقل ومحايد لخدمة الجميع دون تمييز", "We work independently and impartially to serve everyone without discrimination"),
    },
    {
      icon: RefreshCw,
      title: t("التحسين المستمر", "Continuous Improvement"),
      desc: t("نسعى دائماً لتطوير أساليبنا وتحسين أدائنا", "We constantly develop our methods and improve our performance"),
    },
    {
      icon: Handshake,
      title: t("الشراكة والتكامل", "Partnership & Integration"),
      desc: t("نؤمن بقوة العمل التشاركي لتحقيق أثر أكبر", "We believe in collaborative work for greater impact"),
    },
  ];

  const objectives = [
    t("الريادة في تنفيذ برامج ومشاريع التمكين الاقتصادي في الأوساط المجتمعية الفقيرة والمحرومة", "Leading implementation of economic empowerment programs in poor and marginalized communities"),
    t("المساهمة الفاعلة في إدارة الأزمات الطارئة والتقليل من آثارها السلبية في المجتمعات المتضررة", "Effective contribution to emergency crisis management and reducing negative impacts on affected communities"),
    t("التوسع في تقديم خدمات الرعاية الاجتماعية والتأهيل والتدريب ونشر المعرفة بين الشرائح الاجتماعية", "Expanding social welfare services, rehabilitation, training, and knowledge dissemination across social segments"),
  ];

  return (
    <section className="py-24 relative overflow-hidden bg-card">
      {/* Decorative background */}
      <motion.img
        src={decorationScattered}
        alt=""
        className="absolute top-0 right-0 w-80 opacity-[0.04] pointer-events-none"
        animate={{ rotate: [0, 5, 0, -5, 0] }}
        transition={{ duration: 20, repeat: Infinity }}
      />
      <motion.img
        src={decorationSmall}
        alt=""
        className="absolute bottom-10 left-10 w-48 opacity-[0.03] pointer-events-none"
        animate={{ rotate: 360 }}
        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
      />

      <div className="container mx-auto px-4 relative z-10">
        {/* Vision & Mission Cards */}
        <div className="grid md:grid-cols-2 gap-8 mb-20">
          {/* Vision */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative group"
          >
            <div className="absolute inset-0 gradient-brand rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl" />
            <div className="relative bg-background rounded-2xl p-8 md:p-10 border border-border shadow-card hover:shadow-elevated transition-all duration-500 h-full">
              <div className="flex items-center gap-3 mb-6">
                <motion.div
                  className="w-14 h-14 rounded-xl gradient-brand flex items-center justify-center"
                  whileHover={{ rotate: 10, scale: 1.1 }}
                  transition={{ type: "spring" }}
                >
                  <Eye size={24} className="text-primary-foreground" />
                </motion.div>
                <h3 className="font-display text-2xl font-bold text-foreground">
                  {t("رؤيتنا", "Our Vision")}
                </h3>
              </div>
              <div className="w-16 h-1 rounded-full gradient-green mb-6" />
              <p className="text-lg leading-relaxed text-muted-foreground font-display">
                {t(
                  "مجتمع يمني متماسك ومُمكَّن، تسوده قيم الرفق والعدالة، يتمتع بالكرامة الإنسانية وسبل العيش الكريم، وقادر على تحقيق التنمية المستدامة",
                  "A cohesive and empowered Yemeni society, governed by values of compassion and justice, enjoying human dignity and decent livelihoods, and capable of achieving sustainable development"
                )}
              </p>
            </div>
          </motion.div>

          {/* Mission */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="relative group"
          >
            <div className="absolute inset-0 gradient-green rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl" />
            <div className="relative bg-background rounded-2xl p-8 md:p-10 border border-border shadow-card hover:shadow-elevated transition-all duration-500 h-full">
              <div className="flex items-center gap-3 mb-6">
                <motion.div
                  className="w-14 h-14 rounded-xl gradient-green flex items-center justify-center"
                  whileHover={{ rotate: -10, scale: 1.1 }}
                  transition={{ type: "spring" }}
                >
                  <Target size={24} className="text-primary-foreground" />
                </motion.div>
                <h3 className="font-display text-2xl font-bold text-foreground">
                  {t("رسالتنا", "Our Mission")}
                </h3>
              </div>
              <div className="w-16 h-1 rounded-full gradient-brand mb-6" />
              <p className="text-lg leading-relaxed text-muted-foreground font-display">
                {t(
                  "نسعى لتحسين جودة حياة أفراد المجتمع والفئات الأشد ضعفاً وتحقيق أثر إيجابي من خلال برامج إنسانية وتنموية مبتكرة ومستدامة، تركّز على التمكين وبناء القدرات والاستجابة للأزمات وتعزيز الصمود والتماسك المجتمعي",
                  "We strive to improve the quality of life for community members and the most vulnerable through innovative and sustainable humanitarian and development programs, focusing on empowerment, capacity building, crisis response, and strengthening community resilience"
                )}
              </p>
            </div>
          </motion.div>
        </div>

        {/* Values */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-20"
        >
          <h3 className="font-display text-2xl font-bold text-foreground text-center mb-10">
            {t("قيمنا", "Our Values")}
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {values.map((v, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="bg-background rounded-xl p-6 border border-border shadow-card hover:shadow-elevated transition-all duration-300 text-center group"
              >
                <motion.div
                  className="w-12 h-12 rounded-lg gradient-brand mx-auto mb-4 flex items-center justify-center"
                  whileHover={{ rotate: 15 }}
                  transition={{ type: "spring" }}
                >
                  <v.icon size={20} className="text-primary-foreground" />
                </motion.div>
                <h4 className="font-display font-bold text-sm text-foreground mb-2">{v.title}</h4>
                <p className="text-muted-foreground text-xs leading-relaxed">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Strategic Objectives */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h3 className="font-display text-2xl font-bold text-foreground text-center mb-10">
            {t("أهدافنا الاستراتيجية", "Our Strategic Objectives")}
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            {objectives.map((obj, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                whileHover={{ y: -5 }}
                className="relative bg-background rounded-xl p-6 border border-border shadow-card hover:shadow-elevated transition-all"
              >
                <div className="w-10 h-10 rounded-lg gradient-green flex items-center justify-center mb-4">
                  <span className="text-primary-foreground font-display font-bold text-sm">{i + 1}</span>
                </div>
                <p className="text-muted-foreground text-sm leading-relaxed">{obj}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default VisionMissionSection;

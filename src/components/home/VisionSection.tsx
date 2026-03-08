import { motion } from "framer-motion";
import decorationWide from "@/assets/decoration-wide.svg";
import { useLanguage } from "@/contexts/LanguageContext";

const VisionSection = () => {
  const { t } = useLanguage();

  return (
    <section className="py-20 bg-card relative overflow-hidden">
      <img src={decorationWide} alt="" className="absolute top-0 left-0 w-full opacity-[0.03] pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto text-center"
        >
          <motion.h2
            className="font-display text-3xl md:text-4xl font-bold text-foreground mb-6"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            {t("رؤيتنا", "Our Vision")}
          </motion.h2>
          <div className="w-20 h-1 mx-auto rounded-full gradient-green mb-8" />
          <motion.p
            className="text-xl md:text-2xl font-display text-foreground leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            {t(
              "مجتمع يمني متماسك ومُمكَّن، تسوده قيم الرفق والعدالة، يتمتع بالكرامة الإنسانية وسبل العيش الكريم، وقادر على تحقيق التنمية المستدامة",
              "A cohesive and empowered Yemeni society, governed by values of compassion and justice, enjoying human dignity and decent livelihoods, and capable of achieving sustainable development"
            )}
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
};

export default VisionSection;

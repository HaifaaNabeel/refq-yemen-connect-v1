import { motion } from "framer-motion";
import SectionTitle from "@/components/SectionTitle";
import { useLanguage } from "@/contexts/LanguageContext";
import programsFood from "@/assets/programs-food.jpg";
import programsWash from "@/assets/programs-wash.jpg";
import programsHealth from "@/assets/programs-health.jpg";

const ImpactSection = () => {
  const { t, isRTL } = useLanguage();

  const projects = [
    {
      image: programsFood,
      title: t("مشروع السلال الغذائية - تعز", "Food Basket Project - Taiz"),
      beneficiaries: t("500 أسرة", "500 Families"),
      year: "2025",
    },
    {
      image: programsWash,
      title: t("مشروع حفر الآبار - لحج", "Well Drilling Project - Lahj"),
      beneficiaries: t("3,000+ مستفيد", "3,000+ Beneficiaries"),
      year: "2025",
    },
    {
      image: programsHealth,
      title: t("الحملة الصحية - مأرب", "Health Campaign - Marib"),
      beneficiaries: t("2,000+ مستفيد", "2,000+ Beneficiaries"),
      year: "2025",
    },
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <SectionTitle
          title={t("مشاريعنا المنفذة", "Our Implemented Projects")}
          subtitle={t("نماذج من المشاريع التي أحدثت فرقاً حقيقياً في حياة المستفيدين", "Examples of projects that made a real difference in beneficiaries' lives")}
        />

        <div className="grid md:grid-cols-3 gap-8">
          {projects.map((project, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.5 }}
              whileHover={{ y: -8 }}
              className="group relative rounded-2xl overflow-hidden shadow-card hover:shadow-elevated transition-all"
            >
              <div className="h-72 relative">
                <img src={project.image} alt={project.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/20 to-transparent" />
                <div className="absolute bottom-0 p-6 w-full">
                  <span className="inline-block px-3 py-1 rounded-full bg-secondary/90 text-secondary-foreground text-xs font-display font-medium mb-2">{project.year}</span>
                  <h3 className="font-display font-bold text-primary-foreground text-lg mb-1">{project.title}</h3>
                  <p className="text-primary-foreground/80 text-sm">{project.beneficiaries}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ImpactSection;

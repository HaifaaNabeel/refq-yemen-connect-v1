import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Heart, Droplets, Stethoscope, BookOpen, Home as HomeIcon, Zap } from "lucide-react";
import SectionTitle from "@/components/SectionTitle";
import { useLanguage } from "@/contexts/LanguageContext";
import programsFood from "@/assets/programs-food.jpg";
import programsWash from "@/assets/programs-wash.jpg";
import programsEducation from "@/assets/programs-education.jpg";
import programsHealth from "@/assets/programs-health.jpg";
import programsCapacity from "@/assets/programs-capacity.jpg";
import programsShelter from "@/assets/programs-shelter.jpg";
import decorationSmall from "@/assets/decoration-small.svg";

const ProgramsSection = () => {
  const { t, isRTL } = useLanguage();
  const Arrow = isRTL ? ArrowLeft : ArrowRight;

  const programs = [
    { icon: Heart, title: t("الأمن الغذائي وسبل العيش", "Food Security & Livelihoods"), image: programsFood, desc: t("تقديم المساعدات الغذائية وتعزيز سبل العيش المستدامة", "Providing food assistance and promoting sustainable livelihoods") },
    { icon: Droplets, title: t("المياه والإصحاح البيئي", "WASH"), image: programsWash, desc: t("تحسين البنية التحتية للمياه والنظافة", "Improving water infrastructure and hygiene") },
    { icon: Stethoscope, title: t("الصحة والتغذية", "Health & Nutrition"), image: programsHealth, desc: t("تقديم الخدمات الصحية والتغذوية للمجتمعات المتضررة", "Providing health and nutrition services to affected communities") },
    { icon: BookOpen, title: t("التعليم والحماية", "Education & Protection"), image: programsEducation, desc: t("دعم التعليم وحماية الفئات الأكثر ضعفاً", "Supporting education and protecting the most vulnerable") },
    { icon: HomeIcon, title: t("المأوى", "Shelter"), image: programsShelter, desc: t("توفير المأوى الملائم للنازحين والمتضررين", "Providing adequate shelter for the displaced and affected") },
    { icon: Zap, title: t("التمكين وبناء القدرات", "Empowerment & Capacity Building"), image: programsCapacity, desc: t("تعزيز قدرات الأفراد والمجتمعات المحلية", "Strengthening the capacities of individuals and local communities") },
  ];

  return (
    <section className="py-20 gradient-brand relative overflow-hidden">
      <img src={decorationSmall} alt="" className="absolute top-10 right-10 w-40 opacity-5 animate-float pointer-events-none" />
      <img src={decorationSmall} alt="" className="absolute bottom-10 left-20 w-32 opacity-5 animate-float-reverse pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        <SectionTitle
          title={t("مجالات عملنا", "Our Fields of Work")}
          subtitle={t("نعمل عبر قطاعات متعددة لتلبية احتياجات المجتمعات الأكثر ضعفاً", "We work across multiple sectors to meet the needs of the most vulnerable communities")}
          light
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {programs.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              whileHover={{ y: -8 }}
              className="group bg-primary-foreground/5 backdrop-blur-sm rounded-xl overflow-hidden border border-primary-foreground/10 hover:border-primary-foreground/30 transition-all"
            >
              <div className="h-48 overflow-hidden relative">
                <img src={p.image} alt={p.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/50 to-transparent" />
              </div>
              <div className="p-5">
                <div className="flex items-center gap-2 mb-2">
                  <motion.div whileHover={{ rotate: 15 }} transition={{ type: "spring" }}>
                    <p.icon size={18} className="text-secondary-light" />
                  </motion.div>
                  <h3 className="font-display font-bold text-primary-foreground text-sm">{p.title}</h3>
                </div>
                <p className="text-primary-foreground/70 text-xs leading-relaxed">{p.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
        <motion.div
          className="text-center mt-10"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <Link
            to="/programs"
            className="inline-flex items-center gap-2 px-8 py-3 rounded-lg bg-primary-foreground text-primary font-display font-semibold text-sm hover:bg-primary-foreground/90 transition-colors"
          >
            {t("استعرض جميع البرامج", "Explore All Programs")}
            <Arrow size={16} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default ProgramsSection;

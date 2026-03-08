import Layout from "@/components/Layout";
import SectionTitle from "@/components/SectionTitle";
import { motion } from "framer-motion";
import { Heart, Droplets, Stethoscope, BookOpen, Home as HomeIcon, Zap } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import programsFood from "@/assets/programs-food.jpg";
import programsWash from "@/assets/programs-wash.jpg";
import programsEducation from "@/assets/programs-education.jpg";
import programsHealth from "@/assets/programs-health.jpg";
import programsCapacity from "@/assets/programs-capacity.jpg";
import programsShelter from "@/assets/programs-shelter.jpg";
import decorationWide from "@/assets/decoration-wide.svg";

const Programs = () => {
  const { t, isRTL } = useLanguage();

  const programs = [
    {
      icon: Heart,
      title: t("الأمن الغذائي وسبل العيش", "Food Security & Livelihoods"),
      image: programsFood,
      desc: t("نعمل على تقديم المساعدات الغذائية العينية والنقدية للفئات الأشد ضعفاً، وتعزيز سبل العيش من خلال برامج التمكين الاقتصادي.", "We provide in-kind and cash food assistance to the most vulnerable, and enhance livelihoods through economic empowerment programs."),
      details: [
        t("توزيع السلال الغذائية", "Food basket distribution"),
        t("التحويلات النقدية", "Cash transfers"),
        t("دعم المشاريع الصغيرة", "Small business support"),
        t("برامج التمكين الاقتصادي", "Economic empowerment programs"),
      ],
    },
    {
      icon: Droplets,
      title: t("المياه والنظافة والإصحاح البيئي", "Water, Sanitation & Hygiene (WASH)"),
      image: programsWash,
      desc: t("تحسين البنية التحتية للمياه والصرف الصحي وتعزيز ممارسات النظافة.", "Improving water and sanitation infrastructure and promoting hygiene practices."),
      details: [
        t("حفر وتأهيل الآبار", "Well drilling and rehabilitation"),
        t("بناء شبكات المياه", "Water network construction"),
        t("حملات التوعية الصحية", "Health awareness campaigns"),
        t("توزيع مواد النظافة", "Hygiene materials distribution"),
      ],
    },
    {
      icon: Stethoscope,
      title: t("الصحة والتغذية", "Health & Nutrition"),
      image: programsHealth,
      desc: t("تقديم الخدمات الصحية والتغذوية للمجتمعات المتضررة وخاصة الأطفال والنساء.", "Providing health and nutrition services to affected communities, especially children and women."),
      details: [
        t("العيادات الصحية المتنقلة", "Mobile health clinics"),
        t("برامج التغذية التكميلية", "Supplementary nutrition programs"),
        t("التوعية الصحية", "Health awareness"),
        t("دعم المرافق الصحية", "Health facility support"),
      ],
    },
    {
      icon: BookOpen,
      title: t("التعليم والحماية", "Education & Protection"),
      image: programsEducation,
      desc: t("دعم قطاع التعليم وتوفير بيئة تعليمية آمنة، مع تقديم خدمات الحماية.", "Supporting the education sector and providing a safe learning environment with protection services."),
      details: [
        t("تأهيل المدارس", "School rehabilitation"),
        t("توفير المستلزمات التعليمية", "Educational supplies provision"),
        t("برامج الدعم النفسي", "Psychosocial support programs"),
        t("حماية الأطفال", "Child protection"),
      ],
    },
    {
      icon: HomeIcon,
      title: t("المأوى", "Shelter"),
      image: programsShelter,
      desc: t("توفير المأوى الملائم للنازحين والمتضررين من النزاعات والكوارث.", "Providing adequate shelter for those displaced by conflicts and disasters."),
      details: [
        t("بناء وتأهيل المساكن", "Housing construction and rehabilitation"),
        t("توزيع مواد الإيواء", "Shelter materials distribution"),
        t("دعم النازحين", "IDP support"),
        t("الإسكان الطارئ", "Emergency housing"),
      ],
    },
    {
      icon: Zap,
      title: t("التمكين وبناء القدرات", "Empowerment & Capacity Building"),
      image: programsCapacity,
      desc: t("تعزيز قدرات الأفراد والمجتمعات المحلية ومنظمات المجتمع المدني.", "Strengthening the capacities of individuals, local communities, and civil society organizations."),
      details: [
        t("التدريب المهني", "Vocational training"),
        t("بناء القدرات المؤسسية", "Institutional capacity building"),
        t("التوعية المجتمعية", "Community awareness"),
        t("دعم المبادرات المحلية", "Local initiative support"),
      ],
    },
  ];

  return (
    <Layout>
      <section className="gradient-brand py-20 relative overflow-hidden">
        <img src={decorationWide} alt="" className="absolute bottom-0 left-0 w-full opacity-5 pointer-events-none" />
        <div className="container mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl">
            <h1 className="font-display text-4xl md:text-5xl font-bold text-primary-foreground mb-4">{t("برامجنا ومجالات عملنا", "Our Programs & Fields of Work")}</h1>
            <p className="text-primary-foreground/80 text-lg leading-relaxed">
              {t("نعمل عبر قطاعات متعددة لتلبية احتياجات المجتمعات الأكثر ضعفاً في اليمن", "We work across multiple sectors to meet the needs of the most vulnerable communities in Yemen")}
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 space-y-16">
          {programs.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className={`grid md:grid-cols-2 gap-8 items-center`}
            >
              <div className={`${i % 2 === 1 ? "md:order-2" : ""}`}>
                <motion.div
                  className="rounded-2xl overflow-hidden shadow-elevated"
                  whileHover={{ scale: 1.02 }}
                  transition={{ type: "spring" }}
                >
                  <img src={p.image} alt={p.title} className="w-full h-72 object-cover" />
                </motion.div>
              </div>
              <div className={`${i % 2 === 1 ? "md:order-1" : ""}`}>
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-12 h-12 rounded-xl gradient-brand flex items-center justify-center">
                    <p.icon size={22} className="text-primary-foreground" />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-foreground">{p.title}</h3>
                </div>
                <p className="text-muted-foreground leading-relaxed mb-4">{p.desc}</p>
                <ul className="space-y-2">
                  {p.details.map((d) => (
                    <li key={d} className="flex items-center gap-2 text-sm text-foreground">
                      <div className="w-2 h-2 rounded-full bg-secondary shrink-0" />
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </Layout>
  );
};

export default Programs;

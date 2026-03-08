import { useState, useEffect } from "react";
import Layout from "@/components/Layout";
import SectionTitle from "@/components/SectionTitle";
import { motion } from "framer-motion";
import { Calendar, ArrowLeft, ArrowRight } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { supabase } from "@/integrations/supabase/client";
import programsFood from "@/assets/programs-food.jpg";
import programsWash from "@/assets/programs-wash.jpg";
import programsEducation from "@/assets/programs-education.jpg";
import programsHealth from "@/assets/programs-health.jpg";
import programsCapacity from "@/assets/programs-capacity.jpg";
import programsShelter from "@/assets/programs-shelter.jpg";

const categoryImages: Record<string, string> = {
  "food-security": programsFood,
  "wash": programsWash,
  "health": programsHealth,
  "education": programsEducation,
  "capacity": programsCapacity,
  "shelter": programsShelter,
};

const categoryLabels: Record<string, { ar: string; en: string }> = {
  "food-security": { ar: "الأمن الغذائي", en: "Food Security" },
  "wash": { ar: "المياه والإصحاح", en: "WASH" },
  "health": { ar: "الصحة والتغذية", en: "Health & Nutrition" },
  "education": { ar: "التعليم والحماية", en: "Education" },
  "capacity": { ar: "بناء القدرات", en: "Capacity Building" },
  "shelter": { ar: "المأوى", en: "Shelter" },
};

const News = () => {
  const { t, isRTL } = useLanguage();
  const Arrow = isRTL ? ArrowLeft : ArrowRight;
  const [active, setActive] = useState("all");
  const [newsItems, setNewsItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNews = async () => {
      const { data } = await supabase
        .from("news")
        .select("*")
        .eq("is_active", true)
        .order("date", { ascending: false });
      if (data) setNewsItems(data);
      setLoading(false);
    };
    fetchNews();
  }, []);

  const categories = [
    { value: "all", label: t("الكل", "All") },
    ...Object.entries(categoryLabels).map(([value, labels]) => ({
      value,
      label: t(labels.ar, labels.en),
    })),
  ];

  const filtered = active === "all" ? newsItems : newsItems.filter((n) => n.category === active);

  return (
    <Layout>
      <section className="gradient-brand py-20">
        <div className="container mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl">
            <h1 className="font-display text-4xl md:text-5xl font-bold text-primary-foreground mb-4">{t("أخبار المشاريع", "Project News")}</h1>
            <p className="text-primary-foreground/80 text-lg leading-relaxed">
              {t("تابع آخر أخبار مشاريعنا وأنشطتنا في مختلف المحافظات اليمنية", "Follow our latest projects and activities across Yemeni governorates")}
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap gap-2 mb-12 justify-center">
            {categories.map((cat) => (
              <button
                key={cat.value}
                onClick={() => setActive(cat.value)}
                className={`px-5 py-2 rounded-full font-display text-sm font-medium transition-all ${
                  active === cat.value ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:bg-border"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {loading ? (
            <div className="text-center py-16"><p className="text-muted-foreground">{t("جاري التحميل...", "Loading...")}</p></div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filtered.map((item, i) => {
                const image = item.image_url || categoryImages[item.category] || programsFood;
                const catLabel = categoryLabels[item.category];
                return (
                  <motion.article
                    key={item.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    whileHover={{ y: -5 }}
                    className="group bg-card rounded-2xl overflow-hidden shadow-card border border-border hover:shadow-elevated transition-all"
                  >
                    <div className="h-52 overflow-hidden">
                      <img src={image} alt={t(item.title_ar, item.title_en)} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    </div>
                    <div className="p-6">
                      <div className="flex items-center gap-3 mb-3">
                        <span className="px-3 py-1 rounded-full bg-secondary/10 text-secondary text-xs font-display font-medium">
                          {catLabel ? t(catLabel.ar, catLabel.en) : item.category}
                        </span>
                        <span className="flex items-center gap-1 text-muted-foreground text-xs">
                          <Calendar size={12} />
                          {new Date(item.date).toLocaleDateString(isRTL ? "ar-YE" : "en-US")}
                        </span>
                      </div>
                      <h3 className="font-display font-bold text-foreground mb-2 leading-snug">{t(item.title_ar, item.title_en)}</h3>
                      <p className="text-muted-foreground text-sm leading-relaxed mb-4">{t(item.excerpt_ar || "", item.excerpt_en || "")}</p>
                      <button className="inline-flex items-center gap-1 text-primary font-display font-semibold text-sm hover:text-primary-light transition-colors">
                        {t("اقرأ المزيد", "Read More")}
                        <Arrow size={14} />
                      </button>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
};

export default News;

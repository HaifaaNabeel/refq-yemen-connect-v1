import { motion } from "framer-motion";
import { Calendar, ArrowLeft, ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import SectionTitle from "@/components/SectionTitle";
import { useLanguage } from "@/contexts/LanguageContext";
import { supabase } from "@/integrations/supabase/client";
import programsFood from "@/assets/programs-food.jpg";
import programsWash from "@/assets/programs-wash.jpg";
import programsHealth from "@/assets/programs-health.jpg";
import programsEducation from "@/assets/programs-education.jpg";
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

const NewsSliderSection = () => {
  const { t, isRTL } = useLanguage();
  const Arrow = isRTL ? ArrowLeft : ArrowRight;
  const [current, setCurrent] = useState(0);
  const [newsItems, setNewsItems] = useState<any[]>([]);

  useEffect(() => {
    const fetchNews = async () => {
      const { data } = await supabase
        .from("news")
        .select("*")
        .eq("is_active", true)
        .order("date", { ascending: false })
        .limit(6);
      if (data) setNewsItems(data);
    };
    fetchNews();
  }, []);

  const itemsPerView = 3;
  const maxIndex = Math.max(0, newsItems.length - itemsPerView);

  useEffect(() => {
    if (newsItems.length === 0) return;
    const timer = setInterval(() => {
      setCurrent((prev) => (prev >= maxIndex ? 0 : prev + 1));
    }, 5000);
    return () => clearInterval(timer);
  }, [maxIndex, newsItems.length]);

  if (newsItems.length === 0) return null;

  return (
    <section className="py-20 bg-card">
      <div className="container mx-auto px-4">
        <SectionTitle
          title={t("آخر أخبار المشاريع", "Latest Project News")}
          subtitle={t("تابع أحدث مشاريعنا وأنشطتنا الميدانية", "Follow our latest projects and field activities")}
        />

        <div className="relative">
          <button
            onClick={() => setCurrent((prev) => Math.max(0, prev - 1))}
            className="absolute -start-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-card shadow-elevated border border-border flex items-center justify-center hover:bg-muted transition-colors hidden md:flex"
            disabled={current === 0}
          >
            {isRTL ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
          </button>
          <button
            onClick={() => setCurrent((prev) => Math.min(maxIndex, prev + 1))}
            className="absolute -end-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-card shadow-elevated border border-border flex items-center justify-center hover:bg-muted transition-colors hidden md:flex"
            disabled={current === maxIndex}
          >
            {isRTL ? <ChevronLeft size={20} /> : <ChevronRight size={20} />}
          </button>

          <div className="overflow-hidden mx-4">
            <motion.div
              className="flex gap-6"
              animate={{ x: isRTL ? current * (100 / itemsPerView) + "%" : -(current * (100 / itemsPerView)) + "%" }}
              transition={{ type: "spring", stiffness: 200, damping: 30 }}
            >
              {newsItems.map((item) => {
                const image = item.image_url || categoryImages[item.category] || programsFood;
                const catLabel = categoryLabels[item.category];
                return (
                  <motion.article
                    key={item.id}
                    className="min-w-[calc(33.333%-16px)] max-md:min-w-[calc(100%-16px)] group bg-background rounded-2xl overflow-hidden shadow-card border border-border hover:shadow-elevated transition-all flex-shrink-0"
                    whileHover={{ y: -5 }}
                  >
                    <div className="h-48 overflow-hidden relative">
                      <img src={image} alt={t(item.title_ar, item.title_en)} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                      <span className="absolute top-3 start-3 px-3 py-1 rounded-full bg-secondary/90 text-secondary-foreground text-xs font-display font-medium">
                        {catLabel ? t(catLabel.ar, catLabel.en) : item.category}
                      </span>
                    </div>
                    <div className="p-5">
                      <span className="flex items-center gap-1 text-muted-foreground text-xs mb-2">
                        <Calendar size={12} />
                        {new Date(item.date).toLocaleDateString(isRTL ? "ar-YE" : "en-US")}
                      </span>
                      <h3 className="font-display font-bold text-foreground mb-2 text-sm leading-snug">{t(item.title_ar, item.title_en)}</h3>
                      <p className="text-muted-foreground text-xs leading-relaxed line-clamp-2">{t(item.excerpt_ar || "", item.excerpt_en || "")}</p>
                    </div>
                  </motion.article>
                );
              })}
            </motion.div>
          </div>

          <div className="flex justify-center gap-2 mt-8">
            {Array.from({ length: maxIndex + 1 }).map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`h-2 rounded-full transition-all duration-300 ${i === current ? "w-8 bg-primary" : "w-2 bg-border"}`}
              />
            ))}
          </div>
        </div>

        <div className="text-center mt-8">
          <Link
            to="/news"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg border border-primary text-primary font-display font-semibold text-sm hover:bg-primary hover:text-primary-foreground transition-all"
          >
            {t("جميع الأخبار", "All News")}
            <Arrow size={14} />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default NewsSliderSection;

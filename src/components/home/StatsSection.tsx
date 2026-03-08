import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import { Users, Briefcase, MapPin, Heart } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import decorationSmall from "@/assets/decoration-small.svg";

const AnimatedCounter = ({ target, suffix = "" }: { target: number; suffix?: string }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const duration = 2000;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [isInView, target]);

  return <span ref={ref}>{count.toLocaleString()}{suffix}</span>;
};

const StatsSection = () => {
  const { t } = useLanguage();

  const stats = [
    { icon: Users, value: 50000, suffix: "+", label: t("مستفيد", "Beneficiaries") },
    { icon: Briefcase, value: 120, suffix: "+", label: t("مشروع منفذ", "Projects Implemented") },
    { icon: MapPin, value: 5, suffix: "", label: t("محافظات يمنية", "Yemeni Governorates") },
    { icon: Heart, value: 20, suffix: "+", label: t("شريك محلي ودولي", "Local & International Partners") },
  ];

  return (
    <section className="py-16 bg-card relative overflow-hidden">
      <motion.img
        src={decorationSmall}
        alt=""
        className="absolute top-1/2 -translate-y-1/2 right-0 w-32 opacity-[0.03] pointer-events-none"
        animate={{ rotate: 360 }}
        transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
      />

      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12, duration: 0.6 }}
              className="text-center p-6 group"
            >
              <motion.div
                className="w-16 h-16 rounded-2xl gradient-brand mx-auto mb-4 flex items-center justify-center shadow-card"
                whileHover={{ scale: 1.15, rotate: 8 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <stat.icon size={26} className="text-primary-foreground" />
              </motion.div>
              <div className="font-display text-3xl md:text-4xl font-bold text-primary mb-1">
                <AnimatedCounter target={stat.value} suffix={stat.suffix} />
              </div>
              <div className="text-muted-foreground text-sm">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;

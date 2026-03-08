import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";
import heroImage from "@/assets/hero-image.jpg";
import logoWhite from "@/assets/logo-white.png";
import decorationScattered from "@/assets/decoration-scattered.svg";
import decorationSmall from "@/assets/decoration-small.svg";
import { useLanguage } from "@/contexts/LanguageContext";

const HeroSection = () => {
  const { t, isRTL } = useLanguage();
  const Arrow = isRTL ? ArrowLeft : ArrowRight;

  return (
    <section className="relative min-h-[92vh] flex items-center overflow-hidden">
      <div className="absolute inset-0">
        <img src={heroImage} alt="" className="w-full h-full object-cover" />
        <div className="absolute inset-0 gradient-hero" />
      </div>

      {/* Animated floating decorations */}
      <motion.img
        src={decorationScattered}
        alt=""
        className="absolute top-10 right-10 w-72 opacity-[0.08] pointer-events-none"
        animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.img
        src={decorationSmall}
        alt=""
        className="absolute bottom-20 left-10 w-48 opacity-[0.05] pointer-events-none"
        animate={{ y: [0, 15, 0], rotate: [0, -8, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.img
        src={decorationSmall}
        alt=""
        className="absolute top-1/3 right-1/4 w-24 opacity-[0.04] pointer-events-none"
        animate={{ rotate: 360 }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
      />

      {/* Animated circles */}
      <motion.div
        className="absolute top-1/4 right-1/3 w-96 h-96 rounded-full border border-primary-foreground/5"
        animate={{ scale: [1, 1.15, 1] }}
        transition={{ duration: 8, repeat: Infinity }}
      />
      <motion.div
        className="absolute bottom-1/3 left-1/4 w-64 h-64 rounded-full border border-primary-foreground/5"
        animate={{ scale: [1.1, 1, 1.1] }}
        transition={{ duration: 6, repeat: Infinity }}
      />

      <div className="relative container mx-auto px-4 py-20">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 2.2 }}
          className="max-w-3xl"
        >
          <motion.img
            src={logoWhite}
            alt={t("رفق", "Refq")}
            className="h-28 mb-8"
            initial={{ opacity: 0, scale: 0.5, rotate: -10 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ delay: 2.4, duration: 0.7, type: "spring" }}
          />
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground leading-tight mb-5">
            <motion.span
              initial={{ opacity: 0, x: isRTL ? 30 : -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 2.6, duration: 0.6 }}
              className="block"
            >
              {t("أمل يتجدد، وكرامة تُصان،", "Renewed hope, preserved dignity,")}
            </motion.span>
            <motion.span
              className="text-secondary-light block"
              initial={{ opacity: 0, x: isRTL ? 30 : -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 2.9, duration: 0.6 }}
            >
              {t("وتنمية تستمر", "and sustainable development")}
            </motion.span>
          </h1>
          <motion.p
            className="text-primary-foreground/80 text-lg md:text-xl mb-10 max-w-xl leading-relaxed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 3.2 }}
          >
            {t(
              "نسعى لتحسين جودة حياة الفئات الأشد ضعفاً من خلال برامج إنسانية وتنموية مبتكرة ومستدامة",
              "We strive to improve the quality of life for the most vulnerable through innovative and sustainable humanitarian and development programs"
            )}
          </motion.p>
          <motion.div
            className="flex flex-wrap gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 3.5 }}
          >
            <Link
              to="/about"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl gradient-green text-primary-foreground font-display font-semibold text-sm hover:opacity-90 transition-all shadow-elevated hover:scale-105 active:scale-95"
            >
              {t("تعرف علينا", "About Us")}
              <Arrow size={18} />
            </Link>
            <Link
              to="/programs"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl border-2 border-primary-foreground/30 text-primary-foreground font-display font-semibold text-sm hover:bg-primary-foreground/10 transition-all hover:border-primary-foreground/50"
            >
              {t("برامجنا", "Our Programs")}
            </Link>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 10, 0] }}
        transition={{ delay: 4, y: { repeat: Infinity, duration: 1.5 } }}
      >
        <div className="w-6 h-10 rounded-full border-2 border-primary-foreground/30 flex items-start justify-center p-1.5">
          <motion.div
            className="w-1.5 h-3 rounded-full bg-primary-foreground/50"
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
        </div>
      </motion.div>
    </section>
  );
};

export default HeroSection;

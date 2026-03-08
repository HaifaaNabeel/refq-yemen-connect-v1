import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Phone, Mail, MapPin } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import decorationScattered from "@/assets/decoration-scattered.svg";
import decorationWide from "@/assets/decoration-wide.svg";
import logoWhite from "@/assets/logo-white.png";

const CtaSection = () => {
  const { t, isRTL } = useLanguage();
  const Arrow = isRTL ? ArrowLeft : ArrowRight;

  const contactItems = [
    { icon: Phone, text: "+967 737 999 013" },
    { icon: Mail, text: "rfsd.org@gmail.com" },
    { icon: MapPin, text: t("تعز، اليمن - شارع جمال، جولة الإخوة", "Taiz, Yemen - Jamal St., Al-Ikhwa Roundabout") },
  ];

  return (
    <section className="relative py-24 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 gradient-brand" />

      {/* Decorations */}
      <motion.img
        src={decorationScattered}
        alt=""
        className="absolute top-0 right-0 w-96 opacity-[0.06] pointer-events-none"
        animate={{ y: [0, -15, 0], rotate: [0, 3, 0] }}
        transition={{ duration: 10, repeat: Infinity }}
      />
      <motion.img
        src={decorationWide}
        alt=""
        className="absolute bottom-0 left-0 w-full opacity-[0.04] pointer-events-none"
      />

      {/* Animated circles */}
      <motion.div
        className="absolute top-20 left-20 w-64 h-64 rounded-full border border-primary-foreground/5"
        animate={{ scale: [1, 1.2, 1], opacity: [0.05, 0.1, 0.05] }}
        transition={{ duration: 6, repeat: Infinity }}
      />
      <motion.div
        className="absolute bottom-10 right-10 w-40 h-40 rounded-full border border-primary-foreground/5"
        animate={{ scale: [1.2, 1, 1.2], opacity: [0.08, 0.03, 0.08] }}
        transition={{ duration: 8, repeat: Infinity }}
      />

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left - CTA content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <motion.img
              src={logoWhite}
              alt="Refq"
              className="h-16 mb-6 opacity-80"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 0.8 }}
              viewport={{ once: true }}
            />
            <h2 className="font-display text-3xl md:text-4xl font-bold text-primary-foreground mb-4 leading-tight">
              {t("كن جزءاً من التغيير", "Be Part of the Change")}
            </h2>
            <p className="text-primary-foreground/70 text-lg leading-relaxed mb-8 max-w-lg">
              {t(
                "نؤمن أن التنمية الحقيقية تبدأ من الإنسان. تواصل معنا لمعرفة المزيد عن برامجنا وكيف يمكنك المساهمة في بناء مستقبل أفضل للمجتمع اليمني",
                "We believe true development starts with people. Contact us to learn more about our programs and how you can contribute to building a better future for Yemeni society"
              )}
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-primary-foreground text-primary font-display font-bold text-sm hover:bg-primary-foreground/90 transition-all shadow-elevated hover:scale-105 active:scale-95"
              >
                {t("تواصل معنا", "Contact Us")}
                <Arrow size={16} />
              </Link>
              <Link
                to="/programs"
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl border-2 border-primary-foreground/30 text-primary-foreground font-display font-semibold text-sm hover:bg-primary-foreground/10 transition-all"
              >
                {t("تعرف على برامجنا", "Explore Our Programs")}
              </Link>
            </div>
          </motion.div>

          {/* Right - Contact info cards */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="space-y-4"
          >
            {contactItems.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: isRTL ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + i * 0.1 }}
                whileHover={{ x: isRTL ? -8 : 8 }}
                className="flex items-center gap-4 bg-primary-foreground/5 backdrop-blur-sm rounded-xl p-5 border border-primary-foreground/10 hover:border-primary-foreground/25 transition-all"
              >
                <div className="w-11 h-11 rounded-lg bg-primary-foreground/10 flex items-center justify-center flex-shrink-0">
                  <item.icon size={20} className="text-primary-foreground/80" />
                </div>
                <span className="text-primary-foreground/80 text-sm font-display">{item.text}</span>
              </motion.div>
            ))}

            {/* Social links */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
              className="flex gap-3 pt-2"
            >
              {[
                { name: "X", url: "https://x.com/RefqYemen" },
                { name: "FB", url: "https://www.facebook.com/RefqYemen" },
                { name: "IG", url: "https://www.instagram.com/refqyemen" },
                { name: "YT", url: "https://youtube.com/@refqyemen" },
              ].map((social) => (
                <motion.a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.15, y: -3 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-10 h-10 rounded-lg bg-primary-foreground/10 border border-primary-foreground/10 flex items-center justify-center text-primary-foreground/70 text-xs font-bold hover:bg-primary-foreground/20 transition-colors"
                >
                  {social.name}
                </motion.a>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default CtaSection;

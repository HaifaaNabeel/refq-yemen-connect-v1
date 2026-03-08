import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import logoColor from "@/assets/logo-color.png";
import decorationSmall from "@/assets/decoration-small.svg";

const PageLoader = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-background"
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
        >
          {/* Spinning decorations */}
          <motion.img
            src={decorationSmall}
            alt=""
            className="absolute w-40 opacity-[0.06]"
            animate={{ rotate: 360 }}
            transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
          />
          <motion.img
            src={decorationSmall}
            alt=""
            className="absolute w-72 opacity-[0.03]"
            animate={{ rotate: -360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          />

          <div className="flex flex-col items-center gap-6">
            {/* Logo with draw-in effect */}
            <motion.img
              src={logoColor}
              alt="رفق"
              className="h-20"
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            />

            {/* Loading bar */}
            <div className="w-48 h-1 rounded-full bg-border overflow-hidden">
              <motion.div
                className="h-full rounded-full gradient-green"
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 1.8, ease: "easeInOut", delay: 0.3 }}
              />
            </div>

            {/* Pulsing dots */}
            <div className="flex gap-1.5">
              {[0, 1, 2].map((i) => (
                <motion.div
                  key={i}
                  className="w-2 h-2 rounded-full bg-primary"
                  animate={{ opacity: [0.3, 1, 0.3], scale: [0.8, 1.2, 0.8] }}
                  transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }}
                />
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default PageLoader;

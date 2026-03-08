import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Eye, EyeOff, Lock, Mail, ArrowRight, ArrowLeft, Globe, Shield } from "lucide-react";
import logoColor from "@/assets/logo-color.png";
import logoWhite from "@/assets/logo-white.png";
import decorationScattered from "@/assets/decoration-scattered.svg";
import decorationSmall from "@/assets/decoration-small.svg";
import decorationWide from "@/assets/decoration-wide.svg";
import heroImage from "@/assets/hero-image.jpg";
import { motion, AnimatePresence } from "framer-motion";
const ADMIN_EMAIL = "admin@refq.org";
const ADMIN_PASSWORD = "refq2024";

const Login = () => {
  const { t, isRTL, toggleLanguage, lang } = useLanguage();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const Arrow = isRTL ? ArrowLeft : ArrowRight;

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
      localStorage.setItem("admin_authenticated", "true");
      navigate("/admin");
    } else {
      setError(t("البريد الإلكتروني أو كلمة المرور غير صحيحة", "Invalid email or password"));
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex" dir={isRTL ? "rtl" : "ltr"}>
      {/* Left / Branding Panel */}
      <div className="hidden lg:flex lg:w-1/2 relative gradient-brand overflow-hidden flex-col justify-between p-12">
        <img src={decorationScattered} alt="" className="absolute inset-0 w-full h-full object-cover opacity-[0.05] pointer-events-none" />
        <img src={decorationWide} alt="" className="absolute bottom-0 left-0 w-full opacity-[0.08] pointer-events-none" />
        <img src={decorationSmall} alt="" className="absolute top-16 end-16 w-36 opacity-10 animate-float pointer-events-none" />
        <img src={decorationSmall} alt="" className="absolute bottom-24 start-8 w-28 opacity-10 animate-float-reverse pointer-events-none rotate-90" />

        <div className="absolute inset-0 z-0">
          <img src={heroImage} alt="" className="w-full h-full object-cover opacity-10" />
        </div>

        <div className="relative z-10">
          <motion.img
            src={logoWhite}
            alt={t("رفق", "Refq")}
            className="h-16 w-auto mb-2"
            initial={{ opacity: 0, x: isRTL ? 20 : -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          />
        </div>

        <motion.div
          className="relative z-10 space-y-6"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.7 }}
        >
          <h2 className="font-display text-3xl xl:text-4xl font-bold text-primary-foreground leading-tight">
            {t("لوحة إدارة المحتوى", "Content Management Dashboard")}
          </h2>
          <p className="text-primary-foreground/70 text-lg leading-relaxed max-w-md">
            {t(
              "قم بإدارة أخبار المشاريع والمحتوى الخاص بمؤسسة رفق للتنمية الاجتماعية بسهولة وكفاءة.",
              "Manage project news and content for Refq for Social Development with ease and efficiency."
            )}
          </p>

          <div className="flex flex-col gap-3 pt-4">
            {[
              { icon: Shield, text: t("إدارة أخبار المشاريع", "Manage project news") },
              { icon: Shield, text: t("إضافة وتعديل وحذف المحتوى", "Add, edit and delete content") },
              { icon: Shield, text: t("دعم اللغتين العربية والإنجليزية", "Arabic & English support") },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: isRTL ? 20 : -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + i * 0.15 }}
                className="flex items-center gap-3 text-primary-foreground/80"
              >
                <div className="w-8 h-8 rounded-lg bg-primary-foreground/10 flex items-center justify-center shrink-0">
                  <item.icon size={14} className="text-primary-foreground" />
                </div>
                <span className="text-sm">{item.text}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.p
          className="relative z-10 text-primary-foreground/40 text-xs"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          © {new Date().getFullYear()} {t("مؤسسة رفق للتنمية الاجتماعية", "Refq for Social Development")}
        </motion.p>
      </div>

      {/* Right / Form Panel */}
      <div className="flex-1 flex flex-col bg-background relative overflow-hidden">
        <img src={decorationSmall} alt="" className="absolute top-4 end-4 w-20 opacity-[0.04] pointer-events-none lg:hidden" />

        <div className="flex items-center justify-between p-4 sm:p-6">
          <img src={logoColor} alt={t("رفق", "Refq")} className="h-10 w-auto lg:hidden" />
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" onClick={toggleLanguage} className="gap-1.5 text-muted-foreground hover:text-foreground">
              <Globe size={15} />
              <span className="text-xs font-medium">{lang === "ar" ? "EN" : "عربي"}</span>
            </Button>
            <Button variant="ghost" size="sm" onClick={() => navigate("/")} className="gap-1.5 text-muted-foreground hover:text-foreground">
              <Arrow size={14} />
              <span className="text-xs">{t("العودة للموقع", "Back to site")}</span>
            </Button>
          </div>
        </div>

        <div className="flex-1 flex items-center justify-center px-6 sm:px-12 lg:px-20 pb-12">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="w-full max-w-[420px]"
          >
            <div className="mb-8">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.1 }}
                className="w-14 h-14 rounded-2xl gradient-brand flex items-center justify-center mb-5 shadow-glow"
              >
                <Lock size={22} className="text-primary-foreground" />
              </motion.div>
              <h1 className="font-display text-2xl sm:text-3xl font-bold text-foreground mb-2">
                {t("تسجيل الدخول", "Sign In")}
              </h1>
              <p className="text-muted-foreground text-sm">
                {t("أدخل بياناتك للوصول إلى لوحة التحكم", "Enter your credentials to access the dashboard")}
              </p>
            </div>

            <form onSubmit={handleLogin} className="space-y-5">
              <div className="space-y-2">
                <Label htmlFor="email" className="font-display text-sm font-medium text-foreground">
                  {t("البريد الإلكتروني", "Email Address")}
                </Label>
                <div className="relative group">
                  <Mail size={16} className="absolute top-1/2 -translate-y-1/2 start-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
                  <Input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="admin@refq.org"
                    className="ps-11 h-12 rounded-xl bg-muted/40 border-border/50 focus:bg-background focus:border-primary transition-all text-sm"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="password" className="font-display text-sm font-medium text-foreground">
                  {t("كلمة المرور", "Password")}
                </Label>
                <div className="relative group">
                  <Lock size={16} className="absolute top-1/2 -translate-y-1/2 start-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="ps-11 pe-11 h-12 rounded-xl bg-muted/40 border-border/50 focus:bg-background focus:border-primary transition-all text-sm"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute top-1/2 -translate-y-1/2 end-4 text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              <AnimatePresence>
                {error && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="overflow-hidden"
                  >
                    <p className="text-destructive text-sm font-medium bg-destructive/8 border border-destructive/20 px-4 py-3 rounded-xl">
                      {error}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>

              <Button
                type="submit"
                disabled={loading}
                className="w-full h-12 rounded-xl font-display font-bold text-base gradient-brand hover:opacity-90 transition-all shadow-glow disabled:opacity-60 gap-2"
              >
                {loading ? (
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                    className="w-5 h-5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full"
                  />
                ) : (
                  <>
                    {t("تسجيل الدخول", "Sign In")}
                    <Arrow size={16} />
                  </>
                )}
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Login;

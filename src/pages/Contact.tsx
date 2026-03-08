import Layout from "@/components/Layout";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Facebook, Instagram, Youtube, Twitter, Send } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { useLanguage } from "@/contexts/LanguageContext";

const Contact = () => {
  const { t, isRTL } = useLanguage();
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success(t("تم إرسال رسالتك بنجاح! سنتواصل معك قريباً.", "Your message has been sent successfully! We'll contact you soon."));
    setForm({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <Layout>
      <section className="gradient-brand py-20">
        <div className="container mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl">
            <h1 className="font-display text-4xl md:text-5xl font-bold text-primary-foreground mb-4">{t("تواصل معنا", "Contact Us")}</h1>
            <p className="text-primary-foreground/80 text-lg leading-relaxed">
              {t("نحن هنا للإجابة على استفساراتكم ونرحب بتواصلكم معنا", "We're here to answer your inquiries and welcome your communication")}
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <motion.div initial={{ opacity: 0, x: isRTL ? 30 : -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="space-y-6">
              <h2 className="font-display text-2xl font-bold text-foreground">{t("معلومات التواصل", "Contact Information")}</h2>
              <div className="space-y-4">
                <div className="flex items-start gap-3 p-4 bg-card rounded-xl border border-border">
                  <div className="w-10 h-10 rounded-lg gradient-brand flex items-center justify-center shrink-0">
                    <MapPin size={18} className="text-primary-foreground" />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-foreground text-sm mb-1">{t("العنوان", "Address")}</h4>
                    <p className="text-muted-foreground text-sm">{t("شارع جمال، جولة الاخوة، أمام مكتب الغرفة التجارية، تعز، اليمن", "Jamal St., Al-Ikhwa Roundabout, opposite Chamber of Commerce, Taiz, Yemen")}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-4 bg-card rounded-xl border border-border">
                  <div className="w-10 h-10 rounded-lg gradient-green flex items-center justify-center shrink-0">
                    <Phone size={18} className="text-primary-foreground" />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-foreground text-sm mb-1">{t("الهاتف", "Phone")}</h4>
                    <p className="text-muted-foreground text-sm" dir="ltr">+967 737 999 013</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-4 bg-card rounded-xl border border-border">
                  <div className="w-10 h-10 rounded-lg gradient-brand flex items-center justify-center shrink-0">
                    <Mail size={18} className="text-primary-foreground" />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-foreground text-sm mb-1">{t("البريد الإلكتروني", "Email")}</h4>
                    <p className="text-muted-foreground text-sm">rfsd.org@gmail.com</p>
                  </div>
                </div>
              </div>
              <div>
                <h4 className="font-display font-bold text-foreground mb-3">{t("تابعنا", "Follow Us")}</h4>
                <div className="flex gap-3">
                  {[
                    { icon: Twitter, href: "https://x.com/RefqYemen" },
                    { icon: Facebook, href: "https://www.facebook.com/RefqYemen" },
                    { icon: Instagram, href: "https://www.instagram.com/refqyemen" },
                    { icon: Youtube, href: "https://youtube.com/@refqyemen" },
                  ].map((s, i) => (
                    <a key={i} href={s.href} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-muted hover:bg-primary hover:text-primary-foreground flex items-center justify-center transition-all text-muted-foreground">
                      <s.icon size={18} />
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: isRTL ? -30 : 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="md:col-span-2">
              <div className="bg-card p-8 rounded-2xl shadow-card border border-border">
                <h2 className="font-display text-2xl font-bold text-foreground mb-6">{t("أرسل لنا رسالة", "Send Us a Message")}</h2>
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-display font-medium text-foreground mb-2">{t("الاسم الكامل", "Full Name")}</label>
                      <input type="text" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all" placeholder={t("أدخل اسمك", "Enter your name")} />
                    </div>
                    <div>
                      <label className="block text-sm font-display font-medium text-foreground mb-2">{t("البريد الإلكتروني", "Email")}</label>
                      <input type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all" placeholder={t("أدخل بريدك الإلكتروني", "Enter your email")} />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-display font-medium text-foreground mb-2">{t("الموضوع", "Subject")}</label>
                    <input type="text" required value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all" placeholder={t("موضوع الرسالة", "Message subject")} />
                  </div>
                  <div>
                    <label className="block text-sm font-display font-medium text-foreground mb-2">{t("الرسالة", "Message")}</label>
                    <textarea required rows={5} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all resize-none" placeholder={t("اكتب رسالتك هنا...", "Write your message here...")} />
                  </div>
                  <button type="submit" className="inline-flex items-center gap-2 px-8 py-3 rounded-lg gradient-brand text-primary-foreground font-display font-bold text-sm hover:opacity-90 transition-opacity shadow-elevated">
                    <Send size={16} />
                    {t("إرسال الرسالة", "Send Message")}
                  </button>
                </form>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;

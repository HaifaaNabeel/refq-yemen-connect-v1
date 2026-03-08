import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription,
} from "@/components/ui/dialog";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent,
  AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import {
  Plus, Pencil, Trash2, LogOut, Newspaper, Eye, Search, Globe, LayoutDashboard,
  Calendar, TrendingUp, ChevronDown, FileText, Home, CheckCircle, XCircle, Upload, X, Image,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import logoColor from "@/assets/logo-color.png";
import logoWhite from "@/assets/logo-white.png";
import decorationSmall from "@/assets/decoration-small.svg";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

interface NewsItem {
  id: string;
  title_ar: string;
  title_en: string;
  excerpt_ar: string | null;
  excerpt_en: string | null;
  category: string;
  date: string;
  image_url: string | null;
  is_active: boolean;
}

const categoryOptions = [
  { value: "food-security", labelAr: "الأمن الغذائي", labelEn: "Food Security", color: "bg-amber-500/10 text-amber-700" },
  { value: "wash", labelAr: "المياه والإصحاح", labelEn: "WASH", color: "bg-sky-500/10 text-sky-700" },
  { value: "health", labelAr: "الصحة والتغذية", labelEn: "Health & Nutrition", color: "bg-rose-500/10 text-rose-700" },
  { value: "education", labelAr: "التعليم والحماية", labelEn: "Education", color: "bg-violet-500/10 text-violet-700" },
  { value: "capacity", labelAr: "بناء القدرات", labelEn: "Capacity Building", color: "bg-emerald-500/10 text-emerald-700" },
  { value: "shelter", labelAr: "المأوى", labelEn: "Shelter", color: "bg-orange-500/10 text-orange-700" },
];

const Admin = () => {
  const { t, isRTL, toggleLanguage, lang } = useLanguage();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [news, setNews] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [filterCategory, setFilterCategory] = useState("all");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [editItem, setEditItem] = useState<NewsItem | null>(null);
  const [viewItem, setViewItem] = useState<NewsItem | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const [form, setForm] = useState({
    title_ar: "", title_en: "", excerpt_ar: "", excerpt_en: "", category: "", date: "", image_url: "", is_active: true,
  });
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  // Check auth
  useEffect(() => {
    const isAuth = localStorage.getItem("admin_authenticated");
    if (isAuth !== "true") navigate("/login");
  }, [navigate]);

  // Fetch news
  const fetchNews = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from("news")
      .select("*")
      .order("date", { ascending: false });
    if (!error && data) setNews(data);
    setLoading(false);
  };

  useEffect(() => { fetchNews(); }, []);

  const handleLogout = () => {
    localStorage.removeItem("admin_authenticated");
    navigate("/login");
  };

  const openCreate = () => {
    setEditItem(null);
    setImageFile(null);
    setImagePreview(null);
    setForm({ title_ar: "", title_en: "", excerpt_ar: "", excerpt_en: "", category: "", date: new Date().toISOString().split("T")[0], image_url: "", is_active: true });
    setDialogOpen(true);
  };

  const openEdit = (item: NewsItem) => {
    setEditItem(item);
    setImageFile(null);
    setImagePreview(item.image_url || null);
    setForm({
      title_ar: item.title_ar, title_en: item.title_en,
      excerpt_ar: item.excerpt_ar || "", excerpt_en: item.excerpt_en || "",
      category: item.category, date: item.date, image_url: item.image_url || "",
      is_active: item.is_active,
    });
    setDialogOpen(true);
  };

  const uploadImage = async (file: File): Promise<string | null> => {
    const fileExt = file.name.split(".").pop();
    const fileName = `${Date.now()}-${Math.random().toString(36).substring(2)}.${fileExt}`;
    const { error } = await supabase.storage.from("news-images").upload(fileName, file);
    if (error) {
      toast({ title: t("خطأ في رفع الصورة", "Image upload error"), description: error.message, variant: "destructive" });
      return null;
    }
    const { data: urlData } = supabase.storage.from("news-images").getPublicUrl(fileName);
    return urlData.publicUrl;
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const removeImage = () => {
    setImageFile(null);
    setImagePreview(null);
    setForm({ ...form, image_url: "" });
  };

  const handleSave = async () => {
    if (!form.title_ar || !form.title_en || !form.category || !form.date) return;
    setUploading(true);

    let imageUrl = form.image_url;
    if (imageFile) {
      const uploaded = await uploadImage(imageFile);
      if (uploaded) imageUrl = uploaded;
      else { setUploading(false); return; }
    }

    const payload = { ...form, image_url: imageUrl };

    if (editItem) {
      const { error } = await supabase.from("news").update(payload).eq("id", editItem.id);
      if (error) { toast({ title: t("خطأ", "Error"), description: error.message, variant: "destructive" }); setUploading(false); return; }
      toast({ title: t("تم التعديل", "Updated"), description: t("تم تعديل الخبر بنجاح", "Article updated successfully") });
    } else {
      const { error } = await supabase.from("news").insert(payload);
      if (error) { toast({ title: t("خطأ", "Error"), description: error.message, variant: "destructive" }); setUploading(false); return; }
      toast({ title: t("تمت الإضافة", "Added"), description: t("تم إضافة الخبر بنجاح", "Article added successfully") });
    }
    setUploading(false);
    setDialogOpen(false);
    fetchNews();
  };

  const handleDelete = async () => {
    if (deleteId) {
      const { error } = await supabase.from("news").delete().eq("id", deleteId);
      if (!error) {
        toast({ title: t("تم الحذف", "Deleted"), description: t("تم حذف الخبر بنجاح", "Article deleted successfully") });
        fetchNews();
      }
      setDeleteId(null);
    }
  };

  const toggleActive = async (item: NewsItem) => {
    const { error } = await supabase.from("news").update({ is_active: !item.is_active }).eq("id", item.id);
    if (!error) fetchNews();
  };

  const getCategoryLabel = (val: string) => {
    const cat = categoryOptions.find((c) => c.value === val);
    return cat ? t(cat.labelAr, cat.labelEn) : val;
  };

  const getCategoryColor = (val: string) => {
    return categoryOptions.find((c) => c.value === val)?.color || "bg-muted text-muted-foreground";
  };

  const filtered = news.filter((n) => {
    const matchesSearch = n.title_ar.includes(search) || n.title_en.toLowerCase().includes(search.toLowerCase());
    const matchesCat = filterCategory === "all" || n.category === filterCategory;
    return matchesSearch && matchesCat;
  });

  const activeCount = news.filter((n) => n.is_active).length;
  const thisMonthCount = news.filter((n) => {
    const d = new Date(n.date);
    const now = new Date();
    return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
  }).length;

  const stats = [
    { label: t("إجمالي الأخبار", "Total News"), value: news.length, icon: Newspaper, gradient: "from-primary to-primary-light" },
    { label: t("أخبار نشطة", "Active News"), value: activeCount, icon: CheckCircle, gradient: "from-secondary to-secondary-light" },
    { label: t("هذا الشهر", "This Month"), value: thisMonthCount, icon: Calendar, gradient: "from-primary-dark to-primary" },
  ];

  return (
    <div className="min-h-screen bg-background flex" dir={isRTL ? "rtl" : "ltr"}>
      {/* Sidebar */}
      <motion.aside
        initial={false}
        animate={{ width: sidebarCollapsed ? 72 : 260 }}
        className="hidden md:flex flex-col gradient-brand relative overflow-hidden shrink-0 border-e border-primary-foreground/10"
      >
        <img src={decorationSmall} alt="" className="absolute bottom-4 start-4 w-20 opacity-[0.06] pointer-events-none" />
        <div className="p-4 flex items-center gap-3 border-b border-primary-foreground/10">
          <img src={logoWhite} alt="Refq" className="h-10 w-auto shrink-0" />
          <AnimatePresence>
            {!sidebarCollapsed && (
              <motion.span initial={{ opacity: 0, width: 0 }} animate={{ opacity: 1, width: "auto" }} exit={{ opacity: 0, width: 0 }} className="font-display font-bold text-primary-foreground text-sm whitespace-nowrap overflow-hidden">
                {t("لوحة التحكم", "Dashboard")}
              </motion.span>
            )}
          </AnimatePresence>
        </div>

        <nav className="flex-1 p-3 space-y-1">
          {[
            { icon: LayoutDashboard, label: t("الرئيسية", "Dashboard"), active: true },
            { icon: Newspaper, label: t("الأخبار", "News"), active: false },
          ].map((item, i) => (
            <button key={i} className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all ${item.active ? "bg-primary-foreground/15 text-primary-foreground font-bold" : "text-primary-foreground/60 hover:bg-primary-foreground/10 hover:text-primary-foreground"}`}>
              <item.icon size={18} className="shrink-0" />
              <AnimatePresence>
                {!sidebarCollapsed && (
                  <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="whitespace-nowrap font-display">{item.label}</motion.span>
                )}
              </AnimatePresence>
            </button>
          ))}
        </nav>

        <button onClick={() => setSidebarCollapsed(!sidebarCollapsed)} className="p-3 border-t border-primary-foreground/10 text-primary-foreground/50 hover:text-primary-foreground transition-colors flex items-center justify-center">
          <ChevronDown size={18} className={`transition-transform ${sidebarCollapsed ? (isRTL ? "rotate-90" : "-rotate-90") : (isRTL ? "-rotate-90" : "rotate-90")}`} />
        </button>
      </motion.aside>

      {/* Main */}
      <div className="flex-1 flex flex-col min-h-screen overflow-auto">
        <header className="sticky top-0 z-40 bg-background/80 backdrop-blur-xl border-b border-border">
          <div className="flex items-center justify-between px-4 sm:px-6 h-16">
            <div className="flex items-center gap-3 md:hidden">
              <img src={logoColor} alt="Refq" className="h-9 w-auto" />
              <span className="font-display font-bold text-foreground text-sm">{t("لوحة التحكم", "Dashboard")}</span>
            </div>
            <div className="hidden md:flex items-center gap-2">
              <LayoutDashboard size={18} className="text-primary" />
              <h1 className="font-display font-bold text-foreground">{t("إدارة الأخبار", "News Management")}</h1>
            </div>
            <div className="flex items-center gap-1.5">
              <Button variant="ghost" size="icon" onClick={toggleLanguage} className="h-9 w-9 text-muted-foreground hover:text-foreground"><Globe size={16} /></Button>
              <Button variant="ghost" size="sm" onClick={() => navigate("/")} className="h-9 gap-1.5 text-muted-foreground hover:text-foreground text-xs"><Home size={14} /><span className="hidden sm:inline">{t("الموقع", "Site")}</span></Button>
              <div className="w-px h-6 bg-border mx-1" />
              <Button variant="ghost" size="sm" onClick={handleLogout} className="h-9 gap-1.5 text-destructive/70 hover:text-destructive hover:bg-destructive/5 text-xs"><LogOut size={14} /><span className="hidden sm:inline">{t("خروج", "Logout")}</span></Button>
            </div>
          </div>
        </header>

        <div className="flex-1 p-4 sm:p-6 lg:p-8 space-y-6">
          {/* Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {stats.map((stat, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }} className="relative bg-card rounded-2xl p-5 shadow-card border border-border group hover:shadow-elevated transition-shadow overflow-hidden">
                <div className="absolute top-0 end-0 w-24 h-24 opacity-[0.04] pointer-events-none"><stat.icon size={96} /></div>
                <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${stat.gradient} flex items-center justify-center mb-3 shadow-sm`}><stat.icon size={18} className="text-primary-foreground" /></div>
                <p className="text-3xl font-display font-bold text-foreground">{stat.value}</p>
                <p className="text-muted-foreground text-xs mt-0.5">{stat.label}</p>
              </motion.div>
            ))}
          </div>

          {/* Toolbar */}
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }} className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search size={15} className="absolute top-1/2 -translate-y-1/2 start-3.5 text-muted-foreground" />
              <Input placeholder={t("بحث في الأخبار...", "Search news...")} value={search} onChange={(e) => setSearch(e.target.value)} className="ps-10 h-10 rounded-xl bg-muted/40 border-border/50 focus:bg-background text-sm" />
            </div>
            <Select value={filterCategory} onValueChange={setFilterCategory}>
              <SelectTrigger className="w-full sm:w-44 h-10 rounded-xl bg-muted/40 border-border/50 text-sm"><SelectValue placeholder={t("الكل", "All")} /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">{t("جميع الأقسام", "All Categories")}</SelectItem>
                {categoryOptions.map((c) => <SelectItem key={c.value} value={c.value}>{t(c.labelAr, c.labelEn)}</SelectItem>)}
              </SelectContent>
            </Select>
            <Button onClick={openCreate} className="gradient-brand h-10 rounded-xl font-display font-bold gap-2 text-sm shadow-glow shrink-0">
              <Plus size={16} />{t("إضافة خبر", "Add Article")}
            </Button>
          </motion.div>

          {/* Table */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>
            {loading ? (
              <div className="text-center py-16"><p className="text-muted-foreground">{t("جاري التحميل...", "Loading...")}</p></div>
            ) : (
              <>
                {/* Desktop Table */}
                <div className="hidden md:block bg-card rounded-2xl shadow-card border border-border overflow-hidden">
                  <Table>
                    <TableHeader>
                      <TableRow className="bg-muted/40 hover:bg-muted/40">
                        <TableHead className="font-display font-bold text-xs w-12">#</TableHead>
                        <TableHead className="font-display font-bold text-xs">{t("العنوان", "Title")}</TableHead>
                        <TableHead className="font-display font-bold text-xs">{t("القسم", "Category")}</TableHead>
                        <TableHead className="font-display font-bold text-xs">{t("التاريخ", "Date")}</TableHead>
                        <TableHead className="font-display font-bold text-xs text-center">{t("الحالة", "Status")}</TableHead>
                        <TableHead className="font-display font-bold text-xs text-center w-28">{t("إجراءات", "Actions")}</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filtered.length === 0 ? (
                        <TableRow>
                          <TableCell colSpan={6} className="text-center py-16">
                            <FileText size={40} className="text-muted-foreground/30 mx-auto mb-3" />
                            <p className="text-muted-foreground text-sm">{t("لا توجد أخبار", "No news found")}</p>
                          </TableCell>
                        </TableRow>
                      ) : (
                        filtered.map((item, i) => (
                          <TableRow key={item.id} className={`hover:bg-muted/20 transition-colors group ${!item.is_active ? "opacity-50" : ""}`}>
                            <TableCell className="font-medium text-muted-foreground text-xs">{i + 1}</TableCell>
                            <TableCell>
                              <button onClick={() => setViewItem(item)} className="font-display font-medium text-sm text-start hover:text-primary transition-colors line-clamp-1">
                                {t(item.title_ar, item.title_en)}
                              </button>
                            </TableCell>
                            <TableCell>
                              <span className={`px-2.5 py-1 rounded-full text-[11px] font-display font-semibold ${getCategoryColor(item.category)}`}>{getCategoryLabel(item.category)}</span>
                            </TableCell>
                            <TableCell className="text-muted-foreground text-xs">
                              {new Date(item.date).toLocaleDateString(isRTL ? "ar-YE" : "en-US", { year: "numeric", month: "short", day: "numeric" })}
                            </TableCell>
                            <TableCell className="text-center">
                              <div className="flex items-center justify-center gap-2">
                                <Switch checked={item.is_active} onCheckedChange={() => toggleActive(item)} />
                                {item.is_active ? (
                                  <span className="text-xs text-emerald-600 font-medium">{t("نشط", "Active")}</span>
                                ) : (
                                  <span className="text-xs text-muted-foreground">{t("غير نشط", "Inactive")}</span>
                                )}
                              </div>
                            </TableCell>
                            <TableCell>
                              <div className="flex items-center justify-center gap-0.5 opacity-60 group-hover:opacity-100 transition-opacity">
                                <Button variant="ghost" size="icon" onClick={() => setViewItem(item)} className="h-8 w-8 text-muted-foreground hover:text-primary hover:bg-primary/5"><Eye size={14} /></Button>
                                <Button variant="ghost" size="icon" onClick={() => openEdit(item)} className="h-8 w-8 text-muted-foreground hover:text-primary hover:bg-primary/5"><Pencil size={14} /></Button>
                                <Button variant="ghost" size="icon" onClick={() => setDeleteId(item.id)} className="h-8 w-8 text-muted-foreground hover:text-destructive hover:bg-destructive/5"><Trash2 size={14} /></Button>
                              </div>
                            </TableCell>
                          </TableRow>
                        ))
                      )}
                    </TableBody>
                  </Table>
                </div>

                {/* Mobile Cards */}
                <div className="md:hidden space-y-3">
                  {filtered.length === 0 ? (
                    <div className="text-center py-16 bg-card rounded-2xl border border-border">
                      <FileText size={40} className="text-muted-foreground/30 mx-auto mb-3" />
                      <p className="text-muted-foreground text-sm">{t("لا توجد أخبار", "No news found")}</p>
                    </div>
                  ) : (
                    filtered.map((item) => (
                      <motion.div key={item.id} layout className={`bg-card rounded-xl p-4 shadow-card border border-border ${!item.is_active ? "opacity-50" : ""}`}>
                        <div className="flex items-start justify-between gap-3 mb-2">
                          <h3 className="font-display font-bold text-sm text-foreground line-clamp-2 flex-1">{t(item.title_ar, item.title_en)}</h3>
                          <span className={`px-2 py-0.5 rounded-full text-[10px] font-display font-semibold shrink-0 ${getCategoryColor(item.category)}`}>{getCategoryLabel(item.category)}</span>
                        </div>
                        <p className="text-muted-foreground text-xs mb-3 line-clamp-2">{t(item.excerpt_ar || "", item.excerpt_en || "")}</p>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <span className="text-muted-foreground text-[11px] flex items-center gap-1"><Calendar size={11} />{new Date(item.date).toLocaleDateString(isRTL ? "ar-YE" : "en-US")}</span>
                            <Switch checked={item.is_active} onCheckedChange={() => toggleActive(item)} />
                          </div>
                          <div className="flex items-center gap-1">
                            <Button variant="ghost" size="icon" onClick={() => setViewItem(item)} className="h-7 w-7 text-muted-foreground"><Eye size={13} /></Button>
                            <Button variant="ghost" size="icon" onClick={() => openEdit(item)} className="h-7 w-7 text-primary"><Pencil size={13} /></Button>
                            <Button variant="ghost" size="icon" onClick={() => setDeleteId(item.id)} className="h-7 w-7 text-destructive"><Trash2 size={13} /></Button>
                          </div>
                        </div>
                      </motion.div>
                    ))
                  )}
                </div>

                {filtered.length > 0 && (
                  <p className="text-muted-foreground text-xs mt-4 text-center">
                    {t(`عرض ${filtered.length} من ${news.length} خبر`, `Showing ${filtered.length} of ${news.length} articles`)}
                  </p>
                )}
              </>
            )}
          </motion.div>
        </div>
      </div>

      {/* View Dialog */}
      <Dialog open={viewItem !== null} onOpenChange={(open) => !open && setViewItem(null)}>
        <DialogContent className="max-w-lg rounded-2xl">
          <DialogHeader>
            <DialogTitle className="font-display text-lg leading-snug">{viewItem && t(viewItem.title_ar, viewItem.title_en)}</DialogTitle>
            <DialogDescription className="sr-only">News details</DialogDescription>
          </DialogHeader>
          {viewItem && (
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-sm">
                <span className={`px-3 py-1 rounded-full text-xs font-display font-semibold ${getCategoryColor(viewItem.category)}`}>{getCategoryLabel(viewItem.category)}</span>
                <span className="text-muted-foreground flex items-center gap-1 text-xs"><Calendar size={12} />{new Date(viewItem.date).toLocaleDateString(isRTL ? "ar-YE" : "en-US", { year: "numeric", month: "long", day: "numeric" })}</span>
                {viewItem.is_active ? (
                  <span className="flex items-center gap-1 text-emerald-600 text-xs"><CheckCircle size={12} />{t("نشط", "Active")}</span>
                ) : (
                  <span className="flex items-center gap-1 text-muted-foreground text-xs"><XCircle size={12} />{t("غير نشط", "Inactive")}</span>
                )}
              </div>
              <div className="space-y-3">
                <div className="p-4 rounded-xl bg-muted/40 border border-border/50">
                  <p className="text-xs font-display font-bold text-muted-foreground mb-1">{t("عربي", "Arabic")}</p>
                  <p className="text-sm text-foreground leading-relaxed" dir="rtl">{viewItem.excerpt_ar}</p>
                </div>
                <div className="p-4 rounded-xl bg-muted/40 border border-border/50">
                  <p className="text-xs font-display font-bold text-muted-foreground mb-1">{t("إنجليزي", "English")}</p>
                  <p className="text-sm text-foreground leading-relaxed" dir="ltr">{viewItem.excerpt_en}</p>
                </div>
              </div>
              <div className="flex gap-2 pt-2">
                <Button variant="outline" size="sm" onClick={() => { setViewItem(null); openEdit(viewItem); }} className="rounded-xl gap-1 flex-1"><Pencil size={13} /> {t("تعديل", "Edit")}</Button>
                <Button variant="outline" size="sm" onClick={() => { setViewItem(null); setDeleteId(viewItem.id); }} className="rounded-xl gap-1 text-destructive hover:text-destructive flex-1"><Trash2 size={13} /> {t("حذف", "Delete")}</Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Create/Edit Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl">
          <DialogHeader>
            <DialogTitle className="font-display text-xl">{editItem ? t("تعديل الخبر", "Edit Article") : t("إضافة خبر جديد", "Add New Article")}</DialogTitle>
            <DialogDescription>{t("قم بتعبئة البيانات أدناه باللغتين", "Fill in the details below in both languages")}</DialogDescription>
          </DialogHeader>

          <div className="space-y-5 py-2">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="font-display text-xs font-bold text-muted-foreground">{t("العنوان (عربي) *", "Title (Arabic) *")}</Label>
                <Input value={form.title_ar} onChange={(e) => setForm({ ...form, title_ar: e.target.value })} className="rounded-xl bg-muted/30 text-sm" dir="rtl" />
              </div>
              <div className="space-y-2">
                <Label className="font-display text-xs font-bold text-muted-foreground">{t("العنوان (إنجليزي) *", "Title (English) *")}</Label>
                <Input value={form.title_en} onChange={(e) => setForm({ ...form, title_en: e.target.value })} className="rounded-xl bg-muted/30 text-sm" dir="ltr" />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="font-display text-xs font-bold text-muted-foreground">{t("الملخص (عربي)", "Excerpt (Arabic)")}</Label>
                <Textarea value={form.excerpt_ar} onChange={(e) => setForm({ ...form, excerpt_ar: e.target.value })} className="rounded-xl bg-muted/30 min-h-[100px] text-sm" dir="rtl" />
              </div>
              <div className="space-y-2">
                <Label className="font-display text-xs font-bold text-muted-foreground">{t("الملخص (إنجليزي)", "Excerpt (English)")}</Label>
                <Textarea value={form.excerpt_en} onChange={(e) => setForm({ ...form, excerpt_en: e.target.value })} className="rounded-xl bg-muted/30 min-h-[100px] text-sm" dir="ltr" />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="font-display text-xs font-bold text-muted-foreground">{t("القسم *", "Category *")}</Label>
                <Select value={form.category} onValueChange={(v) => setForm({ ...form, category: v })}>
                  <SelectTrigger className="rounded-xl bg-muted/30 text-sm"><SelectValue placeholder={t("اختر القسم", "Select category")} /></SelectTrigger>
                  <SelectContent>{categoryOptions.map((c) => <SelectItem key={c.value} value={c.value}>{t(c.labelAr, c.labelEn)}</SelectItem>)}</SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label className="font-display text-xs font-bold text-muted-foreground">{t("التاريخ *", "Date *")}</Label>
                <Input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} className="rounded-xl bg-muted/30 text-sm" />
              </div>
            </div>

            <div className="space-y-2">
              <Label className="font-display text-xs font-bold text-muted-foreground">{t("صورة الخبر (اختياري)", "Article Image (optional)")}</Label>
              {imagePreview ? (
                <div className="relative rounded-xl overflow-hidden border border-border bg-muted/30">
                  <img src={imagePreview} alt="Preview" className="w-full h-48 object-cover" />
                  <button
                    type="button"
                    onClick={removeImage}
                    className="absolute top-2 end-2 bg-destructive text-destructive-foreground rounded-full p-1.5 shadow-md hover:bg-destructive/90 transition-colors"
                  >
                    <X size={14} />
                  </button>
                </div>
              ) : (
                <label className="flex flex-col items-center justify-center gap-2 p-8 rounded-xl border-2 border-dashed border-border bg-muted/20 hover:bg-muted/40 cursor-pointer transition-colors">
                  <Upload size={24} className="text-muted-foreground" />
                  <span className="text-sm text-muted-foreground font-display">{t("اضغط لرفع صورة", "Click to upload image")}</span>
                  <span className="text-xs text-muted-foreground/60">{t("PNG, JPG, WEBP", "PNG, JPG, WEBP")}</span>
                  <input type="file" accept="image/*" onChange={handleImageChange} className="hidden" />
                </label>
              )}
            </div>

            <div className="flex items-center gap-3 p-4 rounded-xl bg-muted/30 border border-border/50">
              <Switch checked={form.is_active} onCheckedChange={(checked) => setForm({ ...form, is_active: checked })} />
              <div>
                <Label className="font-display text-sm font-bold text-foreground">{t("نشط", "Active")}</Label>
                <p className="text-xs text-muted-foreground">{t("الأخبار النشطة تظهر في الموقع", "Active news appears on the website")}</p>
              </div>
            </div>
          </div>

          <DialogFooter className="gap-2 pt-2">
            <Button variant="outline" onClick={() => setDialogOpen(false)} className="rounded-xl text-sm">{t("إلغاء", "Cancel")}</Button>
            <Button onClick={handleSave} disabled={uploading} className="gradient-brand rounded-xl font-display font-bold text-sm shadow-glow">
              {uploading ? t("جاري الحفظ...", "Saving...") : editItem ? t("حفظ التعديلات", "Save Changes") : t("إضافة الخبر", "Add Article")}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation */}
      <AlertDialog open={deleteId !== null} onOpenChange={(open) => !open && setDeleteId(null)}>
        <AlertDialogContent className="rounded-2xl">
          <AlertDialogHeader>
            <AlertDialogTitle className="font-display">{t("حذف الخبر", "Delete Article")}</AlertDialogTitle>
            <AlertDialogDescription>{t("هل أنت متأكد من حذف هذا الخبر؟ لا يمكن التراجع عن هذا الإجراء.", "Are you sure you want to delete this article? This action cannot be undone.")}</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="rounded-xl">{t("إلغاء", "Cancel")}</AlertDialogCancel>
            <AlertDialogAction onClick={handleDelete} className="bg-destructive hover:bg-destructive/90 rounded-xl">{t("حذف", "Delete")}</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default Admin;

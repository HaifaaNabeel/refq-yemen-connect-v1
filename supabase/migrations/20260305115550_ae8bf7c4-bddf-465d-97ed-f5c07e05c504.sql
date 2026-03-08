-- Create news table
CREATE TABLE public.news (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  title_ar TEXT NOT NULL,
  title_en TEXT NOT NULL,
  excerpt_ar TEXT DEFAULT '',
  excerpt_en TEXT DEFAULT '',
  category TEXT NOT NULL,
  date DATE NOT NULL DEFAULT CURRENT_DATE,
  image_url TEXT DEFAULT '',
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.news ENABLE ROW LEVEL SECURITY;

-- Public can read active news
CREATE POLICY "Anyone can read active news"
  ON public.news FOR SELECT
  USING (is_active = true);

-- Authenticated users can manage news
CREATE POLICY "Authenticated users can insert news"
  ON public.news FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update news"
  ON public.news FOR UPDATE
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can delete news"
  ON public.news FOR DELETE
  TO authenticated
  USING (true);

-- Authenticated users can read all news (including inactive)
CREATE POLICY "Authenticated users can read all news"
  ON public.news FOR SELECT
  TO authenticated
  USING (true);

-- Timestamp trigger
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SET search_path = public;

CREATE TRIGGER update_news_updated_at
  BEFORE UPDATE ON public.news
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

-- Insert default news data
INSERT INTO public.news (title_ar, title_en, excerpt_ar, excerpt_en, category, date, is_active) VALUES
('توزيع سلال غذائية على 500 أسرة في تعز', 'Food basket distribution to 500 families in Taiz', 'نفذت مؤسسة رفق مشروع توزيع السلال الغذائية الذي استفاد منه أكثر من 500 أسرة في مديريات تعز المختلفة.', 'Refq implemented a food basket distribution project benefiting over 500 families across various districts in Taiz.', 'food-security', '2025-12-15', true),
('مشروع حفر بئر ارتوازي في لحج', 'Artesian well drilling in Lahj', 'أنهت مؤسسة رفق مشروع حفر بئر ارتوازي يخدم أكثر من 3000 شخص في منطقة لحج.', 'Refq completed an artesian well project serving over 3,000 people in Lahj.', 'wash', '2025-11-20', true),
('حملة صحية شاملة في مأرب', 'Comprehensive health campaign in Marib', 'أطلقت مؤسسة رفق حملة صحية استهدفت الأمهات والأطفال في مخيمات النازحين بمأرب.', 'Refq launched a health campaign targeting mothers and children in IDP camps in Marib.', 'health', '2025-10-10', true),
('تأهيل 3 مدارس في عدن', 'Rehabilitation of 3 schools in Aden', 'قامت مؤسسة رفق بتأهيل وترميم 3 مدارس متضررة في محافظة عدن.', 'Refq rehabilitated 3 damaged schools in Aden governorate.', 'education', '2025-09-05', true),
('ورشة تدريبية لبناء القدرات المجتمعية', 'Community capacity building workshop', 'نفذت مؤسسة رفق ورشة تدريبية في مجال إدارة المشاريع التنموية لمنظمات المجتمع المدني.', 'Refq conducted a training workshop in development project management for civil society organizations.', 'capacity', '2025-08-18', true);
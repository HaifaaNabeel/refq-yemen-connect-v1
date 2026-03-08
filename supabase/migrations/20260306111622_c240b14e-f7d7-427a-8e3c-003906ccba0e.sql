
-- Drop existing restrictive policies
DROP POLICY IF EXISTS "Public can view active news" ON public.news;
DROP POLICY IF EXISTS "Authenticated users can insert news" ON public.news;
DROP POLICY IF EXISTS "Authenticated users can update news" ON public.news;
DROP POLICY IF EXISTS "Authenticated users can delete news" ON public.news;

-- Create open policies (no auth required since we use hardcoded login)
CREATE POLICY "Anyone can view active news" ON public.news FOR SELECT USING (is_active = true);
CREATE POLICY "Anyone can insert news" ON public.news FOR INSERT WITH CHECK (true);
CREATE POLICY "Anyone can update news" ON public.news FOR UPDATE USING (true) WITH CHECK (true);
CREATE POLICY "Anyone can delete news" ON public.news FOR DELETE USING (true);
CREATE POLICY "Anyone can view all news for admin" ON public.news FOR SELECT USING (true);

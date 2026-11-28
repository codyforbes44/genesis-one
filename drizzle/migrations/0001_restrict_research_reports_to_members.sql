DROP POLICY IF EXISTS "Signed-in users can view research reports" ON storage.objects;
CREATE POLICY "Approved members can view research reports" ON storage.objects FOR SELECT TO authenticated USING (
  bucket_id = 'research-reports' AND (
    public.has_role((select auth.uid()), 'admin') OR
    public.has_role((select auth.uid()), 'architect') OR
    public.has_role((select auth.uid()), 'pioneer')
  )
);
DROP POLICY IF EXISTS "Anyone can view library documents" ON public.library_documents;
CREATE POLICY "Signed-in users can view library documents" ON public.library_documents FOR SELECT TO authenticated USING (auth.uid() IS NOT NULL);

DROP POLICY IF EXISTS "Users can view all roles" ON public.user_roles;
CREATE POLICY "Users can view own roles" ON public.user_roles FOR SELECT TO authenticated USING (auth.uid() = user_id);
CREATE POLICY "Admins can view all roles" ON public.user_roles FOR SELECT TO authenticated USING (public.has_role(auth.uid(), 'admin'));

DROP POLICY IF EXISTS "Anyone can view research reports" ON storage.objects;
CREATE POLICY "Signed-in users can view research reports" ON storage.objects FOR SELECT TO authenticated USING (bucket_id = 'research-reports' AND auth.uid() IS NOT NULL);
-- Create storage buckets for uploads
INSERT INTO storage.buckets (id, name, public) VALUES
  ('application-documents', 'application-documents', false),
  ('video-intros', 'video-intros', false),
  ('research-reports', 'research-reports', false);

-- Create application stages tracking table
CREATE TABLE public.application_stages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL,
  access_request_id UUID REFERENCES public.access_requests(id) ON DELETE CASCADE,
  current_stage INTEGER NOT NULL DEFAULT 1,
  stage_1_completed BOOLEAN NOT NULL DEFAULT false,
  stage_2_completed BOOLEAN NOT NULL DEFAULT false,
  stage_3_completed BOOLEAN NOT NULL DEFAULT false,
  stage_4_completed BOOLEAN NOT NULL DEFAULT false,
  portfolio_documents JSONB,
  video_intro_url TEXT,
  payment_status TEXT DEFAULT 'pending',
  payment_intent_id TEXT,
  committee_review_status TEXT DEFAULT 'pending',
  committee_notes TEXT,
  estimated_review_date TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW()
);

-- Create newsletter subscribers table
CREATE TABLE public.newsletter_subscribers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT NOT NULL UNIQUE,
  name TEXT,
  subscribed_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
  is_active BOOLEAN NOT NULL DEFAULT true,
  interests JSONB,
  referral_source TEXT
);

-- Create sample downloads tracking
CREATE TABLE public.sample_downloads (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT NOT NULL,
  report_type TEXT NOT NULL,
  downloaded_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
  ip_address TEXT
);

-- Enable RLS
ALTER TABLE public.application_stages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.newsletter_subscribers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.sample_downloads ENABLE ROW LEVEL SECURITY;

-- RLS Policies for application_stages
CREATE POLICY "Users can view own application stages"
  ON public.application_stages FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create own application stages"
  ON public.application_stages FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own application stages"
  ON public.application_stages FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "Admins can view all application stages"
  ON public.application_stages FOR SELECT
  USING (has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY "Admins can update all application stages"
  ON public.application_stages FOR UPDATE
  USING (has_role(auth.uid(), 'admin'::app_role));

-- RLS Policies for newsletter_subscribers
CREATE POLICY "Anyone can subscribe to newsletter"
  ON public.newsletter_subscribers FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Users can view own subscription"
  ON public.newsletter_subscribers FOR SELECT
  USING (auth.uid()::text = email OR has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY "Admins can manage subscribers"
  ON public.newsletter_subscribers FOR ALL
  USING (has_role(auth.uid(), 'admin'::app_role));

-- RLS Policies for sample_downloads
CREATE POLICY "Anyone can track downloads"
  ON public.sample_downloads FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Admins can view downloads"
  ON public.sample_downloads FOR SELECT
  USING (has_role(auth.uid(), 'admin'::app_role));

-- Storage policies for application documents
CREATE POLICY "Users can upload own application documents"
  ON storage.objects FOR INSERT
  WITH CHECK (
    bucket_id = 'application-documents' AND
    auth.uid()::text = (storage.foldername(name))[1]
  );

CREATE POLICY "Users can view own application documents"
  ON storage.objects FOR SELECT
  USING (
    bucket_id = 'application-documents' AND
    auth.uid()::text = (storage.foldername(name))[1]
  );

CREATE POLICY "Admins can view all application documents"
  ON storage.objects FOR SELECT
  USING (
    bucket_id = 'application-documents' AND
    has_role(auth.uid(), 'admin'::app_role)
  );

-- Storage policies for video intros
CREATE POLICY "Users can upload own video intros"
  ON storage.objects FOR INSERT
  WITH CHECK (
    bucket_id = 'video-intros' AND
    auth.uid()::text = (storage.foldername(name))[1]
  );

CREATE POLICY "Users can view own video intros"
  ON storage.objects FOR SELECT
  USING (
    bucket_id = 'video-intros' AND
    auth.uid()::text = (storage.foldername(name))[1]
  );

CREATE POLICY "Admins can view all video intros"
  ON storage.objects FOR SELECT
  USING (
    bucket_id = 'video-intros' AND
    has_role(auth.uid(), 'admin'::app_role)
  );

-- Storage policies for research reports (public read)
CREATE POLICY "Anyone can view research reports"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'research-reports');

CREATE POLICY "Admins can manage research reports"
  ON storage.objects FOR ALL
  USING (
    bucket_id = 'research-reports' AND
    has_role(auth.uid(), 'admin'::app_role)
  );

-- Add trigger for updated_at
CREATE TRIGGER update_application_stages_updated_at
  BEFORE UPDATE ON public.application_stages
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();
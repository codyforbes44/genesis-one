-- Create membership availability tracking
CREATE TABLE public.membership_availability (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tier TEXT NOT NULL UNIQUE,
  total_slots INTEGER NOT NULL,
  filled_slots INTEGER NOT NULL DEFAULT 0,
  waitlist_count INTEGER NOT NULL DEFAULT 0,
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW()
);

-- Create deal ticker for successful investments
CREATE TABLE public.deal_ticker (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  deal_type TEXT NOT NULL,
  amount NUMERIC NOT NULL,
  roi_percentage NUMERIC,
  token_symbol TEXT,
  exit_date TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
  is_active BOOLEAN NOT NULL DEFAULT true
);

-- Create live metrics for dashboard
CREATE TABLE public.live_metrics (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  metric_name TEXT NOT NULL UNIQUE,
  metric_value TEXT NOT NULL,
  display_order INTEGER NOT NULL DEFAULT 0,
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW()
);

-- Create compliance badges
CREATE TABLE public.compliance_badges (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  badge_name TEXT NOT NULL,
  badge_type TEXT NOT NULL,
  description TEXT,
  icon_url TEXT,
  verification_url TEXT,
  display_order INTEGER NOT NULL DEFAULT 0,
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE public.membership_availability ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.deal_ticker ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.live_metrics ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.compliance_badges ENABLE ROW LEVEL SECURITY;

-- Public read policies
CREATE POLICY "Anyone can view membership availability"
  ON public.membership_availability FOR SELECT
  USING (true);

CREATE POLICY "Anyone can view active deals"
  ON public.deal_ticker FOR SELECT
  USING (is_active = true);

CREATE POLICY "Anyone can view live metrics"
  ON public.live_metrics FOR SELECT
  USING (true);

CREATE POLICY "Anyone can view active compliance badges"
  ON public.compliance_badges FOR SELECT
  USING (is_active = true);

-- Admin policies
CREATE POLICY "Admins can manage membership availability"
  ON public.membership_availability FOR ALL
  USING (has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY "Admins can manage deal ticker"
  ON public.deal_ticker FOR ALL
  USING (has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY "Admins can manage live metrics"
  ON public.live_metrics FOR ALL
  USING (has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY "Admins can manage compliance badges"
  ON public.compliance_badges FOR ALL
  USING (has_role(auth.uid(), 'admin'::app_role));

-- Insert initial data
INSERT INTO public.membership_availability (tier, total_slots, filled_slots, waitlist_count) VALUES
  ('Initiate', 1000, 847, 156),
  ('Adept', 500, 423, 89),
  ('Master', 100, 87, 34),
  ('Architect', 10, 8, 47);

INSERT INTO public.live_metrics (metric_name, metric_value, display_order) VALUES
  ('total_aum', '$2.4B', 1),
  ('monthly_return', '+18.7%', 2),
  ('active_deals', '127', 3),
  ('member_count', '1,365', 4);

INSERT INTO public.compliance_badges (badge_name, badge_type, description, display_order) VALUES
  ('SEC Registered', 'regulatory', 'Registered Investment Advisor with the SEC', 1),
  ('ISO 27001', 'security', 'Information Security Management certified', 2),
  ('SOC 2 Type II', 'security', 'Service Organization Control compliance', 3),
  ('Independently Audited', 'transparency', 'Annual third-party audits by Big Four firms', 4);

-- Enable realtime
ALTER PUBLICATION supabase_realtime ADD TABLE public.membership_availability;
ALTER PUBLICATION supabase_realtime ADD TABLE public.deal_ticker;
ALTER PUBLICATION supabase_realtime ADD TABLE public.live_metrics;
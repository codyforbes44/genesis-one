-- Create upcoming deals table
CREATE TABLE public.upcoming_deals (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  deal_name TEXT NOT NULL,
  category TEXT NOT NULL,
  stage TEXT NOT NULL,
  target_raise NUMERIC,
  min_investment NUMERIC,
  expected_close_date TIMESTAMP WITH TIME ZONE,
  description TEXT,
  highlights JSONB,
  is_featured BOOLEAN NOT NULL DEFAULT false,
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW()
);

-- Create member geographic distribution table
CREATE TABLE public.member_locations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL,
  country TEXT NOT NULL,
  city TEXT,
  latitude NUMERIC,
  longitude NUMERIC,
  is_public BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE public.upcoming_deals ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.member_locations ENABLE ROW LEVEL SECURITY;

-- RLS Policies for upcoming_deals
CREATE POLICY "Anyone can view active upcoming deals"
  ON public.upcoming_deals FOR SELECT
  USING (is_active = true);

CREATE POLICY "Admins can manage upcoming deals"
  ON public.upcoming_deals FOR ALL
  USING (has_role(auth.uid(), 'admin'::app_role));

-- RLS Policies for member_locations
CREATE POLICY "Anyone can view public locations"
  ON public.member_locations FOR SELECT
  USING (is_public = true);

CREATE POLICY "Users can manage own location"
  ON public.member_locations FOR ALL
  USING (auth.uid() = user_id);

CREATE POLICY "Admins can view all locations"
  ON public.member_locations FOR SELECT
  USING (has_role(auth.uid(), 'admin'::app_role));

-- Add triggers
CREATE TRIGGER update_upcoming_deals_updated_at
  BEFORE UPDATE ON public.upcoming_deals
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_member_locations_updated_at
  BEFORE UPDATE ON public.member_locations
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

-- Insert sample upcoming deals
INSERT INTO public.upcoming_deals (deal_name, category, stage, target_raise, min_investment, expected_close_date, description, highlights, is_featured) VALUES
  ('Morpheus Network', 'DeFi', 'Pre-Seed', 5000000, 25000, NOW() + INTERVAL '14 days', 'Next-gen cross-chain liquidity protocol', '["Team from Uniswap & Aave", "Backed by Paradigm", "200K+ waitlist users"]', true),
  ('Solara AI', 'Infrastructure', 'Seed', 12000000, 50000, NOW() + INTERVAL '21 days', 'AI-powered blockchain indexer & analytics', '["10x faster than The Graph", "YC W24 batch", "Early customers: OpenSea, Blur"]', true),
  ('ZK Vault', 'Security', 'Series A', 25000000, 100000, NOW() + INTERVAL '30 days', 'Zero-knowledge institutional custody solution', '["$100M in secured assets", "SOC 2 Type II certified", "Clients: 3 Fortune 500s"]', false),
  ('Degen DAO', 'NFT/Gaming', 'Token Launch', 8000000, 25000, NOW() + INTERVAL '7 days', 'Community-owned gaming platform & marketplace', '["500K+ active gamers", "Partnerships: Epic, Steam", "Revenue: $2M ARR"]', false);

-- Insert sample member locations (aggregated, anonymized)
INSERT INTO public.member_locations (user_id, country, city, latitude, longitude, is_public) VALUES
  (gen_random_uuid(), 'United States', 'San Francisco', 37.7749, -122.4194, true),
  (gen_random_uuid(), 'United States', 'New York', 40.7128, -74.0060, true),
  (gen_random_uuid(), 'United States', 'Miami', 25.7617, -80.1918, true),
  (gen_random_uuid(), 'United Kingdom', 'London', 51.5074, -0.1278, true),
  (gen_random_uuid(), 'Singapore', 'Singapore', 1.3521, 103.8198, true),
  (gen_random_uuid(), 'United Arab Emirates', 'Dubai', 25.2048, 55.2708, true),
  (gen_random_uuid(), 'Switzerland', 'Zurich', 47.3769, 8.5417, true),
  (gen_random_uuid(), 'Hong Kong', 'Hong Kong', 22.3193, 114.1694, true);

-- Enable realtime
ALTER PUBLICATION supabase_realtime ADD TABLE public.upcoming_deals;
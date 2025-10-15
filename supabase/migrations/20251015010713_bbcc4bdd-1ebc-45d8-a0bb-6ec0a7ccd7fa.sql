-- Create table to track configured API services
CREATE TABLE public.api_services (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  service_name TEXT UNIQUE NOT NULL,
  display_name TEXT NOT NULL,
  description TEXT,
  secret_key_name TEXT NOT NULL,
  is_configured BOOLEAN DEFAULT FALSE NOT NULL,
  last_configured_by UUID REFERENCES auth.users(id),
  last_configured_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW() NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW() NOT NULL
);

-- Enable RLS
ALTER TABLE public.api_services ENABLE ROW LEVEL SECURITY;

-- Only admins can view and manage API services
CREATE POLICY "Admins can view API services"
  ON public.api_services FOR SELECT
  USING (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can manage API services"
  ON public.api_services FOR ALL
  USING (public.has_role(auth.uid(), 'admin'));

-- Insert predefined services
INSERT INTO public.api_services (service_name, display_name, description, secret_key_name) VALUES
  ('grok', 'Grok AI (X/Twitter)', 'X/Twitter Grok AI API for advanced crypto insights', 'GROK_API_KEY'),
  ('quicknode', 'QuickNode', 'Blockchain infrastructure and node access', 'QUICKNODE_API_KEY'),
  ('solana_rpc', 'Solana RPC', 'Solana blockchain RPC endpoint', 'SOLANA_RPC_URL'),
  ('ethereum_rpc', 'Ethereum RPC', 'Ethereum blockchain RPC endpoint', 'ETHEREUM_RPC_URL'),
  ('pumpfun', 'Pump.fun', 'Solana meme coin platform API', 'PUMPFUN_API_KEY'),
  ('jupiter', 'Jupiter Exchange', 'Solana DEX aggregator API', 'JUPITER_API_KEY'),
  ('okx', 'OKX Exchange', 'OKX centralized exchange API', 'OKX_API_KEY'),
  ('okx_secret', 'OKX Secret', 'OKX API secret key', 'OKX_SECRET_KEY'),
  ('okx_passphrase', 'OKX Passphrase', 'OKX API passphrase', 'OKX_PASSPHRASE'),
  ('coinbase', 'Coinbase', 'Coinbase exchange API', 'COINBASE_API_KEY'),
  ('coinbase_secret', 'Coinbase Secret', 'Coinbase API secret', 'COINBASE_SECRET_KEY'),
  ('dexscreener', 'DexScreener', 'DEX analytics and tracking API', 'DEXSCREENER_API_KEY'),
  ('coingecko', 'CoinGecko', 'Cryptocurrency price and market data', 'COINGECKO_API_KEY'),
  ('etherscan', 'Etherscan', 'Ethereum blockchain explorer API', 'ETHERSCAN_API_KEY'),
  ('solscan', 'Solscan', 'Solana blockchain explorer API', 'SOLSCAN_API_KEY');

-- Create index
CREATE INDEX idx_api_services_configured ON public.api_services(is_configured);

-- Trigger for updated_at
CREATE TRIGGER update_api_services_updated_at
  BEFORE UPDATE ON public.api_services
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();
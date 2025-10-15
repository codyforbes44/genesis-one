-- Create enum for transaction types
CREATE TYPE transaction_type AS ENUM ('send', 'receive', 'swap', 'launch', 'bot_trade', 'reward', 'referral');

-- Create enum for bot status
CREATE TYPE bot_status AS ENUM ('active', 'paused', 'stopped');

-- Create enum for launch status
CREATE TYPE launch_status AS ENUM ('draft', 'pending', 'live', 'completed', 'cancelled');

-- Token Launches Table
CREATE TABLE public.token_launches (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  token_name TEXT NOT NULL,
  token_symbol TEXT NOT NULL,
  token_address TEXT,
  chain TEXT NOT NULL,
  total_supply BIGINT NOT NULL,
  initial_price DECIMAL(20, 8),
  liquidity_amount DECIMAL(20, 8),
  description TEXT,
  website_url TEXT,
  twitter_url TEXT,
  telegram_url TEXT,
  logo_url TEXT,
  status launch_status DEFAULT 'draft' NOT NULL,
  launch_date TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW() NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW() NOT NULL
);

-- Trading Bots Table
CREATE TABLE public.trading_bots (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  strategy TEXT NOT NULL,
  target_tokens TEXT[] NOT NULL,
  max_investment DECIMAL(20, 8) NOT NULL,
  stop_loss_percentage DECIMAL(5, 2),
  take_profit_percentage DECIMAL(5, 2),
  status bot_status DEFAULT 'paused' NOT NULL,
  total_trades INTEGER DEFAULT 0,
  successful_trades INTEGER DEFAULT 0,
  total_profit DECIMAL(20, 8) DEFAULT 0,
  ai_config JSONB,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW() NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW() NOT NULL
);

-- Bot Trades Table
CREATE TABLE public.bot_trades (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  bot_id UUID NOT NULL REFERENCES public.trading_bots(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  token_address TEXT NOT NULL,
  trade_type TEXT NOT NULL,
  amount_in DECIMAL(20, 8) NOT NULL,
  amount_out DECIMAL(20, 8) NOT NULL,
  price DECIMAL(20, 8) NOT NULL,
  profit_loss DECIMAL(20, 8),
  transaction_hash TEXT,
  executed_at TIMESTAMP WITH TIME ZONE DEFAULT NOW() NOT NULL
);

-- User Rewards Table
CREATE TABLE public.user_rewards (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  points INTEGER DEFAULT 0 NOT NULL,
  level INTEGER DEFAULT 1 NOT NULL,
  total_earned DECIMAL(20, 8) DEFAULT 0,
  referral_count INTEGER DEFAULT 0,
  referral_code TEXT UNIQUE NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW() NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW() NOT NULL
);

-- Referrals Table
CREATE TABLE public.referrals (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  referrer_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  referred_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  reward_amount DECIMAL(20, 8) DEFAULT 0,
  status TEXT DEFAULT 'pending' NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW() NOT NULL,
  UNIQUE(referrer_id, referred_id)
);

-- Wallet Transactions Table
CREATE TABLE public.wallet_transactions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  transaction_type transaction_type NOT NULL,
  chain TEXT NOT NULL,
  token_address TEXT,
  token_symbol TEXT,
  amount DECIMAL(20, 8) NOT NULL,
  from_address TEXT,
  to_address TEXT,
  transaction_hash TEXT,
  fee DECIMAL(20, 8),
  status TEXT DEFAULT 'pending' NOT NULL,
  metadata JSONB,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW() NOT NULL
);

-- Connected Apps Table
CREATE TABLE public.connected_apps (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  app_name TEXT NOT NULL,
  app_url TEXT NOT NULL,
  app_icon TEXT,
  category TEXT,
  description TEXT,
  permissions TEXT[],
  connected_at TIMESTAMP WITH TIME ZONE DEFAULT NOW() NOT NULL,
  last_used_at TIMESTAMP WITH TIME ZONE,
  is_active BOOLEAN DEFAULT true NOT NULL
);

-- Swap Transactions Table
CREATE TABLE public.swap_transactions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  chain TEXT NOT NULL,
  token_in TEXT NOT NULL,
  token_out TEXT NOT NULL,
  amount_in DECIMAL(20, 8) NOT NULL,
  amount_out DECIMAL(20, 8) NOT NULL,
  price_impact DECIMAL(5, 2),
  transaction_hash TEXT,
  status TEXT DEFAULT 'pending' NOT NULL,
  executed_at TIMESTAMP WITH TIME ZONE DEFAULT NOW() NOT NULL
);

-- Enable RLS
ALTER TABLE public.token_launches ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.trading_bots ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.bot_trades ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_rewards ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.referrals ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.wallet_transactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.connected_apps ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.swap_transactions ENABLE ROW LEVEL SECURITY;

-- RLS Policies for token_launches
CREATE POLICY "Users can view all launches" ON public.token_launches FOR SELECT USING (true);
CREATE POLICY "Users can create own launches" ON public.token_launches FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update own launches" ON public.token_launches FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Admins can manage all launches" ON public.token_launches FOR ALL USING (public.has_role(auth.uid(), 'admin'));

-- RLS Policies for trading_bots
CREATE POLICY "Users can view own bots" ON public.trading_bots FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can create own bots" ON public.trading_bots FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update own bots" ON public.trading_bots FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users can delete own bots" ON public.trading_bots FOR DELETE USING (auth.uid() = user_id);
CREATE POLICY "Admins can view all bots" ON public.trading_bots FOR SELECT USING (public.has_role(auth.uid(), 'admin'));

-- RLS Policies for bot_trades
CREATE POLICY "Users can view own trades" ON public.bot_trades FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can create own trades" ON public.bot_trades FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Admins can view all trades" ON public.bot_trades FOR SELECT USING (public.has_role(auth.uid(), 'admin'));

-- RLS Policies for user_rewards
CREATE POLICY "Users can view own rewards" ON public.user_rewards FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can create own rewards" ON public.user_rewards FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update own rewards" ON public.user_rewards FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Admins can manage all rewards" ON public.user_rewards FOR ALL USING (public.has_role(auth.uid(), 'admin'));

-- RLS Policies for referrals
CREATE POLICY "Users can view own referrals" ON public.referrals FOR SELECT USING (auth.uid() = referrer_id OR auth.uid() = referred_id);
CREATE POLICY "Users can create referrals" ON public.referrals FOR INSERT WITH CHECK (auth.uid() = referrer_id);
CREATE POLICY "Admins can manage all referrals" ON public.referrals FOR ALL USING (public.has_role(auth.uid(), 'admin'));

-- RLS Policies for wallet_transactions
CREATE POLICY "Users can view own transactions" ON public.wallet_transactions FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can create own transactions" ON public.wallet_transactions FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Admins can view all transactions" ON public.wallet_transactions FOR SELECT USING (public.has_role(auth.uid(), 'admin'));

-- RLS Policies for connected_apps
CREATE POLICY "Users can view own apps" ON public.connected_apps FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can manage own apps" ON public.connected_apps FOR ALL USING (auth.uid() = user_id);

-- RLS Policies for swap_transactions
CREATE POLICY "Users can view own swaps" ON public.swap_transactions FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can create own swaps" ON public.swap_transactions FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Admins can view all swaps" ON public.swap_transactions FOR SELECT USING (public.has_role(auth.uid(), 'admin'));

-- Indexes
CREATE INDEX idx_token_launches_user ON public.token_launches(user_id);
CREATE INDEX idx_token_launches_status ON public.token_launches(status);
CREATE INDEX idx_trading_bots_user ON public.trading_bots(user_id);
CREATE INDEX idx_trading_bots_status ON public.trading_bots(status);
CREATE INDEX idx_bot_trades_bot ON public.bot_trades(bot_id);
CREATE INDEX idx_bot_trades_user ON public.bot_trades(user_id);
CREATE INDEX idx_user_rewards_user ON public.user_rewards(user_id);
CREATE INDEX idx_user_rewards_code ON public.user_rewards(referral_code);
CREATE INDEX idx_referrals_referrer ON public.referrals(referrer_id);
CREATE INDEX idx_referrals_referred ON public.referrals(referred_id);
CREATE INDEX idx_wallet_tx_user ON public.wallet_transactions(user_id);
CREATE INDEX idx_wallet_tx_type ON public.wallet_transactions(transaction_type);
CREATE INDEX idx_connected_apps_user ON public.connected_apps(user_id);
CREATE INDEX idx_swap_tx_user ON public.swap_transactions(user_id);

-- Triggers
CREATE TRIGGER update_token_launches_updated_at BEFORE UPDATE ON public.token_launches
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_trading_bots_updated_at BEFORE UPDATE ON public.trading_bots
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_user_rewards_updated_at BEFORE UPDATE ON public.user_rewards
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- Function to generate unique referral code
CREATE OR REPLACE FUNCTION generate_referral_code()
RETURNS TEXT
LANGUAGE plpgsql
AS $$
DECLARE
  code TEXT;
  exists BOOLEAN;
BEGIN
  LOOP
    code := upper(substring(md5(random()::text) from 1 for 8));
    SELECT EXISTS(SELECT 1 FROM public.user_rewards WHERE referral_code = code) INTO exists;
    EXIT WHEN NOT exists;
  END LOOP;
  RETURN code;
END;
$$;

-- Trigger to create reward record for new users
CREATE OR REPLACE FUNCTION create_user_rewards()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.user_rewards (user_id, referral_code)
  VALUES (NEW.id, generate_referral_code());
  RETURN NEW;
END;
$$;

CREATE TRIGGER on_user_created_rewards
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION create_user_rewards();
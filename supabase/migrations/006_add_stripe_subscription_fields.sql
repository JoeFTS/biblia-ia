-- Add subscription fields to user_profiles for Stripe integration
ALTER TABLE public.user_profiles
  ADD COLUMN IF NOT EXISTS subscription_status TEXT DEFAULT 'inactive'
    CHECK (subscription_status IN ('inactive', 'active', 'canceled', 'past_due', 'trialing')),
  ADD COLUMN IF NOT EXISTS subscription_id TEXT,
  ADD COLUMN IF NOT EXISTS price_id TEXT,
  ADD COLUMN IF NOT EXISTS subscription_end TIMESTAMPTZ;

-- Add index for faster lookups by stripe_customer_id
CREATE INDEX IF NOT EXISTS idx_user_profiles_stripe_customer_id
  ON public.user_profiles(stripe_customer_id);

-- Devotionals table (daily devotionals)
CREATE TABLE public.devotionals (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  date DATE NOT NULL UNIQUE,
  title TEXT NOT NULL,
  verse_reference TEXT NOT NULL,
  verse_text TEXT NOT NULL,
  content TEXT NOT NULL,
  prayer TEXT,
  reflection_questions JSONB,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- User devotional history (which ones they've read)
CREATE TABLE public.user_devotional_history (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  devotional_id UUID NOT NULL REFERENCES public.devotionals(id) ON DELETE CASCADE,
  read_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, devotional_id)
);

-- Enable RLS
ALTER TABLE public.devotionals ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_devotional_history ENABLE ROW LEVEL SECURITY;

-- Devotionals are public read
CREATE POLICY "Devotionals are viewable by all authenticated users" ON public.devotionals
  FOR SELECT USING (auth.role() = 'authenticated');

-- User history policies
CREATE POLICY "Users can view own devotional history" ON public.user_devotional_history
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can mark devotionals as read" ON public.user_devotional_history
  FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Indexes
CREATE INDEX idx_devotionals_date ON public.devotionals(date);
CREATE INDEX idx_user_devotional_history_user_id ON public.user_devotional_history(user_id);

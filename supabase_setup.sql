-- ============================================================
-- Dhanvesttor Risk Assessment — Supabase Table Setup
-- Run this in your Supabase SQL Editor (one-time setup)
-- ============================================================

-- 1. Create the assessments table
CREATE TABLE IF NOT EXISTS assessments (
  id               uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  client_name      text NOT NULL,
  client_email     text NOT NULL,
  client_dob       date,
  investment_amount text,
  answers_json     jsonb NOT NULL DEFAULT '{}',
  score            integer NOT NULL,
  profile          text NOT NULL CHECK (profile IN ('Conservative', 'Moderate', 'Growth', 'Aggressive')),
  allocation       text,
  submitted_at     timestamptz DEFAULT now() NOT NULL
);

-- 2. Enable Row Level Security
ALTER TABLE assessments ENABLE ROW LEVEL SECURITY;

-- 3. Public INSERT policy — anyone with the form link can submit
CREATE POLICY "Allow public insert"
  ON assessments
  FOR INSERT
  TO anon
  WITH CHECK (true);

-- 4. Authenticated SELECT policy — only logged-in advisors can read
CREATE POLICY "Allow authenticated select"
  ON assessments
  FOR SELECT
  TO authenticated
  USING (true);

-- 5. (Optional) Index for faster search/filter
CREATE INDEX IF NOT EXISTS assessments_profile_idx ON assessments (profile);
CREATE INDEX IF NOT EXISTS assessments_submitted_at_idx ON assessments (submitted_at DESC);

-- ============================================================
-- After running this SQL:
-- 1. Go to Supabase → Authentication → Users → Add user
--    Add each sales rep's email + password there.
-- 2. Copy your Project URL and anon key from
--    Supabase → Settings → API → Project API Keys
-- ============================================================

-- Create legal_aid_resources table
CREATE TABLE IF NOT EXISTS public.legal_aid_resources (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  authority_type text NOT NULL, -- e.g., 'SLSA', 'DLSA', 'TLSC', 'NGO', etc.
  state text NOT NULL,
  district text,
  city text,
  address text,
  phone text,
  email text,
  website text,
  description text,
  is_verified boolean DEFAULT false,
  created_at timestamp with time zone DEFAULT now()
);

-- Apply B-Tree Indexes for rapid location-based querying
CREATE INDEX IF NOT EXISTS idx_legal_aid_state ON public.legal_aid_resources(state);
CREATE INDEX IF NOT EXISTS idx_legal_aid_district ON public.legal_aid_resources(district);
CREATE INDEX IF NOT EXISTS idx_legal_aid_authority_type ON public.legal_aid_resources(authority_type);

-- Row Level Security (RLS) configuration
ALTER TABLE public.legal_aid_resources ENABLE ROW LEVEL SECURITY;

-- Clear previous policies if modifying
DROP POLICY IF EXISTS "Public read access for legal aid resources" ON public.legal_aid_resources;

-- Create policy allowing Select (Read) access globally to authenticated users (and optionally anon depending on needs, but we'll stick to authenticated as per app pattern)
CREATE POLICY "Public read access for legal aid resources"
ON public.legal_aid_resources FOR SELECT
TO authenticated 
USING (true);

-- Note: No INSERT, UPDATE, or DELETE policies are created to prevent client modification.
-- Only service role / admin dashboard can modify these rows natively.

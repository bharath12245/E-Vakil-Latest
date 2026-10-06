-- Add new columns to the legal_aid_resources table
ALTER TABLE public.legal_aid_resources
  ADD COLUMN IF NOT EXISTS eligibility text,
  ADD COLUMN IF NOT EXISTS source text,
  ADD COLUMN IF NOT EXISTS last_verified_at timestamp with time zone,
  ADD COLUMN IF NOT EXISTS updated_at timestamp with time zone DEFAULT now();

-- Create trigger for auto-updating updated_at
CREATE OR REPLACE FUNCTION update_modified_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = now();
    RETURN NEW;
END;
$$ language 'plpgsql';

DROP TRIGGER IF EXISTS update_legal_aid_modtime ON public.legal_aid_resources;
CREATE TRIGGER update_legal_aid_modtime
  BEFORE UPDATE ON public.legal_aid_resources
  FOR EACH ROW
  EXECUTE FUNCTION update_modified_column();

-- Enable pg_trgm extension for full-text and similarity searches
CREATE EXTENSION IF NOT EXISTS pg_trgm;

-- Create GIN index for faster ilike queries on name and city
CREATE INDEX IF NOT EXISTS idx_legal_aid_name_trgm ON public.legal_aid_resources USING gin (name gin_trgm_ops);
CREATE INDEX IF NOT EXISTS idx_legal_aid_city_trgm ON public.legal_aid_resources USING gin (COALESCE(city, '') gin_trgm_ops);

-- Insert a few mock records for testing UI immediately (seed data)
INSERT INTO public.legal_aid_resources 
  (name, authority_type, state, district, city, address, phone, email, website, description, eligibility, source, is_verified, last_verified_at)
VALUES
  (
    'Delhi State Legal Services Authority (DSLSA)', 
    'SLSA', 'Delhi', 'Central Delhi', 'New Delhi', 
    'Pre-Fab Building, Patiala House Courts, New Delhi - 110001', 
    '1516', 
    'dsla-phc@nic.in', 
    'http://dslsa.org', 
    'State legal services authority providing free legal aid in Delhi.', 
    'Women, children, SC/ST, victims of human trafficking, industrial workmen, persons in custody, and those with annual income less than ₹3,000,000.',
    'Official SLSA Portal',
    true,
    now()
  ),
  (
    'Maharashtra State Legal Services Authority', 
    'SLSA', 'Maharashtra', 'Mumbai', 'Mumbai', 
    'High Court ADR Building, Fort, Mumbai', 
    '022-22691395', 
    'mslsa-mh@nic.in', 
    'https://legalservices.maharashtra.gov.in', 
    'Legal awareness and free legal aid programs across Maharashtra.', 
    'Income below ₹3,000,000, marginalized communities as per Section 12 of LSA Act.',
    'Official Portal',
    true,
    now()
  ),
  (
    'Bangalore Urban District Legal Services Authority', 
    'DLSA', 'Karnataka', 'Bangalore Urban', 'Bengaluru', 
    'ADR Building, City Civil Court Complex, Bengaluru', 
    null, 
    null, 
    null, 
    'Provides legal representation for marginalized sections in Bangalore Urban district.', 
    'Income limit applies.',
    'Manual Entry',
    false,
    null
  )
ON CONFLICT DO NOTHING;

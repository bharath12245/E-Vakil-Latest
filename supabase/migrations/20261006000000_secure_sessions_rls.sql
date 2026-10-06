-- Ensure the sessions table exists
CREATE TABLE IF NOT EXISTS public.sessions (
  id text PRIMARY KEY,
  user_id text NOT NULL, -- Keep as text to support existing UUID strings and existing mock IDs smoothly
  title text,
  messages jsonb DEFAULT '[]'::jsonb,
  sections jsonb DEFAULT '[]'::jsonb,
  created_at timestamp with time zone DEFAULT now()
);

-- Enable Row Level Security (RLS)
ALTER TABLE public.sessions ENABLE ROW LEVEL SECURITY;

-- Drop existing policies if they were manually created
DROP POLICY IF EXISTS "Allow users to SELECT their own sessions" ON public.sessions;
DROP POLICY IF EXISTS "Allow users to INSERT their own sessions" ON public.sessions;
DROP POLICY IF EXISTS "Allow users to UPDATE their own sessions" ON public.sessions;
DROP POLICY IF EXISTS "Allow users to DELETE their own sessions" ON public.sessions;

-- Create strict policies strictly evaluating auth.uid()
CREATE POLICY "Allow users to SELECT their own sessions" 
ON public.sessions FOR SELECT 
TO authenticated
USING (auth.uid()::text = user_id);

CREATE POLICY "Allow users to INSERT their own sessions" 
ON public.sessions FOR INSERT 
TO authenticated
WITH CHECK (auth.uid()::text = user_id);

CREATE POLICY "Allow users to UPDATE their own sessions" 
ON public.sessions FOR UPDATE 
TO authenticated
USING (auth.uid()::text = user_id);

CREATE POLICY "Allow users to DELETE their own sessions" 
ON public.sessions FOR DELETE 
TO authenticated
USING (auth.uid()::text = user_id);

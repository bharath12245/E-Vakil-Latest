-- Migration: 20261006000004_shared_rate_limiting.sql
-- Description: Hardened, concurrency-safe distributed rate limiting with identity isolation

-- 1. Create dedicated rate limits table
CREATE TABLE IF NOT EXISTS public.rate_limits (
  id text PRIMARY KEY, -- user_id (UUID string)
  request_count integer NOT NULL DEFAULT 1,
  window_start timestamp with time zone NOT NULL DEFAULT pg_catalog.now()
);

-- 2. Enforce Row Level Security
ALTER TABLE public.rate_limits ENABLE ROW LEVEL SECURITY;

-- 3. Lock down table: Revoke all direct operations from public/client roles
REVOKE ALL ON TABLE public.rate_limits FROM PUBLIC, anon, authenticated;
GRANT ALL ON TABLE public.rate_limits TO service_role;

-- 4. Atomic, hardened rate limit function
CREATE OR REPLACE FUNCTION public.check_rate_limit(
  p_key text,
  p_max_requests integer DEFAULT 20,
  p_window_seconds integer DEFAULT 60
)
RETURNS boolean
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = '' -- Empty search path prevents search-path hijacking attacks
AS $$
DECLARE
  v_count integer;
  v_start timestamp with time zone;
  v_now timestamp with time zone := pg_catalog.now();
  v_window interval := (p_window_seconds || ' seconds')::interval;
  v_auth_role text := auth.role();
  v_auth_uid text := auth.uid()::text;
BEGIN
  -- Strict Identity Enforcement (Option A):
  -- If invoked from an authenticated client session, p_key MUST equal the caller's verified auth.uid().
  -- Cross-user quota consumption is strictly prohibited.
  IF v_auth_role = 'authenticated' THEN
    IF v_auth_uid IS NULL OR v_auth_uid <> p_key THEN
      RAISE EXCEPTION 'Authorization failure: cannot access or consume rate limits for another user identity (Caller: %, Target: %)',
        COALESCE(v_auth_uid, 'anonymous'), p_key;
    END IF;
  END IF;

  -- Atomic initialization: Guarantees row exists without duplicate key race conditions
  INSERT INTO public.rate_limits (id, request_count, window_start)
  VALUES (p_key, 0, v_now - v_window)
  ON CONFLICT (id) DO NOTHING;

  -- Atomic row-level lock: Serializes concurrent requests for the same identity
  SELECT request_count, window_start INTO v_count, v_start
  FROM public.rate_limits
  WHERE id = p_key
  FOR UPDATE;

  -- Window expiry check: Reset if time window has passed
  IF v_now - v_start > v_window THEN
    UPDATE public.rate_limits
    SET request_count = 1,
        window_start = v_now
    WHERE id = p_key;
    RETURN true;
  END IF;

  -- Limit check: Reject if maximum allowed requests reached
  IF v_count >= p_max_requests THEN
    RETURN false;
  END IF;

  -- Increment counter atomically within the active window
  UPDATE public.rate_limits
  SET request_count = v_count + 1
  WHERE id = p_key;
  RETURN true;
END;
$$;

-- 5. Execution Privilege Lockdown (Option B):
-- Revoke direct execution from client roles (anon and authenticated).
-- Only the server-side service_role (inside Edge Functions) can execute this function.
REVOKE EXECUTE ON FUNCTION public.check_rate_limit(text, integer, integer) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.check_rate_limit(text, integer, integer) TO service_role;

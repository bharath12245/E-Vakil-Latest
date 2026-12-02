-- Migration: 20261006000005_statutory_knowledge_rag.sql
-- Description: Official Indian Statutory Knowledge Repository with pgvector, Full-Text Search, and Hybrid RAG RPC

-- 1. Enable required extensions
CREATE EXTENSION IF NOT EXISTS vector;
CREATE EXTENSION IF NOT EXISTS pg_trgm;

-- 2. Create official statutory sections table
CREATE TABLE IF NOT EXISTS public.statutory_sections (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  act_name text NOT NULL,
  act_short_name text NOT NULL, -- e.g., 'BNS', 'BNSS', 'BSA', 'MVA', 'IT_ACT', 'CPA'
  act_year integer NOT NULL,
  section_number text NOT NULL, -- e.g., '281', '106', '184', '324'
  section_title text NOT NULL,
  statutory_text text NOT NULL,
  legal_domain text NOT NULL, -- e.g., 'Traffic & Road Accidents', 'Offences Against Property'
  chapter text,
  legal_ingredients jsonb DEFAULT '[]'::jsonb, -- Array of essential legal ingredients
  exceptions text[] DEFAULT ARRAY[]::text[],
  punishment text,
  effective_from date DEFAULT '2024-07-01',
  effective_until date,
  amendment_status text NOT NULL DEFAULT 'current', -- 'current', 'amended', 'repealed'
  source_url text NOT NULL,
  source_name text NOT NULL,
  source_document_date date DEFAULT '2023-12-25',
  verification_status text NOT NULL DEFAULT 'verified', -- 'verified', 'pending_verification', 'unverified'
  language text NOT NULL DEFAULT 'en',
  embedding vector(768), -- Google Gemini text-embedding-004 standard dimension
  embedding_model text DEFAULT 'text-embedding-004',
  created_at timestamp with time zone DEFAULT now(),
  updated_at timestamp with time zone DEFAULT now(),
  CONSTRAINT uq_statutory_section UNIQUE (act_short_name, section_number, amendment_status)
);

-- 3. Add generated tsvector column for Full-Text Search (weighted)
ALTER TABLE public.statutory_sections ADD COLUMN IF NOT EXISTS fts tsvector
GENERATED ALWAYS AS (
  setweight(to_tsvector('english', coalesce(section_title, '')), 'A') ||
  setweight(to_tsvector('english', coalesce(act_name, '') || ' ' || coalesce(act_short_name, '') || ' Section ' || coalesce(section_number, '')), 'A') ||
  setweight(to_tsvector('english', coalesce(legal_domain, '')), 'B') ||
  setweight(to_tsvector('english', coalesce(legal_ingredients::text, '')), 'B') ||
  setweight(to_tsvector('english', coalesce(statutory_text, '')), 'C')
) STORED;

-- 4. Apply high-performance indexes
CREATE INDEX IF NOT EXISTS idx_statutory_fts ON public.statutory_sections USING gin(fts);
CREATE INDEX IF NOT EXISTS idx_statutory_act_sec ON public.statutory_sections(act_short_name, section_number);
CREATE INDEX IF NOT EXISTS idx_statutory_domain ON public.statutory_sections(legal_domain);
CREATE INDEX IF NOT EXISTS idx_statutory_verification ON public.statutory_sections(verification_status);
CREATE INDEX IF NOT EXISTS idx_statutory_title_trgm ON public.statutory_sections USING gin (section_title gin_trgm_ops);

-- HNSW Vector Index for Cosine Distance (conditional on vector extension)
DO $$
BEGIN
  IF EXISTS (SELECT 1 FROM pg_extension WHERE extname = 'vector') THEN
    CREATE INDEX IF NOT EXISTS idx_statutory_embedding_hnsw 
    ON public.statutory_sections USING hnsw (embedding vector_cosine_ops);
  END IF;
EXCEPTION WHEN OTHERS THEN
  -- Fallback if HNSW is not supported by Postgres version
  CREATE INDEX IF NOT EXISTS idx_statutory_embedding_ivfflat 
  ON public.statutory_sections USING ivfflat (embedding vector_cosine_ops) WITH (lists = 10);
END $$;

-- 5. Row Level Security Configuration
ALTER TABLE public.statutory_sections ENABLE ROW LEVEL SECURITY;

-- Public & Authenticated Read Access (educational/statutory repository)
DROP POLICY IF EXISTS "Allow public and authenticated read access to statutory sections" ON public.statutory_sections;
CREATE POLICY "Allow public and authenticated read access to statutory sections"
ON public.statutory_sections FOR SELECT
USING (true);

-- Restrict mutation operations exclusively to service_role (Admin/Ingestion)
REVOKE INSERT, UPDATE, DELETE ON TABLE public.statutory_sections FROM anon, authenticated;
GRANT ALL ON TABLE public.statutory_sections TO service_role;

-- 6. Hardened Hybrid Statutory Retrieval RPC Function
CREATE OR REPLACE FUNCTION public.hybrid_statutory_search(
  query_text text,
  query_embedding vector(768) DEFAULT NULL,
  match_count integer DEFAULT 5,
  domain_filter text DEFAULT NULL,
  fulltext_weight float DEFAULT 1.0,
  semantic_weight float DEFAULT 1.0,
  rrf_k integer DEFAULT 60
)
RETURNS TABLE (
  id uuid,
  act_name text,
  act_short_name text,
  act_year integer,
  section_number text,
  section_title text,
  statutory_text text,
  legal_domain text,
  chapter text,
  legal_ingredients jsonb,
  exceptions text[],
  punishment text,
  source_url text,
  source_name text,
  verification_status text,
  similarity_score float
)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_tsquery pg_catalog.tsquery;
BEGIN
  -- Parse text into plain tsquery
  v_tsquery := pg_catalog.plainto_tsquery('english', query_text);

  RETURN QUERY
  WITH fulltext_matches AS (
    SELECT 
      s.id,
      ROW_NUMBER() OVER (ORDER BY pg_catalog.ts_rank_cd(s.fts, v_tsquery) DESC) as fts_rank
    FROM public.statutory_sections s
    WHERE (domain_filter IS NULL OR s.legal_domain = domain_filter)
      AND (s.fts @@ v_tsquery OR v_tsquery = ''::pg_catalog.tsquery)
    LIMIT 25
  ),
  semantic_matches AS (
    SELECT 
      s.id,
      ROW_NUMBER() OVER (ORDER BY (s.embedding <=> query_embedding) ASC) as sem_rank
    FROM public.statutory_sections s
    WHERE query_embedding IS NOT NULL
      AND s.embedding IS NOT NULL
      AND (domain_filter IS NULL OR s.legal_domain = domain_filter)
    LIMIT 25
  ),
  fused_scores AS (
    SELECT
      COALESCE(ft.id, sm.id) AS id,
      (
        COALESCE(fulltext_weight / (rrf_k + ft.fts_rank), 0.0) +
        COALESCE(semantic_weight / (rrf_k + sm.sem_rank), 0.0)
      )::float AS score
    FROM fulltext_matches ft
    FULL OUTER JOIN semantic_matches sm ON ft.id = sm.id
  )
  SELECT
    s.id,
    s.act_name,
    s.act_short_name,
    s.act_year,
    s.section_number,
    s.section_title,
    s.statutory_text,
    s.legal_domain,
    s.chapter,
    s.legal_ingredients,
    s.exceptions,
    s.punishment,
    s.source_url,
    s.source_name,
    s.verification_status,
    COALESCE(fs.score, 0.0)::float as similarity_score
  FROM fused_scores fs
  JOIN public.statutory_sections s ON s.id = fs.id
  ORDER BY fs.score DESC
  LIMIT match_count;
END;
$$;

-- Grant execution to authenticated users and service_role
GRANT EXECUTE ON FUNCTION public.hybrid_statutory_search TO authenticated, anon, service_role;

-- Create enum types for structural tracking
CREATE TYPE action_status_type AS ENUM ('active', 'completed', 'deferred', 'expired');

-- Core Single Table Matrix
CREATE TABLE IF NOT EXISTS intercepts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL,
    source_url TEXT,
    raw_reflection TEXT NOT NULL,
    ai_payload JSONB NOT NULL,
    action_status action_status_type DEFAULT 'active',
    action_completed_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indexing for optimized dashboard query performance
CREATE INDEX IF NOT EXISTS idx_intercepts_user_status ON intercepts(user_id, action_status);
CREATE INDEX IF NOT EXISTS idx_intercepts_created_at ON intercepts(created_at DESC);
-- ============================================================
-- Migration: Remove unused poem_type column from poems table
-- ============================================================

ALTER TABLE poems DROP COLUMN IF EXISTS poem_type;

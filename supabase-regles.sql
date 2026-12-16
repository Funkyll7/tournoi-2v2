-- ═══════════════════════════════════════════════════════════════
--  Mise à jour « règles »
--  À lancer UNE fois dans Supabase > SQL Editor.
-- ═══════════════════════════════════════════════════════════════

-- Règles de l'événement pour chaque jeu (FR / EN / AR), modifiables dans l'admin
alter table public.games add column if not exists rules jsonb not null default '{}'::jsonb;


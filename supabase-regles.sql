-- ═══════════════════════════════════════════════════════════════
--  Mise à jour « règles + Brawl Stars »
--  À lancer UNE fois dans Supabase > SQL Editor.
-- ═══════════════════════════════════════════════════════════════

-- Règles de l'événement pour chaque jeu (FR / EN / AR), modifiables dans l'admin
alter table public.games add column if not exists rules jsonb not null default '{}'::jsonb;

-- Brawl Stars, ajouté en dernier jeu de la liste
insert into public.games (name, genre, sort)
select 'Brawl Stars (Duo)', 'Battle royale', m.s from (select coalesce(max(sort), 0) + 1 as s from public.games) m
where not exists (select 1 from public.games where lower(name) like 'brawl stars%');

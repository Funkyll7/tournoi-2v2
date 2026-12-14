-- ═══════════════════════════════════════════════════════════════
--  Tournoi 2v2 — schéma Supabase
--  À coller dans Supabase > SQL Editor > New query, puis "Run".
-- ═══════════════════════════════════════════════════════════════

create extension if not exists pgcrypto;

-- Jeux proposés
create table if not exists public.games (
  id         uuid primary key default gen_random_uuid(),
  name       text not null,
  genre      text default '',
  active     boolean not null default true,
  sort       int not null default 0,
  created_at timestamptz not null default now()
);

-- Joueurs inscrits (1 ligne = 1 joueur, qui indique son coéquipier)
create table if not exists public.players (
  id         uuid primary key default gen_random_uuid(),
  pseudo     text not null check (char_length(pseudo) between 1 and 40),
  partner    text not null check (char_length(partner) between 1 and 40),
  team_name  text check (char_length(team_name) <= 40),
  contact    text check (char_length(contact) <= 80),
  created_at timestamptz not null default now()
);
create unique index if not exists players_pseudo_unique on public.players (lower(pseudo));

-- Top 10 de chaque joueur (rank 1 = jeu préféré)
create table if not exists public.votes (
  player_id uuid not null references public.players(id) on delete cascade,
  game_id   uuid not null references public.games(id)   on delete cascade,
  rank      int  not null check (rank between 1 and 10),
  primary key (player_id, game_id),
  unique (player_id, rank)
);

-- Comptes administrateurs
create table if not exists public.admins (
  user_id uuid primary key references auth.users(id) on delete cascade
);

-- ─────────── Sécurité (Row Level Security) ───────────
alter table public.games   enable row level security;
alter table public.players enable row level security;
alter table public.votes   enable row level security;
alter table public.admins  enable row level security;

create or replace function public.is_admin()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.admins where user_id = auth.uid());
$$;
grant execute on function public.is_admin() to anon, authenticated;

drop policy if exists games_read  on public.games;
drop policy if exists games_admin on public.games;
create policy games_read  on public.games for select using (active or public.is_admin());
create policy games_admin on public.games for all to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists players_admin on public.players;
create policy players_admin on public.players for all to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists votes_admin on public.votes;
create policy votes_admin on public.votes for all to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists admins_self on public.admins;
create policy admins_self on public.admins for select to authenticated using (user_id = auth.uid());

-- Vue publique : pseudos et duos seulement (le contact reste privé)
create or replace view public.public_players as
  select pseudo, partner, team_name, created_at from public.players;
grant select on public.public_players to anon, authenticated;

-- ─────────── Inscription publique (contrôlée côté serveur) ───────────
create or replace function public.register_player(
  p_pseudo text, p_partner text, p_team text, p_contact text, p_games uuid[]
) returns uuid language plpgsql security definer set search_path = public as $$
declare
  v_id uuid;
  i int;
begin
  p_pseudo  := trim(coalesce(p_pseudo, ''));
  p_partner := trim(coalesce(p_partner, ''));
  if p_pseudo = '' or p_partner = '' then
    raise exception 'Le pseudo et le coéquipier sont obligatoires.';
  end if;
  if lower(p_pseudo) = lower(p_partner) then
    raise exception 'Ton coéquipier doit être quelqu''un d''autre que toi.';
  end if;
  if coalesce(array_length(p_games, 1), 0) <> 10 then
    raise exception 'Choisis exactement 10 jeux.';
  end if;
  if (select count(distinct g) from unnest(p_games) g) <> 10 then
    raise exception 'Les 10 jeux doivent être différents.';
  end if;
  if (select count(*) from public.games where id = any(p_games) and active) <> 10 then
    raise exception 'Un des jeux choisis n''est plus disponible.';
  end if;
  if exists (select 1 from public.players where lower(pseudo) = lower(p_pseudo)) then
    raise exception 'Ce pseudo est déjà inscrit.';
  end if;

  insert into public.players (pseudo, partner, team_name, contact)
  values (p_pseudo, p_partner, nullif(trim(p_team), ''), nullif(trim(p_contact), ''))
  returning id into v_id;

  for i in 1..10 loop
    insert into public.votes (player_id, game_id, rank) values (v_id, p_games[i], i);
  end loop;
  return v_id;
end $$;
grant execute on function public.register_player(text, text, text, text, uuid[]) to anon, authenticated;

-- ─────────── Les 35 jeux PC de départ ───────────
insert into public.games (name, genre, sort)
select * from (values
  ('Rocket League', 'Sport', 1),
  ('Counter-Strike 2 (Wingman)', 'FPS', 2),
  ('Valorant (partie perso 2v2)', 'FPS', 3),
  ('Rainbow Six Siege (partie perso 2v2)', 'FPS', 4),
  ('Overwatch 2 (partie perso 2v2)', 'FPS', 5),
  ('Halo Infinite (2v2)', 'FPS', 6),
  ('Quake Champions (2v2)', 'FPS', 7),
  ('Call of Duty – Gunfight 2v2', 'FPS', 8),
  ('Team Fortress 2 (MGE 2v2)', 'FPS', 9),
  ('Fortnite (Box Fight 2v2)', 'Battle royale', 10),
  ('Apex Legends (Duos)', 'Battle royale', 11),
  ('PUBG: Battlegrounds (Duos)', 'Battle royale', 12),
  ('Fall Guys (Duos)', 'Battle royale', 13),
  ('League of Legends – Arena', 'MOBA', 14),
  ('Dota 2 (lobby 2v2)', 'MOBA', 15),
  ('Teamfight Tactics – Double Up', 'Stratégie', 16),
  ('Hearthstone Battlegrounds (Duos)', 'Stratégie', 17),
  ('Age of Empires II: DE (2v2)', 'Stratégie', 18),
  ('Age of Empires IV (2v2)', 'Stratégie', 19),
  ('StarCraft II (2v2)', 'Stratégie', 20),
  ('Warcraft III: Reforged (2v2)', 'Stratégie', 21),
  ('Company of Heroes 3 (2v2)', 'Stratégie', 22),
  ('Worms Armageddon (équipes)', 'Stratégie', 23),
  ('Brawlhalla (2v2)', 'Combat', 24),
  ('Rivals of Aether II (2v2)', 'Combat', 25),
  ('Lethal League Blaze (2v2)', 'Combat', 26),
  ('TowerFall (équipes)', 'Combat', 27),
  ('Duck Game (équipes)', 'Combat', 28),
  ('Gang Beasts', 'Fun', 29),
  ('Pummel Party (équipes)', 'Fun', 30),
  ('Minecraft – BedWars (Duos)', 'Fun', 31),
  ('Trackmania (mode équipes)', 'Course', 32),
  ('GeoGuessr – Team Duels', 'Réflexion', 33),
  ('Échecs – Bughouse (2v2)', 'Réflexion', 34),
  ('osu! (Team VS)', 'Rythme', 35)
) as v(name, genre, sort)
where not exists (select 1 from public.games);

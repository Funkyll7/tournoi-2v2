-- ═══════════════════════════════════════════════════════════════
--  Mise à jour « équipes » : les joueurs créent ou rejoignent des
--  équipes de 2 joueurs maximum.
--  À lancer UNE fois dans Supabase > SQL Editor (après supabase-discord.sql).
--  Les erreurs renvoyées sont des codes (E_...) traduits par le site.
-- ═══════════════════════════════════════════════════════════════

-- Équipes
create table if not exists public.teams (
  id         uuid primary key default gen_random_uuid(),
  name       text not null check (char_length(name) between 1 and 40),
  created_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now()
);
create unique index if not exists teams_name_unique on public.teams (lower(name));
alter table public.teams enable row level security;

drop policy if exists teams_read  on public.teams;
drop policy if exists teams_admin on public.teams;
create policy teams_read  on public.teams for select using (true);
create policy teams_admin on public.teams for all to authenticated using (public.is_admin()) with check (public.is_admin());
grant select on public.teams to anon, authenticated;
grant select, insert, update, delete on public.teams to authenticated;

-- Chaque joueur appartient à 0 ou 1 équipe ; « partner » n'est plus utilisé
alter table public.players add column if not exists team_id uuid references public.teams(id) on delete set null;
alter table public.players alter column partner drop not null;

-- Une équipe vide est supprimée automatiquement
create or replace function public.cleanup_empty_team() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if old.team_id is not null and (tg_op = 'DELETE' or new.team_id is distinct from old.team_id) then
    delete from public.teams t
     where t.id = old.team_id
       and not exists (select 1 from public.players p where p.team_id = t.id);
  end if;
  return null;
end $$;
drop trigger if exists players_cleanup_team on public.players;
create trigger players_cleanup_team after update of team_id or delete on public.players
  for each row execute function public.cleanup_empty_team();

-- Vue publique : pseudo + équipe (le nom Discord reste privé)
drop view if exists public.public_players;
create view public.public_players as
  select p.pseudo, p.team_id, t.name as team_name, p.created_at
    from public.players p left join public.teams t on t.id = p.team_id;
grant select on public.public_players to anon, authenticated;

-- Nouvelle inscription / mise à jour
drop function if exists public.register_player(text, text, text, uuid[]);

create or replace function public.register_player(
  p_pseudo    text,
  p_team_mode text,     -- 'create' | 'join' | 'none'
  p_team_name text,     -- pour 'create'
  p_team_id   uuid,     -- pour 'join'
  p_games     uuid[]
) returns uuid language plpgsql security definer set search_path = public as $$
declare
  v_uid  uuid := auth.uid();
  v_id   uuid;
  v_old  uuid;
  v_team uuid;
  v_name text;
  i      int;
begin
  if v_uid is null then raise exception 'E_LOGIN'; end if;

  p_pseudo := trim(coalesce(p_pseudo, ''));
  if p_pseudo = '' then raise exception 'E_PSEUDO_REQUIRED'; end if;
  if char_length(p_pseudo) > 40 then raise exception 'E_PSEUDO_LONG'; end if;
  if coalesce(array_length(p_games, 1), 0) <> 10 then raise exception 'E_GAMES_10'; end if;
  if (select count(distinct g) from unnest(p_games) g) <> 10 then raise exception 'E_GAMES_DISTINCT'; end if;
  if (select count(*) from public.games where id = any(p_games) and active) <> 10 then
    raise exception 'E_GAME_UNAVAILABLE';
  end if;
  if exists (select 1 from public.players
             where lower(pseudo) = lower(p_pseudo) and user_id is distinct from v_uid) then
    raise exception 'E_PSEUDO_TAKEN';
  end if;

  -- Une seule opération d'équipe à la fois : impossible de dépasser 2 joueurs
  perform pg_advisory_xact_lock(hashtext('tournoi_teams'));

  select id, team_id into v_id, v_old from public.players where user_id = v_uid;

  if p_team_mode = 'create' then
    p_team_name := trim(coalesce(p_team_name, ''));
    if p_team_name = '' then raise exception 'E_TEAM_NAME_REQUIRED'; end if;
    if char_length(p_team_name) > 40 then raise exception 'E_TEAM_NAME_LONG'; end if;
    if exists (select 1 from public.teams where lower(name) = lower(p_team_name)) then
      raise exception 'E_TEAM_NAME_TAKEN';
    end if;
    insert into public.teams (name, created_by) values (p_team_name, v_uid) returning id into v_team;
  elsif p_team_mode = 'join' then
    if p_team_id is null or not exists (select 1 from public.teams where id = p_team_id) then
      raise exception 'E_TEAM_NOT_FOUND';
    end if;
    if (select count(*) from public.players
         where team_id = p_team_id and user_id is distinct from v_uid) >= 2 then
      raise exception 'E_TEAM_FULL';
    end if;
    v_team := p_team_id;
  else
    v_team := null;
  end if;

  select coalesce(raw_user_meta_data->>'full_name',
                  raw_user_meta_data->>'name',
                  raw_user_meta_data->'custom_claims'->>'global_name',
                  email)
    into v_name from auth.users where id = v_uid;

  if v_id is null then
    insert into public.players (user_id, pseudo, team_id, discord_name)
    values (v_uid, p_pseudo, v_team, v_name)
    returning id into v_id;
  else
    update public.players
       set pseudo = p_pseudo, team_id = v_team, partner = null, team_name = null, discord_name = v_name
     where id = v_id;
    delete from public.votes where player_id = v_id;
  end if;

  for i in 1..10 loop
    insert into public.votes (player_id, game_id, rank) values (v_id, p_games[i], i);
  end loop;
  return v_id;
end $$;

revoke execute on function public.register_player(text, text, text, uuid, uuid[]) from public, anon;
grant  execute on function public.register_player(text, text, text, uuid, uuid[]) to authenticated;

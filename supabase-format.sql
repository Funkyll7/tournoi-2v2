-- ═══════════════════════════════════════════════════════════════
--  Mise à jour « vote du format »
--  Chaque joueur vote pour le format du tournoi à l'inscription :
--  'choice' = équipes au choix (points individuels en poule)
--  'random' = équipes tirées au sort, gardées jusqu'à la fin
--  À lancer UNE fois dans Supabase > SQL Editor.
-- ═══════════════════════════════════════════════════════════════

alter table public.players add column if not exists format_vote text
  check (format_vote is null or format_vote in ('choice', 'random'));

-- Vue publique : on ajoute le vote (le nom Discord reste privé)
drop view if exists public.public_players;
create view public.public_players as
  select p.pseudo, p.team_id, t.name as team_name, p.format_vote, p.created_at
    from public.players p left join public.teams t on t.id = p.team_id;
grant select on public.public_players to anon, authenticated;

-- Inscription : nouveau paramètre p_format
drop function if exists public.register_player(text, text, text, uuid, uuid[]);

create or replace function public.register_player(
  p_pseudo    text,
  p_team_mode text,     -- 'create' | 'join' | 'none'
  p_team_name text,     -- pour 'create'
  p_team_id   uuid,     -- pour 'join'
  p_format    text,     -- vote : 'choice' (équipes au choix) | 'random' (équipes aléatoires)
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
  if coalesce(p_format, '') not in ('choice', 'random') then raise exception 'E_FORMAT_REQUIRED'; end if;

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
    insert into public.players (user_id, pseudo, team_id, discord_name, format_vote)
    values (v_uid, p_pseudo, v_team, v_name, p_format)
    returning id into v_id;
  else
    update public.players
       set pseudo = p_pseudo, team_id = v_team, partner = null, team_name = null, discord_name = v_name,
           format_vote = p_format
     where id = v_id;
    delete from public.votes where player_id = v_id;
  end if;

  for i in 1..10 loop
    insert into public.votes (player_id, game_id, rank) values (v_id, p_games[i], i);
  end loop;
  return v_id;
end $$;

revoke execute on function public.register_player(text, text, text, uuid, text, uuid[]) from public, anon;
grant  execute on function public.register_player(text, text, text, uuid, text, uuid[]) to authenticated;

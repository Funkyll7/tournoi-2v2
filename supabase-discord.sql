-- ═══════════════════════════════════════════════════════════════
--  Mise à jour « connexion Discord » : 1 compte Discord = 1 inscription
--  À lancer UNE fois dans Supabase > SQL Editor (après supabase.sql).
-- ═══════════════════════════════════════════════════════════════

-- Chaque inscription est liée à un compte (Discord)
alter table public.players add column if not exists user_id uuid unique references auth.users(id) on delete cascade;
alter table public.players add column if not exists discord_name text;

-- Un joueur connecté peut relire sa propre inscription et son top 10
drop policy if exists players_self on public.players;
create policy players_self on public.players for select to authenticated
  using (user_id = auth.uid());

drop policy if exists votes_self on public.votes;
create policy votes_self on public.votes for select to authenticated
  using (exists (select 1 from public.players p where p.id = player_id and p.user_id = auth.uid()));

-- L'ancienne inscription anonyme n'existe plus
drop function if exists public.register_player(text, text, text, text, uuid[]);

-- Inscription ou mise à jour du vote, réservée aux joueurs connectés
create or replace function public.register_player(
  p_pseudo text, p_partner text, p_team text, p_games uuid[]
) returns uuid language plpgsql security definer set search_path = public as $$
declare
  v_uid  uuid := auth.uid();
  v_id   uuid;
  v_name text;
  i      int;
begin
  if v_uid is null then
    raise exception 'Connecte-toi avec Discord pour voter.';
  end if;

  p_pseudo  := trim(coalesce(p_pseudo, ''));
  p_partner := trim(coalesce(p_partner, ''));
  if p_pseudo = '' or p_partner = '' then
    raise exception 'Le pseudo et le coéquipier sont obligatoires.';
  end if;
  if char_length(p_pseudo) > 40 or char_length(p_partner) > 40 then
    raise exception 'Pseudo trop long (40 caractères max).';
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
  if exists (select 1 from public.players
             where lower(pseudo) = lower(p_pseudo) and user_id is distinct from v_uid) then
    raise exception 'Ce pseudo est déjà pris.';
  end if;

  select coalesce(raw_user_meta_data->>'full_name',
                  raw_user_meta_data->>'name',
                  raw_user_meta_data->'custom_claims'->>'global_name',
                  email)
    into v_name from auth.users where id = v_uid;

  select id into v_id from public.players where user_id = v_uid;

  if v_id is null then
    insert into public.players (user_id, pseudo, partner, team_name, discord_name)
    values (v_uid, p_pseudo, p_partner, nullif(trim(p_team), ''), v_name)
    returning id into v_id;
  else
    update public.players
       set pseudo = p_pseudo, partner = p_partner,
           team_name = nullif(trim(p_team), ''), discord_name = v_name
     where id = v_id;
    delete from public.votes where player_id = v_id;
  end if;

  for i in 1..10 loop
    insert into public.votes (player_id, game_id, rank) values (v_id, p_games[i], i);
  end loop;
  return v_id;
end $$;

revoke execute on function public.register_player(text, text, text, uuid[]) from public, anon;
grant  execute on function public.register_player(text, text, text, uuid[]) to authenticated;

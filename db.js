// Couche de données : Supabase en production, localStorage en mode démo.
(function () {
  const cfg = window.TOURNOI_CONFIG || {};
  const DEMO = !cfg.SUPABASE_URL || !cfg.SUPABASE_ANON_KEY;
  const TEAM_MAX = 2;

  // 35 jeux PC jouables en 2v2 (modifiables ensuite depuis l'admin)
  const DEFAULT_GAMES = [
    ["Rocket League", "Sport"],
    ["Counter-Strike 2 (Wingman)", "FPS"],
    ["Valorant (partie perso 2v2)", "FPS"],
    ["Rainbow Six Siege (partie perso 2v2)", "FPS"],
    ["Overwatch 2 (partie perso 2v2)", "FPS"],
    ["Halo Infinite (2v2)", "FPS"],
    ["Quake Champions (2v2)", "FPS"],
    ["Call of Duty – Gunfight 2v2", "FPS"],
    ["Team Fortress 2 (MGE 2v2)", "FPS"],
    ["Fortnite (Box Fight 2v2)", "Battle royale"],
    ["Apex Legends (Duos)", "Battle royale"],
    ["PUBG: Battlegrounds (Duos)", "Battle royale"],
    ["Fall Guys (Duos)", "Battle royale"],
    ["League of Legends – Arena", "MOBA"],
    ["Dota 2 (lobby 2v2)", "MOBA"],
    ["Teamfight Tactics – Double Up", "Stratégie"],
    ["Hearthstone Battlegrounds (Duos)", "Stratégie"],
    ["Age of Empires II: DE (2v2)", "Stratégie"],
    ["Age of Empires IV (2v2)", "Stratégie"],
    ["StarCraft II (2v2)", "Stratégie"],
    ["Warcraft III: Reforged (2v2)", "Stratégie"],
    ["Company of Heroes 3 (2v2)", "Stratégie"],
    ["Worms Armageddon (équipes)", "Stratégie"],
    ["Brawlhalla (2v2)", "Combat"],
    ["Rivals of Aether II (2v2)", "Combat"],
    ["Lethal League Blaze (2v2)", "Combat"],
    ["TowerFall (équipes)", "Combat"],
    ["Duck Game (équipes)", "Combat"],
    ["Gang Beasts", "Fun"],
    ["Pummel Party (équipes)", "Fun"],
    ["Minecraft – BedWars (Duos)", "Fun"],
    ["Trackmania (mode équipes)", "Course"],
    ["GeoGuessr – Team Duels", "Réflexion"],
    ["Échecs – Bughouse (2v2)", "Réflexion"],
    ["osu! (Team VS)", "Rythme"],
  ];

  const norm = (s) => (s || "").trim().toLowerCase();
  const esc = (s) =>
    String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  // Regroupe les joueurs par équipe ; les joueurs sans équipe sont à part.
  function groupTeams(players, teams) {
    const list = teams.map((t) => ({ ...t, members: players.filter((p) => p.team_id === t.id) }))
      .filter((t) => t.members.length)
      .sort((a, b) => b.members.length - a.members.length || String(a.created_at).localeCompare(String(b.created_at)));
    const solo = players.filter((p) => !p.team_id || !teams.some((t) => t.id === p.team_id));
    return { teams: list, solo };
  }

  // Les erreurs sont des codes (E_...) traduits par l'interface.
  const fail = (code) => { throw new Error(code); };
  function validate(r) {
    if (!r.pseudo || !r.pseudo.trim()) fail("E_PSEUDO_REQUIRED");
    if (r.pseudo.trim().length > 40) fail("E_PSEUDO_LONG");
    if (r.teamMode === "create") {
      if (!r.teamName || !r.teamName.trim()) fail("E_TEAM_NAME_REQUIRED");
      if (r.teamName.trim().length > 40) fail("E_TEAM_NAME_LONG");
    }
    if (r.teamMode === "join" && !r.teamId) fail("E_TEAM_NOT_FOUND");
    if (!["choice", "random"].includes(r.format)) fail("E_FORMAT_REQUIRED");
    if (!Array.isArray(r.gameIds) || r.gameIds.length !== 10) fail("E_GAMES_10");
    if (new Set(r.gameIds).size !== 10) fail("E_GAMES_DISTINCT");
  }

  // ───────────── Mode démo (localStorage) ─────────────
  const LS = {
    get(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} },
  };
  const uid = () => Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
  let memAdmin = false;
  function demoGames() {
    let g = LS.get("t_games", null);
    if (!g) {
      g = DEFAULT_GAMES.map((x, i) => ({ id: "g" + (i + 1), name: x[0], genre: x[1], active: true, sort: i + 1 }));
      LS.set("t_games", g);
    }
    return g;
  }
  function demoCleanTeams() {
    const players = LS.get("t_players", []);
    LS.set("t_teams", LS.get("t_teams", []).filter((t) => players.some((p) => p.team_id === t.id)));
  }
  const demo = {
    async getGames(all) {
      const g = demoGames().slice().sort((a, b) => a.sort - b.sort || a.name.localeCompare(b.name));
      return all ? g : g.filter((x) => x.active);
    },
    async getTeams() { return LS.get("t_teams", []); },
    async getUser() { return LS.get("t_user", null); },
    async loginDiscord() {
      LS.set("t_user", { id: "demo-" + uid(), name: "Joueur démo " + Math.floor(Math.random() * 100) });
      location.reload();
    },
    async logoutPlayer() { LS.set("t_user", null); },
    async getMyRegistration() {
      const u = LS.get("t_user", null); if (!u) return null;
      const p = LS.get("t_players", []).find((x) => x.user_id === u.id); if (!p) return null;
      const gameIds = LS.get("t_votes", []).filter((v) => v.player_id === p.id).sort((a, b) => a.rank - b.rank).map((v) => v.game_id);
      return { player: p, gameIds };
    },
    async register(r) {
      validate(r);
      const u = LS.get("t_user", null); if (!u) fail("E_LOGIN");
      const players = LS.get("t_players", []);
      const teams = LS.get("t_teams", []);
      if (players.some((p) => norm(p.pseudo) === norm(r.pseudo) && p.user_id !== u.id)) fail("E_PSEUDO_TAKEN");
      const active = new Set(demoGames().filter((g) => g.active).map((g) => g.id));
      if (!r.gameIds.every((id) => active.has(id))) fail("E_GAME_UNAVAILABLE");
      let teamId = null;
      if (r.teamMode === "create") {
        if (teams.some((t) => norm(t.name) === norm(r.teamName))) fail("E_TEAM_NAME_TAKEN");
        teamId = uid(); teams.push({ id: teamId, name: r.teamName.trim(), created_at: new Date().toISOString() });
      } else if (r.teamMode === "join") {
        if (!teams.some((t) => t.id === r.teamId)) fail("E_TEAM_NOT_FOUND");
        if (players.filter((p) => p.team_id === r.teamId && p.user_id !== u.id).length >= TEAM_MAX) fail("E_TEAM_FULL");
        teamId = r.teamId;
      }
      let p = players.find((x) => x.user_id === u.id);
      if (!p) { p = { id: uid(), user_id: u.id, created_at: new Date().toISOString() }; players.push(p); }
      Object.assign(p, { pseudo: r.pseudo.trim(), team_id: teamId, discord_name: u.name, format_vote: r.format });
      LS.set("t_teams", teams); LS.set("t_players", players); demoCleanTeams();
      const votes = LS.get("t_votes", []).filter((v) => v.player_id !== p.id);
      r.gameIds.forEach((gid, i) => votes.push({ player_id: p.id, game_id: gid, rank: i + 1 }));
      LS.set("t_votes", votes);
    },
    async getPublicPlayers() {
      const teams = LS.get("t_teams", []);
      return LS.get("t_players", []).map(({ pseudo, team_id, format_vote, created_at }) =>
        ({ pseudo, team_id: team_id || null, team_name: (teams.find((t) => t.id === team_id) || {}).name || null, format_vote: format_vote || null, created_at }));
    },
    async session() { return LS.get("t_admin", memAdmin) ? { email: "admin (démo)" } : null; },
    async login(email, pw) {
      if (pw !== "admin") throw new Error("Mode démo : le mot de passe est « admin ».");
      memAdmin = true; LS.set("t_admin", true);
    },
    async logout() { memAdmin = false; LS.set("t_admin", false); },
    async getPlayersWithVotes() { return { players: LS.get("t_players", []), votes: LS.get("t_votes", []) }; },
    async saveGame(g) {
      const games = demoGames();
      if (g.id) {
        const i = games.findIndex((x) => x.id === g.id);
        if (i >= 0) games[i] = { ...games[i], ...g };
      } else {
        games.push({ id: uid(), name: g.name, genre: g.genre || "", active: g.active !== false, sort: g.sort ?? games.length + 1 });
      }
      LS.set("t_games", games);
    },
    async deleteGame(id) {
      LS.set("t_games", demoGames().filter((g) => g.id !== id));
      LS.set("t_votes", LS.get("t_votes", []).filter((v) => v.game_id !== id));
    },
    async deletePlayer(id) {
      LS.set("t_players", LS.get("t_players", []).filter((p) => p.id !== id));
      LS.set("t_votes", LS.get("t_votes", []).filter((v) => v.player_id !== id));
      demoCleanTeams();
    },
    async deleteTeam(id) {
      LS.set("t_players", LS.get("t_players", []).map((p) => (p.team_id === id ? { ...p, team_id: null } : p)));
      LS.set("t_teams", LS.get("t_teams", []).filter((t) => t.id !== id));
    },
  };

  // ───────────── Supabase ─────────────
  let sb = null;
  if (!DEMO) {
    if (!window.supabase) console.error("supabase-js n'a pas pu être chargé.");
    else sb = window.supabase.createClient(cfg.SUPABASE_URL, cfg.SUPABASE_ANON_KEY);
  }
  const chk = ({ data, error }) => { if (error) throw new Error(error.message); return data; };
  const live = {
    async getGames(all) {
      let q = sb.from("games").select("*").order("sort").order("name");
      if (!all) q = q.eq("active", true);
      return chk(await q);
    },
    async getTeams() { return chk(await sb.from("teams").select("id, name, created_at").order("created_at")); },
    async getUser() {
      const { data } = await sb.auth.getSession();
      const s = data.session; if (!s) return null;
      const m = s.user.user_metadata || {};
      return { id: s.user.id, name: m.full_name || m.name || (m.custom_claims && m.custom_claims.global_name) || s.user.email, avatar: m.avatar_url || null };
    },
    async loginDiscord() {
      const { error } = await sb.auth.signInWithOAuth({ provider: "discord", options: { redirectTo: location.origin + location.pathname } });
      if (error) throw new Error(error.message);
    },
    async logoutPlayer() { await sb.auth.signOut(); },
    async getMyRegistration() {
      const u = await live.getUser(); if (!u) return null;
      const p = chk(await sb.from("players").select("*").eq("user_id", u.id).maybeSingle());
      if (!p) return null;
      const v = chk(await sb.from("votes").select("game_id, rank").eq("player_id", p.id).order("rank"));
      return { player: p, gameIds: v.map((x) => x.game_id) };
    },
    async register(r) {
      validate(r);
      chk(await sb.rpc("register_player", {
        p_pseudo: r.pseudo, p_team_mode: r.teamMode, p_team_name: r.teamName || null,
        p_team_id: r.teamMode === "join" ? r.teamId : null, p_format: r.format, p_games: r.gameIds,
      }));
    },
    async getPublicPlayers() { return chk(await sb.from("public_players").select("*").order("created_at")); },
    async session() {
      const { data } = await sb.auth.getSession();
      if (!data.session) return null;
      const { data: isAdmin } = await sb.rpc("is_admin");
      return isAdmin ? { email: data.session.user.email } : { email: data.session.user.email, notAdmin: true };
    },
    async login(email, pw) {
      const { error } = await sb.auth.signInWithPassword({ email, password: pw });
      if (error) throw new Error("Email ou mot de passe incorrect.");
      const s = await live.session();
      if (!s || s.notAdmin) { await sb.auth.signOut(); throw new Error("Ce compte n'est pas administrateur."); }
    },
    async logout() { await sb.auth.signOut(); },
    async getPlayersWithVotes() {
      const [p, v] = await Promise.all([
        sb.from("players").select("*").order("created_at"),
        sb.from("votes").select("*"),
      ]);
      return { players: chk(p), votes: chk(v) };
    },
    async saveGame(g) {
      const row = { name: g.name, genre: g.genre || "", active: g.active !== false };
      if (g.sort !== undefined) row.sort = g.sort;
      if (g.rules !== undefined) row.rules = g.rules;
      if (g.id) chk(await sb.from("games").update(row).eq("id", g.id));
      else chk(await sb.from("games").insert(row));
    },
    async deleteGame(id) { chk(await sb.from("games").delete().eq("id", id)); },
    async deletePlayer(id) { chk(await sb.from("players").delete().eq("id", id)); },
    async deleteTeam(id) { chk(await sb.from("teams").delete().eq("id", id)); },
  };

  window.DB = { ...(DEMO ? demo : live), DEMO, TEAM_MAX, groupTeams, norm, esc, cfg };
})();

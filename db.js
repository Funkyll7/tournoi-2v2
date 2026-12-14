// Couche de données : Supabase en production, localStorage en mode démo.
(function () {
  const cfg = window.TOURNOI_CONFIG || {};
  const DEMO = !cfg.SUPABASE_URL || !cfg.SUPABASE_ANON_KEY;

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

  // Regroupe les joueurs en duos : un duo est "confirmé" quand chacun a indiqué l'autre.
  function groupDuos(players) {
    const used = new Set();
    const duos = [];
    for (const p of players) {
      if (used.has(norm(p.pseudo))) continue;
      used.add(norm(p.pseudo));
      const mate = players.find(
        (q) => !used.has(norm(q.pseudo)) && norm(q.pseudo) === norm(p.partner) && norm(q.partner) === norm(p.pseudo)
      );
      if (mate) {
        used.add(norm(mate.pseudo));
        duos.push({ a: p, b: mate, confirmed: true, team: p.team_name || mate.team_name || null });
      } else {
        duos.push({ a: p, b: null, confirmed: false, partner: p.partner, team: p.team_name || null });
      }
    }
    return duos;
  }

  function validateRegistration(r) {
    if (!r.pseudo || !r.pseudo.trim()) throw new Error("Indique ton pseudo.");
    if (!r.partner || !r.partner.trim()) throw new Error("Indique le pseudo de ton coéquipier.");
    if (norm(r.pseudo) === norm(r.partner)) throw new Error("Ton coéquipier doit être quelqu'un d'autre que toi 😄");
    if (r.pseudo.length > 40 || r.partner.length > 40) throw new Error("Pseudo trop long (40 caractères max).");
    if (!Array.isArray(r.gameIds) || r.gameIds.length !== 10) throw new Error("Choisis exactement 10 jeux.");
    if (new Set(r.gameIds).size !== 10) throw new Error("Les 10 jeux doivent être différents.");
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
  const demo = {
    async getGames(all) {
      const g = demoGames().slice().sort((a, b) => a.sort - b.sort || a.name.localeCompare(b.name));
      return all ? g : g.filter((x) => x.active);
    },
    async register(r) {
      validateRegistration(r);
      const players = LS.get("t_players", []);
      if (players.some((p) => norm(p.pseudo) === norm(r.pseudo))) throw new Error("Ce pseudo est déjà inscrit.");
      const active = new Set(demoGames().filter((g) => g.active).map((g) => g.id));
      if (!r.gameIds.every((id) => active.has(id))) throw new Error("Un des jeux choisis n'est plus disponible.");
      const p = {
        id: uid(), pseudo: r.pseudo.trim(), partner: r.partner.trim(),
        team_name: (r.team || "").trim() || null, contact: (r.contact || "").trim() || null,
        created_at: new Date().toISOString(),
      };
      players.push(p);
      LS.set("t_players", players);
      const votes = LS.get("t_votes", []);
      r.gameIds.forEach((gid, i) => votes.push({ player_id: p.id, game_id: gid, rank: i + 1 }));
      LS.set("t_votes", votes);
    },
    async getPublicPlayers() {
      return LS.get("t_players", []).map(({ pseudo, partner, team_name, created_at }) => ({ pseudo, partner, team_name, created_at }));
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
    async register(r) {
      validateRegistration(r);
      chk(await sb.rpc("register_player", {
        p_pseudo: r.pseudo, p_partner: r.partner, p_team: r.team || "", p_contact: r.contact || "", p_games: r.gameIds,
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
      if (g.id) chk(await sb.from("games").update(row).eq("id", g.id));
      else chk(await sb.from("games").insert(row));
    },
    async deleteGame(id) { chk(await sb.from("games").delete().eq("id", id)); },
    async deletePlayer(id) { chk(await sb.from("players").delete().eq("id", id)); },
  };

  window.DB = { ...(DEMO ? demo : live), DEMO, groupDuos, norm, esc, cfg };
})();

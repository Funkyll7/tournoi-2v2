// Traductions du site public : français, anglais, arabe (de droite à gauche).
(function () {
  const DICT = {
    fr: {
      tag: "Tournoi PC · 2 contre 2",
      demo: "Mode démo : les inscriptions restent dans ce navigateur. Renseigne Supabase dans config.js pour passer en vrai.",
      tab_register: "S'inscrire",
      tab_list: "Les inscrits",
      login_title: "Connecte-toi pour voter",
      login_text: "Un compte Discord = une inscription. Tu pourras revenir quand tu veux pour changer d'équipe ou modifier ton top 10.",
      login_btn: "Se connecter avec Discord",
      signed_in: "Connecté en tant que",
      logout: "Déconnexion",
      already: "Tu es déjà inscrit : ton vote est chargé ci-dessous. Modifie ce que tu veux puis clique sur « Mettre à jour mon vote ».",
      step1: "Qui es-tu ?",
      pseudo: "Ton pseudo *",
      step2: "Ton équipe",
      step2_hint: "2 joueurs maximum par équipe.",
      mode_create: "Créer une équipe",
      mode_join: "Rejoindre une équipe",
      mode_none: "Sans équipe pour l'instant",
      team_name: "Nom de l'équipe *",
      join_empty: "Aucune équipe n'a de place libre pour l'instant. Crée la tienne !",
      none_hint: "Tu apparaîtras dans la liste des joueurs qui cherchent un coéquipier.",
      spot_left: "1 place libre",
      full: "Complète",
      your_team: "Ton équipe",
      step3: "Choisis tes 10 jeux préférés",
      step3_hint: "Clique dans l'ordre de préférence : le 1er choix rapporte 10 points, le 10e en rapporte 1.",
      search: "Rechercher un jeu…",
      all: "Tous",
      no_game: "Aucun jeu ne correspond.",
      top10: "Ton top 10",
      picks_empty: "Clique sur des jeux pour les ajouter",
      up: "Monter", down: "Descendre", remove: "Retirer",
      submit_new: "Valider mon inscription",
      submit_update: "Mettre à jour mon vote",
      left_one: "Encore 1 jeu à choisir",
      left_many: "Encore {n} jeux à choisir",
      success_title: "C'est validé !",
      success_new: "{pseudo}, tu es inscrit·e",
      success_update: "{pseudo}, ton vote est mis à jour",
      in_team: " dans l'équipe « {team} ».",
      no_team: ", sans équipe pour l'instant.",
      your_top: "Voici ton top 10 :",
      edit_vote: "Modifier mon vote",
      looking: "Joueurs qui cherchent un coéquipier",
      looking_badge: "cherche un coéquipier",
      teams_title: "Équipes",
      nobody: "Personne n'est encore inscrit. Sois le premier !",
      load_games_err: "Impossible de charger les jeux : ",
      load_players_err: "Impossible de charger les inscrits : ",
      organizer: "Espace organisateur",
      E_LOGIN: "Connecte-toi avec Discord pour voter.",
      E_PSEUDO_REQUIRED: "Indique ton pseudo.",
      E_PSEUDO_LONG: "Pseudo trop long (40 caractères max).",
      E_PSEUDO_TAKEN: "Ce pseudo est déjà pris.",
      E_GAMES_10: "Choisis exactement 10 jeux.",
      E_GAMES_DISTINCT: "Les 10 jeux doivent être différents.",
      E_GAME_UNAVAILABLE: "Un des jeux choisis n'est plus disponible.",
      E_TEAM_NAME_REQUIRED: "Donne un nom à ton équipe.",
      E_TEAM_NAME_LONG: "Nom d'équipe trop long (40 caractères max).",
      E_TEAM_NAME_TAKEN: "Ce nom d'équipe est déjà pris.",
      E_TEAM_NOT_FOUND: "Choisis une équipe à rejoindre.",
      E_TEAM_FULL: "Cette équipe est déjà complète (2 joueurs maximum).",
    },
    en: {
      tag: "PC tournament · 2 vs 2",
      demo: "Demo mode: sign-ups are only stored in this browser. Fill in Supabase in config.js to go live.",
      tab_register: "Sign up",
      tab_list: "Players",
      login_title: "Sign in to vote",
      login_text: "One Discord account = one sign-up. Come back anytime to switch teams or change your top 10.",
      login_btn: "Sign in with Discord",
      signed_in: "Signed in as",
      logout: "Sign out",
      already: "You're already signed up: your vote is loaded below. Change anything you like, then click “Update my vote”.",
      step1: "Who are you?",
      pseudo: "Your nickname *",
      step2: "Your team",
      step2_hint: "2 players max per team.",
      mode_create: "Create a team",
      mode_join: "Join a team",
      mode_none: "No team for now",
      team_name: "Team name *",
      join_empty: "No team has a free spot right now. Create your own!",
      none_hint: "You'll show up in the list of players looking for a teammate.",
      spot_left: "1 spot left",
      full: "Full",
      your_team: "Your team",
      step3: "Pick your 10 favourite games",
      step3_hint: "Click in order of preference: your 1st pick is worth 10 points, your 10th is worth 1.",
      search: "Search a game…",
      all: "All",
      no_game: "No game matches.",
      top10: "Your top 10",
      picks_empty: "Click games to add them",
      up: "Move up", down: "Move down", remove: "Remove",
      submit_new: "Confirm my sign-up",
      submit_update: "Update my vote",
      left_one: "1 more game to pick",
      left_many: "{n} more games to pick",
      success_title: "You're in!",
      success_new: "{pseudo}, you're signed up",
      success_update: "{pseudo}, your vote is updated",
      in_team: " in team “{team}”.",
      no_team: ", with no team for now.",
      your_top: "Here's your top 10:",
      edit_vote: "Edit my vote",
      looking: "Players looking for a teammate",
      looking_badge: "looking for a teammate",
      teams_title: "Teams",
      nobody: "Nobody has signed up yet. Be the first!",
      load_games_err: "Couldn't load the games: ",
      load_players_err: "Couldn't load the players: ",
      organizer: "Organizer area",
      E_LOGIN: "Sign in with Discord to vote.",
      E_PSEUDO_REQUIRED: "Enter your nickname.",
      E_PSEUDO_LONG: "Nickname too long (40 characters max).",
      E_PSEUDO_TAKEN: "This nickname is already taken.",
      E_GAMES_10: "Pick exactly 10 games.",
      E_GAMES_DISTINCT: "Your 10 games must all be different.",
      E_GAME_UNAVAILABLE: "One of the games you picked is no longer available.",
      E_TEAM_NAME_REQUIRED: "Give your team a name.",
      E_TEAM_NAME_LONG: "Team name too long (40 characters max).",
      E_TEAM_NAME_TAKEN: "This team name is already taken.",
      E_TEAM_NOT_FOUND: "Pick a team to join.",
      E_TEAM_FULL: "This team is already full (2 players max).",
    },
    ar: {
      tag: "بطولة على الحاسوب · 2 ضد 2",
      demo: "وضع تجريبي: التسجيلات محفوظة في هذا المتصفح فقط. أضِف إعدادات Supabase في config.js لتشغيل الموقع فعليًا.",
      tab_register: "التسجيل",
      tab_list: "المسجّلون",
      login_title: "سجّل الدخول للتصويت",
      login_text: "حساب Discord واحد = تسجيل واحد. يمكنك العودة في أي وقت لتغيير فريقك أو تعديل قائمتك.",
      login_btn: "تسجيل الدخول عبر Discord",
      signed_in: "متصل باسم",
      logout: "تسجيل الخروج",
      already: "أنت مسجّل بالفعل: تصويتك محمّل أدناه. عدّل ما تريد ثم اضغط «تحديث تصويتي».",
      step1: "من أنت؟",
      pseudo: "اسمك المستعار *",
      step2: "فريقك",
      step2_hint: "لاعبان كحدّ أقصى في كل فريق.",
      mode_create: "إنشاء فريق",
      mode_join: "الانضمام إلى فريق",
      mode_none: "بدون فريق حاليًا",
      team_name: "اسم الفريق *",
      join_empty: "لا يوجد فريق فيه مكان شاغر حاليًا. أنشئ فريقك!",
      none_hint: "ستظهر في قائمة اللاعبين الذين يبحثون عن زميل.",
      spot_left: "مكان واحد شاغر",
      full: "مكتمل",
      your_team: "فريقك",
      step3: "اختر ألعابك العشر المفضّلة",
      step3_hint: "اضغط حسب ترتيب تفضيلك: الاختيار الأول يساوي 10 نقاط، والعاشر يساوي نقطة واحدة.",
      search: "ابحث عن لعبة…",
      all: "الكل",
      no_game: "لا توجد لعبة مطابقة.",
      top10: "قائمتك العشرة",
      picks_empty: "اضغط على الألعاب لإضافتها",
      up: "إلى الأعلى", down: "إلى الأسفل", remove: "حذف",
      submit_new: "تأكيد تسجيلي",
      submit_update: "تحديث تصويتي",
      left_one: "بقيت لعبة واحدة لاختيارها",
      left_many: "بقيت {n} ألعاب لاختيارها",
      success_title: "تم التسجيل!",
      success_new: "{pseudo}، تم تسجيلك",
      success_update: "{pseudo}، تم تحديث تصويتك",
      in_team: " في فريق «{team}».",
      no_team: " بدون فريق حاليًا.",
      your_top: "هذه قائمتك العشرة:",
      edit_vote: "تعديل تصويتي",
      looking: "لاعبون يبحثون عن زميل",
      looking_badge: "يبحث عن زميل",
      teams_title: "الفرق",
      nobody: "لم يسجّل أحد بعد. كن الأول!",
      load_games_err: "تعذّر تحميل الألعاب: ",
      load_players_err: "تعذّر تحميل المسجّلين: ",
      organizer: "مساحة المنظّم",
      E_LOGIN: "سجّل الدخول عبر Discord للتصويت.",
      E_PSEUDO_REQUIRED: "أدخل اسمك المستعار.",
      E_PSEUDO_LONG: "الاسم المستعار طويل جدًا (40 حرفًا كحدّ أقصى).",
      E_PSEUDO_TAKEN: "هذا الاسم المستعار مستخدم بالفعل.",
      E_GAMES_10: "اختر 10 ألعاب بالضبط.",
      E_GAMES_DISTINCT: "يجب أن تكون الألعاب العشر مختلفة.",
      E_GAME_UNAVAILABLE: "إحدى الألعاب التي اخترتها لم تعد متاحة.",
      E_TEAM_NAME_REQUIRED: "اختر اسمًا لفريقك.",
      E_TEAM_NAME_LONG: "اسم الفريق طويل جدًا (40 حرفًا كحدّ أقصى).",
      E_TEAM_NAME_TAKEN: "اسم الفريق هذا مستخدم بالفعل.",
      E_TEAM_NOT_FOUND: "اختر فريقًا للانضمام إليه.",
      E_TEAM_FULL: "هذا الفريق مكتمل بالفعل (لاعبان كحدّ أقصى).",
    },
  };

  // Genres et précisions dans les noms de jeux
  const GENRES = {
    en: { Sport: "Sports", FPS: "FPS", "Battle royale": "Battle royale", MOBA: "MOBA", "Stratégie": "Strategy", Combat: "Fighting", Fun: "Party", Course: "Racing", "Réflexion": "Brain games", Rythme: "Rhythm", Speedrun: "Speedrun" },
    ar: { Sport: "رياضة", FPS: "تصويب", "Battle royale": "باتل رويال", MOBA: "MOBA", "Stratégie": "استراتيجية", Combat: "قتال", Fun: "مرح", Course: "سباق", "Réflexion": "ألعاب ذهنية", Rythme: "إيقاع", Speedrun: "سباق السرعة (Speedrun)" },
  };
  const NAME_PARTS = {
    en: [["(partie perso 2v2)", "(custom 2v2)"], ["(mode équipes)", "(team mode)"], ["(équipes)", "(teams)"], ["Échecs", "Chess"], ["(Duos)", "(Duos)"]],
    ar: [["(partie perso 2v2)", "(مباراة خاصة 2v2)"], ["(mode équipes)", "(وضع الفرق)"], ["(équipes)", "(فرق)"], ["Échecs", "شطرنج"], ["(Duos)", "(ثنائي)"]],
  };

  const LANGS = ["fr", "en", "ar"];
  function detect() {
    const url = new URLSearchParams(location.search).get("lang");
    if (LANGS.includes(url)) { try { localStorage.setItem("t_lang", url); } catch (e) {} return url; }
    try { const s = localStorage.getItem("t_lang"); if (LANGS.includes(s)) return s; } catch (e) {}
    const nav = (navigator.language || "fr").slice(0, 2);
    return LANGS.includes(nav) ? nav : "en";
  }
  let lang = detect();

  const I18N = {
    LANGS,
    get lang() { return lang; },
    t(key, vars) {
      let s = (DICT[lang] && DICT[lang][key]) ?? DICT.fr[key] ?? key;
      if (vars) for (const k in vars) s = s.split("{" + k + "}").join(vars[k]);
      return s;
    },
    err(e) {
      const m = String((e && e.message) || e || "");
      const code = (m.match(/E_[A-Z_]+/) || [])[0];
      return code && DICT.fr[code] ? I18N.t(code) : m;
    },
    genre(g) { return (GENRES[lang] && GENRES[lang][g]) || g || ""; },
    gameName(n) {
      let s = n || "";
      for (const [a, b] of NAME_PARTS[lang] || []) s = s.split(a).join(b);
      return s;
    },
    pick(v) { return v && typeof v === "object" ? (v[lang] || v.fr || Object.values(v)[0]) : v; },
    set(l) {
      if (!LANGS.includes(l)) return;
      lang = l;
      try { localStorage.setItem("t_lang", l); } catch (e) {}
      I18N.apply();
    },
    apply(root) {
      document.documentElement.lang = lang;
      document.documentElement.dir = "ltr"; // la mise en page ne bascule jamais
      (root || document).querySelectorAll("[data-i18n]").forEach((el) => { el.textContent = I18N.t(el.dataset.i18n); });
      (root || document).querySelectorAll("[data-i18n-ph]").forEach((el) => { el.placeholder = I18N.t(el.dataset.i18nPh); });
      (root || document).querySelectorAll("[data-i18n-title]").forEach((el) => { el.title = I18N.t(el.dataset.i18nTitle); });
    },
  };
  window.I18N = I18N;
})();

// ─────────────────────────────────────────────────────────────
//  CONFIGURATION DU TOURNOI
//  1. Crée un projet gratuit sur https://supabase.com
//  2. Colle ici l'URL du projet et la clé "anon public"
//     (Supabase > Project Settings > API)
//  Tant que ces deux champs sont vides, le site tourne en MODE DÉMO :
//  les données restent dans ton navigateur et le mot de passe admin est « admin ».
// ─────────────────────────────────────────────────────────────
window.TOURNOI_CONFIG = {
  SUPABASE_URL: "https://vctdcwtbftapqtgiuofq.supabase.co",
  SUPABASE_ANON_KEY: "sb_publishable_3I5_EASxBWlN6vrKv4HhYA_A1OJk5gM",

  // Titre et sous-titre dans chaque langue du site
  TITLE: {
    fr: "Layrical Tournament",
    en: "Layrical Tournament",
    ar: "Layrical Tournament",
  },
  SUBTITLE: {
    fr: "Crée ou rejoins une équipe de 2, puis vote pour tes 10 jeux préférés.",
    en: "Create or join a team of 2, then vote for your 10 favourite games.",
    ar: "أنشئ فريقًا من لاعبَين أو انضم إلى فريق، ثم صوّت لألعابك العشر المفضّلة.",
  },
};

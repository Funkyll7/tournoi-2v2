# 🎮 Tournoi 2v2 entre potes

Site statique hébergé sur **GitHub Pages**, avec **Supabase** (gratuit) pour la base de données et la connexion admin.

- `index.html` : page publique. Les joueurs donnent leur pseudo et celui de leur coéquipier, puis classent leurs 10 jeux PC préférés.
- `admin.html` : back-office protégé par login. On y trouve le classement des jeux, les duos, la liste des joueurs (avec export CSV) et la gestion des jeux.

> Tant que `config.js` n'est pas rempli, le site tourne en **mode démo** : les données restent dans le navigateur et le mot de passe admin est `admin`. Pratique pour tester en local.

---

## Mise en ligne (≈ 10 minutes)

### 1. Créer la base Supabase
1. Crée un compte sur [supabase.com](https://supabase.com), puis un nouveau projet (offre gratuite).
2. Va dans **SQL Editor → New query**, colle tout le contenu de `supabase.sql` et clique sur **Run**.

### 2. Créer ton compte admin
1. **Authentication → Users → Add user → Create new user** : saisis ton email et un mot de passe (coche *Auto Confirm User*).
2. Retourne dans **SQL Editor** et lance (avec ton email) :
   ```sql
   insert into public.admins (user_id)
   select id from auth.users where email = 'ton@email.com';
   ```
3. Conseillé : **Authentication → Sign In / Providers → Email**, désactive *Allow new users to sign up*. Même si tu ne le fais pas, seuls les comptes de la table `admins` ont accès au back-office.

### 3. Brancher le site
Dans **Project Settings → API**, copie la *Project URL* et la clé *anon public*, puis colle-les dans `config.js` :
```js
SUPABASE_URL: "https://xxxx.supabase.co",
SUPABASE_ANON_KEY: "eyJhbGciOi...",
```
La clé *anon* est faite pour être publique : la sécurité repose sur les règles RLS du fichier SQL. **Ne mets jamais la clé `service_role` dans le site.**

### 4. Publier sur GitHub Pages
1. Crée un dépôt GitHub (par exemple `tournoi-2v2`) et envoie-y tous les fichiers.
2. Dans **Settings → Pages**, choisis *Deploy from a branch*, puis la branche `main` et le dossier `/ (root)`.
3. Au bout d'environ une minute, le site est en ligne :
   - public : `https://<ton-pseudo>.github.io/tournoi-2v2/`
   - admin : `https://<ton-pseudo>.github.io/tournoi-2v2/admin.html`

---

## Comment ça marche
- **Connexion Discord** : chaque joueur se connecte avec Discord avant de voter. Un compte Discord = une inscription ; en revenant sur le site, il retrouve son vote et peut le modifier, mais jamais voter deux fois. Mise en place : lancer `supabase-discord.sql` dans le SQL Editor, puis activer le fournisseur Discord dans Supabase (Authentication → Sign In / Providers) et renseigner l'URL du site dans Authentication → URL Configuration.
- **Équipes** : chaque joueur crée une équipe, rejoint une équipe qui a une place libre, ou reste sans équipe. 2 joueurs maximum par équipe (bloqué côté base de données). Une équipe vide est supprimée automatiquement ; l'admin peut dissoudre une équipe. Mise en place : lancer `supabase-teams.sql` après `supabase-discord.sql`.
- **Cartes et fiches de jeux** : chaque jeu s'affiche avec son image et son logo. Le sticker « Fiche du jeu » ouvre sa fiche détaillée, d'où l'on peut aussi l'ajouter à son top 10. Les fiches sont dans `fiches.js` ; un jeu sans fiche garde une carte aux couleurs du site.
- **Règles de l'événement** : dans l'admin (Gérer les jeux → Règles), on écrit les règles de chaque jeu en FR / EN / AR. Elles s'affichent dans la fiche du jeu ; une ligne commençant par « - » devient une puce.
- **Déroulement du tournoi** : onglet « Le tournoi » (2 poules de 6, playoffs, repêchage, matchs en BO5 avec bans et picks). À l'inscription, chaque joueur vote pour le format : équipes au choix ou équipes aléatoires ; le décompte est visible sur le site et dans l'admin.
- **Classement des jeux (admin)** : par nombre de votes uniquement ; l'ordre de chaque joueur reste enregistré.
- **Langues** : le site public existe en français, anglais et arabe (de droite à gauche), avec un sélecteur en haut de page. On peut aussi forcer une langue avec `?lang=en` ou `?lang=ar` dans l'adresse. Les textes sont dans `i18n.js`, le titre et le sous-titre dans `config.js`. La page admin reste en français.
- **Vote** : le 1er choix rapporte 10 points, le 10e en rapporte 1. Le classement de l'admin additionne les points de tous les joueurs.
- **Jeux** : 35 jeux PC classés par genre (FPS, Stratégie, Combat…). Dans l'admin, tu peux en ajouter, les renommer, changer leur genre ou leur ordre, ou les désactiver (un jeu désactivé est masqué sur le site mais garde ses votes).
- **Données privées** : le nom Discord de chaque joueur n'est visible que par l'admin. Le public ne voit que les pseudos et les noms d'équipe.

## Fichiers
| Fichier | Rôle |
|---|---|
| `index.html` | Inscription + liste publique des duos |
| `admin.html` | Back-office (login Supabase) |
| `config.js` | Tes clés Supabase + titre du tournoi |
| `db.js` | Accès aux données (Supabase ou mode démo) |
| `style.css` | Thème « Wada 217 » pour DaisyUI |
| `fiches.js` | Fiches des jeux (images Steam, description, mode, durée, prix, studio) en FR / EN / AR |
| `i18n.js` | Traductions FR / EN / AR du site public |
| `supabase-format.sql` | Mise à jour : vote du format du tournoi |
| `supabase-regles-v2.sql` | Règles retravaillées des 26 jeux (FR / EN / AR) |
| `supabase-regles-jeux.sql` | Règles par défaut des jeux (FR / EN / AR) |
| `supabase-regles.sql` | Mise à jour : règles de l'événement par jeu |
| `supabase-teams.sql` | Mise à jour : équipes de 2 joueurs maximum |
| `supabase-discord.sql` | Mise à jour : connexion Discord, 1 compte = 1 vote |
| `supabase.sql` | Tables, sécurité, fonction d'inscription, 35 jeux PC de départ |

## Design
- **UI** : [DaisyUI 5](https://daisyui.com) sur [Tailwind CSS 4](https://tailwindcss.com), [Lucide](https://lucide.dev) pour les icônes, Google Fonts (Shippori Mincho + Inter). Tout est chargé depuis des CDN gratuits, sans build.
- **Couleurs** : combinaison n°217 du *Dictionary of Color Combinations* de Sanzo Wada (1933) :
  - 海老茶色 Pale Burnt Lake `#862D25` → couleur principale
  - 款冬色 Ochraceous Salmon `#DDA479` → accent
  - 常磐色 Diamine Green `#116742` → couleur secondaire
- Pour changer de palette, modifie les variables `--color-*` en haut de `style.css`.

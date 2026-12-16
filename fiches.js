// Fiches des jeux : visuels + infos, en français / anglais / arabe.
// Un jeu est reconnu par le début de son nom (sans accents ni majuscules).
// Pour un jeu sans fiche, le site affiche une carte graphique avec son nom.
// Jeux hors Steam : logos Wikimedia Commons / Wikipédia ; fonds Riot (LoL), valorant-api, fortnite-api, osu! et Wikimedia Commons.
(function () {
  const S = (id) => "https://cdn.cloudflare.steamstatic.com/steam/apps/" + id + "/";
  const steam = (id) => ({ img: S(id) + "library_hero.jpg", logo: S(id) + "logo.png", url: "https://store.steampowered.com/app/" + id + "/" });
  const FREE = { fr: "Gratuit", en: "Free", ar: "مجاني" };
  const PAID = { fr: "Payant", en: "Paid", ar: "مدفوع" };

  const FICHES = [
    { match: ["rocket league"], title: "Rocket League", ...steam(252950), url: "https://www.rocketleague.com", studio: "Psyonix", price: FREE,
      mode: { fr: "Doubles (2v2)", en: "Doubles (2v2)", ar: "ثنائي (2 ضد 2)" },
      dur: { fr: "5 min", en: "5 min", ar: "5 دقائق" },
      desc: { fr: "Du foot avec des voitures propulsées par fusée : on saute, on vole et on percute le ballon pour marquer. La coordination entre coéquipiers fait toute la différence.",
              en: "Football with rocket-powered cars: jump, fly and smash the ball into the goal. Teamwork makes all the difference.",
              ar: "كرة قدم بسيارات تعمل بالصواريخ: اقفز وطِر واضرب الكرة لتسجّل هدفًا. التنسيق بين الزميلين هو مفتاح الفوز." } },

    { match: ["counter-strike", "counter strike", "cs2"], title: "Counter-Strike 2", ...steam(730), studio: "Valve", price: FREE,
      mode: { fr: "Wingman (2v2)", en: "Wingman (2v2)", ar: "Wingman (2 ضد 2)" },
      dur: { fr: "≈ 20 min", en: "≈ 20 min", ar: "≈ 20 دقيقة" },
      desc: { fr: "Le FPS tactique de référence en version Wingman : une seule zone de pose de bombe, des cartes réduites et des manches très tendues.",
              en: "The benchmark tactical FPS in Wingman mode: one bomb site, smaller maps and very tense rounds.",
              ar: "لعبة التصويب التكتيكية الأشهر بنمط Wingman: موقع واحد لزرع القنبلة، خرائط أصغر وجولات مشحونة." } },

    { match: ["valorant"], title: "Valorant", img: "https://media.valorant-api.com/maps/7eaecc1b-4337-bbf6-6ab9-04b8f06b3319/splash.png", logo: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b5/Valorant_pink_version_logo.svg/960px-Valorant_pink_version_logo.svg.png", url: "https://playvalorant.com", studio: "Riot Games", price: FREE,
      mode: { fr: "Partie perso 2v2", en: "Custom 2v2", ar: "مباراة خاصة 2 ضد 2" },
      dur: { fr: "≈ 25 min", en: "≈ 25 min", ar: "≈ 25 دقيقة" },
      desc: { fr: "Un FPS tactique où chaque agent a ses compétences. En 2v2, chaque duel compte et les combos de pouvoirs font la différence.",
              en: "A tactical FPS where every agent has unique abilities. In 2v2, every duel counts and ability combos make the difference.",
              ar: "لعبة تصويب تكتيكية لكل عميل فيها قدراته الخاصة. في 2 ضد 2 كل مواجهة مهمة والجمع بين القدرات يصنع الفارق." } },

    { match: ["overwatch"], title: "Overwatch 2", ...steam(2357570), studio: "Blizzard", price: FREE,
      mode: { fr: "Partie perso 2v2", en: "Custom 2v2", ar: "مباراة خاصة 2 ضد 2" },
      dur: { fr: "≈ 10 min", en: "≈ 10 min", ar: "≈ 10 دقائق" },
      desc: { fr: "Un FPS en équipe avec des héros aux styles très différents. En 2v2, il faut choisir un duo de héros qui se complète.",
              en: "A team shooter with heroes of very different styles. In 2v2, you need a hero pair that complements each other.",
              ar: "لعبة تصويب جماعية بأبطال مختلفين تمامًا. في 2 ضد 2 عليك اختيار ثنائي أبطال يكمّل بعضه." } },

    { match: ["fall guys"], title: "Fall Guys", ...steam(1097150), studio: "Mediatonic", price: FREE,
      mode: { fr: "Duos", en: "Duos", ar: "ثنائي" },
      dur: { fr: "≈ 15 min", en: "≈ 15 min", ar: "≈ 15 دقيقة" },
      desc: { fr: "Des petits haricots qui s'affrontent sur des parcours d'obstacles déjantés. On cumule les points à deux pour survivre jusqu'à la finale.",
              en: "Wobbly beans racing through wacky obstacle courses. Score points as a pair to survive to the final round.",
              ar: "شخصيات صغيرة تتسابق في مسارات عقبات مجنونة. اجمعا النقاط معًا للبقاء حتى الجولة النهائية." } },

    { match: ["league of legends", "lol"], title: "League of Legends", img: "https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Jinx_0.jpg", logo: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d8/League_of_Legends_2019_vector.svg/960px-League_of_Legends_2019_vector.svg.png", url: "https://www.leagueoflegends.com", studio: "Riot Games", price: FREE,
      mode: { fr: "Arena (2v2)", en: "Arena (2v2)", ar: "Arena (2 ضد 2)" },
      dur: { fr: "≈ 20 min", en: "≈ 20 min", ar: "≈ 20 دقيقة" },
      desc: { fr: "Le mode Arena de LoL : des combats rapides en duo, avec des améliorations à choisir entre chaque manche.",
              en: "LoL's Arena mode: fast duo fights with augments to pick between rounds.",
              ar: "نمط Arena في LoL: معارك سريعة بين ثنائيات مع تحسينات تختارها بين الجولات." } },

    { match: ["microworks"], title: "MicroWorks", ...steam(1233410), price: FREE,
      mode: { fr: "Cumul de points", en: "Points total", ar: "مجموع النقاط" },
      dur: { fr: "≈ 15 min", en: "≈ 15 min", ar: "≈ 15 دقيقة" },
      desc: { fr: "Une avalanche de micro-jeux ultra-courts, de plus en plus rapides, entrecoupés de boss. Les points des deux coéquipiers s'additionnent.",
              en: "A frenzy of ultra-short microgames that keep speeding up, with boss levels in between. Both teammates' points are added up.",
              ar: "سيل من الألعاب المصغّرة القصيرة جدًا تزداد سرعة، تتخللها مراحل زعماء. تُجمع نقاط الزميلين معًا." } },

    { match: ["brawlhalla"], title: "Brawlhalla", ...steam(291550), studio: "Blue Mammoth Games", price: FREE,
      mode: { fr: "2v2", en: "2v2", ar: "2 ضد 2" },
      dur: { fr: "≈ 5 min", en: "≈ 5 min", ar: "≈ 5 دقائق" },
      desc: { fr: "Un jeu de combat en plateformes façon Smash : on éjecte les adversaires de l'arène. En 2v2, on combine les attaques avec son coéquipier.",
              en: "A Smash-style platform fighter: knock opponents off the stage. In 2v2, combine attacks with your teammate.",
              ar: "لعبة قتال على منصات على طريقة Smash: أخرج خصومك من الحلبة. في 2 ضد 2 نسّق هجماتك مع زميلك." } },

    { match: ["gang beasts"], title: "Gang Beasts", ...steam(285900), studio: "Boneloaf", price: PAID,
      mode: { fr: "Équipes de 2", en: "Teams of 2", ar: "فرق من لاعبَين" },
      dur: { fr: "≈ 5 min", en: "≈ 5 min", ar: "≈ 5 دقائق" },
      desc: { fr: "Des personnages en gélatine qui se bagarrent et se jettent hors de décors dangereux. Chaotique et hilarant.",
              en: "Jelly-like characters brawling and throwing each other off dangerous stages. Chaotic and hilarious.",
              ar: "شخصيات هلامية تتعارك وترمي بعضها خارج ساحات خطيرة. فوضى مضحكة." } },

    { match: ["pummel party"], title: "Pummel Party", ...steam(880940), studio: "Rebuilt Games", price: PAID,
      mode: { fr: "Équipes de 2", en: "Teams of 2", ar: "فرق من لاعبَين" },
      dur: { fr: "30 à 60 min", en: "30 to 60 min", ar: "من 30 إلى 60 دقيقة" },
      desc: { fr: "Un jeu de plateau façon Mario Party, plein de mini-jeux et de coups bas. Parfait pour ruiner des amitiés.",
              en: "A Mario Party-style board game packed with minigames and dirty tricks. Perfect for ruining friendships.",
              ar: "لعبة لوحية على طريقة Mario Party مليئة بالألعاب المصغّرة والمقالب. مثالية لاختبار الصداقات." } },

    { match: ["minecraft jump", "minecraft parkour"], title: "Minecraft – Jump", img: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/53/Minecraft_Beta_1.8.1_Gameplay_Screenshot.png/1280px-Minecraft_Beta_1.8.1_Gameplay_Screenshot.png", logo: "https://upload.wikimedia.org/wikipedia/commons/1/14/Minecraft_Logo.png", url: "https://www.minecraft.net", studio: "Mojang", price: PAID,
      mode: { fr: "Jump 2v2 · score cumulé", en: "2v2 jump · combined score", ar: "قفز 2 ضد 2 · نقاط مجمّعة" },
      dur: { fr: "≈ 15 min", en: "≈ 15 min", ar: "≈ 15 دقيقة" },
      desc: { fr: "Un parcours de jump dans Minecraft : on saute de bloc en bloc sans tomber pour aller le plus loin possible. Les scores des deux coéquipiers s'additionnent.",
              en: "A Minecraft jump course: leap from block to block without falling to get as far as possible. Both teammates' scores are added up.",
              ar: "مسار قفز في Minecraft: اقفز من مكعّب إلى آخر دون أن تسقط لتصل إلى أبعد نقطة ممكنة. تُجمع نتائج الزميلين." } },

    { match: ["minecraft"], title: "Minecraft", img: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/53/Minecraft_Beta_1.8.1_Gameplay_Screenshot.png/1280px-Minecraft_Beta_1.8.1_Gameplay_Screenshot.png", logo: "https://upload.wikimedia.org/wikipedia/commons/1/14/Minecraft_Logo.png", url: "https://www.minecraft.net", studio: "Mojang", price: PAID,
      mode: { fr: "2v2", en: "2v2", ar: "2 ضد 2" },
      dur: { fr: "Variable", en: "Varies", ar: "متغيّرة" },
      desc: { fr: "Le célèbre jeu de construction et de survie, ici en affrontement 2v2. Le mode exact sera précisé par l'organisateur.",
              en: "The famous building and survival game, played here as a 2v2 showdown. The exact mode will be set by the organizer.",
              ar: "لعبة البناء والبقاء الشهيرة في مواجهة 2 ضد 2. سيحدّد المنظّم النمط بالضبط." } },

    { match: ["trackmania"], title: "Trackmania", ...steam(2225070), studio: "Nadeo · Ubisoft", price: FREE,
      mode: { fr: "Course en équipes", en: "Team racing", ar: "سباق فرق" },
      dur: { fr: "≈ 15 min", en: "≈ 15 min", ar: "≈ 15 دقيقة" },
      desc: { fr: "La course arcade au chrono : des circuits fous, des loopings et chaque centième qui compte. Les temps des deux coéquipiers comptent.",
              en: "Arcade racing against the clock: crazy tracks, loops and every hundredth counts. Both teammates' times count.",
              ar: "سباق أركيد ضد الوقت: مسارات مجنونة وحلقات، وكل جزء من الثانية مهم. يُحتسب وقت الزميلين." } },

    { match: ["geoguessr"], title: "GeoGuessr", img: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3478870/e0c0522dd127b964e0917c613c51a9c9f2da21fb/header.jpg",
      url: "https://store.steampowered.com/app/3478870/", studio: "GeoGuessr", price: FREE,
      mode: { fr: "Team Duels", en: "Team Duels", ar: "Team Duels" },
      dur: { fr: "≈ 10 min", en: "≈ 10 min", ar: "≈ 10 دقائق" },
      desc: { fr: "On est lâché quelque part dans le monde et il faut deviner où. En duo, on combine ses indices pour viser au plus près.",
              en: "You're dropped somewhere in the world and must guess where. As a pair, combine your clues to get as close as possible.",
              ar: "تجد نفسك في مكان ما من العالم وعليك تخمين موقعه. مع زميلك، اجمعا الأدلة لتقتربا قدر الإمكان." } },

    { match: ["echecs", "chess"], title: { fr: "Échecs", en: "Chess", ar: "الشطرنج" }, img: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/ff/Plastic_chess_pieces.jpg/1280px-Plastic_chess_pieces.jpg", logo: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e6/Orange_Knight_Xogos_da_Meiga_chess_icons_family.svg/960px-Orange_Knight_Xogos_da_Meiga_chess_icons_family.svg.png", url: "https://www.chess.com", price: FREE,
      mode: { fr: "Relais en équipe", en: "Team relay", ar: "تتابع جماعي" },
      dur: { fr: "≈ 10 min", en: "≈ 10 min", ar: "≈ 10 دقائق" },
      desc: { fr: "Des parties d'échecs rapides en relais : les deux coéquipiers jouent à tour de rôle pour leur équipe.",
              en: "Fast chess games played as a relay: both teammates take turns playing for their team.",
              ar: "مباريات شطرنج سريعة بنظام التتابع: يلعب الزميلان بالتناوب لصالح فريقهما." } },

    { match: ["osu"], title: "osu!", img: "https://assets.ppy.sh/beatmaps/41823/covers/cover@2x.jpg", logo: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1e/Osu%21_Logo_2016.svg/960px-Osu%21_Logo_2016.svg.png", url: "https://osu.ppy.sh", studio: "ppy", price: FREE,
      mode: { fr: "Team VS", en: "Team VS", ar: "Team VS" },
      dur: { fr: "≈ 5 min par map", en: "≈ 5 min per map", ar: "≈ 5 دقائق لكل خريطة" },
      desc: { fr: "Le jeu de rythme où l'on clique sur des cercles au tempo de la musique. En Team VS, les scores des coéquipiers s'additionnent.",
              en: "The rhythm game where you click circles to the beat. In Team VS, teammates' scores are added up.",
              ar: "لعبة الإيقاع التي تنقر فيها على الدوائر مع الموسيقى. في Team VS تُجمع نتائج الزميلين." } },

    { match: ["slapshot"], title: "Slapshot: Rebound", ...steam(1173370), studio: "Oddshot Games", price: FREE,
      mode: { fr: "2v2", en: "2v2", ar: "2 ضد 2" },
      dur: { fr: "≈ 5 min", en: "≈ 5 min", ar: "≈ 5 دقائق" },
      desc: { fr: "Du hockey sur glace arcade basé sur la physique : pas de bouton de tir, tout se joue au contrôle du palet et aux passes.",
              en: "Physics-based arcade ice hockey: no shoot button, it's all about puck control and passing.",
              ar: "هوكي جليد أركيد قائم على الفيزياء: لا يوجد زر للتسديد، كل شيء يعتمد على التحكم بالقرص والتمرير." } },

    { match: ["hollow knight"], title: "Hollow Knight", ...steam(367520), studio: "Team Cherry", price: PAID,
      mode: { fr: "Speedrun chronométré", en: "Timed speedrun", ar: "سباق سرعة موقوت" },
      dur: { fr: "Variable", en: "Varies", ar: "متغيّرة" },
      desc: { fr: "Une aventure action-plateforme dans un royaume d'insectes souterrain. Le duo le plus rapide sur le parcours choisi l'emporte.",
              en: "An action-platformer adventure in an underground insect kingdom. The fastest pair on the chosen route wins.",
              ar: "مغامرة حركة ومنصات في مملكة حشرات تحت الأرض. يفوز الثنائي الأسرع في المسار المحدّد." } },

    { match: ["celeste"], title: "Celeste", ...steam(504230), studio: "Maddy Makes Games", price: PAID,
      mode: { fr: "Speedrun chronométré", en: "Timed speedrun", ar: "سباق سرعة موقوت" },
      dur: { fr: "Quelques minutes par chapitre", en: "A few minutes per chapter", ar: "بضع دقائق لكل فصل" },
      desc: { fr: "Un jeu de plateforme exigeant et précis : on escalade une montagne en enchaînant sauts et dashs. Le meilleur temps cumulé gagne.",
              en: "A tough, precise platformer: climb a mountain by chaining jumps and dashes. The best combined time wins.",
              ar: "لعبة منصات صعبة ودقيقة: تسلّق جبلًا بسلسلة من القفزات والاندفاعات. يفوز أفضل وقت مجمّع." } },

    { match: ["fortnite"], title: "Fortnite", img: "https://fortnite-api.com/images/map.png", logo: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a0/Fortnite_logo_2.svg/960px-Fortnite_logo_2.svg.png", whiten: true, url: "https://www.fortnite.com", studio: "Epic Games", price: FREE,
      mode: { fr: "Build battle 2v2", en: "2v2 build battle", ar: "معركة بناء 2 ضد 2" },
      dur: { fr: "≈ 10 min", en: "≈ 10 min", ar: "≈ 10 دقائق" },
      desc: { fr: "Des combats en 2v2 où l'on construit murs et rampes en un éclair pour prendre l'avantage sur ses adversaires.",
              en: "2v2 fights where you build walls and ramps in a flash to get the upper hand.",
              ar: "معارك 2 ضد 2 تبني فيها الجدران والمنحدرات بسرعة البرق للتفوّق على خصومك." } },

    { match: ["clash royale"], title: "Clash Royale", img: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2f/Clash_Royale_League_2024_World_Finals_stage.jpg/1280px-Clash_Royale_League_2024_World_Finals_stage.jpg", logo: "https://upload.wikimedia.org/wikipedia/en/b/b8/Clash_Royale_game_logo.png", url: "https://clashroyale.com", studio: "Supercell", price: FREE,
      mode: { fr: "2v2", en: "2v2", ar: "2 ضد 2" },
      dur: { fr: "≈ 4 min", en: "≈ 4 min", ar: "≈ 4 دقائق" },
      desc: { fr: "Un jeu de cartes et de stratégie en temps réel : on déploie ses troupes pour détruire les tours adverses. En 2v2, on partage l'arène avec son coéquipier.",
              en: "A real-time card strategy game: deploy troops to destroy enemy towers. In 2v2, you share the arena with your teammate.",
              ar: "لعبة بطاقات واستراتيجية في الوقت الحقيقي: انشر قواتك لتدمير أبراج الخصم. في 2 ضد 2 تتقاسم الساحة مع زميلك." } },

    { match: ["brawl stars"], title: "Brawl Stars", url: "https://supercell.com/en/games/brawlstars/", studio: "Supercell", price: FREE,
      mode: { fr: "Duo", en: "Duo", ar: "ثنائي" },
      dur: { fr: "≈ 3 min", en: "≈ 3 min", ar: "≈ 3 دقائق" },
      desc: { fr: "Des combats rapides et colorés avec des « brawlers » aux pouvoirs uniques. En duo, on survit et on élimine les autres équipes ensemble. Jeu mobile, jouable sur PC via Google Play Jeux.",
              en: "Fast, colourful battles with brawlers who each have unique powers. In Duo, you survive and take out the other teams together. A mobile game, playable on PC via Google Play Games.",
              ar: "معارك سريعة وملوّنة بشخصيات لكل منها قدرات فريدة. في نمط الثنائي تنجوان معًا وتقضيان على الفرق الأخرى. لعبة للهاتف يمكن لعبها على الحاسوب عبر Google Play Games." } },

    { match: ["fifa", "ea sports fc", "fc "], title: "EA Sports FC",
      img: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/4080220/ff6a3779f1ca83aae8ad3878454f6c11008ea24d/header.jpg",
      url: "https://store.steampowered.com/app/4080220/", studio: "EA Sports", price: PAID,
      mode: { fr: "Match 2v2", en: "2v2 match", ar: "مباراة 2 ضد 2" },
      dur: { fr: "≈ 15 min", en: "≈ 15 min", ar: "≈ 15 دقيقة" },
      desc: { fr: "La simulation de foot (anciennement FIFA). En 2v2, chaque coéquipier contrôle un joueur de la même équipe.",
              en: "The football simulation (formerly FIFA). In 2v2, each teammate controls a player on the same side.",
              ar: "محاكاة كرة القدم (FIFA سابقًا). في 2 ضد 2 يتحكم كل زميل بلاعب من الفريق نفسه." } },

    { match: ["golf with your friends", "golf"], title: "Golf With Your Friends", ...steam(431240), studio: "Blacklight Interactive", price: PAID,
      mode: { fr: "Cumul de points", en: "Points total", ar: "مجموع النقاط" },
      dur: { fr: "≈ 20 min", en: "≈ 20 min", ar: "≈ 20 دقيقة" },
      desc: { fr: "Du mini-golf déjanté entre amis, avec des parcours pleins de pièges. Les coups des deux coéquipiers s'additionnent : moins, c'est mieux.",
              en: "Wacky mini golf with friends on trap-filled courses. Both teammates' strokes are added up: fewer is better.",
              ar: "غولف مصغّر مجنون مع الأصدقاء في مسارات مليئة بالفخاخ. تُجمع ضربات الزميلين: الأقل هو الأفضل." } },

    { match: ["rematch"], title: "REMATCH", ...steam(2138720), studio: "Sloclap", price: PAID,
      mode: { fr: "2v2", en: "2v2", ar: "2 ضد 2" },
      dur: { fr: "≈ 10 min", en: "≈ 10 min", ar: "≈ 10 دقائق" },
      desc: { fr: "Du foot arcade à la troisième personne où chaque joueur contrôle un seul footballeur. Passes, dribbles et frappes, sans arbitre ni hors-jeu.",
              en: "Third-person arcade football where each player controls one footballer. Passing, dribbling and shooting, with no referee or offside.",
              ar: "كرة قدم أركيد من منظور الشخص الثالث، يتحكم كل لاعب بلاعب واحد. تمرير ومراوغة وتسديد، بلا حكم ولا تسلل." } },

    { match: ["rainbow six", "rainbow 6", "r6"], title: "Rainbow Six Siege", ...steam(359550), studio: "Ubisoft", price: { fr: "Gratuit (accès de base)", en: "Free (base access)", ar: "مجاني (وصول أساسي)" },
      mode: { fr: "Partie perso 2v2", en: "Custom 2v2", ar: "مباراة خاصة 2 ضد 2" },
      dur: { fr: "≈ 25 min", en: "≈ 25 min", ar: "≈ 25 دقيقة" },
      desc: { fr: "Un FPS tactique où l'on attaque ou défend des bâtiments destructibles. En 2v2, gadgets et murs à percer prennent encore plus d'importance.",
              en: "A tactical FPS where you attack or defend destructible buildings. In 2v2, gadgets and breachable walls matter even more.",
              ar: "لعبة تصويب تكتيكية تهاجم فيها مباني قابلة للتدمير أو تدافع عنها. في 2 ضد 2 تزداد أهمية الأدوات والجدران القابلة للاختراق." } },

    { match: ["overcooked"], title: "Overcooked! 2", ...steam(728880), studio: "Ghost Town Games · Team17", price: PAID,
      mode: { fr: "Versus 2v2", en: "2v2 versus", ar: "مواجهة 2 ضد 2" },
      dur: { fr: "≈ 5 min par niveau", en: "≈ 5 min per level", ar: "≈ 5 دقائق لكل مستوى" },
      desc: { fr: "La cuisine en équipe la plus chaotique du jeu vidéo : couper, cuire, servir… et se crier dessus. Le duo qui sert le plus de plats gagne.",
              en: "The most chaotic team cooking in gaming: chop, cook, serve… and shout at each other. The pair serving the most dishes wins.",
              ar: "أكثر مطبخ جماعي فوضوية في الألعاب: قطّع واطبخ وقدّم… وتصايح مع زميلك. يفوز الثنائي الذي يقدّم أكثر الأطباق." } },
  ];

  const clean = (s) => (s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase()
    .replace(/[^a-z0-9]+/g, " ").trim();
  window.FICHES = {
    find(name) {
      const n = clean(name);
      return FICHES.find((f) => f.match.some((m) => n.startsWith(clean(m)))) || null;
    },
  };
})();

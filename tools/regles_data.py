# Règles par défaut des jeux (FR / EN / AR) -> génère supabase-regles-jeux.sql
# Chaque entrée : (condition SQL sur lower(name), {fr, en, ar})
R = []
def add(cond, fr, en, ar):
    R.append((cond, {"fr": fr.strip(), "en": en.strip(), "ar": ar.strip()}))

add("lower(name) like 'rocket league%'",
"""- Format : 2 manches gagnantes, en partie privée 2v2.
- Manche de 5 minutes ; en cas d'égalité, prolongation en but en or.
- 1re manche sur DFH Stadium, puis l'équipe perdante choisit l'arène suivante.
- Mutateurs désactivés.""",
"""- Format: best of 3, private 2v2 match.
- 5-minute games; if tied, golden-goal overtime.
- Game 1 on DFH Stadium, then the losing team picks the next arena.
- Mutators off.""",
"""- النظام: الفوز بمباراتين من ثلاث، في مباراة خاصة 2 ضد 2.
- مدة المباراة 5 دقائق؛ عند التعادل وقت إضافي بالهدف الذهبي.
- المباراة الأولى على ملعب DFH Stadium، ثم يختار الفريق الخاسر الملعب التالي.
- بدون تعديلات (Mutators).""")

add("lower(name) like 'counter%strike%'",
"""- Format : 1 carte en mode Wingman, première équipe à 9 manches.
- Carte tirée au sort parmi les cartes Wingman officielles.
- Côtés au pile ou face ; changement de côté à la mi-temps.
- En cas d'égalité 8-8 : une manche décisive.""",
"""- Format: one Wingman map, first team to 9 rounds.
- Map drawn at random from the official Wingman pool.
- Sides decided by coin toss; teams swap at half-time.
- If tied 8-8: one deciding round.""",
"""- النظام: خريطة واحدة بنمط Wingman، أول فريق يصل إلى 9 جولات.
- تُختار الخريطة عشوائيًا من خرائط Wingman الرسمية.
- يُحدَّد الجانب بالقرعة، ويتبادل الفريقان الجانبين في منتصف المباراة.
- عند التعادل 8-8: جولة فاصلة واحدة.""")

add("lower(name) like 'valorant%'",
"""- Partie personnalisée 2v2, mode Standard, tirs alliés désactivés.
- Première équipe à 7 manches, changement de côté après 6 manches.
- Carte tirée au sort ; un même agent ne peut pas être pris deux fois dans une équipe.
- Économie normale du jeu.""",
"""- Custom 2v2 game, Standard mode, friendly fire off.
- First team to 7 rounds; sides swap after 6 rounds.
- Random map; the same agent can't be picked twice on one team.
- Normal in-game economy.""",
"""- مباراة خاصة 2 ضد 2، النمط العادي، بدون نيران صديقة.
- أول فريق يصل إلى 7 جولات، وتبديل الجانبين بعد 6 جولات.
- خريطة عشوائية؛ لا يمكن اختيار العميل نفسه مرتين في الفريق.
- اقتصاد اللعبة العادي.""")

add("lower(name) like 'overwatch%'",
"""- Partie personnalisée 2v2 en mode Élimination.
- Première équipe à 3 manches gagnées.
- Pas deux fois le même héros dans une équipe ; changement de héros autorisé entre les manches.
- Carte tirée au sort.""",
"""- Custom 2v2 game in Elimination mode.
- First team to win 3 rounds.
- No duplicate heroes within a team; hero swaps allowed between rounds.
- Random map.""",
"""- مباراة خاصة 2 ضد 2 بنمط الإقصاء (Elimination).
- أول فريق يفوز بـ 3 جولات.
- لا يتكرر البطل نفسه داخل الفريق؛ يُسمح بتغيير البطل بين الجولات.
- خريطة عشوائية.""")

add("lower(name) like 'fall guys%'",
"""- Chaque duo joue 2 shows en mode Duos.
- 1 point par manche franchie, 5 points bonus pour une couronne.
- Score de l'équipe = total des 2 shows.
- Égalité : un show supplémentaire.""",
"""- Each pair plays 2 shows in Duos mode.
- 1 point per round cleared, 5 bonus points for a crown.
- Team score = total over the 2 shows.
- Tie: one extra show.""",
"""- يلعب كل ثنائي عرضين (Shows) بنمط الثنائي.
- نقطة لكل جولة يتم اجتيازها، و5 نقاط إضافية عند الفوز بالتاج.
- نتيجة الفريق = مجموع العرضين.
- عند التعادل: عرض إضافي.""")

add("lower(name) like 'league of legends%'",
"""- 2 parties en mode Arena (le duo joue ensemble).
- Points selon le classement final : 1er = 8 pts, 2e = 7 pts… 8e = 1 pt.
- Score de l'équipe = total des 2 parties.
- Égalité : meilleur classement sur une seule partie.""",
"""- 2 games of Arena (the pair queues together).
- Points by final placement: 1st = 8 pts, 2nd = 7 pts… 8th = 1 pt.
- Team score = total over the 2 games.
- Tie: best single-game placement.""",
"""- مباراتان بنمط Arena (يلعب الثنائي معًا).
- النقاط حسب الترتيب النهائي: الأول = 8 نقاط، الثاني = 7… الثامن = نقطة واحدة.
- نتيجة الفريق = مجموع المباراتين.
- عند التعادل: أفضل ترتيب في مباراة واحدة.""")

add("lower(name) like 'microworks%'",
"""- Chaque joueur fait 3 parties ; on garde son meilleur score.
- Score de l'équipe = meilleur score du joueur 1 + meilleur score du joueur 2.
- Partie lancée depuis le mode classique, sans modificateurs.
- Égalité : une partie supplémentaire par joueur.""",
"""- Each player plays 3 runs; their best score counts.
- Team score = player 1's best + player 2's best.
- Runs started from the classic mode, no modifiers.
- Tie: one extra run per player.""",
"""- يلعب كل لاعب 3 جولات، وتُحتسب أفضل نتيجة له.
- نتيجة الفريق = أفضل نتيجة للاعب الأول + أفضل نتيجة للاعب الثاني.
- اللعب من النمط الكلاسيكي بدون تعديلات.
- عند التعادل: جولة إضافية لكل لاعب.""")

add("lower(name) like 'brawlhalla%'",
"""- Partie privée 2v2, mode Stock : 3 vies par joueur, 8 minutes.
- Objets désactivés.
- Format : 2 manches gagnantes ; l'équipe perdante choisit l'arène suivante.
- Tirs alliés activés (réglage officiel 2v2).""",
"""- Private 2v2 match, Stock mode: 3 lives per player, 8 minutes.
- Items off.
- Format: best of 3; the losing team picks the next stage.
- Friendly fire on (official 2v2 setting).""",
"""- مباراة خاصة 2 ضد 2، نمط Stock: ثلاث أرواح لكل لاعب، 8 دقائق.
- بدون أغراض.
- النظام: الفوز بمباراتين من ثلاث؛ يختار الفريق الخاسر الساحة التالية.
- النيران الصديقة مفعّلة (الإعداد الرسمي لـ 2 ضد 2).""")

add("lower(name) like 'gang beasts%'",
"""- Mode Melee en équipes, carte aléatoire.
- Une manche est gagnée quand un membre de l'équipe est le dernier debout.
- Première équipe à 5 manches.""",
"""- Team Melee mode, random stage.
- A round is won when one teammate is the last one standing.
- First team to 5 rounds.""",
"""- نمط Melee للفرق، ساحة عشوائية.
- تُربح الجولة عندما يكون أحد أعضاء الفريق آخر من يبقى واقفًا.
- أول فريق يصل إلى 5 جولات.""")

add("lower(name) like 'pummel party%'",
"""- Une partie en équipes de 2 sur un plateau choisi par l'organisateur.
- 15 tours, réglages par défaut.
- L'équipe la mieux classée à la fin de la partie l'emporte.""",
"""- One game in teams of 2 on a board chosen by the organizer.
- 15 turns, default settings.
- The best-ranked team at the end of the game wins.""",
"""- مباراة واحدة بفرق من لاعبَين على لوحة يختارها المنظّم.
- 15 دورًا، بالإعدادات الافتراضية.
- يفوز الفريق صاحب أفضل ترتيب في نهاية المباراة.""")

add("lower(name) like 'minecraft%' and lower(name) not like '%jump%' and lower(name) not like '%parkour%'",
"""- Combat 2v2 sur un serveur et une carte choisis par l'organisateur.
- Même équipement de départ pour tous les joueurs.
- Format : 2 manches gagnantes ; une manche est gagnée quand l'équipe adverse est éliminée.""",
"""- 2v2 fight on a server and map chosen by the organizer.
- Same starting gear for every player.
- Format: best of 3; a round is won when the other team is eliminated.""",
"""- قتال 2 ضد 2 على خادم وخريطة يختارهما المنظّم.
- المعدات الأولية نفسها لجميع اللاعبين.
- النظام: الفوز بجولتين من ثلاث؛ تُربح الجولة عند إقصاء الفريق الخصم.""")

add("lower(name) like 'minecraft%' and (lower(name) like '%jump%' or lower(name) like '%parkour%')",
"""- Tous les joueurs font le même parcours de jump, choisi par l'organisateur.
- Chaque joueur a 10 minutes ; score = numéro du dernier checkpoint atteint.
- Score de l'équipe = checkpoints du joueur 1 + checkpoints du joueur 2.
- Égalité : l'équipe avec le temps total le plus court l'emporte.""",
"""- Every player runs the same jump course, chosen by the organizer.
- Each player gets 10 minutes; score = last checkpoint reached.
- Team score = player 1's checkpoints + player 2's checkpoints.
- Tie: the team with the shortest combined time wins.""",
"""- يلعب جميع اللاعبين مسار القفز نفسه الذي يختاره المنظّم.
- لكل لاعب 10 دقائق؛ النتيجة = رقم آخر نقطة تفتيش وصل إليها.
- نتيجة الفريق = نقاط تفتيش اللاعب الأول + نقاط تفتيش اللاعب الثاني.
- عند التعادل: يفوز الفريق صاحب أقصر وقت إجمالي.""")

add("lower(name) like 'trackmania%'",
"""- 3 circuits de la campagne officielle de la saison.
- Chaque joueur a 5 minutes par circuit pour réaliser son meilleur temps.
- Score de l'équipe = somme des meilleurs temps des deux joueurs sur les 3 circuits.
- Le plus petit total l'emporte.""",
"""- 3 tracks from the current official campaign.
- Each player gets 5 minutes per track to set their best time.
- Team score = sum of both players' best times over the 3 tracks.
- Lowest total wins.""",
"""- 3 مسارات من الحملة الرسمية للموسم الحالي.
- لكل لاعب 5 دقائق في كل مسار لتسجيل أفضل وقت.
- نتيجة الفريق = مجموع أفضل أوقات اللاعبَين في المسارات الثلاثة.
- يفوز صاحب أقل مجموع.""")

add("lower(name) like 'geoguessr%'",
"""- Mode Team Duels, carte « World », réglages par défaut (déplacement autorisé).
- Format : 2 parties gagnantes.
- Interdit : chercher sur internet ou utiliser un outil extérieur.""",
"""- Team Duels mode, “World” map, default settings (moving allowed).
- Format: best of 3.
- Not allowed: searching online or using any outside tool.""",
"""- نمط Team Duels، خريطة «World»، الإعدادات الافتراضية (مع السماح بالتحرك).
- النظام: الفوز بمباراتين من ثلاث.
- ممنوع: البحث على الإنترنت أو استخدام أي أداة خارجية.""")

add("lower(name) like 'échecs%' or lower(name) like 'echecs%' or lower(name) like 'chess%'",
"""- Relais : les deux coéquipiers jouent à tour de rôle, un coup chacun, sur le même échiquier.
- Aucune discussion entre coéquipiers pendant la partie.
- Cadence 10 minutes + 5 secondes par coup.
- Format : 2 parties (une avec les Blancs, une avec les Noirs) ; égalité : partie décisive en 3+2.""",
"""- Relay: both teammates take turns, one move each, on the same board.
- No talking between teammates during the game.
- Time control: 10 minutes + 5 seconds per move.
- Format: 2 games (one as White, one as Black); tie: deciding 3+2 game.""",
"""- تتابع: يلعب الزميلان بالتناوب، نقلة لكل منهما، على الرقعة نفسها.
- ممنوع التحدث بين الزميلين أثناء المباراة.
- الوقت: 10 دقائق + 5 ثوانٍ لكل نقلة.
- النظام: مباراتان (واحدة بالأبيض وواحدة بالأسود)؛ عند التعادل مباراة فاصلة 3+2.""")

add("lower(name) like 'osu%'",
"""- Salon multijoueur en Team VS, scoring ScoreV2.
- 5 maps choisies par l'organisateur ; l'équipe au plus gros score cumulé gagne la map.
- Première équipe à 3 maps.
- Mod NoFail obligatoire, autres mods interdits.""",
"""- Multiplayer lobby in Team VS, ScoreV2 scoring.
- 5 maps chosen by the organizer; the team with the higher combined score wins the map.
- First team to 3 maps.
- NoFail required, other mods not allowed.""",
"""- غرفة متعددة اللاعبين بنمط Team VS، واحتساب ScoreV2.
- 5 خرائط يختارها المنظّم؛ يفوز بالخريطة الفريق صاحب أعلى مجموع نقاط.
- أول فريق يفوز بـ 3 خرائط.
- تعديل NoFail إلزامي، وباقي التعديلات ممنوعة.""")

add("lower(name) like 'slapshot%'",
"""- Partie privée 2v2, 5 minutes.
- En cas d'égalité : prolongation en but en or.
- Format : 2 manches gagnantes.""",
"""- Private 2v2 match, 5 minutes.
- If tied: golden-goal overtime.
- Format: best of 3.""",
"""- مباراة خاصة 2 ضد 2، 5 دقائق.
- عند التعادل: وقت إضافي بالهدف الذهبي.
- النظام: الفوز بمباراتين من ثلاث.""")

add("lower(name) like 'hollow knight%'",
"""- Course chronométrée depuis une nouvelle partie jusqu'à la victoire contre le Faux Chevalier.
- Chaque joueur a 2 tentatives ; on garde son meilleur temps.
- Score de l'équipe = temps du joueur 1 + temps du joueur 2 ; le plus petit total gagne.
- Chrono visible à l'écran ou enregistrement de la tentative obligatoire.""",
"""- Timed run from a new save until False Knight is defeated.
- Each player gets 2 attempts; their best time counts.
- Team score = player 1's time + player 2's time; lowest total wins.
- An on-screen timer or a recording of the run is required.""",
"""- سباق موقوت من بداية لعبة جديدة حتى هزيمة الفارس الزائف (False Knight).
- لكل لاعب محاولتان، ويُحتسب أفضل وقت له.
- نتيجة الفريق = وقت اللاعب الأول + وقت اللاعب الثاني؛ يفوز صاحب أقل مجموع.
- يجب عرض مؤقت على الشاشة أو تسجيل المحاولة.""")

add("lower(name) like 'celeste%'",
"""- Chapitres 1 et 2 en face A, chronomètre de speedrun du jeu activé.
- Chaque joueur a 2 tentatives ; on garde son meilleur temps.
- Score de l'équipe = temps du joueur 1 + temps du joueur 2 ; le plus petit total gagne.
- Mode Assistance interdit.""",
"""- Chapters 1 and 2, A-side, with the in-game speedrun timer on.
- Each player gets 2 attempts; their best time counts.
- Team score = player 1's time + player 2's time; lowest total wins.
- Assist Mode not allowed.""",
"""- الفصلان 1 و2 في الجانب A، مع تفعيل مؤقت السباق في اللعبة.
- لكل لاعب محاولتان، ويُحتسب أفضل وقت له.
- نتيجة الفريق = وقت اللاعب الأول + وقت اللاعب الثاني؛ يفوز صاحب أقل مجموع.
- يُمنع استخدام وضع المساعدة (Assist Mode).""")

add("lower(name) like 'fortnite%'",
"""- Carte créative de box fight 2v2 choisie par l'organisateur (code partagé avant le match).
- Mêmes armes et matériaux pour tout le monde.
- Première équipe à 5 manches.""",
"""- 2v2 box fight Creative map chosen by the organizer (code shared before the match).
- Same weapons and materials for everyone.
- First team to 5 rounds.""",
"""- خريطة إبداعية لقتال الصناديق 2 ضد 2 يختارها المنظّم (يُشارك الرمز قبل المباراة).
- الأسلحة والمواد نفسها للجميع.
- أول فريق يصل إلى 5 جولات.""")

add("lower(name) like 'clash royale%'",
"""- Combats amicaux en 2c2 dans un même clan.
- Deck libre pour chaque joueur.
- Format : 2 manches gagnantes.""",
"""- 2v2 friendly battles within the same clan.
- Each player picks their own deck.
- Format: best of 3.""",
"""- معارك ودية 2 ضد 2 داخل العشيرة نفسها.
- لكل لاعب حرية اختيار مجموعته.
- النظام: الفوز بمباراتين من ثلاث.""")

add("lower(name) like 'fifa%' or lower(name) like 'ea sports fc%' or lower(name) like 'fc %'",
"""- Match en 2 contre 2, mi-temps de 6 minutes.
- Équipes libres, mais pas la même équipe des deux côtés.
- En cas d'égalité : prolongation, puis tirs au but.""",
"""- 2v2 match, 6-minute halves.
- Any club, but not the same club on both sides.
- If tied: extra time, then penalties.""",
"""- مباراة 2 ضد 2، شوطان مدة كل منهما 6 دقائق.
- اختيار حر للفريق، بشرط ألا يكون الفريق نفسه للطرفين.
- عند التعادل: وقت إضافي ثم ركلات الترجيح.""")

add("lower(name) like 'golf with your friends%' or lower(name) like 'golf%'",
"""- Parcours « Forest », 18 trous.
- Maximum 12 coups par trou ; collisions entre joueurs activées.
- Score de l'équipe = total des coups des deux joueurs ; le plus petit total gagne.""",
"""- “Forest” course, 18 holes.
- Max 12 strokes per hole; player collisions on.
- Team score = both players' strokes added up; lowest total wins.""",
"""- مسار «Forest»، 18 حفرة.
- 12 ضربة كحدّ أقصى لكل حفرة؛ التصادم بين اللاعبين مفعّل.
- نتيجة الفريق = مجموع ضربات اللاعبَين؛ يفوز صاحب أقل مجموع.""")

add("lower(name) like 'rematch%'",
"""- Partie privée en 2v2.
- Format : 2 manches gagnantes.
- En cas d'égalité à la fin du temps : but en or.""",
"""- Private 2v2 match.
- Format: best of 3.
- If tied at full time: golden goal.""",
"""- مباراة خاصة 2 ضد 2.
- النظام: الفوز بمباراتين من ثلاث.
- عند التعادل في نهاية الوقت: الهدف الذهبي.""")

add("lower(name) like 'rainbow six%' or lower(name) like 'rainbow 6%' or lower(name) like 'r6%'",
"""- Partie personnalisée 2v2, mode Bombe.
- Première équipe à 4 manches, changement de côté après 3 manches.
- Pas deux fois le même opérateur dans une équipe.
- Carte tirée au sort.""",
"""- Custom 2v2 game, Bomb mode.
- First team to 4 rounds; sides swap after 3 rounds.
- No duplicate operators within a team.
- Random map.""",
"""- مباراة خاصة 2 ضد 2، نمط القنبلة.
- أول فريق يصل إلى 4 جولات، وتبديل الجانبين بعد 3 جولات.
- لا يتكرر المشغّل نفسه داخل الفريق.
- خريطة عشوائية.""")

add("lower(name) like 'overcooked%'",
"""- Mode Versus, 3 niveaux choisis par l'organisateur.
- Score de l'équipe = total des points sur les 3 niveaux.
- Égalité : un niveau supplémentaire.""",
"""- Versus mode, 3 levels chosen by the organizer.
- Team score = total points over the 3 levels.
- Tie: one extra level.""",
"""- نمط المواجهة (Versus)، 3 مستويات يختارها المنظّم.
- نتيجة الفريق = مجموع النقاط في المستويات الثلاثة.
- عند التعادل: مستوى إضافي.""")

add("lower(name) like 'brawl stars%'",
"""- 3 parties en mode Survivant en duo.
- Points selon le classement : 1er = 10 pts, 2e = 7, 3e = 5, 4e = 3, 5e = 1.
- Score de l'équipe = total des 3 parties.""",
"""- 3 games of Duo Showdown.
- Points by placement: 1st = 10 pts, 2nd = 7, 3rd = 5, 4th = 3, 5th = 1.
- Team score = total over the 3 games.""",
"""- 3 مباريات بنمط المواجهة الثنائية (Duo Showdown).
- النقاط حسب الترتيب: الأول = 10، الثاني = 7، الثالث = 5، الرابع = 3، الخامس = 1.
- نتيجة الفريق = مجموع المباريات الثلاث.""")

if __name__ == "__main__":
    import json
    out = ["-- ═══════════════════════════════════════════════════════════════",
           "--  Règles par défaut de chaque jeu (FR / EN / AR)",
           "--  À lancer UNE fois dans Supabase > SQL Editor (après supabase-regles.sql).",
           "--  Ne remplace PAS les règles déjà écrites dans l'admin.",
           "-- ═══════════════════════════════════════════════════════════════", "",
           "-- Minecraft – Jump (2v2), ajouté en dernier s'il n'existe pas encore",
           "insert into public.games (name, genre, sort)",
           "select 'Minecraft – Jump (2v2)', 'Fun', m.s from (select coalesce(max(sort), 0) + 1 as s from public.games) m",
           "where not exists (select 1 from public.games where lower(name) like 'minecraft%' and (lower(name) like '%jump%' or lower(name) like '%parkour%'));", ""]
    for cond, rules in R:
        out.append(f"update public.games set rules = $r${json.dumps(rules, ensure_ascii=False)}$r$::jsonb")
        out.append(f"  where ({cond}) and (rules is null or rules = '{{}}'::jsonb);")
    out.append("")
    out.append("-- Vérification : liste des jeux et présence des règles")
    out.append("select sort, name, (rules <> '{}'::jsonb) as regles from public.games order by sort;")
    open("supabase-regles-jeux.sql", "w").write("\n".join(out) + "\n")
    print(len(R), "jeux")

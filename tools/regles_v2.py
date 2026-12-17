# Règles retravaillées à partir de celles écrites dans l'admin (FR), traduites en EN et AR.
# Génère supabase-regles-v2.sql : remplace les 3 langues pour chaque jeu (par nom exact).
R = []
def add(name, fr, en, ar):
    R.append((name, {"fr": fr.strip(), "en": en.strip(), "ar": ar.strip()}))

add("Rocket League",
"""- Format : BO3 (2 manches gagnantes), en partie privée 2v2.
- Chaque manche dure 5 minutes ; en cas d'égalité, prolongation avec but en or.
- 1re manche au DFH Stadium, puis l'équipe perdante choisit l'arène suivante.
- Mutateurs désactivés.""",
"""- Format: best of 3, private 2v2 match.
- Each game lasts 5 minutes; if tied, golden-goal overtime.
- Game 1 on DFH Stadium, then the losing team picks the next arena.
- Mutators off.""",
"""- النظام: الأفضل من 3 (الفوز بمباراتين)، في مباراة خاصة 2 ضد 2.
- مدة كل مباراة 5 دقائق؛ عند التعادل وقت إضافي بالهدف الذهبي.
- المباراة الأولى على ملعب DFH Stadium، ثم يختار الفريق الخاسر الملعب التالي.
- بدون تعديلات (Mutators).""")

add("Counter-Strike 2 (Wingman)",
"""- Format : 1 carte en mode Wingman ; la première équipe à 9 manches l'emporte.
- Carte tirée au sort parmi les cartes Wingman officielles.
- Côtés tirés à pile ou face ; changement de côté à la mi-temps.
- En cas d'égalité 8-8 : une manche décisive.""",
"""- Format: one Wingman map; first team to 9 rounds wins.
- Map drawn at random from the official Wingman pool.
- Sides decided by coin toss; teams swap at half-time.
- If tied 8-8: one deciding round.""",
"""- النظام: خريطة واحدة بنمط Wingman؛ يفوز أول فريق يصل إلى 9 جولات.
- تُختار الخريطة بالقرعة من خرائط Wingman الرسمية.
- يُحدَّد الجانب بالقرعة، ويتبادل الفريقان الجانبين في منتصف المباراة.
- عند التعادل 8-8: جولة فاصلة واحدة.""")

add("Valorant (partie perso 2v2)",
"""- Partie personnalisée 2v2, mode Standard, tirs alliés désactivés.
- La première équipe à 7 manches l'emporte ; changement de côté après 6 manches.
- Carte tirée au sort ; un même agent ne peut pas être joué deux fois dans une équipe.
- Économie normale du jeu.""",
"""- Custom 2v2 game, Standard mode, friendly fire off.
- First team to 7 rounds wins; sides swap after 6 rounds.
- Random map; the same agent can't be played twice on one team.
- Normal in-game economy.""",
"""- مباراة خاصة 2 ضد 2، النمط العادي، بدون نيران صديقة.
- يفوز أول فريق يصل إلى 7 جولات، ويتبادل الفريقان الجانبين بعد 6 جولات.
- خريطة بالقرعة؛ لا يمكن أن يلعب الفريق بالعميل نفسه مرتين.
- اقتصاد اللعبة العادي.""")

add("Overwatch 2 (partie perso 2v2)",
"""- Partie personnalisée 2v2 en mode Élimination.
- La première équipe à 3 manches gagnées l'emporte.
- Un même héros ne peut pas être joué deux fois dans une équipe ; on peut changer de héros entre les manches.
- Carte tirée au sort.""",
"""- Custom 2v2 game in Elimination mode.
- First team to win 3 rounds wins.
- The same hero can't be played twice on one team; heroes can be swapped between rounds.
- Random map.""",
"""- مباراة خاصة 2 ضد 2 بنمط الإقصاء (Elimination).
- يفوز أول فريق يربح 3 جولات.
- لا يمكن أن يلعب الفريق بالبطل نفسه مرتين؛ يُسمح بتغيير البطل بين الجولات.
- خريطة بالقرعة.""")

add("Fall Guys (Duos)",
"""- Chaque duo joue 2 shows en mode Duos, en partie privée.
- 1 point par manche franchie, 5 points bonus pour une couronne.
- Score de l'équipe = total des 2 shows.
- En cas d'égalité : un show supplémentaire.""",
"""- Each pair plays 2 shows in Duos mode, in a private match.
- 1 point per round cleared, 5 bonus points for a crown.
- Team score = total over the 2 shows.
- If tied: one extra show.""",
"""- يلعب كل ثنائي عرضين (Shows) بنمط الثنائي، في مباراة خاصة.
- نقطة لكل جولة يتم اجتيازها، و5 نقاط إضافية عند الفوز بالتاج.
- نتيجة الفريق = مجموع العرضين.
- عند التعادل: عرض إضافي.""")

add("League of Legends – Arena",
"""- Format : BO3 (2 parties gagnantes) en mode ARAM.""",
"""- Format: best of 3, in ARAM mode.""",
"""- النظام: الأفضل من 3 (الفوز بمباراتين) بنمط ARAM.""")

add("Microworks (cumul of points)",
"""- Format : BO3 (2 parties gagnantes).
- À chaque partie, score de l'équipe = score du joueur 1 + score du joueur 2 ; l'équipe au plus gros total gagne la partie.
- Partie lancée en mode classique, sans modificateurs.""",
"""- Format: best of 3.
- In each game, team score = player 1's score + player 2's score; the team with the higher total wins the game.
- Games played in classic mode, no modifiers.""",
"""- النظام: الأفضل من 3 (الفوز بمباراتين).
- في كل مباراة: نتيجة الفريق = نتيجة اللاعب الأول + نتيجة اللاعب الثاني؛ يفوز بالمباراة الفريق صاحب المجموع الأعلى.
- اللعب بالنمط الكلاسيكي بدون تعديلات.""")

add("Brawlhalla (2v2)",
"""- Partie privée 2v2, mode Stock : 3 vies par joueur, 8 minutes.
- Objets désactivés.
- Format : BO3 (2 manches gagnantes) ; l'équipe perdante choisit l'arène suivante.
- Tirs alliés activés (réglage officiel du 2v2).""",
"""- Private 2v2 match, Stock mode: 3 lives per player, 8 minutes.
- Items off.
- Format: best of 3; the losing team picks the next stage.
- Friendly fire on (official 2v2 setting).""",
"""- مباراة خاصة 2 ضد 2، نمط Stock: ثلاث أرواح لكل لاعب، 8 دقائق.
- بدون أغراض.
- النظام: الأفضل من 3 (الفوز بمباراتين)؛ يختار الفريق الخاسر الساحة التالية.
- النيران الصديقة مفعّلة (الإعداد الرسمي لـ 2 ضد 2).""")

add("Gang Beasts",
"""- Mode Melee en équipes, carte aléatoire.
- Une manche est gagnée quand un membre de l'équipe est le dernier debout.
- La première équipe à 5 manches l'emporte.""",
"""- Team Melee mode, random stage.
- A round is won when one teammate is the last one standing.
- First team to 5 rounds wins.""",
"""- نمط Melee للفرق، ساحة عشوائية.
- تُربح الجولة عندما يكون أحد أعضاء الفريق آخر من يبقى واقفًا.
- يفوز أول فريق يصل إلى 5 جولات.""")

add("Pummel Party (équipes)",
"""- Une partie en équipes de 2, sur un plateau choisi par l'organisateur.
- 15 tours, réglages par défaut.
- L'équipe la mieux classée à la fin de la partie l'emporte.""",
"""- One game in teams of 2, on a board chosen by the organizer.
- 15 turns, default settings.
- The best-ranked team at the end of the game wins.""",
"""- مباراة واحدة بفرق من لاعبَين، على لوحة يختارها المنظّم.
- 15 دورًا، بالإعدادات الافتراضية.
- يفوز الفريق صاحب أفضل ترتيب في نهاية المباراة.""")

add("Minecraft – pvp (2v2)",
"""- Combat 2v2 sur un serveur et une carte choisis par l'organisateur.
- Même équipement de départ pour tous les joueurs.
- Format : BO3 (2 manches gagnantes) ; une manche est gagnée quand l'équipe adverse est éliminée.""",
"""- 2v2 fight on a server and map chosen by the organizer.
- Same starting gear for every player.
- Format: best of 3; a round is won when the other team is eliminated.""",
"""- قتال 2 ضد 2 على خادم وخريطة يختارهما المنظّم.
- المعدات الأولية نفسها لجميع اللاعبين.
- النظام: الأفضل من 3 (الفوز بجولتين)؛ تُربح الجولة عند إقصاء الفريق الخصم.""")

add("Trackmania (mode équipes)",
"""- 3 circuits de la campagne officielle de la saison en cours.
- Chaque joueur dispose de 5 minutes par circuit pour réaliser son meilleur temps.
- Score de l'équipe = somme des meilleurs temps des deux joueurs sur les 3 circuits.
- Le plus petit total l'emporte.""",
"""- 3 tracks from the current season's official campaign.
- Each player gets 5 minutes per track to set their best time.
- Team score = sum of both players' best times over the 3 tracks.
- Lowest total wins.""",
"""- 3 مسارات من الحملة الرسمية للموسم الحالي.
- لكل لاعب 5 دقائق في كل مسار لتسجيل أفضل وقت.
- نتيجة الفريق = مجموع أفضل أوقات اللاعبَين في المسارات الثلاثة.
- يفوز صاحب أقل مجموع.""")

add("GeoGuessr – Team Duels",
"""- Mode Team Duels, carte « World », réglages par défaut (déplacement autorisé).
- Format : BO3 (2 parties gagnantes).
- Interdit : chercher sur internet ou utiliser un outil extérieur.""",
"""- Team Duels mode, “World” map, default settings (moving allowed).
- Format: best of 3.
- Not allowed: searching online or using any outside tool.""",
"""- نمط Team Duels، خريطة «World»، الإعدادات الافتراضية (مع السماح بالتحرك).
- النظام: الأفضل من 3 (الفوز بمباراتين).
- ممنوع: البحث على الإنترنت أو استخدام أي أداة خارجية.""")

add("Échecs – Relay",
"""- Relais : les deux coéquipiers jouent à tour de rôle, un coup chacun, sur le même échiquier.
- Aucune discussion entre coéquipiers pendant la partie.
- Cadence : 10 minutes + 5 secondes par coup.
- Format : 2 parties (une avec les Blancs, une avec les Noirs).
- En cas d'égalité : partie décisive en Armageddon (les Blancs ont plus de temps, mais une nulle fait gagner les Noirs).""",
"""- Relay: both teammates take turns, one move each, on the same board.
- No talking between teammates during the game.
- Time control: 10 minutes + 5 seconds per move.
- Format: 2 games (one as White, one as Black).
- If tied: an Armageddon decider (White gets more time, but a draw counts as a win for Black).""",
"""- تتابع: يلعب الزميلان بالتناوب، نقلة لكل منهما، على الرقعة نفسها.
- ممنوع التحدث بين الزميلين أثناء المباراة.
- الوقت: 10 دقائق + 5 ثوانٍ لكل نقلة.
- النظام: مباراتان (واحدة بالأبيض وواحدة بالأسود).
- عند التعادل: مباراة فاصلة بنظام Armageddon (للأبيض وقت أطول، لكن التعادل يُحتسب فوزًا للأسود).""")

add("osu! (Team VS)",
"""- Salon multijoueur en Team VS, calcul des scores en ScoreV2.
- 5 maps choisies par l'organisateur ; l'équipe au plus gros score cumulé gagne la map.
- La première équipe à 3 maps l'emporte.""",
"""- Multiplayer lobby in Team VS, ScoreV2 scoring.
- 5 maps chosen by the organizer; the team with the higher combined score wins the map.
- First team to 3 maps wins.""",
"""- غرفة متعددة اللاعبين بنمط Team VS، واحتساب النقاط بنظام ScoreV2.
- 5 خرائط يختارها المنظّم؛ يفوز بالخريطة الفريق صاحب أعلى مجموع نقاط.
- يفوز أول فريق يربح 3 خرائط.""")

add("slapshot rebound (2vs2)",
"""- Partie privée 2v2 de 5 minutes.
- En cas d'égalité : prolongation avec but en or.
- Format : BO3 (2 manches gagnantes).""",
"""- Private 2v2 match, 5 minutes.
- If tied: golden-goal overtime.
- Format: best of 3.""",
"""- مباراة خاصة 2 ضد 2 مدتها 5 دقائق.
- عند التعادل: وقت إضافي بالهدف الذهبي.
- النظام: الأفضل من 3 (الفوز بمباراتين).""")

add("hollow knight",
"""Trois épreuves différentes :
- Course chronométrée : depuis une nouvelle partie jusqu'à la victoire contre les Seigneurs Mantes. Score de l'équipe = temps du joueur 1 + temps du joueur 2. En cas d'égalité, l'équipe du joueur qui a battu les Mantes le plus vite l'emporte.
- Boss rush : 30 minutes pour vaincre le plus de boss possible. Score de l'équipe = boss vaincus par les deux joueurs. En cas d'égalité, l'équipe du joueur qui a vaincu le plus de boss l'emporte ; si l'égalité persiste, celle du joueur qui a battu son dernier boss le plus vite.
- Panthéon : 30 minutes pour aller le plus loin possible dans le Panthéon d'Hallownest (Panthéon 5). Score de l'équipe = progression des deux joueurs. En cas d'égalité, départage au temps.""",
"""Three different events:
- Timed run: from a new save until the Mantis Lords are defeated. Team score = player 1's time + player 2's time. If tied, the team whose player beat the Mantis Lords fastest wins.
- Boss rush: 30 minutes to defeat as many bosses as possible. Team score = bosses defeated by both players. If tied, the team whose player defeated the most bosses wins; if still tied, the team whose player beat their last boss fastest.
- Pantheon: 30 minutes to get as far as possible in the Pantheon of Hallownest (Pantheon 5). Team score = both players' progress. If tied, time decides.""",
"""ثلاث مسابقات مختلفة:
- سباق موقوت: من بداية لعبة جديدة حتى هزيمة أسياد السرعوف (Mantis Lords). نتيجة الفريق = وقت اللاعب الأول + وقت اللاعب الثاني. عند التعادل يفوز فريق اللاعب الذي هزم أسياد السرعوف بأسرع وقت.
- سباق الزعماء: 30 دقيقة لهزيمة أكبر عدد ممكن من الزعماء. نتيجة الفريق = عدد الزعماء الذين هزمهم اللاعبان. عند التعادل يفوز فريق اللاعب الذي هزم أكبر عدد من الزعماء، وإذا استمر التعادل ففريق اللاعب الذي هزم آخر زعيم له بأسرع وقت.
- البانثيون: 30 دقيقة للتقدّم أبعد ما يمكن في Pantheon of Hallownest (البانثيون 5). نتيجة الفريق = تقدّم اللاعبَين معًا. عند التعادل يُحسم الأمر بالوقت.""")

add("celeste",
"""- 30 minutes pour aller le plus loin possible dans le jeu ; passer les cinématiques est autorisé.
- Score d'un joueur = dernier point de passage (checkpoint) atteint.
- Score de l'équipe = score du joueur 1 + score du joueur 2 ; le plus gros total gagne.
- En cas d'égalité, l'équipe la plus rapide pour atteindre ce point l'emporte.
- Mode Assistance interdit.""",
"""- 30 minutes to get as far as possible in the game; skipping cutscenes is allowed.
- A player's score = the last checkpoint reached.
- Team score = player 1's score + player 2's score; the higher total wins.
- If tied, the team that reached that point faster wins.
- Assist Mode not allowed.""",
"""- 30 دقيقة للتقدّم أبعد ما يمكن في اللعبة؛ يُسمح بتخطي المشاهد السينمائية.
- نتيجة اللاعب = آخر نقطة تفتيش (Checkpoint) وصل إليها.
- نتيجة الفريق = نتيجة اللاعب الأول + نتيجة اللاعب الثاني؛ يفوز صاحب المجموع الأعلى.
- عند التعادل يفوز الفريق الأسرع في الوصول إلى تلك النقطة.
- يُمنع استخدام وضع المساعدة (Assist Mode).""")

add("Fortnite (2vs2 build battle)",
"""- Carte créative de build fight 2v2 choisie par l'organisateur (code partagé avant le match).
- Mêmes armes et matériaux pour tout le monde.
- La première équipe à 5 manches l'emporte.""",
"""- 2v2 build fight Creative map chosen by the organizer (code shared before the match).
- Same weapons and materials for everyone.
- First team to 5 rounds wins.""",
"""- خريطة إبداعية لقتال البناء 2 ضد 2 يختارها المنظّم (يُشارك الرمز قبل المباراة).
- الأسلحة والمواد نفسها للجميع.
- يفوز أول فريق يصل إلى 5 جولات.""")

add("Clash royale (2v2)",
"""- Combats amicaux en 2c2, au sein d'un même clan.
- Chaque joueur choisit librement son deck.
- Format : BO3 (2 manches gagnantes).""",
"""- 2v2 friendly battles within the same clan.
- Each player picks their own deck.
- Format: best of 3.""",
"""- معارك ودية 2 ضد 2 داخل العشيرة نفسها.
- لكل لاعب حرية اختيار مجموعته.
- النظام: الأفضل من 3 (الفوز بمباراتين).""")

add("Fifa (2v2)",
"""- Match en 2 contre 2, mi-temps de 6 minutes.
- Les deux équipes jouent avec le même club (match miroir).
- En cas d'égalité : prolongation, puis tirs au but.""",
"""- 2v2 match, 6-minute halves.
- Both teams play with the same club (mirror match).
- If tied: extra time, then penalties.""",
"""- مباراة 2 ضد 2، شوطان مدة كل منهما 6 دقائق.
- يلعب الفريقان بالنادي نفسه (مباراة متطابقة).
- عند التعادل: وقت إضافي ثم ركلات الترجيح.""")

add("Golf with your friends (cumul of points)",
"""- Parcours tiré au sort, 18 trous.
- 12 coups maximum par trou ; collisions entre joueurs activées.
- Score de l'équipe = total des coups des deux joueurs ; le plus petit total gagne.""",
"""- Random course, 18 holes.
- Max 12 strokes per hole; player collisions on.
- Team score = both players' strokes added up; lowest total wins.""",
"""- مسار يُختار بالقرعة، 18 حفرة.
- 12 ضربة كحدّ أقصى لكل حفرة؛ التصادم بين اللاعبين مفعّل.
- نتيجة الفريق = مجموع ضربات اللاعبَين؛ يفوز صاحب أقل مجموع.""")

add("Rematch (2v2)",
"""- Partie privée en 2v2.
- Format : BO3 (2 manches gagnantes).
- En cas d'égalité à la fin du temps réglementaire : but en or.""",
"""- Private 2v2 match.
- Format: best of 3.
- If tied at full time: golden goal.""",
"""- مباراة خاصة 2 ضد 2.
- النظام: الأفضل من 3 (الفوز بمباراتين).
- عند التعادل في نهاية الوقت الأصلي: الهدف الذهبي.""")

add("Rainbow six",
"""- Partie personnalisée 2v2, mode Bombe.
- La première équipe à 4 manches l'emporte ; changement de côté après 3 manches.
- Un même opérateur ne peut pas être joué deux fois dans une équipe.
- Carte tirée au sort.""",
"""- Custom 2v2 game, Bomb mode.
- First team to 4 rounds wins; sides swap after 3 rounds.
- The same operator can't be played twice on one team.
- Random map.""",
"""- مباراة خاصة 2 ضد 2، نمط القنبلة.
- يفوز أول فريق يصل إلى 4 جولات، ويتبادل الفريقان الجانبين بعد 3 جولات.
- لا يمكن أن يلعب الفريق بالمشغّل نفسه مرتين.
- خريطة بالقرعة.""")

add("overcooked 2",
"""- Mode Versus.
- Format : BO3 (2 manches gagnantes).""",
"""- Versus mode.
- Format: best of 3.""",
"""- نمط المواجهة (Versus).
- النظام: الأفضل من 3 (الفوز بجولتين).""")

add("Minecraft – Jump (2v2)",
"""- Tous les joueurs font le même parcours de jump, choisi par l'organisateur.
- Chaque joueur dispose de 30 minutes ; son score = numéro du dernier checkpoint atteint.
- Score de l'équipe = checkpoints du joueur 1 + checkpoints du joueur 2.
- En cas d'égalité, l'équipe au temps total le plus court l'emporte.""",
"""- Every player runs the same jump course, chosen by the organizer.
- Each player gets 30 minutes; their score = the last checkpoint reached.
- Team score = player 1's checkpoints + player 2's checkpoints.
- If tied, the team with the shortest combined time wins.""",
"""- يلعب جميع اللاعبين مسار القفز نفسه الذي يختاره المنظّم.
- لكل لاعب 30 دقيقة؛ نتيجته = رقم آخر نقطة تفتيش وصل إليها.
- نتيجة الفريق = نقاط تفتيش اللاعب الأول + نقاط تفتيش اللاعب الثاني.
- عند التعادل يفوز الفريق صاحب أقصر وقت إجمالي.""")

if __name__ == "__main__":
    import json
    out = ["-- ═══════════════════════════════════════════════════════════════",
           "--  Règles retravaillées (FR) et traduites (EN / AR)",
           "--  À lancer UNE fois dans Supabase > SQL Editor.",
           "--  Remplace les règles des 26 jeux (par nom exact).",
           "-- ═══════════════════════════════════════════════════════════════", ""]
    for name, rules in R:
        out.append(f"update public.games set rules = $r${json.dumps(rules, ensure_ascii=False)}$r$::jsonb where name = $n${name}$n$;")
    out += ["", "-- Vérification : chaque jeu doit avoir fr = en = ar = true",
            "select sort, name, rules ? 'fr' as fr, rules ? 'en' as en, rules ? 'ar' as ar from public.games order by sort;"]
    open("supabase-regles-v2.sql", "w").write("\n".join(out) + "\n")
    print(len(R), "jeux")

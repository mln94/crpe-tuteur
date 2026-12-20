# Challenge de janvier 2027 — sujets CRPE Bac + 5, niveau intermédiaire.
from commun import T, b5

N = 'intermediaire'
SUJETS = []
EX_FR = [('I. Étude de la langue', '8 points'), ('II. Lexique et compréhension lexicale', '3 points'),
         ('III. Réflexion et développement', '9 points')]
EX_APP = [('Partie 1 – Connaissances', '8 points'), ('Partie 2 – Analyse de documents pédagogiques', '6 points'),
          ('Partie 3 – Conception d’une séance', '6 points')]

# ════════════════════════════ FRANÇAIS ════════════════════════════
SUJETS.append(b5(N, 'francais', 'Francais', None, EX_FR, [
    ('intro', "Alsace, 1871. Après la défaite de la France dans la guerre contre la Prusse et ses alliés allemands, l’Alsace et une "
              "partie de la Lorraine sont annexées par le nouvel Empire allemand. Le narrateur, Franz, un jeune écolier alsacien, "
              "arrive ce matin-là en retard à l’école de M. Hamel. En passant devant la mairie, il a vu des villageois lire une "
              "affiche."),
    ('texte', T['derniere_classe'], 'Alphonse Daudet, « La Dernière Classe. Récit d’un petit Alsacien », <i>Contes du lundi</i>, 1873.', [
        ('redingote', 'longue veste ajustée, à pans.'),
        ('jabot', 'ornement de tissu plissé ou de dentelle fixé au col de la chemise.'),
        ('calotte', 'petit bonnet rond qui couvre le haut du crâne.'),
        ('tricorne', 'chapeau à bords relevés formant trois cornes.'),
        ('abécédaire', 'livre servant à apprendre l’alphabet.'),
        ('la Saar', 'la Sarre, rivière de Lorraine et d’Allemagne.')]),
    ('saut',),
    ('h', 'I. Étude de la langue (8 points)'),
    ('q', '1.', "Identifier le temps et le mode des verbes soulignés et expliquer la valeur de chacun dans le récit. <i>(2 points)</i>"),
    ('citation', "a) « Je <u>comptais</u> sur tout ce train pour gagner mon banc sans être vu » ({l:Je comptais sur tout ce train})<br/>"
                 "b) « Il <u>fallut</u> ouvrir la porte et entrer au milieu de ce grand calme. » ({l:Il fallut ouvrir})<br/>"
                 "c) « Je n’<u>apprendrais</u> donc jamais ! » ({l:Je n’apprendrais donc jamais})"),
    ('q', '2.', "Donner la nature et la fonction des mots ou groupes de mots soulignés. <i>(2 points)</i>"),
    ('citation', "a) « <u>tout</u> était tranquille » ({l:tout était tranquille})<br/>"
                 "b) « pour gagner mon banc <u>sans être vu</u> » ({l:pour gagner mon banc})<br/>"
                 "c) « si j’étais <u>rouge</u> » ({l:si j’étais rouge})<br/>"
                 "d) « la calotte <u>de soie noire</u> brodée » ({l:la calotte de soie})"),
    ('q', '3.', "Analyser la phrase suivante : délimiter les propositions, donner leur nature et la fonction des subordonnées, "
                "puis la fonction du groupe « de vieux amis ». <i>(2 points)</i>"),
    ('citation', "« Mes livres que tout à l’heure encore je trouvais si ennuyeux, si lourds à porter, ma grammaire, mon histoire "
                 "sainte, me semblaient à présent de vieux amis qui me feraient beaucoup de peine à quitter. » ({l:Mes livres que tout à l’heure})"),
    ('q', '4.', "Justifier l’orthographe de « rangés » dans « mes camarades déjà rangés à leurs places » ({l:mes camarades déjà rangés}), "
                "de « mangé » dans « un vieil abécédaire mangé aux bords » ({l:un vieil abécédaire}), et la forme « vieil ». "
                "<i>(1 point)</i>"),
    ('q', '5.', "Un élève de CM2 a écrit, à propos du texte : « Les gens du village était assis au fond de la classe et écoutait "
                "le maître qui leur parlaient. » Identifier et classer les erreurs, formuler une hypothèse sur leur origine et "
                "proposer une activité permettant d’y remédier. <i>(1 point)</i>"),
    ('h', 'II. Lexique et compréhension lexicale (3 points)'),
    ('q', '1.', "« Je comptais sur tout ce train » ({l:Je comptais sur tout ce train}) : expliquer le sens du mot « train » dans ce "
                "contexte, puis donner deux autres sens de ce mot, chacun dans une phrase. <i>(1 point)</i>"),
    ('q', '2.', "« quelque chose d’extraordinaire et de solennel » ({l:quelque chose d’extraordinaire}) : expliquer le sens de "
                "l’adjectif « solennel » et le justifier par des éléments du texte. Quelle particularité orthographique ce mot "
                "présente-t-il ? <i>(1 point)</i>"),
    ('q', '3.', "« Ah ! les misérables » ({l:Ah ! les misérables}) : préciser à qui renvoie ce groupe nominal, son sens et la "
                "valeur de cette exclamation. <i>(1 point)</i>"),
    ('h', 'III. Réflexion et développement (9 points)'),
    ('p', "Pour le petit Franz, l’annonce de la dernière leçon de français transforme soudain le regard porté sur l’école, ses "
          "livres et son maître. En vous appuyant sur ce texte, sur vos lectures et sur vos connaissances, vous vous demanderez en "
          "quoi la maîtrise de la langue française est une condition de l’émancipation des élèves, et comment l’école peut "
          "prendre en compte les langues que les élèves parlent dans leur famille."),
    ('p', "Votre réponse prendra la forme d’un développement rédigé et structuré. La qualité de la langue sera prise en compte."),
    ('fin',)]))

# ════════════════════════════ MATHÉMATIQUES ════════════════════════════
SUJETS.append(b5(N, 'maths', 'Maths', None,
    [('Exercice 1 – Économies d’énergie', '5 points'), ('Exercice 2 – Le sapin conique', '5 points'),
     ('Exercice 3 – La tombola du Nouvel An', '5 points'), ('Exercice 4 – Analyse de productions d’élèves', '5 points')],
    [('h', 'Exercice 1 – Économies d’énergie (5 points)'),
     ('p', "Après des travaux d’isolation, une école prévoit que sa consommation de gaz baissera de 8 % chaque année. En 2026, "
           "elle a consommé 50 000 kWh."),
     ('q', '1.', "Calculer la consommation prévue en 2027, puis en 2028."),
     ('q', '2.', "Exprimer la consommation prévue <i>C</i>(<i>n</i>), en kWh, <i>n</i> années après 2026."),
     ('q', '3.', "Ces calculs sont réalisés dans un tableur : l’année 2026 est en A2, sa consommation en B2, et les années "
                 "suivantes dans les lignes en dessous. Quelle formule saisir en B3 pour obtenir, par recopie vers le bas, les "
                 "consommations des années suivantes ?"),
     ('q', '4.', "En quelle année la consommation passera-t-elle pour la première fois sous 35 000 kWh ? Justifier."),
     ('q', '5.', "Le directeur affirme : « Avec 8 % de baisse par an pendant cinq ans, la consommation baissera de 40 %. » "
                 "A-t-il raison ? Calculer le pourcentage de baisse réel sur cinq ans, arrondi à l’unité."),
     ('h', 'Exercice 2 – Le sapin conique (5 points)'),
     ('p', "Le sapin décoratif d’une place est modélisé par un cône de révolution de sommet S, de hauteur SO = 2,4 m et dont la base "
           "est un disque de centre O et de rayon OA = 0,9 m. On rappelle que le volume d’un cône est (1/3) × aire de la base × hauteur."),
     ('q', '1.', "Calculer la longueur SA d’une génératrice du cône, arrondie au centimètre."),
     ('q', '2.', "Calculer le volume du cône, en m³, arrondi au centième."),
     ('q', '3.', "Calculer la mesure de l’angle ASO, arrondie au degré, puis celle de l’angle au sommet du cône."),
     ('q', '4.', "On coupe le cône par un plan parallèle à sa base, à 0,8 m du sommet S. La section obtenue est un disque. Calculer "
                 "son rayon, puis le volume du petit cône obtenu au-dessus de cette section. Quelle fraction du volume du grand "
                 "cône représente-t-il ?"),
     ('h', 'Exercice 3 – La tombola du Nouvel An (5 points)'),
     ('p', "Une association met en vente 20 billets de tombola : 2 billets font gagner un grand lot, 5 billets font gagner un petit "
           "lot et les autres sont perdants. Chaque billet a la même probabilité d’être acheté."),
     ('q', '1.', "Un participant achète un billet. Calculer la probabilité qu’il gagne un grand lot, puis la probabilité qu’il gagne "
                 "un lot (grand ou petit)."),
     ('q', '2.', "Un participant achète deux billets, l’un après l’autre. Représenter la situation par un arbre en distinguant "
                 "seulement « gagnant » et « perdant »."),
     ('q', '3.', "Calculer la probabilité que ses deux billets soient perdants, puis la probabilité qu’il gagne au moins un lot. "
                 "Donner les résultats sous forme de fractions irréductibles."),
     ('q', '4.', "Le billet coûte 2 €. Le grand lot vaut 15 € et le petit lot 4 €. L’association, qui a reçu les lots en cadeau, "
                 "vend tous les billets. Quelle recette réalise-t-elle ? Quelle est la valeur totale des lots distribués ?"),
     ('h', 'Exercice 4 – Analyse de productions d’élèves (5 points)'),
     ('p', "Le problème suivant a été proposé dans une classe de CM1 : « Pour fêter la nouvelle année, la maîtresse achète "
           "3 galettes à 12,50 € l’une et 2 bouteilles de jus de pomme à 2,75 € l’une. Elle paie avec un billet de 50 €. Combien "
           "d’argent lui rend-on ? »"),
     ('p', "<b>Élève A :</b> 12,50 × 3 = 36,50 ; 2,75 × 2 = 5,50 ; 36,50 + 5,50 = 42 ; 50 − 42 = 8. On lui rend 8 €.<br/>"
           "<b>Élève B :</b> 12,50 + 2,75 = 15,25 ; 50 − 15,25 = 34,75. On lui rend 34,75 €.<br/>"
           "<b>Élève C :</b> 3 × 12,50 = 37,50 ; 2 × 2,75 = 4,150 ; 37,50 + 4,150 = 41,650 ; 50 − 41,650 = 8,350. On lui rend 8,350 €."),
     ('q', '1.', "Résoudre le problème. <i>(1 point)</i>"),
     ('q', '2.', "Pour chaque élève, identifier les réussites et les erreurs, et formuler une hypothèse sur l’origine de chaque "
                 "erreur. <i>(3 points)</i>"),
     ('q', '3.', "Proposer une aide adaptée à l’élève C. <i>(1 point)</i>"),
     ('fin',)]))

# ════════════════════════════ HISTOIRE-GÉOGRAPHIE ════════════════════════════
SUJETS.append(b5(N, 'histoire-geographie', 'Histoire-Geographie', 'histoire et géographie', EX_APP, [
    ('h', 'Partie 1 – Connaissances : le temps de la Révolution et de l’Empire (8 points)'),
    ('p', "<b>Document 1 — Quelques repères</b>"),
    ('table', [['Date', 'Événement'],
               ['5 mai 1789', 'Ouverture des états généraux à Versailles'],
               ['20 juin 1789', 'Serment du Jeu de paume'],
               ['14 juillet 1789', 'Prise de la Bastille'],
               ['4 août 1789', 'Abolition des privilèges'],
               ['26 août 1789', 'Déclaration des droits de l’homme et du citoyen'],
               ['21 septembre 1792', 'Abolition de la royauté ; début de la Première République'],
               ['21 janvier 1793', 'Exécution de Louis XVI'],
               ['2 décembre 1804', 'Sacre de Napoléon I<super>er</super>']], [4, 12]),
    ('doc', 'jeu_de_paume', 'Document 2 — Jacques-Louis David, <i>Le Serment du Jeu de paume, le 20 juin 1789</i>, années 1790, '
            'Paris, musée Carnavalet', 14.5,
     "grande salle couverte (la salle du Jeu de paume à Versailles) remplie de députés en habits, debout, le bras tendu en signe de "
     "serment, tournés vers un homme debout sur une table au centre (Bailly) qui lit le serment ; au premier plan, trois hommes "
     "s’enlacent (un moine, un prêtre et un pasteur) ; en haut, des spectateurs aux fenêtres et un rideau soulevé par le vent."),
    ('q', '1.1', "Expliquer pourquoi Louis XVI convoque les états généraux en 1789. <i>(2 points)</i>"),
    ('q', '1.2', "Montrer, à partir des événements de l’été 1789 et du document 2, que la Révolution met fin à la monarchie absolue et à la société "
                 "d’ordres. <i>(3 points)</i>"),
    ('q', '1.3', "Présenter les grandes étapes qui conduisent de la monarchie constitutionnelle à l’Empire, et citer deux "
                 "réalisations durables de Napoléon Bonaparte. <i>(3 points)</i>"),
    ('h', 'Partie 2 – Analyse de documents pédagogiques (6 points)'),
    ('p', "<b>Document 3 — Frise chronologique réalisée par un groupe d’élèves de CM1 (recopiée)</b>"),
    ('liste', ["1789 : prise de la Bastille, le roi est guillotiné.", "26 août 1789 : Déclaration des droits de l’homme et du citoyen.",
               "1792 : Napoléon devient empereur.", "1804 : le Code civil."]),
    ('q', '2.1', "Repérer les erreurs de la frise et formuler, pour chacune, une hypothèse sur son origine. <i>(3 points)</i>"),
    ('q', '2.2', "En quoi la construction d’une frise chronologique aide-t-elle les élèves à se repérer dans le temps ? Quelles "
                 "difficultés présente-t-elle (échelle, durée, simultanéité) ? <i>(3 points)</i>"),
    ('h', 'Partie 3 – Conception d’une séance (6 points)'),
    ('p', "En géographie, le programme de CM1 (« La diversité des modes de vie dans le monde ») comprend le thème « Se "
          "déplacer » : comment se déplace-t-on dans le monde ?"),
    ('q', '3.1', "Concevoir une séance de géographie de CM1 intitulée « Se déplacer au quotidien, ici et ailleurs » : objectifs, "
                 "supports (carte, photographie, données), déroulement, différenciation et trace écrite. <i>(6 points)</i>"),
    ('fin',)]))

# ════════════════════════════ EMC ════════════════════════════
SUJETS.append(b5(N, 'emc', 'EMC', 'enseignement moral et civique', EX_APP, [
    ('h', 'Partie 1 – Connaissances : l’égalité entre les femmes et les hommes (8 points)'),
    ('p', "<b>Document 1 — Préambule de la Constitution du 27 octobre 1946, alinéa 3</b>"),
    ('citation', "« La loi garantit à la femme, dans tous les domaines, des droits égaux à ceux de l’homme. »"),
    ('p', "<b>Document 2 — Quelques étapes</b>"),
    ('table', [['Date', 'Mesure'],
               ['1944', 'Les femmes obtiennent le droit de vote et d’éligibilité (ordonnance du 21 avril 1944).'],
               ['1965', 'Les femmes mariées peuvent exercer une profession et ouvrir un compte bancaire sans l’autorisation de leur mari.'],
               ['1975', 'La loi Haby généralise la mixité dans l’enseignement.'],
               ['2000', 'La loi du 6 juin 2000 favorise l’égal accès des femmes et des hommes aux mandats électoraux.']], [2.5, 13.5]),
    ('q', '1.1', "Expliquer la portée du document 1 et sa place dans le droit français actuel. <i>(2 points)</i>"),
    ('q', '1.2', "À partir du document 2, montrer que l’égalité entre les femmes et les hommes s’est construite par étapes. "
                 "<i>(3 points)</i>"),
    ('q', '1.3', "Définir la notion de stéréotype et expliquer pourquoi l’école doit lutter contre les stéréotypes de genre. "
                 "<i>(3 points)</i>"),
    ('h', 'Partie 2 – Analyse de documents pédagogiques (6 points)'),
    ('p', "<b>Document 3 — Propos d’élèves de CM1 recueillis lors d’un « quoi de neuf ? » (rédigés pour ce sujet)</b>"),
    ('liste', ["Léo : « Le foot, c’est pour les garçons. Les filles, elles ne savent pas jouer. »",
               "Inès : « Moi je joue au foot le mercredi, et je marque des buts. »",
               "Samuel : « Ma maman est pompier. »", "Jade : « Mais non, c’est un métier de garçon ! »"]),
    ('q', '2.1', "Analyser ces propos : quelles représentations révèlent-ils et sur quels propos l’enseignant peut-il "
                 "prendre appui ? <i>(3 points)</i>"),
    ('q', '2.2', "Comment l’enseignant doit-il réagir sur le moment ? Justifier. <i>(3 points)</i>"),
    ('h', 'Partie 3 – Conception d’une séance (6 points)'),
    ('q', '3.1', "Concevoir une séance d’EMC pour une classe de CM1 (thème « L’égalité dans la dignité ») visant à déconstruire "
                 "un stéréotype de genre lié aux métiers ou "
                 "aux loisirs : objectifs, supports, déroulement, place de la discussion et trace écrite. <i>(6 points)</i>"),
    ('fin',)]))

# ════════════════════════════ SCIENCES ET TECHNOLOGIE ════════════════════════════
SUJETS.append(b5(N, 'sciences-technologie', 'Sciences-Technologie', 'sciences et technologie', EX_APP, [
    ('h', 'Partie 1 – Connaissances : l’eau et ses changements d’état (8 points)'),
    ('p', "<b>Document 1 — Mesures réalisées en classe : de la glace pilée, sortie du congélateur, est placée dans un bécher et "
          "chauffée doucement ; on relève sa température toutes les deux minutes (données simplifiées)</b>"),
    ('table', [['Temps (min)', '0', '2', '4', '6', '8', '10', '12', '14', '16'],
               ['Température (°C)', '−10', '−4', '0', '0', '0', '0', '0', '6', '13'],
               ['Observation', 'glace', 'glace', 'glace + eau', 'glace + eau', 'glace + eau', 'glace + eau', 'eau + rares glaçons', 'eau', 'eau']],
     [3, 1.4, 1.4, 1.6, 1.6, 1.6, 1.6, 1.8, 1.4, 1.4]),
    ('q', '1.1', "Décrire l’évolution de la température et nommer le changement d’état observé. Que se passe-t-il entre la 4<super>e</super> "
                 "et la 12<super>e</super> minute ? Quelle propriété d’un corps pur ce palier met-il en évidence ? <i>(3 points)</i>"),
    ('q', '1.2', "Expliquer pourquoi la masse ne varie pas au cours de la fusion, alors que le volume diminue. <i>(2 points)</i>"),
    ('q', '1.3', "De l’eau salée gèle à une température inférieure à 0 °C. En déduire le rôle du sel répandu sur les routes en "
                 "hiver. <i>(1,5 point)</i>"),
    ('q', '1.4', "Les élèves disent souvent que « le sucre fond dans l’eau ». Expliquer la différence entre fusion et dissolution. "
                 "<i>(1,5 point)</i>"),
    ('h', 'Partie 2 – Analyse de documents pédagogiques (6 points)'),
    ('p', "<b>Document 2 — Réponses d’élèves de CM1 à la question « Où est passée la flaque d’eau de la cour ? » (recopiées)</b>"),
    ('liste', ["Lina : « Le soleil l’a bue. »", "Tom : « Elle est rentrée dans le sol. »",
               "Maé : « Elle est devenue de l’air. »", "Yanis : « Elle s’est transformée en vapeur d’eau qu’on ne voit pas. »"]),
    ('q', '2.1', "Analyser ces conceptions : lesquelles sont correctes, partiellement correctes ou erronées ? Justifier. "
                 "<i>(3 points)</i>"),
    ('q', '2.2', "Proposer une expérience permettant aux élèves de tester l’hypothèse « l’eau rentre dans le sol » et de mettre en "
                 "évidence l’évaporation. <i>(3 points)</i>"),
    ('h', 'Partie 3 – Conception d’une séance (6 points)'),
    ('q', '3.1', "Concevoir une séance de cycle 3 suivant une démarche d’investigation sur le thème « La glace prend-elle plus de "
                 "place que l’eau ? » : question de départ, hypothèses, protocole, résultats attendus, conclusion et trace écrite. "
                 "<i>(6 points)</i>"),
    ('fin',)]))

# ════════════════════════════ ARTS ════════════════════════════
SUJETS.append(b5(N, 'arts', 'Arts', 'arts', EX_APP, [
    ('h', 'Partie 1 – Connaissances (8 points)'),
    ('p', "<b>Document 1 —</b> Claude MONET (1840-1926), <i>La Pie</i>, 1868-1869, huile sur toile, Paris, musée d’Orsay."),
    ('p', "<i>Description (reproduction non fournie) : une campagne couverte de neige sous un soleil d’hiver ; au centre, une haie "
          "de branchages et une barrière en bois sur laquelle est perchée une pie noire. Les ombres portées sur la neige sont "
          "bleutées, violacées ; la lumière est rendue par une infinité de nuances de blanc.</i>"),
    ('p', "<b>Document 2 —</b> Piotr Ilitch TCHAÏKOVSKI (1840-1893), « Valse des flocons de neige », extraite du ballet "
          "<i>Casse-Noisette</i>, créé en 1892 à Saint-Pétersbourg."),
    ('q', '1.1', "Analyser la manière dont Monet représente la neige et la lumière. En quoi cette œuvre annonce-t-elle "
                 "l’impressionnisme ? <i>(4 points)</i>"),
    ('q', '1.2', "Présenter le ballet <i>Casse-Noisette</i> et expliquer comment la musique de la « Valse des flocons de neige » "
                 "peut évoquer la neige (mesure à trois temps, orchestration, chœur). <i>(4 points)</i>"),
    ('h', 'Partie 2 – Analyse de documents pédagogiques (6 points)'),
    ('p', "<b>Document 3 — Déroulement prévu par une enseignante de CE1 (rédigé pour ce sujet)</b>"),
    ('liste', ["Je montre <i>La Pie</i> et j’explique aux élèves que Monet est un peintre impressionniste.",
               "Je distribue une photocopie du tableau à colorier, en demandant de respecter les couleurs de l’original.",
               "J’affiche les meilleurs coloriages au fond de la classe."]),
    ('q', '2.1', "Analyser les choix de cette enseignante au regard des finalités de l’enseignement des arts plastiques. "
                 "<i>(3 points)</i>"),
    ('q', '2.2', "Proposer des modifications pour que les élèves soient engagés dans une véritable pratique et une démarche de "
                 "réflexion. <i>(3 points)</i>"),
    ('h', 'Partie 3 – Conception d’une séance (6 points)'),
    ('q', '3.1', "Concevoir une séance d’éducation musicale de cycle 2 associant l’écoute de la « Valse des flocons de neige » et "
                 "une activité corporelle ou vocale : objectifs, déroulement, vocabulaire et évaluation. <i>(6 points)</i>"),
    ('fin',)]))

# ════════════════════════════ ANGLAIS ════════════════════════════
SUJETS.append(b5(N, 'anglais', 'Anglais', None,
    [('Partie 1 – Compréhension', '8 points'), ('Partie 2 – Étude de la langue', '6 points'),
     ('Partie 3 – Didactique et expression', '6 points')],
    [('h', 'Arriving in London'),
     ('intro', "Captain Crewe, a British officer serving in India, has brought his seven-year-old daughter Sara to London, "
               "where she is to stay at a boarding school while he goes back to India."),
     ('texte', T['little_princess'], 'Frances Hodgson Burnett, <i>A Little Princess</i>, Chapter I, “Sara”, 1905.', [
         ('thoroughfares', 'main roads.'), ('Lascars', 'sailors from India working on British ships.'),
         ('queer', 'here, strange, odd.')]),
    ('h', 'Partie 1 – Compréhension (8 points)'),
    ('p', "Answer in English, using your own words unless you are asked to quote."),
    ('q', '1.', "Where and when does the scene take place? Describe the atmosphere with two quotations. <i>(2 points)</i>"),
    ('q', '2.', "Where do Sara and her father come from? What contrasts does Sara notice between her old life and London? "
                "<i>(2 points)</i>"),
    ('q', '3.', "In what way is Sara different from other children of her age? <i>(2 points)</i>"),
    ('q', '4.', "What is “the place”? How do Sara and her father feel about their arrival there? Justify with the text. <i>(2 points)</i>"),
    ('h', 'Partie 2 – Étude de la langue (6 points)'),
    ('q', '1.', "“the voyage she had just made from Bombay” ({l:the voyage she had just made}): name the tense and explain its use. "
                "<i>(2 points)</i>"),
    ('q', '2.', "“an odd-looking little girl sat in a cab with her father and was driven rather slowly” ({l:an odd-looking little girl}): "
                "identify the voice of “was driven” and rewrite the clause in the active voice. <i>(2 points)</i>"),
    ('q', '3.', "Translate into French from “She was such a little girl” to “a long, long time” "
                "({ll:She was such a little girl|a long, long time}). <i>(2 points)</i>"),
    ('h', 'Partie 3 – Didactique et expression (6 points)'),
    ('q', '1.', "Rédiger en anglais (100 mots environ) un court texte décrivant votre arrivée dans un lieu nouveau, en hiver. "
                "<i>(3 points)</i>"),
    ('q', '2.', "Proposer, en français, une activité de compréhension orale pour une classe de CM1 à partir d’un court récit "
                "d’arrivée dans une nouvelle école : objectifs langagiers, supports et déroulement. <i>(3 points)</i>"),
    ('fin',)]))

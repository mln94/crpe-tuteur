# Challenge de janvier 2027 — sujets CRPE Bac + 5, niveau difficile.
from commun import T, b5

N = 'difficile'
SUJETS = []
EX_FR = [('I. Étude de la langue', '8 points'), ('II. Lexique et compréhension lexicale', '3 points'),
         ('III. Réflexion et développement', '9 points')]
EX_APP = [('Partie 1 – Connaissances', '8 points'), ('Partie 2 – Analyse de documents pédagogiques', '6 points'),
          ('Partie 3 – Conception d’une séquence', '6 points')]

# ════════════════════════════ FRANÇAIS ════════════════════════════
SUJETS.append(b5(N, 'francais', 'Francais', None, EX_FR, [
    ('intro', "Le soir de Noël 1823, à Montfermeil, la petite Cosette, huit ans, maltraitée par les Thénardier qui l’hébergent, "
              "est envoyée seule, en pleine nuit, chercher de l’eau à une source située dans un bois, à la sortie du village."),
    ('texte', T['cosette'], 'Victor Hugo, <i>Les Misérables</i>, deuxième partie, « Cosette », livre troisième, chapitre V, '
                            '« La petite toute seule », 1862.', [
        ('bise', 'vent froid et sec venu du nord ou du nord-est.'),
        ('fuligineuse', 'qui a la couleur de la suie ; obscure.'),
        ('chimérique', 'imaginaire, qui n’existe que dans l’esprit.'),
        ('apocalypses', 'ici, visions terrifiantes de fin du monde.')]),
    ('saut',),
    ('h', 'I. Étude de la langue (8 points)'),
    ('q', '1.', "Le premier paragraphe est au passé ; le deuxième ({ll:L’obscurité est vertigineuse|dans un enfant}) est au "
                "présent. Identifier la valeur de ce présent et expliquer le changement de point de vue qu’il signale. "
                "<i>(2 points)</i>"),
    ('q', '2.', "Donner la nature et la fonction des mots ou groupes de mots soulignés. <i>(2 points)</i>"),
    ('citation', "a) « Les hautes herbes fourmillaient <u>sous la bise</u> » ({l:Les hautes herbes fourmillaient})<br/>"
                 "b) « <u>Ombres et arbres</u>, deux épaisseurs redoutables. » ({l:Ombres et arbres})<br/>"
                 "c) « Il faut <u>à l’homme</u> de la clarté. » ({l:Il faut à l’homme})<br/>"
                 "d) « Son œil était devenu <u>farouche</u>. » ({l:Son œil était devenu})"),
    ('q', '3.', "« Ombres et arbres, deux épaisseurs redoutables. » ({l:Ombres et arbres}) : caractériser la construction de cette "
                "phrase et l’effet produit. Relever une autre phrase du texte construite de la même manière. <i>(1,5 point)</i>"),
    ('q', '4.', "Analyser la phrase suivante (propositions, nature, fonction des subordonnées) et préciser le mode et la valeur de "
                "« tressaille » et « sente ». <i>(1,5 point)</i>"),
    ('citation', "« Pas de hardiesse qui ne tressaille et qui ne sente le voisinage de l’angoisse. » ({l:Pas de hardiesse})"),
    ('q', '5.', "Un élève de CM2 écrit : « Cosette marchait dans la forêt, les ronce et les arbres lui faisait peur, elle avait "
                "froid et elle tremblaient. » Classer les erreurs, en formulant une hypothèse sur leur origine, et proposer une "
                "démarche de remédiation. <i>(1 point)</i>"),
    ('h', 'II. Lexique et compréhension lexicale (3 points)'),
    ('q', '1.', "Relever deux comparaisons et une personnification dans le premier paragraphe et analyser leur effet. "
                "<i>(1 point)</i>"),
    ('q', '2.', "« Les forêts sont des apocalypses » ({l:Les forêts sont des apocalypses}) : identifier la figure de style et "
                "l’expliquer. <i>(1 point)</i>"),
    ('q', '3.', "Analyser la formation des mots « inexprimablement » ({l:inexprimablement sinistre}) et « insaisissable » "
                "({l:insaisissable}). <i>(1 point)</i>"),
    ('h', 'III. Réflexion et développement (9 points)'),
    ('p', "Victor Hugo écrit que la « pénétration des ténèbres est inexprimablement sinistre dans un enfant ». En vous appuyant "
          "sur ce texte, sur vos lectures et sur vos connaissances, vous vous demanderez quelle place la littérature de jeunesse "
          "peut faire à la peur, et en quoi la lecture de récits effrayants peut aider les enfants à grandir."),
    ('p', "Votre réponse prendra la forme d’un développement rédigé et structuré. La qualité de la langue sera prise en compte."),
    ('fin',)]))

# ════════════════════════════ MATHÉMATIQUES ════════════════════════════
SUJETS.append(b5(N, 'maths', 'Maths', None,
    [('Exercice 1 – La patinoire', '5 points'), ('Exercice 2 – Arithmétique', '4 points'),
     ('Exercice 3 – Géométrie', '5 points'), ('Exercice 4 – Statistiques et probabilités', '3 points'),
     ('Exercice 5 – Analyse de productions d’élèves', '3 points')],
    [('h', 'Exercice 1 – La patinoire (5 points)'),
     ('p', "Une commune installe une patinoire rectangulaire contre le mur d’un gymnase. Les trois autres côtés sont fermés par "
           "60 m de barrières. On note <i>x</i> la longueur, en mètres, de chacun des deux côtés perpendiculaires au mur."),
     ('q', '1.', "Quelles sont les valeurs possibles de <i>x</i> ? Exprimer en fonction de <i>x</i> la longueur du côté parallèle au mur."),
     ('q', '2.', "Montrer que l’aire de la patinoire est <i>A</i>(<i>x</i>) = 60<i>x</i> − 2<i>x</i>²."),
     ('q', '3.', "Calculer <i>A</i>(10), <i>A</i>(15) et <i>A</i>(20)."),
     ('q', '4.', "Montrer que, pour tout <i>x</i>, <i>A</i>(<i>x</i>) = 450 − 2(<i>x</i> − 15)². En déduire la valeur de <i>x</i> "
                 "pour laquelle l’aire est maximale et les dimensions de la patinoire correspondante."),
     ('q', '5.', "Déterminer les valeurs de <i>x</i> pour lesquelles l’aire est égale à 400 m²."),
     ('h', 'Exercice 2 – Arithmétique (4 points)'),
     ('q', '1.', "Calculer 1 + 3, 1 + 3 + 5, 1 + 3 + 5 + 7. Quelle conjecture peut-on formuler sur la somme des <i>n</i> premiers "
                 "nombres impairs ?"),
     ('q', '2.', "Démontrer cette conjecture, par exemple à l’aide d’une représentation géométrique ou d’un calcul."),
     ('q', '3.', "Décomposer 2 025 en produit de facteurs premiers. En déduire que 2 025 est un carré parfait, puis combien de "
                 "nombres impairs consécutifs, à partir de 1, ont pour somme 2 025."),
     ('q', '4.', "Combien le nombre 2 025 a-t-il de diviseurs ? Justifier."),
     ('h', 'Exercice 3 – Géométrie (5 points)'),
     ('p', "ABC est un triangle tel que AB = 7,5 cm, AC = 10 cm et BC = 12,5 cm. M est le point du segment [AB] tel que AM = 3 cm ; "
           "la parallèle à (BC) passant par M coupe [AC] en N."),
     ('q', '1.', "Démontrer que le triangle ABC est rectangle et préciser en quel sommet."),
     ('q', '2.', "Calculer les longueurs AN et MN."),
     ('q', '3.', "Calculer l’aire du trapèze MNCB."),
     ('q', '4.', "Calculer la mesure de l’angle ABC, arrondie au degré."),
     ('q', '5.', "Soit H le pied de la hauteur issue de A dans le triangle ABC. Calculer AH."),
     ('h', 'Exercice 4 – Statistiques et probabilités (3 points)'),
     ('p', "Dans une école de 250 élèves, 40 % des élèves pratiquent le ski. Parmi les skieurs, 30 % pratiquent aussi le patinage ; "
           "parmi les non-skieurs, 10 % pratiquent le patinage."),
     ('q', '1.', "Construire un tableau à double entrée donnant les effectifs."),
     ('q', '2.', "On choisit un élève au hasard. Calculer la probabilité qu’il pratique le patinage."),
     ('q', '3.', "On choisit au hasard un élève qui pratique le patinage. Calculer la probabilité qu’il pratique aussi le ski."),
     ('h', 'Exercice 5 – Analyse de productions d’élèves (3 points)'),
     ('p', "En CM2, on demande de ranger dans l’ordre croissant les nombres 3,4 ; 3,25 ; 3,125 ; 3,07 ; 3,9. Deux élèves répondent :"),
     ('p', "<b>Élève A :</b> 3,4 &lt; 3,07 &lt; 3,9 &lt; 3,25 &lt; 3,125<br/><b>Élève B :</b> 3,125 &lt; 3,07 &lt; 3,25 &lt; 3,4 &lt; 3,9"),
     ('q', '1.', "Donner le rangement correct. <i>(0,5 point)</i>"),
     ('q', '2.', "Analyser l’erreur de chaque élève en formulant une hypothèse sur la règle implicite qu’il applique. "
                 "<i>(1,5 point)</i>"),
     ('q', '3.', "Proposer deux activités ou supports permettant de faire évoluer ces conceptions. <i>(1 point)</i>"),
     ('fin',)]))

# ════════════════════════════ HISTOIRE-GÉOGRAPHIE ════════════════════════════
SUJETS.append(b5(N, 'histoire-geographie', 'Histoire-Geographie', 'histoire et géographie', EX_APP, [
    ('h', 'Partie 1 – Connaissances : l’école de la République (8 points)'),
    ('p', "<b>Document 1 — Loi du 16 juin 1881 établissant la gratuité absolue de l’enseignement primaire dans les écoles "
          "publiques, article 1er</b>"),
    ('citation', "« Il ne sera plus perçu de rétribution scolaire dans les écoles primaires publiques, ni dans les salles d’asile "
                 "publiques. […] »"),
    ('p', "<b>Document 2 — Loi du 28 mars 1882 sur l’enseignement primaire obligatoire, article 4 (extrait)</b>"),
    ('citation', "« L’instruction primaire est obligatoire pour les enfants des deux sexes âgés de six ans révolus à treize ans "
                 "révolus ; elle peut être donnée soit dans les établissements d’instruction primaire ou secondaire, soit dans les "
                 "écoles publiques ou libres, soit dans les familles, par le père de famille lui-même ou par toute personne qu’il "
                 "aura choisie. »"),
    ('q', '1.1', "Présenter les documents 1 et 2 dans leur contexte : qui est à l’origine de ces lois et quels objectifs "
                 "politiques poursuit la III<super>e</super> République ? <i>(3 points)</i>"),
    ('q', '1.2', "Le document 2 rend-il l’école obligatoire ? Justifier en distinguant instruction et scolarisation. "
                 "<i>(2 points)</i>"),
    ('q', '1.3', "Expliquer la laïcisation de l’enseignement public par les lois de 1882 et de 1886, et préciser ce qu’apporte "
                 "ensuite la loi de 1905. <i>(3 points)</i>"),
    ('h', 'Partie 2 – Analyse de documents pédagogiques (6 points)'),
    ('p', "<b>Document 3 — Questionnaire proposé à des élèves de CM2 par un manuel (reproduit et simplifié)</b>"),
    ('liste', ["1. Qui a rendu l’école obligatoire ?", "2. En quelle année ?", "3. Recopie la phrase du texte qui le dit.",
               "4. Est-ce que tu aimerais aller à l’école en 1882 ?"]),
    ('q', '2.1', "Analyser ce questionnaire : quelles compétences mobilise-t-il ? Quelles sont ses limites pour l’étude d’un "
                 "document historique ? <i>(3 points)</i>"),
    ('q', '2.2', "Proposer une nouvelle série de questions conduisant les élèves à présenter le document 2, à le comprendre et à "
                 "en mesurer la portée. <i>(3 points)</i>"),
    ('h', 'Partie 3 – Conception d’une séquence (6 points)'),
    ('q', '3.1', "Le programme de CM2 comprend le thème « Vers une France républicaine : la II<super>e</super> République "
                 "(1848-1852) et la III<super>e</super> République de 1870 à 1914 ». Concevoir une séquence de trois à quatre "
                 "séances sur l’école de la République sous Jules Ferry : objectifs, documents (textes, photographies de classe, "
                 "cahier d’écolier), activités, place d’une éventuelle visite (musée de l’école) et évaluation. <i>(6 points)</i>"),
    ('fin',)]))

# ════════════════════════════ EMC ════════════════════════════
SUJETS.append(b5(N, 'emc', 'EMC', 'enseignement moral et civique', EX_APP, [
    ('h', 'Partie 1 – Connaissances : s’informer dans une démocratie (8 points)'),
    ('p', "<b>Document 1 — Déclaration des droits de l’homme et du citoyen du 26 août 1789, article 11</b>"),
    ('citation', "« La libre communication des pensées et des opinions est un des droits les plus précieux de l’Homme : tout "
                 "citoyen peut donc parler, écrire, imprimer librement, sauf à répondre de l’abus de cette liberté dans les cas "
                 "déterminés par la loi. »"),
    ('q', '1.1', "Expliquer en quoi la liberté de la presse est une condition du fonctionnement de la démocratie. Citer la grande "
                 "loi française qui l’organise. <i>(2,5 points)</i>"),
    ('q', '1.2', "Définir les notions de source, d’information vérifiée, de rumeur et de « fausse information » (infox). "
                 "<i>(2,5 points)</i>"),
    ('q', '1.3', "Montrer que les réseaux sociaux transforment la circulation de l’information, et présenter deux réflexes à "
                 "transmettre aux élèves pour vérifier une information. <i>(3 points)</i>"),
    ('h', 'Partie 2 – Analyse de documents pédagogiques (6 points)'),
    ('p', "<b>Document 2 — Message circulant entre élèves de CM2 (rédigé pour ce sujet)</b>"),
    ('citation', "« URGENT !!! Le ministre a décidé que les vacances de février sont supprimées cette année. C’est mon cousin qui "
                 "l’a vu sur une vidéo. Partage vite à tout le monde ! »"),
    ('q', '2.1', "Repérer dans ce message les indices qui doivent conduire à douter de sa fiabilité. <i>(3 points)</i>"),
    ('q', '2.2', "Expliquer comment ce message peut devenir le point de départ d’une activité d’éducation aux médias et à "
                 "l’information en classe. <i>(3 points)</i>"),
    ('h', 'Partie 3 – Conception d’une séquence (6 points)'),
    ('q', '3.1', "Concevoir une séquence de cycle 3 de trois séances intitulée « Vrai ou faux ? Apprendre à vérifier une "
                 "information » : objectifs, supports, déroulement de chaque séance, production finale (par exemple un journal de "
                 "classe) et évaluation. <i>(6 points)</i>"),
    ('fin',)]))

# ════════════════════════════ SCIENCES ET TECHNOLOGIE ════════════════════════════
SUJETS.append(b5(N, 'sciences-technologie', 'Sciences-Technologie', 'sciences et technologie', EX_APP, [
    ('h', 'Partie 1 – Connaissances : la Lune et le ciel d’hiver (8 points)'),
    ('q', '1.1', "Expliquer l’origine des phases de la Lune. Pourquoi la Lune nous présente-t-elle toujours la même face ? "
                 "<i>(3 points)</i>"),
    ('q', '1.2', "Les phases de la Lune se répètent tous les 29,5 jours environ. Combien de pleines lunes peut-on observer au "
                 "maximum en une année ? Justifier. <i>(1,5 point)</i>"),
    ('q', '1.3', "À quelle condition une éclipse de Lune se produit-elle ? Pourquoi n’y en a-t-il pas à chaque pleine lune ? "
                 "<i>(2 points)</i>"),
    ('q', '1.4', "Expliquer pourquoi les nuits d’hiver sont plus longues que celles d’été en France métropolitaine. "
                 "<i>(1,5 point)</i>"),
    ('h', 'Partie 2 – Analyse de documents pédagogiques (6 points)'),
    ('p', "<b>Document 1 — Explications d’élèves de CM2 à la question « Pourquoi voit-on la Lune sous des formes différentes ? » "
          "(recopiées)</b>"),
    ('liste', ["Nour : « C’est l’ombre de la Terre qui cache une partie de la Lune. »",
               "Hugo : « Ce sont les nuages qui la cachent. »",
               "Clara : « La Lune est éclairée par le Soleil, et on ne voit pas toujours la partie éclairée de la même façon. »"]),
    ('q', '2.1', "Analyser ces explications et identifier la conception erronée la plus répandue chez les élèves comme chez les "
                 "adultes. <i>(3 points)</i>"),
    ('q', '2.2', "Proposer un argument d’observation permettant de réfuter l’explication de Nour. <i>(3 points)</i>"),
    ('h', 'Partie 3 – Conception d’une séquence (6 points)'),
    ('q', '3.1', "Concevoir une séquence de cycle 3 sur les phases de la Lune associant observation du ciel sur un mois, "
                 "modélisation (lampe, balle, élève observateur) et trace écrite. Préciser les objectifs, les étapes, les limites "
                 "du modèle et l’évaluation. <i>(6 points)</i>"),
    ('fin',)]))

# ════════════════════════════ ARTS ════════════════════════════
SUJETS.append(b5(N, 'arts', 'Arts', 'arts', EX_APP, [
    ('h', 'Partie 1 – Connaissances (8 points)'),
    ('p', "<b>Document 1 —</b> Caspar David FRIEDRICH (1774-1840), <i>La Mer de glace</i>, 1823-1824, huile sur toile, Hambourg, "
          "Hamburger Kunsthalle."),
    ('p', "<i>Description (reproduction non fournie) : au premier plan, un amoncellement de plaques de glace brisées, dressées "
          "en pointes vers le ciel ; à droite, presque engloutie, la poupe d’un navire écrasé par les glaces. Au loin, d’autres "
          "blocs de glace sous un ciel pâle et froid ; aucune présence humaine.</i>"),
    ('p', "<b>Document 2 —</b> Franz SCHUBERT (1797-1828), <i>Le Voyage d’hiver</i> (<i>Winterreise</i>), cycle de vingt-quatre "
          "lieder pour voix et piano sur des poèmes de Wilhelm Müller, composé en 1827."),
    ('q', '1.1', "Analyser la composition et les choix plastiques de Friedrich. En quoi cette œuvre relève-t-elle du romantisme et "
                 "de l’esthétique du sublime ? <i>(4 points)</i>"),
    ('q', '1.2', "Qu’est-ce qu’un lied ? Montrer, à partir du titre et du sujet du <i>Voyage d’hiver</i>, ce que Schubert partage "
                 "avec Friedrich. <i>(4 points)</i>"),
    ('h', 'Partie 2 – Analyse de documents pédagogiques (6 points)'),
    ('p', "<b>Document 3 — Productions d’élèves de CM2 (décrites)</b>"),
    ('p', "Consigne donnée : « Représentez un paysage d’hiver qui fait peur, sans dessiner de personnage. » Production 1 : un paysage "
          "enneigé avec un bonhomme de neige souriant. Production 2 : de grandes formes noires et pointues collées sur un fond gris, "
          "avec une minuscule maison en bas de la feuille. Production 3 : un arbre nu dessiné au centre, au crayon, très petit."),
    ('q', '2.1', "Analyser ces productions au regard de la consigne : quels choix plastiques produisent un effet, lesquels "
                 "n’en produisent pas ? <i>(3 points)</i>"),
    ('q', '2.2', "Proposer des questions pour un temps de verbalisation collective, puis une relance permettant aux élèves des "
                 "productions 1 et 3 de reprendre leur travail. <i>(3 points)</i>"),
    ('h', 'Partie 3 – Conception d’une séquence (6 points)'),
    ('q', '3.1', "Concevoir une séquence d’arts de cycle 3 intitulée « Le paysage qui nous dépasse », articulant pratique "
                 "plastique, écoute musicale et rencontre avec les œuvres des documents 1 et 2 : objectifs, séances, compétences "
                 "travaillées et évaluation. <i>(6 points)</i>"),
    ('fin',)]))

# ════════════════════════════ ANGLAIS ════════════════════════════
SUJETS.append(b5(N, 'anglais', 'Anglais', None,
    [('Partie 1 – Compréhension', '8 points'), ('Partie 2 – Étude de la langue', '6 points'),
     ('Partie 3 – Didactique et expression', '6 points')],
    [('h', 'Leaving Gateshead'),
     ('intro', "Jane Eyre, an orphan aged ten, has been brought up unkindly by her aunt, Mrs Reed, at Gateshead Hall. Mrs Reed is "
               "now sending her away to Lowood, a charity school. Bessie is the Reeds’ nursemaid, the only person who has shown "
               "Jane some kindness."),
    ('texte', T['jane_eyre'], 'Charlotte Brontë, <i>Jane Eyre</i>, Chapter V, 1847.', [
        ('closet', 'small room.'), ('crib', 'small bed.'), ('pelisse', 'long cloak worn by women and children.'),
        ('foe', 'enemy.'), ('corded', 'tied with cords.')]),
    ('h', 'Partie 1 – Compréhension (8 points)'),
    ('p', "Answer in English, using your own words unless you are asked to quote."),
    ('q', '1.', "When and how does Jane leave Gateshead? Give precise details from the text. <i>(2 points)</i>"),
    ('q', '2.', "How does Bessie take care of Jane on this last morning? <i>(2 points)</i>"),
    ('q', '3.', "Explain Jane’s attitude towards Mrs Reed. Why does she refuse to say goodbye? <i>(2 points)</i>"),
    ('q', '4.', "Show how the description of the setting reflects Jane’s situation and feelings. <i>(2 points)</i>"),
    ('h', 'Partie 2 – Étude de la langue (6 points)'),
    ('q', '1.', "“I had risen half-an-hour before her entrance” ({l:I had risen half-an-hour}): identify the tense and explain its "
                "use. <i>(1,5 point)</i>"),
    ('q', '2.', "“I was to leave Gateshead that day” ({l:I was to leave Gateshead}): explain the meaning of “was to” and give a "
                "French equivalent. <i>(1,5 point)</i>"),
    ('q', '3.', "“Raw and chill was the winter morning” ({l:Raw and chill was}): describe the word order and its effect. "
                "<i>(1 point)</i>"),
    ('q', '4.', "Translate into French from “The moon was set” to “as I hastened down the drive” "
                "({ll:The moon was set|hastened down the drive}). <i>(2 points)</i>"),
    ('h', 'Partie 3 – Didactique et expression (6 points)'),
    ('q', '1.', "Rédiger en anglais (120 mots environ) la lettre que Jane pourrait écrire à Bessie après son premier mois à "
                "Lowood. <i>(3 points)</i>"),
    ('q', '2.', "Proposer, en français, une séquence de trois séances pour une classe de CM2 sur le thème « Saying goodbye and "
                "hello: a new school », en précisant les objectifs langagiers et culturels, les supports et l’évaluation. "
                "<i>(3 points)</i>"),
    ('fin',)]))

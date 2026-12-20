# Challenge de janvier 2027 — sujets CRPE Bac + 3, niveau difficile.
from commun import T, b3

N = 'difficile'
SUJETS = []

# ════════════════════════════ FRANÇAIS ════════════════════════════
SUJETS.append(b3(N, 'francais', 'Francais', None, None,
    [('A.1 – Étude de la langue (grammaire, conjugaison, orthographe)', '6 points'),
     ('A.2 – Lexique et compréhension lexicale', '4 points'),
     ('A.3 – Expression écrite (réflexion suscitée par le texte)', '10 points')],
    [('intro', "Daniel Eyssette, que l’on surnomme « le petit Chose », est encore adolescent. Sa famille étant ruinée, il doit gagner sa vie : "
               "il vient d’être nommé maître d’étude, c’est-à-dire surveillant chargé d’encadrer le travail des élèves, au collège "
               "de Sarlande, une petite ville des Cévennes."),
     ('texte', T['petit_chose'], 'Alphonse Daudet, <i>Le Petit Chose</i>, première partie, chapitre V, « Gagne ta vie », 1868.', [
         ('tramontane', 'vent froid et violent venu du nord-ouest, dans le Languedoc et le Roussillon.'),
         ('diligence, impériale', 'voiture à chevaux qui transportait des voyageurs ; partie supérieure de cette voiture, où l’on pouvait voyager.'),
         ('coing', 'fruit jaune du cognassier.'),
         ('litanies', 'prières formées d’une longue suite d’invocations.')]),
     ('saut',),
     ('h', 'A.1 – Étude de la langue (6 points)'),
     ('q', '1.', "Délimiter les propositions qui composent la phrase suivante. Donner la nature de chacune et, pour les subordonnées, "
                 "leur fonction. Quelle est la nature et la fonction du groupe « après m’avoir fait traverser deux ou trois larges rues "
                 "silencieuses » ? <i>(1,5 point)</i>"),
     ('citation', "« Le collège n’était pas loin de la place ; après m’avoir fait traverser deux ou trois larges rues silencieuses, "
                  "l’homme qui portait ma malle s’arrêta devant une grande maison, où tout semblait mort depuis des années. » "
                  "({l:Le collège n’était pas loin})"),
     ('q', '2.', "Identifier le mode et le temps des formes verbales soulignées, puis justifier leur emploi. <i>(1,5 point)</i>"),
     ('citation', "a) « quoiqu’on <u>fût</u> au printemps » ({l:quoiqu’on fût au printemps})<br/>"
                  "b) « On me <u>mènerait</u> chez lui dès que la prière du soir <u>serait terminée</u>. » ({l:On me mènerait chez lui})"),
     ('q', '3.', "Donner la nature et la fonction des éléments soulignés. <i>(1,5 point)</i>"),
     ('citation', "a) « Le marteau retomba <u>lourdement</u> » ({l:Le marteau retomba})<br/>"
                  "b) « Il me prenait <u>pour un élève</u> » ({l:Il me prenait pour un élève})<br/>"
                  "c) « une petite femme maigre, souffreteuse, <u>jaune comme un coing</u> » ({l:une petite femme maigre})<br/>"
                  "d) « me dévisageant <u>du coin de l’œil</u> » ({l:me dévisageant du coin})"),
     ('q', '4.', "Réécrire au présent de l’indicatif le passage suivant, en effectuant toutes les modifications nécessaires : "
                 "« J’attendis un moment sous le porche, dans l’ombre. L’homme posa sa malle par terre, je le payai, et il s’en alla "
                 "bien vite… Derrière lui, l’énorme porte se referma lourdement » ({ll:J’attendis un moment|se referma lourdement}). "
                 "<i>(1,5 point)</i>"),
     ('h', 'A.2 – Lexique et compréhension lexicale (4 points)'),
     ('q', '1.', "« Quand le soleil y donne, c’est une fournaise ; quand la tramontane souffle, une glacière… » ({l:Quand le soleil y donne}) : "
                 "expliquer le sens des mots « fournaise » et « glacière » dans ce contexte et nommer les procédés employés. "
                 "<i>(1 point)</i>"),
     ('q', '2.', "Expliquer l’expression « maître d’étude ». Le mot « étude » est polysémique : donner trois autres sens de ce mot, "
                 "chacun illustré par une phrase. <i>(1 point)</i>"),
     ('q', '3.', "Le narrateur se désigne tantôt par « je », tantôt par « le petit Chose » ({l:le petit Chose, perché}). Expliquer "
                 "l’effet produit par ce changement. <i>(1 point)</i>"),
     ('q', '4.', "Relever deux procédés d’écriture (répétitions, ponctuation, choix du lexique…) par lesquels le texte suggère "
                 "l’inquiétude du personnage à son arrivée, et analyser leur effet. <i>(1 point)</i>"),
     ('h', 'A.3 – Expression écrite (10 points)'),
     ('p', "Le jeune maître d’étude est pris pour un élève et devient aussitôt l’objet de moqueries. En vous appuyant sur ce texte, "
           "sur vos lectures et sur votre expérience, vous vous demanderez sur quoi repose l’autorité de l’enseignant, et si elle "
           "peut se construire indépendamment de l’apparence et du statut."),
     ('p', "Vous rédigerez un texte argumenté et structuré d’une quarantaine de lignes. La qualité de la langue (syntaxe, "
           "orthographe, lexique) sera prise en compte dans l’évaluation."),
     ('fin',)]))

# ════════════════════════════ MATHÉMATIQUES ════════════════════════════
SUJETS.append(b3(N, 'maths', 'Maths', None, None,
    [('Exercice 1 – Températures de janvier', '4 points'), ('Exercice 2 – Location de skis', '5 points'),
     ('Exercice 3 – Le bonhomme de neige', '4 points'), ('Exercice 4 – Nombres consécutifs', '3 points'),
     ('Exercice 5 – Vrai ou faux', '4 points')],
    [('h', 'Exercice 1 – Températures de janvier (4 points)'),
     ('p', "Une classe a relevé chaque matin, pendant dix jours de janvier, la température extérieure (en °C) :"),
     ('table', [['Jour', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10'],
                ['Température (°C)', '−4', '−2', '1', '3', '−1', '0', '2', '−3', '5', '−1']],
      [3.6, 1.2, 1.2, 1.2, 1.2, 1.2, 1.2, 1.2, 1.2, 1.2, 1.2]),
     ('q', '1.', "Calculer la température moyenne de cette série."),
     ('q', '2.', "Déterminer la médiane et l’étendue de cette série."),
     ('q', '3.', "Pendant quel pourcentage des jours relevés la température a-t-elle été strictement négative ?"),
     ('q', '4.', "On ajoute un onzième relevé. Quelle doit être sa valeur pour que la moyenne des onze relevés soit égale à 0,5 °C ?"),
     ('h', 'Exercice 2 – Location de skis (5 points)'),
     ('p', "Un magasin propose trois tarifs de location de skis :"),
     ('liste', ["tarif A : 18 € par jour ;", "tarif B : une carte de 40 €, puis 10 € par jour ;",
                "tarif C : un forfait de 150 € pour toute la saison, quel que soit le nombre de jours."]),
     ('q', '1.', "Calculer le prix payé avec chacun des trois tarifs pour 4 jours, puis pour 12 jours de location."),
     ('q', '2.', "On note <i>x</i> le nombre de jours de location. Exprimer en fonction de <i>x</i> les prix <i>a</i>(<i>x</i>) et "
                 "<i>b</i>(<i>x</i>) payés avec les tarifs A et B. Quelle est la nature de chacune de ces fonctions ?"),
     ('q', '3.', "Résoudre l’équation <i>a</i>(<i>x</i>) = <i>b</i>(<i>x</i>) et interpréter le résultat."),
     ('q', '4.', "Déterminer, selon le nombre de jours de location, le tarif le plus avantageux. Justifier par des calculs."),
     ('q', '5.', "Dans une représentation graphique des trois tarifs dans un même repère, comment se traduit le tarif C ? "
                 "Comment lire graphiquement la réponse à la question 4 ?"),
     ('h', 'Exercice 3 – Le bonhomme de neige (4 points)'),
     ('p', "Des élèves construisent un bonhomme de neige formé de deux boules assimilées à des sphères : la plus grande a un rayon de "
           "30 cm, la plus petite un rayon de 20 cm. On rappelle que le volume d’une boule de rayon <i>r</i> est (4/3) × π × <i>r</i>³."),
     ('q', '1.', "On suppose que la petite boule est posée sur la grande, les deux boules se touchant en un seul point situé sur la "
                 "verticale de leurs centres. Calculer la hauteur du bonhomme de neige."),
     ('q', '2.', "Calculer le volume total de neige utilisé, en litres, arrondi au litre."),
     ('q', '3.', "Un litre de cette neige tassée a une masse de 0,3 kg. Calculer la masse du bonhomme de neige, arrondie au kilogramme."),
     ('q', '4.', "Les élèves veulent construire un second bonhomme de neige en multipliant par 1,5 le rayon de chaque boule. Par quel "
                 "nombre le volume de neige nécessaire est-il multiplié ? Justifier."),
     ('h', 'Exercice 4 – Nombres consécutifs (3 points)'),
     ('q', '1.', "Démontrer que la somme de trois nombres entiers consécutifs est toujours un multiple de 3."),
     ('q', '2.', "Le nombre 2027 peut-il s’écrire comme la somme de trois nombres entiers consécutifs ? Justifier."),
     ('q', '3.', "Le nombre 2027 peut-il s’écrire comme la somme de deux nombres entiers consécutifs ? Si oui, lesquels ? "
                 "Quels nombres entiers peuvent s’écrire comme la somme de deux nombres entiers consécutifs ?"),
     ('h', 'Exercice 5 – Vrai ou faux (4 points)'),
     ('p', "Pour chacune des affirmations suivantes, indiquer si elle est vraie ou fausse, puis justifier. Une réponse non "
           "justifiée ne rapporte aucun point."),
     ('q', '1.', "Augmenter un prix de 10 %, puis baisser le nouveau prix de 10 %, revient à retrouver le prix initial."),
     ('q', '2.', "Pour tout nombre entier naturel <i>n</i>, le nombre (<i>n</i> + 1)² − <i>n</i>² est impair."),
     ('q', '3.', "Tous les rectangles dont la diagonale mesure 10 cm ont une aire de 48 cm²."),
     ('q', '4.', "Le nombre −3² est égal à 9."),
     ('fin',)]))

# ════════════════════════════ HISTOIRE-GÉOGRAPHIE ════════════════════════════
SUJETS.append(b3(N, 'histoire-geographie', 'Histoire-Geographie', 'Histoire-géographie', 'Histoire-géographie',
    [('Partie 1 – Histoire', '10 points'), ('Partie 2 – Géographie', '10 points')],
    [('h', 'Partie 1 – Histoire : seigneurs et paysans au Moyen Âge (10 points)'),
     ('p', "<b>Document 1 — Trace écrite proposée par un enseignant stagiaire à une classe de CM1 (rédigée pour ce sujet)</b>"),
     ('citation', "« Le Moyen Âge commence en 476, avec la fin de l’Empire romain d’Occident, et se termine en 1789, avec la "
                  "Révolution française. À cette époque, les seigneurs vivent dans des châteaux forts construits en pierre dès le "
                  "règne de Charlemagne. Les paysans, tous appelés serfs, sont les esclaves du seigneur. En 1214, le roi Philippe "
                  "Auguste remporte la bataille de Bouvines. Aux XII<super>e</super> et XIII<super>e</super> siècles, on construit de "
                  "grandes cathédrales gothiques comme Notre-Dame de Paris. »"),
     ('p', "<b>Document 2 — Les frères de Limbourg, <i>Les Très Riches Heures du duc de Berry</i>, page du mois de février, vers "
           "1411-1416, enluminure sur parchemin, Chantilly, musée Condé</b>"),
     ('p', "<i>Description (reproduction non fournie) : dans une campagne couverte de neige, des paysans se réchauffent devant le feu "
           "à l’intérieur d’une petite maison dont le mur de façade est ôté pour laisser voir la scène. Dans la cour, une bergerie, "
           "des ruches et un pigeonnier ; un homme coupe du bois, un autre conduit un âne chargé vers un village au loin.</i>"),
     ('q', '1.1', "Le document 1 contient plusieurs erreurs historiques. Les identifier et proposer une rédaction corrigée de ce texte. "
                  "<i>(3 points)</i>"),
     ('q', '1.2', "Expliquer ce qu’est une seigneurie et présenter les relations entre le seigneur et les paysans (protection, "
                  "redevances, corvées, justice). <i>(3 points)</i>"),
     ('q', '1.3', "Définir les termes « vassal », « fief » et « suzerain », et expliquer la cérémonie de l’hommage. <i>(2 points)</i>"),
     ('q', '1.4', "Montrer comment le document 2 pourrait être exploité en CM1 pour étudier la vie des paysans au Moyen Âge, en "
                  "précisant les précautions à prendre avec ce type de source. <i>(2 points)</i>"),
     ('h', 'Partie 2 – Géographie : habiter un espace périurbain (10 points)'),
     ('q', '2.1', "Définir les notions suivantes : « espace périurbain », « étalement urbain », « aire d’attraction d’une ville ». "
                  "<i>(3 points)</i>"),
     ('q', '2.2', "Expliquer les causes de la périurbanisation en France depuis les années 1970, puis ses conséquences sur les "
                  "mobilités, les paysages et l’environnement. <i>(3 points)</i>"),
     ('q', '2.3', "Réaliser un schéma légendé représentant l’organisation d’une aire d’attraction d’une ville (pôle, couronne, "
                  "principaux flux). <i>(2 points)</i>"),
     ('q', '2.4', "Proposer une démarche permettant à des élèves de CM1 de comparer leurs déplacements quotidiens selon le lieu où "
                  "ils habitent : supports, activités et trace écrite. <i>(2 points)</i>"),
     ('fin',)]))

# ════════════════════════════ EMC ════════════════════════════
SUJETS.append(b3(N, 'emc', 'EMC', 'Enseignement moral et civique', 'Enseignement moral et civique',
    [('Partie 1 – La laïcité', '7 points'), ('Partie 2 – La souveraineté du peuple', '6 points'),
     ('Partie 3 – Débattre en classe', '7 points')],
    [('p', "Répondre de façon concise et précise aux questions suivantes."),
     ('h', 'Partie 1 – La laïcité (7 points)'),
     ('p', "<b>Document 1 — Loi du 9 décembre 1905 concernant la séparation des Églises et de l’État (extraits)</b>"),
     ('citation', "Article 1er. La République assure la liberté de conscience. Elle garantit le libre exercice des cultes sous les "
                  "seules restrictions édictées ci-après dans l’intérêt de l’ordre public.<br/>"
                  "Article 2. La République ne reconnaît, ne salarie ni ne subventionne aucun culte. […]"),
     ('p', "<b>Document 2 — Code de l’éducation, article L. 141-5-1 (issu de la loi du 15 mars 2004)</b>"),
     ('citation', "« Dans les écoles, les collèges et les lycées publics, le port de signes ou tenues par lesquels les élèves "
                  "manifestent ostensiblement une appartenance religieuse est interdit. […] »"),
     ('q', '1.1', "À partir du document 1, montrer que la laïcité repose à la fois sur une liberté et sur une séparation. "
                  "<i>(2 points)</i>"),
     ('q', '1.2', "Expliquer pourquoi la neutralité s’impose aux agents du service public, et notamment aux enseignants, alors que "
                  "le document 2 ne vise que certaines manifestations d’appartenance religieuse des élèves. <i>(2,5 points)</i>"),
     ('q', '1.3', "Un élève de CM2 demande : « La laïcité, c’est être contre les religions ? » Rédiger la réponse que l’enseignant "
                  "pourrait lui apporter, dans un langage adapté. <i>(2,5 points)</i>"),
     ('h', 'Partie 2 – La souveraineté du peuple (6 points)'),
     ('p', "<b>Document 3 — Constitution du 4 octobre 1958, article 3 (premier alinéa)</b>"),
     ('citation', "« La souveraineté nationale appartient au peuple qui l’exerce par ses représentants et par la voie du "
                  "référendum. »"),
     ('q', '2.1', "Expliquer le document 3 en distinguant démocratie représentative et démocratie directe. Donner un exemple de "
                  "chacune. <i>(2 points)</i>"),
     ('q', '2.2', "Présenter les caractéristiques du suffrage en France (universel, égal, secret) et préciser les conditions pour "
                  "être électeur aux élections nationales. <i>(2 points)</i>"),
     ('q', '2.3', "Quelle est la différence entre une loi et un règlement intérieur d’école ? Qui les élabore ? <i>(2 points)</i>"),
     ('h', 'Partie 3 – Débattre en classe (7 points)'),
     ('p', "<b>Situation.</b> Dans une classe de CM2, plusieurs élèves se plaignent qu’un camarade soit « toujours choisi en "
           "dernier » pour former les équipes en éducation physique. L’enseignant décide d’organiser un débat réglé."),
     ('q', '3.1', "Qu’est-ce qu’un débat réglé ? Quelles en sont les règles et les finalités en EMC ? <i>(2,5 points)</i>"),
     ('q', '3.2', "Formuler la question soumise au débat et décrire le déroulement de la séance (préparation, rôles, débat, "
                  "synthèse). <i>(2,5 points)</i>"),
     ('q', '3.3', "Comment évaluer ce que les élèves ont appris au cours de ce débat ? <i>(2 points)</i>"),
     ('fin',)]))

# ════════════════════════════ SCIENCES ET TECHNOLOGIE ════════════════════════════
SUJETS.append(b3(N, 'sciences-technologie', 'Sciences-Technologie', 'Sciences et technologie', 'Sciences et technologie',
    [('1 – Énergie : chauffer l’école (physique-chimie)', '7 points'), ('2 – Le corps humain face au froid (sciences de la vie)', '7 points'),
     ('3 – La Terre, les saisons (sciences de la Terre)', '6 points')],
    [('h', '1 – Énergie : chauffer l’école (7 points)'),
     ('q', '1.1', "Un radiateur électrique de puissance 1 500 W fonctionne pendant 6 heures. Calculer l’énergie électrique "
                  "consommée en kilowattheures, puis le coût de cette consommation si le kilowattheure est facturé 0,25 €. "
                  "<i>(2 points)</i>"),
     ('q', '1.2', "Indiquer la conversion d’énergie réalisée par ce radiateur et représenter la chaîne d’énergie correspondante. "
                  "<i>(1,5 point)</i>"),
     ('q', '1.3', "Expliquer pourquoi un double vitrage limite les pertes de chaleur d’une salle de classe. Citer deux autres "
                  "matériaux isolants. <i>(1,5 point)</i>"),
     ('q', '1.4', "Décrire une expérience réalisable en classe permettant de comparer l’efficacité de deux isolants : matériel, "
                  "protocole, variable étudiée, paramètres maintenus constants et résultats attendus. <i>(2 points)</i>"),
     ('h', '2 – Le corps humain face au froid (7 points)'),
     ('q', '2.1', "La température du corps humain reste voisine de 37 °C. Expliquer deux réactions de l’organisme lorsqu’il est "
                  "exposé au froid. <i>(2 points)</i>"),
     ('q', '2.2', "Pourquoi les besoins énergétiques de l’organisme augmentent-ils par temps froid ? D’où provient l’énergie "
                  "utilisée ? <i>(2 points)</i>"),
     ('q', '2.3', "Un élève affirme : « Mon bonnet et mon écharpe me donnent de la chaleur. » Expliquer pourquoi cette conception "
                  "est erronée et proposer une expérience simple pour la faire évoluer. <i>(3 points)</i>"),
     ('h', '3 – La Terre, les saisons (6 points)'),
     ('q', '3.1', "Au début du mois de janvier, la Terre est au plus près du Soleil sur son orbite ; c’est pourtant l’hiver en "
                  "France. Expliquer l’origine des saisons. <i>(2,5 points)</i>"),
     ('q', '3.2', "Expliquer pourquoi, en France, les journées sont plus courtes en hiver qu’en été. <i>(1,5 point)</i>"),
     ('q', '3.3', "Proposer une modélisation permettant à des élèves de cycle 3 de comprendre l’alternance des saisons, en "
                  "précisant les limites du modèle. <i>(2 points)</i>"),
     ('fin',)]))

# ════════════════════════════ ARTS ════════════════════════════
SUJETS.append(b3(N, 'arts', 'Arts', 'Arts', 'Arts',
    [('2.1 – Arts plastiques', '7 points'), ('2.2 – Éducation musicale', '7 points'), ('2.3 – Histoire des arts', '6 points')],
    [('h', '2.1 Arts plastiques – Le blanc, la couleur et l’abstraction (7 points)'),
     ('p', "Kasimir MALEVITCH (1879-1935), <i>Composition suprématiste : blanc sur blanc</i>, 1918, huile sur toile, "
           "79,4 × 79,4 cm, New York, Museum of Modern Art."),
     ('p', "<i>Description (reproduction non fournie) : sur une toile carrée peinte en blanc légèrement chaud, un carré d’un blanc "
           "plus froid, aux contours à peine marqués, est incliné et décalé vers le coin supérieur droit. La touche du pinceau "
           "reste visible.</i>"),
     ('q', 'a.', "En quoi cette œuvre marque-t-elle une rupture avec la représentation figurative ? Analyser les choix plastiques "
                 "de l’artiste (format, cadrage, couleur, matière). <i>(4 points)</i>"),
     ('q', 'b.', "Proposer une situation de pratique plastique pour une classe de cycle 3 sur le thème « Le blanc n’est pas une "
                 "seule couleur » : consigne, contraintes, matériel et questions pour la verbalisation. <i>(3 points)</i>"),
     ('h', '2.2 Éducation musicale (7 points)'),
     ('p', "Claude DEBUSSY (1862-1918), « The Snow is Dancing » (« La neige danse »), quatrième pièce de <i>Children’s Corner</i>, "
           "suite pour piano composée de 1906 à 1908."),
     ('q', 'a.', "Debussy a dédié <i>Children’s Corner</i> à sa fille. Quelles caractéristiques musicales (registre, nuances, "
                 "notes répétées, tempo) peuvent évoquer la neige qui tombe ? <i>(2 points)</i>"),
     ('q', 'b.', "Définir les notions d’ostinato et de nuance, et proposer pour chacune un exercice vocal ou corporel adapté au "
                 "cycle 2. <i>(2 points)</i>"),
     ('q', 'c.', "Concevoir une séance de création sonore en cycle 2 : « Faire neiger la classe » avec la voix, le corps et de petits "
                 "instruments. Préciser objectifs, déroulement et critères de réussite. <i>(3 points)</i>"),
     ('h', '2.3 Histoire des arts (6 points)'),
     ('p', "Utagawa HIROSHIGE (1797-1858), <i>Kambara, la nuit sous la neige</i>, estampe de la série <i>Les Cinquante-trois "
           "Relais du Tōkaidō</i>, vers 1833-1834."),
     ('q', 'a.', "Présenter la technique de l’estampe japonaise et expliquer l’influence de ces estampes sur des artistes européens "
                 "de la seconde moitié du XIX<super>e</super> siècle (le « japonisme »). <i>(3 points)</i>"),
     ('q', 'b.', "Proposer une démarche permettant à des élèves de cycle 3 de comparer cette estampe avec un paysage d’hiver "
                 "occidental de leur choix : questionnement, vocabulaire et trace écrite. <i>(3 points)</i>"),
     ('fin',)]))

# ════════════════════════════ ANGLAIS ════════════════════════════
SUJETS.append(b3(N, 'anglais', 'Anglais', 'Langue vivante : anglais', 'Anglais',
    [('4.1 – Compréhension', '10 points'), ('4.2 – Expression (150 mots environ au total)', '10 points')],
    [('h', 'A Hard Winter'),
     ('intro', "Massachusetts, during the American Civil War (1861-1865). The four March sisters, Meg, Jo, Beth and Amy, are "
               "talking by the fire a few days before Christmas. Their father is serving as an army chaplain."),
     ('texte', T['little_women'], 'Louisa May Alcott, <i>Little Women</i>, Chapter One, “Playing Pilgrims”, 1868.', [
         ('<i>Undine and Sintram</i>', 'two romantic tales by the German writer Friedrich de La Motte Fouqué.'),
         ('Faber’s drawing pencils', 'a famous brand of pencils.'),
         ('fussy', 'too concerned with small details, hard to please.')]),
     ('h', '4.1 – Compréhension (10 points)'),
     ('p', "Answer the following questions in English, using your own words unless you are asked to quote."),
     ('q', '1.', "Why will the March sisters have no presents this Christmas? Give two reasons found in the text. <i>(2 points)</i>"),
     ('q', '2.', "What do Jo, Beth and Amy want to buy with their dollar? What does each choice reveal about their personality? <i>(2 points)</i>"),
     ('q', '3.', "“She didn’t say ‘perhaps never,’ but each silently added it” ({l:She didn’t say}): explain this sentence. "
                 "<i>(1,5 point)</i>"),
     ('q', '4.', "How do Meg and Jo earn money? Quote two expressions showing what they think of their work. <i>(2 points)</i>"),
     ('q', '5.', "Compare the attitudes of Beth and Amy at the beginning of the passage. <i>(1,5 point)</i>"),
     ('q', '6.', "Translate into French from “Nobody spoke for a minute” to “ought to do it gladly” "
                 "({ll:Nobody spoke for a minute|ought to do it gladly}). <i>(1 point)</i>"),
     ('h', '4.2 – Expression (10 points)'),
     ('p', "Answer both questions in English (about 150 words in all)."),
     ('q', '1.', "Meg complains about “teaching those tiresome children”. As a future teacher, write a short answer to Meg "
                 "explaining what you find rewarding in teaching. <i>(5 points)</i>"),
     ('q', '2.', "Describe an activity that would help a year 5 (CM2) class talk in English about New Year’s resolutions. "
                 "Specify the language structures you would teach. <i>(5 points)</i>"),
     ('fin',)]))

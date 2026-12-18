# Sujets d'examens blancs CRPE Bac + 3 (onglet Épreuves de l'app) : niveaux intermédiaire et difficile.
# Textes littéraires authentiques (domaine public) dans textes.json ; images réelles dans Ressources/Examens blancs/images.
import json, os
from figures import thales_triangle

T = json.load(open(os.path.join(os.path.dirname(__file__), 'textes.json'), encoding='utf-8'))

EP1 = 'PREMIÈRE ÉPREUVE D’ADMISSIBILITÉ'
EP2 = 'SECONDE ÉPREUVE D’ADMISSIBILITÉ'
DUREE_FR = 'Durée de l’épreuve : 4 heures (français et mathématiques) · durée indicative de la partie A : 2 heures'
DUREE_MA = 'Durée de l’épreuve : 4 heures (français et mathématiques) · durée indicative de la partie B : 2 heures'
DUREE_D = 'Durée de l’épreuve : 4 heures (trois domaines) · durée indicative pour ce domaine : 1 h 20'
PRES_EP1 = ("La première épreuve d’admissibilité comporte deux parties indépendantes, l’une en français (partie A), l’autre en "
            "mathématiques (partie B). La note finale de l’épreuve est composée d’une note sur 10 pour chaque partie. Une note "
            "inférieure à 2,5 sur 10 à l’une des parties est éliminatoire.")
PRES_EP2 = ("La seconde épreuve d’admissibilité porte sur les domaines suivants : histoire-géographie et enseignement moral et "
            "civique, sciences et technologie, arts, langue vivante. Le candidat répond à des questions dans <b>trois domaines de "
            "son choix</b>. L’épreuve est notée sur 20 points ; chacun des trois domaines choisis compte pour un tiers de la note.")


def fr(niveau, texte, exercices, blocs):
    return dict(bac='3', matiere='Francais', niveau=niveau, epreuve=EP1, domaine='Partie A – Français', duree=DUREE_FR,
                entete='Première épreuve d’admissibilité — Partie A – Français', sans_calculatrice=True,
                presentation=[PRES_EP1, "Ce sujet porte sur la partie A (français). Il prend appui sur un texte de moins de cinq cents mots."],
                exercices=exercices, total='10 points', blocs=[('titre', 'Partie A – Français')] + blocs)


def ma(niveau, exercices, blocs):
    return dict(bac='3', matiere='Maths', niveau=niveau, epreuve=EP1, domaine='Partie B – Mathématiques', duree=DUREE_MA,
                entete='Première épreuve d’admissibilité — Partie B – Mathématiques', sans_calculatrice=True,
                presentation=[PRES_EP1, "Ce sujet porte sur la partie B (mathématiques)."],
                exercices=exercices, total='10 points',
                blocs=[('titre', 'Partie B – Mathématiques'),
                       ('p', "Il sera tenu compte de la clarté des raisonnements et de la qualité de la rédaction dans l’appréciation "
                             "des copies. Pour l’ensemble du sujet, la réponse à chaque question doit être justifiée, sauf mention contraire.")] + blocs)


def dom(matiere, niveau, libelle, entete, pres, exercices, blocs):
    return dict(bac='3', matiere=matiere, niveau=niveau, epreuve=EP2, domaine=f'Domaine – {libelle}', duree=DUREE_D,
                entete=f'Seconde épreuve d’admissibilité — {entete}', presentation=[PRES_EP2] + pres,
                exercices=exercices, total='20 points', blocs=[('titre', f'Domaine – {libelle}')] + blocs)


SUJETS = []

# ════════════════════════════ FRANÇAIS ════════════════════════════
SUJETS.append(fr('intermediaire', T['malot'],
    [('I. Étude de la langue', '3,5 points'), ('II. Lexique et compréhension lexicale', '1,5 point'), ('III. Réflexion et développement', '5 points')], [
    ('intro', "Rémi, enfant trouvé, a été confié par son père adoptif à Vitalis, un vieux musicien ambulant qui parcourt les routes "
              "de France avec un singe, Joli-Cœur, et trois chiens savants, dont Capi. Rémi ne sait pas lire. Lors d’une halte, "
              "Vitalis taille dans une planche une douzaine de petits morceaux de bois carrés."),
    ('texte', T['malot'], 'Hector Malot, <i>Sans famille</i>, première partie, chapitre VII, 1878.', [
        ('tension d’esprit', 'grand effort d’attention.'),
        ('amour-propre', 'sentiment de sa propre valeur, fierté qui fait souffrir d’être humilié.'),
        ('prompte', 'rapide, vive.')]),
    ('saut',),
    ('h', 'I. Étude de la langue (3,5 points)'),
    ('q', '1.', "Identifiez le temps et le mode des verbes soulignés, puis expliquez l’emploi du passé simple et de l’imparfait "
                "dans le récit. <i>(1 point)</i>"),
    ('citation', "Bientôt j’<u>eus</u> mes poches pleines d’une collection de petits morceaux de bois […] ({l:Bientôt j’eus mes poches})<br/>"
                 "Tout d’abord j’<u>avais fait</u> des progrès plus rapides que lui ; mais si j’<u>avais</u> l’intelligence plus prompte […] "
                 "({l:Tout d’abord j’avais fait})<br/>Sur chacun de ces petits morceaux de bois, me dit-il, je <u>creuserai</u> demain […] "
                 "({l:Sur chacun de ces petits morceaux})"),
    ('q', '2.', "Récrivez le passage suivant en remplaçant « je » par « nous » (Rémi parle en son nom et au nom de Capi) et en "
                "mettant les verbes conjugués au présent de l’indicatif. Faites toutes les transformations nécessaires. <i>(1 point)</i>"),
    ('citation', "Je ne le quittais pas des yeux, mais j’avoue que malgré ma tension d’esprit je ne comprenais pas du tout comment avec "
                 "ces petits morceaux de bois il voulait faire un livre. ({l:Je ne le quittais pas})"),
    ('q', '3.', "Indiquez la nature et la fonction des mots ou groupes de mots soulignés. <i>(1 point)</i>"),
    ('citation', "<u>Sur chacun de ces petits morceaux de bois</u>, <u>me</u> dit-il, je creuserai <u>demain</u>, avec la pointe "
                 "de mon couteau, <u>une lettre de l’alphabet</u>. ({l:Sur chacun de ces petits morceaux})"),
    ('q', '4.', "Dans la phrase « mais si j’avais l’intelligence plus prompte, il avait par contre la mémoire plus sûre » "
                "({l:mais si j’avais l’intelligence}), quelle relation logique la conjonction « si » exprime-t-elle ? Justifiez. "
                "<i>(0,5 point)</i>"),
    ('h', 'II. Lexique et compréhension lexicale (1,5 point)'),
    ('q', '1.', "« Plus bête qu’une bête » ({l:Plus bête qu’une bête}) : expliquez le jeu sur les mots dans cette formule de "
                "Vitalis et précisez la classe grammaticale de chacun des deux mots « bête ». <i>(0,5 point)</i>"),
    ('q', '2.', "Expliquez le sens du mot « piqua » dans la phrase « Cela me piqua si bien, que je m’appliquai de tout cœur » "
                "({l:Cela me piqua si bien}). Est-il employé au sens propre ou au sens figuré ? <i>(0,5 point)</i>"),
    ('q', '3.', "Analysez la formation du verbe « reconnaître » ({l:de manière à les reconnaître}) et donnez deux mots de la même "
                "famille. <i>(0,5 point)</i>"),
    ('h', 'III. Réflexion et développement (5 points)'),
    ('p', "<b>Faut-il rendre l’apprentissage ludique pour donner aux élèves l’envie d’apprendre ?</b>"),
    ('p', "Votre réponse prendra appui sur le texte d’Hector Malot, vos lectures, votre culture, vos connaissances et expériences "
          "personnelles. Vous présenterez votre propos (entre 25 et 35 lignes) de façon structurée et argumentée. La rédaction "
          "d’une introduction et d’une conclusion n’est pas attendue."),
    ('fin',)]))

SUJETS.append(fr('difficile', T['hugo'],
    [('I. Étude de la langue', '3,5 points'), ('II. Lexique et compréhension lexicale', '1,5 point'), ('III. Réflexion et développement', '5 points')], [
    ('intro', "Cosette, une enfant de huit ans, a été confiée par sa mère aux Thénardier, aubergistes à Montfermeil, qui la maltraitent. "
              "Un soir de Noël, la Thénardier l’envoie seule, en pleine nuit, chercher un seau d’eau à la source qui se trouve au fond "
              "du bois. L’enfant vient de remplir le seau."),
    ('texte', T['hugo'], 'Victor Hugo, <i>Les Misérables</i>, deuxième partie (« Cosette »), livre III, chapitre 5, 1862.', [
        ('fer-blanc', 'tôle d’acier mince et brillante.'),
        ('empourprée', 'colorée de rouge.'),
        ('chétifs', 'maigres, de pauvre apparence.'),
        ('fuligineuse', 'noire comme la suie.'),
        ('chimérique', 'imaginaire, irréelle.'),
        ('échevellements', 'formes échevelées, en désordre (mot forgé par l’auteur).'),
        ('s’amalgamait', 'se mêlait intimement.')]),
    ('saut',),
    ('h', 'I. Étude de la langue (3,5 points)'),
    ('q', '1.', "Identifiez le temps et le mode des verbes soulignés et précisez la valeur de chacun de ces temps dans le texte. "
                "<i>(1 point)</i>"),
    ('citation', "Elle <u>ferma</u> les yeux, puis elle les rouvrit […] ({l:Elle ferma les yeux})<br/>"
                 "Au-dessus de sa tête, le ciel <u>était couvert</u> de vastes nuages noirs […] ({l:Au-dessus de sa tête})<br/>"
                 "L’obscurité <u>est</u> vertigineuse. Il <u>faut</u> à l’homme de la clarté. ({l:L’obscurité est vertigineuse})"),
    ('q', '2.', "« Elle <u>eût</u> bien <u>voulu</u> repartir tout de suite » ({l:Elle eût bien voulu}) : identifiez le temps et "
                "le mode de cette forme verbale, puis récrivez la phrase avec la forme verbale qu’on emploierait aujourd’hui à l’oral. "
                "<i>(0,5 point)</i>"),
    ('q', '3.', "Délimitez les propositions qui composent la phrase suivante. Précisez la nature de chacune et la fonction de la "
                "proposition subordonnée. <i>(1 point)</i>"),
    ('citation', "La planète, en effet, était en ce moment très près de l’horizon et traversait une épaisse couche de brume qui lui "
                 "donnait une rougeur horrible. ({l:La planète, en effet})"),
    ('q', '4.', "Récrivez le passage suivant en remplaçant « Elle » par « Les deux fillettes » et en mettant les verbes au passé "
                "composé. Faites toutes les modifications nécessaires. <i>(1 point)</i>"),
    ('citation', "Elle fut bien forcée de s’asseoir. Elle se laissa tomber sur l’herbe et y demeura accroupie. ({l:Elle fut bien forcée})"),
    ('h', 'II. Lexique et compréhension lexicale (1,5 point)'),
    ('q', '1.', "Relevez, dans le paragraphe qui commence par « Un vent froid soufflait de la plaine » ({ll:Un vent froid soufflait|des étendues lugubres.}), "
                "deux comparaisons. Expliquez l’effet qu’elles produisent sur le lecteur. <i>(0,5 point)</i>"),
    ('q', '2.', "Analysez la formation de l’adverbe « inexprimablement » ({l:inexprimablement sinistre}) et expliquez son sens "
                "dans la phrase. <i>(0,5 point)</i>"),
    ('q', '3.', "« Les forêts sont des apocalypses » ({l:Les forêts sont des apocalypses}) : identifiez la figure de style et "
                "expliquez le sens du mot « apocalypses » dans ce contexte. <i>(0,5 point)</i>"),
    ('h', 'III. Réflexion et développement (5 points)'),
    ('p', "<b>La littérature destinée à la jeunesse doit-elle éviter de faire peur aux enfants ?</b>"),
    ('p', "Votre réponse prendra appui sur le texte de Victor Hugo, vos lectures, votre culture, vos connaissances et expériences "
          "personnelles. Vous présenterez votre propos (entre 25 et 35 lignes) de façon structurée et argumentée. La rédaction "
          "d’une introduction et d’une conclusion n’est pas attendue."),
    ('fin',)]))

# ════════════════════════════ MATHÉMATIQUES ════════════════════════════
SUJETS.append(ma('intermediaire', [
    ('Exercice 1 – Vitesses et échelles', '2 points'), ('Exercice 2 – Probabilités', '2 points'),
    ('Exercice 3 – Géométrie plane', '2 points'), ('Exercice 4 – Vrai ou faux', '2 points'), ('Exercice 5 – Fonctions et tableur', '2 points')], [
    ('h', 'EXERCICE 1 (2 points)'),
    ('p', "Une classe de CM2 prépare une sortie à vélo sur une voie verte."),
    ('q', '1.', "Sur une carte à l’échelle 1/50 000, l’itinéraire mesure 48 cm. Quelle est la longueur réelle de l’itinéraire, en kilomètres ?"),
    ('q', '2.', "Lors d’une sortie d’entraînement, le groupe a parcouru 24 km en 1 h 36 min. Calculer sa vitesse moyenne, en km/h."),
    ('q', '3.', "À cette vitesse moyenne, combien de temps faudrait-il au groupe pour parcourir 33 km ? Donner le résultat en heures et minutes."),
    ('h', 'EXERCICE 2 (2 points)'),
    ('p', "Un sac opaque contient 10 jetons indiscernables au toucher : 5 jetons rouges, 3 jetons verts et 2 jetons bleus. "
          "On tire un jeton au hasard."),
    ('q', '1.', "Quelle est la probabilité de tirer un jeton rouge ? un jeton qui n’est pas bleu ?"),
    ('q', '2.', "On remet le jeton dans le sac, puis on effectue un second tirage. À l’aide d’un arbre ou d’un tableau, calculer la "
                "probabilité d’obtenir deux jetons rouges."),
    ('q', '3.', "On ajoute dans le sac des jetons bleus, et seulement des jetons bleus. Combien faut-il en ajouter pour que la "
                "probabilité de tirer un jeton bleu soit égale à 1/2 ?"),
    ('h', 'EXERCICE 3 (2 points)'),
    ('p', "Sur la figure ci-dessous, le triangle ABC est rectangle en A, avec AB = 4,5 cm et AC = 6 cm. Le point D appartient au "
          "segment [AB] avec AD = 3 cm, le point E appartient au segment [AC] et les droites (DE) et (BC) sont parallèles."),
    ('figure', thales_triangle, 11, 5.2, "triangle ABC rectangle en A (codage de l’angle droit en A) ; A en bas à gauche, B au-dessus de A, "
               "C à droite de A ; D sur [AB], E sur [AC], segment [DE] tracé, parallèle à [BC]. Figure pas à l’échelle."),
    ('q', '1.', "Calculer la longueur BC."),
    ('q', '2.', "Calculer les longueurs AE et DE."),
    ('q', '3.', "Calculer l’aire du triangle ABC et celle du triangle ADE. Par quel nombre l’aire a-t-elle été multipliée ? "
                "Expliquer le lien entre ce nombre et le rapport AD/AB."),
    ('h', 'EXERCICE 4 (2 points)'),
    ('p', "Pour chacune des affirmations suivantes, indiquer si elle est VRAIE ou FAUSSE en justifiant la réponse. Une réponse "
          "sans justification ne sera pas prise en compte."),
    ('q', '1.', "<b>Affirmation 1 :</b> le nombre 2 024 est divisible par 8."),
    ('q', '2.', "<b>Affirmation 2 :</b> pour tous nombres a et b, (a + b)² = a² + b²."),
    ('q', '3.', "<b>Affirmation 3 :</b> un article dont le prix baisse de 30 %, puis de 20 %, a baissé de 50 % au total."),
    ('q', '4.', "<b>Affirmation 4 :</b> le plus grand diviseur commun de 84 et de 126 est 42."),
    ('h', 'EXERCICE 5 (2 points)'),
    ('p', "La piscine municipale propose deux tarifs :"),
    ('liste', ["<b>Tarif A :</b> 4,50 € par entrée ;", "<b>Tarif B :</b> un abonnement annuel de 30 €, puis 2 € par entrée."]),
    ('p', "On note x le nombre d’entrées dans l’année, f(x) le prix payé avec le tarif A et g(x) le prix payé avec le tarif B."),
    ('q', '1.', "Exprimer f(x) et g(x) en fonction de x. Quelle est la nature de chacune de ces fonctions ?"),
    ('q', '2.', "Un enseignant utilise un tableur pour comparer les deux tarifs. Les nombres d’entrées sont écrits dans la colonne A, "
                "à partir de la cellule A2. Quelles formules peut-il saisir en B2 et en C2, puis recopier vers le bas, pour obtenir "
                "les prix avec le tarif A et avec le tarif B ?"),
    ('table', [['', 'A', 'B', 'C'], ['1', 'Nombre d’entrées', 'Prix tarif A (€)', 'Prix tarif B (€)'], ['2', '1', '', ''], ['3', '2', '', ''],
               ['4', '3', '', '']], [1, 4, 4, 4]),
    ('q', '3.', "À partir de combien d’entrées le tarif B est-il strictement plus avantageux que le tarif A ? Justifier par un calcul."),
    ('fin',)]))

SUJETS.append(ma('difficile', [
    ('Exercice 1 – Volumes et proportions', '2,5 points'), ('Exercice 2 – Statistiques', '2 points'),
    ('Exercice 3 – Arithmétique', '2 points'), ('Exercice 4 – Vrai ou faux', '1,75 point'), ('Exercice 5 – Algorithmique', '1,75 point')], [
    ('h', 'EXERCICE 1 (2,5 points)'),
    ('p', "Une école installe une cuve de récupération d’eau de pluie pour arroser son potager. La cuve a la forme d’un cylindre "
          "de révolution de 0,6 m de rayon et de 1,5 m de hauteur. On rappelle que 1 m³ = 1 000 L et que le volume d’un cylindre "
          "de rayon r et de hauteur h est π × r² × h."),
    ('q', '1.', "Montrer que le volume de la cuve est égal à 0,54π m³, puis en donner une valeur approchée au litre près "
                "(on prendra π ≈ 3,14)."),
    ('q', '2.', "Lorsqu’il pleut, une hauteur de pluie de 1 mm correspond à 1 litre d’eau par mètre carré. La toiture reliée à la "
                "cuve a une surface au sol de 80 m². Quel volume d’eau, en litres, recueille-t-on après une pluie de 15 mm ? "
                "Quel pourcentage de la cuve ce volume représente-t-il (arrondir à l’unité) ?"),
    ('q', '3.', "La cuve est vide. On la remplit avec un robinet dont le débit est de 12 L par minute. Combien de temps faut-il pour "
                "la remplir entièrement ? Donner le résultat en heures et minutes, arrondi à la minute."),
    ('h', 'EXERCICE 2 (2 points)'),
    ('p', "Voici les temps, en secondes, réalisés par les 25 élèves d’une classe sur une course de 60 mètres."),
    ('table', [['Temps (s)', '10', '11', '12', '13', '14'], ['Effectif', '2', '5', '8', '6', '4']], [3, 1.6, 1.6, 1.6, 1.6, 1.6]),
    ('q', '1.', "Calculer le temps moyen de la classe."),
    ('q', '2.', "Déterminer la médiane, le premier quartile et le troisième quartile de cette série. Interpréter la médiane."),
    ('q', '3.', "Un élève absent court ensuite le 60 mètres en 9 secondes. Son temps est ajouté à la série. La moyenne et la médiane "
                "changent-elles ? Justifier."),
    ('h', 'EXERCICE 3 (2 points)'),
    ('q', '1.', "Un fleuriste dispose de 252 roses et de 196 tulipes. Il veut composer le plus grand nombre possible de bouquets "
                "identiques en utilisant toutes ses fleurs. Combien de bouquets peut-il composer ? Quelle sera la composition de "
                "chaque bouquet ?"),
    ('q', '2.', "Démontrer que la somme de trois nombres entiers consécutifs est toujours un multiple de 3."),
    ('q', '3.', "La somme de trois nombres entiers consécutifs est égale à 2 025. Quels sont ces trois nombres ?"),
    ('h', 'EXERCICE 4 (1,75 point)'),
    ('p', "Pour chacune des affirmations suivantes, indiquer si elle est VRAIE ou FAUSSE en justifiant la réponse."),
    ('q', '1.', "<b>Affirmation 1 :</b> si l’on double le rayon d’une boule, son volume est multiplié par 8."),
    ('q', '2.', "<b>Affirmation 2 :</b> √(9 + 16) = √9 + √16."),
    ('q', '3.', "<b>Affirmation 3 :</b> la fonction définie par f(x) = 3x − 2 est une fonction linéaire."),
    ('q', '4.', "<b>Affirmation 4 :</b> tout nombre premier strictement supérieur à 2 est impair."),
    ('h', 'EXERCICE 5 (1,75 point)'),
    ('p', "Dans un logiciel de programmation par blocs, le lutin est placé au centre de la scène, stylo en position d’écriture. "
          "On exécute le script suivant :"),
    ('citation', "quand le drapeau vert est cliqué<br/>stylo en position d’écriture<br/>répéter 6 fois<br/>"
                 "&nbsp;&nbsp;&nbsp;&nbsp;avancer de 50 pas<br/>&nbsp;&nbsp;&nbsp;&nbsp;tourner à droite de 60 degrés"),
    ('q', '1.', "Quelle figure le lutin trace-t-il ? Préciser sa nature et la longueur de son périmètre, en pas."),
    ('q', '2.', "Quelles modifications faut-il apporter au script pour tracer un pentagone régulier de côté 80 pas ? Justifier la valeur de l’angle."),
    ('q', '3.', "Quelle est la mesure de chacun des angles intérieurs d’un pentagone régulier ? Justifier."),
    ('fin',)]))

# ════════════════════════════ HISTOIRE-GÉOGRAPHIE ET EMC ════════════════════════════
PRES_HG = ["Au concours, l’histoire-géographie et l’enseignement moral et civique forment un seul domaine. Ce sujet porte sur "
           "les trois composantes : histoire, géographie et enseignement moral et civique."]
SUJETS.append(dom('Histoire-Geographie', 'intermediaire', 'Histoire-géographie et enseignement moral et civique', 'Histoire-géographie et EMC', PRES_HG,
    [('Partie 1 – Histoire : la Révolution française', '8 points'), ('Partie 2 – Géographie : habiter une métropole', '7 points'),
     ('Partie 3 – EMC : liberté et égalité', '5 points')], [
    ('h', 'Partie 1 – Histoire : la Révolution française (8 points)'),
    ('doc', 'jeu_de_paume', 'Document 1 — Jacques-Louis David, <i>Le Serment du Jeu de paume, le 20 juin 1789</i>, années 1790, Paris, musée Carnavalet', 14.5,
     "grande salle couverte (la salle du Jeu de paume à Versailles) remplie de députés en habits, debout, le bras tendu en signe de "
     "serment, tournés vers un homme debout sur une table au centre (Bailly) qui lit le serment ; au premier plan, trois hommes "
     "s’enlacent (un moine, un prêtre et un pasteur) ; en haut, des spectateurs aux fenêtres et un rideau soulevé par le vent."),
    ('doc', 'ddhc', 'Document 2 — Jean-Jacques-François Le Barbier, <i>Déclaration des droits de l’homme et du citoyen</i>, vers 1789, Paris, musée Carnavalet', 8.5,
     "tableau imitant une stèle de pierre gravée : le texte de la Déclaration (préambule et 17 articles) sur deux tables encadrées "
     "d’un faisceau de licteur coiffé d’un bonnet phrygien ; en haut, à gauche une femme en rouge (allégorie de la France) qui brise "
     "des chaînes, à droite un ange ailé (allégorie de la Loi ou de la Renommée) qui montre un œil dans un triangle rayonnant "
     "(œil de la Raison suprême) ; en bas, l’inscription « Aux représentants du peuple françois »."),
    ('q', '1.1', "Présenter le document 1 (nature, auteur, événement représenté, date). Expliquer ce que jurent les députés le "
                 "20 juin 1789 et en quoi ce serment remet en cause le pouvoir du roi. <i>(2 points)</i>"),
    ('q', '1.2', "Présenter le document 2. Relever deux éléments de l’image qui montrent que ce texte marque une rupture avec "
                 "l’Ancien Régime, et citer deux droits qu’il proclame. <i>(3 points)</i>"),
    ('q', '1.3', "Dans un développement structuré d’une quinzaine de lignes, montrer comment la France passe de la monarchie "
                 "absolue à la République entre 1789 et 1792. Vous vous appuierez sur des dates et des événements précis. <i>(3 points)</i>"),
    ('h', 'Partie 2 – Géographie : habiter une métropole (7 points)'),
    ('doc', 'la_defense', 'Document 3 — Vue aérienne de Paris vers l’ouest, avec le quartier d’affaires de La Défense à l’arrière-plan, 2008', 14.5,
     "photographie aérienne prise d’avion au-dessus de l’agglomération parisienne : au premier plan et au centre, un tissu urbain "
     "très dense d’immeubles et de rues ; à l’arrière-plan, un groupe de tours de grande hauteur (La Défense) ; l’urbanisation "
     "continue s’étend jusqu’à l’horizon, sous un ciel voilé."),
    ('q', '2.1', "Décrire le paysage du document 3 en distinguant au moins trois espaces différents. <i>(2 points)</i>"),
    ('q', '2.2', "Définir les notions de métropole, de quartier d’affaires et de périurbanisation. <i>(2 points)</i>"),
    ('q', '2.3', "Réaliser un schéma légendé de l’organisation d’une grande métropole française (centre, banlieues, espaces "
                 "périurbains, principaux axes de transport, mobilités quotidiennes). <i>(2 points)</i>"),
    ('q', '2.4', "Proposer une activité permettant à des élèves de CM1 de comprendre ce que signifie « habiter » une ville, à partir "
                 "de leur propre quartier. <i>(1 point)</i>"),
    ('h', 'Partie 3 – Enseignement moral et civique : liberté et égalité (5 points)'),
    ('p', "L’article premier de la Déclaration des droits de l’homme et du citoyen (document 2) affirme : « Les hommes naissent et "
          "demeurent libres et égaux en droits. Les distinctions sociales ne peuvent être fondées que sur l’utilité commune. »"),
    ('q', '3.1', "Expliquer le sens de cet article. En quoi l’égalité « en droits » se distingue-t-elle d’une égalité de situation ? "
                 "<i>(2 points)</i>"),
    ('q', '3.2', "Proposer une séance d’enseignement moral et civique pour une classe de CM2 sur l’égalité entre les filles et les "
                 "garçons : objectif, support, déroulement et trace écrite. <i>(3 points)</i>"),
    ('fin',)]))

SUJETS.append(dom('Histoire-Geographie', 'difficile', 'Histoire-géographie et enseignement moral et civique', 'Histoire-géographie et EMC', PRES_HG,
    [('Partie 1 – Histoire : la Première Guerre mondiale', '8 points'), ('Partie 2 – Géographie : la France dans la mondialisation', '7 points'),
     ('Partie 3 – EMC : mémoire et citoyenneté', '5 points')], [
    ('h', 'Partie 1 – Histoire : la Première Guerre mondiale, une guerre totale (8 points)'),
    ('doc', 'verdun', 'Document 1 — Soldats français du 87<super>e</super> régiment d’infanterie dans une tranchée de la cote 304, près de Verdun, 1916', 12,
     "photographie en noir et blanc : une tranchée creusée dans un sol bouleversé par les obus, sans végétation, jonchée de pierres "
     "et de débris ; au premier plan, plusieurs soldats casqués (casques Adrian), allongés ou assis, serrés les uns contre les autres "
     "au fond de la tranchée ; certains semblent dormir ou se protéger."),
    ('doc', 'on_les_aura', 'Document 2 — Abel Faivre, <i>On les aura ! 2<super>e</super> Emprunt de la Défense nationale. Souscrivez</i>, affiche, 1916', 6.5,
     "affiche en couleurs : un soldat français (poilu) en capote bleu horizon et casque, le fusil à la main, se retourne en levant le "
     "bras droit pour entraîner ses camarades à l’assaut ; en haut à gauche, l’inscription manuscrite « On les aura ! » ; en bas à "
     "droite, « 2e Emprunt de la Défense nationale – Souscrivez »."),
    ('q', '1.1', "Présenter les deux documents (nature, date, auteur ou commanditaire) et les replacer dans leur contexte : que se "
                 "passe-t-il à Verdun en 1916 ? <i>(2 points)</i>"),
    ('q', '1.2', "Que révèle le document 1 des conditions de vie et de combat des soldats ? À qui s’adresse le document 2 et que "
                 "cherche-t-il à obtenir ? <i>(3 points)</i>"),
    ('q', '1.3', "En vous appuyant sur les documents et sur vos connaissances, montrer dans un développement structuré d’une "
                 "vingtaine de lignes que la Première Guerre mondiale est une guerre totale. <i>(3 points)</i>"),
    ('h', 'Partie 2 – Géographie : la France dans la mondialisation (7 points)'),
    ('doc', 'havre', 'Document 3 — Le terminal à conteneurs de Port 2000, au Havre (Seine-Maritime)', 14,
     "photographie d’un quai portuaire : une rangée d’immenses portiques de manutention blanc et rouge alignés le long du quai, "
     "des piles de conteneurs colorés sur les terre-pleins, un grand navire porte-conteneurs à quai à droite, le bassin au premier plan."),
    ('q', '2.1', "Décrire le document 3 en nommant précisément les aménagements visibles. <i>(1,5 point)</i>"),
    ('q', '2.2', "Expliquer ce qu’est la conteneurisation et pourquoi les grands ports sont des interfaces essentielles de la "
                 "mondialisation. Situer Le Havre et expliquer son lien avec l’axe Seine. <i>(2,5 points)</i>"),
    ('q', '2.3', "Réaliser un croquis simple, légendé, de l’axe Seine (Le Havre – Rouen – Paris) montrant son rôle dans l’ouverture "
                 "de la France sur le monde. <i>(2 points)</i>"),
    ('q', '2.4', "Proposer, pour une classe de CM2, une démarche permettant de montrer que des objets du quotidien proviennent du "
                 "monde entier. <i>(1 point)</i>"),
    ('h', 'Partie 3 – Enseignement moral et civique : mémoire et citoyenneté (5 points)'),
    ('doc', 'monument', 'Document 4 — Le monument aux morts de Geudertheim (Bas-Rhin), sur la place de la mairie', 10,
     "photographie : un monument en grès rose formé d’un mur bas encadré de deux piliers, devant lequel se dresse la statue d’une "
     "femme debout tenant contre elle un jeune enfant ; des plaques portent des noms ; aucune figure de soldat ni d’emblème guerrier."),
    ('q', '3.1', "Quelle est la fonction des monuments aux morts construits dans presque toutes les communes de France après 1918 ? "
                 "Que commémore-t-on le 11 Novembre ? <i>(2 points)</i>"),
    ('q', '3.2', "Décrire le monument du document 4. En quoi diffère-t-il d’un monument patriotique montrant un soldat victorieux ? "
                 "Formuler une hypothèse expliquant ce choix, en lien avec l’histoire particulière de l’Alsace entre 1871 et 1918. <i>(1 point)</i>"),
    ('q', '3.3', "Proposer un projet permettant à une classe de CM2 de participer à la cérémonie du 11 Novembre de sa commune. "
                 "Préciser les objectifs d’enseignement moral et civique visés. <i>(2 points)</i>"),
    ('fin',)]))

# ════════════════════════════ SCIENCES ET TECHNOLOGIE ════════════════════════════
SUJETS.append(dom('Sciences-Technologie', 'intermediaire', 'Sciences et technologie', 'Sciences et technologie', [],
    [('1. Le vivant (sciences de la vie et de la Terre)', '8 points'), ('2. La matière (physique-chimie)', '6 points'),
     ('3. Les objets techniques (technologie)', '6 points')], [
    ('intro', "Une école crée un potager. Le projet sert de support à plusieurs séances de sciences et technologie en cycle 3."),
    ('h', '1. Le vivant (8 points)'),
    ('doc', 'germination', 'Document 1 — Les étapes de la germination d’une graine de haricot (planche de Gaston Bonnier, fin du XIX<super>e</super> siècle)', 5,
     "planche botanique ancienne en noir et blanc : en haut, une graine de haricot ouverte montrant les deux cotylédons et "
     "l’embryon ; en dessous, une jeune plantule de haricot avec sa racine principale garnie de radicelles, sa tige, les deux "
     "cotylédons et les premières feuilles."),
    ('q', '1.1', "À partir du document 1 et de vos connaissances, décrire les étapes de la germination d’une graine de haricot, en "
                 "nommant les parties de la graine et de la plantule. <i>(2 points)</i>"),
    ('q', '1.2', "Des élèves pensent que la graine a besoin d’eau pour germer. Proposer un protocole expérimental permettant de "
                 "tester cette hypothèse. Préciser le témoin et le résultat attendu si l’hypothèse est juste. <i>(3 points)</i>"),
    ('q', '1.3', "Après la germination, la plantule se met à fabriquer sa propre matière. Quels sont les besoins d’une plante verte "
                 "pour sa croissance ? Expliquer le rôle de la lumière. <i>(2 points)</i>"),
    ('q', '1.4', "Expliquer comment, à partir de la fleur, se forment les fruits et les graines du haricot. <i>(1 point)</i>"),
    ('h', '2. La matière (6 points)'),
    ('q', '2.1', "Le potager est arrosé avec l’eau d’un récupérateur d’eau de pluie. Présenter, à l’aide d’un schéma légendé, le "
                 "cycle de l’eau dans la nature en nommant les changements d’état. <i>(2 points)</i>"),
    ('q', '2.2', "Un arrosoir vide pèse 1,2 kg. Rempli, il contient 10 L d’eau. Quelle est sa masse une fois rempli ? Justifier "
                 "en rappelant la relation entre volume et masse pour l’eau. <i>(2 points)</i>"),
    ('q', '2.3', "L’eau du récupérateur est trouble car elle contient de la terre. Proposer deux méthodes pour la rendre limpide et "
                 "expliquer pourquoi l’eau obtenue n’est pas pour autant potable. <i>(2 points)</i>"),
    ('h', '3. Les objets techniques (6 points)'),
    ('p', "Pour apporter le compost au potager, l’école utilise un vélo équipé d’une remorque."),
    ('doc', 'velo', 'Document 2 — Transmission d’un vélo : chaîne et pignons de la roue arrière', 11,
     "photographie en gros plan : une chaîne de vélo engrenée sur une cassette de plusieurs pignons dentés de tailles différentes, "
     "fixés sur le moyeu de la roue arrière."),
    ('q', '3.1', "Nommer les éléments qui permettent de transmettre le mouvement des pédales à la roue arrière d’un vélo. "
                 "<i>(1 point)</i>"),
    ('q', '3.2', "Le plateau (roue dentée entraînée par les pédales) compte 44 dents ; le pignon arrière utilisé compte 11 dents. "
                 "Combien de tours la roue arrière fait-elle quand les pédales font un tour complet ? Justifier. <i>(2 points)</i>"),
    ('q', '3.3', "La roue arrière a un diamètre de 66 cm. Quelle distance le vélo parcourt-il pour un tour de pédales ? Donner une "
                 "valeur approchée au centimètre (π ≈ 3,14). <i>(2 points)</i>"),
    ('q', '3.4', "Pour monter une côte avec la remorque chargée, faut-il choisir un pignon arrière plus grand ou plus petit ? "
                 "Expliquer. <i>(1 point)</i>"),
    ('fin',)]))

SUJETS.append(dom('Sciences-Technologie', 'difficile', 'Sciences et technologie', 'Sciences et technologie', [],
    [('1. Le corps humain et la santé', '8 points'), ('2. L’énergie', '7 points'), ('3. La Terre dans le système solaire', '5 points')], [
    ('h', '1. Le corps humain et la santé : la digestion (8 points)'),
    ('doc', 'digestion', 'Document 1 — L’appareil digestif de l’être humain (schéma)', 7.5,
     "schéma en couleurs du tube digestif d’un être humain vu de face, sans légende ; sept numéros reliés par des traits : "
     "1 la bouche, 2 l’œsophage, 3 le foie, 4 l’estomac, 5 l’intestin grêle, 6 le gros intestin (côlon), 7 le rectum et l’anus."),
    ('q', '1.1', "Légender le document 1 en nommant les organes numérotés de 1 à 7. Indiquer lequel ne fait pas partie du tube "
                 "digestif et préciser son rôle. <i>(2 points)</i>"),
    ('q', '1.2', "Décrire le trajet d’un aliment dans le tube digestif et expliquer les deux types de transformations qu’il subit "
                 "(mécaniques et chimiques). <i>(2 points)</i>"),
    ('q', '1.3', "Où et comment les nutriments passent-ils dans le sang ? Que deviennent-ils ensuite ? <i>(2 points)</i>"),
    ('q', '1.4', "On dispose d’empois d’amidon, d’eau iodée (qui colore l’amidon en bleu-violet), de salive et de tubes à essai. "
                 "Proposer une expérience, réalisable en classe, montrant que la salive transforme l’amidon. Préciser le tube témoin "
                 "et les résultats attendus. <i>(2 points)</i>"),
    ('h', '2. L’énergie (7 points)'),
    ('doc', 'eoliennes', 'Document 2 — Éolienne dans un champ du Pas-de-Calais', 6.5,
     "photographie verticale : une grande éolienne blanche à trois pales, montée sur un haut mât, au bord d’un chemin de terre "
     "dans un paysage agricole plat ; une autre éolienne au loin ; ciel bleu avec des nuages."),
    ('q', '2.1', "Réaliser la chaîne d’énergie d’une éolienne, depuis le vent jusqu’à l’électricité envoyée sur le réseau, en "
                 "nommant les formes d’énergie et les convertisseurs. Où se produisent des pertes ? <i>(2 points)</i>"),
    ('q', '2.2', "Distinguer sources d’énergie renouvelables et non renouvelables, en donnant deux exemples de chacune. "
                 "<i>(2 points)</i>"),
    ('q', '2.3', "Une éolienne a une puissance de 2 MW. Sur une année, elle produit autant que si elle fonctionnait 2 200 heures à "
                 "pleine puissance. Un foyer consomme en moyenne 4 400 kWh d’électricité par an (hors chauffage). Combien de foyers "
                 "cette éolienne peut-elle alimenter ? Détailler le calcul (1 MW = 1 000 kW). <i>(2 points)</i>"),
    ('q', '2.4', "Citer une limite ou un inconvénient de la production d’électricité par les éoliennes. <i>(1 point)</i>"),
    ('h', '3. La Terre dans le système solaire (5 points)'),
    ('q', '3.1', "Un élève de CM1 affirme : « En été il fait chaud parce que la Terre est plus près du Soleil. » Expliquer pourquoi "
                 "cette conception est erronée et donner l’explication scientifique des saisons. <i>(2 points)</i>"),
    ('q', '3.2', "Réaliser un schéma légendé montrant la Terre à deux positions de son orbite autour du Soleil (en juin et en "
                 "décembre), faisant apparaître l’inclinaison de l’axe de rotation. <i>(2 points)</i>"),
    ('q', '3.3', "Proposer une modélisation simple, réalisable en classe, pour expliquer l’alternance du jour et de la nuit. "
                 "<i>(1 point)</i>"),
    ('fin',)]))

# ════════════════════════════ ARTS ════════════════════════════
PRES_ARTS = ["En arts, l’épreuve porte sur deux composantes parmi les trois enseignements artistiques de l’école élémentaire (arts "
             "plastiques, éducation musicale, histoire des arts). Ce sujet porte sur les composantes <b>arts plastiques</b> et "
             "<b>éducation musicale</b>."]
SUJETS.append(dom('Arts', 'intermediaire', 'Arts', 'Arts', PRES_ARTS,
    [('1. Arts plastiques', '10 points'), ('2. Éducation musicale', '10 points')], [
    ('h', '1. Arts plastiques – Peindre avec des points (10 points)'),
    ('doc', 'seurat', 'Document 1 — Georges Seurat, <i>Un dimanche après-midi à l’Île de la Grande Jatte</i>, 1884-1886, huile sur toile, 207,5 × 308,1 cm, Chicago, Art Institute', 15,
     "grand tableau aux couleurs claires : des Parisiens en tenue du dimanche se reposent au bord de la Seine, sur une pelouse au "
     "soleil et à l’ombre des arbres ; au premier plan à droite, un couple de profil (femme à ombrelle et à tournure, homme en "
     "chapeau haut-de-forme) ; un petit singe et des chiens ; à gauche, des personnages assis ou allongés ; au fond, des barques "
     "et des voiliers sur l’eau. Les figures sont immobiles, géométrisées ; la peinture est faite de petites touches juxtaposées."),
    ('q', 'a.', "Décrivez la composition de l’œuvre (plans, organisation de l’espace, attitude des personnages). <i>(3 points)</i>"),
    ('q', 'b.', "Expliquez la technique utilisée par Seurat et le principe du « mélange optique ». En quoi cette démarche se "
                "distingue-t-elle de celle des peintres impressionnistes ? <i>(3 points)</i>"),
    ('q', 'c.', "Proposez une situation de pratique plastique pour une classe de CM1 à partir de cette œuvre : consigne donnée aux "
                "élèves, outils et matériaux, déroulement, moment de verbalisation. <i>(4 points)</i>"),
    ('h', '2. Éducation musicale – La musique descriptive (10 points)'),
    ('p', "Antonio Vivaldi (1678-1741) a publié en 1725 <i>Les Quatre Saisons</i>, quatre concertos pour violon et orchestre. "
          "Chacun est accompagné d’un sonnet. Celui du « Printemps » évoque notamment le chant joyeux des oiseaux, le murmure des "
          "ruisseaux, puis un orage, avec éclairs et tonnerre, avant le retour du chant des oiseaux."),
    ('q', 'a.', "Expliquez comment, dans le premier mouvement du « Printemps », la musique peut évoquer le chant des oiseaux puis "
                "l’orage (instruments, hauteurs, nuances, tempo, modes de jeu). <i>(4 points)</i>"),
    ('q', 'b.', "Définissez les termes suivants : concerto, soliste, mouvement. <i>(2 points)</i>"),
    ('q', 'c.', "Proposez une séance d’écoute pour une classe de CE2 à partir de ce mouvement : consignes d’écoute, nombre "
                "d’écoutes, vocabulaire visé et production attendue des élèves. <i>(4 points)</i>"),
    ('fin',)]))

SUJETS.append(dom('Arts', 'difficile', 'Arts', 'Arts', PRES_ARTS,
    [('1. Arts plastiques', '10 points'), ('2. Éducation musicale', '10 points')], [
    ('h', '1. Arts plastiques – L’abstraction (10 points)'),
    ('doc', 'kandinsky', 'Document 1 — Vassily Kandinsky, <i>Composition VIII</i>, 1923, huile sur toile, 140 × 201 cm, New York, musée Solomon R. Guggenheim', 15,
     "peinture abstraite sur fond clair beige et bleu pâle : cercles de couleurs (un grand cercle noir auréolé de violet et de rouge "
     "en haut à gauche, de petits cercles colorés), triangles, damiers, lignes droites et courbes noires qui se croisent, demi-cercles "
     "et grilles ; aucune figure reconnaissable ; impression de rythme et de mouvement."),
    ('q', 'a.', "Décrivez et analysez l’œuvre (formes, couleurs, lignes, composition). Pourquoi peut-on parler d’œuvre abstraite ? "
                "<i>(3 points)</i>"),
    ('q', 'b.', "Kandinsky comparait la peinture à la musique et a intitulé plusieurs de ses tableaux « Composition ». Expliquez ce "
                "rapprochement entre arts plastiques et musique. <i>(3 points)</i>"),
    ('q', 'c.', "Proposez une situation de pratique plastique pour une classe de CM2 intitulée « Peindre une musique » : consigne, "
                "support musical choisi, matériaux, déroulement, critères de réussite. <i>(4 points)</i>"),
    ('h', '2. Éducation musicale – Répétition et variation (10 points)'),
    ('p', "Maurice Ravel (1875-1937) a composé le <i>Boléro</i> en 1928. Pendant environ un quart d’heure, une caisse claire répète "
          "le même motif rythmique ; deux mélodies sont reprises à tour de rôle par différents instruments, de plus en plus "
          "nombreux, jusqu’au final."),
    ('q', 'a.', "Expliquez comment le <i>Boléro</i> parvient à maintenir l’intérêt de l’auditeur alors qu’il repose sur la répétition "
                "(rythme, mélodies, timbres, nuances). <i>(4 points)</i>"),
    ('q', 'b.', "Définissez les termes suivants : ostinato, timbre, crescendo. <i>(3 points)</i>"),
    ('q', 'c.', "Proposez une activité pour une classe de cycle 3 combinant écoute du <i>Boléro</i> et pratique vocale ou "
                "rythmique : objectifs, déroulement, rôle de l’enseignant. <i>(3 points)</i>"),
    ('fin',)]))

# ════════════════════════════ ANGLAIS ════════════════════════════
PRES_LV = ["En langue vivante, le candidat répond en anglais aux questions de compréhension et d’expression."]
SUJETS.append(dom('Anglais', 'intermediaire', 'Langue vivante : anglais', 'Anglais', PRES_LV,
    [('Comprehension', '10 points'), ('Expression', '10 points')], [
    ('h', 'Spring in the Meadow'),
    ('intro', "The Mole is a small animal who lives underground. One spring morning, he is busy cleaning his little house."),
    ('texte', T['willows'], 'Kenneth Grahame, <i>The Wind in the Willows</i>, Chapter I, 1908.', [
        ('whitewash', 'white liquid used to paint walls.'),
        ('bolted', 'ran away suddenly.'),
        ('scraped, scratched, scrabbled, scrooged', 'verbs describing the Mole digging with his paws.'),
        ('meadow', 'field of grass.'),
        ('hedge', 'line of bushes between two fields.'),
        ('chaffing', 'teasing.'),
        ('jeeringly', 'in a mocking way.')]),
    ('saut',),
    ('h', 'Comprehension (10 points)'),
    ('p', 'Answer the following questions in English, in your own words.'),
    ('q', 'a.', "What is the Mole doing at the beginning of the text? How does he feel after the morning’s work? (2 points)"),
    ('q', 'b.', "Why does he suddenly stop working? Quote two expressions showing that spring is calling him ({ll:Spring was moving|bolted out of the house}). (2 points)"),
    ('q', 'c.', "Describe the Mole’s feelings when he reaches the meadow. (2 points)"),
    ('q', 'd.', "How does the Mole behave with the rabbits? What does this episode show about his mood? (2 points)"),
    ('q', 'e.', "“So he scraped and scratched and scrabbled and scrooged” ({l:So he scraped and scratched}): what effect do the "
                "repeated sounds and verbs create? (2 points)"),
    ('h', 'Expression (10 points)'),
    ('q', 'f.', "Do you think animal stories are a good way to make young children enjoy reading in English? Give your opinion and "
                "explain why. (about 60 words) (4 points)"),
    ('q', 'g.', "That evening, the elderly rabbit tells his family about his meeting with the Mole. Write their conversation. "
                "(about 100 words) (6 points)"),
    ('fin',)]))

SUJETS.append(dom('Anglais', 'difficile', 'Langue vivante : anglais', 'Anglais', PRES_LV,
    [('Comprehension', '8 points'), ('Language', '4 points'), ('Expression', '8 points')], [
    ('h', 'Girl Number Twenty'),
    ('intro', "In an industrial town of northern England, Mr. Thomas Gradgrind has founded a school where children must learn "
              "nothing but facts. He is visiting a class."),
    ('texte', T['hardtimes'], 'Charles Dickens, <i>Hard Times</i>, Book I, Chapter II (“Murdering the Innocents”), 1854.', [
        ('peremptorily', 'in a way that allows no discussion.'),
        ('supposititious', 'imaginary.'),
        ('curtseying', 'bending the knees as a sign of respect.'),
        ('the horse-riding', 'here, the circus.'),
        ('farrier', 'person who puts iron shoes on horses.'),
        ('behoof', 'benefit.'),
        ('irradiated', 'shone on.'),
        ('graminivorous', 'that eats grass.')]),
    ('saut',),
    ('h', 'Comprehension (8 points)'),
    ('p', 'Answer the following questions in English, in your own words.'),
    ('q', 'a.', "Using the first paragraph, explain what kind of man Thomas Gradgrind is. Quote two words or phrases to support your answer. (2 points)"),
    ('q', 'b.', "Why does Mr. Gradgrind refuse to call the girl “Sissy”? What does it show about the way he sees the pupils? (2 points)"),
    ('q', 'c.', "Compare Sissy and Bitzer: their knowledge of horses, and the way the sunlight falls on them. What is the narrator suggesting? (2 points)"),
    ('q', 'd.', "The chapter is entitled “Murdering the Innocents”. Explain this title. What is Dickens criticizing? (2 points)"),
    ('h', 'Language (4 points)'),
    ('q', 'e.', "Translate into French from “‘Then he has no business to do it,’” to “‘Let me see. What is your father?’” "
                "({ll:Then he has no business|What is your father?}). (2 points)"),
    ('q', 'f.', "“Your father breaks horses, don’t he?” ({l:Your father breaks horses}): what would the standard form of the question "
                "tag be? Why do you think Dickens gives Mr. Gradgrind this form? (1 point)"),
    ('q', 'g.', "Bitzer answers: “Quadruped. Graminivorous. Forty teeth…” ({l:Quadruped. Graminivorous.}). Why does he use incomplete "
                "sentences? What does it reveal about the knowledge he has learnt? (1 point)"),
    ('h', 'Expression (8 points)'),
    ('q', 'h.', "“Now, what I want is, Facts. Teach these boys and girls nothing but Facts.” (Charles Dickens, <i>Hard Times</i>, "
                "chapter I). Is learning facts enough to educate children? Give your opinion, with examples. (about 150 words) (8 points)"),
    ('fin',)]))

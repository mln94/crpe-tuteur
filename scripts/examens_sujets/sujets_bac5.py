# Sujets d'examens blancs CRPE Bac + 5 (onglet Épreuves de l'app) : français et mathématiques, niveaux intermédiaire et difficile.
import json, os
from figures import rampe, pyramide

T = json.load(open(os.path.join(os.path.dirname(__file__), 'textes.json'), encoding='utf-8'))

REGLES_COMMUNES = dict(bac='5', duree='Durée : 3 heures', total='20 points')
PRES_FR = ("L’épreuve prend appui sur un texte d’environ 400 à 600 mots. Elle comporte trois parties : l’étude de la langue, "
           "permettant de vérifier les connaissances syntaxiques, grammaticales et orthographiques du candidat ; le lexique et la "
           "compréhension lexicale ; une réflexion suscitée par le texte, dont la réponse prend la forme d’un développement "
           "présentant un raisonnement rédigé et structuré. L’épreuve est notée sur 20 ; une note globale égale ou inférieure à "
           "5 est éliminatoire.")
PRES_MA = ("L’épreuve est constituée d’un ensemble d’au moins trois exercices indépendants, permettant de vérifier les connaissances "
           "du candidat. Elle est notée sur 20 ; une note globale égale ou inférieure à 5 est éliminatoire.")
EX_FR = [('I. Étude de la langue', '8 points'), ('II. Lexique et compréhension lexicale', '3 points'), ('III. Réflexion et développement', '9 points')]


def fr(niveau, blocs):
    return dict(REGLES_COMMUNES, matiere='Francais', niveau=niveau, epreuve='PREMIÈRE ÉPREUVE D’ADMISSIBILITÉ',
                domaine='Épreuve écrite disciplinaire de français', entete='Épreuve écrite disciplinaire de français',
                sans_calculatrice=True, presentation=[PRES_FR], exercices=EX_FR, blocs=blocs)


def ma(niveau, exercices, blocs):
    return dict(REGLES_COMMUNES, matiere='Maths', niveau=niveau, epreuve='DEUXIÈME ÉPREUVE D’ADMISSIBILITÉ',
                domaine='Épreuve écrite disciplinaire de mathématiques', entete='Épreuve écrite disciplinaire de mathématiques',
                regle=("L’usage de la calculatrice est autorisé dans les conditions relevant de la circulaire du 17 juin 2021 "
                       "(BOEN du 29 juillet 2021). L’usage de tout ouvrage de référence et de tout document est rigoureusement interdit."),
                presentation=[PRES_MA], exercices=exercices,
                blocs=[('p', "Il sera tenu compte de la clarté des raisonnements et de la qualité de la rédaction. Pour l’ensemble du "
                             "sujet, la réponse à chaque question doit être justifiée, sauf mention contraire.")] + blocs)


SUJETS = []

# ════════════════════════════ FRANÇAIS ════════════════════════════
SUJETS.append(fr('intermediaire', [
    ('intro', "Dans ce roman en grande partie autobiographique, Jacques Vingtras raconte son enfance au Puy-en-Velay, dans les années "
              "1840. Son père est maître d’études, c’est-à-dire surveillant (« pion »), au collège de la ville."),
    ('texte', T['valles'], 'Jules Vallès, <i>L’Enfant</i>, chapitre III (« Le collège »), 1879.', [
        ('le Martouret', 'grande place du Puy-en-Velay.'),
        ('agrégation', 'concours de recrutement des professeurs.'),
        ('« bouchons »', 'cabarets, petits débits de boisson.'),
        ('pions', 'surveillants (familier).')]),
    ('saut',),
    ('h', 'I. Étude de la langue (8 points)'),
    ('q', '1.', "Le récit est principalement écrit au présent. Identifiez la valeur de ce présent dans la phrase « C’est mademoiselle "
                "Balandreau qui m’y conduit » ({l:C’est mademoiselle Balandreau}). Identifiez ensuite les formes verbales "
                "soulignées ci-dessous et précisez la valeur de chacune. <i>(2 points)</i>"),
    ('citation', "Il <u>a obtenu</u> du proviseur la permission de me garder dans son étude […] ({l:Il a obtenu du proviseur})<br/>"
                 "Je <u>viens de</u> l’entendre insulter et j’<u>étais en train de</u> dévorer un gros soupir […] ({l:Je viens de l’entendre})"),
    ('q', '2.', "Indiquez la nature et la fonction des mots ou groupes de mots soulignés. <i>(2 points)</i>"),
    ('citation', "Il a obtenu du proviseur <u>la permission de me garder dans son étude</u>, près de sa chaire, et je suis là, "
                 "<u>faisant</u> mes devoirs à ses côtés, <u>tandis qu’il prépare son agrégation</u>. ({l:Il a obtenu du proviseur})<br/>"
                 "Les grands ne sont pas <u>trop</u> méchants pour moi ; ils me voient <u>timide</u> […] ({l:Les grands ne sont pas})"),
    ('q', '3.', "Délimitez les propositions qui composent la phrase suivante, précisez leur nature et, pour les subordonnées, leur "
                "fonction. <i>(2 points)</i>"),
    ('citation', "Il m’envoie souvent, pendant l’étude du soir, demander un livre, porter un mot à un des autres pions qui est au bout "
                 "de la cour, tout là-bas… ({l:Il m’envoie souvent})"),
    ('q', '4.', "Récrivez le passage suivant en remplaçant « je » par « nous » (le narrateur parle en son nom et au nom d’un camarade) et en mettant "
                "les verbes conjugués à l’imparfait de l’indicatif. Faites toutes les transformations nécessaires. <i>(1 point)</i>"),
    ('citation', "On me fait mon panier avant de partir, et je vais m’enfermer là-dedans jusqu’à huit heures du soir. À ce moment-là, "
                 "mademoiselle Balandreau revient et me ramène. ({l:On me fait mon panier})"),
    ('q', '5.', "Un élève de CM1 a écrit, à propos du texte : « Les élèves se moque de son grand nez et le rende ridicul. » "
                "Identifiez et classez les erreurs commises, puis proposez une activité permettant de travailler l’une d’entre "
                "elles. <i>(1 point)</i>"),
    ('h', 'II. Lexique et compréhension lexicale (3 points)'),
    ('q', '1.', "« Il n’est pas aimé, on dit qu’il est chien » ({l:Il n’est pas aimé}) : expliquez le sens de l’adjectif « chien » "
                "dans ce contexte et précisez son registre de langue. <i>(1 point)</i>"),
    ('q', '2.', "« Je joue au brave » ({l:Je joue au brave}) : expliquez le sens de cette expression, puis celui de l’expression "
                "« J’ai le cœur bien gros » ({l:J’ai le cœur bien gros}). Que révèlent-elles du personnage ? <i>(1 point)</i>"),
    ('q', '3.', "« le collège moisit, sue l’ennui et pue l’encre » ({l:le collège moisit}) : identifiez le procédé et expliquez "
                "l’image que le narrateur donne du collège. <i>(1 point)</i>"),
    ('h', 'III. Réflexion et développement (9 points)'),
    ('p', "<b>Dans quelle mesure le bien-être de l’élève est-il une condition des apprentissages ?</b>"),
    ('p', "Votre réponse prendra appui sur le texte de Jules Vallès, sur vos lectures, votre culture, vos connaissances et "
          "expériences personnelles. Vous présenterez votre propos de façon structurée et argumentée."),
    ('fin',)]))

SUJETS.append(fr('difficile', [
    ('intro', "Dans <i>Émile, ou De l’éducation</i>, Jean-Jacques Rousseau imagine l’éducation d’un enfant, Émile, confié à un "
              "précepteur. Le livre II traite de l’enfance, jusqu’à l’âge de douze ans."),
    ('texte', T['rousseau'], 'Jean-Jacques Rousseau, <i>Émile, ou De l’éducation</i>, livre II, 1762.', [
        ('bureaux', 'ici, boîtes ou casiers de lettres mobiles servant à apprendre à lire.'),
        ('mobile', 'ce qui pousse à agir, motivation.'),
        ('niaiseries', 'choses sans importance.')]),
    ('saut',),
    ('h', 'I. Étude de la langue (8 points)'),
    ('q', '1.', "Identifiez le temps et le mode des formes verbales soulignées et justifiez leur emploi. <i>(2 points)</i>"),
    ('citation', "il faut qu’il <u>sache</u> lire quand la lecture lui est utile ({l:il faut qu’il sache lire quand})<br/>"
                 "Ah ! si l’on <u>eût su</u> lire soi-même ! ({l:si l’on eût su lire})<br/>"
                 "Je ne crois pas qu’Émile <u>ait</u> besoin du bureau. ({l:Je ne crois pas qu’Émile})"),
    ('q', '2.', "Délimitez les propositions qui composent la phrase suivante, précisez leur nature et la fonction des subordonnées. "
                "<i>(2 points)</i>"),
    ('citation', "Si l’on ne doit rien exiger des enfants par obéissance, il s’ensuit qu’ils ne peuvent rien apprendre dont ils ne "
                 "sentent l’avantage actuel et présent ({l:Si l’on ne doit rien exiger})"),
    ('q', '3.', "Indiquez la nature et la fonction des mots ou groupes de mots soulignés. <i>(2 points)</i>"),
    ('citation', "j’ôte les instruments de leur plus grande misère, <u>savoir les livres</u>. La lecture est <u>le fléau de "
                 "l’enfance</u> ({l:j’ôte les instruments})<br/>bientôt il s’y appliquera <u>malgré vous</u>. ({l:bientôt il s’y appliquera})<br/>"
                 "<u>Combien</u> on fait d’efforts pour lire le reste ! ({l:Combien on fait d’efforts})"),
    ('q', '4.', "Dans le dernier paragraphe ({ll:L’intérêt présent|traité de l’éducation.}), Rousseau passe de « Émile » au pronom "
                "« on ». Analysez l’effet produit par ce changement et par la ponctuation (exclamations, points de suspension). "
                "<i>(1 point)</i>"),
    ('q', '5.', "Une élève de CE2 a écrit : « Les enfant aprène a lire avec des dé. » Classez les erreurs selon leur nature et "
                "proposez, pour l’une d’elles, une explication de son origine possible. <i>(1 point)</i>"),
    ('h', 'II. Lexique et compréhension lexicale (3 points)'),
    ('q', '1.', "« La lecture est le fléau de l’enfance » : expliquez le sens propre et le sens figuré du mot « fléau ». Rousseau "
                "condamne-t-il la lecture elle-même ? Justifiez à l’aide du texte. <i>(1 point)</i>"),
    ('q', '2.', "« on fait de la chambre d’un enfant un atelier d’imprimerie » ({l:atelier d’imprimerie}) : identifiez la figure "
                "et expliquez ce qu’elle critique. <i>(1 point)</i>"),
    ('q', '3.', "Analysez la formation du verbe « déchiffrer » ({l:on voudrait essayer de les déchiffrer}) et expliquez son sens "
                "à propos de l’apprentissage de la lecture. <i>(1 point)</i>"),
    ('h', 'III. Réflexion et développement (9 points)'),
    ('p', "<b>« Donnez à l’enfant ce désir, puis laissez là vos bureaux et vos dés, toute méthode lui sera bonne. » Le désir "
          "d’apprendre suffit-il pour apprendre à lire ?</b>"),
    ('p', "Votre réponse prendra appui sur le texte de Jean-Jacques Rousseau, sur vos lectures, votre culture, vos connaissances "
          "et expériences personnelles. Vous présenterez votre propos de façon structurée et argumentée."),
    ('fin',)]))

# ════════════════════════════ MATHÉMATIQUES ════════════════════════════
SUJETS.append(ma('intermediaire', [
    ('Exercice 1 – Problème : un voyage scolaire', '5 points'), ('Exercice 2 – Probabilités', '4 points'),
    ('Exercice 3 – Géométrie et trigonométrie', '4,5 points'), ('Exercice 4 – Fonctions', '3 points'), ('Exercice 5 – Vrai ou faux', '3,5 points')], [
    ('h', 'EXERCICE 1 (5 points)'),
    ('p', "Deux classes de CM2, de 26 et 24 élèves, partent en voyage scolaire pendant trois jours et deux nuits. Les dépenses "
          "prévues sont les suivantes :"),
    ('liste', ["location d’un car : 1 350 € pour l’ensemble du voyage ;",
               "hébergement et repas : 38 € par élève et par nuit ;",
               "activités : 12 € par élève pour l’ensemble du séjour."]),
    ('p', "Les frais des accompagnateurs sont pris en charge par l’école et ne sont pas comptés."),
    ('q', '1.', "Montrer que le coût total du voyage pour les élèves est de 5 750 €."),
    ('q', '2.', "La coopérative scolaire finance 30 % du coût total et la mairie verse une subvention de 1 000 €. Le reste est "
                "partagé également entre les familles des élèves. Calculer la somme demandée à chaque famille."),
    ('q', '3.', "Le conseil d’école souhaite que la participation de chaque famille ne dépasse pas 55 €. La coopérative maintient "
                "sa participation de 30 %. Quel montant minimal la mairie devrait-elle alors verser ?"),
    ('q', '4.', "Le car consomme en moyenne 28 L de gazole aux 100 km. L’aller-retour représente 640 km. Calculer la quantité de "
                "gazole consommée, puis le pourcentage du prix de la location que représente le carburant si le gazole coûte "
                "1,75 € le litre (arrondir à l’unité)."),
    ('h', 'EXERCICE 2 (4 points)'),
    ('p', "On lance deux dés équilibrés à six faces, numérotées de 1 à 6, et on calcule la somme des deux nombres obtenus."),
    ('q', '1.', "Représenter, dans un tableau à double entrée, toutes les issues possibles et les sommes correspondantes."),
    ('q', '2.', "Calculer la probabilité d’obtenir une somme égale à 7, puis celle d’obtenir une somme supérieure ou égale à 10."),
    ('q', '3.', "Un élève affirme : « Il y a autant de chances d’obtenir 7 que d’obtenir 12, car ce sont deux sommes possibles. » "
                "Expliquer son erreur."),
    ('q', '4.', "On joue à un jeu : on gagne si la somme est un nombre premier. Quelle est la probabilité de gagner ?"),
    ('h', 'EXERCICE 3 (4,5 points)'),
    ('p', "Pour rendre la bibliothèque de l’école accessible aux personnes en fauteuil roulant, la commune construit une rampe "
          "d’accès en béton. Elle doit permettre de monter une marche de 0,30 m de hauteur et s’étend sur une longueur "
          "horizontale de 6 m. Le schéma ci-dessous la représente de profil."),
    ('figure', rampe, 12, 4.6, "triangle ABC rectangle en B, vu de profil : AB horizontal de 6 m, BC vertical de 0,30 m, "
                                "[AC] est le plan incliné de la rampe ; schéma pas à l’échelle."),
    ('q', '1.', "La pente d’une rampe est le quotient de la hauteur par la longueur horizontale, exprimé en pourcentage. "
                "Calculer la pente de cette rampe. La réglementation impose une pente inférieure ou égale à 5 % : est-elle respectée ?"),
    ('q', '2.', "Calculer la longueur AC du plan incliné, arrondie au centimètre."),
    ('q', '3.', "Calculer la mesure de l’angle BAC, arrondie au dixième de degré."),
    ('q', '4.', "La rampe a une largeur de 1,40 m. Elle a la forme d’un prisme droit dont la base est le triangle ABC. Calculer le "
                "volume de béton nécessaire, en m³."),
    ('h', 'EXERCICE 4 (3 points)'),
    ('p', "En montagne, on admet que la température de l’air diminue de 0,65 °C chaque fois que l’on s’élève de 100 m. Un jour, "
          "il fait 15 °C au niveau de la mer. On note T(h) la température, en °C, à l’altitude h, en mètres."),
    ('q', '1.', "Justifier que T(h) = 15 − 0,0065h. Quelle est la nature de la fonction T ?"),
    ('q', '2.', "Quelle est la température au sommet d’une station située à 1 200 m d’altitude ?"),
    ('q', '3.', "À partir de quelle altitude la température devient-elle négative ? Arrondir au mètre."),
    ('h', 'EXERCICE 5 (3,5 points)'),
    ('p', "Pour chacune des affirmations suivantes, indiquer si elle est VRAIE ou FAUSSE en justifiant la réponse."),
    ('q', '1.', "<b>Affirmation 1 :</b> le nombre 1 001 est un nombre premier."),
    ('q', '2.', "<b>Affirmation 2 :</b> pour tout nombre entier n, le nombre n² + n est pair."),
    ('q', '3.', "<b>Affirmation 3 :</b> un agrandissement de rapport 3 multiplie les aires par 6."),
    ('q', '4.', "<b>Affirmation 4 :</b> 2/3 est strictement supérieur à 0,666."),
    ('fin',)]))

SUJETS.append(ma('difficile', [
    ('Exercice 1 – Modélisation et fonctions', '5 points'), ('Exercice 2 – Arithmétique', '4 points'),
    ('Exercice 3 – Géométrie dans l’espace', '4,5 points'), ('Exercice 4 – Statistiques', '3 points'),
    ('Exercice 5 – Analyse de productions d’élèves', '3,5 points')], [
    ('h', 'EXERCICE 1 (5 points)'),
    ('p', "Pour la fête de l’école, l’association des parents d’élèves vend des gobelets de jus de fruits. Chaque gobelet lui "
          "coûte 0,80 € et la location du stand coûte 60 €."),
    ('q', '1.', "Le gobelet est vendu 2 €. On note x le nombre de gobelets vendus. Exprimer la recette R(x), le coût C(x) et le "
                "bénéfice B(x) en fonction de x. Combien de gobelets faut-il vendre au minimum pour ne pas perdre d’argent ?"),
    ('p', "Une enquête auprès des familles permet d’estimer que, si le gobelet est vendu au prix de p euros (avec 0,80 ≤ p ≤ 3), "
          "le nombre de gobelets vendus sera N(p) = 300 − 100p."),
    ('q', '2.', "Montrer que le bénéfice, en euros, s’écrit alors f(p) = −100p² + 380p − 300."),
    ('q', '3.', "Compléter le tableau de valeurs ci-dessous (à reproduire sur la copie), puis conjecturer le prix qui rend le bénéfice maximal."),
    ('table', [['p (en €)', '1', '1,5', '1,8', '1,9', '2', '2,5', '3'], ['f(p) (en €)', '', '', '', '', '', '', '']], [2.6, 1.6, 1.6, 1.6, 1.6, 1.6, 1.6, 1.6]),
    ('q', '4.', "Vérifier que f(p) = 61 − 100(p − 1,9)² et en déduire le prix qui rend le bénéfice maximal, ainsi que ce bénéfice "
                "et le nombre de gobelets vendus."),
    ('h', 'EXERCICE 2 (4 points)'),
    ('q', '1.', "Décomposer 360 en produit de facteurs premiers et en déduire le nombre de diviseurs positifs de 360."),
    ('q', '2.', "On choisit un nombre de trois chiffres, par exemple 427, et on l’écrit deux fois de suite : 427 427. Montrer "
                "qu’un nombre obtenu ainsi est toujours divisible par 7, par 11 et par 13."),
    ('q', '3.', "Quel est le reste de la division euclidienne de 2<super>2026</super> par 7 ? On pourra étudier les restes des "
                "premières puissances de 2."),
    ('h', 'EXERCICE 3 (4,5 points)'),
    ('p', "SABCD est une pyramide régulière à base carrée de centre O, avec AB = 6 cm et une hauteur SO = 9 cm. On la coupe par "
          "un plan parallèle à la base, qui coupe la hauteur [SO] au point O’ tel que SO’ = 3 cm. On obtient une petite pyramide "
          "SA’B’C’D’."),
    ('figure', pyramide, 11, 7, "pyramide SABCD à base carrée ABCD (en perspective cavalière, arêtes cachées en pointillés), "
                                 "sommet S au-dessus du centre O de la base, hauteur [SO] ; section A’B’C’D’ parallèle à la base, "
                                 "au tiers supérieur de la hauteur. Figure pas à l’échelle."),
    ('q', '1.', "Calculer le volume de la pyramide SABCD (volume d’une pyramide : aire de la base × hauteur ÷ 3)."),
    ('q', '2.', "Calculer la longueur OA, puis la longueur de l’arête SA, arrondie au millimètre."),
    ('q', '3.', "Quel est le coefficient de réduction qui permet de passer de la pyramide SABCD à la pyramide SA’B’C’D’ ? En "
                "déduire la longueur A’B’ et le volume de la petite pyramide."),
    ('q', '4.', "On remplit d’eau le tronc de pyramide ABCDA’B’C’D’. Quel volume d’eau, en cL, peut-il contenir ? (1 cm³ = 1 mL)"),
    ('h', 'EXERCICE 4 (3 points)'),
    ('p', "Deux classes de CM2 ont passé la même évaluation, notée sur 20. Voici les indicateurs obtenus."),
    ('table', [['Classe', 'Minimum', 'Premier quartile', 'Médiane', 'Troisième quartile', 'Maximum', 'Moyenne'],
               ['A (28 élèves)', '4', '8', '11', '14', '18', '10,9'], ['B (25 élèves)', '6', '9', '10', '12', '15', '10,4']],
     [2.5, 2.2, 2.3, 1.9, 2.5, 2.2, 2.2]),
    ('q', '1.', "Calculer l’étendue et l’écart interquartile de chaque classe. Laquelle a les résultats les plus homogènes ?"),
    ('q', '2.', "Pour chacune des affirmations suivantes, dire si elle est vraie, fausse ou si l’on ne peut pas conclure, en "
                "justifiant : a) « Au moins la moitié des élèves de la classe A ont obtenu 11 ou plus. » b) « Exactement un quart "
                "des élèves de la classe B ont obtenu moins de 9. » c) « La somme des notes de la classe A est supérieure à 300. »"),
    ('q', '3.', "Calculer la moyenne de l’ensemble des 53 élèves, arrondie au dixième."),
    ('h', 'EXERCICE 5 (3,5 points)'),
    ('p', "Le problème suivant a été proposé dans une classe de CM1 : « Léa a 3 paquets de 24 images. Elle en donne 17 à son frère. "
          "Combien d’images lui reste-t-il ? » Voici les réponses de trois élèves."),
    ('table', [['Élève', 'Production'], ['Inès', '3 × 24 = 72 ; 72 − 17 = 55. Il lui reste 55 images.'],
               ['Tom', '24 − 17 = 7 ; 7 × 3 = 21. Il lui reste 21 images.'],
               ['Malik', '3 + 24 = 27 ; 27 − 17 = 10. Il lui reste 10 images.']], [2.5, 12]),
    ('q', '1.', "Résoudre le problème en explicitant les deux étapes du raisonnement."),
    ('q', '2.', "Analyser la procédure de chacun des trois élèves. Pour les réponses erronées, formuler une hypothèse sur l’origine "
                "de l’erreur."),
    ('q', '3.', "Proposer deux aides que l’enseignant pourrait apporter à Malik pour l’amener à comprendre le problème."),
    ('fin',)]))

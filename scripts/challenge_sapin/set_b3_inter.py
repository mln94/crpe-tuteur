# Challenge de janvier 2027 — sujets CRPE Bac + 3, niveau intermédiaire.
from commun import T, EP1, EP2, CALC, sujet as _sujet
from commun import B3_PRES_EP1 as PRES_EP1, B3_PRES_EP2 as PRES_EP2


def sujet(cle, matiere, epreuve, domaine, duree, entete, presentation, exercices, blocs, **k):
    return _sujet('3', 'intermediaire', cle, matiere, epreuve, domaine, duree, entete, presentation, exercices, blocs, **k)


from commun import B3_DUREE_D as DUREE_D
SUJETS = []

# ════════════════════════════ FRANÇAIS ════════════════════════════
SUJETS.append(sujet('francais', 'Francais', EP1, 'Partie A – Français',
    'Durée de l’épreuve : 4 heures (français et mathématiques) · durée indicative de la partie A : 2 heures',
    'Première épreuve d’admissibilité — Partie A – Français',
    [PRES_EP1, "Ce sujet blanc porte sur la partie A (français). Il prend appui sur un texte de moins de cinq cents mots."],
    [('A.1 – Étude de la langue (grammaire, conjugaison, orthographe)', '6 points'),
     ('A.2 – Lexique et compréhension lexicale', '4 points'),
     ('A.3 – Expression écrite (réflexion suscitée par le texte)', '10 points')],
    [('titre', 'Partie A – Français'),
     ('intro', "François Seurel, le narrateur, a quinze ans. Il vit à Sainte-Agathe, dans les bâtiments de l’école où son père, "
               "M. Seurel, est instituteur ; sa mère, qu’il appelle Millie, y fait la petite classe. Un dimanche de novembre, une "
               "visiteuse aux cheveux gris arrive à l’école : veuve, elle vient mettre son fils aîné, Augustin, en pension chez les "
               "Seurel. Pendant qu’elle parle, un pas inconnu se fait entendre dans les greniers de la maison."),
     ('texte', T['meaulnes'], 'Alain-Fournier, <i>Le Grand Meaulnes</i>, première partie, chapitre I, « Le pensionnaire », 1913.', [
         ('fusées', 'pièces de feu d’artifice.'),
         ('moyeu', 'partie centrale d’une roue, que traverse l’axe.'),
         ('ne bronchant pas', 'ne bougeant pas, ne manifestant aucune réaction.')]),
     ('saut',),
     ('h', 'A.1 – Étude de la langue (6 points)'),
     ('q', '1.', "Dans le passage « Il jeta son chapeau par terre […] il m’entraîna vivement en arrière » ({ll:Il jeta son chapeau|vivement en arrière}) : "
                 "a) relever les verbes conjugués et indiquer pour chacun le temps et le mode ; b) expliquer la valeur de chacun des "
                 "temps employés dans ce récit au passé. <i>(1,5 point)</i>"),
     ('q', '2.', "Donner la nature et la fonction des quatre éléments soulignés. <i>(1,5 point)</i>"),
     ('citation', "a) « Nous étions <u>debout</u> tous les trois » ({l:Nous étions debout})<br/>"
                  "b) « <u>Se baissant avec précaution</u>, il mit le feu à la mèche. » ({l:Se baissant avec})<br/>"
                  "c) « les deux fusées avec leurs bouts de mèche en papier <u>que</u> la flamme avait coupés » ({l:avec leurs bouts de mèche})<br/>"
                  "d) « un compagnon <u>silencieux</u> » ({l:un compagnon silencieux})"),
     ('q', '3.', "Justifier l’orthographe des participes passés « coupés, noircis, puis abandonnés » ({l:la flamme avait coupés}) et "
                 "« fixés » ({l:nos trois regards fixés}). Énoncer pour chacun la règle d’accord appliquée. <i>(1,5 point)</i>"),
     ('q', '4.', "Réécrire au discours indirect, en commençant par « Il me dit que… », les paroles suivantes, et indiquer les "
                 "transformations opérées : « — Tiens, dit-il, j’ai trouvé ça dans ton grenier. Tu n’y avais donc jamais regardé ? » "
                 "({l:Tiens, dit-il}). <i>(1,5 point)</i>"),
     ('h', 'A.2 – Lexique et compréhension lexicale (4 points)'),
     ('q', '1.', "Analyser la formation du mot « pensionnaire » (titre du chapitre) et citer deux autres mots de la même famille. "
                 "Expliquer l’expression « le prix de pension » ({l:le prix de pension}). <i>(1 point)</i>"),
     ('q', '2.', "« deux gerbes d’étoiles rouges et blanches » ({l:deux gerbes d’étoiles}) : expliquer le sens du mot « gerbe » dans "
                 "ce contexte, puis nommer et analyser la figure de style employée. <i>(1 point)</i>"),
     ('q', '3.', "« dressé dans la lueur magique » ({l:dressé dans la lueur magique}) : expliquer le sens de l’adjectif « magique » ici, "
                 "en le distinguant de son sens premier. <i>(1 point)</i>"),
     ('q', '4.', "Relever dans le texte les mots et expressions appartenant au champ lexical de l’obscurité et de la lumière. "
                 "Quel effet produit leur opposition dans la présentation du personnage d’Augustin ? <i>(1 point)</i>"),
     ('h', 'A.3 – Expression écrite (10 points)'),
     ('p', "Dans ce passage, l’arrivée d’un nouveau pensionnaire bouleverse l’ordre familier de l’école et fascine aussitôt le "
           "narrateur. En vous appuyant sur ce texte, sur vos lectures et sur votre expérience, vous vous demanderez en quoi "
           "l’arrivée d’un personnage inconnu peut bouleverser un groupe et susciter la fascination, dans la vie comme dans "
           "la littérature."),
     ('p', "Vous rédigerez un texte argumenté et structuré d’une quarantaine de lignes. La qualité de la langue (syntaxe, "
           "orthographe, lexique) sera prise en compte dans l’évaluation."),
     ('fin',)]))

# ════════════════════════════ MATHÉMATIQUES ════════════════════════════
SUJETS.append(sujet('maths', 'Maths', EP1, 'Partie B – Mathématiques',
    'Durée de l’épreuve : 4 heures (français et mathématiques) · durée indicative de la partie B : 2 heures',
    'Première épreuve d’admissibilité — Partie B – Mathématiques',
    [PRES_EP1, "Ce sujet blanc porte sur la partie B (mathématiques)."],
    [('Exercice 1 – La galette des rois', '4 points'), ('Exercice 2 – Soldes et abonnements', '5 points'),
     ('Exercice 3 – La piste de luge', '4 points'), ('Exercice 4 – Arithmétique', '3 points'),
     ('Exercice 5 (questionnaire à choix multiples)', '4 points')],
    [('titre', 'Partie B – Mathématiques'),
     ('p', "Il sera tenu compte de la clarté des raisonnements et de la qualité de la rédaction dans l’appréciation des copies. "
           "Pour l’ensemble du sujet, la réponse à chaque question doit être justifiée, sauf mention contraire."),
     ('h', 'Exercice 1 – La galette des rois (4 points)'),
     ('p', "Une boulangerie fabrique des galettes rondes de 28 cm de diamètre."),
     ('q', '1.', "Une galette est partagée en 8 parts identiques. Quelle est la mesure, en degrés, de l’angle de chaque part ?"),
     ('q', '2.', "Calculer l’aire de la surface de la galette, puis l’aire de la surface d’une part. Arrondir au cm² près."),
     ('q', '3.', "En janvier, la boulangerie vend 240 galettes : 35 % sont à la frangipane, les 5/12 sont aux pommes et les autres "
                 "sont briochées. a) Calculer le nombre de galettes de chaque sorte. b) Quelle fraction du nombre total de galettes "
                 "représentent les galettes briochées ? Donner la réponse sous forme de fraction irréductible."),
     ('q', '4.', "Une fève est cachée au hasard dans l’une des 8 parts d’une galette. Lors d’un goûter, Léa mange 2 parts. Quelle est "
                 "la probabilité qu’elle trouve la fève ?"),
     ('h', 'Exercice 2 – Soldes et abonnements (5 points)'),
     ('p', "<b>Partie A.</b> Pendant les soldes d’hiver, un manteau affiché 120 € bénéficie d’une remise de 30 %."),
     ('q', '1.', "Calculer le prix du manteau après cette remise."),
     ('q', '2.', "En fin de soldes, une seconde remise de 20 % est appliquée sur le prix déjà soldé. Calculer le nouveau prix."),
     ('q', '3.', "Un client affirme : « Avec 30 % puis 20 %, le manteau est finalement soldé à 50 %. » A-t-il raison ? Calculer le "
                 "pourcentage de réduction global."),
     ('p', "<b>Partie B.</b> Pour reprendre le sport en janvier, Samir compare deux formules d’une salle de sport :"),
     ('liste', ["formule A : 25 € par mois, sans frais d’inscription ;",
                "formule B : 90 € de frais d’inscription, puis 12 € par mois."]),
     ('q', '4.', "On note <i>x</i> le nombre de mois d’abonnement. Exprimer en fonction de <i>x</i> le coût <i>f</i>(<i>x</i>) avec la "
                 "formule A et le coût <i>g</i>(<i>x</i>) avec la formule B."),
     ('q', '5.', "Samir utilise un tableur : la ligne 1 contient le nombre de mois (cellule B1 : 1, C1 : 2…), la ligne 2 le coût de la "
                 "formule A et la ligne 3 le coût de la formule B. Quelle formule a-t-il saisie dans la cellule B3 avant de la "
                 "recopier vers la droite ?"),
     ('q', '6.', "À partir de combien de mois d’abonnement la formule B devient-elle strictement plus avantageuse ? Justifier par "
                 "un calcul."),
     ('h', 'Exercice 3 – La piste de luge (4 points)'),
     ('p', "Une piste de luge rectiligne relie un point D, en haut de la pente, à un point A, en bas. On modélise la situation par "
           "un triangle ADH rectangle en H, où H est le point situé à la verticale de D, au niveau de A. La longueur de la piste "
           "est DA = 50 m et le dénivelé est DH = 14 m."),
     ('q', '1.', "Calculer la distance horizontale AH."),
     ('q', '2.', "Calculer la mesure de l’angle DAH, arrondie au degré près."),
     ('q', '3.', "Un fanion est planté en un point M de la piste [AD], à 20 m de A. On note N le point de [AH] situé à la verticale "
                 "de M. Calculer la hauteur MN du point M au-dessus du niveau de A."),
     ('q', '4.', "Une luge descend la piste en 8 secondes. Calculer sa vitesse moyenne en m/s, puis en km/h."),
     ('h', 'Exercice 4 – Arithmétique (3 points)'),
     ('q', '1.', "Pour la fête de la nouvelle année, une école dispose de 156 papillotes et de 117 marrons glacés. On veut "
                 "confectionner le plus grand nombre possible de sachets identiques, en utilisant toutes les friandises. "
                 "a) Décomposer 156 et 117 en produits de facteurs premiers. b) Combien de sachets peut-on réaliser ? Quelle est la "
                 "composition de chaque sachet ?"),
     ('q', '2.', "Le nombre 2027 est-il premier ? Justifier la méthode employée."),
     ('h', 'Exercice 5 – Questionnaire à choix multiples (4 points)'),
     ('p', "Pour chaque question, une seule réponse est exacte. Indiquer sur la copie le numéro de la question et la lettre de la "
           "réponse choisie, puis justifier. Une réponse exacte et justifiée rapporte 1 point ; une réponse non justifiée ne "
           "rapporte aucun point."),
     ('table', [['Question', 'Réponse A', 'Réponse B', 'Réponse C', 'Réponse D'],
                ['1. 3/4 + 5/6 est égal à :', '8/10', '19/12', '15/24', '4/3'],
                ['2. Un car parcourt 45 km en 36 minutes. Sa vitesse moyenne est :', '45 km/h', '62,5 km/h', '75 km/h', '125 km/h'],
                ['3. Si l’on double la longueur de l’arête d’un cube, son volume est multiplié par :', '2', '4', '6', '8'],
                ['4. On lance un dé équilibré à six faces. La probabilité d’obtenir un nombre premier est :', '1/3', '1/2', '2/3', '5/6']],
      [6.6, 2.1, 2.1, 2.1, 2.1]),
     ('fin',)], regle=CALC))

# ════════════════════════════ HISTOIRE-GÉOGRAPHIE ════════════════════════════
SUJETS.append(sujet('histoire-geographie', 'Histoire-Geographie', EP2, 'Domaine – Histoire-géographie', DUREE_D,
    'Seconde épreuve d’admissibilité — Histoire-géographie', [PRES_EP2],
    [('Partie 1 – Repères chronologiques', '5 points'), ('Partie 2 – Histoire', '8 points'), ('Partie 3 – Géographie', '7 points')],
    [('titre', 'Domaine – Histoire-géographie'),
     ('h', 'Partie 1 – Repères chronologiques (5 points)'),
     ('q', '1.1', "Associer chacun des huit événements suivants à sa date, choisie dans la liste proposée, puis les classer dans "
                  "l’ordre chronologique. <i>(3 points)</i>"),
     ('table', [['Événements', 'Dates (dans le désordre)'],
                ['a. Le traité de Verdun partage l’empire de Charlemagne', '1792'],
                ['b. L’invention de l’imprimerie à caractères mobiles par Gutenberg', '1989'],
                ['c. L’édit de Nantes', '843'],
                ['d. La mort de Louis XIV', '1914'],
                ['e. La naissance de la Première République', 'vers 1450'],
                ['f. Le début de la Première Guerre mondiale', '1598'],
                ['g. L’appel du général de Gaulle à poursuivre le combat', '1715'],
                ['h. La chute du mur de Berlin', '1940']], [10.5, 5.5]),
     ('q', '1.2', "Pour chaque événement, indiquer le siècle et la grande période de l’histoire à laquelle il appartient (Antiquité, "
                  "Moyen Âge, Temps modernes, Époque contemporaine). <i>(2 points)</i>"),
     ('h', 'Partie 2 – Histoire : la France dans la Seconde Guerre mondiale (8 points)'),
     ('p', "<b>Document 1 — Affiche « À tous les Français » du général de Gaulle, imprimée et placardée à Londres en août 1940 (extrait)</b>"),
     ('citation', "« La France a perdu une bataille ! Mais la France n’a pas perdu la guerre ! »"),
     ('p', "<b>Document 2 — Ordonnance du 21 avril 1944 portant organisation des pouvoirs publics en France après la Libération, "
           "article 17</b>"),
     ('citation', "« Les femmes sont électrices et éligibles dans les mêmes conditions que les hommes. »"),
     ('q', '2.1', "Présenter la situation de la France en juin 1940 : défaite, armistice, partage du territoire, régime de Vichy. "
                  "<i>(2 points)</i>"),
     ('q', '2.2', "Présenter le document 1 (auteur, date, lieu, destinataires) et expliquer son message. Que signifie s’engager dans la "
                  "Résistance ? Donner deux exemples de formes de résistance. <i>(2,5 points)</i>"),
     ('q', '2.3', "En vous appuyant sur le document 2, montrer que la Libération est aussi un moment de refondation de la démocratie "
                  "en France. Citer une autre mesure prise à la Libération. <i>(2 points)</i>"),
     ('q', '2.4', "Définir la collaboration d’État et citer deux exemples de la participation du régime de Vichy à la persécution "
                  "des Juifs de France. <i>(1,5 point)</i>"),
     ('h', 'Partie 3 – Géographie : le tourisme d’hiver en montagne (7 points)'),
     ('p', "<b>Document 3 — Une station de sports d’hiver des Alpes du Nord (présentation rédigée pour ce sujet)</b>"),
     ('p', "Créée dans les années 1960 sur un alpage presque désert, la station accueille aujourd’hui plus de 30 000 lits "
           "touristiques pour quelques centaines d’habitants permanents. Immeubles de résidences, remontées mécaniques, canons à "
           "neige, parkings et commerces se concentrent au pied des pistes, à 1 800 m d’altitude. L’hiver, la route d’accès est "
           "saturée le samedi, jour des arrivées et des départs. Les hivers moins enneigés conduisent la commune à développer de "
           "nouvelles activités : randonnée, VTT, séminaires d’entreprise, festivals d’été."),
     ('doc', 'avoriaz', 'Document 4 — Avoriaz (Haute-Savoie), station de sports d’hiver créée à la fin des années 1960, vers '
             '1 800 m d’altitude : vue aérienne en été', 13,
      "photographie aérienne en été : au premier plan, une station compacte d’immeubles de résidence de plusieurs étages, "
      "construite sur un replat en bord de falaise ; des routes, des parkings et quelques équipements ; à l’arrière-plan, des "
      "versants boisés et des sommets alpins sans neige."),
     ('doc', 'france_relief', 'Document 5 — Carte du relief de la France métropolitaine', 11,
      "carte de la France métropolitaine en relief, sans noms : les reliefs élevés apparaissent en teintes brunes et blanches "
      "(Alpes à l’est, Pyrénées au sud-ouest, Massif central au centre-sud, Jura, Vosges, Corse), les plaines en vert."),
     ('q', '3.1', "Identifier dans les documents 3 et 4 les aménagements liés au tourisme et les acteurs qui ont pu en décider. "
                  "<i>(2 points)</i>"),
     ('q', '3.2', "Expliquer les contrastes de peuplement et d’activité que connaît une station au cours de l’année. "
                  "<i>(1,5 point)</i>"),
     ('q', '3.3', "Montrer que le changement climatique remet en question le modèle de ces stations. Quelles adaptations sont "
                  "envisagées ? <i>(2 points)</i>"),
     ('q', '3.4', "À l’aide du document 5, localiser les Alpes du Nord, puis nommer et localiser les cinq autres grands massifs "
                  "montagneux de la France métropolitaine. <i>(1,5 point)</i>"),
     ('fin',)]))

# ════════════════════════════ EMC ════════════════════════════
SUJETS.append(sujet('emc', 'EMC', EP2, 'Domaine – Enseignement moral et civique', DUREE_D,
    'Seconde épreuve d’admissibilité — Enseignement moral et civique', [PRES_EP2],
    [('Partie 1 – Les libertés et leurs limites', '6 points'), ('Partie 2 – Lutter contre le harcèlement', '7 points'),
     ('Partie 3 – S’engager pour l’intérêt général', '7 points')],
    [('titre', 'Domaine – Enseignement moral et civique'),
     ('p', "Répondre de façon concise et précise aux questions suivantes."),
     ('h', 'Partie 1 – Les libertés et leurs limites (6 points)'),
     ('p', "<b>Document 1 — Déclaration des droits de l’homme et du citoyen du 26 août 1789 (extraits)</b>"),
     ('citation', "Article 1er. Les hommes naissent et demeurent libres et égaux en droits. Les distinctions sociales ne peuvent "
                  "être fondées que sur l’utilité commune.<br/>"
                  "Article 4. La liberté consiste à pouvoir faire tout ce qui ne nuit pas à autrui : ainsi, l’exercice des droits "
                  "naturels de chaque homme n’a de bornes que celles qui assurent aux autres membres de la société la jouissance de "
                  "ces mêmes droits. Ces bornes ne peuvent être déterminées que par la loi.<br/>"
                  "Article 11. La libre communication des pensées et des opinions est un des droits les plus précieux de l’Homme : "
                  "tout citoyen peut donc parler, écrire, imprimer librement, sauf à répondre de l’abus de cette liberté dans les "
                  "cas déterminés par la loi."),
     ('q', '1.1', "Présenter le document 1 : contexte de sa rédaction et place de ce texte dans le droit français actuel. "
                  "<i>(2 points)</i>"),
     ('q', '1.2', "Expliquer, avec vos mots, la définition de la liberté donnée par l’article 4. Qui fixe les limites de la "
                  "liberté ? <i>(2 points)</i>"),
     ('q', '1.3', "La liberté d’expression (article 11) connaît des limites fixées par la loi. Donner deux exemples de propos "
                  "interdits aujourd’hui, en précisant pourquoi. <i>(2 points)</i>"),
     ('h', 'Partie 2 – Lutter contre le harcèlement (7 points)'),
     ('p', "<b>Document 2 — Le harcèlement scolaire dans la loi (présentation simplifiée de l’article L. 111-6 du Code de l’éducation, issu de la loi du 2 mars 2022)</b>"),
     ('citation', "Aucun élève ne doit subir de faits de harcèlement, c’est-à-dire des propos ou des comportements répétés, commis à "
                  "l’école ou en marge de la vie scolaire, qui ont pour objet ou pour effet de dégrader ses conditions "
                  "d’apprentissage et peuvent porter atteinte à ses droits, à sa dignité ou à sa santé. Ces faits peuvent "
                  "constituer un délit, le harcèlement scolaire, puni par le Code pénal."),
     ('q', '2.1', "Définir le harcèlement scolaire en précisant les critères qui le distinguent d’un simple conflit entre élèves. "
                  "<i>(2 points)</i>"),
     ('q', '2.2', "Expliquer pourquoi le rôle des témoins est déterminant dans la lutte contre le harcèlement. <i>(1,5 point)</i>"),
     ('q', '2.3', "Présenter deux actions qu’une école peut mettre en place pour prévenir le harcèlement et y répondre. "
                  "<i>(2 points)</i>"),
     ('q', '2.4', "Qu’est-ce que le cyberharcèlement ? En quoi se distingue-t-il du harcèlement « hors ligne » ? Indiquer le numéro "
                  "national gratuit permettant de signaler une situation de harcèlement. <i>(1,5 point)</i>"),
     ('h', 'Partie 3 – S’engager pour l’intérêt général (7 points)'),
     ('q', '3.1', "Qu’est-ce que s’engager ? Donner trois exemples d’engagement, l’un à l’école, l’autre dans la commune, le dernier "
                  "dans une association. <i>(2 points)</i>"),
     ('q', '3.2', "L’élection des délégués de classe permet de faire vivre les principes de la démocratie. Lesquels ? Quelles règles "
                  "garantissent la sincérité d’un scrutin en France ? <i>(2,5 points)</i>"),
     ('q', '3.3', "Définir l’intérêt général. Montrer, à partir de l’exemple de la lutte contre le gaspillage alimentaire "
                  "(loi du 11 février 2016), comment l’engagement des citoyens et la loi y contribuent. <i>(2,5 points)</i>"),
     ('fin',)]))

# ════════════════════════════ SCIENCES ET TECHNOLOGIE ════════════════════════════
SUJETS.append(sujet('sciences-technologie', 'Sciences-Technologie', EP2, 'Domaine – Sciences et technologie', DUREE_D,
    'Seconde épreuve d’admissibilité — Sciences et technologie', [PRES_EP2],
    [('1 – La matière (physique-chimie)', '6 points'), ('2 – Le vivant (sciences de la vie et de la Terre)', '8 points'),
     ('3 – Objets techniques (technologie)', '6 points')],
    [('titre', 'Domaine – Sciences et technologie'),
     ('p', "<b>L’hiver, un laboratoire.</b> Le froid de janvier offre de nombreuses occasions d’observer et de comprendre des "
           "phénomènes scientifiques et techniques."),
     ('h', '1 – La matière (6 points)'),
     ('q', '1.1', "On remplit à ras bord une petite bouteille en plastique avec 500 g d’eau, la ferme et la place une nuit au "
                  "congélateur. Le lendemain, la bouteille est déformée. Nommer le changement d’état observé et indiquer à quelle "
                  "température il se produit sous la pression atmosphérique normale. <i>(1,5 point)</i>"),
     ('q', '1.2', "Quelle est la masse de la glace obtenue ? Justifier, puis décrire une expérience simple permettant de le "
                  "vérifier. <i>(1,5 point)</i>"),
     ('q', '1.3', "La masse volumique de l’eau liquide est de 1 g/cm³, celle de la glace de 0,92 g/cm³. Calculer le volume occupé "
                  "par l’eau puis par la glace, et expliquer la déformation de la bouteille. <i>(1,5 point)</i>"),
     ('q', '1.4', "On entend souvent dire : « On met du sel sur les routes parce que le sel réchauffe la neige. » Expliquer pourquoi "
                  "cette conception est erronée et ce que permet réellement le sel. <i>(1,5 point)</i>"),
     ('h', '2 – Le vivant (8 points)'),
     ('p', "<b>Document 1 — Quelques animaux en hiver (données simplifiées)</b>"),
     ('table', [['Animal', 'Comportement en hiver'],
                ['Hérisson', 'Dort dans un nid de feuilles ; sa température corporelle descend vers 5 °C ; il ne mange pas.'],
                ['Hirondelle', 'Quitte la France à l’automne pour l’Afrique, où elle trouve des insectes.'],
                ['Écureuil roux', 'Reste actif ; se nourrit des réserves de graines cachées à l’automne.'],
                ['Grenouille rousse', 'S’enfouit dans la vase au fond d’une mare ; ses activités sont très ralenties.'],
                ['Mésange charbonnière', 'Reste active ; cherche sa nourriture dans les mangeoires et les arbres.']], [4, 12]),
     ('q', '2.1', "À partir du document 1, classer ces animaux selon leur stratégie face à l’hiver, en nommant chaque stratégie. "
                  "<i>(2 points)</i>"),
     ('q', '2.2', "Expliquer en quoi l’hibernation du hérisson lui permet de survivre à une période où la nourriture manque. "
                  "<i>(2 points)</i>"),
     ('doc', 'germination', 'Document 2 — La germination d’une graine de haricot (planche de Gaston Bonnier, fin du '
             'XIX<super>e</super> siècle)', 5,
      "planche botanique ancienne en noir et blanc : en haut, une graine de haricot ouverte en deux montrant les cotylédons, "
      "la radicule, la tigelle et la gemmule ; en dessous, un haricot germé avec ses racines, sa tige, ses deux cotylédons qui "
      "verdissent et ses premières feuilles."),
     ('q', '2.3', "À l’aide du document 2, nommer les parties de la graine et indiquer ce que devient chacune lors de la germination. "
                  "Décrire ensuite un protocole expérimental, avec un témoin, permettant de montrer que la graine a besoin d’eau "
                  "pour germer, et les résultats attendus. <i>(2,5 points)</i>"),
     ('q', '2.4', "Les arbres à feuilles caduques perdent leurs feuilles en automne. Expliquer comment ils passent l’hiver et "
                  "montrer qu’ils ne sont pas morts. <i>(1,5 point)</i>"),
     ('h', '3 – Objets techniques (6 points)'),
     ('doc', 'velo', 'Document 3 — Transmission d’un vélo : chaîne et pignons de la roue arrière', 9,
      "photographie en gros plan : une chaîne de vélo engrenée sur une cassette de plusieurs pignons dentés de tailles "
      "différentes, fixés sur le moyeu de la roue arrière."),
     ('p', "On étudie la transmission d’un vélo : le pédalier entraîne un plateau de 48 dents relié "
           "par une chaîne à un pignon de 16 dents, solidaire de la roue arrière. Le diamètre de la roue est de 70 cm."),
     ('q', '3.1', "Combien de tours la roue arrière effectue-t-elle quand le cycliste fait un tour de pédalier ? Le plateau et le "
                  "pignon tournent-ils dans le même sens ? <i>(2 points)</i>"),
     ('q', '3.2', "Calculer la distance parcourue par le vélo pour un tour de pédalier. Arrondir au centimètre. <i>(2 points)</i>"),
     ('q', '3.3', "Pour gravir une côte, le cycliste place la chaîne sur un pignon de 24 dents. Calculer le nouveau nombre de tours "
                  "de roue par tour de pédalier, puis expliquer pourquoi ce choix facilite la montée et ce qu’il fait perdre. "
                  "<i>(2 points)</i>"),
     ('fin',)]))

# ════════════════════════════ ARTS ════════════════════════════
SUJETS.append(sujet('arts', 'Arts', EP2, 'Domaine – Arts', DUREE_D,
    'Seconde épreuve d’admissibilité — Arts', [PRES_EP2],
    [('2.1 – Arts plastiques', '7 points'), ('2.2 – Éducation musicale', '7 points'), ('2.3 – Histoire des arts', '6 points')],
    [('titre', 'Domaine – Arts'),
     ('h', '2.1 Arts plastiques – Représenter l’hiver (7 points)'),
     ('p', "Pieter BRUEGEL l’Ancien (vers 1525-1569), <i>Les Chasseurs dans la neige</i>, 1565, huile sur bois, 117 × 162 cm, "
           "Vienne, Kunsthistorisches Museum."),
     ('doc', 'bruegel_chasseurs', 'Document 1 — Pieter Bruegel l’Ancien, <i>Les Chasseurs dans la neige</i>, 1565', 14,
      "au premier plan à gauche, trois chasseurs et leurs chiens rentrent, de dos, en haut d’une colline enneigée, près d’une "
      "auberge devant laquelle on attise un feu. La pente mène vers une vallée où des villageois patinent et jouent sur des "
      "étangs gelés. Des arbres nus rythment la composition en diagonale. À l’arrière-plan se dressent des montagnes aux "
      "sommets acérés, sous un ciel gris-vert ; un oiseau noir plane au-dessus de la vallée. La palette est réduite au blanc, "
      "aux bruns et aux verts froids."),
     ('q', 'a.', "Analyser les choix plastiques du peintre (composition, couleurs, plans, point de vue) et montrer comment ils "
                 "rendent sensible le froid de l’hiver. <i>(4 points)</i>"),
     ('q', 'b.', "Situer cette œuvre dans son contexte artistique (la peinture flamande du XVI<super>e</super> siècle), puis "
                 "expliquer ce qu’est la perspective atmosphérique et la repérer dans le tableau. <i>(3 points)</i>"),
     ('h', '2.2 Éducation musicale (7 points)'),
     ('p', "Antonio VIVALDI (1678-1741), <i>L’Hiver</i>, concerto pour violon n° 4 en fa mineur, extrait des <i>Quatre Saisons</i> "
           "(<i>Le Quattro Stagioni</i>), publié en 1725. Premier mouvement : <i>Allegro non molto</i>."),
     ('q', 'a.', "Vivaldi a accompagné chacun des quatre concertos d’un sonnet décrivant la saison. Expliquer ce qu’est une "
                 "« musique à programme » et citer un autre exemple d’œuvre de ce type. <i>(2 points)</i>"),
     ('q', 'b.', "Quels éléments musicaux (tempo, nuances, timbres, répétitions, notes répétées) un compositeur peut-il employer pour "
                 "évoquer le froid, le vent ou le grelottement ? <i>(2 points)</i>"),
     ('q', 'c.', "Définir les termes « concerto », « soliste » et « tutti », puis expliquer comment ils s’articulent dans un "
                 "concerto de l’époque baroque. <i>(3 points)</i>"),
     ('h', '2.3 Histoire des arts (6 points)'),
     ('doc', 'monet_pie', 'Document 2 — Claude Monet, <i>La Pie</i>, 1868-1869, huile sur toile, Paris, musée d’Orsay', 13,
      "un paysage de campagne enneigé baigné de lumière : une barrière de bois et une petite porte en treillis au premier plan, "
      "sur laquelle est perchée une pie noire ; des ombres bleutées s’étirent sur la neige ; à l’arrière-plan, une maison et des "
      "arbres couverts de neige."),
     ('q', 'a.', "Claude Monet a peint <i>La Pie</i> (1868-1869, Paris, musée d’Orsay) en plein air, dans la neige. Comparer "
                 "brièvement la manière dont Bruegel et Monet représentent l’hiver, en les situant dans leur époque. "
                 "<i>(3 points)</i>"),
     ('q', 'b.', "Présenter l’impressionnisme (dates, principaux artistes, sujets, techniques) et montrer en quoi <i>La Pie</i>, "
                 "peinte avant la première exposition du groupe, en annonce déjà les recherches. <i>(3 points)</i>"),
     ('fin',)]))

# ════════════════════════════ ANGLAIS ════════════════════════════
SUJETS.append(sujet('anglais', 'Anglais', EP2, 'Domaine – Langue vivante : anglais', DUREE_D,
    'Seconde épreuve d’admissibilité — Anglais', [PRES_EP2],
    [('4.1 – Compréhension', '10 points'), ('4.2 – Expression (120 mots environ au total)', '10 points')],
    [('titre', 'Domaine – Langue vivante : anglais'),
     ('h', 'The Lonely Schoolboy'),
     ('intro', "On the night of Christmas Eve, the miser Ebenezer Scrooge is visited by the Ghost of Christmas Past, who takes him back to the "
               "scenes of his childhood. They arrive at the school where young Scrooge was a pupil."),
     ('texte', T['carol'], 'Charles Dickens, <i>A Christmas Carol</i>, Stave Two, 1843.', [
         ('cupola', 'small dome on a roof.'),
         ('deal forms', 'benches made of pine or fir wood.'),
         ('Valentine and Orson, Ali Baba', 'heroes of tales and romances read by children at the time.')]),
     ('h', '4.1 – Compréhension (10 points)'),
     ('p', "Answer the following questions in English, using your own words unless you are asked to quote."),
     ('q', '1.', "Where are Scrooge and the Ghost, and who is the boy they see? <i>(1,5 point)</i>"),
     ('q', '2.', "Describe the building and the schoolroom. Quote three words or phrases showing that the place is sad and "
                 "neglected. <i>(2 points)</i>"),
     ('q', '3.', "What do we learn about the boy’s situation at Christmas time? What keeps him company? <i>(2 points)</i>"),
     ('q', '4.', "How does Scrooge react to the scene? Find two contrasting reactions and explain them. <i>(2 points)</i>"),
     ('q', '5.', "What does this passage suggest about the power of books and imagination for a lonely child? <i>(1,5 point)</i>"),
     ('q', '6.', "Translate into French from “They went, the Ghost and Scrooge” to “as he used to be” ({ll:They went, the Ghost|as he used to be}). "
                 "<i>(1 point)</i>"),
     ('h', '4.2 – Expression (10 points)'),
     ('p', "Answer both questions in English (about 120 words in all)."),
     ('q', '1.', "Holidays are over and pupils are back at school. Write a short text describing a book or a story that kept you "
                 "company as a child, and explain why it mattered to you. <i>(5 points)</i>"),
     ('q', '2.', "Do you think a story like <i>A Christmas Carol</i> can still change the way people behave today? Give your "
                 "opinion and support it with examples. <i>(5 points)</i>"),
     ('fin',)]))

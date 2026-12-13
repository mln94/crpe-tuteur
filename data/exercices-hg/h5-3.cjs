// Histoire 5e · Thème 3 · Transformations de l'Europe et ouverture sur le monde aux XVIe et XVIIe siècles
const pt = (lon, lat, num, label, pos) => ({ lon, lat, num, label, pos });

module.exports = {
  discipline: 'histoire', classe: '5e',
  thematique: 'Transformations de l’Europe et ouverture sur le monde aux XVIe et XVIIe siècles',
  figures(L) {
    L.carte({ nom: 'h53-carte-decouvertes.svg', titre: 'Trois grands voyages de découverte (1492-1522), trajets simplifiés', etendue: [[-125, -50], [125, 62]], projection: 'naturalEarth', largeur: 680, contourPays: false,
      points: [pt(-6.89, 37.23, null, 'Palos', 'h'), pt(-9.14, 38.72, null, 'Lisbonne', 'g'), pt(-74.5, 24.0, null, 'Bahamas', 'g'), pt(75.78, 11.25, null, 'Calicut', 'd'), pt(18.47, -34.36, null, 'Cap de Bonne-Espérance', 'b')],
      fleches: [
        { de: [-8, 36.5], vers: [-73, 24.5], label: 'A (1492)', couleur: '#dc2626', courbe: -0.12 },
        { de: [-11, 37], vers: [15, -36], label: 'B (1497-1498)', couleur: '#2563eb', courbe: 0.25 },
        { de: [20, -36], vers: [74, 10], couleur: '#2563eb', courbe: 0.2 },
        { de: [-10, 35], vers: [-66, -50], label: 'C (1519-1522)', couleur: '#16a34a', courbe: -0.16 },
      ],
      textes: [{ lon: -40, lat: 10, texte: 'Océan Atlantique', italique: true }, { lon: 75, lat: -15, texte: 'Océan Indien', italique: true }, { lon: -110, lat: -10, texte: 'Océan Pacifique', italique: true }],
      source: 'Fond de carte : Natural Earth' });
    L.carte({ nom: 'h53-carte-mediterranee.svg', titre: 'Lieux de la rivalité entre Habsbourg et Ottomans (XVe-XVIe siècles)', etendue: [[-10, 33], [36, 51]], contourPays: false,
      points: [pt(28.98, 41.01, 1), pt(16.37, 48.21, 2), pt(18.68, 45.99, 3), pt(21.3, 38.25, 4), pt(-3.6, 37.18, 5)],
      textes: [{ lon: 17, lat: 35.2, texte: 'Mer Méditerranée', italique: true, taille: 13 }],
      source: 'Fond de carte : Natural Earth (côtes actuelles)' });
    L.frise({ nom: 'h53-frise-religion.svg', titre: 'Réformes et conflits religieux en France (1517-1685)', debut: 1500, fin: 1700, pas: 20,
      evenements: [
        { date: 1517, texte: '1517\nThèses de Luther', haut: true, niveau: 1 }, { date: 1534, texte: '1534\nAffaire des Placards', haut: false, niveau: 1 },
        { date: 1572, texte: '1572\nSaint-Barthélemy', haut: true, niveau: 2 }, { date: 1598, texte: '1598\nÉdit de Nantes', haut: false, niveau: 1 },
        { date: 1685, texte: '1685\nRévocation de l’édit de Nantes', haut: true, niveau: 1, ancre: 'end' },
      ],
      periodes: [{ de: 1562, a: 1598, texte: 'Guerres de Religion', couleur: '#dc2626', rang: 0 }] });
  },
  sousThemes: [
    {
      nom: 'Le monde au temps de Charles Quint et Soliman le Magnifique',
      synthese: `**L'Europe s'ouvre au monde (XVe-XVIe siècles)**

**Les grandes découvertes** : les Portugais et les Espagnols cherchent une route maritime vers les épices et l'or d'Asie, en contournant les intermédiaires ottomans et vénitiens.
- **Christophe Colomb** (pour les Rois catholiques d'Espagne) atteint les Bahamas en **1492** en croyant arriver en Asie.
- **Vasco de Gama** (Portugal) contourne l'Afrique par le cap de Bonne-Espérance et atteint **Calicut**, en Inde, en **1498**.
- L'expédition de **Magellan** (1519-1522), achevée par Elcano, réalise le premier tour du monde.
- Progrès techniques : caravelle, boussole, astrolabe, cartes (portulans).

**Les empires coloniaux** : les **conquistadors** détruisent les empires aztèque (Cortés, 1519-1521) et inca (Pizarro, à partir de 1532). Les populations amérindiennes s'effondrent (violences, travail forcé, épidémies). Le traité de **Tordesillas (1494)** partage les terres à découvrir entre l'Espagne et le Portugal. Une **traite atlantique** se développe pour fournir des esclaves africains.

**Deux grands souverains** :
- **Charles Quint** (roi d'Espagne en 1516, empereur en 1519, jusqu'en 1556), à la tête d'un empire « sur lequel le soleil ne se couche jamais » (Espagne, Pays-Bas, Saint-Empire, Italie du Sud, Amérique).
- **Soliman le Magnifique** (1520-1566), sultan ottoman : il prend Belgrade (1521), bat les Hongrois à **Mohács (1526)**, assiège **Vienne (1529)** et domine la Méditerranée orientale.
- La Méditerranée se recompose : fin de la Reconquista avec la prise de **Grenade (1492)**, rivalité navale, victoire chrétienne de **Lépante (1571)**. François Ier s'allie à Soliman contre Charles Quint.

C'est une **première mondialisation** : échanges de produits, de plantes (maïs, pomme de terre, tomate, cacao), de métaux précieux et d'hommes entre les continents.`,
      definitions: `Grandes découvertes : voyages d'exploration européens des XVe-XVIe siècles qui font connaître de nouvelles routes et de nouveaux continents.
Caravelle : navire léger et maniable, adapté aux voyages en haute mer.
Conquistador : conquérant espagnol de l'Amérique au XVIe siècle.
Empire colonial : ensemble de territoires conquis et dominés par un État européen.
Sultan : souverain de l'Empire ottoman.
Première mondialisation : mise en relation des différentes parties du monde par les échanges, à partir du XVIe siècle.
Traite : commerce des êtres humains réduits en esclavage.`,
      notions: [
        ['Connaître les grands voyages de découverte et les localiser.',
          { e: 'Document : carte de trois grands voyages de découverte (1492-1522), trajets simplifiés A, B et C.', fig: 'h53-carte-decouvertes.svg',
            q: 'Associez chaque trajet (A, B, C) à son navigateur : Vasco de Gama, Magellan, Christophe Colomb.',
            r: 'A (1492) : Christophe Colomb, de Palos aux Bahamas. B (1497-1498) : Vasco de Gama, de Lisbonne à Calicut en Inde, en contournant l’Afrique par le cap de Bonne-Espérance. C (1519-1522) : l’expédition de Magellan, premier tour du monde (seul le début du trajet est représenté).' },
          { e: 'Document : carte de trois grands voyages de découverte (1492-1522), trajets simplifiés A, B et C.', fig: 'h53-carte-decouvertes.svg',
            q: 'Quel était l’objectif commun de ces voyages ? Expliquez pourquoi Colomb et Gama prennent des routes différentes.',
            r: 'Tous cherchent une route maritime directe vers l’Asie et ses richesses (épices, soie, or), pour éviter les intermédiaires ottomans et vénitiens qui contrôlent le commerce par la Méditerranée. Les Portugais, depuis le XVe siècle, longent l’Afrique vers le sud et l’est : Vasco de Gama contourne le continent et atteint l’Inde en 1498. Colomb, persuadé que la Terre est ronde et que l’Asie n’est pas très loin à l’ouest, traverse l’Atlantique pour l’Espagne : il atteint en 1492 un continent inconnu des Européens, l’Amérique, sans le savoir.' }],
        ['Identifier les innovations qui rendent possibles les voyages.',
          { q: 'Citez trois innovations techniques qui permettent les grandes découvertes.',
            r: 'La caravelle (navire maniable, capable de remonter le vent), la boussole (pour garder un cap) et l’astrolabe (pour calculer la latitude). On peut aussi citer les cartes marines (portulans) et le gouvernail d’étambot.' },
          { q: 'Montrez que les grandes découvertes ont des causes à la fois économiques, religieuses et techniques.',
            r: 'Causes économiques : les Européens veulent accéder directement aux épices, à l’or et à la soie d’Asie et d’Afrique, sans passer par les marchands ottomans et vénitiens. Causes religieuses : les souverains ibériques veulent répandre le christianisme et trouver des alliés contre les musulmans. Causes techniques et intellectuelles : la caravelle, la boussole, l’astrolabe et de meilleures cartes rendent possible la navigation en haute mer ; la redécouverte de la géographie antique (Ptolémée) et l’idée d’une Terre ronde encouragent l’exploration.' }],
        ['Connaître la conquête de l’Amérique et ses conséquences pour les Amérindiens.',
          { q: 'Quels empires amérindiens sont conquis par Cortés et par Pizarro ?',
            r: 'Hernán Cortés conquiert l’Empire aztèque (Mexique) entre 1519 et 1521. Francisco Pizarro conquiert l’Empire inca (Pérou) à partir de 1532.' },
          { q: 'Expliquez les causes de l’effondrement des populations amérindiennes au XVIe siècle.',
            r: 'Les conquistadors l’emportent grâce à leurs armes (acier, armes à feu, chevaux) et à leurs alliances avec des peuples soumis aux Aztèques ou divisés chez les Incas. Après la conquête, les Amérindiens sont massacrés, réduits au travail forcé dans les mines (Potosí) et les plantations (système de l’encomienda). Surtout, les maladies apportées par les Européens (variole, rougeole, grippe), contre lesquelles ils ne sont pas immunisés, provoquent une catastrophe démographique : la population amérindienne diminue de près de 90 % dans certaines régions au cours du XVIe siècle. Certains, comme le dominicain Bartolomé de Las Casas, dénoncent ces violences.' }],
        ['Comprendre la naissance d’une première mondialisation.',
          { q: 'Citez deux produits venus d’Amérique et un produit apporté par les Européens en Amérique.',
            r: 'Venus d’Amérique : le maïs, la pomme de terre, la tomate, le cacao (ainsi que l’or et l’argent). Apportés par les Européens : le cheval, le blé, la canne à sucre (ou les bovins).' },
          { q: 'Pourquoi peut-on parler de « première mondialisation » au XVIe siècle ?',
            r: 'Pour la première fois, tous les continents sont reliés par des routes maritimes régulières. Des échanges se mettent en place : l’argent d’Amérique (Potosí) arrive en Europe puis circule jusqu’en Chine ; épices et soieries d’Asie gagnent l’Europe ; plantes et animaux circulent entre l’Ancien et le Nouveau Monde. Des Africains réduits en esclavage sont déportés vers l’Amérique : c’est le début de la traite atlantique. Les ports de Séville et de Lisbonne, puis d’Anvers, deviennent des centres de ce commerce mondial, dominé par les Européens.' }],
        ['Connaître l’empire de Charles Quint.',
          { q: 'Qui est Charles Quint ? Citez trois territoires qu’il gouverne.',
            r: 'Charles Quint est roi d’Espagne (1516) puis empereur du Saint-Empire romain germanique (1519) jusqu’en 1556. Il gouverne notamment l’Espagne, les Pays-Bas, le Saint-Empire, l’Italie du Sud (Naples, Sicile) et les colonies espagnoles d’Amérique.' },
          { q: 'Expliquez la formule selon laquelle l’empire de Charles Quint est un empire « sur lequel le soleil ne se couche jamais », et ses faiblesses.',
            r: 'Par héritage de ses grands-parents (Habsbourg, Bourgogne, Castille et Aragon), Charles Quint règne sur des territoires dispersés en Europe et sur les colonies espagnoles d’Amérique : il fait toujours jour sur une partie de ses possessions. Mais cet empire est difficile à gouverner : territoires éloignés, langues et lois différentes, ressources mobilisées par des guerres permanentes contre la France de François Ier, contre les Ottomans de Soliman et contre les princes protestants allemands. Épuisé, Charles Quint abdique en 1555-1556 et partage ses possessions entre son fils Philippe II et son frère Ferdinand.' }],
        ['Connaître Soliman le Magnifique et la puissance ottomane.',
          { e: 'Document : carte des lieux de la rivalité entre Habsbourg et Ottomans (XVe-XVIe siècles), numérotés de 1 à 5.', fig: 'h53-carte-mediterranee.svg',
            q: 'Le lieu 1 est la capitale de Soliman le Magnifique et le lieu 2 une ville qu’il assiège en 1529. Nommez-les.',
            r: 'Le lieu 1 est Istanbul (ancienne Constantinople), capitale de l’Empire ottoman depuis sa prise en 1453. Le lieu 2 est Vienne, capitale des Habsbourg d’Autriche, assiégée sans succès par Soliman en 1529.' },
          { e: 'Document : carte des lieux de la rivalité entre Habsbourg et Ottomans (XVe-XVIe siècles), numérotés de 1 à 5.', fig: 'h53-carte-mediterranee.svg',
            q: 'À l’aide des lieux 3 et 4 et de vos connaissances, montrez que les Ottomans menacent l’Europe chrétienne au XVIe siècle, puis que leur expansion est freinée.',
            r: 'Sous Soliman le Magnifique (1520-1566), les Ottomans prennent Belgrade (1521) et écrasent les Hongrois à Mohács (3) en 1526, puis assiègent Vienne en 1529 : ils menacent le cœur de l’Europe des Habsbourg. Leur flotte domine la Méditerranée orientale et menace les côtes. Mais Vienne résiste, et en 1571 la flotte de la Sainte Ligue (Espagne, Venise, papauté) remporte la victoire navale de Lépante (4), qui freine l’expansion ottomane en Méditerranée, même si l’Empire ottoman reste une grande puissance.' }],
        ['Comprendre la recomposition de l’espace méditerranéen.',
          { e: 'Document : carte des lieux de la rivalité entre Habsbourg et Ottomans (XVe-XVIe siècles), numérotés de 1 à 5.', fig: 'h53-carte-mediterranee.svg',
            q: 'Le lieu 5 est Grenade. Que s’y passe-t-il en 1492 ?',
            r: 'En 1492, les Rois catholiques (Isabelle de Castille et Ferdinand d’Aragon) prennent Grenade, dernier royaume musulman de la péninsule Ibérique : c’est la fin de la Reconquista.' },
          { q: 'Pourquoi l’alliance entre François Ier et Soliman le Magnifique surprend-elle ses contemporains ? Comment l’expliquer ?',
            r: 'Le roi de France, « roi très chrétien », s’allie à partir de 1536 avec le sultan musulman, alors que l’Europe chrétienne considère les Ottomans comme l’ennemi principal. Cette alliance s’explique par des raisons politiques : François Ier est encerclé par les possessions de Charles Quint (Espagne, Pays-Bas, Saint-Empire, Italie) et cherche un allié capable d’affaiblir l’empereur. Elle montre que les intérêts des États l’emportent parfois sur les solidarités religieuses ; elle apporte aussi des avantages commerciaux aux marchands français (capitulations).' }],
        ['Connaître le partage du monde entre l’Espagne et le Portugal.',
          { q: 'Que décide le traité de Tordesillas en 1494 ?',
            r: 'Le traité de Tordesillas partage les terres découvertes et à découvrir hors d’Europe entre l’Espagne et le Portugal, de part et d’autre d’une ligne nord-sud tracée dans l’Atlantique : à l’ouest pour l’Espagne, à l’est pour le Portugal.' },
          { q: 'Expliquez pourquoi on parle portugais au Brésil et espagnol dans le reste de l’Amérique du Sud.',
            r: 'Le traité de Tordesillas (1494) place la ligne de partage à 370 lieues à l’ouest des îles du Cap-Vert. La pointe orientale de l’Amérique du Sud se trouve à l’est de cette ligne : lorsque Cabral y aborde en 1500, le Brésil revient au Portugal. Le reste du continent, à l’ouest de la ligne, est colonisé par l’Espagne. La langue des colonisateurs s’est imposée et se parle encore aujourd’hui.' }],
      ],
    },
    {
      nom: 'Humanisme, réformes et conflits religieux',
      synthese: `**Humanisme, Renaissance et réformes (XVe-XVIIe siècles)**

**L'imprimerie** : vers **1450**, **Gutenberg** met au point à Mayence l'imprimerie à caractères mobiles en métal. Les livres deviennent moins chers et plus nombreux : les idées circulent vite.

**L'humanisme** : les **humanistes** (Érasme, Rabelais, Montaigne) redécouvrent les textes antiques, étudient le grec, le latin et l'hébreu, placent l'homme au centre de leur réflexion et ont confiance dans l'éducation. Les savants observent et remettent en cause les idées anciennes (**Copernic** : la Terre tourne autour du Soleil, 1543 ; **Galilée**, condamné en 1633).

**La Renaissance artistique** née en Italie : perspective, étude du corps humain, inspiration antique (Léonard de Vinci, Michel-Ange, Raphaël). En France, François Ier fait venir Léonard de Vinci et construit des châteaux (Chambord).

**Les réformes religieuses** :
- **Luther** (1517) critique la vente des indulgences ; pour lui, seule la foi sauve et la Bible est la seule autorité : naissance du **protestantisme** (luthériens, puis **calvinistes** avec Calvin à Genève).
- L'Église catholique répond par la **Réforme catholique** (concile de Trente, 1545-1563, jésuites).

**Les guerres de Religion en France (1562-1598)** : catholiques et protestants s'affrontent ; massacre de la **Saint-Barthélemy (24 août 1572)**. **Henri IV** signe l'**édit de Nantes (1598)** : liberté de conscience et de culte limitée pour les protestants. **Louis XIV** le révoque en **1685** (édit de Fontainebleau).`,
      definitions: `Humanisme : mouvement intellectuel de la Renaissance qui étudie les textes antiques et place l'homme au centre de la réflexion.
Renaissance : renouveau artistique et culturel en Europe aux XVe-XVIe siècles, inspiré de l'Antiquité.
Perspective : technique qui donne l'illusion de la profondeur sur une surface plane.
Indulgence : remise des peines dues pour les péchés, accordée par l'Église, parfois contre de l'argent.
Protestants : chrétiens qui suivent les idées de Luther, Calvin et des autres réformateurs.
Réforme catholique (ou Contre-Réforme) : réaction de l'Église catholique au protestantisme.
Édit de Nantes : édit de tolérance d'Henri IV (1598) en faveur des protestants.`,
      notions: [
        ['Mesurer l’importance de l’invention de l’imprimerie.',
          { q: 'Qui met au point l’imprimerie à caractères mobiles, où et vers quelle date ?',
            r: 'Johannes Gutenberg met au point l’imprimerie à caractères mobiles en métal à Mayence, dans le Saint-Empire, vers 1450 (la Bible de Gutenberg est imprimée vers 1455).' },
          { q: 'Montrez que l’imprimerie a joué un rôle essentiel dans la diffusion de l’humanisme et de la Réforme.',
            r: 'Avant l’imprimerie, les livres étaient copiés à la main, rares et chers. Avec l’imprimerie, ils deviennent nombreux et moins chers, et les textes sont reproduits sans erreurs de copie. Les humanistes diffusent rapidement des éditions des textes antiques et leurs propres œuvres dans toute l’Europe. Les idées de Luther se répandent très vite grâce aux pamphlets et à sa traduction de la Bible en allemand, que les fidèles peuvent lire eux-mêmes. L’imprimerie favorise aussi le développement des langues nationales.' }],
        ['Définir l’humanisme et identifier des humanistes.',
          { q: 'Qu’est-ce qu’un humaniste ? Citez un humaniste du XVIe siècle.',
            r: 'Un humaniste est un savant de la Renaissance qui étudie les textes de l’Antiquité grecque et latine (et la Bible dans ses langues d’origine), place l’homme au centre de sa réflexion et croit au progrès par l’éducation. Exemples : Érasme, Rabelais, Montaigne, Thomas More.' },
          { q: 'Expliquez en quoi l’humanisme transforme la manière de penser et d’éduquer au XVIe siècle.',
            r: 'Les humanistes veulent revenir aux textes originaux (grec, latin, hébreu) plutôt qu’aux commentaires du Moyen Âge, et exercent leur esprit critique. Ils ont confiance dans l’homme et dans sa capacité à progresser par l’étude. Ils proposent une éducation complète, qui forme le corps et l’esprit et ouvre à toutes les connaissances (comme Rabelais dans Gargantua). Les savants s’appuient davantage sur l’observation : Copernic affirme en 1543 que la Terre tourne autour du Soleil, ce qui remet en cause la vision défendue par l’Église.' }],
        ['Caractériser la Renaissance artistique.',
          { q: 'Dans quel pays la Renaissance artistique est-elle née ? Citez deux artistes.',
            r: 'La Renaissance artistique naît en Italie (Florence) au XVe siècle. Artistes : Léonard de Vinci, Michel-Ange, Raphaël, Botticelli.' },
          { q: 'Quelles sont les nouveautés de l’art de la Renaissance et comment se diffuse-t-il en France ?',
            r: 'Les artistes de la Renaissance s’inspirent de l’Antiquité (colonnes, coupoles, sujets mythologiques), utilisent la perspective pour donner l’illusion de la profondeur, étudient l’anatomie pour représenter le corps humain de façon réaliste et peignent des portraits et des paysages. Ils sont protégés par des mécènes (les Médicis, les papes, les rois). En France, après les guerres d’Italie, François Ier accueille Léonard de Vinci (mort à Amboise en 1519) et fait construire ou transformer des châteaux comme Chambord et Fontainebleau.' }],
        ['Expliquer la Réforme protestante.',
          { q: 'Que critique Luther en 1517 ?',
            r: 'En 1517, Luther, moine allemand, critique la vente des indulgences par l’Église dans ses 95 thèses : pour lui, on ne peut pas acheter le pardon de ses péchés.' },
          { q: 'Expliquez les grandes idées de Luther et pourquoi elles provoquent une rupture avec l’Église catholique.',
            r: 'Pour Luther, l’homme est sauvé par sa seule foi en Dieu, et non par ses œuvres ou par l’achat d’indulgences. La Bible est la seule source de vérité : chaque fidèle doit pouvoir la lire, d’où sa traduction en allemand. Il ne garde que deux sacrements (baptême et communion), refuse le culte des saints, l’autorité du pape et le célibat des prêtres. Le pape l’excommunie en 1521. Soutenu par des princes allemands, il fonde une nouvelle Église : c’est la naissance du protestantisme, prolongé par Calvin à Genève.' }],
        ['Connaître la Réforme catholique.',
          { q: 'Quel concile organise la réponse de l’Église catholique au protestantisme ?',
            r: 'Le concile de Trente (1545-1563) organise la Réforme catholique (ou Contre-Réforme).' },
          { q: 'Montrez comment l’Église catholique réagit à la Réforme protestante.',
            r: 'Au concile de Trente (1545-1563), l’Église réaffirme ses dogmes : les sept sacrements, le rôle des œuvres dans le salut, le culte de la Vierge et des saints, l’autorité du pape. Elle corrige aussi des abus : les évêques doivent résider dans leur diocèse, les prêtres sont mieux formés dans des séminaires. De nouveaux ordres, comme les jésuites (fondés par Ignace de Loyola en 1540), enseignent dans des collèges et partent en mission. L’art baroque, spectaculaire, exalte la foi catholique.' }],
        ['Connaître les guerres de Religion et la Saint-Barthélemy.',
          { e: 'Document : François Dubois, Le Massacre de la Saint-Barthélemy, huile sur bois, vers 1572-1584 (musée cantonal des Beaux-Arts de Lausanne). Le peintre est un protestant réfugié en Suisse.', fig: 'h53-saint-barthelemy.jpg', src: 'Domaine public, Wikimedia Commons',
            q: 'Quel événement ce tableau représente-t-il ? Donnez sa date et décrivez ce que l’on voit.',
            r: 'Il représente le massacre de la Saint-Barthélemy, à Paris, le 24 août 1572 (et les jours suivants). On voit des soldats et des habitants armés tuer des hommes, des femmes et des enfants désarmés, des corps jetés dans les rues et dans la Seine, des pendus et des maisons pillées.' },
          { e: 'Document : François Dubois, Le Massacre de la Saint-Barthélemy, huile sur bois, vers 1572-1584 (musée cantonal des Beaux-Arts de Lausanne). Le peintre est un protestant réfugié en Suisse.', fig: 'h53-saint-barthelemy.jpg', src: 'Domaine public, Wikimedia Commons',
            q: 'Replacez ce document dans son contexte et identifiez le point de vue de l’auteur.',
            r: 'Le tableau représente le massacre des protestants à Paris le 24 août 1572, pendant les guerres de Religion (1562-1598). Les chefs protestants, venus pour le mariage d’Henri de Navarre et de Marguerite de Valois, sont assassinés sur ordre du roi Charles IX et de son entourage, dont sa mère Catherine de Médicis ; la tuerie s’étend ensuite à la population et à d’autres villes. Le peintre est un protestant réfugié à Lausanne : il insiste sur la cruauté des catholiques et sur les victimes innocentes pour dénoncer le massacre. C’est un témoignage engagé, pas une représentation neutre.' }],
        ['Comprendre l’édit de Nantes et sa révocation.',
          { e: 'Document : frise « Réformes et conflits religieux en France (1517-1685) ».', fig: 'h53-frise-religion.svg',
            q: 'D’après la frise, combien de temps durent les guerres de Religion et quel texte y met fin ?',
            r: 'Les guerres de Religion durent de 1562 à 1598, soit 36 ans. Elles prennent fin avec l’édit de Nantes, signé par Henri IV en 1598.' },
          { e: 'Document : frise « Réformes et conflits religieux en France (1517-1685) ».', fig: 'h53-frise-religion.svg',
            q: 'Expliquez ce qu’accorde l’édit de Nantes (1598) aux protestants et pourquoi Louis XIV le révoque en 1685.',
            r: 'Par l’édit de Nantes, Henri IV, ancien protestant converti au catholicisme, rétablit la paix : il accorde aux protestants la liberté de conscience, la liberté de culte dans certains lieux, l’égalité civile (accès aux charges) et des places de sûreté. Le catholicisme reste la religion du roi et du royaume. En 1685, par l’édit de Fontainebleau, Louis XIV révoque l’édit de Nantes : il veut un royaume uni dans une seule religion (« un roi, une foi, une loi »). Les protestants sont persécutés (dragonnades), et environ 200 000 d’entre eux s’exilent.' }],
      ],
    },
    {
      nom: 'Du Prince de la Renaissance au roi absolu (François Ier, Henri IV, Louis XIV)',
      synthese: `**L'affirmation du pouvoir royal en France (XVIe-XVIIe siècles)**

**François Ier (1515-1547)**, prince de la Renaissance :
- victoire de **Marignan (1515)** en Italie ; rivalité avec Charles Quint ;
- mécène : il protège les artistes (Léonard de Vinci) et les lettrés (Collège des lecteurs royaux, futur Collège de France, 1530) ; châteaux de Chambord et Fontainebleau ;
- **ordonnance de Villers-Cotterêts (1539)** : les actes officiels et de justice doivent être rédigés en français ; les curés tiennent des registres des baptêmes.

**Henri IV (1589-1610)** : premier roi Bourbon, protestant converti au catholicisme (1593), il met fin aux guerres de Religion par l'**édit de Nantes (1598)** et reconstruit le royaume avec son ministre Sully. Il est assassiné par Ravaillac en 1610.

**Louis XIV (1643-1715)**, le roi absolu :
- **monarchie absolue de droit divin** : le roi tient son pouvoir de Dieu et concentre tous les pouvoirs (faire les lois, rendre la justice, lever l'impôt, décider de la guerre) ; il gouverne seul après la mort de Mazarin (1661) ;
- il s'appuie sur des ministres (Colbert) et des **intendants** dans les provinces ;
- **Versailles**, où la cour s'installe en 1682, est une vitrine de sa puissance ; la noblesse y est surveillée et domestiquée par l'étiquette ;
- il fait la guerre, révoque l'édit de Nantes (1685), contrôle les arts (académies).`,
      definitions: `Mécène : personne riche et puissante qui protège et finance des artistes.
Monarchie absolue : régime politique dans lequel le roi détient tous les pouvoirs.
Droit divin : idée selon laquelle le roi tient son pouvoir directement de Dieu.
Intendant : représentant du roi dans une province, chargé de la justice, de la police et des finances.
Cour : ensemble des personnes (nobles surtout) qui vivent auprès du roi.
Étiquette : ensemble des règles qui organisent la vie de la cour autour du roi.
Ordonnance : texte de loi pris par le roi.`,
      notions: [
        ['Connaître François Ier, prince de la Renaissance.',
          { q: 'Pourquoi François Ier est-il qualifié de « prince de la Renaissance » ? Donnez deux exemples.',
            r: 'Parce qu’il protège les artistes et les savants (il est mécène) et diffuse en France l’art de la Renaissance italienne : il accueille Léonard de Vinci, fait construire Chambord et embellir Fontainebleau, et fonde en 1530 le Collège des lecteurs royaux.' },
          { q: 'Montrez que François Ier renforce le pouvoir royal autant qu’il promeut les arts.',
            r: 'François Ier (1515-1547) est un roi guerrier, vainqueur à Marignan en 1515, qui affronte Charles Quint. Il renforce l’autorité royale : par le concordat de Bologne (1516), il nomme les évêques ; par l’ordonnance de Villers-Cotterêts (1539), il impose le français dans les actes officiels et de justice, ce qui unifie l’administration du royaume. Il gouverne avec un conseil restreint et lève davantage d’impôts. Le mécénat sert aussi sa gloire : les châteaux, les fêtes et les œuvres d’art mettent en scène la majesté du roi.' }],
        ['Connaître l’ordonnance de Villers-Cotterêts.',
          { q: 'Que décide l’ordonnance de Villers-Cotterêts en 1539 ?',
            r: 'L’ordonnance de Villers-Cotterêts, prise par François Ier en 1539, impose que les actes officiels et de justice soient rédigés en français (et non plus en latin). Elle oblige aussi les curés à tenir des registres des baptêmes.' },
          { q: 'Pourquoi l’ordonnance de Villers-Cotterêts est-elle importante dans l’histoire de l’État et de la langue française ?',
            r: 'En imposant le français dans les actes officiels et de justice, elle rend les décisions compréhensibles par une plus large partie des sujets et unifie l’administration du royaume, alors que l’on parle de nombreuses langues régionales. C’est une étape vers le français comme langue de l’État. L’obligation de tenir des registres de baptêmes permet de mieux connaître la population : ces registres paroissiaux sont l’ancêtre de l’état civil. L’ordonnance est encore en partie en vigueur aujourd’hui.' }],
        ['Connaître le rôle d’Henri IV dans le retour à la paix.',
          { q: 'Comment Henri IV met-il fin aux guerres de Religion ?',
            r: 'Henri IV, protestant devenu roi en 1589, se convertit au catholicisme en 1593 pour être accepté par la majorité catholique, puis signe l’édit de Nantes en 1598, qui accorde des droits aux protestants et rétablit la paix.' },
          { q: 'Montrez que le règne d’Henri IV (1589-1610) restaure l’autorité royale après les guerres de Religion.',
            r: 'À son avènement, Henri IV doit conquérir son royaume contre la Ligue catholique. Sa conversion (1593), son sacre à Chartres (1594) et l’entrée à Paris lui rallient les catholiques ; l’édit de Nantes (1598) apaise les protestants. Avec son ministre Sully, il remet en ordre les finances, développe l’agriculture et les routes. Il s’impose aux grands seigneurs et prépare le renforcement de l’autorité monarchique que poursuivront Louis XIII et Richelieu. Il est assassiné par Ravaillac, un catholique fanatique, en 1610.' }],
        ['Analyser un portrait du roi absolu.',
          { e: 'Document : Hyacinthe Rigaud, Portrait de Louis XIV en costume de sacre, 1701 (musée du Louvre).', fig: 'h53-louis-xiv-rigaud.jpg', src: 'Domaine public, Wikimedia Commons',
            q: 'Relevez trois objets ou éléments du portrait qui symbolisent le pouvoir royal.',
            r: 'Le roi tient le sceptre ; la couronne est posée sur un tabouret à côté de lui ; il porte l’épée et le grand manteau du sacre, bleu semé de fleurs de lys et doublé d’hermine. On voit aussi le collier de l’ordre du Saint-Esprit et, à l’arrière-plan, une colonne et des draperies rouges.' },
          { e: 'Document : Hyacinthe Rigaud, Portrait de Louis XIV en costume de sacre, 1701 (musée du Louvre).', fig: 'h53-louis-xiv-rigaud.jpg', src: 'Domaine public, Wikimedia Commons',
            q: 'Montrez que ce portrait est un instrument de propagande au service de la monarchie absolue de droit divin.',
            r: 'Louis XIV, alors âgé de 63 ans, est représenté en majesté dans le costume du sacre, qui rappelle que son pouvoir vient de Dieu. Les regalia (sceptre, couronne, épée, main de justice) montrent qu’il détient tous les pouvoirs : commander, juger, faire la guerre. Les fleurs de lys et l’hermine symbolisent la royauté française, la colonne la force et la stabilité de l’État. La pose assurée et la grandeur de la toile (près de 3 m de haut) imposent le respect. Copié et diffusé, le portrait fait connaître l’image d’un roi tout-puissant : c’est une œuvre de propagande.' }],
        ['Définir la monarchie absolue de droit divin.',
          { q: 'Qu’est-ce qu’une monarchie absolue de droit divin ?',
            r: 'C’est un régime dans lequel le roi détient tous les pouvoirs (législatif, exécutif, judiciaire), sans partage ni contrôle, et affirme tenir ce pouvoir directement de Dieu, devant qui seul il est responsable.' },
          { q: 'Expliquez comment Louis XIV gouverne le royaume à partir de 1661.',
            r: 'À la mort de Mazarin en 1661, Louis XIV décide de gouverner seul, sans Premier ministre. Il prend les décisions dans ses conseils, entouré de ministres choisis souvent dans la bourgeoisie, comme Colbert (finances, économie) ou Louvois (armée), qu’il peut renvoyer. Dans les provinces, les intendants appliquent ses ordres, surveillent la justice, la police et les finances. Il ne réunit jamais les États généraux. Il contrôle aussi les arts et la culture par les académies et pensionne les écrivains et les artistes.' }],
        ['Comprendre le rôle de Versailles et de la cour.',
          { q: 'En quelle année Louis XIV installe-t-il la cour et le gouvernement à Versailles ?',
            r: 'Louis XIV installe la cour et le gouvernement à Versailles en 1682.' },
          { q: 'Expliquez pourquoi Versailles est un instrument du pouvoir absolu de Louis XIV.',
            r: 'Versailles est une vitrine de la puissance royale : le château, ses jardins dessinés par Le Nôtre et ses décors (galerie des Glaces, peintures à la gloire du roi comparé au Soleil et à Apollon) impressionnent la France et l’Europe. En y attirant la haute noblesse, Louis XIV la surveille et la rend dépendante de ses faveurs (pensions, charges) : il évite ainsi les révoltes comme la Fronde (1648-1653). L’étiquette règle chaque moment de la journée du roi (lever, repas, coucher) et transforme sa vie en spectacle, qui place le roi au centre de tout.' }],
        ['Mesurer les limites et le coût de l’absolutisme sous Louis XIV.',
          { q: 'Citez deux événements du règne de Louis XIV qui pèsent lourdement sur la population.',
            r: 'Les guerres presque continuelles (guerre de Hollande, guerre de la Ligue d’Augsbourg, guerre de Succession d’Espagne), très coûteuses en hommes et en impôts, et la révocation de l’édit de Nantes (1685), qui provoque la persécution et l’exil de nombreux protestants. On peut aussi citer les grandes famines de 1693-1694 et 1709.' },
          { q: 'Montrez que le règne de Louis XIV présente à la fin un bilan contrasté.',
            r: 'Louis XIV a renforcé l’État : administration plus efficace (intendants), armée nombreuse, frontières agrandies et fortifiées par Vauban, rayonnement culturel de la France en Europe (Versailles, Molière, Racine, Lully). Mais les guerres ont ruiné les finances et augmenté les impôts, les famines de 1693-1694 et de 1709 ont fait des centaines de milliers de morts, la révocation de l’édit de Nantes (1685) a fait fuir de nombreux protestants, souvent artisans et commerçants. À sa mort en 1715, le roi est peu regretté par une population épuisée.' }],
      ],
    },
  ],
};

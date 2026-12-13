// Histoire 5e · Thème 2 · Société, Église et pouvoir politique dans l'Occident féodal (XIe-XVe siècles)
const pt = (lon, lat, num, label, pos) => ({ lon, lat, num, label, pos });

// Schéma d'une seigneurie (modèle simplifié, pas un lieu réel)
function schemaSeigneurie(L) {
  const r = (x, y, w, h, fill, txt, tx, ty) => `<rect x='${x}' y='${y}' width='${w}' height='${h}' fill='${fill}' stroke='#6b7280' stroke-width='1'/>` + (txt ? `<text x='${tx ?? x + w / 2}' y='${ty ?? y + h / 2 + 5}' text-anchor='middle' font-size='14' font-weight='700' fill='#111827'>${txt}</text>` : '');
  let c = `<rect width='640' height='380' fill='#ecfccb'/>`;
  // Forêt
  c += r(0, 0, 640, 70, '#bbf7d0', '');
  for (let i = 0; i < 26; i++) c += `<circle cx='${15 + i * 24.5}' cy='${20 + (i % 2) * 18}' r='11' fill='#16a34a'/>`;
  c += `<text x='560' y='60' font-size='13' font-weight='700' fill='#14532d'>Forêt</text>`;
  // Rivière et moulin
  c += `<path d='M0,250 C120,230 160,300 300,290 S520,250 640,275' fill='none' stroke='#60a5fa' stroke-width='14'/>`;
  c += `<circle cx='300' cy='290' r='13' fill='#fff' stroke='#1e3a8a' stroke-width='2'/><text x='300' y='295' text-anchor='middle' font-size='13' font-weight='700' fill='#1e3a8a'>5</text>`;
  // Château sur une hauteur (1)
  c += `<ellipse cx='110' cy='135' rx='80' ry='40' fill='#d6d3d1'/><rect x='80' y='100' width='60' height='40' fill='#78716c'/><rect x='95' y='80' width='30' height='25' fill='#57534e'/>`;
  c += `<circle cx='110' cy='155' r='13' fill='#fff' stroke='#111827' stroke-width='2'/><text x='110' y='160' text-anchor='middle' font-size='13' font-weight='700'>1</text>`;
  // Réserve (2)
  c += r(220, 90, 170, 120, '#fde68a', '');
  for (let i = 0; i < 6; i++) c += `<line x1='225' y1='${100 + i * 20}' x2='385' y2='${100 + i * 20}' stroke='#ca8a04' stroke-width='1'/>`;
  c += `<circle cx='305' cy='150' r='13' fill='#fff' stroke='#111827' stroke-width='2'/><text x='305' y='155' text-anchor='middle' font-size='13' font-weight='700'>2</text>`;
  // Tenures (3)
  const ten = [[410, 90], [480, 90], [550, 90], [410, 160], [480, 160], [550, 160]];
  ten.forEach(([x, y]) => { c += r(x, y, 62, 60, '#fed7aa', ''); });
  c += `<circle cx='511' cy='150' r='13' fill='#fff' stroke='#111827' stroke-width='2'/><text x='511' y='155' text-anchor='middle' font-size='13' font-weight='700'>3</text>`;
  // Village et église (4)
  for (let i = 0; i < 6; i++) c += `<rect x='${430 + (i % 3) * 34}' y='${310 + Math.floor(i / 3) * 30}' width='24' height='18' fill='#a8a29e'/>`;
  c += `<rect x='540' y='300' width='30' height='40' fill='#e7e5e4' stroke='#57534e'/><line x1='555' y1='282' x2='555' y2='300' stroke='#57534e' stroke-width='2'/><line x1='548' y1='288' x2='562' y2='288' stroke='#57534e' stroke-width='2'/>`;
  c += `<circle cx='600' cy='325' r='13' fill='#fff' stroke='#111827' stroke-width='2'/><text x='600' y='330' text-anchor='middle' font-size='13' font-weight='700'>4</text>`;
  // Communaux (6)
  c += r(40, 300, 220, 60, '#d9f99d', '');
  c += `<circle cx='150' cy='330' r='13' fill='#fff' stroke='#111827' stroke-width='2'/><text x='150' y='335' text-anchor='middle' font-size='13' font-weight='700'>6</text>`;
  return L.schema({ nom: 'h52-schema-seigneurie.svg', titre: 'Schéma d’une seigneurie (modèle simplifié)', largeur: 640, hauteur: 380, corps: c,
    source: '1 château · 2 réserve · 3 tenures · 4 village et église · 5 moulin · 6 prés et bois communs' });
}

module.exports = {
  discipline: 'histoire', classe: '5e',
  thematique: 'Société, Église et pouvoir politique dans l’Occident féodal (XIe-XVe siècles)',
  figures(L) {
    schemaSeigneurie(L);
    L.carte({ nom: 'h52-carte-foires.svg', titre: 'Les foires de Champagne et les grands courants d’échanges (XIIe-XIIIe siècles)', etendue: [[-2, 43], [14, 52.5]],
      points: [pt(2.71, 48.87, 1), pt(3.30, 48.56, 2), pt(4.07, 48.30, 3), pt(4.70, 48.23, 4),
        pt(3.22, 51.21, null, 'Bruges', 'd'), pt(8.93, 44.41, null, 'Gênes', 'b'), pt(12.33, 45.44, null, 'Venise', 'h')],
      fleches: [{ de: [3.4, 50.9], vers: [3.6, 49.25], label: 'Draps de Flandre', couleur: '#2563eb', courbe: 0.1 }, { de: [8.7, 44.8], vers: [4.6, 47.5], label: 'Épices, soie d’Italie', couleur: '#d97706', courbe: -0.15 }],
      textes: [{ lon: 3.7, lat: 47.75, texte: 'Foires de Champagne : 1 Lagny · 2 Provins · 3 Troyes · 4 Bar-sur-Aube', taille: 12.5, gras: true, couleur: '#111827' }],
      source: 'Fond de carte : Natural Earth (frontières actuelles)' });
    L.carte({ nom: 'h52-carte-capetiens.svg', titre: 'Cinq lieux de l’histoire des Capétiens et des Valois', etendue: [[-5, 42.3], [8.5, 51.3]],
      points: [pt(4.03, 49.26, 1), pt(3.18, 50.58, 2), pt(1.91, 47.90, 3), pt(-0.04, 44.86, 4), pt(1.88, 50.25, 5)],
      source: 'Fond de carte : Natural Earth (frontières actuelles)' });
    L.frise({ nom: 'h52-frise-capetiens.svg', titre: 'Le royaume des Capétiens et des Valois (987-1453)', debut: 950, fin: 1500, pas: 50,
      evenements: [
        { date: 987, texte: '987\nHugues Capet roi', haut: true, niveau: 1 }, { date: 1214, texte: '1214\nBouvines', haut: true, niveau: 1 },
        { date: 1328, texte: '1328 Philippe VI,\npremier roi Valois', haut: false, niveau: 1, ancre: 'end' }, { date: 1429, texte: '1429\nJeanne d’Arc délivre Orléans', haut: false, niveau: 2, ancre: 'end' }, { date: 1348, texte: '1347-1352\nPeste noire', haut: true, niveau: 2, ancre: 'end' },
      ],
      periodes: [{ de: 1226, a: 1270, texte: 'Saint Louis', couleur: '#7c3aed', rang: 0 }, { de: 1337, a: 1453, texte: 'Guerre de Cent Ans', couleur: '#dc2626', rang: 0 }] });
  },
  sousThemes: [
    {
      nom: 'L’ordre seigneurial : la formation et la domination des campagnes',
      synthese: `**L'ordre seigneurial (XIe-XVe siècles)**

**Une société d'ordres** : vers 1030, l'évêque Adalbéron de Laon décrit une société divisée en trois : ceux qui **prient** (clergé), ceux qui **combattent** (chevaliers, nobles), ceux qui **travaillent** (paysans surtout). Chacun aurait sa place voulue par Dieu.

**La seigneurie** : le seigneur domine un territoire et ses habitants. Elle comprend :
- la **réserve**, exploitée directement pour le seigneur, notamment grâce aux **corvées** ;
- les **tenures**, terres confiées aux paysans contre des **redevances** (cens en argent, champart en nature) ;
- les **banalités** : usage obligatoire et payant du moulin, du four, du pressoir du seigneur, qui exerce aussi la justice.
Les paysans sont des **vilains** (libres) ou des **serfs** (attachés à la terre, soumis à des taxes particulières).

**La féodalité** : un **vassal** prête **hommage** à un **seigneur** (suzerain) et lui jure fidélité ; il lui doit aide militaire et conseil et reçoit un **fief**.

**Le château fort**, d'abord en bois sur une motte (Xe-XIe siècles), puis en pierre, protège et domine.

**Croissance des campagnes** (XIe-XIIIe siècles) : défrichements, progrès techniques (charrue à versoir, collier d'épaule, assolement triennal, moulins), hausse de la population.

**L'Église encadre la société** : paroisses, sacrements du baptême à l'extrême-onction, **dîme** ; clergé séculier (évêques, curés) et régulier (moines : Cluny 910, Cîteaux 1098 ; ordres mendiants au XIIIe siècle).`,
      definitions: `Seigneurie : domaine sur lequel un seigneur exerce son autorité sur les terres et les hommes.
Réserve : partie de la seigneurie exploitée directement au profit du seigneur.
Tenure : terre concédée à un paysan en échange de redevances et de services.
Corvée : travail gratuit dû par les paysans au seigneur.
Banalités : obligation d'utiliser, en payant, le moulin, le four ou le pressoir du seigneur.
Serf : paysan non libre, attaché à la terre de son seigneur.
Vassal : homme qui s'est placé sous la protection d'un seigneur par l'hommage.
Fief : bien, le plus souvent une terre, donné par un seigneur à son vassal.
Dîme : impôt versé à l'Église, environ un dixième des récoltes.
Clergé régulier : moines et moniales qui vivent selon une règle ; clergé séculier : évêques et prêtres au contact des fidèles.`,
      notions: [
        ['Connaître la société des trois ordres.',
          { e: 'Document : « La maison de Dieu, que l’on croit une, est donc divisée en trois : les uns prient, les autres combattent, les autres enfin travaillent. » Adalbéron, évêque de Laon, Poème au roi Robert, vers 1030.',
            q: 'Quels sont les trois groupes décrits par Adalbéron de Laon ? Nommez-les.',
            r: 'Ceux qui prient : le clergé (les clercs). Ceux qui combattent : les nobles, les chevaliers (les guerriers). Ceux qui travaillent : surtout les paysans, la grande majorité de la population.' },
          { e: 'Document : « La maison de Dieu, que l’on croit une, est donc divisée en trois : les uns prient, les autres combattent, les autres enfin travaillent. » Adalbéron, évêque de Laon, Poème au roi Robert, vers 1030.',
            q: 'Qui est l’auteur de ce texte et quel est son point de vue ? Montrez que cette vision de la société sert les intérêts de certains.',
            r: 'L’auteur est un évêque, donc un membre du clergé, qui s’adresse au roi. Il présente la division en trois ordres comme voulue par Dieu (« la maison de Dieu »), ce qui la rend impossible à contester. Cette vision justifie la domination des clercs et des guerriers sur ceux qui travaillent : les paysans doivent nourrir les deux autres ordres en échange de la prière et de la protection. C’est une représentation idéale, qui ne décrit pas toute la réalité (elle ignore par exemple les marchands et les habitants des villes).' }],
        ['Décrire l’organisation d’une seigneurie.',
          { e: 'Document : schéma d’une seigneurie (modèle simplifié). 1 château, 2 réserve, 3 tenures, 4 village et église, 5 moulin, 6 prés et bois communs.', fig: 'h52-schema-seigneurie.svg',
            q: 'Quelle est la différence entre la réserve (2) et les tenures (3) ?',
            r: 'La réserve est la partie de la seigneurie exploitée directement au profit du seigneur, en partie grâce aux corvées des paysans. Les tenures sont des terres confiées aux paysans, qui les cultivent pour eux-mêmes en échange de redevances au seigneur.' },
          { e: 'Document : schéma d’une seigneurie (modèle simplifié). 1 château, 2 réserve, 3 tenures, 4 village et église, 5 moulin, 6 prés et bois communs.', fig: 'h52-schema-seigneurie.svg',
            q: 'À l’aide du schéma, montrez comment le seigneur tire profit du travail des paysans. Utilisez au moins trois éléments numérotés.',
            r: 'Le seigneur, qui réside au château (1), fait cultiver sa réserve (2) grâce aux corvées, journées de travail gratuit des paysans. Les paysans qui exploitent les tenures (3) lui versent des redevances en argent (cens) ou en nature (champart). Ils doivent aussi utiliser, en payant, le moulin (5), le four ou le pressoir du seigneur : ce sont les banalités. Enfin, le seigneur rend la justice et perçoit des amendes. À l’église du village (4), les paysans versent la dîme au clergé.' }],
        ['Connaître les obligations des paysans.',
          { q: 'Définissez les mots corvée et banalité.',
            r: 'La corvée est un travail gratuit que le paysan doit au seigneur (labourer la réserve, entretenir les chemins). La banalité est l’obligation d’utiliser, en payant, les équipements du seigneur : moulin, four, pressoir.' },
          { q: 'Distinguez la situation d’un vilain et celle d’un serf dans la seigneurie.',
            r: 'Le vilain est un paysan libre : il doit au seigneur les redevances et les banalités, mais il peut quitter la seigneurie. Le serf n’est pas libre : il est attaché à la terre et à son seigneur, et paie des taxes particulières (la taxe de mariage hors de la seigneurie, le formariage ; la mainmorte sur l’héritage ; une taxe par tête, le chevage). Le servage recule à partir du XIIe siècle, car beaucoup de serfs rachètent leur liberté (affranchissement).' }],
        ['Expliquer le lien de vassalité.',
          { q: 'Qu’est-ce qu’un fief ? Qui le reçoit et en échange de quoi ?',
            r: 'Le fief est un bien, le plus souvent une terre, donné par un seigneur à son vassal. Le vassal le reçoit en échange de sa fidélité et de ses services : aide militaire et conseil.' },
          { q: 'Décrivez la cérémonie de l’hommage et les obligations réciproques qu’elle crée.',
            r: 'Le vassal s’agenouille, tête nue et sans armes, place ses mains jointes dans celles du seigneur et se déclare son homme : c’est l’hommage. Il jure ensuite fidélité, souvent sur des reliques ou la Bible, puis le seigneur lui remet le fief (investiture), symbolisé par un objet (motte de terre, bâton). Le vassal doit l’aide (service militaire, aide financière dans certains cas) et le conseil (siéger à la cour du seigneur). Le seigneur doit protection et entretien à son vassal.' }],
        ['Analyser une représentation de la seigneurie au XVe siècle.',
          { e: 'Document : les frères de Limbourg, « Le mois de mars », Les Très Riches Heures du duc de Berry, vers 1412-1416 (enluminure). Au fond, le château de Lusignan, propriété du duc de Berry.', fig: 'h52-tres-riches-heures-mars.jpg', src: 'Musée Condé, Chantilly. Domaine public, Wikimedia Commons',
            q: 'Décrivez les activités des paysans représentées au premier plan et au second plan.',
            r: 'Au premier plan, un paysan laboure un champ avec une charrue tirée par deux bœufs. Au second plan, des paysans taillent la vigne dans un enclos ; à droite, un paysan sème ou prépare des semences. On voit aussi un berger et son troupeau au loin.' },
          { e: 'Document : les frères de Limbourg, « Le mois de mars », Les Très Riches Heures du duc de Berry, vers 1412-1416 (enluminure). Au fond, le château de Lusignan, propriété du duc de Berry.', fig: 'h52-tres-riches-heures-mars.jpg', src: 'Musée Condé, Chantilly. Domaine public, Wikimedia Commons',
            q: 'Montrez que ce document illustre la domination seigneuriale sur les campagnes. Pour qui cette œuvre a-t-elle été réalisée ?',
            r: 'Le château fort, avec ses tours et ses murailles, domine tout le paysage : il symbolise la puissance du seigneur qui protège, contrôle et prélève. Au pied du château, les paysans travaillent la terre (labour, vigne, semailles) : leur travail fait vivre la seigneurie. L’œuvre a été commandée par le duc Jean de Berry, frère du roi Charles V, grand seigneur et collectionneur : elle montre une campagne ordonnée et paisible, vue par un seigneur, non par les paysans.' }],
        ['Expliquer l’essor des campagnes entre le XIe et le XIIIe siècle.',
          { q: 'Qu’est-ce qu’un défrichement ?',
            r: 'Défricher, c’est rendre une terre cultivable en abattant la forêt, en arrachant les broussailles ou en asséchant des marais. Les défrichements sont très nombreux en Occident entre le XIe et le XIIIe siècle.' },
          { q: 'Expliquez les causes et les effets de l’essor agricole des XIe-XIIIe siècles.',
            r: 'Avec le recul des invasions et de l’insécurité, la population augmente. Pour la nourrir, on défriche de nouvelles terres et on fonde de nouveaux villages. Des progrès techniques améliorent les rendements : charrue à versoir, collier d’épaule pour le cheval, ferrage, assolement triennal (rotation sur trois ans avec une jachère), multiplication des moulins. La production augmente, ce qui permet de nourrir une population plus nombreuse, de vendre des surplus et favorise l’essor des villes et du commerce.' }],
        ['Comprendre le rôle de l’Église dans la société médiévale.',
          { q: 'Qu’est-ce que la dîme ?',
            r: 'La dîme est un impôt versé à l’Église par les fidèles, en principe un dixième des récoltes. Elle sert à entretenir le clergé et les églises et à aider les pauvres.' },
          { q: 'Montrez que l’Église encadre la vie des fidèles de la naissance à la mort.',
            r: 'Chaque fidèle appartient à une paroisse, dirigée par un curé. L’Église marque les étapes de la vie par les sacrements : baptême à la naissance, mariage, extrême-onction avant la mort, inhumation au cimetière paroissial. Elle rythme le temps (dimanche, fêtes religieuses, cloches) et impose des règles (jeûne du carême). Elle prélève la dîme, rend la justice dans certaines affaires, gère l’assistance aux pauvres et aux malades (hôtels-Dieu) et l’enseignement. L’art des églises (sculptures, vitraux) enseigne la foi.' }],
        ['Distinguer clergé séculier et clergé régulier ; connaître les grands ordres monastiques.',
          { q: 'Quelle est la différence entre le clergé séculier et le clergé régulier ?',
            r: 'Le clergé séculier (évêques, curés) vit au milieu des fidèles, dans le « siècle ». Le clergé régulier (moines et moniales) vit à l’écart, dans un monastère, selon une règle (regula), comme celle de saint Benoît.' },
          { q: 'Présentez deux grands ordres monastiques des Xe-XIIe siècles et l’originalité des ordres mendiants du XIIIe siècle.',
            r: 'L’abbaye de Cluny, fondée en 910, devient la tête d’un immense réseau de monastères bénédictins ; elle insiste sur la prière et la liturgie et ne dépend que du pape. L’ordre de Cîteaux, fondé en 1098 et développé par saint Bernard, prône le retour à la pauvreté, au travail manuel et à la simplicité. Au XIIIe siècle, les ordres mendiants (franciscains de François d’Assise, dominicains de saint Dominique) vivent de la charité et s’installent en ville pour prêcher aux citadins.' }],
      ],
    },
    {
      nom: 'L’émergence d’une nouvelle société urbaine',
      synthese: `**L'essor des villes (XIIe-XIIIe siècles)**

Grâce à l'essor agricole et à la croissance de la population, les villes se développent, surtout à partir du XIIe siècle : elles s'agrandissent, construisent de nouvelles enceintes.

**Les bourgeois** (habitants des bourgs) sont artisans et marchands. Ils obtiennent de leur seigneur des **chartes de franchise** (libertés, réduction des taxes) ; certaines villes deviennent des **communes**, administrées par des magistrats élus (échevins, consuls, maire).

**Les métiers** : artisans et marchands d'une même activité s'organisent en **métiers** (ou corporations), qui fixent les règles de fabrication, les prix, les horaires et la hiérarchie apprenti, compagnon, maître.

**Le commerce** : les marchands circulent entre les **foires de Champagne** (Troyes, Provins, Lagny, Bar-sur-Aube), la Flandre (draps) et l'Italie (Venise, Gênes : épices, soie). Les **lettres de change** facilitent les paiements.

**Une culture urbaine** : cathédrales **gothiques** (Saint-Denis vers 1140, Notre-Dame de Paris à partir de 1163, Chartres, Reims, Amiens), **universités** (Paris vers 1200, Sorbonne en 1257).

**Les crises du XIVe siècle** : la **peste noire** (1347-1352) tue entre un tiers et la moitié des Européens ; famines et guerres aggravent la crise.`,
      definitions: `Bourgeois : habitant d'une ville (bourg) au Moyen Âge, souvent marchand ou artisan.
Charte de franchise : document par lequel un seigneur accorde des libertés aux habitants d'une ville.
Commune : ville qui a obtenu le droit de s'administrer elle-même.
Métier (corporation) : association des artisans ou marchands d'une même activité, avec ses règles.
Foire : grand marché périodique où se rencontrent des marchands venus de loin.
Lettre de change : document qui permet de payer à distance sans transporter de pièces.
Art gothique : style architectural (XIIe-XVe siècles) aux voûtes d'ogives, arcs-boutants, grandes verrières.
Université : association de maîtres et d'étudiants qui délivre des grades.`,
      notions: [
        ['Expliquer l’essor urbain du XIIe siècle.',
          { q: 'À partir de quel siècle les villes se développent-elles fortement en Occident ? Donnez une raison.',
            r: 'Les villes se développent surtout à partir du XIIe siècle. L’essor agricole permet de nourrir plus d’habitants et produit des surplus à vendre ; la population augmente et une partie s’installe en ville.' },
          { q: 'Expliquez le lien entre l’essor des campagnes et celui des villes aux XIIe et XIIIe siècles.',
            r: 'Les progrès agricoles (défrichements, nouvelles techniques) augmentent la production : les campagnes nourrissent davantage de citadins et dégagent des surplus vendus sur les marchés urbains. La population en hausse fournit de la main-d’œuvre aux artisans. En retour, les villes vendent aux campagnes des produits fabriqués (outils, tissus) et attirent les paysans qui cherchent de meilleures conditions. Le commerce et l’artisanat urbains se développent grâce à cette croissance rurale.' }],
        ['Connaître les libertés urbaines.',
          { q: 'Qu’est-ce qu’une charte de franchise ?',
            r: 'C’est un document par lequel le seigneur d’une ville accorde des libertés (franchises) à ses habitants : réduction ou suppression de certaines taxes et corvées, droit de commercer, parfois droit de s’administrer.' },
          { q: 'Comment les bourgeois obtiennent-ils des libertés et comment certaines villes s’administrent-elles ?',
            r: 'Les bourgeois, enrichis par le commerce et l’artisanat, veulent échapper aux taxes et à l’arbitraire du seigneur. Ils achètent leurs libertés ou les obtiennent par la négociation, parfois par la révolte : le seigneur leur accorde une charte de franchise. Certaines villes deviennent des communes : les habitants, unis par un serment, élisent des magistrats (maire, échevins ou consuls) qui gèrent la ville, rendent la justice, lèvent des impôts et organisent la défense. Le beffroi et l’hôtel de ville symbolisent ces libertés.' }],
        ['Comprendre l’organisation des métiers.',
          { q: 'Qu’est-ce qu’un métier (ou corporation) au Moyen Âge ?',
            r: 'C’est l’association des artisans ou des marchands exerçant la même activité dans une ville (bouchers, drapiers, boulangers…). Elle fixe les règles du métier.' },
          { q: 'Expliquez le rôle des métiers dans la ville médiévale.',
            r: 'Les métiers réglementent la production : qualité des produits, prix, horaires de travail, nombre d’ouvriers. Ils organisent une hiérarchie entre apprentis, compagnons et maîtres ; pour devenir maître, il faut souvent réaliser un chef-d’œuvre. Ils limitent la concurrence et protègent leurs membres (entraide en cas de maladie, confrérie religieuse avec son saint patron). Les artisans d’un même métier se regroupent souvent dans la même rue, ce dont témoignent encore des noms de rues.' }],
        ['Localiser et expliquer les foires de Champagne.',
          { e: 'Document : carte des foires de Champagne et des grands courants d’échanges (XIIe-XIIIe siècles).', fig: 'h52-carte-foires.svg',
            q: 'Citez les quatre villes de foires de Champagne et les produits qui y arrivent selon la carte.',
            r: 'Les foires de Champagne se tiennent à Troyes, Provins, Lagny et Bar-sur-Aube. On y apporte les draps de Flandre (par Bruges) et les épices et la soie venues d’Italie (Gênes, Venise).' },
          { e: 'Document : carte des foires de Champagne et des grands courants d’échanges (XIIe-XIIIe siècles).', fig: 'h52-carte-foires.svg',
            q: 'Expliquez pourquoi la Champagne devient un carrefour commercial majeur aux XIIe et XIIIe siècles.',
            r: 'La Champagne se trouve à mi-chemin entre deux grandes régions économiques : la Flandre, qui produit des draps de laine, et l’Italie du Nord (Venise, Gênes), qui importe d’Orient les épices et la soie. Les comtes de Champagne protègent les marchands, garantissent la sécurité des routes et organisent un calendrier de foires toute l’année. On y règle les dettes et on y change les monnaies, notamment grâce aux lettres de change. Les foires déclinent à la fin du XIIIe siècle, quand les Italiens se rendent en Flandre par la mer.' }],
        ['Identifier les caractéristiques de l’art gothique.',
          { q: 'Citez deux caractéristiques des cathédrales gothiques et un exemple.',
            r: 'Les cathédrales gothiques ont des voûtes d’ogives et des arcs-boutants qui permettent de construire très haut et d’ouvrir de grandes fenêtres garnies de vitraux. Exemples : Notre-Dame de Paris, Chartres, Reims, Amiens.' },
          { q: 'Montrez que la construction d’une cathédrale gothique témoigne à la fois de la foi et de la richesse des villes.',
            r: 'La cathédrale est l’église de l’évêque, construite pour la gloire de Dieu : ses dimensions, sa lumière et ses vitraux, qui racontent la Bible, expriment la foi et enseignent les fidèles. Sa construction dure des décennies et coûte très cher : elle est financée par l’évêque, le chapitre, les dons des fidèles et des métiers (qui offrent des vitraux). Elle mobilise de nombreux artisans (tailleurs de pierre, charpentiers, verriers). Elle montre donc la prospérité et la fierté de la ville. L’art gothique naît vers 1140 à Saint-Denis, sous l’abbé Suger.' }],
        ['Connaître la naissance des universités.',
          { q: 'Quand naît l’université de Paris et que désigne la Sorbonne à l’origine ?',
            r: 'L’université de Paris naît vers 1200 (privilège du roi Philippe Auguste en 1200, statuts en 1215). La Sorbonne est à l’origine un collège fondé en 1257 par Robert de Sorbon pour loger des étudiants pauvres en théologie.' },
          { q: 'Qu’est-ce qu’une université au Moyen Âge et pourquoi l’Église y joue-t-elle un rôle majeur ?',
            r: 'L’université est une association (universitas) de maîtres et d’étudiants qui obtient des privilèges et délivre des diplômes. On y enseigne les arts libéraux, puis la théologie, le droit et la médecine, en latin. Les maîtres et les étudiants sont des clercs : ils relèvent de l’Église et non de la justice royale, et le pape soutient les universités. La théologie y est la discipline la plus prestigieuse. Les universités forment les cadres de l’Église et de l’État.' }],
        ['Connaître la crise du XIVe siècle et la peste noire.',
          { q: 'Qu’est-ce que la peste noire et quand frappe-t-elle l’Europe ?',
            r: 'La peste noire est une épidémie de peste qui frappe l’Europe entre 1347 et 1352. Venue d’Asie par les routes commerciales, elle tue entre un tiers et la moitié de la population européenne.' },
          { q: 'Montrez que le XIVe siècle est une période de crises en Occident.',
            r: 'Après la croissance des XIe-XIIIe siècles, l’Occident connaît des famines au début du XIVe siècle (1315-1317), puis la peste noire (1347-1352), qui tue entre un tiers et la moitié des Européens et revient régulièrement. La guerre de Cent Ans (1337-1453) ravage le royaume de France. Ces crises entraînent l’abandon de villages, des révoltes paysannes (la Jacquerie en 1358) et urbaines, et une angoisse religieuse (processions, recherche de boucs émissaires, persécutions des juifs).' }],
      ],
    },
    {
      nom: 'L’affirmation de l’État monarchique dans le Royaume des Capétiens et des Valois',
      synthese: `**L'affirmation du pouvoir royal (987-1453)**

**Des débuts modestes** : en **987**, **Hugues Capet** est élu roi par les grands du royaume. Son **domaine royal** est petit (autour de Paris et d'Orléans) ; de grands seigneurs (ducs de Normandie, comtes de Flandre…) sont plus puissants que lui. Mais il est **sacré** : le roi tient son pouvoir de Dieu. Les rois de France sont presque toujours sacrés à **Reims**.

**Les rois agrandissent le domaine royal et renforcent leur pouvoir** :
- **Philippe Auguste** (1180-1223) confisque la Normandie au roi d'Angleterre (1204), remporte la victoire de **Bouvines (1214)** et crée les **baillis** et **sénéchaux**.
- **Saint Louis** (Louis IX, 1226-1270) rend la justice, impose sa monnaie, organise le Parlement ; roi très pieux, il mène deux croisades et meurt à Tunis en 1270.
- **Philippe le Bel** (1285-1314) s'entoure de **légistes**, réunit les premiers **États généraux (1302)** et s'oppose au pape Boniface VIII.

**Les Valois et la guerre de Cent Ans (1337-1453)** : en 1328, Philippe VI de Valois devient roi ; le roi d'Angleterre Édouard III revendique la couronne. Défaites françaises (Crécy 1346, Poitiers 1356, Azincourt 1415), puis redressement avec **Jeanne d'Arc** (Orléans et sacre de Charles VII à Reims en **1429**). Victoire française à **Castillon (1453)**.

**Un État plus fort** : Charles VII crée un **impôt permanent** (la taille royale) et une **armée permanente**.`,
      definitions: `Capétiens : dynastie des rois de France descendants d'Hugues Capet (987-1328 en ligne directe).
Valois : branche des Capétiens qui règne à partir de 1328 (Philippe VI).
Domaine royal : territoire sur lequel le roi exerce directement son autorité de seigneur.
Sacre : cérémonie religieuse au cours de laquelle le roi reçoit l'onction de l'huile sainte.
Bailli (au nord) et sénéchal (au sud) : agents du roi qui rendent la justice, lèvent les impôts, commandent les troupes.
Légistes : spécialistes du droit romain au service du roi.
États généraux : assemblée des représentants des trois ordres convoquée par le roi.
Taille : impôt direct, devenu permanent et royal au XVe siècle.`,
      notions: [
        ['Connaître l’avènement des Capétiens et la faiblesse initiale du roi.',
          { q: 'Qui devient roi en 987 et comment ?',
            r: 'En 987, Hugues Capet devient roi de Francie occidentale : il est élu par les grands seigneurs et les évêques du royaume, puis sacré. Il fonde la dynastie des Capétiens.' },
          { q: 'Pourquoi peut-on dire que le roi Hugues Capet est faible face aux grands seigneurs ?',
            r: 'Hugues Capet doit son élection aux grands seigneurs. Son domaine royal, où il exerce directement son pouvoir, est petit : autour de Paris et d’Orléans. Les grands princes (ducs de Normandie, d’Aquitaine, de Bourgogne, comtes de Flandre, de Champagne) possèdent des territoires plus vastes et sont souvent plus riches et plus puissants que lui. En théorie, ils sont ses vassaux, mais ils lui obéissent peu. Sa force vient surtout du sacre, qui fait de lui l’élu de Dieu, et de l’appui de l’Église.' }],
        ['Comprendre la signification du sacre.',
          { q: 'Dans quelle ville les rois de France sont-ils sacrés le plus souvent et pourquoi ?',
            r: 'Les rois de France sont presque toujours sacrés à Reims, dans la cathédrale, par l’archevêque, car c’est à Reims que Clovis aurait été baptisé par l’évêque Remi vers 500.' },
          { q: 'Expliquez ce que le sacre apporte au roi de France.',
            r: 'Au cours du sacre, l’archevêque de Reims oint le roi avec l’huile sainte : le roi devient un personnage sacré, choisi par Dieu, ce qui place son pouvoir au-dessus de celui des autres seigneurs. Il jure de protéger l’Église, de rendre la justice et de faire régner la paix. Il reçoit les insignes du pouvoir (couronne, sceptre, main de justice, épée). On lui attribue aussi le pouvoir de guérir les écrouelles par le toucher. Le sacre renforce donc la légitimité et le prestige du roi.' }],
        ['Connaître l’œuvre de Philippe Auguste.',
          { e: 'Document : carte de cinq lieux de l’histoire des Capétiens et des Valois (numérotés de 1 à 5).', fig: 'h52-carte-capetiens.svg',
            q: 'Le lieu 2 est celui d’une victoire de Philippe Auguste en 1214. Nommez cette bataille et l’adversaire principal du roi.',
            r: 'Il s’agit de la bataille de Bouvines (27 juillet 1214), en Flandre. Philippe Auguste y bat une coalition menée par l’empereur germanique Otton IV, allié du roi d’Angleterre Jean sans Terre et du comte de Flandre.' },
          { q: 'Montrez que Philippe Auguste (1180-1223) renforce considérablement le pouvoir royal.',
            r: 'Philippe Auguste agrandit beaucoup le domaine royal : il confisque au roi d’Angleterre Jean sans Terre, son vassal, la Normandie (1204), puis l’Anjou, le Maine et la Touraine. Sa victoire de Bouvines en 1214 consolide ces conquêtes et renforce son prestige. Il crée des agents royaux, les baillis et les sénéchaux, qui rendent la justice, lèvent les revenus et commandent les troupes en son nom. Il fortifie Paris (enceinte, château du Louvre), qui devient la véritable capitale du royaume. On commence à parler de « roi de France » et non plus de « roi des Francs ».' }],
        ['Connaître le règne de Saint Louis.',
          { q: 'Pourquoi Louis IX est-il appelé « Saint Louis » ?',
            r: 'Louis IX (1226-1270), roi très pieux, mène deux croisades et meurt de maladie devant Tunis en 1270. Il est déclaré saint par l’Église (canonisé) en 1297.' },
          { q: 'Montrez que Saint Louis incarne le roi justicier et chrétien.',
            r: 'Saint Louis veut gouverner en roi chrétien : il rend lui-même la justice (la tradition le montre sous un chêne à Vincennes, d’après son biographe Joinville), développe l’appel à la justice royale et organise le Parlement, cour de justice du roi. Il interdit les guerres privées et le duel judiciaire dans son domaine, impose une monnaie royale (gros tournois, écu d’or) valable dans tout le royaume et envoie des enquêteurs contrôler ses agents. Très pieux, il fait construire la Sainte-Chapelle, aide les pauvres et part deux fois en croisade (1248 et 1270). Mais sa piété le conduit aussi à durcir la politique contre les juifs (port de la rouelle).' }],
        ['Comprendre l’affirmation de l’État sous Philippe le Bel.',
          { q: 'Quelle assemblée Philippe le Bel réunit-il pour la première fois en 1302 ?',
            r: 'En 1302, Philippe le Bel réunit les représentants des trois ordres (clergé, noblesse et habitants des villes) : on considère cette assemblée comme les premiers États généraux.' },
          { q: 'Expliquez le conflit entre Philippe le Bel et le pape Boniface VIII et ce qu’il révèle.',
            r: 'Philippe le Bel veut lever des impôts sur le clergé et juger un évêque, ce que refuse le pape Boniface VIII, qui affirme la supériorité du pouvoir pontifical sur les rois. Le roi, conseillé par ses légistes, spécialistes du droit romain, affirme que le roi est « empereur en son royaume » et ne dépend d’aucun pouvoir extérieur. Il réunit en 1302 les représentants des trois ordres pour obtenir leur soutien. En 1303, son conseiller Guillaume de Nogaret tente de s’emparer du pape à Anagni. Ce conflit montre l’affirmation de la souveraineté du roi face au pape.' }],
        ['Connaître les grandes étapes de la guerre de Cent Ans.',
          { e: 'Document : carte de cinq lieux de l’histoire des Capétiens et des Valois (numérotés de 1 à 5).', fig: 'h52-carte-capetiens.svg',
            q: 'Les lieux 3, 1 et 4 sont liés à la guerre de Cent Ans. Nommez ces villes.',
            r: '3 : Orléans, délivrée par Jeanne d’Arc en 1429. 1 : Reims, où Charles VII est sacré en 1429. 4 : Castillon, dernière bataille de la guerre, gagnée par les Français en 1453.' },
          { e: 'Document : frise chronologique « Le royaume des Capétiens et des Valois (987-1453) ».', fig: 'h52-frise-capetiens.svg',
            q: 'À l’aide de la frise et de vos connaissances, expliquez les causes de la guerre de Cent Ans et le rôle de Jeanne d’Arc.',
            r: 'En 1328, le dernier fils de Philippe le Bel meurt sans héritier mâle : les grands choisissent Philippe VI de Valois, cousin du roi défunt, plutôt qu’Édouard III, roi d’Angleterre et petit-fils de Philippe le Bel par sa mère. Édouard III revendique la couronne de France en 1337 ; s’y ajoutent des rivalités pour la Guyenne et la Flandre. Après de lourdes défaites françaises (Crécy, Poitiers, Azincourt) et le traité de Troyes (1420), qui donne la couronne au roi d’Angleterre, Jeanne d’Arc redonne espoir : elle délivre Orléans en 1429 et fait sacrer Charles VII à Reims. Capturée, elle est brûlée à Rouen en 1431, mais les Français reconquièrent le royaume jusqu’à la victoire de Castillon en 1453.' }],
        ['Expliquer le renforcement de l’État à la fin de la guerre de Cent Ans.',
          { q: 'Quels instruments du pouvoir Charles VII rend-il permanents au XVe siècle ?',
            r: 'Charles VII rend permanents un impôt royal, la taille, et une armée royale, avec les compagnies d’ordonnance créées en 1445.' },
          { q: 'Montrez que la guerre de Cent Ans a finalement renforcé le pouvoir du roi de France.',
            r: 'Pour financer la guerre, le roi obtient de lever des impôts réguliers : la taille devient un impôt royal permanent sous Charles VII. Il crée une armée permanente (compagnies d’ordonnance, 1445), payée par le roi, qui ne dépend plus des vassaux. Les victoires finales renforcent le prestige royal et le sentiment d’appartenir au royaume de France, autour de la figure de Jeanne d’Arc. Les grands seigneurs, affaiblis, ne peuvent plus rivaliser durablement avec le roi : l’État monarchique sort renforcé du conflit.' }],
      ],
    },
  ],
};

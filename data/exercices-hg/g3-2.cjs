// Géographie 3e · Thème 2 · Pourquoi et comment aménager le territoire ?
function schemaActeurs(L) {
  const niv = [
    ['Union européenne', 'Fonds européens (FEDER, politique agricole commune), grands corridors de transport', '#1d4ed8'],
    ['État', 'Grandes infrastructures (LGV, autoroutes), lois, politique de la ville, ANCT', '#7c3aed'],
    ['Région', 'Transports régionaux (TER), lycées, développement économique', '#0d9488'],
    ['Département', 'Routes départementales, collèges, action sociale', '#ea580c'],
    ['Intercommunalité et commune', 'Urbanisme (plans locaux), transports urbains, écoles, équipements', '#dc2626'],
  ];
  let c = '';
  niv.forEach(([t, d, coul], i) => {
    const y = 18 + i * 66, x = 20 + i * 22, w = 760 - i * 44;
    c += `<rect x='${x}' y='${y}' width='${w}' height='52' rx='8' fill='${coul}' fill-opacity='0.12' stroke='${coul}' stroke-width='1.5'/>`;
    c += `<text x='${x + 16}' y='${y + 22}' font-size='15' font-weight='700' fill='${coul}'>${L.esc(t)}</text>`;
    c += `<text x='${x + 16}' y='${y + 42}' font-size='12.5' fill='#374151'>${L.esc(d)}</text>`;
  });
  c += `<text x='400' y='360' text-anchor='middle' font-size='12.5' fill='#374151'>Autres acteurs : entreprises (SNCF Réseau, sociétés d’autoroutes, opérateurs du numérique), associations, citoyens (enquêtes publiques).</text>`;
  return L.schema({ nom: 'g32-schema-acteurs.svg', titre: 'Les acteurs publics de l’aménagement du territoire, de l’échelle européenne à l’échelle locale', largeur: 800, hauteur: 375, corps: c });
}

module.exports = {
  discipline: 'geographie', classe: '3e',
  thematique: 'Pourquoi et comment aménager le territoire ?',
  figures(L) {
    schemaActeurs(L);
    L.carte({ nom: 'g32-carte-outre-mer.svg', titre: 'Les territoires ultramarins français', etendue: [[-180, -52], [180, 66]], projection: 'naturalEarth', largeur: 760, contourPays: false,
      points: [
        { lon: -61.3, lat: 15.4, num: 1, couleur: '#dc2626' }, { lon: -53.1, lat: 4.0, num: 2, couleur: '#dc2626' }, { lon: 55.5, lat: -21.1, num: 3, couleur: '#dc2626' }, { lon: 45.15, lat: -12.8, num: 4, couleur: '#dc2626' },
        { lon: -56.3, lat: 46.9, num: 5, couleur: '#2563eb' }, { lon: -149.5, lat: -17.6, num: 6, couleur: '#2563eb' }, { lon: 165.6, lat: -21.3, num: 7, couleur: '#2563eb' }, { lon: -176.2, lat: -13.3, num: 8, couleur: '#2563eb' },
        { lon: 2.35, lat: 48.86, label: 'Paris', pos: 'h', couleur: '#111827' }],
      textes: [{ lon: -32, lat: 24, texte: 'Océan Atlantique', italique: true, taille: 12 }, { lon: 78, lat: -30, texte: 'Océan Indien', italique: true, taille: 12 }, { lon: -135, lat: 5, texte: 'Océan Pacifique', italique: true, taille: 12 }],
      legende: [{ couleur: '#dc2626', point: true, label: 'Départements et régions d’outre-mer (DROM) : 1 Guadeloupe et Martinique · 2 Guyane · 3 La Réunion · 4 Mayotte' },
        { couleur: '#2563eb', point: true, label: 'Autres territoires : 5 Saint-Pierre-et-Miquelon · 6 Polynésie française · 7 Nouvelle-Calédonie · 8 Wallis-et-Futuna' }], legendeDessous: true,
      source: 'Fond de carte : Natural Earth. Saint-Martin, Saint-Barthélemy et les Terres australes ne sont pas représentés' });
    L.graphique({ nom: 'g32-graph-pauvrete.svg', titre: 'Le taux de pauvreté dans les DROM et en France métropolitaine', type: 'barres',
      xs: ['Mayotte', 'Guyane', 'La Réunion', 'Guadeloupe', 'Martinique', 'France métrop.'], series: [{ valeurs: [77, 53, 38, 34, 29, 15], couleur: '#b45309' }], ymax: 100, ypas: 20,
      yLabel: '% de la population', fmt: (v) => `${v} %`, source: 'Part des habitants vivant sous le seuil de pauvreté national. Source : INSEE, enquête Budget de famille 2017-2018, valeurs arrondies' });
  },
  sousThemes: [
    {
      nom: 'Aménager pour répondre aux inégalités croissantes entre territoires français, à toutes les échelles',
      synthese: `**Aménager le territoire**

**Aménager**, c'est agir sur un territoire pour l'organiser, le rendre plus efficace et réduire les **inégalités** entre ses parties : construire des équipements (transports, écoles, hôpitaux, réseaux numériques), protéger l'environnement, soutenir l'emploi.

**Des inégalités entre territoires** : métropoles dynamiques et espaces ruraux isolés ; Île-de-France riche et anciennes régions industrielles en difficulté ; inégalités à l'intérieur des villes (quartiers prioritaires) ; écarts entre la métropole et l'outre-mer.

**Une politique ancienne** : après la Seconde Guerre mondiale, on dénonce le déséquilibre entre Paris et la province (*Paris et le désert français*, 1947). La **DATAR** (1963) mène une politique volontariste : métropoles d'équilibre, villes nouvelles, stations touristiques, zones industrialo-portuaires.

**Aujourd'hui, des acteurs multiples** : depuis la **décentralisation** (lois de 1982), les collectivités (régions, départements, communes et intercommunalités) aménagent aussi ; l'**Union européenne** finance des projets ; l'État agit par l'**Agence nationale de la cohésion des territoires** (2020) : France services, Action cœur de ville, Petites villes de demain, très haut débit.

**Des choix débattus** : grands projets parfois contestés (aéroport de Notre-Dame-des-Landes abandonné en 2018) ; recherche d'un **aménagement durable** (limiter l'artificialisation des sols, transports moins polluants).`,
      definitions: `Aménagement du territoire : ensemble des actions menées par les pouvoirs publics pour organiser le territoire, le rendre plus efficace et réduire les inégalités.
Acteur : personne ou institution qui intervient sur un territoire (État, collectivités, entreprises, associations, habitants).
Collectivité territoriale : commune, département, région, qui dispose d'élus et d'un budget propres.
Décentralisation : transfert de compétences de l'État vers les collectivités territoriales (lois Defferre de 1982).
DATAR : Délégation à l'aménagement du territoire et à l'action régionale, créée en 1963.
Intercommunalité : regroupement de communes pour gérer ensemble certains services.
Quartier prioritaire de la politique de la ville : quartier urbain où le revenu des habitants est faible, qui bénéficie d'aides spécifiques.
Cohésion territoriale : réduction des écarts entre territoires, pour que tous les habitants aient accès aux mêmes services.`,
      notions: [
        ['Définir l’aménagement du territoire et ses objectifs.',
          { q: 'Qu’est-ce qu’aménager un territoire ?',
            r: 'C’est agir sur un territoire pour l’organiser : construire des équipements (routes, voies ferrées, écoles, hôpitaux, réseaux), protéger l’environnement, développer les activités, afin de réduire les inégalités et d’améliorer la vie des habitants.' },
          { q: 'Expliquez les grands objectifs de l’aménagement du territoire en France.',
            r: 'L’aménagement du territoire poursuit plusieurs objectifs. D’abord la cohésion territoriale et l’égalité : permettre à tous les habitants, où qu’ils vivent, d’accéder aux services publics, à la santé, à l’éducation, à l’emploi, aux transports et au numérique, et réduire les écarts entre régions riches et pauvres, entre villes et campagnes, entre quartiers. Ensuite la compétitivité : rendre les territoires attractifs dans la mondialisation (grandes infrastructures, métropoles, ports, pôles de recherche). Enfin la durabilité : protéger l’environnement, limiter l’étalement urbain, s’adapter au changement climatique et prévenir les risques. Ces objectifs peuvent entrer en contradiction : investir dans les métropoles les plus compétitives peut accroître les écarts avec les espaces ruraux.' }],
        ['Identifier les acteurs de l’aménagement.',
          { e: 'Document : schéma des acteurs publics de l’aménagement du territoire.', fig: 'g32-schema-acteurs.svg',
            q: 'D’après le schéma, quel acteur s’occupe des TER et des lycées ? Quel acteur finance les grandes infrastructures comme les lignes à grande vitesse ?',
            r: 'La région s’occupe des transports régionaux (TER) et des lycées. L’État finance les grandes infrastructures comme les lignes à grande vitesse.' },
          { e: 'Document : schéma des acteurs publics de l’aménagement du territoire.', fig: 'g32-schema-acteurs.svg',
            q: 'À l’aide du schéma, montrez que l’aménagement du territoire fait intervenir des acteurs à différentes échelles, et expliquez pourquoi.',
            r: 'Le schéma montre que plusieurs acteurs publics interviennent, de l’échelle européenne à l’échelle locale. L’Union européenne finance des projets grâce à ses fonds (FEDER, politique agricole commune) et soutient les grands corridors de transport. L’État construit les grandes infrastructures, vote les lois et mène des politiques nationales (politique de la ville, ANCT). Depuis la décentralisation de 1982, les collectivités territoriales ont reçu des compétences : la région (TER, lycées, économie), le département (routes, collèges, action sociale), les intercommunalités et les communes (urbanisme, transports urbains, écoles). S’y ajoutent les entreprises, les associations et les citoyens, consultés lors des enquêtes publiques. Cette multiplicité permet d’agir au plus près des besoins, mais elle impose la coopération et le cofinancement des projets (contrats de plan État-région), et peut rendre les décisions longues et complexes.' }],
        ['Comprendre les inégalités entre territoires.',
          { q: 'Donnez deux exemples d’inégalités entre territoires en France.',
            r: 'Par exemple : l’Île-de-France est beaucoup plus riche que d’autres régions ; les métropoles concentrent emplois et services alors que des espaces ruraux en manquent ; certains quartiers de banlieue ont un taux de chômage très élevé ; les territoires d’outre-mer sont plus pauvres que la métropole.' },
          { q: 'Montrez que les inégalités territoriales en France s’observent à plusieurs échelles.',
            r: 'À l’échelle nationale, l’Île-de-France produit environ 30 % de la richesse du pays et concentre les fonctions de commandement, tandis que les anciennes régions industrielles du Nord et de l’Est et certains espaces ruraux de la « diagonale » des faibles densités connaissent un chômage plus élevé ou un déclin démographique ; les territoires d’outre-mer sont nettement plus pauvres que la métropole. À l’échelle régionale, les métropoles attirent les emplois qualifiés alors que des villes moyennes et des campagnes perdent services et habitants. À l’échelle locale, à l’intérieur d’une même ville, les quartiers aisés côtoient des quartiers prioritaires où le chômage et la pauvreté sont élevés. Ces inégalités concernent le revenu, l’emploi, l’accès aux services (médecins, transports, numérique) et l’espérance de vie.' }],
        ['Connaître l’histoire de la politique d’aménagement du territoire.',
          { q: 'Quel organisme a été créé en 1963 pour mener la politique d’aménagement du territoire ?',
            r: 'La DATAR (Délégation à l’aménagement du territoire et à l’action régionale).' },
          { q: 'Expliquez les objectifs et les réalisations de la politique d’aménagement du territoire menée par l’État dans les années 1960-1970.',
            r: 'Après 1945, le géographe Jean-François Gravier dénonce dans Paris et le désert français (1947) la concentration excessive des hommes et des activités à Paris. Pendant les Trente Glorieuses, l’État mène une politique d’aménagement volontariste, confiée à la DATAR à partir de 1963 : rééquilibrer le territoire en développant huit « métropoles d’équilibre » (Lyon, Marseille, Toulouse, Bordeaux, Nantes, Lille, Strasbourg, Nancy-Metz) ; créer des villes nouvelles autour de Paris (Cergy, Marne-la-Vallée, Évry…) ; décentraliser des usines et des administrations ; aménager des zones industrialo-portuaires (Fos, Dunkerque), des stations touristiques (littoral du Languedoc, stations de ski) et des autoroutes. Cette politique centralisée a profondément transformé le territoire, mais n’a pas fait disparaître le poids de Paris.' }],
        ['Comprendre le rôle des transports dans l’aménagement.',
          { e: 'Document : un TGV sur la ligne à grande vitesse Méditerranée, dans les Bouches-du-Rhône, photographie de 2012.', fig: 'g32-lgv.jpg', src: 'Photo Alaric Favier, CC BY-SA 3.0, Wikimedia Commons',
            q: 'Quel aménagement montre la photographie ? Quel est son rôle ?',
            r: 'Elle montre un TGV circulant sur une ligne à grande vitesse (LGV) électrifiée. Ce type de ligne permet de relier rapidement les grandes villes entre elles et avec Paris.' },
          { e: 'Document : un TGV sur la ligne à grande vitesse Méditerranée, dans les Bouches-du-Rhône, photographie de 2012.', fig: 'g32-lgv.jpg', src: 'Photo Alaric Favier, CC BY-SA 3.0, Wikimedia Commons',
            q: 'Montrez que les lignes à grande vitesse rapprochent les métropoles mais peuvent aussi accentuer certaines inégalités territoriales.',
            r: 'Depuis la première ligne Paris-Lyon en 1981, l’État et SNCF Réseau ont construit un réseau de lignes à grande vitesse en étoile autour de Paris, comme la LGV Méditerranée (2001) visible sur la photographie, qui met Marseille à un peu plus de trois heures de Paris. Ces lignes rapprochent les métropoles de la capitale et entre elles, favorisent les déplacements professionnels et touristiques et renforcent l’attractivité des villes desservies (Lyon, Bordeaux, Rennes, Marseille). Mais elles ont aussi des limites : les territoires traversés sans gare n’en profitent pas (« effet tunnel »), l’organisation en étoile autour de Paris rend les liaisons entre régions plus difficiles, et la priorité donnée à la grande vitesse s’est faite en partie au détriment des petites lignes, dont certaines ont fermé. Le TGV peut ainsi renforcer la métropolisation.' }],
        ['Connaître la politique de la ville.',
          { q: 'Qu’est-ce que la politique de la ville ?',
            r: 'C’est l’ensemble des actions de l’État et des collectivités pour améliorer la vie dans les quartiers urbains les plus pauvres (quartiers prioritaires) : rénovation des logements, équipements, emploi, éducation, sécurité.' },
          { q: 'Présentez les objectifs et les moyens de la politique de la ville, et ses limites.',
            r: 'La politique de la ville vise à réduire les écarts entre les quartiers prioritaires, souvent des grands ensembles construits dans les années 1950-1970, et le reste des agglomérations. Ses moyens sont variés : programmes de rénovation urbaine (ANRU depuis 2003) qui démolissent et reconstruisent des logements, diversifient l’habitat et créent des équipements ; désenclavement par les transports (tramway, métro, Grand Paris Express) ; aides à l’emploi et aux entreprises ; moyens renforcés pour l’éducation (réseaux d’éducation prioritaire, dédoublement des classes de CP et CE1) ; obligation pour les communes d’avoir des logements sociaux (loi SRU de 2000). Les quartiers ont été transformés, mais le chômage et la pauvreté y restent nettement plus élevés qu’ailleurs.' }],
        ['Comprendre le rôle de la décentralisation dans l’aménagement.',
          { q: 'Qu’est-ce que la décentralisation ? Quand a-t-elle commencé ?',
            r: 'C’est le transfert de compétences et de moyens de l’État vers les collectivités territoriales (régions, départements, communes). Elle a commencé avec les lois Defferre de 1982.' },
          { q: 'Montrez que la décentralisation a renforcé le rôle des collectivités territoriales dans l’aménagement du territoire.',
            r: 'Depuis les lois Defferre de 1982, puis la réforme constitutionnelle de 2003, l’État a transféré de nombreuses compétences aux collectivités, élues par les citoyens : les régions gèrent les TER, les lycées, le développement économique et la formation professionnelle ; les départements, les collèges, les routes et l’action sociale ; les communes et les intercommunalités, l’urbanisme, les transports urbains et les écoles. En 2016, le nombre de régions métropolitaines est passé de 22 à 13, pour créer des régions plus grandes et plus fortes ; les métropoles (statut créé en 2010 et renforcé en 2014) ont reçu des compétences importantes. Les collectivités sont donc devenues des acteurs majeurs de l’aménagement, au plus près des habitants. Mais leurs ressources sont inégales, ce qui peut renforcer les écarts entre territoires riches et pauvres.' }],
        ['Connaître les actions de l’Union européenne dans l’aménagement des territoires français.',
          { q: 'Comment l’Union européenne participe-t-elle à l’aménagement du territoire français ?',
            r: 'Elle finance des projets grâce à ses fonds (FEDER pour le développement régional, FSE pour l’emploi, politique agricole commune pour l’agriculture et le développement rural), notamment dans les régions les plus en difficulté et les régions ultrapériphériques.' },
          { q: 'Montrez que la politique de cohésion de l’Union européenne participe à l’aménagement des territoires français.',
            r: 'La politique de cohésion de l’Union européenne vise à réduire les écarts de développement entre les régions européennes. Elle finance, grâce au FEDER et au FSE, des infrastructures de transport, des réseaux numériques, des projets d’innovation, de formation et d’emploi, en partenariat avec l’État et les régions. Les régions les moins développées, comme les régions ultrapériphériques (Guadeloupe, Martinique, Guyane, La Réunion, Mayotte, Saint-Martin), reçoivent les aides les plus importantes. La politique agricole commune soutient les agriculteurs et le développement rural (programmes LEADER). L’Union finance aussi des grands corridors de transport transeuropéens, comme le canal Seine-Nord Europe ou la liaison ferroviaire Lyon-Turin. Une plaque signale souvent ces financements sur les chantiers.' }],
        ['Comprendre l’aménagement numérique du territoire.',
          { q: 'Qu’est-ce qu’une « zone blanche » ?',
            r: 'C’est un territoire mal ou pas couvert par la téléphonie mobile ou internet.' },
          { q: 'Expliquez pourquoi l’accès au numérique est devenu un enjeu d’aménagement du territoire.',
            r: 'Aujourd’hui, le numérique est indispensable pour travailler (télétravail), étudier, accéder aux services publics, se soigner (téléconsultation) ou entreprendre. Or les opérateurs privés investissent d’abord là où il y a beaucoup de clients, dans les villes ; les espaces ruraux et montagneux ont longtemps été mal desservis (zones blanches), ce qui renforçait leur isolement. L’État et les collectivités ont donc lancé en 2013 le plan France Très Haut Débit pour déployer la fibre optique sur tout le territoire, et un accord avec les opérateurs (2018) pour améliorer la couverture mobile. Les espaces France services aident aussi les personnes éloignées du numérique. L’aménagement numérique est un moyen de réduire la fracture territoriale et de rendre les espaces ruraux attractifs.' }],
        ['Analyser un projet d’aménagement contesté.',
          { q: 'Pourquoi certains projets d’aménagement sont-ils contestés ?',
            r: 'Parce qu’ils peuvent détruire des terres agricoles ou des milieux naturels, coûter très cher, provoquer des nuisances (bruit, pollution) ou ne pas répondre aux besoins des habitants.' },
          { q: 'À partir d’un exemple, montrez que l’aménagement du territoire peut provoquer des conflits entre acteurs.',
            r: 'Le projet d’aéroport de Notre-Dame-des-Landes, au nord de Nantes, en est un exemple. Décidé dans les années 1960-1970 et relancé dans les années 2000 pour remplacer l’aéroport de Nantes-Atlantique, il était soutenu par l’État et une partie des élus locaux, qui y voyaient un équipement nécessaire au développement du Grand Ouest. Il a été contesté par des agriculteurs, des habitants, des associations environnementales et des militants qui ont occupé le site (la « ZAD ») : ils dénonçaient la destruction de terres agricoles et de zones humides, et contestaient son utilité. Une consultation locale en 2016 a approuvé le projet, mais l’État l’a abandonné en 2018 et a choisi de moderniser l’aéroport existant. Cet exemple montre les conflits entre développement économique, protection de l’environnement et démocratie locale.' }],
        ['Comprendre la recherche d’un aménagement durable.',
          { q: 'Que signifie l’objectif « zéro artificialisation nette » ?',
            r: 'C’est l’objectif, fixé par la loi Climat et résilience de 2021, de ne plus réduire en solde les surfaces agricoles et naturelles d’ici 2050 : chaque espace artificialisé devra être compensé par un espace rendu à la nature.' },
          { q: 'Montrez que l’aménagement du territoire doit aujourd’hui intégrer les enjeux du développement durable.',
            r: 'L’aménagement doit désormais répondre aux défis environnementaux. Il faut limiter l’étalement urbain et l’artificialisation des sols, qui détruit des terres agricoles et la biodiversité : la loi Climat et résilience (2021) fixe l’objectif de « zéro artificialisation nette » en 2050, ce qui encourage à reconstruire la ville sur elle-même (friches, densification). Il faut développer des transports moins polluants (ferroviaire, transports en commun, vélo), rénover les bâtiments pour économiser l’énergie, développer les énergies renouvelables, protéger les espaces naturels et adapter les territoires au changement climatique (risques d’inondation, recul du trait de côte, vagues de chaleur). Ces choix doivent aussi rester justes socialement, pour ne pas pénaliser les habitants des espaces ruraux dépendants de la voiture.' }],
      ],
    },
    {
      nom: 'Les territoires ultramarins : une problématique spécifique',
      synthese: `**Les territoires ultramarins**

**Des territoires dispersés dans tous les océans** : près de 3 millions d'habitants. Cinq **départements et régions d'outre-mer (DROM)** : Guadeloupe, Martinique, Guyane, La Réunion, Mayotte (département depuis 2011), qui ont le même statut que les départements métropolitains et sont des **régions ultrapériphériques (RUP)** de l'Union européenne. D'autres territoires ont des statuts particuliers, avec plus d'autonomie : collectivités d'outre-mer (Polynésie française, Saint-Pierre-et-Miquelon, Wallis-et-Futuna, Saint-Martin, Saint-Barthélemy), la Nouvelle-Calédonie (statut spécifique issu de l'accord de Nouméa, 1998).

**Des atouts** : grâce à eux, la France possède l'une des deux plus grandes **ZEE** du monde ; une **biodiversité** exceptionnelle (plus de 80 % de celle de la France) ; ressources (nickel en Nouvelle-Calédonie) ; le **Centre spatial guyanais** à Kourou ; tourisme ; présence stratégique et militaire.

**Des contraintes** : **éloignement** de la métropole, **insularité**, étroitesse des marchés, **risques naturels** (cyclones, séismes, volcans) ; dépendance aux importations et **vie chère**.

**Des inégalités fortes avec la métropole** : taux de pauvreté et de chômage plus élevés (Mayotte, Guyane) ; population jeune et en croissance (Mayotte, Guyane) ou vieillissante (Antilles) ; équipements insuffisants.

**L'aménagement** : rattrapage des équipements (routes, écoles, hôpitaux, eau), « continuité territoriale » (aides aux transports vers la métropole), fonds européens, prévention des risques.`,
      definitions: `Territoire ultramarin : territoire français situé hors du continent européen (outre-mer).
DROM : département et région d'outre-mer (Guadeloupe, Martinique, Guyane, La Réunion, Mayotte).
COM : collectivité d'outre-mer, dotée d'une large autonomie (Polynésie française, par exemple).
Région ultrapériphérique (RUP) : région de l'Union européenne très éloignée du continent européen, qui bénéficie d'aides spécifiques.
Insularité : situation d'un territoire entouré par la mer, qui entraîne des contraintes d'isolement.
Continuité territoriale : politique qui aide les habitants d'outre-mer à se déplacer vers la métropole.
ZEE : zone économique exclusive, espace maritime jusqu'à 200 milles marins des côtes.`,
      notions: [
        ['Localiser les territoires ultramarins.',
          { e: 'Document : carte des territoires ultramarins français (numéros 1 à 8).', fig: 'g32-carte-outre-mer.svg',
            q: 'D’après la carte, dans quel océan se situent La Réunion et Mayotte ? Citez un territoire français de l’océan Pacifique.',
            r: 'La Réunion et Mayotte se situent dans l’océan Indien. Dans l’océan Pacifique : la Polynésie française, la Nouvelle-Calédonie ou Wallis-et-Futuna.' },
          { e: 'Document : carte des territoires ultramarins français (numéros 1 à 8).', fig: 'g32-carte-outre-mer.svg',
            q: 'À l’aide de la carte, montrez que la dispersion des territoires ultramarins est à la fois une contrainte et un atout pour la France.',
            r: 'Les territoires ultramarins sont dispersés dans tous les océans : dans l’Atlantique (Guadeloupe et Martinique aux Antilles, Guyane en Amérique du Sud, Saint-Pierre-et-Miquelon près du Canada), dans l’océan Indien (La Réunion, Mayotte) et dans le Pacifique (Polynésie française, Nouvelle-Calédonie, Wallis-et-Futuna), parfois à plus de 16 000 km de Paris. C’est une contrainte : l’éloignement rend les transports longs et coûteux, et les relations avec la métropole plus difficiles. Mais c’est aussi un atout : grâce à ces territoires, la France est présente dans toutes les régions du monde, possède l’une des deux plus grandes zones économiques exclusives de la planète, dispose de bases militaires et d’une influence diplomatique, ainsi que d’une biodiversité exceptionnelle.' }],
        ['Distinguer les statuts des territoires ultramarins.',
          { q: 'Citez les cinq départements et régions d’outre-mer (DROM).',
            r: 'La Guadeloupe, la Martinique, la Guyane, La Réunion et Mayotte.' },
          { q: 'Expliquez la différence entre les DROM et les autres territoires ultramarins, et ses conséquences.',
            r: 'Les DROM (Guadeloupe, Martinique, Guyane, La Réunion et Mayotte) sont des départements et des régions comme ceux de la métropole : les lois françaises s’y appliquent en principe de la même manière, avec des adaptations, et ils font partie de l’Union européenne comme régions ultrapériphériques, ce qui leur donne accès aux fonds européens. Les autres territoires ont des statuts particuliers avec une large autonomie : les collectivités d’outre-mer (Polynésie française, Saint-Pierre-et-Miquelon, Wallis-et-Futuna, Saint-Martin, Saint-Barthélemy) votent certaines de leurs lois, ont parfois leur propre fiscalité ; la Nouvelle-Calédonie a un statut unique, issu des accords de Matignon (1988) et de Nouméa (1998), avec un gouvernement local et des lois du pays. La plupart de ces territoires ne font pas partie de l’Union européenne (pays et territoires d’outre-mer).' }],
        ['Identifier les atouts des territoires ultramarins.',
          { q: 'Citez deux atouts que les territoires ultramarins apportent à la France.',
            r: 'Une immense zone économique exclusive (ZEE), une biodiversité exceptionnelle, des ressources (nickel de Nouvelle-Calédonie), le Centre spatial guyanais de Kourou, une présence stratégique dans tous les océans, le tourisme.' },
          { q: 'Montrez que les territoires ultramarins sont un atout pour la puissance de la France.',
            r: 'Grâce à ses territoires ultramarins, la France possède une ZEE d’environ 10 millions de km², l’une des deux plus vastes du monde, riche en ressources halieutiques et peut-être minérales. Ces territoires abritent plus de 80 % de la biodiversité française (forêt amazonienne en Guyane, récifs coralliens et lagons de Nouvelle-Calédonie et de Polynésie). Ils offrent des ressources comme le nickel de Nouvelle-Calédonie et des sites uniques comme le Centre spatial guyanais de Kourou. Ils permettent à la France d’être présente militairement et diplomatiquement dans toutes les régions du monde, notamment dans la zone indopacifique, et de participer aux organisations régionales (Caraïbes, océan Indien, Pacifique). Ils sont aussi des destinations touristiques et une richesse culturelle (langues créoles, cultures kanak et polynésienne).' }],
        ['Analyser un équipement de haute technologie en outre-mer : Kourou.',
          { e: 'Document : la fusée Ariane 5, transportant le télescope spatial James Webb, sur son pas de tir au Centre spatial guyanais de Kourou, le 23 décembre 2021.', fig: 'g32-kourou.jpg', src: 'NASA / Bill Ingalls, domaine public, Wikimedia Commons',
            q: 'Que montre la photographie ? Dans quel territoire ultramarin se trouve cet équipement ?',
            r: 'Elle montre une fusée Ariane 5 sur son pas de tir, prête à être lancée. Cet équipement se trouve à Kourou, en Guyane.' },
          { e: 'Document : la fusée Ariane 5, transportant le télescope spatial James Webb, sur son pas de tir au Centre spatial guyanais de Kourou, le 23 décembre 2021.', fig: 'g32-kourou.jpg', src: 'NASA / Bill Ingalls, domaine public, Wikimedia Commons',
            q: 'Expliquez pourquoi le Centre spatial guyanais est installé en Guyane et montrez qu’il contraste avec la situation du reste du territoire guyanais.',
            r: 'Le Centre spatial guyanais, créé à partir de 1964, est le port spatial de la France et de l’Europe : c’est de là que partent les fusées Ariane (Ariane 6 depuis 2024), comme celle qui a lancé en décembre 2021 le télescope spatial James Webb, réalisé avec la NASA. La Guyane offre une situation très favorable : proximité de l’équateur, où la vitesse de rotation de la Terre donne un « élan » aux fusées et permet d’économiser du carburant, ouverture sur l’océan Atlantique vers l’est, faible densité de population et faible risque de séismes et de cyclones. Mais ce pôle de haute technologie, connecté au monde, contraste avec le reste du territoire : la Guyane connaît un taux de pauvreté de plus de 50 %, un fort chômage, une croissance démographique rapide et un manque d’équipements (routes, écoles, eau). Les retombées du centre spatial sur l’économie locale sont jugées insuffisantes par une partie des habitants, comme lors des mobilisations de 2017.' }],
        ['Identifier les contraintes des territoires ultramarins.',
          { q: 'Citez deux contraintes que subissent les territoires ultramarins.',
            r: 'L’éloignement de la métropole, l’insularité, l’exposition aux risques naturels (cyclones, séismes, éruptions volcaniques, tsunamis), la petite taille des territoires et des marchés, la dépendance aux importations.' },
          { q: 'Montrez que les territoires ultramarins doivent faire face à des contraintes naturelles et économiques spécifiques.',
            r: 'La plupart des territoires ultramarins sont des îles éloignées de plusieurs milliers de kilomètres de la métropole : les transports y sont longs et chers, les marchés sont petits, ce qui limite le développement des industries ; ils dépendent des importations, surtout depuis la métropole, ce qui renchérit les prix (vie chère, qui provoque régulièrement des mobilisations, comme en Martinique en 2024). Ils sont exposés à de nombreux risques naturels : cyclones (Irma à Saint-Martin et Saint-Barthélemy en 2017, Chido à Mayotte en décembre 2024), séismes et volcans aux Antilles et à La Réunion (Piton de la Fournaise), montée du niveau de la mer. Le relief montagneux de certaines îles réduit l’espace disponible. Certains territoires connaissent aussi des pollutions graves, comme le chlordécone, pesticide qui a contaminé les sols des Antilles.' }],
        ['Mesurer les inégalités entre l’outre-mer et la métropole.',
          { e: 'Document : graphique du taux de pauvreté dans les DROM et en France métropolitaine.', fig: 'g32-graph-pauvrete.svg',
            q: 'D’après le graphique, quel territoire a le taux de pauvreté le plus élevé ? Quel est ce taux en France métropolitaine ?',
            r: 'Mayotte, avec environ 77 % de la population sous le seuil de pauvreté. En France métropolitaine, le taux est d’environ 15 %.' },
          { e: 'Document : graphique du taux de pauvreté dans les DROM et en France métropolitaine.', fig: 'g32-graph-pauvrete.svg',
            q: 'Analysez le graphique et expliquez les causes des inégalités entre les DROM et la métropole.',
            r: 'Le graphique montre que tous les DROM ont un taux de pauvreté bien supérieur à celui de la France métropolitaine (environ 15 %) : il est d’environ 29 % en Martinique, 34 % en Guadeloupe, 38 % à La Réunion, 53 % en Guyane et 77 % à Mayotte, soit cinq fois plus qu’en métropole. Les écarts sont aussi forts entre les DROM : les Antilles et La Réunion, départements depuis 1946, ont bénéficié d’un long rattrapage, alors que Mayotte n’est un département que depuis 2011. Ces inégalités s’expliquent par un chômage élevé, surtout chez les jeunes, une économie dépendante des importations et des emplois publics, une vie plus chère, une forte croissance démographique en Guyane et à Mayotte, liée en partie à l’immigration venue des pays voisins plus pauvres, et des équipements insuffisants. Le seuil utilisé est le seuil national : la comparaison mesure l’écart avec le niveau de vie métropolitain.' }],
        ['Connaître la situation de Mayotte.',
          { e: 'Document : Mamoudzou, chef-lieu de Mayotte, et son port de plaisance, photographie de 2013.', fig: 'g32-mamoudzou.jpg', src: 'Photo David Stanley, CC BY 2.0, Wikimedia Commons',
            q: 'Dans quel océan se trouve Mayotte ? Depuis quand est-elle un département français ?',
            r: 'Mayotte se trouve dans l’océan Indien, dans l’archipel des Comores, entre Madagascar et l’Afrique. Elle est un département français depuis 2011.' },
          { e: 'Document : Mamoudzou, chef-lieu de Mayotte, et son port de plaisance, photographie de 2013.', fig: 'g32-mamoudzou.jpg', src: 'Photo David Stanley, CC BY 2.0, Wikimedia Commons',
            q: 'Montrez que Mayotte, plus jeune département français, connaît des défis d’aménagement considérables.',
            r: 'La photographie montre Mamoudzou, principale ville de Mayotte, entre le lagon et des collines où l’habitat s’étend sur les pentes. Devenue département en 2011, puis région ultrapériphérique de l’Union européenne en 2014, Mayotte est le département le plus pauvre de France : environ trois quarts de ses habitants vivent sous le seuil de pauvreté national. Sa population, très jeune, augmente rapidement, en raison d’une forte natalité et de l’immigration, souvent irrégulière, venue des Comores voisines, beaucoup plus pauvres. Les besoins sont immenses : logements (de nombreux habitants vivent dans des cases en tôle), écoles saturées, hôpital, eau potable (graves pénuries en 2023), routes. En décembre 2024, le cyclone Chido a dévasté l’île, détruisant une grande partie de l’habitat précaire. L’État a engagé un plan de reconstruction et de rattrapage des équipements.' }],
        ['Comprendre la politique de rattrapage et de continuité territoriale.',
          { q: 'Qu’est-ce que la continuité territoriale ?',
            r: 'C’est une politique qui aide les habitants d’outre-mer à se déplacer vers la métropole (aides au billet d’avion pour les études, la formation, les obsèques…), pour compenser l’éloignement.' },
          { q: 'Présentez les politiques menées pour réduire les écarts entre les territoires ultramarins et la métropole.',
            r: 'L’État, les collectivités et l’Union européenne mènent une politique de rattrapage : construction de routes, d’écoles, d’hôpitaux, de logements sociaux, de réseaux d’eau et d’assainissement ; aides aux entreprises et réductions d’impôts pour encourager les investissements ; aides à l’emploi des jeunes (service militaire adapté). La continuité territoriale aide les habitants à se rendre en métropole pour étudier ou se former. Les fonds européens destinés aux régions ultrapériphériques financent de nombreux projets. Des plans spécifiques concernent la prévention des risques (construction parasismique, abris anticycloniques) et la reconstruction après les catastrophes. Malgré ces efforts, les écarts de niveau de vie, de chômage et d’équipement restent importants, et la vie chère demeure un sujet de mobilisation.' }],
        ['Comprendre la question de la Nouvelle-Calédonie.',
          { q: 'Qu’ont prévu les accords de Matignon (1988) et de Nouméa (1998) pour la Nouvelle-Calédonie ?',
            r: 'Ils ont mis fin aux violences des années 1980 et organisé un partage du pouvoir entre loyalistes et indépendantistes kanak, une large autonomie et des référendums sur l’indépendance.' },
          { q: 'Montrez que la Nouvelle-Calédonie est un territoire au statut particulier, marqué par la question de l’indépendance.',
            r: 'La Nouvelle-Calédonie, archipel du Pacifique colonisé par la France en 1853, a connu dans les années 1980 de graves violences entre indépendantistes kanak et loyalistes. Les accords de Matignon (1988) puis de Nouméa (1998) ont rétabli la paix, reconnu l’identité kanak, transféré de nombreuses compétences au gouvernement local et prévu des référendums sur l’indépendance. Trois référendums ont eu lieu en 2018, 2020 et 2021 : le « non » à l’indépendance l’a emporté, mais le troisième a été boycotté par les indépendantistes. En 2024, un projet de réforme du corps électoral a provoqué de graves émeutes. Le territoire possède d’importantes ressources en nickel, mais connaît de fortes inégalités, et son avenir institutionnel fait toujours l’objet de négociations.' }],
        ['Identifier les ressources et les activités des économies ultramarines.',
          { q: 'Citez deux activités économiques importantes dans les territoires ultramarins.',
            r: 'Le tourisme, l’agriculture d’exportation (banane, canne à sucre et rhum aux Antilles et à La Réunion), la pêche, l’extraction du nickel en Nouvelle-Calédonie, l’activité spatiale en Guyane, les emplois publics.' },
          { q: 'Montrez que les économies ultramarines reposent sur quelques activités et restent dépendantes de la métropole.',
            r: 'Les économies ultramarines s’appuient sur un nombre limité d’activités : agriculture d’exportation héritée de la période coloniale (banane, canne à sucre et rhum aux Antilles et à La Réunion), tourisme (Antilles, Polynésie française, La Réunion), pêche et perliculture (Polynésie), nickel en Nouvelle-Calédonie, activité spatiale en Guyane. Les emplois publics (administration, enseignement, santé) y occupent une place très importante, et les transferts de l’État (salaires, prestations sociales) soutiennent la consommation. Ces territoires importent l’essentiel de ce qu’ils consomment, surtout depuis la métropole, ce qui creuse le déficit commercial et renchérit les prix. Ils cherchent à développer la production locale, les énergies renouvelables, le numérique et les échanges avec leurs voisins régionaux (Caraïbes, océan Indien, Pacifique).' }],
        ['Comprendre les risques naturels dans les territoires ultramarins.',
          { q: 'Citez deux risques naturels qui menacent les territoires ultramarins.',
            r: 'Les cyclones, les séismes, les éruptions volcaniques, les tsunamis, les inondations, la montée du niveau de la mer.' },
          { q: 'Montrez, à partir d’un exemple, que les territoires ultramarins sont particulièrement exposés aux risques naturels et comment ils s’en protègent.',
            r: 'Les territoires ultramarins, situés en zones tropicales, sont exposés à de nombreux aléas : cyclones, séismes et volcans actifs (la Soufrière en Guadeloupe, la montagne Pelée en Martinique, dont l’éruption a détruit Saint-Pierre en 1902, le Piton de la Fournaise à La Réunion), et à la montée du niveau de la mer. Par exemple, en septembre 2017, le cyclone Irma a dévasté Saint-Martin et Saint-Barthélemy, faisant onze morts et détruisant une grande partie des bâtiments ; en décembre 2024, le cyclone Chido a ravagé Mayotte, où l’habitat précaire rendait la population très vulnérable. Pour réduire les risques, les pouvoirs publics surveillent les aléas (Météo-France, observatoires volcanologiques), imposent des normes de construction parasismique et anticyclonique, élaborent des plans de prévention et d’évacuation et informent la population. Mais la pauvreté et l’habitat informel augmentent la vulnérabilité.' }],
      ],
    },
  ],
};

// Géographie 3e · Thème 1 · Dynamiques territoriales de la France contemporaine
module.exports = {
  discipline: 'geographie', classe: '3e',
  thematique: 'Dynamiques territoriales de la France contemporaine',
  figures(L) {
    const regions = L.franceGeo('regions-version-simplifiee.geojson');
    regions.features.forEach(f => { f.couleur = '#f1efe6'; f.trait = '#9ca3af'; });
    // Diagonale des faibles densités : tracé volontairement schématique
    const diagonale = { type: 'Feature', couleur: 'rgba(22,163,74,0.28)', trait: '#15803d', epaisseur: 1.2,
      geometry: { type: 'Polygon', coordinates: [[[4.8, 49.8], [5.8, 48.3], [4.3, 46.8], [3.4, 45.1], [3.7, 44.3], [2.4, 44.1], [1.0, 43.95], [-0.3, 43.75], [-0.4, 44.3], [0.6, 45.2], [1.8, 46.3], [3.1, 47.6], [3.9, 49.3], [4.8, 49.8]]] } };
    regions.features.push(diagonale);
    L.carte({ nom: 'g31-carte-france-metropoles.svg', titre: 'Grandes aires urbaines et espaces de faible densité en France métropolitaine', etendue: [[-5.2, 41.3], [9.6, 51.2]], projection: 'conic', largeur: 600,
      contourPays: false, regions,
      points: [
        { lon: 2.35, lat: 48.86, label: 'Paris', pos: 'g', r: 9 }, { lon: 4.84, lat: 45.76, label: 'Lyon', pos: 'd', r: 6 }, { lon: 5.37, lat: 43.3, label: 'Marseille', pos: 'b', r: 6 },
        { lon: 1.44, lat: 43.6, label: 'Toulouse', pos: 'g', r: 6 }, { lon: -0.58, lat: 44.84, label: 'Bordeaux', pos: 'g', r: 6 }, { lon: 3.06, lat: 50.63, label: 'Lille', pos: 'd', r: 6 },
        { lon: -1.55, lat: 47.22, label: 'Nantes', pos: 'g', r: 5 }, { lon: 7.75, lat: 48.58, label: 'Strasbourg', pos: 'h', r: 5 }, { lon: 3.88, lat: 43.61, label: 'Montpellier', pos: 'b', r: 5 },
        { lon: -1.68, lat: 48.11, label: 'Rennes', pos: 'h', r: 5 }, { lon: 7.26, lat: 43.7, label: 'Nice', pos: 'd', r: 5 }],
      legende: [{ couleur: '#dc2626', point: true, label: 'Grande aire urbaine (taille selon la population)' }, { couleur: 'rgba(22,163,74,0.4)', label: '« Diagonale » des faibles densités (schématique)' }], legendeDessous: true,
      source: 'Fonds : Natural Earth, régions (IGN, simplifié). Tracé de la diagonale schématique' });
    L.graphique({ nom: 'g31-graph-aires.svg', titre: 'La population des sept premières aires d’attraction des villes', type: 'barres',
      xs: ['Paris', 'Lyon', 'Marseille-Aix', 'Lille*', 'Toulouse', 'Bordeaux', 'Nantes'], series: [{ valeurs: [13.1, 2.3, 1.9, 1.5, 1.5, 1.4, 1.0], couleur: '#dc2626' }], ymax: 14, ypas: 2,
      yLabel: 'Millions d’habitants', fmt: (v) => String(v).replace('.', ','), source: '* partie française. Source : INSEE, aires d’attraction des villes (zonage 2020), valeurs arrondies' });
    L.graphique({ nom: 'g31-graph-emplois.svg', titre: 'La répartition des emplois par secteur d’activité en France', type: 'barres',
      xs: ['Agriculture', 'Industrie', 'Construction', 'Tertiaire (services)'], series: [{ valeurs: [2, 12, 7, 79], couleur: '#0d9488' }], ymax: 100, ypas: 20,
      yLabel: '% des emplois', fmt: (v) => `${v} %`, source: 'Source : INSEE, emploi au début des années 2020, valeurs arrondies' });
  },
  sousThemes: [
    {
      nom: 'Les aires urbaines, une nouvelle géographie d’une France mondialisée',
      synthese: `**Les aires urbaines en France**

**Une France très urbaine** : plus de **8 Français sur 10** vivent en ville, et plus de **9 sur 10** dans l'**aire d'attraction** d'une ville (zonage de l'INSEE, 2020) : un **pôle** (la ville-centre et sa banlieue) et une **couronne** de communes dont une grande partie des actifs travaillent dans le pôle.

**Une hiérarchie urbaine dominée par Paris** : l'aire de **Paris** compte environ **13 millions d'habitants**, près d'un Français sur cinq, et l'Île-de-France produit environ 30 % de la richesse du pays : c'est une **ville mondiale**. Les **métropoles régionales** (Lyon, Marseille-Aix, Lille, Toulouse, Bordeaux, Nantes…) sont beaucoup moins peuplées mais très dynamiques, surtout dans l'Ouest et le Sud.

**La métropolisation** concentre emplois qualifiés, sièges sociaux, universités dans les grandes villes ; certaines **villes moyennes** perdent habitants et commerces (centres-villes dévitalisés, plan « Action cœur de ville »).

**Les transformations des aires urbaines** : **périurbanisation** et étalement urbain (lotissements, zones commerciales, mobilités pendulaires en voiture) ; **gentrification** des centres ; **rénovation** des quartiers de grands ensembles ; nouveaux transports (tramway, Grand Paris Express) ; recherche d'une ville plus durable (limiter l'artificialisation des sols).`,
      definitions: `Aire d'attraction d'une ville : ensemble formé par un pôle urbain et la couronne de communes dont au moins 15 % des actifs travaillent dans ce pôle (définition INSEE, 2020).
Métropole : grande ville qui concentre population, activités et fonctions de commandement ; c'est aussi un statut d'intercommunalité.
Métropolisation : concentration des populations, des activités et des pouvoirs dans les plus grandes villes.
Périurbanisation : extension des villes vers les espaces ruraux environnants.
Mobilités pendulaires : déplacements quotidiens entre le domicile et le lieu de travail.
Gentrification : installation de catégories sociales aisées dans des quartiers populaires, qui se transforment.
Artificialisation des sols : transformation d'espaces naturels ou agricoles en espaces bâtis ou revêtus (routes, parkings).`,
      notions: [
        ['Comprendre la notion d’aire d’attraction d’une ville.',
          { q: 'De quoi se compose une aire d’attraction d’une ville, selon l’INSEE ?',
            r: 'D’un pôle (la ville-centre et sa banlieue, où se concentrent la population et les emplois) et d’une couronne de communes dont une part importante des actifs travaillent dans le pôle.' },
          { q: 'Expliquez pourquoi on définit aujourd’hui la ville par son aire d’attraction plutôt que par ses limites communales.',
            r: 'Les limites communales ne correspondent plus à la réalité des modes de vie : beaucoup d’habitants vivent dans une commune de la couronne périurbaine mais travaillent, font leurs achats, étudient ou se soignent dans la ville-centre. L’INSEE définit donc l’aire d’attraction d’une ville à partir des déplacements domicile-travail : un pôle concentrant emplois et population, et une couronne de communes dont au moins 15 % des actifs travaillent dans le pôle. Selon ce zonage, plus de 9 Français sur 10 vivent dans l’aire d’attraction d’une ville. Cela montre que l’influence urbaine s’étend très largement sur les espaces ruraux, et que la ville se pense désormais à l’échelle d’un territoire de vie et de mobilités.' }],
        ['Analyser la hiérarchie urbaine française.',
          { e: 'Document : graphique de la population des sept premières aires d’attraction des villes en France.', fig: 'g31-graph-aires.svg',
            q: 'D’après le graphique, combien d’habitants compte l’aire de Paris ? Et celle de Lyon ?',
            r: 'Environ 13,1 millions d’habitants pour l’aire de Paris et 2,3 millions pour celle de Lyon.' },
          { e: 'Document : graphique de la population des sept premières aires d’attraction des villes en France.', fig: 'g31-graph-aires.svg',
            q: 'Analysez le graphique pour caractériser la hiérarchie urbaine française et expliquez-la.',
            r: 'L’aire de Paris (13,1 millions d’habitants) est plus de cinq fois plus peuplée que la deuxième, Lyon (2,3 millions), puis viennent Marseille-Aix (1,9 million), Lille, Toulouse, Bordeaux et Nantes, entre 1 et 1,5 million. La hiérarchie urbaine française est donc très déséquilibrée, dominée par Paris, qui rassemble près d’un Français sur cinq : on parle de macrocéphalie parisienne. Elle s’explique par l’histoire : la centralisation du pouvoir politique depuis la monarchie, puis la concentration des administrations, des sièges d’entreprises, des universités et le réseau de transport en étoile autour de la capitale. Aujourd’hui, les métropoles régionales croissent plus vite, mais l’écart avec Paris reste considérable.' }],
        ['Comprendre la place de Paris, ville mondiale.',
          { q: 'Pourquoi peut-on dire que Paris est une ville mondiale ?',
            r: 'Parce qu’elle concentre des fonctions de commandement de rang mondial : sièges de grandes firmes, quartier d’affaires de La Défense, organisations internationales (UNESCO, OCDE), universités, rayonnement culturel et touristique, aéroport-hub de Roissy-Charles-de-Gaulle.' },
          { e: 'Document : vue vers l’ouest depuis l’Arc de Triomphe, à Paris, avec le quartier d’affaires de La Défense à l’horizon, photographie de 2019.', fig: 'g31-la-defense.jpg', src: 'Photo Xin Sy, CC BY 2.0, Wikimedia Commons',
            q: 'Décrivez les deux paysages urbains visibles sur la photographie et montrez ce qu’ils révèlent du rôle de Paris dans la mondialisation.',
            r: 'Au premier plan s’étend le Paris haussmannien : de grandes avenues rectilignes qui rayonnent depuis l’Arc de Triomphe et des immeubles de pierre de hauteur homogène, construits au XIXe siècle. À l’horizon, dans l’axe de l’avenue, se dressent les tours de La Défense, premier quartier d’affaires d’Europe continentale, aménagé à partir de la fin des années 1950 à l’ouest de Paris. On y trouve les sièges de nombreuses grandes entreprises françaises et étrangères, des banques, des bureaux, reliés à Paris par le RER, le métro et l’autoroute. Ce contraste montre que Paris associe un patrimoine historique qui attire des millions de touristes et un CBD moderne qui concentre des fonctions de commandement : c’est ce qui en fait une ville mondiale.' }],
        ['Comprendre la métropolisation et le dynamisme des métropoles régionales.',
          { q: 'Citez trois métropoles régionales françaises.',
            r: 'Par exemple Lyon, Marseille, Toulouse, Bordeaux, Lille, Nantes, Strasbourg, Montpellier, Rennes, Nice.' },
          { e: 'Document : carte des grandes aires urbaines et des espaces de faible densité en France métropolitaine.', fig: 'g31-carte-france-metropoles.svg',
            q: 'À l’aide de la carte et de vos connaissances, expliquez pourquoi les métropoles de l’Ouest et du Sud sont aujourd’hui les plus dynamiques.',
            r: 'La carte montre les principales aires urbaines : Paris domine, et les grandes métropoles régionales sont réparties à la périphérie du territoire (Lille, Strasbourg, Lyon, Marseille, Nice, Montpellier, Toulouse, Bordeaux, Nantes, Rennes). Depuis plusieurs décennies, les métropoles de l’Ouest et du Sud (Toulouse, Bordeaux, Nantes, Rennes, Montpellier) gagnent le plus d’habitants. Elles attirent grâce à leur cadre de vie, leur climat, leurs universités et leurs activités de haute technologie et de services (aéronautique et spatial à Toulouse, numérique à Rennes et Nantes), ainsi qu’à leur desserte par les lignes à grande vitesse. À l’inverse, les villes de l’ancienne France industrielle du Nord et de l’Est ont connu une croissance plus faible. La métropolisation renforce ainsi ces grandes villes, parfois au détriment des villes moyennes voisines.' }],
        ['Analyser la périurbanisation.',
          { e: 'Document : un lotissement à Saint-Maurice-de-Beynost (Ain), dans la couronne périurbaine de Lyon, vu par drone en 2020.', fig: 'g31-lotissement.jpg', src: 'Photo Benoît Prieur, CC0, Wikimedia Commons',
            q: 'Décrivez le type d’habitat visible sur la photographie. Comment appelle-t-on ce type d’espace ?',
            r: 'On voit des maisons individuelles avec jardin, de forme assez semblable, desservies par des rues en courbe, au pied d’une colline boisée. C’est un lotissement pavillonnaire dans un espace périurbain.' },
          { e: 'Document : un lotissement à Saint-Maurice-de-Beynost (Ain), dans la couronne périurbaine de Lyon, vu par drone en 2020.', fig: 'g31-lotissement.jpg', src: 'Photo Benoît Prieur, CC0, Wikimedia Commons',
            q: 'Expliquez les causes de la périurbanisation et les problèmes qu’elle pose, à partir de la photographie.',
            r: 'Le lotissement est composé de maisons individuelles avec jardin, construites sur d’anciens terrains agricoles ou naturels, au contact de la forêt. Ces espaces périurbains se sont développés depuis les années 1970 autour des grandes villes comme Lyon, car de nombreux ménages souhaitent devenir propriétaires d’une maison, que les terrains y sont moins chers qu’en ville, et que la voiture et les routes rapides permettent de travailler dans la ville-centre. Mais cette périurbanisation pose des problèmes : elle consomme des terres agricoles et des espaces naturels (artificialisation des sols), rend les habitants dépendants de la voiture pour les trajets domicile-travail (mobilités pendulaires, embouteillages, pollution, coût du carburant), et coûte cher en réseaux (routes, eau, écoles). La loi vise désormais le « zéro artificialisation nette » en 2050.' }],
        ['Comprendre les inégalités et les transformations dans les aires urbaines.',
          { q: 'Qu’est-ce que la gentrification ?',
            r: 'C’est l’installation de catégories sociales aisées dans des quartiers populaires, souvent anciens, qui se transforment (rénovation, hausse des loyers, nouveaux commerces), ce qui pousse les habitants modestes à partir.' },
          { q: 'Montrez que les aires urbaines françaises sont marquées par de fortes inégalités et présentez les politiques qui cherchent à les réduire.',
            r: 'Les aires urbaines juxtaposent des quartiers très différents : centres anciens rénovés et souvent gentrifiés (hausse des prix du logement qui chasse les ménages modestes), beaux quartiers, quartiers de grands ensembles construits dans les années 1950-1970, où se concentrent chômage et pauvreté, et espaces périurbains où certains ménages modestes, éloignés des services, dépendent de la voiture. Pour réduire ces inégalités, l’État et les collectivités mènent la politique de la ville : rénovation urbaine (démolition et reconstruction de logements, nouveaux équipements, comme l’ANRU depuis 2003), obligation pour les communes d’avoir au moins 20 à 25 % de logements sociaux (loi SRU de 2000), désenclavement par les transports (tramways, Grand Paris Express).' }],
        ['Connaître les mobilités et les transports dans les aires urbaines.',
          { q: 'Qu’appelle-t-on les mobilités pendulaires ?',
            r: 'Ce sont les déplacements quotidiens entre le domicile et le lieu de travail ou d’études.' },
          { q: 'Montrez que les mobilités sont au cœur du fonctionnement des aires urbaines et présentez les réponses apportées par les pouvoirs publics.',
            r: 'Dans les aires urbaines, les emplois se concentrent dans les pôles alors que de nombreux habitants vivent en périphérie : chaque jour, des millions de personnes font des allers-retours domicile-travail, majoritairement en voiture, ce qui provoque embouteillages, pollution, émissions de gaz à effet de serre et longs temps de trajet. Les pouvoirs publics développent les transports en commun : tramways dans la plupart des grandes villes, métros (Lyon, Toulouse, Rennes, Lille, Marseille), RER métropolitains en projet dans plusieurs aires urbaines, et le Grand Paris Express, nouveau réseau de métro automatique autour de Paris. Ils encouragent aussi le vélo (pistes cyclables), le covoiturage, le télétravail, et créent des zones à faibles émissions qui limitent la circulation des véhicules les plus polluants.' }],
        ['Comprendre la situation des villes moyennes.',
          { q: 'Qu’est-ce qu’une ville moyenne ? Donnez un exemple.',
            r: 'C’est une ville de taille intermédiaire, d’environ 20 000 à 100 000 habitants, qui offre des services à un bassin de vie : par exemple Albi, Vierzon, Nevers, Périgueux, Châteauroux.' },
          { q: 'Expliquez pourquoi certaines villes moyennes rencontrent des difficultés et quelles politiques visent à les revitaliser.',
            r: 'Beaucoup de villes moyennes, notamment dans le Centre, le Nord-Est et la « diagonale » des faibles densités, perdent des habitants et des emplois : fermeture d’usines (désindustrialisation), départ de services publics (tribunaux, maternités, casernes), attraction des grandes métropoles pour les jeunes diplômés. Leurs centres-villes se vident : commerces fermés, concurrencés par les zones commerciales de périphérie et le commerce en ligne, logements vacants. Depuis 2018, le programme « Action cœur de ville » aide plus de 200 villes moyennes à rénover leurs logements, leurs commerces et leurs espaces publics. Certaines profitent aussi de l’arrivée de nouveaux habitants qui recherchent une meilleure qualité de vie et peuvent télétravailler.' }],
      ],
    },
    {
      nom: 'Les espaces productifs et leurs évolutions',
      synthese: `**Les espaces productifs français**

**Une économie largement tertiaire** : environ **79 %** des emplois sont dans les services, 12 % dans l'industrie, 7 % dans la construction et environ 2 % dans l'agriculture.

**Les espaces productifs agricoles** : la France est le **premier producteur agricole de l'Union européenne** (en valeur). Agriculture productive et intensive (céréales du Bassin parisien), élevage (Bretagne, Normandie, montagnes), vignobles (Bordelais, Champagne, Bourgogne). L'**agroalimentaire** transforme ces productions. Les agriculteurs sont de moins en moins nombreux ; les exploitations s'agrandissent ; développement de l'agriculture biologique et des circuits courts.

**Les espaces productifs industriels** : désindustrialisation dans le Nord et l'Est (mines, sidérurgie, textile) ; nouveaux espaces industriels de haute technologie (aéronautique et spatial à **Toulouse** et Bordeaux) ; **zones industrialo-portuaires** (Dunkerque, Le Havre, Fos-sur-Mer) ; politiques de réindustrialisation.

**Les espaces productifs de services** : les **métropoles** concentrent les services aux entreprises, la finance, la recherche ; les **technopôles** (Sophia Antipolis, Paris-Saclay) ; les espaces **touristiques** (Paris, littoraux, montagnes).

**Des espaces de plus en plus ouverts sur le monde** : firmes transnationales, exportations, investissements étrangers, mais aussi **délocalisations**.`,
      definitions: `Espace productif : espace aménagé et exploité pour produire des richesses (biens ou services).
Secteur primaire / secondaire / tertiaire : agriculture et pêche / industrie et construction / services.
Agriculture productiviste : agriculture qui cherche à produire le plus possible grâce à la mécanisation, aux engrais et aux produits phytosanitaires.
Agroalimentaire (industrie) : industrie qui transforme les produits agricoles en aliments.
Désindustrialisation : recul des activités et des emplois industriels.
Zone industrialo-portuaire (ZIP) : zone qui associe un port et des industries qui importent ou exportent par la mer.
Technopôle : espace qui regroupe des entreprises de haute technologie, des centres de recherche et des universités.
Délocalisation : transfert d'activités vers un autre pays où les coûts sont plus faibles.`,
      notions: [
        ['Identifier la répartition des emplois par secteur.',
          { e: 'Document : graphique de la répartition des emplois par secteur d’activité en France.', fig: 'g31-graph-emplois.svg',
            q: 'D’après le graphique, quel secteur emploie le plus de personnes en France ? Quelle part des emplois représente-t-il ?',
            r: 'Le secteur tertiaire (les services), avec environ 79 % des emplois.' },
          { e: 'Document : graphique de la répartition des emplois par secteur d’activité en France.', fig: 'g31-graph-emplois.svg',
            q: 'Analysez le graphique et expliquez comment la répartition des emplois a évolué depuis le milieu du XXe siècle.',
            r: 'Aujourd’hui, environ 79 % des emplois sont dans le secteur tertiaire (commerce, santé, éducation, administration, banques, transports, tourisme), 12 % dans l’industrie, 7 % dans la construction et seulement 2 % environ dans l’agriculture. Au milieu du XXe siècle, la situation était très différente : l’agriculture occupait encore plus d’un quart des actifs et l’industrie employait une part beaucoup plus importante qu’aujourd’hui. La modernisation et la mécanisation de l’agriculture ont fait chuter le nombre d’agriculteurs ; la désindustrialisation, liée aux gains de productivité, à la concurrence internationale et aux délocalisations, a réduit les emplois industriels ; à l’inverse, les services se sont multipliés avec l’élévation du niveau de vie, l’urbanisation et le développement de l’État-providence. On parle de tertiarisation de l’économie.' }],
        ['Connaître les espaces productifs agricoles.',
          { q: 'Quelle est la place de la France dans l’agriculture européenne ?',
            r: 'La France est le premier producteur agricole de l’Union européenne (en valeur).' },
          { q: 'Montrez que les espaces agricoles français sont variés et qu’ils se transforment.',
            r: 'Les espaces agricoles français sont très divers : grandes exploitations céréalières très mécanisées du Bassin parisien (blé, colza), élevage intensif de porcs et de volailles et production laitière en Bretagne, élevage extensif dans les montagnes (Massif central, Alpes), vignobles réputés (Bordelais, Champagne, Bourgogne), fruits et légumes dans la vallée du Rhône et le Sud-Ouest. Ils sont souvent liés à l’industrie agroalimentaire et tournés vers l’exportation (vins et spiritueux, céréales). Ils se transforment : le nombre d’agriculteurs diminue fortement et les exploitations s’agrandissent ; l’agriculture productiviste est critiquée pour ses effets sur l’eau, les sols et la biodiversité ; l’agriculture biologique, les labels de qualité (AOP) et les circuits courts se développent. Les agriculteurs doivent aussi s’adapter au changement climatique (sécheresses).' }],
        ['Comprendre la désindustrialisation et ses effets.',
          { q: 'Quelles régions françaises ont été particulièrement touchées par la désindustrialisation ?',
            r: 'Les anciennes régions industrielles du Nord (mines de charbon, textile) et de l’Est (Lorraine : mines de fer, sidérurgie).' },
          { q: 'Expliquez les causes et les conséquences de la désindustrialisation dans les anciennes régions industrielles françaises.',
            r: 'Le Nord-Pas-de-Calais et la Lorraine étaient au XIXe et au XXe siècles de grandes régions industrielles, fondées sur le charbon, le minerai de fer, la sidérurgie et le textile. À partir des années 1960-1970, l’épuisement et la concurrence des matières premières importées, la concurrence des pays à bas salaires, la mondialisation et les gains de productivité ont provoqué la fermeture des mines (la dernière mine de charbon française, en Lorraine, en 2004) et de nombreuses usines. Conséquences : chômage élevé, départ d’habitants, friches industrielles, paysages marqués par les terrils et les cités ouvrières, difficultés sociales. Ces régions cherchent à se reconvertir : logistique, automobile, services, tourisme de mémoire (le bassin minier du Nord-Pas-de-Calais est inscrit au patrimoine mondial depuis 2012), installation d’usines de batteries électriques autour de Dunkerque.' }],
        ['Analyser un espace productif industriel de haute technologie.',
          { e: 'Document : le site d’assemblage d’Airbus à côté des pistes de l’aéroport de Toulouse-Blagnac, vue aérienne de 2006.', fig: 'g31-airbus.jpg', src: 'Photo Hynek Moravec, CC BY 3.0, Wikimedia Commons',
            q: 'Décrivez les éléments visibles sur la photographie. Quelle activité est représentée ?',
            r: 'On voit des pistes d’aéroport, de grands bâtiments industriels (hangars) et de nombreux avions stationnés sur des parkings. Il s’agit de l’industrie aéronautique : l’assemblage d’avions Airbus.' },
          { e: 'Document : le site d’assemblage d’Airbus à côté des pistes de l’aéroport de Toulouse-Blagnac, vue aérienne de 2006.', fig: 'g31-airbus.jpg', src: 'Photo Hynek Moravec, CC BY 3.0, Wikimedia Commons',
            q: 'Montrez que l’agglomération toulousaine est un espace productif de haute technologie ouvert sur le monde.',
            r: 'La photographie montre les immenses halls d’assemblage d’Airbus, directement reliés aux pistes de l’aéroport de Toulouse-Blagnac, où les avions terminés sont testés puis livrés à des compagnies aériennes du monde entier. Airbus, groupe européen, y a son siège et ses principales chaînes d’assemblage. Autour de lui, des centaines de sous-traitants, des centres de recherche et des écoles d’ingénieurs forment un pôle aéronautique et spatial de rang mondial (Aerospace Valley, avec Bordeaux), qui emploie des dizaines de milliers de personnes. Les pièces arrivent de toute l’Europe (Allemagne, Espagne, Royaume-Uni) et les avions sont vendus dans le monde entier : l’aéronautique est l’un des premiers secteurs exportateurs de la France. Cela explique le dynamisme démographique de l’aire toulousaine, mais aussi sa dépendance à un secteur sensible aux crises (pandémie de 2020).' }],
        ['Connaître les zones industrialo-portuaires.',
          { q: 'Qu’est-ce qu’une zone industrialo-portuaire (ZIP) ? Donnez un exemple en France.',
            r: 'C’est un espace qui associe un port et des industries qui importent leurs matières premières ou exportent leurs produits par la mer (sidérurgie, raffineries, chimie). Exemples : Dunkerque, Le Havre, Fos-sur-Mer (près de Marseille).' },
          { q: 'Expliquez pourquoi des industries se sont installées sur les littoraux et comment ces espaces évoluent aujourd’hui.',
            r: 'À partir des années 1960, l’État a aménagé de grandes zones industrialo-portuaires à Dunkerque, au Havre et à Fos-sur-Mer : les industries lourdes (sidérurgie, raffinage du pétrole, chimie) y reçoivent directement par la mer les matières premières importées (minerai de fer, charbon, pétrole) et exportent leurs produits. Ce sont des interfaces entre la France et le monde. Aujourd’hui, ces espaces sont concernés par la transition énergétique : ils doivent réduire leurs émissions de gaz à effet de serre (projets de production d’acier « décarboné » à Dunkerque et Fos), accueillent de nouvelles industries (usines de batteries électriques à Dunkerque), les éoliennes en mer et développent leurs terminaux à conteneurs. Ils cherchent aussi à mieux se relier à leur arrière-pays par le rail et les canaux.' }],
        ['Comprendre le rôle des technopôles et de l’innovation.',
          { q: 'Qu’est-ce qu’un technopôle ? Citez un exemple en France.',
            r: 'C’est un espace qui regroupe des entreprises de haute technologie, des centres de recherche et des universités pour favoriser l’innovation. Exemples : Sophia Antipolis (près de Nice), Paris-Saclay, Grenoble.' },
          { q: 'Montrez que les espaces de l’innovation se concentrent dans les métropoles et expliquez pourquoi.',
            r: 'Les technopôles et les entreprises innovantes se concentrent dans les grandes métropoles et autour d’elles : Paris-Saclay au sud de Paris, Sophia Antipolis près de Nice (créée en 1969), Grenoble (microélectronique, recherche), Toulouse (aéronautique et spatial), Lyon (santé, chimie), Rennes (numérique). Ces espaces bénéficient de la proximité des universités et des grandes écoles, des laboratoires publics et privés, d’une main-d’œuvre très qualifiée, de financements (capital-risque, aides publiques), d’un cadre de vie attractif et de bons transports (TGV, aéroports). La proximité favorise les échanges d’idées et les collaborations : c’est pourquoi l’État a créé les pôles de compétitivité (2005). Cette concentration renforce la métropolisation et les écarts avec les autres territoires.' }],
        ['Connaître les espaces productifs touristiques.',
          { q: 'Pourquoi le tourisme est-il une activité importante en France ?',
            r: 'Parce que la France est le premier pays de destination touristique du monde (environ 100 millions de touristes internationaux par an) : le tourisme crée de nombreux emplois et rapporte des devises.' },
          { q: 'Montrez que le tourisme est une activité productive qui transforme des espaces variés du territoire français.',
            r: 'Le tourisme est un secteur économique majeur, qui emploie plus d’un million de personnes. Il valorise des espaces très variés : Paris et les villes d’art (monuments, musées), les littoraux (Côte d’Azur, côte atlantique, stations aménagées du Languedoc dans les années 1960), les montagnes (stations de ski des Alpes, randonnée), les espaces ruraux (patrimoine, gîtes, gastronomie, vignobles), les parcs à thème (Disneyland Paris, Futuroscope) et les territoires ultramarins. Il crée des emplois, des équipements (hôtels, routes, aéroports) et fait vivre des territoires qui ont parfois peu d’autres activités. Mais il est saisonnier, peut provoquer une saturation de certains lieux (Mont-Saint-Michel, calanques de Marseille), la hausse des prix des logements et des pressions sur l’environnement.' }],
        ['Comprendre l’ouverture des espaces productifs à la mondialisation.',
          { q: 'Qu’est-ce qu’une délocalisation ?',
            r: 'C’est le transfert d’une activité de production (usine, centre d’appels) vers un autre pays où les coûts, notamment les salaires, sont plus faibles.' },
          { q: 'Montrez que les espaces productifs français sont à la fois intégrés et concurrencés par la mondialisation.',
            r: 'Les espaces productifs français sont largement ouverts sur le monde : de grandes firmes transnationales françaises (luxe, aéronautique, énergie, agroalimentaire, cosmétiques) exportent et produisent dans le monde entier ; la France attire aussi des investissements étrangers (usines, centres de recherche) ; les produits agricoles et industriels s’exportent par les ports et les aéroports. Mais cette ouverture expose aussi les territoires à la concurrence : des usines ont fermé ou ont été délocalisées vers des pays à bas salaires (textile, électronique, automobile), ce qui a frappé certaines régions industrielles et des villes moyennes. Depuis la pandémie de Covid-19 et la crise énergétique, l’État encourage la relocalisation et la réindustrialisation (plan France 2030), notamment dans les secteurs stratégiques (médicaments, batteries, semi-conducteurs).' }],
      ],
    },
    {
      nom: 'Les espaces de faible densité et leurs atouts',
      synthese: `**Les espaces de faible densité**

**Où ?** La France métropolitaine compte en moyenne environ **120 habitants/km²**, mais de vastes espaces sont peu peuplés (souvent moins de 30 hab./km²) : une bande qui va des Ardennes et de la Meuse aux Landes en passant par le Massif central (la « **diagonale** des faibles densités »), les montagnes (Alpes du Sud, Pyrénées), certains espaces de l'outre-mer (Guyane). La **Lozère** est le département le moins peuplé.

**Des difficultés** : longtemps marqués par l'**exode rural** et le vieillissement, ces espaces souffrent de l'éloignement des services (écoles, médecins : « **déserts médicaux** », commerces, services publics), d'une couverture numérique et de transports parfois insuffisants, de la dépendance à la voiture.

**Des atouts et des dynamiques** : depuis les années 1990-2000, beaucoup d'espaces ruraux regagnent des habitants (**renouveau rural** : périurbains, retraités, **néo-ruraux**, télétravailleurs, notamment depuis la pandémie). Ils disposent d'atouts : **agriculture** de qualité (AOP, élevage), **tourisme** vert et patrimonial, **espaces naturels protégés** (parcs nationaux, parcs naturels régionaux), énergies renouvelables, cadre de vie.

**Des politiques publiques** : **France services** (guichets regroupant des services publics), maisons de santé, couverture numérique, aides aux petites villes (« Petites villes de demain »), Agenda rural.`,
      definitions: `Densité de population : nombre moyen d'habitants par km².
Espace de faible densité : espace où la densité de population est faible (souvent moins de 30 hab./km²).
Exode rural : départ massif des habitants des campagnes vers les villes.
Renouveau rural : regain de population de nombreux espaces ruraux depuis les années 1990.
Néo-ruraux : citadins qui viennent s'installer à la campagne.
Désert médical : territoire où l'accès aux médecins est difficile.
Parc naturel régional : territoire rural protégé, habité, organisé autour d'un projet de développement et de protection du patrimoine.
Parc national : espace naturel remarquable dont le cœur est strictement protégé.`,
      notions: [
        ['Localiser les espaces de faible densité.',
          { e: 'Document : carte des grandes aires urbaines et des espaces de faible densité en France métropolitaine.', fig: 'g31-carte-france-metropoles.svg',
            q: 'D’après la carte, où se situe la « diagonale » des faibles densités ?',
            r: 'Elle traverse la France du nord-est au sud-ouest, des Ardennes et de la Meuse jusqu’aux Landes, en passant par la Bourgogne, le Centre et le Massif central.' },
          { e: 'Document : carte des grandes aires urbaines et des espaces de faible densité en France métropolitaine.', fig: 'g31-carte-france-metropoles.svg',
            q: 'À l’aide de la carte, montrez que la population française est inégalement répartie et expliquez l’existence de la « diagonale » des faibles densités.',
            r: 'La carte montre que les grandes aires urbaines (Paris, Lyon, Marseille, Lille, Toulouse, Bordeaux…) se situent sur le pourtour du territoire et dans les grandes vallées, tandis qu’une large bande allant des Ardennes aux Landes, en passant par le Massif central, ne compte aucune grande ville : c’est la « diagonale » des faibles densités, souvent moins de 30 habitants par km², contre environ 120 en moyenne en France métropolitaine. Ces espaces, surtout ruraux et parfois montagneux, ont été vidés par l’exode rural aux XIXe et XXe siècles : leurs habitants sont partis vers les villes industrielles et les métropoles. Ils restent à l’écart des grands axes et ont une population vieillissante. Il faut noter que le tracé est schématique et que cet espace n’est pas homogène : il compte des villes et des zones dynamiques.' }],
        ['Analyser un paysage de faible densité.',
          { e: 'Document : paysage du plateau de l’Aubrac près de Nasbinals (Lozère), photographie de 2023.', fig: 'g31-aubrac.jpg', src: 'Photo Rémih, CC BY-SA 4.0, Wikimedia Commons',
            q: 'Décrivez le paysage de la photographie. Quels indices montrent que c’est un espace peu peuplé ?',
            r: 'On voit de vastes prairies vertes, des collines et quelques arbres, avec seulement deux ou trois bâtiments isolés au loin : il y a très peu de constructions et aucune route visible, ce qui montre un espace peu peuplé, consacré à l’élevage.' },
          { e: 'Document : paysage du plateau de l’Aubrac près de Nasbinals (Lozère), photographie de 2023.', fig: 'g31-aubrac.jpg', src: 'Photo Rémih, CC BY-SA 4.0, Wikimedia Commons',
            q: 'Montrez, à partir de la photographie et de vos connaissances, que ce territoire de faible densité possède des atouts.',
            r: 'La photographie montre un plateau d’altitude couvert de prairies, avec un habitat très dispersé : la Lozère est le département le moins peuplé de France, avec une densité d’environ 15 habitants par km². L’Aubrac a été marqué par l’exode rural et l’éloignement des services. Mais ce territoire valorise ses atouts : l’élevage extensif de vaches de race Aubrac et des produits de qualité (fromage de Laguiole sous AOP, aligot) ; des paysages préservés et une biodiversité riche, protégés par le parc naturel régional de l’Aubrac (créé en 2018) ; le tourisme vert, avec la randonnée et le chemin de Saint-Jacques-de-Compostelle qui traverse Nasbinals. Ces activités créent des emplois et attirent de nouveaux habitants recherchant le calme et la nature.' }],
        ['Comprendre les difficultés des espaces de faible densité.',
          { q: 'Qu’est-ce qu’un désert médical ?',
            r: 'C’est un territoire où il est difficile d’accéder à un médecin, faute de médecins en nombre suffisant à proximité.' },
          { q: 'Expliquez les difficultés rencontrées par les habitants des espaces de faible densité.',
            r: 'Dans les espaces de faible densité, les services sont rares et éloignés : écoles et classes qui ferment, bureaux de poste, gares et maternités supprimés, commerces qui disparaissent, médecins difficiles à trouver (déserts médicaux). Les habitants doivent parcourir de longues distances, presque toujours en voiture, ce qui pèse sur les ménages modestes et isole les personnes âgées qui ne conduisent plus. La couverture en internet à haut débit et en téléphonie mobile y a longtemps été insuffisante (zones blanches). La population est souvent vieillissante et les emplois peu nombreux. Ces difficultés nourrissent un sentiment d’abandon chez une partie des habitants, exprimé par exemple lors du mouvement des « gilets jaunes » en 2018.' }],
        ['Comprendre le renouveau des espaces ruraux.',
          { q: 'Qu’est-ce que le renouveau rural ?',
            r: 'C’est le fait que de nombreux espaces ruraux regagnent des habitants depuis les années 1990, après plus d’un siècle d’exode rural.' },
          { q: 'Montrez que les espaces ruraux de faible densité ne sont pas tous en déclin et expliquez qui sont leurs nouveaux habitants.',
            r: 'Après un long exode rural, beaucoup d’espaces ruraux voient leur population augmenter à nouveau depuis les années 1990-2000. Ce renouveau concerne surtout les campagnes proches des villes, les littoraux, les régions ensoleillées et touristiques, mais aussi certains espaces plus isolés. Les nouveaux habitants sont des périurbains qui travaillent en ville, des retraités qui reviennent dans leur région ou recherchent le calme, des néo-ruraux, citadins qui créent une activité (artisanat, agriculture biologique, tourisme), et, depuis la pandémie de 2020, des actifs qui peuvent télétravailler. Ces arrivées font revivre des villages, mais elles peuvent aussi créer des tensions (prix des logements, usages différents de l’espace) et ne concernent pas toutes les campagnes : les plus isolées continuent souvent de perdre des habitants.' }],
        ['Connaître le rôle des espaces protégés.',
          { q: 'Quelle différence y a-t-il entre un parc national et un parc naturel régional ?',
            r: 'Un parc national protège strictement, dans son cœur, un espace naturel remarquable (exemple : parc national des Cévennes, de la Vanoise). Un parc naturel régional est un territoire rural habité, qui associe protection du patrimoine et développement économique (exemple : parc naturel régional du Vercors, de l’Aubrac).' },
          { q: 'Montrez que la protection des espaces naturels peut être un atout pour le développement des espaces de faible densité.',
            r: 'La France compte onze parcs nationaux et une soixantaine de parcs naturels régionaux, souvent situés dans des espaces de faible densité (montagnes, Massif central, littoraux préservés). Ces protections préservent la biodiversité, les paysages et le patrimoine, mais elles sont aussi un outil de développement : elles attirent des touristes (randonnée, sports de nature, découverte du patrimoine), valorisent les productions locales (marques et labels, AOP), aident les communes à monter des projets et favorisent l’installation de nouveaux habitants attirés par le cadre de vie. Il peut toutefois y avoir des tensions entre protection et activités (agriculture, chasse, constructions, fréquentation touristique trop importante).' }],
        ['Comprendre les politiques d’aménagement en faveur des espaces de faible densité.',
          { q: 'Qu’est-ce qu’un espace France services ?',
            r: 'C’est un guichet unique, souvent dans une petite ville ou un bourg, où les habitants peuvent être aidés pour leurs démarches administratives (impôts, retraite, allocations, emploi, papiers d’identité).' },
          { q: 'Présentez les politiques publiques qui cherchent à réduire les difficultés des espaces de faible densité.',
            r: 'L’État, les régions et les départements mènent plusieurs politiques : création d’espaces France services, qui regroupent des services publics dans un même lieu près des habitants ; maisons de santé pluridisciplinaires et aides à l’installation des médecins pour lutter contre les déserts médicaux ; plan France Très Haut Débit pour apporter la fibre et la téléphonie mobile ; programme « Petites villes de demain » pour revitaliser les bourgs ; transports à la demande. L’Union européenne finance aussi le développement rural (politique agricole commune, fonds LEADER). Ces politiques visent l’égalité d’accès aux services, quel que soit le lieu de résidence, mais restent coûteuses et ne suffisent pas toujours à enrayer le départ des services.' }],
        ['Identifier les ressources des espaces de faible densité.',
          { q: 'Citez deux activités économiques présentes dans les espaces de faible densité.',
            r: 'L’agriculture et l’élevage (souvent de qualité, avec des labels), l’exploitation forestière, le tourisme vert et patrimonial, l’artisanat, la production d’énergies renouvelables (éoliennes, panneaux solaires, barrages).' },
          { q: 'Montrez que les espaces de faible densité disposent de ressources variées qui peuvent être valorisées.',
            r: 'Les espaces de faible densité ont des ressources propres : une agriculture et un élevage souvent tournés vers la qualité (fromages sous AOP du Massif central, vins, produits fermiers vendus en circuits courts), la forêt et le bois (Landes, Vosges, Morvan), des paysages et un patrimoine qui attirent le tourisme vert (randonnée, gîtes, patrimoine religieux, chemins de Compostelle), des sites pour les énergies renouvelables (éoliennes, solaire, hydroélectricité, méthanisation), et un cadre de vie recherché. Avec le télétravail et le numérique, certaines activités peuvent aussi s’y installer. Mais la valorisation de ces ressources dépend de la capacité des acteurs locaux à monter des projets et de l’accès aux services et aux réseaux.' }],
      ],
    },
  ],
};

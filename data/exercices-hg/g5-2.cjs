// Géographie 5e · Thème 2 · Des ressources limitées, à gérer et à renouveler
const NIL = [[33.0, -0.5], [32.9, 1.5], [31.6, 4.85], [31.4, 7.0], [31.65, 9.5], [32.4, 12.5], [32.53, 15.6], [33.98, 17.7], [33.3, 19.5], [31.8, 18.8], [30.5, 19.2], [31.3, 21.8],
  [32.9, 24.1], [32.64, 25.7], [31.2, 27.2], [31.24, 30.04], [31.0, 31.4]];
const NIL_BLEU = [[37.3, 12.0], [37.5, 10.8], [36.5, 10.6], [35.09, 11.21], [34.4, 12.0], [33.6, 13.6], [32.53, 15.6]];

module.exports = {
  discipline: 'geographie', classe: '5e',
  thematique: 'Des ressources limitées, à gérer et à renouveler',
  figures(L) {
    L.graphique({ nom: 'g52-graph-energie-monde.svg', titre: 'Les sources d’énergie consommées dans le monde (2023)', type: 'barres',
      xs: ['Pétrole', 'Charbon', 'Gaz naturel', 'Hydraulique', 'Éolien, solaire…', 'Nucléaire'], series: [{ valeurs: [32, 26, 23, 6, 8, 4], couleur: '#b45309' }],
      ymax: 40, ypas: 10, yLabel: '% de l’énergie primaire', fmt: (v) => `${v} %`, source: 'Source : Energy Institute, Statistical Review of World Energy 2024 (valeurs arrondies)' });
    L.graphique({ nom: 'g52-graph-electricite-france.svg', titre: 'La production d’électricité en France (2024)', type: 'barres',
      xs: ['Nucléaire', 'Hydraulique', 'Éolien', 'Solaire', 'Gaz, charbon, fioul', 'Bioénergies'], series: [{ valeurs: [67, 14, 9, 5, 3, 2], couleur: '#0891b2' }],
      ymax: 80, ypas: 20, yLabel: '% de la production', fmt: (v) => `${v} %`, source: 'Source : RTE, bilan électrique 2024 (ordres de grandeur)' });
    L.graphique({ nom: 'g52-graph-usages-eau.svg', titre: 'Les usages de l’eau douce prélevée dans le monde', type: 'barres',
      xs: ['Agriculture (irrigation)', 'Industrie et énergie', 'Usages domestiques'], series: [{ valeurs: [70, 19, 11], couleur: '#2563eb' }],
      ymax: 80, ypas: 20, yLabel: '% des prélèvements', fmt: (v) => `${v} %`, source: 'Source : FAO, AQUASTAT (ordres de grandeur)' });
    L.carte({ nom: 'g52-carte-nil.svg', titre: 'Le Nil : un fleuve partagé (tracé simplifié)', etendue: [[22, -4], [44, 33]], largeur: 440,
      pays: { Egypt: '#fde68a', Sudan: '#fed7aa', 'S. Sudan': '#fecaca', Ethiopia: '#bbf7d0', Uganda: '#e9d5ff' },
      regions: { type: 'FeatureCollection', features: [
        { type: 'Feature', geometry: { type: 'LineString', coordinates: NIL }, couleur: 'none', trait: '#1d4ed8', epaisseur: 2.5 },
        { type: 'Feature', geometry: { type: 'LineString', coordinates: NIL_BLEU }, couleur: 'none', trait: '#1d4ed8', epaisseur: 2.5 }] },
      points: [{ lon: 31.24, lat: 30.04, label: 'Le Caire', pos: 'g' }, { lon: 32.9, lat: 23.97, label: 'Barrage d’Assouan', pos: 'd' }, { lon: 32.53, lat: 15.6, label: 'Khartoum', pos: 'g' },
        { lon: 35.09, lat: 11.21, label: 'Grand barrage de la Renaissance', pos: 'b', couleur: '#16a34a' }],
      textes: [{ lon: 30, lat: 26.5, texte: 'ÉGYPTE', gras: true }, { lon: 29.5, lat: 16.5, texte: 'SOUDAN', gras: true }, { lon: 39.5, lat: 8, texte: 'ÉTHIOPIE', gras: true },
        { lon: 30, lat: 7.3, texte: 'SOUDAN DU SUD', gras: true }, { lon: 36.2, lat: 14.6, texte: 'Nil Bleu', italique: true, couleur: '#1d4ed8' }, { lon: 29.4, lat: 11.3, texte: 'Nil Blanc', italique: true, couleur: '#1d4ed8' },
        { lon: 39, lat: 20, texte: 'Mer Rouge', italique: true }, { lon: 34.2, lat: 2.2, texte: 'OUGANDA', gras: true }],
      source: 'Fond de carte : Natural Earth' });
  },
  sousThemes: [
    {
      nom: 'L’énergie, l’eau : des ressources à ménager et à mieux utiliser',
      synthese: `**L'énergie et l'eau, des ressources sous tension**

**L'énergie** :
- environ **80 %** de l'énergie consommée dans le monde provient des **énergies fossiles** (pétrole, charbon, gaz), **non renouvelables** et émettrices de **gaz à effet de serre** ;
- la consommation augmente avec la croissance démographique et le développement des pays émergents (la Chine est le premier consommateur mondial) ;
- l'accès est inégal : des centaines de millions de personnes, surtout en Afrique subsaharienne, n'ont pas l'électricité ;
- la **transition énergétique** vise à développer les énergies **renouvelables** (solaire, éolien, hydraulique, biomasse, géothermie) et la **sobriété** ;
- en France, l'électricité est produite surtout par le **nucléaire** (environ 2/3), faiblement émetteur de CO₂ mais qui pose la question des déchets et des risques.

**L'eau** :
- l'eau douce est inégalement répartie ; l'**agriculture** (irrigation) utilise environ **70 %** des prélèvements ;
- environ **2 milliards** de personnes n'ont pas accès à un service d'eau potable géré en toute sécurité (ODD 6) ;
- la surexploitation peut provoquer des catastrophes (assèchement de la **mer d'Aral**) ;
- l'eau peut être source de tensions entre États (bassin du **Nil**, Grand barrage de la Renaissance en Éthiopie) ;
- solutions : irrigation au goutte-à-goutte, recyclage des eaux usées, dessalement, gestion partagée.`,
      definitions: `Ressource : élément de la nature que les sociétés utilisent pour satisfaire leurs besoins.
Ressource renouvelable : ressource qui se reconstitue rapidement à l'échelle humaine (soleil, vent, eau des rivières).
Énergie fossile : énergie issue de la décomposition très lente de matières organiques (pétrole, charbon, gaz) ; elle n'est pas renouvelable.
Transition énergétique : passage d'un système fondé sur les énergies fossiles à un système fondé sur des énergies renouvelables et sur la sobriété.
Stress hydrique : situation où la demande en eau dépasse les ressources disponibles.
Irrigation : apport artificiel d'eau aux cultures.
Dessalement : transformation de l'eau de mer en eau douce.
Gaz à effet de serre : gaz (dioxyde de carbone, méthane…) qui retient la chaleur dans l'atmosphère.`,
      notions: [
        ['Identifier les sources d’énergie consommées dans le monde.',
          { e: 'Document : graphique des sources d’énergie consommées dans le monde (2023).', fig: 'g52-graph-energie-monde.svg',
            q: 'D’après le graphique, quelle est la première source d’énergie consommée dans le monde ? Quelle part représentent ensemble pétrole, charbon et gaz ?',
            r: 'Le pétrole est la première source d’énergie (environ 32 %). Pétrole, charbon et gaz représentent ensemble environ 80 % de l’énergie consommée (32 + 26 + 23 = 81 %).' },
          { e: 'Document : graphique des sources d’énergie consommées dans le monde (2023).', fig: 'g52-graph-energie-monde.svg',
            q: 'À partir du graphique, montrez que le modèle énergétique mondial n’est pas durable et présentez les solutions envisagées.',
            r: 'Environ 80 % de l’énergie consommée provient des énergies fossiles (pétrole, charbon, gaz). Ces ressources ne sont pas renouvelables : leurs réserves sont limitées. Surtout, leur combustion émet des gaz à effet de serre responsables du changement climatique, et le charbon provoque une forte pollution de l’air. Les énergies renouvelables (hydraulique, éolien, solaire et autres, environ 14 %) et le nucléaire (4 %) restent minoritaires. Pour un modèle durable, il faut une transition énergétique : développer le solaire, l’éolien, l’hydraulique et la biomasse, améliorer l’efficacité énergétique (isolation des bâtiments, véhicules moins gourmands) et pratiquer la sobriété (consommer moins). Cette transition est coûteuse et inégale selon les pays.' }],
        ['Comprendre l’inégal accès à l’énergie.',
          { q: 'Dans quelle région du monde la part de la population sans accès à l’électricité est-elle la plus forte ?',
            r: 'En Afrique subsaharienne.' },
          { q: 'Expliquez pourquoi l’accès à l’énergie est un enjeu de développement et de justice.',
            r: 'L’énergie est indispensable au développement : éclairer les logements et les écoles, conserver les vaccins et les aliments, pomper l’eau, faire fonctionner les entreprises. Or environ 700 millions de personnes n’ont toujours pas l’électricité, surtout en Afrique subsaharienne, et beaucoup cuisinent encore au bois ou au charbon de bois, ce qui provoque des maladies respiratoires et de la déforestation. À l’inverse, les pays riches consomment beaucoup d’énergie par habitant et sont historiquement les principaux émetteurs de gaz à effet de serre. L’ODD 7 vise une énergie propre et d’un coût abordable pour tous : il faut donc à la fois développer l’accès à l’énergie dans les pays pauvres (par exemple grâce au solaire) et réduire la consommation des pays riches.' }],
        ['Connaître le modèle électrique de la France.',
          { e: 'Document : graphique de la production d’électricité en France (2024).', fig: 'g52-graph-electricite-france.svg',
            q: 'D’après le graphique, quelle est la principale source de production d’électricité en France ?',
            r: 'Le nucléaire, qui produit environ les deux tiers (67 %) de l’électricité française.' },
          { e: 'Document : graphique de la production d’électricité en France (2024).', fig: 'g52-graph-electricite-france.svg',
            q: 'Caractérisez le mix électrique français et présentez ses avantages et ses limites.',
            r: 'L’électricité française est produite à environ 67 % par le nucléaire, puis par des énergies renouvelables (hydraulique 14 %, éolien 9 %, solaire 5 %, bioénergies 2 %) ; les centrales à gaz, charbon et fioul ne fournissent qu’environ 3 %. Avantages : une électricité très peu émettrice de CO₂ (plus de 90 % décarbonée), une relative indépendance énergétique et des exportations d’électricité vers les pays voisins. Limites : le nucléaire pose la question du stockage des déchets radioactifs, des risques d’accident, du vieillissement des centrales et du coût des nouveaux réacteurs ; l’uranium est importé. La France développe aussi l’éolien en mer et le solaire. Attention : l’électricité ne représente qu’une partie de l’énergie consommée, qui dépend encore beaucoup du pétrole (transports) et du gaz (chauffage).' }],
        ['Analyser un aménagement hydroélectrique.',
          { e: 'Document : le barrage des Trois-Gorges, sur le fleuve Yangzi (Chine), photographie de 2009.', fig: 'g52-trois-gorges.jpg', src: 'Photo Le Grand Portage, CC BY 2.0, Wikimedia Commons',
            q: 'Quel est l’aménagement visible sur la photographie ? Quelle énergie produit-il ?',
            r: 'C’est un très grand barrage qui retient les eaux du fleuve Yangzi et forme un lac de retenue. Il produit de l’hydroélectricité, une énergie renouvelable.' },
          { e: 'Document : le barrage des Trois-Gorges, sur le fleuve Yangzi (Chine), photographie de 2009.', fig: 'g52-trois-gorges.jpg', src: 'Photo Le Grand Portage, CC BY 2.0, Wikimedia Commons',
            q: 'Montrez que le barrage des Trois-Gorges présente des avantages mais aussi des inconvénients.',
            r: 'Mis en service à partir de 2003 et achevé en 2012, le barrage des Trois-Gorges est la plus grande centrale électrique du monde. Avantages : il produit une grande quantité d’électricité renouvelable qui remplace en partie le charbon, il régule les crues meurtrières du Yangzi et facilite la navigation jusqu’à Chongqing. Inconvénients : la retenue a noyé des villes, des villages, des terres agricoles et des sites archéologiques, et plus d’un million de personnes ont été déplacées ; le barrage modifie l’écosystème du fleuve (sédiments, poissons), augmente les risques de glissements de terrain et sa construction a été très coûteuse. C’est un exemple des choix difficiles posés par l’aménagement des ressources.' }],
        ['Connaître la répartition des usages de l’eau.',
          { e: 'Document : graphique des usages de l’eau douce prélevée dans le monde.', fig: 'g52-graph-usages-eau.svg',
            q: 'D’après le graphique, quel secteur prélève le plus d’eau douce dans le monde ?',
            r: 'L’agriculture, surtout pour l’irrigation, avec environ 70 % des prélèvements.' },
          { e: 'Document : graphique des usages de l’eau douce prélevée dans le monde.', fig: 'g52-graph-usages-eau.svg',
            q: 'Expliquez pourquoi l’agriculture est au cœur de la question de l’eau et proposez des solutions pour économiser cette ressource.',
            r: 'L’agriculture prélève environ 70 % de l’eau douce, loin devant l’industrie et l’énergie (environ 19 %) et les usages domestiques (11 %). L’irrigation permet d’augmenter les rendements et de cultiver dans des régions sèches, ce qui est nécessaire pour nourrir une population croissante ; mais elle peut épuiser les nappes et les rivières, d’autant que beaucoup de méthodes (irrigation par submersion ou par aspersion) gaspillent l’eau. Solutions : irrigation au goutte-à-goutte, choix de cultures moins gourmandes adaptées au climat, réutilisation des eaux usées traitées, réduction des fuites dans les réseaux, partage des usages entre agriculteurs, industriels et habitants. La question de l’eau rejoint donc celle de l’alimentation.' }],
        ['Analyser un exemple de surexploitation de l’eau : la mer d’Aral.',
          { e: 'Document : images satellites de la mer d’Aral (Kazakhstan et Ouzbékistan) en 1989 (à gauche) et en 2014 (à droite).', fig: 'g52-aral.jpg', src: 'NASA, domaine public, Wikimedia Commons',
            q: 'Comparez les deux images : comment la mer d’Aral a-t-elle évolué entre 1989 et 2014 ?',
            r: 'La surface de la mer d’Aral a considérablement diminué : en 2014, la partie est presque entièrement asséchée et remplacée par un désert de sel et de sable ; il ne reste que des lacs séparés, plus petits.' },
          { e: 'Document : images satellites de la mer d’Aral (Kazakhstan et Ouzbékistan) en 1989 (à gauche) et en 2014 (à droite).', fig: 'g52-aral.jpg', src: 'NASA, domaine public, Wikimedia Commons',
            q: 'Expliquez les causes et les conséquences de l’assèchement de la mer d’Aral.',
            r: 'À partir des années 1960, l’URSS a détourné les eaux des deux fleuves qui alimentaient la mer d’Aral, l’Amou-Daria et le Syr-Daria, pour irriguer d’immenses champs de coton dans le désert. Privée d’eau, la mer, qui était l’un des plus grands lacs du monde, a perdu la plus grande partie de sa surface. Conséquences : disparition de la pêche et des emplois, ports éloignés du rivage, vents chargés de sel et de pesticides qui provoquent des maladies, climat local plus extrême. C’est l’une des plus graves catastrophes environnementales causées par l’homme. Le Kazakhstan a construit en 2005 une digue qui a permis à la petite mer d’Aral, au nord, de remonter en partie.' }],
        ['Comprendre l’inégal accès à l’eau potable.',
          { q: 'Combien de personnes environ n’ont pas accès à une eau potable gérée en toute sécurité dans le monde ?',
            r: 'Environ 2 milliards de personnes.' },
          { q: 'Expliquez pourquoi l’accès à l’eau potable est inégal dans le monde et quelles en sont les conséquences.',
            r: 'L’accès à l’eau dépend des ressources naturelles (climat, fleuves, nappes) mais surtout des moyens techniques et financiers : captage, traitement, réseaux de distribution et d’assainissement. Les pays riches, même arides, peuvent dessaler l’eau de mer ou la transporter (Israël, pays du Golfe) ; les pays pauvres et les quartiers informels des grandes villes manquent d’infrastructures. Environ 2 milliards de personnes n’ont pas accès à une eau potable gérée en toute sécurité. Les conséquences sont graves : maladies hydriques (diarrhées, choléra) qui tuent surtout les jeunes enfants, temps perdu à aller chercher l’eau, souvent par les filles qui manquent l’école. L’ODD 6 vise l’accès de tous à l’eau et à l’assainissement d’ici 2030.' }],
        ['Comprendre que l’eau peut être source de tensions entre États.',
          { e: 'Document : carte du Nil, un fleuve partagé (tracé simplifié).', fig: 'g52-carte-nil.svg',
            q: 'D’après la carte, citez trois pays traversés par le Nil. Dans quel pays se trouve le Grand barrage de la Renaissance ?',
            r: 'Le Nil traverse notamment l’Ouganda, le Soudan du Sud, le Soudan et l’Égypte (le Nil Bleu vient d’Éthiopie). Le Grand barrage de la Renaissance se trouve en Éthiopie, sur le Nil Bleu.' },
          { e: 'Document : carte du Nil, un fleuve partagé (tracé simplifié).', fig: 'g52-carte-nil.svg',
            q: 'Expliquez à l’aide de la carte pourquoi le Grand barrage de la Renaissance provoque des tensions entre l’Éthiopie et l’Égypte.',
            r: 'Le Nil est formé du Nil Blanc et du Nil Bleu, qui se rejoignent à Khartoum ; le Nil Bleu, venu des hauts plateaux éthiopiens, apporte la plus grande partie de l’eau. L’Éthiopie, pays en amont, a construit sur ce fleuve le Grand barrage de la Renaissance (mis en service à partir de 2022) pour produire de l’électricité et se développer. L’Égypte, pays en aval, désertique, dépend presque totalement du Nil pour son eau et son agriculture, et dispose déjà du barrage d’Assouan. Elle craint que le remplissage et la gestion du barrage éthiopien ne réduisent le débit du fleuve. Le Soudan, entre les deux, partage ces inquiétudes. Le partage d’un fleuve entre pays d’amont et d’aval montre que l’eau est un enjeu géopolitique.' }],
        ['Connaître des solutions pour mieux gérer l’eau.',
          { q: 'Qu’est-ce que le dessalement de l’eau de mer ?',
            r: 'C’est un procédé qui transforme l’eau de mer en eau douce en éliminant le sel, utilisé notamment dans les pays arides (Arabie saoudite, Israël, Émirats arabes unis).' },
          { q: 'Présentez deux solutions pour mieux gérer l’eau et montrez leurs limites.',
            r: 'L’irrigation au goutte-à-goutte apporte l’eau directement au pied des plantes et réduit fortement les pertes, mais elle coûte cher à installer pour les petits agriculteurs. Le dessalement de l’eau de mer fournit de l’eau douce aux pays arides, mais il consomme beaucoup d’énergie (souvent fossile) et rejette en mer une saumure concentrée. On peut aussi réutiliser les eaux usées traitées, réparer les fuites des réseaux, récupérer l’eau de pluie, ou partager l’eau entre usagers dans le cadre d’une gestion par bassin versant (en France, les agences de l’eau). Aucune solution n’est suffisante seule : il faut associer innovation technique, sobriété et gestion collective.' }],
        ['Mettre en relation ressources et développement durable.',
          { q: 'Qu’est-ce qu’une ressource renouvelable ? Donnez un exemple.',
            r: 'C’est une ressource qui se reconstitue rapidement à l’échelle humaine, comme l’énergie du soleil, du vent ou de l’eau des rivières.' },
          { q: 'Montrez que la gestion de l’énergie et de l’eau illustre les trois dimensions du développement durable.',
            r: 'Le développement durable doit répondre aux besoins du présent sans compromettre ceux des générations futures ; il a trois dimensions. Économique : l’énergie et l’eau sont indispensables à l’agriculture, à l’industrie et aux services. Sociale : il faut garantir à tous l’accès à l’électricité et à l’eau potable, alors que des centaines de millions de personnes en sont privées. Environnementale : il faut limiter les émissions de gaz à effet de serre liées aux énergies fossiles, éviter la surexploitation des nappes et des fleuves (mer d’Aral) et préserver les écosystèmes. La transition énergétique et une gestion économe de l’eau cherchent à concilier ces trois dimensions.' }],
        ['Comprendre le rôle du pétrole dans l’économie mondiale.',
          { q: 'Citez deux grands pays producteurs de pétrole.',
            r: 'Les États-Unis (premier producteur mondial), l’Arabie saoudite, la Russie, ainsi que le Canada, l’Irak ou l’Iran.' },
          { q: 'Expliquez pourquoi le pétrole reste une ressource stratégique et quels problèmes pose sa dépendance.',
            r: 'Le pétrole est la première source d’énergie mondiale : il fait fonctionner la quasi-totalité des transports (voitures, camions, avions, navires) et sert de matière première à la chimie (plastiques, engrais). Sa production est concentrée dans quelques pays (États-Unis, Arabie saoudite, Russie…) et il circule par de grandes routes maritimes et des détroits (Ormuz). Les pays importateurs comme la France dépendent donc des pays producteurs et des variations des prix, qui peuvent provoquer des crises (chocs pétroliers de 1973 et 1979, hausse des prix après l’invasion de l’Ukraine en 2022). Sa combustion émet beaucoup de CO₂. Réduire cette dépendance est un enjeu à la fois économique, géopolitique et climatique.' }],
      ],
    },
    {
      nom: 'L’alimentation : comment nourrir une humanité en croissance démographique et aux besoins alimentaires accrus ?',
      synthese: `**Nourrir l'humanité**

**Une production suffisante mais inégalement répartie** : la production agricole mondiale a fortement augmenté et suffirait à nourrir l'humanité. Pourtant, environ **700 millions de personnes** souffrent de la faim (**sous-nutrition**), surtout en Afrique subsaharienne et en Asie du Sud, et des centaines de millions sont mal nourries (**malnutrition**). À l'inverse, plus d'un milliard de personnes sont obèses. La faim est surtout liée à la **pauvreté**, aux **conflits** et aux aléas climatiques.

**Des agricultures très différentes** :
- **agriculture vivrière** familiale, peu mécanisée, qui nourrit d'abord la famille (riziculture en terrasses, agriculture sahélienne) ;
- **agriculture productiviste** mécanisée, utilisant engrais, pesticides et irrigation, aux rendements élevés, souvent tournée vers l'exportation (grandes plaines des États-Unis, Brésil) ;
- la **révolution verte** (années 1960-1970, Inde) a augmenté les rendements grâce à des semences sélectionnées, aux engrais et à l'irrigation.

**Des besoins croissants et changeants** : croissance démographique, urbanisation, enrichissement des pays émergents qui consomment plus de viande et de produits laitiers.

**Vers une agriculture durable** : l'agriculture productiviste pollue (engrais, pesticides), épuise les sols et l'eau, contribue à la déforestation (Amazonie). Solutions : **agroécologie**, agriculture biologique, réduction du **gaspillage** (environ un tiers de la nourriture produite est perdue ou gaspillée), circuits courts. **ODD 2** : « faim zéro » ; **ODD 12** : consommation et production responsables.`,
      definitions: `Sous-nutrition : alimentation insuffisante en quantité (faim).
Malnutrition : alimentation déséquilibrée (carences ou excès).
Sécurité alimentaire : situation où chacun a accès à tout moment à une nourriture suffisante, saine et nutritive.
Agriculture vivrière : agriculture destinée d'abord à nourrir la famille de l'agriculteur.
Agriculture productiviste : agriculture qui cherche les plus hauts rendements grâce à la mécanisation, aux engrais et aux pesticides.
Rendement : quantité produite sur une surface donnée (par exemple en quintaux par hectare).
Révolution verte : augmentation rapide de la production agricole dans certains pays du Sud à partir des années 1960, grâce à des semences sélectionnées, aux engrais et à l'irrigation.
Agroécologie : agriculture qui s'appuie sur les processus naturels pour produire en préservant l'environnement.`,
      notions: [
        ['Mesurer la faim dans le monde.',
          { q: 'Combien de personnes environ souffrent de la faim dans le monde ? Dans quelles régions surtout ?',
            r: 'Environ 700 millions de personnes, surtout en Afrique subsaharienne et en Asie du Sud.' },
          { q: 'Expliquez pourquoi la faim persiste dans le monde alors que la production agricole mondiale suffirait à nourrir l’humanité.',
            r: 'La production agricole mondiale a augmenté plus vite que la population et permettrait de nourrir tout le monde. Mais la faim persiste car l’accès à la nourriture est inégal : les plus pauvres n’ont pas les moyens d’acheter assez de nourriture ou de produire suffisamment. Les conflits (Soudan, Yémen, Sahel) détruisent les récoltes et empêchent l’aide d’arriver ; les sécheresses et inondations, aggravées par le changement climatique, provoquent des crises ; la hausse des prix alimentaires (comme en 2022 avec la guerre en Ukraine) frappe les pays importateurs. Une partie de la production sert aussi à nourrir le bétail ou à fabriquer des agrocarburants, et environ un tiers de la nourriture est perdue ou gaspillée. La faim est donc d’abord un problème de pauvreté et de répartition.' }],
        ['Distinguer sous-nutrition et malnutrition.',
          { q: 'Quelle est la différence entre sous-nutrition et malnutrition ?',
            r: 'La sous-nutrition est une alimentation insuffisante en quantité (on ne mange pas assez de calories). La malnutrition est une alimentation déséquilibrée, par carence (manque de vitamines, de protéines) ou par excès (trop de sucre, de graisses), qui peut conduire à l’obésité.' },
          { q: 'Montrez que les problèmes alimentaires touchent à la fois les pays pauvres et les pays riches.',
            r: 'Dans les pays pauvres, la sous-nutrition touche environ 700 millions de personnes et les carences (fer, vitamine A, protéines) provoquent des retards de croissance chez les enfants. Mais la malnutrition par excès progresse partout : plus d’un milliard de personnes sont obèses dans le monde, dans les pays riches comme dans les pays émergents, en raison d’une alimentation trop riche en sucres et en graisses (produits transformés) et de la sédentarité ; cela favorise le diabète et les maladies cardiovasculaires. Les deux formes coexistent parfois dans un même pays, voire une même famille. La question alimentaire concerne donc à la fois la quantité et la qualité de l’alimentation.' }],
        ['Caractériser une agriculture vivrière.',
          { e: 'Document : rizières en terrasses de Yuanyang (Yunnan, Chine), photographie de 2019.', fig: 'g52-rizieres.jpg', src: 'Photo David Stanley, CC BY 2.0, Wikimedia Commons',
            q: 'Décrivez le paysage agricole de la photographie. Quelle culture y pratique-t-on ?',
            r: 'Les pentes des collines ont été aménagées en terrasses étagées, remplies d’eau. On y cultive le riz (rizières en terrasses).' },
          { e: 'Document : rizières en terrasses de Yuanyang (Yunnan, Chine), photographie de 2019.', fig: 'g52-rizieres.jpg', src: 'Photo David Stanley, CC BY 2.0, Wikimedia Commons',
            q: 'Montrez que ce paysage témoigne d’une agriculture vivrière adaptée à un milieu contraignant.',
            r: 'Pour cultiver sur des pentes, les paysans hani ont construit depuis des siècles des terrasses qui retiennent l’eau et le sol, avec un système ingénieux de canaux alimentés par les forêts des sommets. Le relief ne permet pas la mécanisation : le travail se fait à la main ou avec des animaux, sur de petites parcelles familiales. La production de riz sert d’abord à nourrir les familles : c’est une agriculture vivrière, intensive en travail, qui nourrit beaucoup de personnes sur peu de surface. Ce paysage, inscrit au patrimoine mondial de l’UNESCO en 2013, montre la capacité des sociétés à s’adapter à un milieu contraignant ; il attire aussi des touristes, mais beaucoup de jeunes quittent ces campagnes pour les villes.' }],
        ['Caractériser une agriculture productiviste.',
          { e: 'Document : image satellite de champs irrigués par des pivots, près de Garden City (Kansas, États-Unis), Landsat 7.', fig: 'g52-pivots.jpg', src: 'NASA, domaine public, Wikimedia Commons',
            q: 'Comment expliquez-vous la forme circulaire de nombreux champs sur cette image ?',
            r: 'Ce sont des champs irrigués par des pivots : un long bras d’arrosage tourne autour d’un point central, alimenté par un puits, et arrose une surface circulaire.' },
          { e: 'Document : image satellite de champs irrigués par des pivots, près de Garden City (Kansas, États-Unis), Landsat 7.', fig: 'g52-pivots.jpg', src: 'NASA, domaine public, Wikimedia Commons',
            q: 'Montrez que cette image illustre une agriculture productiviste et présentez les limites de ce modèle.',
            r: 'Dans les Grandes Plaines des États-Unis, région semi-aride, de très vastes exploitations pratiquent une agriculture mécanisée et irriguée par pivots (maïs, blé, soja), avec engrais et pesticides, pour obtenir de hauts rendements : c’est une agriculture productiviste, tournée vers le marché national et l’exportation, et qui nourrit aussi l’élevage intensif. Elle emploie peu de main-d’œuvre mais beaucoup de capitaux. Ses limites sont importantes : l’irrigation puise dans la nappe d’Ogallala, qui baisse dangereusement, les engrais et pesticides polluent les sols et les eaux, la monoculture appauvrit la biodiversité, et la consommation d’énergie est forte. Ce modèle est donc difficilement durable.' }],
        ['Connaître la révolution verte.',
          { q: 'Qu’est-ce que la révolution verte ? Dans quel pays l’exemple est-il célèbre ?',
            r: 'C’est l’augmentation rapide de la production agricole à partir des années 1960, grâce à des variétés de blé et de riz à haut rendement, aux engrais, aux pesticides et à l’irrigation. L’Inde en est l’exemple le plus connu.' },
          { q: 'Dressez un bilan de la révolution verte en Inde.',
            r: 'Lancée dans les années 1960, notamment au Pendjab, la révolution verte a permis à l’Inde d’augmenter fortement sa production de blé et de riz et d’atteindre l’autosuffisance céréalière, alors que le pays connaissait des famines : c’est un succès face à une forte croissance démographique. Mais son bilan est contrasté : elle a surtout profité aux agriculteurs qui pouvaient acheter semences, engrais et pompes, accentuant les inégalités ; l’usage intensif d’engrais et de pesticides a pollué les sols et les eaux, et l’irrigation a fait baisser les nappes phréatiques. Beaucoup de petits paysans restent endettés et la malnutrition demeure importante en Inde.' }],
        ['Comprendre l’évolution des besoins alimentaires.',
          { q: 'Pourquoi les besoins alimentaires mondiaux augmentent-ils ? Donnez deux raisons.',
            r: 'La croissance de la population mondiale, l’urbanisation et l’enrichissement des pays émergents, dont les habitants consomment plus de viande, de produits laitiers et de produits transformés.' },
          { q: 'Expliquez pourquoi l’enrichissement des pays émergents augmente la pression sur les ressources agricoles.',
            r: 'Avec la hausse du niveau de vie, les habitants des pays émergents (Chine, Brésil, Inde dans une moindre mesure) modifient leur alimentation : ils consomment davantage de viande, de produits laitiers et de produits transformés. Or produire de la viande demande beaucoup de terres, d’eau et de céréales ou de soja pour nourrir les animaux : il faut plusieurs kilogrammes de végétaux pour produire un kilogramme de viande. La demande en soja et en maïs augmente donc fortement, ce qui pousse à défricher de nouvelles terres (déforestation en Amazonie pour le soja et l’élevage) et accroît les émissions de gaz à effet de serre. Nourrir 9 à 10 milliards d’habitants en 2050 suppose donc aussi de faire évoluer les régimes alimentaires.' }],
        ['Comprendre les effets de l’agriculture sur l’environnement.',
          { q: 'Citez deux conséquences environnementales de l’agriculture productiviste.',
            r: 'La pollution des sols et des eaux par les engrais et les pesticides, l’épuisement des nappes par l’irrigation, l’érosion et l’appauvrissement des sols, la perte de biodiversité, la déforestation, les émissions de gaz à effet de serre.' },
          { q: 'Montrez, à partir de l’exemple de l’Amazonie, que la production agricole peut menacer l’environnement.',
            r: 'Au Brésil, pays émergent devenu une grande puissance agricole exportatrice, l’élevage bovin et la culture du soja progressent vers le nord, au détriment de la forêt amazonienne : des millions d’hectares ont été défrichés, souvent par brûlis. Cette déforestation détruit une biodiversité exceptionnelle, menace les peuples autochtones, libère beaucoup de CO₂ et modifie le climat régional. Le soja est en grande partie exporté pour nourrir le bétail en Chine et en Europe : notre consommation de viande est donc liée à la déforestation. Le Brésil a montré qu’il pouvait réduire fortement la déforestation par des contrôles, mais celle-ci varie selon les politiques des gouvernements.' }],
        ['Connaître des solutions pour une agriculture durable.',
          { q: 'Qu’est-ce que l’agroécologie ?',
            r: 'C’est une manière de cultiver qui s’appuie sur les processus naturels (rotation et association des cultures, haies, couverture des sols, lutte biologique contre les ravageurs) pour produire tout en préservant l’environnement et en limitant engrais et pesticides chimiques.' },
          { q: 'Présentez des solutions pour nourrir durablement l’humanité.',
            r: 'Plusieurs solutions sont complémentaires. Produire autrement : agroécologie et agriculture biologique, qui limitent les engrais et pesticides, préservent les sols et la biodiversité ; irrigation économe ; semences adaptées à la sécheresse. Réduire le gaspillage : environ un tiers de la nourriture produite est perdue (stockage, transport dans les pays pauvres) ou gaspillée (consommateurs des pays riches). Mieux répartir : lutter contre la pauvreté, soutenir les petits agriculteurs familiaux qui produisent une grande partie de la nourriture, stabiliser les prix. Consommer autrement : moins de viande, produits de saison, circuits courts. Ce sont les ODD 2 (faim zéro) et 12 (consommation et production responsables).' }],
        ['Comprendre le gaspillage alimentaire.',
          { q: 'Quelle part de la nourriture produite dans le monde est perdue ou gaspillée environ ?',
            r: 'Environ un tiers de la nourriture produite (selon la FAO et le PNUE).' },
          { q: 'Montrez que les pertes et le gaspillage alimentaires ne se produisent pas aux mêmes étapes dans les pays riches et dans les pays pauvres.',
            r: 'Dans les pays pauvres, les pertes ont surtout lieu au début de la chaîne : récoltes abîmées, mauvaises conditions de stockage (insectes, humidité, absence de réfrigération), routes en mauvais état qui allongent le transport. Dans les pays riches, le gaspillage a surtout lieu à la fin de la chaîne : la grande distribution écarte les produits jugés pas assez beaux ou proches de la date limite, et les consommateurs jettent une grande quantité d’aliments achetés en excès. En France, la loi Garot (2016) interdit aux grandes surfaces de détruire des invendus consommables, qui doivent être donnés à des associations. Réduire le gaspillage permettrait de nourrir davantage de personnes sans produire plus.' }],
        ['Comprendre le rôle des échanges agricoles mondiaux.',
          { q: 'Citez deux grands pays exportateurs de produits agricoles.',
            r: 'Les États-Unis, le Brésil, ainsi que la France, l’Ukraine, la Russie, l’Argentine ou le Canada.' },
          { q: 'Montrez que la dépendance aux importations alimentaires rend certains pays vulnérables.',
            r: 'De nombreux pays, notamment en Afrique du Nord et au Moyen-Orient (Égypte, premier importateur mondial de blé), dépendent des importations pour nourrir leur population urbaine en croissance. Leurs approvisionnements dépendent alors des grands pays exportateurs (Russie, Ukraine, États-Unis, Union européenne) et des prix mondiaux. Quand une crise survient, comme l’invasion de l’Ukraine en 2022 qui a perturbé les exportations de céréales de la mer Noire, les prix flambent et les populations pauvres ne peuvent plus acheter de quoi se nourrir, ce qui peut provoquer des émeutes (émeutes de la faim de 2008). Les États cherchent donc à renforcer leur souveraineté alimentaire, en soutenant leur propre agriculture.' }],
        ['Connaître la place de l’agriculture française.',
          { q: 'Quelle place la France occupe-t-elle parmi les producteurs agricoles de l’Union européenne ?',
            r: 'La France est le premier producteur agricole de l’Union européenne.' },
          { q: 'Montrez que l’agriculture française est puissante mais confrontée à des défis.',
            r: 'Premier producteur agricole de l’Union européenne, la France bénéficie de conditions naturelles favorables et de la politique agricole commune (PAC). Elle produit des céréales (Bassin parisien), du vin, des produits laitiers, de la viande, et exporte beaucoup, notamment le blé et les vins et spiritueux. Mais elle fait face à des défis : baisse du nombre d’agriculteurs et vieillissement de la profession, revenus souvent faibles, concurrence internationale, dépendance aux engrais et pesticides et pollution des eaux (algues vertes en Bretagne), effets du changement climatique (sécheresses, gel tardif). Elle encourage l’agriculture biologique, les labels de qualité et les circuits courts.' }],
      ],
    },
  ],
};

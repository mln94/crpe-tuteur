// Géographie 4e · Thème 2 · Les mobilités humaines transnationales
module.exports = {
  discipline: 'geographie', classe: '4e',
  thematique: 'Les mobilités humaines transnationales',
  figures(L) {
    L.graphique({ nom: 'g42-graph-migrants.svg', titre: 'Le nombre de migrants internationaux dans le monde', type: 'barres',
      xs: ['1990', '2000', '2010', '2020', '2024'], series: [{ valeurs: [153, 173, 221, 281, 304], couleur: '#0d9488' }], ymax: 350, ypas: 50,
      yLabel: 'Millions de personnes', fmt: (v) => String(v), source: 'Source : ONU-DESA, International Migrant Stock (personnes vivant hors de leur pays de naissance)' });
    L.graphique({ nom: 'g42-graph-touristes.svg', titre: 'Les arrivées de touristes internationaux dans le monde', type: 'courbe',
      xs: ['1950', '1980', '2000', '2019', '2020', '2024'], series: [{ valeurs: [25, 278, 680, 1465, 400, 1400], couleur: '#ea580c' }], ymax: 1600, ypas: 400,
      yLabel: 'Millions d’arrivées', fmt: (v) => String(v), source: 'Source : ONU Tourisme (OMT), valeurs arrondies. Intervalles de temps inégaux.' });
    L.carte({ nom: 'g42-carte-migrations.svg', titre: 'Quelques grands flux migratoires dans le monde (schéma)', etendue: [[-118, -2], [92, 58]], projection: 'naturalEarth', largeur: 720, contourPays: false,
      fleches: [
        { de: [-90, 14], vers: [-99, 33], label: '1', couleur: '#dc2626', courbe: -0.3, epaisseur: 3.5 },
        { de: [9, 15], vers: [12.5, 41.5], label: '2', couleur: '#dc2626', courbe: 0.15, epaisseur: 3.5 },
        { de: [39, 34], vers: [9, 49], label: '3', couleur: '#dc2626', courbe: -0.3, epaisseur: 3.5 },
        { de: [78, 22], vers: [53, 25], label: '4', couleur: '#2563eb', courbe: 0.3, epaisseur: 3.5 },
        { de: [-1.5, 13], vers: [-5, 7.3], label: '5', couleur: '#16a34a', courbe: 0.35, epaisseur: 3.5 },
        { de: [33, 50], vers: [20, 52.5], label: '6', couleur: '#7c3aed', courbe: -0.35, epaisseur: 3.5 }],
      source: 'Fond de carte : Natural Earth. Flèches schématiques' });
  },
  sousThemes: [
    {
      nom: 'Un monde de migrants',
      synthese: `**Les migrations internationales**

**Un phénomène en hausse** : environ **304 millions** de **migrants internationaux** en 2024 (personnes vivant hors de leur pays de naissance), soit environ **3,7 %** de la population mondiale. Leur nombre a doublé depuis 1990 mais leur part reste faible.

**Des causes multiples** : économiques (chercher du travail, de meilleurs revenus), politiques (fuir les guerres, les persécutions), familiales (regroupement familial), études (Erasmus), environnementales (catastrophes, sécheresses).

**Des flux variés** :
- vers les pays riches : Amérique latine → **États-Unis**, Afrique et Asie → **Europe** ;
- Asie du Sud → **pays du Golfe** (travailleurs dans le BTP et les services) ;
- les migrations **Sud-Sud** sont aussi importantes que les migrations Sud-Nord (en Afrique de l'Ouest, vers la Côte d'Ivoire) ;
- les **réfugiés** (plus de 100 millions de personnes déplacées de force dans le monde, dont la majorité à l'intérieur de leur propre pays) sont surtout accueillis par des **pays voisins** (Turquie, Colombie, Iran, Pakistan, Ouganda) ; en 2022, des millions d'Ukrainiens se réfugient dans l'Union européenne.

**Les effets** : pour les pays d'accueil, main-d'œuvre et dynamisme démographique, mais débats sur l'intégration ; pour les pays de départ, **transferts d'argent** (remises) qui font vivre des familles, mais perte de jeunes diplômés (**fuite des cerveaux**).
**Les frontières** : contrôles, murs (États-Unis/Mexique), routes dangereuses (Méditerranée centrale, l'une des plus meurtrières du monde ; Manche).`,
      definitions: `Migrant international : personne qui vit dans un autre pays que celui où elle est née.
Migration : déplacement de population d'un lieu à un autre pour s'y installer durablement.
Réfugié : personne qui a fui son pays parce qu'elle y était persécutée ou menacée, et qui bénéficie d'une protection internationale (convention de Genève, 1951).
Demandeur d'asile : personne qui demande à être reconnue comme réfugiée.
Déplacé interne : personne contrainte de fuir sa région sans quitter son pays.
Pays de départ / pays d'accueil : pays d'où partent les migrants / pays où ils s'installent.
Remises (transferts de fonds) : argent envoyé par les migrants à leur famille restée dans le pays d'origine.
Fuite des cerveaux : départ de personnes très qualifiées vers des pays plus riches.`,
      notions: [
        ['Mesurer l’ampleur des migrations internationales.',
          { e: 'Document : graphique du nombre de migrants internationaux dans le monde (1990-2024).', fig: 'g42-graph-migrants.svg',
            q: 'D’après le graphique, combien de migrants internationaux y a-t-il dans le monde en 1990 et en 2024 ?',
            r: 'Environ 153 millions en 1990 et 304 millions en 2024 : leur nombre a doublé.' },
          { e: 'Document : graphique du nombre de migrants internationaux dans le monde (1990-2024).', fig: 'g42-graph-migrants.svg',
            q: 'Décrivez l’évolution du nombre de migrants internationaux et relativisez-la en la rapportant à la population mondiale.',
            r: 'Le nombre de migrants internationaux augmente régulièrement : 153 millions en 1990, 221 millions en 2010, 281 millions en 2020 et 304 millions en 2024 ; il a donc doublé en un peu plus de trente ans. Cette hausse s’explique par la croissance de la population mondiale, les écarts de richesse, la facilité des transports et de l’information, mais aussi par les conflits. Pourtant, rapportés aux 8 milliards d’habitants de la planète, les migrants internationaux ne représentent qu’environ 3,7 % de la population mondiale : l’immense majorité des êtres humains vivent dans leur pays de naissance. Les migrations sont donc un phénomène important et en hausse, mais qui reste minoritaire.' }],
        ['Identifier les causes des migrations.',
          { q: 'Citez trois raisons qui poussent des personnes à migrer.',
            r: 'Trouver du travail et de meilleurs revenus, fuir une guerre ou des persécutions, rejoindre sa famille, faire des études, fuir une catastrophe naturelle ou les effets du changement climatique.' },
          { q: 'Distinguez les facteurs de départ et les facteurs d’attraction des migrations, en donnant des exemples.',
            r: 'Les facteurs de départ (répulsifs) poussent à quitter son pays : pauvreté, chômage, guerres et persécutions (Syrie, Afghanistan, Soudan), régimes autoritaires, catastrophes et dégradations environnementales. Les facteurs d’attraction attirent vers un pays : emplois et salaires plus élevés (pays du Golfe, États-Unis, Europe), sécurité et libertés, présence de proches et d’une communauté déjà installée (réseaux), universités (étudiants), proximité géographique ou langue commune (lien colonial ancien). La décision de migrer combine souvent plusieurs facteurs et dépend des moyens financiers : ce ne sont pas les plus pauvres qui partent le plus loin.' }],
        ['Localiser les grands flux migratoires.',
          { e: 'Document : carte schématique de quelques grands flux migratoires dans le monde (flèches numérotées de 1 à 6).', fig: 'g42-carte-migrations.svg',
            q: 'Quel flux représente la flèche 1 ? Et la flèche 4 ?',
            r: 'La flèche 1 représente les migrations du Mexique et de l’Amérique centrale vers les États-Unis. La flèche 4 représente les migrations de travail de l’Asie du Sud (Inde, Pakistan, Bangladesh) vers les pays du golfe Persique.' },
          { e: 'Document : carte schématique de quelques grands flux migratoires dans le monde (flèches numérotées de 1 à 6).', fig: 'g42-carte-migrations.svg',
            q: 'À l’aide de la carte, montrez que les migrations ne se dirigent pas seulement des « Suds » vers les « Nords ».',
            r: 'Plusieurs flux vont des pays du Sud vers les pays riches : de l’Amérique latine vers les États-Unis (1), de l’Afrique (2) et du Moyen-Orient (3) vers l’Europe. Mais d’autres flux relient des pays du Sud entre eux : l’Asie du Sud vers les pays pétroliers du Golfe, qui emploient des millions de travailleurs dans le bâtiment et les services (4), ou les migrations à l’intérieur de l’Afrique de l’Ouest, par exemple du Burkina Faso et du Mali vers la Côte d’Ivoire (5). Il existe aussi des migrations entre pays du Nord, comme celle des réfugiés ukrainiens vers l’Union européenne depuis 2022 (6). Les migrations Sud-Sud sont presque aussi nombreuses que les migrations Sud-Nord : le monde des migrations est multipolaire.' }],
        ['Comprendre la situation des réfugiés.',
          { q: 'Qu’est-ce qu’un réfugié ? Quel texte international le protège ?',
            r: 'Un réfugié est une personne qui a fui son pays parce qu’elle y était persécutée ou menacée (guerre, opinions, religion, origine). Il est protégé par la convention de Genève de 1951.' },
          { q: 'Montrez que les réfugiés sont surtout accueillis par des pays voisins de leur pays d’origine, et non par les pays riches.',
            r: 'Plus de 100 millions de personnes sont déplacées de force dans le monde, mais la majorité sont des déplacés internes, restés dans leur propre pays. Parmi ceux qui franchissent une frontière, la plupart s’installent dans un pays voisin, souvent lui-même pauvre ou émergent : la Turquie a accueilli des millions de Syriens, la Colombie des Vénézuéliens, l’Iran et le Pakistan des Afghans, l’Ouganda et le Tchad des Soudanais et Sud-Soudanais. Ils vivent parfois dans de grands camps gérés par le HCR (Haut-Commissariat des Nations unies pour les réfugiés). L’exception récente est l’accueil de millions d’Ukrainiens dans l’Union européenne depuis 2022. L’idée d’une arrivée massive de réfugiés dans les pays riches est donc à nuancer.' }],
        ['Analyser les effets des migrations sur les pays de départ.',
          { q: 'Que sont les remises (transferts de fonds) des migrants ?',
            r: 'C’est l’argent que les migrants envoient à leur famille restée dans le pays d’origine.' },
          { q: 'Montrez que les migrations ont des effets à la fois positifs et négatifs pour les pays de départ.',
            r: 'Effets positifs : les transferts d’argent des migrants vers leur famille sont considérables (plus que l’aide publique au développement dans le monde) : ils financent la nourriture, la scolarité, la santé, la construction de maisons et parfois des projets collectifs ; dans certains pays, comme le Népal ou Haïti, ils représentent plus d’un cinquième du PIB. Les migrants qui reviennent rapportent des compétences et des idées. Effets négatifs : le départ de jeunes actifs et de personnes qualifiées (médecins, ingénieurs) prive le pays de main-d’œuvre et de compétences (fuite des cerveaux) ; certaines régions se vident et dépendent de l’argent envoyé de l’étranger.' }],
        ['Analyser les effets des migrations sur les pays d’accueil.',
          { q: 'Citez un apport des migrants pour les pays d’accueil.',
            r: 'Ils apportent une main-d’œuvre dans des secteurs qui manquent de travailleurs (bâtiment, agriculture, santé, aide à la personne, restauration), contribuent à la croissance démographique, à l’économie, à la recherche et à la diversité culturelle.' },
          { q: 'Montrez que l’immigration est à la fois une ressource et un sujet de débats dans les pays d’accueil.',
            r: 'Pour les pays d’accueil, souvent vieillissants, l’immigration est une ressource : elle fournit de la main-d’œuvre dans des secteurs en tension (santé, bâtiment, agriculture, services), des chercheurs et des étudiants, contribue à la natalité et finance en partie les systèmes sociaux ; elle enrichit aussi la culture. Mais elle suscite des débats : sur le nombre de personnes à accueillir, sur l’intégration (logement, langue, emploi), sur les dépenses publiques, et elle est parfois instrumentalisée par des discours de rejet. Les États adoptent des politiques différentes : quotas, migrations choisies selon les compétences, régularisations, renforcement des contrôles aux frontières.' }],
        ['Comprendre les routes migratoires et le rôle des frontières.',
          { q: 'Pourquoi la Méditerranée centrale est-elle considérée comme l’une des routes migratoires les plus dangereuses du monde ?',
            r: 'Parce que des milliers de migrants y meurent chaque année en tentant de traverser la mer depuis la Libye ou la Tunisie vers l’Italie, sur des embarcations surchargées et en mauvais état.' },
          { q: 'Montrez que le renforcement des contrôles aux frontières rend les routes migratoires plus dangereuses.',
            r: 'Pour limiter l’immigration irrégulière, les pays riches renforcent leurs frontières : mur et surveillance à la frontière entre les États-Unis et le Mexique, agence européenne Frontex, accords avec des pays de transit (Turquie, Libye, Tunisie) pour retenir les migrants. Faute de voies légales, les migrants empruntent des routes plus longues et plus dangereuses (désert du Sahara, Méditerranée centrale, Manche sur de petits bateaux), et dépendent de passeurs qui les exploitent. Des dizaines de milliers de personnes sont mortes en Méditerranée depuis 2014. Les frontières deviennent ainsi des espaces de tension, entre souveraineté des États, sécurité et respect des droits humains.' }],
        ['Connaître les mobilités étudiantes et qualifiées.',
          { q: 'Qu’est-ce que le programme Erasmus ?',
            r: 'C’est un programme européen, créé en 1987, qui permet à des étudiants, apprentis, lycéens professionnels et enseignants d’étudier ou de se former dans un autre pays européen pendant une période limitée.' },
          { q: 'Montrez que les migrations internationales concernent aussi des personnes qualifiées et des étudiants.',
            r: 'Les migrations ne concernent pas seulement des travailleurs peu qualifiés ou des réfugiés. Des millions d’étudiants partent étudier à l’étranger, surtout vers les États-Unis, le Royaume-Uni, le Canada, l’Australie, la France et l’Allemagne ; le programme européen Erasmus a permis à plus de 15 millions de personnes de se former dans un autre pays. Des cadres, chercheurs, médecins et ingénieurs circulent entre les métropoles mondiales, recrutés par les firmes transnationales ou les universités. Les pays riches cherchent à attirer ces talents (« migrations choisies »), ce qui peut accentuer la fuite des cerveaux des pays pauvres. Ces mobilités qualifiées participent à la mondialisation.' }],
        ['Étudier un pays d’accueil d’immigrés : l’exemple des pays du Golfe.',
          { q: 'D’où viennent la plupart des travailleurs immigrés des pays du Golfe ?',
            r: 'Principalement d’Asie du Sud (Inde, Pakistan, Bangladesh, Népal), mais aussi des Philippines et de pays arabes ou africains.' },
          { q: 'Expliquez pourquoi les pays du Golfe accueillent autant de travailleurs immigrés et dans quelles conditions.',
            r: 'Les pays du Golfe (Émirats arabes unis, Qatar, Arabie saoudite, Koweït) sont riches grâce au pétrole et au gaz, mais peu peuplés. Pour construire leurs villes, leurs infrastructures et faire fonctionner les services, ils emploient des millions de travailleurs étrangers, venus surtout d’Asie du Sud : aux Émirats et au Qatar, les étrangers représentent près de 90 % de la population. Ces migrants envoient de l’argent à leur famille, mais leurs conditions sont souvent difficiles : salaires faibles, chaleur extrême sur les chantiers, logements collectifs, dépendance envers l’employeur qui a longtemps contrôlé leur droit de changer d’emploi ou de quitter le pays (système de la kafala, en partie réformé). La Coupe du monde de football au Qatar (2022) a attiré l’attention sur ces conditions.' }],
        ['Comprendre les migrations à l’intérieur de l’Afrique.',
          { q: 'Les migrations africaines se dirigent-elles majoritairement vers l’Europe ?',
            r: 'Non : la majorité des migrants africains s’installent dans un autre pays d’Afrique, souvent voisin.' },
          { q: 'Montrez que l’Afrique est d’abord marquée par des migrations internes au continent.',
            r: 'Contrairement à une idée répandue, la majorité des migrants africains restent en Afrique. En Afrique de l’Ouest, la libre circulation dans l’espace de la CEDEAO facilite les mobilités : des travailleurs du Burkina Faso, du Mali ou du Niger vont travailler dans les plantations de cacao et de café ou dans les villes de Côte d’Ivoire, du Ghana ou du Nigeria. L’Afrique du Sud attire des migrants de toute l’Afrique australe. Les conflits (Soudan, Sahel, République démocratique du Congo) provoquent aussi de nombreux déplacements vers les pays voisins. Les migrations vers l’Europe existent, mais elles sont minoritaires et concernent souvent des personnes ayant déjà un certain niveau de ressources.' }],
        ['Mettre en relation migrations et diasporas.',
          { q: 'Qu’est-ce qu’une diaspora ? Donnez un exemple.',
            r: 'C’est l’ensemble des membres d’un peuple dispersés dans plusieurs pays, qui gardent des liens entre eux et avec leur pays d’origine. Exemples : les diasporas indienne, chinoise, libanaise, arménienne.' },
          { q: 'Expliquez comment les diasporas relient les territoires dans la mondialisation.',
            r: 'Une diaspora rassemble des personnes d’une même origine installées dans de nombreux pays et qui gardent des liens entre elles et avec leur pays d’origine. La diaspora indienne, par exemple, compte des dizaines de millions de personnes, aux États-Unis, au Royaume-Uni, dans les pays du Golfe ou en Afrique de l’Est. Les diasporas favorisent de nouvelles migrations (accueil, réseaux d’entraide, information), envoient des fonds, investissent dans leur pays d’origine, créent des entreprises et des échanges commerciaux, et diffusent leur culture (cuisine, musique, cinéma, fêtes). Elles constituent des réseaux transnationaux qui participent à la mondialisation et peuvent aussi peser sur la politique des pays d’accueil et d’origine.' }],
      ],
    },
    {
      nom: 'Le tourisme et ses espaces',
      synthese: `**Le tourisme international**

**Une activité en forte croissance** : environ **25 millions** d'arrivées de touristes internationaux en 1950, **1,46 milliard en 2019**. La pandémie de **Covid-19** a fait chuter ce nombre en 2020 (environ 400 millions), puis le tourisme a retrouvé en 2024 un niveau proche de celui de 2019 (environ **1,4 milliard**). C'est l'une des premières activités économiques mondiales.

**Pourquoi cette croissance ?** Hausse du niveau de vie et des congés payés, essor des classes moyennes des pays émergents (Chine, Inde), baisse du coût des transports (compagnies aériennes à bas prix, croisières), réservations en ligne.

**Des touristes et des destinations inégalement répartis** : l'**Europe** est la première région d'accueil ; la **France** est le premier pays de destination (environ 100 millions de touristes internationaux par an), devant l'Espagne et les États-Unis. Les touristes viennent surtout des pays riches et, de plus en plus, des pays émergents.

**Des espaces touristiques variés** : littoraux (Méditerranée, Caraïbes), montagnes (stations de ski), villes et sites culturels (Paris, Venise, Rome), espaces naturels (parcs nationaux).

**Des effets contrastés** : emplois et revenus, aménagement des territoires ; mais aussi **surtourisme** (Venise, Barcelone, Mont-Saint-Michel), hausse des prix du logement, pollution, pression sur l'eau, bétonisation des littoraux, inégalités. Vers un **tourisme durable**.`,
      definitions: `Tourisme : déplacement d'au moins une nuit hors de son domicile habituel, pour les loisirs, les affaires ou la visite de proches.
Touriste international : personne qui voyage dans un autre pays que le sien pour plus de 24 heures et moins d'un an.
Station touristique : lieu aménagé pour accueillir les touristes (station balnéaire, station de ski).
Littoralisation : concentration des populations et des activités sur les littoraux.
Surtourisme : fréquentation touristique excessive d'un lieu, qui dégrade la qualité de vie des habitants et l'environnement.
Tourisme durable : tourisme qui respecte l'environnement, les habitants et profite à l'économie locale.
Croisière : voyage d'agrément à bord d'un paquebot qui fait escale dans plusieurs ports.`,
      notions: [
        ['Décrire l’essor du tourisme international.',
          { e: 'Document : graphique des arrivées de touristes internationaux dans le monde (1950-2024).', fig: 'g42-graph-touristes.svg',
            q: 'D’après le graphique, combien y a-t-il eu d’arrivées de touristes internationaux en 1950 et en 2019 ?',
            r: 'Environ 25 millions en 1950 et environ 1 465 millions (près d’un milliard et demi) en 2019.' },
          { e: 'Document : graphique des arrivées de touristes internationaux dans le monde (1950-2024).', fig: 'g42-graph-touristes.svg',
            q: 'Décrivez l’évolution du tourisme international montrée par le graphique et expliquez la chute de 2020.',
            r: 'Le tourisme international connaît une croissance spectaculaire : environ 25 millions d’arrivées en 1950, 278 millions en 1980, 680 millions en 2000 et près de 1,5 milliard en 2019, soit près de 60 fois plus en soixante-dix ans. Cette croissance s’explique par l’enrichissement des sociétés, les congés payés, la baisse du prix des transports aériens et l’arrivée des touristes des pays émergents. En 2020, la pandémie de Covid-19 provoque un effondrement (environ 400 millions d’arrivées) à cause des confinements et de la fermeture des frontières. Le tourisme se redresse ensuite rapidement et retrouve en 2024 un niveau proche de celui de 2019. Attention : les intervalles de temps du graphique sont inégaux.' }],
        ['Identifier les grandes destinations touristiques.',
          { q: 'Quel est le premier pays de destination touristique du monde ? Quelle est la première région d’accueil ?',
            r: 'La France est le premier pays de destination (environ 100 millions de touristes internationaux par an). L’Europe est la première région d’accueil des touristes internationaux.' },
          { q: 'Expliquez pourquoi l’Europe, et en particulier la France, est la première destination touristique mondiale.',
            r: 'L’Europe accueille environ la moitié des touristes internationaux. Elle dispose d’un patrimoine historique et culturel très riche (monuments, musées, villes d’art), de littoraux ensoleillés (Méditerranée), de montagnes (Alpes) et d’une grande diversité de paysages sur de courtes distances. Elle est riche, bien équipée (hôtels, transports, aéroports, TGV), sûre, et ses habitants voyagent beaucoup entre pays voisins, facilitée par l’espace Schengen et l’euro. La France cumule ces atouts : Paris, ville la plus visitée, les châteaux de la Loire, le Mont-Saint-Michel, la Côte d’Azur, les Alpes, la gastronomie ; elle est aussi un pays de passage vers l’Espagne et l’Italie.' }],
        ['Analyser un paysage touristique littoral.',
          { e: 'Document : Benidorm, station balnéaire de la Costa Blanca (Espagne), photographie de 2024.', fig: 'g42-benidorm.jpg', src: 'Photo Ximonic (Simo Räsänen), CC BY-SA 4.0, Wikimedia Commons',
            q: 'Décrivez le paysage de la photographie. À quelle activité est-il lié ?',
            r: 'On voit une plage et, juste derrière, un front de mer très densément construit avec de nombreux immeubles et tours, devant des montagnes. Ce paysage est lié au tourisme balnéaire (hôtels, résidences de vacances).' },
          { e: 'Document : Benidorm, station balnéaire de la Costa Blanca (Espagne), photographie de 2024.', fig: 'g42-benidorm.jpg', src: 'Photo Ximonic (Simo Räsänen), CC BY-SA 4.0, Wikimedia Commons',
            q: 'Montrez que ce paysage illustre la littoralisation des activités touristiques et ses conséquences.',
            r: 'Benidorm était un petit village de pêcheurs dans les années 1950 ; il est devenu l’une des plus grandes stations balnéaires d’Europe, avec des dizaines de gratte-ciel (hôtels, appartements) alignés le long des plages, pour accueillir des millions de touristes, notamment britanniques et d’Europe du Nord, attirés par le soleil, la mer et des prix accessibles (tourisme de masse). Cette littoralisation a créé des emplois et des revenus, mais elle a bétonné le littoral, consomme beaucoup d’eau dans une région sèche, et rend l’économie locale très dépendante du tourisme et de ses saisons. Le choix de la verticalité a toutefois limité l’étalement des constructions sur la côte.' }],
        ['Comprendre le surtourisme.',
          { e: 'Document : un paquebot de croisière dans le bassin de Saint-Marc, à Venise (Italie), photographie de 2007.', fig: 'g42-venise.jpg', src: 'Domaine public, Wikimedia Commons',
            q: 'Qu’est-ce qui frappe dans cette photographie ?',
            r: 'Un immense paquebot de croisière, plus haut que les bâtiments de la ville, navigue à proximité immédiate du centre historique de Venise.' },
          { e: 'Document : un paquebot de croisière dans le bassin de Saint-Marc, à Venise (Italie), photographie de 2007.', fig: 'g42-venise.jpg', src: 'Domaine public, Wikimedia Commons',
            q: 'Expliquez, à partir de l’exemple de Venise, ce qu’est le surtourisme et les solutions mises en place.',
            r: 'Venise, ville d’art inscrite au patrimoine mondial, reçoit des dizaines de millions de visiteurs par an pour un centre historique d’environ 50 000 habitants. Les géants des mers, comme sur la photographie, débarquaient des milliers de croisiéristes à la fois, érodaient les fondations et polluaient la lagune. La foule sature les ruelles, les prix des logements augmentent avec la location touristique de courte durée, les commerces de proximité ferment et les habitants quittent la ville : c’est le surtourisme. Venise a réagi : les grands paquebots sont interdits dans le bassin de Saint-Marc et le canal de la Giudecca depuis 2021, et une taxe d’accès pour les visiteurs à la journée est expérimentée depuis 2024. D’autres lieux limitent aussi la fréquentation (calanques de Marseille, Barcelone).' }],
        ['Identifier les acteurs du tourisme.',
          { q: 'Citez deux acteurs du tourisme.',
            r: 'Les touristes, les États, les collectivités locales (communes, régions), les entreprises (compagnies aériennes, chaînes hôtelières, voyagistes, plateformes de réservation en ligne), les habitants.' },
          { q: 'Montrez que de nombreux acteurs interviennent dans le développement d’un espace touristique.',
            r: 'Le tourisme mobilise des acteurs nombreux. Les États aménagent (aéroports, routes, stations littorales comme celles du Languedoc dans les années 1960), font la promotion du pays et réglementent. Les collectivités locales gèrent l’urbanisme, les équipements et la taxe de séjour. Les entreprises privées jouent un rôle majeur : compagnies aériennes et ferroviaires, croisiéristes, chaînes hôtelières, voyagistes, plateformes de réservation et de location en ligne qui ont transformé les logements des centres-villes. Les habitants travaillent dans le tourisme, louent leur logement, mais subissent aussi ses nuisances et peuvent s’y opposer. Les associations de protection de l’environnement et l’UNESCO interviennent aussi pour protéger les sites.' }],
        ['Connaître les effets économiques du tourisme.',
          { q: 'Pourquoi le tourisme est-il important pour l’économie de nombreux pays ?',
            r: 'Parce qu’il crée de nombreux emplois (hôtellerie, restauration, transports, commerces, loisirs) et rapporte des devises étrangères grâce aux dépenses des touristes.' },
          { q: 'Montrez que le tourisme peut être une chance pour le développement, mais aussi une source de dépendance.',
            r: 'Le tourisme crée des emplois, rapporte des devises, finance des équipements (routes, aéroports) et peut faire vivre des territoires qui ont peu d’autres activités (îles, montagnes, littoraux) ; pour certains pays (Maldives, Thaïlande, Maroc, Grèce, Croatie), c’est une ressource essentielle. Mais il crée aussi une dépendance : la pandémie de Covid-19 a ruiné en 2020 de nombreuses économies touristiques ; les emplois sont souvent saisonniers et peu payés ; une partie des bénéfices repart vers les grandes firmes étrangères (chaînes hôtelières, voyagistes). Les crises politiques, les attentats ou les catastrophes peuvent aussi faire fuir les touristes. Le tourisme est donc une ressource fragile.' }],
        ['Comprendre les effets environnementaux du tourisme.',
          { q: 'Citez deux effets négatifs du tourisme sur l’environnement.',
            r: 'Les émissions de gaz à effet de serre liées aux transports (surtout l’avion et les croisières), la bétonisation des littoraux, la consommation d’eau, les déchets, la dégradation de sites naturels fragiles (récifs coralliens, dunes, montagnes).' },
          { q: 'Expliquez ce qu’est un tourisme durable et donnez des exemples de mesures.',
            r: 'Le tourisme durable cherche à concilier l’accueil des visiteurs, la protection de l’environnement et le bien-être des habitants, tout en faisant profiter l’économie locale. Mesures : limiter la fréquentation des sites fragiles (réservation obligatoire pour les calanques de Marseille, quotas de visiteurs), protéger les espaces naturels (parcs nationaux, Conservatoire du littoral en France), développer les transports moins polluants (train, vélo), réduire la consommation d’eau et d’énergie des hébergements, privilégier l’emploi et les produits locaux, étaler la fréquentation dans l’année. Les touristes peuvent aussi changer leurs pratiques : voyager moins loin, plus longtemps, hors saison.' }],
        ['Connaître le tourisme en montagne.',
          { q: 'Quels types d’aménagements touristiques trouve-t-on dans les Alpes françaises ?',
            r: 'Des stations de ski (remontées mécaniques, pistes, immeubles d’hébergement), des stations de sports d’hiver intégrées créées en altitude (comme Tignes, Les Arcs, Avoriaz), des sentiers de randonnée et des équipements pour les activités d’été.' },
          { q: 'Montrez que le tourisme a transformé les espaces de montagne et qu’il doit aujourd’hui évoluer.',
            r: 'À partir des années 1960, le plan neige a aménagé dans les Alpes françaises des stations de ski en altitude, parfois créées de toutes pièces (stations intégrées comme Avoriaz ou Les Arcs), avec immeubles, remontées mécaniques et routes : le tourisme a fait revivre des vallées qui se dépeuplaient, mais il a aussi transformé les paysages et créé une dépendance au ski. Aujourd’hui, le changement climatique réduit l’enneigement, surtout en moyenne montagne, et certaines stations ont fermé. Les territoires doivent donc se diversifier : tourisme « quatre saisons » (randonnée, VTT, thermalisme, patrimoine), réhabilitation des logements anciens, préservation des paysages et de la biodiversité.' }],
        ['Comprendre les nouvelles mobilités touristiques venues des pays émergents.',
          { q: 'Quel pays émergent est devenu l’un des principaux pays de départ de touristes internationaux ?',
            r: 'La Chine.' },
          { q: 'Expliquez pourquoi les touristes des pays émergents sont de plus en plus nombreux et quelles en sont les conséquences.',
            r: 'Avec la croissance économique, des centaines de millions de personnes appartiennent désormais aux classes moyennes en Chine, en Inde, au Brésil ou dans le Golfe : elles disposent de revenus et de congés suffisants pour voyager. Les gouvernements ont assoupli les conditions de sortie (Chine) et les liaisons aériennes se sont multipliées. Avant la pandémie, la Chine était le premier pays au monde pour les dépenses de tourisme international. Ces touristes voyagent d’abord dans leur propre région (Asie), puis vers l’Europe et l’Amérique. Les destinations s’adaptent (guides parlant chinois, paiements par téléphone), et le tourisme mondial devient plus multipolaire.' }],
        ['Comprendre les inégalités face au tourisme.',
          { q: 'Tout le monde part-il en vacances ? Justifiez.',
            r: 'Non : une grande partie de l’humanité ne voyage jamais pour le tourisme international, faute de moyens ; même en France, environ 4 personnes sur 10 ne partent pas en vacances chaque année.' },
          { q: 'Montrez que le tourisme international reste une pratique inégalement partagée.',
            r: 'Le tourisme international est d’abord pratiqué par les habitants des pays riches (Europe, Amérique du Nord, Japon) et par les classes moyennes et aisées des pays émergents. La majorité de l’humanité, notamment en Afrique et en Asie du Sud, n’a pas les moyens de voyager à l’étranger. Il existe aussi des obstacles administratifs : les ressortissants des pays pauvres obtiennent plus difficilement des visas. Même dans les pays riches, une part importante de la population ne part pas en vacances (environ 4 Français sur 10 chaque année) pour des raisons financières, de santé ou d’âge. Les flux touristiques reflètent donc les inégalités de richesse dans le monde.' }],
        ['Mettre en relation mobilités touristiques et migrations.',
          { q: 'Quelle différence fait-on entre un touriste et un migrant ?',
            r: 'Le touriste se déplace temporairement (moins d’un an) puis rentre chez lui ; le migrant s’installe durablement dans un autre pays.' },
          { q: 'Comparez les mobilités touristiques et les migrations internationales : points communs et différences.',
            r: 'Points communs : ce sont deux formes de mobilités humaines transnationales en forte croissance, favorisées par la mondialisation, la baisse du coût des transports et la circulation de l’information ; elles relient des territoires et transforment les lieux d’arrivée. Différences : le tourisme est un déplacement temporaire et choisi, pratiqué surtout par les habitants des pays riches et émergents, qui dépensent de l’argent dans les pays visités ; la migration est une installation durable, souvent motivée par la nécessité (travail, sécurité). Les frontières sont aussi inégalement ouvertes : elles accueillent volontiers les touristes mais contrôlent davantage les migrants, surtout venus des pays pauvres. Les deux phénomènes se croisent parfois : les métiers du tourisme emploient de nombreux migrants.' }],
      ],
    },
  ],
};

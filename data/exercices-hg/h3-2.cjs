// Histoire 3e · Thème 2 · Le monde depuis 1945
const OTAN_1960 = ['United Kingdom', 'France', 'Belgium', 'Netherlands', 'Luxembourg', 'Norway', 'Denmark', 'Iceland', 'Portugal', 'Italy', 'Greece', 'Turkey', 'Germany'];
const VARSOVIE_1960 = ['Russia', 'Ukraine', 'Belarus', 'Moldova', 'Estonia', 'Latvia', 'Lithuania', 'Georgia', 'Armenia', 'Azerbaijan', 'Kazakhstan', 'Poland', 'Czechia', 'Slovakia', 'Hungary', 'Romania', 'Bulgaria', 'Albania'];
const NON_ALIGNES = ['Serbia', 'Croatia', 'Slovenia', 'Bosnia and Herz.', 'Montenegro', 'Macedonia', 'Kosovo'];
// RDA : tracé simplifié (anneau dans le sens horaire)
const RDA = [[10.9, 54.0], [12.3, 54.45], [14.2, 53.95], [14.4, 53.3], [14.6, 52.6], [14.75, 52.0], [14.95, 51.1], [14.3, 50.9], [13.0, 50.45], [12.1, 50.3], [11.6, 50.4],
  [10.6, 50.35], [10.1, 50.6], [9.95, 51.0], [10.2, 51.4], [10.6, 51.9], [10.95, 52.5], [10.6, 52.9], [10.75, 53.6], [10.9, 54.0]];
const UE = {
  1957: ['France', 'Germany', 'Italy', 'Belgium', 'Netherlands', 'Luxembourg'],
  1973: ['United Kingdom', 'Ireland', 'Denmark'],
  1981: ['Greece'], 1986: ['Spain', 'Portugal'], 1995: ['Austria', 'Finland', 'Sweden'],
  2004: ['Poland', 'Czechia', 'Slovakia', 'Hungary', 'Slovenia', 'Estonia', 'Latvia', 'Lithuania', 'Cyprus', 'Malta'],
  2007: ['Romania', 'Bulgaria'], 2013: ['Croatia'],
};
const COUL_UE = { 1957: '#1e3a8a', 1973: '#2563eb', 1981: '#0891b2', 1986: '#0d9488', 1995: '#16a34a', 2004: '#f59e0b', 2007: '#ea580c', 2013: '#dc2626' };

module.exports = {
  discipline: 'histoire', classe: '3e',
  thematique: 'Le monde depuis 1945',
  figures(L) {
    const pays = {};
    OTAN_1960.forEach(n => { pays[n] = '#3b82f6'; });
    VARSOVIE_1960.forEach(n => { pays[n] = '#ef4444'; });
    NON_ALIGNES.forEach(n => { pays[n] = '#a3a3a3'; });
    L.carte({ nom: 'h32-carte-guerre-froide.svg', titre: 'L’Europe coupée en deux blocs (vers 1960)', etendue: [[-12, 35], [42, 66]], largeur: 640, pays,
      regions: { type: 'FeatureCollection', features: [{ type: 'Feature', geometry: { type: 'Polygon', coordinates: [RDA] }, couleur: '#ef4444', trait: '#7f1d1d', epaisseur: 0.8 }] },
      points: [{ lon: 13.4, lat: 52.52, label: 'Berlin', pos: 'h', couleur: '#111827' }],
      legende: [{ couleur: '#3b82f6', label: 'Pays membres de l’OTAN (alliés des États-Unis)' }, { couleur: '#ef4444', label: 'URSS et démocraties populaires (pacte de Varsovie)' },
        { couleur: '#a3a3a3', label: 'Yougoslavie (communiste, non alignée)' }, { couleur: '#f1efe6', label: 'Pays neutres ou non membres' }], legendeDessous: true,
      source: 'Fond de carte : Natural Earth (frontières actuelles) ; tracé de la RDA simplifié' });

    const paysUE = {};
    for (const [an, liste] of Object.entries(UE)) liste.forEach(n => { paysUE[n] = COUL_UE[an]; });
    L.carte({ nom: 'h32-carte-elargissements-ue.svg', titre: 'Les élargissements de la construction européenne (1957-2013)', etendue: [[-12, 34], [35, 66]], largeur: 640, pays: paysUE,
      legende: [
        { couleur: COUL_UE[1957], label: '1957 : les six fondateurs' }, { couleur: COUL_UE[1973], label: '1973 (R.-U. sorti en 2020)' }, { couleur: COUL_UE[1981], label: '1981' },
        { couleur: COUL_UE[1986], label: '1986' }, { couleur: COUL_UE[1995], label: '1995' }, { couleur: COUL_UE[2004], label: '2004' }, { couleur: COUL_UE[2007], label: '2007' }, { couleur: COUL_UE[2013], label: '2013' },
      ], legendeDessous: true,
      source: 'Fond de carte : Natural Earth (frontières actuelles)' });

    L.frise({ nom: 'h32-frise-decolonisation.svg', titre: 'Quelques étapes des indépendances', debut: 1940, fin: 1970, pas: 5,
      evenements: [
        { date: 1947, texte: '1947\nIndépendance\nde l’Inde', haut: true, niveau: 1 }, { date: 1949, texte: '1949\nIndonésie', haut: false, niveau: 1 },
        { date: 1954, texte: '1954\nDiên Biên Phu', haut: true, niveau: 2 }, { date: 1955, texte: '1955\nConférence\nde Bandung', haut: false, niveau: 2 },
        { date: 1956, texte: '1956\nMaroc et Tunisie', haut: true, niveau: 1, ancre: 'start' }, { date: 1960, texte: '1960\n« Année de l’Afrique »', haut: false, niveau: 1 },
        { date: 1962, texte: '1962\nIndépendance\nde l’Algérie', haut: true, niveau: 2, ancre: 'start' },
      ] });
  },
  sousThemes: [
    {
      nom: 'Indépendances et construction de nouveaux États',
      synthese: `**La décolonisation (1945-1975)**

**Les causes** : affaiblissement des métropoles européennes par la guerre, essor des **nationalismes** (élites formées en Europe, participation des colonisés à la guerre), soutien de l'**ONU** (droit des peuples à disposer d'eux-mêmes) et des deux Grands, hostiles aux empires coloniaux.

**Des indépendances négociées ou conquises par la guerre** :
- l'**Inde** obtient son indépendance du Royaume-Uni en **1947**, après la lutte non violente de **Gandhi** ; elle est partagée avec le Pakistan, dans de terribles violences ;
- l'**Indochine** française : guerre de 1946 à 1954, défaite française à **Diên Biên Phu** (mai 1954), accords de **Genève** ;
- l'Afrique noire française devient indépendante de façon surtout négociée, en **1960** (« année de l'Afrique ») ;
- l'**Algérie** : guerre de 1954 à 1962 (FLN contre l'armée française, plus d'un million de pieds-noirs), accords d'**Évian** (mars 1962), indépendance le **5 juillet 1962**.

**Les nouveaux États** affirment leur place : conférence de **Bandung** (1955), mouvement des **non-alignés**, « **tiers-monde** ». Ils doivent construire un État, une nation et une économie, souvent dépendante des anciennes métropoles.`,
      definitions: `Décolonisation : processus par lequel les colonies accèdent à l'indépendance.
Nationalisme : ici, volonté d'un peuple colonisé de former une nation indépendante.
Non-violence : forme de lutte qui refuse la violence (désobéissance civile, boycott), défendue par Gandhi.
Tiers-monde : expression (Alfred Sauvy, 1952) qui désigne les pays pauvres, souvent nouvellement indépendants, qui n'appartiennent à aucun des deux blocs.
Non-alignement : refus de s'aligner sur l'un des deux blocs de la guerre froide.
Pieds-noirs : Européens d'Algérie.
FLN : Front de libération nationale, mouvement indépendantiste algérien.`,
      notions: [
        ['Situer les grandes étapes de la décolonisation.',
          { e: 'Document : frise « Quelques étapes des indépendances ».', fig: 'h32-frise-decolonisation.svg',
            q: 'D’après la frise, en quelle année l’Inde et l’Algérie deviennent-elles indépendantes ? Quelle année est appelée « année de l’Afrique » ?',
            r: 'L’Inde devient indépendante en 1947, l’Algérie en 1962. L’année 1960 est appelée « année de l’Afrique » car 17 pays africains, dont la plupart des colonies françaises d’Afrique noire, deviennent indépendants.' },
          { e: 'Document : frise « Quelques étapes des indépendances ».', fig: 'h32-frise-decolonisation.svg',
            q: 'À l’aide de la frise, montrez que la décolonisation se fait en plusieurs vagues et expliquez pourquoi elle se produit après 1945.',
            r: 'La décolonisation commence en Asie après la guerre (Inde 1947, Indonésie 1949, fin de la guerre d’Indochine en 1954), puis touche l’Afrique du Nord (Maroc et Tunisie en 1956, Algérie en 1962) et l’Afrique noire, surtout en 1960. La conférence de Bandung (1955) marque l’affirmation des peuples colonisés et des nouveaux États. Ce mouvement s’explique par l’affaiblissement des puissances coloniales après la Seconde Guerre mondiale, l’essor des mouvements nationalistes, la participation des colonisés à l’effort de guerre, et le soutien de l’ONU, des États-Unis et de l’URSS au droit des peuples à disposer d’eux-mêmes.' }],
        ['Connaître l’indépendance de l’Inde.',
          { q: 'Qui est Gandhi et quelle méthode de lutte utilise-t-il contre la domination britannique ?',
            r: 'Gandhi est le principal dirigeant du mouvement pour l’indépendance de l’Inde. Il utilise la non-violence et la désobéissance civile : boycott des produits britanniques, marche du sel (1930), grèves, refus d’obéir aux lois injustes.' },
          { q: 'Montrez que l’indépendance de l’Inde est obtenue de manière négociée, mais dans la violence.',
            r: 'Le parti du Congrès, mené par Gandhi et Nehru, réclame l’indépendance par des méthodes non violentes. Affaibli par la guerre, le Royaume-Uni accepte de négocier et l’Inde devient indépendante en août 1947. Mais les tensions entre hindous et musulmans conduisent à la partition du territoire entre l’Union indienne, à majorité hindoue, et le Pakistan, à majorité musulmane. Elle provoque des déplacements de population massifs (plus de 10 millions de personnes) et des massacres qui font des centaines de milliers de morts ; Gandhi lui-même est assassiné en 1948 par un extrémiste hindou.' }],
        ['Connaître la guerre d’Algérie et l’indépendance.',
          { q: 'Quelles sont les dates de la guerre d’Algérie ? Quels accords y mettent fin ?',
            r: 'La guerre d’Algérie dure de 1954 (1er novembre, « Toussaint rouge ») à 1962. Les accords d’Évian (18 mars 1962) y mettent fin, et l’Algérie devient indépendante le 5 juillet 1962.' },
          { q: 'Expliquez pourquoi l’indépendance de l’Algérie a été obtenue au terme d’une longue guerre.',
            r: 'L’Algérie est considérée comme une partie de la France (trois départements), où vivent environ un million d’Européens (pieds-noirs) attachés à l’« Algérie française », tandis que la majorité musulmane subit l’inégalité. Le FLN déclenche l’insurrection le 1er novembre 1954 ; la France envoie des centaines de milliers de soldats, dont des appelés du contingent. La guerre est violente des deux côtés (attentats, torture, exécutions, déplacements de populations). La crise politique ramène de Gaulle au pouvoir en 1958 et provoque la fin de la IVe République ; il se résout à l’autodétermination. Les accords d’Évian (mars 1962) aboutissent à l’indépendance le 5 juillet 1962, suivie de l’exode des pieds-noirs et du massacre de nombreux harkis.' }],
        ['Comprendre l’affirmation du tiers-monde.',
          { q: 'Qu’est-ce que la conférence de Bandung (1955) ?',
            r: 'C’est une conférence réunissant en Indonésie 29 pays d’Asie et d’Afrique, dont beaucoup récemment indépendants. Ils y condamnent le colonialisme et affirment leur volonté de ne pas dépendre des deux Grands.' },
          { q: 'Montrez que les nouveaux États cherchent à peser dans le monde de la guerre froide.',
            r: 'Les nouveaux États sont nombreux et pauvres : le démographe Alfred Sauvy les désigne en 1952 par l’expression « tiers-monde ». À la conférence de Bandung (1955), des pays d’Asie et d’Afrique condamnent le colonialisme et soutiennent les peuples encore colonisés. Le mouvement des non-alignés, fondé à Belgrade en 1961 autour de Nehru (Inde), Nasser (Égypte) et Tito (Yougoslavie), refuse de s’aligner sur les États-Unis ou l’URSS. À l’ONU, où ils deviennent majoritaires, ces États réclament un rééquilibrage des relations économiques entre pays riches et pays pauvres. En pratique, beaucoup se rapprochent toutefois de l’un des deux blocs.' }],
        ['Connaître les difficultés de la construction des nouveaux États.',
          { q: 'Citez deux difficultés auxquelles les nouveaux États indépendants sont confrontés.',
            r: 'Le sous-développement et la pauvreté, la dépendance économique envers les anciennes métropoles, des frontières héritées de la colonisation, des conflits internes, l’instabilité politique (coups d’État, dictatures), le manque de cadres formés.' },
          { q: 'Expliquez pourquoi la construction des nouveaux États est souvent difficile après l’indépendance.',
            r: 'Les nouveaux États doivent bâtir une administration, une armée, une école et une économie, alors que les cadres formés sont peu nombreux. Leur économie, héritée de la colonisation, repose souvent sur l’exportation de quelques matières premières dont les prix varient, et reste dépendante des anciennes métropoles : on parle de néocolonialisme. Les frontières, tracées par les colonisateurs, regroupent des peuples divers ou en séparent d’autres, ce qui provoque des conflits (guerre du Biafra au Nigeria). Beaucoup de régimes deviennent autoritaires (partis uniques, coups d’État) et sont parfois entraînés dans la rivalité des deux Grands.' }],
        ['Comprendre la guerre d’Indochine.',
          { q: 'Quelle bataille marque la défaite de la France en Indochine en 1954 ?',
            r: 'La bataille de Diên Biên Phu (mars-mai 1954), remportée par le Viêt Minh de Hô Chi Minh.' },
          { q: 'Montrez que la guerre d’Indochine est à la fois une guerre de décolonisation et un conflit de la guerre froide.',
            r: 'En 1945, Hô Chi Minh, chef du Viêt Minh communiste, proclame l’indépendance du Vietnam ; la France veut rétablir son autorité et la guerre éclate en 1946. C’est d’abord une guerre de décolonisation. Mais à partir de 1949-1950, la Chine devenue communiste soutient le Viêt Minh, tandis que les États-Unis financent largement l’effort de guerre français : le conflit s’inscrit dans la guerre froide. Après la défaite de Diên Biên Phu (mai 1954), les accords de Genève reconnaissent l’indépendance du Vietnam, du Laos et du Cambodge et partagent le Vietnam en deux le long du 17e parallèle : un Nord communiste et un Sud soutenu par les États-Unis, ce qui conduit à la guerre du Vietnam.' }],
      ],
    },
    {
      nom: 'Un monde bipolaire au temps de la guerre froide',
      synthese: `**La guerre froide (1947-1991)**

**Deux blocs opposés** : à partir de **1947**, les **États-Unis** (démocratie libérale, capitalisme) et l'**URSS** (régime communiste, économie planifiée) s'affrontent sans guerre directe, par peur de l'arme nucléaire (l'URSS a la bombe en 1949) : c'est la **guerre froide**.
- 1947 : doctrine **Truman** (endiguement du communisme) et plan **Marshall** ; doctrine **Jdanov** (rapport sur les deux camps).
- Alliances militaires : **OTAN** (1949) et **pacte de Varsovie** (1955).
- Un « **rideau de fer** » (Churchill, 1946) coupe l'Europe en deux.

**Berlin, symbole de la guerre froide** : **blocus** de Berlin-Ouest (1948-1949) ; création de la **RFA** et de la **RDA** (1949) ; construction du **mur de Berlin** (13 août **1961**) pour arrêter la fuite des Allemands de l'Est.

**Des crises et des guerres périphériques** : guerre de **Corée** (1950-1953), crise de **Cuba** (1962, le monde au bord de la guerre nucléaire), guerre du **Vietnam**, Afghanistan (1979). Des périodes de **détente** alternent avec des périodes de tension.

**La fin de la guerre froide** : réformes de **Gorbatchev** (1985), **chute du mur de Berlin** (**9 novembre 1989**), réunification allemande (1990), **disparition de l'URSS** (décembre **1991**).`,
      definitions: `Guerre froide : affrontement entre les États-Unis et l'URSS de 1947 à 1991, sans guerre directe entre eux.
Bloc : ensemble de pays alliés autour d'une superpuissance.
Rideau de fer : frontière fortifiée séparant l'Europe de l'Ouest et l'Europe de l'Est communiste.
Endiguement : politique américaine visant à empêcher l'expansion du communisme.
Dissuasion nucléaire : stratégie qui consiste à décourager l'ennemi d'attaquer par la menace de représailles nucléaires.
Démocratie populaire : nom donné aux régimes communistes d'Europe de l'Est contrôlés par l'URSS.
OTAN : Organisation du traité de l'Atlantique Nord, alliance militaire fondée en 1949 autour des États-Unis.`,
      notions: [
        ['Caractériser l’affrontement des deux blocs.',
          { e: 'Document : carte « L’Europe coupée en deux blocs (vers 1960) ».', fig: 'h32-carte-guerre-froide.svg',
            q: 'D’après la carte, citez deux pays membres de l’OTAN et deux pays du bloc soviétique.',
            r: 'OTAN : par exemple la France, le Royaume-Uni, l’Italie, la RFA (Allemagne de l’Ouest), la Norvège. Bloc soviétique : par exemple l’URSS, la Pologne, la Hongrie, la Roumanie, la RDA (Allemagne de l’Est), la Tchécoslovaquie.' },
          { e: 'Document : carte « L’Europe coupée en deux blocs (vers 1960) ».', fig: 'h32-carte-guerre-froide.svg',
            q: 'À l’aide de la carte, montrez que l’Europe est au cœur de l’affrontement entre les deux blocs pendant la guerre froide.',
            r: 'La carte montre une Europe divisée en deux : à l’ouest, les démocraties libérales alliées des États-Unis au sein de l’OTAN (1949) ; à l’est, l’URSS et les démocraties populaires, régimes communistes contrôlés par Moscou et réunis dans le pacte de Varsovie (1955). La frontière entre les deux blocs, le « rideau de fer », traverse l’Allemagne, elle-même divisée en RFA et RDA, et Berlin, enclavée en RDA. Quelques pays restent neutres (Suède, Finlande, Suisse, Autriche) et la Yougoslavie de Tito est communiste mais non alignée. Les deux blocs s’opposent par leurs modèles politiques et économiques et entretiennent en Europe d’importantes forces armées, y compris nucléaires.' }],
        ['Connaître la situation de Berlin pendant la guerre froide.',
          { e: 'Document : construction du mur de Berlin, photographie du 20 novembre 1961 (Archives nationales des États-Unis).', fig: 'h32-mur-berlin-1961.jpg', src: 'Domaine public, Wikimedia Commons',
            q: 'Que montre cette photographie ? Quand le mur de Berlin a-t-il commencé à être construit ?',
            r: 'Elle montre des ouvriers et des grues qui construisent et renforcent un mur en béton dans Berlin. La construction du mur a commencé dans la nuit du 12 au 13 août 1961.' },
          { e: 'Document : construction du mur de Berlin, photographie du 20 novembre 1961 (Archives nationales des États-Unis).', fig: 'h32-mur-berlin-1961.jpg', src: 'Domaine public, Wikimedia Commons',
            q: 'Expliquez pourquoi le mur de Berlin est construit en 1961 et pourquoi il devient le symbole de la guerre froide.',
            r: 'Après 1945, Berlin, située en zone soviétique, est partagée entre les vainqueurs. En 1948-1949, Staline organise le blocus de Berlin-Ouest, surmonté par un pont aérien américain ; en 1949 naissent la RFA et la RDA. Berlin-Ouest, liée à la RFA, devient une vitrine du monde occidental et un point de passage pour des millions d’Allemands de l’Est qui fuient la RDA (environ 2,7 millions entre 1949 et 1961). Pour arrêter cette hémorragie, les autorités de la RDA, avec l’accord de l’URSS, construisent le mur à partir du 13 août 1961. Il coupe la ville en deux, sépare des familles ; plus d’une centaine de personnes sont tuées en tentant de le franchir. Il matérialise le rideau de fer jusqu’à sa chute le 9 novembre 1989.' }],
        ['Connaître la crise de Cuba.',
          { q: 'Quel est l’événement à l’origine de la crise de Cuba en octobre 1962 ?',
            r: 'Les États-Unis découvrent que l’URSS installe à Cuba, île communiste proche de leurs côtes, des rampes de lancement de missiles nucléaires capables d’atteindre le territoire américain.' },
          { q: 'Expliquez pourquoi la crise de Cuba est le moment le plus dangereux de la guerre froide et comment elle se termine.',
            r: 'En octobre 1962, les États-Unis de Kennedy découvrent des missiles nucléaires soviétiques en cours d’installation à Cuba, devenue communiste avec Fidel Castro. Kennedy décide un blocus naval de l’île et exige le retrait des missiles : pendant treize jours, le monde craint une guerre nucléaire entre les deux Grands. Finalement, Khrouchtchev accepte de retirer les missiles en échange de la promesse américaine de ne pas envahir Cuba (et, secrètement, du retrait de missiles américains en Turquie). La crise montre l’efficacité de la dissuasion nucléaire et conduit à une période de détente : installation d’un « téléphone rouge » entre Washington et Moscou (1963), premiers accords de limitation des armements.' }],
        ['Connaître des conflits périphériques de la guerre froide.',
          { q: 'Quelle guerre oppose de 1950 à 1953 deux États soutenus l’un par les États-Unis, l’autre par la Chine et l’URSS ?',
            r: 'La guerre de Corée, entre la Corée du Nord communiste et la Corée du Sud.' },
          { q: 'Expliquez, à partir d’un exemple, pourquoi les deux Grands s’affrontent de manière indirecte pendant la guerre froide.',
            r: 'Les États-Unis et l’URSS possèdent l’arme nucléaire : une guerre directe risquerait de détruire les deux camps. Ils s’affrontent donc indirectement, en soutenant des camps opposés dans des conflits périphériques. Ainsi, au Vietnam, les États-Unis interviennent massivement (jusqu’à plus de 500 000 soldats) pour soutenir le Sud contre le Nord communiste, aidé par l’URSS et la Chine ; malgré leur puissance, ils se retirent en 1973, et le Vietnam est réunifié sous le régime communiste en 1975. De même, en Corée (1950-1953) ou en Afghanistan (intervention soviétique de 1979 à 1989), la guerre froide devient « chaude » ailleurs qu’en Europe.' }],
        ['Comprendre la fin de la guerre froide.',
          { q: 'Quand le mur de Berlin tombe-t-il ? Quand l’URSS disparaît-elle ?',
            r: 'Le mur de Berlin tombe le 9 novembre 1989 ; l’URSS disparaît en décembre 1991.' },
          { q: 'Expliquez comment la guerre froide prend fin entre 1985 et 1991.',
            r: 'L’URSS est affaiblie par une économie en crise, la course aux armements et la guerre en Afghanistan. Arrivé au pouvoir en 1985, Mikhaïl Gorbatchev lance des réformes (perestroïka, glasnost) et renonce à intervenir militairement en Europe de l’Est. En 1989, les démocraties populaires se libèrent du communisme (Pologne, Hongrie…) ; le 9 novembre 1989, le mur de Berlin est ouvert sous la pression des Allemands de l’Est. L’Allemagne est réunifiée le 3 octobre 1990, le pacte de Varsovie est dissous en 1991. Après l’échec d’un coup d’État conservateur à Moscou (août 1991), les républiques soviétiques proclament leur indépendance et l’URSS disparaît en décembre 1991. Les États-Unis restent la seule superpuissance.' }],
        ['Comparer les deux modèles de la guerre froide.',
          { q: 'Quel système économique domine aux États-Unis et lequel en URSS ?',
            r: 'Aux États-Unis, le capitalisme libéral (propriété privée, libre entreprise, marché) ; en URSS, le communisme avec une économie planifiée et collectivisée, dirigée par l’État.' },
          { q: 'Comparez les modèles politiques, économiques et sociaux défendus par les États-Unis et par l’URSS.',
            r: 'Les États-Unis défendent la démocratie libérale : élections libres et pluralistes, libertés individuelles (expression, presse, religion), économie capitaliste fondée sur la propriété privée, la libre entreprise et la société de consommation. L’URSS défend le modèle communiste : un parti unique qui dirige l’État, une économie planifiée où l’État possède les moyens de production, et un idéal d’égalité sociale ; mais les libertés y sont étroitement limitées (censure, police politique, répression des opposants). Chaque camp prétend représenter le progrès et la paix, et utilise la propagande, la culture, le sport et la conquête spatiale pour démontrer sa supériorité.' }],
      ],
    },
    {
      nom: 'Affirmation et mise en œuvre du projet européen',
      synthese: `**La construction européenne depuis 1950**

**Les origines** : après deux guerres mondiales, des Européens veulent garantir la **paix** par la coopération et la reconstruction, dans le contexte de la guerre froide. Le **9 mai 1950**, **Robert Schuman** propose de mettre en commun le charbon et l'acier français et allemands : **CECA** (1951). Jean Monnet est l'inspirateur de cette méthode.

**Les étapes** :
- **traités de Rome (1957)** : création de la **CEE** (Communauté économique européenne, marché commun) par six pays (France, RFA, Italie, Belgique, Pays-Bas, Luxembourg) ;
- élargissements successifs : 1973 (Royaume-Uni, Irlande, Danemark), 1981, 1986, 1995, **2004** (dix pays dont la plupart d'Europe de l'Est), 2007, 2013 ;
- **traité de Maastricht (1992)** : création de l'**Union européenne**, de la citoyenneté européenne et décision de créer une monnaie unique, l'**euro** (en circulation en **2002**) ;
- **espace Schengen** : libre circulation des personnes (accords de 1985, appliqués en 1995).

**Des débats et des crises** : refus de la Constitution européenne par la France et les Pays-Bas (2005), crise de la zone euro, **Brexit** (sortie du Royaume-Uni en **2020**).`,
      definitions: `CECA : Communauté européenne du charbon et de l'acier (1951).
CEE : Communauté économique européenne créée par les traités de Rome (1957).
Marché commun : espace où les marchandises circulent sans droits de douane.
Union européenne : nom de la construction européenne depuis le traité de Maastricht (1992).
Euro : monnaie unique européenne, en circulation depuis 2002.
Espace Schengen : espace de libre circulation des personnes, sans contrôle aux frontières intérieures.
Brexit : sortie du Royaume-Uni de l'Union européenne (2020).`,
      notions: [
        ['Connaître les débuts de la construction européenne.',
          { e: 'Document : « L’Europe ne se fera pas d’un coup, ni dans une construction d’ensemble : elle se fera par des réalisations concrètes créant d’abord une solidarité de fait. […] Le gouvernement français propose de placer l’ensemble de la production franco-allemande de charbon et d’acier sous une Haute Autorité commune. » Déclaration de Robert Schuman, 9 mai 1950.',
            q: 'Que propose Robert Schuman dans ce texte ?',
            r: 'Il propose de mettre en commun la production de charbon et d’acier de la France et de l’Allemagne sous une Haute Autorité commune, pour créer une « solidarité de fait » par des réalisations concrètes.' },
          { e: 'Document : « L’Europe ne se fera pas d’un coup, ni dans une construction d’ensemble : elle se fera par des réalisations concrètes créant d’abord une solidarité de fait. […] Le gouvernement français propose de placer l’ensemble de la production franco-allemande de charbon et d’acier sous une Haute Autorité commune. » Déclaration de Robert Schuman, 9 mai 1950.',
            q: 'Expliquez pourquoi le charbon et l’acier sont choisis et quel est l’objectif principal de cette proposition.',
            r: 'Le charbon et l’acier sont alors les bases de l’industrie et de l’armement : les mettre en commun rend une nouvelle guerre entre la France et l’Allemagne, ennemies en 1870, 1914 et 1939, « non seulement impensable, mais matériellement impossible ». L’objectif principal est donc la paix et la réconciliation franco-allemande, mais aussi la reconstruction économique de l’Europe de l’Ouest, dans le contexte de la guerre froide. La méthode est progressive, par étapes concrètes : la proposition aboutit à la CECA (1951), à six pays. Le 9 mai est devenu la Journée de l’Europe.' }],
        ['Connaître les grandes étapes de l’élargissement de l’Europe.',
          { e: 'Document : carte des élargissements de la construction européenne (1957-2013).', fig: 'h32-carte-elargissements-ue.svg',
            q: 'D’après la carte, quels sont les six pays fondateurs ? Quel élargissement fait entrer le plus grand nombre de pays ?',
            r: 'Les six fondateurs (1957) sont la France, la RFA, l’Italie, la Belgique, les Pays-Bas et le Luxembourg. L’élargissement de 2004 fait entrer le plus de pays : dix (Pologne, Tchéquie, Slovaquie, Hongrie, Slovénie, Estonie, Lettonie, Lituanie, Chypre et Malte).' },
          { e: 'Document : carte des élargissements de la construction européenne (1957-2013).', fig: 'h32-carte-elargissements-ue.svg',
            q: 'À l’aide de la carte, décrivez les grandes étapes de l’élargissement de l’Europe et expliquez l’importance de celui de 2004.',
            r: 'La construction européenne commence à six en 1957, en Europe de l’Ouest. Elle s’élargit vers le nord-ouest (Royaume-Uni, Irlande, Danemark en 1973), puis vers le sud après la chute des dictatures (Grèce en 1981, Espagne et Portugal en 1986), vers des pays neutres (Autriche, Finlande, Suède en 1995). L’élargissement de 2004 fait entrer dix pays, dont huit anciens pays communistes d’Europe centrale et orientale, suivis de la Roumanie et de la Bulgarie (2007) et de la Croatie (2013) : il symbolise la réunification de l’Europe après la guerre froide. Le Royaume-Uni est sorti de l’Union en 2020 (Brexit) : l’UE compte aujourd’hui 27 membres.' }],
        ['Connaître le traité de Maastricht et l’euro.',
          { q: 'Que crée le traité de Maastricht signé en 1992 ?',
            r: 'Il crée l’Union européenne, la citoyenneté européenne et prévoit la création d’une monnaie unique, l’euro.' },
          { q: 'Montrez que le traité de Maastricht approfondit la construction européenne au-delà de l’économie.',
            r: 'Jusqu’aux années 1980, la construction européenne est surtout économique (marché commun, politique agricole commune, marché unique). Le traité de Maastricht (1992) crée l’Union européenne, qui ajoute à la coopération économique une politique étrangère et de sécurité commune et une coopération en matière de justice et de police. Il instaure une citoyenneté européenne : les citoyens des États membres peuvent circuler, s’installer, et voter aux élections municipales et européennes dans le pays où ils résident. Il prévoit enfin l’union monétaire : l’euro est créé en 1999 et circule en pièces et billets depuis 2002. Approuvé de justesse par référendum en France (51 % de oui), il montre aussi les débats que suscite l’Europe.' }],
        ['Identifier les institutions et réalisations de l’Union européenne.',
          { q: 'Comment sont élus les députés du Parlement européen ?',
            r: 'Ils sont élus au suffrage universel direct par les citoyens européens, tous les cinq ans, depuis 1979.' },
          { q: 'Citez trois réalisations concrètes de l’Union européenne dans la vie des citoyens et expliquez-les.',
            r: 'L’euro, monnaie commune à une vingtaine de pays de l’Union, facilite les échanges et les voyages. L’espace Schengen permet de circuler sans contrôle aux frontières intérieures. Le programme Erasmus permet à des étudiants, apprentis et enseignants d’étudier ou de se former dans un autre pays européen. On peut citer aussi le marché unique (libre circulation des marchandises, des services, des capitaux et des personnes), les fonds européens pour le développement des régions, la politique agricole commune ou les normes communes de protection des consommateurs et de l’environnement.' }],
        ['Comprendre les débats et les crises de l’Union européenne.',
          { q: 'Qu’est-ce que le Brexit ?',
            r: 'C’est la sortie du Royaume-Uni de l’Union européenne, décidée par référendum en 2016 et effective le 31 janvier 2020.' },
          { q: 'Montrez que la construction européenne suscite des débats et traverse des crises depuis les années 2000.',
            r: 'La construction européenne divise les opinions : certains veulent une Europe plus intégrée, presque fédérale, d’autres défendent la souveraineté des États. En 2005, les Français et les Néerlandais rejettent par référendum le projet de Constitution européenne. La crise financière de 2008 provoque une crise de la zone euro (Grèce). Les arrivées de migrants (2015) divisent les États membres. En 2016, les Britanniques votent pour sortir de l’Union : le Brexit devient effectif en 2020. L’abstention aux élections européennes et la montée des partis eurosceptiques témoignent d’une certaine défiance. Pourtant, l’UE reste attractive : d’autres pays demandent à y adhérer.' }],
      ],
    },
    {
      nom: 'Enjeux et conflits dans le monde après 1989',
      synthese: `**Le monde depuis 1989**

**La fin du monde bipolaire** : après la chute du mur et la disparition de l'URSS (1991), les **États-Unis** sont la seule superpuissance (« hyperpuissance »). On espère un « nouvel ordre mondial » fondé sur l'ONU (guerre du Golfe, 1991).

**Un monde instable** :
- conflits liés aux nationalismes et aux identités : guerres en **ex-Yougoslavie** (1991-1999, siège de Sarajevo, massacre de **Srebrenica** en 1995), génocide des **Tutsi** au **Rwanda** (**1994**, environ 800 000 morts) ;
- montée du **terrorisme islamiste** : attentats du **11 septembre 2001** contre les États-Unis (Al-Qaïda), guerres d'Afghanistan (2001) et d'Irak (2003) ; organisation État islamique ; attentats en Europe (Paris, 2015) ;
- retour des rivalités de puissances : la **Russie** (annexion de la Crimée en 2014, invasion de l'**Ukraine** en **2022**) ;
- affirmation de nouvelles puissances, comme la **Chine**, dans un monde **multipolaire**.

**Les acteurs de la régulation** : l'**ONU** (casques bleus, Conseil de sécurité), les organisations régionales, la justice internationale (Cour pénale internationale, 2002), les ONG.`,
      definitions: `Monde bipolaire : monde dominé par deux superpuissances (guerre froide).
Monde multipolaire : monde où plusieurs puissances s'affirment.
Hyperpuissance : puissance qui domine dans tous les domaines (militaire, économique, culturel) : les États-Unis après 1991.
Terrorisme : usage de la violence contre des civils pour créer un climat de peur et atteindre des objectifs politiques.
Génocide : extermination volontaire et programmée d'un groupe humain en raison de son appartenance.
Casques bleus : soldats de l'ONU chargés de maintenir la paix.`,
      notions: [
        ['Comprendre le monde après la guerre froide.',
          { q: 'Quelle puissance domine le monde après la disparition de l’URSS en 1991 ?',
            r: 'Les États-Unis, restés la seule superpuissance.' },
          { q: 'Montrez que l’espoir d’un monde pacifié après 1991 est vite déçu.',
            r: 'La fin de la guerre froide fait espérer un « nouvel ordre mondial », fondé sur la démocratie, l’économie de marché et le rôle de l’ONU, qui autorise en 1991 la guerre contre l’Irak pour libérer le Koweït. Mais les conflits se multiplient : guerres liées aux nationalismes en ex-Yougoslavie (1991-1999), génocide des Tutsi au Rwanda (1994), conflits en Afrique et au Moyen-Orient. Le terrorisme islamiste frappe les États-Unis le 11 septembre 2001, entraînant les guerres d’Afghanistan et d’Irak. Puis les rivalités de puissance reviennent avec l’affirmation de la Chine et de la Russie, qui envahit l’Ukraine en 2022. Le monde est devenu multipolaire et instable.' }],
        ['Connaître le génocide des Tutsi au Rwanda.',
          { q: 'En quelle année a lieu le génocide des Tutsi au Rwanda ? Combien de victimes fait-il environ ?',
            r: 'En 1994 (d’avril à juillet). Il fait environ 800 000 victimes, en majorité des Tutsi, ainsi que des Hutu opposés au génocide.' },
          { q: 'Expliquez pourquoi on parle de génocide au Rwanda en 1994 et pourquoi la communauté internationale est mise en cause.',
            r: 'D’avril à juillet 1994, le pouvoir extrémiste hutu organise l’extermination des Tutsi : préparée par une propagande raciste (radio des Mille Collines) et des listes de victimes, elle est exécutée par l’armée et des milices (Interahamwe), avec la participation d’une partie de la population. En trois mois, environ 800 000 personnes sont tuées, ce qui correspond à la définition du génocide : l’extermination volontaire et programmée d’un groupe en raison de son appartenance. La communauté internationale n’intervient pas à temps : l’ONU réduit ses casques bleus ; la France, alliée du régime rwandais, a été reconnue en 2021 (rapport Duclert) comme portant des « responsabilités lourdes et accablantes ». Un tribunal pénal international a été créé pour juger les responsables.' }],
        ['Connaître le terrorisme islamiste et ses conséquences.',
          { q: 'Que se passe-t-il le 11 septembre 2001 ?',
            r: 'Des terroristes du groupe Al-Qaïda détournent quatre avions de ligne aux États-Unis : deux détruisent les tours du World Trade Center à New York, un frappe le Pentagone à Washington, le quatrième s’écrase en Pennsylvanie. Près de 3 000 personnes sont tuées.' },
          { q: 'Montrez que les attentats du 11 septembre 2001 ouvrent une nouvelle période dans les relations internationales.',
            r: 'Pour la première fois, les États-Unis sont frappés sur leur sol par une organisation terroriste, Al-Qaïda, qui n’est pas un État : la menace devient mondiale et diffuse. Les États-Unis lancent une « guerre contre le terrorisme » : intervention en Afghanistan (2001) pour renverser les talibans qui abritaient Ben Laden, puis invasion de l’Irak (2003), décidée sans l’accord de l’ONU et contestée par la France. Ces guerres, longues et coûteuses, déstabilisent le Moyen-Orient et favorisent l’essor d’autres groupes comme l’État islamique, responsable d’attentats en Europe (Paris, 13 novembre 2015). La sécurité et le renseignement deviennent des priorités, ce qui pose la question de l’équilibre entre sécurité et libertés.' }],
        ['Comprendre les conflits en Europe après 1989.',
          { q: 'Quel pays est envahi par la Russie en février 2022 ?',
            r: 'L’Ukraine.' },
          { q: 'Montrez que l’Europe n’est pas épargnée par la guerre après la fin de la guerre froide, à travers deux exemples.',
            r: 'Après la dislocation de la Yougoslavie (1991), des guerres opposent Serbes, Croates et Bosniaques (1991-1995) puis touchent le Kosovo (1998-1999) : nettoyages ethniques, siège de Sarajevo, massacre de plus de 8 000 hommes et garçons bosniaques à Srebrenica en juillet 1995, qualifié de génocide par la justice internationale. L’OTAN intervient et un tribunal pénal international juge les responsables. Plus récemment, la Russie annexe la Crimée en 2014, puis envahit l’Ukraine le 24 février 2022 : c’est la plus grande guerre en Europe depuis 1945, qui provoque des dizaines de milliers de morts, des millions de réfugiés, et une forte mobilisation de l’Union européenne et de l’OTAN pour soutenir l’Ukraine.' }],
        ['Connaître le rôle de l’ONU et de la justice internationale.',
          { q: 'Quel organe de l’ONU est chargé du maintien de la paix et quels pays y disposent d’un droit de veto ?',
            r: 'Le Conseil de sécurité ; ses cinq membres permanents disposent d’un droit de veto : les États-Unis, la Russie, la Chine, le Royaume-Uni et la France.' },
          { q: 'Montrez que l’ONU et la justice internationale cherchent à réguler les conflits, mais que leur action a des limites.',
            r: 'L’ONU, créée en 1945, cherche à maintenir la paix : le Conseil de sécurité peut voter des sanctions ou autoriser l’usage de la force, et des casques bleus sont déployés dans de nombreux conflits. La justice internationale progresse : tribunaux pénaux internationaux pour l’ex-Yougoslavie (1993) et le Rwanda (1994), puis Cour pénale internationale (2002), qui juge les génocides, crimes contre l’humanité et crimes de guerre. Mais leur action est limitée : le droit de veto des cinq membres permanents bloque souvent les décisions (par exemple la Russie sur l’Ukraine), les casques bleus n’ont pas pu empêcher Srebrenica ou le génocide au Rwanda, et plusieurs grandes puissances, comme les États-Unis, la Chine ou la Russie, ne reconnaissent pas la Cour pénale internationale.' }],
      ],
    },
  ],
};

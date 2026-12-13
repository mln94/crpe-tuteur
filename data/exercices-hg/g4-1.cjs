// Géographie 4e · Thème 1 · L'urbanisation du monde
function schemaVille(L) {
  const cx = 250, cy = 200;
  const anneaux = [[190, '#dcfce7', 'Espaces ruraux sous influence urbaine'], [150, '#fef9c3', 'Couronne périurbaine (lotissements, zones commerciales)'],
    [105, '#fed7aa', 'Banlieues (grands ensembles, pavillons, zones d’activités)'], [62, '#fecaca', 'Péricentre (quartiers anciens rénovés)'], [28, '#dc2626', 'Centre (CBD : bureaux, commerces, sièges sociaux)']];
  let c = '';
  anneaux.forEach(([r, coul]) => { c += `<circle cx='${cx}' cy='${cy}' r='${r}' fill='${coul}' stroke='#6b7280' stroke-width='1'/>`; });
  // Axes de transport radiaux
  [0, 60, 120, 200, 290].forEach(a => { const t = a * Math.PI / 180; c += `<line x1='${cx}' y1='${cy}' x2='${cx + 190 * Math.cos(t)}' y2='${cy + 190 * Math.sin(t)}' stroke='#374151' stroke-width='2.5'/>`; });
  c += `<circle cx='${cx}' cy='${cy}' r='120' fill='none' stroke='#374151' stroke-width='2' stroke-dasharray='6 4'/>`;
  c += `<circle cx='${cx + 150 * Math.cos(0.5)}' cy='${cy + 150 * Math.sin(0.5)}' r='9' fill='#7c3aed'/>`;
  ['A', 'B', 'C', 'D', 'E'].forEach((l, i) => {
    const r = [5, 45, 84, 128, 170][i], x = cx - r * 0.72, y = cy - r * 0.72;
    if (i > 0) c += `<circle cx='${x}' cy='${y}' r='11' fill='#fff' stroke='#111827'/><text x='${x}' y='${y + 4.5}' text-anchor='middle' font-size='13' font-weight='700'>${l}</text>`;
  });
  c += `<circle cx='${cx}' cy='${cy}' r='11' fill='#fff' stroke='#111827'/><text x='${cx}' y='${cy + 4.5}' text-anchor='middle' font-size='13' font-weight='700'>A</text>`;
  const lx = 470;
  anneaux.slice().reverse().forEach(([, coul, t], i) => {
    const y = 50 + i * 34;
    c += `<rect x='${lx}' y='${y}' width='18' height='14' fill='${coul}' stroke='#6b7280'/><text x='${lx + 26}' y='${y + 11.5}' font-size='12.5'>${'ABCDE'[i]} : ${t.split(' (')[0]}</text>`;
    if (t.includes('(')) c += `<text x='${lx + 26}' y='${y + 26}' font-size='11' fill='#6b7280'>(${t.split(' (')[1]}</text>`;
  });
  c += `<line x1='${lx}' y1='237' x2='${lx + 18}' y2='237' stroke='#374151' stroke-width='2.5'/><text x='${lx + 26}' y='241' font-size='12.5'>Axes de transport (routes, voies ferrées)</text>`;
  c += `<line x1='${lx}' y1='262' x2='${lx + 18}' y2='262' stroke='#374151' stroke-width='2' stroke-dasharray='6 4'/><text x='${lx + 26}' y='266' font-size='12.5'>Rocade (boulevard périphérique)</text>`;
  c += `<circle cx='${lx + 9}' cy='287' r='7' fill='#7c3aed'/><text x='${lx + 26}' y='291' font-size='12.5'>Pôle secondaire (centre commercial, aéroport)</text>`;
  return L.schema({ nom: 'g41-schema-ville.svg', titre: 'L’organisation d’une grande ville : centre et périphéries (modèle)', largeur: 800, hauteur: 400, corps: c });
}

module.exports = {
  discipline: 'geographie', classe: '4e',
  thematique: 'L’urbanisation du monde',
  figures(L) {
    L.graphique({ nom: 'g41-graph-urbains.svg', titre: 'La part de la population mondiale vivant en ville', type: 'courbe',
      xs: ['1950', '2000', '2018', '2050*'], series: [{ valeurs: [30, 47, 55, 68], couleur: '#7c3aed' }], ymax: 100, ypas: 20, yLabel: '% de la population mondiale',
      fmt: (v) => `${v} %`, source: '* projection. Source : ONU, World Urbanization Prospects 2018. Intervalles de temps inégaux.' });
    L.carte({ nom: 'g41-carte-villes.svg', titre: 'Quelques grandes villes du monde', etendue: [[-125, -40], [150, 62]], projection: 'naturalEarth', largeur: 720, contourPays: false,
      points: [
        { lon: -74, lat: 40.7, label: 'New York', pos: 'd' }, { lon: -0.13, lat: 51.5, label: 'Londres', pos: 'h' }, { lon: 2.35, lat: 48.86, label: 'Paris', pos: 'g' }, { lon: 139.7, lat: 35.7, label: 'Tokyo', pos: 'h' },
        { lon: 121.5, lat: 31.2, label: 'Shanghai', pos: 'g', couleur: '#f59e0b' }, { lon: 77.2, lat: 28.6, label: 'Delhi', pos: 'h', couleur: '#f59e0b' }, { lon: 72.9, lat: 19.1, label: 'Mumbai', pos: 'g', couleur: '#f59e0b' },
        { lon: 31.2, lat: 30.0, label: 'Le Caire', pos: 'd', couleur: '#f59e0b' }, { lon: 3.4, lat: 6.5, label: 'Lagos', pos: 'b', couleur: '#f59e0b' }, { lon: -46.6, lat: -23.5, label: 'São Paulo', pos: 'd', couleur: '#f59e0b' },
        { lon: -99.1, lat: 19.4, label: 'Mexico', pos: 'g', couleur: '#f59e0b' }],
      legende: [{ couleur: '#dc2626', point: true, label: 'Villes mondiales de premier rang' }, { couleur: '#f59e0b', point: true, label: 'Autres mégapoles (plus de 10 millions d’habitants)' }],
      source: 'Fond de carte : Natural Earth' });
    schemaVille(L);
  },
  sousThemes: [
    {
      nom: 'Espaces et paysages de l’urbanisation : géographie des centres et des périphéries',
      synthese: `**L'urbanisation du monde**

**Un monde de plus en plus urbain** : depuis **2007**, plus de la moitié de l'humanité vit en ville (environ **55 %** en 2018, **68 %** prévus en 2050 selon l'ONU). L'urbanisation est ancienne et presque achevée dans les pays développés (plus de 75 % d'urbains en Europe, en Amérique du Nord) ; elle est aujourd'hui très rapide en **Asie** et en **Afrique**, alimentée par l'exode rural et la croissance naturelle.

**Des villes de plus en plus grandes** : les **mégapoles** (plus de 10 millions d'habitants) se multiplient, surtout dans les pays émergents et en développement (Delhi, Shanghai, Mumbai, Le Caire, Lagos, São Paulo, Mexico).

**L'organisation des villes** : le **centre** (quartier des affaires ou **CBD** : bureaux, sièges sociaux, gratte-ciel, commerces de luxe) ; le **péricentre** ; les **banlieues** ; les espaces **périurbains** (lotissements pavillonnaires, zones commerciales) qui s'étendent : c'est l'**étalement urbain**, lié à l'usage de l'automobile.

**Des villes inégalitaires** : **ségrégation socio-spatiale** entre quartiers riches (parfois fermés et sécurisés : *gated communities*) et quartiers pauvres ; **bidonvilles** (environ 1 milliard d'habitants dans le monde) dans les villes des pays en développement (Kibera à Nairobi, favelas de Rio).

**Défis** : logement, transports, eau, déchets, pollution ; vers des **villes durables** (**ODD 11**) : transports en commun, densification, espaces verts.`,
      definitions: `Urbanisation : augmentation de la part de la population qui vit en ville et extension des espaces urbains.
Taux d'urbanisation : part de la population d'un territoire qui vit en ville.
Mégapole : très grande agglomération de plus de 10 millions d'habitants.
CBD (Central Business District) : quartier central des affaires, où se concentrent les bureaux et les sièges sociaux.
Périurbanisation : extension de la ville vers les campagnes environnantes, sous forme de lotissements et de zones d'activités.
Étalement urbain : extension des surfaces urbanisées autour des villes.
Ségrégation socio-spatiale : séparation des groupes sociaux dans des quartiers différents.
Bidonville : quartier d'habitat précaire, construit sans autorisation, avec des équipements insuffisants.
Gated community : quartier résidentiel fermé et sécurisé réservé à des habitants aisés.`,
      notions: [
        ['Décrire l’urbanisation du monde.',
          { e: 'Document : graphique de la part de la population mondiale vivant en ville (1950-2050).', fig: 'g41-graph-urbains.svg',
            q: 'D’après le graphique, quelle part de la population mondiale vit en ville en 1950 et en 2018 ?',
            r: 'Environ 30 % en 1950 et 55 % en 2018.' },
          { e: 'Document : graphique de la part de la population mondiale vivant en ville (1950-2050).', fig: 'g41-graph-urbains.svg',
            q: 'Décrivez l’évolution montrée par le graphique et expliquez où et pourquoi l’urbanisation progresse aujourd’hui le plus vite.',
            r: 'La part des urbains dans la population mondiale augmente fortement : environ 30 % en 1950, 47 % en 2000, 55 % en 2018 et 68 % prévus en 2050 ; le seuil de 50 % a été franchi vers 2007. Dans les pays développés, l’urbanisation est ancienne et presque achevée. Elle est aujourd’hui la plus rapide en Asie et en Afrique, où la population urbaine augmente à la fois par l’exode rural (les ruraux viennent chercher du travail, des services, des écoles) et par l’accroissement naturel des citadins, souvent jeunes. Il faut noter que les intervalles de temps du graphique ne sont pas égaux et que la valeur de 2050 est une projection.' }],
        ['Repérer l’urbanisation du monde à partir d’une image satellite.',
          { e: 'Document : les lumières de la Terre la nuit, image composite réalisée à partir de données satellites (NASA, 1994-1995).', fig: 'g41-lumieres.jpg', src: 'NASA, domaine public, Wikimedia Commons',
            q: 'Citez deux régions du monde très éclairées la nuit et deux régions presque sans lumière.',
            r: 'Très éclairées : l’Europe, l’est des États-Unis, le Japon, l’Inde. Presque sans lumière : le Sahara, l’Amazonie, la Sibérie, le centre de l’Australie, l’Afrique centrale.' },
          { e: 'Document : les lumières de la Terre la nuit, image composite réalisée à partir de données satellites (NASA, 1994-1995).', fig: 'g41-lumieres.jpg', src: 'NASA, domaine public, Wikimedia Commons',
            q: 'Expliquez ce que montrent les lumières nocturnes et pourquoi elles ne reflètent pas exactement la répartition de la population mondiale.',
            r: 'Les lumières correspondent surtout aux villes et aux axes de transport éclairés : elles dessinent les grandes régions urbanisées (Europe, est des États-Unis, Japon, littoraux), les mégalopoles, les vallées et les littoraux peuplés, comme la vallée du Nil. Mais elles reflètent autant la richesse et l’accès à l’électricité que le nombre d’habitants : l’Inde ou la Chine, très peuplées, apparaissent moins éclairées que l’Europe, et l’Afrique subsaharienne, dont la population et les villes croissent vite, reste très sombre faute d’électrification. Il faut donc croiser ce document avec une carte des densités de population. De plus, cette image date des années 1990 : l’éclairage a fortement progressé depuis en Asie.' }],
        ['Comprendre l’organisation spatiale d’une grande ville.',
          { e: 'Document : modèle de l’organisation d’une grande ville, du centre aux périphéries.', fig: 'g41-schema-ville.svg',
            q: 'D’après le modèle, comment s’appelle la zone A ? Que trouve-t-on dans la zone D ?',
            r: 'La zone A est le centre, ou CBD (quartier central des affaires). La zone D est la couronne périurbaine, avec des lotissements pavillonnaires et des zones commerciales.' },
          { e: 'Document : modèle de l’organisation d’une grande ville, du centre aux périphéries.', fig: 'g41-schema-ville.svg',
            q: 'À l’aide du modèle, décrivez l’organisation d’une grande ville du centre vers la périphérie et expliquez le rôle des transports.',
            r: 'Au centre (A), le CBD concentre les bureaux, les sièges sociaux, les commerces et les fonctions de commandement ; les prix du sol y sont les plus élevés et les immeubles souvent très hauts. Le péricentre (B) regroupe des quartiers anciens, parfois rénovés. Les banlieues (C) mêlent grands ensembles, quartiers pavillonnaires et zones d’activités. La couronne périurbaine (D) s’étend sur les campagnes avec des lotissements et des zones commerciales, et les espaces ruraux (E) passent sous influence urbaine. Les axes de transport radiaux et les rocades organisent l’ensemble : ils permettent les navettes quotidiennes entre domicile et travail et favorisent l’étalement urbain, et des pôles secondaires (centres commerciaux, aéroports) apparaissent en périphérie. C’est un modèle : chaque ville réelle s’en écarte.' }],
        ['Caractériser un quartier central des affaires.',
          { e: 'Document : le quartier de Lujiazui, à Pudong (Shanghai, Chine), vu depuis le Bund, photographie de 2013.', fig: 'g41-pudong.jpg', src: 'Photo Gonzalo Pineda Zuniga, CC BY 2.0, Wikimedia Commons',
            q: 'Décrivez le paysage urbain de la photographie. Quelle fonction a ce quartier ?',
            r: 'On voit, au bord d’un fleuve (le Huangpu), de nombreux gratte-ciel modernes en verre et en acier et une tour de télévision. C’est un quartier central des affaires (CBD), qui accueille des sièges sociaux, des banques et des bureaux.' },
          { e: 'Document : le quartier de Lujiazui, à Pudong (Shanghai, Chine), vu depuis le Bund, photographie de 2013.', fig: 'g41-pudong.jpg', src: 'Photo Gonzalo Pineda Zuniga, CC BY 2.0, Wikimedia Commons',
            q: 'Montrez que ce paysage témoigne de l’intégration de Shanghai dans la mondialisation.',
            r: 'Le quartier de Lujiazui, construit à partir des années 1990 à la place de champs et d’entrepôts, est devenu en quelques décennies un CBD de rang mondial : la verticalité des gratte-ciel (dont la Shanghai Tower, parmi les plus hautes tours du monde) traduit la concentration des activités de commandement et le prix très élevé du sol. On y trouve des sièges de banques, la bourse de Shanghai, des firmes chinoises et étrangères, des hôtels de luxe. Ce paysage est une vitrine de la puissance de la Chine et de l’ouverture de Shanghai, grande métropole et premier port de conteneurs du monde, aux flux de capitaux, de marchandises et de personnes de la mondialisation.' }],
        ['Comprendre la périurbanisation et l’étalement urbain.',
          { q: 'Qu’est-ce que la périurbanisation ?',
            r: 'C’est l’extension de la ville vers les campagnes environnantes : des citadins s’installent dans des lotissements de maisons individuelles en périphérie, tout en continuant à travailler en ville.' },
          { q: 'Expliquez les causes et les conséquences de l’étalement urbain.',
            r: 'L’étalement urbain s’explique par le désir de nombreux ménages d’habiter une maison individuelle avec jardin, par les prix plus bas des terrains loin du centre, et par la généralisation de l’automobile et des routes rapides. Il a des conséquences importantes : consommation de terres agricoles et d’espaces naturels (artificialisation des sols), dépendance à la voiture, allongement des trajets domicile-travail, embouteillages, pollution et émissions de gaz à effet de serre, coût élevé des réseaux (routes, eau, assainissement) pour les collectivités. C’est pourquoi les politiques actuelles cherchent à limiter l’étalement (objectif « zéro artificialisation nette » en France) et à densifier les villes.' }],
        ['Identifier les quartiers informels et les inégalités urbaines.',
          { e: 'Document : vue aérienne de Kibera, à Nairobi (Kenya), photographie de 2010.', fig: 'g41-kibera.jpg', src: 'Photo Kreuzschnabel, CC BY-SA 3.0, Wikimedia Commons',
            q: 'Décrivez le quartier qui occupe le premier plan de la photographie. Comment s’appelle ce type de quartier ?',
            r: 'Le premier plan est couvert de milliers de petites habitations très serrées, aux toits de tôle, sans véritables rues ni espaces verts : c’est un bidonville (quartier d’habitat informel).' },
          { e: 'Document : vue aérienne de Kibera, à Nairobi (Kenya), photographie de 2010.', fig: 'g41-kibera.jpg', src: 'Photo Kreuzschnabel, CC BY-SA 3.0, Wikimedia Commons',
            q: 'Montrez, à partir de la photographie, que les villes des pays en développement sont marquées par de fortes inégalités socio-spatiales.',
            r: 'Kibera, l’un des plus grands bidonvilles d’Afrique, est un quartier très dense d’habitations précaires construites sans autorisation, sans réseau d’eau ni d’assainissement suffisant, où vivent des centaines de milliers de personnes, souvent venues des campagnes et travaillant dans le secteur informel. À l’arrière-plan, on distingue des quartiers plus aérés, verdoyants, avec des immeubles et, à droite, un terrain de golf : quartiers aisés et bidonvilles se côtoient. Cette juxtaposition illustre la ségrégation socio-spatiale : les habitants les plus pauvres occupent les espaces les moins chers et souvent les plus exposés aux risques, tandis que les plus riches vivent dans des quartiers bien équipés, parfois fermés. Environ un milliard de personnes vivent en bidonville dans le monde.' }],
        ['Connaître les mégapoles et leur répartition.',
          { e: 'Document : carte de quelques grandes villes du monde.', fig: 'g41-carte-villes.svg',
            q: 'D’après la carte, citez deux mégapoles situées dans des pays émergents ou en développement.',
            r: 'Par exemple Shanghai, Delhi, Mumbai, Le Caire, Lagos, São Paulo ou Mexico.' },
          { e: 'Document : carte de quelques grandes villes du monde.', fig: 'g41-carte-villes.svg',
            q: 'À l’aide de la carte, montrez que les mégapoles se multiplient surtout dans les pays émergents et en développement, et expliquez pourquoi.',
            r: 'La carte montre que la plupart des mégapoles (plus de 10 millions d’habitants) se trouvent en Asie (Shanghai, Delhi, Mumbai, Tokyo), en Afrique (Le Caire, Lagos) et en Amérique latine (São Paulo, Mexico), alors que les pays développés en comptent peu (New York, Tokyo, Paris, Londres). En 1950, les plus grandes villes étaient surtout en Europe et en Amérique du Nord ; aujourd’hui, la croissance urbaine se concentre dans les pays émergents et en développement, en raison de l’exode rural, de la forte natalité et de l’attraction des grandes villes qui concentrent emplois, services et activités. Mais être une mégapole ne signifie pas forcément être une ville mondiale : Lagos est très peuplée mais moins puissante que Londres ou Paris.' }],
        ['Comprendre les défis des villes et la recherche d’une ville durable.',
          { q: 'Citez deux problèmes auxquels sont confrontées les grandes villes.',
            r: 'Les embouteillages, la pollution de l’air, le manque de logements, les déchets, l’accès à l’eau et à l’assainissement, les inégalités et la ségrégation, les îlots de chaleur.' },
          { q: 'Présentez des solutions pour rendre les villes plus durables.',
            r: 'Une ville durable concilie qualité de vie, efficacité économique, justice sociale et respect de l’environnement (ODD 11). Les solutions : développer les transports en commun (métro, tramway, bus à haut niveau de service) et les mobilités douces (vélo, marche) pour réduire la place de la voiture ; densifier la ville et rénover les quartiers anciens plutôt que s’étendre ; construire des logements sociaux et réhabiliter les quartiers informels (accès à l’eau, à l’électricité, à l’assainissement) ; végétaliser pour lutter contre les îlots de chaleur ; trier et recycler les déchets ; construire des écoquartiers économes en énergie. Ces solutions sont plus faciles à financer dans les villes riches.' }],
        ['Comprendre le phénomène des villes en déclin.',
          { e: 'Document : un terrain vague entre des maisons, dans un quartier de Detroit (Michigan, États-Unis), photographie de 2006.', fig: 'g41-detroit.jpg', src: 'Photo Jtmichcock, CC BY-SA 3.0, Wikimedia Commons',
            q: 'Que voit-on sur la photographie ? Qu’est-ce que cela suggère sur l’évolution du quartier ?',
            r: 'On voit un grand terrain couvert d’herbe, entre quelques maisons dispersées. Cela suggère que des maisons ont été démolies ou abandonnées : le quartier a perdu des habitants.' },
          { e: 'Document : un terrain vague entre des maisons, dans un quartier de Detroit (Michigan, États-Unis), photographie de 2006.', fig: 'g41-detroit.jpg', src: 'Photo Jtmichcock, CC BY-SA 3.0, Wikimedia Commons',
            q: 'Expliquez pourquoi Detroit est un exemple de « ville rétrécissante » (shrinking city).',
            r: 'Detroit, capitale de l’industrie automobile américaine (Ford, General Motors), comptait près de 1,9 million d’habitants en 1950 ; elle en a aujourd’hui environ 640 000. La désindustrialisation et la concurrence mondiale ont fait disparaître des centaines de milliers d’emplois ; les classes moyennes, surtout blanches, sont parties vers les banlieues ; la ville s’est appauvrie et a fait faillite en 2013. Des quartiers entiers se sont vidés : maisons abandonnées puis démolies, terrains vagues transformés en « prairies urbaines », comme sur la photographie, parfois en jardins. Le centre-ville connaît aujourd’hui une certaine renaissance, mais Detroit montre que l’urbanisation n’est pas toujours synonyme de croissance.' }],
        ['Distinguer urbanisation des pays développés et des pays en développement.',
          { q: 'Dans quel type de pays la part des urbains dépasse-t-elle déjà 75 % ?',
            r: 'Dans les pays développés (Europe de l’Ouest, Amérique du Nord, Japon, Australie).' },
          { q: 'Comparez l’urbanisation des pays développés et celle des pays en développement.',
            r: 'Dans les pays développés, l’urbanisation, liée à l’industrialisation, est ancienne (XIXe et XXe siècles) et presque achevée : plus de 75 % des habitants vivent en ville. La croissance urbaine y est lente et prend surtout la forme de la périurbanisation ; certaines villes perdent même des habitants. Dans les pays en développement, l’urbanisation est plus récente, très rapide et massive, alimentée par l’exode rural et la croissance naturelle ; elle dépasse souvent la création d’emplois et de logements, d’où l’importance du secteur informel et des bidonvilles. Les pays émergents comme la Chine combinent une urbanisation très rapide et la construction de quartiers modernes, mais avec de fortes inégalités.' }],
        ['Comprendre les gated communities et la fragmentation urbaine.',
          { q: 'Qu’est-ce qu’une gated community ?',
            r: 'C’est un quartier résidentiel fermé par des murs ou des grilles, gardé et sécurisé, réservé à des habitants aisés qui disposent de services privés (piscine, sécurité).' },
          { q: 'Expliquez pourquoi les gated communities sont un signe de fragmentation des villes.',
            r: 'Les gated communities se multiplient dans les villes très inégalitaires (Amérique latine, Afrique du Sud, États-Unis, mais aussi dans d’autres régions). Leurs habitants aisés recherchent la sécurité et l’entre-soi : ils se protègent par des murs, des gardiens, des caméras, et utilisent des services privés. Ces quartiers fermés juxtaposent sans les mêler les groupes sociaux : à São Paulo ou au Cap, des résidences luxueuses côtoient des quartiers pauvres. La ville se fragmente en espaces séparés, où les riches et les pauvres se croisent peu, ce qui renforce la ségrégation socio-spatiale et réduit les espaces publics partagés.' }],
      ],
    },
    {
      nom: 'Des villes inégalement connectées aux réseaux de la mondialisation',
      synthese: `**Des villes inégalement connectées**

**Les villes mondiales** (ou métropoles mondiales) concentrent les **fonctions de commandement** de l'économie mondiale : sièges sociaux des **firmes transnationales**, grandes bourses et banques, institutions internationales, universités et centres de recherche, médias, culture. **New York, Londres, Tokyo et Paris** sont les villes mondiales de premier rang ; d'autres s'affirment (Shanghai, Singapour, Hong Kong, Dubaï).

**Une connexion par des réseaux** : grands **aéroports** (hubs), ports, câbles sous-marins et réseaux numériques, lignes à grande vitesse. Les métropoles forment un **réseau** mondial et sont parfois plus connectées entre elles qu'avec leur arrière-pays : c'est la **métropolisation**.

**Des villes inégalement connectées** : les villes mondiales, les métropoles régionales (Lyon, Barcelone) et les villes moyennes n'ont pas le même rôle. De nombreuses mégapoles des pays en développement sont très peuplées mais peu connectées (Lagos, Kinshasa). Certaines villes perdent des habitants et des emplois (**villes rétrécissantes** comme Detroit).

**La concurrence entre métropoles** : elles cherchent à attirer investissements, entreprises et touristes par de grands équipements, des événements (Jeux olympiques), un **marketing territorial**.`,
      definitions: `Mondialisation : mise en relation des différentes parties du monde par des échanges de marchandises, de capitaux, d'informations et de personnes.
Ville mondiale (métropole mondiale) : grande ville qui concentre les fonctions de commandement de l'économie mondiale.
Métropolisation : concentration des populations, des activités et des pouvoirs dans les plus grandes villes.
Firme transnationale (FTN) : grande entreprise qui a des filiales dans plusieurs pays.
Hub : plateforme de correspondance (aéroport, port) où se concentrent et se redistribuent les flux.
Réseau : ensemble de lieux reliés entre eux par des flux.
Arrière-pays : espace avec lequel une ville est en relation, qu'elle dessert et qu'elle approvisionne.
Ville rétrécissante (shrinking city) : ville qui perd durablement des habitants et des emplois.`,
      notions: [
        ['Identifier les villes mondiales.',
          { q: 'Citez les quatre villes mondiales de premier rang.',
            r: 'New York, Londres, Tokyo et Paris.' },
          { q: 'Expliquez ce qui fait d’une ville une ville mondiale, à partir de l’exemple de Londres ou de New York.',
            r: 'Une ville mondiale concentre les fonctions de commandement de la mondialisation. New York, par exemple, accueille Wall Street et les plus grandes bourses du monde, les sièges de nombreuses firmes transnationales, des banques et cabinets d’affaires, le siège de l’ONU, de grands médias, des universités prestigieuses et une offre culturelle d’influence mondiale (musées, Broadway). Elle est reliée au monde par de grands aéroports et un port important. Sa puissance ne vient pas seulement de sa taille mais de sa capacité à commander, à innover et à attirer capitaux, talents et touristes du monde entier. Londres, avec la City, joue le même rôle en Europe.' }],
        ['Distinguer mégapole et ville mondiale.',
          { q: 'Une mégapole est-elle forcément une ville mondiale ? Donnez un exemple.',
            r: 'Non : une mégapole est définie par sa population (plus de 10 millions d’habitants), une ville mondiale par son pouvoir de commandement. Lagos ou Kinshasa sont des mégapoles mais pas des villes mondiales de premier rang.' },
          { q: 'Comparez une mégapole peu connectée et une ville mondiale pour montrer que taille et puissance ne vont pas toujours ensemble.',
            r: 'Lagos, au Nigeria, compte probablement plus de 15 millions d’habitants et grandit très vite : c’est une mégapole. Mais une grande partie de sa population vit de l’économie informelle, souvent dans des quartiers précaires, et la ville accueille relativement peu de sièges de firmes transnationales et de flux financiers mondiaux, même si elle est un pôle économique majeur pour l’Afrique de l’Ouest. Paris, avec une agglomération d’environ 11 millions d’habitants, est moins peuplée mais beaucoup plus puissante : sièges de grandes firmes, quartier d’affaires de La Défense, institutions internationales (UNESCO, OCDE), universités, tourisme, hubs aéroportuaires et ferroviaires. Ce qui fait une ville mondiale, c’est sa connexion aux réseaux de la mondialisation et ses fonctions de commandement, plus que son nombre d’habitants.' }],
        ['Comprendre le rôle des réseaux dans la connexion des villes.',
          { q: 'Citez deux types de réseaux qui relient les métropoles entre elles.',
            r: 'Les réseaux aériens (hubs aéroportuaires), les réseaux maritimes (ports), les réseaux numériques (câbles sous-marins, internet), les lignes ferroviaires à grande vitesse.' },
          { q: 'Montrez que les grandes métropoles forment un réseau mondial grâce à des infrastructures de transport et de communication.',
            r: 'Les métropoles sont reliées entre elles par des flux de personnes, de marchandises, de capitaux et d’informations, qui passent par des infrastructures : grands aéroports-hubs (Londres-Heathrow, Dubaï, Paris-Charles-de-Gaulle), ports à conteneurs (Shanghai, Singapour, Rotterdam), câbles sous-marins de fibre optique qui transportent l’essentiel des données d’internet, lignes à grande vitesse. Ces réseaux sont très inégalement répartis : ils relient d’abord les grandes métropoles des pôles majeurs (Amérique du Nord, Europe, Asie de l’Est). Les métropoles deviennent ainsi des nœuds d’un réseau mondial ; elles sont parfois plus connectées entre elles qu’avec leur propre arrière-pays.' }],
        ['Comprendre la métropolisation.',
          { q: 'Qu’est-ce que la métropolisation ?',
            r: 'C’est le processus de concentration des populations, des activités, des richesses et des fonctions de commandement dans les plus grandes villes.' },
          { q: 'Expliquez les effets de la métropolisation sur les territoires.',
            r: 'La métropolisation renforce le poids des plus grandes villes : elles attirent les emplois qualifiés, les sièges sociaux, les universités, les investissements et les jeunes diplômés, et concentrent une part croissante de la richesse produite. Elles s’étendent et se transforment (quartiers d’affaires, grands équipements, gentrification). Mais elle crée aussi des déséquilibres : des villes moyennes et des espaces ruraux perdent des emplois et des services et se sentent délaissés, et les inégalités augmentent à l’intérieur même des métropoles (hausse des prix du logement, ségrégation). En France, la métropolisation renforce Paris et les grandes métropoles régionales (Lyon, Toulouse, Bordeaux, Nantes…).' }],
        ['Connaître le rôle des hubs aéroportuaires.',
          { q: 'Qu’est-ce qu’un hub aéroportuaire ? Donnez un exemple.',
            r: 'C’est un aéroport qui sert de plateforme de correspondance : une compagnie y concentre ses vols pour redistribuer les passagers vers de nombreuses destinations. Exemples : Paris-Charles-de-Gaulle, Dubaï, Londres-Heathrow, Atlanta.' },
          { q: 'Expliquez pourquoi les grands aéroports sont des éléments essentiels de la puissance d’une métropole.',
            r: 'Les grands aéroports relient directement une métropole aux autres grandes villes du monde : ils permettent les déplacements des hommes d’affaires, des touristes, des étudiants, et le transport rapide de marchandises de valeur. Un hub, comme Paris-Charles-de-Gaulle ou Dubaï, attire des compagnies, des entreprises de logistique, des hôtels, des centres de congrès et crée des dizaines de milliers d’emplois : il devient un pôle économique en périphérie de la ville. Dubaï a ainsi fondé sa croissance sur sa position de carrefour entre Europe, Asie et Afrique. Mais les aéroports posent aussi des problèmes de nuisances sonores, d’emprise au sol et d’émissions de gaz à effet de serre.' }],
        ['Comprendre la concurrence entre métropoles.',
          { q: 'Citez un moyen utilisé par une métropole pour attirer touristes et investisseurs.',
            r: 'Organiser de grands événements (Jeux olympiques, expositions universelles), construire des équipements emblématiques (musées, gratte-ciel, stades), développer son aéroport, mener des campagnes de marketing territorial.' },
          { q: 'Montrez que les métropoles se livrent une concurrence pour attirer activités et populations, à partir d’un exemple.',
            r: 'Dans la mondialisation, les métropoles sont en concurrence pour attirer les sièges sociaux, les investissements, les talents, les étudiants et les touristes. Elles développent pour cela des quartiers d’affaires, des universités, des pôles technologiques, des transports performants, et construisent leur image par le marketing territorial et des équipements emblématiques. Paris, par exemple, a accueilli les Jeux olympiques et paralympiques de 2024 pour renforcer son rayonnement international, accélérer des aménagements (village olympique en Seine-Saint-Denis, rénovation de la Seine) et attirer touristes et investisseurs. Dubaï ou Singapour misent sur des gratte-ciel, des hubs et une fiscalité attractive. Cette concurrence peut cependant coûter cher et accroître les inégalités.' }],
        ['Comprendre la fracture numérique entre villes.',
          { q: 'Qu’est-ce que la fracture numérique ?',
            r: 'C’est l’inégalité d’accès aux technologies numériques (internet à haut débit, téléphonie, ordinateurs) entre territoires et entre groupes sociaux.' },
          { q: 'Montrez que l’accès aux réseaux numériques est inégal selon les villes et les territoires.',
            r: 'Les grandes métropoles des pays développés et émergents sont très bien connectées : fibre optique, réseaux mobiles rapides, centres de données (data centers), arrivées des câbles sous-marins sur les littoraux. À l’inverse, beaucoup de villes des pays pauvres, notamment en Afrique, ont un accès plus limité et plus coûteux, même si l’internet mobile progresse vite (paiement par téléphone au Kenya). À l’intérieur des pays aussi, les campagnes et les petites villes sont moins bien desservies que les métropoles (zones blanches en France). Or la connexion numérique est devenue indispensable pour l’économie, l’éducation et l’accès aux services : la fracture numérique renforce les inégalités entre territoires.' }],
        ['Mettre en relation les échelles de l’urbanisation.',
          { q: 'Quelle différence y a-t-il entre une métropole régionale et une ville mondiale ? Donnez un exemple de métropole régionale.',
            r: 'Une métropole régionale rayonne sur une région ou un pays (Lyon, Lille, Barcelone, Milan), alors qu’une ville mondiale rayonne sur le monde entier (Paris, Londres). Lyon est un exemple de métropole régionale.' },
          { q: 'Montrez que les villes forment une hiérarchie, des villes mondiales aux petites villes.',
            r: 'Les villes sont hiérarchisées selon leurs fonctions et l’étendue de leur rayonnement. Au sommet, les villes mondiales (New York, Londres, Tokyo, Paris) commandent l’économie mondiale. Puis viennent des métropoles d’envergure continentale ou internationale (Francfort, Singapour, Dubaï), et des métropoles régionales (Lyon, Toulouse, Barcelone) qui rayonnent sur une région et accueillent universités, hôpitaux, sièges d’entreprises régionales. Les villes moyennes et les petites villes offrent des services de proximité à leur bassin de vie. Ces villes sont reliées entre elles par des flux qui forment un réseau urbain. La mondialisation tend à renforcer le haut de la hiérarchie, au détriment de certaines villes moyennes.' }],
        ['Connaître un exemple de métropole d’un pays émergent connectée à la mondialisation.',
          { q: 'Pourquoi dit-on que Shanghai est une métropole connectée à la mondialisation ?',
            r: 'Parce qu’elle possède le premier port de conteneurs du monde, un grand quartier d’affaires (Pudong), une bourse, des sièges de firmes chinoises et étrangères et de grands aéroports qui la relient au monde entier.' },
          { q: 'Montrez que Shanghai est devenue en quelques décennies une métropole majeure de la mondialisation.',
            r: 'Depuis l’ouverture économique de la Chine et la création de la zone de Pudong (1990), Shanghai a connu une croissance spectaculaire. Elle est devenue le premier port de conteneurs du monde, grâce au port en eau profonde de Yangshan, et l’interface entre la vallée du Yangzi, très industrialisée, et le reste du monde. Le quartier d’affaires de Lujiazui accueille la bourse, des banques et des sièges sociaux, et deux grands aéroports la relient à toutes les métropoles. Elle attire des investissements étrangers, des entreprises de haute technologie et des millions de travailleurs venus des campagnes. Mais cette croissance s’accompagne de pollution, d’inégalités et d’une forte hausse des prix du logement.' }],
        ['Comprendre la place de Paris dans la mondialisation.',
          { q: 'Citez deux éléments qui font de Paris une ville mondiale.',
            r: 'Le quartier d’affaires de La Défense, les sièges de grandes firmes, l’aéroport-hub de Roissy-Charles-de-Gaulle, des organisations internationales (UNESCO, OCDE), ses universités, son rayonnement culturel et touristique.' },
          { q: 'Montrez que Paris est une ville mondiale, mais qu’elle connaît aussi de fortes inégalités internes.',
            r: 'Paris est l’une des quatre villes mondiales de premier rang : elle accueille les sièges de nombreuses grandes entreprises, le quartier d’affaires de La Défense, des organisations internationales (UNESCO, OCDE), de grandes universités et écoles, des musées et monuments qui en font l’une des villes les plus visitées du monde ; elle est reliée au monde par Roissy-Charles-de-Gaulle et par les lignes à grande vitesse. Mais l’agglomération parisienne est marquée par de fortes inégalités : quartiers aisés de l’ouest, prix du logement très élevés dans Paris, quartiers populaires de banlieue, notamment en Seine-Saint-Denis, l’un des départements les plus pauvres de France métropolitaine. Le Grand Paris Express, nouveau réseau de métro autour de Paris, vise notamment à mieux relier les banlieues entre elles.' }],
        ['Identifier les villes en marge de la mondialisation.',
          { q: 'Pourquoi certaines villes sont-elles peu connectées à la mondialisation ?',
            r: 'Parce qu’elles accueillent peu d’activités de commandement, sont mal reliées aux grands réseaux de transport et de communication, ou connaissent des crises (désindustrialisation, conflits, pauvreté).' },
          { q: 'Montrez, à partir de deux exemples, que toutes les villes ne tirent pas profit de la mondialisation.',
            r: 'La mondialisation profite d’abord aux grandes métropoles connectées. Certaines villes en subissent les effets négatifs : Detroit, ancienne capitale de l’automobile américaine, a perdu plus de la moitié de ses habitants à cause de la désindustrialisation et de la concurrence internationale (ville rétrécissante). D’autres villes, notamment en Afrique centrale, sont très peuplées mais restent en marge des grands flux mondiaux à cause de la pauvreté, des conflits ou du manque d’infrastructures. En Europe aussi, des villes moyennes industrielles perdent des emplois et des habitants. La mondialisation est donc sélective : elle intègre certains territoires et en marginalise d’autres.' }],
      ],
    },
  ],
};

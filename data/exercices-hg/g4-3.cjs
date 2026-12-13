// Géographie 4e · Thème 3 · Des espaces transformés par la mondialisation
module.exports = {
  discipline: 'geographie', classe: '4e',
  thematique: 'Des espaces transformés par la mondialisation',
  figures(L) {
    L.graphique({ nom: 'g43-graph-commerce-maritime.svg', titre: 'Le volume du commerce maritime mondial', type: 'barres',
      xs: ['1970', '1990', '2000', '2010', '2019', '2023'], series: [{ valeurs: [2.6, 4.0, 6.0, 8.4, 11.1, 12.3], couleur: '#0369a1' }], ymax: 14, ypas: 2,
      yLabel: 'Milliards de tonnes chargées', fmt: (v) => String(v).replace('.', ','), source: 'Source : CNUCED, Étude sur les transports maritimes (valeurs arrondies). Intervalles de temps inégaux.' });
    L.carte({ nom: 'g43-carte-detroits.svg', titre: 'Les principaux passages stratégiques des routes maritimes', etendue: [[-122, -42], [140, 60]], projection: 'naturalEarth', largeur: 720, contourPays: false,
      points: [
        { lon: -79.7, lat: 9.1, num: 1, couleur: '#dc2626' }, { lon: -5.6, lat: 36, num: 2, couleur: '#dc2626' }, { lon: 32.4, lat: 30.5, num: 3, couleur: '#dc2626' },
        { lon: 43.4, lat: 12.6, num: 4, couleur: '#dc2626' }, { lon: 56.4, lat: 26.5, num: 5, couleur: '#dc2626' }, { lon: 101, lat: 2.8, num: 6, couleur: '#dc2626' },
        { lon: 20, lat: -35, num: 7, couleur: '#2563eb' }],
      textes: [{ lon: -40, lat: 25, texte: 'Océan Atlantique', italique: true, taille: 13 }, { lon: 75, lat: -15, texte: 'Océan Indien', italique: true, taille: 13 }, { lon: -103, lat: -14, texte: 'Océan Pacifique', italique: true, taille: 13 }],
      legende: [{ couleur: '#dc2626', point: true, label: 'Canal ou détroit (numéros 1 à 6)' }, { couleur: '#2563eb', point: true, label: 'Cap contourné par les navires (7)' }], legendeDessous: true,
      source: 'Fond de carte : Natural Earth' });
    L.carte({ nom: 'g43-carte-etats-unis.svg', titre: 'Quelques grands pôles du territoire des États-Unis', etendue: [[-125, 24], [-66, 50]], largeur: 720,
      pays: { 'United States of America': '#fef3c7' },
      points: [
        { lon: -74, lat: 40.7, label: 'New York', pos: 'd' }, { lon: -77, lat: 38.9, label: 'Washington', pos: 'b' }, { lon: -71.1, lat: 42.4, label: 'Boston', pos: 'd' },
        { lon: -87.6, lat: 41.9, label: 'Chicago', pos: 'h' }, { lon: -83, lat: 42.3, label: 'Detroit', pos: 'd' }, { lon: -95.4, lat: 29.8, label: 'Houston', pos: 'g' },
        { lon: -80.2, lat: 25.8, label: 'Miami', pos: 'g' }, { lon: -84.4, lat: 33.7, label: 'Atlanta', pos: 'g' }, { lon: -118.2, lat: 34.05, label: 'Los Angeles', pos: 'd' },
        { lon: -122.2, lat: 37.6, label: 'San Francisco', pos: 'd' }, { lon: -122.3, lat: 47.6, label: 'Seattle', pos: 'd' }, { lon: -97, lat: 32.8, label: 'Dallas', pos: 'h' }],
      textes: [{ lon: -122, lat: 31.5, texte: 'Océan', italique: true, taille: 13, couleur: '#1e40af' }, { lon: -122, lat: 30.3, texte: 'Pacifique', italique: true, taille: 13, couleur: '#1e40af' },
        { lon: -72.5, lat: 31, texte: 'Océan Atlantique', italique: true, taille: 13, couleur: '#1e40af' }, { lon: -90, lat: 26, texte: 'Golfe du Mexique', italique: true, taille: 13, couleur: '#1e40af' },
        { lon: -104, lat: 28, texte: 'MEXIQUE', gras: true }, { lon: -100, lat: 49, texte: 'CANADA', gras: true }],
      source: 'Fond de carte : Natural Earth' });
    L.carte({ nom: 'g43-carte-afrique-ouest.svg', titre: 'L’Afrique de l’Ouest : villes et ports du littoral', etendue: [[-18.5, 3], [16, 24]], largeur: 680,
      paysSeuls: null,
      points: [
        { lon: -17.45, lat: 14.7, label: 'Dakar', pos: 'h' }, { lon: -4.0, lat: 5.33, label: 'Abidjan', pos: 'b' }, { lon: -0.2, lat: 5.6, label: 'Accra', pos: 'b' },
        { lon: 1.22, lat: 6.13, label: 'Lomé', pos: 'b' }, { lon: 2.42, lat: 6.37, label: 'Cotonou', pos: 'h' }, { lon: 3.4, lat: 6.45, label: 'Lagos', pos: 'd' },
        { lon: -8.0, lat: 12.65, label: 'Bamako', pos: 'h', couleur: '#6b7280' }, { lon: -1.53, lat: 12.37, label: 'Ouagadougou', pos: 'h', couleur: '#6b7280' }, { lon: 2.11, lat: 13.51, label: 'Niamey', pos: 'd', couleur: '#6b7280' }],
      textes: [{ lon: 4, lat: 3.6, texte: 'Golfe de Guinée', italique: true, taille: 13, couleur: '#1e40af' }, { lon: -3, lat: 19, texte: 'MALI', gras: true }, { lon: 9.5, lat: 17, texte: 'NIGER', gras: true },
        { lon: -1.7, lat: 11.2, texte: 'BURKINA FASO', gras: true, taille: 11 }, { lon: 8.2, lat: 9.2, texte: 'NIGERIA', gras: true }, { lon: -5.5, lat: 7.8, texte: 'CÔTE', gras: true, taille: 11 }, { lon: -5.5, lat: 7.1, texte: 'D’IVOIRE', gras: true, taille: 11 },
        { lon: -1.2, lat: 7.9, texte: 'GHANA', gras: true, taille: 11 }, { lon: -14.5, lat: 15.2, texte: 'SÉNÉGAL', gras: true, taille: 11 }],
      legende: [{ couleur: '#dc2626', point: true, label: 'Grande ville portuaire' }, { couleur: '#6b7280', point: true, label: 'Capitale d’un pays sans accès à la mer' }], legendeDessous: true,
      source: 'Fond de carte : Natural Earth (frontières actuelles)' });
  },
  sousThemes: [
    {
      nom: 'Mers et océans : un monde maritimisé',
      synthese: `**Mers et océans : un monde maritimisé**

**La maritimisation** : environ **80 %** du commerce mondial de marchandises (en volume) passe par la mer. Le volume transporté a presque été multiplié par cinq depuis 1970 (plus de **12 milliards de tonnes** en 2023). Cette croissance repose sur la **conteneurisation** (boîte métallique standardisée inventée aux États-Unis en 1956) et le **gigantisme** des navires (porte-conteneurs de plus de 20 000 conteneurs).

**Des routes et des passages stratégiques** : la grande route est-ouest relie l'Asie de l'Est, l'Europe et l'Amérique du Nord. Elle passe par des **canaux** (Suez, Panama) et des **détroits** (Malacca, Ormuz, Bab el-Mandeb, Gibraltar) : ce sont des points de passage obligés, vulnérables (blocage du canal de Suez par l'*Ever Given* en 2021, attaques en mer Rouge depuis fin 2023, sécheresse à Panama en 2023, piraterie).

**Les grands ports** : les plus grands ports à conteneurs sont en **Asie de l'Est** (Shanghai, Singapour, Ningbo, Shenzhen). En Europe, la **Northern Range** (Rotterdam, Anvers, Hambourg). Ce sont des **interfaces** reliées à leur arrière-pays.

**Des espaces convoités** : ressources (pêche, hydrocarbures offshore, minerais des grands fonds), **ZEE** (zones économiques exclusives de 200 milles marins, convention de Montego Bay, 1982). La France a l'une des deux plus vastes ZEE du monde grâce à ses territoires d'outre-mer. Tensions (mer de Chine méridionale) et menaces environnementales (surpêche, marées noires, plastiques).`,
      definitions: `Maritimisation : place croissante de la mer dans les échanges, les activités et l'organisation des territoires.
Conteneur : grande boîte métallique de dimensions standardisées, qui permet de transporter les marchandises en changeant facilement de mode de transport.
Porte-conteneurs : navire spécialisé dans le transport de conteneurs.
Interface : zone de contact entre deux espaces différents, qui permet des échanges (un port est une interface entre la terre et la mer).
Hinterland (arrière-pays) : espace terrestre desservi par un port.
Façade maritime : littoral regroupant plusieurs ports proches, ouverts sur le monde.
Détroit : bras de mer resserré entre deux terres.
ZEE (zone économique exclusive) : espace maritime jusqu'à 200 milles marins (environ 370 km) des côtes, dont l'État côtier exploite seul les ressources.`,
      notions: [
        ['Mesurer la place de la mer dans les échanges mondiaux.',
          { e: 'Document : graphique du volume du commerce maritime mondial (1970-2023).', fig: 'g43-graph-commerce-maritime.svg',
            q: 'D’après le graphique, quel volume de marchandises est transporté par mer en 1970 et en 2023 ?',
            r: 'Environ 2,6 milliards de tonnes en 1970 et 12,3 milliards de tonnes en 2023.' },
          { e: 'Document : graphique du volume du commerce maritime mondial (1970-2023).', fig: 'g43-graph-commerce-maritime.svg',
            q: 'Décrivez l’évolution du commerce maritime et expliquez pourquoi on parle de maritimisation de l’économie mondiale.',
            r: 'Le volume de marchandises transportées par mer a presque été multiplié par cinq entre 1970 (2,6 milliards de tonnes) et 2023 (12,3 milliards de tonnes), avec une accélération à partir des années 2000, liée à l’essor de la Chine et des pays émergents. La mer transporte environ 80 % du commerce mondial en volume, car c’est le mode de transport le moins cher pour les marchandises lourdes et volumineuses (pétrole, minerais, céréales, conteneurs de produits manufacturés). Les économies sont donc de plus en plus tournées vers la mer : les activités et les hommes se concentrent sur les littoraux, les ports deviennent des nœuds essentiels de la mondialisation. C’est la maritimisation. Attention, les intervalles de temps du graphique ne sont pas égaux.' }],
        ['Comprendre la révolution du conteneur.',
          { q: 'Qu’est-ce qu’un conteneur et pourquoi a-t-il facilité les échanges ?',
            r: 'C’est une grande boîte métallique de taille standard. On peut la transférer très vite d’un navire à un camion ou à un train sans décharger les marchandises, ce qui réduit le temps et le coût du transport.' },
          { q: 'Expliquez comment la conteneurisation et le gigantisme des navires ont transformé le transport maritime.',
            r: 'Inventé aux États-Unis en 1956, le conteneur s’est imposé à partir des années 1970 : de taille standardisée, il passe d’un mode de transport à un autre (navire, train, camion, barge) sans rupture de charge, ce qui accélère les manutentions, réduit les vols et fait baisser fortement le coût du transport. Les armateurs ont construit des navires toujours plus grands : les plus grands porte-conteneurs actuels mesurent environ 400 mètres et transportent plus de 20 000 conteneurs, ce qui abaisse encore le coût par unité transportée. Mais ce gigantisme oblige les ports à s’adapter (chenaux profonds, quais immenses, portiques géants) et seuls quelques grands ports peuvent accueillir ces navires.' }],
        ['Analyser le paysage d’un grand port.',
          { e: 'Document : le terminal à conteneurs de la Maasvlakte, port de Rotterdam (Pays-Bas), photographie aérienne de 2014.', fig: 'g43-rotterdam.jpg', src: 'Photo Michielverbeek, CC BY-SA 3.0, Wikimedia Commons',
            q: 'Décrivez les éléments visibles au premier plan de la photographie.',
            r: 'On voit un quai le long duquel sont alignés de grands portiques de manutention, et derrière eux un immense espace de stockage couvert de conteneurs colorés empilés, ainsi que des voies de circulation.' },
          { e: 'Document : le terminal à conteneurs de la Maasvlakte, port de Rotterdam (Pays-Bas), photographie aérienne de 2014.', fig: 'g43-rotterdam.jpg', src: 'Photo Michielverbeek, CC BY-SA 3.0, Wikimedia Commons',
            q: 'Montrez que ce paysage est celui d’une interface entre la mer et un vaste arrière-pays européen.',
            r: 'Rotterdam, premier port d’Europe, a construit la Maasvlakte sur des terres gagnées sur la mer du Nord pour accueillir les plus grands porte-conteneurs, qui exigent des eaux profondes. La photographie montre les portiques qui déchargent les navires, les immenses aires de stockage de conteneurs et, à l’arrière-plan, d’autres terminaux, des industries et des bassins. Les conteneurs sont ensuite acheminés vers l’intérieur de l’Europe par le Rhin (barges), le rail et l’autoroute : l’arrière-pays de Rotterdam s’étend aux Pays-Bas, à l’Allemagne et au-delà. Le port est donc une interface entre la mer, ouverte sur le monde, et la terre ; il fait partie de la Northern Range, la façade maritime la plus active d’Europe.' }],
        ['Localiser les passages stratégiques des routes maritimes.',
          { e: 'Document : carte des principaux passages stratégiques des routes maritimes (points numérotés).', fig: 'g43-carte-detroits.svg',
            q: 'Nommez les passages numérotés 1, 3 et 6 sur la carte.',
            r: '1 : le canal de Panama ; 3 : le canal de Suez ; 6 : le détroit de Malacca.' },
          { e: 'Document : carte des principaux passages stratégiques des routes maritimes (points numérotés).', fig: 'g43-carte-detroits.svg',
            q: 'À l’aide de la carte, expliquez pourquoi les canaux et les détroits sont à la fois indispensables et vulnérables.',
            r: 'Les navires qui relient l’Asie, l’Europe et l’Amérique doivent passer par quelques points obligés : les canaux de Panama (1) et de Suez (3), les détroits de Gibraltar (2), de Bab el-Mandeb (4), d’Ormuz (5), par où sort une grande partie du pétrole du golfe Persique, et de Malacca (6), entre l’océan Indien et la Chine. Ils raccourcissent les trajets de milliers de kilomètres. Mais ces goulets d’étranglement sont vulnérables : en 2021, le porte-conteneurs Ever Given a bloqué le canal de Suez pendant six jours ; depuis fin 2023, des attaques contre les navires en mer Rouge ont obligé de nombreux armateurs à contourner l’Afrique par le cap de Bonne-Espérance (7), plus long et plus coûteux ; en 2023, la sécheresse a réduit le passage dans le canal de Panama. Ce sont donc des lieux stratégiques, surveillés par les marines militaires.' }],
        ['Connaître les grands ports et façades maritimes.',
          { q: 'Dans quelle région du monde se trouvent la plupart des plus grands ports à conteneurs ?',
            r: 'En Asie de l’Est et du Sud-Est (Shanghai, Singapour, Ningbo, Shenzhen…), surtout en Chine.' },
          { q: 'Montrez que les grands ports et façades maritimes reflètent la hiérarchie des puissances économiques.',
            r: 'Les plus grands ports à conteneurs du monde sont presque tous en Asie de l’Est : Shanghai est le premier, devant Singapour, puis plusieurs ports chinois (Ningbo, Shenzhen, Qingdao) ; cela reflète le rôle de la Chine comme « atelier du monde » et première puissance commerciale. En Europe, la Northern Range, de Rotterdam à Hambourg en passant par Anvers, dessert le cœur économique du continent ; en Amérique du Nord, les ports de Los Angeles-Long Beach et de New York sont les plus importants. Ces façades maritimes correspondent aux trois grands pôles de l’économie mondiale, reliés par les routes maritimes est-ouest. Les ports d’Afrique ou d’Amérique latine sont plus modestes, même s’ils se modernisent.' }],
        ['Comprendre la notion de ZEE et l’appropriation des mers.',
          { q: 'Qu’est-ce qu’une zone économique exclusive (ZEE) ?',
            r: 'C’est un espace maritime qui s’étend jusqu’à 200 milles marins (environ 370 km) des côtes, dans lequel l’État côtier est seul à pouvoir exploiter les ressources (pêche, pétrole, minerais).' },
          { q: 'Expliquez pourquoi la France possède l’une des plus vastes ZEE du monde et quel est l’intérêt de ces espaces.',
            r: 'Depuis la convention de Montego Bay (1982), chaque État côtier dispose d’une ZEE de 200 milles marins autour de ses côtes et de ses îles. Grâce à ses territoires d’outre-mer dispersés dans tous les océans (Polynésie française, Nouvelle-Calédonie, Terres australes, Antilles, La Réunion, Guyane…), la France possède une ZEE d’environ 10 millions de km², l’une des deux plus vastes du monde avec celle des États-Unis. Ces espaces sont précieux : ressources halieutiques (pêche), hydrocarbures et minerais des fonds marins, biodiversité, présence militaire et stratégique dans toutes les régions du monde. Ils obligent aussi la France à surveiller de très grandes étendues (pêche illégale) et à les protéger (aires marines protégées).' }],
        ['Identifier les tensions et les menaces sur les espaces maritimes.',
          { q: 'Citez une menace qui pèse sur les mers et les océans.',
            r: 'La surpêche, la pollution par les plastiques, les marées noires, le réchauffement et l’acidification des océans, la piraterie, les conflits entre États pour le contrôle de certaines mers.' },
          { q: 'Montrez que les mers et les océans sont des espaces convoités et menacés.',
            r: 'Les mers sont convoitées pour leurs ressources (pêche, hydrocarbures offshore, minerais des grands fonds) et pour le contrôle des routes commerciales. Cela provoque des tensions : en mer de Chine méridionale, la Chine revendique la quasi-totalité de l’espace maritime, contre plusieurs pays voisins, et construit des îles artificielles militarisées ; la piraterie a touché le golfe d’Aden et touche le golfe de Guinée. Les océans sont aussi menacés : la surpêche épuise de nombreux stocks de poissons, les déchets plastiques s’accumulent, les marées noires polluent les littoraux, et le réchauffement climatique fait monter le niveau des mers, réchauffe et acidifie les eaux (blanchiment des coraux). Des accords internationaux tentent de les protéger, comme le traité sur la haute mer adopté en 2023.' }],
        ['Comprendre la littoralisation des activités.',
          { q: 'Qu’est-ce que la littoralisation ?',
            r: 'C’est la concentration croissante des populations et des activités (ports, industries, tourisme, villes) sur les littoraux.' },
          { q: 'Expliquez pourquoi la mondialisation renforce la littoralisation des activités et des populations.',
            r: 'Avec la maritimisation des échanges, les littoraux deviennent les espaces les plus attractifs : les industries qui importent des matières premières ou exportent leurs produits s’installent dans les zones industrialo-portuaires (ZIP), comme à Rotterdam, Shanghai ou Fos-sur-Mer ; les grandes villes portuaires attirent les emplois et les habitants ; le tourisme balnéaire s’y développe aussi. En Chine, la croissance s’est d’abord concentrée sur la façade littorale (zones économiques spéciales, grands ports). Cette concentration crée des espaces très dynamiques mais aussi saturés, exposés aux risques (montée des eaux, tempêtes, pollutions), alors que de nombreux espaces intérieurs restent à l’écart.' }],
      ],
    },
    {
      nom: 'L’adaptation du territoire des États-Unis aux nouvelles conditions de la mondialisation',
      synthese: `**Les États-Unis dans la mondialisation**

**Une puissance mondiale** : environ **340 millions** d'habitants, **première économie** du monde, première puissance militaire, rayonnement culturel (cinéma, musique, numérique : les grandes firmes du numérique comme Apple, Google, Microsoft, Amazon), monnaie de référence (dollar).

**Un territoire organisé par la mondialisation** :
- la **Mégalopolis** du Nord-Est (de Boston à Washington, avec **New York**), centre de commandement : finance (Wall Street), sièges sociaux, ONU ;
- l'ancienne région industrielle du Nord-Est et des Grands Lacs (**Manufacturing Belt**) a souffert de la désindustrialisation (**Rust Belt**, Detroit) mais se reconvertit ;
- la **Sun Belt** (Sud et Ouest) attire populations et activités : haute technologie (**Silicon Valley** près de San Francisco), énergie (Houston), retraités (Floride), tourisme ;
- la **façade pacifique** (Los Angeles, Seattle, San Francisco) s'est renforcée avec la montée de l'Asie ; la façade du golfe du Mexique (Houston) est liée aux hydrocarbures.

**Une ouverture sur le monde** : ports, aéroports-hubs (Atlanta), firmes transnationales ; intégration avec le Canada et le Mexique (ALENA en 1994, remplacé par l'**ACEUM** en 2020), **maquiladoras** à la frontière mexicaine.

**Des limites** : inégalités sociales et territoriales, frontière fortement contrôlée avec le Mexique, retour du protectionnisme.`,
      definitions: `Mégalopolis : ensemble urbain continu du Nord-Est des États-Unis, de Boston à Washington.
Manufacturing Belt : ancienne grande région industrielle du Nord-Est et des Grands Lacs.
Rust Belt (« ceinture de la rouille ») : nom donné à la Manufacturing Belt touchée par la désindustrialisation.
Sun Belt (« ceinture du soleil ») : États du Sud et de l'Ouest, dynamiques et attractifs.
Technopôle : espace qui rassemble entreprises de haute technologie, universités et centres de recherche (Silicon Valley).
Façade maritime : littoral regroupant plusieurs ports ouverts sur le monde.
Maquiladora : usine installée au Mexique près de la frontière, qui assemble des produits destinés surtout au marché des États-Unis.
Protectionnisme : politique qui protège l'économie nationale de la concurrence étrangère (droits de douane).`,
      notions: [
        ['Connaître les éléments de la puissance des États-Unis.',
          { q: 'Citez trois éléments qui font des États-Unis une grande puissance.',
            r: 'La première économie du monde, la première armée, le dollar, les grandes firmes (notamment du numérique), le rayonnement culturel (cinéma, musique, séries), les universités prestigieuses, un vaste territoire riche en ressources.' },
          { q: 'Montrez que la puissance des États-Unis repose sur des éléments économiques, militaires et culturels.',
            r: 'Sur le plan économique, les États-Unis sont la première économie du monde, une grande puissance agricole et industrielle, et le pays des plus grandes firmes transnationales, notamment dans le numérique (Apple, Microsoft, Alphabet-Google, Amazon) ; le dollar est la monnaie de référence des échanges et Wall Street la première place financière. Sur le plan militaire, ils disposent de la première armée du monde, avec des bases sur tous les continents. Sur le plan culturel (soft power), leur cinéma, leurs séries, leur musique, leurs réseaux sociaux et leurs universités ont une influence mondiale. Cette puissance est cependant concurrencée, en particulier par la Chine.' }],
        ['Localiser les grands pôles du territoire des États-Unis.',
          { e: 'Document : carte de quelques grands pôles du territoire des États-Unis.', fig: 'g43-carte-etats-unis.svg',
            q: 'Citez trois villes de la façade atlantique et deux villes de la façade pacifique figurant sur la carte.',
            r: 'Façade atlantique : Boston, New York, Washington (et Miami). Façade pacifique : Seattle, San Francisco, Los Angeles.' },
          { e: 'Document : carte de quelques grands pôles du territoire des États-Unis.', fig: 'g43-carte-etats-unis.svg',
            q: 'À l’aide de la carte, montrez que les principaux pôles des États-Unis sont situés sur les littoraux et les Grands Lacs.',
            r: 'La carte montre que les grandes villes se concentrent sur les marges du territoire : au Nord-Est, la Mégalopolis (Boston, New York, Washington), cœur du pays ; autour des Grands Lacs, Chicago et Detroit, dans l’ancienne région industrielle ; sur la façade pacifique, Seattle, San Francisco et Los Angeles, tournées vers l’Asie ; sur le golfe du Mexique, Houston, ville du pétrole ; au Sud-Est, Atlanta et Miami. L’intérieur du pays, en particulier les Grandes Plaines et les montagnes de l’Ouest, est beaucoup moins peuplé. Cette organisation périphérique s’explique par l’histoire du peuplement, venu de l’Atlantique, et par l’ouverture sur le monde : les façades maritimes et les grands aéroports relient ces pôles à la mondialisation.' }],
        ['Comprendre le rôle de la Mégalopolis du Nord-Est.',
          { q: 'Qu’est-ce que la Mégalopolis du Nord-Est des États-Unis ?',
            r: 'C’est un ensemble urbain presque continu, de Boston à Washington, qui rassemble de très grandes villes (dont New York) et concentre une grande partie des pouvoirs économiques et politiques du pays.' },
          { q: 'Montrez que la Mégalopolis est le centre de commandement des États-Unis et un pôle majeur de la mondialisation.',
            r: 'La Mégalopolis, longue de près de 800 km, de Boston à Washington, rassemble plus de 50 millions d’habitants. Elle concentre des fonctions de commandement politique (Washington, capitale fédérale), économique et financier (New York : Wall Street, sièges de firmes transnationales, banques), international (siège de l’ONU), intellectuel (universités comme Harvard et le MIT près de Boston, Columbia, Princeton) et culturel (médias, musées). Elle est reliée au monde par de grands ports et aéroports internationaux. C’est une interface majeure entre les États-Unis et le reste du monde, en particulier l’Europe.' }],
        ['Comprendre les effets de la désindustrialisation (Rust Belt).',
          { q: 'Pourquoi appelle-t-on la région des Grands Lacs la « Rust Belt » (ceinture de la rouille) ?',
            r: 'Parce que cette ancienne grande région industrielle (acier, automobile) a connu une forte désindustrialisation : de nombreuses usines ont fermé et rouillent, abandonnées.' },
          { q: 'Expliquez comment la mondialisation a transformé l’ancienne région industrielle du Nord-Est et des Grands Lacs.',
            r: 'La Manufacturing Belt était au XXe siècle le cœur industriel des États-Unis : sidérurgie à Pittsburgh, automobile à Detroit, industries à Chicago. À partir des années 1970, la concurrence des pays d’Asie, puis les délocalisations vers le Mexique et la Chine, et l’automatisation ont fait disparaître des millions d’emplois industriels : usines fermées, chômage, départ des habitants, villes en déclin comme Detroit. On parle alors de Rust Belt. Certaines villes se sont reconverties dans les services, la santé, la recherche (Pittsburgh) ou les industries de pointe. Le sentiment d’abandon d’une partie des habitants explique le succès des discours protectionnistes dans cette région.' }],
        ['Comprendre le dynamisme de la Sun Belt.',
          { q: 'Qu’est-ce que la Sun Belt ? Citez deux villes de cette région.',
            r: 'C’est l’ensemble des États du Sud et de l’Ouest des États-Unis, dynamiques et attractifs. Exemples de villes : Los Angeles, Houston, Dallas, Atlanta, Miami, Phoenix.' },
          { q: 'Expliquez pourquoi la Sun Belt attire populations et activités depuis plusieurs décennies.',
            r: 'Depuis les années 1960-1970, la population et les activités se déplacent vers les États du Sud et de l’Ouest. Cette région attire par son climat ensoleillé (retraités en Floride et en Arizona), ses terrains disponibles et moins chers, des salaires et des impôts plus faibles, et des activités nouvelles : haute technologie (Silicon Valley, Austin), aéronautique et spatial, énergie et pétrochimie (Houston, Texas), tourisme et loisirs (Floride, Californie, Las Vegas), cinéma (Hollywood). Les façades pacifique et du golfe du Mexique profitent aussi de la croissance des échanges avec l’Asie et l’Amérique latine. Le Texas et la Floride figurent ainsi parmi les États dont la population augmente le plus. Mais cette croissance pose des problèmes d’eau et d’étalement urbain dans des régions souvent arides.' }],
        ['Connaître un technopôle : la Silicon Valley.',
          { q: 'Où se trouve la Silicon Valley et quelles activités y trouve-t-on ?',
            r: 'Elle se trouve en Californie, au sud de la baie de San Francisco. On y trouve des entreprises de haute technologie (informatique, internet, intelligence artificielle), des universités (Stanford) et des centres de recherche.' },
          { q: 'Expliquez pourquoi la Silicon Valley est un pôle majeur de la mondialisation.',
            r: 'La Silicon Valley rassemble des universités prestigieuses (Stanford, Berkeley), des centres de recherche, des sociétés de capital-risque qui financent les jeunes entreprises (start-up), et les sièges de géants du numérique (Apple, Alphabet-Google, Meta, Nvidia…). Cette concentration favorise l’innovation : idées, ingénieurs et capitaux circulent facilement. Elle attire des talents du monde entier, notamment d’Inde et de Chine, et ses produits et services sont diffusés sur toute la planète. C’est un technopôle de rang mondial, interface entre les États-Unis et l’Asie. Mais il connaît aussi des difficultés : prix du logement très élevés, embouteillages, inégalités et sans-abris.' }],
        ['Analyser l’intégration régionale en Amérique du Nord.',
          { q: 'Avec quels pays les États-Unis forment-ils une zone de libre-échange ? Comment s’appelle-t-elle ?',
            r: 'Avec le Canada et le Mexique. L’ALENA, créé en 1994, a été remplacé en 2020 par l’ACEUM (accord Canada-États-Unis-Mexique).' },
          { q: 'Montrez que l’intégration régionale en Amérique du Nord a transformé la frontière entre les États-Unis et le Mexique.',
            r: 'Avec l’ALENA (1994), puis l’ACEUM (2020), les échanges entre les États-Unis, le Canada et le Mexique ont fortement augmenté : le Mexique et le Canada sont aujourd’hui parmi les tout premiers partenaires commerciaux des États-Unis. Des entreprises, notamment américaines, ont installé au nord du Mexique des maquiladoras, usines d’assemblage qui profitent d’une main-d’œuvre moins chère et exportent vers les États-Unis (automobile, électronique). La frontière est devenue une interface très active, avec des villes jumelles (San Diego-Tijuana, El Paso-Ciudad Juárez) et des flux intenses de camions et de travailleurs. Mais c’est aussi une frontière très contrôlée contre l’immigration irrégulière, et les États-Unis menacent régulièrement de relever leurs droits de douane.' }],
        ['Analyser une frontière fermée aux hommes mais ouverte aux marchandises.',
          { e: 'Document : la barrière frontalière entre Tijuana (Mexique) et San Diego (États-Unis), sur la plage, photographie de 2017.', fig: 'g43-frontiere-tijuana.jpg', src: 'Photo Tomascastelazo, CC BY-SA 4.0, Wikimedia Commons',
            q: 'Que montre la photographie ? Quel est le rôle de cet aménagement ?',
            r: 'Elle montre une haute barrière métallique qui descend jusque dans l’océan, sur une plage. Elle marque la frontière entre le Mexique et les États-Unis et sert à empêcher les passages irréguliers de migrants.' },
          { e: 'Document : la barrière frontalière entre Tijuana (Mexique) et San Diego (États-Unis), sur la plage, photographie de 2017.', fig: 'g43-frontiere-tijuana.jpg', src: 'Photo Tomascastelazo, CC BY-SA 4.0, Wikimedia Commons',
            q: 'Montrez, à partir de la photographie et de vos connaissances, que la frontière entre les États-Unis et le Mexique est à la fois une barrière et une interface.',
            r: 'La photographie montre une barrière métallique très haute qui se prolonge jusque dans l’océan Pacifique : sur plus de 3 000 km, la frontière est en partie fermée par des murs et des barrières, surveillée par des milliers d’agents, des caméras et des drones, pour arrêter l’immigration irrégulière venue du Mexique et d’Amérique centrale. C’est une barrière pour les hommes. Mais c’est aussi l’une des frontières les plus franchies du monde : des centaines de milliers de personnes et des milliers de camions la traversent légalement chaque jour par les postes-frontières, comme celui de San Ysidro, entre Tijuana et San Diego. Les maquiladoras, les échanges commerciaux de l’ACEUM et les travailleurs frontaliers en font une interface économique majeure, ouverte aux marchandises et aux capitaux, mais filtrante pour les personnes.' }],
      ],
    },
    {
      nom: 'Les dynamiques d’un grand ensemble géographique africain : l’Afrique de l’Ouest',
      synthese: `**L'Afrique de l'Ouest dans la mondialisation**

**Un ensemble jeune et en forte croissance démographique** : environ 450 millions d'habitants ; le **Nigeria**, pays le plus peuplé d'Afrique (plus de 220 millions d'habitants), avec **Lagos**, l'une des plus grandes villes du continent. Urbanisation rapide, population très jeune.

**Une intégration ancienne et croissante à la mondialisation**, surtout comme **exportatrice de matières premières** : cacao (la **Côte d'Ivoire** est le premier producteur mondial, devant le **Ghana**), pétrole du golfe de Guinée (Nigeria), or, uranium (Niger), coton. Ces exportations rendent les économies dépendantes des cours mondiaux.

**Un littoral dynamique, un intérieur en difficulté** : les villes portuaires du **golfe de Guinée** (Abidjan, Lagos, Lomé, Accra, Cotonou, Dakar) concentrent hommes et activités ; des **corridors** (routes, voies ferrées) les relient aux pays **enclavés** du Sahel (Mali, Burkina Faso, Niger). Le **Sahel** est touché par l'insécurité (groupes djihadistes), la pauvreté et les effets du changement climatique.

**Des acteurs nombreux** : États, organisations régionales (**CEDEAO**, union monétaire **UEMOA** avec le franc CFA), firmes étrangères (européennes, chinoises), diasporas. La **Chine** est devenue un partenaire majeur (infrastructures, ports, routes).`,
      definitions: `Pays enclavé : pays qui n'a pas d'accès direct à la mer.
Corridor de transport : axe (route, voie ferrée) qui relie un port à son arrière-pays.
Matières premières : produits bruts extraits ou cultivés (pétrole, minerais, cacao), qui seront transformés.
Économie de rente : économie qui dépend surtout de l'exportation d'une ou de quelques matières premières.
CEDEAO : Communauté économique des États de l'Afrique de l'Ouest, organisation régionale créée en 1975.
Sahel : bande de territoires semi-arides au sud du Sahara.
Secteur informel : activités économiques non déclarées et non enregistrées par l'État.`,
      notions: [
        ['Localiser l’Afrique de l’Ouest et ses grandes villes.',
          { e: 'Document : carte de l’Afrique de l’Ouest, villes et ports du littoral.', fig: 'g43-carte-afrique-ouest.svg',
            q: 'Citez trois grandes villes portuaires du golfe de Guinée et un pays sans accès à la mer.',
            r: 'Villes portuaires : Abidjan, Accra, Lomé, Cotonou, Lagos. Pays sans accès à la mer : le Mali, le Burkina Faso ou le Niger.' },
          { e: 'Document : carte de l’Afrique de l’Ouest, villes et ports du littoral.', fig: 'g43-carte-afrique-ouest.svg',
            q: 'À l’aide de la carte, montrez que l’Afrique de l’Ouest oppose un littoral dynamique et des pays enclavés de l’intérieur.',
            r: 'La carte montre que les plus grandes villes, presque toutes portuaires, sont alignées le long du littoral atlantique et du golfe de Guinée : Dakar, Abidjan, Accra, Lomé, Cotonou, Lagos. Elles concentrent la population, les activités, les ports par lesquels passent les exportations et les importations, et les aéroports internationaux : ce sont les interfaces avec le reste du monde. À l’intérieur, le Mali, le Burkina Faso et le Niger, pays sahéliens, n’ont pas d’accès à la mer : leurs capitales (Bamako, Ouagadougou, Niamey) dépendent des ports côtiers et des corridors routiers et ferroviaires qui les y relient, ce qui augmente le coût de leurs échanges. Cette opposition littoral-intérieur est un trait majeur de l’organisation de la région.' }],
        ['Connaître la croissance démographique et urbaine de l’Afrique de l’Ouest.',
          { q: 'Quel est le pays le plus peuplé d’Afrique ? Citez sa plus grande ville.',
            r: 'Le Nigeria (plus de 220 millions d’habitants) ; sa plus grande ville est Lagos.' },
          { q: 'Montrez que la croissance démographique et urbaine est à la fois un atout et un défi pour l’Afrique de l’Ouest.',
            r: 'L’Afrique de l’Ouest a une population très jeune et en forte croissance (fécondité encore élevée, notamment au Niger, au Mali, au Nigeria), et ses villes grandissent très vite (Lagos, Abidjan, Dakar). C’est un atout : une main-d’œuvre abondante, un marché intérieur qui s’élargit, une classe moyenne urbaine qui consomme, une jeunesse créative (musique, numérique, cinéma de Nollywood au Nigeria). Mais c’est aussi un défi : il faut scolariser, soigner, loger et employer chaque année des millions de jeunes ; beaucoup travaillent dans le secteur informel, et les villes manquent de logements, de transports, d’eau et d’assainissement, d’où l’extension des quartiers précaires.' }],
        ['Comprendre l’insertion de l’Afrique de l’Ouest dans la mondialisation par les matières premières.',
          { q: 'Quel pays est le premier producteur mondial de cacao ? Quel autre pays d’Afrique de l’Ouest en produit beaucoup ?',
            r: 'La Côte d’Ivoire est le premier producteur mondial de cacao ; le Ghana est le deuxième.' },
          { q: 'Expliquez pourquoi la dépendance aux matières premières est une fragilité pour les économies d’Afrique de l’Ouest.',
            r: 'L’Afrique de l’Ouest est surtout intégrée à la mondialisation comme exportatrice de matières premières : cacao (Côte d’Ivoire, Ghana), pétrole (Nigeria), or (Ghana, Mali, Burkina Faso), uranium (Niger), coton. Ces produits sont souvent exportés bruts et transformés ailleurs : le chocolat est fabriqué surtout en Europe et en Amérique, où se fait l’essentiel de la valeur ajoutée. Les économies dépendent donc des cours mondiaux, qui varient fortement : quand le prix du pétrole chute, les recettes du Nigeria s’effondrent. Les producteurs, comme les petits planteurs de cacao, touchent une faible part du prix final. Pour réduire cette dépendance, les États cherchent à transformer davantage sur place (broyage du cacao en Côte d’Ivoire) et à diversifier leurs économies.' }],
        ['Analyser le paysage d’une métropole ouest-africaine.',
          { e: 'Document : le quartier du Plateau, à Abidjan (Côte d’Ivoire), vu depuis la lagune Ébrié, photographie de 2010.', fig: 'g43-abidjan.jpg', src: 'Photo RyansWorld, CC BY-SA 3.0, Wikimedia Commons',
            q: 'Décrivez le paysage de la photographie. Quelle fonction a ce quartier ?',
            r: 'On voit, au bord d’une étendue d’eau (une lagune), de nombreux immeubles et tours de bureaux. Le Plateau est le quartier des affaires (CBD) d’Abidjan : on y trouve des banques, des sièges d’entreprises et des administrations.' },
          { e: 'Document : le quartier du Plateau, à Abidjan (Côte d’Ivoire), vu depuis la lagune Ébrié, photographie de 2010.', fig: 'g43-abidjan.jpg', src: 'Photo RyansWorld, CC BY-SA 3.0, Wikimedia Commons',
            q: 'Montrez qu’Abidjan est un pôle majeur de l’Afrique de l’Ouest, connecté à la mondialisation.',
            r: 'Le Plateau, quartier des affaires d’Abidjan, avec ses tours de bureaux au bord de la lagune Ébrié, concentre des sièges de banques et d’entreprises ivoiriennes et étrangères, des ministères et la bourse régionale des valeurs (BRVM) de l’Union monétaire ouest-africaine. Abidjan, plus grande ville de Côte d’Ivoire, possède l’un des principaux ports d’Afrique de l’Ouest : il exporte le cacao, le café et d’autres produits, et dessert les pays enclavés voisins (Burkina Faso, Mali) par des routes et la voie ferrée Abidjan-Ouagadougou. Son aéroport la relie à l’Europe et au reste de l’Afrique. Mais cette métropole est aussi marquée par de fortes inégalités, avec des quartiers précaires à côté de ce centre moderne.' }],
        ['Comprendre le rôle des corridors et l’enclavement des pays du Sahel.',
          { q: 'Qu’est-ce qu’un pays enclavé ? Donnez un exemple en Afrique de l’Ouest.',
            r: 'C’est un pays qui n’a pas d’accès direct à la mer. Exemples : le Mali, le Burkina Faso, le Niger.' },
          { q: 'Expliquez comment les pays enclavés du Sahel sont reliés à la mondialisation et quelles difficultés cela pose.',
            r: 'Les pays du Sahel (Mali, Burkina Faso, Niger) n’ont pas de façade maritime : leurs importations et leurs exportations doivent passer par les ports d’autres pays (Dakar, Abidjan, Lomé, Cotonou), grâce à des corridors routiers et ferroviaires de plus de 1 000 km. Cela allonge les délais, augmente fortement les coûts de transport et rend ces pays dépendants de la situation politique de leurs voisins (fermetures de frontières, crises). Les États et les bailleurs internationaux, dont la Chine, financent des routes, des voies ferrées et des « ports secs » pour améliorer ces corridors. L’enclavement, ajouté à l’insécurité et au climat aride, explique en partie que ces pays soient parmi les plus pauvres du monde.' }],
        ['Comprendre les difficultés du Sahel.',
          { q: 'Citez deux difficultés que connaissent les pays du Sahel.',
            r: 'L’insécurité liée aux groupes armés djihadistes, la pauvreté, la sécheresse et les effets du changement climatique, l’enclavement, une forte croissance démographique, l’instabilité politique (coups d’État).' },
          { q: 'Montrez que le Sahel est un espace en crise, à la fois environnementale, sécuritaire et politique.',
            r: 'Le Sahel, bande semi-aride au sud du Sahara, est un espace fragile : les pluies y sont faibles et irrégulières, les sécheresses fréquentes, et le changement climatique menace l’agriculture et l’élevage, alors que la population augmente rapidement. Depuis les années 2010, des groupes armés djihadistes se sont développés au Mali, au Burkina Faso et au Niger, provoquant des milliers de morts et des millions de déplacés. Plusieurs coups d’État militaires ont eu lieu dans ces pays entre 2020 et 2023 ; les nouveaux pouvoirs ont rompu avec la France, se sont rapprochés de la Russie et ont formé l’Alliance des États du Sahel, puis ont quitté la CEDEAO en 2025. Ces crises aggravent la pauvreté et poussent une partie des habitants à migrer, d’abord vers les pays voisins.' }],
        ['Identifier les acteurs de l’intégration régionale et de la mondialisation en Afrique de l’Ouest.',
          { q: 'Qu’est-ce que la CEDEAO ?',
            r: 'C’est la Communauté économique des États de l’Afrique de l’Ouest, une organisation régionale créée en 1975 pour favoriser la coopération et les échanges entre les pays de la région (libre circulation des personnes, commerce).' },
          { q: 'Montrez que de nombreux acteurs, régionaux et étrangers, participent aux dynamiques de l’Afrique de l’Ouest.',
            r: 'Les États aménagent leur territoire (ports, routes, barrages) et cherchent à attirer les investissements. Les organisations régionales jouent un rôle important : la CEDEAO favorise la libre circulation des personnes et les échanges, l’UEMOA rassemble des pays qui partagent le franc CFA. Les acteurs étrangers sont nombreux : anciennes puissances coloniales comme la France, firmes transnationales (cacao, pétrole, mines, ports), et de plus en plus la Chine, qui finance et construit des routes, des voies ferrées, des ports et des stades, ainsi que la Turquie, l’Inde ou les pays du Golfe. Les diasporas envoient des fonds et investissent. Enfin, les habitants eux-mêmes, par le commerce et les mobilités, souvent informels, relient les territoires entre eux.' }],
      ],
    },
  ],
};

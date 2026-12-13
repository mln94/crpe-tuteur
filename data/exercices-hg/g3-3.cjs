// Géographie 3e · Thème 3 · La France et l'Union européenne
const EURO = ['Austria', 'Belgium', 'Bulgaria', 'Croatia', 'Cyprus', 'Estonia', 'Finland', 'France', 'Germany', 'Greece', 'Ireland', 'Italy', 'Latvia', 'Lithuania', 'Luxembourg', 'Malta', 'Netherlands', 'Portugal', 'Slovakia', 'Slovenia', 'Spain'];
const UE_HORS_EURO = ['Czechia', 'Denmark', 'Hungary', 'Poland', 'Romania', 'Sweden'];

module.exports = {
  discipline: 'geographie', classe: '3e',
  thematique: 'La France et l’Union européenne',
  figures(L) {
    const pays = {};
    EURO.forEach(p => { pays[p] = '#2563eb'; });
    UE_HORS_EURO.forEach(p => { pays[p] = '#93c5fd'; });
    pays['United Kingdom'] = '#d1d5db';
    L.carte({ nom: 'g33-carte-ue.svg', titre: 'L’Union européenne en 2026 : États membres, zone euro et sièges des institutions', etendue: [[-12, 33.5], [36, 66]], largeur: 640, pays,
      points: [
        { lon: 4.35, lat: 50.85, num: 1, couleur: '#f59e0b' }, { lon: 7.75, lat: 48.58, num: 2, couleur: '#f59e0b' }, { lon: 6.13, lat: 49.61, num: 3, couleur: '#f59e0b' }, { lon: 8.68, lat: 50.11, num: 4, couleur: '#f59e0b' }],
      legende: [{ couleur: '#2563eb', label: 'États membres de la zone euro (21 pays)' }, { couleur: '#93c5fd', label: 'États membres hors zone euro (6 pays)' }, { couleur: '#d1d5db', label: 'Royaume-Uni (sorti de l’UE en 2020)' },
        { couleur: '#f59e0b', point: true, label: 'Sièges des institutions (numéros 1 à 4)' }], legendeDessous: true,
      source: 'Fond de carte : Natural Earth (frontières actuelles)' });
    L.graphique({ nom: 'g33-graph-membres.svg', titre: 'Le nombre d’États membres de la construction européenne', type: 'barres',
      xs: ['1957', '1973', '1981', '1986', '1995', '2004', '2007', '2013', '2020'], series: [{ valeurs: [6, 9, 10, 12, 15, 25, 27, 28, 27], couleur: '#1d4ed8' }], ymax: 30, ypas: 5,
      yLabel: 'Nombre d’États membres', fmt: (v) => String(v), source: 'Années des élargissements (et de la sortie du Royaume-Uni en 2020). Intervalles de temps inégaux.' });
  },
  sousThemes: [
    {
      nom: 'L’Union européenne, un nouveau territoire de référence et d’appartenance',
      synthese: `**L'Union européenne, territoire de référence**

**Une construction progressive** : 6 pays fondateurs en 1957 (traités de Rome : France, RFA, Italie, Belgique, Pays-Bas, Luxembourg), 28 en 2013, **27 depuis la sortie du Royaume-Uni (Brexit, 2020)**. Environ **450 millions d'habitants**.

**Un espace d'intégration** :
- **marché unique** (1993) : libre circulation des marchandises, des capitaux, des services et des personnes ;
- **espace Schengen** : suppression des contrôles aux frontières intérieures (29 pays, dont 4 non membres de l'UE : Norvège, Islande, Suisse, Liechtenstein) ;
- **euro** : monnaie unique depuis 2002 (pièces et billets), partagée en 2026 par **21 pays** ;
- **citoyenneté européenne** (1992) : droit de vote aux élections européennes et municipales dans le pays de résidence, Erasmus.

**Des institutions** : Commission européenne et Conseil (Bruxelles), Parlement européen (Strasbourg, élu au suffrage universel direct depuis 1979), Cour de justice (Luxembourg), Banque centrale européenne (Francfort).

**La France dans l'UE** : pays fondateur ; l'Allemagne est son premier partenaire commercial ; la France est la première bénéficiaire de la **politique agricole commune** ; ses régions reçoivent des fonds européens (FEDER) ; nombreuses **régions transfrontalières** (Strasbourg-Kehl, Lille-Courtrai-Tournai, Grand Genève, travailleurs frontaliers vers le Luxembourg et la Suisse).

**Des inégalités** entre territoires européens (centre riche, périphéries) que la **politique de cohésion** cherche à réduire.`,
      definitions: `Union européenne (UE) : association de 27 États européens qui ont décidé de mettre en commun certaines compétences.
Marché unique : espace dans lequel circulent librement les marchandises, les services, les capitaux et les personnes.
Espace Schengen : ensemble de pays entre lesquels les contrôles aux frontières ont été supprimés.
Zone euro : ensemble des pays de l'UE qui ont adopté l'euro comme monnaie.
Citoyenneté européenne : statut, créé par le traité de Maastricht (1992), qui donne des droits aux ressortissants des États membres.
Région transfrontalière : espace situé de part et d'autre d'une frontière, où les échanges et les coopérations sont intenses.
Travailleur frontalier : personne qui habite dans un pays et travaille dans un pays voisin.
Politique de cohésion : politique européenne qui vise à réduire les écarts de développement entre les régions.`,
      notions: [
        ['Connaître les étapes de la construction européenne.',
          { e: 'Document : graphique du nombre d’États membres de la construction européenne (1957-2020).', fig: 'g33-graph-membres.svg',
            q: 'D’après le graphique, combien d’États ont fondé la construction européenne en 1957 ? Combien l’UE en compte-t-elle aujourd’hui ?',
            r: 'Six États en 1957 ; l’Union européenne en compte 27 aujourd’hui (depuis 2020).' },
          { e: 'Document : graphique du nombre d’États membres de la construction européenne (1957-2020).', fig: 'g33-graph-membres.svg',
            q: 'Décrivez les grandes étapes de l’élargissement de la construction européenne montrées par le graphique et expliquez la baisse de 2020.',
            r: 'La construction européenne commence avec six pays fondateurs en 1957 (France, RFA, Italie, Belgique, Pays-Bas, Luxembourg). Elle s’élargit ensuite à plusieurs reprises : 9 membres en 1973 (Royaume-Uni, Irlande, Danemark), 10 en 1981 (Grèce), 12 en 1986 (Espagne, Portugal), 15 en 1995 (Autriche, Finlande, Suède). Le plus grand élargissement a lieu en 2004 : dix pays, pour la plupart d’anciennes démocraties populaires d’Europe centrale et orientale, entrent dans l’UE après la fin de la guerre froide (25 membres), puis la Roumanie et la Bulgarie en 2007 (27) et la Croatie en 2013 (28). En 2020, le nombre baisse à 27 car le Royaume-Uni quitte l’Union après le référendum de 2016 (Brexit). C’est la première sortie d’un État membre. D’autres pays sont candidats (Ukraine, Moldavie, pays des Balkans). Attention, les intervalles de temps du graphique sont inégaux.' }],
        ['Localiser les États membres de l’Union européenne.',
          { e: 'Document : carte de l’Union européenne en 2026 (États membres, zone euro et sièges des institutions).', fig: 'g33-carte-ue.svg',
            q: 'Citez trois pays voisins de la France qui sont membres de l’Union européenne et un pays voisin qui n’en fait pas partie.',
            r: 'Membres de l’UE : la Belgique, le Luxembourg, l’Allemagne, l’Italie, l’Espagne. Pays voisins non membres : la Suisse (ou Andorre, Monaco ; le Royaume-Uni de l’autre côté de la Manche).' },
          { e: 'Document : carte de l’Union européenne en 2026 (États membres, zone euro et sièges des institutions).', fig: 'g33-carte-ue.svg',
            q: 'À l’aide de la carte, décrivez l’étendue de l’Union européenne et montrez que tous les pays d’Europe n’en font pas partie.',
            r: 'L’Union européenne s’étend du Portugal et de l’Irlande à l’ouest jusqu’aux pays baltes, à la Pologne, à la Roumanie et à la Bulgarie à l’est, et de la Finlande et de la Suède au nord jusqu’à Malte, Chypre et la Grèce au sud. Elle rassemble 27 États et environ 450 millions d’habitants. Pourtant, plusieurs pays européens n’en sont pas membres : le Royaume-Uni, qui l’a quittée en 2020 ; la Norvège, la Suisse et l’Islande, qui ont refusé d’y adhérer mais sont étroitement liées à l’UE (espace Schengen, accords commerciaux) ; les pays des Balkans occidentaux, l’Ukraine, la Moldavie et la Turquie, qui sont candidats ; la Russie et la Biélorussie. Les limites de l’UE ne correspondent donc pas à celles du continent européen.' }],
        ['Comprendre la zone euro.',
          { q: 'Depuis quand les pièces et billets en euros circulent-ils ? Combien de pays utilisent l’euro en 2026 ?',
            r: 'Depuis le 1er janvier 2002. En 2026, 21 pays de l’Union européenne utilisent l’euro (la Bulgarie l’a adopté le 1er janvier 2026).' },
          { e: 'Document : carte de l’Union européenne en 2026 (États membres, zone euro et sièges des institutions).', fig: 'g33-carte-ue.svg',
            q: 'À l’aide de la carte, montrez que la zone euro ne correspond pas à l’ensemble de l’Union européenne et expliquez les avantages de la monnaie unique.',
            r: 'La carte montre que 21 États membres sur 27 ont adopté l’euro, du Portugal à la Finlande et des pays baltes à la Croatie et à la Bulgarie. Six États membres ont conservé leur monnaie nationale : la Pologne, la Tchéquie, la Hongrie, la Roumanie, la Suède et le Danemark, qui a obtenu de ne pas être obligé d’adopter l’euro. Certains ne remplissent pas encore les conditions économiques exigées, d’autres ne le souhaitent pas. La monnaie unique, utilisée depuis 2002, facilite les échanges et les voyages (pas de change, prix comparables), stabilise les prix et fait de l’euro la deuxième monnaie du monde après le dollar. La Banque centrale européenne, installée à Francfort, dirige la politique monétaire de la zone euro.' }],
        ['Comprendre l’espace Schengen et la libre circulation.',
          { q: 'Qu’est-ce que l’espace Schengen ?',
            r: 'C’est un espace dans lequel les contrôles systématiques aux frontières intérieures ont été supprimés : on peut passer d’un pays à l’autre sans présenter de papiers. Il est issu des accords de Schengen (1985).' },
          { q: 'Montrez que l’espace Schengen ne correspond pas exactement à l’Union européenne et expliquez ses effets pour les habitants.',
            r: 'L’espace Schengen, créé par les accords de 1985 et appliqué depuis 1995, rassemble 29 pays : 25 des 27 membres de l’UE (l’Irlande et Chypre n’en font pas partie) et 4 pays non membres de l’UE (Norvège, Islande, Suisse, Liechtenstein). À l’intérieur, les contrôles systématiques aux frontières ont disparu : les habitants peuvent voyager, travailler, étudier ou faire leurs courses dans un pays voisin facilement, ce qui favorise les échanges, le tourisme et le développement des régions transfrontalières. En contrepartie, les contrôles sont renforcés aux frontières extérieures, avec l’agence Frontex. Les États peuvent rétablir temporairement des contrôles en cas de menace (attentats, crise sanitaire de 2020, pressions migratoires), comme la France l’a fait à plusieurs reprises.' }],
        ['Connaître les institutions de l’Union européenne et leurs sièges.',
          { e: 'Document : carte de l’Union européenne en 2026 (États membres, zone euro et sièges des institutions).', fig: 'g33-carte-ue.svg',
            q: 'Nommez les villes 1 et 2 sur la carte et citez une institution européenne installée dans chacune.',
            r: '1 : Bruxelles, siège de la Commission européenne et du Conseil de l’Union européenne. 2 : Strasbourg, siège du Parlement européen.' },
          { e: 'Document : l’hémicycle du Parlement européen à Strasbourg pendant une séance plénière, photographie de 2014.', fig: 'g33-hemicycle.jpg', src: 'Photo Diliff, CC BY-SA 3.0, Wikimedia Commons',
            q: 'Présentez le rôle du Parlement européen, que montre la photographie, et sa place parmi les institutions de l’Union européenne.',
            r: 'La photographie montre l’hémicycle de Strasbourg, où siègent les députés européens lors des sessions plénières. Le Parlement européen, élu au suffrage universel direct par les citoyens européens tous les cinq ans depuis 1979, compte 720 députés depuis 2024, dont 81 élus en France. Il vote les lois européennes et le budget de l’Union avec le Conseil de l’Union européenne, qui représente les gouvernements des États, et contrôle la Commission européenne, installée à Bruxelles, qui propose les lois et veille à leur application. Le Conseil européen, qui réunit les chefs d’État et de gouvernement, fixe les grandes orientations. La Cour de justice (Luxembourg) veille au respect du droit européen et la Banque centrale européenne (Francfort) gère l’euro. Le choix de Strasbourg, ville frontalière longtemps disputée entre la France et l’Allemagne, symbolise la réconciliation européenne.' }],
        ['Comprendre la citoyenneté européenne.',
          { q: 'Citez deux droits liés à la citoyenneté européenne.',
            r: 'Voter et être candidat aux élections européennes et municipales dans le pays de l’UE où l’on réside, circuler, s’installer, travailler et étudier librement dans un autre pays de l’UE, être protégé par les ambassades des autres pays de l’UE hors de l’Union.' },
          { q: 'Montrez que la citoyenneté européenne fait de l’Union un territoire d’appartenance pour ses habitants.',
            r: 'Créée par le traité de Maastricht (1992), la citoyenneté européenne s’ajoute à la nationalité de chaque État. Elle donne des droits concrets : circuler, résider, travailler et étudier dans tous les pays de l’UE, voter et être élu aux élections municipales et européennes dans son pays de résidence, bénéficier de la protection consulaire des autres États membres hors de l’Union. Des programmes comme Erasmus+ (depuis 1987) ont permis à des millions de jeunes d’étudier ou de se former dans un autre pays. Des symboles (drapeau, hymne, devise « Unie dans la diversité », journée de l’Europe le 9 mai) et la monnaie commune renforcent ce sentiment d’appartenance. Mais il reste inégal selon les pays et les groupes sociaux, et l’abstention aux élections européennes est souvent forte.' }],
        ['Analyser une région transfrontalière.',
          { e: 'Document : le pont du tramway sur le Rhin entre Strasbourg (France) et Kehl (Allemagne), photographié en décembre 2016, peu avant la mise en service de la ligne en 2017.', fig: 'g33-tram-kehl.jpg', src: 'Photo Tangopaso, domaine public, Wikimedia Commons',
            q: 'Quel fleuve ce pont franchit-il ? Quels pays relie-t-il ?',
            r: 'Il franchit le Rhin et relie la France (Strasbourg) et l’Allemagne (Kehl).' },
          { e: 'Document : le pont du tramway sur le Rhin entre Strasbourg (France) et Kehl (Allemagne), photographié en décembre 2016, peu avant la mise en service de la ligne en 2017.', fig: 'g33-tram-kehl.jpg', src: 'Photo Tangopaso, domaine public, Wikimedia Commons',
            q: 'Montrez, à partir de l’exemple de Strasbourg-Kehl, que les frontières intérieures de l’Union européenne sont devenues des espaces de coopération.',
            r: 'Le Rhin a longtemps été une frontière disputée entre la France et l’Allemagne, au cœur de guerres meurtrières. Aujourd’hui, grâce à la construction européenne et à l’espace Schengen, il n’y a plus de contrôle systématique : on traverse le Rhin à pied par la passerelle des Deux Rives, en voiture par le pont de l’Europe, et depuis 2017 en tramway, comme sur la photographie, la ligne D reliant le centre de Strasbourg à Kehl. Les deux villes coopèrent au sein de l’Eurodistrict Strasbourg-Ortenau : transports communs, projets de santé, d’éducation (écoles bilingues), d’environnement. Chaque jour, des habitants traversent la frontière pour travailler, faire leurs courses ou se divertir. Les frontières intérieures de l’UE sont ainsi devenues des interfaces, même si des différences de droit, de langue et de fiscalité demeurent.' }],
        ['Comprendre les inégalités entre territoires européens et la politique de cohésion.',
          { q: 'Quel est l’objectif de la politique de cohésion de l’Union européenne ?',
            r: 'Réduire les écarts de richesse et de développement entre les régions européennes, en finançant des projets dans les régions les moins développées.' },
          { q: 'Montrez que l’Union européenne est un espace inégalement développé et expliquez comment elle cherche à réduire ces inégalités.',
            r: 'L’Union européenne présente de fortes inégalités : les régions les plus riches forment un cœur économique allant du sud de l’Angleterre au nord de l’Italie en passant par le Benelux, la vallée du Rhin et le sud de l’Allemagne, autour de grandes métropoles (Paris, Francfort, Munich, Milan, Amsterdam). Les régions de l’Est (Bulgarie, Roumanie), du Sud (Grèce, sud de l’Italie, Portugal) et les régions ultrapériphériques ont un niveau de vie plus faible, même si les écarts se réduisent depuis l’adhésion des pays d’Europe centrale. La politique de cohésion, qui représente environ un tiers du budget européen, finance par le FEDER, le FSE et le Fonds de cohésion des infrastructures (routes, voies ferrées, réseaux numériques), des projets d’innovation, de formation et d’emploi, en priorité dans les régions les moins développées. La Pologne en est ainsi la première bénéficiaire.' }],
        ['Comprendre la place de la France dans l’Union européenne.',
          { q: 'Quel est le premier partenaire commercial de la France ?',
            r: 'L’Allemagne.' },
          { q: 'Montrez que l’Union européenne est le principal espace de référence de la France.',
            r: 'La France est l’un des six pays fondateurs de la construction européenne et, avec l’Allemagne, l’un de ses moteurs (traité de l’Élysée en 1963, couple franco-allemand). L’Union européenne est son premier espace d’échanges : plus de la moitié de son commerce extérieur se fait avec les autres États membres, et l’Allemagne est son premier partenaire commercial. La France est la première bénéficiaire de la politique agricole commune, et ses régions reçoivent des fonds européens pour leurs projets. Une grande partie des lois françaises applique des décisions européennes. Les Français peuvent étudier, travailler et vivre librement dans l’Union, et de nombreuses régions françaises sont tournées vers leurs voisins européens (Grand Est, Hauts-de-France, Auvergne-Rhône-Alpes avec la Suisse et l’Italie). La France contribue aussi davantage au budget européen qu’elle n’en reçoit.' }],
        ['Comprendre la politique agricole commune (PAC).',
          { q: 'Qu’est-ce que la politique agricole commune (PAC) ? Depuis quand existe-t-elle ?',
            r: 'C’est la politique de l’Union européenne qui soutient les agriculteurs et le développement rural, grâce à des aides financières. Elle existe depuis 1962.' },
          { q: 'Expliquez le rôle de la PAC dans l’agriculture française et les débats qu’elle suscite.',
            r: 'Créée en 1962, la PAC devait moderniser l’agriculture, assurer l’autosuffisance alimentaire de l’Europe et garantir un revenu aux agriculteurs. Elle a favorisé l’essor d’une agriculture productive et exportatrice, dont la France, premier producteur agricole de l’Union, a beaucoup profité : elle est la première bénéficiaire de la PAC, qui représente une part importante du revenu de nombreux agriculteurs. Aujourd’hui, la PAC finance aussi le développement rural et encourage des pratiques plus respectueuses de l’environnement. Mais elle est débattue : ses aides profitent davantage aux grandes exploitations, ses exigences environnementales sont jugées insuffisantes par les uns et trop contraignantes par les autres, et les agriculteurs dénoncent la complexité administrative et la concurrence des produits importés, comme lors des mobilisations de 2024.' }],
        ['Comprendre le Brexit et ses conséquences.',
          { q: 'Qu’est-ce que le Brexit ?',
            r: 'C’est la sortie du Royaume-Uni de l’Union européenne, décidée par référendum en 2016 et effective le 31 janvier 2020.' },
          { q: 'Expliquez les causes et les conséquences du Brexit, notamment pour la France.',
            r: 'En 2016, une majorité de Britanniques vote pour quitter l’Union européenne, dont le Royaume-Uni était membre depuis 1973 : ils souhaitaient retrouver la pleine souveraineté de leur pays, contrôler l’immigration et ne plus contribuer au budget européen. La sortie devient effective le 31 janvier 2020, et un accord commercial s’applique depuis 2021. Les conséquences sont importantes : rétablissement des contrôles douaniers et des formalités aux frontières, notamment dans les ports de Calais et de Dunkerque, et au tunnel sous la Manche ; fin de la libre circulation des personnes et de la participation britannique à Erasmus ; tensions sur la pêche dans la Manche ; question de la frontière entre l’Irlande et l’Irlande du Nord. Le Brexit montre que la construction européenne n’est pas irréversible, mais il a aussi renforcé l’unité des 27 lors des négociations.' }],
      ],
    },
    {
      nom: 'La France et l’Europe dans le monde',
      synthese: `**La France et l'Union européenne dans le monde**

**La France, une puissance mondiale moyenne** : environ 68 millions d'habitants, l'une des premières économies du monde (septième rang environ) ; membre permanent du **Conseil de sécurité de l'ONU** ; puissance militaire et **nucléaire** ; présence dans tous les océans grâce aux territoires ultramarins ; rayonnement culturel (première destination touristique mondiale, langue française, gastronomie, luxe, patrimoine) ; **Francophonie** (OIF, près de 90 États et gouvernements ; plus de 320 millions de locuteurs du français dans le monde) ; grandes firmes transnationales.

**L'Union européenne, une puissance économique et commerciale** : environ 450 millions d'habitants, grand **marché** de consommateurs riches, l'une des **premières puissances commerciales** du monde ; l'euro, deuxième monnaie mondiale ; premier contributeur mondial à l'**aide publique au développement** ; influence par les normes (protection des données, environnement) ; **Pacte vert** (neutralité climatique en 2050).

**Mais une puissance incomplète** : pas d'armée commune (la défense repose surtout sur l'OTAN et les armées nationales), divisions entre États sur la politique étrangère ; dépendances énergétiques et technologiques ; concurrence des États-Unis et de la Chine. La guerre en Ukraine (2022) a relancé l'effort de défense européen.`,
      definitions: `Puissance : capacité d'un État à imposer sa volonté et à exercer son influence dans le monde.
Hard power / soft power : puissance par la force (militaire, économique) / puissance par l'influence (culture, valeurs, langue).
Conseil de sécurité de l'ONU : organe chargé du maintien de la paix, qui compte 5 membres permanents disposant d'un droit de veto (États-Unis, Russie, Chine, Royaume-Uni, France).
Dissuasion nucléaire : stratégie qui consiste à décourager toute attaque grâce à la menace d'une riposte nucléaire.
Francophonie : ensemble des personnes et des pays qui utilisent le français ; l'Organisation internationale de la Francophonie (OIF) les rassemble.
Aide publique au développement : aide financière accordée par les États riches aux pays en développement.
OTAN : alliance militaire créée en 1949 autour des États-Unis.`,
      notions: [
        ['Identifier les éléments de la puissance française.',
          { q: 'Citez trois éléments qui font de la France une puissance mondiale.',
            r: 'Un siège de membre permanent au Conseil de sécurité de l’ONU, l’arme nucléaire, l’une des premières économies du monde, la présence dans tous les océans grâce à l’outre-mer, le rayonnement culturel et touristique, la Francophonie, de grandes firmes transnationales.' },
          { q: 'Montrez que la France est une puissance mondiale, mais une puissance moyenne.',
            r: 'La France dispose de nombreux atouts de puissance : l’une des dix premières économies du monde, de grandes firmes transnationales (luxe, aéronautique, énergie, agroalimentaire), un siège permanent avec droit de veto au Conseil de sécurité de l’ONU, l’arme nucléaire et une armée capable d’intervenir loin de ses frontières, une présence dans tous les océans grâce à ses territoires ultramarins et à sa ZEE, et une influence culturelle forte (langue, tourisme, patrimoine, gastronomie). Mais elle reste une puissance moyenne : sa population et son économie sont bien inférieures à celles des États-Unis ou de la Chine, son industrie a reculé, son influence en Afrique diminue, et elle ne peut pas agir seule sur les grands enjeux mondiaux. C’est pourquoi elle mise sur l’Union européenne pour peser davantage.' }],
        ['Comprendre le rôle diplomatique et militaire de la France.',
          { q: 'Quels sont les cinq membres permanents du Conseil de sécurité de l’ONU ?',
            r: 'Les États-Unis, la Russie, la Chine, le Royaume-Uni et la France.' },
          { q: 'Montrez que la France dispose de moyens diplomatiques et militaires qui lui permettent d’agir dans le monde.',
            r: 'Membre permanent du Conseil de sécurité de l’ONU, la France dispose d’un droit de veto et participe aux grandes décisions sur la paix et la sécurité ; elle possède l’un des plus vastes réseaux d’ambassades et de consulats du monde et accueille des organisations internationales (UNESCO et OCDE à Paris, Conseil de l’Europe à Strasbourg). Sur le plan militaire, elle dispose de la dissuasion nucléaire, d’une armée capable de se projeter loin (porte-avions, forces spéciales), de forces prépositionnées dans ses territoires ultramarins et de quelques bases à l’étranger (Djibouti, Émirats arabes unis). Elle est intervenue dans de nombreuses opérations, souvent sous mandat de l’ONU ou avec ses alliés de l’OTAN et de l’UE (Sahel de 2013 à 2022). Depuis 2022, sa présence militaire en Afrique s’est toutefois fortement réduite, à la demande de plusieurs États africains.' }],
        ['Comprendre la Francophonie et le rayonnement culturel de la France.',
          { q: 'Qu’est-ce que la Francophonie ?',
            r: 'C’est l’ensemble des personnes et des pays qui parlent français. L’Organisation internationale de la Francophonie (OIF) rassemble près de 90 États et gouvernements ; plus de 320 millions de personnes parlent français dans le monde.' },
          { q: 'Montrez que la France exerce une influence culturelle (soft power) dans le monde.',
            r: 'L’influence de la France passe par sa culture et ses valeurs. Le français est parlé par plus de 320 millions de personnes, surtout en Afrique, où se trouve aujourd’hui la majorité des francophones ; c’est une langue officielle de l’ONU et de nombreuses organisations internationales. La France entretient un vaste réseau d’établissements scolaires à l’étranger, d’Instituts et d’Alliances françaises, de médias internationaux (France 24, RFI, TV5 Monde). Elle attire les étudiants étrangers et environ 100 millions de touristes internationaux par an, grâce à son patrimoine, ses musées, sa gastronomie et ses grands événements (Jeux olympiques de Paris 2024). Ses marques de luxe et de mode et son cinéma sont connus dans le monde entier. Elle se présente aussi comme la patrie des droits de l’homme. Cette influence est cependant concurrencée par la culture américaine et d’autres puissances.' }],
        ['Connaître la place de la France dans l’économie mondiale.',
          { q: 'Citez deux secteurs dans lesquels de grandes entreprises françaises sont présentes dans le monde.',
            r: 'Le luxe et la mode, la cosmétique, l’aéronautique et l’espace, l’énergie, l’agroalimentaire (vins et spiritueux), l’automobile, le tourisme et l’hôtellerie, les banques et assurances.' },
          { q: 'Montrez que la France est une puissance économique intégrée à la mondialisation, mais qui rencontre des difficultés.',
            r: 'La France est l’une des premières économies du monde. Elle possède de grandes firmes transnationales leaders mondiaux dans le luxe (LVMH, Hermès), la cosmétique (L’Oréal), l’aéronautique (Airbus, Safran), l’énergie (TotalEnergies), et attire de nombreux investissements étrangers. Elle exporte des avions, des produits de luxe, des vins et spiritueux, des produits agricoles et des médicaments, et elle est la première destination touristique mondiale. Mais elle connaît des difficultés : sa balance commerciale est déficitaire depuis le début des années 2000, son industrie a reculé (désindustrialisation), sa dette publique est élevée, et sa part dans le commerce mondial diminue face à la montée des pays émergents. Son intégration dans l’Union européenne et la zone euro renforce son poids dans les négociations commerciales.' }],
        ['Comprendre la puissance économique et commerciale de l’Union européenne.',
          { q: 'Pourquoi peut-on dire que l’Union européenne est une puissance commerciale ?',
            r: 'Parce qu’elle forme un grand marché d’environ 450 millions de consommateurs riches, qu’elle figure parmi les premières puissances commerciales du monde et qu’elle négocie les accords commerciaux au nom des 27 États membres.' },
          { q: 'Montrez que l’Union européenne est une grande puissance économique qui exerce une influence dans le monde.',
            r: 'Avec environ 450 millions d’habitants au niveau de vie élevé, l’Union européenne forme l’un des plus grands marchés du monde. Elle figure parmi les trois premières puissances commerciales, avec les États-Unis et la Chine, et c’est la Commission européenne qui négocie les accords commerciaux au nom des 27, ce qui leur donne plus de poids. L’euro est la deuxième monnaie mondiale. L’UE impose ses normes à ceux qui veulent vendre sur son marché, par exemple sur la protection des données personnelles (RGPD), la sécurité des produits, l’environnement ou les grandes plateformes numériques : on parle de puissance normative. Elle possède de grandes firmes et des pôles d’innovation, mais elle est en retard sur les États-Unis et la Chine dans certaines technologies (numérique, intelligence artificielle, batteries).' }],
        ['Comprendre les limites de la puissance européenne.',
          { q: 'Pourquoi dit-on que l’Union européenne est une puissance incomplète ?',
            r: 'Parce qu’elle est une grande puissance économique et commerciale, mais qu’elle n’a pas d’armée commune et que ses États membres sont souvent divisés sur la politique étrangère et la défense.' },
          { q: 'Montrez que l’Union européenne est une puissance encore limitée, notamment dans les domaines diplomatique et militaire.',
            r: 'L’Union européenne n’a pas d’armée commune : la défense reste une compétence des États, et la plupart d’entre eux comptent sur l’OTAN et la protection des États-Unis. Les décisions de politique étrangère doivent souvent être prises à l’unanimité, ce qui est difficile entre 27 États aux intérêts et aux histoires différents (relations avec la Russie, la Chine, le Proche-Orient). L’Union dépend aussi de l’extérieur pour son énergie, certaines matières premières et des technologies stratégiques. Cependant, la guerre en Ukraine depuis 2022 a provoqué un sursaut : l’UE a adopté des sanctions contre la Russie, soutenu l’Ukraine financièrement et militairement, réduit sa dépendance au gaz russe et lancé des programmes pour renforcer l’industrie de défense européenne. La France défend l’idée d’une « autonomie stratégique » européenne.' }],
        ['Connaître le rôle de l’Union européenne dans l’aide au développement.',
          { q: 'Quel rôle l’Union européenne joue-t-elle dans l’aide aux pays en développement ?',
            r: 'Avec ses États membres, elle est le premier contributeur mondial d’aide publique au développement : elle finance des projets de santé, d’éducation, d’accès à l’eau, d’infrastructures et l’aide humanitaire.' },
          { q: 'Montrez que l’Union européenne et la France utilisent l’aide au développement comme un moyen d’influence.',
            r: 'L’Union européenne et ses États membres fournissent ensemble plus de 40 % de l’aide publique au développement mondiale, ce qui en fait le premier donateur du monde. Cette aide finance des projets d’éducation, de santé (vaccination), d’accès à l’eau, d’agriculture, d’infrastructures, ainsi que l’aide humanitaire lors des crises et des catastrophes. La France y contribue par ses propres programmes, notamment par l’Agence française de développement, surtout en Afrique. Cette aide répond à des objectifs de solidarité et de développement durable (objectifs de développement durable de l’ONU), mais c’est aussi un instrument d’influence : elle permet de renforcer les liens avec les pays partenaires, de promouvoir des valeurs (droits de l’homme, démocratie) et de défendre ses intérêts face à d’autres puissances, comme la Chine, très active en Afrique.' }],
        ['Comprendre l’engagement de l’Union européenne pour l’environnement.',
          { q: 'Qu’est-ce que le Pacte vert pour l’Europe ?',
            r: 'C’est un ensemble de mesures adopté à partir de 2019 pour que l’Union européenne atteigne la neutralité climatique en 2050, c’est-à-dire qu’elle n’émette pas plus de gaz à effet de serre qu’elle ne peut en absorber.' },
          { q: 'Montrez que l’Union européenne cherche à être une puissance motrice dans la lutte contre le changement climatique, et les difficultés qu’elle rencontre.',
            r: 'L’Union européenne s’est fixé des objectifs ambitieux : réduire ses émissions nettes de gaz à effet de serre d’au moins 55 % en 2030 par rapport à 1990 et atteindre la neutralité climatique en 2050 (Pacte vert). Elle développe les énergies renouvelables, impose des normes d’émissions aux industries et aux véhicules neufs, a créé un marché du carbone et une taxe carbone aux frontières pour certaines importations. Elle joue un rôle important dans les négociations internationales, comme l’accord de Paris (COP21, 2015). Mais elle ne représente qu’une petite part des émissions mondiales, et ces politiques suscitent des débats : coût pour les ménages et les entreprises, inquiétude des agriculteurs, concurrence de pays aux règles moins strictes. Certaines mesures ont été assouplies ces dernières années.' }],
        ['Comprendre la présence de la France dans le monde grâce à ses territoires ultramarins.',
          { q: 'Pourquoi peut-on dire que la France est présente sur tous les océans ?',
            r: 'Grâce à ses territoires ultramarins, situés dans l’Atlantique, l’océan Indien, le Pacifique et les mers australes, qui lui donnent l’une des deux plus vastes zones économiques exclusives du monde.' },
          { q: 'Montrez que les territoires ultramarins permettent à la France et à l’Union européenne d’être présentes dans le monde.',
            r: 'Grâce à ses territoires ultramarins (Antilles, Guyane, La Réunion, Mayotte, Polynésie française, Nouvelle-Calédonie, Terres australes…), la France est présente dans tous les océans et sur plusieurs continents : elle possède l’une des deux plus vastes ZEE du monde, des forces militaires prépositionnées, des stations scientifiques (Antarctique) et le Centre spatial guyanais de Kourou, d’où partent les fusées européennes. Elle participe ainsi à la vie des régions voisines (Caraïbes, océan Indien, Pacifique) et se présente comme une puissance de l’Indopacifique. Les régions ultrapériphériques (Guadeloupe, Martinique, Guyane, La Réunion, Mayotte, Saint-Martin) font aussi de l’Union européenne une entité présente en Amérique, dans l’océan Indien et aux portes de l’Afrique : la Guyane possède une frontière terrestre avec le Brésil et le Suriname, qui est une frontière extérieure de l’UE.' }],
        ['Mettre en relation la puissance française et la construction européenne.',
          { q: 'Pourquoi la France a-t-elle intérêt à agir dans le cadre de l’Union européenne ?',
            r: 'Parce qu’ensemble, les 27 pèsent beaucoup plus que chaque pays seul face aux grandes puissances (États-Unis, Chine) : grand marché, monnaie commune, négociations commerciales, normes, aide au développement.' },
          { q: 'Montrez que l’Union européenne est un levier de puissance pour la France, mais aussi une contrainte.',
            r: 'Seule, la France, avec environ 68 millions d’habitants, pèse peu face aux États-Unis ou à la Chine. Au sein de l’Union européenne, elle participe à un ensemble de 450 millions d’habitants, qui négocie d’égal à égal les accords commerciaux, impose ses normes, possède la deuxième monnaie mondiale et lance de grands projets communs (Airbus, à l’origine franco-allemand, programmes spatiaux Ariane et Galileo, plan de relance après la pandémie). La France y défend ses idées, comme l’« autonomie stratégique » européenne, et a obtenu des avantages (PAC). Mais l’appartenance à l’UE est aussi une contrainte : la France doit partager sa souveraineté, respecter les règles budgétaires de la zone euro et le droit européen, et accepter des compromis avec ses partenaires. Ces contraintes nourrissent des débats sur l’Europe dans la vie politique française.' }],
        ['Analyser les relations entre l’Union européenne et ses voisins.',
          { q: 'Citez deux pays candidats à l’adhésion à l’Union européenne.',
            r: 'L’Ukraine, la Moldavie, la Serbie, le Monténégro, l’Albanie, la Macédoine du Nord, la Bosnie-Herzégovine, la Géorgie, la Turquie (négociations gelées).' },
          { q: 'Montrez que l’Union européenne exerce une forte attraction sur ses voisins, mais que ses relations avec eux sont parfois difficiles.',
            r: 'L’Union européenne attire de nombreux pays voisins : plusieurs pays des Balkans occidentaux sont candidats, et l’Ukraine et la Moldavie ont obtenu le statut de candidat en 2022, après l’invasion russe. Pour adhérer, ils doivent respecter des critères de démocratie, d’État de droit et d’économie de marché, ce qui prend souvent des années. L’UE entretient aussi des relations étroites avec des pays qui ont choisi de ne pas y adhérer (Norvège, Suisse) ou qui l’ont quittée (Royaume-Uni). Mais ses relations avec certains voisins sont tendues : avec la Russie, depuis l’annexion de la Crimée (2014) et la guerre en Ukraine (2022) ; avec la Turquie, dont les négociations d’adhésion sont gelées ; avec des pays de la rive sud de la Méditerranée sur la question des migrations. L’élargissement pose aussi la question du fonctionnement d’une Union à plus de 30 membres.' }],
      ],
    },
  ],
};

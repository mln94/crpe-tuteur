// Géographie 5e · Thème 1 · La question démographique et l'inégal développement
function schemaTransition(L) {
  const x0 = 70, x1 = 610, y0 = 50, y1 = 290; // zone du graphique
  const X = (t) => x0 + t * (x1 - x0), Y = (v) => y1 - v * (y1 - y0);
  // Courbes stylisées (0 à 1) : la mortalité baisse avant la natalité
  const nat = [[0, .82], [.2, .84], [.35, .82], [.5, .7], [.62, .45], [.75, .3], [1, .28]];
  const mor = [[0, .78], [.2, .76], [.3, .6], [.4, .38], [.55, .26], [.75, .24], [1, .25]];
  const chemin = (pts) => 'M' + pts.map(([t, v]) => `${X(t).toFixed(1)},${Y(v).toFixed(1)}`).join(' L');
  // Zone d'accroissement naturel entre les deux courbes
  const zone = chemin(nat) + ' L' + [...mor].reverse().map(([t, v]) => `${X(t).toFixed(1)},${Y(v).toFixed(1)}`).join(' L') + ' Z';
  let c = `<path d='${zone}' fill='#fde68a' opacity='0.7'/>`;
  [.2, .5, .75].forEach(t => { c += `<line x1='${X(t)}' y1='${y0 - 10}' x2='${X(t)}' y2='${y1}' stroke='#9ca3af' stroke-dasharray='4 4'/>`; });
  [['Phase 1', .1], ['Phase 2', .35], ['Phase 3', .625], ['Phase 4', .875]].forEach(([t, m]) => { c += `<text x='${X(m)}' y='${y0 - 18}' text-anchor='middle' font-size='13' font-weight='700' fill='#111827'>${t}</text>`; });
  c += `<path d='${chemin(nat)}' fill='none' stroke='#2563eb' stroke-width='3.5'/><path d='${chemin(mor)}' fill='none' stroke='#dc2626' stroke-width='3.5'/>`;
  c += `<line x1='${x0}' y1='${y1}' x2='${x1 + 10}' y2='${y1}' stroke='#111827' stroke-width='1.5'/><line x1='${x0}' y1='${y1}' x2='${x0}' y2='${y0 - 30}' stroke='#111827' stroke-width='1.5'/>`;
  c += `<text x='${x1}' y='${y1 + 22}' text-anchor='end' font-size='12' fill='#6b7280'>Temps</text><text x='22' y='${(y0 + y1) / 2}' transform='rotate(-90 22 ${(y0 + y1) / 2})' text-anchor='middle' font-size='12' fill='#6b7280'>Taux (pour 1 000 habitants)</text>`;
  c += `<text x='${X(.42)}' y='${Y(.56)}' text-anchor='middle' font-size='12' font-weight='700' fill='#92400e'>Accroissement</text><text x='${X(.42)}' y='${Y(.56) + 15}' text-anchor='middle' font-size='12' font-weight='700' fill='#92400e'>naturel</text>`;
  c += `<rect x='${x0 + 10}' y='${y1 + 34}' width='22' height='4' fill='#2563eb'/><text x='${x0 + 38}' y='${y1 + 40}' font-size='12.5'>Taux de natalité</text>`
    + `<rect x='${x0 + 170}' y='${y1 + 34}' width='22' height='4' fill='#dc2626'/><text x='${x0 + 198}' y='${y1 + 40}' font-size='12.5'>Taux de mortalité</text>`;
  return L.schema({ nom: 'g51-schema-transition.svg', titre: 'La transition démographique (schéma)', largeur: 640, hauteur: 345, corps: c });
}

function schemaPyramides(L) {
  let c = '';
  const pyramide = (cx, base, largeurs, titre, sous) => {
    const h = 15;
    largeurs.forEach((w, i) => {
      const y = base - (i + 1) * h;
      c += `<rect x='${cx - w}' y='${y}' width='${w}' height='${h - 2}' fill='#60a5fa'/><rect x='${cx + 2}' y='${y}' width='${w}' height='${h - 2}' fill='#f472b6'/>`;
    });
    c += `<line x1='${cx + 1}' y1='${base}' x2='${cx + 1}' y2='${base - largeurs.length * h - 6}' stroke='#111827'/>`;
    c += `<text x='${cx - 60}' y='${base + 18}' text-anchor='middle' font-size='12' fill='#1d4ed8'>Hommes</text><text x='${cx + 60}' y='${base + 18}' text-anchor='middle' font-size='12' fill='#be185d'>Femmes</text>`;
    c += `<text x='${cx}' y='${base + 42}' text-anchor='middle' font-size='13.5' font-weight='700'>${titre}</text><text x='${cx}' y='${base + 60}' text-anchor='middle' font-size='12' fill='#6b7280'>${sous}</text>`;
  };
  pyramide(165, 290, [120, 104, 90, 77, 65, 54, 44, 35, 27, 20, 14, 9, 5, 3, 1], 'Pyramide A', 'base large, sommet étroit');
  pyramide(480, 290, [44, 47, 50, 54, 58, 62, 64, 66, 68, 70, 68, 64, 56, 42, 24], 'Pyramide B', 'base rétrécie, sommet élargi');
  c += `<text x='20' y='40' font-size='12' fill='#6b7280'>Âge ↑</text>`;
  return L.schema({ nom: 'g51-schema-pyramides.svg', titre: 'Deux formes de pyramides des âges (schémas)', largeur: 640, hauteur: 370, corps: c });
}

module.exports = {
  discipline: 'geographie', classe: '5e',
  thematique: 'La question démographique et l’inégal développement',
  figures(L) {
    L.graphique({ nom: 'g51-graph-population-mondiale.svg', titre: 'L’évolution de la population mondiale (1800-2050)', type: 'courbe',
      xs: ['1800', '1900', '1950', '2000', '2022', '2050*'], series: [{ valeurs: [1, 1.6, 2.5, 6.1, 8, 9.7], couleur: '#2563eb' }], ymax: 10, ypas: 2,
      yLabel: 'Milliards d’habitants', source: '* projection (ONU, World Population Prospects). Les intervalles entre les dates ne sont pas égaux.' });
    L.carte({ nom: 'g51-carte-foyers.svg', titre: 'Les grands foyers de peuplement du monde', etendue: [[-170, -50], [180, 72]], projection: 'naturalEarth', largeur: 700, contourPays: false,
      points: [{ lon: 113, lat: 30, num: 1 }, { lon: 80, lat: 22, num: 2 }, { lon: 12, lat: 49, num: 3 }, { lon: -78, lat: 40, num: 4, couleur: '#f59e0b' }, { lon: 7, lat: 8, num: 5, couleur: '#f59e0b' }],
      legende: [{ couleur: '#dc2626', point: true, label: 'Grands foyers (1 à 3)' }, { couleur: '#f59e0b', point: true, label: 'Foyers secondaires (4 et 5)' }],
      source: 'Fond de carte : Natural Earth' });
    schemaTransition(L);
    schemaPyramides(L);
    L.graphique({ nom: 'g51-graph-fecondite.svg', titre: 'Le nombre moyen d’enfants par femme dans quelques pays (2022)', type: 'barres',
      xs: ['Niger', 'Nigeria', 'Inde', 'France', 'Japon', 'Chine'], series: [{ valeurs: [6.7, 5.1, 2.0, 1.8, 1.3, 1.2], couleur: '#0d9488' }], ymax: 8, ypas: 2,
      yLabel: 'Enfants par femme', fmt: (v) => v.toFixed(1).replace('.', ','), source: 'Source : Banque mondiale (indicateur conjoncturel de fécondité, 2022), valeurs arrondies' });
    L.graphique({ nom: 'g51-graph-pib-habitant.svg', titre: 'Le PIB par habitant dans quelques pays (2023)', type: 'barres',
      xs: ['États-Unis', 'France', 'Chine', 'Inde', 'Niger'], series: [{ valeurs: [83, 44, 12.6, 2.5, 0.6], couleur: '#7c3aed' }], ymax: 90, ypas: 15,
      yLabel: 'Milliers de dollars par habitant', fmt: (v) => String(v).replace('.', ','), source: 'Source : Banque mondiale (2023), valeurs arrondies' });
  },
  sousThemes: [
    {
      nom: 'La croissance démographique et ses effets',
      synthese: `**La croissance démographique et ses effets**

**Une croissance rapide mais qui ralentit** : la population mondiale est passée d'environ **1 milliard** d'habitants en 1800 à **2,5 milliards** en 1950 et **8 milliards** en novembre **2022**. Selon l'ONU, elle devrait atteindre environ **9,7 milliards en 2050**, puis se stabiliser vers la fin du siècle. La croissance ralentit car la **fécondité** baisse presque partout.

**Une répartition inégale** : trois grands foyers rassemblent l'essentiel de l'humanité : l'**Asie de l'Est** (Chine, Japon, Corées), l'**Asie du Sud** (Inde, Pakistan, Bangladesh) et l'**Europe**. Les déserts chauds et froids, les grandes forêts et les hautes montagnes sont peu peuplés.

**La transition démographique** : passage d'un régime où natalité et mortalité sont fortes à un régime où elles sont faibles. La mortalité baisse en premier (progrès de la médecine, de l'hygiène, de l'alimentation) : la population augmente fortement. Puis la natalité baisse à son tour.

**Des situations contrastées** :
- en **Afrique subsaharienne**, la fécondité reste élevée (environ **6,7 enfants par femme au Niger**) : population très jeune, forte croissance ;
- l'**Inde**, pays le plus peuplé du monde depuis **2023** (plus de 1,4 milliard), achève sa transition ;
- la **Chine** a mené la politique de l'**enfant unique** (1979-2015) : sa population diminue et **vieillit** ;
- en **Europe**, aux **États-Unis** et au **Japon**, la fécondité est faible et la population vieillit.

**Les effets** : la croissance rend difficile l'accès de tous aux services de base (eau potable, école, santé, alimentation, logement) ; le vieillissement pose la question des retraites et de la dépendance. Objectifs de développement durable de l'ONU : **ODD 2** (faim « zéro »), **ODD 3** (bonne santé).`,
      definitions: `Démographie : étude des populations (nombre, répartition, évolution).
Taux de natalité : nombre de naissances dans l'année pour 1 000 habitants.
Taux de mortalité : nombre de décès dans l'année pour 1 000 habitants.
Accroissement naturel : différence entre le nombre de naissances et le nombre de décès.
Indice de fécondité : nombre moyen d'enfants par femme.
Transition démographique : passage d'un régime de forte natalité et forte mortalité à un régime de faible natalité et faible mortalité.
Foyer de peuplement : région où la population est très nombreuse et concentrée.
Vieillissement : augmentation de la part des personnes âgées dans la population.
Pyramide des âges : graphique qui représente la population d'un pays par âge et par sexe.`,
      notions: [
        ['Décrire l’évolution de la population mondiale.',
          { e: 'Document : graphique de l’évolution de la population mondiale de 1800 à 2050.', fig: 'g51-graph-population-mondiale.svg',
            q: 'D’après le graphique, combien d’habitants compte la Terre en 1950 et en 2022 ? Combien en prévoit-on en 2050 ?',
            r: 'Environ 2,5 milliards d’habitants en 1950 et 8 milliards en 2022. L’ONU prévoit environ 9,7 milliards d’habitants en 2050.' },
          { e: 'Document : graphique de l’évolution de la population mondiale de 1800 à 2050.', fig: 'g51-graph-population-mondiale.svg',
            q: 'Décrivez l’évolution de la population mondiale depuis 1800, puis expliquez pourquoi la croissance devrait ralentir. Quelle précaution faut-il prendre pour lire ce graphique ?',
            r: 'La population mondiale augmente lentement jusqu’en 1900 (de 1 à 1,6 milliard), puis très rapidement au XXe siècle : elle passe de 2,5 milliards en 1950 à 6,1 milliards en 2000 et 8 milliards en 2022. Cette « explosion démographique » s’explique par la forte baisse de la mortalité (médecine, vaccins, hygiène, alimentation) alors que la natalité restait élevée. La croissance ralentit désormais (9,7 milliards prévus en 2050) car la fécondité baisse dans la plupart des pays : la population mondiale devrait se stabiliser vers la fin du siècle. Attention : les intervalles entre les dates ne sont pas réguliers (100 ans, 50 ans, 22 ans, 28 ans), ce qui déforme la pente de la courbe ; et la valeur de 2050 est une projection, pas une donnée observée.' }],
        ['Localiser les grands foyers de peuplement.',
          { e: 'Document : carte des grands foyers de peuplement du monde.', fig: 'g51-carte-foyers.svg',
            q: 'Nommez les trois grands foyers de peuplement numérotés 1, 2 et 3 sur la carte.',
            r: '1 : l’Asie de l’Est (Chine orientale, Japon, Corées) ; 2 : l’Asie du Sud (Inde, Pakistan, Bangladesh) ; 3 : l’Europe.' },
          { e: 'Document : carte des grands foyers de peuplement du monde.', fig: 'g51-carte-foyers.svg',
            q: 'Décrivez la répartition de la population mondiale et proposez des explications. Nommez aussi les foyers secondaires 4 et 5.',
            r: 'La population mondiale est très inégalement répartie : trois grands foyers rassemblent plus de la moitié de l’humanité, l’Asie de l’Est (1), l’Asie du Sud (2) et l’Europe (3). Les foyers 4 (le Nord-Est des États-Unis) et 5 (le golfe de Guinée, autour du Nigeria) sont des foyers secondaires. Les foyers asiatiques s’expliquent par un peuplement ancien, des plaines et des deltas fertiles où l’on cultive le riz grâce à la mousson. L’Europe et le Nord-Est des États-Unis sont des foyers anciens, liés à l’industrialisation et à l’urbanisation. À l’inverse, les milieux contraignants (déserts chauds et froids, forêt dense, hautes montagnes) sont presque vides, même si les techniques permettent de les peupler en partie.' }],
        ['Comprendre le modèle de la transition démographique.',
          { e: 'Document : schéma de la transition démographique.', fig: 'g51-schema-transition.svg',
            q: 'D’après le schéma, quel taux baisse en premier : la natalité ou la mortalité ? Que se passe-t-il alors pour la population ?',
            r: 'La mortalité baisse en premier (phase 2) alors que la natalité reste élevée : l’écart entre les deux, l’accroissement naturel, est très important et la population augmente fortement.' },
          { e: 'Document : schéma de la transition démographique.', fig: 'g51-schema-transition.svg',
            q: 'Décrivez les quatre phases de la transition démographique et expliquez ce qui provoque la baisse de la mortalité puis celle de la natalité.',
            r: 'Phase 1 : natalité et mortalité sont toutes deux élevées, la population augmente peu (régime démographique ancien). Phase 2 : la mortalité baisse grâce aux progrès de la médecine, de l’hygiène, de l’alimentation et à l’accès à l’eau potable ; la natalité reste forte, la croissance est très rapide. Phase 3 : la natalité baisse à son tour, grâce à la scolarisation des filles, au travail des femmes, à l’urbanisation, à la contraception et au recul de la mortalité infantile (il n’est plus nécessaire d’avoir beaucoup d’enfants) ; la croissance ralentit. Phase 4 : natalité et mortalité sont faibles, la population augmente peu et vieillit (régime démographique moderne). Les pays européens ont achevé leur transition ; beaucoup de pays d’Afrique subsaharienne sont encore en phase 2 ou au début de la phase 3.' }],
        ['Comparer les indices de fécondité dans le monde.',
          { e: 'Document : graphique du nombre moyen d’enfants par femme dans quelques pays (2022).', fig: 'g51-graph-fecondite.svg',
            q: 'D’après le graphique, quel pays a l’indice de fécondité le plus élevé ? Le plus faible ?',
            r: 'Le Niger a l’indice de fécondité le plus élevé (environ 6,7 enfants par femme). La Chine a le plus faible (environ 1,2 enfant par femme).' },
          { e: 'Document : graphique du nombre moyen d’enfants par femme dans quelques pays (2022).', fig: 'g51-graph-fecondite.svg',
            q: 'Sachant qu’il faut environ 2,1 enfants par femme pour assurer le renouvellement des générations, classez les pays du graphique en deux groupes et expliquez les différences.',
            r: 'Le Niger (6,7) et le Nigeria (5,1) dépassent largement le seuil de 2,1 : leur population est jeune et augmente très vite. L’Inde (2,0), la France (1,8), le Japon (1,3) et la Chine (1,2) sont sous le seuil de renouvellement : leur population augmente peu, stagne ou commence à diminuer (Japon, Chine) et vieillit. La forte fécondité des pays d’Afrique subsaharienne s’explique par une population surtout rurale, une scolarisation des filles plus faible, un mariage précoce, un accès limité à la contraception et le rôle des enfants comme aide et soutien des parents. Les pays à faible fécondité sont urbanisés, les femmes y sont plus instruites et travaillent ; en Chine, la politique de l’enfant unique a accéléré la baisse.' }],
        ['Connaître l’exemple démographique de la Chine.',
          { q: 'Qu’est-ce que la politique de l’enfant unique en Chine ? Quand a-t-elle été appliquée ?',
            r: 'C’est une politique de limitation des naissances qui imposait, sauf exceptions, un seul enfant par couple. Elle a été appliquée de 1979-1980 à 2015.' },
          { q: 'Montrez que la Chine est aujourd’hui confrontée à un défi démographique très différent de celui des années 1970.',
            r: 'Dans les années 1970, la Chine, très peuplée, craignait de ne pas pouvoir nourrir sa population : elle a imposé la politique de l’enfant unique (1979-2015). La fécondité a fortement baissé. Aujourd’hui, avec environ 1,2 enfant par femme, la population chinoise diminue depuis 2022 et vieillit rapidement : la part des plus de 60 ans augmente, ce qui pose la question du financement des retraites, de la prise en charge des personnes âgées et du manque de jeunes actifs. La politique a aussi entraîné un déséquilibre entre les sexes (davantage de garçons). Le gouvernement autorise désormais trois enfants (2021) et encourage les naissances, sans grand succès.' }],
        ['Connaître l’exemple démographique de l’Inde.',
          { q: 'Quel pays est devenu le plus peuplé du monde en 2023 ?',
            r: 'L’Inde, avec plus de 1,4 milliard d’habitants, devant la Chine.' },
          { q: 'Montrez que la croissance démographique de l’Inde est à la fois un atout et un défi.',
            r: 'L’Inde est devenue en 2023 le pays le plus peuplé du monde (plus de 1,4 milliard d’habitants). Sa fécondité a fortement baissé (environ 2 enfants par femme) mais sa population, encore jeune, continue d’augmenter. C’est un atout : une main-d’œuvre nombreuse et un vaste marché intérieur, qui soutiennent la croissance économique de ce pays émergent (services informatiques, industrie). C’est aussi un défi : il faut créer chaque année des millions d’emplois, scolariser les enfants, nourrir la population, loger les habitants des villes en forte croissance (bidonvilles) et améliorer l’accès à l’eau et à la santé. Les inégalités entre régions, entre villes et campagnes et entre hommes et femmes restent fortes.' }],
        ['Connaître l’exemple d’un pays africain à forte croissance démographique.',
          { q: 'Pourquoi dit-on que la population du Niger est très jeune ?',
            r: 'Parce que la fécondité y est très élevée (environ 6,7 enfants par femme en 2022) : la moitié de la population a moins de 15 ans environ.' },
          { q: 'Expliquez les effets d’une très forte croissance démographique pour un pays comme le Niger.',
            r: 'Le Niger, pays pauvre et sahélien, a l’une des fécondités les plus élevées du monde (environ 6,7 enfants par femme) et sa population double en une vingtaine d’années. Ses habitants sont très jeunes. Il est très difficile de construire assez d’écoles et de former assez d’enseignants, d’assurer l’accès aux soins et à l’eau potable, de produire assez de nourriture dans un milieu aride menacé par les sécheresses, et de créer des emplois pour les jeunes, dont beaucoup migrent vers les villes ou vers les pays voisins. La croissance démographique rend donc plus difficile un développement durable et équitable, ce que visent les ODD 2 (faim « zéro ») et 3 (bonne santé). L’éducation des filles est un levier essentiel pour faire baisser la fécondité.' }],
        ['Lire et interpréter une pyramide des âges.',
          { e: 'Document : deux schémas de pyramides des âges, A et B.', fig: 'g51-schema-pyramides.svg',
            q: 'Laquelle des deux pyramides correspond à un pays à population jeune ? Justifiez.',
            r: 'La pyramide A : sa base est très large, ce qui signifie que les enfants et les jeunes sont très nombreux, et son sommet est étroit, avec peu de personnes âgées.' },
          { e: 'Document : deux schémas de pyramides des âges, A et B.', fig: 'g51-schema-pyramides.svg',
            q: 'Associez chaque pyramide à un type de pays (par exemple le Niger et le Japon) et expliquez ce que leur forme révèle.',
            r: 'La pyramide A, à base large et sommet étroit, correspond à un pays comme le Niger : forte natalité, nombreux jeunes, espérance de vie plus faible, donc forte croissance de la population. La pyramide B, à base rétrécie et sommet élargi, correspond à un pays comme le Japon : faible natalité depuis plusieurs décennies, espérance de vie très élevée, donc une population vieillissante qui peut diminuer. Les défis sont opposés : le premier pays doit scolariser et employer une jeunesse nombreuse, le second doit financer les retraites et la prise en charge des personnes âgées avec moins d’actifs.' }],
        ['Comprendre le vieillissement démographique des pays développés.',
          { q: 'Pourquoi la population de l’Europe et du Japon vieillit-elle ?',
            r: 'Parce que la fécondité y est faible depuis longtemps (moins de 2,1 enfants par femme) et que l’espérance de vie y est très élevée (plus de 80 ans) : la part des personnes âgées augmente.' },
          { q: 'Montrez que le vieillissement est un point commun entre les pays développés et certains pays émergents, et présentez ses conséquences.',
            r: 'Le vieillissement touche l’Europe, le Japon, les États-Unis dans une moindre mesure, mais aussi désormais la Chine : la fécondité y est inférieure au seuil de renouvellement et l’espérance de vie progresse. Les conséquences sont nombreuses : augmentation des dépenses de retraite et de santé, besoins de prise en charge de la dépendance (EHPAD, aides à domicile), manque de main-d’œuvre dans certains secteurs, voire baisse de la population (Japon, Italie, Chine). Les pays y répondent par des politiques familiales, le recul de l’âge de la retraite, l’immigration de travail ou l’automatisation. La question démographique se pose donc partout, mais différemment.' }],
        ['Mettre en relation croissance démographique et accès aux services de base.',
          { q: 'Citez deux services de base auxquels l’accès est difficile quand la population augmente très vite.',
            r: 'L’accès à l’eau potable, à l’école, aux soins de santé, à l’alimentation, au logement ou à l’électricité.' },
          { q: 'Expliquez pourquoi une croissance démographique rapide rend plus difficile un développement durable et équitable.',
            r: 'Quand la population augmente très vite, les besoins grandissent plus vite que les équipements : il faut construire toujours plus d’écoles, de centres de santé, de logements, de réseaux d’eau et d’assainissement, et produire davantage de nourriture et d’énergie. Dans les pays pauvres, les moyens financiers manquent : une partie de la population n’a pas accès à l’eau potable, aux soins ou à l’éducation, et les villes s’étendent avec des quartiers informels. La pression sur les ressources (sols, eau, bois) augmente. Le développement est durable s’il répond aux besoins de tous sans compromettre ceux des générations futures : la croissance démographique rend cet objectif plus difficile, sans le rendre impossible, comme le montrent les progrès de nombreux pays.' }],
        ['Connaître les Objectifs de développement durable (ODD).',
          { q: 'Que sont les Objectifs de développement durable (ODD) ?',
            r: 'Ce sont 17 objectifs adoptés par les pays membres de l’ONU en 2015, à atteindre d’ici 2030, pour éradiquer la pauvreté, protéger la planète et assurer la prospérité de tous (faim « zéro », bonne santé, éducation de qualité, égalité entre les sexes, etc.).' },
          { q: 'Montrez, à partir de deux exemples d’ODD, que le développement durable lie questions sociales, économiques et environnementales.',
            r: 'Adoptés par l’ONU en 2015 pour 2030, les 17 ODD montrent que le développement durable a trois dimensions. L’ODD 2 (« faim zéro ») vise à éliminer la faim tout en promouvant une agriculture durable : il associe une question sociale (nourrir tout le monde), économique (revenus des agriculteurs) et environnementale (préserver les sols et l’eau). L’ODD 3 (« bonne santé et bien-être ») vise à réduire la mortalité maternelle et infantile et à lutter contre les épidémies : il dépend de l’accès à l’eau potable, de la pauvreté et de la qualité de l’environnement. Ces objectifs sont liés : la scolarisation des filles (ODD 4 et 5), par exemple, améliore la santé et fait baisser la fécondité.' }],
        ['Comparer la question démographique en Afrique, en Europe et aux États-Unis.',
          { q: 'Citez une différence démographique entre l’Afrique subsaharienne et l’Europe.',
            r: 'L’Afrique subsaharienne a une fécondité élevée et une population très jeune en forte croissance, alors que l’Europe a une fécondité faible et une population âgée qui augmente peu ou diminue.' },
          { q: 'Comparez la situation démographique de l’Afrique subsaharienne, de l’Europe et des États-Unis.',
            r: 'L’Afrique subsaharienne connaît la plus forte croissance du monde : fécondité élevée (plus de 4 enfants par femme en moyenne), population très jeune ; elle pourrait rassembler plus d’un cinquième de l’humanité en 2050. L’Europe a une fécondité faible (environ 1,5 enfant par femme), une espérance de vie élevée et une population vieillissante, dont la croissance dépend surtout de l’immigration. Les États-Unis occupent une position intermédiaire : fécondité un peu plus élevée que la moyenne européenne mais inférieure au seuil de renouvellement, population qui continue de croître grâce à une forte immigration, et vieillissement plus modéré. Partout, le vieillissement est un point commun à long terme.' }],
      ],
    },
    {
      nom: 'Répartition de la richesse et de la pauvreté dans le monde',
      synthese: `**La richesse et la pauvreté dans le monde**

**Mesurer le développement** :
- le **PIB par habitant** mesure la richesse produite par habitant ;
- l'**IDH** (indice de développement humain, de 0 à 1, PNUD) combine trois critères : **santé** (espérance de vie), **éducation** (durée de scolarisation) et **niveau de vie** (revenu par habitant).

**De fortes inégalités entre pays** :
- les pays les plus riches et développés : Amérique du Nord, Europe, Japon, Australie ;
- les pays **émergents** (Chine, Inde, Brésil…) connaissent une forte croissance et un recul de la pauvreté, mais restent très inégalitaires ;
- les **pays les moins avancés** (PMA), surtout en **Afrique subsaharienne**, cumulent faibles revenus, santé et éducation insuffisantes.
- Environ **700 millions de personnes** vivent dans l'**extrême pauvreté** (moins d'environ 2 à 3 dollars par jour selon les seuils de la Banque mondiale), majoritairement en Afrique subsaharienne.

**Des inégalités dans tous les pays** : entre villes et campagnes, entre régions, entre quartiers (bidonvilles et quartiers aisés, comme à Rio de Janeiro ou Mumbai), entre hommes et femmes. Dans les pays riches aussi, une partie de la population est pauvre (environ **15 %** en France selon l'INSEE).

**Les ODD** : éradiquer la pauvreté (**ODD 1**), éducation de qualité (**ODD 4**), égalité entre les sexes (**ODD 5**), réduction des inégalités (**ODD 10**).`,
      definitions: `PIB (produit intérieur brut) : valeur de toutes les richesses produites dans un pays en un an.
PIB par habitant : PIB divisé par le nombre d'habitants.
IDH (indice de développement humain) : indicateur de l'ONU (de 0 à 1) qui combine espérance de vie, niveau d'éducation et revenu par habitant.
Développement : amélioration des conditions de vie d'une population (revenus, santé, éducation).
Pays émergent : pays à forte croissance économique qui s'intègre dans la mondialisation (Chine, Inde, Brésil…).
PMA (pays les moins avancés) : pays les plus pauvres selon l'ONU.
Extrême pauvreté : situation des personnes qui vivent avec moins d'un seuil fixé par la Banque mondiale (environ 2 à 3 dollars par jour).
Bidonville : quartier d'habitat précaire, construit sans autorisation et sans équipements suffisants.`,
      notions: [
        ['Comprendre les indicateurs de richesse et de développement.',
          { q: 'Qu’est-ce que l’IDH et quels sont les trois critères qu’il combine ?',
            r: 'L’IDH (indice de développement humain) est un indicateur de l’ONU compris entre 0 et 1. Il combine la santé (espérance de vie à la naissance), l’éducation (durée de scolarisation) et le niveau de vie (revenu par habitant).' },
          { q: 'Expliquez pourquoi l’IDH donne une image plus complète du développement que le seul PIB par habitant.',
            r: 'Le PIB par habitant mesure la richesse produite par habitant, mais c’est une moyenne : il ne dit rien de la répartition de cette richesse ni de la qualité de vie (un pays pétrolier peut avoir un PIB élevé et des services publics insuffisants). L’IDH, créé par le PNUD en 1990, ajoute au revenu des critères de santé et d’éducation : il mesure mieux les conditions de vie réelles et les capacités des personnes. Il a toutefois lui aussi des limites : c’est une moyenne nationale qui masque les inégalités internes, et il ne prend pas en compte l’environnement ni les libertés.' }],
        ['Comparer la richesse produite par habitant dans le monde.',
          { e: 'Document : graphique du PIB par habitant dans quelques pays (2023).', fig: 'g51-graph-pib-habitant.svg',
            q: 'D’après le graphique, combien de fois le PIB par habitant des États-Unis est-il plus élevé que celui de l’Inde, environ ?',
            r: 'Environ 33 fois (83 000 dollars contre 2 500 dollars par habitant).' },
          { e: 'Document : graphique du PIB par habitant dans quelques pays (2023).', fig: 'g51-graph-pib-habitant.svg',
            q: 'Décrivez les écarts de richesse présentés par le graphique et classez ces pays selon leur niveau de développement.',
            r: 'Les écarts de richesse sont considérables : le PIB par habitant atteint environ 83 000 dollars aux États-Unis et 44 000 en France (pays développés), 12 600 en Chine (pays émergent devenu à revenu intermédiaire), 2 500 en Inde (pays émergent encore pauvre par habitant) et environ 600 au Niger (pays parmi les moins avancés) : un Américain dispose en moyenne d’une richesse environ 140 fois supérieure à celle d’un Nigérien. Le graphique illustre le classement entre pays riches du « Nord », pays émergents en rattrapage et pays les moins avancés, surtout en Afrique subsaharienne. Mais ce sont des moyennes qui masquent les inégalités à l’intérieur de chaque pays.' }],
        ['Localiser les espaces de la grande pauvreté.',
          { q: 'Dans quelle région du monde vit aujourd’hui la majorité des personnes en situation d’extrême pauvreté ?',
            r: 'En Afrique subsaharienne.' },
          { q: 'Montrez que la pauvreté extrême a reculé dans le monde depuis les années 1990, mais qu’elle reste concentrée dans certaines régions.',
            r: 'Depuis 1990, la part de la population mondiale en situation d’extrême pauvreté a fortement baissé, surtout grâce à la croissance de l’Asie de l’Est (la Chine a sorti des centaines de millions de personnes de la pauvreté) et de l’Asie du Sud. Il reste pourtant environ 700 millions de personnes très pauvres, de plus en plus concentrées en Afrique subsaharienne et dans les pays en conflit ou très exposés aux crises climatiques (Sahel, Corne de l’Afrique). La pandémie de Covid-19 et la hausse des prix alimentaires ont ralenti les progrès. Éradiquer la pauvreté d’ici 2030 (ODD 1) semble aujourd’hui hors d’atteinte.' }],
        ['Identifier les inégalités à l’intérieur d’une ville.',
          { e: 'Document : la favela de Rocinha et des immeubles du quartier de São Conrado, à Rio de Janeiro (Brésil), photographie de 2006.', fig: 'g51-rocinha.jpg', src: 'Photo seier+seier, CC BY 2.0, Wikimedia Commons',
            q: 'Décrivez les deux types d’habitat visibles sur la photographie.',
            r: 'Au premier plan et à droite, des immeubles modernes de grande hauteur, le long d’une large avenue (quartier aisé). À l’arrière-plan, sur la colline, des milliers de petites maisons serrées, construites de manière précaire : c’est une favela, un bidonville.' },
          { e: 'Document : la favela de Rocinha et des immeubles du quartier de São Conrado, à Rio de Janeiro (Brésil), photographie de 2006.', fig: 'g51-rocinha.jpg', src: 'Photo seier+seier, CC BY 2.0, Wikimedia Commons',
            q: 'Montrez à partir de cette photographie que les inégalités de richesse s’observent aussi à l’échelle locale.',
            r: 'La photographie juxtapose, à quelques centaines de mètres de distance, deux mondes : les immeubles d’un quartier aisé, bien équipé et desservi par une grande avenue, et la Rocinha, l’une des plus grandes favelas du Brésil, où des dizaines de milliers d’habitants vivent dans un habitat auto-construit sur des pentes exposées aux glissements de terrain, avec des équipements insuffisants (eau, assainissement, ramassage des déchets) et souvent des emplois informels. Le Brésil, pays émergent, compte parmi les pays les plus inégalitaires du monde : les inégalités de richesse ne s’observent pas seulement entre pays, mais aussi à l’intérieur d’un même pays et d’une même ville. C’est l’objet de l’ODD 10 (réduire les inégalités).' }],
        ['Comprendre la situation des pays émergents.',
          { q: 'Citez trois pays émergents.',
            r: 'La Chine, l’Inde, le Brésil, ainsi que l’Afrique du Sud, l’Indonésie, le Mexique ou la Turquie.' },
          { q: 'Expliquez ce qu’est un pays émergent et montrez que son développement reste inégal, à partir d’un exemple.',
            r: 'Un pays émergent connaît une forte croissance économique, s’intègre dans la mondialisation (exportations, investissements étrangers, grandes entreprises) et voit son niveau de vie progresser. La Chine en est l’exemple le plus spectaculaire : devenue l’« atelier du monde » puis une grande puissance technologique, elle a vu sa richesse par habitant fortement augmenter et la pauvreté extrême quasiment disparaître. Mais son développement reste inégal : les régions littorales de l’Est sont bien plus riches que l’intérieur et l’Ouest, les écarts entre urbains et ruraux sont importants, et les travailleurs migrants venus des campagnes (mingong) ont longtemps eu moins de droits dans les villes.' }],
        ['Comprendre l’inégal accès à l’éducation et l’égalité filles-garçons.',
          { q: 'Pourquoi la scolarisation des filles est-elle un enjeu essentiel du développement ?',
            r: 'Parce qu’une fille instruite aura en moyenne plus de revenus, moins d’enfants et des enfants en meilleure santé ; l’éducation des filles améliore donc le niveau de vie, la santé et contribue à l’égalité entre les sexes.' },
          { q: 'Montrez que l’accès à l’éducation est inégal dans le monde et expliquez son lien avec le développement.',
            r: 'Dans les pays développés, presque tous les enfants sont scolarisés et beaucoup font des études supérieures. Dans les pays les plus pauvres, surtout en Afrique subsaharienne, de nombreux enfants ne vont pas à l’école ou la quittent tôt, en particulier les filles (mariages précoces, travail domestique, éloignement des écoles, conflits). Or l’éducation est un moteur du développement : elle améliore les revenus, la santé, la participation à la vie politique, et fait baisser la fécondité. C’est pourquoi les ODD 4 (éducation de qualité) et 5 (égalité entre les sexes) en font des priorités.' }],
        ['Identifier la pauvreté dans les pays riches.',
          { q: 'Selon l’INSEE, quelle part environ de la population française vit sous le seuil de pauvreté ?',
            r: 'Environ 15 % de la population (plus de 9 millions de personnes).' },
          { q: 'Montrez que des inégalités et de la pauvreté existent aussi dans les pays les plus riches.',
            r: 'Les pays riches ont des niveaux de vie moyens élevés, mais une partie de leur population vit dans la pauvreté : en France, environ 15 % des habitants vivent sous le seuil de pauvreté (60 % du niveau de vie médian), et certaines personnes sont sans domicile. Les inégalités se lisent dans l’espace : quartiers prioritaires de la politique de la ville, territoires ruraux en difficulté, écart entre l’Île-de-France et certains départements, ou entre la métropole et l’outre-mer (Mayotte). Aux États-Unis, les écarts de revenus sont encore plus importants. Les États les réduisent en partie par des politiques de redistribution (impôts, prestations sociales, services publics). La pauvreté est donc relative au niveau de vie de chaque société.' }],
        ['Mettre en relation pauvreté et santé.',
          { q: 'Citez deux facteurs qui expliquent une faible espérance de vie dans les pays les plus pauvres.',
            r: 'Le manque d’accès aux soins et aux médicaments, l’eau non potable, la malnutrition, les maladies infectieuses (paludisme, VIH), une forte mortalité infantile et maternelle.' },
          { q: 'Expliquez comment pauvreté et mauvaise santé s’entretiennent l’une l’autre.',
            r: 'La pauvreté entraîne une mauvaise santé : alimentation insuffisante, eau non potable, logement insalubre, manque d’argent pour se soigner, centres de santé éloignés et peu équipés ; les maladies infectieuses (paludisme, diarrhées) et la mortalité infantile y sont fréquentes, l’espérance de vie plus faible (souvent moins de 65 ans dans les pays les plus pauvres, contre plus de 80 ans dans les pays riches). Inversement, la maladie aggrave la pauvreté : une personne malade ne peut pas travailler, les dépenses de soins appauvrissent les familles, les enfants malades vont moins à l’école. C’est un cercle vicieux que les politiques de santé publique (vaccination, accès à l’eau, ODD 3 et 6) cherchent à briser.' }],
        ['Comprendre les limites de l’opposition Nord/Sud.',
          { q: 'Que désignaient traditionnellement les expressions « Nord » et « Sud » ?',
            r: 'Le « Nord » désignait les pays riches et développés (Amérique du Nord, Europe, Japon, Australie) et le « Sud » les pays pauvres ou en développement (Afrique, Amérique latine, une grande partie de l’Asie).' },
          { q: 'Expliquez pourquoi l’opposition entre « Nord » et « Sud » ne suffit plus à décrire la géographie de la richesse et de la pauvreté.',
            r: 'La limite Nord/Sud, tracée dans les années 1980, ne correspond pas à la géographie réelle : l’Australie est un pays riche de l’hémisphère Sud. Surtout, les « Suds » sont devenus très divers : les pays émergents (Chine, Inde, Brésil) et les pays pétroliers du Golfe se sont enrichis, la Corée du Sud ou Singapour ont rejoint les pays développés, tandis que les pays les moins avancés restent très pauvres. En outre, il existe des « Suds » dans les « Nords » (pauvreté dans les pays riches) et des « Nords » dans les « Suds » (quartiers riches, élites mondialisées). Les géographes parlent donc d’un monde polycentrique et de gradients de développement.' }],
        ['Mettre en relation développement et ODD.',
          { q: 'Quel est l’objet de l’ODD 1 ?',
            r: 'Éliminer l’extrême pauvreté partout dans le monde (« pas de pauvreté »).' },
          { q: 'Montrez que la lutte contre la pauvreté et les inégalités mobilise plusieurs ODD et plusieurs acteurs.',
            r: 'La lutte contre la pauvreté est l’ODD 1, mais elle dépend aussi de l’éducation (ODD 4), de l’égalité entre les femmes et les hommes (ODD 5), de l’accès à l’eau (ODD 6), à la santé (ODD 3) et de la réduction des inégalités (ODD 10). De nombreux acteurs y participent : les États par leurs politiques publiques (écoles, santé, protection sociale), les organisations internationales (Banque mondiale, PNUD, UNICEF), les ONG, les collectivités locales et les entreprises. L’aide au développement, les transferts d’argent des migrants et le microcrédit y contribuent aussi. Les progrès sont réels mais inégaux et fragilisés par les conflits et le changement climatique.' }],
      ],
    },
  ],
};

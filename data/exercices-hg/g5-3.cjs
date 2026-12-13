// Géographie 5e · Thème 3 · L'environnement, du local au planétaire
function schemaRisque(L) {
  const boite = (x, y, w, h, coul, titre, lignes) => {
    let s = `<rect x='${x}' y='${y}' width='${w}' height='${h}' rx='10' fill='${coul}' stroke='#374151'/>`
      + `<text x='${x + w / 2}' y='${y + 26}' text-anchor='middle' font-size='16' font-weight='700'>${titre}</text>`;
    lignes.forEach((l, i) => { s += `<text x='${x + w / 2}' y='${y + 50 + i * 18}' text-anchor='middle' font-size='12.5' fill='#374151'>${l}</text>`; });
    return s;
  };
  let c = boite(20, 30, 200, 130, '#fee2e2', 'ALÉA', ['phénomène naturel ou', 'technologique possible', '(séisme, crue, explosion', 'd’une usine…)']);
  c += `<text x='245' y='105' text-anchor='middle' font-size='30' font-weight='700'>+</text>`;
  c += boite(270, 30, 200, 130, '#dbeafe', 'ENJEUX', ['personnes, habitations,', 'activités, réseaux', 'exposés au phénomène', '']);
  c += `<text x='495' y='105' text-anchor='middle' font-size='30' font-weight='700'>=</text>`;
  c += boite(520, 30, 100, 130, '#fde68a', 'RISQUE', ['', '']);
  c += boite(170, 200, 300, 110, '#ede9fe', 'VULNÉRABILITÉ', ['fragilité des enjeux face à l’aléa :', 'elle dépend de la prévention,', 'de l’information, des moyens de secours…']);
  c += `<path d='M470,255 Q570,255 570,170' fill='none' stroke='#7c3aed' stroke-width='2.5' marker-end='url(#fl)'/><defs><marker id='fl' viewBox='0 0 10 10' refX='8' refY='5' markerWidth='7' markerHeight='7' orient='auto'><path d='M0,0 L10,5 L0,10 z' fill='#7c3aed'/></marker></defs>`;
  c += `<text x='585' y='225' font-size='12' fill='#7c3aed'>augmente</text><text x='585' y='240' font-size='12' fill='#7c3aed'>ou réduit</text><text x='585' y='255' font-size='12' fill='#7c3aed'>le risque</text>`;
  return L.schema({ nom: 'g53-schema-risque.svg', titre: 'Qu’est-ce qu’un risque ? (schéma)', largeur: 680, hauteur: 330, corps: c });
}

module.exports = {
  discipline: 'geographie', classe: '5e',
  thematique: 'L’environnement, du local au planétaire',
  figures(L) {
    L.graphique({ nom: 'g53-graph-co2.svg', titre: 'La concentration de CO₂ dans l’atmosphère (observatoire de Mauna Loa, Hawaï)', type: 'courbe',
      xs: ['1960', '1980', '2000', '2020', '2024'], series: [{ valeurs: [317, 339, 370, 414, 425], couleur: '#dc2626' }], ymax: 450, ypas: 50,
      yLabel: 'ppm (parties par million)', fmt: (v) => String(Math.round(v)),
      source: 'Source : NOAA (moyennes annuelles). Avant 1800 : environ 280 ppm. Intervalles de temps inégaux.' });
    L.carte({ nom: 'g53-carte-catastrophes.svg', titre: 'Quelques catastrophes industrielles et technologiques', etendue: [[-15, 5], [148, 60]], largeur: 700, projection: 'equirect', contourPays: false,
      points: [{ lon: 9.14, lat: 45.65, num: 1 }, { lon: 77.4, lat: 23.26, num: 2 }, { lon: 30.1, lat: 51.39, num: 3 }, { lon: 1.43, lat: 43.57, num: 4 }, { lon: 141.03, lat: 37.42, num: 5 }, { lon: 35.52, lat: 33.9, num: 6 }],
      source: 'Fond de carte : Natural Earth' });
    schemaRisque(L);
  },
  sousThemes: [
    {
      nom: 'Le changement global climatique et ses principaux effets géographiques régionaux',
      synthese: `**Le changement climatique**

**Un réchauffement rapide d'origine humaine** : la température moyenne de la Terre a augmenté d'environ **1,1 à 1,2 °C** depuis l'ère préindustrielle (GIEC) ; l'année **2024** a été la plus chaude jamais mesurée (environ +1,5 °C). Ce réchauffement est dû à l'augmentation des **gaz à effet de serre** (dioxyde de carbone, méthane) émis par les activités humaines : combustion des énergies fossiles, déforestation, agriculture. La concentration de CO₂ est passée d'environ **280 ppm** avant la révolution industrielle à plus de **420 ppm** aujourd'hui.

**Des effets géographiques régionaux différents** :
- fonte des glaciers de montagne et de la **banquise** arctique ; montée du niveau des mers (environ 20 cm depuis 1900) qui menace les littoraux bas, les deltas (Bangladesh) et les petites îles (Tuvalu, Maldives) ;
- vagues de chaleur, sécheresses (Sahel, Méditerranée), incendies, pluies intenses et inondations plus fréquentes ;
- effets sur l'agriculture, la santé, la biodiversité ; risque de déplacements de populations (« réfugiés climatiques »).

**Agir** : l'**atténuation** (réduire les émissions : énergies renouvelables, sobriété) et l'**adaptation** (se protéger des effets : digues, végétalisation des villes, cultures résistantes à la sécheresse).
- Accords internationaux : **GIEC** (1988), **accord de Paris** (COP21, **2015**) : limiter le réchauffement **nettement en dessous de 2 °C**, si possible à 1,5 °C.
- Les responsabilités sont inégales : les pays riches ont le plus émis dans le passé, les pays pauvres sont souvent les plus vulnérables.`,
      definitions: `Changement climatique : modification durable du climat de la Terre ; le réchauffement actuel est principalement dû aux activités humaines.
Effet de serre : phénomène naturel par lequel certains gaz de l'atmosphère retiennent la chaleur ; renforcé par les émissions humaines.
GIEC : Groupe d'experts intergouvernemental sur l'évolution du climat, créé en 1988, qui fait la synthèse des connaissances scientifiques.
Atténuation : actions qui visent à réduire les émissions de gaz à effet de serre.
Adaptation : actions qui visent à limiter les effets du changement climatique sur les sociétés.
Banquise : glace de mer qui se forme par congélation de l'eau de mer.
COP : conférence annuelle des États signataires de la convention de l'ONU sur le climat.
Neutralité carbone : équilibre entre les émissions de gaz à effet de serre et leur absorption.`,
      notions: [
        ['Comprendre l’origine humaine du changement climatique.',
          { e: 'Document : graphique de la concentration de CO₂ dans l’atmosphère mesurée à Mauna Loa (Hawaï) depuis 1960.', fig: 'g53-graph-co2.svg',
            q: 'D’après le graphique, quelle est la concentration de CO₂ dans l’atmosphère en 1960 et en 2024 ?',
            r: 'Environ 317 ppm (parties par million) en 1960 et environ 425 ppm en 2024.' },
          { e: 'Document : graphique de la concentration de CO₂ dans l’atmosphère mesurée à Mauna Loa (Hawaï) depuis 1960.', fig: 'g53-graph-co2.svg',
            q: 'Décrivez l’évolution montrée par le graphique et expliquez son lien avec le réchauffement climatique.',
            r: 'La concentration de CO₂ augmente sans cesse et de plus en plus vite : de 317 ppm en 1960 à 425 ppm en 2024, alors qu’elle était d’environ 280 ppm avant la révolution industrielle (soit une hausse de plus de 50 %). Cette hausse vient des activités humaines : combustion du charbon, du pétrole et du gaz, déforestation, certaines pratiques agricoles. Le CO₂ est un gaz à effet de serre : en s’accumulant dans l’atmosphère, il renforce l’effet de serre naturel et retient davantage de chaleur, ce qui provoque le réchauffement de la planète (environ +1,1 à 1,2 °C depuis l’ère préindustrielle selon le GIEC). Remarque : les intervalles de temps ne sont pas égaux sur l’axe horizontal (20 ans puis 4 ans).' }],
        ['Identifier un effet du changement climatique : la fonte des glaces.',
          { e: 'Document : étendue minimale de la banquise arctique le 14 septembre 1984 (en bas) et le 13 septembre 2012 (en haut), images NASA.', fig: 'g53-banquise.jpg', src: 'NASA Earth Observatory, domaine public, Wikimedia Commons',
            q: 'Comparez les deux images : comment l’étendue de la banquise arctique a-t-elle évolué entre 1984 et 2012 ?',
            r: 'En fin d’été, la banquise arctique (en blanc) occupe une surface bien plus réduite en 2012 qu’en 1984 : elle a perdu environ la moitié de son étendue.' },
          { e: 'Document : étendue minimale de la banquise arctique le 14 septembre 1984 (en bas) et le 13 septembre 2012 (en haut), images NASA.', fig: 'g53-banquise.jpg', src: 'NASA Earth Observatory, domaine public, Wikimedia Commons',
            q: 'Expliquez la fonte de la banquise arctique et ses conséquences géographiques.',
            r: 'L’Arctique se réchauffe environ trois à quatre fois plus vite que la moyenne mondiale : la banquise de fin d’été a fortement reculé (2012 est l’année du minimum record). Conséquences : menace pour les écosystèmes (ours polaire, phoque) et le mode de vie des Inuits ; la glace blanche, qui renvoyait le rayonnement solaire, est remplacée par l’océan sombre qui absorbe la chaleur, ce qui accélère le réchauffement. L’ouverture de nouvelles routes maritimes (passages du Nord-Est et du Nord-Ouest) et l’accès à des ressources (hydrocarbures, minerais) suscitent aussi des convoitises et des rivalités entre États. La fonte de la banquise, déjà dans l’eau, ne fait presque pas monter le niveau des mers, contrairement à celle des glaciers et des calottes du Groenland et de l’Antarctique.' }],
        ['Comprendre la montée du niveau des mers et ses effets.',
          { q: 'Citez deux causes de l’élévation du niveau des mers.',
            r: 'La dilatation de l’eau des océans qui se réchauffe et la fonte des glaciers de montagne et des calottes glaciaires (Groenland, Antarctique).' },
          { q: 'Montrez que la montée du niveau des mers menace inégalement les territoires.',
            r: 'Le niveau moyen des mers a monté d’environ 20 cm depuis 1900, et la hausse s’accélère. Les territoires les plus menacés sont les littoraux bas et densément peuplés : les grands deltas d’Asie (Bangladesh, delta du Mékong), les petits États insulaires du Pacifique et de l’océan Indien (Tuvalu, Kiribati, Maldives), dont certains pourraient devenir inhabitables, et de grandes villes littorales (Jakarta, Lagos, Miami). Les conséquences : submersions, érosion des côtes, salinisation des terres agricoles et des nappes, déplacements de populations. Les pays riches peuvent mieux se protéger (digues aux Pays-Bas) que les pays pauvres, plus vulnérables.' }],
        ['Identifier les effets régionaux du changement climatique.',
          { q: 'Citez deux effets du changement climatique en France.',
            r: 'Vagues de chaleur plus fréquentes et intenses (canicules), sécheresses, incendies de forêt (Gironde en 2022), recul des glaciers alpins, diminution de l’enneigement en moyenne montagne, recul du trait de côte, pluies intenses en Méditerranée.' },
          { q: 'Montrez que les effets du changement climatique varient selon les régions du monde.',
            r: 'Le changement climatique est global mais ses effets sont régionaux. Les régions polaires et de haute montagne voient fondre la banquise, les glaciers et le pergélisol. Les régions arides et semi-arides (Sahel, pourtour méditerranéen, Australie) subissent des sécheresses plus longues, des vagues de chaleur et des incendies. Les régions de mousson et les zones tropicales connaissent des pluies plus intenses et des cyclones plus violents, avec des inondations (Pakistan, 2022). Les littoraux bas sont menacés par la montée des mers. Certaines régions froides pourraient connaître des effets agricoles positifs à court terme. Les pays pauvres, plus dépendants de l’agriculture et moins équipés, sont souvent les plus vulnérables.' }],
        ['Connaître les accords internationaux sur le climat.',
          { q: 'Quel est l’objectif principal de l’accord de Paris signé en 2015 ?',
            r: 'Contenir le réchauffement climatique nettement en dessous de 2 °C par rapport à l’ère préindustrielle, et poursuivre les efforts pour le limiter à 1,5 °C.' },
          { q: 'Expliquez pourquoi il est difficile de trouver des accords internationaux efficaces contre le changement climatique.',
            r: 'Le climat est un bien commun mondial : les émissions d’un pays touchent toute la planète, ce qui impose une coopération internationale (GIEC depuis 1988, COP chaque année, accord de Paris en 2015). Mais les intérêts divergent : les pays riches ont le plus émis dans l’histoire, les pays émergents (la Chine est aujourd’hui le premier émetteur) veulent poursuivre leur développement, les pays pauvres, peu émetteurs, demandent de l’aide pour s’adapter, et les pays producteurs de pétrole ou de charbon freinent. L’accord de Paris repose sur des engagements nationaux volontaires, non contraignants, qui restent insuffisants. Certains États peuvent aussi s’en retirer, comme l’ont fait les États-Unis à deux reprises.' }],
        ['Distinguer atténuation et adaptation.',
          { q: 'Quelle est la différence entre atténuation et adaptation face au changement climatique ?',
            r: 'L’atténuation consiste à réduire les émissions de gaz à effet de serre pour limiter le réchauffement. L’adaptation consiste à transformer les territoires et les pratiques pour limiter les effets du changement climatique sur les sociétés.' },
          { q: 'Donnez deux exemples d’atténuation et deux exemples d’adaptation, à l’échelle locale ou nationale.',
            r: 'Atténuation : développer les énergies renouvelables et sortir du charbon, isoler les logements, développer les transports en commun et le vélo, réduire la consommation de viande et le gaspillage, protéger les forêts qui stockent le carbone. Adaptation : végétaliser les villes pour lutter contre les îlots de chaleur, construire ou renforcer des digues et relocaliser des habitations menacées par le recul du trait de côte, choisir des cultures plus résistantes à la sécheresse et économiser l’eau, adapter les stations de ski de moyenne montagne à la baisse de l’enneigement, mettre en place des plans canicule. Les deux sont nécessaires et complémentaires.' }],
        ['Comprendre l’inégale responsabilité et vulnérabilité des sociétés.',
          { q: 'Quel pays est aujourd’hui le premier émetteur de gaz à effet de serre ?',
            r: 'La Chine, devant les États-Unis et l’Inde (en émissions totales annuelles).' },
          { q: 'Montrez que les pays qui émettent le moins de gaz à effet de serre sont souvent les plus vulnérables au changement climatique.',
            r: 'Les pays industrialisés (Europe, États-Unis) ont émis la plus grande partie des gaz à effet de serre depuis le XIXe siècle et les émissions par habitant y restent élevées ; la Chine est aujourd’hui le premier émetteur total. À l’inverse, beaucoup de pays pauvres d’Afrique ou d’Asie du Sud et les petits États insulaires émettent très peu mais sont les plus exposés (sécheresses, inondations, montée des mers) et les plus vulnérables : économies dépendantes de l’agriculture, moyens limités pour se protéger, pauvreté. C’est une question de justice climatique : lors des COP, ces pays réclament des financements des pays riches, comme le fonds « pertes et dommages » créé à la COP27 (2022).' }],
        ['Comprendre le lien entre changement climatique et migrations.',
          { q: 'Qu’appelle-t-on, parfois, les « réfugiés climatiques » ?',
            r: 'Des personnes contraintes de quitter leur lieu de vie à cause des effets du changement climatique (sécheresses, inondations, montée des eaux), le plus souvent à l’intérieur de leur pays.' },
          { q: 'Expliquez pourquoi le changement climatique peut provoquer des déplacements de populations et pourquoi il faut nuancer l’expression de « réfugiés climatiques ».',
            r: 'Les catastrophes climatiques (inondations au Bangladesh ou au Pakistan, cyclones, sécheresses au Sahel) et les dégradations lentes (montée des mers, désertification, salinisation des terres) détruisent logements et récoltes et poussent des millions de personnes à partir. Mais il faut nuancer : la plupart de ces déplacements sont internes ou se font vers les pays voisins, rarement vers les pays riches ; le climat se combine souvent avec la pauvreté, les conflits ou la pression démographique, ce qui rend difficile de l’isoler comme cause unique ; enfin, le statut de « réfugié » défini par la convention de Genève (1951) ne s’applique pas aux personnes déplacées pour des raisons climatiques, qui n’ont donc pas de protection juridique particulière.' }],
        ['Connaître le rôle du GIEC.',
          { q: 'Qu’est-ce que le GIEC ?',
            r: 'Le Groupe d’experts intergouvernemental sur l’évolution du climat, créé en 1988 par l’ONU, qui rassemble les connaissances scientifiques sur le changement climatique, ses causes, ses effets et les solutions.' },
          { q: 'Expliquez le rôle du GIEC et l’importance de ses rapports dans les décisions politiques.',
            r: 'Le GIEC ne fait pas lui-même de recherches : il évalue et synthétise des milliers de travaux scientifiques publiés dans le monde. Ses rapports, approuvés par les gouvernements, établissent que le réchauffement est sans équivoque et principalement dû aux activités humaines, décrivent ses effets selon différents scénarios d’émissions et présentent les solutions d’atténuation et d’adaptation. Ils servent de base scientifique aux négociations des COP et ont inspiré l’objectif de l’accord de Paris (1,5 °C à 2 °C). Le GIEC a reçu le prix Nobel de la paix en 2007. Il montre le rôle de la science dans les décisions publiques, même si les gouvernements restent libres de leurs choix.' }],
        ['Étudier les effets du changement climatique sur un territoire de montagne.',
          { q: 'Pourquoi les stations de ski de moyenne montagne sont-elles menacées par le changement climatique ?',
            r: 'Parce que le réchauffement réduit l’enneigement, surtout à basse et moyenne altitude : les saisons de ski deviennent plus courtes et plus incertaines.' },
          { q: 'Montrez comment les territoires de montagne doivent s’adapter au changement climatique.',
            r: 'Les Alpes se réchauffent plus vite que la moyenne : les glaciers reculent fortement (la Mer de Glace a perdu des centaines de mètres de longueur), le pergélisol fond, provoquant éboulements et chutes de pierres, et l’enneigement diminue, surtout en moyenne montagne. Les stations de ski, qui font vivre de nombreuses vallées, sont menacées : certaines ont déjà fermé, d’autres recourent à la neige artificielle, qui consomme beaucoup d’eau et d’énergie. L’adaptation passe par la diversification vers un tourisme « quatre saisons » (randonnée, VTT, thermalisme), la sécurisation face aux risques naturels et une gestion plus économe de l’eau, partagée avec l’agriculture et l’hydroélectricité.' }],
        ['Mettre en relation le local et le planétaire.',
          { q: 'Que signifie l’expression « penser global, agir local » ?',
            r: 'Elle signifie que les problèmes environnementaux sont mondiaux (le changement climatique) mais que les solutions passent aussi par des actions concrètes à l’échelle locale (commune, quartier, école, individu).' },
          { q: 'Montrez que la lutte contre le changement climatique se joue à plusieurs échelles.',
            r: 'À l’échelle mondiale, les États négocient lors des COP et se fixent des objectifs communs (accord de Paris). À l’échelle européenne, l’Union européenne vise la neutralité carbone en 2050 (Pacte vert). À l’échelle nationale, l’État adopte des lois et des plans (stratégie nationale bas-carbone, rénovation des logements). À l’échelle locale, les régions, les intercommunalités et les communes agissent par les transports en commun, les pistes cyclables, la végétalisation, les plans climat-air-énergie territoriaux. Les entreprises, les associations et les citoyens contribuent aussi par leurs choix de consommation et de déplacement. Le changement climatique est donc un enjeu planétaire qui se règle aussi localement.' }],
      ],
    },
    {
      nom: 'Prévenir et s’adapter aux risques (industriels, technologiques, sanitaires ou liés au changement climatique)',
      synthese: `**Les risques et leur prévention**

**Définir le risque** : un **risque** résulte de la rencontre entre un **aléa** (phénomène possible : explosion, fuite toxique, crue, épidémie) et des **enjeux** (personnes, biens, activités exposés). Il est plus ou moins grave selon la **vulnérabilité** des sociétés.

**Les risques industriels et technologiques** : liés aux usines chimiques, aux sites pétroliers, aux centrales nucléaires, au transport de matières dangereuses.
- Catastrophes : **Seveso** (Italie, 1976), **Bhopal** (Inde, 1984, des milliers de morts), **Tchernobyl** (Ukraine, URSS, 1986), **AZF à Toulouse** (21 septembre 2001, 31 morts), **Fukushima** (Japon, 2011, après un séisme et un tsunami), **port de Beyrouth** (Liban, 2020), incendie de l'usine **Lubrizol à Rouen** (26 septembre 2019).
- En France : **directive Seveso** (sites classés), **PPRT** (plans de prévention des risques technologiques), information de la population, exercices, plans de secours (ORSEC).

**Les risques sanitaires** : épidémies et pandémies (**Covid-19**, 2020), favorisées par la mondialisation des échanges et l'urbanisation.

**Prévenir et s'adapter** : prévision et surveillance, réglementation (urbanisme), information et éducation de la population, protection (digues), préparation des secours, culture du risque. Les pays riches ont plus de moyens que les pays pauvres, plus vulnérables. **ODD 9** : bâtir une infrastructure résiliente ; **ODD 11** : villes durables et sûres.`,
      definitions: `Aléa : phénomène naturel ou technologique susceptible de se produire (crue, séisme, explosion…).
Enjeux : personnes, biens et activités exposés à un aléa.
Risque : possibilité qu'un aléa provoque des dommages aux enjeux.
Vulnérabilité : fragilité d'une société face à un aléa.
Catastrophe : réalisation d'un risque qui provoque des dommages importants.
Site Seveso : établissement industriel dangereux classé selon une directive européenne, soumis à une surveillance renforcée.
PPRT : plan de prévention des risques technologiques, qui limite l'urbanisation autour des sites dangereux.
Résilience : capacité d'une société à se remettre d'une catastrophe.
Pandémie : épidémie qui s'étend à plusieurs continents.`,
      notions: [
        ['Comprendre la notion de risque.',
          { e: 'Document : schéma « Qu’est-ce qu’un risque ? ».', fig: 'g53-schema-risque.svg',
            q: 'D’après le schéma, quels sont les deux éléments dont la rencontre crée un risque ?',
            r: 'Un aléa (un phénomène naturel ou technologique possible) et des enjeux (des personnes, des biens, des activités exposés à ce phénomène).' },
          { e: 'Document : schéma « Qu’est-ce qu’un risque ? ».', fig: 'g53-schema-risque.svg',
            q: 'À l’aide du schéma, expliquez pourquoi un même aléa ne provoque pas les mêmes dommages partout.',
            r: 'Le risque naît de la rencontre d’un aléa et d’enjeux : un aléa qui se produit dans un désert sans habitants ne crée pas de risque. Mais l’importance des dommages dépend surtout de la vulnérabilité des enjeux : un même séisme ou une même explosion fera beaucoup plus de victimes dans une ville densément peuplée, avec des bâtiments fragiles, sans information de la population ni secours organisés, que dans une ville qui applique des normes de construction, éloigne les habitations des sites dangereux, prépare des plans d’évacuation et dispose de moyens de secours. C’est pourquoi les pays pauvres, plus vulnérables, subissent souvent plus de victimes que les pays riches face à des aléas comparables.' }],
        ['Localiser de grandes catastrophes industrielles et technologiques.',
          { e: 'Document : carte de quelques catastrophes industrielles et technologiques (points numérotés de 1 à 6).', fig: 'g53-carte-catastrophes.svg',
            q: 'Associez chaque numéro de la carte à la bonne catastrophe : AZF à Toulouse (2001), Bhopal (1984), Fukushima (2011), Seveso (1976), Tchernobyl (1986), port de Beyrouth (2020).',
            r: '1 : Seveso, en Italie (1976) ; 2 : Bhopal, en Inde (1984) ; 3 : Tchernobyl, en Ukraine (1986) ; 4 : AZF à Toulouse, en France (2001) ; 5 : Fukushima, au Japon (2011) ; 6 : port de Beyrouth, au Liban (2020).' },
          { e: 'Document : carte de quelques catastrophes industrielles et technologiques (points numérotés de 1 à 6).', fig: 'g53-carte-catastrophes.svg',
            q: 'À partir de la carte et de vos connaissances, montrez que les risques industriels et technologiques concernent tous les types de pays, et présentez deux de ces catastrophes.',
            r: 'Les catastrophes figurées sur la carte touchent des pays riches (Italie, France, Japon), un pays émergent (Inde) et d’autres pays (URSS, aujourd’hui Ukraine ; Liban) : aucun pays n’est à l’abri. À Bhopal (2), en 1984, une fuite de gaz toxique dans une usine de pesticides fait des milliers de morts dans les quartiers pauvres voisins : la vulnérabilité était maximale. À Tchernobyl (3), en 1986, l’explosion d’un réacteur nucléaire contamine une vaste région et provoque l’évacuation définitive d’une zone de 30 km autour de la centrale. À Fukushima (5), en 2011, un séisme et un tsunami provoquent un accident nucléaire majeur : un aléa naturel déclenche une catastrophe technologique. Ces catastrophes ont conduit à renforcer les réglementations, comme la directive européenne Seveso après l’accident de Seveso (1).' }],
        ['Étudier un exemple de risque industriel en France : AZF à Toulouse.',
          { q: 'Que s’est-il passé à Toulouse le 21 septembre 2001 ?',
            r: 'L’usine chimique AZF, qui fabriquait des engrais, a explosé : l’explosion d’un stock de nitrate d’ammonium a fait 31 morts, des milliers de blessés et d’importants dégâts dans la ville.' },
          { q: 'Expliquez pourquoi la catastrophe d’AZF a été si grave et quelles leçons en ont été tirées.',
            r: 'L’usine AZF, construite au début du XXe siècle à l’écart de la ville, s’est retrouvée entourée par l’urbanisation : quartiers d’habitation, lycées, centres commerciaux. L’explosion du 21 septembre 2001 a donc touché de très nombreux enjeux : 31 morts, des milliers de blessés, des dizaines de milliers de logements endommagés. La catastrophe a montré les dangers de la proximité entre sites industriels et habitations. La loi Bachelot de 2003 a créé les plans de prévention des risques technologiques (PPRT), qui limitent l’urbanisation autour des sites Seveso et peuvent imposer des travaux ou des expropriations, et a renforcé l’information du public.' }],
        ['Analyser un document de prévention des risques industriels.',
          { e: 'Document : périmètre du plan de prévention des risques technologiques (PPRT) prescrit autour de l’usine Lubrizol, à Rouen (fond OpenStreetMap).', fig: 'g53-pprt-lubrizol.jpg', src: 'Carte Roland45 et contributeurs d’OpenStreetMap, CC BY-SA 4.0, Wikimedia Commons',
            q: 'Que représentent la zone rose et la zone jaune sur cette carte ?',
            r: 'La zone rose représente le périmètre de l’usine Lubrizol ; la zone jaune représente le périmètre du PPRT, la zone autour de l’usine où des règles de prévention des risques technologiques s’appliquent.' },
          { e: 'Document : périmètre du plan de prévention des risques technologiques (PPRT) prescrit autour de l’usine Lubrizol, à Rouen (fond OpenStreetMap).', fig: 'g53-pprt-lubrizol.jpg', src: 'Carte Roland45 et contributeurs d’OpenStreetMap, CC BY-SA 4.0, Wikimedia Commons',
            q: 'À partir de la carte, montrez que le site de Lubrizol présente un risque industriel et expliquez à quoi sert un PPRT.',
            r: 'L’usine Lubrizol, classée Seveso seuil haut, fabrique des additifs pour lubrifiants. La carte montre qu’elle se trouve dans une zone industrialo-portuaire au bord de la Seine, près d’autres sites industriels, mais à proximité immédiate de quartiers d’habitation, de grandes routes et de ponts : les enjeux sont nombreux. Le 26 septembre 2019, un incendie y a provoqué un immense panache de fumée noire au-dessus de l’agglomération rouennaise, sans victime directe mais avec de fortes inquiétudes sanitaires. Le PPRT délimite autour du site une zone où l’urbanisation est limitée, où des travaux de protection peuvent être imposés aux bâtiments et où la population doit être informée des consignes : il vise à réduire la vulnérabilité des enjeux.' }],
        ['Analyser une photographie d’une catastrophe industrielle.',
          { e: 'Document : le panache de fumée de l’incendie de l’usine Lubrizol au-dessus de Rouen, le 26 septembre 2019 au matin.', fig: 'g53-lubrizol.jpg', src: 'Photo Daniel Briot, CC0, Wikimedia Commons',
            q: 'Décrivez la photographie. Pourquoi cet événement inquiète-t-il les habitants ?',
            r: 'Un immense panache de fumée noire s’élève au-dessus de la ville, dont on voit les toits et les lumières au premier plan. Les habitants s’inquiètent car la fumée, issue de la combustion de produits chimiques, peut être toxique et retomber sur la ville et les cultures (suies).' },
          { e: 'Document : le panache de fumée de l’incendie de l’usine Lubrizol au-dessus de Rouen, le 26 septembre 2019 au matin.', fig: 'g53-lubrizol.jpg', src: 'Photo Daniel Briot, CC0, Wikimedia Commons',
            q: 'Montrez à partir de cet exemple que la gestion d’une catastrophe industrielle pose des questions de prévention, d’information et de confiance.',
            r: 'Lors de l’incendie de Lubrizol, des milliers de tonnes de produits chimiques ont brûlé et un panache de fumée de plus de 20 km a survolé l’agglomération, déposant des suies jusque dans les champs. Les autorités ont confiné des quartiers, fermé des écoles et suspendu certaines ventes de produits agricoles. Mais beaucoup d’habitants ont reproché un manque d’information claire sur la toxicité des fumées et sur les produits stockés, et ignoraient vivre près d’un site Seveso : la culture du risque était faible. L’événement a conduit à renforcer les contrôles des sites, l’information sur les produits stockés et le système d’alerte des populations (FR-Alert, par téléphone, depuis 2022).' }],
        ['Connaître les outils de prévention des risques en France.',
          { q: 'Qu’est-ce qu’un site Seveso ?',
            r: 'C’est un établissement industriel qui utilise ou stocke des substances dangereuses, classé selon une directive européenne (nommée d’après la catastrophe de Seveso en 1976) et soumis à une surveillance et à des obligations de sécurité renforcées.' },
          { q: 'Présentez les principaux moyens de prévention des risques technologiques en France.',
            r: 'La prévention repose sur plusieurs outils. La réglementation : les sites Seveso sont contrôlés par l’État, doivent réaliser des études de dangers et prendre des mesures de sécurité. L’urbanisme : les PPRT limitent les constructions autour des sites dangereux. L’information : les habitants doivent être informés des risques et des consignes (dossier départemental sur les risques majeurs, information lors d’un achat ou d’une location de logement). L’alerte et les secours : sirènes, FR-Alert sur les téléphones, plans d’urgence (plan ORSEC, plan particulier d’intervention). L’éducation : exercices dans les établissements scolaires (plan particulier de mise en sûreté). L’objectif est de développer une culture du risque.' }],
        ['Comprendre le risque nucléaire.',
          { q: 'Pourquoi l’accident de Tchernobyl (1986) a-t-il eu des conséquences à l’échelle européenne ?',
            r: 'Parce que l’explosion du réacteur a libéré des éléments radioactifs que les vents ont dispersés sur une grande partie de l’Europe ; une vaste zone autour de la centrale a dû être évacuée durablement.' },
          { q: 'Expliquez pourquoi le nucléaire présente un risque particulier, en vous appuyant sur l’exemple de Fukushima.',
            r: 'Les centrales nucléaires produisent une électricité peu émettrice de CO₂, mais un accident grave peut libérer des éléments radioactifs dangereux pendant très longtemps et sur de vastes espaces. En mars 2011, au Japon, un séisme majeur suivi d’un tsunami a privé la centrale de Fukushima Daiichi de refroidissement : des réacteurs ont fondu et des rejets radioactifs ont contaminé la région, obligeant à évacuer plus de 100 000 habitants, dont beaucoup ne sont pas revenus. Cet accident montre qu’un aléa naturel peut provoquer une catastrophe technologique dans un pays riche et bien préparé. Il a conduit plusieurs pays à revoir leurs normes de sûreté, et l’Allemagne à sortir du nucléaire.' }],
        ['Comprendre les risques sanitaires à l’heure de la mondialisation.',
          { q: 'Qu’est-ce qu’une pandémie ? Donnez un exemple récent.',
            r: 'Une pandémie est une épidémie qui s’étend à plusieurs continents, voire au monde entier. Exemple : la pandémie de Covid-19, à partir de 2020.' },
          { q: 'Montrez que la mondialisation et l’urbanisation favorisent la diffusion des risques sanitaires, à partir de l’exemple du Covid-19.',
            r: 'Apparu fin 2019 en Chine, à Wuhan, le virus du Covid-19 s’est diffusé en quelques semaines au monde entier : les flux de personnes (avions, tourisme, voyages d’affaires) relient très rapidement les grandes métropoles, qui sont aussi des espaces très denses favorables à la contagion. La pandémie a provoqué des millions de morts, conduit de nombreux États à confiner leur population en 2020 et désorganisé l’économie mondiale (fermeture des frontières, ruptures des chaînes d’approvisionnement de masques et de médicaments). Elle a montré les inégalités d’accès aux soins et aux vaccins entre pays riches et pays pauvres, et l’importance de la coopération internationale (OMS) et de la préparation des systèmes de santé.' }],
        ['Comprendre les risques liés au changement climatique.',
          { q: 'Citez deux risques aggravés par le changement climatique.',
            r: 'Les canicules, les sécheresses, les incendies de forêt, les inondations liées à des pluies intenses, la submersion marine sur les littoraux.' },
          { q: 'Montrez, à partir d’un exemple, comment une société peut s’adapter à un risque aggravé par le changement climatique.',
            r: 'Exemple des canicules en France : après celle de 2003, qui a causé environ 15 000 décès supplémentaires, surtout de personnes âgées isolées, l’État a créé un plan canicule : vigilance de Météo-France, registres des personnes fragiles tenus par les mairies, ouverture de lieux rafraîchis, messages de prévention. Les villes s’adaptent aussi en végétalisant les rues et les cours d’école (cours « oasis »), en créant des îlots de fraîcheur et en modifiant les matériaux de construction. Ces mesures réduisent la vulnérabilité de la population face à un aléa qui devient plus fréquent et plus intense avec le réchauffement climatique.' }],
        ['Comprendre l’inégale vulnérabilité des sociétés face aux risques.',
          { q: 'Pourquoi les pays pauvres sont-ils souvent plus vulnérables face aux catastrophes ?',
            r: 'Parce qu’ils ont moins de moyens pour prévoir, prévenir et secourir : bâtiments fragiles, habitat informel dans des zones dangereuses, peu de systèmes d’alerte, services de secours et de santé insuffisants.' },
          { q: 'Expliquez pourquoi la vulnérabilité face aux risques dépend du niveau de développement, mais aussi d’autres facteurs.',
            r: 'Les pays riches disposent de moyens de surveillance, de normes de construction, de plans d’urgence, de services de secours et d’assurances : à aléa comparable, ils comptent moins de victimes, même si les dégâts matériels coûtent cher. Les pays pauvres, où une partie de la population vit dans des quartiers informels construits dans des zones dangereuses (près des usines, sur des pentes instables, en zone inondable), sont beaucoup plus vulnérables, comme l’a montré Bhopal. Mais la vulnérabilité dépend aussi de la culture du risque, de l’information de la population, de la qualité de la gouvernance et des inégalités sociales internes : dans un pays riche, les plus pauvres et les plus isolés (personnes âgées lors de la canicule de 2003) sont souvent les plus touchés.' }],
        ['Connaître la notion de résilience.',
          { q: 'Que signifie la résilience d’un territoire ?',
            r: 'C’est la capacité d’un territoire et de sa population à résister à une catastrophe, puis à se rétablir et à se reconstruire, si possible en réduisant sa vulnérabilité.' },
          { q: 'Montrez que les sociétés peuvent devenir plus résilientes face aux risques, en vous appuyant sur un exemple.',
            r: 'Une société résiliente anticipe les catastrophes, en limite les dommages et se reconstruit en tirant des leçons. Au Japon, pays très exposé aux séismes et aux tsunamis, les normes parasismiques, les exercices réguliers dans les écoles et les entreprises, les systèmes d’alerte et la culture du risque limitent le nombre de victimes ; après 2011, les digues et l’implantation des habitations ont été repensées. En France, après AZF, les PPRT ont été créés ; après la tempête Xynthia (2010), qui a submergé des quartiers littoraux en Vendée, certaines maisons situées en zone dangereuse ont été détruites et les plans de prévention ont été renforcés. La résilience repose sur l’aménagement, l’information et l’éducation : c’est l’objet des ODD 9 et 11.' }],
      ],
    },
  ],
};

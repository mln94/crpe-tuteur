// Histoire 3e · Thème 1 · L'Europe, un théâtre majeur des guerres totales (1914-1945)
const FRONT = [[2.75, 51.13], [2.9, 50.85], [2.92, 50.62], [2.85, 50.3], [2.75, 50.0], [2.8, 49.7], [2.88, 49.55], [3.3, 49.43], [3.78, 49.45], [4.1, 49.28], [4.5, 49.2], [5.0, 49.2],
  [5.38, 49.25], [5.45, 49.05], [5.55, 48.9], [6.05, 48.9], [6.6, 48.65], [7.0, 48.2], [7.15, 47.8], [7.15, 47.47]];

module.exports = {
  discipline: 'histoire', classe: '3e',
  thematique: 'L’Europe, un théâtre majeur des guerres totales (1914-1945)',
  figures(L) {
    L.carte({ nom: 'h31-carte-front-ouest.svg', titre: 'Le front de l’Ouest pendant la guerre de position (1915-1917)', etendue: [[-0.5, 47.2], [8.5, 51.6]], largeur: 640, projection: 'conic',
      pays: { France: '#f1efe6', Belgium: '#e5e7eb', Germany: '#e7dcc9', Luxembourg: '#e5e7eb', Netherlands: '#e5e7eb', Switzerland: '#e5e7eb' },
      regions: { type: 'FeatureCollection', features: [{ type: 'Feature', geometry: { type: 'LineString', coordinates: FRONT }, couleur: 'none', trait: '#dc2626', epaisseur: 3.5 }] },
      points: [{ lon: 2.35, lat: 48.86, label: 'Paris', pos: 'g' }, { lon: 5.38, lat: 49.16, num: 'A', pos: 'd' }, { lon: 2.7, lat: 49.95, num: 'B', pos: 'g' }, { lon: 3.75, lat: 48.85, label: 'Bataille de la Marne (1914)', pos: 'b' }],
      legende: [{ couleur: '#dc2626', label: 'Ligne de front (tracé simplifié)' }, { couleur: '#e7dcc9', label: 'Allemagne' }],
      textes: [{ lon: 1.2, lat: 50.95, texte: 'Manche', italique: true }],
      source: 'Fond de carte : Natural Earth (frontières actuelles ; l’Alsace-Moselle est alors allemande)' });
    L.graphique({ nom: 'h31-graph-morts-14-18.svg', titre: 'Les soldats morts pendant la Première Guerre mondiale (ordres de grandeur)', type: 'barres',
      xs: ['Allemagne', 'Russie', 'France', 'Autriche-Hongrie', 'Royaume-Uni*'],
      series: [{ valeurs: [2, 1.8, 1.4, 1.1, 0.9], couleur: '#475569' }], ymax: 2.5, ypas: 0.5, yLabel: 'Millions de soldats tués', fmt: (v) => String(v).replace('.', ','),
      source: '* avec son empire. Total : environ 10 millions de soldats tués' });
    L.frise({ nom: 'h31-frise-2gm.svg', titre: 'Les grandes étapes de la Seconde Guerre mondiale', debut: 1939, fin: 1946.4, pas: 1,
      evenements: [
        { date: 1939.67, texte: '1er sept. 1939\nInvasion de la Pologne', haut: true, niveau: 1, ancre: 'start' }, { date: 1940.47, texte: 'Juin 1940\nDéfaite de la France', haut: false, niveau: 1 },
        { date: 1941.47, texte: 'Juin 1941\nInvasion de l’URSS', haut: true, niveau: 2 }, { date: 1941.93, texte: 'Déc. 1941\nPearl Harbor', haut: false, niveau: 2 },
        { date: 1943.08, texte: 'Févr. 1943\nVictoire soviétique\nà Stalingrad', haut: true, niveau: 1 }, { date: 1944.43, texte: '6 juin 1944\nDébarquement\nen Normandie', haut: false, niveau: 1 },
        { date: 1945.35, texte: '8 mai 1945\nCapitulation\nallemande', haut: true, niveau: 2 }, { date: 1945.6, texte: 'Août 1945\nHiroshima\net Nagasaki', haut: false, niveau: 2, ancre: 'end' },
      ] });
  },
  sousThemes: [
    {
      nom: 'Civils et militaires dans la Première Guerre mondiale',
      synthese: `**La Première Guerre mondiale (1914-1918)**

**Une guerre européenne puis mondiale** : après l'assassinat de l'archiduc François-Ferdinand à **Sarajevo** (28 juin 1914), le jeu des alliances oppose la **Triple Entente** (France, Royaume-Uni, Russie) aux **puissances centrales** (Allemagne, Autriche-Hongrie, puis Empire ottoman). Les empires coloniaux et les États-Unis (1917) y participent.

**Une violence de masse** :
- après la guerre de mouvement (bataille de la **Marne**, septembre 1914), le front se fige : **guerre de position** dans les **tranchées** (1915-1917) ;
- batailles d'usure : **Verdun** (février-décembre 1916, environ 700 000 tués, blessés et disparus), **la Somme** (juillet-novembre 1916, plus d'un million) ;
- armes nouvelles : artillerie lourde, gaz (1915), mitrailleuses, chars, avions ;
- bilan : environ **10 millions de soldats tués** ; nombreux blessés et « gueules cassées ».

**Une guerre totale** : toutes les ressources sont mobilisées. Les **civils** travaillent pour la guerre (femmes dans les usines d'armement, « munitionnettes »), l'État dirige l'économie, finance la guerre par des **emprunts** et encadre l'opinion par la **propagande** et la **censure**.
- Les civils sont aussi des victimes : occupation du nord de la France, déportations, **génocide des Arméniens** par l'Empire ottoman (1915-1916, plus d'un million de morts).

**1917, année charnière** : mutineries dans l'armée française, révolutions en Russie, entrée en guerre des États-Unis. **Armistice le 11 novembre 1918** ; traité de **Versailles** (28 juin 1919), vécu comme un « diktat » par l'Allemagne.`,
      definitions: `Guerre totale : guerre qui mobilise toutes les ressources humaines, économiques, scientifiques et morales d'un pays, et dans laquelle les civils deviennent aussi des cibles.
Guerre de position : guerre où les armées, enterrées dans des tranchées, s'affrontent sur un front immobile.
Bataille d'usure : bataille qui cherche à épuiser l'adversaire en hommes et en matériel.
Poilu : surnom du soldat français de la Grande Guerre.
Propagande : ensemble des moyens utilisés pour influencer l'opinion.
Génocide : extermination volontaire et programmée d'un peuple en raison de son origine.
Armistice : accord qui met fin aux combats.`,
      notions: [
        ['Localiser le front de l’Ouest et ses grandes batailles.',
          { e: 'Document : carte du front de l’Ouest entre 1915 et 1917 (tracé simplifié).', fig: 'h31-carte-front-ouest.svg',
            q: 'Quelles batailles de 1916 sont désignées par les lettres A et B sur la carte ?',
            r: 'A : la bataille de Verdun (février-décembre 1916) ; B : la bataille de la Somme (juillet-novembre 1916).' },
          { e: 'Document : carte du front de l’Ouest entre 1915 et 1917 (tracé simplifié).', fig: 'h31-carte-front-ouest.svg',
            q: 'Décrivez le tracé du front de l’Ouest et expliquez comment on est passé d’une guerre de mouvement à une guerre de position.',
            r: 'Le front s’étend sur environ 700 km, de la mer du Nord, en Belgique, jusqu’à la frontière suisse, en traversant le nord et l’est de la France : une partie du territoire français et presque toute la Belgique sont occupées par l’Allemagne. En 1914, les Allemands envahissent la Belgique et avancent vers Paris, mais sont arrêtés lors de la bataille de la Marne (septembre 1914). Chaque armée tente ensuite de déborder l’autre vers le nord (« course à la mer »). Faute de victoire décisive, les soldats s’enterrent dans des tranchées : de 1915 à 1917, le front bouge très peu malgré de terribles offensives, c’est la guerre de position.' }],
        ['Comprendre l’expérience combattante dans les tranchées.',
          { e: 'Document : soldats de première ligne du 164e régiment d’infanterie dans une tranchée de la région de Verdun, photographie de l’agence Rol, 1916.', fig: 'h31-tranchee-verdun.jpg', src: 'Domaine public, Wikimedia Commons (BnF, Gallica)',
            q: 'Décrivez la photographie : où se trouvent les soldats et que font-ils ?',
            r: 'Les soldats sont dans une tranchée creusée dans la terre, protégée par des planches et des sacs. Ils sont assis, se reposent, discutent, l’un d’eux, torse nu, raccommode un vêtement ; leurs fusils sont posés contre la paroi.' },
          { e: 'Document : soldats de première ligne du 164e régiment d’infanterie dans une tranchée de la région de Verdun, photographie de l’agence Rol, 1916.', fig: 'h31-tranchee-verdun.jpg', src: 'Domaine public, Wikimedia Commons (BnF, Gallica)',
            q: 'À partir de cette photographie et de vos connaissances, décrivez les conditions de vie des poilus. Quelle limite ce document présente-t-il ?',
            r: 'Les poilus vivent dans des tranchées boueuses, froides, infestées de rats et de poux, sous la menace permanente des obus, des tireurs et des gaz. Ils manquent de sommeil, d’hygiène et sont parfois mal ravitaillés ; les assauts contre les tranchées ennemies sont meurtriers. Ils tiennent grâce à la camaraderie, au sentiment patriotique, au courrier et aux permissions, mais aussi sous la contrainte de la discipline militaire. La photographie montre un moment calme, posé pour le photographe d’une agence de presse en 1916 et soumis à la censure : elle ne montre ni les combats, ni la mort, ni la boue des grandes offensives.' }],
        ['Connaître la bataille de Verdun.',
          { q: 'Quand se déroule la bataille de Verdun et qui s’y affronte ?',
            r: 'Elle se déroule de février à décembre 1916 (du 21 février au 19 décembre) et oppose les armées française et allemande.' },
          { q: 'Expliquez pourquoi Verdun est considérée comme le symbole de la violence de masse de la Première Guerre mondiale.',
            r: 'À Verdun, pendant dix mois, l’armée allemande cherche à « saigner à blanc » l’armée française par une bataille d’usure. Les bombardements d’artillerie sont d’une intensité inédite (des dizaines de millions d’obus), le paysage est ravagé, les villages détruits. Les combats font environ 700 000 tués, blessés et disparus des deux côtés pour un résultat militaire presque nul : le front revient à peu près à sa position de départ. Grâce à la noria (rotation des unités), près des trois quarts des soldats français y combattent, ce qui fait de Verdun un lieu de mémoire national.' }],
        ['Mesurer le bilan humain de la Première Guerre mondiale.',
          { e: 'Document : graphique des soldats tués pendant la Première Guerre mondiale (ordres de grandeur).', fig: 'h31-graph-morts-14-18.svg',
            q: 'D’après le graphique, quel pays a perdu le plus de soldats ? Combien de soldats français sont morts ?',
            r: 'L’Allemagne a perdu le plus de soldats (environ 2 millions). Environ 1,4 million de soldats français sont morts.' },
          { e: 'Document : graphique des soldats tués pendant la Première Guerre mondiale (ordres de grandeur).', fig: 'h31-graph-morts-14-18.svg',
            q: 'Montrez à partir du graphique et de vos connaissances que la Première Guerre mondiale est une guerre de violence de masse.',
            r: 'Le graphique montre des pertes énormes : environ 2 millions de soldats tués pour l’Allemagne, 1,8 million pour la Russie, 1,4 million pour la France, plus d’un million pour l’Autriche-Hongrie et près d’un million pour le Royaume-Uni et son empire ; au total, environ 10 millions de soldats meurent. Cette violence s’explique par la puissance des armes industrielles (artillerie, mitrailleuses, gaz), la durée de la guerre (plus de quatre ans) et les batailles d’usure (Verdun, la Somme). Il faut y ajouter des millions de blessés et de mutilés (« gueules cassées »), les veuves et orphelins, et les victimes civiles comme les Arméniens.' }],
        ['Comprendre la mobilisation des sociétés dans la guerre totale.',
          { e: 'Document : Abel Faivre, affiche pour le 2e emprunt de la Défense nationale, 1916 : « On les aura ! … Souscrivez ».', fig: 'h31-on-les-aura.jpg', src: 'Domaine public, Wikimedia Commons',
            q: 'Que demande cette affiche aux Français ? Qui est représenté ?',
            r: 'Elle demande aux Français de souscrire (prêter de l’argent à l’État) au 2e emprunt de la Défense nationale pour financer la guerre. Elle représente un poilu, casqué et armé, qui s’élance à l’assaut en criant « On les aura ! ».' },
          { e: 'Document : Abel Faivre, affiche pour le 2e emprunt de la Défense nationale, 1916 : « On les aura ! … Souscrivez ».', fig: 'h31-on-les-aura.jpg', src: 'Domaine public, Wikimedia Commons',
            q: 'Montrez que cette affiche illustre le caractère total de la Première Guerre mondiale.',
            r: 'L’affiche montre que la guerre concerne aussi l’arrière : l’État demande aux civils de prêter leur épargne pour financer l’armement, ce qui relie l’effort financier des civils au combat du soldat. C’est un document de propagande : le poilu, héroïque et confiant, reprend la formule « On les aura ! » popularisée à Verdun, pour entretenir le moral et la confiance dans la victoire, alors que la censure cache la réalité des combats. Dans la guerre totale, toutes les ressources sont mobilisées : hommes au front, femmes dans les usines et les champs, économie dirigée par l’État, colonies, opinion publique.' }],
        ['Connaître le génocide des Arméniens.',
          { q: 'Quel peuple est victime d’un génocide en 1915-1916, et de la part de quel État ?',
            r: 'Le peuple arménien, victime d’un génocide organisé par le gouvernement de l’Empire ottoman (le parti Jeunes-Turcs).' },
          { q: 'Expliquez pourquoi on parle de génocide pour les massacres des Arméniens en 1915-1916.',
            r: 'À partir d’avril 1915, le gouvernement Jeune-Turc, qui accuse les Arméniens de soutenir la Russie, organise leur élimination : arrestation et assassinat des élites à Constantinople (24 avril 1915), exécution des hommes, déportation des femmes, des enfants et des vieillards dans des marches de la mort vers les déserts de Syrie, où beaucoup meurent de faim, de soif et de violences. Plus d’un million d’Arméniens, soit environ les deux tiers de ceux de l’Empire, sont tués. On parle de génocide car il s’agit d’une extermination volontaire, programmée par un État et visant un peuple en tant que tel. La France l’a reconnu officiellement par une loi en 2001.' }],
      ],
    },
    {
      nom: 'Démocraties fragilisées et expériences totalitaires dans l’Europe de l’entre-deux-guerres',
      synthese: `**L'Europe de l'entre-deux-guerres**

**La révolution russe et le stalinisme** : en **1917**, le tsar abdique (février), puis les **bolcheviks** de **Lénine** prennent le pouvoir (octobre). Après la guerre civile, l'**URSS** est créée (1922). **Staline**, au pouvoir à partir de la fin des années 1920, impose un régime **totalitaire** : parti unique communiste, culte de la personnalité, **collectivisation** forcée des terres (famines, notamment en Ukraine en 1932-1933), plans quinquennaux, **Grande Terreur** (1937-1938), camps du **goulag**.

**Le nazisme** : en Allemagne, la crise de **1929** favorise **Hitler**, nommé **chancelier le 30 janvier 1933**. Il impose un régime totalitaire : parti unique (NSDAP), suppression des libertés, Gestapo, camps de concentration (Dachau, 1933), embrigadement de la jeunesse, propagande (Goebbels). Son idéologie est **raciste** et **antisémite** : **lois de Nuremberg** (1935), **nuit de Cristal** (9-10 novembre 1938) ; elle prône la conquête d'un « espace vital ».

**Les démocraties fragilisées** : la France est touchée par la crise économique et par l'agitation des ligues d'extrême droite (**6 février 1934**). Le **Front populaire** (Léon **Blum**, 1936) obtient des avancées sociales : **congés payés** (deux semaines), **semaine de 40 heures**, conventions collectives (accords de Matignon).`,
      definitions: `Totalitarisme : régime politique dans lequel l'État, dirigé par un parti unique et un chef, contrôle toute la société et cherche à créer un « homme nouveau » par la propagande et la terreur.
Bolchevik : membre du parti communiste russe dirigé par Lénine.
Collectivisation : regroupement forcé des terres et du matériel agricole dans des fermes d'État ou collectives.
Goulag : système de camps de travail forcé en URSS.
Culte de la personnalité : glorification d'un chef présenté comme infaillible.
Antisémitisme : hostilité envers les Juifs.
Front populaire : coalition des partis de gauche (socialistes, radicaux, communistes) victorieuse aux élections de 1936 en France.`,
      notions: [
        ['Connaître les révolutions russes de 1917.',
          { q: 'Qui dirige les bolcheviks lorsqu’ils prennent le pouvoir en Russie en octobre 1917 ?',
            r: 'Lénine.' },
          { q: 'Expliquez comment les bolcheviks prennent le pouvoir en Russie en 1917 et instaurent un nouveau régime.',
            r: 'En février 1917, épuisée par la guerre et la misère, la population de Petrograd se soulève : le tsar Nicolas II abdique et un gouvernement provisoire est formé, mais il poursuit la guerre. En octobre 1917, les bolcheviks de Lénine prennent le pouvoir par la force. Ils signent la paix avec l’Allemagne (traité de Brest-Litovsk, 1918), nationalisent les terres et les usines, dissolvent l’Assemblée constituante et interdisent les autres partis. Après une guerre civile très meurtrière contre les « Blancs » (1918-1921), ils créent l’URSS en 1922, un État communiste à parti unique.' }],
        ['Caractériser le régime stalinien.',
          { q: 'Qu’est-ce que le goulag ?',
            r: 'Le goulag est le système de camps de travail forcé de l’URSS, où sont envoyés les opposants réels ou supposés et des millions de détenus, dans des conditions très dures.' },
          { q: 'Montrez que l’URSS de Staline est un régime totalitaire.',
            r: 'Staline concentre tous les pouvoirs à la tête d’un parti unique, le parti communiste, et fait l’objet d’un culte de la personnalité. L’État contrôle toute l’économie : collectivisation forcée des terres, qui provoque la déportation des paysans dits « koulaks » et des famines meurtrières (Ukraine, 1932-1933), plans quinquennaux d’industrialisation. La société est encadrée (jeunesses communistes, propagande, censure) pour créer un « homme nouveau ». La terreur, exercée par la police politique (NKVD), frappe toute la population : lors de la Grande Terreur (1937-1938), des centaines de milliers de personnes sont exécutées et des millions sont envoyées au goulag.' }],
        ['Comprendre l’arrivée au pouvoir de Hitler.',
          { q: 'Quand Hitler devient-il chancelier d’Allemagne ? Est-ce un coup d’État ?',
            r: 'Hitler est nommé chancelier le 30 janvier 1933 par le président Hindenburg. Ce n’est pas un coup d’État : il arrive au pouvoir légalement, son parti étant le premier parti au Parlement.' },
          { q: 'Expliquez comment Hitler arrive au pouvoir légalement puis met en place une dictature en quelques mois.',
            r: 'La république de Weimar est fragilisée par le traité de Versailles, jugé humiliant, et par la crise de 1929, qui provoque un chômage massif (6 millions de chômeurs en 1932). Le parti nazi, qui promet de restaurer la grandeur de l’Allemagne et désigne des boucs émissaires (Juifs, communistes), devient le premier parti au Reichstag en 1932. Hitler est nommé chancelier le 30 janvier 1933. Après l’incendie du Reichstag (février 1933), les libertés sont suspendues ; les pleins pouvoirs lui sont votés en mars 1933, les autres partis sont interdits, les syndicats dissous, les opposants envoyés en camp de concentration (Dachau). À la mort de Hindenburg (1934), il devient Führer, chef absolu.' }],
        ['Connaître l’idéologie nazie et la persécution des Juifs.',
          { q: 'Que sont les lois de Nuremberg de 1935 ?',
            r: 'Ce sont des lois antisémites qui retirent la citoyenneté allemande aux Juifs et interdisent les mariages et les relations entre Juifs et non-Juifs.' },
          { q: 'Montrez que l’antisémitisme est au cœur de l’idéologie nazie, à travers les étapes de la persécution des Juifs d’Allemagne entre 1933 et 1938.',
            r: 'L’idéologie nazie repose sur la croyance en une hiérarchie des races, au sommet de laquelle seraient les « Aryens », et désigne les Juifs comme l’ennemi absolu. Dès 1933, les Juifs sont exclus de la fonction publique et leurs commerces boycottés. Les lois de Nuremberg (1935) leur retirent la citoyenneté et interdisent les mariages mixtes. Lors de la nuit de Cristal (9-10 novembre 1938), des synagogues sont incendiées, des magasins pillés, une centaine de Juifs tués et environ 30 000 envoyés en camp de concentration. Les Juifs sont ensuite exclus de l’économie et poussés à l’émigration : la persécution s’aggrave par étapes.' }],
        ['Comparer les régimes totalitaires.',
          { q: 'Citez deux points communs entre le régime de Staline et celui de Hitler.',
            r: 'Un parti unique, un chef tout-puissant faisant l’objet d’un culte de la personnalité, la propagande et l’embrigadement de la jeunesse, la terreur policière (NKVD, Gestapo) et les camps.' },
          { q: 'Comparez les régimes stalinien et nazi : quels sont leurs points communs et leurs différences ?',
            r: 'Points communs : ce sont deux régimes totalitaires, avec un parti unique, un chef objet d’un culte de la personnalité, l’encadrement de toute la société (jeunesse, travail, culture) par la propagande, la suppression des libertés, la terreur exercée par une police politique (NKVD, Gestapo) et les camps (goulag, camps de concentration), pour façonner un « homme nouveau ». Différences : l’idéologie communiste prétend construire une société sans classes et désigne comme ennemis les « ennemis de classe » ; l’idéologie nazie est raciste et antisémite, vise la pureté de la « race aryenne » et la conquête d’un « espace vital ». L’URSS supprime la propriété privée des moyens de production, alors que l’Allemagne nazie conserve les grandes entreprises privées, soumises à l’État.' }],
        ['Connaître le Front populaire en France.',
          { q: 'Citez deux mesures sociales prises par le Front populaire en 1936.',
            r: 'Les congés payés (deux semaines), la semaine de 40 heures, les conventions collectives et des hausses de salaire (accords de Matignon).' },
          { q: 'Montrez que la démocratie française est fragilisée dans les années 1930, mais qu’elle résiste avec le Front populaire.',
            r: 'La France subit la crise économique à partir de 1931 (chômage, faillites) et une instabilité gouvernementale. Des scandales (affaire Stavisky) nourrissent l’antiparlementarisme ; le 6 février 1934, les ligues d’extrême droite manifestent violemment devant la Chambre des députés. Face à cette menace, socialistes, radicaux et communistes s’unissent dans le Front populaire, qui gagne les élections de mai-juin 1936 : Léon Blum devient président du Conseil. Après de grandes grèves, les accords de Matignon et des lois accordent des hausses de salaire, les congés payés et la semaine de 40 heures. La démocratie se maintient, mais reste divisée et le Front populaire se désagrège dès 1938.' }],
      ],
    },
    {
      nom: 'La Deuxième Guerre mondiale, une guerre d’anéantissement',
      synthese: `**La Seconde Guerre mondiale (1939-1945)**

**Les étapes** : invasion de la Pologne par l'Allemagne (**1er septembre 1939**) ; défaite de la France (juin 1940) ; le Royaume-Uni résiste seul ; invasion de l'**URSS** (juin 1941) ; attaque japonaise de **Pearl Harbor** et entrée en guerre des **États-Unis** (décembre 1941). Le tournant est en 1942-1943 (**Stalingrad**, février 1943). Débarquement en Normandie (**6 juin 1944**) ; capitulation allemande (**8 mai 1945**) ; bombes atomiques sur **Hiroshima** (6 août) et **Nagasaki** (9 août) ; capitulation du Japon (2 septembre 1945).

**Une guerre d'anéantissement** : environ **60 millions de morts**, dont une majorité de **civils**. Bombardements des villes, violences contre les populations occupées, notamment à l'Est, où les nazis veulent asservir les Slaves.

**La Shoah** : le génocide des **Juifs** d'Europe, environ **6 millions de victimes** :
- ghettos (Varsovie), fusillades massives par les **Einsatzgruppen** à l'Est (« Shoah par balles ») ;
- conférence de **Wannsee** (janvier 1942) : organisation de la « solution finale » ;
- **centres de mise à mort** (Auschwitz-Birkenau, Treblinka, Sobibor, Belzec…) où les victimes sont assassinées dans des chambres à gaz.
Les **Tsiganes** sont aussi victimes d'un génocide.

**L'après-guerre** : procès de **Nuremberg** (1945-1946), création de la notion de **crime contre l'humanité**, création de l'**ONU** (1945).`,
      definitions: `Guerre d'anéantissement : guerre dont le but est de détruire totalement l'ennemi, y compris sa population civile.
Shoah : mot hébreu signifiant « catastrophe », qui désigne le génocide des Juifs d'Europe par les nazis.
Ghetto : quartier fermé où les nazis enferment les Juifs.
Einsatzgruppen : unités mobiles de tuerie chargées d'exterminer les Juifs à l'Est.
Centre de mise à mort : camp construit pour assassiner les déportés dès leur arrivée, dans des chambres à gaz.
Camp de concentration : camp où sont enfermés et soumis au travail forcé les opposants et les populations persécutées.
Crime contre l'humanité : crime grave (assassinat, extermination, déportation) commis contre une population civile pour des raisons politiques, raciales ou religieuses.`,
      notions: [
        ['Connaître les grandes étapes de la Seconde Guerre mondiale.',
          { e: 'Document : frise des grandes étapes de la Seconde Guerre mondiale.', fig: 'h31-frise-2gm.svg',
            q: 'D’après la frise, quel événement déclenche la Seconde Guerre mondiale en Europe ? Quand l’Allemagne capitule-t-elle ?',
            r: 'L’invasion de la Pologne par l’Allemagne le 1er septembre 1939 ; l’Allemagne capitule le 8 mai 1945.' },
          { e: 'Document : frise des grandes étapes de la Seconde Guerre mondiale.', fig: 'h31-frise-2gm.svg',
            q: 'À l’aide de la frise, montrez que la guerre devient mondiale en 1941 et qu’un tournant se produit en 1942-1943.',
            r: 'De 1939 à 1941, l’Allemagne remporte des victoires rapides en Europe : Pologne, puis France (juin 1940). En 1941, le conflit s’étend : l’Allemagne envahit l’URSS en juin, et en décembre le Japon attaque la flotte américaine à Pearl Harbor, ce qui fait entrer les États-Unis dans la guerre ; la guerre se déroule désormais en Europe, en Afrique, en Asie et dans le Pacifique. En 1942-1943, l’Axe est arrêté : défaite allemande à Stalingrad (février 1943), victoires alliées dans le Pacifique (Midway, 1942) et en Afrique du Nord. Les Alliés reprennent l’initiative jusqu’au débarquement en Normandie (6 juin 1944) et aux capitulations allemande (mai 1945) puis japonaise, après les bombes atomiques d’août 1945.' }],
        ['Comprendre pourquoi la Seconde Guerre mondiale est une guerre d’anéantissement.',
          { q: 'Combien la Seconde Guerre mondiale fait-elle de morts environ ? Qui sont majoritairement les victimes ?',
            r: 'Environ 60 millions de morts, en majorité des civils.' },
          { q: 'Montrez que la Seconde Guerre mondiale est une guerre d’anéantissement.',
            r: 'Les belligérants cherchent à détruire complètement l’adversaire, y compris sa population. À l’Est, la guerre menée par l’Allemagne contre l’URSS est une guerre raciale : les nazis veulent asservir ou éliminer les populations slaves, laissent mourir des millions de prisonniers soviétiques, assiègent Leningrad. Les villes sont bombardées massivement (Londres, Hambourg, Dresde, Tokyo), et les bombes atomiques détruisent Hiroshima et Nagasaki en août 1945. Les nazis organisent le génocide des Juifs et des Tsiganes. Le bilan, environ 60 millions de morts dont une majorité de civils, en témoigne ; il conduit à définir après la guerre le crime contre l’humanité.' }],
        ['Connaître les étapes du génocide des Juifs.',
          { q: 'Combien de Juifs d’Europe ont été assassinés par les nazis ? Comment appelle-t-on ce génocide ?',
            r: 'Environ 6 millions de Juifs ont été assassinés. Ce génocide est appelé la Shoah.' },
          { q: 'Décrivez les principales étapes de la mise en œuvre du génocide des Juifs d’Europe.',
            r: 'Après les persécutions en Allemagne, les Juifs des pays conquis sont recensés, spoliés et enfermés dans des ghettos (Varsovie, Lodz) où beaucoup meurent de faim et de maladie. À partir de juin 1941, à l’Est, les Einsatzgruppen fusillent plus d’un million de Juifs (Shoah par balles, Babi Yar). En janvier 1942, la conférence de Wannsee organise la « solution finale » : les Juifs de toute l’Europe sont déportés en train vers des centres de mise à mort en Pologne (Auschwitz-Birkenau, Treblinka, Sobibor, Belzec), où ils sont assassinés dans des chambres à gaz dès leur arrivée. Environ 6 millions de Juifs sont tués, soit les deux tiers des Juifs d’Europe.' }],
        ['Distinguer camps de concentration et centres de mise à mort.',
          { e: 'Document : le bâtiment d’entrée du camp d’Auschwitz II-Birkenau (Pologne) et la voie ferrée qui le traverse, photographie de 2007.', fig: 'h31-birkenau.jpg', src: 'Domaine public, Wikimedia Commons',
            q: 'Quel lieu montre cette photographie ? À quoi sert la voie ferrée ?',
            r: 'Elle montre l’entrée du camp d’Auschwitz II-Birkenau, en Pologne. La voie ferrée amenait directement dans le camp les trains de déportés, venus de toute l’Europe.' },
          { e: 'Document : le bâtiment d’entrée du camp d’Auschwitz II-Birkenau (Pologne) et la voie ferrée qui le traverse, photographie de 2007.', fig: 'h31-birkenau.jpg', src: 'Domaine public, Wikimedia Commons',
            q: 'Expliquez la différence entre un camp de concentration et un centre de mise à mort, en vous appuyant sur l’exemple d’Auschwitz-Birkenau.',
            r: 'Un camp de concentration (Dachau, Buchenwald) enferme des opposants, des résistants et des populations persécutées, soumis au travail forcé dans des conditions qui provoquent une très forte mortalité. Un centre de mise à mort (Treblinka, Sobibor, Belzec) est construit pour assassiner les déportés, essentiellement juifs, dès leur arrivée, dans des chambres à gaz. Auschwitz-Birkenau est à la fois un camp de concentration et le plus grand centre de mise à mort : à l’arrivée des trains, sur la rampe, une « sélection » envoie la majorité des déportés directement aux chambres à gaz, les autres au travail forcé. Environ 1,1 million de personnes y ont été tuées, dont environ un million de Juifs.' }],
        ['Connaître la notion de crime contre l’humanité.',
          { q: 'Où sont jugés les principaux dirigeants nazis après la guerre ? Pour quel nouveau crime ?',
            r: 'Au procès de Nuremberg (1945-1946), devant un tribunal militaire international, notamment pour crimes contre l’humanité.' },
          { q: 'Expliquez pourquoi la Seconde Guerre mondiale conduit à définir la notion de crime contre l’humanité.',
            r: 'L’ampleur des crimes nazis, en particulier la Shoah, découverte avec la libération des camps en 1945, dépasse les crimes de guerre classiques : il s’agit de l’extermination de populations civiles en raison de leur origine. Les Alliés créent un tribunal militaire international à Nuremberg (1945-1946), qui juge les dirigeants nazis pour crimes de guerre, crimes contre la paix et crimes contre l’humanité (assassinat, extermination, déportation de civils, persécutions raciales ou religieuses). Le génocide est défini par l’ONU en 1948. En France, les crimes contre l’humanité sont imprescriptibles depuis 1964, ce qui a permis les procès de Klaus Barbie (1987) ou Maurice Papon (1997-1998).' }],
        ['Connaître l’usage de l’arme atomique en 1945.',
          { q: 'Sur quelles villes les États-Unis lancent-ils des bombes atomiques en août 1945 ?',
            r: 'Sur Hiroshima (6 août 1945) et Nagasaki (9 août 1945), au Japon.' },
          { q: 'Expliquez pourquoi les bombardements atomiques d’août 1945 marquent un tournant dans l’histoire de la guerre.',
            r: 'Le Japon continue la guerre après la capitulation allemande. Pour obtenir sa reddition sans débarquement coûteux en soldats américains, et pour affirmer leur puissance, notamment face à l’URSS, les États-Unis lancent une bombe atomique sur Hiroshima le 6 août, puis sur Nagasaki le 9 août 1945. Une seule bombe détruit une ville entière : plus de 100 000 morts immédiats, puis de nombreuses victimes des radiations. Le Japon capitule le 2 septembre 1945. Ces bombardements illustrent la logique d’anéantissement visant les civils et ouvrent l’ère nucléaire : l’humanité possède désormais une arme capable de la détruire, ce qui pèsera sur toute la guerre froide.' }],
      ],
    },
    {
      nom: 'La France défaite et occupée. Régime de Vichy, collaboration, Résistance',
      synthese: `**La France dans la Seconde Guerre mondiale**

**La défaite** : après l'offensive allemande de mai 1940, la France est vaincue. Le maréchal **Pétain** demande l'armistice, signé le **22 juin 1940** : le pays est divisé (zone occupée au nord et à l'ouest, zone libre au sud jusqu'en novembre 1942 ; Alsace-Moselle annexée de fait). Le **18 juin 1940**, depuis Londres, le général **de Gaulle** appelle à poursuivre le combat.

**Le régime de Vichy** : le **10 juillet 1940**, les parlementaires votent les pleins pouvoirs à Pétain : c'est la fin de la IIIe République. L'**État français** est une dictature (« Travail, Famille, Patrie », culte du chef, **Révolution nationale**).
- Il choisit la **collaboration** avec l'Allemagne (entrevue de **Montoire**, octobre 1940) : économique, policière, et le **STO** (Service du travail obligatoire, 1943).
- Il mène une politique **antisémite** de sa propre initiative (**statut des Juifs**, octobre 1940) et participe à la déportation : **rafle du Vél d'Hiv** (16-17 juillet 1942). Environ **75 000 Juifs** sont déportés de France ; très peu reviennent.

**La Résistance** : la **France libre** de de Gaulle à Londres ; la **Résistance intérieure** (réseaux, mouvements, journaux clandestins, sabotages, maquis), unifiée par **Jean Moulin** au sein du **Conseil national de la Résistance** (CNR, mai 1943). Des étrangers y participent (groupe **Manouchian**, FTP-MOI).

**La Libération** (1944) : débarquements de Normandie (6 juin) et de Provence (15 août), libération de **Paris** (25 août 1944). Le **GPRF** de de Gaulle rétablit la République.`,
      definitions: `Armistice : accord mettant fin aux combats (22 juin 1940 pour la France).
Régime de Vichy : régime autoritaire dirigé par le maréchal Pétain de 1940 à 1944, installé à Vichy.
Révolution nationale : programme idéologique du régime de Vichy (« Travail, Famille, Patrie »), qui rejette les valeurs républicaines.
Collaboration : politique de coopération avec l'occupant allemand.
STO : Service du travail obligatoire, qui envoie de jeunes Français travailler en Allemagne (1943).
France libre : organisation fondée à Londres par le général de Gaulle pour continuer la guerre.
Résistance : action clandestine ou armée de ceux qui refusent l'occupation et le régime de Vichy.
Maquis : groupe de résistants armés cachés dans les campagnes ou les montagnes.`,
      notions: [
        ['Connaître la défaite de 1940 et ses conséquences.',
          { q: 'Quand l’armistice est-il signé entre la France et l’Allemagne ? Qui l’a demandé ?',
            r: 'Le 22 juin 1940, à Rethondes ; il a été demandé par le maréchal Pétain, chef du gouvernement depuis le 16 juin.' },
          { q: 'Expliquez comment la défaite de juin 1940 conduit à la fin de la IIIe République.',
            r: 'L’offensive allemande de mai 1940 entraîne la défaite rapide de l’armée française. Le maréchal Pétain, devenu chef du gouvernement, demande l’armistice, signé le 22 juin 1940 : la France est coupée en deux, le nord et l’ouest sont occupés, l’armée est réduite, deux millions de soldats sont prisonniers. Le 10 juillet 1940, à Vichy, la grande majorité des parlementaires votent les pleins pouvoirs à Pétain (80 votent contre). Pétain devient chef de l’« État français », une dictature : il concentre tous les pouvoirs, suspend le Parlement et met fin à la IIIe République.' }],
        ['Caractériser le régime de Vichy et la collaboration.',
          { q: 'Quelle est la devise du régime de Vichy ?',
            r: '« Travail, Famille, Patrie », qui remplace « Liberté, Égalité, Fraternité ».' },
          { q: 'Montrez que le régime de Vichy est un régime autoritaire qui collabore avec l’Allemagne nazie.',
            r: 'Le régime de Vichy supprime la démocratie : Pétain concentre les pouvoirs, les élections et les partis sont supprimés, la presse est censurée, un culte du chef est organisé. Il mène la Révolution nationale, qui rejette les valeurs républicaines au profit de valeurs traditionnelles (« Travail, Famille, Patrie »), et exclut les « anti-France » : Juifs, francs-maçons, communistes, étrangers. Après l’entrevue de Montoire avec Hitler (octobre 1940), Pétain engage la France dans la collaboration : collaboration économique (livraisons, frais d’occupation), policière (la police française arrête résistants et Juifs) et Service du travail obligatoire (1943) envoyant des centaines de milliers de jeunes Français travailler en Allemagne. La Milice (1943) traque les résistants.' }],
        ['Connaître la participation de Vichy à la persécution des Juifs.',
          { q: 'Qu’est-ce que la rafle du Vél d’Hiv ?',
            r: 'Les 16 et 17 juillet 1942, la police française arrête à Paris environ 13 000 Juifs, dont plus de 4 000 enfants, sur ordre des autorités et en accord avec Vichy ; beaucoup sont enfermés au Vélodrome d’Hiver avant d’être déportés à Auschwitz.' },
          { q: 'Montrez que le régime de Vichy participe à la persécution et à la déportation des Juifs de France.',
            r: 'Dès octobre 1940, sans que l’Allemagne le lui demande, Vichy adopte un statut des Juifs qui les exclut de la fonction publique, de l’enseignement et de nombreuses professions ; les Juifs étrangers peuvent être internés dans des camps. Leurs biens sont « aryanisés » (spoliés). À partir de 1942, Vichy livre aux nazis les Juifs étrangers de zone libre et fait participer la police française aux rafles, comme celle du Vél d’Hiv (16-17 juillet 1942). Les Juifs sont regroupés à Drancy puis déportés : environ 75 000 Juifs sont déportés de France, très peu reviennent. En 1995, le président Jacques Chirac a reconnu la responsabilité de l’État français.' }],
        ['Connaître les formes de la Résistance.',
          { q: 'Quel rôle Jean Moulin joue-t-il dans la Résistance ?',
            r: 'Envoyé par de Gaulle, Jean Moulin unifie les mouvements de la Résistance intérieure et crée le Conseil national de la Résistance (CNR), réuni pour la première fois le 27 mai 1943. Arrêté en juin 1943, il meurt après avoir été torturé.' },
          { q: 'Présentez les différentes formes de la Résistance française et son unification.',
            r: 'Depuis Londres, le général de Gaulle refuse la défaite (appel du 18 juin 1940) et crée la France libre, avec les Forces françaises libres qui combattent aux côtés des Alliés et rallient une partie de l’empire colonial. En France, la Résistance intérieure s’organise : réseaux de renseignement et d’évasion, mouvements (Combat, Libération, Francs-tireurs et partisans), presse clandestine, sabotages, attentats, puis maquis, gonflés par les jeunes fuyant le STO. Des hommes et des femmes de toutes origines s’y engagent. Jean Moulin unifie ces mouvements derrière de Gaulle dans le Conseil national de la Résistance (mai 1943), qui prépare un programme pour la France libérée.' }],
        ['Analyser un document de propagande contre la Résistance.',
          { e: 'Document : affiche allemande diffusée en France en février 1944, dite « Affiche rouge » : « Des libérateurs ? La libération ! par l’armée du crime ». Elle présente les portraits de dix membres du groupe Manouchian (FTP-MOI), résistants communistes en majorité étrangers, condamnés à mort.', fig: 'h31-affiche-rouge.jpg', src: 'Domaine public, Wikimedia Commons',
            q: 'Qui a diffusé cette affiche ? Comment présente-t-elle les résistants ?',
            r: 'Elle a été diffusée par l’occupant allemand (avec l’appui de Vichy). Elle présente les résistants comme des criminels étrangers (« l’armée du crime ») et non comme des libérateurs, en insistant sur leurs noms et origines étrangères et en montrant des images de sabotages et de victimes.' },
          { e: 'Document : affiche allemande diffusée en France en février 1944, dite « Affiche rouge » : « Des libérateurs ? La libération ! par l’armée du crime ». Elle présente les portraits de dix membres du groupe Manouchian (FTP-MOI), résistants communistes en majorité étrangers, condamnés à mort.', fig: 'h31-affiche-rouge.jpg', src: 'Domaine public, Wikimedia Commons',
            q: 'Expliquez le but de cette affiche de propagande et ce qu’elle révèle de la Résistance.',
            r: 'Diffusée à des milliers d’exemplaires au moment du procès et de l’exécution du groupe Manouchian (22 hommes fusillés au Mont-Valérien le 21 février 1944, Olga Bancic exécutée plus tard en Allemagne), l’affiche veut discréditer la Résistance : elle joue sur la xénophobie et l’antisémitisme en soulignant que ces résistants sont étrangers, juifs ou communistes, et les présente comme des terroristes criminels. Elle révèle au contraire que des étrangers (Arméniens, Polonais, Hongrois, Italiens, Espagnols…) se sont engagés pour libérer la France. Son effet a souvent été inverse : des passants y ont inscrit « Morts pour la France ». Missak et Mélinée Manouchian sont entrés au Panthéon en 2024.' }],
      ],
    },
  ],
};

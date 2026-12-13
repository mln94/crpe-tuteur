// Histoire 4e · Thème 2 · L'Europe et le monde au XIXe siècle
const COLONIES_1914 = ['Algeria', 'Tunisia', 'Morocco', 'Mauritania', 'Senegal', 'Mali', 'Guinea', 'Côte d\'Ivoire', 'Burkina Faso', 'Niger', 'Benin', 'Chad',
  'Central African Rep.', 'Congo', 'Gabon', 'Madagascar', 'Djibouti', 'Vietnam', 'Laos', 'Cambodia', 'New Caledonia', 'Fr. Polynesia', 'Comoros', 'St. Pierre and Miquelon', 'Wallis and Futuna Is.'];

module.exports = {
  discipline: 'histoire', classe: '4e',
  thematique: 'L’Europe et le monde au XIXe siècle',
  figures(L) {
    L.graphique({ nom: 'h42-graph-paris.svg', titre: 'La population de Paris au XIXe siècle (recensements)', type: 'barres', xs: ['1801', '1851', '1901'],
      series: [{ valeurs: [0.55, 1.05, 2.71], couleur: '#2563eb' }], ymax: 3, ypas: 0.5, yLabel: 'Millions d’habitants', fmt: (v) => String(v).replace('.', ','), source: 'Source : recensements de la population (INSEE)' });
    const pays = Object.fromEntries(COLONIES_1914.map(n => [n, '#f59e0b']));
    pays.France = '#1d4ed8';
    L.carte({ nom: 'h42-carte-empire-francais.svg', titre: 'L’empire colonial français en 1914 (tracé approximatif)', etendue: [[-170, -48], [180, 72]], projection: 'naturalEarth', largeur: 700, pays,
      legende: [{ couleur: '#1d4ed8', label: 'France (avec Antilles, Guyane, La Réunion)' }, { couleur: '#f59e0b', label: 'Colonies et protectorats français' }],
      source: 'Fond de carte : Natural Earth, frontières actuelles utilisées comme approximation' });
    L.frise({ nom: 'h42-frise-esclavage.svg', titre: 'Le long chemin de l’abolition de l’esclavage dans les colonies françaises', debut: 1780, fin: 1860, pas: 10,
      evenements: [
        { date: 1788, texte: '1788\nSociété des amis des Noirs', haut: true, niveau: 1 }, { date: 1791, texte: '1791\nRévolte des esclaves\nde Saint-Domingue', haut: false, niveau: 1 },
        { date: 1794, texte: '1794\nPremière abolition\n(Convention)', haut: true, niveau: 2 }, { date: 1802, texte: '1802\nRétablissement\npar Bonaparte', haut: false, niveau: 2 },
        { date: 1804, texte: '1804\nIndépendance d’Haïti', haut: true, niveau: 1, ancre: 'start' }, { date: 1848, texte: '1848\nAbolition définitive\n(Victor Schœlcher)', haut: true, niveau: 1 },
      ] });
  },
  sousThemes: [
    {
      nom: 'L’Europe de la « révolution industrielle »',
      synthese: `**L'industrialisation de l'Europe au XIXe siècle**

**Une révolution énergétique et technique** : née au **Royaume-Uni** à la fin du XVIIIe siècle, l'industrialisation repose sur le **charbon** et la **machine à vapeur** (perfectionnée par James Watt), puis, à la fin du XIXe siècle, sur le **pétrole** et l'**électricité** (deuxième industrialisation : moteur à explosion, chimie, automobile).
- Nouveaux lieux de production : les **usines**, où les machines remplacent l'atelier ; régions noires du charbon et de l'acier (Nord, Lorraine, Ruhr, Midlands).
- Nouveaux moyens d'échanges : **chemin de fer** (Liverpool-Manchester 1830 ; en France, réseau en étoile autour de Paris), navires à vapeur, télégraphe.
- Le capitalisme se développe : banques, sociétés par actions, grands patrons (Schneider au Creusot).

**Une société bouleversée** : **exode rural**, croissance des villes, naissance d'une classe **ouvrière** nombreuse, salariée, aux conditions très dures (longues journées, travail des enfants, bas salaires, logements insalubres) : c'est la **question sociale**.
- Réponses : syndicats, grèves (droit de grève en France en **1864**, syndicats autorisés en **1884**), idées **socialistes** (Marx et Engels, *Manifeste du parti communiste*, 1848), catholicisme social, premières lois sociales (travail des enfants limité en 1841).
- La bourgeoisie (patrons, banquiers, professions libérales) domine la société.

**La révolution de 1848** (« printemps des peuples ») traverse l'Europe : en France, la IIe République proclame le **suffrage universel masculin**, le **droit au travail** (ateliers nationaux) et abolit l'esclavage.

**L'émigration** : l'Europe, en forte croissance démographique, voit partir des dizaines de millions d'émigrants vers les Amériques (Irlandais après la grande famine de 1845-1852, Italiens, Allemands).

**Science et religion** : Darwin (*De l'origine des espèces*, 1859) explique l'évolution des espèces par la sélection naturelle ; Pasteur met au point le vaccin contre la rage (1885).`,
      definitions: `Révolution industrielle : passage d'une économie agricole et artisanale à une économie dominée par l'industrie et la machine.
Usine : grand établissement industriel où des ouvriers travaillent sur des machines.
Exode rural : départ des habitants des campagnes vers les villes.
Prolétariat : ensemble des ouvriers qui n'ont que leur travail pour vivre.
Question sociale : ensemble des problèmes posés par la misère ouvrière au XIXe siècle.
Syndicat : association de travailleurs qui défend leurs intérêts.
Socialisme : doctrine qui veut transformer la société pour supprimer les inégalités, notamment par la propriété collective des moyens de production.
Capitalisme : système économique fondé sur la propriété privée des moyens de production et la recherche du profit.`,
      notions: [
        ['Identifier les fondements de l’industrialisation.',
          { q: 'Dans quel pays commence la révolution industrielle et sur quelle source d’énergie repose-t-elle d’abord ?',
            r: 'Elle commence au Royaume-Uni à la fin du XVIIIe siècle et repose d’abord sur le charbon, qui alimente les machines à vapeur.' },
          { q: 'Expliquez le rôle du charbon et de la machine à vapeur dans la révolution industrielle, puis ce qui change à la fin du XIXe siècle.',
            r: 'Le charbon fournit une énergie abondante qui alimente les machines à vapeur perfectionnées par James Watt : elles actionnent les métiers à tisser, les pompes des mines, les marteaux-pilons de la sidérurgie, puis les locomotives et les navires. La production devient massive, dans des usines installées souvent près des mines (Nord, Lorraine, Ruhr). À la fin du XIXe siècle, une deuxième industrialisation repose sur de nouvelles énergies, le pétrole (moteur à explosion, automobile) et l’électricité (éclairage, moteurs électriques), ainsi que sur la chimie : c’est la révolution énergétique charbon-pétrole-électricité.' }],
        ['Analyser une représentation des paysages industriels.',
          { e: 'Document : Philip James de Loutherbourg, Coalbrookdale by Night (Coalbrookdale la nuit), huile sur toile, 1801 (Science Museum, Londres). Coalbrookdale, en Angleterre, est un centre de la sidérurgie où l’on fond le fer au coke.', fig: 'h42-coalbrookdale.jpg', src: 'Domaine public, Wikimedia Commons',
            q: 'Décrivez ce que montre le tableau. Quelle activité est représentée ?',
            r: 'On voit, de nuit, de grandes flammes et une fumée épaisse qui s’élèvent de hauts-fourneaux et de bâtiments industriels, avec des cheminées, des chariots tirés par des chevaux et des ouvriers. Il s’agit de la sidérurgie : la production du fer (fonte) dans les forges de Coalbrookdale.' },
          { e: 'Document : Philip James de Loutherbourg, Coalbrookdale by Night (Coalbrookdale la nuit), huile sur toile, 1801 (Science Museum, Londres). Coalbrookdale, en Angleterre, est un centre de la sidérurgie où l’on fond le fer au coke.', fig: 'h42-coalbrookdale.jpg', src: 'Domaine public, Wikimedia Commons',
            q: 'Montrez que ce tableau témoigne des transformations des paysages par l’industrie et du regard porté sur elles.',
            r: 'Dès 1801, l’industrie transforme le paysage rural de la vallée : usines, hauts-fourneaux et cheminées remplacent les champs, l’air est envahi de fumée, l’activité ne s’arrête pas la nuit. Le peintre représente cette scène de façon spectaculaire : la lumière des flammes dans la nuit évoque à la fois la puissance fascinante de l’industrie et une vision presque infernale. Le tableau montre que les contemporains perçoivent l’industrialisation comme une rupture majeure, source de richesse mais aussi de nuisances pour l’environnement et les hommes.' }],
        ['Comprendre le rôle du chemin de fer.',
          { e: 'Document : Claude Monet, La Gare Saint-Lazare, huile sur toile, 1877 (musée d’Orsay, Paris).', fig: 'h42-gare-saint-lazare.jpg', src: 'Domaine public, Wikimedia Commons',
            q: 'Quel moyen de transport ce tableau représente-t-il ? Relevez deux éléments qui le montrent.',
            r: 'Le chemin de fer : on voit une locomotive à vapeur qui crache de la fumée, des voies ferrées, des quais et la grande halle de la gare avec sa charpente métallique et sa verrière.' },
          { e: 'Document : Claude Monet, La Gare Saint-Lazare, huile sur toile, 1877 (musée d’Orsay, Paris).', fig: 'h42-gare-saint-lazare.jpg', src: 'Domaine public, Wikimedia Commons',
            q: 'Expliquez pourquoi le chemin de fer est un élément essentiel de la révolution industrielle, en vous appuyant sur ce tableau.',
            r: 'Le chemin de fer est à la fois un produit et un moteur de l’industrialisation : sa construction consomme d’énormes quantités de charbon, de fer et d’acier, et emploie de nombreux ouvriers. Il transporte rapidement et à moindre coût les matières premières, les marchandises et les voyageurs, ce qui élargit les marchés et rapproche les villes et les campagnes. La gare, avec son architecture de fer et de verre, devient un symbole de la modernité urbaine, que Monet, peintre impressionniste, choisit de représenter à travers les effets de lumière et de vapeur. En France, le réseau se développe en étoile autour de Paris à partir des années 1840.' }],
        ['Mettre en relation industrialisation et urbanisation.',
          { e: 'Document : graphique de la population de Paris en 1801, 1851 et 1901 (recensements).', fig: 'h42-graph-paris.svg',
            q: 'D’après le graphique, combien d’habitants compte Paris en 1801 et en 1901 ? Par combien sa population a-t-elle été multipliée ?',
            r: 'Paris compte environ 0,55 million d’habitants (550 000) en 1801 et environ 2,7 millions en 1901 : sa population a été multipliée par 5 environ en un siècle.' },
          { e: 'Document : graphique de la population de Paris en 1801, 1851 et 1901 (recensements).', fig: 'h42-graph-paris.svg',
            q: 'Expliquez la forte croissance de la population de Paris au XIXe siècle et ses conséquences sur la ville.',
            r: 'La population de Paris est multipliée par 5 environ entre 1801 et 1901, surtout dans la seconde moitié du siècle. Cette croissance vient principalement de l’exode rural : des paysans pauvres quittent les campagnes pour trouver du travail dans les usines, les chantiers et les services de la capitale, reliée à toute la France par le chemin de fer. La ville se transforme : travaux d’Haussmann sous le Second Empire (larges avenues, égouts, parcs), annexion des communes voisines (1860), mais aussi quartiers ouvriers surpeuplés et insalubres, et banlieues industrielles en expansion.' }],
        ['Connaître la condition ouvrière au XIXe siècle.',
          { q: 'Citez trois aspects des conditions de vie et de travail des ouvriers au XIXe siècle.',
            r: 'Journées de travail très longues (souvent 12 à 15 heures), salaires faibles, travail des enfants et des femmes, absence de protection en cas d’accident, de maladie ou de vieillesse, logements insalubres et surpeuplés.' },
          { q: 'Qu’appelle-t-on la « question sociale » au XIXe siècle ? Présentez deux réponses qui lui sont apportées.',
            r: 'La question sociale désigne la misère de la classe ouvrière née de l’industrialisation : salaires bas, chômage lors des crises périodiques, conditions de travail dangereuses, travail des enfants, insalubrité. Plusieurs réponses apparaissent : les ouvriers s’organisent en syndicats et font grève (droit de grève en 1864, syndicats autorisés en 1884 en France) ; les socialistes, comme Karl Marx, veulent abolir le capitalisme ; des catholiques sociaux et certains patrons paternalistes construisent logements et écoles ; l’État vote les premières lois sociales (en 1841, interdiction du travail des enfants de moins de 8 ans dans les grandes usines ; en 1892, limitation de la durée du travail des enfants et des femmes).' }],
        ['Connaître les nouvelles idéologies politiques.',
          { q: 'Qui écrit le Manifeste du parti communiste, et en quelle année ?',
            r: 'Karl Marx et Friedrich Engels publient le Manifeste du parti communiste en 1848.' },
          { q: 'Expliquez ce que propose le socialisme et en quoi il s’oppose au libéralisme économique.',
            r: 'Le libéralisme défend la libre entreprise, la propriété privée et la liberté du marché, l’État devant intervenir le moins possible dans l’économie. Les socialistes estiment que ce système enrichit les patrons (la bourgeoisie) en exploitant les ouvriers (le prolétariat). Ils veulent une société plus égalitaire, où les moyens de production (usines, terres) appartiendraient à la collectivité. Pour Marx et Engels, la lutte des classes conduira à une révolution ouvrière ; d’autres socialistes, comme Jaurès plus tard en France, veulent y parvenir par des réformes et par le vote.' }],
        ['Connaître la révolution de 1848 et ses enjeux.',
          { q: 'Citez deux grandes mesures prises en France par la IIe République en 1848.',
            r: 'Le suffrage universel masculin, l’abolition de l’esclavage dans les colonies (décret du 27 avril 1848), la reconnaissance du droit au travail (ateliers nationaux), l’abolition de la peine de mort en matière politique.' },
          { q: 'Montrez que la révolution de 1848 fait évoluer en Europe l’idée de nationalité et celle du droit au travail.',
            r: 'En 1848, une vague de révolutions, le « printemps des peuples », touche une grande partie de l’Europe (France, États allemands, Empire d’Autriche, Italie). Des peuples dominés ou divisés (Hongrois, Italiens, Allemands, Tchèques) réclament des libertés et le droit de former une nation unie et indépendante : l’idée nationale progresse, même si ces mouvements sont réprimés. En France, la IIe République proclame le droit au travail et crée les ateliers nationaux pour les chômeurs ; leur fermeture provoque l’insurrection ouvrière de juin 1848, durement réprimée. La question sociale devient un enjeu politique.' }],
        ['Comprendre l’émigration européenne au XIXe siècle.',
          { q: 'Pourquoi des millions d’Irlandais émigrent-ils au milieu du XIXe siècle et vers quelle destination principale ?',
            r: 'À cause de la grande famine de 1845-1852, provoquée par une maladie de la pomme de terre, aliment de base des paysans irlandais, qui fait environ un million de morts. Plus d’un million d’Irlandais émigrent alors, principalement vers les États-Unis.' },
          { q: 'Expliquez pourquoi l’Europe devient au XIXe siècle un continent d’émigration.',
            r: 'La population européenne augmente fortement au XIXe siècle grâce au recul de la mortalité, alors que les campagnes ne peuvent pas nourrir et employer tout le monde. Les crises agricoles (famine irlandaise de 1845-1852), la pauvreté, le chômage lors des crises industrielles, mais aussi les persécutions politiques ou religieuses (juifs d’Europe de l’Est) poussent des millions de personnes au départ. Les pays neufs (États-Unis, Argentine, Brésil, Canada, Australie) attirent par leurs terres et leurs emplois ; les navires à vapeur rendent la traversée moins longue et moins chère. Des dizaines de millions d’Européens (Irlandais, Italiens, Allemands, Britanniques…) émigrent ainsi entre 1815 et 1914.' }],
        ['Mesurer l’évolution de la pensée scientifique au XIXe siècle.',
          { q: 'Quelle théorie Charles Darwin expose-t-il en 1859 ?',
            r: 'Dans De l’origine des espèces (1859), Charles Darwin expose la théorie de l’évolution des espèces par la sélection naturelle.' },
          { q: 'Montrez que la science se dégage au XIXe siècle d’une vision religieuse du monde.',
            r: 'Les savants expliquent le monde par l’observation, l’expérience et des lois naturelles. La géologie montre que la Terre est très ancienne ; Darwin explique la diversité des êtres vivants par l’évolution et la sélection naturelle, et non par une création divine de chaque espèce, ce qui provoque de vives polémiques avec les Églises. Pasteur découvre le rôle des microbes et met au point le vaccin contre la rage (1885). La science, qui améliore la santé et la vie quotidienne, devient pour beaucoup la source principale de la connaissance : on parle de scientisme et de foi dans le progrès.' }],
        ['Caractériser la bourgeoisie du XIXe siècle.',
          { q: 'Qui compose la bourgeoisie au XIXe siècle ?',
            r: 'La bourgeoisie rassemble les patrons de l’industrie, les banquiers, les grands négociants, mais aussi les professions libérales (médecins, avocats, notaires) et les hauts fonctionnaires. Elle vit de ses revenus, de ses capitaux ou d’un métier qualifié.' },
          { q: 'Montrez que la bourgeoisie devient le groupe dominant de la société du XIXe siècle, à partir de l’exemple d’une grande famille industrielle.',
            r: 'La bourgeoisie s’enrichit grâce à l’industrie, au commerce et à la banque. Les Schneider, maîtres de forges au Creusot à partir de 1836, en sont un exemple : ils dirigent une immense entreprise (sidérurgie, locomotives, armement), contrôlent la ville où ils construisent logements, écoles et églises pour leurs ouvriers (paternalisme), et Eugène Schneider devient président du Corps législatif sous le Second Empire. La bourgeoisie domine l’économie, occupe les postes politiques, impose ses valeurs (travail, épargne, famille, instruction) et son mode de vie (immeubles haussmanniens, domestiques).' }],
        ['Connaître les formes de l’organisation et de la contestation ouvrières.',
          { q: 'En quelles années les ouvriers français obtiennent-ils le droit de grève puis le droit de former des syndicats ?',
            r: 'Le droit de grève est reconnu en 1864 (loi Ollivier, sous le Second Empire) ; les syndicats sont autorisés en 1884 (loi Waldeck-Rousseau).' },
          { q: 'Montrez comment les ouvriers s’organisent pour défendre leurs intérêts dans la seconde moitié du XIXe siècle.',
            r: 'Les ouvriers créent d’abord des sociétés de secours mutuel pour s’entraider en cas de maladie ou d’accident. Après la reconnaissance du droit de grève (1864), les grèves se multiplient pour obtenir des hausses de salaires ou la réduction du temps de travail, parfois durement réprimées (Fourmies, 1er mai 1891). Les syndicats, autorisés en 1884, se regroupent dans la CGT en 1895. Des partis socialistes se forment et envoient des députés à la Chambre, comme Jean Jaurès. Le 1er mai devient une journée internationale de revendication ouvrière.' }],
      ],
    },
    {
      nom: 'Conquêtes et sociétés coloniales',
      synthese: `**La colonisation au XIXe siècle**

**Les conquêtes** : les puissances européennes se partagent l'Afrique et une partie de l'Asie, surtout à partir de 1880 (conférence de **Berlin, 1884-1885**). Le **Royaume-Uni** possède le premier empire colonial, la **France** le deuxième.
- L'empire colonial français : conquête de l'**Algérie** à partir de **1830** ; Afrique occidentale et équatoriale françaises (AOF, AEF), Madagascar, Indochine, protectorats de Tunisie (1881) et du Maroc (1912).

**Les motivations** : économiques (matières premières, débouchés), politiques (puissance, prestige après la défaite de 1870, points d'appui stratégiques), idéologiques (« mission civilisatrice », justification raciste : discours de **Jules Ferry** en 1885). Opposants : Clemenceau, une partie des socialistes.

**Les sociétés coloniales** : une société **inégalitaire** et ségrégative. Les **colons** européens détiennent les terres et le pouvoir ; les colonisés sont des **sujets** soumis au **code de l'indigénat** (en Algérie à partir de 1881, puis dans d'autres colonies), au travail forcé, à l'impôt. Quelques écoles, hôpitaux et infrastructures (routes, voies ferrées, ports) sont construits, d'abord au service de l'exploitation coloniale. Les résistances sont nombreuses (Abd el-Kader en Algérie, Samory Touré en Afrique de l'Ouest).

**L'abolition de l'esclavage** : abolie une première fois en 1794, rétablie en 1802, l'esclavage est aboli définitivement dans les colonies françaises le **27 avril 1848**, grâce notamment à **Victor Schœlcher**.`,
      definitions: `Colonisation : conquête, occupation et exploitation d'un territoire par un État étranger.
Colonie : territoire dominé et administré par une puissance étrangère.
Protectorat : territoire qui garde ses souverains mais dont la politique étrangère et l'administration sont contrôlées par une puissance coloniale.
Colon : Européen installé dans une colonie.
Indigène : terme employé à l'époque coloniale pour désigner les populations colonisées.
Code de l'indigénat : ensemble de règles et de sanctions spéciales imposées aux colonisés « sujets français ».
Mission civilisatrice : idée selon laquelle les Européens auraient le devoir d'apporter leur civilisation aux peuples colonisés.
Abolition : suppression d'une institution par la loi (abolition de l'esclavage).`,
      notions: [
        ['Localiser l’empire colonial français.',
          { e: 'Document : carte de l’empire colonial français en 1914 (tracé approximatif sur les frontières actuelles).', fig: 'h42-carte-empire-francais.svg',
            q: 'Sur quels continents se trouvent les principales colonies françaises en 1914 ? Citez trois territoires colonisés.',
            r: 'Elles se trouvent surtout en Afrique (Algérie, Tunisie, Maroc, Afrique occidentale et équatoriale française, Madagascar) et en Asie (Indochine : Vietnam, Laos, Cambodge actuels), ainsi qu’en Océanie (Nouvelle-Calédonie, Polynésie) et en Amérique (Antilles, Guyane).' },
          { e: 'Document : carte de l’empire colonial français en 1914 (tracé approximatif sur les frontières actuelles).', fig: 'h42-carte-empire-francais.svg',
            q: 'Décrivez l’étendue de l’empire colonial français en 1914 et expliquez pourquoi la France veut un tel empire.',
            r: 'En 1914, la France possède le deuxième empire colonial du monde après le Royaume-Uni, étendu surtout en Afrique du Nord, de l’Ouest et centrale, à Madagascar et en Indochine, avec aussi des îles en Océanie, dans l’océan Indien et en Amérique. La France veut un empire pour des raisons économiques (matières premières, produits agricoles, débouchés pour son industrie et ses capitaux), politiques et stratégiques (prestige national après la défaite de 1870 contre l’Allemagne, rivalité avec le Royaume-Uni, ports et escales pour la flotte) et idéologiques (la prétendue « mission civilisatrice »).' }],
        ['Connaître les justifications et les débats sur la colonisation.',
          { e: 'Document : « Il faut dire ouvertement qu’en effet les races supérieures ont un droit vis-à-vis des races inférieures […] parce qu’il y a un devoir pour elles. Elles ont le devoir de civiliser les races inférieures. » Jules Ferry, discours à la Chambre des députés, 28 juillet 1885.',
            q: 'Quel argument Jules Ferry utilise-t-il pour justifier la colonisation dans cet extrait ?',
            r: 'Il utilise un argument dit « humanitaire » et civilisateur, fondé sur une idée raciste : les « races supérieures » (les Européens) auraient le droit et le devoir de « civiliser » les « races inférieures » (les peuples colonisés).' },
          { e: 'Document : « Il faut dire ouvertement qu’en effet les races supérieures ont un droit vis-à-vis des races inférieures […] parce qu’il y a un devoir pour elles. Elles ont le devoir de civiliser les races inférieures. » Jules Ferry, discours à la Chambre des députés, 28 juillet 1885.',
            q: 'Replacez ce discours dans son contexte et montrez que la colonisation fait débat à l’époque.',
            r: 'En 1885, Jules Ferry, républicain partisan de la colonisation, défend devant les députés sa politique d’expansion (Tunisie, Tonkin). Il avance trois arguments : économique (débouchés pour l’industrie), politique (puissance et rang de la France) et « humanitaire », fondé sur la hiérarchie des races, idée raciste partagée par beaucoup à l’époque. Le 30 juillet, Georges Clemenceau lui répond en dénonçant cette prétendue supériorité, qui sert à justifier la violence et l’exploitation, et préfère que la France se concentre sur la revanche contre l’Allemagne. La colonisation fait donc débat, même si l’opinion y devient majoritairement favorable à la fin du siècle.' }],
        ['Analyser une image de propagande coloniale.',
          { e: 'Document : une du Supplément illustré du Petit Journal, 19 novembre 1911 : « La France va pouvoir porter librement au Maroc la civilisation, la richesse et la paix ». Une femme coiffée d’un casque, vêtue de bleu, blanc et rouge, avance au-dessus de Marocains et répand des pièces d’or avec une corne d’abondance.', fig: 'h42-petit-journal-maroc.jpg', src: 'Domaine public, Wikimedia Commons',
            q: 'Qui la femme représente-t-elle ? Que reçoivent les Marocains selon cette image ?',
            r: 'La femme représente la France (Marianne), reconnaissable aux couleurs bleu, blanc, rouge. Selon l’image, les Marocains reçoivent la richesse (les pièces d’or de la corne d’abondance), la civilisation et la paix, comme l’indique la légende.' },
          { e: 'Document : une du Supplément illustré du Petit Journal, 19 novembre 1911 : « La France va pouvoir porter librement au Maroc la civilisation, la richesse et la paix ». Une femme coiffée d’un casque, vêtue de bleu, blanc et rouge, avance au-dessus de Marocains et répand des pièces d’or avec une corne d’abondance.', fig: 'h42-petit-journal-maroc.jpg', src: 'Domaine public, Wikimedia Commons',
            q: 'Montrez que ce document est une image de propagande coloniale. Que cache-t-elle de la réalité de la colonisation ?',
            r: 'L’image présente la France comme une figure lumineuse et bienveillante, placée au-dessus des Marocains, montrés à genoux ou en position inférieure, en train de recevoir ses bienfaits : elle met en scène la « mission civilisatrice » et la supériorité supposée des Européens. Publiée dans un journal populaire tiré à près d’un million d’exemplaires, elle vise à rallier l’opinion à la conquête du Maroc, qui devient protectorat français en 1912. Elle cache la réalité : conquête militaire, résistances réprimées, terres confisquées au profit des colons, inégalités et exploitation des populations colonisées.' }],
        ['Décrire le fonctionnement d’une société coloniale.',
          { q: 'Qu’est-ce que le code de l’indigénat ?',
            r: 'C’est un ensemble de règles et de sanctions spéciales (amendes, prison, travail forcé) appliquées aux colonisés, « sujets » et non citoyens français, sans jugement par un tribunal ordinaire. Il est mis en place en Algérie en 1881 puis étendu à d’autres colonies.' },
          { q: 'Montrez que la société coloniale est profondément inégalitaire.',
            r: 'Dans les colonies, les colons européens détiennent le pouvoir politique et économique, les meilleures terres (souvent confisquées) et les emplois qualifiés ; ils sont citoyens. La grande majorité des colonisés sont des « sujets » : ils n’ont pas les mêmes droits politiques, sont soumis au code de l’indigénat, à l’impôt, parfois au travail forcé, et touchent des salaires très inférieurs. Les quartiers européens et « indigènes » sont souvent séparés. Seule une petite minorité de colonisés accède à l’école française. Les infrastructures (ports, voies ferrées) servent d’abord à exploiter les ressources au profit de la métropole.' }],
        ['Connaître les résistances à la colonisation.',
          { q: 'Qui est Abd el-Kader ?',
            r: 'Abd el-Kader est un chef religieux et politique algérien qui mène la résistance contre la conquête française de l’Algérie de 1832 à 1847, date à laquelle il se rend.' },
          { q: 'Montrez que la conquête coloniale s’est heurtée à des résistances et qu’elle s’est faite par la violence.',
            r: 'La conquête de l’Algérie, commencée en 1830, dure des décennies : l’émir Abd el-Kader résiste jusqu’en 1847, puis la Kabylie se soulève en 1871. En Afrique de l’Ouest, Samory Touré combat les Français jusqu’en 1898 ; à Madagascar, une insurrection éclate après la conquête de 1895. Ces résistances sont écrasées par une armée mieux équipée (fusils modernes, artillerie) : massacres, destructions de villages et de récoltes, déplacements de populations. La colonisation est donc d’abord une domination imposée par la force.' }],
        ['Connaître les étapes de l’abolition de l’esclavage.',
          { e: 'Document : frise « Le long chemin de l’abolition de l’esclavage dans les colonies françaises ».', fig: 'h42-frise-esclavage.svg',
            q: 'D’après la frise, combien de fois l’esclavage a-t-il été aboli dans les colonies françaises ? Donnez les dates.',
            r: 'Il a été aboli deux fois : en 1794 par la Convention, puis, après son rétablissement par Bonaparte en 1802, définitivement en 1848.' },
          { e: 'Document : frise « Le long chemin de l’abolition de l’esclavage dans les colonies françaises ».', fig: 'h42-frise-esclavage.svg',
            q: 'Expliquez pourquoi l’abolition définitive de l’esclavage a été si longue à obtenir, en vous appuyant sur la frise.',
            r: 'Dès 1788, des abolitionnistes (Société des amis des Noirs) dénoncent l’esclavage au nom des droits naturels. La révolte des esclaves de Saint-Domingue (1791) pousse la Convention à abolir l’esclavage en 1794. Mais les colons et les négociants défendent des profits considérables : Bonaparte rétablit l’esclavage en 1802, et la répression en Guadeloupe et à Saint-Domingue n’empêche pas l’indépendance d’Haïti (1804). Il faut attendre la révolution de 1848 et l’action de Victor Schœlcher pour que la IIe République abolisse définitivement l’esclavage (décret du 27 avril 1848), avec une indemnisation versée aux propriétaires, pas aux anciens esclaves.' }],
        ['Comprendre les conséquences de la colonisation pour les métropoles et les colonisés.',
          { q: 'Que la métropole tire-t-elle de ses colonies ? Donnez deux exemples.',
            r: 'Des matières premières et des produits agricoles (arachide, coton, caoutchouc, vin, phosphates, bois), des débouchés pour ses produits industriels et ses capitaux, ainsi que des soldats (tirailleurs) et du prestige.' },
          { q: 'Expliquez pourquoi la colonisation transforme profondément les sociétés colonisées.',
            r: 'Les sociétés colonisées perdent leur souveraineté politique : les États et chefferies sont soumis ou supprimés, les frontières sont tracées par les Européens. Leur économie est réorientée vers les besoins de la métropole (cultures d’exportation au détriment des cultures vivrières, mines), ce qui fragilise les paysanneries. Les terres sont souvent confisquées au profit des colons. Des écoles, des missions religieuses et des hôpitaux diffusent la langue et certaines pratiques européennes auprès d’une minorité, qui formera plus tard une partie des élites. Ces transformations, imposées dans l’inégalité, nourriront les revendications d’indépendance au XXe siècle.' }],
        ['Situer le partage colonial du monde.',
          { q: 'Quelle conférence organise en 1884-1885 les règles du partage de l’Afrique entre les puissances européennes ?',
            r: 'La conférence de Berlin (novembre 1884 à février 1885).' },
          { q: 'Montrez que la colonisation de l’Afrique s’accélère à la fin du XIXe siècle et qu’elle provoque des rivalités entre Européens.',
            r: 'Jusqu’aux années 1870, les Européens occupent surtout les côtes africaines (sauf l’Algérie). À partir des années 1880, c’est la « course au clocher » : la conférence de Berlin (1884-1885) fixe des règles de partage, et en 1914 presque toute l’Afrique est colonisée (seuls l’Éthiopie et le Liberia restent indépendants). Les puissances s’affrontent pour les territoires : crise de Fachoda (1898) entre Français et Britanniques au Soudan, crises marocaines entre la France et l’Allemagne (1905 et 1911). Ces rivalités coloniales contribuent aux tensions qui précèdent la Première Guerre mondiale.' }],
        ['Comprendre comment évolue la connaissance du monde au XIXe siècle.',
          { q: 'Citez deux explorateurs européens de l’Afrique au XIXe siècle.',
            r: 'David Livingstone (qui explore notamment le Zambèze et voit les chutes Victoria en 1855), Henry Morton Stanley (qui descend le fleuve Congo en 1877) et Pierre Savorgnan de Brazza (qui explore le bassin du Congo pour la France ; la ville de Brazzaville porte son nom).' },
          { q: 'Montrez que les explorations du XIXe siècle font progresser la connaissance du monde, mais qu’elles préparent aussi la colonisation.',
            r: 'Au XIXe siècle, l’intérieur de l’Afrique est encore mal connu des Européens. Des explorateurs, souvent soutenus par des sociétés de géographie, remontent les grands fleuves (Niger, Nil, Congo, Zambèze), dressent des cartes, décrivent les milieux et les sociétés. Mais ces voyages servent aussi des intérêts politiques et économiques : Brazza signe des traités avec des chefs africains qui placent des territoires sous protection française, Stanley travaille pour le roi des Belges Léopold II. La connaissance géographique devient un instrument de la conquête.' }],
        ['Étudier un exemple de société coloniale : l’Algérie.',
          { q: 'Quand commence la conquête de l’Algérie par la France ?',
            r: 'La conquête de l’Algérie commence en 1830, avec la prise d’Alger, sous le roi Charles X.' },
          { q: 'Montrez que l’Algérie devient une colonie de peuplement aux statuts très inégaux.',
            r: 'Après une longue conquête, l’Algérie est divisée en départements français (1848) et attire des colons venus de France, d’Espagne, d’Italie ou de Malte, qui reçoivent des terres souvent confisquées aux Algériens. Les colons européens sont citoyens et votent ; les Juifs d’Algérie deviennent citoyens français par le décret Crémieux (1870). En revanche, la grande majorité des Algériens musulmans restent des « sujets » soumis au code de l’indigénat (1881), sans droits politiques, et beaucoup sont repoussés vers les terres les plus pauvres. C’est une société coloniale fondée sur l’inégalité des statuts.' }],
        ['Relier industrialisation et colonisation.',
          { q: 'Pourquoi les pays industrialisés recherchent-ils des colonies ? Donnez une raison économique.',
            r: 'Pour se procurer des matières premières (coton, caoutchouc, minerais) nécessaires à leurs industries et trouver des débouchés pour vendre leurs produits et placer leurs capitaux.' },
          { q: 'Expliquez en quoi la révolution industrielle donne aux Européens les moyens et les raisons de dominer le monde au XIXe siècle.',
            r: 'Les raisons : les industries européennes ont besoin de matières premières (coton, caoutchouc, minerais, pétrole) et de nouveaux marchés pour écouler leur production, et les banques cherchent à placer leurs capitaux. Les moyens : grâce à l’industrie, les Européens disposent de navires à vapeur, de chemins de fer, du télégraphe, de médicaments comme la quinine contre le paludisme, et surtout d’armes modernes (fusils à répétition, mitrailleuses, canons) qui leur donnent une écrasante supériorité militaire. L’industrialisation est donc à la fois une cause et un instrument de la colonisation.' }],
      ],
    },
  ],
};

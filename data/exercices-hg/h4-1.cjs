// Histoire 4e · Thème 1 · Le XVIIIe siècle. Expansions, Lumières et révolutions
const pt = (lon, lat, num, label, pos) => ({ lon, lat, num, label, pos });

module.exports = {
  discipline: 'histoire', classe: '4e',
  thematique: 'Le XVIIIe siècle. Expansions, Lumières et révolutions',
  figures(L) {
    L.carte({ nom: 'h41-carte-commerce-triangulaire.svg', titre: 'Le commerce triangulaire au XVIIIe siècle (schéma des trajets)', etendue: [[-92, -2], [22, 54]], largeur: 680, contourPays: false,
      points: [pt(-1.55, 47.22, null, 'Nantes', 'd'), pt(-0.58, 44.84, null, 'Bordeaux', 'd'), pt(-17.40, 14.67, null, 'Gorée', 'g'), pt(2.09, 6.36, null, 'Ouidah', 'd'), pt(-72.2, 19.76, null, 'Saint-Domingue', 'b')],
      fleches: [
        { de: [-5, 45.5], vers: [1.2, 5.2], label: '1', couleur: '#2563eb', courbe: 0.8 },
        { de: [-2, 5], vers: [-68, 17], label: '2', couleur: '#dc2626', courbe: -0.12 },
        { de: [-70, 23], vers: [-6, 46.5], label: '3', couleur: '#16a34a', courbe: -0.18 },
      ],
      textes: [{ lon: 12, lat: 20, texte: 'AFRIQUE', gras: true, taille: 14 }, { lon: 8, lat: 50, texte: 'EUROPE', gras: true, taille: 14 }, { lon: -84, lat: 36, texte: 'AMÉRIQUE', gras: true, taille: 14 }, { lon: -40, lat: 30, texte: 'Océan Atlantique', italique: true, taille: 13 }],
      source: 'Fond de carte : Natural Earth (côtes actuelles)' });
    L.frise({ nom: 'h41-frise-revolution.svg', titre: 'De la Révolution à l’Empire (1789-1815)', debut: 1788, fin: 1816, pas: 2,
      evenements: [
        { date: 1789.35, texte: 'Mai 1789\nÉtats généraux', haut: true, niveau: 1, ancre: 'end' }, { date: 1789.54, texte: '14 juillet 1789\nPrise de la Bastille', haut: false, niveau: 1, ancre: 'start' },
        { date: 1792.72, texte: 'Septembre 1792\nRépublique', haut: true, niveau: 2 }, { date: 1793.05, texte: 'Janvier 1793 Exécution de Louis XVI', haut: false, niveau: 2, ancre: 'start' },
        { date: 1799.85, texte: 'Novembre 1799\nCoup d’État de Bonaparte', haut: true, niveau: 1 }, { date: 1804.92, texte: 'Décembre 1804\nSacre de Napoléon Ier', haut: false, niveau: 1 },
        { date: 1815.46, texte: 'Juin 1815\nWaterloo', haut: true, niveau: 1, ancre: 'end' },
      ],
      periodes: [{ de: 1791.7, a: 1792.7, texte: 'Monarchie constitutionnelle', couleur: '#7c3aed', rang: 1 }, { de: 1792.7, a: 1804.4, texte: 'Première République', couleur: '#2563eb', rang: 0 }, { de: 1804.4, a: 1815.5, texte: 'Premier Empire', couleur: '#d97706', rang: 1 }],
      format: (a) => String(a) });
  },
  sousThemes: [
    {
      nom: 'Bourgeoisies marchandes, négoces internationaux, traites négrières et esclavage au XVIIIe siècle',
      synthese: `**Le grand commerce atlantique au XVIIIe siècle**

**Les ports de la façade atlantique** (Nantes, Bordeaux, La Rochelle, Le Havre) s'enrichissent grâce au commerce avec les colonies. Les **négociants** (armateurs, marchands) forment une riche **bourgeoisie marchande** qui fait construire de beaux hôtels particuliers.

**Les colonies** : la France possède notamment Saint-Domingue (actuelle Haïti), la Martinique, la Guadeloupe, la Guyane, l'île Bourbon (La Réunion). Saint-Domingue est la plus riche colonie du monde à la fin du siècle. L'**économie de plantation** produit sucre, café, coton, indigo, vendus en Europe.

**Le commerce triangulaire** : 1) des navires partent d'Europe avec des marchandises (tissus, armes, alcool, objets de verre) ; 2) en Afrique, ils les échangent contre des captifs, déportés à travers l'Atlantique (la « traversée du milieu ») ; 3) aux Amériques, les captifs sont vendus comme esclaves et les navires reviennent chargés de produits coloniaux.

**La traite atlantique** déporte environ **12,5 millions** d'Africains entre le XVIe et le XIXe siècle, dont plus de la moitié au XVIIIe siècle. Elle s'appuie sur des **traites africaines** (captifs fournis par des royaumes africains). Les esclaves sont régis en France par le **Code noir (1685)** ; ils résistent (fuite ou **marronnage**, révoltes).

**Les premières contestations** : des philosophes et des sociétés abolitionnistes (britanniques, puis la Société des amis des Noirs en 1788) dénoncent la traite.`,
      definitions: `Négociant : grand marchand qui pratique le commerce international.
Armateur : propriétaire qui équipe un navire pour une expédition commerciale.
Traite : commerce d'êtres humains réduits en esclavage.
Commerce triangulaire : circuit commercial Europe, Afrique, Amériques, Europe.
Esclave : personne privée de liberté, considérée comme un bien qui peut être vendu.
Plantation : grande exploitation agricole coloniale spécialisée (sucre, café, coton), où travaillent des esclaves.
Code noir : ordonnance de 1685 qui fixe le statut des esclaves dans les colonies françaises.
Marronnage : fuite des esclaves hors des plantations.
Abolitionniste : personne qui lutte pour la fin de la traite ou de l'esclavage.`,
      notions: [
        ['Décrire le fonctionnement du commerce triangulaire.',
          { e: 'Document : carte schématique du commerce triangulaire au XVIIIe siècle (trajets 1, 2 et 3).', fig: 'h41-carte-commerce-triangulaire.svg',
            q: 'Pour chacun des trajets 1, 2 et 3, indiquez ce que transportent les navires.',
            r: 'Trajet 1 (Europe vers Afrique) : des marchandises de traite, tissus, armes, alcool, objets en métal et en verre. Trajet 2 (Afrique vers Amériques) : des captifs africains, réduits en esclavage. Trajet 3 (Amériques vers Europe) : des produits coloniaux, sucre, café, coton, indigo, cacao.' },
          { e: 'Document : carte schématique du commerce triangulaire au XVIIIe siècle (trajets 1, 2 et 3).', fig: 'h41-carte-commerce-triangulaire.svg',
            q: 'Expliquez pourquoi le commerce triangulaire enrichit les ports comme Nantes ou Bordeaux.',
            r: 'Les armateurs et négociants de Nantes et de Bordeaux financent des expéditions qui leur rapportent de gros bénéfices à chaque étape : les marchandises européennes sont échangées contre des captifs en Afrique, les captifs sont vendus très cher aux planteurs des Antilles, et les produits coloniaux rapportés (sucre, café) sont revendus en France et dans toute l’Europe. Ce commerce fait vivre aussi les chantiers navals, les raffineries de sucre, les fabriques de tissus (indiennes) et la banque. Les négociants enrichis font construire des hôtels particuliers, comme sur l’île Feydeau à Nantes ou le long des quais de Bordeaux.' }],
        ['Connaître l’ampleur de la traite atlantique.',
          { q: 'Combien d’Africains environ ont été déportés par la traite atlantique entre le XVIe et le XIXe siècle ? Quel siècle en concentre le plus ?',
            r: 'Environ 12,5 millions d’Africains ont été déportés vers les Amériques par la traite atlantique ; plus de la moitié l’ont été au XVIIIe siècle.' },
          { q: 'Distinguez traite atlantique et traites africaines, et expliquez le lien entre les deux.',
            r: 'La traite atlantique est le commerce des captifs africains organisé par les Européens à travers l’Atlantique vers les colonies d’Amérique. Elle s’appuie sur des traites africaines : des royaumes et des marchands africains (royaume du Dahomey, par exemple) capturent des personnes lors de guerres ou de razzias et les vendent aux négriers européens sur la côte contre des marchandises. Il existait aussi d’autres traites, orientales, vers le monde musulman. La demande européenne a considérablement accru les traites africaines au XVIIIe siècle.' }],
        ['Analyser un document sur les conditions de la traversée.',
          { e: 'Document : plan du navire négrier britannique Brookes, publié par des militants britanniques opposés à la traite en 1788-1789. Il montre comment plusieurs centaines de captifs sont entassés dans les cales.', fig: 'h41-brookes.jpg', src: 'Domaine public, Wikimedia Commons',
            q: 'Décrivez la manière dont les captifs sont disposés dans le navire.',
            r: 'Les captifs sont allongés côte à côte, serrés les uns contre les autres, sur plusieurs niveaux et sur toute la surface des ponts inférieurs, sans place pour bouger. Ils sont traités comme une cargaison.' },
          { e: 'Document : plan du navire négrier britannique Brookes, publié par des militants britanniques opposés à la traite en 1788-1789. Il montre comment plusieurs centaines de captifs sont entassés dans les cales.', fig: 'h41-brookes.jpg', src: 'Domaine public, Wikimedia Commons',
            q: 'Qui a publié ce document et dans quel but ? En quoi est-il efficace ?',
            r: 'Ce plan a été publié par des abolitionnistes britanniques à la fin des années 1780, pour faire interdire la traite. Il est très efficace : sous l’apparence neutre d’un plan technique, il montre de façon frappante l’entassement inhumain des captifs, qui provoquait une mortalité importante pendant la traversée de l’Atlantique. Diffusé en grand nombre en Grande-Bretagne, en France et aux États-Unis, il a marqué l’opinion publique. C’est donc un document militant, au service d’une cause.' }],
        ['Connaître l’économie de plantation et la place de Saint-Domingue.',
          { q: 'Quels produits les plantations des Antilles françaises fournissent-elles à l’Europe au XVIIIe siècle ?',
            r: 'Principalement le sucre de canne, puis le café, le coton, l’indigo et le cacao.' },
          { q: 'Montrez que Saint-Domingue est une colonie de plantation fondée sur l’esclavage.',
            r: 'À la fin du XVIIIe siècle, Saint-Domingue (actuelle Haïti) est la colonie la plus riche du monde : elle produit une grande partie du sucre et du café consommés en Europe. Cette richesse repose sur le travail forcé d’environ 500 000 esclaves en 1789, soit près de 90 % de la population, face à quelques dizaines de milliers de colons blancs et de libres de couleur. Les esclaves travaillent dans des conditions très dures, sous la menace de châtiments, ce qui entraîne une forte mortalité ; les planteurs font sans cesse venir de nouveaux captifs par la traite.' }],
        ['Connaître le statut des esclaves et leurs résistances.',
          { q: 'Qu’est-ce que le Code noir ?',
            r: 'Le Code noir est une ordonnance de Louis XIV (1685) qui réglemente l’esclavage dans les colonies françaises : il définit l’esclave comme un bien meuble, qui peut être vendu, et fixe les châtiments.' },
          { q: 'Comment les esclaves résistent-ils à leur condition ? Donnez plusieurs formes de résistance.',
            r: 'Les esclaves résistent de multiples façons : au quotidien (travail ralenti, sabotage, conservation de leurs croyances, de leurs chants et de leurs langues, naissance de cultures créoles), par la fuite (marronnage : les esclaves « marrons » se réfugient dans les montagnes ou les forêts et y forment des communautés) et par des révoltes armées. La plus importante éclate à Saint-Domingue en août 1791 ; elle conduit à l’abolition de l’esclavage dans la colonie (1793), puis à l’indépendance d’Haïti en 1804.' }],
        ['Comprendre l’essor de la bourgeoisie marchande.',
          { q: 'Qui sont les négociants des ports atlantiques au XVIIIe siècle ?',
            r: 'Ce sont de grands marchands et armateurs bourgeois qui financent et organisent le commerce international, notamment avec les colonies et la traite, dans des ports comme Nantes, Bordeaux, La Rochelle ou Le Havre.' },
          { q: 'Expliquez pourquoi la bourgeoisie marchande, riche et instruite, se sent mal reconnue dans la société d’ordres.',
            r: 'Au XVIIIe siècle, les négociants accumulent de grandes fortunes, s’instruisent, lisent les philosophes et fréquentent les loges maçonniques et les académies. Pourtant, ils appartiennent au tiers état : ils paient l’impôt alors que la noblesse et le clergé ont des privilèges, et les plus hautes charges de l’État et de l’armée leur sont souvent fermées. Certains achètent des charges anoblissantes, mais beaucoup réclament une société fondée sur le mérite et l’égalité devant la loi. Cette frustration explique leur rôle dans la Révolution de 1789.' }],
        ['Connaître les premières dénonciations de la traite et de l’esclavage.',
          { q: 'Quelle société française, fondée en 1788, lutte contre la traite ?',
            r: 'La Société des amis des Noirs, fondée à Paris en 1788 par Brissot, avec notamment Condorcet, demande l’abolition de la traite, puis progressivement de l’esclavage.' },
          { q: 'Montrez que la traite et l’esclavage commencent à être contestés à la fin du XVIIIe siècle, mais que leur abolition se heurte à de fortes résistances.',
            r: 'Au nom des Lumières, des philosophes (Montesquieu ironiquement dans De l’esprit des lois, Voltaire dans Candide, l’abbé Raynal) dénoncent l’esclavage, contraire aux droits naturels. Des sociétés abolitionnistes se forment en Grande-Bretagne (1787) et en France (Société des amis des Noirs, 1788). Mais les colons, les armateurs et les négociants défendent un commerce qui les enrichit. La Convention abolit l’esclavage en 1794, sous la pression de la révolte de Saint-Domingue, mais Bonaparte le rétablit en 1802. L’abolition définitive n’intervient en France qu’en 1848.' }],
        ['Relier commerce colonial et consommation européenne.',
          { q: 'Citez deux produits coloniaux dont la consommation se répand en Europe au XVIIIe siècle.',
            r: 'Le sucre, le café, le cacao (chocolat), le tabac ; on peut aussi citer les tissus de coton imprimés (indiennes).' },
          { q: 'Expliquez le lien entre l’essor de la consommation en Europe et le développement de l’esclavage aux Amériques.',
            r: 'Au XVIIIe siècle, le sucre, le café et le chocolat, autrefois des produits de luxe, sont de plus en plus consommés en Europe, d’abord par les élites, puis dans les villes (cafés, confiseries). Pour répondre à cette demande croissante, les planteurs agrandissent les plantations des Antilles et d’Amérique, qui exigent une main-d’œuvre nombreuse. Ils font donc venir toujours plus de captifs africains par la traite. La consommation européenne et les profits des négociants reposent ainsi sur l’esclavage.' }],
      ],
    },
    {
      nom: 'L’Europe des Lumières : circulation des idées, despotisme éclairé et contestation de l’absolutisme',
      synthese: `**L'Europe des Lumières (XVIIIe siècle)**

**Les Lumières** : des philosophes veulent éclairer les hommes par la **raison** et combattre l'ignorance, les superstitions, l'intolérance et l'arbitraire.
- **Montesquieu**, *De l'esprit des lois* (1748) : **séparation des pouvoirs** (législatif, exécutif, judiciaire) pour éviter le despotisme.
- **Voltaire** : combat pour la **tolérance** religieuse (affaire Calas, 1762) et la liberté d'expression.
- **Rousseau**, *Du contrat social* (1762) : la **souveraineté appartient au peuple**.
- **Diderot et d'Alembert** dirigent l'**Encyclopédie** (1751-1772), qui rassemble les connaissances et diffuse les idées nouvelles.

**L'esprit scientifique** : observation, expérience (Buffon, Lavoisier) ; voyages d'exploration (Bougainville, Cook).

**La diffusion des idées** : livres (souvent censurés et imprimés à l'étranger), journaux, **salons** tenus par des femmes (Mme Geoffrin), cafés, académies, loges maçonniques. Une **opinion publique** apparaît. Les femmes participent à ces échanges (Émilie du Châtelet, savante).

**Le despotisme éclairé** : certains souverains, comme **Frédéric II de Prusse** et **Catherine II de Russie**, correspondent avec les philosophes et font des réformes, sans renoncer au pouvoir absolu.

**La contestation de l'absolutisme** : en Grande-Bretagne, monarchie parlementaire ; en Amérique, les colonies anglaises proclament leur indépendance (**4 juillet 1776**) et se donnent une Constitution (1787).`,
      definitions: `Lumières : mouvement intellectuel européen du XVIIIe siècle qui défend la raison, la liberté, la tolérance.
Philosophe : au XVIIIe siècle, homme de lettres qui met la raison au service de la critique de la société.
Séparation des pouvoirs : principe selon lequel les pouvoirs législatif, exécutif et judiciaire sont confiés à des personnes différentes.
Tolérance : respect des opinions et des croyances des autres.
Souveraineté : autorité suprême, le droit de décider en dernier ressort.
Salon : réunion mondaine où l'on discute de littérature, de sciences et de politique.
Despotisme éclairé : régime d'un souverain absolu qui s'inspire de certaines idées des Lumières pour réformer.
Opinion publique : avis d'un public qui lit, discute et juge les affaires publiques.`,
      notions: [
        ['Associer les philosophes des Lumières à leurs idées.',
          { q: 'Associez chaque philosophe à son idée principale : Montesquieu, Voltaire, Rousseau.',
            r: 'Montesquieu : la séparation des pouvoirs (De l’esprit des lois, 1748). Voltaire : la tolérance religieuse et la liberté d’expression. Rousseau : la souveraineté du peuple (Du contrat social, 1762).' },
          { q: 'Expliquez en quoi les idées de Montesquieu et de Rousseau remettent en cause la monarchie absolue.',
            r: 'Dans la monarchie absolue, le roi concentre tous les pouvoirs et les tient de Dieu. Montesquieu affirme que pour éviter le despotisme, il faut séparer les pouvoirs : faire les lois (législatif), les appliquer (exécutif) et juger (judiciaire) doivent être confiés à des organes différents, qui se limitent mutuellement. Rousseau affirme que la souveraineté appartient au peuple et que la loi doit exprimer la volonté générale : le pouvoir ne vient plus de Dieu mais des citoyens. Ces deux idées sapent les fondements de l’absolutisme de droit divin.' }],
        ['Connaître l’Encyclopédie.',
          { q: 'Qui dirige l’Encyclopédie et quel est son but ?',
            r: 'Diderot et d’Alembert dirigent l’Encyclopédie, publiée de 1751 à 1772. Son but est de rassembler toutes les connaissances de l’époque (sciences, techniques, arts, métiers) et de les diffuser pour éclairer les lecteurs.' },
          { q: 'Pourquoi l’Encyclopédie est-elle à la fois une œuvre de savoir et une œuvre de combat ?',
            r: 'C’est une œuvre de savoir : en 17 volumes de textes et 11 volumes de planches, avec plus de 150 collaborateurs, elle décrit les sciences, les techniques et les métiers, valorisant le travail et le progrès. C’est aussi une œuvre de combat : à travers certains articles et les renvois d’un article à l’autre, elle critique l’intolérance, la superstition, l’arbitraire et certains privilèges. Elle est condamnée par le pape et interdite par le pouvoir royal en 1759, mais sa publication se poursuit, en partie clandestinement, grâce à des protecteurs.' }],
        ['Identifier les lieux de diffusion des idées des Lumières.',
          { e: 'Document : Anicet-Charles-Gabriel Lemonnier, Lecture de la tragédie de Voltaire « L’Orphelin de la Chine » dans le salon de Madame Geoffrin en 1755, huile sur toile, 1812 (château de Malmaison).', fig: 'h41-salon-geoffrin.jpg', src: 'Domaine public, Wikimedia Commons',
            q: 'Que représente ce tableau ? Citez deux autres lieux où circulent les idées des Lumières.',
            r: 'Il représente un salon parisien, celui de Madame Geoffrin, où des hommes et des femmes de la bonne société, écrivains, savants et artistes écoutent la lecture d’une œuvre de Voltaire, dont le buste est placé au centre. Les idées circulent aussi dans les cafés, les académies, les loges maçonniques, par les livres et les journaux.' },
          { e: 'Document : Anicet-Charles-Gabriel Lemonnier, Lecture de la tragédie de Voltaire « L’Orphelin de la Chine » dans le salon de Madame Geoffrin en 1755, huile sur toile, 1812 (château de Malmaison).', fig: 'h41-salon-geoffrin.jpg', src: 'Domaine public, Wikimedia Commons',
            q: 'Quel rôle jouent les salons dans la diffusion des Lumières ? Quelle précaution faut-il prendre en analysant ce tableau ?',
            r: 'Les salons, souvent tenus par des femmes (Mme Geoffrin, Mme du Deffand), réunissent nobles, bourgeois, philosophes, savants et artistes : on y lit des œuvres, on y débat librement de sciences, de politique et de religion ; ils contribuent à la naissance d’une opinion publique éclairée. Mais ce tableau est peint en 1812, plus de cinquante ans après la scène, à l’époque de l’Empire : c’est une reconstitution idéalisée, qui réunit des personnages célèbres qui n’ont sans doute jamais été présents ensemble. Il montre une mémoire des Lumières plus qu’un témoignage direct.' }],
        ['Comprendre le combat pour la tolérance.',
          { q: 'Pourquoi Voltaire s’engage-t-il dans l’affaire Calas ?',
            r: 'Jean Calas, un protestant de Toulouse, est accusé d’avoir tué son fils qui voulait se convertir au catholicisme ; il est condamné et exécuté en 1762. Voltaire, convaincu de son innocence et de l’intolérance des juges, mène campagne et obtient sa réhabilitation en 1765.' },
          { q: 'Montrez, à partir de l’exemple de l’affaire Calas, comment Voltaire utilise l’opinion publique pour défendre la tolérance.',
            r: 'Voltaire voit dans l’exécution de Jean Calas (1762) le fruit du fanatisme religieux contre les protestants. Il publie des lettres, des mémoires et le Traité sur la tolérance (1763), mobilise ses relations en France et en Europe et fait de l’affaire un débat public. Sous la pression de l’opinion, le jugement est révisé et Calas est réhabilité en 1765. Voltaire montre ainsi le pouvoir nouveau de l’opinion publique face à la justice et à l’Église, au service de la tolérance et de la liberté de conscience.' }],
        ['Définir le despotisme éclairé.',
          { q: 'Citez deux souverains du despotisme éclairé.',
            r: 'Frédéric II de Prusse et Catherine II de Russie (on peut aussi citer Joseph II d’Autriche).' },
          { q: 'En quoi le « despotisme éclairé » est-il une contradiction ?',
            r: 'Des souverains comme Frédéric II ou Catherine II correspondent avec les philosophes (Voltaire, Diderot), les invitent à leur cour et réalisent des réformes inspirées des Lumières : tolérance religieuse, modernisation de l’administration, de l’enseignement, recul de la torture. Mais ils restent des monarques absolus : ils refusent la séparation des pouvoirs et la souveraineté du peuple, et maintiennent le servage en Russie. Ils utilisent les Lumières pour moderniser et renforcer leur État, pas pour partager le pouvoir.' }],
        ['Connaître la révolution américaine.',
          { q: 'Quand les colonies anglaises d’Amérique proclament-elles leur indépendance ?',
            r: 'Les treize colonies anglaises d’Amérique du Nord proclament leur indépendance le 4 juillet 1776 (Déclaration d’indépendance rédigée principalement par Thomas Jefferson).' },
          { q: 'Montrez que la révolution américaine met en pratique des idées des Lumières.',
            r: 'La Déclaration d’indépendance (1776) affirme que tous les hommes sont créés égaux et possèdent des droits naturels (la vie, la liberté, la recherche du bonheur), et que les gouvernements tirent leur pouvoir du consentement des gouvernés : c’est la souveraineté du peuple. La Constitution de 1787 organise une république fédérale fondée sur la séparation des pouvoirs (Congrès, président, Cour suprême), comme le proposait Montesquieu. Mais ces principes ont des limites : l’esclavage est maintenu et les femmes sont exclues de la vie politique.' }],
        ['Caractériser l’esprit scientifique du XVIIIe siècle.',
          { q: 'Sur quelle méthode les savants du XVIIIe siècle appuient-ils leurs découvertes ?',
            r: 'Ils s’appuient sur l’observation et l’expérience (la méthode expérimentale) plutôt que sur l’autorité des textes anciens ou de la religion.' },
          { q: 'Montrez que l’esprit scientifique des Lumières participe à la remise en cause des autorités traditionnelles.',
            r: 'Des savants comme Lavoisier (chimie), Buffon (histoire naturelle) ou Émilie du Châtelet (qui traduit Newton) font progresser les connaissances par l’expérience et la mesure. Les voyages d’exploration (Bougainville, Cook) font connaître d’autres peuples et d’autres milieux. En expliquant le monde par des lois naturelles, la science fait reculer les superstitions et conteste certaines explications religieuses : Buffon, par exemple, estime la Terre bien plus ancienne que ce que suggère la Bible. Les philosophes appliquent la même démarche critique à la société et au pouvoir.' }],
      ],
    },
    {
      nom: 'La Révolution française et l’Empire : nouvel ordre politique et société révolutionnée en France et en Europe',
      synthese: `**La Révolution et l'Empire (1789-1815)**

**1789, la fin de l'Ancien Régime** :
- **5 mai** : ouverture des **États généraux** à Versailles (crise financière) ; le tiers état demande le vote par tête.
- **17 juin** : les députés du tiers se proclament **Assemblée nationale** ; **20 juin** : **serment du Jeu de paume**, ils jurent de donner une Constitution à la France.
- **14 juillet** : prise de la **Bastille** ; **nuit du 4 août** : **abolition des privilèges** ; **26 août** : **Déclaration des droits de l'homme et du citoyen**.

**De la monarchie constitutionnelle à la République** : Constitution de **1791** (séparation des pouvoirs, roi aux pouvoirs limités, suffrage censitaire). Fuite du roi (Varennes, 1791), guerre contre l'Autriche (1792), chute de la monarchie (**10 août 1792**), **Première République** proclamée en **septembre 1792**. **Louis XVI est exécuté le 21 janvier 1793**. Période de la **Terreur** (1793-1794). L'esclavage est aboli en **1794**.

**Napoléon Bonaparte** prend le pouvoir par un coup d'État (**18 Brumaire, novembre 1799**) puis est sacré **empereur** le **2 décembre 1804**. Il conserve des acquis de la Révolution (**Code civil**, 1804 : égalité devant la loi) mais gouverne en autoritaire. Ses conquêtes diffusent les idées révolutionnaires en Europe et réveillent les sentiments nationaux. Défaite de **Waterloo (1815)**.

**Grandes réformes** : départements (1790), système métrique, préfets (1800), lycées (1802), Banque de France (1800), Légion d'honneur (1802).`,
      definitions: `Ancien Régime : organisation politique et sociale de la France avant 1789 (monarchie absolue, société d'ordres).
États généraux : assemblée des députés des trois ordres convoquée par le roi.
Privilège : droit particulier dont bénéficient certains groupes (noblesse, clergé) : exemptions d'impôts, droits seigneuriaux.
Constitution : texte qui fixe l'organisation des pouvoirs d'un État.
Monarchie constitutionnelle : monarchie dans laquelle le pouvoir du roi est limité par une Constitution.
Suffrage censitaire : droit de vote réservé aux hommes qui paient un certain montant d'impôt (le cens).
République : régime politique sans roi, où le pouvoir appartient à des représentants élus.
Terreur : période (1793-1794) où le gouvernement révolutionnaire suspend les libertés et pratique une répression violente.
Code civil : recueil de lois (1804) qui organise la vie civile des Français (famille, propriété).`,
      notions: [
        ['Connaître les grandes étapes de l’année 1789.',
          { e: 'Document : frise « De la Révolution à l’Empire (1789-1815) ».', fig: 'h41-frise-revolution.svg',
            q: 'D’après la frise, quels régimes politiques se succèdent en France entre 1791 et 1815 ?',
            r: 'La monarchie constitutionnelle (1791-1792), puis la Première République (à partir de septembre 1792), puis le Premier Empire (1804-1815) avec Napoléon Ier.' },
          { q: 'Montrez que l’été 1789 met fin à l’Ancien Régime. Appuyez-vous sur au moins trois événements datés.',
            r: 'Le 17 juin 1789, les députés du tiers état se proclament Assemblée nationale : ils affirment représenter la nation, ce qui remet en cause la souveraineté du roi. Le 20 juin, par le serment du Jeu de paume, ils jurent de donner une Constitution à la France. Le 14 juillet, le peuple de Paris prend la Bastille, symbole de l’arbitraire royal. Dans la nuit du 4 août, l’Assemblée abolit les privilèges et les droits féodaux : la société d’ordres disparaît. Le 26 août, la Déclaration des droits de l’homme et du citoyen affirme la liberté, l’égalité en droits et la souveraineté de la nation.' }],
        ['Analyser une représentation du serment du Jeu de paume.',
          { e: 'Document : Jacques-Louis David, Le Serment du Jeu de paume, le 20 juin 1789, huile sur toile (musée Carnavalet, Paris). Au centre, debout sur une table, le président de l’Assemblée, Bailly, lit le serment.', fig: 'h41-jeu-de-paume.jpg', src: 'CC0, Paris Musées / Wikimedia Commons',
            q: 'Que font les députés représentés sur ce tableau ? Pourquoi se sont-ils réunis dans une salle de jeu de paume ?',
            r: 'Les députés lèvent le bras pour prêter serment, autour de Bailly qui lit le texte : ils jurent de ne pas se séparer avant d’avoir donné une Constitution au royaume. Ils se réunissent dans la salle du Jeu de paume, à Versailles, parce que leur salle de réunion habituelle a été fermée sur ordre du roi le 20 juin 1789.' },
          { e: 'Document : Jacques-Louis David, Le Serment du Jeu de paume, le 20 juin 1789, huile sur toile (musée Carnavalet, Paris). Au centre, debout sur une table, le président de l’Assemblée, Bailly, lit le serment.', fig: 'h41-jeu-de-paume.jpg', src: 'CC0, Paris Musées / Wikimedia Commons',
            q: 'En quoi le serment du 20 juin 1789 est-il un acte révolutionnaire ? Comment le peintre en exprime-t-il la force ?',
            r: 'Par ce serment, les députés, réunis en Assemblée nationale, affirment qu’ils représentent la nation et qu’ils vont donner une Constitution à la France sans l’accord du roi : la souveraineté passe du roi à la nation, c’est une rupture avec la monarchie absolue. David, peintre engagé dans la Révolution, met en scène l’enthousiasme et l’unité des députés : tous les bras convergent vers Bailly, au centre, dans la lumière ; au premier plan, un moine, un prêtre et un député protestant s’embrassent, symbole de l’union des ordres et des religions. Le rideau soulevé par le vent annonce le souffle de la Révolution.' }],
        ['Comprendre la société d’ordres à la veille de la Révolution.',
          { e: 'Document : caricature anonyme, « A faut espérer q’eu se jeu la finira bentôt » (il faut espérer que ce jeu-là finira bientôt), gravure, 1789 (musée Carnavalet). Un vieil homme courbé, appuyé sur un bâton, porte sur son dos un noble (en habit, avec une épée) et un membre du clergé.', fig: 'h41-caricature-ordres.jpg', src: 'CC0, Paris Musées / Wikimedia Commons',
            q: 'Quels sont les trois ordres de la société représentés sur cette caricature ? Lequel porte les deux autres ?',
            r: 'On reconnaît le tiers état (un paysan âgé, courbé, avec sa houe), la noblesse (le personnage avec un habit, un chapeau et une épée) et le clergé (le personnage en habit ecclésiastique). C’est le tiers état qui porte sur son dos les deux ordres privilégiés.' },
          { e: 'Document : caricature anonyme, « A faut espérer q’eu se jeu la finira bentôt » (il faut espérer que ce jeu-là finira bientôt), gravure, 1789 (musée Carnavalet). Un vieil homme courbé, appuyé sur un bâton, porte sur son dos un noble (en habit, avec une épée) et un membre du clergé.', fig: 'h41-caricature-ordres.jpg', src: 'CC0, Paris Musées / Wikimedia Commons',
            q: 'Quelle critique de la société d’Ancien Régime cette caricature exprime-t-elle ? Que réclame le tiers état en 1789 ?',
            r: 'La caricature dénonce l’injustice de la société d’ordres : le tiers état, 98 % de la population, travaille et paie l’essentiel des impôts (taille, dîme, droits seigneuriaux) pour entretenir la noblesse et le clergé, qui bénéficient de privilèges. Le titre, écrit en langage paysan, exprime l’espoir que cette situation finisse. En 1789, le tiers état réclame l’égalité devant l’impôt et la loi, la fin des privilèges et des droits seigneuriaux, et le vote par tête aux États généraux.' }],
        ['Connaître la Déclaration des droits de l’homme et du citoyen.',
          { e: 'Document : Jean-Jacques-François Le Barbier, Déclaration des droits de l’homme et du citoyen, huile sur bois, vers 1789 (musée Carnavalet). Le texte est gravé sur deux tables de pierre, entourées de deux figures allégoriques ; en haut, un œil dans un triangle rayonnant.', fig: 'h41-ddhc.jpg', src: 'Domaine public, Wikimedia Commons',
            q: 'Quand la Déclaration des droits de l’homme et du citoyen est-elle adoptée ? Citez deux droits qu’elle affirme.',
            r: 'Elle est adoptée par l’Assemblée nationale constituante le 26 août 1789. Elle affirme notamment que les hommes naissent et demeurent libres et égaux en droits (article 1), la liberté d’opinion et d’expression, la propriété, la sûreté, la résistance à l’oppression, l’égalité devant la loi et l’impôt, la souveraineté de la nation.' },
          { e: 'Document : Jean-Jacques-François Le Barbier, Déclaration des droits de l’homme et du citoyen, huile sur bois, vers 1789 (musée Carnavalet). Le texte est gravé sur deux tables de pierre, entourées de deux figures allégoriques ; en haut, un œil dans un triangle rayonnant.', fig: 'h41-ddhc.jpg', src: 'Domaine public, Wikimedia Commons',
            q: 'Expliquez pourquoi le peintre présente le texte sur deux tables de pierre, et ce que la Déclaration change par rapport à l’Ancien Régime.',
            r: 'Le texte est présenté comme les tables de la Loi de Moïse : la Déclaration est montrée comme un texte sacré et éternel, placé sous l’œil de la Raison (ou de l’Être suprême). Elle met fin aux principes de l’Ancien Régime : à la société d’ordres et aux privilèges elle oppose l’égalité en droits ; à l’arbitraire royal (lettres de cachet), la liberté et la sûreté ; à la monarchie de droit divin, la souveraineté de la nation et la séparation des pouvoirs ; à l’intolérance, la liberté d’opinion, même religieuse. Elle inspire encore notre Constitution.' }],
        ['Comprendre le passage à la République et la radicalisation de la Révolution.',
          { q: 'Quand la République est-elle proclamée en France et quand Louis XVI est-il exécuté ?',
            r: 'La Première République est proclamée en septembre 1792 (le 21 septembre la monarchie est abolie, le 22 est le premier jour de l’an I de la République). Louis XVI est guillotiné le 21 janvier 1793.' },
          { q: 'Expliquez comment on passe de la monarchie constitutionnelle (1791) à la République (1792).',
            r: 'La Constitution de 1791 fait de la France une monarchie constitutionnelle, mais Louis XVI n’y adhère pas : en juin 1791, il tente de fuir et il est arrêté à Varennes, ce qui ruine la confiance des Français. En avril 1792, la France déclare la guerre à l’Autriche ; les défaites et le veto du roi contre certaines lois font soupçonner sa trahison. Le 10 août 1792, les sans-culottes parisiens et les fédérés prennent le palais des Tuileries : le roi est suspendu. Une nouvelle assemblée élue au suffrage universel masculin, la Convention, abolit la monarchie et proclame la République en septembre 1792.' }],
        ['Connaître l’œuvre de Napoléon Bonaparte.',
          { q: 'Comment Napoléon Bonaparte prend-il le pouvoir, et quand devient-il empereur ?',
            r: 'Il prend le pouvoir par un coup d’État, le 18 Brumaire an VIII (9 novembre 1799), et devient Premier consul. Il est sacré empereur à Notre-Dame de Paris le 2 décembre 1804, sous le nom de Napoléon Ier.' },
          { q: 'Montrez que Napoléon conserve certains acquis de la Révolution tout en établissant un pouvoir autoritaire.',
            r: 'Napoléon conserve l’égalité devant la loi, la fin des privilèges, la propriété des biens nationaux et la liberté de conscience, inscrites dans le Code civil (1804). Il crée des institutions durables : préfets (1800), lycées (1802), Banque de France (1800), Légion d’honneur (1802), Concordat avec l’Église (1801). Mais il concentre les pouvoirs : les assemblées n’ont qu’un rôle limité, les plébiscites ne sont pas de vraies élections libres, la presse est censurée, la police surveille les opposants. Il rétablit l’esclavage en 1802 et crée une noblesse d’Empire. Le Code civil place aussi la femme sous l’autorité de son mari.' }],
        ['Mesurer les effets de la Révolution et de l’Empire en Europe.',
          { q: 'Citez une réforme de la Révolution ou de l’Empire qui a été diffusée dans les pays conquis.',
            r: 'Le Code civil, l’abolition des droits féodaux, l’égalité devant la loi ou encore le système métrique ont été diffusés dans les pays conquis.' },
          { q: 'Expliquez pourquoi les conquêtes napoléoniennes à la fois diffusent les idées révolutionnaires et suscitent des résistances nationales en Europe.',
            r: 'Dans les pays conquis ou alliés (Italie, Allemagne, Pays-Bas…), Napoléon impose le Code civil, abolit le servage et les droits féodaux dans plusieurs pays, supprime certains privilèges : il diffuse les principes d’égalité civile et de modernisation de l’État. Mais l’occupation française, les impôts, la conscription et le pillage provoquent des révoltes, comme en Espagne à partir de 1808 (le Tres de mayo) ou en Allemagne en 1813. Les peuples découvrent l’idée de nation et luttent contre la domination française : les sentiments nationaux naissent ou se renforcent, ce qui annonce les mouvements nationaux du XIXe siècle.' }],
      ],
    },
  ],
};

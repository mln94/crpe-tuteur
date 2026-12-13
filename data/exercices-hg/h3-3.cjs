// Histoire 3e · Thème 3 · Françaises et Français dans une République repensée
module.exports = {
  discipline: 'histoire', classe: '3e',
  thematique: 'Françaises et Français dans une République repensée',
  figures(L) {
    L.frise({ nom: 'h33-frise-ve-republique.svg', titre: 'La Ve République : quelques repères (1958-2002)', debut: 1955, fin: 2005, pas: 5,
      evenements: [
        { date: 1958.75, texte: 'Oct. 1958\nConstitution\nde la Ve République', haut: true, niveau: 1, ancre: 'start' }, { date: 1962.8, texte: '1962\nÉlection du président\nau suffrage universel', haut: false, niveau: 1 },
        { date: 1968.4, texte: 'Mai 1968\nCrise de mai', haut: true, niveau: 2 }, { date: 1981.4, texte: 'Mai 1981\nAlternance :\nélection de Mitterrand', haut: false, niveau: 2 },
        { date: 1986.2, texte: '1986\nPremière\ncohabitation', haut: true, niveau: 1 }, { date: 2000.7, texte: '2000\nQuinquennat', haut: false, niveau: 1 },
      ] });
    L.graphique({ nom: 'h33-graph-deputees.svg', titre: 'Part des femmes parmi les députés élus à l’Assemblée nationale', type: 'barres',
      xs: ['1945', '1981', '1997', '2007', '2017', '2022'], series: [{ valeurs: [5.6, 5.3, 10.9, 18.5, 38.8, 37.3], couleur: '#7c3aed' }], ymax: 50, ypas: 10, yLabel: '% de femmes',
      fmt: (v) => String(v).replace('.', ',') + ' %', source: 'Source : Assemblée nationale, Observatoire de l’égalité entre femmes et hommes' });
    L.frise({ nom: 'h33-frise-droits-femmes.svg', titre: 'Quelques étapes de l’émancipation des femmes en France', debut: 1940, fin: 2005, pas: 5,
      evenements: [
        { date: 1944.3, texte: '1944\nDroit de vote', haut: true, niveau: 1, ancre: 'start' }, { date: 1965, texte: '1965\nTravailler sans l’accord\ndu mari', haut: false, niveau: 1 },
        { date: 1967, texte: '1967\nLoi Neuwirth\n(contraception)', haut: true, niveau: 1 }, { date: 1975, texte: '1975\nLoi Veil (IVG)', haut: true, niveau: 2 },
        { date: 1983, texte: '1983\nLoi Roudy (égalité\nprofessionnelle)', haut: false, niveau: 2 }, { date: 2000, texte: '2000\nLoi sur la parité', haut: true, niveau: 1, ancre: 'end' },
      ] });
  },
  sousThemes: [
    {
      nom: '1944-1947, refonder la République, redéfinir la démocratie',
      synthese: `**Refonder la République à la Libération (1944-1947)**

**Rétablir la République** : le **GPRF** (Gouvernement provisoire de la République française), dirigé par le général **de Gaulle**, rétablit la légalité républicaine et met fin au régime de Vichy. Une **épuration** juge les collaborateurs (Pétain condamné à mort, peine commuée en prison à vie).

**Élargir la démocratie** :
- les **femmes** obtiennent le **droit de vote et d'éligibilité** (ordonnance du **21 avril 1944**) ; elles votent pour la première fois aux élections municipales d'**avril 1945** ;
- le **référendum** d'octobre 1945 rejette le retour à la IIIe République ; la **IVe République** est adoptée par référendum en **octobre 1946**. Son préambule reconnaît des droits économiques et sociaux (droit au travail, droit de grève, protection de la santé, égalité femmes-hommes).

**Un nouveau modèle social**, inspiré du programme du **CNR** :
- création de la **Sécurité sociale** (ordonnances d'octobre **1945**) : protection contre la maladie, les accidents du travail, la vieillesse ; allocations familiales ;
- **nationalisations** (Renault, houillères, électricité et gaz avec EDF-GDF, grandes banques) ;
- **comités d'entreprise** et planification de la reconstruction (Jean Monnet).`,
      definitions: `GPRF : Gouvernement provisoire de la République française (1944-1946).
Épuration : sanction des personnes ayant collaboré avec l'occupant.
Ordonnance : texte ayant force de loi pris par le gouvernement.
Référendum : vote par lequel les citoyens répondent par oui ou par non à une question.
Sécurité sociale : système qui protège les travailleurs et leurs familles contre les risques de la vie (maladie, vieillesse, accidents du travail…).
Nationalisation : transfert d'une entreprise privée à l'État.
État-providence : État qui intervient pour protéger les citoyens et réduire les inégalités sociales.
Préambule : texte qui précède une constitution et énonce des principes.`,
      notions: [
        ['Connaître l’obtention du droit de vote par les femmes.',
          { e: 'Document : carte d’électeur d’une femme de Pau, valable pour les élections jusqu’au 31 mars 1946 (délivrée le 16 septembre 1945).', fig: 'h33-carte-electrice-1945.jpg', src: 'CC BY-SA 3.0, Wikimedia Commons (scan : Pinpin)',
            q: 'Quel droit ce document montre-t-il ? Depuis quand les Françaises en disposent-elles ?',
            r: 'Il montre le droit de vote des femmes : cette femme est inscrite sur les listes électorales et peut voter. Les Françaises ont obtenu le droit de vote et d’éligibilité par l’ordonnance du 21 avril 1944.' },
          { e: 'Document : carte d’électeur d’une femme de Pau, valable pour les élections jusqu’au 31 mars 1946 (délivrée le 16 septembre 1945).', fig: 'h33-carte-electrice-1945.jpg', src: 'CC BY-SA 3.0, Wikimedia Commons (scan : Pinpin)',
            q: 'Expliquez pourquoi l’obtention du droit de vote par les femmes en 1944 est une étape essentielle de la démocratie française, et pourquoi elle arrive si tard.',
            r: 'Avec l’ordonnance du 21 avril 1944 prise par le GPRF du général de Gaulle, les femmes deviennent électrices et éligibles : elles votent pour la première fois aux municipales d’avril 1945 puis aux élections d’octobre 1945, comme le montre cette carte. Le suffrage, qui n’était universel que pour les hommes depuis 1848, devient réellement universel : la moitié de la population accède à la citoyenneté politique. Ce droit arrive tard (après le Royaume-Uni ou l’Allemagne en 1918) car le Sénat de la IIIe République a refusé plusieurs fois les propositions votées par les députés, par crainte d’un vote féminin influencé par l’Église et par attachement à une vision traditionnelle du rôle des femmes. Leur rôle dans la Résistance et dans la guerre a contribué à rendre ce droit incontestable.' }],
        ['Comprendre la création de la Sécurité sociale.',
          { q: 'En quelle année est créée la Sécurité sociale ? Contre quels risques protège-t-elle ?',
            r: 'En 1945 (ordonnances d’octobre 1945). Elle protège les travailleurs et leurs familles contre la maladie, la maternité, les accidents du travail, la vieillesse (retraites), et verse des allocations familiales.' },
          { q: 'Montrez que la création de la Sécurité sociale traduit une nouvelle conception de la démocratie à la Libération.',
            r: 'Le programme du Conseil national de la Résistance (1944) prévoit « un plan complet de sécurité sociale » : pour les résistants, la démocratie ne doit pas être seulement politique, elle doit aussi garantir des droits sociaux. En 1945, sous l’impulsion notamment d’Ambroise Croizat et de Pierre Laroque, la Sécurité sociale est créée : financée par des cotisations des salariés et des employeurs, elle protège contre la maladie, les accidents du travail, la vieillesse et soutient les familles. Fondée sur la solidarité, elle doit libérer les travailleurs de l’insécurité du lendemain. Avec les nationalisations et le préambule de la Constitution de 1946, elle marque la naissance de l’État-providence en France.' }],
        ['Connaître le rôle du programme du CNR et les nationalisations.',
          { q: 'Citez deux entreprises ou secteurs nationalisés à la Libération.',
            r: 'Les usines Renault (1945), les houillères (charbon), l’électricité et le gaz (EDF et GDF, 1946), la Banque de France et les grandes banques de dépôt, les grandes compagnies d’assurances, Air France.' },
          { q: 'Expliquez pourquoi le gouvernement procède à des nationalisations à la Libération.',
            r: 'Le programme du CNR (mars 1944) demande le « retour à la nation des grands moyens de production monopolisés ». Les nationalisations ont plusieurs objectifs : sanctionner des entreprises accusées de collaboration (Renault, nationalisée en 1945), donner à l’État les moyens de diriger la reconstruction et la modernisation du pays (énergie avec EDF-GDF et les houillères, crédit avec les banques), et soustraire les secteurs essentiels à la seule logique du profit. L’État intervient désormais fortement dans l’économie, notamment par le Plan, dirigé par Jean Monnet à partir de 1946.' }],
        ['Connaître la naissance de la IVe République.',
          { q: 'Comment la IVe République est-elle adoptée ?',
            r: 'Par référendum, en octobre 1946 : les Français approuvent la nouvelle Constitution préparée par une Assemblée constituante élue.' },
          { q: 'Expliquez comment les Français choisissent de nouvelles institutions entre 1945 et 1946, et quelles sont les caractéristiques de la IVe République.',
            r: 'En octobre 1945, par référendum, les Français (et pour la première fois les Françaises) refusent le retour à la IIIe République et élisent une Assemblée constituante. De Gaulle, en désaccord avec les partis sur la place du chef de l’État, démissionne en janvier 1946. Un premier projet de Constitution est rejeté en mai 1946, un second est adopté en octobre 1946. La IVe République est un régime parlementaire où l’Assemblée nationale domine et où le président a peu de pouvoir. Son préambule ajoute aux droits de 1789 des droits économiques et sociaux (droit au travail, droit de grève, droit syndical, protection de la santé, égalité des droits entre femmes et hommes). Elle souffrira d’une forte instabilité gouvernementale.' }],
        ['Comprendre l’épuration à la Libération.',
          { q: 'Qu’est-ce que l’épuration ?',
            r: 'C’est la sanction, à la Libération, des personnes qui ont collaboré avec l’occupant allemand ou servi le régime de Vichy.' },
          { q: 'Montrez que l’épuration a pris différentes formes à la Libération.',
            r: 'Au moment de la Libération, une épuration « sauvage » ou extrajudiciaire a lieu : exécutions sommaires (environ 9 000), femmes tondues accusées de relations avec l’occupant. Le GPRF met ensuite en place une épuration légale, par des tribunaux : cours de justice, chambres civiques qui prononcent l’indignité nationale, Haute Cour de justice pour les dirigeants. Pétain est condamné à mort en 1945, mais sa peine est commuée en détention à perpétuité par de Gaulle ; Laval est exécuté. Des fonctionnaires, des journalistes, des industriels sont sanctionnés. L’épuration vise à punir la trahison et à refonder l’autorité de l’État, mais elle reste limitée, et des lois d’amnistie interviennent dès 1951-1953.' }],
        ['Connaître le préambule de la Constitution de 1946.',
          { e: 'Document : « La loi garantit à la femme, dans tous les domaines, des droits égaux à ceux de l’homme. […] Le droit de grève s’exerce dans le cadre des lois qui le réglementent. […] [La Nation] garantit à tous, notamment à l’enfant, à la mère et aux vieux travailleurs, la protection de la santé, la sécurité matérielle, le repos et les loisirs. » Préambule de la Constitution du 27 octobre 1946.',
            q: 'Relevez dans ce texte deux droits garantis par le préambule de 1946.',
            r: 'L’égalité des droits entre les femmes et les hommes « dans tous les domaines », le droit de grève, la protection de la santé, la sécurité matérielle, le repos et les loisirs.' },
          { e: 'Document : « La loi garantit à la femme, dans tous les domaines, des droits égaux à ceux de l’homme. […] Le droit de grève s’exerce dans le cadre des lois qui le réglementent. […] [La Nation] garantit à tous, notamment à l’enfant, à la mère et aux vieux travailleurs, la protection de la santé, la sécurité matérielle, le repos et les loisirs. » Préambule de la Constitution du 27 octobre 1946.',
            q: 'Montrez que ce texte redéfinit la démocratie en ajoutant des droits nouveaux à ceux de 1789. Est-il encore en vigueur ?',
            r: 'La Déclaration de 1789 garantissait surtout des droits civils et politiques (liberté, égalité devant la loi, propriété). Le préambule de 1946 ajoute des droits économiques et sociaux, que l’État doit garantir : droit de grève, droit syndical, droit à l’emploi, protection de la santé, sécurité matérielle, repos et loisirs, ainsi que l’égalité entre les femmes et les hommes dans tous les domaines. Il traduit l’esprit du CNR : la démocratie doit aussi protéger contre la misère. Ce préambule est toujours en vigueur : la Constitution de 1958 y fait référence et il fait partie du « bloc de constitutionnalité ».' }],
        ['Comprendre la reconstruction et la place de la France après 1945.',
          { q: 'Quel plan américain aide l’économie française à se reconstruire à partir de 1948 ?',
            r: 'Le plan Marshall, aide économique américaine aux pays d’Europe de l’Ouest (1948-1952).' },
          { q: 'Montrez que la France sort ruinée de la guerre mais se reconstruit rapidement.',
            r: 'En 1945, la France est ruinée : environ 600 000 morts, des villes bombardées (Le Havre, Brest, Saint-Malo…), des ponts, routes et voies ferrées détruits, des pénuries et un rationnement qui dure jusqu’en 1949. La reconstruction est dirigée par l’État : nationalisations, premier Plan (Jean Monnet, 1946) qui donne la priorité à l’énergie, à l’acier et aux transports, et aide du plan Marshall à partir de 1948. La production retrouve son niveau d’avant-guerre vers 1948-1949, puis la France entre dans une période de forte croissance, les « Trente Glorieuses ». Elle retrouve sa place parmi les grandes puissances : membre permanent du Conseil de sécurité de l’ONU et zone d’occupation en Allemagne.' }],
      ],
    },
    {
      nom: 'La Ve République, de la République gaullienne à l’alternance et à la cohabitation',
      synthese: `**La Ve République**

**Sa naissance** : en **mai 1958**, la guerre d'Algérie provoque une crise grave ; la IVe République, instable, fait appel au général **de Gaulle**. La **Constitution** de la Ve République est approuvée par référendum le **28 septembre 1958** (promulguée le 4 octobre).

**Des institutions renforçant l'exécutif** : le **président de la République** nomme le Premier ministre, peut dissoudre l'Assemblée nationale, recourir au référendum (article 11) et disposer de pouvoirs exceptionnels (article 16). Depuis le référendum de **1962**, il est **élu au suffrage universel direct** (première élection en 1965). Le **Parlement** (Assemblée nationale et Sénat) vote les lois et contrôle le gouvernement. Le **Conseil constitutionnel** vérifie la conformité des lois.

**La République gaullienne (1958-1969)** : de Gaulle met fin à la guerre d'Algérie (1962), mène une politique d'indépendance nationale (arme nucléaire, retrait du commandement intégré de l'OTAN en 1966). La crise de **mai 1968** (révolte étudiante, grève générale) l'ébranle ; il démissionne en **1969** après l'échec d'un référendum.

**L'alternance et la cohabitation** : en **1981**, **François Mitterrand**, socialiste, est élu président : c'est la première **alternance** de la Ve République (abolition de la peine de mort, retraite à 60 ans, décentralisation). En **1986**, la droite gagne les législatives : première **cohabitation** (Mitterrand-Chirac). Les institutions s'adaptent. Le **quinquennat** est adopté en **2000**.`,
      definitions: `Constitution : texte fondamental qui organise les pouvoirs et garantit les droits.
Suffrage universel direct : élection par l'ensemble des citoyens, sans intermédiaire.
Pouvoir exécutif : pouvoir de faire appliquer les lois (président, gouvernement).
Pouvoir législatif : pouvoir de voter les lois (Parlement : Assemblée nationale et Sénat).
Alternance : passage du pouvoir d'une majorité politique à une autre, par les élections.
Cohabitation : situation où le président et le Premier ministre appartiennent à des camps politiques opposés.
Quinquennat : mandat de cinq ans.
Référendum : consultation directe des citoyens qui répondent par oui ou par non.`,
      notions: [
        ['Connaître les débuts de la Ve République.',
          { q: 'Dans quel contexte le général de Gaulle revient-il au pouvoir en 1958 ?',
            r: 'Dans le contexte de la guerre d’Algérie : le 13 mai 1958, des partisans de l’Algérie française se soulèvent à Alger ; la IVe République, instable et menacée, fait appel à de Gaulle, investi président du Conseil le 1er juin 1958.' },
          { e: 'Document : frise « La Ve République : quelques repères (1958-2002) ».', fig: 'h33-frise-ve-republique.svg',
            q: 'À l’aide de la frise, montrez que la Ve République s’adapte à différentes situations politiques depuis 1958.',
            r: 'Adoptée en 1958 pour donner au pouvoir exécutif stabilité et autorité, la Ve République est d’abord marquée par la figure du général de Gaulle. En 1962, l’élection du président au suffrage universel direct renforce encore sa légitimité. Le régime résiste à la crise de mai 1968. En 1981, l’élection de François Mitterrand, socialiste, montre que les institutions permettent l’alternance pacifique entre la droite et la gauche. En 1986, la droite gagne les législatives : président et Premier ministre sont de camps opposés, c’est la première cohabitation, qui se répétera en 1993 et 1997. En 2000, le quinquennat réduit le mandat présidentiel à cinq ans, ce qui rend la cohabitation moins probable. La Constitution a ainsi montré sa souplesse.' }],
        ['Connaître les pouvoirs du président de la République.',
          { q: 'Depuis quand le président de la République est-il élu au suffrage universel direct ? Pour combien de temps l’est-il aujourd’hui ?',
            r: 'Depuis la révision constitutionnelle approuvée par référendum en 1962 (première élection en 1965). Il est aujourd’hui élu pour cinq ans (quinquennat, depuis 2000), renouvelable une seule fois consécutivement.' },
          { q: 'Montrez que la Constitution de 1958 renforce le pouvoir exécutif, et particulièrement celui du président.',
            r: 'Pour rompre avec l’instabilité de la IVe République, dominée par l’Assemblée, la Constitution de 1958 renforce l’exécutif. Le président de la République nomme le Premier ministre, préside le Conseil des ministres, est chef des armées, peut dissoudre l’Assemblée nationale (article 12), soumettre un projet de loi au référendum (article 11) et disposer de pouvoirs exceptionnels en cas de crise grave (article 16). Le gouvernement peut faire adopter un texte sans vote (article 49-3). Depuis 1962, l’élection du président au suffrage universel direct lui donne une forte légitimité populaire. Le Parlement garde le vote des lois et peut renverser le gouvernement par une motion de censure.' }],
        ['Connaître la République gaullienne.',
          { q: 'Pourquoi de Gaulle quitte-t-il le pouvoir en 1969 ?',
            r: 'Il démissionne après l’échec du référendum d’avril 1969 sur la régionalisation et la réforme du Sénat, qu’il avait lié à son maintien au pouvoir.' },
          { q: 'Présentez les grandes orientations de la politique du général de Gaulle entre 1958 et 1969.',
            r: 'De Gaulle met en place des institutions fortes et pratique un lien direct avec le peuple par le référendum et l’élection présidentielle au suffrage universel (1962). Il met fin à la guerre d’Algérie (accords d’Évian, 1962) et accompagne la décolonisation de l’Afrique noire. Il mène une politique d’indépendance nationale et de grandeur : la France se dote de l’arme nucléaire (1960), se retire du commandement intégré de l’OTAN (1966), se réconcilie avec l’Allemagne (traité de l’Élysée, 1963). L’État modernise l’économie pendant les Trente Glorieuses. Mais son pouvoir personnel est contesté, notamment lors de la crise de mai 1968, et il démissionne en 1969.' }],
        ['Comprendre la crise de mai 1968.',
          { q: 'Quels groupes sociaux se mobilisent en mai 1968 ?',
            r: 'Les étudiants d’abord (Nanterre, la Sorbonne), puis les ouvriers et salariés, avec une grève générale qui touche plusieurs millions de personnes.' },
          { q: 'Expliquez les causes et les conséquences de la crise de mai 1968.',
            r: 'Mai 1968 commence par une révolte étudiante contre une université surchargée et une société jugée autoritaire et conservatrice, dans un contexte international de contestation (guerre du Vietnam). Après des affrontements violents au Quartier latin, une grève générale paralyse le pays (environ 7 millions de grévistes), les salariés réclamant de meilleurs salaires et conditions de travail. Les accords de Grenelle augmentent fortement le SMIG (+35 %) et reconnaissent la section syndicale d’entreprise. De Gaulle dissout l’Assemblée : les gaullistes gagnent largement les élections de juin 1968, mais le président est affaibli et démissionne en 1969. Mai 68 accélère les transformations de la société : libéralisation des mœurs, mouvements féministes, réforme de l’université.' }],
        ['Comprendre l’alternance de 1981.',
          { q: 'Qu’est-ce que l’alternance de 1981 ?',
            r: 'En mai 1981, François Mitterrand, candidat socialiste, est élu président de la République : pour la première fois sous la Ve République, la gauche arrive au pouvoir, succédant à la droite.' },
          { q: 'Montrez que l’alternance de 1981 démontre la solidité des institutions et entraîne d’importantes réformes.',
            r: 'Depuis 1958, la droite et le centre gouvernaient. L’élection de François Mitterrand en mai 1981, puis la victoire de la gauche aux législatives de juin, montrent que la Constitution conçue par de Gaulle permet un changement pacifique de majorité : les institutions fonctionnent quelle que soit la majorité. La gauche mène de grandes réformes : abolition de la peine de mort (loi Badinter, 1981), retraite à 60 ans, cinquième semaine de congés payés, semaine de 39 heures, nationalisations, lois de décentralisation (1982) qui donnent plus de pouvoirs aux collectivités, libéralisation de l’audiovisuel (radios libres).' }],
        ['Connaître la cohabitation.',
          { q: 'Qu’est-ce qu’une cohabitation ? Donnez un exemple.',
            r: 'C’est la situation où le président de la République et le Premier ministre (avec la majorité de l’Assemblée) appartiennent à des camps politiques opposés. Exemple : François Mitterrand (gauche) et Jacques Chirac (droite) de 1986 à 1988.' },
          { q: 'Expliquez comment la cohabitation devient possible et comment fonctionnent alors les institutions.',
            r: 'Le président était élu pour sept ans et les députés pour cinq : les électeurs pouvaient donc choisir une majorité législative opposée au président. En 1986, la droite gagne les élections législatives ; François Mitterrand, au lieu de démissionner, nomme Jacques Chirac Premier ministre. Le gouvernement mène alors la politique intérieure en s’appuyant sur sa majorité, tandis que le président conserve un rôle important en politique étrangère et de défense (« domaine réservé »). Il y a eu trois cohabitations (1986-1988, 1993-1995, 1997-2002). Pour en limiter le risque, le quinquennat est adopté par référendum en 2000 et le calendrier électoral place les législatives juste après la présidentielle.' }],
        ['Connaître le rôle du Conseil constitutionnel et de la décentralisation.',
          { q: 'Quel est le rôle du Conseil constitutionnel ?',
            r: 'Il vérifie que les lois sont conformes à la Constitution et aux droits qu’elle garantit, et contrôle la régularité des élections nationales et des référendums.' },
          { q: 'Montrez que la Ve République a évolué depuis 1958 dans le sens d’un meilleur équilibre des pouvoirs.',
            r: 'Le Conseil constitutionnel, créé en 1958, a vu son rôle grandir : depuis 1974, 60 députés ou 60 sénateurs peuvent le saisir, ce qui permet à l’opposition de contester une loi, et depuis 2008 tout citoyen peut, lors d’un procès, poser une question prioritaire de constitutionnalité. Il protège ainsi les droits et libertés. Les lois de décentralisation de 1982-1983 (Gaston Defferre) transfèrent des pouvoirs de l’État aux communes, départements et régions, désormais administrés par des élus. La révision de 2008 renforce aussi les pouvoirs du Parlement. La Ve République reste toutefois un régime où le président occupe une place prépondérante.' }],
      ],
    },
    {
      nom: 'Femmes et hommes dans la société des années 1950 aux années 1980',
      synthese: `**Les transformations de la société française (années 1950-1980)**

**Les Trente Glorieuses** (1945-1975) : forte croissance, plein emploi, hausse du niveau de vie ; **société de consommation** (automobile, électroménager, télévision) ; **exode rural** et urbanisation (grands ensembles) ; **baby-boom** ; appel à l'**immigration** de travail (Italiens, Espagnols, Portugais, Algériens, Marocains). Les crises pétrolières de **1973** et **1979** ouvrent une période de chômage de masse.

**L'évolution de la place des femmes** :
- **1965** : une femme mariée peut travailler et ouvrir un compte bancaire sans l'autorisation de son mari ;
- **1967** : **loi Neuwirth** autorisant la contraception ;
- **1970** : l'**autorité parentale** remplace la puissance paternelle ;
- mouvements féministes (MLF, 1970 ; « manifeste des 343 », 1971) ;
- **1975** : **loi Veil** dépénalisant l'interruption volontaire de grossesse (IVG) ; divorce par consentement mutuel ;
- **1983** : loi **Roudy** sur l'égalité professionnelle ; **2000** : loi sur la **parité** en politique.

**Une jeunesse nouvelle** : allongement de la scolarité (obligatoire jusqu'à 16 ans en **1959**), culture jeune (musique, mode), majorité à **18 ans** (**1974**).`,
      definitions: `Trente Glorieuses : période de forte croissance économique de 1945 à 1975 (expression de Jean Fourastié).
Société de consommation : société où une grande partie de la population peut acheter de nombreux biens.
Baby-boom : forte hausse de la natalité après la Seconde Guerre mondiale.
Contraception : méthodes pour éviter une grossesse.
IVG : interruption volontaire de grossesse.
Féminisme : mouvement qui lutte pour l'égalité entre les femmes et les hommes.
Parité : égalité du nombre de femmes et d'hommes, notamment parmi les candidats aux élections.`,
      notions: [
        ['Connaître les grandes étapes de l’émancipation des femmes.',
          { e: 'Document : frise « Quelques étapes de l’émancipation des femmes en France ».', fig: 'h33-frise-droits-femmes.svg',
            q: 'D’après la frise, que permet la loi Neuwirth de 1967 ? Et la loi Veil de 1975 ?',
            r: 'La loi Neuwirth (1967) autorise la contraception (notamment la pilule). La loi Veil (1975) dépénalise l’interruption volontaire de grossesse (IVG).' },
          { e: 'Document : frise « Quelques étapes de l’émancipation des femmes en France ».', fig: 'h33-frise-droits-femmes.svg',
            q: 'À l’aide de la frise, montrez que les femmes conquièrent progressivement l’égalité des droits entre 1944 et 2000.',
            r: 'Les femmes obtiennent d’abord l’égalité politique avec le droit de vote et d’éligibilité (1944). Elles conquièrent ensuite leur autonomie juridique : depuis 1965, une femme mariée peut exercer une profession et ouvrir un compte bancaire sans l’accord de son mari ; en 1970, l’autorité parentale partagée remplace la puissance paternelle. Elles obtiennent la maîtrise de leur corps avec la contraception (loi Neuwirth, 1967) et l’IVG (loi Veil, 1975), grâce aussi aux mobilisations féministes. L’égalité professionnelle est affirmée par la loi Roudy (1983), et la loi sur la parité (2000) impose autant de candidates que de candidats à certaines élections. L’égalité réelle reste cependant incomplète (salaires, partage des tâches).' }],
        ['Connaître la loi Veil.',
          { q: 'Qui est Simone Veil et quelle loi porte son nom ?',
            r: 'Simone Veil, rescapée d’Auschwitz, est ministre de la Santé en 1974-1975 ; elle fait voter la loi de janvier 1975 qui dépénalise l’interruption volontaire de grossesse (IVG).' },
          { e: 'Document : « Je voudrais tout d’abord vous faire partager une conviction de femme. Je m’excuse de le faire devant cette assemblée presque exclusivement composée d’hommes : aucune femme ne recourt de gaieté de cœur à l’avortement. » Simone Veil, discours à l’Assemblée nationale, 26 novembre 1974.',
            q: 'Expliquez ce que révèle cet extrait du discours de Simone Veil sur la place des femmes en politique et sur le débat de l’IVG.',
            r: 'Simone Veil souligne que l’Assemblée est « presque exclusivement composée d’hommes » : en 1974, les députées représentent moins de 2 % des élus, bien que les femmes votent depuis 1945. Elle défend l’IVG comme une nécessité sanitaire et humaine : des centaines de milliers d’avortements clandestins ont lieu chaque année, dans des conditions dangereuses. Le débat est très violent : Simone Veil subit des insultes. La loi est adoptée grâce aux voix de la gauche et d’une partie de la majorité, et promulguée le 17 janvier 1975. En 2024, la liberté de recourir à l’IVG a été inscrite dans la Constitution.' }],
        ['Mesurer la place des femmes en politique.',
          { e: 'Document : graphique de la part des femmes parmi les députés élus (1945-2022).', fig: 'h33-graph-deputees.svg',
            q: 'D’après le graphique, quelle est la part des femmes parmi les députés en 1945 et en 2017 ?',
            r: 'Elles représentent 5,6 % des députés en 1945 et 38,8 % en 2017.' },
          { e: 'Document : graphique de la part des femmes parmi les députés élus (1945-2022).', fig: 'h33-graph-deputees.svg',
            q: 'Décrivez l’évolution montrée par le graphique et expliquez-la.',
            r: 'Malgré le droit de vote et d’éligibilité obtenu en 1944, la part des femmes parmi les députés reste très faible pendant des décennies : 5,6 % en 1945, toujours 5,3 % en 1981. Elle progresse à partir de la fin des années 1990 (10,9 % en 1997, 18,5 % en 2007) et atteint 38,8 % en 2017, avant de se stabiliser (37,3 % en 2022). La politique est longtemps restée un monde masculin, les partis présentant peu de candidates. Le changement s’explique par l’évolution de la société et par la loi sur la parité (2000), qui oblige les partis à présenter autant de femmes que d’hommes sous peine de sanctions financières aux législatives. La parité n’est pourtant toujours pas atteinte.' }],
        ['Comprendre les transformations de la société pendant les Trente Glorieuses.',
          { q: 'Qu’appelle-t-on les « Trente Glorieuses » ?',
            r: 'C’est la période d’environ trente ans (1945-1975) de forte croissance économique, de plein emploi et de hausse du niveau de vie en France ; l’expression est de l’économiste Jean Fourastié.' },
          { q: 'Montrez que la vie quotidienne des Français se transforme profondément pendant les Trente Glorieuses.',
            r: 'Grâce à la forte croissance et à la hausse des salaires, les Français entrent dans la société de consommation : automobile, réfrigérateur, machine à laver, télévision se diffusent ; les supermarchés apparaissent (premier hypermarché en 1963). L’exode rural vide les campagnes, les villes s’étendent avec les grands ensembles et les banlieues. Le baby-boom rajeunit la population, la scolarité s’allonge (obligatoire jusqu’à 16 ans en 1959) et une culture jeune émerge. Les femmes sont de plus en plus nombreuses à travailler dans les services. La France fait aussi appel à des travailleurs immigrés pour l’industrie et le bâtiment. À partir de 1973, la crise et le chômage de masse mettent fin à cette période.' }],
        ['Connaître le rôle des mouvements féministes.',
          { q: 'Qu’est-ce que le MLF ?',
            r: 'Le Mouvement de libération des femmes, mouvement féministe apparu en France en 1970, qui lutte pour l’égalité et la libre disposition de leur corps par les femmes.' },
          { q: 'Montrez que les mouvements féministes des années 1970 contribuent aux changements législatifs.',
            r: 'Dans le prolongement de mai 1968, le MLF (1970) mène des actions spectaculaires pour dénoncer la domination masculine (dépôt d’une gerbe « à la femme du soldat inconnu », 1970). En 1971, le « manifeste des 343 », publié dans Le Nouvel Observateur, rassemble des femmes, dont des personnalités, qui déclarent avoir avorté illégalement. En 1972, l’avocate Gisèle Halimi défend au procès de Bobigny une jeune fille poursuivie pour avortement et obtient sa relaxe. Ces mobilisations font évoluer l’opinion et préparent la loi Veil (1975). Le féminisme obtient aussi la création d’un secrétariat d’État à la Condition féminine (1974) et contribue aux lois sur l’égalité professionnelle.' }],
        ['Comprendre la place de l’immigration dans la société française.',
          { q: 'Pourquoi la France fait-elle appel à des travailleurs immigrés pendant les Trente Glorieuses ?',
            r: 'Parce que la croissance économique crée un besoin important de main-d’œuvre, notamment dans l’industrie (automobile), le bâtiment et les travaux publics, alors que les actifs français ne suffisent pas.' },
          { q: 'Montrez que l’immigration contribue à la croissance des Trente Glorieuses et décrivez les conditions de vie des immigrés.',
            r: 'Pour reconstruire et moderniser le pays, la France recrute des travailleurs étrangers : Italiens, Espagnols, Portugais, puis Algériens, Marocains, Tunisiens et Africains subsahariens. Ils occupent souvent les emplois les plus pénibles et les moins payés dans l’industrie et le BTP. Beaucoup vivent dans des conditions difficiles : bidonvilles (comme à Nanterre ou Champigny), foyers de travailleurs, logements insalubres. En 1974, avec la crise, l’immigration de travail est suspendue, mais le regroupement familial est autorisé (1976) : des familles s’installent durablement, et la question de l’intégration devient un enjeu politique.' }],
        ['Comprendre l’évolution de la condition des jeunes.',
          { q: 'En quelle année l’âge de la majorité passe-t-il de 21 à 18 ans en France ?',
            r: 'En 1974, sous la présidence de Valéry Giscard d’Estaing.' },
          { q: 'Montrez que la jeunesse prend une place nouvelle dans la société française des années 1950-1970.',
            r: 'Les enfants du baby-boom forment une génération nombreuse. La scolarité s’allonge : l’école devient obligatoire jusqu’à 16 ans (réforme Berthoin, 1959), le collège unique est créé en 1975 et le nombre d’étudiants explose. Une culture jeune se développe, diffusée par la radio et les disques (yé-yé, rock), avec ses propres modes vestimentaires. Cette jeunesse aspire à plus de liberté et conteste l’autorité, comme le montre mai 1968. Le pouvoir en tient compte : en 1974, la majorité civile et le droit de vote passent de 21 à 18 ans, ce qui fait entrer environ 2,5 millions de jeunes dans le corps électoral.' }],
      ],
    },
  ],
};

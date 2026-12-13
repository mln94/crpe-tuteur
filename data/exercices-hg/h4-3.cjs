// Histoire 4e · Thème 3 · Société, culture et politique dans la France du XIXe siècle
module.exports = {
  discipline: 'histoire', classe: '4e',
  thematique: 'Société, culture et politique dans la France du XIXe siècle',
  figures(L) {
    L.frise({ nom: 'h43-frise-regimes.svg', titre: 'Les régimes politiques en France (1815-1914)', debut: 1810, fin: 1915, pas: 10,
      periodes: [
        { de: 1815, a: 1830, texte: 'Restauration', couleur: '#7c3aed', rang: 0 }, { de: 1830, a: 1848, texte: 'Monarchie de Juillet', couleur: '#2563eb', rang: 1 },
        { de: 1848, a: 1852, texte: 'IIe Rép.', couleur: '#dc2626', rang: 2 }, { de: 1852, a: 1870, texte: 'Second Empire', couleur: '#d97706', rang: 1 },
        { de: 1870, a: 1915, texte: 'IIIe République (jusqu’en 1940)', couleur: '#16a34a', rang: 0 },
      ],
      evenements: [
        { date: 1830, texte: '1830\nRévolution\n(Trois Glorieuses)', haut: false, niveau: 1 }, { date: 1848, texte: '1848\nSuffrage universel\nmasculin', haut: false, niveau: 2 },
        { date: 1851.9, texte: 'Déc. 1851\nCoup d’État', haut: false, niveau: 1, ancre: 'start' }, { date: 1870.7, texte: '4 sept. 1870\nRépublique', haut: false, niveau: 2, ancre: 'start' },
        { date: 1905, texte: '1905\nLoi de séparation', haut: false, niveau: 1 },
      ] });
    L.graphique({ nom: 'h43-graph-electeurs.svg', titre: 'Le nombre d’électeurs en France (1817-1848)', type: 'barres', xs: ['Restauration (vers 1817)', 'Monarchie de Juillet (1846)', 'IIe République (1848)'],
      series: [{ valeurs: [0.1, 0.24, 9], couleur: '#2563eb' }], ymax: 10, ypas: 2, yLabel: 'Millions d’électeurs', fmt: (v) => String(v).replace('.', ','),
      source: 'Ordres de grandeur : environ 100 000, 241 000 puis 9 millions d’électeurs' });
  },
  sousThemes: [
    {
      nom: 'Une difficile conquête : voter de 1815 à 1870',
      synthese: `**Voter en France de 1815 à 1870**

**Les régimes se succèdent** : Restauration (1815-1830 : Louis XVIII, Charles X), monarchie de Juillet (1830-1848 : Louis-Philippe, après la révolution des Trois Glorieuses), IIe République (1848-1852), Second Empire (1852-1870 : Napoléon III).

**Le suffrage censitaire (1815-1848)** : seuls votent les hommes qui paient un impôt élevé (le **cens**) : environ **100 000 électeurs** sous la Restauration, **241 000 en 1846**. Les élus sont des notables. Guizot répond aux partisans de l'élargissement : « Enrichissez-vous par le travail et par l'épargne ».

**1848, le suffrage universel masculin** : après la révolution de février, la IIe République accorde le droit de vote à tous les hommes de plus de 21 ans : environ **9 millions d'électeurs**. Il faut faire l'apprentissage du vote (pas d'isoloir avant 1913, pression des notables, curés et patrons). En décembre 1848, **Louis-Napoléon Bonaparte** est élu président de la République au suffrage universel.

**Le Second Empire** : par le coup d'État du **2 décembre 1851**, puis le rétablissement de l'Empire (1852), Louis-Napoléon devient **Napoléon III**. Le suffrage universel est maintenu mais encadré : **plébiscites**, **candidatures officielles**, surveillance de la presse et des opposants. L'Empire se libéralise dans les années 1860, puis s'effondre après la défaite de **Sedan** contre la Prusse (septembre 1870).

Les **femmes** restent exclues du vote pendant tout le XIXe siècle (elles votent pour la première fois en 1945).`,
      definitions: `Suffrage censitaire : système dans lequel seuls les hommes payant un certain montant d'impôt (le cens) peuvent voter.
Suffrage universel masculin : droit de vote accordé à tous les hommes majeurs, sans condition de fortune.
Notable : personnage important par sa fortune, sa position sociale et son influence locale.
Plébiscite : vote par lequel le peuple répond par oui ou par non à une question posée par le chef de l'État, qui engage sa confiance.
Candidature officielle : candidat soutenu par le gouvernement et l'administration lors des élections, sous le Second Empire.
Coup d'État : prise du pouvoir par la force ou en violation de la Constitution.
Isoloir : cabine où l'électeur glisse son bulletin dans une enveloppe, à l'abri des regards (en France à partir de 1913).`,
      notions: [
        ['Situer les régimes politiques de la France du XIXe siècle.',
          { e: 'Document : frise « Les régimes politiques en France (1815-1914) ».', fig: 'h43-frise-regimes.svg',
            q: 'D’après la frise, citez dans l’ordre les cinq régimes politiques qui se succèdent en France de 1815 à 1914.',
            r: 'La Restauration (1815-1830), la monarchie de Juillet (1830-1848), la IIe République (1848-1852), le Second Empire (1852-1870), la IIIe République (à partir de 1870).' },
          { e: 'Document : frise « Les régimes politiques en France (1815-1914) ».', fig: 'h43-frise-regimes.svg',
            q: 'À l’aide de la frise, montrez que la France connaît une grande instabilité politique entre 1815 et 1870. Comment les régimes prennent-ils fin ?',
            r: 'En 55 ans, la France connaît quatre régimes différents : deux monarchies, une république et un empire. Plusieurs se terminent par une révolution : la Restauration tombe lors des Trois Glorieuses (juillet 1830), la monarchie de Juillet lors de la révolution de février 1848. La IIe République est renversée par le coup d’État de Louis-Napoléon Bonaparte (2 décembre 1851). Le Second Empire s’effondre après la défaite militaire de Sedan face à la Prusse : la République est proclamée le 4 septembre 1870. Cette instabilité montre que les Français hésitent entre monarchie, empire et république.' }],
        ['Comprendre le suffrage censitaire.',
          { q: 'Qu’est-ce que le suffrage censitaire ?',
            r: 'C’est un système électoral dans lequel seuls les hommes qui paient un certain montant d’impôt direct (le cens) ont le droit de voter. Il est appliqué en France de 1815 à 1848.' },
          { e: 'Document : graphique du nombre d’électeurs en France sous la Restauration, sous la monarchie de Juillet (1846) et en 1848.', fig: 'h43-graph-electeurs.svg',
            q: 'Décrivez l’évolution du nombre d’électeurs présentée par le graphique et expliquez-la.',
            r: 'Sous la Restauration, il y a environ 100 000 électeurs ; en 1846, sous la monarchie de Juillet, environ 241 000, car le cens a été abaissé en 1831 : cela reste une infime minorité des hommes adultes. En 1848, le nombre passe brutalement à environ 9 millions : la IIe République instaure le suffrage universel masculin, qui accorde le droit de vote à tous les hommes de plus de 21 ans, sans condition de fortune. On passe d’un vote réservé aux riches notables à un vote de masse.' }],
        ['Connaître l’instauration du suffrage universel masculin en 1848.',
          { q: 'En quelle année le suffrage universel masculin est-il instauré en France ? Qui peut alors voter ?',
            r: 'En 1848, sous la IIe République : tous les hommes français âgés d’au moins 21 ans peuvent voter, quelle que soit leur fortune. Les femmes en restent exclues.' },
          { q: 'Montrez que l’instauration du suffrage universel masculin en 1848 est une rupture, mais que son apprentissage est difficile.',
            r: 'Le décret de mars 1848 fait passer le corps électoral d’environ 241 000 à près de 9 millions d’électeurs : pour la première fois, ouvriers et paysans votent, ce qui est une rupture démocratique majeure. Mais beaucoup d’électeurs sont ruraux, parfois illettrés, et votent sous l’influence des notables, des curés ou des patrons ; il n’y a pas d’isoloir et le bulletin peut être contrôlé. Les premiers votes sont conservateurs : en décembre 1848, Louis-Napoléon Bonaparte est élu président grâce à la popularité de son nom ; en 1850, une loi réduit d’ailleurs le corps électoral.' }],
        ['Connaître l’élection de Louis-Napoléon Bonaparte et le coup d’État de 1851.',
          { q: 'Comment Louis-Napoléon Bonaparte arrive-t-il au pouvoir en 1848, puis comment le conserve-t-il en 1851 ?',
            r: 'Il est élu président de la République au suffrage universel masculin en décembre 1848. Ne pouvant pas se représenter, il réalise un coup d’État le 2 décembre 1851, puis rétablit l’Empire en 1852 et devient Napoléon III.' },
          { q: 'Expliquez pourquoi on peut dire que Napoléon III utilise le suffrage universel tout en le contrôlant.',
            r: 'Napoléon III maintient le suffrage universel masculin et s’appuie sur lui pour légitimer son pouvoir : il organise des plébiscites (après le coup d’État en 1851, pour le rétablissement de l’Empire en 1852, en 1870), largement gagnés. Mais les élections sont encadrées : le gouvernement soutient des candidatures officielles, les préfets et les maires font pression sur les électeurs, la presse est surveillée et les opposants sont emprisonnés ou exilés, comme Victor Hugo. Le peuple vote, mais dans un régime autoritaire, surtout jusqu’aux années 1860.' }],
        ['Comprendre les conditions concrètes du vote au XIXe siècle.',
          { q: 'Quand l’isoloir est-il introduit en France et à quoi sert-il ?',
            r: 'L’isoloir est introduit en France en 1913. Il garantit le secret du vote : l’électeur met son bulletin dans une enveloppe à l’abri des regards, ce qui limite les pressions.' },
          { q: 'Expliquez pourquoi le vote au XIXe siècle n’est pas toujours libre, même après 1848.',
            r: 'Sans isoloir ni enveloppe avant 1913, les bulletins, souvent fournis par les candidats, peuvent être reconnus : les notables, propriétaires, patrons ou curés peuvent savoir comment votent leurs fermiers, ouvriers ou fidèles et faire pression sur eux. Sous le Second Empire, l’administration soutient les candidats officiels. Le vote a parfois lieu au chef-lieu de canton, loin des villages, et les électeurs s’y rendent en groupe derrière le maire. Le vote libre et secret est donc une conquête progressive.' }],
        ['Connaître l’exclusion politique des femmes au XIXe siècle.',
          { q: 'Les femmes votent-elles en France au XIXe siècle ? À partir de quand votent-elles ?',
            r: 'Non : les femmes sont exclues du vote pendant tout le XIXe siècle, y compris après 1848. Elles obtiennent le droit de vote en 1944 et votent pour la première fois en 1945.' },
          { q: 'Pourquoi peut-on dire que le suffrage de 1848 n’est universel que de nom ?',
            r: 'Le suffrage instauré en 1848 est dit universel, mais il exclut la moitié de la population adulte : les femmes. On considère alors qu’elles doivent rester dans la sphère domestique et qu’elles n’ont pas la capacité de juger des affaires publiques ; le Code civil les place sous l’autorité de leur mari. Il exclut aussi les militaires en activité et la plupart des colonisés. Des femmes, comme Jeanne Deroin, qui tente de se présenter aux élections de 1849, protestent déjà contre cette exclusion.' }],
        ['Comprendre la chute du Second Empire.',
          { q: 'Quelle défaite militaire entraîne la chute du Second Empire en 1870 ?',
            r: 'La défaite de Sedan, le 2 septembre 1870, face à la Prusse et à ses alliés allemands : Napoléon III est fait prisonnier.' },
          { q: 'Expliquez comment et pourquoi la République est proclamée le 4 septembre 1870.',
            r: 'En juillet 1870, la France déclare la guerre à la Prusse. L’armée française, mal préparée, est vaincue : le 2 septembre, Napoléon III capitule et est fait prisonnier à Sedan. À l’annonce de la nouvelle, la foule parisienne envahit le Corps législatif ; le 4 septembre 1870, des députés républicains, dont Léon Gambetta, proclament la République à l’Hôtel de Ville de Paris et forment un gouvernement de la Défense nationale qui poursuit la guerre. Le régime impérial s’effondre ainsi sous l’effet de la défaite.' }],
        ['Mesurer les progrès de la démocratie entre 1815 et 1870.',
          { q: 'Combien d’électeurs y a-t-il environ en 1846, puis en 1848 ?',
            r: 'Environ 241 000 électeurs en 1846 (suffrage censitaire) et environ 9 millions en 1848 (suffrage universel masculin).' },
          { q: 'Rédigez un court bilan : comment les Français font-ils l’apprentissage du vote entre 1815 et 1870 ?',
            r: 'De 1815 à 1848, le vote est réservé à une petite minorité de riches notables (suffrage censitaire). La révolution de 1848 instaure le suffrage universel masculin : 9 millions d’hommes votent, souvent pour la première fois. Mais les débuts sont difficiles : pressions des notables, absence de secret, élection de Louis-Napoléon Bonaparte qui supprime la République en 1851. Sous le Second Empire, le suffrage universel est conservé mais encadré (plébiscites, candidatures officielles), puis le régime se libéralise. Progressivement, les électeurs prennent l’habitude de voter, ce qui prépare l’enracinement de la République après 1870.' }],
      ],
    },
    {
      nom: 'La Troisième République',
      synthese: `**La IIIe République (1870-1940)**

**Des débuts difficiles** : proclamée le **4 septembre 1870**, la République doit signer la paix avec l'Allemagne (perte de l'**Alsace-Moselle**, 1871) et réprime la **Commune de Paris** (mars-mai 1871, « semaine sanglante »). L'Assemblée est d'abord monarchiste. Les **lois constitutionnelles de 1875** fondent le régime ; les républicains deviennent majoritaires à la fin des années 1870.

**Enraciner la République** :
- symboles : **Marseillaise** (hymne national, 1879), **14 juillet** (fête nationale, 1880), devise « Liberté, Égalité, Fraternité », **Marianne** ;
- libertés : liberté de réunion et de la presse (**1881**), syndicats (**1884**), associations (**1901**) ;
- **l'école** : **lois Ferry (1881-1882)** : école primaire **gratuite, obligatoire** (6-13 ans) et **laïque** ; les instituteurs, « hussards noirs », diffusent les valeurs républicaines ;
- la **mairie** (élection des maires, 1884) et la **caserne** (service militaire) sont aussi des lieux où se construit une culture républicaine.

**Une République contestée** : crise boulangiste (1886-1889), scandales, **affaire Dreyfus** (1894-1906) qui divise la France entre dreyfusards (Zola, « J'accuse… ! », 1898) et antidreyfusards (antisémitisme, nationalisme).

**La laïcité** : **loi de séparation des Églises et de l'État (9 décembre 1905)** : la République assure la liberté de conscience et ne reconnaît, ne salarie ni ne subventionne aucun culte.`,
      definitions: `Commune de Paris : insurrection des Parisiens (mars-mai 1871) contre le gouvernement, écrasée lors de la « semaine sanglante ».
Lois constitutionnelles de 1875 : lois qui organisent les pouvoirs de la IIIe République (Chambre des députés, Sénat, président).
Laïcité : principe de séparation entre l'État et les religions ; l'État est neutre et garantit la liberté de conscience.
École laïque : école publique neutre sur le plan religieux.
Affaire Dreyfus : erreur judiciaire contre le capitaine Alfred Dreyfus, officier juif accusé à tort de trahison (1894).
Antisémitisme : hostilité envers les Juifs.
Dreyfusard : partisan de la révision du procès et de l'innocence de Dreyfus.`,
      notions: [
        ['Connaître les débuts difficiles de la IIIe République.',
          { q: 'Qu’est-ce que la Commune de Paris et comment se termine-t-elle ?',
            r: 'La Commune de Paris est une insurrection des Parisiens, de mars à mai 1871, contre le gouvernement installé à Versailles, qui vient de signer la paix avec l’Allemagne. Elle est écrasée par l’armée lors de la « semaine sanglante » (21-28 mai 1871), qui fait des milliers de morts.' },
          { q: 'Montrez que la République est fragile entre 1870 et 1879.',
            r: 'Proclamée le 4 septembre 1870 dans la défaite, la République doit accepter une paix très dure (traité de Francfort, 1871 : perte de l’Alsace et de la Moselle, indemnité de guerre). Les élections de février 1871 donnent une majorité monarchiste à l’Assemblée, qui écrase la Commune de Paris dans le sang. Les monarchistes espèrent restaurer un roi, mais se divisent ; la République n’est inscrite dans les lois constitutionnelles qu’en 1875, à une voix de majorité (amendement Wallon). Ce n’est qu’en 1879, quand les républicains contrôlent la Chambre, le Sénat et la présidence, que le régime est solidement installé.' }],
        ['Identifier les symboles de la République.',
          { q: 'Citez trois symboles de la République adoptés ou affirmés sous la IIIe République.',
            r: 'La Marseillaise (hymne national en 1879), le 14 juillet (fête nationale en 1880), la devise « Liberté, Égalité, Fraternité », le drapeau tricolore et Marianne.' },
          { q: 'Expliquez pourquoi les républicains s’appuient sur des symboles pour enraciner la République à partir de 1879.',
            r: 'Les républicains veulent rassembler tous les Français autour du régime et l’associer à l’héritage de la Révolution. Le 14 juillet, choisi comme fête nationale en 1880, rappelle la prise de la Bastille et la Fête de la Fédération (unité nationale) ; la Marseillaise devient l’hymne en 1879 ; la devise est inscrite sur les bâtiments publics ; les bustes de Marianne entrent dans les mairies. Ces symboles, présents dans la vie quotidienne (fêtes, écoles, mairies, monnaies, timbres), créent une culture commune et un attachement affectif à la République.' }],
        ['Connaître les lois Ferry et le rôle de l’école républicaine.',
          { e: 'Document : Jean Geoffroy, En classe, le travail des petits, huile sur toile, 1889.', fig: 'h43-geoffroy-classe.jpg', src: 'Domaine public, Wikimedia Commons',
            q: 'Quelles lois rendent l’école primaire gratuite, obligatoire et laïque ? Relevez sur le tableau deux éléments de la vie de classe.',
            r: 'Les lois Ferry de 1881 (gratuité) et 1882 (obligation de 6 à 13 ans et laïcité de l’enseignement public). Sur le tableau, on voit des élèves en blouse assis sur de longs bancs-pupitres, qui écrivent sur des ardoises ou des cahiers, une institutrice qui surveille le travail, et un tableau affiché au mur.' },
          { e: 'Document : Jean Geoffroy, En classe, le travail des petits, huile sur toile, 1889.', fig: 'h43-geoffroy-classe.jpg', src: 'Domaine public, Wikimedia Commons',
            q: 'Expliquez le rôle de l’école dans l’enracinement de la République.',
            r: 'Avec les lois Ferry (1881-1882), tous les enfants de 6 à 13 ans doivent être instruits, gratuitement, dans une école publique laïque. L’école apprend à lire, écrire et compter, mais aussi à aimer la patrie et la République : instruction civique, histoire de France, cartes du pays, morale laïque. Les instituteurs et institutrices, formés dans les écoles normales, diffusent ces valeurs dans toutes les communes et le français recule les langues régionales. L’école forme ainsi de futurs citoyens attachés à la République, alors que l’Église catholique est souvent hostile au régime.' }],
        ['Comprendre la mairie et la caserne comme lieux de la culture républicaine.',
          { q: 'Que change la loi de 1884 pour les maires ?',
            r: 'La loi municipale de 1884 prévoit que, dans toutes les communes (sauf Paris), le maire est élu par le conseil municipal, lui-même élu au suffrage universel masculin.' },
          { q: 'Montrez que la mairie et la caserne contribuent, comme l’école, à construire une culture républicaine.',
            r: 'La mairie, souvent construite à côté de l’école, devient le centre de la vie civique du village : on y vote, on y célèbre les mariages civils, on y affiche les lois ; le buste de Marianne et la devise y sont présents. Avec l’élection des maires (1884), les citoyens participent à la vie locale. La caserne, avec le service militaire obligatoire et universel (loi de 1889, puis de 1905), brasse des jeunes hommes de toutes les régions et de tous les milieux, leur apprend le français et l’amour de la patrie, dans l’esprit de revanche sur l’Allemagne.' }],
        ['Connaître les grandes libertés établies par la IIIe République.',
          { q: 'Citez deux libertés fondamentales reconnues par des lois au début des années 1880 ou en 1901.',
            r: 'La liberté de réunion (1881), la liberté de la presse (loi du 29 juillet 1881), la liberté syndicale (1884), la liberté d’association (loi du 1er juillet 1901).' },
          { q: 'Montrez que la IIIe République est un régime qui étend les libertés.',
            r: 'Contrairement au Second Empire, la IIIe République fonde son action sur les libertés héritées de 1789 : liberté de réunion et liberté de la presse en 1881 (fin de la censure préalable), liberté syndicale en 1884, liberté d’association en 1901, et suffrage universel masculin pour élire les députés. Elle établit aussi la laïcité de l’école (1882) puis de l’État (1905), qui garantit la liberté de conscience. Ces lois forment encore le cœur de nos libertés publiques ; elles ont toutefois des limites, puisque les femmes restent exclues du vote et que les colonisés n’en bénéficient pas.' }],
        ['Comprendre l’affaire Dreyfus.',
          { q: 'Qui est Alfred Dreyfus et de quoi est-il accusé en 1894 ?',
            r: 'Alfred Dreyfus est un capitaine de l’armée française, juif et alsacien. En 1894, il est accusé à tort d’avoir livré des secrets militaires à l’Allemagne, condamné pour trahison et déporté au bagne de l’île du Diable, en Guyane.' },
          { q: 'Expliquez pourquoi l’affaire Dreyfus divise profondément la France et comment elle se termine.',
            r: 'Malgré des preuves de son innocence (le vrai coupable est le commandant Esterhazy, acquitté en 1898), l’armée refuse de reconnaître son erreur. La France se divise : les dreyfusards (Émile Zola avec « J’accuse… ! » dans L’Aurore, le 13 janvier 1898, Jean Jaurès, la Ligue des droits de l’homme) défendent la vérité, la justice et les droits de l’individu ; les antidreyfusards, nationalistes et souvent antisémites, défendent l’honneur de l’armée. L’affaire révèle la force de l’antisémitisme. Dreyfus est gracié en 1899 puis réhabilité en 1906, ce qui renforce les républicains.' }],
        ['Connaître la loi de séparation des Églises et de l’État.',
          { e: 'Document : « Article 1 : La République assure la liberté de conscience. Elle garantit le libre exercice des cultes sous les seules restrictions édictées ci-après dans l’intérêt de l’ordre public. Article 2 : La République ne reconnaît, ne salarie ni ne subventionne aucun culte. » Loi du 9 décembre 1905.',
            q: 'Quelle loi est citée dans ce document ? Relevez ce que la République garantit et ce qu’elle cesse de faire.',
            r: 'Il s’agit de la loi de séparation des Églises et de l’État du 9 décembre 1905. La République garantit la liberté de conscience et le libre exercice des cultes ; elle cesse de reconnaître, de payer (salarier) les prêtres, pasteurs et rabbins, et de subventionner les cultes.' },
          { e: 'Document : « Article 1 : La République assure la liberté de conscience. Elle garantit le libre exercice des cultes sous les seules restrictions édictées ci-après dans l’intérêt de l’ordre public. Article 2 : La République ne reconnaît, ne salarie ni ne subventionne aucun culte. » Loi du 9 décembre 1905.',
            q: 'Expliquez ce qu’est la laïcité et pourquoi la loi de 1905 marque une étape essentielle de son histoire.',
            r: 'La laïcité est la séparation entre l’État et les religions : l’État est neutre, il ne favorise aucune religion et garantit à chacun la liberté de croire ou de ne pas croire et d’exercer son culte dans le respect de l’ordre public. Depuis le Concordat de 1801, l’État reconnaissait et payait les cultes catholique, protestant et juif. Après la laïcisation de l’école (1882), et dans un contexte de forte opposition entre républicains et Église catholique, aggravée par l’affaire Dreyfus, la loi de 1905 met fin au Concordat : les religions deviennent une affaire privée. Elle reste aujourd’hui le fondement de la laïcité française.' }],
      ],
    },
    {
      nom: 'Conditions féminines dans une société en mutation',
      synthese: `**Les femmes en France au XIXe siècle**

**Une infériorité juridique** : le **Code civil (1804)** place la femme mariée sous l'autorité de son mari (« La femme doit obéissance à son mari », article 213). Elle ne peut ni travailler, ni ouvrir un compte, ni gérer ses biens sans son autorisation. Le divorce, créé en 1792, est supprimé en 1816 et rétabli en **1884**.

**Une exclusion politique** : les femmes ne votent pas, même après 1848.

**Des conditions de vie diverses** :
- **bourgeoises** : on attend d'elles qu'elles tiennent la maison, reçoivent et élèvent les enfants ; elles dirigent les domestiques ;
- **paysannes** : elles travaillent aux champs et à la ferme, en plus des tâches domestiques ;
- **ouvrières** : nombreuses dans le textile, payées environ deux fois moins que les hommes ; lois de **1892** (limitation de la durée du travail, interdiction du travail de nuit) ;
- **domestiques**, souvent jeunes femmes venues de la campagne.

**L'accès à l'instruction progresse** : lois Ferry pour les filles comme pour les garçons ; **loi Camille Sée (1880)** créant les lycées de jeunes filles ; Julie-Victoire **Daubié** première bachelière (1861) ; Madeleine **Brès** première femme docteure en médecine (1875) ; **Marie Curie**, prix Nobel en 1903 et 1911.

**Des revendications** : des femmes militent pour l'égalité et le droit de vote (Hubertine **Auclert**, le journal *La Citoyenne*, 1881) ; Louise **Michel** participe à la Commune. En **1907**, les femmes mariées peuvent disposer librement de leur salaire.`,
      definitions: `Code civil : recueil de lois de 1804 qui organise la vie civile (famille, propriété, contrats).
Incapacité juridique : situation d'une personne qui ne peut accomplir seule certains actes juridiques ; c'est le cas de la femme mariée au XIXe siècle.
Féminisme : mouvement qui lutte pour l'égalité des droits entre les femmes et les hommes.
Suffragette : militante pour le droit de vote des femmes (surtout au Royaume-Uni au début du XXe siècle).
Divorce : dissolution légale du mariage (rétabli en France en 1884).`,
      notions: [
        ['Connaître le statut juridique des femmes défini par le Code civil.',
          { e: 'Document : « Le mari doit protection à sa femme, la femme obéissance à son mari. » Code civil, article 213, 1804.',
            q: 'Que révèle cet article sur la place de la femme mariée ?',
            r: 'Il montre que la femme mariée est soumise à l’autorité de son mari : elle lui doit obéissance, tandis que lui doit la protéger. Elle est placée dans une position d’infériorité juridique.' },
          { e: 'Document : « Le mari doit protection à sa femme, la femme obéissance à son mari. » Code civil, article 213, 1804.',
            q: 'Montrez que le Code civil fait de la femme mariée une « mineure » juridique, et indiquez une évolution avant 1914.',
            r: 'Le Code civil de 1804 place la femme mariée sous l’autorité de son mari : elle lui doit obéissance, doit le suivre là où il décide de résider, ne peut pas travailler, ouvrir un compte, signer un contrat, gérer ses biens ou aller en justice sans son autorisation. Le mari exerce seul l’autorité sur les enfants. Elle est donc juridiquement traitée comme une mineure. Quelques évolutions ont lieu avant 1914 : le divorce est rétabli en 1884 (loi Naquet) et, en 1907, les femmes mariées obtiennent le droit de disposer librement de leur salaire. L’article 213 n’est modifié qu’en 1938.' }],
        ['Comparer les conditions des femmes selon les milieux sociaux.',
          { q: 'Quel rôle la société du XIXe siècle attribue-t-elle aux femmes de la bourgeoisie ?',
            r: 'On attend d’elles qu’elles se consacrent au foyer : tenir la maison, diriger les domestiques, éduquer les enfants, recevoir et faire des œuvres de charité. Le travail salarié est jugé peu convenable pour elles.' },
          { q: 'Comparez la vie d’une bourgeoise, d’une paysanne et d’une ouvrière au XIXe siècle.',
            r: 'La bourgeoise ne travaille généralement pas hors de chez elle : maîtresse de maison, elle dirige des domestiques, élève les enfants, reçoit et pratique la charité ; elle reçoit une instruction limitée destinée à en faire une bonne épouse. La paysanne travaille aux champs et à la ferme (soin des animaux, jardin, marché) tout en assurant les tâches domestiques et l’éducation des enfants. L’ouvrière travaille de longues heures à l’usine, souvent dans le textile, pour un salaire environ deux fois inférieur à celui d’un homme, puis assume les tâches du foyer : c’est une « double journée ». Toutes partagent l’infériorité juridique et l’exclusion politique.' }],
        ['Connaître le travail des femmes dans l’industrie.',
          { q: 'Dans quel secteur industriel les ouvrières sont-elles particulièrement nombreuses au XIXe siècle ?',
            r: 'Dans le textile (filatures, tissages), ainsi que dans la confection et l’habillement.' },
          { q: 'Expliquez pourquoi le travail des ouvrières suscite des débats au XIXe siècle et quelles lois l’encadrent.',
            r: 'Les ouvrières, nombreuses dans le textile, travaillent dans des conditions très dures et sont payées environ moitié moins que les hommes, ce qui fait d’elles une main-d’œuvre recherchée par les patrons. Beaucoup jugent que le travail en usine éloigne les femmes du foyer et nuit à la famille et à la santé des mères ; certains ouvriers y voient aussi une concurrence. L’État intervient : la loi de 1892 limite la durée du travail des femmes (11 heures par jour) et interdit leur travail de nuit, puis une loi de 1909 accorde un congé de maternité (non payé) sans perte de l’emploi.' }],
        ['Mesurer les progrès de l’instruction des filles.',
          { q: 'Qui est Julie-Victoire Daubié ?',
            r: 'Julie-Victoire Daubié est la première femme à obtenir le baccalauréat en France, en 1861, à Lyon.' },
          { q: 'Montrez que l’accès des filles à l’instruction progresse dans la seconde moitié du XIXe siècle, avec des limites.',
            r: 'La loi Falloux (1850) puis la loi Duruy (1867) demandent l’ouverture d’écoles de filles dans les communes. Les lois Ferry (1881-1882) rendent l’école primaire gratuite, obligatoire et laïque pour les filles comme pour les garçons. La loi Camille Sée (1880) crée des lycées publics de jeunes filles et l’École normale supérieure de Sèvres forme leurs professeures. Quelques pionnières accèdent à l’enseignement supérieur : Julie-Victoire Daubié, première bachelière (1861), Madeleine Brès, première docteure en médecine (1875), Marie Curie, prix Nobel en 1903 et 1911. Mais les programmes des filles restent différents (pas de latin, pas de baccalauréat préparé dans les lycées de filles avant 1924), et l’instruction vise souvent à former de bonnes épouses et mères.' }],
        ['Connaître les revendications féministes.',
          { q: 'Qui est Hubertine Auclert ?',
            r: 'Hubertine Auclert est une militante féministe française qui lutte pour le droit de vote des femmes ; elle fonde en 1881 le journal La Citoyenne et refuse de payer ses impôts tant qu’elle ne peut pas voter.' },
          { q: 'Présentez les principales revendications des féministes françaises à la fin du XIXe siècle et leurs moyens d’action.',
            r: 'Les féministes réclament l’égalité civile (fin de l’obéissance au mari, libre disposition de leur salaire et de leurs biens, droit au divorce), l’égalité dans l’éducation et l’accès aux professions, l’égalité des salaires et, de plus en plus, le droit de vote et d’éligibilité. Pour cela, elles créent des journaux (La Citoyenne d’Hubertine Auclert en 1881, La Fronde de Marguerite Durand en 1897), des associations et des congrès, mènent des pétitions et des actions symboliques (refus de l’impôt, candidatures). Elles obtiennent quelques avancées (divorce en 1884, libre disposition du salaire en 1907), mais pas le droit de vote avant 1944.' }],
        ['Connaître des femmes engagées dans la vie publique au XIXe siècle.',
          { q: 'Quel rôle Louise Michel joue-t-elle en 1871 ?',
            r: 'Louise Michel, institutrice, participe activement à la Commune de Paris en 1871 (elle combat sur les barricades et soigne les blessés). Condamnée, elle est déportée en Nouvelle-Calédonie.' },
          { q: 'Montrez, à partir de deux exemples, que des femmes participent à la vie politique et scientifique malgré leur exclusion.',
            r: 'Bien qu’exclues du vote et de nombreuses professions, des femmes s’engagent : Louise Michel, institutrice, combat pendant la Commune de Paris (1871), est déportée en Nouvelle-Calédonie, puis devient une figure du mouvement anarchiste ; Hubertine Auclert milite pour le suffrage des femmes. Dans les sciences, Marie Curie, d’origine polonaise, découvre avec Pierre Curie le polonium et le radium ; elle reçoit le prix Nobel de physique en 1903 et celui de chimie en 1911 et devient la première femme professeure à la Sorbonne. Ces parcours montrent que des femmes font évoluer la société, même si l’égalité reste lointaine.' }],
        ['Comprendre la place des femmes dans la famille et la société en mutation.',
          { q: 'En quelle année le divorce est-il rétabli en France ?',
            r: 'En 1884, par la loi Naquet (il avait été créé en 1792 puis supprimé en 1816).' },
          { q: 'Montrez que la société française change au XIXe siècle, mais que la condition des femmes n’évolue que lentement.',
            r: 'La France se transforme profondément : industrialisation, exode rural, croissance des villes, suffrage universel masculin, école gratuite et obligatoire, République. De nouveaux emplois s’ouvrent aux femmes (ouvrières, employées de bureau et de grands magasins, institutrices, infirmières) et leur instruction progresse. Pourtant, leur infériorité juridique héritée du Code civil demeure, elles restent exclues de la citoyenneté politique et sont moins payées que les hommes. Les avancées (divorce en 1884, lois de protection du travail en 1892, libre disposition du salaire en 1907) sont limitées : l’égalité politique n’arrive qu’en 1944.' }],
      ],
    },
  ],
};

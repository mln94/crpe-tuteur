// Histoire 5e · Thème 1 · Chrétientés et islam (VIe-XIIIe siècles), des mondes en contact
const V = {
  constantinople: [28.98, 41.01], rome: [12.48, 41.9], aix: [6.08, 50.78], ravenne: [12.2, 44.42],
  mecque: [39.83, 21.42], medine: [39.61, 24.47], damas: [36.29, 33.51], bagdad: [44.36, 33.31], cordoue: [-4.78, 37.89],
  jerusalem: [35.22, 31.77], venise: [12.33, 45.44], tolede: [-4.02, 39.86], palerme: [13.36, 38.12], caire: [31.24, 30.04],
};
const pt = (v, num, label) => ({ lon: v[0], lat: v[1], num, label });

module.exports = {
  discipline: 'histoire', classe: '5e',
  thematique: 'Chrétientés et islam (VIe-XIIIe siècles), des mondes en contact',
  figures(L) {
    L.carte({ nom: 'h51-carte-chretientes.svg', titre: 'Quatre villes des mondes chrétiens (VIe-IXe siècles)', etendue: [[-6, 33], [42, 54]], contourPays: false,
      points: [pt(V.aix, 1), pt(V.rome, 2), pt(V.constantinople, 3), pt(V.ravenne, 4)],
      textes: [{ lon: 18, lat: 36.5, texte: 'Mer Méditerranée', italique: true, taille: 13 }, { lon: 34.5, lat: 43.4, texte: 'Mer Noire', italique: true, taille: 12 }],
      source: 'Fond de carte : Natural Earth (côtes actuelles)' });
    L.carte({ nom: 'h51-carte-islam.svg', titre: 'Cinq villes du monde musulman (VIIe-XIIIe siècles)', etendue: [[-10, 17], [50, 45]], contourPays: false,
      points: [pt(V.mecque, 1), pt(V.medine, 2), pt(V.damas, 3), pt(V.bagdad, 4), pt(V.cordoue, 5)],
      textes: [{ lon: 18, lat: 35.5, texte: 'Mer Méditerranée', italique: true, taille: 13 }, { lon: 37.6, lat: 20.3, texte: 'Mer Rouge', italique: true, taille: 11 }, { lon: 15, lat: 25, texte: 'Sahara', italique: true, taille: 12 }],
      source: 'Fond de carte : Natural Earth (côtes actuelles)' });
    L.carte({ nom: 'h51-carte-mediterranee-echanges.svg', titre: 'Des lieux de contact en Méditerranée (XIe-XIIIe siècles)', etendue: [[-10, 28], [46, 48]], contourPays: false,
      points: [pt(V.tolede, 'A'), pt(V.palerme, 'B'), pt(V.venise, 'C'), pt(V.jerusalem, 'D')],
      textes: [{ lon: 18, lat: 34.5, texte: 'Mer Méditerranée', italique: true, taille: 13 }],
      source: 'Fond de carte : Natural Earth (côtes actuelles)' });
    L.frise({ nom: 'h51-frise-lettres.svg', titre: 'Frise chronologique (VIe-XIIIe siècles)', debut: 500, fin: 1300, pas: 100,
      evenements: [
        { date: 527, texte: 'A', haut: true, num: true }, { date: 622, texte: 'B', haut: false, num: true }, { date: 800, texte: 'C', haut: true, num: true },
        { date: 1054, texte: 'D', haut: false, num: true }, { date: 1099, texte: 'E', haut: true, num: true }, { date: 1258, texte: 'F', haut: false, num: true },
      ] });
    L.frise({ nom: 'h51-frise-islam.svg', titre: 'Les débuts de l’islam et l’Empire arabo-musulman', debut: 600, fin: 1300, pas: 100,
      evenements: [
        { date: 622, texte: '622\nHégire', haut: true, ancre: 'end', niveau: 2 }, { date: 632, texte: '632 Mort de Mahomet', haut: false, ancre: 'start' },
        { date: 711, texte: '711\nDébut de la conquête de l’Espagne', haut: true, niveau: 3, ancre: 'start' }, { date: 750, texte: '750 Les Abbassides remplacent les Omeyyades', haut: false, niveau: 2, ancre: 'start' },
        { date: 762, texte: '762 Fondation de Bagdad', haut: false, niveau: 3, ancre: 'start' }, { date: 1258, texte: '1258\nPrise de Bagdad\npar les Mongols', haut: true, niveau: 2 },
      ],
      periodes: [{ de: 661, a: 750, texte: 'Omeyyades', couleur: '#16a34a', rang: 0 }, { de: 750, a: 1258, texte: 'Califat abbasside', couleur: '#2563eb', rang: 0 }] });
  },
  sousThemes: [
    {
      nom: 'Byzance et l’Europe carolingienne',
      synthese: `**Byzance et l'Europe carolingienne (VIe-XIe siècles)**

**L'Empire byzantin** est l'Empire romain d'Orient, qui survit à la chute de Rome (476). Capitale : **Constantinople**, sur le Bosphore, carrefour entre Europe et Asie. On y parle grec.
- **Justinien** (527-565) veut restaurer l'unité de l'Empire romain : reconquête de l'Afrique du Nord, de l'Italie et du sud de l'Espagne ; **Code de Justinien** (droit romain) ; construction de **Sainte-Sophie** (consacrée en 537).
- Le **basileus** (empereur byzantin) est considéré comme l'élu de Dieu : il gouverne, commande l'armée et protège l'Église.

**L'Europe carolingienne** : **Charlemagne**, roi des Francs (768), est couronné **empereur d'Occident à Rome par le pape Léon III, à Noël 800**.
- Il gouverne avec des **comtes**, contrôlés par les **missi dominici**, et diffuse ses ordres par des **capitulaires**. Résidence principale : **Aix-la-Chapelle**.
- **Renaissance carolingienne** : écoles, copie des manuscrits, **minuscule caroline**, savants comme Alcuin.
- **Traité de Verdun (843)** : l'empire est partagé entre les trois petits-fils de Charlemagne.

**Deux chrétientés** : catholique (latine, autour du pape de Rome) et orthodoxe (grecque, autour du patriarche de Constantinople). En **1054**, le **schisme** les sépare durablement.`,
      definitions: `Basileus : titre de l'empereur byzantin, chef politique et militaire, protecteur de l'Église.
Empire byzantin : nom donné par les historiens à l'Empire romain d'Orient, de 476 (ou 330) à 1453.
Missi dominici : « envoyés du maître », inspecteurs envoyés par deux par Charlemagne pour contrôler les comtes.
Capitulaire : texte de loi de l'empereur carolingien, divisé en articles (capitula).
Schisme : séparation entre deux Églises chrétiennes (1054 : catholiques et orthodoxes).
Patriarche : chef de l'Église de Constantinople.
Minuscule caroline : écriture claire et régulière diffusée sous les Carolingiens.`,
      notions: [
        ['Connaître le projet de Justinien et le situer dans le temps.',
          { q: 'Qui est Justinien ? Précisez sa fonction, l’empire qu’il dirige, sa capitale et la période de son règne.',
            r: 'Justinien est un empereur byzantin (basileus) qui règne de 527 à 565 sur l’Empire romain d’Orient, ou Empire byzantin. Sa capitale est Constantinople.' },
          { q: 'Expliquez en quoi le règne de Justinien (527-565) traduit la volonté de restaurer l’ancien Empire romain. Donnez trois réalisations.',
            r: 'Justinien veut reconstituer l’unité de l’Empire romain : ses armées reconquièrent l’Afrique du Nord (sur les Vandales), l’Italie (sur les Ostrogoths) et le sud de l’Espagne. Il fait rassembler le droit romain dans le Code de Justinien (Corpus juris civilis), qui inspirera le droit européen. Il fait aussi construire la basilique Sainte-Sophie de Constantinople, consacrée en 537, symbole de la puissance d’un empire chrétien.' }],
        ['Identifier les attributs du pouvoir du basileus à partir d’une œuvre.',
          { e: 'Document : mosaïque de l’empereur Justinien, basilique Saint-Vital de Ravenne (Italie), vers 547 (détail).', fig: 'h51-justinien-ravenne.jpg', src: 'Photo : Petar Milošević, CC BY-SA 4.0, Wikimedia Commons',
            q: 'Relevez sur cette mosaïque trois éléments qui montrent que le personnage est un empereur au pouvoir sacré.',
            r: 'Le personnage porte une couronne ornée de pierres précieuses et de perles, un manteau de pourpre (couleur réservée à l’empereur) fermé par une riche fibule, et sa tête est entourée d’un nimbe (auréole), signe de sainteté : il est présenté comme l’élu de Dieu.' },
          { e: 'Document : mosaïque de l’empereur Justinien, basilique Saint-Vital de Ravenne (Italie), vers 547 (détail). Dans la mosaïque complète, Justinien est entouré de soldats et d’hommes d’Église et porte une offrande pour l’église.', fig: 'h51-justinien-ravenne.jpg', src: 'Photo : Petar Milošević, CC BY-SA 4.0, Wikimedia Commons',
            q: 'À partir de ce document et de vos connaissances, expliquez pourquoi le basileus est à la fois un chef politique et un chef religieux.',
            r: 'Le nimbe et la couronne montrent que l’empereur est considéré comme l’élu de Dieu et son représentant sur terre. Dans la mosaïque complète, il est placé entre les soldats (chef de l’armée) et les clercs (protecteur de l’Église) et apporte une offrande : il gouverne, fait les lois et commande l’armée, mais il protège aussi l’Église, convoque les conciles et nomme le patriarche de Constantinople. Le pouvoir politique et le pouvoir religieux sont donc étroitement liés.' }],
        ['Localiser les grandes villes des mondes chrétiens.',
          { e: 'Document : carte de quatre villes des mondes chrétiens (VIe-IXe siècles).', fig: 'h51-carte-chretientes.svg',
            q: 'Nommez les villes numérotées 1, 2 et 3 sur la carte.',
            r: '1 : Aix-la-Chapelle, résidence principale de Charlemagne. 2 : Rome, siège du pape. 3 : Constantinople, capitale de l’Empire byzantin.' },
          { e: 'Document : carte de quatre villes des mondes chrétiens (VIe-IXe siècles).', fig: 'h51-carte-chretientes.svg',
            q: 'Identifiez les villes 3 et 4, puis expliquez ce qui relie la ville 4 à la ville 3 au VIe siècle.',
            r: 'La ville 3 est Constantinople, capitale de l’Empire byzantin ; la ville 4 est Ravenne, en Italie. Au VIe siècle, Justinien reconquiert l’Italie : Ravenne devient le siège du pouvoir byzantin en Italie (exarchat de Ravenne). Les mosaïques de la basilique Saint-Vital, qui représentent Justinien et Théodora, en témoignent.' }],
        ['Expliquer la situation de Constantinople, carrefour entre l’Europe et l’Asie.',
          { q: 'Sur quel détroit se trouve Constantinople et entre quels continents ?',
            r: 'Constantinople est située sur le Bosphore, détroit qui relie la mer Noire à la mer de Marmara (et donc à la Méditerranée), entre l’Europe et l’Asie.' },
          { q: 'Expliquez pourquoi la situation de Constantinople en fait à la fois une ville riche et difficile à prendre.',
            r: 'Située sur le Bosphore, entre l’Europe et l’Asie et entre la mer Noire et la Méditerranée, Constantinople contrôle des routes commerciales majeures : elle reçoit les produits d’Orient (soie, épices) et d’Europe et prélève des taxes, ce qui l’enrichit. Elle est entourée d’eau sur trois côtés (Bosphore, Corne d’Or, mer de Marmara) et protégée du côté terrestre par de puissantes murailles, dites théodosiennes : elle résiste à de nombreux sièges jusqu’en 1204 (prise par les croisés) puis 1453 (prise par les Ottomans).' }],
        ['Connaître Sainte-Sophie, symbole de l’Empire byzantin chrétien.',
          { e: 'Document : la basilique Sainte-Sophie à Istanbul (ancienne Constantinople), photographie de 2013.', fig: 'h51-sainte-sophie.jpg', src: 'Photo : Arild Vågen, CC BY-SA 3.0, Wikimedia Commons',
            q: 'Quel empereur a fait construire cet édifice et quelle était sa fonction au VIe siècle ?',
            r: 'Sainte-Sophie a été construite sous l’empereur Justinien et consacrée en 537. C’était la grande église (basilique) de Constantinople, siège du patriarche et lieu des grandes cérémonies impériales.' },
          { e: 'Document : la basilique Sainte-Sophie à Istanbul (ancienne Constantinople), photographie de 2013.', fig: 'h51-sainte-sophie.jpg', src: 'Photo : Arild Vågen, CC BY-SA 3.0, Wikimedia Commons',
            q: 'Les minarets visibles sur la photographie ne datent pas de Justinien. Expliquez leur présence et ce qu’elle révèle de l’histoire de la ville.',
            r: 'Les minarets ont été ajoutés après la prise de Constantinople par les Turcs ottomans en 1453 : le sultan Mehmed II transforme la basilique en mosquée. L’édifice, construit comme église chrétienne au VIe siècle (consacrée en 537), témoigne ainsi de la succession des pouvoirs et des religions dans la ville, de l’Empire byzantin chrétien à l’Empire ottoman musulman.' }],
        ['Dater et expliquer le schisme de 1054.',
          { q: 'Que se passe-t-il en 1054 entre les chrétiens d’Orient et d’Occident ?',
            r: 'En 1054, c’est le schisme : l’Église chrétienne se sépare entre l’Église catholique (latine, dirigée par le pape de Rome) et l’Église orthodoxe (grecque, autour du patriarche de Constantinople). Le légat du pape et le patriarche s’excommunient mutuellement.' },
          { q: 'Expliquez les causes du schisme de 1054.',
            r: 'Les deux chrétientés s’éloignent depuis longtemps : elles n’ont pas la même langue (latin en Occident, grec en Orient) ni les mêmes pratiques religieuses (pain levé ou non pour l’eucharistie, mariage des prêtres autorisé en Orient). Surtout, elles s’opposent sur l’autorité : le pape affirme sa primauté sur toute l’Église, ce que refuse le patriarche de Constantinople. S’y ajoute un désaccord théologique (le Filioque, dans le Credo). En 1054, le légat du pape et le patriarche s’excommunient mutuellement : c’est la rupture.' }],
        ['Connaître le couronnement impérial de Charlemagne.',
          { q: 'Où, quand et par qui Charlemagne est-il couronné empereur ?',
            r: 'Charlemagne est couronné empereur à Rome, le jour de Noël de l’an 800, par le pape Léon III, dans la basilique Saint-Pierre.' },
          { q: 'Expliquez ce que le couronnement de l’an 800 révèle des relations entre Charlemagne et la papauté.',
            r: 'Le couronnement scelle une alliance : Charlemagne protège le pape (il l’a défendu contre les Lombards et contre ses opposants à Rome) et le pape lui donne en retour la dignité impériale, qui fait de lui l’héritier des empereurs romains d’Occident. Le fait que le pape pose la couronne montre que le pouvoir de l’empereur est présenté comme venant de Dieu, par l’intermédiaire de l’Église ; il pourra aussi servir aux papes à affirmer leur supériorité. En retour, l’empereur se veut le protecteur et le propagateur de la foi chrétienne.' }],
        ['Expliquer comment Charlemagne gouverne son empire.',
          { q: 'Quel est le rôle des missi dominici sous Charlemagne ?',
            r: 'Les missi dominici (« envoyés du maître ») vont par deux, un laïc et un ecclésiastique, inspecter les comtés : ils vérifient que les comtes appliquent les ordres de l’empereur et rendent la justice, puis lui font un rapport.' },
          { q: 'Montrez comment Charlemagne parvient à contrôler un très vaste empire.',
            r: 'L’empire est divisé en environ 300 comtés confiés à des comtes, qui rendent la justice, lèvent les troupes et font appliquer les ordres. Charlemagne les contrôle grâce aux missi dominici, qui les inspectent. Il diffuse ses décisions par des capitulaires, textes de loi valables dans tout l’empire. Il s’appuie aussi sur l’Église (évêques, abbés), sur le serment de fidélité que lui prêtent les hommes libres et sur les assemblées annuelles. Il réside principalement à Aix-la-Chapelle, à partir des années 790.' }],
        ['Caractériser la renaissance carolingienne.',
          { q: 'Qu’appelle-t-on la « minuscule caroline » ?',
            r: 'C’est une écriture claire et régulière, avec des lettres minuscules bien séparées, mise au point dans les ateliers de copistes (scriptoria) à l’époque carolingienne. Elle facilite la lecture et la copie des manuscrits ; nos lettres minuscules actuelles en dérivent.' },
          { q: 'Expliquez ce qu’est la « renaissance carolingienne » et pourquoi Charlemagne la soutient.',
            r: 'Charlemagne encourage la culture : il fait venir des savants à sa cour, comme Alcuin, demande que les monastères et les évêchés ouvrent des écoles, fait copier de nombreux manuscrits (textes religieux et auteurs antiques) en minuscule caroline. Il veut former des clercs instruits capables de bien lire la Bible, de célébrer correctement les offices et d’administrer l’empire : la culture sert la foi chrétienne et le gouvernement.' }],
        ['Connaître le traité de Verdun et la fragmentation de l’Empire carolingien.',
          { q: 'Que décide le traité de Verdun en 843 ?',
            r: 'Le traité de Verdun partage l’Empire carolingien entre les trois petits-fils de Charlemagne : Charles le Chauve reçoit la Francie occidentale, Louis le Germanique la Francie orientale et Lothaire la Francie médiane, avec le titre d’empereur.' },
          { q: 'Expliquez pourquoi l’Empire carolingien se divise moins de trente ans après la mort de Charlemagne (814).',
            r: 'Chez les Francs, le royaume est considéré comme un patrimoine partagé entre les fils du souverain. Après Louis le Pieux, ses fils se font la guerre et le traité de Verdun (843) partage l’empire en trois royaumes. L’empire est aussi difficile à tenir : il est très vaste, les comtes deviennent de plus en plus indépendants et rendent leurs charges héréditaires, et les invasions (Vikings, Sarrasins, Hongrois) l’affaiblissent. Le pouvoir se morcelle au profit des seigneurs locaux.' }],
        ['Ordonner des événements de l’histoire des chrétientés et de l’islam (VIe-XIIIe siècles).',
          { e: 'Document : frise chronologique (VIe-XIIIe siècles). Les lettres A à F sont placées aux dates 527, 622, 800, 1054, 1099 et 1258.', fig: 'h51-frise-lettres.svg',
            q: 'Associez chaque lettre de la frise à l’un de ces événements : Hégire ; couronnement de Charlemagne ; schisme entre catholiques et orthodoxes ; prise de Bagdad par les Mongols ; début du règne de Justinien ; prise de Jérusalem par les croisés.',
            r: 'A (527) : début du règne de Justinien. B (622) : Hégire. C (800) : couronnement de Charlemagne. D (1054) : schisme entre catholiques et orthodoxes. E (1099) : prise de Jérusalem par les croisés. F (1258) : prise de Bagdad par les Mongols.' },
          { e: 'Document : frise chronologique (VIe-XIIIe siècles). Les lettres A à F sont placées aux dates 527, 622, 800, 1054, 1099 et 1258.', fig: 'h51-frise-lettres.svg',
            q: 'Identifiez les événements C et D, puis expliquez ce que chacun révèle des relations entre l’Occident chrétien et Byzance.',
            r: 'C correspond au couronnement de Charlemagne comme empereur à Rome en 800 : l’Occident se donne son propre empereur, ce que Byzance, qui se considère comme le seul héritier de Rome, voit comme une concurrence. D correspond au schisme de 1054 entre catholiques et orthodoxes : la rupture religieuse consacre la séparation entre une chrétienté latine autour du pape et une chrétienté grecque autour du patriarche de Constantinople. Ces deux événements montrent l’éloignement croissant entre les deux mondes chrétiens.' }],
      ],
    },
    {
      nom: 'De la naissance de l’islam à la prise de Bagdad par les Mongols : pouvoirs, sociétés, cultures',
      synthese: `**L'islam et l'Empire arabo-musulman (VIIe-XIIIe siècles)**

**Naissance de l'islam** : en Arabie, **Mahomet** (Muhammad) prêche un monothéisme strict à La Mecque. En **622**, l'**Hégire** (départ pour Médine) marque le début du calendrier musulman. À sa mort (**632**), l'Arabie est unifiée.
- Le **Coran** rassemble la parole de Dieu (Allah) révélée à Mahomet selon les musulmans. Les **cinq piliers** : profession de foi (chahada), prière (cinq fois par jour), aumône (zakat), jeûne du mois de ramadan, pèlerinage à La Mecque (hajj).

**Un empire immense** : les **califes**, successeurs du Prophète, chefs politiques et religieux, conquièrent en un siècle un territoire allant de l'Espagne (711) à l'Indus.
- **Omeyyades** (661-750, capitale **Damas**) puis **Abbassides** (750-1258, capitale **Bagdad**, fondée en **762**).
- Divisions : **sunnites** et **chiites** ; califats rivaux (Cordoue en 929, Fatimides du Caire).
- Les chrétiens et les juifs sont des **dhimmis** (« protégés ») : ils gardent leur religion mais paient un impôt spécial et subissent des restrictions.

**Une civilisation brillante** : grandes villes (Bagdad, Cordoue, Le Caire), commerce, **Maison de la sagesse** à Bagdad, traductions des savants grecs, apports d'Al-Khwarizmi (algèbre), Ibn Sina/Avicenne (médecine), Ibn Rushd/Averroès (philosophie).

**Contacts** : guerres (croisades à partir de **1095**, prise de Jérusalem en **1099**) mais aussi échanges commerciaux et culturels (Venise, Sicile, Tolède). **1258** : les **Mongols** prennent Bagdad et mettent fin au califat abbasside.`,
      definitions: `Islam : religion monothéiste fondée sur la soumission à Dieu (Allah), dont le prophète est Mahomet.
Hégire : départ de Mahomet de La Mecque pour Médine en 622 ; début du calendrier musulman.
Coran : livre sacré des musulmans.
Calife : successeur de Mahomet, chef politique et religieux de la communauté des croyants.
Sunnites : musulmans qui suivent la sunna (tradition) et acceptent les califes successeurs du Prophète.
Chiites : musulmans qui estiment que seuls Ali, gendre de Mahomet, et ses descendants pouvaient diriger la communauté.
Dhimmi : chrétien ou juif « protégé » en terre d'islam, soumis à un impôt spécial (jizya).
Croisade : expédition militaire et pèlerinage armé des chrétiens d'Occident vers la Terre sainte (à partir de 1095).`,
      notions: [
        ['Définir l’Hégire et situer la naissance de l’islam.',
          { q: 'Qu’est-ce que l’Hégire et en quelle année a-t-elle lieu ?',
            r: 'L’Hégire est le départ de Mahomet et de ses fidèles de La Mecque vers Médine (Yathrib), en 622. Elle marque le début du calendrier musulman.' },
          { q: 'Expliquez pourquoi l’Hégire (622) est considérée comme l’acte fondateur de la communauté musulmane.',
            r: 'Persécuté à La Mecque, où sa prédication d’un dieu unique menace les cultes polythéistes et les intérêts des grandes familles, Mahomet part pour Médine en 622. Il y organise la première communauté des croyants (l’oumma), dont il est à la fois le chef religieux, politique et militaire. De Médine, il conquiert La Mecque (630) et unifie l’Arabie avant sa mort en 632. C’est pourquoi le calendrier musulman commence en 622.' }],
        ['Connaître les fondements de la foi musulmane.',
          { q: 'Citez les cinq piliers de l’islam.',
            r: 'La profession de foi (chahada : « il n’y a de dieu que Dieu et Mahomet est son prophète »), la prière cinq fois par jour, l’aumône (zakat), le jeûne pendant le mois de ramadan et le pèlerinage à La Mecque (hajj) au moins une fois dans sa vie si on le peut.' },
          { q: 'Montrez que l’islam s’inscrit dans la continuité des autres monothéismes.',
            r: 'L’islam affirme l’existence d’un dieu unique, comme le judaïsme et le christianisme. Le Coran reconnaît des prophètes de la Bible (Abraham, Moïse, Jésus), Mahomet étant présenté comme le dernier d’entre eux (le « sceau des prophètes »). Les juifs et les chrétiens sont appelés « gens du Livre » et peuvent, en terre d’islam, garder leur religion sous le statut de dhimmis. Le pèlerinage à La Mecque est aussi rattaché à Abraham, qui aurait fondé la Kaaba selon la tradition.' }],
        ['Localiser les grandes villes du monde musulman.',
          { e: 'Document : carte de cinq villes du monde musulman (VIIe-XIIIe siècles).', fig: 'h51-carte-islam.svg',
            q: 'Nommez les villes numérotées de 1 à 5 sur la carte.',
            r: '1 : La Mecque. 2 : Médine. 3 : Damas. 4 : Bagdad. 5 : Cordoue.' },
          { e: 'Document : carte de cinq villes du monde musulman (VIIe-XIIIe siècles).', fig: 'h51-carte-islam.svg',
            q: 'Pour les villes 3, 4 et 5, indiquez quel pouvoir y siège et à quelle époque.',
            r: 'Damas (3) est la capitale du califat omeyyade (661-750). Bagdad (4), fondée en 762, est la capitale du califat abbasside (750-1258). Cordoue (5) est la capitale de l’émirat omeyyade d’al-Andalus, fondé en 756 par un Omeyyade rescapé, devenu califat de Cordoue en 929. La carte montre ainsi le déplacement du centre du pouvoir et la division de l’empire.' }],
        ['Définir le calife et le comparer aux autres souverains.',
          { q: 'Qu’est-ce qu’un calife ?',
            r: 'Le calife est le successeur de Mahomet à la tête de la communauté des croyants : il est le chef politique, militaire et religieux de l’Empire musulman.' },
          { q: 'Comparez les pouvoirs du calife, du basileus byzantin et de l’empereur carolingien.',
            r: 'Les trois souverains tirent leur légitimité de Dieu et sont des chefs politiques et militaires. Le calife, successeur du Prophète, dirige aussi la communauté religieuse et la prière : il est « commandeur des croyants ». Le basileus est considéré comme l’élu de Dieu et protège l’Église, mais il ne célèbre pas le culte, assuré par le patriarche. L’empereur carolingien est sacré et couronné par le pape : il protège l’Église et diffuse la foi, mais le pouvoir religieux appartient au pape et aux évêques.' }],
        ['Connaître les dynasties omeyyade et abbasside.',
          { e: 'Document : frise des débuts de l’islam et de l’Empire arabo-musulman (622-1258).', fig: 'h51-frise-islam.svg',
            q: 'D’après la frise, quelle dynastie gouverne l’empire de 750 à 1258 et quelle ville fonde-t-elle ?',
            r: 'La dynastie des Abbassides gouverne de 750 à 1258. Elle fonde Bagdad en 762, qui devient sa capitale.' },
          { e: 'Document : frise des débuts de l’islam et de l’Empire arabo-musulman (622-1258).', fig: 'h51-frise-islam.svg',
            q: 'À l’aide de la frise, décrivez l’évolution de l’Empire arabo-musulman entre 632 et 1258.',
            r: 'Après la mort de Mahomet (632), les califes conquièrent rapidement un immense territoire : la conquête de l’Espagne commence en 711. Les Omeyyades (661-750) gouvernent depuis Damas. En 750, les Abbassides les renversent et fondent Bagdad (762), qui devient un grand centre politique et culturel. L’empire se divise ensuite (califats rivaux de Cordoue et du Caire) et le pouvoir du calife s’affaiblit, jusqu’à la prise de Bagdad par les Mongols en 1258, qui met fin au califat abbasside.' }],
        ['Expliquer la rapidité de l’expansion musulmane.',
          { q: 'Jusqu’où s’étend l’empire musulman vers l’ouest et vers l’est au milieu du VIIIe siècle ?',
            r: 'Vers l’ouest, il s’étend jusqu’à l’Espagne (conquise à partir de 711) ; vers l’est, jusqu’à l’Indus et l’Asie centrale.' },
          { q: 'Expliquez pourquoi les conquêtes musulmanes ont été si rapides (632-750).',
            r: 'Les deux grands empires voisins, byzantin et perse sassanide, sont épuisés par leurs guerres. Les armées arabes, unies par la foi nouvelle et mobiles, remportent de grandes victoires. Les populations conquises, souvent mécontentes de la fiscalité et des persécutions religieuses de Byzance, résistent peu : elles peuvent garder leur religion en payant un impôt (statut de dhimmi). Enfin, les conquérants s’appuient sur les administrations existantes.' }],
        ['Distinguer sunnites et chiites.',
          { q: 'Quelle est la différence entre sunnites et chiites ?',
            r: 'Les chiites estiment que seuls Ali, cousin et gendre de Mahomet, et ses descendants devaient diriger la communauté. Les sunnites, majoritaires, acceptent les califes successifs et suivent la sunna (la tradition du Prophète).' },
          { q: 'Montrez que des divisions politiques et religieuses fragmentent l’Empire musulman à partir du VIIe siècle.',
            r: 'Dès la mort de Mahomet, la question de sa succession divise les musulmans : les partisans d’Ali (chiites) s’opposent aux califes acceptés par la majorité (sunnites), ce qui provoque des guerres au VIIe siècle. Plus tard, l’unité politique se brise : un Omeyyade fonde un émirat indépendant à Cordoue (756), qui devient califat en 929, et les Fatimides, chiites, proclament un califat rival en Afrique du Nord (909), puis conquièrent l’Égypte et fondent Le Caire (969). Le calife abbasside de Bagdad perd ainsi le contrôle d’une grande partie de l’empire.' }],
        ['Connaître le statut des non-musulmans dans l’Empire musulman.',
          { q: 'Qu’est-ce qu’un dhimmi ?',
            r: 'Un dhimmi est un non-musulman, juif ou chrétien (« gens du Livre »), qui vit en terre d’islam sous la protection du pouvoir musulman. Il peut pratiquer sa religion mais doit payer un impôt spécial (la jizya).' },
          { q: 'Le statut de dhimmi signifie-t-il l’égalité entre musulmans et non-musulmans ? Justifiez.',
            r: 'Non. Les dhimmis sont protégés : ils conservent leur religion, leurs lieux de culte et une partie de leurs règles, ce qui est une forme de tolérance pour l’époque. Mais ils sont inférieurs aux musulmans : ils paient un impôt spécial, ne peuvent pas construire de nouveaux lieux de culte ni faire de prosélytisme, et sont parfois soumis à des signes distinctifs. Cette situation a encouragé de nombreuses conversions.' }],
        ['Montrer que Bagdad est un grand foyer culturel.',
          { q: 'Qu’est-ce que la Maison de la sagesse (Bayt al-Hikma) de Bagdad ?',
            r: 'C’est une grande bibliothèque et un centre de savoir fondé par les califes abbassides au IXe siècle à Bagdad. Des savants y traduisent en arabe les œuvres grecques, perses et indiennes et y font progresser les sciences.' },
          { q: 'Expliquez pourquoi Bagdad devient, sous les Abbassides, un carrefour des savoirs.',
            r: 'Capitale d’un empire immense, Bagdad attire des savants de cultures diverses (musulmans, chrétiens, juifs, Persans). Les califes financent la traduction en arabe des œuvres grecques (Aristote, Ptolémée, Galien), perses et indiennes, notamment à la Maison de la sagesse. Le papier, dont la fabrication est venue de Chine, facilite la copie des livres. L’arabe devient une langue savante commune. Les savants commentent et prolongent ces œuvres en mathématiques, astronomie et médecine.' }],
        ['Identifier les apports des savants du monde musulman.',
          { q: 'Associez chaque savant à son domaine : Al-Khwarizmi, Ibn Sina (Avicenne), Ibn Rushd (Averroès).',
            r: 'Al-Khwarizmi : mathématiques (il donne son nom à l’algèbre, par son traité al-jabr, et au mot algorithme). Ibn Sina (Avicenne) : médecine (Canon de la médecine) et philosophie. Ibn Rushd (Averroès), de Cordoue : philosophie, commentaires d’Aristote, et médecine.' },
          { q: 'Expliquez comment les savoirs du monde musulman parviennent à l’Occident chrétien.',
            r: 'Aux XIIe et XIIIe siècles, des traducteurs traduisent de l’arabe vers le latin les œuvres des savants musulmans et les textes grecs qu’ils avaient conservés, notamment à Tolède (reprise par les chrétiens en 1085) et en Sicile. Les chiffres dits « arabes », d’origine indienne, et le zéro se diffusent ainsi (Fibonacci, 1202). Le Canon d’Avicenne est enseigné dans les universités européennes, et les commentaires d’Averroès font redécouvrir Aristote.' }],
        ['Connaître les croisades et la prise de Jérusalem.',
          { q: 'Qui lance la première croisade, où et en quelle année ? Quel est son but ?',
            r: 'Le pape Urbain II lance la première croisade à Clermont en 1095. Son but est de délivrer Jérusalem et le tombeau du Christ, aux mains des musulmans, et d’aider les chrétiens d’Orient.' },
          { q: 'Expliquez les motivations des croisés et les conséquences de la première croisade.',
            r: 'Les croisés sont motivés par la foi (le pape promet la rémission des péchés, c’est un pèlerinage armé), par le désir de délivrer Jérusalem, mais aussi par la recherche de terres, de richesses et d’aventure. La première croisade aboutit à la prise de Jérusalem en 1099, accompagnée de massacres, et à la création des États latins d’Orient (royaume de Jérusalem, comté d’Édesse, principauté d’Antioche, comté de Tripoli). Jérusalem est reprise par Saladin en 1187.' }],
        ['Montrer que la Méditerranée est aussi un espace d’échanges.',
          { e: 'Document : carte de quatre lieux de contact en Méditerranée (XIe-XIIIe siècles), notés A à D.', fig: 'h51-carte-mediterranee-echanges.svg',
            q: 'Nommez les lieux A, B, C et D.',
            r: 'A : Tolède. B : Palerme. C : Venise. D : Jérusalem.' },
          { e: 'Document : carte de quatre lieux de contact en Méditerranée (XIe-XIIIe siècles), notés A à D.', fig: 'h51-carte-mediterranee-echanges.svg',
            q: 'Montrez, à l’aide des lieux A, B et C, que la Méditerranée n’est pas seulement un espace d’affrontements entre chrétiens et musulmans.',
            r: 'Tolède (A), reprise par les chrétiens en 1085, devient un centre de traduction des œuvres arabes et grecques en latin. À Palerme (B), en Sicile, les rois normands gouvernent une population de chrétiens latins et grecs, de musulmans et de juifs, et la culture arabe y reste vivante. Venise (C) est une grande puissance marchande qui commerce avec Byzance et les ports musulmans (épices, soie, papier). La Méditerranée est donc aussi un espace d’échanges commerciaux et culturels.' }],
        ['Connaître la prise de Bagdad par les Mongols et sa portée.',
          { q: 'Que se passe-t-il à Bagdad en 1258 ?',
            r: 'En 1258, les Mongols, dirigés par Houlagou, un petit-fils de Gengis Khan, prennent et pillent Bagdad ; le dernier calife abbasside est exécuté. C’est la fin du califat abbasside de Bagdad.' },
          { q: 'Pourquoi la prise de Bagdad par les Mongols (1258) est-elle choisie comme borne de fin du thème ?',
            r: 'La prise de Bagdad met fin au califat abbasside, qui durait depuis 750 et symbolisait l’unité, au moins religieuse, du monde musulman sunnite. La ville, l’une des plus grandes et des plus brillantes du monde, est ravagée et ses bibliothèques détruites. Le centre du monde musulman se déplace (vers Le Caire des Mamelouks, puis plus tard l’Empire ottoman) : c’est une rupture majeure dans l’histoire de l’islam médiéval.' }],
      ],
    },
  ],
};

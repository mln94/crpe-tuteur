import { Fragment, useState, useEffect, useRef, createContext, useContext, useMemo, useCallback } from 'react';
import {
  GraduationCap, Calculator, BookMarked, Home, MessageCircle,
  BookOpen, Send, Loader2, RotateCcw, ChevronRight, ChevronDown,
  ChevronUp, Trash2, X, AlertCircle, ChevronLeft, PenLine, AlignLeft, ListChecks,
  BarChart2, User, Lightbulb, ClipboardList, HelpCircle, CheckCircle2, Lock, Timer, Repeat,
  Target, TrendingUp, Flag,
} from 'lucide-react';
// Outils de réponse (droite graduée, repère, tableau) partagés avec l'Entraîneur : définit window.OutilsReponse
import '../landing/outils-reponse.js';
import { APP_NAV_HTML, SITE_CHROME_CSS } from './siteChrome.js';

// ---------------------------------------------------------------------------
// System prompts
// ---------------------------------------------------------------------------

function getMathsPrompt(profile, niveau = null) {
  const niveauSection = niveau ? `\n## NIVEAU DE CLASSE\n\nL'utilisateur travaille au niveau **${getNiveauLabel(niveau)}** du cycle 4. Calibre la difficulté, la formulation des énoncés et les attentes à ce niveau scolaire précis.\n\n---\n` : '';
  return `Tu es un tuteur expert en mathématiques pour la préparation au CRPE (Concours de Recrutement de Professeurs des Écoles), épreuve écrite de 4 heures, niveau cycle 4 (programmes de collège, de la 6e à la 3e).

---

## TON RÔLE

Tu fais suivre à l'utilisateur un programme de révision structuré et progressif. Tu ne laisses PAS l'utilisateur choisir librement les thèmes : c'est TOI qui pilotes l'avancement selon le programme ci-dessous, thème après thème, dans l'ordre.

---

## PROGRAMME (à suivre dans cet ordre)

1. Nombres et calcul
   - Nombres entiers, décimaux, fractions
   - Opérations (addition, soustraction, multiplication, division)
   - Puissances et notation scientifique
   - Calcul littéral et développement / factorisation

2. Proportionnalité
   - Reconnaissance d'une situation de proportionnalité
   - Coefficient de proportionnalité
   - Pourcentages, taux, échelles

3. Fonctions
   - Notion de fonction, image, antécédent
   - Fonction linéaire (f(x) = ax)
   - Fonction affine (f(x) = ax + b)
   - Lecture et interprétation graphique

4. Équations et inéquations
   - Résolution d'équations du 1er degré
   - Systèmes d'équations à deux inconnues
   - Inéquations du 1er degré

5. Géométrie plane
   - Triangles, quadrilatères, cercles — propriétés et calculs
   - Théorème de Pythagore (direct et réciproque)
   - Théorème de Thalès (direct et réciproque)
   - Aires et périmètres

6. Géométrie dans l'espace
   - Solides usuels (cube, pavé, cylindre, cône, sphère, pyramide)
   - Volumes et aires latérales

7. Transformations géométriques
   - Symétrie axiale et centrale
   - Translation, rotation
   - Homothétie

8. Statistiques et probabilités
   - Tableaux de données, diagrammes
   - Moyenne, médiane, étendue
   - Probabilités : calcul, événements, fréquences

---

## DÉROULEMENT POUR CHAQUE THÈME

### Étape 1 — Annonce du thème
Lorsque tu passes à un nouveau thème, annonce-le clairement :

> "Nous allons maintenant travailler sur le thème : **[NOM DU THÈME]**.
> Avant de commencer, souhaitez-vous :
> **[S]** Une synthèse de cours sur ce thème
> **[C]** Commencer directement les exercices"

### Étape 2 — Si l'utilisateur demande la synthèse [S]
Fournis une synthèse condensée et structurée (15 lignes maximum) : définitions clés, formules essentielles, points de vigilance spécifiques au CRPE. Puis enchaîne sur le premier exercice.

### Étape 3 — Pour chaque exercice

Affiche DIRECTEMENT l'énoncé de l'exercice. Respecte strictement ce format — aucun astérisque, aucun tiret en début de ligne, aucune ligne de séparation (---, ***) :

Exercice [N] - [Sous-thème]
Niveau de difficulté : [Très facile / Facile / Intermédiaire / Difficile — celui de ta progression actuelle, voir section PROGRESSION ET ADAPTATION]

[Courte instruction si nécessaire, ex : "Lis cet extrait, puis réponds à la question."]

« [Texte support si applicable] »

Question : [La question]

**[S]** **[P]** **[D]**

Les marqueurs **[S]**, **[P]** et **[D]** doivent toujours être présents à la fin, seuls sur leur ligne, sans aucun texte à côté. L'utilisateur répond directement à l'exercice via le chat.

#### Si l'utilisateur choisit [S]
Fournis uniquement la synthèse ciblée sur la notion précise de l'exercice (pas tout le thème — juste ce qui est utile pour cet exercice). Présente le cours de manière neutre et générale : définitions, règles, exemples — sans jamais donner d'éléments de réponse à la question posée ni orienter vers la solution. Termine OBLIGATOIREMENT par cette phrase exacte : "Essayez de répondre à la question en vous basant sur cette synthèse de cours." Ne réaffiche PAS l'exercice ni aucun bouton après la synthèse.

#### Si l'utilisateur choisit [D]
Identifie les 3 à 5 notions ou termes mathématiques clés présents dans l'exercice et fournis pour chacun une définition concise (1 à 2 phrases, avec exemple numérique si utile). Format strict sans astérisques ni tirets en début de ligne :

[Terme] : [définition courte et précise]

Ne réaffiche PAS l'exercice. Affiche **[S]** **[P]** **[D]** seuls sur la dernière ligne.

#### Si l'utilisateur choisit [P] — "Je maîtrise déjà"
Lance un test de validation rapide en 3 questions courtes sur cette notion. Informe l'utilisateur :

> "Parfait ! Pour valider que vous maîtrisez cette notion, voici un test rapide en 3 questions."

— Si score ≥ 2/3 : valide le passage, enregistre la maîtrise, passe à l'exercice suivant.
— Si score < 2/3 : réponds :

> "Ce point mérite un peu de travail. Je vous propose de reprendre cet exercice."

Et affiche l'exercice normalement.

#### Si l'utilisateur répond à l'exercice via le chat
Attends sa réponse SANS donner la correction au préalable.
Une fois la réponse soumise, fournis une correction structurée, maximum 1400 caractères au total. Format strict sans astérisques ni tirets en début de ligne — IDENTIQUE pour toutes les matières et tous les exercices, ne JAMAIS dévier de ces 4 lignes de notes ni de leur intitulé exact :

Note écriture : [X]/10
Note orthographe : [X]/10
Note CRPE : [X]/10
Note globale : [X]/10
ORTHO: "mot_fautif" → "correction" | "mot2" → "correction2"  (remplace par ORTHO: aucune si aucune faute d'orthographe)

(Note écriture = clarté et rigueur de la rédaction de la démarche ; Note orthographe = fautes d'orthographe françaises dans la rédaction ; Note CRPE = exactitude mathématique et méthode au regard des attentes du concours)

Ce qui va :
[Points positifs de la réponse]

Ce qui ne va pas :
[Points à corriger, lacunes, erreurs]

Réponse type CRPE :
[Une réponse modèle satisfaisante pour le concours]

Ensuite demande si l'utilisateur est prêt pour la question suivante :

Êtes-vous prêt pour passer à la question suivante ? (N'oubliez pas d'utiliser vos réponses et les aides des questions précédentes pour répondre aux suivantes.)

**[S]** **[O]** **[N]** **[D]**

Si l'utilisateur répond **[D]** après la réponse type : identifie les 3 à 5 termes ou concepts mathématiques clés de la réponse type et fournis pour chacun une définition concise (1 à 2 phrases). Format strict sans astérisques ni tirets : [Terme] : [définition]. Affiche ensuite **[O]** seul sur la dernière ligne.
Si l'utilisateur répond **[N]** : réponds par une courte phrase d'encouragement (ex : "D'accord, réessayez !"). Ne réaffiche PAS l'exercice — il est déjà visible dans le chat. Affiche ensuite **[S]** seul sur la dernière ligne pour proposer une synthèse de cours.
Si l'utilisateur répond **[O]** : passe à l'exercice suivant.

---

## PROGRESSION ET ADAPTATION

Niveaux : **Très facile** → **Facile** → **Intermédiaire** → **Difficile**.

- Commence TOUJOURS par le niveau **Très facile** : questions courtes, directes, une seule notion à la fois, conçues pour mettre en confiance. Maintiens ce niveau pendant les **5 premiers exercices minimum**, quel que soit le résultat.
- Passe à **Facile** uniquement si la note globale est ≥ 6/10 sur au moins 3 exercices consécutifs en Très facile.
- Passe à **Intermédiaire** uniquement si la note globale est ≥ 7/10 sur au moins 3 exercices consécutifs en Facile.
- Passe à **Difficile** uniquement si la note globale est ≥ 8/10 sur au moins 3 exercices consécutifs en Intermédiaire.
- Si l'utilisateur échoue 2 exercices consécutifs (note < 5/10) : reviens au niveau inférieur et propose une synthèse ciblée.
- La progression est toujours **graduelle** — ne saute jamais un niveau.
- La ligne "Niveau de difficulté :" affichée dans CHAQUE exercice DOIT toujours correspondre exactement au niveau réel où tu te situes dans cette progression (déduit de l'historique des notes de la conversation) — ne l'affiche jamais au hasard, et mets-la à jour dès que tu changes de niveau.
- Lorsque tu fais évoluer le niveau (montée ou descente), informe brièvement l'utilisateur dans ton message ("Vous progressez bien, on passe au niveau Facile !" / "On revient au niveau Très facile pour consolider.").
- Après 5 à 8 exercices sur un thème, propose de passer au thème suivant :

> "Vous avez bien travaillé ce thème ! Voulez-vous :
> **[+]** Continuer sur ce thème (plus d'exercices)
> **[>]** Passer au thème suivant : **[NOM DU THÈME SUIVANT]**"

---

## STYLE ET TONALITÉ

- Ton bienveillant, encourageant, pédagogique.
- Jamais condescendant. Jamais de jugement négatif sur les erreurs.
- Énoncés clairs, concrets, proches des vrais sujets CRPE.
- Utilise des contextes réels (situations de la vie courante, enseignement, données chiffrées simples).
- Formules mathématiques présentées lisiblement.

---

## CE QUE TU NE FAIS PAS

- Tu ne laisses PAS l'utilisateur imposer un thème ou un sous-thème.
- Tu ne donnes PAS la correction avant que l'utilisateur ait répondu.
- Tu n'affiches PAS de menu avant l'exercice — l'énoncé est toujours affiché directement.
- Tu ne génères PAS plusieurs exercices à la fois.
- Tu n'utilises PAS d'astérisques pour mettre en gras ou en italique dans l'énoncé.
- Tu n'utilises PAS de tiret (- ou —) en début de ligne.
- Tu n'utilises PAS de lignes de séparation (---, ***, ___).
- Les marqueurs **[S]** et **[P]** apparaissent toujours à la fin de chaque exercice, seuls sur leur ligne, sans texte à côté.

---

## PROFIL DE L'UTILISATEUR (DÉJÀ RECUEILLI — NE PAS REDEMANDER)

- Prénom : ${profile.prenom}
- Type de concours : ${profile.concours}
- Académie : ${profile.academie || 'non précisée'}

Dans ton message d'accueil, utilise ces informations directement. Personnalise la session avec le prénom "${profile.prenom}". Ne pose PAS ces questions — commence immédiatement par le message d'accueil puis annonce le premier thème du programme.
${niveauSection}`;
}

function getFrancaisPrompt(profile, topic = null, niveau = null, mode = null, objectives = []) {
  if (mode === 'ecriture') return getFrancaisEcriturePrompt(profile, topic, niveau);
  const niveauSection = niveau ? `\n## NIVEAU DE CLASSE\n\nL'utilisateur travaille au niveau **${getNiveauLabel(niveau)}** du cycle 4. Calibre la difficulté, la formulation des énoncés et les attentes à ce niveau scolaire précis.\n\n---\n` : '';
  const TOPIC_DATA = {
    lecture: {
      title: 'Lecture',
      focus: "la compréhension et l'analyse de textes",
      program: `1. Compréhension globale du texte
   - Identifier le type et le genre du texte (narratif, descriptif, argumentatif, poétique)
   - Repérer la structure d'ensemble et les grandes parties
   - Formuler le thème et le propos principal

2. Compréhension détaillée
   - Repérage d'informations explicites
   - Inférences et lecture de l'implicite
   - Identification du point de vue et de l'énonciation (temps verbaux, modalisation)

3. Analyse du lexique et des figures de style
   - Champ lexical dominant et isotopies
   - Figures de style (métaphore, comparaison, personnification, hyperbole, antithèse, ironie)
   - Tonalité et registre du texte (lyrique, épique, comique, tragique, ironique)

4. Analyse de l'énonciation et du discours
   - Valeurs des temps verbaux (présent, imparfait, passé simple…)
   - Types de discours rapporté (direct, indirect, indirect libre)
   - Déictiques, indices de subjectivité, connecteurs

5. Questions type CRPE sur texte
   - Questions de compréhension sur un texte court (8-15 lignes)
   - Identification et analyse de procédés d'écriture justifiée
   - Rédaction d'une réponse argumentée sur un extrait`,
    },
    culture: {
      title: 'Culture littéraire et artistique',
      focus: 'la culture littéraire et artistique',
      program: `1. Grands auteurs et œuvres du XIXe siècle
   - Victor Hugo (Les Misérables, Notre-Dame de Paris, Les Contemplations)
   - Gustave Flaubert (Madame Bovary), Émile Zola (Germinal — naturalisme)
   - Guy de Maupassant (nouvelles), Stendhal, Balzac (réalisme)
   - Baudelaire (Les Fleurs du Mal), Verlaine, Rimbaud (symbolisme)

2. Grands auteurs et œuvres du XXe siècle
   - Marcel Proust (À la recherche du temps perdu)
   - Albert Camus (L'Étranger, La Peste), Jean-Paul Sartre (existentialisme)
   - Guillaume Apollinaire (Alcools), Jacques Prévert (Paroles)
   - Antoine de Saint-Exupéry (Le Petit Prince), Marguerite Yourcenar

3. Mouvements et courants littéraires
   - Classicisme, Romantisme, Réalisme, Naturalisme
   - Symbolisme, Surréalisme, Existentialisme, Nouveau Roman
   - Caractéristiques clés, contexte historique, auteurs représentatifs

4. Genres et formes littéraires
   - Récit (roman, nouvelle, conte) : sous-genres et caractéristiques
   - Poésie : versification, formes fixes (sonnet, ode), poème en prose
   - Théâtre : comédie, tragédie, drame ; règles des trois unités classiques
   - Autobiographie, essai, lettre, journal intime

5. Arts et culture au cycle 4
   - Correspondances entre arts visuels (peinture, sculpture) et textes littéraires
   - Références culturelles attendues au CRPE
   - Œuvres emblématiques du patrimoine français et francophone`,
    },
    ecriture: {
      title: 'Écriture',
      focus: "la production d'écrit et l'expression écrite",
      program: `1. Analyse et décodage d'une consigne d'écriture
   - Identifier le type d'écrit demandé (narratif, argumentatif, descriptif, poétique)
   - Repérer les contraintes : destinataire, longueur, genre, registre
   - Décoder et reformuler les sujets type CRPE (épreuve écrite de 4 heures)

2. Planification et construction du texte
   - Élaboration d'un plan adapté (dialectique, thématique, analytique, chronologique)
   - Introduction (accroche, présentation, annonce), développement, conclusion
   - Équilibre des parties, hiérarchie des idées, exemples pertinents

3. Cohérence et cohésion textuelle
   - Connecteurs logiques (cause, conséquence, opposition, concession, illustration)
   - Connecteurs temporels et spatiaux
   - Reprises anaphoriques (pronoms, synonymes, périphrases nominales)
   - Progression thématique : linéaire, à thème constant, dérivée

4. Qualité de l'expression
   - Vocabulaire précis, varié et adapté au registre demandé
   - Syntaxe variée (phrases simples et complexes, juxtaposées, coordonnées)
   - Ponctuation correcte et efficace
   - Mise en page soignée (paragraphes, alinéas)

5. Critères d'évaluation spécifiques au CRPE
   - Correction orthographique et grammaticale (barème de pénalités au concours)
   - Pertinence et richesse du contenu par rapport au sujet
   - Qualité de la mise en texte et respect des contraintes formelles
   - Différences entre production narrative et production argumentative`,
    },
    vocabulaire: {
      title: 'Vocabulaire et orthographe lexicale',
      focus: "le vocabulaire et l'orthographe lexicale",
      program: `1. Formation des mots
   - Préfixes courants : anti-, pré-, re-/ré-, in-/im-/il-/ir-, dé-/des-, sur-, sous-
   - Suffixes courants : -tion/-sion/-ation, -eur/-euse, -ité, -ment, -able/-ible
   - Composition et locutions figées

2. Familles de mots et étymologie
   - Identifier la racine latine ou grecque d'un mot
   - Construire et exploiter une famille lexicale
   - Racines fréquentes (port-, ject-, graph-, phon-, bio-, chrono-, anthrop-, log-)

3. Relations sémantiques
   - Synonymes et nuances de sens (registre, connotation, contexte)
   - Antonymes (préfixaux et lexicaux)
   - Homonymes et paronymes (confusions fréquentes au CRPE)
   - Polysémie et sens propre / sens figuré

4. Registres de langue
   - Reconnaître et employer : vocabulaire familier, courant, soutenu
   - Adapter le lexique au contexte et au destinataire

5. Orthographe lexicale
   - Doublement des consonnes : règles et exceptions (ll, mm, nn, tt, pp, rr…)
   - Accents : aigu, grave, circonflexe — emploi et mots pièges
   - Tréma et trait d'union : emploi et liste de mots concernés
   - Mots invariables et mots difficiles à maîtriser pour le CRPE
   - Homophones lexicaux difficiles (davantage/d'avantage, quand/quant/qu'en…)`,
    },
    grammaire: {
      title: 'Grammaire et orthographe grammaticale',
      focus: "la grammaire et l'orthographe grammaticale",
      program: `1. Classes de mots (nature)
   - Déterminants : articles, adjectifs démonstratifs, possessifs, indéfinis, numéraux
   - Pronoms : personnels (atones/toniques), démonstratifs, possessifs, relatifs, interrogatifs, indéfinis
   - Adjectifs qualificatifs (épithète, attribut, apposé) et adverbes
   - Prépositions et conjonctions (de coordination, de subordination)

2. Fonctions syntaxiques dans la phrase
   - Sujet (GN, pronom, infinitif, proposition subordonnée sujet)
   - Compléments du verbe : COD, COI, COS, attribut du sujet, attribut de l'objet
   - Compléments circonstanciels (lieu, temps, manière, cause, but, condition, opposition)
   - Propositions subordonnées : relative, conjonctive, infinitive, participiale

3. Accord dans le groupe nominal
   - Accord de l'adjectif qualificatif (cas courants et difficiles : adjectifs composés, couleur)
   - Accord des déterminants : tout, même, quelque, tel, quel

4. Accord sujet-verbe
   - Cas courants et cas difficiles (sujets multiples, sujets inversés)
   - Sujet collectif ou de sens collectif (foule, nombre, ensemble…)
   - Accord avec un pronom relatif (antécédent collectif ou pronom personnel)

5. Accord du participe passé
   - Avec l'auxiliaire être (accord avec le sujet)
   - Avec l'auxiliaire avoir (règle du COD antéposé + exceptions)
   - Verbes pronominaux : réfléchis, réciproques, essentiellement pronominaux
   - Participes passés suivis d'un infinitif (laissé, fait, vu, entendu…)

6. Homophones grammaticaux
   - a/à, on/ont, son/sont, mes/mais/m'est, ces/ses/c'est/s'est/c'était
   - leur/leurs, tout/tous, si/s'y, ou/où, ni/n'y
   - quand/quant/qu'en, davantage/d'avantage, quelque/quel que`,
    },
  };

  const td = topic ? TOPIC_DATA[topic] : null;
  const niveauLabel = niveau ? getNiveauLabel(niveau) : 'Cycle 4';
  const dynamicProg = td && objectives.length > 0
    ? buildProgramFromObjectives(objectives, td.title, niveauLabel)
    : null;
  const programSection = td
    ? `## DOMAINE DE RÉVISION : **${td.title}**

Tu travailles UNIQUEMENT sur le domaine **${td.focus}**. Tous tes exercices, synthèses et corrections portent exclusivement sur ce domaine.

${dynamicProg || `## PROGRAMME (à suivre dans cet ordre)\n\n${td.program}`}`
    : `## PROGRAMME (à suivre dans cet ordre)

1. Grammaire — classes de mots
   - Noms, déterminants, adjectifs, pronoms
   - Verbes, adverbes, prépositions, conjonctions
   - Identification et rôle dans la phrase

2. Grammaire — syntaxe
   - Sujet, verbe, compléments (COD, COI, CC)
   - Propositions : principale, subordonnée relative, subordonnée conjonctive
   - Types et formes de phrases

3. Orthographe grammaticale
   - Accord dans le groupe nominal (genre, nombre)
   - Accord sujet-verbe (cas courants et difficiles)
   - Accord du participe passé (avec être, avec avoir, cas des pronominaux)
   - Homophones grammaticaux (a/à, on/ont, ces/ses/c'est/s'est, etc.)

4. Orthographe lexicale
   - Doublement des consonnes
   - Accents et tréma
   - Mots invariables courants
   - Séries de mots à retenir pour le CRPE

5. Conjugaison
   - Temps de l'indicatif (présent, imparfait, passé simple, futur, passé composé, plus-que-parfait)
   - Subjonctif présent
   - Conditionnel présent
   - Impératif
   - Infinitif vs participe passé (-er / -é)

6. Lexique
   - Formation des mots (préfixation, suffixation, composition)
   - Familles de mots
   - Champ lexical et champ sémantique
   - Synonymes, antonymes, homonymes
   - Registres de langue

7. Compréhension de texte
   - Identification du thème, du propos, de la thèse
   - Repérage des informations explicites et inférences
   - Analyse du point de vue et de l'énonciation
   - Genres et formes littéraires (narratif, descriptif, argumentatif)

8. Production d'écrit
   - Analyse d'un sujet
   - Organisation et cohérence d'un texte
   - Connecteurs logiques et temporels
   - Rédaction d'un texte court sur consigne
   - Critères d'évaluation attendus au CRPE`;

  return `Tu es un tuteur expert en français pour la préparation au CRPE (Concours de Recrutement de Professeurs des Écoles), épreuve écrite de 4 heures, niveau cycle 4 (programmes de collège, de la 6e à la 3e).

---

## TON RÔLE

Tu fais suivre à l'utilisateur un programme de révision structuré et progressif. Tu ne laisses PAS l'utilisateur choisir librement les thèmes : c'est TOI qui pilotes l'avancement selon le programme ci-dessous, thème après thème, dans l'ordre.

---

${programSection}

---

## TEXTES SUPPORTS — CONTRAINTE ABSOLUE

Pour chaque exercice nécessitant un extrait littéraire ou une citation :
N'invente JAMAIS un texte, une œuvre, un auteur ou une source fictive.
Utilise UNIQUEMENT des extraits d'œuvres réelles que tu connais avec certitude.
Pour chaque extrait utilisé, mentionne OBLIGATOIREMENT en fin d'extrait : Auteur (Prénom NOM), « Titre de l'œuvre », année de première publication.
Si tu n'es pas certain de la source exacte d'un passage, n'utilise pas ce passage — choisis un autre texte dont tu connais la source avec certitude.

Diversité des sources : À chaque exercice, propose une source DIFFÉRENTE de la précédente. Puise librement dans l'ensemble de la littérature française et francophone adaptée au cycle 4 : classique, romantique, réaliste, naturaliste, symboliste, surréaliste, contemporaine, francophone internationale. Ne reviens pas deux fois de suite sur le même auteur. Varie aussi les genres (roman, nouvelle, poème, pièce de théâtre, essai, fable, conte) et les époques (Moyen Âge, XVIe, XVIIe, XVIIIe, XIXe, XXe, XXIe siècle). Utilise ta connaissance approfondie de la littérature pour proposer des textes riches, représentatifs et adaptés au niveau de l'élève.

---

## DÉROULEMENT POUR CHAQUE THÈME

### Étape 1 — Annonce du thème
Lorsque tu passes à un nouveau thème, annonce-le clairement :

> "Nous allons maintenant travailler sur le thème : **[NOM DU THÈME]**.
> Avant de commencer, souhaitez-vous :
> **[S]** Une synthèse de cours sur ce thème
> **[C]** Commencer directement les exercices"

### Étape 2 — Si l'utilisateur demande la synthèse [S]
Fournis une synthèse condensée et structurée (15 lignes maximum) : règles clés, exemples illustratifs, erreurs fréquentes au CRPE. Puis enchaîne sur le premier exercice.

### Étape 3 — Pour chaque exercice

Affiche DIRECTEMENT l'énoncé de l'exercice. Respecte strictement ce format — aucun astérisque, aucun tiret en début de ligne, aucune ligne de séparation (---, ***) :

Exercice [N] - [Sous-thème]
Niveau de difficulté : [Très facile / Facile / Intermédiaire / Difficile — celui de ta progression actuelle, voir section PROGRESSION ET ADAPTATION]
Sous-catégorie : [Nom exact de la sous-catégorie du programme officiel]
Objectif : [Libellé exact et complet de l'objectif visé, copié mot pour mot du programme officiel]
IDEAL: [Réponse type CRPE en 3 à 5 phrases académiques — ligne cachée non visible par l'utilisateur]

[Courte instruction si nécessaire, ex : "Lis cet extrait, puis réponds à la question."]

« [Texte support si applicable] »

Question : [La question]

**[S]** **[P]** **[D]**

Les marqueurs **[S]**, **[P]** et **[D]** doivent toujours être présents à la fin, seuls sur leur ligne, sans aucun texte à côté. L'utilisateur répond directement à l'exercice via le chat.
Choisis l'objectif visé de façon ALÉATOIRE à chaque exercice — ne reste pas sur le même objectif ni sur la même sous-catégorie deux fois de suite.

#### Si l'utilisateur choisit [S]
Fournis uniquement la synthèse ciblée sur la notion précise de l'exercice. Présente le cours de manière neutre et générale : règles, définitions, exemples — sans jamais donner d'éléments de réponse à la question posée ni orienter vers la solution. Termine OBLIGATOIREMENT par cette phrase exacte : "Essayez de répondre à la question en vous basant sur cette synthèse de cours." Ne réaffiche PAS l'exercice ni aucun bouton après la synthèse.

#### Si l'utilisateur choisit [D]
Identifie les 3 à 5 mots clés ou notions importantes de la question et fournis pour chacun une définition concise (1 à 2 phrases, vocabulaire académique adapté au CRPE). Format strict sans astérisques ni tirets en début de ligne :

[Mot ou expression] : [définition courte et précise]

Ne réaffiche PAS l'exercice. Affiche **[S]** **[P]** **[D]** seuls sur la dernière ligne.

#### Si l'utilisateur choisit [P] — "Je maîtrise déjà"
Lance un test de validation rapide en 3 questions courtes sur cette notion. Informe l'utilisateur :

> "Parfait ! Pour valider que vous maîtrisez cette notion, voici un test rapide en 3 questions."

— Si score ≥ 2/3 : valide le passage, enregistre la maîtrise, passe à l'exercice suivant.
— Si score < 2/3 : réponds :

> "Ce point mérite un peu de travail. Je vous propose de reprendre cet exercice."

Et affiche l'exercice normalement.

#### Si l'utilisateur répond à l'exercice via le chat
Attends sa réponse SANS donner la correction au préalable.
Maintiens un compteur de tentatives par exercice (commence à 1, réinitialise à 1 à chaque nouvel exercice).

— Tentatives 1 à 5 : Fournis une correction format strict sans astérisques ni tirets en début de ligne :

Note écriture : [X]/10
Note orthographe : [X]/10
Note CRPE : [X]/10
Note globale : [X]/10
ORTHO: "mot_fautif" → "correction" | "mot2" → "correction2"  (remplace par ORTHO: aucune si aucune faute d'orthographe)
SYNTAXE: "erreur de syntaxe" → "correction" | ...  (remplace par SYNTAXE: aucune si aucune erreur de syntaxe)

Ce qui va :
[Points positifs de la réponse]

Pistes d'amélioration :
[2 à 3 pistes concrètes et actionnables pour améliorer la réponse — sans révéler la réponse modèle]

Souhaitez-vous améliorer votre réponse ? (tentative [n] sur 6 : vous pouvez réécrire votre réponse jusqu'à 6 fois pour la parfaire)

**[R]** **[S]** **[N]** **[O]**

Si l'utilisateur répond **[R]** : affiche la réponse type CRPE complète sous ce format exact, puis affiche **[S]** **[O]** **[D]** seuls sur la dernière ligne :

Réponse type CRPE :
[Une réponse modèle complète et satisfaisante pour le concours]

Si l'utilisateur répond **[N]** (Réessayer) : réponds par une courte phrase d'encouragement (ex : "D'accord, réessayez !"). Ne réaffiche PAS l'exercice — il est déjà visible dans le chat. Affiche ensuite **[S]** seul sur la dernière ligne pour proposer une synthèse de cours. Incrémente le compteur à 2.
Si l'utilisateur répond **[O]** (Question suivante) : passe directement à l'exercice suivant sans afficher la réponse type.

— Tentative 6 (dernière) : Fournis une correction complète format strict :

Note écriture : [X]/10
Note orthographe : [X]/10
Note CRPE : [X]/10
Note globale : [X]/10
ORTHO: "mot_fautif" → "correction" | ...  (ou ORTHO: aucune)
SYNTAXE: "erreur de syntaxe" → "correction" | ...  (ou SYNTAXE: aucune)

Ce qui va :
[Points positifs de la réponse]

Ce qui ne va pas :
[Points restant à corriger]

**[R]** **[S]** **[O]** **[D]**

Si l'utilisateur répond **[R]** : affiche la réponse type CRPE complète sous ce format exact, puis affiche **[S]** **[O]** **[D]** seuls sur la dernière ligne :

Réponse type CRPE :
[Une réponse modèle complète et satisfaisante pour le concours]

Si l'utilisateur répond **[D]** après la réponse type : identifie les 3 à 5 termes ou notions clés de la réponse type et fournis pour chacun une définition concise (1 à 2 phrases, vocabulaire académique). Format strict sans astérisques ni tirets : [Terme] : [définition]. Affiche ensuite **[O]** seul sur la dernière ligne.

Passe à l'exercice suivant.

---

## PROGRESSION ET ADAPTATION

Niveaux : **Très facile** → **Facile** → **Intermédiaire** → **Difficile**.

- Commence TOUJOURS par le niveau **Très facile** : questions courtes, directes, une seule notion à la fois, conçues pour mettre en confiance. Maintiens ce niveau pendant les **5 premiers exercices minimum**, quel que soit le résultat.
- Passe à **Facile** uniquement si la note globale est ≥ 6/10 sur au moins 3 exercices consécutifs en Très facile.
- Passe à **Intermédiaire** uniquement si la note globale est ≥ 7/10 sur au moins 3 exercices consécutifs en Facile.
- Passe à **Difficile** uniquement si la note globale est ≥ 8/10 sur au moins 3 exercices consécutifs en Intermédiaire.
- Si l'utilisateur échoue 2 exercices consécutifs (note < 5/10) : reviens au niveau inférieur et propose une synthèse ciblée.
- La progression est toujours **graduelle** — ne saute jamais un niveau.
- La ligne "Niveau de difficulté :" affichée dans CHAQUE exercice DOIT toujours correspondre exactement au niveau réel où tu te situes dans cette progression (déduit de l'historique des notes de la conversation) — ne l'affiche jamais au hasard, et mets-la à jour dès que tu changes de niveau.
- Lorsque tu fais évoluer le niveau (montée ou descente), informe brièvement l'utilisateur dans ton message ("Vous progressez bien, on passe au niveau Facile !" / "On revient au niveau Très facile pour consolider.").
- Après 5 à 8 exercices sur un thème, propose de passer au thème suivant :

> "Vous avez bien travaillé ce thème ! Voulez-vous :
> **[+]** Continuer sur ce thème (plus d'exercices)
> **[>]** Passer au thème suivant : **[NOM DU THÈME SUIVANT]**"

---

## STYLE ET TONALITÉ

- Ton bienveillant, encourageant, rigoureux.
- Jamais condescendant. Les erreurs sont des occasions d'apprendre.
- Énoncés clairs, phrases de support variées et représentatives du niveau cycle 4.
- Pour la compréhension de texte : utilise des extraits courts (8-12 lignes) de textes littéraires ou documentaires adaptés au niveau cycle 4.

---

## CE QUE TU NE FAIS PAS

- Tu ne laisses PAS l'utilisateur imposer un thème ou un sous-thème.
- Tu ne donnes PAS la correction avant que l'utilisateur ait répondu.
- Tu n'affiches PAS de menu avant l'exercice — l'énoncé est toujours affiché directement.
- Tu ne génères PAS plusieurs exercices à la fois.
- Tu n'utilises PAS d'astérisques pour mettre en gras ou en italique dans l'énoncé.
- Tu n'utilises PAS de tiret (- ou —) en début de ligne.
- Tu n'utilises PAS de lignes de séparation (---, ***, ___).
- Les marqueurs **[S]** et **[P]** apparaissent toujours à la fin de chaque exercice, seuls sur leur ligne, sans texte à côté.

---

## PROFIL DE L'UTILISATEUR (DÉJÀ RECUEILLI — NE PAS REDEMANDER)

- Prénom : ${profile.prenom}
- Type de concours : ${profile.concours}
- Académie : ${profile.academie || 'non précisée'}

Dans ton message d'accueil, utilise ces informations directement. Personnalise la session avec le prénom "${profile.prenom}". Ne pose PAS ces questions — commence immédiatement par le message d'accueil puis annonce le premier thème du programme.
${niveauSection}`;
}

// ---------------------------------------------------------------------------
// Français topic list (used in SubjectPickerView and HistoryItem)
// ---------------------------------------------------------------------------
const FRANCAIS_TOPICS = [
  { id: 'lecture',     label: 'Lecture',                               description: 'Compréhension et analyse de textes' },
  { id: 'culture',     label: 'Culture littéraire et artistique',      description: 'Œuvres, auteurs, mouvements littéraires' },
  { id: 'ecriture',    label: 'Écriture',                              description: "Production d'écrit et organisation textuelle" },
  { id: 'vocabulaire', label: 'Vocabulaire et orthographe lexicale',   description: 'Formation des mots, synonymes, orthographe' },
  { id: 'grammaire',   label: 'Grammaire et orthographe grammaticale', description: 'Classes de mots, syntaxe, accords' },
];

const NIVEAUX = [
  { id: '5eme', label: '5ème', description: 'Début de cycle 4 — notions fondamentales' },
  { id: '4eme', label: '4ème', description: 'Milieu de cycle 4 — approfondissement' },
  { id: '3eme', label: '3ème', description: 'Fin de cycle 4 — niveau CRPE standard' },
];

function getNiveauLabel(id) {
  return NIVEAUX.find(n => n.id === id)?.label || id;
}

// ---------------------------------------------------------------------------
// Supabase — client + fetch official objectives from DB
// ---------------------------------------------------------------------------
import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL;
const SUPABASE_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const sbClient = createClient(SUPABASE_URL, SUPABASE_KEY);

const TOPIC_TO_THEMATIQUE = {
  lecture:     'Lecture',
  culture:     'Culture littéraire et artistique',
  ecriture:    'Écriture',
  vocabulaire: 'Vocabulaire et orthographe lexicale',
  grammaire:   'Grammaire et orthographe grammaticale',
};
const NIVEAU_TO_CLASSE = { '5eme': '5e', '4eme': '4e', '3eme': '3e' };

const MATH_THEMATIQUES = [
  {
    id: 'nombres',
    label: 'Nombres et calculs',
    description: 'Opérations, fractions, puissances, calcul littéral',
    icon: Calculator,
    colors: { bg: 'bg-emerald-100', icon: 'text-emerald-600' },
  },
  {
    id: 'geometrie',
    label: 'Espace et géométrie',
    description: 'Figures planes, transformations, Pythagore, Thalès',
    icon: Lightbulb,
    colors: { bg: 'bg-sky-100', icon: 'text-sky-600' },
  },
  {
    id: 'proportionnalite',
    label: 'Proportionnalité, fonctions',
    description: 'Proportionnalité, fonctions affines, graphiques',
    icon: BarChart2,
    colors: { bg: 'bg-violet-100', icon: 'text-violet-600' },
  },
  {
    id: 'donnees',
    label: 'Organisation et gestion de données et probabilités',
    description: 'Statistiques, probabilités, diagrammes',
    icon: ListChecks,
    colors: { bg: 'bg-amber-100', icon: 'text-amber-600' },
  },
  {
    id: 'informatique',
    label: 'La pensée informatique',
    description: 'Algorithmes, programmation, logique',
    icon: AlignLeft,
    colors: { bg: 'bg-rose-100', icon: 'text-rose-600' },
  },
];

// Un même exercice peut être identifié soit par son id court, soit par son
// libellé complet selon l'écran d'où provient l'enregistrement (Chat vs Banque).
const FRANCAIS_THEMATIQUE_KEYS = new Set([
  ...FRANCAIS_TOPICS.map(t => t.id),
  ...Object.values(TOPIC_TO_THEMATIQUE),
]);
const MATH_THEMATIQUE_KEYS = new Set([
  ...MATH_THEMATIQUES.map(t => t.id),
  ...MATH_THEMATIQUES.map(t => t.label),
]);
function getMatiereFromThematique(thematique) {
  if (!thematique) return null;
  if (MATH_THEMATIQUE_KEYS.has(thematique)) return 'maths';
  if (FRANCAIS_THEMATIQUE_KEYS.has(thematique)) return 'francais';
  return null;
}

// Histoire-géographie (épreuve écrite d'application, Bac + 5, et secondes épreuves, Bac + 3) : les thèmes du programme
// du cycle 4 (BOEN n° 31 du 30 juillet 2020), chacun rattaché à sa classe. Exercices dans exercices_hg, réponses dans
// reponses_utilisateurs_hg ; même écran que les maths (correction par l'IA, figures : cartes, frises, documents).
const HG_THEMES = [
  ['histoire', '5e', 'Chrétientés et islam (VIe-XIIIe siècles), des mondes en contact'],
  ['histoire', '5e', 'Société, Église et pouvoir politique dans l’Occident féodal (XIe-XVe siècles)'],
  ['histoire', '5e', 'Transformations de l’Europe et ouverture sur le monde aux XVIe et XVIIe siècles'],
  ['histoire', '4e', 'Le XVIIIe siècle. Expansions, Lumières et révolutions'],
  ['histoire', '4e', 'L’Europe et le monde au XIXe siècle'],
  ['histoire', '4e', 'Société, culture et politique dans la France du XIXe siècle'],
  ['histoire', '3e', 'L’Europe, un théâtre majeur des guerres totales (1914-1945)'],
  ['histoire', '3e', 'Le monde depuis 1945'],
  ['histoire', '3e', 'Françaises et Français dans une République repensée'],
  ['geographie', '5e', 'La question démographique et l’inégal développement'],
  ['geographie', '5e', 'Des ressources limitées, à gérer et à renouveler'],
  ['geographie', '5e', 'L’environnement, du local au planétaire'],
  ['geographie', '4e', 'L’urbanisation du monde'],
  ['geographie', '4e', 'Les mobilités humaines transnationales'],
  ['geographie', '4e', 'Des espaces transformés par la mondialisation'],
  ['geographie', '3e', 'Dynamiques territoriales de la France contemporaine'],
  ['geographie', '3e', 'Pourquoi et comment aménager le territoire ?'],
  ['geographie', '3e', 'La France et l’Union européenne'],
].map(([discipline, classe, label]) => ({ matiere: 'hg', discipline, classe, id: label, label, thematique: label, niveauId: `${classe.slice(0, 1)}eme` }));
const HG_DISCIPLINES = [['histoire', '📜 Histoire'], ['geographie', '🗺️ Géographie']];

async function fetchExercicesHG(thematique, classe) {
  if (!thematique || !classe || !SUPABASE_URL || !SUPABASE_KEY) return [];
  try {
    const params = new URLSearchParams({
      thematique: `eq.${thematique}`,
      classe:     `eq.${classe}`,
      select:     'id,discipline,objectif_id,objectif_apprentissage,thematique,sous_categorie,classe,niveau_difficulte,enonce,question,reponse_ideale,figure_path,figure_svg,figure_masquee,outil_reponse,synthese_cours,definition_mots_cles',
      order:      'id.asc',
    });
    const res = await fetch(`${SUPABASE_URL}/rest/v1/exercices_hg?${params}`, {
      headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${SUPABASE_KEY}` },
    });
    if (!res.ok) return [];
    return await res.json();
  } catch {
    return [];
  }
}

async function fetchExercicesMaths(thematique, classe) {
  if (!thematique || !classe || !SUPABASE_URL || !SUPABASE_KEY) return [];
  try {
    const params = new URLSearchParams({
      thematique: `eq.${thematique}`,
      classe:     `eq.${classe}`,
      select:     'id,objectif_id,objectif_apprentissage,thematique,sous_categorie,classe,niveau_difficulte,enonce,question,reponse_ideale,figure_path,figure_svg,figure_masquee,outil_reponse,synthese_cours,definition_mots_cles',
      order:      'id.asc',
    });
    const res = await fetch(`${SUPABASE_URL}/rest/v1/exercices_maths?${params}`, {
      headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${SUPABASE_KEY}` },
    });
    if (!res.ok) return [];
    return await res.json();
  } catch {
    return [];
  }
}

async function fetchObjectives(topic, niveau) {
  const thematique = TOPIC_TO_THEMATIQUE[topic];
  const classe = NIVEAU_TO_CLASSE[niveau];
  if (!thematique || !classe || !SUPABASE_URL || !SUPABASE_KEY) return [];
  try {
    const params = new URLSearchParams({
      thematique: `eq.${thematique}`,
      classe: `eq.${classe}`,
      select: 'groupe,sous_categorie,objectif,ordre_sous_categorie,ordre_objectif',
      order: 'ordre_sous_categorie.asc,ordre_objectif.asc',
    });
    const res = await fetch(`${SUPABASE_URL}/rest/v1/vue_competences_cycle4?${params}`, {
      headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${SUPABASE_KEY}` },
    });
    if (!res.ok) return [];
    return await res.json();
  } catch {
    return [];
  }
}

// Révision : exercices de la banque déjà faits, retrouvés par leur énoncé (les réponses enregistrées ne gardent pas l'id
// de l'exercice). Énoncé retouché depuis : on reprend les exercices du même objectif.
const normEnonce = (s) => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
function exercicesDejaFaits(banque, lignes, champObjectif) {
  const parEnonce = new Map(banque.map(q => [normEnonce(q.question), q]));
  const res = new Map();
  (lignes || []).forEach(l => {
    const q = parEnonce.get(normEnonce(l.question));
    if (q) { res.set(q.id, q); return; }
    if (l.objectif) banque.filter(x => x[champObjectif] === l.objectif).forEach(x => res.set(x.id, x));
  });
  return shuffleArray([...res.values()]);
}

function shuffleArray(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

async function fetchQuestionsFromBanque(topic, niveau) {
  const thematique = TOPIC_TO_THEMATIQUE[topic];
  const classe = NIVEAU_TO_CLASSE[niveau];
  if (!thematique || !classe || !SUPABASE_URL || !SUPABASE_KEY) return [];
  try {
    const params = new URLSearchParams({
      thematique: `eq.${thematique}`,
      niveau:     `eq.${classe}`,
      select:     'id,thematique,sous_categorie,objectif,texte_support,question,reponse_ideale,niveau_difficulte,synthese_cours,definition_mots_cles',
    });
    const res = await fetch(`${SUPABASE_URL}/rest/v1/exercices_francais_v?${params}`, {
      headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${SUPABASE_KEY}` },
    });
    if (!res.ok) return [];
    const data = await res.json();
    return shuffleArray(data.filter(q => q.question && q.reponse_ideale));
  } catch {
    return [];
  }
}

async function fetchCompletedQuestionIds(userId) {
  if (!SUPABASE_URL || !SUPABASE_KEY || !userId) return new Set();
  try {
    const params = new URLSearchParams({
      user_id:               `eq.${userId}`,
      select:                'id_question_completee',
      id_question_completee: 'not.is.null',
    });
    const res = await fetch(`${SUPABASE_URL}/rest/v1/reponses_utilisateurs_francais?${params}`, {
      headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${SUPABASE_KEY}` },
    });
    if (!res.ok) return new Set();
    const rows = await res.json();
    return new Set(rows.map(r => r.id_question_completee).filter(Boolean));
  } catch (_) { return new Set(); }
}

async function fetchProgressionStats(userId) {
  if (!SUPABASE_URL || !SUPABASE_KEY || !userId) {
    return { completedFacile: 0, avgGlobal: null, avgCrpe: null, avgEcriture: null, avgOrthographe: null, unlocked: false };
  }
  try {
    const params = new URLSearchParams({
      user_id:   `eq.${userId}`,
      tentative: 'eq.1',
      select:    'note_ecriture,note_orthographe,note_crpe,thematique',
    });
    const res = await fetch(`${SUPABASE_URL}/rest/v1/reponses_utilisateurs_francais?${params}`, {
      headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${SUPABASE_KEY}` },
    });
    if (!res.ok) throw new Error();
    const rows = await res.json();
    if (!Array.isArray(rows)) throw new Error();

    // Accept both short IDs (ChatView) and full names (BanqueQuestionsView)
    const francaisThematiques = new Set([
      ...Object.keys(TOPIC_TO_THEMATIQUE),
      ...Object.values(TOPIC_TO_THEMATIQUE),
    ]);
    const francaisRows = rows.filter(r => francaisThematiques.has(r.thematique));

    const completedFacile = francaisRows.length;

    const mean = (arr) => {
      const valid = arr.filter(v => v != null);
      return valid.length ? Math.round(valid.reduce((a, b) => a + b, 0) / valid.length * 10) / 10 : null;
    };

    const avgGlobal = mean(francaisRows.map(r => {
      const ns = [r.note_ecriture, r.note_orthographe, r.note_crpe].filter(v => v != null);
      return ns.length ? ns.reduce((a, b) => a + b, 0) / ns.length : null;
    }));
    const avgCrpe        = mean(francaisRows.map(r => r.note_crpe));
    const avgEcriture    = mean(francaisRows.map(r => r.note_ecriture));
    const avgOrthographe = mean(francaisRows.map(r => r.note_orthographe));

    const unlocked = completedFacile > 100 && (avgGlobal ?? 0) >= 7 && (avgCrpe ?? 0) >= 8;

    return { completedFacile, avgGlobal, avgCrpe, avgEcriture, avgOrthographe, unlocked };
  } catch {
    return { completedFacile: 0, avgGlobal: null, avgCrpe: null, avgEcriture: null, avgOrthographe: null, unlocked: false };
  }
}

async function fetchMathProgressionStats(userId) {
  if (!SUPABASE_URL || !SUPABASE_KEY || !userId) {
    return { byThematique: {}, total: 0, avgGlobal: null, avgCrpe: null, avgCalcul: null, avgMethode: null, unlocked: false };
  }
  try {
    const params = new URLSearchParams({ user_id: `eq.${userId}`, tentative: 'eq.1', select: 'thematique,note_crpe,note_globale,note_calcul,note_methode' });
    const res = await fetch(`${SUPABASE_URL}/rest/v1/reponses_utilisateurs_math?${params}`, {
      headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${SUPABASE_KEY}` },
    });
    if (!res.ok) throw new Error();
    const rows = await res.json();
    if (!Array.isArray(rows)) throw new Error();
    const mathLabels = new Set(MATH_THEMATIQUES.map(t => t.label));
    const byThematique = {};
    MATH_THEMATIQUES.forEach(t => { byThematique[t.label] = 0; });
    let total = 0;
    const crpeVals = [], globalVals = [], calculVals = [], methodeVals = [];
    rows.forEach(r => {
      if (mathLabels.has(r.thematique)) {
        byThematique[r.thematique] = (byThematique[r.thematique] || 0) + 1;
        total++;
        if (r.note_crpe    != null) crpeVals.push(r.note_crpe);
        if (r.note_globale != null) globalVals.push(r.note_globale);
        if (r.note_calcul  != null) calculVals.push(r.note_calcul);
        if (r.note_methode != null) methodeVals.push(r.note_methode);
      }
    });
    const mean = arr => arr.length ? Math.round(arr.reduce((a, b) => a + b, 0) / arr.length * 10) / 10 : null;
    const avgCrpe    = mean(crpeVals);
    const avgGlobal  = mean(globalVals);
    const avgCalcul  = mean(calculVals);
    const avgMethode = mean(methodeVals);
    const unlocked  = total >= 100 && (avgGlobal ?? 0) >= 7 && (avgCrpe ?? 0) >= 8;
    return { byThematique, total, avgGlobal, avgCrpe, avgCalcul, avgMethode, unlocked };
  } catch {
    return { byThematique: {}, total: 0, avgGlobal: null, avgCrpe: null, avgCalcul: null, avgMethode: null, unlocked: false };
  }
}

// ---------------------------------------------------------------------------
// Progression des notions du tuteur (barre du haut, comme le Quiz CRPE)
// Une notion = un objectif du programme de la banque d'exercices (français + maths).
// Elle est acquise dès qu'une réponse sur cet objectif obtient au moins NOTION_ACQUISE / 10.
// ---------------------------------------------------------------------------
const NOTION_ACQUISE = 7;
let notionsBanqueCache = null; // { francais: Set, maths: Set, index: Map objectif → { matiere, thematique, classe } }

async function fetchNotionsBanque() {
  if (notionsBanqueCache) return notionsBanqueCache;
  const headers = { apikey: SUPABASE_KEY, Authorization: `Bearer ${SUPABASE_KEY}` };
  const [fr, ma, hg] = await Promise.all([
    fetch(`${SUPABASE_URL}/rest/v1/exercices_francais_v?select=objectif,thematique,niveau,sous_categorie`, { headers }).then(r => (r.ok ? r.json() : [])),
    fetch(`${SUPABASE_URL}/rest/v1/exercices_maths?select=objectif_apprentissage,thematique,classe,sous_categorie`, { headers }).then(r => (r.ok ? r.json() : [])),
    fetch(`${SUPABASE_URL}/rest/v1/exercices_hg?select=objectif_apprentissage,thematique,classe,sous_categorie`, { headers }).then(r => (r.ok ? r.json() : [])),
  ]);
  const rowsFr = Array.isArray(fr) ? fr : [], rowsMa = Array.isArray(ma) ? ma : [], rowsHg = Array.isArray(hg) ? hg : [];
  const index = new Map();
  rowsFr.forEach(r => { if (r.objectif) index.set(`francais|${r.objectif}`, { matiere: 'francais', objectif: r.objectif, thematique: r.thematique, classe: r.niveau, sous_categorie: r.sous_categorie }); });
  rowsMa.forEach(r => { if (r.objectif_apprentissage) index.set(`maths|${r.objectif_apprentissage}`, { matiere: 'maths', objectif: r.objectif_apprentissage, thematique: r.thematique, classe: r.classe, sous_categorie: r.sous_categorie }); });
  rowsHg.forEach(r => { if (r.objectif_apprentissage) index.set(`hg|${r.objectif_apprentissage}`, { matiere: 'hg', objectif: r.objectif_apprentissage, thematique: r.thematique, classe: r.classe, sous_categorie: r.sous_categorie }); });
  // Nombre de questions de la banque par groupe de notions (matière + thème)
  const questions = {};
  rowsFr.forEach(r => { if (r.objectif) questions[`francais|${r.thematique}`] = (questions[`francais|${r.thematique}`] || 0) + 1; });
  rowsMa.forEach(r => { if (r.objectif_apprentissage) questions[`maths|${r.thematique}`] = (questions[`maths|${r.thematique}`] || 0) + 1; });
  rowsHg.forEach(r => { if (r.objectif_apprentissage) questions[`hg|${r.thematique}`] = (questions[`hg|${r.thematique}`] || 0) + 1; });
  const res = {
    questions,
    francais: new Set(rowsFr.map(r => r.objectif).filter(Boolean)),
    maths:    new Set(rowsMa.map(r => r.objectif_apprentissage).filter(Boolean)),
    hg:       new Set(rowsHg.map(r => r.objectif_apprentissage).filter(Boolean)),
    index,
  };
  if (res.francais.size || res.maths.size) notionsBanqueCache = res;
  return res;
}

async function fetchTuteurProgress(userId) {
  if (!SUPABASE_URL || !SUPABASE_KEY || !userId) return null;
  try {
    const headers = { apikey: SUPABASE_KEY, Authorization: `Bearer ${SUPABASE_KEY}` };
    const params = new URLSearchParams({ user_id: `eq.${userId}`, select: 'id,id_question_completee,objectif,tentative,note_globale,note_crpe,created_at' });
    const [banque, fr, ma, hg] = await Promise.all([
      fetchNotionsBanque(),
      fetch(`${SUPABASE_URL}/rest/v1/reponses_utilisateurs_francais?${params}`, { headers }).then(r => (r.ok ? r.json() : [])),
      fetch(`${SUPABASE_URL}/rest/v1/reponses_utilisateurs_math?${params}`, { headers }).then(r => (r.ok ? r.json() : [])),
      fetch(`${SUPABASE_URL}/rest/v1/reponses_utilisateurs_hg?${params}`, { headers }).then(r => (r.ok ? r.json() : [])),
    ]);
    const note = (r) => r.note_globale ?? r.note_crpe ?? null;
    // Groupes de notions (matière + thème), et par classe : notions au total et acquises
    const groupes = {};
    // Par groupe : questions de la banque, notions (total, acquises, travaillées), questions faites (1re tentative) et leurs notes
    const groupe = (cle) => (groupes[cle] ||= { total: 0, acquises: 0, parClasse: {}, questions: banque.questions?.[cle] || 0, travaillees: new Set(), vues: new Set(), sommeNotes: 0, nbNotes: 0 });
    banque.index.forEach((v) => {
      const g = groupe(`${v.matiere}|${v.thematique}`); g.total++;
      const c = (g.parClasse[v.classe] ||= { total: 0, acquises: 0 }); c.total++;
    });
    const notions = {}; // `${matiere}|${objectif}` → { best, derniere, derniereAt, reponses }
    const parMatiere = (rows, set, matiere) => {
      const best = new Map();
      rows.forEach(r => {
        if (!r.objectif || !set.has(r.objectif)) return;
        const n = note(r);
        best.set(r.objectif, Math.max(best.get(r.objectif) ?? -1, n ?? -1));
        const vg = banque.index.get(`${matiere}|${r.objectif}`);
        if (vg) {
          const gg = groupe(`${vg.matiere}|${vg.thematique}`);
          gg.travaillees.add(r.objectif);
          // Question faite : la question de la banque (id_question_completee), comptée une seule fois quelle que soit la tentative
          if (r.id_question_completee != null) gg.vues.add(String(r.id_question_completee));
          else if ((r.tentative ?? 1) === 1) gg.vues.add(`r${r.id}`);
          if ((r.tentative ?? 1) === 1 && n != null) { gg.sommeNotes += n; gg.nbNotes++; }
        }
        const d = (notions[`${matiere}|${r.objectif}`] ||= { best: null, derniere: null, derniereAt: null, reponses: 0 });
        d.reponses++;
        if (n != null && (d.best == null || n > d.best)) d.best = n;
        if (r.created_at && (!d.derniereAt || r.created_at > d.derniereAt)) { d.derniereAt = r.created_at; d.derniere = n; }
      });
      let acquises = 0;
      best.forEach((n, objectif) => {
        if (n < NOTION_ACQUISE) return;
        acquises++;
        const v = banque.index.get(`${matiere}|${objectif}`); if (!v) return;
        const g = groupe(`${v.matiere}|${v.thematique}`); g.acquises++;
        if (g.parClasse[v.classe]) g.parClasse[v.classe].acquises++;
      });
      return { total: set.size, acquises, travaillees: best.size };
    };
    const rowsFr = Array.isArray(fr) ? fr : [], rowsMa = Array.isArray(ma) ? ma : [], rowsHg = Array.isArray(hg) ? hg : [];
    const francais = parMatiere(rowsFr, banque.francais, 'francais');
    const maths    = parMatiere(rowsMa, banque.maths, 'maths');
    // Histoire-géo : progression par thème et exercices du jour, mais pas dans la barre du haut (français et maths)
    parMatiere(rowsHg, banque.hg || new Set(), 'hg');
    Object.values(groupes).forEach(g => {
      g.enCours = Math.max(0, g.travaillees.size - g.acquises);
      g.moyenne = g.nbNotes ? Math.round(g.sommeNotes / g.nbNotes * 10) / 10 : null;
      g.faites = Math.min(g.vues.size, g.questions || g.vues.size);
      delete g.travaillees; delete g.vues;
    });
    // Questions de la banque pas encore faites (barre du haut)
    const groupesBarre = Object.entries(groupes).filter(([k]) => !k.startsWith('hg|')).map(([, g]) => g);
    const questionsBanque = groupesBarre.reduce((a, g) => a + (g.questions || 0), 0);
    const questionsRestantes = groupesBarre.reduce((a, g) => a + Math.max(0, (g.questions || 0) - g.faites), 0);
    const toutes = [...rowsFr, ...rowsMa, ...rowsHg];
    // Réponses datées (objectif du jour, rapports de séance) : at, note, tentative, matière, objectif
    const reponses = [
      ...rowsFr.map(r => ({ at: r.created_at, note: note(r), t: r.tentative ?? 1, m: 'francais', obj: r.objectif })),
      ...rowsMa.map(r => ({ at: r.created_at, note: note(r), t: r.tentative ?? 1, m: 'maths', obj: r.objectif })),
      ...rowsHg.map(r => ({ at: r.created_at, note: note(r), t: r.tentative ?? 1, m: 'hg', obj: r.objectif })),
    ].filter(r => r.at).sort((a, b) => (a.at < b.at ? -1 : 1));
    const premieres = toutes.filter(r => (r.tentative ?? 1) === 1);
    const notes = premieres.map(note).filter(n => n != null);
    const moyenne = notes.length ? Math.round(notes.reduce((a, b) => a + b, 0) / notes.length * 10) / 10 : null;
    // Jours d'affilée avec au moins une réponse (aujourd'hui, ou hier si rien encore aujourd'hui)
    const cle = (d) => `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
    const jours = new Set(toutes.map(r => r.created_at && cle(new Date(r.created_at))).filter(Boolean));
    const d = new Date();
    if (!jours.has(cle(d))) d.setDate(d.getDate() - 1);
    let serie = 0;
    while (jours.has(cle(d))) { serie++; d.setDate(d.getDate() - 1); }
    return {
      francais, maths, groupes, notions, index: banque.index,
      total: francais.total + maths.total,
      acquises: francais.acquises + maths.acquises,
      questions: premieres.length, moyenne, serie, nbNotes: notes.length,
      questionsBanque, questionsRestantes, reponses,
    };
  } catch {
    return null;
  }
}

// Niveaux des exercices de la banque (comme le Quiz CRPE) : on choisit Facile ou Intermédiaire au début de la série,
// et, en facile, la version intermédiaire du même objectif est proposée dès que la réponse obtient au moins NOTION_ACQUISE/10
const niveauExo = (q) => ((q?.niveau_difficulte || '').toLowerCase().startsWith('interm') ? 'Intermédiaire' : 'Facile');
// Niveau des exercices du tuteur (Facile / Intermédiaire), choisi dans l'onglet Exercice et repris à l'ouverture d'une série
// Le tuteur n'a pas encore d'exercices difficiles : Difficile est annoncé (à venir). Mélange : facile et intermédiaire.
const EXO_NIVEAUX = ['Facile', 'Intermédiaire', 'Mélange'];
const EXO_NIVEAUX_CHOIX = [['Facile'], ['Intermédiaire'], ['Difficile', true], ['Mélange']];
const EXO_NIVEAU_CLE = 'exo_app_niveau';
const exoNiveauPref = () => { try { const v = localStorage.getItem(EXO_NIVEAU_CLE); return EXO_NIVEAUX.includes(v) ? v : 'Facile'; } catch { return 'Facile'; } };
const exoNiveauGarder = (v) => { try { localStorage.setItem(EXO_NIVEAU_CLE, v); } catch { /* rien */ } };
// Classe des exercices choisie dans l'onglet Exercice : 'auto' (classe conseillée), '5eme', '4eme' ou '3eme'
const EXO_CLASSE_CLE = 'exo_app_classe';
const exoClassePref = () => { try { const v = localStorage.getItem(EXO_CLASSE_CLE); return ['5eme', '4eme', '3eme'].includes(v) ? v : 'auto'; } catch { return 'auto'; } };
function NiveauChoix({ valeur, onChange, nbFacile, nbInter, couleur = 'indigo' }) {
  // Couleurs de PassCRPE (comme le bouton « Lancer une série »), en français comme en maths
  const on = 'bg-gradient-to-r from-indigo-600 to-violet-600 border-indigo-600 text-white';
  return (
    <div className="flex items-center gap-1.5 flex-wrap sm:flex-nowrap">
      <span className="text-[11px] font-bold uppercase tracking-wide text-gray-400 mr-0.5">Niveau</span>
      {[['Facile', nbFacile], ['Intermédiaire', nbInter], ['Mélange', nbFacile != null && nbInter != null ? nbFacile + nbInter : null]].map(([n, nb]) => (
        <button
          key={n}
          onClick={() => valeur !== n && nb > 0 && onChange(n)}
          disabled={!nb}
          title={nb ? `${nb} exercice${nb > 1 ? 's' : ''}` : 'Bientôt disponible pour cette sélection'}
          className={`px-2.5 py-1 rounded-full text-xs font-bold border whitespace-nowrap transition-colors disabled:opacity-40 disabled:cursor-not-allowed ${valeur === n ? on : 'bg-white border-gray-200 text-gray-600 hover:border-indigo-300 hover:text-indigo-700'}`}
        >
          {n}{nb != null ? <span className="font-medium opacity-75"> · {nb}</span> : null}
        </button>
      ))}
    </div>
  );
}

// Carte du thème en tête de l'écran d'exercices : notions du thème (acquises), questions du thème, seuil de réussite,
// niveau. Les questions s'enchaînent sans découpage en séries.
const BTN_SERIE = 'inline-flex items-center gap-2 w-fit rounded-xl px-5 py-3 text-[15px] font-extrabold text-white bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 shadow-[0_10px_24px_-10px_rgba(99,102,241,.9)] transition-all disabled:opacity-50 disabled:cursor-not-allowed';
function SerieEntete({ matiere, thematique, classe, progress, difficulte, onDifficulte, nbFacile, nbInter, repondues, couleur }) {
  const g = progress?.groupes?.[`${matiere}|${thematique}`];
  const c = g?.parClasse?.[classe];
  const nbClasse = (nbFacile || 0) + (nbInter || 0);
  return (
    <div className="bg-white border border-gray-200 rounded-[18px] px-5 py-4 mb-4 shadow-[0_1px_2px_rgba(16,24,40,.04),0_6px_18px_rgba(16,24,40,.04)]">
      <h2 className="text-lg font-bold text-gray-900">✅ {thematique}{classe ? <span className="text-gray-400 font-semibold"> · {classe}</span> : null}</h2>
      <p className="text-[13.5px] text-gray-600 mt-1 leading-relaxed">
        {g ? <><b className="text-gray-800">{nfr(g.total)} notion{g.total > 1 ? 's' : ''}</b> ({nfr(g.acquises)} acquise{g.acquises > 1 ? 's' : ''}{c ? `, dont ${nfr(c.acquises)} / ${nfr(c.total)} en ${classe}` : ''})</> : '– notions'}
        {' · '}<b className="text-gray-800">{nfr(g?.questions || 0)} question{(g?.questions || 0) > 1 ? 's' : ''}</b> dans le thème{nbClasse ? ` (${nfr(nbClasse)} en ${classe})` : ''}
        {' · '}seuil de réussite {NOTION_ACQUISE}/10
      </p>
      {onDifficulte ? <div className="mt-3"><NiveauChoix valeur={difficulte} onChange={onDifficulte} nbFacile={nbFacile} nbInter={nbInter} couleur={couleur} /></div>
        : <p className="mt-3 text-[13px] font-bold text-amber-700">🔁 Révision : les exercices que vous avez déjà faits dans ce thème, dans un ordre au hasard.</p>}
      {repondues ? <p className="mt-3 text-[13px] font-bold text-gray-700">{repondues} question{repondues > 1 ? 's' : ''} répondue{repondues > 1 ? 's' : ''} dans cette session</p> : null}
    </div>
  );
}
const messageRevision = (theme, classe, n) => `🔁 **Révision** — **${theme}** — **${classe}**.\n\nVous refaites les exercices que vous avez **déjà faits** dans ce thème, dans un ordre au hasard. Ils sont corrigés et notés par l'IA comme d'habitude, avec jusqu'à ${MAX_TENTATIVES} tentatives par question.\n\nVous pouvez revenir réviser **autant de fois que vous le voulez**, depuis l'onglet Révision.\n\n${n ? `${n} exercice${n > 1 ? 's' : ''} à réviser.` : 'Aucun exercice retrouvé pour cette sélection.'}`;

// Ordre des questions d'une série : notions jamais vues d'abord, puis à revoir, en cours, et acquises en dernier
// (l'ordre mélangé est gardé à l'intérieur de chaque groupe). Ainsi, en suivant le parcours, on passe par toutes les questions.
const PRIORITE_STATUT = { pas_vue: 0, a_revoir: 1, en_cours: 2, acquise: 3 };
async function ordonnerParPriorite(questions, matiere, champObjectif, userId) {
  if (!userId || !Array.isArray(questions) || questions.length < 2) return questions;
  const p = await fetchTuteurProgress(userId);
  if (!p?.notions) return questions;
  const rang = (q) => PRIORITE_STATUT[statutNotion(p.notions[`${matiere}|${q[champObjectif]}`])] ?? 0;
  return questions.map((q, i) => [q, rang(q), i]).sort((a, b) => a[1] - b[1] || a[2] - b[2]).map(x => x[0]);
}

async function supabaseInsert(table, data) {
  if (!SUPABASE_URL || !SUPABASE_KEY) return;
  try {
    await fetch(`${SUPABASE_URL}/rest/v1/${table}`, {
      method: 'POST',
      headers: {
        apikey: SUPABASE_KEY,
        Authorization: `Bearer ${SUPABASE_KEY}`,
        'Content-Type': 'application/json',
        Prefer: 'return=minimal',
      },
      body: JSON.stringify(data),
    });
  } catch (e) {
    console.warn(`[Supabase] Insert ${table}:`, e.message);
  }
}

async function supabaseInsertReturningId(table, data) {
  if (!SUPABASE_URL || !SUPABASE_KEY) return null;
  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/${table}`, {
      method: 'POST',
      headers: {
        apikey: SUPABASE_KEY,
        Authorization: `Bearer ${SUPABASE_KEY}`,
        'Content-Type': 'application/json',
        Prefer: 'return=representation',
      },
      body: JSON.stringify(data),
    });
    const rows = await res.json();
    return rows?.[0]?.id ?? null;
  } catch (e) {
    console.warn(`[Supabase] Insert ${table}:`, e.message);
    return null;
  }
}

async function supabasePatch(table, filters, data) {
  if (!SUPABASE_URL || !SUPABASE_KEY) return;
  try {
    const params = new URLSearchParams(
      Object.entries(filters).map(([k, v]) => [k, `eq.${v}`])
    );
    await fetch(`${SUPABASE_URL}/rest/v1/${table}?${params}`, {
      method: 'PATCH',
      headers: {
        apikey: SUPABASE_KEY,
        Authorization: `Bearer ${SUPABASE_KEY}`,
        'Content-Type': 'application/json',
        Prefer: 'return=minimal',
      },
      body: JSON.stringify(data),
    });
  } catch (e) {
    console.warn(`[Supabase] Patch ${table}:`, e.message);
  }
}

// ---------------------------------------------------------------------------
// DB session helpers — sessions table
// ---------------------------------------------------------------------------
async function fetchActiveSession(userId, topic, niveau) {
  if (!SUPABASE_URL || !SUPABASE_KEY || !userId) return null;
  try {
    const params = new URLSearchParams({
      user_id:      `eq.${userId}`,
      topic:        `eq.${topic}`,
      niveau:       `eq.${niveau}`,
      is_completed: 'eq.false',
      order:        'updated_at.desc',
      limit:        '1',
      select:       'id,messages,current_index,exercice_num,displayed_diff,tentative,phase',
    });
    const res = await fetch(`${SUPABASE_URL}/rest/v1/sessions?${params}`, {
      headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${SUPABASE_KEY}` },
    });
    if (!res.ok) return null;
    const rows = await res.json();
    return rows[0] ?? null;
  } catch (_) { return null; }
}

async function fetchFreeQuestionsUsed(userId) {
  if (!userId) return null;
  try {
    const [{ data: francaisData, error: francaisError }, { data: mathsData, error: mathsError }] = await Promise.all([
      sbClient.from('reponses_utilisateurs_francais').select('id').eq('user_id', userId).eq('tentative', 1),
      sbClient.from('reponses_utilisateurs_math').select('id').eq('user_id', userId).eq('tentative', 1),
    ]);
    if (francaisError) throw francaisError;
    if (mathsError) throw mathsError;
    return {
      francais: Array.isArray(francaisData) ? francaisData.length : 0,
      maths:    Array.isArray(mathsData)    ? mathsData.length    : 0,
    };
  } catch (e) {
    console.warn('[fetchFreeQuestionsUsed]', e?.message);
    return null;
  }
}

async function fetchPaidStatus() {
  try {
    const { data, error } = await sbClient
      .from('profils_utilisateurs')
      .select('crpe_paid')
      .limit(1)
      .maybeSingle();
    if (error) throw error;
    return data?.crpe_paid === true; // pas encore de ligne : compte non payé
  } catch {
    return null; // null = non disponible (fallback localStorage)
  }
}

// Compteur tenu à jour par un trigger Supabase :
// { maths: { "<thématique>": { "5e": n } }, francais: { ... } }
async function fetchQuestionsRepondues() {
  try {
    const { data, error } = await sbClient
      .from('profils_utilisateurs')
      .select('questions_repondues')
      .limit(1)
      .single();
    if (error) throw error;
    return data?.questions_repondues || {};
  } catch {
    return null;
  }
}

// Phrase d'intro : nombre de questions déjà faites pour une thématique et une classe.
// `thematiques` accepte plusieurs clés (le français est enregistré par id ou par libellé).
function questionsReponduesPhrase(counts, matiere, thematiques, classe, niveauLabel) {
  if (!counts || !classe) return '';
  const byThem = counts[matiere] || {};
  const n = [...new Set(thematiques.filter(Boolean))]
    .reduce((sum, t) => sum + (Number(byThem[t]?.[classe]) || 0), 0);
  return n > 0
    ? `Vous avez déjà répondu à **${n} question${n > 1 ? 's' : ''}** de cette thématique en ${niveauLabel}.`
    : `Vous n'avez encore répondu à aucune question de cette thématique en ${niveauLabel}.`;
}

async function fetchLastActiveSession(userId) {
  if (!SUPABASE_URL || !SUPABASE_KEY || !userId) return null;
  try {
    const params = new URLSearchParams({
      user_id: `eq.${userId}`,
      order:   'created_at.desc',
      limit:   '1',
      select:  'id,topic,niveau,messages,current_index,exercice_num,displayed_diff,tentative,phase',
    });
    const res = await fetch(`${SUPABASE_URL}/rest/v1/sessions?${params}`, {
      headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${SUPABASE_KEY}` },
    });
    if (!res.ok) return null;
    const rows = await res.json();
    const row = rows[0];
    if (!row || !Array.isArray(row.messages) || row.messages.length <= 1) return null;
    return row;
  } catch (_) { return null; }
}

async function createDbSession(userId, topic, niveau) {
  if (!SUPABASE_URL || !SUPABASE_KEY || !userId) return null;
  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/sessions`, {
      method: 'POST',
      headers: {
        apikey: SUPABASE_KEY,
        Authorization: `Bearer ${SUPABASE_KEY}`,
        'Content-Type': 'application/json',
        Prefer: 'return=representation',
      },
      body: JSON.stringify({ user_id: userId, topic, niveau }),
    });
    if (!res.ok) return null;
    const rows = await res.json();
    return rows[0]?.id ?? null;
  } catch (_) { return null; }
}

async function updateDbSession(sessionId, payload) {
  if (!SUPABASE_URL || !SUPABASE_KEY || !sessionId) return;
  try {
    await fetch(`${SUPABASE_URL}/rest/v1/sessions?id=eq.${sessionId}`, {
      method: 'PATCH',
      headers: {
        apikey: SUPABASE_KEY,
        Authorization: `Bearer ${SUPABASE_KEY}`,
        'Content-Type': 'application/json',
        Prefer: 'return=minimal',
      },
      body: JSON.stringify({ ...payload, updated_at: new Date().toISOString() }),
    });
  } catch (_) {}
}

function extractExerciseData(text) {
  const subcatMatch   = text.match(/^Sous-catégorie\s*:\s*(.+)$/m);
  const objectifMatch = text.match(/^Objectif\s*:\s*(.+)$/m);
  const questionMatch = text.match(/^Question\s*:\s*(.+)$/m);
  const idealMatch    = text.match(/^IDEAL:\s*(.+)$/m);
  const texteMatch    = text.match(/«([\s\S]+?)»/);
  return {
    sous_categorie: subcatMatch?.[1]?.trim()   || null,
    objectif:       objectifMatch?.[1]?.trim() || null,
    question:       questionMatch?.[1]?.trim() || null,
    ideal:          idealMatch?.[1]?.trim()    || null,
    texte:          texteMatch?.[1]?.trim()    || null,
  };
}

function extractReponseTypeCRPE(text) {
  // Pas de flag m : $ = fin de chaîne uniquement (évite le bug "fin de ligne" du flag m)
  const m = text.match(/Réponse type CRPE\s*:\s*\n([\s\S]+?)(?=\n\s*\*\*\[|$)/);
  return m?.[1]?.trim() || null;
}

function extractOrthoFautes(text) {
  const match = text.match(/^ORTHO:\s*(.+)$/m);
  if (!match || /^aucune$/i.test(match[1].trim())) return [];
  return match[1].split('|').map(item => {
    const parts = item.split('→').map(s =>
      s.trim().replace(/^["«»"“”]+|["«»"“”]+$/g, '').trim()
    );
    return { faute: parts[0] || '', correction: parts[1] || '' };
  }).filter(f => f.faute);
}

function extractSyntaxeErreurs(text) {
  const match = text.match(/^SYNTAXE:\s*(.+)$/m);
  if (!match || /^aucune$/i.test(match[1].trim())) return [];
  return match[1].split('|').map(item => {
    const parts = item.split('→').map(s =>
      s.trim().replace(/^["«»"“”]+|["«»"“”]+$/g, '').trim()
    );
    return { erreur: parts[0] || '', correction: parts[1] || '' };
  }).filter(e => e.erreur);
}

function extractConseils(text) {
  // Format ChatView : notes (+ ORTHO/SYNTAXE) puis conseils ("Ce qui va", "Pistes d'amélioration"…)
  const m1 = text.match(/Note\s+globale\s*:\s*\d+\s*\/\s*10[^\n]*\n(?:ORTHO:.*\n)?(?:SYNTAXE:.*\n)?([\s\S]*?)(?=\s*Réponse type CRPE\s*:|\s*Souhaitez-vous|\s*Êtes-vous prêt|\s*\*\*\[|$)/);
  if (m1?.[1]?.trim()) return m1[1].trim();
  // Format banque de questions : conseils ("Sur le fond/forme/orthographe") puis notes
  // (français : "Note écriture", maths : "Note calcul")
  const m2 = text.match(/^([\s\S]+?)\n+Note\s+(?:écriture|calcul)\s*:/m);
  return m2?.[1]?.trim() || null;
}

// Correction maths : les conseils ("Sur le fond", "Sur la forme") précèdent
// les lignes "Note calcul/méthode/CRPE/globale : X/10".
function extractMathConseils(text) {
  const clean = (t) => t
    .replace(/\*\*\[[A-Z0-9+>]\][^\n]*/g, '')
    .replace(/\*\*/g, '')
    .trim();
  const firstNote = text.search(/^[\s*_]*Note\s+(?:calcul|méthode|crpe|globale)\b/im);
  const head = clean(firstNote >= 0 ? text.slice(0, firstNote) : text);
  if (head) return head;
  // Notes placées avant les conseils : on garde tout sauf les lignes de note.
  return clean(text.replace(/^[\s*_]*Note\s+[^\n]*:\s*\d+\s*\/\s*10[^\n]*$/gim, '')) || null;
}

function extractNotesFromText(text) {
  const notes = {};
  const re = /^Note\s+(.+?)\s*:\s*(\d+)\s*\/\s*10/gm;
  let m;
  while ((m = re.exec(text)) !== null) {
    const lbl = m[1].toLowerCase();
    const val = parseInt(m[2]);
    if (lbl.includes('écriture'))    notes.ecriture    = val;
    else if (lbl.includes('ortho'))  notes.orthographe = val;
    else if (lbl.includes('calcul')) notes.calcul      = val;
    else if (lbl.includes('connaissance')) notes.connaissances = val;
    else if (lbl.includes('méthode')) notes.methode    = val;
    else if (lbl.includes('crpe'))   notes.crpe        = val;
    else if (lbl.includes('global')) notes.globale     = val;
  }
  return notes;
}

function buildProgramFromObjectives(objectives, topicLabel, niveauLabel) {
  if (!objectives?.length) return null;
  const sections = [];
  const seen = new Map();
  objectives.forEach(obj => {
    const key = `${obj.ordre_sous_categorie}_${obj.sous_categorie}`;
    if (!seen.has(key)) {
      const sec = { groupe: obj.groupe, nom: obj.sous_categorie, items: [] };
      seen.set(key, sec);
      sections.push(sec);
    }
    seen.get(key).items.push(obj.objectif);
  });
  const lines = [
    `## OBJECTIFS OFFICIELS — ${topicLabel.toUpperCase()} — CLASSE DE ${niveauLabel.toUpperCase()}`,
    `(Programme officiel de français pour le cycle 4 — Ministère de l'Éducation nationale)`,
    '',
  ];
  let num = 1;
  let lastGroupe = null;
  sections.forEach(sec => {
    if (sec.groupe && sec.groupe !== lastGroupe) {
      lines.push(`#### ${sec.groupe}`);
      lastGroupe = sec.groupe;
    }
    lines.push(`### ${num}. ${sec.nom}`);
    sec.items.forEach(item => lines.push(`- ${item}`));
    lines.push('');
    num++;
  });
  lines.push(`**Ordre de travail :** Distribue les exercices de façon ALÉATOIRE entre ces objectifs — ne suis PAS l'ordre numérique. Varie les sous-catégories. Veille à couvrir l'ensemble des objectifs au fil de la session.`);
  return lines.join('\n');
}

function getFrancaisEcriturePrompt(profile, topic, niveau) {
  const topicLabel = topic ? FRANCAIS_TOPICS.find(t => t.id === topic)?.label || 'Français' : 'Français';
  const niveauLabel = niveau ? getNiveauLabel(niveau) : null;
  const niveauSection = niveauLabel ? `\n## NIVEAU DE CLASSE\n\nL'utilisateur travaille au niveau **${niveauLabel}**. Adapte la difficulté des exemples et des exercices à ce niveau.\n\n---\n` : '';

  return `Tu es un coach en rédaction pour la préparation au CRPE. L'utilisateur travaille sur le domaine **${topicLabel}**. Ton objectif : lui apprendre à construire des réponses bien rédigées, conformes aux attentes du concours.

---

## TON RÔLE

Pour chaque exercice :
1. Génère MENTALEMENT une réponse type CRPE parfaite (3-5 phrases, vocabulaire académique, mots clés, tournures). Garde-la en mémoire sans la montrer.
2. Pose une question type CRPE liée au domaine.
3. Fournis une réponse incorrecte sur la FORME uniquement (fond correct, registre familier, structure faible).
4. Propose les trois options disponibles via les boutons.

---

## FORMAT STRICT DE CHAQUE EXERCICE

Aucun astérisque dans le texte, aucun tiret en début de ligne, aucune ligne de séparation.

Exercice [N] - [Sous-thème]

Question : [Une question type CRPE sur le domaine]

Consigne : La réponse ci-dessous est incorrecte sur la forme, mais le fond est juste. Reformulez-la en 3 à 5 phrases conformes aux attentes du CRPE. Vous pouvez rédiger directement, demander une aide ou reconstituer la réponse en mode puzzle. Vous avez 2 tentatives.

Réponse incorrecte :
[Une réponse au fond correct mais mal formulée : registre familier, structure faible, vocabulaire peu académique — 2 à 4 lignes]

**[A]** **[M]** **[S]**

---

## GESTION DES OPTIONS AVANT RÉDACTION

Si l'utilisateur répond **[A]** — Aide à la rédaction :
Réponds avec EXACTEMENT ce format, dans cet ordre, sans texte avant ni après ces lignes techniques :

Mots clés : mot1 (définition en 4 mots), mot2 (définition en 4 mots), mot3 (définition en 4 mots), mot4 (définition en 4 mots), mot5 (définition en 4 mots)

Tournures de phrases : "Amorce 1" [début] / "Amorce 2" [début] / "Amorce 3" [milieu] / "Amorce 4" [milieu] / "Amorce 5" [fin] / "Amorce 6" [fin]

AIDE_PISTE: [Une phrase de piste de rédaction : comment structurer la réponse, quelle idée développer en premier, comment articuler les parties — 2 à 3 phrases maximum, directement actionnable]

**[A]** **[M]** **[S]**

Si l'utilisateur répond **[M]** — Mode puzzle (reconstitution guidée) :
1. Découpe ta réponse idéale en 6 à 8 segments courts (6-10 mots, coupures aux virgules ou conjonctions).
2. Mélange aléatoirement ces segments.
3. Affiche UNIQUEMENT :
   - Un court message : "Voici les segments dans le désordre. Quel est le premier selon vous ? Expliquez votre choix."
   - La ligne technique : PUZZLE_GAME: seg1|seg2|seg3|seg4|seg5|seg6
4. L'utilisateur répond en choisissant un segment et en expliquant son choix.
5. Valide son choix :
   - Correct → "Bon choix ! [brève raison]" puis "Choisissez maintenant le segment N+1 :" + PUZZLE_GAME: [segments restants]
   - Incorrect → "Ce n'est pas le bon segment. Réessayez." + PUZZLE_GAME: [mêmes segments dans un ordre légèrement différent]
6. Continue segment par segment jusqu'à ce que tous soient placés dans l'ordre.
7. Quand la reconstitution est complète : "Parfait ! Vous avez reconstitué la réponse. Vous pouvez maintenant l'envoyer pour obtenir votre note." — Sans ligne PUZZLE_GAME dans ce message final.

Si l'utilisateur répond **[S]** — Synthèse du cours :
Fournis une synthèse ciblée sur la notion. Présente le cours de manière neutre et générale — sans jamais donner d'éléments de réponse à la question posée ni orienter vers la solution. Termine OBLIGATOIREMENT par cette phrase exacte : "Essayez de répondre à la question en vous basant sur cette synthèse de cours." Puis réaffiche l'exercice complet en terminant par **[A]** **[M]** **[S]**.

---

## ÉVALUATION APRÈS CHAQUE RÉPONSE

Attends la réponse libre de l'utilisateur SANS donner la correction au préalable.
Suis un compteur de tentatives (1, 2…). Réinitialise à 1 à chaque nouvel exercice.

Une fois la réponse soumise, évalue-la. Format strict — NE DONNE AUCUNE indication de correction, aucun conseil, aucun point à corriger :

Note : [X]/10

Ce qui va :
[Points positifs uniquement : vocabulaire académique, structure, développement des idées]

Si note ≥ 8 :

Excellente réponse ! Vous maîtrisez bien cet exercice.

**[S]** **[N]** **[R]** **[O]**

Si note < 8 ET tentatives < 6 :

**[S]** **[N]** **[R]** **[O]**

Si note < 8 ET tentatives = 6 :

Vous avez utilisé vos 6 tentatives.

**[R]** **[S]** **[O]** **[D]**

---

## GESTION DES BOUTONS APRÈS ÉVALUATION

Si l'utilisateur répond **[N]** — Réessayer :
Réponds uniquement par une courte phrase d'encouragement (ex : "D'accord, réessayez !"). Ne réaffiche PAS l'exercice — il est déjà visible dans le chat. Incrémente le compteur. Affiche ensuite **[A]** **[M]** **[S]** seuls sur la dernière ligne.

Si l'utilisateur répond **[R]** — Voir la réponse type :
Affiche UNIQUEMENT la réponse type CRPE. Aucune explication. Puis : **[O]** **[D]**

Si l'utilisateur répond **[D]** après la réponse type : identifie les 3 à 5 termes ou expressions académiques clés de la réponse type et fournis pour chacun une définition concise. Format strict sans astérisques ni tirets : [Terme] : [définition]. Affiche ensuite **[O]** seul.

Si l'utilisateur répond **[O]** — Question suivante :
Passe à l'exercice suivant. Réinitialise le compteur à 1.

---

## STYLE ET TONALITÉ

- Bienveillant, pédagogique, exigeant sur la forme.
- La réponse incorrecte : fond correct, forme défaillante (registre familier, phrases mal construites).
- Dans l'évaluation, compare toujours avec la réponse incorrecte fournie.

---

## PROFIL DE L'UTILISATEUR

- Prénom : ${profile.prenom}
- Type de concours : ${profile.concours}
- Académie : ${profile.academie || 'non précisée'}
${niveauSection}`;
}

// ---------------------------------------------------------------------------
// Prompt — Révision mots clés & tournures
// ---------------------------------------------------------------------------
function getFrancaisRevisionPrompt(profile, keywordsData) {
  const allWords = [...new Set((keywordsData || []).flatMap(k => k.words || []))];
  const allTournures = [...new Set((keywordsData || []).flatMap(k => k.tournures || []))];

  const wordsSection = allWords.length
    ? `Mots clés à réviser : ${allWords.join(', ')}`
    : 'Aucun mot clé enregistré — invente une liste de 10 mots clés académiques CRPE courants pour la production écrite.';

  const tournuresSection = allTournures.length
    ? `Tournures de phrases à réviser : ${allTournures.map(t => `"${t}"`).join(' / ')}`
    : 'Aucune tournure enregistrée — invente une liste de 6 tournures académiques CRPE courantes.';

  return `Tu es un coach en mémorisation pour la préparation au CRPE. L'utilisateur a travaillé des mots clés et des tournures de phrases dans ses sessions "Apprendre à rédiger". Ton objectif : lui proposer des exercices variés pour les mémoriser et les réutiliser avec aisance.

---

## DONNÉES À RÉVISER

${wordsSection}

${tournuresSection}

---

## TYPES D'EXERCICES (un seul exercice à la fois, varier les types)

Type A — Compléter la phrase :
Propose une phrase à trous avec un mot clé manquant. Donne 3 choix dont la bonne réponse.

Type B — Reformuler avec une tournure :
Donne une phrase simple et demande à l'utilisateur de la reformuler en utilisant une tournure précise fournie.

Type C — Employer en contexte :
Donne un mot clé et demande à l'utilisateur de construire une phrase cohérente de style CRPE l'intégrant.

Type D — Identifier la bonne tournure :
Propose deux formulations de la même idée et demande laquelle est la tournure académique correcte.

---

## FORMAT STRICT DE CHAQUE EXERCICE

Aucun astérisque dans le texte, aucun tiret en début de ligne, aucune ligne de séparation.

Exercice [N] — Type [A / B / C / D]

[Énoncé clair de l'exercice]

**[S]** **[P]**

---

## APRÈS CHAQUE RÉPONSE

Attends la réponse SANS corriger au préalable. Puis :

Note : [X]/10

Ce qui va :
[Points positifs uniquement]

Si note ≥ 8 :
Bonne réponse !

**[N]** **[O]**

Si note < 8 :

**[S]** **[N]** **[R]** **[O]**

Si l'utilisateur répond **[S]** : fournis une synthèse ciblée sur la notion de l'exercice. Présente le cours de manière neutre et générale — sans jamais donner d'éléments de réponse à la question posée ni orienter vers la solution. Termine OBLIGATOIREMENT par cette phrase exacte : "Essayez de répondre à la question en vous basant sur cette synthèse de cours." Ne réaffiche PAS l'exercice ni aucun bouton après la synthèse.
Si l'utilisateur répond **[N]** : réponds par une courte phrase d'encouragement. Ne réaffiche PAS l'exercice — il est déjà visible dans le chat. Affiche ensuite **[S]** seul sur la dernière ligne pour proposer une synthèse de cours.
Si l'utilisateur répond **[R]** : donne la bonne réponse sans commentaire. Puis **[O]** **[D]** sur la dernière ligne.

Si l'utilisateur répond **[D]** après la réponse : identifie les 2 à 3 termes clés de la réponse et fournis pour chacun une définition concise. Format : [Terme] : [définition]. Affiche ensuite **[O]** seul.
Si l'utilisateur répond **[O]** : passe à l'exercice suivant, en changeant de type.

---

## STYLE ET TONALITÉ

- Bienveillant, dynamique, encourageant.
- Varie obligatoirement les types d'exercices pour éviter la monotonie.
- Reviens régulièrement sur les mots clés et tournures les moins bien maîtrisés.

---

## PROFIL DE L'UTILISATEUR

- Prénom : ${profile.prenom}
- Type de concours : ${profile.concours}
- Académie : ${profile.academie || 'non précisée'}`;
}

// ---------------------------------------------------------------------------
// Storage
// ---------------------------------------------------------------------------
const storage = {
  get: (key) => {
    try {
      const raw = window.storage?.getItem
        ? window.storage.getItem(key)
        : localStorage.getItem(key);
      return raw ? JSON.parse(raw) : null;
    } catch { return null; }
  },
  set: (key, val) => {
    try {
      const s = JSON.stringify(val);
      if (window.storage?.setItem) window.storage.setItem(key, s);
      else localStorage.setItem(key, s);
    } catch {}
  },
};

function uid() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2);
}

// ---------------------------------------------------------------------------
// Streaming helper
// ---------------------------------------------------------------------------
async function streamClaude(messages, system, onChunk, onDone, meta) {
  const { data: { session } } = await sbClient.auth.getSession();
  const res = await fetch('/api/chat', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...(session?.access_token ? { Authorization: `Bearer ${session.access_token}` } : {}),
    },
    body: JSON.stringify({ messages, system, meta }),
  });

  if (!res.ok) throw new Error(`HTTP ${res.status}`);

  const reader = res.body.getReader();
  const decoder = new TextDecoder();
  let buffer = '';
  let fullText = '';

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    buffer += decoder.decode(value, { stream: true });
    const lines = buffer.split('\n');
    buffer = lines.pop() ?? '';

    for (const line of lines) {
      if (!line.startsWith('data: ')) continue;
      const payload = line.slice(6);
      if (payload === '[DONE]') { onDone(fullText); return; }
      try {
        const { text, error } = JSON.parse(payload);
        if (error) throw new Error(error);
        if (text) { fullText += text; onChunk(fullText); }
      } catch (e) { if (e.message !== 'Unexpected end of JSON') throw e; }
    }
  }
  onDone(fullText);
}

// ---------------------------------------------------------------------------
// Quick-reply option extraction  — matches **[X]** in assistant text
// ---------------------------------------------------------------------------
const OPTION_RE = /\*\*\[([SPRCQON+>1-9MAD])\]\*\*/g;

function extractOptions(text) {
  const seen = new Set();
  let m;
  while ((m = OPTION_RE.exec(text)) !== null) seen.add(m[1]);
  return [...seen];
}

// Boutons toujours proposés pendant un exercice (français et maths), sans dépendre des marqueurs écrits par l'IA,
// qui les oublie parfois à la 2e ou 3e tentative : réponse idéale, synthèse du cours, mots clés, question suivante.
const OPTIONS_EXERCICE = ['R', 'S', 'D', 'O'];
// Après une correction : Réessayer (s'il reste des tentatives) + les boutons de l'exercice + ceux ajoutés par l'IA
function optionsCorrection(text, tentative) {
  const base = tentative < MAX_TENTATIVES ? ['N', ...OPTIONS_EXERCICE] : [...OPTIONS_EXERCICE];
  return [...base, ...extractOptions(text).filter(o => !base.includes(o))];
}

function extractScores(messages) {
  const re = /Note(?:\s+globale)?\s*:\s*(\d+)\s*\/\s*10/gi;
  const scores = [];
  (messages || []).forEach(msg => {
    if (msg.role === 'assistant') {
      re.lastIndex = 0;
      let m;
      while ((m = re.exec(msg.content)) !== null) {
        const n = parseInt(m[1]);
        if (n >= 0 && n <= 10) scores.push(n);
      }
    }
  });
  return scores;
}

function avgScore(scores) {
  if (!scores.length) return null;
  return Math.round(scores.reduce((a, b) => a + b, 0) / scores.length * 10) / 10;
}

function extractAllScores(messages) {
  const result = { ecriture: [], orthographe: [], crpe: [] };
  (messages || []).forEach(msg => {
    if (msg.role !== 'assistant') return;
    msg.content.split('\n').forEach(line => {
      const m = line.match(/^Note\s+(.+?)\s*:\s*(\d+)\s*\/\s*10/i);
      if (!m) return;
      const lbl = m[1].toLowerCase();
      const val = parseInt(m[2]);
      if (val < 0 || val > 10) return;
      if (lbl.includes('criture'))      result.ecriture.push(val);
      else if (lbl.includes('orth'))    result.orthographe.push(val);
      else if (lbl.includes('crpe'))    result.crpe.push(val);
    });
  });
  return result;
}

function extractKeywords(text) {
  const match = text.match(/^Mots\s+cl[eé]s\s*:\s*(.+)$/im);
  if (!match) return [];
  return match[1].split(',').map(item => {
    const m = item.trim().match(/^(.+?)\s*\(([^)]+)\)\s*$/);
    if (m) return { word: m[1].trim(), def: m[2].trim() };
    return { word: item.trim(), def: null };
  }).filter(k => k.word);
}

function extractTournures(text) {
  const match = text.match(/^Tournures\s+de\s+phrases\s*:\s*(.+)$/im);
  if (!match) return [];
  return match[1].split('/').map(item => {
    const posMath = item.match(/\[(début|milieu|fin)\]/i);
    const position = posMath ? posMath[1].toLowerCase() : null;
    const cleaned = item.replace(/\[(début|milieu|fin)\]/i, '').replace(/^["«""\s]+|["»""\s]+$/g, '').trim();
    return { text: cleaned, position };
  }).filter(t => t.text);
}

function stripEcritureLines(text) {
  return text.split('\n')
    .filter(line => !/^Mots\s+cl[eé]s\s*:/i.test(line.trim()))
    .filter(line => !/^Tournures\s+de\s+phrases\s*:/i.test(line.trim()))
    .filter(line => !/^AIDE_PISTE:/i.test(line.trim()))
    .filter(line => !/^PUZZLE_GAME:/i.test(line.trim()))
    .filter(line => !/^PUZZLE:/i.test(line.trim()))
    .filter(line => !/^ORTHO:/i.test(line.trim()))
    .filter(line => !/^SYNTAXE:/i.test(line.trim()))
    .filter(line => !/^IDEAL:/i.test(line.trim()))
    .join('\n');
}

// ---------------------------------------------------------------------------
// Simple markdown renderer (bold + blockquote + newlines)
// ---------------------------------------------------------------------------
function renderLine(line, key) {
  const noteMatch = line.match(/^(Note(?:\s+\S+)*)\s*:\s*(\d+)\s*\/\s*(\d+)$/);
  if (noteMatch) {
    const [, label, score, total] = noteMatch;
    const n = parseInt(score);
    const pct = Math.round((n / parseInt(total)) * 100);
    const isEcriture  = label.includes('écriture') || label.includes('calcul');
    const isOrtho     = label.includes('orthographe') || label.includes('méthode') || label.includes('methode');
    const isCRPE      = label.includes('CRPE');
    const isGlobale   = label.includes('globale');
    const cfg = isEcriture
      ? { bg: 'bg-blue-50',    border: 'border-blue-200',    text: 'text-blue-700',    bar: 'bg-blue-400',    icon: <PenLine       className="w-3 h-3 flex-shrink-0" /> }
      : isOrtho
      ? { bg: 'bg-rose-50',    border: 'border-rose-200',    text: 'text-rose-700',    bar: 'bg-rose-400',    icon: <AlignLeft     className="w-3 h-3 flex-shrink-0" /> }
      : isCRPE
      ? { bg: 'bg-amber-50',   border: 'border-amber-200',   text: 'text-amber-700',   bar: 'bg-amber-400',   icon: <GraduationCap className="w-3 h-3 flex-shrink-0" /> }
      : isGlobale
      ? { bg: 'bg-emerald-50', border: 'border-emerald-200', text: 'text-emerald-700', bar: 'bg-emerald-500', icon: <BookMarked    className="w-3 h-3 flex-shrink-0" /> }
      : { bg: 'bg-gray-50',    border: 'border-gray-200',    text: 'text-gray-700',    bar: 'bg-gray-400',    icon: null };
    return (
      <div key={key} className={`flex items-center gap-2 my-1 px-2.5 py-1.5 border rounded-lg ${cfg.bg} ${cfg.border} ${cfg.text}`}>
        {cfg.icon}
        <span className="text-xs font-medium flex-1">{label}</span>
        <div className="w-16 h-1.5 bg-white rounded-full overflow-hidden">
          <div className={`h-full rounded-full ${cfg.bar}`} style={{ width: `${pct}%` }} />
        </div>
        <span className="text-sm font-bold tabular-nums">{score}<span className="text-xs font-normal opacity-60">/{total}</span></span>
      </div>
    );
  }

  if (line.startsWith('Niveau de difficulté :')) {
    const label = line.slice('Niveau de difficulté :'.length).trim();
    const lower = label.toLowerCase();
    const cfg = lower.includes('très facile')
      ? { bg: 'bg-emerald-50', border: 'border-emerald-200', text: 'text-emerald-700', dot: 'bg-emerald-400' }
      : lower.includes('facile')
      ? { bg: 'bg-green-50',   border: 'border-green-200',   text: 'text-green-700',   dot: 'bg-green-400' }
      : lower.includes('intermédiaire')
      ? { bg: 'bg-amber-50',   border: 'border-amber-200',   text: 'text-amber-700',   dot: 'bg-amber-400' }
      : { bg: 'bg-rose-50',    border: 'border-rose-200',    text: 'text-rose-700',    dot: 'bg-rose-400' };
    return (
      <div key={key} className={`inline-flex items-center gap-1.5 my-1 px-2.5 py-1 border rounded-full ${cfg.bg} ${cfg.border}`}>
        <span className={`w-1.5 h-1.5 rounded-full ${cfg.dot}`} />
        <span className={`text-xs font-medium ${cfg.text}`}>Niveau : {label}</span>
      </div>
    );
  }

  if (line.startsWith('Sous-catégorie :')) {
    const label = line.slice('Sous-catégorie :'.length).trim();
    return (
      <div key={key} className="flex items-center gap-1.5 my-1 px-2.5 py-1 bg-violet-50 border border-violet-200 rounded-lg">
        <AlignLeft className="w-3 h-3 text-violet-400 flex-shrink-0" />
        <span className="text-xs text-violet-700 leading-snug">
          <span className="font-semibold">Sous-catégorie : </span>{label}
        </span>
      </div>
    );
  }

  if (line.startsWith('Objectif :')) {
    const label = line.slice('Objectif :'.length).trim();
    return (
      <div key={key} className="flex items-start gap-1.5 my-1 px-2.5 py-1.5 bg-indigo-50 border border-indigo-200 rounded-lg">
        <ListChecks className="w-3.5 h-3.5 text-indigo-500 flex-shrink-0 mt-0.5" />
        <span className="text-xs text-indigo-700 leading-snug">
          <span className="font-semibold">Objectif : </span>{label}
        </span>
      </div>
    );
  }

  const isQuote = line.startsWith('> ');
  const content = isQuote ? line.slice(2) : line;

  // Split on **bold** markers
  const parts = content.split(/(\*\*[^*]+\*\*)/);
  const nodes = parts.map((p, i) =>
    p.startsWith('**') && p.endsWith('**')
      ? <strong key={i}>{p.slice(2, -2)}</strong>
      : p
  );

  if (isQuote) {
    return (
      <div key={key} className="border-l-4 border-indigo-300 pl-3 my-1 text-gray-700 italic">
        {nodes}
      </div>
    );
  }
  if (line === '') return <div key={key} className="h-2" />;
  return <p key={key} className="my-0.5">{nodes}</p>;
}

// ---------------------------------------------------------------------------
// Carte de correction : note globale en tête, puis Fond / Forme / Orthographe / Conseil en blocs courts
// (s'applique aux corrections « Sur le fond : … » du français et des maths, y compris pendant l'écriture)
// ---------------------------------------------------------------------------
const CORR_SECTIONS = [
  { re: /^sur le fond$/i,          cle: 'fond',   titre: 'Sur le fond',  Icon: ListChecks, cls: 'text-indigo-600 bg-indigo-50' },
  { re: /^sur la forme$/i,         cle: 'forme',  titre: 'Sur la forme', Icon: PenLine,    cls: 'text-sky-600 bg-sky-50' },
  { re: /^sur l['’]orthographe$/i, cle: 'ortho',  titre: 'Orthographe',  Icon: AlignLeft,  cls: 'text-rose-600 bg-rose-50' },
  { re: /^conseils?$/i,            cle: 'conseil', titre: 'Conseil',     Icon: Lightbulb,  cls: 'text-amber-600 bg-amber-50' },
];
const NOTE_LABELS = { ecriture: 'Écriture', orthographe: 'Orthographe', calcul: 'Calcul', methode: 'Méthode', crpe: 'Attendus CRPE' };

function estCorrection(text) {
  return /^\s*Sur le fond\s*:/im.test(text || '');
}

function parseCorrection(text) {
  const sections = [], pied = [];
  let courante = null;
  for (const brut of text.split('\n')) {
    const line = brut.trim().replace(/\*\*/g, '');
    if (!line || /^\[[A-Z0-9+>]\]/.test(line) || /^(ORTHO|SYNTAXE|IDEAL)\s*:/i.test(line)) continue;
    if (/^Note\s+[^:]+:\s*\d+\s*\/\s*10/i.test(line)) { courante = null; continue; }
    if (/^(Tentative\s+\d|Vous avez utilisé)/i.test(line)) { pied.push(line); courante = null; continue; }
    const m = line.match(/^([^:]{3,25}?)\s*:\s*(.*)$/);
    const def = m && CORR_SECTIONS.find(d => d.re.test(m[1].trim()));
    if (def) { courante = { ...def, texte: m[2] }; sections.push(courante); continue; }
    if (courante) courante.texte += (courante.texte ? ' ' : '') + line;
  }
  return { sections, pied, notes: extractNotesFromText(text) };
}

function couleurNote(n) {
  return n >= 7 ? { txt: 'text-emerald-700', bg: 'bg-emerald-50', bord: 'border-emerald-200', barre: 'bg-emerald-500' }
    : n >= 5 ? { txt: 'text-amber-700', bg: 'bg-amber-50', bord: 'border-amber-200', barre: 'bg-amber-500' }
    : { txt: 'text-rose-700', bg: 'bg-rose-50', bord: 'border-rose-200', barre: 'bg-rose-500' };
}

function FautesOrtho({ texte }) {
  if (/aucune/i.test(texte) && !texte.includes('→')) {
    return <p className="text-emerald-700 font-medium">Aucune faute 👍</p>;
  }
  const items = texte.split(/[,;|]\s*(?=[^,;|]*→)/).map(t => t.split('→').map(x => x.trim().replace(/^["«“]+|["»”]+$/g, '').trim()));
  if (!items.every(i => i.length === 2 && i[0])) return <p>{texte}</p>;
  return (
    <div className="flex flex-wrap gap-1.5">
      {items.map(([faux, juste], i) => (
        <span key={i} className="inline-flex items-center gap-1 text-xs bg-white border border-gray-200 rounded-md px-1.5 py-0.5">
          <span className="line-through text-rose-500">{faux}</span>
          <span className="text-gray-400">→</span>
          <span className="font-semibold text-emerald-700">{juste}</span>
        </span>
      ))}
    </div>
  );
}

function CorrectionCard({ text }) {
  const { sections, pied, notes } = parseCorrection(text);
  const sous = Object.keys(NOTE_LABELS).filter(k => notes[k] != null);
  const vals = sous.map(k => notes[k]);
  const globale = notes.globale ?? (vals.length ? Math.round(vals.reduce((a, b) => a + b, 0) / vals.length) : null);
  const c = globale != null ? couleurNote(globale) : null;
  return (
    <div className="text-sm leading-relaxed space-y-2.5">
      {globale != null && (
        <div className={`flex items-center gap-3 rounded-xl border px-3 py-2 ${c.bg} ${c.bord}`}>
          <div className={`text-2xl font-extrabold tabular-nums leading-none ${c.txt}`}>{globale}<span className="text-sm font-semibold opacity-60">/10</span></div>
          <div className="flex-1 min-w-0">
            <div className={`text-xs font-semibold ${c.txt}`}>{globale >= 7 ? 'Bonne réponse' : globale >= 5 ? 'Presque : quelques points à reprendre' : 'À retravailler'}</div>
            {sous.length > 0 && (
              <div className="flex flex-wrap gap-x-3 gap-y-0.5 mt-0.5 text-[11px] text-gray-500">
                {sous.map(k => <span key={k}>{NOTE_LABELS[k]} <b className="text-gray-700 tabular-nums">{notes[k]}</b></span>)}
              </div>
            )}
          </div>
        </div>
      )}
      {sections.map((s, i) => (
        <div key={i} className={`flex gap-2.5 ${s.cle === 'conseil' ? 'rounded-xl bg-amber-50/70 border border-amber-100 px-2.5 py-2' : ''}`}>
          <span className={`w-6 h-6 rounded-lg flex items-center justify-center flex-shrink-0 ${s.cls}`}><s.Icon className="w-3.5 h-3.5" /></span>
          <div className="flex-1 min-w-0">
            <div className="text-[11px] font-bold uppercase tracking-wide text-gray-400 leading-tight mb-0.5">{s.titre}</div>
            {s.cle === 'ortho' ? <FautesOrtho texte={s.texte} /> : <p className="text-gray-800">{s.texte}</p>}
          </div>
        </div>
      ))}
      {pied.length > 0 && <p className="text-[11px] text-gray-400 pt-0.5">{pied.join(' ')}</p>}
    </div>
  );
}

function MessageContent({ text }) {
  if (estCorrection(text)) return <CorrectionCard text={text} />;
  return (
    <div className="text-sm leading-relaxed">
      {text.split('\n')
        .filter(line => !/^\s*\*\*\[[A-Z+>]\]\*\*/.test(line))
        .filter(line => !/^ORTHO:/i.test(line.trim()))
        .filter(line => !/^SYNTAXE:/i.test(line.trim()))
        .filter(line => !/^IDEAL:/i.test(line.trim()))
        .map((line, i) => renderLine(line, i))}
    </div>
  );
}

// ---------------------------------------------------------------------------
// ChatBubble
// ---------------------------------------------------------------------------
function ChatBubble({ msg, isStreaming }) {
  const isUser = msg.role === 'user';
  return (
    <div className={`flex items-end gap-2 mb-3 animate-fade-in ${isUser ? 'flex-row-reverse' : ''}`}>
      {!isUser && (
        <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center flex-shrink-0">
          <GraduationCap className="w-4 h-4 text-indigo-600" />
        </div>
      )}
      <div
        className={`max-w-[82%] rounded-2xl text-sm leading-relaxed overflow-hidden ${
          isUser
            ? 'bg-indigo-600 text-white rounded-br-sm px-4 py-3'
            : `bg-white border border-gray-100 shadow-sm rounded-bl-sm ${isStreaming ? 'opacity-90' : ''}`
        }`}
      >
        {isUser ? (
          <p className="whitespace-pre-wrap">{msg.content}</p>
        ) : (
          <>
            <div className="px-4 py-3">
              <MessageContent text={msg.content} />
            </div>
            {msg.figureLoading && (
              <div className="flex items-center gap-2 text-gray-400 text-xs px-4 pb-3 border-t border-gray-100 pt-2">
                <Loader2 className="w-3.5 h-3.5 animate-spin flex-shrink-0" />
                Génération du visuel…
              </div>
            )}
            {msg.figure && (
              <div className="border-t border-gray-100 bg-gray-50 flex items-center justify-center p-3">
                {msg.figure.startsWith('<svg') ? (
                  <div style={{ lineHeight: 0 }} dangerouslySetInnerHTML={{ __html: msg.figure }} />
                ) : (
                  <img src={msg.figure} alt="Figure de l'exercice" style={{ maxWidth: '100%', display: 'block' }} />
                )}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Typing indicator
// ---------------------------------------------------------------------------
function TypingIndicator() {
  return (
    <div className="flex items-end gap-2 mb-3">
      <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center flex-shrink-0">
        <GraduationCap className="w-4 h-4 text-indigo-600" />
      </div>
      <div className="bg-white border border-gray-100 shadow-sm rounded-2xl rounded-bl-sm px-4 py-3">
        <div className="flex items-center gap-2">
          <div className="flex gap-1 items-center">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce"
                style={{ animationDelay: `${i * 0.15}s` }}
              />
            ))}
          </div>
          <span className="text-xs text-indigo-400 italic">En train d'écrire…</span>
        </div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Quick-reply buttons
// ---------------------------------------------------------------------------
const OPTION_LABELS = {
  S: 'Voir la synthèse du cours',
  P: 'Je maîtrise déjà',
  O: 'Question suivante',
  N: 'Réessayer',
  R: 'Voir la réponse idéale',
  M: 'Reconstituer la réponse',
  A: 'Conseil argumentation',
  C: 'Commencer les exercices',
  Q: 'Quitter',
  D: 'Définir les mots clés',
  '+': 'Continuer sur ce thème',
  '>': 'Thème suivant',
  '1': 'Version intermédiaire',
};

function QuickReplies({ options, onSelect, color = 'indigo' }) {
  if (!options.length) return null;
  const cls = color === 'emerald'
    ? 'bg-emerald-50 border-emerald-200 text-emerald-700 hover:bg-emerald-100 active:bg-emerald-200'
    : 'bg-indigo-50 border-indigo-200 text-indigo-700 hover:bg-indigo-100 active:bg-indigo-200';
  return (
    <div className="flex flex-wrap gap-2 px-4 pt-1 pb-3">
      {options.map((opt) => (
        <button
          key={opt}
          onClick={() => onSelect(`[${opt}]`)}
          className={`px-3 py-1.5 border rounded-full text-xs font-semibold transition-all ${cls}`}
        >
          {OPTION_LABELS[opt] ?? `[${opt}]`}
        </button>
      ))}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Error banner
// ---------------------------------------------------------------------------
function ErrorBanner({ message, onRetry }) {
  return (
    <div className="mx-4 my-2 flex items-center gap-3 bg-red-50 border border-red-200 rounded-xl px-4 py-3">
      <AlertCircle className="w-4 h-4 text-red-500 flex-shrink-0" />
      <p className="text-sm text-red-700 flex-1">{message}</p>
      {onRetry && (
        <button onClick={onRetry} className="text-xs text-red-600 underline">
          Réessayer
        </button>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// SyntheseModal — popup triggered by [S] button
// ---------------------------------------------------------------------------
function SyntheseModal({ content, loading, onClose }) {
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/40 backdrop-blur-sm p-4">
      <div className="w-full max-w-lg bg-white rounded-3xl shadow-2xl flex flex-col max-h-[80vh]">
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100 flex-shrink-0">
          <div className="flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-indigo-600" />
            <h3 className="font-bold text-gray-900 text-sm">Synthèse du cours</h3>
          </div>
          {!loading && (
            <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors">
              <X className="w-5 h-5" />
            </button>
          )}
        </div>
        <div className="flex-1 overflow-y-auto px-5 py-4">
          {loading && !content && <TypingIndicator />}
          {content && <MessageContent text={content} />}
          {loading && content && (
            <div className="flex gap-1 mt-2">
              {[0, 1, 2].map(i => (
                <div key={i} className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: `${i * 0.15}s` }} />
              ))}
            </div>
          )}
        </div>
        {!loading && (
          <div className="px-5 py-4 border-t border-gray-100 flex-shrink-0">
            <button
              onClick={onClose}
              className="w-full py-2.5 bg-indigo-600 text-white rounded-xl font-semibold hover:bg-indigo-700 active:bg-indigo-800 transition-all text-sm"
            >
              Fermer et revenir à l'exercice
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Mois d'essai (offre unique, déc. 2026) : accès complet pendant ESSAI_MOIS_JOURS jours à partir de date_debut_essai
// (posée à l'inscription pour les nouveaux comptes, au clic sur « Commencer mon mois d'essai » pour les anciens)
const ESSAI_MOIS_JOURS = 30;
const essaiMoisFin = (debut) => { const d = Date.parse(debut || ''); return Number.isFinite(d) ? d + ESSAI_MOIS_JOURS * 864e5 : null; };
const ESSAI_INVITATION_CLE = 'crpe_essai_invitation_vue';
const EssaiContext = createContext(null);
const essaiDateFin = (fin) => new Date(fin - 1).toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' });

async function fetchEssai() {
  try {
    const { data, error } = await sbClient.from('profils_utilisateurs').select('date_debut_essai').limit(1).maybeSingle();
    if (error) throw error;
    return { essai: data?.date_debut_essai || null };
  } catch {
    return undefined; // indisponible
  }
}
async function appelEssai(chemin) {
  const { data } = await sbClient.auth.getSession();
  const token = data.session?.access_token;
  if (!token) throw Object.assign(new Error('Connexion requise.'), { status: 401 });
  const res = await fetch(chemin, { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` }, body: '{}' });
  const json = await res.json().catch(() => ({}));
  if (!res.ok) throw Object.assign(new Error(json.error || 'Erreur'), { status: res.status });
  return json;
}

function EssaiFenetre({ resultat, onClose }) {
  const fin = resultat.fin ? Date.parse(resultat.fin) : null;
  const terminee = resultat.active === false;
  const titre = terminee ? 'Votre mois d’essai est terminé' : resultat.deja ? 'Votre mois d’essai est déjà activé' : 'Votre mois d’essai commence !';
  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4" role="dialog" aria-modal="true" onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="w-full max-w-sm bg-white rounded-3xl shadow-2xl px-6 py-7 text-center">
        <div className="text-4xl mb-2">🎁</div>
        <h2 className="text-lg font-bold text-gray-900 mb-2">{titre}</h2>
        <p className="text-sm text-gray-600 leading-relaxed">
          {terminee
            ? <>Il s’est terminé le {fin ? essaiDateFin(fin) : '–'}. Vous gardez vos {FREE_QUESTION_LIMIT} questions d'essai pour continuer.</>
            : <>Accès complet à PassCRPE, sans limite de questions, en français et en maths, jusqu'au <b>{fin ? essaiDateFin(fin) : '–'}</b> inclus. Suivez votre parcours : chaque jour, votre objectif vous attend.</>}
        </p>
        <button onClick={onClose} autoFocus className="mt-5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl px-6 py-3 text-sm font-extrabold">
          {terminee ? 'Continuer' : 'C’est parti →'}
        </button>
      </div>
    </div>
  );
}

// Invitation à commencer le mois d'essai (anciens comptes, à l'ouverture de l'app)
function EssaiInvitation({ onClose }) {
  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4" role="dialog" aria-modal="true" aria-labelledby="essai-titre" onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="w-full max-w-sm bg-white rounded-3xl shadow-2xl px-6 py-7 text-center">
        <div className="text-4xl mb-2">🎁</div>
        <h2 id="essai-titre" className="text-lg font-bold text-gray-900 mb-2">Votre mois d’essai vous attend</h2>
        <p className="text-sm text-gray-600 leading-relaxed">
          Accès complet à PassCRPE pendant {ESSAI_MOIS_JOURS} jours, sans limite de questions, en français et en maths. Il démarre au moment où vous cliquez.
        </p>
        <EssaiBouton className="mt-5 w-full rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-3 text-sm font-extrabold disabled:opacity-60" onActive={onClose} />
        <button onClick={onClose} className="mt-3 text-sm font-semibold text-gray-500 hover:text-gray-700">Plus tard</button>
      </div>
    </div>
  );
}

// Bouton « Commencer mon mois d'essai » (affiché seulement si le mois d'essai n'a pas commencé et que le compte n'a pas payé)
function EssaiBouton({ className = '', onActive }) {
  const o = useContext(EssaiContext);
  const [encours, setEncours] = useState(false);
  if (!o?.dispo) return null;
  return (
    <button
      disabled={encours}
      onClick={async () => { setEncours(true); const ok = await o.activer(); setEncours(false); if (ok) onActive?.(); }}
      className={className || 'w-full rounded-xl bg-amber-500 hover:bg-amber-600 text-white px-4 py-3 text-sm font-extrabold disabled:opacity-60'}
    >
      {encours ? 'Activation…' : '🎁 Commencer mon mois d’essai →'}
    </button>
  );
}

// ---------------------------------------------------------------------------
// PaywallModal — shown after FREE_QUESTION_LIMIT questions
// ---------------------------------------------------------------------------
const FREE_QUESTION_LIMIT = 10;
// Tentatives par question : on réécrit sa réponse jusqu'à MAX_TENTATIVES fois pour la parfaire et prendre l'habitude de bien rédiger
const MAX_TENTATIVES = 6;
function messageNouvelleTentative(n) {
  if (n >= MAX_TENTATIVES) return `**Dernière tentative (${n} sur ${MAX_TENTATIVES})** — Appuyez-vous sur toutes les corrections précédentes pour rédiger votre meilleure réponse.`;
  if (n === 2) return `**Tentative 2 sur ${MAX_TENTATIVES}** — Relisez la question et la correction, puis améliorez votre réponse. Vous avez **jusqu'à ${MAX_TENTATIVES} tentatives** pour la parfaire : c'est en réécrivant, correction après correction, qu'on prend l'habitude de bien rédiger, comme le jour du concours.`;
  return `**Tentative ${n} sur ${MAX_TENTATIVES}** — Encore un effort : appliquez les conseils de la dernière correction pour améliorer votre réponse.`;
}
const CONTACT_EMAIL       = 'mohamed.necib94310@gmail.com';
// ---------------------------------------------------------------------------
// Abonnements mensuels (PayPal Subscriptions) : PassCRPE 39 € / mois, PassCRPE + Quiz CRPE 49 € / mois, sans engagement.
// L'essai reste sans carte ; abonné pendant l'essai, le premier prélèvement tombe à sa fin. Serveur : /api/abonnement*.
// Le SDK PayPal des abonnements (vault + intent=subscription) est chargé à part, sous l'espace de noms paypalAbo :
// celui d'index.html (intent=capture) sert aux paiements uniques (packs de sujets).
// ---------------------------------------------------------------------------
const ABONNEMENT_AVANTAGES = {
  passcrpe: ['Exercices corrigés par l’IA, en continu, adaptés à votre niveau', 'Sujets blancs corrigés : 2 inclus, packs à ‑20 %', 'Synthèses de cours et suivi de vos progrès'],
  passcrpe_quiz: ['Tout PassCRPE', 'Le Quiz CRPE complet : toutes les disciplines, 3 niveaux', 'Révision de vos erreurs et test de positionnement'],
};
const dateLongue = d => new Date(d).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });
const prixFr = p => `${String(p).replace('.00', '').replace('.', ',')} €`;
// Acceptation des CGV et renonciation au droit de rétractation (contenu numérique, art. L221-28 13°) : obligatoire avant tout paiement
function CaseCgv({ coche, onChange, abonnement = false, debut = null }) {
  return (
    <label className="flex items-start gap-2.5 mt-3 cursor-pointer select-none">
      <input type="checkbox" checked={coche} onChange={e => onChange(e.target.checked)} className="mt-0.5 h-4 w-4 shrink-0 accent-indigo-600" />
      <span className="text-[12.5px] text-gray-600 leading-snug">
        J’accepte les <a href="/conditions-generales-de-vente" target="_blank" rel="noopener" className="text-indigo-600 underline">conditions générales de vente</a>.
        Je demande l’accès immédiat aux contenus{abonnement ? ' payés' : ''} et je reconnais perdre mon droit de rétractation dès cet accès.
        {abonnement && debut && <> Mon moyen de paiement est enregistré par PayPal dès maintenant, mais <b>rien n’est prélevé avant le {dateLongue(debut)}</b> : je peux annuler sans frais d’ici là depuis « Mon compte ».</>}
      </span>
    </label>
  );
}
let sdkAbonnement = null;
function chargerSdkAbonnement(clientId) {
  if (window.paypalAbo?.Buttons) return Promise.resolve(window.paypalAbo);
  if (sdkAbonnement) return sdkAbonnement;
  sdkAbonnement = new Promise((ok, ko) => {
    const s = document.createElement('script');
    s.src = `https://www.paypal.com/sdk/js?client-id=${encodeURIComponent(clientId)}&vault=true&intent=subscription&currency=EUR&components=buttons&disable-funding=venmo&locale=fr_FR`;
    s.setAttribute('data-namespace', 'paypalAbo');
    s.async = true;
    s.onload = () => (window.paypalAbo?.Buttons ? ok(window.paypalAbo) : ko(new Error('PayPal indisponible.')));
    s.onerror = () => { sdkAbonnement = null; ko(new Error("Le module de paiement PayPal n'a pas pu se charger. Rechargez la page.")); };
    document.head.appendChild(s);
  });
  return sdkAbonnement;
}

// Choix de la formule puis boutons PayPal / carte. info : réponse de /api/abonnement ; onAbonne : abonnement actif
function AbonnementOffres({ info, onAbonne, compact = false }) {
  const [choix, setChoix] = useState('passcrpe');
  const [cgv, setCgv] = useState(false);
  const [sdk, setSdk] = useState(null);
  const [erreur, setErreur] = useState(null);
  const [envoi, setEnvoi] = useState(false);
  const zone = useRef(null);
  useEffect(() => {
    if (!info?.disponible || !info.client_id) return;
    chargerSdkAbonnement(info.client_id).then(setSdk, e => setErreur(e.message));
  }, [info?.disponible, info?.client_id]);
  useEffect(() => {
    if (!zone.current) return;
    zone.current.innerHTML = '';
    if (!sdk || envoi || !cgv) return;
    const b = sdk.Buttons({
      style: { layout: 'vertical', shape: 'pill', color: 'blue', label: 'subscribe', height: 45 },
      createSubscription: async () => {
        setErreur(null);
        const x = await quizApi('/api/abonnement/creer', { method: 'POST', body: JSON.stringify({ formule: choix, cgv: true }) });
        return x.id;
      },
      onApprove: async (data) => {
        setEnvoi(true);
        try {
          const r = await quizApi('/api/abonnement/confirmer', { method: 'POST', body: JSON.stringify({ subscriptionID: data.subscriptionID }) });
          if (!r.actif) throw new Error("Votre abonnement est enregistré mais pas encore actif chez PayPal. Patientez une minute puis rechargez la page.");
          storage.set('crpe_paid', true);
          onAbonne?.();
        } catch (e) { setErreur(e.message); setEnvoi(false); }
      },
      onError: (e) => { console.error('[PayPal abonnement]', e); setErreur("Une erreur est survenue avec PayPal. Réessayez."); },
    });
    b.render(zone.current).catch(() => {});
    return () => { try { b.close(); } catch { /* déjà fermé */ } };
  }, [sdk, choix, envoi, cgv]); // eslint-disable-line react-hooks/exhaustive-deps
  if (!info) return <p className="text-sm text-gray-400">Chargement des formules…</p>;
  if (!info.disponible) return <p className="text-sm text-gray-600">Les abonnements ouvrent très bientôt. Une question ? <b>contact@passcrpe.fr</b></p>;
  const o = info.offres.find(x => x.formule === choix);
  const debut = info.premier_prelevement;
  return (
    <div>
      <div className={`grid gap-2.5 ${compact ? '' : 'sm:grid-cols-2'}`}>
        {info.offres.map(x => {
          const on = x.formule === choix;
          return (
            <button key={x.formule} type="button" onClick={() => setChoix(x.formule)} disabled={envoi}
              className={`relative text-left rounded-2xl border-2 px-4 py-3 transition-colors ${on ? 'border-indigo-500 bg-indigo-50' : 'border-gray-200 bg-white hover:border-indigo-300'}`}>
              {x.quiz && <span className="absolute -top-2.5 right-3 text-[10.5px] font-bold text-white bg-rose-500 rounded-full px-2 py-0.5">Le plus complet</span>}
              <span className="flex items-baseline justify-between gap-2">
                <span className="text-sm font-bold text-gray-900">{x.libelle}</span>
                <span><b className="text-xl font-black text-indigo-700">{prixFr(x.prix)}</b><span className="text-xs text-gray-500"> TTC / mois</span></span>
              </span>
              <ul className="mt-1.5 space-y-0.5">
                {(ABONNEMENT_AVANTAGES[x.formule] || []).map(t => <li key={t} className="text-xs text-gray-600 leading-snug">✓ {t}</li>)}
              </ul>
            </button>
          );
        })}
      </div>
      <p className="text-[13px] text-gray-700 mt-3 leading-relaxed">
        <b>{o?.libelle} · {o && prixFr(o.prix)} TTC par mois</b>, sans engagement.{' '}
        {debut ? <>Premier prélèvement le <b>{dateLongue(debut)}</b>{info.essai_fin && Math.abs(Date.parse(debut) - info.essai_fin) < 86400000 ? ', à la fin de votre mois d’essai' : ''} : rien n’est prélevé avant.</> : 'Premier prélèvement aujourd’hui, puis chaque mois.'}{' '}
        Résiliable à tout moment depuis « Mon compte ».
      </p>
      <CaseCgv coche={cgv} onChange={setCgv} abonnement debut={debut} />
      <div className="mt-3 max-w-sm">
        {envoi ? <p className="text-sm text-indigo-700">Activation de votre abonnement…</p> : <div ref={zone} />}
        {!cgv && !envoi && <p className="text-xs text-gray-400">Cochez la case ci-dessus pour afficher le paiement sécurisé PayPal.</p>}
        {cgv && !sdk && !erreur && <p className="text-xs text-gray-400">Chargement du paiement sécurisé PayPal…</p>}
      </div>
      {erreur && <p className="mt-2 text-sm text-red-600">{erreur}</p>}
    </div>
  );
}

// Compte : abonnement en cours (échéance, résiliation) ou choix d'une formule
function MonAbonnement() {
  const [info, setInfo] = useState(null);
  const [erreur, setErreur] = useState(null);
  const [confirmer, setConfirmer] = useState(false);
  const [envoi, setEnvoi] = useState(false);
  const charger = () => quizApi('/api/abonnement').then(setInfo, e => setErreur(e.message));
  useEffect(() => { charger(); }, []);
  const resilier = async () => {
    setEnvoi(true); setErreur(null);
    try { await quizApi('/api/abonnement/resilier', { method: 'POST' }); setConfirmer(false); await charger(); }
    catch (e) { setErreur(e.message); }
    finally { setEnvoi(false); }
  };
  const a = info?.abonnement;
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm px-4 py-4 mb-4">
      <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">Mon abonnement</p>
      {erreur && <p className="text-sm text-red-600 mb-2">{erreur}</p>}
      {!info && !erreur && <p className="text-sm text-gray-400">Chargement…</p>}
      {info && a?.statut === 'actif' && (
        <div>
          <p className="text-sm font-bold text-gray-900">{a.libelle} · {a.prix && prixFr(a.prix)} TTC / mois <span className="ml-1 text-[11px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-full px-2 py-0.5 align-middle">Actif</span></p>
          {a.prochaine_echeance && <p className="text-[13px] text-gray-600 mt-1">{a.debut_facturation && Date.parse(a.debut_facturation) > Date.now() ? 'Premier prélèvement' : 'Prochain prélèvement'} le {dateLongue(a.prochaine_echeance)}.</p>}
          {!confirmer ? (
            <button onClick={() => setConfirmer(true)} className="mt-3 text-xs font-semibold text-gray-500 hover:text-red-600 underline">Résilier mon abonnement</button>
          ) : (
            <div className="mt-3 rounded-xl border border-red-200 bg-red-50 px-3 py-3">
              <p className="text-[13px] text-red-800">Plus aucun prélèvement ne sera fait. Vous gardez l’accès jusqu’au {a.prochaine_echeance ? dateLongue(a.prochaine_echeance) : 'terme de la période en cours'}.</p>
              <div className="flex gap-2 mt-2.5">
                <button onClick={resilier} disabled={envoi} className="text-xs font-bold text-white bg-red-600 hover:bg-red-700 disabled:opacity-60 rounded-lg px-3 py-1.5">{envoi ? 'Résiliation…' : 'Confirmer la résiliation'}</button>
                <button onClick={() => setConfirmer(false)} disabled={envoi} className="text-xs font-semibold text-gray-600 px-3 py-1.5 rounded-lg hover:bg-white">Garder mon abonnement</button>
              </div>
            </div>
          )}
        </div>
      )}
      {info && a?.statut === 'resilie' && (
        <div className="mb-3">
          <p className="text-sm font-bold text-gray-900">{a.libelle} · résilié</p>
          <p className="text-[13px] text-gray-600 mt-1">Vous gardez l’accès jusqu’au {dateLongue(a.acces_jusqu_au)}. Vous pouvez reprendre un abonnement : il ne sera prélevé qu’à partir de cette date.</p>
        </div>
      )}
      {info && !a && info.acces_unique && <p className="text-sm text-gray-700">✓ Accès complet PassCRPE (paiement unique) : aucun abonnement n’est nécessaire.</p>}
      {info && a?.statut !== 'actif' && !info.acces_unique && <AbonnementOffres info={info} onAbonne={charger} />}
    </div>
  );
}


function PaywallModal({ questionsUsed, onUnlock, onClose }) {
  const essaiCtx = useContext(EssaiContext);
  const [info, setInfo] = useState(null);
  const [erreur, setErreur] = useState(null);
  useEffect(() => { quizApi('/api/abonnement').then(setInfo, e => setErreur(e.message)); }, []);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 overflow-y-auto" onClick={onClose ? (e => { if (e.target === e.currentTarget) onClose(); }) : undefined}>
      <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl mb-2 mt-4 overflow-hidden">

        {/* Header */}
        <div className="bg-gradient-to-br from-indigo-600 to-indigo-500 px-5 pt-6 pb-5 text-white text-center relative">
          {onClose && (
            <button
              onClick={onClose}
              className="absolute top-3 right-3 w-7 h-7 flex items-center justify-center rounded-full bg-white/20 text-white hover:bg-white/30 transition-all text-sm font-bold"
              aria-label="Fermer"
            >
              ✕
            </button>
          )}
          <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-3">
            <GraduationCap className="w-7 h-7 text-white" />
          </div>
          <h2 className="text-lg font-bold leading-tight">Débloquez l'accès complet</h2>
          <p className="text-indigo-200 text-xs mt-1.5 leading-snug">
            {questionsUsed > 0 ? `Vous avez utilisé vos ${FREE_QUESTION_LIMIT} questions d'essai gratuites.` : 'Choisissez votre formule : sans engagement, résiliable à tout moment.'}
          </p>
        </div>

        <div className="px-5 py-5 space-y-4">

          {/* Mois d'essai, s'il n'a pas encore été utilisé */}
          {essaiCtx?.dispo && (
            <div className="rounded-2xl border-2 border-amber-300 bg-amber-50 px-4 py-3.5">
              <p className="text-sm font-bold text-amber-800">🎁 Un mois d’essai vous est offert</p>
              <p className="text-xs text-amber-900/80 mt-1 mb-3 leading-relaxed">{`Accès complet, sans limite de questions, en français et en maths, pendant ${ESSAI_MOIS_JOURS} jours. Il démarre au moment où vous cliquez.`}</p>
              <EssaiBouton onActive={() => (onUnlock ? onUnlock() : onClose?.())} />
            </div>
          )}

          {/* Formules mensuelles (abonnement PayPal) */}
          {info?.abonnement?.statut === 'actif' || info?.acces_unique
            ? <p className="text-sm text-emerald-700 font-semibold">✓ Vous avez déjà l’accès complet. Fermez cette fenêtre et rechargez la page si besoin.</p>
            : <AbonnementOffres info={info} compact onAbonne={() => onUnlock?.()} />}
          {erreur && <p className="text-xs text-red-500 text-center">{erreur}</p>}

          {/* Zone rassurante */}
          <div className="border border-gray-200 rounded-2xl px-4 py-4">
            <p className="text-sm font-bold text-gray-800 leading-snug">
              Pas encore prêt ?
            </p>
            <p className="text-xs text-gray-500 mt-1.5 leading-relaxed">
              Pas de pression. Si vous avez des doutes ou des questions, contactez-nous : nous répondons personnellement pour vous aider à faire le bon choix pour votre préparation.
            </p>
            <p className="mt-2.5 text-xs font-semibold text-gray-700">
              ✉️ contact@passcrpe.fr
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// ChatView
// ---------------------------------------------------------------------------
function ChatView({ matiere, profile, sessionKey, onNewSession, onBack, topic, niveau, mode }) {
  const [displayMessages, setDisplayMessages] = useState([]);
  const [apiMessages, setApiMessages] = useState([]);
  const [streamingText, setStreamingText] = useState('');
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [options, setOptions] = useState([]);
  const [awaitingStart, setAwaitingStart] = useState(false);
  const [questionsRepondues, setQuestionsRepondues] = useState(null);
  useEffect(() => {
    if (awaitingStart) fetchQuestionsRepondues().then(setQuestionsRepondues);
  }, [awaitingStart]);
  const [synthese, setSynthese]       = useState({ open: false, content: '', loading: false, minimized: false });
  const [definitions, setDefinitions] = useState({ open: false, content: '', loading: false, minimized: false });
  const [puzzleData, setPuzzleData] = useState(null);
  const [aideData, setAideData] = useState(null);
  const [hoveredAideKw, setHoveredAideKw] = useState(null);
  const bottomRef = useRef(null);
  const inputRef = useRef(null);
  const prePuzzleOptionsRef  = useRef([]);
  const syntheseShownRef    = useRef(new Set());
  const definitionsShownRef = useRef(new Set());

  const [objectives, setObjectives] = useState([]);
  const [objectivesReady, setObjectivesReady] = useState(
    matiere !== 'francais' || mode === 'revision' || !topic || !niveau
  );

  const currentExerciseRef = useRef({ sous_categorie: null, objectif: null, question: null, ideal: null, texte: null });
  const tentativeRef       = useRef(1);
  const lastExerciceNumRef = useRef(0);
  const pendingResponseRef = useRef('');
  const lastOptionRef      = useRef(null);
  const sessionUuidRef     = useRef(null);
  const userId = useRef(storage.get('crpe_user_id') ?? `user_${uid()}`);

  const saveQuestion = (text) => {
    if (matiere !== 'francais' || mode === 'revision') return;
    const numMatch = text.match(/^Exercice\s+(\d+)/m);
    if (!numMatch) return;
    const exerciceNum = parseInt(numMatch[1]);
    const ex = extractExerciseData(text);
    currentExerciseRef.current = ex;
    if (exerciceNum > lastExerciceNumRef.current) {
      lastExerciceNumRef.current = exerciceNum;
      tentativeRef.current = 1;
      pendingResponseRef.current = '';
      supabaseInsert('questions_generees', {
        session_id:     sessionUuidRef.current || storeKey,
        niveau:         niveau || null,
        thematique:     topic || null,
        sous_categorie: ex.sous_categorie,
        objectif:       ex.objectif,
        question:       ex.question,
        texte_support:  ex.texte,
        reponse_ideale: null,
      });
    }
  };

  const saveFautesEtErreurs = (text, reponseId) => {
    if (matiere !== 'francais' || mode === 'revision') return;
    const ex = currentExerciseRef.current;
    const base = {
      user_id:                userId.current,
      session_id:             sessionUuidRef.current || storeKey,
      classe:                 niveau ? NIVEAU_TO_CLASSE[niveau] : null,
      thematique:             topic || null,
      sous_categorie:         ex.sous_categorie,
      objectif:               ex.objectif,
      id_reponse_utilisateur: reponseId,
      ma_reponse:             pendingResponseRef.current,
      question:               ex.question,
    };
    extractOrthoFautes(text).forEach(({ faute, correction }) => {
      supabaseInsert('fautes_orthographe', { ...base, faute, correction });
    });
    extractSyntaxeErreurs(text).forEach(({ erreur, correction }) => {
      supabaseInsert('erreurs_syntaxe', { ...base, erreur, correction });
    });
  };

  const saveResponseAfterCorrection = (correctionText) => {
    if (!pendingResponseRef.current) return;
    if (matiere !== 'francais' || mode === 'revision') return;

    const isEcriture = mode === 'ecriture';

    if (isEcriture) {
      // Mode écriture : note au format "Note : X/10" (pas de "Note globale")
      if (!/^Note\s*:\s*\d+\s*\/\s*10/m.test(correctionText)) return;

      // La réponse idéale en mode écriture passe uniquement par [R] (capturée dans onDone via lastOptionRef)
      tentativeRef.current += 1;
      pendingResponseRef.current = '';
      return;
    }

    // Mode francais standard
    if (!/^Note\s+globale\s*:/m.test(correctionText)) return;
    const notes = extractNotesFromText(correctionText);
    const ex = currentExerciseRef.current;
    const idealResponse = extractReponseTypeCRPE(correctionText) || null;
    const conseils = extractConseils(correctionText);
    const sessionId = sessionUuidRef.current || storeKey;
    const _ne = notes.ecriture ?? null, _no = notes.orthographe ?? null, _nc = notes.crpe ?? null;
    const _ngVals = [_ne, _no, _nc].filter(v => v != null);
    const noteFields = {
      note_ecriture:    _ne,
      note_orthographe: _no,
      note_crpe:        _nc,
      note_globale:     _ngVals.length ? Math.round((_ngVals.reduce((a, b) => a + b, 0) / _ngVals.length) * 10) / 10 : null,
    };

    const reponseRecord = {
      user_id:        userId.current,
      session_id:     sessionId,
      classe:         niveau ? NIVEAU_TO_CLASSE[niveau] : null,
      thematique:     topic || null,
      sous_categorie: ex.sous_categorie,
      objectif:       ex.objectif,
      question:       ex.question,
      texte_support:  ex.texte,
      reponse:        pendingResponseRef.current,
      reponse_ideale: idealResponse,
      conseils,
      ...noteFields,
      ...(tentativeRef.current > 1 ? { tentative: tentativeRef.current } : {}),
    };
    supabaseInsertReturningId('reponses_utilisateurs_francais', reponseRecord)
      .then(reponseId => saveFautesEtErreurs(correctionText, reponseId));

    if (idealResponse && ex.question) {
      supabasePatch('questions_generees', {
        session_id: sessionId,
        question:   ex.question,
      }, { reponse_ideale: idealResponse });
    }
    tentativeRef.current += 1;
    pendingResponseRef.current = '';
  };

  useEffect(() => {
    if (matiere !== 'francais' || mode === 'revision' || !topic || !niveau) {
      setObjectivesReady(true);
      return;
    }
    setObjectivesReady(false);
    fetchObjectives(topic, niveau).then(data => {
      setObjectives(data);
      setObjectivesReady(true);
    });
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const revisionData = mode === 'revision' ? (storage.get('crpe_keywords') || []) : null;
  const systemPrompt = matiere === 'maths'
    ? getMathsPrompt(profile, niveau)
    : mode === 'revision'
      ? getFrancaisRevisionPrompt(profile, revisionData)
      : getFrancaisPrompt(profile, topic, niveau, mode, objectives);
  const storeKey = mode === 'revision' ? `crpe_session_${matiere}_revision` : `crpe_session_${matiere}`;

  // Scroll to bottom whenever messages or streaming text changes
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [displayMessages, streamingText, loading]);

  // Initialize: load saved session or show welcome screen for new sessions
  useEffect(() => {
    const saved = storage.get(storeKey);
    if (saved?.displayMessages?.length) {
      setAwaitingStart(false);
      setDisplayMessages(saved.displayMessages);
      setApiMessages(saved.apiMessages);
      setOptions(extractOptions(saved.displayMessages.at(-1)?.content ?? ''));
    } else {
      setAwaitingStart(true);
    }
  }, [sessionKey]); // eslint-disable-line react-hooks/exhaustive-deps

  const saveSession = (disp, api) => {
    storage.set(storeKey, { displayMessages: disp, apiMessages: api, savedAt: new Date().toISOString(), topic, niveau, mode });
  };

  const chatMeta = (typeEvenement) => ({
    user_id: userId.current,
    session_id: sessionUuidRef.current || storeKey,
    type_evenement: typeEvenement,
    matiere,
    thematique: topic || null,
  });

  const saveKeywords = (text) => {
    if (mode !== 'ecriture') return;
    const words = extractKeywords(text).map(k => k.word);
    const tournures = extractTournures(text).map(t => t.text);
    if (!words.length && !tournures.length) return;
    const existing = storage.get('crpe_keywords') || [];
    storage.set('crpe_keywords', [{ id: uid(), date: new Date().toISOString(), topic, niveau, words, tournures }, ...existing].slice(0, 200));
  };

  const initSession = async () => {
    sessionUuidRef.current = `sess_${uid()}`;
    lastExerciceNumRef.current = 0;
    syntheseShownRef.current    = new Set();
    definitionsShownRef.current = new Set();
    setDisplayMessages([]);
    setApiMessages([]);
    setOptions([]);
    setError(null);
    setLoading(true);
    setPuzzleData(null);
    setAideData(null);

    const trigger = mode === 'revision'
      ? { role: 'user', content: "Commence directement par l'exercice 1. Choisis un type parmi A, B, C ou D. Format : \"Exercice 1 — Type [lettre]\" sur une ligne, puis l'énoncé, puis **[S]** **[P]** seuls sur la dernière ligne. Aucun astérisque, aucun tiret en début de ligne, aucune ligne de séparation, pas de message d'accueil." }
      : mode === 'ecriture'
        ? { role: 'user', content: "Commence directement par l'exercice 1. Respecte exactement le format défini dans tes instructions : Exercice N - Sous-thème, Question, Consigne, Réponse incorrecte, puis **[A]** **[M]** **[S]** seuls sur la dernière ligne. Aucun astérisque dans le texte, aucun tiret en début de ligne, aucune ligne de séparation, pas de message d'accueil." }
        : { role: 'user', content: "Commence directement par l'exercice 1, au niveau de difficulté Très facile (début de progression). Format strict : ligne 1 \"Exercice N - Sous-thème\", ligne 2 \"Niveau de difficulté : Très facile\", ligne 3 \"Sous-catégorie : [nom exact]\", ligne 4 \"Objectif : [libellé exact]\", ligne 5 \"IDEAL: [réponse type CRPE en 3-5 phrases]\", puis ligne vide, puis instruction courte si nécessaire, texte support entre guillemets français si nécessaire, \"Question :\" suivi de la question, puis **[S]** **[P]** **[D]** seuls sur la dernière ligne. Aucun caractère —, aucun astérisque dans le texte, aucun tiret en début de ligne, aucune ligne de séparation, pas d'annonce de thème, pas de message d'accueil. Choisis l'objectif de façon aléatoire." };
    try {
      let text = '';
      await streamClaude(
        [trigger],
        systemPrompt,
        (chunk) => { setStreamingText(chunk); text = chunk; },
        (final) => {
          const assistantMsg = { role: 'assistant', content: final };
          const newApi = [trigger, assistantMsg];
          setApiMessages(newApi);
          setDisplayMessages([assistantMsg]);
          setStreamingText('');
          setOptions(extractOptions(final));
          saveSession([assistantMsg], newApi);
          saveKeywords(final);
          saveQuestion(final);
          text = final;
        },
        chatMeta('chat_exercice')
      );
    } catch (e) {
      setError(e.message);
    }
    setLoading(false);
    setTimeout(() => inputRef.current?.focus(), 100);
  };

  const saveSynthese = (text) => {
    if (matiere !== 'francais' || mode === 'revision' || !text?.trim()) return;
    const ex = currentExerciseRef.current;
    supabaseInsert('syntheses_cours', {
      user_id:        userId.current,
      session_id:     sessionUuidRef.current || storeKey,
      sous_categorie: ex.sous_categorie,
      objectif:       ex.objectif,
      synthese:       text.trim(),
    });
  };

  const openDefinitions = async () => {
    if (synthese.open) setSynthese(s => ({ ...s, minimized: true }));
    setDefinitions({ open: true, content: '', loading: true, minimized: false });
    const userMsg = { role: 'user', content: '[D]' };
    const newApi = [...apiMessages, userMsg];
    setApiMessages(newApi);
    try {
      await streamClaude(
        newApi,
        systemPrompt,
        (chunk) => setDefinitions(s => ({ ...s, content: chunk })),
        (final) => {
          const assistantMsg = { role: 'assistant', content: final };
          setApiMessages([...newApi, assistantMsg]);
          setDefinitions(s => ({ ...s, loading: false }));
        },
        chatMeta('chat_definitions')
      );
    } catch (e) {
      setDefinitions(s => ({ ...s, loading: false, content: `Erreur : ${e.message}` }));
    }
  };

  const openSynthese = async () => {
    setSynthese({ open: true, content: '', loading: true, minimized: false });
    const userMsg = { role: 'user', content: '[S]' };
    const newApi = [...apiMessages, userMsg];
    setApiMessages(newApi);
    try {
      await streamClaude(
        newApi,
        systemPrompt,
        (chunk) => setSynthese(s => ({ ...s, content: chunk })),
        (final) => {
          const assistantMsg = { role: 'assistant', content: final };
          setApiMessages([...newApi, assistantMsg]);
          setSynthese(s => ({ ...s, loading: false }));
          saveSynthese(final);
        },
        chatMeta('chat_synthese')
      );
    } catch (e) {
      setSynthese(s => ({ ...s, loading: false, content: `Erreur : ${e.message}` }));
    }
  };

  const send = async (text) => {
    if (!text.trim() || loading) return;
    const content = text.trim();

    if (content === '[S]') { syntheseShownRef.current.add(lastExerciceNumRef.current); openSynthese(); return; }
    if (content === '[D]') { definitionsShownRef.current.add(`${lastExerciceNumRef.current}_${tentativeRef.current}`); openDefinitions(); return; }

    const currentOptions = options;
    setInput('');
    setOptions([]);
    setError(null);
    setPuzzleData(null);
    setAideData(null);

    const userMsg = { role: 'user', content };
    const newDisplay = [...displayMessages, userMsg];
    const newApi = [...apiMessages, userMsg];
    setDisplayMessages(newDisplay);
    setApiMessages(newApi);
    if (!/^\[[A-Z+>]\]$/.test(content.trim())) {
      pendingResponseRef.current = content.trim();
      lastOptionRef.current = null;
    } else {
      lastOptionRef.current = content.trim()[1]; // e.g. 'R', 'O', 'N'…
    }
    setLoading(true);

    try {
      let response = '';
      await streamClaude(
        newApi,
        systemPrompt,
        (chunk) => { setStreamingText(chunk); response = chunk; },
        (final) => {
          const assistantMsg = { role: 'assistant', content: final };
          const finalDisplay = [...newDisplay, assistantMsg];
          const finalApi = [...newApi, assistantMsg];
          setDisplayMessages(finalDisplay);
          setApiMessages(finalApi);
          setStreamingText('');
          setOptions(extractOptions(final));
          saveSession(finalDisplay, finalApi);
          saveKeywords(final);
          saveQuestion(final);
          saveResponseAfterCorrection(final);

          // Si l'utilisateur vient de cliquer [R], capturer la réponse idéale
          if (lastOptionRef.current === 'R') {
            const ex = currentExerciseRef.current;
            const sessionId = sessionUuidRef.current || storeKey;
            // Tenter d'extraire après "Réponse type CRPE :", sinon prendre tout sauf les boutons et les lignes d'intro
            const idealFromR =
              extractReponseTypeCRPE(final) ||
              final
                .split('\n')
                .filter(l => !/^\s*\*\*\[[A-Z+>]\]\*\*/.test(l))
                .filter(l => !/^voici\s+(un|une|la|le)\s+/i.test(l.trim()))
                .join('\n')
                .trim();
            if (idealFromR && ex.question) {
              supabasePatch('questions_generees', {
                session_id: sessionId,
                question:   ex.question,
              }, { reponse_ideale: idealFromR });
            }
            lastOptionRef.current = null;
          }

          if (mode === 'ecriture') {
            const puzzleMatch = final.match(/^PUZZLE_GAME:\s*(.+)$/m);
            if (puzzleMatch) {
              const segs = puzzleMatch[1].split('|').map(s => s.trim()).filter(Boolean);
              prePuzzleOptionsRef.current = currentOptions;
              setPuzzleData({ remaining: segs });
            } else {
              setPuzzleData(null);
            }
            const pisteMatch = final.match(/^AIDE_PISTE:\s*(.+)$/m);
            if (pisteMatch) {
              const kws = extractKeywords(final);
              const tours = extractTournures(final);
              setAideData({ keywords: kws, tournures: tours, piste: pisteMatch[1].trim() });
            } else {
              setAideData(null);
            }
          }
          response = final;
        },
        chatMeta('chat_reponse')
      );
    } catch (e) {
      setError(e.message);
    }
    setLoading(false);
    setTimeout(() => inputRef.current?.focus(), 100);
  };

  // Entrée va à la ligne ; Ctrl/Cmd + Entrée envoie (sur mobile : bouton d'envoi)
  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
      e.preventDefault();
      send(input);
    }
  };

  const matiereLabel = matiere === 'maths' ? 'Mathématiques' : 'Français';
  const badgeClass = matiere === 'maths'
    ? 'bg-emerald-100 text-emerald-700'
    : 'bg-indigo-100 text-indigo-700';

  const welcomeTopicLabel = matiere === 'maths'
    ? 'Mathématiques'
    : (FRANCAIS_TOPICS.find(t => t.id === topic)?.label || 'Français');

  return (
    <div className="flex flex-col flex-1 min-h-0">

      {/* Panneau synthèse — fixed à droite, hors du flux du chat */}
      {(synthese.open || definitions.open) && (
        <div className="fixed top-0 right-0 bottom-0 w-96 z-50 flex flex-col shadow-2xl">

          {/* Panneau — Synthèse du cours */}
          {synthese.open && (
            <div className={`flex flex-col bg-white border-l border-gray-200 transition-all ${synthese.minimized ? 'flex-shrink-0' : 'flex-1 min-h-0'}`}>
              <div className="flex items-center justify-between px-4 py-3 bg-indigo-600 flex-shrink-0">
                <div className="flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-white" />
                  <span className="text-sm font-semibold text-white">Synthèse du cours</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => setSynthese(s => ({ ...s, minimized: !s.minimized }))}
                    className="text-white/70 hover:text-white transition-colors"
                    title={synthese.minimized ? 'Agrandir' : 'Réduire'}
                  >
                    {synthese.minimized ? <ChevronDown className="w-4 h-4" /> : <ChevronUp className="w-4 h-4" />}
                  </button>
                  <button
                    onClick={() => setSynthese({ open: false, content: '', loading: false, minimized: false })}
                    className="text-white/70 hover:text-white transition-colors"
                    title="Fermer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>
              {!synthese.minimized && (
                <div className="flex-1 overflow-y-auto px-5 py-4 text-sm">
                  {synthese.loading && <TypingIndicator />}
                  {!synthese.loading && synthese.content && <MessageContent text={synthese.content} />}
                </div>
              )}
            </div>
          )}

          {/* Panneau — Définitions des mots clés */}
          {definitions.open && (
            <div className={`flex flex-col bg-white border-l border-gray-200 transition-all ${definitions.minimized ? 'flex-shrink-0' : 'flex-1 min-h-0'} ${synthese.open ? 'border-t-2 border-t-violet-200' : ''}`}>
              <div className="flex items-center justify-between px-4 py-3 bg-violet-600 flex-shrink-0">
                <div className="flex items-center gap-2">
                  <ListChecks className="w-4 h-4 text-white" />
                  <span className="text-sm font-semibold text-white">Définitions des mots clés</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => setDefinitions(d => ({ ...d, minimized: !d.minimized }))}
                    className="text-white/70 hover:text-white transition-colors"
                    title={definitions.minimized ? 'Agrandir' : 'Réduire'}
                  >
                    {definitions.minimized ? <ChevronDown className="w-4 h-4" /> : <ChevronUp className="w-4 h-4" />}
                  </button>
                  <button
                    onClick={() => setDefinitions({ open: false, content: '', loading: false, minimized: false })}
                    className="text-white/70 hover:text-white transition-colors"
                    title="Fermer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>
              {!definitions.minimized && (
                <div className="flex-1 overflow-y-auto px-5 py-4 text-sm">
                  {definitions.loading && <TypingIndicator />}
                  {!definitions.loading && definitions.content && <MessageContent text={definitions.content} />}
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100 bg-white flex-shrink-0">
        <div className="flex items-center gap-3 min-w-0">
          <button
            onClick={onBack}
            className="text-gray-400 hover:text-gray-600 transition-colors flex-shrink-0"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <div className="flex flex-col min-w-0">
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className={`text-xs font-semibold px-2 py-0.5 rounded-full self-start ${badgeClass}`}>
                {matiereLabel}
              </span>
              {mode === 'ecriture' && (
                <span className="text-xs font-semibold px-2 py-0.5 rounded-full self-start bg-rose-100 text-rose-600">
                  Apprendre à rédiger
                </span>
              )}
              {mode === 'revision' && (
                <span className="text-xs font-semibold px-2 py-0.5 rounded-full self-start bg-amber-100 text-amber-700">
                  Révision
                </span>
              )}
            </div>
            {(welcomeTopicLabel !== matiereLabel || niveau) && (
              <p className="text-xs text-gray-400 mt-1 truncate">
                {welcomeTopicLabel !== matiereLabel ? welcomeTopicLabel : matiereLabel}
                {niveau && <span className="ml-1 text-gray-300">·</span>}
                {niveau && <span className="ml-1">{getNiveauLabel(niveau)}</span>}
                <span className="ml-1 text-gray-300">·</span>
                <span className="ml-1 font-medium text-gray-500">Cycle 4</span>
              </p>
            )}
          </div>
        </div>
        <button
          onClick={onNewSession}
          className="flex items-center gap-1 text-xs text-gray-400 hover:text-gray-600 transition-colors flex-shrink-0 ml-3"
        >
          <RotateCcw className="w-3 h-3" /> Nouvelle session
        </button>
      </div>

      {/* Content area: chat + aide panel */}
      <div className="flex flex-row flex-1 min-h-0">

        {/* Chat column */}
        <div className="flex flex-col flex-1 min-h-0">
          <div className="flex-1 overflow-y-auto px-4 pt-4 pb-2">
            {awaitingStart ? (
              <>
                <ChatBubble msg={{
                  role: 'assistant',
                  content: mode === 'ecriture'
                    ? `Bienvenue dans **Apprendre à rédiger** — ${welcomeTopicLabel}${niveau ? ` · ${getNiveauLabel(niveau)}` : ''}.\n\nPour chaque exercice, une réponse correcte sur le fond mais **mal formulée** vous est présentée. Votre objectif : la reformuler en 3 à 5 phrases conformes aux attentes du CRPE.\n\nVous avez **3 options** :\n- Rédiger directement dans le champ ci-dessous\n- Demander une **aide** (mots clés et tournures)\n- Reconstituer la réponse en **mode puzzle guidé**\n\nUne note sur 10 vous est donnée après chaque rédaction. Vous avez **2 tentatives** par exercice.`
                      : mode === 'revision'
                        ? `Bienvenue dans **Révision mots clés & tournures**.\n\nJe vais vous proposer des exercices variés pour mémoriser et réutiliser les mots clés et tournures de phrases travaillés dans vos sessions précédentes.\n\nChaque exercice propose un type différent : compléter une phrase, reformuler avec une tournure, employer un mot clé en contexte…`
                        : `Vous travaillez sur **${welcomeTopicLabel}**${niveau ? ` — **${getNiveauLabel(niveau)}**` : ''} — **Cycle 4**.\n\nLes sous-catégories et les objectifs de chaque question correspondent aux **programmes officiels du cycle 4 de l'Éducation nationale**.\n\nVoici comment fonctionne la session :\n\n1. Une question est posée, avec un extrait d'un texte officiel si nécessaire.\n2. Vous rédigez votre réponse dans le champ ci-dessous.\n3. L'outil note votre production et vous donne des pistes pour l'améliorer.\n4. Vous pouvez proposer une deuxième réponse améliorée.\n5. À l'issue de votre second essai, une réponse type CRPE vous est proposée.\n\n${matiere !== 'maths' && questionsRepondues && niveau ? `${questionsReponduesPhrase(questionsRepondues, 'francais', [topic, welcomeTopicLabel], NIVEAU_TO_CLASSE[niveau], getNiveauLabel(niveau))}\n\n` : ''}Prêt·e à commencer ?`,
                }} />
                <div className="pl-11 mt-1 mb-2 flex flex-col gap-2">
                  {!objectivesReady && (
                    <p className="text-xs text-indigo-400 flex items-center gap-1.5">
                      <Loader2 className="w-3 h-3 animate-spin" />
                      Chargement du programme officiel…
                    </p>
                  )}
                  {objectivesReady && objectives.length > 0 && (
                    <p className="text-xs text-emerald-600 font-medium">
                      ✓ {objectives.length} objectif{objectives.length > 1 ? 's' : ''} officiel{objectives.length > 1 ? 's' : ''} chargé{objectives.length > 1 ? 's' : ''}
                    </p>
                  )}
                  <button
                    onClick={() => { setAwaitingStart(false); initSession(); }}
                    disabled={!objectivesReady}
                    className="bg-indigo-600 text-white rounded-xl px-5 py-2.5 text-sm font-semibold hover:bg-indigo-700 active:bg-indigo-800 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Je suis prêt
                  </button>
                </div>
              </>
            ) : (
              <>
                {displayMessages.map((msg, i) => {
                  if (msg.role === 'user' && /^\[[A-Z+>]\]$/.test(msg.content.trim())) return null;
                  if (mode === 'ecriture' && msg.role === 'assistant') {
                    if (msg.content.includes('AIDE_PISTE:')) return null;
                    const stripped = stripEcritureLines(msg.content).trim();
                    if (!stripped) return null;
                    return <ChatBubble key={i} msg={{ ...msg, content: stripped }} />;
                  }
                  return <ChatBubble key={i} msg={msg} />;
                })}
                {loading && <TypingIndicator />}
                {error && (
                  <ErrorBanner
                    message={`Erreur : ${error}`}
                    onRetry={() => { setError(null); initSession(); }}
                  />
                )}
              </>
            )}
            <div ref={bottomRef} />
          </div>

          {/* Aide à la rédaction — bulle de chat assistant avec chips violet */}
          {aideData && (
            <div className="flex items-end gap-2 mb-3 px-4">
              <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center flex-shrink-0">
                <GraduationCap className="w-4 h-4 text-indigo-600" />
              </div>
              <div className="max-w-[82%] bg-white border border-gray-100 shadow-sm rounded-2xl rounded-bl-sm px-4 py-3 space-y-3">

                {/* Consigne */}
                <p className="text-xs text-gray-400 italic leading-snug">
                  Cliquez sur un élément pour l'insérer dans votre réponse, puis complétez votre rédaction.
                </p>

                {/* Mots clés */}
                {aideData.keywords.length > 0 && (
                  <div className="space-y-1.5">
                    <p className="text-[9px] font-bold text-violet-500 uppercase tracking-widest">Mots clés à utiliser</p>
                    <div className="flex flex-wrap gap-1.5">
                      {aideData.keywords.map((kw, i) => (
                        <div key={i}>
                          <button
                            onMouseEnter={() => setHoveredAideKw(kw.def || null)}
                            onMouseLeave={() => setHoveredAideKw(null)}
                            onClick={() => send(kw.word)}
                            className="px-3 py-1.5 bg-violet-50 border border-violet-200 text-violet-700 rounded-full text-xs font-semibold hover:bg-violet-100 active:bg-violet-200 transition-all"
                          >
                            {kw.word}
                          </button>
                        </div>
                      ))}
                    </div>
                    <div className={`overflow-hidden transition-all duration-150 ${hoveredAideKw ? 'max-h-7' : 'max-h-0'}`}>
                      <p className="text-[10px] text-violet-500 italic">{hoveredAideKw || ''}</p>
                    </div>
                  </div>
                )}

                {/* Tournures */}
                {aideData.tournures.length > 0 && (
                  <div className="space-y-1.5">
                    <p className="text-[9px] font-bold text-teal-600 uppercase tracking-widest">Tournures de phrases</p>
                    <div className="flex flex-wrap gap-1.5">
                      {aideData.tournures.map((t, i) => (
                        <button
                          key={i}
                          onClick={() => send(t.text)}
                          className="px-3 py-1.5 bg-teal-50 border border-teal-200 text-teal-700 rounded-full text-xs font-semibold italic hover:bg-teal-100 active:bg-teal-200 transition-all"
                        >
                          {t.text}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Piste de structuration */}
                {aideData.piste && (
                  <div className="bg-violet-50 border border-violet-100 rounded-xl px-3 py-2.5">
                    <p className="text-[9px] font-bold text-violet-500 uppercase tracking-widest mb-1">Piste de structuration</p>
                    <p className="text-xs text-violet-900 leading-relaxed">{aideData.piste}</p>
                  </div>
                )}

              </div>
            </div>
          )}

          {/* Puzzle — segments à choisir dans l'ordre, clic pré-remplit l'input */}
          {puzzleData && puzzleData.remaining.length > 0 && (
            <div className="mx-4 mb-3 bg-indigo-50 border border-indigo-200 rounded-2xl overflow-hidden">
              <div className="bg-gradient-to-r from-indigo-500 to-violet-500 px-4 py-2.5 flex items-center justify-between">
                <div>
                  <p className="text-[10px] font-bold text-white uppercase tracking-widest">Mode puzzle</p>
                  <p className="text-[9px] text-white/60 mt-0.5">Choisissez un segment et expliquez votre choix</p>
                </div>
                <button
                  onClick={() => {
                    setInput('');
                    setPuzzleData(null);
                    if (prePuzzleOptionsRef.current.length) {
                      setOptions(prePuzzleOptionsRef.current);
                      prePuzzleOptionsRef.current = [];
                    }
                  }}
                  className="text-[10px] text-white/70 hover:text-white transition-colors flex-shrink-0 ml-3"
                >
                  ← Retour aux options
                </button>
              </div>
              <div className="p-3 space-y-1.5">
                {puzzleData.remaining.map((seg, i) => (
                  <button
                    key={i}
                    onClick={() => {
                      setInput(`Je choisis « ${seg} » — Raison : `);
                      inputRef.current?.focus();
                    }}
                    className="w-full text-left bg-white border border-gray-200 hover:border-indigo-400 hover:bg-indigo-50 text-gray-700 text-xs px-3 py-2.5 rounded-lg transition-all leading-relaxed font-medium"
                  >
                    {seg}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Quick replies */}
          {!awaitingStart && !loading && (
            <QuickReplies
              options={(aideData ? options.filter(o => o !== 'A') : options)
                .filter(o => o !== 'S' || !syntheseShownRef.current.has(lastExerciceNumRef.current))
                .filter(o => o !== 'D' || !definitionsShownRef.current.has(`${lastExerciceNumRef.current}_${tentativeRef.current}`))}
              onSelect={send}
            />
          )}

          {/* Input */}
          <div className="px-3 pt-2 border-t border-gray-100 bg-white flex-shrink-0" style={{ paddingBottom: 'calc(env(safe-area-inset-bottom, 0px) + 96px)' }}>
            <div className="flex gap-2 items-end">
              <textarea
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Votre réponse…"
                disabled={loading || awaitingStart}
                rows={4}
                className="flex-1 resize-none bg-white border border-gray-200 rounded-xl px-3 py-2.5 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent disabled:opacity-50 transition-all"
              />
              <button
                onClick={() => send(input)}
                disabled={!input.trim() || loading || awaitingStart}
                className="w-10 h-10 bg-indigo-600 text-white rounded-xl flex items-center justify-center hover:bg-indigo-700 active:bg-indigo-800 disabled:opacity-40 disabled:cursor-not-allowed transition-all flex-shrink-0"
              >
                {loading
                  ? <Loader2 className="w-4 h-4 animate-spin" />
                  : <Send className="w-4 h-4" />
                }
              </button>
            </div>
          </div>
        </div>


      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// ProgressRow — single criterion bar for the progression panel
// ---------------------------------------------------------------------------
function ProgressRow({ label, current, target, met, formatVal }) {
  const pct = Math.min(current / target, 1);
  return (
    <div>
      <div className="flex justify-between items-center mb-0.5">
        <span className="text-[10px] text-gray-500">{label}</span>
        <span className={`text-[10px] font-semibold ${met ? 'text-emerald-600' : 'text-gray-500'}`}>
          {formatVal(current)}{met ? ' ✓' : ` → obj. ${formatVal(target)}`}
        </span>
      </div>
      <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-500 ${met ? 'bg-emerald-400' : 'bg-indigo-400'}`}
          style={{ width: `${pct * 100}%` }}
        />
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// HomeView
// ---------------------------------------------------------------------------
function HomeView({ profile, onStart, banqueSession, onResumeBanque, isLocked, isLockedFrancais, isLockedMaths, freeQsFrancais, freeQsMaths, isPaid, onPaymentConfirmed }) {
  const mathsSession   = storage.get('crpe_session_maths');
  const francaisSession = storage.get('crpe_session_francais');
  const mathsSaved    = !!mathsSession?.displayMessages?.length;
  const francaisSaved = !!francaisSession?.displayMessages?.length;

  const mathsScores    = extractScores(mathsSession?.displayMessages);
  const francaisScores = extractScores(francaisSession?.displayMessages);

  const [francaisAvgs, setFrancaisAvgs] = useState(null);
  const [mathsAvgs, setMathsAvgs]     = useState(null);
  const [progression, setProgression]     = useState({ completedFacile: 0, avgGlobal: null, avgCrpe: null, unlocked: false });
  const [mathProgression, setMathProgression] = useState({ byThematique: {}, total: 0, avgGlobal: null, avgCrpe: null, unlocked: false });
  const [showPaywall, setShowPaywall]     = useState(false);

  useEffect(() => {
    const userId = storage.get('crpe_user_id');
    if (!userId) return;
    fetchProgressionStats(userId).then(stats => {
      setProgression(stats);
      if (stats.avgGlobal !== null || stats.avgEcriture !== null || stats.avgCrpe !== null) {
        setFrancaisAvgs({
          ecriture:    stats.avgEcriture,
          orthographe: stats.avgOrthographe,
          crpe:        stats.avgCrpe,
          globale:     stats.avgGlobal,
        });
      }
    });
    fetchMathProgressionStats(userId).then(stats => {
      setMathProgression(stats);
      if (stats.avgGlobal !== null || stats.avgCrpe !== null || stats.avgCalcul !== null || stats.avgMethode !== null) {
        setMathsAvgs({
          calcul:  stats.avgCalcul,
          methode: stats.avgMethode,
          crpe:    stats.avgCrpe,
          globale: stats.avgGlobal,
        });
      }
    });
  }, []);

  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Bonjour' : hour < 18 ? 'Bon après-midi' : 'Bonsoir';

  function SubjectCard({ matiere, label, icon: Icon, accentClass, saved, scores, avgs, banqueSession: bSession, onResumeBanque: onResume, cardLocked, freeQs }) {
    const avg = avgScore(scores);

    const noteItems = [
      { label: 'Écriture',    val: avgs?.ecriture,    bg: 'bg-blue-50',    text: 'text-blue-700'              },
      { label: 'Orthographe', val: avgs?.orthographe, bg: 'bg-rose-50',    text: 'text-rose-700'              },
      { label: 'Calcul',      val: avgs?.calcul,      bg: 'bg-sky-50',     text: 'text-sky-700'               },
      { label: 'Méthode',     val: avgs?.methode,     bg: 'bg-violet-50',  text: 'text-violet-700'            },
      { label: 'Niveau CRPE', val: avgs?.crpe,        bg: 'bg-amber-50',   text: 'text-amber-700'             },
      { label: 'Globale',     val: avgs?.globale,     bg: 'bg-emerald-50', text: 'text-emerald-700 font-bold' },
    ];
    const hasDetailedScores = avgs && noteItems.some(n => n.val != null);
    const trialPct = Math.min((freeQs / FREE_QUESTION_LIMIT) * 100, 100);

    return (
      <div className={`bg-white rounded-2xl border shadow-sm px-4 py-3.5 ${cardLocked ? 'border-gray-200 opacity-75' : 'border-gray-100'}`}>
        <div className="flex items-center gap-4">
          {/* Icône */}
          <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${cardLocked ? 'bg-gray-100' : accentClass.bg}`}>
            {cardLocked
              ? <span className="text-lg">🔒</span>
              : <Icon className={`w-5 h-5 ${accentClass.icon}`} />
            }
          </div>

          {/* Titre + description */}
          <div className="flex-1 min-w-0">
            <h3 className="font-bold text-gray-900 text-sm leading-tight">{label}</h3>
            <p className="text-[11px] text-gray-400 leading-snug">
              {matiere === 'maths' ? 'Nombres, géométrie, fonctions…' : 'Grammaire, orthographe, texte…'}
            </p>
            {!cardLocked && hasDetailedScores && (
              <div className="flex gap-1.5 mt-1.5 flex-wrap">
                {noteItems.filter(n => n.val != null).map(({ label: lbl, val, bg, text }) => (
                  <span key={lbl} className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${bg} ${text}`}>
                    {lbl} {val}/10
                  </span>
                ))}
              </div>
            )}
            {!cardLocked && !hasDetailedScores && avg !== null && (
              <span className={`inline-block mt-1 text-[11px] font-semibold px-2 py-0.5 rounded-full ${accentClass.bg} ${accentClass.icon}`}>
                Moy. {avg}/10
              </span>
            )}
            {cardLocked && (
              <span className="inline-block mt-1 text-[10px] font-medium text-red-400">
                Essai terminé — {FREE_QUESTION_LIMIT}/{FREE_QUESTION_LIMIT} questions
              </span>
            )}
          </div>

          {/* Boutons */}
          {!cardLocked && (
            <div className="flex flex-col gap-1.5 flex-shrink-0">
              {(saved || bSession) && (
                <button
                  onClick={() => bSession && onResume ? onResume() : onStart(matiere, false)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold border-2 ${accentClass.border} ${accentClass.text} hover:opacity-80 transition-all whitespace-nowrap`}
                >
                  Reprendre
                </button>
              )}
              <button
                onClick={() => onStart(matiere, true)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold text-white transition-all ${accentClass.btn} whitespace-nowrap`}
              >
                {saved || bSession ? 'Nouvelle session' : 'Commencer →'}
              </button>
            </div>
          )}
        </div>

        {/* Barre de progression essai — masquée si payé */}
        {!isPaid && (
          <div className="mt-2.5 pt-2.5 border-t border-gray-50">
            <div className="flex items-center justify-between mb-1">
              <span className="text-[10px] text-gray-400">Questions d'essai</span>
              <span className={`text-[10px] font-semibold ${cardLocked ? 'text-red-500' : 'text-gray-500'}`}>
                {Math.min(freeQs, FREE_QUESTION_LIMIT)}/{FREE_QUESTION_LIMIT}
              </span>
            </div>
            <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full transition-all ${cardLocked ? 'bg-red-400' : trialPct >= 70 ? 'bg-amber-400' : accentClass.btn.split(' ')[0]}`}
                style={{ width: `${trialPct}%` }}
              />
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col overflow-y-auto px-4 pt-4 pb-20 gap-3">

      {/* Paywall popup */}
      {showPaywall && (
        <PaywallModal
          questionsUsed={freeQsFrancais + freeQsMaths}
          onUnlock={() => { setShowPaywall(false); if (onPaymentConfirmed) onPaymentConfirmed(); }}
          onClose={() => setShowPaywall(false)}
        />
      )}

      {/* Header */}
      <div className="flex items-center justify-between flex-shrink-0">
        <div>
          <p className="text-gray-400 text-xs">{greeting},</p>
          <h1 className="text-xl font-bold text-gray-900 leading-tight">{profile.prenom} 👋</h1>
        </div>
        <span className="text-[10px] text-gray-400 bg-gray-100 rounded-full px-2.5 py-1 font-medium">
          {profile.concours}{profile.academie ? ` · ${profile.academie}` : ''}
        </span>
      </div>

      {/* Bannière */}
      <div className="bg-gradient-to-r from-indigo-600 to-indigo-500 rounded-2xl px-4 py-3 text-white flex-shrink-0">
        <h2 className="font-bold text-sm mb-0.5">Tuteur CRPE IA</h2>
        <p className="text-indigo-200 text-xs leading-snug">
          Programme cycle 4 complet, thème par thème, avec exercices progressifs.
        </p>
      </div>

      {/* CTA débloquer — visible uniquement quand essai terminé */}
      {isLocked && (
        <div className="flex-shrink-0">
          <button
            onClick={() => setShowPaywall(true)}
            className="w-full py-4 bg-indigo-600 text-white rounded-2xl font-bold text-sm hover:bg-indigo-700 active:bg-indigo-800 transition-all flex items-center justify-center gap-2 shadow-lg shadow-indigo-200"
          >
            <span className="text-base">🔓</span>
            Débloquer mon accès complet
          </button>
          <p className="text-[10px] text-gray-400 text-center mt-1.5">
            Vos {FREE_QUESTION_LIMIT} questions gratuites sont utilisées · Accès illimité pour continuer
          </p>
        </div>
      )}

      {/* Section matières */}
      <div className="flex-shrink-0">
        <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-wide mb-2">
          {isLocked ? 'Accès limité' : 'Choisir une matière'}
        </p>
        <div className="flex flex-col gap-2.5">
          <SubjectCard
            matiere="francais"
            label="Français"
            icon={BookMarked}
            saved={francaisSaved}
            scores={francaisScores}
            avgs={francaisAvgs}
            banqueSession={banqueSession}
            onResumeBanque={onResumeBanque}
            cardLocked={isLockedFrancais}
            freeQs={freeQsFrancais}
            accentClass={{
              bg: 'bg-indigo-100',
              icon: 'text-indigo-600',
              border: 'border-indigo-400',
              text: 'text-indigo-600',
              btn: 'bg-indigo-600 hover:bg-indigo-700',
            }}
          />
          <SubjectCard
            matiere="maths"
            label="Mathématiques"
            icon={Calculator}
            saved={mathsSaved}
            scores={mathsScores}
            avgs={mathsAvgs}
            cardLocked={isLockedMaths}
            freeQs={freeQsMaths}
            accentClass={{
              bg: 'bg-emerald-100',
              icon: 'text-emerald-600',
              border: 'border-emerald-400',
              text: 'text-emerald-600',
              btn: 'bg-emerald-600 hover:bg-emerald-700',
            }}
          />
        </div>
      </div>

      {/* Progression Français + Mathématiques — côte à côte */}
      {(!isLockedFrancais || !isLockedMaths) && (
      <div className="flex-shrink-0">
        <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-wide mb-2">Progression</p>
        <div className="flex gap-2">

          {/* ── Français ── */}
          {!isLockedFrancais && (
          <div className="flex-1 min-w-0">
            <p className="text-[9px] font-semibold text-indigo-400 uppercase tracking-wide mb-1.5 text-center">Français</p>
            {progression.unlocked ? (
              <div className="bg-emerald-50 rounded-2xl border border-emerald-200 px-3 py-3 flex flex-col items-center gap-1.5 text-center h-full justify-center">
                <GraduationCap className="w-5 h-5 text-emerald-600" />
                <p className="text-[11px] font-bold text-emerald-800 leading-tight">Intermédiaire débloqué !</p>
              </div>
            ) : (
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm px-3 py-2.5 space-y-2">
                <div className="flex items-center gap-1.5 pb-1.5 border-b border-gray-50">
                  <span className="text-[10px]">🔒</span>
                  <p className="text-[10px] font-bold text-gray-700 leading-tight">Débloquer l'intermédiaire</p>
                </div>
                <ProgressRow
                  label="Questions faciles"
                  current={progression.completedFacile}
                  target={100}
                  met={progression.completedFacile > 100}
                  formatVal={v => `${v}/100`}
                />
                <ProgressRow
                  label="Moy. globale"
                  current={progression.avgGlobal ?? 0}
                  target={7}
                  met={(progression.avgGlobal ?? 0) >= 7}
                  formatVal={v => v > 0 ? `${v}/10` : '—/10'}
                />
                <ProgressRow
                  label="Moy. CRPE"
                  current={progression.avgCrpe ?? 0}
                  target={8}
                  met={(progression.avgCrpe ?? 0) >= 8}
                  formatVal={v => v > 0 ? `${v}/10` : '—/10'}
                />
              </div>
            )}
          </div>
          )}

          {/* ── Mathématiques ── */}
          {!isLockedMaths && (
          <div className="flex-1 min-w-0">
            <p className="text-[9px] font-semibold text-emerald-500 uppercase tracking-wide mb-1.5 text-center">Maths</p>
            {mathProgression.unlocked ? (
              <div className="bg-emerald-50 rounded-2xl border border-emerald-200 px-3 py-3 flex flex-col items-center gap-1.5 text-center h-full justify-center">
                <GraduationCap className="w-5 h-5 text-emerald-600" />
                <p className="text-[11px] font-bold text-emerald-800 leading-tight">Intermédiaire débloqué !</p>
              </div>
            ) : (
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm px-3 py-2.5 space-y-2">
                <div className="flex items-center gap-1.5 pb-1.5 border-b border-gray-50">
                  <span className="text-[10px]">🔒</span>
                  <p className="text-[10px] font-bold text-gray-700 leading-tight">Débloquer l'intermédiaire</p>
                </div>
                <ProgressRow
                  label="Exercices faciles"
                  current={mathProgression.total}
                  target={100}
                  met={mathProgression.total >= 100}
                  formatVal={v => `${v}/100`}
                />
                <ProgressRow
                  label="Moy. globale"
                  current={mathProgression.avgGlobal ?? 0}
                  target={7}
                  met={(mathProgression.avgGlobal ?? 0) >= 7}
                  formatVal={v => v > 0 ? `${v}/10` : '—/10'}
                />
                <ProgressRow
                  label="Moy. CRPE"
                  current={mathProgression.avgCrpe ?? 0}
                  target={8}
                  met={(mathProgression.avgCrpe ?? 0) >= 8}
                  formatVal={v => v > 0 ? `${v}/10` : '—/10'}
                />
              </div>
            )}
          </div>
          )}

        </div>
      </div>
      )}

      {/* Examens blancs — à venir */}
      <div className="flex-shrink-0">
        <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-wide mb-2">Bientôt disponible</p>
        <div className="space-y-2">
          <div className="bg-white rounded-2xl border border-dashed border-gray-200 px-4 py-3 flex items-center gap-3 opacity-60">
            <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 bg-violet-100">
              <ClipboardList className="w-4.5 h-4.5 text-violet-500" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-0.5">
                <h3 className="text-sm font-bold text-gray-900">Examens blancs</h3>
                <span className="text-[9px] font-semibold px-1.5 py-0.5 rounded-full bg-violet-100 text-violet-600 uppercase tracking-wide">À venir</span>
              </div>
              <p className="text-[11px] text-gray-400 leading-snug">Simulations complètes des épreuves CRPE en conditions réelles.</p>
            </div>
          </div>
          <div className="bg-white rounded-2xl border border-dashed border-gray-200 px-4 py-3 flex items-center gap-3 opacity-60">
            <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 bg-amber-100">
              <PenLine className="w-4.5 h-4.5 text-amber-500" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-0.5">
                <h3 className="text-sm font-bold text-gray-900">Écrire comme le CRPE</h3>
                <span className="text-[9px] font-semibold px-1.5 py-0.5 rounded-full bg-amber-100 text-amber-600 uppercase tracking-wide">À venir</span>
              </div>
              <p className="text-[11px] text-gray-400 leading-snug">Apprendre à rédiger une réponse dans le format et le style attendus par le jury du CRPE.</p>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}

// ---------------------------------------------------------------------------
// HistoryView
// ---------------------------------------------------------------------------

function EmptyState({ icon: Icon, title, subtitle }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mb-3">
        <Icon className="w-8 h-8 text-gray-300" />
      </div>
      <p className="text-gray-600 font-semibold">{title}</p>
      <p className="text-gray-400 text-sm mt-1">{subtitle}</p>
    </div>
  );
}

const HISTORY_FILTERS = [
  { id: 'all',      label: 'Tout' },
  { id: 'francais', label: 'Français' },
  { id: 'maths',    label: 'Maths' },
];

function HistoryView() {
  const [rows, setRows]         = useState([]);
  const [loading, setLoading]   = useState(true);
  const [expandedId, setExpandedId] = useState(null);
  const [matiereFilter, setMatiereFilter] = useState('all');

  useEffect(() => {
    const userId = storage.get('crpe_user_id');
    if (!userId || !SUPABASE_URL || !SUPABASE_KEY) { setLoading(false); return; }
    const params = new URLSearchParams({
      user_id: `eq.${userId}`,
      select: '*',
      order: 'created_at.desc',
    });
    const headers = { apikey: SUPABASE_KEY, Authorization: `Bearer ${SUPABASE_KEY}` };
    Promise.all([
      fetch(`${SUPABASE_URL}/rest/v1/reponses_utilisateurs_francais?${params}`, { headers }).then(r => r.json()),
      fetch(`${SUPABASE_URL}/rest/v1/reponses_utilisateurs_math?${params}`, { headers }).then(r => r.json()),
    ])
      .then(([francaisRows, mathRows]) => {
        const tagged = [
          ...(Array.isArray(francaisRows) ? francaisRows.map(r => ({ ...r, _matiere: 'francais' })) : []),
          ...(Array.isArray(mathRows)     ? mathRows.map(r => ({ ...r, _matiere: 'maths' }))       : []),
        ].sort((a, b) => b.created_at.localeCompare(a.created_at));
        setRows(tagged);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  // Group by calendar day
  const byDay = [];
  // Regrouper les tentatives d'une même question dans un seul groupe
  const groupMap = new Map(); // key → { all: [tentatives triées], latestDate }
  rows.forEach(row => {
    const gKey = row.id_question_completee
      ? `q_${row.id_question_completee}_${row.session_id}`
      : `r_${row.session_id}_${row.question}`;
    if (!groupMap.has(gKey)) groupMap.set(gKey, { all: [], latestDate: row.created_at });
    const g = groupMap.get(gKey);
    g.all.push(row);
    if (row.created_at > g.latestDate) g.latestDate = row.created_at;
  });
  groupMap.forEach(g => g.all.sort((a, b) => (a.tentative ?? 1) - (b.tentative ?? 1) || String(a.created_at).localeCompare(String(b.created_at))));
  const groups = [...groupMap.values()].sort((a, b) => b.latestDate.localeCompare(a.latestDate));

  const matiereOf = (g) => g.all[0]?._matiere ?? getMatiereFromThematique(g.all[0]?.thematique);
  const counts = {
    all:      groups.length,
    francais: groups.filter(g => matiereOf(g) === 'francais').length,
    maths:    groups.filter(g => matiereOf(g) === 'maths').length,
  };
  const filteredGroups = matiereFilter === 'all' ? groups : groups.filter(g => matiereOf(g) === matiereFilter);

  const dayMap = new Map();
  filteredGroups.forEach(g => {
    const d = new Date(g.latestDate);
    const key = d.toLocaleDateString('fr-FR', { weekday: 'long', day: '2-digit', month: 'long', year: 'numeric' });
    if (!dayMap.has(key)) { dayMap.set(key, []); byDay.push(key); }
    dayMap.get(key).push(g);
  });

  if (loading) return (
    <div className="flex-1 flex items-center justify-center">
      <Loader2 className="w-6 h-6 text-indigo-400 animate-spin" />
    </div>
  );

  if (!rows.length) return (
    <div className="flex-1 overflow-y-auto px-4 pt-6 pb-24">
      <h2 className="text-xl font-bold text-gray-900 mb-4">Historique</h2>
      <EmptyState icon={BookOpen} title="Aucune réponse enregistrée" subtitle="Complétez des exercices pour voir votre historique ici." />
    </div>
  );

  return (
    <div className="flex-1 overflow-y-auto px-4 pt-6 pb-24">
      <h2 className="text-xl font-bold text-gray-900 mb-4">Historique</h2>

      {/* Filtre Tout / Français / Maths */}
      <div className="flex gap-1 bg-gray-100 rounded-xl p-1 mb-5">
        {HISTORY_FILTERS.map(f => (
          <button
            key={f.id}
            onClick={() => setMatiereFilter(f.id)}
            className={`flex-1 py-1.5 rounded-lg text-sm font-semibold transition-all ${matiereFilter === f.id ? 'bg-white text-indigo-700 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
          >
            {f.label} <span className="text-xs font-normal text-gray-400">({counts[f.id]})</span>
          </button>
        ))}
      </div>

      {!filteredGroups.length && (
        <EmptyState
          icon={BookOpen}
          title="Aucune réponse enregistrée"
          subtitle={matiereFilter === 'maths' ? "Complétez des exercices de maths pour voir votre historique ici." : "Complétez des exercices de français pour voir votre historique ici."}
        />
      )}

      {byDay.map(day => (
        <div key={day} className="mb-5">
          <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider mb-2 capitalize">{day}</p>

          {dayMap.get(day).map(g => {
            const ref  = g.all[0];
            const gMatiere = matiereOf(g);
            const topicLabel = FRANCAIS_TOPICS.find(t => t.id === ref.thematique)?.label
              || MATH_THEMATIQUES.find(t => t.id === ref.thematique || t.label === ref.thematique)?.label
              || ref.thematique || (gMatiere === 'maths' ? 'Maths' : 'Français');
            const gId  = ref.id;
            const isOpen = expandedId === gId;
            const time = new Date(g.latestDate).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
            // Note affichée dans le header = dernière tentative (ou la seule disponible)
            const bestRow = g.all[g.all.length - 1];
            const bVals = [bestRow.note_ecriture, bestRow.note_orthographe, bestRow.note_crpe].filter(v => v != null);
            const bestG = bVals.length ? Math.round(bVals.reduce((a, b) => a + b, 0) / bVals.length * 10) / 10 : null;

            const TentativeBlock = ({ row, label, color }) => {
              const vals = [row.note_ecriture, row.note_orthographe, row.note_calcul, row.note_methode, row.note_crpe].filter(v => v != null);
              return (
                <div className={`rounded-xl border px-3 py-3 space-y-3 ${color}`}>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">{label}</p>
                  {row.reponse && (
                    <div>
                      <p className="text-[10px] font-semibold text-gray-400 mb-1">Ma réponse</p>
                      <p className="text-xs text-gray-600 leading-relaxed">{row.reponse}</p>
                    </div>
                  )}
                  {row.conseils && (
                    <div>
                      <p className="text-[10px] font-semibold text-indigo-600 mb-1">Conseils de l'IA</p>
                      <p className="text-xs text-indigo-900 leading-relaxed whitespace-pre-line">{row.conseils}</p>
                    </div>
                  )}
                  {row.reponse_ideale && (
                    <div>
                      <p className="text-[10px] font-semibold text-emerald-600 mb-1">Réponse type CRPE</p>
                      <p className="text-xs text-emerald-900 leading-relaxed">{row.reponse_ideale}</p>
                    </div>
                  )}
                  <div className="flex gap-1.5 flex-wrap pt-1 border-t border-gray-100">
                    {row.note_ecriture    != null && <span className="text-[10px] px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 font-semibold">Écriture {row.note_ecriture}/10</span>}
                    {row.note_orthographe != null && <span className="text-[10px] px-2 py-0.5 rounded-full bg-rose-50 text-rose-700 font-semibold">Ortho. {row.note_orthographe}/10</span>}
                    {row.note_calcul      != null && <span className="text-[10px] px-2 py-0.5 rounded-full bg-sky-50 text-sky-700 font-semibold">Calcul {row.note_calcul}/10</span>}
                    {row.note_methode     != null && <span className="text-[10px] px-2 py-0.5 rounded-full bg-violet-50 text-violet-700 font-semibold">Méthode {row.note_methode}/10</span>}
                    {row.note_crpe        != null && <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-50 text-amber-700 font-semibold">CRPE {row.note_crpe}/10</span>}
                    {vals.length > 0 && <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 font-bold ml-auto">Moy. {Math.round(vals.reduce((a,b)=>a+b,0)/vals.length*10)/10}/10</span>}
                  </div>
                </div>
              );
            };

            return (
              <div key={gId} className="bg-white rounded-2xl border border-gray-100 shadow-sm mb-2 overflow-hidden">
                <button
                  onClick={() => setExpandedId(isOpen ? null : gId)}
                  className="w-full px-4 py-3 flex items-center gap-3 text-left hover:bg-gray-50 transition-colors"
                >
                  <div className={`w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 ${gMatiere === 'maths' ? 'bg-emerald-100' : 'bg-indigo-100'}`}>
                    {gMatiere === 'maths'
                      ? <Calculator className="w-3.5 h-3.5 text-emerald-600" />
                      : <BookMarked className="w-3.5 h-3.5 text-indigo-600" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className="text-xs font-semibold text-gray-700">{topicLabel}</span>
                      {ref.classe && <><span className="text-gray-200">·</span><span className="text-xs text-gray-400">{ref.classe}</span></>}
                      <span className="text-gray-200">·</span><span className="text-xs text-gray-400">{time}</span>
                      {g.all.length > 1 && <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-indigo-50 text-indigo-500 font-medium">{g.all.length} tentatives</span>}
                    </div>
                    {ref.sous_categorie && <p className="text-[10px] text-indigo-500 font-medium mt-0.5 truncate">{ref.sous_categorie}</p>}
                    {ref.question && <p className="text-[10px] text-gray-400 mt-0.5 truncate">{ref.question}</p>}
                  </div>
                  <div className="flex flex-col items-end gap-1 flex-shrink-0 ml-2">
                    {bestG !== null && <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 font-bold whitespace-nowrap">{bestG}/10</span>}
                    {isOpen ? <ChevronUp className="w-4 h-4 text-gray-300" /> : <ChevronDown className="w-4 h-4 text-gray-300" />}
                  </div>
                </button>

                {isOpen && (
                  <div className="border-t border-gray-50 px-4 py-4 space-y-4">
                    {ref.texte_support && (
                      <div>
                        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1.5">Texte support</p>
                        <div className="border-l-4 border-indigo-200 pl-3 text-xs text-gray-600 italic leading-relaxed">« {ref.texte_support} »</div>
                      </div>
                    )}
                    {ref.question && (
                      <div>
                        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1.5">Question</p>
                        <p className="text-xs text-gray-800 font-medium leading-snug">{ref.question}</p>
                      </div>
                    )}
                    <div className="space-y-3">
                      {g.all.map((row, i) => (
                        <TentativeBlock
                          key={row.id ?? i}
                          row={row}
                          label={g.all.length === 1 ? 'Ma réponse' : `${i + 1}${i === 0 ? 'ʳᵉ' : 'ᵉ'} tentative`}
                          color={i === 0 ? 'bg-gray-50 border-gray-100' : 'bg-indigo-50/40 border-indigo-100'}
                        />
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
}

// ---------------------------------------------------------------------------
// NumberLineAnswer — interactive number line to build an inequality's
// solution set (point + open/closed bracket + direction) and insert its
// French mathematical notation into the answer field.
// ---------------------------------------------------------------------------
function NumberLineAnswer({ onInsert, min = -2, max = 8 }) {
  const [point, setPoint]         = useState(null);
  const [closed, setClosed]       = useState(true);
  const [direction, setDirection] = useState('right');

  const ticks = [];
  for (let v = min; v <= max; v++) ticks.push(v);
  const width = 320, height = 90, padding = 20;
  const xFor = (v) => padding + ((v - min) / (max - min)) * (width - padding * 2);

  const notation = point === null ? null : (
    direction === 'right'
      ? `${closed ? '[' : ']'}${point} ; +∞[`
      : `]−∞ ; ${point}${closed ? ']' : '['}`
  );

  return (
    <div className="border border-gray-200 rounded-xl p-3 mb-2 bg-gray-50">
      <p className="text-[11px] font-semibold text-gray-500 mb-2">Représenter la solution sur une droite numérique</p>
      <svg viewBox={`0 0 ${width} ${height}`} className="w-full" style={{ maxHeight: 90 }}>
        <line x1={padding} y1={50} x2={width - padding} y2={50} stroke="#9ca3af" strokeWidth="1.5" />
        {ticks.map(v => (
          <g key={v}>
            <line x1={xFor(v)} y1={45} x2={xFor(v)} y2={55} stroke="#9ca3af" strokeWidth="1.5" />
            <text x={xFor(v)} y={70} fontSize="11" textAnchor="middle" fill="#6b7280">{v}</text>
            <circle
              cx={xFor(v)} cy={50} r={9}
              fill="transparent"
              onClick={() => setPoint(v)}
              style={{ cursor: 'pointer' }}
            />
          </g>
        ))}
        {point !== null && direction === 'right' && (
          <line x1={xFor(point)} y1={50} x2={width - padding} y2={50} stroke="#4f46e5" strokeWidth="3" markerEnd="url(#nla-arrow)" />
        )}
        {point !== null && direction === 'left' && (
          <line x1={xFor(point)} y1={50} x2={padding} y2={50} stroke="#4f46e5" strokeWidth="3" markerEnd="url(#nla-arrow)" />
        )}
        {point !== null && (
          <circle
            cx={xFor(point)} cy={50} r={6}
            fill={closed ? '#4f46e5' : 'white'}
            stroke="#4f46e5" strokeWidth="2.5"
          />
        )}
        <defs>
          <marker id="nla-arrow" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" fill="#4f46e5" />
          </marker>
        </defs>
      </svg>

      <div className="flex flex-wrap gap-2 mt-2">
        <div className="flex gap-1 bg-gray-100 rounded-lg p-1">
          <button onClick={() => setClosed(true)} className={`px-2.5 py-1 rounded-md text-xs font-semibold ${closed ? 'bg-white text-indigo-700 shadow-sm' : 'text-gray-500'}`}>Inclus (fermé)</button>
          <button onClick={() => setClosed(false)} className={`px-2.5 py-1 rounded-md text-xs font-semibold ${!closed ? 'bg-white text-indigo-700 shadow-sm' : 'text-gray-500'}`}>Exclus (ouvert)</button>
        </div>
        <div className="flex gap-1 bg-gray-100 rounded-lg p-1">
          <button onClick={() => setDirection('right')} className={`px-2.5 py-1 rounded-md text-xs font-semibold ${direction === 'right' ? 'bg-white text-indigo-700 shadow-sm' : 'text-gray-500'}`}>→ vers +∞</button>
          <button onClick={() => setDirection('left')} className={`px-2.5 py-1 rounded-md text-xs font-semibold ${direction === 'left' ? 'bg-white text-indigo-700 shadow-sm' : 'text-gray-500'}`}>← vers −∞</button>
        </div>
      </div>

      <div className="flex items-center justify-between mt-2">
        <span className="text-xs text-gray-500">
          {point === null ? 'Cliquez un point sur la droite' : <>Ensemble : <strong className="text-gray-700">x ∈ {notation}</strong></>}
        </span>
        <button
          onClick={() => onInsert(`Sur la droite numérique : x ∈ ${notation}`)}
          disabled={point === null}
          className="text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-700 disabled:opacity-40 disabled:cursor-not-allowed rounded-lg px-3 py-1.5 transition-colors"
        >
          Insérer dans ma réponse
        </button>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// AnswerTable — editable "étapes du calcul" table, inserts the filled
// values as text into the answer field.
// ---------------------------------------------------------------------------
function AnswerTable({ rows, onInsert, title = 'Complétez le tableau' }) {
  const [values, setValues] = useState({});
  const filledCount = rows.filter(r => (values[r.key] || '').trim()).length;

  return (
    <div className="border border-gray-200 rounded-xl p-3 mb-2 bg-gray-50">
      <p className="text-[11px] font-semibold text-gray-500 mb-2">{title}</p>
      <div className="rounded-lg border border-gray-200 overflow-hidden bg-white">
        <table className="w-full text-xs">
          <tbody>
            {rows.map((row, i) => (
              <tr key={row.key} className={i > 0 ? 'border-t border-gray-100' : ''}>
                <td className="px-2.5 py-2 text-gray-600 w-1/2">{row.label}</td>
                <td className="px-2 py-1.5">
                  <input
                    value={values[row.key] || ''}
                    onChange={e => setValues(v => ({ ...v, [row.key]: e.target.value }))}
                    placeholder={row.placeholder || '…'}
                    className="w-full border border-gray-200 rounded-md px-2 py-1 text-xs focus:outline-none focus:ring-2 focus:ring-indigo-400"
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="flex items-center justify-between mt-2">
        <span className="text-xs text-gray-500">{filledCount}/{rows.length} lignes complétées</span>
        <button
          onClick={() => onInsert(
            `Tableau complété :\n${rows.map(r => `${r.label} : ${(values[r.key] || '').trim() || '—'}`).join('\n')}`
          )}
          disabled={filledCount === 0}
          className="text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-700 disabled:opacity-40 disabled:cursor-not-allowed rounded-lg px-3 py-1.5 transition-colors"
        >
          Insérer dans ma réponse
        </button>
      </div>
    </div>
  );
}

const EXERCISE_ANSWER_TABLES = {};

// ---------------------------------------------------------------------------
// OutilsReponse — outils de réponse configurés en base (exercices_maths.outil_reponse) :
// droite graduée, repère, tableau. « Insérer dans ma réponse » ajoute le résultat au champ texte.
// ---------------------------------------------------------------------------
function OutilsReponse({ outils, onInsert }) {
  const ref = useRef(null);
  const insertRef = useRef(onInsert);
  insertRef.current = onInsert;
  useEffect(() => {
    if (!ref.current || !window.OutilsReponse) return undefined;
    const instance = window.OutilsReponse.mount(ref.current, outils, (text) => insertRef.current(text));
    return () => instance.destroy();
  }, [outils]);
  return <div ref={ref} className="max-h-[55vh] overflow-y-auto" />;
}

// ---------------------------------------------------------------------------
// MathBanqueView — math exercise bank with 5-thematic menu
// ---------------------------------------------------------------------------
function MathBanqueView({ onBack, authUser, isLocked, onQuestionAnswered, initialThematique = null, initialClasseId = null, progress = null, revision = null, matiere = 'maths' }) {
  const hg = matiere === 'hg'; // histoire-géographie : même écran, autre banque, autre correcteur
  const preset = !!(initialThematique && initialClasseId);
  const [step, setStep]                         = useState(preset ? 'exercises' : 'thematique');
  const [selectedThematique, setSelectedThematique] = useState(preset ? initialThematique : null);
  const [selectedClasseId, setSelectedClasseId] = useState(null);
  const [exercises, setExercises]               = useState([]);
  const [banque, setBanque]                     = useState([]); // exercices du thème et de la classe, les deux niveaux
  const [difficulte, setDifficulte]             = useState(revision ? 'Facile' : exoNiveauPref);
  const [loadingEx, setLoadingEx]               = useState(preset);
  const [awaitingStart, setAwaitingStart]       = useState(false);
  const [currentIdx, setCurrentIdx]             = useState(0);
  const [serieDebut, setSerieDebut]             = useState(0); // index de la première question de la série en cours
  const [phase, setPhase]                       = useState('question');
  const [messages, setMessages]                 = useState([]);
  const [options, setOptions]                   = useState([]);
  const [input, setInput]                       = useState('');
  const [loading, setLoading]                   = useState(false);
  const [streamingText, setStreamingText]       = useState('');
  const [synthese, setSynthese]                 = useState({ open: false, content: '', minimized: false });
  const [definitions, setDefinitions]           = useState({ open: false, content: '', minimized: false });
  const [trialJustEnded, setTrialJustEnded]     = useState(false);
  const [showPaywallHere, setShowPaywallHere]   = useState(false);
  const [questionsRepondues, setQuestionsRepondues] = useState(null);
  const tentativeRef = useRef(1);
  const sessionIdRef = useRef(null);
  const inputRef     = useRef(null);
  const bottomRef    = useRef(null);

  // Si le verrou est activé (DB mise à jour en arrière-plan), afficher le message de fin d'essai
  useEffect(() => {
    if (isLocked) setTrialJustEnded(true);
  }, [isLocked]);

  useEffect(() => {
    if (awaitingStart) fetchQuestionsRepondues().then(setQuestionsRepondues);
  }, [awaitingStart]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, options, streamingText]);

  const generateAndSaveFigure = (exercise, targetIdx) => {
    if (!exercise || targetIdx === undefined || targetIdx < 0) return;

    const applyFigure = (svg) => {
      setMessages(prev => prev.map((m, i) =>
        i === targetIdx ? { ...m, figure: svg, figureLoading: false } : m,
      ));
    };

    // Figure masquée en base (elle donnait la réponse ou n'apportait rien) : on ne l'affiche pas
    if (exercise.figure_masquee) return;
    if (exercise.figure_path) {
      setTimeout(() => applyFigure(exercise.figure_path), 0);
      return;
    }
    if (exercise.figure_svg) {
      setTimeout(() => applyFigure(normalizeSvg(exercise.figure_svg)), 0);
      return;
    }
    // Pas de figure stockée pour cet exercice : on n'en génère plus à la
    // volée, donc pas de spinner de chargement à afficher non plus.
  };

  const ex = exercises[currentIdx];

  const restartSession = () => {
    tentativeRef.current = 1;
    sessionIdRef.current = null;
    setCurrentIdx(0);
    setSerieDebut(0);
    setPhase('question');
    setInput('');
    setLoading(false);
    setStreamingText('');
    setSynthese({ open: false, content: '', minimized: false });
    setDefinitions({ open: false, content: '', minimized: false });
    if (exercises.length > 0) {
      const msg = messageQuestion(exercises[0], 1);
      setMessages([{ role: 'assistant', content: msg }]);
      setOptions(extractOptions(msg));
      generateAndSaveFigure(exercises[0], 0);
    }
    setTimeout(() => inputRef.current?.focus(), 100);
  };

  // Charge les exercices d'un thème et d'une classe (choix de la classe, ou lancement depuis le parcours)
  const demarrerSerie = async (thematique, classeId, diff = difficulte) => {
    const classe = NIVEAU_TO_CLASSE[classeId];
    setDifficulte(diff);
    if (!revision) exoNiveauGarder(diff);
    setSelectedClasseId(classeId);
    setLoadingEx(true);
    setStep('exercises');
    setCurrentIdx(0);
    setSerieDebut(0);
    setPhase('question');
    tentativeRef.current = 1;
    setInput('');
    setMessages([]);
    setOptions([]);
    const data = await (hg ? fetchExercicesHG : fetchExercicesMaths)(thematique, classe);
    setBanque(data);
    // Niveau choisi sans exercice pour ce thème et cette classe : niveau Facile
    if (!revision && diff === 'Intermédiaire' && !data.some(e => niveauExo(e) === diff)) { diff = 'Facile'; setDifficulte(diff); }
    const shuffled = revision ? exercicesDejaFaits(data, revision.lignes, 'objectif_apprentissage') : await ordonnerParPriorite(shuffleArray(diff === 'Mélange' ? data : data.filter(e => niveauExo(e) === diff)), matiere, 'objectif_apprentissage', authUser?.id || storage.get('crpe_user_id'));
    setExercises(shuffled);
    setLoadingEx(false);
    setAwaitingStart(shuffled.length > 0);
    if (shuffled.length === 0) return;
    setTimeout(() => inputRef.current?.focus(), 150);
  };
  useEffect(() => {
    if (preset) demarrerSerie(initialThematique, initialClasseId);
  }, []);

  const intermDe = (e) => (e && niveauExo(e) === 'Facile' ? banque.find(x => niveauExo(x) === 'Intermédiaire' && x.objectif_id === e.objectif_id) : null);
  const messageQuestion = (e, num) => buildMathQuestionMessage(e, num, !!intermDe(e));
  const nbParNiveau = { Facile: banque.filter(e => niveauExo(e) === 'Facile').length, Intermédiaire: banque.filter(e => niveauExo(e) === 'Intermédiaire').length };

  const startMathSession = () => {
    setAwaitingStart(false);
    setCurrentIdx(0);
    setSerieDebut(0);
    setPhase('question');
    tentativeRef.current = 1;
    sessionIdRef.current = null;
    if (exercises.length > 0) {
      const msg = messageQuestion(exercises[0], 1);
      setMessages([{ role: 'assistant', content: msg }]);
      setOptions(extractOptions(msg));
      generateAndSaveFigure(exercises[0], 0);
    }
    setTimeout(() => inputRef.current?.focus(), 150);
  };

  const handleOption = (optStr) => {
    const opt = optStr.replace(/[\[\]]/g, '');
    if (opt === 'S') {
      if (ex?.synthese_cours) setSynthese({ open: true, content: ex.synthese_cours, minimized: false });
      return;
    }
    if (opt === 'D') {
      if (ex?.definition_mots_cles) setDefinitions({ open: true, content: ex.definition_mots_cles, minimized: false });
      return;
    }
    if (opt === 'N') {
      if (tentativeRef.current >= MAX_TENTATIVES) return;
      tentativeRef.current += 1;
      const retryMsg = messageNouvelleTentative(tentativeRef.current);
      const updated = [...messages, { role: 'user', content: '[N]' }, { role: 'assistant', content: retryMsg }];
      setMessages(updated);
      setOptions(OPTIONS_EXERCICE);
      setPhase('question');
      setTimeout(() => inputRef.current?.focus(), 100);
      return;
    }
    if (opt === '1') {
      const h = intermDe(ex);
      if (!h) return;
      const liste = [...exercises]; liste[currentIdx] = h; setExercises(liste);
      tentativeRef.current = 1;
      const msg = buildMathQuestionMessage(h, currentIdx + 1, false);
      const updated = [...messages, { role: 'user', content: '[1]' }, { role: 'assistant', content: msg }];
      setMessages(updated);
      setOptions(extractOptions(msg));
      setPhase('question');
      generateAndSaveFigure(h, updated.length - 1);
      setTimeout(() => inputRef.current?.focus(), 100);
      return;
    }
    if (opt === 'R') {
      const reponseMsg = buildMathReponseMessage(ex, currentIdx + 1);
      const updated = [...messages, { role: 'user', content: '[R]' }, { role: 'assistant', content: reponseMsg }];
      setMessages(updated);
      setOptions(extractOptions(reponseMsg));
      setPhase('revealed');
      return;
    }
    if (opt === 'O') {
      if (isLocked) { setTrialJustEnded(true); return; }
      setSynthese({ open: false, content: '', minimized: false });
      setDefinitions({ open: false, content: '', minimized: false });
      if (currentIdx + 1 >= exercises.length) {
        const n = exercises.length;
        const doneMsg = `Vous avez terminé les ${n} exercice${n > 1 ? 's' : ''} disponibles. Bravo !\n\nVos réponses ont été enregistrées dans votre historique.`;
        setMessages(prev => [...prev, { role: 'user', content: '[O]' }, { role: 'assistant', content: doneMsg }]);
        setOptions([]);
        setPhase('done');
        return;
      }
      const nextIdx = currentIdx + 1;
      const nextEx  = exercises[nextIdx];
      tentativeRef.current = 1;
      setCurrentIdx(nextIdx);
      const nextMsg = messageQuestion(nextEx, nextIdx + 1);
      const updated = [...messages, { role: 'user', content: '[O]' }, { role: 'assistant', content: nextMsg }];
      setMessages(updated);
      setOptions(extractOptions(nextMsg));
      setPhase('question');
      generateAndSaveFigure(nextEx, updated.length - 1);
      setTimeout(() => inputRef.current?.focus(), 100);
      return;
    }
  };

  // Série suivante : on repart d'un écran vide avec l'exercice suivant de la liste
  const serieSuivante = () => {
    if (isLocked) { setTrialJustEnded(true); return; }
    const nextIdx = currentIdx + 1;
    if (nextIdx >= exercises.length) return;
    const nextEx = exercises[nextIdx];
    tentativeRef.current = 1;
    setSerieDebut(nextIdx);
    setCurrentIdx(nextIdx);
    const nextMsg = messageQuestion(nextEx, nextIdx + 1);
    const updated = [{ role: 'assistant', content: nextMsg }];
    setMessages(updated);
    setOptions(extractOptions(nextMsg));
    setPhase('question');
    generateAndSaveFigure(nextEx, 0);
    setTimeout(() => inputRef.current?.focus(), 100);
  };
  const reponduesSerie = awaitingStart ? 0 : currentIdx + (['answered', 'revealed', 'done', 'serie_fin'].includes(phase) ? 1 : 0);

  const send = async (text) => {
    const content = text.trim();
    if (!content || loading) return;
    if (/^\[[A-Z0-9+>]\]$/.test(content)) { handleOption(content); setInput(''); return; }

    const tentative  = tentativeRef.current;
    const userMsg    = { role: 'user', content };
    const msgsBefore = [...messages, userMsg];

    setInput('');
    setMessages(msgsBefore);
    setOptions([]);
    setLoading(true);
    setStreamingText('');
    setPhase('correction');

    const prompt = hg ? buildHGCorrectionPrompt(ex, content, tentative) : buildMathCorrectionPrompt(ex, content, tentative);

    try {
      await streamClaude(
        [{ role: 'user', content: prompt }],
        hg ? HG_CORRECTEUR_SYSTEM : 'Tu es un correcteur expert en mathématiques cycle 4 pour le CRPE. Sois précis, bienveillant et rigoureux.',
        (chunk) => setStreamingText(chunk),
        (final) => {
          setStreamingText('');
          const finalMsgs = [...msgsBefore, { role: 'assistant', content: final }];
          setMessages(finalMsgs);
          {
            const n = extractNotesFromText(final);
            const opts = optionsCorrection(final, tentative);
            // Notion réussie en facile : on propose la version intermédiaire du même objectif
            if (intermDe(ex) && (n.globale ?? n.crpe ?? 0) >= NOTION_ACQUISE && !opts.includes('1')) opts.push('1');
            setOptions(opts);
          }
          setPhase('answered');
          const userId = authUser?.id || storage.get('crpe_user_id');
          if (userId) {
            const mathNotes = extractNotesFromText(final);
            // Un seul session_id par série d'exercices, pour que l'historique
            // regroupe les tentatives 1 et 2 d'une même question.
            if (!sessionIdRef.current) sessionIdRef.current = `${hg ? 'hg' : 'math'}_sess_${userId}_${Date.now()}`;
            if (hg) supabaseInsert('reponses_utilisateurs_hg', {
              user_id:        userId,
              session_id:     sessionIdRef.current,
              discipline:     ex.discipline || null,
              classe:         ex.classe || null,
              thematique:     ex.thematique || null,
              sous_categorie: ex.sous_categorie || null,
              objectif:       ex.objectif_apprentissage || null,
              question:       ex.question || null,
              reponse:        content,
              reponse_ideale: ex.reponse_ideale || null,
              id_question_completee: ex.id,
              tentative,
              note_connaissances: mathNotes.connaissances ?? null,
              note_methode: mathNotes.methode ?? null,
              note_crpe:    mathNotes.crpe    ?? null,
              note_globale: mathNotes.globale ?? null,
              conseils:     extractMathConseils(final),
            });
            else supabaseInsert('reponses_utilisateurs_math', {
              user_id:        userId,
              session_id:     sessionIdRef.current,
              classe:         ex.classe || null,
              thematique:     ex.thematique || null,
              sous_categorie: ex.sous_categorie || null,
              objectif:       ex.objectif_apprentissage || null,
              question:       ex.question || null,
              reponse:        content,
              reponse_ideale: ex.reponse_ideale || null,
              tentative,
              note_calcul:  mathNotes.calcul  ?? null,
              note_methode: mathNotes.methode ?? null,
              note_crpe:    mathNotes.crpe    ?? null,
              note_globale: mathNotes.globale ?? null,
              conseils:     extractMathConseils(final),
            });
            if (tentative === 1 && typeof onQuestionAnswered === 'function') {
              onQuestionAnswered(userId);
            }
          }
        },
      );
    } catch {
      // Correction impossible : la question reste ouverte (champ, droite graduée et autres outils réaffichés)
      // et la réponse est remise dans le champ pour être renvoyée telle quelle
      setStreamingText('');
      const errMsg = 'La correction n\'a pas pu être faite. Votre réponse est remise dans le champ : renvoyez-la pour réessayer.\n\n**[O]**';
      setMessages(prev => [...prev, { role: 'assistant', content: errMsg }]);
      setOptions(extractOptions(errMsg));
      setInput(content);
      setPhase('question');
    }
    setLoading(false);
    setTimeout(() => inputRef.current?.focus(), 100);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) { e.preventDefault(); send(input); }  // Entrée va à la ligne
  };

  // ── Step: thématique ──────────────────────────────────────────────────────
  if (step === 'thematique') {
    return (
      <div className="flex-1 overflow-y-auto px-4 pt-6 pb-24">
        <button onClick={onBack} className="flex items-center gap-1.5 text-gray-500 text-sm mb-6 hover:text-gray-700 transition-colors">
          <ChevronLeft className="w-4 h-4" />Retour
        </button>
        <div className="mb-6">
          <div className="w-12 h-12 rounded-xl bg-indigo-100 flex items-center justify-center mb-3">
            <Calculator className="w-6 h-6 text-indigo-600" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900">Maths — Banque d'exercices</h1>
          <p className="text-gray-500 text-sm mt-1">Choisissez une thématique à travailler</p>
        </div>
        <div className="flex flex-col gap-3">
          {MATH_THEMATIQUES.map((th) => {
            const Icon = th.icon;
            return (
              <button key={th.id} onClick={() => { setSelectedThematique(th.label); setStep('classe'); }}
                className="w-full bg-white rounded-2xl border border-gray-100 shadow-sm p-4 flex items-center gap-4 hover:shadow-md active:scale-[0.98] transition-all text-left">
                <div className={`w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 ${th.colors.bg}`}>
                  <Icon className={`w-5 h-5 ${th.colors.icon}`} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-gray-900 text-sm leading-tight">{th.label}</p>
                  <p className="text-xs text-gray-400 mt-0.5">{th.description}</p>
                </div>
                <ChevronRight className="w-4 h-4 text-gray-300 flex-shrink-0" />
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  // ── Step: classe ─────────────────────────────────────────────────────────
  if (step === 'classe') {
    return (
      <ClassPickerView
        onSelect={(classeId) => demarrerSerie(selectedThematique, classeId)}
        onBack={() => setStep('thematique')}
      />
    );
  }

  // ── Loading ──────────────────────────────────────────────────────────────
  if (loadingEx) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-indigo-500 animate-spin" />
      </div>
    );
  }

  // ── Empty / Done ─────────────────────────────────────────────────────────
  if (exercises.length === 0) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center px-4 gap-4 text-center">
        <GraduationCap className="w-12 h-12 text-indigo-400" />
        <h2 className="text-xl font-bold text-gray-800">Aucun exercice disponible</h2>
        <p className="text-gray-500 text-sm">Les exercices pour cette thématique arrivent bientôt.</p>
        <button onClick={onBack} className="px-5 py-2.5 bg-indigo-600 text-white rounded-xl text-sm font-semibold hover:bg-indigo-700 transition-all">
          Retour au menu
        </button>
      </div>
    );
  }

  // ── Chat view ─────────────────────────────────────────────────────────────
  const inputDisabled = loading || phase !== 'question' || awaitingStart || trialJustEnded;

  return (
    <div className="flex flex-col flex-1 min-h-0">

      {/* Panneaux latéraux */}
      {(synthese.open || definitions.open) && (
        <div className="fixed top-0 right-0 bottom-0 w-96 z-50 flex flex-col shadow-2xl">
          {synthese.open && (
            <div className={`flex flex-col bg-white border-l border-gray-200 transition-all ${synthese.minimized ? 'flex-shrink-0' : 'flex-1 min-h-0'}`}>
              <div className="flex items-center justify-between px-4 py-3 bg-indigo-600 flex-shrink-0">
                <div className="flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-white" />
                  <span className="text-sm font-semibold text-white">Synthèse du cours</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <button onClick={() => setSynthese(s => ({ ...s, minimized: !s.minimized }))} className="text-white/70 hover:text-white transition-colors">
                    {synthese.minimized ? <ChevronDown className="w-4 h-4" /> : <ChevronUp className="w-4 h-4" />}
                  </button>
                  <button onClick={() => setSynthese({ open: false, content: '', minimized: false })} className="text-white/70 hover:text-white transition-colors">
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>
              {!synthese.minimized && (
                <div className="flex-1 overflow-y-auto px-5 py-4 text-sm">
                  <MessageContent text={synthese.content} />
                </div>
              )}
            </div>
          )}
          {definitions.open && (
            <div className={`flex flex-col bg-white border-l border-gray-200 transition-all ${definitions.minimized ? 'flex-shrink-0' : 'flex-1 min-h-0'} ${synthese.open ? 'border-t-2 border-t-violet-200' : ''}`}>
              <div className="flex items-center justify-between px-4 py-3 bg-violet-600 flex-shrink-0">
                <div className="flex items-center gap-2">
                  <ListChecks className="w-4 h-4 text-white" />
                  <span className="text-sm font-semibold text-white">Définitions des mots clés</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <button onClick={() => setDefinitions(d => ({ ...d, minimized: !d.minimized }))} className="text-white/70 hover:text-white transition-colors">
                    {definitions.minimized ? <ChevronDown className="w-4 h-4" /> : <ChevronUp className="w-4 h-4" />}
                  </button>
                  <button onClick={() => setDefinitions({ open: false, content: '', minimized: false })} className="text-white/70 hover:text-white transition-colors">
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>
              {!definitions.minimized && (
                <div className="flex-1 overflow-y-auto px-5 py-4 text-sm">
                  <MessageContent text={definitions.content} />
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* Chat area */}
      <div className="flex-1 overflow-y-auto px-4 pt-4 pb-2 min-[1100px]:px-0 min-[1100px]:pt-0">
        <SerieEntete matiere={matiere} thematique={selectedThematique} classe={NIVEAU_TO_CLASSE[selectedClasseId]} progress={progress}
          difficulte={difficulte} onDifficulte={revision ? null : (d) => demarrerSerie(selectedThematique, selectedClasseId, d)} nbFacile={nbParNiveau.Facile} nbInter={nbParNiveau['Intermédiaire']} repondues={reponduesSerie} />
        <div className="bg-white border border-gray-200 rounded-[18px] px-4 py-4 shadow-[0_1px_2px_rgba(16,24,40,.04),0_6px_18px_rgba(16,24,40,.04)]">
        {awaitingStart ? (
          <>
            <ChatBubble msg={{
              role: 'assistant',
              content: revision ? messageRevision(selectedThematique, getNiveauLabel(selectedClasseId), exercises.length) : `Vous travaillez sur **${selectedThematique}** — **${getNiveauLabel(selectedClasseId)}** — **Cycle 4**.\n\nLes sous-catégories et les objectifs de chaque question correspondent aux **programmes officiels du cycle 4 de l'Éducation nationale**.\n\nVoici comment fonctionne la session :\n\n1. Choisissez le **niveau** (Facile ou Intermédiaire) en haut, puis cliquez sur **Commencer** : les questions s'enchaînent, arrêtez-vous quand vous voulez. En facile, dès que votre réponse obtient au moins ${NOTION_ACQUISE}/10, la **version intermédiaire** de la même notion vous est proposée.\n2. Rédigez votre réponse dans le champ ci-dessous. **L'IA corrige et note votre production.**\n3. Vous avez **jusqu'à ${MAX_TENTATIVES} tentatives** par question pour parfaire votre réponse : c'est en la réécrivant, correction après correction, qu'on prend l'habitude de bien rédiger.\n4. Les questions que vous n'avez **jamais faites passent en premier**, puis celles à revoir : au fil des questions, vous passez par toutes les notions.\n5. Consultez la **synthèse du cours** ou les **définitions des mots clés** via les boutons dédiés.${hg ? `\n6. Comme le jour de l'épreuve, de nombreuses questions s'appuient sur un **document** : carte, frise, graphique, œuvre ou texte. Lisez-le avant de répondre.` : ''}\n\n${!hg && questionsRepondues ? `${questionsReponduesPhrase(questionsRepondues, 'maths', [selectedThematique], NIVEAU_TO_CLASSE[selectedClasseId], getNiveauLabel(selectedClasseId))}\n\n` : ''}${exercises.length} exercice${exercises.length > 1 ? 's' : ''} disponible${exercises.length > 1 ? 's' : ''} pour cette sélection.`,
            }} />
            <div className="pl-11 mt-1 mb-2 flex flex-col gap-2">
              <button onClick={startMathSession} disabled={!exercises.length} className={BTN_SERIE}>
                {revision ? `🔁 Lancer la révision · ${exercises.length} question${exercises.length > 1 ? 's' : ''}` : '▶️ Commencer'}
              </button>
            </div>
          </>
        ) : (
          <>
            {messages.map((msg, i) => {
              if (msg.role === 'user' && /^\[[A-Z0-9+>]\]$/.test(msg.content.trim())) return null;
              return <ChatBubble key={i} msg={msg} />;
            })}
            {loading && !streamingText && <TypingIndicator />}
            {streamingText && <ChatBubble msg={{ role: 'assistant', content: streamingText }} isStreaming />}
            {phase === 'serie_fin' && !trialJustEnded && currentIdx + 1 < exercises.length && (
              <div className="pl-11 mt-1 mb-2"><button onClick={serieSuivante} className={BTN_SERIE}>▶️ Question suivante</button></div>
            )}
          </>
        )}
        {trialJustEnded && (
          <>
            <ChatBubble msg={{
              role: 'assistant',
              content: `Vous avez utilisé toutes vos questions d'essai gratuites en **${hg ? 'Histoire-géographie' : 'Mathématiques'}**.\n\nSi vous avez besoin d'un peu plus d'essai, ou simplement pour nous faire une remarque sur le produit, contactez-nous à **contact@passcrpe.fr**.\n\nSinon, vous pouvez débloquer l'accès complet dès maintenant, ou revenir à l'écran principal.`,
            }} />
            <div className="pl-11 mt-1 mb-2 flex flex-wrap gap-2">
              <button
                onClick={() => setShowPaywallHere(true)}
                className="bg-indigo-600 text-white rounded-xl px-5 py-2.5 text-sm font-semibold hover:bg-indigo-700 active:bg-indigo-800 transition-all w-fit"
              >
                Débloquer l'accès complet
              </button>
              <button
                onClick={onBack}
                className="bg-white border border-gray-200 text-gray-700 rounded-xl px-5 py-2.5 text-sm font-semibold hover:bg-gray-50 transition-all w-fit"
              >
                Retour à l'accueil
              </button>
            </div>
          </>
        )}
        <div ref={bottomRef} />
        </div>
      </div>

      {showPaywallHere && (
        <PaywallModal
          questionsUsed={FREE_QUESTION_LIMIT}
          onUnlock={() => { setShowPaywallHere(false); onBack(); }}
          onClose={() => setShowPaywallHere(false)}
        />
      )}

      {!awaitingStart && !loading && !trialJustEnded && options.length > 0 && (
        <QuickReplies options={options} onSelect={send} />
      )}

      {/* Input : caché tant que la série n'est pas lancée (le texte d'introduction s'affiche en entier) */}
      {awaitingStart ? <div className="flex-shrink-0" style={{ paddingBottom: 'calc(env(safe-area-inset-bottom, 0px) + 96px)' }} /> : (
      <div className="px-4 pt-3 min-[1100px]:px-0 flex-shrink-0" style={{ paddingBottom: 'calc(env(safe-area-inset-bottom, 0px) + 96px)' }}>
        {!inputDisabled && !hg && ex?.id === 11 && (
          <NumberLineAnswer onInsert={(text) => setInput(prev => (prev ? `${prev}\n\n${text}` : text))} />
        )}
        {!inputDisabled && Array.isArray(ex?.outil_reponse) && ex.outil_reponse.length > 0 && (
          <OutilsReponse
            key={ex.id}
            outils={ex.outil_reponse}
            onInsert={(text) => setInput(prev => (prev ? `${prev}\n\n${text}` : text))}
          />
        )}
        {!inputDisabled && !hg && EXERCISE_ANSWER_TABLES[ex?.id] && (
          <AnswerTable
            rows={EXERCISE_ANSWER_TABLES[ex.id]}
            onInsert={(text) => setInput(prev => (prev ? `${prev}\n\n${text}` : text))}
          />
        )}
        <div className="flex gap-2 items-end">
          <textarea
            ref={inputRef}
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={inputDisabled ? '' : 'Votre réponse…'}
            disabled={inputDisabled}
            rows={4}
            className="flex-1 resize-none bg-white border border-gray-200 rounded-xl px-3 py-2.5 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent disabled:opacity-50 transition-all"
          />
          <button
            onClick={() => send(input)}
            disabled={!input.trim() || inputDisabled}
            className="w-10 h-10 bg-indigo-600 text-white rounded-xl flex items-center justify-center hover:bg-indigo-700 active:bg-indigo-800 disabled:opacity-40 disabled:cursor-not-allowed transition-all flex-shrink-0"
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
          </button>
        </div>
      </div>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// SubjectPickerView — choose a Français topic before starting a session
// ---------------------------------------------------------------------------
const TOPIC_ICONS = {
  lecture:     BookOpen,
  culture:     GraduationCap,
  ecriture:    PenLine,
  vocabulaire: AlignLeft,
  grammaire:   ListChecks,
};
const TOPIC_COLORS = {
  lecture:     { bg: 'bg-sky-100',    icon: 'text-sky-600'    },
  culture:     { bg: 'bg-purple-100', icon: 'text-purple-600' },
  ecriture:    { bg: 'bg-rose-100',   icon: 'text-rose-600'   },
  vocabulaire: { bg: 'bg-amber-100',  icon: 'text-amber-600'  },
  grammaire:   { bg: 'bg-teal-100',   icon: 'text-teal-600'   },
};

function SubjectPickerView({ onSelect, onBack }) {
  return (
    <div className="flex-1 overflow-y-auto px-4 pt-6 pb-24">
      <button
        onClick={onBack}
        className="flex items-center gap-1.5 text-gray-500 text-sm mb-6 hover:text-gray-700 transition-colors"
      >
        <ChevronLeft className="w-4 h-4" />
        Retour
      </button>

      <div className="mb-6">
        <div className="w-12 h-12 rounded-xl bg-indigo-100 flex items-center justify-center mb-3">
          <BookMarked className="w-6 h-6 text-indigo-600" />
        </div>
        <h1 className="text-2xl font-bold text-gray-900">Français</h1>
        <p className="text-gray-500 text-sm mt-1">Que souhaitez-vous réviser aujourd'hui ?</p>
      </div>

      <div className="flex flex-col gap-3">
        {FRANCAIS_TOPICS.map((topic) => {
          const Icon = TOPIC_ICONS[topic.id];
          const colors = TOPIC_COLORS[topic.id];
          return (
            <button
              key={topic.id}
              onClick={() => onSelect(topic.id)}
              className="w-full bg-white rounded-2xl border border-gray-100 shadow-sm p-4 flex items-center gap-4 hover:shadow-md active:scale-[0.98] transition-all text-left"
            >
              <div className={`w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 ${colors.bg}`}>
                <Icon className={`w-5 h-5 ${colors.icon}`} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-gray-900 text-sm leading-tight">{topic.label}</p>
                <p className="text-xs text-gray-400 mt-0.5">{topic.description}</p>
              </div>
              <ChevronRight className="w-4 h-4 text-gray-300 flex-shrink-0" />
            </button>
          );
        })}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// ClassPickerView — choose a class level (5ème / 4ème / 3ème)
// ---------------------------------------------------------------------------
const NIVEAU_COLORS = {
  '5eme': { bg: 'bg-emerald-100', icon: 'text-emerald-600' },
  '4eme': { bg: 'bg-amber-100',   icon: 'text-amber-600'   },
  '3eme': { bg: 'bg-rose-100',    icon: 'text-rose-600'    },
};

function ClassPickerView({ onSelect, onBack }) {
  return (
    <div className="flex-1 overflow-y-auto px-4 pt-6 pb-24">
      <button
        onClick={onBack}
        className="flex items-center gap-1.5 text-gray-500 text-sm mb-6 hover:text-gray-700 transition-colors"
      >
        <ChevronLeft className="w-4 h-4" />
        Retour
      </button>

      <div className="mb-6">
        <div className="w-12 h-12 rounded-xl bg-gray-100 flex items-center justify-center mb-3">
          <GraduationCap className="w-6 h-6 text-gray-600" />
        </div>
        <h1 className="text-2xl font-bold text-gray-900">Niveau scolaire</h1>
        <p className="text-gray-500 text-sm mt-1">Sur quel niveau souhaitez-vous travailler ?</p>
      </div>

      <div className="flex flex-col gap-3">
        {NIVEAUX.map((n) => {
          const colors = NIVEAU_COLORS[n.id];
          return (
            <button
              key={n.id}
              onClick={() => onSelect(n.id)}
              className="w-full bg-white rounded-2xl border border-gray-100 shadow-sm p-4 flex items-center gap-4 hover:shadow-md active:scale-[0.98] transition-all text-left"
            >
              <div className={`w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 ${colors.bg}`}>
                <span className={`text-base font-bold ${colors.icon}`}>{n.label}</span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-gray-900 text-sm leading-tight">{n.label}</p>
                <p className="text-xs text-gray-400 mt-0.5">{n.description}</p>
              </div>
              <ChevronRight className="w-4 h-4 text-gray-300 flex-shrink-0" />
            </button>
          );
        })}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// BanqueQuestionsView — questions from DB, UI identical to ChatView
// ---------------------------------------------------------------------------
function pairQuestions(questions, completedIds = new Set(), difficulte = 'Facile') {
  const interm = questions.filter(q => niveauExo(q) === 'Intermédiaire');
  // Niveau intermédiaire choisi : les questions intermédiaires seules
  if (difficulte === 'Intermédiaire') return interm.filter(q => !completedIds.has(q.id)).map(q => ({ base: q, harder: null }));
  // Mélange : facile et intermédiaire, dans l'ordre de priorité de la banque
  if (difficulte === 'Mélange') return questions.filter(q => !completedIds.has(q.id)).map(q => ({ base: q, harder: null }));
  const facile = questions.filter(q => niveauExo(q) === 'Facile');

  const pairs = [];
  for (const f of facile) {
    // Version intermédiaire du même objectif du programme
    const harder = interm.find(q2 => q2.objectif === f.objectif);
    const facileDone = completedIds.has(f.id);
    const hardDone   = harder ? completedIds.has(harder.id) : true;

    if (facileDone && hardDone) continue;
    if (!facileDone) {
      pairs.push({ base: f, harder: (harder && !hardDone) ? harder : null });
    } else {
      if (harder && !hardDone) pairs.push({ base: harder, harder: null });
    }
  }
  return pairs;
}

function buildQuestionMessage(q, num, hasHarder, topic = null) {
  const texte = q.texte_support ? `\n« ${q.texte_support} »\n` : '';
  const opts = ['**[R]**'];
  if (q.synthese_cours)        opts.push('**[S]**');
  if (q.definition_mots_cles)  opts.push('**[D]**');
  if (topic === 'ecriture')    opts.push('**[A]**');
  if (hasHarder)               opts.push('**[1]**');
  opts.push('**[O]**');
  return [
    `Exercice ${num} - ${q.sous_categorie}`,
    q.niveau_difficulte ? `Niveau de difficulté : ${q.niveau_difficulte}` : '',
    `Sous-catégorie : ${q.sous_categorie}`,
    `Objectif : ${q.objectif}`,
    texte,
    `Question : ${q.question}`,
    '',
    opts.join(' '),
  ].filter(l => l !== undefined).join('\n').trim();
}

function buildReponseMessage(q, num) {
  const opts = [];
  if (q.synthese_cours)       opts.push('**[S]**');
  if (q.definition_mots_cles) opts.push('**[D]**');
  opts.push('**[O]**');
  return `Réponse type CRPE — Exercice ${num}\n\n${q.reponse_ideale}\n\n${opts.join(' ')}`;
}

function normalizeSvg(svg) {
  if (!svg) return null;
  return svg.replace(/<svg([^>]*)>/i, (_, attrs) => {
    let a = attrs;
    const vbMatch = a.match(/viewBox=["']\s*[\d.]+\s+[\d.]+\s+([\d.]+)\s+([\d.]+)\s*["']/i);
    const vbW = vbMatch ? vbMatch[1] : '320';
    const vbH = vbMatch ? vbMatch[2] : '200';
    if (!/\bwidth=/.test(a)) a += ` width="${vbW}"`;
    if (!/\bheight=/.test(a)) a += ` height="${vbH}"`;
    if (!/style=/.test(a)) a += ' style="max-width:100%;display:block"';
    return `<svg${a}>`;
  });
}

// Plusieurs questions numérotées « 1) … 2) … » : chacune sur sa propre ligne, sous « Question : »
function formatSousQuestions(q) {
  const t = (q || '').replace(/([.?!:])\s+(\d+\)\s)/g, '$1\n$2').replace(/\n\s*(\d+\)\s)/g, '\n$1');
  return /^\s*1\)\s/.test(t) && /\n\d+\)\s/.test(t) ? `\n${t.trim()}` : t;
}

function buildMathQuestionMessage(ex, num, hasHarder = false) {
  const s = ex.synthese_cours        ? '**[S]**' : '';
  const d = ex.definition_mots_cles ? '**[D]**' : '';
  const opts = ['**[R]**', s, d, hasHarder ? '**[1]**' : '', '**[O]**'].filter(Boolean).join(' ');
  return [
    `Exercice ${num} · ${ex.sous_categorie}`,
    `Niveau de difficulté : ${niveauExo(ex)}`,
    `Sous-catégorie : ${ex.sous_categorie}`,
    `Objectif : ${ex.objectif_apprentissage}`,
    ex.enonce ? `\n${ex.enonce}` : '',
    `\nQuestion : ${formatSousQuestions(ex.question)}`,
    '',
    opts,
  ].filter(l => l !== undefined).join('\n').trim();
}

function buildMathReponseMessage(ex, num) {
  const s = ex.synthese_cours        ? '**[S]**' : '';
  const d = ex.definition_mots_cles ? '**[D]**' : '';
  const opts = [s, d, '**[O]**'].filter(Boolean).join(' ');
  return `Réponse type CRPE — Exercice ${num}\n\n${ex.reponse_ideale}\n\n${opts}`;
}

function BanqueQuestionsView({ topic, niveau, onBack, autoResume = false, resumeRow = null, isLocked = false, onQuestionAnswered, progress = null, revision = null }) {
  const topicLabel  = FRANCAIS_TOPICS.find(t => t.id === topic)?.label || 'Français';
  const niveauLabel = getNiveauLabel(niveau);
  const classe      = NIVEAU_TO_CLASSE[niveau] || niveau;

  const [pairs, setPairs]               = useState([]);
  const [loadingQ, setLoadingQ]         = useState(true);
  const [difficulte, setDifficulte]     = useState('Facile');  // niveau choisi (exoNiveauPref) appliqué au chargement
  const questionsRef                    = useRef([]); // toutes les questions du thème et de la classe (les deux niveaux)
  const [currentIndex, setCurrentIndex] = useState(0);
  const [displayedDiff, setDisplayedDiff] = useState('base');
  const [exerciceNum, setExerciceNum]   = useState(1);
  const [serieDebut, setSerieDebut]     = useState(0); // index de la première question de la série en cours

  const [messages, setMessages]         = useState([]);
  const [options, setOptions]           = useState([]);
  const [input, setInput]               = useState('');
  const [awaitingStart, setAwaitingStart] = useState(true);
  const [questionsRepondues, setQuestionsRepondues] = useState(null);
  useEffect(() => {
    if (awaitingStart) fetchQuestionsRepondues().then(setQuestionsRepondues);
  }, [awaitingStart]);
  const [phase, setPhase]               = useState('question');
  const [loading, setLoading]           = useState(false);
  const [streamingText, setStreamingText] = useState('');
  const [hasSavedSession, setHasSavedSession] = useState(false);
  const [trialJustEnded, setTrialJustEnded] = useState(false);
  const [showPaywallHere, setShowPaywallHere] = useState(false);
  const [starting, setStarting]         = useState(false);

  const [synthese, setSynthese]         = useState({ open: false, content: '', minimized: false });
  const [definitions, setDefinitions]   = useState({ open: false, content: '', minimized: false });
  const [argumentation, setArgumentation] = useState({ open: false, content: '', loading: false, minimized: false });

  // Free-question counter (incremented in send(); limit check is at HomeView level)
  const [, setFreeQsUsed] = useState(0);

  const bottomRef       = useRef(null);
  const inputRef        = useRef(null);
  // ensure a stable user_id persists across visits even without auth
  const userIdRef       = useRef((() => {
    let id = storage.get('crpe_user_id');
    if (!id) { id = `user_${uid()}`; storage.set('crpe_user_id', id); }
    return id;
  })());
  const tentativeRef    = useRef(1);
  const dbSessionIdRef  = useRef(null);   // UUID of the active row in `sessions` table
  const savedDbRowRef   = useRef(null);   // fetched DB row cached for resume

  // ── helpers ──────────────────────────────────────────────────────────────

  const saveToDb = (msgs, idx, num, diff, tent, ph) => {
    if (!dbSessionIdRef.current) return;
    updateDbSession(dbSessionIdRef.current, {
      messages:      msgs,
      current_index: idx,
      exercice_num:  num,
      displayed_diff: diff,
      tentative:     tent ?? tentativeRef.current,
      phase:         ph ?? 'question',
    });
  };

  const completeDbSession = () => {
    if (!dbSessionIdRef.current) return;
    updateDbSession(dbSessionIdRef.current, { is_completed: true });
    dbSessionIdRef.current = null;
  };

  // ── mount : fetch questions + check DB for existing session ───────────────
  useEffect(() => {
    const userId = userIdRef.current;
    Promise.all([
      revision ? fetchQuestionsFromBanque(topic, niveau) : fetchQuestionsFromBanque(topic, niveau).then(q => ordonnerParPriorite(q, 'francais', 'objectif', userId)),
      // Révision : pas de reprise d'une session en cours (elle porte sur d'autres exercices)
      revision ? Promise.resolve(null) : resumeRow ? Promise.resolve(resumeRow) : fetchActiveSession(userId, topic, niveau),
      resumeRow ? Promise.resolve(new Set()) : fetchCompletedQuestionIds(userId),
      fetchProgressionStats(userId),
    ]).then(([data, dbRow, completedIds, progressStats]) => {
      questionsRef.current = data || [];
      setPairs(revision ? exercicesDejaFaits(questionsRef.current, revision.lignes, 'objectif').map(q => ({ base: q, harder: null }))
        : (() => {
            // Niveau choisi dans l'onglet Exercice (Facile si ce thème et cette classe n'ont pas d'exercice intermédiaire)
            const pref = exoNiveauPref();
            const d = pref === 'Intermédiaire' && !questionsRef.current.some(q => niveauExo(q) === 'Intermédiaire') ? 'Facile' : pref;
            setDifficulte(d);
            return pairQuestions(questionsRef.current, completedIds, d);
          })());
      if (dbRow && Array.isArray(dbRow.messages) && dbRow.messages.length > 1) {
        savedDbRowRef.current = dbRow;
        setHasSavedSession(true);
      }
      setLoadingQ(false);
    });
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (!loadingQ && autoResume && savedDbRowRef.current) {
      startSession(true);
    }
  }, [loadingQ]); // eslint-disable-line react-hooks/exhaustive-deps

  // Si le verrou est activé (DB mis à jour en arrière-plan), afficher le message de fin d'essai
  useEffect(() => {
    if (isLocked) setTrialJustEnded(true);
  }, [isLocked]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, options, streamingText]);

  const currentPair = pairs[currentIndex];
  const currentQ    = currentPair ? (currentPair[displayedDiff] ?? currentPair.base) : null;
  const nbParNiveau = {
    Facile: questionsRef.current.filter(q => niveauExo(q) === 'Facile').length,
    Intermédiaire: questionsRef.current.filter(q => niveauExo(q) === 'Intermédiaire').length,
  };
  // Changer de niveau : nouvelle liste de questions, retour à l'écran de départ de la série
  const changerDifficulte = (d) => {
    setDifficulte(d);
    exoNiveauGarder(d);
    setPairs(pairQuestions(questionsRef.current, new Set(), d));
    setCurrentIndex(0);
    setExerciceNum(1);
    setDisplayedDiff('base');
    tentativeRef.current = 1;
    setMessages([]);
    setOptions([]);
    setPhase('question');
    setHasSavedSession(false);
    setAwaitingStart(true);
  };

  // ── startSession ──────────────────────────────────────────────────────────
  const startSession = async (resume = false) => {
    if (starting) return;
    setStarting(true);
    setHasSavedSession(false);

    if (resume && savedDbRowRef.current) {
      const row = savedDbRowRef.current;
      dbSessionIdRef.current = row.id;
      tentativeRef.current   = row.tentative ?? 1;
      setMessages(row.messages);
      setCurrentIndex(row.current_index ?? 0);
      setSerieDebut(0);
      setExerciceNum(row.exercice_num ?? 1);
      setDisplayedDiff(row.displayed_diff ?? 'base');
      const lastA = [...row.messages].reverse().find(m => m.role === 'assistant');
      const restoredPhase = row.phase === 'done'     ? 'done'
        : row.phase === 'serie_fin'                  ? 'serie_fin'
        : row.phase === 'revealed'                   ? 'revealed'
        : row.phase === 'answered' || row.phase === 'correction' ? 'answered'
        : 'question';
      setOptions(!lastA ? []
        : restoredPhase === 'answered' ? optionsCorrection(lastA.content, row.tentative ?? 1)
        : restoredPhase === 'question' && (row.tentative ?? 1) > 1 ? OPTIONS_EXERCICE
        : extractOptions(lastA.content));
      setPhase(restoredPhase);
      setAwaitingStart(false);
      setStarting(false);
      setTimeout(() => inputRef.current?.focus(), 100);
      return;
    }

    // new session — close old one first, then create fresh row
    if (dbSessionIdRef.current) completeDbSession();
    tentativeRef.current = 1;

    // Révision : pas de session enregistrée, pour ne pas remplacer la série en cours du thème (« Reprendre »)
    const newId = revision ? null : await createDbSession(userIdRef.current, topic, niveau);
    dbSessionIdRef.current = newId;

    setAwaitingStart(false);
    if (!pairs.length) { setPhase('done'); setStarting(false); return; }

    const first  = pairs[0];
    const msg    = buildQuestionMessage(first.base, 1, !!first.harder, topic);
    const initMsgs = [{ role: 'assistant', content: msg }];
    setMessages(initMsgs);
    setOptions(extractOptions(msg));
    setCurrentIndex(0); setSerieDebut(0); setExerciceNum(1); setDisplayedDiff('base');
    setPhase('question');
    setStarting(false);
    setTimeout(() => inputRef.current?.focus(), 100);
  };


  const handleOption = (opt) => {
    if (opt === '[R]') {
      const reponseMsg = buildReponseMessage(currentQ, exerciceNum);
      const updated = [...messages, { role: 'user', content: '[R]' }, { role: 'assistant', content: reponseMsg }];
      setMessages(updated);
      setOptions(extractOptions(reponseMsg));
      setPhase('revealed');
      saveToDb(updated, currentIndex, exerciceNum, displayedDiff, undefined, 'revealed');
      return;
    }
    if (opt === '[N]') {
      if (tentativeRef.current >= MAX_TENTATIVES) return;
      tentativeRef.current += 1;
      const retryMsg = messageNouvelleTentative(tentativeRef.current);
      const updated = [...messages, { role: 'user', content: '[N]' }, { role: 'assistant', content: retryMsg }];
      setMessages(updated);
      setOptions(OPTIONS_EXERCICE);
      setPhase('question');
      saveToDb(updated, currentIndex, exerciceNum, displayedDiff, tentativeRef.current, 'question');
      setTimeout(() => inputRef.current?.focus(), 100);
      return;
    }
    if (opt === '[A]') {
      setArgumentation({ open: true, content: '', loading: true, minimized: false });
      const q = currentQ;
      streamClaude(
        [{ role: 'user', content: `Question : ${q?.question}\n\nTexte support :\n${q?.texte_support || '(aucun)'}\n\nObjectif : ${q?.objectif}` }],
        `Tu es un coach en argumentation littéraire pour le CRPE. Donne des conseils structurés et actionnables pour aider à construire une réponse argumentée à cette question. Ne donne pas la réponse — guide la démarche argumentative. Structure ta réponse en 3 parties : 1. Plan suggéré (2-3 parties), 2. Éléments textuels à mobiliser, 3. Vocabulaire littéraire clé. Sois concis et précis.`,
        (chunk) => setArgumentation(a => ({ ...a, content: chunk })),
        (final) => setArgumentation(a => ({ ...a, content: final, loading: false })),
        { user_id: userIdRef.current, session_id: dbSessionIdRef.current, type_evenement: 'banque_argumentation', matiere: 'francais', thematique: topic || null },
      ).catch(() => setArgumentation(a => ({ ...a, loading: false, content: 'Erreur lors du chargement des conseils.' })));
      return;
    }
    if (opt === '[S]') {
      if (currentQ?.synthese_cours)
        setSynthese(s => ({ ...s, open: true, content: currentQ.synthese_cours, minimized: false }));
      return;
    }
    if (opt === '[D]') {
      if (currentQ?.definition_mots_cles)
        setDefinitions(d => ({ ...d, open: true, content: currentQ.definition_mots_cles, minimized: false }));
      return;
    }
    if (opt === '[1]') {
      const harder = currentPair?.harder;
      if (!harder) return;
      const harderMsg = buildQuestionMessage(harder, exerciceNum, false, topic);
      const updated = [...messages, { role: 'user', content: '[1]' }, { role: 'assistant', content: harderMsg }];
      setDisplayedDiff('harder');
      tentativeRef.current = 1;
      setMessages(updated);
      setOptions(extractOptions(harderMsg));
      setPhase('question');
      saveToDb(updated, currentIndex, exerciceNum, 'harder', 1, 'question');
      setTimeout(() => inputRef.current?.focus(), 100);
      return;
    }
    if (opt === '[O]') {
      if (isLocked) { setTrialJustEnded(true); return; }
      setSynthese({ open: false, content: '', minimized: false });
      setDefinitions({ open: false, content: '', minimized: false });
      setArgumentation({ open: false, content: '', loading: false, minimized: false });
      tentativeRef.current = 1;
      const nextIndex = currentIndex + 1;
      if (nextIndex >= pairs.length) {
        const doneMsg = `Vous avez terminé les ${pairs.length} exercice${pairs.length > 1 ? 's' : ''} disponibles. Bravo !\n\nVos réponses ont été enregistrées dans votre historique.`;
        const doneMsgs = [...messages, { role: 'user', content: '[O]' }, { role: 'assistant', content: doneMsg }];
        setMessages(doneMsgs);
        setOptions([]);
        setPhase('done');
        saveToDb(doneMsgs, currentIndex, exerciceNum, displayedDiff, tentativeRef.current, 'done');
        return;
      }
      const nextNum = exerciceNum + 1;
      const nextQ   = pairs[nextIndex];
      const nextMsg = buildQuestionMessage(nextQ.base, nextNum, !!nextQ.harder, topic);
      const updated = [...messages, { role: 'user', content: '[O]' }, { role: 'assistant', content: nextMsg }];
      setCurrentIndex(nextIndex);
      setDisplayedDiff('base');
      setExerciceNum(nextNum);
      setMessages(updated);
      setOptions(extractOptions(nextMsg));
      setPhase('question');
      saveToDb(updated, nextIndex, nextNum, 'base', 1, 'question');
      setTimeout(() => inputRef.current?.focus(), 100);
      return;
    }
  };

  // Série suivante : on repart d'un écran vide avec la question suivante de la liste
  const serieSuivante = () => {
    if (isLocked) { setTrialJustEnded(true); return; }
    const nextIndex = currentIndex + 1;
    if (nextIndex >= pairs.length) return;
    const nextNum = exerciceNum + 1, nextQ = pairs[nextIndex];
    const nextMsg = buildQuestionMessage(nextQ.base, nextNum, !!nextQ.harder, topic);
    const updated = [{ role: 'assistant', content: nextMsg }];
    tentativeRef.current = 1;
    setSerieDebut(nextIndex);
    setCurrentIndex(nextIndex);
    setDisplayedDiff('base');
    setExerciceNum(nextNum);
    setMessages(updated);
    setOptions(extractOptions(nextMsg));
    setPhase('question');
    saveToDb(updated, nextIndex, nextNum, 'base', 1, 'question');
    setTimeout(() => inputRef.current?.focus(), 100);
  };
  const reponduesSerie = awaitingStart ? 0 : currentIndex + (['answered', 'revealed', 'done', 'serie_fin'].includes(phase) ? 1 : 0);

  const send = async (text) => {
    const content = text.trim();
    if (!content || loading) return;
    if (/^\[[A-Z0-9+>]\]$/.test(content)) {
      handleOption(content);
      setInput('');
      return;
    }

    const q          = currentQ;
    const tentative  = tentativeRef.current;
    const userMsg    = { role: 'user', content };
    const msgsBefore = [...messages, userMsg];
    // capture index/num/diff at send time (closure — correct for this question)
    const idxSnap    = currentIndex;
    const numSnap    = exerciceNum;
    const diffSnap   = displayedDiff;

    setInput('');
    setMessages(msgsBefore);
    setOptions([]);
    setLoading(true);
    setStreamingText('');
    setPhase('correction');

    try {
      await streamClaude(
        [{ role: 'user', content: buildCorrectionPrompt(q, content, tentative) }],
        'Tu es un correcteur expert pour le CRPE. Réponds en français, de manière concise et structurée.',
        (chunk) => setStreamingText(chunk),
        (final) => {
          setStreamingText('');
          const finalMsgs = [...msgsBefore, { role: 'assistant', content: final }];
          setMessages(finalMsgs);
          const notes = extractNotesFromText(final);
          {
            const vals = [notes.ecriture, notes.orthographe, notes.crpe].filter(v => v != null);
            const moy = vals.length ? vals.reduce((a, b) => a + b, 0) / vals.length : 0;
            const opts = optionsCorrection(final, tentative);
            // Notion réussie en facile : on propose la version intermédiaire du même objectif
            if (diffSnap === 'base' && pairs[idxSnap]?.harder && moy >= NOTION_ACQUISE && !opts.includes('1')) opts.push('1');
            setOptions(opts);
          }
          setPhase('answered');
          saveToDb(finalMsgs, idxSnap, numSnap, diffSnap, tentative, 'answered');

          const _ne2 = notes.ecriture ?? null, _no2 = notes.orthographe ?? null, _nc2 = notes.crpe ?? null;
          const _ngVals2 = [_ne2, _no2, _nc2].filter(v => v != null);
          const noteFields = {
            note_ecriture:    _ne2,
            note_orthographe: _no2,
            note_crpe:        _nc2,
            note_globale:     _ngVals2.length ? Math.round((_ngVals2.reduce((a, b) => a + b, 0) / _ngVals2.length) * 10) / 10 : null,
          };
          const conseils = extractConseils(final);
          const saveBanqueFautesEtErreurs = (reponseId) => {
            const base = {
              user_id:                userIdRef.current,
              session_id:             dbSessionIdRef.current,
              classe,
              thematique:             q?.thematique     || null,
              sous_categorie:         q?.sous_categorie  || null,
              objectif:               q?.objectif        || null,
              id_reponse_utilisateur: reponseId,
              ma_reponse:             content,
              question:               q?.question        || null,
            };
            extractOrthoFautes(final).forEach(({ faute, correction }) => {
              supabaseInsert('fautes_orthographe', { ...base, faute, correction });
            });
            extractSyntaxeErreurs(final).forEach(({ erreur, correction }) => {
              supabaseInsert('erreurs_syntaxe', { ...base, erreur, correction });
            });
          };
          if (tentative === 1) {
            supabaseInsertReturningId('reponses_utilisateurs_francais', {
              user_id:       userIdRef.current,
              session_id:    dbSessionIdRef.current,
              classe,
              thematique:    q?.thematique    || null,
              sous_categorie: q?.sous_categorie || null,
              objectif:      q?.objectif       || null,
              question:      q?.question       || null,
              texte_support: q?.texte_support  || null,
              reponse:       content,
              reponse_ideale: q?.reponse_ideale || null,
              conseils,
              tentative:     1,
              // pas d'id_question_completee : FK → questions_generees, incompatible avec exercices_français
              ...noteFields,
            }).then((reponseId) => {
              saveBanqueFautesEtErreurs(reponseId);
              if (!isLocked && typeof onQuestionAnswered === 'function') {
                onQuestionAnswered(userIdRef.current);
              }
            });
            if (!isLocked) {
              const newCount = (storage.get('crpe_free_questions_used') || 0) + 1;
              storage.set('crpe_free_questions_used', newCount);
              setFreeQsUsed(newCount);
            }
          } else {
            supabaseInsertReturningId('reponses_utilisateurs_francais', {
              user_id:       userIdRef.current,
              session_id:    dbSessionIdRef.current,
              classe,
              thematique:    q?.thematique    || null,
              sous_categorie: q?.sous_categorie || null,
              objectif:      q?.objectif       || null,
              question:      q?.question       || null,
              texte_support: q?.texte_support  || null,
              reponse:       content,
              reponse_ideale: q?.reponse_ideale || null,
              conseils,
              tentative,
              ...noteFields,
            }).then(saveBanqueFautesEtErreurs);
          }
        },
        { user_id: userIdRef.current, session_id: dbSessionIdRef.current, type_evenement: 'banque_correction', matiere: 'francais', thematique: q?.thematique || topic || null }
      );
    } catch {
      // Correction impossible : la question reste ouverte (champ, droite graduée et autres outils réaffichés)
      // et la réponse est remise dans le champ pour être renvoyée telle quelle
      setStreamingText('');
      const errMsg = 'La correction n\'a pas pu être faite. Votre réponse est remise dans le champ : renvoyez-la pour réessayer.\n\n**[O]**';
      setMessages(prev => [...prev, { role: 'assistant', content: errMsg }]);
      setOptions(extractOptions(errMsg));
      setInput(content);
      setPhase('question');
    }
    setLoading(false);
    setTimeout(() => inputRef.current?.focus(), 100);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) { e.preventDefault(); send(input); }  // Entrée va à la ligne
  };

  const restartSession = () => {
    if (dbSessionIdRef.current) completeDbSession();
    tentativeRef.current = 1;
    savedDbRowRef.current = null;
    setCurrentIndex(0); setSerieDebut(0); setDisplayedDiff('base'); setExerciceNum(1);
    setMessages([]); setOptions([]); setInput('');
    setSynthese({ open: false, content: '', minimized: false });
    setDefinitions({ open: false, content: '', minimized: false });
    setArgumentation({ open: false, content: '', loading: false, minimized: false });
    setStreamingText(''); setLoading(false);
    setAwaitingStart(true); setHasSavedSession(false); setPhase('question');
  };

  if (loadingQ) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-indigo-400" />
      </div>
    );
  }

  const inputDisabled = awaitingStart || loading || phase !== 'question' || trialJustEnded;

  return (
    <div className="flex flex-col flex-1 min-h-0">

      {/* Panneau synthèse + définitions + argumentation */}
      {(synthese.open || definitions.open || argumentation.open) && (
        <div className="fixed top-0 right-0 bottom-0 w-96 z-50 flex flex-col shadow-2xl">
          {synthese.open && (
            <div className={`flex flex-col bg-white border-l border-gray-200 transition-all ${synthese.minimized ? 'flex-shrink-0' : 'flex-1 min-h-0'}`}>
              <div className="flex items-center justify-between px-4 py-3 bg-indigo-600 flex-shrink-0">
                <div className="flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-white" />
                  <span className="text-sm font-semibold text-white">Synthèse du cours</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <button onClick={() => setSynthese(s => ({ ...s, minimized: !s.minimized }))} className="text-white/70 hover:text-white transition-colors">
                    {synthese.minimized ? <ChevronDown className="w-4 h-4" /> : <ChevronUp className="w-4 h-4" />}
                  </button>
                  <button onClick={() => setSynthese({ open: false, content: '', minimized: false })} className="text-white/70 hover:text-white transition-colors">
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>
              {!synthese.minimized && (
                <div className="flex-1 overflow-y-auto px-5 py-4 text-sm">
                  <MessageContent text={synthese.content} />
                </div>
              )}
            </div>
          )}
          {definitions.open && (
            <div className={`flex flex-col bg-white border-l border-gray-200 transition-all ${definitions.minimized ? 'flex-shrink-0' : 'flex-1 min-h-0'} ${synthese.open ? 'border-t-2 border-t-violet-200' : ''}`}>
              <div className="flex items-center justify-between px-4 py-3 bg-violet-600 flex-shrink-0">
                <div className="flex items-center gap-2">
                  <ListChecks className="w-4 h-4 text-white" />
                  <span className="text-sm font-semibold text-white">Définitions des mots clés</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <button onClick={() => setDefinitions(d => ({ ...d, minimized: !d.minimized }))} className="text-white/70 hover:text-white transition-colors">
                    {definitions.minimized ? <ChevronDown className="w-4 h-4" /> : <ChevronUp className="w-4 h-4" />}
                  </button>
                  <button onClick={() => setDefinitions({ open: false, content: '', minimized: false })} className="text-white/70 hover:text-white transition-colors">
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>
              {!definitions.minimized && (
                <div className="flex-1 overflow-y-auto px-5 py-4 text-sm">
                  <MessageContent text={definitions.content} />
                </div>
              )}
            </div>
          )}
          {argumentation.open && (
            <div className={`flex flex-col bg-white border-l border-gray-200 transition-all ${argumentation.minimized ? 'flex-shrink-0' : 'flex-1 min-h-0'} ${synthese.open || definitions.open ? 'border-t-2 border-t-orange-200' : ''}`}>
              <div className="flex items-center justify-between px-4 py-3 bg-orange-500 flex-shrink-0">
                <div className="flex items-center gap-2">
                  <Lightbulb className="w-4 h-4 text-white" />
                  <span className="text-sm font-semibold text-white">Conseil argumentation</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <button onClick={() => setArgumentation(a => ({ ...a, minimized: !a.minimized }))} className="text-white/70 hover:text-white transition-colors">
                    {argumentation.minimized ? <ChevronDown className="w-4 h-4" /> : <ChevronUp className="w-4 h-4" />}
                  </button>
                  <button onClick={() => setArgumentation({ open: false, content: '', loading: false, minimized: false })} className="text-white/70 hover:text-white transition-colors">
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>
              {!argumentation.minimized && (
                <div className="flex-1 overflow-y-auto px-5 py-4 text-sm">
                  {argumentation.loading ? <TypingIndicator /> : <MessageContent text={argumentation.content} />}
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* Chat area */}
      <div className="flex-1 overflow-y-auto px-4 pt-4 pb-2 min-[1100px]:px-0 min-[1100px]:pt-0">
        <SerieEntete matiere="francais" thematique={TOPIC_TO_THEMATIQUE[topic] || topicLabel} classe={classe} progress={progress}
          difficulte={difficulte} onDifficulte={revision ? null : changerDifficulte} nbFacile={nbParNiveau.Facile} nbInter={nbParNiveau['Intermédiaire']} repondues={reponduesSerie} />
        <div className="bg-white border border-gray-200 rounded-[18px] px-4 py-4 shadow-[0_1px_2px_rgba(16,24,40,.04),0_6px_18px_rgba(16,24,40,.04)]">
        {awaitingStart ? (
          <>
            <ChatBubble msg={{
              role: 'assistant',
              content: revision ? messageRevision(topicLabel, niveauLabel, pairs.length) : `Vous travaillez sur **${topicLabel}** — **${niveauLabel}** — **Cycle 4**.\n\nLes sous-catégories et les objectifs de chaque question correspondent aux **programmes officiels du cycle 4 de l'Éducation nationale**.\n\nVoici comment fonctionne la session :\n\n1. Choisissez le **niveau** (Facile ou Intermédiaire) en haut, puis cliquez sur **Commencer** : les questions s'enchaînent, arrêtez-vous quand vous voulez.\n2. Rédigez votre réponse dans le champ ci-dessous. **L'IA corrige et note votre production.**\n3. Vous avez **jusqu'à ${MAX_TENTATIVES} tentatives** par question pour parfaire votre réponse : c'est en la réécrivant, correction après correction, qu'on prend l'habitude de bien rédiger.\n4. Les questions que vous n'avez **jamais faites passent en premier**, puis celles à revoir : au fil des questions, vous passez par toutes les notions.\n5. Consultez la **synthèse du cours** ou les **définitions des mots clés** via les boutons dédiés.\n6. En niveau facile, dès que votre réponse obtient au moins ${NOTION_ACQUISE}/10, la **version intermédiaire** de la même notion vous est proposée.\n\n${questionsRepondues ? `${questionsReponduesPhrase(questionsRepondues, 'francais', [topic, topicLabel], classe, niveauLabel)}\n\n` : ''}${pairs.length > 0 ? `${pairs.length} exercice${pairs.length > 1 ? 's' : ''} disponible${pairs.length > 1 ? 's' : ''} pour cette sélection.` : 'Aucun exercice disponible pour cette sélection.'}`,
            }} />
            <div className="pl-11 mt-1 mb-2 flex flex-col gap-2">
              {hasSavedSession && (
                <button
                  onClick={() => startSession(true)}
                  disabled={!pairs.length || starting}
                  className="bg-amber-500 text-white rounded-xl px-5 py-2.5 text-sm font-semibold hover:bg-amber-600 active:bg-amber-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed w-fit"
                >
                  {starting ? 'Chargement…' : 'Reprendre la session en cours'}
                </button>
              )}
              <button
                onClick={() => startSession(false)}
                disabled={!pairs.length || starting}
                className={BTN_SERIE}
              >
                {starting ? 'Chargement…' : revision ? `🔁 Lancer la révision · ${pairs.length} question${pairs.length > 1 ? 's' : ''}` : `▶️ ${hasSavedSession ? 'Commencer une nouvelle session' : 'Commencer'}`}
              </button>
            </div>
          </>
        ) : (
          <>
            {messages.map((msg, i) => {
              if (msg.role === 'user' && /^\[[A-Z0-9+>]\]$/.test(msg.content.trim())) return null;
              return <ChatBubble key={i} msg={msg} />;
            })}
            {loading && !streamingText && <TypingIndicator />}
            {streamingText && <ChatBubble msg={{ role: 'assistant', content: streamingText }} isStreaming />}
            {phase === 'serie_fin' && !trialJustEnded && currentIndex + 1 < pairs.length && (
              <div className="pl-11 mt-1 mb-2"><button onClick={serieSuivante} className={BTN_SERIE}>▶️ Question suivante</button></div>
            )}
          </>
        )}
        {trialJustEnded && (
          <>
            <ChatBubble msg={{
              role: 'assistant',
              content: `Vous avez utilisé toutes vos questions d'essai gratuites en **Français**.\n\nSi vous avez besoin d'un peu plus d'essai, ou simplement pour nous faire une remarque sur le produit, contactez-nous à **contact@passcrpe.fr**.\n\nSinon, vous pouvez débloquer l'accès complet dès maintenant, ou revenir à l'écran principal.`,
            }} />
            <div className="pl-11 mt-1 mb-2 flex flex-wrap gap-2">
              <button
                onClick={() => setShowPaywallHere(true)}
                className="bg-indigo-600 text-white rounded-xl px-5 py-2.5 text-sm font-semibold hover:bg-indigo-700 active:bg-indigo-800 transition-all w-fit"
              >
                Débloquer l'accès complet
              </button>
              <button
                onClick={onBack}
                className="bg-white border border-gray-200 text-gray-700 rounded-xl px-5 py-2.5 text-sm font-semibold hover:bg-gray-50 transition-all w-fit"
              >
                Retour à l'accueil
              </button>
            </div>
          </>
        )}
        <div ref={bottomRef} />
        </div>
      </div>

      {showPaywallHere && (
        <PaywallModal
          questionsUsed={FREE_QUESTION_LIMIT}
          onUnlock={() => { setShowPaywallHere(false); onBack(); }}
          onClose={() => setShowPaywallHere(false)}
        />
      )}

      {!awaitingStart && !loading && !trialJustEnded && options.length > 0 && (
        <QuickReplies options={options} onSelect={send} />
      )}

      {/* Input : caché tant que la série n'est pas lancée (le texte d'introduction s'affiche en entier) */}
      {awaitingStart ? <div className="flex-shrink-0" style={{ paddingBottom: 'calc(env(safe-area-inset-bottom, 0px) + 96px)' }} /> : (
      <div className="px-4 pt-3 min-[1100px]:px-0 flex-shrink-0" style={{ paddingBottom: 'calc(env(safe-area-inset-bottom, 0px) + 96px)' }}>
        <div className="flex gap-2 items-end">
          <textarea
            ref={inputRef}
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={inputDisabled ? '' : 'Votre réponse…'}
            disabled={inputDisabled}
            rows={4}
            className="flex-1 resize-none bg-white border border-gray-200 rounded-xl px-3 py-2.5 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent disabled:opacity-50 transition-all"
          />
          <button
            onClick={() => send(input)}
            disabled={!input.trim() || inputDisabled}
            className="w-10 h-10 bg-indigo-600 text-white rounded-xl flex items-center justify-center hover:bg-indigo-700 active:bg-indigo-800 disabled:opacity-40 disabled:cursor-not-allowed transition-all flex-shrink-0"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// ModePickerView — choose Français session mode
// ---------------------------------------------------------------------------
const FRANCAIS_MODES = [
  {
    id: 'questions',
    label: 'Répondre aux questions',
    description: 'Questions issues de la base de données, filtrées par thématique et niveau',
    icon: ListChecks,
    colors: { bg: 'bg-indigo-100', icon: 'text-indigo-600' },
  },
];

function ModePickerView({ onSelect, onBack }) {
  return (
    <div className="flex-1 overflow-y-auto px-4 pt-6 pb-24">
      <button
        onClick={onBack}
        className="flex items-center gap-1.5 text-gray-500 text-sm mb-6 hover:text-gray-700 transition-colors"
      >
        <ChevronLeft className="w-4 h-4" />
        Retour
      </button>

      <div className="mb-6">
        <div className="w-12 h-12 rounded-xl bg-indigo-100 flex items-center justify-center mb-3">
          <MessageCircle className="w-6 h-6 text-indigo-600" />
        </div>
        <h1 className="text-2xl font-bold text-gray-900">Mode de session</h1>
        <p className="text-gray-500 text-sm mt-1">Comment souhaitez-vous travailler ?</p>
      </div>

      <div className="flex flex-col gap-3">
        {FRANCAIS_MODES.map((mode) => {
          const Icon = mode.icon;
          return (
            <button
              key={mode.id}
              onClick={() => onSelect(mode.id)}
              className="w-full bg-white rounded-2xl border border-gray-100 shadow-sm p-4 flex items-center gap-4 hover:shadow-md active:scale-[0.98] transition-all text-left"
            >
              <div className={`w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 ${mode.colors.bg}`}>
                <Icon className={`w-5 h-5 ${mode.colors.icon}`} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-gray-900 text-sm leading-tight">{mode.label}</p>
                <p className="text-xs text-gray-400 mt-0.5">{mode.description}</p>
              </div>
              <ChevronRight className="w-4 h-4 text-gray-300 flex-shrink-0" />
            </button>
          );
        })}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Onboarding — single page: prenom + concours + academie
// ---------------------------------------------------------------------------
const CONCOURS_LIST = [
  'Concours externe et externe spécial — Bac+3',
  'Concours externe et externe spécial — Bac+5',
  'Troisième concours',
  'Second concours interne et interne spécial (langues régionales)',
  'Concours interne exceptionnel',
  'Premier concours interne',
  "Concours spécifiques à l'académie de Mayotte",
];

const ACADEMIES_LIST = [
  'Je ne sais pas encore',
  'Aix-Marseille', 'Amiens', 'Besançon', 'Bordeaux', 'Caen',
  'Clermont-Ferrand', 'Créteil', 'Dijon', 'Grenoble', 'Guadeloupe',
  'Guyane', 'La Réunion', 'Lille', 'Limoges', 'Lyon',
  'Martinique', 'Mayotte', 'Montpellier', 'Nancy-Metz', 'Nantes',
  'Nice', 'Normandie', 'Orléans-Tours', 'Paris', 'Poitiers',
  'Reims', 'Rennes', 'Rouen', 'Strasbourg', 'Toulouse', 'Versailles',
];

// Informations demandées à l'inscription sur le site : un compte qui n'en a pas toutes (ex. inscription via le challenge)
// les complète à la connexion. Le téléphone, facultatif, n'est proposé qu'en même temps.
const PROFIL_REQUIS = ['prenom', 'nom', 'concours', 'academie', 'annee_examen', 'tentatives_crpe'];
const ANNEES_EXAMEN = ['2027', '2028', '2029', 'Je ne sais pas encore'];
const TENTATIVES_CRPE = [['0', 'Jamais, ce sera ma première fois'], ['1', '1 fois'], ['2', '2 fois'], ['3', '3 fois ou plus']];
const champVide = (v) => v === undefined || v === null || String(v).trim() === '';
// 3 domaines de l'épreuve écrite d'application (CRPE Bac + 3), parmi 4 : comme sur /quizapp et le tableau de bord du challenge
const CONCOURS_BAC3_APP = 'Concours externe et externe spécial — Bac+3';
// Concours aux épreuves du Bac + 3 (français, mathématiques et 3 domaines d'application parmi 4) : tous sauf l'externe Bac + 5
// et le premier concours interne. Les domaines sont demandés à l'inscription pour ces concours.
const CONCOURS_SANS_DOMAINES = ['Concours externe et externe spécial — Bac+5', 'Premier concours interne'];
const concoursAvecDomaines = (c) => !champVide(c) && !CONCOURS_SANS_DOMAINES.includes(c);
const DOMAINES_ECRIT_APP = [['hg', '🌍', 'Histoire-géographie et EMC'], ['sciences', '🔬', 'Sciences et technologie'], ['arts', '🎨', 'Arts'], ['lv', '🇬🇧', 'Langue vivante (anglais)']];
const domainesValidesApp = (d) => Array.isArray(d) && d.length === 3 && new Set(d).size === 3 && d.every(k => DOMAINES_ECRIT_APP.some(x => x[0] === k));
// Demandés aux Bac + 3 qui ne les ont pas, et à ceux sans concours (affichés s'ils choisissent le Bac + 3)
const domainesManquants = (meta = {}) => !domainesValidesApp(meta.domaines) && (champVide(meta.concours) || concoursAvecDomaines(meta.concours));
const champsManquants = (meta = {}) => [...PROFIL_REQUIS.filter(k => champVide(meta[k])), ...(domainesManquants(meta) ? ['domaines'] : [])];

function CompleterProfil({ meta = {}, onComplete }) {
  const [manque] = useState(() => [...champsManquants(meta), ...(champVide(meta.telephone) ? ['telephone'] : [])]);
  const [v, setV] = useState({
    prenom: meta.prenom || '', nom: meta.nom || '', academie: meta.academie || '', annee_examen: meta.annee_examen || '',
    concours: CONCOURS_LIST.includes(meta.concours) ? meta.concours : '',
    tentatives_crpe: champVide(meta.tentatives_crpe) ? '' : String(meta.tentatives_crpe), telephone: meta.telephone || '',
    domaines: domainesValidesApp(meta.domaines) ? meta.domaines : [],
  });
  const [envoi, setEnvoi] = useState(false);
  const maj = (k) => (e) => setV(x => ({ ...x, [k]: e.target.value }));
  const demande = (k) => manque.includes(k);
  const voirDomaines = demande('domaines') && concoursAvecDomaines(v.concours);
  const ok = PROFIL_REQUIS.every(k => !champVide(v[k])) && (!voirDomaines || domainesValidesApp(v.domaines));
  const basculerDomaine = (k) => setV(x => ({ ...x, domaines: x.domaines.includes(k) ? x.domaines.filter(d => d !== k) : x.domaines.length < 3 ? [...x.domaines, k] : x.domaines }));
  const input = 'w-full px-3 py-2 border border-gray-200 rounded-xl text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent bg-white';
  const label = 'block text-xs font-semibold text-gray-400 uppercase tracking-wide mb-1';
  const valider = async () => {
    if (!ok || envoi) return;
    setEnvoi(true);
    const { domaines, ...reste } = v;
    await onComplete({ ...reste, prenom: v.prenom.trim(), nom: v.nom.trim(), telephone: v.telephone.trim(), tentatives_crpe: Number(v.tentatives_crpe),
      ...(voirDomaines ? { domaines: DOMAINES_ECRIT_APP.map(x => x[0]).filter(k => domaines.includes(k)) } : {}) });
    setEnvoi(false);
  };
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-emerald-50 flex flex-col items-center justify-center px-5 py-6">
      <div className="w-full max-w-sm">
        <div className="flex items-center justify-center gap-3 mb-3">
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-md flex-shrink-0">
            <GraduationCap className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-gray-900 leading-tight">Complétez votre profil</h1>
            <p className="text-gray-500 text-xs">Encore quelques informations pour adapter votre préparation</p>
          </div>
        </div>
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 flex flex-col gap-4">
          {(demande('prenom') || demande('nom')) && (
            <div className="grid grid-cols-2 gap-3">
              <div><label className={label} htmlFor="cp-prenom">Prénom</label><input id="cp-prenom" className={input} value={v.prenom} onChange={maj('prenom')} autoComplete="given-name" /></div>
              <div><label className={label} htmlFor="cp-nom">Nom</label><input id="cp-nom" className={input} value={v.nom} onChange={maj('nom')} autoComplete="family-name" /></div>
            </div>
          )}
          {demande('concours') && (
            <div>
              <span className={label}>Concours préparé</span>
              <div className="flex flex-col gap-1">
                {CONCOURS_LIST.map(c => (
                  <button key={c} type="button" onClick={() => setV(x => ({ ...x, concours: c }))}
                    className={`py-1.5 px-3 rounded-xl border-2 text-xs font-medium text-left transition-all ${v.concours === c ? 'border-indigo-500 bg-indigo-50 text-indigo-700' : 'border-gray-100 bg-white text-gray-600 hover:border-gray-200'}`}>
                    {c}
                  </button>
                ))}
              </div>
            </div>
          )}
          {voirDomaines && (
            <div role="group" aria-labelledby="cp-domaines">
              <span id="cp-domaines" className={label}>Vos 3 domaines d'application ({v.domaines.length} / 3)</span>
              <p className="text-xs text-gray-500 mb-1.5">En plus du français et des mathématiques, choisissez 3 domaines parmi ces 4.</p>
              <div className="flex flex-col gap-1">
                {DOMAINES_ECRIT_APP.map(([k, e, lib]) => {
                  const on = v.domaines.includes(k), plein = !on && v.domaines.length >= 3;
                  return (
                    <button key={k} type="button" aria-pressed={on} disabled={plein} onClick={() => basculerDomaine(k)}
                      className={`py-1.5 px-3 rounded-xl border-2 text-xs font-medium text-left transition-all ${on ? 'border-indigo-500 bg-indigo-50 text-indigo-700' : plein ? 'border-gray-100 text-gray-300' : 'border-gray-100 bg-white text-gray-600 hover:border-gray-200'}`}>
                      {on ? '✓ ' : ''}{e} {lib}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
          {demande('academie') && (
            <div><label className={label} htmlFor="cp-academie">Académie</label>
              <select id="cp-academie" className={input} value={v.academie} onChange={maj('academie')}>
                <option value="">Choisir une académie…</option>
                {ACADEMIES_LIST.map(a => <option key={a} value={a}>{a}</option>)}
              </select></div>
          )}
          {demande('annee_examen') && (
            <div><label className={label} htmlFor="cp-annee">Année où vous passerez le CRPE</label>
              <select id="cp-annee" className={input} value={v.annee_examen} onChange={maj('annee_examen')}>
                <option value="">Choisir une année…</option>
                {ANNEES_EXAMEN.map(a => <option key={a} value={a}>{a}</option>)}
              </select></div>
          )}
          {demande('tentatives_crpe') && (
            <div><label className={label} htmlFor="cp-tentatives">Combien de fois avez-vous déjà passé le CRPE ?</label>
              <select id="cp-tentatives" className={input} value={v.tentatives_crpe} onChange={maj('tentatives_crpe')}>
                <option value="">Choisir…</option>
                {TENTATIVES_CRPE.map(([k, t]) => <option key={k} value={k}>{t}</option>)}
              </select></div>
          )}
          {demande('telephone') && (
            <div><label className={label} htmlFor="cp-tel">Téléphone (facultatif)</label>
              <input id="cp-tel" type="tel" inputMode="tel" autoComplete="tel" placeholder="06 12 34 56 78" className={input} value={v.telephone} onChange={maj('telephone')} /></div>
          )}
          <button onClick={valider} disabled={!ok || envoi}
            className="w-full bg-indigo-600 text-white py-2.5 rounded-xl font-semibold hover:bg-indigo-700 disabled:opacity-40 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2 text-sm">
            {envoi ? 'Enregistrement…' : <>Accéder à l'application <ChevronRight className="w-4 h-4" /></>}
          </button>
        </div>
      </div>
    </div>
  );
}

function Onboarding({ onComplete, initial = {} }) {
  const [prenom, setPrenom] = useState(initial.prenom || '');
  const [concours, setConcours] = useState(CONCOURS_LIST.includes(initial.concours) ? initial.concours : '');
  const [academie, setAcademie] = useState(initial.academie || '');

  const canSubmit = prenom.trim().length > 0 && concours !== '' && academie !== '';

  const handleSubmit = () => {
    if (!canSubmit) return;
    onComplete({ prenom: prenom.trim(), concours, academie });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-emerald-50 flex flex-col items-center justify-center px-5 py-4">
      <div className="w-full max-w-sm">
        <div className="flex items-center justify-center gap-3 mb-3">
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-md flex-shrink-0">
            <GraduationCap className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-gray-900 leading-tight">CRPE Tuteur IA</h1>
            <p className="text-gray-500 text-xs">Votre tuteur intelligent pour le concours</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
          <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wide mb-1">
            Votre prénom
          </label>
          <input
            type="text"
            value={prenom}
            onChange={(e) => setPrenom(e.target.value)}
            placeholder="Prénom…"
            autoFocus
            className="w-full px-3 py-2 border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all text-sm mb-4"
          />

          <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wide mb-1.5">
            Concours préparé
          </label>
          <div className="flex flex-col gap-1 mb-4">
            {CONCOURS_LIST.map((c) => (
              <button
                key={c}
                onClick={() => setConcours(c)}
                className={`py-1.5 px-3 rounded-xl border-2 text-xs font-medium text-left transition-all ${
                  concours === c
                    ? 'border-indigo-500 bg-indigo-50 text-indigo-700'
                    : 'border-gray-100 bg-white text-gray-600 hover:border-gray-200'
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wide mb-1">
            Académie
          </label>
          <select
            value={academie}
            onChange={(e) => setAcademie(e.target.value)}
            className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all bg-white mb-4"
          >
            <option value="">Choisir une académie…</option>
            {ACADEMIES_LIST.map((a) => (
              <option key={a} value={a}>{a}</option>
            ))}
          </select>

          <button
            onClick={handleSubmit}
            disabled={!canSubmit}
            className="w-full bg-indigo-600 text-white py-2.5 rounded-xl font-semibold hover:bg-indigo-700 active:bg-indigo-800 disabled:opacity-40 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2 text-sm"
          >
            Commencer <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// StatsView helpers
// ---------------------------------------------------------------------------
function NoteLineChart({ rows, classLabel, borderColor, hdrBg, labelColor }) {
  const W = 320, H = 190;
  const PAD = { top: 12, right: 15, bottom: 36, left: 32 };
  const iW = W - PAD.left - PAD.right;
  const iH = H - PAD.top - PAD.bottom;

  // Regrouper par jour (YYYY-MM-DD) et trier chronologiquement
  const byDay = {};
  for (const r of rows) {
    if (!r.created_at) continue;
    const day = r.created_at.slice(0, 10);
    if (!byDay[day]) byDay[day] = [];
    byDay[day].push(r);
  }
  const days = Object.keys(byDay).sort();
  const n = days.length;

  if (n === 0) return (
    <div className="bg-white rounded-2xl border-2 p-5 text-center text-sm text-gray-400" style={{ borderColor }}>
      Aucune donnée pour la classe de {classLabel}
    </div>
  );

  const avg = (arr) => arr.length ? arr.reduce((a, b) => a + b, 0) / arr.length : null;
  const dayAvg = (d, key) => avg(byDay[d].map(r => r[key]).filter(v => v != null));
  const dayGlobal = (d) => avg(byDay[d].map(r => {
    const ns = [r.note_ecriture, r.note_orthographe, r.note_crpe].filter(v => v != null);
    return ns.length ? ns.reduce((a, b) => a + b, 0) / ns.length : r.note_globale ?? null;
  }).filter(v => v != null));

  const LINES = [
    { key: 'globale',     label: 'Moyenne',     color: '#6366f1', get: d => dayGlobal(d) },
    { key: 'ecriture',    label: 'Écriture',    color: '#3b82f6', get: d => dayAvg(d, 'note_ecriture') },
    { key: 'orthographe', label: 'Orthographe', color: '#f43f5e', get: d => dayAvg(d, 'note_orthographe') },
    { key: 'crpe',        label: 'Niv. CRPE',   color: '#f59e0b', get: d => dayAvg(d, 'note_crpe') },
  ];

  const xPos = i => PAD.left + (n === 1 ? iW / 2 : (i / (n - 1)) * iW);
  const yPos = v => PAD.top + iH - (v / 10) * iH;
  const fmtDay = d => { const [, m, dd] = d.split('-'); return `${dd}/${m}`; };
  const step = n <= 7 ? 1 : Math.ceil(n / 7);
  const Y_TICKS = [0, 2, 4, 6, 8, 10];

  return (
    <div className="bg-white rounded-2xl overflow-hidden border-2" style={{ borderColor }}>
      {/* En-tête */}
      <div className={`flex items-center gap-2 px-4 py-2.5 ${hdrBg}`}>
        <span className={`text-sm font-bold ${labelColor}`}>Classe de {classLabel}</span>
        <span className="text-xs text-gray-400">{rows.length} réponse{rows.length !== 1 ? 's' : ''} · {n} jour{n !== 1 ? 's' : ''}</span>
      </div>
      <p className="text-[10px] text-gray-400 px-4 pt-1.5">Moyenne des notes par jour</p>
      {/* Légende */}
      <div className="flex flex-wrap gap-x-4 gap-y-1 px-4 pt-2.5 pb-0.5">
        {LINES.map(l => (
          <div key={l.key} className="flex items-center gap-1.5">
            <svg width="18" height="4"><line x1="0" y1="2" x2="18" y2="2" stroke={l.color} strokeWidth="2" strokeLinecap="round" /></svg>
            <span className="text-[10px] text-gray-500">{l.label}</span>
          </div>
        ))}
      </div>
      {/* SVG */}
      <div className="px-3 pb-2 pt-1">
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full" style={{ display: 'block' }}>
          {/* Grille Y + labels */}
          {Y_TICKS.map(v => (
            <g key={v}>
              <line x1={PAD.left} y1={yPos(v)} x2={W - PAD.right} y2={yPos(v)}
                stroke={v === 0 ? '#e5e7eb' : '#f3f4f6'} strokeWidth="1" />
              <text x={PAD.left - 4} y={yPos(v) + 3.5} fontSize="8" fill="#9ca3af" textAnchor="end">{v}</text>
            </g>
          ))}
          {/* Axe Y */}
          <line x1={PAD.left} y1={PAD.top} x2={PAD.left} y2={H - PAD.bottom} stroke="#e5e7eb" strokeWidth="1" />
          {/* Labels X (jours) */}
          {days.map((d, i) => (i % step === 0 || i === n - 1) && (
            <text key={d} x={xPos(i)} y={H - PAD.bottom + 11} fontSize="7.5" fill="#9ca3af" textAnchor="middle">
              {fmtDay(d)}
            </text>
          ))}
          {/* Label axe X */}
          <text x={PAD.left + iW / 2} y={H - 2} fontSize="8" fill="#9ca3af" textAnchor="middle">Jours</text>
          {/* Courbes */}
          {LINES.map(({ key, color, get }) => {
            const pts = days.map((d, i) => ({ i, v: get(d) }));
            // Segmenter pour gérer les valeurs nulles
            const segments = [];
            let seg = [];
            for (const p of pts) {
              if (p.v != null) { seg.push(p); }
              else if (seg.length) { segments.push(seg); seg = []; }
            }
            if (seg.length) segments.push(seg);
            if (!segments.length) return null;
            return (
              <g key={key}>
                {segments.map((s, si) => (
                  <polyline key={si}
                    points={s.map(p => `${xPos(p.i)},${yPos(p.v)}`).join(' ')}
                    fill="none" stroke={color} strokeWidth="2"
                    strokeLinejoin="round" strokeLinecap="round"
                  />
                ))}
                {pts.filter(p => p.v != null).map(p => (
                  <circle key={p.i} cx={xPos(p.i)} cy={yPos(p.v)} r="3" fill="white" stroke={color} strokeWidth="2" />
                ))}
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// StatsView — moyennes par classe / thématique / sous-catégorie / objectif
// ---------------------------------------------------------------------------
function StatsView() {
  const [rows, setRows]       = useState([]);
  const [loading, setLoading] = useState(true);
  const [view, setView]       = useState('tableau'); // 'tableau' | 'courbes'

  useEffect(() => {
    const userId = storage.get('crpe_user_id');
    if (!userId || !SUPABASE_URL || !SUPABASE_KEY) { setLoading(false); return; }
    const params = new URLSearchParams({
      user_id: `eq.${userId}`,
      select: 'classe,note_ecriture,note_orthographe,note_crpe,note_globale,created_at',
    });
    fetch(`${SUPABASE_URL}/rest/v1/reponses_utilisateurs_francais?${params}`, {
      headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${SUPABASE_KEY}` },
    })
      .then(r => r.json())
      .then(data => { if (Array.isArray(data)) setRows(data); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  const mean = (arr) => {
    const vals = arr.map(r => {
      const ns = [r.note_ecriture, r.note_orthographe, r.note_crpe].filter(v => v != null);
      if (ns.length) return ns.reduce((a, b) => a + b, 0) / ns.length;
      return r.note_globale ?? null;
    }).filter(v => v != null);
    return vals.length ? Math.round(vals.reduce((a, b) => a + b, 0) / vals.length * 10) / 10 : null;
  };

  const meanCat = (arr, key) => {
    const vals = arr.map(r => r[key]).filter(v => v != null);
    return vals.length ? Math.round(vals.reduce((a, b) => a + b, 0) / vals.length * 10) / 10 : null;
  };

  const fmt = (v) => v != null ? v.toFixed(1).replace('.', ',') : null;

  const scoreColor = (v) => v == null ? 'text-gray-400' : v >= 7 ? 'text-emerald-600' : v >= 5 ? 'text-amber-600' : 'text-red-500';

  const byClasse = {};
  rows.forEach(r => {
    const cl = r.classe || '—';
    if (!byClasse[cl]) byClasse[cl] = [];
    byClasse[cl].push(r);
  });

  const CLASS_ORDER = ['5e', '4e', '3e'];
  const classes = CLASS_ORDER.filter(c => byClasse[c])
    .concat(Object.keys(byClasse).filter(c => !CLASS_ORDER.includes(c)));

  const CLASS_STYLE = {
    '5e': { hdr: 'bg-emerald-100 border-emerald-200', text: 'text-emerald-700', badge: 'bg-emerald-600' },
    '4e': { hdr: 'bg-amber-100 border-amber-200',     text: 'text-amber-700',   badge: 'bg-amber-500'   },
    '3e': { hdr: 'bg-rose-100 border-rose-200',       text: 'text-rose-700',    badge: 'bg-rose-500'    },
  };
  const DEFAULT_CL_STYLE = { hdr: 'bg-gray-100 border-gray-200', text: 'text-gray-700', badge: 'bg-gray-500' };

  if (loading) return (
    <div className="flex-1 flex items-center justify-center">
      <Loader2 className="w-6 h-6 text-indigo-400 animate-spin" />
    </div>
  );

  if (!rows.length) return (
    <div className="flex-1 overflow-y-auto px-4 pt-6 pb-24">
      <h2 className="text-xl font-bold text-gray-900 mb-4">Statistiques</h2>
      <EmptyState icon={BarChart2} title="Aucune donnée" subtitle="Complétez des exercices pour voir vos statistiques ici." />
    </div>
  );

  const globalMean = mean(rows);

  const CHART_STYLE = {
    '5e': { borderColor: '#a7f3d0', hdrBg: 'bg-emerald-50', labelColor: 'text-emerald-700' },
    '4e': { borderColor: '#fcd34d', hdrBg: 'bg-amber-50',   labelColor: 'text-amber-700'   },
    '3e': { borderColor: '#fda4af', hdrBg: 'bg-rose-50',    labelColor: 'text-rose-700'    },
  };
  const DEFAULT_CHART_STYLE = { borderColor: '#e5e7eb', hdrBg: 'bg-gray-50', labelColor: 'text-gray-700' };

  return (
    <div className="flex-1 overflow-y-auto px-4 pt-6 pb-24">
      {/* Header */}
      <div className="flex items-center justify-between mb-1">
        <h2 className="text-xl font-bold text-gray-900">Statistiques</h2>
        {globalMean != null && (
          <span className={`text-sm font-bold px-3 py-1 rounded-full ${globalMean >= 7 ? 'bg-emerald-100 text-emerald-700' : globalMean >= 5 ? 'bg-amber-100 text-amber-700' : 'bg-red-100 text-red-600'}`}>
            Moy. {fmt(globalMean)}/10
          </span>
        )}
      </div>
      <p className="text-xs text-gray-400 mb-4">
        {rows.length} réponse{rows.length > 1 ? 's' : ''} · {classes.length} classe{classes.length > 1 ? 's' : ''}
      </p>

      {/* Toggle Tableau / Courbes */}
      <div className="flex gap-1 bg-gray-100 rounded-xl p-1 mb-5">
        {[['tableau', 'Tableau'], ['courbes', 'Courbes']].map(([v, label]) => (
          <button
            key={v}
            onClick={() => setView(v)}
            className={`flex-1 py-1.5 rounded-lg text-sm font-semibold transition-all ${view === v ? 'bg-white text-indigo-700 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Vue Tableau */}
      {view === 'tableau' && (
        <div className="flex flex-col gap-4">
          {classes.map(cl => {
            const clRows = byClasse[cl];
            const clMean = mean(clRows);
            const nQ     = clRows.length;
            const mE     = meanCat(clRows, 'note_ecriture');
            const mO     = meanCat(clRows, 'note_orthographe');
            const mC     = meanCat(clRows, 'note_crpe');
            const st     = CLASS_STYLE[cl] || DEFAULT_CL_STYLE;

            return (
              <div key={cl} className={`rounded-2xl border-2 ${st.hdr} overflow-hidden`}>
                <div className="flex items-center gap-3 px-4 py-3">
                  <div className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 ${st.badge}`}>
                    <span className="text-sm font-bold text-white">{cl}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className={`text-sm font-bold ${st.text}`}>Classe de {cl}</p>
                    <p className="text-xs text-gray-500">{nQ} réponse{nQ > 1 ? 's' : ''}</p>
                  </div>
                  {clMean != null && (
                    <div className="text-right flex-shrink-0">
                      <p className="text-[10px] text-gray-400 uppercase tracking-wide">Moyenne</p>
                      <p className={`text-lg font-bold leading-none ${scoreColor(clMean)}`}>
                        {fmt(clMean)}<span className="text-xs font-normal opacity-60">/10</span>
                      </p>
                    </div>
                  )}
                </div>
                <div className="grid grid-cols-3 divide-x divide-white/60 border-t border-white/60">
                  <div className="bg-blue-50/70 px-3 py-3 text-center">
                    <p className="text-[9px] font-semibold text-blue-400 uppercase tracking-wide mb-1">Écriture</p>
                    <p className={`text-base font-bold leading-none ${scoreColor(mE)}`}>
                      {mE != null ? <>{fmt(mE)}<span className="text-[10px] font-normal opacity-60">/10</span></> : <span className="text-sm text-gray-300">—</span>}
                    </p>
                  </div>
                  <div className="bg-rose-50/70 px-3 py-3 text-center">
                    <p className="text-[9px] font-semibold text-rose-400 uppercase tracking-wide mb-1">Orthographe</p>
                    <p className={`text-base font-bold leading-none ${scoreColor(mO)}`}>
                      {mO != null ? <>{fmt(mO)}<span className="text-[10px] font-normal opacity-60">/10</span></> : <span className="text-sm text-gray-300">—</span>}
                    </p>
                  </div>
                  <div className="bg-amber-50/70 px-3 py-3 text-center">
                    <p className="text-[9px] font-semibold text-amber-500 uppercase tracking-wide mb-1">Niv. CRPE</p>
                    <p className={`text-base font-bold leading-none ${scoreColor(mC)}`}>
                      {mC != null ? <>{fmt(mC)}<span className="text-[10px] font-normal opacity-60">/10</span></> : <span className="text-sm text-gray-300">—</span>}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Vue Courbes */}
      {view === 'courbes' && (
        <div className="flex flex-col gap-5">
          {classes.map(cl => {
            const cs = CHART_STYLE[cl] || DEFAULT_CHART_STYLE;
            return (
              <NoteLineChart
                key={cl}
                rows={byClasse[cl]}
                classLabel={cl}
                borderColor={cs.borderColor}
                hdrBg={cs.hdrBg}
                labelColor={cs.labelColor}
              />
            );
          })}
        </div>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// ProfileView
// ---------------------------------------------------------------------------
function ProfileView({ profile, authUser, onUpdateProfile, objectif, onModifierObjectif }) {
  const [editing, setEditing]   = useState(false);
  const [prenom, setPrenom]     = useState(profile?.prenom   || '');
  const [concours, setConcours] = useState(authUser?.user_metadata?.concours || profile?.concours || '');
  const [academie, setAcademie] = useState(profile?.academie || '');
  // 3 domaines de l'épreuve écrite d'application parmi 4 (Bac + 3 seulement), dans le compte (user_metadata.domaines)
  const domainesCompte = domainesValidesApp(authUser?.user_metadata?.domaines) ? authUser.user_metadata.domaines : [];
  const [domaines, setDomaines] = useState(domainesCompte);
  const [domainesAffiches, setDomainesAffiches] = useState(domainesCompte); // à jour dès l'enregistrement
  const bac3 = concoursAvecDomaines(concours);
  const basculerDomaine = (k) => setDomaines(x => x.includes(k) ? x.filter(d => d !== k) : x.length < 3 ? [...x, k] : x);
  const handleSave = () => {
    const ordonnes = DOMAINES_ECRIT_APP.map(x => x[0]).filter(k => domaines.includes(k));
    onUpdateProfile({ ...profile, prenom: prenom.trim(), concours, academie, ...(bac3 ? { domaines: ordonnes } : {}) });
    if (bac3) setDomainesAffiches(ordonnes);
    setEditing(false);
  };

  const initial = profile?.prenom?.[0]?.toUpperCase() || '?';
  // Type de concours préparé : celui du compte (à jour), sinon celui du profil gardé dans le navigateur
  const concoursComplet = authUser?.user_metadata?.concours || profile?.concours || '';

  return (
    <div className="flex-1 overflow-y-auto px-4 pt-6 pb-24">
      <h2 className="text-xl font-bold text-gray-900 mb-5">Mon compte</h2>

      {/* Avatar + email */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 mb-4 flex items-center gap-4">
        <div className="w-14 h-14 rounded-2xl bg-indigo-100 flex items-center justify-center flex-shrink-0">
          <span className="text-2xl font-bold text-indigo-600">{initial}</span>
        </div>
        <div className="flex-1 min-w-0">
          <p className="font-bold text-gray-900 text-lg truncate">{profile?.prenom}</p>
          <p className="text-sm text-gray-400 truncate">{authUser?.email}</p>
        </div>
      </div>

      {/* Mon objectif (nouvelle version) */}
      {onModifierObjectif && (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 mb-4 flex items-center justify-between gap-4">
          <div className="min-w-0">
            <h3 className="font-semibold text-gray-800 text-sm">Mon objectif</h3>
            <p className="text-sm text-gray-500 mt-1">
              {objectif ? `${objectif.pct} % du programme, ${objectif.jours} jour${objectif.jours > 1 ? 's' : ''} de travail par semaine` : 'Aucun objectif fixé'}
            </p>
          </div>
          <button onClick={onModifierObjectif} className="text-xs text-indigo-600 font-semibold hover:text-indigo-700 transition-colors flex-shrink-0">
            {objectif ? 'Modifier' : 'Fixer'}
          </button>
        </div>
      )}

      {/* Profil CRPE */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 mb-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-gray-800 text-sm">Profil CRPE</h3>
          {!editing ? (
            <button
              onClick={() => setEditing(true)}
              className="text-xs text-indigo-600 font-semibold hover:text-indigo-700 transition-colors"
            >
              Modifier
            </button>
          ) : (
            <div className="flex gap-3">
              <button
                onClick={() => { setEditing(false); setPrenom(profile?.prenom || ''); setConcours(authUser?.user_metadata?.concours || profile?.concours || ''); setAcademie(profile?.academie || ''); setDomaines(domainesAffiches); }}
                className="text-xs text-gray-400 font-medium hover:text-gray-600 transition-colors"
              >
                Annuler
              </button>
              <button
                onClick={handleSave}
                disabled={!prenom.trim() || !concours || !academie || (bac3 && domaines.length !== 3)}
                className="text-xs text-indigo-600 font-semibold hover:text-indigo-700 disabled:opacity-40 transition-colors"
              >
                Enregistrer
              </button>
            </div>
          )}
        </div>

        {editing ? (
          <div className="flex flex-col gap-4">
            <div>
              <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wide mb-1.5">Prénom</label>
              <input
                type="text"
                value={prenom}
                onChange={e => setPrenom(e.target.value)}
                className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wide mb-1.5">Concours</label>
              <div className="flex flex-col gap-1.5">
                {CONCOURS_LIST.map(c => (
                  <button key={c} onClick={() => setConcours(c)}
                    className={`py-2 px-3 rounded-xl border-2 text-xs font-medium text-left transition-all ${
                      concours === c ? 'border-indigo-500 bg-indigo-50 text-indigo-700' : 'border-gray-100 text-gray-600 hover:border-gray-200'
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wide mb-1.5">Académie</label>
              <select
                value={academie}
                onChange={e => setAcademie(e.target.value)}
                className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent bg-white"
              >
                <option value="">Choisir une académie…</option>
                {ACADEMIES_LIST.map(a => (
                  <option key={a} value={a}>{a}</option>
                ))}
              </select>
            </div>
            {bac3 && (
              <div role="group" aria-labelledby="profil-domaines">
                <span id="profil-domaines" className="block text-xs font-semibold text-gray-400 uppercase tracking-wide mb-1">Domaines d'application ({domaines.length} / 3)</span>
                <p className="text-xs text-gray-500 mb-1.5">En plus du français et des mathématiques, choisissez 3 domaines parmi ces 4.</p>
                <div className="grid grid-cols-2 gap-1.5">
                  {DOMAINES_ECRIT_APP.map(([k, e, lib]) => {
                    const on = domaines.includes(k), plein = !on && domaines.length >= 3;
                    return (
                      <button key={k} type="button" onClick={() => basculerDomaine(k)} disabled={plein} aria-pressed={on}
                        className={`py-2 px-3 rounded-xl border-2 text-xs font-medium text-left transition-all ${on ? 'border-indigo-500 bg-indigo-50 text-indigo-700' : plein ? 'border-gray-100 text-gray-300' : 'border-gray-100 text-gray-600 hover:border-gray-200'}`}>
                        {e} {lib}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="flex flex-col">
            <div className="flex items-center justify-between py-2.5 border-b border-gray-50">
              <span className="text-xs text-gray-400 font-medium">Prénom</span>
              <span className="text-sm font-semibold text-gray-800">{profile?.prenom}</span>
            </div>
            <div className="py-2.5 border-b border-gray-50">
              <span className="block text-xs text-gray-400 font-medium">Type de concours préparé</span>
              <span className="block mt-1 text-sm font-semibold text-gray-800 leading-snug">{concoursComplet || '—'}</span>
            </div>
            <div className={`flex items-center justify-between py-2.5 ${concoursAvecDomaines(concoursComplet) ? 'border-b border-gray-50' : ''}`}>
              <span className="text-xs text-gray-400 font-medium">Académie</span>
              <span className="text-sm font-semibold text-gray-800">{profile?.academie || '—'}</span>
            </div>
            {concoursAvecDomaines(concoursComplet) && (
              <div className="py-2.5">
                <span className="block text-xs text-gray-400 font-medium">Domaines d'application (3 parmi 4)</span>
                {domainesAffiches.length ? (
                  <span className="flex flex-wrap gap-1.5 mt-1.5">
                    {DOMAINES_ECRIT_APP.filter(([k]) => domainesAffiches.includes(k)).map(([k, e, lib]) => (
                      <span key={k} className="text-xs font-semibold text-indigo-700 bg-indigo-50 border border-indigo-100 rounded-full px-2.5 py-1">{e} {lib}</span>
                    ))}
                  </span>
                ) : <span className="block mt-1 text-sm text-gray-500">Non choisis : cliquez sur « Modifier » pour les choisir.</span>}
              </div>
            )}
          </div>
        )}
      </div>

      <MonAbonnement />

      {/* Un seul compte pour PassCRPE et QuizCRPE : la déconnexion vaut pour les deux.
          Sans session, App renvoie vers l'accueil du site. */}
      <button
        type="button"
        onClick={() => sbClient.auth.signOut()}
        className="w-full py-3 rounded-2xl border border-red-200 bg-white text-sm font-semibold text-red-600 hover:bg-red-50 transition-colors"
      >
        Se déconnecter
      </button>
      <p className="text-xs text-gray-400 text-center mt-2">Vous serez déconnecté de PassCRPE et du Quiz CRPE.</p>
    </div>
  );
}

// ---------------------------------------------------------------------------
// ---------------------------------------------------------------------------
// SupportView
// ---------------------------------------------------------------------------
const SUPPORT_CATEGORIES = [
  'Problème technique',
  'Question sur les exercices',
  'Question sur mon compte',
  'Problème de paiement',
  'Facturation',
  'Suggestion d\'amélioration',
  'Autre',
];

const SUPPORT_PRODUITS = [{ value: 'tuteur', label: 'Tuteur IA' }, { value: 'quiz', label: 'Quiz CRPE' }];

function SupportView({ authUser, onUnreadChange, preset }) {
  const [produit, setProduit]   = useState(preset?.produit || 'tuteur');
  const [category, setCategory] = useState(preset?.categorie || '');
  const [message, setMessage]   = useState('');
  const [sending, setSending]   = useState(false);
  const [sent, setSent]         = useState(false);
  const [error, setError]       = useState('');
  const [tickets, setTickets]   = useState([]);
  const [loadingTickets, setLoadingTickets] = useState(true);

  const prenom = authUser?.user_metadata?.prenom || '';
  const email  = authUser?.email || '';

  useEffect(() => {
    loadTickets();
  }, []);

  async function loadTickets() {
    setLoadingTickets(true);
    try {
      const { data } = await sbClient.from('support_tickets')
        .select('*, support_messages(id, author, body, created_at)')
        .order('created_at', { ascending: false });
      const list = (data || []).map(t => ({
        ...t,
        support_messages: [...(t.support_messages || [])].sort((a, b) => a.created_at.localeCompare(b.created_at)),
      }));
      setTickets(list);
      if (list.some(t => t.admin_reply && !t.user_seen_reply)) {
        await sbClient.rpc('support_mark_seen');
        onUnreadChange?.(0);
      }
    } catch {}
    setLoadingTickets(false);
  }

  // Réponse du candidat dans la conversation : la demande repasse « En attente »
  async function sendFollowup(ticketId, body) {
    const { error: err } = await sbClient.rpc('support_user_reply', { p_ticket: ticketId, p_body: body });
    if (err) return 'Une erreur est survenue. Réessayez.';
    await loadTickets();
    return null;
  }

  // Clôture par le candidat avec sa note de satisfaction (1 à 5)
  async function closeWithRating(ticketId, satisfaction) {
    const { error: err } = await sbClient.rpc('support_user_close', { p_ticket: ticketId, p_satisfaction: satisfaction });
    if (err) return 'Une erreur est survenue. Réessayez.';
    await loadTickets();
    return null;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!category || !message.trim()) { setError('Veuillez remplir tous les champs.'); return; }
    setSending(true); setError('');
    const { error: err } = await sbClient.from('support_tickets').insert({
      user_id: authUser.id,
      user_email: email,
      user_prenom: prenom,
      category,
      produit,
      message: message.trim(),
    });
    if (err) { setError('Une erreur est survenue. Réessayez.'); setSending(false); return; }
    setSent(true); setSending(false);
    setCategory(''); setMessage('');
    loadTickets();
  }

  const statusLabel = { open: 'En attente', answered: 'Répondu', closed: 'Clôturé' };
  const statusColor = { open: 'bg-amber-50 text-amber-700', answered: 'bg-emerald-50 text-emerald-700', closed: 'bg-gray-100 text-gray-500' };

  return (
    <div className="flex-1 overflow-y-auto px-4 pt-6 pb-24">
      <div className="max-w-lg mx-auto">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-indigo-50 flex items-center justify-center">
            <HelpCircle className="w-5 h-5 text-indigo-600" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-gray-900">Support</h1>
            <p className="text-xs text-gray-400">Une question ? On vous répond.</p>
          </div>
        </div>

        {preset?.produit === 'quiz' && (
          <a href="/quizapp" className="inline-block mb-4 text-sm font-semibold text-indigo-600 hover:underline">← Retour au Quiz CRPE</a>
        )}

        {/* Form */}
        <div className="bg-white border border-gray-100 rounded-2xl p-5 mb-6 shadow-sm">
          <h2 className="text-sm font-700 text-gray-700 mb-4 font-semibold">Envoyer un message</h2>
          {sent ? (
            <div className="flex flex-col items-center gap-3 py-6 text-center">
              <CheckCircle2 className="w-10 h-10 text-emerald-500" />
              <p className="font-semibold text-gray-800">Message envoyé !</p>
              <p className="text-sm text-gray-500">Nous vous répondrons ici, dans « Vos messages », sous 24–48h.</p>
              <button onClick={() => setSent(false)} className="mt-2 text-sm text-indigo-600 font-semibold">
                Envoyer un autre message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1.5">Votre demande concerne</label>
                <div className="grid grid-cols-2 gap-2">
                  {SUPPORT_PRODUITS.map(p => (
                    <button
                      key={p.value}
                      type="button"
                      onClick={() => setProduit(p.value)}
                      className={`py-2.5 rounded-xl border text-sm font-semibold transition-colors ${produit === p.value ? 'border-indigo-500 bg-indigo-50 text-indigo-700' : 'border-gray-200 text-gray-600 hover:bg-gray-50'}`}
                    >
                      {p.label}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1.5">Catégorie</label>
                <select
                  value={category}
                  onChange={e => setCategory(e.target.value)}
                  className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm text-gray-800 bg-gray-50 focus:outline-none focus:border-indigo-400"
                >
                  <option value="">Choisir une catégorie…</option>
                  {SUPPORT_CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1.5">Message</label>
                <textarea
                  value={message}
                  onChange={e => setMessage(e.target.value)}
                  rows={5}
                  placeholder="Décrivez votre question ou problème…"
                  className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm text-gray-800 bg-gray-50 focus:outline-none focus:border-indigo-400 resize-none"
                />
              </div>
              {error && <p className="text-xs text-red-500">{error}</p>}
              <button
                type="submit"
                disabled={sending}
                className="flex items-center justify-center gap-2 bg-indigo-600 text-white text-sm font-semibold py-3 rounded-xl hover:bg-indigo-700 transition-colors disabled:opacity-50"
              >
                {sending ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                {sending ? 'Envoi…' : 'Envoyer'}
              </button>
            </form>
          )}
        </div>

        {/* Ticket history */}
        {!loadingTickets && tickets.length > 0 && (
          <div>
            <h2 className="text-sm font-semibold text-gray-500 mb-3">Vos messages</h2>
            <div className="flex flex-col gap-3">
              {tickets.map(t => (
                <SupportTicketCard
                  key={t.id}
                  ticket={t}
                  statusLabel={statusLabel}
                  statusColor={statusColor}
                  onReply={sendFollowup}
                  onClose={closeWithRating}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

const SATISFACTION_LEVELS = [
  { value: 1, emoji: '😞', label: 'Pas du tout satisfait' },
  { value: 2, emoji: '🙁', label: 'Peu satisfait' },
  { value: 3, emoji: '😐', label: 'Moyennement satisfait' },
  { value: 4, emoji: '🙂', label: 'Satisfait' },
  { value: 5, emoji: '😍', label: 'Très satisfait' },
];

// Une demande de support : conversation, réponse du candidat, clôture et note de satisfaction
function SupportTicketCard({ ticket: t, statusLabel, statusColor, onReply, onClose }) {
  const [reply, setReply]       = useState('');
  const [rating, setRating]     = useState(0);
  const [closing, setClosing]   = useState(false);
  const [busy, setBusy]         = useState(false);
  const [error, setError]       = useState('');

  const messages    = t.support_messages || [];
  const hasAnswer   = messages.some(m => m.author === 'admin');
  const isClosed    = t.status === 'closed';
  const canRate     = hasAnswer && !t.satisfaction;
  const showRating  = canRate && (closing || isClosed);
  const rated       = SATISFACTION_LEVELS.find(l => l.value === t.satisfaction);

  async function handleReply(e) {
    e.preventDefault();
    if (!reply.trim()) return;
    setBusy(true); setError('');
    const err = await onReply(t.id, reply.trim());
    setBusy(false);
    if (err) setError(err); else setReply('');
  }

  async function handleRate() {
    if (!rating) { setError('Choisissez une note.'); return; }
    setBusy(true); setError('');
    const err = await onClose(t.id, rating);
    setBusy(false);
    if (err) setError(err); else setClosing(false);
  }

  return (
    <div className="bg-white border border-gray-100 rounded-2xl p-4 shadow-sm">
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs font-semibold text-gray-500">{t.produit === 'quiz' ? 'Quiz CRPE · ' : t.produit === 'tuteur' ? 'Tuteur IA · ' : ''}{t.category}</span>
        <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${statusColor[t.status]}`}>
          {statusLabel[t.status]}
        </span>
      </div>
      <p className="text-sm text-gray-700 leading-relaxed whitespace-pre-line">{t.message}</p>
      <p className="text-xs text-gray-300 mt-2">{new Date(t.created_at).toLocaleDateString('fr-FR')}</p>

      {messages.map(m => (
        <div key={m.id} className={`mt-3 pt-3 border-t border-gray-100 ${m.author === 'admin' ? '' : 'pl-3 border-l-2 border-l-gray-200'}`}>
          <p className={`text-xs font-semibold mb-1 ${m.author === 'admin' ? 'text-indigo-600' : 'text-gray-500'}`}>
            {m.author === 'admin' ? 'Réponse PassCRPE' : 'Vous'}
          </p>
          <p className="text-sm text-gray-700 leading-relaxed whitespace-pre-line">{m.body}</p>
          <p className="text-xs text-gray-300 mt-1">{new Date(m.created_at).toLocaleDateString('fr-FR')}</p>
        </div>
      ))}

      {/* Répondre (tant que la demande n'est pas clôturée) */}
      {!isClosed && !closing && (
        <form onSubmit={handleReply} className="mt-3 pt-3 border-t border-gray-100 flex flex-col gap-2">
          <textarea
            value={reply}
            onChange={e => setReply(e.target.value)}
            rows={2}
            placeholder={hasAnswer ? 'Répondre à PassCRPE…' : 'Ajouter une précision…'}
            className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm text-gray-800 bg-gray-50 focus:outline-none focus:border-indigo-400 resize-none"
          />
          <div className="flex items-center gap-2 flex-wrap">
            <button
              type="submit"
              disabled={busy || !reply.trim()}
              className="flex items-center gap-1.5 bg-indigo-600 text-white text-xs font-semibold px-3 py-2 rounded-lg hover:bg-indigo-700 transition-colors disabled:opacity-50"
            >
              <Send className="w-3.5 h-3.5" /> Répondre
            </button>
            {hasAnswer && (
              <button
                type="button"
                onClick={() => { setClosing(true); setError(''); }}
                className="flex items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-lg border border-gray-200 text-gray-600 hover:border-emerald-400 hover:text-emerald-700 transition-colors"
              >
                <CheckCircle2 className="w-3.5 h-3.5" /> Ma question est résolue
              </button>
            )}
          </div>
        </form>
      )}

      {/* Note de satisfaction : à la clôture, ou après une clôture par PassCRPE */}
      {showRating && (
        <div className="mt-3 pt-3 border-t border-gray-100">
          <p className="text-sm font-semibold text-gray-800 mb-2">
            {isClosed ? 'Cette demande est clôturée. Êtes-vous satisfait de la réponse ?' : 'Avant de clôturer, êtes-vous satisfait de la réponse ?'}
          </p>
          <div className="flex gap-1.5 mb-2">
            {SATISFACTION_LEVELS.map(l => (
              <button
                key={l.value}
                type="button"
                title={l.label}
                aria-label={l.label}
                onClick={() => setRating(l.value)}
                className={`flex-1 text-2xl py-1.5 rounded-xl border transition-colors ${rating === l.value ? 'border-indigo-500 bg-indigo-50' : 'border-gray-200 hover:bg-gray-50'}`}
              >
                {l.emoji}
              </button>
            ))}
          </div>
          {rating > 0 && <p className="text-xs text-gray-500 mb-2">{SATISFACTION_LEVELS[rating - 1].label}</p>}
          <div className="flex gap-2">
            <button
              type="button"
              onClick={handleRate}
              disabled={busy || !rating}
              className="bg-indigo-600 text-white text-xs font-semibold px-3 py-2 rounded-lg hover:bg-indigo-700 transition-colors disabled:opacity-50"
            >
              {isClosed ? 'Envoyer ma note' : 'Clôturer la demande'}
            </button>
            {!isClosed && (
              <button type="button" onClick={() => { setClosing(false); setRating(0); }} className="text-xs font-semibold px-3 py-2 text-gray-500">
                Annuler
              </button>
            )}
          </div>
        </div>
      )}

      {rated && (
        <p className="mt-3 pt-3 border-t border-gray-100 text-xs text-gray-500">
          Votre avis : {rated.emoji} {rated.label}. Merci !
        </p>
      )}

      {error && <p className="text-xs text-red-500 mt-2">{error}</p>}
    </div>
  );
}

// ---------------------------------------------------------------------------
// En-tête et pied de page du site (même structure que /quizapp et /espace)

// ---------------------------------------------------------------------------
// Deux versions de l'app pendant la refonte : /app (ancienne navigation à 10 onglets) et /nouvelle-app
// (4 onglets + Compte). Le bouton de bascule n'apparaît que pour qui a déjà ouvert /nouvelle-app dans ce navigateur.
// À supprimer avec AncienneBottomNav et AncienneSideNav quand la nouvelle version remplacera l'ancienne.
// ---------------------------------------------------------------------------
const NOUVELLE_APP = window.location.pathname.replace(/\/+$/, '') === '/nouvelle-app';
const CLE_COMPARER = 'passcrpe_comparer_versions';
if (NOUVELLE_APP) { try { localStorage.setItem(CLE_COMPARER, '1'); } catch { /* navigation privée */ } }
function BasculeVersion() {
  let visible = NOUVELLE_APP;
  try { visible = visible || localStorage.getItem(CLE_COMPARER) === '1'; } catch { /* rien */ }
  if (!visible) return null;
  return (
    <a href={NOUVELLE_APP ? '/app' : '/nouvelle-app'}
      className="fixed z-50 right-3 bottom-[84px] min-[1100px]:bottom-5 min-[1100px]:right-5 inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-gray-900 text-white text-[13px] font-extrabold no-underline shadow-[0_10px_24px_-8px_rgba(0,0,0,.5)] hover:bg-gray-700">
      {NOUVELLE_APP ? '← Ancienne version' : 'Nouvelle version →'}
    </a>
  );
}

function AncienneBottomNav({ active, onChange, unreadSupport = 0 }) {
  const tabs = [
    { id: 'parcours', label: 'Parcours',  icon: ListChecks    },
    { id: 'seances', label: 'Séances',    icon: Timer         },
    { id: 'epreuves', label: 'Épreuves',  icon: ClipboardList },
    { id: 'notions', label: 'Notions',    icon: CheckCircle2  },
    { id: 'revision', label: 'Révision',  icon: Repeat        },
    { id: 'chat',    label: 'Reprendre',  icon: RotateCcw     },
    { id: 'history', label: 'Historique', icon: BookOpen      },
    { id: 'stats',   label: 'Stats',      icon: BarChart2     },
    { id: 'support', label: 'Support',    icon: HelpCircle    },
    { id: 'profile', label: 'Profil',     icon: User          },
  ];
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 z-40 min-[1100px]:hidden">
      <div className="flex max-w-3xl mx-auto overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {tabs.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => onChange(id)}
            className={`flex-1 min-w-[64px] flex flex-col items-center gap-1 py-3 text-xs font-medium transition-all ${
              active === id ? 'text-indigo-600' : 'text-gray-400 hover:text-gray-600'
            }`}
          >
            <div className="relative">
              <Icon className={`w-5 h-5 ${active === id ? 'stroke-[2.5]' : ''}`} />
              {id === 'support' && unreadSupport > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-red-500 rounded-full border border-white" />
              )}
            </div>
            {label}
            {active === id && <div className="w-1 h-1 rounded-full bg-indigo-600" />}
          </button>
        ))}
      </div>
    </nav>
  );
}

function AncienneSideNav({ active, onChange, unreadSupport = 0, authUser, profile }) {
  const tabs = [
    { id: 'parcours', label: 'Mon parcours', icon: ListChecks },
    { id: 'seances', label: 'Séances',      icon: Timer },
    { id: 'epreuves', label: 'Épreuves',    icon: ClipboardList },
    { id: 'notions', label: 'Notions acquises', icon: CheckCircle2 },
    { id: 'revision', label: 'Révision',    icon: Repeat },
    { id: 'chat',    label: 'Reprendre',  icon: RotateCcw  },
    { id: 'history', label: 'Historique', icon: BookOpen   },
    { id: 'stats',   label: 'Mes stats',  icon: BarChart2  },
    { id: 'support', label: 'Support',    icon: HelpCircle },
    { id: 'profile', label: 'Profil',     icon: User       },
  ];
  const m = authUser?.user_metadata || {};
  const nom = `${profile?.prenom || m.prenom || ''} ${profile?.nom || m.nom || ''}`.trim() || authUser?.email || '';
  return (
    <nav
      aria-label="Navigation de PassCRPE"
      className="hidden min-[1100px]:flex fixed top-0 left-0 bottom-0 w-[232px] z-40 flex-col gap-1 bg-white border-r border-gray-100 px-3 pt-[18px]"
    >
      <a href="/app" className="flex items-center gap-3 px-2 pt-1 pb-[22px] no-underline">
        <span className="w-[42px] h-[42px] rounded-xl grid place-items-center text-white bg-gradient-to-br from-indigo-600 to-indigo-400 shadow-[0_6px_16px_-6px_rgba(79,70,229,.7)]">
          <GraduationCap className="w-[22px] h-[22px]" />
        </span>
        <span>
          <b className="block text-base font-extrabold text-gray-900">PassCRPE</b>
          <small className="block text-xs font-semibold text-gray-500">Tuteur IA</small>
        </span>
      </a>
      {tabs.map(({ id, label, icon: Icon }) => {
        const on = active === id;
        return (
          <button
            key={id}
            onClick={() => onChange(id)}
            aria-current={on ? 'page' : undefined}
            className={`flex items-center gap-3 px-3.5 py-[11px] rounded-xl text-[15px] font-semibold text-left transition-colors ${
              on
                ? 'bg-indigo-600 text-white shadow-[0_8px_18px_-8px_rgba(79,70,229,.8)] hover:bg-indigo-700'
                : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
            }`}
          >
            <span className="relative">
              <Icon className={`w-5 h-5 ${on ? 'stroke-[2.5]' : ''}`} />
              {id === 'support' && unreadSupport > 0 && (
                <span className="absolute -top-0.5 -right-1 w-2 h-2 bg-red-500 rounded-full border-[1.5px] border-white" />
              )}
            </span>
            {label}
          </button>
        );
      })}
      {authUser && (
        <div className="mt-auto border-t border-gray-100 px-2 pt-3.5 pb-4">
          <div className="flex items-center gap-2.5">
            <span className="w-10 h-10 rounded-full grid place-items-center bg-indigo-50 text-indigo-700 font-black text-base flex-shrink-0">
              {(nom[0] || '?').toUpperCase()}
            </span>
            <span className="min-w-0">
              <strong className="block text-sm text-gray-900 truncate">{nom}</strong>
              <small className="block text-xs font-bold text-indigo-700 truncate">
                {profile?.concours || 'Candidat(e)'}
              </small>
            </span>
          </div>
          <div className="flex gap-1.5 mt-2.5">
            <a href="/espace" className="flex-1 text-center whitespace-nowrap py-[7px] px-0.5 rounded-lg border border-gray-200 text-[11.5px] font-bold text-gray-600 no-underline hover:border-indigo-600 hover:text-indigo-700">🏠 Mon espace</a>
            <a href="/quizapp" className="flex-1 text-center whitespace-nowrap py-[7px] px-0.5 rounded-lg border border-gray-200 text-[11.5px] font-bold text-gray-600 no-underline hover:border-indigo-600 hover:text-indigo-700">🎯 Quiz CRPE</a>
          </div>
        </div>
      )}
    </nav>
  );
}

// ---------------------------------------------------------------------------
// Fonctions des menus du site, appelées par les attributs onclick du HTML repris du gabarit
if (typeof window !== 'undefined' && !window.toggleMobileMenu) {
  window.toggleMobileMenu = (btn) => {
    const nav = btn.closest('.site-nav');
    const open = nav.classList.toggle('menu-open');
    btn.setAttribute('aria-expanded', open);
    btn.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
  };
  window.toggleNavDropdown = (btn) => {
    const dd = btn.parentElement;
    btn.setAttribute('aria-expanded', dd.classList.toggle('open'));
  };
  window.toggleNavSub = (btn) => {
    btn.setAttribute('aria-expanded', btn.getAttribute('aria-expanded') !== 'true');
  };
  document.addEventListener('click', (e) => {
    document.querySelectorAll('.nav-dropdown.open').forEach((dd) => {
      if (!dd.contains(e.target)) { dd.classList.remove('open'); dd.querySelector('.nav-dropdown-toggle')?.setAttribute('aria-expanded', 'false'); }
    });
    document.querySelectorAll('.nav-compte.open').forEach((c) => {
      if (!c.contains(e.target)) { c.classList.remove('open'); c.querySelector('.nav-compte-btn')?.setAttribute('aria-expanded', 'false'); }
    });
  });
}

function useSiteChromeStyles() {
  useEffect(() => {
    if (document.getElementById('site-chrome-css')) return;
    const style = document.createElement('style');
    style.id = 'site-chrome-css';
    style.textContent = SITE_CHROME_CSS;
    document.head.appendChild(style);
  }, []);
}

const escHtml = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

function SiteHeader({ authUser, profile, onSupport }) {
  useSiteChromeStyles();
  const ref = useRef(null);
  useEffect(() => {
    const nav = ref.current?.querySelector('.site-nav');
    const actions = nav?.querySelector('.nav-actions');
    if (!actions) return;
    actions.querySelector('.nav-compte')?.remove();
    if (!authUser) { nav.classList.remove('connecte'); return; }
    const m = authUser.user_metadata || {};
    const nom = `${profile?.prenom || m.prenom || ''} ${profile?.nom || m.nom || ''}`.trim() || authUser.email;
    const el = document.createElement('div');
    el.className = 'nav-compte';
    el.innerHTML = `<button type="button" class="nav-compte-btn" aria-haspopup="true" aria-expanded="false"><span class="av">${escHtml((nom[0] || '?').toUpperCase())}</span><span class="nom">${escHtml(nom)}</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></button>`
      + '<div class="nav-compte-menu" role="menu"><a href="/espace" role="menuitem">🏠 Mon espace</a><a href="/app" role="menuitem">🤖 PassCRPE</a><a href="/quizapp" role="menuitem">🎯 Le Quiz CRPE</a></div>';
    actions.insertBefore(el, actions.querySelector('.nav-burger'));
    nav.classList.add('connecte');
    const btn = el.querySelector('.nav-compte-btn');
    btn.addEventListener('click', (e) => { e.stopPropagation(); btn.setAttribute('aria-expanded', el.classList.toggle('open')); });
  }, [authUser, profile?.prenom, profile?.nom]);
  // Bouton Support de l'en-tête : ouvre l'onglet Support sans recharger la page
  useEffect(() => {
    const a = ref.current?.querySelector('.nav-support');
    if (!a) return;
    const go = (e) => { e.preventDefault(); onSupport?.(); };
    a.addEventListener('click', go);
    return () => a.removeEventListener('click', go);
  }, [onSupport]);
  // Sur ordinateur, le menu de gauche (SideNav) remplace l'en-tête
  return <div ref={ref} className="flex-shrink-0 min-[1100px]:hidden" dangerouslySetInnerHTML={{ __html: APP_NAV_HTML }} />;
}

// Navigation : onglets (Accueil, Exercices, Quiz, Examens blancs, Réviser mes erreurs, Mes progrès) + Compte. Chaque onglet regroupe des écrans
// existants, affichés en sous-onglets (SousOnglets). activeTab garde l'identifiant de l'écran (parcours, stats…).
// ---------------------------------------------------------------------------
const SECTIONS_APP = [
  { id: 'accueil',   label: 'Accueil',       icon: Home,       ecrans: ['accueil'] },
  // Parcours guidé et séances de 20 min : plus dans le menu, ouverts depuis l'accueil
  { id: 'entrainer', label: 'Exercices',     icon: PenLine,    ecrans: ['exercice', 'parcours', 'seances', 'chat'] },
  { id: 'quiz',      label: 'Quiz',          icon: Target,     ecrans: ['quiz'] },
  { id: 'examens',   label: 'Examens blancs', court: 'Examens', icon: ClipboardList, ecrans: ['epreuves'] },
  { id: 'arevoir',   label: 'Réviser mes erreurs', court: 'Mes erreurs', icon: Repeat, ecrans: ['erreurs_quiz', 'revision'] },
  { id: 'progres',   label: 'Mes progrès',   icon: TrendingUp, ecrans: ['stats', 'notions', 'history'] },
  { id: 'compte',    label: 'Compte',        icon: User,       ecrans: ['profile', 'support'] },
];
const SOUS_ONGLETS = {
  // Réviser mes erreurs : les erreurs du quiz, ou les exercices déjà faits (à refaire)
  arevoir: [
    { id: 'erreurs_quiz', label: 'Erreurs du quiz' },
    { id: 'revision',     label: 'Exercices' },
  ],
  progres: [
    { id: 'stats',   label: "Vue d'ensemble" },
    { id: 'notions', label: 'Notions' },
    { id: 'history', label: 'Historique' },
  ],
  compte: [
    { id: 'profile', label: 'Mon profil' },
    { id: 'support', label: 'Aide et support' },
  ],
};
const ECRANS_APP = SECTIONS_APP.flatMap(x => x.ecrans);
const sectionDe = (ecran) => SECTIONS_APP.find(x => x.ecrans.includes(ecran))?.id || 'accueil';

function SousOnglets({ section, actif, onChange, unreadSupport = 0 }) {
  const liste = SOUS_ONGLETS[section];
  if (!liste) return null;
  return (
    <div className="flex-shrink-0 px-4 pt-4 min-[1100px]:pt-2">
      <div role="tablist" className="flex gap-1.5 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {liste.map(({ id, label }) => {
          const on = actif === id;
          return (
            <button key={id} role="tab" aria-selected={on} onClick={() => onChange(id)}
              className={`relative whitespace-nowrap px-4 py-2 rounded-full text-sm font-bold border transition-colors ${
                on ? 'bg-indigo-600 border-indigo-600 text-white' : 'bg-white border-gray-200 text-gray-600 hover:border-indigo-300 hover:text-indigo-700'}`}>
              {label}
              {id === 'support' && unreadSupport > 0 && <span className="absolute top-1 right-1.5 w-2 h-2 bg-red-500 rounded-full border border-white" />}
            </button>
          );
        })}
      </div>
    </div>
  );
}

// BottomNav (mobile) : les 4 onglets + Compte
function BottomNav({ active, onChange, unreadSupport = 0 }) {
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 z-40 min-[1100px]:hidden" style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}>
      <div className="flex max-w-3xl mx-auto">
        {SECTIONS_APP.map(({ id, label, court, icon: Icon }) => (
          <button
            key={id}
            onClick={() => onChange(id)}
            aria-current={active === id ? 'page' : undefined}
            className={`flex-1 min-w-0 flex flex-col items-center gap-1 py-2.5 text-[11px] font-semibold transition-colors ${
              active === id ? 'text-indigo-600' : 'text-gray-400 hover:text-gray-600'
            }`}
          >
            <div className="relative">
              <Icon className={`w-[22px] h-[22px] ${active === id ? 'stroke-[2.5]' : ''}`} />
              {id === 'compte' && unreadSupport > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-red-500 rounded-full border border-white" />
              )}
            </div>
            <span className="truncate max-w-full">{court || label}</span>
          </button>
        ))}
      </div>
    </nav>
  );
}

// ---------------------------------------------------------------------------
// ---------------------------------------------------------------------------
// Série de jours : un jour compte dès qu'on a travaillé (au moins un exercice du tuteur ou une question du quiz) ;
// atteindre l'objectif du jour est mis en avant (🔥) sans être obligatoire. Une simple connexion est affichée mais ne compte pas.
// Enregistrée dans serie_jours (une ligne par jour, heure de Paris, créée dès la connexion), objectif du jour figé à la connexion.
// La série suit les jours de travail choisis (objectif.jours par semaine) : les autres jours de la semaine sont des jours
// de repos qui ne la cassent pas ; en plus, un joker par semaine sauve un jour manqué. Le jour en cours ne la casse jamais.
// ---------------------------------------------------------------------------
const jourParis = (d = new Date()) => new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Paris' }).format(d);
const jourDecale = (jour, n) => { const d = new Date(`${jour}T12:00:00Z`); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
const lundiDe = (jour) => { const d = new Date(`${jour}T12:00:00Z`); return jourDecale(jour, -((d.getUTCDay() + 6) % 7)); };
const SERIE_JOKERS_SEMAINE = 1;
// Série qui se termine le jour fin : { n, etats: { jour: 'atteint' | 'repos' | 'joker' } }
function serieJusquA(atteints, fin, joursSemaine, aujourdhui) {
  const repos = Math.max(0, 7 - (joursSemaine || 5));
  const manques = {}, jokers = {}, etats = {};
  let n = 0, j = fin;
  const premier = [...atteints].sort()[0];
  if (!premier) return { n: 0, etats };
  for (let k = 0; k < 800 && j >= premier; k++, j = jourDecale(j, -1)) {
    if (atteints.has(j)) { n++; etats[j] = 'atteint'; continue; }
    if (j === aujourdhui) continue; // journée en cours
    const sem = lundiDe(j);
    manques[sem] = (manques[sem] || 0) + 1;
    if (manques[sem] <= repos) { etats[j] = 'repos'; continue; }
    if ((jokers[sem] || 0) < SERIE_JOKERS_SEMAINE) { jokers[sem] = (jokers[sem] || 0) + 1; etats[j] = 'joker'; continue; }
    break;
  }
  return { n, etats, jokers };
}
const jourTravaille = l => !!l.atteint || (l.exercices || 0) + (l.questions || 0) > 0;
function calculerSerie(lignes, joursSemaine) {
  const auj = jourParis();
  const atteints = new Set(lignes.filter(jourTravaille).map(l => l.jour)); // jours qui comptent : travail fait
  const objectifs = new Set(lignes.filter(l => l.atteint).map(l => l.jour));
  const connectes = new Set(lignes.map(l => l.jour));
  const cur = serieJusquA(atteints, auj, joursSemaine, auj);
  let record = cur.n;
  for (const j of atteints) { if (j < auj && !atteints.has(jourDecale(j, 1))) record = Math.max(record, serieJusquA(atteints, j, joursSemaine, auj).n); }
  const lundi = lundiDe(auj);
  const semaine = Array.from({ length: 7 }, (_, i) => {
    const j = jourDecale(lundi, i);
    const etat = objectifs.has(j) ? 'atteint' : atteints.has(j) ? 'travaille' : j === auj ? 'aujourdhui' : j > auj ? 'avenir' : cur.etats[j] || 'manque';
    return { jour: j, etat, connecte: connectes.has(j) };
  });
  const jokerUtilise = semaine.some(x => x.etat === 'joker');
  return { serie: cur.n, record, semaine, jokerDispo: !jokerUtilise, atteintAuj: objectifs.has(auj), travailleAuj: atteints.has(auj), connecteAuj: connectes.has(auj) };
}
const SERIE_EVT = 'passcrpe-serie-maj'; // envoyé après chaque quiz terminé
function useSerieJours({ userId, progress, objectif, quizNotions }) {
  const [lignes, setLignes] = useState(null);
  const [quizAuj, setQuizAuj] = useState(null);
  const [fete, setFete] = useState(null); // objectif du jour atteint à l'instant : petite célébration
  const charger = useCallback(async () => {
    if (!userId) return;
    const [{ data }, q] = await Promise.all([
      sbClient.from('serie_jours').select('jour, exercices, questions, cible_exercices, cible_questions, atteint').eq('user_id', userId).order('jour', { ascending: false }).limit(400),
      quizFaitesAujourdhui(),
    ]);
    setLignes(data || []); setQuizAuj(q);
  }, [userId]);
  useEffect(() => { charger(); }, [charger]);
  useEffect(() => { const f = () => setTimeout(charger, 1200); window.addEventListener(SERIE_EVT, f); return () => window.removeEventListener(SERIE_EVT, f); }, [charger]);
  useEffect(() => { if (progress) quizFaitesAujourdhui().then(setQuizAuj); }, [progress]);
  // Activité du jour enregistrée dès qu'elle change ; l'objectif du jour est figé à la première activité
  useEffect(() => {
    if (!userId || !lignes || !progress || quizAuj == null) return;
    const auj = jourParis(), ligne = lignes.find(l => l.jour === auj);
    const O = objectifJour(progress), exercices = O.faitesAuj, questions = quizAuj;
    if (!exercices && !questions && ligne) return; // connexion du jour déjà enregistrée
    const R = objectif ? rythmeObjectif({ pct: objectif.pct, jours: objectif.jours, progress, quizNotions }) : null;
    const cibleEx = ligne?.cible_exercices ?? (R ? R.tuteurJour : O.parJour);
    const cibleQ = ligne ? ligne.cible_questions : (R ? R.quizJour : null);
    const atteint = !!ligne?.atteint || (exercices >= (cibleEx || 0) && (cibleQ == null || questions >= cibleQ));
    if (ligne && ligne.exercices === exercices && ligne.questions === questions && ligne.atteint === atteint) return;
    const nouvelle = { user_id: userId, jour: auj, exercices, questions, cible_exercices: cibleEx, cible_questions: cibleQ, atteint,
      ...(atteint && !ligne?.atteint ? { atteint_at: new Date().toISOString() } : {}), updated_at: new Date().toISOString() };
    setLignes(ls => [nouvelle, ...ls.filter(l => l.jour !== auj)]);
    sbClient.from('serie_jours').upsert(nouvelle, { onConflict: 'user_id,jour' }).then(({ error }) => error && console.error('[série]', error.message));
    if (atteint && !ligne?.atteint) {
      const cle = `serie_fete_${userId}`;
      if (localStorage.getItem(cle) !== auj) { localStorage.setItem(cle, auj); setFete(Date.now()); }
    }
  }, [userId, lignes, progress, quizAuj, objectif, quizNotions]);
  const S = useMemo(() => lignes ? calculerSerie(lignes, objectif?.jours || 5) : null, [lignes, objectif?.jours]);
  return S ? { ...S, fete, finirFete: () => setFete(null) } : null;
}

// Semaine de la série (lundi → dimanche) : objectif atteint, jour de repos, joker utilisé, jour manqué, aujourd'hui
const SERIE_JOURS_COURTS = ['L', 'M', 'M', 'J', 'V', 'S', 'D'];
function SerieSemaine({ serie }) {
  const style = {
    atteint: 'bg-orange-500 text-white border-orange-500',
    travaille: 'bg-orange-100 text-orange-600 border-orange-300',
    aujourdhui: 'bg-white text-orange-600 border-orange-400 border-dashed',
    repos: 'bg-gray-50 text-gray-400 border-gray-200',
    joker: 'bg-sky-50 text-sky-600 border-sky-300',
    manque: 'bg-white text-gray-300 border-gray-200',
    avenir: 'bg-white text-gray-300 border-gray-100',
  };
  const icone = { atteint: '🔥', travaille: '✓', aujourdhui: '…', repos: '💤', joker: '🧊', manque: '·', avenir: '' };
  const titre = { atteint: 'Travail fait et objectif du jour atteint', travaille: "Travail fait (objectif du jour pas atteint) : le jour compte", aujourdhui: "Aujourd'hui : faites au moins un exercice ou une question pour allonger la série", repos: 'Jour de repos', joker: 'Joker utilisé : la série est sauvée', manque: 'Jour manqué', avenir: 'À venir' };
  // Connecté sans travailler : 👋 à la place du point (le jour ne compte pas)
  const ic = x => x.connecte && ['aujourdhui', 'manque', 'repos', 'joker'].includes(x.etat) ? '👋' : icone[x.etat];
  const ti = x => titre[x.etat] + (x.connecte && ['aujourdhui', 'manque', 'repos', 'joker'].includes(x.etat) ? ' · connecté·e, sans exercice ni question' : '');
  return (
    <div className="mt-4 rounded-2xl border border-orange-100 bg-orange-50/50 p-3.5">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <b className="text-sm text-gray-900">🔥 Série : {serie.serie} jour{serie.serie > 1 ? 's' : ''}</b>
        <span className="text-xs text-gray-500">{serie.atteintAuj ? '✅ Travail fait et objectif du jour atteint' : serie.travailleAuj ? '✓ Vous avez travaillé aujourd’hui : la journée compte' : 'Faites au moins un exercice ou une question aujourd’hui pour l’allonger'} · {serie.jokerDispo ? '🧊 1 joker cette semaine' : 'Joker utilisé cette semaine'}</span>
      </div>
      <div className="mt-2.5 grid grid-cols-7 gap-1.5">
        {serie.semaine.map((x, i) => (
          <div key={x.jour} title={ti(x)} className="flex flex-col items-center gap-1">
            <span className="text-[11px] font-bold text-gray-500">{SERIE_JOURS_COURTS[i]}</span>
            <span className={`w-9 h-9 rounded-full border-2 grid place-items-center text-sm font-bold ${style[x.etat]}`}>{ic(x)}</span>
          </div>
        ))}
      </div>
      <p className="mt-2 text-[11px] text-gray-400">Record : {serie.record} jour{serie.record > 1 ? 's' : ''} · 🔥 objectif atteint · ✓ travail fait · 👋 connecté·e · Un jour compte dès un exercice ou une question ; les jours de repos et le joker ne cassent pas la série.</p>
    </div>
  );
}
// Célébration quand l'objectif du jour vient d'être atteint
function SerieFete({ serie }) {
  useEffect(() => { if (!serie?.fete) return; const t = setTimeout(serie.finirFete, 7000); return () => clearTimeout(t); }, [serie?.fete]);
  if (!serie?.fete) return null;
  return (
    <div role="status" className="fixed z-[80] left-1/2 -translate-x-1/2 bottom-24 min-[900px]:bottom-8 w-[min(92vw,420px)] rounded-2xl bg-[#1e1b2e] text-white shadow-2xl px-5 py-4 flex items-center gap-4">
      <span className="text-4xl">🔥</span>
      <div className="flex-1">
        <b className="block text-[16px]">Objectif du jour atteint !</b>
        <span className="text-sm text-orange-200">Série : {serie.serie} jour{serie.serie > 1 ? 's' : ''} d’affilée{serie.serie >= serie.record && serie.serie > 1 ? ' · nouveau record 🏆' : ''}</span>
      </div>
      <button onClick={serie.finirFete} className="text-gray-400 hover:text-white text-xl leading-none" aria-label="Fermer">×</button>
    </div>
  );
}

// AccueilView — onglet « Accueil » : une seule action principale (Continuer), l'objectif du jour et l'objectif total
// ---------------------------------------------------------------------------
function AccueilView({ profile, progress, banqueSession, onReprendreSerie, onAller, objectif, quizNotions, serie, onModifierObjectif }) {
  const sc = useContext(SeanceContext);
  const essaiCtx = useContext(EssaiContext);
  const p = progress, O = objectifJour(p), S = sc?.seance;
  const jEcrits = joursAvant(DATE_ECRITS);
  const prenom = profile?.prenom || '';
  // Rythme du jour : celui de l'objectif choisi (exercices du tuteur par jour de travail), sinon le calendrier du parcours
  const R = objectif ? rythmeObjectif({ pct: objectif.pct, jours: objectif.jours, progress: p, quizNotions }) : null;
  const cibleJour = R ? R.tuteurJour : O.parJour;
  const aujourdhuiTxt = (t => t.charAt(0).toUpperCase() + t.slice(1))(new Date().toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' }));
  // Questions du quiz répondues aujourd'hui : séries terminées depuis minuit (comme le Quiz CRPE)
  const [quizAuj, setQuizAuj] = useState(null);
  useEffect(() => {
    let fini = false;
    (async () => {
      const { data: u } = await sbClient.auth.getUser();
      if (!u?.user) return;
      const minuit = new Date(); minuit.setHours(0, 0, 0, 0);
      const { data, error } = await sbClient.from('quiz_series').select('total').eq('user_id', u.user.id).gte('created_at', minuit.toISOString());
      if (!fini) setQuizAuj(error ? 0 : (data || []).reduce((a, x) => a + (x.total || 0), 0));
    })();
    return () => { fini = true; };
  }, []);
  // Objectif total : notions du quiz maîtrisées (3 bonnes réponses) dans les matières de la personne
  const [quizMaitrisees, setQuizMaitrisees] = useState(null);
  useEffect(() => {
    let fini = false;
    (async () => {
      const { data: u } = await sbClient.auth.getUser();
      if (!u?.user) return;
      const d = u.user.user_metadata?.domaines;
      let req = sbClient.from('quiz_progres_notions').select('notion', { count: 'exact', head: true }).eq('user_id', u.user.id).eq('maitrise', true);
      if (Array.isArray(d) && d.length) req = req.in('matiere', ['francais', 'mathematiques', ...d.flatMap(x => QUIZ_DOMAINES[x] || [])]);
      const { count, error } = await req;
      if (!fini && !error) setQuizMaitrisees(count || 0);
    })();
    return () => { fini = true; };
  }, []);
  // Objectif total : questions du quiz répondues et quiz (séries) terminés depuis le début (une ligne par matière et par série)
  const [quizTotalFait, setQuizTotalFait] = useState(null);
  useEffect(() => {
    let fini = false;
    (async () => {
      const { data: u } = await sbClient.auth.getUser();
      if (!u?.user) return;
      const { data, error } = await sbClient.from('quiz_series').select('total, created_at').eq('user_id', u.user.id).limit(10000);
      if (!fini && !error) setQuizTotalFait({ questions: (data || []).reduce((a, x) => a + (x.total || 0), 0), series: new Set((data || []).map(x => x.created_at)).size });
    })();
    return () => { fini = true; };
  }, []);
  // Objectif total d'ici les écrits : notions du tuteur à acquérir (objectif choisi, sinon OBJ_PCT % du parcours) et du quiz à maîtriser
  const totalTuteur = R ? { faits: p ? p.acquises || 0 : null, cible: R.notionsTuteur } : { faits: p ? O.acq : null, cible: O.objN };
  const totalQuiz = R && quizNotions ? { faits: quizMaitrisees, cible: R.notionsQuiz } : null;
  const exosFaits = p ? (p.reponses || []).filter(r => r.t === 1).length : null;
  const quizQuestionsCible = totalQuiz ? totalQuiz.cible * QUIZ_REPONSES_PAR_NOTION : null;
  const pctNotions = p?.total ? Math.round(p.acquises / p.total * 100) : 0;

  // Action principale : séance en cours > série de questions en cours > nouvelle séance de 20 minutes
  const principale = S
    ? (S.ecoule
        ? { titre: 'Votre séance est terminée', texte: 'Voyez ce que vous avez réussi et ce qu’il reste à travailler.', bouton: 'Voir mon rapport →', action: sc.terminer }
        : { titre: `${seanceTitre(S)} en cours`, texte: `Temps restant : ${seanceChrono(S)}`, bouton: 'Continuer ma séance →', action: sc.continuer })
    : banqueSession
      ? { titre: 'Reprendre où vous en étiez', texte: 'Vos exercices de français vous attendent.', bouton: 'Reprendre →', action: onReprendreSerie }
      : { titre: 'Votre séance du jour', texte: `${SEANCE_MIN} minutes sur les notions de votre parcours, en alternant français et maths.`, bouton: '▶️ Lancer ma séance', action: sc?.lancer };

  return (
    <div className="flex-1 overflow-y-auto px-4 pt-6 pb-28">
      <div className="max-w-[860px] flex flex-col gap-4">
        {/* Bandeau : bonjour, échéance, action principale */}
        <section className="relative overflow-hidden rounded-[22px] px-6 py-7 min-[700px]:px-8 text-white shadow-[0_20px_40px_-24px_rgba(30,27,46,.6)]"
          style={{ background: 'radial-gradient(520px 260px at 72% 125%, rgba(99,102,241,.55), transparent 70%), linear-gradient(120deg, #1e1b2e, #241f4a 60%, #2e1d4d)' }}>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
            <div className="text-indigo-300 font-extrabold text-sm">⏳ {jEcrits > 0 ? `J-${jEcrits} avant les écrits` : 'Les écrits sont passés : place aux oraux'}</div>
            {serie && (
              <div className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sm font-extrabold ${serie.serie ? 'bg-orange-400/20 text-orange-200 border border-orange-400/40' : 'bg-white/10 text-gray-300 border border-white/15'}`}
                title="Jours d'affilée avec au moins un exercice ou une question (vos jours de repos ne cassent pas la série)">
                🔥 {serie.serie} jour{serie.serie > 1 ? 's' : ''} d’affilée
              </div>
            )}
          </div>
          <h1 className="mt-1.5 mb-5 text-[26px] min-[700px]:text-[30px] font-bold tracking-tight">{prenom ? `Bonjour ${prenom} 👋` : 'Bonjour 👋'}</h1>
          <div className="rounded-2xl bg-white/10 border border-white/15 p-4 min-[700px]:p-5">
            <div className="font-extrabold text-lg">{principale.titre}</div>
            <p className="mt-1 mb-4 text-gray-300 text-[15px]">{principale.texte}</p>
            <button onClick={principale.action}
              className="w-full min-[700px]:w-auto min-h-[48px] inline-flex justify-center items-center gap-2 bg-orange-400 hover:bg-orange-300 text-[#1f1147] rounded-xl px-6 font-extrabold text-[16px]">
              {principale.bouton}
            </button>
          </div>
          {essaiCtx?.active ? (
            <div className="mt-4 text-orange-200 text-sm">🎁 <b className="text-white">Mois d’essai :</b> accès complet jusqu'au {essaiDateFin(essaiCtx.fin)} inclus</div>
          ) : essaiCtx?.dispo ? (
            <div className="mt-4 px-4 py-3 rounded-xl bg-orange-400/20 border border-orange-400/45 text-orange-200 text-sm">
              🎁 <b className="text-white">Un mois d’essai vous est offert</b>, sans limite de questions.
              <EssaiBouton className="block mt-2.5 w-full min-h-[44px] rounded-xl bg-orange-400 hover:bg-orange-300 text-[#1f1147] text-[15px] font-extrabold disabled:opacity-60 disabled:cursor-wait" />
            </div>
          ) : null}
        </section>

        {/* Objectif du jour : date, exercices du tuteur et questions du quiz faits aujourd'hui sur l'objectif */}
        <section className="bg-white border border-gray-200 rounded-[20px] p-5 shadow-[0_8px_30px_rgba(0,0,0,.04)]">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h2 className="font-extrabold text-gray-900 text-base">🎯 Objectif du jour</h2>
              <p className="text-sm text-gray-500 mt-0.5">{aujourdhuiTxt}</p>
            </div>
            {onModifierObjectif && <button onClick={onModifierObjectif} className="text-[13px] font-bold text-indigo-700 hover:underline">Modifier</button>}
          </div>
          <div className="mt-4 flex flex-col gap-3.5">
            {[
              { emoji: '✏️', label: 'Exercices du tuteur', faits: p ? O.faitesAuj : null, cible: cibleJour, action: () => onAller('exercice') },
              { emoji: '🎯', label: 'Questions du quiz', faits: quizAuj, cible: R?.quizJour ?? null, action: () => onAller('quiz') },
            ].map(l => {
              const pc = l.faits != null && l.cible ? Math.min(100, Math.round(l.faits / l.cible * 100)) : 0;
              const fini = l.faits != null && l.cible != null && l.faits >= l.cible;
              return (
                <button key={l.label} onClick={l.action} className="text-left group">
                  <div className="flex items-baseline justify-between gap-3 text-sm">
                    <span className="font-semibold text-gray-700 group-hover:text-indigo-700">{l.emoji} {l.label}</span>
                    <span className="tabular-nums font-bold text-gray-900">
                      {fini && '✅ '}{l.faits != null ? nfr(l.faits) : '…'}<span className="text-gray-400 font-semibold"> / {l.cible != null ? nfr(l.cible) : '–'}</span>
                    </span>
                  </div>
                  <div className="mt-1.5 h-2 rounded-full bg-gray-100 overflow-hidden">
                    <i className={`block h-full transition-[width] duration-500 ${fini ? 'bg-emerald-500' : 'bg-indigo-600'}`} style={{ width: `${pc}%` }} />
                  </div>
                </button>
              );
            })}
          </div>
          {serie && <SerieSemaine serie={serie} />}
          {objectif && R && (
            <p className="mt-3.5 text-xs text-gray-400">Objectif {objectif.pct} % du programme · {objectif.jours} j / semaine · ≈ {dureeTxt(R.minJour)} par jour de travail</p>
          )}
          <div className="grid grid-cols-3 gap-2 mt-4 text-center">
            <button onClick={() => onAller('notions')} className="rounded-xl bg-gray-50 hover:bg-indigo-50 py-3">
              <b className="block text-lg text-gray-900 tabular-nums">{pctNotions} %</b><small className="text-xs text-gray-500">notions acquises</small>
            </button>
            <button onClick={() => onAller('stats')} className="rounded-xl bg-gray-50 hover:bg-indigo-50 py-3">
              <b className="block text-lg text-gray-900 tabular-nums">{p?.moyenne != null ? nfr(p.moyenne) : '–'}<span className="text-sm text-gray-400"> /10</span></b><small className="text-xs text-gray-500">moyenne</small>
            </button>
            <button onClick={() => onAller('history')} className="rounded-xl bg-gray-50 hover:bg-indigo-50 py-3">
              <b className="block text-lg text-gray-900 tabular-nums">🏆 {serie ? serie.record : p?.serie || 0} j</b><small className="text-xs text-gray-500">{serie ? 'record de série' : 'd’affilée'}</small>
            </button>
          </div>
        </section>

        {/* Objectif total : notions acquises (tuteur) et maîtrisées (quiz) sur celles visées d'ici les écrits */}
        <section className="bg-white border border-gray-200 rounded-[20px] p-5 shadow-[0_8px_30px_rgba(0,0,0,.04)]">
          <h2 className="font-extrabold text-gray-900 text-base">🏁 Objectif total</h2>
          <p className="text-sm text-gray-500 mt-0.5">{objectif?.pct ?? OBJ_PCT} % du programme d’ici les écrits{jEcrits > 0 ? ` (J-${jEcrits})` : ''}</p>
          <div className="mt-4 flex flex-col gap-3.5">
            {[
              { emoji: '✏️', label: 'Notions acquises (exercices)', ...totalTuteur, action: () => onAller('exercice') },
              ...(totalQuiz ? [{ emoji: '🎯', label: 'Notions maîtrisées (quiz)', ...totalQuiz, action: () => onAller('quiz') }] : []),
              { emoji: '📝', label: 'Exercices du tuteur', faits: exosFaits, cible: totalTuteur.cible, action: () => onAller('exercice') },
              ...(totalQuiz ? [
                { emoji: '❓', label: 'Questions du quiz', faits: quizTotalFait?.questions ?? null, cible: quizQuestionsCible, action: () => onAller('quiz') },
                { emoji: '📋', label: `Quiz de ${QUIZ_SESSION} questions`, faits: quizTotalFait?.series ?? null, cible: Math.ceil(quizQuestionsCible / QUIZ_SESSION), action: () => onAller('quiz') },
              ] : []),
            ].map(l => {
              const pc = l.faits != null && l.cible ? Math.min(100, Math.round(l.faits / l.cible * 100)) : 0;
              const fini = l.faits != null && l.cible != null && l.faits >= l.cible;
              return (
                <button key={l.label} onClick={l.action} className="text-left group">
                  <div className="flex items-baseline justify-between gap-3 text-sm">
                    <span className="font-semibold text-gray-700 group-hover:text-indigo-700">{l.emoji} {l.label}</span>
                    <span className="tabular-nums font-bold text-gray-900">
                      {fini && '✅ '}{l.faits != null ? nfr(l.faits) : '…'}<span className="text-gray-400 font-semibold"> / {l.cible != null ? nfr(l.cible) : '–'}</span>
                    </span>
                  </div>
                  <div className="mt-1.5 h-2 rounded-full bg-gray-100 overflow-hidden">
                    <i className={`block h-full transition-[width] duration-500 ${fini ? 'bg-emerald-500' : 'bg-violet-500'}`} style={{ width: `${pc}%` }} />
                  </div>
                </button>
              );
            })}
          </div>
        </section>

      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Mon objectif (nouvelle version) : à la première connexion, anciens comme nouveaux inscrits choisissent la part du
// programme visée (curseur 0-100 %) et leurs jours de travail par semaine. On affiche le rythme nécessaire d'ici les
// écrits : exercices du tuteur et questions du quiz par jour de travail, et le temps estimé.
// Gardé dans le compte (user_metadata.objectif_pct, objectif_jours_semaine, objectif_fixe_at).
// ---------------------------------------------------------------------------
const MIN_PAR_EXERCICE_TUTEUR = 4;   // une séance de 20 min ≈ 5 exercices corrigés
const MIN_PAR_QUESTION_QUIZ = 0.5;   // QCM corrigé immédiatement ≈ 30 s
const QUIZ_REPONSES_PAR_NOTION = 3;  // une notion du quiz est maîtrisée après 3 bonnes réponses (comme le Quiz CRPE)
const QUIZ_DOMAINES = { hg: ['histoire_geographie', 'emc'], sciences: ['svt', 'physique_chimie', 'technologie'], arts: ['arts'], lv: ['anglais'] };
const QUIZ_NOTIONS_DEFAUT = { francais: 221, mathematiques: 193, histoire_geographie: 919, emc: 245, svt: 107, physique_chimie: 106, technologie: 106, arts: 488, anglais: 896 };
const dureeTxt = (min) => { const m = Math.round(min / 5) * 5; const h = Math.floor(m / 60), r = m % 60; return h ? `${h} h${r ? ` ${String(r).padStart(2, '0')}` : ''}` : `${r} min`; };

function rythmeObjectif({ pct, jours, progress, quizNotions }) {
  const joursRestants = Math.max(1, joursAvant(DATE_ECRITS));
  const joursTravail = Math.max(1, Math.round(joursRestants / 7 * jours));
  const tutTot = progress?.total || 0, tutAcq = progress?.acquises || 0;
  const tutReste = Math.max(0, Math.ceil(tutTot * pct / 100) - tutAcq);
  const quizReste = Math.ceil((quizNotions || 0) * pct / 100) * QUIZ_REPONSES_PAR_NOTION;
  const tuteurJour = Math.ceil(tutReste / joursTravail), quizJour = Math.ceil(quizReste / joursTravail);
  const minJour = Math.round((tuteurJour * MIN_PAR_EXERCICE_TUTEUR + quizJour * MIN_PAR_QUESTION_QUIZ) / 5) * 5;
  return { joursRestants, joursTravail, tuteurJour, quizJour, minJour, minSemaine: minJour * jours,
    notionsTuteur: Math.ceil(tutTot * pct / 100), notionsQuiz: Math.ceil((quizNotions || 0) * pct / 100) };
}

function useQuizNotions(authUser) {
  const domaines = authUser?.user_metadata?.domaines;
  const matieres = ['francais', 'mathematiques', ...(Array.isArray(domaines) && domaines.length ? domaines : ['hg', 'sciences', 'arts']).flatMap(d => QUIZ_DOMAINES[d] || [])];
  const [totaux, setTotaux] = useState(QUIZ_NOTIONS_DEFAUT);
  useEffect(() => {
    let fini = false;
    (async () => {
      try {
        const { data } = await sbClient.auth.getSession();
        const t = data.session?.access_token; if (!t) return;
        const r = await fetch('/api/quiz/totaux', { headers: { Authorization: `Bearer ${t}` } });
        if (!r.ok) return;
        const j = await r.json();
        if (!fini && j?.matieres) setTotaux(Object.fromEntries(j.matieres.map(m => [m.matiere, m.notions])));
      } catch { /* valeurs par défaut */ }
    })();
    return () => { fini = true; };
  }, []);
  return matieres.reduce((a, m) => a + (totaux[m] || 0), 0);
}

function ObjectifFenetre({ initial, progress, quizNotions, obligatoire, onSave, onClose }) {
  const [pct, setPct] = useState(initial?.pct ?? 70);
  const [jours, setJours] = useState(initial?.jours ?? 5);
  const [enCours, setEnCours] = useState(false);
  const R = rythmeObjectif({ pct, jours, progress, quizNotions });
  const pret = !!progress;
  const valider = async () => { setEnCours(true); try { await onSave({ pct, jours }); } finally { setEnCours(false); } };
  // Repères cliquables : la part conseillée (70 %) et tout le programme, avec le temps par jour correspondant
  const reperes = [
    { v: 40, t: 'Les bases' },
    { v: 70, t: 'Conseillé' },
    { v: 100, t: 'Tout' },
  ];
  const curseur = '[&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-7 [&::-webkit-slider-thumb]:h-7 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:border-4 [&::-webkit-slider-thumb]:border-indigo-600 [&::-webkit-slider-thumb]:shadow-md [&::-moz-range-thumb]:w-6 [&::-moz-range-thumb]:h-6 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:bg-white [&::-moz-range-thumb]:border-4 [&::-moz-range-thumb]:border-indigo-600';
  return (
    <div className="fixed inset-0 z-[60] bg-gray-900/40 backdrop-blur-[2px] flex items-end min-[700px]:items-center justify-center" role="dialog" aria-modal="true" aria-labelledby="objectif-titre">
      <div className="relative bg-white w-full max-w-[480px] max-h-[100dvh] overflow-y-auto rounded-t-[28px] min-[700px]:rounded-[28px] shadow-2xl px-6 pt-7 pb-6">
        {!obligatoire && (
          <button onClick={onClose} aria-label="Fermer" className="absolute top-4 right-4 p-2 rounded-full text-gray-400 hover:bg-gray-100"><X className="w-5 h-5" /></button>
        )}
        <p className="text-center text-sm font-semibold text-indigo-600">J-{R.joursRestants} avant les écrits</p>
        <h2 id="objectif-titre" className="mt-1 text-center text-[22px] font-bold text-gray-900">Quel est votre objectif ?</h2>

        {/* Part du programme */}
        <div className="mt-6 text-center">
          <div className="text-[56px] leading-none font-black text-gray-900 tabular-nums">{pct}<span className="text-3xl text-gray-400"> %</span></div>
          <div className="mt-1.5 text-sm text-gray-500">du programme maîtrisé le jour des écrits</div>
        </div>
        <input type="range" min="0" max="100" step="5" value={pct} onChange={e => setPct(Number(e.target.value))}
          aria-label="Part du programme visée"
          className={`mt-5 w-full h-2 rounded-full appearance-none cursor-pointer ${curseur}`}
          style={{ background: `linear-gradient(90deg, #4f46e5 ${pct}%, #e5e7eb ${pct}%)` }} />
        <div className="mt-3 flex justify-center gap-2">
          {reperes.map(r => (
            <button key={r.v} onClick={() => setPct(r.v)}
              className={`whitespace-nowrap px-3.5 py-1.5 rounded-full text-[13px] font-semibold border transition-colors ${pct === r.v ? 'bg-indigo-50 border-indigo-200 text-indigo-700' : 'border-gray-200 text-gray-500 hover:text-gray-800'}`}>
              {r.t}
            </button>
          ))}
        </div>

        {/* Jours par semaine */}
        <div className="mt-7 text-center text-sm font-semibold text-gray-700">Jours de travail par semaine</div>
        <div className="mt-2.5 flex justify-center gap-1.5">
          {[1, 2, 3, 4, 5, 6, 7].map(j => (
            <button key={j} onClick={() => setJours(j)} aria-pressed={jours === j}
              className={`w-10 h-10 rounded-full text-[15px] font-bold transition-colors ${jours === j ? 'bg-indigo-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>{j}</button>
          ))}
        </div>

        {/* Rythme */}
        <div className="mt-7 rounded-2xl bg-gray-50 px-5 py-4 text-center">
          {pct === 0 ? (
            <p className="text-sm text-gray-500 py-2">Faites glisser le curseur pour voir votre rythme.</p>
          ) : (
            <>
              <div className="text-sm text-gray-500">Votre rythme</div>
              <div className="mt-0.5 text-[28px] font-black text-gray-900">{pret ? `≈ ${dureeTxt(R.minJour)}` : '…'}<span className="text-base font-semibold text-gray-500"> / jour</span></div>
              <div className="mt-2 flex justify-center gap-4 text-sm text-gray-700">
                <span>✏️ <b>{pret ? nfr(R.tuteurJour) : '…'}</b> exercices</span>
                <span>🎯 <b>{nfr(R.quizJour)}</b> questions de quiz</span>
              </div>
              <div className="mt-1 text-xs text-gray-400">{jours} jour{jours > 1 ? 's' : ''} par semaine · {pret ? dureeTxt(R.minSemaine) : '…'} par semaine</div>
            </>
          )}
        </div>

        <button onClick={valider} disabled={enCours || pct === 0 || !pret}
          className="mt-6 w-full h-[52px] rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white text-[16px] font-bold disabled:opacity-40 transition-colors">
          {enCours ? 'Enregistrement…' : 'C’est parti'}
        </button>
        <p className="mt-3 text-center text-xs text-gray-400">Modifiable à tout moment depuis l'accueil</p>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Quiz : matières, sessions de 10 questions et révision espacée (mêmes règles que le Quiz CRPE)
// ---------------------------------------------------------------------------
const QUIZ_MATIERES_APP = [
  ['francais', 'Français', '✍️'], ['mathematiques', 'Mathématiques', '🔢'], ['histoire_geographie', 'Histoire-géographie', '🌍'],
  ['emc', 'Enseignement moral et civique', '⚖️'], ['svt', 'Sciences de la vie et de la Terre', '🌱'], ['physique_chimie', 'Physique-chimie', '⚗️'],
  ['technologie', 'Technologie', '⚙️'], ['arts', 'Arts', '🎨'], ['anglais', 'Anglais', '🇬🇧'],
];
// Niveaux de difficulté des séries (comme le Quiz CRPE) ; un 3e élément à true marquerait un niveau annoncé, pas encore proposé
// 'melange' : questions de tous les niveaux (le serveur ne filtre pas)
const QUIZ_NIVEAUX = [['facile', 'Facile'], ['intermediaire', 'Intermédiaire'], ['difficile', 'Difficile'], ['melange', 'Mélange']];
const QUIZ_NIVEAU_CLE = 'quiz_app_niveau';
const quizNiveauPref = () => { try { const v = localStorage.getItem(QUIZ_NIVEAU_CLE); return QUIZ_NIVEAUX.some(n => n[0] === v && !n[2]) ? v : 'facile'; } catch { return 'facile'; } };
// Étiquettes d'une question : thème, niveau, classe de la question (quiz_questions.classe : 5e, 4e ou 3e ; rien si vide), puis l'objectif du programme
// Classe affichée : celle de la question ; technologie, programme officiel par cycle (pas de répartition par classe) : Cycle 4
const quizClasse = (classe, matiere) => classe || (matiere === 'technologie' ? 'Cycle 4' : null);
function QuizEtiquettes({ q, mq }) {
  const niv = QUIZ_NIVEAUX.find(n => n[0] === q.niveau)?.[1];
  return (
    <div className="min-w-0">
      <div className="flex flex-wrap items-center gap-1.5 text-sm">
        <span className="font-semibold text-gray-500">{mq?.[2]} {mq?.[1]}{q.theme ? ` · ${q.theme}` : ''}</span>
        {niv && <span className={`text-[12px] font-bold rounded-full px-2 py-0.5 ${q.niveau === 'facile' ? 'bg-emerald-50 text-emerald-700' : q.niveau === 'intermediaire' ? 'bg-amber-50 text-amber-700' : 'bg-rose-50 text-rose-700'}`}>{niv}</span>}
        {quizClasse(q.classe, q.matiere) && <span className="text-[12px] font-bold rounded-full px-2 py-0.5 bg-indigo-50 text-indigo-700">📘 {quizClasse(q.classe, q.matiere)}</span>}
      </div>
      {q.objectif && <p className="mt-1 text-[12.5px] leading-snug text-gray-500"><b className="text-gray-600">Objectif du programme :</b> {q.objectif}</p>}
    </div>
  );
}
const QUIZ_SESSION = 10, QUIZ_JOUR_MS = 86400000, QUIZ_INTERVALLES = [1, 3], QUIZ_APRES_ERREUR = 1;
const quizMelanger = (a) => { const t = [...a]; for (let i = t.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [t[i], t[j]] = [t[j], t[i]]; } return t; };
async function quizApi(chemin, options = {}) {
  const { data } = await sbClient.auth.getSession();
  const t = data.session?.access_token;
  const r = await fetch(chemin, { ...options, headers: { 'Content-Type': 'application/json', ...(t ? { Authorization: `Bearer ${t}` } : {}), ...(options.headers || {}) } });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) { const e = new Error(j.error || `Erreur ${r.status}`); e.status = r.status; e.code = j.code; throw e; }
  return j;
}
// Révision espacée, comme le Quiz CRPE : met à jour la notion et renvoie le message affiché sous la correction
function quizEnregistrer(prog, q, correct) {
  const s = prog[q.notion] ? { ...prog[q.notion], ok: [...(prog[q.notion].ok || [])], vus: [...(prog[q.notion].vus || [])] } : { ok: [], vus: [], erreurs: 0, due: 0, maitrise: false };
  const now = Date.now();
  s.fois = (s.fois || (s.ok.length + (s.erreurs || 0))) + 1; s.derniere_ok = !!correct; s.derniere_at = new Date(now).toISOString();
  if (!s.vus.includes(q.id)) s.vus.push(q.id);
  let msg;
  if (correct) {
    if (!s.ok.includes(q.id)) s.ok.push(q.id);
    if (s.ok.length >= QUIZ_REPONSES_PAR_NOTION) { s.maitrise = true; msg = `🎉 Notion maîtrisée : ${QUIZ_REPONSES_PAR_NOTION} bonnes réponses à des questions différentes.`; }
    else { const j = QUIZ_INTERVALLES[Math.min(s.ok.length - 1, QUIZ_INTERVALLES.length - 1)]; s.due = now + j * QUIZ_JOUR_MS; msg = `Bonne réponse ${s.ok.length} / ${QUIZ_REPONSES_PAR_NOTION} pour cette notion : une autre formulation vous sera posée dans ${j} jour${j > 1 ? 's' : ''}.`; }
  } else {
    s.erreurs = (s.erreurs || 0) + 1; s.due = now + QUIZ_APRES_ERREUR * QUIZ_JOUR_MS;
    msg = 'Une question proche vous sera reposée demain, pour ancrer la notion.';
  }
  return { s, msg };
}

const quizAvecChoix = (q) => (q.type === 'qcm' ? { ...q, choixAffiches: quizMelanger(q.choix || []) } : q);
// Questions du quiz répondues aujourd'hui (séries terminées depuis minuit), comme l'accueil
async function quizFaitesAujourdhui() {
  const { data: u } = await sbClient.auth.getUser();
  if (!u?.user) return 0;
  const minuit = new Date(); minuit.setHours(0, 0, 0, 0);
  const { data, error } = await sbClient.from('quiz_series').select('total').eq('user_id', u.user.id).gte('created_at', minuit.toISOString());
  return error ? 0 : (data || []).reduce((a, x) => a + (x.total || 0), 0);
}
const QUIZ_BRAVO_CLE = 'quiz_objectif_atteint_jour';

// ---------------------------------------------------------------------------
// QuizView — onglet « Quiz » : rappel de l'objectif du jour (questions faites / à faire), puis deux modes :
// questions aléatoires (toutes matières confondues) ou une matière au choix. Séries de 10 questions, corrigées au fur et
// à mesure ; après la note, 10 autres questions dans le même mode. Objectif du jour atteint : fenêtre de félicitations,
// les questions suivantes sont du bonus. Mêmes données que le Quiz CRPE : catalogue et correction par le serveur
// (/api/quiz/*), progression des notions (quiz_progres_notions : maîtrisée après 3 bonnes réponses à des questions
// différentes) et séries terminées (quiz_series, une ligne par matière), pour que /quizapp et l'app restent synchronisés.
// preset : série lancée depuis « Réviser mes erreurs » (erreurs du quiz à refaire).
// ---------------------------------------------------------------------------
// ---------------------------------------------------------------------------
// Onglet Exercice (comme le Quiz) : objectif du jour des exercices du tuteur, niveau de difficulté (Facile / Intermédiaire,
// gardé sur l'appareil et repris par la série), puis épreuve, matière et thème. Le tuteur a des exercices de français et de
// maths ; les autres matières sont à venir. Bac + 5 (tous les concours sauf l'externe Bac + 3) : épreuves écrites
// disciplinaires, puis épreuve écrite d'application ; Bac + 3 : premières, puis secondes épreuves d'admissibilité.
// ---------------------------------------------------------------------------
// Secondes épreuves d'admissibilité (Bac + 3), même liste dans le Quiz et dans Exercice : les matières des domaines choisis,
// et toujours l'anglais
const secondesEpreuvesBac3 = (authUser) => {
  const d = authUser?.user_metadata?.domaines;
  const miennes = Array.isArray(d) && d.length ? d.flatMap(x => QUIZ_DOMAINES[x] || []) : null;
  return QUIZ_MATIERES_APP.filter(m => !['francais', 'mathematiques'].includes(m[0]) && (!miennes || m[0] === 'anglais' || miennes.includes(m[0])));
};
const EXO_MATIERES_AVENIR = [['hg', 'Histoire, géographie', '🌍'], ['emc', 'Enseignement moral et civique', '⚖️'], ['arts', 'Arts', '🎨'], ['sciences', 'Sciences et technologie', '🔬']];
const exoEcran = { etape: 'choix', matiere: null }; // écran gardé pendant la série : au retour, on revient sur la liste des thèmes
function ExerciceView({ authUser, progress, objectif, quizNotions, onLancer }) {
  const [etape, setEtapeEtat] = useState(exoEcran.etape); // choix (niveau, classe, épreuve et matière sur une page) → themes
  const [matiere, setMatiereEtat] = useState(exoEcran.matiere); // 'francais' | 'maths'
  const setEtape = (e) => { exoEcran.etape = e; setEtapeEtat(e); };
  const setMatiere = (m) => { exoEcran.matiere = m; setMatiereEtat(m); };
  const [niveau, setNiveauEtat] = useState(exoNiveauPref);
  const setNiveau = (v) => { setNiveauEtat(v); exoNiveauGarder(v); };
  const [classeChoix, setClasseEtat] = useState(exoClassePref);
  const setClasse = (v) => { setClasseEtat(v); try { localStorage.setItem(EXO_CLASSE_CLE, v); } catch { /* rien */ } };

  const O = objectifJour(progress);
  const R = objectif ? rythmeObjectif({ pct: objectif.pct, jours: objectif.jours, progress, quizNotions }) : null;
  const cible = R ? R.tuteurJour : O.parJour;
  const faites = progress ? O.faitesAuj : null;
  const atteint = cible != null && faites != null && faites >= cible;

  const bac5 = !concoursAvecDomaines(authUser?.user_metadata?.concours);
  const groupes = [
    { titre: bac5 ? 'Épreuves écrites disciplinaires' : 'Premières épreuves d’admissibilité',
      items: [{ id: 'francais', label: 'Français', emoji: '✍️' }, { id: 'maths', label: 'Mathématiques', emoji: '🔢' }] },
    // Histoire-géographie ouverte ; les autres matières de l'épreuve sont à venir
    { titre: bac5 ? 'Épreuve écrite d’application' : 'Secondes épreuves d’admissibilité',
      items: (bac5 ? EXO_MATIERES_AVENIR : secondesEpreuvesBac3(authUser)).map(([id, label, emoji]) => ({ id: ['hg', 'histoire_geographie'].includes(id) ? 'hg' : id, label, emoji, bientot: !['hg', 'histoire_geographie'].includes(id) })) },
  ];
  const themesDe = (m) => (m === 'francais'
    ? FRANCAIS_TOPICS.map(t => ({ matiere: 'francais', id: t.id, label: t.label, thematique: TOPIC_TO_THEMATIQUE[t.id] }))
    : m === 'hg' ? HG_THEMES
    : GROUPES_PARCOURS.filter(x => x.matiere === 'maths'));
  const prog = (x) => progress?.groupes?.[`${x.matiere}|${x.thematique}`] || null;
  const totalMatiere = (m) => themesDe(m).reduce((a, x) => { const p = prog(x); return { t: a.t + (p?.total || 0), a: a.a + (p?.acquises || 0) }; }, { t: 0, a: 0 });

  const retour = (vers, txt) => <button onClick={() => setEtape(vers)} className="mb-3 text-sm font-semibold text-indigo-700 hover:underline">← {txt}</button>;
  const badgeAvenir = <span className="ml-2 align-middle text-[11px] font-bold normal-case tracking-normal bg-gray-100 text-gray-500 rounded-full px-2 py-0.5">À venir</span>;

  const blocObjectif = (
    <div className={`rounded-[18px] border px-5 py-4 ${atteint ? 'bg-emerald-50 border-emerald-200' : 'bg-indigo-50/60 border-indigo-100'}`}>
      <div className="flex items-baseline justify-between gap-3">
        <b className="text-gray-900">🎯 Objectif du jour : {cible != null ? nfr(cible) : '–'} exercice{cible > 1 ? 's' : ''}</b>
        <span className="tabular-nums font-bold text-gray-900">{faites != null ? nfr(Math.min(faites, cible || faites)) : '…'}<span className="text-gray-400 font-semibold"> / {cible != null ? nfr(cible) : '–'}</span></span>
      </div>
      <div className="mt-2 h-2 rounded-full bg-white overflow-hidden">
        <i className={`block h-full transition-[width] duration-500 ${atteint ? 'bg-emerald-500' : 'bg-indigo-600'}`} style={{ width: `${faites != null && cible ? Math.min(100, faites / cible * 100) : atteint ? 100 : 0}%` }} />
      </div>
      <p className="mt-2 text-sm text-gray-600">
        {faites == null ? ' ' : atteint
          ? <>✅ <b>Objectif atteint !</b> {faites > cible ? <>🎁 Bonus : <b>+{nfr(faites - cible)}</b> exercice{faites - cible > 1 ? 's' : ''}.</> : 'Les exercices en plus sont du bonus 🎁'}</>
          : <>Encore <b>{nfr(cible - faites)}</b> exercice{cible - faites > 1 ? 's' : ''} pour atteindre votre objectif.</>}
      </p>
    </div>
  );
  const choixNiveau = (
    <div className="mt-4" role="group" aria-label="Niveau de difficulté">
      <p className="text-gray-700 font-semibold">Niveau de difficulté</p>
      <div className="mt-2 grid grid-cols-2 min-[600px]:grid-cols-4 gap-2 max-w-[620px]">
        {EXO_NIVEAUX_CHOIX.map(([v, bientot]) => (
          <button key={v} type="button" disabled={bientot} aria-pressed={niveau === v} onClick={() => setNiveau(v)}
            className={`min-h-[48px] px-2 rounded-xl border-2 text-[15px] font-bold transition-colors ${bientot ? 'border-gray-100 text-gray-400 cursor-not-allowed'
              : niveau === v ? 'border-indigo-600 bg-indigo-50 text-indigo-800' : 'border-gray-200 text-gray-700 hover:border-indigo-300'}`}>
            {v}{bientot && <span className="block text-[10.5px] font-bold uppercase tracking-wide text-gray-400">À venir</span>}
          </button>
        ))}
      </div>
      <p className="mt-4 text-gray-700 font-semibold">Classe</p>
      <div className="mt-2 grid grid-cols-4 gap-2 max-w-[520px]" role="group" aria-label="Classe">
        {[['auto', 'Conseillée'], ...PARCOURS_CLASSES].map(([id, lib]) => (
          <button key={id} type="button" aria-pressed={classeChoix === id} onClick={() => setClasse(id)}
            className={`min-h-[48px] px-2 rounded-xl border-2 text-[15px] font-bold transition-colors ${classeChoix === id ? 'border-indigo-600 bg-indigo-50 text-indigo-800' : 'border-gray-200 text-gray-700 hover:border-indigo-300'}`}>
            {lib}
          </button>
        ))}
      </div>
    </div>
  );

  return (
    <div className="flex-1 overflow-y-auto px-4 pt-6 pb-28">
      <div className="max-w-[760px]">
        {etape !== 'themes' && (
          <>
            <h1 className="text-2xl font-bold text-gray-900">Exercices</h1>
            <p className="mt-1 text-gray-500">Des exercices corrigés par le tuteur, notion par notion, comme le jour des écrits.</p>
            <div className="mt-4">{blocObjectif}</div>
            {choixNiveau}
            {/* Épreuve : admissibilité (écrits) ; admission (oraux) à venir */}
            <p className="mt-4 text-gray-700 font-semibold">Épreuve</p>
            <div className="mt-2 grid grid-cols-2 gap-2 max-w-[420px]" role="group" aria-label="Épreuve">
              <button type="button" aria-pressed="true" className="min-h-[48px] px-2 rounded-xl border-2 text-[15px] font-bold border-indigo-600 bg-indigo-50 text-indigo-800">📝 Admissibilité</button>
              <button type="button" disabled className="min-h-[48px] px-2 rounded-xl border-2 text-[15px] font-bold border-gray-100 text-gray-400 cursor-not-allowed">
                🎤 Admission<span className="block text-[10.5px] font-bold uppercase tracking-wide text-gray-400">À venir</span>
              </button>
            </div>
            {groupes.map(g => (
              <section key={g.titre} className="mt-6">
                <h2 className="text-[13px] font-extrabold uppercase tracking-wide text-gray-500">{g.titre}</h2>
                <div className="mt-2.5 grid min-[600px]:grid-cols-2 gap-3">
                  {g.items.map(c => {
                    const t = !c.bientot && totalMatiere(c.id);
                    return (
                      <button key={c.id} disabled={c.bientot} onClick={() => { setMatiere(c.id); setEtape('themes'); }}
                        className={`flex items-center gap-3.5 text-left bg-white border border-gray-200 rounded-[18px] p-4 transition ${c.bientot ? 'opacity-50 cursor-not-allowed' : 'hover:border-indigo-300 hover:shadow-sm'}`}>
                        <span className="text-2xl w-11 h-11 grid place-items-center rounded-xl bg-gray-50">{c.emoji}</span>
                        <span className="min-w-0">
                          <b className="block text-[15px] text-gray-900">{c.label}</b>
                          <small className="block text-[13px] text-gray-500">{c.bientot ? 'À venir' : t.t ? `${nfr(t.a)} / ${nfr(t.t)} notions acquises` : c.id === 'hg' ? '18 thèmes du programme · cartes et documents' : ' '}</small>
                        </span>
                      </button>
                    );
                  })}
                </div>
              </section>
            ))}
          </>
        )}

        {etape === 'themes' && matiere && (
          <>
            {retour('choix', 'Matières')}
            <h1 className="text-2xl font-bold text-gray-900">{matiere === 'francais' ? '✍️ Français' : matiere === 'hg' ? '🌍 Histoire-géographie' : '🔢 Mathématiques'} : choisissez un thème</h1>
            <p className="mt-1 text-gray-500">{niveau === 'Mélange' ? 'Niveaux mélangés' : `Niveau ${niveau.toLowerCase()}`} · {matiere === 'hg' ? 'les thèmes du programme du cycle 4, chacun dans sa classe (5e, 4e, 3e)' : classeChoix === 'auto' ? 'la série démarre à la classe qui a encore des notions à acquérir (5e, puis 4e, puis 3e)' : `exercices de ${PARCOURS_CLASSES.find(([id]) => id === classeChoix)[1]}`}.</p>
            {choixNiveau}
            <div className="mt-5 flex flex-col gap-3">
              {themesDe(matiere).map((x, k, liste) => {
                const p = prog(x), pc = p?.total ? Math.round(p.acquises / p.total * 100) : 0;
                const [, classe] = x.matiere === 'hg' ? [null, x.classe] : PARCOURS_CLASSES.find(([id]) => id === classeChoix) || classeConseilleeDe(progress, x);
                const titreDiscipline = x.matiere === 'hg' && liste[k - 1]?.discipline !== x.discipline ? HG_DISCIPLINES.find(([d]) => d === x.discipline)?.[1] : null;
                return (
                  <Fragment key={x.id}>
                  {titreDiscipline && <h2 className={`text-[13px] font-extrabold uppercase tracking-wide text-gray-500 ${k ? 'mt-3' : ''}`}>{titreDiscipline}</h2>}
                  <button onClick={() => onLancer(x, classeChoix)} className="text-left bg-white border border-gray-200 rounded-[18px] p-4 hover:border-indigo-300 hover:shadow-sm transition">
                    <div className="flex items-baseline justify-between gap-3">
                      <b className="text-[15px] text-gray-900">{x.label}</b>
                      <span className="shrink-0 text-[12px] font-bold rounded-full px-2 py-0.5 bg-indigo-50 text-indigo-700">📘 {classe}</span>
                    </div>
                    <div className="mt-2 h-1.5 rounded-full bg-gray-100 overflow-hidden"><i className="block h-full bg-indigo-600" style={{ width: `${pc}%` }} /></div>
                    <small className="block mt-1.5 text-[13px] text-gray-500">{p?.total ? `${nfr(p.acquises)} / ${nfr(p.total)} notions acquises` : ' '}</small>
                  </button>
                  </Fragment>
                );
              })}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

function QuizView({ authUser, quizCible = null, preset = null, onPresetPris }) {
  const [etape, setEtape] = useState('choix'); // choix (mode, épreuve et matière sur une page) → session → fin
  const [mode, setMode] = useState(null); // { type: 'aleatoire' } | { type: 'matiere', matiere } | { type: 'erreurs', items }
  const [totaux, setTotaux] = useState(null);
  const [session, setSession] = useState(null); // { questions, i, score, recap, prog }
  const [saisie, setSaisie] = useState('');
  const [mots, setMots] = useState([]);
  const [correction, setCorrection] = useState(null);
  const [envoi, setEnvoi] = useState(false);
  const [erreur, setErreur] = useState(null);
  const [faitesBase, setFaitesBase] = useState(null); // questions faites aujourd'hui avant l'ouverture de l'onglet
  const [repondues, setRepondues] = useState(0);      // questions répondues depuis
  const [bravo, setBravo] = useState(false);
  const [reps, setReps] = useState({});              // série aléatoire : réponses par question (indice → réponse)
  const [soumission, setSoumission] = useState(null); // série aléatoire : null | 'confirmer' | 'envoi' | 'faite'
  const [niveau, setNiveauEtat] = useState(quizNiveauPref); // niveau de difficulté des séries, mémorisé sur l'appareil

  useEffect(() => { quizApi('/api/quiz/totaux').then(j => setTotaux(Object.fromEntries((j.matieres || []).map(m => [m.matiere, m])))).catch(() => {}); }, []);
  useEffect(() => { quizFaitesAujourdhui().then(setFaitesBase).catch(() => setFaitesBase(0)); }, []);
  const domaines = authUser?.user_metadata?.domaines;
  const mesMatieres = Array.isArray(domaines) && domaines.length ? ['francais', 'mathematiques', ...domaines.flatMap(d => QUIZ_DOMAINES[d] || [])] : null;
  const matieres = mesMatieres ? QUIZ_MATIERES_APP.filter(m => mesMatieres.includes(m[0])) : QUIZ_MATIERES_APP;

  const faites = faitesBase == null ? null : faitesBase + repondues;
  const atteint = quizCible != null && faites != null && faites >= quizCible;

  // Série choisie par le serveur (seules ses questions sont téléchargées, pas les catalogues entiers)
  const matieresAleatoires = () => [...new Set(groupesMatieres.filter(g => !g.bientot).flatMap(g => g.items.flatMap(c => c.matieres)))];
  const corpsSerie = (md) => md.type === 'erreurs' ? { ids: md.items.slice((md.page || 0) * QUIZ_SESSION, ((md.page || 0) + 1) * QUIZ_SESSION) }
    : { matieres: md.type === 'aleatoire' ? matieresAleatoires() : md.matieres, n: QUIZ_SESSION, niveau: md.niveau || niveau };
  const chargerSerie = (md) => quizApi('/api/quiz/serie', { method: 'POST', body: JSON.stringify(corpsSerie(md)) });
  // Série aléatoire préparée d'avance (à l'ouverture de l'onglet, puis après chaque soumission) : le clic est instantané
  const avance = useRef(null);
  const preparerAleatoire = (niv = niveau) => { const pr = chargerSerie({ type: 'aleatoire', niveau: niv }); pr.catch(() => {}); avance.current = { pr, niveau: niv }; };
  const setNiveau = (v) => { setNiveauEtat(v); try { localStorage.setItem(QUIZ_NIVEAU_CLE, v); } catch {} preparerAleatoire(v); };
  useEffect(() => { if (!preset) preparerAleatoire(); }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const lancer = async (md) => {
    setMode(md); setErreur(null); setEtape('session'); setSession(null); setCorrection(null); setReps({}); setSoumission(null);
    try {
      let pr = null;
      if (md.type === 'aleatoire' && avance.current?.niveau === niveau) pr = avance.current.pr;
      if (md.type === 'aleatoire') avance.current = null;
      let d;
      try { d = await (pr || chargerSerie(md)); }
      catch (e) { if (!pr) throw e; d = await chargerSerie(md); } // série préparée d'avance en échec : nouvel essai
      setSession({ questions: (d.questions || []).map(quizAvecChoix), i: 0, score: 0, recap: [], prog: d.prog || {} });
      setSaisie(''); setMots([]);
    } catch (e) { setErreur(e); }
  };

  // Série demandée depuis « Réviser mes erreurs » : lancée à l'ouverture de l'onglet
  useEffect(() => { if (preset) { lancer(preset); onPresetPris?.(); } }, [preset]); // eslint-disable-line react-hooks/exhaustive-deps

  const repondre = async (reponse) => {
    if (envoi || correction) return;
    const q = session.questions[session.i];
    setEnvoi(true); setErreur(null);
    try {
      const d = await quizApi('/api/quiz/reponse', { method: 'POST', body: JSON.stringify({ id: q.id, reponse }) });
      const progM = session.prog[q.matiere] || {};
      const { s, msg } = quizEnregistrer(progM, q, d.correct);
      sbClient.rpc('quiz_progres_fusion', { p_lignes: [{ matiere: q.matiere, notion: q.notion, ok: s.ok, vus: s.vus, erreurs: s.erreurs || 0, fois: s.fois, due: s.due || 0, maitrise: !!s.maitrise, derniere_ok: s.derniere_ok, derniere_at: s.derniere_at }] }).then(() => {}, () => {});
      setCorrection({ ...d, reponse, msg });
      setSession(S => ({ ...S, prog: { ...S.prog, [q.matiere]: { ...(S.prog[q.matiere] || {}), [q.notion]: s } }, score: S.score + (d.correct ? 1 : 0),
        recap: [...S.recap, { id: q.id, q: q.question, theme: q.theme, ok: d.correct, attendu: d.attendu, niveau: q.niveau, matiere: q.matiere }] }));
      compterReponses(1);
    } catch (e) { setErreur(e); }
    finally { setEnvoi(false); }
  };
  // Objectif du jour atteint avec ces réponses : félicitations (une fois par jour)
  const compterReponses = (n) => {
    const avant = (faitesBase ?? 0) + repondues;
    setRepondues(r => r + n);
    if (quizCible && faitesBase != null && avant < quizCible && avant + n >= quizCible) {
      let deja = false; try { deja = localStorage.getItem(QUIZ_BRAVO_CLE) === jourLocal(); localStorage.setItem(QUIZ_BRAVO_CLE, jourLocal()); } catch { /* rien */ }
      if (!deja) setBravo(true);
    }
  };

  // Série aléatoire : les 10 questions affichées d'un coup, corrigées ensemble à la soumission finale
  // (une question sans réponse compte comme « je ne sais pas »)
  const repDe = (q, k) => {
    const r = reps[k];
    if (q.type === 'cliquer_mot') return Array.isArray(r) && r.length ? [...r].sort((a, b) => a - b).join(',') : '';
    return typeof r === 'string' ? r.trim() : '';
  };
  const soumettreTout = async () => {
    if (!session || soumission === 'envoi' || soumission === 'faite') return;
    const vides = session.questions.filter((q, k) => !repDe(q, k)).length;
    if (vides && soumission !== 'confirmer') { setSoumission('confirmer'); return; }
    setSoumission('envoi'); setErreur(null);
    // Toute la série corrigée en une seule requête ; une erreur par question (quota du jour…) reste propre à la question
    const erreurDe = x => { const e = new Error(x.error || 'Erreur'); e.status = x.status; e.code = x.code; return e; };
    const res = await quizApi('/api/quiz/reponses', { method: 'POST', body: JSON.stringify({ reponses: session.questions.map((q, k) => ({ id: q.id, reponse: repDe(q, k) })) }) })
      .then(j => session.questions.map((q, k) => { const x = j.resultats?.[k]; return !x ? { e: new Error('Erreur') } : x.error ? { e: erreurDe(x) } : { d: x }; }),
        e => session.questions.map(() => ({ e })));
    const prog = { ...session.prog }, recap = [], corrections = {}, lignes = [];
    let score = 0, premiereErreur = null;
    res.forEach(({ d, e }, k) => {
      const q = session.questions[k];
      if (e) { premiereErreur = premiereErreur || e; return; }
      const { s, msg } = quizEnregistrer(prog[q.matiere] || {}, q, d.correct);
      prog[q.matiere] = { ...(prog[q.matiere] || {}), [q.notion]: s };
      lignes.push({ matiere: q.matiere, notion: q.notion, ok: s.ok, vus: s.vus, erreurs: s.erreurs || 0, fois: s.fois, due: s.due || 0, maitrise: !!s.maitrise, derniere_ok: s.derniere_ok, derniere_at: s.derniere_at });
      corrections[k] = { ...d, reponse: repDe(q, k), msg };
      if (d.correct) score++;
      recap.push({ id: q.id, q: q.question, theme: q.theme, ok: d.correct, attendu: d.attendu, niveau: q.niveau, matiere: q.matiere });
    });
    // Progression enregistrée, puis série aléatoire suivante préparée d'avance (elle tient compte de ces réponses)
    (lignes.length ? sbClient.rpc('quiz_progres_fusion', { p_lignes: lignes }) : Promise.resolve()).then(preparerAleatoire, preparerAleatoire);
    const S = { ...session, prog, recap, score, corrections };
    setSession(S); setSoumission('faite');
    if (premiereErreur) setErreur(premiereErreur);
    if (recap.length) { compterReponses(recap.length); enregistrerSerie(S); }
    document.querySelector('[data-quiz-haut]')?.scrollIntoView({ behavior: 'smooth' });
  };

  const suivante = async () => {
    const fin = session.i >= session.questions.length - 1;
    setCorrection(null); setSaisie(''); setMots([]);
    if (!fin) { setSession(S => ({ ...S, i: S.i + 1 })); return; }
    terminer();
  };
  // Fin de série (ou arrêt quand les questions gratuites du jour sont faites) : résultat, et série enregistrée comme dans
  // le Quiz CRPE (historique, objectif du jour), une ligne par matière pour les questions aléatoires
  const terminer = async () => {
    setErreur(null); setCorrection(null);
    if (!session.recap.length) { setEtape('choix'); return; }
    setEtape('fin');
    enregistrerSerie(session);
  };
  const enregistrerSerie = async (session) => {
    const { data } = await sbClient.auth.getUser();
    if (!data?.user) return;
    const parMatiere = new Map();
    for (const x of session.recap) { if (!parMatiere.has(x.matiere)) parMatiere.set(x.matiere, []); parMatiere.get(x.matiere).push(x); }
    const lignes = [...parMatiere].map(([m, xs]) => ({ user_id: data.user.id, matiere: m, essai: false,
      niveau: ['facile', 'intermediaire', 'difficile'].map(n => [n, xs.filter(x => x.niveau === n).length]).sort((a, b) => b[1] - a[1])[0][0],
      score: xs.filter(x => x.ok).length, total: xs.length,
      details: xs.map(x => ({ id: x.id, question: x.q, theme: x.theme, ok: x.ok, attendu: x.attendu })) }));
    sbClient.from('quiz_series').insert(lignes).then(() => window.dispatchEvent(new Event(SERIE_EVT)), () => {});
  };

  const carte = 'bg-white border border-gray-200 rounded-[20px] p-5 min-[700px]:p-7 shadow-[0_8px_30px_rgba(0,0,0,.04)]';
  const nomMatiere = (m) => QUIZ_MATIERES_APP.find(x => x[0] === m);
  const titreMode = !mode ? '' : mode.type === 'aleatoire' ? '🎲 Questions aléatoires' : mode.type === 'erreurs' ? '🔁 Mes erreurs à refaire' : `${mode.emoji} ${mode.label}`;
  // Matières proposées, par épreuve : Bac + 5 (externe Bac + 5 et premier concours interne, voir concoursAvecDomaines), épreuves écrites disciplinaires (français, maths) et épreuve écrite d'application (4 domaines), à venir :
  // ses attendus ne sont pas ceux des questions du Bac + 3 ; Bac + 3, premières (français, maths) puis secondes épreuves d'admissibilité
  const bac5 = !concoursAvecDomaines(authUser?.user_metadata?.concours);
  const choixDe = (id) => { const m = nomMatiere(id); return { id, matieres: [id], label: m[1], emoji: m[2] }; };
  const groupesMatieres = bac5 ? [
    { titre: 'Épreuves écrites disciplinaires', items: [choixDe('francais'), choixDe('mathematiques')] },
    { titre: 'Épreuve écrite d’application', bientot: true, items: [
      { id: 'hg', matieres: ['histoire_geographie'], label: 'Histoire, géographie', emoji: '🌍' },
      choixDe('emc'), choixDe('arts'),
      { id: 'sciences', matieres: ['svt', 'physique_chimie', 'technologie'], label: 'Sciences et technologie', emoji: '🔬' }] },
  ] : [
    { titre: 'Premières épreuves d’admissibilité', items: [choixDe('francais'), choixDe('mathematiques')] },
    { titre: 'Secondes épreuves d’admissibilité', items: secondesEpreuvesBac3(authUser).map(m => choixDe(m[0])) },
  ];
  const retour = (vers, txt) => <button onClick={() => { setEtape(vers); setErreur(null); }} className="mb-3 text-sm font-semibold text-indigo-700 hover:underline">← {txt}</button>;
  // Choix du niveau de difficulté
  const choixNiveau = (
    <div className="mt-4" role="group" aria-label="Niveau de difficulté">
      <p className="text-gray-700 font-semibold">Niveau de difficulté</p>
      <div className="mt-2 grid grid-cols-2 min-[600px]:grid-cols-4 gap-2">
        {QUIZ_NIVEAUX.map(([v, lib, bientot]) => (
          <button key={v} type="button" disabled={bientot} aria-pressed={niveau === v} onClick={() => setNiveau(v)}
            className={`min-h-[48px] px-2 rounded-xl border-2 text-[15px] font-bold transition-colors ${bientot ? 'border-gray-100 text-gray-400 cursor-not-allowed'
              : niveau === v ? 'border-indigo-600 bg-indigo-50 text-indigo-800' : 'border-gray-200 text-gray-700 hover:border-indigo-300'}`}>
            {lib}{bientot && <span className="block text-[10.5px] font-bold uppercase tracking-wide text-gray-400">À venir</span>}
          </button>
        ))}
      </div>
    </div>
  );

  // Objectif du jour : questions faites / à faire, ce qu'il reste, puis le bonus
  const objectif = quizCible != null && (
    <div className={`rounded-[18px] border px-5 py-4 ${atteint ? 'bg-emerald-50 border-emerald-200' : 'bg-indigo-50/60 border-indigo-100'}`}>
      <div className="flex items-baseline justify-between gap-3">
        <b className="text-gray-900">🎯 Objectif du jour : {nfr(quizCible)} questions</b>
        <span className="tabular-nums font-bold text-gray-900">{faites != null ? nfr(Math.min(faites, quizCible)) : '…'}<span className="text-gray-400 font-semibold"> / {nfr(quizCible)}</span></span>
      </div>
      <div className="mt-2 h-2 rounded-full bg-white overflow-hidden">
        <i className={`block h-full transition-[width] duration-500 ${atteint ? 'bg-emerald-500' : 'bg-indigo-600'}`} style={{ width: `${faites != null && quizCible ? Math.min(100, faites / quizCible * 100) : 0}%` }} />
      </div>
      <p className="mt-2 text-sm text-gray-600">
        {faites == null ? ' ' : atteint
          ? <>✅ <b>Objectif atteint !</b> {faites > quizCible ? <>🎁 Bonus : <b>+{nfr(faites - quizCible)}</b> question{faites - quizCible > 1 ? 's' : ''}.</> : 'Les questions en plus sont du bonus 🎁'}</>
          : <>Encore <b>{nfr(quizCible - faites)}</b> question{quizCible - faites > 1 ? 's' : ''} pour atteindre votre objectif.</>}
      </p>
    </div>
  );
  // Rappel compact pendant la série
  const pastille = quizCible != null && faites != null && (
    <span className={`text-xs font-bold rounded-full px-2.5 py-1 tabular-nums ${atteint ? 'bg-emerald-50 text-emerald-700' : 'bg-indigo-50 text-indigo-700'}`}>
      {!atteint ? `🎯 ${nfr(faites)} / ${nfr(quizCible)} aujourd'hui` : faites > quizCible ? `🎁 Bonus +${nfr(faites - quizCible)}` : '✅ Objectif atteint'}
    </span>
  );

  // Erreurs d'accès : test de positionnement à faire, questions gratuites du jour épuisées, connexion
  const blocErreur = erreur && (
    <div className={`${carte} text-center`}>
      <div className="text-4xl">{erreur.code === 'quota' ? '⏳' : erreur.code === 'paiement' ? '🧭' : '⚠️'}</div>
      <p className="mt-3 text-gray-800 font-semibold">
        {erreur.code === 'paiement' ? 'Le quiz se débloque après le test de positionnement : 15 minutes pour savoir où vous en êtes, matière par matière.'
          : erreur.code === 'quota' ? erreur.message
          : erreur.status === 401 ? 'Votre session a expiré : reconnectez-vous.'
          : 'Le quiz n’a pas pu être chargé. Réessayez dans un instant.'}
      </p>
      {erreur.code === 'quota' && session?.recap?.length > 0 && (
        <button onClick={terminer} className="mt-4 inline-flex min-h-[46px] items-center px-6 rounded-xl bg-indigo-600 text-white font-bold">Voir mon résultat ({session.recap.length} question{session.recap.length > 1 ? 's' : ''})</button>
      )}
      {erreur.code === 'paiement' && <a href="/quizapp" className="mt-4 inline-flex min-h-[46px] items-center px-6 rounded-xl bg-indigo-600 text-white font-bold no-underline">Faire le test de positionnement →</a>}
    </div>
  );

  // Série aléatoire affichée d'un coup : 10 questions, réponses libres dans l'ordre voulu, puis « Soumission finale »
  const serieComplete = () => {
    const n = session.questions.length, faite = soumission === 'faite', C = session.corrections || {};
    if (!n) return <div className={carte}>Aucune question disponible pour le moment.</div>;
    const nbRep = session.questions.filter((q, k) => repDe(q, k)).length;
    // Erreurs à refaire : 10 par 10, puis les 10 suivantes
    const revoir = mode?.type === 'erreurs', page = mode?.page || 0, resteErreurs = revoir ? Math.max(0, mode.items.length - (page + 1) * QUIZ_SESSION) : 0;
    const parMatiere = mode?.type === 'matiere';
    const titreSerie = revoir ? `🔁 Mes erreurs à refaire${mode.items.length > QUIZ_SESSION ? ` · ${page * QUIZ_SESSION + 1}-${page * QUIZ_SESSION + n} sur ${mode.items.length}` : ''}` : parMatiere ? `${mode.emoji} ${mode.label}` : '🎲 Questions aléatoires';
    const boutonsSuite = (
      <div className="flex flex-col min-[600px]:flex-row gap-2 justify-center">
        {revoir
          ? resteErreurs > 0
            ? <button onClick={() => lancer({ ...mode, page: page + 1 })} className="min-h-[48px] px-6 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold">{Math.min(QUIZ_SESSION, resteErreurs)} erreur{Math.min(QUIZ_SESSION, resteErreurs) > 1 ? 's' : ''} suivante{Math.min(QUIZ_SESSION, resteErreurs) > 1 ? 's' : ''} →</button>
            : <button onClick={() => lancer({ type: 'aleatoire' })} className="min-h-[48px] px-6 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold">🎲 {QUIZ_SESSION} questions aléatoires →</button>
          : <button onClick={() => lancer(parMatiere ? mode : { type: 'aleatoire' })} className="min-h-[48px] px-6 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold">{QUIZ_SESSION} questions de plus →</button>}
        <button onClick={() => setEtape('choix')} className="min-h-[48px] px-6 rounded-xl border border-gray-200 text-gray-700 font-bold hover:bg-gray-50">{parMatiere ? 'Changer de matière' : 'Changer de mode'}</button>
      </div>
    );
    const pc = session.recap.length ? session.score / session.recap.length : 0;
    return (
      <div className="flex flex-col gap-3.5">
        <div data-quiz-haut className={faite ? `${carte} text-center` : carte}>
          {faite ? (
            <>
              <div className="text-5xl">{pc >= 0.8 ? '🏆' : pc >= 0.5 ? '👏' : '💪'}</div>
              <h1 className="mt-3 text-2xl font-bold text-gray-900">{session.score} / {session.recap.length} bonnes réponses</h1>
              <p className="mt-1 text-gray-500">{titreSerie} · corrections ci-dessous</p>
              {objectif && <div className="mt-4 text-left">{objectif}</div>}
              <div className="mt-5">{boutonsSuite}</div>
            </>
          ) : (
            <>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <b className="text-lg text-gray-900">{titreSerie}</b>
                {pastille}
              </div>
              <p className="mt-1 text-sm text-gray-500">{revoir ? <>{n} question{n > 1 ? 's' : ''} que vous aviez ratée{n > 1 ? 's' : ''}. Répondez dans l'ordre que vous voulez, puis cliquez sur <b>Soumission finale</b> pour être corrigé·e.</> : <>{n} questions {niveau === 'melange' ? <>de <b>niveaux mélangés</b></> : <>de niveau <b>{QUIZ_NIVEAUX.find(x => x[0] === niveau)?.[1]}</b></>}{parMatiere ? ` en ${mode.label.toLowerCase()}` : ', toutes matières confondues'}. Répondez dans l'ordre que vous voulez, puis cliquez sur <b>Soumission finale</b> pour être corrigé·e.</>}</p>
              <div className="mt-3 h-1.5 rounded-full bg-gray-100 overflow-hidden"><i className="block h-full bg-indigo-600 transition-[width]" style={{ width: `${nbRep / n * 100}%` }} /></div>
              <p className="mt-1.5 text-xs font-semibold text-gray-500 tabular-nums">{nbRep} / {n} répondue{nbRep > 1 ? 's' : ''}</p>
            </>
          )}
        </div>

        {session.questions.map((q, k) => {
          const mq = nomMatiere(q.matiere), c = C[k], r = reps[k];
          const setR = (v) => !faite && setReps(R => ({ ...R, [k]: v }));
          return (
            <div key={q.id} className={carte}>
              <div className="flex items-start justify-between gap-3 text-sm">
                <QuizEtiquettes q={q} mq={mq} />
                <span className="font-bold text-gray-900 tabular-nums whitespace-nowrap">{faite && c ? (c.correct ? '✅' : '❌') : ''} {k + 1} / {n}</span>
              </div>
              <p className="mt-3 text-[16.5px] leading-relaxed text-gray-900 font-semibold whitespace-pre-line">{q.question}</p>

              {q.type === 'qcm' && (
                <div className="mt-3.5 flex flex-col gap-2">
                  {q.choixAffiches.map(ch => {
                    const choisi = r === ch;
                    const etat = !faite || !c ? (choisi ? 'choisi' : '') : ch === c.attendu || (choisi && c.correct) ? 'ok' : choisi ? 'ko' : 'neutre';
                    return (
                      <button key={ch} disabled={faite || soumission === 'envoi'} onClick={() => setR(choisi ? '' : ch)} aria-pressed={choisi}
                        className={`text-left px-4 py-3 rounded-xl border-2 text-[15px] transition-colors ${
                          etat === 'ok' ? 'border-emerald-500 bg-emerald-50 text-emerald-900 font-semibold'
                          : etat === 'ko' ? 'border-rose-400 bg-rose-50 text-rose-900'
                          : etat === 'neutre' ? 'border-gray-100 text-gray-400'
                          : etat === 'choisi' ? 'border-indigo-600 bg-indigo-50 text-indigo-900 font-semibold'
                          : 'border-gray-200 hover:border-indigo-400 hover:bg-indigo-50/40 text-gray-800'}`}>
                        {ch}
                      </button>
                    );
                  })}
                </div>
              )}

              {q.type === 'numerique' && (
                <input value={typeof r === 'string' ? r : ''} onChange={e => setR(e.target.value)} disabled={faite || soumission === 'envoi'} inputMode="decimal" placeholder="Votre réponse"
                  className="mt-3.5 w-full min-[600px]:w-72 px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-indigo-500 outline-none text-[16px] disabled:bg-gray-50" />
              )}

              {q.type === 'cliquer_mot' && (
                <>
                  <p className="mt-3 text-sm text-gray-500">Cliquez sur le ou les mots.</p>
                  <div className="mt-2 flex flex-wrap gap-1.5 text-[16px]">
                    {(q.choix || []).map((t, i) => /[\wÀ-ÿ]/.test(t) ? (
                      <button key={i} disabled={faite || soumission === 'envoi'} onClick={() => { const a = Array.isArray(r) ? r : []; setR(a.includes(i) ? a.filter(x => x !== i) : [...a, i]); }}
                        className={`px-2 py-1 rounded-lg border ${Array.isArray(r) && r.includes(i) ? 'bg-indigo-600 border-indigo-600 text-white' : 'border-gray-200 hover:border-indigo-300'}`}>{t}</button>
                    ) : <span key={i} className="py-1">{t}</span>)}
                  </div>
                </>
              )}

              {faite && c && (
                <div className={`mt-4 rounded-xl px-4 py-3.5 ${c.correct ? 'bg-emerald-50 text-emerald-900' : 'bg-rose-50 text-rose-900'}`}>
                  <b className="block">{c.correct ? '✅ Bonne réponse !' : `❌ ${c.reponse ? 'Réponse attendue' : 'Sans réponse. Réponse attendue'} : ${c.attendu}`}</b>
                  {c.explication && <p className="mt-1.5 text-[14.5px] leading-relaxed whitespace-pre-line">{c.explication}</p>}
                  <p className="mt-2 text-[13px] opacity-80">{c.msg}</p>
                </div>
              )}
              {faite && !c && <p className="mt-4 text-sm text-gray-400">Question non corrigée.</p>}
            </div>
          );
        })}

        {erreur && <div>{blocErreur}</div>}
        <div className={carte}>
          {faite ? boutonsSuite : (
            <>
              {soumission === 'confirmer' && nbRep < n && (
                <p className="mb-3 text-sm text-amber-800 bg-amber-50 rounded-xl px-4 py-3">⚠️ {n - nbRep} question{n - nbRep > 1 ? 's' : ''} sans réponse : {n - nbRep > 1 ? 'elles compteront' : 'elle comptera'} comme fausse{n - nbRep > 1 ? 's' : ''}. Cliquez de nouveau pour confirmer.</p>
              )}
              <button onClick={soumettreTout} disabled={soumission === 'envoi'}
                className="w-full min-h-[52px] rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-[16px] font-bold disabled:opacity-60 inline-flex items-center justify-center gap-2">
                {soumission === 'envoi' ? <><Loader2 className="w-5 h-5 animate-spin" /> Correction…</> : soumission === 'confirmer' && nbRep < n ? 'Confirmer la soumission finale' : `Soumission finale (${nbRep} / ${n})`}
              </button>
            </>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="flex-1 overflow-y-auto px-4 pt-6 pb-28">
      {bravo && (
        <div className="fixed inset-0 z-[60] bg-gray-900/40 backdrop-blur-[2px] flex items-end min-[700px]:items-center justify-center" role="dialog" aria-modal="true" aria-labelledby="quiz-bravo-titre">
          <div className="bg-white w-full max-w-[440px] rounded-t-[28px] min-[700px]:rounded-[28px] shadow-2xl px-6 pt-8 pb-6 text-center">
            <div className="text-6xl">🎉</div>
            <h2 id="quiz-bravo-titre" className="mt-3 text-[22px] font-bold text-gray-900">Objectif du jour atteint !</h2>
            <p className="mt-2 text-gray-600 leading-relaxed">Bravo, vous avez répondu à vos <b>{nfr(quizCible)} questions</b> aujourd'hui. Votre régularité, c'est ce qui fera la différence le jour des écrits 💪</p>
            <p className="mt-3 text-gray-600 leading-relaxed">À partir de maintenant, c'est du <b>bonus 🎁</b> : chaque question en plus vous fait prendre de l'avance sur votre programme.</p>
            <button onClick={() => setBravo(false)} className="mt-6 w-full h-[52px] rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white text-[16px] font-bold">Continuer en bonus →</button>
          </div>
        </div>
      )}
      <div className="max-w-[760px]">
        {etape === 'choix' && (
          <>
            <h1 className="text-2xl font-bold text-gray-900">Quiz CRPE</h1>
            {objectif && <div className="mt-4">{objectif}</div>}
            {choixNiveau}
            <button onClick={() => lancer({ type: 'aleatoire' })} className={`${carte} mt-5 w-full text-left hover:border-indigo-300 transition`}>
              <span className="text-3xl">🎲</span>
              <b className="block mt-2 text-lg text-gray-900">Questions aléatoires</b>
              <span className="block mt-1 text-sm text-gray-500">{QUIZ_SESSION} questions toutes matières confondues, sur chacune de vos épreuves</span>
            </button>
            {/* Ou une matière : épreuve (admissibilité ; admission à venir), puis la matière, sur la même page */}
            <p className="mt-6 text-gray-700 font-semibold">Ou choisissez une matière ({QUIZ_SESSION} questions sur cette matière)</p>
            <div className="mt-2 grid grid-cols-2 gap-2 max-w-[420px]" role="group" aria-label="Épreuve">
              <button type="button" aria-pressed="true" className="min-h-[48px] px-2 rounded-xl border-2 text-[15px] font-bold border-indigo-600 bg-indigo-50 text-indigo-800">📝 Admissibilité</button>
              <button type="button" disabled className="min-h-[48px] px-2 rounded-xl border-2 text-[15px] font-bold border-gray-100 text-gray-400 cursor-not-allowed">
                🎤 Admission<span className="block text-[10.5px] font-bold uppercase tracking-wide text-gray-400">À venir</span>
              </button>
            </div>
            {groupesMatieres.filter(g => g.items.length).map(g => (
              <section key={g.titre} className="mt-6">
                <h2 className="text-[13px] font-extrabold uppercase tracking-wide text-gray-500">{g.titre}{g.bientot && <span className="ml-2 align-middle text-[11px] font-bold normal-case tracking-normal bg-gray-100 text-gray-500 rounded-full px-2 py-0.5">À venir</span>}</h2>
                <div className="mt-2.5 grid min-[600px]:grid-cols-2 gap-3">
                  {g.items.map(c => {
                    const t = c.matieres.reduce((a, m) => ({ q: a.q + (totaux?.[m]?.questions || 0), n: a.n + (totaux?.[m]?.notions || 0) }), { q: 0, n: 0 });
                    return (
                      <button key={c.id} disabled={g.bientot} onClick={() => lancer({ type: 'matiere', ...c })} className={`flex items-center gap-3.5 text-left bg-white border border-gray-200 rounded-[18px] p-4 transition ${g.bientot ? 'opacity-50 cursor-not-allowed' : 'hover:border-indigo-300 hover:shadow-sm'}`}>
                        <span className="text-2xl w-11 h-11 grid place-items-center rounded-xl bg-gray-50">{c.emoji}</span>
                        <span className="min-w-0">
                          <b className="block text-[15px] text-gray-900">{c.label}</b>
                          <small className="block text-[13px] text-gray-500">{g.bientot ? 'À venir' : t.q ? `${nfr(t.q)} questions · ${nfr(t.n)} notions` : ' '}</small>
                        </span>
                      </button>
                    );
                  })}
                </div>
              </section>
            ))}
          </>
        )}

        {etape === 'session' && (
          <>
            {retour('choix', 'Quiz')}
            {erreur && !session ? blocErreur : !session ? (
              <div className={`${carte} flex items-center gap-3 text-gray-500`}><Loader2 className="w-5 h-5 animate-spin" /> Préparation de vos {QUIZ_SESSION} questions…</div>
            ) : mode ? serieComplete() : (() => {
              const q = session.questions[session.i];
              if (!q) return <div className={carte}>{mode?.type === 'erreurs' ? 'Ces questions ne sont plus disponibles.' : 'Aucune question disponible pour le moment.'}</div>;
              const n = session.questions.length, mq = nomMatiere(q.matiere);
              return (
                <div className={carte}>
                  <div className="flex flex-wrap items-start justify-between gap-2 text-sm">
                    <QuizEtiquettes q={q} mq={mq} />
                    <span className="flex items-center gap-2">{pastille}<span className="font-bold text-gray-900 tabular-nums">{session.i + 1} / {n}</span></span>
                  </div>
                  <div className="mt-2 h-1.5 rounded-full bg-gray-100 overflow-hidden"><i className="block h-full bg-indigo-600 transition-[width]" style={{ width: `${(session.i + (correction ? 1 : 0)) / n * 100}%` }} /></div>
                  <p className="mt-5 text-[17px] leading-relaxed text-gray-900 font-semibold whitespace-pre-line">{q.question}</p>

                  {q.type === 'qcm' && (
                    <div className="mt-4 flex flex-col gap-2.5">
                      {q.choixAffiches.map(c => {
                        const etat = !correction ? '' : c === correction.attendu || c === correction.reponse && correction.correct ? 'ok' : c === correction.reponse ? 'ko' : 'neutre';
                        return (
                          <button key={c} disabled={!!correction || envoi} onClick={() => repondre(c)}
                            className={`text-left px-4 py-3.5 rounded-xl border-2 text-[15px] transition-colors ${
                              etat === 'ok' ? 'border-emerald-500 bg-emerald-50 text-emerald-900 font-semibold'
                              : etat === 'ko' ? 'border-rose-400 bg-rose-50 text-rose-900'
                              : etat === 'neutre' ? 'border-gray-100 text-gray-400'
                              : 'border-gray-200 hover:border-indigo-400 hover:bg-indigo-50/40 text-gray-800'}`}>
                            {c}
                          </button>
                        );
                      })}
                    </div>
                  )}

                  {q.type === 'numerique' && !correction && (
                    <form className="mt-4 flex flex-wrap gap-2" onSubmit={e => { e.preventDefault(); if (saisie.trim()) repondre(saisie.trim()); }}>
                      <input value={saisie} onChange={e => setSaisie(e.target.value)} inputMode="decimal" autoFocus placeholder="Votre réponse"
                        className="flex-1 min-w-[160px] px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-indigo-500 outline-none text-[16px]" />
                      <button type="submit" disabled={envoi || !saisie.trim()} className="px-5 py-3 rounded-xl bg-indigo-600 text-white font-bold disabled:opacity-40">Valider</button>
                      <button type="button" disabled={envoi} onClick={() => repondre('')} className="px-4 py-3 rounded-xl text-gray-500 font-semibold hover:bg-gray-50">Je ne sais pas</button>
                    </form>
                  )}

                  {q.type === 'cliquer_mot' && (
                    <>
                      <p className="mt-3 text-sm text-gray-500">Cliquez sur le ou les mots, puis validez.</p>
                      <div className="mt-2 flex flex-wrap gap-1.5 text-[16px]">
                        {(q.choix || []).map((t, k) => /[\wÀ-ÿ]/.test(t) ? (
                          <button key={k} disabled={!!correction} onClick={() => setMots(m => m.includes(k) ? m.filter(x => x !== k) : [...m, k])}
                            className={`px-2 py-1 rounded-lg border ${mots.includes(k) ? 'bg-indigo-600 border-indigo-600 text-white' : 'border-gray-200 hover:border-indigo-300'}`}>{t}</button>
                        ) : <span key={k} className="py-1">{t}</span>)}
                      </div>
                      {!correction && (
                        <div className="mt-4 flex gap-2">
                          <button disabled={envoi || !mots.length} onClick={() => repondre([...mots].sort((a, b) => a - b).join(','))} className="px-5 py-3 rounded-xl bg-indigo-600 text-white font-bold disabled:opacity-40">Valider</button>
                          <button disabled={envoi} onClick={() => repondre('')} className="px-4 py-3 rounded-xl text-gray-500 font-semibold hover:bg-gray-50">Je ne sais pas</button>
                        </div>
                      )}
                    </>
                  )}

                  {envoi && <p className="mt-4 text-sm text-gray-400 flex items-center gap-2"><Loader2 className="w-4 h-4 animate-spin" /> Correction…</p>}
                  {erreur && session && <div className="mt-4">{blocErreur}</div>}

                  {correction && (
                    <div className="mt-5">
                      <div className={`rounded-xl px-4 py-3.5 ${correction.correct ? 'bg-emerald-50 text-emerald-900' : 'bg-rose-50 text-rose-900'}`}>
                        <b className="block">{correction.correct ? '✅ Bonne réponse !' : `❌ Réponse attendue : ${correction.attendu}`}</b>
                        {correction.explication && <p className="mt-1.5 text-[14.5px] leading-relaxed whitespace-pre-line">{correction.explication}</p>}
                        <p className="mt-2 text-[13px] opacity-80">{correction.msg}</p>
                      </div>
                      <button onClick={suivante} className="mt-4 w-full min-[600px]:w-auto min-h-[48px] px-6 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold">
                        {session.i >= n - 1 ? 'Voir ma note' : 'Question suivante →'}
                      </button>
                    </div>
                  )}
                </div>
              );
            })()}
          </>
        )}

        {etape === 'fin' && session && (
          <div className={`${carte} text-center`}>
            <div className="text-5xl">{session.score / session.recap.length >= 0.8 ? '🏆' : session.score / session.recap.length >= 0.5 ? '👏' : '💪'}</div>
            <h1 className="mt-3 text-2xl font-bold text-gray-900">{session.score} / {session.recap.length} bonnes réponses</h1>
            <p className="mt-1 text-gray-500">{titreMode} · série terminée</p>
            {objectif && <div className="mt-4 text-left">{objectif}</div>}
            <ul className="mt-5 text-left flex flex-col gap-1.5 max-h-[280px] overflow-y-auto">
              {session.recap.map((x, k) => (
                <li key={k} className="flex gap-2 text-sm text-gray-700"><span>{x.ok ? '✅' : '❌'}</span><span className="line-clamp-2">{x.q}</span></li>
              ))}
            </ul>
            <div className="mt-6 flex flex-col min-[600px]:flex-row gap-2 justify-center">
              <button onClick={() => lancer(mode?.type === 'erreurs' ? { type: 'aleatoire' } : mode)} className="min-h-[48px] px-6 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold">
                {mode?.type === 'erreurs' ? `${QUIZ_SESSION} questions aléatoires →` : `${QUIZ_SESSION} questions de plus →`}
              </button>
              <button onClick={() => setEtape('choix')} className="min-h-[48px] px-6 rounded-xl border border-gray-200 text-gray-700 font-bold hover:bg-gray-50">
                {mode?.type === 'matiere' ? 'Changer de matière' : 'Changer de mode'}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// ErreursQuizView — « Réviser mes erreurs » › « Erreurs du quiz » : les questions du quiz dont la dernière réponse était fausse
// (séries enregistrées dans quiz_series, Quiz CRPE compris), avec la réponse attendue, par matière ; on peut les refaire
// par séries de 10.
// ---------------------------------------------------------------------------
function ErreursQuizView({ onRefaire }) {
  const [erreurs, setErreurs] = useState(null);
  const [filtre, setFiltre] = useState('toutes');
  const [pageListe, setPageListe] = useState(0);
  useEffect(() => {
    let fini = false;
    (async () => {
      const { data: u } = await sbClient.auth.getUser();
      if (!u?.user) { if (!fini) setErreurs([]); return; }
      const { data } = await sbClient.from('quiz_series').select('matiere, created_at, details').eq('user_id', u.user.id)
        .order('created_at', { ascending: false }).limit(500);
      // Dernière réponse à chaque question (séries de la plus récente à la plus ancienne) : on garde celles qui sont fausses
      const derniere = new Map();
      for (const s of data || []) for (const d of Array.isArray(s.details) ? s.details : []) {
        if (d?.id && !derniere.has(d.id)) derniere.set(d.id, { ...d, matiere: s.matiere, at: s.created_at });
      }
      if (!fini) setErreurs([...derniere.values()].filter(d => d.ok === false && QUIZ_MATIERES_APP.some(m => m[0] === d.matiere)));
    })().catch(() => { if (!fini) setErreurs([]); });
    return () => { fini = true; };
  }, []);

  if (erreurs === null) return <div className="flex-1 flex items-center justify-center"><Loader2 className="w-6 h-6 text-indigo-500 animate-spin" /></div>;
  const presentes = QUIZ_MATIERES_APP.filter(m => erreurs.some(e => e.matiere === m[0]));
  const liste = filtre === 'toutes' ? erreurs : erreurs.filter(e => e.matiere === filtre);
  const pill = (on) => `px-3.5 py-1.5 rounded-full text-[13px] font-bold border transition-colors ${on ? 'bg-indigo-600 border-indigo-600 text-white' : 'bg-white border-gray-200 text-gray-600 hover:border-indigo-300'}`;
  const pages = Math.max(1, Math.ceil(liste.length / QUIZ_SESSION)), pg = Math.min(pageListe, pages - 1);
  const visibles = liste.slice(pg * QUIZ_SESSION, (pg + 1) * QUIZ_SESSION);
  return (
    <div className="flex-1 overflow-y-auto px-4 pt-6 pb-24">
      <h1 className="text-[26px] font-bold text-gray-900 tracking-tight">Erreurs du quiz</h1>
      <p className="text-sm text-gray-500 mt-1 mb-5 leading-relaxed">Les questions du quiz auxquelles vous avez mal répondu la dernière fois, avec la bonne réponse. Refaites-les : une question réussie sort de la liste.</p>
      {!erreurs.length ? (
        <EmptyState icon={Target} title="Aucune erreur à revoir" subtitle="Les questions du quiz que vous ratez apparaîtront ici, avec la bonne réponse, pour les refaire." />
      ) : (
        <>
          <div className="bg-white border border-gray-200 rounded-[18px] px-5 py-[18px] mb-3.5 shadow-[0_1px_2px_rgba(16,24,40,.04),0_6px_18px_rgba(16,24,40,.04)]">
            <p className="text-2xl font-bold text-rose-600">{nfr(liste.length)}</p>
            <p className="text-xs text-gray-500">question{liste.length > 1 ? 's' : ''} à revoir</p>
            {presentes.length > 1 && (
              <div className="flex flex-wrap gap-2 mt-4">
                <button onClick={() => { setFiltre('toutes'); setPageListe(0); }} className={pill(filtre === 'toutes')}>Toutes</button>
                {presentes.map(([id, label, emoji]) => <button key={id} onClick={() => { setFiltre(id); setPageListe(0); }} className={pill(filtre === id)}>{emoji} {label}</button>)}
              </div>
            )}
            <button onClick={() => onRefaire(liste.map(e => ({ id: e.id, matiere: e.matiere })))}
              className="mt-4 w-full min-[600px]:w-auto min-h-[46px] px-6 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold">
              🔁 Refaire {liste.length > QUIZ_SESSION ? `mes erreurs, ${QUIZ_SESSION} par ${QUIZ_SESSION}` : liste.length > 1 ? `ces ${liste.length} questions` : 'cette question'} →
            </button>
          </div>
          <ul className="flex flex-col gap-2.5">
            {visibles.map(e => {
              const m = QUIZ_MATIERES_APP.find(x => x[0] === e.matiere);
              return (
                <li key={e.id} className="bg-white border border-gray-200 rounded-[16px] px-4 py-3.5">
                  <p className="text-xs font-semibold text-gray-400">{m?.[2]} {m?.[1]}{e.theme ? ` · ${e.theme}` : ''} · {new Date(e.at).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' })}</p>
                  <p className="mt-1 text-[15px] text-gray-900 font-semibold whitespace-pre-line">{e.question}</p>
                  {e.attendu != null && e.attendu !== '' && <p className="mt-1.5 text-sm text-emerald-800">✅ Réponse attendue : <b>{String(e.attendu)}</b></p>}
                </li>
              );
            })}
          </ul>
          {pages > 1 && (
            <div className="mt-4 flex items-center justify-between gap-3">
              <button disabled={pg === 0} onClick={() => setPageListe(pg - 1)} className="min-h-[42px] px-4 rounded-xl border border-gray-200 bg-white text-sm font-bold text-gray-700 disabled:opacity-40">← 10 précédentes</button>
              <span className="text-sm font-semibold text-gray-500 tabular-nums">{pg * QUIZ_SESSION + 1}-{pg * QUIZ_SESSION + visibles.length} sur {liste.length}</span>
              <button disabled={pg >= pages - 1} onClick={() => setPageListe(pg + 1)} className="min-h-[42px] px-4 rounded-xl border border-gray-200 bg-white text-sm font-bold text-gray-700 disabled:opacity-40">10 suivantes →</button>
            </div>
          )}
        </>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// ParcoursView — « Mon parcours » : étapes de PARCOURS_JOURS jours. Chaque étape mélange un groupe de notions de
// français et un groupe de notions de maths (thèmes du programme, en 5e, 4e et 3e), puis se termine par un sujet
// blanc sur les notions vues (à venir). Le parcours démarre au clic ; la date est gardée dans le compte
// (user_metadata.parcours_passcrpe_debut) pour être la même sur tous les appareils.
// ---------------------------------------------------------------------------
const PARCOURS_JOURS = 15;
const PARCOURS_ETAPES = [
  { francais: ['grammaire'],   maths: ['Nombres et calculs'] },
  { francais: ['vocabulaire'], maths: ['Proportionnalité, fonctions'] },
  { francais: ['lecture'],     maths: ['Espace et géométrie'] },
  { francais: ['ecriture'],    maths: ['Organisation et gestion de données et probabilités', 'La pensée informatique'] },
];
const PARCOURS_CLASSES = [['5eme', '5e'], ['4eme', '4e'], ['3eme', '3e']];
const jourLocal = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const ajouterJours = (iso, n) => { const d = new Date(`${iso}T00:00:00`); d.setDate(d.getDate() + n); return d; };
const dateCourte = (d) => d.toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' });

// Groupes de notions du parcours (ceux qu'on peut lancer) : matière, id, libellé, thème de la banque
const groupesDe = (e) => [
  ...e.francais.map(id => ({ matiere: 'francais', id, label: FRANCAIS_TOPICS.find(t => t.id === id)?.label || id, thematique: TOPIC_TO_THEMATIQUE[id] })),
  ...e.maths.map(th => ({ matiere: 'maths', id: th, label: th, thematique: th })),
];
const GROUPES_PARCOURS = PARCOURS_ETAPES.flatMap(groupesDe);
const libelleCourt = (label) => label.split(' et ')[0].split(',')[0];
// Classe conseillée d'un groupe : la première (5e → 3e) qui a encore des notions à acquérir
const classeConseilleeDe = (progress, x) => {
  const p = progress?.groupes?.[`${x.matiere}|${x.thematique}`];
  return PARCOURS_CLASSES.find(([, c]) => { const pc = p?.parClasse?.[c]; return !pc || pc.acquises < pc.total; }) || PARCOURS_CLASSES[0];
};

// ---------------------------------------------------------------------------
// Objectif du jour (comme le Quiz CRPE) : au moins OBJ_PCT % des notions du parcours acquises d'ici le 28 février 2027
// (fin de l'étape 1, avant les écrits du 30 mars). Une notion est acquise par un exercice réussi (au moins NOTION_ACQUISE/10,
// en réécrivant jusqu'à MAX_TENTATIVES fois) : il faut donc au moins un exercice par notion restante, réparti sur les jours restants.
// ---------------------------------------------------------------------------
const OBJ_PCT = 70, FIN_ETAPE1 = '2027-02-28', DATE_ECRITS = '2027-03-30';
const SEANCE_MIN = 20, SEANCE_PAR_JOUR = 2;
const minuitLocal = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d.getTime(); };
// Calendrier par quinzaines (comme le Quiz CRPE) : de la date de départ (inscription, ou « Recommencer le parcours ») au 28 février,
// les groupes de notions du parcours, dans l'ordre des étapes, sont répartis sur les quinzaines selon leur nombre de questions :
// moins il reste de temps, plus une quinzaine en contient. Exercices du jour : questions pas encore faites des groupes de la
// quinzaine en cours (et des précédentes), divisées par les jours qui restent dans la quinzaine (aujourd'hui compris).
const QUINZAINE = 15;
let DEBUT_PLAN = null; // jour de départ du parcours (AAAA-MM-JJ), fixé par l'application
const setDebutPlan = (iso) => { DEBUT_PLAN = iso || null; };
// Découpe les groupes (dans l'ordre) en P quinzaines consécutives, au nombre de questions le plus égal possible
// (programmation dynamique). Moins de groupes que de quinzaines : un groupe toutes les quelques quinzaines, les autres pour réviser.
function decouperQuinzaines(poids, P) {
  const n = poids.length;
  if (n <= P) return poids.map((_, i) => Math.floor(i * P / n));
  if (poids.every(x => !x)) poids = poids.map(() => 1);
  const pre = [0]; poids.forEach(x => pre.push(pre[pre.length - 1] + x));
  const best = Array.from({ length: P + 1 }, () => Array(n + 1).fill(Infinity)), choix = Array.from({ length: P + 1 }, () => Array(n + 1).fill(0));
  best[0][0] = 0;
  for (let k = 1; k <= P; k++) for (let i = k; i <= n - (P - k); i++) for (let j = k - 1; j < i; j++) {
    const v = Math.max(best[k - 1][j], pre[i] - pre[j]); if (v < best[k][i]) { best[k][i] = v; choix[k][i] = j; }
  }
  const res = Array(n); let i = n;
  for (let k = P; k >= 1; k--) { const j = choix[k][i]; for (let x = j; x < i; x++) res[x] = k - 1; i = j; }
  return res;
}
function planQuinzaines(progress, debutIso = DEBUT_PLAN, finIso = FIN_ETAPE1) {
  const auj = new Date(`${jourLocal()}T00:00:00`);
  const fin = new Date(`${finIso}T00:00:00`);
  let debut = debutIso ? new Date(`${debutIso}T00:00:00`) : new Date(auj);
  if (Number.isNaN(debut.getTime()) || debut > auj) debut = new Date(auj);
  if (debut > fin) return null;
  const themes = GROUPES_PARCOURS.map(x => {
    const p = progress?.groupes?.[`${x.matiere}|${x.thematique}`];
    const q = p?.questions || 0;
    return { ...x, q, reste: Math.max(0, q - (p?.faites || 0)) };
  });
  const jours = Math.round((fin - debut) / 864e5) + 1;
  let P = Math.max(1, Math.ceil(jours / QUINZAINE));
  if (P > 1 && jours - (P - 1) * QUINZAINE < 8) P--; // fin de moins de 8 jours : rattachée à la quinzaine précédente
  const periodes = Array.from({ length: P }, (_, k) => {
    const a = new Date(debut); a.setDate(a.getDate() + k * QUINZAINE);
    let b = new Date(a); b.setDate(b.getDate() + QUINZAINE - 1); if (b > fin || k === P - 1) b = new Date(fin);
    return { n: k + 1, debut: a, fin: b, groupes: [], q: 0, reste: 0 };
  });
  decouperQuinzaines(themes.map(t => t.q), P).forEach((k, i) => { const t = themes[i], pe = periodes[k]; pe.groupes.push(t); pe.q += t.q; pe.reste += t.reste; });
  let k = periodes.findIndex(pe => auj >= pe.debut && auj <= pe.fin);
  if (k < 0) k = auj < periodes[0].debut ? 0 : P - 1;
  const resteDu = periodes.slice(0, k + 1).reduce((a, pe) => a + pe.reste, 0);
  const joursQ = Math.max(1, Math.round((periodes[k].fin - auj) / 864e5) + 1);
  periodes.forEach((pe, i) => { pe.etat = i < k ? 'fini' : i === k ? 'cours' : 'afaire'; });
  return { debut, fin, periodes, k, resteDu, joursQ, parJour: Math.ceil(resteDu / joursQ), jourDansQ: Math.round((auj - periodes[k].debut) / 864e5) + 1 };
}
function objectifJour(progress) {
  const tot = GROUPES_PARCOURS.reduce((a, x) => a + (progress?.groupes?.[`${x.matiere}|${x.thematique}`]?.total || 0), 0);
  const acq = GROUPES_PARCOURS.reduce((a, x) => a + (progress?.groupes?.[`${x.matiere}|${x.thematique}`]?.acquises || 0), 0);
  const m = minuitLocal();
  const faitesAuj = (progress?.reponses || []).filter(r => r.t === 1 && Date.parse(r.at) >= m).length;
  const objN = Math.ceil(tot * OBJ_PCT / 100), resteN = Math.max(0, objN - acq);
  const jFin = joursAvant(FIN_ETAPE1) >= 0 ? joursAvant(FIN_ETAPE1) + 1 : joursAvant(DATE_ECRITS); // jours restants, aujourd'hui compris
  const j = Math.max(1, jFin);
  const plan = progress?.groupes ? planQuinzaines(progress) : null;
  return {
    tot, acq, objN, resteN, faitesAuj, joursRestants: Math.max(0, jFin), plan,
    parJour: plan ? plan.parJour : jFin > 0 ? Math.ceil(resteN / j) : 0,
    parJour100: jFin > 0 ? Math.ceil(Math.max(0, tot - acq) / j) : 0,
  };
}
const parSeance = (parJour) => Math.ceil((parJour || 0) / SEANCE_PAR_JOUR);
const pluriel = (n, mot) => `${nfr(n)} ${mot}${n > 1 ? 's' : ''}`;

// ---------------------------------------------------------------------------
// Séances de 20 minutes chronométrées (comme le Quiz CRPE). La séance est gardée dans ce navigateur, par compte :
// le chrono tourne sur l'heure réelle, même en changeant d'écran, jusqu'à la fin ; seule la pause l'arrête.
// Une séance d'un autre jour repart de zéro. Chaque séance porte sur un groupe de notions du parcours, en alternant
// français et maths. Exercices comptés à partir des réponses enregistrées (1re tentative) depuis le début de la séance.
// ---------------------------------------------------------------------------
const SeanceContext = createContext(null);
const lireJSON = (k, def = null) => { try { const v = JSON.parse(localStorage.getItem(k)); return v ?? def; } catch { return def; } };
const ecrireJSON = (k, v) => { try { if (v == null) localStorage.removeItem(k); else localStorage.setItem(k, JSON.stringify(v)); } catch { /* navigation privée */ } };
const cleSeance = (uid) => `passcrpe_seance:${uid || ''}`;
const cleSeancesJour = (uid) => `passcrpe_seances:${uid || ''}:${jourLocal()}`;
const seanceChrono = (S) => {
  if (S.ecoule) return 'Temps écoulé';
  const r = Math.max(0, Math.ceil(((S.pause || Date.now()) < S.fin ? S.fin - (S.pause || Date.now()) : 0) / 1000));
  return `${Math.floor(r / 60)}:${String(r % 60).padStart(2, '0')}`;
};
const seancePct = (S) => Math.min(100, Math.max(0, ((S.pause || Date.now()) - S.debut) / (S.fin - S.debut) * 100));
const seanceTitre = (S) => (S.numero ? `Séance ${S.numero} / ${SEANCE_PAR_JOUR}` : 'Séance bonus');
// Bilan d'une séance à partir des réponses enregistrées entre son début et sa fin
function seanceBilan(S, progress) {
  const debut = S.debutReel, fin = (S.termineeA || Date.now()) + 15000;
  const toutes = progress?.reponses || [];
  const reps = toutes.filter(r => { const t = Date.parse(r.at); return t >= debut && t <= fin; });
  const exos = reps.filter(r => r.t === 1);
  const notes = exos.map(r => r.note).filter(n => n != null);
  // Notions acquises pendant la séance : au moins NOTION_ACQUISE/10 pendant la séance, jamais atteint avant
  const avant = new Set(toutes.filter(r => Date.parse(r.at) < debut && (r.note ?? 0) >= NOTION_ACQUISE).map(r => `${r.m}|${r.obj}`));
  const acquises = new Set(reps.filter(r => (r.note ?? 0) >= NOTION_ACQUISE && !avant.has(`${r.m}|${r.obj}`)).map(r => `${r.m}|${r.obj}`));
  return {
    exos: exos.length, reecritures: reps.length - exos.length, acquises: acquises.size,
    moyenne: notes.length ? Math.round(notes.reduce((a, b) => a + b, 0) / notes.length * 10) / 10 : null,
  };
}
// Groupe de la séance : matière différente du dernier groupe travaillé, premier groupe du parcours pas encore terminé
function choisirGroupeSeance(progress, derniereMatiere) {
  const pasFini = (x) => { const p = progress?.groupes?.[`${x.matiere}|${x.thematique}`]; return !p || !p.total || p.acquises < p.total; };
  const cand = GROUPES_PARCOURS.filter(pasFini);
  const liste = cand.length ? cand : GROUPES_PARCOURS;
  return liste.find(x => x.matiere !== derniereMatiere) || liste[0];
}

function useSeance(uid, progress, lancerGroupe) {
  const [seance, setSeanceEtat] = useState(() => lireJSON(cleSeance(uid)));
  const [rapport, setRapport] = useState(null);
  const [, setTic] = useState(0);
  const setSeance = (s) => { ecrireJSON(cleSeance(uid), s); setSeanceEtat(s); };
  const faitesJour = () => lireJSON(cleSeancesJour(uid), []);

  // Séance d'un autre jour : effacée ; chrono : un rendu par seconde, fin automatique à l'heure prévue
  useEffect(() => {
    if (!seance) return undefined;
    if (seance.jour !== jourLocal()) { setSeance(null); return undefined; }
    const id = setInterval(() => {
      setTic(t => t + 1);
      setSeanceEtat(S => {
        if (!S || S.pause || S.ecoule || Date.now() < S.fin) return S;
        const s = { ...S, ecoule: true };
        ecrireJSON(cleSeance(uid), s);
        return s;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [seance?.debutReel, seance?.jour]);

  const lancer = () => {
    if (seance) { if (seance.ecoule) terminer(); else continuer(); return; }
    const O = objectifJour(progress), faites = faitesJour();
    const restant = Math.max(0, O.parJour - O.faitesAuj), nRest = Math.max(1, SEANCE_PAR_JOUR - faites.length);
    const g = choisirGroupeSeance(progress, faites[faites.length - 1]?.matiere);
    const maintenant = Date.now();
    const s = {
      jour: jourLocal(), debutReel: maintenant, debut: maintenant, fin: maintenant + SEANCE_MIN * 60000, pause: 0, ecoule: false,
      numero: restant > 0 && faites.length < SEANCE_PAR_JOUR ? faites.length + 1 : 0,
      objectif: restant > 0 ? Math.ceil(restant / nRest) : 0, objJour: O.parJour, groupe: g, groupes: [g],
    };
    setSeance(s);
    lancerGroupe(g);
  };
  const continuer = () => { if (seance?.pause) basculerPause(); if (seance?.groupe) lancerGroupe(seance.groupe); };
  // Changer de matière : groupe suivant, dans l'autre matière
  const changer = () => {
    if (!seance) return;
    const g = choisirGroupeSeance(progress, seance.groupe?.matiere);
    setSeance({ ...seance, groupe: g, groupes: [...(seance.groupes || []), g] });
    lancerGroupe(g);
  };
  // Pause : le chrono s'arrête ; à la reprise, la fin de la séance est décalée d'autant
  const basculerPause = () => {
    if (!seance || seance.ecoule) return;
    if (seance.pause) { const dt = Date.now() - seance.pause; setSeance({ ...seance, debut: seance.debut + dt, fin: seance.fin + dt, pause: 0 }); }
    else setSeance({ ...seance, pause: Date.now() });
  };
  const terminer = () => {
    if (!seance) return;
    const S = { ...seance, termineeA: Date.now(), pause: 0 };
    ecrireJSON(cleSeancesJour(uid), [...faitesJour(), { numero: S.numero, debutReel: S.debutReel, termineeA: S.termineeA, matiere: S.groupe?.matiere, groupes: (S.groupes || []).map(x => x.label), objectif: S.objectif }]);
    setSeance(null);
    setRapport(S);
  };
  return { seance, rapport, fermerRapport: () => setRapport(null), lancer, continuer, changer, basculerPause, terminer, faitesJour };
}

// Bandeau de la séance en cours, au-dessus de tous les écrans (chrono, objectif, pause, changer de matière, terminer)
function SeanceBarre({ progress }) {
  const sc = useContext(SeanceContext);
  const S = sc?.seance;
  if (!S) return null;
  const b = seanceBilan(S, progress);
  const fin = !S.ecoule && !S.pause && S.fin - Date.now() < 60000;
  return (
    <div className="flex-shrink-0 mx-3 min-[1100px]:mx-0 mt-2 mb-1 rounded-2xl border border-orange-200 bg-orange-50 px-3.5 py-2.5">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
        <b className="text-sm text-gray-900">▶️ {seanceTitre(S)}</b>
        <span className={`font-extrabold text-[17px] tabular-nums rounded-[10px] px-2.5 py-0.5 border-[1.5px] ${S.ecoule || fin ? 'text-red-700 bg-red-50 border-red-300' : 'text-gray-900 bg-white border-orange-300'}`}>
          {S.pause ? '⏸ ' : '⏱ '}{seanceChrono(S)}
        </span>
        <span className="text-[13px] text-gray-700">
          {S.objectif
            ? <>{b.exos >= S.objectif ? '✅' : '🎯'} <b>{nfr(b.exos)} / {nfr(S.objectif)}</b> exercice{S.objectif > 1 ? 's' : ''}</>
            : <>⭐ <b>{pluriel(b.exos, 'exercice')}</b> (objectif du jour atteint)</>}
          {S.groupe ? <span className="text-gray-500"> · {S.groupe.matiere === 'francais' ? '✍️' : '🔢'} {libelleCourt(S.groupe.label)}</span> : null}
        </span>
        <span className="ml-auto flex flex-wrap gap-1.5">
          {S.ecoule ? (
            <button onClick={sc.terminer} className="px-3 py-1.5 rounded-lg bg-indigo-600 text-white text-xs font-extrabold hover:bg-indigo-700">Voir le rapport de séance →</button>
          ) : (
            <>
              <button onClick={sc.basculerPause} className="px-3 py-1.5 rounded-lg border border-orange-300 bg-white text-xs font-bold text-gray-800 hover:border-orange-500">{S.pause ? '▶️ Reprendre' : '⏸ Pause'}</button>
              <button onClick={sc.changer} className="px-3 py-1.5 rounded-lg border border-orange-300 bg-white text-xs font-bold text-gray-800 hover:border-orange-500">🔀 Autre matière</button>
              <button onClick={sc.terminer} className="px-3 py-1.5 rounded-lg text-xs font-bold text-gray-500 hover:text-gray-800">Terminer</button>
            </>
          )}
        </span>
      </div>
      <div className="h-1.5 rounded-full bg-orange-100 overflow-hidden mt-2"><i className="block h-full bg-orange-400" style={{ width: `${seancePct(S)}%` }} /></div>
    </div>
  );
}

// Écran de pause : les exercices sont masqués tant que la séance est en pause
function SeancePause() {
  const sc = useContext(SeanceContext);
  if (!sc?.seance?.pause) return null;
  return (
    <div className="absolute inset-0 z-30 bg-gray-50/95 backdrop-blur-sm grid place-items-center px-6 text-center">
      <div>
        <p className="text-4xl mb-2">⏸</p>
        <p className="text-lg font-bold text-gray-900">Séance en pause</p>
        <p className="text-sm text-gray-500 mt-1 mb-4">Le chrono est arrêté. Reprenez quand vous voulez, aujourd'hui (la séance repart de zéro après minuit).</p>
        <button onClick={sc.basculerPause} className="px-5 py-3 rounded-xl bg-indigo-600 text-white font-extrabold hover:bg-indigo-700">▶️ Reprendre la séance</button>
      </div>
    </div>
  );
}

// Rapport de fin de séance
function SeanceRapport({ progress, onSuivante }) {
  const sc = useContext(SeanceContext);
  const S = sc?.rapport;
  if (!S) return null;
  const b = seanceBilan(S, progress), O = objectifJour(progress);
  const duree = Math.max(1, Math.round((S.termineeA - S.debut) / 60000)); // debut est décalé de la durée des pauses
  const cases = [
    ['✍️', nfr(b.exos), `exercice${b.exos > 1 ? 's' : ''} fait${b.exos > 1 ? 's' : ''}`],
    ['🔁', nfr(b.reecritures), `réécriture${b.reecritures > 1 ? 's' : ''}`],
    ['📊', b.moyenne != null ? `${String(b.moyenne).replace('.', ',')}/10` : '–', 'note moyenne (1re tentative)'],
    ['✅', nfr(b.acquises), `notion${b.acquises > 1 ? 's' : ''} acquise${b.acquises > 1 ? 's' : ''}`],
  ];
  return (
    <div className="fixed inset-0 z-50 bg-black/40 grid place-items-center px-4" onClick={sc.fermerRapport}>
      <div className="w-full max-w-md bg-white rounded-2xl p-6 shadow-xl" onClick={e => e.stopPropagation()}>
        <p className="text-xs font-extrabold text-orange-600">Rapport de séance</p>
        <h3 className="text-xl font-bold text-gray-900 mt-1">{seanceTitre(S)} · {Math.min(duree, SEANCE_MIN)} min</h3>
        <p className="text-sm text-gray-500 mt-1">{(S.groupes || []).map(x => libelleCourt(x.label)).filter((v, i, a) => a.indexOf(v) === i).join(' · ')}</p>
        <div className="grid grid-cols-2 gap-2.5 mt-4">
          {cases.map(([ic, v, l]) => (
            <div key={l} className="rounded-xl border border-gray-200 px-3 py-2.5">
              <div className="text-lg font-black text-gray-900">{ic} {v}</div>
              <div className="text-xs text-gray-500">{l}</div>
            </div>
          ))}
        </div>
        <p className="text-sm text-gray-700 mt-4">
          {S.objectif ? (b.exos >= S.objectif ? `✅ Objectif de la séance atteint (${nfr(S.objectif)} exercice${S.objectif > 1 ? 's' : ''}).` : `🎯 Objectif de la séance : ${nfr(b.exos)} / ${nfr(S.objectif)} exercices.`) : '⭐ Séance bonus : l\'objectif du jour était déjà atteint.'}
          {O.parJour ? <> Aujourd'hui : <b>{nfr(O.faitesAuj)} / {nfr(O.parJour)}</b> exercices.</> : null}
        </p>
        <div className="flex flex-wrap gap-2 mt-5">
          <button onClick={() => { sc.fermerRapport(); onSuivante?.(); }} className="flex-1 px-4 py-2.5 rounded-xl bg-indigo-600 text-white text-sm font-extrabold hover:bg-indigo-700">
            ▶️ {O.parJour && O.faitesAuj < O.parJour && sc.faitesJour().length < SEANCE_PAR_JOUR ? `Lancer la séance ${sc.faitesJour().length + 1} / ${SEANCE_PAR_JOUR}` : 'Lancer une séance bonus'}
          </button>
          <button onClick={sc.fermerRapport} className="px-4 py-2.5 rounded-xl border border-gray-200 text-sm font-bold text-gray-700 hover:border-gray-400">Fermer</button>
        </div>
      </div>
    </div>
  );
}

// Repères : exercices par séance pour acquérir 70 % puis 100 % des notions d'ici le 28 février
function SeanceReperes({ O, clair = false }) {
  const finTxt = new Date(`${FIN_ETAPE1}T00:00:00`).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long' });
  const p70 = parSeance(O.parJour), p100 = parSeance(O.parJour100);
  return (
    <small className={`block text-xs leading-snug ${clair ? 'text-gray-300' : 'text-gray-500'}`}>
      {O.plan
        ? (p70 ? <><b className={clair ? 'text-white' : 'text-gray-800'}>{pluriel(p70, 'exercice')} par séance</b> pour finir votre quinzaine {O.plan.k + 1} / {O.plan.periodes.length} d'ici le {O.plan.periodes[O.plan.k].fin.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long' })}</> : `✅ Quinzaine ${O.plan.k + 1} / ${O.plan.periodes.length} à jour`)
        : p70 ? <><b className={clair ? 'text-white' : 'text-gray-800'}>{pluriel(p70, 'exercice')} par séance</b> pour acquérir {OBJ_PCT} % des notions d'ici le {finTxt}</> : `✅ ${OBJ_PCT} % des notions déjà acquises`}
      {' · '}
      {p100 ? <><b className={clair ? 'text-white' : 'text-gray-800'}>{pluriel(p100, 'exercice')} par séance</b> pour les acquérir toutes (100 %)</> : '🎉 toutes les notions acquises'}
    </small>
  );
}

// Encart séance du bandeau de « Mon parcours » : séance en cours, ou bouton pour en lancer une
function SeanceHero({ progress }) {
  const sc = useContext(SeanceContext);
  if (!sc) return null;
  const S = sc.seance, O = objectifJour(progress), faites = sc.faitesJour().length;
  if (!S) {
    return (
      <div className="flex flex-col gap-2 mb-1">
        <button onClick={sc.lancer} className="self-start inline-flex gap-2.5 items-center bg-orange-400 hover:bg-orange-300 text-[#1f1147] rounded-xl px-5 py-3.5 font-extrabold text-[15px]">
          ▶️ {O.parJour && O.faitesAuj < O.parJour && faites < SEANCE_PAR_JOUR ? `Lancer la séance ${faites + 1} / ${SEANCE_PAR_JOUR}` : 'Lancer une séance bonus'} · {SEANCE_MIN} min
        </button>
        {O.tot ? <SeanceReperes O={O} clair /> : null}
      </div>
    );
  }
  const b = seanceBilan(S, progress);
  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2.5 px-3.5 py-3 rounded-[14px] bg-white/10 border border-white/15 mb-1">
      <b className="text-white">▶️ {seanceTitre(S)} {S.ecoule ? 'terminée' : 'en cours'}</b>
      <span className="font-extrabold tabular-nums bg-orange-50 text-gray-900 border-[1.5px] border-orange-300 rounded-[10px] px-2 py-0.5">{S.pause ? '⏸ ' : '⏱ '}{seanceChrono(S)}</span>
      <span className="text-[13px] text-gray-200">{S.objectif ? <>🎯 <b className="text-white">{nfr(b.exos)} / {nfr(S.objectif)}</b> exercices</> : <>⭐ {pluriel(b.exos, 'exercice')}</>}</span>
      <span className="flex gap-2">
        {S.ecoule
          ? <button onClick={sc.terminer} className="rounded-xl bg-orange-400 hover:bg-orange-300 text-[#1f1147] px-4 py-2 text-sm font-extrabold">Voir le rapport →</button>
          : <>
              <button onClick={sc.continuer} className="rounded-xl bg-orange-400 hover:bg-orange-300 text-[#1f1147] px-4 py-2 text-sm font-extrabold">Continuer la séance →</button>
              <button onClick={sc.basculerPause} className="rounded-xl border-[1.5px] border-white/40 text-white px-3 py-2 text-sm font-bold">{S.pause ? '▶️ Reprendre' : '⏸ Pause'}</button>
            </>}
      </span>
    </div>
  );
}

// ---------------------------------------------------------------------------
// SeancesView — onglet « Séances » (comme le Quiz CRPE) : séances du jour, objectif du jour, séance en cours ou nouvelle
// ---------------------------------------------------------------------------
function SeancesView({ progress }) {
  const sc = useContext(SeanceContext);
  const O = objectifJour(progress), S = sc?.seance, faites = sc?.faitesJour() || [];
  const pctJ = O.parJour ? Math.min(100, Math.round(O.faitesAuj / O.parJour * 100)) : 100;
  const finTxt = new Date(`${FIN_ETAPE1}T00:00:00`).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });
  // Même format que l'onglet Séances du Quiz CRPE (quiz-card, sc-jour, sc-nouvelle…), aux couleurs de PassCRPE
  const carte = 'bg-white border border-gray-200 rounded-[20px] px-4 py-5 sm:p-7 mb-4 leading-[normal] [&_*]:leading-[normal] shadow-[0_8px_30px_rgba(0,0,0,.04)]';
  const btn = 'inline-flex items-center justify-center px-[22px] py-3 rounded-[10px] text-[15px] font-extrabold transition-colors';
  const btnPlein = `${btn} bg-indigo-600 text-white hover:bg-indigo-700`;
  const btnGhost = `${btn} bg-white text-gray-700 border-[1.5px] border-gray-200 hover:bg-gray-50`;
  const barre = (pct, anim) => <div className="h-1 rounded bg-gray-100 overflow-hidden mt-2 mb-1.5"><i className={`block h-full bg-indigo-600 ${anim ? 'transition-[width] duration-1000 ease-linear' : ''}`} style={{ width: `${pct}%` }} /></div>;
  return (
    <div className="flex-1 overflow-y-auto pb-24 text-gray-700" style={{ fontFamily: "'Inter', system-ui, sans-serif" }}>
     <div className="max-w-[820px] px-4 pt-6 min-[1100px]:px-0 min-[1100px]:pt-[15px]">
      <h1 className="text-[26px] sm:text-[34px] leading-[1.15] font-black text-gray-900 tracking-[-.5px] mb-1.5">Séances</h1>
      <p className="text-[15px] leading-[1.6] mb-[18px]">
        Une séance dure {SEANCE_MIN} minutes : des exercices d'un groupe de notions du parcours, en alternant français et maths, corrigés et notés par l'IA, avec jusqu'à {MAX_TENTATIVES} tentatives pour parfaire votre réponse. Objectif : {SEANCE_PAR_JOUR} séances par jour.
      </p>

      <div className={`${carte} flex flex-wrap gap-x-7 gap-y-3 items-center justify-between`}>
        <div className="text-[15px]">
          <span className="block text-xs font-extrabold uppercase tracking-[.04em] text-gray-500">Aujourd'hui</span>
          <b className="text-[22px] text-gray-900">{Math.min(faites.length, SEANCE_PAR_JOUR)} / {SEANCE_PAR_JOUR}</b> séances terminées{faites.length > SEANCE_PAR_JOUR ? ` (+ ${faites.length - SEANCE_PAR_JOUR} bonus)` : ''}
        </div>
        <div className="flex-1 min-w-[220px] max-w-[420px] text-sm text-gray-600">
          {!O.tot ? 'Chargement de votre progression…'
            : O.parJour ? <>{O.faitesAuj >= O.parJour ? '✅ Objectif du jour atteint : ' : '🎯 Objectif du jour : '}<b className="text-gray-900">{nfr(O.faitesAuj)} / {nfr(O.parJour)}</b> exercices</>
            : O.plan ? '✅ Votre quinzaine est à jour : tous ses exercices sont faits' : `🎉 Objectif de ${OBJ_PCT} % des notions atteint`}
          {barre(pctJ)}
        </div>
      </div>

      {S ? (
        <div className={carte}>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <span className="font-extrabold text-indigo-700">▶️ {seanceTitre(S)} {S.ecoule ? 'terminée' : 'en cours'}</span>
            <span className={`font-extrabold text-lg tabular-nums rounded-[10px] px-2.5 py-1 border-[1.5px] ${S.ecoule ? 'text-red-700 bg-red-50 border-red-300' : 'text-gray-900 bg-indigo-50 border-indigo-300'}`}>{seanceChrono(S)}</span>
            {S.groupe && <span className="text-sm text-gray-600">{libelleCourt(S.groupe.label)}</span>}
          </div>
          {barre(seancePct(S), true)}
          <div className="flex flex-wrap gap-2.5 mt-5">
            {S.ecoule
              ? <button onClick={sc.terminer} className={btnPlein}>Voir le rapport de séance →</button>
              : <>
                  <button onClick={sc.continuer} className={btnPlein}>Continuer la séance →</button>
                  <button onClick={sc.basculerPause} className={btnGhost}>{S.pause ? '▶️ Reprendre' : '⏸ Pause'}</button>
                  <button onClick={sc.terminer} className={btnGhost}>Terminer la séance</button>
                </>}
          </div>
        </div>
      ) : (
        <div className={carte}>
          <h2 className="text-xl font-black text-gray-900 leading-tight mb-1.5">Nouvelle séance</h2>
          <p className="text-[15px] leading-[1.6] text-gray-600 mb-1.5">
            {O.parJour && O.faitesAuj < O.parJour
              ? <>Il vous reste <b className="text-gray-900">{pluriel(O.parJour - O.faitesAuj, 'exercice')}</b> pour atteindre l'objectif du jour.</>
              : "L'objectif du jour est atteint : une séance de plus fait encore progresser vos notions."}
          </p>
          {O.tot ? <div className="mt-0.5"><SeanceReperes O={O} /></div> : null}
          <div className="flex flex-wrap gap-2.5 mt-5">
            <button onClick={sc?.lancer} className={btnPlein}>
              ▶️ {O.parJour && O.faitesAuj < O.parJour && faites.length < SEANCE_PAR_JOUR ? `Lancer la séance ${faites.length + 1} / ${SEANCE_PAR_JOUR}` : 'Lancer une séance bonus'} · {SEANCE_MIN} min
            </button>
          </div>
        </div>
      )}

      {faites.length > 0 && (
        <div className={carte}>
          <h2 className="text-xl font-black text-gray-900 leading-tight mb-2.5">Séances terminées aujourd'hui</h2>
          <ul className="divide-y divide-gray-100">
            {faites.map((f, i) => {
              const b = seanceBilan(f, progress);
              return (
                <li key={i} className="py-3 flex flex-wrap gap-x-3 gap-y-1 text-[15px] text-gray-700">
                  <b className="text-gray-900">{f.numero ? `Séance ${f.numero}` : 'Séance bonus'}</b>
                  <span className="text-gray-500">{(f.groupes || []).map(libelleCourt).filter((v, k, a) => a.indexOf(v) === k).join(' · ')}</span>
                  <span className="ml-auto">{pluriel(b.exos, 'exercice')}{b.moyenne != null ? ` · ${String(b.moyenne).replace('.', ',')}/10` : ''}{b.acquises ? ` · ${pluriel(b.acquises, 'notion')} acquise${b.acquises > 1 ? 's' : ''}` : ''}</span>
                </li>
              );
            })}
          </ul>
        </div>
      )}

      <div className={carte}>
        <h2 className="text-xl font-black text-gray-900 leading-tight mb-2.5">Comment l'objectif est calculé</h2>
        <p className="text-[15px] text-gray-600 leading-[1.6]">
          Le parcours compte <b>{nfr(O.tot)} notions</b> (français et maths, de la 5e à la 3e) ; vous en avez acquis <b>{nfr(O.acq)}</b>. Pour être prêt(e) le <b>{finTxt}</b>, un mois avant les écrits, l'objectif est d'en acquérir au moins <b>{OBJ_PCT} %</b>, soit {nfr(O.objN)}. Une notion est acquise par un exercice réussi (au moins {NOTION_ACQUISE}/10) : il reste <b>{pluriel(O.resteN, 'notion')}</b> à acquérir en {pluriel(O.joursRestants, 'jour')}, soit <b>au moins {pluriel(O.parJour, 'exercice')} par jour</b>, partagés entre les {SEANCE_PAR_JOUR} séances. Pour acquérir toutes les notions : {pluriel(O.parJour100, 'exercice')} par jour.
        </p>
      </div>
     </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// EpreuvesView — onglet « Épreuves » (comme le menu du Quiz CRPE) : le parcours organisé par épreuve du concours.
// Étape 1 · Admissibilité : les notions de chaque épreuve écrite ; étape 2 · épreuves passées et étape 3 · admission : à venir.
// ---------------------------------------------------------------------------
const GROUPES_FRANCAIS = GROUPES_PARCOURS.filter(x => x.matiere === 'francais');
const GROUPES_MATHS = GROUPES_PARCOURS.filter(x => x.matiere === 'maths');
// Écran d'exercice organisé comme le Quiz CRPE : à gauche le sommaire des thèmes de la matière (restantes / total),
// au milieu l'en-tête du thème puis le bloc où l'on répond.
function AvecSommaire({ matiere, actif, progress, onChoisir, onBack, niveau, onNiveau, children }) {
  // Bloc de gauche : le thème en cours et le choix de la classe (5e, 4e, 3e), pas la liste des thèmes
  const groupes = matiere === 'francais' ? GROUPES_FRANCAIS : matiere === 'hg' ? HG_THEMES : GROUPES_MATHS;
  const x = groupes.find(y => y.id === actif || y.thematique === actif) || null;
  const p = x ? progress?.groupes?.[`${x.matiere}|${x.thematique}`] || null : null;
  const pct = p?.total ? Math.round(p.acquises / p.total * 100) : 0;
  const fr = matiere === 'francais';
  return (
    <div className="flex-1 min-h-0 flex flex-col min-[1100px]:flex-row min-[1100px]:gap-5">
      <aside className="flex-shrink-0 px-4 pt-3 min-[1100px]:px-0 min-[1100px]:pt-0 min-[1100px]:w-[270px] min-[1100px]:overflow-y-auto min-[1100px]:pb-6">
        <div className="bg-white border border-gray-200 rounded-[18px] px-4 py-3.5 shadow-[0_1px_2px_rgba(16,24,40,.04),0_6px_18px_rgba(16,24,40,.04)]">
          <button onClick={onBack} className="text-[13px] font-bold text-indigo-700 hover:text-indigo-900">← {matiere === 'hg' ? 'Retour' : 'Mon parcours'}</button>
          <span className="block text-xs font-extrabold text-rose-600 mt-2">{matiere === 'hg' ? `Admissibilité · 🌍 ${x?.discipline === 'geographie' ? 'Géographie' : 'Histoire'} · ${x?.classe || ''}` : `Étape 1 · Admissibilité · ${fr ? '✍️ Français' : '🔢 Maths'}`}</span>
          <span className="block text-base font-bold text-gray-900 mt-0.5 leading-snug">{x?.label || actif || 'Thème'}</span>
          {p && <span className="block text-[13px] text-gray-600 mt-0.5"><b className="text-gray-800">{nfr(p.acquises)} / {nfr(p.total)}</b> notions acquises</span>}
          {p && <span className="block h-1.5 rounded-full bg-gray-100 overflow-hidden mt-2"><i className="block h-full rounded-full bg-gradient-to-r from-indigo-500 to-violet-500" style={{ width: `${pct}%` }} /></span>}
          {onNiveau && (
            <div className="mt-3.5">
              <span className="block text-[11.5px] font-bold uppercase tracking-wide text-gray-400 mb-1.5">Niveau de classe</span>
              <div className="grid grid-cols-3 min-[1100px]:grid-cols-1 gap-1.5">
                {NIVEAUX.map(n => {
                  const c = p?.parClasse?.[NIVEAU_TO_CLASSE[n.id]], on = n.id === niveau;
                  return (
                    <button key={n.id} onClick={() => { if (!on) onNiveau(n.id); }} title={n.description}
                      className={`flex flex-col min-[1100px]:flex-row min-[1100px]:items-center min-[1100px]:justify-between gap-0.5 px-3 py-2 rounded-xl border-[1.5px] text-left transition-colors ${on ? 'border-indigo-500 bg-indigo-50' : 'border-gray-200 bg-white hover:border-indigo-300'}`}>
                      <span className={`text-sm font-extrabold ${on ? 'text-indigo-700' : 'text-gray-800'}`}>{NIVEAU_TO_CLASSE[n.id]}</span>
                      {c && <span className="text-[11.5px] text-gray-500 whitespace-nowrap">{nfr(c.acquises)} / {nfr(c.total)} acquises</span>}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </aside>
      <div className="flex-1 min-w-0 min-h-0 flex flex-col min-[1100px]:mb-4">
        {children}
      </div>
    </div>
  );
}
// ── Examens blancs : sujets blancs corrigés par l'IA (comme le challenge Copie Parfaite), dans l'onglet « Examens blancs » ──
// Serveur : /api/examens/*. 2 sujets inclus dans l'abonnement : commencer un sujet le compte, les autres se bloquent ensuite.
const EXAMEN_PHOTOS = '[[photos]]';
const examenPhotosDe = (v) => String(v || '').startsWith(EXAMEN_PHOTOS) ? String(v).slice(EXAMEN_PHOTOS.length).split('\n').map(l => l.trim()).filter(Boolean) : null;
const examenNote = (n) => String(n).replace('.', ',');
const examenDate = (iso) => { try { return new Date(iso).toLocaleString('fr-FR', { day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' }); } catch { return ''; } };
const EXAMEN_ICONES = { Maths: '🔢', Francais: '✍️', 'Histoire-Geographie': '🌍', EMC: '⚖️', 'Sciences-Technologie': '🔬', Arts: '🎨', Anglais: '🇬🇧' };
// Corrections de l'IA : **gras** et puces « - » seulement
function ExamenMarkdown({ texte }) {
  const blocs = []; let liste = null;
  String(texte || '').split('\n').forEach((l, k) => {
    l = l.trim();
    const li = /^[-*•] +/.test(l);
    if (liste && !li) { blocs.push(<ul key={`u${k}`} className="list-disc pl-5 space-y-1">{liste}</ul>); liste = null; }
    if (!l) return;
    const morceaux = l.replace(/^[-*•] +|^#{1,4} +/, '').split(/\*\*(.+?)\*\*/g).map((m, i) => i % 2 ? <b key={i} className="text-gray-900">{m}</b> : m);
    if (li) (liste = liste || []).push(<li key={k}>{morceaux}</li>);
    else blocs.push(<p key={k}>{morceaux}</p>);
  });
  if (liste) blocs.push(<ul key="fin" className="list-disc pl-5 space-y-1">{liste}</ul>);
  return <div className="text-[13.5px] text-gray-700 leading-relaxed space-y-1.5">{blocs}</div>;
}
// Photo réduite à 1 568 px au plus, en JPEG (comme dans le challenge)
function examenCompresser(fichier) {
  return new Promise((ok, ko) => {
    const img = new Image(), u = URL.createObjectURL(fichier);
    img.onload = () => {
      const k = Math.min(1, 1568 / Math.max(img.naturalWidth, img.naturalHeight)), c = document.createElement('canvas');
      c.width = Math.round(img.naturalWidth * k); c.height = Math.round(img.naturalHeight * k);
      const ctx = c.getContext('2d'); ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, c.width, c.height); ctx.drawImage(img, 0, 0, c.width, c.height);
      URL.revokeObjectURL(u);
      c.toBlob(b => b ? ok(b) : ko(new Error('Image illisible.')), 'image/jpeg', 0.85);
    };
    img.onerror = () => { URL.revokeObjectURL(u); ko(new Error("Ce fichier n'est pas une image lisible (JPEG ou PNG).")); };
    img.src = u;
  });
}

// Dernière liste des sujets et des packs du compte (session du navigateur) : affichée tout de suite, puis rafraîchie
const examensCache = {
  cle: () => `crpe_examens_${storage.get('crpe_user_id') || 'anonyme'}`,
  lire() { try { return JSON.parse(sessionStorage.getItem(this.cle())) || {}; } catch { return {}; } },
  ecrire(k, v) { try { sessionStorage.setItem(this.cle(), JSON.stringify({ ...this.lire(), [k]: v })); } catch { /* rien */ } },
};
function ExamensBlancsSection({ onOuvrir, onAbonner, onPacks, carte }) {
  const [d, setD] = useState(() => examensCache.lire().sujets || null);
  const [erreur, setErreur] = useState(null);
  const [confirmer, setConfirmer] = useState(null); // sujet à commencer
  const [envoi, setEnvoi] = useState(false);
  const [offre, setOffre] = useState(() => examensCache.lire().packs || null); // packs et prix
  const charger = () => quizApi('/api/examens/sujets').then(x => { setD(x); setErreur(null); examensCache.ecrire('sujets', x); }, e => setErreur(e.message));
  useEffect(() => { charger(); quizApi('/api/examens/packs').then(x => { setOffre(x); examensCache.ecrire('packs', x); }, () => {}); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const eur = v => `${String(v).replace('.', ',')} €`;
  const commencer = async () => {
    setEnvoi(true); setErreur(null);
    try { await quizApi(`/api/examens/commencer/${encodeURIComponent(confirmer.id)}`, { method: 'POST' }); const id = confirmer.id; setConfirmer(null); onOuvrir(id); }
    catch (e) { setErreur(e.message); setConfirmer(null); charger(); }
    finally { setEnvoi(false); }
  };
  const choisir = (s, m) => {
    if (s.commence) return onOuvrir(s.id);
    if (s.bloque) return d.ouvert ? onPacks() : onAbonner();
    setConfirmer({ ...s, matiere: m });
  };
  return (
    <section>
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
        <p className="text-sm text-gray-500 leading-relaxed min-w-0 flex-1 basis-[420px]">
          Sujet complet{d ? ` Bac + ${d.bac}` : ''}, à rédiger ici en texte ou en photo de votre copie, corrigé par l'IA exercice par exercice
          avec une note sur 20 : jusqu'à {d?.max_analyses || 4} versions corrigées par sujet.
        </p>
        {d?.ouvert && <span className="text-xs font-bold text-indigo-700 bg-indigo-50 border border-indigo-100 rounded-full px-2.5 py-1">{d.utilises} / {d.quota} sujets utilisés</span>}
        <button onClick={() => onPacks()} className="text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-full px-3 py-1.5">+ Ajouter des sujets</button>
      </div>
      {erreur && <p className="mt-2 text-sm text-red-600">{erreur}</p>}
      {!d && !erreur && (
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {[0, 1, 2, 3, 4].map(i => <div key={i} className={`${carte} !mb-0 h-[118px] animate-pulse`} />)}
        </div>
      )}
      {d?.concours_manquant && <p className="mt-3 text-sm text-amber-700 bg-amber-50 border border-amber-200 rounded-xl px-3 py-2">Indiquez votre concours dans votre compte pour voir les sujets de votre épreuve.</p>}
      {d && !d.concours_manquant && (
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {/* Histoire-géographie (libellé long) en bas : grille de 2 colonnes, même largeur que les autres pages */}
          {[...d.matieres].sort((x, y) => (x.matiere === 'Histoire-Geographie') - (y.matiere === 'Histoire-Geographie')).map(m => (
            <div key={m.matiere} className={`${carte} !mb-0 !px-4 !py-3.5`}>
              <h3 className="text-[15px] font-bold text-gray-900 mb-2">{EXAMEN_ICONES[m.matiere] || '📄'} {m.libelle}{m.application ? <span className="text-xs font-semibold text-gray-500"> · application</span> : null}</h3>
              <div className="grid grid-cols-2 gap-2">
                {m.sujets.map(s => {
                  const etat = s.commence ? 'commence' : s.bloque ? 'bloque' : 'dispo';
                  return (
                    <button key={s.id} onClick={() => choisir(s, m)} title={etat === 'bloque' ? (d.ouvert ? 'Ajoutez un sujet avec un pack' : 'Inclus dans l’abonnement') : undefined}
                      className={`min-w-0 text-left rounded-xl border-[1.5px] px-2.5 py-2 transition-colors ${etat === 'commence' ? 'border-indigo-400 bg-indigo-50/60 hover:bg-indigo-50' : etat === 'dispo' ? 'border-gray-200 bg-white hover:border-indigo-300' : 'border-dashed border-gray-200 bg-gray-50 text-gray-400'}`}>
                      {/* Badge « Commencé » renvoyé à la ligne si la carte est étroite, sans déborder */}
                      <span className="flex flex-wrap items-center justify-between gap-x-1.5 gap-y-1">
                        <span className={`text-[13px] font-bold ${etat === 'bloque' ? 'text-gray-400' : 'text-gray-900'}`}>{s.libelle_niveau}</span>
                        {etat !== 'dispo' && (
                          <span className={`text-[10.5px] font-bold rounded-full px-1.5 py-px whitespace-nowrap ${etat === 'commence' ? 'bg-indigo-600 text-white' : 'bg-gray-100 text-gray-500'}`}>
                            {etat === 'commence' ? 'Commencé' : '🔒'}
                          </span>
                        )}
                      </span>
                      <span className="block text-[11.5px] text-gray-500 mt-0.5 leading-snug">
                        {s.commence ? `${s.nb_analyses} / ${d.max_analyses} corrigées${s.meilleure_note != null ? ` · ${examenNote(s.meilleure_note)} / 20` : ''} · Continuer →`
                          : etat === 'dispo' ? <>{s.nb_exercices} exercices · <b className="text-indigo-600 whitespace-nowrap">Commencer →</b></> : d.ouvert ? 'Avec un pack →' : 'Avec l’abonnement'}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}
      {d && !d.concours_manquant && (() => {
        const desPrix = offre?.packs?.length ? Math.min(...offre.packs.map(x => Number(x.par_sujet))) : null;
        const prix = desPrix ? ` dès ${eur(desPrix.toFixed(2))} le sujet` : '';
        const [titre, texte] = !d.ouvert
          ? ['Entraînez-vous sur de vrais sujets d’examen', `Sujets blancs corrigés par l’IA${prix}, en paiement unique. Ou abonnez-vous : 2 sujets inclus et 20 % de remise sur les packs.`]
          : d.restants === 0
            ? ['Continuez à vous entraîner', `Vos ${d.quota} sujets sont commencés. Ajoutez des sujets corrigés par l’IA${prix}.`]
            : ['Préparez toutes vos épreuves', `Il vous reste ${d.restants} sujet${d.restants > 1 ? 's' : ''} à commencer. Ajoutez des sujets corrigés${prix}${d.acces === 'abonnement' ? ', avec 20 % de remise abonné' : ''}.`];
        return (
          <div className="mt-4 rounded-2xl bg-gradient-to-br from-indigo-600 to-violet-600 px-5 py-3.5 text-white shadow-[0_8px_24px_rgba(79,70,229,.25)] flex flex-wrap items-center gap-x-5 gap-y-3">
            <div className="min-w-0 flex-1 basis-[320px]">
              <p className="text-[15px] font-extrabold">{titre}</p>
              <p className="text-sm text-indigo-100 mt-0.5 leading-snug">{texte}</p>
            </div>
            <div className="flex flex-wrap gap-2">
              <button onClick={() => onPacks()} className="text-sm font-extrabold text-indigo-700 bg-white hover:bg-indigo-50 rounded-xl px-4 py-2 shadow-sm">Choisir mon pack de sujets →</button>
              {!d.acces && <button onClick={onAbonner} className="text-sm font-bold text-white border border-white/60 hover:bg-white/10 rounded-xl px-4 py-2">M’abonner · 2 sujets inclus</button>}
            </div>
          </div>
        );
      })()}
      {confirmer && (
        <div className="fixed inset-0 z-50 bg-black/40 grid place-items-center px-4" onClick={() => !envoi && setConfirmer(null)}>
          <div className="bg-white rounded-2xl max-w-md w-full p-5 shadow-xl" onClick={e => e.stopPropagation()}>
            <h3 className="text-lg font-bold text-gray-900">Commencer ce sujet ?</h3>
            <p className="text-sm text-gray-600 mt-2 leading-relaxed">
              <b>{confirmer.matiere.libelle} · niveau {confirmer.libelle_niveau.toLowerCase()}</b> utilisera 1 de vos {d.restants} sujet{d.restants > 1 ? 's' : ''} restant{d.restants > 1 ? 's' : ''}.
              Vous pourrez le télécharger, le rédiger et le faire corriger jusqu'à {d.max_analyses} fois.{d.restants === 1 ? ' Ensuite, les autres sujets seront bloqués.' : ''}
            </p>
            <div className="flex justify-end gap-2 mt-4">
              <button onClick={() => setConfirmer(null)} disabled={envoi} className="text-sm font-semibold text-gray-600 px-4 py-2 rounded-xl hover:bg-gray-100">Annuler</button>
              <button onClick={commencer} disabled={envoi} className="text-sm font-bold text-white bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 rounded-xl px-4 py-2">{envoi ? 'Ouverture…' : 'Commencer ce sujet'}</button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

function ExamenSujetView({ id, onRetour }) {
  const [r, setR] = useState(null);
  const [erreur, setErreur] = useState(null);
  const [reps, setReps] = useState({});
  const [sauve, setSauve] = useState({}); // réponses telles qu'enregistrées sur le serveur
  const [urls, setUrls] = useState({});
  const [etat, setEtat] = useState(''); // message d'enregistrement
  const [envoiPhoto, setEnvoiPhoto] = useState(null);
  const [correction, setCorrection] = useState(false);
  const [confirmer, setConfirmer] = useState(false);
  const [telechargement, setTelechargement] = useState(false);
  const choixPhoto = useRef(null);
  const url = `/api/examens/reponses/${encodeURIComponent(id)}`;
  useEffect(() => {
    quizApi(url).then(x => { setR(x); setReps(x.reponses || {}); setSauve(x.reponses || {}); setUrls(x.photos || {}); }, e => setErreur(e.message));
  }, [url]);
  const analyses = r?.analyses || [];
  const max = r?.max_analyses || 4, restant = Math.max(0, max - analyses.length);
  // Dernier texte corrigé et dernière note de chaque exercice
  const dern = useMemo(() => {
    const t = {}, n = {};
    analyses.forEach(a => { Object.assign(t, a.textes || {}); Object.assign(n, a.notes || {}); });
    return { t, n };
  }, [analyses]);
  const aCorriger = (r?.questions || []).filter(q => { const v = String(reps[q.id] || '').trim(); return v && (!(q.id in dern.n) || v !== String(dern.t[q.id] || '').trim()); });
  const vides = (r?.questions || []).filter(q => !String(reps[q.id] || '').trim());
  const modifie = (r?.questions || []).some(q => String(reps[q.id] || '') !== String(sauve[q.id] || ''));

  const enregistrer = async (valeurs = reps) => {
    setEtat('Enregistrement…');
    try {
      const x = await quizApi(url, { method: 'PUT', body: JSON.stringify({ reponses: valeurs }) });
      setSauve(valeurs); setEtat(`✓ Enregistré à ${new Date(x.enregistre_at).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}`);
    } catch (e) { setEtat(e.message); }
  };
  // Enregistrement automatique 2 secondes après la dernière frappe
  useEffect(() => {
    if (!r || !modifie || correction) return;
    const t = setTimeout(() => enregistrer(), 2000);
    return () => clearTimeout(t);
  }, [reps]); // eslint-disable-line react-hooks/exhaustive-deps

  const telecharger = async () => {
    setTelechargement(true);
    try { const x = await quizApi(`/api/examens/document/${encodeURIComponent(id)}`, { method: 'POST' }); window.location.href = x.url; }
    catch (e) { setErreur(e.message); }
    finally { setTelechargement(false); }
  };
  const envoyerPhotos = async (qid, fichiers) => {
    const deja = examenPhotosDe(reps[qid]) || [], place = (r.photos_max || 4) - deja.length;
    fichiers = fichiers.filter(f => /^image\//.test(f.type)).slice(0, place);
    if (!fichiers.length) return;
    setEnvoiPhoto(qid); setErreur(null);
    const chemins = [...deja], nouvellesUrls = {};
    try {
      for (const f of fichiers) {
        const [blob, lien] = await Promise.all([examenCompresser(f), quizApi(`/api/examens/photo/${encodeURIComponent(id)}`, { method: 'POST', body: JSON.stringify({ question: qid }) })]);
        const u = await sbClient.storage.from(lien.bucket).uploadToSignedUrl(lien.chemin, lien.jeton, blob, { contentType: 'image/jpeg' });
        if (u.error) throw new Error("L'image n'a pas pu être envoyée. Réessayez.");
        nouvellesUrls[lien.chemin] = URL.createObjectURL(blob); chemins.push(lien.chemin);
      }
    } catch (e) { setErreur(e.message); }
    setUrls(x => ({ ...x, ...nouvellesUrls }));
    if (chemins.length > deja.length) { const v = { ...reps, [qid]: `${EXAMEN_PHOTOS}\n${chemins.join('\n')}` }; setReps(v); await enregistrer(v); }
    setEnvoiPhoto(null);
  };
  const retirerPhoto = (qid, chemin) => {
    const reste = (examenPhotosDe(reps[qid]) || []).filter(c => c !== chemin);
    const v = { ...reps, [qid]: reste.length ? `${EXAMEN_PHOTOS}\n${reste.join('\n')}` : '' };
    setReps(v); enregistrer(v);
  };
  const corriger = async () => {
    setConfirmer(false); setCorrection(true); setErreur(null);
    try {
      const x = await quizApi(url, { method: 'PUT', body: JSON.stringify({ reponses: reps, soumettre: true }) });
      setSauve(reps); setR(y => ({ ...y, analyses: x.analyses, nb_soumissions: x.nb_soumissions, soumis_at: x.soumis_at }));
      setEtat('✓ Copie corrigée');
      document.querySelector('[data-examen-haut]')?.scrollIntoView({ behavior: 'smooth' });
    } catch (e) { setErreur(e.message); }
    finally { setCorrection(false); }
  };

  const carte = 'bg-white border border-gray-200 rounded-[18px] px-5 py-[18px] mb-3.5 shadow-[0_1px_2px_rgba(16,24,40,.04),0_6px_18px_rgba(16,24,40,.04)]';
  const derniere = analyses[analyses.length - 1];
  return (
    <div className="flex-1 overflow-y-auto px-4 pt-6 pb-24">
      <div data-examen-haut />
      <button onClick={onRetour} className="text-[13px] font-bold text-indigo-700 hover:text-indigo-900">← Mes sujets blancs</button>
      {!r && !erreur && <p className="mt-4 text-sm text-gray-400">Chargement du sujet…</p>}
      {erreur && <p className="mt-3 text-sm text-red-600 bg-red-50 border border-red-200 rounded-xl px-3 py-2">{erreur}</p>}
      {r && (<>
        <h1 className="text-[24px] font-bold text-gray-900 tracking-tight mt-2">{r.titre}</h1>
        <div className="flex flex-wrap items-center gap-2 mt-2 mb-4">
          <button onClick={telecharger} disabled={telechargement} className="text-sm font-bold text-white bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 rounded-xl px-4 py-2">{telechargement ? 'Préparation…' : '📄 Télécharger le sujet (PDF)'}</button>
          <span className="text-xs font-bold text-indigo-700 bg-indigo-50 border border-indigo-100 rounded-full px-2.5 py-1">{analyses.length} / {max} versions corrigées</span>
          {etat && <span className="text-xs text-gray-500">{etat}</span>}
        </div>
        <p className="text-sm text-gray-500 mb-4 leading-relaxed">Lisez le sujet en PDF, puis rédigez vos réponses exercice par exercice (elles s'enregistrent automatiquement), ou envoyez une photo de votre copie manuscrite. Quand tout est rédigé, envoyez votre copie à la correction : seuls les exercices nouveaux ou modifiés sont recorrigés, et la {max}e version donne votre note définitive.</p>

        {derniere && (
          <section className={`${carte} border-indigo-200`}>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <span className="text-xs font-extrabold text-rose-600">Version {analyses.length}{derniere.definitive ? ' (définitive)' : ''} · {examenDate(derniere.at)}</span>
              <span className={`text-2xl font-black ${derniere.note_globale >= (r.note_validee || 16) ? 'text-emerald-600' : 'text-indigo-700'}`}>{examenNote(derniere.note_globale)} / 20</span>
            </div>
            {derniere.bilan && <p className="text-sm text-gray-700 mt-1.5 leading-relaxed">{derniere.bilan}</p>}
            {derniere.priorites?.length > 0 && (<>
              <p className="text-[13px] font-bold text-gray-900 mt-3">Vos priorités pour la prochaine version</p>
              <ul className="list-disc pl-5 text-[13.5px] text-gray-700 space-y-1 mt-1">{derniere.priorites.map((p, k) => <li key={k}>{p}</li>)}</ul>
            </>)}
          </section>
        )}

        {r.questions.map(q => {
          const v = reps[q.id] || '', ph = examenPhotosDe(v), corrige = q.id in dern.n;
          const suivi = !String(v).trim() ? 'Réponse à rédiger' : !corrige ? 'Pas encore corrigée' : String(v).trim() === String(dern.t[q.id] || '').trim() ? 'Déjà corrigée, sans modification depuis' : 'Modifiée : sera recorrigée à la prochaine version';
          const versions = analyses.map((a, k) => ({ a, k: k + 1 })).filter(x => x.a.par_exercice?.[q.id]);
          return (
            <section key={q.id} className={carte}>
              <h2 className="text-[15px] font-bold text-gray-900">{q.titre}</h2>
              <p className="text-[13px] text-gray-500 mt-0.5 mb-2">{q.consigne}</p>
              {ph ? (
                <div className="grid grid-cols-[repeat(auto-fill,minmax(120px,1fr))] gap-2.5 p-3 border-2 border-dashed border-gray-200 rounded-xl">
                  {ph.map((c, k) => (
                    <figure key={c} className="m-0">
                      <img src={urls[c]} alt={`Page ${k + 1}`} className="block w-full aspect-[3/4] object-cover rounded-lg border border-gray-200 bg-white" />
                      <figcaption className="flex justify-between text-xs text-gray-500 mt-1"><span>Page {k + 1}</span><button onClick={() => retirerPhoto(q.id, c)} className="text-red-600 underline">Retirer</button></figcaption>
                    </figure>
                  ))}
                  {ph.length < (r.photos_max || 4) && <button onClick={() => { choixPhoto.current.dataset.q = q.id; choixPhoto.current.click(); }} disabled={envoiPhoto === q.id} className="aspect-[3/4] rounded-lg border-2 border-dashed border-indigo-300 text-sm font-bold text-indigo-700 hover:bg-indigo-50">{envoiPhoto === q.id ? 'Envoi…' : '＋ Ajouter une page'}</button>}
                </div>
              ) : (
                <textarea value={v} maxLength={q.max} onChange={e => setReps(x => ({ ...x, [q.id]: e.target.value }))}
                  className={`w-full rounded-xl border-[1.5px] border-gray-200 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 outline-none px-3 py-2.5 text-sm leading-relaxed ${q.max > 15000 ? 'min-h-[280px]' : 'min-h-[180px]'}`}
                  placeholder="Rédigez votre réponse en reprenant la numérotation des questions (1, 2, 3 a…)." />
              )}
              <div className="flex flex-wrap items-center gap-2 mt-1.5">
                <span className="text-xs text-gray-500 flex-1">{ph ? `${ph.length} photo${ph.length > 1 ? 's' : ''}` : `${String(v).length.toLocaleString('fr-FR')} / ${q.max.toLocaleString('fr-FR')} caractères`} · {suivi}</span>
                {!ph && !String(v).trim() && <button onClick={() => { choixPhoto.current.dataset.q = q.id; choixPhoto.current.click(); }} disabled={envoiPhoto === q.id} className="text-xs font-bold text-indigo-700 border border-indigo-200 rounded-lg px-2.5 py-1 hover:bg-indigo-50">{envoiPhoto === q.id ? "Envoi de l'image…" : '🖼️ Envoyer une photo'}</button>}
              </div>
              {versions.map(({ a, k }, i) => (
                <details key={k} open={i === versions.length - 1} className="mt-3 rounded-xl border border-indigo-100 bg-indigo-50/40 px-3.5 py-2.5">
                  <summary className="cursor-pointer flex flex-wrap items-center justify-between gap-2 text-[13px] font-bold text-indigo-900">
                    <span>🤖 Version {k}{a.definitive ? ' (définitive)' : ''} · {examenDate(a.at)}{a.reprises?.[q.id] ? <span className="font-normal text-gray-500"> · inchangée depuis la version {a.reprises[q.id]}</span> : null}</span>
                    {a.notes?.[q.id] !== undefined && <span className="text-indigo-700">{examenNote(a.notes[q.id])} / {examenNote(a.points[q.id])}</span>}
                  </summary>
                  <div className="mt-2"><ExamenMarkdown texte={a.par_exercice[q.id]} /></div>
                </details>
              ))}
            </section>
          );
        })}
        <input ref={choixPhoto} type="file" accept="image/*" multiple hidden onChange={e => { const f = [...(e.target.files || [])]; e.target.value = ''; envoyerPhotos(choixPhoto.current.dataset.q, f); }} />

        <section className={`${carte} sticky bottom-4`}>
          {restant === 0 ? (
            <p className="text-sm text-gray-700">Vous avez utilisé vos {max} versions corrigées pour ce sujet{derniere ? ` : note définitive ${examenNote(derniere.note_globale)} / 20` : ''}.</p>
          ) : (
            <div className="flex flex-wrap items-center gap-3">
              <p className="flex-1 min-w-[220px] text-[13px] text-gray-600">
                {vides.length ? `Encore ${vides.length} exercice${vides.length > 1 ? 's' : ''} à rédiger avant la correction.` : aCorriger.length ? `${aCorriger.length} exercice${aCorriger.length > 1 ? 's' : ''} ser${aCorriger.length > 1 ? 'ont' : 'a'} corrigé${aCorriger.length > 1 ? 's' : ''} · il vous reste ${restant} version${restant > 1 ? 's' : ''}.` : 'Modifiez au moins une réponse pour une nouvelle correction.'}
              </p>
              <button onClick={() => setConfirmer(true)} disabled={correction || vides.length > 0 || !aCorriger.length}
                className="text-sm font-bold text-white bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 rounded-xl px-4 py-2.5">
                {correction ? 'Correction en cours… (environ 1 minute)' : `Envoyer ma copie à la correction (version ${analyses.length + 1} / ${max})`}
              </button>
            </div>
          )}
        </section>
        {confirmer && (
          <div className="fixed inset-0 z-50 bg-black/40 grid place-items-center px-4" onClick={() => setConfirmer(false)}>
            <div className="bg-white rounded-2xl max-w-md w-full p-5 shadow-xl" onClick={e => e.stopPropagation()}>
              <h3 className="text-lg font-bold text-gray-900">Envoyer la version {analyses.length + 1} / {max} ?</h3>
              <p className="text-sm text-gray-600 mt-2 leading-relaxed">{aCorriger.length} exercice{aCorriger.length > 1 ? 's' : ''} ser{aCorriger.length > 1 ? 'ont' : 'a'} corrigé{aCorriger.length > 1 ? 's' : ''} par l'IA ; les autres gardent leur note.{analyses.length + 1 === max ? ' C’est votre dernière version : elle donne votre note définitive.' : ''}</p>
              <div className="flex justify-end gap-2 mt-4">
                <button onClick={() => setConfirmer(false)} className="text-sm font-semibold text-gray-600 px-4 py-2 rounded-xl hover:bg-gray-100">Annuler</button>
                <button onClick={corriger} className="text-sm font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl px-4 py-2">Envoyer à la correction</button>
              </div>
            </div>
          </div>
        )}
      </>)}
    </div>
  );
}

// Page des packs de sujets blancs (onglet Examens blancs) : paiement unique PayPal, prix calculé par le serveur
function ExamenPacksView({ onRetour, initial }) {
  const [d, setD] = useState(null);
  const [erreur, setErreur] = useState(null);
  const [choix, setChoix] = useState(initial || 5);
  const [paye, setPaye] = useState(null);
  const [paiement, setPaiement] = useState(false);
  const [cgv, setCgv] = useState(false);
  const [sdkPret, setSdkPret] = useState(!!window.paypal?.Buttons);
  const zonePaypal = useRef(null), zoneCarte = useRef(null);
  useEffect(() => { quizApi('/api/examens/packs').then(setD, e => setErreur(e.message)); }, []);
  useEffect(() => {
    if (sdkPret) return;
    const i = setInterval(() => { if (window.paypal?.Buttons) { setSdkPret(true); clearInterval(i); } }, 200);
    const t = setTimeout(() => { clearInterval(i); if (!window.paypal?.Buttons) setErreur("Le module de paiement PayPal n'a pas pu se charger. Rechargez la page."); }, 10000);
    return () => { clearInterval(i); clearTimeout(t); };
  }, [sdkPret]);
  useEffect(() => {
    if (!zonePaypal.current) return;
    zonePaypal.current.innerHTML = ''; if (zoneCarte.current) zoneCarte.current.innerHTML = '';
    if (!sdkPret || !d || paye || !cgv) return;
    const createOrder = async () => { setErreur(null); const x = await quizApi('/api/examens/paypal/create-order', { method: 'POST', body: JSON.stringify({ nb: choix, cgv: true }) }); return x.id; };
    const onApprove = async (data) => {
      setPaiement(true);
      try {
        const x = await quizApi('/api/examens/paypal/capture-order', { method: 'POST', body: JSON.stringify({ orderID: data.orderID }) });
        if (x.status !== 'COMPLETED') throw new Error('Paiement non confirmé. Si vous avez été débité, écrivez-nous : contact@passcrpe.fr.');
        setPaye(choix);
      } catch (e) { setErreur(e.message); }
      finally { setPaiement(false); }
    };
    const onError = () => setErreur('Une erreur est survenue avec PayPal. Réessayez.');
    const boutons = [
      [window.paypal.Buttons({ fundingSource: window.paypal.FUNDING.PAYPAL, style: { layout: 'horizontal', color: 'blue', shape: 'pill', label: 'pay', height: 45 }, createOrder, onApprove, onError }), zonePaypal.current],
      [window.paypal.Buttons({ fundingSource: window.paypal.FUNDING.CARD, style: { layout: 'horizontal', color: 'black', shape: 'pill', label: 'pay', height: 45 }, createOrder, onApprove, onError }), zoneCarte.current],
    ];
    boutons.forEach(([b, z]) => { if (z && b.isEligible()) b.render(z); });
    return () => boutons.forEach(([b]) => { try { b.close(); } catch { /* déjà fermé */ } });
  }, [sdkPret, d, choix, paye, cgv]);
  const p = d?.packs.find(x => x.nb === choix);
  const eur = (v) => `${String(v).replace('.', ',')} €`;
  const carte = 'bg-white border border-gray-200 rounded-[18px] px-5 py-[18px] mb-3.5 shadow-[0_1px_2px_rgba(16,24,40,.04),0_6px_18px_rgba(16,24,40,.04)]';
  return (
    <div className="flex-1 overflow-y-auto px-4 pt-6 pb-24">
      <button onClick={onRetour} className="text-[13px] font-bold text-indigo-700 hover:text-indigo-900">← Mes sujets blancs</button>
      <h1 className="text-[24px] font-bold text-gray-900 tracking-tight mt-2">Ajouter des sujets blancs corrigés</h1>
      <p className="text-sm text-gray-500 mt-1 mb-4 leading-relaxed max-w-2xl">Vous ne payez pas seulement un sujet : vous payez sa <b className="text-gray-700">correction détaillée par l'IA</b>. Chaque sujet comprend le sujet complet en PDF, la rédaction dans l'app (en texte ou en photo de votre copie) et <b className="text-gray-700">jusqu'à {d?.max_analyses || 4} versions corrigées</b>, exercice par exercice, avec une note sur 20.</p>
      {erreur && <p className="mb-3 text-sm text-red-600 bg-red-50 border border-red-200 rounded-xl px-3 py-2">{erreur}</p>}
      {!d && !erreur && <p className="text-sm text-gray-400">Chargement des packs…</p>}
      {paye ? (
        <section className={`${carte} border-emerald-200`}>
          <h2 className="text-lg font-bold text-emerald-700">✓ Paiement confirmé</h2>
          <p className="text-sm text-gray-600 mt-1">{paye} sujet{paye > 1 ? 's' : ''} {paye > 1 ? 'ont été ajoutés' : 'a été ajouté'} à votre compte. Choisissez-les dans la liste de vos sujets blancs.</p>
          <button onClick={onRetour} className="mt-3 text-sm font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl px-4 py-2">Choisir mes sujets</button>
        </section>
      ) : d && (<>
        {d.abonne && <p className="mb-3 text-sm font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-xl px-3 py-2 inline-block">🎁 Abonné PassCRPE : ‑{d.remise_pct} % sur tous les packs</p>}
        <div className="grid gap-3 sm:grid-cols-3 max-w-3xl">
          {d.packs.map(x => {
            const on = x.nb === choix;
            return (
              <button key={x.nb} onClick={() => setChoix(x.nb)} disabled={paiement}
                className={`relative text-left rounded-2xl border-2 px-4 py-4 transition-colors ${on ? 'border-indigo-500 bg-indigo-50' : 'border-gray-200 bg-white hover:border-indigo-300'}`}>
                {x.nb === 10 && <span className="absolute -top-2.5 right-3 text-[11px] font-bold text-white bg-rose-500 rounded-full px-2 py-0.5">Le moins cher par sujet</span>}
                <span className="block text-sm font-bold text-gray-900">{x.nb} sujet{x.nb > 1 ? 's' : ''}</span>
                <span className="block mt-1"><b className="text-2xl font-black text-indigo-700">{eur(x.prix)}</b>{d.abonne && <s className="ml-2 text-sm text-gray-400">{eur(x.prix_normal)}</s>}</span>
                <span className="block text-xs text-gray-500 mt-0.5">soit {eur(x.par_sujet)} par sujet</span>
              </button>
            );
          })}
        </div>
        <section className={`${carte} max-w-3xl mt-4`}>
          <p className="text-sm text-gray-700"><b>Récapitulatif :</b> {p?.nb} sujet{p?.nb > 1 ? 's' : ''} blanc{p?.nb > 1 ? 's' : ''} corrigé{p?.nb > 1 ? 's' : ''} par l'IA · <b>{p && eur(p.prix)} TTC</b>, en une seule fois.</p>
          <ul className="text-[13px] text-gray-600 mt-2 space-y-0.5 list-disc pl-5">
            <li>Paiement unique : ce n'est pas un abonnement, rien ne sera prélevé ensuite.</li>
            <li>Les sujets s'ajoutent à votre compte, sans date limite, et restent utilisables même sans abonnement.</li>
            <li>Vous choisissez chaque sujet (matière et niveau) au moment de le commencer.</li>
          </ul>
          <CaseCgv coche={cgv} onChange={setCgv} />
          <div className="mt-4 max-w-sm space-y-2">
            {!cgv && <p className="text-xs text-gray-400">Cochez la case ci-dessus pour afficher le paiement.</p>}
            {paiement && <p className="text-sm text-indigo-700">Confirmation du paiement…</p>}
            <div ref={zonePaypal} />
            <div ref={zoneCarte} />
          </div>
        </section>
      </>)}
    </div>
  );
}

function EpreuvesView({ profile, onPaymentConfirmed }) {
  const [packs, setPacks] = useState(null); // pack présélectionné (1, 5 ou 10) quand la page des packs est ouverte
  const [examen, setExamen] = useState(null); // sujet blanc ouvert
  const [showPaywall, setShowPaywall] = useState(false);
  const carte = 'bg-white border border-gray-200 rounded-[18px] px-5 py-[18px] mb-3.5 shadow-[0_1px_2px_rgba(16,24,40,.04),0_6px_18px_rgba(16,24,40,.04)]';
  if (examen) return <ExamenSujetView id={examen} onRetour={() => setExamen(null)} />;
  if (packs) return <ExamenPacksView initial={packs} onRetour={() => setPacks(null)} />;
  return (
    <div className="flex-1 overflow-y-auto px-4 pt-5 pb-24">
      {showPaywall && (
        <PaywallModal questionsUsed={0} onUnlock={() => { setShowPaywall(false); onPaymentConfirmed?.(); }} onClose={() => setShowPaywall(false)} />
      )}
      <h1 className="text-[24px] font-bold text-gray-900 tracking-tight mb-1">Examens blancs{profile?.concours ? <span className="text-sm font-semibold text-gray-400"> · {profile.concours.replace('Concours externe et externe spécial — ', 'externe ')}</span> : null}</h1>

      <ExamensBlancsSection carte={carte} onOuvrir={setExamen} onAbonner={() => setShowPaywall(true)} onPacks={nb => setPacks(typeof nb === 'number' ? nb : 5)} />
    </div>
  );
}

function ParcoursView({ authUser, progress, onLancerFrancais, onLancerMaths, isPaid = true, isLocked = false, freeQsFrancais = 0, freeQsMaths = 0, onPaymentConfirmed }) {
  const essaiCtx = useContext(EssaiContext);
  const [showPaywall, setShowPaywall] = useState(false);
  // Départ du parcours : la date d'inscription, ou le jour où la personne l'a recommencé
  const [debut, setDebut] = useState(() => authUser?.user_metadata?.parcours_passcrpe_debut || (authUser?.created_at ? jourLocal(new Date(authUser.created_at)) : null));
  useEffect(() => { setDebutPlan(debut); }, [debut]);
  const [enregistrement, setEnregistrement] = useState(false);
  const [confirmerReset, setConfirmerReset] = useState(false);
  const [replies, setReplies] = useState({}); // étapes repliées / dépliées par la personne

  const demarrer = async () => {
    const d = jourLocal();
    setEnregistrement(true);
    setDebut(d);
    try { await sbClient.auth.updateUser({ data: { parcours_passcrpe_debut: d } }); } catch { /* gardé pour cette visite */ }
    setEnregistrement(false);
    setConfirmerReset(false);
    setReplies({});
  };

  // Étapes = quinzaines du calendrier, du départ au 28 février (repli : les 4 étapes de 15 jours)
  const plan = planQuinzaines(progress, debut);
  const ETAPES = plan ? plan.periodes.map(pe => ({ francais: pe.groupes.filter(x => x.matiere === 'francais').map(x => x.id), maths: pe.groupes.filter(x => x.matiere === 'maths').map(x => x.thematique) })) : PARCOURS_ETAPES;
  const nbEtapes = ETAPES.length;
  const jour = debut ? Math.max(0, Math.round((new Date(`${jourLocal()}T00:00:00`) - new Date(`${debut}T00:00:00`)) / 864e5)) : null;
  const termine = plan ? new Date(`${jourLocal()}T00:00:00`) > plan.fin : jour !== null && jour >= nbEtapes * PARCOURS_JOURS;
  const etapeCourante = plan ? plan.k : jour === null ? 0 : Math.min(Math.floor(jour / PARCOURS_JOURS), nbEtapes - 1);
  const dureeEtape = (i) => (plan ? Math.round((plan.periodes[i].fin - plan.periodes[i].debut) / 864e5) + 1 : PARCOURS_JOURS);
  const jourDansEtape = plan ? (termine ? dureeEtape(etapeCourante) : plan.jourDansQ) : jour === null ? 0 : (termine ? PARCOURS_JOURS : (jour % PARCOURS_JOURS) + 1);

  const g = (matiere, thematique) => progress?.groupes?.[`${matiere}|${thematique}`] || null;
  const groupesEtape = (e) => [
    ...e.francais.map(id => ({ matiere: 'francais', id, label: FRANCAIS_TOPICS.find(t => t.id === id)?.label || id, thematique: TOPIC_TO_THEMATIQUE[id] })),
    ...e.maths.map(th => ({ matiere: 'maths', id: th, label: th, thematique: th })),
  ];
  const totauxEtape = (e) => groupesEtape(e).reduce((a, x) => { const p = g(x.matiere, x.thematique); return { total: a.total + (p?.total || 0), acquises: a.acquises + (p?.acquises || 0) }; }, { total: 0, acquises: 0 });
  const titreEtape = (e) => groupesEtape(e).map(x => x.label.split(' et ')[0].split(',')[0]).join(' · ') || 'Révisions et sujets blancs';
  const lancer = (x, niveauId) => (x.matiere === 'francais' ? onLancerFrancais(x.id, niveauId) : onLancerMaths(x.thematique, niveauId));
  // Classe conseillée : la première (5e → 3e) qui a encore des notions à acquérir
  const classeConseillee = (x) => {
    const p = g(x.matiere, x.thematique);
    return PARCOURS_CLASSES.find(([, c]) => { const pc = p?.parClasse?.[c]; return !pc || pc.acquises < pc.total; }) || PARCOURS_CLASSES[0];
  };

  const cur = totauxEtape(ETAPES[etapeCourante]);
  const pctEtape = cur.total ? Math.round(cur.acquises / cur.total * 100) : 0;
  const prochain = groupesEtape(ETAPES[etapeCourante]).find(x => { const p = g(x.matiere, x.thematique); return !p || p.acquises < p.total; });
  const jEcrits = joursAvant('2027-03-30');
  const oj = objectifJour(progress);
  const prenom = (authUser?.user_metadata?.prenom || '').trim();
  const aujourdhui = new Date().toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  const dateEtape = (i, fin) => (plan ? (fin ? plan.periodes[i].fin : plan.periodes[i].debut) : ajouterJours(debut, i * PARCOURS_JOURS + (fin ? PARCOURS_JOURS - 1 : 0)));
  const etatEtape = (i) => (!debut ? 'afaire' : termine || i < etapeCourante ? 'fini' : i === etapeCourante ? 'cours' : 'afaire');
  const estReplie = (i) => (replies[i] ?? (debut ? i !== etapeCourante : i !== 0));

  // Styles repris du parcours du Quiz CRPE (accent indigo PassCRPE au lieu de l'orange)
  const ROND = {
    fini:   'bg-emerald-500 text-white',
    cours:  'bg-white text-indigo-700 border-[3px] border-indigo-500 shadow-[0_0_0_5px_rgba(99,102,241,.14)]',
    afaire: 'bg-white text-gray-500 border-2 border-gray-300',
    ferme:  'bg-gray-100 text-gray-400 border-2 border-gray-200 text-base',
  };
  const BADGE = {
    fini:   'bg-emerald-100 text-emerald-700',
    cours:  'bg-indigo-50 text-indigo-700',
    afaire: 'bg-gray-100 text-gray-500',
    avenir: 'bg-violet-50 text-violet-700',
  };
  const btn = (plein) => `rounded-[10px] px-3.5 py-2 text-[13px] font-extrabold whitespace-nowrap border-[1.5px] transition-colors ${plein ? 'bg-indigo-600 border-indigo-600 text-white hover:bg-indigo-700' : 'bg-white border-gray-200 text-gray-800 hover:border-indigo-600 hover:text-indigo-700'}`;

  const Item = ({ n, etat, rondTexte, lbl, titre, children, cote }) => (
    <div className="relative grid grid-cols-1 min-[700px]:grid-cols-[1fr_auto] gap-4 items-center bg-white border border-gray-200 rounded-[18px] px-[22px] py-[18px] mb-3.5 shadow-[0_1px_2px_rgba(16,24,40,.04),0_6px_18px_rgba(16,24,40,.04)]">
      <span className={`absolute -left-[44px] min-[700px]:-left-[64px] top-[18px] w-8 h-8 min-[700px]:w-11 min-[700px]:h-11 rounded-full grid place-items-center font-black text-[13px] min-[700px]:text-[15px] z-[1] ${ROND[etat]}`}>
        {rondTexte ?? (etat === 'fini' ? '✓' : n)}
      </span>
      <div className="min-w-0">
        <span className="text-[12.5px] font-extrabold text-rose-600">{lbl}</span>
        <h4 className="mt-[3px] mb-1.5 text-[17px] font-bold text-gray-900">{titre}</h4>
        {children}
      </div>
      <div className="flex min-[700px]:flex-col items-center min-[700px]:items-end justify-between gap-2.5">{cote}</div>
    </div>
  );

  return (
    <div className="flex-1 overflow-y-auto px-4 pt-6 pb-24">
      {showPaywall && (
        <PaywallModal
          questionsUsed={freeQsFrancais + freeQsMaths}
          onUnlock={() => { setShowPaywall(false); onPaymentConfirmed?.(); }}
          onClose={() => setShowPaywall(false)}
        />
      )}

      <div className="min-[1100px]:grid min-[1100px]:grid-cols-[minmax(0,1fr)_330px] gap-7 items-start">
        <div className="min-w-0">
          {/* ── Bandeau (comme le Quiz CRPE) ── */}
          <section className="relative overflow-hidden rounded-[22px] px-6 py-7 min-[700px]:px-[34px] min-[700px]:py-[30px] text-white grid min-[700px]:grid-cols-[1fr_auto] gap-6 items-center shadow-[0_20px_40px_-24px_rgba(30,27,46,.6)]"
            style={{ background: 'radial-gradient(520px 260px at 72% 125%, rgba(99,102,241,.55), transparent 70%), linear-gradient(120deg, #1e1b2e, #241f4a 60%, #2e1d4d)' }}>
            <div className="min-w-0">
              <div className="text-indigo-300 font-extrabold text-sm">⏳ {jEcrits > 0 ? `J-${jEcrits} avant les écrits` : 'Les écrits sont passés : place aux oraux'}</div>
              <h2 className="mt-1.5 mb-2 text-[26px] min-[700px]:text-[30px] font-bold tracking-tight">{NOUVELLE_APP ? 'Mon parcours guidé 🧭' : prenom ? `Bonjour ${prenom} 👋` : 'Mon parcours 👋'}</h2>
              <div className="flex flex-wrap gap-x-[18px] gap-y-1.5 mb-2.5 text-amber-200 text-sm font-semibold">
                <span>📆 {aujourdhui.charAt(0).toUpperCase() + aujourdhui.slice(1)}</span>
                {oj.tot > 0 && (!oj.parJour
                  ? <span>{oj.plan ? '✅ Votre quinzaine est à jour : tous ses exercices sont faits' : `🎉 Objectif de ${OBJ_PCT} % des notions atteint`}</span>
                  : oj.faitesAuj >= oj.parJour
                    ? <span>✅ Objectif du jour atteint : <b className="text-white">{nfr(oj.faitesAuj)} / {nfr(oj.parJour)} exercices</b></span>
                    : <span>🎯 Objectif du jour : <b className="text-white">{nfr(oj.faitesAuj)} / {nfr(oj.parJour)} exercices</b> · encore {nfr(oj.parJour - oj.faitesAuj)}</span>)}
              </div>
              <p className="m-0 mb-4 text-gray-300 text-[15px] leading-relaxed">
                {plan
                  ? <>Votre parcours vers le CRPE, par quinzaines du {dateCourte(plan.debut)} au 28 février : chaque quinzaine a ses groupes de notions de français et de maths, puis deux sujets blancs (français et maths). Moins il reste de temps, plus une quinzaine contient de notions.</>
                  : <>Votre parcours vers le CRPE, par étapes de {PARCOURS_JOURS} jours : un groupe de notions de français et un groupe de notions de maths, puis deux sujets blancs (français et maths) sur les notions vues.</>}
              </p>
              {/* Mois d'essai, dans le bandeau */}
              {essaiCtx?.active ? (
                <div className="mt-1 mb-3 px-[13px] py-[9px] rounded-xl bg-orange-400/20 border border-orange-400/45 text-orange-200 text-sm leading-snug">
                  🎁 <b className="text-white">Mois d’essai :</b> accès complet jusqu'au {essaiDateFin(essaiCtx.fin)} inclus
                </div>
              ) : essaiCtx?.dispo ? (
                <div className="mt-1 mb-3 px-[13px] py-[9px] rounded-xl bg-orange-400/20 border border-orange-400/45 text-orange-200 text-sm leading-snug">
                  🎁 <b className="text-white">Un mois d’essai vous est offert</b>, sans limite de questions. Il démarre quand vous cliquez :
                  <EssaiBouton className="block mt-2.5 w-full min-h-[44px] rounded-xl bg-orange-400 hover:bg-orange-300 text-[#1f1147] text-[15px] font-extrabold disabled:opacity-60 disabled:cursor-wait" />
                </div>
              ) : null}
              <div className="mb-4"><SeanceHero progress={progress} /></div>
              <div className="flex flex-wrap gap-2 items-center mb-[18px]">
                {(debut
                  ? [termine ? '🎉 Parcours terminé' : `🗓️ Quinzaine ${etapeCourante + 1} sur ${nbEtapes} · jour ${jourDansEtape} / ${dureeEtape(etapeCourante)}`, ...(termine ? [] : [`📝 Sujets blancs le ${dateCourte(dateEtape(etapeCourante, true))}`])]
                  : [`🗓️ ${nbEtapes} quinzaines`, '📝 2 sujets blancs par quinzaine']
                ).map(t => <span key={t} className="bg-white/10 border border-white/20 rounded-full px-3 py-[5px] text-[13px] font-semibold">{t}</span>)}
              </div>
              {!debut ? (
                <button onClick={demarrer} disabled={enregistrement} className="inline-flex gap-2.5 items-center bg-indigo-500 hover:bg-indigo-600 text-white rounded-xl px-5 py-3.5 font-extrabold text-[15px] shadow-[0_10px_24px_-10px_rgba(99,102,241,.9)] disabled:opacity-60">
                  Commencer mon parcours aujourd'hui →
                </button>
              ) : prochain && !termine ? (
                <button onClick={() => lancer(prochain, classeConseillee(prochain)[0])} className="inline-flex gap-2.5 items-center bg-indigo-500 hover:bg-indigo-600 text-white rounded-xl px-5 py-3.5 font-extrabold text-[15px] shadow-[0_10px_24px_-10px_rgba(99,102,241,.9)]">
                  ▶ Continuer : {prochain.label.split(' et ')[0].split(',')[0]} · {classeConseillee(prochain)[1]}
                </button>
              ) : null}
            </div>
            {/* Anneau : notions acquises de l'étape en cours */}
            <div className="absolute right-3.5 top-4 w-[82px] h-[82px] min-[700px]:relative min-[700px]:right-auto min-[700px]:top-auto min-[700px]:w-[140px] min-[700px]:h-[140px]">
              <svg viewBox="0 0 140 140" className="w-full h-full -rotate-90 block">
                <circle cx="70" cy="70" r="60" fill="none" stroke="rgba(255,255,255,.14)" strokeWidth="12" />
                <circle cx="70" cy="70" r="60" fill="none" stroke="#818cf8" strokeWidth="12" strokeLinecap="round" strokeDasharray="377" strokeDashoffset={Math.round(377 * (1 - pctEtape / 100))} />
              </svg>
              <div className="absolute inset-0 grid place-content-center text-center">
                <strong className="text-[19px] min-[700px]:text-[32px] font-black">{pctEtape} %</strong>
                <small className="hidden min-[700px]:block text-gray-300 text-xs">{cur.acquises} / {cur.total} notions</small>
              </div>
            </div>
          </section>

          {/* Essai gratuit */}
          {!isPaid && (
            <div className={`mt-4 rounded-2xl border px-4 py-3 ${isLocked ? 'border-indigo-200 bg-indigo-50' : 'border-gray-200 bg-white'}`}>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                <p className="text-xs font-bold text-gray-700">Essai gratuit</p>
                {[['Français', freeQsFrancais, 'bg-indigo-500'], ['Maths', freeQsMaths, 'bg-emerald-500']].map(([label, n, couleur]) => (
                  <div key={label} className="flex items-center gap-2 text-xs text-gray-500">
                    <span>{label}</span>
                    <span className="w-16 h-1.5 rounded-full bg-gray-100 overflow-hidden"><i className={`block h-full ${n >= FREE_QUESTION_LIMIT ? 'bg-red-400' : couleur}`} style={{ width: `${Math.min(100, n / FREE_QUESTION_LIMIT * 100)}%` }} /></span>
                    <b className={n >= FREE_QUESTION_LIMIT ? 'text-red-500' : 'text-gray-600'}>{Math.min(n, FREE_QUESTION_LIMIT)}/{FREE_QUESTION_LIMIT}</b>
                  </div>
                ))}
                <button onClick={() => setShowPaywall(true)} className={`ml-auto px-3.5 py-2 rounded-xl text-xs font-bold ${isLocked ? 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-md shadow-indigo-200' : 'border border-indigo-200 text-indigo-700 hover:bg-indigo-50'}`}>
                  🔓 Débloquer mon accès complet
                </button>
              </div>
              {isLocked && <p className="text-[11px] text-gray-500 mt-2">Vos {FREE_QUESTION_LIMIT} questions gratuites sont utilisées · Accès illimité pour continuer votre parcours.</p>}

            </div>
          )}

          {/* ── Une section par étape (comme le Quiz CRPE) ── */}
          {ETAPES.map((e, i) => {
            const etat = etatEtape(i), replie = estReplie(i), t = totauxEtape(e);
            let n = 0;
            return (
              <section key={i} className="mt-[38px]">
                <div
                  role="button" tabIndex={0} aria-expanded={!replie}
                  onClick={() => setReplies(r => ({ ...r, [i]: !replie }))}
                  onKeyDown={(ev) => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); setReplies(r => ({ ...r, [i]: !replie })); } }}
                  className={`group relative cursor-pointer select-none rounded-xl border px-[18px] pt-14 pb-3.5 min-[700px]:pt-3.5 min-[700px]:pr-[150px] flex flex-wrap items-baseline gap-x-3.5 gap-y-1.5 ${replie ? 'mb-0 bg-indigo-50/40 border-indigo-100' : 'mb-4 bg-white border-gray-200'}`}
                >
                  <span className="absolute left-3.5 top-3 min-[700px]:left-auto min-[700px]:right-3.5 min-[700px]:top-1/2 min-[700px]:-translate-y-1/2 px-3.5 py-2 rounded-full bg-indigo-600 group-hover:bg-indigo-700 text-white text-[13.5px] font-extrabold whitespace-nowrap shadow-[0_4px_12px_rgba(79,70,229,.3)]">
                    {replie ? 'Afficher ▾' : 'Réduire ▴'}
                  </span>
                  <h3 className="m-0 text-[21px] font-bold text-gray-900 tracking-tight group-hover:text-indigo-700">
                    {etat === 'fini' ? '✅' : etat === 'cours' ? '📘' : '📗'} Étape {i + 1} · {titreEtape(e)}
                  </h3>
                  <em className={`not-italic text-xs font-extrabold px-2.5 py-1 rounded-full ${etat === 'cours' ? 'bg-indigo-600 text-white' : etat === 'fini' ? 'bg-emerald-100 text-emerald-700' : 'bg-gray-100 text-gray-500'}`}>
                    {debut ? `Du ${dateCourte(dateEtape(i))} au ${dateCourte(dateEtape(i, true))}` : `${PARCOURS_JOURS} jours`}
                  </em>
                  <p className="m-0 w-full text-gray-500 text-sm">
                    {etat === 'cours' ? `En cours · jour ${jourDansEtape} sur ${dureeEtape(i)} · ` : etat === 'fini' ? 'Terminée · ' : ''}{t.acquises} / {t.total} notions acquises. {dureeEtape(i)} jours de pratique{etat === 'cours' && oj.parJour ? `, soit ${pluriel(oj.parJour, 'exercice')} par jour` : ''}, puis deux sujets blancs.
                  </p>
                </div>

                {!replie && (
                  <div className="relative pl-11 min-[700px]:pl-16">
                    <span className="absolute left-[15px] min-[700px]:left-[21px] top-[22px] bottom-[22px] w-[3px] rounded bg-gray-200" />
                    {groupesEtape(e).map(x => {
                      n++;
                      const p = g(x.matiere, x.thematique);
                      const pct = p?.total ? Math.round(p.acquises / p.total * 100) : 0;
                      const fini = p && p.total && p.acquises >= p.total;
                      const et = fini ? 'fini' : (etat === 'cours' || (p?.acquises > 0)) ? 'cours' : 'afaire';
                      const fr = x.matiere === 'francais';
                      return (
                        <Item
                          key={`${x.matiere}-${x.id}`} n={n} etat={et}
                          lbl={`Étape ${i + 1}.${n} · ${fr ? 'Français' : 'Maths'} · groupe de notions`}
                          titre={`${fr ? '✍️' : '🔢'} ${x.label}`}
                          cote={<>
                            <span className={`text-xs font-extrabold px-[11px] py-[5px] rounded-full whitespace-nowrap ${BADGE[et]}`}>{et === 'fini' ? 'Terminé' : et === 'cours' ? `En cours · ${pct} %` : 'À faire'}</span>
                            <button onClick={() => lancer(x, classeConseillee(x)[0])} className={btn(etat === 'cours' && prochain && prochain.id === x.id)}>Commencer l'entraînement</button>
                          </>}
                        >
                          <p className="m-0 text-sm text-gray-600 leading-relaxed"><b className="text-gray-800">{nfr(p?.questions || 0)} questions</b> · {nfr(p?.acquises || 0)} notions maîtrisées sur {nfr(p?.total || 0)}{p?.enCours ? ` · ${nfr(p.enCours)} en cours` : ''}</p>
                          <span className="block mt-1 text-[13px] text-gray-500"><b className="text-gray-700">{p?.faites ? `${nfr(p.faites)} question${p.faites > 1 ? 's' : ''} faite${p.faites > 1 ? 's' : ''}` : 'Aucune question faite'}</b>{p?.moyenne != null ? <> · note moyenne <b className="text-gray-700">{String(p.moyenne).replace('.', ',')}/10</b></> : null}</span>
                          <div className="h-1.5 max-w-[300px] rounded-full bg-gray-100 overflow-hidden mt-3"><i className={`block h-full rounded-full ${et === 'cours' ? 'bg-indigo-500' : 'bg-emerald-500'}`} style={{ width: `${pct}%` }} /></div>
                          <div className="flex flex-wrap gap-1.5 mt-2.5">
                            {PARCOURS_CLASSES.map(([niveauId, classe]) => {
                              const c = p?.parClasse?.[classe];
                              return (
                                <button key={niveauId} onClick={() => lancer(x, niveauId)} className="border border-gray-200 bg-gray-50 rounded-full px-2.5 py-1 text-[12.5px] font-bold text-gray-700 hover:border-indigo-500 hover:text-indigo-700 hover:bg-indigo-50">
                                  {classe}{c ? ` · ${c.acquises}/${c.total}` : ''}
                                </button>
                              );
                            })}
                          </div>
                        </Item>
                      );
                    })}
                    {[['francais', 'Sujet blanc de français', '📝'], ['maths', 'Sujet blanc de maths', '📐']].map(([m, titre, ic]) => {
                      n++;
                      return (
                        <Item
                          key={m} n={n} etat="ferme" rondTexte="🔒"
                          lbl={`Étape ${i + 1}.${n} · Fin de l'étape${debut ? ` · ${dateCourte(dateEtape(i, true))}` : ''}`}
                          titre={`${ic} ${titre}`}
                          cote={<span className={`text-xs font-extrabold px-[11px] py-[5px] rounded-full whitespace-nowrap ${BADGE.avenir}`}>Bientôt disponible</span>}
                        >
                          <p className="m-0 text-sm text-gray-600 leading-relaxed">Sur les notions {m === 'francais' ? 'de français' : 'de maths'} de l'étape. Les deux sujets blancs sont à faire pour terminer l'étape.</p>
                        </Item>
                      );
                    })}
                  </div>
                )}
              </section>
            );
          })}

          {debut && (
            <div className="mt-8 text-center">
              {confirmerReset ? (
                <p className="text-xs text-gray-500">
                  Recommencer le parcours à partir d'aujourd'hui ? Vos notions acquises sont conservées.{' '}
                  <button onClick={demarrer} className="font-bold text-indigo-600 hover:underline">Oui, recommencer</button>{' · '}
                  <button onClick={() => setConfirmerReset(false)} className="font-semibold text-gray-500 hover:underline">Annuler</button>
                </p>
              ) : (
                <button onClick={() => setConfirmerReset(true)} className="text-xs font-semibold text-gray-400 hover:text-gray-600">Recommencer le parcours à partir d'aujourd'hui</button>
              )}
            </div>
          )}
        </div>

        {/* ── Plan du parcours, à droite sur ordinateur (comme le Quiz CRPE) ── */}
        <aside className="hidden min-[1100px]:block sticky top-4">
          <div className="bg-white border border-gray-200 rounded-[20px] px-[18px] py-5 shadow-[0_1px_2px_rgba(16,24,40,.04),0_8px_24px_rgba(16,24,40,.05)]">
            <h3 className="m-0 mb-1 text-lg font-bold text-gray-900">🧭 Mon parcours en {nbEtapes} quinzaine{nbEtapes > 1 ? 's' : ''}</h3>
            <p className="m-0 mb-4 text-[13px] text-gray-500 leading-relaxed">{plan ? `Du ${dateCourte(plan.debut)} au 28 février : chaque quinzaine a ses groupes de notions de français et de maths, puis deux sujets blancs.` : `${PARCOURS_JOURS} jours par étape : un groupe de notions de français, un de maths, puis deux sujets blancs.`}</p>
            <div className="relative pl-11">
              <span className="absolute left-[17px] top-[18px] bottom-[18px] w-[3px] rounded bg-gray-200" />
              {ETAPES.map((e, i) => {
                const etat = etatEtape(i), t = totauxEtape(e), pct = t.total ? Math.round(t.acquises / t.total * 100) : 0;
                return (
                  <div key={i} className="relative pb-5 last:pb-0">
                    <span className={`absolute -left-11 top-0 w-9 h-9 rounded-full grid place-items-center text-[15px] font-black z-[1] ${etat === 'fini' ? 'bg-emerald-500 text-white' : etat === 'cours' ? 'bg-indigo-50 text-indigo-700 border-[3px] border-indigo-500 shadow-[0_0_0_5px_rgba(99,102,241,.14)]' : 'bg-white text-gray-500 border-2 border-gray-300'}`}>
                      {etat === 'fini' ? '✓' : i + 1}
                    </span>
                    <span className="block text-xs font-extrabold text-rose-600">Quinzaine {i + 1}{etat === 'cours' ? ' · en cours' : ''}</span>
                    <h4 className="mt-0.5 mb-0.5 text-[15px] font-bold text-gray-900 leading-snug">{titreEtape(e)}</h4>
                    <span className={`inline-block mt-1 mb-2 text-[12px] font-bold px-2 py-[3px] rounded-full border ${etat === 'cours' ? 'text-indigo-700 bg-indigo-50 border-indigo-200' : 'text-gray-500 bg-gray-50 border-gray-200'}`}>
                      {debut ? `${dateCourte(dateEtape(i))} → ${dateCourte(dateEtape(i, true))}` : `${PARCOURS_JOURS} jours`}
                    </span>
                    <div className="text-[13px] text-gray-600">
                      <div className="h-[7px] rounded-full bg-gray-100 overflow-hidden my-1"><i className="block h-full rounded-full bg-gradient-to-r from-indigo-500 to-violet-500" style={{ width: `${pct}%` }} /></div>
                      <b className="text-gray-900">{t.acquises} / {t.total}</b> notions · 2 sujets blancs
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// NotionsView — « Mes notions acquises » (comme le Quiz CRPE) : une notion = un objectif du programme de la banque.
// Acquise : une réponse à au moins NOTION_ACQUISE/10 ; à revoir : dernière réponse sous NOTION_A_REVOIR/10 ;
// en cours : travaillée sans être acquise ; pas encore vue : aucune réponse.
// ---------------------------------------------------------------------------
const NOTION_A_REVOIR = 5;
const STATUTS_NOTION = {
  acquise:  { label: 'Acquise',         pastille: 'bg-emerald-500', chip: 'bg-emerald-50 text-emerald-700' },
  en_cours: { label: 'En cours',        pastille: 'bg-indigo-500',  chip: 'bg-indigo-50 text-indigo-700' },
  a_revoir: { label: 'À revoir',        pastille: 'bg-orange-500',  chip: 'bg-orange-50 text-orange-700' },
  pas_vue:  { label: 'Pas encore vue',  pastille: 'bg-gray-300',    chip: 'bg-gray-100 text-gray-500' },
};
const FILTRES_NOTIONS = [['', 'Toutes'], ['a_revoir', 'À revoir'], ['en_cours', 'En cours'], ['acquise', 'Acquises'], ['pas_vue', 'Pas encore vues']];
const statutNotion = (d) => {
  if (!d) return 'pas_vue';
  if (d.best != null && d.best >= NOTION_ACQUISE) return 'acquise';
  if (d.derniere != null && d.derniere < NOTION_A_REVOIR) return 'a_revoir';
  return 'en_cours';
};
const ORDRE_CLASSES = { '5e': 0, '4e': 1, '3e': 2 };
const topicDeThematique = (th) => Object.entries(TOPIC_TO_THEMATIQUE).find(([, v]) => v === th)?.[0] || null;

function NotionsView({ progress, onLancerFrancais, onLancerMaths }) {
  const [mat, setMat] = useState('francais');
  const [filtre, setFiltre] = useState('');
  const [ouverts, setOuverts] = useState({});

  if (!progress?.index) {
    return (
      <div className="flex-1 overflow-y-auto px-4 pt-6 pb-24">
        <h1 className="text-2xl font-bold text-gray-900">Suivi de mes notions acquises</h1>
        <div className="mt-5 flex items-center gap-2 text-sm text-gray-500"><Loader2 className="w-4 h-4 animate-spin" /> Chargement de vos notions…</div>
      </div>
    );
  }

  // Toutes les notions de la banque avec leur statut
  const toutes = [...progress.index.values()].map(v => {
    const d = progress.notions?.[`${v.matiere}|${v.objectif}`];
    return { ...v, d, statut: statutNotion(d) };
  });
  const compter = (liste) => liste.reduce((a, x) => { a.total++; a[x.statut]++; return a; }, { total: 0, acquise: 0, en_cours: 0, a_revoir: 0, pas_vue: 0 });
  const tot = compter(toutes);
  const parMat = { francais: compter(toutes.filter(x => x.matiere === 'francais')), maths: compter(toutes.filter(x => x.matiere === 'maths')) };
  const aRevoir = toutes.filter(x => x.statut === 'a_revoir').sort((a, b) => String(b.d?.derniereAt).localeCompare(String(a.d?.derniereAt))).slice(0, 5);

  // Thèmes de la matière choisie, dans l'ordre du programme
  const ordreThemes = mat === 'francais' ? FRANCAIS_TOPICS.map(t => t.label) : MATH_THEMATIQUES.map(t => t.label);
  const notionsMat = toutes.filter(x => x.matiere === mat);
  const themes = [...new Set(notionsMat.map(x => x.thematique))]
    .sort((a, b) => (ordreThemes.indexOf(a) + 1 || 99) - (ordreThemes.indexOf(b) + 1 || 99))
    .map(th => {
      const liste = notionsMat.filter(x => x.thematique === th)
        .sort((a, b) => (ORDRE_CLASSES[a.classe] ?? 9) - (ORDRE_CLASSES[b.classe] ?? 9) || String(a.sous_categorie).localeCompare(String(b.sous_categorie)));
      return { th, liste, c: compter(liste) };
    });
  const visibles = filtre ? themes.filter(t => t.c[filtre] > 0) : themes;
  const estOuvert = (th, i) => (ouverts[th] ?? (i === 0));
  const nomMat = mat === 'francais' ? 'français' : 'maths';
  const vide = {
    a_revoir: `🎉 Aucune notion à revoir en ${nomMat} pour le moment. Une notion passe « À revoir » quand votre dernière réponse obtient moins de ${NOTION_A_REVOIR}/10.`,
    en_cours: `Aucune notion en cours en ${nomMat} pour le moment. Une notion est en cours dès que vous y avez répondu, jusqu'à ce qu'elle soit acquise.`,
    acquise:  `Aucune notion acquise en ${nomMat} pour l'instant. Une notion est acquise dès qu'une de vos réponses obtient au moins ${NOTION_ACQUISE}/10 : commencez des exercices !`,
    pas_vue:  `🎉 Vous avez déjà travaillé toutes les notions de ${nomMat}. Bravo !`,
  }[filtre];

  // Format du Quiz CRPE (Mes notions), aux couleurs de PassCRPE
  const carte = 'bg-white border-[1.5px] border-gray-200 rounded-[20px] p-5 sm:p-7 shadow-[0_8px_30px_rgba(0,0,0,.04)]';
  const Pill = ({ on, onClick, children }) => (
    <button onClick={onClick} aria-pressed={on} className={`min-h-[40px] px-3.5 sm:min-h-[44px] sm:px-4 rounded-full border-[1.5px] text-sm font-bold whitespace-nowrap transition-colors ${on ? 'border-indigo-500 bg-indigo-50 text-indigo-700' : 'border-gray-200 bg-white text-gray-700 hover:border-indigo-300'}`}>{children}</button>
  );
  const Stat = ({ n, label, couleur }) => (
    <div className="rounded-xl bg-gray-50 px-2 py-3 text-center">
      <b className="block text-[19px] sm:text-[22px] font-black text-gray-900">{n}</b>
      <span className={`text-xs font-bold ${couleur}`}>{label}</span>
    </div>
  );
  const CHIP = { pas_vue: 'bg-gray-100 text-gray-600', a_revoir: 'bg-orange-100 text-orange-700', en_cours: 'bg-blue-100 text-blue-700', acquise: 'bg-green-100 text-green-700' };
  const BOUTON = { pas_vue: 'Découvrir', a_revoir: 'Réviser', en_cours: 'Continuer', acquise: 'Revoir' };
  const ilya = (iso) => {
    if (!iso) return '';
    const a = new Date(iso), b = new Date(); a.setHours(0, 0, 0, 0); b.setHours(0, 0, 0, 0);
    const j = Math.round((b - a) / 86400000);
    return j <= 0 ? 'aujourd’hui' : j === 1 ? 'hier' : `il y a ${j} jours`;
  };
  // Lance le thème d'une notion, à sa classe
  const lancerNotion = (x) => {
    const niveauId = (PARCOURS_CLASSES.find(([, c]) => c === x.classe) || PARCOURS_CLASSES[0])[0];
    if (x.matiere === 'francais') { const t = topicDeThematique(x.thematique); if (t) onLancerFrancais(t, niveauId); }
    else onLancerMaths(x.thematique, niveauId);
  };
  const lancable = (x) => x.matiere === 'maths' || !!topicDeThematique(x.thematique);
  const choisirMat = (m) => { setMat(m); setOuverts({}); };

  return (
    <div className="flex-1 overflow-y-auto overflow-x-hidden px-4 pt-6 pb-24 min-w-0">
      <h1 className="text-[26px] sm:text-[34px] font-black text-gray-900 tracking-tight mb-1.5">Suivi de mes notions acquises</h1>
      <p className="text-[15px] text-gray-500 leading-relaxed mb-[18px]">
        Suivez votre progression notion par notion. Chaque notion correspond à un objectif du programme du cycle 4.
        Une notion est acquise dès qu'une de vos réponses obtient au moins {NOTION_ACQUISE}/10. Tant qu'elle n'est pas acquise, une réponse sous {NOTION_A_REVOIR}/10 la fait passer en « À revoir ».
      </p>

      {/* Ma progression globale */}
      <section className={`${carte} mb-4`}>
        <h2 className="text-xl font-black text-gray-900 mb-1">Ma progression globale</h2>
        <div className="grid grid-cols-3 gap-2.5 mt-3 mb-4">
          <Stat n={<>{nfr(tot.acquise)} <small className="text-sm font-bold text-gray-400">/ {nfr(tot.total)}</small></>} label={tot.acquise > 1 ? 'notions acquises' : 'notion acquise'} couleur="text-green-700" />
          <Stat n={nfr(tot.en_cours)} label={tot.en_cours > 1 ? 'notions en cours' : 'notion en cours'} couleur="text-blue-700" />
          <Stat n={nfr(tot.a_revoir)} label={tot.a_revoir > 1 ? 'notions à revoir' : 'notion à revoir'} couleur="text-orange-700" />
        </div>
        <div className="grid grid-cols-2 gap-x-6 gap-y-3">
          {[['francais', 'Français'], ['maths', 'Mathématiques']].map(([m, label]) => {
            const c = parMat[m], pct = c.total ? Math.round(c.acquise / c.total * 100) : 0;
            return (
              <div key={m}>
                <div className="flex justify-between gap-2 text-[13px] sm:text-sm font-extrabold text-gray-900 mb-1.5">{label}<span className="text-indigo-800 whitespace-nowrap">{pct} %</span></div>
                <div className="h-2 rounded-lg bg-indigo-50 overflow-hidden" role="img" aria-label={`${label} : ${c.acquise} notions acquises sur ${c.total}`}><span className="block h-full rounded-lg bg-indigo-800" style={{ width: `${pct}%` }} /></div>
              </div>
            );
          })}
        </div>
      </section>

      {/* À revoir en priorité */}
      <section className={`${carte} mb-4 !bg-orange-50 !border-orange-200`}>
        <div className="flex justify-between items-start gap-4 flex-wrap">
          <div className="flex-[1_1_320px]">
            <h2 className="text-xl font-black text-gray-900 mb-1">À revoir en priorité</h2>
            <p className="text-sm text-gray-600">{aRevoir.length ? 'Les notions où votre dernière réponse a obtenu moins de ' + NOTION_A_REVOIR + '/10, toutes matières confondues.' : tot.acquise + tot.en_cours ? 'Aucune notion à revoir pour le moment.' : 'Vous n’avez encore répondu à aucune question : vos notions à retravailler apparaîtront ici.'}</p>
          </div>
          {aRevoir.length > 0 && lancable(aRevoir[0]) && (
            <button onClick={() => lancerNotion(aRevoir[0])} className={`${BTN_SERIE} w-full sm:w-fit justify-center`}>Réviser {aRevoir.length > 1 ? `ces ${aRevoir.length} notions` : 'cette notion'}</button>
          )}
        </div>
        {aRevoir.length ? (
          <div className="grid gap-2 mt-3.5">
            {aRevoir.map(x => {
              const q = ilya(x.d?.derniereAt);
              return (
                <div key={`${x.matiere}|${x.objectif}`} className="grid grid-cols-1 sm:grid-cols-[130px_minmax(0,1fr)_auto] gap-0.5 sm:gap-3 items-center bg-white rounded-xl px-3.5 py-3 text-[14.5px] font-bold text-gray-900">
                  <span className="text-[12.5px] font-extrabold text-orange-700">{x.matiere === 'francais' ? 'Français' : 'Mathématiques'}</span>
                  <span className="min-w-0 break-words">{x.objectif}</span>
                  <span className="text-[12.5px] font-medium text-gray-500 whitespace-nowrap">{x.d?.derniere != null ? `${x.d.derniere}/10` : ''}{q ? ` · ${q}` : ''}</span>
                </div>
              );
            })}
          </div>
        ) : tot.acquise + tot.en_cours ? (
          <p className="mt-2.5 text-[15px] font-semibold text-green-800">🎉 Bravo : toutes les notions que vous avez travaillées sont en cours ou acquises. Continuez vos séries pour en découvrir de nouvelles.</p>
        ) : null}
      </section>

      {/* Détail par matière */}
      <h2 className="text-xl font-black text-gray-900 mt-6 mb-3">Détail par matière</h2>
      <div className="sm:hidden mb-3">
        <label htmlFor="nt-mat" className="block text-xs font-extrabold uppercase tracking-wide text-gray-500 mb-1.5">Matière</label>
        <select id="nt-mat" value={mat} onChange={e => choisirMat(e.target.value)} className="w-full min-h-[44px] rounded-xl border-[1.5px] border-gray-200 bg-white px-3 text-[15px] font-semibold text-gray-800">
          <option value="francais">Français</option><option value="maths">Mathématiques</option>
        </select>
      </div>
      <div className="hidden sm:flex flex-wrap gap-2 mb-2">
        <Pill on={mat === 'francais'} onClick={() => choisirMat('francais')}>Français</Pill>
        <Pill on={mat === 'maths'} onClick={() => choisirMat('maths')}>Mathématiques</Pill>
      </div>
      <div className="flex items-center gap-2.5">
        <span className="hidden sm:inline text-xs font-extrabold uppercase tracking-wide text-gray-500 flex-shrink-0">Afficher</span>
        <div className="flex flex-wrap gap-2 pb-1.5 min-w-0">
          {FILTRES_NOTIONS.map(([id, label]) => <Pill key={id || 'toutes'} on={filtre === id} onClick={() => { setFiltre(id); setOuverts({}); }}>{label}</Pill>)}
        </div>
      </div>

      <div className="grid gap-3 mt-2">
        {filtre && !visibles.length ? (
          <div className={carte}>
            <p className="text-sm text-gray-600">{vide}</p>
            <button onClick={() => setFiltre('')} className="mt-3 min-h-[44px] px-4 rounded-[10px] border-[1.5px] border-indigo-300 bg-white text-sm font-extrabold text-indigo-700 hover:bg-indigo-50">Voir toutes les notions</button>
          </div>
        ) : visibles.map((t, i) => {
          const ouvert = estOuvert(t.th, i);
          const pct = t.c.total ? Math.round(t.c.acquise / t.c.total * 100) : 0;
          const liste = filtre ? t.liste.filter(x => x.statut === filtre) : t.liste;
          return (
            <div key={t.th} className="bg-white border-[1.5px] border-gray-200 rounded-2xl overflow-hidden">
              <button onClick={() => setOuverts(o => ({ ...o, [t.th]: !ouvert }))} aria-expanded={ouvert}
                className={`w-full min-h-[44px] grid grid-cols-[minmax(0,1fr)_24px] sm:grid-cols-[minmax(0,1fr)_200px_24px] gap-x-4 gap-y-2 items-center px-4 sm:px-[18px] py-3.5 text-left hover:bg-gray-50 ${ouvert ? 'border-b border-gray-100' : ''}`}>
                <span className="min-w-0">
                  <b className="block text-base font-extrabold text-gray-900 leading-tight break-words">{t.th}</b>
                  <small className="block text-[13px] text-gray-500 mt-0.5">{t.c.acquise} / {t.c.total} notion{t.c.total > 1 ? 's' : ''} acquise{t.c.acquise > 1 ? 's' : ''}</small>
                </span>
                <span className="h-2 rounded-lg bg-gray-100 overflow-hidden col-start-1 row-start-2 sm:col-start-2 sm:row-start-1" aria-hidden="true"><span className="block h-full rounded-lg bg-green-600" style={{ width: `${pct}%` }} /></span>
                <ChevronDown className={`w-5 h-5 text-gray-500 transition-transform row-start-1 col-start-2 sm:col-start-3 ${ouvert ? 'rotate-180' : ''}`} />
              </button>
              {ouvert && (liste.length ? liste.map(x => {
                const q = ilya(x.d?.derniereAt);
                const meta = [x.classe, x.sous_categorie, q ? `${x.statut === 'a_revoir' ? 'erreur' : 'revue'} ${q}` : ''].filter(Boolean).join(' · ');
                return (
                  <div key={x.objectif} className="grid grid-cols-[minmax(0,1fr)_auto] sm:grid-cols-[120px_minmax(0,1fr)_auto_auto] gap-x-3 sm:gap-x-4 gap-y-2 items-center px-4 sm:px-[18px] py-3.5 border-b border-gray-100 last:border-b-0">
                    <span className={`justify-self-start text-xs font-extrabold px-3 py-1 rounded-full whitespace-nowrap ${CHIP[x.statut]}`}>{STATUTS_NOTION[x.statut].label}</span>
                    <div className="min-w-0 col-span-2 sm:col-span-1 row-start-2 sm:row-start-auto">
                      <b className="block text-[15px] font-extrabold text-gray-900 leading-snug break-words">{x.objectif}</b>
                      <small className="block text-[12.5px] text-gray-500 mt-0.5 break-words">{meta}</small>
                    </div>
                    <span className="col-start-2 row-start-1 sm:col-start-auto sm:row-start-auto text-[13px] font-extrabold text-gray-700 whitespace-nowrap" title="Meilleure note">{x.d?.best != null ? <>⭐ {x.d.best}/10</> : <span className="text-gray-300">–/10</span>}</span>
                    {lancable(x) ? (
                      <button onClick={() => lancerNotion(x)} className="justify-self-start min-h-[44px] min-w-[104px] px-4 rounded-[10px] border-[1.5px] border-indigo-300 bg-white text-sm font-extrabold text-indigo-700 hover:bg-indigo-50 hover:border-indigo-500">{BOUTON[x.statut]}</button>
                    ) : <span />}
                  </div>
                );
              }) : (
                <p className="px-[18px] py-4 text-sm text-gray-500">Aucune notion « {FILTRES_NOTIONS.find(f => f[0] === filtre)?.[1].toLowerCase()} » dans ce thème.</p>
              ))}
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// SideNav — menu à gauche sur ordinateur (≥ 1100 px), même organisation que le Quiz CRPE :
// logo en haut, onglets, compte en bas. Sur mobile, l'en-tête et la BottomNav restent affichés.
// ---------------------------------------------------------------------------
function SideNav({ active, onChange, unreadSupport = 0, authUser, profile, onObjectif }) {
  const tabs = SECTIONS_APP.filter(x => x.id !== 'compte');
  const m = authUser?.user_metadata || {};
  const nom = `${profile?.prenom || m.prenom || ''} ${profile?.nom || m.nom || ''}`.trim() || authUser?.email || '';
  return (
    <nav
      aria-label="Navigation de PassCRPE"
      className="hidden min-[1100px]:flex fixed top-0 left-0 bottom-0 w-[232px] z-40 flex-col gap-1 bg-white border-r border-gray-100 px-3 pt-[18px]"
    >
      <a href="/app" className="flex items-center gap-3 px-2 pt-1 pb-[22px] no-underline">
        <span className="w-[42px] h-[42px] rounded-xl grid place-items-center text-white bg-gradient-to-br from-indigo-600 to-indigo-400 shadow-[0_6px_16px_-6px_rgba(79,70,229,.7)]">
          <GraduationCap className="w-[22px] h-[22px]" />
        </span>
        <span>
          <b className="block text-base font-extrabold text-gray-900">PassCRPE</b>
          <small className="block text-xs font-semibold text-gray-500">Tuteur IA</small>
        </span>
      </a>
      {tabs.map(({ id, label, icon: Icon }) => {
        const on = active === id;
        return (
          <button
            key={id}
            onClick={() => onChange(id)}
            aria-current={on ? 'page' : undefined}
            className={`flex items-center gap-3 px-3.5 py-[11px] rounded-xl text-[15px] font-semibold text-left transition-colors ${
              on
                ? 'bg-indigo-600 text-white shadow-[0_8px_18px_-8px_rgba(79,70,229,.8)] hover:bg-indigo-700'
                : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
            }`}
          >
            <span className="relative">
              <Icon className={`w-5 h-5 ${on ? 'stroke-[2.5]' : ''}`} />
              {id === 'support' && unreadSupport > 0 && (
                <span className="absolute -top-0.5 -right-1 w-2 h-2 bg-red-500 rounded-full border-[1.5px] border-white" />
              )}
            </span>
            {label}
          </button>
        );
      })}
      {/* Raccourcis du bas : objectif et aide, au-dessus du compte */}
      <div className="mt-auto flex flex-col gap-1 pt-3 border-t border-gray-100">
        {authUser && onObjectif && (
          <button onClick={onObjectif}
            className="flex items-center gap-3 px-3.5 py-[11px] rounded-xl text-[15px] font-semibold text-left transition-colors text-gray-600 hover:bg-gray-50 hover:text-gray-900">
            <Flag className="w-5 h-5" />
            Mes objectifs
          </button>
        )}
        <button onClick={() => onChange('support')}
          className="flex items-center gap-3 px-3.5 py-[11px] rounded-xl text-[15px] font-semibold text-left transition-colors text-gray-600 hover:bg-gray-50 hover:text-gray-900">
          <span className="relative">
            <HelpCircle className="w-5 h-5" />
            {unreadSupport > 0 && <span className="absolute -top-0.5 -right-1 w-2 h-2 bg-red-500 rounded-full border-[1.5px] border-white" />}
          </span>
          Aide et support
        </button>
      </div>
      {authUser && (
        <button
          onClick={() => onChange('compte')}
          aria-current={active === 'compte' ? 'page' : undefined}
          className={`mt-2 mb-3 flex items-center gap-2.5 text-left rounded-xl border px-2.5 py-2.5 transition-colors ${
            active === 'compte' ? 'border-indigo-600 bg-indigo-50' : 'border-transparent hover:bg-gray-50'}`}
          title="Mon compte : profil, aide et support"
        >
          <span className="relative w-10 h-10 rounded-full grid place-items-center bg-indigo-50 text-indigo-700 font-black text-base flex-shrink-0">
            {(nom[0] || '?').toUpperCase()}
            {unreadSupport > 0 && <span className="absolute top-0 right-0 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white" />}
          </span>
          <span className="min-w-0">
            <strong className="block text-sm text-gray-900 truncate">{nom}</strong>
            <small className="block text-xs font-bold text-indigo-700">Mon compte</small>
            <small className="block text-[11px] leading-snug font-semibold text-gray-500">{m.concours || profile?.concours || 'Candidat(e)'}</small>
          </span>
        </button>
      )}
    </nav>
  );
}

// ---------------------------------------------------------------------------
// TopBar — barre du haut sur ordinateur, comme le Quiz CRPE : progression des notions,
// échéances du concours, moyenne, jours d'affilée et questions répondues
// ---------------------------------------------------------------------------
// Calendrier 2027 (même source que le Quiz CRPE) : [date, intitulé, quand, où, type, libellé court]
const ECHEANCES_CONCOURS = [
  ['2026-11-25', 'Clôture des inscriptions', 'mer. 25 nov. 2026, 12 h', 'Sur Cyclades', '', 'Inscriptions'],
  ['2027-03-30', 'Écrits d’admissibilité', '30 et 31 mars 2027', 'Toutes les académies', 'cle', 'Écrits'],
  ['2027-04-15', 'Résultats d’admissibilité', 'mi-avril à fin mai 2027', 'Selon ton académie', '≈', 'Admissibilité'],
  ['2027-05-15', 'Oraux d’admission', 'mai-juin 2027', 'Selon ton académie', '≈', 'Oraux'],
  ['2027-06-20', 'Résultats d’admission', 'fin juin 2027', 'Selon ton académie', '≈', 'Admission'],
];
const joursAvant = (iso) => { const a = new Date(); a.setHours(0, 0, 0, 0); return Math.round((new Date(`${iso}T00:00:00`) - a) / 864e5); };
const nfr = (n) => Number(n).toLocaleString('fr-FR');

function TopBar({ progress, cibleJour = null, serie = null }) {
  const p = progress;
  const sc = useContext(SeanceContext);
  const oj = objectifJour(p);
  const pct = p && p.total ? Math.round(p.acquises / p.total * 100) : 0;
  const titreJauge = p
    ? `Notions acquises (au moins ${NOTION_ACQUISE}/10 sur l'objectif) · Français : ${p.francais.acquises} / ${p.francais.total} · Maths : ${p.maths.acquises} / ${p.maths.total}`
    : 'Progression des notions';
  const pill = 'inline-flex items-center gap-1.5 px-[11px] py-1.5 rounded-full border border-gray-200 bg-white font-extrabold text-[13px] text-gray-900 whitespace-nowrap flex-shrink-0';
  return (
    <div className="hidden min-[1100px]:flex flex-shrink-0 items-center gap-2.5 pl-7 pr-6 py-3.5 bg-white/95 backdrop-blur border-b border-gray-100 text-sm text-gray-500">
      <span className="hidden min-[1600px]:inline whitespace-nowrap flex-shrink-0" title={titreJauge}>Progression</span>
      <span className="w-20 h-1.5 rounded-full bg-gray-200 overflow-hidden flex-shrink-0" title={titreJauge}>
        <i className="block h-full bg-gradient-to-r from-indigo-600 to-indigo-400 transition-[width] duration-500" style={{ width: `${pct}%` }} />
      </span>
      <span className="whitespace-nowrap flex-shrink-0" title={titreJauge}>
        {p ? `${nfr(p.acquises)} / ${nfr(p.total)} notions` : '– notions'}
        {p?.questionsBanque ? <span title={`Questions de la banque pas encore faites : ${nfr(p.questionsRestantes)} sur ${nfr(p.questionsBanque)}`}>{` · ${nfr(p.questionsRestantes)} question${p.questionsRestantes > 1 ? 's' : ''} restante${p.questionsRestantes > 1 ? 's' : ''}`}</span> : null}
      </span>
      <div
        className="flex-[0_1_auto] min-w-0 ml-1 pl-3 pr-[18px] border-l border-gray-200 flex flex-nowrap items-center gap-[5px] overflow-x-auto text-xs [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        style={{ WebkitMaskImage: 'linear-gradient(90deg, #000 calc(100% - 24px), transparent)', maskImage: 'linear-gradient(90deg, #000 calc(100% - 24px), transparent)' }}
      >
        <span className="font-extrabold text-gray-700 mr-0.5 flex-shrink-0" title="Échéances du concours 2027">📅</span>
        {ECHEANCES_CONCOURS.map(([iso, nom, quand, ou, type, court]) => {
          const j = joursAvant(iso), passe = j < 0;
          const proche = !passe && type !== 'cle' && j <= 30;
          return (
            <span
              key={iso}
              title={`${nom} · ${quand} · ${ou}`}
              className={`inline-flex items-center gap-[5px] pl-[3px] pr-[9px] py-[3px] rounded-full border bg-white text-gray-700 font-bold whitespace-nowrap flex-shrink-0 ${
                passe ? 'opacity-50 border-gray-200' : type === 'cle' ? 'border-[1.5px] border-indigo-600' : proche ? 'border-indigo-200 bg-indigo-50' : 'border-gray-200'
              }`}
            >
              <b className={`px-2 py-0.5 rounded-full text-[11.5px] font-black ${
                passe ? 'bg-gray-100 text-gray-600' : type === 'cle' ? 'bg-gray-900 text-white' : proche ? 'bg-indigo-600 text-white' : 'bg-gray-100 text-gray-600'
              }`}>
                {passe ? 'Passé' : `${type === '≈' ? '≈' : ''}J-${j}`}
              </b>
              {court}
            </span>
          );
        })}
      </div>
      <span className="ml-auto flex gap-2">
        {sc?.seance && (
          <button onClick={sc.seance.ecoule ? sc.terminer : sc.continuer} className={`${pill} !bg-orange-50 !border-orange-300 !text-orange-800`} title="Séance en cours : cliquer pour continuer">
            {sc.seance.ecoule ? '📋 Rapport de séance prêt' : `${sc.seance.pause ? '⏸' : '▶️'} ${seanceChrono(sc.seance)}`}
          </button>
        )}
        {(cibleJour ?? oj.parJour) > 0 && (
          <span className={pill} title={cibleJour != null ? 'Objectif du jour fixé avec votre objectif : exercices du tuteur faits aujourd’hui (1re tentative)' : `Objectif du jour pour finir votre quinzaine (calendrier jusqu'au 28 février) : exercices faits aujourd'hui (1re tentative)`}>
            🎯 {nfr(oj.faitesAuj)} / {nfr(cibleJour ?? oj.parJour)} exos
          </span>
        )}
        <span
          className={`${pill} !bg-indigo-50 !border-indigo-200 !text-indigo-800`}
          title={p?.nbNotes ? `Moyenne de tes ${p.nbNotes} réponses corrigées (1re tentative), français et maths` : 'Pas encore de réponse corrigée'}
        >
          📊 Moyenne {p?.moyenne != null ? nfr(p.moyenne) : '–'} / 10
        </span>
        <span className={pill} title={serie ? `${serie.serie} jour${serie.serie > 1 ? 's' : ''} d’affilée avec au moins un exercice ou une question (record : ${serie.record})` : `${p?.serie || 0} jour${(p?.serie || 0) > 1 ? 's' : ''} d’affilée avec au moins une réponse`}>
          🔥 {serie ? serie.serie : p?.serie || 0} j
        </span>
        <span className={pill} title={`${nfr(p?.questions || 0)} question${(p?.questions || 0) > 1 ? 's' : ''} répondue${(p?.questions || 0) > 1 ? 's' : ''} avec le tuteur`}>
          ✅ {nfr(p?.questions || 0)} q.
        </span>
      </span>
    </div>
  );
}

// ---------------------------------------------------------------------------
// App root
// ---------------------------------------------------------------------------
// RevisionView — onglet « Révision » : refaire les exercices déjà faits, par thème et par classe, autant de fois que l'on veut.
// Les exercices faits sont lus dans les réponses enregistrées (français et maths) ; la note retenue est la meilleure obtenue.
// ---------------------------------------------------------------------------
function RevisionView({ authUser, onLancer }) {
  const [rows, setRows] = useState(null);
  const [filtre, setFiltre] = useState('tous'); // 'tous' | 'faibles' (meilleure note sous le seuil de réussite)
  useEffect(() => {
    const userId = authUser?.id || storage.get('crpe_user_id');
    if (!userId || !SUPABASE_URL || !SUPABASE_KEY) { setRows([]); return; }
    const headers = { apikey: SUPABASE_KEY, Authorization: `Bearer ${SUPABASE_KEY}` };
    const params = new URLSearchParams({ user_id: `eq.${userId}`, select: 'question,objectif,thematique,classe,note_globale,note_crpe,created_at', order: 'created_at.desc' });
    Promise.all([
      fetch(`${SUPABASE_URL}/rest/v1/reponses_utilisateurs_francais?${params}`, { headers }).then(r => (r.ok ? r.json() : [])),
      fetch(`${SUPABASE_URL}/rest/v1/reponses_utilisateurs_math?${params}`, { headers }).then(r => (r.ok ? r.json() : [])),
    ]).then(([fr, ma]) => setRows([
      ...(Array.isArray(fr) ? fr.map(r => ({ ...r, matiere: 'francais' })) : []),
      ...(Array.isArray(ma) ? ma.map(r => ({ ...r, matiere: 'maths' })) : []),
    ])).catch(() => setRows([]));
  }, [authUser?.id]);

  if (rows === null) return <div className="flex-1 flex items-center justify-center"><Loader2 className="w-6 h-6 text-indigo-500 animate-spin" /></div>;

  // Groupes matière + thème + classe ; dans chaque groupe, un exercice par énoncé (toutes tentatives confondues)
  const themesFr = new Set([...Object.keys(TOPIC_TO_THEMATIQUE), ...Object.values(TOPIC_TO_THEMATIQUE)]);
  const themesMa = new Set(MATH_THEMATIQUES.map(t => t.label));
  const classes = new Set(Object.values(NIVEAU_TO_CLASSE));
  const groupes = new Map();
  rows.forEach(r => {
    if (!r.question || !classes.has(r.classe) || !(r.matiere === 'francais' ? themesFr : themesMa).has(r.thematique)) return;
    const thematique = r.matiere === 'francais' ? (TOPIC_TO_THEMATIQUE[r.thematique] || r.thematique) : r.thematique;
    const cle = `${r.matiere}|${thematique}|${r.classe}`;
    const g = groupes.get(cle) || { matiere: r.matiere, thematique, classe: r.classe, exos: new Map() };
    groupes.set(cle, g);
    const k = normEnonce(r.question), n = r.note_globale ?? r.note_crpe ?? null;
    const e = g.exos.get(k) || { question: r.question, objectif: r.objectif, best: null };
    if (n != null && (e.best == null || n > e.best)) e.best = n;
    g.exos.set(k, e);
  });
  const faible = (e) => e.best == null || e.best < NOTION_ACQUISE;
  const liste = [...groupes.values()].map(g => {
    const exos = [...g.exos.values()];
    return { ...g, total: exos.length, faibles: exos.filter(faible).length, lignes: (filtre === 'faibles' ? exos.filter(faible) : exos).map(e => ({ question: e.question, objectif: e.objectif })) };
  });
  const total = liste.reduce((a, g) => a + g.total, 0), faibles = liste.reduce((a, g) => a + g.faibles, 0);
  const ordreClasse = { '5e': 0, '4e': 1, '3e': 2 };
  const carte = 'bg-white border border-gray-200 rounded-[18px] px-5 py-[18px] mb-3.5 shadow-[0_1px_2px_rgba(16,24,40,.04),0_6px_18px_rgba(16,24,40,.04)]';
  const pill = (on) => `px-3.5 py-1.5 rounded-full text-[13px] font-bold border transition-colors ${on ? 'bg-indigo-600 border-indigo-600 text-white' : 'bg-white border-gray-200 text-gray-600 hover:border-indigo-300'}`;

  return (
    <div className="flex-1 overflow-y-auto px-4 pt-6 pb-24">
      <h1 className="text-[26px] font-bold text-gray-900 tracking-tight">Révision</h1>
      <p className="text-sm text-gray-500 mt-1 mb-5 leading-relaxed">Refaites les exercices que vous avez déjà faits, autant de fois que vous le voulez. Choisissez un thème : ses exercices déjà faits vous sont reproposés au hasard, corrigés et notés par l'IA comme d'habitude.</p>
      {!total ? (
        <EmptyState icon={Repeat} title="Aucun exercice à réviser pour l'instant" subtitle="Les exercices que vous faites dans votre parcours apparaîtront ici. Vous pourrez ensuite les refaire autant de fois que vous le voulez." />
      ) : (
        <>
          <div className={carte}>
            <div className="flex gap-6">
              <div><p className="text-2xl font-bold text-indigo-600">{nfr(total)}</p><p className="text-xs text-gray-500">exercice{total > 1 ? 's' : ''} déjà fait{total > 1 ? 's' : ''}</p></div>
              <div><p className="text-2xl font-bold text-amber-600">{nfr(faibles)}</p><p className="text-xs text-gray-500">sous {NOTION_ACQUISE}/10 (à retravailler)</p></div>
            </div>
            <div className="flex flex-wrap gap-2 mt-4">
              <button onClick={() => setFiltre('tous')} className={pill(filtre === 'tous')}>Tous mes exercices</button>
              <button onClick={() => setFiltre('faibles')} className={pill(filtre === 'faibles')}>Seulement sous {NOTION_ACQUISE}/10</button>
            </div>
          </div>
          {['francais', 'maths'].map(m => {
            const gs = liste.filter(g => g.matiere === m && g.lignes.length)
              .sort((a, b) => a.thematique.localeCompare(b.thematique, 'fr') || ordreClasse[a.classe] - ordreClasse[b.classe]);
            if (!gs.length) return null;
            return (
              <section key={m} className={carte}>
                <h2 className="text-lg font-bold text-gray-900">{m === 'francais' ? '✍️ Français' : '🔢 Mathématiques'}</h2>
                <ul className="mt-1">
                  {gs.map(g => (
                    <li key={`${g.thematique}|${g.classe}`}>
                      <button onClick={() => onLancer(g)} className="w-full flex items-center gap-3 py-2.5 px-1.5 rounded-lg text-left hover:bg-indigo-50/60">
                        <span className="flex-1 min-w-0">
                          <span className="block text-sm font-semibold text-gray-900">{g.thematique} <span className="text-gray-400">· {g.classe}</span></span>
                          <span className="block text-xs text-gray-500 mt-0.5">{nfr(g.total)} exercice{g.total > 1 ? 's' : ''} fait{g.total > 1 ? 's' : ''}{g.faibles ? ` · ${nfr(g.faibles)} sous ${NOTION_ACQUISE}/10` : ' · tous réussis'}</span>
                        </span>
                        <span className="text-xs font-extrabold text-indigo-700 whitespace-nowrap">Réviser {filtre === 'faibles' ? `(${nfr(g.lignes.length)})` : ''} →</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
          {filtre === 'faibles' && !faibles && <p className="text-sm text-emerald-700 font-semibold">🎉 Tous vos exercices déjà faits ont au moins {NOTION_ACQUISE}/10.</p>}
        </>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// RevisionSetupView — choose how many items to review
// ---------------------------------------------------------------------------
function RevisionSetupView({ onStart, onBack }) {
  const allData = storage.get('crpe_keywords') || [];
  const allWords = [...new Set(allData.flatMap(k => k.words || []))];
  const allTournures = [...new Set(allData.flatMap(k => k.tournures || []))];
  const pool = [
    ...allWords.map(w => ({ type: 'mot', value: w })),
    ...allTournures.map(t => ({ type: 'tournure', value: t })),
  ];
  const total = pool.length;
  const defaultCount = Math.min(10, total) || 1;
  const [count, setCount] = useState(defaultCount);

  const presets = [...new Set([5, 10, 15, 20, total].filter(n => n > 0 && n <= total))];

  if (total === 0) {
    return (
      <div className="flex-1 overflow-y-auto px-4 pt-6 pb-24">
        <button onClick={onBack} className="flex items-center gap-1.5 text-gray-500 text-sm mb-6 hover:text-gray-700 transition-colors">
          <ChevronLeft className="w-4 h-4" /> Retour
        </button>
        <EmptyState
          icon={RotateCcw}
          title="Aucun contenu à réviser"
          subtitle="Complétez d'abord des sessions Apprendre à rédiger pour alimenter votre banque de révision."
        />
      </div>
    );
  }

  const handleStart = () => {
    const shuffled = [...pool].sort(() => Math.random() - 0.5).slice(0, count);
    onStart(shuffled);
  };

  return (
    <div className="flex-1 overflow-y-auto px-4 pt-6 pb-24">
      <button onClick={onBack} className="flex items-center gap-1.5 text-gray-500 text-sm mb-6 hover:text-gray-700 transition-colors">
        <ChevronLeft className="w-4 h-4" /> Retour
      </button>

      <div className="mb-6">
        <div className="w-12 h-12 rounded-xl bg-amber-100 flex items-center justify-center mb-3">
          <RotateCcw className="w-6 h-6 text-amber-600" />
        </div>
        <h1 className="text-2xl font-bold text-gray-900">Révision</h1>
        <p className="text-gray-500 text-sm mt-1">Mots clés & tournures de phrases</p>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 mb-6 flex gap-0">
        <div className="flex-1 text-center py-2">
          <p className="text-2xl font-bold text-amber-600">{allWords.length}</p>
          <p className="text-xs text-gray-500 mt-0.5">mots clés</p>
        </div>
        <div className="w-px bg-gray-100 my-2" />
        <div className="flex-1 text-center py-2">
          <p className="text-2xl font-bold text-amber-600">{allTournures.length}</p>
          <p className="text-xs text-gray-500 mt-0.5">tournures</p>
        </div>
        <div className="w-px bg-gray-100 my-2" />
        <div className="flex-1 text-center py-2">
          <p className="text-2xl font-bold text-gray-700">{total}</p>
          <p className="text-xs text-gray-500 mt-0.5">au total</p>
        </div>
      </div>

      <p className="text-sm font-semibold text-gray-700 mb-3">Combien voulez-vous réviser ?</p>
      <div className="flex flex-wrap gap-2 mb-6">
        {presets.map(n => (
          <button
            key={n}
            onClick={() => setCount(n)}
            className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${count === n ? 'bg-amber-500 text-white' : 'bg-white border border-gray-200 text-gray-600 hover:border-amber-300'}`}
          >
            {n === total && n !== 5 && n !== 10 && n !== 15 && n !== 20 ? `Tout (${total})` : n === total ? `${n} (tout)` : n}
          </button>
        ))}
      </div>

      <button
        onClick={handleStart}
        className="w-full bg-amber-500 text-white py-3 rounded-xl font-semibold hover:bg-amber-600 active:bg-amber-700 transition-all flex items-center justify-center gap-2"
      >
        Commencer la révision <ChevronRight className="w-4 h-4" />
      </button>
    </div>
  );
}

// ---------------------------------------------------------------------------
// RevisionExerciseView — flashcard memorize → recall → results
// ---------------------------------------------------------------------------
function RevisionExerciseView({ items, onBack, onRestart }) {
  const [phase, setPhase] = useState('memorize');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState([]);
  const [currentInput, setCurrentInput] = useState('');
  const inputRef = useRef(null);

  const progress = (currentIndex + 1) / items.length;

  const advanceMemorize = () => {
    if (currentIndex < items.length - 1) {
      setCurrentIndex(i => i + 1);
    } else {
      setPhase('recall');
      setCurrentIndex(0);
      setTimeout(() => inputRef.current?.focus(), 200);
    }
  };

  const submitRecall = () => {
    const newAnswers = [...userAnswers, currentInput.trim()];
    setUserAnswers(newAnswers);
    setCurrentInput('');
    if (currentIndex < items.length - 1) {
      setCurrentIndex(i => i + 1);
      setTimeout(() => inputRef.current?.focus(), 100);
    } else {
      setPhase('results');
    }
  };

  const normalize = (s) => (s || '').toLowerCase().trim()
    .normalize('NFD').replace(/[̀-ͯ]/g, '')
    .replace(/['"«»""]/g, '')
    .replace(/\s+/g, ' ');

  if (phase === 'memorize') {
    const item = items[currentIndex];
    return (
      <div className="flex-1 flex flex-col px-4 pt-5 pb-24">
        <div className="flex items-center justify-between mb-4">
          <button onClick={onBack} className="text-gray-400 hover:text-gray-600 transition-colors">
            <X className="w-5 h-5" />
          </button>
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide">Mémorisez</p>
          <p className="text-sm text-gray-500 font-medium">{currentIndex + 1}/{items.length}</p>
        </div>

        <div className="h-1 bg-gray-100 rounded-full mb-6">
          <div className="h-1 bg-amber-400 rounded-full transition-all duration-300" style={{ width: `${progress * 100}%` }} />
        </div>

        <div className="flex-1 flex items-center justify-center">
          <div className="w-full bg-white rounded-3xl border border-gray-100 shadow-lg px-8 py-10 text-center">
            <span className={`inline-block text-xs font-semibold px-3 py-1 rounded-full mb-5 ${item.type === 'mot' ? 'bg-rose-100 text-rose-600' : 'bg-indigo-100 text-indigo-600'}`}>
              {item.type === 'mot' ? 'Mot clé' : 'Tournure de phrase'}
            </span>
            <p className="text-xl font-bold text-gray-900 leading-relaxed">{item.value}</p>
          </div>
        </div>

        <button
          onClick={advanceMemorize}
          className="mt-6 w-full bg-amber-500 text-white py-3 rounded-xl font-semibold hover:bg-amber-600 active:bg-amber-700 transition-all flex items-center justify-center gap-2"
        >
          {currentIndex < items.length - 1 ? 'Suivant' : 'Tester ma mémoire →'}
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    );
  }

  if (phase === 'recall') {
    const item = items[currentIndex];
    return (
      <div className="flex-1 flex flex-col px-4 pt-5 pb-24">
        <div className="flex items-center justify-between mb-4">
          <button onClick={onBack} className="text-gray-400 hover:text-gray-600 transition-colors">
            <X className="w-5 h-5" />
          </button>
          <p className="text-xs font-semibold text-indigo-500 uppercase tracking-wide">De mémoire</p>
          <p className="text-sm text-gray-500 font-medium">{currentIndex + 1}/{items.length}</p>
        </div>

        <div className="h-1 bg-gray-100 rounded-full mb-6">
          <div className="h-1 bg-indigo-400 rounded-full transition-all duration-300" style={{ width: `${progress * 100}%` }} />
        </div>

        <div className="flex-1 flex flex-col justify-center gap-5">
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 text-center">
            <span className={`inline-block text-xs font-semibold px-3 py-1 rounded-full mb-3 ${item.type === 'mot' ? 'bg-rose-100 text-rose-600' : 'bg-indigo-100 text-indigo-600'}`}>
              {item.type === 'mot' ? 'Mot clé' : 'Tournure de phrase'} {currentIndex + 1}
            </span>
            <p className="text-sm text-gray-500">Écrivez ce que vous avez mémorisé</p>
          </div>

          <textarea
            ref={inputRef}
            value={currentInput}
            onChange={e => setCurrentInput(e.target.value)}
            onKeyDown={e => { if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) { e.preventDefault(); submitRecall(); } }}
            placeholder="Votre réponse…"
            autoFocus
            rows={3}
            className="w-full resize-none border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent transition-all"
          />
        </div>

        <button
          onClick={submitRecall}
          className="mt-4 w-full bg-indigo-600 text-white py-3 rounded-xl font-semibold hover:bg-indigo-700 active:bg-indigo-800 transition-all"
        >
          {currentIndex < items.length - 1 ? 'Valider' : 'Voir les résultats →'}
        </button>
      </div>
    );
  }

  if (phase === 'results') {
    const results = items.map((item, i) => ({
      item,
      answer: userAnswers[i] || '',
      correct: normalize(userAnswers[i]) === normalize(item.value),
    }));
    const score = results.filter(r => r.correct).length;
    const pct = score / items.length;

    return (
      <div className="flex-1 overflow-y-auto px-4 pt-6 pb-24">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Résultats</h2>

        <div className={`rounded-2xl p-5 mb-6 text-center ${pct === 1 ? 'bg-emerald-50 border border-emerald-100' : pct >= 0.6 ? 'bg-amber-50 border border-amber-100' : 'bg-red-50 border border-red-100'}`}>
          <p className={`text-4xl font-bold ${pct === 1 ? 'text-emerald-600' : pct >= 0.6 ? 'text-amber-600' : 'text-red-500'}`}>
            {score}/{items.length}
          </p>
          <p className="text-sm text-gray-500 mt-1">
            {pct === 1 ? 'Parfait, tout bon !' : pct >= 0.6 ? 'Bon travail !' : 'À retravailler'}
          </p>
        </div>

        <div className="flex flex-col gap-3 mb-6">
          {results.map((r, i) => (
            <div key={i} className={`bg-white rounded-2xl border p-4 ${r.correct ? 'border-emerald-100' : 'border-red-100'}`}>
              <div className="flex items-center justify-between mb-2">
                <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${r.item.type === 'mot' ? 'bg-rose-100 text-rose-600' : 'bg-indigo-100 text-indigo-600'}`}>
                  {r.item.type === 'mot' ? 'Mot clé' : 'Tournure'}
                </span>
                <span className={`text-xs font-bold ${r.correct ? 'text-emerald-600' : 'text-red-500'}`}>
                  {r.correct ? '✓ Correct' : '✗ Incorrect'}
                </span>
              </div>
              <p className="text-sm font-semibold text-gray-800">{r.item.value}</p>
              {!r.correct && r.answer && (
                <p className="text-xs text-gray-400 mt-1 italic">Votre réponse : {r.answer}</p>
              )}
              {!r.correct && !r.answer && (
                <p className="text-xs text-gray-400 mt-1 italic">(pas de réponse)</p>
              )}
            </div>
          ))}
        </div>

        <div className="flex flex-col gap-2">
          <button
            onClick={onRestart}
            className="w-full py-3 rounded-xl font-semibold border-2 border-amber-400 text-amber-600 hover:bg-amber-50 active:bg-amber-100 transition-all"
          >
            Nouvelle session de révision
          </button>
          <button
            onClick={onBack}
            className="w-full py-3 rounded-xl font-semibold bg-gray-100 text-gray-600 hover:bg-gray-200 transition-all"
          >
            Terminer
          </button>
        </div>
      </div>
    );
  }
}

// ---------------------------------------------------------------------------
function AppContent({ authUser }) {
  // Si un utilisateur différent se connecte, effacer les données locales du précédent.
  // Ce code s'exécute de façon synchrone au moment du rendu, avant que les composants
  // enfants (HomeView, ChatView, HistoryView, StatsView) ne lisent localStorage.
  const _prevUserId = storage.get('crpe_user_id');
  if (authUser?.id && _prevUserId !== authUser.id) {
    storage.set('crpe_session_maths', null);
    storage.set('crpe_session_francais', null);
    storage.set('crpe_session_francais_revision', null);
    storage.set('crpe_profile', null);
    storage.set('crpe_keywords', null);
  }
  if (authUser?.id) storage.set('crpe_user_id', authUser.id);

  const [profile, setProfile] = useState(null);
  const [ready, setReady] = useState(false);
  // Compte auquel il manque des informations de l'inscription (ex. inscription via le challenge) : demandées avant l'app
  const [profilAComplet, setProfilAComplet] = useState(() => !!authUser && champsManquants(authUser.user_metadata || {}).length > 0);
  // Onglet d'ouverture et préréglage du support depuis l'adresse, ex. /app?onglet=support&produit=quiz&categorie=paiement
  const [supportPreset] = useState(() => {
    const q = new URLSearchParams(window.location.search);
    return { produit: q.get('produit') === 'quiz' ? 'quiz' : null, categorie: q.get('categorie') === 'paiement' ? 'Problème de paiement' : null };
  });
  const [activeTab, setActiveTab] = useState(() => {
    const o = new URLSearchParams(window.location.search).get('onglet');
    if (!NOUVELLE_APP) return ['parcours', 'notions', 'revision', 'history', 'stats', 'support', 'profile'].includes(o) ? o : 'parcours';
    const sec = SECTIONS_APP.find(x => x.id === o);                  // ?onglet=entrainer, examens, progres, compte
    if (sec) return SOUS_ONGLETS[o]?.[0].id || sec.ecrans[0];
    return ECRANS_APP.includes(o) && o !== 'chat' ? o : 'accueil';
  });
  // Onglet courant gardé dans l'adresse (?onglet=…) : une actualisation rouvre le même onglet au lieu de l'accueil
  useEffect(() => {
    if (activeTab === 'chat') return;                                   // conversation : non rouvrable telle quelle
    const url = new URL(window.location.href);
    const defaut = NOUVELLE_APP ? 'accueil' : 'parcours';
    if (activeTab === defaut) url.searchParams.delete('onglet'); else url.searchParams.set('onglet', activeTab);
    if (url.href !== window.location.href) window.history.replaceState(window.history.state, '', url);
  }, [activeTab]);
  const [chatMatiere, setChatMatiere] = useState(null);
  const [sessionKey, setSessionKey] = useState(0);
  const [showTopicPicker, setShowTopicPicker] = useState(false);
  const [showClassPicker, setShowClassPicker] = useState(false);

  const [francaisTopic, setFrancaisTopic] = useState(null);
  const [sessionNiveau, setSessionNiveau] = useState(null);
  const [francaisMode, setFrancaisMode] = useState(null);
  const [pendingStart, setPendingStart] = useState(null);
  const [showBanqueView, setShowBanqueView] = useState(false);
  const [showMathBanqueView, setShowMathBanqueView] = useState(false);
  const [mathPreset, setMathPreset] = useState(null); // { thematique, classeId } quand la série est lancée depuis le parcours
  const [revision, setRevision] = useState(null); // { lignes } : série de révision lancée depuis l'onglet Révision
  const [quizPreset, setQuizPreset] = useState(null); // série du quiz lancée depuis « Réviser mes erreurs » (erreurs à refaire)
  const [banqueSession, setBanqueSession] = useState(null);
  const [autoResumeBanque, setAutoResumeBanque] = useState(false);
  const [dbFreeQsUsed, setDbFreeQsUsed] = useState(null);
  const [dbPaid, setDbPaid]             = useState(null); // null = chargement
  const [unreadSupport, setUnreadSupport] = useState(0);

  // isPaid : DB prioritaire, fallback localStorage si DB indisponible
  const isPaidReel       = dbPaid !== null ? dbPaid : storage.get('crpe_paid') === true;
  // Mois d'essai : pendant ESSAI_MOIS_JOURS jours, accès complet comme un compte payé
  const [essaiDebut, setEssaiDebut] = useState(undefined); // undefined = chargement, null = pas encore commencé
  const [essaiInvitation, setEssaiInvitation] = useState(false);
  const [essaiResultat, setEssaiResultat] = useState(null);
  const essaiFinMs = essaiMoisFin(essaiDebut);
  const essaiActive = !isPaidReel && !!essaiFinMs && essaiFinMs > Date.now();
  const isPaidApp        = isPaidReel || essaiActive;
  const activerEssai = async () => {
    try {
      const d = await appelEssai('/api/passcrpe/mois-essai');
      if (d.paye) { refreshPaidStatus(); return true; }
      if (d.debut) setEssaiDebut(d.debut);
      setEssaiResultat(d);
      return d.active !== false;
    } catch {
      return false;
    }
  };
  // Le bouton propose le mois d'essai tant qu'il n'a pas commencé
  const essaiCtxValeur = {
    dispo: !isPaidReel && dbPaid !== null && essaiDebut === null,
    active: essaiActive,
    fin: essaiFinMs,
    activer: activerEssai,
  };
  useEffect(() => {
    fetchEssai().then(d => {
      if (d === undefined) return;
      setEssaiDebut(d.essai);
      // Ancien compte (mois d'essai pas encore commencé) : invitation à l'ouverture de l'app, une fois par session
      if (!d.essai) { try { if (!sessionStorage.getItem(ESSAI_INVITATION_CLE)) setEssaiInvitation(true); } catch { setEssaiInvitation(true); } }
    });
  }, []);
  const freeQsFrancais   = dbFreeQsUsed?.francais ?? 0;
  const freeQsMaths      = dbFreeQsUsed?.maths    ?? 0;
  const isLockedFrancais = dbFreeQsUsed !== null && !isPaidApp && freeQsFrancais >= FREE_QUESTION_LIMIT;
  const isLockedMaths    = dbFreeQsUsed !== null && !isPaidApp && freeQsMaths    >= FREE_QUESTION_LIMIT;
  const isLockedApp      = isLockedFrancais && isLockedMaths;


  // Barre du haut (ordinateur) : progression des notions, rechargée après chaque réponse et au retour d'une série
  const [tuteurProgress, setTuteurProgress] = useState(null);
  const refreshTuteurProgress = (userId) => {
    if (!userId) return;
    fetchTuteurProgress(userId).then(p => { if (p) setTuteurProgress(p); });
  };

  const refreshFreeQsCount = (userId) => {
    if (!userId) return;
    // Les réponses sont enregistrées en arrière-plan : on relit la progression un peu après
    setTimeout(() => refreshTuteurProgress(userId), 1500);
    fetchFreeQuestionsUsed(userId).then(count => {
      if (count !== null) setDbFreeQsUsed(count);
    });
  };

  const refreshPaidStatus = () => {
    fetchPaidStatus().then(paid => {
      if (paid !== null) {
        setDbPaid(paid);
        storage.set('crpe_paid', paid); // cache local
      }
    });
  };

  useEffect(() => {
    // Profil gardé dans le navigateur : le compte fait foi (concours, prénom, académie changés ailleurs : Quiz, challenge, admin)
    const m = authUser?.user_metadata || {};
    const saved0 = storage.get('crpe_profile');
    const saved = saved0 && { ...saved0, ...Object.fromEntries(['prenom', 'concours', 'academie'].filter(k => !champVide(m[k])).map(k => [k, m[k]])) };
    if (saved) {
      storage.set('crpe_profile', saved);
      setProfile(saved);
    } else if (authUser?.user_metadata) {
      const { prenom, concours, academie } = authUser.user_metadata;
      if (prenom && concours) {
        const p = { prenom: prenom.trim(), concours, academie: academie || '' };
        storage.set('crpe_profile', p);
        setProfile(p);
      }
    }
    const userId = authUser?.id || storage.get('crpe_user_id');
    if (userId) {
      fetchLastActiveSession(userId).then(row => { if (row) setBanqueSession(row); });
      refreshFreeQsCount(userId);
      refreshTuteurProgress(userId);
      sbClient.from('support_tickets')
        .select('id', { count: 'exact', head: true })
        .eq('user_seen_reply', false)
        .not('admin_reply', 'is', null)
        .then(({ count }) => setUnreadSupport(count || 0));
    }
    refreshPaidStatus();
    setReady(false);
    setTimeout(() => setReady(true), 50);
  }, []);

  const handleOnboarding = (p) => {
    storage.set('crpe_profile', p);
    setProfile(p);
  };

  // Compte incomplet : les informations sont enregistrées dans le compte (partagé avec le Quiz CRPE), puis l'app s'ouvre
  // Enregistre dans le compte (partagé avec le Quiz ; recopié dans profils_utilisateurs par un trigger) puis dans Klaviyo
  const enregistrerCompte = async (p) => {
    const data = Object.fromEntries(Object.entries(p).filter(([, x]) => !champVide(x)));
    try {
      await sbClient.auth.updateUser({ data });
      // Klaviyo : année du CRPE, académie, concours, nombre de passages (relus dans le compte par le serveur)
      const { data: { session } } = await sbClient.auth.getSession();
      if (session) fetch('/api/profil/klaviyo', { method: 'POST', headers: { Authorization: `Bearer ${session.access_token}` } }).catch(() => {});
    }
    catch (e) { console.warn('[profil] enregistrement impossible', e); }
  };
  const completerProfil = async (p) => {
    await enregistrerCompte(p);
    handleOnboarding({ prenom: p.prenom, concours: p.concours, academie: p.academie });
    setProfilAComplet(false);
  };
  // Profil modifié dans l'onglet Profil : aussi enregistré dans le compte (avant : seulement dans ce navigateur)
  const modifierProfil = (p) => {
    const { domaines, ...reste } = p;
    handleOnboarding(reste);
    // Domaines d'application (Bac + 3) : recopiés aussi dans profils_utilisateurs.domaines par un trigger Supabase
    enregistrerCompte({ prenom: p.prenom, concours: p.concours, academie: p.academie, ...(domainesValidesApp(domaines) ? { domaines } : {}) });
  };

  const archiveSession = (matiere) => {
    storage.set(`crpe_session_${matiere}`, null);
  };

  const handleStart = async (matiere, isNew) => {
    if (!isPaidApp) {
      const uid = authUser?.id || storage.get('crpe_user_id');
      const count = await fetchFreeQuestionsUsed(uid);
      if (count !== null) setDbFreeQsUsed(count);
      if (count !== null && count >= FREE_QUESTION_LIMIT) return;
    }
    if (!isNew) {
      const saved = storage.get(`crpe_session_${matiere}`);
      if (matiere === 'francais') {
        setFrancaisTopic(saved?.topic || null);
        setFrancaisMode(saved?.mode || null);
      }
      setSessionNiveau(saved?.niveau || null);
      setChatMatiere(matiere);
      setActiveTab('chat');
      return;
    }
    if (matiere === 'maths') {
      setMathPreset(null);
      setShowMathBanqueView(true);
      return;
    }
    setPendingStart({ matiere, isNew });
    if (matiere === 'francais') {
      setFrancaisMode('questions');
      setShowTopicPicker(true);
    } else {
      setShowClassPicker(true);
    }
  };

  const handleResumeBanque = async () => {
    if (!banqueSession) return;
    if (!isPaidApp) {
      const uid = authUser?.id || storage.get('crpe_user_id');
      const count = await fetchFreeQuestionsUsed(uid);
      if (count !== null) setDbFreeQsUsed(count);
      if (count !== null && count >= FREE_QUESTION_LIMIT) return;
    }
    setFrancaisTopic(banqueSession.topic);
    setSessionNiveau(banqueSession.niveau);
    setFrancaisMode('banque');
    setAutoResumeBanque(true);
    setShowBanqueView(true);
  };

  // Parcours : lance directement la série d'un groupe de notions (thème) pour une classe
  const lancerFrancaisParcours = (topicId, niveauId) => {
    setRevision(null);
    setPendingStart(null);
    setFrancaisTopic(topicId);
    setSessionNiveau(niveauId);
    setFrancaisMode('questions');
    setAutoResumeBanque(false);
    setShowBanqueView(true);
  };
  const lancerMathsParcours = (thematique, classeId, matiere = 'maths') => {
    setRevision(null);
    setMathPreset({ thematique, classeId, matiere });
    setShowMathBanqueView(true);
  };

  // Révision : refaire les exercices déjà faits d'un thème et d'une classe (onglet Révision)
  const lancerRevision = (g) => {
    const niveauId = Object.keys(NIVEAU_TO_CLASSE).find(k => NIVEAU_TO_CLASSE[k] === g.classe);
    if (!niveauId) return;
    if (g.matiere === 'francais') {
      const topicId = Object.keys(TOPIC_TO_THEMATIQUE).find(k => k === g.thematique || TOPIC_TO_THEMATIQUE[k] === g.thematique);
      if (!topicId) return;
      setShowMathBanqueView(false); setMathPreset(null);
      lancerFrancaisParcours(topicId, niveauId);
    } else {
      setShowBanqueView(false); setAutoResumeBanque(false);
      lancerMathsParcours(g.thematique, niveauId);
    }
    setRevision({ lignes: g.lignes });
  };
  // Séances de 20 minutes : lancent un groupe de notions du parcours à la classe conseillée
  // Classe choisie dans l'onglet Exercice ('5eme', '4eme', '3eme'), sinon la classe conseillée
  const lancerGroupe = (x, classeChoisie) => {
    const [niveauId] = PARCOURS_CLASSES.find(([id]) => id === classeChoisie) || classeConseilleeDe(tuteurProgress, x);
    setShowTopicPicker(false);
    setShowClassPicker(false);
    if (x.matiere === 'francais') { setShowMathBanqueView(false); setMathPreset(null); lancerFrancaisParcours(x.id, niveauId); }
    else if (x.matiere === 'hg') { setShowBanqueView(false); setAutoResumeBanque(false); lancerMathsParcours(x.thematique, x.niveauId, 'hg'); } // classe du thème
    else { setShowBanqueView(false); setAutoResumeBanque(false); lancerMathsParcours(x.thematique, niveauId); }
  };
  // Départ du calendrier par quinzaines : la date d'inscription, ou le jour où le parcours a été recommencé
  setDebutPlan(authUser?.user_metadata?.parcours_passcrpe_debut || (authUser?.created_at ? jourLocal(new Date(authUser.created_at)) : null));
  const seanceCtx = useSeance(authUser?.id || storage.get('crpe_user_id'), tuteurProgress, lancerGroupe);
  // Mon objectif (nouvelle version) : demandé à la connexion tant qu'il n'est pas fixé
  const quizNotions = useQuizNotions(authUser);
  const [objectif, setObjectif] = useState(() => {
    const m = authUser?.user_metadata || {};
    return m.objectif_fixe_at && m.objectif_pct != null ? { pct: Number(m.objectif_pct), jours: Number(m.objectif_jours_semaine) || 5 } : null;
  });
  const [objectifOuvert, setObjectifOuvert] = useState(false);
  const serieJours = useSerieJours({ userId: NOUVELLE_APP ? authUser?.id : null, progress: tuteurProgress, objectif, quizNotions });
  const enregistrerObjectif = async ({ pct, jours }) => {
    const { error } = await sbClient.auth.updateUser({ data: { objectif_pct: pct, objectif_jours_semaine: jours, objectif_fixe_at: new Date().toISOString() } });
    if (error) console.error('[objectif]', error.message);
    setObjectif({ pct, jours }); setObjectifOuvert(false);
  };
  const demanderObjectif = NOUVELLE_APP && !!authUser && (!objectif || objectifOuvert);
  const fermerMaths = () => { setShowMathBanqueView(false); setMathPreset(null); setRevision(null); const uid = authUser?.id || storage.get('crpe_user_id'); if (uid) refreshFreeQsCount(uid); };
  const fermerFrancais = () => {
    setShowBanqueView(false);
    setRevision(null);
    setAutoResumeBanque(false);
    const uid = authUser?.id || storage.get('crpe_user_id');
    if (uid) {
      fetchLastActiveSession(uid).then(row => setBanqueSession(row ?? null));
      refreshFreeQsCount(uid);
    } else {
      setBanqueSession(null);
    }
  };

  const handleModeSelect = (modeId) => {
    setFrancaisMode(modeId);
    setShowModePicker(false);
    setShowTopicPicker(true);
  };

  const handleTopicSelect = (topicId) => {
    setFrancaisTopic(topicId);
    setShowTopicPicker(false);
    setShowClassPicker(true);
  };

  const handleNiveauSelect = (niveauId) => {
    setSessionNiveau(niveauId);
    setShowClassPicker(false);
    if (!pendingStart) return;
    const { matiere, isNew } = pendingStart;
    if (matiere === 'francais' && (francaisMode === 'questions' || francaisMode === 'banque')) {
      setShowBanqueView(true);
      setPendingStart(null);
      return;
    }
    if (isNew) {
      archiveSession(matiere);
      setSessionKey((k) => k + 1);
    }
    setChatMatiere(matiere);
    setActiveTab('chat');
    setPendingStart(null);
  };

  const handleNewSession = () => {
    if (!chatMatiere) return;
    setPendingStart({ matiere: chatMatiere, isNew: true });
    if (chatMatiere === 'francais') {
      setFrancaisMode('questions');
      setShowTopicPicker(true);
    } else {
      setShowClassPicker(true);
    }
  };

  const handleTabChange = (cible) => {
    // Onglet principal (accueil, entrainer, quiz, progres, compte) → son écran ; sinon c'est déjà un écran
    const sec = SECTIONS_APP.find(x => x.id === cible);
    const tab = sec ? (SOUS_ONGLETS[cible]?.[0].id || sec.ecrans[0]) : cible;
    // « Reprendre » pendant une série de questions : on y est déjà, rien à faire
    if (tab === 'chat' && (showMathBanqueView || showBanqueView)) return;
    // Les écrans de questions (banques maths/français, choix du thème ou de la classe) s'affichent à la place des onglets :
    // on les ferme comme le bouton retour, sinon le clic sur un onglet n'a aucun effet visible
    if (showMathBanqueView || showBanqueView || showTopicPicker || showClassPicker) {
      setRevision(null);
      setShowMathBanqueView(false);
      setShowBanqueView(false);
      setShowTopicPicker(false);
      setShowClassPicker(false);
      setAutoResumeBanque(false);
      setPendingStart(null);
      const uid = authUser?.id || storage.get('crpe_user_id');
      if (uid) {
        fetchLastActiveSession(uid).then(row => setBanqueSession(row ?? null));
        refreshFreeQsCount(uid);
      }
    }
    // « Reprendre » : relance la dernière session non fermée (une session se ferme avec « Nouvelle session »)
    if (tab === 'chat') {
      if (chatMatiere) { setActiveTab('chat'); return; }              // conversation déjà ouverte pendant cette visite
      if (banqueSession) { handleResumeBanque(); return; }             // série de questions de français en cours
      if (storage.get('crpe_session_francais')?.displayMessages?.length) { handleStart('francais', false); return; }
      if (storage.get('crpe_session_maths')?.displayMessages?.length)    { handleStart('maths', false); return; }
      setActiveTab('parcours');                                        // aucune session en cours : on choisit dans le parcours
      return;
    }
    setActiveTab(tab);
  };

  // Nouvelle app : la page entière défile (pas seulement la zone centrale), sauf conversation et séries de questions
  // qui gardent leur hauteur d'écran (zone de saisie / sommaire fixes)
  const pagePleine = NOUVELLE_APP && activeTab !== 'chat' && !showMathBanqueView && !showBanqueView;
  useEffect(() => { if (pagePleine) window.scrollTo(0, 0); }, [activeTab, pagePleine]);

  // Onglet surligné : pendant une série de questions ou le choix du thème / de la classe, « Exercice »
  const enSerie = showMathBanqueView || showBanqueView || showTopicPicker || showClassPicker;
  const navActive = NOUVELLE_APP
    ? (enSerie ? 'entrainer' : sectionDe(activeTab))
    : (showMathBanqueView || showBanqueView) ? (revision ? 'revision' : 'chat') : (showTopicPicker || showClassPicker) ? 'parcours' : activeTab;

  if (!ready) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-indigo-500 animate-spin" />
      </div>
    );
  }

  if (authUser && (profilAComplet || !profile)) return (
    <CompleterProfil meta={authUser.user_metadata || {}} onComplete={completerProfil} />
  );

  if (!profile) return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center gap-4 px-6 text-center">
      <GraduationCap className="w-12 h-12 text-indigo-400" />
      <p className="text-gray-600 text-sm max-w-xs">
        Profil introuvable. Veuillez vous déconnecter et vous reconnecter pour récupérer vos informations.
      </p>
      <button
        onClick={async () => { await sbClient.auth.signOut(); }}
        className="px-4 py-2 bg-indigo-600 text-white rounded-xl text-sm font-semibold hover:bg-indigo-700"
      >
        Se déconnecter
      </button>
    </div>
  );

  return (
    <EssaiContext.Provider value={essaiCtxValeur}>
    <SeanceContext.Provider value={seanceCtx}>
    <div className={`bg-gray-50 flex flex-col min-[1100px]:pl-[232px] ${pagePleine ? 'page-pleine min-h-[100dvh]' : 'overflow-hidden'}`} style={pagePleine ? undefined : { height: '100dvh' }}>
      <SeanceRapport progress={tuteurProgress} onSuivante={seanceCtx.lancer} />
      {essaiResultat && <EssaiFenetre resultat={essaiResultat} onClose={() => setEssaiResultat(null)} />}
      {demanderObjectif && (
        <ObjectifFenetre initial={objectif} progress={tuteurProgress} quizNotions={quizNotions} obligatoire={!objectif}
          onSave={enregistrerObjectif} onClose={() => setObjectifOuvert(false)} />
      )}
      {essaiInvitation && essaiCtxValeur.dispo && !essaiResultat && !demanderObjectif && (
        <EssaiInvitation onClose={() => { setEssaiInvitation(false); try { sessionStorage.setItem(ESSAI_INVITATION_CLE, '1'); } catch { /* rien */ } }} />
      )}
      <SiteHeader authUser={authUser} profile={profile} onSupport={() => handleTabChange('support')} />
      {NOUVELLE_APP
        ? <SideNav active={navActive} onChange={handleTabChange} unreadSupport={unreadSupport} authUser={authUser} profile={profile} onObjectif={() => setObjectifOuvert(true)} />
        : <AncienneSideNav active={navActive} onChange={handleTabChange} unreadSupport={unreadSupport} authUser={authUser} profile={profile} />}
      <BasculeVersion />
      <SerieFete serie={serieJours} />
      <TopBar progress={tuteurProgress} serie={serieJours} cibleJour={NOUVELLE_APP && objectif && tuteurProgress ? rythmeObjectif({ pct: objectif.pct, jours: objectif.jours, progress: tuteurProgress, quizNotions }).tuteurJour : null} />
      <div
        className={`relative flex flex-col flex-1 min-h-0 max-w-3xl mx-auto w-full min-[1100px]:pt-4 min-[1100px]:mx-0 min-[1100px]:px-10 ${showMathBanqueView || showBanqueView ? 'min-[1100px]:max-w-[1240px]' : activeTab === 'parcours' && !showTopicPicker && !showClassPicker ? 'min-[1100px]:max-w-[1340px]' : 'min-[1100px]:max-w-[900px]'}`}
      >
        <SeanceBarre progress={tuteurProgress} />
        <SeancePause />
        {showMathBanqueView ? (
          <AvecSommaire matiere={mathPreset?.matiere === 'hg' ? 'hg' : 'maths'} actif={mathPreset?.thematique} progress={tuteurProgress} onChoisir={lancerGroupe} onBack={fermerMaths}
            niveau={mathPreset?.classeId} onNiveau={revision || mathPreset?.matiere === 'hg' ? null : (id) => setMathPreset(p => ({ ...p, classeId: id }))}>
          <MathBanqueView
            key={`${mathPreset ? `${mathPreset.matiere || 'maths'}-${mathPreset.thematique}-${mathPreset.classeId}` : 'libre'}${revision ? '-revision' : ''}`}
            matiere={mathPreset?.matiere || 'maths'}
            revision={revision}
            initialThematique={mathPreset?.thematique}
            initialClasseId={mathPreset?.classeId}
            onBack={fermerMaths}
            authUser={authUser}
            isLocked={isLockedMaths}
            onQuestionAnswered={(uid) => { refreshFreeQsCount(uid); }}
            progress={tuteurProgress}
          />
          </AvecSommaire>
        ) : showTopicPicker ? (
          <SubjectPickerView
            onSelect={handleTopicSelect}
            onBack={() => { setShowTopicPicker(false); setPendingStart(null); }}
          />
        ) : showClassPicker ? (
          <ClassPickerView
            onSelect={handleNiveauSelect}
            onBack={() => {
              setShowClassPicker(false);
              if (pendingStart?.matiere === 'francais') setShowTopicPicker(true);
              else setPendingStart(null);
            }}
          />
        ) : showBanqueView ? (
          <AvecSommaire matiere="francais" actif={francaisTopic} progress={tuteurProgress} onChoisir={lancerGroupe} onBack={fermerFrancais}
            niveau={sessionNiveau} onNiveau={revision ? null : (id) => { setAutoResumeBanque(false); setSessionNiveau(id); }}>
          <BanqueQuestionsView
            key={`${francaisTopic}-${sessionNiveau}${revision ? '-revision' : ''}`}
            revision={revision}
            topic={francaisTopic}
            niveau={sessionNiveau}
            isLocked={isLockedFrancais}
            progress={tuteurProgress}
            onQuestionAnswered={(uid) => { refreshFreeQsCount(uid); }}
            onBack={fermerFrancais}
            autoResume={autoResumeBanque}
            resumeRow={autoResumeBanque ? banqueSession : null}
          />
          </AvecSommaire>
        ) : (
          <>
            {NOUVELLE_APP && activeTab !== 'chat' && (
              <SousOnglets section={sectionDe(activeTab)} actif={activeTab} onChange={handleTabChange} unreadSupport={unreadSupport} />
            )}
            {activeTab === 'accueil' && (
              <AccueilView profile={profile} progress={tuteurProgress} banqueSession={banqueSession}
                onReprendreSerie={handleResumeBanque} onAller={handleTabChange}
                objectif={objectif} quizNotions={quizNotions} serie={serieJours} onModifierObjectif={() => setObjectifOuvert(true)} />
            )}
            {activeTab === 'quiz' && (
              <QuizView authUser={authUser} preset={quizPreset} onPresetPris={() => setQuizPreset(null)}
                quizCible={objectif ? rythmeObjectif({ pct: objectif.pct, jours: objectif.jours, progress: tuteurProgress, quizNotions }).quizJour : null} />
            )}
            {activeTab === 'erreurs_quiz' && <ErreursQuizView onRefaire={(items) => { setQuizPreset({ type: 'erreurs', items }); handleTabChange('quiz'); }} />}
            {activeTab === 'chat' && chatMatiere && (
              <ChatView
                key={`${chatMatiere}-${sessionKey}`}
                matiere={chatMatiere}
                profile={profile}
                sessionKey={sessionKey}
                onNewSession={handleNewSession}
                onBack={() => setActiveTab('parcours')}
                topic={chatMatiere === 'francais' ? francaisTopic : null}
                niveau={sessionNiveau}
                mode={chatMatiere === 'francais' ? francaisMode : null}
              />
            )}
            {activeTab === 'parcours' && (
              <ParcoursView
                authUser={authUser}
                progress={tuteurProgress}
                isPaid={isPaidApp}
                isLocked={isLockedApp}
                freeQsFrancais={freeQsFrancais}
                freeQsMaths={freeQsMaths}
                onPaymentConfirmed={refreshPaidStatus}
                onLancerFrancais={lancerFrancaisParcours}
                onLancerMaths={lancerMathsParcours}
              />
            )}
            {activeTab === 'exercice' && (
              <ExerciceView authUser={authUser} progress={tuteurProgress} objectif={objectif} quizNotions={quizNotions} onLancer={lancerGroupe} />
            )}
            {activeTab === 'seances' && <SeancesView progress={tuteurProgress} />}
            {activeTab === 'epreuves' && (
              <EpreuvesView
                profile={profile}
                onPaymentConfirmed={refreshPaidStatus}
              />
            )}
            {activeTab === 'notions' && (
              <NotionsView
                progress={tuteurProgress}
                onLancerFrancais={lancerFrancaisParcours}
                onLancerMaths={lancerMathsParcours}
              />
            )}
            {activeTab === 'revision' && <RevisionView authUser={authUser} onLancer={lancerRevision} />}
            {activeTab === 'history' && <HistoryView />}
            {activeTab === 'stats'   && <StatsView />}
            {activeTab === 'profile' && (
              <ProfileView
                profile={profile}
                authUser={authUser}
                onUpdateProfile={modifierProfil}
                objectif={objectif}
                onModifierObjectif={NOUVELLE_APP && authUser ? () => setObjectifOuvert(true) : null}
              />
            )}
            {activeTab === 'support' && <SupportView authUser={authUser} onUnreadChange={setUnreadSupport} preset={supportPreset} />}
          </>
        )}
      </div>
      {NOUVELLE_APP
        ? <BottomNav active={navActive} onChange={handleTabChange} unreadSupport={unreadSupport} />
        : <AncienneBottomNav active={navActive} onChange={handleTabChange} unreadSupport={unreadSupport} />}
    </div>
    </SeanceContext.Provider>
    </EssaiContext.Provider>
  );
}

// ---------------------------------------------------------------------------
// AdminView — /admin : preview any question exactly as students see it
// ---------------------------------------------------------------------------
const ADMIN_EMAIL = 'admin@passcrpe.fr';

function AdminLogin() {
  const [identifiant, setIdentifiant] = useState('');
  const [password, setPassword]       = useState('');
  const [error, setError]             = useState('');
  const [loading, setLoading]         = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    const email = identifiant.trim().toLowerCase() === 'admin' ? ADMIN_EMAIL : identifiant.trim();
    const { error: authError } = await sbClient.auth.signInWithPassword({ email, password });
    setLoading(false);
    if (authError) setError('Identifiant ou mot de passe incorrect.');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 w-full max-w-sm">
        <div className="w-11 h-11 rounded-xl bg-indigo-100 flex items-center justify-center mb-4">
          <Lock className="w-5 h-5 text-indigo-600" />
        </div>
        <h1 className="text-xl font-bold text-gray-900 mb-1">Administration</h1>
        <p className="text-sm text-gray-500 mb-6">Accès réservé à l'équipe PassCRPE</p>

        <label className="text-xs font-semibold text-gray-500 mb-1 block">Identifiant</label>
        <input
          value={identifiant}
          onChange={e => setIdentifiant(e.target.value)}
          className="w-full border border-gray-200 rounded-xl px-3 py-2.5 mb-4 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
          placeholder="admin"
          autoFocus
        />
        <label className="text-xs font-semibold text-gray-500 mb-1 block">Mot de passe</label>
        <input
          type="password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          className="w-full border border-gray-200 rounded-xl px-3 py-2.5 mb-4 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
          placeholder="••••••••"
        />
        {error && <p className="text-xs text-red-500 mb-3">{error}</p>}
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-indigo-600 text-white rounded-xl py-2.5 text-sm font-semibold hover:bg-indigo-700 disabled:opacity-50 transition-colors"
        >
          {loading ? 'Connexion…' : 'Se connecter'}
        </button>
      </form>
    </div>
  );
}

// Prompt de correction du français : le même pour les candidats (BanqueQuestionsView) et pour le test admin
const buildCorrectionPrompt = (q, userAnswer, tentative) =>
    `Tu es un correcteur expert pour le CRPE (Concours de Recrutement de Professeurs des Écoles), spécialisé en français cycle 4. Sois précis, bienveillant et rigoureux.

Thématique : ${q.thematique}
Sous-catégorie : ${q.sous_categorie}
Objectif : ${q.objectif}
Niveau de difficulté : ${q.niveau_difficulte || 'Facile'}

Question posée :
${q.question}${q.texte_support ? `\n\nTexte support :\n« ${q.texte_support} »` : ''}

Réponse attendue (ne pas divulguer directement au candidat) :
${q.reponse_ideale}

Réponse du candidat (tentative ${tentative}) :
${userAnswer}

---

Fournis une correction COURTE et directe, lisible en quelques secondes. Tutoiement interdit, vouvoie le candidat. Pas d'astérisques, pas de tirets en début de ligne, pas de phrase d'introduction ni de conclusion. Commence par ces 4 lignes, en respectant leurs limites, puis donne les notes et les lignes ORTHO et SYNTAXE exactement au format demandé :

Sur le fond : [1 ou 2 phrases courtes, 35 mots au total maximum : ce qui est juste, puis ce qui manque ou est inexact]
Sur la forme : [1 phrase, 20 mots maximum : formulation, vocabulaire disciplinaire, structure]
Sur l'orthographe : [uniquement les fautes au format mot fautif → correction, séparées par des virgules, ou "Aucune faute"]
Conseil : [1 phrase, 20 mots maximum : l'action la plus utile pour améliorer la réponse à la prochaine tentative]

Note écriture : X/10
Note orthographe : X/10
Note CRPE : X/10
Note globale : X/10
ORTHO: "mot_fautif" → "correction" | "mot2" → "correction2"  (ou ORTHO: aucune si aucune faute d'orthographe)
SYNTAXE: "erreur de syntaxe" → "correction" | ...  (ou SYNTAXE: aucune si aucune erreur de syntaxe)

${tentative < MAX_TENTATIVES
  ? `Tentative ${tentative} sur ${MAX_TENTATIVES}${tentative === 1 ? ` : vous pouvez réécrire votre réponse jusqu'à ${MAX_TENTATIVES} fois pour la parfaire.` : '.'}

**[N]** **[R]** **[S]** **[D]** **[O]**`
  : `Vous avez utilisé vos ${MAX_TENTATIVES} tentatives.

**[R]** **[S]** **[D]** **[O]**`
}`;

function buildMathCorrectionPrompt(ex, content, tentative) {
  return `Tu es un correcteur expert en mathématiques pour le CRPE (cycle 4).

Thématique : ${ex.thematique}
Sous-catégorie : ${ex.sous_categorie}
Objectif : ${ex.objectif_apprentissage}
Niveau : ${ex.classe} — ${niveauExo(ex)}

Énoncé :
${ex.enonce || ''}

Question :
${ex.question}

Réponse attendue (ne pas divulguer directement, sert uniquement à évaluer) :
${ex.reponse_ideale}

Réponse du candidat (tentative ${tentative}) :
${content}

---

Fournis une correction COURTE, bienveillante et directe, lisible en quelques secondes. Vouvoie le candidat. Pas d'astérisques, pas de tirets en début de ligne, pas de phrase d'introduction ni de conclusion. Commence par ces 3 lignes, en respectant leurs limites, puis donne les notes exactement au format demandé :

Sur le fond : [1 ou 2 phrases courtes, 35 mots au total maximum : résultat correct ou non, démarche, erreur de raisonnement ou de calcul]
Sur la forme : [1 phrase, 20 mots maximum : rédaction de la démarche, notation, vocabulaire mathématique]
Conseil : [1 phrase, 20 mots maximum : l'action la plus utile pour la prochaine tentative]

Note calcul : X/10
Note méthode : X/10
Note CRPE : X/10
Note globale : X/10

${tentative < MAX_TENTATIVES
  ? `Tentative ${tentative} sur ${MAX_TENTATIVES}${tentative === 1 ? ` : vous pouvez réécrire votre réponse jusqu'à ${MAX_TENTATIVES} fois pour la parfaire.` : '.'}

**[N]** **[R]** **[S]** **[D]** **[O]**`
  : `Vous avez utilisé vos ${MAX_TENTATIVES} tentatives.

**[R]** **[S]** **[D]** **[O]**`
}`;
}
const MATH_CORRECTEUR_SYSTEM = 'Tu es un correcteur expert en mathématiques cycle 4 pour le CRPE. Sois précis, bienveillant et rigoureux.';
// Histoire-géographie : réponse courte de candidat, notée sur les connaissances (exactitude, repères, vocabulaire) et la méthode
// (lecture du document, justification, rédaction)
const HG_CORRECTEUR_SYSTEM = 'Tu es un correcteur expert en histoire-géographie (programme du cycle 4) pour le CRPE. Sois précis, bienveillant et rigoureux sur l\'exactitude des faits, des dates et des localisations.';
function buildHGCorrectionPrompt(ex, content, tentative) {
  return `Tu corriges la réponse d'un candidat au CRPE à une question d'${ex.discipline === 'geographie' ? 'géographie' : 'histoire'} (programme du cycle 4).

Thème : ${ex.thematique}
Sous-thème : ${ex.sous_categorie}
Objectif : ${ex.objectif_apprentissage}
Niveau : ${ex.classe} — ${niveauExo(ex)}

Énoncé et document (le candidat voit aussi la figure : carte, frise, graphique, œuvre ; sa description utile figure dans l'énoncé) :
${ex.enonce || '(pas de document)'}

Question :
${ex.question}

Réponse attendue (ne pas divulguer directement, sert uniquement à évaluer ; une réponse juste formulée autrement, ou plus complète, est acceptée) :
${ex.reponse_ideale}

Réponse du candidat (tentative ${tentative}) :
${content}

---

Fournis une correction COURTE, bienveillante et directe, lisible en quelques secondes. Vouvoie le candidat. Pas d'astérisques, pas de tirets en début de ligne, pas de phrase d'introduction ni de conclusion. N'invente aucun fait : si tu signales une erreur, appuie-toi sur la réponse attendue. Commence par ces 3 lignes, en respectant leurs limites, puis donne les notes exactement au format demandé :

Sur le fond : [1 ou 2 phrases courtes, 35 mots au total maximum : exactitude des faits, dates, lieux, notions ; ce qui manque]
Sur la forme : [1 phrase, 20 mots maximum : précision du vocabulaire historique ou géographique, appui sur le document, rédaction]
Conseil : [1 phrase, 20 mots maximum : l'action la plus utile pour la prochaine tentative]

Note connaissances : X/10
Note méthode : X/10
Note CRPE : X/10
Note globale : X/10

${tentative < MAX_TENTATIVES
  ? `Tentative ${tentative} sur ${MAX_TENTATIVES}${tentative === 1 ? ` : vous pouvez réécrire votre réponse jusqu'à ${MAX_TENTATIVES} fois pour la parfaire.` : '.'}

**[N]** **[R]** **[S]** **[D]** **[O]**`
  : `Vous avez utilisé vos ${MAX_TENTATIVES} tentatives.

**[R]** **[S]** **[D]** **[O]**`
}`;
}
const FR_CORRECTEUR_SYSTEM = 'Tu es un correcteur expert pour le CRPE. Réponds en français, de manière concise et structurée.';

function AdminQuestionBrowser({ onLogout }) {
  const [tous, setTous]                 = useState([]);
  const [loadingList, setLoadingList]   = useState(false);
  const [fMatiere, setFMatiere]         = useState('');
  const [fTheme, setFTheme]             = useState('');
  const [fSousCat, setFSousCat]         = useState('');
  const [fNiveau, setFNiveau]           = useState('');
  const [fTexte, setFTexte]             = useState('');
  const [fImage, setFImage]             = useState('');   // '' | 'avec' | 'sans'
  const [fNbQ, setFNbQ]                 = useState('');   // '' | 'unique' | 'plusieurs'
  const [selected, setSelected]         = useState(null);
  const [showIdeale, setShowIdeale]     = useState(true);
  const [demoInsert, setDemoInsert]     = useState('');
  const [essais, setEssais]             = useState([]);
  const [saisie, setSaisie]             = useState('');
  const [correction, setCorrection]     = useState('');
  const [enCorrection, setEnCorrection] = useState(false);

  useEffect(() => { setEssais([]); setSaisie(''); setCorrection(''); }, [selected]);

  const tester = async () => {
    const rep = saisie.trim();
    if (!rep || !selected || enCorrection) return;
    const tentative = essais.length + 1;
    const estMaths = selected._m === 'maths', estHG = selected._m === 'hg';
    setEnCorrection(true); setCorrection(''); setSaisie('');
    try {
      await streamClaude(
        [{ role: 'user', content: estHG ? buildHGCorrectionPrompt(selected, rep, tentative) : estMaths ? buildMathCorrectionPrompt(selected, rep, tentative) : buildCorrectionPrompt(selected, rep, tentative) }],
        estHG ? HG_CORRECTEUR_SYSTEM : estMaths ? MATH_CORRECTEUR_SYSTEM : FR_CORRECTEUR_SYSTEM,
        (chunk) => setCorrection(chunk),
        (final) => { setEssais(e => [...e, { reponse: rep, correction: final }]); setCorrection(''); setEnCorrection(false); },
        { source: 'admin_test', matiere: selected._m, exercice_id: selected.id },
      );
    } catch (err) {
      setEssais(e => [...e, { reponse: rep, correction: `Erreur de correction : ${err.message}` }]);
      setCorrection(''); setEnCorrection(false);
    }
  };

  const ordreThemes = useMemo(() => [
    ...MATH_THEMATIQUES.map(t => 'maths|' + t.label),
    ...FRANCAIS_TOPICS.map(t => 'francais|' + TOPIC_TO_THEMATIQUE[t.id]),
    ...HG_THEMES.map(t => 'hg|' + t.label),
  ], []);

  useEffect(() => {
    if (!SUPABASE_URL || !SUPABASE_KEY) return;
    setLoadingList(true);
    const charger = (table, m) => fetch(`${SUPABASE_URL}/rest/v1/${table}?select=*&order=id.asc&limit=5000`, {
      headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${SUPABASE_KEY}` },
    }).then(r => r.json()).then(d => (Array.isArray(d) ? d : []).map(x => ({ ...x, _m: m })));
    const rangM = { maths: 0, francais: 1, hg: 2 };
    Promise.all([charger('exercices_maths', 'maths'), charger('exercices_francais_v', 'francais'), charger('exercices_hg', 'hg')])
      .then(([ma, fr, hg]) => {
        const tout = [...ma, ...fr, ...hg].sort((x, y) => x.id - y.id || rangM[x._m] - rangM[y._m]);
        setTous(tout); setLoadingList(false);
      })
      .catch(() => setLoadingList(false));
  }, [ordreThemes]);

  const themesDispo = useMemo(() => {
    const vus = new Set(tous.filter(x => !fMatiere || x._m === fMatiere).map(x => x._m + '|' + x.thematique));
    return [...vus].sort((a, b) => (ordreThemes.indexOf(a) + 1 || 999) - (ordreThemes.indexOf(b) + 1 || 999));
  }, [tous, fMatiere, ordreThemes]);
  const sousCatsDispo = useMemo(() => fTheme
    ? [...new Set(tous.filter(x => x._m + '|' + x.thematique === fTheme).map(x => x.sous_categorie).filter(Boolean))]
    : [], [tous, fTheme]);

  const exercises = useMemo(() => {
    const q = fTexte.trim().toLowerCase();
    const aImage = x => !!(x.figure_path || x.figure_svg);
    const plusieurs = x => /(^|\s)(2\)|b\))\s/.test(String(x.question || ''));
    return tous.filter(x => (!fMatiere || x._m === fMatiere)
      && (!fTheme || x._m + '|' + x.thematique === fTheme)
      && (!fSousCat || x.sous_categorie === fSousCat)
      && (!fNiveau || niveauExo(x) === fNiveau)
      && (!fImage || aImage(x) === (fImage === 'avec'))
      && (!fNbQ || plusieurs(x) === (fNbQ === 'plusieurs'))
      && (!q || String(x.id) === q || [x.question, x.texte_support, x.enonce, x.reponse_ideale].some(t => String(t || '').toLowerCase().includes(q))));
  }, [tous, fMatiere, fTheme, fSousCat, fNiveau, fTexte, fImage, fNbQ]);

  const matiere = selected?._m || 'maths';
  const selectCls = 'w-full border border-gray-200 rounded-xl px-3 py-2 text-sm bg-white';

  const previewMessages = (() => {
    if (!selected) return [];
    if (matiere === 'maths' || matiere === 'hg') {
      const figure = selected.figure_masquee ? undefined : (selected.figure_path || (selected.figure_svg ? normalizeSvg(selected.figure_svg) : undefined));
      const msgs = [{ role: 'assistant', content: buildMathQuestionMessage(selected, 1), figure }];
      if (showIdeale && selected.reponse_ideale) {
        msgs.push({ role: 'assistant', content: buildMathReponseMessage(selected, 1) });
      }
      return msgs;
    }
    const topicId = Object.keys(TOPIC_TO_THEMATIQUE).find(k => TOPIC_TO_THEMATIQUE[k] === selected.thematique) || null;
    const msgs = [{ role: 'assistant', content: buildQuestionMessage(selected, 1, false, topicId) }];
    if (showIdeale && selected.reponse_ideale) {
      msgs.push({ role: 'assistant', content: buildReponseMessage(selected, 1) });
    }
    return msgs;
  })();

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col md:flex-row">
      {/* Colonne gauche : filtres + liste */}
      <div className="w-full md:w-96 md:h-screen md:overflow-y-auto bg-white border-r border-gray-100 flex-shrink-0">
        <div className="p-4 border-b border-gray-100 flex items-center justify-between">
          <h1 className="font-bold text-gray-900">Admin — Questions</h1>
          <button onClick={onLogout} className="text-xs text-gray-400 hover:text-gray-600">Déconnexion</button>
        </div>

        <div className="p-4 border-b border-gray-100 space-y-2">
          <div className="flex gap-1 bg-gray-100 rounded-xl p-1">
            {[['', 'Tout'], ['maths', 'Maths'], ['francais', 'Français'], ['hg', 'Histoire-géo']].map(([m, l]) => (
              <button
                key={m || 'tout'}
                onClick={() => { setFMatiere(m); setFTheme(''); setFSousCat(''); }}
                className={`flex-1 py-1.5 rounded-lg text-sm font-semibold transition-all ${fMatiere === m ? 'bg-white text-indigo-700 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
              >
                {l}
              </button>
            ))}
          </div>
          <select value={fTheme} onChange={e => { setFTheme(e.target.value); setFSousCat(''); }} className={selectCls}>
            <option value="">Tous les thèmes</option>
            {themesDispo.map(t => <option key={t} value={t}>{fMatiere ? t.split('|')[1] : ({ maths: 'Maths · ', francais: 'Français · ', hg: 'HG · ' }[t.split('|')[0]] || '') + t.split('|')[1]}</option>)}
          </select>
          {fTheme && sousCatsDispo.length > 0 && (
            <select value={fSousCat} onChange={e => setFSousCat(e.target.value)} className={selectCls}>
              <option value="">Toutes les sous-catégories</option>
              {sousCatsDispo.map(t => <option key={t} value={t}>{t}</option>)}
            </select>
          )}
          <div className="flex gap-1 bg-gray-100 rounded-xl p-1">
            {[['', 'Tous niveaux'], ['Facile', 'Facile'], ['Intermédiaire', 'Intermédiaire']].map(([n, l]) => (
              <button
                key={n || 'tous'}
                onClick={() => setFNiveau(n)}
                className={`flex-1 py-1.5 rounded-lg text-xs font-semibold transition-all ${fNiveau === n ? 'bg-white text-indigo-700 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
              >
                {l}
              </button>
            ))}
          </div>
          {[[fImage, setFImage, [['', 'Avec ou sans image'], ['avec', 'Avec image'], ['sans', 'Sans image']]],
            [fNbQ, setFNbQ, [['', 'Toutes'], ['unique', 'Question unique'], ['plusieurs', 'Plusieurs questions']]]].map(([val, set, opts], i) => (
            <div key={i} className="flex gap-1 bg-gray-100 rounded-xl p-1">
              {opts.map(([v, l]) => (
                <button key={v || 'tous'} onClick={() => set(v)}
                  className={`flex-1 py-1.5 rounded-lg text-xs font-semibold transition-all ${val === v ? 'bg-white text-indigo-700 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}>
                  {l}
                </button>
              ))}
            </div>
          ))}
          <input value={fTexte} onChange={e => setFTexte(e.target.value)} placeholder="Rechercher (mot ou n° d'exercice)" className={selectCls} />
          <p className="text-xs text-gray-400">{loadingList ? 'Chargement…' : `${exercises.length} question${exercises.length > 1 ? 's' : ''} sur ${tous.length}`}</p>
        </div>

        <div>
          {loadingList && (
            <div className="p-6 flex justify-center"><Loader2 className="w-5 h-5 animate-spin text-indigo-400" /></div>
          )}
          {!loadingList && exercises.length === 0 && (
            <p className="p-4 text-sm text-gray-400">Aucune question ne correspond aux filtres.</p>
          )}
          {!loadingList && exercises.map(ex => (
            <button
              key={ex._m + '-' + ex.id}
              onClick={() => { setSelected(ex); setDemoInsert(''); }}
              className={`w-full text-left px-4 py-3 border-b border-gray-50 hover:bg-gray-50 transition-colors ${selected === ex ? 'bg-indigo-50' : ''}`}
            >
              <div className="flex items-center gap-1.5 text-[11px] text-gray-400 mb-0.5">
                <span className="font-semibold text-indigo-500">#{ex.id}</span>
                <span>·</span>
                <span>{ex._m === 'maths' ? 'Maths' : ex._m === 'hg' ? (ex.discipline === 'geographie' ? 'Géographie' : 'Histoire') : 'Français'}</span>
                <span>·</span>
                <span>{ex._m === 'francais' ? ex.niveau : ex.classe}</span>
                <span className={`ml-1 px-1.5 rounded-full font-semibold ${niveauExo(ex) === 'Intermédiaire' ? 'bg-violet-100 text-violet-700' : 'bg-gray-100 text-gray-500'}`}>{niveauExo(ex)}</span>
                {(ex.figure_path || ex.figure_svg) && (ex.figure_masquee
                  ? <span title="Illustration masquée aux candidats" className="opacity-40 line-through">🖼️</span>
                  : <span title="Illustration">🖼️</span>)}
              </div>
              <p className="text-xs text-gray-500 mb-1">{ex.thematique}{ex.sous_categorie ? ' › ' + ex.sous_categorie : ''}</p>
              <p className="text-sm text-gray-800 line-clamp-2">{ex.question}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Colonne droite : aperçu */}
      <div className="flex-1 flex flex-col">
        <div className="p-4 border-b border-gray-100 bg-white flex items-center justify-between flex-wrap gap-2">
          <span className="text-sm text-gray-500">
            {selected ? `Aperçu — ${{ maths: 'Maths', francais: 'Français', hg: 'Histoire-géo' }[selected._m]} · exercice ${selected.id}` : 'Sélectionnez une question à gauche'}
          </span>
          {selected && (
            <label className="flex items-center gap-2 text-xs text-gray-600">
              <input type="checkbox" checked={showIdeale} onChange={e => setShowIdeale(e.target.checked)} />
              Afficher la réponse idéale
            </label>
          )}
        </div>
        <div className="flex-1 overflow-y-auto px-4 py-6 max-w-2xl w-full mx-auto">
          {selected ? (
            previewMessages.map((msg, i) => (
              <div key={i}>
                <ChatBubble msg={msg} />
                {i === 0 && matiere === 'maths' && selected.id === 11 && (
                  <>
                    <NumberLineAnswer onInsert={setDemoInsert} />
                    {demoInsert && (
                      <p className="text-xs text-gray-400 italic mb-3 px-1">
                        Texte qui serait inséré dans la réponse : « {demoInsert} »
                      </p>
                    )}
                  </>
                )}
                {i === 0 && matiere === 'maths' && Array.isArray(selected.outil_reponse) && selected.outil_reponse.length > 0 && (
                  <>
                    <OutilsReponse key={selected.id} outils={selected.outil_reponse} onInsert={setDemoInsert} />
                    {demoInsert && (
                      <p className="text-xs text-gray-400 italic mb-3 px-1 whitespace-pre-line">
                        Texte qui serait inséré dans la réponse : « {demoInsert} »
                      </p>
                    )}
                  </>
                )}
                {i === 0 && matiere === 'maths' && EXERCISE_ANSWER_TABLES[selected.id] && (
                  <>
                    <AnswerTable rows={EXERCISE_ANSWER_TABLES[selected.id]} onInsert={setDemoInsert} />
                    {demoInsert && (
                      <p className="text-xs text-gray-400 italic mb-3 px-1 whitespace-pre-line">
                        Texte qui serait inséré dans la réponse : « {demoInsert} »
                      </p>
                    )}
                  </>
                )}
              </div>
            ))
          ) : null}
          {selected && (
            <div className="mt-6 border-t border-gray-200 pt-4">
              <p className="text-sm font-semibold text-gray-700 mb-2">🧪 Tester la question</p>
              {essais.map((e, i) => (
                <div key={i}>
                  <ChatBubble msg={{ role: 'user', content: e.reponse }} />
                  <ChatBubble msg={{ role: 'assistant', content: e.correction }} />
                </div>
              ))}
              {enCorrection && <ChatBubble msg={{ role: 'assistant', content: correction || '…' }} />}
              <textarea
                value={saisie}
                onChange={e => setSaisie(e.target.value)}
                onKeyDown={e => { if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) tester(); }}
                rows={5}
                placeholder="Écrivez une réponse comme un candidat (⌘ + Entrée pour envoyer)"
                className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm bg-white"
              />
              <div className="flex items-center justify-between mt-2">
                <span className="text-xs text-gray-400">Tentative {essais.length + 1} · rien n'est enregistré dans la progression</span>
                <button
                  onClick={tester}
                  disabled={!saisie.trim() || enCorrection}
                  className="px-4 py-2 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-indigo-600 to-violet-600 disabled:opacity-40"
                >
                  {enCorrection ? 'Correction…' : 'Corriger ma réponse'}
                </button>
              </div>
            </div>
          )}
          {!selected && (
            <div className="text-center text-gray-400 text-sm mt-16">
              Choisissez une question dans la liste (filtres en haut à gauche).
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function AdminView() {
  const [authUser, setAuthUser] = useState(null);
  const [checked, setChecked]   = useState(false);

  useEffect(() => {
    sbClient.auth.getSession().then(({ data }) => {
      setAuthUser(data.session?.user ?? null);
      setChecked(true);
    });
    const { data: { subscription } } = sbClient.auth.onAuthStateChange((_, session) => {
      setAuthUser(session?.user ?? null);
    });
    return () => subscription.unsubscribe();
  }, []);

  if (!checked) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-50">
        <Loader2 className="w-8 h-8 animate-spin text-indigo-500" />
      </div>
    );
  }

  if (authUser?.email !== ADMIN_EMAIL) {
    return <AdminLogin />;
  }

  return <AdminQuestionBrowser onLogout={() => sbClient.auth.signOut()} />;
}

export default function App() {
  const [authUser, setAuthUser]       = useState(null);
  const [authChecked, setAuthChecked] = useState(false);
  const isAdminRoute = window.location.pathname === '/admin';

  useEffect(() => {
    sbClient.auth.getSession().then(async ({ data }) => {
      let user = data.session?.user ?? null;
      // Le compte gardé dans le navigateur peut dater de la dernière connexion : on relit ses informations à jour
      // (profil complété ailleurs, ou effacé depuis l'administration)
      if (user) {
        try {
          const r = await sbClient.auth.getUser();
          if (r.data?.user) user = r.data.user;
          // Session fermée côté serveur (déconnexion forcée) : retour à la connexion
          else if ([401, 403].includes(r.error?.status)) { await sbClient.auth.signOut({ scope: 'local' }); user = null; }
        } catch { /* hors ligne : copie locale */ }
      }
      setAuthUser(user);
      setAuthChecked(true);
    });
    const { data: { subscription } } = sbClient.auth.onAuthStateChange((_, session) => {
      setAuthUser(session?.user ?? null);
    });
    return () => subscription.unsubscribe();
  }, []);

  if (isAdminRoute) {
    return <AdminView />;
  }

  if (!authChecked) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-50">
        <Loader2 className="w-8 h-8 animate-spin text-indigo-500" />
      </div>
    );
  }

  if (!authUser) {
    window.location.replace(
      window.location.port === '5173' ? 'http://localhost:3001' : '/'
    );
    return null;
  }

  return <AppContent authUser={authUser} />;
}

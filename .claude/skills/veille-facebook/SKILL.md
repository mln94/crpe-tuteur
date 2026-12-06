---
name: veille-facebook
description: Veille quotidienne des groupes Facebook CRPE. Récupère les posts d'un jour (par défaut la veille) qui demandent de l'aide, des outils, des conseils ou un avis (livre, prépa, programme, méthode) et auxquels PassCRPE peut répondre, y répond directement en commentaire sous le profil de l'utilisateur (en présentant l'app et en demandant un retour), puis les ajoute au dashboard et au Google Sheet « PassCRPE - Veille groupes Facebook ». Lancée chaque jour à 9h30 par launchd, ou pour un jour passé depuis le dashboard /suivi-agents.
---

# Veille groupes Facebook → dashboard /suivi-agents + Google Sheet

Arguments : `jour=AAAA-MM-JJ` (jour des posts à analyser ; absent = hier, heure de Paris) et `run=<uuid>` (passage créé par
`scripts/agents-poller.sh`, absent = lancement à la main). Le « jour J » ci-dessous est ce jour-là.
Dashboard : https://www.passcrpe.fr/suivi-agents (tables Supabase `agents_runs`, `agents_veille_messages`).

Sheet : « PassCRPE - Veille groupes Facebook », Drive mohamed.necibfreelance@gmail.com
- ID : `10NdYKLI6Z-NmahCtfra7PWcIXPxy4s6FqooE9gPM5t0`, onglet `Messages`
- https://docs.google.com/spreadsheets/d/10NdYKLI6Z-NmahCtfra7PWcIXPxy4s6FqooE9gPM5t0/edit
- Colonnes : A Date de collecte | B Date du post | C Groupe Facebook | D Lien du groupe | E Pseudo du postant | F Message | G Type de demande | H Lien du post | I Proposition de réponse PassCRPE | J Statut

## 1. Liste des groupes
La lire à chaque fois dans `landing/suivi-publications.html`, tableau `const GROUPS=[ [nom, id, slug], … ]`.
URL d'un groupe : `https://www.facebook.com/groups/<id>/`.

## 2. Collecte (Claude in Chrome, session Facebook de l'utilisateur)
- Jour J = l'argument `jour`, sinon la veille de la date du jour, heure de Paris (00:00 → 23:59).
- Pour chaque groupe : nouvel onglet sur `https://www.facebook.com/groups/<id>/?sorting_setting=CHRONOLOGICAL`
  (tri « Nouvelles publications »), lire le texte de la page (get_page_text / read_page), faire défiler
  jusqu'à atteindre des posts plus anciens que J (au plus ~8 défilements par groupe si J = hier, ~25 si J est plus ancien).
- Ouvrir « Voir plus » si un post est tronqué. Pour chaque post du jour J : pseudo, texte complet, date/heure, lien du post
  (permalien `/groups/<id>/posts/<postId>/` ou `/permalink/`). Si l'heure est relative (« 14 h », « Hier à 18:02 »), la convertir.
- Groupe inaccessible (plus membre, en attente, erreur) : le noter dans le récap et passer au suivant. Ne pas réessayer en boucle.
- Pendant la collecte : lecture seule. Ne rien liker, ne rejoindre aucun groupe, ne rien publier en dehors des
  commentaires de réponse de l'étape 4b.
- Fermer les onglets ouverts à la fin.

## 3. Sélection
Garder un post s'il sollicite de l'aide à laquelle PassCRPE peut répondre :
- demande d'outils, de ressources, de méthode pour préparer le CRPE (écrits, oraux, maths, français, didactique…) ;
- demande d'avis sur un livre, une prépa, une plateforme, un programme de révision, une formation ;
- détresse / perte de repères (« je ne sais pas par où commencer », « je bloque en maths ») ;
- recherche d'entraînement : sujets, annales, corrections, QCM, quiz, copies corrigées.
Ignorer : annonces de résultats sans demande, administratif pur (inscriptions, dates, mutations), ventes, publicités, posts de PassCRPE lui-même.
Champ « Type de demande » : un parmi `Outils / ressources`, `Avis livre / prépa`, `Méthode / organisation`, `Entraînement / sujets`, `Maths`, `Français`, `Oral`, `Motivation / perdu`.

## 4. Rédaction de la réponse
Commentaire publié par l'agent sous le profil Facebook de l'utilisateur (étape 4b), donc en son nom. En français, ton chaleureux,
à la 1re personne, tutoiement comme dans les groupes.
**Transparence obligatoire** (demande de l'utilisateur, 27/11/2026) : la réponse dit clairement que c'est lui qui a créé l'app,
par ex. « Je me permets de te parler de PassCRPE, une app que j'ai créée pour préparer le CRPE… ». Jamais de faux témoignage
(« je l'ai utilisée et j'ai réussi »), jamais se faire passer pour un candidat neutre.
Structure :
1. répondre vraiment à la question (1-2 conseils concrets, utiles même sans l'app) ;
2. présenter l'app en disant qu'on l'a créée, et expliquer en une phrase chacun ce qui colle à la demande :
   - **PassCRPE** (https://www.passcrpe.fr) : tuteur IA, des milliers d'exercices de français et de maths adaptés au niveau,
     corrigés selon les exigences du jury, avec des conseils pour progresser ;
   - **Le Quiz CRPE by PassCRPE** (https://www.passcrpe.fr/quizcrpe) : séries de 20 questions notées sur 20 en français, maths,
     histoire-géo, EMC, sciences, arts et anglais, sur le programme du cycle 4 ; chaque erreur est expliquée, révisions espacées,
     test de positionnement gratuit ;
   - selon le cas : les outils gratuits (`/outils`), un article du blog, ou le challenge gratuit « La Copie Parfaite avant Noël »
     (10-22 décembre 2026, inscriptions jusqu'au 8 décembre, `/copie-parfaite-noel`) tant qu'il est ouvert ;
3. **toujours** demander un retour, sincèrement et sans insister : l'app est récente et on aimerait savoir ce qu'il ou elle en
   pense (« je serais vraiment curieux d'avoir ton retour si tu la testes », « tes retours m'aideraient beaucoup à l'améliorer ») ;
4. finir simplement (« bon courage pour tes révisions », « n'hésite pas si tu as des questions »).
- Lien avec UTM : `https://www.passcrpe.fr/<page>?utm_source=facebook&utm_medium=groupe_reponse&utm_campaign=passcrpe_veille&utm_content=<slug du groupe>`.
- Chaque réponse est écrite pour CE post (reprendre sa question, son prénom/pseudo si naturel) : jamais deux commentaires
  identiques le même jour, sinon Facebook les traite comme du spam.
- 4 à 8 lignes. Pas de majuscules criardes, 0-1 emoji. N'inventer ni prix ni fonctionnalité. Ne jamais mettre d'email personnel.
- Si le groupe interdit la pub (règle vue sur la page), garder la présentation transparente mais sans lien, et ajouter
  « (groupe sans pub : proposer le lien en MP) ». Ce post n'est PAS publié (voir 4b).

## 4b. Publication du commentaire (Claude in Chrome)
Pour chaque post retenu, dans l'ordre, **sauf** dans ces cas, où l'on ne publie pas et le post reste `À répondre` :
- groupe qui interdit la pub ou les liens ;
- post de plus de 7 jours (relance d'un jour ancien depuis le dashboard) ;
- l'utilisateur a déjà commenté ce post (lire les commentaires avant d'écrire ; s'il a déjà répondu, ne rien publier et
  noter le post `Répondu`) ;
- commentaires désactivés, post supprimé, ou doute sur le sens du post (ironie, sujet sensible, deuil, conflit).

Procédure :
1. ouvrir le lien du post, cliquer dans « Écrire un commentaire… » ; vérifier qu'on commente bien avec le profil personnel de
   l'utilisateur (pas en tant que Page) ;
2. taper la réponse ; pour aller à la ligne, utiliser Maj+Entrée (Entrée seule envoie) ; si un aperçu de lien s'affiche, le laisser ;
3. envoyer avec Entrée, puis relire la page pour vérifier que le commentaire apparaît bien, complet ;
4. publié → statut `Répondu` ; échec → statut `À répondre`, raison notée dans le récap.

Garde-fous :
- 10 commentaires au plus par passage ; au-delà, les posts restants restent `À répondre`.
- Au plus 1 commentaire par groupe et par passage (garder le post le plus pertinent, les autres restent `À répondre`).
- Espacer les publications : lire/traiter un autre post entre deux, ne pas publier en rafale.
- Si Facebook affiche un avertissement (spam, « vous ne pouvez pas commenter », restriction, captcha, demande de connexion) :
  **arrêter immédiatement toute publication** pour ce passage, tout le reste reste `À répondre`, et le signaler en tête du récap.
- Ne jamais envoyer de message privé, ne jamais répondre à un commentaire d'un autre membre, ne jamais modifier ni supprimer
  un commentaire existant.

## 5a. Envoi au dashboard (obligatoire, même sans message retenu)
Écrire `logs/veille-facebook/<J>.json` :
```json
{ "jour": "AAAA-MM-JJ", "groupes_lus": 38, "groupes_echec": [{ "groupe": "…", "raison": "…" }],
  "resume": "2-4 phrases : ce qui a été vu, ce qui a été écarté et pourquoi",
  "messages": [{ "post_le": "AAAA-MM-JJ HH:MM", "groupe": "…", "groupe_slug": "…", "lien_groupe": "https://www.facebook.com/groups/…/",
                 "pseudo": "…", "message": "texte complet", "type_demande": "…", "lien_post": "https://…", "reponse": "…",
                 "statut": "Répondu ou À répondre" }] }
```
puis lancer `node scripts/agents_suivi.mjs --enregistrer-veille logs/veille-facebook/<J>.json <run>` (sans `<run>` si absent).
Le script ignore les posts déjà enregistrés (même lien), sauf pour passer à « Répondu » ceux qui viennent d'être commentés,
et marque le passage « ok ».

## 5b. Écriture dans le Sheet
- Lire d'abord la colonne H (`Messages!H:H`) et ne pas ajouter un post dont le lien y est déjà.
- Ajouter les lignes avec `append_values` sur `Messages!A:J`. Dates au format `AAAA-MM-JJ` (B : `AAAA-MM-JJ HH:MM`). J = `Répondu` si le commentaire a été publié, sinon `À répondre`.
- Aucun post retenu : ajouter quand même une ligne `<date> | <J> | (aucun message pertinent)` pour tracer le passage.

## 6. Récap
Finir par un résumé court : groupes lus, groupes en échec, nombre de posts retenus, nombre de commentaires publiés (avec
le lien de chaque post commenté), posts non publiés et pourquoi, avertissement Facebook éventuel, lien du Sheet.
Le champ `resume` du JSON (5a) reprend ces chiffres.
Écrire ce récap dans `logs/veille-facebook/<J>.md`.

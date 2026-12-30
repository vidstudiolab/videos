# Mémoire de la chaîne studiovidlab

À lire avant chaque vidéo. Les corrections de la propriétaire passent avant tout le reste.

## Corrections de la propriétaire
Elles sont dans `../CLAUDE.md` : histoire simple, moment vécu, un seul élément absurde, action dès l'image 1, cliffhanger, qualité d'image.

## Chiffres relevés le 30 décembre 2026
| Short | Âge au relevé | Vues | Likes | Likes pour 100 vues |
|---|---|---|---|---|
| Every Lie Makes You Taller | 28 h | 1426 | 21 | 1,5 |
| The moon quit, my dad took the job | 22 h | 1354 | 8 | 0,6 |
| My grandpa is at 1% | 21 h | 1228 | 13 | 1,1 |
| My brother didn't pay his gravity bill | 20 h | 1182 | 14 | 1,2 |
| I steal people's letters | 11 h | 1120 | 4 | 0,4 |
| Three dots could cost me my best friend | 3 h | 719 | 18 | 2,5 |
| I hid one tiny crack | publié à 21 h 06 UTC | pas encore de données | | |

- Rétention : YouTube ne renvoie encore aucune courbe (délai de 2 à 3 jours). À relire à partir du 1er janvier.
- Commentaires : un seul, illisible. Aucune idée de sujet à en tirer.
- Seul « Every Lie » avait plus de 24 h. Pour les autres, ce sont des indices, pas des conclusions.

## Ce qu'on en tire
- Meilleur modèle : « Every Lie ». Raison probable : la règle se voit sur le corps, elle grandit à chaque étape, et la chute est gentille.
- À confirmer : « Three dots » a le meilleur taux de likes. Situation très ordinaire, enjeu clair (un ami).
- À confirmer : « I steal letters » a le plus faible. La propriétaire l'a jugée trop farfelue.

## Niche (Shorts d'histoires à personnages cubiques)
- Structure courante : une règle absurde visible, la vie avec cette règle, le héros en souffre, un retournement qui renvoie au début.
- Les guides consultés recommandent d'accrocher dès la 1re seconde et de finir avant la réponse. Ce sont des avis, sans chiffres vérifiables.

## Vidéos faites avec cette routine
### My Head Grows Every Time I Show Off (30 décembre 2026)
- Lien : https://www.youtube.com/watch?v=VksfqFRm1X8, publié le 29 décembre 2026 à 23 h 59 UTC. Fichier : `my-head-grows-when-i-show-off.mp4` (52 s).
- Idée : au premier rendez-vous, sa tête grossit chaque fois qu'il se vante, jusqu'à ne plus voir celle qu'il veut impressionner.
- Modèle : « Every Lie » (changement visible sur le corps, qui grandit par étapes, puis aveu et chute gentille).
- Retournement : il prétend avoir écrit la chanson préférée d'Ava, mais c'est elle qui l'a écrite (affiche derrière lui).
- Cliffhanger : elle s'arrête à la porte et commence à se retourner. Question : reste-t-elle ?
- Idées écartées : à chaque « oui » qu'il ne pense pas, il rapetisse ; la table s'allonge tant qu'on ne dit pas pardon (trop proche de « Three dots »).
- Ce qu'on teste : un premier rendez-vous (sujet nouveau), une transformation comique du corps, une ouverture par une chute.
- À comparer dans 3 jours : rétention à 3 s et à la fin, face à « Every Lie » et « I hid one tiny crack ».

## Publication
- `posts_create` ignore `title` : YouTube prend la première ligne de la description. Juste après la mise en ligne, corriger avec `posts_update_post_metadata` (post_id, platform youtube, title), puis vérifier. Ne jamais republier pour ça.

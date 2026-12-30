# Moteur 3D de la chaîne studiovidlab

À réutiliser pour chaque vidéo, au lieu de tout reconstruire. Ne concerne pas Gus.
Contenu : le code de `would-you-tell-him.mp4` (épinard qui pousse, mariage dans un jardin). Le code de `my-mom-left-me-in-the-checkout-line.mp4` (tapis roulant, supermarché) est dans l'historique git (commit 622f79c). Le code de `she-wasnt-waving-at-me.mp4` (main qui salue toute seule, plage, volley) est dans l'historique git (commit f5d014e). Le code de `my-bed-wont-let-go-of-me.mp4` (lit accroché au dos, village enneigé, gare) est dans l'historique git (commit 3657c13). Le code de `my-head-grows-when-i-show-off.mp4` (tête qui gonfle, restaurant) est dans l'historique git (commit 49c59e5). Le code de `i-hid-one-tiny-crack.mp4` (musée) est dans l'historique git (commit 6c508e3). Le code de `one-more-centimeter.mp4` (école, corde) est dans l'historique git (commit 8196dee). Le code de `three-dots-could-cost-me-my-best-friend.mp4` est dans l'historique git (commit 8e7a85d).

## Fichiers
- `lib.js` : personnages cubiques (`makeChar`, `pose`), visages, bulles, outils.
- `city.js` : rue de ville (immeubles, boutiques, arbres, voitures, métro, gratte-ciel).
- `school.js` : école mobile, cour, quartier coloré, salle de classe, bus scolaire.
- `museum.js` : salle de musée (`makeHall`), place de la ville (`makePlaza`), fissures qui avancent (`crack(...).set(distance)`), tableaux dessinés (`painting`), vase, bureau et tampons.
- `resto.js` : restaurant (`makeRoom` : salle, cuisine ouverte, scène, affiche), porte, tables, chaises, plats, façade vue de la rue avec toit mobile (`makeFront`).
- `snow.js` : jardin et maison à pignon (`makeYard`, `house`), rue enneigée et gare avec horloge (`makeRoad`), quai (`makePlatform`), train à portes mobiles (`makeTrainBig().doors(0 à 1)`), lit (`makeBed`), billet.
- `beach.js` : plage (`makeBeach().anim(t)` : mer, vagues, filet, cabines, palmiers, parasols), ballon, glace, crabe, bouée, mouette, tas de sable.
- `market.js` : supermarché (`makeMarket().belt(distance)` fait défiler le tapis), gâteau, lait, sac à rabat (`flap`), bouton, articles.
- `garden.js` : mariage au bord d'un lac (`makeGarden`, `makeArch`, `SEAT` : places des invités), épinard (`makeSpin().set(feuilles, taille, t)`), papier toilette le long d'un chemin (`makePaper().path(points)`), verre, appareil photo, bouquet.
- `main.js` : `suit` (costume et nœud papillon), `gu` (24 invités assis ou debout), `trail` (papier collé à la chaussure), `FLS` (flash blanc), `drops` (éclats ronds ou carrés), index levé du bras gauche (`pt:1`) pour montrer le spectateur. Versions passées : `fingers(perso, bras)` ajoute des doigts, `cakeIn` et `milkIn` posent un objet dans les mains, `flow(d)` fait défiler les articles ; lumières (`PR`, dont `snow` pour la neige), acteurs, éclats (`burst`, `puff`), étiquettes (`lab`), plans (`shot`), sous-titres.
- `lines.py` : texte et intonation. `tts.py` : voix Kokoro am_adam (`PIT=1.155`). `audio.py` : bruitages et musique, calés sur les mots.

## Commandes, depuis `studiovidlab/`
1. `bash setup.sh`
2. `venv/bin/python tts.py`, puis `venv/bin/python audio.py`
3. `node prev.js a.jpg 8101 1@.5 2@.8` : images de contrôle (plan@avancement). Faire tous les plans.
4. `bash go.sh sortie.mp4` en arrière-plan, puis copier la vidéo à la racine du dépôt.

## Ce qui change à chaque vidéo
Garder le style, la voix, les sous-titres et la qualité. Réécrire `lines.py`, les plans de `main.js` et les repères de `audio.py`. Changer le lieu, les personnages, les tenues et les couleurs : ne pas resservir la rue de Max et Sam, ni l'école de Leo et Rocco, ni le musée de Nico et de sa patronne, ni le restaurant du rendez-vous avec Ava, ni le village enneigé et la gare du frère et de la sœur, ni la plage et le volley, ni le supermarché, ni le mariage au bord du lac.
Cliffhangers déjà utilisés : message sur le point de s'afficher, ruban au ras de la ligne, main qui hésite entre deux tampons (HIRED / FIRED), elle s'arrête à la porte et commence à se retourner, saut figé vers les portes du train qui se ferment, ballon qui arrive sur une main qui vient de s'arrêter, mère qui repart en courant pendant que le tapis redémarre, question posée au spectateur pendant que le problème recommence sur quelqu'un d'autre.

## Qualité : reproches du propriétaire sur la vidéo publiée
- Lumière : visages éclairés de face dès la première image. Le soleil doit passer au-dessus des toits, sinon toute la scène est à l'ombre et grise.
- Couleurs : `NeutralToneMapping` (ACES ternit), vignette légère.
- Fond : immeubles colorés et détaillés, jamais de blocs gris.
- Découper une ligne en plusieurs entrées (`7.2`, `7.4`...) quand un mot doit tomber pile sur une image : le calage est plus précis.
- Cadrage : garder de l'air autour des personnages pour voir le décor.
- Compression : la plus faible possible, sous 100 Mo (limite de GitHub). Rendu interne à 1,5 fois la taille (`?hq=1`).
- Comparer une image en pleine taille avec `i-steal-letters-to-make-it-rain.mp4` avant de publier. Si c'est moins beau, corriger d'abord.

- Quand la caméra regarde vers +z, les x positifs sont à gauche de l'image : vérifier le cadrage de l'ouverture.
- Derrière un comptoir, reculer la caméra (4 à 5 unités du héros) : plus près, les visages sont coupés. Vérifier qu'un doigt levé reste dans le cadre.

- Pour montrer le spectateur du doigt : bras gauche (à droite de l'image), rotation vers -1,3. L'autre bras sort du cadre en gros plan.

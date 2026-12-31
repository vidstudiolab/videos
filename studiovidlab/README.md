# Moteur 3D de la chaîne studiovidlab

À réutiliser pour chaque vidéo, au lieu de tout reconstruire. Ne concerne pas Gus.
Contenu : le code de `my-dad-told-the-whole-pool.mp4` (plongeoir qui monte, piscine). Le code de `my-teacher-is-picking-someone.mp4` (doigt géant de la prof, salle de classe) est dans l'historique git (commit 78d15b5). Le code de `i-hate-my-grandmas-meatloaf.mp4` (plat qui grossit, cuisine de mamie) est dans l'historique git (commit 0b123f4). Le code de `dont-blink.mp4` (concours de regard, yeux géants, maison neuve et cave) est dans l'historique git (commit 10b800d). Le code de `my-dad-thinks-im-asleep.mp4` (enfant porté qui devient lourd, quartier de maisons) est dans l'historique git (commit f421e70). Le code de `would-you-tell-him.mp4` (épinard qui pousse, mariage dans un jardin) est dans l'historique git (commit f5a8d38). Le code de `my-mom-left-me-in-the-checkout-line.mp4` (tapis roulant, supermarché) est dans l'historique git (commit 622f79c). Le code de `she-wasnt-waving-at-me.mp4` (main qui salue toute seule, plage, volley) est dans l'historique git (commit f5d014e). Le code de `my-bed-wont-let-go-of-me.mp4` (lit accroché au dos, village enneigé, gare) est dans l'historique git (commit 3657c13). Le code de `my-head-grows-when-i-show-off.mp4` (tête qui gonfle, restaurant) est dans l'historique git (commit 49c59e5). Le code de `i-hid-one-tiny-crack.mp4` (musée) est dans l'historique git (commit 6c508e3). Le code de `one-more-centimeter.mp4` (école, corde) est dans l'historique git (commit 8196dee). Le code de `three-dots-could-cost-me-my-best-friend.mp4` est dans l'historique git (commit 8e7a85d).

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
- `suburb.js` : quartier de maisons (`makeStreet2` : `.home` est la maison du héros, cachée quand la caméra regarde la rue depuis le perron), marches qui cassent (`makeSteps().brk`), voiture familiale (`makeCar` : `.door(k)`, `.q` pour la faire rebondir), dalles soulevées autour d'un trou (`makeCrater().set(x,z,ouverture,taille)`), chien (`makeDog().pose`), cône.
- `newhouse.js` : maison le jour du déménagement (`makeHouse` : salon en cartons, belle chambre à gauche, cave à droite ; `.door(0 à 1)` ouvre la cave, `.right` et `.front` sont les murs à cacher quand la caméra est derrière), carton-table, cave de nuit avec escalier et lit (`makeCellar`), oignon, chips, lampe.
- `grandma.js` : cuisine de mamie (`makeKitchen` : `.door(0 à 1)` ouvre sur le jardin, `.front`, `.left` et `.right` sont les murs à cacher quand la caméra est derrière), table et ses pieds (`.q`, `.legs`), pain de viande (`makeLoaf().at(x,y,z,taille ou [l,h,p],{w})`, `w` le fait trembler), plante qui fane (`.dead(0 à 1)`), chat (`.pose({walk,sit,suit,bored})`, `suit` = valise), sac à main (`.set(gonflé, ouvert, tremblement)`), marmite, assiette, fourchette, guéridon.
- `classroom.js` : salle de classe (`makeClassroom` : élèves tournés vers +z, tableau en z=+8, `.bd[0 à 2]` = textes du tableau, `.front`, `.back`, `.left`, `.right` = murs à cacher), bureau, chaise, livre (`makeBook(titre,couleur,{wrap:1})` = sous plastique), cupcake, plantes en pot, sac en papier pour la tête, bras élastique (`makeReach().set({from,tip,dir,s,via,curl})` : `tip` = bout du doigt, `s` = taille), main du spectateur (`makeHand`). L'index est décalé sur le côté du poing : ne pas le recentrer ni le montrer dressé seul vers le haut, on dirait un doigt d'honneur.
- `pool.js` : piscine municipale et ville vue du ciel (`makePool().anim(t)` : reflets de l'eau, `.city`), plongeoir (`makeTower().set(hauteur, flexion)` et `.at(z, flexion)` : hauteur de la planche sous les pieds), nuages (`makeSky`), avion avec grande fenêtre de pilote (`makePlane`), oiseau (`.fly(t)`), lunettes, téléphone, banderole.
- `shots.js` : les plans, séparés du reste. Après chaque modification, lancer `python3 build.py`, qui les recopie dans `main.js`. `sheet.sh sortie.jpg plan@avancement ...` : une seule planche de contrôle.
- `shots.js`, version actuelle : `bo` (garçon), `da` et `poolDad` (père debout, père dans l'eau), `crowd(t, 'cheer' | 'look' | 'shock')`, `brd(hauteur, flexion)` et `on(hauteur, z, flexion)`, `splash`, `ring` (ronds dans l'eau), `windmill` (bras qui moulinent), `speed` (traits de vitesse). Personnage en maillot : `swim`. Barbe : ne pas utiliser `beard`, qui cache la bouche, mais copier celle du père.
- `main.js`, version de « My Teacher » : `kid(i, mode, t)` et `all(t)` (10 élèves : cachés, `gasp`, `mad`, `sulk`, `laugh`), `tea` (prof, renvoie son épaule), `reach`, `plantMan`, `yhands` (mains du spectateur), `photo` (photo de classe). `Bo.legs` et le bras droit (`st`) sont remis à leur taille par `bo`.
- `lib.js`, `makeEyes(perso).set({r, gx, gy, lid, br, red, p, refl})` : yeux géants en 3D avec paupières (visage `e:'none'`). `refM.map` : image reflétée dans l'œil.
- `main.js`, version de « Meatloaf » : `bo` et `sit` (héros debout, assis à table), `up` (assis sur le plat géant), `gm` (mamie), `Gy` (mamie jeune), `big(k)` (taille du plat, de 0 à 1), `duo`, `stink` (odeur verte). Pour un personnage assis derrière une table, baisser les jambes (`legs.rotation.x=-.7`), sinon les pieds traversent la nappe.
- `main.js`, version de « Don't Blink » : `bo` (grand frère), `si` (petite sœur sur son carton), `Se` (salon), `Ca` (cave), `tear` (larmes), `SPL` (écran partagé : deuxième vue dessinée dans la moitié basse), `CY[plan]` (hauteur du sous-titre).
- `patch.sh` : remplace quelques images du rendu sans tout refaire.
- `pv.sh` : aperçu rapide de nombreux plans, réparti sur 3 navigateurs.
- `main.js`, version de « My Dad Thinks I'm Asleep » : `dd` (père), `lay` (garçon allongé dans les bras, enfant du torse du père), `free` (garçon debout), `Se` (décor, secousse de la voiture, trous). 4e et 5e réglages de `C` : inclinaison, puis recul de la caméra (1,3 par défaut). Versions passées : `suit` (costume et nœud papillon), `gu` (24 invités assis ou debout), `trail` (papier collé à la chaussure), `FLS` (flash blanc), `drops` (éclats ronds ou carrés), index levé du bras gauche (`pt:1`) pour montrer le spectateur. Versions passées : `fingers(perso, bras)` ajoute des doigts, `cakeIn` et `milkIn` posent un objet dans les mains, `flow(d)` fait défiler les articles ; lumières (`PR`, dont `snow` pour la neige), acteurs, éclats (`burst`, `puff`), étiquettes (`lab`), plans (`shot`), sous-titres.
- `lines.py` : texte et intonation. `tts.py` : voix Kokoro am_adam (`PIT=1.155`). `audio.py` : bruitages et musique, calés sur les mots.

## Commandes, depuis `studiovidlab/`
1. `bash setup.sh`
2. `venv/bin/python tts.py`, puis `venv/bin/python audio.py`
3. `node prev.js a.jpg 8101 1@.5 2@.8` : images de contrôle (plan@avancement). Faire tous les plans.
4. `bash go.sh sortie.mp4` en arrière-plan, puis copier la vidéo à la racine du dépôt.

## Ce qui change à chaque vidéo
Garder le style, la voix, les sous-titres et la qualité. Réécrire `lines.py`, les plans de `main.js` et les repères de `audio.py`. Changer le lieu, les personnages, les tenues et les couleurs : ne pas resservir la rue de Max et Sam, ni l'école de Leo et Rocco, ni le musée de Nico et de sa patronne, ni le restaurant du rendez-vous avec Ava, ni le village enneigé et la gare du frère et de la sœur, ni la plage et le volley, ni le supermarché, ni le mariage au bord du lac, ni le quartier de maisons avec l'allée trouée, ni la maison pleine de cartons et sa cave, ni la cuisine de mamie, ni la salle de classe bleue au doigt géant, ni la piscine au plongeoir.
Cliffhangers déjà utilisés : message sur le point de s'afficher, ruban au ras de la ligne, main qui hésite entre deux tampons (HIRED / FIRED), elle s'arrête à la porte et commence à se retourner, saut figé vers les portes du train qui se ferment, ballon qui arrive sur une main qui vient de s'arrêter, mère qui repart en courant pendant que le tapis redémarre, question posée au spectateur pendant que le problème recommence sur quelqu'un d'autre, garçon les bras levés et père qui se penche et ouvre la bouche pour répondre, écran partagé où les paupières des deux joueurs tombent en même temps, main posée sur le fermoir d'un sac qui cache la preuve, main du spectateur qui commence à se lever, père qui bascule du plongeoir au-dessus de son fils les bras ouverts.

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

- Bras levés : écart négatif (`[-2.95,-.3,-.05]`, ou `[-2.75,-.75,-.1]` pour des bras grands ouverts), sinon les mains passent devant le visage. Deux personnages l'un contre l'autre : reculer la caméra (1,45 à 1,6).
- Visage `e:'one'` : un œil fermé, un œil grand ouvert. `e:'wink'` : clin d'œil.
- Yeux géants : jamais deux paires collées vues de profil (ça se lit très mal). Les montrer de face, de trois quarts ou en écran partagé, avec la caméra à 4 unités au moins.

# Moteur 3D de la chaîne studiovidlab

À réutiliser pour chaque vidéo, au lieu de tout reconstruire. Ne concerne pas Gus.
Contenu : le code de `three-dots-could-cost-me-my-best-friend.mp4`, avec les réglages améliorés **après** sa publication (lumière, fond, cadrages, compression). Ces réglages ont été contrôlés sur des images fixes, mais le rendu complet a été annulé : regarder une planche d'images de la vidéo finie avant de publier.

## Fichiers
- `lib.js` : personnages cubiques (`makeChar`, `pose`), visages, bulles, outils.
- `city.js` : rue de ville (immeubles, boutiques, arbres, voitures, métro, gratte-ciel).
- `main.js` : lumières (`PR`), intérieurs, téléphone, plans (`shot`), sous-titres.
- `lines.py` : texte et intonation. `tts.py` : voix Kokoro am_adam (`PIT=1.155`). `audio.py` : bruitages et musique, calés sur les mots.

## Commandes, depuis `studiovidlab/`
1. `bash setup.sh`
2. `venv/bin/python tts.py`, puis `venv/bin/python audio.py`
3. `node prev.js a.jpg 8101 1@.5 2@.8` : images de contrôle (plan@avancement). Faire tous les plans.
4. `bash go.sh sortie.mp4` en arrière-plan, puis copier la vidéo à la racine du dépôt.

## Ce qui change à chaque vidéo
Garder le style, la voix, les sous-titres et la qualité. Réécrire `lines.py`, les plans de `main.js` et les repères de `audio.py`. Changer le lieu, les personnages, les tenues et les couleurs : ne pas resservir la même rue avec Max et Sam.

## Qualité : reproches du propriétaire sur la vidéo publiée
- Lumière : visages éclairés de face dès la première image. Le soleil doit passer au-dessus des toits, sinon toute la scène est à l'ombre et grise.
- Couleurs : `NeutralToneMapping` (ACES ternit), vignette légère.
- Fond : immeubles colorés et détaillés, jamais de blocs gris.
- Cadrage : garder de l'air autour des personnages pour voir le décor.
- Compression : la plus faible possible, sous 100 Mo (limite de GitHub). Rendu interne à 1,5 fois la taille (`?hq=1`).
- Comparer une image en pleine taille avec `i-steal-letters-to-make-it-rain.mp4` avant de publier. Si c'est moins beau, corriger d'abord.

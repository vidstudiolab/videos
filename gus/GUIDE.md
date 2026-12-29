# Gus: how to make an episode

Gus is a flat 2D character (blue-grey head, purple backward cap, orange tuft, yellow hoodie, noodle limbs) in real 3D sets. English Shorts, 60 to 85 s, 1080x1920, 30 fps. `episodes.json` holds the list, in chronological order.

## Story rules
- Hook (first sentence, 2 to 3 s): an everyday moment every viewer has lived ("You know when you walk in... and everybody stops talking?"). Never "This is Gus". Never "Remember that X".
- Gus must be relatable: he wants something simple (fit in, sleep, be left alone, not be late) and it goes wrong because of him.
- No teenager cliches (phone battery, sleeping in, failing gym...).
- An object is allowed, but not in every episode, and it is never announced. At least one episode in two has none.
- 4 to 6 real scientific or historical facts, each one causing something in the story. Check every fact online on a serious source. Say "probably" or "may" when it is debated. Never invent a fact; jokes must be obviously jokes.
- Something new every 4 to 6 seconds, 15 to 20 scenes. Humour from contrast: calm Gus, crazy world. "I'm fine" once at most, at the worst moment.
- A payoff at the end: a twist that changes the meaning of something seen earlier, then a last funny line.
- Do not repeat the structure, the gags or the ending of the previous three episodes. No copy of an existing video, film or character. Real historical people: only light, respectful, true facts. No gore, no real tragedy played for laughs.

## Voice
Kokoro `am_adam` only, pitched up (already set in `tts.py`), expressive. One line in `lines.py`:
`(shot, text, pause, speed, shift, range, end_bend, gain, {word: semitones})`. Excited: speed 1.05, shift 2.5, range 1.8. Ominous: speed .82, shift -2.5, range 1.3. Question: end_bend 2.5. Difficult names: add a phonetic replacement in `say()` in `tts.py`.

## Files of an episode: `epNN_name/`
- `lines.py`: script. `world.py`: changes to the base 3D world. `shots.js`: scenes. `fx.py`: sounds and music.
- Study `ep03_first_humans` first (land, crowd, night, museum), then `ep01_before_life` (sea, wave, volcano, 2D inserts). `ep02_dinosaurs/scenes_reference.js` has more scenes (chase, flight, close-ups); its base is `base/main.js`.
- Draw new characters and props in `char.js` (thick `#17171F` outline, flat colours, big round eyes for the others). Expressions of Gus: blase, fine, idea, dead, shock, panic, sad, sleep, soft, wink.
- Use `prop()`, `hab()`-like sprites, `tag()` for big texts (12 characters at most on a line), `OV` for 2D overlays, `wt(shot,'word')` to sync with a word.
- `mood.js`: light and sky presets; add one for the period if needed.

## Commands (from `gus/`)
1. `bash setup.sh`
2. `python3 tts.py EP` then `python3 gen.py EP`
3. `V=EP python3 prev.py x.jpg 1@.2 1@.9 2@.5 ...` (scene@progress), then LOOK at x.jpg. Do this for every scene.
4. `python3 audio.py EP`
5. Render in two processes: `V=EP python3 render.py 8201 1,2,3...` and `V=EP python3 render.py 8202 9,10...` (about 15 to 25 minutes in all; use the background and wait for the end)
6. `python3 join.py EP EP.mp4`, then LOOK at EP/sheet.jpg.

## Mistakes already made
- Head or legs cut by the sprite's canvas: Gus is about 410 units tall, so p*410 must stay under oy*1900. Lying down, use ox .93.
- Caption over the face: put the scene in `LOWCAP`.
- `wt(17,'one')` also matches "stone": choose a word that is unique, or give the index.
- Do not call a function `H` (it is the height), and do not reuse `w`, `st`, `r`, `tt`, `put` as variables in `fx.py`.
- Explosion particles too close to the camera fill the screen: scale .45.
- The first frame must already be interesting: no fade, no empty set.

## The four requirements of every script
Original (nobody has seen this idea), captivating (hook, open question, surprise every 4 to 6 s, twist), serious (4 to 6 exact facts with a reliable source, saved in `facts.md`), funny (the humour comes from Gus, never bends a fact). If one is missing, rewrite.

## Publishing with Zernio: the title bug (seen on 2026-12-29)
`posts_create` ignored `title`: YouTube used the first line of `content` as the title. `content` must stay the description alone ("What if..."), so:
1. `posts_create`, scheduled, with title and content.
2. Right after, `call_tool` -> `posts_update_post` with post_id and platforms = [{"platform": "youtube", "accountId": "6b33ac6c8f2b17783331d4aa", "platformSpecificData": {"title": "THE TITLE", "visibility": "public"}}]. Check with posts_get that the post is still scheduled at the same time. (Taken from the Zernio docs, not yet tried on a real post.)
3. Once it is published (check at 22:15), look at the real title and description. If one is wrong, fix it with `posts_update_post_metadata` (post_id, platform youtube, account_id, title, description): this one was tried and works, only on a published Short. Never publish again to fix a text.
"Published" in Zernio can come a few minutes before the Short shows on the channel page.

## Description rule (asked by the owner)
1. ONE question in English that starts with "What if" and gives the situation Gus is in, seen from the viewer's side ("What if you woke up in the middle of the dinosaurs, 66 million years ago?"). It does not reveal the ending.
2. An empty line.
3. Exactly 5 hashtags, in this order (YouTube can show the first three by the title): `#whatif #timetravel #ERA #history #shorts`
   - `#ERA` = the simplest popular word for the episode (#dinosaurs, #iceage, #egypt, #vikings, #pirates...). Open youtube.com/hashtag/WORD or search the web to check that it is used and that its videos are on the same subject. Change it at each episode.
   - Use #science in place of #history when the episode is mostly science.
Nothing else. No hashtag unrelated to the video (YouTube can remove the video), no #viral or #fyp.
Once 10 Shorts are online, compare the views and adjust the 4th hashtag if the data shows a clear difference.

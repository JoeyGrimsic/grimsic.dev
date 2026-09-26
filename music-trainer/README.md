# Music Trainer — theory & composition through the masters

A self-contained website that teaches music theory and composition with a synchronized
sheet-music player. Every lesson pairs a concept with a short excerpt from a landmark,
public-domain work. Press play and the notation lights up note by note while a piano
keyboard shows the sounding pitches in orange and the tones of the current chord in blue;
a chord rail under the score and a current-chord readout name the harmony as it changes,
and bar-by-bar listening guides jump straight to the moment being discussed.

## Run it

No build step and no dependencies to install. Double-click **`start.cmd`** (Windows) or run
**`./start.sh`** (macOS / Linux): it starts a small local server and opens the site in your
browser at <http://localhost:8123/>. Press Ctrl+C in the window to stop it.

Equivalent commands:

```bash
npm start                       # same thing (node scripts/serve.js)
node scripts/serve.js --port 9000 --no-open   # choose a port, don't open a browser
python -m http.server 8123      # any static server works too
```

(Opening `index.html` directly from disk also works in most browsers, because everything is
bundled locally.)

Playback uses the Web Audio API with a small built-in piano-style synthesizer, so no
sound fonts or network access are required. The Google Fonts link is optional
progressive enhancement; the site falls back to system fonts offline.

## What is inside

| Module | Lessons | Listening examples |
|---|---|---|
| I · Foundations | Scales & melody · Rhythm & motif · Intervals · Triads & progressions | Beethoven *Ode to Joy* · Beethoven *Symphony No. 5* · *Greensleeves* · Pachelbel *Canon in D* |
| II · Harmony in practice | Voice leading & arpeggios · Cadences & form · Minor keys · Texture | Bach *Prelude in C* (complete) · Petzold *Menuet in G* (complete) · Beethoven *Für Elise* · Mozart *K. 545* · Beethoven *Moonlight* |
| III · Colour and style | Modes & pentatonic · Chromatic voice leading · Seventh chords · Syncopation | *Scarborough Fair* · *Amazing Grace* · Chopin *Prelude Op. 28 No. 4* · Satie *Gymnopédie No. 1* · Joplin *The Entertainer* |
| IV · Composing | Counterpoint & imitation · Composing a piece | Bach *Invention No. 1* · an original worked example |

Each lesson has explanatory text, playable theory figures, one or two annotated excerpts
("why this piece", "listen for", "the technique on display"), a composer's toolkit and an
exercise. Two interactive labs (interval lab, chord lab) let you build and name intervals
and chords on a clickable keyboard. A **Quick reference** page collects the tables.

## Chord display

Every excerpt carries chord symbols in its ABC (`"Am"`, `"G7/B"`, `"D (Neapolitan)"`). The
player reads them back out of the rendered score and shows them three ways: a clickable
chord rail under the notation (one chip per symbol, grouped by bar), a current-chord readout
with the chord's notes, and a second colour on the piano keyboard marking the chord tones in a
close voicing around middle C, underneath the orange keys that show what is actually sounding.
Text in parentheses is shown as a comment instead of a chord (`"(chromatic slide)"`), so a
passage can be labelled without pretending it has a name. `js/chords.js` does the parsing.

## Music sources and accuracy

All excerpts are public-domain compositions. They are stored as ABC notation in
`js/lessons/*.js` and were transcribed from published editions:

* Pachelbel, Bach (BWV 772, BWV 846), Petzold (BWV Anh. 114), Beethoven (Op. 27/2, WoO 59),
  Mozart (K. 545), Chopin (Op. 28/4), Satie, Joplin, and the hymn tune *New Britain* were
  checked against the LilyPond sources published by the [Mutopia Project](https://www.mutopiaproject.org/)
  (public domain / CC).
* *Scarborough Fair* follows the setting on [The Session](https://thesession.org/tunes/7522).
* *Ode to Joy*, the opening of Beethoven's Fifth and *Greensleeves* are standard,
  widely printed texts.
* "Study in G" (lesson 4.2) is an original piece written for the course.

Illustrative figures (scales, intervals, cadences, accompaniment patterns and the
"what you can do with the cell" demonstration in lesson 1.2) are written for the lessons
and are labelled as such.

## MIDI

`midi/` contains a standard MIDI file for every excerpt, generated from the ABC with

```bash
node scripts/build-midi.js
```

The same conversion runs in the browser behind every "Download MIDI" button, so the site
does not depend on the pre-built files. `node scripts/check-abc.js` re-parses every
snippet and reports notation warnings.

## Layout

```
index.html            page shell
css/style.css         theme (light/dark), layout, player, labs
js/core.js            namespace + lesson registry
js/synth.js           Web Audio piano-style synthesizer
js/keyboard.js        SVG piano keyboard (display + interactive), sounding and chord layers
js/chords.js          chord-symbol parser: name → pitch classes, voicing, spelled notes
js/player.js          ScorePlayer: abcjs rendering, timing, cursor, chord rail/readout, transport, MIDI export
js/app.js             router, sidebar, lesson renderer, reference, labs
js/lessons/*.js       lesson content and ABC transcriptions (one file per module)
vendor/abcjs-basic-min.js   abcjs 6 (MIT) — engraving, timing and MIDI generation
scripts/              Node helpers: build-midi.js, check-abc.js
midi/                 generated MIDI excerpts
```

Progress ("mark lesson as complete") and the theme choice are kept in `localStorage` only.

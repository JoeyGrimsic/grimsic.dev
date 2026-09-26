/* Module 4 — Composing */
MT.registerModule({
  id: 'composing',
  title: 'Module IV · Composing',
  blurb: 'Two voices in conversation, and then the whole process: from a one-bar idea to a finished sixteen-bar piece.',
  lessons: [

    /* ------------------------------------------------------------------ */
    {
      id: 'counterpoint-and-imitation',
      title: 'Counterpoint and imitation',
      subtitle: 'Two melodies at once, each making sense alone and together — Bach’s Invention No. 1.',
      minutes: 20,
      summary: 'Independent voices, imitation at the octave and fifth, inversion, and a sequence that modulates.',
      blocks: [
        { type: 'text', html:
          '<h2>Melody against melody</h2>' +
          '<p>Everything so far has been <em>a melody with an accompaniment</em>. <strong>Counterpoint</strong> is different: two (or more) melodies, each a good tune on its own, that also form good harmony together. The classic way to build it is <strong>imitation</strong> — one voice states an idea, the other repeats it a moment later while the first moves on to something that fits against it. Pachelbel’s canon (Lesson 4) is imitation at its strictest. Bach’s two-part Inventions are its freest and most instructive form: he wrote them, he said, so that students would learn “to play cleanly in two voices” and “above all to acquire a cantabile style” — and to get “a strong foretaste of composition”.</p>' +
          '<p>The rules of thumb: voices should move mostly in <em>contrary</em> or <em>oblique</em> motion (one goes up while the other goes down or stays); avoid two voices moving in parallel fifths or octaves, which makes them collapse into one; and put dissonances on weak beats, between chord tones, so they pass.</p>'
        },
        { type: 'excerpt',
          id: 'bach-invention-1',
          title: 'Invention No. 1 in C major',
          composer: 'Johann Sebastian Bach',
          work: 'Two-part Inventions, BWV 772 — bars 1–7',
          year: '1723',
          pedal: 0.35,
          why: '<p>A seven-note subject — C D E F D E C, then a leap — is all the material there is. Bach passes it between the hands, turns it upside down, runs it in sequence, and within seven bars has modulated from C major to G major, all with two voices that never stop being melodies. If you want to know what “developing an idea” means in practice, this is the demonstration: the subject appears eleven times in these seven bars, and never twice the same way.</p>',
          note: 'The subject is marked where it enters. Bars 3–4 use the subject upside down (inverted) in the right hand while the left hand plays the second half of the subject in longer notes.',
          abc:
'X:1\nT:Invention No. 1 in C major, BWV 772\nC:Johann Sebastian Bach\nM:4/4\nL:1/16\nQ:1/4=84\nK:C\n%%score {RH | LH}\nV:RH clef=treble\nV:LH clef=bass\n[V:RH] "^subject"z "C"CDEF DEC G2c2 B2c2 | "G""^subject on G (the dominant)"dGAB cABG "G7"d2g2 f2g2 | "C""^inverted subject, in sequence"eagf egfa gfed cedf | "C"edcB "D7/F#"acbd "Am"cbag "D7/C"^Fagb |\n[V:LH] z8 "^imitation, an octave lower"z C,D,E,F, D,E,C, | G,2G,,2 z4 "^imitation on G"z G,A,B, CA,B,G, | C2B,2 C2D2 E2G,2 A,2B,2 | C2E,2 ^F,2G,2 A,2B,2 C4- |\n[V:RH] "G"A2D2 c3d BAG^F EGFA | "Em"GBAc "G"Bdce dB/2c/2dg "G/D"B2 "D"AG | "G""^cadence in G major"G2z2 z4 "^subject"z GAB cABG |]\n[V:LH] "^subject in the bass"CD,E,^F, G,E,F,D, G,2B,,2 C,2D,2 | E,2^F,2G,2E,2 B,,3C, D,2D,,2 | zG,A,B, CA,B,G, "^answer in G"D2G2 ^F2G2 |]\n',
          listen: [
            { bar: 1, label: 'Subject and imitation', text: 'The right hand states the subject: four notes up the scale, a turn back, then a leap up to G and a turn around C. Half a bar later the left hand plays exactly the same thing an octave lower while the right hand adds a countermelody. Imitation at the octave.' },
            { bar: 2, label: 'Imitation at the fifth', text: 'Now the subject starts on G — the dominant — in the right hand, and the left hand answers, again half a bar behind. The music has already begun to lean toward G major.' },
            { bar: 3, label: 'Inversion', text: 'The right hand turns the subject upside down: instead of rising four steps it falls (E–A–G–F… hear the shape). Bach then repeats the inverted figure a step lower each half bar — a sequence — while the left hand plays the subject’s leap figure in slow eighth notes underneath.' },
            { bar: 5, label: 'The subject in the bass', text: 'The left hand takes the original subject (C–D–E–F♯…) — with an F♯, because the music is moving to G major — while the right hand plays a new countermelody built from the subject’s own leap and turn.' },
            { bar: 7, label: 'Arrival in G, and off again', text: 'A cadence in G major, the dominant key: the first goal of the piece. Bach doesn’t stop for breath — the right hand immediately starts the subject on G, and the left hand answers on D. The whole first section was a single journey from C to G.' }
          ],
          technique: [
            '<strong>Imitation</strong> at the octave (bar 1) and at the fifth (bar 2), one voice entering half a bar after the other.',
            '<strong>Inversion</strong> — the subject played upside down (bar 3), keeping its rhythm and shape.',
            '<strong>Sequence</strong> — the inverted figure repeated a step lower each time (bars 3–4).',
            '<strong>Invertible counterpoint</strong> — the subject works equally well in the top or the bottom voice.',
            '<strong>Modulation by sequence</strong> — the F♯ arrives inside a repeating pattern, so the move to G major sounds inevitable.',
            '<strong>Contrary motion</strong> — when one hand rises the other tends to fall, keeping the two voices independent.'
          ]
        },
        { type: 'figure', caption: '<strong>Figure 1.</strong> The subject alone, then its inversion, then in augmentation (twice as slow). These are the three basic transformations of a contrapuntal idea; Bach uses the first two in the excerpt above.', abc:
'X:1\nM:4/4\nL:1/16\nQ:1/4=84\nK:C\n"^subject"z CDEF DEC G2c2 B2c2 | "^inversion"z cBAG BAc F2C2 D2C2 | "^augmentation"z2 C2D2E2F2 D2E2C2 G4 | c4 B4 c8 |]\n'
        },
        { type: 'callout', kind: 'tip', title: 'Testing counterpoint', html:
          '<p>Play each voice on its own. If either one is boring, the counterpoint is not finished — an accompaniment can be dull, a contrapuntal voice cannot. Then play them together and listen for the places where both voices move the same way at the same time: those are the moments that need rewriting.</p>'
        },
        { type: 'toolkit', items: [
          'Write a <strong>one-bar subject</strong> with a clear shape: a scale fragment plus a leap.',
          'Have a second voice <strong>imitate</strong> it half a bar or a bar later, at the octave or the fifth.',
          'While the second voice imitates, give the first a <strong>countermelody</strong> in contrary motion, using the subject’s leftover notes.',
          '<strong>Invert</strong> the subject (up becomes down) and run it in a <strong>sequence</strong> to travel to a new key.',
          'Check for <strong>parallel fifths and octaves</strong> and fix them by moving one voice the other way.',
          'Aim for a cadence in the <strong>dominant</strong> key at the end of the first section, exactly as Bach does.'
        ] },
        { type: 'exercise', html:
          '<p>Write a one-bar subject in C in sixteenth notes (start with a rest, like Bach). Put it in the right hand in bar 1 and in the left hand an octave lower in bar 2; while the left hand plays it, give the right hand a countermelody that moves the opposite way. Then write bar 3 with the subject inverted. Three bars of real counterpoint is a genuine achievement — Bach’s students took months.</p>'
        }
      ]
    },

    /* ------------------------------------------------------------------ */
    {
      id: 'composing-a-piece',
      title: 'Composing a piece: from motif to form',
      subtitle: 'The whole course in one worked example — a sixteen-bar minuet built step by step from the techniques of the masters.',
      minutes: 25,
      summary: 'A method for writing a complete short piece: motif, phrase, period, contrasting section, return, accompaniment and polish.',
      blocks: [
        { type: 'text', html:
          '<h2>The shapes music takes</h2>' +
          '<p>You now have all the tools. Before using them, a map of the shapes they usually build:</p>' +
          '<table><tr><th>Form</th><th>Shape</th><th>Heard in</th></tr>' +
          '<tr><td>Period</td><td>question + answer (4 + 4 bars)</td><td>Ode to Joy (1.1), Menuet (2.2)</td></tr>' +
          '<tr><td>Binary</td><td>||: A :||: B :|| — away, then home</td><td>Menuet in G (2.2)</td></tr>' +
          '<tr><td>Rondo</td><td>A B A C A — a refrain that keeps returning</td><td>Für Elise (2.3)</td></tr>' +
          '<tr><td>Ground bass / variations</td><td>a loop with ever-changing surface</td><td>Canon in D (1.4)</td></tr>' +
          '<tr><td>Through-composed with a motif</td><td>one cell developed continuously</td><td>Symphony No. 5 (1.2), Invention (4.1)</td></tr>' +
          '<tr><td>Strain form</td><td>16-bar sections in sequence (AABBACC…)</td><td>The Entertainer (3.4)</td></tr></table>' +
          '<p>Every one of them is built from the same bricks: a motif, a phrase, a cadence, a contrast, a return. Here is the process, applied in real time to a piece written for this lesson.</p>' +

          '<h2>Step 1 — Decide the frame</h2>' +
          '<p>Key: G major (bright, easy to play). Meter: 3/4 (a minuet, so the Menuet in G is our model). Form: rounded binary, two eight-bar halves, each repeated. Tempo: moderate. Texture: melody over a waltz-style bass (root, then two chord hits) — a plain accompaniment so the phrases stay audible. Deciding these first removes most of the blank-page terror.</p>' +

          '<h2>Step 2 — Write the motif</h2>' +
          '<p>One bar, memorable rhythm first: quarter – eighth – eighth – quarter. Then pitches from the tonic chord with one step: <strong>B – D – B – G</strong>. It leaps, turns, and settles; it outlines G major; it can be transposed to any chord. That is all a motif needs.</p>' +

          '<h2>Step 3 — Grow a phrase</h2>' +
          '<p>Bar 2 repeats the motif a step lower over D7 (a <em>sequence</em>, as in Beethoven’s Fifth). Bar 3 breaks the pattern with a rising arpeggio to the phrase’s high point, G. Bar 4 falls to F♯ over a D chord: a <em>half cadence</em>. Four bars: statement, sequence, climb, question.</p>' +

          '<h2>Step 4 — Answer it</h2>' +
          '<p>Bars 5–8 begin exactly like 1–4 (the ear loves recognition) but the sequence now goes <em>up</em> to C, the D7 in bar 7 is approached from above, and the melody lands on the tonic G for a <em>perfect authentic cadence</em>. Eight bars, one period, first half done.</p>' +

          '<h2>Step 5 — Go somewhere, then come home</h2>' +
          '<p>The second half moves the motif to D major, the dominant key (with C♯, exactly as the Menuet does), for four bars ending on A7. Then a sequence walks it back through E minor and A minor — the chords of G major again — to D7 and a final cadence on G. Away, then home: rounded binary.</p>' +

          '<h2>Step 6 — Accompany and polish</h2>' +
          '<p>The waltz bass follows the chord of each bar: root on beat one, the chord’s upper notes on beats two and three (Lesson 8). Repeats are added, the cadence bars get a fuller bass, and the final chord gets its root in the bass. Listen:</p>'
        },
        { type: 'excerpt',
          id: 'study-in-g',
          title: 'Study in G (worked example)',
          composer: 'Music Trainer',
          work: 'An original sixteen-bar minuet written for this lesson',
          year: '2026',
          pedal: 0.4,
          why: '<p>Not a masterpiece — deliberately. This is what the process produces when you follow it plainly: a motif, a sequence, a half cadence, an answer, a trip to the dominant and a return. Every bar can be traced to a lesson in this course. Your version should sound better; use the toolkits.</p>',
          note: 'Annotations mark each step of the plan. Follow the chord symbols and the chord display while it plays to hear how each step lands.',
          abc:
'X:1\nT:Study in G\nC:Music Trainer\nM:3/4\nL:1/8\nQ:1/4=126\nK:G\n%%score {RH | LH}\nV:RH clef=treble\nV:LH clef=bass\n[V:RH] |: "^a: the motif""G"B2 d B G2 | "^sequence, a step down""D7"A2 c A F2 | "^climb to the high point""G"G2 B d g2 | "^half cadence""D"a2 f2 z2 |\n[V:LH] |: G,2 [B,D]2 [B,D]2 | D,2 [F,C]2 [F,C]2 | G,2 [B,D]2 [B,D]2 | D,2 [F,A,]2 [F,A,]2 |\n[V:RH] "^a\': the answer""G"B2 d B G2 | "^sequence, a step up""C"c2 e c G2 | "D7"d2 c A F2 | "^perfect authentic cadence""G"G6 :|\n[V:LH] G,2 [B,D]2 [B,D]2 | C,2 [E,G,]2 [E,G,]2 | D,2 [F,C]2 [F,C]2 | G,2 [B,D]2 G,,2 :|\n[V:RH] |: "^b: the motif in the dominant key""D"d2 f d A2 | "A7"^c2 e c G2 | "D"A2 d f a2 | "^half cadence in D""A7"g2 e ^c A2 |\n[V:LH] |: D,2 [F,A,]2 [F,A,]2 | A,,2 [^C,E,]2 [C,E,]2 | D,2 [F,A,]2 [F,A,]2 | A,,2 [^C,G,]2 [C,G,]2 |\n[V:RH] "^sequence home""Em"e2 g e B2 | "Am"c2 e c A2 | "D7"d2 c A F2 | "^final cadence""G"G6 :|\n[V:LH] E,2 [G,B,]2 [G,B,]2 | A,,2 [C,E,]2 [C,E,]2 | D,2 [F,C]2 [F,C]2 | G,2 [B,D]2 G,,2 :|\n',
          listen: [
            { bar: 1, label: 'The motif', text: 'B–D–B–G: quarter, two eighths, quarter. Everything else in the piece is this bar transformed.' },
            { bar: 2, label: 'Sequence', text: 'The same shape on the notes of D7, a step lower. Rhythm identical, so the ear hears “again, but different”.' },
            { bar: 4, label: 'Half cadence', text: 'A–F♯ over D major and a rest. The question mark at the end of the first phrase.' },
            { bar: 8, label: 'Perfect authentic cadence', text: 'D7 to G with G in the melody. The first half closes and repeats.' },
            { bar: 9, label: 'The dominant key', text: 'The motif on D–F♯–D–A over D major, then C♯ appears: we are in D major for four bars.' },
            { bar: 13, label: 'The walk home', text: 'E minor, A minor, D7, G: the motif on each chord in turn, a chain of falling fifths that lands on the tonic.' }
          ],
          technique: [
            'Motif (1.2) → sequence (1.2, 2.4) → phrase with a single high point (1.1).',
            'Period: half cadence then authentic cadence (2.2).',
            'Chords as roles: tonic, pre-dominant, dominant (1.4); D7 as the dominant seventh (2.1).',
            'Modulation to the dominant with one accidental (2.2); return by a circle of fifths (2.4).',
            'Waltz-bass accompaniment following each chord (2.4).'
          ]
        },
        { type: 'callout', kind: 'try', title: 'Make it yours', html:
          '<p>Copy the Study in G into any notation app (the ABC source is under the player), or read it at the piano, and try, one at a time: (1) change the motif’s rhythm to eighth–eighth–quarter–quarter; (2) replace the waltz bass with an Alberti pattern; (3) put a Neapolitan chord (A♭ major) in bar 15; (4) add a seventh to every chord; (5) syncopate the melody by tying the last eighth of each bar into the next. Each change is one lesson applied. Notice which ones improve it and which ones fight the style — that judgement is composition.</p>'
        },
        { type: 'toolkit', items: [
          '<strong>Frame first</strong>: key, meter, form, tempo, texture. Then you are filling boxes, not staring at a page.',
          '<strong>Motif</strong>: one bar, rhythm before pitch, from the tonic chord plus a step.',
          '<strong>Phrase</strong>: motif, sequence, contrast, cadence — four bars.',
          '<strong>Period</strong>: repeat the phrase; change its ending from a half to an authentic cadence.',
          '<strong>Contrast</strong>: the same motif in the dominant (or relative) key; then a sequence back.',
          '<strong>Accompany</strong> with one pattern applied to every chord; thin it at cadences.',
          '<strong>Polish</strong>: dynamics, a held final chord, repeats — and play it back with the tempo slider at 80% to catch clumsy voice leading.'
        ] },
        { type: 'exercise', html:
          '<p>Write your own sixteen-bar piece following the six steps, in a different key and meter (try D major in 4/4, or A minor in 6/8). Keep a copy of each step — the motif alone, then the phrase, then the period, then the whole thing. When it is done, go back to Lesson 1.1 and listen to Ode to Joy again: you will hear it differently now.</p>'
        }
      ]
    }
  ]
});

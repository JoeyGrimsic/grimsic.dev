/* Module 1 — Foundations */
MT.registerModule({
  id: 'foundations',
  title: 'Module I · Foundations',
  blurb: 'Scales, rhythm, intervals and chords — the four raw materials of every piece of music, each heard in a masterpiece that puts it centre stage.',
  lessons: [

    /* ------------------------------------------------------------------ */
    {
      id: 'scales-and-melody',
      title: 'Scales and melody',
      subtitle: 'How a seven-note ladder becomes a tune the whole world can sing — Beethoven’s “Ode to Joy”.',
      minutes: 15,
      summary: 'The major scale, scale degrees, stepwise melody and four-bar phrases.',
      blocks: [
        { type: 'text', html:
          '<h2>The scale is the alphabet</h2>' +
          '<p>Almost every melody you know is built from a <strong>scale</strong>: a fixed ladder of seven notes that repeats every octave. The most common ladder in Western music is the <strong>major scale</strong>. Its rungs are not evenly spaced — the pattern of <em>whole steps</em> (W, two piano keys apart) and <em>half steps</em> (H, adjacent keys) is what gives it its bright, settled character:</p>' +
          '<p style="font-family:var(--font-mono)">W &nbsp;W &nbsp;H &nbsp;W &nbsp;W &nbsp;W &nbsp;H</p>' +
          '<p>Start that pattern on D and you get D major: D E F♯ G A B C♯ D. The two sharps are written once, at the start of every line, as the <strong>key signature</strong>. Each note of the scale has a number — its <strong>scale degree</strong> — and a job:</p>' +
          '<table><tr><th>Degree</th><th>Name</th><th>In D major</th><th>Feeling</th></tr>' +
          '<tr><td>1</td><td>tonic</td><td>D</td><td>home; where phrases want to end</td></tr>' +
          '<tr><td>2</td><td>supertonic</td><td>E</td><td>leans down to 1</td></tr>' +
          '<tr><td>3</td><td>mediant</td><td>F♯</td><td>the “major” colour</td></tr>' +
          '<tr><td>4</td><td>subdominant</td><td>G</td><td>leans down to 3</td></tr>' +
          '<tr><td>5</td><td>dominant</td><td>A</td><td>second-strongest; the “question” note</td></tr>' +
          '<tr><td>6</td><td>submediant</td><td>B</td><td>soft, sometimes wistful</td></tr>' +
          '<tr><td>7</td><td>leading tone</td><td>C♯</td><td>pulls strongly up to 1</td></tr></table>'
        },
        { type: 'figure', caption: '<strong>Figure 1.</strong> The D major scale, with scale-degree numbers below and the size of each step marked above (W = whole step, H = half step). Play it and watch the keyboard: the half steps are the places where no black key sits between two white keys.', abc:
'X:1\nT:D major scale\nM:4/4\nL:1/4\nQ:1/4=100\nK:D\n"^W"D "^W"E "^H"F "^W"G | "^W"A "^W"B "^H"c d |]\nw: 1 2 3 4 5 6 7 8\nw: do re mi fa sol la ti do\n'
        },
        { type: 'text', html:
          '<h2>Melody: a path through the scale</h2>' +
          '<p>A melody is a journey along the ladder. Two things describe the journey: <strong>motion</strong> (do you move by <em>step</em> to the neighbouring rung, or <em>leap</em> over several?) and <strong>contour</strong> (the shape of ups and downs). Stepwise motion sounds smooth and singable; leaps add energy and need “paying back”, usually by stepping in the opposite direction afterwards.</p>' +
          '<p>Melodies also breathe. They fall into <strong>phrases</strong> — musical sentences, most often four bars long — and phrases pair up as <em>question</em> and <em>answer</em>: the first ends somewhere open (typically on degree 2 or 5), the second comes home to degree 1.</p>'
        },
        { type: 'excerpt',
          id: 'ode-to-joy',
          title: 'Ode to Joy',
          composer: 'Ludwig van Beethoven',
          work: 'Symphony No. 9 in D minor, Op. 125 — finale, main theme',
          year: '1824',
          pedal: 0.35,
          why: '<p>It is probably the most widely known melody on earth, and it is built from nothing but the D major scale: no sharps or flats outside the key, and every note but a handful moves by step. Beethoven wrote it this way on purpose — a tune “for all people” had to be singable by anyone. That makes it the perfect first specimen: everything a melody needs, and nothing it doesn’t.</p>',
          note: 'The theme as it first appears, played by the cellos and basses (shown here in the treble clef, two octaves higher). Scale-degree numbers are printed under the notes.',
          abc:
'X:1\nT:Ode to Joy\nC:Ludwig van Beethoven\nM:4/4\nL:1/4\nQ:1/4=126\nK:D\n"D"F F G A | "A7"A G "D"F E | "D"D D E F | "A"F3/2 E/2 E2 |\nw: 3 3 4 5 5 4 3 2 1 1 2 3 3 2 2\n"D"F F G A | "A7"A G "D"F E | "D"D D E F | "A"E3/2 D/2 "D"D2 |\nw: 3 3 4 5 5 4 3 2 1 1 2 3 2 1 1\n"A"E E "D"F D | "A7"E F/2G/2 "D"F D | "A7"E F/2G/2 "D"F "A"E | "D"D E "A"A, "D"F- |\nw: 2 2 3 1 2 3 4 3 1 2 3 4 3 2 1 2 5 3\n"D"F F G A | "A7"A G "D"F E | "D"D D E F | "A"E3/2 D/2 "D"D2 |]\nw: * 3 4 5 5 4 3 2 1 1 2 3 2 1 1\n',
          listen: [
            { bar: 1, label: 'Steps only', text: 'The first phrase climbs 3–3–4–5 and falls back 5–4–3–2. Nothing larger than a whole step. Watch the keyboard: the lit key just slides to its neighbour each time.' },
            { bar: 4, label: 'The question: ending on 2', text: 'Phrase one stops on E, the supertonic, with a dotted rhythm that leans forward. It is a comma, not a full stop — your ear expects more.' },
            { bar: 8, label: 'The answer: home on 1', text: 'The same phrase again, but the ending is bent down to D, the tonic. Question and answer together make an eight-bar <em>period</em>.' },
            { bar: 9, label: 'Contrast: repeated notes and a leap', text: 'The middle section changes character: repeated Es, quicker eighth notes, and finally the tune’s only real leap, down to the low A — the dominant — which sets up the return.' },
            { bar: 12, label: 'The famous early entry', text: 'The last phrase starts one beat early, on the fourth beat of bar 12, tied across the bar line. This little syncopation stops the return from sounding square — a tiny rhythmic surprise inside a perfectly simple tune.' }
          ],
          technique: [
            '<strong>Diatonic melody</strong> — every note belongs to the key. No chromatic colouring at all.',
            '<strong>Conjunct (stepwise) motion</strong> with one purposeful leap, saved for the moment of greatest tension.',
            '<strong>Period form (a a′ b a′)</strong> — four four-bar phrases; the first pair is a question and answer, the third is contrasting, the fourth is the answer again.',
            '<strong>Scale-degree logic</strong> — phrase endings on 2 (open) and 1 (closed) tell the listener where they are.',
            '<strong>Rhythmic economy</strong> — almost all quarter notes, so the single dotted figure and the tied early entry carry real weight.'
          ]
        },
        { type: 'callout', kind: 'why', title: 'Why simplicity is a choice', html:
          '<p>Beethoven sketched this melody for more than a decade, filling pages with versions that had more leaps and fancier rhythms — and threw them all away. The version he kept can be sung by a child, which is exactly why he could then build twenty minutes of variations, fugue and chorus on top of it. Simple material is not the opposite of great composition; it is its raw fuel.</p>'
        },
        { type: 'toolkit', items: [
          'Pick a key and write <strong>only its seven notes</strong> at first. Restriction breeds melody.',
          'Think in <strong>four-bar phrases</strong>. Write phrase one; then write phrase two as the same idea with a different ending.',
          'End the first phrase on degree <strong>2 or 5</strong> (open) and the second on <strong>1</strong> (closed).',
          'Move mostly by <strong>step</strong>. Spend leaps carefully — one leap per phrase, then step back the other way.',
          'Give each phrase a single <strong>high point</strong>, and don’t hit it twice.',
          'Repeat with a change (a → a′). Exact repetition bores; total novelty confuses.'
        ] },
        { type: 'exercise', html:
          '<p>At a piano, on paper or in any notation app, write an eight-bar melody in G major using only the notes of the G major scale, in quarter notes and half notes. Phrase one (bars 1–4) must end on A or D; phrase two must end on G. Use at most one leap per phrase. Play it back and mark where <em>your</em> high point is — then try moving it to bar 3 or bar 6 and hear how the balance changes.</p>'
        }
      ]
    },

    /* ------------------------------------------------------------------ */
    {
      id: 'rhythm-and-motif',
      title: 'Rhythm, meter and the motif',
      subtitle: 'Four notes that launched a symphony — Beethoven’s Fifth and the art of the tiny idea.',
      minutes: 15,
      summary: 'Note values, meter, the upbeat, and how a short rhythmic cell can drive a whole movement.',
      blocks: [
        { type: 'text', html:
          '<h2>Time is measured in beats</h2>' +
          '<p>Rhythm is organised around a steady pulse, the <strong>beat</strong>. Beats group into <strong>bars</strong> (measures), and the <strong>time signature</strong> tells you how: 4/4 means four beats per bar and a quarter note gets one beat; 3/4 gives a waltz-like three; 2/4 a march-like two; 6/8 two big beats that each divide into three. The first beat of a bar — the <em>downbeat</em> — carries a natural accent.</p>' +
          '<p>Note values are simple fractions of each other. A whole note lasts four beats in 4/4, a half note two, a quarter one, an eighth half a beat. A dot adds half the note’s value again; a <em>rest</em> is silence of the same length. Silence is not nothing: a rest on the downbeat is one of the most dramatic gestures in music, as you are about to hear.</p>'
        },
        { type: 'figure', caption: '<strong>Figure 1.</strong> Note values in 4/4. Each bar lasts the same time: the notes just divide it differently. Count “1 2 3 4” along with the cursor.', abc:
'X:1\nM:4/4\nL:1/4\nQ:1/4=96\nK:C\n"^whole"C4 | "^half"C2 C2 | "^quarter"C C C C | "^eighths"C/2C/2C/2C/2 C/2C/2C/2C/2 | "^dotted quarter + eighth"C3/2 C/2 C3/2 C/2 | "^quarter rest"z C z C |]\n'
        },
        { type: 'text', html:
          '<h2>The motif: music’s smallest idea</h2>' +
          '<p>A <strong>motif</strong> is a short, recognisable cell — often just a rhythm with a rough shape — that a composer repeats, transposes, stretches and flips until it grows into a piece. It is the opposite strategy from the long singing melody of Lesson 1, and equally powerful. The most famous motif in music is four notes long.</p>'
        },
        { type: 'excerpt',
          id: 'beethoven-5-opening',
          title: 'Symphony No. 5, opening',
          composer: 'Ludwig van Beethoven',
          work: 'Symphony No. 5 in C minor, Op. 67 — I. Allegro con brio, bars 1–5',
          year: '1808',
          pedal: 0.4,
          why: '<p>Three short notes and a long one. No melody, no chord progression to speak of — just a rhythm, stated twice, that the entire first movement (and, in disguise, the whole symphony) grows from. It is the purest demonstration that a composer’s raw material can be almost nothing, provided it is <em>memorable</em>.</p>',
          note: 'Strings and clarinets in octaves. The bar starts with a rest: the motif begins <em>after</em> the downbeat, which is why it sounds like a fist hitting a table.',
          abc:
'X:1\nT:Symphony No. 5 - opening\nC:Ludwig van Beethoven\nM:2/4\nL:1/8\nQ:1/2=108\nK:Cm\n%%score {V1 | V2}\nV:V1 clef=treble\nV:V2 clef=bass\n[V:V1] !ff!z "Cm"[Gg] [Gg] [Gg] | !fermata![Ee]4 | z "G7"[Ff] [Ff] [Ff] | [Dd]4- | !fermata![Dd]4 |]\n[V:V2] z [G,,G,] [G,,G,] [G,,G,] | !fermata![E,,E,]4 | z [F,,F,] [F,,F,] [F,,F,] | [D,,D,]4- | !fermata![D,,D,]4 |]\n',
          listen: [
            { bar: 1, label: 'The rest on the downbeat', text: 'Bar 1 begins with an eighth-note rest. The three Gs are an <em>upbeat</em> (anacrusis) rushing toward the E♭ on the next downbeat — short-short-short-LONG. The accent lands where the long note is.' },
            { bar: 2, label: 'The fermata', text: 'The pause sign (𝄐) over the E♭ tells the players to hold it longer than written. Beethoven stops the clock: the listener has no idea how long the note will last, which makes the silence after it electric.' },
            { bar: 3, label: 'The cell, one step lower', text: 'The same rhythm on F–F–F–D. Moving a motif to a new pitch level is called a <strong>sequence</strong>. The pitches change, the identity doesn’t: you still hear “the motif”.' },
            { bar: 4, label: 'Tie plus fermata', text: 'The D is tied across the bar line and then held again with a fermata — longer than the first pause. Beethoven is already developing the idea: same cell, but its long note stretched.' }
          ],
          technique: [
            '<strong>Anacrusis (upbeat)</strong> — starting after a rest so the energy points at the next downbeat.',
            '<strong>Rhythmic motif</strong> — identity carried by rhythm (3 shorts + 1 long), not by a tune.',
            '<strong>Sequence</strong> — immediate repetition at a different pitch (G–G–G–E♭, then F–F–F–D).',
            '<strong>Fermata</strong> — suspending the meter for dramatic effect.',
            '<strong>Minor key, in octaves</strong> — the whole orchestra on one line: no harmony to soften the statement.'
          ]
        },
        { type: 'figure', caption: '<strong>Figure 2.</strong> What a composer can do with one cell — an illustration in the style of the movement, <em>not</em> a quotation from the score. The same rhythm is transposed to follow the chords of C minor, then flipped so that the long note lands above instead of below. Notice how the rhythm alone keeps it recognisable.', abc:
'X:1\nM:2/4\nL:1/8\nQ:1/2=84\nK:Cm\n"^the cell"z G G G | E4 | "^a step lower"z F F F | D4 | "^on the dominant"z d d d | =B4 | "^inverted: long note above"z G G G | c4 | "^stretched"z c c c | G8- | G8 |]\n'
        },
        { type: 'callout', kind: 'tip', title: 'Hearing meter', html:
          '<p>Listen to bar 1 again with the tempo slider at 70%. The rest is on beat one, so the three Gs fall on the weak half of the bar and the E♭ on the strong beat of bar 2. Now imagine the same notes <em>without</em> the rest, starting on the downbeat: the motif turns into a plodding “1-2-3-4”. Where a rhythm sits inside the bar is as much a part of it as the notes themselves.</p>'
        },
        { type: 'toolkit', items: [
          'Write a <strong>one-bar rhythm</strong> first, before any pitches. Clap it. If it isn’t memorable clapped, it won’t be memorable played.',
          'Use an <strong>upbeat</strong>: begin your idea on a weak beat so it drives toward the downbeat.',
          'Make one note in the cell <strong>longer</strong> than the others; the ear anchors on it.',
          'Develop by <strong>sequence</strong> (same cell, new pitch), by <strong>inversion</strong> (flip the direction) and by <strong>augmentation</strong> (stretch the long note).',
          'Silence is material. A well-placed <strong>rest</strong> is louder than a note.'
        ] },
        { type: 'exercise', html:
          '<p>In 2/4 and A minor, invent a four-note rhythmic cell that starts after a rest (for example: a rest, three eighth notes, then a long note). Write eight bars using <em>only</em> that cell, moving it to different notes of the A minor scale and inverting it at least once. Then add one fermata. Play it at a piano or in any notation app. Does the piece still sound like one idea? It should.</p>'
        }
      ]
    },

    /* ------------------------------------------------------------------ */
    {
      id: 'intervals',
      title: 'Intervals',
      subtitle: 'The distance between two notes is the atom of expression — measured in the leaps and sighs of “Greensleeves”.',
      minutes: 15,
      summary: 'Naming intervals, hearing their character, and using leaps expressively.',
      blocks: [
        { type: 'text', html:
          '<h2>Measuring the space between notes</h2>' +
          '<p>An <strong>interval</strong> is the distance between two pitches. We name it by counting letter names inclusively (C to E is a <em>third</em>: C, D, E) and then qualify it by the exact number of half steps: a third of four half steps is <em>major</em>, of three is <em>minor</em>. Unisons, fourths, fifths and octaves are called <em>perfect</em>; shrink or stretch them by a half step and they become <em>diminished</em> or <em>augmented</em>.</p>' +
          '<p>Intervals are the vocabulary of feeling. A rising perfect fourth sounds like a fanfare (“Here comes the bride”). A minor third is the sound of “minor”. The half step is the tightest, most tense interval in the scale — the one that makes the leading tone lean. The tritone (six half steps) is the unstable interval that defines the dominant seventh chord and, in Lesson 5, gives Bach’s harmony its pull.</p>' +
          '<p>Played one after the other, two notes form a <strong>melodic</strong> interval; played together, a <strong>harmonic</strong> one. Here they are, all measured from C:</p>'
        },
        { type: 'figure', caption: '<strong>Figure 1.</strong> Every interval from C up to the octave, sounded harmonically. Listen to how the character changes: the seconds and sevenths clash, the thirds and sixths are sweet, the fourth, fifth and octave are open and hollow, and the tritone is restless.', abc:
'X:1\nM:4/4\nL:1/2\nQ:1/4=110\nK:C\n"^m2"[C_D] "^M2"[C=D] "^m3"[C_E] "^M3"[C=E] | "^P4"[CF] "^tritone"[C^F] "^P5"[CG] "^m6"[C_A] | "^M6"[CA] "^m7"[C_B] "^M7"[C=B] "^P8"[Cc] |]\nw: 1 2 3 4 5 6 7 8 9 10 11 12\n'
        },
        { type: 'lab', kind: 'interval', title: 'Interval lab', html: '<p style="margin:0 0 8px">Click any two keys. The lab names the interval, counts its half steps and tells you whether it is consonant or dissonant. Try a C and the G above it (perfect fifth), then C and G♭ (tritone).</p>' },
        { type: 'excerpt',
          id: 'greensleeves',
          title: 'Greensleeves',
          composer: 'Traditional',
          work: 'English ballad tune, first printed 1580',
          year: '16th century',
          pedal: 0.35,
          why: '<p>Most melodies hide their intervals inside stepwise motion. Greensleeves wears them on its sleeve: it opens with a leap of a minor third, sighs down by half steps, and reaches its climax with a leap of a perfect fourth. Because it is in a minor key, the intervals show both faces of the scale — the natural F in the rising line and the sharpened G♯ and F♯ at the cadences. A melody that teaches intervals by itself.</p>',
          note: 'The size of each important leap is marked above the note it arrives on: m = minor, M = major, P = perfect. Chord symbols show the harmony a guitarist would play.',
          abc:
'X:1\nT:Greensleeves\nC:Traditional\nM:6/8\nL:1/8\nQ:3/8=56\nK:Am\n"Am"A | "^m3"c2 "^M2"d "^M2"e3/2 "^m2"f/2 "^m2"e | "G"d2 "^m3"B "^M3"G3/2 A/2 B | "Am"c2 "^m3"A A3/2 "^m2"^G/2 A | "E"B2 "^m3"^G "^M3"E2 "^P4"A |\n"Am"c2 d e3/2 f/2 e | "G"d2 B G3/2 A/2 B | "Am"c3/2 B/2 A "E"^G3/2 ^F/2 ^G | "Am"A3 A3 |\n"C"g3 g3/2 f/2 e | "G"d2 B G3/2 A/2 B | "Am"c2 A A3/2 ^G/2 A | "E"B2 ^G E3 |\n"C"g3 g3/2 f/2 e | "G"d2 B G3/2 A/2 B | "Am"c3/2 B/2 A "E"^G3/2 ^F/2 ^G | "Am"A3 A2 |]\n',
          listen: [
            { bar: 1, label: 'Opening leap: minor third', text: 'A up to C — three half steps. That single interval announces “minor” before any chord has been played. The line then climbs by whole steps and touches F with a half step, the smallest interval, for a moment of tenderness.' },
            { bar: 2, label: 'Falling thirds', text: 'D down to B (minor third) and B down to G (major third). Falling thirds feel like relaxation after the climb — and they outline the G major chord underneath.' },
            { bar: 4, label: 'The perfect fourth', text: 'From the low E, the tune leaps up a perfect fourth back to A. The fourth is the “open” interval: it sounds like an arrival because it lands on the tonic from its dominant.' },
            { bar: 7, label: 'Half steps at the cadence', text: 'G♯–F♯–G♯–A: the leading tone (G♯) sits a half step below A and pulls toward it. Compare the natural F in bar 1 with the sharpened F♯ here — the same scale, bent for the cadence.' },
            { bar: 9, label: 'The chorus: leap to the top', text: 'The second half jumps straight to the high G, the tune’s peak, and descends through the same intervals. Melodies often save their widest reach for the second half.' }
          ],
          technique: [
            '<strong>Leap, then settle</strong> — the opening leap A↑C is answered by the E–F–E turn that calms the line; the leap up to A in bar 4 is answered by the long descent of bar 6.',
            '<strong>Expressive half steps</strong> — the E–F–E “sigh” and the G♯–A leading-tone resolution.',
            '<strong>Chord-tone leaps</strong> — the leaps land on notes of the underlying chord (C over A minor, G over G major), so they sound inevitable.',
            '<strong>Two halves, one climax</strong> — verse in the lower register, chorus starting at the peak.'
          ]
        },
        { type: 'callout', kind: 'why', title: 'Consonance and dissonance', html:
          '<p>Intervals whose frequencies form simple ratios (octave 2:1, fifth 3:2, fourth 4:3, thirds 5:4 and 6:5) sound stable and are called <strong>consonant</strong>. Seconds, sevenths and the tritone are <strong>dissonant</strong>: they carry tension and want to move. Music is the play between the two — dissonance creates the need, consonance satisfies it. A piece with only consonances is wallpaper; with only dissonances, noise.</p>'
        },
        { type: 'toolkit', items: [
          'Know the <strong>sound</strong> of each interval, not just its name. Use the lab above until you can sing a fourth or a sixth on demand.',
          'Open a melody with a <strong>characteristic leap</strong> (a third, a fourth, a fifth) — it is the tune’s fingerprint.',
          'After a leap, <strong>step back</strong> the other way to fill the gap.',
          'Land leaps on <strong>chord tones</strong>; keep dissonant intervals for passing moments between them.',
          'Use the <strong>half step</strong> for tenderness and pull; use fourths and fifths for strength and openness.'
        ] },
        { type: 'exercise', html:
          '<p>Write a four-bar melody in A minor that contains, in this order: a rising minor third, two whole steps, a falling perfect fourth and a half step up to the final A. Everything else may be stepwise. Then write a second version replacing the minor third with a <em>major</em> third (A–C♯) and listen to how the mood changes — you have just modulated the tune toward A major with a single interval.</p>'
        }
      ]
    },

    /* ------------------------------------------------------------------ */
    {
      id: 'triads-and-progressions',
      title: 'Triads and chord progressions',
      subtitle: 'Stack thirds, name the results, then chain them — Pachelbel’s Canon and the eight-chord loop that never dies.',
      minutes: 20,
      summary: 'Building triads on every scale degree, Roman numerals, and the logic of a progression.',
      blocks: [
        { type: 'text', html:
          '<h2>Three notes, a third apart</h2>' +
          '<p>Play any scale degree together with the notes a third and a fifth above it and you have a <strong>triad</strong> — the basic chord of Western harmony. Build one on each of the seven degrees of a major scale and, because the scale’s steps are uneven, you get three flavours for free: <strong>major</strong> triads on 1, 4 and 5; <strong>minor</strong> on 2, 3 and 6; and a <strong>diminished</strong> triad on 7. We label them with <strong>Roman numerals</strong>, upper case for major, lower case for minor, a small circle for diminished.</p>'
        },
        { type: 'figure', caption: '<strong>Figure 1.</strong> The seven diatonic triads of D major. Watch the keyboard: each chord is the previous one slid up one rung. Notice the bright major sound on I, IV and V, the darker minor sound on ii, iii and vi, and the unstable vii°.', abc:
'X:1\nM:4/4\nL:1/2\nQ:1/4=100\nK:D\n"D"[DFA] "Em"[EGB] | "F#m"[FAc] "G"[GBd] | "A"[Ace] "Bm"[Bdf] | "C#dim"[ceg] "D"[dfa] |]\nw: I ii iii IV V vi vii° I\n'
        },
        { type: 'lab', kind: 'chord', title: 'Chord lab', html: '<p style="margin:0 0 8px">Click three (or four) keys to build a chord — the lab names it and tells you its inversion. Start with D–F♯–A, then lower the F♯ to F for D minor, then lower the A to A♭ for D diminished.</p>' },
        { type: 'text', html:
          '<h2>From chords to progressions</h2>' +
          '<p>A single chord is a colour; a <strong>progression</strong> is a story. Three roles drive it. The <strong>tonic</strong> (I, and its stand-in vi) is home. The <strong>dominant</strong> (V, and vii°) is tension that wants to return home — its leading tone pulls up to the tonic. The <strong>pre-dominant</strong> (IV and ii) prepares the dominant. Most progressions in the last four hundred years are elaborations of one sentence: <em>home → away → tension → home</em>, or I → IV → V → I.</p>' +
          '<p>Roots that move by a <strong>fifth</strong> (V→I, ii→V, vi→ii) sound purposeful; roots that move by a <strong>third</strong> (I→vi, IV→ii) sound like a gentle shift of colour, because the two chords share two notes. Pachelbel’s famous bass line uses both.</p>'
        },
        { type: 'figure', caption: '<strong>Figure 2.</strong> Pachelbel’s ground bass on its own — two bars, eight chords, with Roman numerals. Root motion: down a fourth (I–V), up a step, down a fourth (vi–iii), up a step, down a fourth (IV–I), up a fourth, up a step. It is a chain of “question” motions that only resolves when it starts again.', abc:
'X:1\nM:4/4\nL:1/4\nQ:1/4=60\nK:D\nV:1 clef=bass\n"D"D, "A"A,, "Bm"B,, "F#m"F,, | "G"G,, "D"D,, "G"G,, "A"A,, |]\nw: I V vi iii IV I IV V\n'
        },
        { type: 'excerpt',
          id: 'pachelbel-canon',
          title: 'Canon in D',
          composer: 'Johann Pachelbel',
          work: 'Canon and Gigue for three violins and basso continuo — the Canon, bars 1–12',
          year: 'c. 1680–1700',
          pedal: 0.45,
          staffwidth: 820,
          why: '<p>The bass plays the same eight chords twenty-eight times in a row and nobody minds — because everything above it changes. Three violins enter two bars apart playing <em>exactly the same music</em> (a canon), so at any moment you hear a slow line, a faster line and a faster one still, all fitting the same progression. It is the clearest lesson anywhere in how a chord progression works, and in how much variety a strict repeating framework can carry. Its I–V–vi–iii–IV–I–IV–V loop is still the skeleton of countless pop songs.</p>',
          note: 'Chord symbols are printed over the first cycle only; the bass repeats them every two bars. Violin II plays what Violin I played two bars earlier; Violin III follows two bars after that.',
          abc:
'X:1\nT:Canon in D\nC:Johann Pachelbel\nM:4/4\nL:1/4\nQ:1/4=56\nK:D\n%%score [V1 V2 V3] B\nV:V1 clef=treble name="Vn I"\nV:V2 clef=treble name="Vn II"\nV:V3 clef=treble name="Vn III"\nV:B clef=bass name="Bass"\n[V:V1] "D"z "A"z "Bm"z "F#m"z | "G"z "D"z "G"z "A"z | "^Violin I enters"f e d c | B A B c |\n[V:V2] z4 | z4 | z4 | z4 |\n[V:V3] z4 | z4 | z4 | z4 |\n[V:B] "_I"D, "_V"A,, "_vi"B,, "_iii"F,, | "_IV"G,, "_I"D,, "_IV"G,, "_V"A,, | D, A,, B,, F,, | G,, D,, G,, A,, |\n[V:V1] d c B A | G F G E | D/2F/2 A/2G/2 F/2D/2 F/2E/2 | D/2B,/2 D/2A/2 G/2B/2 A/2G/2 |\n[V:V2] "^Violin II, two bars later"f e d c | B A B c | d c B A | G F G E |\n[V:V3] z4 | z4 | "^Violin III"f e d c | B A B c |\n[V:B] D, A,, B,, F,, | G,, D,, G,, A,, | D, A,, B,, F,, | G,, D,, G,, A,, |\n[V:V1] F/2D/2 E/2c/2 d/2f/2 a/2A/2 | B/2G/2 A/2F/2 D/2d/2 d3/4c/4 | d/4c/4d/4D/4 C/4A/4E/4F/4 D/4d/4c/4B/4 c/4f/4a/4b/4 | g/4f/4e/4g/4 f/4e/4d/4c/4 B/4A/4G/4F/4 E/4G/4F/4E/4 |]\n[V:V2] D/2F/2 A/2G/2 F/2D/2 F/2E/2 | D/2B,/2 D/2A/2 G/2B/2 A/2G/2 | F/2D/2 E/2c/2 d/2f/2 a/2A/2 | B/2G/2 A/2F/2 D/2d/2 d3/4c/4 |]\n[V:V3] d c B A | G F G E | D/2F/2 A/2G/2 F/2D/2 F/2E/2 | D/2B,/2 D/2A/2 G/2B/2 A/2G/2 |]\n[V:B] D, A,, B,, F,, | G,, D,, G,, A,, | D, A,, B,, F,, | G,, D,, G,, A,, |]\n',
          listen: [
            { bar: 1, label: 'The ground bass alone', text: 'Two bars of bass, one note per chord: D A B F♯ | G D G A. Hum the root of each chord as it passes. This is the entire harmonic content of the piece.' },
            { bar: 3, label: 'Violin I: one note per chord', text: 'The first melody moves at the same speed as the bass, so each note is simply a chord tone: F♯ is the third of D, E the fifth of A, D the third of B minor, and so on. Melody and harmony are the same thing seen from two sides.' },
            { bar: 5, label: 'The canon begins', text: 'Violin II enters with the music Violin I played in bars 3–4, while Violin I moves on to a new phrase. Two lines, one progression. Watch the keyboard fill up.' },
            { bar: 7, label: 'Three voices, three speeds', text: 'Violin III enters. Now you hear the opening phrase (Violin III), the second phrase (Violin II) and eighth-note figuration (Violin I) at once — because all of them were written to fit the same eight chords, they fit each other.' },
            { bar: 11, label: 'Sixteenth notes, same chords', text: 'Violin I breaks into running sixteenths. Every one of those notes is either a chord tone or a step between two chord tones — the harmony is unchanged; only the rate of decoration has grown.' }
          ],
          technique: [
            '<strong>Ground bass (ostinato)</strong> — a repeating bass pattern as the foundation for variations above it.',
            '<strong>Canon</strong> — strict imitation: the same melody entering in each voice at a fixed distance (here two bars).',
            '<strong>Diatonic progression with root motion by fifths and steps</strong> — I V vi iii IV I IV V.',
            '<strong>Rhythmic acceleration</strong> — quarters, then eighths, then sixteenths: variety through rhythm while the harmony stands still.',
            '<strong>Chord-tone melody</strong> — the opening phrases are nothing but the chord notes, in order.'
          ]
        },
        { type: 'callout', kind: 'tip', title: 'Reading the numerals', html:
          '<p>Roman numerals are portable. I–V–vi–IV means the same thing in any key: in D it is D–A–Bm–G, in C it is C–G–Am–F. Learn progressions as numerals and you can play, transpose and recognise them anywhere. Pachelbel’s loop is I V vi iii IV I IV V; the most common pop loop is I V vi IV — the same chords with the middle trimmed.</p>'
        },
        { type: 'toolkit', items: [
          'Harmonise a melody by asking, note by note: <strong>which triad contains this note?</strong> Usually two or three do; pick the one that keeps the bass moving well.',
          'Build progressions from the roles: <strong>tonic → pre-dominant → dominant → tonic</strong>. Then substitute (vi for I, ii for IV, vii° for V).',
          'Use <strong>root motion by fifths</strong> for drive and <strong>by thirds</strong> for colour.',
          'Try a <strong>ground bass</strong>: write two bars of chords, loop them, and vary the melody each time round.',
          'Write a melody that is <strong>pure chord tones</strong> first; add stepwise decoration later.'
        ] },
        { type: 'exercise', html:
          '<p>Take Pachelbel’s ground bass from Figure 2 (D – A – B – F♯ – G – D – G – A, one note per beat, under the chords D – A – Bm – F♯m – G – D – G – A). Write two bars of quarter notes for the right hand using <em>only chord tones</em> of each chord, then two bars of eighth notes that connect chord tones by step, and play them over the bass at a piano or in any notation app. You have just written a variation — the way Pachelbel wrote twenty-eight of them.</p>'
        }
      ]
    }
  ]
});

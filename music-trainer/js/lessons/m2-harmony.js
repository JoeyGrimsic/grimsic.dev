/* Module 2 — Harmony in practice */
MT.registerModule({
  id: 'harmony',
  title: 'Module II · Harmony in practice',
  blurb: 'How chords connect, where phrases end, what minor keys do differently, and how an accompaniment turns chords into texture.',
  lessons: [

    /* ------------------------------------------------------------------ */
    {
      id: 'voice-leading-and-arpeggios',
      title: 'Voice leading and arpeggios',
      subtitle: 'A whole piece made of broken chords — Bach’s Prelude in C major shows how harmony <em>moves</em>.',
      minutes: 25,
      summary: 'Smooth voice leading, seventh chords, secondary dominants and pedal points — the complete Prelude BWV 846.',
      blocks: [
        { type: 'text', html:
          '<h2>Chords are made of voices</h2>' +
          '<p>When one chord follows another, each note of the first has to go <em>somewhere</em>. Think of a chord as three or four singers: the art of choosing where each singer moves is <strong>voice leading</strong>. The rules of thumb are old and still work: keep notes that the two chords share (<em>common tones</em>), move the others by the smallest possible step, and let the leading tone rise and the seventh of a chord fall.</p>' +
          '<p>Good voice leading is why a progression sounds like a single flowing thing rather than a series of blocks. And there is one piece where you can <em>see</em> it happen, because every chord is spelled out one note at a time.</p>'
        },
        { type: 'figure', caption: '<strong>Figure 1.</strong> Bach’s first four chords as blocks, then as he wrote them. Block version: C major → D minor seventh (over C) → G dominant seventh (over B) → C major. Watch how little moves between chords: the bass C is held for two bars and every other voice moves by a single step or stays put. Then the same harmony as arpeggios — the chords haven’t changed, only the way they are laid out in time.', abc:
'X:1\nM:4/4\nL:1/8\nQ:1/4=66\nK:C\n%%score {RH | LH}\nV:RH clef=treble\nV:LH clef=bass\n[V:RH] "C"[Gce]8 | "Dm7/C"[Adf]8 | "G7/B"[Gdf]8 | "C"[Gce]8 |\n[V:LH] [CE]8 | [CD]8 | [B,D]8 | [CE]8 |\n[V:RH] "C"z G/2c/2e/2 G/2c/2e/2 z G/2c/2e/2 G/2c/2e/2 | "Dm7/C"z A/2d/2f/2 A/2d/2f/2 z A/2d/2f/2 A/2d/2f/2 | "G7/B"z G/2d/2f/2 G/2d/2f/2 z G/2d/2f/2 G/2d/2f/2 | "C"z G/2c/2e/2 G/2c/2e/2 z G/2c/2e/2 G/2c/2e/2 |]\n[V:LH] [CE]8 | [CD]8 | [B,D]8 | [CE]8 |]\n'
        },
        { type: 'text', html:
          '<h2>Seventh chords and borrowed dominants</h2>' +
          '<p>Add one more third on top of a triad and you get a <strong>seventh chord</strong>. The most important is the <strong>dominant seventh</strong> (V7: G–B–D–F in C major). It contains a tritone (B–F) whose two notes want to resolve in opposite directions — B up to C, F down to E — which is why V7 → I is the strongest cadence in tonal music. A seventh added to ii (D–F–A–C) makes ii7, the classic pre-dominant: ii7 → V7 → I is the backbone of Bach and of jazz.</p>' +
          '<p>Composers also borrow: any major or minor chord can be preceded by <em>its own</em> dominant seventh. In C major, a D7 chord (with F♯) is not in the key, but it leads perfectly to G — it is the <strong>secondary dominant</strong> “V7 of V”. Chromatic notes like that F♯ are the first splashes of colour in a diatonic landscape.</p>'
        },
        { type: 'excerpt',
          id: 'bach-prelude-c',
          title: 'Prelude in C major',
          composer: 'Johann Sebastian Bach',
          work: 'The Well-Tempered Clavier, Book I — Prelude No. 1, BWV 846 (complete)',
          year: '1722',
          pedal: 0.9,
          staffwidth: 820,
          why: '<p>There is no melody. For thirty-two bars every measure has the same shape — a chord broken into a rising figure, played twice — so all you hear is the harmony changing under your hands. It is the most transparent chord progression ever written: a textbook of voice leading, seventh chords, secondary dominants and a long dominant pedal, arranged so that each chord seems to grow out of the one before. Two and a half minutes that contain most of tonal harmony.</p>',
          note: 'Complete. The middle voice (held notes on the lower staff) is the tenor that sustains under the right hand. Use the tempo slider and follow the chord symbols; the harmony changes once per bar until the coda.',
          abc:
'X:1\nT:Prelude in C major, BWV 846\nC:Johann Sebastian Bach\nM:4/4\nL:1/16\nQ:1/4=66\nK:C\n%%score {RH | (T B)}\nV:RH clef=treble\nV:T clef=bass\nV:B clef=bass\n[V:RH] "C"z2 G c e G c e z2 G c e G c e | "Dm7/C"z2 A d f A d f z2 A d f A d f | "G7/B"z2 G d f G d f z2 G d f G d f | "C"z2 G c e G c e z2 G c e G c e |\n[V:T] z E7 z E7 | z E7 z E7 | z D7 z D7 | z E7 z E7 |\n[V:B] C8 C8 | C8 C8 | B,8 B,8 | C8 C8 |\n[V:RH] "Am/C"z2 A e a A e a z2 A e a A e a | "D7/C"z2 ^F A d F A d z2 F A d F A d | "G/B"z2 G d g G d g z2 G d g G d g | "Cmaj7/B"z2 E G c E G c z2 E G c E G c |\n[V:T] z E7 z E7 | z D7 z D7 | z D7 z D7 | z C7 z C7 |\n[V:B] C8 C8 | C8 C8 | B,8 B,8 | B,8 B,8 |\n[V:RH] "Am7"z2 E G c E G c z2 E G c E G c | "D7"z2 D ^F c D F c z2 D F c D F c | "G"z2 D G B D G B z2 D G B D G B | "C#dim7/G"z2 E G ^c E G c z2 E G c E G c |\n[V:T] z C7 z C7 | z A,7 z A,7 | z B,7 z B,7 | z _B,7 z B,7 |\n[V:B] A,8 A,8 | D,8 D,8 | G,8 G,8 | G,8 G,8 |\n[V:RH] "Dm/F"z2 D A d D A d z2 D A d D A d | "Bdim7/F"z2 D F B D F B z2 D F B D F B | "C/E"z2 C G c C G c z2 C G c C G c | "Fmaj7/E"z2 A, C F A, C F z2 A, C F A, C F |\n[V:T] z A,7 z A,7 | z _A,7 z A,7 | z G,7 z G,7 | z F,7 z F,7 |\n[V:B] F,8 F,8 | F,8 F,8 | E,8 E,8 | E,8 E,8 |\n[V:RH] "Dm7"z2 A, C F A, C F z2 A, C F A, C F | "G7"z2 G, B, F G, B, F z2 G, B, F G, B, F | "C"z2 G, C E G, C E z2 G, C E G, C E | "C7"z2 _B, C E B, C E z2 B, C E B, C E |\n[V:T] z F,7 z F,7 | z D,7 z D,7 | z E,7 z E,7 | z G,7 z G,7 |\n[V:B] D,8 D,8 | G,,8 G,,8 | C,8 C,8 | C,8 C,8 |\n[V:RH] "Fmaj7"z2 A, C E A, C E z2 A, C E A, C E | "F#dim7"z2 A, C _E A, C E z2 A, C E A, C E | "Ab°7 (G7♭9)"z2 B, C D B, C D z2 B, C D B, C D | "G7"z2 G, B, D G, B, D z2 G, B, D G, B, D |\n[V:T] z F,7 z F,7 | z C,7 z C,7 | z F,7 z F,7 | z F,7 z F,7 |\n[V:B] F,,8 F,,8 | ^F,,8 F,,8 | _A,,8 A,,8 | G,,8 G,,8 |\n[V:RH] "C/G"z2 G, C E G, C E z2 G, C E G, C E | "G7sus4"z2 G, C F G, C F z2 G, C F G, C F | "G7"z2 G, B, F G, B, F z2 G, B, F G, B, F | "F#dim7/G"z2 A, C ^F A, C F z2 A, C F A, C F |\n[V:T] z E,7 z E,7 | z D,7 z D,7 | z D,7 z D,7 | z _E,7 z E,7 |\n[V:B] G,,8 G,,8 | G,,8 G,,8 | G,,8 G,,8 | G,,8 G,,8 |\n[V:RH] "C/G"z2 G, C G G, C G z2 G, C G G, C G | "G7sus4"z2 G, C F G, C F z2 G, C F G, C F | "G7"z2 G, B, F G, B, F z2 G, B, F G, B, F | "C7"z2 G, _B, E G, B, E z2 G, B, E G, B, E |\n[V:T] z E,7 z E,7 | z D,7 z D,7 | z D,7 z D,7 | z C,7 z C,7 |\n[V:B] G,,8 G,,8 | G,,8 G,,8 | G,,8 G,,8 | C,,8 C,,8 |\n[V:RH] "F/C"z2 F, A, C F C A, C A, F, A, F, D, F, D, | "G7/C"z2 G B d f d B d B G B D F E D | "C"!fermata![EGc]16 |]\n[V:T] z C,15 | z B,,15 | C,16 |]\n[V:B] C,,16 | C,,16 | !fermata!C,,16 |]\n',
          listen: [
            { bar: 1, label: 'I – ii7 – V7 – I', text: 'Four bars, four chords, and the classic sentence of tonal music. The bass moves C–C–B–C: only one voice leaves home and comes straight back. Over it, the chord tones shift by step.' },
            { bar: 5, label: 'Borrowing a dominant', text: 'Bar 6 contains an F♯ — not in C major. It turns the chord into D7, the dominant of G, so that bar 7’s G major sounds like an arrival. Secondary dominants: the first colour in the piece.' },
            { bar: 8, label: 'The bass starts to walk', text: 'From bar 8 the bass descends by step (B–A–… G–F–E–D) and the chords above it become sevenths and diminished sevenths that slide into one another. Each dissonant chord resolves into the next: this is voice leading as engine.' },
            { bar: 12, label: 'A diminished seventh chord', text: 'C♯–E–G–B♭ over a G bass: a diminished seventh, the most restless chord in the tonal vocabulary, all minor thirds. It resolves to D minor in the next bar exactly as the leading tone C♯ demands.' },
            { bar: 19, label: 'Home, then away again', text: 'C major returns in bar 19 — but immediately becomes C7 (with B♭), the dominant of F. Bach refuses to stop; the tonic is turned into a springboard.' },
            { bar: 24, label: 'The dominant pedal', text: 'From here the bass sits on G for eight bars while the chords above it alternate between tension and near-resolution. A held bass note under changing harmony is a <strong>pedal point</strong>; a dominant pedal is the classic way to build up a final arrival.' },
            { bar: 32, label: 'Tonic pedal and coda', text: 'The bass drops to a low C and stays there. C7, then a subdominant flourish, then the dominant seventh spread across the whole keyboard — and the final C major chord.' }
          ],
          technique: [
            '<strong>Arpeggiated (broken-chord) texture</strong> — a single figuration pattern applied to every chord; the harmony carries all the interest.',
            '<strong>Smooth voice leading</strong> — common tones held, other voices moving by step; the bass walks down a scale from bar 8.',
            '<strong>Seventh chords as connective tissue</strong> — ii7, V7, major sevenths and diminished sevenths that each resolve into the next chord.',
            '<strong>Secondary dominants</strong> (D7 → G in bar 6, C7 → F in bar 20) for colour and forward motion.',
            '<strong>Pedal points</strong> — a dominant pedal (bars 24–31) and a tonic pedal (32–35) to shape the ending.',
            '<strong>Harmonic rhythm</strong> — exactly one chord per bar until the coda: the listener always knows where the pulse of change is.'
          ]
        },
        { type: 'callout', kind: 'why', title: 'Why arpeggios?', html:
          '<p>A block chord is a photograph; an arpeggio is a film. By spreading each chord over a bar Bach lets you hear every voice enter one at a time, so the ear registers exactly which note moved. Guitarists, harpists and pianists have used the same trick ever since — from Alberti basses (Lesson 8) to the arpeggiated synth patterns of modern pop.</p>'
        },
        { type: 'toolkit', items: [
          'Write your chords as <strong>four voices</strong> first (bass, tenor, alto, soprano). Keep common tones; move the rest by step. Then break them into a pattern.',
          'Use <strong>seventh chords</strong> to pull toward the next chord: ii7 before V7, V7 before I.',
          'Add a <strong>secondary dominant</strong>: put the V7 of a chord right before it (D7 before G, E7 before A minor).',
          'Try a <strong>descending bass line</strong> and choose whichever chord fits above each note — it will voice-lead almost by itself.',
          'Build to an ending with a <strong>dominant pedal</strong>: hold the fifth of the key in the bass while the chords above alternate.',
          'Keep the <strong>harmonic rhythm</strong> steady (one chord per bar) unless you want to signal a climax or a cadence.'
        ] },
        { type: 'exercise', html:
          '<p>Write eight bars in the Bach pattern (<code>z2 X Y Z X Y Z</code> twice per bar) in the <a href="#/workshop">workshop</a>. Use this bass line: C – B – A – G – F – E – D – C, one note per bar, and choose a chord that contains each bass note (for B try G7; for A try A minor 7; for D try D7 or G7 in inversion). Play it back: if any chord change sounds like a jump rather than a slide, find the voice that leaped and move it to the nearest chord tone instead.</p>'
        }
      ]
    },

    /* ------------------------------------------------------------------ */
    {
      id: 'cadences-and-form',
      title: 'Cadences, phrases and binary form',
      subtitle: 'Where music breathes — the punctuation marks of harmony, heard in the Menuet in G from Anna Magdalena Bach’s notebook.',
      minutes: 20,
      summary: 'Half and authentic cadences, question-and-answer phrases, and the two-part (binary) form of the Baroque dance.',
      blocks: [
        { type: 'text', html:
          '<h2>Punctuation for harmony</h2>' +
          '<p>A <strong>cadence</strong> is a chord pattern that ends a phrase. Just as sentences use commas and full stops, music uses cadences of different strength:</p>' +
          '<table><tr><th>Cadence</th><th>Chords</th><th>Sounds like</th></tr>' +
          '<tr><td>Half cadence (HC)</td><td>… → V</td><td>a comma; the phrase pauses on a question</td></tr>' +
          '<tr><td>Perfect authentic (PAC)</td><td>V → I, both in root position, tonic on top</td><td>a full stop</td></tr>' +
          '<tr><td>Imperfect authentic (IAC)</td><td>V → I with a weaker layout</td><td>a softer full stop</td></tr>' +
          '<tr><td>Plagal</td><td>IV → I</td><td>“Amen”; a gentle confirmation</td></tr>' +
          '<tr><td>Deceptive</td><td>V → vi</td><td>an ellipsis… the ending is dodged</td></tr></table>' +
          '<p>Phrases pair into a <strong>period</strong>: an <em>antecedent</em> that ends with a half cadence and a <em>consequent</em> that answers it with an authentic cadence. Stretch that logic over a whole piece and you get <strong>binary form</strong>, the shape of almost every Baroque dance: two repeated halves, the first ending away from home (on the dominant), the second finding the way back.</p>'
        },
        { type: 'figure', caption: '<strong>Figure 1.</strong> The four cadences in G major, in four voices. Listen for the different degrees of closure — the half cadence leaves you waiting, the deceptive cadence pulls the rug away at the last moment.', abc:
'X:1\nM:4/4\nL:1/2\nQ:1/4=80\nK:G\n%%score {RH | LH}\nV:RH clef=treble\nV:LH clef=bass\n[V:RH] "^half cadence""G"[Bd] "D"[Ad] | "^authentic (PAC)""D7"[Ac] "G"[GB] | "^plagal""C"[Ge] "G"[Gd] | "^deceptive""D7"[Ac] "Em"[GB] |]\n[V:LH] [G,B,] [F,A,] | [D,F,] [G,D] | [C,E,] [G,D] | [D,F,] [E,B,] |]\n'
        },
        { type: 'excerpt',
          id: 'menuet-in-g',
          title: 'Menuet in G major',
          composer: 'Christian Petzold',
          work: 'BWV Anh. 114, from the Notebook for Anna Magdalena Bach (long attributed to J. S. Bach)',
          year: '1725',
          pedal: 0.4,
          why: '<p>Every piano student meets this piece, and every theory teacher uses it, because its architecture is perfectly visible: two sixteen-bar halves, each repeated; a question phrase that stops on the dominant at bar 8 and an answer that closes on the tonic at bar 16; a second half that wanders to the dominant key and back. It is binary form with nothing hidden — the blueprint of the Baroque dance suite, and of a great deal of music since.</p>',
          note: 'Complete, with repeats. Bar numbers count the first time through each half.',
          abc:
'X:1\nT:Menuet in G major, BWV Anh. 114\nC:Christian Petzold\nM:3/4\nL:1/8\nQ:1/4=116\nK:G\n%%score {RH | LH}\nV:RH clef=treble\nV:LH clef=bass\n[V:RH] |: "G"d2 G A B c | d2 G2 G2 | "C"e2 c d e f | "G"g2 G2 G2 |\n[V:LH] |: [G,B,D]4 A,2 | B,6 | C6 | B,6 |\n[V:RH] "Am"c2 d c B A | "G"B2 c B A G | "D"F2 G A B G | {B}A6 |\n[V:LH] A,6 | G,6 | D2 B,2 G,2 | D2 D, C B, A, |\n[V:RH] "G"d2 G A B c | d2 G2 G2 | "C"e2 c d e f | "G"g2 G2 G2 |\n[V:LH] B,4 A,2 | G,2 B,2 G,2 | C6 | B,2 C B, A, G, |\n[V:RH] "Am"c2 d c B A | "G"B2 c B A G | "D7"A2 B A G F | "G"G6 :|\n[V:LH] A,4 F,2 | G,4 B,2 | C2 D2 D,2 | G,4 G,,2 :|\n[V:RH] |: "G"b2 g a b g | "D"a2 d e f d | "G"g2 e f g d | "A7"^c2 B ^c "D"A2 |\n[V:LH] |: G,6 | F,6 | E,2 G,2 E,2 | A,4 A,,2 |\n[V:RH] "A7"A B ^c d e f | "D"g2 f2 e2 | "A7"f2 A2 ^c2 | "D"d6 |\n[V:LH] A,6 | B,2 D2 ^C2 | D2 F,2 A,2 | D2 D,2 C2 |\n[V:RH] "G"d2 G F G2 | "C"e2 G F G2 | "G"d2 c2 B2 | "D"A G F G A2 |\n[V:LH] B,2 [B,D]4 | C2 [CE]4 | B,2 A,2 G,2 | D4 z2 |\n[V:RH] "G"D E F G A B | "C"c2 B2 A2 | "G"B d G2 "D7"F2 | "G"[B,DG]6 :|\n[V:LH] D,4 [D,F,]2 | E,2 G,2 F,2 | G,2 B,,2 D,2 | G,2 D,2 G,,2 :|\n',
          listen: [
            { bar: 1, label: 'The question begins', text: 'A four-bar idea: a leap up, a scale down through G major, and the same shape again from C. The left hand holds one chord per bar — G, G, C, G — simple tonic and subdominant.' },
            { bar: 7, label: 'Half cadence at bar 8', text: 'The bass moves to D and the melody settles on A, the fifth of D major, with an ornament. Everything stops on the dominant: a comma. The first eight bars are the antecedent.' },
            { bar: 9, label: 'The answer', text: 'The consequent repeats the opening exactly — until bar 15, where a D7 chord (with the leading tone F♯) drives to the tonic.' },
            { bar: 15, label: 'Perfect authentic cadence', text: 'D7 to G with the melody landing on G: a full stop. The first half is complete, and it is repeated.' },
            { bar: 17, label: 'The second half: a new key', text: 'The B section starts high and, by bar 20, introduces C♯ — the leading tone of D major. For eight bars the music lives in the dominant key, cadencing on D in bar 24.' },
            { bar: 25, label: 'The journey home', text: 'C♯ becomes C natural again, the bass climbs, and the last four bars race down the G major scale to a final cadence. Binary form: away, then back.' }
          ],
          technique: [
            '<strong>Period structure</strong> — antecedent (bars 1–8, half cadence) + consequent (bars 9–16, authentic cadence).',
            '<strong>Cadential pacing</strong> — one chord per bar, until the cadence bars where the bass moves faster (bar 8, bar 15) to signal closure.',
            '<strong>Rounded binary form</strong> — ||: A :||: B :|| with the B section starting in the dominant and ending in the tonic; each half repeated.',
            '<strong>Modulation to the dominant</strong> — a single new accidental (C♯) is enough to shift the key from G to D.',
            '<strong>Motivic unity</strong> — the leap-then-scale figure of bar 1 returns transformed in bar 17 and bar 25.'
          ]
        },
        { type: 'callout', kind: 'tip', title: 'How to hear a key change', html:
          '<p>You do not need to name the chords to notice a modulation: listen for a new sharp or flat that keeps coming back. In bars 20–24 every C is a C♯. The moment a C natural returns (bar 26) you feel the music tilt home, because C is the note that G major has and D major doesn’t.</p>'
        },
        { type: 'toolkit', items: [
          'Plan the <strong>cadences first</strong>: decide where the commas and full stops go, then write the notes between them.',
          'A period is <strong>8 bars</strong>: 4 to the half cadence, 4 to the authentic cadence. Reuse the opening of phrase one to begin phrase two.',
          'For a PAC, put the <strong>tonic in the melody</strong> on the final chord and the root in the bass. For a weaker ending, put the third on top.',
          'To write a <strong>binary dance</strong>: first half ends on V (or in the key of V), second half starts away and returns; repeat both.',
          'Modulate to the dominant by introducing its <strong>leading tone</strong> (in G major: C♯) and cadencing on it.',
          'Keep the accompaniment plain (one bass note or chord per bar) so the cadences stand out.'
        ] },
        { type: 'exercise', html:
          '<p>Write a 16-bar minuet in 3/4 in the <a href="#/workshop">workshop</a> (start from the “Waltz in A minor” template and change the key to <code>K:G</code>). Bars 1–8 must end with a half cadence on D; bars 9–16 must begin like bars 1–8 and end with a perfect authentic cadence on G. If you are feeling brave, add a second half that visits D major with a C♯ and comes back.</p>'
        }
      ]
    },

    /* ------------------------------------------------------------------ */
    {
      id: 'minor-keys',
      title: 'Minor keys',
      subtitle: 'Darkness with a raised seventh — how the minor mode works, in the most-played piano piece ever written.',
      minutes: 20,
      summary: 'Natural, harmonic and melodic minor; the leading tone; i–V7 alternation and the neighbour-note motif of “Für Elise”.',
      blocks: [
        { type: 'text', html:
          '<h2>Three shapes for one scale</h2>' +
          '<p>Every major key has a <strong>relative minor</strong> that shares its key signature and starts on degree 6: C major and A minor use the same white keys. Played straight, that gives the <strong>natural minor</strong> scale — soft, modal, a little aimless, because its seventh degree (G) is a whole step below the tonic and does not pull toward it.</p>' +
          '<p>Composers fix that by raising the seventh: G becomes G♯, a true leading tone, and the scale becomes <strong>harmonic minor</strong>. The dominant chord built on that G♯ (E–G♯–B, or E7) now resolves into A minor with all the force of a major-key cadence. The price is an awkward gap of three half steps between F and G♯; melodies going up often raise the sixth as well (F♯) to smooth it, then relax both on the way down — <strong>melodic minor</strong>. In practice a minor-key piece uses all three shapes, choosing whichever fits the moment.</p>'
        },
        { type: 'figure', caption: '<strong>Figure 1.</strong> A natural minor, A harmonic minor (raised 7th) and A melodic minor (raised 6th and 7th going up, natural coming down). Listen to the pull of G♯ toward A in the second scale — that is what makes minor keys work harmonically.', abc:
'X:1\nM:4/4\nL:1/8\nQ:1/4=100\nK:Am\n"^natural minor"A B c d e f g a | "^harmonic minor"A B c d e f ^g a | "^melodic minor (up)"A B c d e ^f ^g a | "^(down)"a g f e d c B A |]\n'
        },
        { type: 'figure', caption: '<strong>Figure 2.</strong> The three primary chords in A minor: i (A minor), iv (D minor) and V7 (E dominant seventh, with the raised G♯). The dominant is major even though the key is minor — that is the whole point of the raised seventh.', abc:
'X:1\nM:4/4\nL:1/2\nQ:1/4=90\nK:Am\n%%score {RH | LH}\nV:RH clef=treble\nV:LH clef=bass\n[V:RH] "Am"[CEA] "Dm"[DFA] | "E7"[B^Gd] "Am"[CEA] |]\n[V:LH] [A,,E,] [D,F,] | [E,,D] [A,,E,] |]\nw: i iv V7 i\n'
        },
        { type: 'excerpt',
          id: 'fur-elise',
          title: 'Für Elise',
          composer: 'Ludwig van Beethoven',
          work: 'Bagatelle No. 25 in A minor, WoO 59 — opening section (A – B – A)',
          year: '1810',
          pedal: 0.5,
          why: '<p>Its harmony is almost embarrassingly simple — the left hand does little but alternate A minor (i) and E major (V) — which is exactly why it is the ideal specimen. You can hear the minor key’s two essential ingredients in isolation: the tonic chord’s dark colour and the raised leading tone G♯ that makes the dominant bite. On top sits a motif built from a single half step, E–D♯, that Beethoven repeats like a name being called.</p>',
          note: 'The famous refrain, its repeat, the contrasting phrase in C major and the return. Chord symbols mark the i–V7 alternation.',
          abc:
'X:1\nT:Fur Elise\nC:Ludwig van Beethoven\nM:3/8\nL:1/16\nQ:3/8=50\nK:Am\n%%score {RH | LH}\nV:RH clef=treble\nV:LH clef=bass\n[V:RH] |: e^d | e^deB=dc | "Am"A2 z CEA | "E7"B2 z E^GB | "Am"c2 z Ee^d |\n[V:LH] |: z2 | z6 | A,,E,A, z z2 | E,,E,^G, z z2 | A,,E,A, z z2 |\n[V:RH] e^deB=dc | "Am"A2 z CEA | "E7"B2 z EcB |1 "Am"A4 :|2 "Am"A2 z Bcd |\n[V:LH] z6 | A,,E,A, z z2 | E,,E,^G, z z2 |1 A,,E,A, z :|2 A,,E,A, z z2 |\n[V:RH] "C"e3 Gfe | "G7"d3 Fed | "Am"c3 Edc | "E"B2 z Eez | z ee\'z z^d |\n[V:LH] C,G,C z z2 | G,,G,B, z z2 | A,,E,A, z z2 | E,,E,E z zE | ez z^dez |\n[V:RH] e2 z ^de^d | e^deB=dc | "Am"A2 z CEA | "E7"B2 z E^GB | "Am"c2 z Ee^d |\n[V:LH] z^dez z2 | z6 | A,,E,A, z z2 | E,,E,^G, z z2 | A,,E,A, z z2 |\n[V:RH] e^deB=dc | "Am"A2 z CEA | "E7"B2 z EcB | "Am"A2 z4 |]\n[V:LH] z6 | A,,E,A, z z2 | E,,E,^G, z z2 | A,,E,A, z z2 |]\n',
          listen: [
            { bar: 0, label: 'The half-step motif', text: 'E–D♯–E–D♯: the tightest interval in the scale, rocked back and forth. D♯ is not even in A minor — it is a chromatic <em>neighbour note</em> that leans on E. Beethoven has made an unforgettable idea out of two adjacent keys.' },
            { bar: 2, label: 'i: the tonic', text: 'The left hand plays A–E–A and the right answers with C–E–A: an A minor chord spread across both hands. Hear the darkness of the minor third (A to C).' },
            { bar: 3, label: 'V7: the raised seventh', text: 'E–E–G♯ in the bass, then E–G♯–B above: the dominant, with G♯ as leading tone. Without the sharp this would be a limp E minor chord; with it, the music strains back toward A.' },
            { bar: 7, label: 'Cadence on i', text: 'The refrain closes with the dominant (B–E–C–B over E–G♯) falling to A. Then it repeats.' },
            { bar: 10, label: 'The relative major', text: 'The middle section brightens: C major (the relative major, same key signature) followed by G7, its own dominant — the mirror image of A minor and E7 you have just heard.' },
            { bar: 13, label: 'Suspense on the dominant', text: 'A long unwinding on E, with the E–D♯ motif echoed in three octaves, until the refrain returns. Ending a section on V and then restarting the theme is the essence of the rondo refrain.' }
          ],
          technique: [
            '<strong>Chromatic neighbour note</strong> — D♯ decorating E; a non-scale note used purely for melodic tension.',
            '<strong>i – V7 alternation</strong> — the simplest possible harmonic plan, made vivid by the raised leading tone.',
            '<strong>Arpeggiated accompaniment shared between hands</strong> — the bass plays the root and fifth, the treble completes the chord.',
            '<strong>Rondo design (A B A …)</strong> — a refrain that keeps coming back between contrasting episodes.',
            '<strong>Relative major for contrast</strong> — the B section moves to C major without changing the key signature.'
          ]
        },
        { type: 'callout', kind: 'why', title: 'Why raise the seventh at all?', html:
          '<p>Try the excerpt with the G♯ mentally replaced by G natural: the E chord becomes E minor and the phrase simply drifts down to A instead of arriving. The leading tone is what gives minor keys a <em>cadence</em>. Folk and modal music (Lesson 9) often keeps the natural seventh precisely because it prefers to drift.</p>'
        },
        { type: 'toolkit', items: [
          'Establish the minor key with <strong>i and V7</strong> — use the raised seventh in the dominant chord and in melodies that move up to the tonic.',
          'Use the <strong>natural sixth and seventh</strong> in descending melodies and for a modal, folk-like colour.',
          'Contrast with the <strong>relative major</strong> (three half steps up) — no new key signature needed.',
          'Try a <strong>chromatic neighbour note</strong> around a chord tone (E–D♯–E) for a motif with bite.',
          'Let the left hand carry the <strong>root and fifth</strong> while the melody supplies the third: the chord is complete, the texture stays light.'
        ] },
        { type: 'exercise', html:
          '<p>Open the “Waltz in A minor” template in the <a href="#/workshop">workshop</a>. It already alternates Am and E7. Rewrite the melody so that it is built from a neighbour-note motif of your own (for example B–C–B or A–G♯–A), and write bars 5–6 in C major before returning. Then try one bar in which the left hand plays E <em>minor</em> instead of E7 and hear the cadence go soft.</p>'
        }
      ]
    },

    /* ------------------------------------------------------------------ */
    {
      id: 'texture-and-accompaniment',
      title: 'Texture and accompaniment',
      subtitle: 'The same chord can be a wall, a ripple or a heartbeat — Beethoven’s “Moonlight” Sonata and Mozart’s C major Sonata.',
      minutes: 20,
      summary: 'Accompaniment patterns (block chords, Alberti bass, arpeggios), pedal points, and Beethoven’s Neapolitan chord.',
      blocks: [
        { type: 'text', html:
          '<h2>Chords need a shape in time</h2>' +
          '<p>Harmony tells you <em>which</em> notes; <strong>texture</strong> decides how they are spread across time and register. Block chords are solid and emphatic. Broken chords (arpeggios) turn a chord into motion. The <strong>Alberti bass</strong> — low, high, middle, high — gives Classical music its bubbling engine. Triplet arpeggios in the middle register create a shimmering wash. The same four bars of harmony can sound like a march, a lullaby or a storm depending only on the pattern chosen.</p>'
        },
        { type: 'figure', caption: '<strong>Figure 1.</strong> One chord, C major, in four textures: block chords, Alberti bass, a rising broken chord and the “oom-pah” of a march or a rag. Which one a composer chooses says more about the character of a piece than the chord itself.', abc:
'X:1\nM:4/4\nL:1/8\nQ:1/4=96\nK:C\nV:1 clef=bass\n"^block chords"[C,E,G,]4 [C,E,G,]4 | "^Alberti bass"C,G,E,G, C,G,E,G, | "^broken chord"C,E,G,C E,G,CE | "^oom-pah"C,2 [E,G,]2 G,,2 [E,G,]2 |]\n'
        },
        { type: 'excerpt',
          id: 'mozart-k545',
          title: 'Sonata in C major, K. 545 (“Sonata facile”)',
          composer: 'Wolfgang Amadeus Mozart',
          work: 'Piano Sonata No. 16 in C major, K. 545 — I. Allegro, bars 1–8',
          year: '1788',
          pedal: 0.3,
          why: '<p>Mozart called it a sonata “for beginners”, and its opening is the Alberti bass in its purest form: the left hand plays C–G–E–G over and over, so the C major chord is always sounding yet always moving. The melody above is chord tones and scales — nothing else. It is the Classical style reduced to its essentials: clear harmony, singing melody, and a texture that keeps the pulse alive without ever drawing attention to itself.</p>',
          note: 'The left hand is written on a treble staff for the first four bars, exactly as Mozart wrote it, and switches to bass clef when it drops down.',
          abc:
'X:1\nT:Sonata in C major, K. 545 - I\nC:Wolfgang Amadeus Mozart\nM:4/4\nL:1/8\nQ:1/4=120\nK:C\n%%score {RH | LH}\nV:RH clef=treble\nV:LH clef=treble\n[V:RH] "C"c4 e2 g2 | "G7"B3 c/2d/2 "C"c2 z2 | "F"a4 g2 c\'2 | "G7"g2 !trill!f e/2f/2 "C"e2 z2 |\n[V:LH] C G E G C G E G | D G F G C G E G | C A F A C G E G | B, G D G C G E G |\n[V:RH] "F"A B/2c/2d/2e/2 f/2g/2a/2g/2 f/2e/2d/2c/2 B/2A/2 | "C/E"G A/2B/2c/2d/2 e/2f/2g/2f/2 e/2d/2c/2B/2 A/2G/2 | "G7/D"F G/2A/2B/2c/2 d/2e/2f/2e/2 d/2c/2B/2A/2 G/2F/2 | "C"E F/2G/2A/2B/2 c/2d/2e/2d/2 c/2B/2A/2G/2 F/2E/2 |]\n[V:LH] [K:clef=bass] F,2 z2 z2 [F,,C,]2 | [E,,C,]2 z2 z2 [E,,C,]2 | [D,,C,]2 z2 z2 [D,,B,,]2 | [C,,C,]2 z2 z2 [C,,E,,]2 |]\n',
          listen: [
            { bar: 1, label: 'Alberti bass', text: 'C–G–E–G, eight times per bar. Watch the keyboard: the three notes of C major are all lit within any half beat, yet the hand never plays a block chord. Rhythmic energy from a static harmony.' },
            { bar: 2, label: 'The pattern follows the chord', text: 'The bass shape stays the same but its notes change to D–G–F–G for the G7 chord, then back. Once you can hear the pattern as “the chord in motion”, you can hear the harmony of any Classical piece through its accompaniment.' },
            { bar: 3, label: 'Melody as chord tones', text: 'A–G–C and G–F–E–F–E: every melody note on a strong beat is a note of the chord underneath (F, then G7, then C). The trill on F decorates the seventh of G7 as it resolves down to E.' },
            { bar: 5, label: 'Scales as melody', text: 'Four bars of running scales, one per chord, each starting a step lower than the last (A, G, F, E) — a <strong>sequence</strong> — while the left hand thins to single notes so the scales can shine.' }
          ],
          technique: [
            '<strong>Alberti bass</strong> — low–high–middle–high figuration that keeps a chord sounding while implying a pulse.',
            '<strong>Melody from chord tones</strong> with ornaments (the trill, the turn C–D in bar 2) on the strong beats.',
            '<strong>Descending sequence of scales</strong> (bars 5–8) — one idea, repeated a step lower each time.',
            '<strong>Textural contrast</strong> — the accompaniment changes from Alberti figuration to sparse notes exactly when the melody becomes busy.'
          ]
        },
        { type: 'text', html:
          '<h2>The same idea, turned into atmosphere</h2>' +
          '<p>Thirteen years later Beethoven took a rising broken chord — three notes, over and over — and made it not an accompaniment but the whole landscape. There is no Alberti bounce here: the triplets run continuously in the middle of the keyboard, the bass holds long octaves, and the melody, when it finally arrives, is a single repeated note. Texture <em>is</em> the expression.</p>'
        },
        { type: 'excerpt',
          id: 'moonlight-sonata',
          title: 'Piano Sonata No. 14, “Moonlight”',
          composer: 'Ludwig van Beethoven',
          work: 'Piano Sonata No. 14 in C♯ minor, Op. 27 No. 2 “Sonata quasi una fantasia” — I. Adagio sostenuto, bars 1–9',
          year: '1801',
          pedal: 1.2,
          why: '<p>Four bars of triplets before a single melody note: an introduction that is nothing but texture and harmony, and yet is instantly recognisable. It shows how an arpeggio pattern can carry a chord progression all by itself, how a bass line of slow octaves anchors it, and — in bar 3 — one of the most famous chromatic chords in the repertoire, the Neapolitan, colouring the darkness with a major chord from outside the key. Beethoven’s instruction was to play the whole piece “most delicately and without dampers”: the pedal held down, so that the harmonies blur into each other.</p>',
          note: 'Three layers: the melody (stems up, from bar 5), the triplet arpeggios, and the bass octaves. The tempo is slow; use the slider if you want to follow the triplets note by note.',
          abc:
'X:1\nT:Piano Sonata No. 14 "Moonlight" - I\nC:Ludwig van Beethoven\nM:C|\nL:1/8\nQ:1/4=54\nK:C#m\n%%score {(M T) | B}\nV:M clef=treble\nV:T clef=treble\nV:B clef=bass\n[V:M] x8 | x8 | x8 | x8 |\n[V:T] "C#m"(3G,CE (3G,CE (3G,CE (3G,CE | "C#m/B"(3G,CE (3G,CE (3G,CE (3G,CE | "A"(3A,CE (3A,CE "D (Neapolitan)"(3A,=DF (3A,DF | "G#7"(3G,^B,F (3G,CE (3G,CD (3F,B,D |\n[V:B] [C,C,,]8 | [B,,B,,,]8 | [A,,A,,,]4 [F,,F,,,]4 | [G,,G,,,]4 [G,,G,,,]4 |\n[V:M] z4 z2 !pp!G3/2 G/2 | G6 G3/2 G/2 | G4 A4 | G4 F2 B2 | E2 z2 z4 |]\n[V:T] "C#m"(3E,G,C (3G,CE (3G,CE (3G,CE | "G#7/B#"(3G,DF (3G,DF (3G,DF (3G,DF | "C#m"(3G,CE (3G,CE "F#m"(3A,CF (3A,CF | "E/G#"(3G,B,E (3G,B,E "B7"(3A,B,D (3A,B,D | "E"(3G,B,E (3G,B,E (3G,B,E (3G,B,E |]\n[V:B] [C,G,,C,,]8 | [^B,,G,,^B,,,]8 | [C,C,,]4 [F,,F,,,]4 | [B,,B,,,]4 [B,,B,,,]4 | [E,,E,,,]8 |]\n',
          listen: [
            { bar: 1, label: 'Texture as introduction', text: 'G♯–C♯–E, twelve times over two bars, while the bass octave moves from C♯ to B. Nothing else. The chord is C♯ minor, but you never hear it struck — only circled.' },
            { bar: 3, label: 'The Neapolitan chord', text: 'The bass drops to A and then F♯, and the triplets shift to A–D–F♯: a D major chord. D is not in C♯ minor; this major chord on the lowered second degree is the <strong>Neapolitan</strong>, a Baroque and Classical device for sudden, shadowed colour. It leads, as it must, to the dominant.' },
            { bar: 4, label: 'Dominant, and a suspension', text: 'G♯ in the bass with B♯ (the raised leading tone of C♯ minor) in the triplets: the dominant seventh. Listen to the F♯ hanging over the G♯ chord and resolving to E — a suspension — before the melody begins.' },
            { bar: 5, label: 'The melody: one note', text: 'A repeated G♯ in a dotted rhythm — long, short-long — over the unchanged triplets. Beethoven writes the dotted figure against triplets so that the melody floats slightly apart from the accompaniment.' },
            { bar: 7, label: 'Toward the relative major', text: 'The bass falls C♯–F♯–B–B–E: a chain of falling fifths that carries the music from C♯ minor to E major, its relative major, where the first phrase settles in bar 9.' }
          ],
          technique: [
            '<strong>Continuous triplet arpeggios</strong> as the basic texture — accompaniment promoted to foreground.',
            '<strong>Layered texture</strong> — bass octaves (harmony), triplets (motion), a slow melody on top; three speeds at once.',
            '<strong>Neapolitan sixth</strong> (♭II in first inversion) — a chromatic chord used purely for colour, resolving to V.',
            '<strong>Circle of fifths in the bass</strong> (C♯–F♯–B–E) to modulate smoothly to the relative major.',
            '<strong>Dotted rhythm against triplets</strong> — rhythmic independence between melody and accompaniment.'
          ]
        },
        { type: 'callout', kind: 'tip', title: 'Choosing a texture', html:
          '<p>Ask what job the accompaniment has. If the melody is the point, keep the pattern light and predictable (Alberti bass, oom-pah). If the <em>atmosphere</em> is the point, let the pattern fill the middle register and slow the harmony down (Moonlight, Bach’s prelude). Change the texture when you want the listener to notice a new section — it works faster than changing the key.</p>'
        },
        { type: 'toolkit', items: [
          'Write the chords as blocks first; then choose a <strong>pattern</strong> and apply it to every chord in turn.',
          'Alberti bass: <strong>root – fifth – third – fifth</strong>. Keep the pattern within one hand’s reach and it will sound natural.',
          'For atmosphere, use <strong>triplets or sextuplets</strong> in the middle register and long bass notes underneath.',
          'Add a <strong>Neapolitan</strong>: in a minor key, play the major chord on the lowered second degree (in A minor: B♭ major) and resolve it to V.',
          'Vary texture at <strong>section boundaries</strong> — it is the cheapest way to make a form audible.',
          'Give the melody a rhythm that <strong>differs</strong> from the accompaniment (dotted against triplets, long notes against sixteenths).'
        ] },
        { type: 'exercise', html:
          '<p>Take the eight bars you wrote for Lesson 6 and rewrite the left hand three times in the <a href="#/workshop">workshop</a>: as block chords, as Alberti bass, and as continuous triplet arpeggios (use <code>(3</code> before three eighth notes). Keep the melody identical. Which version makes the melody easiest to hear? Which is the most atmospheric? Then insert one Neapolitan chord (in G major, that is A♭ major) before your final cadence.</p>'
        }
      ]
    }
  ]
});

/* Module 3 — Colour and style */
MT.registerModule({
  id: 'color',
  title: 'Module III · Colour and style',
  blurb: 'Beyond major and minor: modes and pentatonics, chromatic voice leading, seventh-chord colour, and the syncopated groove that led to jazz.',
  lessons: [

    /* ------------------------------------------------------------------ */
    {
      id: 'modes-and-pentatonic',
      title: 'Modes and the pentatonic scale',
      subtitle: 'Older than major and minor — the scales of folk song, heard in “Scarborough Fair” and “Amazing Grace”.',
      minutes: 18,
      summary: 'The seven church modes, the Dorian sixth, and the five-note scale behind half the world’s melodies.',
      blocks: [
        { type: 'text', html:
          '<h2>Seven scales hiding in the white keys</h2>' +
          '<p>Play the white keys from C to C and you get the major scale. Start on D instead, still using only white keys, and the pattern of whole and half steps shifts: the result is a <strong>mode</strong>. There are seven, one for each starting note. Two of them are our old friends — Ionian is the major scale, Aeolian the natural minor — and the other five each have a distinctive flavour note:</p>' +
          '<ul><li><strong>Dorian</strong> (from D): a minor scale with a <em>raised sixth</em>. Minor, but hopeful — the sound of English and Celtic folk song, and of a great deal of jazz and rock.</li>' +
          '<li><strong>Mixolydian</strong> (from G): a major scale with a <em>lowered seventh</em>. Bright but relaxed; blues, bagpipes, and countless rock riffs.</li>' +
          '<li><strong>Lydian</strong> (from F): major with a <em>raised fourth</em> — floating, magical; a film-score favourite.</li>' +
          '<li><strong>Phrygian</strong> (from E): minor with a <em>lowered second</em> — dark, Spanish.</li>' +
          '<li><strong>Locrian</strong> (from B): so unstable it is almost never used as a key.</li></ul>' +
          '<p>Modal melodies feel different from major-key ones for one main reason: without a raised leading tone, chords do not pull toward the tonic the way V7 does. Modal music drifts and circles rather than driving to cadences.</p>'
        },
        { type: 'figure', caption: '<strong>Figure 1.</strong> Four modes all starting on D. Play them in order and listen to the notes that change: the seventh (C♯→C), then the third (F♯→F), then the sixth (B→B♭). Each lowered note darkens the scale one shade.', abc:
'X:1\nM:4/4\nL:1/4\nQ:1/4=126\nK:D\n"^D major (Ionian)"D E F G | A B c d |\nK:Dmix\n"^D Mixolydian - lowered 7th"D E F G | A B c d |\nK:Ddor\n"^D Dorian - lowered 3rd and 7th"D E F G | A B c d |\nK:Dm\n"^D Aeolian (natural minor) - lowered 3rd, 6th, 7th"D E F G | A B c d |]\n'
        },
        { type: 'excerpt',
          id: 'scarborough-fair',
          title: 'Scarborough Fair',
          composer: 'Traditional',
          work: 'English ballad, in D Dorian',
          year: '17th–19th century',
          pedal: 0.4,
          why: '<p>The textbook Dorian melody. It sits in D minor territory but keeps insisting on B <em>natural</em> — the raised sixth that turns the chord on the fourth degree into G major instead of G minor. There is no C♯ anywhere: the tune ends by drifting down C–D onto the tonic rather than being pulled there by a leading tone. Play it, then imagine it with a C♯ before the last note; the difference is the whole distinction between modal and tonal.</p>',
          note: 'Melody with the guitar chords a folk singer would use. Note the B natural in bar 7 (marked) and the total absence of C♯.',
          abc:
'X:1\nT:Scarborough Fair\nC:Traditional\nM:3/4\nL:1/4\nQ:1/4=104\nK:Ddor\n"Dm"D2 D | A2 A | "C"E3/2 F/2 E | "Dm"D3- | D A c | d2 c | "G"A "^Dorian 6th"B G | "Dm"A3- |\nA2 d | d2 d | "F"c2 A | A G F | "C"E C2- | C3 | "Dm"D2 A | "F"G2 F | "C"E D C | "Dm"D3- | D3 |]\n',
          listen: [
            { bar: 1, label: 'Open fifths', text: 'D–D, A–A: the tune begins on the two most stable notes of the mode, like a drone. Folk melodies often outline the bare fifth before adding colour.' },
            { bar: 3, label: 'The minor third', text: 'E–F–E–D: F natural tells you the scale is a minor kind — but which minor? Wait for the sixth.' },
            { bar: 7, label: 'B natural: the Dorian signature', text: 'A–B–G over a G major chord. In D natural minor this would be B♭ and G minor. The bright B natural against a minor tonic is the Dorian colour in one note.' },
            { bar: 13, label: 'C natural: no leading tone', text: 'E–C, then C held: the seventh degree is a whole step below the tonic and does not pull upward. The phrase relaxes onto C instead of straining to D.' },
            { bar: 17, label: 'The modal ending', text: 'E–D–C–D: the melody circles down through the natural seventh and settles on D. A tonal composer would harmonise this with A major (C♯); the mode says otherwise.' }
          ],
          technique: [
            '<strong>Dorian mode</strong> — minor third and seventh, major sixth.',
            '<strong>Modal harmony</strong> — chords built from the mode’s own notes (Dm, C, G major, F) with no dominant seventh.',
            '<strong>Drone-like opening</strong> on the tonic and fifth.',
            '<strong>Cadence by descent</strong> (C–D) rather than by leading tone.'
          ]
        },
        { type: 'text', html:
          '<h2>Five notes are enough</h2>' +
          '<p>Remove the two half steps from a major scale — the fourth and seventh degrees — and the remaining five notes form the <strong>major pentatonic</strong> scale: on G, that is G A B D E. With no half steps left there are no dissonant clashes between any two notes, which is why pentatonic melodies sound so open and why the scale appears in music from China, West Africa, Scotland, the Andes and the American South. The same five notes, started from E, give the <strong>minor pentatonic</strong> — the scale of the blues and of rock guitar.</p>'
        },
        { type: 'figure', caption: '<strong>Figure 2.</strong> The G major pentatonic scale and its relative, E minor pentatonic: the same five notes, different home. Play any of these notes in any order over a G chord and nothing will sound wrong — which is both the scale’s charm and its limitation.', abc:
'X:1\nM:4/4\nL:1/4\nQ:1/4=120\nK:G\n"^G major pentatonic"G A B d | e g3 | "^E minor pentatonic (same notes)"E G A B | d e3 |]\n'
        },
        { type: 'excerpt',
          id: 'amazing-grace',
          title: 'Amazing Grace',
          composer: 'Traditional',
          work: 'Hymn tune “New Britain” (Virginia Harmony, 1831), words by John Newton',
          year: '1831',
          pedal: 0.4,
          why: '<p>Sing it and count the notes you use: G, A, B, D, E — five, never C or F♯. Amazing Grace is entirely major-pentatonic, which is why it can be sung by a crowd who have never heard each other and still sound in tune, and why it slides so easily between hymn, spiritual, bagpipe lament and blues. It also shows the pentatonic scale’s favourite move: leaps of a third and a fourth that would be awkward in a seven-note scale sound perfectly natural here, because there are no half steps to bump into.</p>',
          note: 'Melody with the words; chord symbols show a simple I–IV–V harmonisation.',
          abc:
'X:1\nT:Amazing Grace\nC:Traditional\nM:3/4\nL:1/4\nQ:1/4=80\nK:G\nD | "G"G2 B/2G/2 | B2 A | "C"G2 E | "G"D2 D | G2 B/2G/2 | "D"B2 A | "G"d2 B | d3/2 B/2 d/2 B/2 |\nw: A- ma- zing_ grace how sweet the sound that saved a_ wretch like me I once_ was_\n"G"G2 D | "C"E3/2 G/2 G/2 E/2 | "G"D2 D | G2 B/2G/2 | "D"B2 A | "G"G3 |]\nw: lost but now_ am_ found was blind but_ now I see\n',
          listen: [
            { bar: 0, label: 'The pentatonic leap', text: 'D up to G, a perfect fourth, then G–B–G — a third up and back. Two bars in and every interval has been a leap, yet it sounds effortless.' },
            { bar: 3, label: 'Skipping the fourth degree', text: 'G–E–D: the line falls from G to E without touching F♯, and from E to D without touching C. The gaps are where the missing scale degrees would be.' },
            { bar: 7, label: 'The peak', text: 'The high D on “me”, then D–B–D–B: the tune’s climax uses the two notes furthest apart in the scale, still without a half step in sight.' },
            { bar: 12, label: 'Ending without a leading tone', text: 'The last phrase descends B–A–G. No F♯ anywhere: the tonic is reached by step from above. A pentatonic melody never needs a leading tone.' }
          ],
          technique: [
            '<strong>Major pentatonic melody</strong> — five notes, no half steps.',
            '<strong>Leaps of thirds and fourths</strong> as the normal way of moving, rather than steps.',
            '<strong>Gapped scale</strong> — the missing degrees (4 and 7) are exactly the ones that would create dissonance.',
            '<strong>Pickup-based phrasing</strong> — each line begins on a weak beat and lands on a downbeat.'
          ]
        },
        { type: 'callout', kind: 'tip', title: 'Choosing a scale for a mood', html:
          '<p>Major: bright and settled. Natural minor: sad. Dorian: minor with a lift. Mixolydian: major that refuses to finish. Lydian: wonder. Pentatonic: open air, timeless, everyone can sing it. Try writing the same four-bar melody in three of these scales — it is the fastest way to learn what each one does.</p>'
        },
        { type: 'toolkit', items: [
          'To write in a mode, <strong>avoid the leading tone</strong> and let melodies end by step from above (7→1 with a whole step) or from below via the second degree.',
          'Lean on the <strong>flavour note</strong> — the raised sixth in Dorian, the lowered seventh in Mixolydian — and put it over a chord that shows it off.',
          'Use <strong>modal chords</strong>: in D Dorian, G major (IV) and C major (♭VII) are the colours; avoid A major with C♯.',
          'For a pentatonic tune, write it on the <strong>black keys</strong> (they form F♯ major pentatonic) and transpose later: it is impossible to hit a wrong note.',
          'Pentatonic melodies love <strong>leaps</strong>; give them long notes at the ends of phrases to breathe.'
        ] },
        { type: 'exercise', html:
          '<p>In the <a href="#/workshop">workshop</a>, set <code>K:Ddor</code> and write an eight-bar melody in 3/4 that uses B natural at least twice and never uses C♯. Harmonise it with only Dm, C, G and F chords (write chord symbols in quotes). Then set <code>K:G</code> and write a second melody using only G A B D E. Ask a friend to sing back each one after two hearings — the pentatonic one will win.</p>'
        }
      ]
    },

    /* ------------------------------------------------------------------ */
    {
      id: 'chromatic-voice-leading',
      title: 'Chromatic voice leading',
      subtitle: 'A melody that barely moves over chords that never stop sinking — Chopin’s Prelude in E minor.',
      minutes: 20,
      summary: 'Half-step motion in the inner voices, harmony as a slow slide rather than a progression, and the power of a static melody.',
      blocks: [
        { type: 'text', html:
          '<h2>Moving one voice at a time</h2>' +
          '<p>In Lesson 5 you heard Bach connect chords by moving voices the shortest possible distance. Push that idea to its limit and you get <strong>chromatic voice leading</strong>: from one chord to the next only <em>one</em> voice moves, and it moves by a half step. The result no longer sounds like a sequence of separate chords with names; it sounds like a single sonority slowly changing colour, like light through moving clouds. Roman numerals struggle to describe it — the chords often have no clear function — and that is the point. Harmony here is a texture, not a grammar.</p>' +
          '<p>The technique needs something steady to measure the movement against. Chopin gives it a melody that hardly moves at all.</p>'
        },
        { type: 'excerpt',
          id: 'chopin-prelude-e-minor',
          title: 'Prelude in E minor',
          composer: 'Frédéric Chopin',
          work: 'Preludes, Op. 28 — No. 4 in E minor (Largo), bars 1–13',
          year: '1839',
          pedal: 0.6,
          why: '<p>The right hand repeats a single B for four bars; the left hand plays the same eighth-note chords throughout. Everything that happens, happens by one note in the chord slipping down a half step — E to D♯, G to F♯, F♯ to F natural — while the others hold. It is the clearest example in the repertoire of harmony generated by voice leading alone, and it is devastating: played at Chopin’s own funeral, it turns a technical idea into grief. For a composer it is a lesson in how little needs to change for everything to change.</p>',
          note: 'The first phrase, up to the half cadence. Follow the left-hand chords on the keyboard: watch which single key changes from one chord to the next.',
          abc:
'X:1\nT:Prelude in E minor, Op. 28 No. 4\nC:Frederic Chopin\nM:C|\nL:1/8\nQ:1/4=60\nK:Em\n%%score {RH | LH}\nV:RH clef=treble\nV:LH clef=bass\n[V:RH] !p!B,3/2B/2 | "Em"B6 c2 | B6 c2 | B6 c2 | B6 _B2 |\n[V:LH] z2 | [G,B,E][G,B,E][G,B,E][G,B,E] [G,B,E][G,B,E][G,B,E][G,B,E] | [F,A,E][F,A,E][F,A,E][F,A,E] [F,A,^D][F,A,D][F,A,D][F,A,D] | [=F,A,^D][F,A,D][F,A,D][F,A,D] [F,A,=D][F,A,D] [F,^G,D][F,G,D] | [E,^G,D][E,G,D][E,G,D][E,G,D] [E,=G,D][E,G,D] [E,G,^C][E,G,C] |\n[V:RH] A6 =B2 | A6 B2 | A6 B3/2A/2 | A6 ^G2- |\n[V:LH] [E,G,=C][E,G,C][E,G,C][E,G,C] [E,F,C][E,F,C][E,F,C][E,F,C] | [E,F,C][E,F,C][E,F,C][E,F,C] [^D,F,C][D,F,C][D,F,C][D,F,C] | [=D,F,C][D,F,C][D,F,C][D,F,C] [D,F,C][D,F,C][D,F,C][D,F,C] | [D,=F,C][D,F,C][D,F,C][D,F,C] "B°/D"[D,F,B,][D,F,B,][D,F,B,][D,F,B,] |\n[V:RH] ^G2 A B d c E A | "Am"F6 A2 | F6 {B}A2 | =G F C B, ^D F (3dcB | "Em"B6 c2 |]\n[V:LH] [C,E,B,][C,E,B,] [C,E,A,][C,E,A,][C,E,A,][C,E,A,][C,E,A,][C,E,A,] | [B,,E,A,][B,,E,A,] "B7"[B,,^D,A,][B,,D,A,] "Am"[C,E,A,][C,E,A,][C,E,A,][C,E,A,] | "B7"[B,,^D,A,][B,,D,A,][B,,D,A,][B,,D,A,] "Am"[C,E,A,][C,E,A,][C,E,A,][C,E,A,] | "B7"[B,,^D,A,]2 z2 z4 | [G,B,E][G,B,E][G,B,E][G,B,E] [G,B,E][G,B,E][G,B,E][G,B,E] |]\n',
          listen: [
            { bar: 1, label: 'A static melody', text: 'B, held, with a small upper-neighbour turn to C at the end of each bar. The melody is a fixed point; the harmony will move around it.' },
            { bar: 2, label: 'The first slip', text: 'From E minor (G–B–E) the top note E stays and the bottom two slide: G→F♯, B→A. Then, half-way through the bar, E→D♯. Each change is a single half step. Watch the keyboard: one lit key moves at a time.' },
            { bar: 3, label: 'Chromatic descent', text: 'F♯→F natural, D♯→D, then G♯ appears: the chord has no name you could usefully give it. It is a sonority sinking by half steps.' },
            { bar: 4, label: 'The melody bends', text: 'The right hand finally moves — down a half step to B♭, the first chromatic note in the melody — because the harmony has reached a chord that makes B itself sound wrong. Voice leading pulls the tune along.' },
            { bar: 8, label: 'The tune breaks free', text: 'After seven bars of near-stasis, an expressive flourish: A–B–D–C–E–A, a leap and a fall. Restraint makes the outburst count.' },
            { bar: 10, label: 'Harmony returns', text: 'For the first time there are recognisable functional chords: B7 alternating with A minor, the dominant of E minor tugging against its neighbour — and then, in bar 12, B7 alone, with a rest. A half cadence: the phrase ends on a question, and the whole thing starts again.' }
          ],
          technique: [
            '<strong>Chromatic voice leading</strong> — one voice at a time descending by half step while the others hold.',
            '<strong>Static melody over moving harmony</strong> — a repeated B that becomes a different interval against each new chord.',
            '<strong>Non-functional harmony</strong> — chords chosen for their voice leading, not their Roman-numeral role, until the cadence.',
            '<strong>Ostinato accompaniment</strong> — unchanging repeated eighth-note chords as a neutral background.',
            '<strong>Delayed release</strong> — the melodic flourish in bar 8 arrives only after seven bars of restraint.'
          ]
        },
        { type: 'figure', caption: '<strong>Figure 1.</strong> The principle isolated: a C major chord whose voices are lowered one at a time by a half step. Some of the resulting sonorities have names and some don’t — listen rather than label — but after three moves you have arrived at B major, a half step below where you started, without a single voice ever leaping. This is how film composers slip between distant keys without a bump.', abc:
'X:1\nM:4/4\nL:1/2\nQ:1/4=80\nK:C\n%%score {RH | LH}\nV:RH clef=treble\nV:LH clef=bass\n[V:RH] "^start: C major"[EGc] "^G sinks"[E^Fc] | "^E sinks"[_E^Fc] "^C sinks"[_E^FB] | "^= B major"[_E^FB] "^back home"[=EGc] |]\n[V:LH] C,2 | C, B,, | B,, C, |]\n'
        },
        { type: 'callout', kind: 'why', title: 'Why it works on the listener', html:
          '<p>Because only one thing changes at a time, the ear can follow every move and predicts the next: “surely the next voice will also fall.” The music keeps confirming the prediction, a little lower each time, until the tension of <em>never resolving</em> is unbearable. Chopin cashes it in with the flourish in bar 8 and the B7 cadence — and then makes you go through it all again.</p>'
        },
        { type: 'toolkit', items: [
          'Write a chord in three or four voices, then <strong>lower one voice by a half step</strong>. Repeat with a different voice. Don’t name the chords until later.',
          'Keep the melody <strong>still</strong> (one note, or a tiny turn) while the harmony slides: the ear measures the slide against the fixed note.',
          'Alternate <strong>free-floating</strong> chromatic passages with a moment of <strong>real</strong> harmony (a V7) so the listener never loses the key entirely.',
          'Use a <strong>repeated-chord ostinato</strong> to make the changes audible; busy accompaniments hide voice leading.',
          'Save a <strong>melodic outburst</strong> for after a long stretch of restraint.'
        ] },
        { type: 'exercise', html:
          '<p>In the <a href="#/workshop">workshop</a>, write a left hand of repeated eighth-note chords (<code>[G,B,E][G,B,E]…</code>) for eight bars, starting from E minor. Change exactly one note by a half step every half bar, always downward. Over it, hold a single B in the right hand with a small turn at the end of each bar. When it stops sounding good, you have found the chord Chopin would have escaped from with a flourish — write one.</p>'
        }
      ]
    },

    /* ------------------------------------------------------------------ */
    {
      id: 'seventh-chords-and-colour',
      title: 'Seventh chords and harmonic colour',
      subtitle: 'Chords that don’t want to resolve — Satie’s Gymnopédie No. 1 and the birth of “atmosphere” harmony.',
      minutes: 18,
      summary: 'Major, minor and dominant sevenths as colours in their own right; ostinato harmony; melody in a mode over a static loop.',
      blocks: [
        { type: 'text', html:
          '<h2>The seventh as a colour, not a tension</h2>' +
          '<p>In Bach and Mozart a seventh chord is a promise: the dissonant seventh must fall by step to the next chord. From the late nineteenth century on, composers started to enjoy the seventh <em>for its own sake</em>. A <strong>major seventh</strong> chord (C–E–G–B) is soft-focus and dreamy; a <strong>minor seventh</strong> (D–F–A–C) is mellow; a <strong>dominant seventh</strong> left unresolved becomes bluesy. Jazz harmony is built from this idea: every chord is at least four notes, and none of them is obliged to go anywhere.</p>'
        },
        { type: 'figure', caption: '<strong>Figure 1.</strong> Five seventh chords on C and a suspended chord. Notice that none of them sounds “wrong” on its own; each is a distinct colour. The dominant seventh is the only one that sounds as if it is waiting to move.', abc:
'X:1\nM:4/4\nL:1/2\nQ:1/4=84\nK:C\n"Cmaj7"[CEGB] "C7"[CEG_B] | "Cm7"[C_EG_B] "Cm7b5"[C_E_G_B] | "Cdim7"[C_E_G_A] "Csus4"[CF=G] |]\nw: major~7th dominant~7th minor~7th half-diminished diminished~7th suspended~4th\n'
        },
        { type: 'excerpt',
          id: 'satie-gymnopedie-1',
          title: 'Gymnopédie No. 1',
          composer: 'Erik Satie',
          work: 'Trois Gymnopédies — No. 1, “Lent et douloureux”, bars 1–21',
          year: '1888',
          pedal: 1.1,
          why: '<p>Two chords — G major seventh and D major seventh — swing back and forth like a slow pendulum for sixteen bars and never resolve, because there is nothing to resolve to: the sevenths are the point. Above them a melody wanders in D major with a modal, slightly aimless grace. Satie called it “furniture music”; today we would say ambient. It is the moment harmony stopped being a journey and became a place — the direct ancestor of Debussy, of cool jazz voicings and of most film scoring.</p>',
          note: 'Melody (upper voice), the off-beat chords (also on the upper staff) and the bass. Chord symbols show what each bar adds up to: bass note plus chord.',
          abc:
'X:1\nT:Gymnopedie No. 1\nC:Erik Satie\nM:3/4\nL:1/4\nQ:1/4=72\nK:D\n%%score {(M C) | B}\nV:M clef=treble\nV:C clef=treble\nV:B clef=bass\n[V:M] "Gmaj7"z3 | "Dmaj7"z3 | "Gmaj7"z3 | "Dmaj7"z3 | "Gmaj7"z f a | "Dmaj7"g f c | "Gmaj7"B c d | "Dmaj7"A3 |\n[V:C] z [B,DF]2 | z [A,CF]2 | z [B,DF]2 | z [A,CF]2 | z [B,DF]2 | z [A,CF]2 | z [B,DF]2 | z [A,CF]2 |\n[V:B] G,,3 | D,,3 | G,,3 | D,,3 | G,,3 | D,,3 | G,,3 | D,,3 |\n[V:M] "Gmaj7"F3- | "Dmaj7"F3- | "Gmaj7"F3- | "Dmaj7"F3 | "Gmaj7"z f a | "Dmaj7"g f c | "Gmaj7"B c d | "Dmaj7"A3 |\n[V:C] z [B,DF]2 | z [A,CF]2 | z [B,DF]2 | z [A,CF]2 | z [B,DF]2 | z [A,CF]2 | z [B,DF]2 | z [A,CF]2 |\n[V:B] G,,3 | D,,3 | G,,3 | D,,3 | G,,3 | D,,3 | G,,3 | D,,3 |\n[V:M] "F#m"c3 | "Bm"f3 | "Em"E3- | "Em7"E3- | "Dm"E3 |]\n[V:C] z [A,CF]2 | z [B,DF]2 | z [G,B,]2 | z [B,DG]2 | z [=F,A,D]2 |]\n[V:B] F,,3 | B,,,3 | E,,3 | E,,3 | D,,3 |]\n',
          listen: [
            { bar: 1, label: 'The pendulum', text: 'Bass G with B–D–F♯ above: G major seventh. Then bass D with A–C♯–F♯: D major seventh. Two chords, a fifth apart, each with an unresolved major seventh, rocking on an off-beat rhythm (rest–chord). This is the whole accompaniment.' },
            { bar: 5, label: 'The melody enters', text: 'F♯–A–G–F♯–C♯–B–C♯–D–A: a long descending arc in D major with no dominant pull at all. It floats over both chords because it uses only notes they share or neighbour.' },
            { bar: 9, label: 'A held F♯', text: 'Four bars on a single note. Against Gmaj7 the F♯ is the seventh (tense, sweet); against Dmaj7 it is the third (restful). The note doesn’t move — the chords beneath it change what it means.' },
            { bar: 17, label: 'The harmony finally travels', text: 'After sixteen bars the bass leaves its two notes: F♯ minor, B minor, E minor, E minor seventh — a chain of falling fifths that sounds like a sigh because it arrives so late.' },
            { bar: 21, label: 'A modal shadow', text: 'D minor — with F natural — under a melody that has been in D major all along. The borrowed minor chord is the darkest moment so far, and it is a single accidental.' }
          ],
          technique: [
            '<strong>Major seventh chords as stable sonorities</strong> — dissonance used as colour, never resolved.',
            '<strong>Two-chord ostinato</strong> — a harmonic loop as the foundation of a whole section.',
            '<strong>Off-beat chord placement</strong> (rest on the downbeat) for a weightless waltz feel.',
            '<strong>Melody as a slow arc</strong> across the loop, with long held notes that change meaning as the chords change.',
            '<strong>Modal mixture</strong> — a minor chord borrowed from D minor (F natural) for a momentary shadow.'
          ]
        },
        { type: 'callout', kind: 'tip', title: 'Voicing sevenths', html:
          '<p>Seventh chords sound best when the seventh and the root are <em>not</em> adjacent in the same octave: Satie puts G in the bass and F♯ a tenth and more above it. Spread the chord — root low, the colourful notes high — and even a dissonant seventh sounds like velvet. Stack it tightly and it sounds like a mistake.</p>'
        },
        { type: 'toolkit', items: [
          'Add a <strong>major seventh</strong> to I and IV for a dreamy colour; add a <strong>minor seventh</strong> to ii, iii and vi for warmth.',
          'Build a section from a <strong>two-chord loop</strong> and write a long melody across it, rather than changing chords every bar.',
          'Put the chord on the <strong>off-beat</strong> and the bass on the downbeat: instant lightness.',
          'Hold a melody note across a chord change and let the <strong>harmony re-colour it</strong>.',
          'Borrow one chord from the <strong>parallel minor</strong> (in D major: D minor, G minor or B♭ major) for a moment of shade.'
        ] },
        { type: 'exercise', html:
          '<p>Load the “Four-chord loop” template in the <a href="#/workshop">workshop</a> and turn every chord into a seventh chord: Cmaj7 (add B), Gmaj7 (add F♯), Am7 (add G), Fmaj7 (add E). Write a slow melody in half notes and quarter notes that holds notes across the bar lines. Then replace the F major chord with F <em>minor</em> (A♭ instead of A) and listen to the shadow fall.</p>'
        }
      ]
    },

    /* ------------------------------------------------------------------ */
    {
      id: 'syncopation-and-groove',
      title: 'Syncopation and groove',
      subtitle: 'Putting the accent where the beat isn’t — Scott Joplin’s “The Entertainer” and the rhythm that became jazz.',
      minutes: 18,
      summary: 'Syncopation, ties across the beat, the oom-pah bass, secondary dominants in a rag, and the feel of ragtime.',
      blocks: [
        { type: 'text', html:
          '<h2>Accents against the grain</h2>' +
          '<p><strong>Syncopation</strong> is any accent that falls where the meter does not expect it: on a weak beat, or between beats. The trick only works against a steady pulse, so syncopated music always has two layers — a rock-steady bass or drum part that states the beat, and a melody that plays around it. The listener’s body keeps the beat; the melody keeps pulling against it; the friction is the groove.</p>' +
          '<p>Ragtime, born in the 1890s from African-American dance music, made this the whole point of a piece: a left hand marching in strict “oom-pah” (bass note, chord, bass note, chord) under a right hand full of off-beat accents and notes tied across the beat. Scott Joplin, its greatest composer, wrote rags as carefully constructed as any Chopin waltz.</p>'
        },
        { type: 'figure', caption: '<strong>Figure 1.</strong> The same notes straight and then syncopated. In the second version the C arrives a sixteenth early each time and is tied across the beat, so the accent lands between the beats of the left hand’s steady march. Count “1 e & a 2 e & a” along with the cursor.', abc:
'X:1\nM:2/4\nL:1/16\nQ:1/4=84\nK:C\n%%score {RH | LH}\nV:RH clef=treble\nV:LH clef=bass\n[V:RH] "^straight"E2 c2 E2 c2 | E2 c2 E2 c2 | "^syncopated"E c2 E c2 E c- | c4 z4 |]\n[V:LH] C,2 [E,G,C]2 G,,2 [E,G,C]2 | C,2 [E,G,C]2 G,,2 [E,G,C]2 | C,2 [E,G,C]2 G,,2 [E,G,C]2 | C,2 [E,G,C]2 G,,2 [E,G,C]2 |]\n'
        },
        { type: 'excerpt',
          id: 'the-entertainer',
          title: 'The Entertainer',
          composer: 'Scott Joplin',
          work: 'A Rag Time Two Step — introduction and first strain',
          year: '1902',
          pedal: 0.25,
          tempoScale: 1,
          why: '<p>The most famous rag ever written, and a complete lesson in groove. The left hand never once syncopates; every accent in the right hand is placed against it — sixteenths tied across the beat, chords landing between the bass notes. Underneath the swagger the harmony is Classical and clean: I, IV, V7, a secondary dominant (D7 leading to G7) and a chromatic run-up in octaves. Joplin insisted that ragtime was never to be played fast; the rhythm does the work.</p>',
          note: 'Introduction (four bars of octaves tumbling down the keyboard) and the sixteen-bar first strain. The tempo is Joplin’s own “not fast”.',
          abc:
'X:1\nT:The Entertainer\nC:Scott Joplin\nM:2/4\nL:1/16\nQ:1/4=84\nK:C\n%%score {RH | LH}\nV:RH clef=treble\nV:LH clef=bass\n[V:RH] "^Intro"[dd\'][ee\'][cc\'][Aa]- [Aa][Bb][Gg]2 | [Dd][Ee][Cc][A,A]- [A,A][B,B][G,G]2 | z8 | G,2 z2 "G"[GBdg]2 D^D |\n[V:LH] z8 | z8 | [D,D][E,E][C,C][A,,A,]- [A,,A,][B,,B,][A,,A,][_A,,_A,] | G,,2 z2 [G,,,G,,]2 [G,B,]2 |\n[V:RH] "C"E c2 E c2 E c- | c4- c [cec\'] [dfd\'] [^d^f^d\'] | "G7"[ege\'] [cec\'] [dfd\'] [ege\']- [ege\'] [Bdb] [dfd\']2 | "C"[cec\']4- [cec\']2 D ^D |\n[V:LH] C,2 [E,G,C]2 [G,,G,]2 [G,_B,C]2 | [F,,F,]2 [A,C]2 [E,,E,]2 [G,C]2 | G,,2 [E,G,C]2 G,,2 [F,G,B,]2 | C,2 [E,G,C]2 [E,G,C]2 [G,B,]2 |\n[V:RH] "C"E c2 E c2 E c- | c4- c2 "F"[Aca] [Gcg] | "D7"[^Fc^f] [Aa] [cc\'] [ee\']- [ee\'] [dd\'] [cc\'] [Aa] | "G7"[dfd\']4- [dfd\']2 D ^D |\n[V:LH] C,2 [E,G,C]2 [G,,G,]2 [G,_B,C]2 | [F,,F,]2 [A,C]2 [E,,E,]2 [_E,,_E,]2 | [D,,D,]2 [D,^F,A,C]2 D,2 [F,A,C]2 | [G,B,]2 [G,,G,]2 [A,,A,]2 [B,,B,]2 |\n[V:RH] "C"E c2 E c2 E c- | c4- c [cec\'] [dfd\'] [^d^f^d\'] | "G7"[ege\'] [cec\'] [dfd\'] [ege\']- [ege\'] [Bdb] [dfd\']2 | "C"[cec\']4- [cec\']2 [cc\'] [dd\'] |\n[V:LH] C,2 [E,G,C]2 [G,,G,]2 [G,_B,C]2 | [F,,F,]2 [A,C]2 [E,,E,]2 [G,C]2 | G,,2 [E,G,C]2 G,,2 [F,G,B,]2 | C,2 [E,G,C]2 [G,CE]2 z2 |\n[V:RH] "C7"[ee\'] [cc\'] [dd\'] [ee\']- [ee\'] [cc\'] [dd\'] [cc\'] | "F"[ee\'] [cc\'] [dd\'] [ee\']- "Fm"[ee\'] [cc\'] [dd\'] [cc\'] | "C"[ege\'] [cec\'] [dfd\'] [ege\']- "G7"[ege\'] [Bdb] [dfd\']2 | "C"[cec\']6 z2 |]\n[V:LH] [C,,C,]2 [G,CE]2 [_B,,_B,]2 [G,CE]2 | [A,,A,]2 [A,CF]2 [_A,,_A,]2 [A,CF]2 | [G,,G,]2 [G,CE]2 G,,2 [G,B,]2 | [C,G,C]2 [G,,G,]2 [C,,C,]2 z2 |]\n',
          listen: [
            { bar: 1, label: 'The introduction', text: 'A four-note figure in octaves, played three times, each an octave lower — a straight fall down the keyboard. Even here there is a tie across the beat (the A), a hint of what is coming.' },
            { bar: 4, label: 'The chromatic pickup', text: 'D–D♯: two sixteenths that slide up into the strain’s first note E. Chromatic approach notes like this are a ragtime fingerprint — and a jazz one.' },
            { bar: 5, label: 'Syncopation proper', text: 'E–C–E–C–E–C with the C landing a sixteenth <em>early</em> every time and tied over the beat. Meanwhile the left hand walks C, chord, G, chord in strict time. Set the tempo to 70% and feel where the accents fall.' },
            { bar: 6, label: 'Chromatic run-up in octaves', text: 'C–D–D♯ in octaves with a third inside — a chromatic scale fragment leading into the E of the next bar. Sixteenth-note octaves against the oom-pah bass: the bar is pure rhythm.' },
            { bar: 11, label: 'A secondary dominant', text: 'F♯ in the bass and the right hand arpeggiates F♯–A–C–E: a D7 chord, the dominant of G. It resolves to G7 in the next bar, which resolves to C. Two dominants in a row — the same trick as Bach’s bar 6.' },
            { bar: 17, label: 'Stop-time and the minor subdominant', text: 'A C7 chord in the bass, then F major sliding to F <em>minor</em> (A♭ in the bass) — a borrowed chord for a moment of shadow before the final cadence, exactly like Satie’s D minor.' }
          ],
          technique: [
            '<strong>Syncopation by anticipation</strong> — notes arriving a sixteenth early and tied across the beat.',
            '<strong>Oom-pah left hand</strong> — bass note on the beat, chord on the off-beat, never syncopated: the ruler against which the syncopation is measured.',
            '<strong>Chromatic approach notes</strong> (D–D♯–E) and chromatic octave runs.',
            '<strong>Secondary dominant chain</strong> — D7 → G7 → C in bars 11–13.',
            '<strong>Borrowed minor subdominant</strong> (F minor in C major) before the cadence.',
            '<strong>Sixteen-bar strain</strong> — the rag’s standard unit, built from two eight-bar periods.'
          ]
        },
        { type: 'callout', kind: 'why', title: 'Why the left hand never syncopates', html:
          '<p>Syncopation is a relationship, not a rhythm. If both hands played off the beat, there would be no beat to be off. Joplin’s rule — and the rule of every funk bass line and every drum kit since — is that one layer states the pulse plainly so that the other can contradict it. Groove is disagreement between two parts that trust each other.</p>'
        },
        { type: 'toolkit', items: [
          'Write the <strong>bass first</strong>, strictly on the beat: bass note, chord, bass note, chord.',
          'Write the melody straight, then <strong>move some notes a sixteenth early</strong> and tie them across the beat.',
          'Put an accent (a chord, a higher note) on the <strong>“and”</strong> of the beat, never on every beat.',
          'Use <strong>chromatic approach notes</strong> from a half step below a chord tone.',
          'Chain <strong>secondary dominants</strong> (D7 → G7 → C) for a strong run-up to a cadence.',
          'Keep the tempo <strong>moderate</strong>: syncopation needs room to be felt.'
        ] },
        { type: 'exercise', html:
          '<p>In the <a href="#/workshop">workshop</a>, set <code>M:2/4</code> and <code>L:1/16</code>. Write four bars of oom-pah bass in C (<code>C,2 [E,G,C]2 G,,2 [E,G,C]2</code>) and above it a melody in straight eighth notes. Then rewrite the melody so that at least four notes arrive a sixteenth early and are tied over the beat (<code>E c2 E c2 E c-</code>). Play both versions back to back. Finally, add a D7 bar before a G7 bar before your final C.</p>'
        }
      ]
    }
  ]
});

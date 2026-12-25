// Christmas Lunch - G major, 85 BPM, loops
// Cozy nostalgia: acoustic, slow swells, lots of air.
// Paste into https://strudel.cc and press Ctrl+Enter.

setcpm(85/4) // one chord per bar; 6 sections x 4 bars, about 68 s

// bar:        1 (G/B)   2 (C)     3 (Em)    4 (D)
// top:        D4        E4        G4        F#4
// inner:      B3 G3     G3        G3        A3       <- closing: C4 - B3 A3, then B3 as the loop restarts
// bass:       B2        C3        E3        D3

// ---- piano: the lead ----
const outer   = note("<[b2,d4] [c3,e4] [e3,g4] [d3,f#4]>")
const pedal   = note("<g3 g3 g3 ~>")
const tune    = note("<b3 ~ ~ a3>")
const closing = note("<b3 ~ ~ [c4@2 b3 a3]>")

const piano = (line) => stack(outer, pedal, line).s("piano").gain(.9).room(.5)

// ---- guitar: root and third, over and over ----
const guitar = note("<[b2 d3]*8 [c3 e3]*8 [e3 g3]*8 [d3 f#3]*8>")
  .s("gm_acoustic_guitar_nylon").gain("[.4 .25]*8").release(.2).room(.4)

// ---- low end and strings ----
const bass = note("<b1 c2 e2 d2>")
  .s("gm_acoustic_bass").gain(.6)

const pad = (last) => note(cat("[g3,b3,d4]", "[g3,c4,e4]", "[g3,b3,e4]", last))
  .s("gm_string_ensemble_1").attack(.9).release(1.5).gain(.3).room(.8)

const drone = note("g2").s("gm_cello").attack(1.5).release(2).gain(.25).room(.8)

// ---- memories: music box and a distant voice ----
const musicBox = note("<[b4 d5] [c5 e5] [e5 g5] [d5 f#5]>")
  .struct("x x x ~").s("gm_music_box").gain(.3).room(.9)

const voice = (last) => note(cat("d5", "e5", "g5@3 f#5", last))
  .s("gm_voice_oohs").attack(.6).release(1.2).gain(.35).room(.9)

// ---- drums: the heartbeat carries the song ----
// "lub-dub": a strong thump, then a softer one
const beat = (rhythm) => s(rhythm).gain("[.6 .35]*4").lpf(400)

const resting = beat("[bd bd] ~ ~ ~")          // once a bar
const awake   = beat("[bd bd] ~ [bd bd] ~")    // twice a bar

const tom = s("~ ~ ~ [~ lt]").gain(.25).lpf(900).room(.7)
const rim = s("~ rim ~ rim").gain(.18).lpf(3000).room(.6)
const softKit = stack(
  s("bd ~ [~ bd] ~").gain(.4).lpf(500),
  rim,
)
const swell = s("<cr ~ ~ ~>").gain(.15).lpf(4000).room(.9)
const fill  = s("<~ ~ ~ [~ ~ ~ [lt lt mt ht]]>").gain(.25).lpf(1500).room(.7)

// ---- the story ----
arrange(
  // 1. intro: a heartbeat, and a music box remembers the tune
  [4, stack(resting, musicBox, drone, note("<b3 ~ ~ ~>").s("piano").gain(.7).room(.6))],
  // 2. verse: the piano alone with the heartbeat, now quicker
  [4, stack(piano(tune), awake)],
  // 3. warmth: guitar, bass and a low tom
  [4, stack(piano(tune), guitar, bass, awake, tom)],
  // 4. rising: strings and rim clicks
  [4, stack(piano(tune), guitar, bass, pad("[a3,d4,f#4]"), awake, tom, rim)],
  // 5. bloom: voice, full soft kit, everything open
  [4, stack(piano(tune), guitar, bass, pad("[a3,d4,f#4]"),
            voice("f#5@2 d5@2"), musicBox, softKit, swell, fill)],
  // 6. closing: C - B - A, the heart settles, back home to B
  [4, stack(piano(closing), guitar, bass,
            pad("[f#4, c4@2 b3 a3]"), voice("c5@2 b4 a4"), resting)],
).size(6)

# Overlapping instruments
Good arrangements are not about more instruments. They are about each one having its own job, its own height and its own moment.
## Four jobs
| Job | Instruments | Rule |
|---|---|---|
| Rhythm | Drums, dholak, tabla, shaker | One main groove |
| Low end | Bass, low piano | Only one at a time |
| Harmony | Guitar, piano, harmonium, pads, strings | One moves, one holds |
| Lead | Voice, violin, flute, lead guitar | One speaks at a time |
```play Add the jobs one by one
{"bpm":94,"v":[{"n":"Rhythm","beat":"dholak","bars":4},{"n":"+ low end","ch":"Am F C G","cs":"none","bass":"fifth","beat":"dholak"},{"n":"+ harmony","ch":"Am F C G","cs":"strum","bass":"fifth","beat":"dholak"},{"n":"+ lead","ch":"Am F C G","cs":"strum","bass":"fifth","beat":"dholak","mel":"E5:1.5 D5:.5 C5:2 D5:1.5 C5:.5 A4:2 C5:1.5 D5:.5 E5:2 D5:1.5 C5:.5 B4:2"}]}
```
## Two leads: take turns
Violin and flute both want attention. Together on different tunes, they fight. One solution is to answer in the gaps.
```play Orange is violin, purple is flute
{"bpm":88,"v":[{"n":"Fighting","ch":"Am F C G","cs":"arp","mel":"E5:.5 D5:.5 C5:.5 D5:.5 E5:1 C5:1 D5:.5 C5:.5 A4:.5 C5:.5 D5:1 A4:1 C5:.5 D5:.5 E5:.5 D5:.5 C5:1 E5:1 D5:.5 C5:.5 B4:.5 C5:.5 D5:1 B4:1","mel2":"C5:.5 E5:.5 A5:.5 G5:.5 E5:.5 D5:.5 E5:1 A5:.5 F5:.5 C5:.5 D5:.5 F5:.5 G5:.5 A5:1 G5:.5 E5:.5 C5:.5 G5:.5 E5:.5 D5:.5 C5:1 B4:.5 D5:.5 G5:.5 F5:.5 D5:.5 B4:.5 G5:1","m2g":0.3},{"n":"Taking turns","ch":"Am F C G","cs":"arp","mel":"E5:1.5 D5:.5 C5:1 -:1 D5:1.5 C5:.5 A4:1 -:1 C5:1.5 D5:.5 E5:1 -:1 D5:1.5 C5:.5 B4:1 -:1","mel2":"-:2.5 E5:.5 G5:.5 A5:.5 -:2.5 A5:.5 G5:.5 F5:.5 -:2.5 G5:.5 E5:.5 G5:.5 -:2.5 D5:.5 G5:.5 B5:.5","m2g":0.28},{"n":"In harmony","ch":"Am F C G","cs":"arp","mel":"E5:1.5 D5:.5 C5:2 D5:1.5 C5:.5 A4:2 C5:1.5 D5:.5 E5:2 D5:1.5 C5:.5 B4:2","mel2":"C5:1.5 B4:.5 A4:2 B4:1.5 A4:.5 F4:2 A4:1.5 B4:.5 C5:2 B4:1.5 A4:.5 G4:2"}]}
```
The third way is **harmony**: the same rhythm, a third below. It sounds sweet and full, and it works well for choruses.
## Violin with electric guitar
These two share a similar height, so separate them by **role** and **texture**.
```play Three working arrangements
{"bpm":112,"v":[{"n":"Verse: clean guitar supports","ch":"Am F C G","cs":"arp","beat":"dholak","mel":"E5:1.5 D5:.5 C5:2 D5:1.5 C5:.5 A4:2 C5:1.5 D5:.5 E5:2 D5:1.5 C5:.5 B4:2"},{"n":"Chorus: power chords below","ch":"Am F C G","cs":"power","bass":"eighth","beat":"dholakrock","mel":"A5:2 G5:1 E5:1 F5:2 A5:2 G5:2 E5:1 C5:1 D5:3 -:1","mg":0.42},{"n":"Break: trading phrases","ch":"Am F C G","cs":"power","bass":"eighth","beat":"dholakrock","mel":"E5:.5 G5:.5 A5:1 G5:.5 E5:.5 D5:1 -:4 E5:.5 G5:.5 C6:1 A5:.5 G5:.5 E5:1 -:4","mel2":"-:4 C5:.5 D5:.5 F5:1 D5:.5 C5:.5 A4:1 -:4 B4:.5 D5:.5 G5:1 F5:.5 D5:.5 B4:1","m2i":"lead","m2g":0.32,"mg":0.42}]}
```
```caption Caption for this arrangement
Indian fusion rock, instrumental. A lead violin carries the melody. In the verses, clean electric guitar picks soft arpeggios underneath. In the chorus, thick distorted guitar chords stay low while the violin soars above. Dholak and rock drums share one tight groove. In the break, violin and electric guitar trade short phrases.
```
Notice what it does: it gives each instrument a **job** and a **place** in every section.
## Dholak with drum kit
They clash when both play everything. Let the kit give the big beats, and let the dholak fill the small ones.
```play
{"bpm":104,"v":[{"n":"Dholak alone","beat":"dholak","bars":4},{"n":"Kit alone","beat":"rock","bars":4},{"n":"Sharing","beat":"dholakrock","bars":4}]}
```
## Use the height of the sound
| Area | Who lives there |
|---|---|
| Very low | Kick, bass |
| Low middle | Dholak bass side, low guitar, cello |
| Middle | Voice, guitar chords, harmonium, piano |
| High middle | Violin, flute, lead guitar, snare |
| Very high | Cymbals, shaker, whistle, breath |

If two parts fight, move one of them up or down an octave, or remove one. Mud almost always comes from too many parts in the low middle.
## Arrange in waves
Make a grid before you generate. Filled means playing.

| | Intro | Verse 1 | Chorus | Verse 2 | Chorus | Bridge | Last chorus |
|---|---|---|---|---|---|---|---|
| Violin | ● | ● | ● | | ● | ● | ● |
| Clean guitar | | ● | | ● | | ● | |
| Heavy guitar | | | ● | | ● | | ● |
| Bass | | | ● | ● | ● | | ● |
| Dholak | | ● | ● | ● | ● | | ● |
| Drums | | | ● | | ● | | ● |

The bridge drops to two instruments, so the last chorus feels huge. The [composing desk](desk.html) makes this grid for you and turns it into a caption.
## Three levels of control in ACE-Step
1. **Words.** Give each instrument a job and an entrance in the caption. Quick, but approximate.
2. **Tags.** `[Chorus - full band]`, `[Bridge - violin only]`. Better.
3. **Lego.** Add each instrument as its own track with the base model. Slowest, but you decide everything. See [Stems and layers](stems.html).

# Build-ups, drops and key changes
Emotion comes from change. These are the moments that make people turn the volume up.
## Build-up
Raise the pressure for 4 or 8 bars: faster drum hits, rising notes, more parts, then a tiny silence.
```play
{"bpm":124,"v":[{"n":"Build","ch":"F G Am G","cs":"block","ci":"synth","drum":{"s":"x...x...x...x...x...x...x...x...x.x.x.x.x.x.x.x.xxxxxxxxxxxx....","k":"x...x...x...x...x...x...x...x...x...x...x...x...................."},"mel":"C5:1 C5:1 C5:1 C5:1 D5:1 D5:1 D5:1 D5:1 E5:.5 E5:.5 E5:.5 E5:.5 E5:.5 E5:.5 E5:.5 E5:.5 G5:.5 G5:.5 G5:.5 G5:.5 B5:1 -:1","mi":"synth"},{"n":"Drop","ch":"Am F C G","cs":"stab","ci":"synth","bass":"octave","beat":"four","mel":"A5:.5 -:.5 A5:.5 G5:.5 -:.5 E5:.5 G5:1 A5:.5 -:.5 A5:.5 C6:.5 -:.5 A5:.5 G5:1 G5:.5 -:.5 G5:.5 E5:.5 -:.5 C5:.5 E5:1 D5:.5 -:.5 D5:.5 G5:.5 -:.5 B5:.5 G5:1","mi":"synth"}]}
```
Tags: `[Build - building energy]`, then `[Drop - explosive]`.
## The empty bar
Take almost everything away just before the chorus. The return feels twice as big, and it costs nothing.
```play
{"bpm":96,"v":[{"n":"Straight into chorus","ch":"Am G F G F G C C","bass":"eighth","beat":"rock"},{"n":"With a stop first","ch":"Am G F G F G C C","drum":{"k":"x.......x.x.....x.......x.x.....x.......x.x.....................x.......x.x.....x.......x.x.....x.......x.x.....x.......x.x.....","s":"....x.......x.......x.......x.......x.......x...............xxxx....x.......x.......x.......x.......x.......x.......x.......x..."}}]}
```
In a caption: “the music stops for a moment before each chorus”.
## Breakdown
After a loud section, drop to one or two instruments. Then build again. Tag it `[Breakdown - piano only]`.
## Key change
Move the last chorus up by one or two half steps. It is dramatic and a little old-fashioned, and it works in film songs.
```play The jump happens halfway
{"bpm":90,"v":[{"n":"Up a whole step","ch":"C G Am F D A Bm G","bass":"root","beat":"rock","mel":"E5:1.5 D5:.5 E5:2 D5:1.5 B4:.5 D5:2 C5:1.5 E5:.5 A5:2 F5:1 E5:1 C5:2 F#5:1.5 E5:.5 F#5:2 E5:1.5 C#5:.5 E5:2 D5:1.5 F#5:.5 B5:2 G5:1 F#5:1 D5:2"}]}
```
The Key box holds one key for the whole song, so don’t expect a caption to do this reliably. Make it yourself:
1. Generate the song in C major.
2. In your audio editor, copy the last chorus and raise its pitch by 2 half steps.
3. Load the joined file into ACE-Step and **Repaint** 4 to 6 seconds across the join.
## Borrow one chord
Use one chord from the minor version of your key. In C major, change F to **Fm**. It sounds like a memory.
```play
{"bpm":74,"v":[{"n":"Normal","ch":"C Am F C","cs":"arp","ci":"piano","bass":"root"},{"n":"With Fm","ch":"C Am F,Fm C","cs":"arp","ci":"piano","bass":"root"}]}
```
## Loud is only loud next to quiet
Before you add a part to make a chorus bigger, remove one from the verse. Try that first, every time.

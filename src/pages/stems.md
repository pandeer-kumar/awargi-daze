# Stems and layers
A stem is one instrument in its own file. With stems, you can mix like a studio instead of accepting whatever came out.
## Load the base model
**Extract**, **Lego** and **Complete** appear only with `acestep-v15-base`. Choose it in Settings and press **Initialize Service**. Use 32 to 50 steps and Guidance Scale 7.
## Pull a song apart with Extract
1. Choose **Extract** and upload the finished song.
2. Choose one Track Name, such as `drums`. Generate and save.
3. Repeat for `bass`, `guitar`, `strings`, and so on.
4. Import all files into your editor at time 0. Check that they line up.

Extraction is not perfect. You may hear traces of other instruments. A small leak disappears in the mix; a big one means you should keep the original for that section.

| Track names |
|---|
| vocals, backing_vocals, drums, percussion, bass, guitar, keyboard, strings, synth, brass, woodwinds, fx |

For dholak and tabla, try `percussion` first, then `drums`. Sitar or flute may land in `guitar`, `strings` or `woodwinds`.
## Build a song up with Lego
Start with one part you love. Add the others one at a time.
```play Hear a Lego session
{"bpm":96,"v":[{"n":"Start: guitar","ch":"Em C G D","cs":"arp"},{"n":"+ percussion","ch":"Em C G D","cs":"arp","beat":"dholak"},{"n":"+ bass","ch":"Em C G D","cs":"arp","beat":"dholak","bass":"fifth"},{"n":"+ violin","ch":"Em C G D","cs":"arp","beat":"dholak","bass":"fifth","mel":"B4:1.5 A4:.5 G4:2 E5:1.5 D5:.5 C5:2 D5:1.5 E5:.5 G5:2 F#5:1.5 E5:.5 D5:2"}]}
```
| Round | Track Name | Caption |
|---|---|---|
| Source | – | Your recorded guitar, or an ACE-Step guitar piece |
| 1 | percussion | Lively dholak with light hand claps, leaves space on beat 1 |
| 2 | bass | Round acoustic bass, root and fifth |
| 3 | strings | Solo violin, simple motif, plays only in the gaps |
| 4 | woodwinds | Bansuri answers the violin in the second half |

**Stem Start** chooses where a part enters. After each round, listen to the result alone and with the others. If it contains the full mix instead of one instrument, use that as your next source and skip the mixing step.
## A mixing plan for stems
| Stem | Position | Start |
|---|---|---|
| Kick, bass, main voice | Centre | Loudest |
| Snare, dholak | Near centre | Just below |
| Guitar 1 / guitar 2 | Left / right | Lower |
| Violin | A little to one side | Up in solos, down in verses |
| Strings, pads | Wide | Quiet; felt more than heard |

Continue with [Mix and master](mixing.html).

# Use your own chords
This is the most important technique in this guide. You decide the music. ACE-Step becomes your band.
## The idea
Make a plain recording with the right chords, tempo and structure. Then use **Remix** to dress it in real sounds. The plain version may be ugly. It only has to be clear.
```play Plain guide, then the kind of result you are aiming for
{"bpm":96,"v":[{"n":"Guide: chords only","ch":"Am F Dm E7 Am F G C","cs":"block","ci":"piano","beat":"click"},{"n":"Goal: full band","ch":"Am F Dm E7 Am F G C","cs":"strum","bass":"eighth","beat":"dholakrock","mel":"A4:1 C5:.5 E5:1.5 D5:1 C5:3 A4:1 F5:1.5 E5:.5 D5:2 E5:1 G#4:1 B4:2 C5:1 E5:.5 A5:1.5 G5:1 F5:3 -:1 D5:1 G5:1 F5:1 D5:1 E5:4"}]}
```
## Step 1: Make the guide track
| Way | How |
|---|---|
| No instrument | [Composing desk](desk.html): type chords, choose tempo and length, press **Save guide track** |
| Any example here | Press **Save WAV** below it. The file repeats to at least 30 seconds |
| Guitar or keyboard | Record with a metronome in headphones. One steady strum per beat |
| Music software | Export chords, bass and a simple beat |

Make the guide **as long as the song you want**, and build the shape into it: fewer parts in the verse, more in the chorus.
## Step 2: Remix it
1. Choose **Remix**. Upload the guide as **Source Audio**, not Reference Audio.
2. Set the same **BPM** and **Key** as the guide.
3. Paste your caption and tags.
```set
Remix Strength: 0.6 (the app starts at 0)
Cover Strength: 0 to 0.1
Batch Size: 2
Audio Format: WAV (32-bit Float)
```
```caption
Romantic Indian pop-rock, instrumental. Strummed acoustic guitar and warm bass carry the harmony. Violin plays a singing melody on top. Dholak and drums push the chorus. Wide, warm and natural.
```
## Step 3: Check that it kept your chords
Play your guide and the result one after the other. Hum the lowest note of each bar. Do they match?

| Result | Do this |
|---|---|
| Chords wrong | Remix Strength up to 0.75 |
| Chords right, sounds like the plain guide | Cover Strength 0, Remix Strength 0.5, richer caption |
| Chords right, no tune | Add a melody to the guide |
| Rhythm loose | Add a clear beat to the guide |
| It wanders after a minute | Add tags that match your sections |
## Step 4: Let the best take lead
Take your favourite result and press **Send To Remix**. It now has better sound **and** your chords. Restyle it again, or continue with [Fix one section](repaint.html).
## Three guides worth making
```play Save these and try them
{"v":[{"n":"Slow love song","bpm":78,"ch":"C G/B Am F C G/B F G","cs":"arp","ci":"piano","bass":"root","beat":"ballad"},{"n":"Desert rock","bpm":126,"ch":"Dm C Bb A Dm C Bb A","cs":"power","bass":"eighth","beat":"dholakrock"},{"n":"Rupak, 7 beats","bpm":140,"meter":7,"ch":"Am Dm G Am","cs":"pad","ci":"harmonium","beat":"rupak"}]}
```
The last one has 7 beats per bar, which the Time Signature box doesn’t offer. Leave TimeSig on Auto and let the source audio carry the rhythm. It is an experiment, so expect several tries.

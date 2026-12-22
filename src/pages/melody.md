# Writing a melody
A good melody is not many notes. It is one small idea, repeated, then changed at the right moment.
## Start with a motif
A motif is a tiny idea of three to five notes with a clear rhythm. You should be able to clap it.
```play A motif, then the same rhythm on other notes
{"bpm":88,"v":[{"n":"The motif","ch":"Am","cs":"none","mel":"E5:1.5 D5:.5 C5:2"},{"n":"Repeated and moved","ch":"Am F C G","cs":"arp","mel":"E5:1.5 D5:.5 C5:2 D5:1.5 C5:.5 A4:2 C5:1.5 D5:.5 E5:2 D5:1.5 C5:.5 B4:2"}]}
```
The rhythm “long, short, long” never changes. Only the notes move. That is why you remember it.
## Build eight bars, step by step
Watch one tune grow from boring to finished. Each version changes one thing.
```play Five drafts of the same tune
{"bpm":88,"v":[{"n":"1. Chord notes only","ch":"Am F C G Am F G Am","cs":"arp","mel":"E5:4 C5:4 E5:4 D5:4 E5:4 C5:4 B4:4 A4:4"},{"n":"2. Add the motif","ch":"Am F C G Am F G Am","cs":"arp","mel":"E5:1.5 D5:.5 C5:2 C5:1.5 B4:.5 A4:2 E5:1.5 D5:.5 C5:2 D5:1.5 C5:.5 B4:2 E5:1.5 D5:.5 C5:2 C5:1.5 B4:.5 A4:2 B4:1.5 C5:.5 D5:2 C5:1.5 B4:.5 A4:2"},{"n":"3. Climb to a peak","ch":"Am F C G Am F G Am","cs":"arp","mel":"E5:1.5 D5:.5 C5:2 C5:1.5 B4:.5 A4:2 E5:1.5 D5:.5 C5:2 D5:1.5 C5:.5 B4:2 E5:1.5 F5:.5 G5:2 A5:1.5 G5:.5 F5:2 G5:1.5 F5:.5 D5:2 C5:1.5 B4:.5 A4:2"},{"n":"4. Add breath","ch":"Am F C G Am F G Am","cs":"arp","mel":"-:.5 E5:1 D5:.5 C5:1.5 -:1 C5:1 B4:.5 A4:1.5 -:1 E5:1 D5:.5 C5:1.5 -:.5 D5:1 C5:.5 B4:2 E5:1.5 F5:.5 G5:2 A5:2 G5:.5 F5:1 -:.5 G5:1 F5:.5 D5:2 -:.5 C5:1 B4:.5 A4:2.5"},{"n":"5. With the band","ch":"Am F C G Am F G Am","cs":"strum","bass":"root","beat":"dholak","mel":"-:.5 E5:1 D5:.5 C5:1.5 -:1 C5:1 B4:.5 A4:1.5 -:1 E5:1 D5:.5 C5:1.5 -:.5 D5:1 C5:.5 B4:2 E5:1.5 F5:.5 G5:2 A5:2 G5:.5 F5:1 -:.5 G5:1 F5:.5 D5:2 -:.5 C5:1 B4:.5 A4:2.5"}]}
```
| Draft | What changed | What it teaches |
|---|---|---|
| 1 | One chord note per bar | Safe, but lifeless |
| 2 | A repeating rhythm | Now it is a tune |
| 3 | Bars 5 and 6 rise | One high point gives it a story |
| 4 | Rests before phrases | A singer can breathe; the listener leans in |
| 5 | A groove underneath | The rests now let the dholak speak |
## Question and answer
Write in pairs. The first phrase asks: it ends away from home. The second answers: it ends at home.
```play
{"bpm":92,"v":[{"n":"Question","ch":"C G","cs":"arp","mel":"E5:1 E5:.5 D5:.5 C5:1 E5:1 D5:3 -:1","mi":"flute"},{"n":"Question and answer","ch":"C G F,G C","cs":"arp","mel":"E5:1 E5:.5 D5:.5 C5:1 E5:1 D5:3 -:1 F5:1 F5:.5 E5:.5 D5:1 B4:1 C5:3 -:1","mi":"flute"}]}
```
## Steps, leaps and the peak
Move mostly by step, to the next note in the scale. Save a big leap for the word or moment that matters. After a leap up, step back down.
```play
{"bpm":80,"v":[{"n":"Only steps","ch":"Am F","cs":"arp","mel":"A4:1 B4:1 C5:1 B4:1 A4:1 B4:1 C5:2","mi":"voice"},{"n":"One leap","ch":"Am F","cs":"arp","mel":"A4:1 A5:2 G5:1 F5:1 E5:.5 D5:.5 C5:2","mi":"voice"},{"n":"Leaps everywhere","ch":"Am F","cs":"arp","mel":"A4:1 E5:1 B4:1 A5:1 C5:1 F5:1 A4:2","mi":"voice"}]}
```
Use the highest note **once** in a section, usually in the chorus.
## Lean on a note, then let go
A note outside the chord on a strong beat creates an ache. Stepping down to a chord note releases it. In Hindustani singing, a slide between them, called **meend**, makes it stronger still.
```play
{"bpm":72,"v":[{"n":"No tension","ch":"Am F","cs":"pad","mel":"E5:2 C5:2 C5:2 A4:2"},{"n":"Lean and release","ch":"Am F","cs":"pad","mel":"F5:1.5 E5:.5 D5:1 C5:1 D5:1.5 C5:.5 B4:1 A4:1"}]}
```
## Verse low, chorus high
Keep the verse in the lower part of the range with short notes, like speaking. Lift the chorus by three to five notes and hold them longer.
```play
{"bpm":90,"v":[{"n":"Verse","ch":"Am F Am G","cs":"arp","beat":"shaker","mel":"A4:.5 A4:.5 B4:.5 C5:1 B4:.5 A4:1 A4:.5 A4:.5 C5:.5 A4:1.5 -:1 A4:.5 A4:.5 B4:.5 C5:1 D5:.5 C5:1 B4:3 -:1","mi":"voice"},{"n":"Chorus","ch":"F G C Am","cs":"strum","bass":"eighth","beat":"rock","mel":"A5:2 G5:1 F5:1 G5:3 -:1 G5:1.5 E5:.5 E5:2 C5:1 D5:1 E5:2","mi":"voice"}]}
```
## Write to words
Say the line aloud in a natural voice. The stressed syllables want the strong beats and the longer notes. One syllable per note is easiest to understand.
```play Words sit under their notes
{"bpm":84,"v":[{"n":"English","ch":"Am F","cs":"arp","mi":"voice","mel":"E5:1 D5:.5 C5:.5 D5:1 C5:1 A4:1 C5:.5 D5:.5 C5:2","words":"Leave the light on till I come home to-night"},{"n":"Hindi","ch":"Am G","cs":"arp","mi":"voice","mel":"A4:.5 C5:.5 D5:1 E5:1 D5:1 C5:.5 D5:.5 B4:1 A4:2","words":"सुन ले ज़रा ये हवा क्या क-हे रे"}]}
```
## Give your tune to ACE-Step
| You have | Do this |
|---|---|
| A tune from the [composing desk](desk.html) | Save the WAV, then use [Remix](hum.html) |
| A tune in your head | Hum it into your phone, then follow [Turn a hum into a song](hum.html) |
| Only a feeling | Ask in words: “simple, memorable violin motif that repeats and rises in the chorus” |
## Seven-day practice
1. Write three motifs of four notes. Sleep. Keep the one you remember.
2. Move it over Am F C G.
3. Write a question and an answer.
4. Take out a third of the notes.
5. Write a chorus three notes higher.
6. Sing it with nonsense words and record it.
7. Remix it in ACE-Step in two styles.

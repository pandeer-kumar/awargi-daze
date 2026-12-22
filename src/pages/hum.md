# Turn a hum into a song
You don’t need an instrument to compose. If you can hum it, ACE-Step can play it on a violin.
## Step 1: Record the hum
1. The Source Audio box has a **microphone** button, so you can hum straight into ACE-Step. A phone recording works too.
2. Hum on “naa” or “doo”. Clear starts help it hear each note.
3. Keep a steady beat. Tap your foot, not the table.
4. Record at least **30 to 60 seconds**: the idea twice, then the chorus.
## Step 2: Give it chords, if you can
A hum alone says little about harmony. Results are more predictable if the source has chords too.
```play A bare tune, then the same tune with support
{"bpm":88,"v":[{"n":"Only the tune","ch":"","mel":"E5:1.5 D5:.5 C5:2 D5:1.5 C5:.5 A4:2 C5:1.5 D5:.5 E5:2 D5:1.5 C5:.5 B4:2","mi":"voice"},{"n":"Tune, chords and beat","ch":"Am F C G","cs":"strum","bass":"root","beat":"keherwa","mel":"E5:1.5 D5:.5 C5:2 D5:1.5 C5:.5 A4:2 C5:1.5 D5:.5 E5:2 D5:1.5 C5:.5 B4:2","mi":"voice"}]}
```
Easy ways to add them: strum a guitar while you hum, or draw the tune on the [composing desk](desk.html), which adds chords and beat and saves a WAV.
## Step 3: Remix it
1. Choose **Remix** and upload the recording as Source Audio.
2. Press **Analyze** to fill in tempo and key. Correct them.
3. Write a caption for the band you want. Don’t mention humming.
4. **Raise Remix Strength.** The app sets it to 0 when you enter Remix.
```caption Hum to violin
Cinematic Indian ballad, instrumental. A solo violin plays the main melody with expressive slides. Soft piano and warm strings support it. Tabla enters halfway. Tender and spacious.
```
```set
Mode: Remix
Remix Strength: 0.6
Cover Strength: 0 to 0.1
Batch Size: 2
Seed: Random at first
```
## Which way to turn the sliders
| What you hear | Remix Strength | Cover Strength |
|---|---|---|
| My tune is gone | Up to 0.8 | 0.1 to 0.25 |
| It still sounds like humming | Keep it | Down to 0 |
| Good tune, boring band | Down to 0.4 | 0 |
| Right tune, wrong rhythm | Up | Tap a clearer beat in the source |
## Step 4: One hum, four songs
Keep the same source and change only the caption. This is how you find the best clothes for a tune.
```play Imagine these four versions of one tune
{"v":[{"n":"Film ballad","bpm":76,"ch":"Am F C G","cs":"pad","bass":"root","mel":"E5:1.5 D5:.5 C5:2 D5:1.5 C5:.5 A4:2 C5:1.5 D5:.5 E5:2 D5:1.5 C5:.5 B4:2"},{"n":"Folk","bpm":100,"ch":"Am F C G","bass":"fifth","beat":"dholak","mi":"flute","mel":"E5:1.5 D5:.5 C5:2 D5:1.5 C5:.5 A4:2 C5:1.5 D5:.5 E5:2 D5:1.5 C5:.5 B4:2"},{"n":"Rock","bpm":124,"ch":"Am F C G","cs":"power","bass":"eighth","beat":"rock","mi":"lead","mg":0.42,"mel":"E5:1.5 D5:.5 C5:2 D5:1.5 C5:.5 A4:2 C5:1.5 D5:.5 E5:2 D5:1.5 C5:.5 B4:2"},{"n":"Lo-fi","bpm":78,"swing":1,"ch":"Am7 Fmaj7 Cmaj7 G","cs":"block","ci":"piano","bass":"root","beat":"hiphop","mi":"piano","mel":"E5:1.5 D5:.5 C5:2 D5:1.5 C5:.5 A4:2 C5:1.5 D5:.5 E5:2 D5:1.5 C5:.5 B4:2"}]}
```
| Version | Caption |
|---|---|
| Film ballad | Slow orchestral film theme, solo violin over soft strings and piano |
| Folk | Joyful folk tune, bansuri lead, dholak and acoustic guitar |
| Rock | Energetic rock instrumental, electric guitar lead, driving drums |
| Lo-fi | Dusty lo-fi hip-hop, felt piano lead, swung drums, vinyl crackle |
## Step 5: Grow it
A good 60-second remix can become the Source Audio for the next one. Send it to Remix again, or continue its ending with [Repaint](repaint.html).
## If it goes wrong
- **Wrong notes:** you slid between notes. Sing shorter, clearer ones, or draw the tune on the desk.
- **Random rhythm:** too much silence at the start. Trim it so the first note comes quickly.
- **Noise in the result:** your room is in the source. Record closer, with the fan off.

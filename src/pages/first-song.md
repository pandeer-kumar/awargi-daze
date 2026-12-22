# Your first song in 20 minutes
Follow this once exactly as written. You will learn more from one finished song than from reading every setting.
## Step 1: Load the app
1. Open ACE-Step and look at **Settings → Service Configuration**.
2. Main Model Path: `acestep-v15-turbo`. LM Model: `acestep-5Hz-lm-0.6B`. Tick **Initialize 5Hz LM**.
3. Press **Initialize Service** and wait for the status message. Generate Music stays grey until this works.
## Step 2: Hear the plan first
Before you generate, know what you are asking for. Four chords, a slow beat, a violin tune that repeats one small idea.
```play The idea for this song
{"bpm":84,"v":[{"n":"Verse idea","ch":"Am F C G","cs":"arp","mel":"E5:1.5 D5:.5 C5:2 D5:1.5 C5:.5 A4:2 C5:1.5 D5:.5 E5:2 D5:1.5 C5:.5 B4:2"},{"n":"Chorus idea","ch":"F G Am C","cs":"strum","bass":"root","beat":"ballad","mel":"A5:1.5 G5:.5 F5:1 A5:1 B5:1.5 A5:.5 G5:2 A5:1.5 G5:.5 E5:2 G5:1 E5:1 C5:2"}]}
```
## Step 3: Fill in the form
Choose **Custom** mode. Paste these two boxes.
```caption
A tender Indian acoustic ballad, instrumental. Opens with soft fingerpicked acoustic guitar. A lone violin plays a simple, longing melody. In the chorus, warm bass, gentle drums and a string section join, and the violin soars higher. Intimate, warm, natural recording with a little room sound.
```
```tags
[Intro - acoustic guitar]

[Verse - violin melody]

[Chorus - full strings]

[Outro - acoustic guitar]
```
Leave the **Instrumental** box unticked. Ticking it replaces your tags with one word, and you lose the structure.

Now open **Optional Parameters**. Every box there is locked until you untick its Auto box.
```set Optional Parameters
BPM: 84 (untick BPM Auto)
Key: A minor (untick Key Auto)
Time Signature: 4 (untick TimeSig Auto)
Audio Duration: 60 (untick Duration Auto)
Batch Size: 2
Think: On
```
Under Settings → Audio Output, change **Audio Format** from MP3 to **WAV (32-bit Float)**.
## Step 4: Generate and choose
Press **Generate Music**. You get two takes. Listen to each one twice with your eyes closed, then score it from 1 to 5:

| Question | Take 1 | Take 2 |
|---|---|---|
| Can I hum the tune after one listen? | | |
| Does the chorus feel bigger than the verse? | | |
| Is every instrument clear? | | |
| Would I play it again? | | |

No good take? Press Generate again. Random Seed is on, so you get two new ones. Making 6 to 10 takes for one good one is normal, not failure.
## Step 5: Change one thing
This is how you learn what a setting does.
1. Find the seed of your best take in the **Seed** box or the results details. Untick **Random Seed** and type that number.
2. Change only the BPM, from 84 to 70. Generate. Listen to the mood, not the speed.
3. Put it back to 84. Now change only the key, from A minor to A major.
4. Put it back. Now replace “violin” with “bamboo flute” in the caption and in the tag.

You have now learned tempo, key and instrumentation by ear.
## Step 6: Finish it
1. Press **Save** on the take you like. You get the audio and a JSON file with every setting.
2. If one part is weak, press **Send To Repaint** and follow [Fix one section](repaint.html).
3. If the ending is sudden, set **Fade Out** to 3 and generate again with the same seed.

**Next:** learn why this worked in [How ACE-Step listens](how-it-works.html), or start composing with [Rhythm and tempo](rhythm.html).

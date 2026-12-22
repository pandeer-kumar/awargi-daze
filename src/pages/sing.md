# Sing it yourself
The best way to get your own voice into a song is to record it. ACE-Step makes the band; you are the singer.
## Which voice route is right for you?
| Route | Is it really your voice? | Works on your 8 GB laptop? | Best for |
|---|---|---|---|
| **1. Sing over an ACE-Step backing track** (this page) | Yes | Yes | Real releases |
| [2. Sing first, build a band around it](voice-first.html) | Yes | Yes, with the base model | When the song starts in your throat |
| [3. Hum, and let instruments play it](hum.html) | No, your tune | Yes | Composing |
| [4. Let AI sing a demo, then replace it](replace-singer.html) | Yes, at the end | Yes | If you need a guide to sing with |
| [5. Train ACE-Step on your voice](voice-model.html) | A likeness | **No.** Needs 16 GB or more | Experiments |

**What about Reference Audio?** Uploading your singing there leans the AI singer towards your tone. It does not become you, and the words are still sung by the AI.
## Step 1: Find your range
Sing along with each note on “aa”. Stop when it hurts or gets breathy. Write down your lowest and highest **comfortable** notes.
```play Lower voices start with the first button
{"bpm":60,"v":[{"n":"Low: A2 to A3","ch":"","mel":"A2 B2 C3 D3 E3 F3 G3 A3","mi":"piano"},{"n":"Middle: A3 to A4","mel":"A3 B3 C4 D4 E4 F4 G4 A4","mi":"piano"},{"n":"High: A4 to A5","mel":"A4 B4 C5 D5 E5 F5 G5 A5","mi":"piano"}]}
```
| My range | Example |
|---|---|
| Lowest comfortable note | C3 |
| Highest comfortable note | E4 |
| Best zone for verses | The lower half |
| Best zone for the chorus | The top four notes |
## Step 2: Choose the key for your voice
Find the highest note in your tune. Move the whole song until that note is **one step below** your highest comfortable note.

**Example.** The tune’s top note is A in the key of A minor. Your comfortable top is F. One step below F is E. From A down to E is 5 half steps, so move the key down 5: A minor becomes **E minor**.
```play The same tune in two keys. Sing both. Which one lets you relax?
{"bpm":84,"v":[{"n":"A minor","ch":"Am F C G","cs":"arp","mel":"E4:1.5 D4:.5 C4:2 A4:1.5 G4:.5 F4:2 G4:1.5 F4:.5 E4:2 D4:4","mi":"voice"},{"n":"E minor, 5 lower","ch":"Em C G D","cs":"arp","mel":"B3:1.5 A3:.5 G3:2 E4:1.5 D4:.5 C4:2 D4:1.5 C4:.5 B3:2 A3:4","mi":"voice"}]}
```
## Step 3: Make a backing track with room for you
A normal instrumental has a lead instrument in your place. Ask for a gap instead.
```caption
Warm acoustic pop backing track, instrumental. Soft fingerpicked guitar and light piano chords leave plenty of open space in the middle. Bass and gentle drums enter at the chorus, with quiet strings behind. No lead melody. Simple, supportive, uncluttered.
```
```tags
[Intro - acoustic guitar]

[Verse - sparse]

[Chorus - fuller]

[Verse - sparse]

[Chorus - fuller]

[Bridge - piano only]

[Final Chorus - full]

[Outro - acoustic guitar]
```
```set
BPM: 84
Key: Your key from step 2
Time Signature: 4
Audio Duration: 180
Think: On
Audio Format: WAV (32-bit Float)
Target Peak: −6 dB
```
**Better still:** write your chords on the [composing desk](desk.html) in your key, save the WAV, and [Remix](your-chords.html) it. Then the band plays exactly the chords you practised.
## Step 4: Learn the song before you record
1. Play the backing track and speak the words in rhythm. Then hum. Then sing.
2. Mark where you breathe with a “/”: `Rain on the window / you on my mind /`.
3. Practise the hardest line ten times slowly.
4. Record one full rough take on your phone. Listen the next day.
## Step 5: Record
Full details are in [Record vocals at home](recording.html). The short version:
1. Open your audio editor and import the backing WAV on track 1.
2. Wear **closed headphones**, so the music does not leak into the microphone.
3. Record your voice on track 2. Peaks should reach about −12 to −6 dB, never 0.
4. Record 3 to 5 complete takes. Don’t stop for mistakes.
5. Keep the best take. Replace weak lines with the same line from another take.
## Step 6: Make your voice sit in the music
| Order | Tool | Starting point |
|---|---|---|
| 1 | High-pass filter | 80–100 Hz, to remove rumble |
| 2 | EQ | Cut 2–3 dB near 300 Hz if muddy; add 2 dB near 3–5 kHz for clarity |
| 3 | Compressor | Ratio 3:1, about 4–6 dB reduction |
| 4 | Reverb | Short, low. If you notice it, turn it down |
| 5 | Volume | Loud enough to follow every word, no more |

Still buried? Lower the **backing track** by 2 dB before you raise the voice, and cut it a little around 2–4 kHz.
## Step 7: Add yourself again
Sing the chorus twice more and place those takes left and right, quieter than the main one. For a harmony, sing three scale notes above the tune.
```play
{"bpm":84,"v":[{"n":"Main line","ch":"F G C Am","cs":"arp","mel":"A4:2 G4:1 F4:1 G4:3 -:1 G4:1.5 E4:.5 E4:2 C4:1 D4:1 E4:2","mi":"voice"},{"n":"With a harmony above","ch":"F G C Am","cs":"arp","mel":"A4:2 G4:1 F4:1 G4:3 -:1 G4:1.5 E4:.5 E4:2 C4:1 D4:1 E4:2","mi":"voice","mel2":"C5:2 B4:1 A4:1 B4:3 -:1 B4:1.5 G4:.5 G4:2 E4:1 F4:1 G4:2","m2i":"voice"}]}
```
## If something goes wrong
| Problem | Fix |
|---|---|
| I sing late compared with the music | Your editor has a delay. Move the vocal earlier by the same amount each time, or use its latency setting |
| The key is uncomfortable | Make the backing again in a new key. Shifting it more than 2 half steps in the editor sounds odd |
| My voice sounds thin | Move closer to the mic, about 15 cm, and turn the gain down |
| The backing has a violin over my verse | [Repaint](repaint.html) that part with “no lead melody, soft chords only” |
| The tempo drifts | Listen for the beat, not a metronome. ACE-Step does not lock to an exact grid |

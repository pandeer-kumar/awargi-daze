# A band around your voice
Sometimes the song starts in your throat. Record it alone, then let ACE-Step find the instruments.
## What you need
The **base** model. Complete and Lego don’t appear with turbo or sft. In Settings, choose `acestep-v15-base` as Main Model Path and press **Initialize Service**. It uses 32 steps instead of 8, so it is slower.
## Step 1: Record a clean voice
1. Decide the tempo. Put a metronome or a drum loop in your headphones. Save one here if you like.
```play Metronome loops. Save one, then sing over it
{"v":[{"n":"Click 72","bpm":72,"beat":"click","bars":4},{"n":"Click 84","bpm":84,"beat":"click","bars":4},{"n":"Click 96","bpm":96,"beat":"click","bars":4},{"n":"Keherwa 84","bpm":84,"beat":"keherwa","bars":4},{"n":"Shaker 100","bpm":100,"beat":"shaker","bars":4}]}
```
2. Record **only your voice**. If the click leaks into the microphone, ACE-Step will hear it as music.
3. Leave 4 empty bars at the start for an intro, and 2 at the end.
4. Record without reverb or effects. Export as WAV.
## Step 2: Let Complete arrange it
1. Choose **Complete**. Upload your voice as Source Audio.
2. Press **Analyze**. Check the tempo and key it finds, and correct them.
3. Under **Track Names**, tick `drums`, `bass` and `guitar`. Start with three, not nine.
4. Describe the band, and paste your lyrics with tags.
```caption
Warm acoustic pop around an intimate solo vocal. Fingerpicked guitar follows the singer closely. Soft bass and brushed drums enter at the chorus. The band listens and leaves space between the lines.
```
```set
Main Model Path: acestep-v15-base
Steps: 32, then 50 for the final
Guidance Scale: 7
Batch Size: 1 or 2
Audio Format: WAV (32-bit Float)
```
## Step 3: Put your real voice back on top
**Do this every time.** ACE-Step rebuilds audio, and I couldn’t confirm that Complete returns your vocal untouched. So treat its result as the band, not the final mix.
1. Import your original vocal and the new track into your audio editor.
2. Line up the first word of both.
3. If the result also contains a voice, you will hear a doubled sound. Use **Extract** to take out `drums`, then `bass`, then `guitar` as separate files, and use those with your original vocal.
4. Mix as shown in [Sing it yourself](sing.html).
## The careful way: Lego, one part at a time
Slower, but you approve every instrument.

| Round | Track Name | Caption for this part only |
|---|---|---|
| 1 | guitar | Gentle fingerpicked acoustic guitar that follows the vocal |
| 2 | bass | Warm, simple bass, long notes, enters at the chorus |
| 3 | percussion | Light tabla with a soft keherwa groove |
| 4 | strings | Quiet string section, only in the second half |

After each round, check that the new part fits, then mix it with what you have and use that mix as the next Source Audio. Use **Stem Start** to bring a part in later.
## Tips
- Voice with steady timing gives a tighter band. If your tempo wanders, so will the drums.
- If the chords surprise you, it is guessing harmony from your tune alone. Play simple guitar chords while you sing, in a separate take, and use that as the source instead.
- Keep one take where you sing the chorus stronger than you think is needed. It tells the band where to lift.

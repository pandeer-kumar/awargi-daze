# Fix a problem
Find what you hear. Change one thing at a time, on the same seed.
## The music
| I hear | Try first | Then |
|---|---|---|
| It’s boring | Give the caption a change: “starts bare, opens in the chorus” | Write [a better tune](melody.html) |
| It ignores my caption | Put the main point first; remove half of the words | Think on; new seed |
| No clear melody | “Simple, memorable motif that repeats” | Guide it with [your tune](hum.html) |
| Wrong chords | Use [Remix with a guide](your-chords.html) | Remix Strength up to 0.75 |
| Same energy all the way | One short energy tag per section | Repaint the verse to be sparser |
| Too crowded | Name three instruments, not eight | “uncluttered, lots of space” |
| An instrument is missing | Name it first, and in a tag | Add it with [Lego](stems.html) |
| Unwanted singing | `[Instrumental]` in Lyrics, “instrumental” in the caption | Remove voice words such as “emotional” or “soulful” |
| Sections missing | Fewer tags, or a longer song | New seed |
| Sudden ending | `[Outro - fade out]` and Fade Out 3 | Repaint the last 10 seconds |
| My remix sounds nothing like the source | Remix Strength. It starts at 0 | Cover Strength 0.1–0.2 |
| Tempo is not exact | That is normal; it can be 2 BPM off | Use a guide with a clear beat |
## The sound
| I hear | Try first | Then |
|---|---|---|
| Harsh highs | “Warm, soft highs” in the caption | EQ cut at 6–8 kHz |
| Muddy | Fewer low instruments | EQ cut near 300 Hz |
| Metallic or watery | New seed | sft with 50 steps |
| Crackling | WAV instead of MP3 | Target Peak −3 dB |
| Too quiet | Normalize on | Master it properly |
## The singing
| I hear | Try first | Then |
|---|---|---|
| Wrong Hindi words | Language `hi`, Devanagari | [Repaint](repaint.html) the line |
| Rushed words | 6–10 syllables per line | Longer duration |
| Tags are sung | One short direction per tag | Move details into the caption |
| Wrong kind of voice | “Warm male vocal” early in the caption | [Sing it yourself](sing.html) |
## The app
| Problem | Fix |
|---|---|
| Generate Music is grey | Initialize Service in Settings, and read the status |
| Out of memory | Batch Size 1, shorter song, CPU Offload on, close games and browsers |
| Extract, Lego or Complete missing | Load `acestep-v15-base` |
| A setting can’t be changed | Untick its Auto box |
| My tags vanished | Untick Instrumental |
| Very slow | Turbo, 8 steps; laptop plugged in; high-performance mode |
| LoRA won’t load | Turn INT8 Quantization off and initialize again |
| LM Codes Hints do nothing | They are ignored while Think is on |

Need a setting that isn’t here? Search [Every control](controls.html).

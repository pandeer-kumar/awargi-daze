# Fix one section
Don’t throw away a good song because eight seconds are bad. Repaint keeps the rest and makes that part again.
## The basic repair
1. Under the take you like, press **Send To Repaint**. The song becomes the Source Audio.
2. Listen and write down where the problem starts and ends, in seconds. For example, 42 to 50.
3. Enter **Start** and **End** with about 2 seconds of extra room: 40 and 52. The developers suggest regions of 3 to 90 seconds.
4. Keep the caption the same, or describe only what must change.
5. Make 4 or more takes. Compare the **joins**, not only the new part.
```set
Mode: Repaint
Start: 40
End: 52
Repaint Mode: balanced
Repaint Strength: 0.5
```
## Worked examples
| Problem | Region | What to change |
|---|---|---|
| One Hindi word is wrong | The whole line, plus 1 second each side | Respell the word in Lyrics |
| Violin squeals | The phrase | Add “smooth, warm violin tone” |
| Weak chorus | The full chorus | “Full band, soaring, wide” and strength 0.7 |
| Boring second verse | The verse | New lead instrument in caption and tag |
| Sudden ending | Last 10 seconds | Tag `[Outro - fade out]`, caption “gentle ending on a held chord” |
| Solo needed | An instrumental gap | `[Guitar Solo - expressive]` |
## Conservative, balanced or aggressive?
| Choose | When |
|---|---|
| conservative | Change a sound but keep the tune |
| balanced | Most repairs |
| aggressive | Replace with a new idea |
## Continue a song
Set **Start** near the end of the song and **End** beyond it. Start a few seconds before the last note, so it hears the groove.

**Example.** The song is 120 seconds. Set Start 114 and End 160. Add the new sections in Lyrics. You now have a 160-second song. Repeat to go further. Full plan: [Songs up to 10 minutes](long-songs.html).
## Join two songs
1. Place them one after the other in your audio editor. Similar tempo and related keys help: A minor with C major, for example.
2. Export and load as Source Audio.
3. Repaint 6 to 10 seconds across the join, and describe the change: “drums fall away, a piano leads into the new section”.
## If you hear a click or jump
- Move the start or end to a quiet place, or exactly to beat 1 of a bar.
- Widen the region by a second.
- Or fix it in your editor: overlap the original and new versions by half a second with a crossfade.

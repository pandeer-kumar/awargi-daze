# Variations and new styles
One good song contains many others. Learn to look for them on purpose instead of pressing Generate and hoping.
## Four kinds of variation
| I want | Use | Setting |
|---|---|---|
| Something completely different | Generate, Random Seed on | – |
| Close relatives of this take | **Retake** on, same seed, then set Retake Variance | 0.1 slight, 0.3 clear, 0.6 distant |
| The same song in another style | **Remix** | Remix Strength 0.3–0.7 |
| Only one part different | **Repaint** | Start and End |
## Remix strength
These ranges come from the project’s own guide.

| Change | Remix Strength | Example |
|---|---|---|
| Big genre change | 0.3–0.5 | Ballad to techno |
| Clear new style | 0.5–0.7 | Folk to rock |
| Small polish | 0.7–0.9 | Same style, better band |
## Example: one song, five lives
Start with one finished 2-minute song. Remix it with each caption.
```caption Unplugged
Unplugged acoustic version. Nylon guitar, cajón and soft upright bass. Intimate, few instruments, warm small room.
```
```caption Orchestral
Grand orchestral version. Strings carry the melody, brass and timpani lift the climax. Cinematic and emotional.
```
```caption Club
Deep house remix. Four-on-the-floor kick, rolling bass, chopped melodic hook and airy pads. Late-night club.
```
```caption Desert folk
Rajasthani folk version. Folk fiddle leads, dholak and khartal dance beneath it, a low drone holds everything. Raw and joyful.
```
```caption Lo-fi
Slow lo-fi version. Dusty Rhodes, swung drums, tape hiss. The melody is half-asleep.
```
You now have material for a whole EP. Different tempos need a new guide track, because Remix keeps the source’s rhythm.
## A better way to search
1. **Round 1, wide.** 8 takes with random seeds. Keep 2.
2. **Round 2, near.** Fix each seed and turn on **Retake** and make 4 takes with Retake Variance 0.2. Keep 1.
3. **Round 3, repair.** Repaint what is still weak.
4. **Round 4, quality.** Same seed and settings on the sft model with 50 steps, if you want more detail. The song will change, so compare honestly.
## Keep a listening log
| Take | Seed | Tune /5 | Sound /5 | Note |
|---|---|---|---|---|
| 03 | 18273 | 5 | 3 | Great hook, harsh violin → Repaint 40–52 |
| 05 | 99120 | 2 | 5 | Lovely mix → use as Reference Audio |

That last idea is powerful: a take with a poor tune but a great **sound** makes a perfect Reference Audio for the one with the good tune.

The app’s **Score** says how well a song matches your text, not how beautiful it is. Trust your ears.

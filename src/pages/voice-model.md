# Train ACE-Step on your voice
A LoRA is a small add-on that teaches the model a sound, such as your singing. It is possible, but not on your laptop.
```note
**Your 8 GB card is not enough.** The official training guide asks for at least **16 GB** of graphics memory, and recommends 20 GB. You would need a stronger computer or a rented cloud GPU. For a real release, [singing it yourself](sing.html) is also better: it is truly you, with your feeling.
```
## Only your own voice
Train only on yourself, or on someone who has clearly agreed, preferably in writing. Don’t train on a famous singer. A voice is personal, and in many places its use is protected by law.
## What you need
| Thing | Amount |
|---|---|
| Songs sung by you | 8 to 20, the project’s musician guide suggests |
| Type | Finished songs with a band work best for making songs; keep the voice clear |
| Variety | Slow and fast, quiet and loud, high and low |
| Lyrics | Exact words in a text file for each song |
| Graphics memory | 16 GB or more |

No songs yet? Record yourself over 10 different ACE-Step backing tracks. That is your training set, and good practice too.
## Prepare the folder
```text Files
my-voice/
  song01.wav
  song01.lyrics.txt
  song01.json
  song02.wav
  song02.lyrics.txt
  song02.json
```
```text song01.json
{
  "caption": "Hindi acoustic ballad with a warm, slightly husky male vocal, close and natural. Fingerpicked guitar and soft strings. Gentle and longing.",
  "bpm": 76,
  "keyscale": "D minor",
  "timesignature": "4",
  "language": "hi"
}
```
Describe your voice with the **same words** in every caption. Those words help call it back later.
## Train
1. Start ACE-Step without loading models (the guide says to set `INIT_SERVICE` to `false` in the start file), then open **LoRA Training → Dataset Builder**.
2. Enter the folder and press **Scan**. Untick **All Instrumental**, because these songs have singing.
3. Check every lyric. Set Language to `hi`. Press **Save Changes** for each song.
4. Find tempo and key with a separate tool or by ear. The official guide warns that the language model invents them.
5. Press **Save Dataset**, then restart the app without the language model, load it again and press **Preprocess**.
6. Restart once more. Open **Train LoKr**. The project says it is over 10 times faster than LoRA.

| Setting | Start with |
|---|---|
| Max Epochs | About 800 for 10–20 songs, the official guide suggests |
| Batch Size | 1 |
| Save Every N Epochs | 100 |
| Everything else | Default |

7. Listen to several saved versions. An early one often sounds natural, while a late one may copy your training songs.
8. Press **Export**.
## Use it
1. In Settings, turn **INT8 Quantization off** and press Initialize Service. LoRA does not work with INT8.
2. Enter the LoRA Path, press **Load LoRA** and tick **Use LoRA**.
3. Write a caption with the same voice words you used in training.
4. Compare LoRA Scale 0.6, 0.8 and 1.0 on one seed.

With INT8 off, even using a LoRA may be tight on 8 GB. Try 60 seconds with Batch Size 1.
## Honest expectations
It may sound like a cousin of yours, not a twin. Words may still be unclear. Use it for demos and backing vocals, and sing the lead yourself.

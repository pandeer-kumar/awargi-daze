# How ACE-Step listens to you
Two brains make your song. Once you know what each one hears, you know which box to change.
## The songwriter and the band
**The planner** (called the LM) reads your caption and lyrics. It decides tempo, key, structure and a rough musical plan. The **Think** box switches its plan on.

**The sound maker** (called the DiT) turns that plan into audio. It starts with noise and refines it in steps: 8 steps on turbo, 50 on sft.

| If this is wrong | The cause is usually | So change |
|---|---|---|
| Tune, structure, chord feel | The plan | Think, seed, tags, LM Temperature |
| Tone, harshness, detail | The sound maker | Model, steps, sampler, caption texture words |
| Everything | The request | The caption |
## Text is a wish, audio is an instruction
This is the most useful idea in the whole guide. Words are vague. “Sad violin in A minor” describes thousands of tunes. A recording of your tune describes one.

| You want to control | Text can do it? | Audio can do it? |
|---|---|---|
| Style and mood | Yes, very well | Yes, with Reference Audio |
| Which instruments | Mostly | Yes, with Lego |
| Tempo | Yes, about right | Yes, exactly |
| Structure | Yes, with tags | Yes, with Remix |
| The exact chords | No, there is no chord box | Yes, with Remix |
| The exact tune | No | Yes, with Remix |
| Your own voice | No | Only by recording it |

So the strongest way to compose is: **write your music first, as sound, then let ACE-Step perform it.**
## Three ways to give it audio
**Reference Audio** says “sound like this”. It takes three random 10-second pieces from your file and averages them, so it copies tone and mix, not the tune.

**Source Audio in Remix** says “play this”. It keeps melody, rhythm, chords and arrangement, while your caption changes the style.

**Source Audio in Repaint** says “keep all of this except here”.
## The seed is the dice roll
The same seed with the same settings gives the same song. Another seed gives another song from the same request. The developers say luck can matter as much as a setting. So **fix the seed when you compare settings, and free it when you look for ideas**.
## What it does not do
- It does not follow a chord chart or sheet music.
- It does not hit an exact BPM. Ask for 120 and you may get 118 or 122.
- It does not follow section times to the second.
- It does not mix or master to a release level.
- It does not promise good Hindi every time. None of the 200 example songs that come with the app is in Hindi, so expect to make more takes.

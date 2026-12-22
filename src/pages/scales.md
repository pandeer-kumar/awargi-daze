# Scales, keys and ragas
A scale is a family of notes that sound good together. Choosing one chooses the colour of your whole song.
## Home
Every key has a home note. Tunes feel finished when they land there. In Indian music this is **Sa**. Play the scale and stop before the last note: you can feel it pulling.
```play Do you hear the pull in the second one?
{"bpm":110,"v":[{"n":"Comes home","ch":"C","cs":"none","mel":"C5 D5 E5 F5 G5 A5 B5 C6:3 -:2","mi":"piano"},{"n":"Stops early","ch":"C","cs":"none","mel":"C5 D5 E5 F5 G5 A5 B5:3 -:2","mi":"piano"}]}
```
| Indian | Sa | Re | Ga | Ma | Pa | Dha | Ni |
|---|---|---|---|---|---|---|---|
| In C major | C | D | E | F | G | A | B |
| In A minor | A | B | C | D | E | F | G |
## Major and minor
The difference is mainly the third note. A half step lower, and sunshine turns to longing.
```play The same tune in both
{"bpm":88,"v":[{"n":"C major","ch":"C F G C","cs":"arp","bass":"root","mel":"E5:1.5 D5:.5 C5:1 E5:1 F5:1.5 E5:.5 D5:2 D5:1.5 E5:.5 D5:1 B4:1 C5:4"},{"n":"C minor","ch":"Cm Fm Gm Cm","cs":"arp","bass":"root","mel":"Eb5:1.5 D5:.5 C5:1 Eb5:1 F5:1.5 Eb5:.5 D5:2 D5:1.5 Eb5:.5 D5:1 Bb4:1 C5:4"}]}
```
## Five notes that never clash
The **pentatonic** scale leaves out the two notes that cause tension. It is the safest scale for a first melody, a guitar solo or a flute line. A minor pentatonic is A C D E G. C major pentatonic, C D E G A, is close to raga **Bhupali**.
```play Improvise over these by humming any of the five notes
{"bpm":86,"v":[{"n":"A minor pentatonic","ch":"Am G Am G","bass":"root","beat":"keherwa","mel":"A4:.5 C5:.5 D5:1 E5:2 D5:.5 E5:.5 G5:1 D5:2 E5:.5 G5:.5 A5:1 G5:1 E5:1 D5:.5 C5:.5 D5:1 A4:2","mi":"flute"},{"n":"C major pentatonic","ch":"C Am C G","bass":"root","beat":"keherwa","mel":"G4:.5 A4:.5 C5:1 D5:1 E5:1 G5:1.5 E5:.5 D5:1 C5:1 A4:.5 C5:.5 D5:1 E5:2 D5:1.5 C5:.5 D5:2","mi":"flute"}]}
```
## Harmonic minor: the filmi pull
Raise the seventh note of a minor scale and it aches to go home. In A minor, G becomes **G#**. You hear it in countless Hindi songs, in flamenco and in film scores. The chord that goes with it is **E7** instead of Em.
```play Listen for the G# just before the end
{"bpm":80,"v":[{"n":"Natural minor","ch":"Am Dm Em Am","cs":"arp","bass":"root","mel":"C5:1 B4:.5 A4:.5 E5:2 F5:1 E5:.5 D5:.5 A4:2 B4:1 G4:1 E5:1 D5:1 C5:1 B4:1 A4:2"},{"n":"Harmonic minor","ch":"Am Dm E7 Am","cs":"arp","bass":"root","mel":"C5:1 B4:.5 A4:.5 E5:2 F5:1 E5:.5 D5:.5 A4:2 B4:1 G#4:1 E5:1 D5:1 C5:1 B4:1 A4:2"}]}
```
## Colours from ragas
A raga is more than a scale. It has its own phrases, resting notes and time of day. But its notes alone already give a strong colour. All of these start from D, with a drone, so you can compare.
```play Same drone, five moods
{"bpm":72,"v":[{"n":"Yaman, evening longing","ch":"D5 D5","cs":"pad","ci":"harmonium","mel":"B4:.5 C#5:.5 E5:1 F#5:2 G#5:.5 F#5:.5 E5:1 D5:2","mi":"flute"},{"n":"Kafi, earthy","ch":"D5 D5","cs":"pad","ci":"harmonium","mel":"D5:.5 E5:.5 F5:1 G5:2 F5:.5 E5:.5 C5:1 D5:2","mi":"flute"},{"n":"Bhairav, dawn","ch":"D5 D5","cs":"pad","ci":"harmonium","mel":"D5:1 Eb5:1 F#5:1 G5:1 A5:.5 Bb5:.5 A5:.5 F#5:.5 Eb5:1 D5:1","mi":"flute"},{"n":"Bhairavi, farewell","ch":"D5 D5","cs":"pad","ci":"harmonium","mel":"D5:.5 Eb5:.5 F5:1 G5:1 A5:1 Bb5:.5 A5:.5 F5:1 Eb5:1 D5:1","mi":"flute"},{"n":"Bhupali, calm","ch":"D5 D5","cs":"pad","ci":"harmonium","mel":"D5:.5 E5:.5 F#5:1 A5:2 B5:.5 A5:.5 F#5:.5 E5:.5 D5:2","mi":"flute"}]}
```
| Raga | Notes from D | Special note |
|---|---|---|
| Yaman | D E F# **G#** A B C# | The raised fourth floats |
| Kafi | D E **F** G A B **C** | Minor, but warm |
| Bhairav | D **Eb** F# G A **Bb** C# | Solemn, wide steps |
| Bhairavi | D **Eb F** G A **Bb C** | Every changeable note is low |
| Bhupali | D E F# A B | Only five notes |

ACE-Step’s Key box offers only major and minor. For raga colour, choose the nearest one (D major for Yaman, D minor for Bhairavi), describe the mood in the caption, and guide it with your own recording through [Remix](hum.html).
## Which key should I choose?
If someone will sing it, **the singer decides**. Find the lowest and highest notes they can sing comfortably, and move the song until the tune fits. [Sing it yourself](sing.html) shows how.

If nobody sings, use common keys. The developers say C, G, D, A minor and E minor are the most stable. For guitar, G, D, E minor and A minor also ring best.
## Exercise
1. Open the [composing desk](desk.html), choose A minor and write a tune with only A, C, D, E and G.
2. Change one note to B. Then change one to F. Notice the tension each one adds.
3. In ACE-Step, make one 60-second song in A minor and the same in A major with the same seed.

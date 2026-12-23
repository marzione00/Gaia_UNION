---
id: m08
titolo: More light, less light
sottotitolo: Error discussed in the cabin of the Marten wreck, in front of the shuttle’s old laser rangefinder, on the idea that adding a second beam of light always makes every point brighter, on the points that go dark when the second slit is opened, and on the opposite misunderstanding, according to which in the dark fringes the energy of the light is destroyed, with the question of where the light goes when the output of an interferometer is black
tipo: errore
livello: base
minuti: 25
luogo: sito:relitto
concetti: superposition and phase; intensity of the fringes; Michelson interferometer; Young's experiment
fonti: Book of the galaxy, chapter “Interference and interferometers”, paragraphs “The intensity of the fringes”, “The Michelson interferometer” and “Common mistakes”
---
## The rangefinder of the wreck {#telemetro}

The Marten wreck is a transport shuttle that, years ago, came down badly on a stony plain a few hours from {{colonia}}. Marisol Quintero takes Nicolò Arena there to dismantle the laser rangefinder in its nose, which contains a small interferometer and a few mirrors useful to the laboratory. While they work, Marisol puts a question to Nicolò. On a screen, a point is lit by one slit with a certain intensity. A second slit is opened beside the first, lit by the same laser. Does that point become brighter or less bright? Nicolò answers without hesitating: brighter, because more light arrives.

## The error {#errore}

It is the answer that anyone would give who thinks of light as a river of particles or a sum of lamps: two sources light more than one. But for coherent light the answer depends on the point. Marisol shows it with the laser of the rangefinder and a sheet with two slits. With one slit covered, there is on the screen an elongated, uniform patch. When it is uncovered, the patch divides into fringes, and at the points of the dark fringes, which were lit before, no light now arrives. Opening the second slit has put those points out.

## Why {#perche}

The two waves arriving at a point add up as fields, with their sign, before becoming intensity. Where they arrive in antiphase, the field of one cancels that of the other, and the sum is zero. The intensity, which is proportional to the square of the field, vanishes. At the points where they arrive in phase, instead, the field doubles and the intensity quadruples, twice what the two slits would give if their intensities simply added up. The rule that intensities add up holds only for incoherent light, like that of two different lamps, in which the fringes change so fast that they disappear in the average.

## The opposite misunderstanding {#opposto}

Nicolò, convinced, goes to the opposite extreme: if light is cancelled in the dark fringes, then interference destroys energy, and an interferometer is a way of making light vanish. Marisol invites him to look at the whole screen. In the bright fringes the intensity is four times that of a single slit; in the dark ones it is zero; the mean, over many fringes, is twice that of a single slit, exactly the sum of the light passing through the two. The energy is all still there, moved from the dark fringes to the bright ones.

## Two torches and two lasers {#torce}

Nicolò tries to object with an everyday experience. Two torches pointed at the same wall always draw a uniform patch, and a room lit by two lamps is always brighter than a room lit by one. Marisol agrees with him, and explains why. The light of a lamp is made of wave trains emitted by different atoms, each with a phase of its own, following one another without order: the overall phase changes at random within a few femtoseconds. Fringes between two torches exist, but they shift hundreds of millions of times in a millionth of a second, and the eye, like every slow detector, sees only their average, which is the sum of the intensities.

With two independent lasers the phase of each stays stable for much longer, but the difference between the two phases goes on wandering, and the fringes run by at a rate equal to the difference between the frequencies. In 1963 Magyar and Mandel, at Imperial College London, superimposed the beams of two independent ruby lasers on an image tube that opened for an extremely short time, and recorded clearly visible interference fringes. The experiment showed that, to have interference, it is enough for the phase difference to stay constant during the measurement, even with two distinct sources. A torch and a laser stand at the two ends of the same scale, that of coherence.

## Where the light goes {#dove}

Marisol moves on to the subtlest case. In the rangefinder there is a Michelson interferometer: the laser beam is divided in two, sent to two mirrors and recombined. If the two paths are adjusted so that the waves reach the detector in antiphase, the detector stays in the dark. Nicolò asks where the light has gone, seeing that here there are no bright fringes beside the dark ones and the detector is a single point.

The answer is that a Michelson interferometer has two outputs. The beam splitter sends the recombined light in two directions: towards the detector and back, towards the laser. When the waves cancel in the first output, they reinforce each other in the second, because in the reflections at the splitter the two waves acquire different phase differences in the two directions. All the light goes back towards the laser. In gravitational wave interferometers, which work precisely with the output in the dark, this returning light is recovered: a mirror sends it back into the interferometer, and the power circulating in the arms grows to hundreds of kilowatts.

::: figura libro-michelson
{"w":760,"h":320,"items":[{"t":"rect","p":[40,155,70,30],"c":"force","r":4},{"t":"text","p":[75,205],"s":"laser","c":"force","size":11},{"t":"line","p":[308,192,352,148],"c":"ax","w":3.2},{"t":"text","p":[360,204],"s":"splitter","c":"ax","size":11,"a":"start"},{"t":"line","p":[650,140,650,200],"c":"body","w":5},{"t":"text","p":[650,215],"s":"mirror 1","c":"body","size":11},{"t":"line","p":[300,40,360,40],"c":"body","w":5},{"t":"text","p":[372,44],"s":"mirror 2","c":"body","size":11,"a":"start"},{"t":"rect","p":[310,290,40,18],"c":"force3","r":3},{"t":"text","p":[372,304],"s":"detector","c":"force3","size":11,"a":"start"},{"t":"line","p":[110,170,330,170],"c":"force","w":2},{"t":"line","p":[330,170,650,170],"c":"force","w":2},{"t":"line","p":[330,170,330,40],"c":"force2","w":2},{"t":"line","p":[330,170,330,290],"c":"force3","w":2.2},{"t":"text","p":[490,160],"s":"arm L₁","c":"force","size":11},{"t":"text","p":[300,100],"s":"arm L₂","c":"force2","size":11,"a":"end"},{"t":"arrow","p":[660,170,700,170],"c":"muted","w":1.4,"head":8},{"t":"text","p":[700,190],"s":"λ/4","c":"muted","size":11}]}
---
Layout of the Michelson interferometer. The beam splitter separates the laser light along two perpendicular arms; the mirrors send it back and the two beams recombine at the detector. If one arm lengthens by $\lambda/4$, the path difference changes by $\lambda/2$ and a bright fringe becomes dark.
:::

## Summary {#riassunto}

For coherent light, adding a second beam can put out some points: where the waves arrive in antiphase the fields cancel, and points that were lit before go dark. Intensities add up only for incoherent light. Interference, though, conserves energy: in the bright fringes the intensity is four times that of one beam, and the mean is the sum of the two. In a Michelson interferometer with its output in the dark, the light goes back by the second output, towards the laser, and gravitational wave detectors recycle it.

## Check questions {#controllo}

::: esercizio The second slit [base]
A point receives from one slit an intensity $I_0$. What intensity does it receive with two slits, if the two waves arrive in phase? And if they arrive a quarter of a period apart?
>>> soluzione
In phase $4I_0$; with a quarter of a period, that is $\varphi = \pi/2$, $4I_0\cos^2(\pi/4) = 2I_0$.
:::

::: esercizio Two lamps [base]
Two equal lamps light the same point with $I_0$ each. What intensity is measured?
>>> soluzione
$2I_0$, because the lamps are incoherent and the intensities add up.
:::

::: esercizio The two outputs [medio]
1 mW of light enters a Michelson interferometer without losses. If one output receives 0.3 mW, how much light does the other receive?
>>> soluzione
0.7 mW: the sum of the two outputs is always equal to the light that has entered.
:::

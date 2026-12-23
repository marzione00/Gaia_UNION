---
id: m12
titolo: Eight galaxies and a straight line
sottotitolo: Work on data beside the probe that came down by parachute, whose descent the colony followed with the Doppler effect, to derive the Hubble constant from a table of eight galaxies and understand why the average of the ratios and the least-squares line give different results
tipo: dati
livello: applica
minuti: 35
luogo: sito:sonda
concetti: expansion and the Hubble-Lemaître law; cosmological redshift
fonti: Book of the galaxy, chapter “Particles, expansion and the Big Bang”, paragraph “The expansion of the universe”; for a historic measurement with Cepheids, W. L. Freedman and collaborators, Astrophysical Journal 553, 47, 2001; the table of galaxies is illustrative, built for the exercise
c-dp: 8/2.998e8*2.3e9
c-hf: (3.5*380+7*420+10.5*820+16*1050+25*1890+40*2700+70*4960+100*6950)/(3.5^2+7^2+10.5^2+16^2+25^2+40^2+70^2+100^2)
c-hm: (380/3.5+420/7+820/10.5+1050/16+1890/25+2700/40+4960/70+6950/100)/8
c-th: 977.8/hf
c-lp: 100*3.2616*365.25/year
---
## The descent followed from afar {#discesa}

Bolis Verora was launched from {{colonia}} to study the atmosphere. Twenty-three years ago it lost contact and came down by parachute, measuring pressure and temperature all the way to the ground, where it recorded {{pBar|2}} bar and 19 °C. Teodolinda Sanseverino brings Mirko Bellotti and Kesaru there with two sheets of paper. The first is an extract from the register of the descent. The colony followed the probe by listening to its radio carrier, and the frequency received was slightly lower than the one transmitted, because the probe was moving away from the aerial as it came down. With a carrier of 2.3 gigahertz and a speed of recession along the line of sight of 8 metres per second, the shift is about {{dp|0}} hertz: by measuring it the speed of descent was known.

The second sheet contains a table of galaxies. Teodolinda explains that the same idea, applied to light, gives the speed at which a galaxy recedes. For the probe a single measurement was enough; for the universe one has to combine many galaxies, each with its own error.

## The data {#tabella}

The table is illustrative: the values are built for the exercise, with distances and speeds similar to those of real galaxies. The distances come from Cepheids or from other indicators, with an uncertainty of about ten per cent; the speeds come from the redshift, with a small measurement error.

| Galaxy | Distance (Mpc) | Speed (km/s) | Ratio $v/d$ |
|---|---|---|---|
| A | 3.5 | 380 | 108.6 |
| B | 7.0 | 420 | 60.0 |
| C | 10.5 | 820 | 78.1 |
| D | 16 | 1050 | 65.6 |
| E | 25 | 1890 | 75.6 |
| F | 40 | 2700 | 67.5 |
| G | 70 | 4960 | 70.9 |
| H | 100 | 6950 | 69.5 |

## First attempt: the average of the ratios {#media}

Mirko works out the ratio between speed and distance for every galaxy, and takes the average: about {{hm|1}} kilometres per second per megaparsec. Teodolinda asks him to look at the column of the ratios. The first four galaxies give values scattered between 60 and 109; the last four stay between 67 and 76. Galaxy A, the nearest, weighs in the average as much as galaxy H, a hundred megaparsecs further away, and yet its ratio is the least reliable.

The reason is peculiar motion. Every galaxy, besides following the expansion, moves under the attraction of its neighbours with speeds of a few hundred kilometres per second. For galaxy A, at 3.5 megaparsecs, the expansion is about 245 kilometres per second, and a peculiar motion of 135 kilometres per second shifts its ratio by more than fifty per cent. For galaxy H the same peculiar motion would shift the ratio by less than two per cent.

## Second attempt: the line through the origin {#retta}

The Hubble-Lemaître law says $v=H_0d$: a straight line that passes through the origin. The least-squares method chooses the slope that makes smallest the sum of the squares of the residuals between the measured speeds and the predicted ones:
$$S(H)=\sum_i\left(v_i-Hd_i\right)^2 .$$
Taking the derivative with respect to $H$ and setting it equal to zero one obtains
$$H_0=\frac{\sum_i v_id_i}{\sum_i d_i^2}.$$
In this formula every galaxy counts in proportion to the square of its distance, and the distant galaxies, where peculiar motion weighs little, decide the result. With the data of the table one obtains {{hf|1}} kilometres per second per megaparsec.

Kesaru notices that the two estimates differ by almost five units, and asks which is right. Teodolinda answers that the second deals better with an error that always has the same size in speed; the first would give an equivalent result only if all the galaxies had the same relative error. Choosing the method means declaring what is known about the errors.

## The deviations {#scarti}

The residuals $v_i-H_0d_i$ say whether the model holds up. With {{hf|1}} km/s/Mpc the residuals are, in order, about +135, −69, +86, −69, +142, −96, +66 and −41 kilometres per second. They are positive and negative with no evident order, and their typical size, a hundred or so kilometres per second, is the one expected for peculiar motions. If the residuals grew systematically with distance, the straight line would be the wrong model: at much greater distances, of thousands of megaparsecs, the relation between distance and redshift curves, and its shape depends on the history of the expansion.

Another error concerns the distances. If the Cepheid scale were wrongly calibrated by ten per cent, all the distances would be wrong in the same direction, and the Hubble constant would change by ten per cent without the residuals revealing it. No number of additional galaxies corrects an error of this type. It is the same kind of error that in the 1950s led to the first estimates being corrected by a large factor, and that today is being looked for in the tension between the local measurements and those of the background radiation.

## Where the distances come from {#scala}

Kesaru asks how the distances in the table are known. Teodolinda describes a ladder with several rungs. The first is parallax: by observing a nearby star from two opposite points of the planet’s orbit, its apparent position against the background of the sky changes, and from the angle one derives the distance by geometry alone. The Gaia satellite has measured in this way the distances of more than a billion stars of our galaxy.

The second rung is the Cepheids, stars that pulsate with a period linked to their luminosity. Henrietta Leavitt discovered the relation in 1912, studying the Cepheids of the Small Magellanic Cloud; calibrated with the parallaxes of nearby Cepheids, it makes it possible to derive the luminosity of a distant Cepheid from its period, and from its apparent luminosity the distance. The third rung is type Ia supernovae, luminous enough to be seen at hundreds of megaparsecs, whose luminosity is calibrated in the galaxies where Cepheids too have been measured. Every rung inherits the errors of the previous ones, and this is why a calibration error on the first rung spreads to the whole table.

## What can be derived {#tempo}

The inverse of the Hubble constant has the dimensions of a time. With {{hf|1}} km/s/Mpc it is about {{th|1}} billion years: it is the time that the galaxies would have taken to reach their present distances if they had always receded at today’s speed. The age of the universe calculated with the complete cosmological model, which takes account of the slowing down due to matter and of the acceleration due to dark energy, is about 13.8 billion years, very close to it through a coincidence of cosmic history.

The light of galaxy H, a hundred megaparsecs away, left about 326 million years ago, that is about {{lp|0}} million of the planet’s years. Mirko remarks that the probe and the galaxies tell the same thing on different scales: a shifted frequency measures a speed, and the speed, combined with a distance, measures a history.

## Check questions {#controllo}

::: esercizio The probe’s carrier [base]
The probe transmitted at 2.3 gigahertz and was coming down, moving away from the aerial at 8 metres per second. By how much was the received frequency shifted? Use $\Delta f=f\,v/c$.
>>> soluzione
$\Delta f=2.3\times10^{9}\times8/(3.0\times10^{8})\approx{{dp|0}}$ hertz, towards lower frequencies.
:::

::: esercizio The weight of galaxy A [medio]
Repeat the average of the ratios leaving out galaxy A. What changes, and why?
>>> soluzione
The average of the seven remaining ratios is about 69.6 km/s/Mpc, very close to the least-squares result. Galaxy A is the nearest, and its peculiar motion alters the ratio more than any other.
:::

::: esercizio The Hubble time [medio]
One megaparsec is $3.086\times10^{19}$ kilometres. Work out $1/H_0$ in years for $H_0={{hf|1}}$ km/s/Mpc.
>>> soluzione
$1/H_0=3.086\times10^{19}/{{hf|1}}$ seconds, that is about $4.4\times10^{17}$ seconds, equal to about {{th|1}} billion years.
:::

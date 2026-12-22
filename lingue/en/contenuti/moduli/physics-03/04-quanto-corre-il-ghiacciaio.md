---
id: m04
titolo: How fast the glacier runs
sottotitolo: Five stakes planted among the seracs, a month of measurements with the total station and the check that the ice flows at constant velocity
tipo: esperimento
livello: applica
minuti: 40
luogo: raro:seracchi
concetti: uniform rectilinear motion; average velocity; least-squares line for the position law; position-time graph and slope; units of speed and conversions; models and domain of validity
fonti: Book of the galaxy, chapter “Uniform straight-line motion”, paragraph “Case studies and experimental activities”; L. Agassiz, Système glaciaire (1847), on the measurements of the Unteraar glacier; W. S. B. Paterson and K. M. Cuffey, The Physics of Glaciers, 4th edition (2010); I. Joughin and others, Further summer speedup of Jakobshavn Isbræ, The Cryosphere 8 (2014) 209; the measurements are invented
c-vy: 0.11004*365
c-vg: 0.11004*year
c-ts: 2000/0.11004/365
---
## The stakes among the seracs {#paline}

Upstream of the colony the glacier descends from a plateau through a gorge, and in its steepest part it breaks up into seracs, blocks and towers of ice separated by crevasses. Mirela Popescu, the colony’s glaciologist, wants to know how fast the ice flows at that point, because the front of the glacier is advancing towards the rover depot. At the beginning of a month she plants five aluminium stakes in a transverse row, from one bank of the tongue of ice to the other, in the level stretches between one crevasse and the next. Every five days she measures the position of each stake with the total station, set up on a pillar of rock on the bank.

The idea is an old one. In the 1840s the Swiss naturalist Louis Agassiz planted a row of poles across the Unteraar glacier, in the Bernese Alps, and discovered that after some time the row had curved: the ice at the centre of the tongue flowed faster than that near the banks. Ice behaves like a very viscous fluid, braked by the walls of the valley.

## The measurement {#misura}

For every stake the total station gives three coordinates. Mirela turns them into a single position, the distance travelled along the direction of flow of the glacier, measured from where the stake was on the first day. The ice, in the stretch measured, flows in an almost straight line, and the one-dimensional description is enough. The uncertainty of the total station over a distance of a few hundred metres is a few millimetres; Mirela estimates it at 4 millimetres for every position, taking account also of the tilt of the stakes, which the wind and the snow shift a little.

For the central stake, the third, the notebook gives:

| Day | 0 | 5 | 10 | 15 | 20 | 25 | 30 |
|---|---|---|---|---|---|---|---|
| Position (m) | 0.000 | 0.548 | 1.102 | 1.651 | 2.196 | 2.752 | 3.301 |

## The analysis {#analisi}

The position-time graph of the seven points is, by eye, a straight line. The least-squares line has a slope of 0.1100 m a day and an intercept of half a millimetre, compatible with zero. The residuals, that is the differences between the positions measured and those of the line, lie between $-4$ and $+2$ millimetres, and their standard deviation, about 2 millimetres, is a little smaller than the uncertainty estimated for each measurement. The residuals change sign without regularity, without growing in time and without forming an arc. Within the uncertainties, the stake moved with uniform motion for the whole month.

The uncertainty of the slope, with seven points spread over thirty days and 4 millimetres of uncertainty each, is about 0.15 millimetres a day. The velocity of the ice at the centre of the tongue is therefore written

$$ v = (0.1100 \pm 0.0002)\ \mathrm{m/day} . $$

In units better suited to glaciers, this is about {{vy|0}} metres per Earth year, or about {{vg|1}} metres in a year of {{pianeta}}, which lasts {{year|0}} Earth days.

## Where the uncertainty of the slope comes from {#incertezza}

The value of 0.15 millimetres a day has a calculation behind it. For a least-squares line with equal uncertainties $\sigma$ on all the positions, the uncertainty of the slope is

$$ \sigma_v = \frac{\sigma}{\sqrt{\sum_i (t_i - \bar t)^2}} . $$

With the seven days of measurement, from 0 to 30, the mean time is 15 days, and the sum of the squares of the deviations of the times is $15^2 + 10^2 + 5^2 + 0 + 5^2 + 10^2 + 15^2 = 700$ days². The square root is about 26.5 days, and 4 millimetres divided by 26.5 days give about 0.15 millimetres a day.

The formula also says how to improve the measurement. The uncertainty of the slope decreases if the measurements are more precise, if they are more numerous and above all if they are spread over a longer interval of time, because the deviations of the times enter squared. Doubling the duration of the campaign, for the same number of measurements, halves the uncertainty; doubling the number of measurements in the same month reduces it by only about thirty per cent. This is why Mirela prefers to measure a few times over a long period, rather than many times over a short one.

## The transverse profile {#profilo}

The five stakes, analysed in the same way, give five velocities:

| Stake | 1 (left bank) | 2 | 3 (centre) | 4 | 5 (right bank) |
|---|---|---|---|---|---|
| Velocity (m/day) | 0.031 | 0.083 | 0.110 | 0.087 | 0.028 |

The profile is the one that Agassiz had seen: largest at the centre, smallest near the banks, almost symmetrical. Every stake moves with uniform motion, but with a velocity different from the others. After a month the row, which on the first day was straight, has become an arc, with the centre more than two metres ahead of the ends. Mirela photographs the arc from the pillar: it is the visual proof that the glacier flows like a fluid.

## The comparison with the Earth {#terra}

The Earth’s glaciers in the Alpine valleys usually flow from some tens to some hundreds of metres a year; the fastest, the tongues that reach the sea in Greenland, exceed ten kilometres a year, and that of Jakobshavn reached in the summer of 2012 about 17 kilometres a year, more than forty metres a day. The colony’s glacier, with some forty metres a year, is slow. There are two reasons. The ice, at {{Tc|0}} degrees on average at the surface, is very cold and therefore much stiffer than Alpine ice, which is close to its melting point. And at the base of the glacier there is none of the meltwater that on Earth lubricates the bed and makes the mass slide over the rock: a glacier of this type flows almost only by internal deformation.

## The limits of uniform motion {#limiti}

Uniform motion describes a month of measurements well. Over longer times Mirela expects changes. The planet’s winter is long and cold, because the axis is inclined by more than twenty degrees, and colder ice should slow down; the snow that accumulates on the plateau increases the thickness and the slope, and should speed it up. For this reason the programme provides for repeating the measurement for a whole year of the planet, and for comparing the slopes from month to month. A model has to be judged in its domain of validity: here, a month and the central part of the gorge.

The front of the glacier is about two kilometres from the rover depot. At {{vy|0}} metres a year, if the front advanced at the velocity of the ice at the centre and without melting, it would reach it in about {{ts|0}} Earth years. The front, however, loses ice by sublimation and by collapses, and advances more slowly than the ice that feeds it: the estimate is an upper limit for the velocity of advance, and so a lower limit for the time.

## Check questions {#controllo}

::: esercizio The arc of the stakes [base]
After 30 days, how much further ahead is the central stake than stake 1? Express the velocity of stake 1 in centimetres a day.
>>> soluzione
The central stake moves by $0.110 \times 30 = 3.30$ m, stake 1 by $0.031 \times 30 \approx 0.93$ m: the difference is about 2.4 m. Stake 1 moves at 3.1 cm a day.
:::

::: esercizio Two measurements only [medio]
If Mirela had measured the central stake only on the first and the last day, with 4 mm of uncertainty each time, what uncertainty would she have had on the velocity? What would she have lost, besides precision?
>>> soluzione
$\sqrt 2 \times 0.004/30 \approx 0.00019$ m a day, a little more than the uncertainty obtained with the line, about 0.00015 m a day. Above all she would have lost the check of the model: with two points every motion seems uniform, and the residuals cannot be calculated.
:::

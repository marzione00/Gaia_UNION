---
id: m17
titolo: The magnetic field on an aurora night
sottotitolo: The brief for a field report, with the data of the magnetometer on the boulder, the structure required and the marking grid
tipo: relazione
livello: approfondisci
minuti: 60
luogo: raro:masso
concetti: magnetic field and Lorentz force; Cartesian components; polar coordinates and course angles; sum and difference of vectors; vector product; uncertainty of vector measurements; reference frames
fonti: Book of the galaxy, chapter “Vectors and reference frames”, paragraphs “Vector product: orientation, area and rotation” and “Vector measurements, resolution and uncertainty”; IAGA, conventions of geomagnetic observatories for the components X, Y, Z; the data are invented
c-qh: sqrt(21400^2+5300^2)
c-qf: sqrt(qh^2+38900^2)
c-qd: atan(5300/21400)*180/pi
c-qi: atan(38900/qh)*180/pi
---
## The brief {#consegna}

Far from the colony’s metal structures, on a large boulder isolated on the plain, the technical team has installed a three-axis magnetometer. The instrument measures every second the three components of the planet’s magnetic field, with an uncertainty of about 2 nanotesla on each. The boulder was chosen because the rock contains no magnetic minerals and because the nearest rover stops five hundred metres away.

During the night of the 14th of last month the sky lit up with an intense aurora, visible from the whole colony. The report required must answer a precise question: how did the magnetic field vector change during the aurora, in magnitude and direction, compared with a quiet night? It must also propose a physical interpretation of the change, within the limits of what the data allow us to say.

## The data {#dati}

The magnetometer uses the convention of the geomagnetic observatories on Earth: the component $X$ is directed towards geographic north, the component $Y$ towards the east, the component $Z$ downwards. The table gives the mean values over ten minutes.

| Moment | $X$ (nT) | $Y$ (nT) | $Z$ (nT) | Notes |
|---|---|---|---|---|
| Quiet night, 23.00 | 21,400 | 5,300 | 38,900 | clear sky, no aurora |
| Beginning of the aurora, 22.40 | 21,380 | 5,330 | 38,910 | faint arcs to the north |
| Maximum of the aurora, 23.20 | 20,950 | 5,610 | 39,020 | coronas and curtains in motion |
| End of the aurora, 0.30 | 21,300 | 5,380 | 38,930 | diffuse glows |

The quiet night is that of three days before. The instrument was calibrated before installation with a reference coil; its drift, checked at every visit, has so far been less than 1 nT a month.

## The structure required {#struttura}

The report must have six sections, in this order.

1. **Question.** One or two sentences that restate the question of the brief.
2. **Method.** The instrument, the place, the convention of the axes, how the mean values and their uncertainties were obtained.
3. **Results.** For each of the four moments: horizontal component $H = \sqrt{X^2 + Y^2}$, total magnitude $F$, declination $D = \arctan(Y/X)$ and inclination $I = \arctan(Z/H)$, in a table with the units. For the maximum of the aurora, the change vector $\Delta\vec B$ with respect to the quiet night, with its magnitude.
4. **Analysis.** How much magnitude and direction change; which component changes most; whether the changes exceed the uncertainties.
5. **Interpretation.** A plausible physical explanation, with its limits declared.
6. **Limits and proposals.** At least two limits of the measurement and one concrete proposal to improve it.

## Indications for writing {#scrittura}

For the quiet night the values expected are, as a check, $H \approx {{qh|0}}$ nT, $F \approx {{qf|0}}$ nT, a declination of about {{qd|1}} degrees towards the east and an inclination of about {{qi|1}} degrees downwards. The diary of the first crew gives a declination of about fourteen degrees measured with the compasses, and the comparison should be discussed.

The uncertainties of the derived quantities are estimated with propagation: for the magnitude $F$, with equal and independent uncertainties of 2 nT on the three components, the uncertainty is about 2 nT, because every component enters weighted by its own direction cosine and the sum of the squares of the cosines is one. For the declination, an error of 2 nT on the component $Y$ with $H$ of about 22,000 nT shifts the angle by about $2/22{,}000$ radians, that is by about 0.005 degrees. These estimates have to be written explicitly, because they decide whether the changes observed are significant.

In the interpretation it is useful to recall that auroras are produced by charged particles that arrive from the star and are guided along the lines of the magnetic field towards the polar regions. On a particle of charge $q$ and velocity $\vec v$ the field exerts the Lorentz force $\vec F = q\,\vec v \times \vec B$, perpendicular both to the velocity and to the field: the particle is not accelerated along the field, and the component of its velocity perpendicular to the field makes it circle around the lines. During an intense aurora large electric currents flow in the upper atmosphere, and the magnetometer on the ground measures the magnetic field produced by these currents, which is added as a vector to the field of the planet. The report may discuss in which direction a horizontal current above the boulder should flow to produce at ground level the change observed, using the right-hand rule; it must declare, however, that the data of a single station are not enough to locate it.

Facts and interpretations are to be kept separate: the numbers of the table are facts, the presence and the direction of a current are hypotheses.

## The marking grid {#griglia}

| Criterion | What is observed | Marks |
|---|---|---|
| Answer to the question | The report says by how much the magnitude and direction of the field changed at the maximum of the aurora, with numbers and units | 4 |
| Vector calculations | $H$, $F$, $D$, $I$ and $\Delta\vec B$ are calculated correctly, with the right quadrant for the angles | 4 |
| Uncertainties | The uncertainties of the derived quantities are estimated and used to judge significance | 3 |
| Conventions | The axes and the senses are declared; the declination is distinguished from the course and from the meteorological direction | 2 |
| Interpretation | The hypothesis of auroral currents is presented with the Lorentz force and with its limits | 3 |
| Limits and proposals | Two limits and one concrete proposal, for example a second station some tens of kilometres away | 2 |
| Clarity and structure | The sections follow the structure required; tables and figures are legible | 2 |

The total is 20 marks.

## The mistakes that the grid penalises {#errori}

The reports of previous years have shown some recurring mistakes. The commonest is to confuse the change of the magnitude with the magnitude of the change: the magnitude of $\vec B$ changes by a few tens of nanotesla, while the vector $\Delta\vec B$ has a magnitude of over five hundred nanotesla, because the field has mainly rotated. A second mistake is to calculate the declination with the tangent without checking the signs of the components. A third is to forget that $Z$ is positive downwards, and to give the inclination the wrong sign. A fourth is to present the auroral current as a measured fact. Finally many reports give seven significant figures for quantities known to within a few nanotesla.

## Check questions {#controllo}

::: esercizio The change at the maximum [medio]
Work out the vector $\Delta\vec B$ between the maximum of the aurora and the quiet night, and its magnitude. Compare it with the change of the magnitude $F$, which at the maximum is about 44,642 nT.
>>> soluzione
$\Delta\vec B = (20{,}950 - 21{,}400,\ 5610 - 5300,\ 39{,}020 - 38{,}900) = (-450,\ 310,\ 120)$ nT, with magnitude $\sqrt{450^2 + 310^2 + 120^2} \approx 559$ nT. The magnitude $F$ changes instead by about $44{,}642 - {{qf|0}} \approx -71$ nT: the field has mainly changed direction.
:::

::: esercizio The force on a proton [avanzato]
A proton moves towards the east at 400 km/s in a magnetic field directed downwards with magnitude 39,000 nT. Work out the magnitude and direction of the Lorentz force, with charge $1.60 \times 10^{-19}$ C.
>>> soluzione
With the axes $x$ towards the east, $y$ towards the north and $z$ upwards, $\vec v$ lies along $\hat\imath$ and $\vec B$ along $-\hat k$. Since $\hat\imath \times \hat k = -\hat\jmath$, the product $\hat\imath \times (-\hat k)$ is $\hat\jmath$: the force points towards the north. The magnitude is $qvB = 1.60 \times 10^{-19} \times 4.0 \times 10^5 \times 3.9 \times 10^{-5} \approx 2.5 \times 10^{-18}$ N.
:::

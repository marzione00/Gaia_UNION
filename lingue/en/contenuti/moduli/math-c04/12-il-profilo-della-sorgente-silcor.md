---
id: m12
titolo: The profile of the Scaturigo Silcor
sottotitolo: [sottotitolo] Seven temperatures measured along a radius of a hot spring; a system of two equations gives a linear model, the residuals show that it is not enough, a system of three equations gives a model of the second degree, and a quadratic equation says where the boundary between two coloured rings lies
tipo: dati
livello: applica
minuti: 35
luogo: raro:sorgente
concetti: linear systems and position of the lines; substitution, comparison and elimination; quadratic formula and discriminant; from the text to the equation; solution set
fonti: [fonti] Matematica di base, course book, chapter “Equations and systems”, paragraphs “Proportions and systems” and “Building the equation from the text”; the data are invented, consistent with the boiling temperature at the planet’s pressure
---
## [tit] The spring {#sorgente}

The Scaturigo Silcor is a pool of hot water 37 metres across, at the centre of a basin of mineral deposits. At a pressure of {{pBar|1}} bar water boils at 212 degrees: the boiling temperature grows with the pressure, according to the Clausius–Clapeyron relation. At the centre the water comes close to boiling and cools towards the edge, where the air is at {{Tc|0}} degrees on average. The coloured rings are mats of different microorganisms, each suited to one range of temperature, and the centre stays blue.

Arrigo Sacchetti and Livia Righini measure the temperature profile for the biologists of {{colonia}}, who want to know where the boundaries between the rings lie. A telescopic arm, resting on the edge, carries a thermal probe along a radius, from the centre towards the shore.

## The data {#dati}

The table gives the distance $r$ from the centre, in metres, and the temperature $T$, in degrees, with an uncertainty of about one degree.

| $r$ (m) | 0 | 3 | 6 | 9 | 12 | 15 | 18 |
|---|---|---|---|---|---|---|---|
| $T$ (°C) | 209 | 197 | 182 | 166 | 147 | 126 | 101 |

The temperature falls by 108 degrees in 18 metres. Livia looks at the differences between successive measurements: $-12$, $-15$, $-16$, $-19$, $-21$, $-25$. The descent speeds up towards the edge, where the water is shallower and gives up heat to the air and to the bottom. A straight line would have all its differences equal, so the data already suggest that a linear model will be approximate.

## [tit] A linear model {#lineare}

Arrigo suggests trying a straight line all the same, $T=a+br$, and fixing it with the two end points. The two conditions give a system:
$$\begin{cases}a+0\cdot b=209\\a+18\,b=101.\end{cases}$$
The first equation gives at once $a=209$, and substituting into the second $18b=-108$, that is $b=-6$. The model is $T=209-6r$: six degrees less for each metre.

The check is made at the inner points. At 9 metres the model predicts 155 degrees, while the measurement gives 166: the residual, the difference between measurement and model, is 11 degrees, far more than the uncertainty of the probe. At 3 metres the residual is $197-191=+6$, at 15 metres $126-119=+7$. All the inner residuals are positive: the line passes below the data in the middle and touches them only at the ends. A good model would leave small residuals of alternating sign; residuals all of the same sign, arranged in an arc, signal a wrong shape.

## [tit] A model of the second degree {#parabola}

The next step is a parabola, $T=a+br+cr^2$, with three unknown coefficients. Three conditions are needed, and Livia chooses the points at 0, 9 and 18 metres:
$$\begin{cases}a=209\\a+9b+81c=166\\a+18b+324c=101.\end{cases}$$
With $a=209$ two equations are left, $9b+81c=-43$ and $18b+324c=-108$. Multiplying the first by 2 and subtracting it from the second eliminates $b$: $162c=-22$, that is $c=-\tfrac{11}{81}\approx-0.136$. Going back, $9b=-43+11=-32$, so $b=-\tfrac{32}9\approx-3.56$. The model is
$$T\approx209-3.56\,r-0.136\,r^2.$$
The check at the four points not used gives 197.1 at 3 metres, 182.8 at 6, 146.8 at 12 and 125.1 at 15, against the measurements 197, 182, 147 and 126. The residuals are all smaller than one degree, that is within the uncertainty of the probe, and have different signs. The parabola describes the data.

The construction shows a use of systems different from that of blending problems: the unknowns are the coefficients of a model, and each measurement chosen provides a linear equation in those coefficients, even though the model, in the variable $r$, is of the second degree. With more measurements than unknowns we could use them all, looking for the coefficients that make the sum of the squares of the residuals smallest: this is the method of least squares, which also leads to a linear system.

## [tit] Where the boundary lies {#confine}

The biologists know that the orange mat grows below 150 degrees and the green one above. Livia has to find the distance at which the model equals 150:
$$209-\frac{32}9r-\frac{11}{81}r^2=150.$$
Multiplying by 81 and rearranging we obtain the quadratic equation $11r^2+288r-4779=0$. The discriminant is $288^2+4\cdot11\cdot4779=293{,}220$, positive, and the two roots are
$$r=\frac{-288\pm\sqrt{293{,}220}}{22}\approx\frac{-288\pm541.5}{22}.$$
The negative root, about $-37.7$, has to be discarded, because a distance from the centre is positive or zero; what is left is $r\approx11.5$ metres. The product of the roots, $-4779/11$, is negative, and the relations between coefficients and roots had announced it: one positive root and one negative. The boundary between the green and the orange ring therefore lies about 11.5 metres from the centre, and Arrigo finds it, on the spot, a few decimetres from the prediction.

## [tit] Inside and outside the data {#estrapolare}

Using a model between two measurements is called interpolating; using it beyond the last measurement is called extrapolating. Livia tries both. At 7.5 metres from the centre the parabola predicts about 175 degrees, a value between the measurements at 6 and at 9 metres, entirely plausible. At the shore, at 18.5 metres, it predicts about 97 degrees, just beyond the last measurement, still reasonable because the air nearby is at 87 degrees.

At 25 metres, on the other hand, the parabola would give about 35 degrees: colder than the surrounding air, on ground heated by a hot spring. The number is absurd, because at 25 metres the water has ended and the physics is different. A model built on data holds inside the interval in which the data were collected, and its mathematical form, which goes on to infinity, is silent on what happens outside.

## What the data say {#bilancio}

A model is fixed with a system: as many equations as there are coefficients, one for each point chosen. The residuals at the points left out of the construction serve to judge the model. Large residuals all of the same sign call for a different shape, small alternating ones say that the shape is right. Once the model has been chosen, the biologists’ questions become equations, and the physical meaning selects the solutions. The model holds only over the interval measured: beyond the shore, where the water ends, the parabola would go on falling below the temperature of the air, and nobody should use it.

## Check questions {#controllo}

::: esercizio [blocco] Another boundary [medio]
With the linear model $T=209-6r$, at what distance is the temperature 150 degrees? How far is this from the prediction of the model of the second degree?
>>> soluzione
From $209-6r=150$ we obtain $r=59/6\approx9.8$ m. The model of the second degree gives about 11.5 m: the difference is almost two metres, because the line passes below the data in the central part and brings the boundary forward.
:::

::: esercizio [blocco] A parabola through three points [medio]
Find the parabola $T=a+br+cr^2$ that passes through $(0,10)$, $(1,12)$ and $(2,18)$.
>>> soluzione
From the first point $a=10$. From the others: $b+c=2$ and $2b+4c=8$, that is $b+2c=4$. Subtracting, $c=2$ and $b=0$. The parabola is $T=10+2r^2$, and the check gives 10, 12 and 18.
:::

::: esercizio [blocco] The sign of the residuals [medio]
Why do residuals that are all positive at the inner points indicate that a straight line is the wrong model, even when none of them is enormous?
>>> soluzione
Random errors of measurement produce residuals of varying sign, at times above and at times below the model. Residuals all of the same sign, growing towards the centre, show a systematic tendency: the data bend and the line does not. The problem is the shape of the model, and measuring with greater care would not solve it.
:::

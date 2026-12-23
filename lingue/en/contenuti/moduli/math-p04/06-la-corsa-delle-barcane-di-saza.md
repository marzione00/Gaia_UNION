---
id: m06
titolo: The march of the Arenae Saza
sottotitolo: Estimates on the migration of crescent dunes; a speed inversely proportional to height, the derivative that measures how much the speed depends on an error in the height, the displacement of a dune that is getting lower calculated as an integral and compared with a quick estimate, and the time in which a small dune catches up with a large one
tipo: stima
livello: applica
minuti: 40
luogo: raro:barcane
concetti: derivative as linear approximation; Riemann sums and integral; fundamental theorem of calculus; second derivative and convexity
fonti: Matematica di base, course book, advanced topic P04 “Limiti, variazione e accumulazione”, paragraphs “La derivata come parte lineare della variazione”, “Rettangoli, sezioni e integrale di Riemann” and “Il teorema fondamentale e le primitive”; relation between the migration speed of barchans, the sand flux at the crest and the height of the dune; the value of the flux is a working hypothesis
---
## Six crescents in the wind {#dune}

The Arenae Saza are six crescent-shaped dunes, from less than three to more than six metres high, with their horns pointing west: the prevailing wind blows from the east. Dunes of this type form where the wind almost always blows from the same direction and sand is scarce. The side exposed to the wind rises gently, the opposite one is steep, close to the angle of repose of sand, about 33 degrees, beyond which the sand slides. The dunes advance: the wind moves the sand up the gentle side, and the sand falls beyond the crest on the steep side.

Olimpia Sbaraglia has followed the dunes for some years with the outpost’s images and brings the data to Gilberta Mazzocchi’s class. The lowest dune, 2.8 m high, runs about 2.3 times as fast as the highest, 6.5 m high. Ninfa Bellagamba asks why small dunes are faster.

## A speed inverse to the height {#velocita}

Olimpia explains the reason. The quantity of sand that the wind carries beyond the crest, for every metre of width, is similar for all the dunes, because it depends mainly on the wind. To advance by a metre, however, a high dune has to move more sand than a low one, in proportion to its height. If $Q$ is the volume of sand that passes the crest in a year for every metre of width and $H$ the height, the speed of the dune is about
$$v=\frac{Q}{H}.$$
The ratio between the heights of the extreme dunes, $6.5/2.8\approx2.32$, coincides with the ratio between the speeds observed. Olimpia estimates $Q$ at about 60 m² a year, a value she takes as a working hypothesis. With this value the lowest dune advances by about 21 m a year, the highest by about 9 m.

Gilberta points out that the formula makes sense only within a certain interval of heights. Ninfa asks what happens when the height becomes very small: the speed would grow without limit. Olimpia answers that a dune that is too low stops being a barchan, because below a certain height the steep side does not form and the sand is scattered. The formula describes real dunes, and its behaviour for $H$ near zero must be excluded from the model.

## How much an error in the height weighs {#sensibilita}

The heights of the dunes are measured from the images, with an error of about 10 cm. By how much, then, is the speed wrong? Gilberta uses the derivative as a linear approximation: a small change $\Delta H$ in the height produces a change in the speed of about $v'(H)\,\Delta H$, with $v'(H)=-Q/H^2$. For the 2.8 m dune an error of 10 cm in the height changes the speed by about $60\cdot0.1/2.8^2\approx0.77$ m a year; for the 6.5 m dune by only about 0.14 m a year. The speed of small dunes is much more sensitive to errors of measurement.

Ninfa observes that, in relative terms, the two dunes are alike: 10 cm are 3.6% of 2.8 m and 1.5% of 6.5 m, and the speed changes by the same percentage as the height, with the opposite sign. Gilberta confirms: for a law of the type $v=Q/H$ the relative change in the speed is the opposite of the relative change in the height. And an error of 30% in $Q$, the most uncertain hypothesis, shifts all the speeds by 30%, leaving their ratios unchanged. This is why the ratio 2.3 between the speeds is a more solid datum than the speeds themselves.

## A dune that is getting lower {#integrale}

Olimpia has noticed that one of the central dunes is losing sand: in twenty years its height should fall from 4 m to 2 m, in a roughly uniform way. How far will it advance? Ninfa proposes a quick estimate: the mean height is 3 m, so the mean speed would be $60/3=20$ m a year, and in twenty years the dune would advance by 400 m.

Gilberta proposes the exact calculation in the model. The height is $H(t)=4-0.1\,t$, with $t$ in years, and the displacement is the integral of the speed:
$$s=\int_0^{20}\frac{60}{4-0.1\,t}\,dt=\Bigl[-600\,\ln(4-0.1\,t)\Bigr]_0^{20}=600\,\ln2\approx416\ \text{m}.$$
The quick estimate is wrong by about 4%, and it falls short. Gilberta explains why with convexity: the function $1/H$ has a positive second derivative, its graph is curved upwards, and the mean of the values of $1/H$ exceeds the value of $1/H$ at the mean. The phases in which the dune is low and fast weigh more than the quick estimate recognises. For an order-of-magnitude estimate the quick road is enough; to predict when the dune will reach the rovers’ road, the integral is needed.

## A dune that catches up with another {#sorpasso}

The lowest dune lies 200 m to the east of the highest, on the same line of the wind. Ninfa asks when it will catch up. If the heights stayed constant, the relative speed would be about $21.4-9.2=12.2$ m a year, and the distance would shrink to zero in about 16 years. Olimpia tells that when a small barchan catches up with a large one, the two exchange sand and the small one seems to pass through the large one, reappearing on the other side: a behaviour that the formula for the speed does not describe. The estimate says when they will begin to interact, and leaves to other models what will happen afterwards.

Olimpia adds an observation about the steep side of the dunes. The sand that the wind carries beyond the crest accumulates on the leeward side until the slope reaches the angle of repose, about 33 degrees; at that point it slides, and the slope returns to just below the threshold. The steep side thus grows by small successive slides, and the dune advances in jerks, each of them tiny. Ninfa notes that the speed of the dune, calculated as the derivative of its position, is a mean over many slides: on a scale of days the position grows in steps, on a scale of years it can be treated as a differentiable function. The choice of the scale decides whether a continuous model is suitable.

## What remains {#bilancio}

The speed of a barchan is about the sand flux at the crest divided by the height, and this explains why small dunes run faster. The derivative of the speed with respect to the height measures how far an error of measurement is propagated, and shows that small dunes are the most sensitive. The displacement of a dune that changes height is the integral of the speed; an estimate with the mean height falls short, because $1/H$ is convex. Every model has an interval of validity, and its extreme behaviours should be compared with the phenomenon.

## Check questions {#controllo}

::: esercizio A 5 m dune [base]
With $Q=60$ m² a year, how far does a dune 5 m high advance in a year? By how much does the speed change if the height is wrong by 20 cm?
>>> soluzione
$60/5=12$ m a year. The derivative is $-60/25=-2.4$ m a year per metre, and 20 cm change the speed by about $0.48$ m a year, 4%.
:::

::: esercizio The ratio of the speeds [base]
Two dunes are 3 m and 4.5 m high: which runs faster, and by how many times?
>>> soluzione
The lower one, $4.5/3=1.5$ times as fast, whatever the value of $Q$.
:::

::: esercizio A dune that grows [medio]
A dune grows from 3 m to 5 m in twenty years, uniformly. Work out the displacement with $Q=60$ m² a year and compare it with the estimate that uses the mean height.
>>> soluzione
$H=3+0.1\,t$, and $s=\int_0^{20}\frac{60}{3+0.1t}dt=600\ln\frac53\approx306$ m. With the mean height of 4 m: $20\cdot15=300$ m, short again.
:::

::: esercizio Relative sensitivity [medio]
Show that for $v=Q/H$ the relative change in the speed, $\Delta v/v$, is about the opposite of $\Delta H/H$.
>>> soluzione
With the linear approximation $\Delta v\approx v'(H)\Delta H=-\frac{Q}{H^2}\Delta H$. Dividing by $v=Q/H$ we obtain $\frac{\Delta v}{v}\approx-\frac{\Delta H}{H}$.
:::

---
id: m05
titolo: The can at the spring
sottotitolo: An experiment at the edge of the hot spring, where a student pierces a can at five heights, measures the range of the jets and the flow rate of a hole, checks Torricelli’s law and discovers that a jet carries less water than the theory predicts
tipo: esperimento
livello: applica
minuti: 45
luogo: raro:sorgente
concetti: efflux speed; Bernoulli's equation; flow rate and continuity equation; Stevin's law; limits of the ideal fluid
fonti: Book of the galaxy, chapter “Fluids and pressure”, paragraph “Fluids in motion: applications of Bernoulli’s equation”, example on the velocity of efflux from a tank; E. Torricelli, De motu gravium naturaliter descendentium (Florence, 1644); measurements by Jonah Petrakis, invented data built for the exercise
c-v5: sqrt(2*g*0.5)
c-qi: pi*0.005^2*sqrt(2*g*0.5)*1000
c-ti: 2/(pi*0.005^2*sqrt(2*g*0.5)*1000)
c-cd: 2/(pi*0.005^2*sqrt(2*g*0.5)*1000)/14.0
c-ve: sqrt(2*9.81*0.5)
c-rt: 100*(sqrt(9.81/g)-1)
c-te: 14.0*sqrt(g/9.81)
---
## The spring {#sorgente}

The hot spring upstream of {{colonia}} is a pool of clear water, about twenty metres wide, at the centre of a hollow of coloured mineral deposits. At the centre the water arrives close to boiling; towards the edge it cools, and where it leaves the hollow in a small stream it is only lukewarm. Jonah Petrakis chooses that stream for his experiment, because it offers him what he needs: a jet of water that is continuous, abundant and free.

He brings with him a plastic can a metre tall, a one-centimetre drill bit, a tape measure, a stopwatch and a two-litre graduated bottle. The question is Torricelli’s: with what velocity does water come out of a hole, and what does it depend on?

## The device {#dispositivo}

Jonah rests the can on the flat ground beside the stream and makes five holes on the same vertical line, at 20, 40, 50, 60 and 80 centimetres below the rim. Then he channels the stream into the can with a gutter, so that the water enters faster than it leaves through the holes: the can stays full to the rim, and the excess water overflows. In this way the level stays constant, and with it the pressure at each hole. Finally he plugs all the holes with corks, and opens them one at a time.

For each hole he measures two quantities: the range, the horizontal distance from the wall of the can to the point where the jet touches the ground; and, for the hole at 50 centimetres, the flow rate, through the time that the jet takes to fill the two-litre bottle.

## The prediction {#previsione}

By Torricelli’s law, which is derived from Bernoulli’s equation, water comes out of a hole at a depth $h$ below the surface with velocity $v = \sqrt{2gh}$. Once out of the hole, the water moves like a projectile launched horizontally from a height $y$, the height of the hole above the ground, and touches the ground after a time $\sqrt{2y/g}$. The range is therefore

$$x = v\sqrt{\frac{2y}{g}} = 2\sqrt{h\,y}.$$

The formula contains two surprises. The first: gravity has vanished. On Earth, with an identical can, the jets would arrive at exactly the same distance; the stronger gravity makes the water come out faster, but also makes it fall sooner. The second: since $h + y$ is the height of the can, one metre, the holes at 20 and at 80 centimetres should have the same range, and so should those at 40 and at 60; the hole halfway up should reach farther than all of them, exactly one metre.

## The measurements {#misure}

| hole, depth $h$ (cm) | height $y$ (cm) | predicted range (cm) | measured range (cm) |
|---:|---:|---:|---:|
| 20 | 80 | 80 | 77 |
| 40 | 60 | 98 | 94 |
| 50 | 50 | 100 | 96 |
| 60 | 40 | 98 | 95 |
| 80 | 20 | 80 | 76 |

The two-litre bottle, under the jet of the hole at 50 centimetres, fills in 14.0 seconds, the mean of five trials.

## The analysis {#analisi}

The measured ranges follow the prediction in their trend: they are symmetrical about the central hole, which reaches farther than all the others, and the pairs of holes at 20 and 80, at 40 and 60 centimetres arrive at almost the same distance. But they are all shorter, by about four per cent. The difference is systematic, and suggests that the water comes out a little more slowly than $\sqrt{2gh}$: the ratio between the real velocity and the ideal one, which engineers call the velocity coefficient, is here about 0.96. The loss comes from the friction of the water against the edge of the hole, which viscosity makes inevitable.

The flow rate holds a bigger surprise. From the hole at 50 centimetres the water should come out at $\sqrt{2 \times {{g|2}} \times 0.5} \approx {{v5|2}}$ m/s. With a hole one centimetre in diameter, the ideal flow rate is about {{qi|3}} litres per second, and the bottle should fill in about {{ti|1}} seconds. It takes 14.0 instead: the real flow rate is only about {{cd|2}} times the ideal one.

The loss of velocity, four per cent, explains a very small part of the difference. The rest comes from the shape of the jet. Jonah looks at it closely with a lens and sees that, just after leaving the hole, the jet narrows, and a few millimetres farther on its cross-section is visibly smaller than that of the hole. The water that reaches the hole from inside the can converges from all directions, including along the wall, and has difficulty in turning the corner suddenly: the jet goes on narrowing after it has come out. It is the vena contracta, studied as early as Newton, and for a hole with a sharp edge it reduces the useful cross-section to about sixty per cent of that of the hole. The discharge coefficient, the product of the contraction and the velocity coefficient, is for holes like this one about 0.6, in good agreement with Jonah’s measurement.

## The comparison with the Earth {#terra}

Jonah concludes with a comparison. On Earth the range of the jets would be the same, but the flow rate would differ: from the hole at 50 centimetres the water would come out at about {{ve|2}} m/s, and the bottle would fill in about {{te|1}} seconds, because the velocity of efflux grows with the square root of gravity. The time needed to empty a tank, a figure of great interest to the colony’s engineers, is longer on the planet by about {{rt|0}} per cent than on Earth.

## The sources of error {#errori}

In the notebook Jonah lists the limits of the measurement. The point of impact of the jets is ragged, and its position has an uncertainty of a couple of centimetres; for this reason he repeated every measurement three times. The level of the can oscillates by a few millimetres because of the waves produced by the gutter. Lukewarm water is less viscous than cold water, and the velocity coefficient depends a little on temperature. Finally the wind, weak as it is in the hollow, bends the longest jets. None of these effects explains the reduced flow rate, which repeats itself identically at every trial: the vena contracta is a property of the hole, and to measure a flow rate with a hole it is necessary to know its coefficient, or to calibrate it.

## Check questions {#controllo}

::: esercizio The farthest-reaching hole [base]
Why does the jet of the hole halfway up reach farther than all the others?
>>> soluzione
The range is $2\sqrt{hy}$, with $h + y$ constant. The product of two numbers with a fixed sum is greatest when they are equal, that is for $h = y$, halfway up.
:::

::: esercizio A taller can [medio]
If the can were two metres tall, at what depth would it have to be pierced to obtain the greatest range, and what would this be, in the ideal model?
>>> soluzione
At one metre, half the height, with a range of $2\sqrt{1 \times 1} = 2$ m.
:::

::: esercizio The flow rate with the coefficient [medio]
A hole 2 cm in diameter opens 1.8 m below the surface of a cistern. With a discharge coefficient of 0.6, how much water comes out in one minute on the planet?
>>> soluzione
$Q = 0.6 \times \pi (0.01)^2 \sqrt{2 \times {{g|2}} \times 1.8} \approx 1.06 \times 10^{-3}$ m³/s, about 63 litres per minute.
:::

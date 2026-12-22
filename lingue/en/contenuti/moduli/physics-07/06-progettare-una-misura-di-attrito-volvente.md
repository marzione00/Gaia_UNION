---
id: m06
titolo: Designing a measurement of rolling friction
sottotitolo: How to choose a method, estimate the uncertainty in advance and notice a hidden disturbance, in order to measure how much a wheel brakes on the travertine terraces
tipo: progetto
livello: applica
minuti: 40
luogo: raro:travertino
concetti: rolling friction; measuring forces; inclined plane and resolution of forces; quadratic drag; equilibrium condition
fonti: Book of the galaxy, chapter “Friction and constraints”, paragraphs “Real friction: model, threshold and limits” and “Inclined plane”; JCGM 100:2008, Evaluation of Measurement Data, Guide to the Expression of Uncertainty in Measurement; J. R. Taylor, An Introduction to Error Analysis (University Science Books, second edition 1997)
c-nn: 50*g
c-fr: 0.01*50*g
c-ef: 0.5/(0.01*50*g)*100
c-th: atan(0.01)*180/pi
c-hh: 4*0.01*100
c-eh: 0.1/(4*0.01*100)*100
c-fd: 0.5*pPa*0.029/(8.314*T)*0.3*0.5^2
c-fd2: 0.5*pPa*0.029/(8.314*T)*0.3*0.1^2
c-rd: 0.5*pPa*0.029/(8.314*T)*0.3*0.5^2/(0.01*50*g)*100
---
## Farida’s question {#domanda}

The harbour of {{colonia}} wants to build a road for the trolleys as far as the travertine terraces to the east of the coast, where the stone for the walls of the new houses is quarried. The terraces are steps of limestone deposited by the hot springs, with almost flat, smooth surfaces, and Farida Nazari would like to know whether the trolleys can travel over them directly, without paving. The quantity to be measured is the coefficient of rolling friction of the trolleys’ wheels on travertine, and Farida asks Mei Zhou and her classmates to design the measurement.

The module follows the design before the measurement: the choice of the method, the estimate of the uncertainty, the discovery of a disturbance, the final version.

## What is measured {#grandezza}

A wheel rolling on a surface deforms a little, and deforms the surface, at the point of contact. The deformations, which are repeated at every turn, dissipate energy, and the net effect is a force that opposes the motion. For many pairs of materials this force is proportional to the normal force,

$$ F_r = C_r\,N , $$

and the coefficient $C_r$, the coefficient of rolling friction, is much smaller than the coefficients of sliding friction: about a thousandth for a steel wheel on a rail, about a hundredth for an inflated tyre on a smooth road, a few hundredths on sandy ground. For the trolleys on travertine, Farida expects a value of around a hundredth. The test trolley has a mass of 50 kilograms, and the normal force is about {{nn|0}} N. If $C_r$ is one hundredth, the force to be measured is about {{fr|1}} N.

## First method: pulling with the dynamometer {#primo}

The most immediate idea is to pull the trolley at constant velocity with a dynamometer and read the force. At constant velocity the resultant is zero, and the pull equals the resistance. Mei estimates the uncertainty at once. The workshop dynamometer has a full scale of 50 N and is read with a resolution of about half a newton. Half a newton on about {{fr|1}} N is a relative uncertainty of about {{ef|0}} per cent, too large for a useful result. A more sensitive dynamometer exists, but pulling by hand at a really constant velocity is difficult, and the oscillations of the hand shift the pointer by more than the resolution.

## Second method: the ramp {#secondo}

Mei proposes a different method, which replaces the measurement of a small force with the measurement of an angle. A board 4 metres long, covered with a slab of the same stone, is placed on the travertine, and it is inclined a little. On a plane inclined at an angle $\theta$, the component of the weight along the plane is $m g \sin\theta$, and the normal force $m g \cos\theta$. The trolley, given a slight push, goes on at constant velocity when the component of the weight equals the rolling friction:

$$ m g \sin\theta = C_r\, m g \cos\theta \qquad\Rightarrow\qquad C_r = \tan\theta . $$

The mass and gravity disappear from the result, and there remains an angle to be measured. For a coefficient of one hundredth, the angle is about {{th|2}} degrees, too small for a protractor. It is better measured as the ratio between the difference in height of the ends of the board and its length: with a four-metre board, the difference in height is about {{hh|0}} centimetres. With a caliper and a level the difference in height is measured with an uncertainty of about one millimetre, that is of about {{eh|1}} per cent. The length of the board, measured with a tape measure, contributes a negligible uncertainty. The second method promises an uncertainty about four times smaller than the first.

## The hidden disturbance {#disturbo}

In the first test the ramp gives a value of $C_r$ that changes with the velocity of the push, and the fact alarms the team. With the trolley pushed gently, the difference in height needed for uniform motion is smaller; with the trolley pushed hard, larger. A true rolling friction, proportional to the normal force, ought to be independent of the velocity.

The disturbance is the air. The trolley, with an effective cross-section of about 0.3 square metres, at half a metre per second undergoes in the planet’s dense air a drag of about {{fd|2}} N, about {{rd|0}} per cent of the force to be measured. The ramp measures the sum of rolling friction and air resistance, and the second, which grows with the square of the velocity, falsifies the result. On Earth the same drag would be of a few hundredths of a newton, and nobody would notice it.

## The final version {#finale}

The team corrects the design in two ways. First of all it slows down: with the trolley at ten centimetres per second, the air resistance falls to about {{fd2|3}} N, twenty-five times less, and becomes negligible compared with the uncertainty of the difference in height. To check the velocity, two light gates a metre apart measure the time of passage, and a trial is accepted only if the time stays the same, to within 5 per cent, on the two stretches of the board. Then the team repeats the measurement: ten trials, with the trolley taken apart and reassembled each time, and a mean.

The final result, written in the notebook of the station, has the form that every measurement requires: a value and its uncertainty, with the method and the conditions. The wheels of the trolleys, on dry travertine, have a coefficient of rolling friction of $0.012 \pm 0.001$, at a velocity of ten centimetres per second, with tyres inflated to their working pressure. The value is close to that of smooth roads, and Farida decides that the trolleys can travel over the terraces without paving.

## The uncertainty budget {#bilancio}

Before writing the result, Mei compiles the uncertainty budget, a table that lists every source of error and its contribution to the coefficient. The reading of the difference in height, with one millimetre in four centimetres, contributes about 2.5 per cent. The length of the board, measured to a millimetre in four metres, contributes less than three ten-thousandths. The residual air resistance, at ten centimetres per second, shifts the result by about 1.5 per cent, always in the same direction, and Mei subtracts it instead of treating it as an uncertainty. The dispersion of the ten trials, due to small differences in the assembly of the trolley and to the irregularities of the slab, is about 20 per cent on a single trial, and is reduced about three times by taking the mean.

The largest contribution, therefore, comes from the variability of the trolley and of the stone, more than from the instruments: it is a frequent result in field measurements, and suggests where to improve. To reduce the uncertainty further more trials would be needed, on different slabs, more than a better caliper. The budget also explains the final uncertainty, a little less than a tenth of the value: it is the combination of the main contributions, added as independent errors are added, with the square root of the sum of the squares.

## Exercises {#esercizi}

::: esercizio The uncertainty of the difference in height [base]
If the board were 2 m long instead of 4, with the same uncertainty of one millimetre on the difference in height, what would the relative uncertainty on the coefficient be?
>>> soluzione
The difference in height is halved, about 2 cm, and the relative uncertainty doubles, about 5 per cent.
:::

::: esercizio Separating the two effects [medio]
Propose a way of measuring rolling friction and air resistance together, using the ramp at several velocities.
>>> soluzione
The difference in height for uniform motion is measured at different velocities, and the apparent coefficient is plotted as a function of the square of the velocity. The points lie along a straight line: the intercept gives the rolling friction, the slope the contribution of air resistance.
:::

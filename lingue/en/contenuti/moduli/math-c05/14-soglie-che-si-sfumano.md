---
id: m14
titolo: Thresholds that blur
sottotitolo: [sottotitolo] In front of the blue ice seracs that collapse and form again, a review of the limits of inequalities: thresholds known with uncertainty, intervals that widen in calculations, means that respect a limit while single values violate it, phenomena in which the threshold depends on history
tipo: limiti
livello: approfondisci
minuti: 35
luogo: raro:seracchi
concetti: intervals, intersection and union; order and direction of the inequality; systems of inequalities; notable inequalities; discrete quantities and integer solutions
fonti: [fonti] Matematica di base, course book, chapter “Inequalities”, paragraphs “From the condition to the real line” and “Review and connections”
c-pmin: 917*g*11.5/1000
c-pmax: 917*g*12.5/1000
---
## [tit] The seracs of Gisil {#seracchi}

The Scopuli Gisil are nine towers and blocks of ice, up to 12 metres high, detached where the glacier goes down over a step in the rock and fractures. Compact, bubble-free ice is blue: water absorbs a little of the red light, and through a few metres of ice it is mainly blue light that is left. With a mean temperature of {{Tc|0}} degrees the ice flows slowly under its own weight, like a very viscous fluid, and the seracs collapse and form again.

Vanni Brancaleoni has to establish a safe distance from the seracs for {{colonia}}, and takes Galeazzo Malaspina with him. Galeazzo suggests writing an inequality: a serac collapses when the stress at its base exceeds the resistance of the ice. Vanni approves of the idea and shows him, one after the other, the reasons why the inequality alone is not enough.

## [tit] First limit: uncertain thresholds {#incerte}

The stress at the base of a column of ice is about $\rho gh$, with $\rho\approx917$ kg/m³. The height of the tallest serac, measured with the rangefinder, is known with an uncertainty of half a metre: between 11.5 and 12.5 metres. The stress then lies between about {{pmin|0}} and {{pmax|0}} kilopascals: an interval, instead of a number. The resistance of the ice, in its turn, depends on the temperature, on the internal fractures and on how quickly it is loaded, and glaciologists know it only within a wide interval.

An inequality between two uncertain quantities, $\text{stress}<\text{resistance}$, has three possible outcomes instead of two: certainly true, if the maximum of the stress is less than the minimum of the resistance; certainly false, in the opposite case; uncertain, if the two intervals overlap. In the zone of overlap the distinction between $<$ and $\le$, so important in homework, loses its meaning: no measurement can establish on which side of the threshold a value falling inside it lies.

Galeazzo suggests reducing the uncertain zone by measuring the height better. Vanni approves, and adds that the greater uncertainty lies in the resistance of the ice, which no rangefinder measures: reducing it would require laboratory tests on samples taken from the serac, at different temperatures. Often the most effective way of tightening an uncertain inequality is to work on the less well-known quantity.

## [tit] Second limit: intervals that widen {#allargano}

Calculations can be done with intervals: the sum of two quantities lying between $a$ and $b$ and between $c$ and $d$ lies between $a+c$ and $b+d$. The rules are correct, and this is why computers use them to guarantee results. They have a defect, however. With intervals Galeazzo works out the difference between the height of the serac and itself: $[11.5;12.5]-[11.5;12.5]$ gives $[-1;1]$, because the rules do not know that the two quantities are the same. The true result is zero.

The defect, called the dependency problem, makes the intervals widen at every step in which a quantity appears more than once. A long calculation may produce an interval so wide as to be useless, even though every step is correct. The remedy is to rewrite the formulas so that each uncertain quantity appears only once, when possible: another situation in which the choice between equivalent forms changes the result.

## [tit] Third limit: the mean respects it, the single values do not {#media}

Vanni has recorded the temperature of the ice at the base of the serac for a year. The mean is $-47$ degrees, below the threshold of $-40$ beyond which the ice, according to his models, becomes noticeably more plastic. Galeazzo concludes that the ice is always below the threshold. Vanni shows him the log: in summer the temperature rises to $-35$ for a few weeks. The mean satisfies the inequality, the single values do not.

In general, from an inequality on the mean nothing follows about the single values, while from an inequality on all the single values the same inequality on the mean follows. The direction of the implication matters. Safety rules are therefore written on extreme values, and leave mean values aside, when a single excess is enough to cause damage.

## [tit] Fourth limit: the threshold depends on history {#storia}

A serac does not collapse as soon as the stress exceeds a fixed threshold. The ice flows and deforms slowly, fractures grow over time, and a block that has held for months may give way under the same load as ever because an internal fracture has reached a critical length. The threshold is a quantity that changes with the history of the block, more than a fixed number, just as the band of a thermostat depends on the previous state.

This is why glaciologists do not entrust safety to a single inequality. They use wide margins, repeated observations and a minimum distance from the seracs that takes into account the trajectory of the falling blocks. Vanni proposes a distance of at least one and a half times the height of the tallest serac, 18 metres, rounded to 20 to allow for the uncertainty on the height and for the bounces on the ice.

## [tit] A fifth limit: too many conditions {#troppe}

With two variables a region of constraints can be drawn, and its vertices are found by hand. The colony’s full regulations for the safety of the seracs, however, contain dozens of conditions on many quantities: temperatures, distances, durations of the outings, numbers of people, wind speeds. The set of the situations allowed is a region in a space with as many dimensions as there are quantities, impossible to draw. Finding out whether a situation is allowed is still easy, because it is enough to check the conditions one by one; finding out whether the regulations are consistent, that is whether there is at least one situation that respects them all, may require a computer and methods of linear programming. Vanni recalls that the colony’s regulations once contained two incompatible conditions, discovered only when a program tried to look for a situation that was allowed and found none.

## What remains {#bilancio}

Inequalities describe thresholds well when the quantities are known precisely and the threshold is fixed. With uncertain data the outcome may be uncertain, and the difference between strict and non-strict dissolves. Calculations with intervals are safe but may widen too much. A mean that respects a limit does not guarantee the single values. Some phenomena have thresholds that depend on history. In all these cases the inequality is still useful as a starting point, accompanied by margins, repeated measurements and judgement. The colony’s signs, in front of the seracs, today indicate a distance of 20 metres.

## Check questions {#controllo}

::: esercizio [blocco] Three outcomes [avanzato]
The stress at the base of a block lies between 110 and 125 kilopascals, the estimated resistance between 120 and 300. Is the inequality $\text{stress}<\text{resistance}$ certainly true, certainly false or uncertain?
>>> soluzione
It is uncertain: the maximum of the stress, 125, exceeds the minimum of the resistance, 120, so the two intervals overlap between 120 and 125. It would be certainly true if the maximum stress were below 120.
:::

::: esercizio [blocco] Dependency [avanzato]
With $x$ lying between 1 and 3, work out $x\cdot(4-x)$ with the rules of intervals, first by multiplying the intervals of $x$ and of $4-x$, then using the form $4-(x-2)^2$. Which result is narrower?
>>> soluzione
The interval of $4-x$ is $[1;3]$, and the product of $[1;3]$ by $[1;3]$ gives $[1;9]$. With the second form, $x-2$ lies in $[-1;1]$, its square in $[0;1]$, and $4-(x-2)^2$ in $[3;4]$. The second interval is much narrower, and it is the right one: in that form $x$ appears only once.
:::

::: esercizio [blocco] Mean and single values [avanzato]
The temperatures of three days have mean $-45$ degrees. Can we conclude that none exceeded $-40$? Can we conclude that at least one was at most $-45$?
>>> soluzione
The first conclusion is false in general: $-60$, $-45$ and $-30$ have mean $-45$, and one exceeds $-40$. The second is true: if they were all above $-45$, the mean would be too. From a mean we deduce something about the minimum and the maximum, and nothing about the position of all the values relative to a threshold.
:::

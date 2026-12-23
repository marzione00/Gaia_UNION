---
id: m13
titolo: The tank of the Fodina Marora
sottotitolo: A case of decision on how to empty a tank of acid water; Torricelli’s law as a separable differential equation, the level that falls to zero in a finite time, the comparison between two valves, a pump and a two-stage solution with a limit on the flow rate, and what the equation cannot say about the past
tipo: caso
livello: approfondisci
minuti: 45
luogo: sito:miniera-abbandonata
concetti: separable equations, existence and uniqueness; first-order differential equations; fundamental theorem of calculus; differentiation rules and chain rule
fonti: Matematica di base, course book, advanced topic P04 “Limiti, variazione e accumulazione”, paragraphs “Quando l’incognita è una funzione del tempo” and “Il teorema fondamentale e le primitive”; Torricelli’s law for the outflow from a hole, with a discharge coefficient of about 0.6; acid drainage from sulfide mines; the tank and its data are invented
---
## A tank to be emptied {#serbatoio}

The Fodina Marora was abandoned thirty-two years ago, when the vein of sulfur-rich ore ran out. Taking the ore away from the planet would have required exceeding the escape velocity, almost nine kilometres per second, and the expense had exceeded the value of the load. Of the site there remain tanks, containers and motionless machinery. In one of the tanks rainwater that has passed through the ore debris has collected over these years: water in contact with sulfides becomes acid, and the tank, corroded, is beginning to leak. Venanzio Ruggerini brings the case to Gilberta Mazzocchi’s class: the tank has to be emptied into the neutralisation basin of the colony {{colonia}}, which however can treat at most 5 litres per second.

The tank is a vertical cylinder with a radius of 2 m, full up to a height of 4 m: it contains about 50 m³ of water. At the bottom there is a coupling on which a valve with a diameter of 5 cm or one of 3.5 cm can be mounted. In the mine there is also an old pump, which could draw the water off at a constant flow rate, if it still worked.

## Torricelli’s law {#torricelli}

Gilberta proposes the model. According to Torricelli’s law water comes out of a hole at the bottom with a speed $\sqrt{2gh}$, where $h$ is the height of the water above the hole: the same speed as a body that has fallen from that height. The flow rate is the product of the speed and the area of the hole, reduced by a discharge coefficient of about 0.6, because the jet narrows as it comes out. If $A$ is the area of the base of the tank and $a$ that of the hole, the quantity of water lost in an instant lowers the level, and
$$A\,h'(t)=-0.6\,a\sqrt{2g\,h(t)}.$$
It is a separable differential equation. Ninfa Bellagamba solves it with Gilberta: dividing by $\sqrt h$, where $h$ is positive, the left-hand side becomes the derivative of $2\sqrt h$, and so $\sqrt h$ decreases at a constant rate. Calling $K=0.6\,(a/A)\sqrt{2g}$, we have
$$\sqrt{h(t)}=\sqrt{h_0}-\frac K2\,t,$$
and the tank empties in exactly the time $T=2\sqrt{h_0}/K$. Ninfa observes an important difference with respect to the basalt sample: there the temperature approached equilibrium without ever reaching it, here the level arrives at zero in a finite time. The difference comes from the square root: when the level is low, the rate of descent decreases like $\sqrt h$, more slowly than $h$, too little to stop the descent.

## Two valves and a pump {#opzioni}

With the planet’s gravity, about 7.7 m/s², Ninfa works out the figures for the three options. With the 5 cm valve the initial flow rate is about 9.3 litres per second, almost twice what the basin can treat, and the tank empties in about 3.0 hours. With the 3.5 cm valve, which has about half the area, the initial flow rate falls to about 4.5 litres per second, within the limit, but emptying requires about 6.1 hours: twice as long, because the time is inversely proportional to the area of the hole. The pump, at a constant 5 litres per second, would empty the tank in about 2.8 hours.

Tarcisio Pignatelli observes that the pump, for the same maximum flow rate, is faster than the small valve. Gilberta explains why: with discharge by gravity the flow rate is greatest at the beginning and then decreases together with the level, and if the initial flow rate has to stay below the limit, for all the rest of the time much less than possible is discharged. The pump, instead, always works at the limit. Venanzio, however, is cautious: the pump has been still for thirty-two years, the water is acid, and a breakdown halfway through the work would leave the tank open at an awkward point.

## A two-stage solution {#fasi}

Ninfa proposes combining the two valves. We begin with the small valve; when the level has fallen enough for the large valve too to stay below the limit, we replace it. With the large valve the flow rate is about $9.3\sqrt{h/4}$ litres per second, and it stays below 5 when $h\le4\,(5/9.3)^2\approx1.16$ m. The time to go down from 4 m to 1.16 m with the small valve, by the square-root law, is proportional to $\sqrt4-\sqrt{1.16}$, and is about 2.8 hours; the rest, with the large valve, requires about 1.6 hours. In all about 4.5 hours, against the 6.1 of the small valve alone, without ever exceeding 5 litres per second and without using the pump.

Gilberta points out that the equation has guided the decision at every step: it has given the flow rate as a function of the level, the level as a function of time and the moment of the change. Venanzio asks how much the weak gravity of the planet weighs. On Earth, with a stronger gravity, the water would come out faster, and the emptying would be shorter by about 11%, because the time is inversely proportional to $\sqrt g$; put the other way round, here about 13% more time is needed than on Earth.

## The decision {#decisione}

The council adopts the two-stage emptying. The change of valve will take place when the level sensor shows 1.1 m, with a small margin with respect to the value calculated, and the pump will stay ready as a reserve. Tarcisio adds a check: every half hour the level measured will be compared with the one predicted, and a discrepancy will signal a clogging of the valve or a leak.

Ninfa proposes using the first hour of emptying to check the model. If Torricelli’s law holds, the square root of the level must fall linearly: with the small valve, starting from $\sqrt4=2$, after an hour it should be about $2-0.33=1.67$, that is a level of about 2.8 m. If the level measured were higher, the valve would be partly clogged, or the discharge coefficient smaller than expected; if it were lower, the tank would be losing from somewhere else too. Gilberta observes that transforming the data, here with a square root, as for the basalt sample with a logarithm, makes it evident whether a model holds: a line is recognised at a glance, a curve much less so.

## What the equation does not know {#passato}

Before closing, Ninfa asks a curious question. If a tank were found already empty with its valve open, could we say how long it has been empty? Gilberta answers that the equation does not allow it, and explains why. The level that is always zero is a solution; but so is every level that falls according to the square-root law to zero at any instant of the past, and then stays zero. They all arrive at the same state, the empty tank. Going back in time, starting from $h=0$, the solutions are infinitely many. The reason is the same as for the equation $y'=2\sqrt{|y|}$: the square root grows too fast near zero, and the uniqueness theorem does not apply precisely there. Tarcisio comments that this too is a useful piece of information: an empty tank does not carry with it the date on which it was emptied.

## Check questions {#controllo}

::: esercizio The emptying time [base]
With the 5 cm valve, how long does it take for the level to fall from 4 m to 1 m?
>>> soluzione
The time is proportional to $\sqrt{h_0}-\sqrt{h}$: to empty everything, that is for $\sqrt4-0=2$, 3.0 hours are needed; for $\sqrt4-\sqrt1=1$ half of the time is needed, 1.5 hours.
:::

::: esercizio The level at half time [base]
After half of the total emptying time, how high is the water, starting from 4 m?
>>> soluzione
$\sqrt h$ falls linearly from 2 to 0, so at half time it is 1: the height is 1 m, a quarter of the initial one. Three quarters of the water have already come out.
:::

::: esercizio A taller tank [medio]
A tank with the same base is full up to 9 m. By how much do the initial flow rate and the emptying time with the 5 cm valve increase?
>>> soluzione
The initial flow rate is proportional to $\sqrt{h_0}$: it grows $\sqrt{9/4}=1.5$ times, to about 13.9 litres per second. The time too is proportional to $\sqrt{h_0}$: about 4.5 hours instead of 3.0.
:::

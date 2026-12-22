---
id: m10
titolo: The thermostat of the Excubitorium Solmar
sottotitolo: [sottotitolo] In the outpost abandoned after a meteoroid swarm a bimetallic-strip thermostat is left, an instrument that solves an inequality by itself; how it works, why it uses two thresholds instead of one and how its rules are written with intervals and conditions
tipo: strumento
livello: applica
minuti: 30
luogo: sito:abbandonato
concetti: order and direction of the inequality; intervals, intersection and union; systems of inequalities; linear inequalities; absolute value as distance
fonti: [fonti] Matematica di base, course book, chapter “Inequalities”, paragraphs “From the condition to the real line” and “The absolute value measures a distance”; patent by Andrew Ure on the thermostatic regulator, United Kingdom, 1830
---
## [tit] The punctured outpost {#solmar}

The Excubitorium Solmar was abandoned twenty-five years ago. A swarm of meteoroids punctured two modules: the planet’s air, at {{pBar|3}} bar, slows even small bodies very little, and the repair would have cost more than a new outpost. The instruments are still in place, covered by the dust of the blue ice. Vanni Brancaleoni has to recover some parts of the heating system for {{colonia}}, and Galeazzo Malaspina goes with him.

In the module that remained intact, beside the heater, there is a grey box with a knob and a small window. Vanni opens it: inside there is a metal strip wound into a spiral, an electrical contact and a small adjusting screw. It is a mechanical thermostat, the simplest device there is for keeping a temperature within a band. Vanni explains to Galeazzo that, in its own way, it solves an inequality a hundred times a day.

## [tit] The bimetallic strip {#lamina}

The strip is made of two ribbons of different metals, welded along their whole length. As they heat up, the two metals lengthen by different amounts, and the strip, which has to stay united, bends towards the metal that expands less. Wound into a spiral, the strip rotates when the temperature changes, and its end moves in proportion to the variation in temperature. A similar idea was used in the middle of the eighteenth century by the English clockmaker John Harrison, to compensate for the effect of temperature in his marine timekeepers. In 1830 the Scotsman Andrew Ure patented a thermostatic regulator, designed to keep the temperature constant in textile mills.

In the thermostat the end of the spiral carries a contact. When the temperature falls, the spiral rotates one way and closes the contact: the heater switches on. When the temperature rises, the spiral rotates the other way and opens the contact: the heater switches off. The adjusting screw moves the point at which the contact happens, that is the threshold.

## [tit] A single threshold is not enough {#soglia}

Galeazzo suggests the simplest rule: heater on if $T<18$, off if $T\ge18$. Vanni asks him to imagine what happens near 18 degrees. The heater switches on at 17.99 degrees, the temperature rises to 18.00, the heater switches off, the temperature falls by a hundredth, the heater switches on again. The contact would open and close dozens of times a minute, wearing out in a few days. The problem comes from the fact that the two sets, $T<18$ and $T\ge18$, touch at one point without leaving any space between them.

The solution is to use two thresholds. The heater switches on when the temperature falls below 17 degrees, and switches off when it exceeds 19. Between 17 and 19 the thermostat keeps the state it is in, so that a heater that is on stays on and one that is off stays off. The band $[17;19]$ is called the hysteresis band. In the mechanical thermostat the band arises by itself: the contact contains a small magnet that keeps it closed until the spiral pulls hard enough to detach it, and keeps it open until it comes close enough.

## [tit] The rules as inequalities {#regole}

Vanni asks Galeazzo to write the rules of the thermostat with inequalities. Galeazzo distinguishes three zones of the temperature line:

- for $T<17$ the heater is on, whatever happened before;
- for $T>19$ the heater is off, whatever happened before;
- for $17\le T\le19$ the heater keeps its previous state.

The three zones are disjoint and their union is the whole line: every temperature belongs to one and only one zone. The central zone can be described as a distance from the reference value, $|T-18|\le1$, and the two outer zones as $|T-18|>1$, divided according to the sign of $T-18$.

What is new compared with an ordinary inequality is that, in the central zone, the answer depends on history. If we draw the state of the heater as a function of the temperature, we obtain a loop: going up, the heater stays on until 19 and then switches off; going down, it stays off until 17 and then switches on. The two horizontal stretches of the loop cover the hysteresis band, one for each state.

## [tit] How often it clicks {#cicli}

The width of the band decides how often the thermostat clicks. Vanni estimates that the module, with the heater off, loses about half a degree every ten minutes, and that with the heater on it gains about one degree every ten minutes. With a band 2 degrees wide, the temperature takes about 40 minutes to fall from 19 to 17 and about 20 minutes to rise again: one cycle every hour or so, switching on twenty-four times a day. Galeazzo works out that with a band of 0.5 degrees the times would be reduced to a quarter, and the heater would switch on about ninety-six times a day.

The designer chooses the band by solving two inequalities in opposite directions. The band must be narrow enough for the temperature to stay comfortable, for example with a width of at most 3 degrees; and wide enough for the contact not to click too often, for example at most fifty times a day, which at the rates of the module requires a width of at least about one degree. The band allowed is the intersection of the two constraints, between about 1 and 3 degrees. The Solmar thermostat was set to 2.

Galeazzo asks whether a wider band also saves energy. Vanni answers that the mean consumption depends above all on the mean temperature of the module, which stays roughly at the centre of the band, and little on the width: a wider band reduces the number of times the heater switches on and leaves the overall energy almost unchanged, since this depends on the difference between the mean internal temperature and the external one. The advantage is the life of the contact and of the heater, which suffer from frequent starts.

## [tit] Thermostats without a strip {#elettronici}

The thermostats of the modern modules of {{colonia}} work without strips and without contacts, because an electronic sensor measures the temperature and a small program compares the value with the thresholds. The logic is the same, with two advantages. The thresholds can be changed with a command, for example lowering them at night, and the hysteresis band can be chosen precisely. The program is, literally, a sequence of inequalities: if the temperature is less than the low threshold, switch on; if it is greater than the high threshold, switch off; otherwise, leave the state as it is. Galeazzo recognises in the program the three zones drawn on the line.

## What remains {#bilancio}

A thermostat is an inequality built in metal: the strip measures the temperature, the contact compares the measurement with a threshold, the heater carries out the decision. A single threshold produces continuous clicking; two thresholds create a hysteresis band in which the state depends on history. The rules are written with three disjoint zones of the line, and the width of the band is chosen as the intersection of two opposite constraints. Vanni takes the thermostat away, and after twenty-five years it still clicks when he warms it with his hand.

## Check questions {#controllo}

::: esercizio [blocco] The three zones [medio]
A thermostat switches the heater on below 20 degrees and off above 23. Write the three zones with inequalities and the central zone with an absolute value.
>>> soluzione
On for $T<20$, off for $T>23$, previous state kept for $20\le T\le23$. The central zone has centre 21.5 and half-width 1.5: $|T-21.5|\le1.5$.
:::

::: esercizio [blocco] The band and the cycles [medio]
At the rates of the Solmar module, how many cycles a day does a band 3 degrees wide produce?
>>> soluzione
The fall of 3 degrees takes about 60 minutes, the rise about 30: one cycle every 90 minutes, that is about 16 cycles a day. Doubling or tripling the band reduces the cycles in inverse proportion.
:::

::: esercizio [blocco] The intersection of the constraints [medio]
If comfort required a band of at most 0.8 degrees and the contact could stand at most fifty clicks a day, would the design be possible at the rates of the module? Explain with the intersection of the two constraints.
>>> soluzione
The contact requires a band of at least about one degree, comfort at most 0.8: the two conditions have no values in common, and the intersection is empty. Something in the system would have to be changed, for example a sturdier contact or a slower heater.
:::

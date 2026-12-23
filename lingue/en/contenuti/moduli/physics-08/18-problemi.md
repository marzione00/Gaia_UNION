---
id: m18
titolo: [titolo] Work and energy problems on {{pianeta}}
sottotitolo: Fifteen problems on three levels, from the work of a push to the energy for escaping from the planet, by way of springs, ramps with friction, efficiencies and energy diagrams
tipo: problemi
livello: applica
minuti: 90
luogo: base
concetti: work of a constant force; work as a scalar product; work of a variable force; kinetic energy; kinetic energy theorem; gravitational potential energy; elastic potential energy; conservation of mechanical energy; work of dissipative forces; power; efficiency; turning points; gravitational potential energy and escape velocity; choice of the system in energy balances
fonti: Book of the galaxy, chapter “Work and energy”, paragraphs “Exercises” and “Annotated list of formulas”; original problems written for this planet
c-q2: 60*15*cos(25*pi/180)
c-q4: 40*g*8
c-q5: 500*g*10/20
c-q6: sqrt(2*g*20)
c-q7: 0.5*1500*0.12^2/(0.05*g)
c-q8: 4^2/(2*0.05*g)
c-q9u: 2000*g*12/600
c-q9e: 2000*g*12/600/600*100
c-q11w: 50*g*(sin(20*pi/180)+0.2*cos(20*pi/180))*6
c-q11u: 50*g*sin(20*pi/180)*6
c-q11d: 50*g*0.2*cos(20*pi/180)*6
c-q12: sqrt(2*g*10)
c-q13: 6.674e-11*M/(R*1000)
c-q13k: 6.674e-11*M/(R*1000)/3.6e6
c-q15p: 70*g*3/4
c-q15m: 70*g*3/4/0.25
---
## How to tackle them {#uso}

For every problem it is best to decide first which system is being studied and which forces do work, then to write the balance: the total work equal to the change in kinetic energy, or else, with potential energies, the work of the non-conservative forces equal to the change in mechanical energy. Where the text is silent, use the acceleration of gravity of {{pianeta}}, {{g|2}} m/s², and neglect the air, which is very thin.

## Basic level {#base}

::: esercizio Pushing the crate [base]
A crate is pushed for 12 m along the floor of the hangar with a constant horizontal force of 80 N. How much work does the force do?
>>> soluzione
$W = 80 \times 12 = 960$ J.
:::

::: esercizio The inclined rope [base]
A sledge is dragged for 15 m with a rope inclined at 25 degrees above the horizontal, with a tension of 60 N. How much work does the rope do?
>>> soluzione
$W = 60 \times 15 \times \cos 25^\circ \approx {{q2|0}}$ J.
:::

::: esercizio The faster rover [base]
A rover of 1500 kg travels at 6 m/s. How large is its kinetic energy? And at 12 m/s?
>>> soluzione
At 6 m/s, $\tfrac12 \times 1500 \times 36 = 27{,}000$ J. At 12 m/s, four times as much, 108,000 J.
:::

::: esercizio The block on the platform [base]
A block of ice of 40 kg is raised by 8 m. By how much does its gravitational potential energy increase?
>>> soluzione
$\Delta U = 40 \times {{g|2}} \times 8 \approx {{q4|0}}$ J.
:::

::: esercizio The power of the winch [base]
A winch lifts a load of 500 kg by 10 m in 20 s at constant velocity. What useful power does it develop?
>>> soluzione
$P = m g h/t \approx {{q5|0}}$ W.
:::

## Intermediate level {#medio}

::: esercizio The stone from the serac [medio]
A stone comes off the top of a serac 20 m high. At what velocity does it arrive at the base?
>>> soluzione
With the conservation of mechanical energy, $v = \sqrt{2 g h} \approx {{q6|1}}$ m/s.
:::

::: esercizio The spring launcher [medio]
A spring of constant 1500 N/m, compressed by 12 cm, launches a 50 g marble vertically. To what height does the marble rise, with respect to the launching point?
>>> soluzione
The elastic energy $\tfrac12 k x^2 = 10.8$ J becomes gravitational potential energy: $h = 10.8/(0.05 \times {{g|2}}) \approx {{q7|1}}$ m.
:::

::: esercizio The sledge that stops [medio]
A sledge of 60 kg slides on the ice at 4 m/s and stops because of friction, with a coefficient of kinetic friction of 0.05. How far does it travel?
>>> soluzione
From the work–energy theorem, $\mu m g d = \tfrac12 m v^2$, from which $d = v^2/(2\mu g) \approx {{q8|1}}$ m.
:::

::: esercizio The pump of the melters [medio]
A pump raises 2000 litres of meltwater to a tank 12 m higher up in 10 minutes, absorbing 600 W. What is its efficiency?
>>> soluzione
Useful power: $2000 \times {{g|2}} \times 12/600 \approx {{q9u|0}}$ W. Efficiency: about {{q9e|0}} per cent.
:::

::: esercizio The force that grows and then stays [medio]
A force grows linearly from 0 to 200 N while its point of application moves by 0.4 m, then stays constant at 200 N for another 0.6 m, always in the direction of the displacement. How much work does it do in all?
>>> soluzione
The area under the graph is a triangle plus a rectangle: $\tfrac12 \times 0.4 \times 200 + 0.6 \times 200 = 40 + 120 = 160$ J.
:::

## Advanced level {#avanzato}

::: esercizio The ramp with friction [avanzato]
A crate of 50 kg is pushed at constant velocity up a ramp 6 m long, inclined at 20 degrees, with a force parallel to the ramp; the coefficient of kinetic friction is 0.2. How much work does the force do? How much of it becomes potential energy and how much is dissipated?
>>> soluzione
The force is $m g(\sin 20^\circ + 0.2\cos 20^\circ)$, and its work over 6 m about {{q11w|0}} J. The potential energy grows by about {{q11u|0}} J; friction dissipates about {{q11d|0}} J.
:::

::: esercizio The wagon’s loop-the-loop [avanzato]
A wagon travels without friction along a track with a vertical loop 4 m in radius. From what minimum height must it start from rest in order to travel round the loop without coming off? At what velocity does it pass the lowest point?
>>> soluzione
At the highest point $v^2 \ge g R$ is needed; with the conservation of energy, $h = \tfrac52 R = 10$ m. At the lowest point, $v = \sqrt{2 g h} \approx {{q12|1}}$ m/s.
:::

::: esercizio The energy for leaving [avanzato]
How much energy is needed, for every kilogram, to take a body from the surface of {{pianeta}} to an infinite distance, starting and arriving at rest? Express the result in joules and in kilowatt-hours.
>>> soluzione
The energy is $G M/R \approx {{q13}}$ J/kg, that is about {{q13k|1}} kWh per kilogram.
:::

::: esercizio The turning points [avanzato]
A mass is attached to a spring of constant 200 N/m and oscillates without friction with a mechanical energy of 4 J. Draw the diagram of the potential energy and find the turning points.
>>> soluzione
The potential energy is the parabola $\tfrac12 k x^2$; the turning points lie where $\tfrac12 k x^2 = 4$ J, that is $x = \pm\sqrt{2 \times 4/200} = \pm 0.2$ m.
:::

::: esercizio Running up the stairs [avanzato]
A person of 70 kg runs up a flight of stairs 3 m high in 4 s. What mechanical power do they develop? With an efficiency of the muscles of 25 per cent, at what rate do they consume chemical energy? Which system did you choose for the balance?
>>> soluzione
Mechanical power: $70 \times {{g|2}} \times 3/4 \approx {{q15p|0}}$ W. Consumption: about {{q15m|0}} W. The system includes the person and the planet: the chemical energy of the muscles becomes gravitational potential energy and heat.
:::

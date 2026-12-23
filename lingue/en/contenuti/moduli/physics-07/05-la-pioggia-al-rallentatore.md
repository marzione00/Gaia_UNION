---
id: m05
titolo: Slow-motion rain
sottotitolo: An example worked step by step, from the mass of a drop to its terminal velocity, with a check of the regime and the consequences for watering the greenhouses
tipo: esempio
livello: applica
minuti: 30
luogo: sito:serre
concetti: quadratic drag; viscous drag; terminal velocity; contact forces and field forces
fonti: Book of the galaxy, chapter “Friction and constraints”, paragraph “Drag in a medium and terminal velocity”; R. Gunn, G. D. Kinzer, The Terminal Velocity of Fall for Water Droplets in Stagnant Air, Journal of Meteorology 6 (1949); H. R. Pruppacher, J. D. Klett, Microphysics of Clouds and Precipitation (Kluwer, 1997), chapter 10
c-rho: pPa*0.029/(8.314*T)
c-md: 1000*pi/6*0.002^3*1e6
c-ad: pi*0.001^2*1e6
c-v2: sqrt(8*1000*g*0.001/(3*pPa*0.029/(8.314*T)*0.5))
c-re2: pPa*0.029/(8.314*T)*sqrt(8*1000*g*0.001/(3*pPa*0.029/(8.314*T)*0.5))*0.002/2.05e-5
c-v2b: sqrt(8*1000*g*0.001/(3*pPa*0.029/(8.314*T)*0.5)*(1-pPa*0.029/(8.314*T)/1000))
c-v05: sqrt(8*1000*g*0.00025/(3*pPa*0.029/(8.314*T)*0.5))
c-v5: sqrt(8*1000*g*0.0025/(3*pPa*0.029/(8.314*T)*0.5))
c-ve2: sqrt(8*1000*9.80665*0.001/(3*1.2*0.5))
c-tau: sqrt(8*1000*g*0.001/(3*pPa*0.029/(8.314*T)*0.5))/g
c-dr: 2/sqrt(8*1000*g*0.001/(3*pPa*0.029/(8.314*T)*0.5))
c-cq: sqrt(8*2500*g*5e-6/(3*pPa*0.029/(8.314*T)*0.5))
c-cqr: pPa*0.029/(8.314*T)*sqrt(8*2500*g*5e-6/(3*pPa*0.029/(8.314*T)*0.5))*1e-5/2.05e-5
c-cs: 2*(5e-6)^2*2500*g/(9*2.05e-5)*1000
c-csr: pPa*0.029/(8.314*T)*2*(5e-6)^2*2500*g/(9*2.05e-5)*1e-5/2.05e-5
---
## The problem {#problema}

In the greenhouses of {{colonia}} the plants are watered with sprayers that send drops down from above, and the roof of the greenhouses, in the rainy season, receives violent downpours. Tomás Ortega, called in by the growers, has to answer two questions: at what velocity a raindrop arrives at the ground, and how far the wind of the fans shifts the drops of the sprayers. The module follows his calculation step by step, for a drop two millimetres in diameter.

## First step: the data {#dati}

The density of water, 1000 kg/m³, the density of the air, about {{rho|1}} kg/m³, the acceleration of gravity, {{g|2}} m/s², and the viscosity of the air, about $2.05 \times 10^{-5}$ Pa·s, are needed. The drag coefficient of a sphere, for the regimes in which drag is quadratic, is about 0.5. Real drops, as they fall, flatten a little, and the coefficient grows; the example uses the value for the sphere and discusses its effect at the end.

## Second step: mass and cross-section {#massa}

The drop has a radius of one millimetre. Its volume is $\tfrac43\pi r^3$, and its mass

$$ m = \rho_\text{water}\,\tfrac{4}{3}\pi r^3 \approx {{md|2}} \times 10^{-6}\ \mathrm{kg} , $$

about four milligrams. The cross-section perpendicular to the motion is a circle of radius $r$, with an area of about {{ad|2}} square millimetres.

## Third step: a hypothesis about the regime {#ipotesi}

Before choosing the formula for the drag we have to decide the regime, and the decision can be checked only after the calculation. Tomás supposes a quadratic regime, because the drop is large compared with a cloud droplet and the air is dense. If the hypothesis is right, the Reynolds number calculated with the velocity found will have to be a few thousand.

## Fourth step: terminal velocity {#limite}

At terminal velocity the drag equals the weight:

$$ m g = \tfrac12\,\rho_\text{air}\,C A\, v_\ell^2 . $$

Substituting the mass and the cross-section of a sphere, the radius partly cancels, and a compact formula remains:

$$ v_\ell = \sqrt{\frac{8\,\rho_\text{water}\, g\, r}{3\,\rho_\text{air}\, C}} \approx {{v2|2}}\ \mathrm{m/s} . $$

The drop arrives at the ground at about one metre per second, the speed of a leisurely walk.

## Fifth step: checking the regime {#controllo-regime}

The Reynolds number, with the velocity found, the diameter of the drop and the properties of the air, is

$$ Re = \frac{\rho_\text{air}\, v_\ell\, d}{\eta} \approx {{re2|0}} . $$

It is a value of a few thousand, in the regime in which drag is quadratic and the coefficient of a sphere is about 0.4 or 0.5. The hypothesis of the third step holds, and the calculation is consistent.

## Sixth step: a correction {#correzione}

The planet’s air is dense enough to produce an appreciable buoyant push: the drop displaces a volume of air that weighs about 4 per cent of its own weight. The push reduces the net downward force in the same proportion, and the terminal velocity, which depends on the square root of the net force, is reduced by about 2 per cent, to about {{v2b|2}} m/s. On Earth the same correction would be of a few ten-thousandths, and nobody considers it.

## Seventh step: the comparison {#confronto}

The same formula, with the density of the Earth’s air, gives for the same drop about {{ve2|1}} m/s, a value very close to the one measured by Ross Gunn and Gilbert Kinzer in 1949, about 6.5 m/s for drops of two millimetres. The agreement is a check of the model: with a reasonable drag coefficient, the quadratic formula describes drops of this size well.

For drops of different sizes, the terminal velocity grows with the square root of the radius. A drop of half a millimetre falls, on {{pianeta}}, at about {{v05|2}} m/s; one of five millimetres at about {{v5|2}} m/s. Very large drops, however, flatten, swell like a parachute and break up, and on Earth hardly any drop exceeds six millimetres. The spherical model loses precision for the largest drops.

## Eighth step: the answers {#risposte}

The growers’ first question has a reassuring answer. Raindrops arrive on the roof of the greenhouses at one or two metres per second, five or six times more slowly than on Earth, and their impact, with the same mass and a much smaller velocity, is weak. The panes of the roof can be thinner than those of a greenhouse on Earth exposed to hail.

The second question requires another step. A drop reaches terminal velocity in a time of the order of $v_\ell/g$, about {{tau|2}} s: a tenth of a second. In the same time, the drop also adapts its horizontal velocity to that of the air that surrounds it, because the drag carries it along until it moves together with the wind. For almost the whole fall, therefore, the drop travels horizontally with the wind of the fans and vertically at its terminal velocity. From a sprayer two metres high, the fall lasts about {{dr|1}} s, and with a wind of one metre per second the drop arrives at the ground almost two metres further on. Tomás advises lowering the sprayers or switching off the fans during watering.

## One more step: ash {#cenere}

A week later, the growers put a third question to Tomás. The lava lake to the west of the harbour, in its most active phases, throws clouds of fine ash into the air, and the grains settle on the greenhouses for days. How long do they stay suspended? The method is the same, with one warning: for ash grains the two regimes of drag meet, and the third step, the hypothesis about the regime, becomes decisive.

A grain of volcanic ash has a density of about 2500 kg/m³. For a grain of five micrometres in radius, the quadratic hypothesis would give a terminal velocity of about {{cq|2}} m/s, and a Reynolds number of about {{cqr|1}}: a value too small for the quadratic regime, which contradicts the hypothesis. With Stokes’ law, suited to small Reynolds numbers, the terminal velocity turns out to be about {{cs|1}} millimetres per second, with a Reynolds number of about {{csr|3}}, this time consistent with the hypothesis. The check of the fifth step, in this case, changes the answer.

A grain that falls at a few millimetres per second takes hours to come down by some tens of metres, and the wind carries it for kilometres. For ash grains, the dense air of the planet counts little, because Stokes’ law ignores the density of the gas: on Earth the same ash would stay suspended for a similar time. Tomás advises covering the air intakes of the greenhouses for the whole time in which the lake remains active, and for one more day afterwards.

## Exercises {#esercizi}

::: esercizio The flattened drop [medio]
If the two-millimetre drop, as it flattens, has a drag coefficient of 0.6 instead of 0.5, by how much does its terminal velocity change?
>>> soluzione
Terminal velocity is proportional to $1/\sqrt{C}$. With $C = 0.6$ it becomes $\sqrt{0.5/0.6} \approx 0.913$ times the one calculated, about 0.95 m/s.
:::

::: esercizio The lower sprayer [base]
A sprayer is mounted 80 cm above the ground, and the wind of the fans is 1.5 m/s. How far are the two-millimetre drops shifted before touching the ground?
>>> soluzione
The fall lasts about $0.8/{{v2|2}}$ s, a little less than 0.8 s, and the horizontal shift is about $1.5 \times 0.77 \approx 1.2$ m.
:::

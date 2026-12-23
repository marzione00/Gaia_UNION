---
id: m03
titolo: Power, losses and energy landscapes
sottotitolo: The work of dissipative forces, the power and efficiency of machines, the cost of a kilowatt-hour and potential energy diagrams as far as the escape velocity, discussed among the ruins of the observatory
tipo: capitolo
livello: approfondisci
minuti: 55
luogo: sito:osservatorio
concetti: work of dissipative forces; power; efficiency; energy cost; potential energy diagrams; turning points; gravitational potential energy and escape velocity; conservation of mechanical energy
fonti: Book of the galaxy, chapter “Work and energy”, paragraphs “Power, efficiency and energy cost”, “Energy diagrams and equilibrium” and “Gravitation as an energy application, rotation and systems”; J. Watt and the definition of horsepower, in R. L. Hills, Power from Steam (Cambridge University Press, 1989); D. Kleppner, R. Kolenkow, An Introduction to Mechanics (Cambridge University Press, 2014), chapter 5
c-pg: 2400*g*12/60
c-pf: 0.01*2400*g*180/60
c-pt: 2400*g*12/60+0.01*2400*g*180/60
c-pe: (2400*g*12/60+0.01*2400*g*180/60)/0.85
c-ev: (2400*g*12/60+0.01*2400*g*180/60)/0.85*60/3.6e6
c-ed: (2400*g*12/60+0.01*2400*g*180/60)/0.85*60/3.6e6*120
c-gm: 6.674e-11*M
c-ve: sqrt(2*6.674e-11*M/(R*1000))/1000
c-vee: sqrt(2*6.674e-11*5.972e24/6.371e6)/1000
c-uu: 6.674e-11*M*1/(R*1000)/1e6
c-dh: 100*1000/(R*1000)*100
---
## The ruins of the observatory {#rovine}

On the ridge to the west of the colony there remain the walls of an observatory built to follow the eclipses of the planet, abandoned when the colony moved the instruments to a nearer dome. Oksana Hrytsenko climbs up there with Ananya Rao to recover the motor of the dome, which could be useful to the mine, and to measure its power. The visit becomes a lesson on three questions that the energy balance, by itself, leaves open: where the energy that friction takes away goes, how fast a machine does work, and what is learned by drawing potential energy as a function of position.

## Where dissipated energy goes {#dissipazione}

In the module on the mine, the friction of the wheels reduced the mechanical energy of the wagon along the descent. The balance is written in general like this: the work of the non-conservative forces is equal to the change in mechanical energy,

$$ W_\text{nc} = \Delta K + \Delta U . $$

For friction the work is negative, and mechanical energy decreases. Energy, however, disappears only from the mechanical account. The wheels and the rail warm up, the air vibrates with the noise of the wagon, rubber and steel are deformed a little. All these transformations increase the internal energy of the bodies involved, the energy associated with the disordered motion of their molecules. If this form too is included, the total energy of an isolated system is always conserved: it is one of the most solid principles of physics. Mechanics conserves mechanical energy only when friction is negligible; physics conserves total energy in every case.

Dissipated energy, however, is difficult to recover. The heat of the wheels is dispersed in the cold air of the tunnel, and no machine can convert it back entirely into work. For this reason, in engineering, people speak of losses: the energy remains, but in a less useful form.

## Power {#potenza}

Two winches that lift the same wagon to the same height do the same work, but one may take a minute and the other an hour. The quantity that distinguishes the two winches is power, the work done per unit of time:

$$ P = \frac{W}{\Delta t} . $$

Power is measured in watts, one joule per second. The name recalls James Watt, who at the end of the eighteenth century, in order to sell his steam engines, compared them with the horses that they replaced, and introduced the horsepower, about 746 watts.

For a force that pushes a body at constant velocity in its own direction, the work in a short interval is the force times the displacement, and the power is the force times the velocity, $P = F\, v$. The formula explains why an engine of limited power can pull a large load only slowly: for the same power, force and velocity are inversely proportional.

## The winch of the mine {#argano}

The winch of the mine pulls the full wagons, 2400 kilograms each, up the 180 metres of the rail, climbing a difference in height of 12 metres, in one minute, at constant velocity. The work against the weight is $m g h$, and the corresponding power $m g h/\Delta t$, about {{pg|0}} W. The work against rolling friction, with a coefficient of one hundredth, requires another {{pf|0}} W or so. The total mechanical power is about {{pt|0}} W.

Along the climb the wagon travels at three metres per second, and the pulling force is the power divided by the velocity. The result coincides, as it must, with the sum of the component of the weight along the rail and of the friction: two ways of calculating the same force, one with energy and one with forces.

## Efficiency {#rendimento}

The electric motor of the winch absorbs from the grid more power than it supplies to the wagon, because a part is lost as heat in the windings, in the bearings and in the gears. The ratio between the useful power and the power absorbed is the efficiency,

$$ \eta = \frac{P_\text{useful}}{P_\text{absorbed}} , $$

a number between zero and one. Modern electric motors have high efficiencies, between 85 and 95 per cent; an internal combustion engine rarely exceeds 40. With an overall efficiency of 85 per cent, the winch of the mine absorbs about {{pe|0}} W.

The efficiency of a chain of machines is the product of the efficiencies of the single machines. If the power station produces electricity with an efficiency of 35 per cent, the line carries it with an efficiency of 95 and the motor uses it with an efficiency of 85, the overall efficiency, from the fuel to the wagon, is about 28 per cent. Every link of the chain adds its losses.

## Energy cost {#costo}

Oksana counts energy in kilowatt-hours, a unit of energy equal to the work of a power of one thousand watts for one hour, that is 3.6 million joules. Every climb of a full wagon costs the power station about {{ev|3}} kWh, and with a hundred and twenty climbs a day the mine consumes, for the winch alone, about {{ed|1}} kWh. The number enters the energy plan of the colony beside the heating of the modules, the lamps of the greenhouses and the rovers.

The energy cost of an operation is often expressed per unit of product: for the winch, about four hundredths of a kilowatt-hour per tonne of ore extracted. The comparison between different operations, on this basis, guides the choices: if a slower but more efficient method of transport reduces the cost per tonne, it is worth adopting, provided the daily production remains sufficient.

## Potential energy diagrams {#diagrammi}

Ananya has brought a marble track with two dips and a hump between them, and Oksana uses it to introduce a tool that physicists employ everywhere: the potential energy diagram. The potential energy of the marble is drawn as a function of its position along the track: the curve has the same shape as the track, because potential energy is proportional to height. Then a horizontal line is drawn at the level of the total mechanical energy of the marble, which, without friction, stays constant.

At every point, the distance between the line of the total energy and the curve of the potential energy is the kinetic energy. Where the curve lies below the line, the marble moves; where the curve touches the line, the kinetic energy is zero and the marble stops for an instant and turns back: these are the turning points. Where the curve rises above the line, the marble cannot arrive, because there it would have a negative kinetic energy. The diagram shows at a glance where motion is possible and where it is forbidden.

A marble released in one of the dips, with an energy lower than the top of the hump, oscillates between two turning points, always in the same dip. With a greater energy it gets over the hump and travels along the whole track. The slope of the curve, finally, gives the force: where the potential energy goes down, the force pushes downhill, and its magnitude is greater the steeper the curve. At the minima the force is zero and the equilibrium is stable; at the top of the hump the force is zero and the equilibrium is unstable.

The diagram works for any conservative force, even when there is no track at all. For two atoms of a molecule, the potential energy as a function of distance has a minimum, which corresponds to the length of the bond: the atoms oscillate around that distance, between two turning points, and if they receive enough energy they separate, and the molecule breaks.

## The potential energy of a whole planet {#gravitazione}

The formula $m g h$ holds near the surface, where the weight is almost constant. Far from the planet, the force of gravity decreases with the square of the distance from the centre, and the gravitational potential energy of a body of mass $m$ at a distance $r$ from the centre of a planet of mass $M$ is written

$$ U(r) = -\frac{G\, M\, m}{r} , $$

with the zero chosen at infinite distance. The value is negative, and grows towards zero moving away. The diagram of this potential energy is a well, deep near the planet and flatter and flatter far away. On {{pianeta}}, the product $G M$ is about {{gm}} m³/s², and one kilogram on the surface lies about {{uu|1}} million joules below the rim of the well.

A body launched upwards with a negative mechanical energy stays in the well: it climbs to a turning point and falls back. With a zero or positive mechanical energy it leaves the well and never comes back. The minimum velocity for leaving, the escape velocity, is obtained by requiring a total energy of zero at the surface:

$$ \tfrac12\, v_f^2 - \frac{G M}{R} = 0 \qquad\Rightarrow\qquad v_f = \sqrt{\frac{2 G M}{R}} , $$

about {{ve|2}} km/s on {{pianeta}}, against the {{vee|1}} km/s or so of the Earth. The formula $m g h$ is the approximation of this energy for differences in height that are small compared with the radius of the planet: for a difference in height of one hundred kilometres, about {{dh|1}} per cent of the radius, the error of the approximate formula is already of that order.

## What to take with you {#portare}

Dissipative forces transform mechanical energy into internal energy; total energy is always conserved, mechanical energy only in the absence of dissipation. Power is work per unit of time, and is $F v$ for a force parallel to the velocity. Efficiency is the ratio between useful power and power absorbed, and in a chain of machines it multiplies. The potential energy diagram shows the allowed regions, the turning points and the equilibria. Far from a planet the potential energy is $-G M m/r$, and the escape velocity is the one that brings the mechanical energy to zero.

Energy diagrams and equilibrium are treated in more depth in the paragraph [“Energy diagrams and equilibrium”](unit:physics-08#s-3-7).

## Check questions {#controllo}

::: esercizio The slower winch [base]
If the winch took two minutes instead of one for the same climb, how would the work, the power and the energy consumed change?
>>> soluzione
The work and the energy consumed stay the same, if the efficiency does not change. The power is halved.
:::

::: esercizio The efficiency of the chain [medio]
A lamp of the greenhouses receives energy from a chain formed by solar panels with an efficiency of 22 per cent, batteries with an efficiency of 90 per cent and a lamp that converts 45 per cent of the electrical energy into useful light. What fraction of the light of the star becomes light for the plants?
>>> soluzione
The overall efficiency is $0.22 \times 0.90 \times 0.45 \approx 0.089$, about 9 per cent.
:::

::: esercizio The turning point [medio]
A marble starts from rest at a height of 30 cm on a track without friction, with a hump 25 cm high and a second dip. At what height is the turning point on the other side?
>>> soluzione
At 30 cm, the same height as the start: the marble gets over the hump, because 30 cm is more than 25, and stops where the potential energy becomes equal to the total energy again.
:::

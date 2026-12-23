---
id: m01
titolo: The work of a force
sottotitolo: What it means for a force to do work, how work is calculated with the scalar product and how it is read as an area under a graph, followed in the hangar of the ice blocks
tipo: capitolo
livello: base
minuti: 50
luogo: colonia
concetti: work of a constant force; work as a scalar product; work of a variable force; elastic potential energy; choice of the system in energy balances
fonti: Book of the galaxy, chapter “Work and energy”, paragraphs “Why introduce energy” and “The work of a force”; G.-G. Coriolis, Du calcul de l’effet des machines (Paris, 1829); R. P. Feynman, R. B. Leighton, M. Sands, The Feynman Lectures on Physics, volume I, chapters 4 and 13
c-wt: 150*40*cos(pi/6)
c-nn: 120*g-150*sin(pi/6)
c-wf: 0.1*(120*g-150*sin(pi/6))*40
c-wn: 150*40*cos(pi/6)-0.1*(120*g-150*sin(pi/6))*40
c-wl: 50*g*6
c-wle: 50*9.80665*6
c-ws: 0.5*800*0.25^2
c-kwh: 3.6e6/(1000*g)
---
## The ice blocks {#ghiaccio}

The water of {{colonia}} comes from the glacier. Every morning a team cuts blocks of ice from the front of the glacier tongue, loads them onto sledges and drags them to the hangar of the colony, where a winch lifts them onto the platform of the melters. Oksana Hrytsenko, who runs the power station, needs to know how much energy these operations cost, because every kilowatt-hour produced on a planet so cold and so poor in light is precious. The question leads her to a quantity that the dynamics of forces, by itself, leaves in the shade: work.

Ananya Rao, who is following the team that morning for the school, asks why it is not enough to calculate the forces. Oksana’s answer is the starting point of the module. Forces say how the motion changes at every instant; work says how much a force has contributed, along a whole displacement, to changing the state of a body, and makes it possible to keep an account, like a balance sheet, without following the motion instant by instant.

## The work of a constant force {#costante}

Consider a constant force $\vec F$ acting on a body while the body undergoes a straight-line displacement $\vec s$. The work of the force is the product of the magnitude of the displacement and the component of the force along the displacement:

$$ W = F\, s\cos\theta , $$

where $\theta$ is the angle between the force and the displacement. Work is measured in joules: a joule is the work of a force of one newton that moves its point of application by one metre in its own direction.

The definition has three consequences. A force parallel to the displacement, in the same direction, does positive work, equal to the product $F s$. A force opposite to the displacement does negative work: it brakes. A force perpendicular to the displacement does zero work, whatever its magnitude. The normal force of a horizontal floor on a sliding sledge does zero work; the same holds for the weight of the sledge, which is vertical while the sledge moves horizontally.

On Earth and on {{pianeta}}, a person holding a parcel still in their arms gets tired, and yet the work of their force on the parcel is zero, because the parcel does not move. The word work, in physics, has a narrower meaning than in everyday language, and the tiredness of the muscles, which depends on the chemical processes of the fibres, is another matter.

## The scalar product {#scalare}

The formula for work has a compact form. The scalar product of two vectors is the product of their magnitudes and the cosine of the angle between them, and it can also be calculated with the components:

$$ W = \vec F \cdot \vec s = F_x\,s_x + F_y\,s_y + F_z\,s_z . $$

The second form is often the more convenient. If a force has components of 120 N towards the east and 50 N towards the north, and the body moves by 10 m towards the east and 4 m towards the south, the work is $120 \times 10 + 50 \times (-4) = 1000$ J, with no need to calculate angles. The scalar product is a number, without a direction: work is a scalar quantity, and the works of different forces add up like numbers.

## The sledge of the blocks {#slitta}

The team drags a loaded sledge, 120 kilograms in all, along 40 metres of icy plain, pulling it with a rope inclined at 30 degrees above the horizontal with a tension of 150 N. Four forces act on the sledge, and each does its own work.

The tension of the rope makes an angle of 30 degrees with the displacement, and does a work of $150 \times 40 \times \cos 30^\circ$, about {{wt|0}} J. The weight and the normal force are vertical, perpendicular to the displacement, and do zero work. The friction of the frost on the runners, with a coefficient of kinetic friction of about 0.1, is opposite to the displacement. The normal force, reduced by the vertical component of the tension, is about {{nn|0}} N, and the friction about a tenth of that value: its work is about −{{wf|0}} J.

The total work of the forces on the sledge is the sum of the four works, about {{wn|0}} J. It is positive, and a later module will show what this means: the sledge, at the end of the 40 metres, is moving faster than it was at the beginning. If the team had pulled so as to keep the velocity constant, the total work would have been zero, and that of the rope would have exactly compensated that of the friction.

## Lifting a block {#sollevare}

In the hangar the winch lifts a block of 50 kilograms by six metres, up to the platform of the melters, at constant velocity. The force of the winch, upwards, is equal to the weight of the block, $m g$, and is parallel to the displacement: its work is $m g h$, about {{wl|0}} J. The weight, in the same time, does an equal and negative work, $-m g h$. The total work is zero, consistently with the fact that the velocity of the block does not change.

On Earth the same lift would require about {{wle|0}} J. On {{pianeta}} lifting one kilogram by one metre costs about {{g|2}} joules, and with one kilowatt-hour, the unit in which the power station counts energy, equal to 3.6 million joules, about {{kwh|0}} tonnes of ice could ideally be lifted by one metre. The number helps Oksana to make an abstract unit concrete: a kilowatt-hour is the work needed to lift a loaded lorry to the roof of a ten-storey house, more or less.

## Which work, and whose {#sistema}

A question about work makes sense only when we say which force does work and on which body. In lifting the block, the work of the winch on the block is positive, that of the weight on the block is negative, and the total work on the block is zero. If the system considered is the block together with the planet, the weight becomes an internal force, and the account changes its form: a potential energy appears, which a later module introduces. The choice of the system comes before the formula, and is the first decision of every energy balance.

## The work of a variable force {#variabile}

Many forces change during the displacement. The force of a spring, for example, grows with the extension. To calculate its work we divide the displacement into stretches so small that, in each of them, the force can be considered constant; we calculate the work of every stretch and add up the results. On a graph of the force as a function of position, the work of each stretch is the area of a thin rectangle, and the sum, when the stretches become infinitely small, is the area under the curve.

For an ideal spring the force is $k x$, the graph is a straight line starting from the origin, and the area under the line up to the extension $x$ is a triangle:

$$ W = \tfrac12\, k\, x^2 . $$

It is the work needed to stretch the spring, and the spring, when it returns to its initial length, gives it back. To stretch by 25 cm the spring of the safety winch, which has a constant of 800 N/m, about {{ws|0}} J are needed.

## An elastic cord measured {#corda}

In the laboratory Ananya measures the force of an elastic cord from the hangar, stretching it in steps of twenty centimetres.

| extension (m) | 0 | 0.2 | 0.4 | 0.6 | 0.8 | 1.0 |
|---|---:|---:|---:|---:|---:|---:|
| force (N) | 0 | 90 | 160 | 220 | 270 | 310 |

The cord follows Hooke’s law only at the beginning, then it becomes less and less stiff: the force grows more slowly than the extension. For the work, Ananya approximates the area under the curve with trapezia, one for each stretch: the area of a trapezium is the width of the stretch times the mean of the forces at its ends. Adding up the five trapezia gives about 179 J. An ideal spring that reached the same final force, 310 N with one metre of extension, would require a work of 155 J, the area of the triangle: the cord, stiffer at the beginning, stores more.

The method of trapezia is the same step-by-step calculation that is used for motion: where a formula is missing, we add up small stretches. With narrower stretches, the estimate improves.

## Work depends on the frame {#riferimento}

A last observation closes the chapter, and prepares the following ones. The displacement of a body depends on the frame from which it is observed, and so does the work. A crate resting on the load bed of a rover that sets off is carried forwards by the static friction of the load bed. For someone standing still on the track, the crate moves forwards together with the rover, and the friction, directed forwards, does positive work. For someone travelling on the rover, the crate stays at rest, and the same friction does zero work. Both results are correct, each in its own frame.

The practical consequence is a rule of prudence: in every energy balance we choose a frame and keep it for the whole calculation, together with the system. In the modules of the planet the frame is almost always the ground, which for the work of the colony is an excellent inertial frame. When the choice changes, as for someone working on a moving rover, the works of the single forces change, and the balances stay consistent only if all the works and all the energies are calculated in the same frame.

Ananya finds the idea strange: a quantity that depends on who is looking does not seem very physical. Oksana reminds her that velocity too depends on who is looking, and nobody stops measuring it for that reason. What stays the same for all inertial observers is the law, the theorem that links work to the change in kinetic energy, valid in each frame with the values of that frame.

## What to take with you {#portare}

The work of a constant force over a straight-line displacement is the scalar product $\vec F \cdot \vec s$, positive, negative or zero according to the angle between force and displacement. It is measured in joules, and is a scalar quantity. The total work on a body is the sum of the works of all the forces. The work of a variable force is the area under the graph of the force as a function of position; for an ideal spring it is $\tfrac12 k x^2$. Before every calculation we must say which force acts on which body, and which system is being studied.

The calculation of work with graphs and with sums is developed in the paragraph [“The work of a force”](unit:physics-08#s-3-2), with examples that also use integrals.

## Check questions {#controllo}

::: esercizio Three works [base]
A trolley moves 5 m towards the east. Work out the work of a force of 20 N directed towards the east, of one of 20 N directed towards the west and of one of 20 N directed towards the north.
>>> soluzione
100 J, −100 J and 0 J. Only the component of the force along the displacement does work.
:::

::: esercizio The sledge at constant velocity [medio]
With what tension, still inclined at 30 degrees, would the team drag the sledge of 120 kg at constant velocity, with a coefficient of friction of 0.1? How much work would the rope do in 40 m?
>>> soluzione
At constant velocity $T\cos 30^\circ = 0.1\,(m g - T\sin 30^\circ)$, from which $T = 0.1\, m g/(\cos 30^\circ + 0.1\sin 30^\circ) \approx 108$ N. The work of the rope is about $108 \times 40 \times \cos 30^\circ \approx 3750$ J, equal and opposite to that of the friction.
:::

::: esercizio Work with components [base]
A force with components (30 N, −10 N) acts on a body that moves by (2 m, 6 m). How much is the work?
>>> soluzione
$W = 30 \times 2 + (-10) \times 6 = 0$ J: the force is perpendicular to the displacement.
:::

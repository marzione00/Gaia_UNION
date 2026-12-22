---
id: m01
titolo: Where and when
sottotitolo: An origin, a direction and a clock on the straight street of {{colonia}}, and the first law of motion that can be written
tipo: capitolo
livello: base
minuti: 45
luogo: colonia
concetti: position and origin on the line; position law and trajectory; displacement and distance travelled on the line; average velocity; uniform rectilinear motion; position-time graph and slope; units of speed and conversions; uniform motions of sound and light
fonti: Book of the galaxy, chapter “Uniform straight-line motion”, paragraphs “Frame of reference, position and trajectory”, “Velocity: how quickly position changes” and “Uniform straight-line motion”; G. Galilei, Two New Sciences (1638), third day; the scene in the colony is invented
c-vm: (84-12)/60
c-vk: vm*3.6
c-tl: 1200/6
c-cs: sqrt(1.34*8.314*T/0.04025)
c-dg: cs*5
---
## The straight street {#strada}

The colony {{colonia}} has a single straight street: a covered corridor a little more than three hundred metres long that connects the inhabited domes with the rover hangar, protected from the icy wind by transparent panels. On the floor someone has painted, every ten metres, a white mark with a number: 0 in front of the door of the domes, 10, 20, 30, up to 310 in front of the hangar. The marks were used by the builders; today they are used by the school. Noah Brandt, fourteen years old, goes along it every day with his camera, and one morning he decides to film the delivery worker who pushes the trolley from the domes to the hangar.

The film contains everything needed to describe a motion on a straight line: where the trolley is, and when. This chapter shows how to turn these two pieces of information into numbers, into a table, into a graph and into a law.

## A position is a number with a sign {#posizione}

To say where an object is on a straight line three choices are needed. The first is an origin, the point to which position zero is assigned: on the straight street it is the door of the domes. The second is a positive direction: the marks increase towards the hangar, and that direction is positive. The third is a unit of length, the metre. Once the three choices have been made, the position of an object is a number $x$, positive on the side of the hangar and negative on the opposite side. A worker in the storeroom behind the door of the domes, five metres back, has position $x = -5$ m.

The three choices are arbitrary, and must be declared. With the origin at the hangar and the positive direction towards the domes, the same trolley would have other positions. The physical laws stay the same; only the numbers change. The Book of the galaxy discusses these choices in the paragraph [Frame of reference, position and trajectory](unit:physics-03#s-1-3).

Time needs an origin too. Noah counts the seconds from when he switches on the camera, but he might choose the instant at which the worker leaves the door, or noon. Instant zero is another convention. With the two conventions together, every frame of the film becomes a pair of numbers $(t,\ x)$.

## A trolley a metre and a half long {#punto}

The trolley is about a metre and a half long, and in every frame it covers more than one mark. Which point of the trolley has the position $x$? Noah chooses the front edge of the right wheel, which is easy to recognise in all the images, and decides to follow that point only. It is the choice that physics calls the point-particle model: an extended object is represented by a single point, and its motion by that of the point. The model works when all the parts of the object move in the same way, as happens for a trolley that advances without turning, and when the size of the object is small compared with the distances of interest.

Reading the position from the film also involves an uncertainty. The marks are ten metres apart, and the position between two marks is estimated by eye, with the help of the joints of the floor slabs, one metre wide. Noah estimates that he reads every position to within half a metre. Every number in the table that follows carries this uncertainty with it, even if, for simplicity, the table does not repeat it.

## The table and the equation of motion {#tabella}

From the film Noah obtains, every ten seconds, the position of the trolley:

| $t$ (s) | 0 | 10 | 20 | 30 | 40 | 50 | 60 |
|---|---|---|---|---|---|---|---|
| $x$ (m) | 12 | 24 | 36 | 48 | 60 | 72 | 84 |

The table is an equation of motion written point by point: it associates a position with every instant. At instant zero the trolley was already at the position 12 m, because the worker had begun to push before Noah switched on the camera. The trajectory is the straight line of the street; the equation of motion says in addition how the trolley travels along it in time. Trajectory and equation of motion are two distinct pieces of information: two trolleys may travel along the same trajectory with very different equations of motion.

## Displacement, distance, average velocity {#velocita}

The displacement between two instants is the difference between the positions, $\Delta x = x_2 - x_1$, with its sign: positive if the object has moved towards increasing marks, negative if it has moved backwards. Between $t = 0$ and $t = 60$ s the displacement of the trolley is $84 - 12 = 72$ m. If the trolley had arrived at the hangar and then turned back, the displacement might have been small or zero even after a long journey: the distance travelled, always positive, counts instead all the metres covered, forwards and backwards.

The average velocity over an interval is the ratio between the displacement and the duration of the interval:

$$ v_m = \frac{\Delta x}{\Delta t} = \frac{x_2 - x_1}{t_2 - t_1} . $$

For the trolley it is $72/60 = {{vm|1}}$ m/s. In kilometres per hour we multiply by 3.6, because one metre per second corresponds to 3600 metres in an hour, that is to 3.6 km: about {{vk|1}} km/h, the pace of a person walking with a load. The average velocity has a sign, like the displacement: a trolley returning towards the domes has a negative average velocity.

## Uniform straight-line motion {#uniforme}

Noah notices a regularity in the table: in every interval of ten seconds the trolley advances by twelve metres. He calculates the average velocity between any two instants of the table, for example between 10 and 40 seconds, or between 20 and 30, and always obtains 1.2 m/s. A motion in which the average velocity is the same in every interval is called uniform straight-line motion.

The definition requires a care that Galileo brought out in the Two New Sciences of 1638. A motion is uniform if the distances travelled in equal times are equal, for any choice of equal times. The clarification is needed: an object might travel twelve metres in every interval of ten seconds, counted from the beginning, and move in jerks within each interval, fast in the first five seconds and at rest in the other five. With intervals of ten seconds it would seem uniform; with intervals of five we would discover that it is not. To claim that a motion is uniform we have to know, or at least suppose, that the regularity also holds over intervals smaller than those measured.

If the velocity $v$ is constant, the position grows by $v\,\Delta t$ in every interval $\Delta t$, and the equation of motion is written

$$ x(t) = x_0 + v\,t , $$

where $x_0$ is the position at instant zero. For Noah’s trolley, $x(t) = 12 + 1.2\,t$, with $x$ in metres and $t$ in seconds. The formula sums up the table and extends it: it says where the trolley will be 80 seconds from now, if it goes on in the same way, and when it will arrive at mark 310.

## The position-time graph {#grafico}

When the points of the table are plotted on a plane, with time on the horizontal axis and position on the vertical one, we obtain the position-time graph. For a uniform motion the points lie on a straight line. The slope of the line, that is the ratio between the vertical and the horizontal variation between two of its points, is precisely the velocity: $\Delta x/\Delta t$. The point where the line meets the vertical axis is the initial position $x_0$.

The graph can be read at a glance. A steeper line indicates a faster motion; a horizontal line an object at rest; a line that goes down a backward motion, with negative velocity. Two lines that cross indicate two objects that are at the same point at the same instant: a meeting, or an overtaking. The second chapter of the planet will use precisely these crossings to build the timetables of the little mine train.

It is worth remembering that the graph is something different from the trajectory. The trolley moves along a horizontal straight line, the street; the inclined line of the graph lives in an abstract plane, with time on one axis. An object at rest has as its graph a horizontal line as long as the time of observation, and yet it does not move at all.

## From the street to the planet {#pianeta}

The little mine train travels along a straight stretch of 1200 metres at a constant speed of 6 m/s, imposed by the regulations: it crosses it in ${{tl|0}}$ seconds, a little more than three minutes. Uniform motion is an idealisation, because at the beginning and at the end the train accelerates and brakes, but for most of the straight stretch it describes it very well.

Two much faster uniform motions serve the colony every day. Light in vacuum moves at 299,792,458 metres per second, a value that is exact by the definition of the metre; in the thin atmosphere of {{pianeta}} it slows down by a negligible amount. Sound, by contrast, is much slower. In the planet’s air, cold and rich in carbon dioxide, it travels at about {{cs|0}} metres per second, less than in the air of the Earth at sea level, where it exceeds 340. When a geyser of the valley erupts, the column of vapour is seen almost at once, and the boom arrives a few seconds later. A delay of five seconds corresponds to a distance of about {{dg|0}} metres. A later module turns this observation into a measurement.

## What to take with you {#portare}

To describe a motion on a straight line an origin, a direction, a unit and a clock are needed. The equation of motion associates a position with every instant, and is represented by a table, a formula or a graph. Displacement has a sign, distance travelled does not. Average velocity is the ratio between displacement and duration; if it is the same in every interval, however small, the motion is uniform, the equation of motion is $x = x_0 + vt$ and the position-time graph is a straight line with slope equal to the velocity.

## Check questions {#controllo}

::: esercizio When it reaches the hangar [base]
With the equation of motion $x(t) = 12 + 1.2\,t$, when does the trolley arrive at mark 310? Where was it 5 s before Noah switched on the camera?
>>> soluzione
$310 = 12 + 1.2\,t$ gives $t = 298/1.2 \approx 248$ s. At $t = -5$ s the position was $12 - 6 = 6$ m: the negative time indicates an instant before the origin chosen.
:::

::: esercizio There and back [base]
A worker goes from mark 50 to mark 250 in 160 s and returns to mark 150 in a further 80 s. Work out the displacement, the distance travelled and the average velocity over the whole interval.
>>> soluzione
The displacement is $150 - 50 = 100$ m, the distance travelled $200 + 100 = 300$ m. The average velocity is $100/240 \approx 0.42$ m/s, while the average speed is $300/240 = 1.25$ m/s.
:::

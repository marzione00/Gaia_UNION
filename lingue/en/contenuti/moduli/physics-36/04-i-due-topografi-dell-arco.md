---
id: m04
titolo: The two surveyors of the arch
sottotitolo: Analogy built beneath an arch of rock, where two surveying teams orient their maps differently and find different coordinates but the same distance, to understand what stays the same for everybody in spacetime, how the Minkowski diagram is drawn and where the analogy with rotations breaks down because of a minus sign
tipo: analogia
livello: base
minuti: 25
luogo: raro:arco
concetti: interval and Minkowski diagram; relativity of simultaneity; Lorentz transformations
fonti: Book of the galaxy, chapter “Special relativity”, paragraphs “The relativity of simultaneity” and “The Lorentz transformations”; the parable of the surveyors takes up an idea from the book *Spacetime Physics* by Edwin Taylor and John Archibald Wheeler
---
## Two maps of the same plain {#carte}

The Arcus Termi is a bridge of red rock some thirty metres high, carved by the storm winds in a ridge west of {{colonia}}. Two teams of surveyors use it as the starting point for drawing maps of the plain, and one day Ivano Calamai discovers that their maps disagree.

The first team orients the axes of its map along the direction of the arch: the axis it calls “forward” points through the opening in the rock, the one it calls “sideways” is perpendicular. The second team orients its axes towards the point where the larger moon rises, a direction that makes a small angle with that of the arch. For the same spring, the first map says “3 kilometres forward and 4 sideways”, the second “3.8 forward and 3.2 sideways”. Ivano thinks that one of the two teams must be wrong.

Neither is wrong. The two teams have simply chosen different axes, rotated with respect to each other. And if both calculate the distance of the spring from the arch, with Pythagoras’ theorem, they find the same number: 5 kilometres. The coordinates depend on the choice of axes; the distance does not. A quantity that stays the same when the axes are changed is called an invariant.

## Time as a direction {#spaziotempo}

Settimia Gualdoni, the astronomer who is accompanying Ivano, suggests applying the same idea to motion. An **event** is something that happens at a point and at an instant: a flash, the arrival of a muon, the tick of a clock. To locate it one needs a position and a time. One can draw a plane with space along the horizontal and time along the vertical, measured in metres by multiplying it by $c$: it is the **Minkowski diagram**, from the name of the mathematician Hermann Minkowski, who introduced it in 1908. An object at rest traces a vertical line, a moving one a tilted line, a ray of light a line at 45 degrees.

Two observers in relative motion are like the two teams of surveyors: they use different axes. The time axis of an observer is the line the observer traces in the diagram, and for someone who moves it is tilted. The **Lorentz transformations** are the rules that translate the coordinates of an event from one frame to the other, as the formulas of rotation translate the coordinates of one map into those of the other.

## The distance that stays the same {#intervallo}

For the surveyors the invariant is the distance, $\Delta x^2+\Delta y^2$. For spacetime the invariant is the **interval**

$$s^2=(c\,\Delta t)^2-(\Delta x)^2,$$

with a minus sign in place of the plus. All inertial observers, however they move, calculate the same value of $s^2$ between two events, even if they measure different intervals of time and different distances. If $s^2$ is positive, a clock can go from one event to the other, and $s/c$ is the time that clock measures, the proper time. If it is negative, even light has no time to link the two events, and neither of the two can influence the other.

## Simultaneity as “the same row” {#simultaneita}

The analogy also explains the relativity of simultaneity. For the first team, two springs that lie “at the same distance forward” are on a row parallel to the sideways axis of its map. For the second team, with rotated axes, the same two springs lie at different distances. “Being on the same row” depends on the axes chosen.

In the Minkowski diagram, two events that are simultaneous for one observer lie on a row parallel to that observer’s space axis. For a moving observer that axis is tilted, and two events that were simultaneous for the first now lie on different rows: for the second, one happens before the other. It is the same reason why the flash in the cable-car cabin reaches the two walls together for the passenger and at different instants for someone on the ground.

## The light cone {#cono}

Settimia draws in the dust, beneath the arch, two straight lines at 45 degrees that cross at a point: the event “here and now”. The lines are the paths of the rays of light that leave that point or arrive there, and together they form the **light cone**. The events inside the upper cone are the reachable future: a signal that leaves here and now can get there. Those inside the lower cone are the past from which a signal may have arrived. Those outside the cone are separated by an interval with negative $s^2$: no signal can link them to the starting point, and their order in time depends on the observer. Ivano remarks that what is happening at this instant on the more distant moon lies, for him, outside the cone: he will be able to see it, and feel its consequences, only when its light has reached him.

## Where the analogy breaks down {#limiti}

The minus sign changes many things, and Settimia asks Ivano to list them. First of all the geometry of the axes: in a rotation the two axes of the map turn together by the same angle and stay perpendicular; in a Lorentz transformation the time axis and the space axis both tilt towards the line of light, like the two blades of closing scissors. The line of light, at 45 degrees, stays the same for everybody, and this is the second postulate in a drawing.

Then the speeds. A map can be turned as far as one likes; an observer, by contrast, can only tilt their time axis towards the line of light, without ever reaching it, because no body attains the speed of light.

Finally the comparison between paths. On the map the straight line is the shortest path between two points. In spacetime, because of the minus sign, the straight line between two events is the one along which a clock measures the longest time: anyone who leaves one event, travels and comes back to another event marks less time on their clock than someone who stayed still. This is the twin paradox, which the parable of the surveyors makes almost intuitive and which the minus sign makes surprising. Ivano notes in his notebook the rule that seems to him to sum everything up: in spacetime, as on the map, the coordinates are a choice and the interval a fact. The two teams of surveyors, meanwhile, have decided to go on using their own axes, and to exchange only the distances.

## Check questions {#controllo}

::: esercizio The surveyors’ distance [base]
A spring lies 3.0 km forward and 4.0 km sideways from the arch for the first team. What distance from the arch does the second team calculate, with rotated axes?
>>> soluzione
The same as the first: $\sqrt{3.0^2+4.0^2}=5.0$ km.
:::

::: esercizio The interval between two flashes [medio]
Two flashes are separated by 5.0 μs and 900 m. What is the interval $s$? What time is measured by a clock that goes from one flash to the other in a straight line?
>>> soluzione
$c\Delta t=1500$ m, and $s^2=1500^2-900^2=1.44\times10^6$ m², that is $s=1200$ m. The proper time is $1200/(3.0\times10^8)=4.0$ μs.
:::

::: esercizio The same interval for another observer [avanzato]
An observer travels at $0.60\,c$ in the direction of the two flashes of the previous exercise. With the Lorentz transformations work out for this observer $\Delta t'=\gamma(\Delta t-v\Delta x/c^2)$ and $\Delta x'=\gamma(\Delta x-v\Delta t)$, and check that the interval stays the same.
>>> soluzione
$\gamma=1.25$; $v\Delta x/c^2=0.60\times900/(3.0\times10^8)=1.8$ μs, so $\Delta t'=1.25\times3.2=4.0$ μs; $v\Delta t=900$ m, so $\Delta x'=0$. For this observer the flashes happen at the same point, and $s=c\Delta t'=1200$ m.
:::

::: esercizio Inside or outside the cone [base]
Two events are separated by 1.0 μs and by 500 m. Can a signal that leaves the first reach the second?
>>> soluzione
In 1.0 μs light travels 300 m, less than 500 m: the interval has negative $s^2$, and no signal links the two events.
:::

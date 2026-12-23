---
id: m18
titolo: [titolo] Dynamics problems on {{pianeta}}
sottotitolo: Fifteen problems on three levels, from the weight of a crate to convoys of trailers, from inclined planes with friction to terminal velocity in the thin atmosphere
tipo: problemi
livello: applica
minuti: 90
luogo: base
concetti: weight and mass; force as a vector and resultant; second law of dynamics; elastic force and Hooke's law; static and kinetic friction; apparent weight; inclined plane with friction; tension of strings and ropes; systems of connected bodies; resistance of the medium; free-body diagram; strategy for solving a dynamics problem
fonti: Book of the galaxy, chapter “Forces and Newton’s laws”, paragraph “Exercises”; original problems written for this planet
c-q1: 25*g
c-q3: 800*0.045
c-q3m: 800*0.045/g
c-q4s: 0.5*40*g
c-q4d: 0.4*40*g
c-q5: 60*(g+1.2)
c-q6a: g*sin(15*pi/180)
c-q6t: sqrt(6/(g*sin(15*pi/180)))
c-q7n: 20*g-100*sin(pi/6)
c-q7a: (100*cos(pi/6)-0.3*(20*g-100*sin(pi/6)))/20
c-q8a: g*2/8
c-q8t: 2*5*3*g/8
c-q10a: 0.7*g
c-q10d: 400/(2*0.7*g)
c-q10e: 400/(2*0.7*9.80665)
c-q11: g*(sin(25*pi/180)-0.25*cos(25*pi/180))
c-q12a: 10*g*(sin(35*pi/180)-0.4*cos(35*pi/180))
c-q12b: 10*g*(sin(35*pi/180)+0.4*cos(35*pi/180))
c-q13a: g*(2-0.2*4)/6
c-q13t: 2*(g-g*(2-0.2*4)/6)
c-q14: sqrt(2*80*g/(0.07*0.5))
c-q14e: sqrt(2*80*9.80665/(1.2*0.5))
c-q15f: 1500*0.8+0.05*1500*g
c-q15a: 600*(0.8+0.05*g)
c-q15b: 300*(0.8+0.05*g)
---
## How to tackle them {#uso}

Every problem is solved with the method of the workshop sheet: choose the body, draw its free-body diagram, fix the axes, write the second law for each axis, solve and check. Where the text is silent, the acceleration of gravity of {{pianeta}}, {{g|2}} m/s², is used, and the masses of strings and pulleys are neglected. The basic problems require a single law; those at the intermediate level combine two or three; the advanced ones ask you to decide what happens before calculating how much.

## Basic level {#base}

::: esercizio The crate of compost [base]
A crate of compost has a mass of 25 kg. How much does it weigh on {{pianeta}}? What would its mass be on Earth?
>>> soluzione
$P = 25 \times {{g|2}} \approx {{q1|0}}$ N. The mass stays 25 kg on any planet.
:::

::: esercizio Two perpendicular ropes [base]
Two ropes pull a trolley of 5 kg, one eastwards with 30 N, the other northwards with 40 N. Neglecting friction, what is the acceleration of the trolley, and in what direction?
>>> soluzione
The resultant is $\sqrt{30^2 + 40^2} = 50$ N, and the acceleration $50/5 = 10$ m/s², in a direction that makes an angle of about 53 degrees north of east.
:::

::: esercizio The bench spring [base]
A spring of constant 800 N/m is stretched by 4.5 cm. What is the elastic force? What mass, hung from the spring on {{pianeta}}, produces the same extension?
>>> soluzione
$F = 800 \times 0.045 = {{q3|0}}$ N. The mass is ${{q3|0}}/{{g|2}} \approx {{q3m|2}}$ kg.
:::

::: esercizio Shifting a crate [base]
A crate of 40 kg rests on a level floor, with coefficients of friction 0.5 static and 0.4 kinetic. What minimum horizontal force sets it in motion? What force keeps it moving at constant velocity?
>>> soluzione
To set it in motion more than $0.5 \times 40 \times {{g|2}} \approx {{q4s|0}}$ N is needed. To keep it at constant velocity the kinetic friction is enough, about {{q4d|0}} N.
:::

::: esercizio The tower lift [base]
A person of 60 kg gets into the lift of the control tower, which starts upwards with an acceleration of 1.2 m/s². What is the force of the floor on the person?
>>> soluzione
$N = m\,(g + a) = 60 \times ({{g|2}} + 1.2) \approx {{q5|0}}$ N.
:::

## Intermediate level {#medio}

::: esercizio The smooth chute [medio]
A parcel slides without friction down a chute inclined at 15 degrees, starting from rest. What is the acceleration? How long does it take to travel 3 m?
>>> soluzione
$a = g \sin 15^\circ \approx {{q6a|2}}$ m/s². From $3 = \tfrac12 a t^2$ we obtain $t \approx {{q6t|2}}$ s.
:::

::: esercizio The oblique rope [medio]
A sledge of 20 kg is pulled over level ground with a rope inclined at 30 degrees above the horizontal, with a tension of 100 N. The coefficient of kinetic friction is 0.3. What is the acceleration?
>>> soluzione
The normal force is $20\,g - 100 \sin 30^\circ \approx {{q7n|1}}$ N, because the rope partly lifts the sledge. The friction is $0.3\,N$, and the acceleration is $a = (100\cos 30^\circ - 0.3\,N)/20 \approx {{q7a|2}}$ m/s².
:::

::: esercizio The storeroom pulley [medio]
Two sacks, of 5 and 3 kg, hang from the ends of a rope that passes over a pulley. Work out the acceleration of the sacks and the tension of the rope.
>>> soluzione
$a = g\,(5 - 3)/(5 + 3) \approx {{q8a|2}}$ m/s². $T = 2 \times 5 \times 3\,g/(5 + 3) \approx {{q8t|1}}$ N.
:::

::: esercizio Two blocks in contact [medio]
Two blocks, of 6 and 4 kg, rest side by side on a smooth floor. A horizontal force of 50 N pushes the 6 kg block, which in its turn pushes the other. What is the contact force between the two blocks?
>>> soluzione
The common acceleration is $50/10 = 5$ m/s². On the 4 kg block only the contact force acts, which is $4 \times 5 = 20$ N.
:::

::: esercizio The braking of the rover [medio]
A rover of 1200 kg is travelling at 20 m/s on dry rock and brakes by locking its wheels, with a coefficient of kinetic friction of 0.7. How far does it travel before stopping? Would the distance be greater or smaller on Earth?
>>> soluzione
The deceleration is $0.7\,g \approx {{q10a|2}}$ m/s², independent of the mass. The distance is $v^2/(2a) \approx {{q10d|1}}$ m. On Earth, with a stronger gravity, the normal force and therefore the friction are greater, and the distance falls to about {{q10e|1}} m.
:::

## Advanced level {#avanzato}

::: esercizio Does it slide or stay? [avanzato]
A block rests on a plane inclined at 25 degrees, with coefficients of friction 0.3 static and 0.25 kinetic. Does the block stay at rest? If it slides, with what acceleration?
>>> soluzione
It stays at rest if $\tan 25^\circ \le 0.3$. The tangent is about 0.466, so the block slides, with $a = g(\sin 25^\circ - 0.25\cos 25^\circ) \approx {{q11|2}}$ m/s².
:::

::: esercizio Holding and pushing on the ramp [avanzato]
A crate of 10 kg rests on a ramp inclined at 35 degrees, with a coefficient of static friction of 0.4. A force parallel to the ramp, directed upwards, is applied. For what values of the force does the crate stay at rest?
>>> soluzione
The minimum value holds the crate with the friction directed upwards: $F_\text{min} = m g(\sin 35^\circ - 0.4\cos 35^\circ) \approx {{q12a|1}}$ N. The maximum value overcomes the friction directed downwards: $F_\text{max} = m g(\sin 35^\circ + 0.4\cos 35^\circ) \approx {{q12b|1}}$ N. Between the two values static friction takes the value needed for equilibrium.
:::

::: esercizio The block on the table and the hanging weight [avanzato]
A block of 4 kg slides on a horizontal table, with a coefficient of kinetic friction of 0.2, pulled by a rope that passes over a pulley at the edge of the table and holds a weight of 2 kg. Work out the acceleration and the tension of the rope.
>>> soluzione
For the system, along the rope: $6\,a = 2\,g - 0.2 \times 4\,g$, from which $a \approx {{q13a|2}}$ m/s². For the hanging weight: $2\,g - T = 2\,a$, from which $T \approx {{q13t|1}}$ N.
:::

::: esercizio Terminal velocity in thin air [avanzato]
A body of 80 kg falls through the atmosphere of {{pianeta}}, where the density of the air near the ground is about 0.07 kg/m³. Air resistance is $\tfrac12 \rho\, C A\, v^2$, with $C A = 0.5$ m². What is the terminal velocity? And on Earth, with a density of 1.2 kg/m³?
>>> soluzione
Terminal velocity is reached when the resistance equals the weight: $v = \sqrt{2 m g/(\rho\,C A)} \approx {{q14|0}}$ m/s on {{pianeta}}, against about {{q14e|0}} m/s on Earth. Thin air brakes little, and a parachute would have to be much larger than one on Earth.
:::

::: esercizio The convoy of trailers [avanzato]
A rover of 900 kg tows two trailers of 300 kg each, hitched in a row, and accelerates at 0.8 m/s². The rolling resistance is 5 per cent of the weight for each vehicle. Work out the overall traction force that the ground exerts on the drive wheels and the tension in each of the two hitches.
>>> soluzione
For the whole convoy of 1500 kg: $F = 1500 \times 0.8 + 0.05 \times 1500\,g \approx {{q15f|0}}$ N. The first hitch tows both trailers: $T_1 = 600\,(0.8 + 0.05\,g) \approx {{q15a|0}}$ N. The second tows only one: $T_2 \approx {{q15b|0}}$ N.
:::

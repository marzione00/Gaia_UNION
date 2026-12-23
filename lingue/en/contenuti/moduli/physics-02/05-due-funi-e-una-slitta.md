---
id: m05
titolo: Two ropes and a sledge
sottotitolo: An example worked step by step, from the figure to the components, with a final check of the result
tipo: esempio
livello: base
minuti: 30
luogo: sito:avamposto
concetti: sum and difference of vectors; Cartesian components; equilibrium of forces; magnitude, line of action and direction; resolution along oblique directions
fonti: Book of the galaxy, chapter “Vectors and reference frames”, paragraphs “Sum and difference: composing displacements, velocities and forces” and “Worked examples”; the problem is original
c-fa: 180
c-fb: 150
c-ca: cos(25*pi/180)
c-sn: sin(25*pi/180)
c-fx: (fa+fb)*ca
c-fy: (fa-fb)*sn
c-fr: sqrt(fx^2+fy^2)
c-fd: atan(fy/fx)*180/pi
c-ms: 60
c-at: 0.30*ms*g
c-ac: (fx-at)/ms
c-b2: asin(fa*sn/fb)*180/pi
c-f2: fa*ca+fb*cos(b2*pi/180)
c-a2: (f2-at)/ms
c-wp: ms*g*sin(8*pi/180)
c-fn: 0.30*ms*g*cos(8*pi/180)
c-nt: fx-wp-fn
c-an: nt/ms
---
## The problem {#problema}

From the nearest inhabited outpost, two geologists are bringing back to the rover a sledge loaded with rock samples, with an overall mass of {{ms}} kg. The rover cannot come any closer, because the ground is a field of soft sand. The two pull the sledge with two ropes tied to the same ring. Lea pulls with a force of {{fa}} N, with the rope at 25 degrees to the left of the direction of travel; Bastien pulls with {{fb}} N, with the rope at 25 degrees to the right. The ropes are almost horizontal. Between the sledge and the sand there is a friction with a coefficient of about 0.30.

The questions are three. What overall force do the two ropes exert, in magnitude and direction? Does the sledge go straight, or does it veer? What must Bastien do for the sledge to go straight?

## First step: the figure and the axes {#figura}

The first step of every problem with vectors is a figure with declared axes. The sledge is drawn seen from above, as a point, with the $x$ axis in the direction of travel and the $y$ axis towards the left. Lea’s rope makes an angle of 25 degrees with the $x$ axis, towards positive $y$; Bastien’s makes an angle of 25 degrees towards negative $y$. The friction acts along the $x$ axis, towards negative $x$, as long as the sledge moves forwards.

The choice of the axes along the direction of travel is the most convenient, because the question concerns precisely the advance and the sideways deviation. With axes oriented towards the east and the north the result would be the same, with longer calculations.

## Second step: the components {#componenti}

Each force is resolved along the axes with the cosine and sine of the angle it makes with the $x$ axis:

| Force | Magnitude | Angle | $x$ component | $y$ component |
|---|---|---|---|---|
| Lea | {{fa}} N | +25° | $180\cos 25^\circ \approx 163.1$ N | $180\sin 25^\circ \approx 76.1$ N |
| Bastien | {{fb}} N | −25° | $150\cos 25^\circ \approx 135.9$ N | $-150\sin 25^\circ \approx -63.4$ N |

The components are added column by column. The overall force of the ropes has a forward component of about {{fx|1}} N and a sideways component of about {{fy|1}} N, towards the left.

## Third step: magnitude and direction {#modulo}

The magnitude of the overall force is

$$ F = \sqrt{F_x^2 + F_y^2} \approx {{fr|1}}\ \mathrm{N}, $$

a little less than the sum of the magnitudes, 330 N, because the two ropes make an angle with each other. The angle of the force with respect to the direction of travel is $\arctan(F_y/F_x) \approx {{fd|1}}$ degrees towards the left. The force therefore pulls the sledge almost straight ahead, with a small deviation towards Lea’s side, since she pulls harder.

## Fourth step: friction and motion {#moto}

On the sand the kinetic friction is about $\mu m g$, with $g = {{g|2}}$ m/s²: about $0.30 \times {{ms}} \times {{g|2}} \approx {{at|0}}$ N. It is directed backwards and opposes the forward component of the ropes. Along the $x$ axis the net force is therefore about ${{fx|1}} - {{at|0}}$ N, and the initial acceleration of the sledge is about {{ac|2}} m/s². On {{pianeta}}, with its gravity higher than the Earth’s, the friction is about 15 per cent stronger than on Earth for the same load, and the two geologists feel it.

Along the $y$ axis nothing balances the sideways component of about {{fy|1}} N, apart from the sideways friction of the sand, which the sledge easily overcomes when it is already moving. The sledge therefore tends to drift towards the left, and the two have to correct continually.

## Fifth step: making the sledge go straight {#correzione}

For the sledge to go straight the sideways component must vanish. Bastien is already at the limit of his strength, 150 N; he can, however, change the angle of his rope, moving a little further to the right. The condition is

$$ 180 \sin 25^\circ = 150 \sin\beta \qquad\Rightarrow\qquad \sin\beta = \frac{180 \times 0.423}{150} \approx 0.507, $$

from which $\beta \approx {{b2|1}}$ degrees. With this angle the sideways force vanishes, and the forward component becomes $180\cos 25^\circ + 150\cos\beta \approx {{f2|1}}$ N, a little less than before: widening the rope costs something in advance. The initial acceleration falls to about {{a2|2}} m/s².

Another solution would be for Lea to reduce her force to 150 N, keeping the same angle as Bastien. The two solutions balance the sideways force in different ways: the first uses all the force available, the second wastes 30 N of Lea’s force.

## A variant: the climb towards the rover {#salita}

The last hundred metres before the rover climb with a gradient of about 8 degrees. The scheme stays the same, with one more force in the table: the component of the weight along the slope, directed downwards, which is $mg\sin 8^\circ \approx {{wp|1}}$ N. The friction changes too, because the normal force is reduced to $mg\cos 8^\circ$, and the kinetic friction becomes about {{fn|1}} N. With the ropes at 25 degrees, the forward component of the ropes, about {{fx|1}} N, exceeds the sum of the two resisting forces by only about {{nt|1}} N, and the acceleration falls to about {{an|3}} m/s². In practice the sledge, once it has stopped, stays still, because static friction is stronger than kinetic friction.

The two geologists solve the problem by bringing the ropes closer to the direction of travel, until they are walking almost one behind the other: with the ropes parallel the forward component rises to 330 N, and the sledge climbs. A figure with the axes, drawn before setting out, would have shown the problem in advance, when it was enough to choose a less steep route.

## The check {#controllo-risultato}

A result is checked with three questions. The first concerns the units: all the components are in newtons, the acceleration in metres per second squared. The second concerns the limiting cases: if the two ropes were parallel to the direction of travel, the angle would be zero, the cosine one, and the forward force would be 330 N; if the forces were equal, the sideways component would be zero by symmetry. The third concerns the orders of magnitude: a net force of about a hundred newtons on a sledge of sixty kilograms gives an acceleration of the order of one metre per second squared, consistent with the experience of anyone who has dragged a heavy load.

The scheme of the example holds for any sum of forces: a figure with declared axes, a table of the components, addition by columns, magnitude and angle, comparison with the other forces, final check.

## Check questions {#controllo}

::: esercizio Wider ropes [base]
If both ropes made an angle of 40° with the direction of travel, with the same forces as before, what would the forward component of the overall force be?
>>> soluzione
$(180 + 150)\cos 40^\circ \approx 330 \times 0.766 \approx 253$ N, about 46 N less than with the ropes at 25°: wider ropes waste force in the sideways direction.
:::

::: esercizio A sledge at rest [medio]
With the ropes at 25° and the sideways component cancelled, what minimum force would the two geologists have to exert together forwards to set the sledge in motion, if static friction has coefficient 0.40?
>>> soluzione
A forward component greater than the maximum static friction is needed, $0.40 \times {{ms}} \times {{g|2}} \approx 270$ N. With the ropes at 25° the sum of the magnitudes must be at least $270/\cos 25^\circ \approx 298$ N.
:::

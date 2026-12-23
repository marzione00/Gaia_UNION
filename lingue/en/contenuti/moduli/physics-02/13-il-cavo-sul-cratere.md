---
id: m13
titolo: The cable above the crater
sottotitolo: How far a taut cable has to sag so as not to break, decided with a diagram of forces and a table of numbers
tipo: caso
livello: applica
minuti: 35
luogo: raro:cratere
concetti: equilibrium of forces; resolution along oblique directions; sum and difference of vectors; Cartesian components; magnitude, line of action and direction; torque of a force
fonti: Book of the galaxy, chapter “Vectors and reference frames”, paragraphs “Sum and difference: composing displacements, velocities and forces” and “Vector equations and geometric constraints”; the design of the cableway is invented
c-mc: 250
c-pc: mc*g
c-th: atan(15/150)
c-tc: pc/(2*sin(th))
c-te: mc*9.81/(2*sin(th))
c-tk: tc/1000
c-t5: pc/(2*sin(atan(5/150)))
c-sl: pc/40000
c-ts: asin(sl)
c-fr: 150*tan(ts)
c-a1: atan(15/100)
c-a2: atan(15/200)
c-t1: pc/(sin(a1)+cos(a1)*tan(a2))
c-t2: t1*cos(a1)/cos(a2)
c-hh: t1*cos(a1)
---
## The case {#caso}

The crater to the east of the colony is a little more than three hundred metres wide, with steep walls and a floor where the geologists have found an outcrop of rare minerals. To go down and climb back on foot takes half a day; to go round it with the rover, even longer. The technical team proposes to stretch a steel cable from one rim to the other, between two pylons planted at the same level 300 metres apart, and to run a trolley with a winch along it, to lower equipment to the floor and carry samples from one side to the other. The loaded trolley has a mass of {{mc}} kg.

The cable available in the store has a breaking load of 60 kN. The colony’s safety standards, copied from those on Earth for cable installations, ask for a safety factor of at least three: in operation the tension must not exceed a third of the breaking load, that is 20 kN. The question for the technical council is how far the cable must drop under the load, that is what sag it must have, for the tension to stay below that limit.

## The model {#modello}

The first model neglects for now the weight of the cable and considers the trolley at rest at mid-span. The point at which the trolley touches the cable is in equilibrium under three forces: the weight of the trolley, vertical and downwards, and the two tensions of the stretches of cable, directed along the cable towards the two pylons. The vector sum of the three forces must be zero.

With the trolley at mid-span the figure is symmetrical. If each stretch of cable makes an angle $\theta$ with the horizontal, the horizontal components of the two tensions are equal and opposite and cancel; the vertical components, both upwards, must balance the weight:

$$ 2T\sin\theta = mg \qquad\Rightarrow\qquad T = \frac{mg}{2\sin\theta} . $$

The angle depends on the sag $f$, that is on the drop of the cable below the straight line between the pylons, and on the half-span of 150 metres: $\tan\theta = f/150$.

## The numbers {#numeri}

On {{pianeta}} the weight of the loaded trolley is $mg \approx {{pc|0}}$ N. With a sag of 15 metres the angle is about 5.7 degrees, and the tension in each stretch is about {{tc|0}} N, that is about {{tk|1}} kN. The formula shows a surprising fact at once: the tension is about five times the weight of the trolley. An almost horizontal cable has to pull very hard to support even a modest load, because only a small part of its tension is directed upwards.

The team prepares a table for various sags:

| Sag | Angle | Tension on {{pianeta}} |
|---|---|---|
| 5 m | 1.9° | {{t5|0}} N |
| 15 m | 5.7° | {{tc|0}} N |
| 30 m | 11.3° | about 7200 N |

With a sag of 5 metres the tension would greatly exceed the operating limit and would come close to the breaking load. With 15 metres it stays below the limit with a good margin.

The minimum sag is obtained by imposing $T = 20{,}000$ N in the formula: $\sin\theta = mg/40{,}000 \approx {{sl|4}}$, and the corresponding sag is $150\tan\theta \approx {{fr|1}}$ m. Below this sag the cable works beyond the safety limit.

The gravity of the planet weighs in the calculation. On Earth the same trolley, with the same sag of 15 metres, would stretch the cable with about {{te|0}} N, about 13 per cent less. A design copied from an installation on Earth without redoing the calculations would lose part of its safety margin.

## The trolley off centre {#fuori-centro}

The trolley does not always stay at mid-span. When it is 100 metres from the west pylon, with the same sag of 15 metres beneath it, the two stretches of cable make different angles: about 8.5 degrees towards the near pylon and about 4.3 degrees towards the far one. The symmetry is lost, and the two equations of equilibrium are needed, one for each component:

$$ T_1\cos\theta_1 = T_2\cos\theta_2, \qquad T_1\sin\theta_1 + T_2\sin\theta_2 = mg . $$

The first says that the horizontal components are equal: the cable pulls the two pylons inwards with the same horizontal force. Obtaining $T_2$ from the first and substituting in the second we get $T_1 \approx {{t1|0}}$ N and $T_2 \approx {{t2|0}}$ N. The common horizontal component is about {{hh|0}} N. The two tensions are almost equal, and both smaller than that with the trolley at the centre at the same sag: the most critical position is the central one, where the angles are smallest for the same drop.

## The decision {#decisione}

The technical council approves the design with a design sag of 15 metres under the maximum load, which gives a tension of about 14 kN, below the limit of 20 kN. The cable is tightened without load so that, with the loaded trolley at the centre, it drops by precisely that amount. The minutes also give the hypotheses of the calculation and their limits.

The cable’s own weight was neglected in the first calculation. A heavy cable hung between two points takes the shape of a catenary, and its tension grows towards the pylons. A steel cable of this capacity weighs about four tenths of a kilogram per metre, and its three hundred metres weigh on {{pianeta}} about half as much as the loaded trolley. An estimate with the catenary formula adds about 3 kN to the tension: the total stays below 20 kN, with a smaller margin than the one calculated at the beginning. The wind, which on the planet blows hard and almost always from the west, pushes the trolley sideways: the diagram of the forces becomes three-dimensional, and the cable tilts out of the vertical plane. Finally the trolley as it starts and stops produces dynamic forces, which are added to the weight. For all three reasons the safety factor of three is no luxury.

## What can be generalised {#generalizza}

The case contains a lesson that holds for every taut structure, from washing lines to suspension bridges: an almost horizontal rope supports a vertical load only with a tension much larger than the load itself. The diagram of the forces, the resolution along the axes and the vector equation of equilibrium are enough to understand it and to quantify it. Anyone who tries to stretch perfectly horizontal a rope with a weight hung at the centre discovers the same thing with their hands: however hard they pull, the rope always drops a little.

## Check questions {#controllo}

::: esercizio The washing line [base]
A line 4 m long is stretched between two poles and holds at its centre a 2 kg bag, dropping by 10 cm. Estimate the tension of the line on Earth.
>>> soluzione
$\tan\theta = 0.10/2.0 = 0.05$, so $\sin\theta \approx 0.05$. The tension is $2 \times 9.81/(2 \times 0.05) \approx 196$ N, about ten times the weight of the bag.
:::

::: esercizio The stronger cable [medio]
With a cable of 90 kN breaking load and the same safety factor, what minimum sag is needed on {{pianeta}} for the trolley of {{mc}} kg at the centre?
>>> soluzione
The operating limit becomes 30 kN, so $\sin\theta = {{pc|0}}/60{,}000 \approx 0.047$. The minimum sag is $150\tan\theta \approx 7.0$ m.
:::

::: esercizio The cable on Earth [medio]
The same installation, with the same trolley and the same cable, is built on Earth. What minimum sag is needed to stay within 20 kN with the trolley at the centre?
>>> soluzione
$\sin\theta = 250 \times 9.81/40{,}000 \approx 0.0613$, and the sag is $150\tan\theta \approx 9.2$ m, about 1.4 m less than on {{pianeta}}.
:::

---
id: m07
titolo: Internal forces cancel out
sottotitolo: From the third law a rule for systems of many bodies, proved with every step and applied to two masses hung from a pulley under the rock arch
tipo: dimostrazione
livello: approfondisci
minuti: 40
luogo: raro:arco
concetti: systems of connected bodies; third law and interaction pairs; second law of dynamics; tension of strings and ropes; free-body diagram; inclined plane with friction
fonti: Book of the galaxy, chapter “Forces and Newton’s laws”, paragraphs “Third law: interactions are mutual” and “Solving a dynamics problem”; I. Newton, Philosophiae Naturalis Principia Mathematica (1687), corollary IV to the laws of motion; G. Atwood, A Treatise on the Rectilinear Motion and Rotation of Bodies (1784)
c-aa: g*(12-8)/(12+8)
c-tt: 2*12*8*g/(12+8)
c-ai: g*(10-30*(sin(20*pi/180)+0.2*cos(20*pi/180)))/(30+10)
c-ps: 30*g*sin(20*pi/180)
c-pc: 10*g
c-as: g/21
c-ts: sqrt(4/(g/21))
---
## The pulley under the arch {#carrucola}

Under the great rock arch to the north of the plateau, the colony’s workshop has hung a pulley from a pin driven into the vault, for lifting loads to an observation platform. A rope passes over the pulley and holds a crate on each side. Yusuf Demir wants to know with what acceleration the crates move when he lets them go, and how large the tension in the rope is. Before doing the calculations, he proposes that the pupils prove a general rule that makes these calculations much simpler.

## The statement {#enunciato}

Consider a system of $N$ bodies, with masses $m_1, m_2, \dots, m_N$ and accelerations $\vec a_1, \vec a_2, \dots, \vec a_N$. Each of them undergoes external forces, exerted by bodies outside the system, and internal forces, exerted by the other bodies of the system. The rule states that

$$ \sum_i m_i\,\vec a_i = \sum_i \vec F_i^\text{ext} , $$

that is, the sum of the masses times the accelerations depends only on the external forces: the internal forces do not contribute.

## The proof {#dimostrazione}

*Step 1.* For each body $i$ we write the second law, separating the external forces from the internal ones. Let $\vec F_{j \to i}$ denote the force that body $j$ of the system exerts on body $i$:

$$ m_i\,\vec a_i = \vec F_i^\text{ext} + \sum_{j \ne i} \vec F_{j \to i} . $$

*Step 2.* We add the $N$ equations, one for each body:

$$ \sum_i m_i\,\vec a_i = \sum_i \vec F_i^\text{ext} + \sum_i \sum_{j \ne i} \vec F_{j \to i} . $$

*Step 3.* The double sum contains, for every pair of different bodies $i$ and $j$, two terms: the force of $j$ on $i$ and the force of $i$ on $j$. By the third law, $\vec F_{j \to i} = -\vec F_{i \to j}$, and the two terms of every pair cancel. The double sum is therefore zero.

*Step 4.* What remains is the equality of the statement. The internal forces appear in action-reaction pairs and, in the sum over the whole system, cancel exactly. The proof is complete.

The result has an even more compact form. If the centre of mass of the system is defined as the mean of the positions weighted by the masses, its acceleration is $\vec a_\text{cm} = \sum_i m_i \vec a_i / M$, where $M$ is the total mass. The rule becomes $M\,\vec a_\text{cm} = \vec F^\text{ext}$: the centre of mass of a system moves like a single body with all the mass of the system, subject to the sum of the external forces. Newton stated a consequence of this result in the fourth corollary to the laws of motion: the mutual actions of the bodies of a system do not change the motion of their common centre of gravity.

## The crates on the pulley {#atwood}

Two crates, of 12 and 8 kilograms, hang from the rope of the pulley. The rope is light and inextensible, and the pulley is light and runs without friction: idealisations that make the tension equal at all points of the rope and the two accelerations equal in magnitude. It is the machine that George Atwood described in 1784 for slowing down free fall.

As the positive direction, for each crate, we choose that of its motion: downwards for the heavier crate, upwards for the lighter one. The system of the two crates and the rope has external forces along the direction of motion: the weight of the heavy crate, which pushes in the positive direction, and the weight of the light crate, which opposes it. The tension of the rope is an internal force: it pulls both crates upwards, and for the system it is a force that cancels, because the rope, passing over the pulley, transmits the same pull from one side to the other. Applying the rule along the rope:

$$ (12 + 8)\,a = 12\,g - 8\,g \qquad\Rightarrow\qquad a = g\,\frac{12 - 8}{12 + 8} \approx {{aa|2}}\ \mathrm{m/s^2} . $$

The acceleration is a fifth of the planet’s gravitational acceleration: the two almost equal masses slow the fall down, and the heavy crate comes down with a uniformly accelerated motion slow enough to be measured with a stopwatch. For the tension we study a single crate, for example the light one: $T - 8\,g = 8\,a$, from which $T \approx {{tt|1}}$ N. The general formula, with masses $m_1 > m_2$, is $T = 2\,m_1 m_2\,g/(m_1 + m_2)$: a value lying between the two weights, as it must be.

::: figura libro-atwood
{"w":420,"h":380,"items":[{"t":"line","p":[140,12,280,12],"c":"ax","w":3},{"t":"line","p":[210,12,210,40],"c":"ax","w":2},{"t":"circle","p":[210,62,26],"c":"muted"},{"t":"circle","p":[210,62,4],"c":"ax"},{"t":"line","p":[184,62,184,240],"c":"ax","w":1.6},{"t":"line","p":[236,62,236,180],"c":"ax","w":1.6},{"t":"rect","p":[159,240,50,50],"c":"body","s":"m₁"},{"t":"rect","p":[206,180,60,60],"c":"body","s":"m₂"},{"t":"arrow","p":[196,240,196,196],"c":"force2","s":"T","off":[-2,-6],"a":"start"},{"t":"arrow","p":[184,290,184,345],"c":"force4","s":"m₁g","v":false,"off":[2,22]},{"t":"arrow","p":[252,180,252,136],"c":"force2","s":"T","off":[10,4],"a":"start"},{"t":"arrow","p":[236,240,236,310],"c":"force4","s":"m₂g","v":false,"off":[4,22]},{"t":"arrow","p":[110,290,110,245],"c":"force3","s":"a","off":[-14,10]},{"t":"arrow","p":[315,195,315,240],"c":"force3","s":"a","off":[14,0]}]}
---
Atwood’s machine: two masses hanging from the ends of an ideal rope that passes over an ideal pulley. The tension is the same on the two sides; the larger mass descends and the smaller one rises with accelerations of the same magnitude.
:::

## A check with limiting cases {#limiti}

The formula for the acceleration is checked with three limiting cases. If the two masses are equal, the acceleration is zero: the system is in equilibrium, and the tension is the weight of each crate. If the light mass tends to zero, the acceleration tends to $g$: the heavy crate falls freely, and the tension tends to zero. If one mass is much larger than the other, the tension tends to twice the weight of the small mass: the large mass falls almost freely, and drags the small one upwards with an acceleration almost equal to $g$. In all three cases the formula gives the result that common sense expects.

## An inclined plane and a hanging crate {#inclinato}

The same rule works when the bodies move in different directions, provided the acceleration is measured along the rope. On the observation platform, a sledge of 30 kilograms rests on a ramp inclined at 20 degrees, with a coefficient of kinetic friction of 0.2, and is connected, through a pulley at the top of the ramp, to a crate of 10 kilograms that hangs over the drop. Along the rope, the external forces are the weight of the hanging crate, which pulls, the component of the weight of the sledge along the ramp, which opposes it, and the friction on the sledge, which opposes the motion. If the crate goes down, the acceleration is

$$ a = g\,\frac{10 - 30\,(\sin 20^\circ + 0.2\cos 20^\circ)}{30 + 10} . $$

The numerator is negative: the component of the weight of the sledge and the friction, together, exceed the weight of the hanging crate. So the crate stays suspended. The result, about {{ai|2}} m/s², should be read with caution, because friction changes direction together with the motion, and an acceleration in the opposite direction would require a new calculation. That opposite motion does not occur either: the component of the weight of the sledge along the ramp, about {{ps|0}} N, is only a little more than the weight of the crate, about {{pc|0}} N, and static friction easily absorbs the difference. The sledge, starting from rest, stays at rest. The wrong sign of a result is precious information: it says that the hypothesis about the direction of the motion was wrong.

## Check questions {#controllo}

::: esercizio Equal crates with an extra load [medio]
Two crates of 10 kg hang from the pulley, and an extra load of 1 kg is placed on one of them. What is the acceleration on {{pianeta}}? How long does the crate with the extra load take to come down by 2 m starting from rest?
>>> soluzione
$a = {{g|2}} \times 1/21 \approx {{as|3}}$ m/s². From $2 = \tfrac12 a t^2$ we obtain $t \approx {{ts|1}}$ s.
:::

::: esercizio The tension and the weight [base]
In the pulley with the crates of 12 and 8 kg, is the tension greater or smaller than the weight of the 8 kg crate? Why?
>>> soluzione
It is greater, about {{tt|1}} N against about 73 N, because the light crate accelerates upwards, and the tension must exceed its weight to produce that acceleration.
:::

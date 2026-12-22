---
unit: physics-11
titolo: Torques, levers and equilibrium
sottotitolo: Torque, levers and equilibrium of extended bodies
volume: Physics volume
fonte: Dispensa di fisica, section 2.20 and materials from sections 2.22, 2.23
origine: dispensa
---
## Before you start {#apertura}

A door of the station is hard to open when the push is applied close to the hinge or almost parallel to the leaf. The same force produces different rotational effects depending on its point of application and on its direction, and the quantity that measures them is the torque.

The chapter defines the torque of a force, connects levers and arms with the equilibrium of extended bodies and shows how a zero resultant can still allow a rotation. The sections added for the site develop the statics of the rigid body with examples on beams, ladders and levers. The chapter assumes [rotation and the moment of inertia](unit:physics-10).

## Torque, levers and rotation {#s-2-20}

With respect to a pole $O$, the torque of a force is

$$\vect\tau_O=\vect r\times\vect F,
\qquad
|\tau|=rF\sin\varphi.$$

What counts is the perpendicular distance between the pole and the line of action of the force. A large force applied close to the pivot can produce a smaller rotational effect than a smaller force applied far away.

The angular momentum of a point particle is

$$\vect L_O=\vect r\times m\vect v.$$

If the pole $O$ is fixed in an inertial frame, the dynamical link is

$$\frac{\dd\vect L_O}{\dd t}=\vect\tau_{O,\mathrm{ext}}.
\tag{1}$$

For a moving pole the derivative of $\vect L_O$ in general contains additional terms. In this chapter equation (1) is used only with respect to poles fixed in the chosen inertial frame.

::: approfondimento Torque without the derivative
Over a short interval,

$$\vect\tau_{O,\mathrm{avg}}\approx
\frac{\vect L_O(t+\Delta t)-\vect L_O(t)}{\Delta t}.$$

Equivalently,

$$\Delta\vect L_O\approx
\vect\tau_{O,\mathrm{avg}}\Delta t.$$

The torque accumulated over time changes the angular momentum, in the same way as the impulse changes the momentum.
:::

::: quotidiano Spanners, doors and joints
A longer spanner gives the same torque with a smaller force. The handle of a door is far from the hinges for the same reason. In the human body, muscles and tendons act with arms that are often small: to produce a moderate external torque large muscular forces may be needed.
:::

![](fig/physics-11-01.svg "260x142")

::: storia From the centre of gravity to angular momentum
The problem of the centre of gravity arises in ancient statics; in modern mechanics the centre of mass becomes the point whose acceleration is determined by the resultant of the external forces. In a similar way, angular momentum organises rotational effects with respect to a pole. The nineteenth-century formulation made it clear that the translation of the centre of mass and the rotation about it are complementary descriptions of a single phenomenon. A critical reconstruction of this development is found in Mach  [1](#fonti).
:::

## Torque as a vector product {#g-momento}

The rotational effect of a force $\vect F$ applied at the point $P$, with respect to a pole $O$, is described by the **torque** of the force

$$\vect\tau=\vect r\times\vect F,\qquad \vect r=\overrightarrow{OP}.$$

The magnitude is $\tau=rF\sin\theta$, where $\theta$ is the angle between $\vect r$ and $\vect F$. The same product can be read in two equivalent ways: $F$ times the **arm** $b=r\sin\theta$, that is, the distance of the pole from the line of action of the force, or $r$ times the component of $\vect F$ perpendicular to $\vect r$. The direction of $\vect\tau$ is perpendicular to the plane of $\vect r$ and $\vect F$, with the sense given by the right-hand rule; in plane problems a sign is used, positive for anticlockwise rotations.

The door on the planet of this unit shows the rule at work. A force of $40\un{N}$ applied to the handle, $0.80\un{m}$ from the hinge, at an angle of $60^\circ$ to the plane of the door, produces a torque $0.80\cdot40\cdot\sin60^\circ\un{N\,m}\simeq27.7\un{N\,m}$. The same force directed towards the hinge has zero arm and zero torque.

## The conditions for the equilibrium of the rigid body {#g-equilibrio}

A rigid body is in equilibrium if it stays at rest, or if its centre of mass moves uniformly in a straight line and the body keeps its state of rotation unchanged. Two conditions are needed:

$$\sum\vect F_\mathrm{ext}=\vect 0,\qquad \sum\vect\tau_\mathrm{ext}=\vect 0.$$

The first concerns the translation of the centre of mass, the second the rotation. When the resultant of the forces is zero, the total torque is independent of the pole chosen. If $O'$ is another pole and $\vect d=\overrightarrow{O'O}$, every arm changes from $\vect r_i$ to $\vect r_i+\vect d$ and

$$\sum\vect\tau'=\sum(\vect r_i+\vect d)\times\vect F_i=\sum\vect\tau+\vect d\times\sum\vect F_i=\sum\vect\tau.$$

This result is a powerful tool for calculation. It is convenient to choose the pole at the point of application of an unknown force, which in this way disappears from the equation of torques.

::: metodo Solving a problem in statics
1. Isolate the body and draw all the external forces at their points of application; the weight goes at the centre of gravity.
2. Write the equations for the components of the resultant.
3. Choose the pole where most of the unknown forces act and write the equation of torques with the signs.
4. Solve and check with an equation of torques with respect to a second pole.
:::

::: figura trave-appoggiata
{"w":560,"h":290,"items":[{"t":"rect","p":[60,120,400,18],"c":"body","r":2},{"t":"poly","pts":[[69,138],[54,170],[84,170]],"close":true,"fill":true,"c":"muted"},{"t":"poly","pts":[[451,138],[436,170],[466,170]],"close":true,"fill":true,"c":"muted"},{"t":"ground","p":[30,170,110]},{"t":"ground","p":[412,170,490]},{"t":"arrow","p":[69,225,69,142],"c":"force3","w":3,"s":"R","sub":"A","off":[-28,72]},{"t":"arrow","p":[451,225,451,142],"c":"force3","w":3,"s":"R","sub":"B","off":[30,72]},{"t":"arrow","p":[260,129,260,215],"c":"force","w":3,"s":"P","sub":"t","off":[0,18]},{"t":"rect","p":[128,78,64,42],"c":"muted","s":"50 kg"},{"t":"arrow","p":[160,129,160,215],"c":"force4","w":3,"s":"P","sub":"c","off":[0,18]},{"t":"line","p":[69,262,451,262],"c":"muted","w":1},{"t":"line","p":[69,255,69,269],"c":"muted"},{"t":"line","p":[160,255,160,269],"c":"muted"},{"t":"line","p":[260,255,260,269],"c":"muted"},{"t":"line","p":[451,255,451,269],"c":"muted"},{"t":"text","p":[114,284],"s":"1.0 m","c":"muted","size":12},{"t":"text","p":[355,284],"s":"length 4.0 m","c":"muted","size":12}]}
---
Homogeneous beam of $20\un{kg}$, $4.0\un{m}$ long, supported at its ends with a load of $50\un{kg}$ at $1.0\un{m}$ from support $A$. The reactions of the supports are obtained from the equation of torques.
:::

::: esempio Reactions of a supported beam
For the beam in the figure the pole is chosen at $A$, where the unknown $R_A$ acts. Anticlockwise torques are positive:
$$R_B\cdot4.0-(20\cdot9.81)\cdot2.0-(50\cdot9.81)\cdot1.0=0\qquad\Longrightarrow\qquad R_B\simeq221\un{N}.$$
The equation for the vertical resultant gives $R_A=(70\cdot9.81-221)\un{N}\simeq466\un{N}$. Check with the pole at $B$: $R_A\cdot4.0=196.2\cdot2.0+490.5\cdot3.0$, from which $R_A\simeq466\un{N}$. The support closer to the load carries the larger part of the weight.
:::

## Levers {#g-leve}

A lever is a rigid body that can rotate about a fixed point, the **fulcrum**. A driving force $F_m$ with arm $b_m$ and a resisting force $F_r$ with arm $b_r$ act on it. In equilibrium the torques with respect to the fulcrum balance:

$$F_m\,b_m=F_r\,b_r\qquad\Longrightarrow\qquad \frac{F_r}{F_m}=\frac{b_m}{b_r}.$$

The ratio $b_m/b_r$ is the mechanical advantage. As in the hydraulic lift, the multiplied force is paid for with a reduced displacement: the points of application travel along arcs proportional to the arms, so the driving work and the resisting work coincide in the absence of friction.

Levers are classified according to the position of the fulcrum. In first-class levers the fulcrum lies between the two forces, as in the seesaw and in scissors. In second-class levers the load lies between the fulcrum and the driving force, as in the wheelbarrow and in the nutcracker: the advantage is always greater than one. In third-class levers the driving force lies between the fulcrum and the load, as in tweezers: the advantage is less than one, and the lever serves to obtain wide, rapid displacements.

::: quotidiano The forearm is a third-class lever
The elbow acts as the fulcrum, the biceps is attached to the radius a few centimetres further along, and the hand holds the load much farther away. With typical values of $4\un{cm}$ for the arm of the muscle and $35\un{cm}$ for that of the load, holding $5.0\un{kg}$ with the forearm horizontal requires a force of about $5.0\cdot9.81\cdot35/4\un{N}\simeq430\un{N}$ from the biceps, neglecting the weight of the forearm. The arrangement is a disadvantage for force and an advantage for the speed of the hand.
:::

## Centre of gravity and stability {#g-baricentro}

The weight of an extended body acts as if it were applied at a single point, the **centre of gravity**, which in a uniform gravitational field coincides with the centre of mass. A body resting on a base is in equilibrium if the vertical through the centre of gravity falls inside the supporting base; otherwise the weight produces a torque about the edge and the body tips over.

A crate with a base $0.40\un{m}$ wide and its centre of gravity at a height of $0.60\un{m}$, tilted about one edge, tips over when the vertical through the centre of gravity passes the edge, that is, for an angle $\theta$ with $\tan\theta=0.20/0.60$, about $18^\circ$. Lowering the centre of gravity or widening the base makes the critical angle grow: this is why the heavy objects in a van are loaded at the bottom and why a tightrope walker spreads their arms or uses a long pole.

::: esercizio Seesaw [base]
Two children of $25\un{kg}$ and $35\un{kg}$ sit on a seesaw with its fulcrum at the centre. The first is $1.4\un{m}$ from the fulcrum. At what distance must the second sit for the board to stay in horizontal equilibrium?
>>> soluzione
The equilibrium of torques with respect to the fulcrum requires $25\cdot1.4=35\cdot d$, so $d=1.0\un{m}$. The weight of the board has zero arm, because the centre of gravity of the board coincides with the fulcrum.
:::

::: esercizio Wheelbarrow [medio]
A loaded wheelbarrow weighs $600\un{N}$ in all; the centre of gravity is $0.50\un{m}$ from the axle of the wheel, measured horizontally, and the handles $1.30\un{m}$. What vertical force is needed to lift the handles? What force does the wheel support?
>>> soluzione
With the pole on the axle of the wheel: $F\cdot1.30=600\cdot0.50$, so $F\simeq231\un{N}$. The wheel supports $600-231\simeq369\un{N}$. The wheelbarrow is a second-class lever: the force required is smaller than the weight.
:::

::: esercizio Shelf with a tie rod [avanzato]
A homogeneous horizontal shelf, $1.2\un{m}$ long and of mass $4.0\un{kg}$, is hinged to the wall and supported at its free end by a tie rod that forms an angle of $30^\circ$ with the shelf. Calculate the tension of the rod and the components of the force of the hinge.
>>> soluzione
Torques with respect to the hinge: $T\sin30^\circ\cdot1.2=4.0\cdot9.81\cdot0.60$, so $T=39.2\un{N}$. Horizontal equilibrium: the hinge pushes away from the wall with $H=T\cos30^\circ\simeq34.0\un{N}$. Vertical equilibrium: $V=39.2-T\sin30^\circ=39.2-19.6=19.6\un{N}$ upwards. Hinge and rod each take half of the weight, as the symmetry of the homogeneous shelf requires.
:::

## Glossary {#glossario}

- **Torque**: Measure of the rotational effect of a force with respect to a pole.

## Exercises {#esercizi}

The exercises follow those of the course notes. Every solution is hidden until you open it: first try to set up the problem on your own.

### Impulse, collisions and rotation {#impulso-urti-e-rotazione}

::: esercizio Torque [medio]
A force of $50\un{N}$ acts $0.40\un{m}$ from the pivot, forming $30^\circ$ with the arm. Find the magnitude of the torque.

![The component parallel to the arm produces no torque with respect to $O$; what counts is the perpendicular component, with the sign fixed by the sense of rotation.](fig/physics-11-02.svg "291x161")
>>> soluzione
**Formula.**

$$\tau=rF\sin\varphi.$$

**Substitution.**

$$\tau=0.40\cdot50\cdot\sin30^\circ.$$

**Calculation.**

$$\tau=20\cdot0.5=10\un{N\,m}.$$

**Interpretation.**  Only the component of the force perpendicular to the arm produces a torque.
:::

::: esercizio Sign of the torque [base]
A force applied to the right of the pivot and directed upwards tends to produce an anticlockwise rotation. Establish the direction of $\vect\tau$ using the right-hand rule.

![The component parallel to the arm produces no torque with respect to $O$; what counts is the perpendicular component, with the sign fixed by the sense of rotation.](fig/physics-11-03.svg "251x161")
>>> soluzione
**Vectors.**  The arm $\vect r$ points to the right, along $+x$; the force points upwards, along $+y$.

**Vector product.**

$$\vect\tau=\vect r\times\vect F=(+x)\times(+y)=+z.$$

**Right-hand rule.**  Turning the fingers from the right upwards, the thumb points out of the plane.

**Conclusion.**  The torque points out of the page and corresponds to an anticlockwise rotation, positive in the usual convention.
:::

### Cross-topic and modelling problems {#problemi-trasversali-e-di-modellizzazione}

::: esercizio Equilibrium on a seesaw [medio]
A uniform board $4\un{m}$ long and of mass $20\un{kg}$ is supported at its centre. A child of $30\un{kg}$ sits $1.5\un{m}$ to the left of the pivot. At what distance to the right must an adult of $45\un{kg}$ sit for equilibrium?

![Equilibrium depends on the torques with respect to the pivot; the weight of the board gives no torque if it is applied at the pivot.](fig/physics-11-04.svg "226x106")
>>> soluzione
**Choice of the pole.**  We calculate the torques with respect to the central pivot. The reaction of the pivot gives no torque because its arm is zero.

**Weight of the board.**  Since the board is uniform, its weight acts at the centre, right on the pivot. Its torque is zero too.

**Equilibrium of torques.**

$$(30g)(1.5)=(45g)x.$$

Gravity cancels out:

$$x=\frac{30\cdot1.5}{45}=1.0\un{m}.$$

The adult, who is heavier, must sit closer to the pivot to produce the same torque as the child.
:::

::: esercizio Ladder leaning against a smooth wall [avanzato]
A uniform ladder $5.0\un{m}$ long and of mass $20\un{kg}$ forms $60^\circ$ with the floor. A person of mass $60\un{kg}$ is $3.0\un{m}$ from its foot, measured along the ladder. The wall is smooth. Find the reaction of the wall, the normal force of the floor and the minimum coefficient of static friction at the foot.

![Choosing the foot as the pole eliminates the torques of the normal force and of the friction of the floor.](fig/physics-11-05.svg "183x205")
>>> soluzione
**Forces.**  The wall exerts a horizontal normal force $N_w$. The floor exerts a vertical normal force $N_f$ and a horizontal friction force $f_s$.

**Torques with respect to the foot.**  The reaction of the floor does not contribute. Taking anticlockwise as positive:

$$N_wL\sin60^\circ
-(20g)\frac{L}{2}\cos60^\circ
-(60g)(3.0)\cos60^\circ=0.$$

From which

$$N_w=261\un{N}.$$

**Equilibrium of forces.**

$$f_s=N_w=261\un{N},$$

$$N_f=(20+60)g=784.8\un{N}.$$

**Minimum friction.**

$$\mu_{s,min}=\frac{f_s}{N_f}
=\frac{260.5}{784.8}=0.332.$$

With a smaller coefficient static friction could not balance the horizontal push of the wall.
:::

### Summary problems: dynamics {#problemi-di-sintesi-dinamica}

::: esercizio Horizontal beam supported by a cable [base]
A uniform beam $4\un{m}$ long weighs $600\un{N}$ and is hinged at one end. A cable applied at the other end forms $55^\circ$ with the beam. Calculate the tension in equilibrium.
>>> soluzione
**Torques with respect to the hinge.**  The reaction of the hinge produces no torque:

$$TL\sin\theta=W\frac L2.$$

**Tension.**  $T=W/[2\sin\theta]=366\un{N}$.
:::

## Sources {#fonti}

The text, the formulas, the diagrams and the exercises of this chapter come from the course notes, the *Dispensa di fisica* (section 2.20 and materials from sections 2.22, 2.23), which can be read in Italian in the reader of the galaxy. For reading on the site the layout, the colours of the figures, the numbering and the position of some boxes and exercises have changed; the opening section is written for the planet of this unit.

Works cited in the text:

1. E. Mach, *The Science of Mechanics: A Critical and Historical Account of Its Development*, 4th English edition, Open Court, Chicago, 1919; original German edition, 1883.

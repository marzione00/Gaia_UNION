---
unit: physics-07
titolo: Friction and constraints
sottotitolo: Contact forces, equilibrium and connected bodies
volume: Physics volume
fonte: Dispensa di fisica, sections 2.6.5, 2.6.6, 2.8-2.17, 2.21 and materials from sections 2.22, 2.23, 2.24, 2.25
origine: dispensa
---
## Before you start {#apertura}

A crate in the station stays still while the push increases, then at a certain point it begins to slide. To predict that moment we need to understand how static friction adapts to the demand up to a maximum value, and why that maximum value appears only at the threshold of sliding.

The chapter takes up [Newton’s laws](unit:physics-06) and applies them to contact forces: measurement of forces, real friction, drag in a medium and terminal velocity, springs, equilibrium and stability, elasticity of materials, inclined plane, bodies connected by strings and pulleys, circular motion and accelerated frames. The final sections gather the case studies, the worked examples and the annotated list of formulas of dynamics, together with a reflection on the limits of the Newtonian model.

## What it means to measure a force {#s-2-8}

In everyday language the word “force” can indicate effort, sturdiness or intensity. In mechanics it has a more precise meaning: a force represents an interaction capable of modifying the momentum of a system. We never observe an isolated force; we observe effects, deformations or accelerations and we build a measurement consistent with the dynamical model.

A dynamometer, for example, does not directly “see” an abstract force. It measures the deformation of a calibrated elastic element. If Hooke’s law is valid in the working range, the deformation allows us to work back to the force. An electronic scale measures deformations or electrical variations associated with the normal force. An accelerometer measures the proper acceleration produced by the non-gravitational interactions on its own sensitive element. In all these cases the instrument converts a physical effect into a signal.

Newton’s second law also provides an operational definition of inertial mass. If the same resultant acts on two bodies and produces different accelerations, the body with the smaller acceleration has the larger inertial mass. By comparing the ratios

$$\frac{m_1}{m_2}=\frac{a_2}{a_1},$$

we can compare masses without assuming that weight is the fundamental quantity. Weight depends on the local gravitational field; inertial mass describes the response of the body to the resultant.

::: nota Interaction, force and diagram
A force in the free-body diagram must be associated with an agent: Earth, plane, rope, spring, air, magnet or another body. If it is not possible to say who exerts the force, the arrow is suspect. This rule eliminates many invented forces, such as a “force of motion” or a “centripetal force” added on top of the real interactions.
:::

## Contact forces and field forces {#s-2-9}

Interactions are often classified into two groups. **Contact forces** require macroscopic contact: normal reaction, friction, tension transmitted by a rope, thrust of a fluid. **Field forces** also act at a distance: gravitation, electric and magnetic interaction. The distinction is useful for building the diagram, but must not be taken too literally. On the microscopic scale many contact forces, too, derive from electromagnetic interactions between atoms.

The normal reaction is not automatically equal to $mg$. It takes on the value needed to prevent the surfaces from penetrating each other, as long as contact can be maintained. On a horizontal plane with zero vertical acceleration and no other vertical forces, $N=mg$. In an accelerating lift, on an inclined plane or in the presence of an oblique force, the value changes. If the equations require $N<0$, the contact cannot supply that force: the body comes away and the model must be modified by setting $N=0$.

The tension of an ideal rope has the same magnitude all along the rope only if the rope has no mass and the pulleys are ideal. A real rope must accelerate its own mass; a real pulley has inertia and friction. In these cases the tensions on the two sides can be different. The idealisation remains very useful, but it must be declared.

::: esempio The normal does not always coincide with the weight
A suitcase of mass $20\,\mathrm{kg}$ is dragged over a horizontal floor by a force of $80\,\mathrm{N}$ inclined at $30^\circ$ upwards. The vertical acceleration is zero. Along $y$,

$$N+80\sin30^\circ-mg=0.$$

Therefore

$$N=20(9.81)-40=156.2\un{N}.$$

The weight is $196.2\,\mathrm{N}$, but the oblique force supports part of the load and reduces the normal. If friction depends on $N$, the friction force decreases too.
:::

## Static and kinetic friction {#s-2-6-5}

Static friction prevents relative sliding and adapts to the value needed, up to a maximum:

$$|f_s|\le \mu_sN$$

if $f_s$ indicates a component with a sign. If instead the symbol $f_s$ directly indicates the magnitude, we can write $0\le f_s\le\mu_sN$. The sense of static friction opposes the tendency to relative sliding at the contact, and not necessarily the motion of the centre of mass.
The equality $f_s=\mu_sN$ holds only at the threshold of slipping. When the body slides, the simplest model uses

$$f_k=\mu_kN$$

with a sense opposite to the relative velocity of the surfaces.

Friction is not always a force that “hinders the motion of the body”. During walking or the acceleration of a car, the static friction of the ground can be directed forwards.

::: nota Friction coefficients are not universal constants
The values $\mu_s$ and $\mu_k$ depend on materials, state of the surfaces, temperature, contamination and operating conditions. The model proportional to the normal is useful in many introductory problems, but it does not describe with precision tyres, adhesives, lubrication or friction at very low velocities.
:::

## Real friction: model, threshold and limits {#s-2-10}

The elementary model of dry friction distinguishes static and kinetic friction. Static friction adapts to the demand up to a maximum:

$$|f_s|\leq \mu_sN.$$

It is therefore not always true that $f_s=\mu_sN$. If a crate at rest receives a push of $10\,\mathrm{N}$ and the maximum static friction is $40\,\mathrm{N}$, the friction is $10\,\mathrm{N}$ in the opposite sense and the crate stays still. The maximum value appears only at the threshold of slipping.

During sliding we often use

$$f_k=\mu_kN,$$

with a sense opposite to the relative velocity of the surfaces. This model neglects the dependence on velocity, the deformation of the materials, the temperature, the contamination and the history of the contact. In real applications the coefficient $\mu$ is not a universal constant. It depends on the pair of materials and on the conditions.

Friction is not always “a force that slows things down”. It makes it possible to walk, to accelerate a car, to make a wheel roll without slipping and to transmit forces by means of a belt. Its sense must be determined by considering the tendency to relative sliding, whatever the direction of motion of the centre of mass.

::: quotidiano Walking by pushing the ground backwards
During a step the foot pushes the ground backwards. By the third law the ground exerts a forward friction force on the foot. This external force accelerates the body. On ice the maximum static friction may be too small: the foot slides and the same acceleration cannot be obtained.
:::

## Drag in a medium and terminal velocity {#s-2-6-6}

When a body moves with respect to a fluid, the fluid exerts a force that tends to reduce the *relative velocity*. There is no single law of resistance valid in every situation: its form depends on size, geometry, viscosity, density of the fluid and regime of motion. In the viscous limit of low Reynolds number the force is often approximately linear in the relative velocity; for higher velocities and macroscopic bodies a quadratic dependence becomes common. The choice between the two models must be justified by the regime of motion: the mere availability of a formula is not enough.

For small velocities and regular viscous flow we often use

::: legge Linear drag
$$\vect F_D=-b\vect v_{\mathrm{rel}},$$
:::

where $b$ depends on the system. For a sphere of radius $R$ in the Stokes regime, $b=6\pi\eta R$, with $\eta$ the dynamic viscosity.

For bodies that are not too small and for higher velocities the quadratic model is common

::: legge Quadratic drag
$$\vect F_D=-\frac12 C_D\rho A\,v_{\mathrm{rel}}\vect v_{\mathrm{rel}},
\qquad
F_D=\frac12 C_D\rho A v_{\mathrm{rel}}^2,$$
:::

where $\rho$ is the density of the fluid, $A$ the frontal area and $C_D$ a dimensionless coefficient. The coefficient is not universal: it can change with the Reynolds number, the orientation and the roughness.

For a vertical fall, taking downwards as positive, the equation is

$$m\frac{\dd v}{\dd t}=mg-F_D(v).$$

The **terminal velocity** $v_t$ is reached in the model when the resultant vanishes:

::: legge Terminal velocity in the two models, with negligible buoyant force
$$v_t=\frac{mg}{b}\qquad\text{(linear drag)},$$

$$v_t=\sqrt{\frac{2mg}{C_D\rho A}}\qquad\text{(quadratic drag)}.$$
:::

In the linear model, starting from rest,

$$v(t)=v_t\left(1-e^{-t/\tau}\right),
\qquad \tau=\frac{m}{b}.$$

The velocity approaches $v_t$ asymptotically: it does not overshoot it and then come back. In the quadratic model the law in time is different, but the final balance $F_D=mg$ stays the same.

![](fig/physics-07-01.svg "354x193")

::: esempio Parachutist and change in frontal area
In the quadratic model $v_t\propto A^{-1/2}$. If the opening of the parachute multiplies the effective area by $25$, with mass, air density and drag coefficient unchanged, the new terminal velocity is

$$\frac{v_{t,2}}{v_{t,1}}=\sqrt{\frac{A_1}{A_2}}=\frac{1}{5}.$$

The result is a prediction of the model: during the opening the motion is transient and $C_D$ can change together with the geometry.
:::

::: errore Drag depends on the velocity with respect to the fluid
With wind, current or a conveyor belt, the relevant velocity is $\vect v_{\mathrm{body}}-\vect v_{\mathrm{fluid}}$. An object can be at rest with respect to the ground and be subject to a drag force if the fluid flows.
:::

::: sintesi Conceptual check on terminal velocity
1. Is the force of gravity zero at terminal velocity? No: it is balanced by the drag.
2. Does zero acceleration imply zero velocity? No: it implies constant velocity.
3. In the quadratic model, does doubling the mass double $v_t$? No: $v_t$ grows by a factor $\sqrt2$ if the other parameters stay unchanged.
:::

## Drag in a medium: a second look and step-by-step calculation {#s-2-11}

A body moving in air or in a liquid is subject to a resistance force opposite to its velocity relative to the fluid. At low velocities and in particular regimes a linear model is used,

$$\vect F_d=-b\vect v,$$

while in many ordinary motions in air a quadratic model is used,

$$\vect F_d=-\frac12\rho C_dA\,v\vect v.$$

In the second case the magnitude grows as $v^2$. $\rho$ is the density of the fluid, $C_d$ a shape coefficient and $A$ a reference area.

For a vertical fall with quadratic drag, taking downwards as positive,

$$ma=mg-kv^2.$$

At the beginning $v$ is small and the resultant is almost $mg$. As the velocity increases the drag grows and the acceleration decreases. When

$$mg=kv_t^2,$$

the resultant vanishes and the velocity becomes constant:

$$v_t=\sqrt{\frac{mg}{k}}.$$

This is the terminal velocity. Gravity has not stopped acting: the drag balances the weight.

::: approfondimento Fall with drag calculated step by step
Without solving a differential equation, we can update the motion at intervals $\Delta t$:

$$a_k=g-\frac{k}{m}v_k^2,
\qquad
v_{k+1}=v_k+a_k\Delta t.$$

At each step the drag is recalculated using the current velocity. If $v_k$ approaches $v_t$, the calculated acceleration approaches zero. By reducing $\Delta t$ we check the stability of the prediction.
:::

::: approfondimento Case study: Why posture changes the fall
In the quadratic model, $v_t\propto1/\sqrt{C_dA}$. Increasing the exposed area and the drag coefficient reduces the terminal velocity. A skydiver modifies posture to control area and stability; the parachute increases the effective area enormously. Mass counts, but it is only part of the story: two bodies with the same mass can have very different terminal velocities if shape and area change.
:::

## Springs, equilibrium and small oscillations {#s-2-12}

For an ideal spring along its own axis,

$$F_e=-kx,$$

where $x$ is the deformation with respect to the natural length. The minus sign indicates that the elastic force tends to reduce the deformation. The law is an approximation valid within the elastic range and for sufficiently small deformations.

In a vertical spring, the position of static equilibrium is determined by

$$kx_{eq}=mg.$$

If the motion is described by means of the displacement $\xi=x-x_{eq}$ from the loaded equilibrium, the weight and the constant part of the elastic force cancel and the resultant becomes

$$F_{ris}=-k\xi.$$

We must therefore distinguish the deformation with respect to the natural length from the displacement with respect to the equilibrium position.

The second law gives

$$m\frac{\dd^2\xi}{\dd t^2}=-k\xi.$$

With differential and integral calculus this equation leads to a harmonic motion of period

$$T=2\pi\sqrt{\frac{m}{k}}.$$

::: approfondimento Oscillation seen as successive updating
At short intervals we calculate

$$a_k=-\frac{k}{m}\xi_k,$$

then velocity and position are updated. When $\xi_k>0$, the acceleration is negative; when $\xi_k<0$, it is positive. The force continually changes sense and calls the body back towards equilibrium. A simple numerical scheme makes the oscillation visible, even though methods more accurate than elementary Euler are needed to preserve its amplitude well.
:::

## Equilibrium and stability {#s-2-13}

A point particle is in equilibrium when

$$\sum\vect F=\vect0.$$

This implies zero acceleration, and not necessarily zero velocity. A body can be in dynamic equilibrium and move at constant velocity.

In the plane two independent scalar equations are needed. The choice of the axes should simplify the components: on an inclined plane it is often convenient to orient one axis along the plane and the other perpendicular to it.

For extended bodies the equilibrium of the forces is not enough; the equilibrium of the torques is also needed. A leaning ladder can have zero resultant and still rotate if the torques do not balance.

::: quotidiano Hanging a picture with two strings
Two oblique strings support the weight. If the strings become almost horizontal, their vertical components are small and very large tensions are needed to support the same picture. The vector drawing explains why a cable stretched too tightly in the horizontal direction can overload hooks and wall.
:::

### Elasticity: from force to deformation {#elasticita-dalla-forza-alla-deformazione}

The equilibrium of a body does not imply that the body remains geometrically unchanged. Distributed internal forces produce deformations, and the rigid-body model is only an approximation. For a bar loaded along its own axis we define

$$\sigma=\frac{F}{A},\qquad
\varepsilon=\frac{\Delta L}{L}.$$

In the linear elastic regime,

$$\sigma=Y\varepsilon,
\qquad
\Delta L=\frac{FL}{AY},$$

where $Y$ is Young’s modulus.

::: approfondimento Proof: Elastic energy of a linear bar
**Assumptions.** The bar has a constant cross-section, the deformation is small and the material follows the linear law $F=(AY/L)\,\Delta L$.

**Steps.** The work needed to take the deformation from $0$ to $\Delta L$ is

$$U=\int_0^{\Delta L}F(\ell)\,\dd\ell
=\int_0^{\Delta L}\frac{AY}{L}\ell\,\dd\ell
=\frac12\frac{AY}{L}(\Delta L)^2.$$

**Physical meaning.** The bar behaves like an equivalent spring of constant $k_{\mathrm{eq}}=AY/L$. Geometry and material together determine the stiffness.

**Limits of validity.** Beyond the elastic limit, plastic yielding, hysteresis, fracture or time dependence may appear. The linear law must not be extrapolated.
:::

![In the one-dimensional model the deformation is uniform; near constraints and changes of cross-section it may not be.](fig/physics-07-02.svg "464x135")

## Inclined plane {#s-2-14}

The inclined plane does not introduce a new force: it changes the decomposition of the weight with respect to the chosen axes. With a tangential axis and a normal axis,

$$P_{\parallel}=mg\sin\theta,
\qquad
P_{\perp}=mg\cos\theta.$$

If there are no other forces normal to the plane and the body does not come away,

$$N=mg\cos\theta.$$

On a smooth plane the acceleration down the slope is $g\sin\theta$. With kinetic friction and downward motion,

$$a=g(\sin\theta-\mu_k\cos\theta).$$

![](fig/physics-07-03.svg "253x173")

::: quotidiano Ramps and road gradients
A gradient of 10% means a rise in height of about $10\un{m}$ for every $100\un{m}$ horizontally, which is different from an angle of $10^\circ$. The component of the weight along the road grows with the gradient. This is why a vehicle needs more traction uphill and must dissipate more energy downhill.
:::

## Connected bodies and constraints {#s-2-15}

An inextensible string imposes a relation between the displacements of the connected bodies. In the ideal Atwood machine the accelerations have the same magnitude and opposite senses. The equations must be written separately because weights and tensions act on different bodies.

For $m_2>m_1$,

$$a=\frac{m_2-m_1}{m_1+m_2}g,
\qquad
T=m_1(g+a)=m_2(g-a).$$

The system as a whole provides a check: adding the two equations, the internal tensions cancel and the difference of the weights remains as the external driving force.

![](fig/physics-07-04.svg "133x176")

::: nota The constraint is part of the model
An ideal rope does not stretch, an ideal pulley has neither friction nor inertia, an ideal table is rigid. These assumptions transform the real problem into a system that can be solved. When an experimental result differs, we must ask which idealisation has become relevant.
:::

## Dynamics of circular motion {#s-2-16}

A curved trajectory requires a resultant with a component normal to the velocity. For circular motion of radius $r$,

::: legge Radial equation
$$\sum F_{\mathrm{rad}}=m\frac{v^2}{r}.$$
:::

The “centripetal force” is not an extra force to be drawn. It is the name of the role played by the radial resultant. Depending on the problem, this resultant can be produced by tension, friction, normal, weight or by their sum.

On a flat bend static friction can supply the radial force. At the threshold,

$$\frac{mv^2}{r}\le\mu_smg,
\qquad
v\le\sqrt{\mu_sgr}.$$

The mass cancels in the model: on that bend, vehicles of different mass have the same ideal limit if tyres and friction coefficient are equivalent. In reality load distribution, aerodynamics and tyres modify the picture.

::: quotidiano Why velocity counts more than intuition suggests
The radial acceleration grows with $v^2$. Going from $50\un{km/h}$ to $100\un{km/h}$ does more than double the demand for grip: it quadruples it, for the same radius. This dependence is central in road design and in safety on bends.
:::

## Accelerated frames and apparent weight {#s-2-17}

In a lift, taking upwards as positive,

$$N-mg=ma.$$

If the acceleration is upwards, $N>mg$; if it is downwards, $N<mg$. The feeling of “weighing more” or “weighing less” is linked to the contact force, while gravity shows no significant variation.

In a frame whose origin translates with acceleration $\vect a_0$ with respect to an inertial frame, and whose axes do not rotate, we can introduce the apparent force

$$\vect F_{\mathrm{app}}=-m\vect a_0$$

in order to write equations similar to those of an inertial frame. This force does not represent an interaction with a physical agent; it appears because the coordinate system accelerates. If the axes rotate, this expression alone is not enough: centrifugal and Coriolis terms also appear and, when the angular velocity changes, the Euler term.

::: quotidiano Buses, lifts and merry-go-rounds
When a bus sets off, in the frame of the vehicle we seem to be pushed backwards. In the frame of the road, instead, the floor and the seat must accelerate the body forwards. Both descriptions can be used, but they must not be mixed without correctly introducing the apparent forces.
:::

## Where the Newtonian model works and where it must be extended {#s-2-21}

Newtonian mechanics describes with great accuracy everyday objects, machines, structures, vehicles and many astronomical phenomena. It is not, however, the last possible theory. At velocities close to that of light relativity is needed; on atomic scales quantum mechanics is needed; extreme gravitational fields require general relativity. Even in the everyday domain richer models may be needed for fluids, deformable bodies, complex friction and chaotic systems.

These limits do not make the model useless. A road map does not represent every detail of the territory, but it is excellent for finding one’s way. The quality of a model depends on the scale, on the precision required and on the question.

::: metodo Complete strategy for problems
1. Choose the system and the reference frame.
2. Establish whether the frame can be treated as inertial.
3. Draw a free-body diagram for each system needed.
4. Choose axes that follow constraints, planes or the radial direction.
5. Write $\sum F_x=ma_x$ and $\sum F_y=ma_y$ before substituting the numbers.
6. Add relations for constraints, friction, elasticity or kinematics.
7. Check the physical conditions: $N\ge0$, non-negative tensions, static friction within the maximum, senses compatible with the motion.
8. Interpret the result and verify the regime of validity of the model.
:::

## Case studies and experimental activities {#casi}

### Case study: Scale and accelerometer in a lift {#caso-di-studio-bilancia-e-accelerometro-in-ascensore}

A person of mass $70\un{kg}$ is on a scale in a lift. During an upward start the scale shows a normal force of $760\un{N}$; during a phase with downward acceleration it shows $620\un{N}$. With the positive axis upwards,

$$N-mg=ma.$$

In the first case

$$a=\frac{760}{70}-9.81=1.05\un{m/s^2},$$

in the second

$$a=\frac{620}{70}-9.81=-0.95\un{m/s^2}.$$

An ideal accelerometer fixed to the floor measures the proper acceleration associated with the supporting force. Along the vertical its magnitude is therefore close to $N/m$: about $10.86\un{m/s^2}$ in the first case and $8.86\un{m/s^2}$ in the second. The value does not coincide directly with the kinematic acceleration $a$ with respect to the building; the two quantities are linked by $N/m=g+a$ with the convention chosen. An app may also show a “gravity” or “linear acceleration” vector reconstructed by the software, which must be distinguished from the raw signal of the sensor  [1](#fonti).

This case makes clear why the scale does not measure mass directly and why the phrase “the accelerometer measures gravity” is ambiguous. Instrument, reference frame and physical quantity must be specified.

### Case study: Road bend and available grip {#caso-di-studio-curva-stradale-e-aderenza-disponibile}

A flat bend has radius $45\un{m}$. In the elementary model the maximum speed without slipping is

$$v_{max}=\sqrt{\mu_sgr}.$$

With $\mu_s=0.65$ we obtain

$$v_{max}=\sqrt{0.65(9.81)(45)}=16.9\un{m/s}
\simeq61\un{km/h}.$$

With $\mu_s=0.35$ the limit drops to

$$v_{max}=12.4\un{m/s}
\simeq45\un{km/h}.$$

The mass cancels, but this does not mean that all real vehicles have the same limit. The coefficient is not a universal constant; tyres, pressure, temperature, water, load distribution, transverse slope and aerodynamics modify the available force. The formula identifies a fundamental dependence, $v_{max}\propto\sqrt{r}$, and allows an order-of-magnitude check; it does not replace tests, regulations or vehicle control systems.

### Experimental activity: Second law with a cart and a measured force {#attivita-sperimentale-seconda-legge-con-carrello-e-forza-mis}

**Aim.**  to verify the relation between resultant, mass and acceleration, distinguishing the applied force from the other forces present.

**Materials or data.**  low-friction cart, known masses, dynamometer or force sensor and side-view video with a metric scale.

**Procedure.**

1. Measure the total mass of the cart and choose a straight stretch.
2. Apply an approximately constant force and record force and position over time.
3. Estimate the acceleration from the video by means of a quadratic fit or finite differences.
4. Compare $F_{\mathrm{meas}}/m$ with the observed acceleration.
5. Repeat after adding mass, keeping the applied force similar.

**Check and discussion.**  a discrepancy does not refute the second law; it may indicate that the resultant does not coincide with the measured force alone, that friction has been neglected or that the data are noisy. Estimate at least the uncertainty in the mass and in the acceleration.

**Safety.**  use small masses, secure any hanging weights and keep the path of the cart clear.

## Worked examples {#esempi}

::: esempio Vector resultant and subsequent motion
A body of mass $3\un{kg}$ is subject to a constant resultant

$$\vect F=(18\vers i-6\vers j)\,\mathrm{N}.$$

The body starts from rest at the origin. Find acceleration, velocity and position after $4\un{s}$.

From the second law,

$$\vect a=\frac{\vect F}{m}=(6\vers i-2\vers j)\,\mathrm{m/s^2}.$$

Since $\vect v_0=0$,

$$\vect v(4)=\vect a t=(24\vers i-8\vers j)\,\mathrm{m/s}.$$

The position is

$$\vect r(4)=\frac12\vect a t^2=(48\vers i-16\vers j)\,\mathrm{m}.$$

Dynamics provides the acceleration; kinematics completes the description of the motion.
:::

::: esempio Static friction first, kinetic afterwards
A block of mass $8\un{kg}$ is on a horizontal plane with $\mu_s=0.40$ and $\mu_k=0.30$.

With a horizontal force of $25\un{N}$,

$$f_{s,\max}=\mu_smg=0.40(8)(9.81)=31.4\un{N}.$$

Since $25<31.4$, the block stays at rest and the static friction is $25\un{N}$, well below $31.4\un{N}$.

If the force increases to $40\un{N}$, the body slides. The kinetic friction is

$$f_k=0.30(8)(9.81)=23.5\un{N},$$

so

$$a=\frac{40-23.5}{8}=2.06\un{m/s^2}.$$
:::

::: esempio Oblique pull and normal reaction
A block of mass $20\un{kg}$ is dragged over a horizontal plane by a force $100\un{N}$ inclined at $30^\circ$ upwards. The kinetic coefficient is $0.25$. Find the acceleration.

The vertical equilibrium gives

$$N+F\sin30^\circ-mg=0,$$

therefore

$$N=20(9.81)-100\sin30^\circ=146.2\un{N}.$$

The friction is $f_k=0.25N=36.6\un{N}$. Along the horizontal,

$$F\cos30^\circ-f_k=ma,$$

so

$$a=\frac{86.6-36.6}{20}=2.50\un{m/s^2}.$$

The vertical component of the force reduces the normal and therefore the friction too.
:::

::: esempio Descent on an inclined plane with friction
A block of mass $5\un{kg}$ slides down an inclined plane at $25^\circ$ with $\mu_k=0.20$. Determine the acceleration and the normal.

Along the plane,

$$mg\sin25^\circ-f_k=ma,
\qquad f_k=\mu_kN.$$

In the normal direction there is no acceleration:

$$N=mg\cos25^\circ=44.5\un{N}.$$

Therefore

$$a=g(\sin25^\circ-0.20\cos25^\circ)
=2.37\un{m/s^2}.$$

The mass cancels: on an ideal plane with friction proportional to the normal, the acceleration does not depend on the mass.
:::

::: esempio Atwood machine
Two masses $m_1=3\un{kg}$ and $m_2=5\un{kg}$ are connected by an ideal string over an ideal pulley. Determine the acceleration and the tension.

Taking $m_2$ downwards and $m_1$ upwards,

$$\begin{aligned}
T-m_1g&=m_1a,\\
m_2g-T&=m_2a.
\end{aligned}$$

Adding,

$$a=\frac{m_2-m_1}{m_1+m_2}g
=2.45\un{m/s^2}.$$

Then

$$T=m_1(g+a)=36.8\un{N}.$$

The tension lies between the two weights, as it should.
:::

::: esempio Block on the table connected to a hanging mass
A block $m_1=4\un{kg}$ slides on a table with $\mu_k=0.20$ and is connected to a hanging mass $m_2=3\un{kg}$. Calculate the acceleration and the tension.

For the system as a whole, the external force along the motion is

$$m_2g-\mu_km_1g.$$

Hence

$$a=\frac{m_2g-\mu_km_1g}{m_1+m_2}
=3.08\un{m/s^2}.$$

For the block on the table,

$$T-f_k=m_1a,$$

therefore

$$T=m_1a+\mu_km_1g=20.2\un{N}.$$
:::

::: esempio Stacked blocks without slipping
A block of $2\un{kg}$ rests on one of $6\un{kg}$. The floor is smooth and between the blocks $\mu_s=0.30$. A horizontal force of $20\un{N}$ acts on the lower block. Verify whether they move together.

If they do not slip, the common acceleration is

$$a=\frac{20}{2+6}=2.50\un{m/s^2}.$$

The only horizontal force on the upper block is the friction required:

$$f_{s,\mathrm{req}}=m_{sup}a=2(2.50)=5.00\un{N}.$$

The maximum available is

$$f_{s,\max}=\mu_sm_{sup}g=0.30(2)(9.81)=5.89\un{N}.$$

Since $5.00<5.89$, the assumption is valid and the blocks move together.
:::

::: esempio Maximum velocity on a flat bend
A car takes a flat bend of radius $50\un{m}$ with a coefficient of static friction $\mu_s=0.60$. Find the maximum velocity without slipping.

At the threshold, the maximum static friction supplies the whole centripetal resultant:

$$\mu_smg=m\frac{v^2}{r}.$$

The mass cancels:

$$v_{\max}=\sqrt{\mu_sgr}
=\sqrt{0.60(9.81)(50)}
=17.2\un{m/s}$$

that is, about $61.8\un{km/h}$.
:::

## Summary and self-check {#sintesi}

Vectors, kinematics and dynamics form an operational chain: vectors organise directions and components, kinematics describes the motion and dynamics links the acceleration to the interactions. The reasoning can go from the forces to the acceleration and then to the motion, or from the kinematic data to the resultant required.

::: sintesi Conceptual summary
- Forces represent interactions between system and environment.
- The first law defines inertia and inertial frames.
- The second law links the resultant and the change in momentum.
- Third-law pairs act on different bodies.
- The free-body diagram comes before the equations.
- Pressure, buoyancy, continuity and Bernoulli describe different aspects of fluids and require different assumptions.
- The motion of the centre of mass depends on the external resultant; collisions and rockets require a momentum balance on the correct system.
- Impulse and torque describe effects that accumulate over time.
- Every solution must check constraints and the validity of the idealisations.
:::

::: sintesi Self-check
Without consulting the list of formulas, check that you can:

1. choose the system and distinguish internal from external forces;
2. build a free-body diagram without adding a separate “centripetal force”;
3. state the conditions of validity of Hooke’s law, friction and apparent forces;
4. distinguish absolute from gauge pressure and choose between hydrostatics, Archimedes, continuity and Bernoulli;
5. use impulse and momentum, specifying system, mass flows and external impulse;
6. derive the motion of the centre of mass and classify a collision as elastic or inelastic;
7. apply the angular momentum theorem with respect to a fixed inertial pivot;
8. compare a Newtonian prediction with a measurement and discuss the idealisations.
:::

::: sintesi Short test: choosing forces and system
1. A book is at rest on a table. Are weight and normal reaction an action-reaction pair? If not, name the partner of the force exerted by the table on the book.
2. A cart of $2.0\un{kg}$ receives $6.0\un{N}$ to the right and $2.0\un{N}$ to the left. Find the resultant and the acceleration.
3. A block of $2.0\un{kg}$ is at rest on a horizontal plane with $\mu_s=0.40$. It is pulled horizontally with $5.0\un{N}$. What is the static friction force? Assume $g=9.81\un{m/s^2}$ and no other vertical force besides weight and normal.
4. A body travels round a circle of radius $2.0\un{m}$ at constant speed $3.0\un{m/s}$. Is the acceleration zero? Calculate its magnitude and direction.
:::

::: approfondimento Essential answers: dynamics
1. No: they act on the same body. The partner is the force of the book on the table. Go back to *Third law: interactions are mutual*.
2. $F_{\mathrm{tot},x}=4.0\un{N}$ and $a_x=2.0\un{m/s^2}$, to the right. Go back to *Second law*.
3. The threshold is $\mu_smg\simeq7.85\un{N}$. The actual friction is $5.0\un{N}$ in the sense opposite to the pull. Go back to *Static and kinetic friction*: the threshold is not the value taken on in every situation.
4. $a=v^2/r=4.5\un{m/s^2}$ towards the centre. Go back to *Dynamics of circular motion*.
:::

## Annotated list of formulas {#formulario}

The following relations first require the choice of the system and of the reference frame. The equations do not replace the free-body diagram: they show how to translate it into mathematics.

::: legge Newton’s laws
In an inertial frame, for constant mass:

$$\sum\vect F_{ext}=m\vect a.$$

For a particle:

$$\sum\vect F_{ext}=\frac{\dd\vect p}{\dd t},
\qquad
\vect p=m\vect v.$$

For a closed system with fixed membership the total momentum is used instead:

$$\sum\vect F_{ext}=\frac{\dd\vect P}{\dd t},
\qquad
\vect P=\sum_i m_i\vect v_i=M\vect V_{CM}.$$

For an open system the flow of momentum through the chosen boundary must also be included.
Third law:

$$\vect F_{A\to B}=-\vect F_{B\to A}.$$

The two forces of the third law act on different bodies and do not cancel in the diagram of a single body.
:::

::: legge Common forces
Weight near the Earth’s surface:

$$\vect P=m\vect g.$$

Ideal spring, with $x$ measured from the natural length:

$$\vect F_e=-k\vect x,
\qquad
U_e=\frac12kx^2.$$

Elementary dry friction:

$$|f_s|\le\mu_sN,
\qquad
f_k=\mu_kN.$$

Static friction takes on the value needed up to the threshold; it is not always true that $f_s=\mu_sN$. Its sense opposes the tendency to relative sliding, or the relative sliding velocity, at the contact.
:::

::: legge Fluids in equilibrium and in ideal motion
$$p=\frac{F_\perp}{A},
\qquad
p=p_0+\rho gh,
\qquad
F_A=\rho_fV_{\mathrm{sp}}g.$$

Steady regime:

$$\dot m=\rho Av=\text{constant},
\qquad
A_1v_1=A_2v_2\quad\text{if the fluid is incompressible}.$$

Bernoulli, for an ideal, incompressible, steady fluid and along a streamline:

$$p+\frac12\rho v^2+\rho gy=\text{constant}.$$
:::

::: legge Inclined plane
With axes tangential and normal to a plane at angle $\theta$:

$$P_{\parallel}=mg\sin\theta,
\qquad
P_{\perp}=mg\cos\theta.$$

If no other normal forces act and contact is maintained:

$$N=mg\cos\theta.$$

Descent with kinetic friction:

$$a=g(\sin\theta-\mu_k\cos\theta).$$

Sliding threshold for a block initially at rest, without other forces:

$$\tan\theta_c=\mu_s.$$
:::

::: legge Ropes, pulleys and ideal constraints
For an ideal Atwood machine with $m_2>m_1$:

$$a=\frac{m_2-m_1}{m_1+m_2}g,$$

$$T=m_1(g+a)=m_2(g-a).$$

The same tension on the two sides requires a massless rope and a pulley with neither inertia nor friction. With a massive pulley:

$$\sum\tau=I\alpha,
\qquad
\alpha=\frac{a}{R},$$

for a uniform disc $I=\tfrac12MR^2$.
:::

::: legge Circular motion and radial constraint
Along the direction towards the centre:

$$\sum F_{rad}=m\frac{v^2}{r}=m\omega^2r.$$

The centripetal force is not a new interaction: it is the radial resultant of the real forces. Flat bend at the limit of grip:

$$v_{max}=\sqrt{\mu_sgr}.$$

Banked bend without friction, at the design velocity:

$$\tan\theta=\frac{v^2}{rg}.$$

At the top of a loop, contact requires $N\ge0$; at the threshold $N=0$.
:::

::: legge Frame in accelerated translation
If the axes do not rotate and the origin has acceleration $\vect a_0$ with respect to an inertial frame:

$$\sum\vect F_{reali}+\vect F_{app}=m\vect a',
\qquad
\vect F_{app}=-m\vect a_0.$$

In a rotating frame the centrifugal and Coriolis terms are also needed and, if the angular velocity changes, the Euler term.
:::

::: legge Momentum, impulse and collisions
$$\vect p=m\vect v,
\qquad
\vect J=\int_{t_1}^{t_2}\vect F\dd t=\Delta\vect p.$$

From discrete data:

$$\vect J\approx\sum_k\bar{\vect F}_k\Delta t_k.$$

If the external impulse on the system is negligible:

$$\sum\vect p_{prima}=\sum\vect p_{dopo}.$$

Perfectly inelastic one-dimensional collision:

$$v_f=\frac{m_1v_{1i}+m_2v_{2i}}{m_1+m_2}.$$

In elastic collisions the total kinetic energy is also conserved; in inelastic collisions it is not.
For an ideal rocket without external forces:

$$\Delta v=u\ln\!\left(\frac{M_i}{M_f}\right),
\qquad
T=u(-\dot M).$$
:::

::: legge Centre of mass
$$\vect R_{CM}=\frac{1}{M}\sum_i m_i\vect r_i,
\qquad
M=\sum_i m_i.$$

For constant total mass:

$$M\vect a_{CM}=\sum\vect F_{ext}.$$

If the resultant of the external forces is zero, the velocity of the centre of mass stays constant.
:::

::: legge Torque, rotation and angular momentum
$$\vect\tau_O=\vect r\times\vect F,
\qquad
|\tau|=rF\sin\varphi=F d_{\perp}.$$

Equilibrium of a rigid body in the plane:

$$\sum F_x=0,
\qquad
\sum F_y=0,
\qquad
\sum\tau_O=0.$$

Rotation about a fixed axis:

$$\sum\tau=I\alpha.$$

Point particle:

$$\vect L_O=\vect r\times m\vect v.$$

For a pivot $O$ fixed in an inertial frame:

$$\frac{\dd\vect L_O}{\dd t}=\vect\tau_{O,ext}.$$
:::

::: legge Drag in a medium and circular orbit
Idealised models of drag, valid in different regimes and with coefficients determined experimentally:

$$\vect F_d=-b\vect v,
\qquad
\vect F_d=-\frac12\rho C_dA\,v\vect v.$$

Vertical fall with quadratic drag $kv^2$ and negligible buoyancy:

$$v_t=\sqrt{\frac{mg}{k}}.$$

If the buoyant force is not negligible, replace $mg$ with the effective weight $(m-\rho_fV)g$ for a fully immersed body that is descending.
For a body of negligible mass compared with the central mass $M$, in circular orbit and subject only to Newtonian gravity:

$$\frac{GMm}{r^2}=m\frac{v^2}{r},
\qquad
v=\sqrt{\frac{GM}{r}}.$$

If the local magnitude $g(r)$ of the central field is known, $v=\sqrt{g(r)r}$. The formula does not directly describe elliptical orbits, propulsion or perturbations by other bodies.
:::

::: metodo Compulsory physical checks
1. The normal cannot become negative: if the calculation gives $N<0$, contact has already been lost.
2. An ideal rope can pull and cannot push: a negative tension signals an invalid constraint assumption or a wrong initial sense.
3. The static friction calculated must satisfy $|f_s|\le\mu_sN$.
4. Conservation of momentum requires a negligible external impulse on the chosen system.
5. Conservation of mechanical energy requires that the work of the non-conservative forces be zero or be included in the balance.
6. In circular problems the positive radial sense must always be declared before writing the equation.
:::

## Glossary {#glossario}

- **Proper acceleration**: Quantity detected by an ideal accelerometer fixed to the body; in ideal free fall it is zero.
- **Equilibrium**: Condition of zero resultant of the external forces; for a point particle it implies zero acceleration, and not necessarily zero velocity.
- **Apparent force**: Term introduced in a non-inertial frame in order to write equations similar to those of an inertial frame.
- **Mass**: Measure of inertia in the Newtonian model; it does not coincide with weight.
- **Model**: Selective representation of a phenomenon, valid within stated assumptions and precision.
- **Inertial frame**: Frame in which an isolated body keeps a constant velocity.
- **Resultant**: Vector sum of all the external forces applied to the chosen system.

## Exercises {#esercizi}

The exercises follow those of the course book. Every solution is hidden until you open it: first try to set up the problem on your own.

### Equilibrium, elasticity and friction {#equilibrio-elasticita-e-attrito}

::: esercizio Equilibrium along a line [medio]
Forces of $40\un{N}$ to the right and $15\un{N}$ to the left are acting. Determine the third force needed for equilibrium.

![The third force is shown as an unknown: at equilibrium it must cancel the resultant of the two known forces.](fig/physics-07-05.svg "301x77")
>>> soluzione
**Axis.**  Positive to the right.

**Sum of the known forces.**

$$F_{note}=40-15=25\un{N}$$

to the right.

**Equilibrium.**  To have $\sum F_x=0$ we need

$$25+F_3=0\Rightarrow F_3=-25\un{N}.$$

**Conclusion.**  The third force must have magnitude $25\un{N}$ and be directed to the left.
:::

::: esercizio Hanging body at rest [base]
A mass of $7\un{kg}$ hangs from a vertical string and is at rest. Find the tension.

![Vertical forces on a hanging body.](fig/physics-07-06.svg "111x167")
>>> soluzione
**Forces.**  The body is subject to the tension upwards and to its weight downwards.

**Equilibrium.**

$$T-mg=0\Rightarrow T=mg.$$

**Calculation.**

$$T=7\cdot9.81=68.7\un{N}.$$

The tension equals the weight only because the acceleration is zero.
:::

::: esercizio Two symmetrical ropes [medio]
A weight of $600\un{N}$ is supported by two identical ropes, each at $40^\circ$ above the horizontal. Calculate the tension in each rope.

![Equilibrium of a knot supported by two cables.](fig/physics-07-07.svg "188x191")
>>> soluzione
**Symmetry.**  The horizontal components of the two tensions cancel; the vertical components add up.

**Vertical equilibrium.**

$$2T\sin40^\circ=600.$$

**Tension.**

$$T=\frac{600}{2\sin40^\circ}=467\un{N}.$$

**Check.**  Each rope supplies about $300$ N vertically; together they support the weight of $600$ N.
:::

::: esercizio Knot with a horizontal and an oblique rope [base]
A weight of $300\un{N}$ is supported by a knot connected to a horizontal rope and to a rope inclined at $55^\circ$ above the horizontal. Find both tensions.

![Equilibrium of a knot supported by two cables.](fig/physics-07-08.svg "188x191")
>>> soluzione
**Oblique rope.**  Only the rope at $55^\circ$ has a vertical component:

$$T_o\sin55^\circ=300\Rightarrow T_o=\frac{300}{\sin55^\circ}=366\un{N}.$$

**Horizontal rope.**  The horizontal components must cancel:

$$T_h=T_o\cos55^\circ=366\cos55^\circ=210\un{N}.$$

**Check.**  $366\sin55^\circ\simeq300$ N and $366\cos55^\circ\simeq210$ N.
:::

::: esercizio Spring constant [medio]
A force of $30\un{N}$ stretches a spring by $0.12\un{m}$. Determine $k$.

![The spring reacts in the sense opposite to the deformation.](fig/physics-07-09.svg "292x51")
>>> soluzione
**Hooke’s law in magnitude.**

$$F=kx.$$

**Isolating $k$.**

$$k=\frac{F}{x}=\frac{30}{0.12}=250\un{N/m}.$$

**Interpretation.**  In the range where the response is linear, $k=250\un{N/m}$ is the slope of the force-extension relation. A single measurement at $0.12\un{m}$ does not allow us to conclude that the spring would really withstand an extension of one metre: much larger deformations require an experimental check of the elastic limit.
:::

::: esercizio Vertical spring in equilibrium [base]
A mass of $2.5\un{kg}$ hangs from a spring with $k=200\un{N/m}$. Find the equilibrium extension.

![At vertical equilibrium the elastic force balances the weight.](fig/physics-07-10.svg "129x186")
>>> soluzione
**Equilibrium.**  The upward elastic force equals the weight:

$$kx=mg.$$

**Extension.**

$$x=\frac{mg}{k}=\frac{2.5\cdot9.81}{200}=0.123\un{m}.$$

**Conclusion.**  The equilibrium extension is about $12.3\un{cm}$.
:::

::: esercizio Adaptive static friction [medio]
A block of $10\un{kg}$ has $\mu_s=0.45$ and is pushed horizontally with $35\un{N}$. Establish whether it moves and determine the friction.

![The diagram contains only the forces exerted by the environment on the chosen body; velocity and acceleration are not forces.](fig/physics-07-11.svg "259x197")
>>> soluzione
**Normal.**  There are no other vertical forces, so

$$N=mg=10\cdot9.81=98.1\un{N}.$$

**Maximum static friction.**

$$f_{s,max}=\mu_sN=0.45\cdot98.1=44.1\un{N}.$$

**Comparison.**  The force needed to keep the block still is $35$ N, less than $44.1$ N.

**Conclusion.**  The block does not move and static friction takes on the value needed, $f_s=35\un{N}$, opposite to the push. It does not automatically follow that $f_s=\mu_sN$.
:::

::: esercizio Critical value at the threshold of motion [avanzato]
For the same block as in the previous exercise, determine the critical value of the horizontal force at the limit of static equilibrium and specify the condition for motion actually to start.

![The diagram contains only the forces exerted by the environment on the chosen body; velocity and acceleration are not forces.](fig/physics-07-12.svg "292x197")
>>> soluzione
**Normal.**

$$N=mg=98.1\un{N}.$$

**Limiting equilibrium.**  As long as the block stays at rest, static friction adapts to the applied force. The maximum magnitude available is

$$f_{s,max}=\mu_sN.$$

At the limit of static equilibrium,

$$F_{crit}=f_{s,max}=\mu_sN.$$

**Calculation.**

$$F_{crit}=0.45\cdot98.1=44.1\un{N}.$$

**Interpretation.**  The equality describes the ideal threshold. A smaller force can be balanced by static friction; in the model, sliding is started by a force only just greater than $F_{crit}$.
:::

::: esercizio Horizontal kinetic friction [avanzato]
A block of $10\un{kg}$ with $\mu_k=0.30$ is pulled horizontally by $50\un{N}$. Calculate the acceleration.

![The diagram contains only the forces exerted by the environment on the chosen body; velocity and acceleration are not forces.](fig/physics-07-13.svg "260x197")
>>> soluzione
**Normal.**

$$N=mg=10\cdot9.81=98.1\un{N}.$$

**Kinetic friction.**

$$f_k=\mu_kN=0.30\cdot98.1=29.4\un{N}.$$

**Horizontal resultant.**

$$F_{ris}=50-29.4=20.6\un{N}.$$

**Acceleration.**

$$a=\frac{20.6}{10}=2.06\un{m/s^2}.$$
:::

::: esercizio Force inclined upwards [avanzato]
A block of $15\un{kg}$ is pulled by $80\un{N}$ at $25^\circ$ above the horizontal; $\mu_k=0.20$. Find the normal, the friction and the acceleration.

![In the upward pull the component $F_y$ reduces the normal; the component $F_x$ competes with friction.](fig/physics-07-14.svg "257x194")
>>> soluzione
**Components of the force.**

$$F_x=80\cos25^\circ=72.5\un{N},\qquad
F_y=80\sin25^\circ=33.8\un{N}.$$

**Vertical equilibrium.**  The block does not accelerate vertically:

$$N+F_y-mg=0\Rightarrow N=15\cdot9.81-33.8=113.3\un{N}.$$

**Friction.**

$$f_k=0.20N=22.7\un{N}.$$

**Horizontal acceleration.**

$$a=\frac{F_x-f_k}{m}=\frac{72.5-22.7}{15}=3.32\un{m/s^2}.$$
:::

::: esercizio Oblique push downwards [avanzato]
Repeat the previous problem when the force is inclined at $25^\circ$ downwards. Compare the result with the upward pull.

![In the downward push the vertical component increases the normal and therefore the magnitude of the kinetic friction.](fig/physics-07-15.svg "264x194")
>>> soluzione
**Components.**  The vertical component is now downwards:

$$F_x=80\cos25^\circ=72.5\ \mathrm{N},\qquad |F_y|=80\sin25^\circ=33.8\ \mathrm{N}.$$

**Normal.**

$$N=mg+|F_y|=147.2+33.8=181.0\un{N}.$$

**Friction.**

$$f_k=0.20N=36.2\un{N}.$$

**Acceleration.**

$$a=\frac{72.5-36.2}{15}=2.42\un{m/s^2}.$$

The downward push increases the normal, so it increases the friction and reduces the acceleration compared with the upward pull.
:::

::: esercizio Stopping by friction alone [medio]
A block slides at $12\un{m/s}$ on a horizontal plane with $\mu_k=0.40$. Calculate the acceleration and the stopping distance.

![The free-body diagram contains only the forces; the initial velocity is indicated separately in dashed style.](fig/physics-07-16.svg "249x190")
>>> soluzione
**Acceleration.**  On a horizontal plane $N=mg$, so

$$f_k=\mu_kmg,\qquad a=-\frac{f_k}{m}=-\mu_kg=-0.40\cdot9.81=-3.92\un{m/s^2}.$$

**Stopping distance.**  With $v_f=0$:

$$0=v_0^2+2as\Rightarrow s=-\frac{v_0^2}{2a}.$$

$$s=\frac{12^2}{2(3.924)}=18.35\un{m}.$$

**Remark.**  The mass cancels: in the ideal model the distance depends on $v_0$, $\mu_k$ and $g$.
:::

### Inclined planes and constraints {#piani-inclinati-e-vincoli}

::: esercizio Smooth inclined plane [medio]
A block of $4\un{kg}$ slides down a smooth plane at $30^\circ$. Calculate the acceleration and the normal.

![Axes parallel and perpendicular to the inclined plane.](fig/physics-07-17.svg "253x187")
>>> soluzione
**Components of the weight.**

$$P_{\parallel}=mg\sin30^\circ,\qquad P_{\perp}=mg\cos30^\circ.$$

**Acceleration along the plane.**

$$ma=mg\sin30^\circ\Rightarrow a=g\sin30^\circ=4.91\un{m/s^2}.$$

**Normal.**

$$N=mg\cos30^\circ=4\cdot9.81\cdot0.866=34.0\un{N}.$$

The mass cancels in the acceleration, but not in the normal.
:::

::: esercizio Inclined plane with friction [avanzato]
A block descends a plane at $35^\circ$ with $\mu_k=0.25$. Calculate the acceleration.

![Axes parallel and perpendicular to the inclined plane.](fig/physics-07-18.svg "253x187")
>>> soluzione
**Normal.**

$$N=mg\cos35^\circ.$$

**Friction during the descent.**

$$f_k=\mu_kN=0.25mg\cos35^\circ$$

and it is directed up the plane.

**Second law along the plane.**

$$ma=mg\sin35^\circ-0.25mg\cos35^\circ.$$

**Acceleration.**

$$a=g(\sin35^\circ-0.25\cos35^\circ)=3.62\un{m/s^2}.$$
:::

::: esercizio Critical angle [medio]
A block begins to slide when the inclination reaches the value corresponding to $\mu_s=0.50$. Determine the critical angle.

![Axes parallel and perpendicular to the inclined plane.](fig/physics-07-19.svg "255x187")
>>> soluzione
**Condition at the threshold.**  The block is about to slide, so

$$mg\sin\theta_c=f_{s,max}=\mu_sN.$$

**Normal.**

$$N=mg\cos\theta_c.$$

**Simplification.**

$$mg\sin\theta_c=\mu_smg\cos\theta_c
\Rightarrow \tan\theta_c=\mu_s.$$

**Angle.**

$$\theta_c=\arctan(0.50)=26.6^\circ.$$
:::

::: esercizio Horizontal force on an inclined plane [medio]
A mass of $5\un{kg}$ is in equilibrium on a smooth plane at $30^\circ$ thanks to a horizontal force. Find the force and the normal.

![The applied force is horizontal. Its component along the plane is $F\cos30^\circ$; the normal component modifies the reaction of the constraint.](fig/physics-07-20.svg "329x216")
>>> soluzione
**Component along the plane.**  The horizontal force forms $30^\circ$ with the plane, so its upward component is $F\cos30^\circ$.

**Equilibrium along the plane.**

$$F\cos30^\circ-mg\sin30^\circ=0.$$

$$F=mg\tan30^\circ=5\cdot9.81\cdot0.577=28.3\un{N}.$$

**Normal equilibrium.**  The horizontal force also pushes into the plane:

$$N=mg\cos30^\circ+F\sin30^\circ.$$

$$N=42.48+14.16=56.6\un{N}.$$
:::

### Connected bodies and tensions {#corpi-collegati-e-tensioni}

::: esercizio Atwood with different masses [medio]
An Atwood machine has masses $2\un{kg}$ and $6\un{kg}$. Calculate the acceleration and the tension.

![Ideal Atwood machine: accelerations of the same magnitude.](fig/physics-07-21.svg "133x176")
>>> soluzione
**Senses.**  The 6 kg mass descends; the 2 kg one rises with the same magnitude $a$.

**Equations.**

$$T-m_1g=m_1a,\qquad m_2g-T=m_2a.$$

**Sum.**

$$(m_2-m_1)g=(m_1+m_2)a
\Rightarrow a=\frac{6-2}{6+2}g=4.91\un{m/s^2}.$$

**Tension.**

$$T=m_1(g+a)=2(9.81+4.905)=29.4\un{N}.$$
:::

::: esercizio Unknown mass in an Atwood machine [medio]
In an Atwood machine the light mass is $3\un{kg}$ and the measured acceleration is $2.0\un{m/s^2}$. Determine the heavy mass and the tension.

![Ideal Atwood machine: accelerations of the same magnitude.](fig/physics-07-22.svg "133x176")
>>> soluzione
**Equation of the light mass.**  It rises with $a=2.0$ m/s$^2$:

$$T-m_1g=m_1a\Rightarrow T=m_1(g+a)=3(9.81+2.0)=35.4\un{N}.$$

**Equation of the heavy mass.**

$$m_2g-T=m_2a\Rightarrow m_2(g-a)=T.$$

**Mass.**

$$m_2=\frac{T}{g-a}=\frac{35.43}{7.81}=4.54\un{kg}.$$

The value is greater than 3 kg, consistently with the sense of the acceleration.
:::

::: esercizio Smooth table and hanging mass [avanzato]
A mass of $5\un{kg}$ on a smooth table is connected to a hanging mass of $2\un{kg}$. Find the acceleration and the tension.

![Block on the table connected to a hanging mass.](fig/physics-07-23.svg "268x163")
>>> soluzione
**Equations.**  For the block on the table $T=m_1a$. For the hanging mass, taking downwards as positive,

$$m_2g-T=m_2a.$$

**System as a whole.**  Substituting $T=m_1a$:

$$m_2g=(m_1+m_2)a.$$

**Acceleration.**

$$a=\frac{m_2g}{m_1+m_2}=\frac{2\cdot9.81}{5+2}=2.80\un{m/s^2}.$$

**Tension.**

$$T=m_1a=5\cdot2.80=14.0\un{N}.$$
:::

::: esercizio Table with friction and hanging mass [avanzato]
In the previous problem the kinetic coefficient on the table is $0.20$. Find the acceleration and the tension.

![Block on a rough plane connected to a hanging mass.](fig/physics-07-24.svg "268x178")
>>> soluzione
**Friction on the block.**

$$f_k=\mu_km_1g=0.20\cdot5\cdot9.81=9.81\un{N}.$$

**Equations.**

$$T-f_k=m_1a,\qquad m_2g-T=m_2a.$$

**Sum for the system.**

$$m_2g-f_k=(m_1+m_2)a.$$

$$a=\frac{19.62-9.81}{7}=1.40\un{m/s^2}.$$

**Tension.**

$$T=m_2(g-a)=2(9.81-1.40)=16.8\un{N}.$$
:::

::: esercizio Two blocks in contact [medio]
Two blocks of $3\un{kg}$ and $5\un{kg}$ are in contact on a smooth plane. A force of $32\un{N}$ pushes the $3\un{kg}$ block. Find the acceleration and the contact force.

![System of blocks: distinguish external from internal forces.](fig/physics-07-25.svg "263x79")
>>> soluzione
**System as a whole.**  The external force accelerates the total mass $3+5=8$ kg:

$$a=\frac{32}{8}=4.0\un{m/s^2}.$$

**Contact force.**  We isolate the 5 kg block. The only horizontal force on it is the contact force $C$:

$$C=m_2a=5\cdot4=20\un{N}.$$

**Check on the 3 kg block.**

$$32-C=3a\Rightarrow 32-20=12=3\cdot4.$$

The equations are consistent.
:::

::: esercizio Identifying the block that is pushed directly [avanzato]
Two blocks of $3\un{kg}$ and $5\un{kg}$ are in contact on a smooth plane and accelerate together with magnitude $4.0\un{m/s^2}$. A sensor between the blocks measures a contact force of $12\un{N}$. Establish which block receives the external force directly and calculate its magnitude.

![The force is applied to the block on the right; the system accelerates to the left.](fig/physics-07-26.svg "259x79")
>>> soluzione
**Reading the sensor.**  The contact force is

$$C=12\un{N}=3\cdot4\,\mathrm{N}.$$

It is therefore exactly the force needed to accelerate the $3\un{kg}$ block.

**Deduction.**  For the $3\un{kg}$ block the contact force is the only horizontal force. As a consequence the external force must act directly on the $5\un{kg}$ block, pushing it towards the lighter block.

**External force.**  Considering the two blocks as a single system:

$$F=(3+5)\cdot4=32\un{N}.$$

**Check on the $5$ kg block.**  The resultant on it is

$$F-C=32-12=20\un{N}=5\cdot4\,\mathrm{N}.$$

The internal measurement therefore allows us to reconstruct both the point of application and the value of the external force.
:::

::: esercizio External force reconstructed from an accelerometer [avanzato]
Two carts of mass $4\un{kg}$ and $6\un{kg}$ are connected by a light string on a smooth plane. An accelerometer on the $4\un{kg}$ cart, with its sensitive axis horizontal and its positive sense in the direction of motion, returns $+5.0\un{m/s^2}$. The external force is applied to the $6\un{kg}$ cart. Determine the tension and the external force.

![The external force pulls the block on the right; the string transmits the tension.](fig/physics-07-27.svg "259x51")
>>> soluzione
**Constraint of the string.**  The two carts have accelerations of the same magnitude, so the reading $a=5.0\un{m/s^2}$ holds for both.

**Tension.**  On the $4\un{kg}$ cart the only horizontal force is the tension:

$$T=m_1a=4\cdot5=20\un{N}.$$

**External force.**  On the $6\un{kg}$ cart:

$$F-T=m_2a.$$

Therefore

$$F=T+m_2a=20+6\cdot5=50\un{N}.$$

**Check on the system.**  The external force must accelerate the total mass:

$$F=(4+6)5=50\un{N},$$

in agreement with the result obtained by isolating the two carts.
:::

::: esercizio Three blocks and two tensions [medio]
Three blocks of mass $2$, $3$ and $5\un{kg}$ are lined up and connected by strings on a smooth plane. A force of $50\un{N}$ pulls the $5\un{kg}$ block. Calculate the acceleration and the two tensions.

![Three connected masses: each string has its own tension.](fig/physics-07-28.svg "279x55")
>>> soluzione
**Common acceleration.**

$$a=\frac{50}{2+3+5}=5.0\un{m/s^2}.$$

**Tension between 2 and 3 kg.**  We isolate the 2 kg block:

$$T_1=2a=10\un{N}.$$

**Tension between 3 and 5 kg.**  We consider the 2 and 3 kg blocks together, total mass 5 kg:

$$T_2=(2+3)a=5\cdot5=25\un{N}.$$

**Check.**  On the 5 kg block: $50-T_2=25$ N, equal to $5a$.
:::

::: esercizio Maximum tension of the string [base]
Two blocks of $3\un{kg}$ and $5\un{kg}$ are connected on a smooth plane. The external force pulls the $3\un{kg}$ block in the direction that puts the string under tension; the string withstands at most $80\un{N}$. Find the maximum acceleration and the maximum applied force.

![The force acts on the block on the left; the tension accelerates the block on the right.](fig/physics-07-29.svg "259x53")
>>> soluzione
**Constraint of the string.**  The maximum tension is $T_{max}=80$ N.

**5 kg block.**  The tension is the only horizontal force on this block:

$$T_{max}=m_2a_{max}\Rightarrow a_{max}=\frac{80}{5}=16\un{m/s^2}.$$

**Maximum external force.**  The force accelerates the whole system of mass 8 kg:

$$F_{max}=(3+5)a_{max}=8\cdot16=128\un{N}.$$

Above this value the string would exceed the stated limit.
:::

::: esercizio Maximum force without slipping [medio]
A block of $2\un{kg}$ is on top of one of $6\un{kg}$, the floor is smooth and $\mu_s=0.30$. The force acts on the lower block. Find the maximum force that keeps the blocks together.

![Static friction must accelerate the upper block without letting it slip.](fig/physics-07-30.svg "250x105")
>>> soluzione
**Force needed on the upper block.**  The only horizontal force that accelerates the 2 kg block is static friction:

$$f_s=m_{sup}a.$$

**Static limit.**

$$f_s\le\mu_sm_{sup}g\Rightarrow a\le\mu_sg=0.30\cdot9.81=2.94\un{m/s^2}.$$

**Force on the system.**  The two blocks move together, total mass 8 kg:

$$F_{max}=8a_{max}=8\cdot2.943=23.5\un{N}.$$

A larger force would require a friction greater than the maximum available.
:::

### Cross-topic and modelling problems {#problemi-trasversali-e-di-modellizzazione}

::: esercizio Calibration of a force sensor [avanzato]
A sensor returns the reading $R$ as a function of the real weight $P$ according to a linear law $R=aP+b$. With no load it reads $0.30\un{N}$; with a standard mass of $1.00\un{kg}$ it reads $10.10\un{N}$. Determine $a$ and $b$. Which mass corresponds to a reading of $5.20\un{N}$?

![Calibration separates the sensitivity of the sensor from the offset with no load.](fig/physics-07-31.svg "359x264")
>>> soluzione
**Offset.**  With zero weight,

$$R(0)=b=0.30\un{N}.$$

**Sensitivity.**  The standard mass has weight

$$P_c=mg=1.00\cdot9.81=9.81\un{N}.$$

Therefore

$$a=\frac{10.10-0.30}{9.81}=0.99898\simeq0.999.$$

**Unknown weight.**  From the reading $R=5.20$ N:

$$P=\frac{R-b}{a}=\frac{5.20-0.30}{0.99898}=4.905\un{N}.$$

**Mass.**

$$m=\frac{P}{g}=\frac{4.905}{9.81}=0.500\un{kg}.$$

Subtracting the offset before dividing by the sensitivity is essential: treating the reading directly as a weight would produce a systematic error.
:::

::: esercizio Mass and terminal velocity with quadratic drag [avanzato]
A sphere of mass $0.080\un{kg}$ falls in air and reaches the terminal velocity $20\un{m/s}$. The magnitude of the drag is $D=kv^2$. Determine $k$. A second, geometrically identical sphere, for which the same $k$ is assumed, has mass $0.180\un{kg}$: which terminal velocity does it reach?

![At terminal velocity the quadratic drag exactly balances the weight.](fig/physics-07-32.svg "265x196")
>>> soluzione
**Terminal condition.**  At terminal velocity the acceleration is zero, so weight and drag have the same magnitude:

$$mg=kv_t^2.$$

**Coefficient of the first sphere.**

$$k=\frac{mg}{v_t^2}
=\frac{0.080\cdot9.81}{20^2}
=1.962\times10^{-3}\un{kg/m}.$$

**Second sphere.**

$$v_{t,2}=\sqrt{\frac{m_2g}{k}}
=\sqrt{\frac{0.180\cdot9.81}{1.962\times10^{-3}}}
=30.0\un{m/s}.$$

**Dependence on the mass.**  For the same shape and aerodynamic coefficient, a larger mass requires a higher velocity for the quadratic drag to be able to balance the weight.
:::

::: esercizio Skydiver before terminal velocity [avanzato]
A skydiver of mass $80\un{kg}$ is descending. At a certain instant the air resistance is $500\un{N}$ upwards. Determine the resultant and the acceleration. Establish whether the speed is increasing or decreasing.

![The drag can be directed upwards while velocity and acceleration are still downwards.](fig/physics-07-33.svg "161x208")
>>> soluzione
**Weight.**

$$P=mg=80\cdot9.81=784.8\un{N}$$

downwards.

**Resultant.**  Taking downwards as positive:

$$F_{ris}=784.8-500=284.8\un{N}.$$

**Acceleration.**

$$a=\frac{F_{ris}}{m}=\frac{284.8}{80}=3.56\un{m/s^2}$$

downwards.

**Speed.**  Velocity and acceleration are both downwards, so the speed is increasing. The drag is already large, but it has not yet reached the value of the weight. When $D=mg$, the acceleration becomes zero and the velocity settles.
:::

::: esercizio Coin on a rotating platform [avanzato]
A coin lies $0.25\un{m}$ from the axis of a horizontal platform. The coefficient of static friction is $\mu_s=0.40$. Determine the maximum angular velocity before the coin begins to slip and convert it into revolutions per minute.

![Static friction supplies the centripetal force until it reaches its own maximum value.](fig/physics-07-34.svg "226x123")
>>> soluzione
**Centripetal force.**  The only horizontal force is static friction:

$$f_s=m\omega^2r.$$

**Limiting condition.**

$$f_{s,max}=\mu_sN=\mu_smg.$$

At the threshold:

$$m\omega^2r=\mu_smg.$$

The mass cancels and

$$\omega_{max}=\sqrt{\frac{\mu_sg}{r}}
=\sqrt{\frac{0.40\cdot9.81}{0.25}}
=3.96\un{rad/s}.$$

**Revolutions per minute.**

$$n=\frac{\omega}{2\pi}\,60
=\frac{3.96}{2\pi}\,60
=37.8\ \text{rpm}.$$

The maximum rotation frequency is therefore about $38$ revolutions per minute. Static friction is not necessarily at its maximum at lower velocities: it takes on the value required by the circular motion, up to the threshold.
:::

### Summary problems: dynamics {#problemi-di-sintesi-dinamica}

::: esercizio Crate dragged with friction [base]
A crate of $12\un{kg}$ is dragged horizontally by $55\un{N}$ over a plane with $\mu_k=0.22$. Calculate the acceleration.
>>> soluzione
**Vertical forces.**  $N=mg$.

**Friction.**  $f_k=\mu_kN=25.9\un{N}$.

**Second law.**  $a=(F-f_k)/m=2.43\un{m/s^2}$.
:::

::: esercizio Lift with assigned acceleration [base]
A person of $70\un{kg}$ is in a lift. Calculate the reading of the scale when the acceleration is $1.8\un{m/s^2}$ upwards and when it is downwards.
>>> soluzione
**Upwards.**  $N-mg=ma$, so $N=813\un{N}$.

**Downwards.**  $N-mg=-ma$, so $N=561\un{N}$. The scale measures the normal, and not $mg$ directly.
:::

::: esercizio Ideal Atwood machine [base]
Two masses $4\un{kg}$ and $7\un{kg}$ are connected by an ideal rope over an ideal pulley. Calculate the acceleration and the tension.
>>> soluzione
**System.**  $a=(m_2-m_1)g/(m_1+m_2)=2.68\un{m/s^2}$ downwards for $m_2$.

**Tension.**  For $m_1$, $T-m_1g=m_1a$, so $T=49.9\un{N}$.
:::

::: esercizio Block on a rough inclined plane [base]
A block slides down an inclined plane at $28^\circ$ with kinetic coefficient $\mu_k=0.18$. Calculate the acceleration along the plane.
>>> soluzione
**Components.**  $mg\sin\theta$ points down the plane, $f_k=\mu_kmg\cos\theta$ up the plane.

$$a=g(\sin\theta-\mu_k\cos\theta)=3.05\un{m/s^2}.$$
:::

::: esercizio Design velocity of a banked bend [base]
A bend of radius $60\un{m}$ must be taken at $20\un{m/s}$ without relying on lateral friction. Calculate the banking angle.
>>> soluzione
**Components of the normal.**  $N\cos\theta=mg$ and $N\sin\theta=mv^2/r$.

**Ratio.**  $\tan\theta=v^2/(rg)$, so $\theta=34.2^\circ$.
:::

::: esercizio Terminal velocity with linear drag [base]
A particle of mass $0.05\un{kg}$ falls in a fluid with resistive force $F_d=\beta v$, where $\beta=0.012\un{kg/s}$. Calculate the terminal velocity and the time constant.
>>> soluzione
**Dynamic equilibrium.**  $mg=\beta v_t$, so $v_t=40.9\un{m/s}$.

**Transient.**  $\tau=m/\beta=4.17\un{s}$.
:::

::: esercizio Terminal velocity with quadratic drag [base]
An object of mass $0.08\un{kg}$ is subject to $F_d=bv^2$ with $b=0.025\un{kg/m}$. Calculate the terminal velocity.
>>> soluzione
**Balance at the limit.**  $mg=bv_t^2$.

$$v_t=\sqrt{\frac{mg}{b}}=5.60\un{m/s}.$$

The model assumes a regime in which quadratic drag dominates.
:::

::: esercizio Extension of a steel bar [base]
A bar of length $2\un{m}$, area $0.004\un{m^2}$ and Young’s modulus $Y=2.0\times10^{11}\un{Pa}$ is subjected to $25000.0\un{N}$. Calculate the extension in the elastic regime.
>>> soluzione
**Elastic law.**  $\Delta L=FL/(AY)$.

$$\Delta L=6.25\times10^{-5}\un{m}=0.0625\un{mm}.$$
:::

::: esercizio Pendulum in an accelerating train [base]
A small pendulum hanging in a train that accelerates horizontally at $2.4\un{m/s^2}$ reaches a constant inclined position. Calculate the angle with respect to the vertical.
>>> soluzione
**Effective field.**  In the frame of the train $mg$ acts downwards and the inertial force $ma$ acts opposite to the acceleration.

**Geometry.**  $\tan\theta=a/g$, so $\theta=13.7^\circ$.
:::

## Sources {#fonti}

The text, the formulas, the diagrams and the exercises of this chapter come from the course book, the *Dispensa di fisica* (sections 2.6.5, 2.6.6, 2.8-2.17, 2.21 and materials from sections 2.22, 2.23, 2.24, 2.25), which can be read in Italian in the reader of the galaxy. For reading on the site the layout, the colours of the figures, the numbering and the position of some boxes and exercises have changed; the opening section is written for the planet of this unit.

Works cited in the text:

1. Android Developers, *Motion sensors*, official documentation, [https://developer.android.com/develop/sensors-and-location/sensors/sensors_motion](https://developer.android.com/develop/sensors-and-location/sensors/sensors_motion) (accessed 11 July 2026).

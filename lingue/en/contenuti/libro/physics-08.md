---
unit: physics-08
titolo: Work and energy
sottotitolo: Work, kinetic energy, potential energy and power
volume: Physics volume
fonte: Dispensa di fisica, sections 2.18, 3.1-3.9 and materials from sections 3.10, 3.11, 3.12
origine: dispensa
---
## Before you start {#apertura}

A shuttle doubles its velocity and the depot manager predicts double the consumption. Kinetic energy grows with the square of the velocity, so the prediction must be checked with an energy balance before loading the tank.

The chapter introduces the energy method: work of a force calculated with the scalar product, graphs, sums and integrals; work-energy theorem; conservative forces and potential energy; conservation of mechanical energy and dissipation; power, efficiency and energy cost; energy diagrams; applications to gravitation, rotation and systems. The common thread is the choice of the system before the formula. The chapter prepares for [momentum](unit:physics-09) and [rotation](unit:physics-10).

## From dynamics to the energy balance {#s-2-18}

Forces allow us to reconstruct the acceleration instant by instant. When we are mainly interested in the comparison between an initial and a final state, the same dynamics can be reorganised through work and energy. The rest of the chapter develops this second language: work of constant and variable forces, kinetic and potential energies, dissipation, power, efficiency, gravity and rotation. Here we shall use only the reminders needed to check a dynamical result.

## Why introduce energy {#s-3-1}

A dynamical description requires us to identify the forces and, in general, to know how they change in time or in space. In many situations, however, only the comparison between two states is of interest. To determine the velocity of a cart at the bottom of a slope, for example, it may be unnecessary to know the acceleration at every instant: it is enough to account for how much the energy associated with height decreases and how much the energy associated with motion increases.

The word *energy* does not indicate a material substance hidden in objects. It indicates an accounting quantity that can be attributed to a system and that, with a consistent choice of boundaries, allows transformations and transfers to be followed. Saying that a body “possesses energy” is an abbreviation; more precisely, a system is in a state to which the model associates a certain energy value.

::: nota First the system, then the balance
An energy balance is meaningful only after the system has been chosen. If the system is only the block sliding on a rough table, friction does negative external work. If the system includes block and table, the mechanical energy decreases while the internal energy of the system increases. The physics does not change; what changes is the way in which the transfers cross the chosen boundary.
:::

::: storia From *vis viva* to a unifying quantity
In the seventeenth and eighteenth centuries the modern unitary concept of energy did not yet exist. Leibniz drew attention to the quantity $mv^2$, called *vis viva*, in the debates on how to measure the effects of motion. Cartesians and Leibnizians attributed different roles to quantities that today we distinguish as momentum and kinetic energy. The modern form $K=\tfrac12mv^2$ emerged gradually through the study of machines, of collisions and of work. During the nineteenth century experiments on heat and on mechanical transformations led to the formulation of a much more general principle of conservation  [1, 2](#fonti).
:::

## The work of a force {#s-3-2}

Work measures how much mechanical energy a force transfers during a displacement. For a constant force $\vect F$ and a displacement $\Delta\vect r$,

::: legge Work of a constant force
$$W=\vect F\cdot\Delta\vect r
=F\,\Delta r\cos\theta,$$

where $\theta$ is the angle between force and displacement.
:::

Work is a scalar. It is positive when the force has a component in the direction of the displacement, negative when the component is opposite and zero when the force is perpendicular to the displacement. The SI unit is the joule:

$$1\un{J}=1\un{N\,m}.$$

This equality of units does not make work and torque the same quantity: both are measured in $\mathrm{N\,m}$, but they have different physical meanings and mathematical structures.

::: storia Work is born in the science of machines
The modern technical meaning of work took shape in the nineteenth century, when engineers and mathematicians looked for a common measure with which to compare machines able to exert different forces along different displacements. In the French school, Poncelet and Coriolis helped to stabilise the language of *travail* and to connect it with the quantity that today is called kinetic energy. The definition was therefore far from a pure abstraction: it answered the concrete problem of assessing the useful effect of engines, hoists and transmissions  [1, 2](#fonti).
:::

::: quotidiano Carrying a bag along a corridor
A person holds a bag by exerting a mainly vertical force, while the displacement is horizontal. In the ideal model the mechanical work of the force of the hand on the bag is zero. The human body nevertheless consumes chemical energy, because muscles are not ideal constraints and maintain tension through metabolic processes. The mechanical work done on an object and biological energy consumption are not synonyms.
:::

### From prediction to the calculation of work {#dalla-previsione-al-calcolo-del-lavoro}

::: sintesi Prediction without a calculator
A constant force of $20\un{N}$ forms an angle of $60^\circ$ with a displacement of $2.0\un{m}$. Is its work positive or negative? Is it greater than, equal to or less than $40\un{J}$? Write down the prediction and justify it by means of the component of the force along the displacement.
:::

::: esempio The component that transfers energy
A cart moves horizontally by $4.0\un{m}$; the applied force, which is constant, has magnitude $30\un{N}$ and forms $60^\circ$ with the displacement.

**Projection.**  The parallel component is $F_\parallel=F\cos60^\circ=15\un{N}$. The perpendicular component does not contribute to the work because there is no displacement in that direction.

**Work of the applied force.**

$$W_F=F_\parallel\Delta x=(15)(4.0)=60\un{J}.$$

The result is positive and less than $F\Delta x=120\un{J}$. To know the total work the other forces must be assessed too: the work of the applied force alone is not enough to describe the whole balance.
:::

::: sintesi Complete a step, then solve on your own
**Guided activity.** A constant force of $40\un{N}$ forms $60^\circ$ with a horizontal displacement of $3.0\un{m}$. Complete

$$F_\parallel=40\cos60^\circ=\ldots\,\mathrm{N},
\qquad W_F=F_\parallel\Delta x=\ldots\,\mathrm{J}.$$

Does a vertical normal reaction do work during this displacement? Justify your answer without knowing its magnitude.

**Independent test.** A constant force of $50\un{N}$ instead forms $120^\circ$ with a displacement of $2.0\un{m}$. Predict the sign, draw the projection of the force and calculate the work. Explain why the result can be negative even though the magnitudes given are positive.
:::

::: approfondimento Answers and correction of the reasoning
The initial prediction gives $W=(20)(2.0)\cos60^\circ=20\un{J}$: positive and less than $40\un{J}$. In the guided activity $F_\parallel=20\un{N}$, $W_F=60\un{J}$ and $W_N=0$. In the independent test $\cos120^\circ=-1/2$, so $W_F=-50\un{J}$. If the sign turned out positive, check the sense of the projection; if the normal did work, compare its direction with that of the displacement. Go back to the definition of the work of a constant force.
:::

::: approfondimento Path without calculus: adding small amounts of work
If the force changes along the path, we divide the displacement into short stretches. On stretch $k$,

$$\Delta W_k\approx \vect F_k\cdot\Delta\vect r_k.$$

The total work is estimated with

$$W\approx\sum_k \vect F_k\cdot\Delta\vect r_k.$$

In a one-dimensional graph of $F_x$ against $x$, the sum corresponds to the signed area obtained with rectangles or trapezia. By reducing the width of the stretches, the estimate describes a regular force better.
:::

::: approfondimento Calculus: Continuous derivation
For a force that varies along a trajectory $C$,

$$W=\int_C \vect F\cdot\dd\vect r.$$

In one dimension,

$$W=\int_{x_i}^{x_f}F_x(x)\,\dd x.$$

The integral is the limit of the discrete sums when the subdivision becomes ever finer. If the force is not regular or the data are experimental, the analytic integral may not be available and numerical quadrature remains the operational method.
:::

::: nota Work depends on the path
The same force can do different amounts of work along different paths. A constant force is a simple case: the work depends only on the net displacement. For variable forces we must verify whether the field is conservative; the distance covered cannot automatically be put in place of the displacement.
:::

## Kinetic energy and work–energy theorem {#s-3-3}

The kinetic energy of a point particle of mass $m$ and speed $v$ is

::: legge Kinetic energy
$$K=\frac12mv^2.$$
:::

It is always non-negative and depends on the square of the speed. Doubling the speed quadruples the kinetic energy. This dependence explains why braking distances, collision damage and demands for dissipation grow very rapidly with velocity.

The work–energy theorem links the work of the resultant to the change in kinetic energy:

::: legge Work–energy theorem
$$W_{\mathrm{tot}}=\Delta K=K_f-K_i.$$
:::

The total work is the sum of the works of all the forces acting on the chosen system. A single force can do positive work while the total work is negative.

::: approfondimento Derivation with finite steps
In one-dimensional motion with constant mass, over a short stretch $\Delta x$ we can use

$$F_{\mathrm{avg}}\Delta x\approx m a_{\mathrm{avg}}\Delta x.$$

Since $v_f^2-v_i^2\approx2a_{\mathrm{avg}}\Delta x$ when the acceleration is almost constant over the stretch,

$$F_{\mathrm{avg}}\Delta x\approx\frac12m(v_f^2-v_i^2).$$

Adding many stretches, the intermediate terms telescope and what remains is the overall change in $K$.
:::

::: approfondimento Calculus: Continuous derivation
From the second law $\vect F_{\mathrm{tot}}=m\dd\vect v/\dd t$ and from $\dd\vect r=\vect v\,\dd t$,

$$\vect F_{\mathrm{tot}}\cdot\dd\vect r
=m\frac{\dd\vect v}{\dd t}\cdot\vect v\,\dd t
=m\vect v\cdot\dd\vect v
=\dd\!\left(\frac12mv^2\right).$$

Integrating between the initial and the final state we obtain $W_{\mathrm{tot}}=K_f-K_i$.
:::

::: approfondimento Case study: Velocity and stopping distance
If an average braking force of magnitude $F_b$ acts on a car, the negative work needed to stop it is $-F_bd=-K_i$. In the simplest model,

$$d=\frac{mv_0^2}{2F_b}.$$

If the force is proportional to the weight, $F_b\approx\mu mg$, the mass cancels and $d\propto v_0^2$. Going from $50\un{km/h}$ to $100\un{km/h}$ quadruples the ideal braking distance, even before adding the distance covered during the reaction time.
:::

## Conservative forces and potential energy {#s-3-4}

A force is conservative when the work between two points depends only on the end points, whatever the path. Equivalently, the work along a closed path is zero. For a conservative force we introduce a potential energy $U$ such that

::: legge Work of a conservative force
$$W_{\mathrm{cons}}=-\Delta U.$$
:::

### Uniform gravity and ideal spring {#gravita-uniforme-e-molla-ideale}

Near the Earth’s surface, if $y$ increases upwards and $g$ is treated as constant,

$$U_g=mgy.$$

For an ideal spring deformed by $x$ from its natural length,

$$U_e=\frac12kx^2.$$

The elastic formula holds in the regime in which Hooke’s law is a good approximation.

::: approfondimento Force from an energy table
If values of $U(x)$ are known at neighbouring points, the average force in the interval is

$$F_{x,\mathrm{avg}}\approx-\frac{U(x+\Delta x)-U(x)}{\Delta x}.$$

A rapid decrease of $U$ towards the right corresponds to a large positive force. The minus sign indicates that the force tends to push the system towards lower potential energies.
:::

::: approfondimento Calculus: Force as the slope of the potential energy
In one dimension,

$$F_x=-\frac{\dd U}{\dd x}.$$

In three dimensions,

$$\vect F=-\nabla U.$$

The relation requires a conservative force and a potential energy that is differentiable in the domain considered. Not every force can be described by a function $U$ that depends only on position.
:::

::: storia Potential, field and conservation
The notion of potential became central in the nineteenth century in the study of gravitation and electricity. In many problems it allowed a vector field to be replaced by a scalar function. In parallel, Mayer, Joule, Helmholtz and others helped to recognise that work and heat exchange are ways of transferring energy and that chemical processes modify the internal energy of the system. The principle of conservation of energy was born from the convergence of mechanics, heat engines, physiology and field theory, rather than from a single experiment  [1](#fonti).
:::

## Conservation of mechanical energy and dissipation {#s-3-5}

The mechanical energy is

$$E_{\mathrm{mech}}=K+U.$$

If all the forces that do work are conservative,

::: legge Conservation of mechanical energy
$$K_i+U_i=K_f+U_f.$$
:::

Conservation concerns the sum $K+U$: kinetic and potential energy can vary, turning into each other.

With friction, air resistance, inelastic deformations or external drives, the balance must include transfers and internal changes. Once the system has been fixed and all the conservative interactions represented by the model have been included in $U$, a useful form for its mechanical energy is

$$\Delta(K+U)=W_{\mathrm{ext,nc}},$$

where $W_{\mathrm{ext,nc}}$ is the work of the external non-conservative forces, that is, of the mechanical transfers not already represented by $U$. For a block chosen as the system, the friction of the table is external; if the system also includes the table and the immediate surroundings, the same process is internal and appears mainly as an increase in internal energy. In a wider description,

$$\Delta E_{\mathrm{tot}}=E_{\mathrm{in}}-E_{\mathrm{out}},$$

with internal, thermal, chemical or electrical energy included according to the problem.

::: errore Energy is not “used up”
A brake reduces the macroscopic kinetic energy, but the total energy does not disappear: the internal energy of discs, pads, tyres and air increases. In everyday language “using up energy” means degrading available energy into forms that are less useful for the purpose; it does not mean destroying it.
:::

::: quotidiano Brakes on a long descent
At constant velocity down a slope, the gravitational potential energy decreases without increasing $K$. Its value is transferred mainly to internal energy in the brakes, in the engine and in the surroundings. The power to be dissipated depends on how fast the descent is: the same loss of height in half the time requires twice the average power.
:::

## Power, efficiency and energy cost {#s-3-6}

Power measures how rapidly an energy transfer takes place or work is done. The average power is

$$P_{\mathrm{avg}}=\frac{\Delta W}{\Delta t},$$

while, when the quantities are defined instantaneously,

::: legge Instantaneous power
$$P=\frac{\dd W}{\dd t}=\vect F\cdot\vect v.$$
:::

The SI unit is the watt, $1\un{W}=1\un{J/s}$.

Energy and power are not interchangeable. A battery stores a certain energy; the device can demand it with high or low power. Two engines can do the same work in different times.

The conversion efficiency is

$$\eta=\frac{E_{\mathrm{useful}}}{E_{\mathrm{supplied}}}
=\frac{P_{\mathrm{useful}}}{P_{\mathrm{supplied}}}$$

when the comparison concerns the same interval and the system is in an appropriate regime. For a single passive machine or an ordinary converter, $0\le\eta\le1$. The coefficients of performance of refrigerators and heat pumps can instead exceed 1 because they are not efficiencies: they compare heat transferred and work supplied.

::: approfondimento Power from meters and sensors
If a meter measures energies $E_k$ at times $t_k$,

$$P_{k,\mathrm{avg}}=\frac{E_{k+1}-E_k}{t_{k+1}-t_k}.$$

With samples of force and velocity,

$$P_k\approx\vect F_k\cdot\vect v_k.$$

The two estimates answer different questions: the first averages over an interval; the second approximates a local value and is more sensitive to noise.
:::

::: storia From horsepower to the watt
Power became a decisive technical quantity with the development of steam engines. James Watt compared the performance of engines with the work that a horse could do, introducing a commercial measure that does not coincide exactly with the modern watt. The SI unit honours Watt, but the conceptual distinction remains: the joule measures an amount of energy; the watt, the rate of transfer  [1](#fonti).
:::

## Energy diagrams and equilibrium {#s-3-7}

A graph of $U(x)$ summarises a great deal of information about one-dimensional motion. If the total mechanical energy is $E$, the kinetic energy is

$$K(x)=E-U(x).$$

Only the regions in which $E\ge U(x)$ are accessible. At the turning points $E=U$ and the instantaneous velocity is zero. A minimum of $U$ corresponds to a stable equilibrium; a maximum to an unstable equilibrium, provided that the force is $F_x=-\dd U/\dd x$.

::: approfondimento Stability without derivatives
We compare the values of $U$ a little to the right and a little to the left of the point. If both are greater than the central value, a small perturbation requires energy and the point is stable. If $U$ decreases on at least one side, the perturbation can take the system away and the point is not stable.
:::

::: approfondimento Calculus: Local conditions
An equilibrium point $x_0$ satisfies

$$U'(x_0)=0.$$

If $U”(x_0)>0$ it is a local minimum and the equilibrium is stable; if $U”(x_0)<0$ it is a local maximum and the equilibrium is unstable. If $U”(x_0)=0$, the criterion is inconclusive and higher-order terms or a direct analysis are needed.
:::

## Gravitation as an energy application, rotation and systems {#s-3-8}

As a preview of the [chapter “Gravitation”](unit:physics-12), for two point masses $M$ and $m$ separated by a distance $r$,

$$U(r)=-\frac{GMm}{r},$$

with the choice $U\to0$ for $r\to\infty$. The negative sign expresses that positive work is needed to separate the masses to an infinite distance. From the conservation of energy we derive the ideal escape velocity from the surface of a spherical body:

$$v_{\mathrm{esc}}=\sqrt{\frac{2GM}{R}}.$$

The formula neglects the atmosphere, the rotation of the body, propulsion during the ascent and interactions with other bodies. Gravitational field, Kepler’s laws, orbits and satellites are developed systematically in the [chapter “Gravitation”](unit:physics-12).

For a rigid body rotating about a fixed axis,

$$K_{\mathrm{rot}}=\frac12I\omega^2.$$

A body that rolls without slipping has both translational and rotational energy:

$$K=\frac12Mv_{CM}^2+\frac12I_{CM}\omega^2,
\qquad v_{CM}=\omega R.$$

The distribution of mass therefore influences the velocity reached by objects that descend the same ramp.

::: approfondimento Towards thermodynamics and modern physics
In thermodynamics internal energy organises the microscopic degrees of freedom, and the first law includes in the balance the transfers by work and by heat exchange. In relativity mass and energy are linked by $E_0=mc^2$. In quantum mechanics energy can take on discrete spectra for bound systems, and a photon has energy $E=hf$. These relations do not derive from classical mechanics alone: they are bridges towards later theories, to be studied with their own postulates and domains of validity.
:::

## Energy balances: choose the system before the formula {#s-3-9}

The conservation of energy is a method of accounting, and it offers no shortcut. Before writing equations the system must be delimited. If the Earth is included in the system, $mgy$ is potential energy internal to the body–Earth system; if the Earth remains in the environment, gravity does work across the conceptual boundary. Both descriptions are valid, provided that the same interaction is not counted twice.

::: metodo A balance in four questions
1. Which objects and fields belong to the system?
2. Which forms of energy can change: kinetic, potential, internal, chemical, electrical or radiant?
3. Which transfers cross the boundary: work, heat or transport of matter?
4. Which terms are negligible, and for what quantitative reason?
:::

::: approfondimento Proof: Stable equilibrium and local oscillation
**Assumptions.** The potential $U(x)$ is twice differentiable and has a minimum at $x_0$, that is, $U'(x_0)=0$ and $U”(x_0)>0$.

**Steps.** The Taylor expansion near the minimum is

$$U(x)\simeq U(x_0)+\frac12U”(x_0)(x-x_0)^2.$$

Differentiating,

$$F_x=-\frac{\dd U}{\dd x}\simeq-U”(x_0)(x-x_0).$$

The local dynamics is therefore that of a spring with $k_{\mathrm{eff}}=U”(x_0)$ and

$$\omega_0=\sqrt{\frac{U”(x_0)}{m}}.$$

**Physical meaning.** The harmonic oscillator is far from being an isolated model: it is the universal approximation of many systems close to a stable equilibrium.

**Limits of validity.** The approximation holds only for displacements small enough to make the cubic and higher terms negligible.
:::

![A given total energy delimits the accessible region; near the minimum the potential is almost parabolic.](fig/physics-08-01.svg "403x218")

## Case studies and experimental activities {#casi}

### Case study: Household consumption: energy, power and cost {#caso-di-studio-consumo-domestico-energia-potenza-e-costo}

A $2.0\un{kW}$ kettle switched on for $3.0\un{min}$ ideally absorbs

$$E=P\Delta t=(2000\un{W})(180\un{s})=3.6\times10^{5}\un{J}=0.10\un{kW\,h}.$$

The kilowatt-hour is a unit of energy, and power is measured in kilowatts. If the water receives less energy than the electrical energy absorbed, the difference heats the container and the surroundings. Measuring time, mass of water and rise in temperature allows the thermal efficiency to be estimated, but requires the heat capacity of water, a quantity introduced in the study of thermodynamics.

### Case study: Regenerative braking {#caso-di-studio-frenata-rigenerativa}

In an electric vehicle the motor can work as a generator during deceleration. Part of the kinetic energy is converted back into electrical energy and stored in the battery; the rest is dissipated in resistances, friction, electronics and battery. If a vehicle of mass $m$ slows down from $v_i$ to $v_f$, the kinetic energy available is

$$\Delta K_{\mathrm{disp}}=\frac12m(v_i^2-v_f^2).$$

The energy recovered is less than this value and depends on the overall efficiency, on the maximum power that the battery can accept and on the available grip.

### Experimental activity: Energy of a bouncing ball {#attivita-sperimentale-energia-di-una-pallina-che-rimbalza}

**Aim.**  to estimate the fraction of mechanical energy recovered after a collision and to interpret the part transformed into other forms of energy.

**Materials or data.**  ball, graduated vertical reference and video camera on a fixed support.

**Procedure.**

1. Let the ball fall from a height $h_0$ without throwing it.
2. Measure from the video the maximum height $h_1$ after the first bounce.
3. Calculate the ratio $E_1/E_0=h_1/h_0$ in the uniform gravitational model.
4. Repeat for several heights and materials, estimating spread and uncertainty.

**Check and discussion.**  verify whether the ratio depends on the initial height and discuss the role of deformations, internal energy and sound waves. Distinguish the forms of energy from transfers by work or heat.

**Safety.**  use light objects, keep the falling space clear and secure both the metric reference and the video camera.

### Experimental activity: Work of an elastic band from force–extension data {#attivita-sperimentale-lavoro-di-un-elastico-da-dati-forza-al}

**Aim.**  to derive the work from an experimental curve $F(x)$ and to recognise a behaviour that is not perfectly elastic.

**Materials or data.**  undamaged elastic band, stable support, ruler, dynamometer or known masses and spreadsheet.

**Procedure.**

1. Measure the unstretched length and choose a safe range of extension.
2. Increase the extension gradually, recording the pairs $(x,F)$ during loading.
3. Reduce the extension through the same values and record the unloading curve.
4. Estimate the work in each branch by means of a sum of trapezia.

**Check and discussion.**  compare the two curves. If they do not coincide, the elastic band shows hysteresis and is not described by a single Hooke constant over the whole range; the area between the branches measures the energy dissipated per cycle.

**Safety.**  do not exceed the elastic range, wear eye protection and do not point the elastic band at people or fragile objects.

## Summary and self-check {#sintesi}

::: metodo A procedure that avoids wrong shortcuts
1. Choose the system and state the initial and final states.
2. Draw the geometry and fix the zero level of the potential energies.
3. Establish which forces do work and which energies must be included.
4. Decide whether to use work–energy, conservation of mechanical energy or a wider balance.
5. Write the symbolic equation first, with consistent signs.
6. Insert dissipation, efficiencies or external work without confusing them with “lost energy”.
7. Check units, sign, accessible regions and limiting values.
8. Compare the result with dynamics when both routes are available.
:::

::: sintesi Conceptual summary
- Work is a transfer that depends on force and displacement.
- The work of the resultant modifies the kinetic energy.
- Conservative forces allow a potential energy to be introduced.
- Mechanical energy is conserved only under the stated conditions.
- Friction and irreversible processes transform mechanical energy into internal energy.
- Power measures the rate of transfer; the total amount is an energy.
- The diagrams of $U(x)$ allow us to recognise equilibria, turning points and accessible regions.
:::

::: sintesi Self-check
Without consulting the list of formulas, check that you can:

1. calculate work with a scalar product, an area, a discrete sum or an integral;
2. justify the sign of the work and distinguish the work of one force from the total work;
3. apply the work–energy theorem and an energy balance with dissipation;
4. derive a force from $U(x)$ with finite differences or a derivative;
5. interpret power, efficiency and kilowatt-hour;
6. read an energy diagram and state the assumptions about gravity, spring and rolling;
7. recognise when the energy method does not by itself provide times, directions or constraint forces.
:::

::: sintesi Short test: choosing the energy balance
1. A constant force of $6\un{N}$ forms $120^\circ$ with a displacement of $3\un{m}$. Predict the sign and calculate the work.
2. A point particle of $2.0\un{kg}$ slows down from $4.0\un{m/s}$ to $2.0\un{m/s}$. How much is the total work? Is it possible to derive the time taken from these data?
3. A point particle is on the rising branch of a graph of $U(x)$. In which sense does the conservative force act? For the path with calculus, use $U(x)=(2\,\mathrm{J/m^2})x^2$ and find $F_x$ at $x=1\un{m}$.
4. A device supplies $600\un{W}$ of useful power with an efficiency of $0.75$. Calculate the power absorbed and the power transferred in forms not useful for the stated purpose.
:::

::: approfondimento Essential answers: energy
1. The work is negative: $W=6\cdot3\cos120^\circ=-9\un{J}$. Go back to *The work of a force*.
2. $W_{\mathrm{tot}}=\Delta K=-12\un{J}$. The time requires information on the dynamics during the motion. Go back to *Kinetic energy and work–energy theorem*.
3. The force points towards decreasing $x$; $F_x=-\dd U/\dd x=-4\un{N}$ at the point indicated. Go back to *Conservative forces and potential energy*.
4. $P_{\mathrm{in}}=600/0.75=800\un{W}$; the difference is $200\un{W}$. Go back to *Power, efficiency and energy cost*.
:::

## Annotated list of formulas {#formulario}

The following relations require a prior choice of the system, of the initial and final states and of the zero of the potential energies. Before applying a conservation law we must establish which transfers cross the boundary of the system.

::: legge Work
For a constant force:

$$W=\vect F\cdot\Delta\vect r=F\Delta r\cos\theta.$$

For discrete data:

$$W\approx\sum_k \vect F_k\cdot\Delta\vect r_k,$$

or, in one dimension, with trapezia:

$$W\approx\sum_k\frac{F_k+F_{k+1}}{2}\Delta x_k.$$

With calculus:

$$W=\int_C\vect F\cdot\dd\vect r,
\qquad
W=\int_{x_i}^{x_f}F_x(x)\,\dd x.$$

The sign depends on the component of the force along the displacement. Unit: $\mathrm{J}$=$\mathrm{N\,m}$.
:::

::: legge Kinetic energy and work–energy theorem
$$K=\frac12mv^2,
\qquad
W_{tot}=\Delta K=K_f-K_i.$$

$W_{tot}$ is the work of the resultant, that is, the sum of the works of all the forces on the chosen system.
:::

::: legge Potential energy and conservative forces
$$W_{cons}=-\Delta U.$$

Uniform gravity, with $y$ positive upwards:

$$U_g=mgy.$$

Ideal spring in the linear regime:

$$U_e=\frac12kx^2.$$

Universal gravitation, with zero at infinity:

$$U(r)=-\frac{GMm}{r}.$$

Force from discrete values:

$$F_{x,med}\approx-\frac{\Delta U}{\Delta x}.$$

Force from a differentiable function:

$$F_x=-\frac{\dd U}{\dd x},
\qquad
\vect F=-\nabla U.$$
:::

::: legge Conservation and dissipation
If only conservative forces do work:

$$K_i+U_i=K_f+U_f.$$

With the system fixed and the modelled conservative interactions included in $U$:

$$\Delta(K+U)=W_{\mathrm{ext,nc}}.$$

For a wider system internal energy and transfers must be included:

$$\Delta E_{tot}=E_{entrata}-E_{uscita}.$$

The choice of the system determines which terms are internal, which cross the boundary and which are already represented by $U$.
:::

::: legge Power and efficiency
$$P_{media}=\frac{\Delta W}{\Delta t},
\qquad
P=\frac{\dd W}{\dd t}=\vect F\cdot\vect v.$$

From energy data:

$$P_{k,med}=\frac{E_{k+1}-E_k}{t_{k+1}-t_k}.$$

Efficiency:

$$\eta=\frac{E_{utile}}{E_{fornita}}
=\frac{P_{utile}}{P_{fornita}}.$$

Unit: $\mathrm{W}$=$\mathrm{J/s}$. Moreover

$$1\un{kW\,h}=3.6\un{MJ}.$$
:::

::: legge Energy diagrams
$$K(x)=E-U(x)\ge0.$$

Turning points: $E=U(x)$. Equilibrium:

$$U'(x_0)=0.$$

If $U”(x_0)>0$ the point is stable; if $U”(x_0)<0$ it is unstable. If $U”(x_0)=0$, the test does not decide.
:::

::: legge Rotation and gravity
Rigid body about a fixed axis:

$$K_{rot}=\frac12I\omega^2.$$

Rolling without slipping:

$$K=\frac12Mv_{CM}^2+\frac12I_{CM}\omega^2,
\qquad v_{CM}=\omega R.$$

Ideal escape velocity:

$$v_{esc}=\sqrt{\frac{2GM}{R}}.$$

Circular orbit:

$$K=\frac{GMm}{2r},
\quad
U=-\frac{GMm}{r},
\quad
E=-\frac{GMm}{2r}.$$
:::

::: errore Checks before using a formula
- State the system, the states and the zero level of $U$.
- Do not use the conservation of mechanical energy if there is dissipation that has not been included.
- Do not confuse zero work with zero force.
- Do not confuse energy with power, or kilowatts with kilowatt-hours.
- Remember that the energy method often does not determine times, directions or constraint reactions.
- For springs, friction, rolling and universal gravitation state the regime of validity.
:::

## Glossary {#glossario}

- **Kinetic energy**: Quantity $K=\tfrac12mv^2$ associated with the motion of a point particle in the chosen reference frame.
- **Mechanical energy**: Sum of kinetic energy and of the potential energies included in the model, $E_{mec}=K+U$.
- **Potential energy**: Function of the configuration defined for conservative interactions; its differences determine the work of the conservative force.
- **Work**: Energy transfer associated with the component of a force along a displacement.
- **Power**: Rate of transferring energy or of doing work; it is measured in watts.
- **Efficiency**: Ratio between useful energy or power and that supplied, for the same process and interval.
- **Escape velocity**: Ideal minimum velocity that allows an unpropelled body to reach infinite distance with zero final velocity.

## Exercises {#esercizi}

The exercises follow those of the course book. Every solution is hidden until you open it: first try to set up the problem on your own.

### Accelerated frames and circular motion {#riferimenti-accelerati-e-moto-circolare}

::: esercizio Apparent weight in a lift [avanzato]
A person of $70\un{kg}$ is on a scale. Calculate the reading if the lift accelerates at $1.5\un{m/s^2}$ upwards, downwards and in free fall.

![The scale measures the normal reaction; the weight is read only indirectly.](fig/physics-08-02.svg "149x213")
>>> soluzione
**General equation.**  With the positive sense upwards:

$$N-mg=ma\Rightarrow N=m(g+a).$$

**Upward acceleration.**  $a=+1.5$ m/s$^2$:

$$N=70(9.81+1.5)=792\un{N}.$$

**Downward acceleration.**  $a=-1.5$ m/s$^2$:

$$N=70(9.81-1.5)=582\un{N}.$$

**Free fall.**  $a=-g$:

$$N=70(g-g)=0.$$

The scale reads $N$, so the “apparent weight” changes even though the mass stays the same.
:::

::: esercizio Tension of a lift cable [avanzato]
The total mass of cabin and passengers is $800\un{kg}$. The lift accelerates upwards at $1.2\un{m/s^2}$. Find the tension of the cable.

![The scale measures the normal reaction; the weight is read only indirectly.](fig/physics-08-03.svg "245x213")
>>> soluzione
**Forces on the cabin.**  Tension upwards and weight downwards.

**Second law.**

$$T-mg=ma.$$

**Tension.**

$$T=m(g+a)=800(9.81+1.2)=8.81\times10^{3}\un{N}.$$

**Check.**  The tension is greater than the weight $mg=7.85\times10^{3}\un{N}$, as it must be in order to accelerate upwards.
:::

::: esercizio Small pendulum in an accelerating bus [avanzato]
A small pendulum hanging in a bus takes up a steady inclined position when the vehicle accelerates horizontally at $3.0\un{m/s^2}$. Find the angle from the vertical.

![In the accelerating vehicle the string lines up with the effective gravity.](fig/physics-08-04.svg "210x152")
>>> soluzione
**Forces.**  The pendulum bob is subject to its weight $mg$ downwards and to the tension along the string.

**Components.**  The horizontal component of the tension produces the acceleration of the bob:

$$T\sin\theta=ma.$$

Vertically there is no acceleration:

$$T\cos\theta=mg.$$

**Ratio.**

$$\tan\theta=\frac{a}{g}=\frac{3.0}{9.81}=0.306.$$

**Angle.**

$$\theta=\arctan(0.306)=17.0^\circ.$$

The string leans backwards with respect to the sense of the vehicle’s acceleration.
:::

::: esercizio Atwood machine in an accelerating lift [medio]
An Atwood machine with masses $3\un{kg}$ and $5\un{kg}$ is in a lift that accelerates upwards at $2.0\un{m/s^2}$. Find the relative acceleration and the tension.

![Ideal Atwood machine: accelerations of the same magnitude.](fig/physics-08-05.svg "133x176")
>>> soluzione
**Effective gravity.**  In the frame of the lift accelerating upwards, the effective gravity has magnitude

$$g'=g+a_0=9.81+2.0=11.81\un{m/s^2}.$$

**Relative acceleration.**

$$a_{rel}=\frac{m_2-m_1}{m_1+m_2}g'=\frac{5-3}{8}(11.81)=2.95\un{m/s^2}.$$

**Tension.**

$$T=m_1(g'+a_{rel})=3(11.81+2.95)=44.3\un{N}.$$

The 5 kg mass descends with respect to the cabin; the 3 kg one rises.
:::

::: esercizio Friction required on a bend [avanzato]
A car takes a flat bend of radius $60\un{m}$ at $15\un{m/s}$. Determine the minimum coefficient of static friction.

![The radial resultant must point towards the centre of the bend.](fig/physics-08-06.svg "162x200")
>>> soluzione
**Radial force required.**  On a flat bend static friction supplies the centripetal force:

$$f_s=\frac{mv^2}{r}.$$

**Maximum value available.**

$$f_{s,max}=\mu_sN=\mu_smg.$$

**Minimum condition.**

$$\frac{mv^2}{r}\le\mu_smg\Rightarrow
\mu_s\ge\frac{v^2}{rg}.$$

**Calculation.**

$$\mu_{s,min}=\frac{15^2}{60\cdot9.81}=0.382.$$

The mass cancels.
:::

::: esercizio Maximum velocity on a bend [medio]
A flat bend has radius $80\un{m}$ and $\mu_s=0.50$. Find the maximum velocity without slipping.

![The radial resultant must point towards the centre of the bend.](fig/physics-08-07.svg "162x200")
>>> soluzione
**Limiting condition.**

$$\mu_smg=\frac{mv_{max}^2}{r}.$$

**Speed.**

$$v_{max}=\sqrt{\mu_sgr}=\sqrt{0.50\cdot9.81\cdot80}=19.8\un{m/s}.$$

**Conversion.**

$$19.8\cdot3.6=71.3\un{km/h}.$$

The value is the ideal limit before lateral slipping.
:::

::: esercizio Banked bend without friction [avanzato]
What angle must a bend of radius $100\un{m}$ have if it is designed for $20\un{m/s}$ without relying on friction?

![Without friction, the horizontal component of the normal produces the centripetal acceleration.](fig/physics-08-08.svg "205x206")
>>> soluzione
**Components of the normal.**  Vertically:

$$N\cos\theta=mg.$$

Radially:

$$N\sin\theta=\frac{mv^2}{r}.$$

**Ratio.**

$$\tan\theta=\frac{v^2}{rg}.$$

**Calculation.**

$$\tan\theta=\frac{20^2}{100\cdot9.81}=0.408,
\qquad \theta=22.2^\circ.$$

At this velocity the bend can be taken without resorting to lateral friction.
:::

::: esercizio Minimum velocity at the top [avanzato]
A body goes round a vertical loop inside a circular track of radius $4\un{m}$. Find the minimum velocity at the highest point for contact to be maintained.

![At the top, weight and normal can both contribute to the centripetal resultant.](fig/physics-08-09.svg "155x163")
>>> soluzione
**Radial direction.**  At the highest point the centre is below. The weight and the normal, if present, point towards the centre:

$$mg+N=m\frac{v^2}{r}.$$

**Limiting condition for contact.**  At the minimum velocity the track no longer needs to push: $N=0$.

$$mg=m\frac{v_{min}^2}{r}.$$

**Speed.**

$$v_{min}=\sqrt{gr}=\sqrt{9.81\cdot4}=6.26\un{m/s}.$$

Below this value a negative normal would be required, which is impossible for a simple contact.
:::

::: esercizio Normal at the bottom of a circular trajectory [medio]
A person of $50\un{kg}$ passes the bottom of a circular trajectory of radius $5\un{m}$ at $10\un{m/s}$. Calculate the normal force of the seat.

![At the bottom, the radial resultant is directed upwards: $N-mg=mv^2/r$.](fig/physics-08-10.svg "155x206")
>>> soluzione
**Radial direction.**  At the bottom the centre is above. The normal is upwards, the weight downwards:

$$N-mg=m\frac{v^2}{r}.$$

**Isolating $N$.**

$$N=mg+m\frac{v^2}{r}.$$

**Calculation.**

$$N=50\cdot9.81+50\frac{10^2}{5}=490.5+1000=1.49\times10^{3}\un{N}.$$

The normal exceeds the weight because it must also supply the centripetal acceleration.
:::

### First energy readings {#prime-letture-energetiche}

::: esercizio The shopping, lifted and carried [avanzato]
A bag of mass $6.0\un{kg}$ is lifted vertically by $0.80\un{m}$ and then carried horizontally for $12\un{m}$ at constant height. Calculate the work of gravity in the two phases and explain why the person’s metabolic consumption does not coincide with this work.

![](fig/physics-08-11.svg "228x145")
>>> soluzione
**Choice of the system.**  We consider the bag. Gravity is an external force directed downwards.

**Lifting.**  The displacement is upwards, so the angle with the weight is $180^\circ$:

$$W_g=-mg\Delta y=-(6.0)(9.81)(0.80)=-47.1\un{J}.$$

**Horizontal transport.**  Weight and displacement are perpendicular:

$$W_g=mg\Delta x\cos90^\circ=0.$$

**Interpretation.**  The person does positive work during the lifting. Along the horizontal stretch the ideal mechanical work on the bag is zero, but the muscles consume chemical energy to maintain tension and to move the body. The biological balance is wider than the work on the bag.
:::

::: esercizio Oblique force on a suitcase [medio]
A suitcase is dragged for $9.0\un{m}$ by a constant force of $65\un{N}$ inclined at $35^\circ$ to the horizontal. Calculate the work of the applied force and the work of the normal reaction, assuming a horizontal displacement.

![](fig/physics-08-12.svg "237x105")
>>> soluzione
**Scalar product.**  Only the component parallel to the displacement does work:

$$W_F=F\Delta r\cos35^\circ=(65)(9.0)\cos35^\circ=479\un{J}.$$

**Normal reaction.**  The normal is vertical, the displacement horizontal:

$$W_N=N\Delta r\cos90^\circ=0.$$

**Check.**  The work of the applied force is less than $F\Delta r=585\un{J}$ because part of the force is vertical and does not contribute to the horizontal displacement.
:::

::: esercizio Work is not torque [medio]
A force of $30\un{N}$ pushes a door tangentially at a point $0.75\un{m}$ from the hinges. During the opening the point of application covers an arc of $0.90\un{m}$. Calculate the torque and the work, explaining why they have the same unit but a different meaning.

![](fig/physics-08-13.svg "165x111")
>>> soluzione
**Torque.**  The force is perpendicular to the radius:

$$\tau=rF=(0.75)(30)=22.5\un{N\,m}.$$

**Work.**  The force is tangential to the trajectory of the point of application:

$$W=Fs=(30)(0.90)=27\un{J}.$$

**Interpretation.**  The torque of a force quantifies its instantaneous contribution to the rotational dynamics about the pivot; work measures energy transferred during a displacement. The algebraic unit $\mathrm{N\,m}$ is the same, but the joule is not used for torque precisely to avoid confusing the two quantities.
:::

::: esercizio Centripetal force and work [base]
A disc of mass $0.40\un{kg}$ moves on a horizontal circular track of radius $1.2\un{m}$ at constant speed. The track exerts a radial force of $7.5\un{N}$. Calculate the work of this force during a quarter of a turn.

![](fig/physics-08-14.svg "169x154")
>>> soluzione
**Local geometry.**  At every point the radial force is perpendicular to the infinitesimal tangential displacement.

**Discrete sum.**  Dividing the arc into small stretches, each contribution is about

$$\Delta W_k\approx F_r\Delta s_k\cos90^\circ=0.$$

The sum is therefore $W=0$.

**Consequence.**  The force changes the direction of the velocity but not the speed; therefore the kinetic energy stays constant. The result does not depend on the length of the arc as long as the force always remains perpendicular to the motion.
:::

::: esercizio Total work of several forces [avanzato]
A cart moves $5.0\un{m}$ to the right. A person exerts $42\un{N}$ to the right, a rolling resistance is $11\un{N}$ to the left and the wind exerts $4.0\un{N}$ to the left. Calculate the work of each force and the total work.

![](fig/physics-08-15.svg "239x84")
>>> soluzione
**Individual works.**

$$W_{\mathrm{person}}=(42)(5.0)=210\un{J},$$

$$W_{\mathrm{rot}}=-(11)(5.0)=-55\un{J},
\qquad
W_{\mathrm{wind}}=-(4.0)(5.0)=-20\un{J}.$$

Weight and normal, if present, do zero work over the horizontal displacement.

**Sum.**

$$W_{\mathrm{tot}}=210-55-20=135\un{J}.$$

**Alternative check.**  The horizontal resultant is $42-11-4=27\un{N}$; its work is $(27)(5.0)=135\un{J}$, consistent with the sum.
:::

::: esercizio A force that produces no displacement [base]
A person pushes a wall with a horizontal force of $250\un{N}$ for $20\un{s}$, but the wall does not move. What is the mechanical work of the force on the wall? What can be said about the energy spent by the person?

![](fig/physics-08-16.svg "146x109")
>>> soluzione
**Definition.**  Mechanical work requires a displacement of the point of application:

$$W=\vect F\cdot\Delta\vect r=0.$$

The duration does not change this result.

**Biological system.**  The person converts chemical energy into internal energy and transfers energy to the surroundings by heating, partly because the muscles maintain a contraction. This energy is not transferred as mechanical work to the ideal, immobile wall. A large force applied for a long time does not, by itself, imply mechanical work.
:::

::: esercizio Work of the weight along two paths [base]
An object of mass $2.5\un{kg}$ passes from height $1.2\un{m}$ to height $4.0\un{m}$. In the first case it is lifted vertically; in the second it covers a ramp of length $7.0\un{m}$. Calculate the work of the weight in the two cases.

![](fig/physics-08-17.svg "221x104")
>>> soluzione
**Dependence on height.**  The work of the weight near the Earth’s surface is

$$W_g=-mg\Delta y.$$

With $\Delta y=4.0-1.2=2.8\un{m}$,

$$W_g=-(2.5)(9.81)(2.8)=-68.7\un{J}.$$

**Comparison.**  The result is the same along the ramp. The path is longer, but the component of the weight along the ramp is smaller in a compensating way. This is a first clue to the conservative nature of uniform gravity.
:::

::: esercizio Choice of the system during braking [medio]
A block slides on a rough table and comes to rest. Describe the energy balance choosing as the system first the block alone and then the block plus table. No numerical values are required.

![](fig/physics-08-18.svg "245x73")
>>> soluzione
**Block alone.**  The friction of the table is an external force that does negative work:

$$\Delta K_{\mathrm{block}}=W_{\mathrm{friction}}<0.$$

The mechanical energy of the block decreases.

**Block plus table.**  The friction at the contact is internal to the overall system. The macroscopic kinetic energy decreases, but the internal energy of block and table increases:

$$\Delta K+\Delta E_{\mathrm{int}}=0$$

if there are no other significant transfers.

**Conclusion.**  There is no contradiction: the two balances use different boundaries. The total energy does not disappear; it changes form and distribution.
:::

### Work from graphs, tables and variable forces {#lavoro-da-grafici-tabelle-e-forze-variabili}

::: esercizio Force increasing along a rail [base]
A cart is subject along $x$ to the force $F_x(x)=F_0+kx$, with $F_0=4.0\un{N}$ and $k=3.0\un{N/m}$. Calculate the work from $x=0$ to $x=5.0\un{m}$ both as the area of a trapezium and with the integral.

![](fig/physics-08-19.svg "294x179")
>>> soluzione
**Values at the ends.**  $F(0)=4.0\un{N}$ and $F(5)=4+3(5)=19\un{N}$.

**Geometric method.**  The area of the trapezium is

$$W=\frac{F(0)+F(5)}{2}\Delta x
=\frac{4+19}{2}(5)=57.5\un{J}.$$

**Method with calculus.**

$$W=\int_0^5(4+3x)\,\dd x
=\left[4x+\frac32x^2\right]_0^5
=57.5\un{J}.$$

The two methods coincide because the graph is a straight line and the trapezium gives its exact area.
:::

::: esercizio Tabulated force and trapezium rule [medio]
A sledge is pulled along a track. The component of the force along the motion is measured at the following points:

$$\begin{array}{c|ccccc}
x\,(\mathrm{m})&0&1&2&3&4\\\hline
F_x\,(\mathrm{N})&10&16&21&18&8
\end{array}$$

Estimate the work with the trapezium rule.

![](fig/physics-08-20.svg "282x176")
>>> soluzione
**Intervals.**  Each interval has width $\Delta x=1\un{m}$. The estimated work is

$$W\approx\sum_{k=0}^{3}\frac{F_k+F_{k+1}}{2}\Delta x.$$

**Calculation.**

$$W\approx\frac{10+16}{2}+\frac{16+21}{2}+\frac{21+18}{2}+\frac{18+8}{2}
=13+18.5+19.5+13=64\un{J}.$$

**Limit.**  The result depends on the implicit linear interpolation. With more points any rapid variations between the measurements would be described better.
:::

::: esercizio A quadratic force [medio]
A one-dimensional force is $F_x(x)=a x^2$, with $a=1.5\un{N/m^2}$. Calculate the work between $x=1.0\un{m}$ and $x=3.0\un{m}$. Compare it with the estimate obtained using a single rectangle based on the value at the midpoint.

![](fig/physics-08-21.svg "240x168")
>>> soluzione
**Integral.**

$$W=\int_1^3 ax^2\,\dd x
=\frac{a}{3}(3^3-1^3)
=\frac{1.5}{3}(26)=13.0\un{J}.$$

**Rectangle at the midpoint.**  The midpoint is $x_m=2\un{m}$:

$$F(x_m)=1.5(2^2)=6.0\un{N},
\qquad
W_{mid}=F(x_m)(3-1)=12.0\un{J}.$$

**Comparison.**  The estimate is too low by $1.0\un{J}$. The curve is convex: the values towards the right end grow more rapidly than a single central sample can represent.
:::

::: esercizio Compressing a spring in steps [avanzato]
An ideal spring has $k=200\un{N/m}$. Estimate the work needed to compress it from $x=0$ to $x=0.20\un{m}$ using four equal trapezia; compare it with $\tfrac12kx^2$.

![](fig/physics-08-22.svg "187x86")
>>> soluzione
**Discrete data.**  With $\Delta x=0.05\un{m}$, the forces at the ends are $0,10,20,30,40\,\mathrm{N}$.

**Sum of the trapezia.**

$$W\approx\left(\frac{0+10}{2}+\frac{10+20}{2}+\frac{20+30}{2}+\frac{30+40}{2}\right)0.05.$$

The sum of the average forces is $5+15+25+35=80\un{N}$, so

$$W=80(0.05)=4.0\un{J}.$$

**Continuous formula.**

$$W=\int_0^{0.20}kx\,\dd x=\frac12k x^2
=\frac12(200)(0.20)^2=4.0\un{J}.$$

The trapezium rule is exact because $F(x)=kx$ is linear.
:::

::: esercizio Work of a piecewise force [avanzato]
The force along $x$ increases linearly from $0$ to $30\un{N}$ over the first $2\un{m}$, stays constant up to $x=5\un{m}$ and decreases linearly to $-10\un{N}$ between $x=5\un{m}$ and $x=7\un{m}$. Calculate the total work.

![](fig/physics-08-23.svg "288x159")
>>> soluzione
**First stretch.**  Positive triangle:

$$W_1=\frac12(2)(30)=30\un{J}.$$

**Second stretch.**  Rectangle:

$$W_2=(3)(30)=90\un{J}.$$

**Third stretch.**  The average value of the linear force is $(30-10)/2=10\un{N}$:

$$W_3=(10)(2)=20\un{J}.$$

The part below the axis is already included with a negative sign in the trapezium.

**Total.**

$$W=30+90+20=140\un{J}.$$
:::

::: esercizio Position-dependent force obtained from measurements [avanzato]
An actuator moves a slider from $x=0$ to $x=0.30\un{m}$. The measurements are:

$$\begin{array}{c|cccc}
x\,(\mathrm{m})&0&0.10&0.20&0.30\\\hline
F\,(\mathrm{N})&5&9&12&20
\end{array}$$

Estimate the work with trapezia. Assuming also that, in each interval, the force stays between the two values measured at the ends, build a compatibility interval for the work and explain why it would not be a rigorous limit without this assumption.

![](fig/physics-08-24.svg "232x164")
>>> soluzione
**Trapezia.**

$$W_T=0.10\left(\frac{5+9}{2}+\frac{9+12}{2}+\frac{12+20}{2}\right)
=0.10(7+10.5+16)=3.35\un{J}.$$

**Lower limit.**  Using the minimum of each pair:

$$W_{min}=0.10(5+9+12)=2.60\un{J}.$$

**Upper limit.**

$$W_{max}=0.10(9+12+20)=4.10\un{J}.$$

**Interpretation.**  The trapezium rule provides a central estimate if the force varies regularly enough. Under the stated assumption that the force does not leave the interval defined by the values at the ends, $[2.60,4.10]$ is a compatibility interval. Without monotonicity, regularity or further measurements it is not a rigorous mathematical limit: the force could have maxima or minima between the sampled points.
:::

::: esercizio Work along a curved trajectory [medio]
A constant force $\vect F=(6\un{N})\vers i+(8\un{N})\vers j$ moves a point from $A=(1\un{m},2\un{m})$ to $B=(5\un{m},1\un{m})$ along a curved trajectory. Calculate the work and explain why there is no need to know the shape of the curve.

![](fig/physics-08-25.svg "248x175")
>>> soluzione
**Displacement.**

$$\Delta\vect r=\vect r_B-\vect r_A=(4\un{m})\vers i-(1\un{m})\vers j.$$

**Scalar product.**

$$W=\vect F\cdot\Delta\vect r
=(6)(4)+(8)(-1)=16\un{J}.$$

**Why the path is not needed.**  A constant force has the same vector at every point. The sum of the small displacements along any curve is the net displacement $\Delta\vect r$; by linearity of the scalar product the work depends only on the end points.
:::

### From work to the change in velocity {#dal-lavoro-alla-variazione-di-velocita}

::: esercizio Cart pushed with friction [medio]
A cart of mass $12\un{kg}$ starts from rest. A horizontal force of $50\un{N}$ acts for $8.0\un{m}$; the kinetic friction is $14\un{N}$. Find the final speed with the work–energy theorem.

![](fig/physics-08-26.svg "258x84")
>>> soluzione
**Total work.**

$$W_{tot}=(50-14)(8.0)=288\un{J}.$$

Weight and normal do zero work.

**Work–energy theorem.**

$$W_{tot}=\frac12mv_f^2-0.$$

Hence

$$v_f=\sqrt{\frac{2W_{tot}}{m}}
=\sqrt{\frac{2(288)}{12}}=6.93\un{m/s}.$$

**Check.**  The work is positive, so the speed must increase. The unit $\sqrt{\mathrm{J/kg}}$ is equivalent to $\mathrm{m/s}$.
:::

::: esercizio Braking distance on a uniform surface [base]
A car of mass $1350\un{kg}$ travels at $25\un{m/s}$. During braking the total resistive force can be modelled as constant and equal to $9.0\un{kN}$. Calculate the stopping distance and discuss the effect of doubling the velocity while keeping the same force.

![](fig/physics-08-27.svg "296x84")
>>> soluzione
**Braking work.**

$$-F_bd=K_f-K_i=-\frac12mv_0^2.$$

**Distance.**

$$d=\frac{mv_0^2}{2F_b}
=\frac{1350(25)^2}{2(9000)}
=46.9\un{m}.$$

**Dependence on velocity.**  If $v_0$ doubles, $v_0^2$ quadruples; with the same force the distance becomes about $188\un{m}$. The model includes neither the reaction time nor variations in grip or aerodynamics.
:::

::: esercizio Force required from a kinetic energy graph [medio]
The kinetic energy of a body varies with position according to $K(x)=K_0+bx^2$, with $K_0=10\un{J}$ and $b=2.5\un{J/m^2}$. Determine the resultant at $x=3.0\un{m}$ with the derivative and estimate it with a central difference using $x=2.9\un{m}$ and $x=3.1\un{m}$.

![](fig/physics-08-28.svg "276x179")
>>> soluzione
**Energy relation.**  In one dimension the infinitesimal work of the resultant satisfies $\dd K=F_{tot}\dd x$, so

$$F_{tot}=\frac{\dd K}{\dd x}=2bx.$$

A $x=3.0\,\mathrm{m}$,

$$F_{tot}=2(2.5)(3.0)=15.0\un{N}.$$

**Central difference.**

$$F_{tot}\approx\frac{K(3.1)-K(2.9)}{0.2}.$$

Since $K(3.1)-K(2.9)=b(3.1^2-2.9^2)=2.5(1.20)=3.00\un{J}$,

$$F_{tot}\approx\frac{3.00}{0.20}=15.0\un{N}.$$

The estimate is exact for this quadratic function with a symmetric central difference.
:::

::: esercizio Skater pushed over a stretch [avanzato]
A skater of mass $68\un{kg}$ moves at $3.0\un{m/s}$. The skater receives an average push of $95\un{N}$ in the direction of motion for $1.8\un{m}$; the resistances do a total work of $-24\un{J}$. Calculate the final speed.

![](fig/physics-08-29.svg "231x85")
>>> soluzione
**Works.**  The push does

$$W_s=(95)(1.8)=171\un{J}.$$

The total work is

$$W_{tot}=171-24=147\un{J}.$$

**Initial energy.**

$$K_i=\frac12(68)(3.0)^2=306\un{J}.$$

Therefore $K_f=306+147=453\un{J}$.

**Final speed.**

$$v_f=\sqrt{\frac{2K_f}{m}}
=\sqrt{\frac{906}{68}}=3.65\un{m/s}.$$
:::

::: esercizio Block pulled by an inclined force on a rough plane [avanzato]
A block of mass $15\un{kg}$ starts from rest on a horizontal plane. A force of $80\un{N}$ inclined at $25^\circ$ upwards drags it for $6.0\un{m}$. The kinetic coefficient is $\mu_k=0.20$. Calculate the final speed.

![](fig/physics-08-30.svg "252x108")
>>> soluzione
**Normal.**  There is no vertical acceleration:

$$N=mg-F\sin25^\circ
=15(9.81)-80\sin25^\circ=113.3\un{N}.$$

**Friction.**  $f_k=\mu_kN=22.7\un{N}$.

**Total work.**

$$W_{tot}=F\cos25^\circ\,d-f_kd
=[80\cos25^\circ-22.7](6.0)=299\un{J}.$$

**Speed.**

$$\frac12mv_f^2=W_{tot},
\qquad
v_f=\sqrt{\frac{2(299)}{15}}=6.31\un{m/s}.$$

The calculation of the normal is essential: the vertical component of the pull reduces the friction.
:::

::: esercizio Projectile and change of speed with height [avanzato]
A ball is thrown with initial speed $18\un{m/s}$. Neglecting the air, determine its speed when it is $7.0\un{m}$ higher up, knowing that the trajectory reaches that height. Then show why the total energy, by itself, is not enough to establish whether the height can be reached and calculate the minimum launch angle with respect to the horizontal.

![](fig/physics-08-31.svg "244x108")
>>> soluzione
**Work of the weight.**  The work of gravity depends only on the change in height:

$$W_g=-mg\Delta y.$$

**Work–energy theorem.**

$$\frac12mv^2-\frac12mv_0^2=-mg\Delta y.$$

The mass cancels:

$$v^2=v_0^2-2g\Delta y=18^2-2(9.81)(7.0)=186.7.$$

$$v=13.7\un{m/s}.$$

**Condition on the vertical component.**  The positive value of $v^2$ shows that the total kinetic energy would be sufficient, but it does not guarantee that the real trajectory climbs by $7.0\un{m}$: what counts is the initial vertical component. We need

$$\frac12 m v_0^2\sin^2\theta\geq mg\Delta y.$$

Hence

$$\sin\theta\geq\frac{\sqrt{2g\Delta y}}{v_0}
=\frac{\sqrt{2(9.81)(7.0)}}{18}=0.651,$$

$$\theta_{min}=\arcsin(0.651)=40.6^\circ.$$

If $\theta\geq40.6^\circ$, the height is reached and the speed calculated above is independent of the angle; the angle continues instead to determine trajectory and time.
:::

::: esercizio Cyclist going downhill with resistances [avanzato]
A cyclist and bicycle have total mass $82\un{kg}$. They start at $6.0\un{m/s}$ and descend by $14\un{m}$ in height. The resistances do work $-5.2\un{kJ}$. Calculate the final speed.

![](fig/physics-08-32.svg "222x110")
>>> soluzione
**Balance.**  With $U_f=0$ and $U_i=mgh$,

$$K_f=K_i+mgh+W_R.$$

**Values.**

$$K_i=\frac12(82)(6.0)^2=1476\un{J},$$

$$mgh=(82)(9.81)(14)=11.26\un{kJ}.$$

Hence

$$K_f=1.476+11.26-5.20=7.54\un{kJ}.$$

**Speed.**

$$v_f=\sqrt{\frac{2K_f}{m}}
=\sqrt{\frac{2(7536)}{82}}=13.6\un{m/s}.$$

The resistances strongly reduce the value compared with the ideal case.
:::

::: esercizio Unknown mass from work and velocity [medio]
A constant resultant force of $24\un{N}$ acts in the direction of motion for $3.5\un{m}$. The speed of a body increases from $2.0\un{m/s}$ to $5.0\un{m/s}$. Determine the mass.

![](fig/physics-08-33.svg "231x63")
>>> soluzione
**Total work.**

$$W_{tot}=F_{tot}d=(24)(3.5)=84\un{J}.$$

**Change in kinetic energy.**

$$84=\frac12m(v_f^2-v_i^2)
=\frac12m(25-4).$$

**Mass.**

$$m=\frac{2(84)}{21}=8.0\un{kg}.$$

The mass emerges from the response of the body to the same energy transfer: for the same change in $v^2$, a more massive body requires more work.
:::

### Potential energy, conservation and diagrams {#energia-potenziale-conservazione-e-diagrammi}

::: esercizio Fall from a terrace [base]
A stone is dropped from rest from a height of $22\un{m}$. Neglecting the air, calculate its speed immediately before reaching the ground using the conservation of energy.

![](fig/physics-08-34.svg "140x141")
>>> soluzione
**Reference.**  We set $U_g=0$ at the ground. At the beginning $K_i=0$ and $U_i=mgh$; at the end $U_f=0$.

**Conservation.**

$$mgh=\frac12mv_f^2.$$

The mass cancels:

$$v_f=\sqrt{2gh}=\sqrt{2(9.81)(22)}=20.8\un{m/s}.$$

**Limit.**  The result is ideal. Air resistance would reduce the speed and would introduce a dependence on the shape, size and density of the object.
:::

::: esercizio Roller coaster with initial velocity [base]
A car starts at height $28\un{m}$ with speed $4.0\un{m/s}$. What ideal speed does it reach at height $6.0\un{m}$? The mass of the car is irrelevant in the model: show this in the calculation.

![](fig/physics-08-35.svg "250x109")
>>> soluzione
**Balance.**

$$\frac12mv_i^2+mgh_i=\frac12mv_f^2+mgh_f.$$

Dividing by $m$,

$$\frac12v_i^2+gh_i=\frac12v_f^2+gh_f.$$

**Speed.**

$$v_f=\sqrt{v_i^2+2g(h_i-h_f)}
=\sqrt{4.0^2+2(9.81)(22)}
=21.2\un{m/s}.$$

The mass is eliminated because both $K$ and $U_g$ are proportional to $m$.
:::

::: esercizio Pendulum released from an angle [base]
A point mass hangs from a string of length $1.5\un{m}$ and is released from rest at $50^\circ$ from the vertical. Calculate the speed at the lowest point, neglecting resistances.

![](fig/physics-08-36.svg "122x110")
>>> soluzione
**Difference in height.**  With respect to the lowest point,

$$h=L-L\cos\theta=L(1-\cos\theta).$$

$$h=1.5(1-\cos50^\circ)=0.536\un{m}.$$

**Conservation.**

$$mgh=\frac12mv^2,
\qquad
v=\sqrt{2gh}=\sqrt{2(9.81)(0.536)}=3.24\un{m/s}.$$

The tension does no work because it is perpendicular to the instantaneous displacement along the arc.
:::

::: esercizio Spring launcher on a smooth plane [medio]
A spring with $k=360\un{N/m}$ is compressed by $0.18\un{m}$ and launches a block of mass $0.45\un{kg}$ on a smooth horizontal plane. Calculate the speed when the spring returns to its natural length.

![](fig/physics-08-37.svg "228x83")
>>> soluzione
**Initial energy.**

$$U_{e,i}=\frac12kx^2=\frac12(360)(0.18)^2=5.832\un{J}.$$

**Transformation.**  At the ideal moment of release $U_{e,f}=0$ and all the energy is kinetic:

$$\frac12kx^2=\frac12mv^2.$$

$$v=x\sqrt{\frac{k}{m}}
=0.18\sqrt{\frac{360}{0.45}}=5.09\un{m/s}.$$

**Check.**  A more massive block would have a smaller speed for the same spring and compression.
:::

::: esercizio Spring, friction and stopping distance [medio]
The block of the previous exercise enters a rough stretch with kinetic coefficient $\mu_k=0.30$. Calculate the distance covered before coming to rest, assuming that the stretch is horizontal.

![](fig/physics-08-38.svg "250x86")
>>> soluzione
**Energy available.**  On entering the rough stretch the block has $K_i=5.832\un{J}$.

**Work of friction.**

$$W_f=-f_kd=-\mu_kmgd.$$

At rest $K_f=0$:

$$0-K_i=-\mu_kmgd.$$

**Distance.**

$$d=\frac{K_i}{\mu_kmg}
=\frac{5.832}{0.30(0.45)(9.81)}
=4.40\un{m}.$$

The mass does not cancel completely because the initial energy comes from a spring and is not proportional to the mass.
:::

::: esercizio The zero level of gravitational energy [avanzato]
A book of mass $1.8\un{kg}$ is on a shelf $1.6\un{m}$ above the floor. Calculate $U_g$ choosing as zero the floor and then a table of height $0.75\un{m}$. Show that the energy difference for a fall to the floor does not change.

![](fig/physics-08-39.svg "305x139")
>>> soluzione
**Zero at the floor.**

$$U_{sc}=mgh=(1.8)(9.81)(1.6)=28.3\un{J},
\qquad U_{pav}=0.$$

**Zero at the table.**  The heights relative to the table are $y_{sc}=1.6-0.75=0.85\un{m}$ and $y_{pav}=-0.75\un{m}$:

$$U'_{sc}=(1.8)(9.81)(0.85)=15.0\un{J},$$

$$U'_{pav}=-(1.8)(9.81)(0.75)=-13.2\un{J}.$$

**Difference.**

$$U_{pav}-U_{sc}=0-28.3=-28.3\un{J},$$

$$U'_{pav}-U'_{sc}=-13.2-15.0\approx-28.3\un{J}.$$

Changing the zero adds a constant, but does not modify $\Delta U$.
:::

::: esercizio Force from a table of potential energy [base]
For a one-dimensional system the following are measured:

$$\begin{array}{c|ccccc}
x\,(\mathrm{m})&0&0.5&1.0&1.5&2.0\\\hline
U\,(\mathrm{J})&8.0&5.5&4.0&3.5&4.0
\end{array}$$

Estimate the average force in the four intervals and identify the region of stable equilibrium.

![](fig/physics-08-40.svg "235x167")
>>> soluzione
**Finite differences.**  In each interval

$$F_{media}\approx-\frac{\Delta U}{\Delta x}.$$

We obtain:

$$F_{0-0.5}= -\frac{5.5-8.0}{0.5}=5.0\un{N},$$

$$F_{0.5-1.0}=3.0\un{N},
\quad
F_{1.0-1.5}=1.0\un{N},
\quad
F_{1.5-2.0}=-1.0\un{N}.$$

**Equilibrium.**  The slope changes sign near $x=1.5\un{m}$, where $U$ is at its minimum. On the left the force is towards the right; on the right it is towards the left: the point is stable.
:::

::: esercizio Quartic potential and stability [base]
A system has $U(x)=a(x^2-b^2)^2$, where $x$ and $b$ have the dimension of a length and $a$ has units of energy per length to the fourth power, with $a>0$ and $b>0$. Find the equilibria and classify them. Then draw qualitatively the accessible regions for an energy $0<E<ab^4$.

![](fig/physics-08-41.svg "233x171")
>>> soluzione
**Derivative.**

$$U'(x)=4ax(x^2-b^2).$$

The equilibria are $x=0$ and $x=\pm b$.

**Classification.**  $U(\pm b)=0$ are minima, therefore stable equilibria. $U(0)=ab^4$ is a local maximum, therefore an unstable equilibrium.

**Accessible regions.**  For $0<E<ab^4$ the system cannot pass over the central barrier: two separate intervals around $-b$ and $+b$ are accessible. In each well the motion oscillates between two turning points defined by $U(x)=E$.
:::

::: esercizio Ideal loop-the-loop [medio]
A small car slides without friction and goes round a vertical loop of radius $2.0\un{m}$. What is the minimum starting height, measured from the lowest point, for it to stay in contact at the highest point? It starts from rest.

![](fig/physics-08-42.svg "297x153")
>>> soluzione
**Condition for contact.**  At the top, in the limiting case $N=0$ and the weight supplies the radial resultant:

$$mg=m\frac{v_{top}^2}{R},
\qquad v_{top}^2=gR.$$

**Energy.**  Setting the zero at the bottom,

$$mgh=mg(2R)+\frac12m v_{top}^2.$$

Substituting $v_{top}^2=gR$:

$$h=2R+\frac12R=\frac52R=5.0\un{m}.$$

**Note.**  The conservation of energy alone is not enough: the dynamical condition for contact is also needed. It is an example of how the two methods complement each other.
:::

::: esercizio Mechanical energy with external work [medio]
A crate of mass $20\un{kg}$ is lifted by $3.0\un{m}$ by a winch. It starts and arrives at rest. During the lifting the air and friction dissipate $180\un{J}$. How much work must the winch do?

![](fig/physics-08-43.svg "245x136")
>>> soluzione
**Changes.**  $\Delta K=0$ because the crate starts and arrives at rest. The increase in potential energy is

$$\Delta U=mgh=(20)(9.81)(3.0)=588.6\un{J}.$$

**Balance.**  The work of the winch must supply both the increase in $U$ and the energy dissipated:

$$W_{arg}=\Delta U+E_{diss}=588.6+180=768.6\un{J}.$$

**Interpretation.**  A calculation that gave only $mgh$ would ignore the transfer to internal energy due to the resistances.
:::

### Dissipation and extended balances {#dissipazione-e-bilanci-estesi}

::: esercizio Slide with friction [medio]
A child and sledge have total mass $42\un{kg}$. They start from rest at a vertical height of $5.0\un{m}$ and arrive at the bottom with speed $7.0\un{m/s}$. Calculate the energy transformed into internal forms and sound.

![](fig/physics-08-44.svg "252x123")
>>> soluzione
**Initial energy.**

$$E_i=mgh=(42)(9.81)(5.0)=2060\un{J}.$$

**Final kinetic energy.**

$$K_f=\frac12mv_f^2=\frac12(42)(7.0)^2=1029\un{J}.$$

**Energy transformed.**

$$E_{diss}=E_i-K_f=2060-1029=1031\un{J}.$$

About half of the gravitational energy has become kinetic energy and half has been transferred to heating, deformations and sound.
:::

::: esercizio Friction coefficient from a stop [base]
A block slides on a horizontal plane with initial speed $5.5\un{m/s}$ and comes to rest after $4.2\un{m}$. Assuming constant kinetic friction, determine $\mu_k$.

![](fig/physics-08-45.svg "254x82")
>>> soluzione
**Balance.**

$$-\mu_kmgd=0-\frac12mv_0^2.$$

The mass cancels.

**Coefficient.**

$$\mu_k=\frac{v_0^2}{2gd}
=\frac{5.5^2}{2(9.81)(4.2)}=0.367.$$

**Check.**  The value is dimensionless. The model assumes a horizontal plane and friction proportional to the normal; it does not separate air resistance from rolling.
:::

::: esercizio Bounce and coefficient of restitution [medio]
A ball is dropped from $1.80\un{m}$ and bounces up to $1.05\un{m}$. Calculate the fraction of mechanical energy conserved in the bounce and the vertical coefficient of restitution $e=v_{dopo}/v_{prima}$.

![](fig/physics-08-46.svg "220x111")
>>> soluzione
**Energy.**  Immediately before the collision $K_-=mgh_0$; immediately after $K_+=mgh_1$ if the air is negligible during the flights.

$$\frac{K_+}{K_-}=\frac{h_1}{h_0}=\frac{1.05}{1.80}=0.583.$$

So about $58.3\%$ of the vertical kinetic energy remains after the collision.

**Restitution.**

$$e=\frac{v_+}{v_-}=\sqrt{\frac{K_+}{K_-}}
=\sqrt{0.583}=0.764.$$

**Interpretation.**  Energy and velocity are not reduced by the same percentage, because $K\propto v^2$.
:::

::: esercizio A brake that heats up on a descent [medio]
A car of mass $1500\un{kg}$ descends at constant velocity, losing $120\un{m}$ in height. Neglecting the other resistances, how much energy must the brakes absorb? If the descent lasts $4.0\un{min}$, what is the average thermal power?

![](fig/physics-08-47.svg "257x113")
>>> soluzione
**Gravitational energy.**  The velocity is constant, so $\Delta K=0$. The decrease in potential energy is

$$E_{freni}=mg\Delta h=(1500)(9.81)(120)=1.77\times10^{6}\un{J}.$$

**Average power.**  $\Delta t=240\un{s}$:

$$P_{media}=\frac{E}{\Delta t}
=\frac{1.7658\times10^6}{240}=7.36\un{kW}.$$

**Meaning.**  This average value must increase the internal energy of the brakes and is then transferred to the surroundings by heat exchange. Local peaks and the distribution among the brakes require a more detailed thermal model.
:::

::: esercizio Real spring with hysteresis [base]
During the compression of an elastic element the work supplied is $12.0\un{J}$; during the return to the initial configuration the element gives back $8.5\un{J}$. Calculate the energy dissipated and the fraction returned. Represent the meaning as an area between two force-displacement curves.

![](fig/physics-08-48.svg "232x167")
>>> soluzione
**Dissipation.**

$$E_{diss}=W_{carico}-E_{restituita}=12.0-8.5=3.5\un{J}.$$

**Fraction returned.**

$$\frac{E_{restituita}}{W_{carico}}=\frac{8.5}{12.0}=0.708,$$

that is, about $70.8\%$.

**Graph.**  The area under the loading curve is the energy supplied; the area under the unloading curve is the energy returned. The area enclosed between the curves is the energy converted into internal energy and other dissipative processes per cycle.
:::

::: esercizio Air resistance proportional to $v^2$ [medio]
A cyclist proceeds at constant velocity $12\un{m/s}$ on a horizontal road. The aerodynamic drag is $F_d=cv^2$ with $c=0.30\un{kg/m}$. Calculate the work done by the cyclist against the air in $2.0\un{km}$ and the power needed for this resistance alone.

![](fig/physics-08-49.svg "228x62")
>>> soluzione
**Drag force.**

$$F_d=cv^2=0.30(12)^2=43.2\un{N}.$$

At constant velocity the propulsive force has the same magnitude.

**Work over $2.0\un{km}$.**

$$W=F_dd=(43.2)(2000)=86.4\un{kJ}.$$

**Power.**

$$P=F_dv=(43.2)(12)=518\un{W}.$$

Since $F_d\propto v^2$, the aerodynamic power grows as $v^3$: increasing the velocity is very costly in terms of energy.
:::

::: esercizio Energy recovered in regenerative braking [avanzato]
An electric vehicle of mass $1650\un{kg}$ slows down from $22\un{m/s}$ to $8.0\un{m/s}$. The regenerative system stores $62\%$ of the decrease in kinetic energy. Calculate the energy recovered and the energy transformed into other forms.

![](fig/physics-08-50.svg "229x90")
>>> soluzione
**Available energy.**

$$\Delta K_{disp}=\frac12m(v_i^2-v_f^2)
=\frac12(1650)(22^2-8^2).$$

$$\Delta K_{disp}=825(420)=346.5\un{kJ}.$$

**Recovery.**

$$E_{rec}=0.62(346.5)=214.8\un{kJ}.$$

**Other transformations.**

$$E_{altre}=346.5-214.8=131.7\un{kJ}.$$

These include electrical, mechanical and aerodynamic losses and any intervention of the traditional brakes.
:::

::: esercizio Energy balance of a pump with losses [medio]
A pump transfers $500\un{kg}$ of water to a level $18\un{m}$ higher. The electrical energy absorbed is $120\un{kJ}$. Calculate the increase in gravitational energy and the energy efficiency of the process.

![](fig/physics-08-51.svg "243x125")
>>> soluzione
**Useful energy.**

$$\Delta U=mgh=(500)(9.81)(18)=88.3\un{kJ}.$$

**Efficiency.**

$$\eta=\frac{E_{utile}}{E_{fornita}}
=\frac{88.3}{120}=0.736.$$

The efficiency is about $73.6\%$.

**Non-useful energy.**

$$E_{non\ utile}=120-88.3=31.7\un{kJ},$$

transferred mainly to heating, turbulence, vibrations and electrical losses.
:::

### Power, efficiency and use of energy {#potenza-rendimento-e-uso-dell-energia}

::: esercizio Lift at constant velocity [medio]
A lift of total mass $950\un{kg}$ rises at constant velocity $1.8\un{m/s}$. The mechanical resistances are equivalent to $1.2\un{kN}$. Calculate the mechanical power of the motor and the electrical power absorbed if the efficiency is $82\%$.

![](fig/physics-08-52.svg "132x147")
>>> soluzione
**Driving force.**  At constant velocity the resultant is zero:

$$T=mg+R=950(9.81)+1200=10.52\un{kN}.$$

**Mechanical power.**

$$P_{mec}=Tv=(10519.5)(1.8)=18.9\un{kW}.$$

**Electrical power.**

$$\eta=\frac{P_{mec}}{P_{el}},
\qquad
P_{el}=\frac{18.9}{0.82}=23.1\un{kW}.$$
:::

::: esercizio Climbing by bicycle [base]
Cyclist and bicycle have total mass $78\un{kg}$ and climb a gradient of $6.0\%$ at $7.0\un{m/s}$. The non-gravitational resistances are $35\un{N}$. Estimate the mechanical power required, using $\sin\theta\approx0.060$.

![](fig/physics-08-53.svg "220x101")
>>> soluzione
**Force along the climb.**

$$F=m g\sin\theta+R
=78(9.81)(0.060)+35=80.9\un{N}.$$

**Power.**

$$P=Fv=(80.9)(7.0)=566\un{W}.$$

**Interpretation.**  This is external mechanical power. The metabolic power of the cyclist is greater because the human body has a limited efficiency and also supports internal functions.
:::

::: esercizio Electrical energy of a refrigerator [medio]
A refrigerator absorbs on average $85\un{W}$ over a day, taking its on-off cycles into account. Calculate the daily energy in joules and in kilowatt-hours. With a cost of $0.28\un{\text{€}\,h/kW}$, estimate the cost over 30 days.

![](fig/physics-08-54.svg "177x136")
>>> soluzione
**In joules.**  A day has $86400\un{s}$:

$$E=P\Delta t=85(86400)=7.34\times10^{6}\un{J}.$$

**In kilowatt-hours.**

$$E=(0.085\,\mathrm{kW})(24\,\mathrm{h})=2.04\un{kW\,h}.$$

**Monthly cost.**

$$C=2.04(30)(0.28)=17.1\un{\text{€}}.$$

The kilowatt-hour is energy: power multiplied by time.
:::

::: esercizio Variable power from a meter [base]
A device accumulates the following energy consumption:

$$\begin{array}{c|ccccc}
t\,(\mathrm{min})&0&2&4&6&8\\\hline
E\,(\mathrm{kJ})&0&18&42&63&87
\end{array}$$

Calculate the average power in each interval and the overall one.

![](fig/physics-08-55.svg "232x165")
>>> soluzione
**Intervals.**  Each interval lasts $120\un{s}$. The energy changes are $18,24,21,24\,\mathrm{kJ}$.

$$P_1=\frac{18000}{120}=150\un{W},
\quad
P_2=200\un{W},$$

$$P_3=175\un{W},
\quad
P_4=200\un{W}.$$

**Overall average.**

$$P_{med}=\frac{87000}{480}=181.25\un{W}.$$

The overall average is weighted by the durations; here the equal durations also allow the arithmetic mean of the four values.
:::

::: esercizio Power of a car against the air [avanzato]
The aerodynamic force on a car is $F_d=cv^2$ with $c=0.40\un{kg/m}$. Calculate the power needed to overcome the aerodynamic drag alone at $20\un{m/s}$ and at $30\un{m/s}$. Compare the results.

![](fig/physics-08-56.svg "235x51")
>>> soluzione
**Relation.**  The power is

$$P=F_dv=cv^3.$$

**A $20\un{m/s}$.**

$$P_{20}=0.40(20)^3=3.20\un{kW}.$$

**A $30\un{m/s}$.**

$$P_{30}=0.40(30)^3=10.8\un{kW}.$$

**Comparison.**  The velocity grows by a factor $1.5$, the power by $1.5^3=3.375$. The figure concerns only aerodynamics, and leaves out rolling, gradient and engine efficiency.
:::

::: esercizio Climbing the stairs and estimating the power [medio]
A person of mass $72\un{kg}$ climbs a flight of stairs with a height difference of $4.5\un{m}$ in $8.0\un{s}$. Calculate the average mechanical power. If the metabolic efficiency is estimated at $24\%$, calculate the average metabolic power.

![](fig/physics-08-57.svg "220x121")
>>> soluzione
**Useful work.**

$$W=mgh=(72)(9.81)(4.5)=3.18\un{kJ}.$$

**Mechanical power.**

$$P_{mec}=\frac{W}{\Delta t}=\frac{3178}{8.0}=397\un{W}.$$

**Metabolic power.**

$$\eta=\frac{P_{mec}}{P_{met}},
\qquad
P_{met}=\frac{397}{0.24}=1.65\un{kW}.$$

This is an estimate: human efficiency depends on activity, technique and definition of the biological system.
:::

::: esercizio Solar panel and battery [base]
A panel supplies an average electrical power of $240\un{W}$ for $5.5\un{h}$. A regulator and a battery together store $78\%$ of the energy produced. Calculate the solar energy converted and the energy actually stored, in kilowatt-hours and megajoules.

![](fig/physics-08-58.svg "232x93")
>>> soluzione
**Energy produced.**

$$E_{prod}=(0.240\,\mathrm{kW})(5.5\,\mathrm{h})
=1.32\un{kW\,h}.$$

Since $1\un{kW\,h}=3.6\un{MJ}$,

$$E_{prod}=1.32(3.6)=4.75\un{MJ}.$$

**Energy stored.**

$$E_{acc}=0.78(1.32)=1.03\un{kW\,h}
=3.71\un{MJ}.$$
:::

::: esercizio Two motors, same work [base]
Two motors lift the same load, doing $48\un{kJ}$ of work. Motor A takes $12\un{s}$; motor B $30\un{s}$. A absorbs $5.0\un{kW}$ of electrical power, B $2.0\un{kW}$. Calculate the mechanical power and the efficiency of each.

![](fig/physics-08-59.svg "216x90")
>>> soluzione
**Motor A.**

$$P_{mec,A}=\frac{48\,\mathrm{kJ}}{12\,\mathrm{s}}=4.0\un{kW},
\qquad
\eta_A=\frac{4.0}{5.0}=0.80.$$

**Motor B.**

$$P_{mec,B}=\frac{48}{30}=1.6\un{kW},
\qquad
\eta_B=\frac{1.6}{2.0}=0.80.$$

**Conclusion.**  The motors have the same efficiency but different powers. A does the same work more rapidly and requires a greater input power.
:::

### Rotation, gravitation and modern applications {#rotazione-gravitazione-e-applicazioni-moderne}

::: esercizio Sphere and cylinder down a ramp [avanzato]
A solid sphere and a solid cylinder, with the same mass and the same radius, start from rest at the same height and roll without slipping. Determine which reaches the bottom with the greater speed and calculate $v/\sqrt{gh}$ for each. Use $I_{sfera}=\tfrac25MR^2$ and $I_{cil}=\tfrac12MR^2$.

![](fig/physics-08-60.svg "252x107")
>>> soluzione
**General balance.**  For pure rolling,

$$Mgh=\frac12Mv^2+\frac12I\frac{v^2}{R^2}.$$

**Solid sphere.**

$$Mgh=\frac12Mv^2\left(1+\frac25\right)=\frac7{10}Mv^2,$$

$$\frac{v_S}{\sqrt{gh}}=\sqrt{\frac{10}{7}}=1.195.$$

**Solid cylinder.**

$$Mgh=\frac12Mv^2\left(1+\frac12\right)=\frac34Mv^2,$$

$$\frac{v_C}{\sqrt{gh}}=\sqrt{\frac43}=1.155.$$

The sphere is faster because a smaller fraction of the energy goes into rotation.
:::

::: esercizio Energy stored in a flywheel [avanzato]
A flywheel has moment of inertia $18\un{kg\,m^2}$ and rotates at $1200\un{rev/min}$. Calculate the rotational kinetic energy. How much energy is given up if the velocity drops to $600\un{rev/min}$?

![](fig/physics-08-61.svg "136x133")
>>> soluzione
**Conversion.**  $1200\un{rev/min}$=20 $\mathrm{rev/s}$, so

$$\omega_1=40\pi=125.7\un{rad/s}.$$

A $600\un{rev/min}$, $\omega_2=20\pi=62.83\un{rad/s}$.

**Energies.**

$$K_1=\frac12(18)(125.7)^2=142\un{kJ},$$

$$K_2=\frac12(18)(62.83)^2=35.5\un{kJ}.$$

**Energy given up.**

$$\Delta E=K_1-K_2=106.6\un{kJ}.$$

Halving $\omega$ reduces the energy to a quarter.
:::

::: esercizio Escape velocity from the Moon [avanzato]
Using $M_L=7.35\times10^{22}\un{kg}$, $R_L=1.74\times10^{6}\un{m}$ and $G=6.674\times10^{-11}\un{N\,m^2/kg^2}$, calculate the ideal escape velocity from the lunar surface.

![](fig/physics-08-62.svg "161x147")
>>> soluzione
**Limiting balance.**  At the surface,

$$E_i=\frac12mv_{esc}^2-\frac{GM_Lm}{R_L}.$$

In the limiting case at infinity $K_f=0$ and $U_f=0$, so $E_i=0$.

**Formula.**

$$v_{esc}=\sqrt{\frac{2GM_L}{R_L}}.$$

**Calculation.**

$$v_{esc}=\sqrt{\frac{2(6.674\times10^{-11})(7.35\times10^{22})}{1.74\times10^6}}
=2.38\times10^{3}\un{m/s}.$$

Therefore $v_{esc}\approx2.38\un{km/s}$. The formula neglects rotation, atmosphere and subsequent propulsion.
:::

::: esercizio Energy of a satellite in circular orbit [avanzato]
A satellite of mass $m$ describes a circular orbit of radius $r$ around a planet of mass $M$. Derive the kinetic, potential and total energy as functions of $r$. Explain why the total mechanical energy of the orbit is negative.

![](fig/physics-08-63.svg "148x124")
>>> soluzione
**Radial dynamics.**

$$\frac{GMm}{r^2}=m\frac{v^2}{r},
\qquad v^2=\frac{GM}{r}.$$

**Kinetic energy.**

$$K=\frac12mv^2=\frac{GMm}{2r}.$$

**Potential energy.**

$$U=-\frac{GMm}{r}.$$

**Total energy.**

$$E=K+U=-\frac{GMm}{2r}.$$

It is negative because the orbit is bound: to take the satellite to infinity with zero final velocity a positive energy equal to $|E|$ must be supplied.
:::

::: esercizio Loss of kinetic energy in an inelastic collision [avanzato]
A cart of mass $2.0\un{kg}$ travels at $5.0\un{m/s}$ and hits a stationary cart of mass $3.0\un{kg}$. The carts stay joined. Calculate the common velocity, the initial and final kinetic energy and the energy transformed into other forms.

![](fig/physics-08-64.svg "182x79")
>>> soluzione
**Momentum.**  During the collision the external impulse is negligible:

$$m_1v_1=(m_1+m_2)v_f.$$

$$v_f=\frac{2.0(5.0)}{5.0}=2.0\un{m/s}.$$

**Energies.**

$$K_i=\frac12(2.0)(5.0)^2=25\un{J},$$

$$K_f=\frac12(5.0)(2.0)^2=10\un{J}.$$

**Transformation.**

$$E_{trasf}=K_i-K_f=15\un{J}.$$

Momentum is conserved in the isolated system; macroscopic kinetic energy is not. The total energy includes deformations, sound and heating.
:::

::: esercizio Energy of a photon and mass–energy equivalence [avanzato]
Calculate the energy of a photon of green light with frequency $f=5.5\times10^{14}\un{Hz}$ using $E=hf$, with $h=6.626\times10^{-34}\un{J\,s}$. Express the result in electronvolts too. Then calculate the rest energy associated with $1.0\un{\mu g}$ of mass using $E_0=mc^2$ and $c=2.998\times10^{8}\un{m/s}$.

![](fig/physics-08-65.svg "192x101")
>>> soluzione
**Photon.**

$$E=hf=(6.626\times10^{-34})(5.5\times10^{14})
=3.64\times10^{-19}\un{J}.$$

With $1\un{eV}=1.602\times10^{-19}\un{J}$,

$$E=\frac{3.64\times10^{-19}}{1.602\times10^{-19}}=2.28\un{eV}.$$

**Mass–energy.**  $1.0\un{\mu g}$=$1.0\times10^{-9}\un{kg}$:

$$E_0=mc^2=(1.0\times10^{-9})(2.998\times10^8)^2
=8.99\times10^{7}\un{J}.$$

**Caution.**  The two formulas belong to modern physics and do not derive from the classical mechanical balance. The calculation shows only orders of magnitude and units.
:::

### Summary problems: work and energy {#problemi-di-sintesi-lavoro-ed-energia}

::: esercizio Work of a linear force [base]
A one-dimensional force is $F_x(x)=4+3x$ in newtons, with $x$ in metres. Calculate the work from $x=0$ to $x=5\,\mathrm{m}$.
>>> soluzione
**Integral.**

$$W=\int_0^5(4+3x)\,dx=4(5)+\frac32(5)^2=57.5\un{J}.$$
:::

::: esercizio Work from a piecewise graph [base]
In the graph of $F_x$–$x$, the force increases linearly from 0 to $6\un{N}$ over the first $2\un{m}$, stays at $6\un{N}$ for $3\un{m}$ and then forms a negative triangle of base $1\un{m}$ and height $4\un{N}$. Calculate the total work.
>>> soluzione
**Algebraic area.**

$$W=\tfrac12(2)(6)+(3)(6)-\tfrac12(1)(4)=22.0\un{J}.$$
:::

::: esercizio Energy stored in a spring [base]
A spring of constant $240\un{N/m}$ is compressed by $0.18\un{m}$. Calculate the potential energy and the velocity given to a block of $0.80\un{kg}$ on a smooth plane.
>>> soluzione
**Spring.**  $U=\tfrac12kx^2=3.89\un{J}$.

**Conversion.**  $\tfrac12mv^2=U$, so $v=3.12\un{m/s}$.
:::

::: esercizio Equilibria in a double well [base]
A potential is $U(x)=2x^4-8x^2$ in joules, with $x$ in metres. Find the equilibrium points and classify them.
>>> soluzione
**Derivative.**  $dU/dx=8x^3-16x=8x(x^2-2)$, so $x=0,\pm\sqrt2\,\mathrm{m}$.

**Second derivative.**  $U”=24x^2-16$. At $x=0$ it is negative: unstable equilibrium. At $x=\pm\sqrt2$ it is $32>0$: two stable minima. The minimum value is $U=-8.00\un{J}$.
:::

::: esercizio Power during an acceleration [base]
A car of $1200\un{kg}$ accelerates at $1.5\un{m/s^2}$ when it is travelling at $20\un{m/s}$; the resistances are $350\un{N}$. Calculate the instantaneous mechanical power of the engine.
>>> soluzione
**Traction force.**  $F=ma+F_r=2150\un{N}$.

**Power.**  $P=Fv=4.30\times10^{4}\un{W}=43.0\un{kW}$.
:::

::: esercizio Efficiencies in cascade [base]
Three conversion stages have efficiencies of 88%, 92% and 75%. Calculate the overall efficiency and the useful energy obtained from $5.0\un{MJ}$.
>>> soluzione
**Product.**  $\eta=0.88\cdot0.92\cdot0.75=0.607$, that is, $60.7\%$.

**Useful energy.**  $E_u=\eta E_{in}=3036\un{kJ}=3.04\un{MJ}$.
:::

::: esercizio Descent with friction down a ramp [base]
A block starts from rest and descends a ramp of length $50\un{m}$ with height difference $12\un{m}$ and $\mu_k=0.08$. Calculate the final velocity.
>>> soluzione
**Works.**  $mgh-\mu_kmg\cos\theta\,L=\tfrac12mv^2$, with $\sin\theta=h/L$.

**Result.**  $v=\sqrt{2g[h-\mu_kL\cos\theta]}=12.6\un{m/s}$.
:::

::: esercizio Velocity at the bottom of a pendulum swing [base]
A pendulum of length $1.2\un{m}$ is released from rest at $35^\circ$ from the vertical. Calculate the velocity at the lowest point.
>>> soluzione
**Height difference.**  $\Delta h=L(1-\cos\theta)=0.217\un{m}$.

**Energy.**  $mg\Delta h=\tfrac12mv^2$, so $v=2.06\un{m/s}$.
:::

::: esercizio Electrical power of a pump [base]
A pump lifts water at a flow rate of $0.015\un{m^3/s}$ by $18\un{m}$. If the efficiency is 72%, calculate the electrical power required.
>>> soluzione
**Useful power.**  $P_u=\rho Qgh=2649\un{W}$.

**Input.**  $P_{in}=P_u/\eta=3679\un{W}=3.68\un{kW}$.
:::

::: esercizio Metabolic cost of a climb [medio]
A person of $65\un{kg}$ climbs by $300\un{m}$. With a muscular efficiency of 25%, estimate the minimum chemical energy in megajoules and kilocalories.
>>> soluzione
**Mechanical energy.**  $mgh=1.91\times10^{5}\un{J}$.

**Chemical energy.**  $E=mgh/0.25=7.65\times10^{5}\un{J}=0.765\un{MJ}$.

**Food equivalent.**  $E/4184=183\,\mathrm{kcal}$.
:::

::: esercizio Heating of the brakes [base]
A car of $1400\un{kg}$ slows down from $25\un{m/s}$ to $5\un{m/s}$ on a horizontal road. Estimate the energy transformed into internal energy of the brakes and of the surroundings.
>>> soluzione
**Kinetic decrease.**

$$\Delta E_{int}=\frac12m(v_i^2-v_f^2)=4.20\times10^{5}\un{J}=420\un{kJ}.$$

The result neglects the rotational energy of the wheels and aerodynamic drag.
:::

::: esercizio Two boundaries for the same process [avanzato]
A block slides and comes to rest on a rough table. Write the energy balance choosing (a) the block alone and (b) the block plus table as the system.
>>> soluzione
**Block alone.**  Friction is external and does negative work: $\Delta K=W_{attr}<0$.

**Block plus table.**  The friction forces at the contact are internal. The decrease in macroscopic kinetic energy becomes an increase in internal energy: $\Delta K+\Delta E_{int}=0$ if there are no exchanges with the outside.

**Interpretation.**  The two balances describe the same physics with different boundaries; the work of friction and the increase in internal energy must not be added in the same balance if they represent the same conversion.
:::

## Sources {#fonti}

The text, the formulas, the diagrams and the exercises of this chapter come from the course book, the *Dispensa di fisica* (sections 2.18, 3.1-3.9 and materials from sections 3.10, 3.11, 3.12), which can be read in Italian in the reader of the galaxy. For reading on the site the layout, the colours of the figures, the numbering and the position of some boxes and exercises have changed; the opening section is written for the planet of this unit.

Works cited in the text:

1. J. Coopersmith, *Energy, the Subtle Concept: The Discovery of Feynman’s Blocks from Leibniz to Einstein*, Oxford University Press, Oxford, 2010.
2. E. Mach, *The Science of Mechanics: A Critical and Historical Account of Its Development*, 4th English edition, Open Court, Chicago, 1919; original German edition, 1883.

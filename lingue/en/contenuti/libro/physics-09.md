---
unit: physics-09
titolo: Momentum and collisions
sottotitolo: Impulse, centre of mass, collisions and rockets
volume: Physics volume
fonte: Dispensa di fisica, section 2.19 and materials from sections 2.20, 2.22, 2.23, 3.10
origine: dispensa
---
## Before you start {#apertura}

Two modules slide in opposite directions along the same track and collide. Their kinetic energies are both positive and lose the information about the direction of motion, which is needed to predict what happens after the collision. Momentum is a vector and keeps that information.

The chapter deals with momentum and impulse, the centre of mass and the dynamics of systems of particles, elastic and inelastic collisions, systems of variable mass and the rocket. The exercises come from several points of the course notes: ballistic pendulum, carts, airbags, safety nets, ideal rockets. The chapter uses the [energy balance](unit:physics-08) to distinguish the collisions that conserve kinetic energy from those that transform it.

## Momentum and impulse {#s-2-19}

Momentum is

$$\vect p=m\vect v.$$

The impulse of a force is

::: legge Impulse-momentum theorem
$$\vect J=\int_{t_1}^{t_2}\vect F\,\dd t
=\Delta\vect p.$$
:::

Impulse holds together the intensity of the force and its duration. A moderate force applied for a long time can produce the same change in momentum as a very large force applied for a short time.

::: approfondimento Impulse as a sum of areas
If the force is measured at intervals $\Delta t$,

$$\vect J\approx\sum_k\vect F_k\Delta t.$$

With values at the ends of each interval,

$$\vect J\approx\sum_k
\frac{\vect F_k+\vect F_{k+1}}{2}\Delta t.$$

In the force-time graph rectangles or trapezia with a sign are added up. The change in momentum is the cumulative result of all these small impulses.
:::

### Centre of mass and dynamics of a system {#centro-di-massa-e-dinamica-di-un-sistema}

For particles of mass $m_i$ at positions $\vect r_i$, the centre of mass is

$$\vect R_{CM}=\frac{1}{M}\sum_i m_i\vect r_i,
\qquad M=\sum_i m_i.$$

Differentiating with respect to time, for constant total mass,

$$\vect P=M\vect V_{CM},
\qquad
M\vect a_{CM}=\sum\vect F_{\mathrm{ext}}.$$

Internal forces can change the relative motion of the parts, deform the system or transform energy, yet they cancel in the sum that determines the acceleration of the centre of mass. If the external impulse is negligible, the centre of mass moves on at constant velocity even during a violent collision.

![](fig/physics-09-01.svg "352x141")

### Elastic and inelastic collisions {#urti-elastici-e-anelastici}

In every collision we must first choose the system and estimate the external impulse during the short interval of interaction. If that impulse is negligible, the total momentum is conserved. The total kinetic energy then distinguishes the models:

- in an elastic collision momentum and kinetic energy are conserved;
- in an inelastic collision momentum is conserved, while a part of the kinetic energy becomes deformation, heat, sound or other internal energy;
- in a perfectly inelastic collision the bodies stay joined and share the final velocity.

For a perfectly inelastic collision in one dimension,

$$v_f=\frac{m_1v_{1i}+m_2v_{2i}}{m_1+m_2}.$$

The loss of kinetic energy is compatible with the conservation of total energy: it signals an internal transformation.

::: errore Conserving momentum is different from conserving velocity
Momentum is a vector and depends on mass. In an isolated system it can stay constant while the velocities of the single bodies change drastically. In two-dimensional collisions the components of momentum must be conserved separately.
:::

### Systems of variable mass and the rocket {#sistemi-a-massa-variabile-e-razzo}

Simply writing $F=m\,\dd v/\dd t$ for the rocket alone is insufficient, because matter and momentum cross the boundary of the system. Considering the rocket together with a small mass of expelled propellant, in the absence of external forces we obtain

$$M\,\dd v=-u\,\dd M,$$

where $u>0$ is the magnitude of the velocity of the gases relative to the rocket and $\dd M<0$. Integrating between initial mass $M_i$ and final mass $M_f$,

::: legge Ideal rocket equation
$$\Delta v=u\ln\!\left(\frac{M_i}{M_f}\right).$$
:::

The ideal instantaneous thrust is $T=u(-\dot M)$. Gravity, aerodynamic drag, changes in $u$, attitude and trajectory require a complete differential equation; the logarithmic formula gives the ideal propulsive contribution.

::: esempio Mass ratio and velocity increment
An engine expels gas at $u=2.50\un{km/s}$ and the vehicle goes from $M_i$ to $M_f=M_i/3$. In the ideal model,

$$\Delta v=u\ln3=(2.50)(1.099)=2.75\un{km/s}.$$

Doubling the mass ratio does not in general double $\Delta v$: the dependence is logarithmic. For this reason multiple stages and high exhaust velocity are central to the design of launchers.
:::

::: quotidiano Seat belts, airbags and crumple zones
To stop a passenger with a given change in momentum a certain impulse is needed. Increasing the stopping time reduces the average force required. Seat belt, airbag and controlled deformation of the vehicle lengthen the interval and spread the forces over more suitable areas of the body. The change in velocity stays the same and becomes less abrupt.
:::

::: storia Collisions, momentum and isolated systems
The study of collisions between spheres, pendulums and moving bodies came before the compact formulation of momentum. Huygens analysed elastic collisions; Newton organised these results within the framework of the principles of motion and of mutual interactions  [1](#fonti). Conservation concerns the sum: when the external impulse is negligible, the momentum of each body can change, and the internal changes balance in the total of the system.
:::

## Glossary {#glossario}

- **Impulse**: Integral of the force over time, equal to the change in momentum.
- **Momentum**: Product $m\vect v$ for a particle of constant mass.

## Exercises {#esercizi}

The exercises follow those of the course notes. Every solution is hidden until you open it: first try to set up the problem on your own.

### Impulse, collisions and rotation {#impulso-urti-e-rotazione}

::: esercizio Impulse and change in velocity [medio]
An average force of $120\un{N}$, directed along the positive direction of the axis, acts for $0.25\un{s}$ on a mass of $2\un{kg}$ that initially has velocity $-4\un{m/s}$. Find the impulse and the final velocity.

![The impulse is the area under the force-time graph.](fig/physics-09-02.svg "266x329")
>>> soluzione
**Impulse.**  For a constant average force:

$$J=F_m\Delta t=120\cdot0.25=30\un{N\,s}.$$

**Initial momentum.**

$$p_i=mv_i=2(-4)=-8\un{kg\,m/s}.$$

**Impulse-momentum theorem.**

$$J=p_f-p_i\Rightarrow p_f=p_i+J=-8+30=22\un{kg\,m/s}.$$

**Final velocity.**

$$v_f=\frac{p_f}{m}=\frac{22}{2}=11\un{m/s}.$$

Without integrals, the impulse is the rectangular area $F_m\Delta t$; for variable forces small rectangles or trapezia are added up.
:::

::: esercizio Perfectly inelastic collision [medio]
A mass of $2\un{kg}$ travels at $6\un{m/s}$ and collides head-on with a mass of $3\un{kg}$ that travels at $-2\un{m/s}$. The bodies stay joined. Find the final velocity.

![The total momentum is calculated with the signs of the velocities.](fig/physics-09-03.svg "263x101")
>>> soluzione
**Axis.**  Positive in the initial direction of the 2 kg mass. Then $v_1=+6$ m/s and $v_2=-2$ m/s.

**Conservation of momentum.**

$$m_1v_1+m_2v_2=(m_1+m_2)v_f.$$

**Substitution.**

$$2(6)+3(-2)=5v_f\Rightarrow 12-6=5v_f.$$

**Common velocity.**

$$v_f=1.2\un{m/s}.$$

The positive sign indicates that the joined system continues in the initial direction of the first mass.
:::

::: esercizio Recoil [medio]
A bullet of $0.020\un{kg}$ leaves a rifle of $4.0\un{kg}$ with velocity $400\un{m/s}$ measured with respect to the ground. The system was initially at rest. Find the recoil velocity.

![The total momentum is calculated with the signs of the velocities.](fig/physics-09-04.svg "263x101")
>>> soluzione
**Initial momentum.**  The system is at rest, so $p_{tot,i}=0$.

**Conservation.**

$$m_pv_p+m_fv_f=0.$$

**Velocity of the rifle.**

$$v_f=-\frac{m_pv_p}{m_f}=-\frac{0.020\cdot400}{4.0}=-2.0\un{m/s}.$$

**Interpretation.**  The negative sign indicates a recoil in the direction opposite to the bullet. The rifle has a much smaller speed because it has a much larger mass.
:::

### Cross-topic and modelling problems {#problemi-trasversali-e-di-modellizzazione}

::: esercizio Elastic collision between two carts [avanzato]
A cart of mass $2\un{kg}$ travels at $5\un{m/s}$ and collides elastically, along a straight line, with a cart at rest of mass $3\un{kg}$. Find the final velocities and check both conservation laws.

![In an elastic collision in one dimension both momentum and kinetic energy must be conserved.](fig/physics-09-05.svg "249x117")
>>> soluzione
**Conservation equations.**

$$2\cdot5=2v_1'+3v_2',$$

$$\frac12(2)5^2=\frac12(2)v_1'^2+\frac12(3)v_2'^2.$$

Solving the system for the non-trivial solution we obtain

$$v_1'=-1\un{m/s},
\qquad
v_2'=4\un{m/s}.$$

**Check of the momentum.**

$$p_i=2\cdot5=10\un{kg\,m/s},$$

$$p_f=2(-1)+3(4)=10\un{kg\,m/s}.$$

**Check of the kinetic energy.**

$$K_i=\frac12(2)25=25\un{J},$$

$$K_f=\frac12(2)1+\frac12(3)16=1+24=25\un{J}.$$

The lighter cart bounces back, while the heavier one moves forward.
:::

::: esercizio Ballistic pendulum [avanzato]
A bullet of mass $0.020\un{kg}$ travels at $300\un{m/s}$ and lodges in a block of mass $0.980\un{kg}$ hung from a string of length $2.5\un{m}$. Find the velocity just after the collision, the height reached and the maximum angle with respect to the vertical.

![The ballistic pendulum requires two successive models: momentum during the collision, energy during the rise.](fig/physics-09-06.svg "266x139")
>>> soluzione
**Collision.**  During the very short collision the horizontal momentum is conserved, while the kinetic energy decreases:

$$(0.020)(300)=(0.020+0.980)V.$$

The total mass is $1.000\un{kg}$, so

$$V=6.00\un{m/s}.$$

**Rise.**  After the collision, the mechanical energy of the block-bullet system is conserved:

$$\frac12MV^2=Mgh
\Rightarrow
h=\frac{V^2}{2g}=1.83\un{m}.$$

**Geometry of the pendulum.**

$$h=L(1-\cos\theta),$$

so

$$\cos\theta=1-\frac{1.83}{2.5}=0.266,
\qquad
\theta=74.6^\circ.$$

Using the conservation of energy during the collision would be wrong, because the bullet stays in the block and part of the macroscopic kinetic energy is converted into internal energy and deformation.
:::

::: esercizio A person walking on a boat [medio]
A person of mass $60\un{kg}$ walks $3.0\un{m}$ to the right with respect to a boat of mass $140\un{kg}$. The boat floats in calm water and the external horizontal forces are negligible. Find the displacement of the boat and that of the person with respect to the shore.

![Without an external horizontal force, person and boat move in opposite directions keeping the centre of mass still.](fig/physics-09-07.svg "291x153")
>>> soluzione
**Variable.**  Let $x_B$ be the displacement of the boat with respect to the shore, positive to the right. Since the person advances by $3$ m with respect to the boat, their displacement with respect to the shore is

$$x_P=x_B+3.$$

**Centre of mass.**  Without an external horizontal force, the centre of mass does not move:

$$140x_B+60x_P=0.$$

Substituting $x_P$:

$$140x_B+60(x_B+3)=0.$$

**Solution.**

$$200x_B=-180
\Rightarrow
x_B=-0.90\un{m}.$$

With respect to the shore the person moves by

$$x_P=-0.90+3.00=2.10\un{m}.$$

The boat moves back: the two displacements have opposite directions and are weighted by the masses.
:::

::: esercizio Expulsion of a package from a cart [avanzato]
A cart with its package has total mass $10\un{kg}$ and is initially at rest on a horizontal track. The package of mass $2\un{kg}$ is expelled backwards with velocity $5\un{m/s}$ relative to the cart. Find the velocities of the cart and of the package with respect to the ground.

![When the package is expelled, the velocities with respect to the ground must be obtained from the relative velocity stated.](fig/physics-09-08.svg "338x123")
>>> soluzione
**Final masses.**  After the expulsion the cart has mass

$$m_c=10-2=8\un{kg}.$$

**Relation between the velocities.**  If $v_c$ is positive forwards, the phrase “$5$ m/s backwards relative to the cart” means

$$v_p-v_c=-5
\Rightarrow
v_p=v_c-5.$$

**Conservation of momentum.**

$$0=8v_c+2v_p.$$

Substituting:

$$0=8v_c+2(v_c-5)=10v_c-10,$$

so

$$v_c=1.0\un{m/s}.$$

**Velocity of the package.**

$$v_p=1.0-5.0=-4.0\un{m/s}.$$

The relative value cannot be entered directly into the conservation of momentum: it must first be turned into a velocity with respect to the same inertial frame.
:::

::: esercizio Triangular impulse of an airbag [avanzato]
A passenger of mass $70\un{kg}$ travels at $15\un{m/s}$. In a one-dimensional model, we assume that the resultant horizontal force exerted by the restraint system is opposite to the motion and has a triangular profile: zero at the start, a peak of $6.0\un{kN}$ and back to zero after $0.12\un{s}$. Calculate the impulse and the final velocity. What peak would be needed, with the same duration and shape, to stop the passenger?

![For a triangular impulse, the area is half the product of peak and duration.](fig/physics-09-09.svg "237x251")
>>> soluzione
**Area and sign of the graph.**  The magnitude of the impulse is the area of the triangle:

$$|J_x|=\frac12F_{max}\Delta t
=\frac12(6000)(0.12)
=360\un{N\,s}.$$

Taking the direction of the initial motion as positive, the impulse is opposite and therefore $J_x=-360\un{N\,s}$.

**Final momentum.**

$$p_{f,x}=p_{i,x}+J_x
=70(15)-360
=690\un{kg\,m/s}.$$

**Final velocity.**

$$v_f=\frac{690}{70}=9.86\un{m/s}.$$

The given peak reduces the velocity, and the passenger is still moving.

**Peak needed for the stop.**  An impulse of magnitude $mv_i=1050$ N s is required:

$$1050=\frac12F_{max,stop}(0.12),$$

$$F_{max,stop}=1.75\times10^{4}\un{N}=17.5\un{kN}.$$

The time profile of the force matters: for the same peak and duration, a triangle supplies half the impulse of a rectangle.
:::

### Summary problems: dynamics {#problemi-di-sintesi-dinamica}

::: esercizio Centre of mass of two carts [base]
Two carts of masses $3.0\un{kg}$ and $5.0\un{kg}$ are at the coordinates $-2.0\,\mathrm{m}$ and $4.0\,\mathrm{m}$. Calculate the centre of mass.
>>> soluzione
**Weighted average.**

$$x_{CM}=\frac{3(-2)+5(4)}{3+5}=1.75\un{m}.$$

The centre is closer to the more massive cart.
:::

::: esercizio Impulse of a safety net [base]
A net exerts an average force of $850\un{N}$ for $0.12\un{s}$ on a person of $75\un{kg}$. Calculate the impulse and the change in velocity along the direction of the force.
>>> soluzione
**Impulse.**  $J=F_{med}\Delta t=102\un{N\,s}$.

**Momentum.**  $J=m\Delta v$, hence $\Delta v=1.36\un{m/s}$.
:::

::: esercizio Completely inelastic collision [medio]
A body of $2.0\un{kg}$ at $6.0\un{m/s}$ collides head-on with a body of $3.0\un{kg}$ that moves at $-1.0\un{m/s}$. The bodies stay joined. Calculate the final velocity and the loss of kinetic energy.
>>> soluzione
**Momentum.**  $v_f=(2\cdot6+3\cdot(-1))/5=1.80\un{m/s}$.

**Energy.**  $K_i=37.5\un{J}$, $K_f=8.10\un{J}$; the decrease is $29.4\un{J}$, converted into internal energy and deformation.
:::

::: esercizio Elastic collision with a target at rest [base]
A mass $1.5\un{kg}$ at $8\un{m/s}$ collides elastically with a mass at rest of $4\un{kg}$. Calculate the final velocities in one dimension.
>>> soluzione
**Elastic formulas.**

$$v_1=\frac{m_1-m_2}{m_1+m_2}u_1=-3.64\un{m/s},
\quad
v_2=\frac{2m_1}{m_1+m_2}u_1=4.36\un{m/s}.$$

The first body bounces back because it meets a larger mass.
:::

::: esercizio Velocity increment of an ideal rocket [base]
A rocket expels gas at a relative velocity $2800\un{m/s}$ and has mass ratio $m_0/m_f=4.5$. Calculate the ideal velocity increment, neglecting gravity and drag.
>>> soluzione
**Tsiolkovsky equation.**

$$\Delta v=v_e\ln\frac{m_0}{m_f}=4211\un{m/s}.$$

The result depends logarithmically on the mass ratio.
:::

### Summary problems: work and energy {#problemi-di-sintesi-lavoro-ed-energia}

::: esercizio Energy lost in a sticking collision [base]
A mass of $1.0\un{kg}$ at $5.0\un{m/s}$ sticks to a mass at rest of $2.0\un{kg}$. Calculate the final velocity and the fraction of kinetic energy lost.
>>> soluzione
**Momentum.**  $v_f=5/3=1.67\un{m/s}$.

**Energies.**  $K_i=12.5\,\mathrm{J}$, $K_f=4.17\un{J}$. The loss is $8.33\un{J}$, equal to $66.7\%$.
:::

## Sources {#fonti}

The text, the formulas, the diagrams and the exercises of this chapter come from the course notes, the *Dispensa di fisica* (section 2.19 and materials from sections 2.20, 2.22, 2.23, 3.10), which can be read in Italian in the reader of the galaxy. For reading on the site the layout, the colours of the figures, the numbering and the position of some boxes and exercises have changed; the opening section is written for the planet of this unit.

Works cited in the text:

1. I. Newton, *The Principia: Mathematical Principles of Natural Philosophy*, new translation by I. B. Cohen and A. Whitman, University of California Press, Berkeley, 1999; original Latin edition, London, 1687.

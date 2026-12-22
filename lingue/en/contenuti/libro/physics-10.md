---
unit: physics-10
titolo: Rotation and moment of inertia
sottotitolo: Angular kinematics, rigid bodies and angular momentum
volume: Physics volume
fonte: Dispensa di fisica, sections 2.20.1, 2.20.2 and materials from sections 2.22, 2.23, 3.10
origine: dispensa
---
## Before you start {#apertura}

On a rotating arm of the station a mass is moved towards the end. The total mass stays the same, and yet the arm responds more slowly when we try to speed up its rotation. The quantity that describes this response takes account of how the mass is distributed with respect to the axis.

The chapter deals with angular kinematics, rigid bodies, the moment of inertia and the conservation of angular momentum. The sections added for the site collect the moments of inertia of the most common bodies, the parallel axis theorem, rotational energy and rolling. The chapter on [torques and levers](unit:physics-11) completes the picture with the equilibrium of extended bodies.

## Angular kinematics and rigid bodies {#s-2-20-1}

For a rotation about a fixed axis, the angle $\theta$, the angular velocity $\omega$ and the angular acceleration $\alpha$ are linked by

$$\omega=\frac{\dd\theta}{\dd t},\qquad
\alpha=\frac{\dd\omega}{\dd t}.$$

If $\alpha$ is constant, the relations have the same structure as those of straight-line motion with constant acceleration:

$$\omega=\omega_0+\alpha t,
\qquad
\theta-\theta_0=\omega_0t+\frac12\alpha t^2,
\qquad
\omega^2-\omega_0^2=2\alpha(\theta-\theta_0).$$

For a point at a distance $r_\perp$ from the axis,

$$v=r_\perp\omega,
\qquad
a_t=r_\perp\alpha,
\qquad
a_n=r_\perp\omega^2.$$

The distribution of the mass enters through the moment of inertia

$$I=\int r_\perp^2\,\dd m.$$

Mass placed far from the axis contributes quadratically.

::: approfondimento Proof: from the second law to $\tau=I\alpha$
**Assumptions.** The body is rigid, rotates about a fixed axis, and every element of mass shares the same angular acceleration $\alpha$.

**Steps.** For the element $\dd m$, the tangential component of the force is $\dd F_t=\dd m\,r_\perp\alpha$. The elementary torque is

$$\dd\tau=r_\perp\dd F_t=r_\perp^2\alpha\,\dd m.$$

Integrating over the whole body,

$$\tau_{\mathrm{ext}}=\alpha\int r_\perp^2\,\dd m=I\alpha.$$

**Physical meaning.** In rotation $I$ plays the role that mass plays in translation: it measures the resistance to a change of angular velocity.

**Limits of validity.** The scalar form holds for a fixed axis and for the component of the torque along that axis. General rotation in three dimensions requires the inertia tensor and more complete vector relations.
:::

## Conservation of angular momentum {#s-2-20-2}

If the net external torque with respect to an axis is zero,

$$L=I\omega=\text{constant}.$$

A skater who draws in their arms towards the axis reduces $I$ and increases $\omega$: the mass is redistributed, and the total angular momentum stays the same.

![Conservation concerns the system and requires a negligible external torque with respect to the axis considered.](fig/physics-10-01.svg "418x181")

An external couple perpendicular to $\vect L$ changes its direction without instantaneously changing its magnitude. In a regular precession about a fixed axis,

$$\frac{\dd\vect L}{\dd t}=\vect\Omega\times\vect L,
\qquad
\tau=\Omega L\sin\theta,$$

where $\theta$ is the angle between $\vect L$ and the axis of precession. For $\sin\theta\ne0$,

$$\Omega=\frac{\tau}{L\sin\theta}.$$

The relation $\Omega=\tau/L$ is therefore the special case $\theta=90^\circ$.

For a symmetric top that spins rapidly, the angular momentum lies approximately along the axis of the body. If the centre of mass is at a distance $d$ from the pivot, the torque of gravity has magnitude $mgd\sin\theta$ and the slow precession satisfies

$$\Omega\simeq\frac{mgd}{L}\simeq\frac{mgd}{I\omega}.$$

Here $I$ is the moment of inertia about the spin axis and $\omega$ the angular velocity of spin. The approximation neglects the contribution of precession to the angular momentum and leaves out nutation and the general motions of the rigid body.

## Notable moments of inertia {#g-momenti-notevoli}

The moment of inertia $I=\int r_\perp^2\,\dd m$ depends on the mass of the body, on its shape and on the position of the axis. For homogeneous bodies of simple shape the integral is calculated once and for all, and the result is written as $I=k\,MR^2$ or $I=k\,ML^2$, with a numerical coefficient $k$ that sums up the distribution of the mass.

| Homogeneous body | Axis | Moment of inertia |
|---|---|---|
| Ring or thin cylindrical shell of radius $R$ | axis of symmetry | $MR^2$ |
| Disc or solid cylinder of radius $R$ | axis of symmetry | $\tfrac12MR^2$ |
| Solid sphere of radius $R$ | a diameter | $\tfrac25MR^2$ |
| Thin spherical shell of radius $R$ | a diameter | $\tfrac23MR^2$ |
| Thin rod of length $L$ | perpendicular, through the centre | $\tfrac1{12}ML^2$ |
| Thin rod of length $L$ | perpendicular, through one end | $\tfrac13ML^2$ |

Comparing the ring with the disc shows how much the distribution matters: for the same mass and radius, the ring has all its mass at the greatest distance from the axis and a moment of inertia twice that of the disc.

::: legge Parallel axis theorem
If $I_\mathrm{cm}$ is the moment of inertia with respect to an axis through the centre of mass, the moment with respect to a parallel axis at a distance $d$ is
$$I=I_\mathrm{cm}+Md^2.$$
:::

The theorem, attributed to Steiner, follows from the definition. If the position of each element with respect to the new axis is written as the sum of the position of the centre of mass and of the relative position, the mixed term vanishes because the centre of mass is the weighted average of the positions. For a rod of $1.2\un{kg}$, $0.90\un{m}$ long, we obtain, with respect to one end, $I=\tfrac1{12}ML^2+M(L/2)^2=0.081+0.243=0.324\un{kg\,m^2}$, the same value as $\tfrac13ML^2$ in the table. The smallest moment of inertia, among all parallel axes, is the one through the centre of mass.

## Rotational energy and rolling {#g-rotolamento}

Every element of a body that rotates about a fixed axis with angular velocity $\omega$ has speed $r_\perp\omega$. Adding up the kinetic energies of the elements:

$$K_\mathrm{rot}=\int\tfrac12(r_\perp\omega)^2\,\dd m=\tfrac12I\omega^2.$$

A steel flywheel in the shape of a disc, of $20\un{kg}$ and radius $0.25\un{m}$, has $I=\tfrac12MR^2=0.625\un{kg\,m^2}$. At $3000$ revolutions per minute, that is, $\omega\simeq314\un{rad/s}$, it stores $K\simeq3.1\times10^{4}\un{J}$, the energy needed to lift one tonne by about three metres.

A body that rolls without slipping has a point of contact that is instantaneously at rest, so the velocity of the centre and the angular velocity are linked by $v=R\omega$. Its kinetic energy is the sum of a term of translation of the centre of mass and of one of rotation about the centre of mass:

$$K=\tfrac12Mv^2+\tfrac12I_\mathrm{cm}\omega^2=\tfrac12Mv^2\left(1+\frac{I_\mathrm{cm}}{MR^2}\right).$$

The static friction that prevents slipping acts on a point at rest and does no work, so mechanical energy is conserved. A body that descends by a height $h$ starting from rest reaches the speed

$$v=\sqrt{\frac{2gh}{1+I_\mathrm{cm}/(MR^2)}}.$$

::: esempio The race of the rolling bodies
A solid sphere, a solid cylinder and a ring roll down the same inclined plane through a drop of $1.0\un{m}$. With $I_\mathrm{cm}/(MR^2)$ equal to $0.4$, $0.5$ and $1$ we obtain final speeds of about $3.74$, $3.62$ and $3.13\un{m/s}$. A block that slid without friction would arrive at $4.43\un{m/s}$. The order of arrival is independent of the mass and of the radius and depends only on how the mass is distributed. The sphere wins because it assigns the smallest fraction of the available energy to rotation.
:::

::: esercizio A falling rod [medio]
A homogeneous rod $1.0\un{m}$ long, hinged without friction at one end, is released from rest in a horizontal position. Calculate the angular velocity when it passes through the vertical and the speed of the free end.
>>> soluzione
The centre of mass descends by $L/2$. Conservation of energy gives $Mg\,L/2=\tfrac12\cdot\tfrac13ML^2\omega^2$, so $\omega=\sqrt{3g/L}\simeq5.42\un{rad/s}$. The free end moves at $v=L\omega\simeq5.42\un{m/s}$, faster than a body that has fallen freely from the same height as the centre of mass.
:::

::: esercizio Energy of a rolling disc [base]
What fraction of the kinetic energy of a solid cylinder that rolls without slipping is rotational energy?
>>> soluzione
With $I_\mathrm{cm}=\tfrac12MR^2$ and $\omega=v/R$, the rotational energy is $\tfrac14Mv^2$ and the translational energy $\tfrac12Mv^2$. The rotational fraction is $\tfrac14/\tfrac34=1/3$.
:::

::: esercizio Flywheel and braking [medio]
The flywheel of the example in the text slows down from $3000$ to $1500$ revolutions per minute. How much energy does it give up? If it gives it up in $20\un{s}$, what average power does it supply?
>>> soluzione
The energy is proportional to $\omega^2$: when the angular velocity is halved a quarter of the initial energy is left. The flywheel therefore gives up $\tfrac34\cdot3.08\times10^{4}\un{J}\simeq2.3\times10^{4}\un{J}$, with an average power of about $1.2\un{kW}$.
:::

## Exercises {#esercizi}

The exercises follow those of the course notes. Every solution is hidden until you open it: first try to set up the problem on your own.

### Impulse, collisions and rotation {#impulso-urti-e-rotazione}

::: esercizio Tangential angular momentum [medio]
A particle of $2\un{kg}$ is $1.5\un{m}$ from the pole and moves tangentially at $4\un{m/s}$. Find $L$.

![For a tangential velocity, $\vect r$ and $\vect v$ are perpendicular.](fig/physics-10-02.svg "198x173")
>>> soluzione
**Geometry.**  The velocity is tangential, so $\vect r\perp\vect v$ and $\sin90^\circ=1$.

**Formula.**

$$L=|\vect r\times m\vect v|=mrv.$$

**Calculation.**

$$L=2\cdot1.5\cdot4=12\un{kg\,m^2/s}.$$

The direction is found with the right-hand rule applied from $\vect r$ to $\vect v$.
:::

::: esercizio Maximum tension in rotation [avanzato]
A stone of $0.50\un{kg}$ slides on a smooth horizontal plane and is tied to a string that constrains it to a circle of radius $1.2\un{m}$. The plane supports the weight; the horizontal string withstands $60\un{N}$ at most. Find the maximum speed.

![The velocity is tangent; the radial arrow indicates the quantity directed towards the centre, specified in the label.](fig/physics-10-03.svg "161x220")
>>> soluzione
**Radial equation.**  The tension supplies the centripetal force:

$$T=m\frac{v^2}{r}.$$

**Limiting condition.**  We set $T=T_{max}=60$ N:

$$v_{max}=\sqrt{\frac{T_{max}r}{m}}.$$

**Calculation.**

$$v_{max}=\sqrt{\frac{60\cdot1.2}{0.50}}=\sqrt{144}=12\un{m/s}.$$

A greater speed would require a tension above the limit of the string.
:::

### Cross-topic and modelling problems {#problemi-trasversali-e-di-modellizzazione}

::: esercizio Atwood machine with a massive pulley [avanzato]
Two masses $m_1=2\un{kg}$ and $m_2=4\un{kg}$ are connected by an ideal string that does not slip on a pulley in the shape of a uniform disc of mass $M=2\un{kg}$. The axle is frictionless. Find the acceleration and the tensions on the two sides.

![A pulley with inertia requires a difference between the tensions to accelerate its own rotation.](fig/physics-10-04.svg "217x157")
>>> soluzione
**Equations of the masses.**  If $m_2$ descends and $m_1$ rises:

$$T_1-m_1g=m_1a,
\qquad
m_2g-T_2=m_2a.$$

**Rotation of the pulley.**

$$(T_2-T_1)R=I\alpha.$$

For a disc $I=\frac12MR^2$ and, without slipping, $\alpha=a/R$. Hence

$$T_2-T_1=\frac12Ma.$$

**Acceleration.**  Adding the three relations:

$$(m_2-m_1)g=\left(m_1+m_2+\frac12M\right)a.$$

Therefore

$$a=\frac{(4-2)9.81}{2+4+1}=2.80\un{m/s^2}.$$

**Tensions.**

$$T_1=m_1(g+a)=2(9.81+2.80)=25.2\un{N},$$

$$T_2=m_2(g-a)=4(9.81-2.80)=28.0\un{N}.$$

The tensions differ: their difference produces the torque needed to accelerate the pulley.
:::

### Summary problems: dynamics {#problemi-di-sintesi-dinamica}

::: esercizio Rolling solid cylinder [base]
A solid cylinder starts from rest and rolls without slipping through a drop of $1.8\un{m}$. Calculate the final speed.
>>> soluzione
**Energy.**  $mgh=\tfrac12mv^2+\tfrac12(\tfrac12mR^2)(v^2/R^2)=\tfrac34mv^2$.

**Speed.**  $v=\sqrt{4gh/3}=4.85\un{m/s}$.
:::

### Summary problems: work and energy {#problemi-di-sintesi-lavoro-ed-energia}

::: esercizio Work of a constant torque [base]
A rotor has $I=0.35\un{kg\,m^2}$ and initial angular velocity $4\un{rad/s}$. A constant torque $3\un{N\,m}$ acts through $8\un{rad}$. Calculate $\omega_f$.
>>> soluzione
**Rotational work.**  $\tau\Delta\theta=\tfrac12I(\omega_f^2-\omega_0^2)$.

**Result.**  $\omega_f=12.4\un{rad/s}$.
:::

::: esercizio Rolling solid sphere [medio]
A solid sphere starts from rest and rolls without slipping through a drop of $2\un{m}$. With $I=\tfrac25mR^2$, calculate the final speed.
>>> soluzione
**Energy.**  $mgh=\tfrac12mv^2+\tfrac12(\tfrac25mR^2)(v^2/R^2)=\tfrac7{10}mv^2$.

**Speed.**  $v=\sqrt{10gh/7}=5.29\un{m/s}$.
:::

## Sources {#fonti}

The text, the formulas, the diagrams and the exercises of this chapter come from the course notes, the *Dispensa di fisica* (sections 2.20.1, 2.20.2 and materials from sections 2.22, 2.23, 3.10), which can be read in Italian in the reader of the galaxy. For reading on the site the layout, the colours of the figures, the numbering and the position of some boxes and exercises have changed; the opening section is written for the planet of this unit.

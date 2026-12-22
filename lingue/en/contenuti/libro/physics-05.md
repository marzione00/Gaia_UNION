---
unit: physics-05
titolo: Trajectories and projectiles
sottotitolo: Motion in the plane, circular motion and relative motion
volume: Physics volume
fonte: Dispensa di fisica, sections 1.12-1.13, 1.15, 1.17, 1.19-1.20 and materials from sections 1.21, 1.22, 1.23, 1.24
origine: dispensa
---
## Before you start {#apertura}

A sample must clear an obstacle and reach a target. The station chooses the speed and the inclination of the launch, and whoever plans it must estimate the trajectory, stating which effects are neglected, starting with air resistance. In the ideal model the horizontal motion is uniform, the vertical one has constant acceleration, and the two components share the same time.

The chapter extends kinematics to the plane: projectile motion, uniform circular motion, tangential and normal components of the acceleration, relative motion, limits of the idealisations and validity of the model with respect to measurements. At the end come the case studies, the summary examples and the annotated list of formulas of the whole of kinematics. The next chapter passes from the description of motion to its causes with [Newton’s laws](unit:physics-06).

## Projectile motion: two motions that happen together {#s-1-12}

In an ideal oblique launch, without air resistance, the horizontal motion is uniform and the vertical one is uniformly accelerated:

$$x(t)=x_0+v_0\cos\theta\,t,$$

$$y(t)=y_0+v_0\sin\theta\,t-\frac12gt^2.$$

The trajectory is a parabola because eliminating $t$ gives a quadratic function of $x$.

The useful principle is the independence of the components: gravity changes the vertical velocity and leaves the horizontal one alone. The two evolutions share the same time.

![](fig/physics-05-01.svg "307x205")

::: quotidiano Sport, water jets and safety
The ideal trajectory helps to understand a shot in basketball, the jet of a sprinkler or an object that falls from a vehicle. In real sport rotation, aerodynamics, the size of the object and the movement of the athlete come into play. The parabolic model gives a basis; the deviations indicate which additional effects must be included.
:::

## Uniform circular motion {#s-1-13}

In uniform circular motion the magnitude of the velocity is constant, while its direction changes continuously. For this reason the acceleration is not zero. The velocity is tangent to the circle; the acceleration is directed towards the centre:

::: legge Centripetal acceleration
$$a_c=\frac{v^2}{r}=\omega^2r.$$
:::

The angular quantities are linked by

$$v=\omega r,
\qquad
\omega=\frac{2\pi}{T}=2\pi f.$$

::: approfondimento Why an acceleration appears even if the speedometer does not change
Consider two velocities of equal magnitude $v$, separated by a small angle $\Delta\theta$. The change $\Delta\vect v$ is the difference between two almost equal vectors and points roughly towards the centre. For small angles, its magnitude is

$$|\Delta\vect v|\approx v\Delta\theta.$$

During $\Delta t$, $\Delta\theta\approx(v/r)\Delta t$. So

$$\frac{|\Delta\vect v|}{\Delta t}\approx
v\frac{v}{r}=\frac{v^2}{r}.$$

The formula arises from comparing two velocity vectors at neighbouring instants, without the need for a formal derivation.
:::

::: quotidiano A bend in a car
During a bend at almost constant speed, the speedometer can show the same value, and yet the passengers feel the change of direction. The road and the tyres must produce an acceleration towards the centre of the bend. For the same radius, doubling the speed makes $v^2/r$ four times as large.
:::

::: storia Huygens and the acceleration towards the centre
In the *Horologium Oscillatorium* of 1673 Huygens studied the pendulum and circular motion, showing that the continuous deviation from a straight trajectory requires an acceleration directed towards the centre  [1](#fonti). The result comes before the modern vector form: today we write it $a_c=v^2/r$, while historically it arose from geometrical reasoning on arcs, chords and deviations accumulated over short intervals.
:::

## Motion in the plane: tangential and normal components {#s-1-15}

In straight-line motion the direction of the velocity is fixed. In the plane or in space, instead, the velocity vector can change both in magnitude and in direction. The acceleration therefore contains two conceptually different contributions:

::: legge Intrinsic decomposition of the acceleration
$$\vect a=a_t\vers t+a_n\vers n,
\qquad
a_t=\frac{\dd v}{\dd t},
\qquad
a_n=\frac{v^2}{R}.$$
:::

The unit vector $\vers t$ is tangent to the trajectory and points in the direction of motion; $\vers n$ points towards the local centre of curvature. The tangential component changes the magnitude of the velocity. The normal component changes its direction.

::: approfondimento Understanding curvature by comparing two velocities
At two neighbouring instants the body has velocities $\vect v_k$ and $\vect v_{k+1}$. Even if the magnitudes are equal, the difference

$$\Delta\vect v=\vect v_{k+1}-\vect v_k$$

is not zero when the direction changes. Dividing by $\Delta t$ gives an acceleration directed approximately towards the inside of the bend. The derivative can wait: it is enough to subtract two velocity vectors graphically.
:::

![](fig/physics-05-02.svg "364x153")

### Polar coordinates and moving basis {#coordinate-polari-e-base-mobile}

When a trajectory develops around a point, the radial distance $r$ and the angle $\theta$ can be more natural than $x$ and $y$. The position is

$$\vect r=r\,\vers e_r,$$

but the unit vectors $\vers e_r$ and $\vers e_\theta$ change direction while the angle varies. From

$$\frac{\dd\vers e_r}{\dd t}=\dot\theta\,\vers e_\theta,
\qquad
\frac{\dd\vers e_\theta}{\dd t}=-\dot\theta\,\vers e_r$$

it follows that

$$\vect v=\dot r\,\vers e_r+r\dot\theta\,\vers e_\theta,$$

$$\vect a=(\ddot r-r\dot\theta^2)\vers e_r
+(r\ddot\theta+2\dot r\dot\theta)\vers e_\theta.$$

::: approfondimento Proof: velocity in polar coordinates
**Assumptions.** The motion is planar and $r(t)$, $\theta(t)$ are differentiable functions.

**Steps.** Differentiating the product $\vect r=r\vers e_r$,

$$\frac{\dd\vect r}{\dd t}=\dot r\vers e_r+r\frac{\dd\vers e_r}{\dd t}
=\dot r\vers e_r+r\dot\theta\vers e_\theta.$$

**Physical meaning.** The first term describes the approach to or recession from the origin; the second describes the transverse displacement due to the rotation of the radial direction.

**Limits of validity.** The formulas introduce no new forces. They are the same Cartesian kinematics expressed in a basis that rotates with the position.
:::

![The polar basis is tied to the position: its unit vectors rotate even when their components stay constant.](fig/physics-05-03.svg "324x202")

## Relative motion {#s-1-17}

For two bodies $A$ and $B$,

$$\vect r_{A/B}=\vect r_A-\vect r_B,
\qquad
\vect v_{A/B}=\vect v_A-\vect v_B.$$

If the velocities are constant, the problem of the meeting reduces to studying the relative position. Two vehicles that proceed in the same direction at similar speeds approach each other slowly; in opposite directions the relative speed is the sum of the magnitudes.

::: quotidiano Rain on the windscreen
Rain falls with a certain velocity with respect to the ground. For someone in a car, the velocity observed is the velocity of the rain minus that of the car. As the speed of the vehicle increases, the drops seem to arrive more slanted from the front. The orientation of the windscreen and of the wipers is linked to this relative kinematics too.
:::

### Meeting, chase and interception {#incontro-inseguimento-e-intercettazione}

In problems with two bodies comparing the velocities is not enough. The meeting takes place when the positions coincide at the same instant:

$$\vect r_A(t)=\vect r_B(t).$$

The two equations of motion must be written in the same frame and with the same origin of time. In one dimension the equation can have no solution, one or more; in two dimensions both components must be satisfied simultaneously.

::: esempio Interception with a delayed start
A vehicle passes $x=0$ at constant velocity $v=12\un{m/s}$. Five seconds later, from the same point a pursuer starts from rest with constant acceleration $a=2.4\un{m/s^2}$. We measure $t$ from the start of the pursuer.

**Equations of motion.**  The two positions use the same time origin; the first vehicle has already travelled $v\Delta t_0$.

$$x_A(t)=v(t+5),\qquad x_B(t)=\frac12at^2.$$

The interception requires

$$1.2t^2-12t-60=0.$$

The positive root is $t\simeq13.7\un{s}$; the negative root does not belong to the physical interval chosen. The meeting position is about $x=224\un{m}$.

**Kinematic check.**  At the instant found the pursuer has velocity $at\simeq32.9\un{m/s}$, greater than that of the vehicle, a condition compatible with making up the initial gap.
:::

![The interception is read as the intersection of the equations of motion, where the positions are equal.](fig/physics-05-04.svg "357x261")

## Limits of kinematic idealisations {#s-1-19}

Kinematics describes motion without yet explaining the forces that produce it, and it has assumptions of its own. Treating a car as a point particle means ignoring its dimensions and rotation; assuming a horizontal plane means neglecting slopes; using a constant acceleration means replacing a variable behaviour with an effective value.

A model is adequate when it answers the question with the precision needed. To estimate the travel time of a lift a three-phase motion may be enough: constant acceleration, constant velocity, constant deceleration. To design the control of the motor smoother acceleration profiles, limits on the jerk and data on the real system are needed instead. The same situation can require different models depending on the purpose.

::: metodo How to state a kinematic model
A complete solution should specify the following items or more:

- the body or the point observed;
- the frame of reference and the positive direction;
- the time interval studied;
- the quantities considered constant;
- the effects neglected;
- the criterion by which the result is compared with data or reality.

These statements add clarity rather than weight to the solution: they say what the formula really asserts.
:::

## Measurement, uncertainty and validity of the model {#s-1-20}

Kinematic formulas describe ideal quantities; instruments supply data affected by resolution and noise. A physical accelerometer measures proper acceleration, that is, the response to the non-gravitational interactions that support or push the device; the “acceleration due to gravity” is not read directly as a force acting inside the sensor. A telephone at rest on a table records along the vertical a value of magnitude close to $g$ because the table supports it; in ideal free fall the reading tends to zero. APIs can then combine accelerometer, gyroscope and software models to supply separately a gravity vector and an estimate of linear acceleration  [2](#fonti).

Calculating a derivative often amplifies the noise, because it subtracts values that are close together and divides by a small interval. For this reason software can average several samples, fit a curve or use dynamical models.

Three checks are essential:

1. **units**: velocity has the dimensions of a length divided by a time; acceleration of a length divided by a time squared;
2. **signs**: they depend on the axes and must be consistent throughout the calculation;
3. **range of validity**: constant acceleration, absence of air, point particle and flat Earth are assumptions, each to be justified.

::: metodo From the text of the problem to the prediction
1. Identify the body and the frame.
2. Draw the trajectory and the axes; mark the initial position and the positive direction.
3. List data and unknowns with units.
4. Establish whether the motion is uniform, uniformly accelerated, circular, relative or in stages.
5. Write the symbolic relations before the numbers.
6. Check the result with graph, signs, units and order of magnitude.
:::

::: storia Stopwatches, photographs and the measurement of motion
Kinematics changed when time and position became measurable over shorter and shorter intervals. Pendulums and stopwatches improved the measurement of time; in the nineteenth century the chronophotography of Étienne-Jules Marey turned successions of images into data on movement  [3](#fonti). In the twentieth century photocells, radar and electronic sensors made automatic measurement ordinary. The finite differences used today on a digital video belong to the same line of development: a sequence of discrete observations is converted into estimated velocities and accelerations.
:::

## Case studies and experimental activities {#casi}

::: nota Numerical results for the video worksheet
Using all eleven points and an unweighted fit we obtain approximately

$$c_0=0.10020\un{m},\qquad
c_1=0.19992\un{m/s},\qquad
c_2=0.39953\un{m/s^2}.$$

So $a\simeq0.7991\un{m/s^2}$. The root mean square deviation of the residuals, defined as $\sqrt{\sum_i r_i^2/N}$, is about $0.0353\un{m}$ for the straight line and $0.00134\un{m}$ for the parabola. The second differences with step $0.10\un{s}$ vary from about $0.10\un{m/s^2}$ to $1.40\un{m/s^2}$: their variability does not prove a variable physical acceleration. The data were built starting from $x=0.100\,\mathrm{m}+(0.200\,\mathrm{m/s})t+(0.400\,\mathrm{m/s^2})t^2$. Go back to *From film to data: sampling, finite differences and noise*.
:::

## Worked examples {#esempi}

::: esempio Projectile and obstacle
A projectile is launched from the ground with $v_0=25\un{m/s}$ at $40^\circ$. At $30\un{m}$ there is a wall $12\un{m}$ high. Establish whether the projectile clears it.

The time to reach the wall is obtained from the horizontal motion:

$$t=\frac{30}{25\cos40^\circ}=1.57\un{s}.$$

The height at that instant is

$$y=25\sin40^\circ(1.57)-\frac12(9.81)(1.57)^2
=13.14\un{m}.$$

The projectile clears the wall by about $1.14\un{m}$. The comparison must be made at the same horizontal coordinate, whatever the instant of maximum height.
:::

::: esempio Circular motion from period and radius
A point travels along a circle of radius $2.5\un{m}$ with period $4.0\un{s}$. Find the tangential velocity and the centripetal acceleration.

$$\omega=\frac{2\pi}{T}=1.571\un{rad/s},$$

$$v=\omega r=3.93\un{m/s},\qquad
a_c=\frac{v^2}{r}=6.17\un{m/s^2}.$$

The velocity is tangent to the circle, while the acceleration points towards the centre.
:::

## Summary and self-check {#sintesi}

Kinematics determines position, velocity and acceleration without identifying the interactions that produce the motion. Velocity and acceleration remain distinct quantities: a body can accelerate even when the magnitude of its velocity does not change.

::: sintesi Conceptual summary
- Position and motion have a meaning only with respect to a frame and a clock.
- Velocity is the change of position; acceleration is the change of velocity.
- Finite differences approximate derivatives over non-zero intervals; the quality of the approximation depends on the step, on the regularity of the motion and on the noise of the data. Discrete sums approximate integrals when the partition is refined and the convergence assumptions are satisfied.
- Integrals and sums of areas accumulate small contributions over time.
- The formulas with constant acceleration follow from a uniform change of the velocity.
- Every model must state which effects it neglects.
:::

::: sintesi Self-check
Without consulting the list of formulas, check that you can:

1. distinguish trajectory, distance and displacement;
2. obtain the signs of velocity and acceleration from a graph;
3. pass between the discrete description and the formulation with derivatives, stating the approximation;
4. recognise when the equations with constant acceleration cannot be applied;
5. compare a prediction with measured data and discuss noise and resolution.
:::

::: sintesi Short test: reading a motion
1. A small ball thrown upwards reaches its maximum height. In the model without air resistance, are velocity and acceleration both zero? State the direction of the acceleration.
2. A body has constant $v_x=-3\un{m/s}$ for $2\un{s}$. Calculate the displacement and the distance travelled.
3. A graph $v_x(t)$ is $4\un{m/s}$ for the first $3\un{s}$, then falls linearly to zero in the next $2\un{s}$. Calculate the total displacement by means of areas.
4. At times $0$, $0.10$, $0.20\,\mathrm{s}$ the positions $0$, $0.020$, $0.080\,\mathrm{m}$ are measured. Estimate the central velocity at $0.10\,\mathrm{s}$ and the acceleration with the second difference.
:::

::: approfondimento Essential answers: kinematics
1. At the top $v_y=0$, while $a_y=-g$ if the positive direction is upwards. Go back to *Vertical motion and free fall*.
2. $\Delta x=-6\un{m}$; the distance is $6\un{m}$. Go back to *Frame of reference, position and trajectory*.
3. Rectangle plus triangle: $\Delta x=4\cdot3+4\cdot2/2=16\un{m}$. Go back to *Graphs of motion: slopes and areas*.
4. $v_x\simeq(0.080-0)/0.20=0.40\un{m/s}$; $a_x\simeq(0.080-2\cdot0.020+0)/0.10^2=4.0\un{m/s^2}$. Go back to *Velocity* and *Acceleration*.
:::

## Annotated list of formulas {#formulario}

The following relations describe motion with respect to a stated frame and clock. The formulas with constant acceleration cannot be used when the acceleration varies significantly over the interval considered.

::: legge Position, displacement, velocity and acceleration
$$\Delta\vect r=\vect r(t_2)-\vect r(t_1),
\qquad
\vect v_m=\frac{\Delta\vect r}{\Delta t},
\qquad
\vect a_m=\frac{\Delta\vect v}{\Delta t}.$$

In the continuous limit:

$$\vect v=\frac{\dd\vect r}{\dd t},
\qquad
\vect a=\frac{\dd\vect v}{\dd t}
=\frac{\dd^2\vect r}{\dd t^2}.$$

The instantaneous speed is the scalar $v=|\vect v|$. The average speed over an interval is instead the ratio between distance travelled and duration: the two quantities coincide only in special cases.
:::

::: legge Finite differences from sampled data
With equally spaced samples of step $\Delta t$:

$$\vect v_k\approx\frac{\vect r_{k+1}-\vect r_{k-1}}{2\Delta t},$$

$$\vect a_k\approx
\frac{\vect r_{k+1}-2\vect r_k+\vect r_{k-1}}{(\Delta t)^2}.$$

At the edges forward or backward differences can be used, which are less symmetrical. These expressions are approximations that depend on the step: reducing $\Delta t$ decreases the discretisation error only as long as the measurement noise does not become dominant.
:::

::: legge Uniform straight-line motion
For constant velocity:

$$x(t)=x_0+v(t-t_0).$$

In the $x$-$t$ graph, the slope is $v$; in the $v$-$t$ graph, the signed area is the displacement.
:::

::: legge Straight-line motion with constant acceleration
Setting $\Delta t=t-t_0$:

$$v=v_0+a\Delta t,$$

$$x=x_0+v_0\Delta t+\frac12a(\Delta t)^2,$$

$$v^2=v_0^2+2a(x-x_0),$$

$$x-x_0=\frac{v_0+v}{2}\,\Delta t.$$

**Condition of use.** the component $a$ must be constant and all the quantities must refer to the same oriented axis.
:::

::: legge Graphs and accumulation
$$\Delta x=\int_{t_1}^{t_2}v_x(t)\dd t,
\qquad
\Delta v_x=\int_{t_1}^{t_2}a_x(t)\dd t.$$

Without integrals:

$$\Delta x\approx\sum_k \bar v_{x,k}\Delta t_k,
\qquad
\Delta v_x\approx\sum_k \bar a_{x,k}\Delta t_k.$$

The areas under the graphs are algebraic: the stretches below the time axis contribute with a negative sign.
:::

::: legge Vertical motion close to the Earth’s surface
With the $y$ axis positive upwards, air resistance neglected and a height small enough for $g$ to be considered constant:

$$a_y=-g,
\qquad g\simeq9.81\un{m/s^2},$$

$$v_y=v_{0y}-g\Delta t,$$

$$y=y_0+v_{0y}\Delta t-\frac12g(\Delta t)^2,$$

$$v_y^2=v_{0y}^2-2g(y-y_0).$$

At the top of a vertical launch $v_y=0$, while $a_y=-g$ is still not zero.
:::

::: legge Oblique launch without air resistance
Starting from $(x_0,y_0)$:

$$v_{0x}=v_0\cos\theta,
\qquad
v_{0y}=v_0\sin\theta,$$

$$x=x_0+v_{0x}t,
\qquad
y=y_0+v_{0y}t-\frac12gt^2,$$

$$v_x=v_{0x},
\qquad
v_y=v_{0y}-gt.$$

If arrival and departure are at the same height:

$$T=\frac{2v_0\sin\theta}{g},
\qquad
R=\frac{v_0^2\sin2\theta}{g},
\qquad
H=\frac{v_0^2\sin^2\theta}{2g}.$$

The last three formulas need to be modified when the final height differs from the initial one.
:::

::: legge Circular motion
Average and instantaneous angular velocity:

$$\omega_m=\frac{\Delta\theta}{\Delta t},
\qquad
\omega=\frac{\dd\theta}{\dd t}.$$

In uniform circular motion:

$$\omega=\frac{2\pi}{T}=2\pi f,
\qquad
v=\omega r.$$

Uniform circular motion:

$$a_n=\frac{v^2}{r}=\omega^2r.$$

If the magnitude of the velocity changes too:

$$a_t=\frac{\dd v}{\dd t},
\qquad
|\vect a|=\sqrt{a_t^2+a_n^2}.$$

The angles in the relations $s=r\theta$, $v=r\omega$ and $a_t=r\alpha$ must be expressed in radians.
:::

::: legge Relative motion in translating frames
For frames that translate without rotation:

$$\vect r_{A/C}=\vect r_{A/B}+\vect r_{B/C},$$

$$\vect v_{A/C}=\vect v_{A/B}+\vect v_{B/C}.$$

The composition is the classical one, valid for velocities much lower than $c$.

$$\vect a_{A/C}=\vect a_{A/B}+\vect a_{B/C}.$$

In rotating frames additional terms appear and these relations are not enough in the same elementary form.
:::

::: legge Stopping distance in a simple model
With reaction time $t_r$, initial velocity $v_0$ and constant deceleration of magnitude $a_f$:

$$s_{reazione}=v_0t_r,
\qquad
s_{frenata}=\frac{v_0^2}{2a_f},$$

$$s_{tot}=s_{reazione}+s_{frenata}.$$

It is a teaching model: grip, slope, tyres, control systems and the condition of the driver change the real value.
:::

::: metodo Quick checks
1. A position has units of length, a velocity of length/time, an acceleration of length/time$^2$.
2. The sign of $v$ describes the direction of the motion; the sign of $a$ describes the direction of the change of velocity.
3. In one-dimensional motion, if $v$ and $a$ have the same sign the speed increases; if they have opposite signs it decreases. In vector motion $\dd |\vect v|/\dd t=(\vect v\cdot\vect a)/|\vect v|$ holds for $|\vect v|\neq0$.
4. A negative time root must be discarded only if the physical domain of the problem starts at $t=0$.
5. The distance is the sum of the stretches travelled; the displacement is the signed or vector change of position.
:::

## Glossary {#glossario}

- **Acceleration**: Change of the velocity over time. It can change the magnitude of the velocity, its direction or both.
- **Velocity**: Change of the position over time; it is a vector tangent to the trajectory.

## Exercises {#esercizi}

The exercises follow those of the course notes. Every solution is hidden until you open it: first try to set up the problem on your own.

### Fall and launches {#caduta-e-lanci}

::: esercizio Free fall [base]
An object is released from rest from $45\un{m}$. Calculate the time of fall and the speed of impact.

![Fall along a single vertical. The positive direction chosen in the solution is downwards; $v_0=0$ is shown without an arrow of non-zero length.](fig/physics-05-05.svg "196x188")
>>> soluzione
**Axis.**  We take downwards as positive to avoid unnecessary signs. Then $s=45$ m, $v_0=0$, $a=g$.

**Time.**

$$s=\frac12gt^2\Rightarrow t=\sqrt{\frac{2s}{g}}=\sqrt{\frac{90}{9.81}}=3.03\un{s}.$$

**Speed of impact.**

$$v=gt=9.81\cdot3.03=29.7\un{m/s}.$$

**Alternative check.**  $v^2=2gs=2\cdot9.81\cdot45$, from which the same value is obtained.
:::

::: esercizio Vertical launch from the ground [medio]
A ball is thrown upwards at $20\un{m/s}$. Calculate the time of rise, the maximum height and the total time of flight.

![The motion is vertical: velocity and acceleration lie on the same straight line. In the drawing the positive direction is upwards.](fig/physics-05-06.svg "243x219")
>>> soluzione
**Axis.**  We choose upwards as positive; so $a=-g$.

**Time of rise.**  At the top $v=0$:

$$0=20-gt_s\Rightarrow t_s=\frac{20}{9.81}=2.04\un{s}.$$

**Maximum height.**

$$0=20^2-2gH\Rightarrow H=\frac{20^2}{2g}=20.4\un{m}.$$

**Total time.**  Departure and arrival are at the same height, so the rise and the descent last equally long:

$$T=2t_s=4.08\un{s}.$$
:::

::: esercizio Object released from a rising lift [medio]
A lift rises at constant velocity $3.0\un{m/s}$. When it is $25\un{m}$ above the ground, a small object comes off the ceiling. Neglecting the air, find the time and velocity of impact with respect to the ground.

![The motion is vertical: velocity and acceleration lie on the same straight line. In the drawing the positive direction is upwards.](fig/physics-05-07.svg "243x219")
>>> soluzione
**Initial condition.**  On coming off, the object keeps the velocity of the lift: $v_0=+3.0\un{m/s}$ with the positive direction upwards.

**Vertical law.**

$$y(t)=25+3t-\frac12gt^2.$$

Setting $y=0$:

$$4.905t^2-3t-25=0.$$

The positive root is

$$t=\frac{3+\sqrt{3^2+4(4.905)(25)}}{9.81}=2.59\un{s}.$$

**Impact velocity.**

$$v=3-9.81(2.59)=-22.4\un{m/s}.$$

The negative sign indicates the downward direction.
:::

::: esercizio Horizontal launch from a bridge [avanzato]
From a bridge $30\un{m}$ high a stone is thrown horizontally at $8\un{m/s}$. Calculate the time of flight, the range, the speed and the direction of the velocity at impact.

![The stone starts from a raised height with a horizontal initial tangent; the vertical component of the velocity arises from the acceleration of gravity.](fig/physics-05-08.svg "342x226")
>>> soluzione
**Vertical motion.**  The initial vertical component is zero:

$$30=\frac12gt^2\Rightarrow t=\sqrt{\frac{60}{9.81}}=2.47\un{s}.$$

**Horizontal motion.**

$$x=v_{0x}t=8\cdot2.47=19.8\un{m}.$$

**Velocity at impact.**

$$v_x=8,\qquad v_y=-gt=-24.3\ \un{m/s}.$$

$$v=\sqrt{8^2+24.3^2}=25.5\un{m/s}.$$

**Direction.**

$$\alpha=\arctan\frac{|v_y|}{v_x}=71.8^\circ$$

below the horizontal.
:::

::: esercizio Complete oblique launch [medio]
A projectile leaves the ground at $18\un{m/s}$ with angle $35^\circ$. Find the time of flight, the range and the maximum height.

![The horizontal motion is uniform and the vertical one is uniformly accelerated; the parabolic trajectory derives from their composition.](fig/physics-05-09.svg "359x198")
>>> soluzione
**Initial components.**

$$v_{0x}=18\cos35^\circ=14.74\ \un{m/s},\qquad
v_{0y}=18\sin35^\circ=10.32\ \un{m/s}.$$

**Time of flight.**

$$T=\frac{2v_{0y}}{g}=\frac{2(10.32)}{9.81}=2.10\un{s}.$$

**Range.**

$$R=v_{0x}T=14.74\cdot2.10=31.0\un{m}.$$

**Maximum height.**

$$H=\frac{v_{0y}^2}{2g}=\frac{10.32^2}{19.62}=5.43\un{m}.$$
:::

::: esercizio Velocity needed to reach a basket [avanzato]
A ball is thrown from a height of $2.00\un{m}$ with angle $50^\circ$. The centre of the basket is $6.00\un{m}$ away horizontally and at a height of $3.05\un{m}$. Neglecting the air, find the initial velocity that makes the trajectory pass through the centre of the basket.

![The horizontal motion is uniform and the vertical one is uniformly accelerated; the parabolic trajectory derives from their composition.](fig/physics-05-10.svg "301x198")
>>> soluzione
**Equation of the trajectory.**  Eliminating the time:

$$y-y_0=x\tan\theta-\frac{gx^2}{2v_0^2\cos^2\theta}.$$

**Isolating $v_0$.**

$$v_0^2=\frac{gx^2}{2\cos^2\theta\,[x\tan\theta-(y-y_0)]}.$$

**Substitution.**  With $x=6.00$ m, $y-y_0=1.05$ m and $\theta=50^\circ$:

$$v_0^2\simeq\frac{9.81(6.00)^2}{2\cos^250^\circ\,[6.00\tan50^\circ-1.05]}
\simeq70.1.$$

$$v_0\simeq8.37\un{m/s}.$$

**Limit of the model.**  The calculation makes the centre of the ball pass through a point; it leaves out the radius of the ball, the diameter of the basket, rotation and air resistance.
:::

::: esercizio Minimum velocity for a given range [base]
Which initial velocity allows a range of $40\un{m}$ with angle $45^\circ$, starting from and arriving at the same height?

![The horizontal motion is uniform and the vertical one is uniformly accelerated; the parabolic trajectory derives from their composition.](fig/physics-05-11.svg "301x198")
>>> soluzione
**Range formula.**  For departure and arrival at the same height:

$$R=\frac{v_0^2\sin2\theta}{g}.$$

**Angle of $45^\circ$.**  Since $\sin90^\circ=1$:

$$40=\frac{v_0^2}{g}.$$

**Initial velocity.**

$$v_0=\sqrt{40g}=\sqrt{40\cdot9.81}=19.8\un{m/s}.$$

At $45^\circ$ the range, for the same speed, is at its maximum; for this reason the speed required is at its minimum.
:::

::: esercizio Complementary angles [medio]
Explain why, for the same initial speed and with departure and arrival at the same height, the angles $30^\circ$ and $60^\circ$ produce the same range and different times of flight and heights. Neglect air resistance.

![The horizontal motion is uniform and the vertical one is uniformly accelerated; the parabolic trajectory derives from their composition.](fig/physics-05-12.svg "309x198")
>>> soluzione
**Range.**  The formula is $R=v_0^2\sin(2\theta)/g$. For $30^\circ$ there appears $\sin60^\circ$; for $60^\circ$ there appears $\sin120^\circ$. The two sines are equal, so the ranges coincide.

**Time of flight.**

$$T=\frac{2v_0\sin\theta}{g}.$$

Since $\sin60^\circ>\sin30^\circ$, the launch at $60^\circ$ stays in the air longer.

**Height.**

$$H=\frac{v_0^2\sin^2\theta}{2g}.$$

The height too is greater for $60^\circ$.

**Conclusion.**  The same range arises from a compensation: the steeper launch has a lower horizontal velocity and a longer time of flight.
:::

### Direction of the velocity and relative motion {#direzione-della-velocita-e-moto-relativo}

::: esercizio Non-uniform circular motion [medio]
A cyclist rides along a circular bend of radius $15\un{m}$. The speed grows uniformly from $4\un{m/s}$ to $10\un{m/s}$ in $6\un{s}$. Calculate, at the end, the tangential acceleration, the centripetal acceleration and the magnitude of the total acceleration.

![The velocity is tangent; the radial arrow indicates the quantity directed towards the centre, specified in the label.](fig/physics-05-13.svg "161x220")
>>> soluzione
**Tangential acceleration.**

$$a_t=\frac{10-4}{6}=1.0\un{m/s^2}.$$

**Centripetal acceleration at the end.**

$$a_c=\frac{v^2}{r}=\frac{10^2}{15}=6.67\un{m/s^2}.$$

**Total acceleration.**  The tangential and normal components are perpendicular:

$$a=\sqrt{a_t^2+a_c^2}=\sqrt{1.0^2+6.67^2}=6.74\un{m/s^2}.$$

**Interpretation.**  The acceleration changes both the magnitude and the direction of the velocity. Using $v^2/r$ alone is not correct when the speed varies.
:::

::: esercizio Wheel in revolutions per minute [medio]
A wheel of radius $0.30\un{m}$ makes $120$ rev/min. Find the frequency, the angular velocity, the rim speed and the centripetal acceleration.

![The velocity is tangent; the radial arrow indicates the quantity directed towards the centre, specified in the label.](fig/physics-05-14.svg "161x220")
>>> soluzione
**Frequency.**  $120$ rev/min correspond to

$$f=\frac{120}{60}=2\un{Hz}.$$

**Angular velocity.**

$$\omega=2\pi f=4\pi=12.57\un{rad/s}.$$

**Rim speed.**

$$v=\omega r=12.57\cdot0.30=3.77\un{m/s}.$$

**Centripetal acceleration.**

$$a_c=\omega^2r=(12.57)^2(0.30)=47.4\un{m/s^2}.$$
:::

::: esercizio Radius from speed and acceleration [medio]
A body has speed $6\un{m/s}$ and centripetal acceleration $8\un{m/s^2}$. Find the radius and the period.

![The velocity is tangent; the radial arrow indicates the quantity directed towards the centre, specified in the label.](fig/physics-05-15.svg "161x220")
>>> soluzione
**Radius.**  From the relation $a_c=v^2/r$:

$$r=\frac{v^2}{a_c}=\frac{6^2}{8}=4.5\un{m}.$$

**Circumference.**

$$C=2\pi r=2\pi(4.5)=28.27\un{m}.$$

**Period.**  The time to travel along a circle at constant speed is

$$T=\frac{C}{v}=\frac{28.27}{6}=4.71\un{s}.$$

**Check.**  $2\pi/T=1.33$ rad/s and $\omega^2r\simeq8$ m/s$^2$.
:::

::: esercizio Relative velocity of two trains [base]
Two trains travel at $20\un{m/s}$ and $15\un{m/s}$. Calculate the velocity of the first with respect to the second when they proceed in the same direction and when they proceed in opposite directions.

![Straight-line motion in the same frame of reference.](fig/physics-05-16.svg "299x77")
>>> soluzione
**Same direction.**  We assign a positive sign to the common direction:

$$v_{1/2}=20-15=5\un{m/s}.$$

The first train sees the second move back at 5 m/s.

**Opposite directions.**  If the second travels in the negative direction, $v_2=-15$ m/s:

$$v_{1/2}=20-(-15)=35\un{m/s}.$$

**Rule.**  Relative velocities are always subtracted with their signs; the “sum” in the opposite case arises from the double negative sign.
:::

::: esercizio Boat without drift [medio]
A river $200\un{m}$ wide flows at $2\un{m/s}$. The boat has velocity $5\un{m/s}$ with respect to the water. Find the angle against the current and the crossing time without drift.

![Composition of the velocity with respect to the water with the current.](fig/physics-05-17.svg "249x131")
>>> soluzione
**Condition for no drift.**  The component of the boat against the current must cancel the $2\un{m/s}$ of the current:

$$5\sin\alpha=2.$$

**Angle.**

$$\alpha=\arcsin\frac25=23.6^\circ$$

upstream with respect to the perpendicular to the banks.

**Transverse velocity.**

$$v_\perp=5\cos23.6^\circ=4.58\un{m/s}.$$

**Time.**

$$t=\frac{200}{4.58}=43.6\un{s}.$$

The resultant velocity with respect to the shore is exactly perpendicular to the banks.
:::

::: esercizio Aircraft and crosswind [medio]
An aircraft flies north at $200\un{km/h}$ with respect to the air; the wind blows eastwards at $50\un{km/h}$. Find the ground speed and the deviation.

![Composition of the velocity with respect to the water with the current.](fig/physics-05-18.svg "249x129")
>>> soluzione
**Components.**  We set east along $x$ and north along $y$:

$$\vect v_{a/s}=(50,200)\,\mathrm{km/h}.$$

**Magnitude.**

$$v=\sqrt{50^2+200^2}=206\un{km/h}.$$

**Deviation to the east of north.**

$$\alpha=\arctan\frac{50}{200}=14.0^\circ.$$

**Conclusion.**  The ground speed is about $206\un{km/h}$, directed $14.0^\circ$ to the east of north.
:::

### Motions in stages, data and inverse problems {#moti-a-tratti-dati-e-problemi-inversi}

::: esercizio Trajectory from time of flight and range [avanzato]
A projectile returns to its initial height after $6\un{s}$ and travels $120\un{m}$ horizontally. Find the initial components, the magnitude, the angle and the maximum height.

![The horizontal motion is uniform and the vertical one is uniformly accelerated; the parabolic trajectory derives from their composition.](fig/physics-05-19.svg "301x198")
>>> soluzione
**Horizontal component.**  The horizontal velocity is constant:

$$v_{0x}=\frac{R}{T}=\frac{120}{6}=20\un{m/s}.$$

**Vertical component.**  For a return to the same height:

$$T=\frac{2v_{0y}}{g}\Rightarrow v_{0y}=\frac{gT}{2}=29.43\un{m/s}.$$

**Magnitude and angle.**

$$v_0=\sqrt{20^2+29.43^2}=35.6\un{m/s},$$

$$\theta=\arctan\frac{29.43}{20}=55.8^\circ.$$

**Maximum height.**

$$H=\frac{v_{0y}^2}{2g}=44.1\un{m}.$$
:::

### Cross-topic and modelling problems {#problemi-trasversali-e-di-modellizzazione}

::: esercizio Catching up on a circular track [avanzato]
Two runners move in the same direction on a track of radius $50\un{m}$. A runs at $5.2\un{m/s}$, B at $4.0\un{m/s}$; initially A is $100\un{m}$ behind B along the track. Find when A reaches B and what distance A travels.

![On a closed track the separation must be measured along the arc and the motion repeats itself at every lap.](fig/physics-05-20.svg "294x198")
>>> soluzione
**Speed at which the gap closes.**

$$v_{rel}=5.2-4.0=1.2\un{m/s}.$$

**Time to catch up.**

$$t=\frac{100}{1.2}=83.3\un{s}.$$

**Distance travelled by A.**

$$s_A=5.2\cdot83.3=433\un{m}.$$

**Reading on the track.**  The circumference is

$$C=2\pi r=314\un{m}.$$

A therefore travels one complete lap and another $433-314\simeq119\un{m}$. The track being closed leaves the time calculated from the initial relative distance unchanged, and it changes the way in which the final position is described.
:::

::: esercizio Escalator and relative velocities [avanzato]
An escalator has $90$ visible steps. A person standing still takes $45\un{s}$ to reach the upper floor. With the escalator stopped, the same person climbs the $90$ steps in $30\un{s}$. How long does the person take walking at the same pace on the moving escalator?

![The velocity of the person with respect to the ground is the sum of the velocity with respect to the escalator and that of the escalator.](fig/physics-05-21.svg "307x131")
>>> soluzione
**Velocity of the escalator.**  In units of steps per second:

$$v_s=\frac{90}{45}=2\ \text{steps/s}.$$

**Velocity of the person with respect to the escalator.**

$$v_{p/s}=\frac{90}{30}=3\ \text{steps/s}.$$

**Velocity with respect to the building.**  The two velocities have the same direction:

$$v_{p/e}=v_{p/s}+v_s=5\ \text{steps/s}.$$

**Time.**

$$t=\frac{90}{5}=18\un{s}.$$

The calculation does without the real length of a step, because the same unit is used in all the ratios.
:::

::: esercizio Robot moving up a conveyor belt [avanzato]
A belt moves to the right at $1.5\un{m/s}$. A robot walks to the left with respect to the belt at $2.2\un{m/s}$. Find the velocity of the robot with respect to the ground and the time needed to advance by $12\un{m}$ to the left. What would happen if the robot walked at only $0.8\un{m/s}$ with respect to the belt?

![To move up the belt, the relative velocity of the robot must exceed that of the belt in the opposite direction.](fig/physics-05-22.svg "205x148")
>>> soluzione
**Choice of sign.**  We take the right as positive. Then

$$v_{nastro}=+1.5\,\un{m/s},
\qquad
v_{robot/nastro}=-2.2\,\un{m/s}.$$

**Velocity with respect to the ground.**

$$v_{robot/suolo}=1.5-2.2=-0.7\un{m/s}.$$

The negative sign indicates that the robot manages to move to the left.

**Time.**

$$t=\frac{12}{0.7}=17.1\un{s}.$$

**Second case.**  With $v_{robot/nastro}=-0.8$ m/s,

$$v_{robot/suolo}=1.5-0.8=+0.7\un{m/s}.$$

The robot would walk against the belt and would still be carried to the right: it could not reach a point placed on the left.
:::

::: esercizio Trajectory reconstructed from three frames [avanzato]
An object in flight is photographed at times $0$, $0.20$ and $0.40$ s. The positions in metres are

$$(0,1.2),\qquad(3.0,4.0),\qquad(6.0,6.4).$$

Assuming zero horizontal acceleration and constant vertical acceleration, estimate $v_{0x}$, $v_{0y}$ and $g$ with finite differences. Then calculate the magnitude and angle of the initial velocity.

![Three frames make it possible to reconstruct the horizontal velocity, the initial vertical velocity and the acceleration.](fig/physics-05-23.svg "341x235")
>>> soluzione
**Horizontal component.**  The horizontal increments are both $3.0\un{m}$ in $0.20\un{s}$:

$$v_{0x}=\frac{3.0}{0.20}=15\un{m/s}.$$

**Vertical acceleration from the second difference.**

$$a_y\simeq\frac{y_2-2y_1+y_0}{(0.20)^2}
=\frac{6.4-2(4.0)+1.2}{0.04}
=-10\un{m/s^2}.$$

So $g\simeq10\un{m/s^2}$.

**Initial vertical velocity.**  From the discrete law over the first interval,

$$y_1-y_0=v_{0y}\Delta t+\frac12a_y(\Delta t)^2.$$

Therefore

$$2.8=0.20v_{0y}-0.20
\Rightarrow
v_{0y}=15\un{m/s}.$$

**Magnitude and angle.**

$$v_0=\sqrt{15^2+15^2}=21.2\un{m/s},
\qquad
\theta=45^\circ.$$

The data are rounded and give back $g=10$ m/s$^2$, instead of the more precise value $9.81$ m/s$^2$.
:::

::: esercizio Object released from a moving train [avanzato]
A train proceeds horizontally at $20\un{m/s}$. From a point $45\un{m}$ above the ground a small object is dropped, without a push. Neglecting the air, find the time of fall and the horizontal distance with respect to the ground. Where does it fall with respect to the point of the train that was initially below the object?

![In the frame of the train the object falls vertically; with respect to the ground it keeps its horizontal velocity.](fig/physics-05-24.svg "255x161")
>>> soluzione
**Vertical motion.**  The initial vertical velocity is zero:

$$45=\frac12gt^2
\Rightarrow
t=\sqrt{\frac{2\cdot45}{9.81}}=3.03\un{s}.$$

**Horizontal motion.**  The object keeps the horizontal velocity of the train:

$$x=20\cdot3.03=60.6\un{m}.$$

**Comparison of the frames.**  In the same time the train too travels $60.6\un{m}$. For an observer on the train the object therefore falls vertically below the point of release; for an observer on the ground it follows a parabola.

**Limit of the model.**  The conclusion requires constant velocity of the train and negligible air resistance.
:::

::: esercizio Velocity and acceleration on a curved trajectory [avanzato]
The position of a point is

$$\vect r(t)=
\bigl[(2\un{m/s})t\bigr]\vers i+
\bigl[(1\un{m/s^2})t^2\bigr]\vers j.$$

Find $\vect v$ and $\vect a$ at $t=2\un{s}$ by differentiating component by component. Repeat the estimate of $\vect v(2)$ by means of a central difference with step $\Delta t=0.1\un{s}$.

![On a curved trajectory the velocity is tangent, while the acceleration can have a different direction.](fig/physics-05-25.svg "294x215")
>>> soluzione
**Differentiation component by component.**

$$\vect v(t)=(2\un{m/s})\vers i+
\bigl[(2\un{m/s^2})t\bigr]\vers j,
\qquad
\vect a(t)=(2\un{m/s^2})\vers j.$$

A $t=2$ s:

$$\vect v(2)=(2,4)\,\un{m/s},
\qquad
\vect a(2)=(0,2)\,\un{m/s^2}.$$

The velocity has magnitude $\sqrt{20}=4.47\un{m/s}$.

**Central difference.**

$$\vect v(2)\simeq\frac{\vect r(2.1)-\vect r(1.9)}{0.2}.$$

Since

$$\vect r(2.1\un{s})=(4.2\,\vers i+4.41\,\vers j)\,\mathrm{m},\qquad
\vect r(1.9\un{s})=(3.8\,\vers i+3.61\,\vers j)\,\mathrm{m},$$

we obtain

$$\vect v(2)\simeq\frac{(0.4,0.8)}{0.2}=(2,4)\,\un{m/s}.$$

For this quadratic law the central difference gives back exactly the derivative at the centre; this does not happen for every function and every step.
:::

### Summary problems: kinematics {#problemi-di-sintesi-cinematica}

::: esercizio Projectile in front of a balcony [base]
An object is launched from the ground at $22\un{m/s}$ with angle $38^\circ$. What is its height when the horizontal coordinate is $25\un{m}$?
>>> soluzione
**Horizontal time.**  $t=x/(v_0\cos\theta)=1.44\un{s}$.

**Altitude.**

$$y=v_0\sin\theta\,t-\frac12gt^2=9.33\un{m}.$$

The time root is unique because the horizontal motion is uniform and directed forwards.
:::

::: esercizio Road bend at constant speed [base]
A vehicle travels along a circular bend of radius $45\un{m}$ at $14\un{m/s}$. Calculate the centripetal acceleration, the angular velocity and the period.
>>> soluzione
**Centripetal.**  $a_n=v^2/r=4.36\un{m/s^2}$.

**Angular.**  $\omega=v/r=0.311\un{rad/s}$.

**Period.**  $T=2\pi/\omega=20.2\un{s}$.
:::

::: esercizio Acceleration on a curved trajectory [base]
At a point of a trajectory the speed is $9.0\un{m/s}$, it grows at $1.5\un{m/s^2}$ and the radius of curvature is $12\un{m}$. Calculate the tangential and normal components and the total magnitude.
>>> soluzione
**Components.**  $a_t=1.50\un{m/s^2}$ and $a_n=v^2/R=6.75\un{m/s^2}$.

**Magnitude.**  Since they are orthogonal,

$$a=\sqrt{a_t^2+a_n^2}=6.91\un{m/s^2}.$$
:::

::: esercizio Velocity in polar coordinates [base]
A particle has $r=3.0\un{m}$, $\dot r=0.80\un{m/s}$ and $\dot\theta=0.60\un{rad/s}$. Calculate the polar components of the velocity and its magnitude.
>>> soluzione
**Components.**  $v_r=\dot r=0.80\,\mathrm{m/s}$ and $v_\theta=r\dot\theta=1.80\,\mathrm{m/s}$.

**Magnitude.**  $v=\sqrt{0.80^2+1.80^2}=1.97\un{m/s}$.
:::

::: esercizio Aircraft that compensates for a crosswind [base]
An aircraft has a velocity of $70\un{m/s}$ with respect to the air. A wind of $20\un{m/s}$ blows eastwards. What angle to the west of north must it take to keep a ground course due north? What is the ground speed?
>>> soluzione
**Compensation.**  The westward component must be $20\,\mathrm{m/s}$: $70\sin\theta=20$, so $\theta=16.6^\circ$.

**North component.**  $v_g=\sqrt{70^2-20^2}=67.1\un{m/s}$.
:::

::: esercizio Apparent direction of the rain [base]
Rain falls vertically at $12\un{m/s}$. A car proceeds horizontally at $8.0\un{m/s}$. Find the speed and the inclination of the rain with respect to the vertical observed from the car.
>>> soluzione
**Relative velocity.**  $\vect v_{p/a}=(-8,-12)\,\mathrm{m/s}$.

**Magnitude and angle.**  $v=14.4\un{m/s}$ and $\tan\alpha=8/12$, so $\alpha=33.7^\circ$ with respect to the vertical, slanted towards the front of the car.
:::

::: esercizio Angle of maximum range [base]
In the model without air resistance, a projectile starts from and arrives at the same height with speed $30\un{m/s}$. Find the angle of maximum range and the value of the range.
>>> soluzione
**Formula.**  $R=(v_0^2/g)\sin2\theta$.

**Maximum.**  The sine is at its maximum when $2\theta=90^\circ$, hence $\theta=45^\circ$.

**Range.**  $R_{max}=v_0^2/g=91.7\un{m}$.
:::

## Sources {#fonti}

The text, the formulas, the diagrams and the exercises of this chapter come from the course notes, the *Dispensa di fisica* (sections 1.12-1.13, 1.15, 1.17, 1.19-1.20 and materials from sections 1.21, 1.22, 1.23, 1.24), which can be read in Italian in the reader of the galaxy. For reading on the site the layout, the colours of the figures, the numbering and the position of some boxes and exercises have changed; the opening section is written for the planet of this unit.

Works cited in the text:

1. C. Huygens, *Horologium Oscillatorium sive de motu pendulorum*, Paris, 1673; English translation and commentary by R. J. Blackwell, *Christiaan Huygens’ The Pendulum Clock*, Iowa State University Press, Ames, 1986.
2. Android Developers, *Motion sensors*, official documentation, [https://developer.android.com/develop/sensors-and-location/sensors/sensors_motion](https://developer.android.com/develop/sensors-and-location/sensors/sensors_motion) (accessed 11 July 2026).
3. E.-J. Marey, *Movement*, translated by E. Pritchard, D. Appleton and Company, New York, 1895; original French edition, *Le Mouvement*, Paris, 1894.

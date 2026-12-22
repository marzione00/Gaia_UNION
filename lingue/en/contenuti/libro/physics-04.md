---
unit: physics-04
titolo: Uniformly accelerated motion
sottotitolo: Constant acceleration, graphs and free fall
volume: Physics volume
fonte: Dispensa di fisica, sections 0.28, 1.9-1.11, 1.14, 1.16, 1.18 and materials from sections 0.22, 1.4, 1.21, 1.22
origine: dispensa
---
## Before you start {#apertura}

A cart accelerated along a track travels longer and longer distances in equal intervals of time. A prediction based only on the initial velocity underestimates the displacement, because the velocity grows during the motion and the displacement accumulates its whole history.

The chapter deals with motion with constant acceleration, reading graphs through slopes and areas, free fall and vertical motion, the case of variable acceleration reconstructed step by step, motions in stages and road safety with reaction times and braking distances. The section on integrals shows why the area under the velocity-time graph gives the displacement. The path continues with [trajectories and launches](unit:physics-05).

## Uniformly accelerated motion {#s-1-9}

If the acceleration is constant, in one dimension the following hold

::: legge Laws of motion with constant acceleration
$$v(t)=v_0+a\Delta t,$$

$$x(t)=x_0+v_0\Delta t+\frac12a(\Delta t)^2,$$

$$v^2=v_0^2+2a(x-x_0),$$

with $\Delta t=t-t_0$.
:::

### Derivation with differential and integral calculus {#derivazione-con-il-calcolo-differenziale-e-integrale}

From $a=\dd v/\dd t$ constant,

$$\int_{v_0}^{v}\dd v=\int_{t_0}^{t}a\,\dd t
\quad\Rightarrow\quad
v=v_0+a\Delta t.$$

Integrating the velocity,

$$x-x_0=\int_{t_0}^{t}[v_0+a(\tau-t_0)]\,\dd\tau
=v_0\Delta t+\frac12a(\Delta t)^2.$$

::: approfondimento Derivation with finite differences and sums
We divide the total interval $T$ into $N$ equal steps of duration $\Delta t=T/N$. With constant acceleration,

$$v_{k+1}=v_k+a\Delta t,$$

so, after $N$ steps,

$$v_N=v_0+Na\Delta t=v_0+aT.$$

The displacement of step $k$ is approximately the average velocity of the step multiplied by $\Delta t$:

$$\Delta x_k\approx\frac{v_k+v_{k+1}}{2}\Delta t.$$

Adding up all the trapezia,

$$x_N-x_0\approx\sum_{k=0}^{N-1}\frac{v_k+v_{k+1}}{2}\Delta t.$$

Since the velocities form an arithmetic progression, their average over the whole interval is $(v_0+v_N)/2$. Hence

$$x_N-x_0=\frac{v_0+v_N}{2}T
=v_0T+\frac12aT^2.$$

The continuous formula emerges from the sum of many small contributions; for constant acceleration the result with trapezia is exact.
:::

::: nota Reading guide
The term $v_0\Delta t$ is the distance that the body would travel keeping its initial velocity. The term $\tfrac12a(\Delta t)^2$ is the correction due to the gradual change of the velocity. The factor $1/2$ arises from the fact that the increase in velocity grows linearly from zero to its final value.
:::

## Graphs of motion: slopes and areas {#s-1-10}

Graphs are more than decorative illustrations. They are another way of representing the same relations.

In the position-time graph, the average slope between two points is the average velocity. The tangent at a point gives the instantaneous velocity. In the velocity-time graph, the slope gives the acceleration, while the algebraic area between the curve and the time axis gives the displacement.

![](fig/physics-04-01.svg "319x196")

::: approfondimento Area without integrals
If the graph is known at intervals, the displacement is estimated with rectangles

$$\Delta x\approx\sum_k v_k\Delta t$$

or with trapezia

$$\Delta x\approx\sum_k\frac{v_k+v_{k+1}}{2}\Delta t.$$

Areas above the time axis are positive, those below are negative. The sum gives the displacement; the sum of the absolute values gives instead an estimate of the distance travelled.
:::

A graph can reveal errors that a formula hides. If the position shows an instantaneous jump, the model would imply an infinite velocity. If the velocity changes abruptly, the model implies a very large acceleration concentrated in a short interval. In many problems these idealisations are useful, provided that they are recognised.

## Vertical motion and free fall {#s-1-11}

Close to the Earth’s surface, neglecting air resistance and appreciable changes in height, all bodies have a gravitational acceleration of magnitude

$$g\simeq9.81\un{m/s^2}$$

directed downwards. If the $y$ axis is positive upwards, $a_y=-g$:

$$v_y=v_{0y}-g\Delta t,
\qquad
y=y_0+v_{0y}\Delta t-\frac12g(\Delta t)^2.$$

At the highest point of a vertical launch the instantaneous velocity is zero, while the acceleration stays $-g$. The body does not hang there: at that instant it is passing from upward motion to downward motion.

::: quotidiano Why a sheet of paper and a coin fall differently
The model of free fall neglects the air. An open sheet offers a large surface and undergoes a significant resistance; when it is crumpled, the resistance decreases compared with the weight and the motion comes closer to the model with acceleration $g$. The difference observed leaves the law intact: it signals that a force neglected in the model is important.
:::

::: storia The inclined plane as a way to slow down gravity
Galileo did not have modern stopwatches. By rolling a ball down an inclined plane, he reduced the component of the acceleration along the motion and made longer intervals measurable. The value of this choice is methodological: when a phenomenon is too fast, a similar experiment that is easier to control is designed, and then one checks which properties stay invariant  [1](#fonti).
:::

## Variable acceleration: reconstructing motion step by step {#s-1-14}

When the acceleration is not constant, the formulas of uniformly accelerated motion cannot be applied by substituting an average value without a justification. The general procedure consists in reconstructing first the velocity and then the position.

With differential and integral calculus,

$$v(t)=v(t_0)+\int_{t_0}^{t}a(\tau)\,\dd\tau,
\qquad
x(t)=x(t_0)+\int_{t_0}^{t}v(\tau)\,\dd\tau.$$

Integrals express an accumulation: the change in velocity is the sum of the effects of the acceleration over time; the displacement is the sum of the small stretches travelled.

::: approfondimento The same reconstruction with a table
We divide the time into intervals of width $\Delta t$. If the acceleration is known at the start of each interval, the simplest method updates

$$v_{k+1}=v_k+a_k\Delta t,$$

$$x_{k+1}=x_k+v_k\Delta t.$$

This scheme, called Euler’s method, approximates velocity and position by means of small steps. A better estimate of the displacement uses the average velocity of the interval:

$$x_{k+1}\approx x_k+\frac{v_k+v_{k+1}}{2}\Delta t.$$

By reducing the step and checking that the results settle, we obtain a numerical reconstruction without the need for analytical antiderivatives.
:::

::: esempio An acceleration that grows with time
A body starts from rest at $x_0=0$ with acceleration $a(t)=\gamma t$, where $\gamma=0.5\,\mathrm{m/s^3}$. The product $\gamma t$ therefore has the unit of an acceleration. With differential and integral calculus,

$$v(t)=\int_0^t0.5\tau\,\dd\tau=0.25t^2,$$

$$x(t)=\int_0^t0.25\tau^2\,\dd\tau=\frac{t^3}{12}.$$

A $t=4\,\mathrm{s}$,

$$v=4.0\un{m/s},
\qquad
x=5.33\un{m}.$$

Without calculus, with steps of $1\,\mathrm{s}$, a table is built. Starting from $v_0=0$, the accelerations at times $0,1,2,3$ s are $0,0.5,1.0,1.5\,\mathrm{m/s^2}$. Euler’s updates produce $v_4=3.0\,\mathrm{m/s}$, an underestimate because the acceleration at the start of the interval is always used. With smaller steps or with average values, the result approaches $4.0\,\mathrm{m/s}$. The comparison makes visible the numerical error and the reason why the limit of smaller and smaller steps leads to the integral.
:::

## Motions in stages {#s-1-16}

A real journey is rarely described by a single law. We set off, proceed for a stretch, brake, wait. A motion in stages assigns a different law to different intervals. The conditions at the boundary must be consistent: the final position of one stage becomes the initial position of the next; as a rule the velocity is continuous too, apart from impulsive idealisations.

The strategy is similar to managing an itinerary:

1. solve the first interval;
2. keep the position and velocity reached;
3. use them as initial data for the next stage;
4. add up the durations and distinguish displacement from distance.

::: nota Ideal discontinuities
Saying that a car passes “instantaneously” from $20\un{m/s}$ to zero is a mathematical shorthand. A real vehicle takes a finite interval, during which large forces and accelerations act. The model with jumps can be useful for a timetable, and is unsuitable for designing brakes or seat belts.
:::

## Reaction times, braking and road safety {#s-1-18}

The distance needed to stop a vehicle is longer than the braking distance alone. Before the driver or the automatic system applies the brakes a perception and reaction time $t_r$ passes. During this interval, in the simplest model, the vehicle continues at an almost constant velocity:

$$d_r=v_0t_r.$$

Then, if the deceleration has constant magnitude $a_f$, the braking distance is

$$d_f=\frac{v_0^2}{2a_f}.$$

The total distance is

$$d_{tot}=d_r+d_f.$$

The dependence $d_f\propto v_0^2$ is decisive: in the model with constant deceleration doubling the speed makes the braking distance four times as long, while it only doubles the reaction distance.

::: approfondimento Case study: from $50\un{km/h}$ to $70\un{km/h}$
We convert the speeds:

$$50\un{km/h}=13.9\un{m/s},
\qquad
70\un{km/h}=19.4\un{m/s}.$$

Assuming $t_r=1.0\,\mathrm{s}$ and $a_f=7.0\,\mathrm{m/s^2}$, at $50\,\mathrm{km/h}$

$$d_r=13.9\,\mathrm{m},
\qquad
d_f=\frac{13.9^2}{14}=13.8\,\mathrm{m},$$

for a total of about $27.7\,\mathrm{m}$. At $70\,\mathrm{km/h}$

$$d_r=19.4\,\mathrm{m},
\qquad
d_f=\frac{19.4^2}{14}=26.9\,\mathrm{m},$$

for a total of about $46.3\,\mathrm{m}$. In this example an increase in speed of $40\%$ produces an increase in the total distance of about $67\%$.

The calculation is no regulatory prediction: grip, slope, tyres, temperature, condition of the driver and the action of electronic systems change the values. It does show the kinematic structure of the problem and explains why moderate differences in speed have large effects.
:::

## Integrals: accumulating continuous contributions {#s-0-28}

Many physical quantities are sums of distributed contributions. The work of a variable force, the mass of a non-uniform object, the total charge of a distribution and the distance obtained from the velocity require a procedure of accumulation.

Over an interval $[a,b]$, the values of $x$ are divided into small stretches of width $\Delta x$. The sum

$$\sum_i f(x_i)\Delta x$$

approximates the oriented area under the graph. Making the subdivision finer and finer we define the integral

$$\int_a^b f(x)\dd x.$$

The symbol $\dd x$ is a reminder of which variable is subdivided and which dimension each small interval has.

The fundamental theorem of calculus links accumulation and change. If $F'(x)=f(x)$, then

$$\int_a^b f(x)\dd x=F(b)-F(a).$$

The definite integral is a number; the indefinite integral

$$\int f(x)\dd x=F(x)+C$$

is a family of antiderivatives. The constant $C$ appears because functions that differ by a constant have the same derivative.

Some fundamental antiderivatives are

$$\int x^n\dd x=\frac{x^{n+1}}{n+1}+C,\quad n\ne-1,$$

$$\int \frac{1}{x}\dd x=\ln|x|+C,
\quad
\int e^x\dd x=e^x+C,$$

$$\int\cos x\dd x=\sin x+C,
\quad
\int\sin x\dd x=-\cos x+C.$$

::: approfondimento Sums of rectangles and trapezia
With tabulated data, the integral is estimated without knowing a formula. The trapezium rule uses

$$\int_a^b f(x)\dd x\simeq
\sum_i\frac{f_i+f_{i+1}}{2}\Delta x.$$

Every contribution is the area of a trapezium. Refining the sampling generally reduces the error, provided that the data are not dominated by noise.
:::

## Case studies and experimental activities {#casi}

::: legge Acceleration from three positions
$$a_k\approx\frac{x_{k+1}-2x_k+x_{k-1}}{(\Delta t)^2}.$$
:::

### Case study: stopping distance on dry and wet surfaces {#caso-di-studio-spazio-di-arresto-su-fondo-asciutto-e-bagnato}

We consider realistic teaching data, which certify no specific vehicle: initial speed $50\un{km/h}$, reaction time $0.90\un{s}$, deceleration of magnitude $7.0\un{m/s^2}$ on a dry surface and $4.5\un{m/s^2}$ on a wet surface. First we convert

$$v_0=\frac{50}{3.6}=13.9\un{m/s}.$$

During the reaction,

$$s_r=v_0t_r=13.9(0.90)=12.5\un{m}.$$

Braking at constant acceleration gives

$$s_f=\frac{v_0^2}{2|a|}.$$

We obtain about $13.8\un{m}$ on the dry surface and $21.4\un{m}$ on the wet one. The total distances are therefore about $26.3\un{m}$ and $33.9\un{m}$.

![Idealised velocity-time profiles: the same reaction interval is followed by different decelerations. The signed area under each curve gives the stopping distance.](fig/physics-04-02.svg "618x236")

The reaction distance grows linearly with $v_0$; at constant deceleration, the braking distance grows instead as $v_0^2$. Reality is more complex: slope, tyres, temperature, assistance systems, condition of the driver and changes in the braking force alter the result. Figure 2 is therefore a tool for reasoning, and no universal safety distance can be read from it.

## Worked examples {#esempi}

::: esempio From the equation of motion to the features of the motion
A point moves according to

$$x(t)=2\un{m}
+\left(5\un{m/s}\right)t
-\left(1.5\un{m/s^2}\right)t^2.$$

Every coefficient carries the units it needs: the sum always produces a position. Find the velocity, the acceleration, the instant of reversal and the maximum position.

Differentiating,

$$v(t)=5\un{m/s}
-\left(3\un{m/s^2}\right)t,
\qquad
a(t)=-3\un{m/s^2}.$$

The reversal takes place when $v=0$:

$$5\un{m/s}
-\left(3\un{m/s^2}\right)t=0
\quad\Rightarrow\quad t=1.67\un{s}.$$

Substituting into the equation of motion,

$$x_{\max}=2\un{m}
+\left(5\un{m/s}\right)(1.67\un{s})
-\left(1.5\un{m/s^2}\right)(1.67\un{s})^2
\simeq6.17\un{m}.$$

Before that instant $v>0$; after it, $v<0$. The acceleration is always negative.
:::

::: esempio Area under a velocity-time graph
A body starts from rest, reaches $12\un{m/s}$ linearly in $4\un{s}$, keeps that velocity for $6\un{s}$ and brakes linearly to a stop in another $3\un{s}$.

The displacement is the area under the $v$-$t$ graph:

$$\Delta x=\frac12(4)(12)+(6)(12)+\frac12(3)(12)
=24+72+18=114\un{m}.$$

The total time is $13\un{s}$, so

$$v_m=\frac{114}{13}=8.77\un{m/s}.$$

The accelerations in the three stages are $3\un{m/s^2}$, $0$ and $-4\un{m/s^2}$ respectively.
:::

::: esempio Stopping with a reaction time
A car travels at $20\un{m/s}$. The driver reacts in $0.80\un{s}$; then the car brakes with constant acceleration $-4.0\un{m/s^2}$. Calculate the total stopping distance.

During the reaction the velocity stays constant:

$$s_r=v_0t_r=20(0.80)=16\un{m}.$$

During braking we use $v^2=v_0^2+2as$ with $v=0$:

$$0=20^2+2(-4)s_f\quad\Rightarrow\quad s_f=50\un{m}.$$

The total distance is

$$s_{tot}=s_r+s_f=66\un{m}.$$

Doubling the speed doubles the reaction distance and makes the braking distance four times as long for the same deceleration.
:::

::: esempio Vertical launch from a height
From a balcony $18\un{m}$ high a ball is thrown upwards with $v_0=12\un{m/s}$. Find the time and velocity of impact with the ground.

Setting $y=0$ at the ground and positive upwards,

$$y(t)=18+12t-4.905t^2.$$

The impact satisfies $y=0$. The positive physical root is

$$t=3.50\un{s}.$$

The velocity at that instant is

$$v_y=12-9.81(3.50)=-22.3\un{m/s}.$$

The sign indicates the downward direction; the speed of impact is $22.3\un{m/s}$.
:::

## Glossary {#glossario}

- **Integral**: Limit of sums of contributions over smaller and smaller intervals; geometrically it can represent an oriented area.

## Exercises {#esercizi}

The exercises follow those of the course notes. Every solution is hidden until you open it: first try to set up the problem on your own.

### From position to the law of motion {#dalla-posizione-alla-legge-del-moto}

::: esercizio Average velocity and average speed [medio]
An athlete covers $120\un{m}$ eastwards in $80\un{s}$ and then $40\un{m}$ westwards in $20\un{s}$. Calculate the average velocity and the average speed.

![Straight-line motion in the same frame of reference.](fig/physics-04-03.svg "299x75")
>>> soluzione
**Frame.**  We choose east as the positive direction. The first displacement is $+120\un{m}$; the second is $-40\un{m}$.

**Total displacement and total time.**

$$\Delta x=120-40=80\un{m},\qquad \Delta t=80+20=100\un{s}.$$

**Average velocity.**

$$v_m=\frac{\Delta x}{\Delta t}=\frac{80}{100}=0.80\un{m/s}$$

eastwards.

**Average speed.**  The distance is $120+40=160\un{m}$:

$$\bar v_{rap}=\frac{160}{100}=1.60\un{m/s}.$$

The two averages differ because one uses the signed displacement, the other the total distance.
:::

::: esercizio Meeting of two bodies [medio]
A body starts from $x=0$ with $v=4\un{m/s}$; a second one starts at the same instant from $x=150\un{m}$ with $v=-6\un{m/s}$. Find the time and position of the meeting.

![Straight-line motion in the same frame of reference.](fig/physics-04-04.svg "299x77")
>>> soluzione
**Equations of motion.**  We use the same axis and the same clock:

$$x_A(t)=4t,\qquad x_B(t)=150-6t.$$

**Meeting condition.**  The bodies meet when they occupy the same position:

$$4t=150-6t.$$

**Time.**

$$10t=150\Rightarrow t=15\un{s}.$$

**Position.**  Substituting into one of the two laws:

$$x=4\cdot15=60\un{m}.$$

Check: $150-6\cdot15=60$ m, so both laws give the same position.
:::

::: esercizio Reconstructing a constant velocity [medio]
A point goes from $x_0=-12\un{m}$ to $x=48\un{m}$ in $10\un{s}$. Find the velocity and write the equation of motion assuming $t_0=0$.

![Straight-line motion in the same frame of reference.](fig/physics-04-05.svg "299x75")
>>> soluzione
**Displacement.**

$$\Delta x=x-x_0=48-(-12)=60\un{m}.$$

**Constant velocity.**

$$v=\frac{\Delta x}{\Delta t}=\frac{60}{10}=6\un{m/s}.$$

**Equation of motion.**  For $t_0=0$:

$$x(t)=x_0+vt=-12+6t.$$

**Check.**  At $t=10$ s we obtain $x(10)=-12+60=48\un{m}$, as required.
:::

::: esercizio Average acceleration with a possible reversal [base]
The velocity changes continuously and uniformly from $-3\un{m/s}$ to $9\un{m/s}$ in $4\un{s}$. Calculate the average acceleration and the instant at which the body reverses direction.

![In the velocity-time graph, slope and area have a physical meaning.](fig/physics-04-06.svg "398x234")
>>> soluzione
**Change in velocity.**  The velocity goes from $-3$ to $+9$ m/s:

$$\Delta v=v_f-v_i=9-(-3)=12\un{m/s}.$$

**Average acceleration.**

$$a_m=\frac{\Delta v}{\Delta t}=\frac{12}{4}=3\un{m/s^2}.$$

**Interpretation.**  The positive sign indicates that the velocity grows in the positive direction. Since the velocity is stated to be continuous, passing from a negative value to a positive one implies that it also takes the value zero. With a uniform change, $v(t)=-3+3t$, so the reversal takes place at $t=1.0\un{s}$.
:::

::: esercizio Cubic motion and variable acceleration [avanzato]
For $t\ge0$ a point moves according to

$$x(t)=1\un{m}
-\left(2\un{m/s}\right)t
+\left(0.5\un{m/s^3}\right)t^3.$$

Find $v(t)$ and $a(t)$, the first instant at which the motion reverses and the corresponding position.

![The cubic law decreases, reaches a minimum and then grows; for $t>0$ the concavity is upwards because $a(t)>0$.](fig/physics-04-07.svg "282x228")
>>> soluzione
**Velocity and acceleration with calculus.**

$$v(t)=\frac{\dd x}{\dd t}
=-2\un{m/s}
+\left(1.5\un{m/s^3}\right)t^2,
\qquad
a(t)=\frac{\dd v}{\dd t}
=\left(3\un{m/s^3}\right)t.$$

**Discrete reading.**  Over an interval $\Delta t$,

$$\frac{x(t+\Delta t)-x(t)}{\Delta t}
=-2\un{m/s}
+\left(1.5\un{m/s^3}\right)t^2
+\left(1.5\un{m/s^3}\right)t\Delta t
+\left(0.5\un{m/s^3}\right)(\Delta t)^2.$$

When $\Delta t$ decreases, the terms that explicitly contain the step shrink and the first two terms are left, that is, the instantaneous velocity $v(t)$. For a finite step the procedure is an approximation, and it falls short of an identity.

**Reversal.**  We set $v=0$:

$$-2\un{m/s}
+\left(1.5\un{m/s^3}\right)t^2=0
\Rightarrow t=\sqrt{\frac{4}{3}}\,\mathrm{s}=1.15\un{s}.$$

For $t\ge0$ this is the first root. Since $v$ goes from negative to positive, the point reverses direction.

**Position.**

$$x(1.15\un{s})
=1\un{m}
-\left(2\un{m/s}\right)(1.15\un{s})
+\left(0.5\un{m/s^3}\right)(1.15\un{s})^3
\simeq-0.54\un{m}.$$
:::

### Acceleration, braking and graphs {#accelerazione-frenata-e-grafici}

::: esercizio Starting from rest [base]
A cart starts from rest with acceleration $2.4\un{m/s^2}$ for $8\un{s}$. Calculate the final velocity and displacement.

![In the velocity-time graph, slope and area have a physical meaning.](fig/physics-04-08.svg "398x261")
>>> soluzione
**Data.**  $v_0=0$, $a=2.4\un{m/s^2}$, $t=8\un{s}$.

**Final velocity.**

$$v=v_0+at=0+2.4\cdot8=19.2\un{m/s}.$$

**Displacement.**

$$\Delta x=v_0t+\frac12at^2=0+\frac12(2.4)(8^2)=76.8\un{m}.$$

**Graphical check.**  In the $v$-$t$ graph the displacement is the area of the triangle: $\tfrac12\cdot8\cdot19.2=76.8$ m.
:::

::: esercizio Acceleration from distance and time [medio]
A body has $v_0=5\un{m/s}$ and travels $100\un{m}$ in $10\un{s}$ with constant acceleration. Find $a$ and $v_f$.

![In the velocity-time graph, slope and area have a physical meaning.](fig/physics-04-09.svg "398x234")
>>> soluzione
**Distance equation.**

$$\Delta x=v_0t+\frac12at^2.$$

**Substitution.**

$$100=5\cdot10+\frac12a(10)^2=50+50a.$$

**Acceleration.**

$$50a=50\Rightarrow a=1.0\un{m/s^2}.$$

**Final velocity.**

$$v_f=v_0+at=5+1\cdot10=15\un{m/s}.$$

Check: the average velocity for constant acceleration is $(5+15)/2=10$ m/s; in 10 s it produces 100 m.
:::

::: esercizio Uniform braking [base]
A vehicle travels at $25\un{m/s}$ and brakes with $a=-5\un{m/s^2}$. Calculate the stopping time and distance.

![In the velocity-time graph, slope and area have a physical meaning.](fig/physics-04-10.svg "398x321")
>>> soluzione
**Stopping time.**  At the end $v_f=0$:

$$0=25-5t\Rightarrow t=5\un{s}.$$

**Distance with the equation without time.**

$$v_f^2=v_0^2+2a\Delta x.$$

$$0=25^2+2(-5)\Delta x\Rightarrow \Delta x=\frac{625}{10}=62.5\un{m}.$$

**Graphical check.**  The area of the triangle under $v(t)$ is $\tfrac12\cdot5\cdot25=62.5$ m.
:::

::: esercizio Braking on two stretches with different grip [medio]
A car travels at $18\un{m/s}$. The driver reacts in $0.90\un{s}$; then the car brakes for $12\un{m}$ with acceleration $-3.0\un{m/s^2}$ and continues on a stretch with better grip with acceleration $-6.0\un{m/s^2}$ until it stops. Calculate the total distance and time.

![In the velocity-time graph, slope and area have a physical meaning.](fig/physics-04-11.svg "398x249")
>>> soluzione
**Reaction.**

$$s_r=18(0.90)=16.2\un{m}.$$

**Velocity after the first twelve metres.**

$$v_1^2=18^2+2(-3)(12)=252,
\qquad v_1=15.9\un{m/s}.$$

The time of this stretch is

$$t_1=\frac{v_1-18}{-3}=0.71\un{s}.$$

**Second braking stretch.**

$$0=v_1^2+2(-6)s_2\Rightarrow s_2=\frac{252}{12}=21.0\un{m},$$

$$t_2=\frac{0-v_1}{-6}=2.65\un{s}.$$

**Totals.**

$$s_{tot}=16.2+12+21.0=49.2\un{m},
\qquad t_{tot}=0.90+0.71+2.65=4.26\un{s}.$$
:::

::: esercizio Velocity profile of a lift [medio]
A lift starts from rest, reaches $2.0\un{m/s}$ upwards in $2.0\un{s}$, keeps its velocity for $5.0\un{s}$, stops in $1.0\un{s}$, stays still for $2.0\un{s}$ and then descends at constant velocity $1.5\un{m/s}$ for $4.0\un{s}$. In the idealised model, the passage from the stop to the constant velocity of descent is instantaneous; a real lift would introduce a short stretch of acceleration. Calculate the displacement, distance and average velocity over the whole interval.

![In the velocity-time graph, slope and area have a physical meaning.](fig/physics-04-12.svg "398x234")
>>> soluzione
**Upward displacement.**  The areas are a triangle, a rectangle and a second triangle:

$$\Delta y_{su}=\tfrac12(2)(2)+(5)(2)+\tfrac12(1)(2)=13\un{m}.$$

**Downward displacement.**

$$\Delta y_{giu}=(-1.5)(4)=-6\un{m}.$$

**Displacement and distance.**

$$\Delta y=13-6=7\un{m},
\qquad d=13+6=19\un{m}.$$

**Average velocity.**  The total time is $14\un{s}$:

$$v_m=\frac{7}{14}=0.50\un{m/s}$$

upwards. The stop contributes to the time and adds nothing to the area of the graph.
:::

::: esercizio Slopes of a position-time graph [base]
An $x$-$t$ graph is first increasing with a smaller and smaller slope, then horizontal, finally decreasing with a slope that grows in absolute value. Describe the signs of the velocity and of the acceleration in the three stretches.

![Qualitative sketch, not to scale: growth with decreasing slope, a stop and a return with a more and more negative slope.](fig/physics-04-13.svg "301x170")
>>> soluzione
**First stretch.**  The graph increases, hence $v>0$. The slope decreases, so the velocity decreases: $a<0$.

**Second stretch.**  The graph is horizontal, so $v=0$. If the stretch is a horizontal straight line, the slope does not change and $a=0$.

**Third stretch.**  The graph decreases, hence $v<0$. The slope becomes more and more negative, so $v$ decreases further and $a<0$.

**Reading without derivatives.**  The slope can be estimated with $\Delta x/\Delta t$ over small consecutive intervals: the sign and the variation of these ratios give the velocity and the acceleration respectively.
:::

::: esercizio Displacement and distance with negative velocity [medio]
A body has $v=4\un{m/s}$ for $3\un{s}$ and then $v=-2\un{m/s}$ for $5\un{s}$. Calculate the displacement and the distance.

![In the velocity-time graph, slope and area have a physical meaning.](fig/physics-04-14.svg "398x234")
>>> soluzione
**First stretch.**

$$\Delta x_1=4\cdot3=12\un{m}.$$

**Second stretch.**

$$\Delta x_2=(-2)\cdot5=-10\un{m}.$$

**Total displacement.**

$$\Delta x=12-10=2\un{m}.$$

**Distance.**  The magnitudes of the two displacements are added:

$$d=|12|+|-10|=22\un{m}.$$

In the $v$-$t$ graph, the displacement uses signed areas; the distance uses the absolute values of the areas.
:::

### Integrals: accumulating continuous contributions {#integrali-accumulare-contributi-continui}

::: esercizio Work of an increasing force [medio]
A force along $x$ is $F(x)=F_0+kx$ for $0\le x\le4\,\mathrm{m}$, with $F_0=3\un{N}$ and $k=2\un{N/m}$. Calculate the work with the integral and compare it with a trapezium estimate using the values at $x=0,1,2,3,4\,\mathrm{m}$.

![](fig/physics-04-15.svg "320x273")
>>> soluzione
**Exact integral.**

$$W=\int_0^4(F_0+kx)\dd x
=\left[F_0x+\frac12kx^2\right]_0^4
=12+16=28\un{J}.$$

**Tabulated values.**

$$F_0=3,\quad F_1=5,\quad F_2=7,\quad F_3=9,\quad F_4=11\,\mathrm{N}.$$

**Trapezium rule.**

$$W\simeq\frac{3+5}{2}(1)+\frac{5+7}{2}(1)+\frac{7+9}{2}(1)+\frac{9+11}{2}(1).$$

$$W\simeq4+6+8+10=28\un{J}.$$

The estimate coincides with the integral because the force is linear and the trapezium represents exactly the area under every straight stretch.
:::

::: esercizio Mass of a non-uniform bar [base]
A bar $L=2.0\un{m}$ long has linear density $\lambda(x)=\lambda_0+\alpha x$, with $\lambda_0=2\un{kg/m}$ and $\alpha=1\un{kg/m^2}$. Calculate the total mass and the position of the centre of mass

$$x_{CM}=\frac{\int_0^L x\lambda(x)\dd x}{\int_0^L\lambda(x)\dd x}.$$

![](fig/physics-04-16.svg "303x92")
>>> soluzione
**Total mass.**

$$M=\int_0^2(\lambda_0+\alpha x)\dd x
=\left[2x+\frac{x^2}{2}\right]_0^2
=4+2=6\un{kg}.$$

**First moment of the mass.**

$$\int_0^2x(\lambda_0+\alpha x)\dd x
=\int_0^2(2x+x^2)\dd x
=\left[x^2+\frac{x^3}{3}\right]_0^2
=4+\frac83=\frac{20}{3}\,\mathrm{kg\,m}.$$

**Centre of mass.**

$$x_{CM}=\frac{20/3}{6}=\frac{10}{9}\,\mathrm{m}
\simeq1.11\un{m}.$$

The centre of mass is shifted towards the denser end, as the diagram suggests.
:::

### Summary problems: mathematical tools and vectors {#problemi-di-sintesi-strumenti-matematici-e-vettori}

::: esercizio Numerical integral with trapezia [base]
A force along $x$ is measured at the points $x=0,1,2,3\,\mathrm{m}$ with values $0,4,6,2\,\mathrm{N}$. Estimate the work with the trapezium rule.
>>> soluzione
**Areas.**

$$W\simeq\frac{0+4}2(1)+\frac{4+6}2(1)+\frac{6+2}2(1)=11.0\un{J}.$$

The approximation is equivalent to interpolating the force linearly between successive measurements.
:::

### Motions in stages, data and inverse problems {#moti-a-tratti-dati-e-problemi-inversi}

::: esercizio Acceleration followed by cruising [avanzato]
A vehicle starts from rest, accelerates at $2\un{m/s^2}$ for $6\un{s}$ and then keeps the velocity reached for $10\un{s}$. Calculate the total distance and the average velocity.

![In the velocity-time graph, slope and area have a physical meaning.](fig/physics-04-17.svg "405x234")
>>> soluzione
**First stage.**  After 6 s:

$$v_1=0+2\cdot6=12\un{m/s},\qquad
s_1=\frac12(2)(6^2)=36\un{m}.$$

**Cruising.**  For the next 10 s:

$$s_2=v_1t_2=12\cdot10=120\un{m}.$$

**Total distance.**

$$s=36+120=156\un{m}.$$

**Average velocity.**

$$v_m=\frac{156}{6+10}=9.75\un{m/s}.$$

The result coincides with the total area under the $v$-$t$ graph divided by the total time.
:::

::: esercizio Acceleration in stages [medio]
A body has $v_0=3\un{m/s}$. For $0\le t\le4$ s, $a=2\un{m/s^2}$; for $4<t\le10$ s, $a=-1\un{m/s^2}$. Calculate the final velocity and the total displacement.

![In the velocity-time graph, slope and area have a physical meaning.](fig/physics-04-18.svg "398x234")
>>> soluzione
**First stage.**  With $a_1=2$ m/s$^2$ for 4 s:

$$v_4=3+2\cdot4=11\un{m/s},$$

$$s_1=3\cdot4+\frac12(2)(4^2)=28\un{m}.$$

**Second stage.**  For 6 s with $a_2=-1$ m/s$^2$:

$$v_{10}=11-1\cdot6=5\un{m/s},$$

$$s_2=11\cdot6+\frac12(-1)(6^2)=48\un{m}.$$

**Total.**

$$s=28+48=76\un{m}.$$

The final conditions of the first stage become the initial ones of the second.
:::

::: esercizio Dimensional error [medio]
A student writes $x=x_0+v_0t+\tfrac12at$. Show why the equation cannot be correct and give the right form.

![Qualitative sketch, not to scale: the slope of the position-time graph represents the velocity.](fig/physics-04-19.svg "266x184")
>>> soluzione
**Check of the units.**  In the formula proposed, $v_0t$ has units

$$\frac{\mathrm{m}}{\mathrm{s}}\cdot\mathrm{s}=\mathrm{m},$$

so it is a length.

**Wrong term.**  Instead

$$at=\frac{\mathrm{m}}{\mathrm{s\,^2}}\cdot\mathrm{s}=\mathrm{m/s},$$

which is a velocity and cannot be added to positions.

**Correction.**  A second factor of time is needed:

$$x=x_0+v_0t+\frac12at^2.$$

Now $at^2$ has the unit of a length and all the terms are homogeneous.
:::

::: esercizio Reconstruction from data [avanzato]
The positions measured are $x=1,4,9,16$ m at the instants $t=0,1,2,3$ s. Find a compatible quadratic law and obtain $v_0$ and $a$.

![The four data lie on a parabola; the graph serves to recognise the model, and the check of the units is needed all the same.](fig/physics-04-20.svg "284x236")
>>> soluzione
**Recognising the sequence.**  The values $1,4,9,16$ are the squares of $1,2,3,4$. To avoid adding a time to a pure number, we introduce the scales $x_*=1\un{m}$ and $t_*=1\un{s}$:

$$\frac{x(t)}{x_*}=\left(\frac{t}{t_*}+1\right)^2.$$

The same law, written with dimensionally explicit coefficients, is

$$x(t)=1\un{m}+(2\un{m/s})t+(1\un{m/s^2})t^2.$$

**Comparison with uniformly accelerated motion.**

$$x(t)=x_0+v_0t+\frac12at^2.$$

Comparing coefficients that have the same units:

$$x_0=1\un{m},\qquad v_0=2\un{m/s},\qquad \frac12a=1\un{m/s^2}.$$

**Acceleration.**

$$a=2\un{m/s^2}.$$

**Check without derivatives.**  The first differences are $3,5,7$ m; the second differences are $2,2$ m. With intervals of 1 s, a constant second difference of 2 m corresponds to a constant acceleration of $2$ m/s$^2$.
:::

::: esercizio Overtaking from rest [avanzato]
A lorry is $40\un{m}$ ahead and proceeds at $10\un{m/s}$. A car starts from rest with $a=2\un{m/s^2}$. Find when and where the overtaking takes place.

![Straight-line motion in the same frame of reference.](fig/physics-04-21.svg "299x75")
>>> soluzione
**Equations of motion.**  We place the origin at the starting point of the car:

$$x_A(t)=\frac12(2)t^2=t^2,\qquad x_C(t)=40+10t.$$

**Overtaking condition.**

$$t^2=40+10t\Rightarrow t^2-10t-40=0.$$

**Time.**  The positive root is

$$t=\frac{10+\sqrt{100+160}}{2}=13.06\un{s}.$$

**Position.**

$$x=t^2=(13.06)^2\simeq171\un{m}.$$

The negative root has no meaning for the motion after the initial instant.
:::

::: esercizio Velocity and acceleration [avanzato]
Give a physical example for each situation: (a) $v\ne0$, $a=0$; (b) $v=0$, $a\ne0$; (c) $v$ and $a$ with the same sign; (d) $v$ and $a$ with opposite signs.

![In the velocity-time graph, slope and area have a physical meaning.](fig/physics-04-22.svg "398x234")
>>> soluzione
**Case $v\ne0$, $a=0$.**  A car that proceeds on a straight road at constant velocity: the velocity is not zero and does not change.

**Case $v=0$, $a\ne0$.**  At the top of a vertical launch the instantaneous velocity is zero, while the acceleration stays $-g$.

**Case of the same sign.**  A body that falls, choosing downwards as positive, has $v>0$ and $a>0$: the speed increases.

**Case of opposite signs.**  A ball that rises with the axis positive upwards has $v>0$ and $a<0$: the speed decreases.

**Rule in one dimension.**  In straight-line motion the speed increases when velocity and acceleration have the same sign and decreases when they have opposite signs. In vector motion the general condition depends on the dot product $\vect v\cdot\vect a$.
:::

### Cross-topic and modelling problems {#problemi-trasversali-e-di-modellizzazione}

::: esercizio Acceleration obtained from slightly noisy data [medio]
A sensor supplies the positions

$$\begin{array}{c|ccccc}
t\,(\mathrm{s})&0&1&2&3&4\\
\hline
x\,(\mathrm{m})&0&2.1&8.0&18.2&31.9
\end{array}$$

Use the second central difference to estimate the acceleration at $t=2\un{s}$. Compare the result with the model $x(t)=2t^2$ and discuss why the values do not coincide exactly.

![Finite differences on experimental data depend on the step and are affected by noise.](fig/physics-04-23.svg "290x244")
>>> soluzione
**Discrete formula.**  With step $\Delta t=1\un{s}$,

$$a(2)\simeq\frac{x(3)-2x(2)+x(1)}{(\Delta t)^2}.$$

**Substitution.**

$$a(2)\simeq\frac{18.2-2(8.0)+2.1}{1^2}
=4.3\un{m/s^2}.$$

**Comparison with the model.**  For $x=2t^2$ we would have $a=4.0\un{m/s^2}$. The difference of $0.3\un{m/s^2}$ is compatible with rounding and noise in the positions.

**Interpretation.**  The derivative of the ideal model is exact for the model; the finite difference applied to real measurements is an estimate. Reducing the step does not always guarantee an improvement, because differences between numbers that are very close can amplify the noise.
:::

::: esercizio Distance from sampled velocities [avanzato]
The velocity of a bicycle is recorded every $2\un{s}$:

$$\begin{array}{c|ccccc}
t\,(\mathrm{s})&0&2&4&6&8\\
\hline
v\,(\mathrm{m/s})&0&4&7&7&3
\end{array}$$

Estimate the displacement with the trapezium rule and calculate the average velocity over the interval.

![With sampled velocities, the displacement is estimated by adding trapezoidal areas.](fig/physics-04-24.svg "407x221")
>>> soluzione
**Areas of the trapezia.**  For every interval of duration $\Delta t=2\un{s}$,

$$\Delta x_i\simeq\frac{v_i+v_{i+1}}{2}\Delta t.$$

We obtain

$$\Delta x_1=\frac{0+4}{2}\cdot2=4\un{m},$$

$$\Delta x_2=\frac{4+7}{2}\cdot2=11\un{m},
\quad
\Delta x_3=\frac{7+7}{2}\cdot2=14\un{m},$$

$$\Delta x_4=\frac{7+3}{2}\cdot2=10\un{m}.$$

**Total displacement.**

$$\Delta x\simeq4+11+14+10=39\un{m}.$$

**Average velocity.**

$$\bar v=\frac{39}{8}=4.88\un{m/s}.$$

Since all the velocities are positive, in this case displacement and distance coincide.
:::

::: esercizio Reaction, braking and an obstacle [avanzato]
A car travels at $15\un{m/s}$. The driver takes $0.80\un{s}$ to react; then the car brakes with constant acceleration $-6.0\un{m/s^2}$. Calculate the stopping distance. If the obstacle is $29\un{m}$ from the point at which it is perceived, find the impact velocity.

![The stopping distance is the sum of the reaction distance and the braking distance.](fig/physics-04-25.svg "263x116")
>>> soluzione
**Reaction distance.**  During the reaction the velocity stays about constant:

$$s_r=v_0t_r=15\cdot0.80=12.0\un{m}.$$

**Braking distance.**

$$0=v_0^2+2as_f
\Rightarrow
s_f=\frac{v_0^2}{2|a|}=\frac{225}{12}=18.75\un{m}.$$

**Total distance.**

$$s_{arresto}=12.0+18.75=30.75\un{m}.$$

The obstacle is closer, so the car does not stop in time.

**Impact velocity.**  After the reaction $29-12=17\un{m}$ of braking are left:

$$v^2=15^2+2(-6)(17)=21,
\qquad
v=4.58\un{m/s}.$$

The result is about $16.5\un{km/h}$: a non-zero speed, though much lower than the initial one.
:::

::: esercizio Acceleration profile of a lift [avanzato]
A lift starts from rest. It accelerates at $1.2\un{m/s^2}$ for $3\un{s}$, proceeds with zero acceleration for $5\un{s}$ and finally accelerates at $-1.2\un{m/s^2}$ for $3\un{s}$. Find the maximum velocity and the height travelled.

![An acceleration profile in stages lets us reconstruct first the velocity and then the distance.](fig/physics-04-26.svg "385x136")
>>> soluzione
**First phase.**  The velocity after $3$ s is

$$v_1=0+1.2\cdot3=3.6\un{m/s}.$$

The distance travelled is

$$s_1=\frac12at^2=\frac12(1.2)(3^2)=5.4\un{m}.$$

**Cruising.**  For $5$ s the velocity is constant:

$$s_2=3.6\cdot5=18.0\un{m}.$$

**Stopping.**  The final phase is symmetrical to the first: the velocity falls from $3.6$ to $0$ m/s and the distance is

$$s_3=\frac{3.6+0}{2}\cdot3=5.4\un{m}.$$

**Result.**

$$v_{max}=3.6\un{m/s},
\qquad
h=s_1+s_2+s_3=28.8\un{m}.$$

The calculation of the distances can also be read as the area under the velocity-time graph reconstructed from the acceleration profile.
:::

::: esercizio A graph with a corner [avanzato]
With $t$ expressed in seconds, the position of a point is $x(t)=|t-3|$ m for $0\le t\le6$ s. Describe the motion, find the velocities for $t<3$ s and $t>3$ s and explain why the instantaneous velocity is not defined at $t=3$ s. Calculate all the same the average velocity between $2.9$ and $3.1$ s.

![At the corner the left and right slopes are different: the instantaneous derivative does not exist.](fig/physics-04-27.svg "320x184")
>>> soluzione
**Before the corner.**  For $t<3$,

$$x=3-t,$$

so the slope is constant and is $v=-1\un{m/s}$.

**After the corner.**  For $t>3$,

$$x=t-3,$$

so $v=+1\un{m/s}$.

**Instant $t=3$ s.**  The slope from the left is $-1$, that from the right $+1$. There is no single limit of the slope, so the derivative and the instantaneous velocity are not defined at that point.

**Symmetrical average.**

$$\bar v=\frac{x(3.1)-x(2.9)}{0.2}
=\frac{0.1-0.1}{0.2}=0\un{m/s}.$$

The zero average does not mean that the point stayed still: in the two half intervals it travels equal distances in opposite directions. The corner is also an idealisation, because an instantaneous reversal would require an unlimited acceleration.
:::

::: esercizio Chase with a speed limit [avanzato]
A cyclist passes a checkpoint at constant velocity $6\un{m/s}$. Four seconds later a patrol starts from rest, with acceleration $3\un{m/s^2}$ up to a maximum velocity of $12\un{m/s}$, which it then keeps. Establish in which phase the patrol catches up, the time measured from the passage of the cyclist and the position.

![The law of the patrol changes when it reaches its maximum velocity; the meeting point must be sought in the right stretch.](fig/physics-04-28.svg "419x456")
>>> soluzione
**Acceleration time of the patrol.**  To reach $12$ m/s it takes

$$\tau_a=\frac{12}{3}=4\un{s}.$$

In this phase the patrol travels

$$s_a=\frac12(3)(4^2)=24\un{m}.$$

At the global time $t=8$ s, the cyclist is at $x_c=6\cdot8=48\un{m}$, so has not yet been reached.

**Phase at constant velocity.**  Let $\tau=t-4$ be the time elapsed since the patrol started. For $\tau\ge4$:

$$x_p=24+12(\tau-4)=12\tau-24.$$

The cyclist is at

$$x_c=6t=6(\tau+4)=6\tau+24.$$

**Meeting condition.**

$$12\tau-24=6\tau+24
\Rightarrow
\tau=8\un{s}.$$

So the global time is

$$t=\tau+4=12\un{s}.$$

**Position.**

$$x=6\cdot12=72\un{m}.$$

The patrol catches up four seconds after reaching its maximum velocity.
:::

### Summary problems: kinematics {#problemi-di-sintesi-cinematica}

::: esercizio Acceleration from three positions [base]
A particle has $x(0)=2\,\mathrm{m}$, $x(1\,\mathrm{s})=11\,\mathrm{m}$ and $x(2\,\mathrm{s})=16\,\mathrm{m}$. Assuming constant acceleration, find $v_0$ and $a$.
>>> soluzione
**Second difference.**  For unit intervals, $a=x_2-2x_1+x_0=-4\,\mathrm{m\,s^{-2}}$.

**Initial velocity.**  From $x(1)=x_0+v_0+\tfrac12a$, $v_0=11.0\,\mathrm{m\,s^{-1}}$. The negative value of $a$ indicates an initial slowing down.
:::

::: esercizio Braking limited by grip [base]
A car travels at $27\un{m/s}$. Assuming a maximum deceleration $a=\mu g$ with $\mu=0.65$, calculate the minimum stopping distance and time.
>>> soluzione
**Deceleration.**  $a=\mu g=6.38\un{m/s^2}$.

**Distance.**  $0=v^2-2as$, so $s=v^2/(2a)=57.2\un{m}$.

**Time.**  $t=v/a=4.23\un{s}$. The model neglects the reaction of the driver and changes in the grip.
:::

::: esercizio Complete vertical launch [base]
From the ground a ball is thrown upwards at $16\un{m/s}$. Calculate the maximum height, the time of rise and the time of return.
>>> soluzione
**Top.**  With $v=0$, $h=v_0^2/(2g)=13.0\un{m}$.

**Times.**  $t_\uparrow=v_0/g=1.63\un{s}$ and, by symmetry without air resistance, $t_{tot}=3.26\un{s}$.
:::

::: esercizio Displacement from a velocity-time graph [base]
The velocity grows linearly from 0 to $10\un{m/s}$ in $4\un{s}$, stays constant for $3\un{s}$ and falls linearly to zero in $2\un{s}$. Calculate the total displacement.
>>> soluzione
**Areas.**  The graph contains two triangles and a rectangle:

$$\Delta x=\frac12(4)(10)+(3)(10)+\frac12(2)(10)=60.0\un{m}.$$
:::

::: esercizio Chase with acceleration [base]
A target vehicle passes at $10\un{m/s}$. Five seconds later, from the same point, a pursuer starts from rest with constant acceleration $2.0\un{m/s^2}$. How long after its own start does the interception take place?
>>> soluzione
**Equations of motion.**  For the pursuer $x_I=t^2$; for the target $x_B=10(t+5)$, with $t$ measured from the start of the pursuer.

**Equation.**  $t^2-10t-50=0$. The positive root is $t=13.7\un{s}$; the position is $x=187\un{m}$.
:::

## Sources {#fonti}

The text, the formulas, the diagrams and the exercises of this chapter come from the course notes, the *Dispensa di fisica* (sections 0.28, 1.9-1.11, 1.14, 1.16, 1.18 and materials from sections 0.22, 1.4, 1.21, 1.22), which can be read in Italian in the reader of the galaxy. For reading on the site the layout, the colours of the figures, the numbering and the position of some boxes and exercises have changed; the opening section is written for the planet of this unit.

Works cited in the text:

1. G. Galilei, *Discorsi e dimostrazioni matematiche intorno a due nuove scienze*, Elsevier, Leiden, 1638; English translation by S. Drake, *Two New Sciences*, University of Wisconsin Press, Madison, 1974.

---
unit: physics-03
titolo: Uniform straight-line motion
sottotitolo: Position, velocity and equations of motion
volume: Physics volume
fonte: Dispensa di fisica, sections 0.25-0.27, 1.1-1.8 and materials from sections 0.22, 1.21, 1.22
origine: dispensa
---
## Before you start {#apertura}

A shuttle travels along a corridor of the station without changing velocity, and the control room must predict the instant at which it will pass a hatch. To do so it is necessary to distinguish the initial position from the displacement and to read the velocity as the slope of the position-time graph.

The chapter opens kinematics: frame of reference, position and trajectory, the passage from a film to a table of data, the equation of motion understood as a model, velocity and acceleration, uniform straight-line motion. The last sections take up again from the mathematical part of the course notes functions and graphs, sequences and limits, finite differences and derivatives, which serve to give a precise meaning to instantaneous velocity. The next chapter deals with [uniformly accelerated motion](unit:physics-04).

## Describing motion before explaining it {#s-1-1}

Watching a bus from the pavement we can say that it is moving. For a seated passenger, instead, the person in the next seat is at rest. The two statements do not contradict each other: they use different frames. Motion is a relation between the body, a frame of reference and a clock, and no body possesses it as an absolute property.

Kinematics arises from three elementary questions:

1. where is the object at a certain instant?
2. how does its position change with time?
3. how do the speed and the direction of the motion change?

The answers are encoded with position $\vect r(t)$, velocity $\vect v(t)$ and acceleration $\vect a(t)$.

::: quotidiano A navigation app already solves a problem in kinematics
The telephone estimates its position at successive instants, compares the coordinates, calculates an average velocity over short intervals and corrects the result with other sensors. The arrow that appears on the map falls short of a perfect instantaneous photograph: it is an estimate built from discrete data, measurement noise and a model of the motion.
:::

## How we learned to measure motion {#s-1-2}

::: storia From average velocity to digital data
The quantitative description of motion did not appear all at once. In the Middle Ages the Merton calculators and Nicole Oresme studied uniform variations of velocity and formulated results equivalent to the mean speed theorem. Oresme represented variable qualities with geometrical figures, anticipating the idea of reading a distance as the area under a velocity-time graph  [1](#fonti).

Galileo turned this reasoning into an experimental programme. Vertical fall was too fast for the instruments of the time; the inclined plane made it possible to slow the phenomenon down and to measure times and distances. In the *Discorsi* of 1638 the relation between distance travelled and the square of the time became part of a mathematical theory of uniformly accelerated motion  [2](#fonti). Modern kinematics keeps this approach: choose measurable quantities, build a law, compare it with the data.

In the nineteenth century the chronophotography of Muybridge and Marey made visible phases of motion too fast for the eye. Today high-speed cameras, radar, GPS, encoders and inertial sensors produce sequences of data. The underlying problem has stayed the same: reconstructing a continuous motion from observations made at separate instants.
:::

The medieval mean speed theorem and Galileo’s law should not, however, be identified without caution. The early authors often worked on “intensions” of qualities and on geometrical proofs; Galileo placed these relations within a new practice of measurement, idealisation and comparison with the motion of bodies. The modern formulation with functions $x(t)$, derivatives and graphs is a later reconstruction: useful for understanding the results, it does not coincide word for word with the historical language.

Chronophotography too changed the concept of evidence. The image sequences of Muybridge and Marey went beyond illustrating a motion already known: they made it possible to discuss footfalls, trajectories and time intervals invisible to the eye. Contemporary sensors continue this story and introduce new problems: synchronisation, sampling, filtering, calibration and software reconstruction. Every “track” is the joint result of phenomenon, instrument and algorithm.

![](fig/physics-03-01.svg "317x76")

## Frame of reference, position and trajectory {#s-1-3}

To describe a point particle an origin, oriented axes and a clock are needed. In the plane the position is

$$\vect r(t)=x(t)\vers i+y(t)\vers j.$$

The function $\vect r(t)$ is the **equation of motion**. Beyond the geometrical path, it specifies at which instant the body occupies each position.

The **trajectory** is the set of points crossed. Two motions can have the same trajectory and different equations of motion: two cyclists ride along the same road, and one of them sets off later or varies their speed more. The graph of the trajectory lives in space; the graph $x(t)$ or $y(t)$ relates one coordinate to time.

The displacement between $t_1$ and $t_2$ is

::: legge Displacement
$$\Delta\vect r=\vect r(t_2)-\vect r(t_1).$$
:::

The displacement is different from the length of the trajectory. In a complete lap of a track the distance travelled is the length of the track, while the displacement is zero.

::: nota The point particle
A car has dimensions, wheels and an orientation. If what interests us is the journey between two cities, it can be represented by a point located close to the centre of the vehicle. If what interests us is parking in a narrow space, the same approximation is not enough. No model is true or false in absolute terms: it is adequate or inadequate with respect to the question.
:::

### Discrete measurements and continuous motion {#misure-discrete-e-moto-continuo}

A video camera records frames separated by an interval $\Delta t$. The positions observed are therefore

$$\vect r_0,\vect r_1,\vect r_2,\ldots$$

associated with the instants $t_0,t_1,t_2,\ldots$. The continuous curve drawn between the points is a reconstruction. If the interval is large, fast details of the motion can be lost; if it is small, the measurement noise can become important.

![](fig/physics-03-02.svg "424x128")

## From film to data: sampling, finite differences and noise {#s-1-4}

Real kinematics almost always starts from a sequence of measurements, from which a function has yet to be built. A video camera records frames separated by an interval $\Delta t$; a GPS receiver supplies positions at a certain frequency; a distance sensor returns numerical samples. The continuous equation of motion $x(t)$ is therefore a model built from discrete data.

If the positions $x_k=x(t_k)$ are known at equally spaced instants, a first estimate of the velocity in the interval $[t_k,t_{k+1}]$ is

$$v_{k+1/2}\approx\frac{x_{k+1}-x_k}{\Delta t}.$$

This quantity belongs naturally to the centre of the interval, instead of exactly to its initial end. To estimate the velocity at the instant $t_k$ a central difference can be used:

::: legge Velocity from three consecutive samples
$$v_k\approx\frac{x_{k+1}-x_{k-1}}{2\Delta t}.$$
:::

The central difference compares a previous sample with a later one; for regular motions it is generally more accurate than the forward difference with the same time step.

The acceleration can be estimated from the velocities,

$$a_k\approx\frac{v_{k+1}-v_{k-1}}{2\Delta t},$$

or directly from the positions:

The combination $x_{k+1}-2x_k+x_{k-1}$ measures how much the sequence of positions departs from linear growth. If the motion has constant velocity, it is zero; if the velocity increases, it tends to have the sign of the acceleration.

::: approfondimento Why reducing the step does not solve every problem
A smaller time step follows the fast changes of the motion better, and it makes the differences more sensitive to noise. If every position has an error of a few millimetres, dividing a difference between positions by a very small interval can produce artificial oscillations in the velocity; calculating a second difference amplifies this effect further. The choice of $\Delta t$ must therefore balance time resolution and numerical stability.
:::

![](fig/physics-03-03.svg "444x235")

::: esempio Velocity and acceleration from a table
A video camera records, every $0.20\,\mathrm{s}$, the positions

$$0.00,\quad0.04,\quad0.16,\quad0.36,\quad0.64\ \mathrm{m}.$$

The velocity at the central time $t_2=0.40\,\mathrm{s}$ is estimated with

$$v_2\approx\frac{x_3-x_1}{2\Delta t}
=\frac{0.36-0.04}{0.40}
=0.80\un{m/s}.$$

The acceleration at the same instant is

$$a_2\approx\frac{x_3-2x_2+x_1}{(0.20)^2}
=\frac{0.36-2(0.16)+0.04}{0.04}
=2.0\un{m/s^2}.$$

The sequence coincides with $x=t^2$, for which the exact value of the acceleration is precisely $2\,\mathrm{m/s^2}$. The example shows how an instantaneous quantity can be reconstructed from neighbouring measurements.
:::

## Equations of motion as models instead of isolated formulas {#s-1-5}

An equation of motion assigns a position to every instant of the domain considered. The parameters in the formula have a physical meaning and must be read together with their units. In the relation

$$x(t)=x_0+v_0t+\frac12at^2,$$

$x_0$ is the position at the instant chosen as zero, $v_0$ is the velocity at that instant and $a$ is the constant acceleration. The formula holds only over the interval in which the acceleration can be treated as constant.

The time domain is part of the model. A law such as $x=2+5t-1.5t^2$ can represent the motion of a cart well for a few seconds, and cannot be extended indefinitely without asking what happens outside the interval observed. At large times it would predict more and more negative positions and velocities of growing magnitude; the real situation could include instead a collision, a stop or the end of the track.

The origin of time is a choice too. If we introduce $\tau=t-t_0$, the same trajectory can be rewritten using a new initial instant. The coefficients of the equation of motion change, while the motion stays the same. This flexibility allows us to choose $t=0$ at the most convenient moment: departure, launch, entry into a bend or start of the recording.

::: nota How to read an equation of motion before calculating
1. Check the units of every term: all of them must have the dimension of a length.
2. Calculate $x(0)$ to recognise the initial position.
3. Study the sign of the velocity to understand the direction of the motion.
4. Look for the instants at which $v=0$, which can indicate stops or reversals.
5. Check the physical interval of validity: a mathematical formula can go on even when the phenomenon described has ended.
:::

## Velocity: how quickly position changes {#s-1-6}

The average velocity in the interval $[t_1,t_2]$ is

::: legge Average velocity
$$\vect v_m=\frac{\Delta\vect r}{\Delta t}
=\frac{\vect r(t_2)-\vect r(t_1)}{t_2-t_1}.$$
:::

It is a vector oriented like the displacement, whatever the shape of the whole trajectory. If an athlete completes a lap and returns to the starting point, the average velocity over the whole lap is zero even though their speed was never zero.

The instantaneous velocity describes the motion at a single instant. In the language of calculus it is the limit of the average velocities over smaller and smaller intervals:

::: legge Instantaneous velocity
$$\vect v(t)=\frac{\dd\vect r}{\dd t}.
\tag{1}$$
:::

Equation (1) is a limit; a finite difference gives an estimate of it over a measurable interval.
Geometrically it is tangent to the trajectory. In straight-line motion the sign of the component $v_x$ indicates the direction: $v_x>0$ means that $x$ grows, $v_x<0$ that it decreases.

::: approfondimento The discrete, numerical route
Without using the derivative, the velocity close to the instant $t_k$ is estimated with measured positions:

$$\vect v_k\approx\frac{\vect r_{k+1}-\vect r_k}{\Delta t}.$$

An estimate that is often better uses one earlier point and one later point:

$$\vect v_k\approx\frac{\vect r_{k+1}-\vect r_{k-1}}{2\Delta t}.$$

The second formula balances the information on the two sides of the instant. It is a centred finite difference, widely used in video analysis and in numerical simulations.
:::

::: quotidiano Average velocity of a journey and instantaneous velocity
A journey of $120\un{km}$ completed in two hours has an average speed of $60\un{km/h}$. This does not imply that the speedometer always read 60: there may have been traffic lights, motorway stretches and stops. The average sums up the whole interval; the speedometer approximates the instantaneous value.
:::

## Acceleration: how velocity changes {#s-1-7}

The average acceleration is

$$\vect a_m=\frac{\Delta\vect v}{\Delta t}.$$

The instantaneous acceleration is

::: legge Instantaneous acceleration
$$\vect a(t)=\frac{\dd\vect v}{\dd t}
=\frac{\dd^2\vect r}{\dd t^2}.$$
:::

Saying that a body accelerates does not necessarily mean that the magnitude of its velocity increases. Acceleration measures any change of the velocity vector: an increase in magnitude, a decrease, a change of direction or a combination of these effects.

A car that brakes while proceeding towards $x>0$ has $v_x>0$ and $a_x<0$. A car that proceeds towards $x<0$ and slows down has $v_x<0$ and $a_x>0$. The word “deceleration” can be intuitive, and the signs become clear only after the axis has been chosen.

::: approfondimento The discrete, numerical route
From a sequence of velocities we estimate

$$\vect a_k\approx\frac{\vect v_{k+1}-\vect v_k}{\Delta t}.$$

If only positions equally spaced in time are known, the finite difference can be combined twice:

$$\vect a_k\approx\frac{\vect r_{k+1}-2\vect r_k+\vect r_{k-1}}{(\Delta t)^2}.$$

This formula compares how much the next displacement differs from the previous one. If the displacements in equal intervals are identical, the acceleration is about zero.
:::

::: quotidiano The body perceives mostly acceleration
In a train that travels at constant velocity, a passenger can read without noticing the motion. Departure, braking and a bend are perceived instead, because the velocity changes. The sensor used to rotate the screen of a smartphone also exploits an accelerometer: when the telephone is supported, the device measures the proper acceleration produced by the supporting force and the software uses this information to estimate the vertical. In ideal free fall, instead, the reading tends to zero.
:::

::: storia From geometrical velocity to the derivative
Galileo describes uniformly accelerated motion by comparing distances and times in the *Third Day* of the *Two New Sciences*  [2](#fonti). In the seventeenth century instantaneous velocity did not yet have the modern notation: the passage from an average ratio to a value at an instant was one of the problems that fed the birth of calculus. Newton spoke of “fluxions” for the velocities of change  [3](#fonti); the notation $\dd x/\dd t$, more common in physics today, comes instead from the Leibnizian tradition. The modern formula should therefore be read as the synthesis of problems on tangents, times and changes, and it did not appear all at once.
:::

## Uniform straight-line motion {#s-1-8}

When the velocity is constant, the acceleration is zero and the equation of motion along an axis is

::: legge Uniform straight-line motion
$$x(t)=x_0+v(t-t_0).$$
:::

The $x$–$t$ graph is a straight line. The slope is the velocity: a steeper line corresponds to a greater magnitude. A horizontal line represents a constant position, that is, a body at rest in the frame chosen.

The formula establishes only that the velocity does not change, and says nothing about the interactions of the body. In an inertial frame, dynamics will link this condition to a zero resultant of the external forces.

::: quotidiano Conveyor belt and moving walkway
A point of the belt moves almost uniformly in the straight stretch. A person who walks on the belt combines their own velocity with respect to the belt with that of the belt with respect to the floor. The problem is at once a uniform motion and a problem of relative velocity.
:::

## Functions and graphs: seeing a law before calculating it {#s-0-25}

A function associates with every allowed value of the independent variable a single value of the dependent variable. The notation $y=f(x)$ does more than specify a formula: it states that $y$ depends on $x$. The **domain** is the set of allowed values of $x$; the image is the set of values obtained for $y$.

In physics some fundamental families recur:

- linear or affine function, $y=mx+q$: constant slope;
- quadratic function, $y=ax^2+bx+c$: constant second derivative $y”=2a$; the geometrical curvature of the parabola, instead, varies along the curve;
- power law, $y=Cx^n$: scaling behaviour;
- exponential, $y=y_0e^{kx}$: constant relative change;
- logarithm, $y=\ln x$: slow growth and inversion of the exponential;
- sinusoidal function, $y=A\cos(\omega t+\phi)$: oscillations and waves.

The graph makes it possible to recognise sign, zeros, maxima, minima, intervals of growth and concavity. The axes must show quantities and units. A graph without a scale can communicate a trend, but it does not allow a quantitative reading.

Transformations help to build complex graphs from known ones. If $y=f(x)$, then $f(x-a)$ shifts the graph to the right by $a$, $f(x)+b$ shifts it upwards, $Af(x)$ changes the amplitude, $f(bx)$ changes the horizontal scale.

A function can be defined piecewise. A thermostat, a contact force or a digital signal change law in different regions. Continuity should not be taken for granted: in some models a quantity can have an ideal jump, even if the real process takes place over a very short interval.

::: quotidiano Why data are linearised
A power relation $y=Cx^n$ becomes

$$\log y=\log C+n\log x.$$

On a log-log graph it therefore appears as a straight line of slope $n$. An exponential $y=y_0e^{kx}$ becomes $\ln y=\ln y_0+kx$: on a semi-logarithmic graph it appears as a straight line. These transformations make it possible to recognise the form of an experimental law.
:::

## Sequences, sums and the idea of limit {#s-0-26}

A sequence is an ordered list of numbers $a_1,a_2,a_3,\ldots$. It can represent repeated measurements, positions sampled at regular times or more and more accurate approximations. The sum

$$\sum_{k=1}^{N}a_k=a_1+a_2+\cdots+a_N$$

lets us write discrete contributions in compact form.

The geometric progression

$$1+r+r^2+\cdots+r^N$$

has sum

$$\sum_{k=0}^{N}r^k=\frac{1-r^{N+1}}{1-r},\qquad r\ne1.$$

If $|r|<1$, as $N$ grows the term $r^{N+1}$ tends to zero and the infinite sum is

$$\sum_{k=0}^{\infty}r^k=\frac1{1-r}.$$

The word “infinite” does not mean that infinitely many operations are materially completed. It indicates the limit towards which the partial sums tend.

A limit describes the behaviour of a function or of a sequence when the variable approaches a value. The notation

$$\lim_{x\to a}f(x)=L$$

states that $f(x)$ can be made arbitrarily close to $L$ by choosing $x$ close enough to $a$, even if $f(a)$ were not defined. Continuity at $a$ requires that the limit exist and coincide with $f(a)$.

::: approfondimento Getting closer without “setting equal to zero”
In the ratio $(f(x+h)-f(x))/h$, the denominator is never set equal to zero. What is studied is what happens for smaller and smaller non-zero values of $h$. The limit is a property of the trend of the ratios, and no division by zero is involved.
:::

## Finite differences and derivatives {#s-0-27}

::: storia Tangents, areas and the birth of calculus
Differential and integral calculus condensed problems studied for centuries: instantaneous velocities, tangents, maxima, areas and infinite sums. In the late seventeenth century Newton and Leibniz worked out substantially independent formulations. Newton linked “fluxions” to motion and to quantities that vary with time; Leibniz built a language of differentials and introduced a notation that spread on the continent and remains at the basis of symbols such as $\dd x$ and $\int$. Both depended on earlier results on indivisibles, series, tangents and quadratures. The rigorous formulation by means of limits was fully developed only in the following centuries.  [3, 4, 5](#fonti)
:::

The average slope of a function between $x$ and $x+\Delta x$ is

$$\frac{\Delta f}{\Delta x}
=\frac{f(x+\Delta x)-f(x)}{\Delta x}.$$

In the graph it is the slope of the secant line. When the interval is reduced, the secant tends to the tangent. The derivative is the limit

$$f'(x)=\frac{\dd f}{\dd x}
=\lim_{\Delta x\to0}\frac{f(x+\Delta x)-f(x)}{\Delta x}.$$

In physics the derivative represents an instantaneous rate: velocity $\dd x/\dd t$, acceleration $\dd v/\dd t$, power $\dd W/\dd t$, current $\dd Q/\dd t$.

![](fig/physics-03-04.svg "331x252")

The fundamental rules are

$$\frac{\dd}{\dd x}(c)=0,
\qquad
\frac{\dd}{\dd x}(x^n)=nx^{n-1},$$

$$(af+bg)'=af'+bg',
\qquad
(fg)'=f'g+fg',$$

$$\left(\frac fg\right)'=\frac{f'g-fg'}{g^2},
\qquad
\frac{\dd}{\dd x}f(g(x))=f'(g(x))g'(x).$$

For the most common functions,

$$\frac{\dd}{\dd x}e^x=e^x,
\quad
\frac{\dd}{\dd x}\ln x=\frac1x,
\quad
\frac{\dd}{\dd x}\sin x=\cos x,
\quad
\frac{\dd}{\dd x}\cos x=-\sin x,$$

with the angles expressed in radians.

::: approfondimento Derivatives from sampled data
If values are available at intervals $\Delta t$, finite differences are used. The forward difference is

$$f'(t_i)\simeq\frac{f_{i+1}-f_i}{\Delta t};$$

the central difference is

$$f'(t_i)\simeq\frac{f_{i+1}-f_{i-1}}{2\Delta t}.$$

The second is generally more accurate for regular data, and both amplify the noise when $\Delta t$ is too small. There is therefore no universally best step.
:::

## Case studies and experimental activities {#casi}

### Case study: obtaining velocity and acceleration from a video {#caso-di-studio-ricavare-velocita-e-accelerazione-da-un-video}

A video camera records a small ball every $0.10\un{s}$. After the spatial calibration we obtain, in metres,

$$\begin{array}{c|ccccc}
t\ (\mathrm{s}) & 0.00&0.10&0.20&0.30&0.40\\\hline
x\ (\mathrm{m}) &0.000&0.055&0.205&0.455&0.805
\end{array}$$

A central estimate of the velocity at $t=0.20\un{s}$ is

$$v(0.20)\approx\frac{x(0.30)-x(0.10)}{0.20}
=\frac{0.455-0.055}{0.20}=2.00\un{m/s}.$$

A central estimate of the acceleration is

$$a(0.20)\approx\frac{x(0.30)-2x(0.20)+x(0.10)}{(0.10)^2}
=10.0\un{m/s^2}.$$

If each position varies by just $2\un{mm}$, the second difference can change appreciably because it combines three measurements and divides by $\Delta t^2$. Reducing the step increases the time resolution, and it can amplify the noise. For this reason experimental analysis often uses fits over several points, stated filters and error bars, instead of blindly differentiating every pair of samples.

### Experimental activity: video analysis of a straight-line motion {#attivita-sperimentale-analisi-video-di-un-moto-rettilineo}

**Aim.**  to obtain position, velocity and acceleration from a sequence of images and to compare two methods of numerical processing.

**Materials or data.**  a fixed smartphone, a visible metric reference, a small ball or cart and software for reading the frames.

**Procedure.**

1. Film the motion from the side, avoiding oblique perspective and movements of the camera.
2. Calibrate the scale with a known length and record ten or more pairs $(t,x)$.
3. Calculate the velocity with forward and central differences, then compare the results.
4. Estimate the acceleration by means of second differences or by fitting a parabola to the position data.
5. Repeat the analysis with a doubled time step.

**Check and discussion.**  compare the results obtained with the different time steps and distinguish resolution, noise and possible systematic errors of calibration or perspective.

**Safety.**  keep the smartphone still and protected; use light objects and leave the trajectory free.

### Experimental activity: from the video to the model: position and residuals {#attivita-sperimentale-dal-video-al-modello-posizione-e-resid}

**Aim.**  to distinguish the physical change of the motion from the variability introduced by numerical processing, comparing a linear model with one with constant acceleration.

**Data for working without apparatus.**  The table contains **synthetic data**, built by adding small deviations to a parabolic law. It does not come from an experiment. The times are assumed exact; the positions are rounded to the millimetre. For the comparison assume a standard uncertainty on the position of $0.002\un{m}$, chosen for teaching purposes and not derived from repeated measurements.

| $t$ (s) | $x$ (m) | $t$ (s) | $x$ (m) |
|–|–|–|–|
| $0.00$ | $0.100$ | $0.60$ | $0.365$ |
| $0.10$ | $0.125$ | $0.70$ | $0.435$ |
| $0.20$ | $0.155$ | $0.80$ | $0.518$ |
| $0.30$ | $0.198$ | $0.90$ | $0.602$ |
| $0.40$ | $0.242$ | $1.00$ | $0.700$ |
| $0.50$ | $0.300$ |  |  |

**Processing.**

1. Plot $x$ as a function of $t$, showing units and uncertainty bars. Describe how the slope changes before fitting a model.
2. With a spreadsheet, fit by least squares first a straight line $x_{\mathrm{lin}}=b_0+b_1t$, then a parabola $x_{\mathrm{quad}}=c_0+c_1t+c_2t^2$. Associate units and physical meaning with the coefficients; for the parabola obtain $a=2c_2$.
3. Calculate the residuals $r_i=x_i-x_{\mathrm{model}}(t_i)$ for both fits. Draw them against time in two panels with the same vertical scale and a line at $r=0$. An adequate model must leave no systematic curvature in the residuals.
4. Estimate $a$ by means of second differences at the internal points. Repeat using only the samples at $t=0$, $0.20$, $0.40$, $0.60$, $0.80$, $1.00\,\mathrm{s}$. Compare the scatter of the estimates with the acceleration of the parabolic fit.

**What to hand in and criterion of success.**  Hand in the position-time graph, the two graphs of the residuals, the coefficients with units and a comment of five lines. The work is complete if it compares the models through the trend and the scale of the residuals, explains why second differences amplify the deviations and distinguishes agreement with synthetic data from an experimental validation. A quantitative comparison must state the criterion adopted, for example the root mean square deviation, without judging only the look of the curve.

## Glossary {#glossario}

- **Derivative**: Limit of the ratio between changes when the interval tends to zero; it describes an instantaneous rate of change.
- **Finite difference**: Ratio or change calculated over a non-zero interval; it approximates a derivative with an error that depends on the step and on the data.
- **Limit**: Value towards which a function or a sequence tends when the variable approaches a point or grows without limit.
- **Frame of reference**: Set formed by an observer, a clock and a procedure for assigning positions and times to events; it is more than the drawing of the axes.

## Exercises {#esercizi}

The exercises follow those of the course notes. Every solution is hidden until you open it: first try to set up the problem on your own.

### Functions and graphs: seeing a law before calculating it {#funzioni-e-grafici-vedere-una-legge-prima-di-calcolarla}

::: esercizio Piecewise calibration of a detector [medio]
The response of a detector is described by

$$S(E)=
\begin{cases}
0\un{V}, & E<2\un{MeV},\\
\left(1.5\un{V/MeV}\right)
\left(E-2\un{MeV}\right),
& 2\un{MeV}\le E\le6\un{MeV},\\
6\un{V}, & E>6\un{MeV}.
\end{cases}$$

where $E$ is an energy and $S$ is an electric voltage. The coefficient of the linear stretch therefore has units $\mathrm{V/MeV}$. Calculate $S$ for $E=1.0$, $4.0$ and $8.0\,\mathrm{MeV}$, then interpret threshold and saturation.

![](fig/physics-03-05.svg "380x210")
>>> soluzione
**Value below threshold.**  For $E=1.0<2$,

$$S=0.$$

**Linear regime.**  For $E=4.0$,

$$S=\left(1.5\un{V/MeV}\right)\left(4.0\un{MeV}-2.0\un{MeV}\right)=3.0\un{V}.$$

**Saturated regime.**  For $E=8.0>6$,

$$S=6\un{V}.$$

**Interpretation.**  The threshold indicates that energies below $2\,\mathrm{MeV}$ produce no recorded signal in the model. Above $6\,\mathrm{MeV}$ the detector no longer distinguishes higher energies because the output is limited to $6\,\mathrm{V}$.
:::

::: esercizio Recognising a power law from the data [medio]
A quantity $Y$ takes the following values:

$$\begin{array}{c|cccc}
X&1&2&4&8\\ \hline
Y&3&12&48&192
\end{array}$$

Check that the data follow a law $Y=CX^n$ and find $C$ and $n$.

![](fig/physics-03-06.svg "318x238")
>>> soluzione
**Successive ratios.**  When $X$ doubles, $Y$ is multiplied by four:

$$\frac{12}{3}=\frac{48}{12}=\frac{192}{48}=4.$$

**Exponent.**  If $Y\propto X^n$, doubling $X$ produces a factor $2^n$. Hence

$$2^n=4=2^2\quad\Rightarrow\quad n=2.$$

**Constant.**  With $X=1$ and $Y=3$,

$$C=3.$$

**Law.**

$$Y=3X^2.$$

The check with $X=8$ gives $3\cdot64=192$, in agreement with the table.
:::

### Sequences, sums and the idea of limit {#successioni-somme-e-idea-di-limite}

::: esercizio The total distance of a bouncing ball [medio]
A ball is dropped from $h_0=2.0\un{m}$. After every impact it rises to $60\%$ of the previous height. Calculate the total distance travelled until the bounces ideally become infinitely many.

![](fig/physics-03-07.svg "272x257")
>>> soluzione
**First fall.**  The ball travels $h_0$ downwards once only.

**Later bounces.**  Every bounce height is travelled twice, once up and once down:

$$D=h_0+2h_0(0.6+0.6^2+0.6^3+\cdots).$$

**Geometric sum.**

$$0.6+0.6^2+\cdots=\frac{0.6}{1-0.6}=1.5.$$

**Total distance.**

$$D=2.0+2(2.0)(1.5)=8.0\un{m}.$$

The model idealises impacts closer and closer together; in reality dissipation, deformations and finite dimensions interrupt the process.
:::

::: esercizio A limit from a table of difference quotients [base]
For $f(x)=x^2$, calculate

$$Q(h)=\frac{f(3+h)-f(3)}{h}$$

for $h=1$, $0.1$, $0.01$, $-0.1$ and $-0.01$. Deduce the value towards which $Q(h)$ tends when $h\to0$.

![](fig/physics-03-08.svg "320x204")
>>> soluzione
**Algebraic simplification.**

$$Q(h)=\frac{(3+h)^2-9}{h}
=\frac{6h+h^2}{h}=6+h,
\qquad h\ne0.$$

**Values.**

$$Q(1)=7,\quad Q(0.1)=6.1,\quad Q(0.01)=6.01,$$

$$Q(-0.1)=5.9,\quad Q(-0.01)=5.99.$$

**Limit.**  The values approach $6$ from both sides:

$$\lim_{h\to0}Q(h)=6.$$

The ratio is not defined for $h=0$, and yet its limit exists.
:::

### Finite differences and derivatives {#differenze-finite-e-derivate}

::: esercizio Velocity and acceleration from sampled data [medio]
The position of a cart is measured every second:

$$\begin{array}{c|ccccc}
t\,(\mathrm{s})&0&1&2&3&4\\ \hline
x\,(\mathrm{m})&0.0&1.1&4.0&9.2&16.1
\end{array}$$

Use central differences to estimate the velocity at $t=2\,\mathrm{s}$ and the second difference to estimate the acceleration at the same instant.

![](fig/physics-03-09.svg "311x259")
>>> soluzione
**Central velocity.**  With $\Delta t=1\un{s}$,

$$v(2)\simeq\frac{x(3)-x(1)}{2\Delta t}
=\frac{9.2-1.1}{2}=4.05\un{m/s}.$$

**Second difference.**

$$a(2)\simeq\frac{x(3)-2x(2)+x(1)}{(\Delta t)^2}.$$

**Calculation.**

$$a(2)\simeq9.2-2(4.0)+1.1
=2.30\un{m/s^2}.$$

**Interpretation.**  The data are close to a quadratic law without being perfectly exact. Finite differences give local estimates, each with its own uncertainty.
:::

::: esercizio Force from a potential energy [medio]
A one-dimensional system has potential energy

$$U(x)=\alpha x^2-\beta x^3,
\qquad
\alpha=4\un{J/m^2},
\quad
\beta=2\un{J/m^3}.$$

The coordinate $x$ is expressed in metres. The force is $F(x)=-\dd U/\dd x$. Find $F(x)$, the points of equilibrium and the local stability.

![](fig/physics-03-10.svg "237x240")
>>> soluzione
**Derivative.**

$$\frac{\dd U}{\dd x}=2\alpha x-3\beta x^2.$$

**Force.**

$$F(x)=-(2\alpha x-3\beta x^2)=3\beta x^2-2\alpha x.$$

**Equilibria.**  The points of equilibrium satisfy $F=0$:

$$x(3\beta x-2\alpha)=0
\quad\Rightarrow\quad
x=0,\qquad x=\frac{2\alpha}{3\beta}=\frac43\,\mathrm{m}.$$

**Stability.**  A minimum of $U$ is stable, a maximum is unstable. The second derivative is

$$U”(x)=2\alpha-6\beta x.$$

At $x=0$, $U”=2\alpha>0$: stable equilibrium. At $x=4/3\,\mathrm{m}$, $U”=2\alpha-4\alpha=-2\alpha<0$: unstable equilibrium.
:::

### Summary problems: mathematical tools and vectors {#problemi-di-sintesi-strumenti-matematici-e-vettori}

::: esercizio Slope and intercept from data [base]
A linear relation passes through the experimental points $(1.0,2.6)$ and $(5.0,8.2)$. Find the slope, the intercept and the value predicted at $x=3.0$.
>>> soluzione
**Slope.**  $m=(8.2-2.6)/(5.0-1.0)=1.40$.

**Intercept.**  $q=2.6-m(1.0)=1.20$.

**Prediction.**  $y(3)=m(3)+q=5.40$. A true experimental analysis would require more points and uncertainties.
:::

::: esercizio Central derivative from sampled data [base]
The positions at times $0$, $0.5$ and $1.0\,\mathrm{s}$ are $0$, $1.2$ and $4.8\,\mathrm{m}$ respectively. Estimate the velocity at $0.5\,\mathrm{s}$ with a central difference.
>>> soluzione
**Formula.**

$$v(0.5)\simeq\frac{x(1.0)-x(0)}{2(0.5)}=\frac{4.8}{1.0}=4.80\un{m/s}.$$

The estimate averages information before and after the central instant.
:::

### Motions in stages, data and inverse problems {#moti-a-tratti-dati-e-problemi-inversi}

::: esercizio Chase with a delayed start [avanzato]
Car A passes a point at $15\un{m/s}$. Five seconds later, from the same point, B starts from rest with $a=3\un{m/s^2}$. When and where does B reach A?

![Straight-line motion in the same frame of reference.](fig/physics-03-11.svg "299x75")
>>> soluzione
**Clock.**  We set $\tau=0$ when B starts. At that instant A already has a lead

$$x_{A0}=15\cdot5=75\un{m}.$$

**Equations of motion.**

$$x_A(\tau)=75+15\tau,\qquad x_B(\tau)=\frac12(3)\tau^2=1.5\tau^2.$$

**Equality of the positions.**

$$1.5\tau^2=75+15\tau\Rightarrow \tau^2-10\tau-50=0.$$

The positive root is

$$\tau=5+5\sqrt3=13.66\un{s}.$$

**Position.**

$$x=1.5(13.66)^2\simeq280\un{m}.$$

With respect to the departure of A, the meeting takes place after $18.66$ s.
:::

::: esercizio Average velocity over equal distances [avanzato]
A route is divided into two stretches of equal length, travelled at $60\un{km/h}$ and $90\un{km/h}$. Calculate the average speed.

![Straight-line motion in the same frame of reference.](fig/physics-03-12.svg "299x72")
>>> soluzione
**Choice of a symbolic distance.**  Let $L$ be the length of each stretch. The total distance is $2L$.

**Times.**

$$t_1=\frac{L}{60},\qquad t_2=\frac{L}{90}$$

with consistent hours and kilometres.

**Mean.**

$$v_m=\frac{2L}{L/60+L/90}=\frac{2}{1/60+1/90}=72\un{km/h}.$$

**Remark.**  The arithmetic mean $75$ km/h is not used, because the times spent at the two speeds are different.
:::

### Cross-topic and modelling problems {#problemi-trasversali-e-di-modellizzazione}

::: esercizio Frames at regular intervals [avanzato]
A video camera records the position of a cart every $0.5\un{s}$:

$$\begin{array}{c|ccccc}
t\,(\mathrm{s})&0&0.5&1.0&1.5&2.0\\
\hline
x\,(\mathrm{m})&0&0.6&2.4&5.4&9.6
\end{array}$$

Calculate the average velocities in the four intervals, recognise the type of motion and estimate the velocity at the instant $t=1.0\un{s}$ with a central difference.

![In equal intervals of time, growing distances indicate an increasing velocity.](fig/physics-03-13.svg "461x82")
>>> soluzione
**Velocity over the single intervals.**

$$\bar v_{0-0.5}=\frac{0.6-0}{0.5}=1.2\un{m/s},$$

$$\bar v_{0.5-1.0}=\frac{2.4-0.6}{0.5}=3.6\un{m/s},$$

$$\bar v_{1.0-1.5}=\frac{5.4-2.4}{0.5}=6.0\un{m/s},
\qquad
\bar v_{1.5-2.0}=\frac{9.6-5.4}{0.5}=8.4\un{m/s}.$$

**Acceleration.**  The velocities increase each time by $2.4\un{m/s}$ in $0.5\un{s}$:

$$a=\frac{2.4}{0.5}=4.8\un{m/s^2}.$$

The motion is compatible with a constant acceleration and a start from rest.

**Central difference at $t=1$ s.**

$$v(1)\simeq\frac{x(1.5)-x(0.5)}{1.5-0.5}
=\frac{5.4-0.6}{1.0}=4.8\un{m/s}.$$

The central difference uses data on the two sides of the instant and gives a more balanced estimate than a purely forward difference.
:::

::: esercizio Overtaking with vehicles of finite length [avanzato]
A car $4.5\un{m}$ long travels at $27\un{m/s}$ and its front is $12\un{m}$ from the rear of a lorry $18\un{m}$ long that travels at $20\un{m/s}$. How long does it take for the rear of the car to be $15\un{m}$ beyond the front of the lorry? How far does the car travel?

![In overtaking, the lengths of the vehicles and the two margins count, as well as the initial distance.](fig/physics-03-14.svg "441x116")
>>> soluzione
**Relative distance to be made up.**  To complete the overtaking the car must make up

$$12+18+4.5+15=49.5\un{m}.$$

The terms represent, in order, the initial gap, the length of the lorry, the length of the car and the final margin.

**Relative velocity.**

$$v_{rel}=27-20=7\un{m/s}.$$

**Time.**

$$t=\frac{49.5}{7}=7.07\un{s}.$$

**Distance of the car.**

$$s_{auto}=27\cdot7.07=191\un{m}.$$

Neglecting the lengths of the vehicles would have greatly underestimated both the time and the distance needed.
:::

::: esercizio Velocity needed to keep to the timetable [avanzato]
A bus must travel $12\un{km}$ in $20\un{min}$. The first $4\un{km}$ are travelled at $30\un{km/h}$; a stop of $4\un{min}$ follows. What average velocity must it keep over the last $8\un{km}$?

![The time available for the last stretch is obtained by subtracting the initial journey and the stop from the total time.](fig/physics-03-15.svg "476x79")
>>> soluzione
**Time of the first stretch.**

$$t_1=\frac{4\,\mathrm{km}}{30\,\mathrm{km/h}}
=\frac{2}{15}\,\mathrm{h}=8\un{min}.$$

**Time left.**

$$t_2=20-8-4=8\un{min}=\frac{2}{15}\,\mathrm{h}.$$

**Velocity required.**

$$v_2=\frac{8\,\mathrm{km}}{2/15\,\mathrm{h}}
=60\un{km/h}.$$

**Interpretation.**  The average velocity over the whole journey is not the arithmetic mean of $30$ and $60$ km/h, because the times and distances of the stretches are different and there is a stop.
:::

### Summary problems: kinematics {#problemi-di-sintesi-cinematica}

::: esercizio Catching up after a delayed start [base]
A cyclist passes a point at $12\un{m/s}$. After $20\un{s}$ a motorcyclist starts from the same point at $18\un{m/s}$. When and where does the motorcyclist catch up?
>>> soluzione
**Origin of time.**  We measure $t$ from the departure of the motorcyclist. The cyclist has a lead of $v_1\Delta t=240\,\mathrm{m}$.

**Equality of the positions.**  $18t=12(t+20)$, so $t=40.0\un{s}$ and $x=18t=720\un{m}$.
:::

::: esercizio Average velocity over two stretches [base]
A vehicle travels $120\un{m}$ at $15\un{m/s}$ and then $80\un{m}$ at $8.0\un{m/s}$. Calculate the average speed.
>>> soluzione
**Times.**  $t_1=120/15=8.0\,\mathrm{s}$, $t_2=80/8=10.0\,\mathrm{s}$.

**Correct average.**

$$\bar v=\frac{200}{18.0}=11.1\un{m/s}.$$

It differs from the arithmetic mean of the two speeds because the times in the stretches are different.
:::

::: esercizio Choosing the step in numerical differentiation [base]
Two estimates of the velocity from noisy data are obtained with steps $0.10\un{s}$ and $0.01\un{s}$. Explain why the smaller step does not always guarantee a better estimate and propose an operational check.
>>> soluzione
**Discretisation error.**  A smaller step approximates the differential limit better for regular data.

**Noise.**  The difference between two noisy positions is divided by $\Delta t$; reducing the step therefore amplifies the relative contribution of the noise.

**Check.**  Repeat the calculation with several steps, compare the stability of the result and, if necessary, apply a local regression instead of a difference between two points only.
:::

## Sources {#fonti}

The text, the formulas, the diagrams and the exercises of this chapter come from the course notes, the *Dispensa di fisica* (sections 0.25-0.27, 1.1-1.8 and materials from sections 0.22, 1.21, 1.22), which can be read in Italian in the reader of the galaxy. For reading on the site the layout, the colours of the figures, the numbering and the position of some boxes and exercises have changed; the opening section is written for the planet of this unit.

Works cited in the text:

1. M. Clagett, *The Science of Mechanics in the Middle Ages*, University of Wisconsin Press, Madison, 1959.
2. G. Galilei, *Discorsi e dimostrazioni matematiche intorno a due nuove scienze*, Elsevier, Leiden, 1638; English translation by S. Drake, *Two New Sciences*, University of Wisconsin Press, Madison, 1974.
3. I. Newton, *The Method of Fluxions and Infinite Series; with Its Application to the Geometry of Curve-Lines*, translation and commentary by J. Colson, Henry Woodfall for John Nourse, London, 1736.
4. G. W. Leibniz, “Nova methodus pro maximis et minimis, itemque tangentibus”, *Acta Eruditorum*, October 1684, pp. 467–473.
5. C. B. Boyer and U. C. Merzbach, *A History of Mathematics*, 3rd edition, Wiley, Hoboken, 2011.

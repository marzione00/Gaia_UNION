---
unit: physics-01
titolo: Measurements, units and uncertainty
sottotitolo: Mathematics as the working language of physics
volume: Physics volume
fonte: Dispensa di fisica, sections 0.1-0.5, 0.36, 0.39-0.40 and materials from sections 0.22, 0.41, 0.42
origine: dispensa
---
## Before you start {#apertura}

On the planet of this unit the team measures the same length many times and hopes that a hundred readings will cancel every error. Before taking the average it is worth asking what a measurement really is. The result includes a value, a unit and an uncertainty; repeated, independent readings reduce the random scatter of the average, while a badly calibrated instrument shifts all the readings in the same direction and the average inherits the same offset.

The chapter presents mathematics as the working language of physics: orders of magnitude, units and significant figures, dimensional analysis, algebra of quantities, powers and logarithms, then the statistical treatment of measurements and the passage from data to the model. The same ideas return throughout the volume, starting from [vectors](unit:physics-02) and [kinematics](unit:physics-03).

## Mathematics as the working language of physics {#s-0-1}

Physics is born of the meeting between observations, measurements and models. Mathematics makes this meeting open to checking: it specifies which quantities are compared, keeps track of the units, distinguishes a hypothesis from a consequence and makes it possible to verify whether a prediction is compatible with the data. A formula is therefore more than a shortened sentence to be memorised in isolation. It is a relation between quantities, valid within precise conditions.

When we write

$$s=vt,$$

we state that, in uniform straight-line motion, the distance travelled is proportional to the time and that the constant of proportionality is the speed. The same equality contains a check on the units:

$$[\mathrm{m/s}][\mathrm{s}]=[\mathrm{m}].$$

If the units differ, the equation cannot be correct. If they agree, the equation is only dimensionally possible: the physical model has yet to be checked.

::: storia A history made of problems instead of a linear march
Geometry, algebra and methods of calculation were born in different ages and contexts. The ancient geometrical traditions studied figures, proportions and areas; symbolic algebra developed through contributions from the Greek, Indian, Islamic and European worlds. In the seventeenth century Descartes and Fermat worked out, with different approaches and largely independently, methods that linked equations and geometrical loci.

Newton and Leibniz built two formulations of the infinitesimal calculus starting from problems on tangents, areas, series and motion; the notation most common today derives mostly from the Leibnizian tradition. In the following centuries probability, differential equations, complex numbers, matrices and Fourier series developed as answers to concrete problems and to debates about their foundations. The mathematics of physics did not grow by the linear replacement of “primitive” ideas with “modern” ones: new languages reordered and generalised earlier techniques.  [1, 2](#fonti)
:::

![](fig/physics-01-01.svg "346x207")

## Numbers, scales, units and significant figures {#s-0-2}

Physical quantities cover enormous ranges. The radius of an atomic nucleus is of the order of $10^{-15}\,\mathrm{m}$; the distance between the Earth and the Sun is of the order of $10^{11}\,\mathrm{m}$. Scientific notation writes a number in the form

$$a\times10^n,
\qquad 1\leq |a|<10,$$

separating the order of magnitude from the numerical part. Products and ratios then take an immediate form:

$$(3\times10^5)(2\times10^{-3})=6\times10^2.$$

The prefixes of the International System condense powers of ten: $1\,\mathrm{nm}=10^{-9}\,\mathrm{m}$, $1\,\mathrm{\mu s}=10^{-6}\,\mathrm{s}$, $1\,\mathrm{MW}=10^6\,\mathrm{W}$. A reliable conversion treats the conversion factor as a fraction equal to one. For example,

$$72\,\frac{\mathrm{km}}{\mathrm{h}}
\left(\frac{1000\,\mathrm{m}}{1\,\mathrm{km}}\right)
\left(\frac{1\,\mathrm{h}}{3600\,\mathrm{s}}\right)
=20\,\mathrm{m/s}.$$

Units that appear both in the numerator and in the denominator cancel like algebraic factors.

A measurement does not have infinitely many reliable digits. Writing $L=1.234567\un{m}$ after a measurement made with a metre rule graduated in millimetres suggests a precision that does not exist. **Significant figures** express the resolution of the datum. In intermediate calculations it is convenient to keep a few extra digits; the final result is rounded consistently with the uncertainty of the data.

::: nota Order of magnitude and precision are different ideas
Saying that a length is of the order of $10^3\,\mathrm{m}$ means placing it on the scale of kilometres. Saying that it is $(1.203\pm0.005)\,\mathrm{km}$ means instead describing a measurement with a specific precision. The order of magnitude guides the reasoning; the uncertainty quantifies how reliable the value is.
:::

## Physical dimensions and the checking of equations {#s-0-3}

Units depend on the system chosen; **physical dimensions** describe the type of quantity. Mechanics uses as fundamental dimensions mass $[M]$, length $[L]$ and time $[T]$. For example,

$$[v]=LT^{-1},\qquad [a]=LT^{-2},\qquad [F]=MLT^{-2}.$$

Every term that is added in an equation must have the same dimension. In the expression

$$x=x_0+v_0t+\frac12at^2$$

each term has dimension $L$. This rule makes it possible to discover many errors before the numbers are put in.

Dimensional analysis can also suggest the form of a law. If the period $T$ of a simple pendulum depends only on its length $\ell$ and on the acceleration of gravity $g$, we look for a combination $\ell^a g^b$ with the dimension of a time:

$$[T]=L^{a+b}T^{-2b}.$$

Setting $a+b=0$ and $-2b=1$, we obtain $a=1/2$, $b=-1/2$, so

$$T\propto\sqrt{\frac{\ell}{g}}.$$

Dimensional analysis does not determine the numerical factor $2\pi$, and it drastically restricts the possible forms.

## Algebra of quantities: formulas, proportions and equations {#s-0-4}

::: storia From rhetorical algebra to symbolism
For a long time algebraic procedures were expressed in words. The Babylonian, Greek, Indian and Islamic traditions developed techniques for equations and proportions without using the compact set of symbols familiar today. The term “algebra” recalls the *al-jabr* of the treatise by al-Khwarizmi of the ninth century, while modern symbolic notation was the result of a long European transformation between the Renaissance and the modern age. Letters for unknowns and parameters made it possible to treat whole families of problems instead of a single numerical case. Physics inherits this ability: isolating a quantity means keeping the structure of the law while the data change.  [2, 1](#fonti)
:::

A physical law must be treated algebraically before numerical values are assigned. In this way the dependence between the quantities stays explicit and rounding comes in only at the end. If

$$F=ma,$$

then

$$a=\frac{F}{m},\qquad m=\frac{F}{a}.$$

Isolating an unknown means performing the same operation on both sides of the equation, respecting brackets, signs and units.

Proportions appear when a quantity varies directly or inversely. If $E\propto v^2$, doubling $v$ multiplies $E$ by four. If $I\propto r^{-2}$, doubling $r$ divides $I$ by four. The symbol $\propto$ is not a complete equality: it indicates that a constant of proportionality exists.

A system of equations describes several constraints applied to the same unknowns. In equilibrium in the plane, for example, the two conditions

$$\sum F_x=0,\qquad \sum F_y=0$$

form a system. In an electric circuit, voltages and currents are linked simultaneously by several relations. The substitution method, the elimination method and the matrix form are three equivalent ways of organising the same problem.

Quadratic equations

$$ax^2+bx+c=0,\qquad a\ne0,$$

have solutions

$$x=\frac{-b\pm\sqrt{b^2-4ac}}{2a}.$$

In the real field the discriminant must also satisfy $b^2-4ac\ge0$; if it is negative, the solutions belong to the complex numbers.
In physics the two roots are not always both acceptable. A negative time, a negative length or a velocity incompatible with the direction chosen can be mathematical roots without being solutions of the problem as stated.

::: metodo Symbols first, then numbers
1. Write the law with symbols and implicit units.
2. Isolate the unknown without substituting the data.
3. Check the dimensions of the formula obtained.
4. Put in the numbers with consistent units.
5. Interpret the sign and discard any non-physical roots, giving the reason.
:::

## Powers, roots, exponentials and logarithms {#s-0-5}

Powers sum up repetitions and scaling laws. For a positive base $a$,

$$a^m a^n=a^{m+n},\qquad \frac{a^m}{a^n}=a^{m-n},\qquad (a^m)^n=a^{mn}.$$

Fractional exponents represent roots: $a^{1/2}=\sqrt a$, $a^{1/3}=\sqrt[3]a$. Negative exponents represent reciprocals: $a^{-n}=1/a^n$.

A power law has the form $y=Cx^n$. It appears in the surface of a sphere $A=4\pi r^2$, in the volume $V=\tfrac43\pi r^3$, in kinetic energy $K\propto v^2$ and in many field laws. The ratio between two situations is often more informative than the absolute values:

$$\frac{y_2}{y_1}=\left(\frac{x_2}{x_1}\right)^n.$$

The exponential function

$$y(t)=y_0e^{kt}$$

describes processes whose rate of change is proportional to the quantity present. If $k<0$, there is a decay; if $k>0$, a growth. The natural logarithm $\ln x$ is the inverse operation of $e^x$:

$$\ln(e^x)=x,
\qquad
e^{\ln x}=x,
\qquad x>0.$$

To isolate the time in a decay we use

$$y=y_0e^{-\lambda t}
\quad\Rightarrow\quad
t=-\frac1\lambda\ln\frac{y}{y_0},
\qquad \lambda\ne0,\quad \frac{y}{y_0}>0.$$

Logarithmic scales are useful when the values cover many orders of magnitude. The sound level in decibels, for example, is

$$L=10\log_{10}\frac{I}{I_0}.$$

An increase of $10\,\mathrm{dB}$ corresponds to an intensity ten times as large, unlike the addition of a fixed amount of a physical quantity.

## Probability, statistics and measurement uncertainty {#s-0-36}

::: storia From gambling to scientific measurement
The mathematical theory of probability took shape in the seventeenth century partly through the correspondence between Pascal and Fermat on problems of games and of the division of the stakes. In the following centuries Bernoulli, Bayes, Laplace and Gauss contributed to linking probability, inference and the theory of errors. In the laboratory probability organises the variability of measurements, distinguishes random scatter from systematic error and makes it possible to compare a model with the data.  [3, 4](#fonti)
:::

Probability quantifies the uncertainty associated with possible outcomes. For equiprobable elementary events,

$$P(A)=\frac{\text{favourable cases}}{\text{possible cases}}.$$

In general, $0\le P(A)\le1$, $P(\Omega)=1$, and for mutually exclusive events $P(A\cup B)=P(A)+P(B)$. If the events are independent,

$$P(A\cap B)=P(A)P(B).$$

A discrete random variable $X$ with values $x_i$ and probabilities $p_i$ has expected value

$$\langle X\rangle=\sum_i p_ix_i$$

and variance

$$\sigma_X^2=\sum_i p_i(x_i-\langle X\rangle)^2
=\langle X^2\rangle-\langle X\rangle^2.$$

The standard deviation $\sigma_X$ has the same unit as the quantity measured.

For repeated measurements $x_1,\ldots,x_N$, the sample mean is

$$\bar x=\frac1N\sum_{i=1}^Nx_i.$$

The sample standard deviation is

$$s=\sqrt{\frac{1}{N-1}\sum_{i=1}^N(x_i-\bar x)^2}.$$

The uncertainty of the mean, in ideal conditions of independence, scales as $s/\sqrt N$. Repeating the measurements reduces the random uncertainty of the mean, while a systematic calibration error remains.

For a quantity $q=q(x,y,\ldots)$ with small independent uncertainties,

$$u_q^2\simeq
\left(\frac{\partial q}{\partial x}u_x\right)^2+
\left(\frac{\partial q}{\partial y}u_y\right)^2+\cdots.$$

The formula is a linearisation. It must be modified when the variables are correlated or the uncertainties are not small.

The normal distribution is described by the **probability density**

$$p(x)=\frac1{\sqrt{2\pi}\sigma}
\exp\left[-\frac{(x-\mu)^2}{2\sigma^2}\right].$$

For a continuous variable, $p(x)$ differs from the probability of the single value $x$, which is zero. The probability of finding $X$ in an interval is the area $\int_a^bp(x)\,\dd x$. The normal density models many random errors resulting from the sum of small contributions. The Poisson distribution describes independent counts in an interval, such as decays or photons detected, when the average rate is constant.

## Relations between the mathematical tools {#s-0-39}

::: storia New languages for relativity and quantum physics
At the beginning of the twentieth century modern physics adopted several mathematical languages. Special relativity made the geometrical structure of space-time central; Minkowski’s formulation clarified the role of transformations and invariants. Quantum mechanics was born through different, equivalent formulations: the matrix mechanics of Heisenberg, Born and Jordan and the wave mechanics of Schrödinger. Dirac and von Neumann later contributed to organising states, observables and probabilities in the language of complex vector spaces and operators. Complex numbers, eigenvalues and probability are part of the mathematical structure of these theories, well beyond their use in calculation.  [5, 6, 7](#fonti)
:::

The tools introduced take on different roles in the main physical models:

- algebra, trigonometry and vectors support mechanics, statics and geometrical optics;
- derivatives and integrals describe motion, work, fields and continuous distributions;
- differential equations describe oscillations, circuits, diffusion, waves and decays;
- gradient, divergence, curl and multiple integrals organise electromagnetism and fluids;
- complex numbers and Fourier tools describe waves, signals, optics and quantum amplitudes;
- matrices and eigenvalues describe rotations, normal modes, polarisation, spin and quantum observables;
- probability and statistics make it possible to interpret measurements, noise, statistical thermodynamics and quantum results;
- series and approximations link simple models to more general theories, such as the Newtonian limit of relativity.

The full use of these tools requires further results of mathematical analysis, linear algebra and probability; only the properties directly used in the physical models dealt with are collected here.

::: sintesi Preliminary checks
Before setting up the calculation we must clarify:

1. What are the variables and what units do they have?
2. Is the relation exact, approximate or empirical?
3. Is the problem discrete or continuous?
4. Is a value needed, a direction, a distribution or a rate of change?
5. Which initial, boundary or normalisation conditions complete the model?
6. Is the result compatible with limits, signs, symmetries and order of magnitude?
:::

## From data to the model: uncertainty, sensitivity and linearisation {#s-0-40}

A measurement is always more than an isolated number. The value reported must indicate the scale of the instrument, the scatter of the repetitions and the assumptions with which the datum is transformed into a derived quantity. This distinction is essential: a calculation can be algebraically correct and, at the same time, suggest a precision that the data do not have.

::: approfondimento Proof: linear propagation of independent uncertainties
**Assumptions.** The quantity sought is $q=q(x_1,\ldots,x_n)$; the uncertainties $\sigma_{x_i}$ are small compared with the scales over which $q$ changes appreciably and are not correlated with one another.

**Steps.** Expanding $q$ to first order about the measured values,

$$\delta q\simeq\sum_i\frac{\partial q}{\partial x_i}\,\delta x_i.$$

Squaring and averaging, the cross terms vanish for independent variables. We obtain

$$\sigma_q^2\simeq\sum_i\left(\frac{\partial q}{\partial x_i}\right)^2\sigma_{x_i}^2.$$

**Physical meaning.** The partial derivatives measure the sensitivity of the result to each datum. A large derivative indicates that a small input uncertainty can dominate the final uncertainty.

**Limits of validity.** If the uncertainties are large, the function is strongly nonlinear or the data are correlated, higher-order terms or the covariance matrix must be included.
:::

For a circular area $A=\pi r^2$ the previous formula gives

$$\sigma_A\simeq2\pi r\,\sigma_r,
\qquad
\frac{\sigma_A}{A}\simeq2\frac{\sigma_r}{r}.$$

The relative uncertainty on the radius is therefore amplified by a factor of two. The relation is more informative than the numerical value alone: it shows where it pays to improve the measurement.

![A symmetrical interval on the datum does not necessarily produce a symmetrical interval on the derived quantity; the linearisation is local.](fig/physics-01-02.svg "392x224")

Many scaling laws become linear after a transformation. If $y=Cx^n$, then

$$\ln y=\ln C+n\ln x.$$

In a log-log graph the slope gives the exponent $n$ and the intercept determines $C$. Linearisation makes it easier to compare models, and it also changes the distribution of the errors: the points must not all be weighted in the same way if the transformed uncertainties are different.

::: metodo Checking a model starting from the data
1. Identify the quantities measured, the quantities derived and the parameters fitted.
2. Report units, resolution and uncertainty before carrying out transformations.
3. Compare several representations: table, linear graph, logarithmic graph and residuals.
4. Check whether the deviations are random or show a systematic structure.
5. State the range in which the model has been tested; a good local fit does not authorise unlimited extrapolation.
:::

## Summary and self-check {#sintesi}

Units check the meaning of the operations; vectors represent directions and projections; derivatives and integrals link variations and accumulations. Differential equations require initial or boundary data. Matrices, complex numbers and Fourier describe transformations, phases and spectra; probability and uncertainties link the models to the data. To use a formula we must recognise which of these operations it represents and what information it requires.

::: sintesi Short test: tools and representations
Answer before consulting the solutions. The first two questions belong to the basic path; the others require calculus or probability.

1. A velocity has dimension $L/T$ and an acceleration $L/T^2$. What dimension does $v^2/a$ have? Could it represent a time?
2. A vector has components $(3,4)\,\mathrm{m}$. Calculate its magnitude and explain whether it changes when only the Cartesian axes are rotated.
3. The position is $x(t)=(3\,\mathrm{m/s^2})t^2$. Find the instantaneous velocity at $t=2\un{s}$ and compare it with the average one between 0 and $2\un{s}$.
4. Four independent measurements give an uncertainty of the mean $s/2$. For the same scatter $s$, how many measurements are needed to halve it? Is a constant calibration error eliminated?
:::

::: approfondimento Essential answers: mathematical tools
1. $[v^2/a]=L$: it is a length. Go back to *Physical dimensions and the checking of equations*.
2. The magnitude is $5\un{m}$ and stays unchanged; the components change. Go back to *Rotation of the axes and invariant quantities*.
3. $v(t)=(6\,\mathrm{m/s^2})t$, so $v(2\,\mathrm{s})=12\un{m/s}$; the average is $12\,\mathrm{m}/2\,\mathrm{s}=6\un{m/s}$. Go back to *Finite differences and derivatives*.
4. 16 measurements are needed, because the random uncertainty of the mean scales as $1/\sqrt N$. The calibration fault remains. Go back to *Probability, statistics and measurement uncertainty*.
:::

## Annotated list of formulas {#formulario}

::: nota For those who go on to university
This section uses tools of university courses, such as partial derivatives, operators and integrals over lines and surfaces. The course of the unit and its tests do without them: the section can be read later on, or skipped.
:::

The relations collected here serve as quick guidance. Before using them, identify variables, units, domain of validity and approximations. A dimensionally correct formula can still be physically inadequate; checking the units is necessary and does not suffice.

::: legge Scientific notation, orders of magnitude and conversions
$$a\times10^m\cdot b\times10^n=(ab)\times10^{m+n},
\qquad
\frac{a\times10^m}{b\times10^n}=\frac ab\times10^{m-n}.$$

Frequent prefixes:

$$\mathrm{p}=10^{-12},\quad \mathrm{n}=10^{-9},\quad
\mathrm{\mu}=10^{-6},\quad \mathrm{m}=10^{-3},$$

$$\mathrm{k}=10^3,\quad \mathrm{M}=10^6,\quad \mathrm{G}=10^9.$$

Conversion factors are treated as ratios equal to one. The final result must have significant figures consistent with the uncertainty of the data.
:::

::: legge Fundamental dimensions and homogeneity check
In mechanics:

$$[x]=L,\quad [t]=T,\quad [m]=M,$$

$$[v]=LT^{-1},\quad [a]=LT^{-2},\quad [F]=MLT^{-2},$$

$$[E]=ML^2T^{-2},\quad [P]=ML^2T^{-3}.$$

Terms that are added or set equal must have the same dimension. The transcendental functions $\sin x$, $e^x$, $\ln x$ require dimensionless arguments.
:::

::: legge Algebra, proportions and equations
$$ax+b=c\quad\Rightarrow\quad x=\frac{c-b}{a},\qquad a\ne0.$$

$$ax^2+bx+c=0
\quad\Rightarrow\quad
x=\frac{-b\pm\sqrt{b^2-4ac}}{2a},\qquad a\ne0.$$

If $y=Cx^n$, then

$$\frac{y_2}{y_1}=\left(\frac{x_2}{x_1}\right)^n.$$

For real roots $b^2-4ac\ge0$ is needed too. A mathematical solution must be accepted only if it belongs to the physical domain of the problem.
:::

::: legge Powers, exponentials and logarithms
$$a^ma^n=a^{m+n},\qquad \frac{a^m}{a^n}=a^{m-n},
\qquad (a^m)^n=a^{mn}.$$

$$\begin{aligned}
\ln(ab)&=\ln a+\ln b, & a&>0,\ b>0,\\
\ln\frac ab&=\ln a-\ln b, & \ln(a^n)&=n\ln a.
\end{aligned}$$

$$y=y_0e^{kt}
\quad\Rightarrow\quad
t=\frac1k\ln\frac{y}{y_0}.$$

For a decay $e^{-\lambda t}$, the half-life is

$$t_{1/2}=\frac{\ln2}{\lambda}.$$
:::

::: legge Analytic geometry
$$d(A,B)=\sqrt{(x_2-x_1)^2+(y_2-y_1)^2},$$

$$M=\left(\frac{x_1+x_2}{2},\frac{y_1+y_2}{2}\right),
\qquad
m=\frac{y_2-y_1}{x_2-x_1},\qquad x_2\ne x_1.$$

Straight line: $y=mx+q$. Circle:

$$(x-x_c)^2+(y-y_c)^2=R^2.$$

Vertex of the parabola $y=ax^2+bx+c$:

$$x_V=-\frac{b}{2a},\qquad y_V=f(x_V).$$

Areas and volumes scale respectively as the square and the cube of the linear factor.
:::

::: legge Trigonometry and radians
$$\sin\theta=\frac{\text{opposite}}{\text{hypotenuse}},
\quad
\cos\theta=\frac{\text{adjacent}}{\text{hypotenuse}},
\quad
\tan\theta=\frac{\sin\theta}{\cos\theta}.$$

$$\sin^2\theta+\cos^2\theta=1,
\qquad
\theta_{rad}=\theta_{deg}\frac{\pi}{180}.$$

Laws of sines and cosines:

$$\frac a{\sin\alpha}=\frac b{\sin\beta}=\frac c{\sin\gamma},$$

$$c^2=a^2+b^2-2ab\cos\gamma.$$

For $|\theta|\ll1$ rad:

$$\sin\theta\simeq\theta,
\quad
\tan\theta\simeq\theta,
\quad
\cos\theta\simeq1-\frac{\theta^2}{2}.$$
:::

::: legge Functions, finite differences and derivatives
Average slope:

$$\frac{\Delta f}{\Delta x}
=\frac{f(x+\Delta x)-f(x)}{\Delta x}.$$

Derivative:

$$f'(x)=\lim_{\Delta x\to0}\frac{f(x+\Delta x)-f(x)}{\Delta x}.$$

Central difference:

$$f'(x_i)\simeq\frac{f_{i+1}-f_{i-1}}{2\Delta x}.$$

Main rules:

$$(x^n)'=nx^{n-1},\quad (fg)'=f'g+fg',$$

$$\left(\frac fg\right)'=\frac{f'g-fg'}{g^2},
\quad
(f\circ g)'=f'(g)g'.$$

$$(e^x)'=e^x,\quad (\ln x)'=\frac1x\quad(x>0),
\quad (\sin x)'=\cos x,
\quad (\cos x)'=-\sin x.$$
:::

::: legge Integrals and sums
$$\int_a^bf(x)\dd x
=\lim_{N\to\infty}\sum_{i=1}^Nf(x_i)\Delta x.$$

Trapezium rule:

$$\int_a^bf(x)\dd x\simeq
\sum_i\frac{f_i+f_{i+1}}2\Delta x.$$

Fundamental theorem:

$$F'=f\quad\Rightarrow\quad
\int_a^bf(x)\dd x=F(b)-F(a).$$

Frequent antiderivatives:

$$\int x^n\dd x=\frac{x^{n+1}}{n+1}+C\quad(n\ne-1),$$

$$\int\frac{\dd x}{x}=\ln|x|+C,
\quad
\int e^x\dd x=e^x+C,$$

$$\int\cos x\dd x=\sin x+C,
\quad
\int\sin x\dd x=-\cos x+C.$$
:::

::: legge Several variables and fields
$$\nabla f=
\frac{\partial f}{\partial x}\vers i+
\frac{\partial f}{\partial y}\vers j+
\frac{\partial f}{\partial z}\vers k.$$

Directional derivative:

$$D_{\vers u}f=\nabla f\cdot\vers u.$$

Divergence:

$$\nabla\cdot\vect F=
\frac{\partial F_x}{\partial x}+
\frac{\partial F_y}{\partial y}+
\frac{\partial F_z}{\partial z}.$$

Curl:

$$\nabla\times\vect F=
\begin{vmatrix}
\vers i&\vers j&\vers k\\
\partial_x&\partial_y&\partial_z\\
F_x&F_y&F_z
\end{vmatrix}.$$
:::

::: legge Line integrals, fluxes and integral theorems
Work or circulation along a curve:

$$\int_C\vect F\cdot\dd\vect r.$$

Flux through an oriented surface:

$$\Phi=\iint_S\vect F\cdot\vers n\,\dd S.$$

Divergence theorem:

$$\oiint_{\partial V}\vect F\cdot\vers n\,\dd S
=\iiint_V\nabla\cdot\vect F\,\dd V.$$

Stokes’ theorem, for a regular orientable surface and a sufficiently regular field:

$$\oint_{\partial S}\vect F\cdot\dd\vect r
=\iint_S(\nabla\times\vect F)\cdot\vers n\,\dd S.$$

The positive orientation of the boundary must be compatible with the normal according to the right-hand rule. The divergence theorem requires a piecewise regular volume and a sufficiently regular field.
:::

::: legge Elementary differential equations
Growth or decay:

$$\frac{\dd y}{\dd t}=ky
\quad\Rightarrow\quad
y(t)=y_0e^{kt}.$$

Harmonic oscillator:

$$x”+\omega^2x=0
\quad\Rightarrow\quad
x=A\cos\omega t+B\sin\omega t.$$

Euler’s method:

$$y_{n+1}=y_n+f(t_n,y_n)\Delta t.$$

The initial conditions determine the constants of the solution. A numerical method requires control of the step and of the stability.
:::

::: legge Laplacian and partial differential equations
$$\nabla^2u=\partial_x^2u+\partial_y^2u+\partial_z^2u.$$

Diffusion:

$$\partial_tu=D\nabla^2u.$$

Wave equation:

$$\partial_t^2u=c^2\nabla^2u.$$

Time-dependent Schrödinger equation:

$$i\hbar\partial_t\psi=-\frac{\hbar^2}{2m}\nabla^2\psi+V\psi\quad\text{(particle non relativistic, potential scalar)}.$$

Second difference in one dimension:

$$\partial_x^2u(x_i)\simeq
\frac{u_{i+1}-2u_i+u_{i-1}}{(\Delta x)^2}.$$

Equation, initial conditions and boundary conditions together form the physical problem.
:::

::: legge Series and approximations
$$f(x)=\sum_{k=0}^{n}\frac{f^{(k)}(a)}{k!}(x-a)^k+R_n(x).$$

For $|x|\ll1$, respecting the domain of the functions too:

$$e^x\simeq1+x+\frac{x^2}{2},
\quad
\ln(1+x)\simeq x-\frac{x^2}{2}\quad(x>-1),$$

$$(1+x)^\alpha\simeq1+\alpha x,
\quad
\frac1{1-x}\simeq1+x+x^2\quad(|x|<1).$$

$$\sinh x=\frac{e^x-e^{-x}}2,
\qquad
\cosh x=\frac{e^x+e^{-x}}2,
\qquad
\cosh^2x-\sinh^2x=1.$$

The precision depends on the remainder $R_n$. The infinite series coincides with the function only if the function is analytic and the point belongs to the interval of convergence.
:::

::: legge Complex numbers
$$z=a+ib=re^{i\phi},
\qquad
r=|z|=\sqrt{a^2+b^2},$$

$$\phi=\operatorname{atan2}(b,a),
\qquad
z^*=a-ib,
\qquad
zz^*=|z|^2.$$

Euler’s formula:

$$e^{i\phi}=\cos\phi+i\sin\phi.$$

Products in polar form:

$$(r_1e^{i\phi_1})(r_2e^{i\phi_2})
=r_1r_2e^{i(\phi_1+\phi_2)}.$$

In quantum mechanics, $|\psi(x,t)|^2$ is a probability density in the position representation; the probability over a region is obtained by integrating it.
:::

::: legge Matrices and eigenvalues
$$A\vect x=
\begin{pmatrix}a&b\\c&d\end{pmatrix}
\begin{pmatrix}x\\y\end{pmatrix}
=
\begin{pmatrix}ax+by\\cx+dy\end{pmatrix}.$$

$$\det A=ad-bc.$$

Rotation in the plane:

$$R(\theta)=
\begin{pmatrix}
\cos\theta&-\sin\theta\\
\sin\theta&\cos\theta
\end{pmatrix}.$$

Eigenvalues and eigenvectors:

$$A\vect v=\lambda\vect v,
\qquad
\det(A-\lambda I)=0.$$
:::

::: legge Probability and uncertainty
$$\langle X\rangle=\sum_ip_ix_i,
\qquad
\sigma_X^2=\sum_ip_i(x_i-\langle X\rangle)^2.$$

For data $x_1,\ldots,x_N$:

$$\bar x=\frac1N\sum_ix_i,
\qquad
s=\sqrt{\frac1{N-1}\sum_i(x_i-\bar x)^2},$$

$$u_{\bar x}=\frac{s}{\sqrt N}.$$

This expression estimates only the random component and assumes independent, identically distributed measurements.
Linearised propagation for independent variables, small uncertainties and derivatives evaluated at the central values:

$$u_q^2\simeq\sum_i
\left(\frac{\partial q}{\partial x_i}u_{x_i}\right)^2.$$
:::

::: legge Waves, frequencies and sampling
$$y(t)=A\cos(\omega t+\phi),
\qquad
T=\frac{2\pi}{\omega},
\qquad
f=\frac1T=\frac{\omega}{2\pi}.$$

Beats:

$$f_b=|f_2-f_1|,
\qquad
f_c=\frac{f_1+f_2}{2}.$$

Sampling:

$$f_s=\frac1{\Delta t},
\qquad
f_N=\frac{f_s}{2}.$$

In ideal conditions, to avoid aliasing the signal must be limited to frequencies below $f_N$.
:::

::: legge Polar, cylindrical and spherical coordinates
Polar plane:

$$x=r\cos\theta,
\qquad y=r\sin\theta,
\qquad \dd A=r\dd r\dd\theta.$$

Spherical coordinates:

$$x=r\sin\theta\cos\phi,
\quad y=r\sin\theta\sin\phi,
\quad z=r\cos\theta,$$

$$\dd V=r^2\sin\theta\dd r\dd\theta\dd\phi.$$

The convention on the angles must be stated, since different texts can swap the symbols $\theta$ and $\phi$.
:::

## Glossary {#glossario}

- **Probability**: Number between zero and one that quantifies the weight of an outcome or of a set of outcomes in a random model.

## Exercises {#esercizi}

The exercises follow those of the course notes. Every solution is hidden until you open it: first try to set up the problem on your own.

### Numbers, scales, units and significant figures {#numeri-scale-unita-e-cifre-significative}

::: esercizio From the atomic scale to the astronomical scale [base]
An atom has an approximate diameter of $1.0\times10^{-10}\,\mathrm{m}$. The average Earth-Sun distance is $1.50\times10^{11}\,\mathrm{m}$. How many atomic diameters would ideally fit, in a line, into that distance? Express the result in scientific notation and state its order of magnitude.

![](fig/physics-01-03.svg "384x101")
>>> soluzione
**Setting up the ratio.**  The number sought is a length divided by a length:

$$N=\frac{1.50\times10^{11}\,\mathrm{m}}{1.0\times10^{-10}\,\mathrm{m}}.$$

**Powers of ten.**  In the ratio the exponents are subtracted:

$$N=\frac{1.50}{1.0}\times10^{11-(-10)}=1.5\times10^{21}.$$

**Interpretation.**  The result is dimensionless, as a count must be. The order of magnitude is $10^{21}$: about $1.5\times10^{21}$ atomic diameters along the average Earth-Sun distance.
:::

::: esercizio Conversion and check of the digits [medio]
A signal travels $3.60\,\mathrm{mm}$ in $12.0\,\mathrm{\mu s}$. Calculate the speed in $\mathrm{m/s}$ and in $\mathrm{km/h}$, keeping a number of significant figures consistent with the data.

![](fig/physics-01-04.svg "272x97")
>>> soluzione
**Conversion to SI units.**

$$3.60\,\mathrm{mm}=3.60\times10^{-3}\,\mathrm{m},
\qquad
12.0\,\mathrm{\mu s}=12.0\times10^{-6}\,\mathrm{s}.$$

**Ratio.**

$$v=\frac{3.60\times10^{-3}}{12.0\times10^{-6}}
=3.00\times10^2\,\mathrm{m/s}.$$

**Conversion to kilometres per hour.**

$$300\,\mathrm{m/s}\times3.6
=1.08\times10^3\,\mathrm{km/h}.$$

**Significant figures.**  Both data have three significant figures; the results are therefore $3.00\times10^2\,\mathrm{m/s}$ and $1.08\times10^3\,\mathrm{km/h}$.
:::

### Physical dimensions and the checking of equations {#dimensioni-fisiche-e-controllo-delle-equazioni}

::: esercizio A dimensionally suspect formula [avanzato]
For the stopping distance of a vehicle the following relations are proposed

$$(A)\quad d=\frac{v^2}{2a},
\qquad
(B)\quad d=\frac{v}{2a},
\qquad
(C)\quad d=\frac{2a}{v^2}.$$

Without using numerical data, establish which formulas can have the dimension of a length.

![](fig/physics-01-05.svg "290x89")
>>> soluzione
**Available dimensions.**

$$[v]=LT^{-1},\qquad [a]=LT^{-2}.$$

**Formula A.**

$$\left[\frac{v^2}{a}\right]
=\frac{L^2T^{-2}}{LT^{-2}}=L.$$

Formula A is dimensionally compatible with a distance.

**Formula B.**

$$\left[\frac{v}{a}\right]=\frac{LT^{-1}}{LT^{-2}}=T.$$

It produces a time instead of a length.

**Formula C.**

$$\left[\frac{a}{v^2}\right]=L^{-1}.$$

It produces the inverse of a length. Only A passes the dimensional check; this does not yet prove that it is physically correct in every situation.
:::

::: esercizio Obtaining a law from the scale of the quantities [avanzato]
The characteristic velocity $v$ of a wave on a string depends on the tension $T$, with the dimension of a force, and on the linear density $\mu$, with the dimension of mass per length. Look for a relation of the type $v=C T^a\mu^b$, where $C$ is dimensionless.

![](fig/physics-01-06.svg "324x118")
>>> soluzione
**Dimensions of the factors.**

$$[v]=LT^{-1},\qquad [T]=MLT^{-2},\qquad [\mu]=ML^{-1}.$$

**General combination.**

$$[T^a\mu^b]=M^{a+b}L^{a-b}T^{-2a}.$$

**Comparison of the exponents.**  To obtain $M^0L^1T^{-1}$:

$$a+b=0,\qquad a-b=1,\qquad -2a=-1.$$

From the third equation $a=1/2$; from the first $b=-1/2$. The second is then satisfied.

**Result.**

$$v=C\sqrt{\frac{T}{\mu}}.$$

In the ideal model of the string the dimensionless factor is $C=1$, a piece of information that dimensional analysis alone cannot supply.
:::

### Algebra of quantities: formulas, proportions and equations {#algebra-delle-grandezze-formule-proporzioni-ed-equazioni}

::: esercizio The time of fall from a balcony [medio]
In the model of free fall from rest, the height travelled is $h=\tfrac12gt^2$. Obtain $t$ symbolically, then calculate the time needed to fall from $h=19.6\un{m}$ using $g=9.81\un{m/s^2}$. Explain why only one of the two roots is chosen.

![](fig/physics-01-07.svg "139x190")
>>> soluzione
**Isolating the square.**

$$h=\frac12gt^2\quad\Rightarrow\quad t^2=\frac{2h}{g}.$$

**Square root.**

$$t=\pm\sqrt{\frac{2h}{g}}.$$

**Substitution.**

$$t=\pm\sqrt{\frac{2(19.6)}{9.81}}\,\mathrm{s}
=\pm2.00\un{s}.$$

**Physical choice.**  The origin of time is fixed at the instant of release. The value $-2.00\un{s}$ would describe an instant before that origin and does not belong to the interval studied. The time of fall is therefore $2.00\un{s}$.
:::

::: esercizio Linear calibration of a sensor [medio]
A sensor produces a voltage $V=aT+b$, where $T$ is the temperature in degrees Celsius. During calibration $V=0.80\un{V}$ is observed at $T=10\,{}^\circ\mathrm{C}$ and $V=2.30\un{V}$ at $T=40\,{}^\circ\mathrm{C}$. Find $a$ and $b$, then obtain the temperature corresponding to $V=1.55\un{V}$.

![](fig/physics-01-08.svg "306x174")
>>> soluzione
**Calibration system.**

$$0.80=10a+b,\qquad 2.30=40a+b.$$

**Elimination of $b$.**  Subtracting the first equation from the second:

$$1.50=30a\quad\Rightarrow\quad a=0.050\,\mathrm{V/°C}.$$

**Intercept.**

$$b=0.80-10(0.050)=0.30\un{V}.$$

**Inversion of the relation.**

$$T=\frac{V-b}{a}=\frac{1.55-0.30}{0.050}=25.0\,{}^\circ\mathrm{C}.$$

The coefficient $a$ is the sensitivity of the sensor; $b$ is the voltage read when the conventional temperature is zero.
:::

### Powers, roots, exponentials and logarithms {#potenze-radici-esponenziali-e-logaritmi}

::: esercizio Decay and half-life [medio]
A radioactive quantity follows $N(t)=N_0e^{-\lambda t}$ with $\lambda=0.173\,\mathrm{h^{-1}}$. Find the half-life and the fraction left after $12.0\,\mathrm{h}$.

![](fig/physics-01-09.svg "293x200")
>>> soluzione
**Half-life condition.**

$$\frac{N}{N_0}=\frac12=e^{-\lambda t_{1/2}}.$$

**Logarithm.**

$$\ln\frac12=-\lambda t_{1/2}
\quad\Rightarrow\quad
t_{1/2}=\frac{\ln2}{\lambda}.$$

**Calculation.**

$$t_{1/2}=\frac{0.693}{0.173}=4.01\un{h}.$$

**Fraction after twelve hours.**

$$\frac{N(12)}{N_0}=e^{-0.173(12)}=e^{-2.076}=0.125.$$

About $12.5\%$ is left, consistent with three half-lives: $(1/2)^3=1/8$.
:::

::: esercizio An inverse-square law [medio]
The intensity of an ideal isotropic point source varies as $I=C/r^2$. At $r_1=2.0\un{m}$ a value of $I_1=18\un{W/m^2}$ is measured. Calculate the intensity at $r_2=5.0\un{m}$ without first finding $C$, then obtain $C$ and check its unit. For a total power $P$ uniformly distributed over concentric spheres $I=P/(4\pi r^2)$ holds, so $C=P/(4\pi)$: the dimensions of $C$ are those of a power, and in general $C$ differs from the total power.

![](fig/physics-01-10.svg "257x257")
>>> soluzione
**Ratio between the intensities.**

$$\frac{I_2}{I_1}=\left(\frac{r_1}{r_2}\right)^2.$$

**Direct calculation.**

$$I_2=18\left(\frac{2.0}{5.0}\right)^2
=18(0.16)=2.88\un{W/m^2}.$$

**Constant of proportionality.**

$$C=I_1r_1^2=18(2.0)^2=72\,\mathrm{W}.$$

The unit is $(\mathrm{W/m^2})(\mathrm{m^2})=\mathrm{W}$. This dimensional equality does not by itself identify $C$ with the total power: under the isotropic assumption $P=4\pi C$. The same constant gives back $I_2=72/25=2.88\un{W/m^2}$.
:::

### Probability, statistics and measurement uncertainty {#probabilita-statistica-e-incertezza-di-misura}

::: esercizio Mean, scatter and uncertainty of the mean [avanzato]
Five measurements of a period, in seconds, are

$$1.98,\quad2.03,\quad2.01,\quad1.99,\quad2.04.$$

Calculate the mean, the sample standard deviation and the standard uncertainty of the mean.

![](fig/physics-01-11.svg "148x91")
>>> soluzione
**Mean.**

$$\bar T=\frac{1.98+2.03+2.01+1.99+2.04}{5}
=2.010\un{s}.$$

**Squared deviations.**

$$\sum(T_i-\bar T)^2
=(-.03)^2+.02^2+0^2+(-.02)^2+.03^2
=0.0026\,\mathrm{s^2}.$$

**Sample standard deviation.**

$$s=\sqrt{\frac{0.0026}{4}}=0.0255\un{s}.$$

**Uncertainty of the mean.**

$$u_{\bar T}=\frac{s}{\sqrt5}=0.0114\un{s}.$$

A consistent presentation is $\bar T=(2.010\pm0.011)\,\mathrm{s}$, referring only to the random component estimated from the sample.
:::

::: esercizio Propagation of the uncertainty in a density [avanzato]
The mass of a cylinder is $m=(250.0\pm0.5)\,\mathrm{g}$, its radius $r=(2.00\pm0.02)\,\mathrm{cm}$ and its height $h=(10.00\pm0.05)\,\mathrm{cm}$. Calculate the density $\rho=m/(\pi r^2h)$ and its relative uncertainty assuming independent measurements.

![](fig/physics-01-12.svg "144x154")
>>> soluzione
**Central value.**

$$V=\pi(2.00)^2(10.00)=125.66\,\mathrm{cm^3},$$

$$\rho=\frac{250.0}{125.66}=1.989\,\mathrm{g/cm^3}.$$

**Relative uncertainty.**  For products and powers, from linear propagation in quadrature:

$$\left(\frac{u_\rho}{\rho}\right)^2
\simeq
\left(\frac{u_m}{m}\right)^2+
\left(2\frac{u_r}{r}\right)^2+
\left(\frac{u_h}{h}\right)^2.$$

**Calculation.**

$$\frac{u_m}{m}=0.0020,
\qquad
2\frac{u_r}{r}=0.0200,
\qquad
\frac{u_h}{h}=0.0050.$$

$$\frac{u_\rho}{\rho}=\sqrt{0.0020^2+0.0200^2+0.0050^2}=0.0207.$$

**Absolute uncertainty.**

$$u_\rho=1.989(0.0207)=0.041\,\mathrm{g/cm^3}.$$

The result is $\rho=(1.99\pm0.04)\,\mathrm{g/cm^3}$. The uncertainty on the radius dominates because the radius appears squared.
:::

### Cross-topic problems: modelling and data checking {#problemi-trasversali-modellizzazione-e-controllo-dei-dati}

::: esercizio Checking the consistency of data [avanzato]
A record sheet reports $A_x=7$, $A_y=-24$, $|\vect A|=26$ and a direction in the fourth quadrant. Establish which pieces of information are consistent and correct the wrong one.

![In the fourth quadrant the horizontal component is positive and the vertical one is negative.](fig/physics-01-13.svg "256x227")
>>> soluzione
**Quadrant.**  $A_x>0$ and $A_y<0$, so the direction is indeed in the fourth quadrant.

**Magnitude obtained from the components.**

$$A=\sqrt{7^2+(-24)^2}=\sqrt{49+576}=\sqrt{625}=25.$$

**Comparison.**  The value reported, $26$, is incompatible with the components.

**Correction.**  The consistent pieces of information are $A_x=7$, $A_y=-24$ and the fourth quadrant; the correct magnitude is $25$.
:::

### Summary problems: mathematical tools and vectors {#problemi-di-sintesi-strumenti-matematici-e-vettori}

::: esercizio Density and chained conversion [medio]
A sample has mass $245\un{g}$ and volume $32.0\un{cm^3}$. Express the density in $\mathrm{kg/m^3}$ using conversion factors.
>>> soluzione
**Conversions.**  $m=0.245\,\mathrm{kg}$ and $V=32.0\times10^{-6}\,\mathrm{m^3}$.

**Ratio.**

$$\rho=\frac{m}{V}=\frac{0.245}{32.0\times10^{-6}}=7656\un{kg/m^3}.$$

**Check.**  The value is plausible for a light metal and the final units are those required.
:::

::: esercizio Dimensional test of a law of motion [base]
For uniformly accelerated motion the formula $x=v_0t+at$ is proposed. Establish whether it can be correct and propose a dimensionally homogeneous form that respects $x(0)=0$.
>>> soluzione
**Dimensions.**  The term $v_0t$ has the dimension of a length, while $at$ has the dimension of a velocity: the two terms cannot be added.

**Correction.**  A term built with $a$ and $t$ that has the dimension of a length is $at^2$. The correct law for constant acceleration is

$$x=v_0t+\frac12at^2.$$

The coefficient $1/2$ comes from integrating the velocity; dimensional analysis cannot determine it.
:::

::: esercizio Area and propagation of the uncertainty [base]
The radius of a disc is $r=(12.5\un{cm}\pm0.1\un{cm})$. Calculate the area and the linearised standard uncertainty.
>>> soluzione
**Area.**  With $r=0.125\un{m}$,

$$A=\pi r^2=0.0491\un{m^2}.$$

**Propagation.**  $\sigma_A=|dA/dr|\sigma_r=2\pi r\sigma_r$, hence

$$\sigma_A=7.9\times10^{-4}\un{m^2}.$$

The result can be written $A=(0.0491\pm 7.9\times10^{-4})\,\mathrm{m^2}$.
:::

::: esercizio Exponent from a power law [base]
A quantity follows $y=Cx^n$. On passing from $x=2$ to $x=6$, $y$ goes from 3 to 81. Find $n$.
>>> soluzione
**Ratio.**  $81/3=(6/2)^n$, that is, $27=3^n$.

**Exponent.**  $n=3$. The coefficient would be $C=3/2^3=0.375$.
:::

::: esercizio Mean value and discrete scatter [base]
A variable takes the values $0,1,3$ with probabilities $0.2,0.5,0.3$. Calculate the mean value and the standard deviation.
>>> soluzione
**Mean.**  $\langle X\rangle=0(0.2)+1(0.5)+3(0.3)=1.40$.

**Second moment.**  $\langle X^2\rangle=0+1(0.5)+9(0.3)=3.20$.

**Variance.**  $\sigma^2=\langle X^2\rangle-\langle X\rangle^2=1.24$, so $\sigma=1.11$.
:::

::: esercizio Geometrical scaling law [base]
Two geometrically similar objects have a ratio of 3 between their linear lengths. Find the ratios between areas and volumes and discuss the surface-to-volume ratio.
>>> soluzione
**Powers of the scale.**  Areas grow as $L^2$, so the ratio is $9$; volumes as $L^3$, so the ratio is $27$.

**Surface over volume.**  $A/V\propto1/L$: the larger object has a surface-to-volume ratio three times smaller. This scaling is important for heat exchange and the strength of materials.
:::

## Sources {#fonti}

The text, the formulas, the diagrams and the exercises of this chapter come from the course notes, the *Dispensa di fisica* (sections 0.1-0.5, 0.36, 0.39-0.40 and materials from sections 0.22, 0.41, 0.42), which can be read in Italian in the reader of the galaxy. For reading on the site the layout, the colours of the figures, the numbering and the position of some boxes and exercises have changed; the opening section is written for the planet of this unit.

Works cited in the text:

1. C. B. Boyer and U. C. Merzbach, *A History of Mathematics*, 3rd edition, Wiley, Hoboken, 2011.
2. V. J. Katz, *A History of Mathematics: An Introduction*, 3rd edition, Addison-Wesley, Boston, 2009.
3. I. Hacking, *The Emergence of Probability*, Cambridge University Press, Cambridge, 1975.
4. S. M. Stigler, *The History of Statistics: The Measurement of Uncertainty before 1900*, Harvard University Press, Cambridge (MA), 1986.
5. H. Minkowski, “Raum und Zeit”, *Physikalische Zeitschrift*, vol. 10, 1909, pp. 104–111.
6. P. A. M. Dirac, *The Principles of Quantum Mechanics*, Clarendon Press, Oxford, 1930.
7. J. von Neumann, *Mathematische Grundlagen der Quantenmechanik*, Springer, Berlin, 1932.

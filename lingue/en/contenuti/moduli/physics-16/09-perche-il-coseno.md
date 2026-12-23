---
id: m09
titolo: Why the cosine
sottotitolo: Three proofs of the law of harmonic motion and of its uniqueness
tipo: dimostrazione
livello: approfondisci
minuti: 40
luogo: raro:arco, sito:avamposto
concetti: equation of harmonic motion; solution x(t) = A cos(ωt + φ); conservation of energy and phase portrait; harmonic motion and uniform circular motion; small-angle approximation
fonti: Book of the galaxy, chapter “Harmonic oscillations”, sections 5.3, 5.4, “Differential equations and initial conditions” and “Complex numbers: amplitude and phase in a single object”; V. I. Arnold, Ordinary Differential Equations, MIT Press (1973), chapter 1
c-x0: 0.03
c-v0: 0.2
c-w: 5
c-Aa: sqrt(x0^2+(v0/w)^2)
c-ph: atan(-(v0/w)/x0)
---
## What has to be proved {#obiettivo}

The first field chapter of this planet presented the law of harmonic motion, $x(t) = A\cos(\omega t + \varphi)$, showing that it satisfies the equation $\ddot x = -\omega^2 x$, where the double dot indicates the second derivative with respect to time. Two questions remain that a demanding reader must ask. The first: how do we arrive at the cosine without guessing it? The second: is it the only solution? If there were other functions satisfying the same equation, the motion of a buoy or of a pendulum could be different from the one predicted.

This module answers with three arguments. The first derives the solution from the conservation of energy, with an integration. The second proves uniqueness with a short, elegant argument about energy. The third uses complex numbers and shows why sine and cosine appear together. Knowledge of derivatives and of elementary integrals is assumed; the area’s rock arch, where the module is set, offers a good spot for sitting down to write.

## First way: from energy to the law of motion {#energia}

For an oscillator of mass $m$ and constant $k$ the conservation of energy says that

$$\tfrac12 m \dot x^2 + \tfrac12 k x^2 = E ,$$

with $E$ constant. Dividing by $\frac12 m$ and setting $\omega^2 = k/m$ and $A^2 = 2E/k$ we obtain

$$\dot x^2 = \omega^2 (A^2 - x^2) .$$

This equality already says two things: the motion is confined to the interval $-A \le x \le A$, because outside it the second member would be negative, and the velocity vanishes only at the extremes. In a stretch where the velocity is positive the root can be taken:

$$\frac{\mathrm{d}x}{\mathrm{d}t} = \omega\sqrt{A^2 - x^2} .$$

The variables separate: all the terms with $x$ on one side, those with $t$ on the other.

$$\frac{\mathrm{d}x}{\sqrt{A^2 - x^2}} = \omega\,\mathrm{d}t .$$

The first member is the differential of $\arcsin(x/A)$; integrating,

$$\arcsin\frac{x}{A} = \omega t + c ,$$

with $c$ a constant of integration. Applying the sine to both members,

$$x(t) = A\sin(\omega t + c) .$$

Setting $c = \varphi + \pi/2$ we obtain the form with the cosine: the two ways of writing it are equivalent, because a sine is a cosine out of phase by a quarter of a turn. The argument holds in the stretch with positive velocity; in the stretches with negative velocity it is repeated with the opposite sign of the root and the same function is found, joining up continuously at the extremes.

::: nota A detail about the extremes
At the extremes the velocity is zero and the separation of the variables becomes delicate, because we would be dividing by zero. It is here that the first way, by itself, is not enough for uniqueness; in principle a body at rest at the extreme could “wait” a while before setting off again, and the energy equation would not forbid it. The equation of motion forbids it, because at the extreme the acceleration is $-\omega^2 A$, different from zero. The second argument makes this point rigorous.
:::

## Second way: no other solution {#unicita}

Let us suppose that two functions $x_1(t)$ and $x_2(t)$ both satisfy the equation $\ddot x = -\omega^2 x$ and start from the same initial conditions, that is they have the same position and the same velocity at time zero. We want to prove that they coincide for every $t$.

The difference $y = x_1 - x_2$ satisfies the same equation, because the equation is linear:

$$\ddot y = \ddot x_1 - \ddot x_2 = -\omega^2 x_1 + \omega^2 x_2 = -\omega^2 y ,$$

and starts from zero conditions: $y(0) = 0$ and $\dot y(0) = 0$. Let us define the quantity

$$\mathcal{E}(t) = \tfrac12 \dot y^2 + \tfrac12 \omega^2 y^2 ,$$

which is the energy, divided by the mass, of an oscillator moving like $y$. Differentiating it with respect to time,

$$\dot{\mathcal{E}} = \dot y\,\ddot y + \omega^2 y\,\dot y = \dot y\,(\ddot y + \omega^2 y) = 0 .$$

So $\mathcal{E}$ is constant, and since at time zero it is zero, it is always zero. But $\mathcal{E}$ is the sum of two squares, both greater than or equal to zero, and is zero only if both are zero. Therefore $y(t) = 0$ for every $t$, and the two solutions coincide.

::: legge Uniqueness of the solution
For every initial position $x_0$ and initial velocity $v_0$ there exists one and only one function that satisfies $\ddot x = -\omega^2 x$ with $x(0) = x_0$ and $\dot x(0) = v_0$, and it is $x(t) = A\cos(\omega t + \varphi)$ with
$$A = \sqrt{x_0^2 + \left(\frac{v_0}{\omega}\right)^2}, \qquad \tan\varphi = -\frac{v_0}{\omega x_0}.$$
:::

For example, an oscillator with $\omega = {{w}}\un{rad/s}$ that starts from $x_0 = {{x0|2}}\un{m}$ with velocity $v_0 = {{v0|1}}\un{m/s}$ outwards has amplitude $A = {{Aa|4}}\un{m}$ and initial phase $\varphi = {{ph|3}}\un{rad}$. The negative sign of the phase says that the body, at time zero, is before the crest and is moving towards it.

The argument is more general than it seems. The same pattern, a positive quantity that cannot grow and starts from zero, is at the basis of the uniqueness theorems for many equations of physics. Its meaning is deep: from the present, position and velocity, the whole future is obtained. It is the determinism of classical mechanics, proved here in the simplest case.

## Third way: complex numbers {#complessi}

A powerful way of treating oscillations consists in looking for solutions of the form $x(t) = e^{\lambda t}$, with $\lambda$ a number to be determined. Differentiating twice we obtain $\lambda^2 e^{\lambda t}$, and the equation $\ddot x = -\omega^2 x$ becomes

$$\lambda^2 = -\omega^2 \qquad\Longrightarrow\qquad \lambda = \pm\, i\omega .$$

No real number has a negative square; with complex numbers the solutions are $e^{i\omega t}$ and $e^{-i\omega t}$. Euler’s formula, $e^{i\theta} = \cos\theta + i\sin\theta$, shows that these exponentials are combinations of cosine and sine. Since the equation is linear, every combination of solutions is still a solution, and the real combinations are precisely $A\cos(\omega t + \varphi)$.

The advantage of the method appears when the equation gets complicated. With a friction proportional to the velocity the equation becomes $\ddot x + 2\gamma\dot x + \omega^2 x = 0$; looking again for $e^{\lambda t}$ we find a quadratic equation in $\lambda$, whose solutions have a negative real part, $-\gamma$, which produces the damping, and an imaginary part, which produces the oscillation. A single algebraic calculation describes the rhythm and the dying out together. The section of the book on complex numbers develops this idea; here it is enough to note that sine and cosine are anything but an arbitrary choice, because they are the real part and the imaginary part of the function that, when differentiated, reproduces itself multiplied by an imaginary constant.

## The connection with the pendulum {#pendolo}

The three proofs concern the linear equation $\ddot x = -\omega^2 x$. The pendulum obeys instead $\ddot\theta = -(g/L)\sin\theta$, which is not linear. The series expansion of the sine,

$$\sin\theta = \theta - \frac{\theta^3}{6} + \frac{\theta^5}{120} - \dots ,$$

shows by how much the two equations differ: for small angles the terms after the first are negligible, and the pendulum inherits all the properties proved in this module, uniqueness included. For large angles the cubic term weakens the restoring action and lengthens the period. The module “When the pendulum stops being harmonic” quantifies the effect. For the pendulum with the sine too the argument about uniqueness remains true in a more general form, by which initial position and velocity determine the motion. What is lost is the simplicity of the formula.

## Check questions {#controllo}

::: esercizio The missing step [medio]
In the second way, what property of the equation allows us to say that the difference of two solutions is still a solution? Would it hold for the equation of the pendulum with the sine?
>>> soluzione
Linearity: the second derivative and the term $-\omega^2 x$ are linear in $x$, so the difference of two solutions satisfies the same equation. With $\sin\theta$ this is false, because $\sin\theta_1 - \sin\theta_2 \neq \sin(\theta_1 - \theta_2)$; for the pendulum uniqueness is proved with a more general theorem.
:::

::: esercizio Starting from equilibrium [avanzato]
An oscillator starts from equilibrium, $x_0 = 0$, with positive velocity $v_0$. Find amplitude and phase with the formulas in the box and check the result with the first way.
>>> soluzione
$A = v_0/\omega$; with $x_0 = 0$ the tangent of the phase is infinite and $\varphi = -\pi/2$, so $x = (v_0/\omega)\cos(\omega t - \pi/2) = (v_0/\omega)\sin\omega t$. The first way, with the constant of integration fixed by $x(0) = 0$, gives $c = 0$ and $x = A\sin\omega t$: the two routes agree.
:::

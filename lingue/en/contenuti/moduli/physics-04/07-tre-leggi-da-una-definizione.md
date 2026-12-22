---
id: m07
titolo: Three laws from one definition
sottotitolo: The law of velocity, the equation of motion and the relation without time derived from the single hypothesis of constant acceleration, with the rule of odd numbers as a corollary
tipo: dimostrazione
livello: approfondisci
minuti: 40
luogo: minore:affioramento
concetti: uniformly accelerated motion; law of the rate; position law of accelerated motion; relation between velocity and displacement; inclined plane and the odd-number rule; velocity-time graph and area of the trapezium
fonti: Book of the galaxy, chapter “Uniformly accelerated motion”, paragraphs “Uniformly accelerated motion”, “Graphs of motion: slopes and areas” and “Integrals: accumulating continuous contributions”; G. Galilei, Two New Sciences (1638), third day, theorem II and corollary I
---
## The hypothesis {#ipotesi}

On the outcrop of layered rock near the lagoon, Ilse Varga set up a camera and photographed a stone rolling down an inclined slab, with a flash that fires ten times a second. The photograph shows the stone in positions further and further apart. To interpret it the laws of uniformly accelerated motion are needed, and this module derives them all from a single hypothesis: the acceleration $a$ is constant in time. The laws have already been used in the chapters of the planet; here we show why they hold, and what follows from them.

## First law: velocity {#velocita}

If the acceleration is constant, the average acceleration over any interval is equal to $a$. Between instant zero, with velocity $v_0$, and any instant $t$, with velocity $v$, the definition of average acceleration gives

$$ \frac{v - v_0}{t - 0} = a \qquad\Rightarrow\qquad v = v_0 + a\,t . $$

The same conclusion is reached with areas. In the acceleration-time graph, a constant acceleration is a horizontal line, and the area under the line between 0 and $t$ is $a\,t$. By the same reasoning that links the area under the velocity-time graph with the displacement, the area under the acceleration-time graph is the variation of velocity. The first law is proved.

## Second law: position {#posizione}

The velocity grows linearly, and the velocity-time graph is a straight line that goes from $v_0$, at instant zero, to $v_0 + at$, at the instant $t$. By the area theorem, the displacement between 0 and $t$ is the area of the trapezium under the line, with bases $v_0$ and $v_0 + at$ and height $t$:

$$ x - x_0 = \frac{v_0 + (v_0 + at)}{2}\,t = v_0\,t + \tfrac12\,a\,t^2 . $$

The first step has a meaning that deserves to be underlined: the average velocity over the interval is the arithmetic mean of the initial and the final velocity. It is true only because the velocity grows linearly: over an interval with a velocity that grows first quickly and then slowly, like that of the package under the parachute, the arithmetic mean of the ends would give a wrong value. In uniformly accelerated motion, instead, the part of the line above the mean exactly compensates the part below. The second law is proved.

## Third law: without time {#senza-tempo}

The first two laws contain time. To eliminate it we use the form of the second law with the average velocity,

$$ x - x_0 = \frac{v_0 + v}{2}\,t , $$

and substitute the time obtained from the first, $t = (v - v_0)/a$, valid if $a$ is different from zero:

$$ x - x_0 = \frac{(v + v_0)(v - v_0)}{2a} = \frac{v^2 - v_0^2}{2a} . $$

Multiplying by $2a$ we obtain $v^2 = v_0^2 + 2a\,(x - x_0)$, the third law. The product of a sum and a difference has made the time disappear.

## A corollary: the odd numbers {#dispari}

Consider an object that starts from rest, and divide time into equal intervals of duration $\tau$. At the end of interval number $n$ the position is $\tfrac12 a (n\tau)^2$. The distance travelled during interval number $n$ is the difference between the positions at the end of that interval and at the end of the previous one:

$$ \Delta x_n = \tfrac12 a \tau^2 \left[n^2 - (n-1)^2\right] = \tfrac12 a \tau^2\,(2n - 1) . $$

The factor $2n - 1$ is 1, 3, 5, 7, … for $n = 1, 2, 3, 4, \dots$: the distances travelled in successive equal times are to each other as the odd numbers starting from one. It is the corollary that Galileo stated in the third day of the Two New Sciences, and that the balls on the terraces verified.

The corollary has a useful generalisation, when the object starts with a velocity $v_0$ different from zero. The distance travelled in interval $n$ is then $v_0\tau + \tfrac12 a\tau^2(2n - 1)$, and the difference between the distances of two consecutive intervals is always

$$ \Delta x_{n+1} - \Delta x_n = a\,\tau^2 , $$

whatever the initial velocity. The successive distances form an arithmetic progression, and the common difference of the progression gives the acceleration. In Ilse’s photograph, with the flash at ten flashes a second, the distances between the images of the stone grow by 1.8 cm from one image to the next; the acceleration is therefore $0.018/0.1^2 = 1.8$ m/s², with no need to know either the initial velocity or the instant at which the stone set off.

## The same proof with calculus {#calcolo}

Those who know derivatives can write the proof in a few lines. The hypothesis says that the derivative of the velocity with respect to time is constant, $dv/dt = a$. The functions whose derivative is a constant $a$ are the linear functions $a t + C$ and no others, where $C$ is any constant; the value at instant zero fixes $C = v_0$, and we obtain the first law. The velocity, in turn, is the derivative of the position: $dx/dt = v_0 + a t$. The functions with this derivative are $v_0 t + \tfrac12 a t^2 + D$, and the initial position fixes $D = x_0$. It is the second law.

The delicate point is the phrase and no others. That two functions with the same derivative differ only by a constant is a consequence of Lagrange’s mean value theorem: if their difference had a zero derivative at every instant and were not constant, there would be an interval over which it changes, and so an instant at which its derivative would be different from zero. The proof with areas and that with derivatives are two faces of the same fundamental theorem of calculus, which links the operation of accumulating with that of differentiating.

## The converse {#viceversa}

Does the opposite hold too? If the distances travelled in successive equal intervals form an arithmetic progression, is the motion uniformly accelerated? For a single choice of $\tau$, no: a motion might satisfy the property for intervals of a tenth of a second and accelerate irregularly within each interval, like the jerky motion that Galileo’s definition excludes for uniform motion. If instead the property holds for every choice of $\tau$, however small, then the average velocity over successive intervals grows linearly, and the motion is uniformly accelerated. It is the same kind of reasoning: properties measured over finite intervals become definitions only when they hold for all intervals.

## What remains {#resta}

The three laws of uniformly accelerated motion are more than three separate facts to be remembered. They follow from a single hypothesis, constant acceleration, through the definition of acceleration, the area theorem and a little algebra. The rule of odd numbers and the rule of the arithmetic progression are consequences of them, useful for measuring an acceleration from a sequence of images. Whenever the hypothesis falls, as for an object braked by the air, the laws fall with it, and only the area theorem and the step-by-step methods remain valid.

## Check questions {#controllo}

::: esercizio The photograph of the stone [medio]
In a second photograph, with a flash at 20 flashes a second, the distances between consecutive images of the stone are 2.10; 2.32; 2.55; 2.77 cm. What is the acceleration?
>>> soluzione
The differences between consecutive distances are about 0.22; 0.23; 0.22 cm, with mean about 0.224 cm. With $\tau = 0.05$ s, $a \approx 0.00224/0.0025 \approx 0.90$ m/s².
:::

::: esercizio An alternative proof [avanzato]
Derive the second law by adding up the displacements of $N$ short intervals of duration $\tau = t/N$, using in each the velocity at the beginning of the interval, and letting $N$ tend to infinity. Use the formula $1 + 2 + \dots + (N - 1) = N(N - 1)/2$.
>>> soluzione
At the beginning of interval $k$ the velocity is $v_0 + a k\tau$. The sum is $\sum_{k=0}^{N-1} (v_0 + a k\tau)\tau = v_0 N\tau + a\tau^2 N(N - 1)/2 = v_0 t + \tfrac12 a t^2 (1 - 1/N)$. For $N \to \infty$ the factor $1 - 1/N$ tends to 1, and we recover $v_0 t + \tfrac12 a t^2$.
:::

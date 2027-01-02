---
unit: derivate-e-studio-di-funzione-4
titolo: Optimisation problems and error propagation
sottotitolo: Search for the best value, inexact measurements, and two methods by which a program uses the derivative to search
volume: Numerantia, galaxy of mathematics
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Minimum surface for a given volume
A can must hold $330$ millilitres. It can be made tall and narrow or short and wide. Which shape uses the least metal?
:::

Too narrow, the side wall becomes enormous; too wide, the two discs do. In between there is a point of balance, and the derivative finds it. Every problem of choice with one parameter has this structure: one effect that improves, one that worsens, a point where they offset each other. The second part of the lesson shows what a computer does when the equation $f'=0$ is impossible to solve by hand: it follows the slope.

## The idea in words {#idea}

::: idea At the best, small changes are free
If moving the parameter a little to the right improves things, the best point lies further right. If things get worse in both directions, we have arrived. At the best point the derivative is zero, and this is why moving a little changes very little: whoever misses the optimum by $1\%$ usually loses one ten-thousandth.
:::

Whoever looks for the bottom of a valley in the fog feels the slope underfoot and takes a step downhill. They repeat until the ground is flat. They see one metre around them, and that metre is enough to choose the direction.

The analogy has two limits.

- The walker stops in the first hollow. If the true valley is further on, beyond a hill, the method does not know.
- A person's step is more or less always the same length. For a program the length of the step is a choice, and getting it wrong can make it bounce from one side to the other.

## The guided experiment {#esperimento}

::: previsione Descent with an excessive step
We look for the minimum of $f(x)=(x-1)^2$ starting from $x=3$, with the rule $x\leftarrow x-\eta f'(x)$. What happens with $\eta=1.05$?
( ) We reach the minimum faster.
( ) We reach the minimum in one step.
(x) We bounce from one side to the other, ever further away.
( ) We stay still.
>>> esito
$f'(x)=2(x-1)$, hence the distance from $1$ is multiplied by $1-2\eta=-1.1$: it changes side and grows by $10\%$ every time. After twenty steps we are at $14.5$. With $\eta=0.1$ the factor is $0.8$, with $\eta=0.5$ it is zero and one step is enough. The geometric series decides here too.
:::

::: laboratorio funzioni
{"vista":"studio","f":"2*pi*x^2+660/x","x":[1.5,7],"y":[200,520],"c":2.5,"scelte":[{"nome":"metal of the can","f":"2*pi*x^2+660/x","x":[1.5,7],"y":[200,520],"c":2.5},{"nome":"two valleys","f":"x^4/4-x^3/3-x^2+1","x":[-1.9,2.9],"c":-1.5}]}
---
The first curve is the surface of the can as a function of the radius, in centimetres. Find the best radius and see how much the surface changes if you miss it by half a centimetre. In the second there are two valleys: starting from $-1.5$ and always going downhill, in which do we end up? Is it the deepest?
:::

The best radius is about $3.75$ cm. Half a centimetre of error costs less than $2\%$ more metal: around the optimum the curve is flat, and a designer can use that freedom for other purposes, such as a can that is easier to hold. In the second curve from $-1.5$ we go down to $x=-1$, where the function is about $0.58$; the true valley is at $x=2$, at $-1.67$. The descent finds a local minimum, and the start decides which.

## The formalism {#formalismo}

An optimisation problem is set up in four steps: choose the variable; write the quantity to optimise; use the constraints to be left with a single variable; compare stationary points and ends.

::: definizione Propagation of errors
If $y=f(x)$ and $x$ has a small error $\Delta x$, then $\Delta y\approx f'(x)\,\Delta x$. In relative terms $\dfrac{\Delta y}y\approx\dfrac{x f'(x)}{f(x)}\cdot\dfrac{\Delta x}x$. For $y=x^n$ the relative error is multiplied by $n$.
:::

::: definizione Newton's method and gradient descent
**Newton's method** for $f(x)=0$: $x_{n+1}=x_n-\dfrac{f(x_n)}{f'(x_n)}$. **Gradient descent** for the minimum of $f$: $x_{n+1}=x_n-\eta f'(x_n)$, with $\eta>0$ the step size.
:::

::: lettura Going down along the tangent
{"w":412,"h":212,"items":[{"t":"line","p":[24,168,392,168],"c":"muted","w":1.6},{"t":"poly","pts":[[72.8,192.9],[81.6,191.5],[90.4,189.8],[99.2,188.0],[108.0,185.9],[116.8,183.6],[125.6,181.1],[134.4,178.4],[143.2,175.5],[152.0,172.3],[160.8,168.9],[169.6,165.4],[178.4,161.5],[187.2,157.5],[196.0,153.3],[204.8,148.8],[213.6,144.1],[222.4,139.2],[231.2,134.1],[240.0,128.8],[248.8,123.3],[257.6,117.5],[266.4,111.5],[275.2,105.3],[284.0,98.9],[292.8,92.2],[301.6,85.4],[310.4,78.3],[319.2,71.0],[328.0,63.5],[336.8,55.8],[345.6,47.9],[354.4,39.7],[363.2,31.3],[372.0,22.7]],"c":"ax","w":3},{"t":"line","p":[203.7,177.7,361.4,33.4],"c":"force3","w":2.4,"parte":"p"},{"t":"line","p":[345.6,168,345.6,47.9],"c":"force2","w":2.4,"dash":true,"parte":"f"},{"t":"line","p":[214.3,168,214.3,143.8],"c":"muted","w":1.6,"dash":true},{"t":"line","p":[169.9,168,214.3,143.8],"c":"force3","w":1.6,"dash":true},{"t":"circle","p":[345.6,47.9,5.5],"c":"ax"},{"t":"circle","p":[214.3,143.8,5],"c":"ax"},{"t":"circle","p":[345.6,168,5.5],"c":"force","parte":"x"},{"t":"circle","p":[214.3,168,5.5],"c":"accent","parte":"n"},{"t":"text","p":[345.6,190],"s":"xₙ","size":17,"i":true,"c":"force","parte":"x"},{"t":"text","p":[218.3,190],"s":"xₙ₊₁","size":17,"i":true,"c":"accent","parte":"n"},{"t":"text","p":[353.6,112.9],"s":"f(xₙ)","size":15,"i":true,"c":"force2","a":"start","parte":"f"},{"t":"text","p":[259.4,94.4],"s":"tangent","size":14.5,"c":"force3","a":"end","parte":"p"}]}
---
$$\parte{n}{x_{n+1}}=\parte{x}{x_n}-\frac{\parte{f}{f(x_n)}}{\parte{p}{f'(x_n)}}$$

[x] $x_n$ : the current attempt
[f] $f(x_n)$ : how far from zero, in height
[p] $f'(x_n)$ : the slope of the tangent: height divided by slope gives the displacement
[n] $x_{n+1}$ : where the tangent cuts the axis: the new attempt
:::

| Method | What it uses | Speed near the solution | Risk |
|---|---|---|---|
| bisection | the sign of $f$ | one digit every $3.3$ steps | none, if the sign changes |
| Newton | $f$ and $f'$ | the correct digits double | starts far away and escapes |
| descent | $f'$ | error reduced by a fixed factor | step too long, wrong valley |

::: approfondimento Gradient descent in neural networks
A neural network has a loss function $L$ that depends on millions or billions of parameters, and training is a descent: we calculate the derivative of $L$ with respect to each parameter by backpropagation, take a step in the direction that goes down, start again. The exact derivative would require looking at all the data; we use a small group drawn at random, which gives an approximate slope almost for free. The noise introduced has proved useful, because it helps to leave shallow hollows. The choice of $\eta$, called the *learning rate*, remains the most delicate: too small and we wait for weeks, too large and the loss blows up in a few steps. The behaviour observed in this lesson with $(x-1)^2$ is the same, one parameter at a time.
:::

## The proofs {#dimostrazione}

**Newton doubles the digits.** Let $f(c)=0$, with $f'(c)\neq0$ and $f''$ continuous. Applying the mean value theorem twice, $f(x)=f'(x)(x-c)+r$ with $|r|\le M(x-c)^2$, where $M$ bounds $|f''|$ near $c$. Then $x_{n+1}-c=x_n-c-\dfrac{f(x_n)}{f'(x_n)}=-\dfrac r{f'(x_n)}$, and $|x_{n+1}-c|\le K|x_n-c|^2$. If the error is $10^{-3}$, the next one is of the order of $10^{-6}$. $\square$

**Descent converges for small steps.** Let $0<m\le f''\le M$, and $c$ the minimum. By the mean value theorem $f'(x)=f''(\xi)(x-c)$, hence $x_{n+1}-c=(1-\eta f''(\xi))(x_n-c)$. If $0<\eta<\tfrac2M$ the factor has absolute value less than $1$, uniformly: the map is a contraction. $\square$

## Worked examples {#esempi}

::: esempio Optimal proportions of a cylinder
Minimise the surface of a cylinder of volume $V=330$ cm³.

**A single variable.** $h=\tfrac V{\pi r^2}$, hence $S(r)=2\pi r^2+2\pi r h=2\pi r^2+\tfrac{2V}r$.

**The derivative.** $4\pi r-\tfrac{2V}{r^2}=0$ gives $r^3=\tfrac V{2\pi}$, $r\approx3.745$ cm.

**The shape.** $h=\tfrac V{\pi r^2}=2r\approx7.49$ cm: height equal to diameter. $S\approx264.4$ cm². Real cans are taller: with $r=3.3$ cm only $1.5\%$ more is used.
:::

::: esempio Price of maximum profit
At price $p$, $1000-20p$ copies of a manual are sold; each costs $10$ euros. Which price earns the most?

**The profit.** $G(p)=(p-10)(1000-20p)=-20p^2+1200p-10\,000$.

**The derivative.** $-40p+1200=0$: $p=30$, $400$ copies, $8000$ euros.

**The balance.** At that point one more euro earns $400$ euros on the copies sold and loses $20\cdot20=400$ on the copies not sold.
:::

::: esempio Error on the volume of a sphere
A sphere has radius $5.0\pm0.1$ cm. With what error do we know the volume?

**The derivative.** $V=\tfrac43\pi r^3$, $V'=4\pi r^2\approx314$ cm².

**The error.** $314\cdot0.1\approx31$ cm³ out of $524$.

**In proportion.** $2\%$ on the radius, $6\%$ on the volume: the exponent $3$ triples the error.
:::

The program compares bisection, Newton and descent on the same problem, the minimum of $\tfrac{x^4}4-\tfrac{x^2}2-x$, where the derivative is $x^3-x-1$.

```python Three ways of searching
c = 1.3247179572447460
f = lambda x: x ** 3 - x - 1
f1 = lambda x: 3 * x * x - 1

a, b, x, y = 1.0, 2.0, 1.5, 1.5
print("step  bisection   Newton     descent")
for n in range(1, 7):
    m = (a + b) / 2
    a, b = (a, m) if f(a) * f(m) <= 0 else (m, b)
    x = x - f(x) / f1(x)
    y = y - 0.1 * f(y)
    print(f"{n:5}  {abs((a + b) / 2 - c):9.1e}  {abs(x - c):9.1e}  {abs(y - c):9.1e}")
>>> uscita
step  bisection   Newton     descent
    1    7.5e-02    2.3e-02    8.8e-02
    2    5.0e-02    4.8e-04    4.7e-02
    3    1.2e-02    2.2e-07    2.6e-02
    4    1.9e-02    4.4e-14    1.5e-02
    5    3.4e-03    0.0e+00    8.4e-03
    6    4.4e-03    0.0e+00    4.8e-03
```

Newton reaches machine precision in five steps. Descent proceeds steadily, and pays for using less information: with millions of parameters that thrift becomes its merit.

## Common mistakes {#errori}

::: errore Wrong objective function
The price that maximises revenue, $25$ euros, differs from the one that maximises profit, $30$. Before the derivative we must decide what counts.
:::

::: errore Neglected domain constraints
A negative radius, half a person, a price at which $-50$ copies are sold: the formula accepts them, the problem does not. The maximum can lie on the border of the allowed values.
:::

::: errore Newton's method from an arbitrary point
For $\arctan x=0$, starting from $1.5$, the method jumps to $-1.69$, then to $2.32$, then to $-5.11$, and escapes. We start close by, perhaps after a few bisection steps.
:::

## Exercises {#esercizi}

::: esercizio Rectangular enclosure of maximum area [base]
With $200$ m of netting we fence a rectangular plot along a river, which acts as the fourth side. Which shape has the greatest area?
>>> soluzione
**The area.** Two sides $x$ and one $200-2x$: $A=x(200-2x)$.
---
**The optimum.** $200-4x=0$: $x=50$, the side along the river $100$, area $5000$ m². Half of the netting goes to the long side.
:::

::: esercizio Newton's method for the square root [base]
Write Newton's method for $x^2-a=0$. What do you recognise? Take two steps for $a=10$ from $x_0=3$.
>>> soluzione
**The formula.** $x-\dfrac{x^2-a}{2x}=\dfrac12\left(x+\dfrac ax\right)$: the ancient method for roots.
---
**The steps.** $3.16667$; $3.162281$. The true value is $3.162278$.
:::

::: esercizio Minimum distance from a parabola [medio]
Which point of the parabola $y=x^2$ is nearest to $(0,2)$? Why is the vertex a wrong answer?
>>> soluzione
**The squared distance.** $D(x)=x^2+(x^2-2)^2=x^4-3x^2+4$. Minimising the square is equivalent to minimising the distance.
---
**The stationary points.** $4x^3-6x=0$: $x=0$ and $x=\pm\sqrt{1.5}\approx\pm1.22$.
---
**The comparison.** $D(0)=4$, $D(\pm\sqrt{1.5})=1.75$: distance $1.32$. The vertex is a local maximum of the distance.
:::

::: esercizio Convergence condition on the step [medio]
For $f(x)=5x^2$ with the rule $x\leftarrow x-\eta f'(x)$: for which $\eta$ do we converge? Which is the best? If the function were $5x^2$ in one direction and $\tfrac12y^2$ in another, with the same $\eta$, what would happen?
>>> soluzione
**The factor.** $1-10\eta$: it converges for $0<\eta<0.2$. The best is $0.1$, a single step.
---
**Two directions.** For $y$ the factor is $1-\eta$. With $\eta=0.1$ the first is solved at once and the second shrinks by only $10\%$ a step.
---
**The reading.** The steep direction limits the step, the gentle one dictates the wait. It is the main difficulty in training models with many parameters.
:::

::: esercizio Snell's law from least time [avanzato]
Light goes from a point in air to one in water by the fastest road. The speeds are $v_1$ and $v_2$. Prove that at the point where it crosses the surface $\dfrac{\sin\theta_1}{v_1}=\dfrac{\sin\theta_2}{v_2}$.
>>> soluzione
**The time.** Points at distances $a$ and $b$ from the surface, separated horizontally by $d$, crossing at $x$: $T(x)=\dfrac{\sqrt{a^2+x^2}}{v_1}+\dfrac{\sqrt{b^2+(d-x)^2}}{v_2}$.
---
**The derivative.** $\dfrac x{v_1\sqrt{a^2+x^2}}-\dfrac{d-x}{v_2\sqrt{b^2+(d-x)^2}}=0$.
---
**The angles.** The two fractions, without the speeds, are the sines of the angles with the vertical: Snell's law.
---
**It is a minimum.** $T$ is a sum of convex functions, so the stationary point is the only minimum.
:::

## Did you get it? {#domande}

::: domanda Insensitivity near the optimum
The best radius is $3.745$ cm and $3.7$ is used. Why does the surface stay almost the same?
( ) Because $3.7$ is a correct rounding. | The same rounding far from the optimum would cost much more.
(x) Because at the optimum the derivative is zero. | The loss grows with the square of the error on the radius.
( ) Because the volume is fixed. | The volume is fixed for every radius.
:::

::: domanda Relative error of a power
Kinetic energy depends on the square of speed. If the speed is known to $3\%$, the energy is known to about:
( ) $3\%$ | It would hold for a proportional dependence.
( ) $9\%$ | The error is multiplied by the exponent; squaring it would give $0.09\%$.
(x) $6\%$ | The relative error is multiplied by the exponent $2$.
:::

::: domanda Limits of gradient descent
Gradient descent with small steps stops at a point. That point is certainly:
(x) A point where the derivative is almost zero. | Usually a local minimum; if the function is convex, the absolute minimum.
( ) The absolute minimum. | It depends on the valley where we started.
( ) The point nearest to the start. | What counts is the slope along the way.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- One variable, one constraint, one derivative, and the comparison with the ends.
- Around the optimum small errors cost very little.
- $\Delta y\approx f'(x)\,\Delta x$; for $x^n$ the relative error is multiplied by $n$.
- Newton doubles the digits, and wants a good start. Descent wants the right step.
:::

**Before this lesson**: [Analysis of a function](unit:derivate-e-studio-di-funzione-3).

**After this lesson**: [The Taylor polynomial](unit:formula-di-taylor-1).

**Further reading**: S. Boyd and L. Vandenberghe, *Convex Optimization*, chapters 1 and 9; A. Quarteroni, R. Sacco and F. Saleri, *Numerical Mathematics*, chapter 6.

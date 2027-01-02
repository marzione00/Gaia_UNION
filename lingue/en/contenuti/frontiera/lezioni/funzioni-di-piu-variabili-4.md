---
unit: funzioni-di-piu-variabili-4
titolo: Propagation of uncertainties and backpropagation
sottotitolo: The gradient in measurement laboratories, in neural networks and in the equations of physics
volume: Numerantia, galaxy of mathematics
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Gradient of a neural network
A neural network that recognises images has millions of adjustable numbers, the weights. It shows an error, and we need to know in which direction to turn each knob to reduce it. Trying them one at a time would require a million complete calculations for a single adjustment. Networks can be trained because there is a way of knowing all the partial derivatives for the price of two calculations. What is it?
:::

It is the chain rule, travelled backwards. The same gradient that guides a hiker is the engine of artificial intelligence, tells a physicist which instrument to improve, finds the edges in a photograph and pushes heat from hot to cold. In this lesson we see four trades of a single object, and for each the point at which care is needed.

## The idea in words {#idea}

::: idea Asking the result whose fault it is
To know the effect of every input on a result we can start from the inputs, one at a time. Or we start from the result and go back: how much it depends on the previous step, how much that one depends on the one before. In a single journey back we meet all the inputs.
:::

Think of a company with a thousand departments and a balance in the red. Changing one department at a time and redoing the balance takes a thousand trials. An auditor starts from the loss and distributes it backwards: so much to sales, so much to production; and production's share, in turn, so much to each line. In a single round every department knows how much it weighs.

The saving depends on the shape of the problem: many inputs and a single result. It is the case of almost every training, where the result is an error to be reduced.

The analogy has two limits.

- In a company blame is an opinion. Here it is a derivative, an exact number, valid for small changes around the present situation.
- Sharing out a loss keeps the sum the same. Derivatives do not share a cake: they can all be large, or all almost zero.

## The guided experiment {#esperimento}

::: previsione Fourier's law of heat
A plate is hot at the centre and cold at the edges. At a point the gradient of the temperature is $\nabla T$. The heat flows:
( ) in the direction of $\nabla T$
(x) in the opposite direction
( ) along the level curve
>>> esito
$\nabla T$ points towards the hotter side. Heat goes from hot to cold by the steepest way: $\mathbf q=-k\nabla T$, Fourier's law. Along a line of equal temperature the flow is zero.
:::

::: laboratorio livelli
{"vista":"gradiente","f":"100*exp(-(x^2+y^2)/2)","x":[-3,3],"x0":1,"y0":0.7,"libera":false,"scelte":[{"nome":"hot spot","f":"100*exp(-(x^2+y^2)/2)","x":[-3,3],"x0":1,"y0":0.7,"libera":false},{"nome":"steady plate","f":"50+5*x*y","x":[-3,3],"x0":1,"y0":0.7,"libera":false},{"nome":"edge in a photo","f":"arctan(6*(y-x/2))","x":[-3,3],"x0":0,"y0":0.6,"libera":false}]}
---
In the hot spot look for the point where the gradient is longest: is it at the centre? In the steady plate look for a maximum inside the figure. In the photograph, where $f$ is the brightness, follow the length of the gradient while crossing the edge.
:::

At the centre of the spot the gradient is zero, and the flow is greatest at distance $1$, where the profile has its inflection. The steady plate has no internal maxima: the hottest point is always on the border. In the photograph the gradient is long only in a thin strip, and points across the outline: looking for long gradients is the way a program finds edges.

## The formalism {#formalismo}

::: legge Propagation of uncertainties
If $z=f(x,y)$ and the measurements of $x$ and $y$ have small independent random uncertainties $\sigma_x$ and $\sigma_y$,

$$\sigma_z^2\approx\left(f_x\,\sigma_x\right)^2+\left(f_y\,\sigma_y\right)^2.$$
:::

In an earlier lesson the worst cases were added. When errors are random and independent it is unlikely that they join forces, and the **squares** are added, like the legs of a triangle. The practical consequence: the largest contribution dominates, and improving the others is almost useless.

**Backpropagation.** A complex calculation is a chain of elementary operations. We travel it a first time forwards, noting the values. Then we go back: for every intermediate quantity $u$ we calculate $\bar u=\tfrac{\partial E}{\partial u}$, the derivative of the final result, starting from those of the nodes that use it.

::: lettura One neuron, there and back
{"w":412,"h":220,"items":[{"t":"arrow","p":[72,62,124,62],"c":"force2","w":3,"parte":"a"},{"t":"arrow","p":[124,158,72,158],"c":"force","w":3,"parte":"r"},{"t":"arrow","p":[180,62,232,62],"c":"force2","w":3,"parte":"a"},{"t":"arrow","p":[232,158,180,158],"c":"force","w":3,"parte":"r"},{"t":"arrow","p":[288,62,340,62],"c":"force2","w":3,"parte":"a"},{"t":"arrow","p":[340,158,288,158],"c":"force","w":3,"parte":"r"},{"t":"rect","p":[21.0,42,46,40],"c":"body","r":9,"parte":"a"},{"t":"text","p":[44,68],"s":"w","c":"force2","size":19,"i":true,"parte":"a"},{"t":"rect","p":[21.0,138,46,40],"c":"body","r":9,"parte":"r"},{"t":"text","p":[44,164],"s":"w̄","c":"force","size":19,"i":true,"parte":"r"},{"t":"rect","p":[129.0,42,46,40],"c":"body","r":9,"parte":"a"},{"t":"text","p":[152,68],"s":"z","c":"force2","size":19,"i":true,"parte":"a"},{"t":"rect","p":[129.0,138,46,40],"c":"body","r":9,"parte":"r"},{"t":"text","p":[152,164],"s":"z̄","c":"force","size":19,"i":true,"parte":"r"},{"t":"rect","p":[237.0,42,46,40],"c":"body","r":9,"parte":"a"},{"t":"text","p":[260,68],"s":"a","c":"force2","size":19,"i":true,"parte":"a"},{"t":"rect","p":[237.0,138,46,40],"c":"body","r":9,"parte":"r"},{"t":"text","p":[260,164],"s":"ā","c":"force","size":19,"i":true,"parte":"r"},{"t":"rect","p":[345.0,42,46,40],"c":"body","r":9,"parte":"a"},{"t":"text","p":[368,68],"s":"E","c":"force2","size":19,"i":true,"parte":"a"},{"t":"rect","p":[345.0,138,46,40],"c":"body","r":9,"parte":"r"},{"t":"text","p":[368,164],"s":"1","c":"force","size":19,"i":true,"parte":"r"},{"t":"text","p":[206,24],"s":"forwards: the values","c":"force2","size":15.5,"parte":"a"},{"t":"text","p":[206,206],"s":"backwards: the derivatives of E","c":"force","size":15.5,"parte":"r"},{"t":"text","p":[98,50],"s":"x","c":"force2","size":15,"i":true,"parte":"a"},{"t":"text","p":[206,50],"s":"σ","c":"force2","size":15,"i":true,"parte":"a"},{"t":"text","p":[98,146],"s":"x","c":"force","size":15,"i":true,"parte":"r"},{"t":"text","p":[206,146],"s":"σ′","c":"force","size":15,"i":true,"parte":"r"},{"t":"text","p":[314,146],"s":"2(a−t)","c":"force","size":14,"parte":"r"}]}
---
$$\parte{a}{z=wx+b,\;\;a=\sigma(z),\;\;E=(a-t)^2}\qquad\parte{r}{\bar a=2(a-t),\;\;\bar z=\bar a\,\sigma'(z),\;\;\bar w=\bar z\,x}$$

[a] $z,a,E$ : forwards the values are calculated and kept
[r] $\bar a,\bar z,\bar w$ : backwards every derivative is that of the next node, times the local ratio
:::

Every operation knows only its own derivative: a sum passes the value equally to both inputs, a product swaps it with the weight of the other factor. The total cost is a few times that of the forward calculation, whatever the number of weights.

**Partial differential equations.** When a law links the derivatives of a function of several variables, it describes a field. The three most famous differ by a single derivative, and tell of different worlds. With $\Delta u=u_{xx}+u_{yy}$, the **Laplacian**:

| Equation | Name | What it does |
|---|---|---|
| $u_t=k\,\Delta u$ | heat | smooths, forgets the details |
| $u_{tt}=c^2\Delta u$ | wave | transports, preserves the shape |
| $\Delta u=0$ | Laplace | equilibrium: every point is the mean of its neighbours |

The Laplacian measures how much a point differs from the mean of those around it. If it is colder than its neighbours, $\Delta u>0$ and it warms up. At equilibrium the difference is zero everywhere, and this is why the steady plate has no internal maxima: a maximum would exceed the mean of its neighbours.

::: approfondimento History of backpropagation
Travelling the chain backwards is an idea many have had. Seppo Linnainmaa described it in 1970 in his thesis in Helsinki, to estimate how rounding errors accumulate. Paul Werbos proposed in 1974 to use it to train models. In 1986 David Rumelhart, Geoffrey Hinton and Ronald Williams showed in a short article that with it a network with several layers learns useful representations, and the method became popular under the name of backpropagation. It remained slow for the computers of the time. Twenty-five years later graphics cards, born for video games, did the rest. Today every machine learning library contains a differentiator that builds the return path by itself, whatever program it is given.
:::

## The proofs {#dimostrazione}

**The sum of squares.** At first order $z-f(\mu_x,\mu_y)\approx f_x\,(x-\mu_x)+f_y\,(y-\mu_y)$. The variance of a sum of independent variables is the sum of the variances, and a constant factor comes out squared: $\sigma_z^2\approx f_x^2\sigma_x^2+f_y^2\sigma_y^2$. If the measurements are correlated the term $2f_xf_y\,\mathrm{Cov}(x,y)$ is added. $\square$

**The Laplacian and the mean.** With the second order Taylor expansion at the four points at distance $h$, the first degree terms cancel in pairs:

$$\frac{u(x+h,y)+u(x-h,y)+u(x,y+h)+u(x,y-h)}4-u(x,y)=\frac{h^2}4\,\Delta u+o(h^2).\qquad\square$$

## Worked examples {#esempi}

::: esempio Contributions to the uncertainty of a measurement
We measure $g$ with a pendulum: $\ell=1.000\pm0.002$ m, $T=2.007\pm0.005$ s, $g=\tfrac{4\pi^2\ell}{T^2}$.

**The value.** $g=9.80$ m/s².

**The relative contributions.** From $\ell$, $0.20\%$. From $T$, twice $\tfrac{0.005}{2.007}$, that is $0.50\%$, because of the exponent.

**The total.** $\sqrt{0.20^2+0.50^2}=0.54\%$, hence $\pm0.05$. A perfect ruler would lead to $0.50\%$, a minimal gain. It pays to time ten oscillations: the error on $T$ is divided by ten.
:::

::: esempio Backpropagation on two neurons
$a=\sigma(w_1x+b_1)$, $y=\sigma(w_2a+b_2)$, $E=(y-t)^2$, with $\sigma(z)=\tfrac1{1+e^{-z}}$ and $\sigma'=\sigma(1-\sigma)$. Values: $x=2$, $t=1$, $w_1=0.5$, $b_1=0.1$, $w_2=-1.2$, $b_2=0.3$.

**Forwards.** $z_1=1.1$, $a=0.750$; $z_2=-0.600$, $y=0.354$; $E=0.417$.

**Backwards.** $\bar z_2=2(y-t)\,y(1-y)=-0.295$. Hence $\bar b_2=-0.295$ and $\bar w_2=\bar z_2\,a=-0.222$. Then $\bar z_1=\bar z_2\,w_2\,a(1-a)=0.066$, $\bar b_1=0.066$, $\bar w_1=\bar z_1x=0.133$.

**The use.** To reduce $E$ every weight moves against its derivative: $w_2$ and $b_2$ increase, $w_1$ and $b_1$ decrease.
:::

The program repeats the calculation and compares it with finite differences, which is the check always to be made on a gradient written by hand.

```python Checking a gradient
from math import exp

s = lambda z: 1 / (1 + exp(-z))
x, t = 2.0, 1.0

def error(p):
    w1, b1, w2, b2 = p
    return (s(w2 * s(w1 * x + b1) + b2) - t) ** 2

def gradient(p):
    w1, b1, w2, b2 = p
    a = s(w1 * x + b1)
    y = s(w2 * a + b2)
    z2 = 2 * (y - t) * y * (1 - y)
    z1 = z2 * w2 * a * (1 - a)
    return [z1 * x, z1, z2 * a, z2]

p = [0.5, 0.1, -1.2, 0.3]
for k, name in enumerate(("w1", "b1", "w2", "b2")):
    up, down = p[:], p[:]
    up[k] += 1e-5
    down[k] -= 1e-5
    trial = (error(up) - error(down)) / 2e-5
    print(f"{name}: {gradient(p)[k]:+.6f}  {trial:+.6f}")

for round_ in range(2000):
    p = [v - 0.5 * g for v, g in zip(p, gradient(p))]
print(f"error after 2000 steps: {error(p):.5f}")
>>> uscita
w1: +0.132855  +0.132855
b1: +0.066427  +0.066427
w2: -0.221655  -0.221655
b2: -0.295438  -0.295438
error after 2000 steps: 0.00020
```

The two columns coincide: the first cost one trip there and back, the second eight complete calculations for four weights.

## Common mistakes {#errori}

::: errore Direct sum of independent errors
For independent errors $\sigma_z=\sqrt{(f_x\sigma_x)^2+(f_y\sigma_y)^2}$. The simple sum is the worst case, and is used when a guarantee is wanted.
:::

::: errore Contributions of a quantity used twice
If a weight enters at two points of the network, its derivative is the **sum** of the contributions of the two paths. Overwriting the first with the second is the most frequent mistake in programs written by hand.
:::

::: errore Small gradient and quality of the result
With $\sigma$ very close to $0$ or to $1$ its derivative is almost zero, and the signal dies out going back through the layers. The network stops learning even if it is very wrong.
:::

## Exercises {#esercizi}

::: esercizio Uncertainty on the density of a cube [base]
A cube has mass $m=540\pm2$ g and side $\ell=5.00\pm0.05$ cm. Find the density and its uncertainty. Which measurement is it better to improve?
>>> soluzione
**The value.** $\rho=\tfrac{540}{125}=4.32$ g/cm³.
---
**The contributions.** Mass: $0.37\%$. Side: $3\cdot1\%=3\%$, because of the exponent $3$.
---
**The total.** $3.0\%$, that is $\pm0.13$ g/cm³. The scale is already excellent: a better calliper is needed.
:::

::: esercizio Direction of the heat flow [base]
$T=100-x^2-4y^2$ in degrees, with $x,y$ in centimetres. In which direction does heat flow at $(3,1)$, and where is the flow more intense between $(3,1)$ and $(1,2)$?
>>> soluzione
**The gradient.** $(-2x,-8y)$: at $(3,1)$ it is $(-6,-8)$. Heat goes towards $(6,8)$, that is $(0.6;\,0.8)$.
---
**The comparison.** At $(3,1)$ the length is $10$ degrees per centimetre, at $(1,2)$ it is $\sqrt{4+256}=16.1$: there the flow is more intense, although the point is closer to the centre.
:::

::: esercizio Laplace equation on a grid [medio]
Four internal points of a square plate, arranged in a square, each have two internal neighbours and two on the border. The upper border is at $100$ degrees, the others at $0$. Find the temperatures at equilibrium.
>>> soluzione
**The symmetry.** The two upper points have the same temperature $a$, the two lower ones $b$.
---
**The means.** $4a=100+0+a+b$ and $4b=0+0+a+b$.
---
**The solution.** From the second $a=3b$; in the first $9b=100+b$, hence $b=12.5$ and $a=37.5$. With many points we get a large linear system: this is how heat in an engine part is calculated.
:::

::: esercizio Solution of the heat equation [medio]
Check that $u(x,t)=\tfrac1{\sqrt t}\,e^{-x^2/4t}$ solves $u_t=u_{xx}$ for $t>0$.
>>> soluzione
**In t.** $u_t=u\left(-\tfrac1{2t}+\tfrac{x^2}{4t^2}\right)$.
---
**In x.** $u_x=-\tfrac x{2t}u$, $u_{xx}=-\tfrac1{2t}u+\tfrac{x^2}{4t^2}u$. Equal.
---
**The reading.** It is a bell curve whose width grows like $\sqrt t$: to spread twice as far heat takes four times as long.
:::

::: esercizio Cost of computing a gradient [avanzato]
A calculation has $n$ inputs, one output and $m$ operations, each with at most two operands. Estimate the cost of the gradient with finite differences, with the chain travelled forwards and backwards.
>>> soluzione
**Finite differences.** One calculation per input, plus the starting one: about $(n+1)m$, with a truncation error.
---
**Forwards.** For every input we drag along the derivatives of all the intermediate quantities: still proportional to $n\,m$, without truncation error.
---
**Backwards.** One pass forwards, $m$, and one backwards in which every operation distributes at most two contributions, about $2m$ multiplications and as many sums. The total is a small multiple of $m$, whatever $n$. The price is memory: all the intermediate values must be kept.
:::

## Did you get it? {#domande}

::: domanda Combination of uncertainties in quadrature
In a measurement the two contributions to the uncertainty are $3\%$ and $4\%$, independent. The total is:
( ) $7\%$ | That is the worst case, which independent errors rarely reach.
(x) $5\%$ | $\sqrt{3^2+4^2}$.
( ) $4\%$ | The larger dominates, and the other still weighs.
:::

::: domanda Maximum principle
A plate without internal sources is in thermal equilibrium. The hottest point:
( ) Is at the centre, far from the cold borders. | At the centre the temperature is the mean of the neighbours: exceeding them all is impossible.
(x) Is on the border. | Every internal point is the mean of those around it.
( ) Can be anywhere. | It would be so with an internal source.
:::

::: domanda Advantage of the reverse mode
Backpropagation is better than the forward chain when:
(x) The inputs are many and the results few. | A single journey back serves all the inputs.
( ) The inputs are few and the results many. | In that case it is better to start from the inputs.
( ) The functions are linear. | Linearity is irrelevant: what counts is the shape of the network of calculation.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- Independent uncertainties add in squares, weighted by the partial derivatives.
- The chain backwards gives all the derivatives of a result for the price of one trip there and back.
- Heat flows against the gradient, and the Laplacian compares a point with the mean of its neighbours.
- A gradient written by hand is always checked with finite differences.
:::

**Before this lesson**: [The chain rule and second derivatives](unit:funzioni-di-piu-variabili-3). For uncertainties: [Covariance and independence](unit:variabili-congiunte-2).

**After this lesson**: [Minima and critical points](unit:ottimizzazione-libera-e-vincolata-1).

**Further reading**: J. R. Taylor, *An Introduction to Error Analysis*; D. E. Rumelhart, G. E. Hinton and R. J. Williams, *Learning representations by back-propagating errors*, Nature, 1986.

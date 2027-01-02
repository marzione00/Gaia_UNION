---
unit: integrali-multipli-2
titolo: Integration over general regions
sottotitolo: Slices that change length, and the right order to avoid getting stuck
volume: Numerantia, galaxy of mathematics
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Area of a region between two curves
A meadow is enclosed between a straight path and a bend of the river. The sowing is denser towards the east. How many seeds are needed? The north-south slices all have different lengths, and the limits of the inner integral change from one to the next. What if we sliced in the east-west direction?
:::

On a rectangle the two orders can be exchanged without thinking. On any region exchanging them means **describing the region again**, and the calculation can go from impossible to immediate. The hard part of almost every double integral is here, in a drawing: the integrals themselves come afterwards, and are the usual ones.

## The idea in words {#idea}

::: idea An arrow crossing the region
With $x$ fixed, we draw a vertical arrow crossing the region. It enters through one curve and leaves through another: those two curves are the limits of the inner integral. Then we slide the arrow from left to right: the first and the last useful positions are the limits of the outer one.
:::

With a horizontal arrow the same reasoning holds with the roles exchanged: it enters through a curve on the left, leaves through one on the right, and slides from bottom to top. The curves are the same, written in another form: where before we read $y=x^2$ now we need $x=\sqrt y$.

From here comes a rule that avoids almost all mistakes. The **inner** limits may depend on the outer variable. The **outer** ones are always numbers, because in the end a number must remain.

The image of the arrow has two limits.

- Halfway the arrow may meet a different curve from before. Then the region must be divided into two pieces, and the integrals added.
- If the region has a hole or a dent, the arrow enters and leaves several times. Here too we cut it into simple parts.

## The guided experiment {#esperimento}

::: previsione Reversal of the order of integration
The region lies between $y=x^2$ and $y=x$, with $x$ from $0$ to $1$. Slicing horizontally, at height $y$ the slice goes:
( ) from $x=y^2$ to $x=y$
(x) from $x=y$ to $x=\sqrt y$
( ) from $x=\sqrt y$ to $x=y$
>>> esito
Moving to the right we first meet the line $x=y$, then the parabola, which solved for $x$ is $x=\sqrt y$. For $y$ between $0$ and $1$ indeed $y\le\sqrt y$.
:::

::: laboratorio doppi
{"vista":"fette","f":"x*y","x":[0,1],"sotto":"x^2","sopra":"x","altra":{"y":[0,1],"sinistra":"y","destra":"sqrt(y)"},"finestra":[-0.35,1.35],"cy":0.5,"da":0.5,"scelte":[{"nome":"between parabola and line","f":"x*y","x":[0,1],"sotto":"x^2","sopra":"x","altra":{"y":[0,1],"sinistra":"y","destra":"sqrt(y)"},"finestra":[-0.35,1.35],"cy":0.5,"da":0.5},{"nome":"a triangle","f":"exp(x^2)","x":[0,1],"sotto":"0","sopra":"x","altra":{"y":[0,1],"sinistra":"y","destra":"1"},"finestra":[-0.35,1.35],"cy":0.5,"da":0.6},{"nome":"half a disc","f":"y","x":[-1,1],"sotto":"0","sopra":"sqrt(1-x^2)","altra":{"y":[0,1],"sinistra":"-sqrt(1-y^2)","destra":"sqrt(1-y^2)"},"finestra":[-1.35,1.35],"cy":0.5,"da":0.3}]}
---
Slide the slice and read from where to where it goes. Then change the order: the curve below changes shape, the total area does not. In the triangle read the formula under the drawing in both orders: which of the two inner integrals could you do by hand?
:::

The triangle is the most instructive example. Integrating first in $x$ we find ourselves facing $\int e^{x^2}dx$, which has no antiderivative that can be written down. Integrating first in $y$ that exponential is a constant, and the road opens.

## The formalism {#formalismo}

::: definizione Simple region
$D$ is **simple in $y$** if it consists of the points with $a\le x\le b$ and $g(x)\le y\le h(x)$, with $g$ and $h$ continuous. It is **simple in $x$** if it is described by $c\le y\le d$ and $p(y)\le x\le q(y)$.
:::

::: lettura The same region, two readings
{"w":412,"h":240,"items":[{"t":"line","p":[70.8,206,373.2,206],"c":"muted","w":1.4},{"t":"line","p":[96,220.1,96,8.9],"c":"muted","w":1.4},{"t":"poly","pts":[[96.0,206.0],[99.7,205.9],[103.4,205.8],[107.1,205.5],[110.8,205.1],[114.6,204.6],[118.3,204.0],[122.0,203.3],[125.7,202.5],[129.4,201.6],[133.1,200.5],[136.8,199.4],[140.5,198.1],[144.2,196.7],[147.9,195.2],[151.7,193.6],[155.4,191.9],[159.1,190.1],[162.8,188.2],[166.5,186.2],[170.2,184.0],[173.9,181.8],[177.6,179.4],[181.3,176.9],[185.0,174.4],[188.8,171.7],[192.5,168.9],[196.2,166.0],[199.9,162.9],[203.6,159.8],[207.3,156.6],[211.0,153.2],[214.7,149.8],[218.4,146.2],[222.1,142.5],[225.9,138.7],[229.6,134.8],[233.3,130.8],[237.0,126.7],[240.7,122.4],[244.4,118.1],[248.1,113.7],[251.8,109.1],[255.5,104.4],[259.2,99.7],[263.0,94.8],[266.7,89.8],[270.4,84.7],[274.1,79.4],[277.8,74.1],[281.5,68.7],[285.2,63.1],[288.9,57.5],[292.6,51.7],[296.3,45.8],[300.1,39.8],[303.8,33.7],[307.5,27.5],[311.2,21.2],[314.9,14.8],[318.6,8.2]],"c":"ax","w":3},{"t":"line","p":[96,206,322.8,15.9],"c":"ax","w":3},{"t":"arrow","p":[226.2,173.5,226.2,61.7],"c":"force","w":3,"parte":"v"},{"t":"line","p":[226.2,138.3,226.2,96.9],"c":"force","w":6,"parte":"v"},{"t":"arrow","p":[108.6,153.2,265.6,153.2],"c":"force2","w":3,"parte":"o"},{"t":"line","p":[159.0,153.2,211.0,153.2],"c":"force2","w":6,"parte":"o"},{"t":"circle","p":[226.2,138.3,5],"c":"force","parte":"v"},{"t":"circle","p":[226.2,96.9,5],"c":"force","parte":"v"},{"t":"circle","p":[159.0,153.2,5],"c":"force2","parte":"o"},{"t":"circle","p":[211.0,153.2,5],"c":"force2","parte":"o"},{"t":"circle","p":[306,30,5],"c":"accent"},{"t":"text","p":[333.0,79.4],"s":"y = x²","size":15,"c":"ax"},{"t":"text","p":[243.2,36.1],"s":"y = x","size":15,"c":"ax"},{"t":"text","p":[226.2,226],"s":"x","size":17,"c":"force","i":true,"parte":"v"},{"t":"text","p":[80,159.2],"s":"y","size":17,"c":"force2","i":true,"parte":"o"}]}
---
$$\iint_Df\,dA=\int_0^1\!\int_{\parte{v}{x^2}}^{\parte{v}{x}}f\,dy\,dx=\int_0^1\!\int_{\parte{o}{y}}^{\parte{o}{\sqrt y}}f\,dx\,dy$$

[v] da $x^2$ a $x$ : the vertical arrow: it enters through the parabola, leaves through the line
[o] da $y$ a $\sqrt y$ : the horizontal arrow: it enters through the line, leaves through the parabola
:::

::: legge Fubini's theorem, on a simple region
If $f$ is continuous on $D$, closed and simple in $y$,

$$\iint_Df\,dA=\int_a^b\int_{g(x)}^{h(x)}f(x,y)\,dy\,dx,$$

and if $D$ is simple in $x$ too the other description can be used, with the same result.
:::

With $f=1$ the double integral gives the **area** of $D$, and we recover the formula for the area between two curves, $\int_a^b(h-g)\,dx$. If $D$ is divided into two parts that share only a border, the integrals add up.

To reverse the order we proceed as follows.

1. From the written limits we obtain the inequalities: $g(x)\le y\le h(x)$, $a\le x\le b$.
2. We **draw** the region they describe, with the points where the curves meet.
3. We draw an arrow in the other direction and read the curves through which it enters and leaves, solved for the other variable.
4. If the curves change along the way, we divide the region.

**Symmetry first of all.** If $D$ is equal to its own mirror image across the $y$ axis and $f(-x,y)=-f(x,y)$, the integral is zero without any calculation: every column has its opposite. If instead $f(-x,y)=f(x,y)$ half the region is enough, and we double. On the disc, $\iint(3+x+y^3)\,dA$ is thus reduced to three times the area.

| It pays to slice | When |
|---|---|
| in the direction in which the region is written in a single piece | the other direction needs two or three |
| along the variable that is missing or simple in the integrand | the other gives antiderivatives that cannot be found |

::: approfondimento Guido Fubini and his theorem
For continuous functions the exchange of the order had been known since the eighteenth century. Guido Fubini, a Venetian, professor in Turin, proved it in 1907 for an enormously wider class of functions, using the integral that Lebesgue had just invented. The essential hypothesis concerns size: the volume of $|f|$ must be finite. Two years later Leonida Tonelli added that for positive functions the exchange is always allowed, and that if one order gives a finite number so does the other. Together the two results are the pass that mathematicians use every day, often without naming it. In 1938 the racial laws took Fubini's chair away from him. He emigrated to the United States, to the Institute for Advanced Study in Princeton, and died in New York in 1943.
:::

## The proofs {#dimostrazione}

**From the rectangle to the region.** Enclose $D$ in a rectangle $R$ and extend $f$ with the value zero outside $D$. Call the new function $\tilde f$. Adding zero volume changes nothing, so it is enough to show that $\tilde f$ integrates as on the rectangle. The obstacle is that on the border of $D$ it may jump.

**The border cells weigh little.** With cells of side $\delta$, a continuous graph $y=h(x)$ crosses a number of cells whose total area tends to zero with $\delta$: by uniform continuity, above each strip of width $\delta$ the curve varies by at most $\varepsilon$, and touches cells for an area of at most $\delta(\varepsilon+2\delta)$. The strips are $\tfrac{b-a}\delta$, and the overall area is at most $(b-a)(\varepsilon+2\delta)$.

If $|f|\le M$, those cells shift the sum by at most $2M$ times their area: a contribution that vanishes. For the other cells the argument made on the rectangle holds, and

$$\iint_R\tilde f\,dA=\int_a^b\int_c^d\tilde f\,dy\,dx=\int_a^b\int_{g(x)}^{h(x)}f\,dy\,dx,$$

because outside $[g(x),h(x)]$ the integrand is zero. $\square$

## Worked examples {#esempi}

::: esempio Integral between parabola and line
Calculate $\iint_Dxy\,dA$ with $D$ between $y=x^2$ and $y=x$.

**First in $y$.** $\int_{x^2}^xxy\,dy=\tfrac x2(x^2-x^4)=\tfrac{x^3-x^5}2$.

**Then in $x$.** $\tfrac12\left(\tfrac14-\tfrac16\right)=\tfrac1{24}$.

**The other order.** $\int_y^{\sqrt y}xy\,dx=\tfrac y2(y-y^2)$, and $\int_0^1\tfrac{y^2-y^3}2\,dy=\tfrac12\left(\tfrac13-\tfrac14\right)=\tfrac1{24}$.
:::

::: esempio Integral solvable by exchanging the order
Calculate $\int_0^1\int_y^1e^{x^2}\,dx\,dy$.

**The inequalities.** $y\le x\le1$, $0\le y\le1$: the triangle under the line $y=x$, closed by $x=1$.

**The vertical arrow.** It enters through $y=0$, leaves through $y=x$: $\int_0^1\int_0^xe^{x^2}\,dy\,dx=\int_0^1x\,e^{x^2}\,dx$.

**The calculation.** $\big[\tfrac12e^{x^2}\big]_0^1=\tfrac{e-1}2=0.859$. The factor $x$, the length of the slice, is exactly what the substitution was missing.
:::

::: esempio Choice of the order on a triangle
$D$ is the triangle with vertices $(0,0)$, $(2,0)$, $(1,1)$. Calculate $\iint_Dx\,dA$.

**Vertically.** The upper border is $y=x$ up to $1$, then $y=2-x$: two integrals, $\int_0^1x^2\,dx+\int_1^2x(2-x)\,dx=\tfrac13+\tfrac23=1$.

**Horizontally.** From $x=y$ to $x=2-y$, just one: $\int_0^1\tfrac{(2-y)^2-y^2}2\,dy=\int_0^1(2-2y)\,dy=1$.

**The check.** The area is $1$, so the average of $x$ is $1$: symmetry already said so.
:::

::: esempio Volume of a tetrahedron
Find the volume under the plane $\tfrac x2+\tfrac y3+\tfrac z4=1$ where $x$, $y$ and $z$ are all positive.

**The roof and the base.** $z=4-2x-\tfrac43y$. The roof touches the ground on the line $\tfrac x2+\tfrac y3=1$, which closes the base: $0\le y\le3-\tfrac32x$, $0\le x\le2$.

**The slice.** It is a triangle with base $3-\tfrac32x$ and height $4-2x$: area $\tfrac12\left(3-\tfrac32x\right)(4-2x)=\tfrac32(2-x)^2$.

**The volume.** $\int_0^2\tfrac32(2-x)^2\,dx=4$, that is $\tfrac{2\cdot3\cdot4}6$: a third of the base times the height.
:::

The program integrates over a simple region in both orders, with limits that change from slice to slice.

```python Two orders compared
from math import exp, sqrt

def double(f, a, b, start, end, n=400):
    h, total = (b - a) / n, 0.0
    for i in range(n):
        u = a + (i + 0.5) * h
        k = (end(u) - start(u)) / n
        total += h * k * sum(f(u, start(u) + (j + 0.5) * k) for j in range(n))
    return total

cases = [
    ("x*y", lambda x, y: x * y, lambda x: x * x, lambda x: x, lambda y: y, sqrt),
    ("exp(x²)", lambda x, y: exp(x * x), lambda x: 0, lambda x: x, lambda y: y, lambda y: 1),
]
for name, f, g, h, p, q in cases:
    dydx = double(f, 0, 1, g, h)
    dxdy = double(lambda y, x: f(x, y), 0, 1, p, q)
    print(f"{name:8} dy dx: {dydx:.5f}   dx dy: {dxdy:.5f}")
>>> uscita
x*y      dy dx: 0.04167   dx dy: 0.04167
exp(x²)  dy dx: 0.85914   dx dy: 0.85914
```

The two orders give the same number, as the theorem promises. The computer adds up without needing antiderivatives, and to it one order is as good as the other. By hand the choice decides whether we get to the end.

## Common mistakes {#errori}

::: errore Variable in the outer limits
$\int_0^x\int_0^1f\,dy\,dx$ is meaningless: the result would contain $x$, which has already been summed over. The outer limits are numbers.
:::

::: errore Mechanical exchange of the limits
Going from $\int_0^1\int_{x^2}^x$ to $\int_{x^2}^x\int_0^1$ is a mistake of form and of substance. We go back to the drawing and describe the region from scratch.
:::

::: errore Wrong order of the boundary curves
Between $0$ and $1$ we have $x^2\le x$: the line lies above. Exchanging them the integral changes sign. A negative area is the handiest signal.
:::

## Exercises {#esercizi}

::: esercizio Integral over a triangle [base]
Calculate $\iint_Dx\,dA$ over the triangle with vertices $(0,0)$, $(2,0)$, $(2,4)$.
>>> soluzione
**The region.** $0\le x\le2$, $0\le y\le2x$.
---
**The calculation.** $\int_0^2x\cdot2x\,dx=\tfrac{16}3$.
---
**The check.** The area is $4$ and the average of $x$ is $\tfrac43$: two thirds of the base, shifted towards the tall side.
:::

::: esercizio Rewriting the limits [base]
Write in the other order $\int_0^4\int_{\sqrt y}^2f(x,y)\,dx\,dy$.
>>> soluzione
**The inequalities.** $\sqrt y\le x\le2$ with $0\le y\le4$, that is $y\le x^2$.
---
**The other description.** $0\le x\le2$, $0\le y\le x^2$: $\int_0^2\int_0^{x^2}f\,dy\,dx$.
:::

::: esercizio Integral with denominator $1+x^3$ [medio]
Use the previous exercise to calculate $\int_0^4\int_{\sqrt y}^2\dfrac{dx\,dy}{1+x^3}$.
>>> soluzione
**The new order.** $\int_0^2\int_0^{x^2}\tfrac{dy\,dx}{1+x^3}=\int_0^2\tfrac{x^2}{1+x^3}\,dx$.
---
**The substitution.** $u=1+x^3$: $\tfrac13\ln u\Big|_1^9=\tfrac{\ln9}3=0.732$.
:::

::: esercizio Mean distance between two random numbers [medio]
Two numbers between $0$ and $1$ are chosen at random. How far apart are they on average? Calculate $\iint_{[0,1]^2}|x-y|\,dA$.
>>> soluzione
**The symmetry.** The triangles above and below the diagonal contribute equally: $2\int_0^1\int_0^x(x-y)\,dy\,dx$.
---
**The calculation.** $\int_0^x(x-y)\,dy=\tfrac{x^2}2$, hence $2\cdot\tfrac16=\tfrac13$.
---
**The remark.** The absolute value is removed by dividing the region where the expression changes sign.
:::

::: esercizio Frullani integral [avanzato]
Calculate $\displaystyle\int_0^\infty\frac{e^{-x}-e^{-3x}}x\,dx$. Hint: the integrand is $\int_1^3e^{-xy}\,dy$.
>>> soluzione
**The double one.** $\int_0^\infty\int_1^3e^{-xy}\,dy\,dx$, with a positive integrand: by Tonelli the order can be exchanged.
---
**First in $x$.** $\int_0^\infty e^{-xy}\,dx=\tfrac1y$.
---
**The result.** $\int_1^3\tfrac{dy}y=\ln3=1.099$. Adding a dimension has made easy an integral that no elementary antiderivative solves.
:::

## Did you get it? {#domande}

::: domanda Inner limit after the exchange
$\int_0^2\int_0^{4-2x}f\,dy\,dx$ is rewritten as $\int_0^4\int_0^{?}f\,dx\,dy$. In place of the question mark goes:
( ) $4-2y$ | It is the previous expression with the letter changed, and describes another line.
(x) $2-\tfrac y2$ | We solve $y=4-2x$ for $x$.
( ) $2$ | That would cover the whole rectangle, twice the triangle.
:::

::: domanda Variables allowed in the limits
In $\iint_Df\,dA$ written as $\int\!\int f\,dx\,dy$, the limits of the inner integral may contain:
( ) $x$ | It is the variable being summed over: it cannot appear in its own limits.
(x) $y$ | The horizontal slice changes length as it goes up.
( ) Only numbers. | That happens when the region is a rectangle.
:::

::: domanda Area as a double integral
$\iint_D1\,dA$ with $D$ the disc of radius $3$ is:
( ) $1$ | That would be the average of the function.
( ) $6\pi$ | It is the length of the border.
(x) $9\pi$ | A volume of height $1$ has the same number as the area of the base.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- First the drawing: the curves through which the arrow enters and leaves are the inner limits.
- The outer limits are numbers, the inner ones may depend on the outer variable.
- Reversing the order means describing the same region again.
- The choice of the order can turn an impossible integral into an easy one.
:::

**Before this lesson**: [The double integral and Fubini's theorem](unit:integrali-multipli-1).

**After this lesson**: [Change of variables](unit:integrali-multipli-3).

**Further reading**: M. Bramanti, C. D. Pagani and S. Salsa, *Analisi matematica 2*, the chapter on multiple integrals; W. Rudin, *Real and Complex Analysis*, chapter 8.

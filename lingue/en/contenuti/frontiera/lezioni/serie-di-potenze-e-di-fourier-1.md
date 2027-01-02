---
unit: serie-di-potenze-e-di-fourier-1
titolo: Power series
sottotitolo: A polynomial that goes on without end, and the zone in which it makes sense
volume: Numerantia, galaxy of mathematics
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Logarithm series and Newton's computation
In 1665 Cambridge closed because of the plague and Isaac Newton, twenty-two years old, went back to the country. Among the papers of those months there is a calculation of $\ln1.1$ with more than fifty decimal digits, done by adding $0.1-\tfrac{0.1^2}2+\tfrac{0.1^3}3-\dots$ Every term adds about one digit. With the same method $\ln2$ would need a thousand terms to have three of them, and $\ln3$ would escape altogether. What distinguishes these three cases?
:::

A Taylor polynomial stops at a degree and is slightly wrong. If we let the degree grow without end we obtain a **power series**: for every $x$ it is a numerical series, and so it may or may not converge. Where it converges it defines a function, which can be differentiated, integrated and calculated like a polynomial. This lesson looks for the border of the good zone and shows how much can be done by staying inside it.

## The idea in words {#idea}

::: idea The geometric series, with variable weights
$1+x+x^2+x^3+\dots$ converges to $\tfrac1{1-x}$ when $|x|<1$, because every term is a fixed fraction of the previous one. In any other power series the coefficients change, and the same fact remains true: near the centre the powers crush the coefficients, far away they are overwhelmed by them.
:::

Think of a radio station. Around the transmitter the signal is clear; moving away we reach a circle beyond which only noise is received. The centre of the series is the transmitter and the radius of the good zone is called the **radius of convergence**. There are stations that cover the whole world, like the exponential, and others heard only in one neighbourhood.

The radius is a property of the function as well as of the formula. $\tfrac1{1-x}$ blows up at $1$, and no series with centre at $0$ can get past that point: the radius is the distance to the first breakdown. Moving the centre to $-2$ the breakdown is $3$ away, and the radius becomes $3$.

The analogy has two limits.

- A radio fades little by little. A power series has a sharp border: inside it converges, outside it diverges.
- Exactly on the border, at the two points whose distance equals the radius, anything can happen, and it must be checked case by case.

## The guided experiment {#esperimento}

::: previsione Series used outside the radius of convergence
We approximate $\ln3=1.0986$ by putting $x=2$ in $x-\tfrac{x^2}2+\tfrac{x^3}3-\dots$ What happens as terms are added?
( ) the estimate always improves, although slowly
( ) it stops near a wrong value
(x) it swings farther and farther away
>>> esito
The terms are $\tfrac{2^n}n$ with alternating sign: $2$, $2$, $2.7$, $4$, $6.4$, $10.7$… They grow, and the sums bounce higher and lower: $2$; $0$; $2.7$; $-1.3$; $5.1$; $-5.6$. Beyond the radius every extra term makes things worse.
:::

::: laboratorio funzioni
{"vista":"taylor","f":"ln(1+x)","x":[-0.95,2.5],"y":[-3,3],"c":0,"grado":4,"punto":0.5,"scelte":[{"nome":"ln(1 + x)","f":"ln(1+x)","x":[-0.95,2.5],"y":[-3,3],"c":0,"grado":4,"punto":0.5},{"nome":"1/(1 − x)","f":"1/(1-x)","x":[-2.5,0.9],"y":[-2,6],"c":0,"grado":4,"punto":-0.5},{"nome":"1/(1 − x), centre −1","f":"1/(1-x)","x":[-3.5,0.9],"y":[-2,6],"c":-1,"grado":4,"punto":-2},{"nome":"eˣ","f":"exp(x)","x":[-4,3],"y":[-3,12],"c":0,"grado":4,"punto":-2}]}
---
Raise the degree and watch where the polynomial leaves the curve. For the logarithm the parting stops around $x=1$. Then compare $\tfrac1{1-x}$ with the two centres: by how much does the good zone widen on moving to $-1$?
:::

With centre $0$ the good zone of $\tfrac1{1-x}$ is $(-1,1)$, with centre $-1$ it is $(-3,1)$: the right edge stays still at the breakdown, the left one moves away. The exponential has no breakdowns and the polynomials keep chasing it, one degree after another, at any distance.

## The formalism {#formalismo}

::: definizione Power series
A **power series** with centre $c$ is $\sum_{n=0}^\infty a_n(x-c)^n$. Its **radius of convergence** $R$ is the number, possibly $0$ or infinite, for which the series converges when $|x-c|<R$ and diverges when $|x-c|>R$.
:::

::: lettura Inside and outside the radius
{"w":412,"h":250,"items":[{"t":"rect","p":[54,16,236,226],"c":"body","parte":"r"},{"t":"line","p":[12.7,150,402.1,150],"c":"muted","w":1.4},{"t":"line","p":[290,17.4,290,241.0],"c":"force2","w":2,"dash":true,"parte":"r"},{"t":"line","p":[54,17.4,54,241.0],"c":"force2","w":2,"dash":true,"parte":"r"},{"t":"poly","pts":[[68.2,227.7],[71.9,223.5],[75.6,219.3],[79.3,215.4],[82.9,211.5],[86.6,207.8],[90.3,204.2],[94.0,200.7],[97.7,197.3],[101.4,194.1],[105.1,191.0],[108.8,187.9],[112.5,185.0],[116.2,182.2],[119.9,179.5],[123.6,176.9],[127.3,174.4],[131.0,171.9],[134.7,169.6],[138.4,167.3],[142.1,165.1],[145.8,163.0],[149.5,161.0],[153.2,159.0],[156.9,157.1],[160.6,155.3],[164.3,153.5],[168.0,151.8],[171.7,150.1],[175.4,148.5],[179.1,147.0],[182.8,145.5],[186.5,144.0],[190.2,142.5],[193.9,141.1],[197.6,139.8],[201.3,138.4],[205.0,137.1],[208.7,135.8],[212.4,134.6],[216.1,133.3],[219.8,132.1],[223.4,130.8],[227.1,129.6],[230.8,128.4],[234.5,127.2],[238.2,125.9],[241.9,124.7],[245.6,123.5],[249.3,122.2],[253.0,120.9],[256.7,119.7],[260.4,118.3],[264.1,117.0],[267.8,115.6],[271.5,114.2],[275.2,112.8],[278.9,111.3],[282.6,109.8],[286.3,108.3],[290.0,106.7]],"c":"force3","w":2,"parte":"r"},{"t":"poly","pts":[[290.0,106.7],[291.1,106.2],[292.3,105.7],[293.4,105.1],[294.6,104.6],[295.7,104.1],[296.8,103.6],[298.0,103.0],[299.1,102.5],[300.3,101.9],[301.4,101.4],[302.5,100.8],[303.7,100.3],[304.8,99.7],[306.0,99.1],[307.1,98.5],[308.3,97.9],[309.4,97.3],[310.5,96.7],[311.7,96.1],[312.8,95.5],[314.0,94.9],[315.1,94.3],[316.2,93.6],[317.4,93.0],[318.5,92.3],[319.7,91.7],[320.8,91.0],[321.9,90.3],[323.1,89.7],[324.2,89.0],[325.4,88.3],[326.5,87.6],[327.6,86.9],[328.8,86.2],[329.9,85.4],[331.1,84.7],[332.2,83.9],[333.3,83.2],[334.5,82.4],[335.6,81.7],[336.8,80.9],[337.9,80.1],[339.0,79.3],[340.2,78.5],[341.3,77.7],[342.5,76.9],[343.6,76.0],[344.8,75.2],[345.9,74.4],[347.0,73.5],[348.2,72.6],[349.3,71.8],[350.5,70.9],[351.6,70.0],[352.7,69.1],[353.9,68.1],[355.0,67.2],[356.2,66.3],[357.3,65.3],[358.4,64.4]],"c":"force3","w":2.6,"parte":"o"},{"t":"text","p":[363.4,69.4],"s":"n = 3","size":14,"c":"force3","a":"start","parte":"o"},{"t":"poly","pts":[[68.2,235.5],[71.9,230.2],[75.6,225.1],[79.3,220.3],[82.9,215.7],[86.6,211.3],[90.3,207.2],[94.0,203.2],[97.7,199.4],[101.4,195.8],[105.1,192.3],[108.8,189.0],[112.5,185.9],[116.2,182.9],[119.9,180.0],[123.6,177.3],[127.3,174.6],[131.0,172.1],[134.7,169.7],[138.4,167.4],[142.1,165.2],[145.8,163.0],[149.5,161.0],[153.2,159.0],[156.9,157.1],[160.6,155.3],[164.3,153.5],[168.0,151.8],[171.7,150.1],[175.4,148.5],[179.1,147.0],[182.8,145.5],[186.5,144.0],[190.2,142.6],[193.9,141.2],[197.6,139.8],[201.3,138.5],[205.0,137.2],[208.7,136.0],[212.4,134.7],[216.1,133.6],[219.8,132.4],[223.4,131.3],[227.1,130.2],[230.8,129.2],[234.5,128.2],[238.2,127.2],[241.9,126.3],[245.6,125.4],[249.3,124.6],[253.0,123.8],[256.7,123.1],[260.4,122.4],[264.1,121.8],[267.8,121.3],[271.5,120.8],[275.2,120.4],[278.9,120.1],[282.6,119.9],[286.3,119.7],[290.0,119.7]],"c":"force4","w":2,"parte":"r"},{"t":"poly","pts":[[290.0,119.7],[291.1,119.7],[292.3,119.7],[293.4,119.7],[294.6,119.7],[295.7,119.8],[296.8,119.8],[298.0,119.9],[299.1,120.0],[300.3,120.1],[301.4,120.2],[302.5,120.3],[303.7,120.4],[304.8,120.6],[306.0,120.7],[307.1,120.9],[308.3,121.0],[309.4,121.2],[310.5,121.4],[311.7,121.7],[312.8,121.9],[314.0,122.1],[315.1,122.4],[316.2,122.6],[317.4,122.9],[318.5,123.2],[319.7,123.6],[320.8,123.9],[321.9,124.2],[323.1,124.6],[324.2,125.0],[325.4,125.4],[326.5,125.8],[327.6,126.2],[328.8,126.7],[329.9,127.1],[331.1,127.6],[332.2,128.1],[333.3,128.6],[334.5,129.2],[335.6,129.7],[336.8,130.3],[337.9,130.9],[339.0,131.5],[340.2,132.2],[341.3,132.8],[342.5,133.5],[343.6,134.2],[344.8,134.9],[345.9,135.7],[347.0,136.4],[348.2,137.2],[349.3,138.0],[350.5,138.9],[351.6,139.7],[352.7,140.6],[353.9,141.5],[355.0,142.5],[356.2,143.4],[357.3,144.4],[358.4,145.4]],"c":"force4","w":2.6,"parte":"o"},{"t":"text","p":[363.4,150.4],"s":"n = 4","size":14,"c":"force4","a":"start","parte":"o"},{"t":"poly","pts":[[68.2,252.2],[71.9,243.4],[75.6,235.6],[79.3,228.5],[82.9,222.0],[86.6,216.2],[90.3,210.9],[94.0,206.0],[97.7,201.5],[101.4,197.3],[105.1,193.4],[108.8,189.8],[112.5,186.5],[116.2,183.3],[119.9,180.3],[123.6,177.4],[127.3,174.7],[131.0,172.2],[134.7,169.7],[138.4,167.4],[142.1,165.2],[145.8,163.1],[149.5,161.0],[153.2,159.0],[156.9,157.1],[160.6,155.3],[164.3,153.5],[168.0,151.8],[171.7,150.1],[175.4,148.5],[179.1,147.0],[182.8,145.5],[186.5,144.0],[190.2,142.6],[193.9,141.2],[197.6,139.8],[201.3,138.5],[205.0,137.2],[208.7,135.9],[212.4,134.7],[216.1,133.5],[219.8,132.3],[223.4,131.2],[227.1,130.1],[230.8,129.0],[234.5,127.9],[238.2,126.8],[241.9,125.8],[245.6,124.8],[249.3,123.7],[253.0,122.7],[256.7,121.7],[260.4,120.7],[264.1,119.7],[267.8,118.7],[271.5,117.7],[275.2,116.6],[278.9,115.4],[282.6,114.1],[286.3,112.8],[290.0,111.2]],"c":"force","w":2,"parte":"r"},{"t":"poly","pts":[[290.0,111.2],[290.8,110.9],[291.6,110.5],[292.4,110.1],[293.2,109.7],[294.0,109.3],[294.8,108.9],[295.6,108.5],[296.5,108.0],[297.3,107.6],[298.1,107.1],[298.9,106.6],[299.7,106.1],[300.5,105.6],[301.3,105.0],[302.1,104.5],[302.9,103.9],[303.7,103.3],[304.5,102.6],[305.3,102.0],[306.1,101.3],[306.9,100.6],[307.7,99.9],[308.5,99.1],[309.4,98.3],[310.2,97.5],[311.0,96.6],[311.8,95.7],[312.6,94.8],[313.4,93.8],[314.2,92.8],[315.0,91.8],[315.8,90.7],[316.6,89.6],[317.4,88.4],[318.2,87.2],[319.0,85.9],[319.8,84.5],[320.6,83.2],[321.4,81.7],[322.3,80.2],[323.1,78.7],[323.9,77.0],[324.7,75.3],[325.5,73.6],[326.3,71.7],[327.1,69.8],[327.9,67.8],[328.7,65.8],[329.5,63.6],[330.3,61.4],[331.1,59.0],[331.9,56.6],[332.7,54.1],[333.5,51.4],[334.3,48.7],[335.2,45.8],[336.0,42.9],[336.8,39.8],[337.6,36.6],[338.4,33.3]],"c":"force","w":2.6,"parte":"o"},{"t":"text","p":[343.4,49.3],"s":"n = 9","size":14,"c":"force","a":"start","parte":"o"},{"t":"poly","pts":[[74.1,242.1],[79.4,229.8],[84.8,219.8],[90.2,211.5],[95.5,204.3],[100.9,198.0],[106.3,192.3],[111.6,187.3],[117.0,182.6],[122.4,178.4],[127.8,174.4],[133.1,170.8],[138.5,167.4],[143.9,164.2],[149.2,161.2],[154.6,158.3],[160.0,155.6],[165.3,153.0],[170.7,150.6],[176.1,148.2],[181.4,146.0],[186.8,143.9],[192.2,141.8],[197.5,139.8],[202.9,137.9],[208.3,136.1],[213.7,134.3],[219.0,132.6],[224.4,130.9],[229.8,129.3],[235.1,127.7],[240.5,126.2],[245.9,124.7],[251.2,123.3],[256.6,121.9],[262.0,120.5],[267.3,119.2],[272.7,117.9],[278.1,116.7],[283.5,115.4],[288.8,114.2],[294.2,113.0],[299.6,111.9],[304.9,110.8],[310.3,109.7],[315.7,108.6],[321.0,107.5],[326.4,106.5],[331.8,105.5],[337.1,104.5],[342.5,103.5],[347.9,102.6],[353.2,101.6],[358.6,100.7],[364.0,99.8],[369.4,98.9],[374.7,98.0],[380.1,97.1],[385.5,96.3],[390.8,95.5],[396.2,94.6]],"c":"ax","w":3.2},{"t":"circle","p":[172,150,5.5],"c":"accent","parte":"c"},{"t":"text","p":[159,170],"s":"0","size":16,"c":"accent","parte":"c"},{"t":"text","p":[302,170],"s":"1","size":16,"c":"force2","parte":"r"},{"t":"text","p":[37,170],"s":"−1","size":16,"c":"force2","parte":"r"},{"t":"text","p":[172,40.8],"s":"converges","size":15,"c":"force2","parte":"r"},{"t":"text","p":[349.0,233.2],"s":"diverges","size":15,"c":"force","parte":"o"}]}
---
$$\ln(1+x)=\sum_{n=1}^\infty\frac{(-1)^{n+1}}n\,(x-\parte{c}{0})^n\qquad\parte{r}{|x|<1}\qquad\parte{o}{|x|>1}$$

[c] $0$ : the centre: there all the polynomials coincide with the function
[r] $|x|<1$ : the good zone: every extra degree brings them closer
[o] $|x|>1$ : outside: every extra degree drives them away
:::

Almost all useful series descend from three.

| Function | Series | Radius |
|---|---|---|
| $\tfrac1{1-x}$ | $1+x+x^2+x^3+\dots$ | $1$ |
| $e^x$ | $1+x+\tfrac{x^2}{2!}+\tfrac{x^3}{3!}+\dots$ | infinite |
| $(1+x)^\alpha$ | $1+\alpha x+\tfrac{\alpha(\alpha-1)}{2!}x^2+\dots$ | $1$, if $\alpha$ is not a positive integer |

From the three we obtain the others with operations allowed inside the radius.

::: legge Term-by-term differentiation and integration
If $f(x)=\sum a_nx^n$ has radius $R$, inside the radius $f$ is differentiable and

$$f'(x)=\sum_{n\ge1}n\,a_nx^{n-1},\qquad\int_0^xf(t)\,dt=\sum_{n\ge0}\frac{a_n}{n+1}x^{n+1}.$$

The two new series have the same radius $R$.
:::

Examples of descent. Putting $-x$ in place of $x$ in the first and integrating we have $\ln(1+x)$. Putting $-x^2$ and integrating we have

$$\arctan x=x-\frac{x^3}3+\frac{x^5}5-\frac{x^7}7+\dots$$

Differentiating $\tfrac1{1-x}$ we have $\tfrac1{(1-x)^2}=1+2x+3x^2+\dots$ No successive derivative was calculated at the centre: series are built from pieces, like the polynomials of the earlier station.

The series can also be read as a definition. For a function without a name, such as the area under $e^{-x^2}$, the series $x-\tfrac{x^3}3+\tfrac{x^5}{10}-\tfrac{x^7}{42}+\dots$ is its complete record: with it we calculate the value at every point, derive the properties, write the program. Many functions of mathematical physics were born this way, as solutions of an equation written in powers.

::: approfondimento Generating functions
A power series can also serve as a cupboard: the coefficients are the drawers and $x$ is only a label that keeps them in order. Put the Fibonacci numbers, $0,1,1,2,3,5,8,\dots$, as coefficients of $F(x)=x+x^2+2x^3+3x^4+5x^5+\dots$ The rule “each is the sum of the two before it” becomes $F(x)=x+xF(x)+x^2F(x)$, and hence $F(x)=\tfrac x{1-x-x^2}$. The infinity of rabbits fits in a fraction. Putting $x=\tfrac1{10}$ we read $\tfrac{10}{89}=0.1123595\dots$: the first digits are $1,1,2,3,5$, then the carries scramble the row. The radius of this series is $0.618$, the inverse of the golden ratio, because the ratio between a number and the previous one tends to $1.618$. These series, called generating functions, count trees, words and roads in the lessons on discrete mathematics.
:::

## The proofs {#dimostrazione}

**The logarithm, border included.** The finite geometric sum gives, for every $t\neq-1$,

$$\frac1{1+t}=1-t+t^2-\dots+(-1)^{n-1}t^{n-1}+\frac{(-1)^nt^n}{1+t}.$$

Integrating between $0$ and $x$, with $0\le x\le1$, we obtain $\ln(1+x)=x-\tfrac{x^2}2+\dots+(-1)^{n-1}\tfrac{x^n}n+r_n$, where

$$|r_n|=\int_0^x\frac{t^n}{1+t}\,dt\le\int_0^xt^n\,dt=\frac{x^{n+1}}{n+1}.$$

The remainder tends to zero for every $x$ between $0$ and $1$, ends included. In particular $\ln2=1-\tfrac12+\tfrac13-\tfrac14+\dots$, with an error of the order of $\tfrac1n$: this is why it is so slow. For $x=0.1$ the error is below $\tfrac{10^{-n-1}}{n+1}$, and we gain more than one digit at every step. $\square$

## Worked examples {#esempi}

::: esempio Machin's formula for $\pi$
The arctangent series at $x=1$ gives $\tfrac\pi4=1-\tfrac13+\tfrac15-\dots$, extremely slow. John Machin in 1706 used $\tfrac\pi4=4\arctan\tfrac15-\arctan\tfrac1{239}$. How well does it pay?

**The two pieces.** Five terms for $\tfrac15$, two for $\tfrac1{239}$: the arguments are small and the powers collapse.

**The result.** $3.14159268$, with error $3\cdot10^{-8}$. The series at $x=1$ with seven terms is wrong already at the first decimal.

**The lesson.** The same function, calculated closer to the centre, costs millions of times less. Machin obtained a hundred decimals with a pen.
:::

::: esempio Integral of $\tfrac{\sin x}{x}$
Calculate $\int_0^1\tfrac{\sin x}x\,dx$.

**The series.** $\tfrac{\sin x}x=1-\tfrac{x^2}{3!}+\tfrac{x^4}{5!}-\tfrac{x^6}{7!}+\dots$, valid everywhere.

**The integral.** $1-\tfrac1{3\cdot3!}+\tfrac1{5\cdot5!}-\tfrac1{7\cdot7!}=1-\tfrac1{18}+\tfrac1{600}-\tfrac1{35280}=0.946083$.

**The error.** The series has alternating signs and decreasing terms: the error is smaller than the first omitted term, $\tfrac1{9\cdot9!}=3\cdot10^{-7}$.
:::

::: esempio Series of the relativistic energy
In relativity the energy of a mass $m$ with speed $v$ is $E=\tfrac{mc^2}{\sqrt{1-v^2/c^2}}$. What remains at ordinary speeds?

**The series.** The binomial with $\alpha=-\tfrac12$ gives $(1-u)^{-1/2}=1+\tfrac u2+\tfrac38u^2+\dots$, for $|u|<1$. Here $u=\tfrac{v^2}{c^2}$, and the radius $1$ says that the formula holds for every speed below that of light.

**The terms.** $E=mc^2+\tfrac12mv^2+\tfrac38\tfrac{mv^4}{c^2}+\dots$ The first is the rest energy, the second the kinetic energy of classical physics, the third the first correction.

**How much it weighs.** The third divided by the second is $\tfrac34\tfrac{v^2}{c^2}$. For a satellite at $7.7$ km/s it is $5\cdot10^{-10}$; for an electron at one tenth of the speed of light, $0.75\%$, and it is already measurable.
:::

The program redoes Newton's calculation with fifty digits, counting the terms, and then tries with $x=0.9$.

```python Newton's logarithm
from decimal import Decimal as D, getcontext

getcontext().prec = 60

def logarithm(x):
    total, power, n = D(0), D(1), 0
    while True:
        n += 1
        power *= x
        term = power / n
        if term < D(10) ** -51:
            return total, n - 1
        total += term if n % 2 else -term

for x in ("0.1", "0.9"):
    value, count = logarithm(D(x))
    print(f"ln(1 + {x}) with {count} terms:")
    print(" ", str(value)[:52])
>>> uscita
ln(1 + 0.1) with 49 terms:
  0.09531017980432486004395212328076509222060536530864
ln(1 + 0.9) with 1048 terms:
  0.64185388617239477599103597720348932963627777267035
```

About fifty terms near the centre, more than a thousand near the border, for the same fifty digits.

## Common mistakes {#errori}

::: errore Sum assigned to a divergent series
With $x=2$ in $1+x+x^2+\dots=\tfrac1{1-x}$ we would read $1+2+4+8+\dots=-1$. The fraction makes sense at $2$, the series does not: the equality holds where the series holds.
:::

::: errore Radius not updated after a substitution
In $\tfrac1{1-3x}=\sum3^nx^n$ the condition is $|3x|<1$, so the radius is $\tfrac13$. When substituting, the inequality is transformed too.
:::

::: errore Series believed useless outside the radius
The point can almost always be brought back inside. For $\ln3$ we write $\ln3=-\ln\tfrac13=-2\ln\tfrac1{\sqrt3}$, or use $\ln\tfrac{1+y}{1-y}$ with $y=\tfrac12$, which converges well.
:::

## Exercises {#esercizi}

::: esercizio Series obtained by substitution [base]
Write the first four terms and the radius of $\tfrac1{1+3x}$, $e^{-2x}$, $\tfrac x{1-x^2}$.
>>> soluzione
**The first.** $1-3x+9x^2-27x^3$, with $R=\tfrac13$.
---
**The second.** $1-2x+2x^2-\tfrac43x^3$, with infinite radius.
---
**The third.** $x+x^3+x^5+x^7$, with $R=1$.
:::

::: esercizio Number of terms for a given accuracy [base]
How many terms of $x-\tfrac{x^2}2+\tfrac{x^3}3-\dots$ are enough for $\ln1.2$ with error below $10^{-5}$?
>>> soluzione
**The ceiling.** $\tfrac{0.2^{n+1}}{n+1}$: for $n=5$ it is $1.1\cdot10^{-5}$, for $n=6$ it is $1.8\cdot10^{-6}$.
---
**The result.** Six terms guarantee the precision: $0.182320$, against $0.182322$.
:::

::: esercizio Differentiation of the geometric series [medio]
Differentiate the geometric series to find $\sum_{n\ge1}n\,x^n$, then calculate $\tfrac12+\tfrac24+\tfrac38+\tfrac4{16}+\dots$
>>> soluzione
**The derivative.** $\sum n\,x^{n-1}=\tfrac1{(1-x)^2}$.
---
**The required series.** Multiply by $x$: $\sum n\,x^n=\tfrac x{(1-x)^2}$, for $|x|<1$.
---
**The value.** At $\tfrac12$: $\tfrac{1/2}{1/4}=2$. It is the mean number of tosses to see the first head.
:::

::: esercizio Accelerated series for logarithms [medio]
Subtract the series of $\ln(1+y)$ and $\ln(1-y)$ and use the result to estimate $\ln2$ with three terms.
>>> soluzione
**The subtraction.** $\ln\tfrac{1+y}{1-y}=2\left(y+\tfrac{y^3}3+\tfrac{y^5}5+\dots\right)$: the even powers vanish.
---
**The point.** $\tfrac{1+y}{1-y}=2$ for $y=\tfrac13$, well inside the radius.
---
**The estimate.** $2\left(\tfrac13+\tfrac1{81}+\tfrac1{1215}\right)=0.69300$, against $0.69315$. The original series with three terms gave $0.833$.
:::

::: esercizio Binet's formula [avanzato]
Start from $F(x)=\tfrac x{1-x-x^2}$ and, with partial fractions, find a direct formula for the Fibonacci number $F_n$.
>>> soluzione
**The factors.** $1-x-x^2=(1-\varphi x)(1-\psi x)$ with $\varphi=\tfrac{1+\sqrt5}2$ and $\psi=\tfrac{1-\sqrt5}2$.
---
**The fractions.** $F(x)=\tfrac1{\sqrt5}\left(\tfrac1{1-\varphi x}-\tfrac1{1-\psi x}\right)$: over a common denominator the numerator is $\tfrac{(\varphi-\psi)x}{\sqrt5}=x$.
---
**The coefficients.** Two geometric series: $F_n=\tfrac{\varphi^n-\psi^n}{\sqrt5}$. For $n=10$ it gives $55$. Since $|\psi|<1$, $F_n$ is the integer closest to $\tfrac{\varphi^n}{\sqrt5}$.
:::

## Did you get it? {#domande}

::: domanda Convergence from a known point
A power series with centre $2$ converges at $x=5$. What do we know about $x=0$?
(x) It converges there too. | $5$ is $3$ away from the centre, so $R\ge3$, and $0$ is $2$ away.
( ) It diverges, because $0$ is on the other side. | What counts is the distance from the centre, the same in both directions.
( ) Nothing certain. | That would be true for $x=-1$, which is exactly at distance $3$.
:::

::: domanda Radius of $\tfrac1{5-x}$
With centre at $0$, the series of $\tfrac1{5-x}$ has radius:
( ) $1$ | That is the radius of the geometric series in $x$; here the small quantity is $\tfrac x5$.
(x) $5$ | $\tfrac1{5-x}=\tfrac15\cdot\tfrac1{1-x/5}$, and the breakdown is at $5$.
( ) infinite | The function blows up at $5$, and a series converging there would be finite.
:::

::: domanda Term-by-term operations
Inside the radius of convergence a power series can be differentiated term by term. The radius of the differentiated series:
( ) Shrinks, because the factors $n$ appear. | $n$ grows too slowly to counter a power.
(x) Stays the same. | The series can be differentiated as many times as we like.
( ) Doubles. | The breakdown of the function stays where it was, and the border with it.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- A power series converges within a radius around the centre and diverges beyond it.
- The radius reaches up to the first breakdown of the function.
- Inside the radius we differentiate and integrate as with a polynomial.
- The closer the point is to the centre, the fewer terms are needed.
:::

**Before this lesson**: [The Lagrange remainder](unit:formula-di-taylor-2).

**After this lesson**: [The radius of convergence](unit:serie-di-potenze-e-di-fourier-2).

**Further reading**: E. Hairer and G. Wanner, *Analysis by Its History*, chapter I; H. S. Wilf, *generatingfunctionology*.

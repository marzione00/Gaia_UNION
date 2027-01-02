---
unit: limiti-e-continuita-2
titolo: Epsilon, delta and continuity
sottotitolo: The definition of limit for functions, its link with sequences, and the continuity that holds everywhere in the same way
volume: Numerantia, galaxy of mathematics
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Machining tolerance
A square panel must have an area of $4$ square metres, with a maximum error of $0.1$. How precisely must the side be cut? And if the area were $100$, with the same tolerance?
:::

The customer speaks of area, the carpenter adjusts length. We need a way to translate a tolerance on the result into a tolerance on the datum. For the panel of four metres two and a half centimetres are enough, for that of a hundred half a centimetre is needed. This translation is the definition of limit, and it is also the job of those who design instruments: deciding how accurate the input must be for the output to be acceptable.

## The idea in words {#idea}

::: idea One tolerance on the way out, one on the way in
Someone chooses how wrong the output may be: $\varepsilon$. We answer with how wrong the input may be: $\delta$. If for every request, even an extremely severe one, there is a positive answer, that is the limit. The function is continuous when small variations of the input produce only small variations of the output.
:::

Think of the shower tap. For a temperature within one degree it must be set within a few millimetres. If for an imperceptible movement the water went from freezing to boiling, the tap would have a discontinuity, and no precision of the hand would be enough.

The analogy has two limits.

- The hand has a least precision. The definition accepts any positive $\delta$, even a billionth of a billionth.
- The tap moves both ways. At the ends of the domain a function is looked at from one side only.

## The guided experiment {#esperimento}

::: previsione Dependence of $\delta$ on the point
For $f(x)=x^2$ and $\varepsilon=0.1$, around $x=2$ the best answer is $\delta\approx0.025$. Around $x=10$ it will be:
( ) The same.
(x) About five times smaller.
( ) About five times larger.
( ) Zero.
>>> esito
At $x=10$ the parabola is five times steeper, so the same error on the way in produces one five times larger on the way out: $\delta\approx0.005$. The answer depends on $\varepsilon$ and also on the point. When we can choose a $\delta$ that works at all points together, the continuity is called uniform.
:::

::: laboratorio funzioni
{"vista":"limite","f":"x^2","x":[0,4],"y":[0,9],"c":2,"L":4,"eps":1,"scelte":[{"nome":"x² at 2","f":"x^2","x":[0,4],"y":[0,9],"c":2,"L":4,"eps":1},{"nome":"1/x at 0.5","f":"1/x","x":[0.05,1.5],"y":[0,6],"c":0.5,"L":2,"eps":1},{"nome":"√x at 0, from the right","f":"sqrt(x)","x":[-0.2,2],"y":[-0.5,1.6],"c":0,"L":0,"eps":0.5,"lato":1}]}
---
Bring $\varepsilon$ to $0.1$ and read the $\delta$ found. Then change the proposed limit, for example $4.2$: for which $\varepsilon$ does the proposal still seem good? In the second function compare how wide the zone is on the left and on the right of the point.
:::

With the wrong limit $4.2$ a tolerance of $0.5$ is still respected; below $0.2$ every $\delta$ fails. A false limit passes the coarse tests and falls on the fine ones, and it is the reason why the definition says “for every $\varepsilon$”. In the second the curve is steeper on the left: the good $\delta$ must satisfy the worse side.

## The formalism {#formalismo}

::: definizione Limit of a function
$\lim_{x\to c}f(x)=L$ if for every $\varepsilon>0$ there is $\delta>0$ such that $0<|x-c|<\delta$ implies $|f(x)-L|<\varepsilon$, for every $x$ in the domain.
:::

::: lettura Two strips and a crossing
{"w":412,"h":240,"items":[{"t":"poly","pts":[[44,151.2],[396,151.2],[396,105.2],[44,105.2]],"close":true,"fill":true,"c":"body"},{"t":"line","p":[44,151.2,396,151.2],"c":"force2","w":1.8,"parte":"e"},{"t":"line","p":[44,105.2,396,105.2],"c":"force2","w":1.8,"parte":"e"},{"t":"line","p":[173.6,87.2,173.6,212],"c":"force","w":1.8,"parte":"d"},{"t":"line","p":[215.2,87.2,215.2,212],"c":"force","w":1.8,"parte":"d"},{"t":"line","p":[44,212,396,212],"c":"muted","w":1.4},{"t":"poly","pts":[[58.0,210.0],[64.2,208.9],[70.4,207.5],[76.6,205.9],[82.8,204.1],[89.0,202.0],[95.2,199.6],[101.4,197.0],[107.6,194.1],[113.8,191.0],[120.0,187.7],[126.2,184.1],[132.4,180.3],[138.6,176.2],[144.8,171.8],[151.0,167.2],[157.2,162.4],[163.4,157.3],[169.6,152.0],[175.8,146.4],[182.0,140.6],[188.2,134.5],[194.4,128.2],[200.6,121.6],[206.8,114.8],[213.0,107.7],[219.2,100.4],[225.4,92.8],[231.6,85.0],[237.8,77.0],[244.0,68.7],[250.2,60.1],[256.4,51.3],[262.6,42.2],[268.8,32.9],[275.0,23.4],[281.2,13.6],[287.4,3.6]],"c":"ax","w":2.8},{"t":"line","p":[44,128.2,194.4,128.2],"c":"force3","w":1.8,"dash":true,"parte":"l"},{"t":"line","p":[194.4,128.2,194.4,212],"c":"accent","w":1.8,"dash":true,"parte":"c"},{"t":"circle","p":[194.4,128.2,5.5],"c":"ax","vuoto":true},{"t":"text","p":[36,134.2],"s":"L","size":17,"i":true,"c":"force3","a":"end","parte":"l"},{"t":"text","p":[194.4,232],"s":"c","size":17,"i":true,"c":"accent","parte":"c"},{"t":"arrow","p":[384,128.2,384,106.2],"c":"force2","w":2,"parte":"e"},{"t":"text","p":[374,121.7],"s":"ε","size":17,"i":true,"c":"force2","a":"end","parte":"e"},{"t":"arrow","p":[194.4,198,214.2,198],"c":"force","w":2,"parte":"d"},{"t":"text","p":[222.2,202],"s":"δ","size":17,"i":true,"c":"force","a":"start","parte":"d"}]}
---
$$0<|x-\parte{c}{c}|<\parte{d}{\delta}\;\;\Longrightarrow\;\;|f(x)-\parte{l}{L}|<\parte{e}{\varepsilon}$$

[e] $\varepsilon$ : the tolerance on the output, chosen first
[d] $\delta$ : the tolerance on the input, found in answer
[c] $c$ : the point, excluded from the test: $0<|x-c|$
[l] $L$ : the height at which the values aim
:::

For continuity at $c$ we set $L=f(c)$ and the point may come back in: for every $\varepsilon$ there is $\delta$ such that $|x-c|<\delta$ implies $|f(x)-f(c)|<\varepsilon$.

::: legge Sequential characterisation
$\lim_{x\to c}f(x)=L$ if and only if $f(x_n)\to L$ for **every** sequence $x_n\to c$ with $x_n\neq c$.
:::

The bridge has two uses. In one direction it carries over to functions all the rules already proved: limits of sums, products, quotients, the squeeze theorem. In the other it unmasks limits that do not exist: two sequences leading to different values are enough.

| Notion | The order of the choices |
|---|---|
| continuous at $c$ | given $\varepsilon$ and $c$, we find $\delta$ |
| uniformly continuous | given $\varepsilon$, we find a $\delta$ that works for all $c$ |
| Lipschitz | $|f(x)-f(y)|\le K|x-y|$: $\delta=\tfrac\varepsilon K$ is enough |

The Lipschitz constant is the most useful form in practice, because it gives a number at once: if a function has slope at most $K$ in absolute value, an error $\delta$ on the way in becomes at most $K\delta$ on the way out. The sine has $K=1$, the function $\max(0,x)$ of neural networks has $K=1$, multiplication by $5$ has $K=5$. When the slope grows without bound, as for $x^2$ or for $\tfrac1x$ near zero, a single constant for all points is missing, and the calculation must be done zone by zone.

::: legge Heine-Cantor theorem
A function continuous on a closed and bounded interval is uniformly continuous.
:::

The function $\tfrac1x$ on $(0,1]$ shows that the assumptions are needed: approaching zero the curve becomes ever steeper, and no $\delta$ works for all points.

::: approfondimento Adversarial examples and continuity
A neural network that recognises images is a continuous function: changing the pixels very slightly, the output probabilities change little. And yet in 2013 it was discovered that changes invisible to the eye can be added to a photograph so as to move an image from one class to another. Continuity is safe, and the problem lies in the constant. If $K$ is enormous, a tiny variation of the input is enough to move the output a great deal. With thousands of pixels, each retouched by a whisker in the right direction, the effects add up. Part of the research on the safety of artificial intelligence tries to build networks with small $K$ and to certify it: the sentence “there is a $\delta$” becomes “here is the $\delta$”.
:::

## The proofs {#dimostrazione}

**The bridge, first direction.** If the limit is $L$ and $x_n\to c$, given $\varepsilon$ we take the corresponding $\delta$. From some $N$ on $|x_n-c|<\delta$, hence $|f(x_n)-L|<\varepsilon$. $\square$

**The bridge, second direction.** If the limit were different from $L$, for some $\varepsilon$ every $\delta=\tfrac1n$ would have a point $x_n$ with $0<|x_n-c|<\tfrac1n$ and $|f(x_n)-L|\ge\varepsilon$. That sequence tends to $c$, and the values stay far from $L$. $\square$

**Composition.** Let $g$ be continuous at $c$ and $f$ continuous at $g(c)$. Given $\varepsilon$, the continuity of $f$ gives a tolerance $\eta$ on the input of $f$. That $\eta$ is the tolerance on the output of $g$, and the continuity of $g$ gives $\delta$. $\square$

## Worked examples {#esempi}

::: esempio Choice of $\delta$ for $f(x)=x^2$
Find $\delta$ for $f(x)=x^2$ at $c=2$, for any $\varepsilon$.

**Factor.** $|x^2-4|=|x-2|\,|x+2|$.

**Control the second factor.** If meanwhile we ask $|x-2|<1$, then $x+2<5$.

**Choose.** $5|x-2|<\varepsilon$ is enough, hence $\delta=\min\left(1,\tfrac\varepsilon5\right)$. For $\varepsilon=0.1$ it gives $0.02$, slightly less than the best possible, $0.0248$: for the definition it is perfectly fine.
:::

::: esempio Proof that a limit does not exist
Prove that $\sin\tfrac1x$ has no limit at $0$.

**First sequence.** $x_n=\tfrac1{2\pi n}\to0$, and $\sin(2\pi n)=0$.

**Second sequence.** $y_n=\tfrac1{2\pi n+\pi/2}\to0$, and $\sin\left(2\pi n+\tfrac\pi2\right)=1$.

**The verdict.** Two roads, two values: by the bridge the limit is missing.
:::

::: esempio Precision of a distance sensor
A sensor measures a voltage $v$ and calculates the distance as $d=\tfrac{60}v$ centimetres. The voltage has an error of $0.01$ volts. How wrong is the distance at $v=2$ and at $v=0.3$?

**The difference.** $\left|\tfrac{60}v-\tfrac{60}w\right|=\dfrac{60\,|v-w|}{vw}$.

**Near and far.** With $v=2$: about $\tfrac{0.6}4=0.15$ cm. With $v=0.3$: about $\tfrac{0.6}{0.09}\approx6.7$ cm.

**The reading.** The same error on the way in weighs forty times more: the function is continuous, and its continuity worsens near zero.
:::

The program looks by trial for the largest $\delta$ that respects a tolerance.

```python Finding delta
def delta(f, c, L, eps, radius=1.0):
    good = lambda d: all(abs(f(c + s * d * k / 200) - L) < eps
                         for s in (-1, 1) for k in range(1, 201))
    low, high = 0.0, radius
    for _ in range(50):
        m = (low + high) / 2
        if good(m):
            low = m
        else:
            high = m
    return low

for c in (2, 10, 100):
    row = [delta(lambda x: x * x, c, c * c, eps) for eps in (1, 0.1, 0.01)]
    print(f"x^2, c = {c:3}: ", "  ".join(f"{d:.6f}" for d in row))
>>> uscita
x^2, c =   2:  0.236068  0.024846  0.002498
x^2, c =  10:  0.049876  0.004999  0.000500
x^2, c = 100:  0.005000  0.000500  0.000050
```

Along a row $\delta$ shrinks ten times at every step; along a column it shrinks also as we move away. On the whole line $x^2$ is continuous, without being uniformly continuous.

## Common mistakes {#errori}

::: errore Reversed order of choice
“I take $\delta=0.01$ and see how much $f$ varies” answers another question. The tolerance on the output comes from outside, and $\delta$ is the answer.
:::

::: errore Tolerance depending on the variable
A choice such as $\delta=\tfrac\varepsilon{|x+2|}$ uses the quantity it should bound. $\delta$ may depend on $\varepsilon$ and on $c$. The factor with $x$ is bounded by a number, after asking $|x-c|<1$.
:::

::: errore Verification along a single sequence
Finding one sequence along which $f(x_n)\to L$ proves little: the bridge wants them all. A single sequence is enough to refute.
:::

## Exercises {#esercizi}

::: esercizio Limit of a linear function [base]
Prove with the definition that $\lim_{x\to3}(4x-5)=7$. Which $\delta$ is needed for $\varepsilon=0.02$?
>>> soluzione
**The distance.** $|4x-5-7|=4|x-3|$.
---
**The choice.** $\delta=\tfrac\varepsilon4$; for $0.02$ we need $0.005$. For a line of slope $m$ we have $\delta=\tfrac\varepsilon{|m|}$ at every point.
:::

::: esercizio Two-sequence criterion [base]
Prove that $\cos\tfrac1x$ has no limit for $x\to0$.
>>> soluzione
**The sequences.** $x_n=\tfrac1{2\pi n}$ gives $\cos(2\pi n)=1$; $y_n=\tfrac1{\pi+2\pi n}$ gives $-1$.
---
**The conclusion.** Both tend to $0$ and the values are different.
:::

::: esercizio Continuity of the square root at zero [medio]
Prove that $\sqrt x$ is continuous at $0$. For $\varepsilon=0.1$ what is $\delta$? Why is it so small?
>>> soluzione
**The condition.** $\sqrt x<\varepsilon$ is equivalent to $x<\varepsilon^2$: $\delta=\varepsilon^2$.
---
**The number.** $0.01$.
---
**The reason.** At zero the curve starts vertically: for no $K$ does $\sqrt x\le Kx$ hold near $0$. It is continuous without being Lipschitz.
:::

::: esercizio Lipschitz constant of a composition [medio]
$f$ has Lipschitz constant $3$ and $g$ has constant $5$. What constant does $f\circ g$ have? If the input of a chain of ten functions with constant $2$ has error $10^{-6}$, how wrong can the output be?
>>> soluzione
**The composition.** $|f(g(x))-f(g(y))|\le3|g(x)-g(y)|\le15|x-y|$.
---
**The chain.** $2^{10}=1024$: up to about one thousandth. The constants multiply, and a deep network can amplify a great deal.
:::

::: esercizio Continuity without uniformity [avanzato]
Prove that $x^2$ is continuous on the whole line without being uniformly so, and that $\sin x$ is uniformly continuous.
>>> soluzione
**The square.** For any $\delta$ take $x$ and $y=x+\tfrac\delta2$: the difference of the squares is $\delta x+\tfrac{\delta^2}4$, which for large $x$ exceeds $1$. With $\varepsilon=1$ no $\delta$ works everywhere.
---
**The sine.** $|\sin x-\sin y|=2\left|\sin\tfrac{x-y}2\right|\left|\cos\tfrac{x+y}2\right|\le|x-y|$.
---
**The choice.** $\delta=\varepsilon$ works at every point: the sine is Lipschitz with constant $1$.
:::

## Did you get it? {#domande}

::: domanda Variables on which $\delta$ depends
In the definition of limit, $\delta$ may depend on:
( ) $\varepsilon$, $c$ and $x$. | $x$ varies inside the zone of width $\delta$, which must be fixed beforehand.
( ) Only $c$. | A more severe tolerance usually asks for a narrower zone.
(x) $\varepsilon$ and $c$. | It is the answer to a request made at a point.
:::

::: domanda Validity of a smaller $\delta$
For a certain $\varepsilon$, $\delta=0.1$ works. Does $\delta=0.05$ work too?
(x) Yes. | Narrowing the zone leaves points that already respected the tolerance.
( ) No, $\delta$ is unique. | One is enough, and all the smaller ones work.
( ) It depends on the function. | It holds for every function: a condition on more points also holds on fewer.
:::

::: domanda Steep slope and continuity
A function has an enormous slope at a point. Is it discontinuous?
( ) Yes, for small $\varepsilon$. | For every $\varepsilon$ there is a zone, even if narrow.
(x) No: a very small, still positive, $\delta$ is needed. | Continuity asks that it exist, steepness says how small it is.
( ) It depends on the scale of the drawing. | Changing the scale transforms the look and leaves the property.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- For every tolerance $\varepsilon$ on the output, a tolerance $\delta$ on the input.
- The limit of a function holds along all sequences: two that disagree rule it out.
- Uniform continuity: one $\delta$ for all points. On a closed and bounded interval it comes for free.
- The Lipschitz constant says how much an error is amplified.
:::

**Before this lesson**: [The notions of limit and continuity](unit:limiti-e-continuita-1); [Limit of a sequence](unit:successioni-e-serie-numeriche-2).

**After this lesson**: [Calculation of limits](unit:limiti-e-continuita-3), with four limits to remember.

**Further reading**: M. Spivak, *Calculus*, chapters 5 and 6; W. Rudin, *Principles of Mathematical Analysis*, chapter 4.

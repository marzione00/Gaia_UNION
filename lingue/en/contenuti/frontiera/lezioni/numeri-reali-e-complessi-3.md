---
unit: numeri-reali-e-complessi-3
titolo: Powers, roots, complex exponentials
sottotitolo: A number for extracting every root, and a formula that contains trigonometry
volume: Numerantia, galaxy of mathematics
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Complex cube roots
The equation $x^3=-8$ has an evident solution, $-2$. A polynomial of degree three should have three. Where are the other two, and why do they all fall at the same distance from zero?
:::

Complex numbers were born to name solutions that the real line refuses. It was then discovered that their greatest merit is another: multiplying becomes turning and stretching. A power is a repeated rotation, a root is a rotation divided into equal parts, and the formulas of trigonometry learnt by heart at school are obtained in one line. The station on complex spaces in linear algebra uses these numbers as coordinates; here we learn to calculate with them.

## The idea in words {#idea}

::: idea Multiplying is turning
Every complex number is an arrow with a length and an angle. In a product the lengths multiply and the angles add. Cubing therefore means tripling the angle. Looking for a cube root means finding the angles that, tripled, lead to the desired point: there are three, because one more full turn leaves the arrow where it is.
:::

A merry-go-round turning in equal steps gives the right picture. With twelve steps of thirty degrees we are back at the start, and the twelve places touched form a regular polygon. The roots of unity are those places.

The analogy has two limits.

- The merry-go-round keeps its radius. Multiplying by a number whose modulus differs from $1$ we move away or draw near, and the path is a spiral.
- On the merry-go-round the places are fixed beforehand. With an angle that is an irrational fraction of a turn we go on forever without passing through any place twice.

## The guided experiment {#esperimento}

::: previsione Power of a complex number
What is $(1+i)^8$? Before calculating, think of the arrow: length $\sqrt2$, angle $45°$.
( ) $1+i^8=2$
( ) $8+8i$
(x) $16$
( ) $-16$
>>> esito
The length becomes $(\sqrt2)^8=16$, the angle $8\cdot 45°=360°$, a full turn. We are back on the real line, on the positive side. Expanding the power of the binomial would lead to the same number in about ten steps.
:::

::: laboratorio trasformazioni
{"matrice":[[1,-1],[1,1]]}
---
Multiplying by $a+ib$ is the transformation of the plane with matrix $\begin{pmatrix}a&-b\\b&a\end{pmatrix}$. Here the number is $1+i$: the grid turns by $45°$ and widens. By how much does the area grow? Try $i$, that is $\begin{pmatrix}0&-1\\1&0\end{pmatrix}$, then a matrix that a complex number cannot produce.
:::

The area is multiplied by $a^2+b^2$, the square of the modulus: $2$ for $1+i$. Matrices of this form turn and enlarge without distorting: squares stay squares. Any other matrix usually squashes or slants the grid, and no complex number represents it. Multiplying by a complex number is therefore a special, very rigid case of linear transformation.

## The formalism {#formalismo}

::: definizione Algebraic form and exponential form
$z=x+iy=r\,e^{i\theta}$, with $r=\sqrt{x^2+y^2}$, $x=r\cos\theta$, $y=r\sin\theta$ and $e^{i\theta}=\cos\theta+i\sin\theta$. The angle $\theta$, the **argument**, is defined up to full turns.
:::

The algebraic form is convenient for adding, the exponential one for multiplying, dividing, raising to powers and extracting roots.

| Operation | Algebraic form | Exponential form |
|---|---|---|
| sum | the parts are added | must be converted |
| product | $(ac-bd)+i(ad+bc)$ | $r_1r_2\,e^{i(\theta_1+\theta_2)}$ |
| quotient | multiply by the conjugate | $\tfrac{r_1}{r_2}\,e^{i(\theta_1-\theta_2)}$ |
| power | long expansion | $r^n\,e^{in\theta}$ |

Going from one form to the other has a cost, so it is best to decide beforehand. For a sum of products we stay in algebraic form. For a high power or a root we convert, operate in one step and come back. Two quick checks uncover almost all errors: the modulus of a product is the product of the moduli, and the position in the quadrant must agree with the angle.

::: legge $n$-th roots
A number $re^{i\theta}$ different from zero has exactly $n$ $n$-th roots: $\sqrt[n]r\;e^{i(\theta+2\pi k)/n}$ for $k=0,1,\dots,n-1$. They are the vertices of a regular polygon.
:::

::: lettura The three cube roots of minus eight
{"w":412,"h":252,"items":[{"t":"line","p":[70,128,342,128],"c":"muted","w":1.4},{"t":"line","p":[206,14,206,242],"c":"muted","w":1.4},{"t":"poly","pts":[[302.0,128.0],[301.6,119.6],[300.5,111.3],[298.7,103.2],[296.2,95.2],[293.0,87.4],[289.1,80.0],[284.6,72.9],[279.5,66.3],[273.9,60.1],[267.7,54.5],[261.1,49.4],[254.0,44.9],[246.6,41.0],[238.8,37.8],[230.8,35.3],[222.7,33.5],[214.4,32.4],[206.0,32.0],[197.6,32.4],[189.3,33.5],[181.2,35.3],[173.2,37.8],[165.4,41.0],[158.0,44.9],[150.9,49.4],[144.3,54.5],[138.1,60.1],[132.5,66.3],[127.4,72.9],[122.9,80.0],[119.0,87.4],[115.8,95.2],[113.3,103.2],[111.5,111.3],[110.4,119.6],[110.0,128.0],[110.4,136.4],[111.5,144.7],[113.3,152.8],[115.8,160.8],[119.0,168.6],[122.9,176.0],[127.4,183.1],[132.5,189.7],[138.1,195.9],[144.3,201.5],[150.9,206.6],[158.0,211.1],[165.4,215.0],[173.2,218.2],[181.2,220.7],[189.3,222.5],[197.6,223.6],[206.0,224.0],[214.4,223.6],[222.7,222.5],[230.8,220.7],[238.8,218.2],[246.6,215.0],[254.0,211.1],[261.1,206.6],[267.7,201.5],[273.9,195.9],[279.5,189.7],[284.6,183.1],[289.1,176.0],[293.0,168.6],[296.2,160.8],[298.7,152.8],[300.5,144.7],[301.6,136.4],[302.0,128.0]],"c":"force","w":1.8,"dash":true,"parte":"r"},{"t":"poly","pts":[[254.0,44.9],[110.0,128.0],[254.0,211.1]],"close":true,"c":"muted","w":1.4},{"t":"arrow","p":[206,128,252.3,47.8],"c":"force","w":3,"parte":"r"},{"t":"arrow","p":[206,128,113.4,128.0],"c":"force","w":3,"parte":"r"},{"t":"arrow","p":[206,128,252.3,208.2],"c":"force","w":3,"parte":"r"},{"t":"poly","pts":[[235.8,128.0],[235.6,125.4],[235.3,122.8],[234.7,120.3],[234.0,117.8],[233.0,115.4],[231.8,113.1],[230.4,110.9],[228.8,108.9],[227.0,107.0],[225.1,105.2],[223.1,103.6],[220.9,102.2]],"c":"force2","w":2.6,"parte":"a"},{"t":"text","p":[250,114],"s":"π/3","size":15,"c":"force2","a":"start","parte":"a"},{"t":"poly","pts":[[227.6,90.6],[224.3,88.8],[220.8,87.4],[217.2,86.3],[213.5,85.5],[209.8,85.0],[206.0,84.8],[202.2,85.0],[198.5,85.5],[194.8,86.3],[191.2,87.4],[187.7,88.8],[184.4,90.6],[181.2,92.6],[178.2,94.9],[175.5,97.5],[172.9,100.2],[170.6,103.2],[168.6,106.4],[166.8,109.7],[165.4,113.2],[164.3,116.8],[163.5,120.5],[163.0,124.2],[162.8,128.0]],"c":"force3","w":2.6,"parte":"g"},{"t":"text","p":[172,78],"s":"2π/3","size":15,"c":"force3","a":"end","parte":"g"},{"t":"text","p":[266.0,42.9],"s":"1 + i√3","size":16,"c":"ax","a":"start"},{"t":"text","p":[96.0,118],"s":"−2","size":16,"c":"ax","a":"end"},{"t":"text","p":[266.0,221.1],"s":"1 − i√3","size":16,"c":"ax","a":"start"}]}
---
$$z_k=\parte{r}{\sqrt[3]{8}}\;e^{i\left(\parte{a}{\frac\pi3}+\parte{g}{\frac{2\pi}3k}\right)}$$

[r] $\sqrt[3]8$ : the distance from zero, $2$ for all three
[a] $\tfrac\pi3$ : one third of the angle of $-8$, which is $\pi$
[g] $\tfrac{2\pi}3k$ : the full turns, divided by three
:::

::: legge Fundamental theorem of algebra
Every polynomial of degree $n\ge 1$ with complex coefficients has $n$ complex roots, counted with their multiplicity. If the coefficients are real, the roots that are not real come in conjugate pairs.
:::

The geometry of the plane too is quickly written. $|z-w|$ is the distance between the points $z$ and $w$, hence $|z-w|=r$ is a circle. $z+w$ is the combined displacement, and $\tfrac{z+w}2$ the midpoint. Multiplying $z-w$ by $e^{i\theta}$ and adding $w$ turns the figure around $w$: this is how drawing programs turn an image around any point, with two operations.

With the complex numbers the search ends: to solve polynomial equations no further enlargement is needed. A price is paid: among complex numbers the relation “less than” is lost, because with an order compatible with the operations every square would be positive or zero, and $i^2=-1$.

::: approfondimento Cardano's formula and imaginary numbers
In the sixteenth century the Italian algebraists found a formula for equations of degree three. Applied to $x^3=15x+4$, which has the solution $x=4$, Cardano's formula gives $\sqrt[3]{2+\sqrt{-121}}+\sqrt[3]{2-\sqrt{-121}}$. Rafael Bombelli, an engineer who drained marshes, had the courage to treat $\sqrt{-1}$ as a number and checked that $(2+i)^3=2+11i$. The sum becomes $(2+i)+(2-i)=4$. The result is real, the road goes through the complex numbers, and nobody found a way to avoid it. Centuries later it was understood why: when the three solutions are all real, a formula with roots of real numbers alone is impossible.
:::

## The proofs {#dimostrazione}

**Angles add.** $(\cos\alpha+i\sin\alpha)(\cos\beta+i\sin\beta)=(\cos\alpha\cos\beta-\sin\alpha\sin\beta)+i(\sin\alpha\cos\beta+\cos\alpha\sin\beta)$, and the two brackets are $\cos(\alpha+\beta)$ and $\sin(\alpha+\beta)$. This is why the notation $e^{i\theta}$ respects the rule of powers. The reason why the number $e$ appears will come with Taylor's formula. $\square$

**The roots are $n$.** We look for $z=\rho e^{i\varphi}$ with $\rho^ne^{in\varphi}=re^{i\theta}$. The moduli give $\rho=\sqrt[n]r$, the angles $n\varphi=\theta+2\pi k$. Increasing $k$ by $n$ the angle $\varphi$ grows by a whole turn, and we find the same root again: the different roots are $n$. $\square$

**Conjugate pairs.** The conjugate of a sum is the sum of the conjugates, and the same holds for products. If the coefficients are real, $\overline{P(z)}=P(\bar z)$. From $P(z)=0$ follows $P(\bar z)=0$. $\square$

## Worked examples {#esempi}

::: esempio Cube roots of a negative number
Find all the solutions of $x^3=-8$.

**The exponential form.** $-8=8e^{i\pi}$.

**The angles.** $\tfrac\pi3$, $\pi$, $\tfrac{5\pi}3$, all with modulus $2$.

**In algebraic form.** $1+i\sqrt3$, $-2$, $1-i\sqrt3$. Their sum is zero, as it must be: the term in $x^2$ is missing.
:::

::: esempio Equations with negative discriminant
Solve $x^2-4x+13=0$ and factor $x^3-3x^2+4x-2$.

**The first.** $x=2\pm\sqrt{4-13}=2\pm3i$. Check: sum $4$, product $4+9=13$.

**The second.** $x=1$ is a root. Dividing leaves $x^2-2x+2$, with roots $1\pm i$.

**The factorisation.** $(x-1)(x-1-i)(x-1+i)$; with real numbers alone we stop at $(x-1)(x^2-2x+2)$.
:::

::: esempio Discrete logarithmic spiral
A point starts from $1$ and at every step is multiplied by $q=0.9\,e^{i\pi/6}$. Where is it after twelve steps? How long is the whole path, if it goes on forever?

**After twelve steps.** The angle is $12\cdot 30°=360°$: back on the starting half-line, at distance $0.9^{12}\approx 0.282$ from zero.

**One step.** The displacement from $q^n$ to $q^{n+1}$ is $q^n(q-1)$, of length $0.9^n\,|q-1|$. We find $|q-1|\approx 0.501$.

**The path.** Every step is nine tenths of the previous one: in all $\tfrac{0.501}{1-0.9}\approx 5.01$. Infinitely many steps, a finite road, and a spiral around zero.
:::

::: esempio Trigonometric formulas from complex powers
Obtain $\cos3\theta$ in terms of $\cos\theta$.

**The idea.** $(\cos\theta+i\sin\theta)^3=\cos3\theta+i\sin3\theta$: the real part of the left side is what we want.

**The expansion.** With $c=\cos\theta$ and $s=\sin\theta$ the real part is $c^3-3cs^2$.

**The result.** Substituting $s^2=1-c^2$: $\cos3\theta=4\cos^3\theta-3\cos\theta$.
:::

The program finds the roots of any number and checks their sum.

```python n-th roots
from cmath import exp, phase, pi

def roots(z, n):
    r, a = abs(z), phase(z)
    return [r ** (1 / n) * exp(1j * (a + 2 * pi * k) / n) for k in range(n)]

for z, n in [(-8, 3), (1, 5), (16j, 4)]:
    R = roots(z, n)
    print(f"z = {z}, n = {n}")
    print("  ", "  ".join(f"{w.real:.3f}{w.imag:+.3f}i" for w in R))
    print("   sum", round(abs(sum(R)), 12), " largest error < 1e-13:", max(abs(w ** n - z) for w in R) < 1e-13)
>>> uscita
z = -8, n = 3
   1.000+1.732i  -2.000+0.000i  1.000-1.732i
   sum 0.0  largest error < 1e-13: True
z = 1, n = 5
   1.000+0.000i  0.309+0.951i  -0.809+0.588i  -0.809-0.588i  0.309-0.951i
   sum 0.0  largest error < 1e-13: True
z = 16j, n = 4
   1.848+0.765i  -0.765+1.848i  -1.848-0.765i  0.765-1.848i
   sum 0.0  largest error < 1e-13: True
```

## Common mistakes {#errori}

::: errore Argument computed with the arctangent alone
$\arctan\tfrac yx$ gives the same value for $1+i$ and for $-1-i$, which point in opposite directions. We must look at the quadrant; in programs we use `atan2(y, x)`.
:::

::: errore Rules of roots with negative radicands
$\sqrt{-1}\cdot\sqrt{-1}=i\cdot i=-1$, while $\sqrt{(-1)(-1)}=1$. The rule $\sqrt a\sqrt b=\sqrt{ab}$ holds for positive or zero numbers.
:::

::: errore Complex roots neglected
A computer returns a single cube root of $-8$, and often chooses $1+1.732i$ instead of $-2$. The others are obtained by turning by $120°$.
:::

## Exercises {#esercizi}

::: esercizio Conversion between algebraic and exponential form [base]
Write $3+4i$ and $-1+i$ in exponential form, and $2e^{i\pi/6}$ in algebraic form.
>>> soluzione
**The first two.** $3+4i=5e^{i\theta}$ with $\theta\approx 53.1°$, that is $0.927$ radians. $-1+i=\sqrt2\,e^{i3\pi/4}$: second quadrant, $135°$.
---
**The last.** $2\cos30°+2i\sin30°=\sqrt3+i$.
:::

::: esercizio Division of complex numbers [base]
Calculate $\dfrac{3+i}{1-2i}$ and check the result with the moduli.
>>> soluzione
**The conjugate.** $\dfrac{(3+i)(1+2i)}{1+4}=\dfrac{3+6i+i-2}5=\dfrac{1+7i}5$.
---
**The check.** $\dfrac{\sqrt{10}}{\sqrt5}=\sqrt2$ and $\dfrac{\sqrt{50}}5=\sqrt2$.
:::

::: esercizio Fourth roots and real factorisation [medio]
Find the four solutions of $x^4=-4$ and factor $x^4+4$ into two polynomials of degree two with integer coefficients.
>>> soluzione
**The roots.** Modulus $\sqrt[4]4=\sqrt2$, angles $45°$, $135°$, $225°$, $315°$: $\pm1\pm i$.
---
**The pairs.** $1\pm i$ give $x^2-2x+2$; $-1\pm i$ give $x^2+2x+2$.
---
**The check.** $(x^2+2)^2-(2x)^2=x^4+4$.
:::

::: esercizio Euler's formulas for sine and cosine [medio]
Prove that $\cos\theta=\dfrac{e^{i\theta}+e^{-i\theta}}2$ and use it to write $\cos^2\theta$ without squares.
>>> soluzione
**The first.** $e^{-i\theta}$ is the conjugate of $e^{i\theta}$: adding, the imaginary parts cancel and $2\cos\theta$ remains.
---
**The square.** $\dfrac{e^{2i\theta}+2+e^{-2i\theta}}4=\dfrac{1+\cos2\theta}2$.
---
**The use.** This form can be integrated at once, and will return in Fourier series.
:::

::: esercizio Sum of the roots of unity [avanzato]
Let $\omega=e^{2\pi i/n}$. Prove that $1+\omega^k+\omega^{2k}+\dots+\omega^{(n-1)k}$ is $n$ if $k$ is a multiple of $n$ and zero in the other cases. Why is it useful?
>>> soluzione
**The simple case.** If $k$ is a multiple of $n$, $\omega^k=1$ and we add $n$ ones.
---
**The others.** Let $q=\omega^k\neq 1$. The sum $S$ satisfies $qS=S$, because multiplying by $q$ moves every term to the next and the last returns to the first, since $q^n=1$. Hence $(q-1)S=0$ and $S=0$.
---
**What it is for.** Arrows placed regularly cancel, unless they all point the same way. It is the filter on which the discrete Fourier transform and Shor's quantum algorithm rest.
:::

## Did you get it? {#domande}

::: domanda Rotation produced by a factor
Multiplying by $-i$ turns every arrow by:
( ) $90°$ anticlockwise. | That is the effect of $i$.
(x) $90°$ clockwise. | $-i=e^{-i\pi/2}$: negative angle, modulus $1$.
( ) $180°$. | That is the effect of $-1$.
:::

::: domanda Conjugate roots of a real polynomial
A polynomial of degree three with real coefficients has the root $2+i$. What are the others?
(x) $2-i$ and a real number. | Roots off the real line come in pairs, so the third lies on the line.
( ) $-2-i$ and a real number. | The pair is formed by the conjugate, which changes the sign of the imaginary part alone.
( ) Any two other complex numbers. | The real coefficients tie the roots to one another.
:::

::: domanda Periodicity of the powers of $i$
What is $i^{2026}$?
( ) $1$ | The exponent would have to be a multiple of $4$, and $2026=4\cdot506+2$.
( ) $i$ | That is the case of remainder $1$.
(x) $-1$ | The powers of $i$ repeat every four, and the remainder is $2$.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- In a product the moduli multiply and the angles add.
- The $n$-th roots are $n$, at the vertices of a regular polygon.
- Every polynomial of degree $n$ has $n$ complex roots; with real coefficients they come in conjugate pairs.
- The whole of trigonometry lies in $e^{i\alpha}e^{i\beta}=e^{i(\alpha+\beta)}$.
:::

**Before this lesson**: [Least upper bound and completeness axiom](unit:numeri-reali-e-complessi-2).

**After this lesson**: [Floating-point arithmetic and phasors](unit:numeri-reali-e-complessi-4); [Complex numbers and the tensor product](unit:spazi-complessi-e-prodotto-tensoriale-1).

**Further reading**: T. Needham, *Visual Complex Analysis*, chapter 1; R. Courant and H. Robbins, *What Is Mathematics?*, chapter 2.

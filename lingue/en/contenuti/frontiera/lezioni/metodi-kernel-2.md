---
unit: metodi-kernel-2
titolo: The kernel trick
sottotitolo: Working in a thousand dimensions without ever going there
volume: Cogitastra, galaxy of data and AI
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Central class not linearly separable
A low dose does not cure, a high dose harms, a middle dose heals. On a line, the healed patients are in the middle and the others on the two sides. No threshold separates them. Yet a method that draws only thresholds can solve the problem, if we first add a column.
:::

The column is $x^2$. Raising every point to the height of its square, the healed stay low and a horizontal line divides them from the others. With many measurements, however, the columns to add become millions. The trick lies in never writing them.

## The idea in words {#idea}

::: idea Knowing each other only by likeness
An archivist must sort photographs of faces, and is blindfolded. They can only ask an assistant: “how much alike are these two?”. With enough answers they can group them, divide them, say which ones a new photo resembles. The colour of an eye stays unknown to them: for their work the likenesses are enough.
:::

The function that answers the question is called a **kernel**.

The analogy has two limits.

- The likenesses of a kernel must be consistent with each other. A table of marks given at random may be impossible to realise with points.
- The archivist learns from the answers. The kernel is chosen by whoever builds the model, before seeing the data.

## The guided experiment {#esperimento}

::: previsione Number of monomials
A handwritten digit has $64$ squares. You want all the columns made of products of at most four squares. How many are there?
( ) $256$.
( ) About $4000$.
(x) More than $800\,000$.
( ) $64^4$, almost seventeen million.
>>> esito
There are $\binom{68}4=814\,385$. The kernel $(x\cdot x'+1)^4$ gives the same dot product between two digits with $64$ multiplications, one addition and one power.
:::

::: laboratorio margine
{"vista":"salita"}
---
Raise the points and see when a horizontal line divides them. Then read the table of likenesses: with which kernel can the two groups already be seen by eye?
:::

In the table every box is a pair of patients, and the colour says how much alike they are. With the plain product the low doses resemble each other and are the opposite of the high ones, yet they belong to the same group: the table tells the wrong story. With the bell three squares appear along the diagonal, one for the low doses, one for the middle ones, one for the high ones. The middle group can now be seen, and a method that reads only the table can isolate it.

## The formalism {#formalismo}

A function $\varphi$ takes every point into a space with more coordinates. A straight border up there is curved down here.

::: lettura Kernel
{"w":422,"h":212,"items":[{"t":"poly","pts":[[29.0,14.1],[33.0,25.5],[37.1,36.5],[41.1,47.1],[45.1,57.4],[49.2,67.2],[53.2,76.7],[57.2,85.8],[61.3,94.5],[65.3,102.8],[69.3,110.7],[73.4,118.2],[77.4,125.4],[81.4,132.1],[85.5,138.5],[89.5,144.5],[93.5,150.1],[97.6,155.3],[101.6,160.2],[105.6,164.6],[109.7,168.7],[113.7,172.3],[117.7,175.6],[121.8,178.5],[125.8,181.0],[129.8,183.2],[133.9,184.9],[137.9,186.3],[141.9,187.2],[146.0,187.8],[150.0,188.0],[154.0,187.8],[158.1,187.2],[162.1,186.3],[166.1,184.9],[170.2,183.2],[174.2,181.0],[178.2,178.5],[182.3,175.6],[186.3,172.3],[190.3,168.7],[194.4,164.6],[198.4,160.2],[202.4,155.3],[206.5,150.1],[210.5,144.5],[214.5,138.5],[218.6,132.1],[222.6,125.4],[226.6,118.2],[230.7,110.7],[234.7,102.8],[238.7,94.5],[242.8,85.8],[246.8,76.7],[250.8,67.2],[254.9,57.4],[258.9,47.1],[262.9,36.5],[267.0,25.5],[271.0,14.1]],"c":"muted","w":1.6},{"t":"line","p":[18,188,282,188],"c":"muted","w":1.4},{"t":"line","p":[18,144.3,282,144.3],"c":"accent","w":2.4,"dash":true,"parte":"f"},{"t":"line","p":[35.6,188,35.6,32.5],"c":"force2","w":1.2,"dash":true},{"t":"circle","p":[35.6,188,5],"c":"force2","parte":"k"},{"t":"circle","p":[35.6,32.5,5.5],"c":"force2","parte":"f"},{"t":"line","p":[53.2,188,53.2,76.7],"c":"force2","w":1.2,"dash":true},{"t":"circle","p":[53.2,188,5],"c":"force2","parte":"k"},{"t":"circle","p":[53.2,76.7,5.5],"c":"force2","parte":"f"},{"t":"line","p":[66.4,188,66.4,105.0],"c":"force2","w":1.2,"dash":true},{"t":"circle","p":[66.4,188,5],"c":"force2","parte":"k"},{"t":"circle","p":[66.4,105.0,5.5],"c":"force2","parte":"f"},{"t":"line","p":[110.4,188,110.4,169.4],"c":"force","w":1.2,"dash":true},{"t":"circle","p":[110.4,188,5],"c":"force","parte":"k"},{"t":"circle","p":[110.4,169.4,5.5],"c":"force","parte":"f"},{"t":"line","p":[128.0,188,128.0,182.2],"c":"force","w":1.2,"dash":true},{"t":"circle","p":[128.0,188,5],"c":"force","parte":"k"},{"t":"circle","p":[128.0,182.2,5.5],"c":"force","parte":"f"},{"t":"line","p":[150,188,150,188],"c":"force","w":1.2,"dash":true},{"t":"circle","p":[150,188,5],"c":"force","parte":"k"},{"t":"circle","p":[150,188,5.5],"c":"force","parte":"f"},{"t":"line","p":[163.2,188,163.2,185.9],"c":"force","w":1.2,"dash":true},{"t":"circle","p":[163.2,188,5],"c":"force","parte":"k"},{"t":"circle","p":[163.2,185.9,5.5],"c":"force","parte":"f"},{"t":"line","p":[185.2,188,185.2,173.3],"c":"force","w":1.2,"dash":true},{"t":"circle","p":[185.2,188,5],"c":"force","parte":"k"},{"t":"circle","p":[185.2,173.3,5.5],"c":"force","parte":"f"},{"t":"line","p":[224.8,188,224.8,121.5],"c":"force2","w":1.2,"dash":true},{"t":"circle","p":[224.8,188,5],"c":"force2","parte":"k"},{"t":"circle","p":[224.8,121.5,5.5],"c":"force2","parte":"f"},{"t":"line","p":[242.4,188,242.4,86.6],"c":"force2","w":1.2,"dash":true},{"t":"circle","p":[242.4,188,5],"c":"force2","parte":"k"},{"t":"circle","p":[242.4,86.6,5.5],"c":"force2","parte":"f"},{"t":"line","p":[260.0,188,260.0,44.2],"c":"force2","w":1.2,"dash":true},{"t":"circle","p":[260.0,188,5],"c":"force2","parte":"k"},{"t":"circle","p":[260.0,44.2,5.5],"c":"force2","parte":"f"},{"t":"text","p":[296,131.3],"s":"up there one","size":15,"c":"accent","a":"start","parte":"f"},{"t":"text","p":[296,149.3],"s":"line is enough","size":15,"c":"accent","a":"start","parte":"f"},{"t":"text","p":[296,186],"s":"down here no","size":15,"c":"ax","a":"start","parte":"k"},{"t":"text","p":[296,204],"s":"threshold divides","size":15,"c":"ax","a":"start","parte":"k"}]}
---
The points near zero against the distant ones. With the extra coordinate $x^2$ they rise onto a parabola, and one line separates the two groups.

$$\parte{k}{K(x,x')}=\parte{f}{\varphi(x)\cdot\varphi(x')}$$

[k] likeness : a number calculated from the two starting points, without going through the new coordinates
[f] far dot product : what we would obtain by writing all the new coordinates
:::

In the widest road the data appear only in products $x_i\cdot x_j$. We replace them with $K(x_i,x_j)$, and the rule becomes

$$f(x)=\sum_i\alpha_iy_i\,K(x_i,x)+b.$$

| kernel | formula | new coordinates |
|---|---|---|
| linear | $x\cdot x'$ | the same |
| polynomial of degree $d$ | $(x\cdot x'+1)^d$ | $\binom{p+d}d$, all the products of up to $d$ measurements |
| Gaussian, or bell | $e^{-\gamma\lVert x-x'\rVert^2}$ | infinitely many |

The Gaussian kernel is $1$ between a point and itself and falls with the distance. The parameter $\gamma$ says how fast: it is the inverse of a squared distance, beyond which two points ignore each other.

::: legge Characterisation of admissible kernels
A symmetric function $K$ is a dot product in some space if and only if, for every choice of points, the table $K_{ij}=K(x_i,x_j)$ satisfies $\sum_{i,j}c_ic_jK_{ij}\ge0$ for all numbers $c_i$.
:::

With this rule we build kernels for objects that have no coordinates: words, molecules, graphs. A consistent measure of likeness is enough. Sums and products of kernels are still kernels.

**The price.** We avoid the columns and pay in rows. The table has $n^2$ numbers: with a thousand data a million, with a hundred thousand ten billion. Kernels shine with few data and many measurements.

**Other methods with the same trick.** The widest road is only the first case. In regression with the brake $\lambda$ the solution can be written as a sum over the data, and the prediction becomes

$$f(x)=\sum_ic_iK(x_i,x),\qquad c=(K+\lambda I)^{-1}y.$$

It is a curve obtained by adding one bell for every datum, each with its own height. Clusters, distances, principal components can be rewritten this way too: wherever we find a dot product between two data, we can put a likeness.

**Which to choose.** The linear one if there are already very many measurements, like the words of a text. The polynomial if products of a few measurements count. The bell in the other cases, with the measurements brought to the same scale and $\gamma$ chosen by validation.

::: approfondimento Mercer's theorem and sequence kernels
The theorem on lawful likenesses comes from a work by James Mercer of $1909$ on integral equations. Those who used it to recognise shapes were Mark Aizerman, Emmanuel Braverman and Lev Rozonoer in Moscow in $1964$. In $1992$ Bernhard Boser, Isabelle Guyon and Vladimir Vapnik joined it to the widest road. Ten years later, a kernel that counts how many short sequences of amino acids two proteins have in common made it possible to assign them to their families without aligning them one by one. To calculate it the proteins stay words: nobody writes their coordinates.
:::

## The proofs {#dimostrazione}

**The square, written out.** With two measurements

$$(x\cdot x'+1)^2=1+2x_1x_1'+2x_2x_2'+x_1^2x_1'^2+x_2^2x_2'^2+2x_1x_2x_1'x_2',$$

that is $\varphi(x)\cdot\varphi(x')$ with $\varphi(x)=\big(1,\sqrt2x_1,\sqrt2x_2,x_1^2,x_2^2,\sqrt2x_1x_2\big)$. $\square$

**The condition is necessary.** If $K_{ij}=\varphi(x_i)\cdot\varphi(x_j)$, then $\sum c_ic_jK_{ij}=\big\lVert\sum_ic_i\varphi(x_i)\big\rVert^2\ge0$. $\square$

**With a finite number of points it is sufficient.** Such a symmetric table has eigenvalues $\lambda_k\ge0$ and eigenvectors $u_k$, and $K_{ij}=\sum_k\lambda_ku_{ik}u_{jk}$. The coordinates $\varphi_k(x_i)=\sqrt{\lambda_k}\,u_{ik}$ realise it. $\square$

**The bell has infinitely many coordinates.** With one measurement,

$$e^{-\gamma(x-x')^2}=e^{-\gamma x^2}e^{-\gamma x'^2}\sum_{k=0}^\infty\frac{(2\gamma)^k}{k!}x^kx'^k,$$

so $\varphi_k(x)=e^{-\gamma x^2}\sqrt{\tfrac{(2\gamma)^k}{k!}}\,x^k$ for $k=0,1,2,\dots$ $\square$

## Worked examples {#esempi}

::: esempio Boundary of a quadratic kernel
In the laboratory, with the kernel $(xx'+1)^2$, the widest road touches three points: $-1.9$ and $1.7$ outside, $0.8$ inside, with $\alpha=0.0635$, $0.2820$, $0.3455$ and $b=1.658$. Where does the answer change?

**The function.** Expanding the squares and adding with the signs, $f(x)\approx1.658-0.165x-0.823x^2$.

**The zeros.** $x\approx-1.52$ and $x\approx1.32$: in between the healed.

**The reading.** The method could draw only straight borders. Down here it has produced two thresholds.
:::

::: esempio Distance in the feature space
How far apart are $\varphi(x)$ and $\varphi(x')$ with the Gaussian kernel? Calculate for $\gamma=1$ and two points at distance $0.5$ and $3$.

**The formula.** $\lVert\varphi(x)-\varphi(x')\rVert^2=K(x,x)-2K(x,x')+K(x',x')=2-2K(x,x')$.

**The numbers.** $\sqrt{2-2e^{-0.25}}\approx 0.67$ and $\sqrt{2-2e^{-9}}\approx 1.41$.

**The reading.** All the points lie on a sphere of radius one, and the distant ones end up almost perpendicular.
:::

::: esempio Cost of the kernel and of explicit coordinates
You have $n$ data with $p$ measurements and want the pairwise products. Writing the columns costs about $n\,p^2/2$ numbers, the kernel table $n^2$. With $p=64$, which is smaller for $n=500$? And for $n=50\,000$?

**Few data.** Columns $500\cdot2048\approx 10^6$; table $250\,000$: the kernel wins.

**Many data.** $10^8$ against $2.5\cdot10^9$: it is better to write the columns.

**The reading.** The two are equal at $n=p^2/2$. With the bell the columns are infinite, and the comparison ends there.
:::

```python A perceptron that sees likenesses
from math import cos, exp, pi, sin
from random import Random

chance = Random(3)
def ring(n, a, b):
    points = []
    for _ in range(n):
        r, t = chance.uniform(a, b), chance.uniform(0, 2 * pi)
        points.append((r * cos(t), r * sin(t)))
    return points

def collection(n):
    d = [(p, 1) for p in ring(n, 0, 1)] + [(p, -1) for p in ring(n, 1.3, 2.3)]
    chance.shuffle(d)
    return d

kernels = {
    "linear": lambda u, v: u[0] * v[0] + u[1] * v[1] + 1,
    "square": lambda u, v: (u[0] * v[0] + u[1] * v[1] + 1) ** 2,
    "bell": lambda u, v: exp(-((u[0] - v[0]) ** 2 + (u[1] - v[1]) ** 2)),
}
seen, new = collection(60), collection(500)
for name, K in kernels.items():
    a = [0] * len(seen)
    def f(x):
        return sum(c * s * K(p, x) for c, (p, s) in zip(a, seen) if c)
    for round in range(50):
        mistakes = 0
        for i, (p, s) in enumerate(seen):
            if s * f(p) <= 0:
                a[i] += 1
                mistakes += 1
        if not mistakes:
            break
    error = sum(s * f(p) <= 0 for p, s in new) / len(new)
    print(f"{name:9} {round + 1:3} {sum(1 for c in a if c):4} {error:.3f}")
>>> uscita
linear     50   91 0.380
square      2   12 0.034
bell        2    9 0.008
```

It is the same perceptron as in the previous lesson. Instead of the coefficients it remembers how many times it got each datum wrong, and questions only the kernel. The columns give the rounds, the data remembered, the error on a thousand new points. With the plain product the fifty rounds end without finding a border, because a disc and the ring around it stay mixed for every line. With the other two, two rounds are enough, and about ten data out of a hundred and twenty decide.

## Common mistakes {#errori}

::: errore Function not positive semidefinite
$K(x,x')=-\lVert x-x'\rVert$ seems reasonable, and its table violates the condition. The problem of the road loses its convexity, and the program may return meaningless results.
:::

::: errore Separability in high dimension
In a large enough space any set of distinct points can be separated, even with the classes assigned at random. Zero errors on the data seen, with a rich kernel, is the norm.
:::

::: errore Weights of the variables with a non-linear kernel
With a curved kernel the weight of a single measurement no longer exists. To understand what the model looks at we test its answers, shuffling one column at a time.
:::

## Exercises {#esercizi}

::: esercizio Computation of three kernels [base]
For $x=(1,2)$ and $x'=(3,1)$ calculate the linear kernel, the square one $(x\cdot x'+1)^2$, the bell with $\gamma=0.1$.
>>> soluzione
**The first two.** $x\cdot x'=5$; $(5+1)^2=36$.
---
**The bell.** The squared distance is $4+1=5$: $e^{-0.5}\approx 0.607$.
:::

::: esercizio Coordinates of a quadratic kernel [base]
For $K(x,x')=(x\cdot x')^2$ with two measurements find $\varphi$, and check it with $x=(1,2)$, $x'=(3,1)$.
>>> soluzione
**The coordinates.** $\varphi(x)=(x_1^2,\sqrt2x_1x_2,x_2^2)$.
---
**The check.** $(1,2\sqrt2,4)\cdot(9,3\sqrt2,1)=9+12+4=25=5^2$.
:::

::: esercizio Validity of a kernel function [medio]
On two points a likeness gives the table $\begin{pmatrix}1&2\\2&1\end{pmatrix}$. Can it come from a kernel? And $K(x,x')=xx'-1$ for real numbers? And $K(x,x')=\min(x,x')$ for positive numbers, on the points $1$ and $3$?
>>> soluzione
**The table.** With $c=(1,-1)$: $1-4+1=-2<0$. No: two points cannot resemble each other more than they resemble themselves.
---
**The second.** $K(0,0)=-1$: a negative squared length. No.
---
**The minimum.** $\begin{pmatrix}1&1\\1&3\end{pmatrix}$: $c_1^2+2c_1c_2+3c_2^2=(c_1+c_2)^2+2c_2^2\ge0$. Yes, and it is true for every choice of points: it measures the common part of the segments $[0,x]$ and $[0,x']$.
:::

::: esercizio Distance from the centre of a group [medio]
You have $m$ points of a group and a kernel. Find the squared distance between $\varphi(x)$ and the mean of the $\varphi(x_i)$, using only $K$. How do we get a classifier from it?
>>> soluzione
**The distance.** $K(x,x)-\tfrac2m\sum_iK(x,x_i)+\tfrac1{m^2}\sum_{i,j}K(x_i,x_j)$.
---
**The classifier.** We calculate it for every class and choose the nearest centre. The last term is a constant of each group.
:::

::: esercizio Sum and product of kernels [avanzato]
Show that if $K_1$ and $K_2$ are kernels so are $K_1+K_2$ and $K_1K_2$. Deduce that for finite sets $K(A,B)=2^{|A\cap B|}$ is a kernel.
>>> soluzione
**The sum.** We put the coordinates side by side: $\varphi=(\varphi_1,\varphi_2)$.
---
**The product.** We take all the products $\varphi_{1,a}(x)\,\varphi_{2,b}(x)$: their sum over $a$ and $b$ gives $\big(\varphi_1\cdot\varphi_1'\big)\big(\varphi_2\cdot\varphi_2'\big)$.
---
**The sets.** $2^{|A\cap B|}=\prod_e(1+[e\in A][e\in B])$, a product of kernels. The coordinates are the subsets: $\varphi_S(A)=1$ if $S\subseteq A$, and $2^{|A\cap B|}$ counts the common subsets.
:::

## Did you get it? {#domande}

::: domanda Condition for applying a kernel
What allows us to use a kernel in a method?
( ) That the data have few measurements. | On the contrary, kernels are useful above all when there are many measurements.
( ) That there are two classes. | It holds for regression, clusters, principal components too.
(x) That the data appear only through dot products. | Then every product is replaced with $K$, and the rest stays the same.
:::

::: domanda Very narrow Gaussian kernel
With an enormous $\gamma$, what does the table of likenesses look like?
( ) Random numbers. | Every number is fixed by the distance between the two points.
(x) One on the diagonal, almost zero elsewhere. | Every point resembles only itself: the model learns by heart.
( ) All ones. | It is the opposite case, $\gamma$ near zero.
:::

::: domanda Data kept after training
After training, what must be kept to classify new cases with a Gaussian kernel?
( ) All the data. | Those with $\alpha_i=0$ do not enter the sum.
(x) The support vectors, their $\alpha_iy_i$ and $b$. | Every prediction is a sum of likenesses with them.
( ) The infinitely many coordinates of $w$. | Nobody has ever written them.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- By adding coordinates, a straight border up there becomes curved down here.
- A kernel calculates the far dot product while staying among the starting data.
- It is lawful if every table of it is positive semidefinite; sums and products of kernels are kernels.
- We save on the columns and pay on the rows: the table has $n^2$ numbers.
:::

**Before this lesson**: [Maximum-margin classifiers](unit:metodi-kernel-1); [The spectral theorem](unit:teorema-spettrale-e-forme-quadratiche-2).

**After this lesson**: [Soft margin](unit:metodi-kernel-3).

**Further reading**: B. Schölkopf, A. J. Smola, *Learning with Kernels*, 2002; C. Leslie, E. Eskin, W. S. Noble, “The Spectrum Kernel”, *Pacific Symposium on Biocomputing*, 2002.

---
unit: decomposizione-ai-valori-singolari-4
titolo: Compression, recommendation, conditioning
sottotitolo: Images, hidden tastes and systems that magnify errors
volume: Numerantia, galaxy of mathematics
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Common applications of the decomposition
A black and white photograph of one thousand rows by eight hundred columns contains eight hundred thousand numbers: how many are really needed? A film service knows few ratings for each user: how does it guess the missing ones? A program solves a linear system and returns a number with sixteen digits: how many are true?
:::

The three questions concern the same list, that of the singular values. If they decrease quickly, few layers are enough: the photograph can be compressed, tastes can be summed up in a few factors. If the ratio between the first and the last is enormous, a tiny error in the data can become large in the result, and the last digits are noise. The speed with which the list falls is an advantage for whoever compresses and a danger for whoever inverts.

## The idea in words {#idea}

::: idea Easy there, hard back
A matrix that flattens one direction a great deal is convenient in one sense only. On the way there that direction almost disappears, and neglecting it costs little. On the way back it must be enlarged by the same amount, and with it every small error is enlarged too. The same tiny singular value is a negligible detail for whoever compresses and the heart of the problem for whoever inverts.
:::

Whoever looks at a statue from afar describes it well in a few words. Whoever wanted to reconstruct its wrinkles from that same distance would go badly wrong, because a tremor in the air displaces everything that is so small.

The analogy has two limits.

- With a statue we can move closer. With a given matrix the flattened information is what it is, and to improve it different measurements are needed.
- Distance blurs all details in the same way. A matrix blurs only certain directions, and the decomposition says which.

## The guided experiment {#esperimento}

::: previsione Sensitivity of an ill-conditioned system
The system $3x+2.5y=5.5$, $2.5x+2y=4.5$ has solution $(1,1)$. The first constant term is measured again and turns out to be $5.51$. How much does the solution change?
( ) By about one hundredth.
( ) By about two thousandths, the same relative variation as the data.
(x) By about one tenth.
( ) The system becomes impossible.
>>> esito
The inverse is $\begin{pmatrix}-8&10\\10&-12\end{pmatrix}$, so the variation is $0.01\cdot(-8,\;10)=(-0.08;\;0.10)$: the new solution is $(0.92;\;1.10)$. A value changed by two parts in a thousand has shifted the unknowns by eight and ten parts in a hundred.
:::

::: laboratorio trasformazioni
{"vista":"assi","matrice":[[3,2.5],[2.5,2]],"angolo":25}
---
The ellipse is almost a segment. Find the pair with perpendicular images, with the help of the “Go to the right pair” button because one degree of error is enough to lose it, and read the two singular values: their ratio measures how dangerous the way back is.
:::

The values are about $5.05$ and $0.05$, with ratio $102$. The two lines of the system have slopes $-1.2$ and $-1.25$, almost equal: they cross at one point, and a small shift of one of them is enough for the crossing to slide far away. The determinant equals $-0.25$, a number of harmless appearance that hides the danger. The ratio between the singular values reveals it.

## The formalism {#formalismo}

**Compressing.** Storing $k$ layers of an $m\times n$ matrix requires $k(m+n+1)$ numbers instead of $mn$. The share of information kept, in sum of squares, is $\tfrac{\sigma_1^2+\dots+\sigma_k^2}{\sum\sigma_i^2}$.

**Recommending.** A table of ratings, with users as rows and films as columns, is almost of low rank, because tastes depend on a few tendencies. We write $A\approx FG^{\mathsf T}$, with $F$ of size $m\times k$ and $G$ of size $n\times k$: row $i$ of $F$ says how much user $i$ likes each tendency, row $j$ of $G$ how much film $j$ contains it. These tendencies are called **latent factors**, because nobody has pointed them out: they emerge from the data. A missing rating is estimated by the dot product of the two rows.

**Distrusting.** To measure the danger of inversion a single number is needed.

::: definizione Condition number
The **condition number** of an invertible matrix is $\kappa(A)=\dfrac{\sigma_1}{\sigma_n}=\lVert A\rVert\,\lVert A^{-1}\rVert$. We always have $\kappa\ge 1$, with equality for multiples of orthogonal matrices.
:::

::: legge Amplification of the relative error
If $A\vect{x}=\vect{b}$ and $A(\vect{x}+\vect{\delta})=\vect{b}+\vect{\beta}$, then $\dfrac{\lVert\vect{\delta}\rVert}{\lVert\vect{x}\rVert}\le\kappa(A)\,\dfrac{\lVert\vect{\beta}\rVert}{\lVert\vect{b}\rVert}$.
:::

::: lettura A circle of errors becomes a needle
{"w":460,"h":220,"items":[{"t":"poly","pts":[[122.0,110.0],[121.7,106.1],[121.0,102.2],[119.7,98.5],[118.0,95.0],[115.8,91.7],[113.2,88.8],[110.3,86.2],[107.0,84.0],[103.5,82.3],[99.8,81.0],[95.9,80.3],[92.0,80.0],[88.1,80.3],[84.2,81.0],[80.5,82.3],[77.0,84.0],[73.7,86.2],[70.8,88.8],[68.2,91.7],[66.0,95.0],[64.3,98.5],[63.0,102.2],[62.3,106.1],[62.0,110.0],[62.3,113.9],[63.0,117.8],[64.3,121.5],[66.0,125.0],[68.2,128.3],[70.8,131.2],[73.7,133.8],[77.0,136.0],[80.5,137.7],[84.2,139.0],[88.1,139.7],[92.0,140.0],[95.9,139.7],[99.8,139.0],[103.5,137.7],[107.0,136.0],[110.3,133.8],[113.2,131.2],[115.8,128.3],[118.0,125.0],[119.7,121.5],[121.0,117.8],[121.7,113.9]],"close":true,"c":"force2","w":2.4,"parte":"b"},{"t":"circle","p":[92,110,4.5],"c":"force2","parte":"b"},{"t":"poly","pts":[[418.0,174.0],[418.0,173.3],[417.5,172.1],[416.3,170.4],[414.5,168.3],[412.1,165.7],[409.1,162.7],[405.6,159.3],[401.5,155.5],[397.0,151.4],[392.0,146.9],[386.5,142.2],[380.7,137.2],[374.5,132.1],[368.1,126.7],[361.4,121.2],[354.5,115.7],[347.4,110.1],[340.3,104.5],[333.2,98.9],[326.0,93.4],[319.0,88.1],[312.0,82.9],[305.3,77.9],[298.8,73.2],[292.5,68.8],[286.6,64.6],[281.1,60.8],[276.0,57.4],[271.3,54.4],[267.2,51.8],[263.5,49.6],[260.5,47.9],[258.0,46.7],[256.0,46.0],[254.7,45.7],[254.0,46.0],[254.0,46.7],[254.5,47.9],[255.7,49.6],[257.5,51.7],[259.9,54.3],[262.9,57.3],[266.4,60.7],[270.5,64.5],[275.0,68.6],[280.0,73.1],[285.5,77.8],[291.3,82.8],[297.5,87.9],[303.9,93.3],[310.6,98.8],[317.5,104.3],[324.6,109.9],[331.7,115.5],[338.8,121.1],[346.0,126.6],[353.0,131.9],[360.0,137.1],[366.7,142.1],[373.2,146.8],[379.5,151.2],[385.4,155.4],[390.9,159.2],[396.0,162.6],[400.7,165.6],[404.8,168.2],[408.5,170.4],[411.5,172.1],[414.0,173.3],[416.0,174.0],[417.3,174.3]],"close":true,"c":"accent","w":2.4,"parte":"d"},{"t":"circle","p":[336,110,4.5],"c":"accent","parte":"d"},{"t":"arrow","p":[146,110,226,110],"c":"ax","w":2.8},{"t":"text","p":[184,98],"s":"A⁻¹","size":18,"i":true,"c":"ax"},{"t":"text","p":[92,166],"s":"error on b","size":14,"c":"force2","parte":"b"},{"t":"text","p":[262,204],"s":"error on x","size":14,"c":"accent","parte":"d"},{"t":"text","p":[417.3,134.9],"s":"÷ σₙ","size":17,"i":true,"c":"force3","parte":"p"},{"t":"text","p":[370.0,88.0],"s":"÷ σ₁","size":17,"i":true,"c":"force","parte":"g"},{"t":"text","p":[92,30],"s":"data","size":14,"c":"muted"},{"t":"text","p":[336,30],"s":"solutions","size":14,"c":"muted"}]}
---
$$\parte{d}{\text{relative error on }\vect{x}}\;\le\;\frac{\parte{g}{\sigma_1}}{\parte{p}{\sigma_n}}\cdot\parte{b}{\text{relative error on }\vect{b}}$$

[b] error on $\vect{b}$ : a small circle of possible values around the data
[g] $\sigma_1$ : the direction in which the way back reduces the error
[p] $\sigma_n$ : the direction in which the way back enlarges it the most
[d] error on $\vect{x}$ : a long, thin ellipse of possible solutions
:::

A rule of thumb: solving a system with $\kappa\approx 10^p$ we lose about $p$ decimal digits. An ordinary computer number has sixteen, and with $\kappa=10^{12}$ four remain.

| $\kappa(A)$ | Judgement | What to do |
|---|---|---|
| close to $1$ | excellent | proceed |
| $10^2$–$10^4$ | acceptable | look at the precision of the data |
| $10^8$ and beyond | bad | use QR or the decomposition, avoid $A^{\mathsf T}A$ |
| $10^{16}$ | indistinguishable from a matrix without an inverse | change the question |

When inversion is dangerous we give up part of the result. **Truncating** means ignoring the layers with $\sigma_i$ below a threshold. **Regularising** means replacing $\tfrac1{\sigma_i}$ with $\tfrac{\sigma_i}{\sigma_i^2+\alpha}$: for large $\sigma_i$ almost nothing changes, for small $\sigma_i$ the factor fades out gently.

::: approfondimento Deblurring of an image
A blurred photo is the sharp image multiplied by a matrix, which replaces every point with an average of its neighbours. Knowing the movement the matrix is known, and its inverse would seem to be enough. The result of that inverse is a sea of shapeless dots. Blurring erases fine details almost entirely, that is it has tiny singular values in those directions, and the way back enlarges them together with the noise of the sensor. With regularisation we obtain an image sharper than the photo and less sharp than the original. The Hubble telescope, launched with a defective mirror in 1990, was used for three years with techniques of this family, while waiting for the repair.
:::

## The proofs {#dimostrazione}

**The limit on the error.** By linearity $A\vect{\delta}=\vect{\beta}$, so $\vect{\delta}=A^{-1}\vect{\beta}$. The singular values of $A^{-1}$ are the inverses of those of $A$, and the largest is $\tfrac1{\sigma_n}$: $\lVert\vect{\delta}\rVert\le\tfrac1{\sigma_n}\lVert\vect{\beta}\rVert$. On the other hand $\lVert\vect{b}\rVert=\lVert A\vect{x}\rVert\le\sigma_1\lVert\vect{x}\rVert$, that is $\tfrac1{\lVert\vect{x}\rVert}\le\tfrac{\sigma_1}{\lVert\vect{b}\rVert}$. Multiplying the two inequalities we get the claim. $\square$

**The worst case is reached.** If $\vect{b}$ has the direction of $\vect{u}_1$ and the error $\vect{\beta}$ that of $\vect{u}_n$, then $\lVert\vect{x}\rVert=\tfrac{\lVert\vect{b}\rVert}{\sigma_1}$ and $\lVert\vect{\delta}\rVert=\tfrac{\lVert\vect{\beta}\rVert}{\sigma_n}$: the two inequalities become equalities. $\square$

**Why avoid the normal equations.** The eigenvalues of $A^{\mathsf T}A$ are the $\sigma_i^2$, so $\kappa(A^{\mathsf T}A)=\kappa(A)^2$. A problem that cost six digits costs twelve. $\square$

## Worked examples {#esempi}

::: esempio Compression of an image
For a photo of $1000\times 800$ pixels we store $50$ layers. How much do we save?

**The calculation.** $50\cdot(1000+800+1)=90\,050$ numbers instead of $800\,000$: about $11\%$.

**The break-even point.** The method pays off as long as $k<\tfrac{mn}{m+n+1}\approx 444$.

**When it works.** Large uniform areas and horizontal or vertical lines require few layers. A sharp diagonal requires very many, because every row differs from the others. The common image formats use other bases, designed for the eye and more economical.
:::

::: esempio Prediction of a rating
Two tendencies, adventure and romance. Three films contain them as follows: $(1;\,0)$, $(0.8;\,0.2)$, $(0;\,1)$. A user gave $2$ to the first film and $4$ to the third. What rating would she give to the second?

**The tastes.** The first and third films are “pure”, so her taste vector is $(2,4)$.

**The estimate.** $0.8\cdot2+0.2\cdot4=2.4$.

**The reality.** Nobody knows the tendencies in advance, and the table has more empty cells than full ones. We look for $F$ and $G$ that reproduce the known ratings well, and in that case the decomposition must be replaced by a procedure that ignores the gaps. The idea of low rank remains the engine of it all. A risk remains too: a system that proposes only what resembles the past gradually narrows the view.
:::

::: esempio Truncation of an unstable direction
For the system of the experiment, with the value $5.51$, compare the exact solution and the one with a single layer.

**The exact one.** $(0.92;\;1.10)$, very sensitive to the data.

**With one layer.** $\vect{v}_1\approx(0.773;\;0.634)$, $\sigma_1\approx 5.05$. Since the matrix is symmetric with a dominant positive eigenvalue, $\vect{u}_1=\vect{v}_1$, and $\vect{u}_1\cdot\vect{b}\approx 7.11$. The solution is $\tfrac{7.11}{5.05}\vect{v}_1\approx(1.09;\;0.89)$.

**The balance.** The residual in the equations is about one hundredth, as much as the uncertainty of the data. The truncated solution changes by one thousandth going from $5.5$ to $5.51$, the exact one by a tenth. We have exchanged a large, unpredictable imprecision for a small and certain one.
:::

```python A figure rebuilt layer by layer
from math import sqrt

figure = ["................", "....########....", "..##........##..", ".#...##..##...#.",
          ".#............#.", ".#..#......#..#.", ".#...######...#.", "..##........##..",
          "....########....", "................"]
A = [[1.0 if c == "#" else 0.0 for c in r] for r in figure]

def layer(A):
    v = [1 / (j + 1.7) for j in range(len(A[0]))]
    for _ in range(400):
        u = [sum(a * b for a, b in zip(r, v)) for r in A]
        v = [sum(r[j] * p for r, p in zip(A, u)) for j in range(len(v))]
        l = sqrt(sum(x * x for x in v)) or 1.0
        v = [x / l for x in v]
    u = [sum(a * b for a, b in zip(r, v)) for r in A]          # already contains sigma
    return u, v

rest, S, total = A, [[0.0] * 16 for _ in range(10)], sum(x for r in A for x in r)
for k in range(1, 6):
    u, v = layer(rest)
    S = [[s + p * q for s, q in zip(r, v)] for r, p in zip(S, u)]
    rest = [[a - p * q for a, q in zip(r, v)] for r, p in zip(rest, u)]
    share = 100 * (1 - sum(x * x for r in rest for x in r) / total)
    if k in (1, 3, 5):
        print(f"k = {k}   {share:.1f}%")
        print("\n".join("".join("#" if x > .5 else "." for x in r) for r in S))
>>> uscita
k = 1   58.5%
................
.#..########..#.
................
.....######.....
................
................
.#..########..#.
................
.#..########..#.
................
k = 3   90.6%
................
....########....
..##........##..
.#...##..##...#.
.#............#.
.#............#.
.#..########..#.
..##........##..
....########....
................
k = 5   100.0%
................
....########....
..##........##..
.#...##..##...#.
.#............#.
.#..#......#..#.
.#...######...#.
..##........##..
....########....
................
```

The first layer catches only the two prevailing directions, the third already shows a face, the fifth is exact: the figure is symmetric and has rank $5$. Storing it costs $5\cdot27=135$ numbers against $160$, a modest saving, because the drawing is small. The gain grows with size.

## Common mistakes {#errori}

::: errore Conditioning judged from the determinant
$0.1\,I$ in dimension $20$ has determinant $10^{-20}$ and condition number $1$: it can be inverted without any risk. The matrix of the experiment has determinant $-0.25$ and condition number $102$.
:::

::: errore Check by substitution
With an ill-conditioned matrix a very wrong solution can satisfy the equations almost perfectly. In the example two solutions that differ by about two tenths give constant terms equal to within about one hundredth.
:::

::: errore Conditioning attributed to the algorithm
The conditioning belongs to the problem. A perfect algorithm, with imprecise data, would give the same uncertainty. To improve we need other measurements, chosen so that the rows of the matrix point in clearly different directions.
:::

## Exercises {#esercizi}

::: esercizio Condition number of simple matrices [base]
Calculate $\kappa$ for $\begin{pmatrix}100&0\\0&0.5\end{pmatrix}$ and for a rotation.
>>> soluzione
**The diagonal one.** $\tfrac{100}{0.5}=200$.
---
**The rotation.** All the singular values are $1$, so $\kappa=1$. Rotations preserve errors without enlarging them, which is why reliable algorithms use them gladly.
:::

::: esercizio Advantageous number of layers [base]
An image is $600\times 400$. How many layers can be stored using at most one fifth of the original numbers?
>>> soluzione
**The limit.** $\tfrac{240\,000}5=48\,000$ numbers.
---
**The layers.** Each requires $1001$: $\tfrac{48\,000}{1001}\approx 47.95$, so $47$.
:::

::: esercizio Loss of significant digits [medio]
The data of a system have six reliable digits and $\kappa\approx 3\cdot10^4$. How many digits of the solution are credible? And if we go through the normal equations in a calculation with six digits?
>>> soluzione
**The loss.** $\log_{10}(3\cdot10^4)\approx 4.5$: one or two digits remain.
---
**With the normal equations.** $\kappa^2\approx 9\cdot10^8$: nine digits are lost out of six, that is the result is worthless.
:::

::: esercizio Tikhonov regularisation [medio]
With $\sigma_1=10$, $\sigma_2=0.01$ and $\alpha=0.01$ compare $\tfrac1{\sigma_i}$ and $\tfrac{\sigma_i}{\sigma_i^2+\alpha}$.
>>> soluzione
**The first.** $0.1$ against $\tfrac{10}{100.01}\approx 0.09999$: no practical difference.
---
**The second.** $100$ against $\tfrac{0.01}{0.0101}\approx 0.99$: the enlargement of the errors is reduced a hundred times.
---
**The transition.** The changeover happens around $\sigma=\sqrt\alpha=0.1$, which thus acts as a soft threshold.
:::

::: esercizio Optimal choice of two measurements [avanzato]
We can measure two combinations $\cos\theta_i\,x+\sin\theta_i\,y$ with $\theta_1=0$ and $\theta_2=\theta$ to be chosen. For which $\theta$ is the conditioning best, and what is it in general?
>>> soluzione
**The matrix.** $A=\begin{pmatrix}1&0\\\cos\theta&\sin\theta\end{pmatrix}$, $AA^{\mathsf T}=\begin{pmatrix}1&\cos\theta\\\cos\theta&1\end{pmatrix}$.
---
**The values.** Eigenvalues $1\pm|\cos\theta|$, so $\kappa=\sqrt{\tfrac{1+|\cos\theta|}{1-|\cos\theta|}}$.
---
**The best.** $\theta=90°$ gives $\kappa=1$. For $\theta=10°$, $\cos\theta\approx 0.985$ and $\kappa\approx 11.4$.
---
**The meaning.** Whoever locates a point with two antennas wants to see it from perpendicular directions. A satellite navigator chooses satellites spread across the sky for the same reason.
:::

## Did you get it? {#domande}

::: domanda Decay of the singular values and compression
The singular values of a $100\times 100$ matrix are $1,\,\tfrac12,\,\tfrac14,\,\tfrac18,\dots$, each half of the previous one. What can we say?
( ) It is easy to compress and to invert. | Inversion requires dividing by $2^{-99}$: with sixteen digits it is hopeless.
(x) It is easy to compress and terrible to invert. | Few layers are enough, and $\kappa=2^{99}$.
( ) It is hard to compress and easy to invert. | That would be the case with all similar values.
:::

::: domanda Scale invariance of the conditioning
All the equations of a system are multiplied by $1000$. What happens to $\kappa$?
(x) It stays the same. | All the singular values grow by the same factor, and the ratio is preserved.
( ) It grows a thousand times. | $\sigma_1$ grows, and so does $\sigma_n$.
( ) It decreases, because the numbers are larger. | The size of the numbers is irrelevant: what counts is their ratio.
:::

::: domanda Interpretation of latent factors
In a recommendation system the third latent factor has high values for very different films. What do we conclude?
( ) That the calculation is wrong. | The factor reduces the error on the ratings, and can do so without having a name.
(x) That a factor can mix several tendencies. | The method looks for orthogonal directions useful for rebuilding the data; the interpretation is our addition.
( ) That everyone likes those films. | A common liking would be in the first layer.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- Singular values that fall quickly: easy compression, dangerous inversion.
- $k$ layers cost $k(m+n+1)$ numbers.
- Latent factors are directions useful for rebuilding the data, obtained from the data themselves.
- $\kappa=\sigma_1/\sigma_n$ says how much the relative error can grow, and $\log_{10}\kappa$ how many digits are lost.
- Truncating and regularising give up what the data cannot tell.
:::

**Before this lesson**: [Computation of the decomposition and pseudoinverse](unit:decomposizione-ai-valori-singolari-3).

**After this lesson**: [Complex numbers and the tensor product](unit:spazi-complessi-e-prodotto-tensoriale-1).

**Further reading**: Y. Koren, R. Bell and C. Volinsky, “Matrix Factorization Techniques for Recommender Systems”, *Computer*, 2009; P. C. Hansen, *Discrete Inverse Problems*.

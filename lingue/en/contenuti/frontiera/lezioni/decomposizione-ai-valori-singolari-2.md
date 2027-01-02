---
unit: decomposizione-ai-valori-singolari-2
titolo: Factorisation and low-rank approximation
sottotitolo: Three factors, many layers, and the best approximation with few pieces
volume: Numerantia, galaxy of mathematics
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Summary of a sales table
A table contains the sales of a hundred products in fifty shops: five thousand numbers. Whoever looks at it senses that a large part is explained as follows: there are large and small shops, and products in high and low demand. Fifty numbers for the shops and a hundred for the products are then enough. How do we find the best description of this kind, and how much do we lose by settling for it?
:::

A table made of products “number of the shop times number of the product” is a matrix of rank $1$. The question asks for the matrix of rank $1$ nearest to the given one; if it is not enough, we add a second correction of the same kind, then a third. The singular value decomposition supplies all these corrections in order of importance, and a theorem assures us that no other method can do better.

## The idea in words {#idea}

::: idea A matrix is a sum of layers, from the most to the least important
Every pair of singular vectors, with its value, produces a very simple layer: a row of numbers repeated with different intensities. Superimposing all the layers we recover the exact matrix. Stopping at the first ones we obtain a simplified version, and the singular values left out say precisely how much has been lost.
:::

A portrait painter proceeds this way. With a few strokes the shape of the face is fixed, then the main shadows, then the details. At every step the portrait is already recognisable, and one can stop when it is enough.

The analogy has two limits.

- The painter chooses the strokes by taste. Here the choice is forced: each layer is the one that most reduces the remaining error.
- The strokes of a portrait can overlap and correct one another. The layers of the decomposition are perpendicular: adding one leaves those already drawn intact.

## The guided experiment {#esperimento}

::: previsione Best rank-one approximation
We want to approximate $A=\begin{pmatrix}3&0\\4&5\end{pmatrix}$ with a matrix of rank $1$. Which layer is the best?
( ) $\begin{pmatrix}0&0\\4&5\end{pmatrix}$, the row with the largest numbers.
( ) $\begin{pmatrix}3&0\\4&0\end{pmatrix}$, the first column.
(x) $\begin{pmatrix}1.5&1.5\\4.5&4.5\end{pmatrix}$
( ) All equivalent, because they have the same rank.
>>> esito
The errors, measured by the sum of the squares of the elements, are $9$ for the first, $25$ for the second, $2.25+2.25+0.25+0.25=5$ for the third. The value $5$ is $\sigma_2^2$, and no matrix of rank $1$ can go below it.
:::

::: laboratorio trasformazioni
{"vista":"assi","matrice":[[3,0],[2,2]],"angolo":15}
---
Find the pair of arrows with perpendicular images. Then imagine deleting the short axis of the ellipse: what remains, a segment, is the action of the best matrix of rank $1$.
:::

The matrix of the laboratory has $A^{\mathsf T}A=\begin{pmatrix}13&4\\4&4\end{pmatrix}$ and singular values close to $3.81$ and $1.57$. Deleting the short axis produces an error equal to its length: for every vector of length one the result shifts by at most $1.57$. If the short axis were one hundredth long, the simplified matrix would be almost indistinguishable from the original, although it has no inverse. The exact rank is fragile information; the singular values tell how close we are to losing one unit of it.

## The formalism {#formalismo}

::: legge Singular value decomposition
Every real matrix $A$ of size $m\times n$ can be written $A=U\Sigma V^{\mathsf T}$, with $U$ orthogonal $m\times m$, $V$ orthogonal $n\times n$ and $\Sigma$ of the same shape as $A$, with the singular values $\sigma_1\ge\sigma_2\ge\dots\ge 0$ on the diagonal and zeros elsewhere.
:::

The columns of $V$ are the right singular vectors, those of $U$ the left ones. Read from the right, the formula repeats the idea of the previous lesson: $V^{\mathsf T}$ brings the special arrows onto the axes, $\Sigma$ stretches, $U$ brings the axes to their final place.

::: lettura The sum of the layers
{"w":470,"h":186,"items":[{"t":"rect","vuoto":true,"p":[20,52,72,96],"c":"accent","r":3},{"t":"line","p":[44,52,44,148],"c":"accent","w":1},{"t":"line","p":[68,52,68,148],"c":"accent","w":1},{"t":"line","p":[20,76,92,76],"c":"accent","w":1},{"t":"line","p":[20,100,92,100],"c":"accent","w":1},{"t":"line","p":[20,124,92,124],"c":"accent","w":1},{"t":"text","p":[56,38],"s":"A","size":19,"i":true,"c":"accent"},{"t":"text","p":[108,105],"s":"=","size":20,"c":"ax"},{"t":"text","p":[136,105],"s":"σ₁","size":18,"i":true,"c":"force","parte":"s"},{"t":"rect","vuoto":true,"p":[160,52,24,96],"c":"force2","r":3,"parte":"u"},{"t":"line","p":[160,76,184,76],"c":"force2","w":1},{"t":"line","p":[160,100,184,100],"c":"force2","w":1},{"t":"line","p":[160,124,184,124],"c":"force2","w":1},{"t":"rect","vuoto":true,"p":[192,52,72,24],"c":"force3","r":3,"parte":"v"},{"t":"line","p":[216,52,216,76],"c":"force3","w":1},{"t":"line","p":[240,52,240,76],"c":"force3","w":1},{"t":"text","p":[172,170],"s":"u₁","size":17,"i":true,"c":"force2","parte":"u"},{"t":"text","p":[228,98],"s":"v₁ᵀ","size":17,"i":true,"c":"force3","parte":"v"},{"t":"text","p":[296,105],"s":"+ σ₂","size":18,"i":true,"c":"muted"},{"t":"rect","vuoto":true,"p":[320,52,24,96],"c":"muted","r":3},{"t":"line","p":[320,76,344,76],"c":"muted","w":1},{"t":"line","p":[320,100,344,100],"c":"muted","w":1},{"t":"line","p":[320,124,344,124],"c":"muted","w":1},{"t":"rect","vuoto":true,"p":[352,52,72,24],"c":"muted","r":3},{"t":"line","p":[376,52,376,76],"c":"muted","w":1},{"t":"line","p":[400,52,400,76],"c":"muted","w":1},{"t":"text","p":[332,170],"s":"u₂","size":17,"i":true,"c":"muted"},{"t":"text","p":[388,98],"s":"v₂ᵀ","size":17,"i":true,"c":"muted"},{"t":"text","p":[444,105],"s":"+ …","size":18,"c":"muted"}]}
---
$$A=\parte{s}{\sigma_1}\,\parte{u}{\vect{u}_1}\parte{v}{\vect{v}_1^{\mathsf T}}+\sigma_2\,\vect{u}_2\vect{v}_2^{\mathsf T}+\dots+\sigma_r\,\vect{u}_r\vect{v}_r^{\mathsf T}$$

[u] $\vect{u}_1$ : a column: how much each row counts in this layer (the shops)
[v] $\vect{v}_1^{\mathsf T}$ : a row: how much each column counts (the products)
[s] $\sigma_1$ : the intensity of the layer
:::

The number $r$ of non-zero singular values is the rank. The decomposition also contains the four subspaces linked to the matrix, each with an orthonormal basis ready.

| Vectors | They generate | Dimension |
|---|---|---|
| $\vect{u}_1,\dots,\vect{u}_r$ | the column space of $A$ | $r$ |
| $\vect{u}_{r+1},\dots,\vect{u}_m$ | the null space of $A^{\mathsf T}$, that is what $A$ never reaches | $m-r$ |
| $\vect{v}_1,\dots,\vect{v}_r$ | the row space of $A$ | $r$ |
| $\vect{v}_{r+1},\dots,\vect{v}_n$ | the null space of $A$ | $n-r$ |

To measure the distance between two matrices we use the **Frobenius norm**, the root of the sum of the squares of the elements: $\lVert A\rVert_F=\sqrt{\sum a_{ij}^2}=\sqrt{\sigma_1^2+\dots+\sigma_r^2}$.

::: legge Eckart-Young theorem
Let $A_k=\sum_{i=1}^{k}\sigma_i\vect{u}_i\vect{v}_i^{\mathsf T}$ be the sum of the first $k$ layers. Among all matrices $B$ of rank at most $k$, $A_k$ is the nearest to $A$, both with the norm of the greatest stretch and with the Frobenius norm: $\lVert A-A_k\rVert=\sigma_{k+1}$ and $\lVert A-A_k\rVert_F=\sqrt{\sigma_{k+1}^2+\dots+\sigma_r^2}$.
:::

The share $\tfrac{\sigma_1^2+\dots+\sigma_k^2}{\sigma_1^2+\dots+\sigma_r^2}$ says how much of the matrix, in sum of squares, is explained by the first $k$ layers.

::: approfondimento History of the decomposition
The decomposition was discovered separately by Beltrami in 1873, by Jordan in 1874, and then by Sylvester, Schmidt and Weyl, each starting from a different problem: bilinear forms, integral equations, inequalities among eigenvalues. Eckart and Young, in 1936, used it for psychology, trying to sum up tables of scores. It remained a theoretical tool until in the 1960s Golub, Kahan and Reinsch found a stable way of calculating it. Since then it has appeared in image compression, in search engines, in genetics, in robot vision. It is a frequent case in mathematics: an idea has been ready for a century when the computer capable of using it arrives.
:::

## The proofs {#dimostrazione}

**Existence.** From the previous lesson we have an orthonormal basis $\vect{v}_1,\dots,\vect{v}_n$ of eigenvectors of $A^{\mathsf T}A$ and, for the first $r$ with $\sigma_i>0$, the orthonormal vectors $\vect{u}_i=\tfrac1{\sigma_i}A\vect{v}_i$. If $r<m$ we complete them to an orthonormal basis of $\mathbb{R}^m$. By construction $A\vect{v}_i=\sigma_i\vect{u}_i$ for $i\le r$, and $A\vect{v}_i=\vect{0}$ for $i>r$, because $\lVert A\vect{v}_i\rVert^2=\lambda_i=0$. The two statements together are $AV=U\Sigma$, and multiplying on the right by $V^{\mathsf T}$ we get $A=U\Sigma V^{\mathsf T}$. $\square$

**The best approximation, with the norm of the greatest stretch.** The error $A-A_k$ has singular values $\sigma_{k+1},\sigma_{k+2},\dots$, hence norm $\sigma_{k+1}$. Now let $B$ be any matrix of rank at most $k$. Its null space has dimension at least $n-k$. The space generated by $\vect{v}_1,\dots,\vect{v}_{k+1}$ has dimension $k+1$. The sum of the dimensions is at least $n+1$, so the two spaces share a vector $\vect{x}$ of length one, $\vect{x}=\sum_{i\le k+1}c_i\vect{v}_i$ with $\sum c_i^2=1$. For it

$$\lVert(A-B)\vect{x}\rVert^2=\lVert A\vect{x}\rVert^2=\sum_{i\le k+1}\sigma_i^2c_i^2\ge\sigma_{k+1}^2.$$

Hence $\lVert A-B\rVert\ge\sigma_{k+1}$, and $A_k$ reaches the minimum. The case of the Frobenius norm requires one more step, due to Weyl, and leads to the same matrix. $\square$

## Worked examples {#esempi}

::: esempio Decomposition of a matrix of order two
Write $U$, $\Sigma$, $V$ and the layers of $A=\begin{pmatrix}3&0\\4&5\end{pmatrix}$.

**The ingredients.** $\sigma_1=3\sqrt5$, $\sigma_2=\sqrt5$; $\vect{v}_1=\tfrac1{\sqrt2}(1,1)$, $\vect{v}_2=\tfrac1{\sqrt2}(1,-1)$; $\vect{u}_1=\tfrac1{\sqrt{10}}(1,3)$, $\vect{u}_2=\tfrac1{\sqrt{10}}(3,-1)$.

**The layers.** $\sigma_1\vect{u}_1\vect{v}_1^{\mathsf T}=\tfrac32\begin{pmatrix}1&1\\3&3\end{pmatrix}$ and $\sigma_2\vect{u}_2\vect{v}_2^{\mathsf T}=\tfrac12\begin{pmatrix}3&-3\\-1&1\end{pmatrix}$, because $\tfrac{3\sqrt5}{\sqrt{20}}=\tfrac32$ and $\tfrac{\sqrt5}{\sqrt{20}}=\tfrac12$.

**The sum.** $\begin{pmatrix}1.5+1.5&1.5-1.5\\4.5-0.5&4.5+0.5\end{pmatrix}=\begin{pmatrix}3&0\\4&5\end{pmatrix}$. The first layer explains $\tfrac{45}{50}=90\%$ of the sum of the squares.
:::

::: esempio Rank-one matrix
The sales are $A=\begin{pmatrix}2&4\\1&2\\3&6\end{pmatrix}$, shops as rows and products as columns. Find the decomposition.

**The observation.** The second column is twice the first: rank $1$, a single layer. $A=(2,1,3)^{\mathsf T}(1,2)$.

**The normal form.** The lengths are $\sqrt{14}$ and $\sqrt5$: $\sigma_1=\sqrt{70}\approx 8.37$, $\vect{u}_1=\tfrac1{\sqrt{14}}(2,1,3)$, $\vect{v}_1=\tfrac1{\sqrt5}(1,2)$.

**The check.** The sum of the squares of $A$ is $4+16+1+4+9+36=70$. The shops are in the ratio $2:1:3$, the products $1:2$, and six numbers are reduced to five. With large tables the saving becomes enormous.
:::

::: esempio Error of a truncation
A $100\times 50$ matrix has singular values $80,\,20,\,5,\,2$ and then only values smaller than $0.1$. How many layers are needed to explain $99\%$ of the sum of the squares, and how many numbers must be stored?

**The sum.** $6400+400+25+4=6829$; the remaining $46$ values add less than $0.5$.

**The shares.** One layer: $93.7\%$. Two: $\tfrac{6800}{6829}\approx 99.6\%$. Two are enough.

**The memory.** Each layer requires $100+50+1=151$ numbers: in all $302$ instead of $5000$.
:::

## Common mistakes {#errori}

::: errore Omission of the transposition of $V$
In the product $V^{\mathsf T}$ appears, with the right singular vectors as rows. Many programs return the transpose directly: it is best to check by multiplying the three factors.
:::

::: errore Independent signs of the singular vectors
Changing the sign of both, the layer stays the same; changing only one, the layer is reversed. This is why we calculate $\vect{u}_i=\tfrac1{\sigma_i}A\vect{v}_i$, without looking for it separately.
:::

::: errore Meaning attributed to every component
The layers are the best for reducing the error, and perpendicularity forces them to contain mixed signs. The first often has a clear interpretation, the next ones are corrections, which can mix several causes.
:::

## Exercises {#esercizi}

::: esercizio Decomposition of a singular matrix [base]
Find the decomposition of $\begin{pmatrix}2&2\\1&1\end{pmatrix}$.
>>> soluzione
**The product.** $(2,1)^{\mathsf T}(1,1)$: rank $1$.
---
**The value.** $\sigma_1=\sqrt5\cdot\sqrt2=\sqrt{10}$, and the sum of the squares is $4+4+1+1=10$.
---
**The vectors.** $\vect{u}_1=\tfrac1{\sqrt5}(2,1)$, $\vect{v}_1=\tfrac1{\sqrt2}(1,1)$; $\sigma_2=0$.
:::

::: esercizio Share preserved by the first components [base]
The singular values are $12,\,5,\,1$. What part of the sum of the squares do the first two layers explain, and what is $\lVert A-A_2\rVert_F$?
>>> soluzione
**The share.** $\tfrac{144+25}{170}\approx 99.4\%$.
---
**The error.** Only $\sigma_3$ remains: it equals $1$.
:::

::: esercizio Complete decomposition [medio]
Write the decomposition of $A=\begin{pmatrix}2&2\\-1&1\end{pmatrix}$ and the best approximation of rank $1$.
>>> soluzione
**On the right.** $A^{\mathsf T}A=\begin{pmatrix}5&3\\3&5\end{pmatrix}$: $\sigma_1=2\sqrt2$ with $\tfrac1{\sqrt2}(1,1)$, $\sigma_2=\sqrt2$ with $\tfrac1{\sqrt2}(1,-1)$.
---
**On the left.** $\vect{u}_1=\tfrac1{2\sqrt2}\cdot\tfrac1{\sqrt2}(4,0)=(1,0)$ and $\vect{u}_2=\tfrac1{\sqrt2}\cdot\tfrac1{\sqrt2}(0,-2)=(0,-1)$.
---
**The first layer.** $2\sqrt2\,(1,0)^{\mathsf T}\tfrac1{\sqrt2}(1,1)=\begin{pmatrix}2&2\\0&0\end{pmatrix}$. Here the best layer is precisely the first row, because the two rows are perpendicular.
:::

::: esercizio Orthogonal and symmetric cases [medio]
Describe the singular value decomposition of an orthogonal matrix $Q$ and of a symmetric one with eigenvalues $5$ and $-2$.
>>> soluzione
**The orthogonal one.** $Q=Q\,I\,I^{\mathsf T}$: all the singular values are $1$. No layer is more important than the others.
---
**The symmetric one.** $A=5\vect{q}_1\vect{q}_1^{\mathsf T}-2\vect{q}_2\vect{q}_2^{\mathsf T}$. The singular values must be positive: $5$ and $2$, with $\vect{u}_2=-\vect{q}_2$ and $\vect{v}_2=\vect{q}_2$.
:::

::: esercizio Distance to the nearest singular matrix [avanzato]
$A$ is square and invertible. How large, at least, is a change $E$ that makes $A+E$ non-invertible? Apply the result to $\begin{pmatrix}3&0\\4&5\end{pmatrix}$.
>>> soluzione
**The translation.** $A+E$ has no inverse when it has rank at most $n-1$. We look for the distance of $A$ from the matrices of that rank.
---
**The theorem.** Eckart-Young with $k=n-1$: the distance is $\sigma_n$, the smallest singular value.
---
**The example.** $\sigma_2=\sqrt5\approx 2.24$. The smallest change is $-\sigma_2\vect{u}_2\vect{v}_2^{\mathsf T}=\tfrac12\begin{pmatrix}-3&3\\1&-1\end{pmatrix}$.
---
**The comparison with the determinant.** $\det A=15$ says nothing about the distance: $\begin{pmatrix}1000&0\\0&0.015\end{pmatrix}$ has the same determinant, and is $0.015$ away from a matrix without an inverse.
:::

## Did you get it? {#domande}

::: domanda Rank from the singular values
A $5\times 3$ matrix has singular values $7,\,2,\,0$. What is the rank, and how large is the null space?
(x) Rank $2$, null space of dimension $1$. | Two non-zero values, and $3-2=1$.
( ) Rank $3$, zero null space. | The zero counts as a lost direction.
( ) Rank $2$, null space of dimension $3$. | The null space lies in the starting space, which has dimension $3$; $5-2=3$ is the dimension of the null space of $A^{\mathsf T}$.
:::

::: domanda Increase of the rank of an approximation
You have already calculated $A_3$ and want $A_4$. What must you do?
( ) Recalculate the first three layers. | The layers are perpendicular and stay the same.
(x) Add $\sigma_4\vect{u}_4\vect{v}_4^{\mathsf T}$. | The squared error drops by exactly $\sigma_4^2$.
( ) Look for the best matrix of rank $4$ by trying many combinations. | The theorem gives the answer without trials.
:::

::: domanda Nearly equal singular values
The singular values of a matrix are $10.2;\;10.1;\;9.9;\;9.8$. What can we say about compression?
( ) Two layers are enough, because the values are large. | What counts is the comparison between them: two layers explain about half.
( ) The rank is $1$. | The rank is $4$, because four values are different from zero.
(x) With few layers much is lost. | Each layer counts as much as the others, and removing one costs a quarter of the sum of the squares.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- Every matrix can be written $A=U\Sigma V^{\mathsf T}$: rotate, stretch, rotate.
- It is also a sum of layers of rank $1$, in order of importance.
- The first $k$ layers give the best approximation of rank $k$, with error $\sigma_{k+1}$.
- The rank is the number of non-zero singular values.
- The smallest singular value measures the distance from the matrices without an inverse.
:::

**Before this lesson**: [Singular values and vectors](unit:decomposizione-ai-valori-singolari-1).

**After this lesson**: [Computation of the decomposition and pseudoinverse](unit:decomposizione-ai-valori-singolari-3).

**Further reading**: G. W. Stewart, “On the Early History of the Singular Value Decomposition”, *SIAM Review*, 1993; C. Eckart and G. Young, “The Approximation of One Matrix by Another of Lower Rank”, *Psychometrika*, 1936.

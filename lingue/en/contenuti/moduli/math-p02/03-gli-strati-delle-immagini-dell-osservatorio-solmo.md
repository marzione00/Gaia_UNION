---
id: m03
titolo: The image layers of the Solmo observatory
sottotitolo: An advanced chapter on the directions that a transformation favours, starting from the first expedition’s archive of images; eigenvectors and eigenvalues, an average that is repeated and converges along an eigenvector, the decomposition of an image into layers ordered by importance and the principal components of a cloud of measurements
tipo: capitolo
livello: approfondisci
minuti: 50
luogo: sito:osservatorio
concetti: eigenvectors and eigenvalues; linear recurrences; singular value decomposition; principal components; bases and linear independence; norms and distances
fonti: Matematica di base, course book, advanced topic P02 “Vettori, matrici, dati e vincoli”, paragraphs “Direzioni che la trasformazione riconosce”, “Fibonacci e la crescita lungo un autovettore”, “Due basi ortonormali per una sola trasformazione”, “Trattenere i primi strati e misurare la perdita” and “Le stesse direzioni in una nuvola di misure”, and problems AV-P02.04–AV-P02.06; the images and their values are invented
---
## An archive to be made lighter {#archivio}

At the Observatorium Solmo the first expedition measured the planet’s year, {{year|0}} Earth days, and its distance from the star. The dome has collapsed, and the telescope has been taken to the colony {{colonia}}. The archives remain: thousands of images of the sky and of the auroras, each a grid of numbers that indicate the brightness of the pixels. Lamberto Lucchesini has to transfer them to the colony’s memory, which in a sealed settlement is as precious as air, and he would like to keep what is essential while taking up less space. Romilda Ferracuti proposes starting from a simpler question: which directions does a transformation leave unchanged?

## Directions that a transformation recognises {#autovettori}

The matrix
$$A=\begin{pmatrix}2&1\\1&2\end{pmatrix}$$
sends the vector $(x,y)$ to $(2x+y,\,x+2y)$. Almost every vector changes both direction and length: $(1,0)$ becomes $(2,1)$. Two directions are exceptions. The vector $(1,1)$ becomes $(3,3)$, that is three times itself; the vector $(1,-1)$ becomes $(1,-1)$, unchanged. A non-zero vector $v$ for which $Av=\lambda v$ is called an eigenvector, and the number $\lambda$ an eigenvalue. Here the eigenvalues are 3 and 1.

Fosca Benvenuti asks why the zero vector is excluded. Romilda answers that $A\cdot0=\lambda\cdot0$ holds for any $\lambda$, and would therefore leave the direction undetermined. Every vector is written as a combination of the two eigenvectors: $(x,y)=\tfrac{x+y}{2}(1,1)+\tfrac{x-y}{2}(1,-1)$. In these coordinates the transformation is simple: it multiplies the first component by 3 and leaves the second as it is. The eigenvectors form a basis in which the matrix acts separately on each direction.

## An average that is repeated {#ricorrenza}

Lamberto brings an example from the weather stations. To reduce the noise of the measurements, a program used in one of the stations replaces each new value with the average of the two previous values of the series, and repeats the operation at every step: $x_{n+1}=\tfrac12(x_n+x_{n-1})$. Starting from $x_0=0$ and $x_1=3$ we obtain 1.5, then 2.25, then 1.875, then 2.0625: the values oscillate and seem to approach 2.

The state of the recurrence is a pair, because each term depends on the two previous ones. The pair $(x_{n+1},x_n)$ is obtained from $(x_n,x_{n-1})$ by multiplying by the matrix
$$M=\begin{pmatrix}\tfrac12&\tfrac12\\1&0\end{pmatrix}.$$
The eigenvalues of $M$ are the roots of $\lambda^2-\tfrac12\lambda-\tfrac12=0$, that is $1$ and $-\tfrac12$, with eigenvectors $(1,1)$ and $(-\tfrac12,1)$. The initial state is decomposed along the two eigenvectors; at each step the first component stays the same, the second is multiplied by $-\tfrac12$, changing sign and halving. After many steps only the component along $(1,1)$ is left: all the terms approach one and the same number. Fosca observes that the same analysis holds for any linear recurrence of this type, such as the Fibonacci one, where the larger eigenvalue, the golden ratio, exceeds 1 and makes the terms grow instead of stopping them.

To find that number Fosca looks for a quantity that does not change. The sum $x_{n+1}+\tfrac12x_n$ stays the same at every step, because $x_{n+2}+\tfrac12x_{n+1}=\tfrac12(x_{n+1}+x_n)+\tfrac12x_{n+1}=x_{n+1}+\tfrac12x_n$. At the beginning it is $3+0=3$; at the end, if all the terms are $L$, it is $\tfrac32L$. So $L=2$: the limit is $(x_0+2x_1)/3$, a weighted mean that gives more importance to the last initial reading. The eigenvalue 1 explains why there is a limit, the negative one, smaller than 1 in absolute value, explains the oscillation that dies away.

## Why the two directions are perpendicular {#simmetrica}

Fosca notes that $(1,1)$ and $(1,-1)$ are perpendicular, and asks whether it is by chance. Romilda answers that it depends on the symmetry of the matrix: $A$ is equal to its transpose, that is to the matrix obtained by swapping rows and columns. If $Au=\lambda u$ and $Av=\mu v$, the scalar product $(Au)\cdot v$ can be calculated in two ways. On the one hand it is $\lambda\,(u\cdot v)$. On the other, by symmetry, it is equal to $u\cdot(Av)=\mu\,(u\cdot v)$. So $(\lambda-\mu)\,(u\cdot v)=0$, and when the eigenvalues are different the scalar product is zero: the eigenvectors are perpendicular. For symmetric matrices more is true, and it is assumed here without a general proof: there is always a basis of eigenvectors of length 1, perpendicular to one another, with real eigenvalues. The matrix $M$ of the repeated average, instead, lacks symmetry, and its eigenvectors $(1,1)$ and $(-\tfrac12,1)$ form an angle that is not a right angle.

## An image as a sum of layers {#strati}

A greyscale image with $m$ rows and $n$ columns is a matrix of $mn$ numbers. A matrix of the form $u\,v^{T}$, the product of a column $u$ of $m$ numbers and a row $v^{T}$ of $n$ numbers, has all its columns proportional to $u$: it has rank 1, and describes a very simple layer, in which a vertical profile is modulated by a horizontal profile. $m+n$ numbers are enough to describe it.

Romilda states the result that makes compression possible. Every matrix $A$ is written as a sum of layers of rank 1,
$$A=\sigma_1u_1v_1^{T}+\sigma_2u_2v_2^{T}+\dots+\sigma_ru_rv_r^{T},$$
where the vectors $u_i$ have length 1 and are perpendicular to one another, and so are the $v_i$, and the numbers $\sigma_1\ge\sigma_2\ge\dots\ge\sigma_r>0$, called singular values, measure the importance of each layer. It is the singular value decomposition. Keeping the first $k$ layers gives the matrix $A_k$, and a theorem proved by Carl Eckart and Gale Young in 1936 guarantees that no matrix of rank $k$ is closer to $A$, if the distance is measured with the Frobenius norm, the square root of the sum of the squares of the differences over all the pixels. The error is
$$\|A-A_k\|_F=\sqrt{\sigma_{k+1}^2+\dots+\sigma_r^2}.$$

To see the decomposition in the smallest case, the class takes the matrix with rows $(3,0)$ and $(0,1)$. Its layers are evident: $3\,e_1e_1^{T}$ and $1\,e_2e_2^{T}$, with singular values 3 and 1. Keeping the first layer gives the matrix with rows $(3,0)$ and $(0,0)$, with Frobenius error 1. Fosca then tries the matrix with rows $(3,0)$ and $(0,-1)$, and wonders whether a singular value can be negative. Romilda says no: the sign moves into one of the profiles, writing the second layer as $1\cdot e_2\,(-e_2)^{T}$, and the singular values are still 3 and 1. Singular values measure how much the matrix stretches, and a length is always positive or zero.

Lamberto applies the result to an image of an aurora with 100 rows and 150 columns, that is 15,000 numbers. Its main singular values are 20, 8, 5 and 2, and the others are negligible. The sum of the squares, which Romilda calls the energy of the image, is $400+64+25+4=493$. The first layer preserves 81% of the energy, the first two 94%, the first three 99.2%. The Frobenius errors are $\sqrt{93}\approx9.6$, $\sqrt{29}\approx5.4$ and $2$. Each layer requires $m+n+1=251$ numbers, the two profiles and the singular value: with two layers 502 numbers are enough instead of 15,000, about 3%.

Fosca asks what is lost. Romilda answers that the weak layers are lost, which often correspond to fine details and to noise; which loss is acceptable depends on the use. To recognise the shape of an aurora two layers may be enough, to measure a faint star in a corner of the image perhaps not.

## The same directions in a cloud of measurements {#componenti}

The same decomposition serves for data. Brunella Zanardelli, the researcher of the outpost, has measured two quantities for four meteorites, already expressed in comparable units and centred, that is with the mean of each column subtracted: $(3,1)$, $(1,3)$, $(-1,-3)$, $(-3,-1)$. Arranged in the rows of a matrix $X$, the measurements form a cloud of points. Brunella looks for the direction along which the cloud is most elongated, the one that best sums up the data with a single number per meteorite.

For a unit direction $v$, the projections of the points are the components of $Xv$, and the sum of their squares is $v^{T}X^{T}Xv$. Here
$$X^{T}X=\begin{pmatrix}20&12\\12&20\end{pmatrix},$$
with eigenvectors $(1,1)$ and $(1,-1)$ and eigenvalues 32 and 8. The best direction is $(1,1)/\sqrt2$, and the projections on it preserve $32/40=80\%$ of the sum of the squares of the distances from the centre. Projecting on the best direction is equivalent to minimising the sum of the squares of the perpendicular distances of the points from the line, because the two sums, by Pythagoras’ theorem, always give the total. It is the principle of principal component analysis.

Fosca returns to her favourite question. If the second quantity were measured in a unit ten times smaller, its numbers would become ten times larger, and the best direction would bend almost entirely towards it. The principal components depend on the units, and when the coordinates have different units a scale must first be stated for each. Romilda stresses that this choice belongs to the model, and should be written beside the result.

## What remains {#bilancio}

An eigenvector is a direction that the transformation preserves, and its eigenvalue says by how much it stretches it. In a basis of eigenvectors a linear recurrence separates into independent components, and the eigenvalues decide which grow, which stay and which die away. The singular value decomposition writes every matrix as a sum of layers of rank 1 ordered by importance, and keeping the first layers gives the best approximation of fixed rank, with an error that can be calculated from the discarded singular values. The principal components are the directions of maximum spread of a cloud of data, and they depend on the units chosen. Lamberto compresses the archive with a number of layers chosen image by image.

## Check questions {#controllo}

::: esercizio Eigenvectors of a diagonal matrix [avanzato]
Find the eigenvectors and eigenvalues of $\begin{pmatrix}3&0\\0&-2\end{pmatrix}$ and describe the effect of the transformation on the grid.
>>> soluzione
$(1,0)$ with eigenvalue 3 and $(0,1)$ with eigenvalue $-2$. The grid is stretched 3 times horizontally, stretched 2 times and flipped vertically.
:::

::: esercizio The limit of the repeated average [avanzato]
With $x_{n+1}=\tfrac12(x_n+x_{n-1})$, $x_0=10$ and $x_1=4$, work out the limit using the quantity that stays constant, and check with the first terms.
>>> soluzione
$x_1+\tfrac12x_0=9$ stays constant, so $\tfrac32L=9$ and $L=6$. The terms are 10, 4, 7, 5.5, 6.25, 5.875: they approach 6.
:::

::: esercizio How many layers [avanzato]
For the image of the aurora with singular values 20, 8, 5, 2, what is the minimum number of layers for a Frobenius error of at most 3? How many numbers does it require?
>>> soluzione
With two layers the error is $\sqrt{29}\approx5.4$, with three it is $2\le3$. Three layers are needed, that is $3\cdot251=753$ numbers.
:::

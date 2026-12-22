---
id: m07
titolo: Three identities under the Zaza monolith
sottotitolo: Three complete proofs, with the statement separate from the proof; the inversion formula of the discrete Fourier transform with Parseval’s identity, the theorem that turns circular convolution into a product, and the stability condition of the explicit scheme for diffusion with the maximum principle
tipo: dimostrazione
livello: approfondisci
minuti: 50
luogo: raro:inselberg
concetti: roots of unity and orthogonality; reconstruction and Parseval's identity; convolution and product of polynomials; explicit scheme and stability condition; discrete Fourier transform
fonti: Matematica di base, course book, advanced topic P09 “Onde, frequenze e ricostruzione”, paragraphs “Somme che si cancellano per simmetria”, “Quattro campioni, quattro frequenze”, “La stessa energia in coordinate diverse”, “Moltiplicare polinomi attraverso le frequenze” and “Conservare la quantità mentre diminuiscono i contrasti”; the halt under the monolith is invented
---
## Slabs that come away {#monolite}

The Zaza monolith is a block of granite 51 metres high and 182 long, left standing while erosion carried away the rocks around it, which were more fractured. At the base the rock bears a pressure of about 1.6 megapascals; relieved of the weight of the eroded rocks, the surface expands slightly and comes away in curved slabs, one after another. Gelsomina Rapisarda’s class shelters in the shade of the wall during an excursion from the colony {{colonia}}, in the hottest hours of the long day. Olindo Ceccarelli asks to complete three proofs that in the chapters had been left as sketches.

## First proof: returning to the samples without losing energy {#inversione}

**Statement.** Let $x_0,\dots,x_{N-1}$ be a sequence of complex numbers and let $X_k=\sum_jx_je^{-2\pi ikj/N}$ be its discrete transform. Then, for every $j$,
$$x_j=\frac1N\sum_{k=0}^{N-1}X_ke^{2\pi ikj/N},\qquad\sum_{j=0}^{N-1}|x_j|^2=\frac1N\sum_{k=0}^{N-1}|X_k|^2.$$

**Proof.** We begin from the relation of the roots of unity: for an integer $m$, the sum $\sum_{k=0}^{N-1}e^{2\pi ikm/N}$ is $N$ if $N$ divides $m$, because every term is 1, and is zero otherwise, because it is a geometric sum of ratio $e^{2\pi im/N}\ne1$ whose $N$-th power is equal to 1. Substituting the definition of the coefficients in the right-hand side of the first formula, with an index $h$ for the samples, and exchanging the two finite sums, we obtain
$$\frac1N\sum_hx_h\sum_ke^{2\pi ik(j-h)/N}.$$
For $h$ and $j$ between 0 and $N-1$ the number $N$ divides $j-h$ only if $h=j$, so the inner sum is $N$ for $h=j$ and zero in the other cases, and $x_j$ is left. For the second formula we write $|X_k|^2=X_k\overline{X_k}=\sum_j\sum_hx_j\overline{x_h}e^{2\pi ik(h-j)/N}$, sum over $k$ and exchange the sums: the sum over $k$ again selects the terms with $h=j$, each multiplied by $N$. We obtain $\sum_k|X_k|^2=N\sum_j|x_j|^2$.

Olindo checks the formulas on $x=(1,0,-1,0)$, with transform $(0,2,0,2)$: the inverse gives $\frac14(2i^j+2(-i)^j)=\cos(\pi j/2)$, and the energies are 2 and $8/4$. Gelsomina stresses that the proof holds for any sequence, regular or irregular, because it is an identity between finite sums. She adds a geometrical reading: the transform is the product by a matrix whose columns are the oscillations $u_k$, perpendicular in pairs and all of length $\sqrt N$. Divided by $\sqrt N$, the matrix preserves lengths and angles like a rotation in the complex space with $N$ dimensions; Parseval’s identity says precisely this, and the factor $1/N$ comes from the normalisation chosen.

## Second proof: convolution becomes a product {#convoluzione}

**Statement.** Let $a$ and $b$ be two sequences of length $N$, with transforms $A$ and $B$, and let $c_j=\sum_ra_rb_{(j-r)\bmod N}$ be their circular convolution. Then the transform of $c$ is the product term by term: $C_k=A_kB_k$.

**Proof.** By definition, setting $\omega=e^{-2\pi i/N}$,
$$C_k=\sum_jc_j\omega^{kj}=\sum_j\sum_ra_rb_{(j-r)\bmod N}\,\omega^{kj}.$$
We replace the index $j$ by $s=(j-r)\bmod N$. For every fixed $r$, when $j$ runs through all the indices from 0 to $N-1$ so does $s$, once each. Since $\omega^N=1$, we have $\omega^{kj}=\omega^{k(r+s)}=\omega^{kr}\omega^{ks}$, even when $r+s$ exceeds $N-1$. The double sum therefore separates into the product
$$C_k=\Big(\sum_ra_r\omega^{kr}\Big)\Big(\sum_sb_s\omega^{ks}\Big)=A_kB_k.$$

Gelsomina obtains from it the method for multiplying polynomials. The coefficients of the product of two polynomials are the ordinary convolution of their coefficients. If the length $N$ is at least the sum of the degrees plus one, and the sequences are completed with zeros, no term returns circularly to the beginning, and the circular convolution coincides with the ordinary one. For $1+2x$ and $3+x$, with $N=4$, the sequences $(1,2,0,0)$ and $(3,1,0,0)$ give $(3,7,2,0)$, that is $3+7x+2x^2$. With $N=2$ the term of degree two would be added to the constant term, and we would obtain $(5,7)$. Olindo checks the theorem on the numbers: the transforms of $(1,2,0,0)$ and of $(3,1,0,0)$ are $(3,\,1-2i,\,-1,\,1+2i)$ and $(4,\,3-i,\,2,\,3+i)$, and their products are $12$, $1-7i$, $-2$ and $1+7i$. The transform of $(3,7,2,0)$, calculated directly, gives the same four numbers: for example $C_1=3-7i-2=1-7i$. With the fast algorithm, which calculates a transform with a number of operations proportional to $N\log_2N$, the product of two polynomials of high degree becomes much faster than the direct calculation, which requires a number of operations proportional to $N^2$.

## Third proof: a scheme that does not amplify {#stabilita}

**Statement.** On the periodic grid of $N$ points, the scheme $u_j^{n+1}=(1-2r)u_j^n+r\,u_{j-1}^n+r\,u_{j+1}^n$ multiplies the component of frequency $\theta=2\pi k/N$ by the factor $g(\theta)=1-4r\sin^2(\theta/2)$. For $r\ge0$ all the factors have absolute value at most 1 if and only if $r\le\frac12$. In this case the maximum principle holds too: every new value is between the minimum and the maximum of the previous values.

**Proof.** We apply the scheme to the component $u_j^n=e^{ij\theta}$. The two neighbours are $e^{i(j\mp1)\theta}=e^{ij\theta}e^{\mp i\theta}$, and the new value is
$$e^{ij\theta}\big(1-2r+r(e^{-i\theta}+e^{i\theta})\big)=e^{ij\theta}\big(1-2r+2r\cos\theta\big)=e^{ij\theta}\big(1-4r\sin^2(\theta/2)\big),$$
by the formula $1-\cos\theta=2\sin^2(\theta/2)$. Since $0\le\sin^2(\theta/2)\le1$, with $r\ge0$ the factor $g$ does not exceed 1, and its minimum value, reached for the alternating component with $\theta=\pi$, is $1-4r$. This value is greater than or equal to $-1$ if and only if $r\le\frac12$. For the maximum principle: if $0\le r\le\frac12$, the three weights $1-2r$, $r$, $r$ are non-negative and add up to 1, so the new value is a weighted mean of the three previous ones and lies between their minimum and their maximum.

Olindo works out some values of the factor for $r=\frac14$: it is 1 for the constant component, about 0.93 for an oscillation of twelve points, that is with $\theta=\pi/6$, and 0 for the alternating component, which is cancelled in a single step. With $r=\frac12$ the factor of the alternating component is $-1$: its modulus stays constant and the sign changes at every step, on the border between stability and instability. Then he checks the threshold with $r=\frac34$: the alternating component is multiplied by $1-3=-2$, and a profile that is initially almost smooth, with a small alternating disturbance, develops oscillations that double at every step. Gelsomina adds that the conservation of the sum holds for every $r$, because the constant component, with $\theta=0$, has factor 1: the unstable scheme conserves the total quantity while destroying its distribution.

Gelsomina compares the factor of the scheme with that of the continuous equation. In the heat equation a component of spatial frequency $\kappa$ is multiplied, in a time $\Delta t$, by $e^{-D\kappa^2\Delta t}$, always between 0 and 1. On the grid, with $\theta=\kappa\,\Delta x$, the factor of the scheme is $1-4r\sin^2(\theta/2)$, which for small $\theta$ is about $1-r\theta^2=1-D\kappa^2\Delta t$, the first two terms of the expansion of the exponential. For low frequencies the scheme imitates diffusion well; for those close to the highest that can be represented it moves away from it, and the condition on $r$ serves precisely to prevent it from amplifying them.

## What remains {#bilancio}

The three proofs rest on the same relation: the sum of the roots of unity, which is $N$ or zero. It makes the transform invertible and guarantees that it conserves energy, separates convolution into a product of transforms and allows us to calculate the factor by which a numerical scheme multiplies every frequency. Once a problem has been written in the coordinates of the frequencies, every component is dealt with on its own account.

## Check questions {#controllo}

::: esercizio An inverse of two samples [base]
For $N=2$ and $x=(3,1)$, work out the transform and check the inversion formula and Parseval’s identity.
>>> soluzione
$X_0=3+1=4$ and $X_1=3-1=2$. The inverse gives $x_0=\frac12(4+2)=3$ and $x_1=\frac12(4-2)=1$. The energies are $9+1=10$ and $(16+4)/2=10$.
:::

::: esercizio A product with zeros [medio]
What minimum length is needed to obtain with circular convolution the product of two polynomials of degrees 3 and 4? What happens with a length of 6?
>>> soluzione
The product has degree 7 and eight coefficients, so $N\ge8$ is needed. With $N=6$ the coefficients of degree 6 and 7 would be added to those of degree 0 and 1.
:::

::: esercizio The factor for a quarter of a turn [medio]
With $r=\frac12$, what is the factor $g(\theta)$ for $\theta=\pi/2$ and for $\theta=\pi$?
>>> soluzione
$g(\pi/2)=1-2\sin^2(\pi/4)=1-1=0$ and $g(\pi)=1-2=-1$: the alternating component keeps its modulus and changes sign at every step, at the limit of stability.
:::

---
id: m07
titolo: The proofs in the shade of the Osza monolith
sottotitolo: Three complete proofs, with the statement separate from the proof; Chebyshev’s inequality with the law of large numbers for independent trials, Gibbs’ inequality with the maximum of the entropy, and the product of generating polynomials for the sum of independent variables
tipo: dimostrazione
livello: approfondisci
minuti: 50
luogo: raro:inselberg
concetti: variance and independence; Chebyshev's inequality; law of large numbers; self-information and entropy; relative divergence; generating polynomials and convolution
fonti: Matematica di base, course book, advanced topic P07 “Probabilità, informazione e fenomeni collettivi”, paragraphs “Valore atteso e varianza come medie del modello”, “Le distribuzioni si moltiplicano come polinomi”, “Una disuguaglianza che controlla le frequenze” and “Un limite che nessun albero può oltrepassare”; the halt under the monolith is invented
---
## Slabs beneath a wall of granite {#monolite}

The Osza monolith rises 52 metres above the plain and stretches for 178 metres. The granite was left standing while wind and frost removed the rocks around it, which were more fractured, and at the base it bears a pressure of about 1.5 megapascals. At the foot of the wall lie curved slabs that came away from the surface when the load of the rocks above was removed. Speranza Cavalcanti’s class stops in the shade of the wall during an outing from the colony {{colonia}}, and Zelinda Rocchetti asks to complete three proofs that in the chapters had been left as sketches.

## First proof: frequencies that settle {#grandi-numeri}

**Statement.** Let $X$ be a variable with mean $\mu$ and variance $\sigma^2$. For every $\varepsilon>0$ we have
$$P(|X-\mu|\ge\varepsilon)\le\frac{\sigma^2}{\varepsilon^2}.$$
If moreover $X_1,\dots,X_N$ are independent trials that are 1 with probability $p$ and 0 otherwise, and $F_N=(X_1+\dots+X_N)/N$ is the frequency of the successes, then
$$P(|F_N-p|\ge\varepsilon)\le\frac{p(1-p)}{N\varepsilon^2}\le\frac1{4N\varepsilon^2},$$
and the right-hand side tends to zero as $N$ grows.

**Proof.** Let $A$ be the event $|X-\mu|\ge\varepsilon$. In every outcome of $A$ we have $(X-\mu)^2\ge\varepsilon^2$, and in every outcome outside $A$ we have $(X-\mu)^2\ge0$. The mean of $(X-\mu)^2$, which is the variance, is obtained by adding the values weighted with their probabilities; neglecting the outcomes outside $A$ and replacing $(X-\mu)^2$ in the others by $\varepsilon^2$, the sum can only decrease. It follows that $\sigma^2\ge\varepsilon^2P(A)$, which is the first inequality.

For the second we need the variance of the sum $S_N=X_1+\dots+X_N$. For any two variables, expanding the square,
$$\operatorname{Var}(X+Y)=\operatorname{Var}X+\operatorname{Var}Y+2\big(E[XY]-E[X]E[Y]\big).$$
If $X$ and $Y$ are independent, the probability of every pair of values is the product of the probabilities, and the mean of the product factorises: $E[XY]=E[X]E[Y]$. The last term vanishes, and by induction the variance of a sum of independent variables is the sum of the variances. Every trial has mean $p$ and variance $p-p^2=p(1-p)$, so $S_N$ has mean $Np$ and variance $Np(1-p)$, and $F_N$ has mean $p$ and variance $p(1-p)/N$. The first inequality applied to $F_N$ gives the second. Finally $p(1-p)=\frac14-(p-\frac12)^2\le\frac14$.

Zelinda applies the result to the slabs at the foot of the wall: she wants to estimate the fraction of broken slabs by examining a sample chosen at random, with an error of less than $0.1$ and a probability of being wrong of at most 10 per cent. It is enough that $1/(4N\cdot0.01)\le0.1$, that is $N\ge250$ slabs. Speranza points out where independence comes in: if Zelinda always examined the same slab, every observation would have the same distribution, the variance of the mean would stay $p(1-p)$ and no settling would be guaranteed.

The class then compares the guarantee with the normal approximation. With 250 slabs the standard deviation of the frequency is at most $\sqrt{0.25/250}\approx0.032$, and a deviation of $0.1$ corresponds to more than three standard deviations: the normal curve assigns to such a deviation a probability of about one and a half thousandths, some sixty times less than Chebyshev’s limit. Speranza explains that the price of the inequality is its pessimism, and its advantage its generality: it holds for any distribution with finite variance and for any number of trials, even a small one, while the normal curve describes well only sums of many terms. Jacob Bernoulli had proved a law of large numbers for repeated trials with a much longer argument, published posthumously in 1713 in the “Ars Conjectandi”; the inequality on the variance, found by Bienaymé and then by Chebyshev, makes the proof short.

## Second proof: the maximum of the entropy {#gibbs}

**Statement.** Let $p_1,\dots,p_m$ be positive probabilities with sum 1 and $q_1,\dots,q_m$ positive numbers with sum at most 1. Then
$$\sum_{i=1}^mp_i\log_2\frac{q_i}{p_i}\le0,$$
with equality if and only if $q_i=p_i$ for every $i$. In particular the entropy of a distribution over $m$ outcomes satisfies $H\le\log_2m$, with equality only for the uniform distribution, and the relative divergence between two distributions is greater than or equal to zero.

**Proof.** The function $f(z)=z-1-\ln z$, for $z>0$, has derivative $1-1/z$, negative for $z<1$ and positive for $z>1$; its minimum is $f(1)=0$. So $\ln z\le z-1$, with equality only at $z=1$. Setting $z=q_i/p_i$, multiplying by $p_i$ and adding,
$$\sum_ip_i\ln\frac{q_i}{p_i}\le\sum_i(q_i-p_i)=\sum_iq_i-1\le0.$$
Dividing by $\ln2$ we pass to base-2 logarithms. Equality requires $q_i/p_i=1$ in every term. Choosing $q_i=1/m$ we obtain $\sum_ip_i\log_2\frac1{mp_i}\le0$, that is $H-\log_2m\le0$. Choosing for $q$ a second distribution, the inequality says that $D(p\,\|\,q)=\sum_ip_i\log_2(p_i/q_i)$ is greater than or equal to zero, and zero only for $p=q$.

Zelinda checks the statement on the Seli outpost’s source with five states: the entropy, about $2.12$ bits, is less than $\log_25\approx2.32$. The same inequality, applied with $q_i=2^{-\ell_i}$, supplies the limit $L\ge H$ for the mean length of prefix codes. For an unbalanced distribution the distance from the maximum grows: with three outcomes of probability 0.7, 0.2 and 0.1 the entropy is about $1.16$ bits, against $1.58$ for three equally probable outcomes.

Zelinda asks why precisely $\ln z\le z-1$. Speranza draws the graph of the logarithm and the line $z-1$, tangent to the graph at the point $(1,0)$: the logarithm always curves downwards, and its graph stays entirely beneath each of its tangents. The whole second proof rests on this shape of the curve.

## Third proof: sums and polynomials {#generatori}

**Statement.** Let $X$ and $Y$ be independent variables with integer values between 0 and a finite maximum, and let $G_X(z)=\sum_kP(X=k)z^k$ and $G_Y$ be their generating polynomials. Then $G_{X+Y}=G_X\,G_Y$. Moreover $E[X]=G_X'(1)$ and $\operatorname{Var}X=G_X''(1)+G_X'(1)-G_X'(1)^2$.

**Proof.** The event $X+Y=n$ is the disjoint union of the events $X=k,\ Y=n-k$ as $k$ varies. By independence each has probability $P(X=k)P(Y=n-k)$, so
$$P(X+Y=n)=\sum_kP(X=k)\,P(Y=n-k),$$
which is exactly the coefficient of $z^n$ in the product $G_X(z)G_Y(z)$. Differentiating term by term, $G_X'(z)=\sum_kk\,P(X=k)z^{k-1}$ and $G_X''(z)=\sum_kk(k-1)P(X=k)z^{k-2}$. At $z=1$ we obtain $E[X]$ and $E[X(X-1)]=E[X^2]-E[X]$, from which $\operatorname{Var}X=E[X^2]-E[X]^2=G_X''(1)+G_X'(1)-G_X'(1)^2$.

As a check, Zelinda imagines two independent sensors that count the new cracks on two slabs, each with 0, 1 or 2 cracks with probabilities $\frac14$, $\frac12$, $\frac14$. The polynomial of one sensor is $(1+z)^2/4$, that of the sum $(1+z)^4/16$, and the probability of two cracks in all is $6/16$. The derivative is $4(1+z)^3/16$, and at 1 it gives the mean 2; the second derivative is $12(1+z)^2/16$, and at 1 it gives 3, for a variance of $3+2-4=1$. With $n$ sensors of the same type the polynomial of the sum is $(1+z)^{2n}/4^n$, and its coefficients are those of the binomial distribution with $2n$ trials and probability $\frac12$.

Speranza stresses the advantage of the method: the calculation of a distribution of the sum requires listing all the pairs of values, while the product of the polynomials lists them by itself, as the logarithm turns products into sums. The hypothesis of bounded values makes the polynomials finite, and the derivatives raise no problems of convergence; for variables with infinitely many values power series and an extra check are needed.

## What remains {#bilancio}

The three proofs show where the hypotheses are at work. Independence makes the mixed term in the variance of the sum disappear and factorises the probabilities of the pairs in the product of the polynomials; without it both conclusions may fall. The inequality $\ln z\le z-1$ alone supports the maximum of the entropy, the positivity of the divergence and the lower limit of codes.

## Check questions {#controllo}

::: esercizio A stricter threshold [base]
How many independent trials are enough, according to Chebyshev, for a frequency less than $0.02$ from $p$ with probability at least $0.9$?
>>> soluzione
We need $\frac1{4N\cdot0.0004}\le0.1$, that is $N\ge6250$.
:::

::: esercizio The entropy of three outcomes [base]
Work out the entropy of the distribution $\frac12$, $\frac14$, $\frac14$ and compare it with $\log_23$.
>>> soluzione
$H=\frac12+\frac14\cdot2+\frac14\cdot2=1.5$ bits, less than $\log_23\approx1.585$.
:::

::: esercizio Two dependent variables [medio]
If $Y=-X$, with $X$ equal to 1 or $-1$ with equal probability, what is the variance of $X+Y$? Which step of the first proof fails?
>>> soluzione
$X+Y=0$ always, so the variance is zero, while the sum of the variances is 2. The term $E[XY]-E[X]E[Y]=-1$ does not vanish, because the variables are not independent.
:::

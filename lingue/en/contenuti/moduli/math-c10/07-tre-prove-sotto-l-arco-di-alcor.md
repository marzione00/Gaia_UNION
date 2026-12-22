---
id: m07
titolo: Three proofs under the Alcor arch
sottotitolo: [sottotitolo] In the shade of a rock arch, three proofs with counting and with algebra: the symmetry and Pascal’s rule for the binomial coefficients, the sum of a row of the triangle as the number of subsets, and the variance as the mean of the squares minus the square of the mean
tipo: dimostrazione
livello: approfondisci
minuti: 40
luogo: raro:arco
concetti: combinations; binomials and Pascal's triangle; variance and standard deviation; mean, median and mode; product rule for counting
fonti: [fonti] Matematica di base, course book, chapter “Combinatoria, probabilità e statistica”, paragraphs “Ordine e ripetizione”, with the sub-paragraph “Il binomio ritrovato attraverso il conteggio”, and “Centro e dispersione”; Blaise Pascal, Traité du triangle arithmétique, Paris 1665
---
## [tit] Stones under the arch {#sassi}

The Arcus Alcor is 34 metres wide and 20 high, carved by water and wind in a soft layer beneath a more resistant one. Annunziata Varchi takes the class of {{colonia}} there on a windy day, and in the shade of the arch she hands out a bag of coloured stones. The formulas of combinatorics, she says, can be proved in two ways: with algebra, by manipulating factorials, or by counting the same thing in two different ways. The second method also explains why the formulas are true.

## [tit] First proof: symmetry and Pascal’s rule {#tartaglia}

**Statement.** For every pair of integers $0\le k\le n$ we have $\binom nk=\binom n{n-k}$, and for $1\le k\le n-1$ we have
$$\binom nk=\binom{n-1}{k-1}+\binom{n-1}k.$$

**Proof.** The number $\binom nk$ counts the groups of $k$ stones chosen from $n$ distinct stones. For the symmetry, it is enough to observe that choosing the $k$ stones to take is equivalent to choosing the $n-k$ stones to leave: to each group taken there corresponds one and only one group left, its complement, and vice versa. The two sets of groups are therefore in one-to-one correspondence, and have the same number of elements.

For Pascal’s rule, let us fix one stone, the red stone. The groups of $k$ stones divide into two families without common elements. Those that contain the red stone are obtained by choosing the other $k-1$ stones from the remaining $n-1$, in $\binom{n-1}{k-1}$ ways. Those that do not contain it are obtained by choosing all the $k$ stones from the remaining $n-1$, in $\binom{n-1}k$ ways. Each group is in only one of the two families, and the total is the sum.

Ippolito Gualandi checks with factorials for $n=5$ and $k=2$: $\binom52=10$, and $\binom41+\binom42=4+6=10$. Annunziata notes that the algebraic proof exists, with a common denominator between the two fractions of factorials, but that the proof by counting shows at once where the rule that builds the triangle comes from, each number equal to the sum of the two above it.

## [tit] Second proof: the sum of a row {#riga}

**Statement.** For every integer $n\ge0$,
$$\sum_{k=0}^{n}\binom nk=\binom n0+\binom n1+\cdots+\binom nn=2^n.$$

**Proof.** Let us count in two ways the subsets of a set of $n$ stones, including the empty set and the whole set. First way: to build a subset we decide, stone by stone, whether to put it in or leave it out; they are $n$ decisions with two possibilities each, and by the product principle the subsets are $2^n$. Second way: we count separately the subsets with 0, 1, 2, …, $n$ elements, which are respectively $\binom n0$, $\binom n1$, …, $\binom nn$, and add them, because groups with a different number of elements are distinct. The two expressions count the same objects, and so they are equal.

A classmate of Ippolito’s asks whether there is a proof with algebra. Annunziata shows it in one line: in the expansion of the binomial $(a+b)^n=\sum\binom nk a^{n-k}b^k$ it is enough to set $a=b=1$. The two proofs give the same result by different roads, and Annunziata adds a consequence for probability: tossing $n$ fair coins, the possible sequences are $2^n$, all equally probable, and the probability of obtaining exactly $k$ heads is $\binom nk/2^n$.

## [tit] Third proof: the variance by a shortcut {#varianza}

**Statement.** For $n$ data $x_1,\dots,x_n$ with mean $\bar x$, the deviations from the mean add up to zero, and the variance is the mean of the squares minus the square of the mean:
$$\sum_{i=1}^{n}(x_i-\bar x)=0,\qquad\sigma^2=\frac1n\sum_{i=1}^{n}x_i^2-\bar x^2.$$

**Proof.** For the first equality: $\sum(x_i-\bar x)=\sum x_i-n\bar x$, and $\sum x_i=n\bar x$ by the definition of the mean; the difference is zero. For the second let us expand the square in each term of the variance:
$$\sigma^2=\frac1n\sum(x_i^2-2\bar x\,x_i+\bar x^2)=\frac1n\sum x_i^2-2\bar x\cdot\frac1n\sum x_i+\bar x^2.$$
The central term contains the mean again: $\frac1n\sum x_i=\bar x$, so it equals $-2\bar x^2$, and added to the last term it gives $-\bar x^2$. What is left is the formula of the statement.

Ippolito tries it on the data 2, 4, 4, 6. The mean is 4, the mean of the squares is $(4+16+16+36)/4=18$, and the variance is $18-16=2$, as with the deviations. Annunziata warns that the shortcut, convenient by hand, may give rounding errors with a calculator when the data are large and very close to one another: the difference between two large and almost equal numbers loses significant figures. This is why computing programs usually use the definition with the deviations.

The formula also has a consequence: since the variance is greater than or equal to zero, the mean of the squares is always greater than or equal to the square of the mean, with equality only when all the data are equal.

## [tit] Another road: factorials {#fattoriali}

Ippolito asks whether Pascal’s rule can also be verified without counting groups. Annunziata writes the two addends with factorials, for $1\le k\le n-1$:
$$\binom{n-1}{k-1}+\binom{n-1}{k}=\frac{(n-1)!}{(k-1)!\,(n-k)!}+\frac{(n-1)!}{k!\,(n-1-k)!}.$$
To add the two fractions the common denominator $k!\,(n-k)!$ is needed. In the first fraction numerator and denominator are multiplied by $k$, in the second by $n-k$:
$$\frac{(n-1)!\,k+(n-1)!\,(n-k)}{k!\,(n-k)!}=\frac{(n-1)!\,n}{k!\,(n-k)!}=\frac{n!}{k!\,(n-k)!}=\binom nk.$$
The algebraic verification is short and safe, and leaves hidden the reason why the rule holds. The proof with the stones shows it: each group of $k$ stones either contains the marked stone or does not, and the two families are counted separately. Annunziata remarks that the two roads support each other: algebra checks that the counting has not forgotten any cases, counting explains what algebra is saying.

## What remains {#bilancio}

Counting the same thing in two ways is a method of proof: the symmetry of the binomial coefficients comes from the complement, Pascal’s rule from the division of the groups into two families, the sum of a row from counting the subsets. The same formulas are obtained with the algebra of factorials or of the expansion of the binomial, and the proofs by counting explain their meaning. The variance is the mean of the squares minus the square of the mean, because the deviations from the mean add up to zero; the shortcut has to be used with caution when the data are large and close together. Before leaving, the class puts the stones back into the bag: seven stones, $2^7=128$ possible subsets.

## Check questions {#controllo}

::: esercizio [blocco] A row of the triangle [avanzato]
Check Pascal’s rule for $n=6$ and $k=3$, and the sum of the sixth row.
>>> soluzione
$\binom63=20=\binom52+\binom53=10+10$. The row is 1, 6, 15, 20, 15, 6, 1, with sum $64=2^6$.
:::

::: esercizio [blocco] Subsets with at least one element [avanzato]
How many non-empty subsets does a set of 10 elements have? How many have an even number of elements?
>>> soluzione
The subsets with at least one element are $2^{10}-1=1023$. For the even ones, the expansion of $(1-1)^{10}=0$ shows that the sums of the coefficients in even and in odd positions are equal: each is $2^{10}/2=512$, including the empty set among the even ones.
:::

::: esercizio [blocco] The shortcut [avanzato]
Work out the variance of 1, 2, 3, 4, 5 with the shortcut and check it with the deviations.
>>> soluzione
Mean 3, mean of the squares $55/5=11$, variance $11-9=2$. With the deviations: $(4+1+0+1+4)/5=2$.
:::

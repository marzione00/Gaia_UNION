---
id: m07
titolo: Three proofs under the dome
sottotitolo: Proof carried out among the ruins of the observatory of the first expedition, to obtain with every step justified three classic results, the sum of the first natural numbers, the irrationality of the square root of two and the infinity of the prime numbers, and to see close up the role of the contrapositive and of contradiction
tipo: dimostrazione
livello: approfondisci
minuti: 40
luogo: sito:osservatorio
concetti: direct proof; proof by contradiction; converse and contrapositive; counterexample
fonti: Matematica di base, course book, chapter “Language and mathematical reasoning”, paragraph “A conclusion must follow from the hypotheses”, and chapter “Radicals”; Euclid, Elements, book IX, proposition 20, in the edition of T. L. Heath, The Thirteen Books of Euclid’s Elements, Cambridge University Press, 1908
c-yd: round(year)
c-gs: yd*(yd+1)/2
---
## The observatory without a dome {#osservatorio}

The Observatorium Tenmo was built by the first expedition and abandoned when {{colonia}} built its own. From here the year of the planet, about {{yd|0}} Earth days, was measured, and the distance from the star, which Kepler’s third law links to the length of the year. The dome has collapsed and the telescope has been taken to the colony; the walls remain, with the circular floor and a stone table. Matilde Ferrabosco brings three students there for a lesson in the open air, under the sky where the moon of the planet at times crosses the disc of the star and produces an eclipse.

The lesson has a title written in the notebook: “A proof is valid for ever”. A measurement can be improved, a physical hypothesis can be refuted by a new datum; a theorem that has been proved remains true as long as its hypotheses hold, and will remain so on every planet. Matilde shows three of them, each with a different method.

## First proof: the sum of the days {#somma}

The register of the observatory counted the days since the arrival of the expedition. Suppose that we add to a counter 1 on the first day, 2 on the second, 3 on the third, and so on for a whole year. What is the total after $n$ days?

**Theorem.** For every natural number $n\ge1$,
$$1+2+3+\dots+n=\frac{n(n+1)}{2}.$$

**Direct proof.** Let us call the sum $S$ and write it twice, once in increasing order and once in decreasing order:
$$S=1+2+\dots+(n-1)+n,$$
$$S=n+(n-1)+\dots+2+1.$$
Adding the two rows term by term, every column gives $n+1$: the first $1+n$, the second $2+(n-1)$, and so on to the last $n+1$. The columns are $n$, so $2S=n(n+1)$ and $S=n(n+1)/2$. ∎

The reasoning holds for every $n$ at once, because it uses no particular value. For a year of the planet, with $n={{yd|0}}$, the counter would arrive at {{gs|0}}. The method is linked to the name of Carl Friedrich Gauss, to whom a story attributes its discovery as a child; the formula was known long before, and the story itself has come down to us in different versions.

## A proof to look at {#figura}

The sum of the first $n$ numbers also has a proof with a figure. Dots are arranged in rows: one in the first row, two in the second, up to $n$ in the last. We obtain a stepped triangle of $1+2+\dots+n$ dots. A second copy of the same triangle, turned upside down and placed next to the first, completes a rectangle of $n$ rows and $n+1$ columns, that is, of $n(n+1)$ dots. The triangle contains half of them. The numbers of the form $n(n+1)/2$ are for this reason called triangular numbers, and the Pythagoreans already studied them by arranging pebbles.

Matilde warns that figures persuade more easily than they prove. There are figures built on purpose to deceive, in which rearranged pieces seem to form a different area, because a side that looks straight is in reality slightly broken. A figure becomes a proof when every property that is read on it, such as the alignment of the dots or the number of the columns, is justified for every $n$, as well as for the one drawn. In this case the justification is simple: row $k$ of the first triangle and row $n+1-k$ of the second contain together $n+1$ dots.

## Second proof: the diagonal of the square {#radice}

A square panel with a side of 1 m has a diagonal $\sqrt2$ m long, by Pythagoras’ theorem. The Pythagoreans discovered that this length cannot be expressed as a ratio of two integers, and the discovery threw into crisis the idea that every magnitude was a ratio of numbers. The proof uses a lemma, that is, a preparatory result.

**Lemma.** If $n^2$ is even, then $n$ is even.

**Proof by contrapositive.** The contrapositive is “if $n$ is odd, then $n^2$ is odd”, and is equivalent to the statement. If $n=2k+1$, then $n^2=4k^2+4k+1=2(2k^2+2k)+1$, which is odd. ∎

Let us note that the converse of the lemma, “if $n$ is even, then $n^2$ is even”, is also true, and must be proved separately: $(2k)^2=2(2k^2)$. In this case implication and converse both hold, and the property “$n$ even” is equivalent to “$n^2$ even”.

**Theorem.** $\sqrt2$ is irrational.

**Proof by contradiction.** Suppose that $\sqrt2$ is rational, that is, that $\sqrt2=p/q$ with $p$ and $q$ positive integers. We can choose the fraction reduced to lowest terms, with $p$ and $q$ having no common factors. Squaring we obtain $2=p^2/q^2$, that is,
$$p^2=2q^2.$$
So $p^2$ is even, and by the lemma $p$ too is even: $p=2m$. Substituting, $4m^2=2q^2$, that is, $q^2=2m^2$. Then $q^2$ is even, and by the lemma $q$ too is even. Even $p$ and $q$, however, have the common factor 2, against the choice of the reduced fraction. The initial supposition leads to a contradiction, and so it is false. ∎

The scheme of contradiction has three stages: we suppose the negation of the thesis to be true, we draw consequences from it with correct steps, we arrive at a contradiction with a hypothesis or with a fact already proved. The delicate step is the initial choice of the reduced fraction: without that choice, the reasoning would prove only that $p$ and $q$ can be divided by 2, and the contradiction would be missing.

## Third proof: the prime numbers do not end {#primi}

A prime number is a natural number greater than 1 divisible only by 1 and by itself. Every natural number greater than 1 has at least one prime divisor: its smallest divisor greater than 1 is necessarily prime.

**Theorem.** The prime numbers are infinite.

**Proof by contradiction.** Suppose that the primes are finite in number, $p_1,p_2,\dots,p_k$. Let us consider the number
$$N=p_1\cdot p_2\cdots p_k+1.$$
$N$ is greater than 1, so it has a prime divisor $p$. The prime $p$ must be in the list, because the list contains them all. Each $p_i$, however, divides the product $p_1\cdots p_k$, and so the division of $N$ by $p_i$ gives remainder 1. No prime of the list divides $N$, against the fact that $N$ has a prime divisor in the list. The supposition is false. ∎

The proof is found in Euclid’s Elements, written around 300 BC, in book IX, proposition 20, in a form that speaks of “more prime numbers than any assigned quantity”. A frequent misunderstanding distorts it: that the number $N$ of the argument is always prime. It is false, and a counterexample refutes it. With the first six primes,
$$2\cdot3\cdot5\cdot7\cdot11\cdot13+1=30{,}031=59\cdot509.$$
Euclid’s argument does not say that $N$ is prime; it says that its prime divisors are outside the list, and here in fact 59 and 509 do not appear among the six primes used.

## What remains {#bilancio}

The three proofs use three different tools. The sum of the days is a direct proof, with a device, the double writing, that makes the structure visible. The lemma on even numbers uses the contrapositive, which is equivalent to the statement. The irrationality of $\sqrt2$ and the infinity of the primes are proofs by contradiction, which derive a contradiction from the negation of the thesis. Matilde closes with a warning: a proof by contradiction is correct only if every intermediate step is, and the final contradiction must derive from the supposition, and from nothing else.

## Check questions {#controllo}

::: esercizio The sum of the even numbers [medio]
Use the formula for the sum to calculate $2+4+6+\dots+200$.
>>> soluzione
The sum is $2(1+2+\dots+100)=2\cdot\frac{100\cdot101}{2}=10{,}100$. Those who apply the formula with $n=200$ add the odd numbers too, and find 20,100.
:::

::: esercizio Square root of three [avanzato]
Adapt the proof to show that $\sqrt3$ is irrational. Which lemma is needed in place of the one on even numbers?
>>> soluzione
We need the lemma “if $n^2$ is a multiple of 3, then $n$ is a multiple of 3”, proved by contrapositive: if $n=3k+1$ or $n=3k+2$, then $n^2=9k^2+6k+1$ or $9k^2+12k+4$, which give remainder 1 in the division by 3. Then the scheme is repeated: $p^2=3q^2$ makes $p$ a multiple of 3, so $q^2=3m^2$ and $q$ too is a multiple of 3, against the reduced fraction.
:::

::: esercizio Where it breaks [avanzato]
Applying the same scheme to $\sqrt4$, at which step does the proof stop working?
>>> soluzione
From $p^2=4q^2$ there follows $p=2q$, and so $\sqrt4=2$, a rational. The step that is missing is the lemma: “if $n^2$ is a multiple of 4, then $n$ is a multiple of 4” is false, as $n=2$ shows. Without that lemma the contradiction is not obtained.
:::

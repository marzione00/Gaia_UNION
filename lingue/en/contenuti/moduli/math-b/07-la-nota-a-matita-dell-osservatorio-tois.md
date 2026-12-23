---
id: m07
titolo: The pencil note of the Tois observatory
sottotitolo: Among the papers of the observatory of the first expedition, the note “always converges” next to a bisection procedure becomes three proofs; the property that the method preserves at every step and the error that follows from it, the intermediate zero theorem obtained from bisection itself with the help of nested intervals, and the uniqueness that depends on strict monotonicity
tipo: dimostrazione
livello: approfondisci
minuti: 40
luogo: sito:osservatorio
concetti: intermediate value theorem for zeros; continuity as a hypothesis; bisection method; interval containing the root; maximum error of the midpoint; uniqueness and strict monotonicity
fonti: Matematica di base, course book, in-depth section “Existence, uniqueness and approximation”, paragraphs “Existence and uniqueness are distinct results” and “Bisection: an interval that certifies the answer”, worked exercises B.01–B.05; for Cauchy’s proof, which divides the interval into equal parts, Note III of the Cours d’analyse (1821)
---
## A note in the margin {#nota}

Of the Observatorium Tois there remain the walls and a metal cupboard, which survived the collapse of the dome. Quirino Lazzarini has found there the printouts of the programs with which the first expedition obtained the orbit of the planet, before the telescope was moved to the colony {{colonia}}. One of the procedures is called BISEZ and next to it there is a pencil note: “always converges, if at the ends the signs are opposite”. Iacopo Testoni asks what “always” means, and Nerina Orlandini proposes proving it by degrees.

The procedure receives a function $f$ continuous on $[a;b]$, with $f(a)$ and $f(b)$ of opposite sign. It sets $a_0=a$ and $b_0=b$. At every step it calculates the midpoint $m=(a_k+b_k)/2$; if $f(m)=0$ it stops, if $f(a_k)$ and $f(m)$ have opposite signs it keeps the left half, $a_{k+1}=a_k$ and $b_{k+1}=m$, otherwise it keeps the right half, $a_{k+1}=m$ and $b_{k+1}=b_k$.

## First proof: what is preserved {#invariante}

**Statement.** If the procedure reaches step $n$ without stopping, then $f(a_n)$ and $f(b_n)$ have opposite signs, $b_n-a_n=(b-a)/2^n$ and $a\le a_n<b_n\le b$. Every zero $c$ of $f$ that lies in $[a_n;b_n]$ is at most $(b-a)/2^{n+1}$ away from the midpoint $m_n=(a_n+b_n)/2$.

**Proof.** We proceed by induction on $n$. For $n=0$ the three statements are the hypotheses. Suppose that they hold at step $k$, and let $m$ be the midpoint, with $f(m)\neq0$. If $f(a_k)$ and $f(m)$ have opposite signs, the new interval is $[a_k;m]$ and the signs at the ends are opposite. Otherwise $f(m)$ has the same sign as $f(a_k)$, because it is different from zero; by the inductive hypothesis $f(a_k)$ has the opposite sign to $f(b_k)$, so $f(m)$ has it too, and the new interval $[m;b_k]$ has ends of opposite sign. In both cases the length is half of the previous one, that is, $(b-a)/2^{k+1}$, and the new interval is contained in the old one. Finally, if $c$ belongs to $[a_n;b_n]$, its distance from the centre does not exceed half the length, that is, $(b-a)/2^{n+1}$.

The proof does without continuity and says only that the procedure preserves the opposite signs and halves the interval. To know that a zero inside $[a_n;b_n]$ really is there we need the intermediate zero theorem, and it is precisely continuity that guarantees it. The rule for the number of steps follows. For an error not greater than $\varepsilon$ it is enough that $(b-a)/2^{n+1}\le\varepsilon$, that is, $2^{n+1}\ge(b-a)/\varepsilon$, and the number of steps is fixed before beginning.

## Second proof: the intermediate zero theorem from bisection {#zeri}

Iacopo observes that the pencil note states something stronger: it says that the procedure converges, that is, that the midpoints approach a precise number, and that this number is a zero. To prove it we need a property of the real numbers, which is assumed here.

**Property of nested intervals.** If $[a_n;b_n]$ is a sequence of closed intervals, each contained in the previous one, and the lengths $b_n-a_n$ become as small as we like, there exists one and only one real number $c$ that belongs to all the intervals.

**Statement.** Let $f$ be continuous on $[a;b]$ with $f(a)<0<f(b)$. Then there exists $c$ in $[a;b]$ with $f(c)=0$, and the midpoints of bisection approach a zero of $f$.

**Proof.** If the procedure stops at some step, it has found a midpoint at which $f$ vanishes. Otherwise, by the first proof, the intervals $[a_n;b_n]$ are nested and have length $(b-a)/2^n$, which becomes as small as we like. Since $f(a)<0$, the sign kept on the left is negative: $f(a_n)<0<f(b_n)$ for every $n$. By the property of nested intervals there exists a unique $c$ that belongs to all the intervals, and so $|a_n-c|$ and $|b_n-c|$ stay within $(b-a)/2^n$. The ends approach $c$. The continuity of $f$ at $c$ means that, when $x$ approaches $c$, $f(x)$ approaches $f(c)$. The values $f(a_n)$, all negative, therefore approach $f(c)$, and a number approached by negative values is less than or equal to zero; the values $f(b_n)$, all positive, approach the same $f(c)$, which is therefore greater than or equal to zero. It follows that $f(c)=0$. The midpoints $m_n$ too are at most $(b-a)/2^{n+1}$ away from $c$, and approach $c$.

Nerina points out where each hypothesis has worked. Continuity transferred the signs of the ends to the limit point. The property of nested intervals guaranteed that the limit point exists. On the rational numbers this property fails: the bisection of $x^2-2$ starting from $[1;2]$ produces intervals with rational ends, nested and ever shorter, and yet no rational belongs to all of them, because that number would have square 2. The intermediate zero theorem is therefore a property of the real numbers as much as of continuous functions. A proof built on repeated subdivisions of the interval appears in Note III of Cauchy’s Cours d’analyse, of 1821, where the interval is divided into any number of equal parts and each time a part with ends of opposite sign is chosen.

## Third proof: which zero {#quale}

It remains to be understood which zero the procedure finds. Iacopo proposes an example, which Nerina accepts: $f(x)=(x-0.15)(x-0.45)(x-0.7)$, with three zeros.

**Statement.** If $f$ is continuous and strictly increasing on $[a;b]$, with $f(a)<0<f(b)$, then $f$ has in $[a;b]$ one and only one zero, and bisection approaches precisely that one. If $f$ has several zeros, bisection approaches one of them, and which one depends on the initial interval.

**Proof.** If $x_1<x_2$ were two zeros, strict increase would give $f(x_1)<f(x_2)$, that is, $0<0$, which is false: the zeros are at most one. The second proof guarantees at least one and shows that bisection approaches a zero, which is therefore the only one. For the second part the example is enough. On $[0;1]$ we have $f(0)=-0.04725$ and $f(1)=0.14025$; at the midpoint $f(0.5)=-0.0035$, and the procedure keeps $[0.5;1]$, where only the zero $0.7$ remains. On $[0;0.8]$ we have $f(0.8)=0.02275$ and $f(0.4)=0.00375$, and the procedure keeps $[0;0.4]$; then $f(0.2)=0.00625$ leads to $[0;0.2]$ and $f(0.1)=-0.0105$ to $[0.1;0.2]$, where the zero $0.15$ lies. The zero $0.45$ escapes in both cases.

Quirino recalls that the notes of the expedition always separated the roots before calling BISEZ, with a table of values and a proof of monotonicity on each stretch. The “always” of the pencil note holds for convergence to a zero; to know to which one, we need the separation of the roots and uniqueness.

## What remains {#bilancio}

The pencil note was correct, provided it is read with precision. Bisection preserves at every step two ends of opposite sign and halves the interval, and this is enough for the guaranteed error of the midpoint. That the limit point exists and is a zero depends on two distinct hypotheses: the continuity of the function, which transfers the signs to the limit, and the property of nested intervals, which holds for the real numbers and fails for the rationals. Uniqueness requires a further argument, such as strict increase. Without it the procedure finds a zero, and which one depends on the initial interval.

## Check questions {#controllo}

::: esercizio The rule with the signs exchanged [avanzato]
A modified version of BISEZ keeps the left half when $f(m)>0$ and the right one otherwise, whatever the sign of $f(a)$. Try the rule on $f(x)=1-x$ in $[0;3]$ and explain why it fails.
>>> soluzione
$f(0)=1$, $f(3)=-2$, $m=1.5$ with $f(1.5)=-0.5<0$: the rule keeps $[1.5;3]$, where $f$ is negative at both ends and the zero 1 is excluded. The rule works only if $f(a)<0$; the correct version compares the sign of $f(m)$ with that of $f(a)$.
:::

::: esercizio The ends as estimates [avanzato]
Prove that, after $n$ steps, the end $a_n$ is at most $(b-a)/2^n$ away from the zero $c$ found in the second proof, and explain why the midpoint gives a guarantee twice as good.
>>> soluzione
$c$ belongs to $[a_n;b_n]$, so $0\le c-a_n\le b_n-a_n=(b-a)/2^n$. The midpoint is at most half the length, $(b-a)/2^{n+1}$, away from every point of the interval.
:::

::: esercizio No rational in common [avanzato]
Show that no rational number belongs to all the intervals produced by the bisection of $x^2-2$ starting from $[1;2]$.
>>> soluzione
If some $q$ belonged to all of them, the ends would approach $q$ and, repeating the second proof with $f(x)=x^2-2$, we would have $q^2-2=0$. The square of a rational is different from 2, so such a $q$ does not exist.
:::

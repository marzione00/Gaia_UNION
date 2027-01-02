---
unit: logica-3
titolo: Proof techniques
sottotitolo: Four roads to a certainty that no experiment can give
volume: Numerantia, galaxy of mathematics
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Euler's polynomial and counterexamples
Take $n^2+n+41$ and try $n=0,1,2,3,\dots$ You obtain $41,43,47,53,61,71,83,\dots$, all prime. You go on up to $n=39$, and they are still all prime. Forty confirmations out of forty. Does the formula always give a prime number?
:::

No: for $n=40$ we obtain $1681=41\cdot 41$. We could have known it without computing, because $40^2+40+41=40\cdot 41+41$, and the $41$ factors out. In a laboratory forty agreeing trials are a good reason to believe; on numbers, which are infinitely many, they remain forty cases. To assert something of all of them we need an argument that treats them all together, that is a proof.

## The idea in words {#idea}

::: idea A chain of forced steps
A proof starts from what has been accepted and reaches the thesis with steps that anyone can check. Each step is one of the valid arguments already seen. If the direct road is blocked, others are tried: starting from the negation of the thesis, supposing that everything goes wrong and finding an absurdity, or splitting into cases.
:::

It resembles an annotated chess game. The commentary explains every move with a rule of the game, and the reader can replay the game alone. The brilliant move remains hard to find; once written, checking it is within everyone's reach.

The analogy has two limits.

- A game won concerns that game. A proof holds for infinitely many cases, because it speaks of an arbitrary element without saying which.
- Chess has rules fixed once and for all. In mathematics the starting points too, the **axioms**, are a choice, and different axioms give different theories.

## The guided experiment {#esperimento}

::: previsione Numerical verification and proof
A claim about the integers has been verified by computer up to one billion, without exceptions. What can be said?
( ) It is true.
( ) It is true with very high probability.
(x) It remains a conjecture.
( ) It is unprovable.
>>> esito
History has severe examples. A conjecture of Euler on sums of powers held out for almost two centuries, until in 1966 a computer found $27^5+84^5+110^5+133^5=144^5$. Other claims fail only beyond numbers that no machine will ever reach. Verified cases are precious for getting an idea, and for discovering false claims early.
:::

::: laboratorio verita
{"vista":"confronto","scelte":[{"nome":"by contrapositive","formule":["p -> q","!q -> !p"]},{"nome":"by contradiction","formule":["p -> q","(p & !q) -> (r & !r)"]},{"nome":"by cases","formule":["(p | q) -> r","(p -> r) & (q -> r)"]},{"nome":"with the converse","formule":["p -> q","q -> p"]}]}
---
Every example compares what we want to prove with what we prove in its place. In which do the two columns coincide? In the second, what value does $r\land\lnot r$ have? Try rewriting the formulas.
:::

The first three pairs are equivalent, and each licenses a method: proving the second formula **is** proving the first. The last pair differs in two rows out of four. Whoever proves $q\to p$ in order to prove $p\to q$ has done work that may be correct, and that belongs to another theorem.

## The formalism {#formalismo}

A **theorem** is a proposition with a proof. It usually has the form "if the **hypotheses** hold, then the **thesis** holds". A proposition that is believed true and awaits a proof is a **conjecture**.

::: definizione Proof
A **proof** is a finite list of sentences that ends with the thesis. Every sentence is a hypothesis, an axiom, a result already proved, or follows from the previous ones by a valid argument.
:::

::: lettura Three roads for the same arrow
{"w":420,"h":244,"items":[{"t":"poly","pts":[[112.0,20],[188.0,20],[188.0,60],[112.0,60]],"close":true,"c":"force","w":2.2,"parte":"d"},{"t":"text","p":[150,46],"s":"p","c":"force","size":18,"i":true,"parte":"d"},{"t":"poly","pts":[[292.0,20],[368.0,20],[368.0,60],[292.0,60]],"close":true,"c":"force","w":2.2,"parte":"d"},{"t":"text","p":[330,46],"s":"q","c":"force","size":18,"i":true,"parte":"d"},{"t":"arrow","p":[192,40,286,40],"c":"force","w":3,"parte":"d"},{"t":"text","p":[16,45],"s":"direct","c":"force","size":15,"a":"start","parte":"d"},{"t":"poly","pts":[[112.0,90],[188.0,90],[188.0,130],[112.0,130]],"close":true,"c":"force2","w":2.2,"parte":"c"},{"t":"text","p":[150,116],"s":"¬p","c":"force2","size":18,"i":true,"parte":"c"},{"t":"poly","pts":[[292.0,90],[368.0,90],[368.0,130],[292.0,130]],"close":true,"c":"force2","w":2.2,"parte":"c"},{"t":"text","p":[330,116],"s":"¬q","c":"force2","size":18,"i":true,"parte":"c"},{"t":"arrow","p":[288,110,194,110],"c":"force2","w":3,"parte":"c"},{"t":"text","p":[16,106],"s":"contra-","c":"force2","size":15,"a":"start","parte":"c"},{"t":"text","p":[16,124],"s":"positive","c":"force2","size":15,"a":"start","parte":"c"},{"t":"poly","pts":[[112.0,160],[188.0,160],[188.0,200],[112.0,200]],"close":true,"c":"force3","w":2.2,"parte":"a"},{"t":"text","p":[150,186],"s":"p","c":"force3","size":18,"i":true,"parte":"a"},{"t":"poly","pts":[[292.0,160],[368.0,160],[368.0,200],[292.0,200]],"close":true,"c":"force3","w":2.2,"parte":"a"},{"t":"text","p":[330,186],"s":"¬q","c":"force3","size":18,"i":true,"parte":"a"},{"t":"arrow","p":[192,184,224,206],"c":"force3","w":3,"parte":"a"},{"t":"arrow","p":[288,184,256,206],"c":"force3","w":3,"parte":"a"},{"t":"line","p":[228,208,252,232],"c":"force4","w":4,"parte":"a"},{"t":"line","p":[252,208,228,232],"c":"force4","w":4,"parte":"a"},{"t":"text","p":[16,176],"s":"contra-","c":"force3","size":15,"a":"start","parte":"a"},{"t":"text","p":[16,194],"s":"diction","c":"force3","size":15,"a":"start","parte":"a"}]}
---
$$\parte{d}{p\to q}\;\;\equiv\;\;\parte{c}{\lnot q\to\lnot p}\;\;\equiv\;\;\parte{a}{(p\land\lnot q)\to\text{absurdity}}$$

[d] $p\to q$ : direct: suppose $p$ and walk as far as $q$
[c] $\lnot q\to\lnot p$ : by contrapositive: start from the negated thesis and arrive at the negated hypothesis
[a] $(p\land\lnot q)$ : by contradiction: suppose hypothesis and negated thesis together, and find a contradiction
:::

The form of the thesis suggests what to write at the beginning.

| Thesis | How to begin | What remains to be done |
|---|---|---|
| $p\to q$ | "Suppose $p$" | reach $q$ |
| $\forall x\,P(x)$ | "Let $x$ be any element" | prove $P(x)$ using only what all of them have |
| $\exists x\,P(x)$ | "Take $x=\dots$" | check $P$ for that witness |
| $p\leftrightarrow q$ | two proofs | $p\to q$ and $q\to p$ |
| $\lnot\,\forall x\,P(x)$ | "Take $x=\dots$" | show that $P$ fails: it is a counterexample |
| there is exactly one $x$ | "Let $x$ and $y$ be two solutions" | conclude $x=y$ |

The choice between direct and contrapositive depends on which of the two hypotheses is more convenient. To prove "if $n^2$ is even, $n$ is even" the direct way starts from $n^2=2k$, and getting $n$ from there is awkward. The contrapositive starts from $n=2k+1$, and we compute $n^2=4k^2+4k+1$, odd. Done.

For the natural numbers there is a fifth road, **induction**, which proves infinitely many cases by passing truth from each to the next. It has a station of its own.

::: approfondimento Truth and provability
A proof written out in full, with every step reduced to a rule, can be checked by a program. Systems exist that really do this, such as Lean, Rocq and Isabelle, and with them theorems hundreds of pages long have been verified. One wonders whether every true claim has a proof. Kurt Gödel gave two answers, a year apart. The first, from 1930, is encouraging: what is true in **all** the worlds in which the axioms hold can be proved from those axioms. The second, from 1931, sets a limit: if a system of axioms is consistent, can be listed by a program and is rich enough to speak of sums and products of natural numbers, then there are sentences about numbers that the system leaves without a proof, together with their negations. The two answers agree. The chosen axioms describe more than one world, and those sentences are true in some and false in others.
:::

## The proofs {#dimostrazione}

**The prime numbers are infinitely many** (Euclid). Let a finite list of primes $p_1,p_2,\dots,p_k$ be given. Consider $N=p_1p_2\cdots p_k+1$. Divided by each $p_i$ it leaves remainder $1$, so none of them divides it. Since $N>1$, it has a prime divisor, which is outside the list. Every finite list is therefore incomplete. $\square$

The number $N$ can be composite: $2\cdot 3\cdot 5\cdot 7\cdot 11\cdot 13+1=30031=59\cdot 509$. The proof promises a new prime **among its divisors**, and indeed $59$ and $509$ were missing from the list.

**$\log_2 3$ is irrational.** By contradiction let $\log_2 3=\tfrac ab$ with $a,b$ positive integers. Then $2^a=3^b$. On the left there is an even number, on the right a product of odd numbers, which is odd. Contradiction. $\square$

## Worked examples {#esempi}

::: esempio Sum of two odd numbers
The sum of two odd numbers is even.

**What is supposed.** Let $m$ and $n$ be any odd numbers: $m=2a+1$, $n=2b+1$, with $a,b$ integers. Two different letters, because the two numbers may be different.

**The step.** $m+n=2a+2b+2=2(a+b+1)$.

**The close.** $a+b+1$ is an integer, hence $m+n$ is even, by definition. $\square$
:::

::: esempio Non-constructive proof
There exist two irrational numbers $x$ and $y$ with $x^y$ rational.

**A candidate.** Let $s=\sqrt2^{\sqrt2}$. There are two cases.

**If $s$ is rational**, take $x=y=\sqrt2$, and we are done.

**If $s$ is irrational**, take $x=s$, $y=\sqrt2$: $s^{\sqrt2}=\sqrt2^{\,\sqrt2\cdot\sqrt2}=\sqrt2^{\,2}=2$.

**What remains open.** In either case the pair exists, and the proof is silent about which of the two it is. Another theorem, much harder, says that $s$ is irrational.
:::

::: esempio Division by zero in a proof
Let $a=b$. Then $a^2=ab$, $a^2-b^2=ab-b^2$, $(a-b)(a+b)=b(a-b)$, hence $a+b=b$; with $a=b=1$ this reads $2=1$.

**The search.** Check every step with actual numbers, $a=b=1$: $1=1$, $0=0$, $0\cdot 2=1\cdot 0$, then $2=1$.

**The fault.** Between the third and the fourth we divided by $a-b=0$. The rule "if $cx=cy$ then $x=y$" requires $c\neq0$, and the hypothesis was forgotten.
:::

The program looks for counterexamples to three claims that have many confirmations.

```python Hunting for exceptions
from math import isqrt

def prime(n):
    return n > 1 and all(n % d for d in range(2, isqrt(n) + 1))

claims = {
    "n^2+n+41 is prime": (range(10**4), lambda n: prime(n * n + n + 41)),
    "p prime => 2^p-1 prime": (range(2, 40), lambda p: not prime(p) or prime(2**p - 1)),
    "odd = prime + 2k^2": (range(3, 10**4, 2),
        lambda n: any(prime(n - 2 * k * k) for k in range(isqrt(n // 2) + 1))),
}
for name, (cases, holds) in claims.items():
    exception = next(n for n in cases if not holds(n))
    print(f"{name:24} fails at {exception}")
>>> uscita
n^2+n+41 is prime        fails at 40
p prime => 2^p-1 prime   fails at 11
odd = prime + 2k^2       fails at 5777
```

The third is a conjecture of Christian Goldbach, less known than its famous sister. It holds for all odd numbers from $3$ to $5775$ and fails at $5777$. Exceptions larger than $5993$ are unknown to this day; that there are none at all remains to be proved.

## Common mistakes {#errori}

::: errore Backward reasoning from the thesis
Starting from $q$, transforming it and arriving at something true, like $0=0$, proves that truth follows from $q$, and this happens to false sentences too: $1=-1$, squared, gives $1=1$. The chain must be read in the other direction, and every step must hold that way too.
:::

::: errore Particular case used as generic
"Let $n$ be any odd number, for example $7$." From there on we speak of $7$. The generic element has only the properties declared in the hypothesis: $n=2k+1$, and nothing else.
:::

::: errore Wrong negation in a proof by contradiction
To prove by contradiction "every number of a certain type is even" we suppose that **there is one** that is odd. Supposing that they are all odd is too strong a negation, and the absurdity obtained from it leaves the intermediate cases open.
:::

## Exercises {#esercizi}

::: esercizio Direct proofs [base]
Prove: the product of an even number and any integer is even; if $a$ divides $b$ and $a$ divides $c$, then $a$ divides $b+c$.
>>> soluzione
**The first.** $m=2k$ and $n$ an integer: $mn=2(kn)$, with $kn$ an integer.
---
**The second.** $b=ah$ and $c=ak$ with $h,k$ integers, hence $b+c=a(h+k)$.
:::

::: esercizio Search for counterexamples [base]
Refute: "if $n$ is prime, $n+2$ is prime"; "if $a^2=b^2$, then $a=b$"; "the sum of two irrational numbers is irrational".
>>> soluzione
**The first.** $n=7$: $9=3\cdot 3$. Also $n=2$ works, with $4$.
---
**The second.** $a=1$, $b=-1$.
---
**The third.** $\sqrt2+(-\sqrt2)=0$.
:::

::: esercizio Proof by contrapositive [medio]
Prove by contrapositive: if the product $ab$ of two positive numbers exceeds $100$, at least one of the two exceeds $10$.
>>> soluzione
**The negation of the thesis.** "At least one exceeds $10$" is negated by "neither exceeds $10$": $0<a\le10$ and $0<b\le10$.
---
**The step.** Positive numbers, hence $ab\le10\cdot 10=100$: the hypothesis is negated.
---
**The hypothesis used.** Without "positive" it fails: $a=b=-11$ gives $121$.
:::

::: esercizio Remainders of squares modulo four [medio]
Prove, splitting into cases, that the square of an integer divided by $4$ leaves remainder $0$ or $1$. Deduce that $4k+3$ is never a sum of two squares.
>>> soluzione
**Even case.** $n=2k$: $n^2=4k^2$, remainder $0$.
---
**Odd case.** $n=2k+1$: $n^2=4(k^2+k)+1$, remainder $1$.
---
**The sum.** Two remainders among $0$ and $1$ give $0$, $1$ or $2$. The remainder $3$ is unreachable: $7$, $11$, $2023$ cannot be written as a sum of two squares.
:::

::: esercizio Theorem on friends and strangers [avanzato]
Among six people, any two either know each other or are strangers. Prove that there are three who all know one another, or three who are all strangers to one another.
>>> soluzione
**One person.** Take Ada. The others are five, divided into acquaintances and strangers: one of the two groups contains at least three.
---
**First case.** Ada knows three of them. If two of these know each other, with Ada they form the trio. Otherwise the three are strangers to one another.
---
**Second case.** Ada is a stranger to three. The same argument, with the two words swapped.
---
**Why six.** With five people seated in a circle, each a friend of their two neighbours only, both trios are missing.
:::

## Did you get it? {#domande}

::: domanda Initial assumption of a contradiction
To prove by contradiction "if $x$ is rational and $y$ is irrational, $x+y$ is irrational" we suppose that:
( ) $x$ is irrational. | This changes a hypothesis; by contradiction we negate the thesis.
(x) $x$ is rational, $y$ irrational and $x+y$ rational. | Hypotheses plus negated thesis: then $y=(x+y)-x$ is rational, absurd.
( ) $x+y$ is irrational. | It is the thesis: supposing it is going round in circles.
:::

::: domanda Value of a counterexample
A student finds a number for which a "for every $n$" claim fails. A colleague objects that it works for all the other numbers tried. Who is right?
(x) The student: the claim is false. | One exception refutes a "for every".
( ) The colleague: one exception is negligible. | It would be in statistics; here the sentence speaks of all.
( ) Neither: a general proof is needed. | To negate "for every" the single case is already a proof.
:::

::: domanda Product of primes plus one
We multiply the first $k$ prime numbers and add $1$. The number $N$ obtained:
( ) Is always prime. | $30031=59\cdot 509$ refutes it.
(x) Has only prime divisors larger than the $k$-th. | For the first $k$ it leaves remainder $1$.
( ) Is always composite. | $2\cdot 3+1=7$ is prime.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- "Every" requires an argument about a generic element; to refute it one counterexample is enough.
- Direct, contrapositive, by contradiction, by cases: they are equivalences, and we choose the most convenient.
- By contradiction we suppose hypotheses and negated thesis, and the negation must be written with care.
- Numerical confirmations guide the search. Certainty comes from the proof.
:::

**Before this lesson**: [Connectives and quantifiers](unit:logica-2).

**After this lesson**: [Circuits, constraints and satisfiability](unit:logica-4), [The principle of induction](unit:induzione-e-ricorrenze-1).

**Further reading**: M. Aigner and G. Ziegler, *Proofs from THE BOOK*; G. Pólya, *How to Solve It*.

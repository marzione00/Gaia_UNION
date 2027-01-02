---
unit: crittografia-su-reticoli-2
titolo: Learning with errors
sottotitolo: A system of linear equations that is solved at school, and that a disturbance of one unit makes intractable
volume: Quantumbra, galaxy of quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Equations true up to one
Two secret numbers, $x$ and $y$, between $0$ and $16$. Three relations are known, computed as on a dial of $17$ hours, and each may be wrong by one unit more or less:

$$12x+5y\approx2,\qquad14x+10y\approx3,\qquad13x+y\approx8\pmod{17}.$$

What are $x$ and $y$? And if the secret numbers were five hundred, with a thousand relations?
:::

Without errors [Gaussian elimination](unit:sistemi-lineari-2) would be enough, and five hundred unknowns would be solved in less than a second. With the errors, the case of two unknowns is tackled by trying them all, and that of five hundred resists every known computer. In $2005$ Oded Regev called this problem **learning with errors**. Today it protects a good part of the traffic of the network.

## The idea in words {#idea}

::: idea A clock with the minute hand only
Two jobs each last an unknown number of minutes. To find out, a few trials are made: twelve times the first and five times the second, in a row, and at the end one looks at the clock. The clock lacks the hour hand, and eyesight errs by a minute. So every trial gives a number between $0$ and $59$, without the total of the hours elapsed, and slightly uncertain.
:::

If the hour hand were there the uncertainty would be harmless: dividing by twelve it would shrink to five seconds. If eyesight were perfect two trials would be enough. The trouble comes from the union of the two things. To isolate the first job one must multiply and subtract the readings, and every multiplication enlarges the error of one minute until it covers the whole dial.

The analogy has two limits.

- With two jobs the possibilities are $3600$, and all of them are tried. With five hundred they are $60^{500}$.
- Whoever looks at the clock errs in spite of themselves. In cryptography the error is added on purpose, and whoever chose it knows it.

## The guided experiment {#esperimento}

Every cell is a possible pair $(x,y)$: $289$ in all. A cell stays green as long as all the known equations hold up to one unit. The yellow outline is the solution found by solving the first two as if they were exact.

::: previsione Sufficient equations
With the errors, how many equations are usually needed for a single cell to stay green?
( ) Two, as many as the unknowns.
(x) About four.
( ) About seventeen.
( ) No number is enough: the uncertainty remains.
>>> esito
About four. Every equation leaves standing three values out of seventeen, and $289\cdot\bigl(\tfrac3{17}\bigr)^4\approx0.3$: the intruders disappear. The information for finding the secret arrives early. What is missing, on a large scale, is a fast way of using it.
:::

::: laboratorio reticoli
{"vista":"errori","equazioni":1,"seme":2,"scelte":[{"nome":"(5, 12)","segreto":[5,12]},{"nome":"(11, 3)","segreto":[11,3]}]}
---
Add one equation at a time and count the green cells. Where is the yellow outline relative to the secret? Remove the errors and compare. Then touch a dark cell: the column on the right tells by how much each equation is off.
:::

Without errors the yellow falls on the secret already with two equations. With the errors it falls far away, in any cell, even if every equation is off by one unit at most.

## The formalism {#formalismo}

Computations are made [modulo](unit:aritmetica-modulare-1) an integer $q$. "Small" means near $0$ on the dial, in either direction: modulo $17$ the number $16$ is small, because it is $-1$.

::: definizione Learning with errors problem
Let $\vect s$ be a secret, a vector of $n$ numbers modulo $q$. One knows $m$ rows $\vect a_i$ chosen by lot and the numbers

$$b_i=\vect a_i\cdot\vect s+e_i\pmod q,$$

where the $e_i$ are small errors, chosen by lot and kept silent.

- **Search**: find $\vect s$.
- **Decision**: tell the pairs $(\vect a_i,b_i)$ from entirely random pairs.
:::

In compact form $\vect b=A\vect s+\vect e$, with $A$ an $m\times n$ table. The sizes used today are $q=3329$, $n$ from $512$ to $1024$, errors between $-3$ and $3$.

::: lettura Equations as strips
{"w":420,"h":222,"items":[{"t":"rect","p":[36,24,184,168],"c":"muted","r":6,"vuoto":true},{"t":"poly","pts":[[48.7,127.3],[201.1,71.8],[207.3,88.7],[54.9,144.2],[48.7,127.3]],"c":"force","w":1.8,"parte":"a"},{"t":"poly","pts":[[107.8,187.1],[130.4,26.4],[148.2,28.9],[125.6,189.6],[107.8,187.1]],"c":"force2","w":1.8,"parte":"a"},{"t":"poly","pts":[[186.4,165.0],[58.5,65.1],[69.6,51.0],[197.5,150.9],[186.4,165.0]],"c":"accent","w":1.8,"parte":"a"},{"t":"circle","p":[128,108,6],"c":"ax","parte":"s"},{"t":"text","p":[128,210],"s":"possible secrets","size":14.5,"c":"muted"},{"t":"text","p":[250,58],"s":"every equation","size":15,"c":"force","a":"start","parte":"a"},{"t":"text","p":[250,78],"s":"is a strip","size":15,"c":"force","a":"start","parte":"a"},{"t":"text","p":[250,124],"s":"the secret lies","size":15,"c":"ax","a":"start","parte":"s"},{"t":"text","p":[250,144],"s":"in all of them","size":15,"c":"ax","a":"start","parte":"s"}]}
---
$$\bigl|\,b_i-\parte{a}{\vect a_i\cdot\vect s}\,\bigr|\le\eta\quad\text{for every }i,\qquad\parte{s}{\vect s}\in\mathbb Z_q^n$$

[a] $\vect a_i\cdot\vect s$ : an exact equation would be a line; with the error it becomes a strip $2\eta+1$ wide
[s] $\vect s$ : the secret, in the intersection of all of them
:::

::: legge Uniqueness of the secret
With errors between $-\eta$ and $\eta$, the mean number of wrong secrets compatible with $m$ equations is about

$$q^n\Bigl(\frac{2\eta+1}q\Bigr)^m.$$

It becomes less than one when $m>n\,\dfrac{\ln q}{\ln\frac q{2\eta+1}}$.
:::

For $q=3329$, $n=512$ and $\eta=3$, $674$ equations are enough: a few more than the unknowns. The secret is determined, and nobody knows how to compute it.

**Why Gauss fails.** To eliminate an unknown one subtracts from an equation a multiple of another. The multiplier is any number modulo $q$, and multiplies the error too. After the first step an error of one unit is typically worth a quarter of $q$; after the second it is uniform, and the equation has stopped saying anything.

::: legge Errors and lattices
The points $A\vect x\bmod q$, as $\vect x$ varies, together with all the multiples of $q$, form a [lattice](unit:crittografia-su-reticoli-1) in $m$ dimensions. The vector $\vect b=A\vect s+\vect e$ is a lattice point shifted by $\vect e$: finding $\vect s$ means finding the point nearest to $\vect b$.
:::

The table $A$ is a bad basis of that lattice, chosen by lot. Whoever publishes $A$ and $\vect b$ publishes a target extremely near to a point, and keeps to themselves which.

::: legge From the average case to the worst case
Whoever could solve learning with errors on specimens chosen by lot, with errors wide enough relative to $\sqrt n$, could find almost minimal vectors in **any** lattice of dimension $n$.
:::

::: approfondimento A quantum proof for a defence against the quantum
Regev's theorem has a curious detail: its proof uses a quantum computer. It says that **if** someone could solve equations with errors, then a quantum machine, calling that solution to its aid, would solve the worst lattices. The machine stays on paper, and appears inside the reasoning, like an imaginary number in a computation that ends with a real number. The instrument most feared by yesterday's ciphers serves to give confidence to today's. The work received the Gödel prize in $2018$.
:::

## The proofs {#dimostrazione}

**The count of compatible secrets.** Fix a wrong secret $\vect s'\ne\vect s$. For $q$ prime the difference $\vect a_i\cdot(\vect s-\vect s')$ is a uniform number modulo $q$, because at least one component of $\vect s-\vect s'$ is invertible and the corresponding coefficient is random. So the discrepancy $b_i-\vect a_i\cdot\vect s'$ is uniform, and falls between $-\eta$ and $\eta$ with probability $\tfrac{2\eta+1}q$. The $m$ equations are independent, and the wrong secrets are $q^n-1$. $\square$

**The errors after an elimination.** From $\vect a_1$ and $\vect a_2$ the first unknown is eliminated with the multiplier $k=a_{21}a_{11}^{-1}$: the error becomes $e_2-k\,e_1$. The number $k$ is uniform modulo $q$. If $e_1=\pm1$ then $k\,e_1$ is uniform too: a single subtraction is enough to erase all news, except when $e_1=0$. $\square$

**The lattice.** The sum of two points of the form $A\vect x+q\vect z$, with $\vect x$ and $\vect z$ integer, has the same form, and so does the opposite of one of them: they are the integer combinations of the columns of $A$ and of the vectors $q\,\vect u_i$, with $\vect u_i$ the vectors of the canonical basis. The vector $\vect b$ is at distance $|\vect e|$ from the right point $A\vect s+q\vect z$. $\square$

## Worked examples {#esempi}

::: esempio The three initial equations
The secret is $(5,12)$. Check the three equations, and solve the first two as if they were exact.

**The discrepancies.** $12\cdot5+5\cdot12=120\equiv1$, written $2$: error $+1$. $14\cdot5+10\cdot12=190\equiv3$: error $0$. $13\cdot5+12=77\equiv9$, written $8$: error $-1$.

**The exact solution.** $12x+5y=2$ and $14x+10y=3$ give $(12,9)$: indeed $144+45=189\equiv2$ and $168+90=258\equiv3$.

**The reading.** An error of one unit in a single equation has moved the answer from $(5,12)$ to $(12,9)$. Neither of the two digits has survived.
:::

::: esempio Last candidate
With the three equations $(5,12)$ and $(0,7)$ remain compatible. The fourth is $7x+14y\approx15$. Who is left?

**The first.** $35+168=203\equiv16$: discrepancy $-1$. It passes.

**The second.** $98\equiv13$: discrepancy $+2$. It falls.
:::

::: esempio Equations for a real system
With $q=3329$, $n=512$ and errors between $-3$ and $3$, how many equations determine the secret?

**The computation.** $m>512\cdot\tfrac{\ln3329}{\ln(3329/7)}=512\cdot\tfrac{8.110}{6.164}=673.6$.

**The reading.** A cipher publishes $512$ of them or a few more, and even so very few secrets are plausible. The protection lies entirely in the cost of the computation.
:::

```python Gaussian elimination with and without errors
import numpy as np

q = 3329

def solve(A, b):
    """Gaussian elimination modulo q; None if the table is degenerate."""
    A, b = A.copy(), b.copy()
    for c in range(len(b)):
        p = next((r for r in range(c, len(b)) if A[r, c] % q), None)
        if p is None:
            return None
        A[[c, p]], b[[c, p]] = A[[p, c]], b[[p, c]]
        k = pow(int(A[c, c]), -1, q)
        A[c], b[c] = A[c] * k % q, b[c] * k % q
        for r in range(len(b)):
            if r != c:
                b[r] = (b[r] - A[r, c] * b[c]) % q
                A[r] = (A[r] - A[r, c] * A[c]) % q
    return b

rng = np.random.default_rng(1)
print("unknowns    right digits: without errors   with errors between -3 and 3")
for n in (1, 2, 4, 8, 16, 32):
    right = np.zeros(2)
    for _ in range(200):
        A, s = rng.integers(0, q, (n, n)), rng.integers(0, q, n)
        e = rng.integers(0, 2, (n, 3)).sum(1) - rng.integers(0, 2, (n, 3)).sum(1)
        for j, b in enumerate((A @ s % q, (A @ s + e) % q)):
            x = solve(A, b)
            if x is not None:
                right[j] += (x == s).mean() / 2
    print(f"{n:6} {right[0]:25.0f}% {right[1]:22.1f}%")
>>> uscita
unknowns    right digits: without errors   with errors between -3 and 3
     1                       100%                   35.0%
     2                       100%                    9.0%
     4                       100%                    0.5%
     8                       100%                    0.0%
    16                       100%                    0.0%
    32                       100%                    0.0%
```

With a single unknown one is saved when the error is zero, one time in three. From four upwards the method is blind.

## Common mistakes {#errori}

::: errore Average of many equations
In [regression](unit:regressione-1) problems errors are damped by collecting more data and minimising the sum of the squares. Modulo $q$ the road is closed: a difference of $16$ and one of $-1$ are the same thing, the sum of the squares has minima everywhere, and going down the slope leads nowhere.
:::

::: errore Larger errors for more security
Wide errors make the problem harder, and beyond a certain limit insoluble even for whoever owns the secret: $b$ becomes any number. The cipher lives in a corridor, which the [next lesson](unit:crittografia-su-reticoli-3) measures.
:::

::: errore Security attributed to the randomness of A
The table $A$ is public, and anyone can see it. It must be chosen **without tricks**: someone might build it together with a short basis of its lattice, and read everything. This is why in real systems $A$ is derived from a short seed, with a function that anyone can recompute.
:::

## Exercises {#esercizi}

::: esercizio Check of two candidates [base]
Modulo $17$, with errors between $-1$ and $1$: $3x+8y\approx4$, $11x+2y\approx9$, $6x+5y\approx12$. Which of $(2,4)$ and $(5,3)$ is compatible?
>>> soluzione
**The first.** $6+32=38\equiv4$, discrepancy $0$; $22+8=30\equiv13$, discrepancy $-4$: it falls.
---
**The second.** $15+24=39\equiv5$, $55+6=61\equiv10$, $30+15=45\equiv11$: discrepancies $-1$, $-1$, $+1$. It is compatible.
:::

::: esercizio Number of equations [base]
With $q=97$, $n=4$ and errors between $-2$ and $2$, how many equations are needed for the secret to be unique, on average? How many secrets would have to be tried by force?
>>> soluzione
**The equations.** $m>4\cdot\tfrac{\ln97}{\ln19.4}=4\cdot\tfrac{4.575}{2.965}=6.2$: seven.
---
**The secrets.** $97^4\approx8.9\cdot10^7$: a few seconds. With $n=40$ they would be $10^{79}$.
:::

::: esercizio Sums and products of errors [medio]
Every error is $-1$, $0$ or $1$ with probability $\tfrac14,\tfrac12,\tfrac14$. What is the typical size of the sum of a hundred errors? And of the product of an error by a random number modulo $3329$? Which operation can whoever encrypts perform?
>>> soluzione
**The sum.** The variance of each is $\tfrac12$, that of the sum $50$: about $7$, in one direction or the other.
---
**The product.** Uniform over the whole dial, as soon as the error is different from zero.
---
**The rule.** Adding equations is harmless, multiplying them by large numbers is ruinous. The cipher will use only sums; whoever attacks is forced into products.
:::

::: esercizio Secret replaced by the errors [medio]
Let $A_0$ and $\vect b_0$ be the first $n$ equations, with $A_0$ invertible. Show that the others can be rewritten with $\vect e_0$ as the unknown instead of $\vect s$. What advantage does it give?
>>> soluzione
**The substitution.** $\vect s=A_0^{-1}(\vect b_0-\vect e_0)$. Another equation $b=\vect a\cdot\vect s+e$ becomes $b-\vect a A_0^{-1}\vect b_0=-\vect aA_0^{-1}\vect e_0+e$.
---
**The form.** It is again an equation with errors: coefficients $-\vect aA_0^{-1}$, still random, and secret $\vect e_0$.
---
**The advantage.** The new secret is **small**. Choosing small secrets from the start leaves the problem as hard as before, and allows shorter keys: real ciphers do so.
:::

::: esercizio From decision to search [avanzato]
An oracle tells pairs with errors from random pairs, with $q$ prime and not too large. Use it to find the first component $s_1$ of the secret.
>>> soluzione
**The attempt.** Suppose $s_1=k$. To every pair $(\vect a,b)$ a random number $r$ is added: the first component of $\vect a$ becomes $a_1+r$, and $b$ becomes $b+r\,k$.
---
**If $k$ is right.** $b+rk=(\vect a+r\vect u_1)\cdot\vect s+e$: the new pairs have the same form, and the oracle recognises them.
---
**If $k$ is wrong.** A term $r(k-s_1)$ is left, uniform because $k-s_1$ is invertible: the pairs are random, and the oracle says so. At most $q$ attempts per component are enough. Distinguishing is as hard as finding. $\square$
:::

## Did you get it? {#domande}

::: domanda Origin of the hardness
Why does Gauss's method fail with errors of one unit?
( ) Computers round integers. | Computations modulo $q$ are exact.
(x) Eliminating an unknown multiplies the error by large numbers, and modulo $q$ it becomes uniform. | A single step erases almost all news.
( ) Equations with errors are mutually incompatible. | A compatible secret always exists, the true one.
:::

::: domanda Information and computation
Eight hundred equations determine a single secret of $512$ components. What is concluded?
( ) There are too many equations, and the cipher is insecure. | The cost of the known attacks stays enormous.
( ) The secret is therefore public. | Nobody knows how to find it in useful time.
(x) The information is all there, and the protection lies in the cost of the computation. | It is the difference from the one-time pad.
:::

::: domanda Sense of Regev's reduction
What does the theorem on the worst case guarantee?
( ) A quantum machine is needed to encrypt. | It appears only in the proof.
(x) Choosing specimens by lot gives problems as hard as the worst lattices. | There are no weak keys due to bad luck.
( ) No algorithm will ever solve lattices. | The theorem connects two problems, without saying how hard they are.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- Learning with errors asks to find $\vect s$ from $\vect b=A\vect s+\vect e\pmod q$, with $\vect e$ small and unknown.
- A few equations more than the unknowns determine the secret; nobody knows how to compute it on a large scale.
- Eliminating unknowns multiplies the errors and makes them uniform; adding equations leaves them small.
- It is a closest-point problem in a lattice given by a bad basis.
- Random specimens are as hard as the worst lattices.
:::

**Before this lesson**: [Lattices and bases](unit:crittografia-su-reticoli-1); [Arithmetic of residue classes](unit:aritmetica-modulare-1).

**After this lesson**: [Regev's cipher](unit:crittografia-su-reticoli-3).

**Further reading**: O. Regev, “On lattices, learning with errors, random linear codes, and cryptography”, *Journal of the ACM*, 2009; O. Regev, “The learning with errors problem”, *IEEE Conference on Computational Complexity*, 2010; C. Peikert, “A decade of lattice cryptography”, *Foundations and Trends in Theoretical Computer Science*, 2016.

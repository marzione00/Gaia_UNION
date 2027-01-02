---
unit: matrici-densita-e-canali-2
titolo: Partial trace and reduced states
sottotitolo: One can know everything about a state, and nothing about its parts
volume: Quantumbra, galaxy of quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema State of one part of an entangled pair
Ada and Bruno have two qubits in the state $\tfrac{\ket{00}+\ket{11}}{\sqrt2}$. Everything is known about the state: it is written here, with no coins and no faulty sources. Ada has only her own qubit. What state does it have?
:::

No vector works. Whatever question Ada asks her qubit, the answer is random, while a vector always has at least one question with a certain answer. The previous lesson prepared the tool: Ada is entitled to a density matrix, even though nobody has tossed any coin.

And there is a second question. Bruno, far away, can measure his qubit, turn it, destroy it. What changes for Ada, as long as he says nothing?

## The idea in words {#idea}

::: idea The comparison and the columns
Two columns of digits, each filled with a coin, can be equal row by row. Whoever sees only the first has an ordinary list. The rule lies in the comparison, and tearing the sheet in two loses it all.
:::

To obtain what is left to Ada one does what the person tearing the sheet does: consider all the ways in which the other part may have gone, and add the probabilities. The operation is called **partial trace**.

The analogy has two limits.

- In the two columns the digits were already written. In an entangled pair no answer is decided beforehand, as the [game of the two questions](unit:sistemi-composti-ed-entanglement-4) shows.
- The sheet can be glued back together. Two separated qubits are rejoined only if they meet again, or if Bruno communicates what he has read.

## The guided experiment {#esperimento}

In the laboratory the pair is $\cos\tfrac\theta2\ket{00}+\sin\tfrac\theta2\ket{11}$. Bruno chooses a direction and measures: the two arrows are the states left to Ada, one for each answer. The green point is what Ada has as long as Bruno says nothing.

::: previsione Choice of the remote instrument
With the bond at its maximum, Bruno goes from direction $0°$ to direction $90°$. How does the share of $0$ read by Ada change?
( ) It goes from $100\%$ to $50\%$.
( ) It depends on what Bruno read, and so it changes every time.
(x) It stays $50\%$.
( ) It falls a little, because the measurement disturbs her qubit too.
>>> esito
The two arrows change: first $\ket0$ and $\ket1$, then $\ket+$ and $\ket-$. Their average is always the centre. Bruno decides by which recipe Ada's state is prepared, and the recipe is precisely what no measurement reveals.
:::

::: laboratorio miscele
{"vista":"meta","legame":60,"misura":0}
---
With the bond at $87\%$ turn Bruno's direction from $0°$ to $180°$ and follow the green point. Then stop Bruno and change the bond: when is Ada's entropy half a bit? What happens to the two arrows when the bond is zero?
:::

The point stays still, while the arrows change direction and frequency. Half a bit is reached with a bond close to $63\%$. Without a bond the two arrows coincide: Ada has a vector all her own, and Bruno can do whatever he wants.

## The formalism {#formalismo}

We write the amplitudes of the pair in the [table](unit:sistemi-composti-ed-entanglement-1) $M=\begin{pmatrix}a&b\\c&d\end{pmatrix}$: the row is Ada's qubit, the column Bruno's. If Bruno reads $0$ Ada is left with the first column, if he reads $1$ with the second. Forgetting the answer we add the two tables:

$$\rho_A=\begin{pmatrix}a\\c\end{pmatrix}\begin{pmatrix}a^*&c^*\end{pmatrix}+\begin{pmatrix}b\\d\end{pmatrix}\begin{pmatrix}b^*&d^*\end{pmatrix}=MM^\dagger.$$

::: definizione Partial trace
Ada's **reduced density matrix** is

$$\rho_A=\operatorname{Tr}_B\ket\Psi\bra\Psi=\sum_k\bra{k}_B\,\ket\Psi\bra\Psi\,\ket{k}_B,$$

where $k$ runs over any basis of Bruno's qubit.
:::

::: lettura The rows are multiplied
{"w":428,"h":160,"items":[{"t":"text","p":[92,26],"s":"amplitudes","size":14,"c":"muted"},{"t":"rect","p":[38,44,108,44],"c":"force","r":6,"vuoto":true,"parte":"u"},{"t":"text","p":[65,73],"s":"a","size":21,"c":"ax","i":true,"parte":"u"},{"t":"text","p":[119,73],"s":"b","size":21,"c":"ax","i":true,"parte":"u"},{"t":"text","p":[22,72],"s":"0","size":15,"c":"muted"},{"t":"rect","p":[38,96,108,44],"c":"accent","r":6,"vuoto":true,"parte":"v"},{"t":"text","p":[65,125],"s":"c","size":21,"c":"ax","i":true,"parte":"v"},{"t":"text","p":[119,125],"s":"d","size":21,"c":"ax","i":true,"parte":"v"},{"t":"text","p":[22,124],"s":"1","size":15,"c":"muted"},{"t":"arrow","p":[162,92,206,92],"c":"muted","w":2},{"t":"text","p":[318,26],"s":"left half","size":14,"c":"muted"},{"t":"rect","p":[222,44,92,44],"c":"force","r":6,"vuoto":true,"parte":"u"},{"t":"text","p":[268,72],"s":"a² + b²","size":17,"c":"ax","i":true,"parte":"u"},{"t":"rect","p":[320,44,92,44],"c":"force2","r":6,"vuoto":true,"parte":"m"},{"t":"text","p":[366,72],"s":"ac + bd","size":17,"c":"ax","i":true,"parte":"m"},{"t":"rect","p":[222,96,92,44],"c":"force2","r":6,"vuoto":true,"parte":"m"},{"t":"text","p":[268,124],"s":"ac + bd","size":17,"c":"ax","i":true,"parte":"m"},{"t":"rect","p":[320,96,92,44],"c":"accent","r":6,"vuoto":true,"parte":"v"},{"t":"text","p":[366,124],"s":"c² + d²","size":17,"c":"ax","i":true,"parte":"v"}]}
---
$$\rho_A=\begin{pmatrix}\parte{u}{a^2+b^2}&\parte{m}{ac+bd}\\\parte{m}{ac+bd}&\parte{v}{c^2+d^2}\end{pmatrix}$$

[u] the first row : the probability that Ada reads $0$
[v] the second row : the probability that she reads $1$
[m] row times row : how much the two rows are aligned. If they are perpendicular the agreement is zero
:::

(The amplitudes in the figure are real; with complex ones the second row must be conjugated.)

::: legge Absence of signals at a distance
Ada's probabilities depend only on $\rho_A$. Whatever gate or measurement Bruno applies to his own qubit, as long as he does not communicate the result $\rho_A$ stays the same.
:::

Entanglement therefore **does not carry messages**. The bond is seen only by comparing the two lists of answers, and the comparison travels by ordinary means.

**How much Ada is missing.** For a pair in a pure state the length $\ell$ of Ada's point and the [bond](unit:sistemi-composti-ed-entanglement-2) $C$ satisfy $\ell^2+C^2=1$. The eigenvalues of $\rho_A$ are the weights $\tfrac{1\pm\ell}2$ of the Schmidt form, and those of $\rho_B$ are the same.

::: legge Equality of the entropies
If the pair is in a pure state, the two halves have the same entropy: $S(\rho_A)=S(\rho_B)$. It is one bit for a Bell pair, zero for a product.
:::

With ordinary coins the opposite happens: whoever knows everything about the pair knows everything about each coin. Here the parts can be **more** unknown than the whole.

**The reverse path.** Every density matrix can be read as half of a larger pure state. If $\rho=\sum_kp_k\ket{e_k}\bra{e_k}$, the pair $\sum_k\sqrt{p_k}\,\ket{e_k}\ket{k}$ is enough. We say it has been **purified**. A faulty source and half of a pair are, for whoever receives them, the same thing: often the defect is precisely this, a bond with something nobody is looking at.

::: metodo Calculation of the reduced state
1. Put the amplitudes in a table, with the part of interest on the rows.
2. Multiply each row by each row, conjugating the second: these are the elements of $\rho$.
3. Check that the diagonal adds up to $1$.
4. Obtain the point, the length $\ell$ and the weights $\tfrac{1\pm\ell}2$.
:::

::: approfondimento Reduced states of a random system
Take twenty qubits in a pure state chosen at random and look at ten of them. How unknown are they? At most ten bits. Don Page computed the average in $1993$: about $9.28$ bits, that is the maximum minus $0.72$. The larger the system, the more each half of it resembles pure chance, even though the whole is a definite state. It is one of the ways of explaining why an isolated piece of matter looks hot and disordered to whoever observes a part of it.
:::

## The proofs {#dimostrazione}

**Ada's probabilities.** Ada reads $m$ and Bruno $k$ with probability $|\bra m\bra k\Psi\rangle|^2$. The probability of $m$, whatever Bruno reads, is the sum over $k$: $\sum_k\bra m\braket k\Psi\braket\Psi k\ket m=\bra m\rho_A\ket m$. $\square$

**Bruno turns his qubit.** A gate $U$ on Bruno transforms the table into $MU^{\mathsf T}$. Then $\rho_A$ becomes $MU^{\mathsf T}(MU^{\mathsf T})^\dagger=M\,U^{\mathsf T}U^*M^\dagger=MM^\dagger$, because $U^{\mathsf T}U^*=(U^\dagger U)^{\mathsf T}=I$. $\square$

**Bruno measures.** Measuring in a different basis amounts to turning before measuring, and the sum over the answers is the same as before. That is why the basis of the partial trace is free. $\square$

**Equal entropies.** With the singular values $M=\sigma_0u_0v_0^{\mathsf T}+\sigma_1u_1v_1^{\mathsf T}$. Then $MM^\dagger$ has eigenvalues $\sigma_0^2,\sigma_1^2$, and Bruno's matrix, $M^{\mathsf T}M^*$, the same ones. $\square$

## Worked examples {#esempi}

::: esempio Reduced state of an unbalanced pair
The pair is $\tfrac{\sqrt3}2\ket{00}+\tfrac12\ket{11}$. Find $\rho_A$ and the entropy. Then Bruno measures along $\ket+,\ket-$: what does Ada receive?

**The half.** Rows $(\tfrac{\sqrt3}2,0)$ and $(0,\tfrac12)$: $\rho_A=\begin{pmatrix}\tfrac34&0\\0&\tfrac14\end{pmatrix}$, entropy $0.81$ bits.

**Bruno's measurement.** Each of the two answers comes out half the time, and leaves Ada $\tfrac{\sqrt3}2\ket0\pm\tfrac12\ket1$.

**The reading.** They are the two states at $\pm60°$, which half and half give $z=\tfrac12$: again $\begin{pmatrix}\tfrac34&0\\0&\tfrac14\end{pmatrix}$. They are the two recipes of the previous lesson, and Bruno chooses which to use.
:::

::: esempio Reduced state with three terms
$\ket\Psi=\tfrac{\ket{00}+\ket{01}+\ket{10}}{\sqrt3}$. Find $\rho_A$, the length and the bond.

**The matrix.** Rows $\tfrac1{\sqrt3}(1,1)$ and $\tfrac1{\sqrt3}(1,0)$: $\rho_A=\tfrac13\begin{pmatrix}2&1\\1&1\end{pmatrix}$.

**The point.** $x=\tfrac23$ and $z=\tfrac13$: $\ell=\tfrac{\sqrt5}3\approx0.745$.

**The bond.** $C=2\bigl|0-\tfrac13\bigr|=\tfrac23$, and $\tfrac59+\tfrac49=1$. The entropy is $0.55$ bits.
:::

::: esempio Loss of coherence from computational residue
A circuit takes $\ket+$ to $\tfrac{\ket0\ket{s_0}+\ket1\ket{s_1}}{\sqrt2}$, where $s$ is a service qubit nobody looks at any more, and $\braket{s_0}{s_1}=\tfrac12$. What remains of the main qubit?

**The matrix.** Diagonal $\tfrac12,\tfrac12$, and off it $\tfrac12\braket{s_1}{s_0}=\tfrac14$.

**The effect.** $x=\tfrac12$: a measurement along $\ket+,\ket-$ gives $\ket+$ in $75\%$ of cases, against the $100\%$ of before.

**The reading.** It is the price of [garbage left lying around](unit:porte-a-piu-qubit-3), written with a density matrix. If the two service states were equal the damage would be zero, if they were perpendicular it would be complete.
:::

```python Half of a pair, while the other is measured
from math import cos, log2, radians, sin, sqrt

def half(a, b, c, d):
    """The point (x, z) of the left part, for real amplitudes."""
    return 2 * (a * c + b * d), a * a + b * b - c * c - d * d

def entropy(x, z):
    l = sqrt(x * x + z * z)
    return abs(sum(p * log2(p) for p in ((1 + l) / 2, (1 - l) / 2) if p > 1e-12))

states = {"Bell": (1, 0, 0, 1), "unbalanced": (sqrt(3), 0, 0, 1), "three terms": (1, 1, 1, 0)}
for name, v in states.items():
    n = sqrt(sum(k * k for k in v))
    a, b, c, d = (k / n for k in v)
    x, z = half(a, b, c, d)
    print(f"{name:12} x = {x:.3f}, z = {z:.3f}, {entropy(x, z):.3f} bit")
    for degrees in (0, 60, 90):
        u, w = cos(radians(degrees / 2)), sin(radians(degrees / 2))
        mean, shares = [0, 0], []
        for p, q in ((u, w), (-w, u)):             # Bruno's two answers
            up, down = a * p + b * q, c * p + d * q
            shares.append(up**2 + down**2)
            mean[0] += 2 * up * down     # already weighted with the share
            mean[1] += up**2 - down**2
        print(f"   Bruno at {degrees:2}°: {shares[0]:.3f} {shares[1]:.3f}  average {mean[0] + 1e-9:.3f} {mean[1] + 1e-9:.3f}")
>>> uscita
Bell         x = 0.000, z = 0.000, 1.000 bit
   Bruno at  0°: 0.500 0.500  average 0.000 0.000
   Bruno at 60°: 0.500 0.500  average 0.000 0.000
   Bruno at 90°: 0.500 0.500  average 0.000 0.000
unbalanced   x = 0.000, z = 0.500, 0.811 bit
   Bruno at  0°: 0.750 0.250  average 0.000 0.500
   Bruno at 60°: 0.625 0.375  average 0.000 0.500
   Bruno at 90°: 0.500 0.500  average 0.000 0.500
three terms  x = 0.667, z = 0.333, 0.550 bit
   Bruno at  0°: 0.667 0.333  average 0.667 0.333
   Bruno at 60°: 0.872 0.128  average 0.667 0.333
   Bruno at 90°: 0.833 0.167  average 0.667 0.333
```

The shares of the two answers change with Bruno's direction. The average stays, row after row, the one written above.

## Common mistakes {#errori}

::: errore Signalling through entanglement
“Bruno measures and at once Ada's state becomes $\ket0$ or $\ket1$.” True for whoever knows Bruno's answer. Ada, who does not, has the same density matrix as before, and no measurement tells her that anything has happened.
:::

::: errore State vector attributed to a single qubit
In an entangled register the question “in which $\ket\psi$ is qubit $3$?” has an answer only if that qubit is separate from all the others. In the other cases the answer is a density matrix.
:::

::: errore Reconstruction of the whole from the parts
$\tfrac{\ket{00}+\ket{11}}{\sqrt2}$ and $\tfrac{\ket{00}-\ket{11}}{\sqrt2}$ have the same two halves, both $\tfrac12I$, and are perpendicular states. The reduced matrices say everything about the parts and keep silent about the comparison.
:::

## Exercises {#esercizi}

::: esercizio Partial trace of a given state [base]
$\ket\Psi=\tfrac1{\sqrt{10}}(2,1,1,2)$, in the order $00,01,10,11$. Find $\rho_A$.
>>> soluzione
**The rows.** $\tfrac1{\sqrt{10}}(2,1)$ and $\tfrac1{\sqrt{10}}(1,2)$.
---
**The matrix.** Diagonal $\tfrac5{10},\tfrac5{10}$, off it $\tfrac{2+2}{10}$: $\rho_A=\begin{pmatrix}0.5&0.4\\0.4&0.5\end{pmatrix}$.
:::

::: esercizio Local probabilities along two axes [base]
For the state of the previous exercise, with what probability does Ada read $\ket+$? What is the bond?
>>> soluzione
**The reading.** $x=0.8$: $\tfrac{1.8}2=0.9$.
---
**The bond.** $z=0$ and $\ell=0.8$, so $C=\sqrt{1-0.64}=0.6$. With the determinant: $2\cdot\tfrac{4-1}{10}=0.6$.
:::

::: esercizio Purification of a mixture [medio]
A source sends $\ket0$ in $90\%$ of cases and $\ket1$ in the others. Write a pair in a pure state of which its qubit is one half. How bound is it?
>>> soluzione
**The pair.** $\sqrt{0.9}\ket{00}+\sqrt{0.1}\ket{11}$: the rows are perpendicular, and the diagonal is $0.9,0.1$.
---
**The bond.** $2\sqrt{0.09}=0.6$.
---
**Other answers.** By turning the second qubit with any gate we get other purifications, all with the same half.
:::

::: esercizio Loss of one qubit of a GHZ state [medio]
In the state $\tfrac{\ket{000}+\ket{111}}{\sqrt2}$ the right-hand qubit is lost. What density matrix is left to the other two? Is it an entangled state?
>>> soluzione
**The sum.** The lost qubit was $0$ with $\ket{00}$ in front, or $1$ with $\ket{11}$: $\rho=\tfrac12\ket{00}\bra{00}+\tfrac12\ket{11}\bra{11}$.
---
**The entanglement.** It has vanished. A coin and two copies of its result give the same matrix: the two qubits agree, like two photocopies.
:::

::: esercizio Invariance of the reduced state [avanzato]
Bruno measures his half of $\cos\tfrac\theta2\ket{00}+\sin\tfrac\theta2\ket{11}$ along a direction $\beta$ degrees from the vertical. Find the shares of the two answers and Ada's states, and check that the average is $(0,\cos\theta)$ in the $x,z$ plane.
>>> soluzione
**The states.** The answer $+$ leaves, without normalizing, $\bigl(\cos\tfrac\theta2\cos\tfrac\beta2,\ \sin\tfrac\theta2\sin\tfrac\beta2\bigr)$; the answer $-$ leaves $\bigl(-\cos\tfrac\theta2\sin\tfrac\beta2,\ \sin\tfrac\theta2\cos\tfrac\beta2\bigr)$.
---
**The shares.** They are the squares of the lengths: $\tfrac{1\pm\cos\theta\cos\beta}2$.
---
**The average.** For $z$ we add the differences of the squares: $\cos^2\tfrac\theta2-\sin^2\tfrac\theta2=\cos\theta$, because $\cos^2\tfrac\beta2+\sin^2\tfrac\beta2=1$. For $x$ the two double products are opposite: $0$. The angle $\beta$ has disappeared. $\square$
:::

## Did you get it? {#domande}

::: domanda Entropy of the whole and of the parts
A Bell pair is in a pure state. How many bits are missing to whoever knows the whole pair? And to whoever has only one half?
(x) Zero, and one. | The whole has zero entropy, each half is at the centre of the ball.
( ) Zero, and zero: whoever knows everything about the whole knows everything about the parts. | That holds for ordinary objects. Here the news lies in the comparison.
( ) Two, and one. | Two bits would be missing if the two halves were independent coins.
:::

::: domanda Impossibility of transmitting with pairs alone
Bruno wants to send Ada a bit. They have a thousand Bell pairs. To say “one” he measures all his halves along $z$, to say “zero” along $x$. Does it work?
( ) Yes, with a larger number of pairs. | The difference is zero, whatever the number.
( ) Yes: in the first case Ada finds $\ket0$ and $\ket1$, in the second $\ket+$ and $\ket-$. | They are two recipes for the same density matrix, and no measurement separates them.
(x) No: in both cases each of Ada's qubits is random. | $\rho_A=\tfrac12I$ stays the same whatever Bruno does.
:::

::: domanda Diagnosis of a loss of coherence
A qubit that should be in $\ket+$ has density matrix $\tfrac12I$. Which explanation is compatible?
(x) It has become maximally entangled with something we do not control. | Half of a Bell pair has precisely this matrix.
( ) It has lost some agreement, about half. | Half the agreement would leave $\tfrac14$ off the diagonal.
( ) It was turned by mistake into $\ket0$. | $\ket0$ is pure, and its matrix has a $1$ on the diagonal.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- The state of a part is $\rho_A=MM^\dagger$: the rows of the table, multiplied together.
- The two halves of a pure pair have the same entropy, from zero to one bit.
- Bruno chooses the recipe, never the point: entanglement transmits no messages.
- A mixture can always be read as a bond with something left out of the account.
:::

**Before this lesson**: [Mixed states and the density matrix](unit:matrici-densita-e-canali-1); [Separable and entangled states](unit:sistemi-composti-ed-entanglement-2).

**After this lesson**: [Quantum channels](unit:matrici-densita-e-canali-3).

**Further reading**: M. A. Nielsen, I. L. Chuang, *Quantum Computation and Quantum Information*, sections 2.4.3 and 2.5; D. N. Page, “Average entropy of a subsystem”, 1993; N. D. Mermin, *Quantum Computer Science*, chapter 1.

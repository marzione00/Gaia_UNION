---
unit: sistemi-composti-ed-entanglement-2
titolo: Separable and entangled states
sottotitolo: Recognizing a bond, measuring it, undoing it
volume: Quantumbra, galaxy of quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Criterion for recognising entanglement
Two laboratories send you their pairs. The first is $\tfrac1{\sqrt7}(2,1,-1,1)$, the second $\tfrac1{\sqrt{10}}(2,1,-2,-1)$: the four amplitudes of $\ket{00},\ket{01},\ket{10},\ket{11}$. The numbers look alike. One of the two pairs is made of two qubits that do not know each other, the other of two qubits bound almost as much as possible. Which one? And how much?
:::

The previous lesson gave the definition. Here we turn it into a ten-second calculation, which moreover measures **how much** the two are bound, and shows that every pair, even the most complicated, is a turned version of a very simple case.

## The idea in words {#idea}

::: idea The area between two arrows
Draw the two rows of the table as two arrows in the plane. If they are aligned, the parallelogram they form is flat and has zero area: product. If they are perpendicular and equally long, the area is the largest possible: maximum bond. In between, the area measures the bond. That area has a name centuries old, **determinant**.
:::

Turning the right-hand qubit turns the two arrows together, and the area stays the same. Turning the left-hand one mixes them, though with a rotation, and the area again stays the same. Ada and Bruno can do what they like, each to their own qubit: the bond does not change.

The analogy has two limits.

- The arrows can be drawn in the plane only if the amplitudes are real. With complex amplitudes the determinant works the same way, the drawing less so.
- An area is computed by looking at the table. In the laboratory the table must be reconstructed with many measurements, or one looks at how random the single qubits are.

## The guided experiment {#esperimento}

In the laboratory the first pair of the problem. The four amplitudes are written before normalizing, and the laboratory divides by the length.

::: previsione Length of the reduced Bloch vector
The rows are $(2,1)$ and $(-1,1)$, almost perpendicular. How long, on the sphere, is the arrow left to each qubit alone? Length $1$ means a full state, $0$ a coin in every direction.
( ) $1$
(x) $0.52$
( ) $0$
( ) $0.86$
>>> esito
The bond is $\tfrac67\approx0.857$, and the length is what is missing to complete the circle: $\sqrt{1-0.857^2}\approx0.515$. The more the two are bound, the less each possesses alone.
:::

::: laboratorio coppie
{"vista":"tabella","ampiezze":[2,1,-1,1]}
---
Write the second pair, $2,1,-2,-1$, and read the two factors. Then, starting from the first, change a single amplitude until the bond vanishes. What value is needed in place of the last $1$?
:::

The second pair is $\tfrac{\ket0-\ket1}{\sqrt2}$ times $\tfrac{2\ket0+\ket1}{\sqrt5}$: two qubits that do not know each other. For the first $d=-\tfrac12$ is needed, because $2\cdot(-\tfrac12)=1\cdot(-1)$.

## The formalism {#formalismo}

::: legge Determinant criterion
The state $a\ket{00}+b\ket{01}+c\ket{10}+d\ket{11}$ is separable if and only if

$$ad-bc=0.$$
:::

The **bond** of the pair, which in the books is called *concurrence*, is

$$C=2\,|ad-bc|,\qquad 0\le C\le1.$$

It is $0$ for products and $1$ for Bell states.

::: lettura Two tables compared
{"w":430,"h":192,"items":[{"t":"rect","p":[66,44,52,52],"c":"accent","vuoto":true,"r":4,"parte":"p"},{"t":"text","p":[92.0,76.0],"s":"½","size":17,"c":"ax","i":true,"parte":"p"},{"t":"rect","p":[118,44,52,52],"c":"accent","vuoto":true,"r":4,"parte":"p"},{"t":"text","p":[144.0,76.0],"s":"½","size":17,"c":"ax","i":true,"parte":"p"},{"t":"rect","p":[66,96,52,52],"c":"accent","vuoto":true,"r":4,"parte":"p"},{"t":"text","p":[92.0,128.0],"s":"½","size":17,"c":"ax","i":true,"parte":"p"},{"t":"rect","p":[118,96,52,52],"c":"accent","vuoto":true,"r":4,"parte":"p"},{"t":"text","p":[144.0,128.0],"s":"½","size":17,"c":"ax","i":true,"parte":"p"},{"t":"rect","p":[262,44,52,52],"c":"force","vuoto":true,"r":4,"parte":"e"},{"t":"text","p":[288.0,76.0],"s":"1/√2","size":17,"c":"ax","i":true,"parte":"e"},{"t":"rect","p":[314,44,52,52],"c":"force","vuoto":true,"r":4,"parte":"e"},{"t":"text","p":[340.0,76.0],"s":"0","size":17,"c":"ax","i":true,"parte":"e"},{"t":"rect","p":[262,96,52,52],"c":"force","vuoto":true,"r":4,"parte":"e"},{"t":"text","p":[288.0,128.0],"s":"0","size":17,"c":"ax","i":true,"parte":"e"},{"t":"rect","p":[314,96,52,52],"c":"force","vuoto":true,"r":4,"parte":"e"},{"t":"text","p":[340.0,128.0],"s":"1/√2","size":17,"c":"ax","i":true,"parte":"e"},{"t":"text","p":[118,28],"s":"equal rows","size":15,"c":"accent","parte":"p"},{"t":"text","p":[314,28],"s":"different rows","size":15,"c":"force","parte":"e"},{"t":"text","p":[118,178],"s":"two qubits, each with its state","size":13.5,"c":"muted","parte":"p"},{"t":"text","p":[314,178],"s":"one state for the pair","size":13.5,"c":"muted","parte":"e"}]}
---
$$\parte{p}{\tfrac12\cdot\tfrac12-\tfrac12\cdot\tfrac12=0},\qquad \parte{e}{\tfrac1{\sqrt2}\cdot\tfrac1{\sqrt2}-0=\tfrac12}$$

[p] $C=0$ : each qubit is in $\ket+$, and each has its full arrow
[e] $C=1$ : a Bell pair: no arrows, everything lies in the comparison
:::

**What is left to each.** For each qubit of the pair the three means $\langle X\rangle,\langle Y\rangle,\langle Z\rangle$ can be measured, and they form an arrow. If the pair is in a pure state, the two arrows have the same length $\ell$, and

$$\ell^2+C^2=1.$$

It is a practical way of discovering entanglement without looking at the pair: if a carefully prepared qubit answers at random in **every** direction, the rest of its information is bound to something else.

::: legge Schmidt form
Every state of a pair can be written, by choosing a suitable basis for each qubit, with only **two** terms:

$$\ket\Psi=\sqrt{p}\,\ket{e_0}\ket{f_0}+\sqrt{1-p}\,\ket{e_1}\ket{f_1},\qquad p=\frac{1+\ell}2.$$
:::

The number of terms is the **rank** of the table: one for products, two for entangled states. It is the singular value decomposition, applied to a table of amplitudes. And it says how to build any pair: start from $\sqrt p\,\ket{00}+\sqrt{1-p}\,\ket{11}$, which takes **one** controlled gate, and then each turns their own qubit.

::: metodo Analysis of a pair
1. Write the table and compute $ad-bc$.
2. If it is zero, a nonzero row gives qubit $0$, and the coefficients that multiply it give qubit $1$.
3. If it is nonzero, compute $C$, then $\ell=\sqrt{1-C^2}$, then the weights $\tfrac{1\pm\ell}2$.
4. To count it in bits: $S=-p\log_2p-(1-p)\log_2(1-p)$, the entropy of the two weights, which goes from $0$ to $1$.
:::

::: approfondimento Monogamy of entanglement
With three qubits a new rule appears. If the first and the second are bound to the maximum, the third is left out: their state is pure, hence a product with everything else. More generally, the squares of the bonds a qubit has with the others add up to no more than $1$. This is called the **monogamy** of entanglement. A spy wanting to bind to Ada's qubit would have to weaken its bond with Bruno's, and the two would notice by comparing a few answers.
:::

## The proofs {#dimostrazione}

**The determinant.** If the state is a product, $ad-bc=\alpha\gamma\cdot\beta\delta-\alpha\delta\cdot\beta\gamma=0$. Conversely, if $ad=bc$ the two rows are proportional: the table is a column of coefficients times a row, that is a product. $\square$

**Local gates preserve the bond.** $A\otimes B$ transforms the table $M$ into $A\,M\,B^{\mathsf T}$, and the determinant of a product is the product of the determinants. A unitary matrix has determinant of modulus $1$, so $|\det M|$ stays the same. $\square$

**The Schmidt form and the circle rule.** The singular value decomposition writes $M=\sigma_0\,u_0v_0^{\mathsf T}+\sigma_1\,u_1v_1^{\mathsf T}$, with orthonormal $u_k$ and orthonormal $v_k$. The length of the state gives $\sigma_0^2+\sigma_1^2=1$, and $|\det M|=\sigma_0\sigma_1$. With $p=\sigma_0^2$ qubit $1$, measured in the basis $u_0,u_1$, gives the two answers with probabilities $p$ and $1-p$; in any basis perpendicular to that axis it gives them evenly, because the mixed terms vanish. Its arrow has length $\ell=2p-1$. Finally

$$\ell^2+C^2=(2p-1)^2+4p(1-p)=1.\qquad\square$$

## Worked examples {#esempi}

::: esempio Determinant test on two pairs
Examine the two pairs of the problem with the method.

**The first.** $ad-bc=\tfrac{2\cdot1-1\cdot(-1)}7=\tfrac37$. $C=\tfrac67\approx 0.857$, $\ell=\tfrac{\sqrt{13}}7\approx 0.515$, weights $0.758$ and $0.242$. In bits, $S\approx0.80$.

**The second.** $\tfrac{2\cdot(-1)-1\cdot(-2)}{10}=0$. The first row gives $\tfrac{2\ket0+\ket1}{\sqrt5}$, the coefficients $1$ and $-1$ give $\tfrac{\ket0-\ket1}{\sqrt2}$.
:::

::: esempio Entanglement concentration
The pair $\sqrt{0.9}\,\ket{00}+\sqrt{0.1}\,\ket{11}$ gives $00$ almost always. How bound is it? What does Ada see measuring in the basis $\ket+,\ket-$?

**The bond.** $C=2\sqrt{0.9\cdot0.1}=0.6$, $\ell=0.8$, $S\approx0.47$ bits.

**The basis $\ket+,\ket-$.** The arrow points along $z$, so along $x$ the answers are even.

**The reading.** A single qubit, in $\sqrt{0.9}\ket0+\sqrt{0.1}\ket1$, along $x$ would give $\ket+$ in $80\%$ of cases. Entanglement has wiped out the phase.
:::

::: esempio Removal of entanglement by a gate
Ada and Bruno have $\tfrac{\ket{00}+\ket{11}}{\sqrt2}$ and want to go back to two independent qubits without measuring. Can they do it from afar? And if Bruno measures?

**With local gates** no: $C$ stays $1$. A controlled gate is needed, so the two qubits must meet.

**With a measurement** the bond breaks at once: after the answer the state is $\ket{00}$ or $\ket{11}$, two products. Ada, who does not know the answer, goes on seeing a coin.

**The reading.** Destroying a bond is easy, and the environment does it all the time. Creating one requires a meeting and a well-made gate.
:::

```python The report on a pair
from math import hypot, log2, sqrt

def report(a, b, c, d):
    n = sqrt(a * a + b * b + c * c + d * d)
    a, b, c, d = (v / n for v in (a, b, c, d))
    bond = min(1.0, 2 * abs(a * d - b * c))
    # the means of Z and X on qubit 1, from the rows of the table
    z, x = a * a + b * b - c * c - d * d, 2 * (a * c + b * d)
    p = (1 + hypot(z, x)) / 2
    bit = -sum(q * log2(q) for q in (p, 1 - p) if q > 1e-12)
    return bond, hypot(z, x), abs(bit)

print("amplitudes            bond    arrow  bits")
for state in ((1, 1, 1, 1), (1, 1, 1, -1), (2, 1, -1, 1), (2, 1, -2, -1), (3, 0, 0, 1)):
    c, f, s = report(*state)
    print(f"{str(state):18} {c:7.3f} {f:8.3f} {s:5.2f}   {c * c + f * f:.3f}")
>>> uscita
amplitudes            bond    arrow  bits
(1, 1, 1, 1)         0.000    1.000  0.00   1.000
(1, 1, 1, -1)        1.000    0.000  1.00   1.000
(2, 1, -1, 1)        0.857    0.515  0.80   1.000
(2, 1, -2, -1)       0.000    1.000  0.00   1.000
(3, 0, 0, 1)         0.600    0.800  0.47   1.000
```

Bond and arrow are computed along different routes, the first from the determinant and the second from the means of a single qubit. The last column, the sum of the squares, is always $1$.

## Common mistakes {#errori}

::: errore Number of terms mistaken for entanglement
$\ket+\ket+$ has four terms and is a product; $\tfrac{\ket{00}+\ket{11}}{\sqrt2}$ has two and is maximally entangled. The number of terms depends on the basis in which it is written. What counts is the rank of the table.
:::

::: errore Determinant applied to a mixture
The determinant holds for a pair in a pure state, written with four amplitudes. A faulty source that emits sometimes one state and sometimes another calls for different tools, which will come with density matrices.
:::

::: errore Entangled qubit believed faulty
Alone it answers at random, and looks faulty. Together with its partner its answers follow a perfect rule. To tell a fault from a bond the two lists must be compared.
:::

## Exercises {#esercizi}

::: esercizio Classification of three states [base]
For each state, up to normalization, compute $ad-bc$ and say whether it is separable: $(1,2,2,4)$, $(1,2,2,-4)$, $(0,1,0,3)$.
>>> soluzione
**The first.** $4-4=0$: separable. **The second.** $-4-4=-8$: entangled.
---
**The third.** $0-0=0$: separable, qubit $0$ is in $\ket1$ and qubit $1$ in $\tfrac{\ket0+3\ket1}{\sqrt{10}}$.
:::

::: esercizio Concurrence and reduced vector [base]
For the state $(1,2,2,-4)$ of the previous exercise compute $C$, $\ell$ and the two weights.
>>> soluzione
**The normalization.** $1+4+4+16=25$.
---
**The bond.** $C=\tfrac{2\cdot8}{25}=0.64$ and $\ell=\sqrt{1-0.4096}\approx 0.768$.
---
**The weights.** $\tfrac{1\pm0.768}2$: $0.884$ and $0.116$.
:::

::: esercizio Chosen concurrence through a rotation [medio]
A circuit applies to qubit $1$, in $\ket0$, a rotation giving $\cos\tfrac\theta2\ket0+\sin\tfrac\theta2\ket1$, and then $C_{10}$ onto $\ket0$. What is the bond as a function of $\theta$? For what $\theta$ is it largest? And for what $\theta$ is it $\tfrac12$?
>>> soluzione
**The state.** $\cos\tfrac\theta2\ket{00}+\sin\tfrac\theta2\ket{11}$.
---
**The bond.** $C=2\cos\tfrac\theta2\sin\tfrac\theta2=\sin\theta$: largest at $90°$, the Bell pair.
---
**One half.** $\sin\theta=\tfrac12$ at $30°$, and again at $150°$.
:::

::: esercizio Concurrence as a function of a phase [medio]
What is the bond of $\tfrac12\bigl(\ket{00}+\ket{01}+\ket{10}+e^{i\varphi}\ket{11}\bigr)$? For which phases is it separable, for which is it largest? Which two-qubit gate produces this phase?
>>> soluzione
**The calculation.** $C=2\cdot\tfrac14|e^{i\varphi}-1|=\left|\sin\tfrac\varphi2\right|$.
---
**The cases.** Separable for $\varphi=0$, largest for $\varphi=180°$, as in the laboratory of the previous lesson.
---
**The gate** is a controlled phase: it multiplies only the configuration $\ket{11}$ by $e^{i\varphi}$. With small phases it creates weak bonds, and many platforms build it like this, letting two qubits interact for a chosen time.
:::

::: esercizio Invariance under local gates [avanzato]
A pair has bond $C=0.6$. Ada passes her qubit through a filter that weakens the amplitude of $\ket0$ by a factor $\kappa$ and leaves that of $\ket1$ intact; if the qubit is stopped, the pair is thrown away. For $\sqrt{0.9}\ket{00}+\sqrt{0.1}\ket{11}$ find the $\kappa$ that makes the bond of what passes largest, and how often it passes. Why does this not contradict the theorem?
>>> soluzione
**The filter.** What passes is $\kappa\sqrt{0.9}\ket{00}+\sqrt{0.1}\ket{11}$. The two amplitudes are equal for $\kappa=\tfrac13$, and the bond becomes $1$.
---
**The frequency.** $\tfrac19\cdot0.9+0.1=0.2$: one pair in five.
---
**No contradiction.** The filter is a measurement, whereas a unitary gate always keeps every pair. On average the bond falls: $0.2\cdot1$ is less than $0.6$. What was diluted in many pairs is concentrated in a few.
:::

## Did you get it? {#domande}

::: domanda Purity inferred from the three means
You measure the three means of a qubit belonging to a pure pair and find an arrow of length $0.6$. What do you know about the bond?
( ) Nothing: the other qubit is needed too. | For a pure pair one of the two is enough.
(x) It is $0.8$. | $0.6^2+0.8^2=1$.
( ) It is $0.4$. | It is the squares that add up to one.
:::

::: domanda Local gate and concurrence
Ada applies an $H$ to her qubit of a pair with bond $0.5$. What is the bond afterwards?
( ) $1$ | $H$ creates superpositions, and alone binds nothing.
( ) $0$ | Only a measurement or a gate on both can undo it.
(x) $0.5$ | The modulus of the determinant stays the same.
:::

::: domanda Schmidt decomposition
A pair has four amplitudes all different from zero. Can it be written with only two terms, in specially chosen bases?
( ) Only if it is separable. | In that case one is enough.
( ) No, there are four terms. | Four is the number in the basis $\ket0,\ket1$.
(x) Yes, always. | It is the Schmidt form, that is the singular value decomposition.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- A pair is separable if and only if $ad-bc=0$.
- The bond is $C=2|ad-bc|$, from $0$ to $1$, and local gates preserve it.
- More bond, less arrow: $\ell^2+C^2=1$ for each of the two qubits.
- Every pair, in the right bases, has only two terms.
- Creating a bond requires a meeting; to break it a measurement is enough.
:::

**Before this lesson**: [States of two qubits](unit:sistemi-composti-ed-entanglement-1); [Factorisation and low-rank approximation](unit:decomposizione-ai-valori-singolari-2).

**After this lesson**: [Correlations at a distance and Bell's inequality](unit:sistemi-composti-ed-entanglement-3); [Surprise and entropy](unit:entropia-e-informazione-1); [Partial trace and reduced states](unit:matrici-densita-e-canali-2).

**Further reading**: M. Nielsen and I. Chuang, *Quantum Computation and Quantum Information*, section 2.5; W. K. Wootters, “Entanglement of Formation of an Arbitrary State of Two Qubits”, 1998; R. Horodecki and others, “Quantum entanglement”, 2009.

---
unit: misura-e-regola-di-born-2
titolo: The Born rule
sottotitolo: A question is a basis, an answer is a projection
volume: Quantumbra, galaxy of quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Transmission through successive filters
The light coming out of a screen is polarized vertically, and you would like it horizontal. You have only polarizing filters, which can do just one thing: take light away. A horizontal filter takes it all away. With a filter at $45°$ in front a quarter gets through. How many filters are needed to rotate it by $90°$ losing less than ten per cent?
:::

The trick of the two filters already appears in [Phase interferometry](unit:qubit-4). Here we take it seriously: every filter asks a question, and whatever passes is no longer what it was. The rule that says how much passes and in what state is the same for photons, for spins and for registers of qubits.

## The idea in words {#idea}

::: idea The shadow on two walls
A rod one metre long stands in a corner of the room, leaning wherever it happens. It casts a shadow on the left wall and one on the right wall. By the theorem of Pythagoras the squares of the two shadows always add up to one. The state is the rod, the question is the pair of walls, the probabilities of the two answers are the **squares of the shadows**.
:::

Changing the question means turning the room around the rod: different shadows, same sum. And this is why the probability is a square. No other power would add up to one for every orientation.

The analogy has two limits.

- The rod stays still while its shadows are looked at. The state, after the answer, is the wall that answered.
- Both shadows can be seen. A measurement gives just one answer, and the squares are recognized from the frequencies.

## The guided experiment {#esperimento}

Photons polarized at $0°$ meet filters at $30°$, $60°$ and $90°$, in this order.

::: previsione Insertion of an intermediate filter
With two filters, at $45°$ and at $90°$, $25\%$ of the photons come out. With the three filters how many come out?
( ) Less than $25\%$, because there is one more obstacle.
( ) $25\%$
(x) $42\%$
( ) $75\%$
>>> esito
Each step is $30°$ and $\cos^230°=75\%$ of the photons pass it. Three steps: $0.75^3\approx42\%$. Smaller steps cost much less, because for small angles the cosine is almost one.
:::

::: laboratorio misura
{"vista":"filtri","stato":0,"filtri":[30,60,90]}
---
Remove the middle filter: does the outgoing light rise or fall? Remove the first two. Then look, with three filters, for the arrangement that lets the most through without changing the last one.
:::

The maximum is reached by dividing the angle into equal parts. With $n$ filters the share $\left(\cos^2\tfrac{90°}n\right)^n$ passes: it is the calculation of [Interaction-free measurement](unit:doppia-fenditura-e-ampiezze-4), and $90\%$ is reached with $24$ filters.

## The formalism {#formalismo}

::: definizione Measurement as the choice of a basis
A complete measurement on a system with $N$ basis states is described by $N$ vectors $\ket{b_1},\dots,\ket{b_N}$ of length $1$ and pairwise perpendicular. Each vector is a possible answer.
:::

::: legge Born rule
If the system is in the state $\ket\psi$, the answer $k$ comes out with probability

$$p_k=|\braket{b_k}{\psi}|^2,$$

and right afterwards the system is in the state $\ket{b_k}$.
:::

::: lettura Two shadows and a right triangle
{"w":420,"h":232,"items":[{"t":"arrow","p":[200,158,257.8,28.3],"c":"accent","w":2.4,"parte":"b"},{"t":"arrow","p":[200,158,70.3,100.2],"c":"force2","w":2.4,"parte":"c"},{"t":"arrow","p":[200,158,313.0,97.9],"c":"force","w":3.6,"parte":"v"},{"t":"line","p":[313.0,97.9,241.0,65.9],"c":"muted","w":1.6,"dash":true},{"t":"line","p":[313.0,97.9,272.0,190.1],"c":"muted","w":1.6,"dash":true},{"t":"line","p":[200,158,241.0,65.9],"c":"accent","w":6,"parte":"b"},{"t":"line","p":[200,158,272.0,190.1],"c":"force2","w":6,"parte":"c"},{"t":"line","p":[200,158,329.7,215.8],"c":"force2","w":1.6,"dash":true,"parte":"c"},{"t":"text","p":[265.1,17.8],"s":"b₀","size":18,"c":"accent","i":true,"parte":"b"},{"t":"text","p":[52.0,98.1],"s":"b₁","size":18,"c":"force2","i":true,"parte":"c"},{"t":"text","p":[331.0,101.9],"s":"ψ","size":20,"c":"force","i":true,"parte":"v"}]}
---
$$\parte{v}{\ket\psi}=\parte{b}{\braket{b_0}{\psi}}\,\ket{b_0}+\parte{c}{\braket{b_1}{\psi}}\,\ket{b_1},\qquad \parte{b}{p_0}+\parte{c}{p_1}=1$$

[v] $\ket\psi$ : the state, a vector of length $1$
[b] $\braket{b_0}{\psi}$ : the shadow on the first axis; its square is the probability of the first answer
[c] $\braket{b_1}{\psi}$ : the shadow on the second, here negative: the sign vanishes in the square
:::

With the basis $\ket0,\ket1$ we recover the measurement gate of the previous lesson. With another basis a different instrument is needed, or the same instrument and a gate before it.

::: metodo Measurement in an arbitrary basis
1. Find the unitary gate $U$ that sends $\ket{b_k}$ to $\ket k$. Its rows are the vectors $\bra{b_k}$.
2. Apply $U$ to the state.
3. Measure with the measurement gate: $k$ comes out with probability $|\braket{b_k}{\psi}|^2$.
4. If the state $\ket{b_k}$ is also needed, apply the inverse gate $U^\dagger$.
:::

For the basis $\ket+,\ket-$ the gate is $H$. For polarization tilted by $\vartheta$ it is a rotation.

**Projectors.** The matrix $P_k=\ket{b_k}\bra{b_k}$ takes a vector and returns its shadow along $\ket{b_k}$. Applying it twice is the same as applying it once: $P_k^2=P_k$. With projectors the rule takes its most general form.

$$p_k=\bra\psi P_k\ket\psi,\qquad \ket\psi\ \longrightarrow\ \frac{P_k\ket\psi}{\sqrt{p_k}},\qquad \sum_kP_k=I.$$

Now a projector may also have rank greater than one, that is project onto a whole plane. Measuring the left qubit of a pair means using $P_0=\ket0\bra0\otimes I$ and $P_1=\ket1\bra1\otimes I$: these are the two piles of cards. Such a question is less indiscreet, and leaves intact everything it does not ask.

::: approfondimento Historical origin of the rule
Max Born proposed in $1926$ that the wave function gave the probability of a collision. In the text he wrote that the probability was the amplitude itself. In a note added while correcting the proofs he specified: its square. That note earned him the Nobel prize of $1954$. Thirty years after Born's article, Andrew Gleason proved that, from three dimensions up, the square is the only rule that assigns consistent probabilities to all bases.
:::

## The proofs {#dimostrazione}

**The probabilities add up to one.** The vectors $\ket{b_k}$ are an orthonormal basis, so $\ket\psi=\sum_kc_k\ket{b_k}$ with $c_k=\braket{b_k}{\psi}$. The square of the length is $\braket\psi\psi=\sum_{j,k}\bar c_jc_k\braket{b_j}{b_k}=\sum_k|c_k|^2=1$. $\square$

**The method with the gate.** If $U=\sum_k\ket k\bra{b_k}$, then $\bra kU\ket\psi=\braket{b_k}\psi$: the measurement gate, applied to $U\ket\psi$, gives $k$ with the required probability. $U$ is unitary because it sends an orthonormal basis to an orthonormal basis. $\square$

**Equal steps are the best.** With two filters at the angles $x$ and $90°$, the share that passes is $\cos^2x\,\cos^2(90°-x)=\tfrac14\sin^22x$, largest for $x=45°$. In a longer row, if two consecutive steps were different, moving the filter between them halfway would let more light through, by the same calculation: $\cos a\cos b=\tfrac{\cos(a+b)+\cos(a-b)}2$ grows as $a$ and $b$ get closer. So in the best row the steps are all equal. $\square$

## Worked examples {#esempi}

::: esempio Probabilities in two bases
The state is $\ket\psi=0.6\ket0+0.8\ket1$. What are the probabilities in the basis $\ket0,\ket1$? And in the basis $\ket+,\ket-$? And if the sign of the second term were minus?

**First basis.** $0.36$ and $0.64$: a lot of uncertainty.

**Second basis.** $\braket+\psi=\tfrac{0.6+0.8}{\sqrt2}$, and $p_+=\tfrac{1.96}2=0.98$. Almost certainty.

**With the minus sign.** In the first basis nothing changes. In the second $p_+=\tfrac{0.04}2=0.02$: the answer is turned upside down.
:::

::: esempio Polarised lenses in front of a screen
Polarized sunglasses let vertical light through. One screen emits light polarized at $45°$, another horizontal light. How much reaches the eyes? And on tilting the head by $20°$ in front of the second?

**The first.** $\cos^245°=50\%$: the screen can be seen, darker.

**The second.** $\cos^290°=0$: black. With the head tilted the angle becomes $70°$, and $\cos^270°\approx 12\%$ passes.

**The reading.** This is why some screens meant for outdoors emit light at $45°$: they stay readable with sunglasses both upright and sideways.
:::

::: esempio Parity measurement of two qubits
Two qubits are in $\tfrac12\bigl(\ket{00}+\ket{01}+\ket{10}+\ket{11}\bigr)$. We ask only whether the two digits are equal, without asking what they are. With what probability is the answer yes, and what is left?

**The projector.** $P=\ket{00}\bra{00}+\ket{11}\bra{11}$ keeps two configurations: $\tfrac14+\tfrac14=\tfrac12$.

**The state.** $\tfrac{\ket{00}+\ket{11}}{\sqrt2}$: an entangled pair, born from a question.

**The reading.** By measuring the two qubits separately more would have been known, and the bond would have been lost. Error correction lives on questions like this one.
:::

```python A row of filters
from math import cos, pi
from random import Random

def passes(angles, r):
    direction = 0
    for filter_ in angles:
        if r.random() >= cos((filter_ - direction) * pi / 180) ** 2:
            return False
        direction = filter_
    return True

r = Random(8)
print("filters  counted  predicted")
for n in (1, 2, 3, 9, 24, 90):
    angles = [90 * k / n for k in range(1, n + 1)]
    counted = sum(passes(angles, r) for _ in range(10000))
    predicted = 10000 * cos(pi / 2 / n) ** (2 * n)
    print(f"{n:6} {counted:8} {predicted:9.0f}")
>>> uscita
filters  counted  predicted
     1        0         0
     2     2587      2500
     3     4185      4219
     9     7603      7591
    24     9059      9022
    90     9733      9730
```

Every filter forgets the former direction: in the program one line is enough, `direction = filter_`. It is the step “the state becomes the answer” written in Python.

## Common mistakes {#errori}

::: errore Squaring before projecting
From the probabilities $0.36$ and $0.64$ in the basis $\ket0,\ket1$ it is impossible to derive those in the basis $\ket+,\ket-$: the amplitudes are needed, with their signs. The example gives $98\%$ or $2\%$ depending on the sign.
:::

::: errore Polarisation angle and Bloch angle
Two perpendicular polarizations form $90°$ in space and $180°$ on the Bloch sphere. In the formula $\cos^2\vartheta$ the angle is the one between the vectors; with the angle on the sphere we write $\cos^2\tfrac\theta2$.
:::

::: errore Filter understood as a selection
If it were a selection, after a filter at $45°$ none of the vertical ones could pass a horizontal one. Instead half pass. The filter gives a new direction to whatever crosses it.
:::

## Exercises {#esercizi}

::: esercizio Probabilities in the Hadamard basis [base]
The state is $\tfrac1{\sqrt5}\bigl(\ket0+2\ket1\bigr)$. Compute the probabilities in the basis $\ket0,\ket1$ and in the basis $\ket+,\ket-$. Which of the two questions has the more predictable answer?
>>> soluzione
**First basis.** $\tfrac15$ and $\tfrac45$.
---
**Second basis.** $\braket+\psi=\tfrac{1+2}{\sqrt{10}}$, so $p_+=\tfrac9{10}$ and $p_-=\tfrac1{10}$.
---
**The comparison.** The second: one guesses right nine times out of ten against eight.
:::

::: esercizio Transmission through four filters [base]
Photons at $0°$ cross filters at $20°$, $40°$, $60°$ and $90°$. Which step stops the most? How many come out, as a percentage?
>>> soluzione
**The steps.** $20°$, $20°$, $20°$ and $30°$. With $\cos^220°\approx0.883$ and $\cos^230°=0.75$, the last is the strictest.
---
**At the exit.** $0.883^3\cdot0.75\approx 0.516$, $52\%$. With four equal steps of $22.5°$ it would be $53\%$.
:::

::: esercizio Matrix of a projector [medio]
Write the matrix $P=\ket+\bra+$, check that $P^2=P$, apply it to $\ket0$ and derive from it the probability and the final state. What does $I-P$ give?
>>> soluzione
**The matrix.** $P=\tfrac12\begin{pmatrix}1&1\\1&1\end{pmatrix}$, and $P^2=\tfrac14\begin{pmatrix}2&2\\2&2\end{pmatrix}=P$.
---
**On $\ket0$.** $P\ket0=\tfrac12\begin{pmatrix}1\\1\end{pmatrix}$, whose squared length is $\tfrac12$: this is the probability. Dividing by $\sqrt{\tfrac12}$ gives $\ket+$.
---
**$I-P$** is $\ket-\bra-$, the projector of the other answer.
:::

::: esercizio Measurement of a three-level system [medio]
A system with three basis states is in $\tfrac13(2,-1,2)$. It is measured in the basis $\tfrac1{\sqrt2}(1,1,0)$, $\tfrac1{\sqrt2}(1,-1,0)$, $(0,0,1)$. Check that it is an orthonormal basis and compute the three probabilities.
>>> soluzione
**The basis.** The lengths are $1$; the products are $\tfrac12(1-1)=0$, $0$ and $0$.
---
**The shadows.** $\tfrac{2-1}{3\sqrt2}$, $\tfrac{2+1}{3\sqrt2}$, $\tfrac23$.
---
**The probabilities.** $\tfrac1{18}$, $\tfrac9{18}$, $\tfrac49=\tfrac8{18}$. The sum is $1$.
:::

::: esercizio Circuit for the parity measurement [avanzato]
To the two qubits of the example a third is added, on the right, in the state $\ket0$. Two controlled gates are applied with the third as target, one with the first as control and one with the second, and only the third is measured. Show that the answer is the parity, and that the other two stay in the state predicted by the projector. Why is measuring the two qubits and then comparing the answers different?
>>> soluzione
**The gates.** They send $\ket{xy}\ket0$ to $\ket{xy}\ket{x\oplus y}$. The state becomes $\tfrac12\bigl(\ket{00}+\ket{11}\bigr)\ket0+\tfrac12\bigl(\ket{01}+\ket{10}\bigr)\ket1$.
---
**The measurement of the third** gives $0$ with probability $\tfrac12$ and leaves $\tfrac{\ket{00}+\ket{11}}{\sqrt2}$: this is what $P$ prescribes.
---
**The difference.** Measuring both gives the same parity, while the final state is $\ket{00}$ or $\ket{11}$: a trace of the value has left the register, and the bond is broken.
:::

## Did you get it? {#domande}

::: domanda Removal of the intermediate filter
Vertical light crosses a filter at $45°$ and a horizontal one. The first is removed. What happens to the outgoing light?
( ) It doubles, because the filter at $45°$ stopped half of it. | That filter stopped half of the light, and made the other half able to pass.
(x) It disappears completely. | The horizontal filter now meets vertical light, perpendicular to it.
( ) It stays the same. | It goes from a quarter to zero.
:::

::: domanda Incomplete information from a single basis
A state gives $50\%$ and $50\%$ in the basis $\ket0,\ket1$. What will it give in the basis $\ket+,\ket-$?
( ) Again $50\%$ and $50\%$. | It holds for $\ket i$, and other states give different answers.
(x) It depends on the phase between the two amplitudes. | The probabilities in one basis do not reveal it.
( ) Certainly $\ket+$. | It holds for $\ket+$, and $\ket-$ gives the opposite.
:::

::: domanda Projectors of rank greater than one
A projector has rank $2$ on a space of dimension $4$. If that is the answer, what is known about the state afterwards?
( ) It is completely determined by the answer. | This holds for a projector of rank $1$.
( ) Nothing, because the measurement is incomplete. | Two of the four dimensions have been excluded.
(x) That it lies in a certain plane; inside the plane it depends on what it was before. | A partial question preserves what it does not ask.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- A complete question is an orthonormal basis; the answer $k$ has probability $|\braket{b_k}\psi|^2$.
- After the answer the state is the projection, brought back to length $1$.
- To measure in another basis we apply a gate and then the usual measurement.
- A filter is a measurement: many small steps rotate the light with almost no loss.
- Partial questions, with projectors of higher rank, disturb less.
:::

**Before this lesson**: [The measurement gate](unit:misura-e-regola-di-born-1); [Dot product, orthonormal bases, projections](unit:ortogonalita-e-minimi-quadrati-2).

**After this lesson**: [State distinguishability and the Helstrom bound](unit:misura-e-regola-di-born-3).

**Further reading**: M. Nielsen and I. Chuang, *Quantum Computation and Quantum Information*, section 2.2; J. J. Sakurai, *Modern Quantum Mechanics*, chapter 1; M. Born, “Zur Quantenmechanik der Stoßvorgänge”, 1926.

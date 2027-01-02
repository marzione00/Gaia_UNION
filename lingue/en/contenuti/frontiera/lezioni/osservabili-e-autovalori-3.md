---
unit: osservabili-e-autovalori-3
titolo: Commutators and uncertainty
sottotitolo: When the order of measurements matters
volume: Quantumbra, galaxy of quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Alternating measurements along perpendicular axes
A beam of atoms crosses a vertical magnet. You keep only those that went up: if you send them into a second vertical magnet, they all go up. Now between the two you put a horizontal one. The atoms split right and left, as expected. At the third magnet, vertical, half go down. They were all “up” a moment before. Who wiped out the answer?
:::

With everyday objects one measurement adds to the others: I know the weight, then I measure the length, and I still know the weight. With quantum quantities some pairs behave like this, and others exclude each other. A multiplication of matrices says which.

## The idea in words {#idea}

::: idea Aligning the lines on a sheet
You have a transparent sheet with lines on it, and you lay it on a squared table. You can turn it until the lines follow the north-south direction. Then someone asks you to align them north-east. You do so, and the former alignment is lost, because there is only one sheet. If instead you are asked to align the lines north-south and to put the sheet on the left, the two requests get along.
:::

Every measurement aligns the state with one of its answers. Two questions with the same axes can live together. Two questions with different axes steal the state from each other.

The analogy has two limits.

- The sheet, before it is touched, has a definite direction for both requests. A state can have a certain answer for only one of the two.
- The sheet is turned by hand, and one could note by how much. The new direction of the state is chosen by chance.

## The guided experiment {#esperimento}

Three instruments in a row: $A$, $B$, again $A$. The axis of $B$ forms an angle with that of $A$, on the sphere.

::: previsione Disturbance from an axis at 60 degrees
With $B$ at $90°$ from $A$ the third answer contradicts the first half of the time. With $B$ at $60°$?
( ) $50\%$
( ) $25\%$
(x) $37.5\%$
( ) $0\%$
>>> esito
After an answer of $A$, the instrument $B$ answers on its side with probability $\tfrac{1+\cos60°}2=\tfrac34$, and on the other with $\tfrac14$. To contradict the first, $A$ must then choose the other side: $\tfrac34\cdot\tfrac14+\tfrac14\cdot\tfrac34=\tfrac38$.
:::

::: laboratorio grandezze
{"vista":"fila","stato":60,"mezzo":60}
---
Change the direction of the state: does the share of contradictions move? Then look for the angles of $B$ at which it is zero. What do the two questions have in common, in those cases?
:::

The share of contradictions depends only on the angle between the axes. It is a property of the two questions, and the initial state has nothing to do with it.

Now let us look at two quantities on the same state, without putting them in a row: half of the copies to the instrument $X$, half to the instrument $Y$.

::: laboratorio grandezze
{"vista":"incertezza","coppia":"xy","teta":60,"fi":30}
---
Look for a state in which $X$ is certain: what does $Y$ do? Then bring $\theta$ to zero: what is the product of the spreads, and what is the limit?
:::

## The formalism {#formalismo}

The **commutator** of two matrices is $[A,B]=AB-BA$. It is zero when the order does not matter.

::: legge Compatible quantities
Two quantities have a common basis of eigenvectors if and only if $[A,B]=0$. In that case they can be known together: measuring one leaves certain the answer already obtained from the other.
:::

For a qubit the quantities are arrows $\vers r$ and $\vers s$, and the commutator is an arrow perpendicular to both:

$$[\,\vers r\cdot\sigma,\ \vers s\cdot\sigma\,]=2i\,(\vers r\times\vers s)\cdot\sigma,\qquad [X,Y]=2iZ,$$

where $\vers r\cdot\sigma$ stands for $r_xX+r_yY+r_zZ$. It vanishes only if the arrows are parallel. On a single qubit, then, two different questions always disturb each other. The interesting compatible pairs begin with two qubits: $Z\otimes I$ and $I\otimes X$ commute, because they touch different parts.

::: lettura A forgotten answer
{"w":430,"h":144,"items":[{"t":"arrow","p":[14,70,52,70],"c":"force","w":2.6},{"t":"rect","p":[56,40,60,60],"c":"accent","r":6,"vuoto":true,"parte":"a"},{"t":"text","p":[86,80],"s":"A","size":26,"c":"accent","parte":"a"},{"t":"arrow","p":[118,70,178,70],"c":"force","w":2.6},{"t":"rect","p":[184,40,60,60],"c":"force2","r":6,"vuoto":true,"parte":"b"},{"t":"text","p":[214,80],"s":"B","size":26,"c":"force2","parte":"b"},{"t":"arrow","p":[246,70,306,70],"c":"force","w":2.6},{"t":"rect","p":[312,40,60,60],"c":"accent","r":6,"vuoto":true,"parte":"c"},{"t":"text","p":[342,80],"s":"A","size":26,"c":"accent","parte":"c"},{"t":"arrow","p":[374,70,416,70],"c":"force","w":2.6},{"t":"text","p":[150,58],"s":"+","size":22,"c":"accent","parte":"a"},{"t":"text","p":[278,58],"s":"+ −","size":19,"c":"force2","parte":"b"},{"t":"text","p":[400,58],"s":"+ −","size":19,"c":"accent","parte":"c"},{"t":"text","p":[86,128],"s":"sets one axis","size":14,"c":"accent","parte":"a"},{"t":"text","p":[214,128],"s":"sets another","size":14,"c":"force2","parte":"b"},{"t":"text","p":[342,128],"s":"finds chance again","size":14,"c":"accent","parte":"c"}]}
---
$$P(\text{the third contradicts the first})=\frac{\sin^2\theta}2$$

[a] $A$ : the first measurement puts the state on its own axis
[b] $B$ : it moves it onto the axis of $B$, at an angle $\theta$, with a random answer
[c] $A$ : it questions a state that remembers little of $A$, or nothing if $\theta=90°$
:::

::: legge Uncertainty relation
For every state and every pair of quantities

$$\Delta A\;\Delta B\ \ge\ \tfrac12\,\bigl|\langle[A,B]\rangle\bigr|.$$
:::

For position and momentum the commutator is a fixed number, $i\hbar$, and the limit becomes Heisenberg's: $\Delta x\,\Delta p\ge\tfrac\hbar2$, with $\hbar\approx1.05\cdot10^{-34}\ \text{J s}$. It holds equally for every state. For qubits the limit changes from state to state, and may even drop to zero.

It pays to keep apart two statements that are often confused.

- **Preparation.** No state makes the deviations of two incompatible quantities small together, measured on **different copies**. This is the relation above.
- **Disturbance.** Measuring $B$ on one copy changes the answer $A$ would give afterwards, on the **same** copy. This is the row of three instruments.

::: approfondimento Stability of atoms
An electron attracted by the nucleus should fall onto it. But if it is shut in a small space, $\Delta x$ is small, $\Delta p$ large, and the energy of motion grows as $\tfrac1{\Delta x^2}$. The attraction gains only as $\tfrac1{\Delta x}$. There is a size at which the total is smallest, and it is that of the hydrogen atom. The solidity of a table begins here.
:::

## The proofs {#dimostrazione}

**The share of contradictions.** After the first answer the state is one end of the axis of $A$. $B$ answers on its side with probability $c=\cos^2\tfrac\theta2$ and on the other with $s=\sin^2\tfrac\theta2$. Then $A$ goes back to the starting point with the same probabilities. The contradiction is $cs+sc=2\cos^2\tfrac\theta2\sin^2\tfrac\theta2=\tfrac12\sin^2\theta$. $\square$

**Uncertainty on a qubit, with a drawing.** Let $\vers n$ be the state. From the previous lesson $\Delta A=|\vers r_\perp|$ and $\Delta B=|\vers s_\perp|$, where $\vers r_\perp$ and $\vers s_\perp$ are the parts of $\vers r$ and $\vers s$ perpendicular to $\vers n$. The product of two lengths is at least the area of the parallelogram, $|\vers r_\perp\times\vers s_\perp|$. That vector product is parallel to $\vers n$, and equals $(\vers r\times\vers s)\cdot\vers n$, because the parts along $\vers n$ do not contribute. From the commutator, $\tfrac12|\langle[A,B]\rangle|=|(\vers r\times\vers s)\cdot\vers n|$: it is the same quantity. $\square$

**Common basis and commutator.** If $A$ and $B$ are diagonal in the same basis, so are their products, and $AB=BA$. Conversely, if $AB=BA$ and $A\ket b=a\ket b$, then $A(B\ket b)=aB\ket b$: $B$ sends every space of eigenvectors of $A$ into itself, and inside it can be diagonalized. $\square$

## Worked examples {#esempi}

::: esempio Saturation of the Robertson inequality
On the state $\ket0$ compute $\Delta X$, $\Delta Y$, their product and the limit. Do the same for $X$ and $Z$.

**$X$ and $Y$.** Both axes are perpendicular to the state: $\Delta X=\Delta Y=1$. The limit is $|\langle Z\rangle|=1$. It is reached.

**$X$ and $Z$.** $\Delta Z=0$, the product is zero. The limit is $|\langle Y\rangle|=0$: true, and not very instructive.

**The reading.** For qubits the sum says more: $(\Delta X)^2+(\Delta Y)^2+(\Delta Z)^2=3-1=2$ for any pure state.
:::

::: esempio Diffraction and momentum uncertainty
The electrons of the first lesson have $\lambda=50$ picometres and go through a slit of $62$ nanometres. How much does the beam widen after $24$ centimetres, according to Heisenberg?

**The position.** Evenly spread over $62$ nanometres it has deviation $\tfrac{62}{\sqrt{12}}\approx 17.9$ nanometres.

**The sideways push.** $\Delta p\ge\tfrac{1.05\cdot10^{-34}}{2\cdot1.79\cdot10^{-8}}\approx 2.9\cdot10^{-27}\ \text{kg m/s}$. Forwards it is $p=\tfrac h\lambda\approx 1.3\cdot10^{-23}$.

**The widening.** The angle is $2.2\cdot10^{-4}$ radians, and after $0.24$ metres it makes at least $53$ micrometres: a thousand times the slit. A narrower slit would make a wider patch.
:::

::: esempio Commutativity of tensor products
$X$ and $Z$ do not commute. What can be said of $X\otimes X$ and $Z\otimes Z$ on two qubits?

**The calculation.** $ZX=-XZ$. So $(Z\otimes Z)(X\otimes X)=ZX\otimes ZX=(-XZ)\otimes(-XZ)=(X\otimes X)(Z\otimes Z)$.

**The reading.** Two minus signs compensate. There are states in which **both** questions about the pair are certain: $\tfrac{\ket{00}+\ket{11}}{\sqrt2}$ gives $+1$ and $+1$. They are the entangled states, and the next station begins with them.
:::

```python Three instruments in a row
from math import cos, pi, sin
from random import Random

def measure(state, axis, r):
    # angles on the sphere, in degrees; returns the answer and the new state
    if r.random() < (1 + cos((state - axis) * pi / 180)) / 2:
        return 1, axis
    return -1, axis + 180

r = Random(5)
print("angle  without B  with B  predicted")
for theta in (0, 30, 60, 90, 120):
    contradictions = [0, 0]
    for with_b in (0, 1):
        for _ in range(20000):
            first, s = measure(60, 0, r)
            if with_b:
                _, s = measure(s, theta, r)
            third, s = measure(s, 0, r)
            contradictions[with_b] += first != third
    a, b = (v / 20000 for v in contradictions)
    print(f"{theta:5} {a:8.3f} {b:8.3f} {sin(theta * pi / 180) ** 2 / 2:8.3f}")
>>> uscita
angle  without B  with B  predicted
    0    0.000    0.000    0.000
   30    0.000    0.125    0.125
   60    0.000    0.378    0.375
   90    0.000    0.501    0.500
  120    0.000    0.375    0.375
```

Without $B$ the contradictions are zero, as for any repeated question. With $B$ they appear even if its answer is ignored: in the program it ends up in a variable that nobody reads.

## Common mistakes {#errori}

::: errore Uncertainty attributed to the instruments
Heisenberg illustrated his idea with a microscope that knocks the electron. The image is useful, and hides the essential point: even measuring the two quantities on different copies, with neither disturbing the other, the two deviations respect the limit. It is the state that lacks two precise values.
:::

::: errore Uncertainty extended to every quantity
A single quantity can be known with absolute precision: it is enough to prepare an eigenstate of it. And compatible quantities, such as the energy of an atom and one component of its momentum, are known together.
:::

::: errore Confusion between compatibility and independence
Two compatible questions may give linked answers. On $\tfrac{\ket{00}+\ket{11}}{\sqrt2}$ the quantities $Z\otimes I$ and $I\otimes Z$ commute, and always give the same number.
:::

## Exercises {#esercizi}

::: esercizio Repetition after a measurement at 45 degrees [base]
The axes of $A$ and $B$ form $45°$ on the sphere. How often, in the row $A$, $B$, $A$, does the third answer contradict the first? And if between the two $A$ there are two equal instruments $B$?
>>> soluzione
**The share.** $\tfrac12\sin^245°=\tfrac14$.
---
**Two $B$.** The second repeats the first and leaves the state as it is: again $\tfrac14$.
:::

::: esercizio Computation of commutators [base]
Which pairs commute: $Z$ and $3Z+7I$; $X$ and $Z$; $Z\otimes I$ and $I\otimes Z$; $Z\otimes I$ and $X\otimes I$; $X\otimes I$ and $X\otimes Z$?
>>> soluzione
**Commuting** are the first, because they have the same eigenvectors; the third, because they touch different qubits; the fifth, because on the first qubit both act with $X$ and on the second one does nothing.
---
**Disturbing each other** are the second and the fourth, where $X$ and $Z$ act on the same qubit.
:::

::: esercizio Uncertainty for a macroscopic body [medio]
A marble of one gram is located within one micrometre. What is the minimum uncertainty of its speed? How long would it take, at that speed, to move by one atom, $10^{-10}$ metres?
>>> soluzione
**The speed.** $\Delta v\ge\tfrac\hbar{2m\,\Delta x}=\tfrac{1.05\cdot10^{-34}}{2\cdot10^{-3}\cdot10^{-6}}\approx 5.3\cdot10^{-26}\ \text{m/s}$.
---
**The time.** $\tfrac{10^{-10}}{5.3\cdot10^{-26}}\approx 1.9\cdot10^{15}$ seconds: sixty million years.
:::

::: esercizio Confinement energy of an electron [medio]
An electron is in a region with $\Delta x=5\cdot10^{-11}$ metres. Estimate $\Delta p$ and the energy of motion $\tfrac{(\Delta p)^2}{2m}$, with $m=9.1\cdot10^{-31}\ \text{kg}$, in electronvolts. What happens to the energy on halving $\Delta x$?
>>> soluzione
**The momentum.** $\Delta p\ge\tfrac{1.05\cdot10^{-34}}{10^{-10}}=1.05\cdot10^{-24}\ \text{kg m/s}$.
---
**The energy.** $\tfrac{(1.05\cdot10^{-24})^2}{2\cdot9.1\cdot10^{-31}}\approx 6.1\cdot10^{-19}\ \text{J}$, about $3.8$ electronvolts for each direction of space: the order of magnitude of chemical energies.
---
**On halving** $\Delta x$, $\Delta p$ doubles and the energy becomes four times larger.
:::

::: esercizio Common eigenstates of two observables [avanzato]
Find the four states of two qubits in which both $X\otimes X$ and $Z\otimes Z$ have a certain answer. Write the two values for each. Why do they form a basis? How uncertain is $Z\otimes I$ in each?
>>> soluzione
**$Z\otimes Z=+1$** requires combinations of $\ket{00}$ and $\ket{11}$. $X\otimes X$ swaps them, so its eigenvectors are $\tfrac{\ket{00}\pm\ket{11}}{\sqrt2}$, with values $\pm1$.
---
**$Z\otimes Z=-1$**: in the same way $\tfrac{\ket{01}\pm\ket{10}}{\sqrt2}$, with $X\otimes X=\pm1$.
---
**The basis.** Eigenvectors of a quantity with different values are perpendicular, and the four pairs of values are all different. These are the **Bell states**.
---
**The single qubit.** In each $Z\otimes I$ gives $+1$ and $-1$ evenly: deviation $1$. All the certainty lies in the questions about the pair.
:::

## Did you get it? {#domande}

::: domanda Removal of the intermediate magnet
In the row vertical, horizontal, vertical, the plate recording the answers of the horizontal magnet is removed, letting the two branches recombine perfectly. What happens at the third?
( ) They all come out down. | Nothing has flipped the state.
(x) The atoms all come out up again. | With no trace no measurement took place, and the state recomposes.
( ) Half still come out down. | A trace of the branch taken would be needed.
:::

::: domanda Limits on state preparation
Is it possible to prepare an electron with $\Delta x$ as small as desired?
( ) No, the uncertainty principle forbids it. | It only forbids both from being small.
( ) Yes, with no consequences. | The momentum becomes very uncertain.
(x) Yes, paying with a large $\Delta p$. | The limit concerns the product.
:::

::: domanda Consequences of a zero commutator
Two quantities commute. Which statement is true?
(x) There is a basis of states in which both are certain. | The common eigenvectors.
( ) They always give the same number. | They may have completely different values.
( ) Every state makes both certain. | This holds only for the common eigenvectors.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- A measurement puts the state on its own axis, and wipes out the answers of questions with different axes.
- In the row $A$, $B$, $A$ the third answer contradicts the first with probability $\tfrac12\sin^2\theta$.
- Two quantities can be known together when $AB=BA$.
- Otherwise the deviations have a minimum product: $\Delta x\,\Delta p\ge\tfrac\hbar2$.
- The limit concerns what a state can possess, before any disturbance.
:::

**Before this lesson**: [Matrices associated with observables](unit:osservabili-e-autovalori-2); [Measurement along an axis](unit:qubit-3).

**After this lesson**: [Time evolution and Rabi oscillations](unit:osservabili-e-autovalori-4); [Separable and entangled states](unit:sistemi-composti-ed-entanglement-2).

**Further reading**: J. J. Sakurai, *Modern Quantum Mechanics*, sections 1.4 and 1.6; R. Feynman, *The Feynman Lectures on Physics*, volume III, chapters 2 and 5; M. Nielsen and I. Chuang, *Quantum Computation and Quantum Information*, section 2.2.

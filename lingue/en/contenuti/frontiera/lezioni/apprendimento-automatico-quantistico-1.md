---
unit: apprendimento-automatico-quantistico-1
titolo: Data encoding
sottotitolo: Writing ordinary numbers in a quantum state: three encodings, the scale to be chosen and the cost of loading
volume: Quantumbra, galaxy of quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Loading data into a quantum state
A table contains a thousand blood tests, with ten measurements each, and for every test it is known whether the patient was ill. An ordinary machine reads the numbers and learns to [classify](unit:classificazione-1) a new test. A quantum machine works on states. Before learning anything one must decide how a test becomes a state: how many qubits, which gates, and what is lost in the translation.
:::

This choice is called **encoding**, and in a quantum model it matters more than it seems. It decides which data end up close, which become indistinguishable and which functions the model will be able to represent. Often it also decides whether the hoped-for advantage vanishes before the start.

## The idea in words {#idea}

::: idea Face of a clock
One wants to mark the number of hours since an event with only the short hand of a clock. For events of the last twelve hours it works very well: close hours give close positions. After thirteen hours the hand is where it was after one, and the difference is lost. Remedy: slowing the clock down, so that a turn lasts a month. But now two hours of distance can barely be told apart.
:::

The hand is a qubit that turns by an angle proportional to the datum, and the speed of the clock is the **scale** of the encoding.

The analogy has two limits.

- The hand is looked at and shows the time. A qubit, when measured, answers $0$ or $1$, and its direction is reconstructed with many copies.
- A clock carries one number. The state of $n$ qubits can carry $2^n$ in its amplitudes, if one accepts the cost of writing them.

## The guided experiment {#esperimento}

In the laboratory every datum $x$ between $-3$ and $3$ becomes the turn $R_y(wx)$ of a qubit. A final rotation by an angle $\varphi$ chooses where to read from, and the predicted class is the sign of $\langle Z\rangle$.

::: previsione Alternating classes
The orange and blue data alternate in groups of two, five groups in all. With which scale does a single qubit separate them all?
( ) With none: a qubit draws a single boundary.
( ) With a small scale, about $0.5$.
(x) With an intermediate scale, about $2.4$.
( ) With any scale, choosing $\varphi$ well.
>>> esito
The reading is a wave, $\cos(wx-\varphi)$, and changes sign every $\tfrac\pi w$. The groups repeat every $2.6$ units, so $w\approx\tfrac{2\pi}{2.6}\approx2.4$ is needed. The boundary is unique on the sphere, and on the line of the data it comes back many times: the scale decides.
:::

::: laboratorio codifiche
{"vista":"angoli","dati":"alterni","scala":0.5,"giro":0,"scelte":[{"nome":"alternating classes","dati":"alterni"},{"nome":"two sides","dati":"lati"},{"nome":"centre and edges","dati":"centro"}]}
---
Increase the scale a tenth at a time: how many data are well classified at $0.5$, at $1$, at $2.4$, at $5$? Move the turn as well. For which interval of scales are all ten in place?
:::

Between $2.1$ and $2.8$ there is always a turn that separates everything. Ten data and two knobs: a perfect agreement that must be regarded with suspicion, and tested on [new data](unit:impostazione-e-validazione-1).

## The formalism {#formalismo}

::: definizione Encoding map
An **encoding map** assigns to every datum $\vect x$ a state $\ket{\phi(\vect x)}=S(\vect x)\ket{0\dots0}$, produced by a circuit whose gates depend on the datum.
:::

| encoding | state | qubits for $N$ numbers | gates |
|---|---|---|---|
| in the basis, with $b$ bits | $\ket{x_{Nb-1}\dots x_0}$ | $Nb$ | at most $Nb$ |
| in the angles | $\bigotimes_jR_y(w_jx_j)\ket0$ | $N$ | $N$ |
| in the amplitudes | $\tfrac1{\Vert\vect x\Vert}\sum_jx_j\ket j$ | $\log_2N$ | about $N$ |

The first serves when the circuit must **compute** on the data, like [Shor's modular arithmetic](unit:algoritmo-di-shor-2). The second is the most used in models that learn. The third is the most compact, and the most expensive to prepare.

::: legge Similarity in angle encoding
Two data encoded with the same scale $w$ have similarity

$$|\braket{\phi(\vect x)}{\phi(\vect y)}|^2=\prod_j\cos^2\frac{w(x_j-y_j)}2.$$

It depends only on the differences, and two values $\tfrac{2\pi}w$ apart give the same state.
:::

::: lettura Data on the sphere and reading
{"w":436,"h":212,"items":[{"t":"line","p":[24,108,212,108],"c":"muted","w":1.8},{"t":"circle","p":[36.400000000000006,108,6],"c":"force","parte":"a"},{"t":"circle","p":[273.8,156.2,6],"c":"force","parte":"a"},{"t":"circle","p":[77.2,108,6],"c":"force","parte":"a"},{"t":"circle","p":[262.8,77.1,6],"c":"force","parte":"a"},{"t":"circle","p":[124.8,108,6],"c":"accent","parte":"b"},{"t":"circle","p":[344.0,35.3,6],"c":"accent","parte":"b"},{"t":"circle","p":[155.4,108,6],"c":"accent","parte":"b"},{"t":"circle","p":[394.0,70.9,6],"c":"accent","parte":"b"},{"t":"circle","p":[203.0,108,6],"c":"force","parte":"a"},{"t":"circle","p":[381.3,161.3,6],"c":"force","parte":"a"},{"t":"poly","pts":[[404.0,108.0],[403.6,115.7],[402.4,123.4],[400.4,130.9],[397.6,138.1],[394.1,145.0],[389.9,151.5],[385.0,157.5],[379.5,163.0],[373.5,167.9],[367.0,172.1],[360.1,175.6],[352.9,178.4],[345.4,180.4],[337.7,181.6],[330.0,182.0],[322.3,181.6],[314.6,180.4],[307.1,178.4],[299.9,175.6],[293.0,172.1],[286.5,167.9],[280.5,163.0],[275.0,157.5],[270.1,151.5],[265.9,145.0],[262.4,138.1],[259.6,130.9],[257.6,123.4],[256.4,115.7],[256.0,108.0],[256.4,100.3],[257.6,92.6],[259.6,85.1],[262.4,77.9],[265.9,71.0],[270.1,64.5],[275.0,58.5],[280.5,53.0],[286.5,48.1],[293.0,43.9],[299.9,40.4],[307.1,37.6],[314.6,35.6],[322.3,34.4],[330.0,34.0],[337.7,34.4],[345.4,35.6],[352.9,37.6],[360.1,40.4],[367.0,43.9],[373.5,48.1],[379.5,53.0],[385.0,58.5],[389.9,64.5],[394.1,71.0],[397.6,77.9],[400.4,85.1],[402.4,92.6],[403.6,100.3],[404.0,108.0]],"c":"muted","w":1.8},{"t":"line","p":[244,108,416,108],"c":"force2","w":2,"dash":"6 5","parte":"l"},{"t":"arrow","p":[222,84,246,84],"c":"muted","w":2.2},{"t":"text","p":[118,144],"s":"the data, on a line","size":14.5,"c":"muted"},{"t":"text","p":[330,24],"s":"|0⟩","size":15,"c":"muted"},{"t":"text","p":[330,204],"s":"|1⟩","size":15,"c":"muted"},{"t":"text","p":[234,72],"s":"w x","size":15,"c":"ax","i":true}]}
---
$$\langle Z\rangle=\cos(wx-\varphi)\quad\begin{cases}\parte{a}{>0}\\\parte{b}{<0}\end{cases}\qquad\parte{l}{wx-\varphi=\pm\tfrac\pi2}$$

[a] $\langle Z\rangle>0$ : the data in the upper half of the sphere receive the first class
[b] $\langle Z\rangle<0$ : those in the lower half receive the second
[l] $wx-\varphi=\pm\tfrac\pi2$ : the boundary: the angle $\varphi$ rotates it, the scale $w$ decides how many times the data cross it
:::

**The choice of the scale.** First all the measurements are brought to the same size, by removing the mean and dividing by the standard deviation. Then $w$ is chosen so that the interval of the data covers less than one turn, and the value is refined with [cross-validation](unit:impostazione-e-validazione-3). The scale controls the complexity of the model, like the width of a [Gaussian kernel](unit:metodi-kernel-2).

::: legge Cost of amplitude encoding
A circuit able to prepare **any** vector of $2^n$ real numbers of length $1$ contains at least $2^n-1$ adjustable angles.
:::

A billion numbers fit in thirty qubits, and writing them takes a billion turns. Reading the table already costs as much, so an algorithm that promises exponentially shorter times must explain **how** the data got in. Vectors with a structure are an exception: few non-zero values, or a formula that generates them.

::: approfondimento Data access and fair comparisons
Many algorithms of the years between $2009$ and $2017$ assumed a memory able to prepare the state of the amplitudes in one stroke. In $2018$ Ewin Tang, then a student, observed that such a memory also lets an ordinary computer **draw at random** the elements with probability proportional to the square. With this ability she built an ordinary method for recommendation systems with the same kind of growth as the quantum one. The announced exponential advantage came in that case from the access to the data. Since then those who compare the two worlds grant both the same rules of entry.
:::

## The proofs {#dimostrazione}

**The similarity.** For one qubit $R_y(a)\ket0=\cos\tfrac a2\ket0+\sin\tfrac a2\ket1$. The dot product between the turns $wx$ and $wy$ is $\cos\tfrac{wx}2\cos\tfrac{wy}2+\sin\tfrac{wx}2\sin\tfrac{wy}2=\cos\tfrac{w(x-y)}2$. For several qubits the dot products multiply, as in every [tensor product](unit:spazi-complessi-e-prodotto-tensoriale-1). With $x-y=\tfrac{2\pi}w$ the cosine is $-1$ and the similarity $1$. $\square$

**The reading.** The final turn $R_y(-\varphi)$ brings the angle to $wx-\varphi$, and $\langle Z\rangle=\cos^2-\sin^2$ of half that angle, that is $\cos(wx-\varphi)$. $\square$

**The cost of the amplitudes.** The real vectors of length $1$ with $2^n$ components form a sphere of dimension $2^n-1$: that is how many independent numbers are needed to indicate one. A circuit with $p$ angles produces a family with $p$ parameters, and a smooth function from $p$ numbers to a sphere of larger dimension covers only a part of zero measure. So $p\ge2^n-1$. $\square$

## Worked examples {#esempi}

::: esempio Encoding of four numbers in two qubits
Write the vector $(1,2,4,2)$ in the amplitudes of two qubits with three turns.

**The length.** $\sqrt{1+4+16+4}=5$: the amplitudes of $\ket{00},\ket{01},\ket{10},\ket{11}$ are $\tfrac15,\tfrac25,\tfrac45,\tfrac25$.

**Qubit 1.** It is $1$ with probability $\tfrac{16+4}{25}=0.8$: turn $R_y(\theta)$ with $\theta=2\arctan\sqrt{\tfrac{0.8}{0.2}}\approx126.9°$.

**Qubit 0.** If the first is $0$ the amplitudes are as $1:2$, turn $126.9°$. If it is $1$ they are as $4:2$, turn $53.1°$. They are two controlled turns. In all three angles, $2^2-1$.
:::

::: esempio Qubits and gates for an image
An image has $28\times28$ points, each with a grey between $0$ and $255$. How many qubits and how many gates for the three encodings?

**In the basis.** Eight bits per point: $784\cdot8=6272$ qubits, and at most as many gates.

**In the angles.** $784$ qubits and $784$ turns, all at the same moment.

**In the amplitudes.** $2^{10}=1024\ge784$: ten qubits, and about a thousand controlled turns one after another. With an error of one in a thousand per gate the loading succeeds intact one time out of three.
:::

::: esempio Scale and confusion between data
An age between $0$ and $100$ years is encoded with $w=1$. Which ages become indistinguishable? Which scale avoids it?

**The period.** $2\pi\approx6.28$ years: someone aged $20$ and someone aged $26.28$ have the same state, and so does $32.57$.

**The scale.** For a reading that always grows the interval must fit in half a turn: $w\le\tfrac\pi{100}\approx0.031$.
:::

```python Encoding scale and random labels
import numpy as np

rng = np.random.default_rng(5)
x = np.sort(rng.uniform(-3, 3, 10))
classes = rng.integers(0, 2, 10)            # labels drawn by lot, with no rule to learn
new, truth = rng.uniform(-3, 3, 2000), rng.integers(0, 2, 2000)

def right(w, phi, x, y):
    return np.mean((np.cos(w * x - phi) > 0) == (y == 1))

angles = np.radians(np.arange(0, 360, 5))
print("scale up to    seen data    new data")
for limit in (1, 3, 10, 30, 100):
    scales = np.arange(0.1, limit + 0.05, 0.1)
    result = max((right(w, f, x, classes), -w, f) for w in scales for f in angles)
    share, w, f = result[0], -result[1], result[2]
    print(f"{limit:8}       {100 * share:7.0f}%   {100 * right(w, f, new, truth):9.1f}%")
>>> uscita
scale up to    seen data    new data
       1            80%        47.1%
       3            80%        47.1%
      10            90%        50.3%
      30            90%        50.3%
     100           100%        48.4%
```

Raising the limit of the scale a single qubit learns by heart labels drawn by lot, and on new data it guesses right half of the time. A perfect agreement obtained with a large scale proves little.

## Common mistakes {#errori}

::: errore Measurements with different units
A height in centimetres and a weight in tonnes, encoded with the same scale, give one qubit that turns dozens of times and one almost still. The measurements must first be brought to the same size.
:::

::: errore Free compression
Writing $N$ numbers in $\log_2N$ qubits saves space, and leaves the time untouched. And from a state of ten qubits a measurement extracts ten bits, far from the $1024$ numbers written.
:::

::: errore Lost length
In the amplitudes $(1,2)$ and $(10,20)$ are the same state. If the size matters it must be added as a separate datum.
:::

## Exercises {#esercizi}

::: esercizio Similarity between two values [base]
Compute the similarity between $x=0.5$ and $y=1.5$ in the encoding in an angle, with $w=1$ and with $w=\pi$.
>>> soluzione
**Scale one.** $\cos^2(0.5)\approx0.770$.
---
**Scale π.** $\cos^2\tfrac\pi2=0$: the same distance produces two orthogonal states.
:::

::: esercizio Qubits for a thousand measurements [base]
A datum has $1000$ measurements. How many qubits are needed with angle encoding and with amplitude encoding? What is put in the places left over?
>>> soluzione
**Angles.** A thousand qubits.
---
**Amplitudes.** $2^{10}=1024$: ten qubits. The $24$ extra places are filled with zeros, or with a constant that preserves the length of the vector.
:::

::: esercizio Angles for a given vector [medio]
Find the three turns that write $(3,1,1,5)$ in the amplitudes of two qubits.
>>> soluzione
**The length.** $\sqrt{9+1+1+25}=6$.
---
**Qubit 1.** The two halves have lengths $\sqrt{10}$ and $\sqrt{26}$: $\theta=2\arctan\sqrt{\tfrac{26}{10}}\approx116.4°$.
---
**Qubit 0.** If the first is $0$: $2\arctan\tfrac13\approx36.9°$. If it is $1$: $2\arctan5\approx157.4°$.
:::

::: esercizio Preservation of the length [medio]
To tell $(1,2)$ from $(10,20)$ a third component equal to $1$ is added before normalising. Show that the two states become different. What is their similarity?
>>> soluzione
**The vectors.** $(1,2,1)$ has length $\sqrt6$, $(10,20,1)$ has length $\sqrt{501}$.
---
**The similarity.** The dot product is $10+40+1=51$: $\tfrac{51^2}{6\cdot501}\approx0.865$. The states are different. With a larger constant, for example $10$, the similarity falls: $\tfrac{150^2}{105\cdot600}\approx0.357$.
:::

::: esercizio Capacity of a single qubit [avanzato]
Let $x_j=10^{-j}$, $j=1,\dots,m$, with arbitrary classes $c_j\in\{0,1\}$. Show that with $w=\pi\bigl(1+\sum_i(1-c_i)10^i\bigr)$ the sign of $\sin(wx_j)$ gives the right class for all: positive if $c_j=1$, negative if $c_j=0$. What does it teach about the scale?
>>> soluzione
**The product.** $wx_j=\pi\bigl(10^{-j}+\sum_i(1-c_i)10^{i-j}\bigr)$. The terms with $i>j$ are multiples of $10\pi$, and the sine ignores them.
---
**What remains.** $\pi(1-c_j)+\epsilon$, where $\epsilon=\pi\bigl(10^{-j}+\sum_{i<j}(1-c_i)10^{i-j}\bigr)$ lies between $0$ and $\pi(0.1+0.112)<\pi$. If $c_j=1$ the sine is positive, if $c_j=0$ half a turn is added and it is negative.
---
**The lesson.** A single parameter, if it can grow without limit, reproduces any labelling. Counting the parameters says little about the capacity of a model: the scale must be limited. $\square$
:::

## Did you get it? {#domande}

::: domanda Hidden cost of an encoding
An article declares that a method learns from a million numbers in twenty steps, using twenty qubits. Which question must be asked first?
( ) Whether the numbers are integers. | Amplitudes accept any number, once normalised.
( ) Whether twenty qubits are enough to hold a million amplitudes. | They are: $2^{20}$ exceeds a million.
(x) How much it costs to write the data in the state. | For arbitrary data about a million turns are needed.
:::

::: domanda Scale too large
An encoding with very large $w$ classifies all the training data correctly and half of the new ones. What has happened?
( ) The new data are wrong. | Half of right answers is what one gets by drawing lots.
(x) The model has learned by heart: its wave oscillates between one datum and the next. | It is overfitting, and it is cured by reducing the scale.
( ) The qubit has lost coherence. | The model works on the seen data, so the circuit is sound.
:::

::: domanda Indistinguishability of two values
With the encoding $R_y(wx)$ and $w=0.5$, which value is indistinguishable from $x=1$?
( ) $1+2\pi\approx7.28$. | At half a period the state is orthogonal to the starting one.
( ) $-1$. | It gives an opposite rotation: the similarity is $\cos^2(0.5)\approx0.77$.
(x) $1+4\pi\approx13.57$. | The period is $\tfrac{2\pi}{0.5}=4\pi$.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- Encoding means choosing a circuit $S(\vect x)$: in the basis, in the angles, in the amplitudes.
- In the angles the similarity is a product of squared cosines, periodic with period $\tfrac{2\pi}w$.
- The scale decides the complexity of the model, and is chosen by validation.
- Writing $2^n$ arbitrary numbers requires at least $2^n-1$ angles: loading is part of the cost.
:::

**Before this lesson**: [Decomposition into Euler angles](unit:porte-a-un-qubit-3); [States of two qubits](unit:sistemi-composti-ed-entanglement-1); [Generalisation and overfitting](unit:impostazione-e-validazione-1).

**After this lesson**: [Quantum kernels](unit:apprendimento-automatico-quantistico-2).

**Further reading**: M. Schuld, F. Petruccione, *Machine Learning with Quantum Computers*, Springer, 2021, chapter 4; S. Aaronson, “Read the fine print”, *Nature Physics*, 2015; E. Tang, “A quantum-inspired classical algorithm for recommendation systems”, *Proceedings of the 51st ACM Symposium on Theory of Computing*, 2019.

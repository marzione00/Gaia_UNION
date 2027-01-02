---
unit: qubit-1
titolo: Amplitudes and interference
sottotitolo: Signs and probabilities, before the vectors
volume: Quantumbra, galaxy of quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Certainty produced by two random operations
We take a coin with face $0$ up and toss it: $0$ or $1$ comes out, each half of the time. We toss it again: half and half once more. A qubit can undergo an operation, called $H$, that behaves like the toss: after one $H$ the measurement gives $0$ half of the time. After **two** consecutive $H$ operations the measurement gives $0$ **always**. How is that possible?
:::

With a coin the second toss can only keep the uncertainty. No sequence of fair tosses brings the coin back to a certain result. With a qubit it happens, and the experiment is repeated every day in laboratories, with photons, atoms, superconducting circuits.

The explanation forces us to change the description. If we say only “after the first $H$ the qubit is $0$ or $1$ with probability one half”, the final result remains unexplained, and the section with the proof shows that it is even impossible. We need a quantity richer than probability, able to add up and to **cancel out**.

## The idea in words {#idea}

::: idea A number with a sign in place of the probability
With each possible result we associate a number, called an **amplitude**, which can be positive, negative or complex. As long as nobody measures, the amplitudes combine with one another like the heights of waves: if they have the same sign they reinforce each other, if they have opposite signs they cancel. At the moment of measurement each amplitude becomes a probability, by taking the square of its modulus.
:::

The amplitudes $+0.6$ and $-0.6$ give the same probability, $0.36$. As long as we measure at once, the sign goes unnoticed. If instead another operation is applied first, the sign decides whether two contributions add up or eliminate each other. This phenomenon is called **interference**.

Waves in a tank help to picture it. Two waves that arrive at the same point, one high and the other low, leave the water still. Each on its own would have moved it. Probabilities behave in another way: adding a road by which an event can happen makes it more probable, or leaves it as it is.

The analogy has two limits.

- The wave in the water can be seen at every point. The amplitude of a qubit is inaccessible: a measurement returns only $0$ or $1$, and to estimate the probabilities the experiment must be repeated many times on qubits prepared in the same way.
- The wave is made of moving water. The amplitude is a number that serves to compute the probabilities, and nothing entitles us to imagine it as a substance.

## The guided experiment {#esperimento}

The lab contains a qubit that starts in the state $\ket{0}$. The notation $\ket{0}$, read “ket zero”, is the name of the state in which the measurement certainly gives $0$; in the same way $\ket{1}$ certainly gives $1$.

::: previsione Double application of the Hadamard gate
We apply $H$ twice and then measure a thousand times, preparing the qubit afresh each time. How many times will $1$ come out?
( ) About $500$.
( ) About $250$.
(x) Never.
( ) Always.
>>> esito
Never. After the first $H$ the amplitudes of $\ket{0}$ and $\ket{1}$ are equal. The second $H$ sends towards $\ket{1}$ two equal contributions of opposite sign, which cancel, and towards $\ket{0}$ two equal contributions of the same sign, which add up to give certainty.
:::

::: laboratorio circuiti
{"qubit":1,"porte":"H 0; H 0","esempi":false,"strumenti":["ampiezze","misure"]}
---
Proceed one step at a time and look at the amplitudes before the measurements. Then insert a $Z$ gate between the two $H$ gates: clear the circuit and place $H$, $Z$, $H$. The $Z$ gate changes the sign of the amplitude of $\ket{1}$. What happens to the result?
:::

With $Z$ in the middle the result becomes $1$ with certainty. Right after the $Z$ the probabilities are still half and half, identical to those before. Yet the final result is reversed. The information was travelling in the sign.

## The formalism {#formalismo}

::: definizione State of a qubit
The state of a **qubit** is a combination

$$\ket{\psi}=\alpha\ket{0}+\beta\ket{1},$$

where the **amplitudes** $\alpha$ and $\beta$ are complex numbers that satisfy $|\alpha|^2+|\beta|^2=1$. The measurement in the computational basis gives $0$ with probability $|\alpha|^2$ and $1$ with probability $|\beta|^2$. After the measurement the qubit is in the state corresponding to the result, $\ket{0}$ or $\ket{1}$.
:::

The condition on the sum of the squares says that one of the two results must come out. When both amplitudes are different from zero we speak of **superposition**.

**From the bit to the qubit.** An ordinary bit can be written in this way too, and then it has only two states, $\ket{0}$ and $\ket{1}$. The reversible operations on it are two: leaving it as it is, or swapping the two states. The qubit is born by widening both lists: as states all the combinations with $|\alpha|^2+|\beta|^2=1$, as operations all the linear transformations that preserve this sum.

A qubit is a physical system, and whoever builds it chooses which two states to call $\ket{0}$ and $\ket{1}$.

| System | $\ket{0}$ | $\ket{1}$ | How $H$ is realised |
|---|---|---|---|
| photon in an interferometer | one road | the other road | mirror that reflects half of the light |
| atom or ion | low energy level | higher level | microwave or laser pulse |
| superconducting circuit | ground state | first excited state | microwave pulse |

The rules of calculation are the same in all cases. In the first the experiment of this lesson is an interferometer: the light splits, travels along two roads and recombines, and one exit stays dark. It is observed even when sending one photon at a time, so interference concerns each single photon with its own roads.

The $H$ gate, known as the **Hadamard** gate, acts on the two basis states like this:

$$H\ket{0}=\frac{\ket{0}+\ket{1}}{\sqrt2},\qquad H\ket{1}=\frac{\ket{0}-\ket{1}}{\sqrt2}.$$

On a combination it acts term by term. This property, **linearity**, holds for every quantum operation on an isolated qubit, and it is the reason why amplitudes add up.

::: lettura The four roads
{"w":440,"h":208,"items":[{"t":"arrow","p":[69.5,103.5,170.6,67.1],"c":"muted","w":2.4,"head":10},{"t":"text","p":[121.0,76.0],"s":"+","size":18,"c":"muted"},{"t":"arrow","p":[69.5,120.5,170.6,156.9],"c":"muted","w":2.4,"head":10},{"t":"text","p":[121.0,161.0],"s":"+","size":18,"c":"muted"},{"t":"arrow","p":[221.0,58.0,325.0,58.0],"c":"force","w":2.4,"head":10,"parte":"p"},{"t":"text","p":[274.0,49.0],"s":"+","size":18,"c":"force","parte":"p"},{"t":"arrow","p":[216.6,151.8,329.8,73.4],"c":"force","w":2.4,"head":10,"parte":"p"},{"t":"text","p":[311.4,112.1],"s":"+","size":18,"c":"force","parte":"p"},{"t":"arrow","p":[216.6,72.2,329.8,150.6],"c":"force2","w":2.4,"head":10,"parte":"m"},{"t":"text","p":[236.6,112.1],"s":"+","size":18,"c":"force2","parte":"m"},{"t":"arrow","p":[221.0,166.0,325.0,166.0],"c":"force2","w":2.4,"head":10,"parte":"m"},{"t":"text","p":[274.0,188.0],"s":"−","size":22,"c":"force4","parte":"s"},{"t":"circle","vuoto":true,"p":[46,112,25],"c":"body"},{"t":"text","p":[46,118],"s":"|0⟩","size":17,"c":"ax"},{"t":"circle","vuoto":true,"p":[196,58,25],"c":"body"},{"t":"text","p":[196,64],"s":"|0⟩","size":17,"c":"ax"},{"t":"circle","vuoto":true,"p":[196,166,25],"c":"body"},{"t":"text","p":[196,172],"s":"|1⟩","size":17,"c":"ax"},{"t":"circle","vuoto":true,"p":[352,58,25],"c":"force","parte":"p"},{"t":"text","p":[352,64],"s":"|0⟩","size":17,"c":"force","parte":"p"},{"t":"circle","vuoto":true,"p":[352,166,25],"c":"force2","parte":"m"},{"t":"text","p":[352,172],"s":"|1⟩","size":17,"c":"force2","parte":"m"},{"t":"text","p":[120,22],"s":"H","size":18,"i":true,"c":"muted"},{"t":"text","p":[274,22],"s":"H","size":18,"i":true,"c":"muted"},{"t":"text","p":[414,64],"s":"1","size":18,"c":"force","parte":"p"},{"t":"text","p":[414,172],"s":"0","size":18,"c":"force2","parte":"m"}]}
---
$$\parte{p}{\tfrac12+\tfrac12=1},\qquad \parte{m}{\tfrac12\;\parte{s}{-}\;\tfrac12=0}$$

Each arrow is worth $\tfrac{1}{\sqrt2}$ with the sign indicated. Along a road the amplitudes are multiplied, and the roads that arrive at the same point are added.
[p] $\tfrac12+\tfrac12$ : the two roads that end in $\ket{0}$, with the same sign
[m] $\tfrac12-\tfrac12$ : the two roads that end in $\ket{1}$, with opposite signs
[s] $-$ : the minus sign, which appears only in the passage from $\ket{1}$ to $\ket{1}$
:::

The same calculation, written with kets:

$$H\,H\ket{0}=\frac{H\ket{0}+H\ket{1}}{\sqrt2}=\frac{(\ket{0}+\ket{1})+(\ket{0}-\ket{1})}{2}=\ket{0}.$$

When the amplitudes are complex the sign becomes a **phase**: a number of modulus $1$, that is, $e^{i\varphi}$. The plus sign corresponds to $\varphi=0$, the minus sign to $\varphi=\pi$, and all the intermediate values are possible. The phase is the direction of the amplitude in the complex plane, and the lab represents it with the colour and with the pointer.

## The proof {#dimostrazione}

::: legge Limit of random procedures
A random procedure that acts on the values $0$ and $1$, and that starting from $0$ gives half and half, applied twice leaves the result $0$ with probability at most $\tfrac34$.
:::

**Proof.** We describe the procedure with two numbers: starting from $0$ it gives $0$ with probability $\tfrac12$; starting from $1$ it gives $0$ with a certain probability $q$, which we can choose freely between $0$ and $1$.

After the first application the value is $0$ or $1$, each with probability $\tfrac12$. After the second the probability of finding $0$ is

$$\tfrac12\cdot\tfrac12+\tfrac12\cdot q=\tfrac14+\tfrac{q}{2}.$$

Since $q\le 1$, the result is at most $\tfrac34$, less than $1$. $\square$

The proof uses a single hypothesis: after the first passage the value **is** $0$ or $1$, even if nobody has looked at it. The experiment with the qubit gives $1$, beyond the maximum allowed. The hypothesis must therefore be abandoned: between the two $H$ gates the qubit is in a state different both from $\ket{0}$ and from $\ket{1}$, and also from an unknown mixture of them.

## Worked examples {#esempi}

::: esempio Probabilities from the amplitudes
A qubit is in the state $\ket{\psi}=0.6\ket{0}+0.8\,i\ket{1}$. What are the probabilities of the two results?

**The check.** The modulus of $0.6$ is $0.6$, that of $0.8\,i$ is $0.8$. The sum of the squares is $0.36+0.64=1$: the state is written correctly.

**The probabilities.** $0$ with probability $0.36$, $1$ with probability $0.64$.

**The mistake to avoid.** The square of $0.8\,i$ is $-0.64$, a negative number that makes no sense as a probability. We take the square of the **modulus**.
:::

::: esempio Hadamard gate on a generic state
Apply $H$ to the state $0.6\ket{0}+0.8\ket{1}$ and compare the probabilities before and after.

**The calculation.** We apply $H$ to each term:

$$0.6\,\frac{\ket{0}+\ket{1}}{\sqrt2}+0.8\,\frac{\ket{0}-\ket{1}}{\sqrt2}=\frac{1.4}{\sqrt2}\ket{0}-\frac{0.2}{\sqrt2}\ket{1}.$$

**The probabilities.** Before they were $0.36$ and $0.64$. Afterwards they are $\tfrac{1.96}{2}=0.98$ and $\tfrac{0.04}{2}=0.02$. The sum is still $1$.

**The reading.** Towards $\ket{0}$ the contributions $0.6$ and $0.8$ add up; towards $\ket{1}$ they are subtracted and almost cancel. With the state $0.6\ket{0}-0.8\ket{1}$, which has the same initial probabilities, the roles would be exchanged.
:::

::: esempio Intermediate measurement and loss of interference
We simulate three experiments: a single $H$; two $H$ gates in a row; two $H$ gates with a measurement in the middle.

```python Three experiments with a qubit
from math import sqrt
import random

def H(state):
    a, b = state
    return ((a + b) / sqrt(2), (a - b) / sqrt(2))

def measure(state, chance):
    return 0 if chance.random() < abs(state[0]) ** 2 else 1

ZERO, ONE = (1, 0), (0, 1)
chance, runs = random.Random(7), 10000

one = sum(measure(H(ZERO), chance) for _ in range(runs))
two = sum(measure(H(H(ZERO)), chance) for _ in range(runs))
middle = 0
for _ in range(runs):
    seen = measure(H(ZERO), chance)
    middle += measure(H(ONE if seen else ZERO), chance)

print("one H:                 ", round(one / runs, 2))
print("two H:                 ", round(two / runs, 2))
print("measured in the middle:", round(middle / runs, 2))
>>> uscita
one H:                  0.5
two H:                  0.0
measured in the middle: 0.5
```

**The comment.** The numbers are the frequencies of the result $1$. The intermediate measurement forces the qubit into $\ket{0}$ or into $\ket{1}$. The two roads stop adding up, the interference disappears and the qubit behaves like the coin.
:::

## Common mistakes {#errori}

::: errore Qubit described as zero and one together
The sentence is widespread and misleading. The state $\tfrac{1}{\sqrt2}(\ket{0}+\ket{1})$ is a definite state, different from both. The proof is that, applying $H$ and measuring, it always gives $0$: to that question its answer is certain.
:::

::: errore Amplitudes treated as probabilities
An amplitude $\tfrac{1}{\sqrt2}\approx 0.71$ gives probability $0.5$. Amplitudes are added before squaring, probabilities after. Reversing the two steps wipes out the interference: $\left(\tfrac12-\tfrac12\right)^2=0$, whereas $\left(\tfrac12\right)^2+\left(\tfrac12\right)^2=\tfrac12$.
:::

::: errore Measurement understood as mere reading
A measurement returns $0$ or $1$ and changes the state. Repeating it at once gives the same result as the first time, and the original amplitudes are lost. From a single qubit it is therefore impossible to obtain $\alpha$ and $\beta$.
:::

## Exercises {#esercizi}

::: esercizio Normalisation of a state [base]
The amplitudes of a state are proportional to $3$ and to $4i$. Write the state correctly and compute the probabilities.
>>> soluzione
**The length.** $|3|^2+|4i|^2=9+16=25$. We divide by $\sqrt{25}=5$.
---
**The state.** $\ket{\psi}=\tfrac35\ket{0}+\tfrac45\,i\ket{1}$.
---
**The probabilities.** $\tfrac{9}{25}=0.36$ for $0$ and $\tfrac{16}{25}=0.64$ for $1$.
:::

::: esercizio Relative sign and global sign [base]
Apply $H$ to $\tfrac{1}{\sqrt2}(\ket{0}+\ket{1})$ and to $\tfrac{1}{\sqrt2}(\ket{0}-\ket{1})$. What do the measurements give before and after?
>>> soluzione
**Before.** In both cases the probabilities are $\tfrac12$ and $\tfrac12$: an immediate measurement is unable to tell the two states apart.
---
**After, with the plus.** $H\tfrac{1}{\sqrt2}(\ket{0}+\ket{1})=HH\ket{0}=\ket{0}$: result $0$ certain.
---
**After, with the minus.** $H\tfrac{1}{\sqrt2}(\ket{0}-\ket{1})=HH\ket{1}=\ket{1}$: result $1$ certain.
---
**The conclusion.** The $H$ gate translates a difference of sign into a difference of result.
:::

::: esercizio Sign change between two Hadamard gates [medio]
The $Z$ gate leaves $\ket{0}$ as it is and changes the sign of $\ket{1}$. Compute $H\,Z\,H\ket{0}$, applying the gates from right to left, and $H\,Z\,H\ket{1}$. Which known operation results?
>>> soluzione
**From $\ket{0}$.** $H\ket{0}=\tfrac{1}{\sqrt2}(\ket{0}+\ket{1})$. With $Z$ it becomes $\tfrac{1}{\sqrt2}(\ket{0}-\ket{1})$. With $H$ it becomes $\ket{1}$.
---
**From $\ket{1}$.** $H\ket{1}=\tfrac{1}{\sqrt2}(\ket{0}-\ket{1})$. With $Z$ it becomes $\tfrac{1}{\sqrt2}(\ket{0}+\ket{1})$. With $H$ it becomes $\ket{0}$.
---
**The name.** The sequence exchanges $\ket{0}$ and $\ket{1}$. It is the $X$ gate, the analogue of logical negation: $HZH=X$.
:::

::: esercizio Unrecorded measurement between two gates [medio]
Between the two $H$ gates the qubit is measured, without looking at the result. Compute the probability of obtaining $0$ at the end and compare it with the case without measurement.
>>> soluzione
**After the intermediate measurement.** The qubit is in $\ket{0}$ with probability $\tfrac12$, in $\ket{1}$ with probability $\tfrac12$.
---
**After the second $H$.** From $\ket{0}$ we obtain $0$ with probability $\tfrac12$. From $\ket{1}$ as well, because $\left|\tfrac{1}{\sqrt2}\right|^2=\tfrac12$.
---
**Altogether.** $\tfrac12\cdot\tfrac12+\tfrac12\cdot\tfrac12=\tfrac12$. Without measurement the probability was $1$.
---
**The point.** Whether someone reads the result is irrelevant. What counts is that the information on the road travelled has been recorded somewhere.
:::

::: esercizio Interference with an arbitrary phase [avanzato]
The gate $P(\varphi)$ leaves $\ket{0}$ as it is and multiplies the amplitude of $\ket{1}$ by $e^{i\varphi}$. Compute the probability of obtaining $0$ after $H$, $P(\varphi)$, $H$, starting from $\ket{0}$. Check the cases $\varphi=0$, $\pi$, $\tfrac{\pi}{2}$.
>>> soluzione
**Before the second $H$.** The state is $\tfrac{1}{\sqrt2}(\ket{0}+e^{i\varphi}\ket{1})$.
---
**Afterwards.** Collecting the terms, $\tfrac12(1+e^{i\varphi})\ket{0}+\tfrac12(1-e^{i\varphi})\ket{1}$.
---
**The probability.** $\tfrac14|1+e^{i\varphi}|^2=\tfrac14\left[(1+\cos\varphi)^2+\sin^2\varphi\right]=\tfrac{1+\cos\varphi}{2}$, equal to $\cos^2\tfrac{\varphi}{2}$.
---
**The checks.** With $\varphi=0$ it is $1$, with $\varphi=\pi$ it is $0$: they are the two cases of the lab. With $\varphi=\tfrac{\pi}{2}$ it is $\tfrac12$.
---
**The importance.** A phase, which on its own is invisible, has become a measurable probability. Interferometers and atomic clocks are based on this formula.
:::

## Did you get it? {#domande}

::: domanda Distinct states with the same probabilities
The states $\tfrac{1}{\sqrt2}(\ket{0}+\ket{1})$ and $\tfrac{1}{\sqrt2}(\ket{0}-\ket{1})$ give the same probabilities in an immediate measurement. Are they the same state?
( ) Yes, because only the probabilities count. | What counts is the probabilities of **all** possible measurements. After an $H$ the two states give opposite results.
(x) No: there is an operation after which they behave differently. | One $H$ before the measurement is enough: the first always gives $0$, the second always $1$.
( ) It depends on how many times we measure. | With immediate measurements, however many we make, the frequencies stay equal. A different question is needed.
:::

::: domanda Cancellation of amplitudes
Why is the result $1$ impossible after two $H$ gates?
( ) Because the second $H$ undoes the first as a switch turns the light back off. | This is the overall effect, and it leaves the explanation out: a coin toss too might claim it, and the proof shows that it is forbidden to it.
(x) Because the two roads that lead to $\ket{1}$ have opposite amplitudes. | The contributions $+\tfrac12$ and $-\tfrac12$ cancel. Probabilities, which are always positive, would remain.
( ) Because the qubit was in $\ket{0}$ between the two gates as well. | Between the two gates a measurement would give $1$ half of the time.
:::

::: domanda Information gained from a single measurement
We receive a single qubit in an unknown state and measure it: $0$ comes out. What can be stated about the initial state?
( ) It was $\ket{0}$. | Many states give $0$ with probability greater than zero.
( ) It had $|\alpha|^2=\tfrac12$. | A single trial leaves the probability unknown.
(x) Only that $\alpha$ was different from zero. | The only state excluded is $\ket{1}$. To estimate the amplitudes many qubits prepared in the same way are needed.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- The state of a qubit is $\alpha\ket{0}+\beta\ket{1}$, with $|\alpha|^2+|\beta|^2=1$.
- Amplitudes are added; probabilities are the squares of their moduli.
- Contributions of opposite sign cancel: this is interference, unknown to ordinary probabilities.
- A phase is invisible to an immediate measurement, and an $H$ gate can turn it into a difference of result.
- A measurement returns a single bit and changes the state.
:::

**Before this lesson**: for amplitudes seen at work, [Interference of single electrons](unit:doppia-fenditura-e-ampiezze-1); for bits written as vectors, [Qubit registers and the Hadamard gate](unit:spazi-complessi-e-prodotto-tensoriale-4); for complex numbers, [Complex numbers, arithmetic and polynomials](unit:math-p03); for waves that cancel, [Interference and interferometers](unit:physics-28).

**After this lesson**: [The Bloch sphere](unit:qubit-2), where every state of a qubit becomes a point.

**Further reading**: N. D. Mermin, *Quantum Computer Science: An Introduction*, chapter 1; M. Nielsen and I. Chuang, *Quantum Computation and Quantum Information*, section 1.2; R. Feynman, *The Feynman Lectures on Physics*, volume III, chapter 1.

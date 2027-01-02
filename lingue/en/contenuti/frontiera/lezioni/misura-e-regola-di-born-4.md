---
unit: misura-e-regola-di-born-4
titolo: The no-cloning theorem
sottotitolo: What cannot be copied, and how many times one must repeat
volume: Quantumbra, galaxy of quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Wiesner's quantum banknote
Around $1970$ a student, Stephen Wiesner, imagined a banknote with twenty photons trapped inside. The bank chooses the polarization of each at random among four, and writes the list next to the serial number. Whoever checks it at the bank, knowing the list, verifies every photon. The forger has the banknote in hand and all the time in the world. Why can they not make two?
:::

His article was rejected, and appeared only in $1983$. Inside it was a principle by which every quantum information laboratory lives today: an unknown state has no photocopies. Two practical consequences follow, and this lesson lines them up. To know a state many preparations are needed, and one must know how to count them.

## The idea in words {#idea}

::: idea The photocopier that knows only two pages
Imagine a photocopier trained on two pages: one all white and one all black. On those it is perfect. You give it a grey sheet. The machine is linear: it treats grey as a mixture of the two pages it knows, and does what it knows how to do on each. The result is a pair of sheets that are white together or black together. Two independent grey sheets are something else.
:::

Linearity, which made interference possible, here becomes a prohibition. A quantum gate that copies $\ket0$ and $\ket1$ is already bound in everything it does to their combinations.

The analogy has two limits.

- A better photocopier also copies grey. No gate, however elaborate, copies an arbitrary state.
- The photocopier leaves the original intact. The quantum machine, with the grey sheet, spoils that too.

## The guided experiment {#esperimento}

The copier of the laboratory is a controlled gate: the qubit to be copied is the control, a qubit in $\ket0$ is the blank sheet.

::: previsione Copy of a superposition
On $\ket0$ and $\ket1$ it is perfect. It is given $\ket+=\tfrac{\ket0+\ket1}{\sqrt2}$. With what probability does the result pass the test “are you two copies of $\ket+$”?
( ) $100\%$
( ) $25\%$
(x) $50\%$
( ) $0\%$
>>> esito
What comes out is $\tfrac{\ket{00}+\ket{11}}{\sqrt2}$, while two copies would be $\tfrac12(\ket{00}+\ket{01}+\ket{10}+\ket{11})$. The inner product of the two is $\tfrac1{\sqrt2}$, and its square $\tfrac12$.
:::

::: laboratorio misura
{"vista":"copia","stato":45}
---
Move the angle from $0°$ to $90°$: for which states is the resemblance complete? Where is it smallest? Notice which blue bars are always missing, whatever the state.
:::

$01$ and $10$ are always missing. The machine produces two qubits in agreement with each other, and each of the two, taken alone, has lost the phase of the original.

## The formalism {#formalismo}

::: legge No-cloning theorem
No unitary gate $U$ satisfies $U\ket\psi\ket0=\ket\psi\ket\psi$ for every state $\ket\psi$. If two states can be copied by the same machine, they are equal or perpendicular. This is the **no-cloning theorem**.
:::

::: lettura What comes out and what was wanted
{"w":420,"h":184,"items":[{"t":"text","p":[120,24],"s":"obtained","size":15.5,"c":"accent","parte":"o"},{"t":"rect","p":[62,52,58,58],"c":"accent","vuoto":true,"r":4,"parte":"o"},{"t":"text","p":[91,87],"s":"α","size":18,"c":"ax","i":true,"parte":"o"},{"t":"rect","p":[120,52,58,58],"c":"muted","vuoto":true,"r":4,"parte":"o"},{"t":"text","p":[149,87],"s":"0","size":18,"c":"muted","i":false,"parte":"o"},{"t":"rect","p":[62,110,58,58],"c":"muted","vuoto":true,"r":4,"parte":"o"},{"t":"text","p":[91,145],"s":"0","size":18,"c":"muted","i":false,"parte":"o"},{"t":"rect","p":[120,110,58,58],"c":"accent","vuoto":true,"r":4,"parte":"o"},{"t":"text","p":[149,145],"s":"β","size":18,"c":"ax","i":true,"parte":"o"},{"t":"text","p":[91,46],"s":"0","size":14,"c":"muted"},{"t":"text","p":[50,86],"s":"0","size":14,"c":"muted"},{"t":"text","p":[149,46],"s":"1","size":14,"c":"muted"},{"t":"text","p":[50,144],"s":"1","size":14,"c":"muted"},{"t":"text","p":[312,24],"s":"two copies","size":15.5,"c":"force","parte":"v"},{"t":"rect","p":[254,52,58,58],"c":"force","vuoto":true,"r":4,"parte":"v"},{"t":"text","p":[283,87],"s":"α²","size":18,"c":"ax","i":true,"parte":"v"},{"t":"rect","p":[312,52,58,58],"c":"force","vuoto":true,"r":4,"parte":"v"},{"t":"text","p":[341,87],"s":"αβ","size":18,"c":"ax","i":true,"parte":"v"},{"t":"rect","p":[254,110,58,58],"c":"force","vuoto":true,"r":4,"parte":"v"},{"t":"text","p":[283,145],"s":"αβ","size":18,"c":"ax","i":true,"parte":"v"},{"t":"rect","p":[312,110,58,58],"c":"force","vuoto":true,"r":4,"parte":"v"},{"t":"text","p":[341,145],"s":"β²","size":18,"c":"ax","i":true,"parte":"v"},{"t":"text","p":[283,46],"s":"0","size":14,"c":"muted"},{"t":"text","p":[242,86],"s":"0","size":14,"c":"muted"},{"t":"text","p":[341,46],"s":"1","size":14,"c":"muted"},{"t":"text","p":[242,144],"s":"1","size":14,"c":"muted"}]}
---
$$(\alpha\ket0+\beta\ket1)\ket0\ \longrightarrow\ \parte{o}{\alpha\ket{00}+\beta\ket{11}}\ \neq\ \parte{v}{(\alpha\ket0+\beta\ket1)(\alpha\ket0+\beta\ket1)}$$

The rows are the left digit, the columns the right one.
[o] obtained : only the cells where the two digits are equal
[v] two copies : all four, with the products of the amplitudes
:::

The prohibition concerns **unknown** states. It pays to separate three situations.

- **A state whose recipe is known** can be prepared as many times as desired. The thousand runs of a circuit are a thousand preparations.
- **Ordinary bits** can be copied, because $\ket0$ and $\ket1$ are perpendicular. The photocopier of everyday life is safe.
- **An unknown state can be moved**, from one qubit to another, provided the original is destroyed. [Teleportation](unit:teletrasporto-e-codifica-superdensa-2) will do it.

**Counting the trials.** Without copies, a probability can be known only by repeating preparation and measurement.

::: metodo Required number of trials
1. **To estimate a probability** $p$ with typical error $\varepsilon$ we need $n=\tfrac{p(1-p)}{\varepsilon^2}$ trials. When in doubt put $p=\tfrac12$, the worst case: $n=\tfrac1{4\varepsilon^2}$.
2. **To see at least once** an outcome of probability $p$, with risk $\delta$ of missing it, we need $n=\tfrac{\ln\delta}{\ln(1-p)}$ trials.
3. **If the answer can be verified**, like a divisor of a number, the second calculation is enough. Otherwise a majority vote is taken.
:::

| $p$ | to see it with $99\%$ | to estimate it with error $0.01$ |
|---|---|---|
| $0.5$ | $7$ | $2500$ |
| $0.25$ | $17$ | $1875$ |
| $0.1$ | $44$ | $900$ |
| $0.01$ | $459$ | $99$ |

The first type of question is cheap, the second expensive. A good quantum algorithm is built so that the answer comes out whole, with high probability, in a few trials; reading the amplitudes one by one would cost as much as having no quantum computer.

::: approfondimento Optimal approximate cloning
If the perfect copy is forbidden, how close can one get? Vladimír Bužek and Mark Hillery found in $1996$ a machine that treats all states in the same way: each of the two copies passes the test with probability $\tfrac56$, and it was later proved that nothing better is possible. It is enough to interest a spy, and too little to go unnoticed.
:::

## The proofs {#dimostrazione}

**With linearity.** Suppose that $U$ copies $\ket0$ and $\ket1$: $U\ket{00}=\ket{00}$ and $U\ket{10}=\ket{11}$. Then $U(\alpha\ket0+\beta\ket1)\ket0=\alpha\ket{00}+\beta\ket{11}$. Two copies would also have the terms $\alpha\beta\ket{01}+\alpha\beta\ket{10}$. They coincide only if $\alpha\beta=0$, that is on the states the machine already knew. $\square$

**With inner products.** If $U$ copies $\ket\psi$ and $\ket\varphi$, since it preserves inner products,

$$\braket\psi\varphi\braket00=\braket\psi\varphi\,\braket\psi\varphi.$$

The number $z=\braket\psi\varphi$ satisfies $z=z^2$, so it is $0$ or $1$. The argument also holds with as many auxiliary qubits as desired. $\square$

**What would happen with a copier.** From one state a thousand could be made, and its direction read with any precision. Two states at $1°$ would become distinguishable, against the Helstrom bound. The two prohibitions are the same prohibition. $\square$

## Worked examples {#esempi}

::: esempio Success probability of a forgery
Each photon of the banknote is in one of the four states $\ket0,\ket1,\ket+,\ket-$. The forger measures it in the basis $\ket0,\ket1$, and puts into **two** banknotes two photons in the state that came out. With what probability do both pass the check on that photon? And on twenty?

**If the basis was the right one** the two copies are perfect: $1$.

**If it was the other**, each copy passes the check one time in two, and together $\tfrac14$.

**On average.** $\tfrac12\cdot1+\tfrac12\cdot\tfrac14=\tfrac58$. On twenty photons $\left(\tfrac58\right)^{20}\approx 8\cdot10^{-5}$: less than one time in ten thousand.

**The reading.** With the best strategy one reaches $\tfrac34$ per photon, and a few dozen more photons are enough to be safe again.
:::

::: esempio Repetition of a verifiable algorithm
A circuit gives the right answer, which can be checked, with probability $0.25$. How many runs are needed for the probability of never having seen it to fall below one in a thousand?

**The sum.** $0.75^n<0.001$ gives $n>\tfrac{\ln0.001}{\ln0.75}\approx 24.01$: $25$ runs.

**The reading.** Going from one in a thousand to one in a million costs another $24$ runs. The risk falls exponentially, the work grows linearly.
:::

::: esempio Number of trials for a small deviation
A circuit should give $1$ in $50\%$ of cases, and is suspected of giving $51\%$. How many runs are needed for the difference to be three typical errors? And to tell $50\%$ from $50.1\%$?

**The first.** We need $\varepsilon=\tfrac{0.01}3$, so $n=\tfrac{0.25}{\varepsilon^2}=\tfrac{0.25\cdot9}{0.0001}=22\,500$.

**The second.** A difference ten times smaller costs a hundred times more: $2\,250\,000$.

**The reading.** This is the square-root law, the same as for opinion polls. Here, however, there is a way round it, making the trials interfere with one another: this is the gain of phase and amplitude estimation, which we shall meet among the algorithms.
:::

```python A stubborn forger
from random import Random

def check(true_, copy_, r):
    # states as (basis, value): equal bases, certain answer; different bases, a coin
    if true_[0] == copy_[0]:
        return true_[1] == copy_[1]
    return r.random() < 0.5

def attempt(n, r):
    for _ in range(n):
        true_ = (r.randrange(2), r.randrange(2))
        read = true_[1] if true_[0] == 0 else r.randrange(2)
        fake = (0, read)
        if not (check(true_, fake, r) and check(true_, fake, r)):
            return False
    return True

r = Random(12)
for n in (1, 2, 5, 10):
    passed = sum(attempt(n, r) for _ in range(40000))
    print(f"{n:3} photons  {passed / 40000:.4f}  predicted {(5 / 8) ** n:.4f}")
>>> uscita
  1 photons  0.6241  predicted 0.6250
  2 photons  0.3921  predicted 0.3906
  5 photons  0.0956  predicted 0.0954
 10 photons  0.0095  predicted 0.0091
```

With ten photons the forger succeeds one time in a hundred. The bank can make fraud as improbable as it likes by adding photons, while keeping them for years in a piece of paper remains, for now, a dream.

## Common mistakes {#errori}

::: errore Repeatability of experiments denied by the theorem
Repeating means following the recipe again. The prohibition concerns whoever receives a state and does not know its recipe.
:::

::: errore Controlled gate used as a copier
$C_{10}$ copies the **configurations**, and this is why it misleads. On a superposition it produces entanglement: the first qubit, alone, behaves from then on like a coin, and an interference planned for later disappears.
:::

::: errore Systematic error and number of trials
Repeating reduces the random error. If the gate always turns by $91°$ instead of $90°$, a million trials give the wrong value with great precision.
:::

## Exercises {#esercizi}

::: esercizio Observation of a rare outcome [base]
An outcome has probability $0.02$. How many trials are needed to see it at least once with probability $95\%$?
>>> soluzione
**The condition.** $0.98^n<0.05$.
---
**The sum.** $n>\tfrac{\ln0.05}{\ln0.98}\approx 148.3$: $149$ trials. Rule of thumb: about $\tfrac3p$.
:::

::: esercizio Action of the controlled gate on a superposition [base]
Apply the controlled gate to $\bigl(0.6\ket0+0.8\ket1\bigr)\ket0$. Write the result and the state of two true copies, and compute the probability that the first passes the test.
>>> soluzione
**Obtained.** $0.6\ket{00}+0.8\ket{11}$.
---
**Wanted.** $0.36\ket{00}+0.48\ket{01}+0.48\ket{10}+0.64\ket{11}$.
---
**The test.** $(0.6\cdot0.36+0.8\cdot0.64)^2=0.728^2\approx 0.53$.
:::

::: esercizio Cost of single-qubit tomography [medio]
To reconstruct the state of a qubit three axes are measured, and a typical error of $0.01$ on each probability is wanted. How many preparations are needed, in the worst case? Each preparation takes $200$ microseconds: how long is needed? And for an error of $0.001$?
>>> soluzione
**The preparations.** $3\cdot\tfrac1{4\cdot0.01^2}=3\cdot2500=7500$.
---
**The time.** $7500\cdot200\ \mu\text{s}=1.5$ seconds.
---
**Ten times more precise** costs a hundred times more: two and a half minutes.
:::

::: esercizio Amplification by majority vote [medio]
A yes-or-no answer is right with probability $\tfrac23$, and cannot be verified. With three runs and a majority vote, how often does one guess right? With five? Why would $\tfrac12$ be a disaster?
>>> soluzione
**With three.** $\left(\tfrac23\right)^3+3\left(\tfrac23\right)^2\tfrac13=\tfrac8{27}+\tfrac{12}{27}=\tfrac{20}{27}\approx 74\%$.
---
**With five.** $\tfrac{32+80+80}{243}=\tfrac{192}{243}\approx 79\%$.
---
**With $\tfrac12$** the vote stays a coin for any number of trials. An advantage is needed, even a small one, provided it is fixed.
:::

::: esercizio No-deleting theorem [avanzato]
You have two copies of the same unknown state and would like a gate that resets one: $\ket\psi\ket\psi\to\ket\psi\ket0$. Show that this is impossible for all states. How does this fit with the fact that a qubit can always be brought back to $\ket0$ by measuring it?
>>> soluzione
**The impossibility.** It would be the inverse of cloning. With inner products: $z^2=z$ for every pair of states, that is $z=0$ or $z=1$.
---
**The measurement** is irreversible and leaves a trace: the bit read, and the environment that recorded it. The information has left the qubit, and has ended up elsewhere. A unitary gate, alone, has no elsewhere to put it.
:::

## Did you get it? {#domande}

::: domanda Saving the state of a computation
A programmer wants to save the state of a quantum computation halfway, to be able to restart from there in case of failure. What can be done?
( ) Copy it with controlled gates onto other qubits. | It would produce entanglement, and spoil the interference that follows.
( ) Measure it and write down the result. | A single configuration would be left.
(x) Redo the computation from the start, or protect it with an error-correcting code. | Codes spread the state over several qubits without making copies.
:::

::: domanda Sets of cloneable states
A machine copies $\ket+$ and $\ket-$ perfectly. What will it do to $\ket0$?
(x) It produces an entangled pair. | $\ket0$ is a combination of $\ket+$ and $\ket-$, and linearity decides the rest.
( ) It gets stuck. | A gate always gives a result.
( ) It copies it, because $\ket0$ is simpler. | For this machine $\ket0$ is a superposition.
:::

::: domanda Trials needed for twice the precision
To estimate a probability you used $10\,000$ trials. How many are needed to halve the error?
(x) $40\,000$ | The error falls as one over the square root of $n$.
( ) $100\,000\,000$ | It would reduce the error a hundred times.
( ) $20\,000$ | It would reduce the error only by a factor $1.4$.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- No machine copies an unknown quantum state; it follows from linearity, in two lines.
- Only equal or perpendicular states can be copied together: ordinary bits yes, superpositions no.
- A controlled gate, used as a copy, creates entanglement.
- Seeing an outcome takes about $\tfrac1p$ trials, estimating its probability about $\tfrac1{\varepsilon^2}$.
- A good algorithm makes the answer come out whole, and repeats until the risk is negligible.
:::

**Before this lesson**: [State distinguishability and the Helstrom bound](unit:misura-e-regola-di-born-3); [Proportions, differences, resampling](unit:intervalli-di-confidenza-3).

**After this lesson**: [Observables and measured values](unit:osservabili-e-autovalori-1); [Teleportation of a state](unit:teletrasporto-e-codifica-superdensa-2), where the state moves without copies; [The BB84 protocol](unit:distribuzione-di-chiavi-bb84-1), which makes a protection of it.

**Further reading**: W. K. Wootters, W. H. Zurek, “A single quantum cannot be cloned”, 1982; S. Wiesner, “Conjugate coding”, 1983; N. D. Mermin, *Quantum Computer Science: An Introduction*, chapters 1 and 6.

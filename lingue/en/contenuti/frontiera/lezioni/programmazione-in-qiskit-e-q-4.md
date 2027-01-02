---
unit: programmazione-in-qiskit-e-q-4
titolo: A Bell experiment with faults and uncertainties
sottotitolo: The game of the two questions on a machine with its faults: plan, calculations, conclusions
volume: Quantumbra, galaxy of quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Certification of an entangled pair
A company offers you the use of a machine and assures you that its qubits really get entangled. You can only send it circuits and receive counts. Which circuits do you send, how many times do you have them run, and which result would convince you?
:::

A precise question already exists: [the game of the two questions](unit:sistemi-composti-ed-entanglement-4). No agreement made beforehand exceeds $S=2$, an entangled pair gets to $2\sqrt2\approx2.83$. In this lesson it is played in full, with faults, uncertainties and a verdict. It is the model of every experiment on a quantum machine.

## The idea in words {#idea}

::: idea A trial in court
In a trial one decides first which evidence would be enough, then collects it, and at the end asks whether another explanation still holds. The prosecution must allow for distracted witnesses and imprecise measurements. An experiment follows the same order: the threshold is fixed **before** looking at the data, and the verdict concerns the alternative explanations.
:::

The threshold is $2$. The alternative explanation is an agreement: every qubit already has the answers in its pocket.

The analogy has two limits.

- A trial takes place once. The experiment can be repeated tomorrow, by others, on another machine.
- A court acquits if doubts remain. An experiment that does not pass the threshold leaves the question open, and acquits nobody.

## The guided experiment {#esperimento}

In the laboratory the machine has two defects: some pairs break down and answer at random, and every reading errs with a certain probability. At the bottom the measured sum, with its error bar.

::: previsione Quality of the pairs and number of runs
With half of the pairs broken and ten thousand runs per circuit, will the sum exceed $2$?
( ) Yes, because the runs are very many.
( ) Yes, but the error bar will be wide.
( ) It depends on luck.
(x) No: the bar will be narrow, around a value below $2$.
>>> esito
The broken pairs multiply the sum by the share of good ones: $\tfrac12\cdot2.83\approx1.41$. The runs narrow the bar, and the centre stays where it is.
:::

::: laboratorio esecuzioni
{"vista":"esperimento","intatte":0.95,"lettura":0.02,"colpi":200}
---
With perfect readings, lower the share of intact pairs: where does the sum fall below $2$? Then go back to $95\%$ and increase the reading error. Finally look for the smallest number of runs with which the bar almost always stays above $2$, repeating several times.
:::

The boundary for the pairs is about $71\%$. Below that share no amount of data can convince, with this game.

## The formalism {#formalismo}

**The circuit.** $H$ and CNOT create the pair. To question a qubit along the direction $a$ one turns it by $-a$ about $y$, and then reads. The four choices $a\in\{0°,90°\}$, $b\in\{45°,-45°\}$ give four circuits.

::: lettura From the circuit to the error bar
{"w":412,"h":226,"items":[{"t":"line","p":[44,42,318,42],"c":"muted","w":1.8},{"t":"text","p":[30,47],"s":"1","size":14.5,"c":"muted"},{"t":"line","p":[44,98,318,98],"c":"muted","w":1.8},{"t":"text","p":[30,103],"s":"0","size":14.5,"c":"muted"},{"t":"rect","p":[57.0,26,34,32],"c":"body","r":5},{"t":"rect","p":[57.0,26,34,32],"c":"accent","r":5,"vuoto":true,"parte":"c"},{"t":"text","p":[74,48],"s":"H","size":16,"c":"ax","i":true,"parte":"c"},{"t":"line","p":[118,42,118,109],"c":"accent","w":2.2,"parte":"c"},{"t":"circle","p":[118,42,5],"c":"accent","parte":"c"},{"t":"poly","pts":[[129.0,98.0],[128.8,100.1],[128.2,102.2],[127.1,104.1],[125.8,105.8],[124.1,107.1],[122.2,108.2],[120.1,108.8],[118.0,109.0],[115.9,108.8],[113.8,108.2],[111.9,107.1],[110.2,105.8],[108.9,104.1],[107.8,102.2],[107.2,100.1],[107.0,98.0],[107.2,95.9],[107.8,93.8],[108.9,91.9],[110.2,90.2],[111.9,88.9],[113.8,87.8],[115.9,87.2],[118.0,87.0],[120.1,87.2],[122.2,87.8],[124.1,88.9],[125.8,90.2],[127.1,91.9],[128.2,93.8],[128.8,95.9],[129.0,98.0]],"c":"accent","w":2.2,"parte":"c"},{"t":"line","p":[107,98,129,98],"c":"accent","w":2.2,"parte":"c"},{"t":"rect","p":[150.0,26,72,32],"c":"body","r":5},{"t":"rect","p":[150.0,26,72,32],"c":"force","r":5,"vuoto":true,"parte":"a"},{"t":"text","p":[186,48],"s":"Ry(−a)","size":15,"c":"ax","i":true,"parte":"a"},{"t":"rect","p":[150.0,82,72,32],"c":"body","r":5},{"t":"rect","p":[150.0,82,72,32],"c":"force","r":5,"vuoto":true,"parte":"a"},{"t":"text","p":[186,104],"s":"Ry(−b)","size":15,"c":"ax","i":true,"parte":"a"},{"t":"rect","p":[253,26,34,32],"c":"body","r":5},{"t":"rect","p":[253,26,34,32],"c":"force2","r":5,"vuoto":true,"parte":"m"},{"t":"poly","pts":[[280.0,48.0],[279.7,45.4],[278.7,43.0],[277.1,40.9],[275.0,39.3],[272.6,38.3],[270.0,38.0],[267.4,38.3],[265.0,39.3],[262.9,40.9],[261.3,43.0],[260.3,45.4],[260.0,48.0]],"c":"force2","w":1.8,"parte":"m"},{"t":"line","p":[270,48,278,34],"c":"force2","w":1.8,"parte":"m"},{"t":"rect","p":[253,82,34,32],"c":"body","r":5},{"t":"rect","p":[253,82,34,32],"c":"force2","r":5,"vuoto":true,"parte":"m"},{"t":"poly","pts":[[280.0,104.0],[279.7,101.4],[278.7,99.0],[277.1,96.9],[275.0,95.3],[272.6,94.3],[270.0,94.0],[267.4,94.3],[265.0,95.3],[262.9,96.9],[261.3,99.0],[260.3,101.4],[260.0,104.0]],"c":"force2","w":1.8,"parte":"m"},{"t":"line","p":[270,104,278,90],"c":"force2","w":1.8,"parte":"m"},{"t":"line","p":[40,182,399.6,182],"c":"muted","w":1.6},{"t":"line","p":[272,168,272,196],"c":"force","w":2.4},{"t":"line","p":[368.0975464705581,168,368.0975464705581,196],"c":"force2","w":2.4},{"t":"text","p":[272,214],"s":"2","size":15,"c":"force"},{"t":"text","p":[368.0975464705581,214],"s":"2√2","size":15,"c":"force2"},{"t":"text","p":[40,206],"s":"0","size":14,"c":"muted"},{"t":"line","p":[296.36,182,335.79999999999995,182],"c":"accent","w":6,"parte":"s"},{"t":"circle","p":[316.08,182,6.5],"c":"accent","parte":"s"},{"t":"text","p":[316.08,164],"s":"S ± 2σ","size":15,"c":"accent","i":true,"parte":"s"}]}
---
$$\parte{s}{S}=E(0°,45°)+E(0°,-45°)+E(90°,45°)-E(90°,-45°)$$

[c] $H$, CNOT : the entangled pair, the same in all four circuits
[a] $R_y(-a)$, $R_y(-b)$ : the question, chosen for each circuit
[m] reading : agreeing counts $+1$, disagreeing counts $-1$; $E$ is the mean
[s] $S\pm2\sigma$ : the verdict is clear if the whole bar lies above $2$
:::

::: legge Expected value in the presence of faults
If a share $w$ of the pairs is intact, the others answer at random and every reading errs with probability $r$, then

$$E(a,b)=w\,(1-2r)^2\cos(a-b)\,,\qquad S=2\sqrt2\;w\,(1-2r)^2 .$$
:::

With $w=0.95$ and $r=0.02$ one has $S\approx2.48$. To exceed $2$ one needs $w(1-2r)^2>\tfrac1{\sqrt2}\approx0.707$.

**The uncertainty.** Every mean has variance $\tfrac{1-E^2}N$, and the four add up:

$$\sigma_S=\sqrt{\textstyle\sum_k\frac{1-E_k^2}N}\ \approx\ \frac{1.57}{\sqrt N}\quad\text{for }S\approx2.48 .$$

**The plan, in order.**

1. A question with two possible answers, and the threshold that separates them.
2. The circuits, tried on a simulator without faults.
3. The defects of the machine, measured with circuits whose answer is known.
4. The number of runs, calculated beforehand.
5. The data, all of them, with their bars.
6. The conclusion, and what remains out of its reach.

**Correcting the readings.** By preparing $00$ and counting how many times something else is read one finds $r$. Dividing every mean by $(1-2r)^2$ gives the value that would be read with perfect instruments, and **widens** the bar by the same factor. It is useful to estimate an energy. To convince a sceptic one presents the data without correction, because the correction presupposes knowing how the machine errs.

::: approfondimento Loopholes on a processor
On a processor the two qubits are less than a millimetre apart, and a signal could pass from one to the other during the measurement. Exceeding $2$ therefore rules out agreements, and leaves hidden communication open. To close that road too the qubits must be moved far enough apart to beat light. A group at ETH Zurich did it in $2023$ with two superconducting circuits joined by a cold pipe $30$ metres long: over a million trials, $S=2.0747\pm0.0033$.
:::

## The proofs {#dimostrazione}

**The question along a.** Reading $Z$ after $R_y(-a)$ is equivalent to measuring $R_y(a)\,Z\,R_y(-a)=\cos a\,Z+\sin a\,X$: the turn takes the $z$ axis to the direction $a$ of the $xz$ plane.

**The correlation of the pair.** For $\tfrac1{\sqrt2}(\ket{00}+\ket{11})$ one has $\langle ZZ\rangle=\langle XX\rangle=1$ and $\langle ZX\rangle=\langle XZ\rangle=0$. So $E=\cos a\cos b+\sin a\sin b=\cos(a-b)$. With the four choices: $\cos45°$ three times and $\cos135°$ with the minus sign, in all $4\cdot\tfrac{\sqrt2}2=2\sqrt2$.

**The faults.** A pair that answers at random has mean $0$: the overall mean is $w\cos(a-b)$. A reading error changes the sign of the product. For one reading the mean sign is $(1-r)-r=1-2r$, and for two independent readings the factors multiply: $(1-2r)^2$. $\square$

## Worked examples {#esempi}

::: esempio Number of runs for five standard deviations
One expects $S\approx2.48$. One wants to be $5$ deviations above the threshold.

**The distance.** $2.476-2=0.476$, so $\sigma_S\le0.095$.

**The number.** $N=\bigl(\tfrac{1.571}{0.0953}\bigr)^2\approx272$ per circuit, a little more than a thousand in all.

**The caution.** If the machine were a little worse than expected, with $S=2.2$, about $1700$ would be needed. One orders $2000$ per circuit: in all they cost two seconds.
:::

::: esempio Calibration of the readout errors
Preparing $00$ for $5000$ times one reads $01$ $98$ times, $10$ $104$ times and $11$ twice. How much is $r$? What maximum $S$ do the readings allow?

**The errors.** Qubit $0$ errs $98+2=100$ times, qubit $1$ $104+2=106$: on average $\tfrac{103}{5000}\approx2.1\%$.

**The limit.** $(1-2\cdot0.0206)^2\approx0.919$ and $S\le2.60$ even with perfect pairs.

**The reading.** The two readings err together $2$ times in $5000$, as expected if the errors are independent: $5000\cdot0.0206^2\approx2.1$.
:::

::: esempio Formulation of a conclusion
With $2000$ runs per circuit one finds $S=2.44\pm0.04$. What can be written?

**One can write.** “The sum exceeds the limit of agreements by eleven deviations. The counts of this machine cannot be explained by answers decided in advance by isolated qubits.”

**One cannot write.** “The qubits communicate faster than light”, nor “The machine will run hundred-qubit circuits well”. The test concerns one pair.
:::

```qiskit The experiment, from beginning to end
from math import pi, sqrt
import numpy as np
from qiskit import QuantumCircuit
from qiskit.quantum_info import DensityMatrix

INTACT, READING, SHOTS = 0.95, 0.02, 2000
rng = np.random.default_rng(7)

def run(qc, shots):
    """A mock machine: broken pairs, then wrong readings. Returns the counts."""
    w = INTACT if qc.num_nonlocal_gates() else 1    # only what gets entangled breaks down
    p = w * DensityMatrix(qc).probabilities() + (1 - w) / 4
    true = rng.choice(4, size=shots, p=p / p.sum())
    flips = rng.random((shots, 2)) < READING
    read = true ^ flips[:, 0] ^ (2 * flips[:, 1])
    return np.bincount(read, minlength=4)

def game(a, b):
    qc = QuantumCircuit(2)
    qc.h(1)
    qc.cx(1, 0)
    qc.ry(-a * pi / 180, 1)
    qc.ry(-b * pi / 180, 0)
    return qc

n = run(QuantumCircuit(2), 5000)                  # test of the readings
r = (n[1] + n[2] + 2 * n[3]) / 10_000
print(f"reading error {r:.4f}")
S = variance = 0
for a, b, sign in ((0, 45, 1), (0, -45, 1), (90, 45, 1), (90, -45, -1)):
    n = run(game(a, b), SHOTS)
    E = (n[0] + n[3] - n[1] - n[2]) / SHOTS
    print(f"a = {a:2}°  b = {b:3}°  {n}  E = {E:+.3f}")
    S += sign * E
    variance += (1 - E * E) / SHOTS
s = sqrt(variance)
print(f"S = {S:.3f} ± {s:.3f}, above 2 by {(S - 2) / s:.0f} deviations")
k = (1 - 2 * r) ** 2
print(f"without reading errors it would be {S / k:.3f} ± {s / k:.3f}")
>>> uscita
reading error 0.0189
a =  0°  b =  45°  [837 180 183 800]  E = +0.637
a =  0°  b = -45°  [805 191 191 813]  E = +0.618
a = 90°  b =  45°  [819 193 198 790]  E = +0.609
a = 90°  b = -45°  [177 806 821 196]  E = -0.627
S = 2.491 ± 0.035, above 2 by 14 deviations
without reading errors it would be 2.691 ± 0.038
```

The counts are in the order $00$, $01$, $10$, $11$. The function that pretends to be the machine is the only one to replace when a real one arrives: the rest of the experiment stays the same.

## Common mistakes {#errori}

::: errore Threshold chosen after the data
Whoever looks at the data and then decides which combination to add always finds something remarkable. Angles, signs and number of runs are written down beforehand.
:::

::: errore Selection of unwelcome runs
Removing the results one does not like can make even an agreement exceed $2$. If part of the data must be discarded, the rule must not look at the answers.
:::

::: errore Information attributed to the correction
Dividing by $(1-2r)^2$ moves the centre and widens the bar: the distance from zero, in deviations, stays the same. With many qubits the factor becomes tiny, and the corrected bar so wide that it no longer says anything.
:::

## Exercises {#esercizi}

::: esercizio Correlation from the counts [base]
For one choice of angles the counts of $00,01,10,11$ are $410,95,85,410$. How much is $E$, with its uncertainty?
>>> soluzione
**The mean.** $\tfrac{410+410-95-85}{1000}=0.64$.
---
**The uncertainty.** $\sqrt{\tfrac{1-0.64^2}{1000}}\approx0.024$.
:::

::: esercizio Comparison with the classical threshold [base]
Three machines give $2.30\pm0.20$, $2.12\pm0.03$ and $1.95\pm0.01$. What do you conclude for each, asking for three deviations?
>>> soluzione
**The first.** $\tfrac{0.30}{0.20}=1.5$ deviations: more data are needed.
---
**The second.** $\tfrac{0.12}{0.03}=4$ deviations: it passes the test.
---
**The third.** It is below $2$, and the game is silent. Even an entangled pair, with enough faults, gives that value.
:::

::: esercizio Tolerable readout error [medio]
With $95\%$ of the pairs intact, which reading error $r$ brings $S$ exactly to $2$?
>>> soluzione
**The condition.** $0.95\,(1-2r)^2=\tfrac1{\sqrt2}$, so $(1-2r)^2\approx0.744$.
---
**The count.** $1-2r\approx0.863$ and $r\approx6.9\%$.
---
**The check.** In the laboratory, at $7\%$ the sum tends to a little less than $2$.
:::

::: esercizio Measurement time and value of $S$ [medio]
Two machines have $S=2.5$ and $S=2.1$. To be $5$ deviations above $2$, how many times more runs does the second ask for? Use $\sigma_S=\sqrt{\tfrac{4-S^2/4}N}$.
>>> soluzione
**The formula.** $N=\tfrac{25\,(4-S^2/4)}{(S-2)^2}$.
---
**The numbers.** $S=2.5$: $\tfrac{25\cdot2.4375}{0.25}\approx244$. $S=2.1$: $\tfrac{25\cdot2.8975}{0.01}\approx7244$.
---
**The ratio.** About thirty times. A better machine saves more time than a faster machine.
:::

::: esercizio Verification of a GHZ state [avanzato]
You want to verify that a machine prepares $\tfrac1{\sqrt2}(\ket{000}+\ket{111})$ and not a half-and-half mixture of $000$ and $111$. Which circuits do you send? Which number separates the two cases? How many runs are needed to be $5$ deviations away from the mixture, if the machine has quality $0.8$?
>>> soluzione
**Reading Z.** Both give $000$ and $111$ in equal parts: it is necessary, and insufficient.
---
**Reading X.** A second circuit has an $H$ on every qubit before the reading and gives $\langle XXX\rangle$: it is $1$ for the superposition and $0$ for the mixture.
---
**The runs.** One expects $0.8$, with $\sigma=\sqrt{\tfrac{1-0.64}N}=\tfrac{0.6}{\sqrt N}$. $5\sigma\le0.8$ gives $\sqrt N\ge3.75$: $15$ runs are enough. A sharp threshold saves more than data does.
---
**The reading.** With so few runs the bell is a rough approximation, and a hundred or so is a more honest choice.
:::

## Did you get it? {#domande}

::: domanda Systematic error with small uncertainty
After a million runs a machine gives $S=1.80\pm0.002$. The company proposes another ten million. What do you answer?
(x) I refuse: the faults must be reduced. | The value approached depends only on pairs and readings.
( ) I accept: with more data the sum will rise. | The data narrow the bar and leave the centre where it is.
( ) I refuse: it is proved that the qubits are separable. | Below $2$ the game is silent, and other tests could reveal a bond.
:::

::: domanda Correct use of a mitigated result
A student finds $S=1.95\pm0.03$, corrects the reading errors and gets $2.25\pm0.035$. Can he announce that he has ruled out agreements?
( ) No, because correcting data is always improper. | To estimate a quantity the correction is legitimate and useful, if declared.
(x) He can say that the datum is compatible with good pairs badly read. | Ruling out holds only with the counts that the machine actually returned.
( ) Yes: it is seven deviations above $2$. | The number is right if the model of the errors is right, and a sceptic can dispute it.
:::

::: domanda Conclusions allowed by a violation
A machine with two qubits very close together gives $S=2.6\pm0.01$. Which statement is supported by the data?
( ) The two qubits exchange messages. | The readings of each, by themselves, remain coins: no message passes.
(x) Without an exchange of signals between the qubits, no agreement explains the counts. | It is exactly what the threshold $2$ rules out.
( ) The machine is suitable for breaking cryptographic keys. | Thousands of qubits with much smaller errors are needed.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- An experiment begins with a question with a threshold, fixed before the data.
- Faults shift the result, few runs make it uncertain: they need two different remedies.
- $S=2\sqrt2\,w(1-2r)^2$: below $71\%$ quality the game cannot succeed.
- A test with a known answer measures the reading errors, which can be corrected by paying in uncertainty.
- The conclusion says what is ruled out, and also what remains possible.
:::

**Before this lesson**: [The CHSH inequality](unit:sistemi-composti-ed-entanglement-4); [Number of shots and uncertainty](unit:programmazione-in-qiskit-e-q-3).

**After this lesson**: [Deutsch's algorithm](unit:deutsch-jozsa-e-bernstein-vazirani-1), where the same tools serve to solve problems; [Performance metrics](unit:piattaforme-fisiche-4), for the errors of the machines; [Variational principle and VQE](unit:metodi-variazionali-vqe-e-qaoa-1).

**Further reading**: J. Clauser, M. Horne, A. Shimony, R. Holt, “Proposed experiment to test local hidden-variable theories”, 1969; S. Storz and others, “Loophole-free Bell inequality violation with superconducting circuits”, 2023.

---
unit: programmazione-in-qiskit-e-q-3
titolo: Number of shots and uncertainty
sottotitolo: From readings to probabilities, with their uncertainty, and what happens to the circuit before it starts
volume: Quantumbra, galaxy of quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Statistical and systematic deviation
A circuit should give $1$ half of the time. You run it a thousand times and read $1$ on $512$ occasions. A colleague claims that the machine is unbalanced and that the true probability is $0.53$. Does your datum prove him right, wrong, or is it not enough to decide? And how many runs would be needed?
:::

With a thousand runs the typical deviation is about $0.016$. The value $0.512$ is less than one deviation away from $0.50$ and little more than one from $0.53$: for now they are both right. To separate the two hypotheses safely about $4500$ are needed.

## The idea in words {#idea}

::: idea A poll among identical universes
A poll with a thousand interviews knows the result to within a few points. To halve the uncertainty one must **quadruple** the interviews, and whoever wants an uncertainty ten times smaller pays for a hundred times as many. A quantum machine makes polls: every run prepares the same state, questions it and gets a single answer.
:::

This uncertainty is no defect of the machine. Even a perfect machine answers with one bit at a time, and the probability is reconstructed by counting.

The analogy has two limits.

- The people interviewed differ from one another. Here every run starts from the same state, and all the variability comes from the measurement.
- If the sample is badly chosen, no number of interviews makes up for it. If the machine always errs in the same direction, the same happens.

## The guided experiment {#esperimento}

In the laboratory twenty research groups run the same circuit, each by itself. Every line is the frequency found by a group, as the runs increase. The band is one typical deviation wide on each side.

::: previsione Reduction of the uncertainty
Going from $300$ to $3000$ runs, by how much does the band narrow?
( ) Ten times.
(x) About three times.
( ) About twice.
( ) It stays the same: the probability is always the same.
>>> esito
The deviation is proportional to $\tfrac1{\sqrt N}$, and $\sqrt{10}\approx3.2$. The last digits cost much more than the first.
:::

::: laboratorio esecuzioni
{"vista":"frequenze","p":0.3,"colpi":300}
---
Count how many series end inside the band: about two out of three? Draw another twenty series. Then bring the probability close to $0.5$ and close to $0.05$: where is the band wider?
:::

One group in three ends outside the band without having made any mistake. A number without its uncertainty does not say where it stands.

## The formalism {#formalismo}

An outcome has probability $p$ and appears $k$ times in $N$ runs. The estimate is the **frequency** $f=\tfrac kN$.

::: legge Uncertainty of a frequency
$$\sigma=\sqrt{\frac{p(1-p)}N}\,,\qquad N=\frac{p(1-p)}{\sigma^2}\,.$$

About two times out of three $f$ is within $\sigma$ of $p$, and about $95$ times out of a hundred within $2\sigma$.
:::

::: lettura Four times the runs, half the width
{"w":360,"h":232,"items":[{"t":"line","p":[62.8,178.0,306.0,178.0],"c":"muted","w":1.4},{"t":"line","p":[178.0,178.0,178.0,27.1],"c":"muted","w":1.2,"dash":true},{"t":"poly","pts":[[75.6,177.8],[77.9,177.8],[80.2,177.7],[82.4,177.6],[84.7,177.5],[87.0,177.4],[89.3,177.3],[91.5,177.1],[93.8,176.8],[96.1,176.6],[98.4,176.2],[100.6,175.8],[102.9,175.3],[105.2,174.7],[107.5,174.0],[109.7,173.2],[112.0,172.3],[114.3,171.3],[116.6,170.0],[118.8,168.7],[121.1,167.1],[123.4,165.4],[125.7,163.5],[127.9,161.4],[130.2,159.1],[132.5,156.6],[134.8,153.9],[137.0,151.1],[139.3,148.1],[141.6,145.0],[143.9,141.7],[146.1,138.4],[148.4,135.1],[150.7,131.7],[153.0,128.4],[155.2,125.2],[157.5,122.1],[159.8,119.1],[162.1,116.4],[164.3,113.9],[166.6,111.8],[168.9,110.0],[171.2,108.5],[173.4,107.5],[175.7,106.8],[178.0,106.6],[180.3,106.8],[182.6,107.5],[184.8,108.5],[187.1,110.0],[189.4,111.8],[191.7,113.9],[193.9,116.4],[196.2,119.1],[198.5,122.1],[200.8,125.2],[203.0,128.4],[205.3,131.7],[207.6,135.1],[209.9,138.4],[212.1,141.7],[214.4,145.0],[216.7,148.1],[219.0,151.1],[221.2,153.9],[223.5,156.6],[225.8,159.1],[228.1,161.4],[230.3,163.5],[232.6,165.4],[234.9,167.1],[237.2,168.7],[239.4,170.0],[241.7,171.3],[244.0,172.3],[246.3,173.2],[248.5,174.0],[250.8,174.7],[253.1,175.3],[255.4,175.8],[257.6,176.2],[259.9,176.6],[262.2,176.8],[264.5,177.1],[266.7,177.3],[269.0,177.4],[271.3,177.5],[273.6,177.6],[275.8,177.7],[278.1,177.8],[280.4,177.8]],"c":"force","w":3,"parte":"n"},{"t":"poly","pts":[[114.0,178.0],[115.4,178.0],[116.8,178.0],[118.3,178.0],[119.7,177.9],[121.1,177.9],[122.5,177.9],[124.0,177.8],[125.4,177.8],[126.8,177.7],[128.2,177.6],[129.6,177.4],[131.1,177.1],[132.5,176.8],[133.9,176.4],[135.3,175.9],[136.8,175.3],[138.2,174.4],[139.6,173.4],[141.0,172.1],[142.4,170.4],[143.9,168.5],[145.3,166.1],[146.7,163.3],[148.1,160.1],[149.6,156.2],[151.0,151.9],[152.4,146.9],[153.8,141.3],[155.2,135.2],[156.7,128.4],[158.1,121.2],[159.5,113.5],[160.9,105.5],[162.4,97.2],[163.8,88.8],[165.2,80.5],[166.6,72.3],[168.0,64.6],[169.5,57.5],[170.9,51.1],[172.3,45.6],[173.7,41.1],[175.2,37.9],[176.6,35.9],[178.0,35.2],[179.4,35.9],[180.8,37.9],[182.3,41.1],[183.7,45.6],[185.1,51.1],[186.5,57.5],[188.0,64.6],[189.4,72.3],[190.8,80.5],[192.2,88.8],[193.6,97.2],[195.1,105.5],[196.5,113.5],[197.9,121.2],[199.3,128.4],[200.8,135.2],[202.2,141.3],[203.6,146.9],[205.0,151.9],[206.4,156.2],[207.9,160.1],[209.3,163.3],[210.7,166.1],[212.1,168.5],[213.6,170.4],[215.0,172.1],[216.4,173.4],[217.8,174.4],[219.2,175.3],[220.7,175.9],[222.1,176.4],[223.5,176.8],[224.9,177.1],[226.4,177.4],[227.8,177.6],[229.2,177.7],[230.6,177.8],[232.0,177.8],[233.5,177.9],[234.9,177.9],[236.3,177.9],[237.7,178.0],[239.2,178.0],[240.6,178.0],[242.0,178.0]],"c":"accent","w":3,"parte":"q"},{"t":"line","p":[178.0,134.7,207.3,134.7],"c":"force","w":2.2,"parte":"n"},{"t":"line","p":[178.0,91.4,192.7,91.4],"c":"accent","w":2.2,"parte":"q"},{"t":"text","p":[222.8,125.5],"s":"100 runs","size":14.5,"c":"force","a":"start","parte":"n"},{"t":"text","p":[200.4,66.5],"s":"400 runs","size":14.5,"c":"accent","a":"start","parte":"q"},{"t":"text","p":[178.0,18],"s":"p","size":17,"c":"ax","i":true},{"t":"line","p":[114.0,174.0,114.0,182.0],"c":"muted","w":1.4},{"t":"text","p":[114.0,198.0],"s":"20%","size":13.5,"c":"muted"},{"t":"line","p":[178.0,174.0,178.0,182.0],"c":"muted","w":1.4},{"t":"text","p":[178.0,198.0],"s":"30%","size":13.5,"c":"muted"},{"t":"line","p":[242.0,174.0,242.0,182.0],"c":"muted","w":1.4},{"t":"text","p":[242.0,198.0],"s":"40%","size":13.5,"c":"muted"},{"t":"text","p":[184.4,220],"s":"measured frequency","size":14,"c":"muted"}]}
---
$$\sigma=\sqrt{\frac{\parte{p}{p(1-p)}}{\parte{n}{N}}}$$

[p] $p(1-p)$ : how uncertain a single answer is, at most $\tfrac14$
[n] $N=100$ : the wide bell, with $\sigma\approx4.6\%$
[q] $N=400$ : the narrow bell, with $\sigma\approx2.3\%$
:::

Since $p$ is unknown, $f$ is put in its place. If one wants a cautious value before starting, one uses $p(1-p)\le\tfrac14$, which gives $\sigma\le\tfrac1{2\sqrt N}$.

| Deviation wanted | Runs, at most | Time at $250$ µs each |
|---|---|---|
| $5\%$ | $100$ | $0.025$ s |
| $1\%$ | $2500$ | $0.6$ s |
| $0.1\%$ | $250\,000$ | one minute |
| $0.01\%$ | $25\,000\,000$ | an hour and three quarters |

**The mean value.** A measurement with outcomes $+1$ and $-1$ has mean value $E=1-2p$, where $p$ is the probability of $-1$. The uncertainty doubles: $\sigma_E=2\sigma=\sqrt{\tfrac{1-E^2}N}$.

**Comparing with a prediction.** One counts how many deviations separate the result $f$ from the predicted value $p_0$, that is $z=\tfrac{|f-p_0|}\sigma$.

| $z$ | How often it happens by chance | What to do |
|---|---|---|
| less than $2$ | often | no disagreement |
| between $2$ and $3$ | one time in twenty or less | repeat with other runs |
| more than $5$ | less than once in a million | look for the cause |

Care is needed when the comparisons are many: looking at a hundred different outcomes, five exceed two deviations by pure chance.

**One circuit, many questions.** The counts of ten qubits contain the frequency of every qubit, of every pair and of every parity: the same runs serve all these questions. A question along another axis, such as $X$ in place of $Z$, wants another circuit and other runs. Questions that [can be measured together](unit:osservabili-e-autovalori-3) are grouped, and the bill gets shorter.

**When little is enough.** Many algorithms look for an answer that can be **checked**, such as a divisor of a number. There counting is useless: one repeats until an answer passes the check. If every run succeeds with probability $p$, after $k$ attempts one has always failed with probability $(1-p)^k$, which falls quickly.

**Before starting.** The circuit written by the program is translated for the machine: native gates, sites, swaps, shortenings, that is all the work of [Circuit optimisation and routing](unit:universalita-e-compilazione-3). In Qiskit `transpile` does it, with a level from $0$ to $3$ that says how hard to try. Fewer two-qubit gates mean fewer faults, and faults **shift** the frequency, a damage that repetitions do not cure.

::: approfondimento Quantum amplitude estimation
The law $\tfrac1{\sqrt N}$ holds when every run is separate from the others. If instead the circuit is repeated $N$ times **before** measuring, the amplitudes accumulate, and the error can fall as $\tfrac1N$. It is amplitude estimation, a close relative of Grover's search, which will be met among the algorithms. The price is a circuit $N$ times longer, and so more exposed to faults.
:::

## The proofs {#dimostrazione}

**The deviation of the frequency.** Call $x_j$ the result of run $j$: it is $1$ with probability $p$ and $0$ otherwise. Its mean is $p$. Its variance is the mean of $(x_j-p)^2$:

$$p(1-p)^2+(1-p)p^2=p(1-p)\bigl[(1-p)+p\bigr]=p(1-p).$$

The runs are independent, and the variances of independent quantities add up: the sum $x_1+\cdots+x_N$ has variance $Np(1-p)$. The frequency is that sum divided by $N$, and the variance is divided by $N^2$: what is left is $\tfrac{p(1-p)}N$. The root is $\sigma$. $\square$

**Why two thirds and ninety-five per cent.** A sum of many independent quantities is distributed like a bell. It is the [central limit theorem](unit:teoremi-limite-2), and for the bell the shares within $\sigma$ and $2\sigma$ are $68\%$ and $95\%$. $\square$

## Worked examples {#esempi}

::: esempio Runs needed to distinguish two hypotheses
How many runs are needed to distinguish $0.50$ from $0.53$?

**The criterion.** The two bells must stay apart: two deviations on one side and two on the other, $4\sigma\le0.03$.

**The count.** $\sigma\le0.0075$ and $N\ge\tfrac{0.25}{0.0075^2}\approx4445$.

**The reading.** Differences ten times smaller ask for a hundred times as many. Before measuring it is worth asking which difference really matters.
:::

::: esempio Repetition with a verifiable answer
An algorithm finds the right key with probability $0.4$, and a key can be tried in a moment. How many runs for a probability of $99.9\%$ of finding it?

**The count.** $0.6^k\le0.001$ gives $k\ge\tfrac{\ln0.001}{\ln0.6}\approx13.5$: $14$ runs are enough.

**The reading.** To estimate that $0.4$ to two digits thousands would be needed. Finding is different from estimating.
:::

::: esempio Uncertainty of a sum of means
The energy of a small molecule is $0.5\,\langle ZZ\rangle+0.3\,\langle XI\rangle$. The two terms ask for two different circuits. You have $20\,000$ runs: how do you divide them?

**In equal parts.** In the worst case each mean has deviation $\tfrac1{\sqrt{10\,000}}=0.01$. In all $\sqrt{0.5^2+0.3^2}\cdot0.01\approx0.0058$.

**In proportion to the coefficients.** $12\,500$ and $7500$: $\sqrt{\tfrac{0.25}{12\,500}+\tfrac{0.09}{7500}}\approx0.0057$.

**The reading.** Here the gain is small. With hundreds of terms, many of them tiny, the right division saves a large part of the time.
:::

::: esempio Effect of compilation on the uncertainty
The program below translates a circuit on five qubits for a machine in a line. At level $0$ it gives $41$ two-qubit gates, at level $3$ it gives $24$. Each errs with probability $0.5\%$. What changes in the result?

**The intact runs.** $0.995^{41}\approx81\%$ against $0.995^{24}\approx89\%$.

**The shift.** If a faulty run answers at random, a mean value that is $1$ is read as $0.81$ in the first case and $0.89$ in the second.

**The reading.** With ten thousand runs the random uncertainty is about $0.01$, much smaller than both shifts. Here the time spent translating pays more than the time spent repeating.
:::

```qiskit First the translation, then the runs
from math import asin, sqrt
from qiskit import QuantumCircuit, transpile
from qiskit.primitives import StatevectorSampler
from qiskit.quantum_info import Operator
from qiskit.transpiler import CouplingMap

qc = QuantumCircuit(5)
qc.h(range(5))
for a in range(5):
    for b in range(a):
        qc.cz(b, a) if (a + b) % 2 else qc.cp(0.7, b, a)
qc.h(range(5))

print("machine   level    two-qubit     equal")
for name, layout in (("complete", None), ("a line  ", CouplingMap.from_line(5))):
    for level in (0, 1, 3):
        t = transpile(qc, coupling_map=layout, basis_gates=["cz", "rz", "sx", "x"],
                      optimization_level=level, seed_transpiler=7)
        equal = Operator.from_circuit(t).equiv(Operator(qc))
        print(f"{name}  {level:7}  {t.count_ops()['cz']:12}  {equal}")

coin = QuantumCircuit(1)
coin.ry(2 * asin(sqrt(0.3)), 0)
coin.measure_all()
for shots in (100, 1000, 10_000, 100_000):
    result = StatevectorSampler(seed=7).run([coin], shots=shots).result()
    f = result[0].data.meas.get_counts()["1"] / shots
    print(f"{shots:7}  {f:.4f} ± {sqrt(f * (1 - f) / shots):.4f}")
>>> uscita
machine   level    two-qubit     equal
complete        0            14  True
complete        1            14  True
complete        3            14  True
a line          0            41  True
a line          1            32  True
a line          3            24  True
    100  0.2500 ± 0.0433
   1000  0.2970 ± 0.0144
  10000  0.3018 ± 0.0046
 100000  0.3003 ± 0.0014
```

The “equal” column compares the translated circuit with the starting one, sites and swaps included. In the last lines the true probability is $0.3$.

## Common mistakes {#errori}

::: errore Systematic error and repetitions
If the machine reads $0.53$ where it should be $0.50$, a million runs will give $0.530$ with great precision. Repetitions reduce the random uncertainty and leave the systematic error untouched.
:::

::: errore Stopping conditioned on the result
Looking at the frequency after each run and stopping as soon as it exceeds $0.5$ almost always guarantees a “yes”. The number of runs is decided beforehand.
:::

::: errore Outcome never observed believed impossible
Zero times out of a thousand means “probably less than three in a thousand”. For the uncertainty with $f=0$ the formula would give $\sigma=0$, and there it cannot be used.
:::

## Exercises {#esercizi}

::: esercizio Standard deviation of a frequency [base]
An outcome has probability $0.2$. What is the typical deviation with $1600$ runs?
>>> soluzione
**The count.** $\sqrt{\tfrac{0.2\cdot0.8}{1600}}=\tfrac{0.4}{40}=0.01$.
---
**The reading.** Two times out of three the frequency falls between $0.19$ and $0.21$, and almost always between $0.18$ and $0.22$.
:::

::: esercizio Cost of greater precision [base]
With $500$ runs the uncertainty is $2\%$. How many are needed to get to $0.5\%$?
>>> soluzione
**The ratio.** The uncertainty must fall by $4$ times, and the runs rise by $4^2=16$.
---
**The result.** $8000$.
:::

::: esercizio Compatibility with a theoretical value [medio]
In $4000$ runs an outcome appears $1480$ times. The theory predicts $0.40$. Is the datum compatible?
>>> soluzione
**The estimate.** $f=0.37$, with $\sigma=\sqrt{\tfrac{0.37\cdot0.63}{4000}}\approx0.0076$.
---
**The distance.** $\tfrac{0.40-0.37}{0.0076}\approx3.9$ deviations: too many to put down to chance.
---
**The conclusion.** The machine, the circuit or the theory must be revised. Increasing the runs would only confirm the disagreement.
:::

::: esercizio Upper limit for an absent outcome [medio]
In $3000$ runs the outcome `111` never appears. How large can its probability be at most, if a risk of $5\%$ is accepted?
>>> soluzione
**The condition.** The probability of never seeing it is $(1-p)^{3000}$, and it must be at least $0.05$.
---
**The count.** $p\le1-0.05^{1/3000}\approx0.001$: one in a thousand, that is about $\tfrac3N$.
:::

::: esercizio Useful number of runs [avanzato]
A machine shifts a probability by $0.01$, always in the same direction. The overall error is estimated with $\sqrt{0.01^2+\sigma^2}$, with $\sigma=\tfrac1{2\sqrt N}$. Compute it for $N=2500$, $10\,000$ and one million. What do you advise?
>>> soluzione
**The three values.** $\sigma=0.01$, $0.005$, $0.0005$. The error is $0.0141$, $0.0112$, $0.0100$.
---
**The reading.** From $10\,000$ to one million the time grows a hundredfold and the error falls by a tenth. It is worth stopping when $\sigma$ is about half the shift.
---
**The advice.** The time saved is used to measure the shift, with circuits whose answer is known, and to subtract it.
:::

## Did you get it? {#domande}

::: domanda Measurement time and precision
To have one more decimal digit, how much does the machine time grow?
( ) It doubles. | By doubling one gains only about $30\%$.
(x) A hundred times. | The uncertainty falls as $\tfrac1{\sqrt N}$.
( ) Ten times. | Ten times the runs reduce the uncertainty by $3.2$ times.
:::

::: domanda Combination of two independent measurements
One laboratory finds $0.48\pm0.02$, another $0.51\pm0.02$, for the same circuit. What do you conclude?
( ) The true probability is $0.495$. | It is the best estimate, and it still has its uncertainty.
(x) The two results are compatible. | The uncertainty of the difference is $0.02\sqrt2\approx0.028$.
( ) One of the two has made a mistake. | The difference, $0.03$, is about what one expects from chance.
:::

::: domanda Difference between search and estimation
An algorithm returns a factor of a number with probability $\tfrac13$ at each run. How many runs do you advise?
( ) Ten thousand, to estimate the probability well. | Nobody is interested in the probability here.
( ) A hundred, and the most frequent answer is taken. | It works, and wastes almost all the runs.
(x) One at a time, checking each answer, until the good one. | A division says at once whether the factor is right, and after $12$ attempts one fails less than once in a hundred.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- A probability is estimated with a frequency, and the frequency has deviation $\sqrt{\tfrac{p(1-p)}N}$.
- To halve the uncertainty the runs are quadrupled.
- Repetitions cure chance; systematic errors remain.
- If the answer can be checked, a few attempts are enough.
- Before running the circuit is translated: the number of two-qubit gates after the translation is the one that counts.
:::

**Before this lesson**: [Qubits, bits, instructions](unit:programmazione-in-qiskit-e-q-2); for uncertainties, [Interpretation of the margin of error](unit:intervalli-di-confidenza-4).

**After this lesson**: [A Bell experiment with faults and uncertainties](unit:programmazione-in-qiskit-e-q-4).

**Further reading**: N. D. Mermin, *Quantum Computer Science*, chapter 1; the Qiskit documentation, *Transpiler stages*.

---
unit: metodi-variazionali-vqe-e-qaoa-4
titolo: Error mitigation and limits
sottotitolo: Recovering the ideal value from noisy measurements, the price in runs and what stays out of reach
volume: Quantumbra, galaxy of quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Estimating an ideal value from noisy measurements
A circuit of sixty gates should give $\langle Z\rangle=0.80$. Every gate errs once in two hundred, and the machine answers $0.59$. Repeating a million times gives $0.5922$ with four certain digits, all wrong in the same way. [Error correction](unit:correzione-degli-errori-4) would need hundreds of qubits for each of those used. Can one reach $0.80$ with the noisy data alone?
:::

It can be done, under certain conditions and paying in runs. The set of these techniques is called **error mitigation**. It works on means, leaves the single readings wrong, and its price grows exponentially with the number of expected faults.

## The idea in words {#idea}

::: idea Photographs in a growing fog
A lighthouse must be photographed on a foggy day. Removing the fog is impossible; adding more, with a smoke machine, is easy. One shoots with the natural fog, with twice as much and with three times as much, and each time measures the brightness of the lighthouse. The three values lie on a falling curve. Extending it **backwards**, down to zero fog, gives an estimate of the brightness on a clear day that nobody has ever seen.
:::

The fog is the noise of the gates, the brightness a mean value, the smoke machine a way of repeating gates that cancel each other.

The analogy has two limits.

- The added fog is like the natural one. Amplified noise may be of a different kind from the original, and then the curve leads elsewhere.
- If the fog is so thick that it hides the lighthouse, three black photographs teach nothing: extending a curve requires that some signal has survived.

## The guided experiment {#esperimento}

The laboratory measures the same mean value with the natural noise, twice and three times as much, and extends the chosen curve down to zero. Beside it, it shows the systematic error and the uncertainty of the estimate.

::: previsione Line or parabola
With ideal measurements the line gives $0.719$ and the parabola $0.786$, closer to the true $0.80$. With $1000$ runs per point, which of the two errs less, on average?
( ) The parabola: it follows the curve better.
(x) The line.
( ) They are equal.
>>> esito
The line. The parabola combines the three points with the weights $3$, $-3$, $1$, which triple the fluctuations: its uncertainty is $0.118$, against $0.041$ for the line. Adding systematic error and uncertainty, the line errs typically by $0.09$, the parabola by $0.12$. Beyond two thousand runs per point the judgement is reversed.
:::

::: laboratorio variazioni
{"vista":"rumore","vero":0.8,"guasto":0.005,"porte":60,"colpi":1000,"modo":"retta","seme":1,"scelte":[{"nome":"sixty gates","porte":60,"colpi":1000},{"nome":"a million runs","porte":60,"colpi":1000000},{"nome":"two hundred gates","porte":200,"colpi":1000}]}
---
Press "More measurements" several times with the line, then with the parabola: which estimate jumps more? Take the runs to a million and repeat. Then increase the gates to $200$: what happens to the three points?
:::

The exponential does better than both, because here the noise really damps exponentially. In an experiment the shape of the curve is a hypothesis, and must be declared together with the result.

## The formalism {#formalismo}

::: definizione Error mitigation
**Error mitigation** is the set of methods that estimate the ideal mean value of a quantity by combining the results of many noisy circuits, without additional qubits and without correcting the single runs.
:::

| method | what must be known | what is paid |
|---|---|---|
| readout inversion | the readout errors | few extra runs |
| symmetry selection | a conserved quantity | the discarded runs |
| zero-noise extrapolation | how to increase the noise | larger uncertainty |
| probabilistic cancellation | the noise of every gate | an exponential factor |

**Readout.** If a $0$ is read as $1$ with probability $a$, and a $1$ is read as $0$ with probability $b$, the measured value is $\langle Z\rangle_{\text{mis}}=(1-a-b)\langle Z\rangle+(b-a)$. The two probabilities are measured by preparing $\ket0$ and $\ket1$, and the formula is inverted.

**How the noise is increased.** A gate $G$ is replaced by $G\,G^\dagger G$: in theory it is the same gate, in practice it errs three times as much. Folding only part of the gates gives intermediate factors. Other groups lengthen the pulses, or add random gates according to the measured noise.

::: legge Weights of the extrapolation
With $k$ distinct noise factors $x_1,\dots,x_k$ and values $y_i$, the polynomial of degree $k-1$ through all the points is worth at zero

$$\sum_iw_iy_i,\qquad w_i=\prod_{j\neq i}\frac{x_j}{x_j-x_i}.$$

If every $y_i$ has variance $\sigma^2$, the estimate has variance $\sigma^2\sum_iw_i^2$.
:::

::: lettura Extension to zero noise
{"w":436,"h":212,"items":[{"t":"line","p":[41.6,178,419.0,178],"c":"muted","w":1.4},{"t":"line","p":[62,178,62,16.0],"c":"muted","w":1.4},{"t":"line","p":[62,43.0,408.8,43.0],"c":"muted","w":1.6,"dash":"5 5"},{"t":"poly","pts":[[164.0,80.0],[167.7,81.1],[171.5,82.2],[175.2,83.4],[179.0,84.5],[182.7,85.6],[186.4,86.6],[190.2,87.7],[193.9,88.8],[197.7,89.8],[201.4,90.8],[205.1,91.8],[208.9,92.8],[212.6,93.8],[216.4,94.8],[220.1,95.8],[223.8,96.7],[227.6,97.7],[231.3,98.6],[235.1,99.6],[238.8,100.5],[242.5,101.4],[246.3,102.3],[250.0,103.2],[253.8,104.0],[257.5,104.9],[261.2,105.7],[265.0,106.6],[268.7,107.4],[272.5,108.2],[276.2,109.1],[279.9,109.9],[283.7,110.7],[287.4,111.4],[291.2,112.2],[294.9,113.0],[298.6,113.7],[302.4,114.5],[306.1,115.2],[309.9,116.0],[313.6,116.7],[317.3,117.4],[321.1,118.1],[324.8,118.8],[328.6,119.5],[332.3,120.2],[336.0,120.9],[339.8,121.5],[343.5,122.2],[347.3,122.8],[351.0,123.5],[354.7,124.1],[358.5,124.7],[362.2,125.4],[366.0,126.0],[369.7,126.6],[373.4,127.2],[377.2,127.8],[380.9,128.4],[384.7,128.9],[388.4,129.5]],"c":"force","w":3,"parte":"m"},{"t":"poly","pts":[[62.0,43.0],[63.7,43.7],[65.4,44.4],[67.1,45.1],[68.8,45.8],[70.5,46.6],[72.2,47.3],[73.9,47.9],[75.6,48.6],[77.3,49.3],[79.0,50.0],[80.7,50.7],[82.4,51.4],[84.1,52.0],[85.8,52.7],[87.5,53.4],[89.2,54.0],[90.9,54.7],[92.6,55.4],[94.3,56.0],[96.0,56.7],[97.7,57.3],[99.4,57.9],[101.1,58.6],[102.8,59.2],[104.5,59.9],[106.2,60.5],[107.9,61.1],[109.6,61.7],[111.3,62.3],[113.0,63.0],[114.7,63.6],[116.4,64.2],[118.1,64.8],[119.8,65.4],[121.5,66.0],[123.2,66.6],[124.9,67.2],[126.6,67.8],[128.3,68.4],[130.0,68.9],[131.7,69.5],[133.4,70.1],[135.1,70.7],[136.8,71.2],[138.5,71.8],[140.2,72.4],[141.9,72.9],[143.6,73.5],[145.3,74.0],[147.0,74.6],[148.7,75.1],[150.4,75.7],[152.1,76.2],[153.8,76.8],[155.5,77.3],[157.2,77.9],[158.9,78.4],[160.6,78.9],[162.3,79.4],[164.0,80.0]],"c":"force2","w":3,"dash":"6 5","parte":"z"},{"t":"circle","p":[164,80.0,6],"c":"force","parte":"m"},{"t":"text","p":[164,200],"s":"1×","size":15,"c":"muted"},{"t":"circle","p":[266,106.8,6],"c":"force","parte":"m"},{"t":"text","p":[266,200],"s":"2×","size":15,"c":"muted"},{"t":"circle","p":[368,126.3,6],"c":"force","parte":"m"},{"t":"text","p":[368,200],"s":"3×","size":15,"c":"muted"},{"t":"circle","p":[62,43.0,7],"c":"force2","parte":"z"},{"t":"text","p":[62,200],"s":"0","size":15,"c":"muted"},{"t":"text","p":[330,88],"s":"measured","size":15,"c":"force","parte":"m"},{"t":"text","p":[76,24],"s":"extended","size":15,"c":"force2","a":"start","parte":"z"},{"t":"text","p":[404,34],"s":"true value","size":14.5,"c":"muted","a":"end"}]}
---
$$\parte{z}{y(0)}\approx3\,\parte{m}{y(1)}-3\,\parte{m}{y(2)}+\parte{m}{y(3)}$$

[m] $y(1),y(2),y(3)$ : the values measured with the natural noise, twice and three times as much
[z] $y(0)$ : the value at zero noise, which no machine has measured: it depends on the chosen curve
:::

::: legge Cost of probabilistic cancellation
If every gate is followed by a flip with probability $p$, the ideal value is obtained by inserting random flips and changing the sign of part of the results. With $m$ gates the runs needed increase by the factor

$$\Bigl(\frac1{1-2p}\Bigr)^{2m}\approx e^{4pm}.$$
:::

**The limit.** The number that counts is $\lambda=pm$, the faults expected in a run. With $\lambda=0.3$ the factor is $3.3$, with $\lambda=1$ it is $55$, with $\lambda=5$ half a billion. A theorem of $2024$ closed the door to general hopes: for the worst circuits the mitigation methods in use require a number of runs that grows faster than any power of the size. Mitigation moves the boundary by a few faults; to cross it correction is needed.

**Balance of variational methods.** Four obstacles add up: the readings for precision, the plateaus, the noise, and very mature ordinary methods. At the end of $2026$ there is still no case, in chemistry or in optimisation, in which a variational method has surpassed the best ordinary methods on a useful problem. Two concrete roles remain: a test bench for present machines, and the preparation of the initial state for [phase estimation](unit:stima-di-fase-4) on future ones.

::: approfondimento Sampling and diagonalisation
A recent route reverses the tasks. The quantum machine serves only to **suggest** the configurations of the electrons that matter; an ordinary computer builds the matrix on those and finds its lowest level. The result is still a bound from above, by the variational principle, and noise can at most suggest useless configurations. In $2025$ a group from IBM and the RIKEN centre studied clusters of iron and sulphur in this way with circuits of up to $77$ qubits and thousands of nodes of the Fugaku computer. One of the authors specified that the work leaves open the comparison with the best ordinary methods.
:::

## The proofs {#dimostrazione}

**The weights.** The polynomial through the $k$ points is $y(x)=\sum_iy_i\prod_{j\neq i}\tfrac{x-x_j}{x_i-x_j}$: at $x_i$ all the terms vanish except the $i$-th, which is worth $y_i$. At $x=0$ the product becomes $\prod_{j\ne i}\tfrac{-x_j}{x_i-x_j}=\prod_{j\ne i}\tfrac{x_j}{x_j-x_i}$. The values are independent, and the variance of a weighted sum is the sum of the variances times the squares of the weights. $\square$

**Readout.** With $\text{Pr}(0)=\tfrac{1+z}2$, where $z=\langle Z\rangle$, the probability of reading $0$ is $(1-a)\tfrac{1+z}2+b\,\tfrac{1-z}2$, that of reading $1$ is $a\,\tfrac{1+z}2+(1-b)\tfrac{1-z}2$. The difference is $(1-2a)\tfrac{1+z}2-(1-2b)\tfrac{1-z}2=(1-a-b)z+(b-a)$. $\square$

**Cancellation.** The noise is $\Lambda(\rho)=(1-p)\rho+p\,X\rho X$. We look for a combination $\alpha\rho+\delta X\rho X$ that inverts it: applying it gives $[\alpha(1-p)+\delta p]\rho+[\alpha p+\delta(1-p)]X\rho X$. Imposing $1$ and $0$: $\alpha=\tfrac{1-p}{1-2p}$, $\delta=-\tfrac p{1-2p}$. The negative coefficient prevents it from being carried out as a physical operation. One proceeds by drawing: with probability $p$ an $X$ is inserted and the sign of the result is changed, and at the end everything is multiplied by $|\alpha|+|\delta|=\tfrac1{1-2p}$. With $m$ gates the factors multiply, and the variance grows with their square. $\square$

## Worked examples {#esempi}

::: esempio Comparison of three extrapolation curves
The measured values are $0.592$, $0.438$, $0.325$ with natural noise, twice and three times as much. Compute the zero-noise estimate with the least-squares line, with the parabola and with the exponential. The true value is $0.80$.

**The line.** The weights are $\tfrac43,\tfrac13,-\tfrac23$: $0.789+0.146-0.217=0.719$.

**The parabola.** $3\cdot0.592-3\cdot0.438+0.325=0.787$.

**The exponential.** The ratio between neighbouring values is $0.74$ in both cases. One step back: $\tfrac{0.592}{0.74}=0.80$.
:::

::: esempio Readout correction
Preparing $\ket0$ one reads $1$ in $1\%$ of cases, preparing $\ket1$ one reads $0$ in $3\%$. A circuit gives $\langle Z\rangle_{\text{mis}}=0.62$. What is the ideal value, and by how much does the uncertainty grow?

**The inversion.** $\tfrac{0.62-0.02}{0.96}=0.625$.

**The uncertainty.** It is divided by $0.96$: it grows by $4\%$. It is the cheapest mitigation, and it is almost always used.
:::

::: esempio Selection by number of electrons
A molecule with two electrons is written on four qubits, one per place. $88\%$ of the readings have two $1$s. What is done with the others? Which errors escape?

**The selection.** The readings with one or three electrons are certainly wrong: they are discarded, and $\tfrac1{0.88}\approx1.14$ times the runs are needed.

**What escapes.** Two opposite flips leave the number unchanged, and phase errors are invisible to this check.
:::

```qiskit Extrapolation on a noisy circuit
import numpy as np
from itertools import product
from qiskit import QuantumCircuit
from qiskit.quantum_info import DensityMatrix, Kraus, Pauli, SparsePauliOp

def steps(n, count, folds):
    qc = QuantumCircuit(n)
    for _ in range(count):
        for q in range(n - 1):
            for _ in range(folds):         # 1, 3, 5: an odd number of equal CNOTs is worth one
                qc.cx(q + 1, q)
            qc.rz(-0.4, q)
            for _ in range(folds):
                qc.cx(q + 1, q)
        qc.rx(-0.4, range(n))
    return qc

def run(qc, p):
    fault = Kraus([np.sqrt(1 - p if a + b == "II" else p / 15) * Pauli(a + b).to_matrix()
                    for a, b in product("IXYZ", repeat=2)])
    rho = DensityMatrix.from_label("0" * qc.num_qubits)
    for g in qc.data:
        places = [qc.find_bit(q).index for q in g.qubits]
        rho = rho.evolve(g.operation, places)
        if g.operation.name == "cx" and p > 0:
            rho = rho.evolve(fault, places)
    return rho.expectation_value(SparsePauliOp("IZII")).real

times = np.array([1, 3, 5])
ideal = run(steps(4, 5, 1), 0)
print("error   CNOT  measured  line    parabola  exponential   ideal")
for p in (0.002, 0.01, 0.03):
    y = np.array([run(steps(4, 5, k), p) for k in times])
    line, parabola = (np.polyval(np.polyfit(times, y, g), 0) for g in (1, 2))
    exp_ = np.exp(np.polyval(np.polyfit(times, np.log(y), 1), 0))
    print(f"{p:5.3f}    30   {y[0]:.4f}   {line:.4f}  {parabola:.4f}    {exp_:.4f}       {ideal:.4f}")
>>> uscita
error   CNOT  measured  line    parabola  exponential   ideal
0.002    30   0.2797   0.2922  0.2943    0.2944       0.2944
0.010    30   0.2275   0.2578  0.2870    0.2937       0.2944
0.030    30   0.1350   0.1533  0.2193    0.2882       0.2944
```

With good gates all the curves work. When the noise grows the estimate drifts away from the ideal value in any case, and the chosen curve weighs more than the data.

## Common mistakes {#errori}

::: errore Extrapolation without stating the curve
"The zero-noise value is $0.79$" is an incomplete statement. The same experiment gives $0.72$ with a line. The noise factors, the curve and the uncertainty must be declared.
:::

::: errore Mitigation confused with correction
Correction brings the **state** back on track during the computation. Mitigation adjusts a **mean** at the end, and with an algorithm that gives its answer in a single reading, such as Shor's, it is of little use.
:::

::: errore Values outside the interval
A mitigated estimate may give $\langle Z\rangle=1.07$. Quietly cutting it to $1$ introduces a systematic error: the number is reported with its uncertainty.
:::

## Exercises {#esercizi}

::: esercizio Extrapolation with two points [base]
With natural noise one measures $0.90$, with twice the noise $0.82$. What is the zero-noise estimate with a line? By how much does the variance grow?
>>> soluzione
**The estimate.** $w_1=\tfrac2{2-1}=2$, $w_2=\tfrac1{1-2}=-1$: $2\cdot0.90-0.82=0.98$.
---
**The variance.** $2^2+1^2=5$ times. The uncertainty grows by $\sqrt5\approx2.2$.
:::

::: esercizio Readout calibration [base]
Preparing $\ket0$ one reads $1$ in $2\%$ of cases, preparing $\ket1$ one reads $0$ in $5\%$. One measures $\langle Z\rangle_{\text{mis}}=0.30$. Derive the corrected value.
>>> soluzione
**The parameters.** $1-a-b=0.93$ and $b-a=0.03$.
---
**The inversion.** $\tfrac{0.30-0.03}{0.93}\approx0.290$: the correction can also lower the value.
:::

::: esercizio Cost for two hundred and two thousand gates [medio]
With $p=0.002$, compute the factor of probabilistic cancellation for $200$ and for $2000$ gates. How long would a one-minute experiment last?
>>> soluzione
**Two hundred gates.** $\left(\tfrac1{0.996}\right)^{400}\approx e^{1.60}\approx5$: five minutes.
---
**Two thousand.** $\left(\tfrac1{0.996}\right)^{4000}\approx e^{16.0}\approx9$ million: seventeen years.
:::

::: esercizio Intermediate noise factors [medio]
Folding a gate makes it count three times. Which fraction of the gates must be folded to have a noise $1.5$ times the natural one? And which weights do the factors $1$, $1.5$, $2$ have in the extrapolation with the parabola?
>>> soluzione
**The fraction.** $1+2f=1.5$ gives $f=\tfrac14$.
---
**The weights.** $w_1=\tfrac{1.5}{0.5}\cdot\tfrac21=6$, $w_2=\tfrac1{-0.5}\cdot\tfrac2{0.5}=-8$, $w_3=\tfrac1{-1}\cdot\tfrac{1.5}{-0.5}=3$. The sum is $1$.
---
**The price.** $36+64+9=109$, against $19$ with the factors $1,2,3$. Points that are too close make the estimate fragile.
:::

::: esercizio Properties of the weights [avanzato]
Show that the weights satisfy $\sum_iw_i=1$ and $\sum_iw_ix_i^r=0$ for $r=1,\dots,k-1$. What does it imply for a damped value such as $y(x)=y_0(1-ax+bx^2-\cdots)$?
>>> soluzione
**The identities.** The formula is exact for every polynomial of degree at most $k-1$, because the one through $k$ points is unique. Applied to $y(x)=1$ it gives $\sum_iw_i=1$; applied to $y(x)=x^r$ it gives $\sum_iw_ix_i^r=0^r=0$.
---
**The consequence.** The terms up to degree $k-1$ disappear, and an error of the order of $\lambda^k$ remains, with $\lambda$ expected faults. If $\lambda$ is small every extra point reduces it a lot; if $\lambda>1$ it can make it worse. $\square$
:::

## Did you get it? {#domande}

::: domanda Mitigation and correction
Which statement distinguishes mitigation from error correction?
( ) Mitigation works for circuits of any length. | Its cost grows exponentially with the expected faults.
( ) Mitigation uses more physical qubits for every qubit of the computation. | It is correction that does so.
(x) Mitigation adjusts the means and pays in runs. | The single readings stay noisy.
:::

::: domanda Effect of many runs
One extrapolates with a line and multiplies the runs by a hundred. What improves?
( ) Everything: with data at will the line reaches the true value. | The true curve differs from a line, and the gap remains.
(x) The uncertainty falls tenfold, the systematic error remains. | To reduce it a better curve or less noise is needed.
( ) Nothing: the noise of the gates is always the same. | The statistical fluctuations fall.
:::

::: domanda Choice of the technique
A circuit has on average seven faults per run. Which technique leads to a reliable result?
( ) Readout inversion alone. | It corrects the last step, and leaves the seven faults.
(x) Error-correcting codes, or a shorter circuit. | With $\lambda=7$ the factor is $e^{28}$: no reasonable number of runs is enough.
( ) Extrapolation with a curve of high degree. | The weights grow, and the signal is by now buried.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- Mitigation estimates an ideal mean value from many noisy circuits, without extra qubits.
- Extrapolation increases the noise and extends the curve to zero; large weights magnify the uncertainty.
- The cost grows as $e^{4\lambda}$, with $\lambda$ faults expected per run.
- Variational methods still await a useful case in which they surpass the best ordinary methods.
:::

**Before this lesson**: [Variational principle and VQE](unit:metodi-variazionali-vqe-e-qaoa-1); [Quantum channels](unit:matrici-densita-e-canali-3); [Performance metrics](unit:piattaforme-fisiche-4).

**After this lesson**: [Data encoding](unit:apprendimento-automatico-quantistico-1).

**Further reading**: K. Temme, S. Bravyi, J. M. Gambetta, “Error mitigation for short-depth quantum circuits”, *Physical Review Letters*, 2017; Y. Kim and others, “Evidence for the utility of quantum computing before fault tolerance”, *Nature*, 2023; Z. Cai and others, “Quantum error mitigation”, *Reviews of Modern Physics*, 2023; Y. Quek and others, “Exponentially tighter bounds on limitations of quantum error mitigation”, *Nature Physics*, 2024; J. Robledo-Moreno and others, “Chemistry beyond the scale of exact diagonalization on a quantum-centric supercomputer”, *Science Advances*, 2025.

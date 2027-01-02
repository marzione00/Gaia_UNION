---
unit: stima-di-fase-3
titolo: Precision of the estimate
sottotitolo: The readings gather around the true value, and a few extra qubits are enough to trust them
volume: Quantumbra, galaxy of quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Phase without a finite binary expansion
A gate has phase $\varphi=\tfrac13$. In base two it is $0.010101\dots$, without end. With three control qubits only eight values can be read: $0,\tfrac18,\tfrac28,\dots,\tfrac78$. None is $\tfrac13$. What comes out?
:::

In $69\%$ of cases $\tfrac38$, which is the nearest value, in $17\%$ $\tfrac28$, on the other side. In the remaining $14\%$ one of the other six comes out, even a distant one. Almost all interesting phases are of this kind: the energy of a molecule has no reason to be a fraction with denominator $2^t$.

We must therefore know how often the reading is good, and what to do to make it so almost always.

## The idea in words {#idea}

::: idea A note between two keys
A singer holds a note that lies between two keys of the piano. An electronic tuner, which knows only the keys, points to one of the two: usually the nearer, sometimes the other, rarely one that is far off. With an instrument that divides each key into eight parts, an error of a few parts is still within the right key.
:::

This is the remedy we shall use: we read more digits than needed, and then round. The error is still there, and ends up in the digits thrown away.

The analogy has two limits.

- The tuner improves by listening longer to the same note. Here each reading closes the account, and for another one we start again.
- Keys have a first and a last. Phases lie on a circle: $0$ and $\tfrac78$ are neighbours, and a phase of $0.99$ can give the reading $0$.

## The guided experiment {#esperimento}

In the laboratory the phase and the number of control qubits are chosen. The dashed line is the true phase, the columns are the probabilities of the readings.

::: previsione Least favourable phase
For which phase, with four control qubits, does the most likely reading have the lowest probability?
( ) A phase very close to a readable value.
(x) A phase exactly halfway between two readable values.
( ) The phase $\tfrac12$.
( ) It is the same for all phases.
>>> esito
Halfway the two nearby values share the probability equally, about $40.5\%$ each. Together they make $81\%$. The rest is scattered over all the other readings, which become rarer further away.
:::

::: laboratorio fase
{"vista":"picco","qubit":4,"fase":0.34}
---
Move the phase from $0.3125$ to $0.375$, that is from one place to the next, and follow the two highest columns. Then fix $\varphi=0.34$ and increase the qubits: do the distant columns disappear, or do they only get closer to the line? What happens with $\varphi=0.99$?
:::

By increasing the qubits the shape of the group of columns stays almost the same, counted in places. What shrinks is the width of a place, and with it the error on the phase.

## The formalism {#formalismo}

The controls arrive at the inverse transform in the state $\tfrac1{\sqrt N}\sum_je^{2\pi i\,j\varphi}\ket j$, with $N=2^t$. The amplitude of the reading $y$ is the average of $N$ hands, each advanced by $\varphi-\tfrac yN$ with respect to the previous one. We call $\delta=N\varphi-y$ the distance between the phase and the reading, measured in places.

::: lettura The probability of a reading
{"w":446,"h":200,"items":[{"t":"line","p":[20,170,432,170],"c":"muted","w":1.4},{"t":"rect","p":[27.5,169.0,17,1.0],"c":"force2","r":1.5,"parte":"r"},{"t":"text","p":[36.0,188],"s":"0","size":13,"c":"muted"},{"t":"rect","p":[52.9,168.7,17,1.3],"c":"force2","r":1.5,"parte":"r"},{"t":"text","p":[61.4,188],"s":"1","size":13,"c":"muted"},{"t":"rect","p":[78.3,168.1,17,1.9],"c":"force2","r":1.5,"parte":"r"},{"t":"text","p":[86.8,188],"s":"2","size":13,"c":"muted"},{"t":"rect","p":[103.7,166.5,17,3.5],"c":"force2","r":1.5,"parte":"r"},{"t":"text","p":[112.19999999999999,188],"s":"3","size":13,"c":"muted"},{"t":"rect","p":[129.1,160.3,17,9.7],"c":"force2","r":1.5,"parte":"r"},{"t":"text","p":[137.6,188],"s":"4","size":13,"c":"muted"},{"t":"rect","p":[154.5,68.8,17,101.2],"c":"force","r":1.5,"parte":"v"},{"t":"text","p":[163.0,188],"s":"5","size":13,"c":"muted"},{"t":"rect","p":[179.9,107.4,17,62.6],"c":"force","r":1.5,"parte":"v"},{"t":"text","p":[188.39999999999998,188],"s":"6","size":13,"c":"muted"},{"t":"rect","p":[205.3,161.7,17,8.3],"c":"force2","r":1.5,"parte":"r"},{"t":"text","p":[213.79999999999998,188],"s":"7","size":13,"c":"muted"},{"t":"rect","p":[230.7,166.8,17,3.2],"c":"force2","r":1.5,"parte":"r"},{"t":"text","p":[239.2,188],"s":"8","size":13,"c":"muted"},{"t":"rect","p":[256.1,168.2,17,1.8],"c":"force2","r":1.5,"parte":"r"},{"t":"text","p":[264.6,188],"s":"9","size":13,"c":"muted"},{"t":"rect","p":[281.5,168.8,17,1.2],"c":"force2","r":1.5,"parte":"r"},{"t":"text","p":[290.0,188],"s":"10","size":13,"c":"muted"},{"t":"rect","p":[306.9,169.0,17,1.0],"c":"force2","r":1.5,"parte":"r"},{"t":"text","p":[315.4,188],"s":"11","size":13,"c":"muted"},{"t":"rect","p":[332.3,169.2,17,0.8],"c":"force2","r":1.5,"parte":"r"},{"t":"text","p":[340.79999999999995,188],"s":"12","size":13,"c":"muted"},{"t":"rect","p":[357.7,169.2,17,0.8],"c":"force2","r":1.5,"parte":"r"},{"t":"text","p":[366.2,188],"s":"13","size":13,"c":"muted"},{"t":"rect","p":[383.1,169.2,17,0.8],"c":"force2","r":1.5,"parte":"r"},{"t":"text","p":[391.59999999999997,188],"s":"14","size":13,"c":"muted"},{"t":"rect","p":[408.5,169.2,17,0.8],"c":"force2","r":1.5,"parte":"r"},{"t":"text","p":[417.0,188],"s":"15","size":13,"c":"muted"},{"t":"line","p":[174.17600000000002,170,174.17600000000002,24],"c":"accent","w":2,"dash":true,"parte":"f"},{"t":"text","p":[182.17600000000002,30],"s":"the true phase: 16φ = 5.44","size":14.5,"c":"accent","a":"start","parte":"f"},{"t":"text","p":[150.0,82.75287745399515],"s":"51%","size":14.5,"c":"force","a":"end","parte":"v"},{"t":"text","p":[202.39999999999998,113.39887154020911],"s":"31%","size":14.5,"c":"force","a":"start","parte":"v"}]}
---
$$P(y)=\biggl(\frac{\sin\pi\delta}{N\sin(\pi\delta/N)}\biggr)^2,\qquad\parte{f}{\delta=N\varphi-y}$$

[f] $\delta$ : how many places separate the reading from the true phase
[v] $|\delta|\le1$ : the two neighbouring places: together at least $81\%$
[r] $|\delta|>1$ : the tails: they fall as $\tfrac1{\delta^2}$
:::

If the phase is a readable value, $\delta$ is zero for that reading and an integer for all the others: the first comes out with certainty, as in the [previous lesson](unit:stima-di-fase-2).

::: legge Probability of a correct reading
The readable value nearest to $\varphi$ comes out with probability at least $\tfrac4{\pi^2}\approx40.5\%$. One of the two that enclose $\varphi$ comes out with probability at least $\tfrac8{\pi^2}\approx81\%$.
:::

**A few extra qubits.** We want $m$ binary digits, that is an error smaller than $\tfrac1{2^m}$. With $t=m+e$ controls each place is $\tfrac1{2^t}$ wide, and one can be wrong by $2^e$ places while staying within the desired error. The tails fall fast enough for a few $e$ to suffice.

::: legge Number of controls for the wanted precision
To have $m$ digits with probability of error at most $\varepsilon$ it is enough to have

$$t=m+\Bigl\lceil\log_2\Bigl(2+\frac1{2\varepsilon}\Bigr)\Bigr\rceil$$

control qubits: three more for a risk of $10\%$, six for $1\%$, nine for one in a thousand.
:::

Each extra qubit, however, doubles the uses of the gate. There is a cheaper road: repeating a short estimation and taking the **median**. If each reading is good $81\%$ of the time, the median of many errs only when more than half are bad, and this quickly becomes very rare.

**With a single control.** Reading one digit at a time gives exactly the same probabilities, because the two versions of the circuit differ only in the moment of measurement.

::: approfondimento Apodisation windows
The tails arise from the edges: the sum over the hands starts and ends abruptly, like a note struck and cut off. Whoever analyses sounds knows the remedy: letting the volume rise and fall gently. Here it means preparing the controls in a state with larger amplitudes in the middle of the register and almost null at the edges, instead of all equal. Distant readings become very rare, at the price of a slightly wider peak. The most accurate cost estimates for chemistry use this variant.
:::

## The proofs {#dimostrazione}

**The formula.** The amplitude is $\tfrac1N\sum_{j=0}^{N-1}e^{2\pi i\,j\delta/N}$. It is a geometric sum, and equals $\tfrac1N\cdot\dfrac{e^{2\pi i\delta}-1}{e^{2\pi i\delta/N}-1}$. Since $|e^{i\alpha}-1|=2\bigl|\sin\tfrac\alpha2\bigr|$, the modulus is $\dfrac{|\sin\pi\delta|}{N|\sin(\pi\delta/N)|}$. $\square$

**The nearest value.** It has $|\delta|\le\tfrac12$. Using $\sin x\le x$ in the denominator the modulus is at least $\tfrac{\sin\pi\delta}{\pi\delta}$, which decreases as $|\delta|$ grows and for $\tfrac12$ equals $\tfrac2\pi$. The square is $\tfrac4{\pi^2}$. For the two values that enclose $\varphi$ the distances are $\delta$ and $1-\delta$: the sum of the squares is smallest when they are equal, and there it is $\tfrac8{\pi^2}$. $\square$

**The tails.** For $|\delta|\le\tfrac N2$ we have $\sin(\pi|\delta|/N)\ge\tfrac{2|\delta|}N$, and so $P(y)\le\tfrac1{4\delta^2}$. The readings more than $k$ places away have, on the two sides, $|\delta|>k,k+1,\dots$ Their total probability is at most

$$2\sum_{l=k}^\infty\frac1{4l^2}\le\frac12\int_{k-1}^\infty\frac{dl}{l^2}=\frac1{2(k-1)}.$$

With $k=2^e-1$ we get $\tfrac1{2(2^e-2)}\le\varepsilon$ when $2^e\ge2+\tfrac1{2\varepsilon}$. $\square$

## Worked examples {#esempi}

::: esempio Distribution of the readings for one third
$\varphi=\tfrac13$, $t=3$. Compute the probability of reading $3$ and that of reading $2$.

**The distances.** $8\varphi=\tfrac83\approx2.667$: $\delta=-\tfrac13$ for $3$, $\delta=\tfrac23$ for $2$. In both cases $\sin^2\pi\delta=\tfrac34$.

**The probabilities.** $\dfrac{0.75}{64\sin^27.5°}\approx0.688$ and $\dfrac{0.75}{64\sin^215°}\approx0.175$.

**The reading.** Together they make $86\%$, above the minimum of $81\%$, because the phase is closer to one of the two.
:::

::: esempio Ten digits with a risk of $1\%$
You want ten binary digits with a risk of $1\%$. How many controls and how many uses of the gate?

**The controls.** $2+\tfrac1{0.02}=52$, and $\log_252\approx5.7$: six more, $t=16$.

**The uses.** $2^{16}-1=65\,535$, against the $1023$ of an estimation with ten controls.

**Another road.** Eleven controls cost $2047$ uses. A reading falls in one of the two places around the phase at least $81\%$ of the time, and in that case the error is below $\tfrac1{2^{11}}$. The median of $15$ readings errs in at most $0.3\%$ of cases, with $15\cdot2047=30\,705$ uses: less than half, and on circuits $32$ times shorter.
:::

::: esempio Readings close to the full turn
$\varphi=0.98$ and $t=4$. Which readings come out most often? What arithmetic mean would they give?

**The places.** $16\varphi=15.68$: the neighbours are $15$ and $16$, that is $0$. The nearest is $0$.

**The deception.** Readings such as $0,0,15,0,15$ have mean $6$, that is a phase $0.375$, which is absurd.

**The remedy.** On a circle we add the hands: the direction of the sum of the $e^{2\pi iy/16}$ is the right estimate.
:::

```python Readings around the phase, extra qubits, median
from math import comb, pi, sin

def share(t, phase, y):
    N = 2**t
    d = (phase - y / N) % 1
    s = sin(pi * d)
    return 1.0 if abs(s) < 1e-12 else (sin(pi * d * N) / (N * s)) ** 2

def far(a, b):
    d = (a - b) % 1
    return min(d, 1 - d)

print("a third, three qubits:", " ".join(f"{share(3, 1 / 3, y):.3f}" for y in range(8)))

m = 4                                              # digits wanted
print("extra qubits, worst-case risk, bound")
for e in range(6):
    t, worst = m + e, 0
    for k in range(200):
        f = (5 + k / 200) / 2**m
        outside = sum(share(t, f, y) for y in range(2**t) if far(y / 2**t, f) >= 2**-m)
        worst = max(worst, outside)
    bound = f"{1 / (2 * (2**e - 2)):.3f}" if e > 1 else "  -"
    print(f"{e:6} {worst:.4f}   {bound}")

for n in (1, 5, 15, 25):
    fails = sum(comb(n, k) * 0.19**k * 0.81 ** (n - k) for k in range((n + 1) // 2, n + 1))
    print(f"median of {n:2} readings: errs in at most {100 * fails:.3f}%")
>>> uscita
a third, three qubits: 0.016 0.032 0.175 0.688 0.047 0.019 0.013 0.012
extra qubits, worst-case risk, bound
     0 0.1868     -
     1 0.0981     -
     2 0.0497   0.250
     3 0.0249   0.083
     4 0.0124   0.036
     5 0.0062   0.017
median of  1 readings: errs in at most 19.000%
median of  5 readings: errs in at most 5.053%
median of 15 readings: errs in at most 0.303%
median of 25 readings: errs in at most 0.022%
```

The true risk is about three times smaller than the bound. Adding a qubit halves it and doubles the gates; adding readings reduces it much faster.

## Common mistakes {#errori}

::: errore Reliance on a single reading
One reading in five can fall outside the two neighbouring places, and sometimes very far. Extra qubits are needed, or more readings.
:::

::: errore Arithmetic mean of the readings
A single distant reading moves the average a lot, and near zero the average loses all meaning. The median, or the sum of the hands, holds.
:::

::: errore Extra digits believed reliable
The added qubits serve to protect the first $m$ digits. The last $e$ are those in which the error accumulates, and must be thrown away.
:::

## Exercises {#esercizi}

::: esercizio Most probable reading [base]
$\varphi=0.3$ and $t=4$. Which reading is the most likely? How far is it from the true phase?
>>> soluzione
**The place.** $16\cdot0.3=4.8$: the reading $5$.
---
**The distance.** $\tfrac5{16}=0.3125$: the error is $0.0125$, a fifth of a place.
:::

::: esercizio Controls for eight reliable digits [base]
How many control qubits are needed for eight digits with a risk of $5\%$? And with a risk of one in a thousand?
>>> soluzione
**Five per cent.** $2+\tfrac1{0.1}=12$, $\log_212\approx3.6$: four more, $t=12$.
---
**One in a thousand.** $2+500=502$, $\log_2502\approx8.97$: nine more, $t=17$.
:::

::: esercizio Probability for a midway phase [medio]
For large $t$ and a phase exactly halfway between two places, compute the probability of the two places at distance $\tfrac32$ and that of the two at distance $\tfrac52$. How much is left out?
>>> soluzione
**The formula.** For large $N$ $P=\bigl(\tfrac{\sin\pi\delta}{\pi\delta}\bigr)^2$, and halfway $\sin^2\pi\delta=1$: $P=\tfrac1{\pi^2\delta^2}$.
---
**The values.** Distance $\tfrac12$: $40.5\%$ each. Distance $\tfrac32$: $\tfrac4{9\pi^2}\approx4.5\%$. Distance $\tfrac52$: $\tfrac4{25\pi^2}\approx1.6\%$.
---
**The rest.** $81.1+9.0+3.2=93.3$: $6.7\%$ is left out. The tails fall, and slowly.
:::

::: esercizio Resolution of two close levels [medio]
Two phases differ by $0.003$ turns. How many controls are needed for them to be at least four places apart? How many times does the gate act?
>>> soluzione
**The places.** $0.003\cdot2^t\ge4$ requires $2^t\ge1333$: $t=11$, with $2048$ places, and distance $6.1$.
---
**The uses.** $2047$. It is of the order of $\tfrac1{0.003}\approx333$, multiplied by the safety desired.
:::

::: esercizio Reliability of the median [avanzato]
Each reading is good with probability $p>\tfrac12$. Prove that the median of $n$ readings, $n$ odd, is good if more than half are, and that the probability of the contrary is at most $\bigl(4p(1-p)\bigr)^{n/2}$.
>>> soluzione
**The median.** The good readings lie in an interval around the phase. If they are more than half, to the left of the interval there are fewer than half, and so to the right: the middle one falls inside.
---
**A bad sequence.** A sequence with $k\ge\tfrac n2$ bad readings has probability $(1-p)^kp^{n-k}\le\bigl(p(1-p)\bigr)^{n/2}$, because $1-p<p$ and increasing $k$ makes it fall.
---
**The total.** The sequences are at most $2^n$: the sum is at most $2^n\bigl(p(1-p)\bigr)^{n/2}=\bigl(4p(1-p)\bigr)^{n/2}$. With $p=0.81$ each pair of readings multiplies the risk by $0.62$. $\square$
:::

## Did you get it? {#domande}

::: domanda Origin of the uncertainty of the reading
The gate is perfect and the phase is $\tfrac13$. Where does the uncertainty of the reading come from?
( ) From the rounding errors of the machine. | The machine is perfect, and nobody rounds.
(x) From the fact that the state of the controls lies between two readable configurations. | The inverse transform takes it to a superposition of nearby readings.
( ) From the target, which changes during the computation. | The eigenstate stays identical.
:::

::: domanda Function of the guard qubits
You want ten digits and use fourteen controls. What do you do with the last four?
( ) I keep them: they give greater precision. | They are the digits in which the error falls.
( ) I use them to correct the first ones with a code. | No code: rounding is enough.
(x) I throw them away after rounding. | They served to absorb the readings close to the right one.
:::

::: domanda Invariance of the success probability
You go from $t$ to $t+1$ controls. How does the probability of falling in one of the two places that enclose the phase change?
(x) It stays between $81\%$ and $100\%$, and the places are half as wide. | The precision doubles, the safety does not.
( ) It doubles. | A probability already above $81\%$ cannot double.
( ) It is halved, because the possible readings are twice as many. | The readings gather around the phase anyway.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- If the phase has infinitely many digits, the readings gather around the true value: at least $40.5\%$ on the nearest place, $81\%$ on the two neighbours.
- The tails fall as $\tfrac1{\delta^2}$.
- With $\lceil\log_2(2+\tfrac1{2\varepsilon})\rceil$ more controls the risk falls to $\varepsilon$.
- The median of several short readings costs less than one long reading.
:::

**Before this lesson**: [The phase estimation algorithm](unit:stima-di-fase-2); [Periods, shifts, addition](unit:trasformata-di-fourier-quantistica-4).

**After this lesson**: [Energy spectra and quantum counting](unit:stima-di-fase-4).

**Further reading**: M. A. Nielsen, I. L. Chuang, *Quantum Computation and Quantum Information*, section 5.2.1; R. Cleve, A. Ekert, C. Macchiavello, M. Mosca, “Quantum algorithms revisited”, 1998; R. Babbush and others, “Encoding electronic spectra in quantum circuits with linear T complexity”, 2018.

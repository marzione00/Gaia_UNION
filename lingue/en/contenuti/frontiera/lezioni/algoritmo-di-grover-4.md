---
unit: algoritmo-di-grover-4
titolo: Optimality and break-even point
sottotitolo: The limit nobody can cross, and the balance between fewer questions and slower gates
volume: Quantumbra, galaxy of quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Search for a $128$-bit key
A message is encrypted with a key of $128$ bits. Trying them all takes on average $2^{127}$ attempts. Grover's search asks for $\tfrac\pi4\cdot2^{64}$: a number with nineteen fewer zeros. Must all ciphers be changed?
:::

The count of the questions is right and the conclusion is hasty. The steps must be run **one after the other**, each contains the whole cipher written twice, and a quantum gate protected from errors is millions of times slower than a transistor. At a million steps per second about $460\,000$ years would be needed.

This lesson answers three questions: can one do better than $\sqrt N$? What happens when many machines are used together? When does the gain pay for the slowness?

## The idea in words {#idea}

::: idea The mountain shortcut
To go from one village to another there is a long motorway and a much shorter path. On the path one walks. If the villages are near the car wins, and if they are very far apart the walker wins, because the path grows much less. In between there is a break-even distance. The useful question is: how long does one walk, at that distance?
:::

If at the break-even point one walks for an hour, the path is precious. If one walks for a hundred years, it exists only on paper.

The analogy has two limits.

- A thousand cars carry a thousand people in the same time. A thousand quantum machines sharing a search speed it up only $32$ times.
- There is one motorway. Ordinary machines also improve with cleverer programs, which shorten their road.

## The guided experiment {#esperimento}

The laboratory compares the durations of the two machines as the cases grow. The sliders are the speeds, in questions per second, on a scale where each notch multiplies by ten.

::: previsione Break-even with a slower machine
The quantum machine slows down ten times. By how much does the number of cases beyond which it pays shift? And the duration of the computation at that point?
( ) Ten times more cases, same duration.
( ) Ten times more cases, duration ten times longer.
(x) A hundred times more cases, duration a hundred times longer.
( ) Three times more cases, because the root counts.
>>> esito
Break-even happens when $\sqrt N$ is proportional to the ratio of the speeds, so $N$ grows as the square of that ratio. The ordinary machine has stayed the same, and with a hundred times the cases it takes a hundred times the time.
:::

::: laboratorio ricerca
{"vista":"conviene","classiche":9,"quantistiche":4}
---
Find a pair of speeds with break-even under an hour, and one with break-even beyond a thousand years. Then set the ordinary machine to $10^{14}$ questions per second, like a large computing centre: how fast must the quantum one be for break-even to stay under a year?
:::

The two lines always meet, because one has twice the slope of the other. The position of the meeting point decides whether quantum search is a tool or a curiosity.

## The formalism {#formalismo}

::: legge Bound of Bennett, Bernstein, Brassard and Vazirani
A quantum method that decides whether a box on $N$ cases has a solution, erring at most once in three, asks at least $\tfrac{\sqrt N}6$ questions. No algorithm can therefore improve unstructured search by more than a constant factor.
:::

Christof Zalka then proved that Grover's $\tfrac\pi4\sqrt N$ steps are the exact minimum for an almost certain answer. The result closes a road: trying all the solutions of an NP-complete problem takes exponential time for the quantum machine too, $2^{n/2}$ in place of $2^n$.

**Amplifying any circuit.** The flip about the mean starts from the uniform state because nothing is known. If we know a circuit $A$ that finds a solution with probability $p$, we can start from that, and put $A$ and $A^\dagger$ in place of the $H$. All the reasoning of the [plane](unit:algoritmo-di-grover-2) stays valid, with $\sin^2\theta=p$.

::: legge Amplitude amplification
A circuit that succeeds with probability $p$ must be repeated $\tfrac1p$ times on average. By amplifying it about $\tfrac\pi{4\sqrt p}$ steps are enough, each with one use of $A$ and one of $A^\dagger$.
:::

This is how the search enters serious algorithms: first a good ordinary method, which uses the structure of the problem and raises $p$, then amplification on the little that is left to guess.

::: lettura When the two durations break even
{"w":440,"h":238,"items":[{"t":"line","p":[48.0,186.0,426.2,186.0],"c":"muted","w":1.4},{"t":"line","p":[48.0,186.0,48.0,26.9],"c":"muted","w":1.4},{"t":"line","p":[99.2,186.0,420.0,32.8],"c":"force2","w":3.2,"parte":"o"},{"t":"line","p":[48.0,171.9,420.0,83.1],"c":"force","w":3.2,"parte":"q"},{"t":"line","p":[209.2,186.0,209.2,133.5],"c":"muted","w":1.2,"dash":true},{"t":"circle","p":[209.2,133.5,6],"c":"accent","parte":"p"},{"t":"text","p":[314.6,45.4],"s":"ordinary","size":15,"c":"force2","a":"end","parte":"o"},{"t":"text","p":[420.0,123.8],"s":"quantum","size":15,"c":"force","a":"end","parte":"q"},{"t":"text","p":[217.2,162.3],"s":"break-even","size":15,"c":"accent","a":"start","parte":"p"},{"t":"text","p":[234.0,226],"s":"possible cases N","size":14,"c":"muted"},{"t":"text","p":[16,18],"s":"duration","size":14,"c":"muted","a":"start"},{"t":"line","p":[48.0,182.0,48.0,190.0],"c":"muted","w":1.4},{"t":"text","p":[48.0,206.0],"s":"1","size":13.5,"c":"muted"},{"t":"line","p":[203.0,182.0,203.0,190.0],"c":"muted","w":1.4},{"t":"text","p":[203.0,206.0],"s":"10¹⁰","size":13.5,"c":"muted"},{"t":"line","p":[358.0,182.0,358.0,190.0],"c":"muted","w":1.4},{"t":"text","p":[358.0,206.0],"s":"10²⁰","size":13.5,"c":"muted"}]}
---
$$\underbrace{\parte{o}{\frac N{2v}}}_{\text{ordinary}}=\underbrace{\parte{q}{\frac{\pi\sqrt N}{4w}}}_{\text{quantum}}\quad\Longrightarrow\quad\parte{p}{N^*=\Bigl(\frac{\pi v}{2w}\Bigr)^2}$$

[o] $\tfrac N{2v}$ : half of the cases, at $v$ questions per second
[q] $\tfrac{\pi\sqrt N}{4w}$ : Grover's steps, at $w$ questions per second
[p] $N^*$ : break-even: it grows as the **square** of the ratio of the speeds
:::

**Many machines together.** With $p$ ordinary machines the cases are divided into $p$ parts and we finish $p$ times earlier. With $p$ quantum machines each part has $\tfrac Np$ cases and needs $\tfrac\pi4\sqrt{\tfrac Np}$ steps: we finish $\sqrt p$ times earlier. This too is the best possible.

::: approfondimento Parallel attacks on ciphers
Keys are attacked with many machines in parallel and with a deadline, and this is exactly the situation in which quantum search yields least. NIST, the American institute that sets the standards, believes that for a $128$-bit key the advantage will be small or nil, and that those keys will stay secure for a long time. Whoever wants a margin moves to $256$ bits, at minimal expense. Public-key ciphers such as RSA are in a different condition, because there is a structure to exploit: it is the subject of the [station on Shor](unit:algoritmo-di-shor-1).
:::

## The proofs {#dimostrazione}

**The lower limit.** We run the method with the empty box, $f=0$, and call $q_t(x)$ the probability that question number $t$ concerns case $x$. Adding over all the $x$ and over the $T$ questions we get $T$. So there is a case $x$ that is questioned little:

$$\sum_{t=1}^Tq_t(x)\le\frac TN.$$

We put the solution right there. Changing the answer to question $t$ moves the state by a length of at most $2\sqrt{q_t(x)}$, because it changes the sign only of the part that questions $x$. The gates that follow preserve distances, so the shifts at most add up:

$$\text{distance}\le2\sum_t\sqrt{q_t(x)}\le2\sqrt T\,\sqrt{\sum_tq_t(x)}\le\frac{2T}{\sqrt N}.$$

In the second step we used that the average of the squares exceeds the square of the average. Two states at distance $d$ give, for any measurement, probabilities that differ by at most $d$. The method must say “yes” at least $\tfrac23$ of the time in one case and at most $\tfrac13$ in the other: $\tfrac{2T}{\sqrt N}\ge\tfrac13$, that is $T\ge\tfrac{\sqrt N}6$. $\square$

**Amplification.** Let $\ket a=A\ket{0\cdots0}=\sin\theta\ket B+\cos\theta\ket C$, where $\ket B$ collects the good parts. The circuit $A\bigl(2\ket{0\cdots0}\bra{0\cdots0}-I\bigr)A^\dagger$ equals $2\ket a\bra a-I$, the reflection about $\ket a$. With the box that changes the sign of $\ket B$ we have the same two reflections as before, and hence a rotation by $2\theta$. $\square$

## Worked examples {#esempi}

::: esempio Amplification of a rarely successful circuit
$p=0.01$. How many times is $A$ used, by repeating or by amplifying?

**Repeating.** $100$ times on average.

**Amplifying.** $\sin\theta=0.1$, $\theta\approx5.74°$: $\tfrac{90°}{11.48°}-\tfrac12\approx7.3$, so $7$ steps. Counting the preparation, $A$ and $A^\dagger$ are used $15$ times.

**The probability.** $\sin^2(15\cdot5.74°)\approx0.995$. Almost seven times less work.
:::

::: esempio Parallel attack on a key
A $128$-bit key, steps at a million per second. How long do a million quantum machines take?

**One alone.** $\tfrac\pi4\cdot2^{64}\approx1.45\cdot10^{19}$ steps, that is $1.45\cdot10^{13}$ seconds: about $460\,000$ years.

**A million.** The gain is $\sqrt{10^6}=1000$: about $460$ years.

**The reading.** To get down to one year $460\,000^2\approx2.1\cdot10^{11}$ machines would be needed. And a million steps per second is already very generous: each step contains thousands of Toffoli gates in a row.
:::

::: esempio Computation of the break-even point
A computing centre asks $v=10^{12}$ questions per second, a quantum machine $w=10^4$. When does the second pay?

**Break-even.** $N^*=\bigl(\tfrac\pi2\cdot10^8\bigr)^2\approx2.47\cdot10^{16}$, about $2^{54}$ cases.

**The duration.** $\tfrac{N^*}{2v}\approx12\,300$ seconds, three and a half hours.

**The reading.** With these speeds there is a useful zone, above $2^{54}$ cases. If the box requires $10^8$ gates in a row and the machine runs $10^5$ per second, $w$ falls to $10^{-3}$ and break-even goes to billions of years.
:::

```python Break-even, parallel machines and amplification
from math import asin, log2, pi, sin, sqrt

YEAR = 365.25 * 86400

def break_even(v, w):
    """Cases and seconds beyond which the quantum machine wins."""
    N = (pi * v / (2 * w)) ** 2
    return N, N / (2 * v)

for v, w in ((1e9, 1e6), (1e12, 1e4), (1e12, 1e2), (1e14, 1e2)):
    N, s = break_even(v, w)
    print(f"v = {v:.0e}  w = {w:.0e}   break-even 2^{log2(N):4.1f}   {s:9.3g} s = {s / YEAR:.2g} years")

for p in (1, 1e3, 1e6, 1e9):
    years = pi / 4 * sqrt(2**128 / p) / 1e6 / YEAR
    print(f"{p:8.0e} quantum machines: {years:10.3g} years")

for p in (0.25, 0.04, 0.01, 1e-4, 1e-6):
    t = asin(sqrt(p))
    k = round(pi / (4 * t) - 0.5)
    print(f"p = {p:<7g} repeat {1 / p:9.0f}   amplify {2 * k + 1:5}   success {sin((2 * k + 1) * t) ** 2:.4f}")
>>> uscita
v = 1e+09  w = 1e+06   break-even 2^21.2     0.00123 s = 3.9e-11 years
v = 1e+12  w = 1e+04   break-even 2^54.5    1.23e+04 s = 0.00039 years
v = 1e+12  w = 1e+02   break-even 2^67.7    1.23e+08 s = 3.9 years
v = 1e+14  w = 1e+02   break-even 2^81.0    1.23e+10 s = 3.9e+02 years
   1e+00 quantum machines:   4.59e+05 years
   1e+03 quantum machines:   1.45e+04 years
   1e+06 quantum machines:        459 years
   1e+09 quantum machines:       14.5 years
p = 0.25    repeat         4   amplify     3   success 1.0000
p = 0.04    repeat        25   amplify     7   success 0.9742
p = 0.01    repeat       100   amplify    15   success 0.9953
p = 0.0001  repeat     10000   amplify   157   success 1.0000
p = 1e-06   repeat   1000000   amplify  1571   success 1.0000
```

The first table says when it pays, the second why the attack on keys yields little, the third how much is gained starting from a circuit that succeeds now and then.

## Common mistakes {#errori}

::: errore Reduction of security misunderstood
The number of bits is halved in the count of the questions. The real time depends on the depth of the circuit, on the speed of the gates and on how many machines can be used together, and all three are against quantum search.
:::

::: errore Comparison with exhaustive search alone
The real rival is the best ordinary program. If that tries $2^{0.4n}$ cases instead of $2^n$, Grover's search over all the cases, with $2^{0.5n}$, comes second.
:::

::: errore Gain expected from parallelism
Each extra machine yields less than the previous one. With $p$ machines the total work grows by $\sqrt p$, and at some point it is better to use ordinary ones, which divide the work without losses.
:::

## Exercises {#esercizi}

::: esercizio Amplification with $4\%$ success [base]
A circuit succeeds with $p=0.04$. How many amplification steps are needed, and how many times is $A$ used?
>>> soluzione
**The angle.** $\sin\theta=0.2$, $\theta\approx11.54°$. $\tfrac{90°}{23.07°}-\tfrac12\approx3.4$: three steps.
---
**The count.** $2\cdot3+1=7$ uses of $A$ or $A^\dagger$, with probability $\sin^2(7\cdot11.54°)\approx0.97$. Repeating would take $25$ on average.
:::

::: esercizio Shift of the break-even point [base]
With $v=10^9$ and $w=10^3$ compute $N^*$ and the duration. What changes if the ordinary machine becomes a hundred times faster?
>>> soluzione
**Break-even.** $N^*=\bigl(\tfrac\pi2\cdot10^6\bigr)^2\approx2.467\cdot10^{12}$, duration $\tfrac{2.467\cdot10^{12}}{2\cdot10^9}\approx1234$ seconds: twenty minutes.
---
**A hundred times faster.** $N^*$ grows by $10^4$, the duration by $10^4/10^2=100$: about $34$ hours.
:::

::: esercizio Search within one day [medio]
You want to find a solution among $2^{60}$ cases in one day, with quantum machines that do $10^4$ steps per second. How many are needed?
>>> soluzione
**The possible steps.** In one day $8.64\cdot10^8$.
---
**The steps required by one alone.** $\tfrac\pi4\cdot2^{30}\approx8.43\cdot10^8$: a single machine just makes it, in a little over $23$ hours.
---
**In one hour.** We must go $23.43$ times faster, and $23.43^2\approx549$ machines are needed. The deadline is paid for squared.
:::

::: esercizio Combination with a classical analysis [medio]
A problem has $2^{80}$ cases. An ordinary analysis, which lasts an hour, leaves $2^{50}$. How long does the quantum search last after the analysis, at $10^4$ steps per second? And without it?
>>> soluzione
**After the analysis.** $\tfrac\pi4\cdot2^{25}\approx2.64\cdot10^7$ steps: $2640$ seconds, three quarters of an hour.
---
**Without.** $\tfrac\pi4\cdot2^{40}\approx8.64\cdot10^{11}$ steps: $8.64\cdot10^7$ seconds, almost three years.
---
**The reading.** An hour of mathematics is worth more than a thousand days of machine. The structure is used first, the search afterwards.
:::

::: esercizio Distance between states and probabilities [avanzato]
Prove that two states of length $1$ at distance $d$ give, for any set of outcomes of a measurement in the starting basis, total probabilities that differ by at most $2d$. (The limit used in the proof, $d$, is finer and is obtained in a similar way.)
>>> soluzione
**A part of the state.** Let $S$ be the set of outcomes, and $\ket{\psi_S}$, $\ket{\varphi_S}$ the parts of the two states with the configurations in $S$. The probabilities are the squares of their lengths, $\ell^2$ and $\lambda^2$.
---
**The lengths.** Two vectors at distance $d$ have lengths that differ by at most $d$, and the parts in $S$ are at least as close as the whole states: $|\ell-\lambda|\le d$.
---
**The probabilities.** $|\ell^2-\lambda^2|=|\ell-\lambda|(\ell+\lambda)\le2d$, because each part has length at most $1$. With this limit the proof would give $T\ge\tfrac{\sqrt N}{12}$. $\square$
:::

## Did you get it? {#domande}

::: domanda Meaning of the lower bound
Someone announces a quantum algorithm that searches among $N$ cases, without any structure, in $\log N$ questions. What can you say?
( ) That a bigger machine will be needed to verify it. | The limit holds for every quantum machine.
( ) That it is plausible, because Simon obtains a similar result. | Simon exploits a very strong promise.
(x) That it is wrong, or secretly uses a structure. | Without structure at least $\tfrac{\sqrt N}6$ questions are needed.
:::

::: domanda Duration with a hundred machines
A quantum search lasts $100$ days on one machine. How long does it last divided among $100$ equal machines?
( ) One day. | This holds for ordinary search.
(x) Ten days. | The cases are divided by $100$, the steps by $\sqrt{100}$.
( ) A hundred days: the steps go in a row. | Each machine has fewer cases, and hence fewer steps.
:::

::: domanda Settings favourable to quantum search
In which situation does Grover's search have the best chance of being useful?
( ) When the cases are a few thousand. | An ordinary machine finishes in an instant.
(x) When checking a case is short, the cases are very many and no ordinary method reduces them. | In this way the box costs little and the gain weighs.
( ) When checking a case takes hours of computation. | Each step would last much longer, and they must be run in a row.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- Without structure at least of the order of $\sqrt N$ questions are needed: Grover is optimal.
- A circuit that succeeds with probability $p$ is amplified in about $\tfrac\pi{4\sqrt p}$ steps.
- Break-even grows as the square of the ratio of the speeds, and $p$ machines yield $\sqrt p$.
- First the structure of the problem is used, then we search over what is left.
:::

**Before this lesson**: [Construction of the oracle](unit:algoritmo-di-grover-3); [The Gottesman-Knill theorem and the cost of T](unit:universalita-e-compilazione-4).

**After this lesson**: [Periodicity and the Fourier transform](unit:trasformata-di-fourier-quantistica-1), where structure returns to the centre; [Security levels and cost of the attacks](unit:standard-e-migrazione-post-quantum-2), for the cost of an attack with a deadline.

**Further reading**: C. H. Bennett, E. Bernstein, G. Brassard, U. Vazirani, “Strengths and weaknesses of quantum computing”, 1997; C. Zalka, “Grover's quantum searching algorithm is optimal”, 1999; G. Brassard, P. Høyer, M. Mosca, A. Tapp, “Quantum amplitude amplification and estimation”, 2002; R. Babbush and others, “Focus beyond quadratic speedups for error-corrected quantum advantage”, 2021.

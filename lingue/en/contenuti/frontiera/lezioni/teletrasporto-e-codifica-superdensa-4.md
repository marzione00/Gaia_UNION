---
unit: teletrasporto-e-codifica-superdensa-4
titolo: Entanglement swapping and repeaters
sottotitolo: Two qubits that have never met become a pair, and a line of a thousand kilometres becomes possible
volume: Quantumbra, galaxy of quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Losses in a fibre of a thousand kilometres
A good optical fibre loses one photon in two every fifteen kilometres. After a hundred kilometres one in a hundred arrives, after a thousand one in a hundred billion billion. A source that tried without pause, waiting for the answer each time, would deliver its first pair in sixteen billion years, more than the age of the universe. Ordinary networks have the same fibre and work. Where is the difference?
:::

Every eighty kilometres an ordinary network has an **amplifier**, which reads the tired signal and makes many fresh copies of it. On a quantum state that device is [forbidden](unit:misura-e-regola-di-born-4): copying is the one thing that cannot be done. A repeater of another nature is needed, one that lengthens the bond without touching what will pass through it.

## The idea in words {#idea}

::: idea Eight dice on the table
One must obtain eight sixes. One player throws all eight dice every time, and waits for them to come up together: on average he needs $1\,680\,000$ throws. A second player leaves on the table the dice that already show a six and rethrows only the others. He finishes in about fifteen throws.
:::

A photon that must cross eight stretches in a row is the first player. Dividing the line into eight stretches, with a **memory** at each station that keeps the successes, is the second. At the end the eight short bonds are joined into a long one.

The analogy has two limits.

- A die on the table stays a six for ever. A qubit in a memory [deteriorates](unit:matrici-densita-e-canali-4), and has a time within which it must be used.
- Eight sixes are just counted. Eight pairs must be **joined**, and at each joining their defects add up.

## The guided experiment {#esperimento}

At the top the line between Ada and Bruno, with its stations. Below, the mean wait for a pair as the distance varies: the vertical scale goes in jumps of thousands of times. The grey curve is a single stretch.

::: previsione Thousand kilometres in eight stretches
With a single stretch $5\cdot10^{17}$ seconds are needed for a pair. The same fibre is divided into eight equal stretches, with perfect memories. How long does one wait, on average?
( ) One eighth: two billion years.
( ) About a year.
( ) About an hour.
(x) About half a second.
>>> esito
Half a second, a billion billion times less. The fibre is the same and so are the photons: what has changed is the way of counting the failures. Before, a single photon had to get past eight obstacles in a row, now each obstacle is passed on its own.
:::

::: laboratorio trasporto
{"vista":"catena","km":1000,"tratti":8,"F":0.98,"scelte":[{"nome":"Milan – Naples, 750 km","km":750},{"nome":"a thousand kilometres","km":1000},{"nome":"between two cities, 200 km","km":200}]}
---
Over a thousand kilometres start from one stretch and double: when does the wait fall below one second? And the final fidelity? Look for a number of stretches that keeps both things together, first with fidelity $0.98$ per stretch, then with $0.995$.
:::

With $32$ stretches the pair arrives in two thousandths of a second, and its fidelity has fallen to $0.57$: almost useless. Speed is bought with quality.

## The formalism {#formalismo}

**Joining two bonds.** Ada holds qubit $3$, tied to qubit $2$ of an intermediate station. The station also owns qubit $1$, tied to Bruno's $0$. If the station [teleports](unit:teletrasporto-e-codifica-superdensa-2) its qubit $2$ to Bruno, using the pair $1,0$, it also transfers the bond with Ada.

::: legge Entanglement swapping
Two Bell pairs $\ket{\Phi^+}_{32}\ket{\Phi^+}_{10}$, with a Bell measurement on qubits $2$ and $1$, leave qubits $3$ and $0$ in a Bell state. The two digits read tell which one. After the correction $Z^{m_2}X^{m_1}$ on qubit $0$ the state is $\ket{\Phi^+}_{30}$.
:::

::: lettura Two short bonds, one long
{"w":436,"h":198,"items":[{"t":"poly","pts":[[50.0,52.0],[52.5,55.5],[55.0,57.0],[57.5,55.5],[60.0,52.0],[62.5,48.5],[65.0,47.0],[67.5,48.5],[70.0,52.0],[72.5,55.5],[75.0,57.0],[77.5,55.5],[80.0,52.0],[82.5,48.5],[85.0,47.0],[87.5,48.5],[90.0,52.0],[92.5,55.5],[95.0,57.0],[97.5,55.5],[100.0,52.0],[102.5,48.5],[105.0,47.0],[107.5,48.5],[110.0,52.0],[112.5,55.5],[115.0,57.0],[117.5,55.5],[120.0,52.0],[122.5,48.5],[125.0,47.0],[127.5,48.5],[130.0,52.0],[132.5,55.5],[135.0,57.0],[137.5,55.5],[140.0,52.0],[142.5,48.5],[145.0,47.0],[147.5,48.5],[150.0,52.0],[152.5,55.5],[155.0,57.0],[157.5,55.5],[160.0,52.0],[162.5,48.5],[165.0,47.0],[167.5,48.5],[170.0,52.0],[172.5,55.5],[175.0,57.0],[177.5,55.5],[180.0,52.0],[182.5,48.5],[185.0,47.0],[187.5,48.5],[190.0,52.0]],"c":"force","w":2,"parte":"a"},{"t":"poly","pts":[[246.0,52.0],[248.5,55.5],[251.0,57.0],[253.5,55.5],[256.0,52.0],[258.5,48.5],[261.0,47.0],[263.5,48.5],[266.0,52.0],[268.5,55.5],[271.0,57.0],[273.5,55.5],[276.0,52.0],[278.5,48.5],[281.0,47.0],[283.5,48.5],[286.0,52.0],[288.5,55.5],[291.0,57.0],[293.5,55.5],[296.0,52.0],[298.5,48.5],[301.0,47.0],[303.5,48.5],[306.0,52.0],[308.5,55.5],[311.0,57.0],[313.5,55.5],[316.0,52.0],[318.5,48.5],[321.0,47.0],[323.5,48.5],[326.0,52.0],[328.5,55.5],[331.0,57.0],[333.5,55.5],[336.0,52.0],[338.5,48.5],[341.0,47.0],[343.5,48.5],[346.0,52.0],[348.5,55.5],[351.0,57.0],[353.5,55.5],[356.0,52.0],[358.5,48.5],[361.0,47.0],[363.5,48.5],[366.0,52.0],[368.5,55.5],[371.0,57.0],[373.5,55.5],[376.0,52.0],[378.5,48.5],[381.0,47.0],[383.5,48.5],[386.0,52.0]],"c":"force","w":2,"parte":"a"},{"t":"rect","p":[184,28,68,48],"c":"accent","r":6,"vuoto":true,"parte":"m"},{"t":"text","p":[218,20],"s":"Bell measurement","size":14.5,"c":"accent","parte":"m"},{"t":"circle","p":[40,52,9],"c":"force","parte":"a"},{"t":"circle","p":[200,52,9],"c":"force","parte":"a"},{"t":"circle","p":[236,52,9],"c":"force","parte":"a"},{"t":"circle","p":[396,52,9],"c":"force","parte":"a"},{"t":"poly","pts":[[50.0,150.0],[52.5,153.5],[54.9,155.0],[57.4,153.5],[59.9,150.0],[62.4,146.5],[64.8,145.0],[67.3,146.5],[69.8,150.0],[72.2,153.5],[74.7,155.0],[77.2,153.5],[79.6,150.0],[82.1,146.5],[84.6,145.0],[87.1,146.5],[89.5,150.0],[92.0,153.5],[94.5,155.0],[96.9,153.5],[99.4,150.0],[101.9,146.5],[104.4,145.0],[106.8,146.5],[109.3,150.0],[111.8,153.5],[114.2,155.0],[116.7,153.5],[119.2,150.0],[121.6,146.5],[124.1,145.0],[126.6,146.5],[129.1,150.0],[131.5,153.5],[134.0,155.0],[136.5,153.5],[138.9,150.0],[141.4,146.5],[143.9,145.0],[146.4,146.5],[148.8,150.0],[151.3,153.5],[153.8,155.0],[156.2,153.5],[158.7,150.0],[161.2,146.5],[163.6,145.0],[166.1,146.5],[168.6,150.0],[171.1,153.5],[173.5,155.0],[176.0,153.5],[178.5,150.0],[180.9,146.5],[183.4,145.0],[185.9,146.5],[188.4,150.0],[190.8,153.5],[193.3,155.0],[195.8,153.5],[198.2,150.0],[200.7,146.5],[203.2,145.0],[205.6,146.5],[208.1,150.0],[210.6,153.5],[213.1,155.0],[215.5,153.5],[218.0,150.0],[220.5,146.5],[222.9,145.0],[225.4,146.5],[227.9,150.0],[230.4,153.5],[232.8,155.0],[235.3,153.5],[237.8,150.0],[240.2,146.5],[242.7,145.0],[245.2,146.5],[247.6,150.0],[250.1,153.5],[252.6,155.0],[255.1,153.5],[257.5,150.0],[260.0,146.5],[262.5,145.0],[264.9,146.5],[267.4,150.0],[269.9,153.5],[272.4,155.0],[274.8,153.5],[277.3,150.0],[279.8,146.5],[282.2,145.0],[284.7,146.5],[287.2,150.0],[289.6,153.5],[292.1,155.0],[294.6,153.5],[297.1,150.0],[299.5,146.5],[302.0,145.0],[304.5,146.5],[306.9,150.0],[309.4,153.5],[311.9,155.0],[314.4,153.5],[316.8,150.0],[319.3,146.5],[321.8,145.0],[324.2,146.5],[326.7,150.0],[329.2,153.5],[331.6,155.0],[334.1,153.5],[336.6,150.0],[339.1,146.5],[341.5,145.0],[344.0,146.5],[346.5,150.0],[348.9,153.5],[351.4,155.0],[353.9,153.5],[356.4,150.0],[358.8,146.5],[361.3,145.0],[363.8,146.5],[366.2,150.0],[368.7,153.5],[371.2,155.0],[373.6,153.5],[376.1,150.0],[378.6,146.5],[381.1,145.0],[383.5,146.5],[386.0,150.0]],"c":"force2","w":2,"parte":"b"},{"t":"circle","p":[40,150,9],"c":"force2","parte":"b"},{"t":"circle","p":[396,150,9],"c":"force2","parte":"b"},{"t":"arrow","p":[218,84,218,126],"c":"muted","w":2},{"t":"text","p":[40,186],"s":"Ada","size":15,"c":"muted"},{"t":"text","p":[218,186],"s":"station","size":15,"c":"muted"},{"t":"text","p":[396,186],"s":"Bruno","size":15,"c":"muted"},{"t":"text","p":[236,112],"s":"two digits to Bruno","size":14,"c":"muted","a":"start"}]}
---
$$\parte{m}{\bra{m_2m_1}H_2C_{21}}\;\parte{a}{\ket{\Phi^+}_{32}\ket{\Phi^+}_{10}}=\tfrac12\;X^{m_1}Z^{m_2}\,\parte{b}{\ket{\Phi^+}_{30}}$$

[a] the two pairs : Ada with the station, the station with Bruno
[m] the Bell measurement : on the two qubits of the station, which are sacrificed
[b] $\ket{\Phi^+}_{30}$ : Ada with Bruno, who have never exchanged anything
:::

Qubits $3$ and $0$ may have been born from different sources, in different cities. The bond is created by measuring **two other** qubits.

::: definizione Attenuation of a fibre
A photon gets through $L$ kilometres of fibre with probability

$$T=10^{-\alpha L/10},$$

where $\alpha$ is the attenuation in decibels per kilometre: about $0.2$ for the best fibres, at the telecommunication wavelength.
:::

Dividing $L$ into $n$ stretches takes each stretch to $T^{1/n}$. The exponent, which was the trouble, is divided by $n$.

::: metodo Line with quantum repeaters
1. Divide the line into $n$ stretches, with a station at each junction and two memories per station.
2. Every stretch tries to create its own pair, and tries again until it succeeds. Whoever has finished stores it.
3. When the stretches are ready, the stations make the Bell measurements and send the digits to Bruno.
4. Bruno adds all the digits modulo $2$ and applies a single correction.
5. If the fidelity has fallen too much, one [distils](unit:teletrasporto-e-codifica-superdensa-3) before joining further.
:::

::: legge Attempts of n stretches with memory
If every stretch succeeds with probability $p$ at each round, the mean number of rounds until all $n$ are ready is, for small $p$,

$$\frac1p\Bigl(1+\tfrac12+\tfrac13+\dots+\tfrac1n\Bigr).$$

Without memories it would be $\tfrac1{p^n}$.
:::

A round lasts as long as light takes to travel the stretch, because one must know whether the photon has arrived: $\tfrac{L/n}{200\,000}$ seconds, with $L$ in kilometres.

::: legge Fidelity of a chain
Joining $n$ [Werner pairs](unit:teletrasporto-e-codifica-superdensa-3) of fidelity $F$ with perfect measurements one obtains a Werner pair of fidelity

$$F_n=\frac14+\frac34\Bigl(\frac{4F-1}3\Bigr)^n.$$
:::

Here are a thousand kilometres, with fidelity $0.98$ per stretch and perfect memories:

| Stretches | Photons passing a stretch | Mean wait | Final fidelity |
|---|---|---|---|
| $1$ | $10^{-20}$ | $16$ billion years | $0.980$ |
| $2$ | $10^{-10}$ | $434$ days | $0.961$ |
| $4$ | $10^{-5}$ | $4$ minutes | $0.923$ |
| $8$ | $0.3\%$ | $0.54$ seconds | $0.854$ |
| $16$ | $5.6\%$ | $18$ milliseconds | $0.737$ |
| $32$ | $24\%$ | $2.4$ milliseconds | $0.566$ |

::: approfondimento State of the implementations
Entanglement swapping was observed in $1998$. A complete line, with memories long-lived enough and measurements precise enough to beat direct fibre over long distances, was still missing at the end of $2026$. Its pieces exist: in $2021$ in Delft three nodes made with defects of diamond were connected in a small network, and in $2024$ three groups, in China, in the United States and in the Netherlands, entangled distant memories through fibres already laid under cities. Another route avoids fibre. In $2017$ the Micius satellite distributed pairs between two stations $1200$ kilometres apart: in vacuum light spreads out without being absorbed, and the losses grow with the square of the distance instead of exponentially.
:::

## The proofs {#dimostrazione}

**The swapping.** Write the first pair as $\tfrac1{\sqrt2}(\ket0_3\ket0_2+\ket1_3\ket1_2)$. By the [teleportation identity](unit:teletrasporto-e-codifica-superdensa-2), readings $m_2m_1$ on qubits $2$ and $1$ turn the state $\ket\psi_2$ into $\tfrac12X^{m_1}Z^{m_2}\ket\psi_0$. The transformation is linear, so it acts on each of the two terms:

$$\tfrac12X^{m_1}Z^{m_2}\,\tfrac1{\sqrt2}\bigl(\ket0_3\ket0_0+\ket1_3\ket1_0\bigr)=\tfrac12X^{m_1}Z^{m_2}\ket{\Phi^+}_{30}.\qquad\square$$

**The rounds.** The probability that a stretch is ready within $k$ rounds is $1-(1-p)^k$, that all of them are is $(1-(1-p)^k)^n$. The mean number of rounds is the sum, for $k\ge0$, of the probability of still being waiting. For small $p$ it can be seen in stages: with $n$ stretches racing the first finishes on average after $\tfrac1{np}$ rounds, the second after another $\tfrac1{(n-1)p}$, and so on to the last, which alone requires $\tfrac1p$. The sum is the one written. $\square$

**The fidelity.** A Werner pair is a perfect pair that has gone through a [channel that loses the state](unit:matrici-densita-e-canali-3): the three directions of the sphere shrink by the factor $\lambda=\tfrac{4F-1}3$. Joining two pairs puts the two channels in a row, and the factors multiply. After $n$ stretches $\lambda_n=\lambda^n$, and $F_n=\tfrac{1+3\lambda_n}4$. $\square$

## Worked examples {#esempi}

::: esempio Line of two hundred kilometres
Compare the wait with a single stretch and with two stretches of a hundred kilometres.

**One stretch.** $T=10^{-4}$: ten thousand rounds of one millisecond, $10$ seconds.

**Two stretches.** $p=10^{-2}$, about $\tfrac{1.5}{0.01}=150$ rounds of half a millisecond: $0.075$ seconds.

**The reading.** A single station gains a factor of $130$. At fifty kilometres the gain would be almost nothing: repeaters are useful where the fibre loses a lot.
:::

::: esempio Maximum length of a chain
Every stretch has $F=0.98$. How many can be joined before the final pair stops being entangled?

**The factor.** $\lambda=\tfrac{4\cdot0.98-1}3=0.9733$.

**The condition.** $F_n>\tfrac12$ is equivalent to $\lambda^n>\tfrac13$, that is $n<\tfrac{\ln3}{-\ln0.9733}=40.6$: forty stretches.
:::

::: esempio Sum of the digits
Four stretches, three stations. The readings $m_2m_1$ are $10$, $11$ and $01$. Which correction does Bruno apply?

**The sum.** Digit by digit, modulo $2$: $1\oplus1\oplus0=0$ for the signs, $0\oplus1\oplus1=0$ for the swaps.

**The correction.** None. The stations can measure in any order, even all together: $X$ and $Z$ are reordered up to a sign.
:::

```python Mean wait, counted and computed
import random
from math import comb, log

def rounds(p, n):
    """Exact formula: the maximum of n independent waits."""
    return sum((-1) ** (k + 1) * comb(n, k) / (1 - (1 - p) ** k) for k in range(1, n + 1))

def wait(p, rng):
    return 1 + int(log(1 - rng.random()) / log(1 - p))

rng = random.Random(4)
L = 1000
print("stretch     p       rounds counted computed   seconds     final F")
for n in (4, 8, 16, 32):
    p = 10 ** (-0.02 * L / n)
    counted = sum(max(wait(p, rng) for _ in range(n)) for _ in range(20_000)) / 20_000
    exact = rounds(p, n)
    F = 0.25 + 0.75 * ((4 * 0.98 - 1) / 3) ** n
    print(f"{n:4}   {p:.2e}   {counted:11.1f}  {exact:10.1f}   {exact * L / n / 2e5:8.4f}   {F:8.3f}")
>>> uscita
stretch     p       rounds counted computed   seconds     final F
   4   1.00e-05      208957.5    208332.8   260.4160      0.923
   8   3.16e-03         859.0       858.6     0.5366      0.854
  16   5.62e-02          58.9        58.9     0.0184      0.737
  32   2.37e-01          15.5        15.5     0.0024      0.566
```

The count over twenty thousand trials follows the formula within about one per cent.

## Common mistakes {#errori}

::: errore Photon amplifier
A laser amplifier produces photons equal to the incoming one and adds some spontaneous ones, at random: it is how nature respects the prohibition on copying. The states always come out ruined just enough.
:::

::: errore Stations without memory
Dividing the fibre and demanding that all the stretches succeed **at the same instant** leads back to $p^n$, that is to the whole fibre. The gain lies entirely in the memories.
:::

::: errore Station that eavesdrops
The station measures a bond and reads two random digits. Nothing of the state that will later be teleported from Ada to Bruno passes through its hands. A dishonest station can spoil the pairs, and Ada and Bruno notice by checking some of them.
:::

## Exercises {#esercizi}

::: esercizio Photons on arrival [base]
With $\alpha=0.2$ decibels per kilometre, which fraction of the photons gets through $50$, $100$ and $300$ kilometres? After how many kilometres is half of them left?
>>> soluzione
**The fractions.** $10^{-1}$, $10^{-2}$, $10^{-6}$.
---
**The half.** $10^{-0.02L}=\tfrac12$ gives $L=\tfrac{\log_{10}2}{0.02}=15.05$ kilometres.
:::

::: esercizio Two stretches with probability one tenth [base]
Two stretches each succeed with probability $0.1$ per round. How many rounds are needed on average with memories, and how many without?
>>> soluzione
**Without memories.** They must succeed together: $\tfrac1{0.01}=100$ rounds.
---
**With memories.** The approximate formula gives $\tfrac{1.5}{0.1}=15$. The exact one, $\tfrac2{0.1}-\tfrac1{1-0.81}=20-5.26=14.7$.
:::

::: esercizio Chain of four stretches [medio]
Four Werner pairs with $F=0.95$ are joined. What is the final fidelity? What is the mean fidelity of a teleportation made with that pair?
>>> soluzione
**The factor.** $\lambda=\tfrac{2.8}3=0.9333$, and $\lambda^4=0.7588$.
---
**The pair.** $F_4=\tfrac{1+3\cdot0.7588}4=0.819$.
---
**The teleportation.** $\tfrac{2\cdot0.819+1}3=0.879$.
:::

::: esercizio Duration required of a memory [medio]
Eight stretches of $125$ kilometres: on average $859$ rounds of $0.625$ milliseconds are needed. How long must a memory last for the first ready stretch to wait for the last? The first is ready on average after $\tfrac1{8p}$ rounds, with $p=0.00316$.
>>> soluzione
**The first.** $\tfrac1{8\cdot0.00316}\approx40$ rounds.
---
**The wait.** $859-40\approx819$ rounds, about $0.51$ seconds.
---
**The reading.** A coherence time of many seconds is needed, in order to lose little in half a second. Ions and certain atoms reach it, superconducting qubits remain far away.
:::

::: esercizio Best number of stretches [avanzato]
Show that the wait on a line of fixed length always decreases, as $n$ grows, as long as $T^{1/n}$ is small. Then find how many stretches it is best to use if the final fidelity must stay at least $0.90$ and every stretch has $F=0.995$.
>>> soluzione
**The wait.** It is about $\tfrac{L}{nv}\,T^{-1/n}\,H_n$, with $H_n=1+\tfrac12+\dots+\tfrac1n$. The first factor falls like $\tfrac1n$, the second falls, the third grows like $\ln n$: the first two win.
---
**The constraint.** $\lambda=0.99333$. We need $\tfrac{1+3\lambda^n}4\ge0.90$, that is $\lambda^n\ge0.86667$ and $n\le\tfrac{\ln0.86667}{\ln0.99333}=21.4$.
---
**The choice.** Twenty-one stretches: as many as quality allows. The number of stations is decided by the fidelity, and time follows. $\square$
:::

## Did you get it? {#domande}

::: domanda Reason for the gain
Why is a line divided into stretches with memories so much faster than a whole fibre?
( ) Light travels shorter stretches in less time. | It is true, and explains only a factor $n$.
(x) Every stretch tries again on its own, and a failure elsewhere leaves intact what has already succeeded. | The probabilities stop multiplying.
( ) The stations strengthen the weakened photons. | A photon is there or is missing: weakened means less probable.
:::

::: domanda Function of the central measurement
A station measures its two qubits one at a time in the $0,1$ basis, instead of making a Bell measurement. What is left to Ada and Bruno?
( ) A Bell pair, to be corrected. | A question about the two qubits together was needed.
( ) A pair of fidelity $0.75$. | The known digits form no quantum bond.
(x) Two qubits with known digits and no bond. | Each reading dissolves its pair.
:::

::: domanda Limit to the number of stations
On a line of a thousand kilometres, what prevents putting a station every kilometre?
( ) The no-cloning theorem. | It forbids copies, and here nobody copies.
(x) The defects of a thousand joinings: the final fidelity would fall to $\tfrac14$. | With $F=0.98$ the bond vanishes after forty stretches.
( ) The wait would start growing again. | It keeps decreasing, as long as the stretches lose something.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- A Bell measurement on two halves of different pairs ties the other two halves, however far apart.
- Fibre loses photons exponentially: $10^{-20}$ over a thousand kilometres.
- Short stretches and memories turn a product of probabilities into a wait for the slowest.
- Every joining multiplies the defects: $F_n=\tfrac14+\tfrac34\lambda^n$.
- The number of stretches is a compromise between speed and fidelity, and distillation shifts it.
:::

**Before this lesson**: [Fidelity and distillation](unit:teletrasporto-e-codifica-superdensa-3); [Quantum channels](unit:matrici-densita-e-canali-3).

**After this lesson**: [The BB84 protocol](unit:distribuzione-di-chiavi-bb84-1).

**Further reading**: H.-J. Briegel, W. Dür, J. I. Cirac, P. Zoller, “Quantum repeaters: the role of imperfect local operations in quantum communication”, *Physical Review Letters*, 1998; S. Wehner, D. Elkouss, R. Hanson, “Quantum internet: a vision for the road ahead”, *Science*, 2018; J. Yin and others, “Satellite-based entanglement distribution over 1200 kilometers”, *Science*, 2017.

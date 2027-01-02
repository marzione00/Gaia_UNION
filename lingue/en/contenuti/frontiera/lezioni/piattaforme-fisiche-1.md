---
unit: piattaforme-fisiche-1
titolo: Temperature and state preparation
sottotitolo: What it takes for a piece of matter to act as a qubit, starting with the cold
volume: Quantumbra, galaxy of quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Operating temperature of two technologies
A processor made of superconducting circuits works at twenty thousandths of a degree above absolute zero, inside a refrigerator as tall as a person. In another laboratory single charged atoms do the same calculations on a table, in an apparatus at room temperature. Why does one need the cold and the other not?
:::

So far a qubit was two vectors, $\ket0$ and $\ket1$. In this station it becomes an object. Many things in nature have two states, and almost none will do. Before looking at real machines it is worth listing what is required, and starting with the first item: being able to say “now it is $\ket0$”.

## The idea in words {#idea}

::: idea A ladder in an earthquake
A stone lies on the first step of a ladder. If the ground barely trembles, it stays where it is. If the shocks are as high as a step, after a while the stone may be above or below, and whoever arrives later cannot tell. What counts is the comparison between the step and the shock.
:::

The step is the energy $hf$ separating the two levels, the shock is the energy of heat $kT$. For a frequency of $5$ gigahertz the two are equal at $240$ millikelvin. A household refrigerator is a thousand times warmer.

The analogy has two limits.

- The shock reaches the stone only if the ladder rests on the ground. An atom suspended in a vacuum is almost isolated: the heat of the room passes through it without stopping, and the small step ceases to be a problem.
- A stone above or below can be seen. A look at a qubit measures it, and sometimes that is precisely the way of putting it back in place.

## The guided experiment {#esperimento}

In the laboratory on the left are the two levels, the heat drawn on the same scale as the jump and ten copies of the qubit. On the right the share found in $\ket1$ by itself, as the temperature varies.

::: previsione High-temperature limit
A two-level system is heated more and more. What does the share of qubits in $\ket1$ tend to?
( ) To $100\%$: heat pushes everything up.
(x) To $50\%$.
( ) To zero.
( ) It grows without limit.
>>> esito
Heat pushes up whatever is below and makes fall whatever is above, almost equally. To go above $50\%$ heating is useless: one must push with a pulse, or use a third level.
:::

::: laboratorio macchine
{"vista":"freddo","frequenza":5,"temperatura":20,"scelte":[{"nome":"superconducting circuit","frequenza":5,"temperatura":20},{"nome":"spin in a one-tesla field","frequenza":28,"temperatura":100},{"nome":"barium ion","frequenza":8,"temperatura":300000},{"nome":"light for optical fibre","frequenza":193000,"temperatura":300000}]}
---
For the superconducting circuit, at what temperature does one qubit in a hundred start wrong? Then choose the ion: what share does it have in $\ket1$ at room temperature? And light? Which of the four systems needs a refrigerator, and which another idea?
:::

One qubit in a hundred at about $52$ millikelvin. The ion is half and half: cold would not help it, and it is prepared with a laser. Light has steps so high that the room is already cold.

## The formalism {#formalismo}

::: legge Thermal occupation of two levels
A system with two levels separated by $hf$, in equilibrium at temperature $T$, is found in $\ket1$ with probability

$$p=\frac1{1+e^{hf/kT}}.$$
:::

Only the ratio $\tfrac{hf}{kT}$ counts. In convenient units it is $48\cdot\tfrac{f}{T}$, with $f$ in gigahertz and $T$ in millikelvin. To $12$ correspond six wrong qubits in a million, to $4.6$ one in a hundred, to zero one half. The state of the qubit is the [mixture](unit:matrici-densita-e-canali-1) with $z=1-2p$.

::: lettura The jump and the heat
{"w":428,"h":194,"items":[{"t":"line","p":[24,44,128,44],"c":"ax","w":3},{"t":"line","p":[24,136,128,136],"c":"ax","w":3},{"t":"text","p":[12,49],"s":"1","size":14,"c":"muted"},{"t":"text","p":[12,141],"s":"0","size":14,"c":"muted"},{"t":"arrow","p":[76,122,76,49],"c":"force","w":2.4,"parte":"s"},{"t":"text","p":[96,94],"s":"hf","size":16,"c":"force","i":true,"parte":"s"},{"t":"rect","p":[150,126,34,10],"c":"accent","r":3,"parte":"k"},{"t":"text","p":[167,156],"s":"kT","size":15,"c":"accent","i":true,"parte":"k"},{"t":"circle","p":[31,129,4],"c":"force2"},{"t":"circle","p":[41,129,4],"c":"force2"},{"t":"circle","p":[51,129,4],"c":"force2"},{"t":"circle","p":[61,129,4],"c":"force2"},{"t":"circle","p":[71,129,4],"c":"force2"},{"t":"circle","p":[81,129,4],"c":"force2"},{"t":"circle","p":[91,129,4],"c":"force2"},{"t":"circle","p":[101,129,4],"c":"force2"},{"t":"circle","p":[111,129,4],"c":"force2"},{"t":"circle","p":[121,129,4],"c":"force2"},{"t":"text","p":[102,182],"s":"cold: all in 0","size":14.5,"c":"ax"},{"t":"line","p":[240,44,344,44],"c":"ax","w":3},{"t":"line","p":[240,136,344,136],"c":"ax","w":3},{"t":"text","p":[228,49],"s":"1","size":14,"c":"muted"},{"t":"text","p":[228,141],"s":"0","size":14,"c":"muted"},{"t":"arrow","p":[292,122,292,49],"c":"force","w":2.4,"parte":"s"},{"t":"text","p":[312,94],"s":"hf","size":16,"c":"force","i":true,"parte":"s"},{"t":"rect","p":[366,40,34,96],"c":"accent","r":3,"parte":"k"},{"t":"text","p":[383,156],"s":"kT","size":15,"c":"accent","i":true,"parte":"k"},{"t":"circle","p":[247,129,4],"c":"force2"},{"t":"circle","p":[257,129,4],"c":"force2"},{"t":"circle","p":[267,129,4],"c":"force2"},{"t":"circle","p":[277,129,4],"c":"force2"},{"t":"circle","p":[287,129,4],"c":"force2"},{"t":"circle","p":[297,37,4],"c":"force2"},{"t":"circle","p":[307,37,4],"c":"force2"},{"t":"circle","p":[317,37,4],"c":"force2"},{"t":"circle","p":[327,37,4],"c":"force2"},{"t":"circle","p":[337,37,4],"c":"force2"},{"t":"text","p":[318,182],"s":"hot: half and half","size":14.5,"c":"ax"}]}
---
$$p=\frac1{1+e^{\,\parte{s}{hf}/\parte{k}{kT}}}$$

[s] $hf$ : the energy of the jump: the system decides it, and for a circuit it is designed
[k] $kT$ : the energy of heat: at room temperature it is worth a jump of $6.3$ terahertz
:::

**Three ways of saying “zero”.** The first is **waiting in the cold**: if $kT$ is much smaller than $hf$, after a few $T_1$ the qubit is in $\ket0$ by itself. The second is **measuring and correcting**: the qubit is read and, if $1$ came out, an $X$ is applied. It is quicker, and the error that remains is that of the reading. The third is **optical pumping**, the method of atoms. A laser excites only what is in $\ket1$; the atom falls back at random to $\ket0$ or to $\ket1$; whatever arrives in $\ket0$ no longer sees the laser and stays there.

::: legge Efficiency of pumping
If at each cycle $\ket0$ is reached with probability $q$, after $n$ cycles $(1-q)^n$ of the initial share remains in $\ket1$.
:::

**The list of requirements.** Preparing is one of the conditions David DiVincenzo gathered in an article of $2000$, which has become the yardstick by which every proposal is judged. In short, a machine must have:

1. clearly recognizable qubits, that is two levels separated from all the others, and a way of having many of them;
2. a reliable preparation of the state $\ket{0\cdots0}$;
3. a [coherence](unit:matrici-densita-e-canali-4) much longer than the duration of a gate;
4. a [universal](unit:universalita-e-compilazione-1) set of gates, including at least one between two qubits;
5. the reading of a chosen qubit, leaving the others in peace.

The third and the fourth pull in opposite directions. To last long a qubit must ignore the world; to make a gate it must feel us and its neighbour. Every machine is a compromise between these two requirements.

| Qubit | What 0 and 1 are | Jump | Where it lives |
|---|---|---|---|
| superconducting circuit | two levels of an electrical oscillator | $4$–$8$ GHz | chip at $20$ mK |
| spin in silicon | direction of an electron's spin | $10$–$40$ GHz | chip below $1$ K |
| ion or atom | two hyperfine levels | $6.8$–$12.6$ GHz | vacuum, trap or tweezers |
| photon | two paths or two polarizations | $193$ THz | light guides on a chip |

::: approfondimento Insensitivity of atoms to thermal radiation
The heat of a room is light, mostly infrared, with very little energy at frequencies of a few gigahertz. The two hyperfine levels of an atom, moreover, talk to that radiation extremely weakly: left to themselves they would pass from one to the other in thousands of years. The temperature of the room therefore counts for little. What counts is that of the **motion** of the atom, because an atom that jiggles sees the lasers differently from one instant to the next. That is why ions and atoms are cooled all the same, with light, down to millionths of a degree, while the walls of the apparatus stay lukewarm.
:::

## The proofs {#dimostrazione}

**The equilibrium share.** The thermal bath makes the qubit fall at a rate $\Gamma_\downarrow$ and rise at a rate $\Gamma_\uparrow$. At equilibrium the passages balance: $p\,\Gamma_\downarrow=(1-p)\,\Gamma_\uparrow$. Rising requires finding the energy $hf$ in the bath, and Boltzmann's law says $\Gamma_\uparrow=e^{-hf/kT}\,\Gamma_\downarrow$. Then $\tfrac p{1-p}=e^{-hf/kT}$, whence the formula. $\square$

**Never beyond one half.** For $T>0$ the exponential is greater than $1$, so $p<\tfrac12$; as $T$ grows it tends to $1$, and $p$ to $\tfrac12$. $\square$

**The pumping.** At each cycle whatever is in $\ket1$ stays there with probability $1-q$, and whatever has left does not come back. The cycles are independent: the factors multiply. $\square$

## Worked examples {#esempi}

::: esempio Initial state of a hundred qubits
A chip at $5$ gigahertz sits in a refrigerator at $20$ millikelvin, but the qubits, warmed by the cables, behave as if they were at $50$. How often do a hundred qubits all start from $\ket0$?

**The ratio.** $48\cdot\tfrac5{50}=4.8$: $p\approx0.82\%$.

**All together.** $0.9918^{100}\approx0.44$: more than half the time at least one is already wrong.

**The remedy.** Reading and correcting before starting. At the stated cold, with $p\approx6\cdot10^{-6}$, as in the lesson on [Rabi oscillations](unit:osservabili-e-autovalori-4), the problem would vanish.
:::

::: esempio Optical pumping
An atom starts at random between $\ket0$ and $\ket1$. At each pumping cycle whatever is in $\ket1$ reaches $\ket0$ one time in three. How many cycles are needed to err less than once in a hundred thousand?

**The condition.** $\tfrac12\bigl(\tfrac23\bigr)^n<10^{-5}$.

**The number.** $n>\tfrac{\ln(5\cdot10^4)}{\ln1.5}\approx26.7$: twenty-seven cycles, in a few millionths of a second.

**The reading.** The state has become more ordered without cooling anything. The disorder has gone out with the light scattered in all directions.
:::

::: esempio Operating frequency for a spin
A spin in a field of one tesla has $f=28$ gigahertz, and the jump is proportional to the field. We want to work at one kelvin, where refrigerators are far more powerful. How often is the spin wrong? What field would be needed for one per cent?

**At one tesla.** $48\cdot\tfrac{28}{1000}\approx1.34$: $p\approx21\%$.

**One per cent.** We need $\tfrac{hf}{kT}=\ln99\approx4.6$: a field $3.4$ times larger.

**The reading.** In practice one stays with moderate fields and prepares the spin by measuring it. The five requirements influence one another: a high field complicates the gates.
:::

```python Four systems and their temperature
from math import exp, log

H_SU_K = 47.99243                                   # h/k in millikelvin per gigahertz
systems = [
    ("circuit, 5 GHz", 5, 20),
    ("warmed circuit", 5, 50),
    ("spin, 1 tesla", 28, 1000),
    ("barium ion", 8.04, 300_000),
    ("light, 193 THz", 193_000, 300_000),
]
print("system               hf/kT    share in 1    100 qubits at zero")
for name, f, T in systems:
    x = H_SU_K * f / T
    p = 1 / (1 + exp(x))
    print(f"{name:18} {x:8.4f}   {p:11.3e}   {(1 - p) ** 100:10.2e}")

for p in (0.01, 0.001, 0.0001):
    print(f"5 GHz with share {p}: {H_SU_K * 5 / log(1 / p - 1):.0f} mK")

share, cycles = 0.5, 0
while share >= 1e-5:
    share, cycles = share * 2 / 3, cycles + 1
print("pumping cycles:", cycles)
>>> uscita
system               hf/kT    share in 1    100 qubits at zero
circuit, 5 GHz      11.9981     6.156e-06     9.99e-01
warmed circuit       4.7992     8.169e-03     4.40e-01
spin, 1 tesla        1.3438     2.069e-01     8.58e-11
barium ion           0.0013     4.997e-01     8.41e-31
light, 193 THz      30.8751     3.900e-14     1.00e+00
5 GHz with share 0.01: 52 mK
5 GHz with share 0.001: 35 mK
5 GHz with share 0.0001: 26 mK
pumping cycles: 27
```

Halving the temperature doubles the exponent: going from a share of one per cent to one in ten thousand asks only for half the degrees.

## Common mistakes {#errori}

::: errore Low temperature believed necessary for every technology
The cold of the circuits serves two purposes: it makes the metal superconducting and leaves the level $\ket1$ empty. An isolated atom needs neither.
:::

::: errore Qubit temperature and cryostat temperature
The thermometer is on the copper plate. The qubit is connected to cables that come from outside, and its share in $\ket1$ often corresponds to a higher temperature. It is measured on the qubit.
:::

::: errore Confusion between preparation and correction
Preparing the initial state removes the starting errors. Those that come during the computation require something else, and waiting in the cold would make them worse: it would erase the data as well.
:::

## Exercises {#esercizi}

::: esercizio Thermal population at $30$ millikelvin [base]
A qubit of $6$ gigahertz is at $30$ millikelvin. What is $\tfrac{hf}{kT}$? With what probability is it in $\ket1$?
>>> soluzione
**The ratio.** $48\cdot\tfrac6{30}=9.6$.
---
**The probability.** $\tfrac1{1+e^{9.6}}\approx6.8\cdot10^{-5}$.
:::

::: esercizio Effective temperature of a qubit [base]
A qubit of $5$ gigahertz is found in $\ket1$ in $1\%$ of cases, after a long wait. At what temperature is it?
>>> soluzione
**The exponent.** $e^{hf/kT}=99$, so $\tfrac{hf}{kT}\approx4.6$.
---
**The temperature.** $\tfrac{48\cdot5}{4.6}\approx52$ millikelvin.
:::

::: esercizio Preparation by measurement [medio]
A qubit is in $\ket1$ in $2\%$ of cases. It is read, with a reading error of $0.5\%$ in both directions, and if $1$ comes out a perfect $X$ is applied. With what probability is it in $\ket1$ at the end?
>>> soluzione
**If it was in $\ket1$.** It stays in $\ket1$ if the reading errs: $0.02\cdot0.005=0.0001$.
---
**If it was in $\ket0$.** It ends up there through a wrong correction: $0.98\cdot0.005=0.0049$.
---
**In all.** $0.5\%$: what remains is the reading error, whatever the initial share was. A second confirming reading lowers it further.
:::

::: esercizio DiVincenzo criteria [medio]
Three proposals: a) a coin on a table, heads or tails; b) a spring with infinitely many equally spaced levels; c) the spin of a nucleus that ignores everything, including our pulses. Which of the five conditions do they violate?
>>> soluzione
**The coin.** The third: struck without pause by air and light, it loses all agreement between heads and tails instantly.
---
**The spring.** The first: the pulse that takes $0$ to $1$ also takes $1$ to $2$, and the two levels cannot be isolated. The next lesson shows the remedy.
---
**The nucleus.** The fourth and the fifth: it lasts very long, and nobody can make a gate with it or read it.
:::

::: esercizio Relaxation time and temperature [avanzato]
With $n=\tfrac1{e^{hf/kT}-1}$, the rates are $\Gamma_\downarrow=\Gamma(n+1)$ and $\Gamma_\uparrow=\Gamma n$. Find $\tfrac1{T_1}$ and the final value of $z$. What does a $T_1$ of $100$ microseconds become when $kT=hf$?
>>> soluzione
**The equation.** $\dot p=\Gamma_\uparrow(1-p)-\Gamma_\downarrow p$: equilibrium is approached at the rate $\Gamma_\uparrow+\Gamma_\downarrow=\Gamma(2n+1)$.
---
**The final value.** $z=1-2p=\tfrac{\Gamma_\downarrow-\Gamma_\uparrow}{\Gamma_\downarrow+\Gamma_\uparrow}=\tfrac1{2n+1}$. It is $\tanh\tfrac{hf}{2kT}$.
---
**The requested case.** $n=\tfrac1{e-1}\approx0.582$ and $2n+1\approx2.16$: $T_1$ falls to $46$ microseconds, and $z$ to $0.46$. The cold prepares the qubit and makes it last. $\square$
:::

## Did you get it? {#domande}

::: domanda Ratio between frequency and temperature
Two qubits, one of $5$ and one of $10$ gigahertz, are in two refrigerators. The first is at $20$ millikelvin, the second at $40$. Which starts wrong more often?
(x) They go wrong equally often. | What counts is the ratio $\tfrac{hf}{kT}$, which is the same.
( ) The second, because it is warmer. | Its step is also double.
( ) The first, because the step is lower. | It is also colder.
:::

::: domanda Preparation of an ion at room temperature
The two levels of an ion are $8$ gigahertz apart, and the apparatus is at room temperature. How is $\ket0$ obtained?
( ) It is superfluous: an isolated ion is always in $\ket0$. | Isolated means that it stays as it is, whatever state it has.
( ) By waiting for it to cool by itself. | In equilibrium with the room it would be half and half.
(x) With a laser that excites only what is in $\ket1$, repeated until all are in $\ket0$. | Whatever arrives in $\ket0$ stops seeing the light.
:::

::: domanda Trade-off between isolation and control
Why would a perfectly isolated qubit be useless?
(x) Because gates and reading go through the same contact that brings the noise. | Without contact nobody can command it.
( ) Because it would have more than two levels. | The number of levels is decided by the system, isolated or not.
( ) Because it would lose energy more quickly. | Isolated, it keeps it forever.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- A qubit in equilibrium with heat is in $\ket1$ with probability $\tfrac1{1+e^{hf/kT}}$.
- Zero is prepared by waiting in the cold, by measuring and correcting, or with light.
- The five requirements: recognizable and numerous qubits, preparation, coherence, universal gates, reading.
- Isolating and commanding are opposite needs, and every machine chooses a compromise.
:::

**Before this lesson**: [Relaxation and decoherence](unit:matrici-densita-e-canali-4); [Time evolution and Rabi oscillations](unit:osservabili-e-autovalori-4).

**After this lesson**: [The transmon qubit](unit:piattaforme-fisiche-2).

**Further reading**: D. P. DiVincenzo, “The physical implementation of quantum computation”, 2000; T. D. Ladd and others, “Quantum computers”, 2010; M. A. Nielsen, I. L. Chuang, *Quantum Computation and Quantum Information*, chapter 7.

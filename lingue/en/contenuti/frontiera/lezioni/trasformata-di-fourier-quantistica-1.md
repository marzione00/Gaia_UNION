---
unit: trasformata-di-fourier-quantistica-1
titolo: Periodicity and the Fourier transform
sottotitolo: A state that repeats at fixed intervals, and the gate that finds its step
volume: Quantumbra, galaxy of quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Period with unknown origin
A drum always beats at the same interval: for example at seconds $3,10,17,24,\dots$ You can hear a single beat, chosen at random, and then the recording is erased. Another arrives with the same step and a different start, and there too you hear a single beat. After how many recordings do you know the step?
:::

Never. The start changes every time, and an isolated beat can fall at any second: the readings are random numbers. The step is written in the **distance** between the beats, and no beat, alone, contains it.

In the same situation is someone who prepares a quantum register with the terms $\ket3,\ket{10},\ket{17},\dots$ and then measures it. The quantum Fourier transform changes the question: before the reading it turns positions into frequencies, and the frequency of a rhythm does not depend on the moment it begins.

## The idea in words {#idea}

::: idea The string and the ear
A microphone records the position of the membrane instant by instant: thousands of numbers, which change if the recording starts a moment later. The ear hears a note, and the note is the same. The ear responds to the frequency and ignores the starting instant.
:::

A sequence that repeats every $r$ places has frequency $\tfrac1r$, plus its multiples. After the transform the amplitude is only on those frequencies: a comb with teeth at distance $r$ becomes a comb with teeth at distance $\tfrac Nr$, where $N$ is the number of places of the register.

The analogy has two limits.

- The ear hears all the frequencies together. The measurement gives one, chosen at random among those present.
- A sound can be heard again. The state is used up by the reading, and must be prepared again.

## The guided experiment {#esperimento}

In the laboratory the register has $5$ qubits, that is $32$ places. At the top there are the probabilities of reading each place before the transform, at the bottom after. The sliders change the step of the rhythm and its first beat.

::: previsione Invariance of the readings under translation
The step is $4$. You move the first beat from $1$ to $2$. What happens to the peaks below?
( ) They too move by one.
( ) They move by $8$.
(x) They stay where they are, with the same height.
( ) They change height and stay in the same place.
>>> esito
Moving the rhythm changes the **phases** of the transformed amplitudes, which do not appear in the drawing, and leaves the probabilities intact. It is the property that makes the transform useful: the start, which was random, disappears from the readings.
:::

::: laboratorio trasformata
{"vista":"ritmo","qubit":5,"periodo":4,"inizio":1}
---
Try the steps $2$, $4$, $8$ and $16$: how many peaks do you see, and at what distance? Then choose $5$ or $6$, which leave a remainder when dividing $32$: where do the peaks fall now? How high is the one at zero?
:::

The denser the rhythm, the sparser the peaks. The product of the step of the rhythm and the distance of the peaks is always $32$.

## The formalism {#formalismo}

A register of $n$ qubits has $N=2^n$ configurations, which here we read as the numbers from $0$ to $N-1$.

::: definizione Quantum Fourier transform
It is the transformation, denoted by $\mathrm{QFT}$, that takes each $\ket x$ to a sum of all the terms, with equal amplitudes and phases that turn at speed $x$:

$$\mathrm{QFT}\,\ket x=\frac1{\sqrt N}\sum_{y=0}^{N-1}e^{2\pi i\,xy/N}\,\ket y.$$
:::

Going from one term to the next the hand of the phase advances by $\tfrac xN$ of a turn. For $x=0$ all the hands are still; for $x=1$ they make one turn in all; for $x=N/2$ half a turn at each step, and we have alternating signs.

The formulas are those of the [discrete Fourier transform](unit:serie-di-potenze-e-di-fourier-4), used for sounds and images. What changes is the object it is applied to: there a list of $N$ numbers written in memory, here the $N$ amplitudes of a state of $n$ qubits.

::: lettura From a rhythm to its peaks
{"w":494,"h":198,"items":[{"t":"line","p":[20,74,420,74],"c":"muted","w":1.4},{"t":"text","p":[20,20],"s":"step r = 4","size":14.5,"c":"force2","a":"start","parte":"r"},{"t":"rect","p":[36.4,34.4,8,39.6],"c":"force2","r":1.5,"parte":"r"},{"t":"rect","p":[86.0,34.4,8,39.6],"c":"force2","r":1.5,"parte":"r"},{"t":"rect","p":[135.6,34.4,8,39.6],"c":"force2","r":1.5,"parte":"r"},{"t":"rect","p":[185.2,34.4,8,39.6],"c":"force2","r":1.5,"parte":"r"},{"t":"rect","p":[234.8,34.4,8,39.6],"c":"force2","r":1.5,"parte":"r"},{"t":"rect","p":[284.4,34.4,8,39.6],"c":"force2","r":1.5,"parte":"r"},{"t":"rect","p":[334.0,34.4,8,39.6],"c":"force2","r":1.5,"parte":"r"},{"t":"rect","p":[383.6,34.4,8,39.6],"c":"force2","r":1.5,"parte":"r"},{"t":"line","p":[20,170,420,170],"c":"muted","w":1.4},{"t":"text","p":[20,116],"s":"peaks every N/r = 8","size":14.5,"c":"force","a":"start","parte":"p"},{"t":"rect","p":[24.0,130.4,8,39.6],"c":"force","r":1.5,"parte":"p"},{"t":"rect","p":[123.2,130.4,8,39.6],"c":"force","r":1.5,"parte":"p"},{"t":"rect","p":[222.4,130.4,8,39.6],"c":"force","r":1.5,"parte":"p"},{"t":"rect","p":[321.6,130.4,8,39.6],"c":"force","r":1.5,"parte":"p"},{"t":"arrow","p":[444,60,444,142],"c":"accent","w":2.6,"parte":"f"},{"t":"text","p":[470,107],"s":"QFT","size":15,"c":"accent","parte":"f"},{"t":"text","p":[90.0,92],"s":"5","size":13.5,"c":"muted"},{"t":"text","p":[40.4,92],"s":"1","size":13.5,"c":"muted"},{"t":"text","p":[28.0,188],"s":"0","size":13.5,"c":"muted"},{"t":"text","p":[127.2,188],"s":"8","size":13.5,"c":"muted"},{"t":"text","p":[226.4,188],"s":"16","size":13.5,"c":"muted"},{"t":"text","p":[325.6,188],"s":"24","size":13.5,"c":"muted"}]}
---
$$\sqrt{\frac rN}\,\sum_{j}\parte{r}{\ket{x_0+jr}}\;\parte{f}{\xrightarrow{\;\mathrm{QFT}\;}}\;\frac1{\sqrt r}\sum_{k=0}^{r-1}e^{2\pi i\,x_0k/r}\,\parte{p}{\Bigl|\,k\,\frac Nr\Bigr\rangle}$$

[r] $\ket{x_0+jr}$ : the beats: they start from $x_0$, and are $r$ apart
[f] $\mathrm{QFT}$ : it changes positions into frequencies
[p] $k\,\tfrac Nr$ : the peaks: multiples of $\tfrac Nr$, all with probability $\tfrac1r$
:::

::: legge Transform of a periodic state
If $r$ divides $N$, a state with equal amplitudes at the places $x_0,x_0+r,x_0+2r,\dots$ gives after the transform only readings of the form $k\tfrac Nr$, each with probability $\tfrac1r$. The start $x_0$ appears in the phases and in no probability.
:::

**From the readings to the step.** Every reading is a multiple of $\tfrac Nr$. By collecting a few, the greatest common divisor of the readings and $N$ is, almost always, exactly $\tfrac Nr$. It is the scheme [of Simon](unit:deutsch-jozsa-e-bernstein-vazirani-4) with one change: there the shift was an addition without carry and the $H$ were enough, here it is an ordinary addition of integers.

**If $r$ does not divide $N$.** The peaks fall near the multiples of $\tfrac Nr$, which are now fractional, and spread over the neighbouring columns. With a long enough register they stay narrow, and from the reading we go back to the step with a fraction. This is what happens in Shor's algorithm.

::: approfondimento Eigenstates of the translation
The states $\mathrm{QFT}\ket x$ have a property that sets them apart from all others: shifting the register by one place, $\ket y\to\ket{y+1}$ with the last going back to the first, each of them stays equal to itself up to a phase, $e^{-2\pi ix/N}$. They are the still states of the shift. A rhythm is a state that stays identical when shifted by $r$ places: written with these states it contains only those for which $r$ shifts make a whole number of turns. Those are the peaks.
:::

## The proofs {#dimostrazione}

**Hands that add up or cancel.** Consider the sum of $m$ hands, each advanced by $\varphi$ turns with respect to the previous one: $\sum_{j=0}^{m-1}e^{2\pi i\,j\varphi}$. If $\varphi$ is an integer the hands all point in the same direction, and the sum is $m$. Otherwise the sum is a geometric series and equals $\dfrac{e^{2\pi i\,m\varphi}-1}{e^{2\pi i\varphi}-1}$, which is zero when $m\varphi$ is an integer.

**The comb.** The beats are $m=\tfrac Nr$, with amplitude $\tfrac1{\sqrt m}$. The amplitude of $\ket y$ after the transform is

$$\frac1{\sqrt{mN}}\sum_{j=0}^{m-1}e^{2\pi i\,(x_0+jr)y/N}=\frac{e^{2\pi i\,x_0y/N}}{\sqrt{mN}}\sum_{j=0}^{m-1}e^{2\pi i\,jy/m}.$$

The hands advance by $\varphi=\tfrac ym$, and $m\varphi=y$ is an integer: the sum is $m$ if $y$ is a multiple of $m=\tfrac Nr$, and zero otherwise. In the first case the modulus is $\tfrac m{\sqrt{mN}}=\sqrt{\tfrac mN}=\tfrac1{\sqrt r}$. $\square$

## Worked examples {#esempi}

::: esempio Period four in sixteen places
The register has $N=16$ places and the state is $\tfrac12\bigl(\ket3+\ket7+\ket{11}+\ket{15}\bigr)$. What is read after the transform?

**The peaks.** $\tfrac Nr=4$: the possible readings are $0$, $4$, $8$, $12$, each with probability $\tfrac14$.

**The phases.** The term $\ket4$ carries $e^{2\pi i\cdot3\cdot4/16}=e^{2\pi i\cdot3/4}=-i$. With start $0$ it would have been $1$: the difference is there and cannot be seen.

**The reading.** If $12$ and then $8$ come out, the greatest common divisor of $12$, $8$ and $16$ is $4$, and the step is $\tfrac{16}4=4$.
:::

::: esempio Period reduced by a common divisor
The step is $r=8$ in a register of $N=64$ places. The readings are multiples of $8$. Which of them, alone, reveal $r$?

**The calculation.** From the reading $8k$ we compute $\tfrac{8k}{64}=\tfrac k8$ and reduce the fraction. The denominator is $8$ if $k$ is odd.

**The good ones.** $k=1,3,5,7$: half of the time. With $k=2$ the fraction is $\tfrac14$ and suggests a step $4$, which is wrong.

**The remedy.** Two readings. The least common multiple of the two denominators is $8$ if at least one $k$ is odd: three times out of four.
:::

::: esempio Cost of the classical transform
A register of $30$ qubits has a billion amplitudes. How many operations does an ordinary computer do to transform them? How many gates does the quantum machine need?

**The ordinary one.** With the fast algorithm about $N\log_2N=2^{30}\cdot30\approx3.2\cdot10^{10}$ operations.

**The quantum one.** The circuit, which will be built [two lessons from now](unit:trasformata-di-fourier-quantistica-3), has $\tfrac{n(n+1)}2=465$ gates and a few swaps.

**The reading.** The two jobs give different things. The first delivers a billion numbers, the second **one** random reading, with probabilities given by those numbers. To transform an image the second is useless.
:::

```python A rhythm before and after, and the step obtained from the readings
from cmath import exp, pi
from math import gcd, sqrt
from random import Random

def qft(a):
    N = len(a)
    return [sum(a[x] * exp(2j * pi * x * y / N) for x in range(N)) / sqrt(N) for y in range(N)]

def rhythm(N, r, start):
    places = range(start, N, r)
    return [1 / sqrt(len(places)) if x in places else 0 for x in range(N)]

for r, start in ((8, 0), (8, 5), (6, 5)):
    p = [abs(a) ** 2 for a in qft(rhythm(64, r, start))]
    high = {y: round(v, 3) for y, v in enumerate(p) if v > 0.05}
    print(f"r = {r}  start {start}: {high}")

rng = Random(2)
p = [abs(a) ** 2 for a in qft(rhythm(64, 8, 3))]
for how_many in (1, 2, 4):
    right = 0
    for _ in range(4000):
        common = 64
        for y in rng.choices(range(64), weights=p, k=how_many):
            common = gcd(common, y)
        right += 64 // common == 8
    print(f"readings used {how_many}: right step in {right / 40:.0f}%")
>>> uscita
r = 8  start 0: {0: 0.125, 8: 0.125, 16: 0.125, 24: 0.125, 32: 0.125, 40: 0.125, 48: 0.125, 56: 0.125}
r = 8  start 5: {0: 0.125, 8: 0.125, 16: 0.125, 24: 0.125, 32: 0.125, 40: 0.125, 48: 0.125, 56: 0.125}
r = 6  start 5: {0: 0.156, 11: 0.112, 21: 0.112, 32: 0.156, 43: 0.112, 53: 0.112}
readings used 1: right step in 51%
readings used 2: right step in 74%
readings used 4: right step in 94%
```

With start $0$ and with start $5$ the readings are identical. With step $6$ the peaks fall between two places, and most of them are shared between the neighbours.

## Common mistakes {#errori}

::: errore Expected access to all the amplitudes
The transformed state contains all the amplitudes, and only one configuration of it is read. To reconstruct the spectrum of a sound millions of preparations would be needed, and before that a way to load the sound into the amplitudes.
:::

::: errore Reading confused with the period
The reading is a multiple of $\tfrac Nr$. With $N=64$ and reading $24$ the step is obtained by reducing $\tfrac{24}{64}=\tfrac38$: it is $8$, or a multiple of it.
:::

::: errore Transform after the measurement
If we measure first, only $\ket x$ is left. Its transform has all the probabilities equal to $\tfrac1N$, and the rhythm is lost.
:::

## Exercises {#esercizi}

::: esercizio Position of the maxima [base]
$N=128$, step $r=16$, start $9$. Which readings are possible, and with what probability?
>>> soluzione
**The distance.** $\tfrac{128}{16}=8$: readings $0,8,16,\dots,120$.
---
**The probabilities.** There are $16$ readings with probability $\tfrac1{16}$. The start $9$ does not appear.
:::

::: esercizio Period from three readings [base]
With $N=256$ the readings $96$, $160$ and $32$ come out. What is the most likely step?
>>> soluzione
**The common divisor.** $\gcd(96,160,32,256)=32$.
---
**The step.** $\tfrac{256}{32}=8$. It could also be a multiple of $8$, if the readings had all been unlucky; another reading makes it clear.
:::

::: esercizio Fraction of useful readings [medio]
A reading $k\tfrac Nr$ reveals $r$ alone if $k$ and $r$ have no common factors. What is the probability for $r=7$, $r=12$ and $r=16$?
>>> soluzione
**Seven.** $1,\dots,6$ are fine: $\tfrac67\approx86\%$.
---
**Twelve.** $1,5,7,11$: $\tfrac4{12}\approx33\%$.
---
**Sixteen.** The odd ones: $\tfrac8{16}=50\%$. What counts is how many different prime factors $r$ has, and how small they are.
:::

::: esercizio Superposition of two positions [medio]
The state is $\tfrac1{\sqrt2}\bigl(\ket0+\ket d\bigr)$ in a register of $N$ places. Compute the probability of the reading $y$. What is read for $d=\tfrac N2$?
>>> soluzione
**The amplitude.** $\tfrac1{\sqrt{2N}}\bigl(1+e^{2\pi i\,dy/N}\bigr)$.
---
**The probability.** $\tfrac1{2N}\bigl(2+2\cos\tfrac{2\pi dy}N\bigr)=\tfrac2N\cos^2\tfrac{\pi dy}N$: a gentle wave, instead of sharp peaks. Many beats are needed to have narrow peaks.
---
**With $d=\tfrac N2$.** $\cos^2\tfrac{\pi y}2$ is $1$ for even $y$ and $0$ for odd $y$: only the even ones come out.
:::

::: esercizio Translation and phases [avanzato]
Prove that shifting any state by $s$ places, $\ket x\to\ket{x+s}$ wrapping around, multiplies the transformed amplitude of $\ket y$ by $e^{2\pi i\,sy/N}$. What follows for the probabilities?
>>> soluzione
**The calculation.** If the amplitudes are $a_x$, the shifted ones are $a_{x-s}$. The transformed amplitude is $\tfrac1{\sqrt N}\sum_xa_{x-s}e^{2\pi i\,xy/N}$.
---
**The change of name.** With $x=u+s$ it becomes $e^{2\pi i\,sy/N}\cdot\tfrac1{\sqrt N}\sum_ua_ue^{2\pi i\,uy/N}$. Wrapping around is allowed, because adding $N$ to $x$ adds $y$ whole turns.
---
**The probabilities.** The factor has modulus $1$: they all stay the same, for any state. $\square$
:::

## Did you get it? {#domande}

::: domanda Information lost about the origin
Which information about the rhythm is lost by reading after the transform?
( ) The step. | The step decides where the peaks are.
(x) The position of the first beat. | It ends up in the phases, which probabilities ignore.
( ) None: the transform can be inverted. | It can be inverted as long as nobody measures.
:::

::: domanda Distance between the maxima and period
The step of the rhythm is halved. What happens to the peaks?
( ) They stay the same, only higher. | The place where they are changes too.
( ) They double, at half the distance. | That is what happens to the beats.
(x) They become half as many, at twice the distance. | The distance is $\tfrac Nr$, and the possible readings are $r$.
:::

::: domanda Nature of the quantum advantage
In what sense is the quantum transform faster than the ordinary one?
(x) It transforms the amplitudes of a state with very few gates, and offers one random reading. | It is useful when one reading is enough, as for finding a step.
( ) In none, because $N$ gates are needed anyway. | About $\tfrac{n^2}2$ are enough.
( ) It gives the same $N$ numbers with fewer operations. | The numbers stay in the amplitudes, and cannot be read from there.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- $\mathrm{QFT}\ket x$ has equal amplitudes and phases that advance by $\tfrac xN$ of a turn at each term.
- A rhythm of step $r$ becomes a comb of peaks at distance $\tfrac Nr$, and the start disappears from the readings.
- A few readings give the step with a greatest common divisor.
- The transformed amplitudes stay in the state, and each reading delivers a single frequency.
:::

**Before this lesson**: [Simon's algorithm](unit:deutsch-jozsa-e-bernstein-vazirani-4); [Parseval's identity and sampling](unit:serie-di-potenze-e-di-fourier-4), for the transform on numbers.

**After this lesson**: [Matrix and product form](unit:trasformata-di-fourier-quantistica-2).

**Further reading**: N. D. Mermin, *Quantum Computer Science*, sections 3.4 and 3.5; D. Coppersmith, “An approximate Fourier transform useful in quantum factoring”, 1994.

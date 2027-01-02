---
unit: costo-degli-algoritmi-4
titolo: Experimental measurement of performance
sottotitolo: From the stopwatch to the exponent: experiments that double, hidden squares, and the point where it pays to stop
volume: Logimachina, galaxy of computer science
applica: formalismo esempi esercizi
---
## The problem {#problema}

::: problema Slow loading of a video game
A famous game, played by millions of people, took six minutes to load. For years people blamed complicated calculations or the network. In $2021$ an enthusiast, without having the source code, looked at **where** the program spent its time. He discovered two innocent loops that read a list of sixty-three thousand objects making almost two billion comparisons. He fixed them, and the wait went down to less than two minutes. How does one find a mistake like that?
:::

With theory you know what to expect; with measurement you discover what happens. When the two disagree, there is something to learn.

## The idea in words {#idea}

::: idea The doctor and the thermometer
A doctor does not operate at the first pain. He asks questions, measures, narrows down: where, when, for how long. Then he treats **one** point, and measures again to see whether it helped. Whoever makes a program fast does the same. Intuition about where the time is lost is almost always wrong, even for the person who wrote the program.
:::

The most instructive measurement costs little: run the program on data of size $n$, $2n$, $4n$, and look at **the ratio** between the times. The ratio reveals the exponent, and the exponent says whether the problem is in the algorithm or in the machine.

The analogy has two limits.

- A patient is unique. A program can be run a hundred times in equal conditions, and repeated measurements are the first instrument against noise.
- A thermometer barely disturbs the patient. Measuring a program slows it down, and on very short pieces one mostly measures the stopwatch.

## The guided experiment {#esperimento}

::: previsione Exponent estimated from the times
A program takes $0.5$ seconds for $n=10\,000$, $1.4$ for $20\,000$, $4.0$ for $40\,000$. Which growth best describes the measurements?
( ) $n$
(x) $n^{1.5}$
( ) $n^2$
( ) $2^n$
>>> esito
The ratios are $2.8$ and $2.86$. The exponent is $\log_22.8\approx1.5$: every doubling multiplies the time by $2^{1.5}\approx2.83$. With $80\,000$ we expect about $11.3$ seconds, and trying it is the right way to check the hypothesis.
:::

::: laboratorio programma
{"visite":true,"scelte":[{"nome":"duplicates, by pairs","codice":["v = [3, 1, 4, 1, 5, 9, 2, 6]","repeats = 0","for i in range(len(v)):","    for j in range(i):","        if v[i] == v[j]:","            repeats = repeats + 1","print(repeats)"]},{"nome":"duplicates, with a dictionary","codice":["v = [3, 1, 4, 1, 5, 9, 2, 6]","repeats = 0","seen = {}","for x in v:","    if x in seen:","        repeats = repeats + 1","    seen[x] = True","print(repeats)"]},{"nome":"a hidden square","codice":["queue = [1, 2, 3, 4, 5, 6, 7, 8]","moved = 0","while len(queue) > 0:","    x = queue.pop(0)","    moved = moved + len(queue)","print(moved)"]}]}
---
The numbers next to the lines say how many times each has been run. Which is the hottest line of each program? Mentally add eight more numbers: which counts double, which quadruple?
:::

In the third program every line runs eight times or little more, and the count looks innocent. The work is **inside** `pop(0)`, which moves all the others: $7+6+\dots+0=28$. Counting the lines is useful, knowing how much each costs is more so.

## The formalism {#formalismo}

::: metodo Doubling experiment
1. We prepare a generator of data of size $n$, of the kind the program will really meet.
2. We measure for $n,2n,4n,\dots$, several times each, and keep the **minimum**: noise can only lengthen.
3. We calculate $\log_2\tfrac{T(2n)}{T(n)}$ and see where it settles.
4. We make a prediction for the next size, and put it to the test.
:::

::: lettura A straight line among the logarithms
{"w":400,"h":224,"items":[{"t":"line","p":[58,196,348,196],"c":"muted","w":1.6},{"t":"line","p":[58,196,58,24.0],"c":"muted","w":1.6},{"t":"line","p":[116,196,116,201],"c":"muted","w":1.6},{"t":"text","p":[116,216],"s":"1k","c":"muted","size":13},{"t":"line","p":[174,196,174,201],"c":"muted","w":1.6},{"t":"text","p":[174,216],"s":"2k","c":"muted","size":13},{"t":"line","p":[232,196,232,201],"c":"muted","w":1.6},{"t":"text","p":[232,216],"s":"4k","c":"muted","size":13},{"t":"line","p":[290,196,290,201],"c":"muted","w":1.6},{"t":"text","p":[290,216],"s":"8k","c":"muted","size":13},{"t":"line","p":[58,176.0,53,176.0],"c":"muted","w":1.6},{"t":"line","p":[58,141.0,53,141.0],"c":"muted","w":1.6},{"t":"line","p":[58,106.0,53,106.0],"c":"muted","w":1.6},{"t":"line","p":[58,71.0,53,71.0],"c":"muted","w":1.6},{"t":"line","p":[58,36.0,53,36.0],"c":"muted","w":1.6},{"t":"poly","pts":[[87.0,192.7],[319.0,30.3]],"c":"force2","w":2.6,"parte":"y"},{"t":"circle","p":[116,173.0,5],"c":"ax","parte":"y"},{"t":"circle","p":[174,130.0,5],"c":"ax","parte":"y"},{"t":"circle","p":[232,92.0,5],"c":"ax","parte":"y"},{"t":"circle","p":[290,50.0,5],"c":"ax","parte":"y"},{"t":"line","p":[174,131.8,232,131.8],"c":"force","w":2.4,"parte":"p"},{"t":"line","p":[232,131.8,232,91.20000000000002],"c":"force","w":2.4,"parte":"p"},{"t":"text","p":[203.0,149.8],"s":"1","c":"force","size":15,"parte":"p"},{"t":"text","p":[241,117.80000000000001],"s":"p = 2","c":"force","size":15,"a":"start","parte":"p"},{"t":"text","p":[66,22],"s":"log T","c":"muted","size":14,"a":"start"},{"t":"text","p":[352,201],"s":"log n","c":"muted","size":14,"a":"start"}]}
---
$$T(n)\approx c\,n^{p}\quad\Longrightarrow\quad\parte{y}{\log T}=\parte{p}{p}\,\log n+\parte{c}{\log c}$$

[y] $\log T$ : the measured time, on an axis where every mark is worth double
[p] $p$ : the slope: how much the time rises for every doubling of $n$
[c] $\log c$ : the height of the line: it depends on the machine and the language
:::

With many measurements we look for the line that follows them best, that is we make a **regression** on the logarithms. Two cautions. An $n\log n$ appears as an exponent slightly greater than $1$, which decreases slowly: $1.14$ around a thousand, $1.07$ around a million. And a sudden jump usually comes from the machine: the data have left the cache, or the memory.

::: laboratorio crescita
{"vista":"curve","curve":["lineare","nlogn","quadrato"],"n":4096,"logaritmi":true}
---
With logarithmic axes the curve of $n\log n$ looks like a straight line. How does it differ from that of $n$? Up to which $n$ can one go, with each, within the steps indicated?
:::

::: legge Amdahl's law
If a part of the program takes the fraction $q$ of the time and is made $s$ times faster, the whole program speeds up by

$$\frac1{(1-q)+\tfrac qs}\;<\;\frac1{1-q}.$$

This is **Amdahl's law**, stated by Gene Amdahl in $1967$.
:::

With $q=0.1$ not even an infinite speed gains more than $11\%$. With $q=0.7$ we can get to $3.3$ times. First we measure $q$, then decide whether it is worth it. An instrument that measures the time of every function is called a **profiler**, and almost every language has one.

::: approfondimento Fix of the GTA Online loading time
The enthusiast of the initial problem calls himself T0ST. He noticed that during the wait a single core of the processor was busy and that the network was silent. With a profiler he interrupted the program hundreds of times, and almost always found it at the same point. The first loop read ten megabytes of text one number at a time, and every reading began by measuring the length of **all the remaining text**. The second put every object in a list after checking, one by one, that it was missing, while the objects were all different. Two squares, probably written when the objects were a few dozen. He published analysis and remedy; the producer confirmed, corrected the game and paid him ten thousand dollars. The code had stayed that way for seven years.
:::

## Worked examples {#esempi}

::: esempio Cost of the repeated comparisons
In the game the objects were $63\,000$, and every new arrival was compared with all the previous ones. How many comparisons? How much is gained with a hash table? And if the check were useless?

**By pairs.** $\tfrac{63\,000\cdot62\,999}2\approx1.98\cdot10^9$.

**With the table.** About $63\,000$ checks, a few comparisons each: thirty thousand times fewer.

**Without the check.** The objects are different by construction: the fastest fix is removing the work. Before speeding something up we ask whether it is needed.
:::

::: esempio Choice of the part to optimise
A program lasts $100$ seconds: $70$ reading the file, $25$ calculating, $5$ drawing. You have a week. Is it better to make the calculation ten times faster or the reading twice?

**The calculation.** $70+2.5+5=77.5$ seconds: $1.29$ times.

**The reading.** $35+25+5=65$ seconds: $1.54$ times.

**The lesson.** A modest improvement at the right point beats a splendid one at the wrong point. Afterwards, we measure again: the fractions have changed.
:::

The program repeats the doubling experiment counting operations in place of seconds, so the result is the same on every machine. Three ways of removing duplicates, and the exponent found with the best line.

```python Finding the exponent
import random
from math import exp, log

def by_pairs(v):
    unique, c = [], 0
    for x in v:
        for y in unique:
            c += 1
            if x == y:
                break
        else:
            unique.append(x)
    return c

def by_sorting(v):
    c = 0

    def sort(v):
        nonlocal c
        if len(v) < 2:
            return v
        a, b, w = sort(v[: len(v) // 2]), sort(v[len(v) // 2 :]), []
        while a and b:
            c += 1
            w.append(a.pop() if a[-1] >= b[-1] else b.pop())
        return a + b + w[::-1]

    sort(v)
    return c + len(v) - 1

def with_table(v):
    m, c = 2 * len(v), 0
    slots = [None] * m
    for x in v:
        k = hash(x) % m
        while slots[k] is not None and slots[k] != x:
            k, c = (k + 1) % m, c + 1
        slots[k], c = x, c + 1
    return c

def line(measures):
    P = [(log(n), log(t)) for n, t in measures]
    mx, my = (sum(p[i] for p in P) / len(P) for i in (0, 1))
    p = sum((x - mx) * (y - my) for x, y in P) / sum((x - mx) ** 2 for x, _ in P)
    return p, exp(my - p * mx)

random.seed(2021)
for f in (by_pairs, by_sorting, with_table):
    measures = [(n, f([random.randrange(10**9) for _ in range(n)])) for n in (250, 500, 1000, 2000)]
    p, c = line(measures)
    print(f"{f.__name__:12}", *(f"{t:8}" for _, t in measures), f"  n^{p:.2f}  ->  {c * 63_000**p:.1e}")
>>> uscita
by_pairs        31125   124750   499500  1999000   n^2.00  ->  2.0e+09
by_sorting       1944     4352     9747    21392   n^1.15  ->  1.2e+06
with_table        409      760     1531     2970   n^0.96  ->  8.1e+04
```

The last column is the prediction for the sixty-three thousand objects of the game: two billion, a million, less than a hundred thousand. Four small measurements were enough to see it coming.

## Common mistakes {#errori}

::: errore Single measurement
The first run loads files, fills the cache, wakes the processor. We repeat, discard the first, look at how much the others oscillate. A difference smaller than the oscillation is noise.
:::

::: errore Optimisation of an irrelevant part
An elegant line becomes unreadable to gain a thousandth of the total. First we write clearly and correctly; we measure; we complicate only where the numbers ask for it.
:::

::: errore Unrepresentative test data
Random, short data without repetitions hide the cases in which things go badly: sorted files, all equal values, very long texts. We also measure the worst plausible case.
:::

## Exercises {#esercizi}

::: esercizio Exponents of three series of measurements [base]
For $n=1,2,4,8$ thousand we measure: $A$: $10,41,159,642$ ms; $B$: $6,12,25,49$; $C$: $3,24,190,1540$. Find the exponents and predict the times for $16$ thousand.
>>> soluzione
**A.** Ratios $4.1$, $3.9$, $4.0$: $p=2$, about $2570$ ms.
---
**B.** Ratios around $2$: $p=1$, about $98$ ms.
---
**C.** Ratios $8$, $7.9$, $8.1$: $p=3$, about $12$ seconds.
:::

::: esercizio Application of Amdahl's law [base]
A function takes $40\%$ of the time. You make it $4$ times faster: by how much does the program speed up? What gain is impossible to exceed?
>>> soluzione
**The gain.** $\tfrac1{0.6+0.1}\approx1.43$.
---
**The ceiling.** $\tfrac1{0.6}\approx1.67$, even with an instantaneous function.
:::

::: esercizio Repeated string concatenation [medio]
A program builds a text by adding one letter at a time with `text = text + c`, and every sum copies everything. How many letters are copied for a text of $n$? And collecting the letters in a list and joining them at the end? For $n=10^6$?
>>> soluzione
**One at a time.** $1+2+\dots+n=\tfrac{n(n+1)}2$: $5\cdot10^{11}$ copies.
---
**With the list.** The additions cost a fixed amortised number, and the final joining copies $n$ letters: a few million in all.
---
**Remark.** Certain languages notice the case and remedy it by themselves, sometimes. Relying on it is a risk: we write the healthy version.
:::

::: esercizio Apparent exponent of $n\log n$ [medio]
For $T(n)=c\,n\log_2n$ calculate $\log_2\tfrac{T(2n)}{T(n)}$ with $n=2^{10}$ and $n=2^{20}$. Can you tell $n\log n$ from $n^{1.07}$ by looking at measurements between $2^{10}$ and $2^{20}$?
>>> soluzione
**The calculation.** $\tfrac{T(2n)}{T(n)}=2\,\tfrac{\log_2n+1}{\log_2n}$. With $\log_2n=10$: $1+\log_21.1\approx1.138$. With $20$: $1+\log_21.05\approx1.070$.
---
**The comparison.** Between the two ends $n\log n$ grows by $2^{10}\cdot2=2048$ times. $n^{1.07}$ grows by $2^{10.7}\approx1663$. The gap is $23\%$ over a factor of two thousand.
---
**The answer.** With measurements precise to one per cent yes, by looking at whether the exponent **decreases**. With noisy times almost never: the analysis of the code decides.
:::

::: esercizio Minimum of repeated measurements [avanzato]
Every measurement is the true time $\tau$ plus a random, positive delay, which with probability $\tfrac15$ is less than $0.01\,\tau$. How many repetitions are needed for the **minimum** to be within $1\%$ of $\tau$ with probability at least $0.99$? Why would the average be a bad choice, if the delays are at times enormous?
>>> soluzione
**The probability.** The minimum misses the target only if all the $r$ measurements miss it: $(\tfrac45)^r$.
---
**How many.** $(\tfrac45)^r\le0.01$ gives $r\ge\tfrac{\ln100}{\ln1.25}\approx20.6$: twenty-one.
---
**The average.** It converges to $\tau$ plus the average delay, which is a fixed error: repeating more leaves it as it is. And a single enormous delay shifts the average of many measurements. The minimum improves at every trial and ignores accidents. If instead we care about the wait of those who use the program, delays are part of it, and we look at the median and the slow cases.
:::

## Did you get it? {#domande}

::: domanda First step of an optimisation
A program is too slow. What is the first step?
( ) Buying a faster machine. | With a quadratic cost the relief is short-lived.
( ) Rewriting the most complicated part in another language. | It might take a hundredth of the time.
(x) Measuring how much time each part takes, and how it grows. | The right point is treated, and we know how much can be gained.
:::

::: domanda Growth inferred from doubling
Doubling the data the time goes from $3$ to $12$ seconds, then to $47$. The code has a single loop, with one line inside. What do you suspect?
( ) That a single loop always costs $n^2$. | It costs as much as the sum of the costs of its rounds.
(x) That the line hides a loop proportional to $n$. | A search in a list, a copy, a `pop(0)`.
( ) That the machine is faulty. | A stable ratio of four is too regular for a fault.
:::

::: domanda Maximum achievable gain
A part that takes $20\%$ of the time becomes instantaneous. The program speeds up by at most
( ) as much as one likes. | The other $80\%$ always remains.
( ) $5$ times. | It would be the opposite case, with $80\%$ removed.
(x) $1.25$ times. | $\tfrac1{1-0.2}$.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- We measure for $n,2n,4n$ and look at the ratio: it reveals the exponent.
- A line can hide a loop; the profiler says which.
- The gain is limited by the part that stays as it is: $\tfrac1{1-q}$.
- First a correct and clear program, then the measurements, then the changes.
:::

**Before this lesson**: [Recurrences and the master theorem](unit:costo-degli-algoritmi-3), [Regression, calibration, uncertainty](unit:ortogonalita-e-minimi-quadrati-4).

**After this lesson**: [Greedy algorithms](unit:progettazione-di-algoritmi-1). The effect of memory is measured in [Memory and performance limits](unit:memoria-e-cache-4).

**Further reading**: T0ST, *How I cut GTA Online loading times by 70%*, 2021; R. Sedgewick and K. Wayne, *Algorithms*, the section on the analysis of algorithms.

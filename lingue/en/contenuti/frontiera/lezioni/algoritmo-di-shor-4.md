---
unit: algoritmo-di-shor-4
titolo: Resource estimates for RSA
sottotitolo: From the circuit on paper to the machine it would take, and what is done in the meantime
volume: Quantumbra, galaxy of quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Experimental demonstrations and their limits
Shor's algorithm dates from 1994. In 2001 a machine factored $15$, in 2012 another factored $21$, with circuits shortened on purpose for those numbers. The RSA keys in use have $2048$ bits, that is $617$ digits. Is there reason to worry?
:::

The number factored is a very poor measure of progress. A circuit for $15$ with imperfect qubits can be made with a few gates; one for $2048$ bits requires billions of gates **without errors**, and hence a machine of a different type, which corrects its own faults while computing. Between the two a ladder to climb one step at a time is missing. Without error correction one stops a little beyond $21$; when it works well, the large numbers will come quickly.

The useful question is another: how big must that machine be? And how long does it take to change the locks?

## The idea in words {#idea}

::: idea The bridge and the river
To cross a wide river spans, pylons and concrete are needed. With half of the concrete one gets a stump over the water, and nobody crosses. The day the bridge is finished everyone crosses, and those who live on the other bank should have thought about it earlier.
:::

The construction of a machine that breaks keys is therefore measured in corrected qubits, gates run and hours of operation. The largest number already factored says nothing, like the length of the stump.

The analogy has two limits.

- A bridge under construction can be seen. A machine could be finished without anyone announcing it.
- Whoever crosses tomorrow does not change the past. A message recorded today, on the other hand, can be read when the machine exists.

## The guided experiment {#esperimento}

The laboratory compares the work needed for an RSA key with the best ordinary method and with Shor's algorithm. The quantum durations count Toffoli gates run one after the other on already corrected qubits.

::: previsione Effect of doubling the key
An administrator proposes to defend against it by moving from $2048$-bit keys to $4096$-bit keys. By how much does the work of someone using Shor's algorithm lengthen?
( ) By billions of times.
( ) By $2048$ times.
(x) By about eight times.
( ) Not at all.
>>> esito
The gates grow as the cube of the bits: $2^3=8$. Against ordinary methods the same move is worth a factor of almost a thousand billion. Lengthening RSA keys, in front of a quantum machine, buys a few days.
:::

::: laboratorio periodo
{"vista":"chiave","bit":2048,"ritmo":5}
---
With what speed in Toffoli gates does a $2048$-bit key take a day? And a year? Then bring the key to $8192$ bits: how much do qubits, gates and duration grow? Compare with the growth of the ordinary method.
:::

The ordinary curve is a rough estimate, obtained from the growth of the method and from a known case: $2700$ processor-years for an $829$-bit key, factored in 2020.

## The formalism {#formalismo}

Craig Gidney and Martin Ekerå counted in 2019 the resources for a number of $b$ bits, with an optimised circuit. The formulas count **logical** qubits, that is already corrected ones, and Toffoli gates.

::: legge Resources for an RSA key
For $b$ bits about $3b$ logical qubits and about $0.3\,b^3$ Toffoli gates are enough. The best ordinary method, the number field sieve, requires work proportional to $\exp\bigl(1.92\,(\ln n)^{1/3}(\ln\ln n)^{2/3}\bigr)$.
:::

::: lettura Two different growths
{"w":460,"h":232,"items":[{"t":"line","p":[52.0,178.0,447.6,178.0],"c":"muted","w":1.4},{"t":"line","p":[52.0,178.0,52.0,29.8],"c":"muted","w":1.4},{"t":"poly","pts":[[103.5,163.8],[109.1,160.1],[114.7,156.7],[120.3,153.4],[125.8,150.3],[131.4,147.4],[137.0,144.5],[142.6,141.8],[148.2,139.1],[153.8,136.6],[159.3,134.1],[164.9,131.7],[170.5,129.4],[176.1,127.1],[181.7,125.0],[187.2,122.8],[192.8,120.7],[198.4,118.7],[204.0,116.7],[209.6,114.8],[215.1,112.9],[220.7,111.0],[226.3,109.2],[231.9,107.4],[237.5,105.6],[243.1,103.9],[248.6,102.2],[254.2,100.5],[259.8,98.9],[265.4,97.2],[271.0,95.7],[276.5,94.1],[282.1,92.5],[287.7,91.0],[293.3,89.5],[298.9,88.0],[304.4,86.6],[310.0,85.2],[315.6,83.7],[321.2,82.3],[326.8,80.9],[332.4,79.6],[337.9,78.2],[343.5,76.9],[349.1,75.6],[354.7,74.3],[360.3,73.0],[365.8,71.7],[371.4,70.4],[377.0,69.2],[382.6,68.0],[388.2,66.7],[393.7,65.5],[399.3,64.3],[404.9,63.1],[410.5,62.0],[416.1,60.8],[421.7,59.6],[427.2,58.5],[432.8,57.4],[438.4,56.2]],"c":"force2","w":3.2,"parte":"o"},{"t":"poly","pts":[[116.4,172.1],[121.8,171.7],[127.1,171.3],[132.5,171.0],[137.9,170.6],[143.2,170.3],[148.6,170.0],[154.0,169.8],[159.3,169.5],[164.7,169.3],[170.1,169.0],[175.4,168.8],[180.8,168.6],[186.2,168.4],[191.5,168.2],[196.9,168.0],[202.3,167.8],[207.6,167.6],[213.0,167.4],[218.4,167.3],[223.7,167.1],[229.1,167.0],[234.5,166.8],[239.8,166.7],[245.2,166.5],[250.6,166.4],[255.9,166.2],[261.3,166.1],[266.7,166.0],[272.0,165.9],[277.4,165.7],[282.8,165.6],[288.1,165.5],[293.5,165.4],[298.9,165.3],[304.2,165.2],[309.6,165.1],[315.0,164.9],[320.3,164.8],[325.7,164.7],[331.1,164.6],[336.4,164.6],[341.8,164.5],[347.2,164.4],[352.5,164.3],[357.9,164.2],[363.3,164.1],[368.6,164.0],[374.0,163.9],[379.4,163.8],[384.7,163.8],[390.1,163.7],[395.5,163.6],[400.8,163.5],[406.2,163.4],[411.6,163.4],[416.9,163.3],[422.3,163.2],[427.7,163.1],[433.0,163.1],[438.4,163.0]],"c":"force","w":3.2,"parte":"q"},{"t":"text","p":[232.3,57.1],"s":"ordinary method","size":15,"c":"force2","a":"end","parte":"o"},{"t":"text","p":[438.4,146.0],"s":"quantum period","size":15,"c":"force","a":"end","parte":"q"},{"t":"line","p":[240.4,178.0,240.4,37.6],"c":"accent","w":1.6,"dash":true,"parte":"c"},{"t":"text","p":[240.4,200],"s":"2048","size":14.5,"c":"accent","parte":"c"},{"t":"text","p":[146.2,200],"s":"1024","size":13.5,"c":"muted"},{"t":"text","p":[428.8,200],"s":"4096","size":13.5,"c":"muted"},{"t":"text","p":[16,18],"s":"years of work","size":14,"c":"muted","a":"start"},{"t":"text","p":[245.2,222],"s":"bits of the key","size":14,"c":"muted"}]}
---
$$\parte{o}{e^{1.92\,(\ln n)^{1/3}(\ln\ln n)^{2/3}}}\qquad\text{against}\qquad\parte{q}{0.3\,b^3}$$

[o] ordinary : from $2048$ to $4096$ bits it grows almost a thousand billion times
[q] quantum : from $2048$ to $4096$ bits it grows eight times
[c] $2048$ : the most common length today
:::

**From logical to real qubits.** A computation with $2.6$ billion gates on six thousand qubits succeeds only if each step of each qubit errs less than once in ten thousand billion. Real qubits err once in a thousand. Correction bridges the distance by making many real qubits work for each logical one, and the numbers read in newspapers are those:

| Estimate | Target | Logical qubits | Toffoli gates | Real qubits | Duration |
|---|---|---|---|---|---|
| Gidney, Ekerå, 2019 | RSA $2048$ | $6200$ | $2.6\cdot10^9$ | $20$ million | $8$ hours |
| Gidney, 2025 | RSA $2048$ | $1400$ | $6.5\cdot10^9$ | less than a million | less than a week |
| Babbush and others, 2026 | elliptic curve $256$ | $1200$ | $9\cdot10^7$ | less than half a million | minutes |

They are estimates on machines that do not exist, with precise assumptions on the quality of the qubits. In six years the number of real qubits for RSA has fallen twenty times, without anyone building anything: algorithms and codes have improved. Whoever reads this table some time from now should look for a more recent row.

**The discrete logarithm.** Digital signatures and key exchanges often use another problem: given $g$ and $y=g^x$, find $x$. This too is a period. The function $f(s,t)=g^sy^{-t}$ stays the same when $x$ is added to $s$ and $1$ to $t$: the step is a pair of numbers, and two transformed registers reveal it. On **elliptic curves** keys are shorter, $256$ bits, and precisely for this reason they fall to a smaller machine than the one needed for RSA.

::: legge Time condition for migration
If data must stay secret for $s$ years, changing the systems takes $m$ years, and the machine arrives in $q$ years, then with $s+m>q$ it is already late: part of the messages recorded today will be read while still important.
:::

::: approfondimento Post-quantum cryptography
Secret-key ciphers hold, because against them only [the search](unit:algoritmo-di-grover-4) is left. Public-key ones must be replaced with problems in which nobody has found a hidden period, such as certain [lattices of points](unit:crittografia-su-reticoli-1) in many dimensions. In August 2024 NIST published the first three standards, one for exchanging keys and two for signing. On 30 December 2026 it brought the calendar forward: the most common elliptic curves forbidden in its standards after 2027, RSA discouraged after 2028, every vulnerable system to be abandoned by 2032. A [later lesson](unit:standard-e-migrazione-post-quantum-1) explains how these reckonings are made. The new systems run on today's computers, without any quantum machine.
:::

## The proofs {#dimostrazione}

**Where the cube comes from.** An exponent of $2b$ bits commands $2b$ [modular multiplications](unit:algoritmo-di-shor-2). Each multiplication, done as at school, adds $b$ times a number of $b$ bits. A reversible addition costs about $b$ Toffoli for computing the carries. In all $2b\cdot b\cdot b$, up to a constant factor, which optimisations reduce: shorter exponents, more bits processed together by reading from tables, approximate carries. They reach $0.3\,b^3$. $\square$

**The period of the logarithm.** Let $y=g^x$, and $f(s,t)=g^sy^{-t}=g^{s-xt}$. Then $f(s+x,t+1)=g^{s+x-xt-x}=f(s,t)$. Conversely $f(s,t)=f(s',t')$ requires $s-xt$ and $s'-xt'$ to be equal modulo the period $r$ of $g$. The pairs with the same value thus form a lattice of step $(x,1)$, plus the multiples of $r$ in each direction. Transforming both registers we read pairs $(k,l)$ tied by $kx+l\equiv0\pmod r$: from a single one, if $k$ is invertible, we get $x\equiv-l\,k^{-1}$. $\square$

## Worked examples {#esempi}

::: esempio Resources for a $2048$-bit key
With the 2019 formulas, how many logical qubits and how many Toffoli? How long does it take at a hundred thousand Toffoli per second?

**The qubits.** $3\cdot2048=6144$, about $6200$ with the small corrections.

**The gates.** $0.3\cdot2048^3\approx2.6\cdot10^9$.

**The duration.** $2.6\cdot10^4$ seconds, a little more than seven hours. A hundred thousand per second is the speed imagined for superconducting machines; with ions or atoms they would be hundreds of times slower, and the hours would become months.
:::

::: esempio Long-term confidentiality
A hospital keeps records that must stay confidential for $30$ years, and takes $8$ years to change its systems. When should it start, if the machine arrived in $20$ years?

**The calculation.** $s+m=38$, greater than $20$: with that prediction it should have started $18$ years ago.

**What is saved.** Everything transmitted after the change. The data already intercepted stay exposed, and no update can call them back.

**The reading.** The date of the machine is uncertain. The duration of the secret and that of the change are known, and are enough to decide.
:::

::: esempio Discrete logarithm modulo $23$
Modulo $23$, with $g=5$ of period $22$, $y=8$. The machine gives the pair $k=3$, $l=4$. What is $x$?

**The equation.** $3x+4\equiv0\pmod{22}$, that is $3x\equiv18$.

**The inverse.** $3\cdot15=45\equiv1$: $x\equiv15\cdot18=270\equiv6$.

**The check.** $5^6=15\,625=679\cdot23+8$. Right.
:::

```python Resources for a key, and when to move
from math import exp, log, log2

def quantum(b):
    """Logical qubits and Toffoli gates according to Gidney and Ekerå, 2019."""
    return 3 * b + 0.002 * b * log2(b), 0.3 * b**3 + 0.0005 * b**3 * log2(b)

def ordinary(b):
    """Processor-years, in proportion to the 2700 spent for 829 bits."""
    def L(b):
        x = b * log(2)
        return (64 / 9 * x) ** (1 / 3) * log(x) ** (2 / 3)
    return 2700 * exp(L(b) - L(829))

print("  bits   qubits   Toffoli   hours   ordinary years")
for b in (1024, 2048, 3072, 4096):
    q, t = quantum(b)
    print(f"{b:6} {q:8.0f}  {t:8.2g}  {t / 1e5 / 3600:6.1f}   {ordinary(b):.1g}")

_, t = quantum(2048)
for name, rate in (("superconductors", 1e5), ("ions or atoms", 1e3)):
    print(f"{name:16} {rate:8.0f} Toffoli per second: {t / rate / 86400:6.1f} days")

for secret, change, machine in ((30, 8, 20), (1, 5, 10), (10, 5, 15)):
    margin = machine - secret - change
    print(f"secret {secret:2} + change {change} against {machine}: margin {margin:+} years")
>>> uscita
  bits   qubits   Toffoli   hours   ordinary years
  1024     3092   3.3e+08     0.9   5e+05
  2048     6189   2.6e+09     7.3   6e+14
  3072     9287   8.9e+09    24.6   2e+21
  4096    12386   2.1e+10    58.4   5e+26
superconductors    100000 Toffoli per second:    0.3 days
ions or atoms        1000 Toffoli per second:   30.4 days
secret 30 + change 8 against 20: margin -18 years
secret  1 + change 5 against 10: margin +4 years
secret 10 + change 5 against 15: margin +0 years
```

The two speeds in the table are plausible orders of magnitude, and change the duration from hours to months. The two resource columns stay the same for any technology.

## Common mistakes {#errori}

::: errore Progress measured by the factored number
The demonstrations on $15$ and $21$ used simplified circuits, often already knowing the period. With that trick any number can be “factored”, even one of thousands of digits. What counts are corrected qubits and reliable gates.
:::

::: errore Confusion between physical and logical qubits
A machine with six thousand real qubits is very far from breaking a key. Hundreds or thousands are needed for each logical qubit, and they must err less than a certain threshold.
:::

::: errore Postponement of the migration
Messages can be recorded today and read tomorrow. For long-lived secrets the date that counts is that of the interception.
:::

## Exercises {#esercizi}

::: esercizio Resources for $3072$ and $4096$ bits [base]
With the approximate formulas, how many Toffoli are needed for $3072$ bits? How many times more than for $2048$?
>>> soluzione
**The gates.** $0.3\cdot3072^3\approx8.7\cdot10^9$.
---
**The ratio.** $1.5^3=3.375$. The logical qubits grow by half: $9216$.
:::

::: esercizio Duration and speed of the Toffoli gates [base]
The 2025 estimate uses $6.5\cdot10^9$ Toffoli. How many per second does a duration of five days correspond to?
>>> soluzione
**The seconds.** $5\cdot86\,400=432\,000$.
---
**The rate.** $\tfrac{6.5\cdot10^9}{432\,000}\approx15\,000$ per second. Fewer qubits, more gates, more time: it is a deliberate trade.
:::

::: esercizio Required logical error rate [medio]
A computation uses $1400$ logical qubits for $6.5\cdot10^9$ steps. What is the largest error of a logical qubit per step for the probability of reaching the end without faults to be at least $\tfrac12$?
>>> soluzione
**The occasions for error.** $1400\cdot6.5\cdot10^9=9.1\cdot10^{12}$.
---
**The condition.** $(1-p)^{9.1\cdot10^{12}}\ge\tfrac12$ gives $p\le\tfrac{\ln2}{9.1\cdot10^{12}}\approx7.6\cdot10^{-14}$.
---
**The distance.** The best real qubits err around $10^{-3}$: correction must gain ten orders of magnitude.
:::

::: esercizio Time margin for the migration [medio]
A company signs updates for cars that stay on the road for $15$ years, and takes $4$ years to change the signature system. What happens if the machine arrives in $12$ years? Is the risk the same as for someone protecting a secret?
>>> soluzione
**The calculation.** $15+4=19>12$: the cars sold up to $4$ years from now would meet the machine while still on the road.
---
**The difference.** A signature cannot be “recorded and read later”. The danger starts when someone can forge new updates, and stops by changing the key in the cars.
---
**The right question.** Can the cars already sold be updated? If the key is written in a fixed component, the calculation is the same as for secrets.
:::

::: esercizio Two-dimensional period of the discrete logarithm [avanzato]
Modulo $11$, $g=2$ has period $10$, and $y=9$. Find $x$ with $f(s,t)=2^s9^{-t}$ by looking for two pairs with the same value. Why can an ordinary machine not do this with large numbers?
>>> soluzione
**The values.** $9^{-1}\equiv5$, because $9\cdot5=45\equiv1$. $f(0,0)=1$, and $f(s,1)=2^s\cdot5$: we need $2^s\equiv9$.
---
**The search.** $2,4,8,5,10,9$: $s=6$. So $f(6,1)=f(0,0)$, the step is $(6,1)$ and $x=6$.
---
**The large numbers.** Finding two pairs with the same value, without other clues, takes about $\sqrt r$ attempts, as in [Simon's problem](unit:deutsch-jozsa-e-bernstein-vazirani-4). For a $256$-bit curve they are $2^{128}$. $\square$
:::

## Did you get it? {#domande}

::: domanda Indicators of progress
Which news would bring closest the day when an RSA key can be broken?
( ) A machine with ten thousand real qubits without correction. | After a few thousand gates the result is noise.
( ) An experiment that factors a hundred-digit number with a simplified circuit. | With the period already known it can be done with a few qubits.
(x) A hundred logical qubits that work for long with very rare errors. | It would show that correction works, and it is the missing part.
:::

::: domanda Replacement priorities
Which of these systems must be replaced first with a quantum machine in mind?
( ) A system of long passwords. | There too only the search is left.
(x) A key exchange on an elliptic curve that protects long-lived secrets. | The discrete logarithm falls to Shor, and the traffic can be recorded today.
( ) A secret-key cipher of $256$ bits. | Grover's search leaves it safe.
:::

::: domanda Elliptic curves and RSA compared
A $256$-bit elliptic-curve key and a $3072$-bit RSA key are considered equivalent against ordinary machines. And against a quantum machine?
( ) They are equivalent there too. | The equivalence holds for ordinary methods, which grow in a different way.
( ) RSA falls first, because it is older. | The age of the system is irrelevant.
(x) The elliptic curve falls first. | The work grows with the length of the key, which is twelve times shorter.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- For a key of $b$ bits about $3b$ logical qubits and $0.3\,b^3$ Toffoli are needed, and the estimates keep falling.
- Lengthening RSA keys slows the quantum machine by little.
- The discrete logarithm too is a period: elliptic curves fall to a smaller machine.
- What counts is the sum of the duration of the secret and the duration of the change; the new standards have existed since 2024.
:::

**Before this lesson**: [Continued fractions and period extraction](unit:algoritmo-di-shor-3); [The Gottesman-Knill theorem and the cost of T](unit:universalita-e-compilazione-4).

**After this lesson**: [The class BQP](unit:spazio-casualita-e-bqp-4), for the place of factoring in the map of the classes; [Surface codes](unit:correzione-degli-errori-4), for the machine that corrects its own faults; [Lattices and bases](unit:crittografia-su-reticoli-1), for the locks that take the place of RSA.

**Further reading**: C. Gidney, M. Ekerå, “How to factor 2048 bit RSA integers in 8 hours using 20 million noisy qubits”, 2021; C. Gidney, “How to factor 2048 bit RSA integers with less than a million noisy qubits”, 2025; R. Babbush and others, “Securing elliptic curve cryptocurrencies against quantum vulnerabilities”, 2026; J. A. Smolin, G. Smith, A. Vargo, “Oversimplifying quantum factoring”, 2013; NIST, *Transition to Post-Quantum Cryptography Standards*, IR 8547, 2026.

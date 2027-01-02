---
unit: standard-e-migrazione-post-quantum-1
titolo: Quantum threat and migration times
sottotitolo: Which data are already exposed, which protections hold, and why the calendar is decided before the machine
volume: Quantumbra, galaxy of quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Recordings kept for the future
A machine able to run [Shor's algorithm](unit:algoritmo-di-shor-4) on the keys in use is still missing. Nobody, however, needs it today to attack today's messages. Whoever controls a cable can copy the encrypted traffic, store it for years at a few tens of euros per terabyte, and wait. Which data, among those sent this morning, will still be important when the machine arrives?
:::

The question overturns the usual way of thinking about a danger. Usually one defends oneself when the threat appears. Here the future threat acts on the present, and the date that counts is the one on which one **stops** using the old locks.

## The idea in words {#idea}

::: idea Ink that will fade in an unknown year
An archive keeps millions of letters, each covered by a strip of black ink. The ink is excellent, and it is known that one day it will become transparent, all at once. The year is unknown. The letters are already in the hands of those who would like to read them, who can only wait. A letter that loses interest in six months is safe. One that must stay secret for thirty years is a wager. And every day others are added, until someone changes the ink.
:::

Changing the ink protects future letters. For those already delivered there is no remedy.

The analogy has two limits.

- The ink fades for all of them together. A quantum machine would break one key at a time, with hours or days of work each, and would start from the most valuable.
- Archive letters are only to be read. On the network one also **signs**, and a forged signature damages the future: the past stays as it was.

## The guided experiment {#esperimento}

Two strips on a timeline: the years in which the old systems are replaced, and those in which the last datum sent with them must stay secret. The green curve is a **supposition** about when the machine will exist, and it is moved with the last slider.

::: previsione Migration finished before the machine
Suppose the machine arrives in $2040$, and that all the systems have been changed by $2035$. The data must be kept secret for ten years. Which are safe?
( ) All of them: the work ended five years earlier.
( ) None of those sent with the old systems.
(x) Those sent up to $2030$, and those sent with the new systems.
( ) Only those sent after $2035$.
>>> esito
A datum sent in $2033$ with the old lock expires in $2043$, and from $2040$ it is readable. The border falls ten years before the machine, in $2030$. Being ahead of the machine is insufficient: one must be ahead of the machine **and** of the duration of the secret.
:::

::: laboratorio migrazione
{"vista":"orologi","migra":8,"mediana":2040,"scelte":[{"nome":"contracts, 10 years","segreto":10},{"nome":"medical records, 30 years","segreto":30},{"nome":"card numbers, 3 years","segreto":3}]}
---
For the contracts shorten the migration from eight to four years: how much does the exposed part fall? Then try with the medical records. And if the machine were delayed until $2050$, which of the three cases would change most?
:::

Card numbers are almost sheltered in every scenario. Medical records are already late, and for them every month gained counts.

## The formalism {#formalismo}

**What falls and what holds.** A machine fit to threaten cryptography would have [thousands of logical qubits](unit:algoritmo-di-shor-4) and billions of gates. With it:

| Task | In use | Effect | Remedy |
|---|---|---|---|
| exchanging keys | RSA, X25519, ECDH | falls, also for data recorded earlier | ML-KEM |
| signing | RSA, ECDSA, Ed25519 | falls, from that day on | ML-DSA, SLH-DSA |
| encrypting data | AES | holds | none |
| computing fingerprints | SHA-2, SHA-3 | holds | none |

The central column follows from two facts. Shor finds periods, and the first two tasks hide one. Against the others only [Grover's search](unit:standard-e-migrazione-post-quantum-2) is left, which in practice gains little.

::: definizione Retroactive attack
An attack is called **retroactive** when the ciphertext is recorded today and decrypted when the technique becomes available. It hits confidentiality. Authenticity instead is verified on the spot: a false signature made in $2040$ does not alter a check made in $2030$.
:::

An order of work follows: first the key exchanges, then the signatures. Exceptions are the signatures meant to last, like those on the start-up program of a car or a satellite, which nobody will be able to change later.

::: lettura Three durations on a line
{"w":440,"h":188,"items":[{"t":"arrow","p":[30.0,150,409.04,150],"c":"muted","w":2},{"t":"rect","p":[30.0,42,147.2,22],"c":"force","parte":"m"},{"t":"text","p":[30.0,34],"s":"migration","size":15,"c":"force","a":"start","parte":"m"},{"t":"rect","p":[177.2,82,184.0,22],"c":"force2","parte":"s"},{"t":"text","p":[177.2,74],"s":"secrecy","size":15,"c":"force2","a":"start","parte":"s"},{"t":"line","p":[269.2,24,269.2,158],"c":"accent","w":2.4,"dash":"6 4","parte":"q"},{"t":"text","p":[277.2,34],"s":"the machine arrives","size":15,"c":"accent","a":"start","parte":"q"},{"t":"rect","p":[269.2,122,92.0,14],"c":"accent","parte":"e"},{"t":"text","p":[367.2,134],"s":"exposed","size":14.5,"c":"accent","a":"start","parte":"e"},{"t":"line","p":[30.0,145,30.0,155],"c":"muted","w":1.6},{"t":"text","p":[30.0,174],"s":"today","size":14.5,"c":"muted","i":false},{"t":"line","p":[177.2,145,177.2,155],"c":"muted","w":1.6},{"t":"text","p":[177.2,174],"s":"m","size":14.5,"c":"muted","i":true},{"t":"line","p":[269.2,145,269.2,155],"c":"muted","w":1.6},{"t":"text","p":[269.2,174],"s":"q","size":14.5,"c":"muted","i":true},{"t":"line","p":[361.2,145,361.2,155],"c":"muted","w":1.6},{"t":"text","p":[361.2,174],"s":"m + s","size":14.5,"c":"muted","i":true}]}
---
$$\parte{m}{m}+\parte{s}{s}>\parte{q}{q}\quad\Longrightarrow\quad\parte{e}{\text{a part is exposed}}$$

[m] $m$ : the years needed to change all the systems
[s] $s$ : the years in which a datum must stay secret
[q] $q$ : the years left before the machine, the only quantity that nobody controls
[e] exposed : the period in which the last datum is readable and still counts
:::

It is the [time condition](unit:algoritmo-di-shor-4) already met with Shor, due to Michele Mosca. It tells whether there is a problem. To decide the priorities one needs to know **how large** it is.

::: legge Share of exposed data
If the use of the old systems falls in a straight line to zero in $m$ years, and $0\le q-s\le m$, the exposed part of all the data sent with those systems is

$$E=\Bigl(\frac{m+s-q}m\Bigr)^2.$$

It is $0$ if $q-s>m$, and $1$ if $s>q$.
:::

The square is good news: the final part of the migration concerns few systems. Starting from the longest-lived data improves things further.

::: metodo Order of the priorities
1. Make the inventory: where RSA and elliptic curves are used, in which programs, devices, contracts.
2. For every use estimate $s$, how long the datum matters, and $m$, how long it takes to change it.
3. Sort the uses by decreasing $s+m$. Key exchanges come before ordinary signatures.
4. Change in such a way that one can change again: the algorithm in a single place, replaceable.
:::

**The official calendars.** Whoever administers a State's networks gets ahead of the machine, and fixes a date. At the end of $2026$ the picture was this.

| Who | When | What |
|---|---|---|
| NIST, United States | end of 2027 | elliptic curves under 384 bits disallowed |
| NIST | end of 2028 | RSA and larger curves deprecated |
| NIST | end of 2032 | general prohibition of the vulnerable algorithms planned |
| European Union | end of 2026 | every Member State has started |
| European Union | end of 2030 | critical infrastructure and high-risk uses |
| European Union | 2035 | everything else, as far as feasible |

The NIST dates are from $30$ December $2026$, and bring forward others fixed only two months earlier. Verifying old signatures and opening data already protected stays allowed. These calendars change: before using them it is best to check the original.

::: approfondimento Historical duration of an algorithm replacement
Changing an algorithm seems a matter of one update. Experience says otherwise. The hash function MD5 was declared weak in $1996$, broken in $2004$, and in $2012$ the spy program Flame exploited a remnant of it, forgotten in the certificates of a service, to pass itself off as a legitimate update. SHA-1, broken on paper in $2005$, was abandoned by browsers in $2017$. Algorithms live in ticket machines, in passports, in control units, in signed contracts. The delay comes from there.
:::

## The proofs {#dimostrazione}

**The formula of the share.** Count the years from today. In year $t$ the part of the traffic still entrusted to the old systems is $1-\tfrac tm$, for $0\le t\le m$. In all, the area of a triangle: $\tfrac m2$. A datum sent in year $t$ expires in $t+s$, and is exposed if $t+s>q$, that is $t>q-s$. The exposed data form the final triangle, with base $m-(q-s)$ and height $\tfrac{m-(q-s)}m$. The ratio between the areas of two similar triangles is the square of the ratio between the bases:

$$E=\Bigl(\frac{m-(q-s)}m\Bigr)^2.\qquad\square$$

**With an uncertain date.** If of the machine one knows only the probability $P(x)$ that it exists by year $x$, a datum sent in $t$ is read in time with probability $P(t+s)$. The mean share is obtained by weighing this probability with the traffic:

$$E=\frac2m\int_0^m\Bigl(1-\frac tm\Bigr)P(t+s)\,dt.$$

It is what the laboratory computes, with an S-shaped curve for $P$. $\square$

## Worked examples {#esempi}

::: esempio Contracts to be kept confidential for ten years
Eight years to migrate, ten of secrecy, machine in thirteen years. Which share is exposed? And if the migration lasted four years?

**With eight years.** $E=\bigl(\tfrac{8+10-13}8\bigr)^2=0.39$.

**With four.** $E=\bigl(\tfrac{4+10-13}4\bigr)^2=0.06$.

**The reading.** Halving the time reduces the share by six times, and the data at stake are also half: twelve times less in quantity.
:::

::: esempio Medical records
Secrecy for thirty years, machine in thirteen. What can still be done?

**The share.** $s>q$: $E=1$. Every record sent today with the old lock, if someone records it, will be read while it still counts.

**The consequence.** The share is fixed, the quantity is open: every day of delay adds records. The key exchange is changed at once, on that service before the others.
:::

::: esempio Signature on a car's program
A car sold today accepts updates signed with a key written in an immutable component, and will stay on the road for fifteen years. The retroactive attack does not concern it. Is it safe?

**The risk.** If the machine arrives in thirteen years, for two years whoever owns it can sign false updates.

**The reading.** A signature that lives long behaves like a secret that lives long. These are changed among the first, usually with [hash-based signatures](unit:standard-e-migrazione-post-quantum-3).
:::

```python Priorities of five archives
from math import exp

OGGI = 2027

def exists_by(year, median, width=3.0):
    """Supposition: probability that the machine exists by the given year."""
    return 1 / (1 + exp(-(year - median) / width))

def exposed(m, s, median, steps=1000):
    total = read = 0.0
    for k in range(steps):
        t = (k + 0.5) / steps
        total += 1 - t
        read += (1 - t) * exists_by(OGGI + t * m + s, median)
    return read / total

archives = (
    ("browsing sessions", 2, 0),
    ("card numbers", 4, 3),
    ("contracts", 8, 10),
    ("industrial designs", 6, 15),
    ("medical records", 8, 30),
)
print(f"{'data':26} m + s   " + "   ".join(f"machine around {a}" for a in (2035, 2040, 2050)))
for name, m, s in sorted(archives, key=lambda a: -(a[1] + a[2])):
    print(f"{name:26} {m + s:4}    " + "   ".join(f"{exposed(m, s, a):22.0%}" for a in (2035, 2040, 2050)))
>>> uscita
data                       m + s   machine around 2035   machine around 2040   machine around 2050
medical records              38                      100%                     100%                      96%
industrial designs           21                       95%                      78%                      13%
contracts                    18                       81%                      47%                       4%
card numbers                  7                       23%                       6%                       0%
browsing sessions             2                        8%                       2%                       0%
```

The order of the rows is the same in every column. The date of the machine changes the numbers, and leaves the list of things to do first intact.

## Common mistakes {#errori}

::: errore Postponement of the migration
"We will change when the machine is near." With $s$ and $m$ of several years, the useful moment has already passed when the newspapers talk about it. And whoever owns the first machine might keep silent.
:::

::: errore Doubling the RSA keys
A longer key costs an ordinary attack a great deal. For Shor the work grows with the cube of the length: doubling it multiplies the work by eight, and also slows down by eight times whoever uses it.
:::

::: errore Forecasts of the date taken as certain
The experts' estimates of the date range from a few years to many decades, and the [resources needed](unit:algoritmo-di-shor-4) have fallen twenty times in six years without building anything. A solid decision holds in all the columns of the table, and does without the right date.
:::

## Exercises {#esercizi}

::: esercizio Computation of a share [base]
Migration in six years, secrecy of eight, machine in eleven. Which share of the data is exposed? Up to which year, from today, do the data sent with the old systems stay safe?
>>> soluzione
**The share.** $\bigl(\tfrac{6+8-11}6\bigr)^2=0.25$.
---
**The border.** $q-s=3$: the data sent in the first three years expire before the machine.
:::

::: esercizio Classification of four uses [base]
For each use say whether the retroactive attack concerns it: mail of a law firm; signature on a card payment; laptop disk encrypted with AES-256; link between two embassies.
>>> soluzione
**Concerned.** The mail and the link between the embassies: confidential data, to be protected for long, with keys exchanged over the network.
---
**Excluded.** The signature on the payment is verified at once. The disk uses only AES, which holds, provided its key has not been transmitted with RSA.
:::

::: esercizio Maximum time to migrate [medio]
A bank wants at most $1\%$ of its data to stay exposed, with $s=7$ and $q=12$. In how many years must it finish the migration?
>>> soluzione
**The condition.** $\tfrac{m+7-12}m\le0.1$, that is $m-5\le0.1\,m$.
---
**The time.** $m\le5.56$ years: about half a year beyond the limit that would give zero exposure, $q-s=5$.
:::

::: esercizio Two archives and a single team [medio]
A company must migrate two archives, and can handle one at a time: three years each. The first has $s=2$, the second $s=12$, and $q=10$ is assumed. In which order is it best to proceed? For simplicity every archive uses the old lock until the end of its turn.
>>> soluzione
**The first archive.** Its data are exposed if sent after year $q-s=8$. Even migrating second it finishes in the sixth year: no risk.
---
**The second.** All its data are exposed, whatever the year: only how many are added counts. Going first it exposes three years of them, going second six.
---
**The order.** The second archive first: the damage halves without costing the first anything.
:::

::: esercizio Traffic falling slowly [avanzato]
The use of the old systems falls exponentially, $e^{-t/\tau}$, without ever ending completely. Find the exposed share as a function of $q-s$ and $\tau$. Compare with the linear case for $q-s=3$, with $\tau=4$ and $m=8$, which have the same total traffic.
>>> soluzione
**The share.** $\tfrac{\int_{q-s}^\infty e^{-t/\tau}dt}{\int_0^\infty e^{-t/\tau}dt}=e^{-(q-s)/\tau}$.
---
**The totals.** $\tau=4$ and $\tfrac m2=4$: equal.
---
**The comparison.** $e^{-0.75}=0.47$ against $\bigl(\tfrac58\bigr)^2=0.39$. The tail of forgotten systems weighs: a final date imposed on everyone is worth more than a good start. $\square$
:::

## Did you get it? {#domande}

::: domanda Signatures and messages
Why are key exchanges usually changed first and signatures later?
( ) Key exchanges are slower. | Speed is irrelevant to this choice.
( ) Signatures resist Shor's algorithm. | RSA and ECDSA both fall.
(x) A message recorded today can be read tomorrow, a signature is verified on the spot. | Forging it years later does not change the check already made.
:::

::: domanda Archive encrypted with AES
An archive is encrypted with AES-256, and its key was delivered years ago with RSA-2048. Whoever recorded everything, what will they be able to do with the machine?
(x) Obtain the key from the RSA delivery, and open the archive. | Factoring one number is enough.
( ) Nothing: AES-256 holds. | The chain breaks at its weakest link.
( ) Try all the keys with Grover. | Much less is needed.
:::

::: domanda Use of the estimate of the date
Two experts forecast the machine in $2035$ and in $2055$. How does the order of a company's priorities change?
( ) It is reversed. | The date is subtracted equally from all the archives.
(x) It stays the same: it depends on $s+m$. | The date changes the overall urgency.
( ) With $2055$ one can wait twenty years. | For secrets of thirty years one is late in any case.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- The encrypted traffic recorded today can be read when the machine exists.
- Key exchanges and signatures based on RSA and elliptic curves fall; AES and hash functions hold.
- With $m+s>q$ a part of the data is exposed, and the share is $\bigl(\tfrac{m+s-q}m\bigr)^2$.
- The priorities are ordered by $s+m$, and hold whatever the date of the machine.
- The official calendars set the deadlines between $2027$ and $2035$, and are revised.
:::

**Before this lesson**: [Resource estimates for RSA](unit:algoritmo-di-shor-4); [Module lattices and ML-KEM](unit:crittografia-su-reticoli-4).

**After this lesson**: [Security levels and cost of the attacks](unit:standard-e-migrazione-post-quantum-2).

**Further reading**: M. Mosca, “Cybersecurity in an era with quantum computers: will we be ready?”, *IEEE Security & Privacy*, 2018; NIST, “Accelerating Cryptographic Algorithm Transition”, 30 December 2026; NIS Cooperation Group, *A Coordinated Implementation Roadmap for the Transition to Post-Quantum Cryptography*, 2025.

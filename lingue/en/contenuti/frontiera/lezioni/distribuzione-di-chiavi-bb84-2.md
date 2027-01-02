---
unit: distribuzione-di-chiavi-bb84-2
titolo: Interception and error rate
sottotitolo: Whoever measures the photons leaves errors, and counting them establishes how much they may have learnt
volume: Quantumbra, galaxy of quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Errors in the sifted key
Ada and Bruno have followed the [BB84 protocol](unit:distribuzione-di-chiavi-bb84-1) and compare in public a hundred digits of the sifted key. Eleven are different. On an ideal line they would all be equal. Was it the fibre, which rotates the polarisation a little, or someone listening? And how much do they know, in the worst case?
:::

The first question cannot be answered, and it does not matter. The strength of the method lies in the second: the errors set a **ceiling** on what an intruder may have learnt, whoever they are and whatever device they own.

## The idea in words {#idea}

::: idea A field of fresh snow
A treasure stands in the middle of a field covered with snow. Whoever reaches it leaves footprints, and the more they carry the deeper they sink. In the morning the owner looks at the snow. There are tracks of hares, fallen branches, furrows of the wind. Instead of investigating the origin of each, he attributes them **all** to the thief, computes how much someone who had left all those marks could have carried away, and behaves as if it were gone.
:::

The analogy has two limits.

- On snow every footprint is visible. The errors of a key are discovered only in the compared positions, and from those one makes an [estimate](unit:intervalli-di-confidenza-1).
- A very light thief would leave almost invisible footprints. For photons the tie between knowing and disturbing is a law: to no traces corresponds no knowledge.

## The guided experiment {#esperimento}

Eve stops the photons, measures them with a filter at a certain angle, and sends Bruno what she has read. With the filter at $0°$ she questions the basis $+$, at $45°$ the basis $\times$. The blue and yellow curves tell how many errors she leaves in the two bases, the green one how often she guesses Ada's digit.

::: previsione Least detectable interception angle
Eve measures all the photons. At which angle of the filter does she leave fewest errors, on average between the two bases?
( ) At $0°$ or at $45°$: at least one basis stays intact.
( ) At $22.5°$, halfway.
(x) It makes no difference: always a quarter.
( ) At $0°$ and $45°$ alternately, because the errors compensate.
>>> esito
Always a quarter. The errors are $\tfrac12\sin^22t$ in one basis and $\tfrac12\cos^22t$ in the other, and their mean is $\tfrac14$ for any angle $t$. What changes is what Eve obtains, and halfway she guesses more often: $85\%$ of the time against $75\%$.
:::

::: laboratorio chiavi
{"vista":"intruso","confronti":20,"scelte":[{"nome":"one of the two bases","angolo":0,"quota":1},{"nome":"halfway","angolo":22.5,"quota":1},{"nome":"one photon in ten","angolo":0,"quota":0.1}]}
---
Move the angle and follow the dashed line. Then lower the share of stopped photons to $10\%$: how many digits must be compared for the bar at the bottom to exceed $99\%$? And how many bits has Eve obtained per digit?
:::

With one photon in ten about $180$ comparisons are needed, and Eve knows a twentieth of a bit per digit. Whoever is content with little is discovered late, and owns little.

## The formalism {#formalismo}

::: definizione Quantum bit error rate
The **error rate** $Q$ is the probability that Ada and Bruno have different digits in a position where the bases coincide. It is estimated by comparing in public a sample chosen by lot, which is then thrown away.
:::

The simplest attack is called **intercept and resend**. Eve chooses one of the two bases by lot, measures, and prepares a new photon in the state she has read.

::: lettura Origin of an error
{"w":420,"h":216,"items":[{"t":"line","p":[60,104,144,52],"c":"muted","w":1.8},{"t":"text","p":[102.0,69.0],"s":"1/2","size":15,"c":"muted"},{"t":"line","p":[60,104,144,156],"c":"force","w":2.6,"parte":"e"},{"t":"text","p":[102.0,121.0],"s":"1/2","size":15,"c":"force","parte":"e"},{"t":"line","p":[184,52,280,52],"c":"muted","w":1.8},{"t":"text","p":[232.0,43.0],"s":"1","size":15,"c":"muted"},{"t":"line","p":[184,156,280,124],"c":"muted","w":1.8},{"t":"text","p":[232.0,131.0],"s":"1/2","size":15,"c":"muted"},{"t":"line","p":[184,156,280,188],"c":"accent","w":2.6,"parte":"q"},{"t":"text","p":[232.0,163.0],"s":"1/2","size":15,"c":"accent","parte":"q"},{"t":"arrow","p":[40,104,54.0,104.0],"c":"ax","w":2.6},{"t":"arrow","p":[40,104,26.0,104.0],"c":"ax","w":2.6},{"t":"arrow","p":[164,52,178.0,52.0],"c":"muted","w":2.6},{"t":"arrow","p":[164,52,150.0,52.0],"c":"muted","w":2.6},{"t":"arrow","p":[164,156,173.89949493661166,146.10050506338834],"c":"force","w":2.6,"parte":"e"},{"t":"arrow","p":[164,156,154.10050506338834,165.89949493661166],"c":"force","w":2.6,"parte":"e"},{"t":"arrow","p":[300,52,314.0,52.0],"c":"muted","w":2.6},{"t":"arrow","p":[300,52,286.0,52.0],"c":"muted","w":2.6},{"t":"arrow","p":[300,124,314.0,124.0],"c":"muted","w":2.6},{"t":"arrow","p":[300,124,286.0,124.0],"c":"muted","w":2.6},{"t":"arrow","p":[300,188,300.0,174.0],"c":"accent","w":2.6,"parte":"q"},{"t":"arrow","p":[300,188,300.0,202.0],"c":"accent","w":2.6,"parte":"q"},{"t":"text","p":[40,22],"s":"Ada","size":15,"c":"muted"},{"t":"text","p":[164,22],"s":"Eve","size":15,"c":"muted"},{"t":"text","p":[300,22],"s":"Bruno","size":15,"c":"muted"},{"t":"text","p":[332,92],"s":"right","size":15,"c":"muted","a":"start"},{"t":"text","p":[332,193],"s":"error","size":15,"c":"accent","a":"start","parte":"q"}]}
---
$$Q=\parte{e}{\tfrac12}\cdot\parte{q}{\tfrac12}=\tfrac14$$

[e] $\tfrac12$ : Eve chooses the wrong basis, and the photon she sends on is oblique
[q] $\tfrac12$ : Bruno, with Ada's basis, reads it by chance
:::

::: legge Error produced by an interceptor
If Eve measures a share $f$ of the photons, with a filter at any angle, and sends on what she has read, the mean of the errors in the two bases is

$$Q=\frac f4.$$

When $k$ digits are compared, she escapes with probability $(1-Q)^k$.
:::

If she measures everything, twenty comparisons let her through three times in a thousand, seventy-two once in a billion.

**What she gets in return.** After the phone call Eve knows the bases. So let us count how many bits of information she holds, on average, about each kept digit.

| Strategy | Errors | Guesses | Bits per digit |
|---|---|---|---|
| one of the two bases | $25\%$ | $75\%$ | $0.50$ |
| filter halfway | $25\%$ | $85\%$ | $0.40$ |
| optimal attack, photon by photon | $25\%$ | $93\%$ | $0.65$ |
| optimal attack, light | $5\%$ | $72\%$ | $0.14$ |

The optimal attack ties one of Eve's qubits to every photon with a weak gate, and measures it after the phone call. It is the best strategy that treats photons one at a time, and was found in $1997$.

::: legge Information and disturbance
An interaction that leaves all four BB84 states intact gives no information. In general, if the error rate is $Q$ in both bases, an intruder's information about each digit is at most

$$h(Q)=-Q\log_2Q-(1-Q)\log_2(1-Q),$$

the [entropy](unit:entropia-e-informazione-1) of a coin that falls on one side with probability $Q$.
:::

This ceiling holds for **any** attack that physics allows: even if Eve keeps her qubits in a perfect memory and measures them all together, months later. It is the basis of the computation of the [next lesson](unit:distribuzione-di-chiavi-bb84-3). With $Q=1\%$ the ceiling is $0.081$ bits per digit, with $Q=5\%$ it is $0.286$.

::: metodo Check of the line
1. Choose by lot $k$ positions of the sifted key, after all the photons have arrived.
2. Compare the digits in public and count the errors, separately in the two bases.
3. Compute a prudent upper limit for $Q$: the observed share plus a few times $\sqrt{\tfrac{Q(1-Q)}k}$.
4. All the errors are attributed to Eve. If the limit exceeds $11\%$, the key is thrown away.
:::

::: approfondimento Line errors attributed to the interceptor
Why attribute to Eve even the errors of the fibre? Because Eve might have replaced it. Imagine a line that gets $3\%$ of the digits wrong by itself, and always has. At night someone swaps it for a perfect one, and uses that $3\%$ to listen. Ada and Bruno see the same errors as yesterday. The only defence is a rule that ignores the history of the line: what is observed is what counts, and one supposes the worst compatible with the observation.
:::

## The proofs {#dimostrazione}

**The mean is a quarter.** Ada sends a photon polarised at $0°$, Eve has the filter at angle $t$. With probability $p=\cos^2t$ the photon passes, and the one sent on is polarised at angle $t$: Bruno reads right with probability $p$. With probability $1-p$ it is absorbed, and the one sent on is perpendicular to the filter: Bruno reads right with probability $1-p$. The error is

$$1-p^2-(1-p)^2=2p(1-p)=\tfrac12\sin^22t.$$

For the other digit the computation is identical. In the basis $\times$ the angle between photon and filter is $45°-t$, and the error becomes $\tfrac12\cos^22t$. The mean is $\tfrac14(\sin^22t+\cos^22t)=\tfrac14$. $\square$

**No disturbance, no information.** Eve places beside the photon a device of hers in the state $\ket E$ and applies any unitary transformation. Suppose it leaves $\ket0$ and $\ket+$ intact:

$$U\ket0\ket E=\ket0\ket{E_0},\qquad U\ket+\ket E=\ket+\ket{E_+}.$$

A unitary transformation preserves inner products: $\braket{0}{+}=\braket{0}{+}\braket{E_0}{E_+}$. Since $\braket{0}{+}\ne0$, we must have $\braket{E_0}{E_+}=1$, that is $\ket{E_0}=\ket{E_+}$. The same argument, repeated for the other pairs of non-orthogonal states, leaves the device in the same state in all four cases: by looking at it Eve learns nothing. $\square$

It is the same reasoning as the [no-cloning theorem](unit:misura-e-regola-di-born-4), pushed one step further: besides copying, peeking is forbidden too.

## Worked examples {#esempi}

::: esempio Reading of eleven errors in a hundred
Go back to the initial question. Which share of photons would explain the observation, if it were all Eve's fault? How precise is the estimate?

**The share.** $f=4\cdot0.11=0.44$.

**The precision.** The standard deviation is $\sqrt{\tfrac{0.11\cdot0.89}{100}}=0.031$: the true rate reasonably lies between $5\%$ and $17\%$. Part of that interval lies beyond the threshold of $11\%$, and the key is thrown away.
:::

::: esempio Cautious interceptor
Eve stops one photon in five. Which error rate does she produce? With which probability does she escape a hundred comparisons? How many bits does she know out of a thousand kept digits?

**The rate.** $Q=\tfrac{0.2}4=5\%$.

**The escape.** $0.95^{100}=0.6\%$.

**The bits.** Half a bit on the stopped photons: $1000\cdot0.2\cdot0.5=100$.
:::

::: esempio Size of the check
How many digits must be compared for an Eve who measures everything to escape less than once in a million?

**The computation.** $0.75^k<10^{-6}$ gives $k>\tfrac{6}{\log_{10}\frac43}=48.02$: forty-nine digits.
:::

```python Three listening strategies
import random
from math import cos, pi

def reads_one(photon, filter_, rng):
    """1 if the photon, polarised in degrees, turns out perpendicular to the filter."""
    return int(rng.random() > cos((photon - filter_) * pi / 180) ** 2)

def exchange(choose, f, n=200_000, seed=7):
    rng = random.Random(seed)
    kept, errors, guessed = [0, 0], [0, 0], 0
    for _ in range(n):
        digit, base = rng.getrandbits(1), rng.getrandbits(1)
        photon = 45 * base + 90 * digit
        if rng.random() < f:
            filter_ = choose(rng)
            e = reads_one(photon, filter_, rng)
            photon = filter_ + 90 * e
        else:
            e = rng.getrandbits(1)                      # Eve just guesses
        if rng.getrandbits(1) == base:                  # Bruno chose the same basis
            kept[base] += 1
            errors[base] += reads_one(photon, 45 * base, rng) != digit
            guessed += e == digit
    return *(100 * errors[b] / kept[b] for b in (0, 1)), 100 * guessed / sum(kept)

print("                      errors +   errors x   Eve guesses")
for name, choose, f in (
    ("random basis", lambda r: r.choice((0, 45)), 1),
    ("halfway filter", lambda r: 22.5, 1),
    ("always basis +", lambda r: 0, 1),
    ("one in five", lambda r: r.choice((0, 45)), 0.2),
):
    a, b, c = exchange(choose, f)
    print(f"{name:18} {a:10.1f}% {b:9.1f}% {c:13.1f}%")
>>> uscita
                      errors +   errors x   Eve guesses
random basis             25.0%      25.4%          74.7%
halfway filter           24.8%      25.1%          85.4%
always basis +            0.0%      50.0%          75.0%
one in five               5.0%       5.2%          54.8%
```

Whoever always uses the same basis leaves that one intact and destroys the other. This is why the check is made separately in the two.

## Common mistakes {#errori}

::: errore Origin of the errors attributed with certainty
"The errors are few and come from the fibre, so the key is secure." No observation can prove the innocence of the fibre. Even $2\%$ of errors requires shortening the key.
:::

::: errore Zero errors in twenty comparisons
A clean sample excludes the Eve who measures everything. One who stops one photon in twenty leaves $Q=1.25\%$, and passes twenty comparisons almost eight times in ten. The number of comparisons decides which intruders can be excluded.
:::

::: errore Detection confused with prevention
The protocol lets anyone listen, and makes it possible to notice. A stubborn intruder can block the line for ever, by cutting the fibre: confidentiality holds, communication stops.
:::

## Exercises {#esercizi}

::: esercizio Share and probability of discovery [base]
Eve stops $40\%$ of the photons. Which error rate does she produce? With which probability do fifty comparisons uncover her?
>>> soluzione
**The rate.** $Q=0.10$.
---
**The discovery.** $1-0.9^{50}=99.5\%$.
:::

::: esercizio Nine errors in three hundred [base]
In the check $9$ errors are counted over $300$ digits. Estimate $Q$ and its uncertainty. If it were all the work of an Eve using the two bases by lot, how many photons would she have stopped, and how many bits per digit would she have?
>>> soluzione
**The estimate.** $Q=3\%$, with standard deviation $\sqrt{\tfrac{0.03\cdot0.97}{300}}=1\%$.
---
**Eve.** $f=12\%$, and $0.06$ bits per digit. The ceiling $h(0.03)=0.194$ is three times higher: the prudent rule looks at that.
:::

::: esercizio Substitution of the photons [medio]
Eve keeps all the photons in a perfect memory and sends Bruno photons prepared at random. After the phone call she measures hers in the right basis. How much does she know? Which error rate does she leave?
>>> soluzione
**The knowledge.** Everything: every digit of Ada's, with certainty.
---
**The errors.** Bruno's readings are coins: $Q=50\%$. In fact Bruno has no key in common with Ada, and ten comparisons are enough to notice.
:::

::: esercizio Filter at an intermediate angle [medio]
With the filter at $22.5°$ Eve guesses $85.4\%$ of the digits, against $75\%$ for whoever chooses a basis. Yet she obtains less information, $0.40$ bits against $0.50$. Check the two numbers and explain the difference.
>>> soluzione
**Halfway.** Every reading is right with probability $0.854$: the information is $1-h(0.146)=1-0.601=0.399$.
---
**With one basis.** Half of the time the reading is certain, one bit, and half it is noise, zero bits: on average $0.5$.
---
**The difference.** After the phone call the second intruder **knows which** readings count. The first has only probable digits, all equally doubtful. Knowing where one is certain is information too.
:::

::: esercizio CNOT gate instead of the filter [avanzato]
Eve applies a CNOT with the photon as control and one of her qubits, in $\ket0$, as target. She keeps the qubit and reads it after the phone call. Compute the errors in the two bases and the information. Has she gained anything compared with a measurement in the basis $+$?
>>> soluzione
**The basis $+$.** $\ket0\ket0\to\ket0\ket0$ and $\ket1\ket0\to\ket1\ket1$: no error, and a perfect copy of the digit.
---
**The basis $\times$.** $\ket+\ket0\to\tfrac{\ket{00}+\ket{11}}{\sqrt2}$: the photon alone is in $\tfrac12I$, and Bruno errs one time in two. Eve's qubit, for $\ket+$ and for $\ket-$, is in $\tfrac12I$: no information.
---
**The comparison.** On average errors $25\%$ and $0.5$ bits: identical to the measurement in the basis $+$. Tying a qubit and looking at it later is equivalent to measuring at once. To do better one needs **weak** gates, which tie a little. $\square$
:::

## Did you get it? {#domande}

::: domanda Origin of the errors
A line installed years ago has always shown $3\%$ of errors. How must the same share be treated today?
(x) As Eve's work, entirely. | She might have replaced the fibre with a better one.
( ) As known noise, to be subtracted. | The history of the line can be imitated.
( ) As proof that nobody is listening. | No error rate proves it, except zero.
:::

::: domanda Interception of half the photons
Eve goes from stopping all the photons to stopping half. What changes?
(x) Both the errors and the bits she obtains are halved. | The two quantities are tied together.
( ) She becomes invisible. | She leaves $12.5\%$ of errors, clearly visible.
( ) The errors stay at $25\%$. | The photons let through carry none.
:::

::: domanda Postponed measurement
Eve owns a quantum memory and measures her qubits a year after the exchange. Does the ceiling $h(Q)$ still hold?
(x) Yes: it concerns any operation allowed by physics, at any moment. | It is the difference from a hard computational problem.
( ) No, in a year she will have better devices. | The ceiling depends on the errors already observed, whatever device she uses later.
( ) Yes, provided she does not know the bases. | The bases have been public since the day of the exchange.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- Whoever measures and sends on a share $f$ of the photons leaves on average $\tfrac f4$ of errors, at any angle.
- $k$ comparisons uncover her with probability $1-(1-Q)^k$.
- Knowing without disturbing is forbidden by the same law that forbids copying.
- With error rate $Q$ an intruder knows at most $h(Q)$ bits per digit, with any attack.
- All the errors are attributed to Eve, including those of the fibre.
:::

**Before this lesson**: [The BB84 protocol](unit:distribuzione-di-chiavi-bb84-1); [State distinguishability and the Helstrom bound](unit:misura-e-regola-di-born-3); [Surprise and entropy](unit:entropia-e-informazione-1).

**After this lesson**: [Reconciliation and privacy amplification](unit:distribuzione-di-chiavi-bb84-3).

**Further reading**: C. A. Fuchs, N. Gisin, R. B. Griffiths, C.-S. Niu, A. Peres, “Optimal eavesdropping in quantum cryptography. I”, *Physical Review A*, 1997; N. Gisin, G. Ribordy, W. Tittel, H. Zbinden, “Quantum cryptography”, *Reviews of Modern Physics*, 2002.

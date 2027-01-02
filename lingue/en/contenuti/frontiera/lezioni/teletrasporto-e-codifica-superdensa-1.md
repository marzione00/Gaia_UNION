---
unit: teletrasporto-e-codifica-superdensa-1
titolo: Superdense coding
sottotitolo: Two bits carried by a single qubit, thanks to an entangled pair shared in advance
volume: Quantumbra, galaxy of quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Capacity of a qubit
Ada must tell Bruno one of four messages, that is two bits, and can send him a single qubit. A state of one qubit contains two angles, numbers with infinitely many digits. A [measurement](unit:misura-e-regola-di-born-1), though, returns a single digit. How many bits really arrive?
:::

If Ada and Bruno start from nothing, the answer is: one. If instead they already hold the two halves of an [entangled pair](unit:sistemi-composti-ed-entanglement-1), the answer becomes two. The pair alone is mute, the qubit alone carries one bit, and together they carry twice as much. Charles Bennett and Stephen Wiesner discovered it in $1992$.

## The idea in words {#idea}

::: idea A stained and torn sheet
A sheet covered with random stains is torn in two. Ada keeps one half, Bruno the other. Later Ada hands over her half in one of four ways: upright, upside down, turned over like a page, or both upside down and turned over. Whoever intercepts that piece sees meaningless stains, and would see the same in every case. Bruno sets it against his own, tries which way makes the tear match, and knows the message.
:::

The message lives in the **relation** between the two pieces. The four gestures even form the same [group](unit:gruppi-anelli-e-campi-finiti-1) as the four gates Ada will use: each of them, repeated, cancels out, and two of them composed give the third.

The analogy has two limits.

- On the sheet Ada could write a novel. A qubit read alone gives one digit, and no device extracts more.
- The stains exist before anyone looks at them. The two halves of a Bell pair, taken one by one, [have no state of their own](unit:sistemi-composti-ed-entanglement-1).

## The guided experiment {#esperimento}

In the laboratory qubit $1$ belongs to Ada, qubit $0$ to Bruno. The first two gates create the pair. Then come Ada's, which depend on the message, and finally Bruno's two, always the same. The bars tell what would be read by stopping at that point.

::: previsione Interception of the travelling qubit
Ada has encoded the message $10$ and sends her qubit. A thief captures it halfway and measures it, without holding Bruno's half. What does he read?
( ) The first digit of the message, that is $1$.
(x) $0$ or $1$ with the same probability, whatever the message was.
( ) $1$ three times out of four.
( ) Both digits, if he chooses the right basis.
>>> esito
A coin. The travelling qubit is described by the [density matrix](unit:matrici-densita-e-canali-2) $\tfrac12I$ for all four messages: no measurement on it can tell them apart. The thief ruins the communication and learns nothing.
:::

::: laboratorio trasporto
{"vista":"superdensa","fedelta":1,"scelte":[{"nome":"10","messaggio":"10"},{"nome":"00","messaggio":"00"},{"nome":"01","messaggio":"01"},{"nome":"11","messaggio":"11"}]}
---
Go through the times for the message $10$, then for $01$: at which moment does the difference between the bars appear? At the end lower the fidelity of the pair. At which value does a sent qubit carry a single bit again?
:::

After Ada's $Z$ gate the bars stay identical to before: the message is a sign, invisible until Bruno joins the two qubits. The break-even falls near $F=0.81$.

## The formalism {#formalismo}

The starting pair is $\ket{\Phi^+}=\tfrac{\ket{00}+\ket{11}}{\sqrt2}$, with Ada's digit on the left. Ada acts only on qubit $1$.

::: definizione Superdense coding
To send the digits $a$ and $b$ Ada applies to her qubit first $X^b$ and then $Z^a$, where the exponent $0$ means "leave it alone". The state of the pair becomes one of the four [Bell states](unit:sistemi-composti-ed-entanglement-1):

| $ab$ | Ada's gates | State of the pair |
|---|---|---|
| $00$ | none | $\tfrac1{\sqrt2}(\ket{00}+\ket{11})=\ket{\Phi^+}$ |
| $01$ | $X$ | $\tfrac1{\sqrt2}(\ket{10}+\ket{01})=\ket{\Psi^+}$ |
| $10$ | $Z$ | $\tfrac1{\sqrt2}(\ket{00}-\ket{11})=\ket{\Phi^-}$ |
| $11$ | $X$, $Z$ | $\tfrac1{\sqrt2}(\ket{01}-\ket{10})=\ket{\Psi^-}$ |
:::

These four states are pairwise orthogonal, so a measurement distinguishes them with certainty. It is enough to have both qubits.

::: lettura Scheme of the communication
{"w":436,"h":204,"items":[{"t":"poly","pts":[[84.0,150.0],[86.6,153.5],[89.2,155.0],[91.7,153.5],[94.3,150.0],[96.9,146.5],[99.5,145.0],[102.0,146.5],[104.6,150.0],[107.2,153.5],[109.8,155.0],[112.3,153.5],[114.9,150.0],[117.5,146.5],[120.1,145.0],[122.7,146.5],[125.2,150.0],[127.8,153.5],[130.4,155.0],[133.0,153.5],[135.5,150.0],[138.1,146.5],[140.7,145.0],[143.3,146.5],[145.8,150.0],[148.4,153.5],[151.0,155.0],[153.6,153.5],[156.2,150.0],[158.7,146.5],[161.3,145.0],[163.9,146.5],[166.5,150.0],[169.0,153.5],[171.6,155.0],[174.2,153.5],[176.8,150.0],[179.3,146.5],[181.9,145.0],[184.5,146.5],[187.1,150.0],[189.7,153.5],[192.2,155.0],[194.8,153.5],[197.4,150.0],[200.0,146.5],[202.5,145.0],[205.1,146.5],[207.7,150.0],[210.3,153.5],[212.8,155.0],[215.4,153.5],[218.0,150.0],[220.6,146.5],[223.2,145.0],[225.7,146.5],[228.3,150.0],[230.9,153.5],[233.5,155.0],[236.0,153.5],[238.6,150.0],[241.2,146.5],[243.8,145.0],[246.3,146.5],[248.9,150.0],[251.5,153.5],[254.1,155.0],[256.7,153.5],[259.2,150.0],[261.8,146.5],[264.4,145.0],[267.0,146.5],[269.5,150.0],[272.1,153.5],[274.7,155.0],[277.3,153.5],[279.8,150.0],[282.4,146.5],[285.0,145.0],[287.6,146.5],[290.2,150.0],[292.7,153.5],[295.3,155.0],[297.9,153.5],[300.5,150.0],[303.0,146.5],[305.6,145.0],[308.2,146.5],[310.8,150.0],[313.3,153.5],[315.9,155.0],[318.5,153.5],[321.1,150.0],[323.7,146.5],[326.2,145.0],[328.8,146.5],[331.4,150.0],[334.0,153.5],[336.5,155.0],[339.1,153.5],[341.7,150.0],[344.3,146.5],[346.8,145.0],[349.4,146.5],[352.0,150.0]],"c":"accent","w":2,"parte":"c"},{"t":"text","p":[218,182],"s":"pair shared beforehand","size":14.5,"c":"accent","parte":"c"},{"t":"rect","p":[26,62,80,54],"c":"muted","r":6,"vuoto":true},{"t":"circle","p":[66,150,9],"c":"accent","parte":"c"},{"t":"line","p":[66,141,66,116],"c":"muted","w":1.4,"dash":"3 4"},{"t":"text","p":[66,192],"s":"Ada","size":15,"c":"muted"},{"t":"rect","p":[330,62,80,54],"c":"muted","r":6,"vuoto":true},{"t":"circle","p":[370,150,9],"c":"accent","parte":"c"},{"t":"line","p":[370,141,370,116],"c":"muted","w":1.4,"dash":"3 4"},{"t":"text","p":[370,192],"s":"Bruno","size":15,"c":"muted"},{"t":"text","p":[66,96],"s":"Zᵃ Xᵇ","size":18,"c":"force","i":true,"parte":"p"},{"t":"text","p":[370,96],"s":"M","size":18,"c":"force2","i":true,"parte":"m"},{"t":"arrow","p":[110,89,326,89],"c":"force","w":3,"parte":"p"},{"t":"circle","p":[206,89,8],"c":"force","parte":"p"},{"t":"text","p":[218,70],"s":"one qubit","size":15,"c":"force","parte":"p"},{"t":"arrow","p":[66,34,66,58],"c":"ax","w":2.2},{"t":"text","p":[66,24],"s":"a b","size":17,"c":"ax","i":true},{"t":"arrow","p":[370,58,370,34],"c":"ax","w":2.2},{"t":"text","p":[370,24],"s":"a b","size":17,"c":"ax","i":true}]}
---
$$H_1\,C_{10}\;\parte{p}{Z_1^{a}X_1^{b}}\;\parte{c}{\tfrac{\ket{00}+\ket{11}}{\sqrt2}}=\parte{m}{\ket{ab}}$$

[c] the pair : distributed in advance, when the message did not yet exist
[p] $Z_1^aX_1^b$ : Ada's choice, which travels on one qubit
[m] $\ket{ab}$ : what Bruno reads after a CNOT and an $H$
:::

::: metodo Superdense coding protocol
1. A source prepares $\ket{\Phi^+}$ and sends qubit $1$ to Ada, qubit $0$ to Bruno. They store them.
2. Ada chooses the digits $ab$, applies $X$ if $b=1$, then $Z$ if $a=1$, and sends her qubit to Bruno.
3. Bruno applies $C_{10}$, then $H_1$, and measures: qubit $1$ gives $a$, qubit $0$ gives $b$.
:::

Bruno's gates are those that create the pair, run in reverse. Together with the reading they form the **Bell measurement**, the instrument that asks two qubits which bond unites them, without asking what each one is worth.

::: legge Capacity of a qubit, with and without a pair
A qubit sent without shared resources carries at most **one** bit. With a Bell pair shared in advance it carries **two**, and more is impossible.
:::

The first sentence is a case of the **Holevo bound**, proved in $1973$: $n$ qubits, however prepared and however measured, deliver at most $n$ bits. The infinite digits of the angles serve to prepare the state, and stay locked inside.

**Imperfect pairs.** A real pair has crossed fibres and memories. After them it is a mixture of the four Bell states, with weights $F,p_1,p_2,p_3$. The first is the **fidelity**, the probability of still finding it in $\ket{\Phi^+}$. Every wrong state makes Bruno read a message different from the one sent.

::: legge Bits transmitted with an imperfect pair
If the pair is a mixture of the four Bell states with weights $p_i$, every sent qubit delivers

$$I=2-\sum_ip_i\log_2\tfrac1{p_i}\ \text{bit}.$$
:::

The subtracted term is the [entropy](unit:entropia-e-informazione-2) of the weights: what is unknown about the pair is missing from the message. With the defect shared equally among the three wrong states, $I$ falls below one bit when $F$ falls below $0.811$. From that point down it is better to send any qubit and forget the pair.

::: approfondimento Wiesner and conjugate coding
Wiesner had thought of the first quantum communications as early as about $1970$, in a manuscript titled "Conjugate coding" that a journal rejected. It came out only in $1983$. It contained banknotes impossible to forge, because they carry qubits that nobody can copy, and a way of sending two messages of which the recipient can read only one. From those pages Bennett and Gilles Brassard drew in $1984$ the [key distribution](unit:distribuzione-di-chiavi-bb84-1). The first superdense coding in a laboratory, with photons, dates from $1996$, in Innsbruck.
:::

## The proofs {#dimostrazione}

**The four states are orthogonal.** $\ket{\Phi^\pm}$ contains only $\ket{00}$ and $\ket{11}$, $\ket{\Psi^\pm}$ only $\ket{01}$ and $\ket{10}$: between the two families the inner product is zero. Inside each family the two terms are $\tfrac12$ and $-\tfrac12$, and cancel. $\square$

**Bruno's reading.** Take any $ab$. After Ada the pair is $\tfrac1{\sqrt2}\bigl(\ket{0}\ket{b}+(-1)^a\ket1\ket{\bar b}\bigr)$, up to a common sign, with $\bar b=1-b$. The CNOT flips qubit $0$ where qubit $1$ is $1$: what remains is $\tfrac1{\sqrt2}\bigl(\ket0+(-1)^a\ket1\bigr)\ket b$, a product. The gate $H$ sends the bracket to $\ket a$. $\square$

**Why a single qubit carries one bit.** Suppose Ada chooses one of $N$ messages, all equally probable, and prepares for each a state $\ket{\psi_m}$ in a space of dimension $d$. Bruno measures, and to every message corresponds a group of answers with operator $E_m$; the $E_m$ have eigenvalues between $0$ and $1$ and their sum is $I$. The average probability of guessing right is

$$\frac1N\sum_m\bra{\psi_m}E_m\ket{\psi_m}\le\frac1N\sum_m\text{tr}\,E_m=\frac{\text{tr}\,I}N=\frac dN.$$

With one qubit $d=2$: out of four messages one guesses right at most half of the time, as much as someone who receives one bit and draws the other by lot. With the pair Bruno measures two qubits, $d=4$, and out of four messages the probability can reach $1$. $\square$

## Worked examples {#esempi}

::: esempio Encoding of the message 11
Follow the state from the pair to the reading for the message $11$.

**Ada.** $X_1$ flips the left digit: $\tfrac1{\sqrt2}(\ket{10}+\ket{01})$. Then $Z_1$ changes the sign where that digit is $1$: $\tfrac1{\sqrt2}(-\ket{10}+\ket{01})$.

**Bruno.** The CNOT takes $\ket{10}$ to $\ket{11}$: $\tfrac1{\sqrt2}(\ket{01}-\ket{11})=\tfrac{\ket0-\ket1}{\sqrt2}\ket1$. The gate $H$ on qubit $1$ gives $\ket1\ket1$.

**The reading.** $11$, with certainty.
:::

::: esempio Density matrix of the travelling qubit
Show that the sent qubit is the same for the messages $00$ and $10$.

**The reduced state.** The [partial trace](unit:matrici-densita-e-canali-2) over Bruno's qubit of $\tfrac1{\sqrt2}(\ket{00}\pm\ket{11})$ adds the cases in which Bruno would find $0$ and $1$: $\tfrac12\ket0\!\bra0+\tfrac12\ket1\!\bra1=\tfrac12I$.

**The reading.** The sign has disappeared. The same computation holds for $\ket{\Psi^\pm}$: secrecy towards whoever holds only one piece is a property of the pair, without any key.
:::

::: esempio Pair with fidelity 0.9
The defect is shared equally: weights $0.9$ and three times $0.0333$. How many bits get through?

**The entropy.** $0.9\log_2\tfrac1{0.9}=0.1368$, and $3\cdot0.0333\cdot\log_230=0.4907$. In all $0.6275$.

**The bits.** $2-0.6275=1.3725$. An error of $10\%$ costs almost a third of the capacity, and the coding is still worthwhile.
:::

```qiskit Four messages and three pairs
import numpy as np
from qiskit import QuantumCircuit
from qiskit.quantum_info import DensityMatrix

create = QuantumCircuit(2)
create.h(1)
create.cx(1, 0)
bell = DensityMatrix(create).data

def readings(pair, a, b):
    qc = QuantumCircuit(2)
    if b:
        qc.x(1)
    if a:
        qc.z(1)
    qc.cx(1, 0)                                     # Bruno's Bell measurement
    qc.h(1)
    return DensityMatrix(pair).evolve(qc).probabilities()

for F in (1.0, 0.9, 0.8):
    pair = ((4 * F - 1) * bell + (1 - F) * np.eye(4)) / 3
    print(f"F = {F}   00    01    10    11")
    for m in range(4):
        p = readings(pair, m >> 1, m & 1)
        print(f"  {m:02b}   " + "  ".join(f"{x:.2f}" for x in p))
    print("  bits per sent qubit:", round(2 + sum(x * np.log2(x) for x in p if x > 1e-9), 3))
>>> uscita
F = 1.0   00    01    10    11
  00   1.00  0.00  0.00  0.00
  01   0.00  1.00  0.00  0.00
  10   0.00  0.00  1.00  0.00
  11   0.00  0.00  0.00  1.00
  bits per sent qubit: 2.0
F = 0.9   00    01    10    11
  00   0.90  0.03  0.03  0.03
  01   0.03  0.90  0.03  0.03
  10   0.03  0.03  0.90  0.03
  11   0.03  0.03  0.03  0.90
  bits per sent qubit: 1.373
F = 0.8   00    01    10    11
  00   0.80  0.07  0.07  0.07
  01   0.07  0.80  0.07  0.07
  10   0.07  0.07  0.80  0.07
  11   0.07  0.07  0.07  0.80
  bits per sent qubit: 0.961
```

The table with $F=1$ has a one in every row: four messages, four different readings. With $F=0.8$ we are already below one bit.

## Common mistakes {#errori}

::: errore Hidden cost of the pair
Bruno's half has travelled too: in all two qubits have moved for two bits, and the Holevo bound is respected. The gain is in the **moment**: the first journey took place when the message did not yet exist, perhaps at night, on an idle line.
:::

::: errore Instantaneous transmission
After Ada has applied her gate, the state of the pair has changed, and Bruno holds half of it. Before the other qubit arrives his half is $\tfrac12I$ for every message. The information travels at the speed of the sent qubit.
:::

::: errore Separate measurements on the two qubits
If Bruno measures the two qubits one at a time in the $0,1$ basis, he reads equal digits for $00$ and for $10$: he tells $\Phi$ from $\Psi$ and loses the sign. The CNOT is needed, that is a gate that touches them together.
:::

## Exercises {#esercizi}

::: esercizio Gates for a message [base]
The pair is $\ket{\Phi^+}$. Which gates does Ada apply to send $01$, and in which state is the pair then? What does Bruno read after the CNOT alone, before the $H$?
>>> soluzione
**Ada.** Only $X$: the pair is $\tfrac1{\sqrt2}(\ket{10}+\ket{01})$.
---
**After the CNOT.** $\tfrac1{\sqrt2}(\ket{11}+\ket{01})$: qubit $0$ is already $1$, the second digit. Qubit $1$ is in $\ket+$, and reading it at once would give a coin.
:::

::: esercizio Different starting pair [base]
The source distributes $\ket{\Psi^-}$ by mistake. Ada and Bruno follow the protocol unaware, and Ada sends $10$. What does Bruno read? How can it be fixed without remaking the pair?
>>> soluzione
**The reading.** $\ket{\Psi^-}$ is the right pair with an $X$ and a $Z$ already applied. The digits add modulo $2$: $10\oplus11=01$.
---
**The fix.** Bruno adds $11$ to every reading, on paper. One known Bell pair is worth as much as another: the harm comes from not knowing which it is.
:::

::: esercizio Line that errs only on signs [medio]
The pair is $\ket{\Phi^+}$ with probability $0.8$ and $\ket{\Phi^-}$ with probability $0.2$. How many bits get through? Compare with the defect shared among three states, at equal fidelity.
>>> soluzione
**A single defect.** The entropy is $0.8\log_21.25+0.2\log_25=0.2575+0.4644=0.7219$, and $1.278$ bits get through. The second digit always arrives right, the first errs once in five.
---
**Three defects.** The weights $0.0667$ give $0.2575+0.2\log_215=1.0389$: $0.961$ bits get through.
---
**The reading.** The same fidelity describes two very different lines. The shape of the error matters too.
:::

::: esercizio Three levels instead of two [medio]
Ada and Bruno use three-state systems, and a pair $\tfrac1{\sqrt3}(\ket{00}+\ket{11}+\ket{22})$. How many distinguishable messages can Ada create by acting only on hers? How many bits is that?
>>> soluzione
**The maximum.** The space of the pair has $3\cdot3=9$ dimensions: at most nine orthogonal states.
---
**How they are obtained.** Ada shifts her digit by $0$, $1$ or $2$ places and multiplies it by a phase $1$, $\omega$ or $\omega^2$, with $\omega=e^{2\pi i/3}$: nine combinations, all orthogonal.
---
**The bits.** $\log_29\approx3.17$, twice the $\log_23\approx1.58$ of a single system.
:::

::: esercizio Probability without a pair [avanzato]
Ada sends one of four messages with a single qubit, without a pair, using the four states $\ket0$, $\ket1$, $\ket+$, $\ket-$. Bruno measures in the halfway basis, rotated by $22.5°$. Compute the probability of guessing the message and compare it with the bound $\tfrac dN$.
>>> soluzione
**The measurement.** The basis at $22.5°$ is at the same distance from $\ket0$ and from $\ket+$: each gives the first answer with probability $\cos^222.5°=0.8536$. The same holds for $\ket1$ and $\ket-$ with the second.
---
**The choice.** The answer points to a pair of messages, and within the pair one draws by lot: $0.8536\cdot\tfrac12=0.4268$.
---
**The bound.** $\tfrac24=0.5$: it is reached more simply, by sending $\ket0$ for the first two messages and $\ket1$ for the others. The oblique states, here, only do harm. $\square$
:::

## Did you get it? {#domande}

::: domanda Role of the intercepted qubit
A thief holds Ada's qubit, just sent, and a perfect quantum machine. Why can he not read the message?
( ) The qubit contains both digits, and the measurement destroys one. | Alone the qubit contains neither.
(x) The reduced state of that qubit is the same for all four messages. | It is $\tfrac12I$: no measurement distinguishes equal states.
( ) Ada's gates have encrypted the qubit with a secret key. | The gates are public, and no key is involved.
:::

::: domanda Bruno's gates
Why does Bruno apply a CNOT and an $H$ before measuring?
( ) To create a second pair. | The two gates undo the first one.
(x) To turn the four Bell states into the four states $\ket{00},\ket{01},\ket{10},\ket{11}$. | A qubit-by-qubit measurement distinguishes the latter and confuses the former.
( ) To correct the errors of the line. | The circuit is the same even with a perfect line.
:::

::: domanda Holevo bound
Ada sends Bruno three qubits, without shared pairs. How many bits can she deliver at most?
(x) Three. | It is the Holevo bound: one bit per qubit.
( ) Six. | Three Bell pairs shared in advance would be needed.
( ) Eight, as many as the amplitudes. | The amplitudes stay hidden, and three digits are read.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- With a Bell pair already shared, a sent qubit delivers two bits.
- Ada chooses among four gates on her qubit and takes the pair to one of the four Bell states.
- Bruno distinguishes them with the Bell measurement: CNOT, $H$, reading.
- Whoever holds only one piece sees $\tfrac12I$, whatever the message.
- Without a pair the limit is one bit per qubit; with an imperfect pair the entropy of its weights is lost.
:::

**Before this lesson**: [States of two qubits](unit:sistemi-composti-ed-entanglement-1); [Partial trace and reduced states](unit:matrici-densita-e-canali-2); [Entropy, divergence, information](unit:entropia-e-informazione-2).

**After this lesson**: [Teleportation of a state](unit:teletrasporto-e-codifica-superdensa-2).

**Further reading**: C. H. Bennett, S. J. Wiesner, “Communication via one- and two-particle operators on Einstein-Podolsky-Rosen states”, *Physical Review Letters*, 1992; S. Wiesner, “Conjugate coding”, *SIGACT News*, 1983; N. D. Mermin, *Quantum Computer Science*, Cambridge, 2007, chapter 6.

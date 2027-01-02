---
unit: teletrasporto-e-codifica-superdensa-2
titolo: Teleportation of a state
sottotitolo: An unknown state passes from Ada to Bruno with an entangled pair and two digits said over the phone
volume: Quantumbra, galaxy of quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Delivery of an unknown state
Ada holds a qubit in a state that nobody has described to her. She wants to deliver it to Bruno, and between them there is only a telephone. Measuring it destroys it, and returns a single digit. Copying it is [forbidden](unit:misura-e-regola-di-born-4). Describing it is impossible, because Ada herself does not know what she holds. What can she say over the phone?
:::

Two digits, if she and Bruno had set aside an entangled pair. And the strange part is another: the two digits are drawn by lot, and are silent about the state. Six physicists, among them Charles Bennett and William Wootters, published the recipe in $1993$ and gave it the name by which it has remained famous.

## The idea in words {#idea}

::: idea A number hidden by a random number
Ada and Bruno have received two envelopes with the same digit inside, drawn by lot: say $7$. Ada wants to tell Bruno the digit $5$, and phones the sum without carries: $5+7$ gives $2$. Whoever listens hears "two", and it could be the sum of any digit with a suitable envelope. Bruno opens his envelope, subtracts $7$ and recovers $5$. The envelopes must now be thrown away.
:::

Teleportation has the same form: a shared secret resource, a public announcement that looks like noise, a correction. The Bell pair acts as the envelope, and is used up.

The analogy has two limits.

- Ada knows the $5$ and keeps a copy of it. Of her state she knows nothing before, she loses it during, and she still knows nothing after.
- For a digit one sum is enough. A state has a value and a sign, and **two** announcements are needed: one corrects the digits, the other the signs.

## The guided experiment {#esperimento}

Qubit $2$ carries the state to be sent. Qubits $1$ and $0$ are the pair: the first is Ada's, the second Bruno's. Each section of the sphere shows what a qubit, looked at alone, has to say. The grey arrow is the starting state.

::: previsione Bruno's state before the communication
Ada has just measured her two qubits, and Bruno does not know it yet. Bruno measures his own at once, in the basis he prefers. What does he get?
( ) Ada's state, already complete.
( ) Ada's state three times out of four.
(x) A fair coin, in any basis.
( ) Always $0$, until Ada phones.
>>> esito
A coin. His qubit is in one of four states, $\ket\psi$, $X\ket\psi$, $Z\ket\psi$, $XZ\ket\psi$, and Bruno does not know which. The average of the four is $\tfrac12I$ for every $\ket\psi$. The information arrives with the phone call.
:::

::: laboratorio trasporto
{"vista":"trasferimento","stato":60,"scelte":[{"nome":"11","esito":[1,1]},{"nome":"00","esito":[0,0]},{"nome":"01","esito":[0,1]},{"nome":"10","esito":[1,0]}]}
---
Go through the times with the readings $11$. At which instant does the blue arrow leave qubit $2$, and at which does it reappear on qubit $0$? Then compare the four possible readings at time $4$: where does Bruno's arrow point in each case?
:::

Between time $2$ and time $3$ the three arrows are switched off or shortened: the state lives in the set of the three qubits, and nobody owns it. At the measurement it reappears at Bruno's, whole, reflected in one of four ways.

## The formalism {#formalismo}

The state to be sent is $\ket\psi=\alpha\ket0+\beta\ket1$, on qubit $2$. The pair $\tfrac{\ket{00}+\ket{11}}{\sqrt2}$ occupies qubits $1$ and $0$.

::: metodo Teleportation protocol
1. Ada applies $C_{21}$, with her state as control, then $H_2$.
2. Ada measures qubits $2$ and $1$, and tells Bruno the digits $m_2$ and $m_1$.
3. Bruno applies $X$ if $m_1=1$, then $Z$ if $m_2=1$. Qubit $0$ is now in $\ket\psi$.
:::

The first two steps are Ada's [Bell measurement](unit:teletrasporto-e-codifica-superdensa-1). They ask qubits $2$ and $1$ which bond unites them, and that question does not concern $\alpha$ and $\beta$.

::: legge Teleportation identity
After $C_{21}$ and $H_2$ the state of the three qubits is

$$\tfrac12\Bigl(\ket{00}\ket\psi+\ket{01}X\ket\psi+\ket{10}Z\ket\psi+\ket{11}XZ\ket\psi\Bigr).$$

The four readings have probability $\tfrac14$ each, whatever $\ket\psi$ is.
:::

::: lettura Teleportation circuit
{"w":436,"h":196,"items":[{"t":"line","p":[40,44,262,44],"c":"muted","w":1.8},{"t":"text","p":[22,49],"s":"2","size":15,"c":"muted"},{"t":"line","p":[40,96,262,96],"c":"muted","w":1.8},{"t":"text","p":[22,101],"s":"1","size":15,"c":"muted"},{"t":"line","p":[40,148,418,148],"c":"muted","w":1.8},{"t":"text","p":[22,153],"s":"0","size":15,"c":"muted"},{"t":"text","p":[66,34],"s":"|ψ⟩","size":15,"c":"force2"},{"t":"poly","pts":[[66.0,104.0],[63.2,105.5],[62.0,107.0],[63.2,108.5],[66.0,110.0],[68.8,111.5],[70.0,113.0],[68.8,114.5],[66.0,116.0],[63.2,117.5],[62.0,119.0],[63.2,120.5],[66.0,122.0],[68.8,123.5],[70.0,125.0],[68.8,126.5],[66.0,128.0],[63.2,129.5],[62.0,131.0],[63.2,132.5],[66.0,134.0],[68.8,135.5],[70.0,137.0],[68.8,138.5],[66.0,140.0]],"c":"accent","w":2,"parte":"c"},{"t":"text","p":[98,128],"s":"pair","size":14,"c":"accent","parte":"c"},{"t":"line","p":[144,44,144,107],"c":"force","w":2.2,"parte":"a"},{"t":"circle","p":[144,44,5],"c":"force","parte":"a"},{"t":"poly","pts":[[155.0,96.0],[154.8,98.1],[154.2,100.2],[153.1,102.1],[151.8,103.8],[150.1,105.1],[148.2,106.2],[146.1,106.8],[144.0,107.0],[141.9,106.8],[139.8,106.2],[137.9,105.1],[136.2,103.8],[134.9,102.1],[133.8,100.2],[133.2,98.1],[133.0,96.0],[133.2,93.9],[133.8,91.8],[134.9,89.9],[136.2,88.2],[137.9,86.9],[139.8,85.8],[141.9,85.2],[144.0,85.0],[146.1,85.2],[148.2,85.8],[150.1,86.9],[151.8,88.2],[153.1,89.9],[154.2,91.8],[154.8,93.9],[155.0,96.0]],"c":"force","w":2.2,"parte":"a"},{"t":"line","p":[133,96,155,96],"c":"force","w":2.2,"parte":"a"},{"t":"rect","p":[175.0,28,38,32],"c":"force","r":6,"vuoto":true,"parte":"a"},{"t":"text","p":[194,50],"s":"H","size":17,"c":"ax","i":true,"parte":"a"},{"t":"rect","p":[225.0,28,38,32],"c":"force","r":6,"vuoto":true,"parte":"a"},{"t":"text","p":[244,50],"s":"M","size":17,"c":"ax","i":true,"parte":"a"},{"t":"rect","p":[225.0,80,38,32],"c":"force","r":6,"vuoto":true,"parte":"a"},{"t":"text","p":[244,102],"s":"M","size":17,"c":"ax","i":true,"parte":"a"},{"t":"line","p":[264,93.6,305.6,93.6],"c":"force2","w":1.5,"parte":"t"},{"t":"line","p":[305.6,93.6,305.6,132],"c":"force2","w":1.5,"parte":"t"},{"t":"line","p":[264,98.4,310.4,98.4],"c":"force2","w":1.5,"parte":"t"},{"t":"line","p":[310.4,98.4,310.4,132],"c":"force2","w":1.5,"parte":"t"},{"t":"rect","p":[289.0,132,38,32],"c":"force2","r":6,"vuoto":true,"parte":"t"},{"t":"text","p":[308,154],"s":"X","size":17,"c":"ax","i":true,"parte":"t"},{"t":"line","p":[264,41.6,361.6,41.6],"c":"force2","w":1.5,"parte":"t"},{"t":"line","p":[361.6,41.6,361.6,132],"c":"force2","w":1.5,"parte":"t"},{"t":"line","p":[264,46.4,366.4,46.4],"c":"force2","w":1.5,"parte":"t"},{"t":"line","p":[366.4,46.4,366.4,132],"c":"force2","w":1.5,"parte":"t"},{"t":"rect","p":[345.0,132,38,32],"c":"force2","r":6,"vuoto":true,"parte":"t"},{"t":"text","p":[364,154],"s":"Z","size":17,"c":"ax","i":true,"parte":"t"},{"t":"text","p":[404,138],"s":"|ψ⟩","size":15,"c":"force2"},{"t":"text","p":[194,184],"s":"Ada measures","size":14.5,"c":"force","parte":"a"},{"t":"text","p":[340,184],"s":"Bruno corrects","size":14.5,"c":"force2","parte":"t"}]}
---
$$\parte{t}{Z^{m_2}X^{m_1}}\;\parte{a}{\bra{m_2m_1}H_2C_{21}}\;\ket\psi_2\,\parte{c}{\ket{\Phi^+}_{10}}=\tfrac12\ket\psi_0$$

[c] $\ket{\Phi^+}$ : the pair, divided between qubits $1$ and $0$ before starting
[a] Ada's measurement : two random digits, which travel on the double wires
[t] $Z^{m_2}X^{m_1}$ : Bruno's correction, chosen by those digits
:::

The factor $\tfrac12$ is the amplitude of each reading: squared it gives $\tfrac14$.

**What travels.** No particle passes from Ada to Bruno, and no description of the state. Bruno's qubit was already there. What is transferred is the condition Ada's qubit was in: from that moment every measurement on Bruno's gives what it would have given on Ada's, including the [bonds with other qubits](unit:sistemi-composti-ed-entanglement-2).

::: legge Cost of teleportation
Transferring a qubit uses up one Bell pair and two bits. With fewer than two bits it is impossible.
:::

Placed beside superdense coding, the rule shows two exchanges that are each other's reverse:

| | Used up | Sent | Obtained |
|---|---|---|---|
| Superdense coding | one pair | one qubit | two bits |
| Teleportation | one pair | two bits | one qubit |

Even the gates are the same: there Ada chooses $X$ and $Z$ and Bruno makes the Bell measurement, here Ada makes the Bell measurement and Bruno chooses $X$ and $Z$.

**What it is for.** A photon carrying a precious state is easily lost in a fibre. A lost Bell pair is replaced with another, because they are all equal. So one accumulates good pairs between two places, and only then transfers the state, with a phone call that nobody can lose. The same mechanism moves states between distant parts of a single machine, and applies hard gates to qubits [protected by a code](unit:correzione-degli-errori-3).

::: approfondimento From the laboratory to the satellite
The first experiments with photons date from $1997$: Anton Zeilinger's group in Innsbruck, and in Rome that of Francesco De Martini, with a variant in which the state sits on the same photon as the pair. In $2004$ two groups did it with trapped ions, on demand, every time. In $2017$ a Chinese group transferred states of photons from a station in Tibet, more than five thousand metres up, to the Micius satellite, up to $1400$ kilometres away. The mean fidelity was about $0.80$: the next lesson explains why that number must be compared with $\tfrac23$.
:::

## The proofs {#dimostrazione}

**The identity.** The starting state is $\tfrac1{\sqrt2}\bigl(\alpha\ket{000}+\alpha\ket{011}+\beta\ket{100}+\beta\ket{111}\bigr)$. The gate $C_{21}$ flips the middle digit where the first is $1$:

$$\tfrac1{\sqrt2}\bigl(\alpha\ket{000}+\alpha\ket{011}+\beta\ket{110}+\beta\ket{101}\bigr).$$

The gate $H_2$ replaces the first digit with $\tfrac{\ket0+\ket1}{\sqrt2}$ in the terms with $\alpha$ and with $\tfrac{\ket0-\ket1}{\sqrt2}$ in those with $\beta$. Collecting the first two digits:

$$\tfrac12\bigl[\ket{00}(\alpha\ket0+\beta\ket1)+\ket{01}(\alpha\ket1+\beta\ket0)+\ket{10}(\alpha\ket0-\beta\ket1)+\ket{11}(\alpha\ket1-\beta\ket0)\bigr].$$

The four brackets are $\ket\psi$, $X\ket\psi$, $Z\ket\psi$ and $XZ\ket\psi$. They are vectors of length $1$, so every reading has probability $\tfrac14$. Bruno applies $X^{m_1}$, then $Z^{m_2}$: since $X^2=Z^2=I$, what remains is $\ket\psi$. $\square$

**The clone is excluded.** After the measurement Ada's qubits are in $\ket{m_2m_1}$: no trace of $\alpha$ and $\beta$ remains. At no instant do two copies exist. $\square$

**Two bits are necessary.** Suppose $c$ are enough. Bruno can then **guess** those $c$ digits before receiving them, and with probability $2^{-c}$ he obtains the right qubit at once. Now let Ada teleport the qubit of a superdense coding with a two-bit message: Bruno, without having received anything, would know the message with probability at least $2^{-c}$. Yet whoever has received nothing guesses among four messages with probability exactly $\tfrac14$, otherwise the news would travel instantaneously. So $2^{-c}\le\tfrac14$, that is $c\ge2$. $\square$

## Worked examples {#esempi}

::: esempio Correction after the readings 10
The state is $0.6\ket0+0.8\ket1$, and Ada reads $m_2=1$, $m_1=0$. What does Bruno hold, and what does he do?

**Bruno's state.** The term with $\ket{10}$ is $Z\ket\psi=0.6\ket0-0.8\ket1$.

**The correction.** $m_1=0$: no $X$. $m_2=1$: one $Z$, which gives back $0.6\ket0+0.8\ket1$.
:::

::: esempio Teleportation without correction
Bruno keeps his qubit as it is, whatever Ada says. How similar is it on average to the sent state?

**The four cases.** The probabilities of recognising $\ket\psi$ in $\ket\psi$, $X\ket\psi$, $Z\ket\psi$, $XZ\ket\psi$ are $1$, $x^2$, $z^2$, $y^2$, with $(x,y,z)$ the point of $\ket\psi$ on the sphere.

**The mean.** $\tfrac14(1+x^2+y^2+z^2)=\tfrac12$, for every state: as much as a qubit taken at random. Without the phone call teleportation is worth nothing.
:::

::: esempio Teleportation of half a pair
Ada's qubit $2$ is in turn tied to a fourth qubit, Carla's: together they form $\ket{\Phi^+}$. What happens if Ada teleports it to Bruno?

**The computation.** The identity holds separately for every state of Carla's qubit, and stays true for their sum.

**The reading.** At the end Carla and Bruno own a Bell pair, and their qubits may have been born a thousand kilometres apart. In the [fourth lesson](unit:teletrasporto-e-codifica-superdensa-4) this becomes a way of building long lines.
:::

```qiskit Six random states and their corrections
from qiskit import QuantumCircuit
from qiskit.quantum_info import Statevector, partial_trace, random_statevector, state_fidelity

pair = QuantumCircuit(2)
pair.h(1)
pair.cx(1, 0)
ada = QuantumCircuit(3)
ada.cx(2, 1)
ada.h(2)

print("readings  before the correction   after")
for k in range(6):
    psi = random_statevector(2, seed=k)
    s = psi.tensor(Statevector(pair)).evolve(ada)     # psi on qubit 2, the pair on 1 and 0
    s.seed(k)
    digits, s = s.measure([1, 2])                      # m2 on the left, m1 on the right
    before = state_fidelity(psi, partial_trace(s, [1, 2]))
    bruno = QuantumCircuit(3)
    if digits[1] == "1":
        bruno.x(0)
    if digits[0] == "1":
        bruno.z(0)
    after = state_fidelity(psi, partial_trace(s.evolve(bruno), [1, 2]))
    print(f"   {digits}          {before:.3f}            {after:.3f}")
>>> uscita
readings  before the correction   after
   10          0.765            1.000
   10          0.679            1.000
   01          0.080            1.000
   00          1.000            1.000
   11          0.006            1.000
   11          0.256            1.000
```

Before the correction the similarity depends on the reading and on the state. After, it is always $1$.

## Common mistakes {#errori}

::: errore Speed greater than that of light
Ada's measurement instantly changes the description of Bruno's qubit. As long as the two digits are missing that qubit answers like a coin, in every basis. The transfer is completed when the phone call arrives, which goes at the speed of light or less.
:::

::: errore Classical digits taken as a description of the state
The digits $m_2m_1$ are four equally probable cases for every $\ket\psi$. A listener who hears them learns nothing. They tell Bruno which mirror to remove, and are silent on what the mirror reflects.
:::

::: errore Transport of matter
In science-fiction stories something is taken apart here and reassembled there. The protocol requires that the matter has already arrived: Bruno's qubit exists beforehand, and receives a state. For a large object one Bell pair would be needed for every qubit that describes it.
:::

## Exercises {#esercizi}

::: esercizio State with an imaginary amplitude [base]
Ada sends $\ket\psi=\tfrac{\ket0+i\ket1}{\sqrt2}$ and reads $m_2m_1=01$. Write Bruno's state before and after the correction.
>>> soluzione
**Before.** $X\ket\psi=\tfrac{\ket1+i\ket0}{\sqrt2}$, which up to the phase $i$ is $\tfrac{\ket0-i\ket1}{\sqrt2}$: the opposite point of the sphere.
---
**After.** One $X$, no $Z$: $\tfrac{\ket0+i\ket1}{\sqrt2}$ is back.
:::

::: esercizio Teleportation to the Moon [base]
Ada is on Earth, Bruno on the Moon, $384\,000$ kilometres away. The pair is already divided. How much time passes at least between Ada's measurement and the appearance of $\ket\psi$ in Bruno's hands? And for $100$ qubits, how many digits does Ada say?
>>> soluzione
**The time.** $\tfrac{3.84\cdot10^8}{3.00\cdot10^8}=1.28$ seconds: the journey of the two digits by radio.
---
**The digits.** Two per qubit: $200$ bits, and a hundred Bell pairs used up.
:::

::: esercizio Wrong Bell pair [medio]
The source distributes $\ket{\Psi^-}=\tfrac{\ket{01}-\ket{10}}{\sqrt2}$ instead of $\ket{\Phi^+}$, and Bruno knows it. How does his correction change?
>>> soluzione
**The pair.** Acting on Bruno's qubit alone, $XZ$ takes $\tfrac{\ket{00}+\ket{11}}{\sqrt2}$ to $\tfrac{\ket{01}-\ket{10}}{\sqrt2}$: indeed $XZ\ket0=\ket1$ and $XZ\ket1=-\ket0$.
---
**The effect.** Those two gates act on qubit $0$, and Ada can measure before or after them. So Bruno finds the state of the usual protocol with one extra $XZ$.
---
**The correction.** He adds $1$ to both digits, modulo $2$: he applies $X$ if $m_1=0$ and $Z$ if $m_2=0$. At most a sign in front of the whole state is left, which no measurement sees.
:::

::: esercizio Loss of one classical digit [medio]
The line drops and Bruno receives only $m_1$. He corrects with $X$ when needed, and knows nothing of $m_2$. Which states arrive unharmed? What is the mean fidelity over the whole sphere?
>>> soluzione
**The state.** With probability one half Bruno has $\ket\psi$, otherwise $Z\ket\psi$: his arrow $(x,y,z)$ becomes $(0,0,z)$.
---
**The unharmed states.** $\ket0$ and $\ket1$. The digit $m_2$ served the signs, and those two states have none.
---
**The mean.** The fidelity is $\tfrac{1+z^2}2$. On a sphere the mean of $z^2$ is $\tfrac13$, so one gets $\tfrac23$: exactly as much as Ada would do by measuring the state and telling the digit read.
:::

::: esercizio Gate applied before the state [avanzato]
Before the teleportation Bruno applies a gate $U$ to his half of the pair. What does he hold after Ada's measurement? For $U=H$ find the correction that leaves him with $H\ket\psi$. For which gates $U$ is the correction still made with $X$ and $Z$?
>>> soluzione
**The state.** The gate $U$ and Ada's measurement touch different qubits, and the order is immaterial: Bruno has $U\,X^{m_1}Z^{m_2}\ket\psi$.
---
**The case of $H$.** Since $HX=ZH$ and $HZ=XH$, the state is $Z^{m_1}X^{m_2}H\ket\psi$. Bruno applies $Z^{m_1}$ and then $X^{m_2}$: the two digits swap jobs.
---
**In general.** $UXU^\dagger$ and $UZU^\dagger$ must still be products of $X$ and $Z$: these are the [Clifford gates](unit:universalita-e-compilazione-1). For $T$ one finds $TXT^\dagger\propto SX$, and the correction requires an $S$. It is the way [correcting codes](unit:correzione-degli-errori-3) apply $T$: first the pair is prepared, at leisure, then one teleports through it. $\square$
:::

## Did you get it? {#domande}

::: domanda Fate of the original
At the end of the teleportation, in which state is Ada's qubit $2$?
( ) Entangled with Bruno's qubit. | The measurement has dissolved every bond.
( ) In $\ket\psi$, as at the start. | It would be a clone, and the theorem forbids it.
(x) In $\ket0$ or $\ket1$, according to the digit read. | The measurement has erased $\alpha$ and $\beta$ from Ada's side.
:::

::: domanda Resources for three qubits
Ada wants to teleport three qubits entangled with one another. What does she need?
(x) Three Bell pairs and six bits. | They are teleported one at a time, and the bonds are preserved.
( ) One Bell pair and six bits. | Every qubit uses up its own pair.
( ) Three Bell pairs and eight bits, one per amplitude. | The amplitudes stay unknown: two digits per qubit are phoned.
:::

::: domanda Information in Ada's digits
A spy records all of Ada's phone calls to Bruno. What does she know about the transferred states?
( ) The signs, because $m_2$ concerns $Z$. | $m_2$ tells which correction to make, and is silent on the starting sign.
( ) The most probable value of each qubit. | The digits are independent of $\alpha$ and $\beta$.
(x) Nothing: the four pairs of digits have probability $\tfrac14$ for any state. | The announcement is noise for whoever lacks the pair.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- With a Bell pair and two digits an unknown state passes from one qubit to another, far away.
- Ada's Bell measurement gives four equally probable readings, and leaves Bruno with $\ket\psi$, $X\ket\psi$, $Z\ket\psi$ or $XZ\ket\psi$.
- Bruno applies $X^{m_1}$ and then $Z^{m_2}$. Without the digits he holds a coin.
- The original is destroyed and the pair used up: no copy, no instantaneous message.
- It is superdense coding read in reverse: two bits in exchange for one qubit.
:::

**Before this lesson**: [Superdense coding](unit:teletrasporto-e-codifica-superdensa-1); [The no-cloning theorem](unit:misura-e-regola-di-born-4).

**After this lesson**: [Fidelity and distillation](unit:teletrasporto-e-codifica-superdensa-3).

**Further reading**: C. H. Bennett, G. Brassard, C. Crépeau, R. Jozsa, A. Peres, W. K. Wootters, “Teleporting an unknown quantum state via dual classical and Einstein-Podolsky-Rosen channels”, *Physical Review Letters*, 1993; D. Bouwmeester and others, “Experimental quantum teleportation”, *Nature*, 1997; J.-G. Ren and others, “Ground-to-satellite quantum teleportation”, *Nature*, 2017.

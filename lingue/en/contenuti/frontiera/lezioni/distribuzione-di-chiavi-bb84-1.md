---
unit: distribuzione-di-chiavi-bb84-1
titolo: The BB84 protocol
sottotitolo: Two distant people build a secret key with photons prepared in two bases and a public phone call
volume: Quantumbra, galaxy of quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Delivery of a secret key
A message can be hidden perfectly by adding to it a sequence of random digits, as long as the message and used only once. Whoever holds it takes it away and reads, whoever lacks it sees noise. The method has been known for a century, and has a single defect: the sequence must be delivered. A courier can be bribed, a line can be tapped, and whoever has copied the key leaves no trace. How do you deliver a secret to someone far away?
:::

The [key exchanges](unit:gruppi-anelli-e-campi-finiti-4) in use entrust the secret to a hard computational problem, and a large enough [quantum machine](unit:algoritmo-di-shor-4) will solve it. In $1984$ Charles Bennett and Gilles Brassard proposed another guarantee: a line on which listening **spoils** what passes. The name joins their initials and the year.

## The idea in words {#idea}

::: idea A box with two doors
A box has two doors, one at the front and one on the side. Ada writes a digit behind one of the two, chosen by lot, and sends it. Whoever opens the right door reads the digit. Whoever opens the other finds a random digit, and by opening it erases the true one. From outside the boxes are all alike. Bruno opens one door of each by lot; then he phones Ada and tells her only **which** he opened. They keep the boxes in which the choices coincide, and throw away the others.
:::

At the time of the phone call the boxes are already open. Whoever listens to it learns which door should have been opened when it is too late to do so.

The analogy has two limits.

- A box can be X-rayed. For a photon [no-cloning](unit:misura-e-regola-di-born-4) guarantees that no device, present or future, reads the digit without knowing the basis.
- In the box the second digit is hidden somewhere. In a photon polarised along one basis the digit of the other basis is **missing**.

## The guided experiment {#esperimento}

Every column is a photon. From the top: the digit and the basis chosen by Ada, the polarisation sent, Bruno's basis and reading. The green columns are those in which the bases coincide.

::: previsione Differing digits before the comparison of bases
A thousand photons, perfect line, nobody listening. Before comparing the bases, in how many positions does Bruno's reading differ from Ada's digit?
( ) None: the line is perfect.
(x) About $250$.
( ) About $500$.
( ) About $750$.
>>> esito
About $250$. Half of the time the bases coincide, and the digits are equal. In the other half Bruno reads a coin, which falls on the right side one time in two. Three quarters of right digits mixed with a quarter of wrong ones, without knowing which: that is why the phone call is needed.
:::

::: laboratorio chiavi
{"vista":"scambio","scelte":[{"nome":"nobody listening","eva":0},{"nome":"Eve stops one photon in two","eva":0.5},{"nome":"Eve stops them all","eva":1}]}
---
Untick the announced bases and try to say which of Bruno's readings are reliable. Then tick it again: how many columns are left, out of sixteen? Change photons a few times. Finally let Eve in, and look for the orange columns.
:::

The green columns are eight on average. With Eve orange columns appear, in which the basis is the same and the digit is different: the [next lesson](unit:distribuzione-di-chiavi-bb84-2) deals with them.

## The formalism {#formalismo}

::: definizione One-time pad
Given a message $m$ and a key $k$, two sequences of bits of the same length, the ciphertext is $c=m\oplus k$, the sum modulo $2$ position by position. Whoever has the key computes $c\oplus k=m$. The key is chosen by lot among all possible sequences, and is used only once.
:::

Claude Shannon proved in $1949$ that this cipher is perfect: whoever sees $c$ knows about the message as much as they knew before. He also proved that such security **requires** a key as long as the message. The problem of communicating in secret reduces entirely to that of distributing keys.

::: definizione Conjugate bases
Two bases of a qubit are **conjugate** when every state of one, measured in the other, gives the two answers with probability $\tfrac12$. BB84 uses

| Digit | Basis $+$ | Basis $\times$ |
|---|---|---|
| $0$ | $\ket0$, polarisation at $0°$ | $\ket+$, polarisation at $45°$ |
| $1$ | $\ket1$, polarisation at $90°$ | $\ket-$, polarisation at $135°$ |
:::

::: lettura Four states, two bases
{"w":420,"h":190,"items":[{"t":"rect","p":[22,42,198,60],"c":"force","r":6,"vuoto":true,"parte":"p"},{"t":"text","p":[46,80],"s":"+","size":24,"c":"force","parte":"p"},{"t":"arrow","p":[104,72,121.0,72.0],"c":"force","w":2.6,"parte":"p"},{"t":"arrow","p":[104,72,87.0,72.0],"c":"force","w":2.6,"parte":"p"},{"t":"arrow","p":[180,72,180.0,55.0],"c":"force","w":2.6,"parte":"p"},{"t":"arrow","p":[180,72,180.0,89.0],"c":"force","w":2.6,"parte":"p"},{"t":"rect","p":[22,116,198,60],"c":"force2","r":6,"vuoto":true,"parte":"x"},{"t":"text","p":[46,154],"s":"×","size":24,"c":"force2","parte":"x"},{"t":"arrow","p":[104,146,116.0208152801713,133.97918471982868],"c":"force2","w":2.6,"parte":"x"},{"t":"arrow","p":[104,146,91.9791847198287,158.02081528017132],"c":"force2","w":2.6,"parte":"x"},{"t":"arrow","p":[180,146,167.97918471982868,133.97918471982868],"c":"force2","w":2.6,"parte":"x"},{"t":"arrow","p":[180,146,192.02081528017132,158.02081528017132],"c":"force2","w":2.6,"parte":"x"},{"t":"text","p":[104,24],"s":"digit 0","size":15,"c":"muted"},{"t":"text","p":[180,24],"s":"digit 1","size":15,"c":"muted"},{"t":"arrow","p":[234,72,300,72],"c":"muted","w":2,"parte":"g"},{"t":"arrow","p":[234,88,300,132],"c":"muted","w":2,"dash":"5 4","parte":"s"},{"t":"text","p":[310,62],"s":"same basis:","size":15,"c":"ax","a":"start","parte":"g"},{"t":"text","p":[310,82],"s":"right digit","size":15,"c":"ax","a":"start","parte":"g"},{"t":"text","p":[310,136],"s":"other basis:","size":15,"c":"muted","a":"start","parte":"s"},{"t":"text","p":[310,156],"s":"a coin","size":15,"c":"muted","a":"start","parte":"s"}]}
---
$$|\braket{0}{1}|^2=0,\qquad\parte{s}{|\braket{0}{+}|^2=\tfrac12}$$

[p] basis $+$ : horizontal is $0$, vertical is $1$
[x] basis $\times$ : the two diagonals
[g] same basis : orthogonal states, and Bruno reads Ada's digit with certainty
[s] different basis : the reading is random, and the starting state is lost
:::

::: metodo BB84 protocol
1. For every photon Ada chooses by lot a digit and a basis, and sends the corresponding state.
2. Bruno chooses a basis by lot and measures. He notes basis and reading.
3. When the photons have arrived, on a public line, the two announce the **bases**. They keep the positions in which they coincide: the **sifted key**.
4. They choose some of those positions by lot, compare their digits and then throw them away. If the errors are too many, they start again.
5. They [correct the remaining errors and shorten the key](unit:distribuzione-di-chiavi-bb84-3) until what an intruder may know of it is erased.
:::

Only one digit is announced in public, that of the basis. The other stays between Ada and Bruno.

::: legge Invisibility of the basis
A photon carrying a random digit has the same density matrix in both bases:

$$\tfrac12\ket0\!\bra0+\tfrac12\ket1\!\bra1=\tfrac12\ket+\!\bra++\tfrac12\ket-\!\bra-=\tfrac12I.$$

No measurement on it can reveal which basis Ada has chosen.
:::

So whoever intercepts a photon must guess. If they wait for the phone call to learn the basis, the photon has already had to reach Bruno; if they keep it, Bruno notices it is missing and that position falls.

**The signature on the phone call.** The public line can be heard by everybody, provided nobody **alters** it. An intruder who cut both the fibre and the telephone could play Bruno's part with Ada and Ada's with Bruno. An authenticity check is needed, and for that a small key shared in advance. Part of every new key is used to authenticate the next phone call: the protocol **lengthens** a secret, and to begin it wants a short one.

::: approfondimento First experimental realisation, 1989
The idea was presented at a conference in Bangalore and for years almost nobody took it seriously. In the autumn of $1989$ Bennett, Brassard and some students built the first device: the photons crossed thirty-two centimetres of air. Brassard later recounted that the power supplies hummed differently according to the polarisation being prepared: the transmission was inviolable, as long as the spy was deaf. The joke contains a serious lesson. Proofs concern states, and devices have other voices.
:::

## The proofs {#dimostrazione}

**The one-time pad is perfect.** Fix the ciphertext $c$. For every message $m$ there is one and only one key that turns it into $c$, namely $k=m\oplus c$, and it has probability $2^{-n}$. So $P(c\mid m)=2^{-n}$ for every $m$. By [Bayes' theorem](unit:probabilita-e-teorema-di-bayes-1) $P(m\mid c)=P(m)$: seeing $c$ leaves the probabilities of the messages as they were. $\square$

**The key must be as long as the message.** With fewer keys than messages, from a given $c$ one could go back only to some $m$: the others would have $P(m\mid c)=0$, and the interceptor would have learnt something. $\square$

**The basis is invisible.** In the $0,1$ basis $\ket\pm\!\bra\pm=\tfrac12\begin{pmatrix}1&\pm1\\\pm1&1\end{pmatrix}$. The average of the two matrices cancels the off-diagonal terms and leaves $\tfrac12I$, like the average of $\ket0\!\bra0$ and $\ket1\!\bra1$. $\square$

## Worked examples {#esempi}

::: esempio Exchange of eight photons
Ada chooses the digits $0\,1\,1\,0\,1\,0\,0\,1$ and the bases $+\times\times++\times+\times$. Bruno measures with $+\,+\times\times+\times\times\,\times$. What is the sifted key?

**The positions.** The bases coincide in the first, third, fifth, sixth and eighth.

**The key.** Ada's digits in those places: $0\,1\,1\,0\,1$. Bruno has read the same.
:::

::: esempio Use of the key
With the key $01101$ encrypt $10011$ and then decrypt.

**Ada.** $10011\oplus01101=11110$.

**Bruno.** $11110\oplus01101=10011$.

**The reading.** Every digit of the message uses up one digit of key, and about two photons that have arrived and been measured.
:::

::: esempio Photons for a key of 256 digits
On a line one photon in ten arrives. Ada and Bruno sacrifice to the check one fifth of the kept positions. How many photons must Ada send, on average?

**The shares.** $\tfrac1{10}$ arrive, the bases coincide in $\tfrac12$, after the check $\tfrac45$ is left: in all $0.04$.

**The number.** $\tfrac{256}{0.04}=6400$, not counting the final shortening.
:::

```python A word encrypted with simulated photons
import random

rng = random.Random(84)
coin = lambda: rng.getrandbits(1)
sifted_a, sifted_b, sent = [], [], 0
while len(sifted_a) < 48:
    sent += 1
    digit, basis_a, basis_b = coin(), coin(), coin()
    read = digit if basis_a == basis_b else coin()
    if basis_a == basis_b:                       # the phone call
        sifted_a.append(digit)
        sifted_b.append(read)
errors = sum(a != b for a, b in zip(sifted_a[:16], sifted_b[:16]))
print("photons:", sent, " errors over 16 compared digits:", errors)

def to_bytes(bit):
    return bytes(int("".join(map(str, bit[k : k + 8])), 2) for k in range(0, len(bit), 8))

key_a, key_b = to_bytes(sifted_a[16:]), to_bytes(sifted_b[16:])
cipher = bytes(x ^ k for x, k in zip(b"GAIA", key_a))
print("key :", key_a.hex(), "\nsent:", cipher.hex())
print("Bruno reads:", bytes(x ^ k for x, k in zip(cipher, key_b)).decode())
>>> uscita
photons: 100  errors over 16 compared digits: 0
key : 365b302e 
sent: 711a796f
Bruno reads: GAIA
```

Four letters are thirty-two bits. With the sixteen digits spent on the check about a hundred photons are needed, on a line without losses.

## Common mistakes {#errori}

::: errore Message carried by the photons
The photons carry digits drawn by lot, and nobody knows in advance which will become the key. The message travels afterwards, encrypted, on any line. If an intruder disturbs the exchange a random sequence is thrown away, and no secret has been lost.
:::

::: errore Premature announcement of the bases
If Ada announces the bases before Bruno has measured, whoever is on the line measures in the right one, reads every digit and sends on an identical photon. No error gives them away. The order of the steps is the security.
:::

::: errore Digits chosen by a predictable method
A pseudorandom generator produces sequences that whoever knows the seed can rebuild. Digits and bases must be truly drawn by lot, for example by measuring another qubit.
:::

## Exercises {#esercizi}

::: esercizio Sifted key of ten photons [base]
Ada: digits $1\,0\,0\,1\,1\,0\,1\,0\,1\,1$, bases $\times++\times++\times\times+\times$. Bruno: bases $\times\times+++\times\times++\times$. Write the key. What can be said of Bruno's other readings?
>>> soluzione
**The positions.** The first, third, fifth, seventh, ninth and tenth coincide: $1\,0\,1\,1\,1\,1$.
---
**The others.** They are four coins, independent of Ada's digits: on average two right by chance.
:::

::: esercizio Encryption and decryption [base]
With the key of the previous exercise encrypt the message $010010$. What does an interceptor read who tries the key $000000$?
>>> soluzione
**The ciphertext.** $010010\oplus101111=111101$.
---
**The attempt.** He reads $111101$, and nothing tells him whether it is right: every message of six digits can be obtained with some key, all equally probable.
:::

::: esercizio Key used twice [medio]
Ada encrypts two messages with the same key: $c_1=m_1\oplus k$ and $c_2=m_2\oplus k$. What does someone get who adds the two ciphertexts? If they know that $m_1$ is the word "SI", what do they obtain?
>>> soluzione
**The sum.** $c_1\oplus c_2=m_1\oplus m_2$: the key has vanished.
---
**The known word.** Adding $m_1$ one reads $m_2$ in full, and from $c_1$ one obtains $k$. In the nineteen-forties some Soviet keys were printed twice, and part of those messages was read in this way.
:::

::: esercizio Key generation rate [medio]
A source emits $10^8$ photons per second, $1\%$ of them arrive and are detected, and a quarter of the kept positions goes into the check. How many digits of key are obtained per second? Are they enough for a phone call at $10$ kilobits per second? And for a film at $5$ megabits per second?
>>> soluzione
**The digits.** $10^8\cdot0.01\cdot\tfrac12\cdot\tfrac34=3.75\cdot10^5$ per second.
---
**The uses.** The phone call yes, the film no: thirteen times as much would be needed. This is why the quantum key often feeds an ordinary cipher, frequently changing its key of $256$ bits, and the security goes back to depending on that cipher.
:::

::: esercizio Bases chosen with different frequencies [avanzato]
Ada and Bruno choose the basis $+$ with probability $0.9$. Which share of the positions is kept? An intruder always measures in the basis $+$: which share of errors does he leave overall, among the kept positions? How must the check be modified?
>>> soluzione
**The share.** $0.81+0.01=0.82$, instead of $0.5$.
---
**The errors.** The intruder disturbs only the basis $\times$, and there he errs one time in two: $\tfrac{0.01\cdot0.5}{0.82}=0.6\%$. It looks like harmless noise, while he has read almost everything.
---
**The remedy.** The errors are counted **separately** in the two bases: in $\times$ they show up at $50\%$. With this precaution the unbalanced choice is safe, and almost doubles the yield. $\square$
:::

## Did you get it? {#domande}

::: domanda Content of the public communication
Ada and Bruno announce all the bases in public. Why does a listener not know the key?
(x) The basis tells which question to ask the photon, and the photon has already been measured by Bruno. | The answer has stayed between Ada and Bruno.
( ) The announced bases are false. | They are true, otherwise the key would come out different.
( ) The bases are encrypted. | They travel in the clear.
:::

::: domanda Photon measured in the other basis
Ada sends the digit $0$ in the basis $\times$. Bruno measures in the basis $+$ and reads $0$. What has he learnt?
(x) Nothing, until Ada announces her basis; and then he will discard the position. | His reading is a coin.
( ) Ada's digit. | The coincidence is accidental: he would have read $1$ half of the time.
( ) That the basis was right. | The reading $0$ comes out with both bases.
:::

::: domanda Unauthenticated public channel
An intruder controls both the fibre and the public line, and can alter both. What can he do?
( ) Copy the photons and send them on intact. | Copying is forbidden in any case.
( ) Nothing: quantum mechanics protects the phone call too. | It protects the photons. The phone call is ordinary communication.
(x) Two separate exchanges, one with Ada and one with Bruno, without errors in either. | Ada and Bruno believe they are talking to each other: an initial key is needed to recognise each other.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- A perfect cipher requires a random key, as long as the message and used once.
- BB84 builds it by sending random digits in two conjugate bases, $+$ and $\times$.
- The bases are announced after the measurements; the positions in which they coincide are kept, about half.
- A photon in flight has density matrix $\tfrac12I$, and hides its own basis.
- The phone call can be public, and must be authentic: a short initial secret is needed.
:::

**Before this lesson**: [The no-cloning theorem](unit:misura-e-regola-di-born-4); [Reed-Solomon codes and key exchange](unit:gruppi-anelli-e-campi-finiti-4).

**After this lesson**: [Interception and error rate](unit:distribuzione-di-chiavi-bb84-2).

**Further reading**: C. H. Bennett, G. Brassard, “Quantum cryptography: public key distribution and coin tossing”, *Proceedings of the IEEE International Conference on Computers, Systems and Signal Processing*, Bangalore, 1984; G. Brassard, “Brief history of quantum cryptography: a personal perspective”, 2005; C. E. Shannon, “Communication theory of secrecy systems”, *Bell System Technical Journal*, 1949.

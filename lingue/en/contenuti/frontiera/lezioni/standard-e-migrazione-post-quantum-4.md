---
unit: standard-e-migrazione-post-quantum-4
titolo: Hybrid exchanges and migration plan
sottotitolo: Two secrets of different origin in a single key, their weight on the network, and the order in which to change
volume: Quantumbra, galaxy of quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Choice between an old system and a young one
Elliptic curves have forty years of examinations behind them, and will fall to the [quantum machine](unit:standard-e-migrazione-post-quantum-1). ML-KEM resists that machine, as far as is known, and is only a few years old. In July $2022$ another candidate of the same competition, SIKE, was broken in an hour on an ordinary computer, after eleven years of favourable studies. Ada must choose today the lock for data to be kept for twenty years. Which one?
:::

Both. Two exchanges are made, two secrets are obtained and mixed into a single key. Whoever wants the key must break them **both**. It is the form that web browsing has taken, and it remains to be seen how much it costs.

## The idea in words {#idea}

::: idea Two ropes from different makers
A climber ties on to two ropes. One is of a type tested by generations, and is known to give way in frost. The other is made of a new fibre, which resists frost, and which nobody has yet seen grow old. The two ropes pass through different anchors. As long as one of the two holds, the climber stays hanging. The risk of falling is the risk that they give way together, for reasons that have nothing in common.
:::

The analogy has two limits.

- A fraying rope can be seen, and one goes back down. A broken lock is silent, and whoever uses it carries on.
- Two ropes tied to the same carabiner are worth one carabiner. The point where the two secrets join must be built with the same care.

## The guided experiment {#esperimento}

The laboratory weighs a **handshake**, that is the messages with which a program and a service agree before exchanging data. Every box is a network packet. The yellow boxes exceed the quantity that the service can send before receiving a confirmation.

::: previsione Delay of a hybrid exchange
The hybrid exchange adds $2272$ bytes to a handshake. On a line of $10$ megabits per second, with $80$ milliseconds there and back, by how much does the opening of a page lengthen?
( ) By $80$ milliseconds: an extra journey is needed.
( ) It doubles.
(x) By about two milliseconds.
( ) By about half a second.
>>> esito
$2272\cdot8$ bits at $10$ megabits per second are $1.8$ milliseconds. Everything fits in the first sending, and the journeys stay the same. The key exchange is the easy part of the migration; the real weight lies in the signatures.
:::

::: laboratorio migrazione
{"vista":"misto","viaggio":80,"scelte":[{"nome":"today, before the change","scambio":"X25519","firma":"ECDSA P-256"},{"nome":"hybrid exchange","scambio":"X25519MLKEM768","firma":"ECDSA P-256"},{"nome":"hybrid exchange and new signatures","scambio":"X25519MLKEM768","firma":"ML-DSA-44"}]}
---
Go from the first situation to the second and look at the two lights: what turns green, and what stays red? Then change the signatures: how many yellow boxes appear, and how much does the wait grow? Finally try SLH-DSA.
:::

With ML-DSA-44 the bytes of the service become $16\,844$ and exceed the first sending, of $14\,600$: the service stops to wait, and the delay goes from $80$ to $160$ milliseconds.

## The formalism {#formalismo}

::: definizione Hybrid exchange
Two independent key exchanges are performed, which give the secrets $K_1$ and $K_2$, and the working key is derived

$$K=H(K_1\,\Vert\,K_2\,\Vert\,\text{messages exchanged}),$$

where $H$ is a hash function and $\Vert$ means "followed by".
:::

::: legge Security of a hybrid exchange
If at least one of the two exchanges is secure, and $H$ behaves like a function chosen by lot, then $K$ is indistinguishable from a random key.
:::

::: lettura Combination of two secrets
{"w":424,"h":180,"items":[{"t":"rect","p":[18,28,126,44],"c":"force","r":6,"vuoto":true,"parte":"x"},{"t":"text","p":[81,56],"s":"X25519","size":15,"c":"force","parte":"x"},{"t":"arrow","p":[150,50,212,88],"c":"force","w":2.6,"parte":"x"},{"t":"rect","p":[18,104,126,44],"c":"accent","r":6,"vuoto":true,"parte":"k"},{"t":"text","p":[81,132],"s":"ML-KEM-768","size":15,"c":"accent","parte":"k"},{"t":"arrow","p":[150,126,212,92],"c":"accent","w":2.6,"parte":"k"},{"t":"rect","p":[220,68,62,44],"c":"muted","r":6,"vuoto":true},{"t":"text","p":[251,97],"s":"H","size":19,"c":"ax","i":true},{"t":"arrow","p":[288,90,338,90],"c":"force2","w":3,"parte":"c"},{"t":"text","p":[374,96],"s":"K","size":22,"c":"force2","i":true,"parte":"c"},{"t":"text","p":[81,18],"s":"falls to Shor","size":14,"c":"force","parte":"x"},{"t":"text","p":[81,168],"s":"young","size":14,"c":"accent","parte":"k"},{"t":"text","p":[300,142],"s":"it is enough that either holds","size":14.5,"c":"force2","parte":"c"}]}
---
$$\parte{c}{K}=H(\parte{k}{K_{\text{ML-KEM}}}\,\Vert\,\parte{x}{K_{\text{X25519}}}\,\Vert\,\dots)$$

[x] $K_{\text{X25519}}$ : solid against ordinary machines, lost with the quantum one
[k] $K_{\text{ML-KEM}}$ : designed to resist both, and young
[c] $K$ : requires knowing both secrets
:::

In web browsing the group is called **X25519MLKEM768**. The program sends $1184+32=1216$ bytes, the service answers with $1088+32=1120$. In August $2026$ it became a technical standard of the network, RFC $10024$, when the most widespread programs had already been using it for some time.

**The signatures weigh more.** A handshake contains a single key exchange, and usually five signatures and two public keys: those of the certificates, those of the logs that watch over them, and the one the service makes on the spot. The count is the laboratory's, which adds a fixed part of $250$ and $1000$ bytes:

| Exchange | Signatures | Bytes from the service | Journeys |
|---|---|---|---|
| X25519 | ECDSA P-256 | $1480$ | $1$ |
| X25519MLKEM768 | ECDSA P-256 | $2568$ | $1$ |
| X25519MLKEM768 | ML-DSA-44 | $16\,844$ | $2$ |
| X25519MLKEM768 | SLH-DSA-128s | $41\,464$ | $2$ |

::: legge Threshold of the first sending
At the beginning of a connection a service can send about ten packets, $14\,600$ bytes, before receiving a confirmation. Beyond that threshold the wait grows by a whole journey there and back.
:::

This is why signatures are migrated later, and ways of sending fewer of them are being studied: a [Merkle tree](unit:standard-e-migrazione-post-quantum-3) that summarises many certificates in a single root, or certificates already known to the program.

::: metodo Migration plan
1. **Inventory.** List the programs, devices and contracts that use RSA or elliptic curves, including the libraries hidden in other products.
2. **Priorities.** Sort them by [duration of the secret and time of replacement](unit:standard-e-migrazione-post-quantum-1).
3. **Key exchanges.** Activate the hybrid form where programs and services already offer it: often an update is enough.
4. **Long-lived signatures.** Start-up programs, archive documents, roots of trust.
5. **Ordinary signatures.** Certificates and authentication, when the new formats are available.
6. **Retirement.** Switch off the old systems, and check that nobody still accepts them as a fallback.
:::

::: definizione Cryptographic agility
A system is **agile** when the algorithm can be replaced without rewriting the rest: the name of the algorithm travels with the data, the formats allow different lengths, the choice sits in a single place.
:::

Today one prepares the present migration, and also the next one.

::: approfondimento Fall of SIKE
SIKE protected keys with paths between elliptic curves. It had the shortest keys of the competition, and had reached the reserve finalists. Wouter Castryck and Thomas Decru used a theorem of geometry of $1997$ and opened it with a single processor. Three years earlier two large network companies had tried it with millions of users, in **hybrid** form with an ordinary curve: on the day of the announcement none of those conversations turned out to be readable. The episode explains why the French and the German agencies recommend the hybrid form. Others, like the United States one for national security networks, consider it optional, because two systems are also two programs in which to make mistakes.
:::

## The proofs {#dimostrazione}

**With the sum.** Take the simplest combination, $K=K_1\oplus K_2$, and suppose the attacker knows $K_1$. If $K_2$ is uniform and unknown, $K$ is the result of a [one-time pad](unit:distribuzione-di-chiavi-bb84-1) with key $K_2$: uniform too, whatever $K_1$ is. The roles are symmetric. $\square$

**Why the hash is used.** The sum protects from whoever listens. Whoever can also **alter** the messages modifies that of the broken exchange, and observes how $K$ changes: with the sum it changes predictably. With $K=H(K_1\Vert K_2\Vert\text{messages})$ every change, even of one bit, gives a key unrelated to the previous one. If $H$ is a random function, whoever does not know $K_2$ has never asked for its value at that point, and $K$ appears random to them. $\square$

## Worked examples {#esempi}

::: esempio Size of the hybrid exchange
Derive the bytes of the two parts of X25519MLKEM768 from the [sizes of ML-KEM](unit:crittografia-su-reticoli-4). How many packets of $1460$ bytes does the first message of the program take, which contains another $250$?

**The parts.** Public key and point of the curve: $1184+32=1216$. Ciphertext and point: $1088+32=1120$.

**The packets.** $250+1216=1466$: two, by six bytes. Some network devices, used to a first message in a single packet, at first broke the connection.
:::

::: esempio Signatures and journeys
With ML-DSA-44 key and signature take $1312$ and $2420$ bytes. Count the bytes of the service and the journeys.

**The bytes.** $1000+1120+2\cdot1312+5\cdot2420=16\,844$.

**The journeys.** $16\,844>14\,600$: two. On a mobile network of $80$ milliseconds the wait doubles.
:::

::: esempio Plan for a medical practice
A practice has a booking website, an archive of records with a provider, e-mail, cards for opening the doors. In which order does it act?

**First.** The link with the archive: secrets of thirty years. The provider is asked for the hybrid exchange, in writing.

**Second.** Mail and website: usually an update of the programs.

**Last.** The cards: signatures verified on the spot, to be changed at the next replacement.
:::

```python Combined key and weight of the handshakes
from hashlib import sha256
from math import ceil

def combine(k1, k2, messages):
    return sha256(k1 + k2 + messages).hexdigest()[:24]

curve, lattice, said = b"\x11" * 32, b"\x22" * 32, b"hello"
print("key                       ", combine(lattice, curve, said))
print("one bit different in first secret ", combine(b"\x23" + lattice[1:], curve, said)[:24])
print("a retouched message               ", combine(lattice, curve, said + b"!")[:24])

exchanges = {"X25519": (32, 32), "X25519MLKEM768": (1216, 1120), "SecP384r1MLKEM1024": (1665, 1665)}
signatures = {"ECDSA P-256": (64, 64), "ML-DSA-44": (1312, 2420), "ML-DSA-65": (1952, 3309), "SLH-DSA-128s": (32, 7856)}
print(f"\n{'exchange':20}{'signature':14}{'client':>8}{'service':>10}  packets  journeys")
for s, (out, back) in exchanges.items():
    for f, (key, mark) in signatures.items():
        client, service = 250 + out, 1000 + back + 2 * key + 5 * mark
        journeys, window, left = 1, 14600, service
        while left > window:                         # at every confirmation the service can send twice as much
            journeys, left, window = journeys + 1, left - window, 2 * window
        print(f"{s:20}{f:14}{client:8}{service:10}{ceil(service / 1460):11}{journeys:8}")
>>> uscita
key                        e5b3f57ef4f5300c90d02bd4
one bit different in first secret  a7cfd5b80a01f0493af0d0e5
a retouched message                b7f8a3168bc29becf2816c35

exchange            signature       client   service  packets  journeys
X25519              ECDSA P-256        282      1480          2       1
X25519              ML-DSA-44          282     15756         11       2
X25519              ML-DSA-65          282     21481         15       2
X25519              SLH-DSA-128s       282     40376         28       2
X25519MLKEM768      ECDSA P-256       1466      2568          2       1
X25519MLKEM768      ML-DSA-44         1466     16844         12       2
X25519MLKEM768      ML-DSA-65         1466     22569         16       2
X25519MLKEM768      SLH-DSA-128s      1466     41464         29       2
SecP384r1MLKEM1024  ECDSA P-256       1915      3113          3       1
SecP384r1MLKEM1024  ML-DSA-44         1915     17389         12       2
SecP384r1MLKEM1024  ML-DSA-65         1915     23114         16       2
SecP384r1MLKEM1024  SLH-DSA-128s      1915     42009         29       2
```

Changing the exchange barely moves the numbers. Changing the signatures multiplies them by six, or by sixteen.

## Common mistakes {#errori}

::: errore Choice between the two exchanges
Offering the program **one** of the two exchanges, depending on which it knows, gives the security of the worse one: an intruder on the line can erase the new one from the list. Hybrid means performing them both, always.
:::

::: errore Migration limited to key exchange
With the hybrid exchange the conversations are protected, and the service still introduces itself with an old signature. On the day of the machine an intruder will be able to pose as that service. The work ends when the old signatures are refused.
:::

::: errore In-house implementation of an algorithm
The mathematics of ML-KEM fits on a page, and a program that performs it in slightly different times depending on the secret reveals it to whoever holds a stopwatch. One uses libraries examined by many, and checks them against the official examples.
:::

## Exercises {#esercizi}

::: esercizio Group of category five [base]
The group SecP384r1MLKEM1024 joins ML-KEM-1024 with a curve whose points take $97$ bytes. How many bytes do the two parties send?
>>> soluzione
**The program.** $1568+97=1665$.
---
**The service.** The ciphertext too is $1568$ bytes: again $1665$.
:::

::: esercizio Sensor on a slow line [base]
A sensor transmits at $5$ kilobits per second. How long does the exchange with X25519 last, $64$ bytes in all? And with X25519MLKEM768, $2336$ bytes? What can be done to make it bearable?
>>> soluzione
**The times.** $\tfrac{64\cdot8}{5000}=0.10$ seconds and $\tfrac{2336\cdot8}{5000}=3.7$ seconds.
---
**The remedy.** Making the exchange rarely and deriving many keys from one, or writing a secret one in the factory: secret-key ciphers hold, and weigh little.
:::

::: esercizio Risk of three choices [medio]
For data to be kept for twenty years one estimates, by eye, a risk of $5\%$ that ML-KEM gives way to a new attack, and of $50\%$ that the quantum machine arrives. The two events are supposed independent. Which risk does one run with each system and with the hybrid? When is the independence doubtful?
>>> soluzione
**The risks.** ML-KEM alone $5\%$, the curve alone $50\%$, the hybrid $0.05\cdot0.5=2.5\%$.
---
**The doubt.** If the new attack on ML-KEM were quantum, it would require the same machine that brings down the curve: the two events would fall together, and the hybrid would add nothing. Against ordinary attacks, instead, the gain remains.
:::

::: esercizio Signatures in the first sending [medio]
With the hybrid exchange, two public keys and the fixed part, how many ML-DSA-44 signatures fit in the $14\,600$ bytes? And if the certificates were summarised by a tree, with a single signature, one key and $700$ bytes of path?
>>> soluzione
**The space.** $14\,600-1000-1120-2\cdot1312=9856$ bytes, and $\tfrac{9856}{2420}=4.07$: four signatures. Five are needed.
---
**With the tree.** $1000+1120+1312+2420+700=6552$ bytes: five packets, a single journey.
:::

::: esercizio Forced return to the old system [avanzato]
An intruder on the line erases X25519MLKEM768 from the list of proposed exchanges, to push the parties onto X25519 and record. At the end of the handshake the parties exchange a fingerprint of all the messages, computed with the key just obtained. Is it enough to stop him today? And when he has a quantum machine?
>>> soluzione
**Today.** The two parties have seen different lists, and the fingerprints do not match. To forge them the intruder would need to know the X25519 key at that moment: he lacks it. The connection is broken off.
---
**With the machine.** If he obtains it in a few seconds, while the parties wait, he can fabricate the fingerprints and pass himself off as both. The check falls together with the old exchange.
---
**The consequence.** Before that day the old system must be **switched off** completely: as long as one party accepts it as a fallback, the intruder can ask for it. $\square$
:::

## Did you get it? {#domande}

::: domanda Protection offered by the hybrid
In an X25519MLKEM768 exchange someone finds a way of breaking ML-KEM with an ordinary computer. What happens to the recorded conversations?
(x) They stay protected as long as the quantum machine is missing. | The elliptic curve still holds.
( ) They become readable at once. | The secret of the curve is still missing.
( ) They stay protected for ever. | The curve will fall to Shor's algorithm.
:::

::: domanda Most demanding part of the migration
In a handshake, why do the new signatures weigh more than the new exchange?
(x) The exchange is one, the signatures are usually five, and bring with them the keys to verify them. | Together they exceed the first sending.
( ) Lattices are unsuited to signing. | ML-DSA is a signature on lattices.
( ) A new signature is always longer than a new key. | What matters most is how many there are.
:::

::: domanda First step of a company
A company wants to start the migration tomorrow. Where does it begin?
( ) From replacing AES with a new cipher. | AES holds.
(x) From the inventory of where it uses public-key cryptography. | Without a list there are no priorities, and the weak link is forgotten.
( ) From buying a quantum distribution line. | It solves a particular case, and requires signatures anyway.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- A hybrid exchange mixes with a hash two secrets of different origin: to read it one must break them both.
- X25519MLKEM768 adds about two kilobytes and a few milliseconds.
- Signatures weigh more, because in a handshake there are many: beyond $14\,600$ bytes an extra journey is needed.
- The plan goes from the inventory to the retirement of the old systems, which ends when nobody accepts them any more.
- An agile system makes it possible to change again, when needed.
:::

**Before this lesson**: [Hash-based signatures](unit:standard-e-migrazione-post-quantum-3); [Module lattices and ML-KEM](unit:crittografia-su-reticoli-4).

**After this lesson**: [The no-cloning theorem](unit:misura-e-regola-di-born-4), to reread with other eyes where the security of a line comes from.

**Further reading**: IETF, RFC 10024, on hybrid groups for TLS 1.3, 2026; W. Castryck, T. Decru, “An efficient key recovery attack on SIDH”, *Eurocrypt*, 2023; NIST, *Recommendations for Key-Encapsulation Mechanisms*, SP 800-227, 2025.

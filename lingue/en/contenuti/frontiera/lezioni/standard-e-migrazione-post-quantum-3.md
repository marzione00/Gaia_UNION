---
unit: standard-e-migrazione-post-quantum-3
titolo: Hash-based signatures
sottotitolo: Signing with a single one-way function, without primes, curves or lattices
volume: Quantumbra, galaxy of quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Signature without algebraic problems
A digital signature proves that a message comes from whoever owns a certain key, and that nobody has changed it. RSA and elliptic curves obtain it from a problem of arithmetic, and [Shor](unit:algoritmo-di-shor-4) brings them down. Lattices offer another, resting on a younger problem. To sign the start-up program of a satellite, which nobody will be able to correct for twenty years, one would like something older and simpler. What is the bare minimum for signing?
:::

A function that is easily computed in one direction and that nobody knows how to travel in the other. Nothing else. Leslie Lamport showed it in the seventies, Ralph Merkle made a complete system of it, and in $2024$ that system became a standard.

## The idea in words {#idea}

::: idea A path that can only be walked downhill
From a secret summit a steep path starts, with eight signposts numbered from $0$ to $7$. It can be descended, climbing back is impossible. The last signpost stands in the village square, and everyone knows that the path belongs to Bruno. To "sign" the digit $5$ Bruno reveals where signpost $5$ is. Anyone can reach it, go down two signposts and arrive in the square: it is the proof that the point was on that path, and only someone who knows the summit could point it out.
:::

The defect is seen at once. Whoever has received signpost $5$ can go down to $6$, and say that Bruno had signed $6$. The remedy is a second path, on which Bruno signs the **complementary** digit, $2$: whoever wants to increase the first must decrease the second, that is climb.

The analogy has two limits.

- A path can be walked a thousand times. Here, after one signature, half of the signposts are public: each path serves for one message only.
- That a slope is impassable can be seen with the eye. That a function is one-way is a conviction, supported by decades of failed attempts.

## The guided experiment {#esperimento}

Every row is a path, from the secret on the left to the public value on the right. The green ring is the point revealed by the signature. By touching a number in the first three rows one becomes a forger: the blue arrows are steps that anyone can take, the yellow ones those to be taken backwards.

::: previsione Messages forgeable without a check
Bruno signs the message $6\,1\,4$ with three chains of eight places and **without** check digits. How many of the $512$ possible messages can a forger now sign, including the original?
( ) Only one, the original.
(x) $56$.
( ) $256$, half.
( ) All of them.
>>> esito
$56$: they are the messages with every digit greater than or equal to the signed one, $2\cdot7\cdot4$. With the check digits they drop to one. Whoever raises a digit lowers the sum of the complements, and at least one chain must be travelled backwards.
:::

::: laboratorio migrazione
{"vista":"firme","scelte":[{"nome":"6 1 4, with check","firmato":[6,1,4],"falso":[6,1,4],"controllo":true},{"nome":"6 1 4, without check","firmato":[6,1,4],"falso":[6,1,4],"controllo":false},{"nome":"0 0 0, with check","firmato":[0,0,0],"falso":[0,0,0],"controllo":true}]}
---
With the check try to transform the message by touching larger digits: which row turns yellow? Remove the check and repeat. Why would the message $0\,0\,0$ be the worst gift, without a check?
:::

With the check the yellow arrows always appear, whatever digit is touched. Signing $0\,0\,0$ without a check reveals the three summits, and from those every message is reached.

## The formalism {#formalismo}

::: definizione One-way hash function
A **hash function** $H$ turns any text into a sequence of $n$ bytes. It is **one-way** if, given a random fingerprint, nobody can find a text that produces it with fewer than about $2^{8n}$ attempts.
:::

A quantum machine goes down to about $2^{4n}$ rounds, with the limits seen in the [previous lesson](unit:standard-e-migrazione-post-quantum-2). With $n=32$, as for SHA-256, $2^{128}$ rounds in a row are left.

::: definizione Hash chain
From a random secret $x_0$ one computes $x_{i+1}=H(x_i)$ up to $x_{w-1}$, which is published. The number $w$ is the **Winternitz** parameter.
:::

::: lettura Traversability of a chain
{"w":424,"h":140,"items":[{"t":"rect","p":[16,64,48,40],"c":"muted","r":6,"vuoto":true},{"t":"text","p":[40,90],"s":"x₀","size":17,"c":"muted","i":true},{"t":"arrow","p":[67,84,98,84],"c":"muted","w":2.2},{"t":"text","p":[82,74],"s":"H","size":14,"c":"muted","i":true},{"t":"rect","p":[102,64,48,40],"c":"muted","r":6,"vuoto":true},{"t":"text","p":[126,90],"s":"x₁","size":17,"c":"muted","i":true},{"t":"arrow","p":[153,84,184,84],"c":"muted","w":2.2},{"t":"text","p":[168,74],"s":"H","size":14,"c":"muted","i":true},{"t":"rect","p":[188,64,48,40],"c":"force","r":6,"vuoto":true,"parte":"f"},{"t":"text","p":[212,90],"s":"x₂","size":17,"c":"force","i":true,"parte":"f"},{"t":"arrow","p":[239,84,270,84],"c":"muted","w":2.2},{"t":"text","p":[254,74],"s":"H","size":14,"c":"muted","i":true},{"t":"rect","p":[274,64,48,40],"c":"force2","r":6,"vuoto":true,"parte":"v"},{"t":"text","p":[298,90],"s":"x₃","size":17,"c":"force2","i":true,"parte":"v"},{"t":"arrow","p":[325,84,356,84],"c":"muted","w":2.2},{"t":"text","p":[340,74],"s":"H","size":14,"c":"muted","i":true},{"t":"rect","p":[360,64,48,40],"c":"force2","r":6,"vuoto":true,"parte":"v"},{"t":"text","p":[384,90],"s":"x₄","size":17,"c":"force2","i":true,"parte":"v"},{"t":"text","p":[40,128],"s":"secret","size":14.5,"c":"muted"},{"t":"text","p":[212,128],"s":"signature","size":15,"c":"force","parte":"f"},{"t":"text","p":[384,128],"s":"public","size":15,"c":"force2","parte":"v"},{"t":"arrow","p":[222,46,370,46],"c":"force2","w":2.4,"parte":"v"},{"t":"text","p":[298,36],"s":"anyone","size":14.5,"c":"force2","parte":"v"},{"t":"arrow","p":[198,46,60,46],"c":"accent","w":2.4,"dash":"6 4","parte":"n"},{"t":"text","p":[126,36],"s":"nobody","size":14.5,"c":"accent","parte":"n"}]}
---
$$x_0\to x_1\to\parte{f}{x_2}\to\parte{v}{x_3\to x_4},\qquad\parte{n}{x_2\not\to x_1}$$

[f] $x_2$ : the signature of the digit $2$
[v] $H(H(x_2))=x_4$ : the check, which anyone can make
[n] backwards : signing $1$ would require inverting $H$
:::

::: metodo Winternitz signature
1. Compute the fingerprint of the message and write it in base $w$: $\ell_1$ digits $m_1,\dots,m_{\ell_1}$.
2. Compute the checksum $C=\sum_i(w-1-m_i)$ and write it in base $w$: another $\ell_2$ digits.
3. For every digit $d$, on its own chain, publish the value at place $d$.
4. Whoever checks applies $H$ another $w-1-d$ times to each value, and compares with the public key.
:::

::: legge Unforgeability with a check
If two messages have different digits, at least one of the $\ell_1+\ell_2$ digits of the second is **smaller** than that of the first. Forging requires inverting $H$ on at least one chain.
:::

With fingerprints of $32$ bytes and $w=16$, $64+3=67$ chains are needed, that is a signature of $2144$ bytes. A larger base shortens the signature and lengthens the computations.

**From one signature to many.** Every set of chains serves once. To sign a thousand messages one would have to publish a thousand keys. Merkle found the way to summarise them in one.

::: definizione Merkle tree
The fingerprints of $2^h$ public keys are placed on the leaves of a [binary tree](unit:strutture-dati-3). Every node is the fingerprint of its two children joined. The **root** is the only public key. Whoever uses leaf $k$ attaches the fingerprints of the $h$ sibling nodes along the path, and with those anyone recomputes the root.
:::

::: lettura Authentication path
{"w":424,"h":216,"items":[{"t":"line","p":[212.0,34,122.0,82],"c":"force","w":2.6,"parte":"c"},{"t":"line","p":[212.0,34,302.0,82],"c":"muted","w":1.3},{"t":"line","p":[122.0,82,77.0,130],"c":"muted","w":1.3},{"t":"line","p":[122.0,82,167.0,130],"c":"force","w":2.6,"parte":"c"},{"t":"line","p":[302.0,82,257.0,130],"c":"muted","w":1.3},{"t":"line","p":[302.0,82,347.0,130],"c":"muted","w":1.3},{"t":"line","p":[77.0,130,54.5,178],"c":"muted","w":1.3},{"t":"line","p":[77.0,130,99.5,178],"c":"muted","w":1.3},{"t":"line","p":[167.0,130,144.5,178],"c":"force","w":2.6,"parte":"c"},{"t":"line","p":[167.0,130,189.5,178],"c":"muted","w":1.3},{"t":"line","p":[257.0,130,234.5,178],"c":"muted","w":1.3},{"t":"line","p":[257.0,130,279.5,178],"c":"muted","w":1.3},{"t":"line","p":[347.0,130,324.5,178],"c":"muted","w":1.3},{"t":"line","p":[347.0,130,369.5,178],"c":"muted","w":1.3},{"t":"circle","p":[212.0,34,9],"c":"force","parte":"c"},{"t":"circle","p":[122.0,82,9],"c":"force","parte":"c"},{"t":"circle","p":[302.0,82,9],"c":"accent","parte":"s"},{"t":"circle","p":[77.0,130,9],"c":"accent","parte":"s"},{"t":"circle","p":[167.0,130,9],"c":"force","parte":"c"},{"t":"circle","p":[257.0,130,9],"c":"muted"},{"t":"circle","p":[347.0,130,9],"c":"muted"},{"t":"circle","p":[54.5,178,9],"c":"muted"},{"t":"circle","p":[99.5,178,9],"c":"muted"},{"t":"circle","p":[144.5,178,9],"c":"force","parte":"c"},{"t":"circle","p":[189.5,178,9],"c":"accent","parte":"s"},{"t":"circle","p":[234.5,178,9],"c":"muted"},{"t":"circle","p":[279.5,178,9],"c":"muted"},{"t":"circle","p":[324.5,178,9],"c":"muted"},{"t":"circle","p":[369.5,178,9],"c":"muted"},{"t":"text","p":[230.0,32],"s":"public root","size":15,"c":"force","a":"start","parte":"c"},{"t":"text","p":[144.5,204],"s":"key used","size":14.5,"c":"force","parte":"c"},{"t":"text","p":[392,204],"s":"attached fingerprints","size":14.5,"c":"accent","a":"end","parte":"s"}]}
---
$$\parte{c}{\text{root}}=H\bigl(H(\parte{s}{a_2},H(\parte{c}{k},\parte{s}{a_1})),\parte{s}{a_3}\bigr)$$

[c] path : from the key used to the root, recomputed by whoever checks
[s] $a_1,a_2,a_3$ : a single fingerprint per level, attached to the signature
:::

::: legge Cost of a tree
A tree of height $h$ serves $2^h$ signatures, has a public key of a single fingerprint and adds $h$ fingerprints to each signature.
:::

**The counter.** Using the same leaf twice is fatal. Whoever signs must remember how many they have consumed, even after a failure, even if an archive is restored. Schemes of this kind, like XMSS and LMS, are allowed where the counter can be safeguarded. The standard **SLH-DSA**, FIPS 205, eliminates it: it uses a set of trees more than sixty levels high, chooses the leaf by lot, and on the last floor places keys that tolerate some reuse. The price is the length.

| Signature | Foundation | Public key, bytes | Signature, bytes |
|---|---|---|---|
| Ed25519 | elliptic curve, falls to Shor | $32$ | $64$ |
| ML-DSA-44 | lattices | $1312$ | $2420$ |
| ML-DSA-65 | lattices | $1952$ | $3309$ |
| SLH-DSA-128s | hash function | $32$ | $7856$ |
| SLH-DSA-128f | hash function | $32$ | $17\,088$ |

The letters `s` and `f` denote the short variant and the fast one. For everyday use one chooses ML-DSA. SLH-DSA is the reserve, and the natural choice for what must last.

::: approfondimento Origin of the Lamport signature
Lamport has recounted that around $1975$, in a coffee house in Berkeley, Whitfield Diffie described to him an open problem: finding a digital signature. Lamport answered at once, writing the solution on a napkin. Diffie judged it impractical, because every key served only once and took a lot of room. It was true, and for thirty years RSA won, being more compact. Today the napkin idea is the standard chosen by those who want to sleep soundly: its only assumption is that fingerprints cannot be inverted, and without that all the other signatures would collapse anyway.
:::

## The proofs {#dimostrazione}

**The check forces a climb.** Let $m$ and $m'$ be two different sequences of digits, with checksums $C$ and $C'$. If some digit of $m'$ is smaller than that of $m$, the claim is true. Otherwise all are greater or equal, and at least one is greater: then $C'<C$. Written in base $w$ with the same number of digits, the first place where $C$ and $C'$ differ has a smaller digit in $C'$. In every case a chain must be travelled towards the secret. $\square$

**The tree cannot be retouched.** Suppose a forger presents a different leaf, with attached fingerprints that lead to the same root. Compare his path with the true one, from the root down: the root coincides, the leaf does not. So there is a level at which two different pairs of children have the same fingerprint. The forger has found two texts with the same fingerprint, and it has been supposed that nobody can do so. $\square$

## Worked examples {#esempi}

::: esempio Check digits of a message
In base $8$, compute the check for $6\,1\,4$ and for $7\,1\,4$. Which chain would a forger have to invert?

**The first.** $1+6+3=10$, in base $8$ it is written $1\,2$.

**The second.** $0+6+3=9$, that is $1\,1$.

**The chain.** The last, from $2$ to $1$: a single step backwards, and nobody knows how to take it.
:::

::: esempio Lamport signature
Lamport signed bit by bit: two secrets for every bit of the fingerprint, of which the corresponding one is revealed. With fingerprints of $32$ bytes, how much do the public key and the signature take? Compare with Winternitz.

**Lamport.** $256$ bits: key $2\cdot256\cdot32=16\,384$ bytes, signature $256\cdot32=8192$.

**Winternitz.** With $w=16$ the signature is $2144$ bytes, and the key is recomputed from the signature itself: publishing its fingerprint is enough. Almost four times less, in exchange for about a thousand fingerprints to compute.
:::

::: esempio Tree for a million signatures
A tree has $h=20$, with Winternitz signatures of $2144$ bytes. How long is each complete signature? How many fingerprints are needed to build the root?

**The signature.** $2144+20\cdot32=2784$ bytes, plus the number of the leaf.

**The construction.** For every leaf $67\cdot15=1005$ fingerprints: $1005\cdot2^{20}\approx10^9$, a few minutes on an ordinary computer. With $h=60$ it would take millions of years, and this is why SLH-DSA builds the tree by floors, only where needed.
:::

```python A complete signature in thirty lines
from hashlib import sha256

W, N = 16, 32
H = lambda *x: sha256(b"".join(x)).digest()

def chain(x, steps):
    for _ in range(steps):
        x = H(x)
    return x

def digits(text, check=True):
    d = [int(c, 16) for c in H(text).hex()]
    s = sum(W - 1 - c for c in d)
    return d + ([s >> 8, s >> 4 & 15, s & 15] if check else [])

secret = lambda leaf, i: H(b"secret seed", bytes([leaf, i]))
public = lambda leaf: H(*(chain(secret(leaf, i), W - 1) for i in range(67)))

levels = [[public(k) for k in range(16)]]               # Merkle tree with sixteen keys
while len(levels[-1]) > 1:
    a = levels[-1]
    levels.append([H(a[k], a[k + 1]) for k in range(0, len(a), 2)])
root = levels[-1][0]

def sign(text, k):
    values = [chain(secret(k, i), d) for i, d in enumerate(digits(text))]
    return k, values, [levels[h][(k >> h) ^ 1] for h in range(4)]

def verify(text, signed):
    k, values, siblings = signed
    x = H(*(chain(v, W - 1 - d) for v, d in zip(values, digits(text))))
    for h, f in enumerate(siblings):
        x = H(f, x) if k >> h & 1 else H(x, f)
    return x == root

f = sign(b"open valve 7", 5)
print("public key:", len(root), "bytes   signature:", N * (len(f[1]) + len(f[2])), "bytes")
print("right message:", verify(b"open valve 7", f))
print("changed message:", verify(b"open valve 8", f))
a, b = digits(b"open valve 7"), digits(b"open valve 8")
print("chains to climb in order to forge:", sum(y < x for x, y in zip(a, b)), "out of", len(a))
>>> uscita
public key: 32 bytes   signature: 2272 bytes
right message: True
changed message: False
chains to climb in order to forge: 35 out of 67
```

A hash function from the standard library, and no other mathematics. The standard adds precautions: every fingerprint receives a different address, so that one attack does not hold for all of them together.

## Common mistakes {#errori}

::: errore Two messages with the same chains
After two signatures the forger knows, for every chain, the earlier of the two points. It is enough for a third message to lie above both in every digit, check included, and the signature is his.
:::

::: errore Restored archive
A system with a counter is backed up, signs ten more times, breaks down and is restored from the backup. The counter has gone back, and the next ten signatures will reuse keys already spent. This is why the standard forbids exporting those keys from the devices that hold them.
:::

::: errore Signature used to encrypt
A hash function is enough for signing, and there is a known argument by which alone it is insufficient for exchanging keys with someone never met. For that task an extra structure is needed, such as [lattices](unit:crittografia-su-reticoli-4).
:::

## Exercises {#esercizi}

::: esercizio Check in base sixteen [base]
With $w=16$ the message has the digits $3\,15\,0\,9$. Compute the check digits. How many times must the verifier apply $H$, in all?
>>> soluzione
**The check.** $12+0+15+6=33$, that is $2\,1$ in base $16$.
---
**The verification.** On the four digits $33$ applications, on the two check ones $13+14=27$: sixty.
:::

::: esercizio Length of the path [base]
How many signatures does a tree of height $10$ offer? By how many bytes does it lengthen each signature, with fingerprints of $32$ bytes? And a tree of height $30$?
>>> soluzione
**The first.** $1024$ signatures, $320$ bytes.
---
**The second.** More than a billion signatures, $960$ bytes. The path grows like the logarithm; the construction grows with the number of leaves.
:::

::: esercizio Reuse of a one-time key [medio]
In base $8$ Bruno signs with the same chains $6\,1\,4$ and $2\,5\,4$, check included. Which points does the forger know? Show that he can sign $2\,1\,4$.
>>> soluzione
**The checks.** $6\,1\,4$ has sum $10$, that is $1\,2$. $2\,5\,4$ has sum $5+2+3=10$, again $1\,2$.
---
**The points.** For every chain the smaller: $2\,1\,4$ and $1\,2$.
---
**The forgery.** $2\,1\,4$ has check $5+6+3=14$, that is $1\,6$. The first four digits are already known, and the last is reached forwards from $2$ to $6$. The signature is valid, and Bruno never made it.
:::

::: esercizio Choice of the base [medio]
With fingerprints of $32$ bytes compare $w=4$, $16$ and $256$: chains, bytes and fingerprints to compute in order to create the key. Which suits a sensor transmitting by radio, and which a service verifying millions of signatures?
>>> soluzione
**The computations.** $w=4$: $128+5=133$ chains, $4256$ bytes, $399$ fingerprints. $w=16$: $67$, $2144$, $1005$. $w=256$: $32+2=34$, $1088$, $8670$.
---
**The choice.** For the sensor the radio costs more than computing: $w=256$. For the service $w=4$ or $16$ is better. From $16$ to $256$ the bytes halve and the work grows almost ninefold: the standard stops at $16$.
:::

::: esercizio Leaf chosen by lot [avanzato]
To avoid the counter the leaf is chosen by lot among $2^h$. With $h=20$, what is the probability of reusing one within a thousand signatures? How large must $h$ be for the probability to stay below $2^{-20}$ after $2^{40}$ signatures? Why can SLH-DSA settle for $h$ between $63$ and $68$?
>>> soluzione
**A thousand signatures.** With the formula of [collisions](unit:variabili-discrete-4), $1-e^{-k^2/2^{h+1}}=1-e^{-10^6/2^{21}}=38\%$.
---
**The height.** $\tfrac{2^{80}}{2^{h+1}}\le2^{-20}$ gives $h\ge99$: signatures that are too long.
---
**The compromise.** On the last floor SLH-DSA places keys that reveal a small part of their secrets at every signature, and stay safe after a few reuses. Collisions happen and do little harm, and about sixty levels are enough for $2^{64}$ signatures. $\square$
:::

## Did you get it? {#domande}

::: domanda Function of the check digits
What do the check digits prevent?
(x) Increasing the digits of the message by computing fingerprints forwards. | Raising a digit lowers a check one.
( ) Transmission errors in the signature. | The verification already reveals them.
( ) Using the same key twice. | For that one needs a counter, or a random choice.
:::

::: domanda Public key of a tree
A Merkle tree summarises a million keys. What is published?
( ) The fingerprints of an intermediate level. | It would be possible, and bulkier.
(x) Only the root, $32$ bytes. | Every signature carries the fingerprints for getting back to it.
( ) The million keys, in order. | The tree serves to avoid this.
:::

::: domanda Choice between two standards
A web page opens by verifying five signatures. The start-up program of a medical device verifies one, and will stay in use for twenty years. Which signatures are best?
( ) SLH-DSA for the page, ML-DSA for the device. | Five eight-kilobyte signatures would slow the page down.
( ) Ed25519 for both, because it is the shortest. | It falls to the quantum machine.
(x) ML-DSA for the page, SLH-DSA for the device. | The first weighs less, the second has the most solid foundation.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- A one-way function is enough for signing: the signature is a point of a chain, the verification travels the rest.
- The check digits force the forger to invert at least one fingerprint.
- Every key made of chains is good for one message; a Merkle tree summarises many of them in a root.
- SLH-DSA eliminates the counter and signs with $7856$ bytes or more; ML-DSA, on lattices, with about a third.
- It is the most prudent foundation, suited to what must last for decades.
:::

**Before this lesson**: [Security levels and cost of the attacks](unit:standard-e-migrazione-post-quantum-2); [Check codes and the RSA system](unit:aritmetica-modulare-4).

**After this lesson**: [Hybrid exchanges and migration plan](unit:standard-e-migrazione-post-quantum-4).

**Further reading**: L. Lamport, “Constructing digital signatures from a one way function”, SRI, 1979; R. C. Merkle, “A certified digital signature”, *Crypto*, 1989; NIST, *Stateless Hash-Based Digital Signature Standard*, FIPS 205, 2024.

---
unit: crittografia-su-reticoli-3
titolo: Regev's cipher
sottotitolo: One bit hidden in half a turn of a dial, under a mask made of equations with errors
volume: Quantumbra, galaxy of quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Public key from a perturbed system
Bruno owns a secret vector $\vect s$, and has published some [equations with errors](unit:crittografia-su-reticoli-2) that describe it. Nobody can work back to the secret. Ada wants to send him one bit, using only those equations and a line open to everyone. Bruno must be able to read it, and whoever listens must see arbitrary numbers. How can a table of **almost** true relations become a lock?
:::

The answer is Oded Regev's, in the same article of $2005$, and lies in two observations. Adding almost true relations gives another almost true one, which nobody has ever seen. And a small error is harmless if the message is large: it is enough for the bit to shift the result by half a turn.

## The idea in words {#idea}

::: idea Noon or six o'clock
Ada can communicate only with the position of a clock hand, and whoever receives it sees it tremble. If there are only two messages, it is best to choose them opposite: hand up for zero, down for one. Even with a tremor of an hour or two nobody mistakes noon for six o'clock. Before showing it, though, Ada turns the dial by an angle that Bruno can compute and the others cannot. Whoever looks sees a hand pointing anywhere. Bruno removes the rotation and reads.
:::

The analogy has two limits.

- Ada does not know the exact angle either, because she does not know the secret. She builds it by adding Bruno's equations, and so applies it with an error that nobody has revealed to her.
- The tremor grows with the number of equations added. If they are too many, the hand crosses the border and the message flips.

## The guided experiment {#esperimento}

The circle has $97$ places. After removing the mask, Bruno finds a number: in the blue half he reads $0$, in the green one $1$. The hand is Ada's message, the small dots are another hundred and fifty messages with the same bit.

::: previsione Sum of twenty errors
The key has $20$ equations, with errors between $-4$ and $4$. Ada adds about half of them. In the worst case the added errors would reach $80$, and the border is at $24$. How often does Bruno read the wrong bit?
( ) Almost always.
( ) One time in ten.
( ) One time in a thousand.
(x) Less than once in a million.
>>> esito
About $4$ times in ten million. The errors have different signs and cancel out: the typical sum is $4.5$, and the border is more than five times that value. What matters is the **square root** of the number of errors, and that is why there is room to work.
:::

::: laboratorio reticoli
{"vista":"cifra","bit":1,"scelte":[{"nome":"small errors","m":20,"eta":1},{"nome":"wide errors","m":20,"eta":5},{"nome":"many equations","m":80,"eta":4}]}
---
Encrypt the same bit several times: do the numbers $\vect u$ and $v$ ever repeat? Then widen the errors and increase the equations, until some dot crosses the border. Which of the two sliders weighs more?
:::

Every time Ada chooses a different group, and the encrypted message is new. Doubling the equations and doubling $\eta$ have the same effect: the width of the cloud grows like $\sqrt{m\,\eta}$.

## The formalism {#formalismo}

::: definizione Keys of Regev's cipher
The **secret key** is a vector $\vect s$ of $n$ numbers modulo $q$. The **public key** consists of $m$ equations with errors

$$(\vect a_i,\,b_i),\qquad b_i=\vect a_i\cdot\vect s+e_i\pmod q,$$

with the $\vect a_i$ chosen by lot and $|e_i|\le\eta$.
:::

::: metodo Encryption and decryption of a bit
1. Ada draws by lot a subset $S$ of the $m$ equations, and keeps it to herself.
2. She computes $\vect u=\sum_{i\in S}\vect a_i$ and $v=\sum_{i\in S}b_i+\beta\,\lfloor q/2\rfloor$, where $\beta$ is the bit. She sends $(\vect u,v)$.
3. Bruno computes $v-\vect u\cdot\vect s$ modulo $q$. If the result is nearer to $0$ he reads $0$, if it is nearer to $\tfrac q2$ he reads $1$.
:::

::: lettura Decryption on the dial
{"w":420,"h":226,"items":[{"t":"poly","pts":[[212.0,116.0],[211.7,123.3],[210.7,130.6],[209.1,137.7],[206.9,144.7],[204.1,151.5],[200.7,158.0],[196.8,164.2],[192.3,170.0],[187.4,175.4],[182.0,180.3],[176.2,184.8],[170.0,188.7],[163.5,192.1],[156.7,194.9],[149.7,197.1],[142.6,198.7],[135.3,199.7],[128.0,200.0],[120.7,199.7],[113.4,198.7],[106.3,197.1],[99.3,194.9],[92.5,192.1],[86.0,188.7],[79.8,184.8],[74.0,180.3],[68.6,175.4],[63.7,170.0],[59.2,164.2],[55.3,158.0],[51.9,151.5],[49.1,144.7],[46.9,137.7],[45.3,130.6],[44.3,123.3],[44.0,116.0],[44.3,108.7],[45.3,101.4],[46.9,94.3],[49.1,87.3],[51.9,80.5],[55.3,74.0],[59.2,67.8],[63.7,62.0],[68.6,56.6],[74.0,51.7],[79.8,47.2],[86.0,43.3],[92.5,39.9],[99.3,37.1],[106.3,34.9],[113.4,33.3],[120.7,32.3],[128.0,32.0],[135.3,32.3],[142.6,33.3],[149.7,34.9],[156.7,37.1],[163.5,39.9],[170.0,43.3],[176.2,47.2],[182.0,51.7],[187.4,56.6],[192.3,62.0],[196.8,67.8],[200.7,74.0],[204.1,80.5],[206.9,87.3],[209.1,94.3],[210.7,101.4],[211.7,108.7],[212.0,116.0]],"c":"muted","w":1.8},{"t":"line","p":[34,116,222,116],"c":"muted","w":1.4,"dash":"5 4"},{"t":"poly","pts":[[78.6,48.0],[82.3,45.6],[86.0,43.3],[89.9,41.2],[93.8,39.3],[97.9,37.6],[102.0,36.1],[106.3,34.9],[110.5,33.8],[114.9,33.0],[119.2,32.5],[123.6,32.1],[128.0,32.0],[132.4,32.1],[136.8,32.5],[141.1,33.0],[145.5,33.8],[149.7,34.9],[154.0,36.1],[158.1,37.6],[162.2,39.3],[166.1,41.2],[170.0,43.3],[173.7,45.6],[177.4,48.0]],"c":"force","w":7,"parte":"z"},{"t":"poly","pts":[[177.4,184.0],[173.7,186.4],[170.0,188.7],[166.1,190.8],[162.2,192.7],[158.1,194.4],[154.0,195.9],[149.7,197.1],[145.5,198.2],[141.1,199.0],[136.8,199.5],[132.4,199.9],[128.0,200.0],[123.6,199.9],[119.2,199.5],[114.9,199.0],[110.5,198.2],[106.3,197.1],[102.0,195.9],[97.9,194.4],[93.8,192.7],[89.9,190.8],[86.0,188.7],[82.3,186.4],[78.6,184.0]],"c":"accent","w":7,"parte":"u"},{"t":"text","p":[128,60],"s":"0","size":17,"c":"force","parte":"z"},{"t":"text","p":[128,184],"s":"q/2","size":17,"c":"accent","parte":"u"},{"t":"text","p":[252,58],"s":"bit 0: only","size":15,"c":"force","a":"start","parte":"z"},{"t":"text","p":[252,78],"s":"the error","size":15,"c":"force","a":"start","parte":"z"},{"t":"text","p":[252,160],"s":"bit 1: the error","size":15,"c":"accent","a":"start","parte":"u"},{"t":"text","p":[252,180],"s":"plus half a turn","size":15,"c":"accent","a":"start","parte":"u"},{"t":"text","p":[252,121],"s":"border: q/4 and 3q/4","size":14,"c":"muted","a":"start"}]}
---
$$v-\vect u\cdot\vect s\equiv\parte{z}{\sum_{i\in S}e_i}+\parte{u}{\beta\,\lfloor q/2\rfloor}\pmod q$$

[z] $\sum_{i\in S}e_i$ : the accumulated errors, a tremor around the right position
[u] $\beta\,\lfloor q/2\rfloor$ : the message, zero or half a turn
:::

::: legge Correctness condition
Bruno reads the right bit when $\bigl|\sum_{i\in S}e_i\bigr|<\tfrac q4$. It is certain if $m\,\eta<\tfrac q4$. If every error is the difference between the heads in two groups of $\eta$ coins, the sum has standard deviation $\tfrac12\sqrt{m\,\eta}$.
:::

**The security.** It has two parts, and each closes a door.

::: legge Security of Regev's cipher
If telling equations with errors from random pairs is hard, and if $m$ exceeds $(n+1)\log_2q$ by a margin, then telling the encryption of $0$ from that of $1$ is just as hard.
:::

The first hypothesis hides the secret in the public key. The second hides the group $S$: the possible groups are $2^m$, many more than the pairs $(\vect u,v)$, which are $q^{n+1}$. So every pair is obtained in a multitude of ways, and seeing it does not tell which group produced it.

**The corridor of the parameters.** Small errors make life easy for whoever attacks, large errors make it impossible for Bruno. A large modulus $q$ widens the room for the errors, and at the same time brings the equations closer to exact ones. The choice is a compromise:

| Equations $m$ | $\eta$ | Typical tremor | Border | Wrong readings |
|---|---|---|---|---|
| $20$ | $1$ | $2.2$ | $24.25$ | $0$ |
| $20$ | $4$ | $4.5$ | $24.25$ | $3.9\cdot10^{-7}$ |
| $40$ | $4$ | $6.3$ | $24.25$ | $1.6\cdot10^{-4}$ |
| $80$ | $6$ | $11.0$ | $24.25$ | $2.6\%$ |

**The defect.** A single bit costs $n+1$ numbers, and the key contains $m(n+1)$ of them. With $n=512$ and $q=3329$ they are about $770$ bytes for every bit sent, and more than four million for the key. The [next lesson](unit:crittografia-su-reticoli-4) reduces both more than a thousand times.

::: approfondimento Computations on numbers that nobody sees
Adding two encrypted messages, component by component, one obtains a valid encrypted message: its bit is the sum modulo $2$ of the two, and whoever made the sum knows none of the three. In $2009$ Craig Gentry showed how to add the product, and with sum and product one computes anything. This is **homomorphic encryption**: a hospital can have its data analysed by an external service without showing them. At every operation the error grows, and Gentry's central trick is a periodic cleaning, in which the cipher decrypts itself from within, while staying encrypted.
:::

## The proofs {#dimostrazione}

**The correctness.** By the definition of $\vect u$ and $v$,

$$v-\vect u\cdot\vect s=\sum_{i\in S}(b_i-\vect a_i\cdot\vect s)+\beta\lfloor q/2\rfloor=\sum_{i\in S}e_i+\beta\lfloor q/2\rfloor\pmod q.$$

If the sum of the errors is smaller than $\tfrac q4$ in absolute value, the result is nearer to $\beta\tfrac q2$ than to the other position. $\square$

**The width of the tremor.** An error made with $\eta$ coins minus another $\eta$ has variance $2\eta\cdot\tfrac14=\tfrac\eta2$. Every equation enters with probability $\tfrac12$, and its contribution has variance $\tfrac\eta4$. The $m$ equations are [independent](unit:variabili-discrete-2): the sum has variance $\tfrac{m\eta}4$. $\square$

**The security, in two substitutions.** Suppose Eve distinguishes the two encrypted messages. First exchange: instead of the public key she is given an entirely random table, of the same form. If her behaviour changed, Eve would tell equations with errors from random pairs, and this has been supposed hard. Second exchange: with a random table and $2^m$ much larger than $q^{n+1}$, the sum of a random subset is almost uniform, by the same principle as [privacy amplification](unit:distribuzione-di-chiavi-bb84-3). Adding half a turn to a uniform number leaves it uniform: in this world the bit has disappeared, and Eve can only guess. $\square$

## Worked examples {#esempi}

::: esempio Key of four equations
With $q=97$ and $\vect s=(23,51)$ Bruno publishes $(10,37;\,81)$, $(64,5;\,77)$, $(8,90;\,21)$, $(71,42;\,90)$. What are the errors?

**The products.** $230+1887=2117\equiv80$; $1472+255=1727\equiv78$; $184+4590=4774\equiv21$; $1633+2142=3775\equiv89$.

**The errors.** $+1$, $-1$, $0$, $+1$.
:::

::: esempio Encryption of the bit 1
Ada chooses the first, third and fourth equations. Compute $(\vect u,v)$ and the decryption.

**Ada.** $\vect u=(89,\,169)\equiv(89,72)$ and $v=81+21+90+48=240\equiv46$.

**Bruno.** $\vect u\cdot\vect s=89\cdot23+72\cdot51=5719\equiv93$, and $46-93=-47\equiv50$.

**The reading.** $50$ is near $48$: the bit is $1$, and the accumulated error $+2$.
:::

::: esempio Sum of two encrypted messages
Ada encrypts $1$ twice: $(74,42;\,12)$, with the first two equations, and $(46,40;\,42)$, with the last three. What does the sum contain?

**The sum.** $(120,82;\,54)\equiv(23,82;\,54)$.

**The decryption.** $23\cdot23+82\cdot51=4711\equiv55$, and $54-55=-1$: near $0$. The bit is $1\oplus1=0$, and whoever added knows nothing about it.
:::

```python Four letters encrypted bit by bit
import numpy as np

rng = np.random.default_rng(8)
n, q = 64, 3329
m = int(1.1 * (n + 1) * np.log2(q))
bit = np.unpackbits(np.frombuffer(b"GAIA", dtype=np.uint8)).astype(int)

def coins(how_many, eta):
    return rng.integers(0, 2, (how_many, eta)).sum(1) - rng.integers(0, 2, (how_many, eta)).sum(1)

def word(read):
    return bytes(c if 32 <= c < 127 else 63 for c in np.packbits(read.astype(np.uint8))).decode()

print("equations:", m, " bytes of the key:", m * (n + 1) * 12 // 8, " bytes per bit:", (n + 1) * 12 // 8)
for eta in (2, 200, 800, 3200):
    s = rng.integers(0, q, n)
    A = rng.integers(0, q, (m, n))
    b = (A @ s + coins(m, eta)) % q
    R = rng.integers(0, 2, (len(bit), m))                    # one group of equations per bit
    u, v = R @ A % q, (R @ b + bit * (q // 2)) % q
    left = (v - u @ s) % q
    read = (abs(left - q / 2) < q / 4).astype(int)
    spy = s.copy()
    spy[0] = (spy[0] + 1) % q                            # the secret wrong by one in one place
    seen = (abs((v - u @ spy) % q - q / 2) < q / 4).astype(int)
    print(f"eta {eta:4}: typical tremor {np.sqrt(m * eta) / 2:6.0f} out of {q // 4}, wrong bits {(read != bit).sum():2}, "
          f"word {word(read)!r}, with the almost right secret {(seen != bit).sum()} wrong")
>>> uscita
equations: 836  bytes of the key: 81510  bytes per bit: 97
eta    2: typical tremor     20 out of 832, wrong bits  0, word 'GAIA', with the almost right secret 13 wrong
eta  200: typical tremor    204 out of 832, wrong bits  0, word 'GAIA', with the almost right secret 16 wrong
eta  800: typical tremor    409 out of 832, wrong bits  0, word 'GAIA', with the almost right secret 16 wrong
eta 3200: typical tremor    818 out of 832, wrong bits  6, word 'VE?E', with the almost right secret 15 wrong
```

Whoever owns the secret wrong by one unit in a single place reads like someone drawing by lot. The tremor ruins the bits when it approaches the border.

## Common mistakes {#errori}

::: errore Errors communicated for fairness
Revealing the $e_i$ turns the public key into an exact linear system, which is solved in an instant. The errors must be destroyed after the creation of the key.
:::

::: errore Same group for two messages
With the same $S$ two encryptions have the same $\vect u$, and the difference of the $v$ is $0$ or half a turn: a listener knows whether the two bits are equal. The group is drawn by lot every time.
:::

::: errore Replies to fabricated messages
If Bruno decrypts anything he receives and lets the result be understood, an intruder sends him carefully built pairs $(\vect u,v)$ and obtains the secret from them, one number at a time. Real systems add a check: the receiver repeats the encryption, and rejects what Ada could not have produced.
:::

## Exercises {#esercizi}

::: esercizio Decryption of two messages [base]
With the key of the examples, $\vect s=(23,51)$ and $q=97$, decrypt $(74,42;\,61)$ and $(38,47;\,22)$.
>>> soluzione
**The first.** $74\cdot23+42\cdot51=3844\equiv61$: $0$ is left, bit $0$.
---
**The second.** $38\cdot23+47\cdot51=3271\equiv70$: $22-70=-48\equiv49$, bit $1$.
:::

::: esercizio Cipher without wrong readings [base]
With $q=97$ and errors between $-2$ and $2$, how many equations can the key have so that no message is ever misread? And with $q=3329$, $\eta=3$?
>>> soluzione
**The first.** $2m<24.25$: twelve.
---
**The second.** $3m<832.25$: $277$. For security thousands would be needed, and then one settles for a negligible probability of error.
:::

::: esercizio Dimensions of the key [medio]
With $n=512$ and $q=3329$, twelve bits per number, how large must $m$ be for $2^m$ to exceed $q^{n+1}$? How many bytes does the public key take? How many are needed to encrypt a key of $256$ bits?
>>> soluzione
**The equations.** $m>513\cdot\log_23329=513\cdot11.70=6003$.
---
**The key.** $6003\cdot513\cdot1.5\approx4.6$ million bytes.
---
**The message.** $256\cdot513\cdot1.5\approx197\,000$ bytes. A real system uses $768$ in all.
:::

::: esercizio Repeated sums [medio]
$k$ messages encrypted with a key of $20$ equations, $\eta=1$ and $q=97$, are added. What is the typical tremor of the sum? Up to which $k$ does the border stay more than four times the tremor?
>>> soluzione
**One message.** $\tfrac12\sqrt{20}=2.24$.
---
**Many messages.** The variances add up: $2.24\sqrt k$, neglecting that the same equations appear several times.
---
**The limit.** $2.24\sqrt k<6.06$ gives $k\le7$. For long computations one needs enormous moduli, or a periodic cleaning.
:::

::: esercizio Secret obtained from the replies [avanzato]
Bruno tells anyone the bit he obtains by decrypting. An intruder chooses $\vect u=(1,0,\dots,0)$ and varies $v$ from $0$ to $q-1$. How does he find $s_1$? How many questions are enough, if chosen well?
>>> soluzione
**Bruno's reply.** He computes $v-s_1$ and says $0$ when it is less than a quarter of a turn from zero.
---
**The reading.** The replies $0$ form an arc of half a turn centred on $s_1$: once the two ends are found, the centre is the secret.
---
**The questions.** One end is found by halving the interval: about $\log_2q$ questions. In all $n\log_2q$, six thousand for $n=512$. This is why decryption must always be accompanied by a check. $\square$
:::

## Did you get it? {#domande}

::: domanda Position of the message
Why does the bit shift the result by $\lfloor q/2\rfloor$, instead of by $1$?
( ) To make the message harder to guess. | The secrecy comes from the mask.
( ) Because $q$ is odd. | The parity of $q$ is irrelevant.
(x) Half a turn is the maximum distance between two positions: no shift tolerates larger errors. | A shift of $1$ would be drowned by the errors.
:::

::: domanda Increase of the equations
A key goes from $m$ to $4m$ equations, with the same errors. What happens?
( ) The tremor quadruples. | It would grow so if the errors all had the same sign.
(x) The group chosen by Ada is better hidden, and the tremor doubles. | The square root of four is two.
( ) The encrypted message becomes four times longer. | $(\vect u,v)$ always has $n+1$ numbers: it is the key that grows.
:::

::: domanda Two encryptions of the same bit
Ada encrypts the bit $0$ twice with the same public key. What does Eve see?
( ) Two pairs with the same $\vect u$. | $\vect u$ too depends on the group.
(x) Two different pairs, without visible relation. | Encrypting is a random act: that is exactly its purpose.
( ) Two equal pairs, and she understands that the bit is the same. | The chosen groups are different.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- The public key is a list of equations with errors, the secret one the vector that explains them.
- One encrypts by adding a random group of equations and half a turn if the bit is $1$.
- Whoever has the secret removes the mask and finds the accumulated errors: the reading is right if they stay below $\tfrac q4$.
- The tremor grows like the square root of $m\,\eta$, and fixes the corridor of the parameters.
- Keys and messages are enormous: to reduce them a structure is needed.
:::

**Before this lesson**: [Learning with errors](unit:crittografia-su-reticoli-2); [Variance and the main discrete distributions](unit:variabili-discrete-2).

**After this lesson**: [Module lattices and ML-KEM](unit:crittografia-su-reticoli-4).

**Further reading**: O. Regev, “On lattices, learning with errors, random linear codes, and cryptography”, *Journal of the ACM*, 2009; C. Gentry, “Fully homomorphic encryption using ideal lattices”, *ACM Symposium on Theory of Computing*, 2009; J. Katz, Y. Lindell, *Introduction to Modern Cryptography*, CRC Press, 2020, chapter 14.

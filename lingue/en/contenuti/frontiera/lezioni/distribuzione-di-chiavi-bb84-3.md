---
unit: distribuzione-di-chiavi-bb84-3
titolo: Reconciliation and privacy amplification
sottotitolo: From two keys almost equal and almost secret to a single key, shorter, equal and secret
volume: Quantumbra, galaxy of quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Key imperfect for two reasons
Ada and Bruno have a thousand digits each. Forty are different, and they do not know which. An intruder may know up to $242$ bits about the whole, and here too they do not know which. With such a key a message would arrive damaged, and partly read. Throw everything away? Or is there a way to extract a few hundred digits equal for both and unknown to anyone else, by speaking only on a public line?
:::

There is a way, and it consists of two ordinary computations. The first **corrects**, and pays with parities said aloud. The second **compresses**, and erases what Eve knew before together with what she has just heard.

## The idea in words {#idea}

::: idea A sum with a missing addend
On a sheet there are ten digits, and a stain covers one. Whoever looks knows the other nine. They are asked the last digit of their sum. Nine tenths of the information are before their eyes, and the answer is **completely** unknown to them: depending on the hidden digit it can be any number from $0$ to $9$, with the same probability.
:::

Adding concentrates ignorance. Whoever knows almost everything about many digits knows almost nothing about their sum, and Ada and Bruno, who know them all, compute it without telling each other.

The analogy has two limits.

- The stain covers a definite digit. Eve has scattered and probable news about every position, and a rule is needed that works however they are distributed.
- Sums concentrate errors too. A single digit that differs between Ada and Bruno changes every sum containing it: first one corrects, then one compresses.

## The guided experiment {#esperimento}

The cells are $256$ sifted digits; the orange ones are different, and Ada and Bruno do not see the colour. At every step they compare the parity of a block. Where it does not match they halve it, until a single digit is left. Below, the part of the key that is saved as the errors vary.

::: previsione Parity of twenty digits
Eve guesses every digit of the key nine times in ten. Ada and Bruno replace every group of twenty digits with their parity, that is $0$ if the sum is even and $1$ if it is odd. How often does Eve guess the parity?
( ) $90\%$, as for the single digits.
( ) $12\%$: she must guess them all.
( ) $72\%$.
(x) $50.6\%$.
>>> esito
$50.6\%$. An even number of mistakes cancels out, an odd one ruins everything, and with twenty digits the two cases are almost even: $\tfrac12(1+0.8^{20})$. A knowledge of $90\%$ has been reduced to a barely loaded coin.
:::

::: laboratorio chiavi
{"vista":"riconcilia","Q":0.04,"blocco":16,"seme":3,"scelte":[{"nome":"six errors","seme":3},{"nome":"other keys","seme":8}]}
---
Go forward block by block: how many parities does it cost to find an error in a block of $16$? Reach the end and read how many secret digits are left. Then try blocks of $8$ and of $32$. Finally raise the errors: at which value is nothing left?
:::

Small blocks find everything and talk a lot; large blocks talk little and hide errors in pairs. Beyond $11\%$ the curve touches zero, whatever block is chosen.

## The formalism {#formalismo}

::: definizione Parity of a block
The **parity** of a group of bits is their sum modulo $2$: $x_1\oplus x_2\oplus\dots\oplus x_m$. Two blocks with different parities differ in an odd number of positions.
:::

::: metodo Reconciliation with parities
1. Divide the keys into blocks, and announce the parity of each.
2. In a block with different parities compare the first half, then half of the half that does not match, down to one digit: Bruno flips it.
3. Errors in even number have escaped. Shuffle the positions with a common order, make larger blocks, and repeat.
4. At the end compare a short fingerprint of the two keys, to be sure they are equal.
:::

Finding an error in a block of $m$ digits costs $1+\log_2m$ parities. The complete recipe, which goes back over the blocks already seen every time it corrects one, is called Cascade and was published in $1994$.

::: legge Minimum cost of the correction
To correct $n$ digits with error rate $Q$ one must announce on average at least $n\,h(Q)$ bits, with $h(Q)=-Q\log_2Q-(1-Q)\log_2(1-Q)$.
:::

It is [Shannon's theorem](unit:entropia-e-informazione-3) in another guise: the sequence of the errors is a message that Bruno does not know, and it must be described. Real methods spend between $5$ and $20\%$ more.

::: definizione Privacy amplification
The corrected key $x$, of $n$ digits, is replaced with $y=Mx$ modulo $2$, where $M$ is a random table of zeros and ones with $\ell$ rows, chosen **after** the exchange and announced in public. Every digit of $y$ is the parity of about half the digits of $x$.
:::

::: legge Length of the secret key
If Eve holds at most $t$ bits about the corrected key, and $\ell=n-t-s$ digits are kept, the probability that she knows anything about the final key is at most $2^{-s}$.
:::

A hundred digits of margin are enough for $2^{-100}$. The margin is the same for long and short keys, and for long keys it weighs nothing.

::: lettura Yield of BB84
{"w":420,"h":214,"items":[{"t":"rect","p":[20,34,380,24],"c":"muted","r":6,"vuoto":true},{"t":"rect","p":[20,34,380.0,24],"c":"muted"},{"t":"text","p":[20,26],"s":"kept digits","size":15,"c":"muted","a":"start"},{"t":"rect","p":[20,96,380,24],"c":"muted","r":6,"vuoto":true},{"t":"rect","p":[20,96,287.9,24],"c":"force","parte":"c"},{"t":"text","p":[20,88],"s":"minus the parities told","size":15,"c":"force","a":"start","parte":"c"},{"t":"line","p":[307.926,58,307.926,73],"c":"force","w":1.6,"parte":"c"},{"t":"text","p":[353.963,113],"s":"h(Q)","size":15,"c":"force","i":true,"parte":"c"},{"t":"rect","p":[20,158,380,24],"c":"muted","r":6,"vuoto":true},{"t":"rect","p":[20,158,195.9,24],"c":"accent","parte":"e"},{"t":"text","p":[20,150],"s":"minus what Eve may know","size":15,"c":"accent","a":"start","parte":"e"},{"t":"line","p":[215.85200000000003,120,215.85200000000003,135],"c":"accent","w":1.6,"parte":"e"},{"t":"text","p":[261.889,175],"s":"h(Q)","size":15,"c":"accent","i":true,"parte":"e"},{"t":"text","p":[117.92599999999999,202],"s":"secret key","size":15,"c":"ax","parte":"r"}]}
---
$$r=1-\parte{c}{h(Q)}-\parte{e}{h(Q)}$$

[c] $h(Q)$ : the parities announced to correct, which Eve has heard
[e] $h(Q)$ : what Eve [may have obtained from the photons](unit:distribuzione-di-chiavi-bb84-2)
[r] $r$ : secret digits per sifted digit; here $Q=4\%$ and $r=0.515$
:::

| $Q$ | $1\%$ | $3\%$ | $5\%$ | $8\%$ | $10\%$ | $11\%$ |
|---|---|---|---|---|---|---|
| $1-2h(Q)$ | $0.838$ | $0.611$ | $0.427$ | $0.196$ | $0.062$ | $0$ |

::: legge Security threshold of BB84
With announcements in one direction only BB84 produces a secret key as long as $h(Q)<\tfrac12$, that is for $Q<11.0\%$.
:::

::: approfondimento Meaning of the two entropies
Why does $h(Q)$ appear twice? In $2000$ Peter Shor and John Preskill gave a deep reason for it. Imagine that Ada, instead of sending prepared photons, sends halves of Bell pairs and measures later. Nobody, looking on, would notice the difference. With the pairs in hand she and Bruno could [distil them](unit:teletrasporto-e-codifica-superdensa-3), correcting first the swaps of digits and then the signs: each correction costs $h(Q)$. Perfect pairs give equal digits and, being perfect, are untied from anyone else. Correcting the signs of pairs that never existed becomes, on paper, compressing the key. Privacy amplification is the shadow of a quantum correction.
:::

## The proofs {#dimostrazione}

**The cost of the correction.** In $n$ digits with rate $Q$ the errors are almost always about $nQ$, and the plausible error sequences are about $\binom n{nQ}\approx2^{n\,h(Q)}$, all almost equally probable. Every announced bit excludes at most half: to be left with a single one $n\,h(Q)$ are needed. $\square$

**The parity of almost known digits.** Eve guesses every digit with probability $p$. Let $P_m$ be the probability of guessing the parity of $m$ digits. With one more, $P_{m+1}=P_mp+(1-P_m)(1-p)$, because two mistakes cancel out. Setting $d_m=2P_m-1$ one finds $d_{m+1}=d_m(2p-1)$, so

$$P_m=\tfrac12\bigl(1+(2p-1)^m\bigr).\qquad\square$$

**Compression erases.** Suppose Eve knows $t$ parities of $x$, of her choice. She can obtain something about $y$ only if a sum of rows of $M$ is a combination of her $t$. Every sum of random rows is a random row, and falls among the $2^t$ known combinations with probability $2^{t-n}$. The possible sums of $\ell$ rows are fewer than $2^\ell$. The probability that at least one falls there is less than

$$2^\ell\cdot2^{t-n}=2^{-s}.\qquad\square$$

For news subtler than parities the same result holds, with $t$ counted through the entropy: it is called the leftover hash lemma.

## Worked examples {#esempi}

::: esempio Search for an error in eight digits
Ada has $10110010$, Bruno $10110110$. Follow the comparison.

**The block.** The parities are $0$ and $1$: different.

**The halves.** First four digits: $1$ and $1$, equal. The error lies between the fifth and the eighth. Fifth and sixth: $0$ and $1$, different. The fifth alone: $0$ and $0$, equal.

**The correction.** It is the sixth. Four parities announced: $1+\log_28$.
:::

::: esempio Final key from ten thousand digits
With $n=10\,000$, $Q=3\%$, a correction that spends $16\%$ more than the minimum and a margin of $100$ digits, how many secret digits are left?

**The expenses.** $n\,h(Q)=1944$. Parities announced: $1.16\cdot1944=2255$. Knowledge attributed to Eve: $1944$.

**The remainder.** $10\,000-2255-1944-100=5701$.
:::

::: esempio Short key
The same conditions with $n=300$. Is it worthwhile?

**The computation.** $58$ and $68$ digits for the two entropies, $100$ of margin: $74$ are left.

**The reading.** The fixed margin and the uncertainty in the estimate of $Q$ penalise small blocks. In networks millions of digits are accumulated before processing them.
:::

```python Ten thousand digits, from correction to compression
import numpy as np

rng = np.random.default_rng(5)
n, Q = 10_000, 0.03
ada = rng.integers(0, 2, n)
bruno = ada ^ (rng.random(n) < Q)
h = -Q * np.log2(Q) - (1 - Q) * np.log2(1 - Q)
told = 0
disagree = lambda places: (ada[places].sum() - bruno[places].sum()) % 2 == 1

def search(places):
    """Halve the block until one digit is left: one parity told each time."""
    global told
    while len(places) > 1:
        half = places[: len(places) // 2]
        told += 1
        places = half if disagree(half) else places[len(half) :]
    return places[0]

print("before: different digits", int((ada != bruno).sum()))
rounds = []                                            # for every round the blocks, and where each digit sits
for size in (25, 50, 100, 200, 400):
    blocks = np.split(rng.permutation(n), range(size, n, size))
    where = np.empty(n, int)
    for k, b in enumerate(blocks):
        where[b] = k
    rounds.append((blocks, where))
    told += len(blocks)
    queue = list(blocks)
    while queue:
        b = queue.pop()
        if disagree(b):
            i = search(b)
            bruno[i] ^= 1                               # the corrected error reveals others in the earlier rounds
            queue += [c[w[i]] for c, w in rounds]
    print(f"blocks of {size:3}: different {int((ada != bruno).sum()):3}, parities told {told}")

final = int(n - told - n * h - 100)
M = rng.integers(0, 2, (final, n), dtype=np.uint8)
key = lambda x: M @ x % 2
print("theoretical minimum to correct:", round(n * h), " final key:", final)
print("equal keys:", bool((key(ada) == key(bruno)).all()))
bruno[0] ^= 1
print("with a single error left, different final digits:", f"{(key(ada) != key(bruno)).mean():.0%}")
>>> uscita
before: different digits 297
blocks of  25: different 146, parities told 1121
blocks of  50: different   4, parities told 2066
blocks of 100: different   0, parities told 2192
blocks of 200: different   0, parities told 2242
blocks of 400: different   0, parities told 2267
theoretical minimum to correct: 1944  final key: 5689
equal keys: True
with a single error left, different final digits: 50%
```

The last line shows the other face of compression: one wrong digit in ten thousand flips half of the final key. It holds for Bruno as for Eve.

## Common mistakes {#errori}

::: errore Table announced in advance
If $M$ is known before the exchange, Eve can choose which photons to attack so as to hit exactly the parities that interest her. The table is drawn by lot when the photons have already been measured.
:::

::: errore Parities considered free
Every announced parity is a bit that Eve holds. Whoever corrects with many questions and forgets to shorten the key by as many digits hands over part of the secret.
:::

::: errore Ordinary fingerprints instead of the random table
A function like SHA-256 mixes well, and its security rests on a computational problem. The random table is slower, and the guarantee is a theorem: it holds against anyone, with any machine.
:::

## Exercises {#esercizi}

::: esercizio Parity and number of errors [base]
Ada has $11010010$, Bruno $11000110$. Do the parities of the blocks coincide? How many errors are there? What happens in the next round?
>>> soluzione
**The parities.** Both $0$: the block seems correct.
---
**The errors.** Two, in the fourth and sixth positions.
---
**The next round.** The positions are shuffled, and in all likelihood the two errors end up in different blocks, where each, alone, is visible.
:::

::: esercizio Yield at two error rates [base]
Compute $1-2h(Q)$ for $Q=2\%$ and $Q=6\%$. From a million sifted digits, how many secret ones are obtained in the two cases?
>>> soluzione
**The entropies.** $h(0.02)=0.1414$ and $h(0.06)=0.3274$.
---
**The yields.** $0.717$ and $0.345$: about $717\,000$ and $345\,000$ digits. Tripling the errors halves the key.
:::

::: esercizio Errors hidden in a block [medio]
A block has $16$ digits and $Q=4\%$. With which probability is it free of errors? With which probability is the parity different? And with which are there errors that the parity hides?
>>> soluzione
**No error.** $0.96^{16}=0.520$.
---
**Different parity.** An odd number of errors has probability $\tfrac{1-(1-2Q)^{16}}2=\tfrac{1-0.92^{16}}2=0.368$.
---
**Hidden errors.** $1-0.520-0.368=0.111$: one block in nine. The second round is for them.
:::

::: esercizio Choice of the final parities [medio]
Eve knows the first six digits of a key of eight, $x_1\dots x_6$. Ada and Bruno want two secret digits. Are $y_1=x_1\oplus x_7$ and $y_2=x_2\oplus x_8$ safe? And $y_1=x_1\oplus x_7$ and $y_2=x_3\oplus x_7$?
>>> soluzione
**The first choice.** Every combination of $y_1$ and $y_2$ contains $x_7$ or $x_8$: for Eve the four pairs are equally probable. Safe.
---
**The second.** Each alone is unknown, but $y_1\oplus y_2=x_1\oplus x_3$ is known to Eve. The possible pairs are two out of four: half of the secret is lost.
---
**The reading.** All the sums of rows matter, and the random table takes care of this.
:::

::: esercizio Minimum parities for an unpredictable bit [avanzato]
Eve guesses every digit with probability $0.9$. How many digits must be added for her advantage on the parity, $P_m-\tfrac12$, to fall below $10^{-6}$? Compare with the theoretical yield, knowing that Eve holds $1-h(0.1)$ bits per digit.
>>> soluzione
**The digits.** $\tfrac12\cdot0.8^m<10^{-6}$ gives $m>\tfrac{\ln(5\cdot10^5)}{-\ln0.8}=58.8$: fifty-nine digits for one.
---
**The theory.** Eve's ignorance is $h(0.1)=0.469$ bits per digit: from very long blocks almost one secret digit in two can be extracted.
---
**The reason.** Adding separate groups is wasteful: every group pays the margin on its own. The random table uses all the digits in all the sums, and pays it only once. $\square$
:::

## Did you get it? {#domande}

::: domanda Order of the two operations
Why does one correct before compressing?
( ) Because a short key contains more parities. | It contains fewer.
( ) Because Eve knows the wrong digits better. | About those she knows as much as about the others.
(x) A different digit would change half of the final digits. | Compression amplifies errors too.
:::

::: domanda Error rate of 12 per cent
A line has $Q=12\%$. What must Ada and Bruno do, with announcements in one direction only?
(x) Throw the key away. | $1-2h(0.12)$ is negative.
( ) Correct more carefully, and accept a short key. | The two entropies exceed the whole key.
( ) Compress ten times more. | There is nothing secret to concentrate.
:::

::: domanda Guarantee of the compression
Ada and Bruno keep $100$ digits fewer than the computation would allow. What do they buy?
( ) A key a hundred times harder to guess. | The number of possible keys actually decreases.
( ) The correction of another hundred errors. | The correction is already over.
(x) A probability smaller than $2^{-100}$ that Eve knows something about the final key. | The margin enters the exponent.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- Reconciliation compares parities of blocks and finds the errors by halving; it costs at least $n\,h(Q)$ announced bits.
- The parity of many digits is unknown to whoever knows even a few of them poorly.
- Compressing with a random table $s$ digits shorter than necessary, Eve knows something with probability smaller than $2^{-s}$.
- The yield of BB84 is $1-2h(Q)$, and vanishes at $11.0\%$ of errors.
- The two entropies correspond to the two defects of a Bell pair: swapped digits and wrong signs.
:::

**Before this lesson**: [Interception and error rate](unit:distribuzione-di-chiavi-bb84-2); [Lossless coding](unit:entropia-e-informazione-3).

**After this lesson**: [Weak pulses, losses and decoy states](unit:distribuzione-di-chiavi-bb84-4).

**Further reading**: G. Brassard, L. Salvail, “Secret-key reconciliation by public discussion”, *Eurocrypt*, 1993; C. H. Bennett, G. Brassard, C. Crépeau, U. Maurer, “Generalized privacy amplification”, *IEEE Transactions on Information Theory*, 1995; P. W. Shor, J. Preskill, “Simple proof of security of the BB84 quantum key distribution protocol”, *Physical Review Letters*, 2000.

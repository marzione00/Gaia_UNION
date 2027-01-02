---
unit: entropia-e-informazione-3
titolo: Lossless coding
sottotitolo: From codes that read themselves to the limit that no compression can beat
volume: Numerantia, galaxy of mathematics
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Coding of an unbalanced source
A sensor transmits one digit every second: $0$ if all is well, $1$ if there is an anomaly, which happens one time in ten. The battery drains with every bit transmitted. Can the same story be told, without losing a single value, with half the bits?
:::

The entropy of that sensor is $0.469$ bits per second. If the number really measures information, there should be a way of writing that spends about as many, and none that spends fewer. This is Shannon's first theorem. This lesson proves it and builds the best code, with a procedure that takes two minutes by hand and works inside every compressed file.

## The idea in words {#idea}

::: idea Short words for what happens often
A code assigns to every symbol a word of zeros and ones. To save, we give short words to frequent symbols and long ones to rare symbols. Short words, however, are few and bulky: whoever uses $0$ as a whole word gives up all those that begin with $0$. Compressing means spending this space well.
:::

The telegraph had understood this from experience. In the Morse alphabet the letter E, the most common in English, is a single dot; Q has four signs between dots and dashes. Alfred Vail, the story goes, counted the lead characters in a printer's cases to find out which letters were used most.

The analogy has two limits.

- Morse also uses the silence between one letter and the next. A binary code has only two signs, and the end of every word must be recognised from its content.
- Morse treats letters one by one. We gain more by using the links between neighbouring letters, for example the U that almost always follows the Q.

## The guided experiment {#esperimento}

::: previsione Recognition of a prefix code
Four symbols, four possible codes. Which one can be read without ambiguity and without separators, as soon as the last digit of each word arrives?
( ) $0,\ 1,\ 00,\ 11$
( ) $0,\ 01,\ 011,\ 0111$
(x) $0,\ 10,\ 110,\ 111$
( ) $0,\ 01,\ 10,\ 11$
>>> esito
In the third code no word is the beginning of another: it is called a **prefix** code. In the first $00$ can be one symbol or two. The second can be read without ambiguity, but to close a word we must wait for the zero of the next. In the fourth $010$ has two readings.
:::

::: laboratorio entropia
{"p":[4,2,2,1,1]}
---
The tree shows the best code for these weights. Read the word of each symbol going down from the top. How far is the mean length from touching the entropy? Look for weights that reach it exactly.
:::

With the starting weights the mean length is $2.2$ and the entropy $2.122$. Equality requires probabilities such as $\tfrac12$, $\tfrac14$, $\tfrac18$, because words have whole lengths and the right surprise is often a number with decimals. Every high leaf takes up a lot of space: lowering a rare symbol frees room for all the others.

## The formalism {#formalismo}

::: definizione Prefix code
A code is a **prefix** code if no word is the beginning of another. Its words are the leaves of a binary tree: at every fork $0$ goes one way and $1$ the other. The **mean length** is $L=\sum_ip_i\,\ell_i$.
:::

::: legge Kraft's inequality
There is a prefix code with lengths $\ell_1,\dots,\ell_n$ if and only if $\sum_i2^{-\ell_i}\le 1$.
:::

::: lettura A short word is expensive
{"w":420,"h":252,"items":[{"t":"line","p":[200,28,92,88],"c":"force","w":2.6,"parte":"a"},{"t":"text","p":[132.0,61.0],"s":"0","size":16,"c":"muted"},{"t":"line","p":[200,28,290,88],"c":"muted","w":2.6},{"t":"text","p":[259.0,61.0],"s":"1","size":16,"c":"muted"},{"t":"line","p":[290,88,220,148],"c":"force2","w":2.6,"parte":"b"},{"t":"text","p":[241.0,121.0],"s":"0","size":16,"c":"muted"},{"t":"line","p":[290,88,344,148],"c":"muted","w":2.6},{"t":"text","p":[331.0,121.0],"s":"1","size":16,"c":"muted"},{"t":"line","p":[344,148,302,208],"c":"force3","w":2.6,"parte":"c"},{"t":"text","p":[309.0,181.0],"s":"0","size":16,"c":"muted"},{"t":"line","p":[344,148,384,208],"c":"accent","w":2.6,"parte":"d"},{"t":"text","p":[378.0,181.0],"s":"1","size":16,"c":"muted"},{"t":"circle","p":[200,28,5],"c":"muted"},{"t":"circle","p":[92,88,15],"c":"force","vuoto":true,"parte":"a"},{"t":"text","p":[92,94],"s":"A","size":16,"c":"force","parte":"a"},{"t":"text","p":[92,122],"s":"0","size":15,"c":"force","parte":"a"},{"t":"circle","p":[290,88,5],"c":"muted"},{"t":"circle","p":[220,148,15],"c":"force2","vuoto":true,"parte":"b"},{"t":"text","p":[220,154],"s":"B","size":16,"c":"force2","parte":"b"},{"t":"text","p":[220,182],"s":"10","size":15,"c":"force2","parte":"b"},{"t":"circle","p":[344,148,5],"c":"muted"},{"t":"circle","p":[302,208,15],"c":"force3","vuoto":true,"parte":"c"},{"t":"text","p":[302,214],"s":"C","size":16,"c":"force3","parte":"c"},{"t":"text","p":[302,242],"s":"110","size":15,"c":"force3","parte":"c"},{"t":"circle","p":[384,208,15],"c":"accent","vuoto":true,"parte":"d"},{"t":"text","p":[384,214],"s":"D","size":16,"c":"accent","parte":"d"},{"t":"text","p":[384,242],"s":"111","size":15,"c":"accent","parte":"d"}]}
---
$$\parte{a}{\frac12}+\parte{b}{\frac14}+\parte{c}{\frac18}+\parte{d}{\frac18}=1$$

[a] $\tfrac12$ : the word $0$ takes up half of all the space
[b] $\tfrac14$ : the word $10$ takes up a quarter
[c] $\tfrac18$ : the word $110$
[d] $\tfrac18$ : the word $111$: the space is used up
:::

::: legge Shannon's first theorem
Every prefix code has $L\ge H(X)$, and there is a code with $L<H(X)+1$. Coding blocks of $n$ independent symbols, the cost per symbol lies between $H(X)$ and $H(X)+\tfrac1n$.
:::

The best code is built with **Huffman's algorithm**.

1. Write the symbols with their probabilities.
2. Join the two least probable into a node that carries the sum.
3. Repeat until a single node remains: it is the top of the tree.
4. Assign $0$ and $1$ to the two branches of every fork and read off the words.

| Blocks of the sensor | Words | Bits per symbol |
|---|---|---|
| $1$ symbol | $2$ | $1$ |
| $2$ symbols | $4$ | $0.645$ |
| $3$ symbols | $8$ | $0.533$ |
| $4$ symbols | $16$ | $0.493$ |
| limit | infinite | $0.469$ |

::: approfondimento Typical set
A thousand readings of the sensor have $2^{1000}$ possible sequences. Those really seen contain about a hundred anomalies, and each has probability close to $2^{-469}$: the law of large numbers, applied to the mean surprise, guarantees that $\tfrac1n\log_2\tfrac1{P(x_1,\dots,x_n)}$ approaches $H$. The “typical” sequences are therefore about $2^{469}$, a tiny part of the total, and together they collect almost all the probability. Numbering them requires about $469$ digits. This is the deep reason for the theorem: compressing means numbering only what happens. The observation holds for every source and prepares the ground for the theory of noisy channels.
:::

## The proofs {#dimostrazione}

**Kraft.** Let $m$ be the maximum length. A word of length $\ell$ has below it $2^{m-\ell}$ of the $2^m$ positions at the bottom of the tree, and different words take different positions, because none lies below another. Hence $\sum2^{m-\ell_i}\le 2^m$. Conversely, if the sum is at most $1$, we place the words from the shortest to the longest, and every time there is room left. $\square$

**The lower bound.** Set $q_i=\tfrac{2^{-\ell_i}}{K}$ with $K=\sum2^{-\ell_i}\le 1$. Then $L-H(X)=\sum p_i\log_2\tfrac{p_i}{q_i}-\log_2K=D(p\,\|\,q)+\log_2\tfrac1K\ge 0$. $\square$

**The upper bound.** Choose $\ell_i$ equal to $\log_2\tfrac1{p_i}$ rounded up. We have $2^{-\ell_i}\le p_i$, hence Kraft is satisfied, and $\ell_i<\log_2\tfrac1{p_i}+1$ gives $L<H+1$. For a block of $n$ independent symbols the entropy is $nH$: the cost is less than $nH+1$, and dividing by $n$ we conclude. $\square$

## Worked examples {#esempi}

::: esempio Construction of a Huffman code
Five symbols A, B, C, D, E with probabilities $0.4$, $0.2$, $0.2$, $0.1$, $0.1$.

**First join.** D and E form a node of $0.2$. There remain $0.4$, $0.2$, $0.2$, $0.2$.

**Second and third.** B and C form $0.4$. There remain A with $0.4$, BC with $0.4$, DE with $0.2$: A and DE join into $0.6$.

**The lengths.** A, B, C have two digits, D and E have three. $L=0.8\cdot2+0.2\cdot3=2.2$, against $H=2.122$ and against the $3$ bits of a fixed-length code.

**The ties.** With other choices between equal nodes the tree changes shape, for example A with a single digit, and the mean stays $2.2$.
:::

::: esempio Block coding of two readings
Code the readings two at a time.

**The probabilities.** $00$: $0.81$; $01$ and $10$: $0.09$ each; $11$: $0.01$.

**The code.** Words of $1$, $2$, $3$ and $3$ digits.

**The cost.** $0.81+0.18+0.27+0.03=1.29$ bits per pair, $0.645$ per reading. The battery lasts one and a half times as long.
:::

::: esempio Impossibility of universal compression
A program promises to shorten any file, without losses. Why is it lying?

**The count.** The files of $n$ bits are $2^n$. The shorter ones are $1+2+\dots+2^{n-1}=2^n-1$: one is missing.

**The consequence.** At least two files would end up on the same result, and going back would be impossible.

**In practice.** Real files are full of regularities and shorten a great deal. A file already compressed, or well encrypted, resembles random digits: compressing it again lengthens it by a few bytes.
:::

The program builds Huffman's lengths with a queue and measures the cost of the sensor for growing blocks.

```python Huffman in blocks
import heapq
from itertools import product
from math import log2, prod

def mean_length(p):
    queue = list(p)
    heapq.heapify(queue)
    cost = 0
    while len(queue) > 1:
        joined = heapq.heappop(queue) + heapq.heappop(queue)
        cost += joined        # every word below grows by one
        heapq.heappush(queue, joined)
    return cost

p = (0.9, 0.1)
for n in range(1, 9):
    blocks = [prod(b) for b in product(p, repeat=n)]
    print(n, f"{mean_length(blocks) / n:.4f}")
print("H", f"{sum(x * log2(1 / x) for x in p):.4f}")
>>> uscita
1 1.0000
2 0.6450
3 0.5327
4 0.4926
5 0.4802
6 0.4702
7 0.4743
8 0.4758
H 0.4690
```

The function uses a small trick: every join adds one digit to all the words below, so the mean length is the sum of the probabilities of the internal nodes. The descent is irregular: blocks of six do better than blocks of seven or eight, because their probabilities fall closer to powers of one half. All the values stay above $H$.

## Common mistakes {#errori}

::: errore Neglected Kraft inequality
Lengths $1$, $2$, $2$, $3$ look convenient, and $\tfrac12+\tfrac14+\tfrac14+\tfrac18>1$: such a prefix code is impossible. It is best to check Kraft before looking for the words.
:::

::: errore Cost of transmitting the code
The receiver needs the tree, or a way to rebuild it. For a message of twenty characters the description of the tree can cost more than the saving.
:::

::: errore Wrong reference entropy
The entropy of the single letters of English is a little over $4$ bits. The best programs go below $2$ bits per letter, because they exploit words and context. The limit concerns the entropy of the whole source, links included.
:::

## Exercises {#esercizi}

::: esercizio Decoding of a message [base]
With A $=0$, B $=10$, C $=110$, D $=111$, read $0101100111$. How many digits would a fixed-length code need?
>>> soluzione
**The reading.** $0\,|\,10\,|\,110\,|\,0\,|\,111$: A, B, C, A, D.
---
**The comparison.** Ten digits in both cases. The saving appears when the As are frequent; here they are two out of five.
:::

::: esercizio Lengths compatible with a prefix code [base]
For which of these lists of lengths is there a prefix code? $(1,2,3,3)$; $(2,2,2,3,3)$; $(1,2,2,3)$; $(2,2,3,3)$. Which one wastes space?
>>> soluzione
**Kraft's sums.** $1$; $1$; $1.125$; $0.75$.
---
**The reading.** The third is impossible. The fourth exists and leaves a quarter of the tree free: some words can be shortened, for example down to $(2,2,2,2)$.
:::

::: esercizio Huffman code for four symbols [medio]
Build Huffman's code for $0.3$, $0.3$, $0.2$, $0.1$, $0.1$ and compare the mean length with the entropy, $2.171$ bits.
>>> soluzione
**The joins.** $0.1+0.1=0.2$; $0.2+0.2=0.4$; $0.3+0.3=0.6$; $0.4+0.6=1$.
---
**The mean.** Sum of the joins: $0.2+0.4+0.6+1=2.2$. The gap is $0.029$ bits.
---
**The lengths.** $2$, $2$, $2$, $3$, $3$.
:::

::: esercizio Cost of a mismatched code [medio]
The code $0$, $10$, $110$, $111$ is perfect for probabilities $\tfrac12$, $\tfrac14$, $\tfrac18$, $\tfrac18$. It is used for four equally likely symbols. What does it cost? Link the waste to the divergence.
>>> soluzione
**The cost.** $\tfrac{1+2+3+3}4=2.25$ bits, against the $2$ necessary.
---
**The divergence.** With $p$ uniform and $q$ the distribution of the code, $H(p,q)=2.25$ and $D(p\,\|\,q)=0.25$: every bit of divergence is one more bit written per symbol.
:::

::: esercizio Block length for a given cost [avanzato]
For the sensor, which $n$ guarantees a cost within $0.01$ bits of the entropy? How many words would Huffman's table have? How do we avoid writing it?
>>> soluzione
**The guarantee.** $\tfrac1n\le 0.01$: $n=100$.
---
**The table.** $2^{100}\approx 1.3\cdot 10^{30}$ words: impossible to store.
---
**The idea that saves us.** We associate with every sequence an interval of $[0,1)$ as wide as its probability, dividing the current interval at every symbol. To indicate a point inside an interval of width $w$ at most $\log_2\tfrac1w+2$ digits are enough.
---
**The result.** This is **arithmetic coding**: it works one symbol at a time, wastes two digits over the whole message, and accepts probabilities that change along the way. This is why it goes well with models that predict the next symbol.
:::

## Did you get it? {#domande}

::: domanda Lower limit of compression
A source has entropy $2.1$ bits per symbol. Someone claims to compress it without losses to $1.8$ bits per symbol, on average, over extremely long messages. What do you answer?
(x) It is impossible, or the entropy was calculated ignoring the links between symbols. | The limit holds for the true entropy of the source, which may be lower than that of the symbols taken one by one.
( ) It is possible with a Huffman code in blocks. | Blocks approach the limit from above, without passing it.
( ) It is possible with longer messages. | The guarantee holds for every length.
:::

::: domanda Space taken by a short codeword
In a prefix code with ten symbols the word $1$ is used. What follows?
( ) The code is impossible. | It is possible, provided the other words find room.
(x) All the other words begin with $0$. | The word $1$ takes up half of the tree.
( ) The code is the best possible. | It pays only if that symbol has a high probability, about one half.
:::

::: domanda Repeated compression
Why is it of little use to compress an already compressed archive again?
( ) Because the program recognises the format and stops. | The reason concerns the content, whatever the program.
( ) Because the information has been removed. | Lossless compression keeps all the information.
(x) Because its digits are almost equally likely and independent. | The entropy per digit is already close to one bit, the maximum.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- In a prefix code every word is a leaf, and the total space is $1$.
- The mean length is at least the entropy, and can exceed it by less than one bit.
- Huffman joins the two least probable symbols every time.
- In blocks, or with arithmetic coding, we approach the limit as closely as we like.
:::

**Before this lesson**: [Entropy, divergence, information](unit:entropia-e-informazione-2).

**After this lesson**: [Passwords, models, transmission channels](unit:entropia-e-informazione-4); [Reconciliation and privacy amplification](unit:distribuzione-di-chiavi-bb84-3), where entropy counts the digits to erase.

**Further reading**: T. M. Cover and J. A. Thomas, *Elements of Information Theory*, chapters 3 and 5; D. J. C. MacKay, *Information Theory, Inference, and Learning Algorithms*, chapters 4 to 6.

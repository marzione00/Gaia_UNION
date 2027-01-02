---
unit: transformer-2
titolo: The attention mechanism
sottotitolo: Every word asks a question and gathers answers from the others
volume: Cogitastra, galaxy of data and AI
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Reference of a pronoun
“The cat saw an apple and ate it.” The word “it” has two letters, and on its own it means almost nothing. To understand it we must go back and find the apple. In a long sentence the word to be found may be three lines earlier. How does a network know **where** to look?
:::

A filter always looks at the same distance. A network that reads one word after another must carry everything along in a memory of fixed size. We need something different: a connection that forms each time, according to what the words **say**.

## The idea in words {#idea}

::: idea The library notice board
In a library every person pins up three slips. On the first they write what they are looking for: the **query**. On the second what they can talk about: the **key**. The third is what they have to say: the **value**. Whoever is searching compares their query with all the keys. To those that match well they listen a lot, to the others little, and they go home with a mixture of their values, dosed according to the listening.
:::

Every word does all three things at once, and all the words do it at the same moment.

The analogy has two limits.

- The slips are written in words. Queries and keys are rows of numbers, and a network learns on its own a language that nobody has chosen.
- In a library we choose one person. Here everyone is always listened to: the attention given to the irrelevant is small, never zero.

## The guided experiment {#esperimento}

::: previsione Query scale and attention weights
In the laboratory the word “it” looks for a thing, and gives $65\%$ of its attention to “apple”. If we multiply all the queries by zero, how is the attention distributed among the eight words?
( ) It all goes to “apple”.
( ) It vanishes: every word receives zero.
(x) One eighth to each.
( ) It stays on the word that asks.
>>> esito
With null queries all the comparisons are zero, and eight equal numbers become equal shares: $12.5\%$. Attention can be moved, the total stays $100\%$. With queries three times stronger “apple” reaches $99.5\%$.
:::

::: laboratorio attenzione
{"vista":"confronto","scelte":[{"nome":"what it refers to","testa":"oggetto","chi":"rimando"},{"nome":"who does the action","testa":"soggetto","chi":"azione"}]}
---
Tap a row to choose who asks. Then change head, and see which words stay indifferent and which find somebody.
:::

Here queries and keys were written by hand, with numbers of declared meaning, to see the mechanism. In a real network training finds them, and reading them is much harder.

## The formalism {#formalismo}

A text of $n$ tokens is a table $X$ with one row per place. Three learned matrices turn it into queries, keys and values: $Q=XW_Q$, $K=XW_K$, $V=XW_V$.

::: lettura Attention, one place at a time
{"w":428,"h":206,"items":[{"t":"rect","vuoto":true,"p":[29.0,97,74,30],"c":"force","r":8,"parte":"q"},{"t":"text","p":[66,117],"s":"“it”","size":14.5,"c":"force","parte":"q"},{"t":"text","p":[66,86],"s":"query q","size":15,"c":"force","parte":"q"},{"t":"arrow","p":[104,102,172,50],"c":"force","w":1.3599999999999999,"parte":"q"},{"t":"rect","p":[176,27,92,34],"c":"force2","r":6,"vuoto":true,"parte":"k"},{"t":"text","p":[222,49],"s":"the cat","size":15,"c":"force2","parte":"k"},{"t":"text","p":[300,49],"s":"9%","size":15.5,"c":"ax","parte":"a"},{"t":"arrow","p":[326,44,366,103],"c":"accent","w":1.3599999999999999,"parte":"v"},{"t":"arrow","p":[104,112,172,112],"c":"force","w":1.2,"parte":"q"},{"t":"rect","p":[176,95,92,34],"c":"force2","r":6,"vuoto":true,"parte":"k"},{"t":"text","p":[222,117],"s":"saw","size":15,"c":"force2","parte":"k"},{"t":"text","p":[300,117],"s":"5%","size":15.5,"c":"ax","parte":"a"},{"t":"arrow","p":[326,112,366,112],"c":"accent","w":1.2,"parte":"v"},{"t":"arrow","p":[104,122,172,174],"c":"force","w":4.4399999999999995,"parte":"q"},{"t":"rect","p":[176,163,92,34],"c":"force2","r":6,"vuoto":true,"parte":"k"},{"t":"text","p":[222,185],"s":"an apple","size":15,"c":"force2","parte":"k"},{"t":"text","p":[300,185],"s":"86%","size":15.5,"c":"ax","parte":"a"},{"t":"arrow","p":[326,180,366,121],"c":"accent","w":4.4399999999999995,"parte":"v"},{"t":"text","p":[222,18],"s":"keys k","size":15,"c":"force2","parte":"k"},{"t":"text","p":[300,18],"s":"weights","size":15,"c":"ax","parte":"a"},{"t":"circle","p":[386,112,17],"c":"accent","vuoto":true,"w":2.4,"parte":"v"},{"t":"text","p":[386,119],"s":"+","size":22,"c":"accent","parte":"v"},{"t":"text","p":[386,152],"s":"values v","size":15,"c":"accent","parte":"v"}]}
---
Place $i$ compares its query $q_i$ with every key $k_j$. Softmax turns the comparisons into shares, and the shares weigh the values.

$$\parte{a}{\alpha_{ij}}=\frac{e^{\parte{q}{q_i}\cdot\parte{k}{k_j}/\sqrt d}}{\sum_le^{q_i\cdot k_l/\sqrt d}},\qquad y_i=\sum_j\alpha_{ij}\,\parte{v}{v_j}$$

[q] query : what place $i$ is looking for
[k] key : how place $j$ presents itself to whoever compares it
[a] weight : the share of attention; in every row the shares add up to $1$
[v] value : what place $j$ delivers; the result is a mean of the values
:::

In a single line, for all the places together:

$$\text{Attention}(Q,K,V)=\text{softmax}\Big(\frac{QK^{\mathsf T}}{\sqrt d}\Big)V.$$

$QK^{\mathsf T}$ is an $n\times n$ table with one comparison for every pair of places, and $d$ is the length of the keys.

**Why divide by $\sqrt d$.** With numbers of ordinary size a product between two rows of length $d$ has typical values around $\sqrt d$. Without the division, with long rows softmax would give almost everything to a single place, and its gradient would die out.

**Looking only backwards.** A model that writes predicts the next word, and the words after it are the answer: seeing them would be cheating. Before softmax we put $-\infty$ in all the cells with $j>i$, and their shares become zero. This is the **mask**.

::: legge Permutation equivariance
Without a mask and without the mark of the place, if we swap two rows of $X$ the same two rows of the result are swapped, and everything else stays the same. Attention is said to be **permutation equivariant**.
:::

**What it costs.** The comparisons are $n^2$: doubling the text quadruples the work. In exchange any two words are only **one** step apart, and all the calculations can be done together, without waiting for the previous word.

::: approfondimento Origin of the attention mechanism
In $2014$ networks translated by reading the whole sentence and compressing it into a single row of numbers, from which they then recovered the translation. With long sentences they got lost. Dzmitry Bahdanau, Kyunghyun Cho and Yoshua Bengio let the network, at every word written, go back and look at the whole starting sentence, weighing its places. It worked, and the table of the weights showed almost by itself which word translated which. In $2017$ eight researchers proposed keeping **only** attention, eliminating the reading in a row: the paper was entitled “Attention Is All You Need”, and the network was called the *transformer*.
:::

## The proofs {#dimostrazione}

**The size of a comparison.** Let $q$ and $k$ be rows of $d$ independent numbers, of mean $0$ and variance $1$. Every product $q_rk_r$ has mean $0$ and variance $\mathbb E[q_r^2]\,\mathbb E[k_r^2]=1$. The sum of $d$ independent terms has variance $d$, so typical size $\sqrt d$. After the division the variance is $1$, whatever $d$ is. $\square$

**A saturated softmax does not learn.** For $p=\text{softmax}(z)$ we have $\tfrac{\partial p_i}{\partial z_j}=p_i([i=j]-p_j)$. If one share is close to $1$ and the others to $0$, all these products are close to zero: the gradient stops there. $\square$

**Swapping the rows.** Let $S$ be a matrix that reorders the places, with $S^{\mathsf T}S=I$. From $SX$ we get $SQ$, $SK$, $SV$. The table of comparisons becomes $SQK^{\mathsf T}S^{\mathsf T}$, and softmax, which works row by row, follows the same swaps. The result is $S\alpha S^{\mathsf T}SV=S\,\alpha V$. $\square$

**The mask.** $e^{-\infty}=0$: the forbidden places vanish from the numerator and the denominator, and the shares of the allowed places still add up to $1$. The output at place $i$ depends only on the rows up to $i$: during training a text of $n$ tokens offers $n$ exercises in a single pass. $\square$

## Worked examples {#esempi}

::: esempio Attention of a pronoun computed by hand
The query of “it” is $(0;4)$. The keys are $(0;1)$ for “apple”, $(0;0.2)$ for “cat”, $(0;0.3)$ for “it” itself and zero for the other five words. With $d=2$, how much attention does “apple” receive?

**The comparisons.** Divided by $\sqrt2$: $\tfrac4{\sqrt2}=2.83$; $\tfrac{0.8}{\sqrt2}=0.57$; $\tfrac{1.2}{\sqrt2}=0.85$; zero for the others.

**The shares.** The exponentials are $16.9$; $1.76$; $2.34$; and five times $1$. The sum is $26.0$, so $\tfrac{16.9}{26.0}\approx 65\%$.

**The reading.** Even with a clear match a third of the attention is dispersed. A trained network learns to use stronger queries where needed.
:::

::: esempio Attention over two positions
The keys are $k_1=(1,0)$ and $k_2=(1,1)$, the values $v_1=10$ and $v_2=20$. Without dividing by $\sqrt d$, what do the queries $(1,0)$, $(0,1)$ and $(0,5)$ get?

**The first.** Comparisons $1$ and $1$: half and half, result $15$.

**The second.** $0$ and $1$: shares $\tfrac1{1+e}=0.269$ and $0.731$, result $17.3$.

**The third.** $0$ and $5$: shares $0.007$ and $0.993$, result $19.9$.

**The reading.** The result always lies between $10$ and $20$: attention takes means, and to get something new we need the dense layers that follow it.
:::

::: esempio Quadratic cost in the length
A model reads $1000$ tokens in a tenth of a second, almost all spent on the comparisons. How long does it take with $8000$? How much memory is needed for one table of weights, with four bytes per number?

**The time.** Eight times the tokens, sixty-four times the comparisons: $6.4$ seconds.

**The memory.** $8000^2\cdot4=256$ million bytes, for every head of every layer.

**The reading.** Reading long texts is an engineering problem of its own, with methods that avoid keeping the whole table or compare only some pairs.
:::

```python A head that finds a word again
from math import exp, sqrt

sentence = "the cat saw an apple and ate it".split()
thing = {"apple": 1.0, "cat": 0.2}
pointer = 7

def shares(z):
    e = [exp(v - max(z)) for v in z]
    return [v / sum(e) for v in e]

def attention(strength, d=2):
    q = [0, 4 * strength]
    z = []
    for i, w in enumerate(sentence):
        k = [0, 0.3 if i == pointer else thing.get(w, 0)]
        z.append(sum(a * b for a, b in zip(q, k)) / sqrt(d))
    return shares(z)

for strength in (0, 1, 3):
    p = attention(strength)
    print(strength, " ".join(f"{w}:{v:.3f}" for w, v in zip(sentence, p)))
>>> uscita
0 the:0.125 cat:0.125 saw:0.125 an:0.125 apple:0.125 and:0.125 ate:0.125 it:0.125
1 the:0.038 cat:0.068 saw:0.038 an:0.038 apple:0.650 and:0.038 ate:0.038 it:0.090
3 the:0.000 cat:0.001 saw:0.000 an:0.000 apple:0.995 and:0.000 ate:0.000 it:0.003
```

Three strengths of the same query: indifference, preference, almost a clear-cut choice. The form of the calculation is always the same.

## Common mistakes {#errori}

::: errore Attention weights read as an explanation
A high weight says where the information came from in **that** head. How much that information decided the final answer is another question, because afterwards there are other heads, other layers and the shortcuts.
:::

::: errore Omitted causal mask
Without the mask training looks like a miracle: the loss collapses in a few minutes. The network copies the next word, which is before its eyes. When it then has to write on its own that word is missing, and the result is disastrous.
:::

::: errore Softmax applied to the columns
The shares must add up to one along the row of whoever **asks**. If we normalise along the columns, a place in great demand divides its voice among everyone, and whoever asks may end up with any total.
:::

## Exercises {#esercizi}

::: esercizio Weights from three scores [base]
The comparisons of a query with three keys, already divided by $\sqrt d$, are $\ln6$, $\ln3$ and $0$. Find the shares and the result if the values are $5$, $10$, $20$.
>>> soluzione
**The shares.** $6$, $3$, $1$ out of $10$: $0.6$; $0.3$; $0.1$.
---
**The result.** $3+3+2=8$.
:::

::: esercizio Dimensions of the attention matrices [base]
A text has $12$ tokens with rows of $64$ numbers. Queries, keys and values are $16$ long. What sizes do $W_Q$, $Q$, $QK^{\mathsf T}$ and the result have? How many weights do the three matrices have?
>>> soluzione
**The sizes.** $64\times16$; $12\times16$; $12\times12$; $12\times16$.
---
**The weights.** $3\cdot64\cdot16=3072$, with no trace of the length of the text: the same head reads twelve tokens or twelve thousand.
:::

::: esercizio Attention to the previous position [medio]
You want a head that gives almost all its attention to the previous place, whatever the word. What must queries and keys contain? Why are the marks of the place enough?
>>> soluzione
**The keys** report the mark of their own place, $k_j=P_j$. **The queries** the mark of the place before, multiplied by a strength: $q_i=cP_{i-1}$.
---
**Why it works.** $P_{i-1}\cdot P_j$ is largest for $j=i-1$, because with wave marks it depends only on the distance and is largest at distance zero.
---
**It can be learned**: going from $P_i$ to $P_{i-1}$ is a rotation, that is a fixed matrix, which $W_Q$ can contain.
:::

::: esercizio Memory of a recurrent network and attention [medio]
A network that reads in a row summarises everything in a memory of $512$ numbers. A text has $2000$ tokens with rows of $512$ numbers. How many times must it compress? With attention, what stays available, and at what price in comparisons?
>>> soluzione
**The compression.** From $2000\cdot512$ numbers to $512$: two thousand times.
---
**With attention** all the rows remain, and every place draws from those it needs.
---
**The price.** $2000^2=4$ million comparisons, about half with the mask: $\tfrac{2000\cdot2001}2\approx 2$ million.
:::

::: esercizio Attention and kernel regression [avanzato]
You have $n$ examples $(x_j,y_j)$ and a new point $x$. Take $x$ as query, the $x_j$ as keys, the $y_j$ as values, and $-\tfrac{(x-x_j)^2}{2h^2}$ as comparison in place of the product. What does attention compute? What role does $h$ play? What changes when queries and keys are learned?
>>> soluzione
**The calculation.** $\sum_j\tfrac{e^{-(x-x_j)^2/2h^2}}{\sum_le^{-(x-x_l)^2/2h^2}}\,y_j$: a mean of the $y_j$, weighted by a bell around $x$.
---
**The role of $h$.** With small $h$ only the nearest example counts, with large $h$ all of them equally: it is the inverse of the strength of the queries.
---
**By learning** queries and keys we learn **what near means**: two places may be near because one word refers to the other, even if the words are very different.
:::

## Did you get it? {#domande}

::: domanda Sum of the attention weights
A word finds no key that matches its query: all the comparisons are very negative and almost equal. What does it receive?
( ) Zero: nobody answers. | The shares always add up to one, even among bad answers.
( ) The value of the nearest word in the text. | Distance counts only if it is written in the queries and keys.
(x) About the mean of all the values. | What counts is the differences between the comparisons, and here they are almost zero.
:::

::: domanda Parameters and memory with a doubled text
A text goes from $500$ to $1000$ tokens. What happens to the weights to learn and to the comparisons to do?
( ) The weights quadruple, the comparisons stay the same. | It is the opposite.
(x) The weights stay the same, the comparisons quadruple. | The matrices transform one row at a time; the pairs grow with the square.
( ) Both double. | The matrices ignore the length of the text, and the comparisons are pairs.
:::

::: domanda Function of the causal mask
In a model that writes, every place can look only at itself and those before it. Why?
( ) To save half the calculations. | It is a secondary advantage.
( ) Because the following words are less important. | To understand a sentence they are very useful, and those who classify texts use them.
(x) Because it must learn to predict what comes next. | Seeing the answer it would learn only to copy it.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- Every place has a query, a key and a value, obtained from its row with three learned matrices.
- The comparisons between queries and keys become shares through softmax, and the shares weigh the values.
- Dividing by $\sqrt d$ keeps the comparisons in a range where learning is possible.
- Any two words are one step apart; in exchange the comparisons grow with the square of the text.
:::

**Before this lesson**: [Tokens and word vectors](unit:transformer-1); [Multiclass classification](unit:classificazione-4).

**After this lesson**: [Block architecture](unit:transformer-3).

**Further reading**: A. Vaswani and others, “Attention Is All You Need”, 2017; D. Bahdanau, K. Cho, Y. Bengio, “Neural Machine Translation by Jointly Learning to Align and Translate”, 2014.

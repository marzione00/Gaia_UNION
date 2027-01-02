---
unit: transformer-1
titolo: Tokens and word vectors
sottotitolo: Pieces of words, rows of a table, and a mark for every place
volume: Cogitastra, galaxy of data and AI
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Words missing from the vocabulary
A network works with numbers. To make it read a text we can give every word a number: “house” is $1$, “cat” is $2$. Then “kittenish” arrives, which is missing from the dictionary. And even if it were there, why should $2$ resemble $3$ more than $4817$?
:::

These are two problems. The first: with which **bricks** to write any text, including names, mistakes and new words. The second: how to represent a brick so that close meanings give close numbers.

## The idea in words {#idea}

::: idea The lazy typesetter
A typesetter composes texts one letter at a time. After a few days they notice that “t” and “h” are almost always needed together, and have a block cast for “th”. Then one for “the”, then one for “ing”. Each time they choose the pair that comes up most often. After a few hundred blocks they compose the common words with a single gesture, and the rare ones still in pieces: none is impossible.
:::

The blocks are the **tokens**. Every token has a card with a few hundred numbers, and the network learns on its own what to write there.

The analogy has two limits.

- The typesetter can read. The merges are chosen by counting, and the resulting tokens are neither syllables nor roots: at times they cut a word at absurd points.
- A block always weighs the same. The number of tokens varies a lot from one language to another: those who write in a language scarce in the starting texts spend more tokens to say the same thing.

## The guided experiment {#esperimento}

::: previsione Successive pair merges
The merges are learned on the text of twenty-four lessons of this site, about fifteen thousand words. We start from the letters: in a new text more than five tokens per word are needed, counting the sign that closes it. After the first $60$ merges, how many are needed?
( ) Almost five: sixty pairs are few compared with thousands of words.
(x) A little more than three.
( ) About two and a half.
( ) One: every word becomes a token.
>>> esito
We fall from 5.2 to 3.1 tokens per word. The first pairs are worth far more than the others: the most frequent occurs more than three thousand times, the sixtieth fewer than two hundred. To reach 2.1 it takes $400$ merges.
:::

::: laboratorio attenzione
{"vista":"pezzi","fusioni":0}
---
Write a common word and an invented one, then increase the merges. Which of the two becomes a single token?
:::

With $400$ merges “median” is a single token, because it is repeated often in those lessons. “Zebra”, which is never there, stays in several tokens: it can be written all the same.

## The formalism {#formalismo}

**The merges.** We start from the text written in letters, with a sign closing every word. We count the pairs of neighbours, merge the most frequent into a new token, and start again, for a number of rounds decided in advance. The **vocabulary** is made of the letters and the merges. A new word is cut by repeating the same merges in the same order.

::: lettura The input of the network
{"w":424,"h":208,"items":[{"t":"rect","p":[26,24,68,32],"c":"muted","r":6,"vuoto":true},{"t":"text","p":[60,46],"s":"re","size":16,"c":"muted"},{"t":"text","p":[60,16],"s":"1","size":13.5,"c":"muted"},{"t":"rect","p":[100,24,68,32],"c":"force","r":6,"vuoto":true,"parte":"e"},{"t":"text","p":[134,46],"s":"sam","size":16,"c":"force","parte":"e"},{"t":"text","p":[134,16],"s":"2","size":13.5,"c":"force2","parte":"p"},{"t":"rect","p":[174,24,68,32],"c":"muted","r":6,"vuoto":true},{"t":"text","p":[208,46],"s":"pling_","size":16,"c":"muted"},{"t":"text","p":[208,16],"s":"3","size":13.5,"c":"muted"},{"t":"arrow","p":[134,58,134,84],"c":"force","w":2.2,"parte":"e"},{"t":"rect","p":[62,88,23,30],"c":"force","r":2,"vuoto":true,"parte":"e"},{"t":"rect","p":[66,99.3,15,14.7],"c":"force","r":1,"parte":"e"},{"t":"rect","p":[86,88,23,30],"c":"force","r":2,"vuoto":true,"parte":"e"},{"t":"rect","p":[90,109.8,15,4.2],"c":"force","r":1,"parte":"e"},{"t":"rect","p":[110,88,23,30],"c":"force","r":2,"vuoto":true,"parte":"e"},{"t":"rect","p":[114,95.1,15,18.900000000000002],"c":"force","r":1,"parte":"e"},{"t":"rect","p":[134,88,23,30],"c":"force","r":2,"vuoto":true,"parte":"e"},{"t":"rect","p":[138,105.6,15,8.4],"c":"force","r":1,"parte":"e"},{"t":"rect","p":[158,88,23,30],"c":"force","r":2,"vuoto":true,"parte":"e"},{"t":"rect","p":[162,101.4,15,12.6],"c":"force","r":1,"parte":"e"},{"t":"rect","p":[182,88,23,30],"c":"force","r":2,"vuoto":true,"parte":"e"},{"t":"rect","p":[186,111.9,15,2.1],"c":"force","r":1,"parte":"e"},{"t":"text","p":[134,142],"s":"+","size":20,"c":"ax"},{"t":"rect","p":[62,152,23,30],"c":"force2","r":2,"vuoto":true,"parte":"p"},{"t":"rect","p":[66,171.7,15,6.3],"c":"force2","r":1,"parte":"p"},{"t":"rect","p":[86,152,23,30],"c":"force2","r":2,"vuoto":true,"parte":"p"},{"t":"rect","p":[90,161.2,15,16.8],"c":"force2","r":1,"parte":"p"},{"t":"rect","p":[110,152,23,30],"c":"force2","r":2,"vuoto":true,"parte":"p"},{"t":"rect","p":[114,167.5,15,10.5],"c":"force2","r":1,"parte":"p"},{"t":"rect","p":[134,152,23,30],"c":"force2","r":2,"vuoto":true,"parte":"p"},{"t":"rect","p":[138,165.4,15,12.6],"c":"force2","r":1,"parte":"p"},{"t":"rect","p":[158,152,23,30],"c":"force2","r":2,"vuoto":true,"parte":"p"},{"t":"rect","p":[162,173.8,15,4.2],"c":"force2","r":1,"parte":"p"},{"t":"rect","p":[182,152,23,30],"c":"force2","r":2,"vuoto":true,"parte":"p"},{"t":"rect","p":[186,159.1,15,18.900000000000002],"c":"force2","r":1,"parte":"p"},{"t":"arrow","p":[212,135,252,135],"c":"ax","w":2.4},{"t":"rect","p":[260,120,23,30],"c":"accent","r":2,"vuoto":true,"parte":"s"},{"t":"rect","p":[264,135.5,15,10.5],"c":"accent","r":1,"parte":"s"},{"t":"rect","p":[284,120,23,30],"c":"accent","r":2,"vuoto":true,"parte":"s"},{"t":"rect","p":[288,135.5,15,10.5],"c":"accent","r":1,"parte":"s"},{"t":"rect","p":[308,120,23,30],"c":"accent","r":2,"vuoto":true,"parte":"s"},{"t":"rect","p":[312,131.3,15,14.7],"c":"accent","r":1,"parte":"s"},{"t":"rect","p":[332,120,23,30],"c":"accent","r":2,"vuoto":true,"parte":"s"},{"t":"rect","p":[336,135.5,15,10.5],"c":"accent","r":1,"parte":"s"},{"t":"rect","p":[356,120,23,30],"c":"accent","r":2,"vuoto":true,"parte":"s"},{"t":"rect","p":[360,137.6,15,8.4],"c":"accent","r":1,"parte":"s"},{"t":"rect","p":[380,120,23,30],"c":"accent","r":2,"vuoto":true,"parte":"s"},{"t":"rect","p":[384,135.5,15,10.5],"c":"accent","r":1,"parte":"s"},{"t":"text","p":[332,106],"s":"input of the network","size":15,"c":"accent","parte":"s"},{"t":"text","p":[230,84],"s":"row of the piece","size":15,"c":"force","a":"start","parte":"e"},{"t":"text","p":[230,196],"s":"mark of the place","size":15,"c":"force2","a":"start","parte":"p"}]}
---
Every token $t$ picks its row from a table $E$ with $V$ rows and $d$ columns. The place $i$ adds its mark.

$$\parte{s}{x_i}=\parte{e}{E_{t_i}}+\parte{p}{P_i}$$

[e] row of the token : $d$ numbers learned together with the rest of the network, the same wherever the token appears
[p] mark of the place : without it “the dog bites the man” and “the man bites the dog” would be the same heap of tokens
[s] input : one row per place; a text of $n$ tokens becomes an $n\times d$ table
:::

Picking a row is equivalent to multiplying $E$ by a vector with a single $1$: the table is an ordinary dense layer without an activation, and its weights receive the gradient like all the others.

**Close in meaning.** The rows are learned while the network tries to guess words. Two tokens that appear in similar contexts receive similar corrections and end up close. Closeness is measured by the angle:

$$\cos(u,v)=\frac{u\cdot v}{\lVert u\rVert\,\lVert v\rVert}.$$

It is $1$ if the rows have the same direction, $0$ if they are perpendicular.

**The mark of the place.** It can be another table to learn, with one row per place. Or a fixed formula, made of longer and longer waves:

$$P_{i,2k}=\sin\frac{i}{10000^{2k/d}},\qquad P_{i,2k+1}=\cos\frac{i}{10000^{2k/d}}.$$

The first columns oscillate quickly and tell neighbouring places apart, the last vary slowly and say which part of the text we are in: like the hands of a clock.

::: legge Distributional hypothesis
The meaning of a word can largely be recovered from the words around it. It is the **distributional hypothesis**, on which all tables learned from texts rest.
:::

::: approfondimento Origin of byte-pair encoding
Successive merges were born in $1994$ for something else entirely: Philip Gage proposed them to **compress** files, replacing the most frequent pair of bytes with a free byte. In $2015$ Rico Sennrich, Barry Haddow and Alexandra Birch used them to translate rare words. The idea of meaning from company belongs to linguists: John Firth stated it in $1957$ in a famous line. In $2013$ Tomas Mikolov and colleagues learned tables from billions of words, and saw that some differences between rows repeat: from “Paris” to “France” we go in almost the same direction as from “Rome” to “Italy”.
:::

## The proofs {#dimostrazione}

**Picking a row is a product.** Let $u_t$ be the row vector with $1$ at place $t$ and zero elsewhere. Then $(u_tE)_j=\sum_s(u_t)_sE_{sj}=E_{tj}$. The gradient of the loss with respect to $E$ is null in all the rows of tokens absent from the batch: a rare token is corrected rarely, and its row stays close to the chance it started from. $\square$

**The waves and the distances.** For a pair of columns with frequency $\omega$ the mark of place $i$ is $(\sin\omega i,\cos\omega i)$. From the addition formulas

$$\begin{pmatrix}\sin\omega(i+h)\\\cos\omega(i+h)\end{pmatrix}=\begin{pmatrix}\cos\omega h&\sin\omega h\\-\sin\omega h&\cos\omega h\end{pmatrix}\begin{pmatrix}\sin\omega i\\\cos\omega i\end{pmatrix}.$$

Moving by $h$ places is a rotation, always the same whatever $i$ is: with a single matrix the network can learn “look $h$ places back”. Moreover $P_i\cdot P_{i+h}=\sum_\omega\cos\omega h$ depends only on the distance. $\square$

**Every merge shortens the text.** If the chosen pair occurs $q$ times without overlapping, the text loses exactly $q$ tokens and the vocabulary gains one. The frequencies of the chosen pairs never grow: a new pair contains the token just born, and occurs at most as many times as it does. $\square$

## Worked examples {#esempi}

::: esempio Execution of three merges
The text contains “oro” five times, “ora” three, “orso” two. The sign _ closes every word. Find the first three merges.

**The first.** The pair o+r occurs $5+3+2=10$ times: it is the most frequent, and “or” is born.

**The second.** Now the words are or·o·_, or·a·_, or·s·o·_. The pair o+_ occurs $5+2=7$ times: “o_” is born.

**The third.** or+o_ occurs $5$ times: “oro_” is born, one token for the whole word.

**The reading.** In all we go from $42$ tokens to $42-10-7-5=20$.
:::

::: esempio Cosine similarity between vectors
Three tokens have rows $u=(2,1,0)$, $v=(4,2,0.5)$, $w=(-1,2,3)$. Which are more alike?

**The angles.** $\cos(u,v)=\tfrac{10}{\sqrt5\,\sqrt{20.25}}\approx 0.994$. $\cos(u,w)=\tfrac{0}{\sqrt5\,\sqrt{14}}=0$.

**The reading.** $u$ and $v$ have almost the same direction and different lengths. The length often depends on how frequent a token is, the direction on its use.
:::

::: esempio Parameters of the embedding table
A model has $50\,257$ tokens and rows of $768$ numbers. How many weights sit in the table? How many in that of the places, if the text can reach $1024$ tokens?

**The table of tokens.** $50\,257\cdot768=38\,597\,376$.

**That of the places.** $1024\cdot768=786\,432$.

**The reading.** These are the sizes of the smallest GPT-2 model, from $2019$. Almost a third of its $124$ million weights serves to give the tokens a face.
:::

```python The merges, actually counted
from collections import Counter

text = ("the house of the baker and the house of the weaver are other houses "
         "the weaver bakes there and the baker weaves there")
words = Counter(text.split())
tokens = {p: [*p, "_"] for p in words}

def merge(v, a, b):
    o, k = [], 0
    while k < len(v):
        if v[k:k + 2] == [a, b]:
            o.append(a + b)
            k += 2
        else:
            o.append(v[k])
            k += 1
    return o

for round in range(8):
    count = Counter()
    for p, n in words.items():
        for a, b in zip(tokens[p], tokens[p][1:]):
            count[a, b] += n
    (a, b), q = max(count.items(), key=lambda x: (x[1], x[0]))
    tokens = {p: merge(v, a, b) for p, v in tokens.items()}
    total = sum(n * len(tokens[p]) for p, n in words.items())
    print(f"{a}+{b}", q, total)
print(tokens["there"], tokens["other"])
>>> uscita
e+_ 11 107
t+h 9 98
e+r 7 91
th+e_ 6 85
er+_ 5 80
w+e 3 77
we+a 3 74
wea+v 3 71
['th', 'er', 'e_'] ['o', 'th', 'er_']
```

At every round the program writes the pair, how often it occurs and how many tokens remain in the whole text. The last line shows how two words are cut.

## Common mistakes {#errori}

::: errore Letters not visible to the model
If “letter” is a single token, the network receives row number $8213$, and nobody has told it that it contains two t's. That is why a model that writes well may miscount the letters of a word.
:::

::: errore Omitted positional encoding
The sum of the rows of a set of tokens is the same in any order. A model that compares only the tokens, without a mark for the place, treats a sentence as a bag of words.
:::

::: errore Biases contained in the vectors
The rows reflect the texts, prejudices included: if in the texts “nurse” is almost always a woman and “surgeon” a man, the rows record it, and whoever uses them to choose between two candidates repeats it.
:::

## Exercises {#esercizi}

::: esercizio Counting of pairs [base]
The text contains “rana” four times and “tana” six. How many times does each pair of letters occur, counting the end sign? Which merges are possible in the first round?
>>> soluzione
**The pairs.** r+a: $4$; t+a: $6$; a+n: $10$; n+a: $10$; a+_: $10$.
---
**The choice.** Three pairs are tied with $10$: we need a fixed rule, for example alphabetical order, always the same for learning and for cutting.
:::

::: esercizio Dimensions of the embedding table [base]
A vocabulary of $8000$ tokens has rows of $256$ numbers. How many weights does the table have? Into what table does a text of $500$ tokens turn?
>>> soluzione
**The weights.** $8000\cdot256=2\,048\,000$.
---
**The text** becomes a $500\times256$ table. If a token appears ten times, ten rows start out equal and the mark of the place tells them apart.
:::

::: esercizio Vocabulary size and text length [medio]
A model can read $2000$ tokens at a time. With a small vocabulary it takes $2.5$ tokens per word, with a large one $1.25$. How many words does it see in the two cases? What do we pay with the large one?
>>> soluzione
**The words.** $\tfrac{2000}{2.5}=800$ and $\tfrac{2000}{1.25}=1600$.
---
**The price.** A larger table at the input and at the output, and many rare tokens, with rows corrected few times. Beyond a certain point rare words get worse.
:::

::: esercizio Analogy between word vectors [medio]
In a table with two columns Rome is $(3,1)$, Italy $(4,4)$, Paris $(6,2)$. Where do you expect France, if the step from capital to country is the same? Which of these rows would you choose by the angle: $(7,5)$, $(8,1)$, $(2,6)$? What can go wrong?
>>> soluzione
**The prediction.** $(6,2)+(4,4)-(3,1)=(7,5)$.
---
**The choice.** $(7,5)$ has cosine $1$; the others $\tfrac{61}{\sqrt{74}\sqrt{65}}\approx 0.88$ and $\tfrac{44}{\sqrt{74}\sqrt{40}}\approx 0.81$.
---
**The risks.** In real tables the difference is only approximate, and the nearest row is often the starting one: usually it is excluded from the comparison, and the result looks better than it is.
:::

::: esercizio Dot product of positional encodings [avanzato]
With $d=4$ and two frequencies $\omega_1=1$, $\omega_2=0.1$, calculate $P_i\cdot P_{i+h}$ for $h=0,1,3$. Does it depend on $i$? With $\omega_1$ alone, which distances would be confused?
>>> soluzione
**The formula.** $\cos h+\cos0.1h$, without $i$.
---
**The values.** $h=0$: $2$. $h=1$: $0.540+0.995=1.535$. $h=3$: $-0.990+0.955\approx -0.035$.
---
**With $\omega_1$ alone** the period is $2\pi\approx 6.28$: two places at distance $44$ are almost indistinguishable, because $44\approx 7\cdot2\pi$. The second wave, ten times longer, separates them.
:::

## Did you get it? {#domande}

::: domanda Representation of a new surname
A model meets a surname that was not in its texts. What happens?
( ) It skips it. | No known character is lost: the word is written with shorter tokens.
( ) It creates a new row in the table. | The table is fixed after training.
(x) It cuts it into smaller tokens, down to single letters if necessary. | The letters are in the vocabulary, so any word can be written.
:::

::: domanda Function of the positional encoding
What would a model lose if we removed the mark of the place?
( ) The meaning of the words. | That is in the row of the token.
(x) The order of the words. | The same rows in another order would be the same set.
( ) The length of the text. | We can still count how many rows arrive.
:::

::: domanda Nearly equal vectors
After training the rows of “Monday” and “Tuesday” are almost equal. Why?
( ) Because they are spelled in a similar way. | The network sees two row numbers; the spelling stays outside.
( ) Because somebody placed them close by hand. | The rows start at random and are corrected on their own by the texts.
(x) Because they appear in the same sentences, and receive the same corrections. | Similar contexts give similar gradients.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- A text is cut into tokens: common words whole, rare words in fragments, none impossible.
- Every token has a row of numbers, learned; similar uses give close rows.
- To the token we add the mark of its place, otherwise the order is lost.
- The network sees row numbers: letters and prejudices reach it only through the texts.
:::

**Before this lesson**: [The artificial neuron and universal approximation](unit:gradiente-e-retropropagazione-1); [Lossless coding](unit:entropia-e-informazione-3).

**After this lesson**: [The attention mechanism](unit:transformer-2).

**Further reading**: R. Sennrich, B. Haddow, A. Birch, “Neural Machine Translation of Rare Words with Subword Units”, 2015; T. Mikolov and others, “Efficient Estimation of Word Representations in Vector Space”, 2013; D. Jurafsky, J. Martin, *Speech and Language Processing*, chapters 2 and 6.

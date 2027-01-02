---
unit: transformer-3
titolo: Block architecture
sottotitolo: Several heads, a dense layer, two shortcuts, and then again
volume: Cogitastra, galaxy of data and AI
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Prediction by repetition of a pattern
$7\;2\;5\;9\;1\;7\;2$ … Which number comes next? Almost everyone answers $5$. Yet nobody gave you a rule: you noticed that $7\,2$ had already gone by, and you picked up what came after it. Can a single attention head do the same reasoning?
:::

The reasoning has two steps: **finding** the earlier $2$, and **reading** who followed it. The second step needs the result of the first. It is the reason why attention is repeated, one layer on top of another.

## The idea in words {#idea}

::: idea The file that goes from desk to desk
Every word of the text has a file. At every desk two clerks open it. The first consults the files **of the others** and adds a note: “before you there is an adjective”. The second reads only **this** file, new notes included, and draws a conclusion: “then you are a noun”. Nobody erases: everyone adds. After twelve desks the file of a two-letter word tells half a page of context.
:::

The first clerk is attention, the second is a dense layer, the file that nobody erases is the shortcut.

The analogy has two limits.

- The file has a fixed size, a few hundred or thousand numbers. The notes overlap, and the network learns to write them so that they can still be told apart.
- The clerks have written duties. In a trained network finding out what a head does is research work, and often one head does more than one thing.

## The guided experiment {#esperimento}

::: previsione Generalisation to new patterns
The laboratory's network has two layers of attention only and $9600$ weights. It was trained on random sequences of ten symbols, in which a piece repeats. We show it a new pattern of seven symbols, all different, which then starts again. On the second pass, how often does it guess the next symbol?
( ) One time in ten: the pattern is random.
( ) About half the time.
(x) Always.
( ) Only from the third pass.
>>> esito
On two hundred patterns for every length from five to ten, on the second pass it guesses **every** symbol. During the first pass it almost always bets that the pattern is about to start again, and it is right only at the last symbol.
:::

::: laboratorio attenzione
{"vista":"motivo","lungo":7,"posto":10,"strato":1}
---
With the first layer look at the diagonal: every place watches the one before. Move to the second: where does the lit square fall, compared with the previous time of the same symbol?
:::

In the second layer a place containing $2$ looks at the place **right after** the previous $2$. Nobody programmed it: it is the solution that training found.

## The formalism {#formalismo}

**Several heads.** A single head asks one kind of question. We put $h$ of them in parallel, each with keys and values of length $\tfrac dh$; the results are placed side by side and a matrix $W_O$ mixes them:

$$\text{Heads}(X)=\big[Y^{(1)}\;\cdots\;Y^{(h)}\big]\,W_O.$$

The overall work is that of one large head, the questions are $h$.

::: lettura The block
{"w":424,"h":176,"items":[{"t":"arrow","p":[14,112,46,112],"c":"force2","w":2.4,"parte":"i"},{"t":"rect","p":[68,88,102,48],"c":"force","r":6,"vuoto":true,"parte":"a"},{"t":"text","p":[119,117],"s":"attention","size":15,"c":"force","parte":"a"},{"t":"arrow","p":[46,112,66,112],"c":"force2","w":2.4,"parte":"i"},{"t":"arrow","p":[172,112,188,112],"c":"force","w":2.4,"parte":"a"},{"t":"circle","p":[200,112,11],"c":"accent","vuoto":true,"w":2.2},{"t":"text","p":[200,118],"s":"+","size":18,"c":"accent"},{"t":"poly","pts":[[54,112],[54,60],[200,60],[200,94]],"c":"force2","w":2.4,"parte":"i"},{"t":"arrow","p":[200,80,200,100],"c":"force2","w":2.4,"parte":"i"},{"t":"rect","p":[234,88,102,48],"c":"force3","r":6,"vuoto":true,"parte":"d"},{"t":"text","p":[285,117],"s":"dense layer","size":15,"c":"force3","parte":"d"},{"t":"arrow","p":[212,112,232,112],"c":"force2","w":2.4,"parte":"i"},{"t":"arrow","p":[338,112,354,112],"c":"force3","w":2.4,"parte":"d"},{"t":"circle","p":[366,112,11],"c":"accent","vuoto":true,"w":2.2},{"t":"text","p":[366,118],"s":"+","size":18,"c":"accent"},{"t":"poly","pts":[[220,112],[220,60],[366,60],[366,94]],"c":"force2","w":2.4,"parte":"i"},{"t":"arrow","p":[366,80,366,100],"c":"force2","w":2.4,"parte":"i"},{"t":"arrow","p":[378,112,412,112],"c":"force2","w":2.4,"parte":"i"},{"t":"text","p":[210,40],"s":"the shortcuts carry forward the row of every place","size":14.5,"c":"force2","parte":"i"},{"t":"text","p":[119,162],"s":"between places","size":14.5,"c":"force","parte":"a"},{"t":"text","p":[285,162],"s":"inside each place","size":14.5,"c":"force3","parte":"d"}]}
---
$N$ is layer normalisation, $F$ a dense layer that works on one place at a time.

$$H=\parte{i}{X}+\parte{a}{\text{Heads}\big(N(X)\big)},\qquad X'=\parte{i}{H}+\parte{d}{F\big(N(H)\big)}$$

[i] shortcut : the row of every place passes intact, and every part adds a correction
[a] attention : the only moment when the places exchange news
[d] dense layer : works on one place at a time, and usually widens the row to $4d$ before closing it again
:::

The dense layer has two tables with an activation in between, the same at every place:

$$F(x)=W_2\,\varphi(W_1x+b_1)+b_2.$$

**The whole network.** Tokens and places give the first $n\times d$ table. Then $L$ blocks equal in shape and different in weights. At the end a matrix turns every row into $V$ scores, one per token of the vocabulary, and softmax makes them the shares of the next token.

**The weights of a block**, thresholds included:

| part | weights | with $d=768$ |
|---|---|---|
| heads and $W_O$ | $4d(d+1)$ | $2\,362\,368$ |
| dense layer | $8d^2+5d$ | $4\,722\,432$ |
| normalisations | $4d$ | $3072$ |

The number of heads does not change the count. Two thirds of the weights sit in the dense layers: there a large network keeps much of what it has learned about the world.

::: legge Limitation of a single layer
In a single attention layer, the attention that place $i$ gives to place $j$ depends on the token and the place of $i$ and of $j$. Which token sits **before** $j$ cannot matter. To pick up a pattern at least two layers are needed.
:::

**How two layers do it.** The first writes in the file of every place: “before me there was symbol $s$”. The second, from the place that contains $s$, asks: “who wrote that before them there was $s$?”. The right place answers, and delivers its own symbol.

**Two uses of the same block.** With the mask the network predicts the next token and can write. Without the mask every place sees the whole sentence: that is good for understanding, classifying, searching. For translation the two are joined: one reads, the other writes and consults the first with an attention in which queries and keys come from different texts.

::: approfondimento In-context learning
The two-layer mechanism was recognised in $2022$ by Catherine Olsson and colleagues in many networks trained on real texts. It appears suddenly, in a short stretch of training, and at the same moment the network becomes able to exploit the examples written in the request: we give it three words with their translation, and it translates the fourth, without a single weight changing. Theory says that two layers are enough to pick up a pattern. How much of what large networks do is explained this way is still an open question.
:::

## The proofs {#dimostrazione}

**The limit of one layer.** At the input the row of place $j$ is $E_{t_j}+P_j$: it depends only on its token and its place. The comparison $q_i\cdot k_j$ is a function of rows $i$ and $j$. Take two texts that end with the same token $s$ and differ only in the order of two earlier tokens: $\dots s\,a\dots$ and $\dots$ elsewhere $a\dots$. The shares given to the two places containing $a$ depend on $a$, on $s$ and on the places, and ignore whether $s$ sits next to $a$. $\square$

**The construction with two layers.** We use rows divided into two halves: the first contains the symbol, the second is empty. First layer: query “place $i-1$”, key “place $j$”, value “my symbol”, written in the second half. Now row $j$ contains $(t_j,t_{j-1})$. Second layer: query the first half of its own row, key the **second** half of the others, value the first half. Place $i$ finds the $j$ with $t_{j-1}=t_i$ and receives $t_j$, that is the symbol that had come next. With strong enough queries the shares concentrate as much as we like. $\square$

**Heads share the work.** Every head has three matrices $d\times\tfrac dh$, with $\tfrac dh$ thresholds each: in all $h\cdot3\cdot\big(\tfrac{d^2}h+\tfrac dh\big)=3d^2+3d$. With $W_O$, which has $d^2+d$ weights, we reach $4d(d+1)$, without $h$. $\square$

## Worked examples {#esempi}

::: esempio Parameters of GPT-2
The smallest GPT-2 has $12$ blocks with $d=768$, a vocabulary of $50\,257$ tokens and texts up to $1024$. How many weights does it have? The output reuses the table of tokens.

**The blocks.** $12\cdot7\,087\,872=85\,054\,464$.

**The tables.** $38\,597\,376$ for the tokens and $786\,432$ for the places.

**In all**, with a last normalisation of $1536$: $124\,439\,808$.

**The reading.** It is the number declared by the authors, $124$ million. A model can be weighed with pen and paper.
:::

::: esempio Two-layer induction mechanism
Follow the two layers on the sequence A B C A. What does the file of every place contain after the first layer? What does the last place find in the second?

**After the first**: A with nothing before; B after A; C after B; A after C.

**In the second** the last place contains A and asks “who comes after A?”. The second place answers, and delivers B.

**The reading.** If A had appeared twice with different continuations, there would be two answers, and the output would be a middle way: it is what we ask of a model that writes.
:::

::: esempio Dimension of the heads
A network has $d=512$ and $8$ heads. How long is every key? With a text of $100$ tokens, how many comparisons does one layer do?

**The length.** $\tfrac{512}8=64$.

**The comparisons.** $8\cdot100^2=80\,000$, each with $64$ products: the same $5.12$ million products as a single head $512$ long.

**The reading.** For the same expense, one head can follow the verbs, one the pronouns, one the previous place.
:::

```python Two layers written by hand
from math import exp

symbols = "ABCDE^"
def onehot(k, n):
    return [float(i == k) for i in range(n)]

def head(Q, K, V, strength=12):
    out = []
    for i, q in enumerate(Q):
        z = [strength * sum(a * b for a, b in zip(q, K[j])) for j in range(i + 1)]
        e = [exp(v - max(z)) for v in z]
        out.append([sum(p * V[j][c] for j, p in enumerate(e)) / sum(e) for c in range(len(V[0]))])
    return out

def carry_on(text):
    text = "^" + text  # a start sign
    n = len(text)
    tokens = [onehot(symbols.index(s), 6) for s in text]
    places = [onehot(i, n) for i in range(n)]
    before = [[0.0] * n] + places[:-1]
    notes = head(before, places, tokens)
    return head(tokens, notes, tokens)[-1]

for text in ("ABCDA", "ABCDAB", "EDCBAEDC", "ABACA"):
    p = carry_on(text)
    print(text, " ".join(f"{s}:{v:.2f}" for s, v in zip(symbols, p)))
>>> uscita
ABCDA A:0.00 B:1.00 C:0.00 D:0.00 E:0.00 ^:0.00
ABCDAB A:0.00 B:0.00 C:1.00 D:0.00 E:0.00 ^:0.00
EDCBAEDC A:0.00 B:1.00 C:0.00 D:0.00 E:0.00 ^:0.00
ABACA A:0.00 B:0.50 C:0.50 D:0.00 E:0.00 ^:0.00
```

The sign ^ opens every text, so that the first symbol too has something before it. The first layer writes the notes, the second consults them. In the last text A was followed once by B and once by C, and the answer splits in half.

## Common mistakes {#errori}

::: errore Number of heads and number of weights
For the same $d$ the number of weights is the same with one head or with sixteen. What changes is how long each key is, and heads that are too short distinguish badly.
:::

::: errore Neglected dense layers
Attention gave the family its name, and it only takes means of values. The transformations inside each place, and most of the weights, sit in the dense layers.
:::

::: errore Function of a head inferred from pictures
“This is the pronoun head” is a hypothesis. We test it by switching the head off, and looking for the cases in which it does something else. Many heads can be switched off one at a time without visible damage.
:::

## Exercises {#esercizi}

::: esercizio Parameters of a block [base]
A block has $d=512$ and a middle layer $2048$ wide. How many weights does each part have, thresholds included? And in all?
>>> soluzione
**The heads.** $4\cdot512\cdot513=1\,050\,624$.
---
**The dense layer.** $2\cdot512\cdot2048+2048+512=2\,099\,712$. **The normalisations.** $4\cdot512=2048$.
---
**In all** $3\,152\,384$.
:::

::: esercizio Prediction with the induction mechanism [base]
With the two-layer construction, what does the network predict after K M K P K? And after K M P?
>>> soluzione
**After K M K P K.** K was followed by M and by P: half and half.
---
**After K M P.** P appears for the first time: no key matches, and the shares spread over all of them. A trained network has learned a fallback bet.
:::

::: esercizio Share of weights of the vocabulary [medio]
A model has $V=32\,000$, $d=4096$ and $32$ blocks with a middle layer $4d$ wide. Estimate the weights of the blocks with $12d^2$ each and those of the table of tokens. What share does the table have? For what number of blocks would it weigh half the total?
>>> soluzione
**The blocks.** $12\cdot4096^2\approx 2.01\cdot10^8$ each; $32$ blocks: $6.44\cdot10^9$.
---
**The table.** $32\,000\cdot4096\approx 1.31\cdot10^8$: $2\%$ of the total.
---
**Half.** We would need $L\cdot12d^2=Vd$, that is $L=\tfrac{V}{12d}\approx 0.65$: at this width not even one block. In the small GPT-2 the ratio is $\tfrac{50\,257}{12\cdot768}\approx 5.5$ blocks.
:::

::: esercizio Key-value cache [medio]
A model with a mask writes one token at a time after a request of $n$ tokens. Why can the keys and values of the tokens already written be kept? How many comparisons does a head do to write $m$ tokens with and without this memory? Calculate with $n=1000$ and $m=500$.
>>> soluzione
**They can be kept** because with the mask the row of a place depends only on what comes before, and stays the same when the text grows.
---
**With the memory** every new token is compared with all the previous ones: about $nm+\tfrac{m^2}2=500\,000+125\,000=625\,000$, plus the $\tfrac{n^2}2$ of the request.
---
**Without** we redo half a table every time: $\sum\tfrac{(n+i)^2}2\approx \tfrac{1500^3-1000^3}6\approx 3.96\cdot10^8$. Six hundred times more.
:::

::: esercizio Rank collapse with attention alone [avanzato]
Remove from a network all the dense layers and the normalisations, and keep the shares of attention fixed. Show that the output is a linear function of the input, and write that of two layers as a sum of paths. Which term corresponds to the pattern mechanism?
>>> soluzione
**One layer.** $X'=X+\alpha XW_VW_O$: with $\alpha$ fixed it is linear in $X$.
---
**Two layers**, with $M_k=W_V^{(k)}W_O^{(k)}$: $X''=X+\alpha_1XM_1+\alpha_2XM_2+\alpha_2\alpha_1XM_1M_2$. Four paths: direct, only the first, only the second, both in a row.
---
**The pattern.** The delivered symbol travels along the path “only the second”, $\alpha_2XM_2$. The first layer enters elsewhere: it wrote the notes on which the **keys** depend, that is the table $\alpha_2$. The shares are the nonlinear part of the network, and that is where the two layers talk to each other.
:::

## Did you get it? {#domande}

::: domanda Exchange of information between positions
In a block, which part carries information from one word to another?
( ) The dense layer. | It works on one row at a time, with the same weights for all.
( ) Normalisation. | Mean and deviation are calculated inside the row of a single place.
(x) Attention. | It is the only one that combines rows of different places.
:::

::: domanda Need for two layers
Why are two layers needed to continue a pattern just seen?
(x) Because the second looks for a note written by the first. | The note says which symbol sat before every place.
( ) Because a single layer has too few weights. | With any number of weights a single layer ignores who sits next to whom.
( ) Because the pattern appears twice. | The number of appearances has nothing to do with the number of layers.
:::

::: domanda Effect of the residual connections
What would happen to a transformer of twelve blocks without shortcuts?
( ) Nothing: attention already looks everywhere. | It looks everywhere inside its own layer, and the gradient must cross them all.
( ) It would become a filter network. | Filters come from looking nearby with fixed weights, shortcuts have nothing to do with it.
(x) Every layer would rewrite everything, and the gradient would struggle to reach the first ones. | Both the accumulated notes and the direct way back would be lost.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- A block has two parts: attention between different places and a dense layer inside each place, both with their own shortcut.
- More heads ask more questions with the same weights.
- A layer uses the notes of the previous ones: with two we pick up a pattern just seen.
- A whole model is weighed with a few multiplications: about $12d^2$ per block, plus the table of tokens.
:::

**Before this lesson**: [The attention mechanism](unit:transformer-2); [Deep networks and gradient stability](unit:gradiente-e-retropropagazione-4).

**After this lesson**: [Generative language models](unit:transformer-4).

**Further reading**: A. Vaswani and others, “Attention Is All You Need”, 2017; A. Radford and others, “Language Models are Unsupervised Multitask Learners”, 2019; C. Olsson and others, “In-context Learning and Induction Heads”, 2022.

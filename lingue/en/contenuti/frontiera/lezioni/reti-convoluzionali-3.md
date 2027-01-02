---
unit: reti-convoluzionali-3
titolo: Convolutional architectures
sottotitolo: Seeing far by lining up short glances
volume: Cogitastra, galaxy of data and AI
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Receptive field of a filter
A filter of side three sees three squares by three. In a photo a face takes up hundreds. How can a network made of such short glances recognise a whole face, without using huge filters?
:::

The second layer looks at the map of the first. Every one of its squares already summarises three squares by three, so a window of three on that map sees five of the image. The third layer sees seven. The glance widens layer after layer, and if now and then we halve the map it widens much faster.

## The idea in words {#idea}

::: idea Reports up the chain
On a large building site every foreman checks three workers. Every engineer reads the reports of three foremen, every director those of three engineers. The director talks to only three people, yet their decisions depend on the work of twenty-seven. Nobody has looked at everything, and together they have seen everything.
:::

Halving the map means keeping one report in two: whoever is above covers twice the site with the same effort.

The analogy has two limits.

- The foremen divide the workers among themselves. Windows **overlap**: the workers in the middle appear in several reports, and that is why three layers see seven squares, fewer than twenty-seven.
- A report is written in words. A map carries a single kind of news, and to say different things we need many maps.

## The guided experiment {#esperimento}

::: previsione Receptive field of four layers
Four layers of $3\times3$ filters, one after another, see an area of $9\times9$ squares. If between one layer and the next the map is halved, how wide does the area seen by the last one become?
( ) $9$, as before: the filters are the same.
( ) About $18$, twice as much.
(x) More than $30$.
( ) Less than $9$, because the map is smaller.
>>> esito
It becomes $38$. After every halving one step on the map is worth twice as many starting squares: the four layers add $2$, then $4$, then $8$, then $16$ squares. With an image of side $32$ the last layer sees all of it.
:::

::: laboratorio filtri
{"vista":"strati","scelte":[{"nome":"small photo, 32","lato":32,"strati":3,"k":3},{"nome":"large photo, 224","lato":224,"strati":6,"k":3,"riduci":true}]}
---
With the $32$ image look for two different ways of seeing all of it. Then compare the weights and the multiplications: which one costs less?
:::

With filters of side $7$ six layers are enough without halving, and millions of weights are needed. With filters of side $3$ and the map halved at every step four layers and fewer than a hundred thousand are enough.

## The formalism {#formalismo}

::: lettura The area seen
{"w":428,"h":188,"items":[{"t":"circle","p":[40,30,8],"c":"muted","vuoto":true,"parte":"v"},{"t":"circle","p":[70,30,8],"c":"muted","vuoto":true,"parte":"v"},{"t":"circle","p":[100,30,8],"c":"muted","vuoto":true,"parte":"v"},{"t":"circle","p":[130,30,8],"c":"muted","vuoto":true,"parte":"v"},{"t":"circle","p":[160,30,8],"c":"accent","parte":"v"},{"t":"circle","p":[190,30,8],"c":"muted","vuoto":true,"parte":"v"},{"t":"circle","p":[220,30,8],"c":"muted","vuoto":true,"parte":"v"},{"t":"circle","p":[250,30,8],"c":"muted","vuoto":true,"parte":"v"},{"t":"circle","p":[280,30,8],"c":"muted","vuoto":true,"parte":"v"},{"t":"circle","p":[40,76,8],"c":"muted","vuoto":true,"parte":"v"},{"t":"circle","p":[70,76,8],"c":"muted","vuoto":true,"parte":"v"},{"t":"circle","p":[100,76,8],"c":"muted","vuoto":true,"parte":"v"},{"t":"circle","p":[130,76,8],"c":"force3","parte":"v"},{"t":"circle","p":[160,76,8],"c":"force3","parte":"v"},{"t":"circle","p":[190,76,8],"c":"force3","parte":"v"},{"t":"circle","p":[220,76,8],"c":"muted","vuoto":true,"parte":"v"},{"t":"circle","p":[250,76,8],"c":"muted","vuoto":true,"parte":"v"},{"t":"circle","p":[280,76,8],"c":"muted","vuoto":true,"parte":"v"},{"t":"line","p":[160,39,130,67],"c":"muted","w":1.2},{"t":"line","p":[160,39,160,67],"c":"muted","w":1.2},{"t":"line","p":[160,39,190,67],"c":"muted","w":1.2},{"t":"circle","p":[40,122,8],"c":"muted","vuoto":true,"parte":"v"},{"t":"circle","p":[70,122,8],"c":"muted","vuoto":true,"parte":"v"},{"t":"circle","p":[100,122,8],"c":"force2","parte":"v"},{"t":"circle","p":[130,122,8],"c":"force2","parte":"v"},{"t":"circle","p":[160,122,8],"c":"force2","parte":"v"},{"t":"circle","p":[190,122,8],"c":"force2","parte":"v"},{"t":"circle","p":[220,122,8],"c":"force2","parte":"v"},{"t":"circle","p":[250,122,8],"c":"muted","vuoto":true,"parte":"v"},{"t":"circle","p":[280,122,8],"c":"muted","vuoto":true,"parte":"v"},{"t":"line","p":[130,85,100,113],"c":"muted","w":1.2},{"t":"line","p":[130,85,130,113],"c":"muted","w":1.2},{"t":"line","p":[130,85,160,113],"c":"muted","w":1.2},{"t":"line","p":[160,85,130,113],"c":"muted","w":1.2},{"t":"line","p":[160,85,160,113],"c":"muted","w":1.2},{"t":"line","p":[160,85,190,113],"c":"muted","w":1.2},{"t":"line","p":[190,85,160,113],"c":"muted","w":1.2},{"t":"line","p":[190,85,190,113],"c":"muted","w":1.2},{"t":"line","p":[190,85,220,113],"c":"muted","w":1.2},{"t":"circle","p":[40,168,8],"c":"muted","vuoto":true,"parte":"v"},{"t":"circle","p":[70,168,8],"c":"force","parte":"v"},{"t":"circle","p":[100,168,8],"c":"force","parte":"v"},{"t":"circle","p":[130,168,8],"c":"force","parte":"v"},{"t":"circle","p":[160,168,8],"c":"force","parte":"v"},{"t":"circle","p":[190,168,8],"c":"force","parte":"v"},{"t":"circle","p":[220,168,8],"c":"force","parte":"v"},{"t":"circle","p":[250,168,8],"c":"force","parte":"v"},{"t":"circle","p":[280,168,8],"c":"muted","vuoto":true,"parte":"v"},{"t":"line","p":[100,131,70,159],"c":"muted","w":1.2},{"t":"line","p":[100,131,100,159],"c":"muted","w":1.2},{"t":"line","p":[100,131,130,159],"c":"muted","w":1.2},{"t":"line","p":[130,131,100,159],"c":"muted","w":1.2},{"t":"line","p":[130,131,130,159],"c":"muted","w":1.2},{"t":"line","p":[130,131,160,159],"c":"muted","w":1.2},{"t":"line","p":[160,131,130,159],"c":"muted","w":1.2},{"t":"line","p":[160,131,160,159],"c":"muted","w":1.2},{"t":"line","p":[160,131,190,159],"c":"muted","w":1.2},{"t":"line","p":[190,131,160,159],"c":"muted","w":1.2},{"t":"line","p":[190,131,190,159],"c":"muted","w":1.2},{"t":"line","p":[190,131,220,159],"c":"muted","w":1.2},{"t":"line","p":[220,131,190,159],"c":"muted","w":1.2},{"t":"line","p":[220,131,220,159],"c":"muted","w":1.2},{"t":"line","p":[220,131,250,159],"c":"muted","w":1.2},{"t":"text","p":[306,35],"s":"third layer","size":14.5,"c":"accent","a":"start","parte":"v"},{"t":"text","p":[306,81],"s":"second: sees 3","size":14.5,"c":"force3","a":"start","parte":"v"},{"t":"text","p":[306,127],"s":"first: sees 5","size":14.5,"c":"force2","a":"start","parte":"v"},{"t":"text","p":[306,173],"s":"image: sees 7","size":14.5,"c":"force","a":"start","parte":"v"}]}
---
The **receptive field** of an output is the set of squares of the image on which it depends. If layer $i$ has window $k_i$ and stride $s_i$, its width is

$$\parte{v}{R_L}=1+\sum_{i=1}^L(k_i-1)\prod_{j<i}s_j$$

[v] receptive field : it grows by $k_i-1$ for every layer, multiplied by the strides already taken; in the drawing all the strides are $1$
:::

**Shrinking the map.** The classic way divides the map into $2\times2$ blocks and keeps from each the **maximum** or the **mean** (*pooling*). The side is halved, the weights to learn are zero. Alternatively we use a filter with stride $2$, which learns on its own how to summarise.

**The cost.** A layer with $c$ incoming channels, $m$ filters of side $k$ and an $h\times l$ map has

$$(k^2c+1)\,m\ \text{weights},\qquad k^2\,c\,m\,h\,l\ \text{multiplications}.$$

The weights depend on the product of the channels, the multiplications also on the area of the map. That is why we double the filters when we halve the side: the area is divided by four, the product of the channels is multiplied by four, and the work per layer stays about the same.

**Small filters in a row.** Three $3\times3$ layers see $7\times7$, like a single $7\times7$ layer. With $c$ channels in and out they cost $27c^2$ weights against $49c^2$, and between them there are two more activations.

**Filters of side one.** A $1\times1$ filter looks at a single square and all its channels: it mixes them into new combinations. It serves to reduce or increase the number of maps at little cost.

::: legge Structure of a classic convolutional network
The network used in $1998$ to read cheques, on $32\times32$ images with one channel:

| layer | output | weights | sees |
|---|---|---|---|
| $6$ filters $5\times5$ | $28\times28\times6$ | $156$ | $5$ |
| halve | $14\times14\times6$ | $0$ | $6$ |
| $16$ filters $5\times5$ | $10\times10\times16$ | $2416$ | $14$ |
| halve | $5\times5\times16$ | $0$ | $16$ |
| dense, $120$ | $120$ | $48\,120$ | everything |
| dense, $84$ | $84$ | $10\,164$ | everything |
| dense, $10$ | $10$ | $850$ | everything |
:::

In all $61\,706$ weights, and almost all of them sit in the dense layers. The original version connected some filters to only part of the maps, and had slightly fewer. More recent networks replace the dense layers with a mean over every map.

::: approfondimento From AlexNet to ResNet
In $2012$ an eight-layer network, by Alex Krizhevsky, Ilya Sutskever and Geoffrey Hinton, won the ImageNet contest with an error of $15.3\%$ on the top five answers, against $26.2\%$ for the runner-up. It had learned on two gaming graphics cards. In $2014$ Karen Simonyan and Andrew Zisserman showed that it pays to use only $3\times3$ filters, in networks of $16$ or $19$ layers. The year after, with shortcuts, they reached $152$.
:::

## The proofs {#dimostrazione}

**The receptive field.** Let $S_i=\prod_{j\le i}s_j$ be the distance, in squares of the image, between two neighbouring outputs of layer $i$. An output of layer $i$ reads $k_i$ neighbouring outputs of layer $i-1$. The first and the last are $(k_i-1)S_{i-1}$ squares apart, and each sees an area $R_{i-1}$ wide. The union is $R_i=R_{i-1}+(k_i-1)S_{i-1}$ wide. With $R_0=1$ we get the sum. $\square$

**Slow growth and fast growth.** With $L$ equal layers and stride $1$ we have $R_L=1+L(k-1)$: linear growth. If every layer is followed by a halving, the term of layer $i$ is multiplied by $2^{i-1}$, and the sum grows like $2^L$. $\square$

**Seeing and counting.** The central square of the receptive field reaches the output along many paths, the one at the corner along a single one. With filters of side $3$ and similar weights, the number of paths at distance $d$ from the centre follows the coefficients of the expansion of $(1+x+x^2)^L$: a bell about $\sqrt L$ wide, while the area grows like $L$. In practice an output depends mostly on the centre of what it sees. $\square$

## Worked examples {#esempi}

::: esempio Receptive field with and without downsampling
Calculate the area seen by four $3\times3$ layers in a row, and by four $3\times3$ layers with a $2\times2$ halving after each of the first three.

**In a row.** $1+4\cdot2=9$.

**With the halvings.** Filter $+2$, block $+1$; then $+4$, $+2$; then $+8$, $+4$; finally $+16$. In all $1+3+6+12+16=38$.

**The reading.** The block of the maximum also widens the glance: it reads two neighbouring squares of the map.
:::

::: esempio Operations and number of channels
One layer works on $56\times56$ maps with $64$ incoming channels and $64$ filters $3\times3$. The next one on $28\times28$ maps with $128$ and $128$. Compare weights and multiplications.

**The weights**, without thresholds: $9\cdot64\cdot64=36\,864$ and $9\cdot128\cdot128=147\,456$.

**The multiplications.** $36\,864\cdot3136$ and $147\,456\cdot784$: the same number, about $116$ million.

**The reading.** The memory for the weights is concentrated in the last layers, that for the maps in the first.
:::

::: esempio Bottleneck block
A layer receives $256$ maps and must produce $256$ with $3\times3$ filters. Compare the direct road with: reduce to $64$ with $1\times1$ filters, work with $64$ filters $3\times3$, go back to $256$ with $1\times1$ filters.

**Direct.** $9\cdot256\cdot256=589\,824$ weights.

**With the funnel.** $256\cdot64+9\cdot64\cdot64+64\cdot256=16\,384+36\,864+16\,384=69\,632$.

**The reading.** Eight and a half times fewer, for the same receptive field. The $152$-layer networks are built like this.
:::

```python The ledger of a network
def ledger(side, channels, layers):
    sees, jump, total = 1, 1, 0
    for name, k, m, p, s in layers:
        if name == "filters":
            weights, channels = (k * k * channels + 1) * m, m
        else:
            weights = 0
        side = (side + 2 * p - k) // s + 1
        sees += (k - 1) * jump
        jump *= s
        total += weights
        print(f"{name:8} {side:3} x {side:3} x {channels:3} {weights:7} {sees:4}")
    print(total)

ledger(64, 3, [
    ("filters", 3, 32, 1, 1), ("filters", 3, 32, 1, 1), ("halve", 2, 0, 0, 2),
    ("filters", 3, 64, 1, 1), ("filters", 3, 64, 1, 1), ("halve", 2, 0, 0, 2),
    ("filters", 3, 128, 1, 1), ("halve", 2, 0, 0, 2),
])
>>> uscita
filters   64 x  64 x  32     896    3
filters   64 x  64 x  32    9248    5
halve     32 x  32 x  32       0    6
filters   32 x  32 x  64   18496   10
filters   32 x  32 x  64   36928   14
halve     16 x  16 x  64       0   16
filters   16 x  16 x 128   73856   24
halve      8 x   8 x 128       0   28
139424
```

For every layer: size of the map, weights, width of the receptive field. Eight layers take a photo of $64$ squares to maps of $8$, and every final square sees $28$.

## Common mistakes {#errori}

::: errore Premature reduction of the resolution
An object eight squares wide is a single dot after three halvings. If the network must find small things, the first maps must be kept large, or called back later beside the reduced ones.
:::

::: errore Large but insufficient receptive field
That an output can depend on the whole image is necessary to recognise a large object. Whether it really does is decided by the weights, and usually the centre counts much more than the margins.
:::

::: errore Neglected memory of the maps
During training all the maps are kept, for the way back. With large photos the first maps take up more memory than all the weights together.
:::

## Exercises {#esercizi}

::: esercizio Receptive field of five layers [base]
How much do five $3\times3$ layers with stride $1$ see? And two $5\times5$ layers? How many $3\times3$ layers are needed to see $21$ squares?
>>> soluzione
**Five of side three.** $1+5\cdot2=11$. **Two of side five.** $1+2\cdot4=9$.
---
**To see $21$.** $1+2L=21$, so $L=10$.
:::

::: esercizio Reduction to $2\times2$ blocks [base]
Reduce by $2\times2$ blocks, with the maximum and with the mean, the map with rows $(1,3,0,0)$, $(5,7,0,4)$, $(2,2,1,1)$, $(2,2,1,9)$.
>>> soluzione
**The maximum.** $(7,4)$ and $(2,9)$.
---
**The mean.** $(4,1)$ and $(2,3)$. The isolated $9$ stays whole in the first case, and is diluted in the second.
:::

::: esercizio Small filters in sequence and a large filter [medio]
With $16$ channels in and out compare the weights, thresholds included, and the multiplications per square of three $3\times3$ layers and one $7\times7$.
>>> soluzione
**The weights.** Three layers: $3\cdot16\cdot(9\cdot16+1)=6960$. One: $16\cdot(49\cdot16+1)=12\,560$.
---
**The multiplications per square.** $3\cdot9\cdot256=6912$ against $49\cdot256=12\,544$: about $45\%$ less.
:::

::: esercizio Design of a network for objects of known size [medio]
You must recognise road signs that in the photos are between $16$ and $60$ squares wide. You use blocks made of a $3\times3$ layer and a halving. How many blocks are needed for one output to see a whole sign? How wide then is the smallest sign on the last map?
>>> soluzione
**The receptive field.** Every block adds $3\cdot2^{i-1}$: after $B$ blocks $R=1+3(2^B-1)$, that is $4$, $10$, $22$, $46$, $94$. Five are needed.
---
**The small sign.** On a map reduced $2^5=32$ times the sign $16$ wide takes up half a square: it risks vanishing.
---
**The remedy.** Decide on two maps: the one after three blocks for the small signs, the last for the large ones.
:::

::: esercizio Dilated filters [avanzato]
A **dilated** filter of factor $d$ reads three squares $d$ apart from each other. How much does one layer see? How much do $L$ layers with $d=1,2,4,\dots,2^{L-1}$ and stride $1$ see? What advantage does it have over halving?
>>> soluzione
**One layer.** Between the first and the last square there are $2d$ steps: it sees $2d+1$.
---
**$L$ layers.** Each adds $2d$: $1+2(1+2+\dots+2^{L-1})=2^{L+1}-1$. With five layers, $63$.
---
**The advantage.** The glance grows as with halving, and the map keeps all its squares: useful when we must give an answer for every point, or for every instant of a sound.
:::

## Did you get it? {#domande}

::: domanda Insufficient receptive field
A network has three $3\times3$ layers with stride $1$ and then decides square by square. It recognises the bricks of a wall well and never the houses. Why?
( ) It has few filters per layer. | More filters would give more kinds of news, always about the same small area.
(x) Every output sees only seven squares by seven. | A brick fits, a house does not.
( ) The dense layers are missing, and without them a whole object stays invisible. | It is enough to widen the receptive field, with more layers or halvings.
:::

::: domanda Distribution of the weights among the layers
In the classic network of the table, which choice would reduce the number of weights the most?
(x) A mean over every map before the first dense layer. | Its inputs go from $400$ to $16$, and the $48\,120$ weights become $2040$.
( ) Larger starting images. | They would increase the inputs of the first dense layer, and its weights.
( ) $3\times3$ filters in place of the $5\times5$. | The filters have $2572$ weights in all out of more than sixty thousand.
:::

::: domanda Function of the $1\times1$ filter
What is a $1\times1$ filter for?
( ) Nothing: multiplying every square by a number leaves the map as it was. | It would be so with a single channel; with many channels it combines them.
( ) To widen the receptive field. | Its window is one square: the area stays the same.
(x) To mix the channels of every square and change their number. | It is a small dense layer applied at every place.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- Every layer looks at the map of the one before, and the receptive field grows by $k-1$ times the product of the strides already taken.
- Halving the map makes the glance grow exponentially and reduces the calculations.
- Many small filters in a row cost less than a large one, and bend more.
- The maps shrink and multiply: less “where”, more “what”.
:::

**Before this lesson**: [Weight sharing](unit:reti-convoluzionali-2).

**After this lesson**: [Interpretation of maps and transfer learning](unit:reti-convoluzionali-4).

**Further reading**: Y. LeCun, L. Bottou, Y. Bengio, P. Haffner, “Gradient-based learning applied to document recognition”, *Proceedings of the IEEE*, 1998; K. Simonyan, A. Zisserman, “Very Deep Convolutional Networks for Large-Scale Image Recognition”, 2014; W. Luo and others, “Understanding the Effective Receptive Field”, 2016.

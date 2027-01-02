---
unit: reti-convoluzionali-2
titolo: Weight sharing
sottotitolo: Recognising a thing wherever it is, after seeing it in one place only
volume: Cogitastra, galaxy of data and AI
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Shift of a digit
A network has learned to read handwritten digits, all well centred. It recognises $191$ out of two hundred never seen. Then the same two hundred digits are shifted by **one** square to the right. It recognises $70$. What had it really learned?
:::

It had learned **where** the ink is. A dense layer has one weight for every pair made of a square and a neuron: what it learns about square $(4,5)$ stays on square $(4,5)$. To the eye a shifted digit is the same digit. We must put this belief into the structure of the network.

## The idea in words {#idea}

::: idea The mushroom hunter
A hunter learns to recognise a porcini by looking at a few under a certain chestnut tree. Then they walk through the wood and recognise it under any other tree: they carry **one** way of looking, and use it everywhere. A dense layer works in another way: it puts a guard at every tree, and each learns alone, from the mushrooms that sprout in front of them. Many guards, in their whole life, have never seen a porcini.
:::

A filter is the hunter. At the end of the walk it is enough to ask: “did you find at least one?”. The answer is the same, wherever the mushroom was.

The analogy has two limits.

- The hunter recognises the mushroom even when it is crooked or further away. A filter tolerates shifts; rotations and enlargements are new images to it.
- Sometimes the place matters. In an X-ray the heart is almost always on the left, and forgetting the position throws away information.

## The guided experiment {#esperimento}

::: previsione Dense and convolutional networks compared
Two networks have seen only centred digits, on a sheet of twelve squares by twelve. The first has a dense layer. The second uses filters and at the end keeps, for every map, only the highest value. The new digits are shifted two squares to the right and two down. How many does the second recognise?
( ) About $10\%$, as if guessing.
( ) About half.
(x) $95\%$, almost as at the centre.
( ) It depends on the digit: the widest ones vanish.
>>> esito
It recognises $190$ out of two hundred, while at the centre they were $189$. The dense network falls from $191$ to $9$: worse than chance, because the ink lands in the places that for it pointed to other digits.
:::

::: laboratorio filtri
{"vista":"sposta","quale":0,"dx":1,"dy":0}
---
Move the same digit in every direction and compare the two columns of probabilities. Then push it all the way up: the filter network loses something too. Can you say why?
:::

With the digit against the upper margin the filter network falls to $162$ out of two hundred. Some filters respond in the row just above the first stroke, where the black ends: with the digit against the margin that row is missing. The rule “the same everywhere” holds away from the edges.

## The formalism {#formalismo}

**Two counts compared.** An image of side $n$ with $c$ channels becomes $m$ maps of the same side.

| layer | weights | with $n=32$, $c=3$, $m=16$, $k=3$ |
|---|---|---|
| dense | $(n^2c+1)\,n^2m$ | $50\,348\,032$ |
| filters | $(k^2c+1)\,m$ | $448$ |

The saving comes from two choices. The first is to look **nearby**: every output depends on a small window. The second is to **share**: the same weights hold at every place.

::: lettura Two paths, the same sheet
{"w":420,"h":222,"items":[{"t":"rect","p":[40,24,78,78],"c":"muted","r":2,"vuoto":true},{"t":"rect","p":[54,38,11,11],"c":"force","r":1},{"t":"rect","p":[54,51,11,11],"c":"force","r":1},{"t":"rect","p":[54,64,11,11],"c":"force","r":1},{"t":"rect","p":[67,64,11,11],"c":"force","r":1},{"t":"rect","p":[300,24,78,78],"c":"muted","r":2,"vuoto":true},{"t":"rect","p":[340,38,11,11],"c":"force","r":1},{"t":"rect","p":[340,51,11,11],"c":"force","r":1},{"t":"rect","p":[340,64,11,11],"c":"force","r":1},{"t":"rect","p":[353,64,11,11],"c":"force","r":1},{"t":"rect","p":[40,134,78,78],"c":"muted","r":2,"vuoto":true},{"t":"rect","p":[54,148,11,11],"c":"force","r":1},{"t":"rect","p":[67,148,11,11],"c":"force2","r":1},{"t":"rect","p":[54,161,11,11],"c":"force","r":1},{"t":"rect","p":[67,161,11,11],"c":"force2","r":1},{"t":"rect","p":[54,174,11,11],"c":"force","r":1},{"t":"rect","p":[80,174,11,11],"c":"force2","r":1},{"t":"rect","p":[300,134,78,78],"c":"muted","r":2,"vuoto":true},{"t":"rect","p":[340,148,11,11],"c":"force","r":1},{"t":"rect","p":[353,148,11,11],"c":"force2","r":1},{"t":"rect","p":[340,161,11,11],"c":"force","r":1},{"t":"rect","p":[353,161,11,11],"c":"force2","r":1},{"t":"rect","p":[340,174,11,11],"c":"force","r":1},{"t":"rect","p":[366,174,11,11],"c":"force2","r":1},{"t":"arrow","p":[128,63,290,63],"c":"force3","w":2.6,"parte":"s"},{"t":"arrow","p":[128,173,290,173],"c":"force3","w":2.6,"parte":"s"},{"t":"arrow","p":[79,106,79,130],"c":"accent","w":2.6,"parte":"f"},{"t":"arrow","p":[339,106,339,130],"c":"accent","w":2.6,"parte":"f"},{"t":"text","p":[209,54],"s":"shift by two","size":15,"c":"force3","parte":"s"},{"t":"text","p":[209,164],"s":"shift by two","size":15,"c":"force3","parte":"s"},{"t":"text","p":[92,123],"s":"filter","size":15,"c":"accent","a":"start","parte":"f"},{"t":"text","p":[326,123],"s":"filter","size":15,"c":"accent","a":"end","parte":"f"}]}
---
Shifting and then filtering gives the same sheet as filtering and then shifting. If $T$ is the shift and $F$ the filter,

$$\parte{f}{F}\big(\parte{s}{T}x\big)=\parte{s}{T}\big(\parte{f}{F}x\big)$$

[s] shift : it moves the whole sheet, without touching the values
[f] filter : the same calculation at every place, so indifferent to where we start
:::

**Equivariant and invariant.** A map shifts together with the digit: it is **equivariant**. The question “which digit is it?” wants an answer that stays still: **invariant**. We go from the first to the second by summarising each map in a single number, for example the highest value:

$$v_f=\max_{r,c}M^{(f)}_{r,c},\qquad \text{scores}=Wv+b.$$

The laboratory's network has three layers, with $8$, $12$ and $20$ filters $3\times3$, and then this maximum. In all $3346$ weights, against the $3730$ of the dense network.

::: legge Convolution and translational symmetry
A linear transformation that commutes with all shifts is a filter. Choosing filters means declaring, before seeing the data, that an object stays the same when it changes place.
:::

**The other road: showing more.** A dense network can learn shifts too, if we show them: every digit is presented in many positions. This is **data augmentation**, and it is used anyway for what filters alone leave out, such as small rotations, changes of light, crops. Every transformation added is another declaration, and it can be wrong: an upside-down $6$ is a $9$.

**The gradient of a shared weight** is the sum of the contributions of all the places where the weight has been used. A single example instructs the filter hundreds of times.

::: approfondimento Hubel, Wiesel and the neocognitron
Around $1960$ David Hubel and Torsten Wiesel discovered that in the cat's visual cortex some cells respond to an edge with a certain tilt at a precise point, and others to the same edge over a wider area. In $1980$ Kunihiko Fukushima built the *neocognitron*, a network with the same two kinds of units. In $1989$ Yann LeCun and colleagues trained with backpropagation a network with shared weights on handwritten postcodes. In the following years its descendants read a significant share of American bank cheques.
:::

## The proofs {#dimostrazione}

**Whatever commutes with shifts is a filter.** For simplicity, an infinite row of tones. Let $A$ be linear and such that $A(Tx)=T(Ax)$ for every shift $T$. Let $e_s$ be the row with a single $1$ in place $s$, and $g=A(e_0)$ the response to a dot at the origin. Since $e_s$ is $e_0$ shifted by $s$, we have $A(e_s)_t=g_{t-s}$. Every row is $x=\sum_sx_se_s$, and by linearity

$$(Ax)_t=\sum_sx_s\,g_{t-s}:$$

the same weights $g$ at every place. All the behaviour of $A$ lies in its response to a single dot. $\square$

**The maximum is invariant.** If the map shifts without losing values beyond the margin, the set of its values stays the same, and with it the highest. It also holds for the sum and the mean. $\square$

**The gradient adds up.** Let $w$ be used at different places, with copies $w_1,\dots,w_q$ that by construction are all equal to $w$. Then $\tfrac{\partial L}{\partial w}=\sum_i\tfrac{\partial L}{\partial w_i}\tfrac{\partial w_i}{\partial w}=\sum_i\tfrac{\partial L}{\partial w_i}$. $\square$

## Worked examples {#esempi}

::: esempio Parameters of a convolutional and a dense layer
From a $32\times32$ image with three channels we want $16$ maps $32\times32$. How many weights are needed with a dense layer and with $3\times3$ filters?

**Dense.** Inputs $3072$, outputs $16\,384$: $3073\cdot16\,384=50\,348\,032$.

**Filters.** $16\cdot(9\cdot3+1)=448$.

**The reading.** The ratio exceeds a hundred thousand. And the $448$ weights stay the same if the image doubles its side.
:::

::: esempio Shifts allowed in an image
A digit of eight squares by eight sits in a sheet of twelve. How many positions are possible? To teach them all to a dense network, how many examples are needed in place of three hundred?

**The positions.** $12-8+1=5$ per side, $25$ in all.

**The examples.** $300\cdot25=7500$.

**The reading.** Filters give for free what the dense network buys with twenty-five times the work. With images of a thousand squares per side the count becomes impossible.
:::

::: esempio Derivative of a shared weight
The filter $(w_1,w_2)$ slides over $(1,3,2)$ and gives two outputs, which are then added: $L=u_1+u_2$. What is $\tfrac{\partial L}{\partial w_1}$?

**The outputs.** $u_1=w_1+3w_2$ and $u_2=3w_1+2w_2$.

**The derivative.** $1+3=4$: one contribution for every place where $w_1$ has worked.

**The reading.** With respect to $w_2$ we have $3+2=5$. A single image has corrected every weight twice.
:::

```python Learning in one place, recognising elsewhere
from random import Random

chance = Random(1)
mark, n = [1, -1, 1], 16

def row(place):
    x = [chance.gauss(0, 0.3) for _ in range(n)]
    if place is not None:
        for j, v in enumerate(mark):
            x[place + j] += v
    return x

examples = [(row(6 if k % 2 else None), k % 2) for k in range(200)]
w = [0.0] * n
b = 0.0
for _ in range(30):
    for x, y in examples:
        e = y - (sum(p * q for p, q in zip(w, x)) + b > 0)
        w = [p + 0.1 * e * q for p, q in zip(w, x)]
        b += 0.1 * e

def dense(x):
    return sum(p * q for p, q in zip(w, x)) + b > 0

def filter_net(x):
    return max(sum(f * x[r + j] for j, f in enumerate(mark)) for r in range(n - 2)) > 1.8

for place in (6, 7, 2, 12):
    tests = [row(place) for _ in range(500)]
    print(place, sum(map(dense, tests)) / 500, sum(map(filter_net, tests)) / 500)
empty = [row(None) for _ in range(500)]
print("-", sum(map(dense, empty)) / 500, sum(map(filter_net, empty)) / 500)
>>> uscita
6 0.97 0.992
7 0.0 0.99
2 0.0 0.99
12 0.0 0.994
- 0.0 0.004
```

The first column says where the mark is, the others how often the dense neuron and the filter followed by the maximum find it. The last row counts the false alarms on rows without a mark. The dense neuron has seen the mark only at place $6$, and elsewhere it is blind.

## Common mistakes {#errori}

::: errore Invariances not guaranteed
Sharing protects from shifts. A digit rotated by thirty degrees, enlarged or in negative is a new image: it is learned by showing it.
:::

::: errore Test on centred images only
At the centre the laboratory's two networks are equivalent, $191$ against $189$. The difference shows only by changing the conditions of the test. A test too similar to the training hides what the network has understood.
:::

::: errore Sharing with an informative position
On a map with north at the top, or in a form where every field has its own box, position is information. A maximum over the whole map erases it.
:::

## Exercises {#esercizi}

::: esercizio Parameters of a shared layer [base]
A layer receives $32$ maps $20\times20$ and produces $64$ with $3\times3$ filters and frame $1$. How many weights does it have? How many times is each weight of a filter used, for one image?
>>> soluzione
**The weights.** $64\cdot(9\cdot32+1)=64\cdot289=18\,496$.
---
**The uses.** One for every place of the map: $20\cdot20=400$.
:::

::: esercizio Distinction between equivariance and invariance [base]
For each of these answers say whether it must shift with the image, stay still, or something else: “there is a cat”; “the cat is here”, with a box; “how many cats there are”; “the cat is in the left half”.
>>> soluzione
**Still**: the first and the third. **It shifts**: the box in the second.
---
**The last** changes when the cat crosses the middle: it depends on the absolute position, which filters with a final maximum have forgotten.
:::

::: esercizio Pooling by maximum, mean and sum [medio]
A $4\times4$ map has a single value $8$ and fifteen zeros. Another has all values equal to $1$. Which summary tells them apart better, the maximum or the mean? And if the question were “how much of the field is diseased”?
>>> soluzione
**The maximum.** $8$ against $1$. **The mean.** $0.5$ against $1$: the order is reversed.
---
**The choice.** The maximum answers “is it there, somewhere?”. The mean, or the sum, answers “how much is there?”: for the diseased field we need the mean.
:::

::: esercizio Dense first layer and convolutional first layer [medio]
Photos have side $224$ and three channels. How many weights does a single dense neuron have? How many do $64$ filters $7\times7$ have? With a million photos, how many examples per weight are there in the two cases, if the dense layer has a thousand neurons?
>>> soluzione
**One dense neuron.** $224\cdot224\cdot3+1=150\,529$.
---
**The filters.** $64\cdot(49\cdot3+1)=64\cdot148=9472$.
---
**The examples.** With a thousand neurons there are $150$ million weights: less than a hundredth of a photo per weight. With the filters, more than a hundred photos per weight, each used at thousands of places.
:::

::: esercizio Stride greater than one and equivariance [avanzato]
A row of tones is filtered with stride $2$. Show with an example that, shifting the input by one, the output is **not** the previous one shifted. For which shifts does the rule stay true?
>>> soluzione
**The example.** Filter $(1)$, that is a copy, with stride $2$: of $(0,5,0,0,0,0)$ the places $0,2,4$ remain, all zero. Shifting by one, $(0,0,5,0,0,0)$ gives $(0,5,0)$.
---
**The good shifts** are the multiples of the stride: with shift $2$ the output shifts by one.
---
**The consequence.** Networks that halve the maps many times are only approximately invariant: shifting a photo by one square can change the probabilities a little.
:::

## Did you get it? {#domande}

::: domanda Element common to two outputs
In a filter layer what do two outputs of the same map have in common?
( ) The tones they look at. | They look at different windows, which at most overlap.
( ) The value. | The values depend on what lies under the window, which changes.
(x) The weights. | It is the same filter, laid at two places.
:::

::: domanda Origin of the tolerance to shifts
The laboratory's network recognises shifted digits, which it has never seen. Where does this ability come from?
( ) From its larger number of weights. | It has fewer, $3346$ against $3730$.
(x) From its structure. | The same weights at every place and a final maximum: position leaves the calculation.
( ) From the many examples. | It has seen three hundred, the same as the dense network, all at the centre.
:::

::: domanda Admissible data transformations
To recognise digits you add to the training images their mirror reflections, with the same label. Is it a good idea?
( ) Yes: more data always help. | They help if the label stays true after the transformation.
( ) Yes, because filters tolerate reflections. | They tolerate shifts, reflections they do not.
(x) No: a reflected $2$ is almost an $S$, and nobody writes like that. | Every transformation declares that the meaning stays: here that is false.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- A dense layer ties what it learns to the place where it saw it.
- A filter looks nearby and uses the same weights everywhere: few weights, and responses that shift with the object.
- Summarising a map with the maximum or the mean removes the position.
- The structure of a network is a hypothesis about the world: if it is true, it saves data.
:::

**Data**: E. Alpaydin, C. Kaynak, *Optical Recognition of Handwritten Digits*, UCI Machine Learning Repository, CC BY 4.0 licence.

**Before this lesson**: [Discrete convolution](unit:reti-convoluzionali-1); [Multiclass classification](unit:classificazione-4).

**After this lesson**: [Convolutional architectures](unit:reti-convoluzionali-3).

**Further reading**: Y. LeCun and others, “Backpropagation Applied to Handwritten Zip Code Recognition”, *Neural Computation*, 1989; T. Cohen, M. Welling, “Group Equivariant Convolutional Networks”, 2016.

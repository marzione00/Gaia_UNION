---
unit: reti-convoluzionali-4
titolo: Interpretation of maps and transfer learning
sottotitolo: What lights up a network, how to reuse it, and when it looks at the wrong thing
volume: Cogitastra, galaxy of data and AI
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Classification with few images
An association of foragers wants a program that tells two similar mushrooms apart, one good and one poisonous. It has thirty photos per species. A network for images has millions of weights. Can anything be learned from sixty photos? And if the program works, is it looking at the mushroom or at the meadow?
:::

The two questions share a root. A trained network builds its own descriptions of the image step by step. If they are good they can be **reused** for another task. If they are wrong we must notice it, so we must look inside.

## The idea in words {#idea}

::: idea Learning to read only once
Whoever can read learns a new recipe in five minutes: letters, words and sentences they already know, and what remains is to understand the recipe. A network that has seen a million photos already knows edges, surfaces, eyes, wheels, leaves. For the mushrooms it is enough to teach it the last step: which of those things, together, point to the poisonous species.
:::

The analogy has two limits.

- A network's “words” hardly ever coincide with ours. A map may light up for dogs' muzzles and also for certain hubcaps.
- A reader notices an absurd sentence. A network gives its answer even in front of an image that has nothing to do with the matter.

## The guided experiment {#esperimento}

::: previsione Ablation of a map
The laboratory's filter network recognises $189$ digits out of two hundred. Its last layer has twenty maps. If we switch off **one**, how many digits does it recognise?
( ) About $180$ in every case: one twentieth less.
(x) It depends on the map: from $125$ to $191$.
( ) $189$: a single map changes nothing.
( ) Almost zero, because the maps work together.
>>> esito
Without number $2$ we fall to $125$. Without number $12$ we rise to $191$: on these two hundred digits it was a slight nuisance. Switching off five, chosen one after the other so as to do the greatest damage each time, only $23$ stay recognised, little more than one in ten.
:::

::: laboratorio filtri
{"vista":"mappe","quale":0,"strato":1}
---
Go from the first to the third layer with the same digit. In the third tap the maps one at a time and look for the one that changes the answer.
:::

For the first zero of the collection it is enough to switch off map $3$ and the network reads another digit. For other samples different ones are needed: every answer rests on a small group of maps.

## The formalism {#formalismo}

::: lettura A description that builds up
{"w":420,"h":196,"items":[{"t":"rect","p":[20,56.0,88,88],"c":"force","r":3,"vuoto":true,"parte":"m"},{"t":"rect","p":[126,62.0,62,62],"c":"force2","r":3,"vuoto":true,"parte":"m"},{"t":"rect","p":[133,69.0,62,62],"c":"force2","r":3,"vuoto":true,"parte":"m"},{"t":"rect","p":[140,76.0,62,62],"c":"force2","r":3,"vuoto":true,"parte":"m"},{"t":"rect","p":[232,66.0,40,40],"c":"force3","r":3,"vuoto":true,"parte":"m"},{"t":"rect","p":[239,73.0,40,40],"c":"force3","r":3,"vuoto":true,"parte":"m"},{"t":"rect","p":[246,80.0,40,40],"c":"force3","r":3,"vuoto":true,"parte":"m"},{"t":"rect","p":[253,87.0,40,40],"c":"force3","r":3,"vuoto":true,"parte":"m"},{"t":"rect","p":[260,94.0,40,40],"c":"force3","r":3,"vuoto":true,"parte":"m"},{"t":"rect","p":[332,67.0,24,24],"c":"accent","r":3,"vuoto":true,"parte":"m"},{"t":"rect","p":[339,74.0,24,24],"c":"accent","r":3,"vuoto":true,"parte":"m"},{"t":"rect","p":[346,81.0,24,24],"c":"accent","r":3,"vuoto":true,"parte":"m"},{"t":"rect","p":[353,88.0,24,24],"c":"accent","r":3,"vuoto":true,"parte":"m"},{"t":"rect","p":[360,95.0,24,24],"c":"accent","r":3,"vuoto":true,"parte":"m"},{"t":"rect","p":[367,102.0,24,24],"c":"accent","r":3,"vuoto":true,"parte":"m"},{"t":"rect","p":[374,109.0,24,24],"c":"accent","r":3,"vuoto":true,"parte":"m"},{"t":"text","p":[64,184],"s":"tones","size":14.5,"c":"force"},{"t":"text","p":[164,184],"s":"edges","size":14.5,"c":"force2"},{"t":"text","p":[266,184],"s":"parts","size":14.5,"c":"force3"},{"t":"text","p":[366,184],"s":"objects","size":14.5,"c":"accent"},{"t":"text","p":[30,20],"s":"the side shrinks, the maps multiply","size":14.5,"c":"muted","a":"start","parte":"m"}]}
---
The filter layers turn the image $x$ into a list of numbers $v(x)$, the **description**. The last layer is a regression on that list.

$$\parte{p}{p}=\text{softmax}\big(W\,\parte{m}{v(x)}+b\big)$$

[m] maps : from the largest and simplest to the smallest and richest; each is summarised in one number
[p] probabilities : one per class, read from the description with few weights
:::

**What a map sees.** We collect the images, or the cuttings, that light it up most, and look at them together. In networks trained on many photos the first layer almost always contains edges and patches of colour. Further on come textures, then parts, then objects.

**How much a map is needed.** We switch it off and measure how many right answers are lost: it is an **ablation**. The result concerns that map **while the others stay on**. Two maps that say the same thing both seem useless, one at a time.

**Reusing.** **Transfer** takes a network trained on a large task, keeps the first layers still and trains again only the last, or the last few with a small step. With $d$ numbers in the description and $K$ classes we learn $K(d+1)$ weights instead of millions.

**Beyond the label.** The same description serves for more precise questions.

| question | output of the network |
|---|---|
| what is there? | one probability per class |
| where? | four numbers per object: a box |
| which squares? | one class for every square |

To give an answer for every square we bring the small maps back to the size of the image, placing beside them the first maps, which remember the “where”.

Two boxes, or two patches, are compared by the ratio between the common part and the total covered:

$$\mathrm{IoU}=\frac{|A\cap B|}{|A\cup B|}.$$

It is $1$ if they coincide, $0$ if they ignore each other. Usually an object is considered found from $0.5$ upwards.

::: legge Learning of accidental regularities
A network uses **any** regularity that accompanies the label in the training data. If the poisonous mushrooms were all photographed in the wood and the good ones all in the kitchen, it learns to tell the wood from the kitchen.
:::

The error on data collected the same way stays very low, and the trouble shows only on photos taken elsewhere. To find out earlier we cover part of the image and see whether the answer changes: covering the mushroom must matter more than covering the meadow.

::: approfondimento Shortcuts in three diagnostic models
In $2018$ a network looking for pneumonia in X-rays worked well in the hospitals the data came from and worse in others: it had also learned to recognise **which hospital** the plate came from, because the hospitals had different shares of patients. In $2019$ Robert Geirhos and colleagues showed a network trained on ImageNet a cat with an elephant's skin: it answered “elephant”. For it texture counted more than shape. In the same period it became clear that keeping together photos from the most varied contexts, and turning them into many styles, reduces the defect without erasing it.
:::

## The proofs {#dimostrazione}

**Why transfer works with few data.** With the description fixed, the last layer is a logistic regression with $K(d+1)$ coefficients. Its variance grows with the number of coefficients and falls with that of the examples, whatever the depth of the still layers. If the description separates the classes well, the bias is small: we trade a large variance for a small bias. $\square$

**Ablation sees only the differences.** Let $v_1=v_2=v$ be two identical maps, and the score $wv_1+wv_2$ with a wide threshold: the answer is right if the score exceeds $\tfrac12wv$. Switching one off leaves $wv$, above the threshold: no damage. Switching both off leaves zero. The sum of the damages taken one at a time is zero, the overall damage is total. $\square$

**The ratio of the areas.** Two equal squares of side $1$, one shifted by $t$ to the right: common part $1-t$, union $1+t$, so $\mathrm{IoU}=\tfrac{1-t}{1+t}$. It is $\tfrac12$ for $t=\tfrac13$: a third of the side is enough to fall to the usual limit. $\square$

## Worked examples {#esempi}

::: esempio Transfer learning for mushrooms
A network trained on a million photos describes every image with $512$ numbers. How many weights do we learn to tell two species apart? Are sixty photos enough?

**The weights.** A single logistic: $512+1=513$.

**The comparison.** There are still more weights than photos. We need a brake, and a rotating test to choose how strong.

**The reading.** With a suitable brake it is an ordinary problem. Learning from scratch the millions of weights of the other layers with the same photos would be impossible. For a decision on which a poisoning depends, in any case, the program helps and an expert decides.
:::

::: esempio Intersection over union
The true box goes from $(2,2)$ to $(8,6)$, the predicted one from $(4,3)$ to $(10,7)$. Has the object been found?

**The common part** goes from $(4,3)$ to $(8,6)$: $4\cdot3=12$.

**The union.** $24+24-12=36$, so $\mathrm{IoU}=\tfrac{12}{36}\approx 0.33$.

**The reading.** With the threshold of $0.5$ no, even if to the eye the two boxes cover each other by half: half of each, a third of the total.
:::

::: esempio Dependence between test images
A model tells two species of birds apart with $98\%$ right answers. Covering the bird with a grey rectangle we fall to $91\%$. What do we deduce?

**The count.** With two equally frequent species guessing gives $50\%$. Without the bird we would expect that.

**The reading.** The background alone allows $91\%$: one species lives on the water, the other in the wood, and the photos say so. The model works as long as the birds stay where they belong.
:::

```python Covering to understand
figure = [
    "........",
    ".#####..",
    "...#....",
    "...#....",
    "...#..#.",
    "......#.",
    "........",
    "........",
]
I = [[int(c == "#") for c in row] for row in figure]
junction = [[1, 1, 1], [-1, 1, -1], [-1, 1, -1]]

def score(I):
    return max(sum(junction[i][j] * I[r + i][c + j] for i in range(3) for j in range(3))
               for r in range(6) for c in range(6))

full = score(I)
print(full)
for r in range(7):
    row = ""
    for c in range(7):
        J = [x[:] for x in I]
        for i in range(2):
            for j in range(2):
                J[r + i][c + j] = 0
        row += f"{full - score(J):2}"
    print(row)
>>> uscita
5
 0 1 2 2 1 0 0
 0 1 3 3 1 0 0
 0 0 2 2 0 0 0
 0 0 1 1 0 0 0
 0 0 0 0 0 0 0
 0 0 0 0 0 0 0
 0 0 0 0 0 0 0
```

The filter looks for the junction of a T. The table says how much its score falls when we cover a block of two squares by two at every place. The numbers gather around the junction; the mark at the bottom right, which has nothing to do with it, stays at zero.

## Common mistakes {#errori}

::: errore Human interpretation of a map
Looking at the ten images that light up a map most, it comes naturally to say “it is the cat map”. The thousands of others that light it up a little less often tell another story. The name is checked by looking for the exceptions.
:::

::: errore Transfer between distant domains
A description born from photos of streets and animals helps with mushrooms, less with X-rays, little with the spectra of a star. We try it: if with few data the reused description does worse than a simple model, it is the wrong one.
:::

::: errore Test collected under the same conditions
Splitting the same sixty photos at random between learning and testing leaves in both groups the same meadow and the same camera. The test that counts uses photos from another place, another day, another hand.
:::

## Exercises {#esercizi}

::: esercizio Parameters of the last layer [base]
A ready-made network describes an image with $1280$ numbers. How many weights do we train to recognise $5$ kinds of leaves? How many examples per weight do we have with $2000$ photos?
>>> soluzione
**The weights.** $5\cdot1281=6405$.
---
**The examples per weight.** $\tfrac{2000}{6405}\approx 0.31$: we need a brake, and after the test we can think of freeing some other layer.
:::

::: esercizio Box contained in another [base]
A predicted box entirely contains the true one and is twice as large. What is the IoU? And if it is half as large and contained in the true one?
>>> soluzione
**Twice.** Common part $1$, union $2$: $0.5$.
---
**Half.** Common part $0.5$, union $1$: again $0.5$. The measure punishes excess and shortfall alike.
:::

::: esercizio Ablation of pairs of maps [medio]
A network with three maps recognises $90$ images out of $100$. Without $A$ it recognises $88$, without $B$ $87$, without $C$ $70$. Without $A$ and $B$ together $40$. What can we say about $A$, $B$ and $C$? Which test is missing for a complete picture?
>>> soluzione
**$A$ and $B$** lose $2$ and $3$ alone and $50$ together: they say almost the same thing, and the network needs at least one.
---
**$C$** carries news of its own, on which $20$ images depend.
---
**Missing** are the pairs with $C$ and the case with none, which gives the starting point.
:::

::: esercizio Verification of a shortcut [medio]
A model for dangerous moles does very well in testing. A doctor notices that a ruler appears in almost all the photos of dangerous moles. Propose two tests, without collecting new photos, to know whether the model looks at the ruler. Then propose a remedy.
>>> soluzione
**First test.** Cover the ruler in the photos that have one: if the probability of danger falls a lot, the model was using it.
---
**Second test.** Paste a ruler into the photos of harmless moles and see whether the probability rises.
---
**The remedy.** Crop the photos around the mole, or add rulers at random in both classes, so that they stop pointing to the answer. Then test again, also on photos from another clinic.
:::

::: esercizio Segmentation and unbalanced classes [avanzato]
A $256\times256$ photo must be divided into “road” and “other”. The road takes up $10\%$. A model always answers “other”. How many squares does it get right? What is the IoU of the road? A second model finds $80\%$ of the road and also marks as road $5\%$ of the rest: calculate the same measures.
>>> soluzione
**The first.** It gets $90\%$ of the squares right, and the IoU of the road is $0$: the share of right squares is misleading here.
---
**The second.** Road found $0.08$, false $0.05\cdot0.9=0.045$, road missed $0.02$. Right squares: $1-0.045-0.02=93.5\%$.
---
**The IoU.** $\tfrac{0.08}{0.08+0.045+0.02}=\tfrac{0.08}{0.145}\approx 0.55$. Between the two models the right squares differ by little, the IoU separates them clearly.
:::

## Did you get it? {#domande}

::: domanda Choice of the layers to reuse
You have two hundred photos of shells and a network trained on photos of every kind. Where does it pay to start?
(x) Keep the filter layers still and train the last. | Edges, textures and shapes serve for shells too; what remains is to learn how to read them.
( ) Keep the last layer still and train the first ones. | The last one speaks of the old classes: it is precisely the one to change.
( ) Retrain everything from random weights. | Millions of weights with two hundred photos: it would learn everything by heart.
:::

::: domanda Redundant map
Switching off a map the right answers stay the same. What can we conclude?
(x) On these data the others are enough to replace it. | It is a statement about the map and its companions, on these cases.
( ) The map can be deleted together with all those with the same result. | Several maps may cover for each other: together they count.
( ) The map rarely lights up. | It may light up often and repeat what the others say.
:::

::: domanda Reliability of a high accuracy
A network tells photos of cows and camels apart with $99\%$ success. You show it a cow on a beach and it answers “camel”. What is the most likely explanation?
( ) The network has too few layers. | More layers would use the same shortcut, perhaps better.
( ) One error in a hundred is normal, and this one happened. | It may be, and the kind of error suggests a cause to check.
(x) It has also learned the background: grass for cows, sand for camels. | In the data the background accompanied the label, and the network uses it.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- The filter layers build a description of the image, from edges to objects; the last layer reads it.
- A good description is reused: with few data we train only the last step.
- Switching off a map or covering a piece of the image says what an answer depends on.
- A network exploits every regularity in the data, including the irrelevant ones.
:::

**Before this lesson**: [Convolutional architectures](unit:reti-convoluzionali-3); [Data leakage and distribution shift](unit:impostazione-e-validazione-4).

**After this lesson**: [Variable importance and explanations](unit:spiegabilita-e-limiti-1); [Tokens and word vectors](unit:transformer-1).

**Further reading**: M. Zeiler, R. Fergus, “Visualizing and Understanding Convolutional Networks”, 2013; J. Zech and others, “Variable generalization performance of a deep learning model to detect pneumonia in chest radiographs”, *PLOS Medicine*, 2018; R. Geirhos and others, “ImageNet-trained CNNs are biased towards texture”, 2019.

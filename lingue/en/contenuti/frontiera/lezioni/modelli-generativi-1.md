---
unit: modelli-generativi-1
titolo: Generative models and classifiers
sottotitolo: Compressing a digit into two numbers, and then choosing the numbers at will
volume: Cogitastra, galaxy of data and AI
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Discrimination and generation
A network can say that this drawing is a $7$. Now ask it the opposite: draw a $7$ that nobody has ever written. The grids of eight squares by eight with seventeen shades outnumber the atoms of a galaxy, and almost all of them look like fog. How do we find, among them all, those that look like a digit?
:::

The possible grids are $17^{64}$, about $10^{78}$. The digits occupy a tiny and well-shaped corner of them: from one $7$ we go to another $7$ by small deformations. If we find a **map** of that corner, inventing becomes easy: it is enough to point at a place.

## The idea in words {#idea}

::: idea The description over the phone
You must get a friend to draw a digit over the phone, and you may tell them only **two numbers**. You agree beforehand, practising on hundreds of digits: you learn which two numbers to say, they learn what to draw when they hear them. With only two numbers you are forced to say the essential: “tall or short, open or closed”. When the agreement works, they can do without you: it is enough to choose two numbers at random and draw.
:::

Your part is called the **encoder**, theirs the **decoder**. The two numbers are the **code**, and the plane of the codes is also called the **latent space**.

The analogy has two limits.

- Two people would use words. Here the meaning of the two numbers is born from the training, and hardly ever corresponds to a quality with a name.
- The friend would notice a senseless message. The decoder draws something for **any** pair of numbers, even far from all those heard.

## The guided experiment {#esperimento}

::: previsione Interpolation between two codes
In the plane of the codes the centre of the $1$s and the centre of the $7$s are two distinct points. If we ask the decoder for the point halfway along the segment joining them, what does it draw?
( ) A $1$ and a $7$ superimposed, with halved tones.
( ) A $4$, which is halfway between $1$ and $7$.
(x) An intermediate figure, resembling whatever sits at that point of the plane.
( ) Fog.
>>> esito
The strip at the bottom of the laboratory shows eight steps of the way: the stem tilts, the stroke at the top appears. Along the road we cross the area of another digit, the $8$, and we see its trace. The plane is a map of shapes, and between two cities we pass through whatever villages there are.
:::

::: laboratorio genera
{"vista":"piano","x":0.4,"y":0.9,"da":1,"a":7}
---
Tap the plane where the digits are thick, then in an empty area, then very far from the centre. When do you stop recognising a digit?
:::

With two numbers much is lost. On two hundred new digits the mean error per square is $0.037$; whoever always draws the average digit is wrong by $0.073$. Halfway, with $64$ tones reduced to $2$.

## The formalism {#formalismo}

::: lettura An hourglass
{"w":416,"h":178,"items":[{"t":"rect","p":[18,48,88,88],"c":"muted","r":2,"vuoto":true},{"t":"rect","p":[40.5,48.5,10,10],"c":"force","r":1},{"t":"rect","p":[51.5,48.5,10,10],"c":"force","r":1},{"t":"rect","p":[62.5,48.5,10,10],"c":"force","r":1},{"t":"rect","p":[73.5,48.5,10,10],"c":"force","r":1},{"t":"rect","p":[29.5,59.5,10,10],"c":"force","r":1},{"t":"rect","p":[40.5,59.5,10,10],"c":"force","r":1},{"t":"rect","p":[73.5,59.5,10,10],"c":"force","r":1},{"t":"rect","p":[84.5,59.5,10,10],"c":"force","r":1},{"t":"rect","p":[29.5,70.5,10,10],"c":"force","r":1},{"t":"rect","p":[84.5,70.5,10,10],"c":"force","r":1},{"t":"rect","p":[29.5,81.5,10,10],"c":"force","r":1},{"t":"rect","p":[84.5,81.5,10,10],"c":"force","r":1},{"t":"rect","p":[29.5,92.5,10,10],"c":"force","r":1},{"t":"rect","p":[84.5,92.5,10,10],"c":"force","r":1},{"t":"rect","p":[29.5,103.5,10,10],"c":"force","r":1},{"t":"rect","p":[84.5,103.5,10,10],"c":"force","r":1},{"t":"rect","p":[29.5,114.5,10,10],"c":"force","r":1},{"t":"rect","p":[40.5,114.5,10,10],"c":"force","r":1},{"t":"rect","p":[73.5,114.5,10,10],"c":"force","r":1},{"t":"rect","p":[84.5,114.5,10,10],"c":"force","r":1},{"t":"rect","p":[40.5,125.5,10,10],"c":"force","r":1},{"t":"rect","p":[51.5,125.5,10,10],"c":"force","r":1},{"t":"rect","p":[62.5,125.5,10,10],"c":"force","r":1},{"t":"rect","p":[73.5,125.5,10,10],"c":"force","r":1},{"t":"poly","pts":[[118,44],[184,78],[184,106],[118,140]],"close":true,"c":"force2","w":2.6,"parte":"c"},{"t":"text","p":[148,97],"s":"c","size":19,"c":"force2","i":true,"parte":"c"},{"t":"circle","p":[206,80,9],"c":"accent","parte":"z"},{"t":"circle","p":[206,104,9],"c":"accent","parte":"z"},{"t":"poly","pts":[[228,78],[294,44],[294,140],[228,106]],"close":true,"c":"force3","w":2.6,"parte":"d"},{"t":"text","p":[264,97],"s":"g","size":19,"c":"force3","i":true,"parte":"d"},{"t":"rect","p":[310,48,88,88],"c":"muted","r":2,"vuoto":true},{"t":"rect","p":[332.9,48.9,9.3,9.3],"c":"force3","r":1,"parte":"d"},{"t":"rect","p":[343.9,48.9,9.3,9.3],"c":"force3","r":1,"parte":"d"},{"t":"rect","p":[354.9,48.9,9.3,9.3],"c":"force3","r":1,"parte":"d"},{"t":"rect","p":[365.9,48.9,9.3,9.3],"c":"force3","r":1,"parte":"d"},{"t":"rect","p":[321.9,59.9,9.3,9.3],"c":"force3","r":1,"parte":"d"},{"t":"rect","p":[332.9,59.9,9.3,9.3],"c":"force3","r":1,"parte":"d"},{"t":"rect","p":[365.9,59.9,9.3,9.3],"c":"force3","r":1,"parte":"d"},{"t":"rect","p":[376.9,59.9,9.3,9.3],"c":"force3","r":1,"parte":"d"},{"t":"rect","p":[321.9,70.8,9.3,9.3],"c":"force3","r":1,"parte":"d"},{"t":"rect","p":[376.9,70.8,9.3,9.3],"c":"force3","r":1,"parte":"d"},{"t":"rect","p":[321.9,81.8,9.3,9.3],"c":"force3","r":1,"parte":"d"},{"t":"rect","p":[376.9,81.8,9.3,9.3],"c":"force3","r":1,"parte":"d"},{"t":"rect","p":[321.9,92.8,9.3,9.3],"c":"force3","r":1,"parte":"d"},{"t":"rect","p":[376.9,92.8,9.3,9.3],"c":"force3","r":1,"parte":"d"},{"t":"rect","p":[321.9,103.8,9.3,9.3],"c":"force3","r":1,"parte":"d"},{"t":"rect","p":[376.9,103.8,9.3,9.3],"c":"force3","r":1,"parte":"d"},{"t":"rect","p":[321.9,114.8,9.3,9.3],"c":"force3","r":1,"parte":"d"},{"t":"rect","p":[332.9,114.8,9.3,9.3],"c":"force3","r":1,"parte":"d"},{"t":"rect","p":[365.9,114.8,9.3,9.3],"c":"force3","r":1,"parte":"d"},{"t":"rect","p":[376.9,114.8,9.3,9.3],"c":"force3","r":1,"parte":"d"},{"t":"rect","p":[332.9,125.8,9.3,9.3],"c":"force3","r":1,"parte":"d"},{"t":"rect","p":[343.9,125.8,9.3,9.3],"c":"force3","r":1,"parte":"d"},{"t":"rect","p":[354.9,125.8,9.3,9.3],"c":"force3","r":1,"parte":"d"},{"t":"rect","p":[365.9,125.8,9.3,9.3],"c":"force3","r":1,"parte":"d"},{"t":"text","p":[62,32],"s":"64 tones","size":15,"c":"force"},{"t":"text","p":[206,56],"s":"2 numbers","size":15,"c":"accent","parte":"z"},{"t":"text","p":[354,32],"s":"rebuilt","size":15,"c":"force3","parte":"d"},{"t":"text","p":[148,166],"s":"encoder","size":15,"c":"force2","parte":"c"},{"t":"text","p":[264,166],"s":"decoder","size":15,"c":"force3","parte":"d"}]}
---
The encoder $c$ reduces $x$ to a code $z$ with few numbers, the decoder $g$ opens it up again. They are trained together, asking that the output resemble the input.

$$\min\;\frac1n\sum_i\big\lVert x_i-\parte{d}{g}\big(\parte{c}{c}(x_i)\big)\big\rVert^2,\qquad \parte{z}{z=c(x)}$$

[c] encoder : a network that narrows, from $64$ to $2$ numbers
[z] code : the neck of the hourglass; the narrower it is, the more the network must choose what to keep
[d] decoder : a network that widens, from $2$ to $64$; on its own it is already a machine that invents
:::

No labels: the right answer is the input itself. If $c$ and $g$ are linear we find again the projection onto the first principal components. With activations the plane can be curved.

**A model that generates** needs one more thing: knowing which codes to choose. The hourglass leaves holes in the plane where nobody has checked what gets drawn. The remedy is to ask that the codes be arranged like a known distribution, easy to draw from.

**The variational hourglass** encodes every example with a small **bell**, of centre $\mu(x)$ and width $\sigma(x)$, draws $z$ from there, and pays a fine if those bells move away from a single standard bell:

$$\lVert x-g(z)\rVert^2+\beta\,\sum_j\tfrac12\big(\mu_j^2+\sigma_j^2-1-\ln\sigma_j^2\big),\qquad z=\mu+\sigma\,\epsilon.$$

The fine is the divergence between two bells. The first term wants well-separated codes, the second squeezes them around the origin: what comes out is a plane without holes, in which nearby points give similar drawings. To invent we draw $z$ from the standard bell and calculate $g(z)$.

::: legge Discriminative models and generative models
A model that **discriminates** learns $P(y\mid x)$: given the image, the class. A model that **generates** learns $P(x)$, or $P(x\mid y)$: which images exist, and how often. With the second and Bayes' rule we obtain the first as well.
:::

Generating is much harder. To tell two species of flowers apart a boundary is enough; to draw one we must know everything a flower can be.

::: approfondimento From autoencoders to variational models
Networks that copy their own input through a bottleneck were studied already in the eighties. In $2006$ Geoffrey Hinton and Ruslan Salakhutdinov showed that, with many layers, they summarise images and documents better than principal components. The version with the bells is from $2013$, by Diederik Kingma and Max Welling: it connected networks to Bayesian statistics, and gave for the first time a simple way of training generators with backpropagation. An hourglass of this kind still sits inside many programs that create images.
:::

## The proofs {#dimostrazione}

**The fine between two bells.** In one dimension, with $q$ of mean $\mu$ and width $\sigma$, and $p$ standard:

$$D(q\Vert p)=\mathbb E_q\Big[-\ln\sigma-\frac{(z-\mu)^2}{2\sigma^2}+\frac{z^2}2\Big]=-\ln\sigma-\frac12+\frac{\mu^2+\sigma^2}2,$$

because $\mathbb E_q[(z-\mu)^2]=\sigma^2$ and $\mathbb E_q[z^2]=\mu^2+\sigma^2$. It is zero only if $\mu=0$ and $\sigma=1$. $\square$

**Letting the gradient pass through chance.** If $z$ were drawn from a bell with parameters $\mu,\sigma$, the derivative with respect to them would make no sense along a draw. Writing $z=\mu+\sigma\epsilon$, with $\epsilon$ drawn from a fixed bell, we have $\tfrac{\partial z}{\partial\mu}=1$ and $\tfrac{\partial z}{\partial\sigma}=\epsilon$: chance is an input like the others, and the gradient passes beside it. $\square$

**Linear hourglass and principal components.** With $c$ and $g$ linear and a code of $k$ numbers, $g(c(x))$ lies in a subspace of dimension $k$. Among the points of a subspace the nearest to $x$ is its projection, and the subspace that makes the sum of the squared distances smallest is that of the first $k$ principal components. The network finds that subspace, with axes that are in general different. $\square$

## Worked examples {#esempi}

::: esempio Size of the image space
How many different grids of eight squares by eight can be written with seventeen shades? And with images of $256\times256$ dots in three colours and $256$ shades, how many decimal digits does the number of possibilities have?

**The small ones.** $17^{64}=10^{64\cdot\log_{10}17}=10^{64\cdot1.230}\approx 10^{78.7}$.

**The large ones.** $256^{196\,608}$, that is $196\,608\cdot2.408\approx 473\,000$ digits.

**The reading.** Drawing a face at random from these is impossible. A generator narrows the search to a few hundred well-arranged numbers.
:::

::: esempio Kullback-Leibler divergence of a code
An example is encoded with $\mu=(1.2;-0.5)$ and $\sigma=(0.4;1)$. What is the fine, with $\beta=1$?

**First coordinate.** $\tfrac12(1.44+0.16-1-\ln0.16)=\tfrac12(0.6+1.833)\approx 1.216$.

**Second.** $\tfrac12(0.25+1-1-0)=0.125$. **In all** $1.34$ nats.

**The reading.** The first coordinate carries precise information far from the centre, and pays for it. The second says little and costs little.
:::

::: esempio Classification with generative models
A generator for each class gives an image $P(x\mid\text{cat})=2\cdot10^{-6}$ and $P(x\mid\text{lynx})=5\cdot10^{-6}$. In the park cats are twenty times more than lynxes. What do we conclude?

**Bayes.** The weights are $2\cdot20=40$ and $5\cdot1=5$: cat with probability $\tfrac{40}{45}\approx 89\%$.

**The reading.** The image looks more like a lynx. The rarity of lynxes weighs more.
:::

```python An hourglass with a single number
from random import Random

r = Random(7)
data = []
for _ in range(300):
    t = r.gauss(0, 1)
    data.append([2 * t + r.gauss(0, 0.1), -t + r.gauss(0, 0.1), 0.5 * t + r.gauss(0, 0.1)])

c = [0.1, 0.1, 0.1]
g = [0.1, 0.2, 0.1]

def error():
    s = 0
    for x in data:
        z = sum(a * b for a, b in zip(c, x))
        s += sum((b * z - v) ** 2 for b, v in zip(g, x))
    return s / len(data)

print(f"{error():.3f}")
for step in range(2000):
    dc, dg = [0.0] * 3, [0.0] * 3
    for x in data:
        z = sum(a * b for a, b in zip(c, x))
        e = [b * z - v for b, v in zip(g, x)]
        s = sum(p * q for p, q in zip(e, g))
        dg = [d + 2 * p * z for d, p in zip(dg, e)]
        dc = [d + 2 * s * v for d, v in zip(dc, x)]
    c = [a - 0.02 * d / 300 for a, d in zip(c, dc)]
    g = [a - 0.02 * d / 300 for a, d in zip(g, dg)]
print(f"{error():.3f}")
print([round(v / g[1], 2) for v in g])
print([round(b * 1.0, 2) for b in g], "<- code 1")
>>> uscita
5.470
0.020
[-1.99, 1.0, -0.5]
[0.88, -0.44, 0.22] <- code 1
```

Three numbers per example, only one in the code. The network finds the direction $(2,-1,0.5)$ along which the data really vary: the third line shows it divided by the second coordinate. The last line is an invented example, the one with code $1$.

## Common mistakes {#errori}

::: errore Code space without structure
A plain hourglass can open up again the codes it has seen. In between there may be areas never tried, where the drawing makes no sense. To generate we need a rule about which codes to draw, and a training that fills the holes.
:::

::: errore Meaning attributed to the axes
In the plane of the digits it is tempting to say “the first number is the slant”. Retraining with other starting weights the plane may rotate, be reflected, be deformed. What counts is who is near whom.
:::

::: errore Mean of the possibilities and squared error
Whoever minimises the squared error draws the **mean** of the possibilities compatible with the code, and a mean of many digits is blurred. The defect comes from the measure of the error, more than from the network.
:::

## Exercises {#esercizi}

::: esercizio Parameters of an autoencoder [base]
The laboratory's network has layers $64$, $40$, $2$, $40$, $64$. How many weights does it have, thresholds included? How many does somebody use who only wants to invent?
>>> soluzione
**The encoder.** $40\cdot65+2\cdot41=2682$. **The decoder.** $40\cdot3+64\cdot41=2744$.
---
**In all** $5426$. To invent, the decoder is enough.
:::

::: esercizio Code with zero penalty [base]
Which code pays zero fine? How much do we pay for $\mu=0$ and $\sigma=0.1$? And for $\mu=3$, $\sigma=1$?
>>> soluzione
**Zero** for $\mu=0$, $\sigma=1$: a code equal for everyone, which tells nothing.
---
**Narrow.** $\tfrac12(0.01-1+4.605)\approx 1.81$. **Far.** $\tfrac12\cdot9=4.5$.
:::

::: esercizio Weight of the penalty [medio]
What happens to the drawings and to the plane if $\beta$ is almost zero? And if it is enormous? How would you choose $\beta$?
>>> soluzione
**Almost zero.** The bells shrink to points and move apart: faithful drawings, holes in the plane, bad inventions.
---
**Enormous.** All the codes become the same standard bell: the decoder receives no news and always draws the average digit.
---
**The choice.** We look at both things on data kept aside: how well we rebuild, and how believable are the drawings born from drawn codes.
:::

::: esercizio Anomaly detection with an autoencoder [medio]
An hourglass is trained on sounds of a healthy engine. How would you use it to notice a fault, without ever having recorded one? What risk do you run if the bottleneck is too wide?
>>> soluzione
**The use.** We pass the new sound through and measure the reconstruction error. A healthy engine is rebuilt well; a fault contains shapes never seen, and the error grows. The threshold is chosen on healthy sounds kept aside.
---
**The risk.** With a wide bottleneck the network learns to copy anything, faults included, and the error stays low.
:::

::: esercizio Optimal reconstruction with two possibilities [avanzato]
Given a code $z$, half of the compatible images have a certain square at $1$ and half at $0$. What value does a network that minimises the squared error draw? And one that minimises the absolute error? And one that must give a **probability** for every value? What does it teach about blurred images?
>>> soluzione
**Squared.** $\tfrac12(v-1)^2+\tfrac12v^2$ is smallest at $v=\tfrac12$: grey, which no true image has.
---
**Absolute.** $\tfrac12|v-1|+\tfrac12|v|=\tfrac12$ for every $v$ between $0$ and $1$: indifferent.
---
**With probabilities** the answer is “half and half”, and by **drawing** we get a sharp square, $0$ or $1$.
---
**The lesson.** Sharpness comes back when the model describes a distribution and draws a case from it, instead of giving its mean.
:::

## Did you get it? {#domande}

::: domanda Function of the bottleneck
What forces the hourglass to learn something useful, instead of copying the input?
(x) The bottleneck. | With few numbers available only what serves to tell the examples apart survives.
( ) The labels of the examples. | Here there are no labels: the answer is the input.
( ) The number of layers. | A deep network without a bottleneck can still copy.
:::

::: domanda Code far from the data
You ask the decoder for the code $(9,-9)$, while all the examples lie between $-3$ and $3$. What do you get?
( ) The digit nearest to that point. | The decoder ignores the examples: it simply calculates.
(x) Some drawing or other, on which nobody has ever checked the network. | The network always gives an output; far from the examples there is no guarantee at all.
( ) An error: the point is off the map. | The function $g$ is defined everywhere.
:::

::: domanda Discriminative model and generation
A model perfectly tells photographs of cats and dogs apart. Can we get a cat generator out of it?
( ) Yes, by inverting the network. | A great many images, almost all fog, receive “cat” with high confidence.
( ) Yes, by choosing the image with the highest probability. | We often get strange textures, which convince only the network.
(x) No: it knows the boundary between the two classes, and ignores what true images are like. | To generate we need a model of $P(x)$, much richer than a boundary.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- An hourglass compresses an example into a few numbers and rebuilds it; the decoder, on its own, invents.
- Nearby codes give similar drawings, and between two examples we can walk.
- To draw good codes we push them to arrange themselves like a bell, without holes.
- Generating requires knowing what the whole world of the examples is like, much more than a boundary.
:::

**Data**: E. Alpaydin, C. Kaynak, *Optical Recognition of Handwritten Digits*, UCI Machine Learning Repository, CC BY 4.0 licence.

**Before this lesson**: [The artificial neuron and universal approximation](unit:gradiente-e-retropropagazione-1); [Principal components and eigenvectors](unit:analisi-delle-componenti-principali-2).

**After this lesson**: [Learning of a distribution](unit:modelli-generativi-2).

**Further reading**: D. Kingma, M. Welling, “Auto-Encoding Variational Bayes”, 2013; G. Hinton, R. Salakhutdinov, “Reducing the Dimensionality of Data with Neural Networks”, *Science*, 2006; S. Prince, *Understanding Deep Learning*, chapters 14 and 17.

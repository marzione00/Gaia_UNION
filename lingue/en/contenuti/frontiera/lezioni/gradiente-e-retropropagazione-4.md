---
unit: gradiente-e-retropropagazione-4
titolo: Deep networks and gradient stability
sottotitolo: Why thirty layers stop learning, and three remedies that changed everything
volume: Cogitastra, galaxy of data and AI
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Degradation of very deep networks
Take a network of $20$ layers that recognises images well, and add another $36$. The deeper network can do everything the first one did: the new layers only have to copy their input. Yet in $2015$, with the same method, the $56$-layer network got more wrong, even on images **already seen**. How is that possible?
:::

If it gets the data seen wrong, the trouble lies in the training: the right weights exist and the descent misses the target. We must look at what happens to the signal as it crosses the layers, and to the gradient as it comes back.

## The idea in words {#idea}

::: idea The telephone game
Thirty people in a row pass a sentence on by voice. If each speaks slightly more softly than the one before, the last hears silence. If each speaks slightly louder, the last hears incomprehensible shouting. To reach the end every passage must keep the volume almost exactly. Or we need a slip of paper passed from hand to hand with the original sentence, to which each adds a word.
:::

The volume is kept by choosing the starting weights well and by correcting it at every layer. The slip of paper is the **shortcut**: the input of every layer passes beside the layer and is added to its output.

The analogy has two limits.

- In the network the message runs both ways. The volume must be kept on the way out and also on the way back, where the derivatives travel.
- People garble at random. Layers transform the signal for a purpose, and the weights change while the network learns.

## The guided experiment {#esperimento}

::: previsione Initial weight scale and depth
Thirty layers with $\tanh$ receive starting weights of the right spread, and a gradient of size $0.16$ reaches the first layer. We start again with weights $20\%$ narrower. What is the gradient at the first layer now?
( ) About $0.13$, $20\%$ less.
( ) About $0.08$, half.
(x) Less than a hundredth of what it was.
( ) The same: the $\tanh$ corrects by itself.
>>> esito
It falls to $0.0007$, more than two hundred times less. The $20\%$ is lost at **every** layer, and $0.8^{30}\approx 0.001$. With halved weights we reach $8\cdot10^{-10}$: the first layer stays still for ever.
:::

::: laboratorio neuroni
{"vista":"profonda","scelte":[{"nome":"hyperbolic tangent","attivazione":"tanh","scala":1},{"nome":"ramp","attivazione":"relu","scala":1.4},{"nome":"logistic","attivazione":"sigmoide","scala":1}]}
---
For every activation look for the spread that keeps the two curves in the light band. Then switch on the shortcuts and repeat with a wrong spread.
:::

With the logistic no reasonable spread saves the gradient: $10^{-19}$ reaches the first layer. With the shortcuts all three activations work, even with narrow weights.

## The formalism {#formalismo}

**The product that decides.** The gradient at the first layer is a product with one factor per layer: weights and slopes of the activation. If the factors are worth $\rho$ on average, after $L$ layers we have $\rho^L$. With $\rho<1$ the gradient **vanishes**, with $\rho>1$ it **explodes**.

**The right start.** A layer receives $n$ inputs with independent random weights, of mean zero and variance $\sigma^2$. Then

$$\mathbb E[z^2]=n\sigma^2\,\mathbb E[a^2].$$

For activations that near zero are almost the line $a=z$, such as $\tanh$, we choose $\sigma^2=\tfrac1n$. For the ramp, which switches off half the values, $\sigma^2=\tfrac2n$.

::: lettura The shortcut
{"w":432,"h":162,"items":[{"t":"text","p":[24,124],"s":"a","size":20,"c":"ax","i":true},{"t":"arrow","p":[36,118,92,118],"c":"ax","w":2.4},{"t":"rect","p":[94,92,182,52],"c":"force","r":6,"vuoto":true,"parte":"f"},{"t":"text","p":[185,116],"s":"two layers with weights","size":15,"c":"force","parte":"f"},{"t":"text","p":[185,135],"s":"F(a)","size":16,"c":"force","i":true,"parte":"f"},{"t":"arrow","p":[277,118,318,118],"c":"force","w":2.4,"parte":"f"},{"t":"circle","p":[334,118,15],"c":"accent","vuoto":true,"w":2.4,"parte":"s"},{"t":"text","p":[334,125],"s":"+","size":22,"c":"accent","parte":"s"},{"t":"arrow","p":[350,118,404,118],"c":"accent","w":2.6,"parte":"s"},{"t":"text","p":[382,106],"s":"a + F(a)","size":16,"c":"accent","i":true,"parte":"s"},{"t":"poly","pts":[[60,118],[60,40],[334,40],[334,94]],"c":"force2","w":2.6,"parte":"i"},{"t":"arrow","p":[334,76,334,101],"c":"force2","w":2.6,"parte":"i"},{"t":"text","p":[197,30],"s":"the input, just as it is","size":15,"c":"force2","parte":"i"}]}
---
A block calculates a **correction** and adds it to its input.

$$\parte{s}{a^{(k+1)}}=\parte{i}{a^{(k)}}+\parte{f}{F_k\big(a^{(k)}\big)}$$

[i] input : it passes intact; along this path the gradient comes back multiplied by $1$
[f] correction : what the block has learned to add; if it is zero the block copies
[s] output : it has the same size as the input, and can enter the next block
:::

Differentiating we find $\tfrac{\partial a^{(k+1)}}{\partial a^{(k)}}=I+F_k'$: even if $F_k'$ is tiny, the factor stays close to $1$. Copying the input, which for an ordinary layer is a hard task, becomes the starting point.

**Normalisation.** The volume can be corrected at every layer while the network learns. **Layer normalisation** takes the values $z_1,\dots,z_n$ of a layer for **one** example, removes the mean $\mu$, divides by the deviation $s$, and then lets the network choose scale and offset:

$$\hat z_i=\gamma_i\,\frac{z_i-\mu}{s}+\beta_i.$$

**Batch normalisation** does the same calculation for every neuron, over the examples of the batch. It works very well with images; it depends, however, on who happens to be in the same batch.

**Switching off at random.** A large network can learn by heart. **Dropout** switches off every neuron with probability $p$ at every training step, and divides the others by $1-p$. No neuron can count on the presence of another. In normal use they are all left on.

| remedy | what it preserves | when it acts |
|---|---|---|
| starting weights | the volume, at the start | once |
| ramp | the slope, which is $1$ on one side | always |
| normalisation | the volume, layer by layer | at every step |
| shortcut | a direct path for signal and gradient | always |

::: approfondimento Residual networks, 2015
The $56$-layer network worse than the $20$-layer one opens the paper by Kaiming He, Xiangyu Zhang, Shaoqing Ren and Jian Sun that introduced shortcuts. With them depth became an advantage again: a network of $152$ layers won that year's ImageNet recognition contest, with an error of $3.57\%$ on the top five answers. Batch normalisation is from the same year, by Sergey Ioffe and Christian Szegedy. The same sum of input and correction is found today in every network that writes texts.
:::

## The proofs {#dimostrazione}

**The volume of a layer.** Let $z=\sum_iw_ia_i$, with weights independent of each other and of the inputs, of mean zero. In the square the mixed terms $w_iw_ja_ia_j$ have mean zero. What remains is $\sum_i\mathbb E[w_i^2]\,\mathbb E[a_i^2]=n\sigma^2\,\mathbb E[a^2]$. $\square$

**The two of the ramp.** The distribution of $z$ is symmetric, because that of the weights is. So half the mean square comes from the positive values: $\mathbb E[\max(0,z)^2]=\tfrac12\mathbb E[z^2]$. Going from one layer to the next the mean square is multiplied by $\tfrac{n\sigma^2}2$, which is $1$ if $\sigma^2=\tfrac2n$. $\square$

**The logistic always loses.** $\sigma'(z)=p(1-p)\le\tfrac14$, with equality for $p=\tfrac12$. With weights of volume $1$ every layer removes at least three quarters of the size: after thirty layers at most $4^{-30}\approx 9\cdot10^{-19}$ is left. $\square$

**The paths of a network with shortcuts.** In one dimension, with $f_k=F_k'$,

$$\prod_{k=1}^L(1+f_k)=1+\sum_kf_k+\sum_{j<k}f_jf_k+\dots$$

There are $2^L$ terms, one for every choice of blocks crossed. The first is $1$ in any case: it is the path that skips everything. If the $f_k$ are independent with mean zero and variance $s^2$, the mean square of the product is $(1+s^2)^L$. Without shortcuts it would be $s^{2L}$. $\square$

**Switching off without shifting the mean.** With probability $1-p$ the neuron passes on $\tfrac a{1-p}$, otherwise $0$: on average $(1-p)\tfrac a{1-p}=a$. $\square$

## Worked examples {#esempi}

::: esempio Initial standard deviation for the ReLU
A layer has $256$ inputs and the ramp. With what deviation do we draw the weights? What happens after $20$ layers if we use $\tfrac1{16}$ instead?

**The right choice.** $\sqrt{\tfrac2{256}}\approx 0.088$.

**With $\tfrac1{16}$** we have $n\sigma^2=\tfrac{256}{256}=1$: the mean square is halved at every layer, and after twenty it is $2^{-20}$. The size is $2^{-10}\approx 0.001$.

**The reading.** Between $0.088$ and $0.0625$ there is a difference that looks harmless. Multiplied over twenty layers it is worth a factor of a thousand.
:::

::: esempio Normalisation of four values
A layer produces $2$, $4$, $6$, $8$. What does layer normalisation make of them, with $\gamma=1$ and $\beta=0$? And if all the values were ten times larger?

**Mean and deviation.** $\mu=5$, $s=\sqrt{\tfrac{9+1+1+9}4}=\sqrt5\approx 2.236$.

**The new values.** $-1.342$, $-0.447$, $0.447$, $1.342$.

**Ten times as much.** Mean and deviation grow ten times and the result is identical: the volume of the input is erased.
:::

::: esempio Paths of a residual network
A network with shortcuts has $10$ blocks. How many paths does it have from input to output? How many are left if, once trained, we remove one block? And in a network without shortcuts?

**The paths.** Every block is either crossed or skipped: $2^{10}=1024$.

**Without one block** the paths that skipped it remain, $2^9=512$. Without shortcuts there is one path, and breaking it loses everything.

**The reading.** A network with shortcuts resembles a group of many networks of different depths, voting together.
:::

```python The volume, layer after layer
from math import sqrt, tanh
from random import Random

def cross(f, spread, shortcut=False, n=60, L=40):
    r = Random(5)
    a = [r.gauss(0, 1) for _ in range(n)]
    story = []
    for k in range(1, L + 1):
        s = spread / sqrt(n)
        z = [f(sum(r.gauss(0, s) * v for v in a)) for _ in range(n)]
        a = [u + v / sqrt(L) for u, v in zip(a, z)] if shortcut else z
        if k % 10 == 0:
            story.append(sqrt(sum(v * v for v in a) / n))
    return " ".join(f"{v:8.1e}" for v in story)

def ramp(z):
    return max(0.0, z)

print(cross(tanh, 0.7))
print(cross(tanh, 1.0))
print(cross(ramp, 1.0))
print(cross(ramp, sqrt(2)))
print(cross(tanh, 0.7, True))
>>> uscita
 1.5e-02  3.7e-04  1.2e-05  4.0e-07
 2.3e-01  1.5e-01  1.4e-01  1.4e-01
 3.5e-02  5.5e-04  3.7e-05  1.0e-06
 1.1e+00  5.6e-01  1.2e+00  1.0e+00
 1.1e+00  1.2e+00  1.2e+00  1.2e+00
```

Every row gives the size of the signal after $10$, $20$, $30$ and $40$ layers. The first and third die out, the second and fourth hold, the last uses the same spread as the first and the shortcuts keep it alive.

## Common mistakes {#errori}

::: errore Vanishing gradient mistaken for a minimum
A loss that stands still may mean that the first layers receive a gradient of $10^{-15}$. We look at the size of the gradient **layer by layer**, before concluding that the network has learned everything.
:::

::: errore Dropout active at prediction time
Random switching off serves for learning. If it stays on afterwards, the same question gets a different answer each time. The same holds for batch normalisation, which in use relies on means already fixed.
:::

::: errore Sum of incompatible dimensions
The shortcut adds the input and output of the block: they must have the same shape. When a block changes the number of values, the shortcut too needs a small matrix to adapt it.
:::

## Exercises {#esercizi}

::: esercizio Gradient attenuation [base]
Every layer multiplies the gradient by $0.9$. How much is left after $50$ layers? And if the factor is $1.1$?
>>> soluzione
**With $0.9$.** $0.9^{50}\approx 0.0052$.
---
**With $1.1$.** $1.1^{50}\approx 117$. Between the two cases the ratio is over twenty thousand.
:::

::: esercizio Computation of dropout [base]
A layer passes on $(2,4,6)$ and dropout is used with $p=0.5$. What comes out if only the second is switched off? What is the mean of the sum of the three outputs?
>>> soluzione
**The outputs.** Those that remain are divided by $0.5$: $(4,0,12)$.
---
**On average** every output keeps its value, so the sum is $12$, as without switching anything off.
:::

::: esercizio Attenuation with an unsuitable initialisation [medio]
With the ramp and $\sigma^2=\tfrac1n$, after how many layers is the size reduced a thousand times? And with the logistic, counting one quarter per layer?
>>> soluzione
**The ramp.** The mean square is halved, so the size is divided by $\sqrt2$: it takes $\tfrac{\ln1000}{\ln\sqrt2}\approx 20$ layers.
---
**The logistic.** $\tfrac{\ln1000}{\ln4}\approx 5$ layers. That is why deep networks have given it up in the hidden layers.
:::

::: esercizio Invariance of layer normalisation [medio]
Show that layer normalisation gives the same result for $z$ and for $cz+d$, with $c>0$. What does it mean for the weights of the preceding layer? And why then do we add $\gamma$ and $\beta$?
>>> soluzione
**The calculation.** The mean becomes $c\mu+d$ and the deviation $cs$: $\tfrac{cz_i+d-c\mu-d}{cs}=\tfrac{z_i-\mu}s$.
---
**The weights.** Multiplying all the weights and thresholds of the layer by $c$ leaves the output the same: the direction counts, the length is free.
---
**Scale and offset.** Without them every layer would be forced to have mean $0$ and deviation $1$. This way the network can recover the scale it needs, with two numbers per neuron that are easy to learn.
:::

::: esercizio Scale of the residual blocks [avanzato]
In a network with $L$ shortcut blocks every correction is multiplied by $\tfrac1{\sqrt L}$ before the sum. If the derivatives of the corrections have mean zero and variance $1$, how much can the size of the gradient grow, whatever $L$ is? And without that dose?
>>> soluzione
**With the dose** the variance of every factor is $\tfrac1L$, and the mean square is $\big(1+\tfrac1L\big)^L$.
---
**The limit.** That sequence grows towards $e$: the size stays below $\sqrt e\approx 1.65$ at any depth.
---
**Without the dose** the mean square is $2^L$. With thirty blocks the size grows $2^{15}\approx 33\,000$ times: that is why shortcuts always come with a normalisation or a small dose.
:::

## Did you get it? {#domande}

::: domanda Training error and depth
You add twenty layers and the error grows **on the training data**. What is the right diagnosis?
(x) The descent struggles to find good weights. | A solution at least as good as the previous one exists: the new layers only have to copy.
( ) More data are needed. | More data help on new cases, here the problem is already on those seen.
( ) The network is learning by heart. | In that case the error on the data seen would fall.
:::

::: domanda Function of the residual connection
What does the sum $a+F(a)$ guarantee when the weights of $F$ are almost zero?
( ) The block stops learning. | The gradient arrives, and the weights of $F$ can grow if needed.
( ) The block produces zero. | It produces its input: copying is different from being silent.
(x) Signal and gradient pass almost intact. | The factor of the way back is $1+F'$, close to one.
:::

::: domanda Weight scale and layer width
You double the number of neurons in every layer and leave the deviation of the starting weights the same. What happens to the signal, with many layers?
( ) Nothing: every neuron works on its own. | Every neuron adds up all those of the layer before, and now there are twice as many.
(x) It grows at every layer, until it explodes or saturates. | The mean square is multiplied by $n\sigma^2$, which has doubled: the deviation must be reduced by $\sqrt2$.
( ) It dies out. | The sum has more terms, so the volume rises.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- Crossing many layers, signal and gradient are multiplied by a factor at every passage, and a factor slightly different from one is enough to wipe them out or blow them up.
- The starting weights have variance $\tfrac1n$ with $\tanh$ and $\tfrac2n$ with the ramp.
- Normalisation puts the volume right at every layer; the shortcut lets the input pass beside the block.
- If the error grows on the data seen, the problem is the training.
:::

**Before this lesson**: [Training algorithms](unit:gradiente-e-retropropagazione-3).

**After this lesson**: [Discrete convolution](unit:reti-convoluzionali-1); [Block architecture](unit:transformer-3); [Ansatz and parameter-shift rule](unit:metodi-variazionali-vqe-e-qaoa-2).

**Further reading**: K. He, X. Zhang, S. Ren, J. Sun, “Deep Residual Learning for Image Recognition”, 2015; X. Glorot, Y. Bengio, “Understanding the difficulty of training deep feedforward neural networks”, 2010; N. Srivastava and others, “Dropout”, *JMLR*, 2014.

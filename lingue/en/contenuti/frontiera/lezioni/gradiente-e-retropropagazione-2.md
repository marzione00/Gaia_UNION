---
unit: gradiente-e-retropropagazione-2
titolo: The backpropagation algorithm
sottotitolo: One pass forwards, one backwards, and every weight knows its share of the blame
volume: Cogitastra, galaxy of data and AI
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Derivatives with respect to a million weights
A network has a million weights and answers badly. To know how to change one weight we can move it very slightly, redo the whole computation and see whether the error goes down. With a million weights that is a million complete computations, for **a single** step of descent. Can we do better?
:::

Yes, and by a lot. With one pass forwards and one backwards we get all the derivatives together, at a price comparable to two or three computations. The method is called **backpropagation**, and it is the chain rule applied in good order.

## The idea in words {#idea}

::: idea The dish with too much salt
A dish comes back to the kitchen: too much salt. The head chef asks the sauce how much it weighed in, the sauce asks the stock, the stock asks the salt. At each passage the blame is **multiplied** by how much that passage amplifies: if one more gram in the stock puts half a gram in the dish, half the reproach reaches the stock. Whoever contributed along two paths receives two reproaches, which **add up**.
:::

The analogy has two limits.

- Blame here has a sign. A negative derivative says that increasing that weight would make the error go **down**.
- The derivative holds for small moves. Doubling a weight may have an effect different from the one predicted.

## The guided experiment {#esperimento}

::: previsione Comparison of the derivatives of two weights
A logistic neuron receives $x_1=2$ and $x_2=1$, with weights $w_1=1$, $w_2=-1$ and threshold $0$. The right answer was $0$, and the error is the square of the gap. Which derivative is largest in absolute value?
(x) The one with respect to $w_1$.
( ) The one with respect to $w_2$.
( ) The one with respect to the threshold.
( ) They are equal, because the sum treats them the same way.
>>> esito
Up to the sum the three paths carry the same value, $0.287$. The last stretch multiplies by the input: $2$ for $w_1$, $1$ for $w_2$, and the threshold receives the value as it is. We get $0.575$, $0.287$ and $0.287$.
:::

::: laboratorio neuroni
{"vista":"grafo","scelte":[{"nome":"one neuron","conto":"neurone"},{"nome":"a weight used twice","conto":"doppio"},{"nome":"two layers in a row","conto":"strati"}]}
---
Go forward one step at a time: first the values fill in, then the derivatives come back. In the second computation look for the moment when two contributions add up.
:::

The computation is drawn as a **graph**: one node for every operation, one arrow for every input. Every node can do two things: calculate its output, and say how much the output changes if each input changes.

## The formalism {#formalismo}

::: lettura The chain rule in a row
{"w":428,"h":188,"items":[{"t":"circle","p":[46,84,22],"c":"ax","vuoto":true,"w":2.2},{"t":"text","p":[46,91],"s":"w","size":20,"c":"ax","i":true},{"t":"circle","p":[158,84,22],"c":"ax","vuoto":true,"w":2.2},{"t":"text","p":[158,91],"s":"z","size":20,"c":"ax","i":true},{"t":"circle","p":[270,84,22],"c":"ax","vuoto":true,"w":2.2},{"t":"text","p":[270,91],"s":"a","size":20,"c":"ax","i":true},{"t":"circle","p":[382,84,22],"c":"ax","vuoto":true,"w":2.2},{"t":"text","p":[382,91],"s":"L","size":20,"c":"ax","i":true},{"t":"arrow","p":[70,76,134,76],"c":"force","w":2.4,"parte":"v"},{"t":"text","p":[102.0,62],"s":"· x","size":15.5,"c":"force","parte":"v"},{"t":"arrow","p":[134,94,70,94],"c":"force2","w":2.6,"parte":"l"},{"t":"arrow","p":[182,76,246,76],"c":"force","w":2.4,"parte":"v"},{"t":"text","p":[214.0,62],"s":"φ","size":15.5,"c":"force","parte":"v"},{"t":"arrow","p":[246,94,182,94],"c":"force2","w":2.6,"parte":"l"},{"t":"arrow","p":[294,76,358,76],"c":"force","w":2.4,"parte":"v"},{"t":"text","p":[326.0,62],"s":"loss","size":15.5,"c":"force","parte":"v"},{"t":"arrow","p":[358,94,294,94],"c":"force2","w":2.6,"parte":"l"},{"t":"text","p":[102.0,122],"s":"∂z","size":15.5,"c":"force2","i":true,"parte":"l"},{"t":"line","p":[89.0,127,115.0,127],"c":"force2","w":1.6,"parte":"l"},{"t":"text","p":[102.0,143],"s":"∂w","size":15.5,"c":"force2","i":true,"parte":"l"},{"t":"text","p":[214.0,122],"s":"∂a","size":15.5,"c":"force2","i":true,"parte":"l"},{"t":"line","p":[201.0,127,227.0,127],"c":"force2","w":1.6,"parte":"l"},{"t":"text","p":[214.0,143],"s":"∂z","size":15.5,"c":"force2","i":true,"parte":"l"},{"t":"text","p":[326.0,122],"s":"∂L","size":15.5,"c":"force2","i":true,"parte":"l"},{"t":"line","p":[313.0,127,339.0,127],"c":"force2","w":1.6,"parte":"l"},{"t":"text","p":[326.0,143],"s":"∂a","size":15.5,"c":"force2","i":true,"parte":"l"},{"t":"text","p":[214,24],"s":"the values go forwards","size":15,"c":"force","parte":"v"},{"t":"text","p":[214,176],"s":"the derivatives come back, multiplying","size":15,"c":"force2","parte":"l"}]}
---
A weight $w$ enters a sum $z$, the sum goes through the activation $a$, the output decides the loss $L$.

$$\parte{g}{\frac{\partial L}{\partial w}}=\parte{l}{\frac{\partial L}{\partial a}\cdot\frac{\partial a}{\partial z}\cdot\frac{\partial z}{\partial w}}$$

[v] forward pass : we calculate and keep $z$, $a$ and $L$, because they are needed on the way back
[l] local derivatives : every passage says how much it amplifies; for a ramp it is $1$ or $0$
[g] gradient : the product along the path: how much $L$ changes if $w$ grows a little
:::

**In a network.** For every layer we define the **error** $\delta^{(k)}=\tfrac{\partial L}{\partial z^{(k)}}$, one number per neuron. The last is calculated from the loss. The others follow from one another, going backwards:

$$\delta^{(k)}=\varphi'\big(z^{(k)}\big)\odot\big(W^{(k+1)}\big)^{\mathsf T}\delta^{(k+1)},$$

$$\frac{\partial L}{\partial W^{(k)}}=\delta^{(k)}\big(a^{(k-1)}\big)^{\mathsf T},\qquad \frac{\partial L}{\partial b^{(k)}}=\delta^{(k)}.$$

The sign $\odot$ is the element-by-element product. It reads like this: the error crosses the same weights as on the way out, in the opposite direction, and every neuron multiplies it by its slope. The derivative of a weight is the error of whoever uses it times the value that went through it.

**The last layer.** With the logistic and the surprise as the loss, or with softmax, we have $\delta^{(L)}=p-y$, declared probability minus true answer: the slopes of the activation cancel out.

::: legge Cost of backpropagation
For a computation made of sums, products and functions of one variable, calculating **all** the derivatives of the single result costs at most a small multiple of the computation itself, whatever the number of inputs.
:::

::: lettura One weight, two uses
{"w":400,"h":194,"items":[{"t":"rect","vuoto":true,"p":[30.0,71,52,30],"c":"accent","r":8,"parte":"s"},{"t":"text","p":[56,91],"s":"w","size":14.5,"c":"accent","parte":"s"},{"t":"rect","vuoto":true,"p":[136.0,21,108,30],"c":"force","r":8},{"t":"text","p":[190,41],"s":"first use","size":14.5,"c":"force"},{"t":"rect","vuoto":true,"p":[136.0,121,108,30],"c":"force","r":8},{"t":"text","p":[190,141],"s":"second use","size":14.5,"c":"force"},{"t":"rect","vuoto":true,"p":[330.0,71,52,30],"c":"ax","r":8},{"t":"text","p":[356,91],"s":"L","size":14.5,"c":"ax"},{"t":"arrow","p":[330,78,246,44],"c":"force2","w":2.6},{"t":"arrow","p":[330,94,246,128],"c":"force2","w":2.6},{"t":"arrow","p":[135,46,83,74],"c":"force2","w":2.6,"parte":"s"},{"t":"arrow","p":[135,126,83,98],"c":"force2","w":2.6,"parte":"s"},{"t":"text","p":[104,48],"s":"0.8","size":15.5,"c":"force2","parte":"s"},{"t":"text","p":[100,134],"s":"−0.3","size":15.5,"c":"force2","parte":"s"},{"t":"text","p":[56,182],"s":"0.8 − 0.3 = 0.5","size":15.5,"c":"accent","a":"start","parte":"s"}]}
---
The same weight enters the computation at two points. From each use a derivative comes back.

$$\parte{s}{\frac{\partial L}{\partial w}=0.8+(-0.3)=0.5}$$

[s] sum : the total derivative is the sum of the contributions, each with its sign
:::

It is what happens with filters sliding over an image and with networks that read one word after another: the same weights appear at many points of the computation.

**We can also go the other way.** Pushing forwards the derivative with respect to **one** input gives its influence on all the outputs. It pays off when the inputs are few and the outputs many. For a network the opposite holds: millions of inputs, the weights, and a single loss.

::: approfondimento History of backpropagation
Backward accumulation appears in the thesis of Seppo Linnainmaa, in Helsinki in $1970$, as a method for tracking rounding errors. Paul Werbos proposed using it for network-like models in his $1974$ thesis. The paper that made it popular is from $1986$, by David Rumelhart, Geoffrey Hinton and Ronald Williams: it showed that hidden neurons, trained this way, invent useful representations on their own. Today nobody writes these derivatives by hand: programs such as PyTorch and JAX record the computation while it happens and retrace it in reverse.
:::

## The proofs {#dimostrazione}

**The recursion.** Neuron $j$ of layer $k$ affects the loss only through the sums of the next layer, $z_i^{(k+1)}=\sum_jw_{ij}\varphi(z_j^{(k)})+b_i$. By the chain rule in several variables

$$\delta_j^{(k)}=\sum_i\frac{\partial L}{\partial z_i^{(k+1)}}\frac{\partial z_i^{(k+1)}}{\partial z_j^{(k)}}=\sum_i\delta_i^{(k+1)}w_{ij}\,\varphi'\big(z_j^{(k)}\big),$$

which is the formula, written by components. The weight $w_{ji}$ of layer $k$ appears in a single sum, $z_j^{(k)}$, with derivative $a_i^{(k-1)}$. $\square$

**The sum over the paths.** Unrolling the recursion, the derivative of $L$ with respect to a node is the sum, over all the paths leading from that node to $L$, of the product of the local derivatives along the path. Between two layers of width $n$ the paths are multiplied by $n$: with $L$ layers there are about $n^{L-1}$.

The recursion deals with them all together, because it gathers in a node the sum already done of the paths leaving from it. It is the same economy as dynamic programming. $\square$

**The cost.** Backwards, every arrow of the graph asks for one product and one sum. Forwards, every arrow brought an input to an operation. The two counts differ by a fixed factor, plus the cost of the local derivatives, which for the usual functions come from the values already calculated: $\sigma'=\sigma(1-\sigma)$, $\tanh'=1-\tanh^2$. $\square$

**The last layer.** For the logistic with loss $L=-y\ln p-(1-y)\ln(1-p)$ and $p=\sigma(z)$:

$$\frac{dL}{dz}=\Big(-\frac yp+\frac{1-y}{1-p}\Big)p(1-p)=-y(1-p)+(1-y)p=p-y.\qquad\square$$

## Worked examples {#esempi}

::: esempio Backpropagation in a logistic neuron
With the numbers of the experiment, $L=(\sigma(w_1x_1+w_2x_2+b)-y)^2$: calculate the derivatives with respect to the weights.

**Forwards.** $z=2-1+0=1$, $a=\sigma(1)=0.7311$, $L=0.7311^2\approx 0.534$.

**Backwards.** $\tfrac{\partial L}{\partial a}=2(a-y)=1.4621$. $\tfrac{\partial a}{\partial z}=0.7311\cdot0.2689=0.1966$. Their product is $\delta=0.2875$.

**The weights.** $\delta x_1=0.5749$, $\delta x_2=0.2875$, $\delta=0.2875$ for the threshold.

**The reading.** All positive: to bring the answer closer to $0$ the three numbers must go down, $w_1$ more than the others.
:::

::: esempio Backpropagation in two layers
$L=(v\tanh(wx)-y)^2$ with $x=1$, $w=1.5$, $v=2$, $y=1$. Find the derivatives with respect to $v$ and $w$.

**Forwards.** $a=\tanh1.5=0.9051$, answer $1.8103$, gap $0.8103$.

**Backwards.** $\tfrac{\partial L}{\partial v}=2\cdot0.8103\cdot0.9051\approx 1.467$. Towards $w$: $1.6206\cdot v\cdot(1-a^2)\cdot x=1.6206\cdot2\cdot0.1807\approx 0.586$.

**The reading.** The factor $1-a^2$ is small, because the $\tanh$ is already almost flat: the first layer receives a reduced signal. With many layers these factors pile up.
:::

::: esempio Weight shared between two branches
$L=(\tanh(wx_1)+wx_2)^2$ with $w=0.5$, $x_1=2$, $x_2=-1$. What is $\tfrac{dL}{dw}$?

**Forwards.** $\tanh1=0.7616$, sum $0.2616$, so $\tfrac{\partial L}{\partial s}=0.5232$.

**The two paths.** Along the first $0.5232\cdot0.4200\cdot2\approx 0.439$. Along the second $0.5232\cdot(-1)=-0.523$.

**The reading.** $0.439-0.523\approx -0.084$: the two uses pull in opposite directions, and the derivative is their sum.
:::

```python A derivative engine in twenty lines
from math import tanh

class Number:
    def __init__(self, value, parents=()):
        self.v, self.parents, self.g = value, parents, 0.0

    def __add__(self, o):
        return Number(self.v + o.v, ((self, 1.0), (o, 1.0)))

    def __mul__(self, o):
        return Number(self.v * o.v, ((self, o.v), (o, self.v)))

    def tanh(self):
        t = tanh(self.v)
        return Number(t, ((self, 1 - t * t),))

    def backward(self):
        order, seen = [], set()
        def visit(n):
            if id(n) not in seen:
                seen.add(id(n))
                for m, _ in n.parents:
                    visit(m)
                order.append(n)
        visit(self)
        self.g = 1.0
        for n in reversed(order):
            for m, d in n.parents:
                m.g += n.g * d

def loss(w):
    s = (w * Number(2)).tanh() + w * Number(-1)
    return s * s

w = Number(0.5)
loss(w).backward()
print(f"{w.g:.6f}")
for h in (1e-1, 1e-3, 1e-5):
    d = (loss(Number(0.5 + h)).v - loss(Number(0.5 - h)).v) / (2 * h)
    print(f"{h:g} {d:.6f}")
>>> uscita
-0.083737
0.1 -0.075605
0.001 -0.083736
1e-05 -0.083737
```

The first line is the engine's result, the others the finite differences with smaller and smaller moves. A comparison like this, on a few weights, is the safest way to check a backpropagation one has written.

## Common mistakes {#errori}

::: errore Omitted sum of the contributions
If a value enters two operations, its derivative is the sum of the two contributions. A program that writes the second over the first works on every network without shared values, and is silently wrong on the others.
:::

::: errore Gradient computation and weight update
Backpropagation calculates the gradient, and that is all. What to do with it is decided by the descent method: how long the step, with what memory, on how many examples.
:::

::: errore Initialisation with equal weights
If the neurons of a layer have the same weights, they receive the same error and change in the same way: they stay copies for ever. We start with weights chosen at random, small and different.
:::

## Exercises {#esercizi}

::: esercizio Derivatives of a ReLU neuron [base]
A neuron calculates $a=\max(0,wx+b)$ with $w=3$, $x=2$, $b=-1$. From the rest of the network $\tfrac{\partial L}{\partial a}=-0.5$ arrives. Find the derivatives with respect to $w$, $b$ and $x$. What changes if $b=-7$?
>>> soluzione
**Forwards.** $z=5>0$: the ramp has slope $1$ and $\delta=-0.5$.
---
**Backwards.** With respect to $w$: $-0.5\cdot2=-1$; to $b$: $-0.5$; to $x$: $-0.5\cdot3=-1.5$.
---
**With $b=-7$** we have $z=-1$: the slope is zero and all the derivatives vanish. For this example the neuron stops learning.
:::

::: esercizio Matrix dimensions in the backward pass [base]
A layer goes from $50$ to $30$ neurons. What sizes do $W$, $\delta$, $a^{(k-1)}$ and the gradient with respect to $W$ have? Check that the formula respects them.
>>> soluzione
**The sizes.** $W$: $30\times50$. $\delta$: $30$ rows. $a^{(k-1)}$: $50$ rows.
---
**The gradient** $\delta\,(a^{(k-1)})^{\mathsf T}$ is $30\times1$ times $1\times50$, that is $30\times50$: like $W$. Backwards, $W^{\mathsf T}\delta$ gives $50$ numbers, one per neuron of the layer before.
:::

::: esercizio Cost compared with finite differences [medio]
A dense network has layers of $100$, $100$, $100$ and $1$ neurons. Count the multiplications of one forward pass. How many are needed for all the derivatives with finite differences, moving one weight at a time? And with backpropagation, counting for each weight one product for the error coming back and one for the derivative?
>>> soluzione
**Forwards.** One per weight: $100\cdot100+100\cdot100+100=20\,100$.
---
**Finite differences.** One pass for every weight, plus the starting one: about $20\,100^2\approx 4\cdot10^8$.
---
**Backwards.** Two per weight, plus the forward pass: $3\cdot20\,100\approx 6\cdot10^4$. The ratio is about $6700$, and it grows with the network.
:::

::: esercizio Derivatives with respect to the inputs [medio]
Backpropagation also gives $\tfrac{\partial L}{\partial x}$ for free. Write the formula, and propose two uses of this gradient that leave the weights as they are.
>>> soluzione
**The formula.** $\tfrac{\partial L}{\partial x}=\big(W^{(1)}\big)^{\mathsf T}\delta^{(1)}$.
---
**Understanding.** It says which squares of an image, changing a little, would change the answer most.
---
**Fooling.** Moving the input along the gradient the loss grows: it is the simplest way to build an example that the network gets wrong.
:::

::: esercizio Memory required by the backward pass [avanzato]
The way back needs the values of the way out, one layer after another. With $n$ layers in a row we can keep only some layers and recalculate the others. Show that by keeping one every $\sqrt n$ the memory falls to about $2\sqrt n$ layers, and that the forward work at most doubles.
>>> soluzione
**The fixed memory.** The values kept are $\tfrac{n}{\sqrt n}=\sqrt n$ layers.
---
**On the way back** we work one stretch at a time: we start again from the last layer kept and recalculate the $\sqrt n$ layers of the stretch, held as long as needed. In all $\sqrt n+\sqrt n=2\sqrt n$.
---
**The work.** Every layer is calculated once on the way out and at most once on the way back: twice at most. With $100$ layers the memory goes from $100$ to $20$.
:::

## Did you get it? {#domande}

::: domanda Sum of two contributions
A value enters two neurons. From the first a derivative of $0.6$ comes back, from the second $-0.6$. What can we say?
( ) The computation is wrong, because a derivative has a single sign. | The total derivative has one sign, the contributions of the paths may have two different ones.
(x) A small move of that value leaves the loss almost the same. | The two contributions add up to zero.
( ) The first to arrive counts. | The order does not matter: they are all added.
:::

::: domanda Advantage of reverse accumulation
A network has ten million weights and a single loss. Why are the derivatives calculated starting from the end?
( ) Because the chain rule does not hold forwards. | It holds in both directions; forwards we would need one pass per weight.
( ) Because the weights of the last layers count more. | The direction depends on how many outputs and inputs there are, all weights are treated the same.
(x) Because a single pass gives them all. | With a single output we gather in each node the sum of the paths that lead there.
:::

::: domanda Meaning of a zero gradient
For a certain example the derivative with respect to all the weights of a ramp neuron is zero. What is the simplest explanation?
(x) For that example its sum is negative. | The ramp is flat below zero, and its null slope wipes out everything that comes back.
( ) The neuron already has the best weights. | It may be, and a single example says too little to know.
( ) The network has finished learning. | The other neurons may have derivatives different from zero.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- Every computation is a graph of simple operations, each with its local derivative.
- Along a path the derivatives multiply; between different paths they add up.
- One pass forwards and one backwards give all the derivatives of a loss, whatever the number of weights.
- The simplest check is to move a few weights slightly and compare.
:::

**Before this lesson**: [The artificial neuron and universal approximation](unit:gradiente-e-retropropagazione-1); [Differentiation rules and the mean value theorem](unit:derivate-e-studio-di-funzione-2).

**After this lesson**: [Training algorithms](unit:gradiente-e-retropropagazione-3).

**Further reading**: D. E. Rumelhart, G. E. Hinton, R. J. Williams, “Learning representations by back-propagating errors”, *Nature*, 1986; A. Griewank, A. Walther, *Evaluating Derivatives*; I. Goodfellow, Y. Bengio, A. Courville, *Deep Learning*, chapter 6.

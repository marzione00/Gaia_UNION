---
unit: gradiente-e-retropropagazione-1
titolo: The artificial neuron and universal approximation
sottotitolo: Blurred lines that combine into a curved boundary
volume: Cogitastra, galaxy of data and AI
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema XOR function and linear separability
A lamp has two switches, one at the bottom and one at the top. It is on when the switches are in different positions, off when they are equal. Draw the four cases as the four corners of a square. Can you separate the lit corners from the dark ones with a line?
:::

No line can: the lit corners sit on one diagonal and the dark ones on the other. A logistic regression, which draws a single boundary, stops here. Two lines are enough, if somebody can combine them.

## The idea in words {#idea}

::: idea Sentries and captain
Each sentry watches the field from a fixed point and can answer a single question: this side or that side of my line? They answer in a voice more or less firm, depending on the distance from the line. The captain listens to all the voices, gives each a weight and decides. With three sentries the captain can recognise a triangle, with twenty almost any shape.
:::

The sentries are the **hidden** neurons, the captain is the **output** neuron. Nobody assigns the lines by hand: they are learned from the data, together with the captain's weights.

The analogy has two limits.

- The sentries know their line. A neuron is a weighted sum followed by a curve, and the meaning of its line is something we discover, by looking.
- The name comes from the brain. Real nerve cells work in time, with pulses and chemistry: here only a sketch of them remains.

## The guided experiment {#esperimento}

::: previsione Hidden neurons for a closed boundary
One group of points sits at the centre, the other surrounds it like a ring. How many hidden neurons are needed, at least, to close the middle group inside a bounded figure?
( ) One.
( ) Two.
(x) Three.
( ) At least ten, because the boundary is curved.
>>> esito
With one or two lines the area stays open somewhere. With three a triangle closes. In the laboratory a network with three neurons, after $400$ passes, gets $0$ of the $90$ points seen wrong and $4.1\%$ of the new points. With two neurons it still gets $17.4\%$ of the new ones wrong.
:::

::: laboratorio neuroni
{"vista":"confine","scelte":[{"nome":"ring","dati":"anelli","neuroni":3,"momento":0},{"nome":"chequerboard","dati":"scacchi","neuroni":4,"momento":0},{"nome":"two half-moons","dati":"lune","neuroni":4,"momento":0}]}
---
Press the play button and watch the dashed lines move while the network learns. Then remove the activation, and try the chequerboard with only two neurons.
:::

Without an activation even eight neurons produce a single line, and on the ring the network gets one new point in two wrong.

## The formalism {#formalismo}

::: lettura One neuron
{"w":424,"h":188,"items":[{"t":"circle","p":[40,34,17],"c":"ax","vuoto":true},{"t":"text","p":[40,40],"s":"x","sub":"1","size":17,"i":true},{"t":"arrow","p":[58,34,170,79.24],"c":"force2","w":2.4,"parte":"w"},{"t":"text","p":[108,30],"s":"w","sub":"1","size":16,"c":"force2","i":true,"parte":"w"},{"t":"circle","p":[40,92,17],"c":"ax","vuoto":true},{"t":"text","p":[40,98],"s":"x","sub":"2","size":17,"i":true},{"t":"arrow","p":[58,92,170,92.0],"c":"force2","w":2.4,"parte":"w"},{"t":"text","p":[108,82],"s":"w","sub":"2","size":16,"c":"force2","i":true,"parte":"w"},{"t":"circle","p":[40,150,17],"c":"ax","vuoto":true},{"t":"text","p":[40,156],"s":"x","sub":"3","size":17,"i":true},{"t":"arrow","p":[58,150,170,104.76],"c":"force2","w":2.4,"parte":"w"},{"t":"text","p":[108,152],"s":"w","sub":"3","size":16,"c":"force2","i":true,"parte":"w"},{"t":"circle","p":[194,92,24],"c":"force","vuoto":true,"w":2.6,"parte":"z"},{"t":"text","p":[194,99],"s":"Σ","size":22,"c":"force","parte":"z"},{"t":"arrow","p":[194,158,194,118],"c":"force","w":2.2,"parte":"z"},{"t":"text","p":[194,176],"s":"b","size":17,"c":"force","i":true,"parte":"z"},{"t":"arrow","p":[219,92,262,92],"c":"ax","w":2.4},{"t":"text","p":[240,82],"s":"z","size":16,"c":"force","i":true,"parte":"z"},{"t":"rect","p":[264,62,76,60],"c":"force3","r":6,"vuoto":true,"parte":"f"},{"t":"poly","pts":[[272,112],[288,111],[296,104],[302,92],[308,80],[316,73],[332,72]],"c":"force3","w":3,"parte":"f"},{"t":"arrow","p":[341,92,392,92],"c":"accent","w":2.6,"parte":"a"},{"t":"text","p":[406,98],"s":"a","size":19,"c":"accent","i":true,"parte":"a"},{"t":"text","p":[302,142],"s":"activation","size":14.5,"c":"force3","parte":"f"}]}
---
The inputs are added with their weights and with a threshold. A fixed function bends the result.

$$\parte{a}{a}=\parte{f}{\varphi}\big(\parte{w}{w_1x_1+\dots+w_nx_n}+\parte{z}{b}\big)$$

[w] weighted inputs : every weight says how much an input counts, and in which direction
[z] threshold : shifts the line without turning it; the complete sum is called $z$
[f] activation : a curve shared by the whole layer, which makes it useful to have several layers
[a] output : the number passed to the neurons of the next layer
:::

The most used activations are three: $\tanh z$, which goes from $-1$ to $1$; the logistic $\sigma(z)$, which goes from $0$ to $1$; the **ramp** $\max(0,z)$, called *ReLU*, which lets positive values through and switches off the others.

**A layer** is a group of neurons that read the same inputs. Their weights form a matrix, with one row per neuron. A **dense** network lines the layers up:

$$a^{(0)}=x,\qquad a^{(k)}=\varphi\big(W^{(k)}a^{(k-1)}+b^{(k)}\big),\qquad k=1,\dots,L.$$

The last layer usually has a different activation: none to predict a number, the logistic for two classes, softmax for many.

**How many weights.** Between a layer of $n$ neurons and one of $m$ there are $m(n+1)$ numbers to learn, thresholds included. A $2$-$3$-$1$ network has $3\cdot3+1\cdot4=13$.

::: lettura Three lines, a triangle
{"w":460,"h":206,"items":[{"t":"line","p":[149.2,3.2,53.3,169.3],"c":"force2","w":2.4,"dash":true,"parte":"n"},{"t":"line","p":[36.1,139.5,227.9,139.5],"c":"force2","w":2.4,"dash":true,"parte":"n"},{"t":"line","p":[210.7,169.3,114.8,3.2],"c":"force2","w":2.4,"dash":true,"parte":"n"},{"t":"poly","pts":[[132.0,33.0],[70.5,139.5],[193.5,139.5]],"close":true,"w":3.2,"c":"accent","parte":"u"},{"t":"circle","p":[132,100.0,5],"c":"force"},{"t":"circle","p":[148.0,92.0,5],"c":"force"},{"t":"circle","p":[116.0,96.0,5],"c":"force"},{"t":"circle","p":[136.0,120.0,5],"c":"force"},{"t":"circle","p":[120.0,116.0,5],"c":"force"},{"t":"circle","p":[152.0,112.0,5],"c":"force"},{"t":"circle","p":[136.0,80.0,5],"c":"force"},{"t":"circle","p":[209.1,92.3,5],"c":"ax"},{"t":"circle","p":[194.9,57.8,5],"c":"ax"},{"t":"circle","p":[166.2,33.9,5],"c":"ax"},{"t":"circle","p":[129.7,26.0,5],"c":"ax"},{"t":"circle","p":[93.8,36.0,5],"c":"ax"},{"t":"circle","p":[66.5,61.6,5],"c":"ax"},{"t":"circle","p":[54.3,96.9,5],"c":"ax"},{"t":"circle","p":[59.9,133.8,5],"c":"ax"},{"t":"circle","p":[82.0,163.9,5],"c":"ax"},{"t":"circle","p":[115.6,180.2,5],"c":"ax"},{"t":"circle","p":[152.9,179.2,5],"c":"ax"},{"t":"circle","p":[185.4,160.9,5],"c":"ax"},{"t":"circle","p":[205.7,129.5,5],"c":"ax"},{"t":"text","p":[262,62],"s":"one line per neuron","size":15,"c":"force2","a":"start","parte":"n"},{"t":"text","p":[262,104],"s":"the output accepts","size":15,"c":"accent","a":"start","parte":"u"},{"t":"text","p":[262,123],"s":"points good for all three","size":15,"c":"accent","a":"start","parte":"u"}]}
---
Three hidden neurons close in the middle group. If the three voices are almost $1$ on the good side and almost $0$ on the other, the output only has to ask for a sum close to $3$:

$$\parte{u}{p=\sigma\big(c\,(a_1+a_2+a_3-2.5)\big)}$$

[n] hidden neurons : one dashed line each, with its good side
[u] output : it exceeds $\tfrac12$ only inside the triangle; the number $c$ decides how sharp the edge is
:::

::: legge Necessity of a nonlinear activation
If $\varphi$ is the identity, a network with as many layers as you like computes $Mx+c$, with a single matrix. The boundary between two classes stays a line.
:::

::: legge Universal approximation
Let $f$ be a continuous function on a closed and bounded set. If the activation is continuous and is not a polynomial, for every error $\varepsilon>0$ there is a network with **a single** hidden layer that differs from $f$ by less than $\varepsilon$ at every point.
:::

The theorem says that the network **exists**. It is silent on how many neurons are needed, which may be a huge number, and on how to find the weights. With more layers the same function can cost much less: every layer folds what the previous one has already folded.

::: approfondimento History of the perceptron
In $1943$ Warren McCulloch and Walter Pitts described a neuron as a small logical calculation. In $1958$ Frank Rosenblatt presented the *perceptron*, a single layer that learned from its errors, and the newspapers spoke of thinking machines. In $1969$ Marvin Minsky and Seymour Papert showed precisely what a single layer cannot compute, and the lamp with two switches became the most quoted example. That more layers were enough was known. What was missing was a practical way of finding their weights: it is the subject of the next lesson.
:::

## The proofs {#dimostrazione}

**Necessity of a nonlinear activation.** With $\varphi$ the identity, two layers give

$$W_2(W_1x+b_1)+b_2=(W_2W_1)x+(W_2b_1+b_2),$$

which has the form of one layer with matrix $W_2W_1$. We repeat it for every further layer. $\square$

**One neuron cannot light the lamp.** We look for $w_1,w_2,b$ with $w_1x_1+w_2x_2+b$ positive at $(0,1)$ and $(1,0)$, negative or zero at $(0,0)$ and $(1,1)$. Adding the first two conditions gives $w_1+w_2+2b>0$. Adding the other two gives $w_1+w_2+2b\le0$. The two conclusions contradict each other. $\square$

**One more ramp, one more fold.** With a single input, a layer of $n$ ramps followed by a weighted sum gives a piecewise linear function. Each ramp changes slope at a single point, where $w_ix+b_i=0$. The sum changes slope at $n$ points at most, so it has at most $n+1$ pieces. $\square$

**In depth the folds multiply.** Two ramps draw a tent on the interval from $0$ to $1$:

$$T(x)=2\max(0,x)-4\max\big(0,x-\tfrac12\big).$$

::: lettura The repeated tent
{"w":430,"h":188,"items":[{"t":"line","p":[26,132,144.7,132],"c":"muted","w":1.4},{"t":"line","p":[26,132,26,24.0],"c":"muted","w":1.4},{"t":"poly","pts":[[26.0,132.0],[82.0,32.0],[138.0,132.0]],"c":"force","w":3,"parte":"t"},{"t":"text","p":[82.0,156],"s":"one layer","size":14.5,"c":"ax"},{"t":"text","p":[82.0,176],"s":"2 pieces","size":14.5,"c":"force","parte":"t"},{"t":"line","p":[164,132,282.7,132],"c":"muted","w":1.4},{"t":"line","p":[164,132,164,24.0],"c":"muted","w":1.4},{"t":"poly","pts":[[164.0,132.0],[192.0,32.0],[220.0,132.0],[248.0,32.0],[276.0,132.0]],"c":"force2","w":3,"parte":"t"},{"t":"text","p":[220.0,156],"s":"two layers","size":14.5,"c":"ax"},{"t":"text","p":[220.0,176],"s":"4 pieces","size":14.5,"c":"force2","parte":"t"},{"t":"line","p":[302,132,420.7,132],"c":"muted","w":1.4},{"t":"line","p":[302,132,302,24.0],"c":"muted","w":1.4},{"t":"poly","pts":[[302.0,132.0],[316.0,32.0],[330.0,132.0],[344.0,32.0],[358.0,132.0],[372.0,32.0],[386.0,132.0],[400.0,32.0],[414.0,132.0]],"c":"accent","w":3,"parte":"t"},{"t":"text","p":[358.0,156],"s":"three layers","size":14.5,"c":"ax"},{"t":"text","p":[358.0,176],"s":"8 pieces","size":14.5,"c":"accent","parte":"t"}]}
---
Applied to itself, $T$ runs over the whole interval twice, and each time repeats its shape.
[t] pieces : with $k$ applications they are $2^k$, one for every rise and every fall
:::

It takes only $2k$ ramps arranged in $k$ layers. A single layer, for the same drawing, needs at least $2^k-1$. $\square$

## Worked examples {#esempi}

::: esempio ReLU network for the XOR function
Find a network with two hidden neurons that gives $1$ when the switches differ and $0$ when they are equal.

**The two ramps.** $h_1=\max(0,x_1+x_2)$ counts how many are up. $h_2=\max(0,x_1+x_2-1)$ lights up only if both are.

**The output.** $y=h_1-2h_2$ is $0$, $1$, $1$ and $2-2=0$ in the four cases.

**The reading.** The two ramps have the same direction and different thresholds: between the two lines a strip remains, and the strip contains the lit corners.
:::

::: esempio Tent function with three ReLUs
Build with ramps a function that is zero outside the interval from $0$ to $2$ and equals $1$ at $x=1$.

**The slopes.** We need slope $1$ between $0$ and $1$, then $-1$ between $1$ and $2$, then $0$. The changes are $+1$, $-2$, $+1$.

**The function.** $c(x)=\max(0,x)-2\max(0,x-1)+\max(0,x-2)$. Check: $c(1.5)=1.5-1+0=0.5$ and $c(3)=3-4+1=0$.

**The reading.** By placing many small hills of different heights side by side we follow any continuous curve: it is the idea behind the approximation theorem, in one dimension.
:::

::: esempio Number of parameters of a digit network
A network reads $64$ squares, has $32$ hidden neurons and ten outputs. How many weights does it have? How many would it have with $1000$ hidden neurons?

**The count.** $32\cdot65+10\cdot33=2080+330=2410$.

**With a thousand.** $1000\cdot65+10\cdot1001=75\,010$.

**The reading.** The weights grow with the **product** of the widths of two neighbouring layers. With real images, of hundreds of thousands of points, a dense layer becomes enormous.
:::

```python The lamp and the folds
def ramp(z):
    return max(0, z)

def network(x, layers):
    for k, (W, b) in enumerate(layers):
        x = [sum(w * v for w, v in zip(row, x)) + s for row, s in zip(W, b)]
        if k < len(layers) - 1:
            x = [ramp(v) for v in x]
    return x[0]

lamp = [([[1, 1], [1, 1]], [0, -1]), ([[1, -2]], [0])]
for case in [(0, 0), (0, 1), (1, 0), (1, 1)]:
    print(case, network(case, lamp))

def tent(x):
    return 2 * ramp(x) - 4 * ramp(x - 0.5)

def pieces(k, n=4096):
    y = []
    for i in range(n + 1):
        x = i / n
        for _ in range(k):
            x = tent(x)
        y.append(x)
    slopes = [b - a for a, b in zip(y, y[1:])]
    return 1 + sum(p != q for p, q in zip(slopes, slopes[1:]))

print([pieces(k) for k in range(1, 7)])
>>> uscita
(0, 0) 0
(0, 1) 1
(1, 0) 1
(1, 1) 0
[2, 4, 8, 16, 32, 64]
```

The second line of numbers counts the pieces of the tent applied one to six times: they double with every layer, with two more ramps each time.

## Common mistakes {#errori}

::: errore Linear layers without activation
A hundred layers without an activation are equivalent to one. It is the curve between one layer and the next that brings something new, and a single fold like that of the ramp is enough.
:::

::: errore Existence theorem taken as a guarantee
That a suitable network exists is also true of a table with a billion rows. The theorem is silent on how much data is needed, on how much time it takes and on how the network behaves far from the examples.
:::

::: errore Omitted bias term
Without $b$ every line passes through the origin, and a ramp neuron with all its inputs at zero always answers zero. The threshold costs one weight per neuron and frees the line.
:::

## Exercises {#esercizi}

::: esercizio Output of a neuron [base]
A neuron has weights $2$ and $-1$, threshold $-1$ and a ramp activation. What is the output at $(1,0)$, at $(1,3)$ and at $(2,1)$? What is the equation of its line?
>>> soluzione
**The sums.** $2-0-1=1$; $2-3-1=-2$; $4-1-1=2$.
---
**The outputs.** $1$, $0$ and $2$. **The line** is $2x_1-x_2=1$: on one side the neuron is silent.
:::

::: esercizio Parameter count [base]
A network has layers of $10$, $20$, $20$ and $3$ neurons. How many weights does it have, thresholds included? Which layer has the most?
>>> soluzione
**Layer by layer.** $20\cdot11=220$; $20\cdot21=420$; $3\cdot21=63$.
---
**In all** $703$, and more than half sits between the two hidden layers.
:::

::: esercizio Equality function with two ReLUs [medio]
With two ramps and a sum build the function that is $1$ when the two switches are **equal** and $0$ when they are different. You may use a threshold in the output too. Then explain why with a single neuron it remains impossible.
>>> soluzione
**The function.** $y=1-h_1+2h_2$, with the ramps of the lamp: $1$, $0$, $0$, $1-2+2=1$.
---
**A single neuron** divides the plane with a line. If it separated the equal from the different, changing the sign of its weights would separate the different from the equal, and we have proved that this is impossible.
:::

::: esercizio Absolute value and maximum as sums of ReLUs [medio]
Write $|x|$ and $\max(x,y)$ as weighted sums of ramps. What does it teach about networks that look for the largest among many numbers?
>>> soluzione
**The absolute value.** $|x|=\max(0,x)+\max(0,-x)$.
---
**The maximum.** $\max(x,y)=y+\max(0,x-y)$, and $y=\max(0,y)-\max(0,-y)$: three ramps.
---
**Many numbers.** With a tournament in pairs the maximum of $2^k$ numbers is found in $k$ layers: depth grows like the logarithm.
:::

::: esercizio Symmetries of the weights [avanzato]
A hidden layer has $n$ neurons with $\tanh$ activation. Show that there are at least $n!\cdot2^n$ different choices of the weights that compute the same function. With ramps, which other transformations leave it the same? What follows for anyone comparing the weights of two trained networks?
>>> soluzione
**The swaps.** Changing the order of the neurons, moving incoming and outgoing weights together, leaves the sum the same: $n!$ ways.
---
**The signs.** Since $\tanh(-z)=-\tanh z$, we can change the sign of all the incoming and outgoing weights of a neuron: $2^n$ ways, independent of the first if the neurons are all different.
---
**With ramps** we multiply the inputs by $c>0$ and the outputs by $\tfrac1c$, because $\max(0,cz)=c\max(0,z)$: the equivalent choices are infinitely many.
---
**The consequence.** Two networks with very different weights can be the same function. What we compare is the answers.
:::

## Did you get it? {#domande}

::: domanda Cause of a straight boundary
A network with three hidden layers separates two classes with a line, whatever the training. What is the most likely explanation?
(x) The activation between the layers is missing. | Without a curve in between the layers merge into a single matrix.
( ) It has too few layers for a curve. | One hidden layer with a good activation is already enough.
( ) The data are few. | With few data the boundary may be wrong, and it is usually curved all the same.
:::

::: domanda Scope of the approximation theorem
The approximation theorem guarantees that one hidden layer is enough. Why then do we use networks with many layers?
( ) Because with many layers the theorem also gives the weights. | The theorem speaks of existence in any case; the weights are sought by training.
( ) Because the theorem holds only for functions of one variable. | It holds with any number of inputs.
(x) Because in a single layer the neurons needed may be too many. | The tent repeated $k$ times asks for at least $2^k-1$ in one layer and $2k$ in $k$ layers.
:::

::: domanda Inactive neuron
A ramp neuron has negative weights and a negative threshold, and all its inputs are positive. What does it pass on?
( ) It depends on how large the inputs are. | Larger inputs make the sum even more negative.
( ) A negative number. | The ramp never goes below zero.
(x) Always zero. | The sum is negative for every input, and the ramp switches it off.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- A neuron adds the inputs with their weights, adds a threshold and bends the result.
- Every hidden neuron brings a line, and the output combines the lines into a curved boundary.
- Without an activation many layers are equivalent to one.
- One layer is enough in theory; more layers can do the same with far fewer neurons.
:::

**Before this lesson**: [Logistic regression](unit:classificazione-2); [Maximum-margin classifiers](unit:metodi-kernel-1).

**After this lesson**: [The backpropagation algorithm](unit:gradiente-e-retropropagazione-2).

**Further reading**: I. Goodfellow, Y. Bengio, A. Courville, *Deep Learning*, chapter 6; M. Minsky, S. Papert, *Perceptrons*, 1969; M. Telgarsky, “Benefits of depth in neural networks”, 2016.

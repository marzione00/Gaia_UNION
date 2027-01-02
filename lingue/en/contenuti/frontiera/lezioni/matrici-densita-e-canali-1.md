---
unit: matrici-densita-e-canali-1
titolo: Mixed states and the density matrix
sottotitolo: Mixtures and superpositions give the same answers to one question and different answers to another
volume: Quantumbra, galaxy of quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Sources with the same statistics
Three boxes emit qubits. The first tosses a coin and sends $\ket0$ or $\ket1$. The second tosses a coin and sends $\ket+$ or $\ket-$. The third always sends $\ket+$. Ask each qubit “zero or one?”: all three answer half and half. Are the boxes the same?
:::

The third is unmasked by changing question: measured along $\ket+,\ket-$ it always answers $\ket+$, while the first goes on answering at random. The second looks like something in between, and here comes the surprise: **no** measurement, however often repeated, tells it from the first.

So far a state was a vector. To say what comes out of the first box a vector is too much and too little: we need an object that contains what is known and leaves out the story that nobody will ever be able to check.

## The idea in words {#idea}

::: idea Two white lights
A lamp mixes all the colours of the rainbow, a screen only red, green and blue. The eye sees the same white. The recipes are different, the effect is one, because the eye asks only three questions about light.
:::

A qubit behaves this way. Every possible measurement depends on three numbers only, the means of $X$, $Y$ and $Z$. Two preparations that give the same three numbers are, for whoever receives them, the same thing.

The analogy has two limits.

- A prism separates the two whites: the difference is there, and it is the eye that ignores it. For the two boxes there is no prism.
- White is a colour like the others. The point where the two boxes fall is instead the poorest of all, the one where every question gets a random answer.

## The guided experiment {#esperimento}

In the laboratory a recipe has two states, each with its angle from the vertical, and the frequency with which the first arrives. The green point is the mixture.

::: previsione Mixture of two non-orthogonal states
The first state is $\ket0$, the second $\ket+$, and they arrive equally often. How far is the point from the centre, if the radius is $1$?
( ) $0$
( ) $0.5$
(x) $0.71$
( ) $1$
>>> esito
The point is halfway along the segment between $(0,1)$ and $(1,0)$, that is at $(0.5,0.5)$. The distance from the centre is $\sqrt{0.5}\approx0.71$. A measurement along that direction gives the more likely answer $85\%$ of the time.
:::

::: laboratorio miscele
{"vista":"ricetta","primo":0,"secondo":180,"peso":0.5,"scelte":[{"nome":"0 or 1","primo":0,"secondo":180,"peso":0.5},{"nome":"+ or −","primo":90,"secondo":270,"peso":0.5},{"nome":"0 or +","primo":0,"secondo":90,"peso":0.5}]}
---
Compare the first two recipes: does the matrix change? Then start from $\ket0$ and $\ket1$, take the share of the first to $75\%$ and look for another recipe, half and half, that falls on the same point. What angles are needed?
:::

The angles are $60°$ and $300°$: two states at the same height, one on the right and one on the left, balance out horizontally. Every chord through the point is a recipe, and there are infinitely many.

## The formalism {#formalismo}

The probability of reading $\ket m$ from the state $\ket\psi$ is $|\braket m\psi|^2=\braket m\psi\braket\psi m$. If the state is $\ket{\psi_i}$ with probability $p_i$, we take the average:

$$P(m)=\sum_ip_i\braket m{\psi_i}\braket{\psi_i}m=\bra m\Bigl(\sum_ip_i\ket{\psi_i}\bra{\psi_i}\Bigr)\ket m.$$

The recipe enters only through the bracket.

::: definizione Density matrix
The **density matrix** of a recipe is

$$\rho=\sum_ip_i\,\ket{\psi_i}\bra{\psi_i}.$$

A **pure** state has a single term. The others are called **mixtures**.
:::

$\ket\psi\bra\psi$ is the table of the products of the amplitudes. For the first two boxes and for the third we have

$$\rho_{1,2}=\frac12\begin{pmatrix}1&0\\0&1\end{pmatrix},\qquad\rho_3=\frac12\begin{pmatrix}1&1\\1&1\end{pmatrix}.$$

On the diagonal are the probabilities of $0$ and of $1$, equal in all cases. Off the diagonal lies the **agreement** between the two terms, which books call *coherence*: it is what distinguishes a superposition from a coin.

::: lettura Two recipes, one point
{"w":432,"h":256,"items":[{"t":"poly","pts":[[226.0,126.0],[225.5,135.6],[224.0,145.1],[221.5,154.4],[218.0,163.4],[213.7,172.0],[208.4,180.1],[202.4,187.6],[195.6,194.4],[188.1,200.4],[180.0,205.7],[171.4,210.0],[162.4,213.5],[153.1,216.0],[143.6,217.5],[134.0,218.0],[124.4,217.5],[114.9,216.0],[105.6,213.5],[96.6,210.0],[88.0,205.7],[79.9,200.4],[72.4,194.4],[65.6,187.6],[59.6,180.1],[54.3,172.0],[50.0,163.4],[46.5,154.4],[44.0,145.1],[42.5,135.6],[42.0,126.0],[42.5,116.4],[44.0,106.9],[46.5,97.6],[50.0,88.6],[54.3,80.0],[59.6,71.9],[65.6,64.4],[72.4,57.6],[79.9,51.6],[88.0,46.3],[96.6,42.0],[105.6,38.5],[114.9,36.0],[124.4,34.5],[134.0,34.0],[143.6,34.5],[153.1,36.0],[162.4,38.5],[171.4,42.0],[180.0,46.3],[188.1,51.6],[195.6,57.6],[202.4,64.4],[208.4,71.9],[213.7,80.0],[218.0,88.6],[221.5,97.6],[224.0,106.9],[225.5,116.4],[226.0,126.0]],"c":"muted","w":1.8},{"t":"line","p":[42,126,226,126],"c":"muted","w":1},{"t":"line","p":[134,34,134,218],"c":"muted","w":1},{"t":"text","p":[134,25],"s":"|0⟩","size":14,"c":"muted"},{"t":"text","p":[134,238],"s":"|1⟩","size":14,"c":"muted"},{"t":"text","p":[244,131],"s":"|+⟩","size":14,"c":"muted"},{"t":"text","p":[24,131],"s":"|−⟩","size":14,"c":"muted"},{"t":"line","p":[213.7,80.0,54.3,80.0],"c":"force","w":2.4,"dash":"5 4","parte":"a"},{"t":"circle","p":[213.7,80.0,6],"c":"force","parte":"a"},{"t":"circle","p":[54.3,80.0,6],"c":"force","parte":"a"},{"t":"line","p":[134.0,34.0,134.0,218.0],"c":"accent","w":2.4,"dash":"5 4","parte":"b"},{"t":"circle","p":[134.0,34.0,6],"c":"accent","parte":"b"},{"t":"circle","p":[134.0,218.0,6],"c":"accent","parte":"b"},{"t":"circle","p":[134,80.0,8],"c":"force2","parte":"r"},{"t":"text","p":[276,66],"s":"half and half","size":15,"c":"force","a":"start","parte":"a"},{"t":"text","p":[276,112],"s":"three quarters |0⟩,","size":15,"c":"accent","a":"start","parte":"b"},{"t":"text","p":[276,132],"s":"one quarter |1⟩","size":15,"c":"accent","a":"start","parte":"b"},{"t":"text","p":[276,178],"s":"the same point","size":15,"c":"force2","a":"start","parte":"r"}]}
---
$$\parte{a}{\tfrac12\ket{a}\bra{a}+\tfrac12\ket{b}\bra{b}}=\parte{b}{\tfrac34\ket0\bra0+\tfrac14\ket1\bra1}=\parte{r}{\tfrac12\bigl(I+\tfrac12Z\bigr)}$$

[a] horizontal chord : two states at $\pm60°$ from the vertical, half and half
[b] vertical chord : $\ket0$ three times out of four, $\ket1$ once
[r] the point : it lies at $z=\tfrac12$, and no measurement tells which chord was used
:::

::: legge Representation in the Bloch sphere
Every density matrix of a qubit is written in one way only as

$$\rho=\tfrac12\bigl(I+xX+yY+zZ\bigr),\qquad x^2+y^2+z^2\le1.$$

The three numbers are the means of $X$, $Y$, $Z$, and the point of a recipe is the weighted average of the points of its states.
:::

The [sphere of states](unit:qubit-2) thus becomes a solid ball: on the surface the pure states, inside the mixtures, at the centre complete chance.

::: metodo Calculation with the density matrix
1. The probability of reading $\ket m$ is $\bra m\rho\ket m$.
2. The mean of a quantity $A$ is $\operatorname{Tr}(\rho A)$, the sum of the elements on the diagonal of the product.
3. A gate $U$ transforms $\rho$ into $U\rho U^\dagger$.
4. The **purity** $\operatorname{Tr}\rho^2=\tfrac{1+\ell^2}2$, with $\ell$ the distance from the centre, goes from $\tfrac12$ to $1$ and equals $1$ only for pure states.
:::

**How much is missing.** The eigenvalues of $\rho$ are $\tfrac{1\pm\ell}2$. Their [entropy](unit:entropia-e-informazione-1), in bits, measures the missing news: zero on the surface, a whole bit at the centre. For the recipe “half $\ket0$, half $\ket+$” it is $0.60$ bits, less than the bit used to toss the coin: the two states resemble each other, and part of the secret is already lost.

::: approfondimento Non-uniqueness of the decomposition
How many recipes does a mixture have? For a qubit we can see them: every chord through the point gives one with two states, and polygons and solids inscribed in the sphere give others with three, four, a thousand. Erwin Schrödinger noticed it in $1936$, and the general rule says that two recipes give the same $\rho$ exactly when their vectors, multiplied by $\sqrt{p_i}$, are obtained from one another by a unitary matrix. Only one recipe is special, the one made of perpendicular states: they are the eigenvectors of $\rho$, with the eigenvalues as weights. At the centre even that one stops being special, and any basis will do.
:::

## The proofs {#dimostrazione}

**The point is the average.** For a pure state in the direction $(x,y,z)$ we have $\ket\psi\bra\psi=\tfrac12(I+xX+yY+zZ)$: it is the projector on the value $+1$ of the [quantity along that direction](unit:osservabili-e-autovalori-2). The expression is of first degree in $x,y,z$, so the average of the matrices is the matrix of the average point. An average of points of the sphere falls inside the sphere. $\square$

**The three numbers are means.** $\operatorname{Tr}(X^2)=2$, and the traces of $X$, $XY$, $XZ$ are zero. Then $\operatorname{Tr}(\rho X)=\tfrac12\cdot2x=x$, and likewise for $Y$ and $Z$. $\square$

**The purity.** In the product $\rho\rho$ the mixed terms between different Pauli matrices have zero trace, and what remains is $\tfrac14\operatorname{Tr}(I)(1+x^2+y^2+z^2)=\tfrac{1+\ell^2}2$. $\square$

**The eigenvalues.** Their sum is $\operatorname{Tr}\rho=1$, the sum of the squares $\tfrac{1+\ell^2}2$. Only $\tfrac{1+\ell}2$ and $\tfrac{1-\ell}2$ satisfy both. They are probabilities, hence $\ge0$: again $\ell\le1$. $\square$

## Worked examples {#esempi}

::: esempio Density matrix of a mixture
A source sends $\ket0$ or $\ket+$ equally often. Write $\rho$, compute the purity and find the measurement with the most predictable answer.

**The matrix.** $\tfrac12\begin{pmatrix}1&0\\0&0\end{pmatrix}+\tfrac14\begin{pmatrix}1&1\\1&1\end{pmatrix}=\tfrac14\begin{pmatrix}3&1\\1&1\end{pmatrix}$.

**The point.** $x=2\cdot\tfrac14=\tfrac12$ and $z=\tfrac34-\tfrac14=\tfrac12$: $\ell^2=\tfrac12$, purity $\tfrac34$.

**The measurement.** Along the direction of the point, $45°$ from the vertical: the more likely answer comes out with probability $\tfrac{1+0.707}2\approx0.854$.
:::

::: esempio Source with a $6\%$ defect
A laboratory would like $\ket+$. In $6\%$ of cases a completely random qubit comes out. What is read along $\ket+,\ket-$? And in the basis $0,1$?

**The point.** $0.94\cdot(1,0,0)+0.06\cdot(0,0,0)=(0.94,0,0)$.

**The readings.** Along $x$: $\ket+$ with probability $\tfrac{1.94}2=0.97$. In the basis $0,1$: half and half, as for a perfect source.

**The reading.** The defect is seen only by asking the right question. A test in the basis $0,1$ alone would pass even a source that tosses coins.
:::

::: esempio Discrimination between two sources
You receive a single qubit, from the first box or from the third, with equal probability. How often can you guess right?

**The points.** The first lies at the centre, the third at $(1,0,0)$: they are $1$ apart.

**The rule.** At best one guesses with probability $\tfrac12\bigl(1+\tfrac d2\bigr)$, where $d$ is the distance between the points: $75\%$. It is the rule of the [two close states](unit:misura-e-regola-di-born-3), which holds for mixtures as well.

**The strategy.** Measure along $\ket+,\ket-$. With $\ket-$ it is certainly the first; with $\ket+$ say the third.

**Between the first and the second** the distance is zero, and one guesses once in two, as by tossing a coin.
:::

```python Three boxes, two questions, one point
from math import cos, hypot, log2, radians, sin

def matrix(recipe):
    """Sum of p |psi><psi|, with psi at a certain angle from the vertical."""
    m = [[0.0, 0.0], [0.0, 0.0]]
    for p, degrees in recipe:
        v = (cos(radians(degrees) / 2), sin(radians(degrees) / 2))
        for i in range(2):
            for j in range(2):
                m[i][j] += p * v[i] * v[j]
    return m

boxes = {
    "0 or 1": [(0.5, 0), (0.5, 180)],
    "+ or -": [(0.5, 90), (0.5, 270)],
    "always +": [(1, 90)],
    "0 or +": [(0.5, 0), (0.5, 90)],
}
print("box          P(0)   P(+)   purity   bits")
for name, recipe in boxes.items():
    (a, b), (_, d) = matrix(recipe)
    x, z = 2 * b, a - d
    length = hypot(x, z)
    bit = -sum(q * log2(q) for q in ((1 + length) / 2, (1 - length) / 2) if q > 1e-12)
    print(f"{name:12} {a:.3f}  {(1 + x) / 2:.3f}  {(1 + length**2) / 2:.3f}   {abs(bit):.3f}")
>>> uscita
box          P(0)   P(+)   purity   bits
0 or 1       0.500  0.500  0.500   1.000
+ or -       0.500  0.500  0.500   1.000
always +     0.500  1.000  1.000   0.000
0 or +       0.750  0.750  0.750   0.601
```

The first two rows are identical in every column, and would be so for any other question. The third has the same first column and full purity.

## Common mistakes {#errori}

::: errore Superposition mistaken for a mixture
$\ket+$ answers at random to the question “zero or one?”, and so it is sometimes said to be “half zero and half one”. A coin really is; $\ket+$ is a definite state, which gives another question always the same answer.
:::

::: errore Mean of the state vectors
The average of $\ket0$ and $\ket1$, as vectors, would give $\tfrac12\ket0+\tfrac12\ket1$, which normalized is $\ket+$: another state. We mix the tables $\ket\psi\bra\psi$, never the vectors.
:::

::: errore Search for a privileged decomposition
Whoever built the box knows the recipe. Whoever receives the qubits can reconstruct $\rho$ with many measurements and stops there: the question “which chord?” stays without an answer, even with infinitely many qubits.
:::

## Exercises {#esercizi}

::: esercizio Elementary density matrices [base]
Write the density matrices of $\ket1$, of $\ket-$ and of a loaded coin that sends $\ket0$ in $80\%$ of cases and $\ket1$ in the others.
>>> soluzione
**The pure states.** $\begin{pmatrix}0&0\\0&1\end{pmatrix}$ and $\tfrac12\begin{pmatrix}1&-1\\-1&1\end{pmatrix}$.
---
**The coin.** $\begin{pmatrix}0.8&0\\0&0.2\end{pmatrix}$: the point is at $z=0.6$.
:::

::: esercizio Probabilities from the density matrix [base]
$\rho=\begin{pmatrix}0.6&0.3\\0.3&0.4\end{pmatrix}$. With what probability do we read $0$? And $\ket+$? What is the purity?
>>> soluzione
**The readings.** $P(0)=0.6$. $x=2\cdot0.3=0.6$, so $P(+)=\tfrac{1.6}2=0.8$.
---
**The purity.** $z=0.2$ and $\ell^2=0.36+0.04=0.4$: the purity is $0.7$.
:::

::: esercizio Alternative decomposition of a mixture [medio]
The point of a mixture is $(0.6,0,0)$. Find a recipe with $\ket+$ and $\ket-$ and one with two states half and half.
>>> soluzione
**Along the axis.** $p-(1-p)=0.6$ gives $p=0.8$: $\ket+$ in $80\%$ of cases.
---
**Half and half.** Two points with $x=0.6$ and opposite $z$: $z=\pm\sqrt{1-0.36}=\pm0.8$. They are the states at about $37°$ and $143°$ from the vertical.
:::

::: esercizio Mixture of three equidistant states [medio]
A source sends, with equal probability, three states at $0°$, $120°$ and $240°$ from the vertical. What is the density matrix? How much news is missing?
>>> soluzione
**The point.** Three equal arrows at $120°$ cancel: the centre.
---
**The matrix.** $\tfrac12I$, with one bit of entropy, like tossing a coin between $\ket0$ and $\ket1$. Whoever chooses among the three uses $\log_23\approx1.58$ bits, and a single qubit can give back at most one.
:::

::: esercizio Discrimination and distance between points [avanzato]
You receive with equal probability $\rho$ or $\sigma$, with points $\vect r$ and $\vect s$. You measure along a direction $\vers n$ of length $1$ and answer $\rho$ if $+$ comes out. Prove that the best probability of guessing right is $\tfrac12\bigl(1+\tfrac{|\vect r-\vect s|}2\bigr)$.
>>> soluzione
**The two readings.** With $\rho$, $+$ comes out with probability $\tfrac{1+\vers n\cdot\vect r}2$, with $\sigma$, $-$ comes out with probability $\tfrac{1-\vers n\cdot\vect s}2$.
---
**The average.** $\tfrac12\Bigl(\tfrac{1+\vers n\cdot\vect r}2+\tfrac{1-\vers n\cdot\vect s}2\Bigr)=\tfrac12\Bigl(1+\tfrac{\vers n\cdot(\vect r-\vect s)}2\Bigr)$.
---
**The best direction.** The scalar product is largest when $\vers n$ is aligned with $\vect r-\vect s$, and equals $|\vect r-\vect s|$. If the two points coincide, every direction gives $\tfrac12$. $\square$
:::

## Did you get it? {#domande}

::: domanda Equivalence of two sources
One box tosses a coin between $\ket0$ and $\ket1$, the other between $\ket+$ and $\ket-$. You have a million qubits from each. How do you tell them apart?
( ) With a million qubits the small differences emerge. | The differences are exactly zero: no number of trials enlarges them.
(x) In no way. | The density matrix is the same, and every probability depends on it alone.
( ) By measuring half the qubits in one basis and half in the other. | In both bases the two boxes give half and half.
:::

::: domanda Role of the off-diagonal entries
Two sources have the same diagonal $\tfrac12,\tfrac12$. The first has zero off the diagonal, the second $\tfrac12$. What separates them?
( ) The number of qubits emitted per second. | The matrix describes one qubit, whatever the rate.
(x) The answer along $\ket+,\ket-$: random for the first, always $\ket+$ for the second. | The terms off the diagonal give the mean of $X$.
( ) The probability of reading $0$. | It is on the diagonal, and it is the same.
:::

::: domanda Purity near the centre
The point of a mixture is at distance $0.1$ from the centre. What can you say about its measurements?
( ) There is still a direction in which the answer is certain. | That holds for points on the surface, the pure states.
(x) No question has an answer with probability above $55\%$. | The best is along the point: $\tfrac{1.1}2$.
( ) It was made by mixing two states close to each other. | Two close states give a point near the surface.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- The density matrix $\rho=\sum p_i\ket{\psi_i}\bra{\psi_i}$ contains everything a measurement can reveal, and nothing more.
- On the diagonal the probabilities, off it the agreement between the terms of a superposition.
- For a qubit it is a point in the ball: pure on the surface, random at the centre.
- Different recipes with the same point are the same thing for anyone who measures.
:::

**Before this lesson**: [The Bloch sphere](unit:qubit-2); [Matrices associated with observables](unit:osservabili-e-autovalori-2).

**After this lesson**: [Partial trace and reduced states](unit:matrici-densita-e-canali-2).

**Further reading**: M. A. Nielsen, I. L. Chuang, *Quantum Computation and Quantum Information*, sections 2.4.1 and 2.4.2; E. Schrödinger, “Probability relations between separated systems”, 1936; L. P. Hughston, R. Jozsa, W. K. Wootters, “A complete classification of quantum ensembles having a given density matrix”, 1993.

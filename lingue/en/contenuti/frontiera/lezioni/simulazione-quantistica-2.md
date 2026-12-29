---
unit: simulazione-quantistica-2
titolo: The Trotter formula
sottotitolo: Two pushes that cannot be given together are given in turn, a little at a time
volume: Quantumbra, galaxy of quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Evolution with incompatible terms
The [bonds and the field](unit:simulazione-quantistica-1) act on the chain at the same moment. A quantum machine can carry out the bonds alone, with a few CNOTs, and the field alone, with one turn per qubit. The trouble is that it carries them out one after the other. How are two simultaneous pushes imitated with pushes in a row?
:::

Seth Lloyd's answer, from $1996$, is one word: **alternate**. Time is divided into many short steps, and in every step one push is given first and then the other. If the steps are short enough the difference vanishes.

What remains to be known is how short, because every step costs gates, and every gate errs a little.

## The idea in words {#idea}

::: idea Crossing a city of blocks diagonally
You want to go north-east in a city of perpendicular streets. The diagonal is forbidden, so you alternate: one block east, one north, and so on. From afar your route looks like a slanted line. If instead you go all the way east and then all the way north, you pass through completely different districts.
:::

East is the bond, north is the field, the block is the step.

The analogy has two limits.

- In the city you reach the same crossing however you alternate. Here the order matters: the two pushes are turns about different axes, and swapping them leads elsewhere. The whole error comes from this.
- In the city walking in short steps adds effort and leaves the distance unchanged. Here shorter steps mean more gates, and on a noisy machine beyond a certain number things get worse.

## The guided experiment {#esperimento}

Four spins all start pointing up, and suddenly the field is switched on. The blue line is the exact magnetisation, that is the mean of $Z$ over the spins; the orange points are those of the circuit, one per step.

::: previsione Error and number of steps
With $16$ first-order steps the final state resembles the exact one at $94.9\%$. And with $32$?
( ) About $97.5\%$: the shortfall is halved.
(x) About $99\%$: the shortfall is divided by five.
( ) Exactly $100\%$.
( ) Less than before: there are more gates.
>>> esito
The **distance** between the two states is halved, and the resemblance is a square: the shortfall falls to about a quarter, here even a little more. The last answer would hold on a noisy machine, and the laboratory simulates a perfect one.
:::

::: laboratorio catene
{"vista":"passi","qubit":4,"campo":0.7,"tempo":4,"passi":8,"ordine":1,"scelte":[{"nome":"eight steps","passi":8,"ordine":1},{"nome":"sixteen steps","passi":16,"ordine":1},{"nome":"second order","passi":8,"ordine":2}]}
---
Increase the steps until the points fall on the curve. Then go back to eight and choose the second order: how many first-order steps are needed to do as well? Finally take the field to zero, and explain why one is enough.
:::

With a single step the circuit carries out all the bonds and then the whole field, and ends very far away. With eight second-order steps the resemblance is already $93\%$, against $69\%$ for the first order, and the two-qubit gates are the same, $48$.

## The formalism {#formalismo}

With $\hbar=1$ a state evolves for a time $t$ under the action of $e^{-iHt}$: every level of energy $E$ turns its own phase by $-Et$. We write $H=A+B$, with $A=-J\sum ZZ$ and $B=-h\sum X$.

If $A$ and $B$ [commuted](unit:osservabili-e-autovalori-3), $e^{-i(A+B)t}$ would equal $e^{-iAt}e^{-iBt}$, as for numbers. The **commutator** $[A,B]=AB-BA$ measures how false this is.

::: definizione Trotter formula
Divide $t$ into $r$ steps of length $\delta=\tfrac tr$. The **first-order formula** carries out $e^{-iA\delta}e^{-iB\delta}$ at every step. The **second-order** one splits one of the two parts into two halves: $e^{-iB\delta/2}\,e^{-iA\delta}\,e^{-iB\delta/2}$.
:::

::: lettura Approximation by alternating steps
{"w":436,"h":240,"items":[{"t":"line","p":[46,206,399.6,206],"c":"muted","w":1.4},{"t":"line","p":[46,206,46,25.8],"c":"muted","w":1.4},{"t":"poly","pts":[[46.0,206.0],[57.3,205.1],[68.7,203.4],[80.0,201.2],[91.3,198.5],[102.7,195.4],[114.0,192.0],[125.3,188.2],[136.7,184.1],[148.0,179.7],[159.3,175.0],[170.7,170.1],[182.0,164.9],[193.3,159.5],[204.7,153.8],[216.0,147.9],[227.3,141.8],[238.7,135.5],[250.0,129.0],[261.3,122.3],[272.7,115.3],[284.0,108.2],[295.3,100.9],[306.7,93.4],[318.0,85.7],[329.3,77.9],[340.7,69.8],[352.0,61.6],[363.3,53.2],[374.7,44.7],[386.0,36.0]],"c":"force","w":3.4,"parte":"e"},{"t":"poly","pts":[[46.0,206.0],[114.0,206.0],[114.0,192.8],[182.0,192.8],[182.0,167.4],[250.0,167.4],[250.0,133.6],[318.0,133.6],[318.0,92.9],[386.0,92.9],[386.0,46.2]],"c":"accent","w":2.6,"dash":"6 4","parte":"p"},{"t":"circle","p":[46,206,5],"c":"ax"},{"t":"circle","p":[386,36,6],"c":"force","parte":"e"},{"t":"circle","p":[386,46.2,6],"c":"accent","parte":"p"},{"t":"text","p":[196,74],"s":"the two pushes together","size":15,"c":"force","parte":"e"},{"t":"text","p":[322,194],"s":"in turn, a little at a time","size":15,"c":"accent","parte":"p"},{"t":"text","p":[216,228],"s":"bonds","size":14,"c":"muted"},{"t":"text","p":[54,32],"s":"field","size":14,"c":"muted","a":"start"}]}
---
$$\parte{e}{e^{-i(A+B)t}}\;\approx\;\Bigl(\parte{p}{e^{-iAt/r}\,e^{-iBt/r}}\Bigr)^r$$

[e] $e^{-i(A+B)t}$ : what nature does: the two pushes together, for the whole time
[p] $e^{-iAt/r}e^{-iBt/r}$ : what the circuit does: one step of bonds and one of field, repeated $r$ times
:::

::: legge Error of the Trotter formula
After $r$ steps the distance between the result and the exact one is at most

$$\frac{t^2}{2r}\,\lVert[A,B]\rVert\quad\text{(first order)},\qquad\frac{t^3}{r^2}\Bigl(\frac{\lVert[B,[B,A]]\rVert}{12}+\frac{\lVert[A,[A,B]]\rVert}{24}\Bigr)\quad\text{(second order)}.$$
:::

The symbol $\lVert\cdot\rVert$ is the greatest stretch of a matrix, its [largest singular value](unit:decomposizione-ai-valori-singolari-1). For the Ising chain $\lVert[A,B]\rVert\le4Jh(n-1)$: every bond quarrels only with the field at its two ends, and the error grows like the number of spins, without exploding.

**Counting the steps.** For an error $\varepsilon$ the first order requires $r\approx\tfrac{t^2}\varepsilon$ steps, the second $r\approx\tfrac{t^{3/2}}{\sqrt\varepsilon}$. For the same gates the second almost always wins: between one step and the next the two half pushes join, and the extra cost is half a layer in the whole circuit.

These bounds hold for every starting state, and are usually very cautious. With four spins, $h=0.7$ and $t=4$, sixteen second-order steps have a guaranteed error below $0.78$ and a true one of $0.10$.

::: approfondimento Methods beyond product formulas
One can climb in order, as Masuo Suzuki showed: by combining steps forward and one backward the error falls like $\delta^4$, $\delta^6$ and so on, and every order multiplies the gates of a step by five. Other roads abandon the steps. The **qubitization** of Guang Hao Low and Isaac Chuang turns the energy into an angle inside a larger circuit, and the cost grows like $t+\log\tfrac1\varepsilon$: the best possible. But it requires service qubits and Toffoli gates, and therefore errors already corrected. For today's machines the Trotter formula remains the most used choice, because it is made of the gates they have.
:::

## The proofs {#dimostrazione}

**A single step.** We compare the two routes with $U(s)=e^{iHs}e^{-iAs}e^{-iBs}$, which would be $I$ if the formula were exact. Differentiating,

$$U'(s)=i\,e^{iHs}\bigl(B\,e^{-iAs}-e^{-iAs}B\bigr)e^{-iBs}.$$

The exponentials at the sides are unitary and leave lengths as they are. In the middle there is the commutator of $B$ with $e^{-iAs}$. Moving $B$ through a stretch of exponential of length $du$ costs $[A,B]\,du$; over the whole stretch it costs at most $s\,\lVert[A,B]\rVert$. So $\lVert U'(s)\rVert\le s\,\lVert[A,B]\rVert$, and integrating from $0$ to $\delta$ gives $\lVert U(\delta)-I\rVert\le\tfrac{\delta^2}2\lVert[A,B]\rVert$. $\square$

**Many steps.** If every step errs by at most $\eta$, after $r$ steps the error is at most $r\eta$: the exact steps are replaced by the approximate ones one at a time, and every replacement changes the result by at most $\eta$, because the other steps are unitary. With $\eta=\tfrac{\delta^2}2\lVert[A,B]\rVert$ and $r\delta=t$ we have $r\eta=\tfrac{t^2}{2r}\lVert[A,B]\rVert$. $\square$

**The commutator of the chain.** $Z_{q+1}Z_q$ commutes with every $X$ except those on its two qubits. With each, $[ZZ,X]=2i\,ZY$, which stretches by at most $2$. The bonds are $n-1$, the meetings $2(n-1)$, and with the weights the total is at most $Jh\cdot2\cdot2(n-1)=4Jh(n-1)$. $\square$

## Worked examples {#esempi}

::: esempio Commuting strings
$H=-Z_1Z_0-X_1X_0$. How many steps are needed for an exact evolution?

**The commutator.** On each qubit $Z$ and $X$ commute up to a minus sign. The qubits are two, and two minus signs make a plus: $Z_1Z_0X_1X_0=X_1X_0Z_1Z_0$.

**The answer.** $[A,B]=0$, the error is zero, and one step is enough for any time.
:::

::: esempio Number of steps for a given error
Four spins, $J=1$, $h=0.7$, $t=4$. How many steps guarantee an error below $0.1$ with the two orders?

**First order.** $\lVert[A,B]\rVert\le4\cdot0.7\cdot3=8.4$. The bound is $\tfrac{16}{2r}\cdot8.4=\tfrac{67.2}r$: $672$ steps are needed, with $4032$ CNOTs.

**Second order.** The bound is $\tfrac{200.1}{r^2}$: $45$ are enough, with $270$ CNOTs.

**The reading.** Fifteen times fewer gates, for the same guarantee. In the laboratory one sees that even fewer steps are enough: the guarantee holds for the worst state.
:::

::: esempio Dependence on the evolution time
A second-order simulation succeeds with $100$ steps for a time $t$. How many are needed for $2t$, with the same error?

**The rule.** The error is proportional to $\tfrac{t^3}{r^2}$. If $t$ doubles, $t^3$ becomes eight times larger.

**The steps.** $r^2$ must grow eight times: $r=100\sqrt8\approx283$. Twice the time costs almost three times the gates.
:::

```python Actual error and theoretical bound
import numpy as np

I, X, Z = np.eye(2), np.array([[0, 1], [1, 0]]), np.diag([1, -1])

def string(letters):
    M = np.eye(1)
    for p in letters:
        M = np.kron(M, {"I": I, "X": X, "Z": Z}[p])
    return M

def evolve(M, t):
    e, V = np.linalg.eigh(M)
    return (V * np.exp(-1j * e * t)) @ V.T

n, J, h, t = 4, 1.0, 0.7, 4.0
A = -J * sum(string("I" * q + "ZZ" + "I" * (n - 2 - q)) for q in range(n - 1))
B = -h * sum(string("I" * q + "X" + "I" * (n - 1 - q)) for q in range(n))
exact = evolve(A + B, t)[:, 0]                  # starting from |0000>

print("steps   first order       second order")
print("        true   bound      true   bound")
for r in (4, 8, 16, 32, 64):
    d = t / r
    one = evolve(B, d) @ evolve(A, d)
    two = evolve(B, d / 2) @ evolve(A, d) @ evolve(B, d / 2)
    true = [np.linalg.norm(np.linalg.matrix_power(M, r)[:, 0] - exact) for M in (one, two)]
    bounds = [
        t**2 / (2 * r) * 4 * J * h * (n - 1),
        t**3 / r**2 * (16 * J * h**2 * (n - 1) / 12 + J**2 * h * (16 * (n - 2) + 8) / 24),
    ]
    print(f"{r:4}   {true[0]:6.3f} {bounds[0]:7.3f}    {true[1]:6.3f} {bounds[1]:7.3f}")
>>> uscita
steps   first order       second order
        true   bound      true   bound
   4    1.758  16.800     1.771  12.507
   8    0.580   8.400     0.428   3.127
  16    0.241   4.200     0.099   0.782
  32    0.117   2.100     0.024   0.195
  64    0.059   1.050     0.006   0.049
```

From $16$ to $64$ steps the first-order error is halved at every row, the second-order one is divided by four. The bounds follow the same rules and lie much higher.

## Common mistakes {#errori}

::: errore Convergence with a finite number of steps
The error is chosen: a magnetisation read with a thousand runs already has an uncertainty of three hundredths, and a much smaller Trotter error is wasted.
:::

::: errore More steps in the presence of noise
Every step removes formula error and adds gate error. The best number lies where the two balance, and on some machines it is very low.
:::

::: errore Splitting commuting terms
All the bonds $ZZ$ agree with one another, and so do all the $X$s. They are carried out together, in only two groups: dividing them into finer steps improves nothing.
:::

## Exercises {#esercizi}

::: esercizio Steps from the error bound [base]
Four spins, $J=1$, $h=0.7$, $t=2$. How many first-order steps guarantee an error of $0.1$?
>>> soluzione
**The commutator.** At most $4\cdot0.7\cdot3=8.4$.
---
**The steps.** $\tfrac{4}{2r}\cdot8.4=\tfrac{16.8}r\le0.1$ requires $r\ge168$. With half the time a quarter are needed, compared with the $672$ of the example.
:::

::: esercizio Commutation relations [base]
Among $ZZI$, $IXX$, $IXI$ and $XXX$, which pairs commute?
>>> soluzione
**The rule.** Count the places where the two letters differ and neither is $I$: if they are even in number the strings commute.
---
**With $ZZI$.** $IXX$: one place, no. $IXI$: one, no. $XXX$: two, yes.
---
**The others.** They contain only $X$s: they all commute with one another.
:::

::: esercizio Cost for times ten times longer [medio]
You want to simulate a time ten times longer with the same error. By how much do the steps grow in the first and in the second order? And if you also want an error a hundred times smaller?
>>> soluzione
**The time.** First order: $r\propto t^2$, a hundred times. Second: $r\propto t^{3/2}$, about $32$ times.
---
**The error.** First: $r\propto\tfrac1\varepsilon$, another hundred times, ten thousand in all. Second: $r\propto\tfrac1{\sqrt\varepsilon}$, another ten times, about $316$ in all.
:::

::: esercizio Optimal number of steps with noise [medio]
A machine adds an error of $0.002$ for every step, and the second-order formula has one of $\tfrac{2}{r^2}$. Which $r$ makes the sum $0.002\,r+\tfrac2{r^2}$ smallest? What is it worth?
>>> soluzione
**The derivative.** $0.002-\tfrac4{r^3}=0$ gives $r^3=2000$, $r\approx12.6$.
---
**The value.** With $r=13$: $0.026+0.0118\approx0.038$. With $r=40$ the formula would be almost exact, and the sum would rise to $0.081$.
:::

::: esercizio Cancellation of the quadratic term [avanzato]
Let $S(\delta)=e^{-iB\delta/2}e^{-iA\delta}e^{-iB\delta/2}$. Show that $S(-\delta)S(\delta)=I$, and deduce that the expansion of the error of one step does not contain the term in $\delta^2$.
>>> soluzione
**The inverse.** $S(-\delta)=e^{iB\delta/2}e^{iA\delta}e^{iB\delta/2}$. Multiplied by $S(\delta)$ it cancels from the centre outwards: $I$.
---
**The exponent.** For small $\delta$ one can write $S(\delta)=e^{-iK(\delta)}$ with $K(\delta)=\delta H+\delta^2K_2+\delta^3K_3+\cdots$. The relation just found says $K(-\delta)=-K(\delta)$.
---
**The conclusion.** An odd function has only odd powers: $K_2=0$. The error of one step starts from $\delta^3$, and that of $r=\tfrac t\delta$ steps from $\delta^2$. $\square$
:::

## Did you get it? {#domande}

::: domanda Origin of the Trotter error
The circuit is perfect, without noise. What produces the difference between the points and the curve?
( ) The rounding of the angles. | The angles are exact: what is wrong is the order.
(x) The fact that bonds and field are in disagreement. | If the commutator were zero, a single step would be exact.
( ) Entanglement, which no circuit can reproduce. | The CNOTs create it without difficulty.
:::

::: domanda Comparison of the two orders
You go from the first to the second order keeping the same number of steps. What happens to the two-qubit gates?
(x) They stay the same: what is split in two is the field, which uses one-qubit gates. | And the half pushes of neighbouring steps join again.
( ) They double. | They would double if the bonds were split.
( ) They are halved. | Every bond must still be carried out once per step.
:::

::: domanda Zero-field case
With $h=0$ a single step gives the exact result for any time. Why?
(x) Because only one part remains, and the bonds commute with one another. | Without two parts in disagreement there is only one possible order.
( ) Because without a field the state $\ket{0000}$ stays still. | It is true for that state, but the formula is exact for all.
( ) Because the time becomes short. | The time stays the one chosen.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- Evolution in time is $e^{-iHt}$, and a circuit imitates it by alternating the parts of $H$ in small steps.
- The error comes from the commutator: it falls like $\tfrac1r$ in the first order, like $\tfrac1{r^2}$ in the second.
- The parts that commute are carried out together, without error.
- More steps mean more gates: on a real machine the best number is a compromise.
:::

**Before this lesson**: [Hamiltonian and energy levels](unit:simulazione-quantistica-1); [Commutators and uncertainty](unit:osservabili-e-autovalori-3).

**After this lesson**: [Circuits for time evolution](unit:simulazione-quantistica-3).

**Further reading**: S. Lloyd, “Universal quantum simulators”, *Science*, 1996; A. M. Childs, Y. Su, M. C. Tran, N. Wiebe, S. Zhu, “Theory of Trotter error with commutator scaling”, *Physical Review X*, 2021; G. H. Low, I. L. Chuang, “Optimal Hamiltonian simulation by quantum signal processing”, *Physical Review Letters*, 2017.

---
unit: algoritmo-di-grover-2
titolo: Geometric interpretation
sottotitolo: The whole search lies in a plane, and every step is the same angle
volume: Quantumbra, galaxy of quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Optimal number of iterations
Grover's search on $64$ cases must be stopped after $6$ steps: at that point the solution comes out $99.7\%$ of the time. After $12$ steps it comes out less than once in a thousand. How is the right number computed, without simulating the whole state, which for $60$ qubits would not fit in any computer?
:::

It is enough to notice that the state never explores the huge space in which it lives. All the solutions always have the same amplitude, and so do all the other cases: two numbers describe every instant of the search. Two numbers whose weighted squares give $1$ are a point on a circle, and each step moves that point by the same angle.

## The idea in words {#idea}

::: idea Two mirrors
Between two vertical mirrors forming an angle of $10°$, place a candle. The image in the first mirror, reflected again in the second, turns out rotated by $20°$: twice the angle between the mirrors, from whatever point one starts. Repeating the pair of reflections rotates by another $20°$, always in the same direction.
:::

The two times of a search step are two reflections. The box reflects about the direction “no solution”, the flip about the mean reflects about the uniform state. Together they are a rotation.

The analogy has two limits.

- The images in the mirrors are all seen together. The state is only one, and at each time it is in one position.
- The mirrors are in ordinary space. Here the plane is immersed in a space with $2^n$ dimensions, and the state occupies two of them.

## The guided experiment {#esperimento}

In the laboratory the arrow is the state. The horizontal axis collects the wrong cases, the vertical one the solutions. On the right the probability of success, step after step.

::: previsione Effect of the number of solutions
With $64$ cases and one solution $6$ steps are needed. If the solutions become four, how many steps are needed to reach the maximum?
( ) Six: the solution to be found is always one.
(x) Three.
( ) One and a half, hence two.
( ) Twenty-four.
>>> esito
The starting angle doubles, because it depends on the root of the share of solutions, and the arrow reaches the top in half the steps: three, with probability $96\%$. Remember the number $\sqrt{N/M}$: quadrupling $M$ halves the work.
:::

::: laboratorio ricerca
{"vista":"piano","qubit":6,"buoni":1,"passi":2}
---
Bring the arrow as close as possible to the vertical, then go on: after how many steps is it almost horizontal again? Increase the solutions to $16$ out of $64$: what is special about that case? And with $32$?
:::

The arrow stops only at odd multiples of the starting angle. It can therefore jump over the vertical without touching it, and the maximum probability is usually close to $1$ without reaching it.

## The formalism {#formalismo}

Among $N$ cases $M$ are good. We collect the two families in two states:

$$\ket B=\frac1{\sqrt M}\sum_{f(x)=1}\ket x,\qquad\ket C=\frac1{\sqrt{N-M}}\sum_{f(x)=0}\ket x.$$

They are perpendicular, and the uniform state is a combination of them, $\ket u=\sin\theta\,\ket B+\cos\theta\,\ket C$, with

$$\sin\theta=\sqrt{\frac MN}.$$

**The box** changes the sign of $\ket B$ and leaves $\ket C$: it is the reflection about the horizontal axis, and takes an angle $\alpha$ to $-\alpha$. **The flip** $2\ket u\bra u-I$ is the reflection about $\ket u$, which is at the angle $\theta$: it takes $\beta$ to $2\theta-\beta$. One after the other: $\alpha\to-\alpha\to2\theta+\alpha$.

::: lettura The arrow after k steps
{"w":360,"h":232,"items":[{"t":"line","p":[50,214,260,214],"c":"muted","w":1.4},{"t":"line","p":[60,224,60,20],"c":"muted","w":1.4},{"t":"poly","pts":[[236.0,214.0],[235.8,204.8],[235.0,195.6],[233.8,186.5],[232.2,177.4],[230.0,168.4],[227.4,159.6],[224.3,150.9],[220.8,142.4],[216.8,134.1],[212.4,126.0],[207.6,118.1],[202.4,110.5],[196.8,103.2],[190.8,96.2],[184.5,89.5],[177.8,83.2],[170.8,77.2],[163.5,71.6],[155.9,66.4],[148.0,61.6],[139.9,57.2],[131.6,53.2],[123.1,49.7],[114.4,46.6],[105.6,44.0],[96.6,41.8],[87.5,40.2],[78.4,39.0],[69.2,38.2],[60.0,38.0]],"c":"muted","w":1.2},{"t":"arrow","p":[60,214,232.2,177.4],"c":"force2","w":3,"parte":"t"},{"t":"arrow","p":[60,214,202.4,110.5],"c":"force","w":3,"parte":"g"},{"t":"arrow","p":[60,214,148.0,61.6],"c":"force","w":3,"parte":"g"},{"t":"poly","pts":[[133.9,214.0],[133.9,213.0],[133.9,212.1],[133.9,211.1],[133.8,210.1],[133.8,209.2],[133.7,208.2],[133.6,207.2],[133.5,206.3],[133.4,205.3],[133.3,204.4],[133.2,203.4],[133.0,202.4],[132.9,201.5],[132.7,200.5],[132.5,199.6],[132.3,198.6]],"c":"force2","w":1.8,"parte":"t"},{"t":"text","p":[152.8,209.2],"s":"θ","size":15,"c":"force2","i":true,"parte":"t"},{"t":"poly","pts":[[156.4,193.5],[155.8,191.0],[155.2,188.5],[154.5,186.0],[153.7,183.5],[152.9,181.1],[152.0,178.7],[151.1,176.3],[150.0,173.9],[149.0,171.6],[147.8,169.3],[146.6,167.0],[145.4,164.7],[144.0,162.5],[142.7,160.3],[141.2,158.2],[139.7,156.1]],"c":"force","w":1.8,"parte":"g"},{"t":"text","p":[167.7,171.0],"s":"2θ","size":15,"c":"force","i":true,"parte":"g"},{"t":"poly","pts":[[159.7,141.6],[157.7,139.0],[155.7,136.5],[153.7,134.0],[151.6,131.6],[149.4,129.2],[147.1,126.9],[144.8,124.6],[142.4,122.4],[140.0,120.3],[137.5,118.3],[135.0,116.3],[132.4,114.3],[129.8,112.5],[127.1,110.7],[124.4,109.0],[121.6,107.3]],"c":"force","w":1.8,"parte":"g"},{"t":"text","p":[155.4,113.1],"s":"2θ","size":15,"c":"force","i":true,"parte":"g"},{"t":"text","p":[244.8,180.6],"s":"start","size":14,"c":"ax","a":"start"},{"t":"text","p":[213.5,110.4],"s":"one step","size":14,"c":"ax","a":"start"},{"t":"text","p":[156.4,59.0],"s":"two steps","size":14,"c":"ax","a":"start"},{"t":"text","p":[60,18],"s":"solutions","size":14.5,"c":"accent","parte":"b"},{"t":"text","p":[266,219],"s":"the rest","size":14.5,"c":"muted","a":"start"}]}
---
$$\ket{\psi_k}=\parte{b}{\sin\bigl((2k+1)\theta\bigr)\ket B}+\cos\bigl((2k+1)\theta\bigr)\ket C$$

[t] $\theta$ : the starting angle: small, if the solutions are few
[g] $2\theta$ : how much each step turns, always the same
[b] $\sin\bigl((2k+1)\theta\bigr)$ : the amplitude on the solutions: its square is the probability of success
:::

::: legge Probability and number of steps
After $k$ steps the reading is a solution with probability $P_k=\sin^2\bigl((2k+1)\theta\bigr)$, where $\sin^2\theta=\tfrac MN$. The maximum is reached for the integer $k$ closest to $\tfrac\pi{4\theta}-\tfrac12$. If $M$ is much smaller than $N$, it is about $\tfrac\pi4\sqrt{\tfrac NM}$ steps.
:::

The solution read is one of the $M$, chosen at random. To have them all one must repeat, or exclude from the box those already found.

**Three special cases.** With $\tfrac MN=\tfrac14$ the angle is $30°$, and one step leads exactly to $90°$: the answer is certain. With $\tfrac MN=\tfrac12$ the angle is $45°$ and every step jumps by $90°$: the probability stays $\tfrac12$. Beyond a half it is better to draw lots, or to add a qubit that doubles $N$ with all wrong cases.

**How precise the machine must be.** With a million cases and one solution each step turns by a little more than a tenth of a degree. If the gates err each time by a thousandth of a degree, after $785$ steps the arrow is out of place by less than a degree, and the probability is barely affected. A qubit that loses its phase does much worse: it takes the state out of the plane, and no later step brings it back.

::: approfondimento Search with unit probability
If $M$ is known, the last step can be shortened. In place of the two minus signs we use two phases $e^{i\varphi}$ chosen so that the final rotation covers exactly the missing angle. Certainty costs at most one extra question. For a single solution the gain is minimal: already with a thousand cases the probability of error is below one in a thousand, and the faults of the machine weigh much more.
:::

## The proofs {#dimostrazione}

**The plane is closed.** The box takes $\ket B$ to $-\ket B$ and $\ket C$ to $\ket C$. The flip takes a state $\ket\psi$ to $2\braket u\psi\ket u-\ket\psi$, which is a combination of $\ket u$ and $\ket\psi$. The plane of $\ket B$ and $\ket C$ contains $\ket u$, so neither of the two times leads out of it. $\square$

**The angle.** We write $\ket\psi=\sin\alpha\,\ket B+\cos\alpha\,\ket C$. After the box the angle is $-\alpha$. The flip leaves $\ket u$ still and changes the sign of the perpendicular direction: it is the reflection about the line at the angle $\theta$, which takes $\beta$ to $2\theta-\beta$. With $\beta=-\alpha$ we get $\alpha+2\theta$. We start from $\theta$, so after $k$ steps the angle is $(2k+1)\theta$. $\square$

**The guarantee.** Among the angles $(2k+1)\theta$, which are $2\theta$ apart, there is one whose distance from $90°$ is at most $\theta$. At that point the amplitude on $\ket C$ is at most $\sin\theta$, and the probability of error at most $\sin^2\theta=\tfrac MN$. With a single solution we recover $1-\tfrac1N$. $\square$

## Worked examples {#esempi}

::: esempio Search among sixty-four cases
$N=64$, $M=1$. Find the angle, the number of steps and the probability.

**The angle.** $\sin\theta=\tfrac18$: $\theta\approx7.18°$.

**The steps.** $\tfrac{90°}{2\theta}-\tfrac12\approx6.27-0.5=5.77$: we round to $6$.

**The probability.** $13\cdot7.18°\approx93.4°$, and $\sin^293.4°\approx0.997$. With $12$ steps the angle is about $179.5°$: the arrow is horizontal again.
:::

::: esempio Wrong estimate of the number of solutions
You prepare the search for one solution in $1024$ cases, and in fact there are four. What happens?

**The planned steps.** $\tfrac\pi4\cdot32\approx25$.

**The true angle.** $\sin\theta=\tfrac{2}{32}=\tfrac1{16}$: $\theta\approx3.583°$.

**The result.** $51\cdot3.583°\approx182.7°$, and $\sin^2182.7°\approx0.002$. The machine worked well and the arrow went past, down to the ground. With twelve steps it was almost certain.
:::

::: esempio Finding all the solutions
Among $4096$ cases there are $3$ solutions, and you want them all. How many questions, excluding each time those already found?

**The first.** $\tfrac\pi4\sqrt{4096/3}\approx29$ steps.

**The second and the third.** $\tfrac\pi4\sqrt{4096/2}\approx36$ and $\tfrac\pi4\sqrt{4096}\approx50$.

**The reading.** In all about $115$ questions, against the $4096$ of a complete ordinary search. The last is the most expensive.
:::

```python The formula against the whole state
from math import asin, pi, sin, sqrt

def state(N, M, k):
    """Follows all the amplitudes, step by step."""
    a = [1 / sqrt(N)] * N
    for _ in range(k):
        a = [-x if i < M else x for i, x in enumerate(a)]      # the first M are the solutions
        m = sum(a) / N
        a = [2 * m - x for x in a]
    return sum(x * x for x in a[:M])

print("     N   M  steps  formula  whole state")
for N, M in ((64, 1), (64, 4), (64, 16), (1024, 1), (4096, 3), (65536, 1)):
    angle = asin(sqrt(M / N))
    k = round(pi / (4 * angle) - 0.5)
    p = sin((2 * k + 1) * angle) ** 2
    print(f"{N:6} {M:3} {k:6}  {p:.5f}  {state(N, M, k):.5f}")

angle = asin(2 / 32)
print(f"25 steps with 4 solutions instead of 1: {sin(51 * angle) ** 2:.4f}")
>>> uscita
     N   M  steps  formula  whole state
    64   1      6  0.99659  0.99659
    64   4      3  0.96132  0.96132
    64  16      1  1.00000  1.00000
  1024   1     25  0.99946  0.99946
  4096   3     29  0.99932  0.99932
 65536   1    201  0.99999  0.99999
25 steps with 4 solutions instead of 1: 0.0023
```

The formula and the whole state coincide. The last line is the example of the wrong number of solutions.

## Common mistakes {#errori}

::: errore Starting angle and rotation angle
Each step turns by $2\theta$, and we start from $\theta$. Whoever divides $90°$ by $\theta$ finds twice the steps, and the arrow goes back to the ground.
:::

::: errore Rounding up
What counts is the distance from $90°$. With $N=8$ the computed value is $1.67$ and two steps are fine; with $N=5$ it is $1.19$, and one step gives $97\%$ against the $54\%$ of two.
:::

::: errore Difficulty attributed to more solutions
They shorten it, provided one knows how many there are. The trouble arises when the number differs from the one expected, as in the second example.
:::

## Exercises {#esercizi}

::: esercizio Solutions for a single exact iteration [base]
With $N=256$ how many solutions must there be for a single step to give certainty? And which share of solutions gives it with two steps?
>>> soluzione
**One step.** $3\theta=90°$, so $\sin^230°=\tfrac14$: $64$ solutions.
---
**Two steps.** $5\theta=90°$: $\sin^218°\approx0.0955$, about $9.5\%$. With $256$ cases no integer achieves it exactly; with $24$ we get very close.
:::

::: esercizio Iterations for a million cases [base]
Compute the right steps for $N=10^6$ with $M=1$, $M=4$, $M=100$.
>>> soluzione
**The formula.** $\tfrac\pi4\sqrt{N/M}$, with roots $1000$, $500$, $100$.
---
**The values.** About $785$, $392$ and $78$, subtracting the starting half step.
:::

::: esercizio Search stopped halfway and repeated [medio]
For large $N$ and one solution, compare two plans: one complete search of $\tfrac\pi4\sqrt N$ steps, or shorter searches that reach $45°$, repeated until one succeeds. Which asks fewer questions on average?
>>> soluzione
**The short ones.** We reach $45°$ with half the steps, $\tfrac\pi8\sqrt N$, and the probability is $\tfrac12$: two searches on average, that is $\tfrac\pi4\sqrt N$. It is the same cost.
---
**Even better.** Stopping at the angle $\varphi$ the average cost is $\tfrac{\varphi/2}{\sin^2\varphi}\sqrt N$, smallest for $\tan\varphi=2\varphi$, that is $\varphi\approx66.8°$. It is about $0.69\sqrt N$: $12\%$ less than $0.785\sqrt N$.
:::

::: esercizio Prevalence of solutions [medio]
$90\%$ of the cases are fine. What happens with one Grover step? And if we add a qubit, calling good only the solutions with that qubit at $1$?
>>> soluzione
**One step.** $\sin^2\theta=0.9$ gives $\theta\approx71.6°$, and $3\theta\approx214.7°$: probability $\sin^2214.7°\approx0.32$. It is much worse than zero steps.
---
**With one more qubit.** The share becomes $0.45$, the angle $42.1°$, and $3\theta\approx126.4°$: probability $0.65$. The method becomes usable, and drawing lots is still better.
:::

::: esercizio Matrix of the Grover iteration [avanzato]
Write the matrix of $G$ in the basis $\ket B,\ket C$ and check that it is a rotation by $2\theta$. What are its eigenvalues?
>>> soluzione
**The two reflections.** The box is $\begin{pmatrix}-1&0\\0&1\end{pmatrix}$. With $s=\sin\theta$ and $c=\cos\theta$ the flip is $\begin{pmatrix}2s^2-1&2sc\\2sc&2c^2-1\end{pmatrix}=\begin{pmatrix}-\cos2\theta&\sin2\theta\\\sin2\theta&\cos2\theta\end{pmatrix}$.
---
**The product.** $G=\begin{pmatrix}\cos2\theta&\sin2\theta\\-\sin2\theta&\cos2\theta\end{pmatrix}$, which is a rotation.
---
**The eigenvalues.** $e^{\pm2i\theta}$. Whoever manages to measure that angle knows $\theta$, and therefore **how many** solutions there are, without finding any. It is an application of [phase estimation](unit:stima-di-fase-4). $\square$
:::

## Did you get it? {#domande}

::: domanda Reduction to a two-dimensional space
Why are two numbers enough to describe the state of $n$ qubits during the search?
(x) Because cases of the same family always have equal amplitudes. | Box and flip treat them in the same way.
( ) Because only two qubits change. | The amplitudes of all the configurations change.
( ) Because the other numbers are too small to matter. | They are small, and all together they carry almost all the probability at the start.
:::

::: domanda Condition for a certain answer
In which case does a single step find a solution with certainty?
( ) When half of the cases are solutions. | The probability stays $\tfrac12$.
(x) When a quarter of the cases are solutions. | We start from $30°$ and arrive at $90°$.
( ) When there is only one solution. | With one solution in a thousand a step is of little use.
:::

::: domanda Sensitivity to one extra iteration
For $N=10^6$ the right number is $785$. What happens if we stop at $786$?
( ) The probability goes back to one millionth. | That takes about another $785$ steps.
( ) The probability is halved. | It is halved after about $390$ more steps.
(x) Almost nothing: the extra angle is about a tenth of a degree. | Near the maximum the sine changes very little.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- The state stays in a plane, with axes “solutions” and “the rest”.
- We start from the angle $\theta$, with $\sin^2\theta=\tfrac MN$, and each step adds $2\theta$.
- $P_k=\sin^2\bigl((2k+1)\theta\bigr)$, with the maximum after about $\tfrac\pi4\sqrt{N/M}$ steps.
- With a quarter of solutions one step is enough; with half the search is useless.
:::

**Before this lesson**: [Unstructured search](unit:algoritmo-di-grover-1); [Gates as rotations of the sphere](unit:porte-a-un-qubit-2).

**After this lesson**: [Construction of the oracle](unit:algoritmo-di-grover-3).

**Further reading**: N. D. Mermin, *Quantum Computer Science*, sections 4.2 and 4.4; M. Boyer, G. Brassard, P. Høyer, A. Tapp, “Tight bounds on quantum searching”, 1998.

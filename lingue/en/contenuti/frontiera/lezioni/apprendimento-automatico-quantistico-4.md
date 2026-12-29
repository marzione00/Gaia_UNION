---
unit: apprendimento-automatico-quantistico-4
titolo: Concentration and quantum advantage
sottotitolo: Why similarities vanish with many qubits, what published comparisons say and where an advantage is proven
volume: Quantumbra, galaxy of quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Table of similarities without information
Forty measurements per patient, one qubit per measurement, a thousand runs for every pair. The table of similarities comes out with $1$ on the diagonal and $0$ everywhere else. There is no machine error: the result is correct. What can a classifier learn from a table in which every datum resembles only itself?
:::

Nothing. The true similarities differ from zero, but are so small that a thousand runs do not see them. It is **concentration**, the relative of [barren plateaus](unit:metodi-variazionali-vqe-e-qaoa-2): the enormous space that was meant to give the advantage makes all the points equally far apart. This lesson puts in order the limits, the published comparisons and the cases in which an advantage is proven.

## The idea in words {#idea}

::: idea Plain and well
In a wide valley a ball rolls towards the bottom from any point where it is placed: the ground always tells it where to go. Now imagine an endless flat plain with a well one metre wide. The bottom exists and is deeper than in the valley, and whoever starts at random receives no indication until they fall into it. With every added dimension the plain grows, and the well does not.
:::

The valley is a cost that looks at few qubits, or a kernel with a suitable scale. The plain with the well is a similarity between whole states of many qubits: it is almost zero everywhere, except around the datum itself.

The analogy has two limits.

- On a terrain the slope, however small, can be measured with a better instrument. Here the measurement is a frequency, and telling a billionth from zero costs a billion runs.
- A plain is uniform by accident. Concentration follows from a theorem, and is the stronger the more the circuit mixes.

## The guided experiment {#esperimento}

The laboratory draws the mean similarity between random data, and its fluctuation, as the qubits grow. The vertical scale is logarithmic. Alternatively it shows the typical size of a derivative.

::: previsione Runs for a typical similarity
With ten qubits about a hundred thousand runs are needed to know a mean similarity with an error of $10\%$. How many are needed with twenty?
( ) Two hundred thousand.
( ) Four hundred thousand.
(x) A hundred million.
( ) The same: the qubits work together.
>>> esito
A hundred million, a thousand times as many. The mean similarity is halved for every qubit, ten halvings make $1024$, and the number of runs is inversely proportional to the similarity.
:::

::: laboratorio codifiche
{"vista":"concentra","qubit":4,"guarda":"somiglianze","scelte":[{"nome":"four qubits","qubit":4},{"nome":"ten qubits","qubit":10},{"nome":"twenty qubits","qubit":20}]}
---
Read the mean with $4$, $10$ and $20$ qubits. Compare the fluctuation with the mean: which falls faster? Switch to the slopes: from which number of qubits does the cost that looks at one qubit at a time become the easiest to train?
:::

Two random points in a space with many dimensions are almost always almost orthogonal. It is the same reason why [nearest neighbours](unit:classificazione-1) lose meaning when the measurements are too many.

## The formalism {#formalismo}

::: definizione Exponential concentration
A quantity $Y_n$ that depends on random data or parameters **concentrates exponentially** if its variance is at most $c\,b^{-n}$, with $b>1$ and $n$ the number of qubits: almost every choice gives the same value, and seeing the differences takes an exponential number of runs.
:::

::: legge Mean and variance of the similarities
With one angle per qubit and data uniform over a full turn, the similarity $k=\prod_j\cos^2\tfrac{x_j-y_j}2$ has

$$\overline k=\Bigl(\frac12\Bigr)^n,\qquad\text{Var}(k)=\Bigl(\frac38\Bigr)^n-\Bigl(\frac14\Bigr)^n.$$
:::

::: lettura Wide valley and narrow well
{"w":436,"h":176,"items":[{"t":"poly","pts":[[26.0,70.5],[27.1,71.1],[28.2,71.7],[29.3,72.3],[30.4,73.0],[31.5,73.7],[32.6,74.4],[33.7,75.2],[34.8,75.9],[35.9,76.8],[37.0,77.6],[38.1,78.5],[39.2,79.4],[40.3,80.3],[41.4,81.2],[42.5,82.2],[43.6,83.2],[44.7,84.3],[45.8,85.4],[46.9,86.5],[48.0,87.6],[49.1,88.8],[50.2,89.9],[51.3,91.2],[52.4,92.4],[53.5,93.7],[54.6,95.0],[55.7,96.3],[56.8,97.6],[57.9,99.0],[59.0,100.4],[60.1,101.8],[61.2,103.2],[62.3,104.7],[63.4,106.1],[64.5,107.6],[65.6,109.1],[66.7,110.6],[67.8,112.1],[68.9,113.6],[70.0,115.2],[71.1,116.7],[72.2,118.2],[73.3,119.8],[74.4,121.3],[75.5,122.8],[76.6,124.3],[77.7,125.8],[78.8,127.3],[79.9,128.8],[81.0,130.3],[82.1,131.7],[83.2,133.2],[84.3,134.6],[85.4,136.0],[86.5,137.3],[87.6,138.6],[88.7,139.9],[89.8,141.2],[90.9,142.4],[92.0,143.6],[93.1,144.7],[94.2,145.8],[95.3,146.9],[96.4,147.9],[97.5,148.8],[98.6,149.7],[99.7,150.5],[100.8,151.3],[101.9,152.1],[103.0,152.7],[104.1,153.3],[105.2,153.9],[106.3,154.4],[107.4,154.8],[108.5,155.2],[109.6,155.5],[110.7,155.7],[111.8,155.9],[112.9,156.0],[114.0,156.0],[115.1,156.0],[116.2,155.9],[117.3,155.7],[118.4,155.5],[119.5,155.2],[120.6,154.8],[121.7,154.4],[122.8,153.9],[123.9,153.3],[125.0,152.7],[126.1,152.1],[127.2,151.3],[128.3,150.5],[129.4,149.7],[130.5,148.8],[131.6,147.9],[132.7,146.9],[133.8,145.8],[134.9,144.7],[136.0,143.6],[137.1,142.4],[138.2,141.2],[139.3,139.9],[140.4,138.6],[141.5,137.3],[142.6,136.0],[143.7,134.6],[144.8,133.2],[145.9,131.7],[147.0,130.3],[148.1,128.8],[149.2,127.3],[150.3,125.8],[151.4,124.3],[152.5,122.8],[153.6,121.3],[154.7,119.8],[155.8,118.2],[156.9,116.7],[158.0,115.2],[159.1,113.6],[160.2,112.1],[161.3,110.6],[162.4,109.1],[163.5,107.6],[164.6,106.1],[165.7,104.7],[166.8,103.2],[167.9,101.8],[169.0,100.4],[170.1,99.0],[171.2,97.6],[172.3,96.3],[173.4,95.0],[174.5,93.7],[175.6,92.4],[176.7,91.2],[177.8,89.9],[178.9,88.8],[180.0,87.6],[181.1,86.5],[182.2,85.4],[183.3,84.3],[184.4,83.2],[185.5,82.2],[186.6,81.2],[187.7,80.3],[188.8,79.4],[189.9,78.5],[191.0,77.6],[192.1,76.8],[193.2,75.9],[194.3,75.2],[195.4,74.4],[196.5,73.7],[197.6,73.0],[198.7,72.3],[199.8,71.7],[200.9,71.1],[202.0,70.5]],"c":"force","w":3.2,"parte":"p"},{"t":"text","p":[114,30],"s":"few qubits","size":15.5,"c":"force","parte":"p"},{"t":"poly","pts":[[234.0,60.0],[235.1,60.0],[236.2,60.0],[237.3,60.0],[238.4,60.0],[239.5,60.0],[240.6,60.0],[241.7,60.0],[242.8,60.0],[243.9,60.0],[245.0,60.0],[246.1,60.0],[247.2,60.0],[248.3,60.0],[249.4,60.0],[250.5,60.0],[251.6,60.0],[252.7,60.0],[253.8,60.0],[254.9,60.0],[256.0,60.0],[257.1,60.0],[258.2,60.0],[259.3,60.0],[260.4,60.0],[261.5,60.0],[262.6,60.0],[263.7,60.0],[264.8,60.0],[265.9,60.0],[267.0,60.0],[268.1,60.0],[269.2,60.0],[270.3,60.0],[271.4,60.0],[272.5,60.0],[273.6,60.0],[274.7,60.0],[275.8,60.0],[276.9,60.0],[278.0,60.0],[279.1,60.0],[280.2,60.0],[281.3,60.0],[282.4,60.0],[283.5,60.0],[284.6,60.0],[285.7,60.0],[286.8,60.0],[287.9,60.0],[289.0,60.0],[290.1,60.0],[291.2,60.0],[292.3,60.0],[293.4,60.0],[294.5,60.0],[295.6,60.0],[296.7,60.0],[297.8,60.0],[298.9,60.0],[300.0,60.1],[301.1,60.1],[302.2,60.2],[303.3,60.5],[304.4,60.8],[305.5,61.5],[306.6,62.6],[307.7,64.2],[308.8,66.7],[309.9,70.2],[311.0,75.1],[312.1,81.5],[313.2,89.4],[314.3,98.8],[315.4,109.3],[316.5,120.5],[317.6,131.4],[318.7,141.3],[319.8,149.2],[320.9,154.2],[322.0,156.0],[323.1,154.2],[324.2,149.2],[325.3,141.3],[326.4,131.4],[327.5,120.5],[328.6,109.3],[329.7,98.8],[330.8,89.4],[331.9,81.5],[333.0,75.1],[334.1,70.2],[335.2,66.7],[336.3,64.2],[337.4,62.6],[338.5,61.5],[339.6,60.8],[340.7,60.5],[341.8,60.2],[342.9,60.1],[344.0,60.1],[345.1,60.0],[346.2,60.0],[347.3,60.0],[348.4,60.0],[349.5,60.0],[350.6,60.0],[351.7,60.0],[352.8,60.0],[353.9,60.0],[355.0,60.0],[356.1,60.0],[357.2,60.0],[358.3,60.0],[359.4,60.0],[360.5,60.0],[361.6,60.0],[362.7,60.0],[363.8,60.0],[364.9,60.0],[366.0,60.0],[367.1,60.0],[368.2,60.0],[369.3,60.0],[370.4,60.0],[371.5,60.0],[372.6,60.0],[373.7,60.0],[374.8,60.0],[375.9,60.0],[377.0,60.0],[378.1,60.0],[379.2,60.0],[380.3,60.0],[381.4,60.0],[382.5,60.0],[383.6,60.0],[384.7,60.0],[385.8,60.0],[386.9,60.0],[388.0,60.0],[389.1,60.0],[390.2,60.0],[391.3,60.0],[392.4,60.0],[393.5,60.0],[394.6,60.0],[395.7,60.0],[396.8,60.0],[397.9,60.0],[399.0,60.0],[400.1,60.0],[401.2,60.0],[402.3,60.0],[403.4,60.0],[404.5,60.0],[405.6,60.0],[406.7,60.0],[407.8,60.0],[408.9,60.0],[410.0,60.0]],"c":"accent","w":3.2,"parte":"t"},{"t":"text","p":[322,30],"s":"many qubits","size":15.5,"c":"accent","parte":"t"},{"t":"circle","p":[65.6,109.1,6.5],"c":"force","parte":"p"},{"t":"arrow","p":[70.0,120.6,92.9,159.0],"c":"force","w":2.4,"parte":"p"},{"t":"circle","p":[273.6,60,6.5],"c":"accent","parte":"t"},{"t":"text","p":[273.6,88],"s":"?","size":18,"c":"accent","parte":"t"}]}
---
$$\parte{p}{\text{slope}\sim\tfrac1n}\qquad\qquad\parte{t}{\text{slope}\sim b^{-n/2}}$$

[p] $\tfrac1n$ : with a cost that looks at one qubit at a time the slope falls slowly, and can be measured
[t] $b^{-n/2}$ : with a global cost or similarity the terrain is flat almost everywhere
:::

::: legge Classification with an identity table
If $k(\vect x_i,\vect x_j)=0$ for every pair of different data, a kernel classifier reproduces any labels on the training data, and assigns to every new datum **the same** value $b$, whatever it is.
:::

**The remedy and its price.** If the scale is reduced as $w=\tfrac c{\sqrt n}$, the product of $n$ squared cosines tends to $e^{-c^2\Vert\vect u\Vert^2/4n}$, with $\vect u$ the difference of the data: a bell of reasonable width. The concentration disappears, and the kernel becomes the Gaussian one, which is computed without qubits. It is a recurring dilemma: a model that is too generic concentrates, one simple enough to be trained is often simple enough to be simulated. The interesting candidates lie in between, with a structure taken from the problem.

**What the comparisons say.** In $2024$ Joseph Bowles, Shahnawaz Ahmed and Maria Schuld tested twelve quantum models on six problems and $160$ data sets, with the same care reserved for the opponents. The ordinary models, taken without adjustments, won overall. Removing entanglement from the quantum models the result often stayed the same or improved. These are tests on small problems and ordinary data, and on those the judgement is clear.

::: legge Advantage in learning from two copies
Let $\rho$ be an unknown state of $n$ qubits. To estimate $|\langle P\rangle|$ on **all** the Pauli strings, with a fixed precision, joint measurements on pairs of copies are enough, in a number proportional to $n$. Measuring one copy at a time the number of copies grows exponentially with $n$, whatever the subsequent processing.
:::

Here the advantage is a theorem, and concerns **how many experiments** are needed, regardless of computing power. In $2022$ a group led by Hsin-Yuan Huang showed it on a Google processor, with experiments of up to $40$ qubits and $1300$ gates. The condition is that the data are quantum states, supplied by a sensor or by another machine, and kept in a quantum memory.

::: metodo Critical reading of a claim of advantage
1. **The data**: where they come from, and how much it costs to write them in a state.
2. **The opponent**: which ordinary method was used, and how much it was tuned.
3. **The growth**: how the result changes as the problem grows, with how many sizes tested.
4. **The runs**: how many are needed, including those to overcome concentration and noise.
5. **The ingredient**: whether the result really worsens when entanglement is removed.
:::

::: approfondimento Open directions
Three routes remain alive. The first uses quantum machines to learn from **quantum systems**: sensors, molecules, materials. The second puts the **symmetries** of the problem into the circuit, to reduce the space explored. The third looks for **sampling** problems, in which the answer is a probability distribution that an ordinary computer cannot reproduce, and in which training can be done without a quantum machine. For each there are partial results, and no recognised useful application at the end of $2026$.
:::

## The proofs {#dimostrazione}

**Mean and variance.** If $x$ and $y$ are uniform over a turn, so is their difference $u$. The mean of $\cos^2\tfrac u2$ is $\tfrac12$, that of $\cos^4\tfrac u2$ is $\tfrac38$. The measurements are independent, so $\overline k=\tfrac1{2^n}$ and $\overline{k^2}=\bigl(\tfrac38\bigr)^n$. The variance is $\overline{k^2}-\overline k^2$. $\square$

**The identity table.** The classifier is $f(\vect x)=\sum_i\alpha_iy_ik(\vect x_i,\vect x)+b$. On a training datum a single term remains, $f(\vect x_j)=\alpha_jy_j+b$, and with $\alpha_j$ large enough the sign is that of $y_j$. On a new datum all the $k$s are zero, and $f(\vect x)=b$. $\square$

**Why two copies are enough.** Two strings $P$ and $Q$ either commute or change sign: $PQ=\pm QP$. On the pairs the sign appears twice: $(P\otimes P)(Q\otimes Q)=(\pm1)^2(Q\otimes Q)(P\otimes P)$. So the quantities $P\otimes P$ **all** commute with each other, and a single measurement on the pair reads them together. The mean value is $\langle P\otimes P\rangle_{\rho\otimes\rho}=\langle P\rangle_\rho^2$, from which $|\langle P\rangle|$. With $N$ pairs the error on each square is about $\tfrac1{\sqrt N}$, and for it to hold together for all the $4^n$ strings it is enough that $N$ is proportional to $\log4^n$, that is to $n$. $\square$

## Worked examples {#esempi}

::: esempio Time to fill a table
A hundred data, twenty qubits, uniform data. How long does a table with a relative error of $10\%$ on a typical similarity last, at ten thousand runs per second?

**One pair.** $k\approx2^{-20}$: $\tfrac{1-k}{k\cdot0.01}\approx1.05\cdot10^8$ runs are needed, almost three hours.

**All.** $\tfrac{100\cdot99}2=4950$ pairs: about a year and eight months.
:::

::: esempio Scale reduced with the square root
With $n=20$ measurements, each with typical difference $1$, compare the similarity for $w=1$ and for $w=\tfrac1{\sqrt{20}}$.

**Scale one.** $\bigl(\cos^2\tfrac12\bigr)^{20}=0.770^{20}\approx0.0054$.

**Reduced scale.** $\cos^2\tfrac{0.2236}2=0.98755$, and to the twentieth $0.778$. It is almost $e^{-1/4}=0.779$: the bell.
:::

::: esempio Three strings read together
An unknown qubit has $\langle X\rangle$, $\langle Y\rangle$, $\langle Z\rangle$. On one copy the three measurements exclude each other. Which quantities are read together on two copies? What is lost?

**The quantities.** $X\otimes X$, $Y\otimes Y$, $Z\otimes Z$ commute: the measurement in the [Bell basis](unit:sistemi-composti-ed-entanglement-2) gives all three, and the means are $\langle X\rangle^2$, $\langle Y\rangle^2$, $\langle Z\rangle^2$.

**The loss.** The signs. They are recovered with other measurements, still in a number proportional to $n$.
:::

```python Concentration and reduced scale
import numpy as np

rng = np.random.default_rng(4)

def kernel(A, B, w, runs=1000):
    k = np.prod(np.cos(w * (A[:, None] - B[None]) / 2) ** 2, axis=2)
    return rng.binomial(runs, k) / runs

def test(n, w, M=100):
    X, new = rng.standard_normal((M, n)), rng.standard_normal((2000, n))
    y, truth = np.sign(X.sum(axis=1)), np.sign(new.sum(axis=1))    # the class is the sign of the sum
    K = np.triu(kernel(X, X, w), 1)
    pairs = K[np.triu_indices(M, 1)]
    K = K + K.T + np.eye(M)
    f = kernel(new, X, w) @ np.linalg.solve(K + np.eye(M), y)
    f = np.where(f == 0, rng.choice([-1, 1], len(f)), f)                # no indication: at random
    return np.mean(pairs == 0), np.mean(np.sign(f) != truth)

print("          scale 1                     scale 1/√n")
print("qubits    pairs read as 0  errors     pairs read as 0  errors")
for n in (2, 5, 10, 20, 40):
    (a, e), (b, g) = test(n, 1), test(n, 1 / np.sqrt(n))
    print(f"{n:4} {100 * a:14.0f}%  {100 * e:11.0f}%  {100 * b:14.0f}%  {100 * g:11.0f}%")
>>> uscita
          scale 1                     scale 1/√n
qubits    pairs read as 0  errors     pairs read as 0  errors
   2              2%            3%               0%            4%
   5              7%           12%               0%            7%
  10             34%           17%               0%            8%
  20             87%           28%               0%           13%
  40            100%           48%               0%           21%
```

With forty qubits and scale $1$ the table is empty and the classifier draws lots. With the reduced scale it learns, and does exactly what a Gaussian bell would do.

## Common mistakes {#errori}

::: errore Accuracy on seen data only
With an identity table the training error is zero and that on new data equals chance. A perfect result with many qubits must first of all be checked on new data.
:::

::: errore Present limits mistaken for impossibility
The negative evidence concerns certain models on ordinary data. The theorems on quantum data and the constructed problems where the advantage exists remain. The correct conclusion is limited in scope.
:::

::: errore More runs against concentration
Doubling the runs compensates for **one** more qubit. Against an exponential growth the model must be changed: scale, local cost, structure.
:::

## Exercises {#esercizi}

::: esercizio Mean similarity for eight qubits [base]
With uniform data and eight qubits, what are the mean and the standard deviation of $k$? Which of the two is larger?
>>> soluzione
**The mean.** $\tfrac1{256}\approx0.0039$.
---
**The deviation.** $\bigl(\tfrac38\bigr)^8=3.91\cdot10^{-4}$ and $\bigl(\tfrac14\bigr)^8=1.5\cdot10^{-5}$: the root of the difference is $0.0194$, five times the mean. Almost all the pairs lie below the mean, and a few far above.
:::

::: esercizio Examination of a claim [base]
A press release says: "our $8$-qubit model beats a logistic regression by $2\%$ on $200$ images". Which three questions would you ask?
>>> soluzione
**The opponent.** Was it also compared with methods suited to images, tuned with the same care?
---
**The uncertainty.** With $200$ images, of which perhaps $50$ for testing, $2\%$ is **one** image: does the difference exceed the statistical fluctuation?
---
**The growth.** Eight qubits are simulated on a telephone: what happens with more qubits and more data?
:::

::: esercizio Maximum qubits with a number of runs [medio]
With a million runs per pair and a relative error of $10\%$, up to how many qubits is a mean similarity known? And with a billion?
>>> soluzione
**The condition.** $N\approx\tfrac{100}k=100\cdot2^n$.
---
**The numbers.** $2^n\le10^4$: $n\le13$. With a billion $2^n\le10^7$: $n\le23$. A thousand times more runs, ten more qubits.
:::

::: esercizio Limit of the reduced scale [medio]
Show that $\prod_j\cos^2\tfrac{cu_j}{2\sqrt n}$ tends to $e^{-c^2\sigma^2/4}$ if the $u_j$ have mean square $\sigma^2$. Use $\ln\cos z\approx-\tfrac{z^2}2$.
>>> soluzione
**The logarithm.** $2\sum_j\ln\cos\tfrac{cu_j}{2\sqrt n}\approx-\sum_j\tfrac{c^2u_j^2}{4n}$.
---
**The limit.** $\tfrac1n\sum_ju_j^2\to\sigma^2$, so the exponent tends to $-\tfrac{c^2\sigma^2}4$. The neglected terms are of order $\tfrac1n$. $\square$
:::

::: esercizio Bell measurement on two copies [avanzato]
On two copies of a one-qubit state one measures in the Bell basis. The states $\tfrac{\ket{00}\pm\ket{11}}{\sqrt2}$ and $\tfrac{\ket{01}\pm\ket{10}}{\sqrt2}$ have certain values of $XX$ and $ZZ$. Write them, and derive that of $YY$. Which outcome is impossible if the state is pure?
>>> soluzione
**The values.** $ZZ$ is $+1$ on the first two and $-1$ on the others; $XX$ is the sign in the sum. From $Y=iXZ$ it follows that $YY=(iXZ)\otimes(iXZ)=-(XX)(ZZ)$.
---
**The table.** $(XX,YY,ZZ)$ is $(+,-,+)$, $(-,+,+)$, $(+,+,-)$, $(-,-,-)$, in order.
---
**The impossible outcome.** The last one changes sign when the copies are swapped, while $\ket\psi\ket\psi$ stays the same: the probability is zero. Seeing it reveals a mixed state. $\square$
:::

## Did you get it? {#domande}

::: domanda Diagnosis of an empty table
A table of similarities has $1$ on the diagonal and values below $0.001$ elsewhere. The classifier is perfect on the training data. What is expected on new data?
(x) Answers equal to chance. | Every new datum is far from all, and always receives the same value.
( ) The same result, because the problem is convex. | Convexity guarantees the minimum, and is silent about new data.
( ) About twice the error. | The classifier has no information on new points.
:::

::: domanda Where the advantage is proven
In which situation is there a proof of advantage for quantum learning?
( ) Classifying images with a many-qubit kernel. | For ordinary data both proofs and convincing examples are missing.
( ) Training neural networks with less energy. | No theorem states it.
(x) Estimating many properties of unknown quantum states, by measuring two copies together. | The number of copies goes from exponential to proportional to $n$.
:::

::: domanda Effect of a reduced scale
With a hundred qubits the scale is reduced as $\tfrac1{\sqrt n}$ and the classifier works again. What can be said about the advantage?
(x) The kernel has become almost a Gaussian bell, and is computed without qubits. | The cure for concentration has removed the difficulty too.
( ) A hundred qubits guarantee the advantage. | What counts are the similarities, which here are simple.
( ) The noise has been removed. | The scale concerns the data, noise concerns the gates.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- With many qubits the similarities between generic states vanish as $2^{-n}$, and the table becomes an identity.
- A reduced scale or a local cost cure concentration, and often make the model simulable.
- In careful comparisons on ordinary data the ordinary models win for now.
- The proven advantage concerns quantum data: measuring two copies together.
:::

**Before this lesson**: [Quantum kernels](unit:apprendimento-automatico-quantistico-2); [Ansatz and parameter-shift rule](unit:metodi-variazionali-vqe-e-qaoa-2); [Generalisation and overfitting](unit:impostazione-e-validazione-1).

**After this lesson**: [Analogue and digital simulators](unit:simulazione-quantistica-4); [Surface codes](unit:correzione-degli-errori-4).

**Further reading**: S. Thanasilp, S. Wang, M. Cerezo, Z. Holmes, “Exponential concentration in quantum kernel methods”, *Nature Communications*, 2024; J. Bowles, S. Ahmed, M. Schuld, “Better than classical? The subtle art of benchmarking quantum machine learning models”, arXiv:2403.07059, 2024; H.-Y. Huang and others, “Quantum advantage in learning from experiments”, *Science*, 2022.

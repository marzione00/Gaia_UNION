---
unit: teorema-spettrale-e-forme-quadratiche-4
titolo: Normal modes, inertia, covariance
sottotitolo: The same principal axes in three different worlds
volume: Numerantia, galaxy of mathematics
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Reduction of two variables to one
Four students got the marks $(9,9)$, $(3,3)$, $(7,5)$, $(5,7)$ in mathematics and physics. We want to describe each with a single number, losing as little as possible of the differences between them. We can choose the mathematics mark, the physics mark, the mean, the difference. Which combination keeps the most?
:::

The question is identical, in substance, to two others that seem distant: with which movement a chain of masses and springs vibrates most slowly, and about which axis an object can be turned with least effort. In all three cases there is a symmetric matrix, and the answer is one of its axes. What changes is only what the eigenvalues measure: a variance, a squared frequency, a moment of inertia.

## The idea in words {#idea}

::: idea A system of linked things becomes a set of separate things
Two masses joined by a spring influence each other, and following them one by one is complicated. There are however collective movements that repeat unchanged: the two masses back and forth together, or one towards the other. Every possible movement is a superposition of these, and each goes its own way. Finding the principal axes means finding the combinations that do not disturb one another.
:::

In an orchestra we can listen to each instrument separately, although a single wave reaches the ear. The modes of vibration are the instruments, the observed movement is the music.

The analogy has two limits.

- Instruments are recognised by their timbre. Modes are recognised by the shape of the movement, and to find them the eigenvectors must be calculated.
- Instruments stay separate even when they play loudly. Modes stay separate as long as the springs follow the linear law; with large oscillations they begin to exchange energy.

## The guided experiment {#esperimento}

::: previsione Symmetric and antisymmetric modes
Two equal masses stand in a row between two walls, connected by three equal springs. In which movement do they oscillate more slowly?
(x) When they move together, in the same direction.
( ) When they move in opposite directions.
( ) The frequency is the same, because springs and masses are equal.
( ) It depends on how far they are displaced at the start.
>>> esito
When they move together the central spring keeps its length, and only the two outer ones pull the masses back. In opposition the central spring is deformed twice as much and adds force: the oscillation is faster. The elastic energy is $\tfrac k2(2x^2-2xy+2y^2)$, with matrix $\begin{pmatrix}2&-1\\-1&2\end{pmatrix}$ and eigenvalues $1$ and $3$.
:::

::: laboratorio trasformazioni
{"vista":"forma","matrice":[[2,-1],[-1,2]]}
---
The contour lines are equal energies, with $x$ and $y$ the displacements of the two masses. Along which axis is the valley gentler? Reduce the mixed term towards zero, that is weaken the central spring, and watch the two eigenvalues approach each other.
:::

The valley is gentle along $(1,1)$, the movement in agreement, and steep along $(1,-1)$. A very weak central spring leaves the two frequencies almost equal, and then a curious phenomenon occurs: if a single mass is displaced, the oscillation slowly passes to the other and then returns. It is called **beating**, and arises from the superposition of two modes with close frequencies. Two pendulums hung from the same string show it well.

## The formalism {#formalismo}

**Clouds of data.** Let $\vect{x}_1,\dots,\vect{x}_N$ be data with $n$ components and $\bar{\vect{x}}$ their mean.

::: definizione Covariance matrix
The **covariance matrix** is $C=\dfrac1N\sum_{i=1}^{N}(\vect{x}_i-\bar{\vect{x}})(\vect{x}_i-\bar{\vect{x}})^{\mathsf T}$. The diagonal contains the variances of the single variables, the rest the covariances.
:::

::: legge Principal components
The variance of the data along a direction $\vect{u}$ of length one is $\vect{u}^{\mathsf T}C\vect{u}$. It is greatest along the eigenvector of $C$ with the largest eigenvalue, $\lambda_1$, which is called the **first principal component**. The sum of the eigenvalues is the total variance, and $\tfrac{\lambda_1}{\lambda_1+\dots+\lambda_n}$ is the share explained by the first.
:::

::: lettura How much the cloud spreads in each direction
{"w":430,"h":250,"items":[{"t":"line","p":[53.0,216.5,375.0,55.5],"c":"force","w":1.6,"dash":true,"parte":"m"},{"t":"line","p":[248.9,205.8,179.1,66.2],"c":"muted","w":1.4,"dash":true},{"t":"line","p":[160.3,122.6,176.4,154.8],"c":"force3","w":1.8,"parte":"p"},{"t":"line","p":[220.7,95.8,235.5,125.3],"c":"force3","w":1.8,"parte":"p"},{"t":"line","p":[301.2,62.2,313.3,86.4],"c":"force3","w":1.8,"parte":"p"},{"t":"line","p":[137.5,204.4,125.5,180.3],"c":"force3","w":1.8,"parte":"p"},{"t":"circle","p":[95.9,181.6,4.6],"c":"force2"},{"t":"circle","p":[137.5,204.4,4.6],"c":"force2"},{"t":"circle","p":[130.8,150.8,4.6],"c":"force2"},{"t":"circle","p":[163.0,168.2,4.6],"c":"force2"},{"t":"circle","p":[160.3,122.6,4.6],"c":"force2"},{"t":"circle","p":[204.6,177.6,4.6],"c":"force2"},{"t":"circle","p":[199.2,126.6,4.6],"c":"force2"},{"t":"circle","p":[227.4,149.4,4.6],"c":"force2"},{"t":"circle","p":[220.7,95.8,4.6],"c":"force2"},{"t":"circle","p":[252.9,126.6,4.6],"c":"force2"},{"t":"circle","p":[281.1,142.7,4.6],"c":"force2"},{"t":"circle","p":[266.3,86.4,4.6],"c":"force2"},{"t":"circle","p":[303.9,107.8,4.6],"c":"force2"},{"t":"circle","p":[301.2,62.2,4.6],"c":"force2"},{"t":"circle","p":[333.4,86.4,4.6],"c":"force2"},{"t":"circle","p":[176.4,154.8,3.4],"c":"force3","parte":"p"},{"t":"circle","p":[235.5,125.3,3.4],"c":"force3","parte":"p"},{"t":"circle","p":[313.3,86.4,3.4],"c":"force3","parte":"p"},{"t":"circle","p":[125.5,180.3,3.4],"c":"force3","parte":"p"},{"t":"arrow","p":[214.0,136.0,286.4,99.8],"c":"force","w":3.4,"parte":"m"},{"t":"arrow","p":[214.0,136.0,200.6,109.2],"c":"ax","w":2.6},{"t":"text","p":[353.0,85.5],"s":"q₁","size":18,"i":true,"c":"force","parte":"m"},{"t":"text","p":[163.1,74.2],"s":"q₂","size":18,"i":true,"c":"ax"},{"t":"text","p":[318,232],"s":"greatest variance along q₁","size":14,"c":"force","parte":"m"}]}
---
$$\parte{v}{\operatorname{var}_{\vect{u}}}=\frac1N\sum_{i}\parte{p}{\bigl(\vect{u}\cdot(\vect{x}_i-\bar{\vect{x}})\bigr)}^2=\vect{u}^{\mathsf T}C\,\vect{u},\qquad \max_{\vect{u}}=\parte{m}{\lambda_1}$$

[p] $\vect{u}\cdot(\vect{x}_i-\bar{\vect{x}})$ : the coordinate of data point $i$ along the direction $\vect{u}$, measured from the mean
[v] $\operatorname{var}_{\vect{u}}$ : the spread of the shadows of the data on that direction
[m] $\lambda_1$ : the greatest spread, reached along the first principal component
:::

**Vibrations.** For equal masses $m$ near equilibrium the equations of motion are $m\,\ddot{\vect{x}}=-K\vect{x}$, with $K$ symmetric.

::: legge Normal modes
If $K$ is positive definite with eigenvectors $\vect{q}_i$ and eigenvalues $\lambda_i$, every motion is a sum $\sum_i a_i\cos(\omega_it+\varphi_i)\,\vect{q}_i$, with $\omega_i=\sqrt{\lambda_i/m}$.
:::

**Inertia.** A rigid body opposes rotation with a resistance that differs for each axis, $\vect{u}^{\mathsf T}J\vect{u}$, where $J$ is the inertia matrix. The eigenvectors are the axes about which the body can turn without wobbling: this is why wheels are balanced, adding small weights until the axis of the hub coincides with one of them.

| World | Symmetric matrix | Eigenvectors | Eigenvalues |
|---|---|---|---|
| data | covariance $C$ | principal components | variances along them |
| vibrations | stiffness $K$ | normal modes | $m\omega^2$ |
| rigid bodies | inertia $J$ | principal axes | moments of inertia |
| stationary points | Hessian $H$ | directions of greatest and least curvature | curvatures |

::: approfondimento Tennis racket theorem
Throwing a tennis racket in the air and spinning it about its handle, it turns regularly. The same happens when it spins like a wheel, about the axis perpendicular to the face. Spinning it about the third axis, the one that crosses the face sideways, it always also makes an unexpected half turn. The three principal axes have different moments of inertia, and a calculation on small perturbations shows that about the largest and the smallest the motion is stable, about the intermediate one it is unstable. It is again the difference between a valley and a saddle, this time in the space of rotations.
:::

## The proofs {#dimostrazione}

**The variance along a direction.** Let $\vect{d}_i=\vect{x}_i-\bar{\vect{x}}$. The coordinate of data point $i$ along $\vect{u}$ is $\vect{u}\cdot\vect{d}_i=\vect{u}^{\mathsf T}\vect{d}_i$, and the mean of these coordinates is zero, because $\sum\vect{d}_i=\vect{0}$. The variance is therefore

$$\frac1N\sum_i(\vect{u}^{\mathsf T}\vect{d}_i)(\vect{d}_i^{\mathsf T}\vect{u})=\vect{u}^{\mathsf T}\Bigl(\frac1N\sum_i\vect{d}_i\vect{d}_i^{\mathsf T}\Bigr)\vect{u}=\vect{u}^{\mathsf T}C\vect{u}.$$

The maximum on the sphere $\lVert\vect{u}\rVert=1$ is the largest eigenvalue, by the principal axes theorem. The sum of the eigenvalues is the trace of $C$, that is the sum of the variances of the variables. $\square$

**The same line is also the nearest to the data.** For each data point, Pythagoras says $\lVert\vect{d}_i\rVert^2=(\vect{u}\cdot\vect{d}_i)^2+\delta_i^2$, with $\delta_i$ the distance from the line of direction $\vect{u}$ through the mean. Adding up, the left-hand side is fixed: maximising the variance along the line is equivalent to minimising the sum of the squared distances from it. $\square$

**The normal modes.** We write $\vect{x}(t)=\sum_iy_i(t)\,\vect{q}_i$. Then $m\sum\ddot y_i\vect{q}_i=-\sum\lambda_iy_i\vect{q}_i$, and by the independence of the eigenvectors $m\ddot y_i=-\lambda_iy_i$ for every $i$. These are separate equations, each of a harmonic oscillator with $\omega_i^2=\lambda_i/m$. $\square$

## Worked examples {#esempi}

::: esempio First principal component of four data points
Find the combination that keeps the most differences.

**The covariance.** The mean is $(6,6)$, the deviations $(3,3)$, $(-3,-3)$, $(1,-1)$, $(-1,1)$. The sums are $20$ for both variables and $9+9-1-1=16$ for the product: $C=\begin{pmatrix}5&4\\4&5\end{pmatrix}$.

**The axes.** $\lambda_1=9$ along $\tfrac1{\sqrt2}(1,1)$, $\lambda_2=1$ along $\tfrac1{\sqrt2}(1,-1)$.

**The reading.** The first component is proportional to the sum of the marks and keeps $\tfrac9{10}$ of the total variance. Keeping only the mathematics mark would keep half of it. The second component, the difference, tells the preference for one subject, and here it weighs one tenth.
:::

::: esempio Natural frequencies of two coupled masses
The masses are $1$ kg and the springs have constant $100$ N/m. Find the frequencies and the motion if the first mass starts from $2$ cm and the second from $0$, both at rest.

**The frequencies.** $K=100\begin{pmatrix}2&-1\\-1&2\end{pmatrix}$, eigenvalues $100$ and $300$: $\omega_1=10$ and $\omega_2\approx 17.3$ radians per second.

**The start in the modes.** $(2,0)=1\,(1,1)+1\,(1,-1)$: the two modes start with the same amplitude.

**The motion, in centimetres.** $x(t)=\cos10t+\cos17.3t$ and $y(t)=\cos10t-\cos17.3t$. Each mass performs a movement of irregular appearance, the sum of two perfectly regular oscillations.
:::

::: esempio Principal axes of inertia
Four masses of $1$ kg are welded to a light cross at the points $(1,2)$, $(2,1)$, $(-1,-2)$, $(-2,-1)$, in metres. About which line of the plane does rotation cost least?

**The resistance.** About the direction $\vect{u}$ the moment of inertia is the sum of the squared distances: $\sum\left(\lVert\vect{x}_i\rVert^2-(\vect{u}\cdot\vect{x}_i)^2\right)=20-\vect{u}^{\mathsf T}S\vect{u}$, with $S=\begin{pmatrix}10&8\\8&10\end{pmatrix}$.

**The eigenvalues.** $18$ along $(1,1)$ and $2$ along $(1,-1)$.

**The answer.** The moment is $20-18=2$ kg m² about $(1,1)$ and $18$ about $(1,-1)$. The easy axis is the one near which the masses are gathered, the same line that for a cloud of data would be the first principal component.
:::

```python How many dimensions these marks really have
marks = [(8, 9, 5), (6, 6, 7), (9, 9, 6), (5, 4, 8),      # mathematics, physics, drawing
        (7, 8, 9), (4, 5, 5), (6, 5, 4), (8, 7, 9)]
N, n = len(marks), 3
mean = [sum(v[j] for v in marks) / N for j in range(n)]
D = [[v[j] - mean[j] for j in range(n)] for v in marks]
C = [[sum(d[i] * d[j] for d in D) / N for j in range(n)] for i in range(n)]

def axis(C, steps=500):
    v = [1.0, 0.5, 0.25]
    for _ in range(steps):                       # applying C pushes towards the largest eigenvector
        w = [sum(C[i][j] * v[j] for j in range(n)) for i in range(n)]
        l = sum(x * x for x in w) ** 0.5
        v = [x / l for x in w]
    return l, v

total = sum(C[i][i] for i in range(n))
for k in range(1, n + 1):
    l, v = axis(C)
    print(k, f"variance {l:.3f}  {100 * l / total:4.1f}%  ", [round(x, 2) for x in v])
    C = [[C[i][j] - l * v[i] * v[j] for j in range(n)] for i in range(n)]     # remove what is already explained
>>> uscita
1 variance 5.481  61.2%   [0.64, 0.73, 0.22]
2 variance 3.142  35.1%   [-0.08, -0.21, 0.97]
3 variance 0.331   3.7%   [0.76, -0.64, -0.07]
```

The first axis brings together mathematics and physics, with almost equal weights, and counts for six tenths. The second is almost only drawing, which varies on its own account. The third, the difference between mathematics and physics, is worth less than four hundredths: three marks per student, and in practice two pieces of information.

## Common mistakes {#errori}

::: errore Data not centred
If the data are far from the origin and we calculate $\tfrac1N\sum\vect{x}_i\vect{x}_i^{\mathsf T}$, the first axis points towards the mean and tells where the cloud is, saying nothing about its shape.
:::

::: errore Inhomogeneous units of measurement
With height in millimetres and mass in kilograms the variance of the height dominates, and the first component is almost the height itself. When the quantities have different units we divide each by its own standard deviation, and work with the correlations.
:::

::: errore Principal component and regression line
Regression minimises the vertical deviations, the principal component the perpendicular distances. For the four students the first has slope $\tfrac45$, the second $1$. Regression predicts one variable from the other, the principal component sums up both.
:::

## Exercises {#esercizi}

::: esercizio Variance along a direction [base]
With $C=\begin{pmatrix}5&4\\4&5\end{pmatrix}$ calculate the variance along $(1,0)$ and along $\left(\tfrac35,\tfrac45\right)$.
>>> soluzione
**The first.** $5$, the top left element.
---
**The second.** $5\cdot\tfrac9{25}+2\cdot4\cdot\tfrac{12}{25}+5\cdot\tfrac{16}{25}=\tfrac{45+96+80}{25}=\tfrac{221}{25}=8.84$.
---
**The comparison.** It is close to the maximum, $9$: the direction $\left(\tfrac35,\tfrac45\right)$ is only $8°$ from the diagonal.
:::

::: esercizio Natural frequencies from the stiffness matrix [base]
Two masses of $2$ kg have $K=\begin{pmatrix}50&-18\\-18&50\end{pmatrix}$ N/m. Find the two angular frequencies.
>>> soluzione
**The eigenvalues.** With equal elements on the diagonal: $50-18=32$ along $(1,1)$ and $50+18=68$ along $(1,-1)$.
---
**The angular frequencies.** $\sqrt{32/2}=4$ and $\sqrt{68/2}=\sqrt{34}\approx 5.83$ radians per second.
:::

::: esercizio Direction and share of the variance [medio]
A covariance is $C=\begin{pmatrix}6&2\\2&3\end{pmatrix}$. Find the principal components and the share of variance of the first.
>>> soluzione
**The eigenvalues.** $\lambda^2-9\lambda+14=0$: $7$ and $2$.
---
**The directions.** For $7$: $-x+2y=0$, that is $(2,1)$. For $2$: $(1,-2)$.
---
**The share.** $\tfrac79\approx 78\%$.
:::

::: esercizio Zero correlation between components [medio]
Show that the coordinates of the data along two different principal components have zero covariance.
>>> soluzione
**The coordinates.** $y_i=\vect{q}_1\cdot\vect{d}_i$ and $z_i=\vect{q}_2\cdot\vect{d}_i$, both with zero mean.
---
**The covariance.** $\tfrac1N\sum y_iz_i=\vect{q}_1^{\mathsf T}C\vect{q}_2=\lambda_2\,\vect{q}_1\cdot\vect{q}_2=0$.
---
**The meaning.** The change of basis has removed the linear links between the variables. Other, curved links may remain.
:::

::: esercizio Normal modes of three masses [avanzato]
Three equal masses between two walls, with four equal springs, have $K=k\begin{pmatrix}2&-1&0\\-1&2&-1\\0&-1&2\end{pmatrix}$. Verify that $(1,\sqrt2,1)$, $(1,0,-1)$, $(1,-\sqrt2,1)$ are the modes and order the frequencies.
>>> soluzione
**The first.** $K(1,\sqrt2,1)=k(2-\sqrt2,\;2\sqrt2-2,\;2-\sqrt2)=k(2-\sqrt2)(1,\sqrt2,1)$.
---
**The second.** $K(1,0,-1)=k(2,0,-2)$: eigenvalue $2k$. The central mass stays still.
---
**The third.** Eigenvalue $k(2+\sqrt2)$: neighbouring masses move in opposite directions.
---
**The order.** The frequencies grow like $\sqrt{0.59}$, $\sqrt2$, $\sqrt{3.41}$. The more often the movement changes direction along the row, the faster it is: the same order as the harmonics of a guitar string.
:::

## Did you get it? {#domande}

::: domanda Nearly isotropic covariance
The two eigenvalues of the covariance are almost equal. What can we say about the first principal component?
( ) It sums up the data very well. | It explains about half of the variance, as much as any direction.
(x) Its direction is unreliable. | The cloud is almost round, and a few more data can turn the axis a great deal.
( ) It coincides with the $x$ axis. | No direction is favoured, not even that one.
:::

::: domanda Evolution along a single mode
A system with symmetric $K$ is started exactly along an eigenvector, from rest. What do we observe?
( ) All the modes switch on little by little. | The equations of the modes are separate: those that are off stay off.
(x) All the masses oscillate with the same frequency, and the ratios between the displacements stay fixed. | $\vect{x}(t)=\cos(\omega t)\,\vect{q}$: the common amplitude changes, the shape does not.
( ) Each mass oscillates with its own frequency. | The masses are linked; it is the modes that have their own frequencies.
:::

::: domanda Share of explained variance
The eigenvalues of a $4\times 4$ covariance are $12,\,6,\,1.5,\,0.5$. How much variance do the first two components keep?
( ) Half, because they are two out of four. | What counts is the eigenvalues, and the first two are the largest.
(x) $90\%$. | $\tfrac{12+6}{20}=0.9$.
( ) $60\%$. | It is the share of the first alone, $\tfrac{12}{20}$.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- Covariance, stiffness, inertia, Hessian: symmetric matrices, each with its own principal axes.
- The first principal component is the direction in which the data vary the most, and the line nearest to them.
- The normal modes oscillate each on its own, with $\omega_i=\sqrt{\lambda_i/m}$.
- Before looking for the components we remove the mean and look at the units.
- Almost equal eigenvalues: unreliable axes.
:::

**Before this lesson**: [Principal axes, inertia, Sylvester's criterion](unit:teorema-spettrale-e-forme-quadratiche-3).

**After this lesson**: [Singular values and vectors](unit:decomposizione-ai-valori-singolari-1), which takes the same ideas to matrices of every shape.

**Further reading**: K. Pearson, “On Lines and Planes of Closest Fit”, *Philosophical Magazine*, 1901; H. Goldstein, *Classical Mechanics*, the chapters on oscillations and the rigid body.

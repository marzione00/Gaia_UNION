---
unit: integrali-multipli-4
titolo: Masses, centroids, probabilities
sottotitolo: The same integral weighs a planet, spins a flywheel and predicts a meeting
volume: Numerantia, galaxy of mathematics
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema On a single finger
A waiter balances on one finger a tray shaped like half a disc. Where must he place the finger? A director wants to know with what probability two actors, arriving at random within the hour, will cross each other on the set. A geophysicist knows the density of the Earth layer by layer and wants its mass. Are these three different questions?
:::

Each time there is something spread over a region, matter or probability, with a density saying how much there is per unit of area. The integral gathers it. What changes is only **what** is gathered: the density itself, the density times a coordinate, the density times the square of a distance. From these few integrals come the mass, the balance point, the effort of setting an object spinning, the probability of an event.

## The idea in words {#idea}

::: idea A seesaw with infinitely many children
A seesaw balances about the point where the moments cancel: every child counts for his weight multiplied by the distance from the pivot. The **centre of mass** is the average of the positions, weighted by the masses. If the mass is spread continuously the average becomes a quotient of two integrals.
:::

A probability density behaves like a total mass equal to one, poured over the plane of possible cases. The probability of an event is the mass fallen on the region describing it. The mean value is the centre of mass. The variance measures how far the mass lies from the centre of mass, and in mechanics the same quantity is called moment of inertia. It is one of the cases in which a single calculation serves two sciences.

The analogy between mass and probability has two limits.

- Mass occupies a place, probability describes what we know. New information moves it instantly, something no mass can do.
- A probability density can be greater than one at a point. Only the integrals are probabilities, and those lie between zero and one.

## The guided experiment {#esperimento}

::: previsione The finger under the tray
The tray is half a disc of radius $30$ cm, uniform. How far from the straight side is the balance point?
( ) $15$ cm, half way up
(x) about $12.7$ cm
( ) $10$ cm, one third of the way
>>> esito
The strips near the straight side are longer and weigh more: the point drops below the middle. One third is the answer for the triangle, which narrows more quickly. For half a disc it is $\tfrac{4R}{3\pi}=0.424\,R$.
:::

::: laboratorio doppi
{"vista":"fette","f":"y","x":[-1,1],"sotto":"0","sopra":"sqrt(1-x^2)","altra":{"y":[0,1],"sinistra":"-sqrt(1-y^2)","destra":"sqrt(1-y^2)"},"finestra":[-1.35,1.35],"cy":0.5,"da":0.6,"scelte":[{"nome":"⟦il vassoio¦the tray⟧","f":"y","x":[-1,1],"sotto":"0","sopra":"sqrt(1-x^2)","altra":{"y":[0,1],"sinistra":"-sqrt(1-y^2)","destra":"sqrt(1-y^2)"},"finestra":[-1.35,1.35],"cy":0.5,"da":0.6},{"nome":"⟦due attese¦two waits⟧","f":"exp(-x-y)","x":[0,2],"sotto":"0","sopra":"2-x","altra":{"y":[0,2],"sinistra":"0","destra":"2-y"},"finestra":[-0.4,2.9],"cy":0.9,"da":0.5},{"nome":"⟦una mensola triangolare¦a triangular shelf⟧","f":"x","x":[0,3],"sotto":"0","sopra":"3-x","altra":{"y":[0,3],"sinistra":"0","destra":"3-y"},"finestra":[-0.6,4.2],"cy":1.3,"da":0.5}]}
---
For the tray of radius $1$ take the slice to the end and read $\iint y\,dA$; divide it by the area, $\tfrac\pi2$. In the “two waits” the integral is a probability: which one? For the shelf divide by the area, $4.5$: where is the centre of mass?
:::

The tray gives $\tfrac23$ divided by $\tfrac\pi2$, that is $0.424$. The two waits both have mean one minute: the region $x+y\le2$ contains the cases in which the sum stays within two minutes, and the probability is $0.594$. The shelf has its centre of mass at $(1,1)$, one third of the way from each side.

## The formalism {#formalismo}

Let $\delta(x,y)$ be the density, in kilograms per square metre.

| What is gathered | Integral | Meaning |
|---|---|---|
| the density | $M=\iint_D\delta\,dA$ | the mass |
| density times position | $\bar x=\tfrac1M\iint_Dx\,\delta\,dA$, and likewise $\bar y$ | the centre of mass |
| density times squared distance | $I=\iint_Dd^2\,\delta\,dA$ | the moment of inertia about the axis from which $d$ is measured |

::: lettura The balance point
{"w":412,"h":226,"items":[{"t":"poly","pts":[[364.0,190.0],[363.8,181.7],[363.1,173.5],[362.1,165.3],[360.5,157.1],[358.6,149.1],[356.3,141.2],[353.5,133.4],[350.3,125.7],[346.8,118.3],[342.8,111.0],[338.5,103.9],[333.8,97.1],[328.8,90.6],[323.4,84.3],[317.7,78.3],[311.7,72.6],[305.4,67.2],[298.9,62.2],[292.1,57.5],[285.0,53.2],[277.7,49.2],[270.3,45.7],[262.6,42.5],[254.8,39.7],[246.9,37.4],[238.9,35.5],[230.7,33.9],[222.5,32.9],[214.3,32.2],[206.0,32.0],[197.7,32.2],[189.5,32.9],[181.3,33.9],[173.1,35.5],[165.1,37.4],[157.2,39.7],[149.4,42.5],[141.7,45.7],[134.3,49.2],[127.0,53.2],[119.9,57.5],[113.1,62.2],[106.6,67.2],[100.3,72.6],[94.3,78.3],[88.6,84.3],[83.2,90.6],[78.2,97.1],[73.5,103.9],[69.2,111.0],[65.2,118.3],[61.7,125.7],[58.5,133.4],[55.7,141.2],[53.4,149.1],[51.5,157.1],[49.9,165.3],[48.9,173.5],[48.2,181.7],[48.0,190.0]],"close":true,"c":"ax","w":3},{"t":"line","p":[206,190,206,32],"c":"muted","w":1.3,"dash":true},{"t":"poly","pts":[[82.0,97.6],[330.0,97.6],[330.0,86.5],[82.0,86.5]],"close":true,"c":"force2","w":2.8,"parte":"s"},{"t":"arrow","p":[272.4,190,272.4,97.6],"c":"force","w":2.8,"parte":"h"},{"t":"text","p":[286.4,147.0],"s":"y","size":18,"c":"force","i":true,"parte":"h"},{"t":"circle","p":[206,122.9,7],"c":"accent","parte":"g"},{"t":"text","p":[186,128.9],"s":"G","size":19,"c":"accent","i":true,"parte":"g"},{"t":"text","p":[126,212],"s":"R","size":17,"c":"muted","i":true},{"t":"text","p":[149.1,78.0],"s":"2√(R² − y²)","size":15,"c":"force2","parte":"s"}]}
---
$$\bar y=\frac1{|D|}\iint_Dy\,dA=\frac1{|D|}\int_0^R\parte{h}{y}\cdot\parte{s}{2\sqrt{R^2-y^2}}\;dy=\parte{g}{\frac{4R}{3\pi}}$$

[s] $2\sqrt{R^2-y^2}$ : the length of the strip at height $y$: how much it weighs
[h] $y$ : the arm: at what height it lies
[g] $G$ : the centre of mass, below the middle because the long strips are at the bottom
:::

**Three dimensions.** We add one integral: $\iiint f\,dV$ is calculated in three passes, from the inside outwards, and the same change of variables holds with a three by three determinant. A body with spherical symmetry is weighed in shells: a shell of radius $\rho$ and thickness $d\rho$ has volume $4\pi\rho^2\,d\rho$.

**Probability.** If two quantities have joint density $p(x,y)$, then $P\big((X,Y)\in D\big)=\iint_Dp\,dA$ and the mean of a function is $E[g(X,Y)]=\iint g\,p\,dA$.

**Many dimensions.** With $n$ divisions per side a grid in $d$ dimensions has $n^d$ cells: with $d=10$ and $n=10$ they are ten billion. The **Monte Carlo** method abandons the grid and chooses $N$ points at random. The mean of the values of $f$, times the volume of the region, estimates the integral with an error that falls like $\tfrac1{\sqrt N}$ **in any dimension**. In two dimensions it is slow, in twenty it is often the only way.

::: approfondimento A convalescence and a game of patience
In 1946 Stanisław Ulam, confined to bed by an illness, was playing patience and wondered what the probability of a game coming out was. Counting the combinations was hopeless. He then thought of playing a hundred games and counting. At Los Alamos he worked on neutrons crossing matter, a problem with many variables and integrals out of reach: he proposed to John von Neumann to play at random with neutrons too, on the first electronic computers. Nicholas Metropolis suggested the name, thinking of an uncle of Ulam's who borrowed money because he “just had to go to Monte Carlo”. Today the same method gives the price of financial products, the doses in radiotherapy, the light in animated films, where every point of the picture is an integral over all the paths a ray can take.
:::

## The proofs {#dimostrazione}

**The parallel axis theorem.** Let $I_G$ be the moment of inertia about an axis perpendicular to the plane through the centre of mass, and $I_P$ that about the parallel axis through $P$, at distance $d$. With the origin at $G$ and $P=(a,b)$,

$$I_P=\iint\big((x-a)^2+(y-b)^2\big)\delta\,dA=I_G-2a\iint x\,\delta\,dA-2b\iint y\,\delta\,dA+(a^2+b^2)M.$$

The two central integrals are $M\bar x$ and $M\bar y$, which are zero because the origin is the centre of mass. What remains is $I_P=I_G+Md^2$. In probability the same line says that the mean squared deviation about a number $c$ is the variance plus $(c-\mu)^2$: it is smallest when $c$ is the mean. $\square$

**Pappus's theorem.** A region of area $A$ lying on one side of the $x$ axis turns about the axis. Every element $dA$ at height $y$ travels a circle of length $2\pi y$ and generates a volume $2\pi y\,dA$. Adding up, $V=2\pi\iint y\,dA=2\pi\bar y\cdot A$: the area times the road travelled by the centre of mass. $\square$

## Worked examples {#esempi}

::: esempio Which reaches the bottom first
A ring, a solid disc and a ball, of equal mass and radius, roll down a ramp. Which wins?

**The ring.** All the mass is at distance $R$: $I=MR^2$.

**The disc.** $\delta=\tfrac M{\pi R^2}$, hence $I=\delta\int_0^{2\pi}\int_0^Rr^2\cdot r\,dr\,d\theta=\tfrac M{\pi R^2}\cdot\tfrac{\pi R^4}2=\tfrac12MR^2$.

**The ball.** With spherical coordinates $I=\tfrac25MR^2$.

**The race.** The acceleration is $\tfrac{g\sin\alpha}{1+I/(MR^2)}$: the ball has $0.71\,g\sin\alpha$, the disc $0.67$, the ring $0.5$. Mass and radius cancel: only the way the mass is distributed counts.
:::

::: esempio Crossing on the set
Two actors arrive at random and independent times between $9$ and $10$, and each stays a quarter of an hour. With what probability do they meet?

**The plane of cases.** The two arrivals $x$, $y$ in hours are a point of the square $[0,1]^2$, with density $1$.

**The event.** $|x-y|\le\tfrac14$: a band around the diagonal. Outside remain two triangles with legs $\tfrac34$.

**The probability.** $1-\left(\tfrac34\right)^2=\tfrac7{16}=0.44$. The density is constant, and the integral is an area.
:::

The program looks for the average distance between two points chosen at random in a square of side one: a four-dimensional integral, with exact value $0.521405$.

```python Four dimensions at random
from math import dist, sqrt
from random import random, seed

seed(7)
exact = 0.521405
for n in (100, 10_000, 1_000_000):
    total = squares = 0.0
    for _ in range(n):
        d = dist((random(), random()), (random(), random()))
        total += d
        squares += d * d
    mean = total / n
    uncertainty = sqrt((squares / n - mean**2) / n)
    print(f"{n:8} points: {mean:.4f} ± {uncertainty:.4f}   deviation {mean - exact:+.4f}")
>>> uscita
     100 points: 0.5431 ± 0.0222   deviation +0.0217
   10000 points: 0.5202 ± 0.0025   deviation -0.0012
 1000000 points: 0.5210 ± 0.0002   deviation -0.0004
```

A hundred times more points, ten times more precision. The method states its own uncertainty, and this is part of its worth.

## Common mistakes {#errori}

::: errore Dividing by the area when the density varies
The centre of mass has the **mass** in the denominator. Area and mass are interchangeable only if the body is uniform.
:::

::: errore Looking for the centre of mass inside the body
In a ring or a boomerang it lies in empty space. It is an average of positions, and an average can fall where there are no data.
:::

::: errore Adding moments of inertia about different axes
Moments add up if the axis is the same. First they are all brought to the common axis with the parallel axis theorem.
:::

## Exercises {#esercizi}

::: esercizio The centre of mass of a triangle [base]
Find the centre of mass of the uniform shelf with vertices $(0,0)$, $(3,0)$, $(0,3)$.
>>> soluzione
**The area.** $\tfrac92$.
---
**The integral.** $\int_0^3x(3-x)\,dx=\tfrac{27}2-9=\tfrac92$.
---
**The point.** $\bar x=1$, and by symmetry $\bar y=1$: it is the average of the three vertices.
:::

::: esercizio A tighter appointment [base]
Redo the calculation of the two actors if each waits ten minutes.
>>> soluzione
**The event.** $|x-y|\le\tfrac16$.
---
**The probability.** $1-\left(\tfrac56\right)^2=\tfrac{11}{36}=0.31$. Ten minutes are a sixth of the hour, and the probability is almost a third: one can arrive before or after.
:::

::: esercizio A turning door [medio]
A uniform door has width $a$ and mass $M$. Find the moment of inertia about the hinges. Check it with the parallel axis theorem, knowing that about the central axis it is $\tfrac{Ma^2}{12}$.
>>> soluzione
**The integral.** With height $h$, $\delta=\tfrac M{ah}$: $I=\int_0^h\int_0^ax^2\,\delta\,dx\,dy=\tfrac M{ah}\cdot\tfrac{a^3h}3=\tfrac{Ma^2}3$.
---
**The check.** $\tfrac{Ma^2}{12}+M\left(\tfrac a2\right)^2=\tfrac{Ma^2}{12}+\tfrac{3Ma^2}{12}=\tfrac{Ma^2}3$.
:::

::: esercizio Weighing the Earth in shells [medio]
A rough model gives the Earth a density falling from the centre to the surface: $\delta=13-10\,\tfrac\rho R$, in tonnes per cubic metre. Find the average density.
>>> soluzione
**The mass.** $\int_0^R\left(13-10\tfrac\rho R\right)4\pi\rho^2\,d\rho=4\pi R^3\left(\tfrac{13}3-\tfrac{10}4\right)=4\pi R^3\cdot\tfrac{11}6$.
---
**The average.** Divide by $\tfrac43\pi R^3$: $3\cdot\tfrac{11}6=5.5$ tonnes per cubic metre, very close to the measured value.
---
**The comparison.** Half way out the density is $8$. The average is lower because the outer shells have much more volume.
:::

::: esercizio A ball in any dimension [avanzato]
Let $V_d$ be the volume of the ball of radius $1$ in $d$ dimensions. Calculate in two ways $\int e^{-|\mathbf x|^2}$ over all space and obtain $V_5$. What part of the cube of side $2$ does that ball fill?
>>> soluzione
**Coordinate by coordinate.** It is a product of $d$ bells: $\pi^{d/2}$.
---
**In shells.** A shell has volume $d\,V_d\,\rho^{d-1}d\rho$. Integrating by parts and setting $t=\rho^2$: $V_d\int_0^\infty t^{d/2}e^{-t}\,dt$.
---
**For $d=5$.** The last integral is $\tfrac52\cdot\tfrac32\cdot\tfrac12\sqrt\pi=\tfrac{15\sqrt\pi}8$, hence $V_5=\tfrac{8\pi^2}{15}=5.26$.
---
**The cube.** $\tfrac{5.26}{32}=16\%$, against $79\%$ in the plane. As the dimensions grow almost all the volume of a cube lies in its corners, and this is one of the reasons why data with many variables mislead intuition.
:::

## Did you get it? {#domande}

::: domanda The right quotient
A plate has variable density $\delta(x,y)$. The $x$ coordinate of its centre of mass is:
( ) $\iint x\,dA$ divided by the area | It holds if the density is constant.
(x) $\iint x\,\delta\,dA$ divided by $\iint\delta\,dA$ | Average of the positions, weighted by the mass.
( ) $\iint x\,\delta\,dA$ divided by the area | The denominator needs the total mass.
:::

::: domanda A skater
A spinning skater pulls her arms in. Her moment of inertia:
( ) Stays the same, because the mass is the same. | Where the mass lies counts too.
( ) Grows, because she spins faster. | The speed grows precisely as a consequence.
(x) Falls, because the mass moves closer to the axis. | Every element weighs with the square of the distance.
:::

::: domanda When chance pays
For an integral in $12$ variables we prefer Monte Carlo to a grid because:
( ) It gives the exact value. | It gives an estimate with its uncertainty.
(x) The error falls at the same rate in every dimension. | A grid with ten points per side would have a million million of them.
( ) With few points it is always more accurate. | In one or two dimensions a grid wins easily.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- The integral of a density is a mass, or a probability.
- The centre of mass is the average of the positions weighted by the mass: the same calculation as the mean value.
- The moment of inertia weighs every element by the square of its distance from the axis, as the variance does from the mean.
- In many dimensions we choose at random, and the error falls like $\tfrac1{\sqrt N}$.
:::

**Before this lesson**: [Made-to-measure coordinates](unit:integrali-multipli-3). For densities: [Probability as area](unit:variabili-continue-1).

**After this lesson**: [Motion along a curve](unit:curve-superfici-e-campi-1).

**Further reading**: N. Metropolis and S. Ulam, *The Monte Carlo Method*, 1949; G. Pólya, *Mathematics and Plausible Reasoning*, volume 1.

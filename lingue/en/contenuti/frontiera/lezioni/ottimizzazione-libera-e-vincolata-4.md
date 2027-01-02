---
unit: ottimizzazione-libera-e-vincolata-4
titolo: Gradient descent and conditioning
sottotitolo: Why narrow valleys slow us down, how to speed up, what is really being optimised
volume: Numerantia, galaxy of mathematics
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Slow convergence and different scales
A model with only two parameters is trained with gradient descent. In the first ten steps the error collapses, then for seven hundred steps it hardly falls. The two parameters have different units: one measures age in years, the other income in euros. After rescaling the data the same program finishes in twenty steps. What has changed in the landscape?
:::

Finding a minimum on paper and finding it in a reasonable time are two different problems. The second depends on the shape of the valley. In this lesson we measure that shape with a number, see how the most used methods get around it, and then take a step back: every optimisation begins with a choice about what to make small, and a hasty choice produces optima that nobody needs.

## The idea in words {#idea}

::: idea In a gully the steepest way goes sideways
In a round bowl the gradient points to the bottom. In a long narrow valley it points almost only towards the opposite wall. The descent bounces from one side to the other, and the useful journey, the one along the axis, proceeds by tiny steps.
:::

The step is the weak point. To avoid crashing against the walls it must be as short as the steepest direction demands; and the gentle direction, with so short a step, takes for ever. The ratio between the two curvatures decides everything.

Two remedies come from physics and from geometry. A heavy ball, unlike a hiker, remembers its motion: the sideways bounces cancel each other, the speed along the valley accumulates. It is the idea of **momentum**. The other remedy is to change the units of measurement until the valley becomes round: this is what, in different ways, data normalisation and Newton's method do.

The analogy of the ball has two limits.

- A real ball loses energy to friction and stops. Here the friction must be dosed: too little and we oscillate for a long time around the bottom, too much and the momentum vanishes.
- Feeling the ground costs. With a billion data points calculating the exact gradient at every step is a waste, and we use an estimate made on a few randomly chosen examples.

## The guided experiment {#esperimento}

::: previsione Effect of the condition number
On a bowl with curvatures $1$ and $10$ a well-tuned descent takes about $70$ steps for a certain precision. With curvatures $1$ and $100$ it takes about:
( ) $70$, because the step adapts
( ) $140$
(x) $700$
>>> esito
The number of steps grows like the ratio of the curvatures. With well-dosed momentum it grows like its **square root**: from about $27$ to about $95$ steps. With a thousand the comparison becomes $7000$ against about $320$.
:::

::: laboratorio livelli
{"vista":"discesa","f":"x^2/2+10*y^2","x":[-3,3],"x0":-2.6,"y0":0.8,"eta":0.09,"passi":25,"scelte":[{"nome":"narrow valley","f":"x^2/2+10*y^2","x":[-3,3],"x0":-2.6,"y0":0.8,"eta":0.09,"passi":25},{"nome":"the same, rescaled","f":"x^2/2+y^2/2","x":[-3,3],"x0":-2.6,"y0":0.8,"eta":0.9,"passi":4},{"nome":"curved valley","f":"(1-x)^2/4+5*(y-x^2/2)^2","x":[-2.4,2.6],"cy":0.8,"x0":-1.8,"y0":1.6,"eta":0.03,"passi":60}]}
---
In the narrow valley bring $\eta$ just below $0.1$ and watch the bounces; then halve it: they disappear, and how far is the bottom after $25$ steps? In the rescaled version a few long steps are enough. In the curved valley, are a hundred steps enough to reach the minimum at $(1;\,0.5)$?
:::

In the narrow valley no step satisfies both directions. Rescaling $y$ the curves become circles and the gradient points straight at the centre. The curved valley is a gentle version of a famous test case, proposed by Howard Rosenbrock in 1960: we go down quickly to the floor of the gully, and then proceed slowly along the bend. With $\eta=0.03$ it takes about five hundred steps.

## The formalism {#formalismo}

::: definizione Condition number
For a function with Hessian $H$ whose eigenvalues lie between $m>0$ and $M$, the **condition number** is $\kappa=\tfrac Mm$: how many times the steepest direction is more curved than the gentlest.
:::

::: legge Rate of convergence of the descent
On a quadratic function the descent converges if and only if $0<\eta<\tfrac2M$. The best step is $\eta=\tfrac2{m+M}$, and every step multiplies the error by at most $\dfrac{\kappa-1}{\kappa+1}$.
:::

::: lettura Two ways of travelling a valley
{"w":412,"h":212,"items":[{"t":"poly","pts":[[166.3,110.7],[172.9,113.6],[173.7,113.9],[179.5,115.2],[186.2,116.3],[192.8,117.1],[199.4,117.5],[206.0,117.7],[212.6,117.5],[219.2,117.1],[225.8,116.3],[232.5,115.2],[238.3,113.9],[239.1,113.6],[245.7,110.7],[247.2,109.9],[249.7,106.0],[247.2,102.1],[245.7,101.3],[239.1,98.4],[238.3,98.1],[232.5,96.8],[225.8,95.7],[219.2,94.9],[212.6,94.5],[206.0,94.3],[199.4,94.5],[192.8,94.9],[186.2,95.7],[179.5,96.8],[173.7,98.1],[172.9,98.4],[166.3,101.3],[164.8,102.1],[162.3,106.0],[164.8,109.9],[166.3,110.7]],"c":"muted","w":1.5},{"t":"poly","pts":[[120.0,110.4],[123.5,113.9],[126.6,115.8],[130.4,117.8],[133.3,119.0],[139.9,121.3],[141.2,121.8],[146.5,123.1],[153.1,124.6],[158.7,125.7],[159.7,125.9],[166.3,126.8],[172.9,127.6],[179.5,128.3],[186.2,128.8],[192.8,129.1],[199.4,129.3],[206.0,129.4],[212.6,129.3],[219.2,129.1],[225.8,128.8],[232.5,128.3],[239.1,127.6],[245.7,126.8],[252.3,125.9],[253.3,125.7],[258.9,124.6],[265.5,123.1],[270.8,121.8],[272.1,121.3],[278.7,119.0],[281.6,117.8],[285.4,115.8],[288.5,113.9],[292.0,110.4],[292.4,109.9],[293.6,106.0],[292.4,102.1],[292.0,101.6],[288.5,98.1],[285.4,96.2],[281.6,94.2],[278.7,93.0],[272.1,90.7],[270.8,90.2],[265.5,88.9],[258.9,87.4],[253.3,86.3],[252.3,86.1],[245.7,85.2],[239.1,84.4],[232.5,83.7],[225.8,83.2],[219.2,82.9],[212.6,82.7],[206.0,82.6],[199.4,82.7],[192.8,82.9],[186.2,83.2],[179.5,83.7],[172.9,84.4],[166.3,85.2],[159.7,86.1],[158.7,86.3],[153.1,87.4],[146.5,88.9],[141.2,90.2],[139.9,90.7],[133.3,93.0],[130.4,94.2],[126.6,96.2],[123.5,98.1],[120.0,101.6],[119.6,102.1],[118.4,106.0],[119.6,109.9],[120.0,110.4]],"c":"muted","w":1.5},{"t":"poly","pts":[[73.7,114.2],[77.6,117.8],[80.3,119.6],[83.7,121.8],[87.0,123.4],[92.0,125.7],[93.6,126.3],[100.2,128.7],[103.1,129.7],[106.8,130.7],[113.4,132.5],[117.9,133.6],[120.0,134.1],[126.6,135.4],[133.3,136.6],[138.9,137.6],[139.9,137.7],[146.5,138.6],[153.1,139.4],[159.7,140.1],[166.3,140.7],[172.9,141.2],[177.9,141.5],[179.5,141.6],[186.2,141.9],[192.8,142.1],[199.4,142.2],[206.0,142.3],[212.6,142.2],[219.2,142.1],[225.8,141.9],[232.5,141.6],[234.1,141.5],[239.1,141.2],[245.7,140.7],[252.3,140.1],[258.9,139.4],[265.5,138.6],[272.1,137.7],[273.1,137.6],[278.7,136.6],[285.4,135.4],[292.0,134.1],[294.1,133.6],[298.6,132.5],[305.2,130.7],[308.9,129.7],[311.8,128.7],[318.4,126.3],[320.0,125.7],[325.0,123.4],[328.3,121.8],[331.7,119.6],[334.4,117.8],[338.3,114.2],[338.6,113.9],[341.0,109.9],[341.8,106.0],[341.0,102.1],[338.6,98.1],[338.3,97.8],[334.4,94.2],[331.7,92.4],[328.3,90.2],[325.0,88.6],[320.0,86.3],[318.4,85.7],[311.8,83.3],[308.9,82.3],[305.2,81.3],[298.6,79.5],[294.1,78.4],[292.0,77.9],[285.4,76.6],[278.7,75.4],[273.1,74.4],[272.1,74.3],[265.5,73.4],[258.9,72.6],[252.3,71.9],[245.7,71.3],[239.1,70.8],[234.1,70.5],[232.5,70.4],[225.8,70.1],[219.2,69.9],[212.6,69.8],[206.0,69.7],[199.4,69.8],[192.8,69.9],[186.2,70.1],[179.5,70.4],[177.9,70.5],[172.9,70.8],[166.3,71.3],[159.7,71.9],[153.1,72.6],[146.5,73.4],[139.9,74.3],[138.9,74.4],[133.3,75.4],[126.6,76.6],[120.0,77.9],[117.9,78.4],[113.4,79.5],[106.8,81.3],[103.1,82.3],[100.2,83.3],[93.6,85.7],[92.0,86.3],[87.0,88.6],[83.7,90.2],[80.3,92.4],[77.6,94.2],[73.7,97.8],[73.4,98.1],[71.0,102.1],[70.2,106.0],[71.0,109.9],[73.4,113.9],[73.7,114.2]],"c":"muted","w":1.5},{"t":"poly","pts":[[27.4,117.8],[27.5,117.8],[31.8,121.8],[34.1,123.3],[37.6,125.7],[40.7,127.4],[44.8,129.7],[47.3,130.8],[53.9,133.6],[53.9,133.6],[60.5,136.0],[65.0,137.6],[67.1,138.2],[73.7,140.1],[78.9,141.5],[80.3,141.9],[87.0,143.4],[93.6,144.9],[96.3,145.5],[100.2,146.2],[106.8,147.3],[113.4,148.4],[119.7,149.4],[120.0,149.5],[126.6,150.3],[133.3,151.1],[139.9,151.8],[146.5,152.5],[153.1,153.1],[156.7,153.3],[159.7,153.6],[166.3,154.0],[172.9,154.3],[179.5,154.6],[186.2,154.8],[192.8,155.0],[199.4,155.1],[206.0,155.1],[212.6,155.1],[219.2,155.0],[225.8,154.8],[232.5,154.6],[239.1,154.3],[245.7,154.0],[252.3,153.6],[255.3,153.3],[258.9,153.1],[265.5,152.5],[272.1,151.8],[278.7,151.1],[285.4,150.3],[292.0,149.5],[292.3,149.4],[298.6,148.4],[305.2,147.3],[311.8,146.2],[315.7,145.5],[318.4,144.9],[325.0,143.4],[331.7,141.9],[333.1,141.5],[338.3,140.1],[344.9,138.2],[347.0,137.6],[351.5,136.0],[358.1,133.6],[358.1,133.6],[364.7,130.8],[367.2,129.7],[371.3,127.4],[374.4,125.7],[377.9,123.3],[380.2,121.8],[384.5,117.8],[384.6,117.8],[387.5,113.9],[389.3,109.9],[389.9,106.0],[389.3,102.1],[387.5,98.1],[384.6,94.2],[384.5,94.2],[380.2,90.2],[377.9,88.7],[374.4,86.3],[371.3,84.6],[367.2,82.3],[364.7,81.2],[358.1,78.4],[358.1,78.4],[351.5,76.0],[347.0,74.4],[344.9,73.8],[338.3,71.9],[333.1,70.5],[331.7,70.1],[325.0,68.6],[318.4,67.1],[315.7,66.5],[311.8,65.8],[305.2,64.7],[298.6,63.6],[292.3,62.6],[292.0,62.5],[285.4,61.7],[278.7,60.9],[272.1,60.2],[265.5,59.5],[258.9,58.9],[255.3,58.7],[252.3,58.4],[245.7,58.0],[239.1,57.7],[232.5,57.4],[225.8,57.2],[219.2,57.0],[212.6,56.9],[206.0,56.9],[199.4,56.9],[192.8,57.0],[186.2,57.2],[179.5,57.4],[172.9,57.7],[166.3,58.0],[159.7,58.4],[156.7,58.7],[153.1,58.9],[146.5,59.5],[139.9,60.2],[133.3,60.9],[126.6,61.7],[120.0,62.5],[119.7,62.6],[113.4,63.6],[106.8,64.7],[100.2,65.8],[96.3,66.5],[93.6,67.1],[87.0,68.6],[80.3,70.1],[78.9,70.5],[73.7,71.9],[67.1,73.8],[65.0,74.4],[60.5,76.0],[53.9,78.4],[53.9,78.4],[47.3,81.2],[44.8,82.3],[40.7,84.6],[37.6,86.3],[34.1,88.7],[31.8,90.2],[27.5,94.2],[27.4,94.2],[24.5,98.1],[22.7,102.1],[22.1,106.0],[22.7,109.9],[24.5,113.9],[27.4,117.8]],"c":"muted","w":1.5},{"t":"poly","pts":[[7.6,138.1],[14.2,140.9],[15.9,141.5],[20.8,143.3],[27.1,145.5],[27.4,145.6],[34.1,147.6],[40.3,149.4],[40.7,149.5],[47.3,151.2],[53.9,152.8],[56.3,153.3],[60.5,154.3],[67.1,155.6],[73.7,156.9],[75.7,157.3],[80.3,158.1],[87.0,159.2],[93.6,160.2],[100.2,161.2],[100.7,161.2],[106.8,162.0],[113.4,162.8],[120.0,163.6],[126.6,164.2],[133.3,164.9],[136.9,165.2],[139.9,165.4],[146.5,165.9],[153.1,166.3],[159.7,166.7],[166.3,167.1],[172.9,167.3],[179.5,167.6],[186.2,167.7],[192.8,167.9],[199.4,167.9],[206.0,168.0],[212.6,167.9],[219.2,167.9],[225.8,167.7],[232.5,167.6],[239.1,167.3],[245.7,167.1],[252.3,166.7],[258.9,166.3],[265.5,165.9],[272.1,165.4],[275.1,165.2],[278.7,164.9],[285.4,164.2],[292.0,163.6],[298.6,162.8],[305.2,162.0],[311.3,161.2],[311.8,161.2],[318.4,160.2],[325.0,159.2],[331.7,158.1],[336.3,157.3],[338.3,156.9],[344.9,155.6],[351.5,154.3],[355.7,153.3],[358.1,152.8],[364.7,151.2],[371.3,149.5],[371.7,149.4],[377.9,147.6],[384.6,145.6],[384.9,145.5],[391.2,143.3],[396.1,141.5],[397.8,140.9],[404.4,138.1]],"c":"muted","w":1.5},{"t":"poly","pts":[[7.6,73.9],[14.2,71.1],[15.9,70.5],[20.8,68.7],[27.1,66.5],[27.4,66.4],[34.1,64.4],[40.3,62.6],[40.7,62.5],[47.3,60.8],[53.9,59.2],[56.3,58.7],[60.5,57.7],[67.1,56.4],[73.7,55.1],[75.7,54.7],[80.3,53.9],[87.0,52.8],[93.6,51.8],[100.2,50.8],[100.7,50.8],[106.8,50.0],[113.4,49.2],[120.0,48.4],[126.6,47.8],[133.3,47.1],[136.9,46.8],[139.9,46.6],[146.5,46.1],[153.1,45.7],[159.7,45.3],[166.3,44.9],[172.9,44.7],[179.5,44.4],[186.2,44.3],[192.8,44.1],[199.4,44.1],[206.0,44.0],[212.6,44.1],[219.2,44.1],[225.8,44.3],[232.5,44.4],[239.1,44.7],[245.7,44.9],[252.3,45.3],[258.9,45.7],[265.5,46.1],[272.1,46.6],[275.1,46.8],[278.7,47.1],[285.4,47.8],[292.0,48.4],[298.6,49.2],[305.2,50.0],[311.3,50.8],[311.8,50.8],[318.4,51.8],[325.0,52.8],[331.7,53.9],[336.3,54.7],[338.3,55.1],[344.9,56.4],[351.5,57.7],[355.7,58.7],[358.1,59.2],[364.7,60.8],[371.3,62.5],[371.7,62.6],[377.9,64.4],[384.6,66.4],[384.9,66.5],[391.2,68.7],[396.1,70.5],[397.8,71.1],[404.4,73.9]],"c":"muted","w":1.5},{"t":"poly","pts":[[20.0,47.1],[44.4,155.1],[65.5,65.0],[83.9,140.2],[99.9,77.5],[113.8,129.8],[125.9,86.2],[136.4,122.5],[145.5,92.2],[153.4,117.5],[160.3,96.4],[166.3,114.0],[171.5,99.3]],"c":"force","w":2.4,"parte":"g"},{"t":"circle","p":[44.4,155.1,3],"c":"force","parte":"g"},{"t":"circle","p":[65.5,65.0,3],"c":"force","parte":"g"},{"t":"circle","p":[83.9,140.2,3],"c":"force","parte":"g"},{"t":"circle","p":[99.9,77.5,3],"c":"force","parte":"g"},{"t":"circle","p":[113.8,129.8,3],"c":"force","parte":"g"},{"t":"circle","p":[125.9,86.2,3],"c":"force","parte":"g"},{"t":"circle","p":[136.4,122.5,3],"c":"force","parte":"g"},{"t":"circle","p":[145.5,92.2,3],"c":"force","parte":"g"},{"t":"circle","p":[153.4,117.5,3],"c":"force","parte":"g"},{"t":"circle","p":[160.3,96.4,3],"c":"force","parte":"g"},{"t":"circle","p":[166.3,114.0,3],"c":"force","parte":"g"},{"t":"circle","p":[171.5,99.3,3],"c":"force","parte":"g"},{"t":"poly","pts":[[20.0,47.1],[47.9,170.8],[81.1,76.8],[111.1,106.2],[135.6,115.8],[154.4,98.5],[168.6,108.4],[179.0,106.7],[186.6,104.6],[192.1,106.8],[196.0,105.9],[198.9,105.8],[200.9,106.2]],"c":"force2","w":3,"parte":"i"},{"t":"circle","p":[47.9,170.8,3.4],"c":"force2","parte":"i"},{"t":"circle","p":[81.1,76.8,3.4],"c":"force2","parte":"i"},{"t":"circle","p":[111.1,106.2,3.4],"c":"force2","parte":"i"},{"t":"circle","p":[135.6,115.8,3.4],"c":"force2","parte":"i"},{"t":"circle","p":[154.4,98.5,3.4],"c":"force2","parte":"i"},{"t":"circle","p":[168.6,108.4,3.4],"c":"force2","parte":"i"},{"t":"circle","p":[179.0,106.7,3.4],"c":"force2","parte":"i"},{"t":"circle","p":[186.6,104.6,3.4],"c":"force2","parte":"i"},{"t":"circle","p":[192.1,106.8,3.4],"c":"force2","parte":"i"},{"t":"circle","p":[196.0,105.9,3.4],"c":"force2","parte":"i"},{"t":"circle","p":[198.9,105.8,3.4],"c":"force2","parte":"i"},{"t":"circle","p":[200.9,106.2,3.4],"c":"force2","parte":"i"},{"t":"circle","p":[20.0,47.1,5.5],"c":"ax"},{"t":"circle","p":[206,106,5],"c":"accent"},{"t":"text","p":[113.0,203.7],"s":"plain","size":16,"c":"force","parte":"g"},{"t":"text","p":[261.8,203.7],"s":"with momentum","size":16,"c":"force2","parte":"i"}]}
---
$$\parte{g}{\mathbf x\leftarrow\mathbf x-\eta\nabla f}\qquad\parte{i}{\mathbf v\leftarrow\beta\mathbf v-\eta\nabla f,\;\;\mathbf x\leftarrow\mathbf x+\mathbf v}$$

[g] $-\eta\nabla f$ : the plain descent bounces between the walls
[i] $\beta\mathbf v$ : with momentum every step remembers a part $\beta$ of the previous one
:::

The picture of the methods is ordered by how much information they use.

| Method | Uses | Suited to |
|---|---|---|
| stochastic descent | the gradient estimated on few data | millions of parameters, floods of data |
| with momentum, or with a step for each parameter | the history of the gradients too | neural networks |
| Newton: $\mathbf x\leftarrow\mathbf x-H^{-1}\nabla f$ | the curvature | few variables, great precision |

Newton makes any quadratic valley round and arrives in one step. The price is a linear system at every round, prohibitive with a million variables. Around a saddle, moreover, it points at the saddle: it should be used near a minimum.

**What to make small.** The function to be minimised is a declaration of intent. In models that learn from data a term penalising large parameters is often added, $E+\alpha\sum w_i^2$: we give up some precision on the known data in exchange for more stable answers on new ones. The term also improves the conditioning, because it adds $2\alpha$ to every eigenvalue of the Hessian.

::: approfondimento Goodhart's law
A celebrated nail factory of Soviet cartoons, rewarded for the number of pieces, produced tiny pins; rewarded for weight, a single enormous nail. The economist Charles Goodhart formulated in 1975 the observation that bears his name: a statistical regularity tends to collapse when it is used for control. Whoever optimises knows why. The minimum of a function is found by exploiting everything the function forgot to say. An algorithm that maximises the minutes spent on an application finds the minutes, and is silent about the rest. Before choosing the method, then, it pays to ask: if this quantity became perfect, would I be happy? What would get worse meanwhile? The answers become constraints, and the constraints have a multiplier that says how much they cost.
:::

## The proofs {#dimostrazione}

**The limit on the step.** In the directions of the eigenvectors of $H$ a quadratic is $\tfrac12\sum\mu_iz_i^2$, and the descent treats them separately: $z_i\leftarrow(1-\eta\mu_i)\,z_i$. We converge if $|1-\eta\mu_i|<1$ for every $i$, that is $\eta<\tfrac2{\mu_i}$; the most severe condition is that of $M$. $\square$

**The best step.** The worst factor is $\max(|1-\eta m|,|1-\eta M|)$. As $\eta$ grows the first falls and the second, beyond $\tfrac1M$, grows: the maximum is smallest when they are equal, $1-\eta m=\eta M-1$, that is $\eta=\tfrac2{m+M}$. The factor becomes $\tfrac{M-m}{M+m}=\tfrac{\kappa-1}{\kappa+1}$. $\square$

## Worked examples {#esempi}

::: esempio Estimate of the number of steps
With $\kappa=100$, how many steps of well-tuned descent reduce the error a million times?

**The factor.** $\tfrac{99}{101}=0.9802$ per step.

**The steps.** $\tfrac{\ln10^6}{-\ln0.9802}=\tfrac{13.8}{0.0200}\approx691$.

**The rule.** For large $\kappa$ the number of steps is about $\tfrac\kappa2\ln\tfrac1\varepsilon$. Rescaling the data, which can take $\kappa$ from $100$ to $2$, is worth more than a computer fifty times faster.
:::

::: esempio Optimal dose of a fertiliser
A field yields $R=40+0.8x-0.004x^2$ quintals with $x$ kilos of fertiliser. Wheat is worth $25$ euros per quintal, fertiliser $2$ euros per kilo, and beyond $80$ kilos the ground water suffers. How much should be used?

**Maximising the yield.** $0.8-0.008x=0$: $100$ kilos. It is the answer to the wrong question.

**Maximising the profit.** $25(0.8-0.008x)=2$: $x=90$.

**With the constraint.** $x\le80$ is active: we use $80$ kilos, and $\lambda=25(0.8-0.64)-2=2$ euros per kilo is what we give up to protect the ground water. With that number we can have a discussion: it is the implicit price of protection.
:::

The program counts the steps of the plain descent and of the one with momentum, both with the best parameters, as $\kappa$ grows.

```python The square root that saves
from math import hypot, sqrt

def steps(k, eta, beta):
    x, y, vx, vy, n = 1.0, 1.0, 0.0, 0.0, 0
    while hypot(x, y) > 1e-6:
        vx, vy = beta * vx - eta * x, beta * vy - eta * k * y
        x, y, n = x + vx, y + vy, n + 1
    return n

print("kappa     plain  momentum")
for k in (10, 100, 1000, 10000):
    r = sqrt(k)
    plain = steps(k, 2 / (1 + k), 0)
    momentum = steps(k, (2 / (1 + r)) ** 2, ((r - 1) / (r + 1)) ** 2)
    print(f"{k:5}  {plain:8}  {momentum:7}")
>>> uscita
kappa     plain  momentum
   10        71       27
  100       709       95
 1000      7082      321
10000     70811     1074
```

Multiplying $\kappa$ by ten the first column is multiplied by ten, the second by about three.

## Common mistakes {#errori}

::: errore Slowness attributed to the model
If one variable goes from $0$ to $1$ and another from $0$ to $100\,000$, the valley is extremely narrow. Before changing algorithm we bring the variables to the same scale.
:::

::: errore Stopping based on the value alone
A plateau looks like an arrival. We check the length of the gradient, and when possible restart from other points.
:::

::: errore Accuracy beyond that of the data
If the data have an error of $5\%$, finding the minimum to six digits is wasted effort. Near the bottom the function is flat: slightly different solutions are worth almost the same, and we can choose among them with other criteria.
:::

## Exercises {#esercizi}

::: esercizio Maximum admissible step [base]
For $f=3x^2+\tfrac12y^2$ find the Hessian, $\kappa$, the largest step and the best one.
>>> soluzione
**The Hessian.** Diagonal, with $6$ and $1$: $\kappa=6$.
---
**The steps.** Convergence for $\eta<\tfrac13$. The best is $\tfrac27=0.286$, with factor $\tfrac57$ at every step.
:::

::: esercizio Newton step in two variables [base]
For $f=x^2+xy+2y^2-7y$ take a Newton step from $(0,0)$. Why is it the last one?
>>> soluzione
**The data.** $\nabla f(0,0)=(0,-7)$, $H=\begin{pmatrix}2&1\\1&4\end{pmatrix}$, $\det H=7$.
---
**The step.** Solve $H\mathbf d=(0,7)$: $\mathbf d=\tfrac17(-7,14)=(-1,2)$.
---
**The arrival.** At $(-1,2)$: $f_x=-2+2=0$, $f_y=-1+8-7=0$. $f$ is quadratic, and its second order expansion is itself.
:::

::: esercizio Preconditioning by rescaling [medio]
$f(x,y)=\tfrac12x^2+\tfrac12\cdot10\,000\,y^2$. Which change of variable makes it round? How many steps are saved, roughly, to reduce the error a thousand times?
>>> soluzione
**The change.** $u=100y$: $f=\tfrac12(x^2+u^2)$, with $\kappa=1$.
---
**The steps before.** About $\tfrac{10\,000}2\ln1000\approx34\,500$.
---
**The steps after.** With $\eta=1$ just one. In practice the narrow directions rarely coincide with the axes, and a rotation is needed: it is principal component analysis.
:::

::: esercizio Quadratic regularisation [medio]
For two almost equal data points the error is $E=(w_1+w_2-2)^2+(w_1+1.01w_2-2.02)^2$. Find the minimum without a penalty, and explain why $E+0.1(w_1^2+w_2^2)$ gives a more reliable answer.
>>> soluzione
**Without a penalty.** The two squares vanish together: $0.01w_2=0.02$, $w_2=2$, $w_1=0$. If the second datum were $2.00$ we would have $w_2=0$, $w_1=2$: an error of $1\%$ turns the solution upside down.
---
**The reason.** Along $w_1=-w_2$ the function is almost flat: one eigenvalue of the Hessian is about $8$, the other about $5\cdot10^{-5}$, and $\kappa$ exceeds a hundred thousand.
---
**With the penalty.** The eigenvalues become about $8.2$ and $0.2$, $\kappa\approx41$. The solution is close to $w_1\approx w_2\approx0.98$, and changes little if the data change little.
:::

::: esercizio Stochastic gradient [avanzato]
$f(x)=\tfrac1n\sum_{i=1}^n\tfrac12(x-a_i)^2$. At every step we choose an $a_i$ at random and do $x\leftarrow x-\eta(x-a_i)$. Show that on average the step is the right one and find how much $x$ fluctuates in the long run, if the $a_i$ have variance $\sigma^2$.
>>> soluzione
**The mean.** The mean of $x-a_i$ is $x-\bar a=f'(x)$: the estimate is unbiased.
---
**The variance.** With $x'=(1-\eta)x+\eta a_i$, and $a_i$ independent of $x$: $V'=(1-\eta)^2V+\eta^2\sigma^2$.
---
**In the long run.** $V=\tfrac{\eta}{2-\eta}\sigma^2\approx\tfrac\eta2\sigma^2$. The point keeps trembling around the minimum, the less so the shorter the step. This is why the step is reduced as the training proceeds.
:::

## Did you get it? {#domande}

::: domanda Interpretation of the conditioning
Two problems have $\kappa=2$ and $\kappa=2000$. What do we predict?
( ) The second has many local minima. | $\kappa$ describes the shape of the bowl, and here there is only one.
(x) Plain descent on the second is about a thousand times slower. | The number of steps grows in proportion to $\kappa$.
( ) The second has more variables. | With only two variables $\kappa$ can be as large as we like.
:::

::: domanda Function of the momentum term
In a narrow valley momentum helps because:
( ) It finds the direction of the eigenvector. | It calculates no eigenvector: it uses only past gradients.
( ) It makes the steps shorter. | Along the axis it lengthens them.
(x) The sideways bounces offset each other and the progress accumulates. | Adding the recent steps leaves what they have in common.
:::

::: domanda Formal objective and real objective
A delivery algorithm minimises kilometres and finds a plan in which one driver works fourteen hours. What went wrong?
( ) The algorithm stopped in a local minimum. | It may have found the best of all, according to what it was asked.
(x) A constraint on the hours was missing. | The function was silent about what matters, and the optimum took advantage of it.
( ) The step was too long. | That concerns how we search, and here what is wrong is what we search for.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- The condition number measures how narrow the valley is and how many steps will be needed.
- The step must be below $\tfrac2M$; rescaling the variables is worth more than choosing a refined method.
- Momentum reduces the steps from $\kappa$ to $\sqrt\kappa$.
- The function to minimise is a choice: what it forgets is sacrificed.
:::

**Before this lesson**: [Lagrange multipliers](unit:ottimizzazione-libera-e-vincolata-3). For backpropagation: [Propagation of uncertainties and backpropagation](unit:funzioni-di-piu-variabili-4).

**After this lesson**: [The double integral and Fubini's theorem](unit:integrali-multipli-1).

**Further reading**: I. Goodfellow, Y. Bengio and A. Courville, *Deep Learning*, chapter 8; G. Goh, *Why Momentum Really Works*, Distill, 2017.

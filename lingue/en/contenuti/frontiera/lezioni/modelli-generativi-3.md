---
unit: modelli-generativi-3
titolo: Diffusion models
sottotitolo: Learning to clean a little, and doing it many times
volume: Cogitastra, galaxy of data and AI
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Diffusion and time reversal
Pour a drop of ink into a glass of water. In a minute the drop becomes a thread, then a cloud, then a uniform grey. Ruining the shape is easy and happens by itself. And if somebody filmed thousands of drops while they dissolve, could they learn to run the film backwards?
:::

Generating an image in one stroke is hard. Ruining it is trivial: it is enough to add noise. The idea is to teach a network only the smallest reverse step, removing **a little** noise, and then to repeat it starting from pure noise.

## The idea in words {#idea}

::: idea The sculptor in the dark
A sculptor receives a shapeless block and a single skill: looking at a block they can say “if there is a statue in here, it is probably made like this”. The first time the answer is extremely vague. They remove a little material in that direction and look again. At every blow the statue shows better, and the answer becomes more precise. After fifty blows the block is a statue, which nobody had decided at the start.
:::

The skill is a network that **estimates the clean image**, given the noise. The blows are the steps of the generation.

The analogy has two limits.

- A block of marble contains any statue. Here the starting point matters: from two different noises come different images, from the same noise always the same, if the steps involve no chance.
- The sculptor knows statues. The network knows what it has seen, and too diligent a sculptor would remake only those.

## The guided experiment {#esperimento}

::: previsione Optimal reconstruction and memorisation
We give the sculptor the eighty true examples and let them calculate the **exact** estimate of the clean point, without errors. Starting from $140$ different noises, what do they produce?
( ) New points, scattered along the shape.
(x) The starting examples, one on top of another.
( ) Noise: a network is needed to generalise.
( ) The mean of all the examples.
>>> esito
Every point ends up on an example already seen. Whoever knows only those examples, and calculates perfectly, can produce only those. With a halo of $0.1$ around every example the new points are on average $0.09$ from the nearest, and still follow the shape.
:::

::: laboratorio genera
{"vista":"diffusione","scelte":[{"nome":"two half-moons","esempi":"lune","alone":0.1},{"nome":"a ring","esempi":"anello","alone":0.1},{"nome":"only five examples","esempi":"pochi","alone":0}]}
---
Start the steps and follow a few trails. Then bring the halo to zero and see where the points end; finally bring it to the maximum.
:::

In the first steps the points move little and all towards the centre: the estimate is still the mean of everything. The decisions, which half-moon, which stretch, come halfway.

## The formalism {#formalismo}

**The way out.** We choose a table that goes down from $\alpha_0=1$ to $\alpha_T\approx0$. The clean example $x_0$, at time $t$, becomes

$$x_t=\sqrt{\alpha_t}\;x_0+\sqrt{1-\alpha_t}\;\epsilon,\qquad \epsilon\sim N(0,I).$$

No need to go through all the times: we jump directly to the one we want. At the end a standard bell remains, easy to draw from.

::: lettura What the network learns
{"w":424,"h":212,"items":[{"t":"rect","p":[14,52,84.0,84.0],"c":"muted","r":2,"vuoto":true},{"t":"rect","p":[35.5,52.5,9.5,9.5],"c":"force","r":1},{"t":"rect","p":[46.0,52.5,9.5,9.5],"c":"force","r":1},{"t":"rect","p":[56.5,52.5,9.5,9.5],"c":"force","r":1},{"t":"rect","p":[67.0,52.5,9.5,9.5],"c":"force","r":1},{"t":"rect","p":[25.0,63.0,9.5,9.5],"c":"force","r":1},{"t":"rect","p":[35.5,63.0,9.5,9.5],"c":"force","r":1},{"t":"rect","p":[67.0,63.0,9.5,9.5],"c":"force","r":1},{"t":"rect","p":[77.5,63.0,9.5,9.5],"c":"force","r":1},{"t":"rect","p":[25.0,73.5,9.5,9.5],"c":"force","r":1},{"t":"rect","p":[77.5,73.5,9.5,9.5],"c":"force","r":1},{"t":"rect","p":[25.0,84.0,9.5,9.5],"c":"force","r":1},{"t":"rect","p":[77.5,84.0,9.5,9.5],"c":"force","r":1},{"t":"rect","p":[25.0,94.5,9.5,9.5],"c":"force","r":1},{"t":"rect","p":[77.5,94.5,9.5,9.5],"c":"force","r":1},{"t":"rect","p":[25.0,105.0,9.5,9.5],"c":"force","r":1},{"t":"rect","p":[77.5,105.0,9.5,9.5],"c":"force","r":1},{"t":"rect","p":[25.0,115.5,9.5,9.5],"c":"force","r":1},{"t":"rect","p":[35.5,115.5,9.5,9.5],"c":"force","r":1},{"t":"rect","p":[67.0,115.5,9.5,9.5],"c":"force","r":1},{"t":"rect","p":[77.5,115.5,9.5,9.5],"c":"force","r":1},{"t":"rect","p":[35.5,126.0,9.5,9.5],"c":"force","r":1},{"t":"rect","p":[46.0,126.0,9.5,9.5],"c":"force","r":1},{"t":"rect","p":[56.5,126.0,9.5,9.5],"c":"force","r":1},{"t":"rect","p":[67.0,126.0,9.5,9.5],"c":"force","r":1},{"t":"text","p":[56,160],"s":"x₀","size":16,"c":"ax","i":true},{"t":"arrow","p":[74,38,142,38],"c":"force2","w":2.4,"parte":"a"},{"t":"arrow","p":[142,176,74,176],"c":"accent","w":2.6,"parte":"r"},{"t":"rect","p":[118,52,84.0,84.0],"c":"muted","r":2,"vuoto":true},{"t":"rect","p":[131.8,55.3,3.9,3.9],"c":"force","r":1},{"t":"rect","p":[139.5,52.5,9.5,9.5],"c":"force","r":1},{"t":"rect","p":[150.5,53.0,8.6,8.6],"c":"force","r":1},{"t":"rect","p":[161.8,53.8,6.8,6.8],"c":"force","r":1},{"t":"rect","p":[171.0,52.5,9.5,9.5],"c":"force","r":1},{"t":"rect","p":[184.2,55.2,4.1,4.1],"c":"force","r":1},{"t":"rect","p":[194.0,54.5,5.4,5.4],"c":"force","r":1},{"t":"rect","p":[130.3,64.3,6.9,6.9],"c":"force","r":1},{"t":"rect","p":[139.5,63.0,9.5,9.5],"c":"force","r":1},{"t":"rect","p":[152.7,65.7,4.1,4.1],"c":"force","r":1},{"t":"rect","p":[162.1,64.6,6.4,6.4],"c":"force","r":1},{"t":"rect","p":[171.0,63.0,9.5,9.5],"c":"force","r":1},{"t":"rect","p":[181.5,63.0,9.5,9.5],"c":"force","r":1},{"t":"rect","p":[195.5,66.5,2.5,2.5],"c":"force","r":1},{"t":"rect","p":[118.9,73.9,8.6,8.6],"c":"force","r":1},{"t":"rect","p":[129.2,73.7,9.1,9.1],"c":"force","r":1},{"t":"rect","p":[143.6,77.6,1.3,1.3],"c":"force","r":1},{"t":"rect","p":[163.6,76.6,3.3,3.3],"c":"force","r":1},{"t":"rect","p":[174.1,76.6,3.4,3.4],"c":"force","r":1},{"t":"rect","p":[181.8,73.8,9.0,9.0],"c":"force","r":1},{"t":"rect","p":[195.3,76.8,2.9,2.9],"c":"force","r":1},{"t":"rect","p":[121.4,86.9,3.6,3.6],"c":"force","r":1},{"t":"rect","p":[129.0,84.0,9.5,9.5],"c":"force","r":1},{"t":"rect","p":[141.5,86.0,5.4,5.4],"c":"force","r":1},{"t":"rect","p":[153.0,87.0,3.5,3.5],"c":"force","r":1},{"t":"rect","p":[173.5,86.5,4.6,4.6],"c":"force","r":1},{"t":"rect","p":[182.9,85.4,6.6,6.6],"c":"force","r":1},{"t":"rect","p":[195.4,87.4,2.7,2.7],"c":"force","r":1},{"t":"rect","p":[129.0,94.5,9.5,9.5],"c":"force","r":1},{"t":"rect","p":[143.6,98.6,1.4,1.4],"c":"force","r":1},{"t":"rect","p":[153.0,97.5,3.5,3.5],"c":"force","r":1},{"t":"rect","p":[160.5,94.5,9.5,9.5],"c":"force","r":1},{"t":"rect","p":[174.3,97.8,2.9,2.9],"c":"force","r":1},{"t":"rect","p":[181.5,94.5,9.5,9.5],"c":"force","r":1},{"t":"rect","p":[122.0,108.5,2.4,2.4],"c":"force","r":1},{"t":"rect","p":[129.0,105.0,9.5,9.5],"c":"force","r":1},{"t":"rect","p":[142.8,108.3,2.9,2.9],"c":"force","r":1},{"t":"rect","p":[152.8,107.8,3.9,3.9],"c":"force","r":1},{"t":"rect","p":[163.6,108.1,3.3,3.3],"c":"force","r":1},{"t":"rect","p":[181.5,105.0,9.5,9.5],"c":"force","r":1},{"t":"rect","p":[196.1,109.1,1.3,1.3],"c":"force","r":1},{"t":"rect","p":[119.7,116.7,7.1,7.1],"c":"force","r":1},{"t":"rect","p":[129.4,115.9,8.6,8.6],"c":"force","r":1},{"t":"rect","p":[139.5,115.5,9.5,9.5],"c":"force","r":1},{"t":"rect","p":[153.2,118.7,3.1,3.1],"c":"force","r":1},{"t":"rect","p":[162.7,117.7,5.1,5.1],"c":"force","r":1},{"t":"rect","p":[171.6,116.1,8.4,8.4],"c":"force","r":1},{"t":"rect","p":[181.5,115.5,9.5,9.5],"c":"force","r":1},{"t":"rect","p":[195.4,118.9,2.8,2.8],"c":"force","r":1},{"t":"rect","p":[120.4,127.9,5.8,5.8],"c":"force","r":1},{"t":"rect","p":[131.5,128.5,4.4,4.4],"c":"force","r":1},{"t":"rect","p":[139.5,126.0,9.5,9.5],"c":"force","r":1},{"t":"rect","p":[150.7,126.7,8.0,8.0],"c":"force","r":1},{"t":"rect","p":[160.5,126.0,9.5,9.5],"c":"force","r":1},{"t":"rect","p":[171.0,126.0,9.5,9.5],"c":"force","r":1},{"t":"rect","p":[182.9,127.4,6.6,6.6],"c":"force","r":1},{"t":"rect","p":[195.6,129.6,2.2,2.2],"c":"force","r":1},{"t":"text","p":[160,160],"s":"x₁","size":16,"c":"ax","i":true},{"t":"arrow","p":[178,38,246,38],"c":"force2","w":2.4,"parte":"a"},{"t":"arrow","p":[246,176,178,176],"c":"accent","w":2.6,"parte":"r"},{"t":"rect","p":[222,52,84.0,84.0],"c":"muted","r":2,"vuoto":true},{"t":"rect","p":[235.2,54.7,5.1,5.1],"c":"force","r":1},{"t":"rect","p":[243.5,52.5,9.5,9.5],"c":"force","r":1},{"t":"rect","p":[255.8,54.3,5.9,5.9],"c":"force","r":1},{"t":"rect","p":[267.5,55.5,3.5,3.5],"c":"force","r":1},{"t":"rect","p":[276.2,53.7,7.1,7.1],"c":"force","r":1},{"t":"rect","p":[287.6,54.6,5.4,5.4],"c":"force","r":1},{"t":"rect","p":[297.2,53.7,7.1,7.1],"c":"force","r":1},{"t":"rect","p":[235.9,65.9,3.6,3.6],"c":"force","r":1},{"t":"rect","p":[243.6,63.1,9.3,9.3],"c":"force","r":1},{"t":"rect","p":[256.1,65.1,5.4,5.4],"c":"force","r":1},{"t":"rect","p":[265.1,63.6,8.4,8.4],"c":"force","r":1},{"t":"rect","p":[275.0,63.0,9.5,9.5],"c":"force","r":1},{"t":"rect","p":[286.7,64.2,7.0,7.0],"c":"force","r":1},{"t":"rect","p":[299.1,66.1,3.2,3.2],"c":"force","r":1},{"t":"rect","p":[222.5,73.5,9.5,9.5],"c":"force","r":1},{"t":"rect","p":[234.5,75.0,6.5,6.5],"c":"force","r":1},{"t":"rect","p":[247.4,77.4,1.8,1.8],"c":"force","r":1},{"t":"rect","p":[267.1,76.1,4.3,4.3],"c":"force","r":1},{"t":"rect","p":[277.5,76.0,4.4,4.4],"c":"force","r":1},{"t":"rect","p":[287.1,75.1,6.3,6.3],"c":"force","r":1},{"t":"rect","p":[298.8,76.3,3.8,3.8],"c":"force","r":1},{"t":"rect","p":[224.9,86.4,4.8,4.8],"c":"force","r":1},{"t":"rect","p":[233.1,84.1,9.3,9.3],"c":"force","r":1},{"t":"rect","p":[244.7,85.2,7.1,7.1],"c":"force","r":1},{"t":"rect","p":[256.4,86.4,4.6,4.6],"c":"force","r":1},{"t":"rect","p":[276.7,85.7,6.0,6.0],"c":"force","r":1},{"t":"rect","p":[288.6,87.1,3.3,3.3],"c":"force","r":1},{"t":"rect","p":[299.0,87.0,3.5,3.5],"c":"force","r":1},{"t":"rect","p":[234.1,95.6,7.3,7.3],"c":"force","r":1},{"t":"rect","p":[247.4,98.4,1.8,1.8],"c":"force","r":1},{"t":"rect","p":[256.4,96.9,4.6,4.6],"c":"force","r":1},{"t":"rect","p":[264.5,94.5,9.5,9.5],"c":"force","r":1},{"t":"rect","p":[277.8,97.3,3.9,3.9],"c":"force","r":1},{"t":"rect","p":[285.5,94.5,9.5,9.5],"c":"force","r":1},{"t":"rect","p":[225.7,108.2,3.2,3.2],"c":"force","r":1},{"t":"rect","p":[233.1,105.1,9.2,9.2],"c":"force","r":1},{"t":"rect","p":[246.4,107.9,3.7,3.7],"c":"force","r":1},{"t":"rect","p":[256.2,107.2,5.1,5.1],"c":"force","r":1},{"t":"rect","p":[267.1,107.6,4.3,4.3],"c":"force","r":1},{"t":"rect","p":[285.8,105.3,8.9,8.9],"c":"force","r":1},{"t":"rect","p":[299.9,108.9,1.7,1.7],"c":"force","r":1},{"t":"rect","p":[222.6,115.6,9.3,9.3],"c":"force","r":1},{"t":"rect","p":[234.8,117.3,5.9,5.9],"c":"force","r":1},{"t":"rect","p":[243.6,115.6,9.3,9.3],"c":"force","r":1},{"t":"rect","p":[256.7,118.2,4.0,4.0],"c":"force","r":1},{"t":"rect","p":[265.9,116.9,6.7,6.7],"c":"force","r":1},{"t":"rect","p":[276.9,117.4,5.6,5.6],"c":"force","r":1},{"t":"rect","p":[285.5,115.5,9.5,9.5],"c":"force","r":1},{"t":"rect","p":[298.9,118.4,3.7,3.7],"c":"force","r":1},{"t":"rect","p":[223.4,126.9,7.6,7.6],"c":"force","r":1},{"t":"rect","p":[234.9,127.9,5.8,5.8],"c":"force","r":1},{"t":"rect","p":[244.4,126.9,7.7,7.7],"c":"force","r":1},{"t":"rect","p":[256.2,128.2,5.1,5.1],"c":"force","r":1},{"t":"rect","p":[264.5,126.0,9.5,9.5],"c":"force","r":1},{"t":"rect","p":[275.4,126.4,8.7,8.7],"c":"force","r":1},{"t":"rect","p":[285.9,126.4,8.7,8.7],"c":"force","r":1},{"t":"rect","p":[299.3,129.3,2.9,2.9],"c":"force","r":1},{"t":"text","p":[264,160],"s":"x₂","size":16,"c":"ax","i":true},{"t":"arrow","p":[282,38,350,38],"c":"force2","w":2.4,"parte":"a"},{"t":"arrow","p":[350,176,282,176],"c":"accent","w":2.6,"parte":"r"},{"t":"rect","p":[326,52,84.0,84.0],"c":"muted","r":2,"vuoto":true},{"t":"rect","p":[339.0,54.5,5.4,5.4],"c":"muted","r":1},{"t":"rect","p":[348.6,53.6,7.3,7.3],"c":"muted","r":1},{"t":"rect","p":[361.4,55.9,2.7,2.7],"c":"muted","r":1},{"t":"rect","p":[381.7,55.2,4.1,4.1],"c":"muted","r":1},{"t":"rect","p":[391.4,54.4,5.7,5.7],"c":"muted","r":1},{"t":"rect","p":[400.9,53.4,7.6,7.6],"c":"muted","r":1},{"t":"rect","p":[349.0,64.5,6.4,6.4],"c":"muted","r":1},{"t":"rect","p":[359.9,64.9,5.7,5.7],"c":"muted","r":1},{"t":"rect","p":[368.8,63.3,8.9,8.9],"c":"muted","r":1},{"t":"rect","p":[380.1,64.1,7.3,7.3],"c":"muted","r":1},{"t":"rect","p":[392.3,65.8,4.0,4.0],"c":"muted","r":1},{"t":"rect","p":[403.0,66.0,3.4,3.4],"c":"muted","r":1},{"t":"rect","p":[326.5,73.5,9.5,9.5],"c":"muted","r":1},{"t":"rect","p":[340.1,76.6,3.4,3.4],"c":"muted","r":1},{"t":"rect","p":[351.3,77.3,1.9,1.9],"c":"muted","r":1},{"t":"rect","p":[371.0,76.0,4.6,4.6],"c":"muted","r":1},{"t":"rect","p":[381.4,75.9,4.7,4.7],"c":"muted","r":1},{"t":"rect","p":[392.6,76.6,3.2,3.2],"c":"muted","r":1},{"t":"rect","p":[402.7,76.2,4.1,4.1],"c":"muted","r":1},{"t":"rect","p":[328.7,86.2,5.1,5.1],"c":"muted","r":1},{"t":"rect","p":[338.6,85.6,6.4,6.4],"c":"muted","r":1},{"t":"rect","p":[348.4,84.9,7.6,7.6],"c":"muted","r":1},{"t":"rect","p":[360.3,86.3,4.9,4.9],"c":"muted","r":1},{"t":"rect","p":[380.5,85.5,6.4,6.4],"c":"muted","r":1},{"t":"rect","p":[402.9,86.9,3.8,3.8],"c":"muted","r":1},{"t":"rect","p":[339.6,97.1,4.3,4.3],"c":"muted","r":1},{"t":"rect","p":[351.3,98.3,1.9,1.9],"c":"muted","r":1},{"t":"rect","p":[360.3,96.8,4.9,4.9],"c":"muted","r":1},{"t":"rect","p":[368.5,94.5,9.5,9.5],"c":"muted","r":1},{"t":"rect","p":[381.7,97.2,4.1,4.1],"c":"muted","r":1},{"t":"rect","p":[390.8,95.8,6.8,6.8],"c":"muted","r":1},{"t":"rect","p":[329.6,108.1,3.4,3.4],"c":"muted","r":1},{"t":"rect","p":[338.6,106.6,6.3,6.3],"c":"muted","r":1},{"t":"rect","p":[350.3,107.8,4.0,4.0],"c":"muted","r":1},{"t":"rect","p":[360.0,107.0,5.4,5.4],"c":"muted","r":1},{"t":"rect","p":[371.0,107.5,4.6,4.6],"c":"muted","r":1},{"t":"rect","p":[383.1,109.1,1.2,1.2],"c":"muted","r":1},{"t":"rect","p":[391.3,106.8,6.0,6.0],"c":"muted","r":1},{"t":"rect","p":[403.8,108.8,1.8,1.8],"c":"muted","r":1},{"t":"rect","p":[326.5,115.5,9.5,9.5],"c":"muted","r":1},{"t":"rect","p":[340.4,118.9,2.7,2.7],"c":"muted","r":1},{"t":"rect","p":[349.1,117.1,6.4,6.4],"c":"muted","r":1},{"t":"rect","p":[360.6,118.1,4.3,4.3],"c":"muted","r":1},{"t":"rect","p":[369.7,116.7,7.2,7.2],"c":"muted","r":1},{"t":"rect","p":[382.5,119.0,2.4,2.4],"c":"muted","r":1},{"t":"rect","p":[390.6,116.6,7.3,7.3],"c":"muted","r":1},{"t":"rect","p":[402.8,118.3,3.9,3.9],"c":"muted","r":1},{"t":"rect","p":[327.2,126.7,8.1,8.1],"c":"muted","r":1},{"t":"rect","p":[338.7,127.7,6.2,6.2],"c":"muted","r":1},{"t":"rect","p":[349.9,128.4,4.7,4.7],"c":"muted","r":1},{"t":"rect","p":[361.8,129.8,1.9,1.9],"c":"muted","r":1},{"t":"rect","p":[369.9,127.4,6.6,6.6],"c":"muted","r":1},{"t":"rect","p":[380.9,127.9,5.7,5.7],"c":"muted","r":1},{"t":"rect","p":[389.6,126.1,9.3,9.3],"c":"muted","r":1},{"t":"rect","p":[403.2,129.2,3.1,3.1],"c":"muted","r":1},{"t":"text","p":[368,160],"s":"x₃","size":16,"c":"ax","i":true},{"t":"text","p":[212,24],"s":"noise is added","size":15,"c":"force2","parte":"a"},{"t":"text","p":[212,200],"s":"a network learns to remove it","size":15,"c":"accent","parte":"r"}]}
---
We take an example, a time and a noise at random. The network sees $x_t$ and $t$, and must guess the noise added.

$$\min_\theta\;\mathbb E_{x_0,t,\epsilon}\;\big\lVert\epsilon-\parte{r}{\epsilon_\theta}\big(\parte{a}{\sqrt{\alpha_t}\,x_0+\sqrt{1-\alpha_t}\,\epsilon},\,t\big)\big\rVert^2$$

[a] way out : it costs one multiplication and one sum, and provides endless exercises with the exact answer
[r] way back : the network; an ordinary squared error, without adversaries and without labels
:::

**The way back.** If the estimated noise is $\hat\epsilon$, the estimate of the clean example is

$$\hat x_0=\frac{x_t-\sqrt{1-\alpha_t}\,\hat\epsilon}{\sqrt{\alpha_t}},\qquad x_{t-1}=\sqrt{\alpha_{t-1}}\,\hat x_0+\sqrt{1-\alpha_{t-1}}\,\hat\epsilon.$$

We remove the estimated noise and put back a little less. Some versions add a small dose of new chance at every step.

::: legge Optimality of the conditional mean
Among all functions of $x_t$, the one that makes the squared error smallest is the mean of the clean images compatible with what we see:

$$\hat x_0(x_t)=\mathbb E[x_0\mid x_t].$$

If the possible examples are $x^{(1)},\dots,x^{(n)}$, it is a weighted mean, with weights proportional to $e^{-\lVert x_t-\sqrt{\alpha_t}x^{(i)}\rVert^2/2(1-\alpha_t)}$.
:::

They are the same weights as attention: the noisy point is the query, the examples are keys and values. With much noise the weights are almost equal and the estimate is the mean of everything. With little noise a single one wins.

**Where novelty comes from.** The perfect sculptor copies. A real network is slightly wrong: it has fewer weights than would be needed to remember everything, and its estimates **smooth together** nearby examples. That regular imprecision, similar to the laboratory's halo, is what we call generalising.

::: approfondimento Thermodynamic origin of the method
The idea is by Jascha Sohl-Dickstein and colleagues, in $2015$, inspired by the physics of systems far from equilibrium: ruin slowly and reverse. In $2019$ Yang Song and Stefano Ermon learned a related quantity, the direction in which probability grows. In $2020$ Jonathan Ho, Ajay Jain and Pieter Abbeel showed that predicting the noise with a simple squared error gives images of great quality. Two years later the method was inside the programs that turn a sentence into an image.
:::

## The proofs {#dimostrazione}

**The variance stays one.** If $x_0$ has variance $1$ and is independent of $\epsilon$, the variance of $x_t$ is $\alpha_t+(1-\alpha_t)=1$ at every time. The network always receives numbers of the same size. $\square$

**Many small steps or a large one.** A step $x'=\sqrt a\,x+\sqrt{1-a}\,\epsilon_1$ followed by $x''=\sqrt b\,x'+\sqrt{1-b}\,\epsilon_2$ gives

$$x''=\sqrt{ab}\,x+\sqrt{b(1-a)}\,\epsilon_1+\sqrt{1-b}\,\epsilon_2.$$

The two noises are independent, and their sum is a bell of variance $b-ab+1-b=1-ab$. It is a single step, with product $ab$: that is why we can jump to any time. $\square$

**The mean wins.** For every observed value, $\mathbb E[(x_0-c)^2]=\mathbb E[(x_0-m)^2]+(m-c)^2$, with $m=\mathbb E[x_0\mid x_t]$: the minimum is at $c=m$. The weights come from Bayes, with equally probable examples and Gaussian noise. $\square$

**The perfect sculptor copies.** For $t\to0$ we have $1-\alpha_t\to0$: in the weights the example nearest to $x_t$ dominates by a factor that grows without limit, and $\hat x_0$ tends to that example. The last step takes the point right there, except from the few equidistant points. $\square$

## Worked examples {#esempi}

::: esempio Addition of noise and reconstruction
A square is worth $x_0=2$. With $\alpha_t=0.64$ and noise $\epsilon=-0.5$, what is $x_t$? If the network estimates $\hat\epsilon=-0.4$, which clean value does it reconstruct?

**The dirty one.** $0.8\cdot2+0.6\cdot(-0.5)=1.3$.

**The estimate.** $\tfrac{1.3+0.6\cdot0.4}{0.8}=1.925$.

**The reading.** An error of $0.1$ on the noise becomes $0.075$ on the value. With $\alpha_t=0.01$ the same error would have become almost $1$: at the start the estimates are uncertain, and we take small steps.
:::

::: esempio Optimal estimate with two examples
The only possible examples are $-1$ and $1$. We see $x_t=0.5$. What is the best estimate with $\alpha_t=0.5$? And with $\alpha_t=0.95$?

**The weights.** Their ratio is $e^{2x_t\sqrt{\alpha_t}/(1-\alpha_t)}$, so $\hat x_0=\tanh\tfrac{x_t\sqrt{\alpha_t}}{1-\alpha_t}$.

**With $0.5$.** $\tanh0.707\approx 0.61$. **With $0.95$.** $\tanh9.75\approx 1$.

**The reading.** At half noise the estimate is a value that **no** example has, a mean between the two possibilities. When the noise falls, the choice is made.
:::

::: esempio Generation time of an image
A network takes $0.05$ seconds for one estimate. How long does an image take with $1000$ steps? And with $25$? How many does a network trained with the contest, which takes the same time, produce meanwhile?

**The times.** $50$ seconds and $1.25$ seconds.

**The other** produces one every $0.05$ seconds: $1000$ to one, or $25$ to one.

**The reading.** Reducing the steps without losing quality is one of the most active lines of research: a network is taught to do in one step what another does in many.
:::

```python Copying or inventing
from math import cos, exp, pi, sqrt
from random import Random

examples = [-1.6, -1.2, 0.9, 1.0, 1.5]

def clean(x, a, halo):
    width = a * halo ** 2 + 1 - a
    d = [(x - sqrt(a) * e) ** 2 / (2 * width) for e in examples]
    w = [exp(min(d) - v) for v in d]
    t = sqrt(a) * halo ** 2 / width
    return sum(p * (e + t * (x - sqrt(a) * e)) for p, e in zip(w, examples)) / sum(w)

def generate(x, halo, steps=200):
    for k in range(steps, 0, -1):
        a, b = (cos(pi / 2 * 0.999 * j / steps) ** 2 for j in (k, k - 1))
        x0 = clean(x, a, halo)
        x = sqrt(b) * x0 + sqrt(1 - b) * (x - sqrt(a) * x0) / sqrt(1 - a)
    return x

r = Random(1)
noises = [r.gauss(0, 1) for _ in range(8)]
for halo in (0, 0.2):
    print(halo, " ".join(f"{generate(x, halo):6.2f}" for x in noises))
>>> uscita
0   1.50   1.50   0.90  -1.20  -1.60   0.90  -1.60  -1.60
0.2   1.50   1.56   0.85  -1.35  -1.53   0.83  -1.49  -1.66
```

The same eight noises, two sculptors. With no halo every number is one of the five examples. With the halo new values are born around them.

## Common mistakes {#errori}

::: errore Noise removal in a single step
The first estimate, from pure noise, is a blur: the mean of all the images. The image is born because the estimate is corrected at every step, on a point that is less and less dirty.
:::

::: errore Minimum error and copying of the examples
On the training examples the smallest possible error is that of whoever copies. A network that reaches it has stopped inventing. We check the error on examples kept aside, and the distance of the images produced from those seen.
:::

::: errore Noise level not provided
The network must know how much noise to expect: the same grey dot must be treated differently at step $3$ and at step $900$. The time $t$ enters as an input, usually with a wave mark like that of the places in a text.
:::

## Exercises {#esercizi}

::: esercizio Amplitude of the signal and of the noise [base]
With $\alpha_t=0.36$, by how much are the image and the noise multiplied? Which $\alpha_t$ gives equal weights?
>>> soluzione
**The factors.** $0.6$ and $\sqrt{0.64}=0.8$.
---
**Equal** for $\alpha_t=0.5$, with $0.707$ each.
:::

::: esercizio Composition of two noise steps [base]
One step keeps $a=0.9$, the next $b=0.8$. To which single step are they equivalent? How many steps with $a=0.98$ are needed to go below $0.01$?
>>> soluzione
**The product.** $0.72$.
---
**How many.** $\tfrac{\ln0.01}{\ln0.98}\approx 227.9$: $228$ steps are needed.
:::

::: esercizio Optimal estimate with three examples [medio]
The examples are $0$, $3$ and $6$, and we see $x_t=1$ with $\alpha_t=0.04$. Calculate the weights and the estimate. Why does it resemble the mean, even if $x_t=1$ seems to point to a precise example?
>>> soluzione
**The distances.** The centres are $0.2\cdot(0,3,6)=(0;0.6;1.2)$, the variance $0.96$. Exponents: $\tfrac{1}{1.92}=0.521$; $\tfrac{0.16}{1.92}=0.083$; $\tfrac{0.04}{1.92}=0.021$.
---
**The weights.** $0.594$; $0.920$; $0.979$, sum $2.493$. The estimate is $\tfrac{3\cdot0.920+6\cdot0.979}{2.493}\approx 3.46$.
---
**The reason.** The trace is squashed five times and the noise covers the differences: the three examples stay almost even, and their mean is $3$.
:::

::: esercizio Image completion [medio]
You have a generator from noise and a photo with a torn corner. How would you use the steps to fill the corner consistently with the rest, without retraining anything? Why does the result change every time?
>>> soluzione
**The method.** We start from noise. At every step we replace the known part with the true photo, **dirtied** to the amount of noise of that step, and let the network clean everything together.
---
**The consistency** comes from the fact that the estimate of every square uses all the others, and the known part guides the corner.
---
**The variety** comes from the starting noise: more than one corner is compatible with the same photo, and each is a plausible invention. The true content of the corner stays unknown.
:::

::: esercizio Tweedie's formula [avanzato]
Let $p_t$ be the distribution of $x_t$. Show that $\nabla\ln p_t(x)=-\tfrac{\mathbb E[\epsilon\mid x_t=x]}{\sqrt{1-\alpha_t}}$. What does it mean for a network that predicts the noise?
>>> soluzione
**The distribution.** $p_t(x)=\mathbb E_{x_0}\big[c\,e^{-\lVert x-\sqrt{\alpha_t}x_0\rVert^2/2(1-\alpha_t)}\big]$.
---
**The gradient.** Differentiating under the mean, the factor $-\tfrac{x-\sqrt{\alpha_t}x_0}{1-\alpha_t}=-\tfrac{\epsilon}{\sqrt{1-\alpha_t}}$ comes out. Dividing by $p_t(x)$ the weights become those of Bayes, and the conditional mean remains.
---
**The meaning.** Predicting the noise is the same as knowing, at every point, in which direction the probability grows. Removing noise means climbing towards the more probable images.
:::

## Did you get it? {#domande}

::: domanda Need for many steps
Why do we not go from pure noise to the image with a single estimate?
( ) Because the network is too slow. | A single step would be the fastest way.
( ) Because every step adds an object. | The steps make everything sharper together, from large shapes to details.
(x) Because the first estimate is the mean of all the possibilities. | With so much noise every image is compatible; the choice is made little by little.
:::

::: domanda Theoretical minimum training error
An enormous network reaches on the training examples the same error as the perfect sculptor. What do you expect from its images?
( ) Noise. | The error is smallest: it knows how to remove the noise very well.
( ) The best possible new images. | New images are born from estimates that smooth nearby examples together.
(x) Copies of the examples seen. | That error is reached only by knowing which the examples are, one by one.
:::

::: domanda Deterministic generation
You use the version without added chance and start twice from the same noise. What do you get?
( ) The same image, with different details. | Every step is a determined calculation: the details coincide too.
(x) The same image. | The starting noise acts as the address of the image.
( ) Two different images, because the model is random. | All the chance is in the starting point.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- Ruining is easy and provides endless exercises: guess the noise I have added.
- We generate starting from pure noise and removing it a little at a time.
- The best estimate is a mean of the compatible images, with the same weights as attention.
- A perfect estimator copies the examples; new images come from a regular imprecision.
:::

**Before this lesson**: [Learning of a distribution](unit:modelli-generativi-2); [The attention mechanism](unit:transformer-2).

**After this lesson**: [Guided generation and text fingerprints](unit:modelli-generativi-4).

**Further reading**: J. Ho, A. Jain, P. Abbeel, “Denoising Diffusion Probabilistic Models”, 2020; J. Song, C. Meng, S. Ermon, “Denoising Diffusion Implicit Models”, 2020; S. Prince, *Understanding Deep Learning*, chapter 18.

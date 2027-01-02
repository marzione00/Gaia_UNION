---
unit: gradiente-e-retropropagazione-3
titolo: Training algorithms
sottotitolo: A few examples at a time, a little memory, a step made to measure for every weight
volume: Cogitastra, galaxy of data and AI
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Cost of the gradient over all the data
You have a million photographs. The gradient of the error is a mean over all of them: to calculate it the network must look at them one by one, and it takes an hour. Then you take **one** step of descent. Tens of thousands are needed. What would you change?
:::

There is a second trouble. The error of a network, as a function of the weights, often resembles a long and narrow valley: very steep sideways, almost flat along the floor. A step suited to the walls is tiny for the floor.

## The idea in words {#idea}

::: idea A poll and a heavy ball
To know how a country votes it is enough to interview a thousand people. The answer is imprecise and arrives at once. In the same way we estimate the gradient on a hundred photos chosen at random: ten thousand imprecise steps, at the price of one exact step, take us much further.

For the narrow valley we need a heavy ball. A light ball bounces from wall to wall. A heavy one keeps its speed: the sideways knocks cancel out, the push along the floor builds up.
:::

The analogy has two limits.

- A poll is done once. Here a new group is drawn at every step, and the errors of estimation make up for each other along the way.
- The ball obeys physics. The momentum of a training run is adjusted at will, and too much memory makes it overshoot the bottom many times.

## The guided experiment {#esperimento}

::: previsione Effect of momentum in a narrow valley
In a valley $64$ times steeper sideways than along the floor, with step $0.02$, it takes $223$ plain steps for the height to go below one thousandth and stay there. With the same step and a momentum that keeps $80\%$ of the speed, how many are needed?
( ) About $180$: we save a fifth.
(x) Fewer than $50$.
( ) More: the ball overshoots the bottom and has to come back.
( ) The same number, because the step is the same.
>>> esito
It takes only $45$. Along the floor the pushes all go the same way and add up: with memory $\beta$ the speed reaches $\tfrac1{1-\beta}$ times the plain one, here five times. On the walls the pushes change sign and compensate.
:::

::: laboratorio neuroni
{"vista":"discesa","scelte":[{"nome":"plain step","moto":"semplice","passo":0.02},{"nome":"momentum","moto":"inerzia","passo":0.02,"memoria":0.8},{"nome":"Adam","moto":"adam","passo":0.1}]}
---
With the plain step look for the value beyond which everything blows up. Then add the noise, which imitates the estimate on few examples, and see which method settles first.
:::

The plain step blows up beyond $\tfrac{2}{64}\approx 0.031$: what decides is the steepest direction, even if there is little to gain there.

## The formalism {#formalismo}

**The gradient on a batch.** The loss is a mean over $n$ examples. At every step we draw a **batch** of $m$ examples and use the mean of their gradients:

$$g=\frac1m\sum_{i\in\text{batch}}\nabla\ell_i(w),\qquad w\leftarrow w-\eta\,g.$$

On average $g$ is the true gradient, with an error that shrinks like $\tfrac1{\sqrt m}$. An **epoch** is one complete pass over the data, that is $\tfrac nm$ steps. The number $\eta$ is the **learning rate**.

::: lettura Momentum
{"w":424,"h":244,"items":[{"t":"poly","pts":[[314.0,64.0],[313.7,63.3],[312.9,62.5],[311.5,61.8],[309.5,61.2],[307.0,60.5],[304.1,59.9],[300.6,59.3],[296.8,58.8],[292.6,58.3],[288.0,57.9],[283.2,57.6],[278.1,57.3],[272.8,57.2],[267.4,57.0],[262.0,57.0],[256.6,57.0],[251.2,57.2],[245.9,57.3],[240.8,57.6],[236.0,57.9],[231.4,58.3],[227.2,58.8],[223.4,59.3],[219.9,59.9],[217.0,60.5],[214.5,61.2],[212.5,61.8],[211.1,62.5],[210.3,63.3],[210.0,64.0],[210.3,64.7],[211.1,65.5],[212.5,66.2],[214.5,66.8],[217.0,67.5],[219.9,68.1],[223.4,68.7],[227.2,69.2],[231.4,69.7],[236.0,70.1],[240.8,70.4],[245.9,70.7],[251.2,70.8],[256.6,71.0],[262.0,71.0],[267.4,71.0],[272.8,70.8],[278.1,70.7],[283.2,70.4],[288.0,70.1],[292.6,69.7],[296.8,69.2],[300.6,68.7],[304.1,68.1],[307.0,67.5],[309.5,66.8],[311.5,66.2],[312.9,65.5],[313.7,64.7],[314.0,64.0]],"c":"muted","w":1.1},{"t":"poly","pts":[[366.0,64.0],[365.4,62.5],[363.7,61.1],[360.9,59.7],[357.0,58.3],[352.1,57.0],[346.1,55.8],[339.3,54.6],[331.6,53.6],[323.1,52.7],[314.0,51.9],[304.3,51.2],[294.1,50.7],[283.6,50.3],[272.9,50.1],[262.0,50.0],[251.1,50.1],[240.4,50.3],[229.9,50.7],[219.7,51.2],[210.0,51.9],[200.9,52.7],[192.4,53.6],[184.7,54.6],[177.9,55.8],[171.9,57.0],[167.0,58.3],[163.1,59.7],[160.3,61.1],[158.6,62.5],[158.0,64.0],[158.6,65.5],[160.3,66.9],[163.1,68.3],[167.0,69.7],[171.9,71.0],[177.9,72.2],[184.7,73.4],[192.4,74.4],[200.9,75.3],[210.0,76.1],[219.7,76.8],[229.9,77.3],[240.4,77.7],[251.1,77.9],[262.0,78.0],[272.9,77.9],[283.6,77.7],[294.1,77.3],[304.3,76.8],[314.0,76.1],[323.1,75.3],[331.6,74.4],[339.3,73.4],[346.1,72.2],[352.1,71.0],[357.0,69.7],[360.9,68.3],[363.7,66.9],[365.4,65.5],[366.0,64.0]],"c":"muted","w":1.1},{"t":"poly","pts":[[97.6,64.0],[104.0,57.9],[110.4,55.4],[116.8,53.6],[123.2,52.1],[129.6,50.9],[136.0,49.8],[142.4,48.8],[148.8,47.9],[155.2,47.2],[161.6,46.5],[168.1,45.8],[174.5,45.3],[180.9,44.7],[187.3,44.3],[193.7,43.9],[200.1,43.5],[206.5,43.2],[212.9,42.9],[219.3,42.6],[225.7,42.4],[232.1,42.2],[238.6,42.1],[245.0,42.0],[251.4,41.9],[257.8,41.9],[264.2,41.9],[270.6,41.9],[277.0,42.0],[283.4,42.1],[289.8,42.2],[296.2,42.3],[302.6,42.6],[309.1,42.8],[315.5,43.1],[321.9,43.4],[328.3,43.7],[334.7,44.1],[341.1,44.6],[347.5,45.1],[353.9,45.6],[360.3,46.3],[366.7,46.9],[373.1,47.7],[379.5,48.5],[386.0,49.5],[392.4,50.5],[398.8,51.7],[405.2,53.1],[411.6,54.8],[418.0,57.0]],"c":"muted","w":1.1},{"t":"poly","pts":[[97.6,64.0],[104.0,70.1],[110.4,72.6],[116.8,74.4],[123.2,75.9],[129.6,77.1],[136.0,78.2],[142.4,79.2],[148.8,80.1],[155.2,80.8],[161.6,81.5],[168.1,82.2],[174.5,82.7],[180.9,83.3],[187.3,83.7],[193.7,84.1],[200.1,84.5],[206.5,84.8],[212.9,85.1],[219.3,85.4],[225.7,85.6],[232.1,85.8],[238.6,85.9],[245.0,86.0],[251.4,86.1],[257.8,86.1],[264.2,86.1],[270.6,86.1],[277.0,86.0],[283.4,85.9],[289.8,85.8],[296.2,85.7],[302.6,85.4],[309.1,85.2],[315.5,84.9],[321.9,84.6],[328.3,84.3],[334.7,83.9],[341.1,83.4],[347.5,82.9],[353.9,82.4],[360.3,81.7],[366.7,81.1],[373.1,80.3],[379.5,79.5],[386.0,78.5],[392.4,77.5],[398.8,76.3],[405.2,74.9],[411.6,73.2],[418.0,71.0]],"c":"muted","w":1.1},{"t":"poly","pts":[[29.4,64.0],[37.2,56.0],[45.0,52.7],[52.8,50.3],[60.5,48.4],[68.3,46.7],[76.1,45.2],[83.8,43.9],[91.6,42.7],[99.4,41.6],[107.2,40.6],[114.9,39.8],[122.7,38.9],[130.5,38.2],[138.2,37.5],[146.0,36.9],[153.8,36.3],[161.6,35.8],[169.3,35.3],[177.1,34.9],[184.9,34.5],[192.6,34.1],[200.4,33.8],[208.2,33.5],[216.0,33.3],[223.7,33.1],[231.5,33.0],[239.3,32.8],[247.0,32.8],[254.8,32.7],[262.6,32.7],[270.4,32.7],[278.1,32.8],[285.9,32.9],[293.7,33.0],[301.4,33.1],[309.2,33.3],[317.0,33.6],[324.7,33.9],[332.5,34.2],[340.3,34.5],[348.1,34.9],[355.8,35.4],[363.6,35.8],[371.4,36.4],[379.1,37.0],[386.9,37.6],[394.7,38.3],[402.5,39.1],[410.2,39.9],[418.0,40.8]],"c":"muted","w":1.1},{"t":"poly","pts":[[29.4,64.0],[37.2,72.0],[45.0,75.3],[52.8,77.7],[60.5,79.6],[68.3,81.3],[76.1,82.8],[83.8,84.1],[91.6,85.3],[99.4,86.4],[107.2,87.4],[114.9,88.2],[122.7,89.1],[130.5,89.8],[138.2,90.5],[146.0,91.1],[153.8,91.7],[161.6,92.2],[169.3,92.7],[177.1,93.1],[184.9,93.5],[192.6,93.9],[200.4,94.2],[208.2,94.5],[216.0,94.7],[223.7,94.9],[231.5,95.0],[239.3,95.2],[247.0,95.2],[254.8,95.3],[262.6,95.3],[270.4,95.3],[278.1,95.2],[285.9,95.1],[293.7,95.0],[301.4,94.9],[309.2,94.7],[317.0,94.4],[324.7,94.1],[332.5,93.8],[340.3,93.5],[348.1,93.1],[355.8,92.6],[363.6,92.2],[371.4,91.6],[379.1,91.0],[386.9,90.4],[394.7,89.7],[402.5,88.9],[410.2,88.1],[418.0,87.2]],"c":"muted","w":1.1},{"t":"poly","pts":[[17.6,37.9],[25.6,36.6],[33.6,35.4],[41.6,34.3],[49.6,33.2],[57.6,32.3],[65.6,31.4],[73.7,30.5],[81.7,29.7],[89.7,29.0],[97.7,28.3],[105.7,27.7],[113.7,27.0],[121.7,26.5],[129.7,26.0],[137.7,25.5],[145.7,25.0],[153.7,24.6],[161.7,24.2],[169.8,23.9],[177.8,23.6],[185.8,23.3],[193.8,23.0],[201.8,22.8],[209.8,22.6],[217.8,22.4],[225.8,22.3],[233.8,22.2],[241.8,22.1],[249.8,22.0],[257.8,22.0],[265.8,22.0],[273.9,22.0],[281.9,22.1],[289.9,22.2],[297.9,22.3],[305.9,22.4],[313.9,22.6],[321.9,22.8],[329.9,23.0],[337.9,23.3],[345.9,23.5],[353.9,23.9],[361.9,24.2],[370.0,24.6],[378.0,25.0],[386.0,25.5],[394.0,25.9],[402.0,26.5],[410.0,27.0],[418.0,27.6]],"c":"muted","w":1.1},{"t":"poly","pts":[[17.6,90.1],[25.6,91.4],[33.6,92.6],[41.6,93.7],[49.6,94.8],[57.6,95.7],[65.6,96.6],[73.7,97.5],[81.7,98.3],[89.7,99.0],[97.7,99.7],[105.7,100.3],[113.7,101.0],[121.7,101.5],[129.7,102.0],[137.7,102.5],[145.7,103.0],[153.7,103.4],[161.7,103.8],[169.8,104.1],[177.8,104.4],[185.8,104.7],[193.8,105.0],[201.8,105.2],[209.8,105.4],[217.8,105.6],[225.8,105.7],[233.8,105.8],[241.8,105.9],[249.8,106.0],[257.8,106.0],[265.8,106.0],[273.9,106.0],[281.9,105.9],[289.9,105.8],[297.9,105.7],[305.9,105.6],[313.9,105.4],[321.9,105.2],[329.9,105.0],[337.9,104.7],[345.9,104.5],[353.9,104.1],[361.9,103.8],[370.0,103.4],[378.0,103.0],[386.0,102.5],[394.0,102.1],[402.0,101.5],[410.0,101.0],[418.0,100.4]],"c":"muted","w":1.1},{"t":"poly","pts":[[54,30.4],[60.1,93.8],[66.1,37.5],[71.9,87.5],[77.5,43.1],[82.9,82.6],[88.2,47.5],[93.3,78.6],[98.3,51.0],[103.1,75.5],[107.8,53.8],[112.4,73.1],[116.8,55.9],[121.1,71.2],[125.2,57.6],[129.3,69.7],[133.2,59.0],[137.0,68.5],[140.7,60.0],[144.2,67.5],[147.7,60.9],[151.1,66.8],[154.4,61.5],[157.5,66.2],[160.6,62.1],[163.6,65.7],[166.5,62.5],[169.3,65.4],[172.1,62.8],[174.7,65.1],[177.3,63.0]],"c":"force2","w":2.2,"parte":"s"},{"t":"circle","p":[54,30.4,2.8],"c":"force2","parte":"s"},{"t":"circle","p":[60.1,93.8,2.8],"c":"force2","parte":"s"},{"t":"circle","p":[66.1,37.5,2.8],"c":"force2","parte":"s"},{"t":"circle","p":[71.9,87.5,2.8],"c":"force2","parte":"s"},{"t":"circle","p":[77.5,43.1,2.8],"c":"force2","parte":"s"},{"t":"circle","p":[82.9,82.6,2.8],"c":"force2","parte":"s"},{"t":"circle","p":[88.2,47.5,2.8],"c":"force2","parte":"s"},{"t":"circle","p":[93.3,78.6,2.8],"c":"force2","parte":"s"},{"t":"circle","p":[98.3,51.0,2.8],"c":"force2","parte":"s"},{"t":"circle","p":[103.1,75.5,2.8],"c":"force2","parte":"s"},{"t":"circle","p":[107.8,53.8,2.8],"c":"force2","parte":"s"},{"t":"circle","p":[112.4,73.1,2.8],"c":"force2","parte":"s"},{"t":"circle","p":[116.8,55.9,2.8],"c":"force2","parte":"s"},{"t":"circle","p":[121.1,71.2,2.8],"c":"force2","parte":"s"},{"t":"circle","p":[125.2,57.6,2.8],"c":"force2","parte":"s"},{"t":"circle","p":[129.3,69.7,2.8],"c":"force2","parte":"s"},{"t":"circle","p":[133.2,59.0,2.8],"c":"force2","parte":"s"},{"t":"circle","p":[137.0,68.5,2.8],"c":"force2","parte":"s"},{"t":"circle","p":[140.7,60.0,2.8],"c":"force2","parte":"s"},{"t":"circle","p":[144.2,67.5,2.8],"c":"force2","parte":"s"},{"t":"circle","p":[147.7,60.9,2.8],"c":"force2","parte":"s"},{"t":"circle","p":[151.1,66.8,2.8],"c":"force2","parte":"s"},{"t":"circle","p":[154.4,61.5,2.8],"c":"force2","parte":"s"},{"t":"circle","p":[157.5,66.2,2.8],"c":"force2","parte":"s"},{"t":"circle","p":[160.6,62.1,2.8],"c":"force2","parte":"s"},{"t":"circle","p":[163.6,65.7,2.8],"c":"force2","parte":"s"},{"t":"circle","p":[166.5,62.5,2.8],"c":"force2","parte":"s"},{"t":"circle","p":[169.3,65.4,2.8],"c":"force2","parte":"s"},{"t":"circle","p":[172.1,62.8,2.8],"c":"force2","parte":"s"},{"t":"circle","p":[174.7,65.1,2.8],"c":"force2","parte":"s"},{"t":"circle","p":[177.3,63.0,2.8],"c":"force2","parte":"s"},{"t":"circle","p":[262,64,5],"c":"accent"},{"t":"text","p":[410,18],"s":"plain step","size":15,"c":"force2","a":"end","parte":"s"},{"t":"poly","pts":[[314.0,182.0],[313.7,181.3],[312.9,180.5],[311.5,179.8],[309.5,179.2],[307.0,178.5],[304.1,177.9],[300.6,177.3],[296.8,176.8],[292.6,176.3],[288.0,175.9],[283.2,175.6],[278.1,175.3],[272.8,175.2],[267.4,175.0],[262.0,175.0],[256.6,175.0],[251.2,175.2],[245.9,175.3],[240.8,175.6],[236.0,175.9],[231.4,176.3],[227.2,176.8],[223.4,177.3],[219.9,177.9],[217.0,178.5],[214.5,179.2],[212.5,179.8],[211.1,180.5],[210.3,181.3],[210.0,182.0],[210.3,182.7],[211.1,183.5],[212.5,184.2],[214.5,184.8],[217.0,185.5],[219.9,186.1],[223.4,186.7],[227.2,187.2],[231.4,187.7],[236.0,188.1],[240.8,188.4],[245.9,188.7],[251.2,188.8],[256.6,189.0],[262.0,189.0],[267.4,189.0],[272.8,188.8],[278.1,188.7],[283.2,188.4],[288.0,188.1],[292.6,187.7],[296.8,187.2],[300.6,186.7],[304.1,186.1],[307.0,185.5],[309.5,184.8],[311.5,184.2],[312.9,183.5],[313.7,182.7],[314.0,182.0]],"c":"muted","w":1.1},{"t":"poly","pts":[[366.0,182.0],[365.4,180.5],[363.7,179.1],[360.9,177.7],[357.0,176.3],[352.1,175.0],[346.1,173.8],[339.3,172.6],[331.6,171.6],[323.1,170.7],[314.0,169.9],[304.3,169.2],[294.1,168.7],[283.6,168.3],[272.9,168.1],[262.0,168.0],[251.1,168.1],[240.4,168.3],[229.9,168.7],[219.7,169.2],[210.0,169.9],[200.9,170.7],[192.4,171.6],[184.7,172.6],[177.9,173.8],[171.9,175.0],[167.0,176.3],[163.1,177.7],[160.3,179.1],[158.6,180.5],[158.0,182.0],[158.6,183.5],[160.3,184.9],[163.1,186.3],[167.0,187.7],[171.9,189.0],[177.9,190.2],[184.7,191.4],[192.4,192.4],[200.9,193.3],[210.0,194.1],[219.7,194.8],[229.9,195.3],[240.4,195.7],[251.1,195.9],[262.0,196.0],[272.9,195.9],[283.6,195.7],[294.1,195.3],[304.3,194.8],[314.0,194.1],[323.1,193.3],[331.6,192.4],[339.3,191.4],[346.1,190.2],[352.1,189.0],[357.0,187.7],[360.9,186.3],[363.7,184.9],[365.4,183.5],[366.0,182.0]],"c":"muted","w":1.1},{"t":"poly","pts":[[97.6,182.0],[104.0,175.9],[110.4,173.4],[116.8,171.6],[123.2,170.1],[129.6,168.9],[136.0,167.8],[142.4,166.8],[148.8,165.9],[155.2,165.2],[161.6,164.5],[168.1,163.8],[174.5,163.3],[180.9,162.7],[187.3,162.3],[193.7,161.9],[200.1,161.5],[206.5,161.2],[212.9,160.9],[219.3,160.6],[225.7,160.4],[232.1,160.2],[238.6,160.1],[245.0,160.0],[251.4,159.9],[257.8,159.9],[264.2,159.9],[270.6,159.9],[277.0,160.0],[283.4,160.1],[289.8,160.2],[296.2,160.3],[302.6,160.6],[309.1,160.8],[315.5,161.1],[321.9,161.4],[328.3,161.7],[334.7,162.1],[341.1,162.6],[347.5,163.1],[353.9,163.6],[360.3,164.3],[366.7,164.9],[373.1,165.7],[379.5,166.5],[386.0,167.5],[392.4,168.5],[398.8,169.7],[405.2,171.1],[411.6,172.8],[418.0,175.0]],"c":"muted","w":1.1},{"t":"poly","pts":[[97.6,182.0],[104.0,188.1],[110.4,190.6],[116.8,192.4],[123.2,193.9],[129.6,195.1],[136.0,196.2],[142.4,197.2],[148.8,198.1],[155.2,198.8],[161.6,199.5],[168.1,200.2],[174.5,200.7],[180.9,201.3],[187.3,201.7],[193.7,202.1],[200.1,202.5],[206.5,202.8],[212.9,203.1],[219.3,203.4],[225.7,203.6],[232.1,203.8],[238.6,203.9],[245.0,204.0],[251.4,204.1],[257.8,204.1],[264.2,204.1],[270.6,204.1],[277.0,204.0],[283.4,203.9],[289.8,203.8],[296.2,203.7],[302.6,203.4],[309.1,203.2],[315.5,202.9],[321.9,202.6],[328.3,202.3],[334.7,201.9],[341.1,201.4],[347.5,200.9],[353.9,200.4],[360.3,199.7],[366.7,199.1],[373.1,198.3],[379.5,197.5],[386.0,196.5],[392.4,195.5],[398.8,194.3],[405.2,192.9],[411.6,191.2],[418.0,189.0]],"c":"muted","w":1.1},{"t":"poly","pts":[[29.4,182.0],[37.2,174.0],[45.0,170.7],[52.8,168.3],[60.5,166.4],[68.3,164.7],[76.1,163.2],[83.8,161.9],[91.6,160.7],[99.4,159.6],[107.2,158.6],[114.9,157.8],[122.7,156.9],[130.5,156.2],[138.2,155.5],[146.0,154.9],[153.8,154.3],[161.6,153.8],[169.3,153.3],[177.1,152.9],[184.9,152.5],[192.6,152.1],[200.4,151.8],[208.2,151.5],[216.0,151.3],[223.7,151.1],[231.5,151.0],[239.3,150.8],[247.0,150.8],[254.8,150.7],[262.6,150.7],[270.4,150.7],[278.1,150.8],[285.9,150.9],[293.7,151.0],[301.4,151.1],[309.2,151.3],[317.0,151.6],[324.7,151.9],[332.5,152.2],[340.3,152.5],[348.1,152.9],[355.8,153.4],[363.6,153.8],[371.4,154.4],[379.1,155.0],[386.9,155.6],[394.7,156.3],[402.5,157.1],[410.2,157.9],[418.0,158.8]],"c":"muted","w":1.1},{"t":"poly","pts":[[29.4,182.0],[37.2,190.0],[45.0,193.3],[52.8,195.7],[60.5,197.6],[68.3,199.3],[76.1,200.8],[83.8,202.1],[91.6,203.3],[99.4,204.4],[107.2,205.4],[114.9,206.2],[122.7,207.1],[130.5,207.8],[138.2,208.5],[146.0,209.1],[153.8,209.7],[161.6,210.2],[169.3,210.7],[177.1,211.1],[184.9,211.5],[192.6,211.9],[200.4,212.2],[208.2,212.5],[216.0,212.7],[223.7,212.9],[231.5,213.0],[239.3,213.2],[247.0,213.2],[254.8,213.3],[262.6,213.3],[270.4,213.3],[278.1,213.2],[285.9,213.1],[293.7,213.0],[301.4,212.9],[309.2,212.7],[317.0,212.4],[324.7,212.1],[332.5,211.8],[340.3,211.5],[348.1,211.1],[355.8,210.6],[363.6,210.2],[371.4,209.6],[379.1,209.0],[386.9,208.4],[394.7,207.7],[402.5,206.9],[410.2,206.1],[418.0,205.2]],"c":"muted","w":1.1},{"t":"poly","pts":[[17.6,155.9],[25.6,154.6],[33.6,153.4],[41.6,152.3],[49.6,151.2],[57.6,150.3],[65.6,149.4],[73.7,148.5],[81.7,147.7],[89.7,147.0],[97.7,146.3],[105.7,145.7],[113.7,145.0],[121.7,144.5],[129.7,144.0],[137.7,143.5],[145.7,143.0],[153.7,142.6],[161.7,142.2],[169.8,141.9],[177.8,141.6],[185.8,141.3],[193.8,141.0],[201.8,140.8],[209.8,140.6],[217.8,140.4],[225.8,140.3],[233.8,140.2],[241.8,140.1],[249.8,140.0],[257.8,140.0],[265.8,140.0],[273.9,140.0],[281.9,140.1],[289.9,140.2],[297.9,140.3],[305.9,140.4],[313.9,140.6],[321.9,140.8],[329.9,141.0],[337.9,141.3],[345.9,141.5],[353.9,141.9],[361.9,142.2],[370.0,142.6],[378.0,143.0],[386.0,143.5],[394.0,143.9],[402.0,144.5],[410.0,145.0],[418.0,145.6]],"c":"muted","w":1.1},{"t":"poly","pts":[[17.6,208.1],[25.6,209.4],[33.6,210.6],[41.6,211.7],[49.6,212.8],[57.6,213.7],[65.6,214.6],[73.7,215.5],[81.7,216.3],[89.7,217.0],[97.7,217.7],[105.7,218.3],[113.7,219.0],[121.7,219.5],[129.7,220.0],[137.7,220.5],[145.7,221.0],[153.7,221.4],[161.7,221.8],[169.8,222.1],[177.8,222.4],[185.8,222.7],[193.8,223.0],[201.8,223.2],[209.8,223.4],[217.8,223.6],[225.8,223.7],[233.8,223.8],[241.8,223.9],[249.8,224.0],[257.8,224.0],[265.8,224.0],[273.9,224.0],[281.9,223.9],[289.9,223.8],[297.9,223.7],[305.9,223.6],[313.9,223.4],[321.9,223.2],[329.9,223.0],[337.9,222.7],[345.9,222.5],[353.9,222.1],[361.9,221.8],[370.0,221.4],[378.0,221.0],[386.0,220.5],[394.0,220.1],[402.0,219.5],[410.0,219.0],[418.0,218.4]],"c":"muted","w":1.1},{"t":"poly","pts":[[54,148.4],[58.2,191.4],[65.6,213.8],[75.4,191.0],[87.0,161.3],[99.8,164.0],[113.3,189.2],[127.1,200.2],[140.8,185.6],[154.1,169.4],[167.0,172.5],[179.2,187.2],[190.6,192.3],[201.2,183.2],[210.8,174.4],[219.6,177.1],[227.4,185.5],[234.4,187.8],[240.5,182.2],[245.9,177.5],[250.5,179.5],[254.4,184.3],[257.6,185.2],[260.3,181.8],[262.5,179.3],[264.3,180.8],[265.6,183.5],[266.6,183.8],[267.4,181.7],[267.8,180.5],[268.1,181.4]],"c":"force","w":2.2,"parte":"i"},{"t":"circle","p":[54,148.4,2.8],"c":"force","parte":"i"},{"t":"circle","p":[58.2,191.4,2.8],"c":"force","parte":"i"},{"t":"circle","p":[65.6,213.8,2.8],"c":"force","parte":"i"},{"t":"circle","p":[75.4,191.0,2.8],"c":"force","parte":"i"},{"t":"circle","p":[87.0,161.3,2.8],"c":"force","parte":"i"},{"t":"circle","p":[99.8,164.0,2.8],"c":"force","parte":"i"},{"t":"circle","p":[113.3,189.2,2.8],"c":"force","parte":"i"},{"t":"circle","p":[127.1,200.2,2.8],"c":"force","parte":"i"},{"t":"circle","p":[140.8,185.6,2.8],"c":"force","parte":"i"},{"t":"circle","p":[154.1,169.4,2.8],"c":"force","parte":"i"},{"t":"circle","p":[167.0,172.5,2.8],"c":"force","parte":"i"},{"t":"circle","p":[179.2,187.2,2.8],"c":"force","parte":"i"},{"t":"circle","p":[190.6,192.3,2.8],"c":"force","parte":"i"},{"t":"circle","p":[201.2,183.2,2.8],"c":"force","parte":"i"},{"t":"circle","p":[210.8,174.4,2.8],"c":"force","parte":"i"},{"t":"circle","p":[219.6,177.1,2.8],"c":"force","parte":"i"},{"t":"circle","p":[227.4,185.5,2.8],"c":"force","parte":"i"},{"t":"circle","p":[234.4,187.8,2.8],"c":"force","parte":"i"},{"t":"circle","p":[240.5,182.2,2.8],"c":"force","parte":"i"},{"t":"circle","p":[245.9,177.5,2.8],"c":"force","parte":"i"},{"t":"circle","p":[250.5,179.5,2.8],"c":"force","parte":"i"},{"t":"circle","p":[254.4,184.3,2.8],"c":"force","parte":"i"},{"t":"circle","p":[257.6,185.2,2.8],"c":"force","parte":"i"},{"t":"circle","p":[260.3,181.8,2.8],"c":"force","parte":"i"},{"t":"circle","p":[262.5,179.3,2.8],"c":"force","parte":"i"},{"t":"circle","p":[264.3,180.8,2.8],"c":"force","parte":"i"},{"t":"circle","p":[265.6,183.5,2.8],"c":"force","parte":"i"},{"t":"circle","p":[266.6,183.8,2.8],"c":"force","parte":"i"},{"t":"circle","p":[267.4,181.7,2.8],"c":"force","parte":"i"},{"t":"circle","p":[267.8,180.5,2.8],"c":"force","parte":"i"},{"t":"circle","p":[268.1,181.4,2.8],"c":"force","parte":"i"},{"t":"circle","p":[262,182,5],"c":"accent"},{"t":"text","p":[410,136],"s":"with momentum","size":15,"c":"force","a":"end","parte":"i"}]}
---
The velocity $v$ gathers the past gradients, more and more discounted. The point moves with the velocity.

$$v\leftarrow\parte{b}{\beta}\,v+g,\qquad w\leftarrow w-\parte{h}{\eta}\,v$$

[s] plain step : it bounces between the walls and advances little along the floor
[i] with momentum : the sideways pushes compensate, those along the floor add up
[b] memory : from $0$ to a little less than $1$; with $0.9$ roughly the last ten gradients count
[h] learning rate : how far we heed the velocity
:::

**Adam** keeps two discounted means for every weight, that of the gradients and that of their squares, and divides the first by the root of the second:

$$m\leftarrow\beta_1m+(1-\beta_1)g,\qquad q\leftarrow\beta_2q+(1-\beta_2)g^2,$$

$$w\leftarrow w-\eta\,\frac{\hat m}{\sqrt{\hat q}+\varepsilon},\qquad \hat m=\frac{m}{1-\beta_1^t},\quad \hat q=\frac{q}{1-\beta_2^t}.$$

In this way every weight moves by about $\eta$ at every step, whether its gradients are huge or tiny. The usual values are $\beta_1=0.9$, $\beta_2=0.999$ and $\varepsilon=10^{-8}$; the two final divisions correct for starting from zero.

::: legge Convergence on quadratic functions
Let $f$ be quadratic with curvatures between $\lambda$ and $\kappa\lambda$. With the best plain step the distance from the minimum is multiplied at every step by $\tfrac{\kappa-1}{\kappa+1}$. With the best momentum the factor becomes, in the long run, $\tfrac{\sqrt\kappa-1}{\sqrt\kappa+1}$.
:::

With $\kappa=64$ the two factors are $\tfrac{63}{65}\approx 0.969$ and $\tfrac79\approx 0.778$. To reduce the distance a thousand times it takes about $221$ steps in the first case and $28$ in the second.

**Shrinking the step.** With a fixed step the noise of the batches keeps the weights moving around the minimum. We start with a long step, to reach the right area quickly, and shorten it over time.

**When to stop.** We follow the error on data kept aside. As long as it falls we go on; when it rises again, while that on the data seen still falls, the network has begun to learn by heart. A brake that shortens the weights at every step delays that moment.

::: approfondimento Robbins, Monro and stochastic approximation
In $1951$ Herbert Robbins and Sutton Monro proved that we can find the zero of a function knowing only noisy measurements of it, provided the steps shrink neither too much nor too little: their sum must be infinite, that of their squares finite. Like $\tfrac1k$, for example. Momentum is from $1964$, by Boris Polyak, who was thinking precisely of a heavy ball. Adam is from $2014$, by Diederik Kingma and Jimmy Ba. Three ideas born in three eras, and every training run today uses them together.
:::

## The proofs {#dimostrazione}

**The batch does not deceive on average.** Every example of the batch is drawn at random among the $n$, so $\mathbb E[\nabla\ell_i]$ is the mean over all of them, that is the true gradient; the same holds for the mean of $m$ draws. If the draws are independent the variance of every component is $\tfrac{\sigma^2}m$, where $\sigma^2$ is that of a single example. $\square$

**The plain step on a valley.** In a direction of curvature $\lambda_i$ the step gives $x_i\leftarrow(1-\eta\lambda_i)x_i$. We stay bounded if $|1-\eta\lambda_i|<1$ for every $i$, that is if $\eta<\tfrac2{\lambda_{\max}}$. The worst factor is the larger of $|1-\eta\lambda_{\min}|$ and $|1-\eta\lambda_{\max}|$: it is smallest when the two are equal, with $\eta=\tfrac2{\lambda_{\min}+\lambda_{\max}}$, and is worth $\tfrac{\lambda_{\max}-\lambda_{\min}}{\lambda_{\max}+\lambda_{\min}}=\tfrac{\kappa-1}{\kappa+1}$. $\square$

**Momentum.** Eliminating the velocity we find $x^{+}=(1+\beta-\eta\lambda)x-\beta x^{-}$, a linear recurrence. The solutions are powers of the roots of $r^2-(1+\beta-\eta\lambda)r+\beta=0$. If the roots are complex conjugates their product is $\beta$, so the modulus is $\sqrt\beta$, **whatever** $\lambda$ is. This happens when $(1-\sqrt\beta)^2\le\eta\lambda\le(1+\sqrt\beta)^2$. For it to hold from $\lambda_{\min}$ to $\lambda_{\max}$ we need $\tfrac{1+\sqrt\beta}{1-\sqrt\beta}=\sqrt\kappa$, that is $\sqrt\beta=\tfrac{\sqrt\kappa-1}{\sqrt\kappa+1}$. $\square$

**The cloud around the minimum.** With noise of variance $s^2$ on the gradient, $x\leftarrow(1-\eta\lambda)x-\eta\epsilon$. In the steady state the variance $V$ satisfies $V=(1-\eta\lambda)^2V+\eta^2s^2$, hence $V=\tfrac{\eta s^2}{\lambda(2-\eta\lambda)}$. With small $\eta$ it is proportional to $\eta$: shortening the step tightens the cloud. $\square$

## Worked examples {#esempi}

::: esempio Standard error of a batch gradient
One component of the true gradient is $0.5$. From one example to another it varies with deviation $5$. With batches of $100$ and of $400$, with what probability does the estimate have the right sign?

**The standard errors.** $\tfrac5{\sqrt{100}}=0.5$ and $\tfrac5{\sqrt{400}}=0.25$.

**The probabilities.** The sign is right if the deviation stays above $-1$ or $-2$ standard errors: about $84\%$ and $98\%$.

**The reading.** Four times the work to halve the error. Four steps with small batches cost the same, and usually take us further.
:::

::: esempio Two steps with momentum
The weight starts from $1$, the gradient is $2$ at both steps, $\eta=0.1$ and $\beta=0.9$. Where do we get to? And without memory?

**The velocity.** $v=2$, then $0.9\cdot2+2=3.8$.

**The weight.** $1-0.2=0.8$, then $0.8-0.38=0.42$. Without memory we get to $0.6$.

**The reading.** If the gradient stays the same the velocity tends to $\tfrac2{1-0.9}=20$: the step becomes ten times longer.
:::

::: esempio First Adam update
Two weights have gradients $100$ and $0.001$. How far do they move at the first step, with $\eta=0.01$?

**The corrected means.** At step $1$ we have $\hat m=g$ and $\hat q=g^2$, so the ratio is $\tfrac{g}{|g|}=1$ for both.

**The move.** $0.01$ for both.

**The reading.** With the plain step they would be $1$ and $0.00001$. Adam erases the scales: handy when the layers receive very different gradients.
:::

```python The same work, spent in two ways
from random import Random

chance = Random(3)
data = []
for _ in range(1000):
    x = chance.gauss(0, 1)
    data.append((x, 3 * x - 1 + chance.gauss(0, 0.5)))

def loss(w, b):
    return sum((w * x + b - y) ** 2 for x, y in data) / len(data)

def train(batch, read, rate=0.05):
    w = b = 0.0
    for _ in range(read // batch):
        g = [chance.choice(data) for _ in range(batch)] if batch < 1000 else data
        e = [(w * x + b - y, x) for x, y in g]
        w -= rate * 2 * sum(r * x for r, x in e) / len(g)
        b -= rate * 2 * sum(r for r, _ in e) / len(g)
    return w, b

for batch in (1000, 100, 10, 1):
    w, b = train(batch, 10000)
    print(f"{batch:4} {10000 // batch:5} {w:6.3f} {b:6.3f} {loss(w, b):.4f}")
>>> uscita
1000    10  1.892 -0.659 1.5194
 100   100  2.972 -0.984 0.2571
  10  1000  3.061 -1.003 0.2619
   1 10000  2.799 -1.107 0.3025
```

Every row has read ten thousand examples. With the full batch we take ten steps and the line is still far from slope $3$ and intercept $-1$. With batches of $100$ and $10$ we get there. With one example at a time the step is too long for the noise, and the loss stays higher.

## Common mistakes {#errori}

::: errore Excessive step attributed to the network
A loss that grows or becomes infinite asks for a shorter step. One that falls very slowly asks for a longer one. Before changing the shape of the network we try the step, in jumps of three or ten times.
:::

::: errore Unshuffled batches
If the data are sorted by class, one batch contains only cats and the next only dogs: the estimate of the gradient is biased at every step. Before every epoch we shuffle the examples.
:::

::: errore Monitoring limited to the training loss
That one almost always falls. The moment to stop is seen on the other curve, that of the data kept aside.
:::

## Exercises {#esercizi}

::: esercizio Number of steps per epoch [base]
You have $50\,000$ examples and batches of $128$. How many steps does an epoch take, counting the last incomplete batch too? How many do ten epochs take?
>>> soluzione
**One epoch.** $\tfrac{50\,000}{128}=390.625$: that is $390$ full batches and one of $80$ examples, $391$ steps.
---
**Ten epochs**: $3910$ steps.
:::

::: esercizio Maximum stable step [base]
$f(x,y)=\tfrac12(x^2+25y^2)$. Which plain step makes the descent blow up? Which is the best, and what factor does it give?
>>> soluzione
**The limit.** $\tfrac2{25}=0.08$.
---
**The best.** $\tfrac2{1+25}\approx 0.077$, with factor $\tfrac{24}{26}\approx 0.923$.
:::

::: esercizio Optimal momentum parameters [medio]
For the valley of the previous exercise find $\beta$ and the factor of the best momentum. How many steps does it take, roughly, to reduce the distance a thousand times with the two methods?
>>> soluzione
**The factor.** $\sqrt\kappa=5$, so $\tfrac{5-1}{5+1}=\tfrac23$, and $\beta=\tfrac49\approx 0.44$.
---
**The steps.** $\tfrac{\ln1000}{-\ln(24/26)}\approx 86$ against $\tfrac{\ln1000}{-\ln(2/3)}\approx 17$.
:::

::: esercizio Limiting velocity with momentum [medio]
With memory $\beta$, what velocity do we reach if the gradient is always $g$? And if it alternates $g$, $-g$, $g$, $-g$? Calculate the two values with $\beta=0.9$ and interpret them in the valley.
>>> soluzione
**Always equal.** $v=\beta v+g$ gives $v=\tfrac g{1-\beta}=10g$.
---
**Alternating.** In the steady state the velocity changes sign at every step: $v=-\beta v+g$, so $v=\tfrac g{1+\beta}\approx 0.53g$.
---
**In the valley.** Along the floor we go ten times faster; between the walls the knocks are halved.
:::

::: esercizio Stationary spread around the minimum [avanzato]
In the valley with curvatures $1$ and $64$ the gradient has noise of deviation $2$ per component. With plain step $0.02$, what is the mean height $\tfrac12(x^2+64y^2)$ in the steady state? What happens if we halve the step?
>>> soluzione
**The variances.** $V=\tfrac{\eta s^2}{\lambda(2-\eta\lambda)}$: for $\lambda=1$ we have $\tfrac{0.08}{1.98}\approx 0.0404$; for $\lambda=64$ we have $\tfrac{0.08}{64\cdot0.72}\approx 0.00174$.
---
**The height.** $\tfrac12(0.0404+64\cdot0.00174)\approx 0.076$.
---
**With $0.01$**: $\tfrac{0.04}{1.99}\approx 0.0201$ and $\tfrac{0.04}{64\cdot1.36}\approx 0.00046$, height about $0.025$. The cloud is three times lower, and to get there along the floor takes twice the steps.
:::

## Did you get it? {#domande}

::: domanda Batch size and step size
You go from batches of $32$ to batches of $128$ examples. What happens to the error in estimating the gradient?
( ) It vanishes, because $128$ is a lot. | It stays as long as the batch is smaller than the data.
(x) It halves. | Four times the examples, the square root of four times less error.
( ) It becomes a quarter. | What becomes a quarter is the variance; the typical error is its root.
:::

::: domanda Diagnosis of a diverging loss
After a few steps the loss becomes enormous. What is the first thing to try?
( ) Wait: the noise of the batches will calm down. | A step beyond the limit amplifies the errors every time.
( ) Add layers. | The larger network would have the same problem with the step.
(x) Shorten the step. | If it exceeds two divided by the largest curvature, every bounce is higher than the one before.
:::

::: domanda Conditions favourable to momentum
In which situation does momentum bring the greatest advantage?
( ) When the valley is round. | There the plain step already goes straight to the minimum.
( ) When the gradient is null. | If the gradient stays null the velocity dies out on its own.
(x) When the valley is much steeper in one direction. | The number of steps grows like $\kappa$ without momentum and like $\sqrt\kappa$ with momentum.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- The gradient is estimated on a batch of examples chosen at random: imprecise, and much cheaper.
- The step has a limit, decided by the steepest direction.
- Momentum adds up the pushes that agree and compensates the alternating ones; Adam gives every weight its own step.
- The step is shortened over time, and we stop by looking at data never used for learning.
:::

**Before this lesson**: [The backpropagation algorithm](unit:gradiente-e-retropropagazione-2); [Gradient descent and conditioning](unit:ottimizzazione-libera-e-vincolata-4).

**After this lesson**: [Deep networks and gradient stability](unit:gradiente-e-retropropagazione-4).

**Further reading**: L. Bottou, F. Curtis, J. Nocedal, “Optimization Methods for Large-Scale Machine Learning”, *SIAM Review*, 2018; D. Kingma, J. Ba, “Adam: A Method for Stochastic Optimization”, 2014.

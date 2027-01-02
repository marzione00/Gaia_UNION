---
unit: modelli-generativi-2
titolo: Learning of a distribution
sottotitolo: Covering everything or choosing the best: two ways of being wrong
volume: Cogitastra, galaxy of data and AI
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Imitation of a bimodal distribution
A restaurant serves only very sweet dishes and very salty dishes. The first imitator tastes everything and cooks an average dish, neither sweet nor salty. The second remakes a single sweet dish to perfection, always the same one. Who has imitated the restaurant better?
:::

It depends on the question. If we want every dish served to be believable, the second wins. If we want every dish of the restaurant to be able to come out of their kitchen, the first wins, with some effort. A model that generates must choose how to count its own errors, and that choice decides its character.

## The idea in words {#idea}

::: idea The forger and the expert
A forger paints pictures in the style of a master. An expert, who has true and false pictures mixed together, tries to recognise them. Every time the expert guesses right, the forger learns what gave them away. Every time the forger fools them, the expert sharpens their eye. If the contest lasts long enough, in the end the expert is reduced to guessing.
:::

They are two networks trained against each other. The forger never sees a true picture: they receive only the expert's judgements.

The analogy has two limits.

- A forger who finds a picture able to fool the expert can keep painting that one. Nobody, in the contest, asks them for variety.
- Between people the contest converges because both can judge. Between two networks it may oscillate for ever.

## The guided experiment {#esperimento}

::: previsione Direction of the divergence and optimal normal
The shape to imitate has two equal humps, at $-2$ and at $2$, both narrow. The model can only be **one** bell, with centre and width of our choice. Which is the best?
( ) The one in the middle, wide: it covers both.
( ) The narrow one on top of one of the two humps.
(x) It depends on how we count the errors.
( ) There is none: a bell has a single hump.
>>> esito
Whoever must give probability to **everything that happens** chooses centre $0$ and width $2.09$, and half the time produces values that the true shape hardly has. Whoever must produce **only believable things** chooses centre $-2$ and width $0.6$, or its twin on the right, and ignores half the world.
:::

::: laboratorio genera
{"vista":"copre","media":0,"larga":1}
---
Look by hand for the bell that makes the first price smallest, then for the one that makes the second smallest. The two buttons give the solutions.
:::

The prices are very different. The narrow bell pays $0.69$ in the direction in which it is the best and more than $10$ in the other: for it the values of the second hump are almost impossible, and when they arrive the surprise is enormous.

## The formalism {#formalismo}

::: lettura Two directions, two prices
{"w":420,"h":192,"items":[{"t":"poly","pts":[[20,162],[20.0,162.0],[29.5,162.0],[39.0,162.0],[48.5,161.9],[58.0,161.8],[67.5,161.1],[77.0,159.4],[86.5,155.2],[96.0,147.1],[105.5,134.6],[115.0,119.7],[124.5,107.1],[134.0,102.2],[143.5,107.1],[153.0,119.7],[162.5,134.6],[172.0,147.1],[181.5,155.2],[191.0,159.4],[200.5,161.1],[210.0,161.5],[219.5,161.1],[229.0,159.4],[238.5,155.2],[248.0,147.1],[257.5,134.6],[267.0,119.7],[276.5,107.1],[286.0,102.2],[295.5,107.1],[305.0,119.7],[314.5,134.6],[324.0,147.1],[333.5,155.2],[343.0,159.4],[352.5,161.1],[362.0,161.8],[371.5,161.9],[381.0,162.0],[390.5,162.0],[400.0,162.0],[400,162]],"close":true,"fill":true,"c":"force","parte":"p"},{"t":"line","p":[12.4,162,407.6,162],"c":"muted","w":1.4},{"t":"poly","pts":[[20.0,162.0],[23.2,162.0],[26.3,162.0],[29.5,162.0],[32.7,162.0],[35.8,162.0],[39.0,162.0],[42.2,162.0],[45.3,162.0],[48.5,161.9],[51.7,161.9],[54.8,161.9],[58.0,161.8],[61.2,161.6],[64.3,161.4],[67.5,161.1],[70.7,160.7],[73.8,160.2],[77.0,159.4],[80.2,158.3],[83.3,156.9],[86.5,155.2],[89.7,153.0],[92.8,150.3],[96.0,147.1],[99.2,143.4],[102.3,139.2],[105.5,134.6],[108.7,129.7],[111.8,124.7],[115.0,119.7],[118.2,115.0],[121.3,110.7],[124.5,107.1],[127.7,104.4],[130.8,102.7],[134.0,102.2],[137.2,102.7],[140.3,104.4],[143.5,107.1],[146.7,110.7],[149.8,115.0],[153.0,119.7],[156.2,124.7],[159.3,129.7],[162.5,134.6],[165.7,139.2],[168.8,143.4],[172.0,147.1],[175.2,150.3],[178.3,153.0],[181.5,155.2],[184.7,156.9],[187.8,158.3],[191.0,159.4],[194.2,160.1],[197.3,160.7],[200.5,161.1],[203.7,161.3],[206.8,161.5],[210.0,161.5],[213.2,161.5],[216.3,161.3],[219.5,161.1],[222.7,160.7],[225.8,160.1],[229.0,159.4],[232.2,158.3],[235.3,156.9],[238.5,155.2],[241.7,153.0],[244.8,150.3],[248.0,147.1],[251.2,143.4],[254.3,139.2],[257.5,134.6],[260.7,129.7],[263.8,124.7],[267.0,119.7],[270.2,115.0],[273.3,110.7],[276.5,107.1],[279.7,104.4],[282.8,102.7],[286.0,102.2],[289.2,102.7],[292.3,104.4],[295.5,107.1],[298.7,110.7],[301.8,115.0],[305.0,119.7],[308.2,124.7],[311.3,129.7],[314.5,134.6],[317.7,139.2],[320.8,143.4],[324.0,147.1],[327.2,150.3],[330.3,153.0],[333.5,155.2],[336.7,156.9],[339.8,158.3],[343.0,159.4],[346.2,160.2],[349.3,160.7],[352.5,161.1],[355.7,161.4],[358.8,161.6],[362.0,161.8],[365.2,161.9],[368.3,161.9],[371.5,161.9],[374.7,162.0],[377.8,162.0],[381.0,162.0],[384.2,162.0],[387.3,162.0],[390.5,162.0],[393.7,162.0],[396.8,162.0],[400.0,162.0]],"c":"force","w":2.8,"parte":"p"},{"t":"poly","pts":[[20.0,160.0],[24.2,159.8],[28.4,159.5],[32.7,159.2],[36.9,158.8],[41.1,158.4],[45.3,158.0],[49.6,157.5],[53.8,157.0],[58.0,156.5],[62.2,155.9],[66.4,155.3],[70.7,154.6],[74.9,153.9],[79.1,153.2],[83.3,152.4],[87.6,151.5],[91.8,150.7],[96.0,149.7],[100.2,148.8],[104.4,147.8],[108.7,146.8],[112.9,145.7],[117.1,144.7],[121.3,143.6],[125.6,142.5],[129.8,141.4],[134.0,140.3],[138.2,139.2],[142.4,138.1],[146.7,137.0],[150.9,135.9],[155.1,134.9],[159.3,134.0],[163.6,133.0],[167.8,132.1],[172.0,131.3],[176.2,130.6],[180.4,129.9],[184.7,129.3],[188.9,128.8],[193.1,128.4],[197.3,128.0],[201.6,127.8],[205.8,127.7],[210.0,127.6],[214.2,127.7],[218.4,127.8],[222.7,128.0],[226.9,128.4],[231.1,128.8],[235.3,129.3],[239.6,129.9],[243.8,130.6],[248.0,131.3],[252.2,132.1],[256.4,133.0],[260.7,134.0],[264.9,134.9],[269.1,135.9],[273.3,137.0],[277.6,138.1],[281.8,139.2],[286.0,140.3],[290.2,141.4],[294.4,142.5],[298.7,143.6],[302.9,144.7],[307.1,145.7],[311.3,146.8],[315.6,147.8],[319.8,148.8],[324.0,149.7],[328.2,150.7],[332.4,151.5],[336.7,152.4],[340.9,153.2],[345.1,153.9],[349.3,154.6],[353.6,155.3],[357.8,155.9],[362.0,156.5],[366.2,157.0],[370.4,157.5],[374.7,158.0],[378.9,158.4],[383.1,158.8],[387.3,159.2],[391.6,159.5],[395.8,159.8],[400.0,160.0]],"c":"force2","w":3,"parte":"a"},{"t":"poly","pts":[[35.2,162.0],[37.4,162.0],[39.6,162.0],[41.8,162.0],[44.0,161.9],[46.2,161.9],[48.4,161.9],[50.6,161.8],[52.8,161.8],[55.0,161.7],[57.2,161.6],[59.4,161.4],[61.5,161.2],[63.7,160.9],[65.9,160.5],[68.1,160.0],[70.3,159.4],[72.5,158.7],[74.7,157.7],[76.9,156.6],[79.1,155.1],[81.3,153.4],[83.5,151.4],[85.7,148.9],[87.9,146.1],[90.1,142.8],[92.3,139.1],[94.5,134.9],[96.7,130.2],[98.9,125.1],[101.1,119.5],[103.3,113.4],[105.5,107.1],[107.7,100.4],[109.8,93.6],[112.0,86.8],[114.2,80.0],[116.4,73.4],[118.6,67.1],[120.8,61.3],[123.0,56.1],[125.2,51.7],[127.4,48.1],[129.6,45.5],[131.8,43.8],[134.0,43.3],[136.2,43.8],[138.4,45.5],[140.6,48.1],[142.8,51.7],[145.0,56.1],[147.2,61.3],[149.4,67.1],[151.6,73.4],[153.8,80.0],[156.0,86.8],[158.2,93.6],[160.3,100.4],[162.5,107.1],[164.7,113.4],[166.9,119.5],[169.1,125.1],[171.3,130.2],[173.5,134.9],[175.7,139.1],[177.9,142.8],[180.1,146.1],[182.3,148.9],[184.5,151.4],[186.7,153.4],[188.9,155.1],[191.1,156.6],[193.3,157.7],[195.5,158.7],[197.7,159.4],[199.9,160.0],[202.1,160.5],[204.3,160.9],[206.5,161.2],[208.6,161.4],[210.8,161.6],[213.0,161.7],[215.2,161.8],[217.4,161.8],[219.6,161.9],[221.8,161.9],[224.0,161.9],[226.2,162.0],[228.4,162.0],[230.6,162.0],[232.8,162.0]],"c":"accent","w":3,"parte":"b"},{"t":"line","p":[58,158,58,166],"c":"muted","w":1.4},{"t":"text","p":[58,182],"s":"−4","size":13.5,"c":"muted"},{"t":"line","p":[134,158,134,166],"c":"muted","w":1.4},{"t":"text","p":[134,182],"s":"−2","size":13.5,"c":"muted"},{"t":"line","p":[210,158,210,166],"c":"muted","w":1.4},{"t":"text","p":[210,182],"s":"0","size":13.5,"c":"muted"},{"t":"line","p":[286,158,286,166],"c":"muted","w":1.4},{"t":"text","p":[286,182],"s":"2","size":13.5,"c":"muted"},{"t":"line","p":[362,158,362,166],"c":"muted","w":1.4},{"t":"text","p":[362,182],"s":"4","size":13.5,"c":"muted"},{"t":"text","p":[306,60],"s":"true shape","size":15,"c":"force","a":"start","parte":"p"},{"t":"text","p":[214,114],"s":"covers","size":15,"c":"force2","parte":"a"},{"t":"text","p":[152,34],"s":"chooses","size":15,"c":"accent","a":"start","parte":"b"}]}
---
Let $p$ be the true shape and $q$ the model. The divergence can be calculated in both directions:

$$\parte{a}{D(p\Vert q)=\int p\,\ln\frac pq},\qquad \parte{b}{D(q\Vert p)=\int q\,\ln\frac qp}$$

[p] true shape : what we want to imitate; usually we know only examples of it
[a] covers : it grows without limit if $q$ is almost zero where $p$ puts probability; the model widens
[b] chooses : it grows without limit if $q$ puts probability where $p$ is almost zero; the model narrows
:::

**Maximising the likelihood covers.** With many examples, making largest the mean probability that the model gives to the data is equivalent to making $D(p\Vert q)$ smallest. This is what models that write texts and variational hourglasses do. Their typical defect is to give a little probability to strange things too.

**The contest.** A generator $g$ turns noise $z$ into examples. A judge $d$ gives every example the probability of being true. The two play

$$\min_g\;\max_d\;\;\mathbb E_{x\sim p}\big[\ln d(x)\big]+\mathbb E_z\big[\ln\big(1-d(g(z))\big)\big].$$

We alternate one step of the judge and one step of the generator, which receives the gradient **through** the judge. These models are called *generative adversarial networks*. The generator produces examples, and is silent about their probability.

Their typical defect is **collapse**: the generator finds a few examples that fool the judge and always produces those.

| family | how it learns | strength | weakness |
|---|---|---|---|
| one token at a time | exact likelihood | covers, easy to measure | slow: one step per token |
| variational hourglass | approximate likelihood | compact code | blurred drawings |
| contest between two networks | an adversary's judgement | sharp examples, a single step | unstable training, little variety |
| from noise | many small cleaning tasks | sharp and varied | many steps per example |

::: legge Fidelity and variety
A generator is judged with two separate questions. How many of its examples look true? How many of the true examples could it produce? A single number that mixes them hides which of the two is failing.
:::

::: approfondimento Origin of generative adversarial networks
Ian Goodfellow told how he had the idea of the contest one evening in $2014$, arguing with colleagues in a Montréal bar: he went home, programmed it, and it worked at the first attempt. In a few years we went from grainy digits to faces indistinguishable from photographs. Around $2021$ the methods that start from noise overtook it for variety and stability. The contest is still useful where a single quick step is needed, for example to enlarge an image while we look at it.
:::

## The proofs {#dimostrazione}

**Likelihood and divergence.** We have $D(p\Vert q)=\int p\ln p-\int p\ln q$. The first term does not depend on the model, the second is the mean log-probability that $q$ gives to the true examples, estimated by $\tfrac1n\sum_i\ln q(x_i)$. Minimising the divergence and maximising the likelihood are the same thing. $\square$

**The bell that covers.** With $q$ of mean $m$ and width $s$: $-\mathbb E_p[\ln q]=\ln s+\tfrac12\ln2\pi+\tfrac{\mathbb E_p[(x-m)^2]}{2s^2}$. In $m$ it is smallest for $m=\mathbb E_p[x]$. Differentiating in $s$ we find $s^2=\mathbb E_p[(x-m)^2]$: mean and variance of the true shape. For two humps at $\pm c$ of width $\sigma$ we get $s^2=c^2+\sigma^2$. $\square$

**The bell that chooses pays at most $\ln2$.** Take $q$ equal to one of the two humps. Everywhere $p\ge\tfrac12q$, because the other hump adds something positive. So $\ln\tfrac qp\le\ln2$, and $D(q\Vert p)\le\ln2\approx 0.693$. $\square$

**The best judge.** With the generator fixed, with distribution $q$, the judge's gain is $\int\big(p\ln d+q\ln(1-d)\big)$. Point by point, the function $p\ln d+q\ln(1-d)$ is largest for $d=\tfrac p{p+q}$. If $q=p$ the judge always answers $\tfrac12$, and the gain is $-2\ln2$. In general it is $-2\ln2+D\big(p\Vert\tfrac{p+q}2\big)+D\big(q\Vert\tfrac{p+q}2\big)$: the generator wins only when $q=p$. $\square$

## Worked examples {#esempi}

::: esempio Maximum-likelihood normal for two modes
Two equal humps at $\pm2$, of width $0.6$. Which bell makes the likelihood largest? With what probability does it produce a value between $-0.8$ and $0.8$, where the true shape is almost absent?

**The parameters.** Mean $0$, width $\sqrt{4+0.36}\approx 2.088$.

**The gap.** $\tfrac{0.8}{2.088}\approx 0.383$ deviations: probability about $30\%$. In the true shape, $\tfrac{2-0.8}{0.6}=2$ deviations: about $2\%$.

**The reading.** Almost one example in three falls where true ones are very rare. It is the price of covering with too simple a tool: with two bells the problem would vanish.
:::

::: esempio Optimal discriminator
In a certain area fall $6\%$ of the true examples and $2\%$ of the generated ones. What does the best judge answer there? In which direction does it push the generator?

**The answer.** $\tfrac{6}{6+2}=0.75$: more likely true.

**The push.** The generator looks for areas where the judge is trusting: it will produce more there, until the share rises to $6\%$ and the answer falls to $0.5$.
:::

::: esempio Fidelity and coverage
Generator $A$ produces believable faces in $95\%$ of cases, and among its faces we find $20\%$ of the types present in the collection. Generator $B$ has $70\%$ and $85\%$. Which do you choose to illustrate an article? Which to train a recognition system?

**The article.** We need one believable image at a time: $A$.

**The training.** We need variety: with $A$ the system would always see the same types, and would fail with the others. $B$, discarding the bad images by hand.

**The reading.** People scarcely present in the data are the first to vanish when a generator collapses.
:::

```python The price in the two directions
from math import exp, log, pi, sqrt

def bell(m, s):
    return lambda x: exp(-((x - m) / s) ** 2 / 2) / (s * sqrt(2 * pi))

a, b = bell(-2, 0.6), bell(2, 0.6)
def true_shape(x):
    return (a(x) + b(x)) / 2

def price(p, q, h=0.01):
    return sum(p(x) * log(p(x) / q(x)) * h for x in [k * h for k in range(-900, 901)])

for m, s in ((0, 2.088), (0, 1), (-2, 0.6), (-2, 1.2)):
    q = bell(m, s)
    print(f"{m:3} {s:5} {price(true_shape, q):7.3f} {price(q, true_shape):6.3f}")
>>> uscita
  0 2.088   0.555  1.272
  0     1   1.499  2.136
 -2   0.6  10.419  0.692
 -2   1.2   2.404  1.223
```

Columns: centre, width, price for covering, price when free to choose. The first row wins in the third column, the third row wins in the fourth.

## Common mistakes {#errori}

::: errore Assessment on selected examples
A showcase of ten perfect images says that the generator **can** produce them. It is silent on how many were discarded by whoever chose them, and on how much the other thousand resemble each other.
:::

::: errore Asymmetry of the divergence
$D(p\Vert q)$ and $D(q\Vert p)$ are different numbers, here $0.56$ and $1.27$ for the same pair of curves. Before minimising we decide which of the two errors costs more.
:::

::: errore Overly strong discriminator
If the judge recognises all the fakes with certainty, its answer is almost zero everywhere, and its gradient too: the generator does not know which way to improve. The two are kept even.
:::

## Exercises {#esercizi}

::: esercizio Mean and variance of a bimodal distribution [base]
A shape has two narrow humps: $75\%$ at $0$ and $25\%$ at $8$. Which bell covers it best? Does its centre fall in a populated area?
>>> soluzione
**The mean.** $0.25\cdot8=2$. **The variance.** $0.75\cdot4+0.25\cdot36=12$, width $3.46$.
---
**The centre** is at $2$, where no example falls.
:::

::: esercizio Optimal discriminator in three regions [base]
In three areas the shares of true examples are $0.5$, $0.3$, $0.2$, those of the generated ones $0.5$, $0.5$, $0$. What does the best judge answer in each? Which defect of the generator does the third reveal?
>>> soluzione
**The answers.** $0.5$; $\tfrac{0.3}{0.8}=0.375$; $1$.
---
**The defect.** The third kind is missing altogether: a fifth of the world.
:::

::: esercizio Zero probability and infinite divergence [medio]
Three outcomes have true probabilities $(0.5;0.4;0.1)$. Model $q_1$ says $(0.6;0.4;0)$, model $q_2$ says $(0.4;0.3;0.3)$. Calculate the divergences in both directions. Which model does whoever covers prefer? And whoever chooses?
>>> soluzione
**Whoever covers.** $D(p\Vert q_1)$ is infinite, because $q_1$ declares impossible an outcome that happens. $D(p\Vert q_2)=0.5\ln1.25+0.4\ln1.333+0.1\ln0.333\approx 0.117$. $q_2$ wins.
---
**Whoever chooses.** $D(q_1\Vert p)=0.6\ln1.2+0\approx 0.109$. $D(q_2\Vert p)=0.4\ln0.8+0.3\ln0.75+0.3\ln3\approx 0.154$. $q_1$ wins.
:::

::: esercizio Memorisation of the examples [medio]
A generator repeats at random one of the training images. How does it do on fidelity? And on variety? How does it do with new images kept aside? Which measure would you add to unmask it?
>>> soluzione
**Fidelity** perfect: they are true images. **Variety** excellent with respect to the collection.
---
**With new images** the probability it assigns is zero: terrible likelihood.
---
**The measure.** For every generated image, the distance from the nearest one in the training set, compared with the same distance calculated for new true images. If it is much smaller, it is copying.
:::

::: esercizio Oscillation of a zero-sum game [avanzato]
Two players choose $x$ and $y$. The first wants to minimise $xy$, the second to maximise it. They start from $(1,0)$ and take together a gradient step of length $\eta$. Show that the distance from the equilibrium $(0,0)$ grows at every step. What does it teach about training the contest?
>>> soluzione
**The step.** $x'=x-\eta y$, $y'=y+\eta x$.
---
**The distance.** $x'^2+y'^2=x^2-2\eta xy+\eta^2y^2+y^2+2\eta xy+\eta^2x^2=(1+\eta^2)(x^2+y^2)$: it always grows, and the two go round in circles moving away.
---
**The lesson.** Descending a gradient leads to a minimum when we play alone. With two players the same rule may miss the equilibrium: that is why we add brakes to the judge, different steps for the two, means of the weights over time.
:::

## Did you get it? {#domande}

::: domanda Mode collapse
A generator trained with the contest produces perfect faces, and they are almost all the same person. What has happened?
(x) It has collapsed onto what fools the judge best. | In the contest variety is not directly rewarded.
( ) It has seen few images. | It can happen even with millions of faces.
( ) The judge is too weak to recognise faces. | The faces are perfect: for each one, on its own, the judge is right to hesitate.
:::

::: domanda Behaviour of maximum likelihood
A model trained by likelihood must describe data with many groups, and is too simple to do it. How does it go wrong?
( ) It chooses one and imitates it well. | That is the behaviour of the other divergence.
( ) It rejects the data. | It always gives the best solution among those it can describe.
(x) It widens over all the groups, and gives probability to the gap between them too. | Leaving a group uncovered would cost it dearly.
:::

::: domanda Discriminator at equilibrium
If the contest reaches its equilibrium, what does the judge answer?
( ) It always says “true”. | Half the examples are false: it would be wrong half the time with certainty, and would pay dearly.
( ) It recognises all the fakes. | Then the generator would still have something to improve.
(x) One half for every example. | True and generated have the same distribution, and nothing allows telling them apart.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- Imitating a distribution requires choosing which error costs more: forgetting something, or inventing unbelievable things.
- Likelihood covers; the other direction of the divergence chooses.
- A forger and an expert in competition give sharp examples, with the risk of little variety.
- Fidelity and variety are measured separately.
:::

**Before this lesson**: [Generative models and classifiers](unit:modelli-generativi-1); [Entropy, divergence, information](unit:entropia-e-informazione-2).

**After this lesson**: [Diffusion models](unit:modelli-generativi-3).

**Further reading**: I. Goodfellow and others, “Generative Adversarial Nets”, 2014; C. Bishop, *Pattern Recognition and Machine Learning*, chapter 10; S. Prince, *Understanding Deep Learning*, chapters 14 and 15.

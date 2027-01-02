---
unit: apprendimento-per-rinforzo-4
titolo: Policy gradient and learned rewards
sottotitolo: Pushing the moves that went well, and choosing what to reward
volume: Cogitastra, galaxy of data and AI
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Definition of an objective
A game has a score, and we just add it up. But how much is a kind answer worth? And a natural walk, a car that drives with care, a faithful summary? If a person has to write the reward, what happens when they write it slightly wrong and the agent is very good?
:::

So far the agent chose among a few moves by looking at a table. A robot instead decides how much force to give every motor, a hundred times a second. We need a way to improve **the policy** directly.

## The idea in words {#idea}

::: idea Shooting hoops
Nobody calculates the trajectory of a basketball shot. We shoot many times, each time a little differently. The shots that went better than usual are remembered and repeated, the others forgotten. After a few weeks the movement has changed, and nobody could say which shot changed it.
:::

“Better than usual” is the key phrase: a mediocre shot encourages a beginner and disappoints a champion.

The analogy has two limits.

- The basket says exactly what is wanted. A reward written by us is often only a hint of it.
- A player learns from a few thousand shots. An agent consumes millions, and for this reason it almost always trains in a simulated world.

## The guided experiment {#esperimento}

A pole is balanced on a cart. At every step the agent pushes right or left, looking at position, velocity, angle and angular velocity. It receives one point for every step in which the pole stays up.

::: previsione Policy learned on four measurements
Four weights, one for each measurement, start from zero. Nobody explains the physics. After $400$ games, to which measurements will it have given more weight?
( ) To the position, because the cart may go off the track.
(x) To the angle and the angular velocity.
( ) To all in the same way.
( ) To the velocity of the cart.
>>> esito
The final weights are about $1.9$ for the position, $-0.5$ for the velocity, $4.2$ for the angle and $3.6$ for its velocity: push to the side the pole is falling, even before it has fallen. With those two weights alone the pole stays up for $413$ steps on average, against the $22$ of random pushes.
:::

::: laboratorio agenti
{"vista":"asta"}
---
Watch a game without training, then with $20$, $40$ and $80$ groups of five games. Does the curve always rise?
:::

The curve has marked dips: around group $40$ the agent plays worse than at $30$. It happens because every correction rests on five games, a tiny sample.

## The formalism {#formalismo}

**The policy as a function.** A network, or four weights, receives the state and gives a **probability** to every move: $\pi_\theta(a\mid s)$. Chance serves to try variants, and makes the result a smooth function of the weights.

::: legge Policy gradient
To make the mean takings $J(\theta)$ grow we follow

$$\nabla J(\theta)=\mathbb E\Big[\sum_t\nabla\ln\pi_\theta(a_t\mid s_t)\,(G_t-b)\Big],$$

where $G_t$ is how much was collected from step $t$ on and $b$ is the usual, that is a mean. Every move followed by above-average takings becomes more probable, in proportion.
:::

The rules of the world are missing from this formula: it is enough to play and add up. In the laboratory $b$ is the mean of all the $G_t$ of the group.

**Actor and critic.** Instead of a single mean we can use the estimate of the value $V(s_t)$, learned together with the policy. One network acts, the other says how much was expected. It is the form of most current methods, which add a brake: every correction may change the policy only a little.

**Playing against oneself.** In chess and in go the opponent can be a copy of the agent. The difficulty grows along with the skill, without end. In this way a program, starting from the rules alone, became in $2017$ stronger than any human being at the game of go.

::: lettura When people give the reward
{"w":428,"h":176,"items":[{"t":"rect","p":[16,44,92,48],"c":"accent","r":6,"vuoto":true,"w":2.4,"parte":"c"},{"t":"line","p":[28,58,88.72,58],"c":"accent","w":3,"parte":"c"},{"t":"line","p":[28,68,94.24000000000001,68],"c":"accent","w":3,"parte":"c"},{"t":"line","p":[28,78,68.48,78],"c":"accent","w":3,"parte":"c"},{"t":"text","p":[122,74],"s":"✓","size":18,"c":"accent","parte":"c"},{"t":"rect","p":[16,106,92,48],"c":"muted","r":6,"vuoto":true,"w":1.6,"parte":"c"},{"t":"line","p":[28,120,88.72,120],"c":"muted","w":3,"parte":"c"},{"t":"line","p":[28,130,94.24000000000001,130],"c":"muted","w":3,"parte":"c"},{"t":"line","p":[28,140,68.48,140],"c":"muted","w":3,"parte":"c"},{"t":"text","p":[122,136],"s":"","size":18,"c":"accent","parte":"c"},{"t":"arrow","p":[134,98,172,98],"c":"ax","w":2.4},{"t":"rect","p":[176,70,94,56],"c":"force2","r":6,"vuoto":true,"w":2.4,"parte":"r"},{"t":"text","p":[223,94],"s":"reward","size":15,"c":"force2","parte":"r"},{"t":"text","p":[223,113],"s":"model","size":15,"c":"force2","parte":"r"},{"t":"arrow","p":[272,86,316,86],"c":"force2","w":2.6,"parte":"r"},{"t":"arrow","p":[316,112,272,112],"c":"force","w":2.6,"parte":"p"},{"t":"rect","p":[320,70,92,56],"c":"force","r":6,"vuoto":true,"w":2.4,"parte":"p"},{"t":"text","p":[366,94],"s":"writing","size":15,"c":"force","parte":"p"},{"t":"text","p":[366,113],"s":"model","size":15,"c":"force","parte":"p"},{"t":"text","p":[16,28],"s":"a person chooses","size":14.5,"c":"accent","a":"start","parte":"c"},{"t":"text","p":[294,60],"s":"score","size":14.5,"c":"force2","parte":"r"},{"t":"text","p":[294,146],"s":"answer","size":14.5,"c":"force","parte":"p"}]}
---
Giving a mark to an answer is hard; saying which of two is better, much less so. From the comparisons a reward is learned, and with that reward the writing model is corrected.

$$\parte{c}{P(A\succ B)}=\frac1{1+e^{-(\parte{r}{R(A)}-\parte{r}{R(B)})}}$$

[c] the comparison : the probability that a person prefers $A$ to $B$
[r] the reward : a score for every answer, chosen so that the differences explain the preferences
[p] the writer : generates an answer, receives the score, and makes those with good scores more probable
:::

It is logistic regression applied to comparisons. With this step a model that continues texts becomes an assistant that answers.

::: approfondimento Rewards learned from human preferences
In $2017$ a group of researchers wanted to teach a simulated robot a backward somersault. Writing the formula of a successful somersault is almost impossible. So they showed a person pairs of short clips, asking which looked more like a somersault. About nine hundred answers were enough, less than an hour's work. The reward model learned from the comparisons, the agent from the reward model.
:::

**The reward taken literally.** A good agent finds everything the formula allows. In a boat racing game, rewarded with the points of the targets, an agent stopped racing: it went round in circles in a lagoon where the targets reappeared, catching fire and hitting everyone, with a higher average score than human players. A writing model, rewarded by approval, may learn to agree with the reader, to ramble, to look confident.

## The proofs {#dimostrazione}

**Where the logarithm comes from.** With a single move $J=\sum_a\pi_\theta(a)R(a)$. Differentiating, $\nabla J=\sum_a\nabla\pi_\theta(a)\,R(a)$, which cannot be computed from a sample of moves. With $\nabla\pi=\pi\,\nabla\ln\pi$ it becomes $\sum_a\pi_\theta(a)\,\nabla\ln\pi_\theta(a)\,R(a)$: a mean over the moves really made. $\square$

**The rules of the world cancel out.** The probability of a game is the product of the $\pi_\theta(a_t\mid s_t)$ and of the $P(s_{t+1}\mid s_t,a_t)$. In the logarithm they become sums, and the $P$, which are independent of $\theta$, vanish on differentiating. $\square$

**Removing the mean is free.** For every fixed $b$, $\mathbb E[\nabla\ln\pi\cdot b]=b\sum_a\nabla\pi_\theta(a)=b\,\nabla\sum_a\pi_\theta(a)=b\,\nabla1=0$. The mean gradient stays the same, and the noise may fall a great deal: if all the takings lie between $100$ and $102$, without $b$ every move would be pushed almost equally. $\square$

**A reward that is only a hint.** If the score is $R=q+e$, with quality $q$ and disturbance $e$ normal, independent and of the same variance, then $\mathbb E[q\mid R]=\tfrac R2$: of every point gained on the score, half is real. If the disturbance has a longer tail than the quality, the very high scores almost all come from the disturbance: pushing the score further stops improving the quality. $\square$

## Worked examples {#esempi}

::: esempio Policy gradient step
The agent pushes right with probability $p=\sigma(wx)$. In a state with $x=0.8$ and $w=0$ it pushed right, and the takings were above the mean by $1.5$. With step $0.1$, what does $w$ become? And the probability of right in that state?

**The derivative.** For the move “right” $\nabla\ln p=(1-p)x=0.5\cdot0.8=0.4$.

**The correction.** $w=0.1\cdot1.5\cdot0.4=0.06$, and $\sigma(0.048)\approx 0.512$.

**The reading.** A tiny step, as it should be: that good result might depend on another twenty moves.
:::

::: esempio Bradley-Terry model
The reward model gives $1.2$ to answer A and $0.2$ to B. With what probability does it predict that a person prefers A? If the person chooses B, how large is the loss?

**The prediction.** $\tfrac1{1+e^{-1}}\approx 0.731$.

**The loss.** $-\ln(0.269)\approx 1.31$, against $0.31$ if they had chosen A.

**The reading.** Only the differences count: adding $10$ to all the scores leaves the prediction unchanged.
:::

::: esempio Exploitation of an ill-defined reward
A race lasts at most $120$ seconds. Whoever reaches the finish collects $300$ points from targets and arrival. In a lagoon three targets worth $10$ reappear every $6$ seconds. What does an agent rewarded with the points learn?

**Racing.** $300$ points. **Circling.** $\tfrac{120}6\cdot30=600$ points.

**The reading.** The agent understood the reward perfectly. Whoever wrote the reward wanted something else, and found out by watching the clips: the score, on its own, said that everything was fine.
:::

```python A throw that adjusts itself
from random import Random

def train(remove_mean, seed, groups=200, step=0.02):
    r, mu, sigma = Random(seed), 0.0, 0.5
    history = []
    for _ in range(groups):
        throws = [r.gauss(mu, sigma) for _ in range(10)]
        rewards = [20 - (a - 3) ** 2 for a in throws]
        b = sum(rewards) / 10 if remove_mean else 0
        pushes = [(g - b) * (a - mu) / sigma ** 2 for a, g in zip(throws, rewards)]
        mu += step * sum(pushes) / 10
        history.append(mu)
    end = history[100:]
    m = sum(end) / 100
    return round(m, 2), round((sum((x - m) ** 2 for x in end) / 100) ** 0.5, 2)

for remove in (False, True):
    print(remove, *[train(remove, k) for k in range(4)])
>>> uscita
False (3.11, 0.45) (3.45, 0.78) (2.95, 0.69) (3.35, 0.6)
True (2.95, 0.04) (2.99, 0.02) (2.98, 0.02) (2.98, 0.03)
```

The best throw is at $3$. For every trial: the mean throw in the second half of the training, and how much it wobbles. Removing the mean leaves the same goal and quenches almost all the trembling.

## Common mistakes {#errori}

::: errore Score taken as the only indicator
A rising score says that the agent optimises what is measured. We must watch the games, try unusual situations, and ask those who will use the system whether the behaviour is the desired one.
:::

::: errore Representativeness of the preferences
The preferences come from some people, with a language, an age, a pay, and instructions written by a company. The reward model learns their tastes and their blind spots, and applies them to millions of users.
:::

::: errore Transfer from simulation to reality
A robot perfect in the simulator falls on a real floor, rougher and less flat. We train it by changing frictions, weights and delays at random, so that reality becomes one variant among many.
:::

## Exercises {#esercizi}

::: esercizio Discounted returns of an episode [base]
In a game of four steps the rewards are $1,0,2,1$. With $\gamma=0.5$ find $G_1,G_2,G_3,G_4$. Which move will be encouraged most if $b=1$?
>>> soluzione
**From the end.** $G_4=1$; $G_3=2+0.5=2.5$; $G_2=0+1.25=1.25$; $G_1=1+0.625=1.625$.
---
**The most encouraged** is the third, with $1.5$ above the usual. The fourth stays as it was.
:::

::: esercizio Scores from preference frequencies [base]
Out of $100$ comparisons answer A was preferred to B $80$ times. Which difference in score best explains these data? And if B beats C with the same share, what does the model predict for A against C?
>>> soluzione
**The difference.** $\ln\tfrac{0.8}{0.2}=\ln4\approx 1.386$.
---
**A against C.** The difference doubles, $\ln16$, and the probability is $\tfrac{16}{17}\approx 94\%$.
:::

::: esercizio Variance reduction with a baseline [medio]
Two moves, each with probability $\tfrac12$, always give $101$ and $99$. The policy is $p=\sigma(\theta)$ for the first, with $\theta=0$. Write the two possible values of the push $\nabla\ln\pi\cdot(G-b)$ with $b=0$ and with $b=100$. Compare mean and deviation.
>>> soluzione
**The derivatives.** $1-p=0.5$ for the first move, $-p=-0.5$ for the second.
---
**With $b=0$.** $50.5$ and $-49.5$: mean $0.5$, deviation $50$.
---
**With $b=100$.** $0.5$ and $0.5$: mean $0.5$, deviation $0$. Here a single trial is enough, where before it took thousands.
:::

::: esercizio Choice of the best of $16$ answers [medio]
A model writes $16$ answers and keeps the one with the highest score. The score is $R=q+e$, with $q$ and $e$ independent standard normals. The maximum of $16$ standard normals is $1.77$ on average. What is the average chosen score? And the true quality? And if the disturbance had deviation $3$?
>>> soluzione
**The score.** $R$ has deviation $\sqrt2$: $1.77\cdot1.414\approx 2.50$.
---
**The quality.** Half, $1.25$: the apparent improvement is twice the real one.
---
**With deviation $3$.** $R$ has variance $10$, the chosen score is $1.77\cdot3.162\approx 5.60$, and the quality $\tfrac1{10}$ of it, that is $0.56$.
:::

::: esercizio Optimal policy with a divergence penalty [avanzato]
To prevent the model from moving too far from how it was, we look for the $\pi$ that maximises $\sum_a\pi(a)R(a)-\beta\sum_a\pi(a)\ln\tfrac{\pi(a)}{\pi_0(a)}$. Find the solution. With two answers, $\pi_0=(0.9;0.1)$ and $R=(0;2)$, what is it for $\beta=1$? What happens for large $\beta$ and for small $\beta$?
>>> soluzione
**The condition.** With the constraint $\sum\pi=1$: $R(a)-\beta\ln\tfrac{\pi(a)}{\pi_0(a)}-\beta=\lambda$ for every $a$, so $\pi(a)\propto\pi_0(a)\,e^{R(a)/\beta}$.
---
**The numbers.** $0.9$ and $0.1\cdot e^2\approx 0.739$: probabilities $55\%$ and $45\%$.
---
**The limits.** With large $\beta$ the model stays $\pi_0$. With small $\beta$ it always gives the answer with the highest score, and exploits every defect of the score.
:::

## Did you get it? {#domande}

::: domanda Function of a probabilistic policy
Why does the policy give probabilities instead of a single move?
(x) To try variants, and to be able to correct the weights a little at a time. | With clear-cut moves a small change in the weights often leaves everything the same.
( ) Because the world is uncertain. | Even in a certain world we need variants to compare.
( ) To save memory. | The memory is almost the same.
:::

::: domanda Exploitable reward of a robot
A robot vacuum cleaner is rewarded for every gram of dust collected. What may it learn, if nothing prevents it?
( ) To stop when the house is clean. | Stopping yields zero: a reward for the clean floor is needed.
(x) To empty its bag and collect the same dust again. | The reward counts the grams collected; the clean house stays in the head of whoever wrote it.
( ) To clean the corners better, and no more. | With that reward there is something better.
:::

::: domanda Divergence between score and quality
The reward model gives higher and higher scores to an assistant, and readers find it worse than before. What happened?
( ) The readers have changed their tastes. | Possible, and there is a simpler explanation.
( ) The assistant has stopped learning. | It has learned very well to raise the score.
(x) The assistant exploits the defects of the reward model. | New comparisons on its present answers are needed, and a stronger brake.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- The policy can be improved directly: the moves followed by better takings than usual become more probable.
- Removing the mean leaves the gradient unchanged and greatly reduces the noise.
- Where the reward is hard to write it is learned from comparisons made by people.
- A reward is always a hint of what is wanted: whoever optimises the hint too much loses the thing.
:::

**Before this lesson**: [Q-learning and SARSA](unit:apprendimento-per-rinforzo-3); [Generative language models](unit:transformer-4).

**After this lesson**: [Variable importance and explanations](unit:spiegabilita-e-limiti-1).

**Further reading**: R. Williams, “Simple Statistical Gradient-Following Algorithms for Connectionist Reinforcement Learning”, 1992; D. Silver and others, “Mastering the game of Go without human knowledge”, 2017; P. Christiano and others, “Deep Reinforcement Learning from Human Preferences”, 2017.

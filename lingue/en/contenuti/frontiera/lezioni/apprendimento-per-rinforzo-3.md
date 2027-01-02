---
unit: apprendimento-per-rinforzo-3
titolo: Q-learning and SARSA
sottotitolo: Learning the right moves without knowing the rules
volume: Cogitastra, galaxy of data and AI
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Learning without a model of the environment
In the previous lesson the robot knew the map, the probability of slipping, the rewards. Now it knows nothing at all. It presses a key and sees what happens. Can it arrive at the same arrows, just by walking? And while it learns, how much do its errors cost?
:::

It is the normal situation of whoever learns to walk, to ride a bicycle, to deal with a customer. The rules of the world exist, and nobody hands them over in writing.

## The idea in words {#idea}

::: idea The arrival time corrected along the way
You leave work and think: “I will be home in thirty minutes”. You reach the motorway after ten minutes, find it full, and think: “from here it takes another thirty-five”. You do not need to get home to know that the first forecast was wrong: the ten minutes elapsed plus the **new** forecast are enough. Tomorrow, on leaving, you will say something closer to forty-five.
:::

Every step corrects the estimate of the place left using that of the place reached. It is the Bellman equation, with one lived outcome in place of the mean over all outcomes.

The analogy has two limits.

- Your second forecast is already good, because you know the road. At the beginning the agent corrects random guesses with other random guesses, and only the news from the finish brings order.
- You only observe the traffic. The agent also chooses the road, and must try new ones.

## The guided experiment {#esperimento}

An agent must go from one corner to the other. Between the two there is a cliff: whoever falls loses $100$ points and starts again from the beginning. Every step costs $1$, and one move in ten is random.

::: previsione Q-learning and SARSA near a hazard
Two agents use almost identical rules. The first corrects its estimates by thinking of the **best** move of the place reached, the second of the one it **will really make**, chance included. Who collects more while learning?
( ) The first, which aims at the best.
(x) The second, which takes its own false steps into account.
( ) Equal: the two rules learn the same road.
>>> esito
The first learns the shortest road, $13$ steps along the edge, and now and then a random move sends it over: about $-47$ per game, on average. The second learns to keep clear, $17$ steps, and loses about $22$.
:::

::: laboratorio agenti
{"vista":"tentativi","scelte":[{"nome":"the best move","regola":"migliore","partite":100},{"nome":"the move made","regola":"fatta","partite":100}]}
---
Compare the two roads after $500$ games. Then bring the random moves to zero: what changes in the roads, and in the takings?
:::

Without random moves the two agents learn the same short road. The difference comes from how they treat their own unpredictability.

## The formalism {#formalismo}

**What is learned.** Without written rules the value of a state is not enough to choose, because we do not know where each move leads. So we keep a number for every pair: $Q(s,a)$, how much we expect by doing $a$ in $s$ and playing well afterwards. To choose it is enough to look at the row of $s$ and take the maximum.

::: legge Update rule
After doing $a$ in $s$, receiving $r$ and reaching $s'$,

$$Q(s,a)\leftarrow Q(s,a)+\alpha\,\big(\underbrace{r+\gamma\max_{a'}Q(s',a')}_{\text{what was found}}-Q(s,a)\big).$$

The bracket is the surprise. If it is zero on average, the estimate is right.
:::

This rule is called **Q-learning**. The other, called **SARSA** from the initials of state, action, reward, state, action, uses the move that will really be made:

$$Q(s,a)\leftarrow Q(s,a)+\alpha\,\big(r+\gamma\,Q(s',a')-Q(s,a)\big).$$

::: lettura Two roads to the same goal
{"w":424,"h":196,"items":[{"t":"rect","p":[20,36,30,30],"c":"muted","r":3,"vuoto":true,"w":1.2},{"t":"rect","p":[52,36,30,30],"c":"muted","r":3,"vuoto":true,"w":1.2},{"t":"rect","p":[84,36,30,30],"c":"muted","r":3,"vuoto":true,"w":1.2},{"t":"rect","p":[116,36,30,30],"c":"muted","r":3,"vuoto":true,"w":1.2},{"t":"rect","p":[148,36,30,30],"c":"muted","r":3,"vuoto":true,"w":1.2},{"t":"rect","p":[180,36,30,30],"c":"muted","r":3,"vuoto":true,"w":1.2},{"t":"rect","p":[212,36,30,30],"c":"muted","r":3,"vuoto":true,"w":1.2},{"t":"rect","p":[244,36,30,30],"c":"muted","r":3,"vuoto":true,"w":1.2},{"t":"rect","p":[276,36,30,30],"c":"muted","r":3,"vuoto":true,"w":1.2},{"t":"rect","p":[308,36,30,30],"c":"muted","r":3,"vuoto":true,"w":1.2},{"t":"rect","p":[340,36,30,30],"c":"muted","r":3,"vuoto":true,"w":1.2},{"t":"rect","p":[372,36,30,30],"c":"muted","r":3,"vuoto":true,"w":1.2},{"t":"rect","p":[20,68,30,30],"c":"muted","r":3,"vuoto":true,"w":1.2},{"t":"rect","p":[52,68,30,30],"c":"muted","r":3,"vuoto":true,"w":1.2},{"t":"rect","p":[84,68,30,30],"c":"muted","r":3,"vuoto":true,"w":1.2},{"t":"rect","p":[116,68,30,30],"c":"muted","r":3,"vuoto":true,"w":1.2},{"t":"rect","p":[148,68,30,30],"c":"muted","r":3,"vuoto":true,"w":1.2},{"t":"rect","p":[180,68,30,30],"c":"muted","r":3,"vuoto":true,"w":1.2},{"t":"rect","p":[212,68,30,30],"c":"muted","r":3,"vuoto":true,"w":1.2},{"t":"rect","p":[244,68,30,30],"c":"muted","r":3,"vuoto":true,"w":1.2},{"t":"rect","p":[276,68,30,30],"c":"muted","r":3,"vuoto":true,"w":1.2},{"t":"rect","p":[308,68,30,30],"c":"muted","r":3,"vuoto":true,"w":1.2},{"t":"rect","p":[340,68,30,30],"c":"muted","r":3,"vuoto":true,"w":1.2},{"t":"rect","p":[372,68,30,30],"c":"muted","r":3,"vuoto":true,"w":1.2},{"t":"rect","p":[20,100,30,30],"c":"muted","r":3,"vuoto":true,"w":1.2},{"t":"rect","p":[52,100,30,30],"c":"muted","r":3,"vuoto":true,"w":1.2},{"t":"rect","p":[84,100,30,30],"c":"muted","r":3,"vuoto":true,"w":1.2},{"t":"rect","p":[116,100,30,30],"c":"muted","r":3,"vuoto":true,"w":1.2},{"t":"rect","p":[148,100,30,30],"c":"muted","r":3,"vuoto":true,"w":1.2},{"t":"rect","p":[180,100,30,30],"c":"muted","r":3,"vuoto":true,"w":1.2},{"t":"rect","p":[212,100,30,30],"c":"muted","r":3,"vuoto":true,"w":1.2},{"t":"rect","p":[244,100,30,30],"c":"muted","r":3,"vuoto":true,"w":1.2},{"t":"rect","p":[276,100,30,30],"c":"muted","r":3,"vuoto":true,"w":1.2},{"t":"rect","p":[308,100,30,30],"c":"muted","r":3,"vuoto":true,"w":1.2},{"t":"rect","p":[340,100,30,30],"c":"muted","r":3,"vuoto":true,"w":1.2},{"t":"rect","p":[372,100,30,30],"c":"muted","r":3,"vuoto":true,"w":1.2},{"t":"rect","p":[20,132,30,30],"c":"muted","r":3,"vuoto":true,"w":1.2},{"t":"rect","p":[52,132,30,30],"c":"force2","r":3,"vuoto":false,"w":1.2},{"t":"rect","p":[84,132,30,30],"c":"force2","r":3,"vuoto":false,"w":1.2},{"t":"rect","p":[116,132,30,30],"c":"force2","r":3,"vuoto":false,"w":1.2},{"t":"rect","p":[148,132,30,30],"c":"force2","r":3,"vuoto":false,"w":1.2},{"t":"rect","p":[180,132,30,30],"c":"force2","r":3,"vuoto":false,"w":1.2},{"t":"rect","p":[212,132,30,30],"c":"force2","r":3,"vuoto":false,"w":1.2},{"t":"rect","p":[244,132,30,30],"c":"force2","r":3,"vuoto":false,"w":1.2},{"t":"rect","p":[276,132,30,30],"c":"force2","r":3,"vuoto":false,"w":1.2},{"t":"rect","p":[308,132,30,30],"c":"force2","r":3,"vuoto":false,"w":1.2},{"t":"rect","p":[340,132,30,30],"c":"force2","r":3,"vuoto":false,"w":1.2},{"t":"rect","p":[372,132,30,30],"c":"muted","r":3,"vuoto":true,"w":1.2},{"t":"poly","pts":[[31.0,147.0],[31.0,51.0],[383.0,51.0],[383.0,147.0]],"c":"force3","w":3.4,"parte":"f"},{"t":"arrow","p":[383.0,51.0,383.0,153.0],"c":"force3","w":3.4,"parte":"f"},{"t":"poly","pts":[[39.0,147.0],[39.0,115.0],[391.0,115.0],[391.0,147.0]],"c":"accent","w":3.4,"parte":"m"},{"t":"arrow","p":[391.0,115.0,391.0,153.0],"c":"accent","w":3.4,"parte":"m"},{"t":"text","p":[60,24],"s":"keeping clear: 17 steps","size":15,"c":"force3","a":"start","parte":"f"},{"t":"text","p":[236,24],"s":"along the edge: 13 steps","size":15,"c":"accent","a":"start","parte":"m"},{"t":"text","p":[212,184],"s":"cliff: −100 and back to the start","size":15,"c":"force2"}]}
---
The same map, the same rewards, two ideas of what “well” means.
[m] along the edge : the best road for someone who from tomorrow will stop making random moves
[f] keeping clear : a good road for someone who will go on erring one time in ten
:::

**Learning by watching others.** Q-learning estimates the best policy whatever policy is followed: it can learn from other people's games, or from old records. SARSA evaluates the policy it is using, exploration included.

**From table to network.** With millions of states the table is replaced by a network that receives $s$ and gives one number per move. It is trained to reduce the square of the surprise. Two precautions are needed:

- **replaying**: experiences are kept and drawn at random, because consecutive ones are too similar;
- **a still target**: the term $\max Q(s',a')$ is computed with a copy of the network updated rarely, otherwise we chase a goal that runs away at every step.

::: approfondimento Deep networks and Atari games
In $2015$ a network with these precautions learned $49$ games for an old console, receiving only the dots of the screen and the score. In more than half it exceeded three quarters of a professional player's result. In one, where the first reward requires climbing down ladders, jumping and taking a key, it stayed at zero: random moves never get as far as the first reward, and without rewards there is no surprise to learn from.
:::

## The proofs {#dimostrazione}

**Where the correction stops.** If $Q$ on average stays still, then $\mathbb E\big[r+\gamma\max_{a'}Q(s',a')\big]=Q(s,a)$ for every pair: it is the Bellman equation written for pairs, which with $\gamma<1$ has a single solution. With SARSA the mean is over the move that will be made, and the solution is the value of the policy followed. $\square$

**When it gets there.** It can be proved that the table converges if every pair is tried infinitely often and the steps $\alpha_n$ fall so that $\sum\alpha_n=\infty$ and $\sum\alpha_n^2<\infty$. The first condition lets us arrive anywhere from any start, the second quenches the noise. The steps $\tfrac1n$, that is the means, satisfy both. With fixed $\alpha$ we keep trembling near the solution. $\square$

**The maximum of noisy estimates is too high.** If $\hat Q_1,\dots,\hat Q_K$ are estimates right on average, then $\mathbb E[\max_k\hat Q_k]\ge\max_k\mathbb E[\hat Q_k]$, because the maximum always exceeds each. With four equally useless moves and estimates with deviation $1$ the maximum is on average about $1.03$: the agent believes it has found something. The remedy is two tables: one chooses the move, the other evaluates it. $\square$

## Worked examples {#esempi}

::: esempio Q-learning and SARSA updates
$Q(s,a)=-4$. The agent does $a$, pays $1$, arrives in $s'$ where the estimates are $-3$, $-2$, $-5$, $-6$. With $\alpha=0.5$ and $\gamma=1$, what is the new estimate according to the two rules, if the next move is the third?

**Q-learning.** Found $-1-2=-3$, surprise $+1$, estimate $-3.5$.

**SARSA.** Found $-1-5=-6$, surprise $-2$, estimate $-5$.

**The reading.** The same step is good news for one rule and bad news for the other, which also counts the wrong move just chosen.
:::

::: esempio Expected risk along the short path
Along the edge there are $10$ squares from which a false step leads down. With one random move in ten, among four possible ones, how likely is it to fall at least once in a crossing?

**At every square.** $\tfrac{0.1}4=0.025$.

**Over ten.** $1-0.975^{10}\approx 22\%$.

**The reading.** Solving the equations, the short road yields $-51.8$ per game and the wide one $-22.3$. Without random moves the two numbers become $-13$ and $-17$, and the order is reversed.
:::

::: esempio Propagation of a reward
Four states in a row lead to a reward of $1$. All the estimates start from zero, $\alpha=0.5$, $\gamma=1$. After how many games does the first estimate stop being zero? How much is it then?

**Game 1.** Only the last changes: $0.5$.

**Game 2.** The third becomes $0.25$, the last $0.75$. **Game 3.** The second $0.125$. **Game 4.** The first $0.0625$.

**The reading.** With distant rewards we learn slowly: every game carries the news back one step. Reviewing the experiences backwards, or correcting several steps together, shortens the wait.
:::

```python Two rules on the edge
from random import Random

moves = [(-1, 0), (0, 1), (1, 0), (0, -1)]
start, goal = (3, 0), (3, 11)

def step(s, a):
    y = min(max(s[0] + moves[a][0], 0), 3)
    x = min(max(s[1] + moves[a][1], 0), 11)
    if y == 3 and 0 < x < 11:
        return start, -100
    return (y, x), -1

def learn(best, seed, games=500, alfa=0.2, eps=0.1):
    r = Random(seed)
    Q = {(y, x): [0.0] * 4 for y in range(4) for x in range(12)}

    def choose(s):
        if r.random() < eps:
            return r.randrange(4)
        return max(range(4), key=lambda a: (Q[s][a], r.random()))

    takings = []
    for _ in range(games):
        s, total = start, 0
        a = choose(s)
        while s != goal:
            t, reward = step(s, a)
            b = choose(t)
            future = max(Q[t]) if best else Q[t][b]
            Q[s][a] += alfa * (reward + future - Q[s][a])
            s, a, total = t, b, total + reward
        takings.append(total)
    s, road = start, 0
    while s != goal and road < 99:
        s, road = step(s, Q[s].index(max(Q[s])))[0], road + 1
    return road, sum(takings[-200:]) / 200

for name, rule in (("Q-learning", True), ("SARSA", False)):
    print(name, [learn(rule, k) for k in (1, 3, 4)])
>>> uscita
Q-learning [(13, -39.115), (13, -48.17), (13, -49.18)]
SARSA [(17, -23.26), (17, -24.36), (15, -20.785)]
```

For every rule, three trials: steps of the road learned and mean takings of the last $200$ games.

## Common mistakes {#errori}

::: errore Exploration never reduced
Random moves are needed at the beginning. Whoever keeps them fixed goes on falling even after having understood everything. Usually the dose falls over time, and in real use it is set to zero.
:::

::: errore Direct learning in a dangerous environment
In the program we may fall a thousand times. A robotic arm, a therapy, a car cannot. We learn in a simulator, with a limit on the moves allowed, and pass to the real world with caution, because the simulator is always a little different.
:::

::: errore Wrong attribution of a delayed reward
The agent credits the move with what comes after. If the reward depends on something hidden, missing from the state, it learns superstitions: a useless gesture that by chance preceded two victories.
:::

## Exercises {#esercizi}

::: esercizio Update of a table entry [base]
With $\alpha=0.1$ and $\gamma=0.9$, $Q(s,a)=2$. The agent receives $r=1$ and arrives in $s'$ where the estimates are $3$ and $5$. What is the new $Q(s,a)$ with Q-learning? And with SARSA, if the next move is the first? And if $s'$ is final?
>>> soluzione
**Q-learning.** $2+0.1(1+4.5-2)=2.35$.
---
**SARSA.** $2+0.1(1+2.7-2)=2.17$. **Final state.** $2+0.1(1-2)=1.9$.
:::

::: esercizio Temporal differences on a journey [base]
The estimate for the trip from home to work is $30$ minutes. Today on the motorway, after $10$ minutes, the estimate of the remaining time is $35$. With $\alpha=0.4$ and $\gamma=1$, what does the first estimate become? If the same happened every day, what would it tend to?
>>> soluzione
**The correction.** $30+0.4(10+35-30)=36$.
---
**In the long run** $45$: every day the distance shrinks by $40\%$.
:::

::: esercizio Exploration threshold between two paths [medio]
Let us simplify: the short road costs $13$, plus $100$ for every expected fall; the wide one $17$ without falls. With $10$ squares at risk and probability $\tfrac\varepsilon4$ of falling in each, for which $\varepsilon$ does the short one pay? Why is the true account even more severe?
>>> soluzione
**The expected falls.** About $10\cdot\tfrac\varepsilon4=2.5\,\varepsilon$, which cost $250\,\varepsilon$.
---
**The comparison.** $13+250\varepsilon<17$ gives $\varepsilon<0.016$: fewer than two random moves in a hundred.
---
**More severe**, because after every fall we start again from the beginning and take the risk again.
:::

::: esercizio Number of states of a video game [medio]
An old console shows $84\times84$ dots with $4$ greys and we look at $4$ screens together, with $18$ possible moves. How many rows would the table have, as a power of ten? Why can a network manage with a million weights?
>>> soluzione
**The rows.** $4^{84\cdot84\cdot4}=4^{28\,224}$, and $28\,224\cdot\log_{10}4\approx 16\,993$: a number with almost seventeen thousand digits.
---
**The network** recognises balls, edges, enemies, without remembering the screens one by one. Screens never seen thus receive estimates close to those of screens that resemble them.
:::

::: esercizio Maximisation bias [avanzato]
In a state there are two moves, both of true value $0$. The estimates are independent and are $+1$ or $-1$ with probability $\tfrac12$. What is the mean of the maximum? With two independent pairs of estimates, one to choose and one to evaluate, what changes? And with $K$ moves what does the maximum tend to?
>>> soluzione
**The maximum** is $-1$ only if both are: $\tfrac34\cdot1-\tfrac14\cdot1=0.5$.
---
**Two pairs.** The first points to a move. The second is unaware of that choice and evaluates it on average $0$, the right value.
---
**With $K$ moves.** $1-2\cdot2^{-K}$, which tends to $1$: the more moves are compared, the more the illusion grows. It is the same effect as multiple comparisons in statistics.
:::

## Did you get it? {#domande}

::: domanda Advantage of action values
What does $Q(s,a)$ allow that $V(s)$ alone does not?
( ) Counting distant rewards too. | Both count them.
(x) Choosing the move without knowing where it leads. | With $V$ we need to know the arrival probabilities of every move.
( ) Taking less memory. | It takes more: one number for every pair.
:::

::: domanda Learning from recorded data
You have the recorded games of a mediocre player, and want to obtain the best policy from them. Which rule is suitable?
( ) Neither: one must play in person. | Playing helps to try missing moves, and other people's games already teach a lot.
( ) SARSA. | It would estimate how much it is worth to play like that player.
(x) Q-learning, provided the log also contains the good moves. | It evaluates the best move of every place, whoever played.
:::

::: domanda Difference between learned policy and behaviour
An agent with Q-learning has learned the shortest road, and its takings during learning stay low. What happens if the random moves are set to zero?
( ) They stay low: the road is wrong. | The road is the best for someone who does not err.
( ) It must start learning again. | The table stays the same, and only the way of using it changes.
(x) They rise at once to $-13$. | The losses came from the false steps along the edge.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- Without knowing the rules we correct the estimates with what every step turns up.
- We estimate the value of pairs of state and move: choosing becomes looking at a row.
- Q-learning aims at the best policy, SARSA evaluates the one followed, errors included.
- With many states the table becomes a network, and the maximum of noisy estimates makes us too optimistic.
:::

**Before this lesson**: [The value function and Bellman's equation](unit:apprendimento-per-rinforzo-2).

**After this lesson**: [Policy gradient and learned rewards](unit:apprendimento-per-rinforzo-4).

**Further reading**: R. Sutton, A. Barto, *Reinforcement Learning: An Introduction*, chapter 6; C. Watkins, P. Dayan, “Q-learning”, 1992; V. Mnih and others, “Human-level control through deep reinforcement learning”, 2015.

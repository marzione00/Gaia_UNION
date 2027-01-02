---
unit: apprendimento-per-rinforzo-1
titolo: Exploration and exploitation
sottotitolo: Trying, winning, losing, and deciding when to stop trying
volume: Cogitastra, galaxy of data and AI
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Exploration of unknown alternatives
In a new city you ate well at the first restaurant. Tomorrow do you go back there, or try another? If you always go back, you may miss the best in the city, which is round the corner. If you always try, when will you finally eat well? You have a hundred evenings ahead.
:::

Nobody gives you the right answer, as a label would. You receive only a **consequence**, and only for the choice you made: of all the others you know nothing. It is a way of learning different from those seen so far, and it resembles that of animals.

## The idea in words {#idea}

::: idea The levers in the dark room
In a room there are three levers. Each, when you pull it, gives a coin with a probability of its own, written on the back where nobody can read it. You have a limited number of pulls. Every pull does two things at once: it **pays** you, perhaps, and it **teaches** you something about that lever. The two things pull in opposite directions. The lever that pays most, as far as you know, teaches little; the one that teaches most is often the one you know little about.
:::

**Exploiting** what is known, or **exploring**: every agent that learns from consequences must dose the two.

The analogy has two limits.

- The levers stay the same over time. A restaurant changes its cook, and then ceasing to explore is an error for ever.
- Pulling a lever leaves the room as it was. In life a choice changes the possibilities that follow: it is the subject of the next lesson.

## The guided experiment {#esperimento}

::: previsione Greedy strategy on three arms
Three levers pay with probability $0.3$, $0.5$ and $0.6$. A person tries each once, and then always pulls the one with the highest mean so far. In how many games out of a hundred, after $500$ pulls, are they still pulling a worse lever?
( ) Hardly any: with $500$ pulls the means are precise.
( ) About ten.
(x) About forty.
( ) All of them.
>>> esito
Out of a thousand games, $40\%$. If the best lever starts badly, its mean stays low and nobody pulls it any more: the datum that would prove it wrong will never arrive. The precise means are only those of the levers pulled.
:::

::: laboratorio agenti
{"vista":"leve","strategia":"mano","leve":[0.35,0.6,0.5,0.2]}
---
Play yourself with four new levers. After forty pulls choose the best, then uncover the true probabilities. How many prizes did you lose to learn?
:::

::: laboratorio agenti
{"vista":"leve","scelte":[{"nome":"at random now and then","strategia":"epsilon","giro":0},{"nome":"always the best so far","strategia":"avida","giro":0},{"nome":"whoever may surprise","strategia":"ottimista","giro":0},{"nome":"drawn from the beliefs","strategia":"credenza","giro":0}]}
---
Compare four strategies on the same levers. Look above all at the shape of the curves: which keep rising straight, and which bend?
:::

After $500$ pulls, on average, the first strategy has lost $18.7$ prizes, the second $38.7$, the third $29.4$, the last $13.8$.

## The formalism {#formalismo}

::: lettura Agent and environment
{"w":424,"h":216,"items":[{"t":"rect","p":[40,72,116,52],"c":"force","r":6,"vuoto":true,"w":2.6},{"t":"text","p":[98,104],"s":"agent","size":17,"c":"force"},{"t":"rect","p":[268,72,116,52],"c":"force3","r":6,"vuoto":true,"w":2.6},{"t":"text","p":[326,104],"s":"environment","size":16,"c":"force3"},{"t":"poly","pts":[[98,71],[98,40],[326,40]],"c":"force2","w":2.6,"parte":"a"},{"t":"arrow","p":[326,40,326,70],"c":"force2","w":2.6,"parte":"a"},{"t":"text","p":[212,30],"s":"action a","size":15.5,"c":"force2","parte":"a"},{"t":"poly","pts":[[300,125],[300,156],[118,156]],"c":"accent","w":2.8,"parte":"r"},{"t":"arrow","p":[118,156,118,126],"c":"accent","w":2.8,"parte":"r"},{"t":"text","p":[209,148],"s":"reward r","size":15.5,"c":"accent","parte":"r"},{"t":"poly","pts":[[352,125],[352,188],[70,188]],"c":"ax","w":2.2,"parte":"s"},{"t":"arrow","p":[70,188,70,126],"c":"ax","w":2.2,"parte":"s"},{"t":"text","p":[209,206],"s":"new state s′","size":15.5,"c":"ax","parte":"s"}]}
---
At every step the agent makes a move and the environment answers. The goal is the sum of the rewards over time.

$$\parte{s}{s_t}\;\to\;\parte{a}{a_t}\;\to\;\parte{r}{r_t},\;\parte{s}{s_{t+1}}$$

[a] action : the only thing the agent decides
[r] reward : a number, possibly negative; it says how well it went, and is silent about what should have been done
[s] state : what the agent sees of the environment; with the levers it is always the same
:::

**The means, one pull at a time.** If $Q_n$ is the mean of the first $n$ rewards of a lever, the next reward corrects it like this:

$$Q_{n+1}=Q_n+\frac1{n+1}\,\big(r_{n+1}-Q_n\big).$$

New estimate equals old estimate plus a step times the **surprise**. It is the form of almost every rule in this field.

**Regret** measures how much has been lost, in expectation, compared with someone who had known from the start the best lever, of value $\mu^*$:

$$R_T=\sum_{t=1}^T\big(\mu^*-\mu_{a_t}\big).$$

**Four strategies.**

- **Always the best so far.** Simple, and it may get stuck for ever.
- **At random now and then.** With probability $\varepsilon$ we choose by lot, otherwise the best so far.
- **Whoever may surprise.** We choose the lever with the highest **plausible** value: mean plus a margin that shrinks with the pulls, $Q_a+\sqrt{\tfrac{2\ln t}{n_a}}$.
- **Drawn from the beliefs.** For each lever we keep a distribution of the possible values, with Bayes' rule. We draw a value from each and pull the lever that drew the highest.

::: legge Growth of regret
With a fixed share of random moves regret grows in proportion to time. The two strategies that look at uncertainty have a regret that grows like $\ln T$, and no always reliable strategy can do much better than that.
:::

Over the first few hundred pulls the constants count more than the form: here the margin strategy loses more than the random one. Its advantage comes with time.

::: approfondimento Thompson sampling and clinical trials
The last strategy is the oldest: William Thompson proposed it in $1933$ thinking of patients. In a trial with two treatments usually half the patients are assigned to each until the end. If halfway through one treatment seems better, continuing to give the other to half the patients has a human cost. By drawing from the beliefs, more and more patients receive the treatment that is proving better. The method remained almost ignored for seventy years. Today it is used in adaptive clinical trials, and much more in the choice of the headlines and images that sites display.
:::

## The proofs {#dimostrazione}

**The corrected mean.** $Q_{n+1}=\tfrac{nQ_n+r_{n+1}}{n+1}=\tfrac{(n+1)Q_n+r_{n+1}-Q_n}{n+1}$, which is the formula. It is enough to remember two numbers per lever. $\square$

**At random one time in ten.** With $K$ levers, even when the best is by now known, at every pull we lose on average $\varepsilon\cdot\tfrac1K\sum_a(\mu^*-\mu_a)$. It is a fixed quantity: regret grows at least like $T$ times that number. $\square$

**Getting stuck.** With two levers, of values $\mu_1>\mu_2>0$, the best-so-far strategy tries each once. With probability $(1-\mu_1)\mu_2$ the first gives zero and the second a reward. From there the mean of the first is $0$, that of the second stays positive for ever, and the first is abandoned. A fixed probability of losing $\mu_1-\mu_2$ at every pull gives a regret proportional to $T$. $\square$

**Where the margin comes from.** For rewards between $0$ and $1$ Hoeffding's inequality says that the mean of $n$ pulls lies below the true value by more than $u$ with probability at most $e^{-2nu^2}$. With $u=\sqrt{\tfrac{2\ln t}n}$ we get $e^{-4\ln t}=t^{-4}$. So the true value exceeds the plausible limit only in very rare cases. If we pull a worse lever it is because its margin is still wide, and to narrow it below the difference $\Delta$ it takes only $\tfrac{8\ln t}{\Delta^2}$ pulls. $\square$

## Worked examples {#esempi}

::: esempio Incremental update of the mean
A lever has given $0.40$ on average in $9$ pulls. The tenth gives $1$. What is the new mean? And if we used a fixed step of $0.1$, after a million pulls?

**The mean.** $0.40+\tfrac1{10}(1-0.40)=0.46$.

**The fixed step** gives the same $0.46$ even after a million pulls: it forgets the distant past, and follows levers that change.

**The reading.** If the world stands still the mean pays off, if it moves it pays to forget.
:::

::: esempio Upper confidence bound
After $100$ pulls lever A has mean $0.60$ in $80$ pulls, lever B $0.45$ in $20$. Which is pulled with the margin $\sqrt{\tfrac{2\ln t}{n}}$?

**The margins.** $2\ln100=9.21$. For A $\sqrt{\tfrac{9.21}{80}}\approx 0.34$, for B $\sqrt{\tfrac{9.21}{20}}\approx 0.68$.

**The plausible limits.** $0.94$ and $1.13$: B is pulled.

**The reading.** B has the lower mean and is chosen because little is known about it. If it disappoints again, the margin narrows and it will no longer be chosen so often.
:::

::: esempio Cost of random exploration
With levers $0.3$, $0.5$, $0.6$ and $\varepsilon=0.1$, how much is lost at every pull even after having understood everything? And in $10\,000$ pulls?

**The mean loss of a random move.** $\tfrac{0.3+0.1+0}3\approx 0.133$.

**Per pull.** $0.1\cdot0.133=0.0133$; in ten thousand pulls $133$ prizes.

**The reading.** A dose that falls over time costs much less: we explore when young.
:::

```python Three strategies, a thousand pulls
from math import log, sqrt
from random import Random

levers = [0.3, 0.5, 0.6]

def play(choose, seed, T=1000):
    r = Random(seed)
    n, s, lost = [0] * 3, [0] * 3, 0
    for t in range(1, T + 1):
        a = choose(n, s, t, r)
        n[a] += 1
        s[a] += r.random() < levers[a]
        lost += max(levers) - levers[a]
    return lost

def best(v, r):
    return max(range(3), key=lambda a: (v[a], r.random()))

def greedy(n, s, t, r):
    return best([s[a] / n[a] if n[a] else 9 for a in range(3)], r)

def random_now(n, s, t, r):
    return r.randrange(3) if r.random() < 0.1 else greedy(n, s, t, r)

def beliefs(n, s, t, r):
    return best([r.betavariate(1 + s[a], 1 + n[a] - s[a]) for a in range(3)], r)

for f in (greedy, random_now, beliefs):
    v = sorted(play(f, k) for k in range(200))
    print(f"{f.__name__:10} {sum(v) / 200:6.1f} {v[100]:6.1f} {v[190]:6.1f}")
>>> uscita
greedy       57.7    1.5  299.5
random_now   26.9   16.8   99.8
beliefs      18.0   14.9   40.0
```

For every strategy: mean regret, median, and the one exceeded one time in twenty. The first has a good median and a terrible tail: often it does very well, and when it gets stuck it loses a hundred prizes or more.

## Common mistakes {#errori}

::: errore Assessment of a choice from a single outcome
Pulling the best lever may give zero, and pulling the worst a prize. With uncertain rewards a good decision may turn out badly: we judge the strategy over many games.
:::

::: errore Estimates based on few trials
A mean of $0.2$ over five pulls says very little. Comparing it with a mean of $0.5$ over five hundred, as if they were worth the same, is how we get stuck.
:::

::: errore Experimentation without consent
Choosing which headline to show is harmless. Choosing which price, which news or which treatment to give a person to see what happens is an experiment on them: rules, consent, and a limit to what can be tried are needed.
:::

## Exercises {#esercizi}

::: esercizio Means and greedy choice [base]
In ten pulls you got: lever A, rewards $1,0,1$; lever B, rewards $0,0,1,1,0$; lever C, rewards $1,1$. What are the means? Which does the best-so-far strategy choose? If the true values are $0.4$, $0.7$, $0.5$, how much regret have you accumulated?
>>> soluzione
**The means.** $\tfrac23$, $\tfrac25$, $1$. C is chosen.
---
**The regret.** $3\cdot0.3+5\cdot0+2\cdot0.2=1.3$: the prizes obtained do not matter, the levers chosen do.
:::

::: esercizio Probability of choosing each arm [base]
With four levers and $\varepsilon=0.2$, with what probability is the lever that seems best pulled? And each of the others?
>>> soluzione
**The best.** $0.8+\tfrac{0.2}4=0.85$. **The others.** $0.05$ each.
---
**Check.** $0.85+3\cdot0.05=1$.
:::

::: esercizio Value of an exploratory trial [medio]
You know a safe lever that pays $0.6$. A second one, never tried, is worth $0.9$ with probability $0.3$ and $0.2$ with probability $0.7$; a single pull is enough to know which. With $N$ pulls available, from which $N$ does it pay to try it?
>>> soluzione
**Without trying.** $0.6N$.
---
**Trying.** The first pull is worth $0.3\cdot0.9+0.7\cdot0.2=0.41$. Then we choose: $(N-1)(0.3\cdot0.9+0.7\cdot0.6)=0.69(N-1)$.
---
**The comparison.** $0.41+0.69(N-1)>0.6N$ gives $0.09N>0.28$, that is $N\ge4$. With little time ahead we exploit, with much we explore.
:::

::: esercizio Update of a beta distribution [medio]
The beliefs about a lever are a $\text{Beta}(1+s,1+f)$ distribution, with $s$ successes and $f$ failures. Find mean and deviation for $s=3,f=1$ and for $s=30,f=10$. Which of the two levers will more often draw a value above $0.8$?
>>> soluzione
**The means.** $\tfrac46\approx 0.667$ and $\tfrac{31}{42}\approx 0.738$.
---
**The deviations.** $\sqrt{\tfrac{4\cdot2}{36\cdot7}}\approx 0.178$ and $\sqrt{\tfrac{31\cdot11}{42^2\cdot43}}\approx 0.067$.
---
**Above $0.8$.** For the first $0.8$ lies at $0.75$ deviations, for the second at $0.93$: the first exceeds it slightly more often, even with a lower mean. It is uncertainty that gets it tried.
:::

::: esercizio Explore-then-commit strategy [avanzato]
Two levers have values that differ by $\Delta$. You try each $m$ times, then always pull the one with the highest mean up to $T$. Using that the wrong one is chosen with probability at most $e^{-m\Delta^2}$, write a bound for the regret and find the $m$ that makes it smallest. What do we need to know in advance?
>>> soluzione
**The bound.** $R\le m\Delta+T\Delta\,e^{-m\Delta^2}$: the price of trying plus that of being wrong.
---
**The minimum.** Differentiating in $m$: $\Delta-T\Delta^3e^{-m\Delta^2}=0$, so $m=\tfrac{\ln(T\Delta^2)}{\Delta^2}$ and $R\approx\tfrac{\ln(T\Delta^2)+1}\Delta$.
---
**In advance** we need $T$ and $\Delta$, which are usually unknown: it is the defect of this plan. The strategies based on uncertainty obtain the same logarithm without knowing them.
:::

## Did you get it? {#domande}

::: domanda Partial information of the reward
In what way does a consequence give less information than a label?
(x) It concerns only the move made. | A label says which the right answer was; a reward says how much the one given was worth.
( ) It arrives late. | With the levers it arrives at once, and the problem remains.
( ) It is always noisy. | It may be exact; labels too may be wrong.
:::

::: domanda Time horizon and exploration
How does the worthwhile amount of exploration change if the number of pulls doubles?
( ) It doubles. | After a while we know enough, and going on at the same rate is a waste.
(x) It grows, much less than twofold. | Good strategies explore in proportion to the logarithm of time.
( ) It stays the same. | A discovery can be exploited for longer, and is worth more.
:::

::: domanda Premature abandonment of an alternative
A lever was pulled twice without prizes, and never again since. Its mean is zero. What do you know about it?
(x) Little: middling values are still entirely possible. | The beliefs after two failures have mean $\tfrac14$ and are very wide.
( ) Nothing. | A very high value has become less credible.
( ) That it does not pay. | With value $0.5$ two failures happen one time in four.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- Whoever learns from consequences knows only the outcome of the moves they made.
- Exploiting and exploring compete for every pull; whoever stops too early may be stuck for ever.
- Regret measures the price paid for learning.
- The best strategies try what is still uncertain, more and more rarely.
:::

**Before this lesson**: [Greedy algorithms](unit:progettazione-di-algoritmi-1).

**After this lesson**: [The value function and Bellman's equation](unit:apprendimento-per-rinforzo-2).

**Further reading**: R. Sutton, A. Barto, *Reinforcement Learning: An Introduction*, chapters 1 and 2; T. Lattimore, C. Szepesvári, *Bandit Algorithms*; P. Auer, N. Cesa-Bianchi, P. Fischer, “Finite-time Analysis of the Multiarmed Bandit Problem”, 2002.

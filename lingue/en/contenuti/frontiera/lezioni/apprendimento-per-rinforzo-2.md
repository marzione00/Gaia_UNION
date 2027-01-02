---
unit: apprendimento-per-rinforzo-2
titolo: The value function and Bellman's equation
sottotitolo: Estimating a place from what its neighbours promise
volume: Cogitastra, galaxy of data and AI
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Credit assignment over time
A chess game lasts forty moves, and the reward comes at the end: one if you win, zero if you lose. At the twelfth move you push a pawn. How much did it contribute to the result? Nobody will tell you. And yet a good player, looking at the board, feels whether the position is good. Where does that judgement come from?
:::

That judgement is a number attached to every situation: how much can be expected **from here on**. If we have it, every move is evaluated at once, by looking at where it leads. This lesson shows how to compute it when the rules of the game are known.

## The idea in words {#idea}

::: idea House prices along the road
At the end of a road there is a beautiful square. The house on the square is worth a lot. The one next to it is worth almost as much, because one step takes you there. The next a little less, and so on. No inhabitant knows the whole road: each looks at the neighbouring houses, subtracts the effort of getting there, and so sets the price of their own. After enough talk between neighbours the prices stop changing, and the news of the square has reached everywhere.
:::

The analogy has two limits.

- A true price depends on many tastes. Here only one number matters, the sum of the expected rewards.
- In a road you go where you like. In an agent's world a move may end up elsewhere, and the house next to a ravine is worth less even if the square is near.

## The guided experiment {#esperimento}

A robot crosses twelve squares. The exit gives $+1$, the trap $-1$, every step costs something. The floor is slippery: one time in five the robot ends up to the side of where it wanted to go.

::: laboratorio agenti
{"vista":"valori"}
---
Advance one round at a time. Where do the values start from? When does that of the start change for the first time? With the values settled, read the road the arrows recommend.
:::

::: previsione Step cost and optimal policy
Now every step costs $2$, and the exit still gives $+1$. What does the calculation recommend in the square next to the trap?
( ) To stop there.
( ) To run towards the exit.
(x) To jump into the trap.
( ) To go back to the start.
>>> esito
Towards the exit it takes at least two steps, and the slips add more: we expect $-3.84$. With the trap it is all over sooner, and on average we lose $3.57$. The agent is right, given what it was asked. If we do not like the result, it is the question that must be changed.
:::

::: laboratorio agenti
{"vista":"valori","giro":5}
---
Bring the cost to $2$, then almost to zero, and look at the square next to the trap. With a cost of $0.02$ the arrow points at the wall: why does it pay?
:::

By pushing against the wall we stay put, or slip up or down. Never to the right, into the trap. When time costs very little, absolute caution becomes the best choice.

## The formalism {#formalismo}

**The agent's world.** A state $s$, the actions $a$, the probability $P(s'\mid s,a)$ of ending up in $s'$, and the reward $r$ that is collected. The future depends on the present state alone: how we got there makes no difference. It is the **Markov** assumption, and it says what the state must contain.

**The policy** $\pi$ says which move to make in every state. **The value** of a state is the expected sum of the rewards from there on, with distant ones weighted less:

$$V^\pi(s)=\mathbb E\big[r_1+\gamma r_2+\gamma^2r_3+\cdots\big],\qquad 0\le\gamma\le1.$$

::: lettura Looking one step ahead
{"w":424,"h":188,"items":[{"t":"rect","p":[177.0,11.0,62,62],"c":"muted","r":6,"vuoto":true,"w":1.6},{"t":"text","p":[208,48],"s":"0.92","size":17,"c":"ax"},{"t":"rect","p":[295.0,115.0,62,62],"c":"muted","r":6,"vuoto":true,"w":1.6},{"t":"text","p":[326,152],"s":"−1","size":17,"c":"ax"},{"t":"rect","p":[59.0,115.0,62,62],"c":"muted","r":6,"vuoto":true,"w":1.6},{"t":"text","p":[90,152],"s":"wall","size":15,"c":"ax"},{"t":"rect","p":[177.0,115.0,62,62],"c":"accent","r":6,"vuoto":true,"w":3,"parte":"v"},{"t":"text","p":[208,152],"s":"V","size":21,"c":"accent","parte":"v"},{"t":"arrow","p":[208,113,208,75],"c":"force2","w":4.4,"parte":"p"},{"t":"arrow","p":[241,146,293,146],"c":"force2","w":2,"parte":"p"},{"t":"arrow","p":[175,146,123,146],"c":"force2","w":2,"parte":"p"},{"t":"text","p":[220,100],"s":"80%","size":15.5,"c":"force2","a":"start","parte":"p"},{"t":"text","p":[266,137],"s":"10%","size":14.5,"c":"force2","parte":"p"},{"t":"text","p":[150,137],"s":"10%","size":14.5,"c":"force2","parte":"p"},{"t":"text","p":[270,34],"s":"chosen move: up","size":15,"c":"force2","a":"start","parte":"p"},{"t":"text","p":[270,54],"s":"one time in five","size":15,"c":"force2","a":"start","parte":"p"},{"t":"text","p":[270,73],"s":"we slip sideways","size":15,"c":"force2","a":"start","parte":"p"}]}
---
The value of a square is obtained from those of the squares where we may end up.

$$\parte{v}{V(s)}=\max_a\sum_{s'}\parte{p}{P(s'\mid s,a)}\,\big(r+\gamma V(s')\big)$$

[v] value : the same for whoever gets there, whatever road they took
[p] where we end up : we average over the possible outcomes of every move, and then take the best move
:::

It is the **Bellman equation**. A problem as long as a lifetime is reduced to one of a single step, provided we know the value of what comes next.

::: legge Optimal value and optimal policy
The best possible value $V^*$ is the only solution of the equation with $\gamma<1$. Whoever knows it plays optimally without planning: in every state they choose the move that maximises the mean of $r+\gamma V^*(s')$.
:::

**How it is found.** We start from any values, for example zero, and apply the equation to all the squares, again and again. Every round carries the news one step further, and the error falls at least by the factor $\gamma$.

**The weight of the future.** With $\gamma=0.9$ a reward ten steps away is worth $39\%$ of an immediate one, with $\gamma=0.99$ it is $90\%$. The number $\tfrac1{1-\gamma}$ is the horizon: ten steps in the first case, a hundred in the second.

::: approfondimento Bellman and dynamic programming
Richard Bellman formulated the equation in the nineteen fifties, studying decisions in several stages. It is the same idea as remembered subproblems: the value of a state is computed once and reused in all the roads that pass through it. Without slips and with $\gamma=1$ the equation becomes that of the shortest path in a graph. Chance adds a mean, and choice a maximum.
:::

**When there are too many states.** Twelve squares can be listed. The positions of chess are more than $10^{40}$: we use a network that receives the state and estimates the value, and the Bellman equation provides the target on which to train it.

## The proofs {#dimostrazione}

**The equation.** We separate the first reward: $V^\pi(s)=\mathbb E[r_1]+\gamma\,\mathbb E\big[r_2+\gamma r_3+\cdots\big]$. By the Markov assumption, given $s'$, the second mean is $V^\pi(s')$. An optimal policy must behave optimally also from $s'$ on, otherwise changing it from there would improve it: it remains to choose the first move, and we take the maximum. $\square$

**The error shrinks.** Let $T$ be the operation of one round. For two tables of values $U$ and $V$, and for every move, the means of $r+\gamma U$ and $r+\gamma V$ differ by at most $\gamma\max_s|U(s)-V(s)|$. The maximum of two nearby lists changes at most as much as the lists change, so

$$\max_s|TU-TV|\le\gamma\max_s|U-V|.$$

With $\gamma<1$ any two tables come closer at every round. It follows that the solution is unique, and that after $k$ rounds the initial error has shrunk at least by $\gamma^k$. $\square$

**With $\gamma=1$** the argument fails, and every road must sooner or later end. In the maze the cost of the steps and the slips guarantee it. With zero cost an agent could push against a wall for ever without losing anything.

## Worked examples {#esempi}

::: esempio Value of a state with random transitions
The square next to the trap: above is worth $0.92$, to the right there is the trap, to the left a wall that makes us stay put. The step costs $0.04$ and $\gamma=1$. How much is it worth, if the best move is “up”?

**The equation.** $V=-0.04+0.8\cdot0.92+0.1\cdot(-1)+0.1\,V$.

**The solution.** $0.9V=0.596$, so $V\approx 0.66$.

**The reading.** Two squares from the exit, and it is worth less than the square at the top left, which is three away: the risk of slipping weighs more than a step.
:::

::: esempio Discount factor and choice between two rewards
To the left, one step away, there is a reward of $4$. To the right, eight steps away, one of $10$. The reward collected at step $k$ weighs $\gamma^{k-1}$. Where do we go with $\gamma=0.9$? And with $\gamma=0.8$?

**With $0.9$.** $10\cdot0.9^7\approx 4.78>4$: to the right.

**With $0.8$.** $10\cdot0.8^7\approx 2.10<4$: to the left.

**The reading.** $\gamma$ is a choice of the designer: it describes how patient the agent is, and changes what is “optimal”.
:::

::: esempio Convergence rate of value iteration
With $\gamma=0.9$ the initial values are wrong by at most $1$. After how many rounds is the error certainly below $0.01$? And with $\gamma=0.99$?

**The calculation.** $0.9^k<0.01$ gives $k>\tfrac{\ln0.01}{\ln0.9}\approx 43.7$, so $44$.

**With $0.99$** it takes $459$.

**The reading.** It is a guarantee for the worst case: in the maze, with $0.9$, ten rounds are enough. Looking further ahead costs more calculation all the same.
:::

```python The maze, round after round
grid = ["...+", ".#.-", "P..."]
moves = {"^": (-1, 0), ">": (0, 1), "v": (1, 0), "<": (0, -1)}

def solve(cost, slip=0.2):
    V = {(r, c): {"+": 1, "-": -1}.get(grid[r][c], 0)
         for r in range(3) for c in range(4) if grid[r][c] != "#"}
    free = [p for p in V if grid[p[0]][p[1]] in ".P"]

    def promises(p, m):
        def towards(d):
            q = (p[0] + d[0], p[1] + d[1])
            return V.get(q, V[p])
        a, b = moves[m]
        return (-cost + (1 - slip) * towards((a, b))
                + slip / 2 * (towards((b, a)) + towards((-b, -a))))

    for rounds in range(1000):
        new = {p: max(promises(p, m) for m in moves) for p in free}
        change = max(abs(new[p] - V[p]) for p in free)
        V.update(new)
        if change < 5e-4:
            break
    arrows = {p: max(moves, key=lambda m: promises(p, m)) for p in free}
    rows = ["".join(arrows.get((r, c), grid[r][c]) for c in range(4)) for r in range(3)]
    return rounds, round(V[2, 0], 3), rows

for cost in (0.02, 0.04, 0.5, 2):
    print(cost, *solve(cost))
>>> uscita
0.02 40 0.846 ['>>>+', '^#<-', '^<<v']
0.04 19 0.705 ['>>>+', '^#^-', '^<<<']
0.5 11 -2.235 ['>>>+', '^#^-', '^>^^']
2 15 -10.815 ['>>>+', '^#>-', '>>>^']
```

One line for every cost: rounds, value of the start, arrows of the map. Four different characters come out of the same equation, from the cautious to the desperate.

## Common mistakes {#errori}

::: errore Reward confused with value
The reward is what we receive now, the value what we expect from here on. A move with no reward may lead to a state of great value: sacrificing a piece in chess, studying.
:::

::: errore Incomplete state
An agent that sees only the position of a ball, and ignores its velocity, is using an incomplete state. The Markov assumption is false, and the same “state” calls for different moves. The remedy is to add the velocity, or the last few images.
:::

::: errore Maximum placed before the mean
The move is chosen before knowing whether we shall slip. Whoever computes $\sum P\max$ instead of $\max\sum P$ assumes knowledge of chance in advance, and gets values that are too high.
:::

## Exercises {#esercizi}

::: esercizio Values along a straight path [base]
Five squares in a row, without slips. Entering the fifth gives $10$ and ends; every other step gives $0$. With $\gamma=0.9$ how much are the first four worth? How many rounds are needed, starting from zero?
>>> soluzione
**The values.** From the fourth $10$; from the third $9$; from the second $8.1$; from the first $7.29$.
---
**The rounds.** Four: every round carries the news back by one square.
:::

::: esercizio Value iteration step [base]
A state has two moves. The first gives reward $2$ and leads to $A$ for certain. The second gives $0$ and leads to $A$ with probability $0.25$, to $B$ with $0.75$. If $V(A)=4$, $V(B)=8$ and $\gamma=0.5$, how much is the state worth and which move pays? And with $\gamma=0.9$?
>>> soluzione
**With $0.5$.** First: $2+0.5\cdot4=4$. Second: $0.5\,(1+6)=3.5$. It is worth $4$, the first is chosen.
---
**With $0.9$.** $2+3.6=5.6$ against $0.9\cdot7=6.3$: the second.
:::

::: esercizio Discount as survival probability [medio]
A job yields $1$ a month, and every month there is a probability $p=0.02$ of losing it for ever. With $\gamma=0.99$, how much is the state “I have the job” worth? How much would it be worth without risk? To what discount is the risk equivalent?
>>> soluzione
**The equation.** $V=1+\gamma(1-p)V$, so $V=\tfrac1{1-0.99\cdot0.98}=\tfrac1{0.0298}\approx 33.6$.
---
**Without risk.** $\tfrac1{0.01}=100$: two points of risk take away two thirds of the value.
---
**The equivalent discount** is $0.99\cdot0.98=0.9702$: the discount can be read as the probability of still being in the game.
:::

::: esercizio Constant added to the rewards [medio]
Every reward is increased by a constant $c$. In a world that never ends, with $\gamma<1$, how do the values change? Does the optimal policy change? And in the maze, where it can end?
>>> soluzione
**Without end.** Every value grows by $c(1+\gamma+\gamma^2+\cdots)=\tfrac c{1-\gamma}$. The amount is equal for all states and moves, so the policy stays the same.
---
**In the maze** the roads have different lengths, and a longer one receives $c$ more times. With $c$ large and positive it pays to go round in circles, with $c$ very negative it pays to get out quickly, even through the trap.
:::

::: esercizio Auxiliary reward from a potential function [avanzato]
To help the agent you add to every step from $s$ to $s'$ the reward $\gamma\Phi(s')-\Phi(s)$, where $\Phi$ is a function of your choice, zero in the final states. Show that the optimal policy stays the same. What happens instead if you give a fixed reward every time a certain square is passed?
>>> soluzione
**The sum telescopes.** Along a road $s_0,s_1,\dots,s_n$ the added rewards are worth $\sum_k\gamma^k\big(\gamma\Phi(s_{k+1})-\Phi(s_k)\big)$: the terms cancel in pairs and what remains is $\gamma^n\Phi(s_n)-\Phi(s_0)=-\Phi(s_0)$.
---
**The conclusion.** Every road starting from $s_0$ changes by the same amount: the order among the policies stays as before. A good $\Phi$, for example minus the distance from the exit, speeds up learning.
---
**The fixed reward** can be collected several times: it pays to pass there over and over, and the exit may be forgotten.
:::

## Did you get it? {#domande}

::: domanda Independence of the value from the past
Two robots arrive in the same square, one after $3$ steps and one after $30$. The value of the square…
( ) depends on which policy they used to get there. | It depends on the policy they will use afterwards.
( ) is lower for the second, which has spent more. | Past spending is equal for every future choice, and does not appear in the value.
(x) is the same for both. | What can be collected from there on is what counts.
:::

::: domanda Propagation of the values at the first step
Starting from zero values, without slips, after one round which squares “know” about the exit?
( ) All of them. | The news travels one step per round.
( ) Only the start. | The start is usually the last to know.
(x) Those from which the exit is reached with one move. | The others look at neighbours still worth zero.
:::

::: domanda Undesired policy and reward design
A well trained agent jumps into the trap as soon as it can. Where is it best to start looking for the error?
(x) From the rewards: perhaps, adding up the costs, that really is the best choice. | The agent does what the numbers ask.
( ) From the number of rounds of calculation. | With few rounds the values are incomplete, and such a clear-cut behaviour suggests something else.
( ) From chance. | Chance moves the agent sideways, and “as soon as it can” is a choice.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- The value of a state is the expected sum of the rewards from there on.
- The Bellman equation obtains it from the neighbours: present reward plus the value of where we end up.
- By repeating the calculation the values settle, and the best policy is read by looking one step ahead.
- The agent optimises what it is asked: costs, rewards and patience decide its character.
:::

**Before this lesson**: [Exploration and exploitation](unit:apprendimento-per-rinforzo-1); [Dynamic programming](unit:progettazione-di-algoritmi-2).

**After this lesson**: [Q-learning and SARSA](unit:apprendimento-per-rinforzo-3).

**Further reading**: R. Bellman, *Dynamic Programming*, 1957; R. Sutton, A. Barto, *Reinforcement Learning: An Introduction*, chapters 3 and 4; S. Russell, P. Norvig, *Artificial Intelligence: A Modern Approach*, chapter on sequential decisions.

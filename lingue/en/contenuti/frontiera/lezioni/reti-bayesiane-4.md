---
unit: reti-bayesiane-4
titolo: Hidden Markov models and causal interventions
sottotitolo: The same map in time, and the difference between seeing and doing
volume: Cogitastra, galaxy of data and AI
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Simpson's paradox in a therapy
A hospital tries a new treatment. Among those who receive it $54\%$ recover, among the others $70\%$. Should it be abandoned? Then you discover that doctors give it mostly to severe cases. In each group, severe and mild, those who take it recover more. What would happen by **giving** it to everyone?
:::

The question concerns an action, and a table of observations alone is silent. A network with causal arrows lets us answer, with a simple operation on the drawing. In the first half of the lesson the same map stretches in time, to follow a state nobody sees.

## The idea in words {#idea}

::: idea The croupier and the needle
**In time.** A croupier usually uses a fair die, and now and then swaps it for a loaded one that often gives $6$. You see only the numbers. A run of sixes raises suspicion, a $2$ reassures, and the suspicion passes from one throw to the next, because swaps are rare.

**With your hands.** If the needle of the barometer falls, you expect rain. If you move it yourself with a finger, the sky stays as it is. The number read is the same, the conclusion is opposite: what matters is **how** that number got there.
:::

The analogy has two limits.

- With a barometer we know that the cause is the sky. In medicine or economics the direction of the arrows is often the uncertain part.
- The croupier has two dice. How many hidden states to use, in a real problem, is a choice.

## The guided experiment {#esperimento}

::: previsione Filtering and smoothing
Sixty throws. You guess, one by one, whether the die was loaded: first using only the throws up to that moment, then rereading the whole row. How many more do you guess by rereading?
( ) None: future throws do not change the past.
(x) Seven: from $47$ to $54$ out of $60$.
( ) All: with hindsight everything is known.
( ) You lose some.
>>> esito
Future throws leave the past as it is, and **tell** about it. The first six of a run looks like chance; having seen the four that follow, it becomes the sign of the swap.
:::

::: laboratorio indizi
{"vista":"nascosti"}
---
Let the throws in one at a time and follow the suspicion. Make the loaded die more like the fair one: when does it stop being recognisable?
:::

::: laboratorio indizi
{"vista":"rete","rete":"cura","mani":true,"guarda":"R"}
---
With the box ticked you tap “new treatment” and set it yourself: the arrow coming from the severe cases breaks. Then untick the box and repeat the same gesture by observing.
:::

## The formalism {#formalismo}

**A network along time.** The hidden state $z_t$ depends only on $z_{t-1}$, the visible sign $x_t$ only on $z_t$. It is a **hidden Markov model**.

::: lettura The suspicion, one step at a time
{"w":424,"h":200,"items":[{"t":"circle","vuoto":true,"p":[56,60,19],"c":"force"},{"t":"text","p":[56,66],"s":"z","sub":"t−2","size":15,"c":"ax","i":true},{"t":"rect","vuoto":true,"p":[37,130,38,34],"c":"force2","r":5},{"t":"text","p":[56,152],"s":"x","sub":"t−2","size":15,"c":"ax","i":true},{"t":"arrow","p":[56,81,56,128],"c":"muted","w":1.8},{"t":"circle","vuoto":true,"p":[160,60,19],"c":"force"},{"t":"text","p":[160,66],"s":"z","sub":"t−1","size":15,"c":"ax","i":true},{"t":"rect","vuoto":true,"p":[141,130,38,34],"c":"force2","r":5},{"t":"text","p":[160,152],"s":"x","sub":"t−1","size":15,"c":"ax","i":true},{"t":"arrow","p":[160,81,160,128],"c":"muted","w":1.8},{"t":"arrow","p":[76,60,139,60],"c":"muted","w":1.8},{"t":"circle","vuoto":true,"p":[264,60,19],"c":"accent","parte":"a"},{"t":"text","p":[264,66],"s":"z","sub":"t","size":15,"c":"ax","i":true,"parte":"a"},{"t":"rect","vuoto":true,"p":[245,130,38,34],"c":"force2","r":5,"parte":"m"},{"t":"text","p":[264,152],"s":"x","sub":"t","size":15,"c":"ax","i":true},{"t":"arrow","p":[264,81,264,128],"c":"force2","w":3,"parte":"m"},{"t":"arrow","p":[180,60,243,60],"c":"force","w":3,"parte":"p"},{"t":"circle","vuoto":true,"p":[368,60,19],"c":"force"},{"t":"text","p":[368,66],"s":"z","sub":"t+1","size":15,"c":"ax","i":true},{"t":"rect","vuoto":true,"p":[349,130,38,34],"c":"muted","r":5},{"t":"text","p":[368,152],"s":"x","sub":"t+1","size":15,"c":"ax","i":true},{"t":"arrow","p":[368,81,368,128],"c":"muted","w":1.8},{"t":"arrow","p":[284,60,347,60],"c":"muted","w":1.8},{"t":"text","p":[212,26],"s":"hidden states","size":14.5,"c":"muted"},{"t":"text","p":[212,190],"s":"visible signs","size":14.5,"c":"muted"},{"t":"text","p":[212,48],"s":"swaps","size":13.5,"c":"force","parte":"p"},{"t":"text","p":[276,108],"s":"clue","size":14.5,"c":"force2","a":"start","parte":"m"}]}
---
A single step, the sign at time $t$. First the suspicion passes through the swaps, then the clue corrects it.

$$\parte{a}{a_t(j)}\ \propto\ \parte{m}{P(x_t\mid z_t=j)}\ \parte{p}{\sum_ia_{t-1}(i)\,P(z_t=j\mid z_{t-1}=i)}$$

[a] updated suspicion : the probability of state $j$ after the first $t$ signs
[p] prediction : the previous suspicion, passed through the possible swaps
[m] clue : how probable state $j$ makes the sign just seen
:::

It is the elimination of one variable at a time, in the order of time: with $K$ states and $T$ signs $TK^2$ multiplications are enough, instead of $K^T$ stories. A backward pass adds the future signs. If we look for the most probable **whole story**, in place of the sum we put the maximum: it is the Viterbi algorithm.

**Seeing and doing.** Observing $X=x$ means choosing, among all the cases, those in which it happened. Imposing $X=x$ means changing the mechanism that decides $X$: we write $\operatorname{do}(X=x)$.

::: legge Effect of an intervention
If the arrows are causal, the effect of $\operatorname{do}(X=x)$ is calculated by removing the arrows that **enter** $X$, fixing $X=x$, and leaving all the other tables the same.
:::

For the treatment, with severity $G$ influencing both who receives it and who recovers, we find again the weighted mean already seen [for kidney stones](unit:variabili-congiunte-4):

$$P(R\mid\operatorname{do}(T=t))=\sum_gP(g)\,P(R\mid g,t).$$

**What to hold fixed, in general.** A group of variables $Z$ is enough if it contains no descendants of $X$ and closes all the paths between $X$ and $Y$ that begin with an arrow **entering** $X$. Then we weight over $Z$ with the same formula.

| | mild | severe | all |
|---|---|---|---|
| with the treatment | $90\%$ | $45\%$ | observed $54\%$, imposing $67.5\%$ |
| without | $80\%$ | $30\%$ | observed $70\%$, imposing $55\%$ |

An experiment with random assignment makes the cut in reality: the coin decides who receives the treatment, and no arrow enters $T$ any more.

::: approfondimento Andrew Viterbi
Andrew Viterbi was born in Bergamo in $1935$ and left Italy as a child, with his family, in $1939$, because of the racial laws. In $1967$ he was looking for a simple way of explaining to students the correction of errors in a disturbed signal: the row of hidden states was the true message. His method ended up in distant probes and then in every mobile phone. In the same years Leonard Baum and his colleagues were finding how to learn the tables from the visible sequences alone. With these two ideas computers recognised speech for thirty years, and genes are still looked for along DNA today.
:::

## The proofs {#dimostrazione}

**The forward step.** Let $a_t(j)=P(z_t=j\mid x_1,\dots,x_t)$. Given $z_t$, the sign $x_t$ is independent of the previous ones; given $z_{t-1}$, the state $z_t$ is independent of the past signs. So

$$P(z_t=j,x_t\mid x_1,\dots,x_{t-1})=P(x_t\mid z_t=j)\sum_iP(z_t=j\mid z_{t-1}=i)\,a_{t-1}(i),$$

and dividing by the sum over $j$ we obtain $a_t(j)$. $\square$

**The formula of the intervention.** The network gives $P(g,t,r)=P(g)P(t\mid g)P(r\mid g,t)$. Imposing $t$ the table $P(t\mid g)$ is replaced by “always $t$”, that is by $1$: $P(g)P(r\mid g,t)$ remains, and we sum over $g$. Observing, instead, $P(r\mid t)=\sum_gP(g\mid t)P(r\mid g,t)$. The two coincide if $P(g\mid t)=P(g)$, that is when the treatment is assigned without looking at severity. $\square$

## Worked examples {#esempi}

::: esempio Updating in a hidden Markov model
Loaded die: $6$ with probability $0.5$. Swap at every throw: $0.08$. At the beginning the two dice are on a par. Two $6$s come up. What is the suspicion after each?

**After the first.** $\tfrac{0.5\cdot0.5}{0.5\cdot0.5+0.5\cdot\frac16}=0.75$.

**The prediction.** $0.75\cdot0.92+0.25\cdot0.08=0.71$: a little confidence is lost, because the die may have been swapped.

**After the second.** $\tfrac{0.71\cdot0.5}{0.71\cdot0.5+0.29\cdot\frac16}\approx 0.88$.
:::

::: esempio Observational and interventional probability
Half the patients are severe. The treatment goes to $80\%$ of the severe and $20\%$ of the mild. Recoveries: mild $90\%$ with and $80\%$ without; severe $45\%$ with and $30\%$ without. Find the four numbers of the table.

**Observing.** Among those treated $80\%$ are severe: $0.2\cdot0.9+0.8\cdot0.45=0.54$. Among the others $20\%$: $0.8\cdot0.8+0.2\cdot0.3=0.70$.

**Imposing.** Half and half: $0.5\cdot0.9+0.5\cdot0.45=0.675$ with, $0.5\cdot0.8+0.5\cdot0.3=0.55$ without.

**The reading.** Giving the treatment to everyone we gain twelve and a half points. The observation showed sixteen lost.
:::

::: esempio Effect of an intervention on the sprinkler
In the garden of the first lesson you find the sprinkler on: rain falls from $34\%$ to $18\%$, because usually it is turned on when the sky is clear. If you turn it on yourself, what is the probability of rain?

**The cut.** The arrow from the clouds to the sprinkler disappears. Rain stays at $34\%$.

**The grass.** It rises to $89\%$: the effects of what you do still hold.

**The reading.** Doing changes what is downstream, and leaves what is upstream still.
:::

```python The croupier unmasked
from math import log
from random import Random

chance = Random(30)
swap, n = 0.05, 300
P = [[1 - swap, swap], [swap, 1 - swap]]
E = [[1 / 6] * 6, [0.1] * 5 + [0.5]]
z, states, throws = 0, [], []
for _ in range(n):
    if chance.random() < swap:
        z = 1 - z
    states.append(z)
    throws.append(chance.choices(range(6), E[z])[0])

def norm(v):
    return [c / sum(v) for c in v]

forward = []
for t, x in enumerate(throws):
    before = [0.5, 0.5] if t == 0 else [sum(forward[-1][i] * P[i][j] for i in (0, 1)) for j in (0, 1)]
    forward.append(norm([before[j] * E[j][x] for j in (0, 1)]))
after, everything = [1, 1], [None] * n
for t in range(n - 1, -1, -1):
    everything[t] = norm([a * b for a, b in zip(forward[t], after)])
    after = norm([sum(P[i][j] * E[j][throws[t]] * after[j] for j in (0, 1)) for i in (0, 1)])

L, back = [log(0.5 * E[j][throws[0]]) for j in (0, 1)], []
for x in throws[1:]:
    choice = [max((L[i] + log(P[i][j]), i) for i in (0, 1)) for j in (0, 1)]
    back.append([c[1] for c in choice])
    L = [choice[j][0] + log(E[j][x]) for j in (0, 1)]
path = [L.index(max(L))]
for r in reversed(back):
    path.append(r[path[-1]])
path.reverse()

for name, v in (("at once", [int(a[1] > 0.5) for a in forward]),
                ("rereading", [int(a[1] > 0.5) for a in everything]),
                ("Viterbi", path)):
    print(f"{name:10}", sum(a == b for a, b in zip(v, states)), "/", n)
>>> uscita
at once    228 / 300
rereading  255 / 300
Viterbi    248 / 300
```

Three hundred throws have $2^{300}$ possible stories. The program takes them all into account with three passes along the row.

## Common mistakes {#errori}

::: errore Intervention based on a correlation
Patients with more visits recover less. Abolishing visits would be moving the needle of the barometer. Before acting we draw who influences whom.
:::

::: errore Causal map inferred from data alone
The same observed tables may arise from different causal maps, with different effects of the interventions. Some of the arrows come from experiments, from time, or from knowledge of the field.
:::

::: errore Sequence of the most probable states
The most probable states taken one by one may form an impossible story. For the whole story we use Viterbi.
:::

## Exercises {#esercizi}

::: esercizio Weather inferred from umbrellas [base]
You work in a room without windows. If it rains your colleague brings an umbrella on $90\%$ of days, otherwise on $20\%$. The weather stays the same from one day to the next with probability $0.7$. At the beginning rain is at $50\%$. You see them with an umbrella two days in a row. Find the probability of rain after each.
>>> soluzione
**The first day.** $\tfrac{0.45}{0.45+0.10}\approx 0.818$.
---
**The second.** Prediction $0.818\cdot0.7+0.182\cdot0.3\approx 0.627$; then $\tfrac{0.627\cdot0.9}{0.627\cdot0.9+0.373\cdot0.2}\approx 0.883$.
:::

::: esercizio Observation and intervention [base]
For each sentence say whether it is observing or imposing: “among coffee drinkers heart attacks are more frequent”; “if we remove coffee from the canteen, heart attacks will fall”; “those who keep the light on at night see worse”; “by switching off the light sight improves”.
>>> soluzione
**Observing:** the first and the third. **Imposing:** the second and the fourth.
---
**The passage** from one to the other asks for a map. Coffee may accompany smoking, the light an eye defect that was already there.
:::

::: esercizio Set of variables to control for [medio]
$G\to T$, $G\to R$, $T\to M\to R$, $T\to Q\leftarrow R$. You want the effect of $T$ on $R$. Which variables do you put in $Z$? What happens by adding $M$, or $Q$?
>>> soluzione
**The choice.** Only $G$: it closes $T\leftarrow G\to R$, the only path entering $T$.
---
**With $M$** we block the road by which the treatment acts: the effect would seem zero.
---
**With $Q$** we open a collision between $T$ and $R$: an artificial tie appears.
:::

::: esercizio Memory of a hidden state [medio]
With swap $c$ at every throw and no visible sign, the suspicion $p$ becomes $p(1-c)+(1-p)c$. Show that the distance from $\tfrac12$ is multiplied by $1-2c$. With $c=0.08$, after how many throws does a suspicion of $0.9$ fall to $0.6$?
>>> soluzione
**The calculation.** $p(1-c)+(1-p)c-\tfrac12=p(1-2c)+c-\tfrac12=(1-2c)\big(p-\tfrac12\big)$.
---
**The throws.** From $0.4$ to $0.1$: $0.84^k\le\tfrac14$, $k\ge\tfrac{\ln4}{0.1744}\approx 7.95$. Eight throws.
:::

::: esercizio Single states and most probable path [avanzato]
The possible two-step stories have probability $P(a,b)=0.3$, $P(a,c)=0.3$, $P(b,d)=0.4$, the others zero. Find the most probable state at each step, and the most probable story. Then explain why the algorithm that looks for the maximum works like the one that sums.
>>> soluzione
**One by one.** At the first step $a$, with $0.6$; at the second $d$, with $0.4$. The story $(a,d)$ has probability zero.
---
**The whole story.** $(b,d)$, with $0.4$.
---
**The reason.** For positive numbers $\max(ab,ac)=a\max(b,c)$: the maximum too can be taken past a common factor. Every step keeps, for each state, the best story that arrives there; a worse story with the same arrival can never catch up.
:::

## Did you get it? {#domande}

::: domanda Function of random assignment
Why does an experiment in which a coin decides who receives the treatment answer the question about the action?
( ) Because the two groups have the same size. | They could differ, and the experiment would still work.
( ) Because it eliminates chance. | It uses it: chance stays, and is measured with the standard error.
(x) Because no cause of recovery can influence who receives the treatment. | The arrow from severity to treatment is cut in reality.
:::

::: domanda Updating after a rare event
After twenty throws without a $6$ one comes up. Does the suspicion about the die become high?
( ) Yes: the loaded die often gives $6$. | The previous suspicion counts too, and it was tiny.
(x) It rises, and stays moderate: a single clue against twenty. | If other $6$s arrive the suspicion grows quickly.
( ) No, it stays identical. | The clue almost triples it, starting from little.
:::

::: domanda Control for a post-treatment variable
You know age, severity, and the blood pressure measured **after** the treatment. You want the effect of the treatment on recovery. Which do you hold fixed?
(x) Age and severity. | They precede the treatment and may influence both who receives it and who recovers.
( ) All three: more information is better. | The pressure after the treatment is an effect of it, and would take away part of what we are looking for.
( ) None: the data speak for themselves. | Observed like this, here they said the opposite of the truth.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- A network repeated in time follows a hidden state: we predict, then correct with the sign seen.
- Future signs help to understand the past; the most probable story is found with the maximum.
- Observing and imposing are different operations: imposing cuts the entering arrows.
- With the causal map and the right variables we calculate the effect of an action never performed.
:::

**Before this lesson**: [Exact calculation and random sampling](unit:reti-bayesiane-3); [Correlation, causation, confounding](unit:variabili-congiunte-4).

**Further reading**: J. Pearl, M. Glymour, N. P. Jewell, *Causal Inference in Statistics: A Primer*, 2016; L. R. Rabiner, “A Tutorial on Hidden Markov Models”, *Proceedings of the IEEE*, 1989.

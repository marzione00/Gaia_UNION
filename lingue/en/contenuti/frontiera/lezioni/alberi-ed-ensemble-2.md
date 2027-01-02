---
unit: alberi-ed-ensemble-2
titolo: Splitting criteria
sottotitolo: Measuring disorder, and choosing the cut that reduces it most
volume: Cogitastra, galaxy of data and AI
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Titanic data
The register of the Titanic lists $2201$ people, with class, sex and age. $711$ survived. You may ask a single question about each person, and then you must say whether they survived. Which question do you choose?
:::

To answer we must give marks to questions. A good question separates the answers: afterwards, in every group almost everyone had the same fate. So we need to measure how **mixed** a group is.

## The idea in words {#idea}

::: idea Two marbles from the bag
A bag contains red and blue marbles. You draw one, put it back, draw another. If the bag has a single colour, the two marbles are always equal. If the colours are half and half, they are different one time in two. The probability of drawing two different colours measures the disorder of the bag.
:::

A question divides the bag into two smaller bags. It is worth as much as the disorder falls, on average.

The analogy has two limits.

- The mark looks one step ahead only. A question that alone orders nothing may prepare the way for the next.
- With few data even a useless question, by chance, orders a little.

## The guided experiment {#esperimento}

::: previsione Choice of the first split
On the Titanic data, which question reduces the disorder between survivors and victims most?
( ) Was it a child?
( ) Did they travel in first class?
(x) Was it a woman?
( ) Was it a member of the crew?
>>> esito
$344$ women out of $470$ and $367$ men out of $1731$ survived. First class counts about a third as much. Age very little, because there were only $109$ children: a question that concerns few cases can order little.
:::

::: laboratorio alberi
{"vista":"taglio"}
---
Move the threshold on the petals and look by hand for the highest gain. Change the measure of disorder: does the best threshold stay the same?
:::

## The formalism {#formalismo}

In a group the classes appear with shares $p_1,\dots,p_K$.

::: lettura Three measures of disorder
{"w":400,"h":226,"items":[{"t":"line","p":[50,107.0,380,107.0],"c":"muted","w":1},{"t":"line","p":[50,36,380,36],"c":"muted","w":1},{"t":"line","p":[50,178,386.6,178],"c":"muted","w":1.4},{"t":"line","p":[50,178,50,27.5],"c":"muted","w":1.4},{"t":"text","p":[42,112.0],"s":"0.5","size":13.5,"c":"muted","a":"end"},{"t":"text","p":[42,41],"s":"1","size":13.5,"c":"muted","a":"end"},{"t":"poly","pts":[[50.0,178],[55.5,160.6],[61.0,148.1],[66.5,137.3],[72.0,127.8],[77.5,119.2],[83.0,111.4],[88.5,104.2],[94.0,97.6],[99.5,91.4],[105.0,85.7],[110.5,80.4],[116.0,75.5],[121.5,70.9],[127.0,66.7],[132.5,62.8],[138.0,59.2],[143.5,55.9],[149.0,52.9],[154.5,50.1],[160.0,47.6],[165.5,45.4],[171.0,43.4],[176.5,41.6],[182.0,40.1],[187.5,38.9],[193.0,37.8],[198.5,37.0],[204.0,36.5],[209.5,36.1],[215.0,36.0],[220.5,36.1],[226.0,36.5],[231.5,37.0],[237.0,37.8],[242.5,38.9],[248.0,40.1],[253.5,41.6],[259.0,43.4],[264.5,45.4],[270.0,47.6],[275.5,50.1],[281.0,52.9],[286.5,55.9],[292.0,59.2],[297.5,62.8],[303.0,66.7],[308.5,70.9],[314.0,75.5],[319.5,80.4],[325.0,85.7],[330.5,91.4],[336.0,97.6],[341.5,104.2],[347.0,111.4],[352.5,119.2],[358.0,127.8],[363.5,137.3],[369.0,148.1],[374.5,160.6],[380.0,178]],"c":"force","w":3.4,"parte":"h"},{"t":"poly","pts":[[50.0,178.0],[55.5,173.3],[61.0,168.8],[66.5,164.5],[72.0,160.3],[77.5,156.3],[83.0,152.4],[88.5,148.7],[94.0,145.2],[99.5,141.8],[105.0,138.6],[110.5,135.5],[116.0,132.6],[121.5,129.8],[127.0,127.2],[132.5,124.8],[138.0,122.5],[143.5,120.3],[149.0,118.4],[154.5,116.5],[160.0,114.9],[165.5,113.4],[171.0,112.0],[176.5,110.9],[182.0,109.8],[187.5,109.0],[193.0,108.3],[198.5,107.7],[204.0,107.3],[209.5,107.1],[215.0,107.0],[220.5,107.1],[226.0,107.3],[231.5,107.7],[237.0,108.3],[242.5,109.0],[248.0,109.8],[253.5,110.9],[259.0,112.0],[264.5,113.4],[270.0,114.9],[275.5,116.5],[281.0,118.4],[286.5,120.3],[292.0,122.5],[297.5,124.8],[303.0,127.2],[308.5,129.8],[314.0,132.6],[319.5,135.5],[325.0,138.6],[330.5,141.8],[336.0,145.2],[341.5,148.7],[347.0,152.4],[352.5,156.3],[358.0,160.3],[363.5,164.5],[369.0,168.8],[374.5,173.3],[380.0,178.0]],"c":"force2","w":3.4,"parte":"g"},{"t":"poly","pts":[[50,178],[215.0,107.0],[380,178]],"c":"force3","w":3,"parte":"e"},{"t":"text","p":[215.0,26],"s":"entropy","size":15.5,"c":"force","parte":"h"},{"t":"text","p":[215.0,97.0],"s":"Gini","size":15.5,"c":"force2","parte":"g"},{"t":"text","p":[215.0,143.9],"s":"share of errors","size":15.5,"c":"force3","parte":"e"},{"t":"text","p":[50,198],"s":"0","size":13.5,"c":"muted"},{"t":"text","p":[215.0,198],"s":"0.5","size":13.5,"c":"muted"},{"t":"text","p":[380,198],"s":"1","size":13.5,"c":"muted"},{"t":"text","p":[215.0,218],"s":"share of the first class","size":14,"c":"muted"}]}
---
With two classes the three measures are zero at the ends, where the group is pure, and largest halfway.

$$\parte{g}{G=1-\sum_kp_k^2}\qquad \parte{h}{H=-\sum_kp_k\log_2p_k}\qquad \parte{e}{E=1-\max_kp_k}$$

[g] Gini index : the probability that two draws with replacement give different classes
[h] entropy : the yes-or-no questions needed on average to guess the class
[e] share of errors : how often we are wrong when always answering the most frequent class
:::

All three are zero in a pure group and largest when the classes are in equal parts. With two classes the maxima are $\tfrac12$, $1$ and $\tfrac12$.

::: definizione Gain of a split
A question divides a group of $n$ cases into two, of $n_S$ and $n_D$ cases. Its gain is

$$\Delta=D(\text{group})-\frac{n_S}n\,D(\text{left})-\frac{n_D}n\,D(\text{right}),$$

where $D$ is the chosen measure.
:::

If $D$ is the entropy, $\Delta$ is the **information** the answer gives about the class, in bits.

**How a tree grows.** For every measurement we sort the data and try every threshold halfway between two neighbouring values. We keep the question with the highest gain, divide the group, repeat in the two pieces. It is a **greedy** strategy: it chooses the best now, without looking ahead. Finding the smallest tree of all would require trying too many.

::: legge Sign of the gain
With Gini and with entropy the gain is always $\ge0$, and it is zero only if the two pieces have the same shares as the group.
:::

| question | Gini gain | information, in bits |
|---|---|---|
| was it a woman? | $0.0908$ | $0.142$ |
| first or second class? | $0.0317$ | $0.050$ |
| first class? | $0.0315$ | $0.049$ |
| crew? | $0.0094$ | $0.016$ |
| third class? | $0.0047$ | $0.008$ |
| a child? | $0.0042$ | $0.006$ |

**What happens next.** Among women the best question becomes “third class?”: $90$ out of $196$ survived in third and $254$ out of $274$ elsewhere. Among men it is “a child?”, with a tiny gain. The same datum is worth much or little depending on the branch in which we ask for it: a tree discovers these **interactions** by itself.

::: approfondimento Corrado Gini and the impurity index
In $1912$ Corrado Gini published *Variabilità e mutabilità*, an essay on how to measure diversity in a set of people or things. His name has stayed with two indices: one describes the inequality of incomes, the other the mixture of categories, which we use here. Entropy entered trees with Ross Quinlan, at the end of the seventies. His program ID3 had to decide whether a position in a chess endgame, rook against knight, was lost. From a large collection of positions it derived a tree of questions that classified them all.
:::

## The proofs {#dimostrazione}

**The gain is positive or zero.** Let $q_k$ and $r_k$ be the shares in the two pieces, with weights $a$ and $1-a$. Then $p_k=aq_k+(1-a)r_k$. The functions $1-\sum p_k^2$ and $-\sum p_k\log_2p_k$ are strictly concave, so

$$D(p)\ \ge\ a\,D(q)+(1-a)\,D(r),$$

with equality only if $q=r$. $\square$

**A short formula for Gini.** With two classes and $D(p)=2p(1-p)$, substituting $p=aq+(1-a)r$ leaves

$$\Delta=2a(1-a)(q-r)^2.$$

The gain grows with the distance between the two shares, and is held back when one of the pieces is small. $\square$

**How much chance gains.** If the question is useless, $2n\ln2\cdot\Delta_H$ follows approximately a $\chi^2$ law with one degree of freedom, and is worth $1$ on average. With $n$ cases a random question gains about $\tfrac1{2n\ln2}$ bits. $\square$

## Worked examples {#esempi}

::: esempio Gini gain for sex
With $711$ survivors out of $2201$, calculate the Gini gain of “was it a woman?”.

**The shares.** Women: $q=\tfrac{344}{470}\approx 0.732$. Men: $r=\tfrac{367}{1731}\approx 0.212$. Weight of the women: $a=\tfrac{470}{2201}\approx 0.2135$.

**The gain.** $2\cdot0.2135\cdot0.7865\cdot0.520^2\approx 0.0908$.

**The reading.** Answering “survived” for women and “died” for men we are wrong $126+367=493$ times, $22.4\%$. Without questions we were wrong $32.3\%$ of the time.
:::

::: esempio Limit of the error rate as a criterion
Eighty cases, forty per class. Question A gives groups $(30,10)$ and $(10,30)$. Question B gives $(20,40)$ and $(20,0)$. Which do the three measures prefer?

**The errors.** $20$ out of $80$ in both cases: a draw.

**Gini.** A: from $0.5$ to $0.375$. B: from $0.5$ to $\tfrac{60}{80}\cdot\tfrac49=0.333$. B wins.

**The reading.** B has already finished the job on twenty cases. Gini and entropy reward pure pieces, the share of errors ignores them: this is why it is rarely used for growing, and often for pruning.
:::

::: esempio Choice of the threshold on the petals
Among fifty *versicolor* and fifty *virginica*, the question “width $\le1.75$?” gives $(49,5)$ and $(1,45)$; “length $\le4.75$?” gives $(44,1)$ and $(6,49)$. How much do they gain, with Gini?

**The first.** $a=0.54$, $q=\tfrac{49}{54}$, $r=\tfrac1{46}$: $2\cdot0.54\cdot0.46\cdot0.8857^2\approx 0.390$.

**The second.** $a=0.45$, $q=\tfrac{44}{45}$, $r=\tfrac6{55}$: about $0.374$.

**The reading.** The difference is sixteen thousandths. With another hundred flowers the order might be reversed.
:::

```python The questions of the Titanic
from math import log2
# class, age, sex: (died, survived)
T = {("1", "a", "m"): (118, 57), ("1", "b", "m"): (0, 5), ("1", "a", "f"): (4, 140), ("1", "b", "f"): (0, 1),
     ("2", "a", "m"): (154, 14), ("2", "b", "m"): (0, 11), ("2", "a", "f"): (13, 80), ("2", "b", "f"): (0, 13),
     ("3", "a", "m"): (387, 75), ("3", "b", "m"): (35, 13), ("3", "a", "f"): (89, 76), ("3", "b", "f"): (17, 14),
     ("0", "a", "m"): (670, 192), ("0", "a", "f"): (3, 20)}

def count(who):
    v = [n for k, n in T.items() if who(k)]
    return sum(a for a, _ in v), sum(b for _, b in v)

def H(c):
    return -sum(v / sum(c) * log2(v / sum(c)) for v in c if v)

def gain(inside, question):
    g = count(inside)
    s = count(lambda k: inside(k) and question(k))
    d = (g[0] - s[0], g[1] - s[1])
    return H(g) - (sum(s) * H(s) + sum(d) * H(d)) / sum(g)

questions = {"woman": lambda k: k[2] == "f", "child": lambda k: k[1] == "b",
           "first": lambda k: k[0] == "1", "third": lambda k: k[0] == "3"}
groups = {"everyone": lambda k: True, "women": lambda k: k[2] == "f", "men": lambda k: k[2] == "m"}
for name, who in groups.items():
    v = {d: gain(who, f) for d, f in questions.items() if not (d == "woman" and name != "everyone")}
    print(f"{name:9}", count(who), {d: round(g, 4) for d, g in v.items()})
>>> uscita
everyone  (1490, 711) {'woman': 0.1424, 'child': 0.0064, 'first': 0.0485, 'third': 0.008}
women     (126, 344) {'child': 0.0044, 'first': 0.1223, 'third': 0.2039}
men       (1364, 367) {'child': 0.0081, 'first': 0.0079, 'third': 0.0029}
```

The program redoes the first two rows of a tree: one question for everyone, then one for every branch. By repeating we would have the whole tree.

## Common mistakes {#errori}

::: errore Variable with many distinct values
The ticket number divides the passengers one by one: highest gain and no value for anyone else. A measurement with many values offers many thresholds, and among many one works by chance. Identifying columns are removed first.
:::

::: errore Gains referred to different nodes
$0.106$ among women looks like more than $0.091$ among everyone. The first concerns $470$ people out of $2201$: on the total it weighs $0.106\cdot\tfrac{470}{2201}\approx 0.023$.
:::

::: errore Negligible gain believed real
With thirty cases a random question gains on average $\tfrac1{60\ln2}\approx 0.024$ bits, and the best of many a good deal more. A gain must be compared with what chance would do.
:::

## Exercises {#esercizi}

::: esercizio Gini, entropy and error of three groups [base]
Calculate Gini, entropy and share of errors for the groups $(10,0)$, $(5,5)$, $(8,2)$.
>>> soluzione
**The first two.** $0$, $0$, $0$. Then $0.5$, $1$ bit, $0.5$.
---
**The third.** $G=1-0.64-0.04=0.32$; $H=-0.8\log_20.8-0.2\log_20.2\approx 0.722$; $E=0.2$.
:::

::: esercizio Comparison of two splits [base]
A group $(20,20)$ is divided into $(18,6)$ and $(2,14)$, or into $(20,12)$ and $(0,8)$. Which question gains more, with Gini?
>>> soluzione
**The first.** $a=0.6$, $q=0.75$, $r=0.125$: $2\cdot0.6\cdot0.4\cdot0.625^2=0.1875$.
---
**The second.** $a=0.8$, $q=0.625$, $r=0$: $2\cdot0.8\cdot0.2\cdot0.625^2=0.125$. The first wins.
:::

::: esercizio Gain formula with two classes [medio]
With two classes show that $G=2p(1-p)$, and that the gain is $2a(1-a)(q-r)^2$. When is it largest?
>>> soluzione
**Gini.** $1-p^2-(1-p)^2=2p-2p^2$.
---
**The gain.** $2\big[p-p^2-a(q-q^2)-(1-a)(r-r^2)\big]$. The linear terms cancel, and $aq^2+(1-a)r^2-(aq+(1-a)r)^2=a(1-a)(q-r)^2$.
---
**The largest value** is $\tfrac12$, with $a=\tfrac12$, $q=1$, $r=0$: two pure halves.
:::

::: esercizio Significance of a gain [medio]
With $100$ cases a question gains $0.03$ bits. Is it more than chance would do, at the $5\%$ level? And with $1000$ cases? And if the question is the best of twenty independent ones?
>>> soluzione
**A hundred cases.** $2\cdot100\cdot\ln2\cdot0.03\approx 4.16$, against the threshold $3.84$ of $\chi^2_1$: just beyond.
---
**A thousand cases.** $41.6$: very far from chance.
---
**The best of twenty.** With $100$ cases the value $4.16$ has probability $0.041$ for each; that at least one exceeds it, $1-0.959^{20}\approx 0.57$. It may well be luck.
:::

::: esercizio Interaction without initial gain [avanzato]
Four points: $(0,0)$ and $(1,1)$ of class A, $(0,1)$ and $(1,0)$ of class B, with a hundred copies each. How much does the first question on $x$ gain? And on $y$? And a second question, after the first? What does it teach about stopping when the gain is small?
>>> soluzione
**The first question.** On $x$: every piece contains a hundred A and a hundred B, like the whole group. Zero gain. The same on $y$.
---
**The second.** Inside every piece, the question on the other measurement separates completely: the gain is $\tfrac12$, the largest possible.
---
**The lesson.** Whoever stops when the gain is small misses a perfect tree with two questions. This is why it is preferable to grow a lot and prune afterwards.
:::

## Did you get it? {#domande}

::: domanda Gain of a small group
A question isolates $3$ cases out of $1000$, all of the same class. Is its gain high?
( ) Yes, because the piece is pure. | Purity counts in proportion to the cases it concerns.
(x) No: the piece weighs three thousandths, and the other stays as mixed as before. | In the short formula the factor $a(1-a)$ is about $0.003$.
( ) It depends on the measure of disorder. | Gini and entropy both weight the pieces by the number of cases.
:::

::: domanda Variable with zero gain at the root
A measurement has zero gain at the root. Can you remove it from the data?
( ) Yes, if there are many data. | The number of data makes the estimate surer, and the chessboard stays what it is.
( ) Yes: if it is silent alone, it is useless. | The chessboard is the counterexample: each measurement alone is silent, together they say everything.
(x) No: it may be useful after another question. | The gain looks one step ahead only.
:::

::: domanda Interpretation of the first split
The first question of the tree is sex. What can we conclude?
( ) That the same happens on every ship. | The data come from a single shipwreck, with its rules and its time.
(x) That in those data sex is the single piece of information that most helps to predict the fate. | It is a statement about this prediction, with these columns.
( ) That class did not count. | In the branch of the women class is decisive: $46\%$ of survivors in third, $93\%$ elsewhere.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- The disorder of a group is measured with Gini or with entropy: zero if it is pure, largest if the classes are even.
- A question is worth as much as the mean disorder falls; with two classes the Gini gain is $2a(1-a)(q-r)^2$.
- The choice is greedy: a zero gain now may hide a large gain later.
- With many thresholds to try, a small gain may come from chance.
:::

**Data**: R. J. Dawson, “The ‘Unusual Episode' Data Revisited”, *Journal of Statistics Education*, 1995.

**Before this lesson**: [Decision trees](unit:alberi-ed-ensemble-1); [Surprise and entropy](unit:entropia-e-informazione-1).

**After this lesson**: [Random forests](unit:alberi-ed-ensemble-3).

**Further reading**: J. R. Quinlan, “Induction of Decision Trees”, *Machine Learning*, 1986; T. Hastie, R. Tibshirani, J. Friedman, *The Elements of Statistical Learning*, chapter 9.

---
unit: concorrenza-4
titolo: Parallelism and limits of speed-up
sottotitolo: How much is gained with more processors, and why a small part of work in line decides for everyone
volume: Logimachina, galaxy of computer science
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Speedup below the number of processors
A laboratory has a program that takes ten hours. It buys a machine with $64$ processors, rewrites the code so that they all work, and expects the result in less than ten minutes. It arrives after an hour and eight minutes. The processors work, the program is correct. Where have the other fifty-five gone?
:::

## The idea in words {#idea}

::: idea A lunch for a hundred
Peeling a hundred kilos of potatoes is a job that can be divided: with ten people it takes a tenth of the time. The roast stays in the oven for two hours, and with ten cooks it stays in the oven for two hours. However many hands are added, lunch comes after the roast. Before calling more people it pays to ask two things: how much work there is **in all**, and how long is the **chain** of things that can only be done one after the other.
:::

The analogy has two limits.

- In a kitchen people agree by talking. Processors do it through the [memory](unit:memoria-e-cache-4), and when they keep passing one another the same data they can go slower than a single one.
- With more cooks one can also decide to invite more people. This second question, how much **more** work is done in the same time, has a much more cheerful answer.

## The guided experiment {#esperimento}

::: previsione Limit of a sequential fraction
Five per cent of a program must necessarily be executed in line; the rest divides perfectly. How many times faster can it become, at most, with an unlimited number of processors?
( ) As much as one likes: it is enough to add more.
( ) $95$ times.
(x) $20$ times.
( ) $5$ times.
>>> esito
Even if all the rest became instantaneous, the five per cent would remain: one twentieth of the starting time. With $64$ processors we get to about $15$ times, with a thousand to less than $20$.
:::

::: laboratorio fili
{"vista":"lavori","scelte":[{"nome":"a project","mani":1,"lavori":{"A":{"dura":2,"a":[0,1]},"B":{"dura":4,"dopo":["A"],"a":[1,0]},"C":{"dura":3,"dopo":["A"],"a":[1,1]},"D":{"dura":3,"dopo":["A"],"a":[1,2]},"E":{"dura":2,"dopo":["B","C"],"a":[2,0.5]},"F":{"dura":4,"dopo":["D"],"a":[2,2]},"G":{"dura":1,"dopo":["E","F"],"a":[3,1]}}},{"nome":"split and gather","mani":2,"lavori":{"L":{"dura":1,"a":[0,1.5]},"A":{"dura":3,"dopo":["L"],"a":[1,0]},"B":{"dura":3,"dopo":["L"],"a":[1,1]},"C":{"dura":3,"dopo":["L"],"a":[1,2]},"D":{"dura":3,"dopo":["L"],"a":[1,3]},"R":{"dura":1,"dopo":["A","B","C","D"],"a":[2,1.5]}}},{"nome":"almost a chain","mani":1,"lavori":{"A":{"dura":3,"a":[0,0]},"B":{"dura":3,"dopo":["A"],"a":[1,0]},"C":{"dura":3,"dopo":["B"],"a":[2,0]},"D":{"dura":3,"dopo":["C"],"a":[3,0]},"E":{"dura":1,"dopo":["A"],"a":[1,1]},"F":{"dura":1,"dopo":["A"],"a":[2,1]}}}]}
---
In every example increase the hands until the time stops falling. How many are needed? And what do the coloured circles have in common?
:::

## The formalism {#formalismo}

Draw the jobs as nodes, with an arrow from each to those that wait for it: it is an [order](unit:insiemi-e-relazioni-4) without loops. Two numbers summarise it.

::: definizione Work and critical path
The **work** $T_1$ is the sum of all the durations, the time with a single hand. The **critical path** $T_\infty$ is the longest chain, the time with infinite hands. With $p$ hands the time is $T_p$, and the **speed-up** is $T_1/T_p$.
:::

::: legge Bounds on the execution time
If no hand stands idle when there is a job ready,

$$\max\!\left(\frac{T_1}{p},\,T_\infty\right)\;\le\;T_p\;\le\;\frac{T_1}{p}+T_\infty .$$
:::

As long as $T_1/p$ is much greater than $T_\infty$, doubling the hands almost halves the time. When the two are similar, the gain ends: the ratio $T_1/T_\infty$ says how many hands are worth having.

The simplest case is a program with a share $s$ of work in line and the rest dividing perfectly.

::: lettura Amdahl's law
{"w":462,"h":182,"items":[{"t":"text","p":[58,44],"s":"p = 1","c":"ax","size":17,"a":"end"},{"t":"poly","pts":[[74,20],[148,20],[148,56],[74,56]],"close":true,"c":"force4","w":2.6,"parte":"s"},{"t":"text","p":[111.0,44.3],"s":"s","c":"force4","size":18,"parte":"s"},{"t":"poly","pts":[[150,20],[450,20],[450,56],[150,56]],"close":true,"c":"force2","w":2.4,"parte":"p"},{"t":"text","p":[300.0,43.6],"s":"1 − s","c":"force2","size":16,"parte":"p"},{"t":"text","p":[58,100],"s":"p = 4","c":"ax","size":17,"a":"end"},{"t":"poly","pts":[[74,76],[148,76],[148,112],[74,112]],"close":true,"c":"force4","w":2.6,"parte":"s"},{"t":"text","p":[111.0,100.3],"s":"s","c":"force4","size":18,"parte":"s"},{"t":"poly","pts":[[150,76],[225,76],[225,112],[150,112]],"close":true,"c":"force2","w":2.4,"parte":"p"},{"t":"text","p":[187.5,99.6],"s":"(1 − s)/4","c":"force2","size":16,"parte":"p"},{"t":"text","p":[58,156],"s":"p = ∞","c":"ax","size":17,"a":"end"},{"t":"poly","pts":[[74,132],[148,132],[148,168],[74,168]],"close":true,"c":"force4","w":2.6,"parte":"s"},{"t":"text","p":[111.0,156.3],"s":"s","c":"force4","size":18,"parte":"s"},{"t":"line","p":[151,130,151,170],"c":"force2","w":3,"parte":"p"}]}
---
$$S(p)=\frac{1}{\parte{s}{s}+\parte{p}{\dfrac{1-s}{p}}}\;<\;\frac1{\parte{s}{s}}$$

[s] $s$ : the share **in line** stays the same length
[p] $\frac{1-s}{p}$ : the share that **divides** gets shorter, until it vanishes
:::

With $s=0.1$ and $p=64$ we have $S=1/(0.1+0.9/64)\approx8.8$: ten hours become an hour and eight minutes. It is the case of the laboratory.

**The other question.** Whoever buys a bigger machine usually uses it for bigger problems. If in a fixed time the share in line is $s$, and the part that divides is enlarged to keep $p$ hands busy, the work done is $s+(1-s)\,p$ times as much. With the same numbers that makes $57.7$. The two laws agree, and answer different questions.

::: approfondimento End of the growth of clock rates
For thirty years programs became faster by themselves: every new processor had a quicker clock. Around $2005$ the frequency stopped at a few billion beats per second, because the heat produced could no longer be carried away. Transistors kept doubling, and the makers used them to put more processors in the same piece. Since then a program written in line runs almost as it did then. Gene Amdahl had published his observation in $1967$, to argue that a single fast processor was worth more. In $1988$ John Gustafson, in front of a machine with $1024$ processors that sped up some computations more than a thousand times, proposed the other reading.
:::

## The proofs {#dimostrazione}

**The two limits from below.** In $T_p$ seconds $p$ hands do at most $p\,T_p$ seconds of work, so $p\,T_p\ge T_1$. And the longest chain must be travelled anyway: $T_p\ge T_\infty$. $\square$

**The limit from above.** Divide the duration into **full** instants, with all $p$ hands at work, and **sparse** ones, with at least one idle. The full instants last in all at most $T_1/p$, because each consumes $p$ units of work. In a sparse instant, if a hand is idle, no ready job is waiting: every ready job is in progress. Consider what remains to be done at that moment, and its longest chain: it begins with a ready job, therefore in progress, and it shortens in step with time. The sparse instants last in all at most $T_\infty$. The sum gives the limit. $\square$

**A convenient consequence.** The two terms are each at most the **best possible** duration $T^*$, so $T_p\le2\,T^*$. Finding the perfect order is a [hard](unit:p-np-e-np-completezza-4) problem; taking the first ready job costs at most twice as much. $\square$

## Worked examples {#esempi}

::: esempio Parallel tree sum
Adding $1024$ numbers in line is a chain of $1023$ additions. Addition is [associative](unit:oggetti-e-funzioni-3), so the order can be changed: first $512$ pairs, then $256$ pairs of results, and so on.

**The work** is the same: $512+256+\dots+1=1023$ additions.

**The critical path** has become the number of levels: $\log_21024=10$.

**With $32$ hands.** The levels require $16,8,4,2$ steps and then $1$ for each of the six left: $36$ steps in all. The law promised between $1023/32\approx32$ and $32+10=42$. The speed-up is $1023/36\approx28$, and the most that can be reached with any number of hands is $1023/10\approx102$.
:::

The program hands out jobs with precedences to whoever is free, and compares the duration with the two limits.

```python A job dispatcher
from functools import cache

jobs = {"A": (2, ""), "B": (4, "A"), "C": (3, "A"), "D": (3, "A"), "E": (2, "BC"), "F": (4, "D"), "G": (1, "EF")}

@cache
def tail(x):
    """The longest chain that starts with x."""
    after = [y for y, (_, before) in jobs.items() if x in before]
    return jobs[x][0] + max(map(tail, after), default=0)

def length(p):
    end, free = {}, [0] * p
    while len(end) < len(jobs):
        ready = {
            x: max((end[y] for y in before), default=0)
            for x, (_, before) in jobs.items()
            if x not in end and all(y in end for y in before)
        }
        hand = free.index(min(free))
        now = max(free[hand], min(ready.values()))
        x = max((x for x, t in ready.items() if t <= now), key=tail)
        end[x] = free[hand] = now + jobs[x][0]
    return max(end.values())

work, chain = sum(d for d, _ in jobs.values()), max(map(tail, jobs))
print("work", work, "chain", chain)
for p in range(1, 5):
    print(p, length(p), f"{max(work / p, chain):5.1f} {work / p + chain:5.1f}")

def amdahl(s, p):
    return 1 / (s + (1 - s) / p)

print([round(amdahl(0.1, p), 2) for p in (2, 8, 64, 1024)])
>>> uscita
work 19 chain 10
1 19  19.0  29.0
2 11  10.0  19.5
3 10  10.0  16.3
4 10  10.0  14.8
[1.82, 4.71, 8.77, 9.91]
```

With three hands the critical path is reached, and the fourth stands and watches. The last line shows Amdahl's weariness: from $64$ to $1024$ processors, sixteen times as many, we go from $8.77$ to $9.91$.

## Common mistakes {#errori}

::: errore Processors added without measurement
First measure what is in line: the reading of a file, a contended [lock](unit:concorrenza-2), the gathering of the results. Halving $s$ from $0.1$ to $0.05$ doubles the limit; doubling the processors often barely grazes it.
:::

::: errore Too fine a subdivision
Entrusting a job to another thread costs a few thousand operations. If the piece contains ten, the time is spent delivering. The pieces must be large with respect to the cost of giving them away, and numerous enough to keep everyone busy.
:::

::: errore Speedup against a wrong reference
The right comparison is with the best program in line. A parallel algorithm run with $p=1$ has all the costs of dividing and none of the advantages: beating that one is easy.
:::

## Exercises {#esercizi}

::: esercizio Application of Amdahl's law [base]
A program has a share in line of $20$ per cent. (a) How much does it speed up with $4$ processors? (b) With $16$? (c) What is the limit? (d) If it lasts an hour, what is the shortest time one can hope for?
>>> soluzione
**(a)** $1/(0.2+0.8/4)=1/0.4=2.5$. **(b)** $1/(0.2+0.05)=4$.
---
**(c)** $1/0.2=5$. **(d)** A fifth of an hour: $12$ minutes, without ever reaching them.
:::

::: esercizio Total work and critical path [base]
Four jobs: A lasts $3$; B lasts $2$ and comes after A; C lasts $5$; D lasts $1$ and comes after B and C. Find $T_1$ and $T_\infty$. With two hands how long does it take?
>>> soluzione
**The two numbers.** $T_1=3+2+5+1=11$. The chains are A, B, D with $6$ and C, D with $6$: $T_\infty=6$.
---
**Two hands.** One does A and B, the other C: they finish together at $5$. Then D: $6$. It is the critical path, and a third hand would be useless.
:::

::: esercizio Sequential fraction from a measurement [medio]
With $8$ processors a program goes $4$ times faster. Assuming Amdahl's law holds, find $s$. How much will it speed up with $32$?
>>> soluzione
**The equation.** $s+\dfrac{1-s}{8}=\dfrac14$, that is $8s+1-s=2$, from which $s=\dfrac17\approx0.143$.
---
**The forecast.** $S(32)=\dfrac{1}{\frac17+\frac{6}{7\cdot32}}=\dfrac{7}{1+\frac{6}{32}}=\dfrac{224}{38}\approx5.9$. Quadrupling the processors takes us from $4$ to less than $6$; the limit is $7$.
:::

::: esercizio Amdahl's and Gustafson's laws [medio]
A weather model runs in an hour: $6$ minutes in line, $54$ of computation that divides. With $60$ processors: (a) in how long would the same model finish? (b) Keeping the hour fixed, how many times more computation could be done? (c) Why does the first answer disappoint those who want the forecast sooner, and the second cheer those who want it more precise?
>>> soluzione
**(a)** $6+54/60=6.9$ minutes: speed-up $60/6.9\approx8.7$.
---
**(b)** In $54$ minutes, $60$ processors do $60\cdot54=3240$ minutes of computation instead of $54$: the part that divides becomes $60$ times larger. In all $(6+3240)/60=54.1$ times the previous work.
---
**(c)** The minimum time is fixed by the six minutes in line. Precision grows with computation, and that can be multiplied, provided the six minutes stay six even with a larger problem.
:::

::: esercizio Unfavourable case of greedy scheduling [avanzato]
With $p$ hands we must do $p(p-1)$ jobs of $1$ and one of $p$, without precedences. (a) What is the best duration? (b) What happens if the long job is taken last? (c) Compare with the factor $2$ of the proof, and say which simple rule avoids the trouble.
>>> soluzione
**(a)** One hand does the long job, the other $p-1$ do $p$ short jobs each: in all $p(p-1)$. Duration $p$, and it is the minimum, because the long one alone lasts $p$.
---
**(b)** The short ones occupy all the hands for $p-1$ units, then the long one starts: $2p-1$. With $p=3$ they are $5$ instead of $3$.
---
**(c)** The ratio is $2-\frac1p$, as close as we like to $2$: the factor of the proof is the best possible for an arbitrary order. The rule is to take the long jobs first, or better those with the longest chain ahead, as the laboratory does. $\square$
:::

## Did you get it? {#domande}

::: domanda Maximum speedup
A share $s=0.25$ of the work is in line. What is the maximum speed-up?
( ) $25$. | One must divide by $s$, which is a fraction.
( ) $75$. | It is the percentage that divides.
(x) $4$. | A quarter of the starting time remains anyway.
:::

::: domanda Priority to the critical path
A project has work $60$ and critical path $15$. If it can be finished in $15$, at least how many hands are needed?
(x) At least $4$. | In $15$ units of time $p$ hands do at most $15p$ of work, and $60$ are needed.
( ) One is enough. | It would take $60$.
( ) At least $15$. | That is the duration: the number of hands comes from a ratio.
:::

::: domanda False sharing
A program with two threads is slower than with one. Which explanation is plausible?
( ) It is impossible: two hands always do at least as much as one. | The time to deliver and to agree counts too.
(x) The pieces are small, and delivering them costs more than doing them. | Or the two keep contending for the same data.
( ) Amdahl's law predicts slowdowns. | It predicts small gains, never losses: it leaves out the costs of dividing.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- Two numbers describe a job to be divided: how much it is in all, and how long the longest chain is.
- With $p$ hands one finishes between the greater of the two limits and their sum.
- A share $s$ in line limits the speed-up to $1/s$.
- In a fixed time much more work can be done: it is another question, with another answer.
:::

**Before this lesson**: [Message passing](unit:concorrenza-3), [Memory and performance limits](unit:memoria-e-cache-4).

**After this lesson**: [Phases of compilation](unit:compilatori-1).

**Further reading**: G. M. Amdahl, *Validity of the Single Processor Approach*, 1967; J. L. Gustafson, *Reevaluating Amdahl's Law*, 1988.

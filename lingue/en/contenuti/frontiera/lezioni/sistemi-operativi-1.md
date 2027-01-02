---
unit: sistemi-operativi-1
titolo: Processes and context switching
sottotitolo: How a machine that does one thing at a time gives the impression of doing a hundred, and who decides whose turn it is
volume: Logimachina, galaxy of computer science
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Processes and computing units
On your phone at this moment there are hundreds of programs running: the music, the messages, the clock, the notifications. The units that execute instructions are eight. The music goes on without a hitch while you scroll through the photographs. Who works at every instant, who waits, and who decides?
:::

An invisible program decides, the **operating system**. It takes the processor, lends it to one, takes it away, lends it to another, a few hundred times per second. The interesting question is by which rule. A wrong rule makes the music skip even on a very fast machine.

## The idea in words {#idea}

::: idea A single counter
At an office with one counter arrive a person with an hour-long file and three with a one-minute signature. If they are served in order of arrival, three people wait an hour for one minute. If the signatures are served first, the person with the long file waits three minutes, and the others almost nothing. The total work is identical, the average wait collapses.
:::

There is a third possibility: work on the long file for five minutes, put it aside, serve somebody else, take it up again. Nobody stands watching for an hour. It is what a computer does, with intervals of a few thousandths of a second.

The analogy has two limits.

- The clerk asks how long the file will take. An operating system does not know, and can only guess it from how the program has behaved so far.
- Putting a file aside is immediate. Interrupting a program has a cost: its registers must be saved, and the next one finds the cache full of other people's data.

## The guided experiment {#esperimento}

::: previsione Order of the jobs and mean waiting time
Three jobs arrive together and last $10$, $2$ and $2$ seconds. Served in this order, the waits before starting are $0$, $10$ and $12$: on average $7.3$. What is the average if we start with the shortest?
( ) Still $7.3$: the total work is the same.
( ) $4$
(x) $2$
( ) $0$
>>> esito
The waits become $0$, $2$ and $4$. The long job waits four seconds more than before and in any case ends at $14$. The two short ones gain ten and eight. Moving a short job ahead of a long one always does a favour larger than the harm.
:::

::: laboratorio sistema
{"vista":"turni","processi":[["A",0,8],["B",1,4],["C",2,2],["D",3,1]],"quanto":2,"cambio":0,"scelte":[{"nome":"first come","politica":"arrivo"},{"nome":"the shortest","politica":"breve"},{"nome":"least work left","politica":"resto"},{"nome":"in turns","politica":"giro"}]}
---
Four processes arrive one after the other. For every rule read the mean waiting time and the first response, that is how long passes before a process begins. Which rule wins on one, and which on the other? In the last example lengthen the turns up to $8$: which rule do you go back to?
:::

No rule wins everywhere. "Least work left" has the smallest mean waiting time, $2.75$ against $7$. With turns nobody waits long before starting, and the final account gets a little worse. With very long turns we go back to serving in order of arrival.

## The formalism {#formalismo}

::: definizione Process
A **process** is a program in execution: its code, its memory, the values of its registers, its open files. At every instant it is in one of three states: **running**, **ready**, if it lacks only the processor, or **waiting** for something else, such as a key or a datum from disk.
:::

The system takes back the processor on three occasions: the process ends or asks for something, a device has news, or a **timer** set for the purpose goes off. The third is essential. Without it, a program with an infinite loop would hold the machine for ever.

Taking the processor away from one to give it to another is called a **context switch**: the registers of the first are saved, those of the second are loaded, and we move to its memory.

To compare the rules measures are needed. If a process arrives at $a$, begins at $s$, ends at $f$ and works for a time $d$:

| Measure | Formula | Who cares |
|---|---|---|
| total time | $f-a$ | whoever waits for a result |
| waiting | $f-a-d$ | the time spent among the ready |
| response | $s-a$ | whoever sits in front of a screen |

::: lettura Four processes, three rules
{"w":420,"h":246,"items":[{"t":"text","p":[24,24],"s":"first come","c":"ax","size":15,"a":"start","parte":"a"},{"t":"poly","pts":[[25,32],[223,32],[223,60],[25,60]],"close":true,"c":"force","w":2,"parte":"a"},{"t":"text","p":[124.0,52],"s":"A","c":"force","size":16,"parte":"a"},{"t":"poly","pts":[[225,32],[323,32],[323,60],[225,60]],"close":true,"c":"force2","w":2,"parte":"a"},{"t":"text","p":[274.0,52],"s":"B","c":"force2","size":16,"parte":"a"},{"t":"poly","pts":[[325,32],[373,32],[373,60],[325,60]],"close":true,"c":"force3","w":2,"parte":"a"},{"t":"text","p":[349.0,52],"s":"C","c":"force3","size":16,"parte":"a"},{"t":"poly","pts":[[375,32],[398,32],[398,60],[375,60]],"close":true,"c":"force4","w":2,"parte":"a"},{"t":"text","p":[386.5,52],"s":"D","c":"force4","size":16,"parte":"a"},{"t":"text","p":[24,90],"s":"least work left","c":"ax","size":15,"a":"start","parte":"r"},{"t":"poly","pts":[[25,98],[48,98],[48,126],[25,126]],"close":true,"c":"force","w":2,"parte":"r"},{"t":"text","p":[36.5,118],"s":"A","c":"force","size":16,"parte":"r"},{"t":"poly","pts":[[50,98],[73,98],[73,126],[50,126]],"close":true,"c":"force2","w":2,"parte":"r"},{"t":"text","p":[61.5,118],"s":"B","c":"force2","size":16,"parte":"r"},{"t":"poly","pts":[[75,98],[123,98],[123,126],[75,126]],"close":true,"c":"force3","w":2,"parte":"r"},{"t":"text","p":[99.0,118],"s":"C","c":"force3","size":16,"parte":"r"},{"t":"poly","pts":[[125,98],[148,98],[148,126],[125,126]],"close":true,"c":"force4","w":2,"parte":"r"},{"t":"text","p":[136.5,118],"s":"D","c":"force4","size":16,"parte":"r"},{"t":"poly","pts":[[150,98],[223,98],[223,126],[150,126]],"close":true,"c":"force2","w":2,"parte":"r"},{"t":"text","p":[186.5,118],"s":"B","c":"force2","size":16,"parte":"r"},{"t":"poly","pts":[[225,98],[398,98],[398,126],[225,126]],"close":true,"c":"force","w":2,"parte":"r"},{"t":"text","p":[311.5,118],"s":"A","c":"force","size":16,"parte":"r"},{"t":"text","p":[24,156],"s":"in turns","c":"ax","size":15,"a":"start","parte":"g"},{"t":"poly","pts":[[25,164],[73,164],[73,192],[25,192]],"close":true,"c":"force","w":2,"parte":"g"},{"t":"text","p":[49.0,184],"s":"A","c":"force","size":16,"parte":"g"},{"t":"poly","pts":[[75,164],[123,164],[123,192],[75,192]],"close":true,"c":"force2","w":2,"parte":"g"},{"t":"text","p":[99.0,184],"s":"B","c":"force2","size":16,"parte":"g"},{"t":"poly","pts":[[125,164],[173,164],[173,192],[125,192]],"close":true,"c":"force3","w":2,"parte":"g"},{"t":"text","p":[149.0,184],"s":"C","c":"force3","size":16,"parte":"g"},{"t":"poly","pts":[[175,164],[223,164],[223,192],[175,192]],"close":true,"c":"force","w":2,"parte":"g"},{"t":"text","p":[199.0,184],"s":"A","c":"force","size":16,"parte":"g"},{"t":"poly","pts":[[225,164],[248,164],[248,192],[225,192]],"close":true,"c":"force4","w":2,"parte":"g"},{"t":"text","p":[236.5,184],"s":"D","c":"force4","size":16,"parte":"g"},{"t":"poly","pts":[[250,164],[298,164],[298,192],[250,192]],"close":true,"c":"force2","w":2,"parte":"g"},{"t":"text","p":[274.0,184],"s":"B","c":"force2","size":16,"parte":"g"},{"t":"poly","pts":[[300,164],[398,164],[398,192],[300,192]],"close":true,"c":"force","w":2,"parte":"g"},{"t":"text","p":[349.0,184],"s":"A","c":"force","size":16,"parte":"g"},{"t":"text","p":[24,214],"s":"0","c":"muted","size":13},{"t":"text","p":[99,214],"s":"3","c":"muted","size":13},{"t":"text","p":[174,214],"s":"6","c":"muted","size":13},{"t":"text","p":[249,214],"s":"9","c":"muted","size":13},{"t":"text","p":[324,214],"s":"12","c":"muted","size":13},{"t":"text","p":[399,214],"s":"15","c":"muted","size":13},{"t":"text","p":[210,236],"s":"arrivals: A at 0, B at 1, C at 2, D at 3","c":"muted","size":14}]}
---
$$\text{mean waiting:}\quad\parte{a}{7}\qquad\parte{r}{2.75}\qquad\parte{g}{5}$$

[a] $7$ : in order of arrival: $D$, which needs one second, waits eleven
[r] $2.75$ : least work left goes at once: $C$ and $D$ leave almost without waiting, and $A$ ends last
[g] $5$ : in turns of two seconds: all begin early, and the end comes later
:::

::: legge Response time and cost of switching
With $n$ ready processes, turns of duration $q$ and a switch costing $c$:

- each receives the processor within $(n-1)(q+c)$;
- the share of time lost in switches is $\dfrac c{q+c}$.
:::

A short turn makes the machine responsive and wastes a part of it, a long turn does the opposite. With $c$ of a few microseconds and $q$ of a few milliseconds the loss is below one per thousand.

Real systems mix the ideas. A process that often stops to wait for a key or a file is almost certainly talking to a person, and is favoured. One that always uses up its whole turn is calculating, and receives rarer and longer turns. It is a way of guessing the future from the past, as the cache does.

::: approfondimento Priority inversion on Mars Pathfinder
In July 1997 the Mars Pathfinder probe began to restart by itself, a few days after landing. On board a very important process and one of little importance took turns using the same area of data, closed by a lock. At times the second took the lock, and before giving it back was overtaken by long processes of medium importance. The most important was waiting for the lock, the lock was waiting for the last, the last was waiting for the medium ones: the order of priorities had been turned **upside down**. A watchdog saw the important process stopped for too long and restarted everything. The remedy was already provided by the system, and it was enough to switch it on from Earth: whoever holds a lock inherits the priority of the most important among those waiting for it.
:::

## The proofs {#dimostrazione}

**Shortest first is the best, if they arrive together.** Let $d_1,\dots,d_n$ be the durations in the chosen order. The $k$-th waits $d_1+\dots+d_{k-1}$. Suppose that two neighbours are in the wrong order, $d_k>d_{k+1}$, and exchange them. Those before or after wait as before. The long one waits $d_{k+1}$ more, the short one $d_k$ less: the sum falls by $d_k-d_{k+1}>0$. An order with a wrong pair can hence be improved, and the only one that resists is the increasing one. $\square$

**The turns.** In the worst case a process joins the queue just after the other $n-1$. Each uses at most $q$, followed by a switch, and then it is its turn: $(n-1)(q+c)$. In every complete step, out of $q+c$ of time, $c$ is lost. $\square$

## Worked examples {#esempi}

::: esempio Timeline of scheduling policies
$A$ arrives at $0$ with $5$ seconds of work, $B$ at $1$ with $3$, $C$ at $2$ with $1$. Find the mean waiting time serving in order of arrival and serving whoever has least left.

**In order of arrival.** $A$ from $0$ to $5$, $B$ from $5$ to $8$, $C$ from $8$ to $9$. Waits $0$, $4$, $6$: mean $3.3$.

**Least work left.** At $1$ $B$ arrives with $3$, and $A$ has $4$ left: $B$ goes. At $2$ $C$ arrives with $1$, and $B$ has $2$ left: $C$ goes until $3$, then $B$ until $5$, then $A$ until $9$.

**The waits.** $A$: $9-0-5=4$. $B$: $5-1-3=1$. $C$: $3-2-1=0$. Mean $1.7$, half.
:::

::: esempio Choice of the time slice
Fifty processes are ready and a switch costs $5$ microseconds. We want each to receive the processor within a tenth of a second, and less than $1\%$ to be lost. Which turns are suitable?

**Responsiveness.** $49(q+c)\le0.1$ s gives $q+c\le2.04$ ms, hence $q\le2.03$ ms.

**Waste.** $\tfrac c{q+c}\le0.01$ gives $q\ge99c=0.495$ ms.

**The choice.** Any value between half a millisecond and two. With five hundred ready processes the two requests would be incompatible.
:::

The program simulates three rules one second at a time, then checks on random examples that "shortest first" is really unbeatable when all arrive together.

```python Three rules and a check
import random
from itertools import permutations

def simulate(processes, rule, q=2):
    left = {n: d for n, a, d in processes}
    end, queue, line = {}, [], ""
    current, used = None, 0
    t = 0
    while len(end) < len(processes):
        queue += [n for n, a, d in processes if a == t]
        if current and rule == "left":
            queue.insert(0, current)
            current = None
        elif current and rule == "turns" and used == q:
            queue.append(current)
            current = None
        if current is None:
            current = min(queue, key=left.get) if rule == "left" else queue[0]
            queue.remove(current)
            used = 0
        line += current
        left[current] -= 1
        used += 1
        t += 1
        if left[current] == 0:
            end[current] = t
            current = None
    return line, sum(end[n] - a - d for n, a, d in processes) / len(processes)

four = [("A", 0, 8), ("B", 1, 4), ("C", 2, 2), ("D", 3, 1)]
for rule in ("arrival", "left", "turns"):
    print(rule, *simulate(four, rule))

def waiting(durations):
    return sum(sum(durations[:k]) for k in range(len(durations)))

random.seed(1)
trials = [[random.randint(1, 20) for _ in range(6)] for _ in range(100)]
print(all(waiting(sorted(p)) == min(map(waiting, permutations(p))) for p in trials))
>>> uscita
arrival AAAAAAAABBBBCCD 7.0
left ABCCDBBBAAAAAAA 2.75
turns AABBCCAADBBAAAA 5.0
True
```

The three timelines are those of the figure, with one second per letter. The last line compares the increasing order with all the $720$ possible orders, for a hundred groups of six jobs.

## Common mistakes {#errori}

::: errore Apparent simultaneity of programs
With eight units at most eight processes advance at the same instant. The others wait. Most of them wait for an event and leave the processor free: this is why so few are enough.
:::

::: errore Starvation of long jobs
If short jobs keep arriving, a long one can wait for ever. The phenomenon is called **starvation**. Systems avoid it by raising the priority of whoever has been waiting for a long time.
:::

::: errore Short time slices and overall speed
Short turns make the machine more responsive, and the total work increases, because the switches increase. A long calculation ends sooner if it is rarely interrupted.
:::

## Exercises {#esercizi}

::: esercizio Mean waiting time with two orderings [base]
Four jobs arrive together and last $6$, $3$, $8$, $1$. Calculate the mean waiting time in the given order and in the best one.
>>> soluzione
**In the given order.** $0,6,9,17$: mean $8$.
---
**In the best order.** $1,3,6,8$: waits $0,1,4,10$, mean $3.75$.
:::

::: esercizio Relative cost of a context switch [base]
A context switch costs $4$ microseconds. What share of the time is lost with turns of $1$ ms? And with turns of $20$ microseconds?
>>> soluzione
**One millisecond.** $\tfrac4{1004}\approx0.4\%$.
---
**Twenty microseconds.** $\tfrac4{24}\approx17\%$: a sixth of the machine.
:::

::: esercizio Simulation of round-robin scheduling [medio]
With turns of $2$, draw the timeline of $A$, $B$, $C$ of the example: arrivals $0,1,2$, durations $5,3,1$. If a process arrives at the same instant in which another ends its turn, the newcomer joins the queue first. What are the mean waiting and response times?
>>> soluzione
**The line.** $A$ from $0$ to $2$. In the queue there are $B$ and $C$, then $A$. $B$ from $2$ to $4$, $C$ from $4$ to $5$, $A$ from $5$ to $7$, $B$ from $7$ to $8$, $A$ from $8$ to $9$.
---
**The waits.** $A$: $9-5=4$; $B$: $8-1-3=4$; $C$: $5-2-1=2$. Mean $3.3$.
---
**The responses.** $0$, $1$, $2$: mean $1$. In order of arrival the mean response was $3.3$.
:::

::: esercizio Degree of multiprogramming [medio]
A process spends $80\%$ of its time waiting for the disk. What share of the processor stays unused if it is alone in memory? And with four equal and independent processes, if the disk serves them all without a queue? How many are needed to keep the processor busy at least $90\%$?
>>> soluzione
**One.** $80\%$ stays unused.
---
**Four.** The processor is idle if all wait together: $0.8^4\approx0.41$. It is $59\%$ busy.
---
**How many.** $0.8^n\le0.1$ gives $n\ge\ln10/\ln1.25\approx10.3$: eleven. This is why many programs are kept in memory together.
:::

::: esercizio Smith's rule [avanzato]
Every job is given an importance $w_i>0$, and we want to minimise the sum $\sum w_if_i$, where $f_i$ is the instant in which it ends. The jobs arrive together and have durations $d_i$. Find the best order and prove it with an exchange.
>>> soluzione
**The exchange.** Two neighbours $i$, then $j$, starting at $T$, contribute $w_i(T+d_i)+w_j(T+d_i+d_j)$. In the opposite order $w_j(T+d_j)+w_i(T+d_j+d_i)$.
---
**The difference.** First minus second: $w_jd_i-w_id_j$. The order $i,j$ is the best when $w_jd_i\le w_id_j$, that is $\tfrac{d_i}{w_i}\le\tfrac{d_j}{w_j}$.
---
**The rule.** Sort by increasing $d/w$: duration divided by importance. With equal weights we find "shortest first" again. Every order that violates it has two neighbours to be exchanged, hence can be improved. $\square$
:::

## Did you get it? {#domande}

::: domanda Timer interrupt and preemption
A program enters an infinite loop. Why does the computer go on responding?
( ) Because the compiler removes infinite loops. | Recognising them all is impossible, and in any case they run.
(x) Because a timer interrupts the program and gives control back to the system. | The program will have its turn again later.
( ) Because the program gives up its place when it notices. | A program in that state gives up nothing.
:::

::: domanda Policy for interactive programs
We want every program to react quickly to touches, even while a long calculation is under way. Which measure should be kept small?
( ) The total time of the calculation. | Lengthening it a little is the acceptable price.
(x) The response time. | It is what passes between the touch and the first reaction.
( ) The number of context switches. | Reducing them would lengthen precisely the wait in front of the screen.
:::

::: domanda States of a process
A process has asked for a file from the disk, which will arrive in a millisecond. In which state is it?
( ) Ready: it lacks only the processor. | It lacks a datum.
(x) Waiting: even with the processor free it would be stopped. | It will be ready again when the datum arrives.
( ) Running: it is reading the file. | It is the disk that reads, on its own.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- A process is running, ready or waiting; the system takes back the processor with a timer.
- Serving the shortest jobs first gives the minimum mean waiting time.
- Turns limit the response to $(n-1)(q+c)$ and cost a share $\tfrac c{q+c}$.
- The right rule depends on which measure matters.
:::

**Before this lesson**: [The stack and calling conventions](unit:istruzioni-e-assembly-3), [The principle of locality](unit:memoria-e-cache-1).

**After this lesson**: [Virtual memory](unit:sistemi-operativi-2).

**Further reading**: R. Arpaci-Dusseau and A. Arpaci-Dusseau, *Operating Systems: Three Easy Pieces*, the chapters on scheduling.

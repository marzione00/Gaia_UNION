---
unit: compilatori-4
titolo: Register assignment and just-in-time translation
sottotitolo: Few fast places for many names, when it pays to translate while running, and who collects what nobody uses any more
volume: Logimachina, galaxy of computer science
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Register allocation
A function uses two hundred names. The processor has sixteen registers, and reads them in the blink of an eye; everything else is in [memory](unit:memoria-e-cache-1), tens or hundreds of times farther away. Who gets the sixteen places? The compiler answers in a few thousandths of a second, for every function, and usually manages to accommodate **all two hundred**. How does it do it?
:::

## The idea in words {#idea}

::: idea The rooms of a hotel
A hotel with sixteen rooms hosts two thousand people in a year, because nobody stays all year. The receptionist looks at the **dates**: two guests can have the same room if one leaves before the other arrives. What counts is how many people are there **together** on the most crowded night, and how many pass through in all matters little. The names of a program are guests of this kind: many are born on one line and are needed until two lines later.
:::

The analogy has two limits.

- In a hotel time goes in one direction. In a program with loops time **goes round**: a name written at the bottom may be needed at the top, and the count of the most crowded night may be too optimistic.
- A guest without a room goes elsewhere. A name without a register goes to memory, and every time it is needed it must be fetched.

## The guided experiment {#esperimento}

::: previsione Minimum number of registers
The stretch `c = a + b`, `d = c * a`, `e = d - b`, `f = e + c`, `g = f * d` uses seven names. At the bottom only `g` is needed. How many registers are enough for nobody to end up in memory?
( ) Seven, one per name.
( ) Five, as many as the lines.
(x) Three.
( ) Two, because every line reads two names.
>>> esito
After the first line `a`, `b`, `c` are alive: at least three are needed. And three are enough, because at no point are four alive. When `a` has finished, `d` takes its place.
:::

::: laboratorio compilatore
{"vista":"registri","scelte":[{"nome":"seven names","codice":["c = a + b","d = c * a","e = d - b","f = e + c","g = f * d"],"escono":["g"],"registri":3},{"nome":"a chain","codice":["a = x + 1","b = a + a","c = b + 1","d = c * c","y = d + 1"],"escono":["y"],"registri":1},{"nome":"a crowd","codice":["p = a + b","q = a - b","r = c + d","s = p * q","t = r * s"],"escono":["t"],"registri":4}],"passo":0}
---
Before starting count the overlapping bars: the largest number is that of the registers needed. Check with the slider. In the third example, who is it best to send to memory if there are four registers?
:::

## The formalism {#formalismo}

From the [previous lesson](unit:compilatori-3) we know which names are alive at every point. Two names **interfere** if at some point they are alive together: they cannot share a register. We draw a [graph](unit:grafi-e-alberi-3) with a node per name and an edge for every interference.

::: definizione Assignment as colouring
Assigning $k$ registers without using the memory means colouring the interference graph with $k$ colours, so that two nodes joined by an edge have different colours.
:::

::: lettura The most crowded night
{"w":446,"h":182,"items":[{"t":"text","p":[80,48],"s":"r1","c":"force2","size":17,"a":"end"},{"t":"line","p":[92,62,432,62],"c":"muted","w":1},{"t":"text","p":[80,92],"s":"r2","c":"force","size":17,"a":"end"},{"t":"line","p":[92,106,432,106],"c":"muted","w":1},{"t":"text","p":[80,136],"s":"r3","c":"force3","size":17,"a":"end"},{"t":"line","p":[92,150,432,150],"c":"muted","w":1},{"t":"poly","pts":[[92,26],[235,26],[235,58],[92,58]],"close":true,"c":"force2","w":2.4},{"t":"text","p":[163.5,47.95],"s":"a","c":"force2","size":17},{"t":"poly","pts":[[134,70],[310,70],[310,102],[134,102]],"close":true,"c":"force","w":2.4},{"t":"text","p":[222.0,91.95],"s":"b","c":"force","size":17},{"t":"poly","pts":[[176,114],[277,114],[277,146],[176,146]],"close":true,"c":"force3","w":2.4},{"t":"text","p":[226.5,135.95],"s":"c","c":"force3","size":17},{"t":"poly","pts":[[243,26],[394,26],[394,58],[243,58]],"close":true,"c":"force2","w":2.4},{"t":"text","p":[318.5,47.95],"s":"d","c":"force2","size":17},{"t":"poly","pts":[[285,114],[428,114],[428,146],[285,146]],"close":true,"c":"force3","w":2.4},{"t":"text","p":[356.5,135.95],"s":"e","c":"force3","size":17},{"t":"poly","pts":[[319,70],[411,70],[411,102],[319,102]],"close":true,"c":"force","w":2.4},{"t":"text","p":[365.0,91.95],"s":"f","c":"force","size":17},{"t":"line","p":[197.0,12,197.0,158],"c":"force4","w":2.4,"dash":"6 5","parte":"m"},{"t":"text","p":[203.0,172],"s":"three are needed here","c":"force4","size":15,"a":"start","parte":"m"}]}
---
$$\parte{m}{\max_t|V_t|}\;\le\;k$$

[m] $|V_t|$ : how many names are **alive together** at point $t$. In a stretch without jumps this maximum is also sufficient
:::

If the colours are too few, someone goes to memory: we choose one that has many neighbours and is seldom used, and the registers are enough again for the others.

**Interpreter, compiler, both.** An **interpreter** reads an instruction, understands which one it is, executes it, and starts all over again at every turn of every loop. A compiler understands only once and writes machine instructions, and translating costs. A **just-in-time** translator starts by interpreting, counts how many times it passes through each point, and translates only the hot spots.

::: legge Break-even point of translation
If interpreting costs $i$ per execution, the translated code $m<i$, and the translation $C$ once only, translating pays when the number of executions exceeds

$$n^*=\frac{C}{i-m}.$$
:::

**Who collects.** An object created during execution takes up memory as long as someone can reach it. In many languages a **garbage collector** every now and then travels the graph of the objects starting from the live names: what it has visited stays, the rest is free. It is a [visit](unit:grafi-e-alberi-3), and costs in proportion to what is alive.

::: approfondimento Self-compiling compiler
The C compiler is written in C. The first had to be born elsewhere: a minimal translator is written by hand, with it a slightly richer compiler is translated, and from then on each one translates the next. Ken Thompson, in his Turing award lecture, published in $1984$, drew a warning from this. A modified compiler can recognise when it is translating the program that checks passwords, and add a secret door to it. It can also recognise when it is translating **itself**, and add the modification to the new copy. The text of the compiler, at that point, can go back to being clean: the door is only in the translated program, and is handed down. Today remedies are sought by comparing compilers born along different paths, and with builds that anyone can redo obtaining the same bytes.
:::

## The proofs {#dimostrazione}

**In a stretch without jumps the most crowded night is enough.** Every name is written only once, so it is alive in an **interval**: from the line that writes it to the last that reads it. Let $w$ be the maximum number of overlapping intervals. We go through the lines from the top, and to every name being born we give a register that is free at that moment. When $x$ is born, the occupied registers are those of the names alive there together with it, at most $w-1$: with $w$ registers there is always a free one. Whoever dies gives theirs back. And fewer than $w$ is impossible, because at that point $w$ different registers are needed. $\square$

**With jumps the problem becomes hard.** A program with loops and choices can have as its interference graph **any** graph, and deciding whether a graph can be coloured with three colours is [NP-complete](unit:p-np-e-np-completezza-3). Compilers use a fast rule: a node with fewer than $k$ neighbours can be set aside, because when it comes back there will certainly be a free colour. This is repeated, and if only nodes with at least $k$ neighbours are left, one is set aside in hope. $\square$

**The collector never removes too much.** If the program can still use an object, it reaches it starting from a live name and following references: the visit follows the same paths and marks it. It may instead keep a reachable object that nobody will use: knowing whether it will be used is a question [without an algorithm](unit:indecidibilita-e-riduzioni-3). $\square$

## Worked examples {#esempi}

::: esempio Advantage of just-in-time translation
Interpreting a line costs $50$ nanoseconds, running it translated $2$, translating it $24$ microseconds, that is $24\,000$ nanoseconds.

**The break-even point.** $n^*=24\,000/(50-2)=500$ executions.

**A typical program.** It has $1000$ lines run once and a loop of $10$ lines run $100\,000$ times. Interpreting everything: $(1000+10^6)\cdot50\approx50$ milliseconds. Translating everything: $1010\cdot24\,000$ of translation plus $2\cdot1\,001\,000$, about $26$ milliseconds. Translating only the loop after the first $500$ turns: $50\,000$ for the thousand lines, $10\cdot500\cdot50=250\,000$ for the interpreted turns, $240\,000$ of translation, $10\cdot99\,500\cdot2=1\,990\,000$ for the rest. In all about $2.5$ milliseconds, ten times less than translating everything.

**The secret** is that almost all the time is spent in a few lines: translation is paid for where it pays off.
:::

The program assigns the registers by travelling the intervals from the top, and compares how many are needed with the most crowded night on a thousand stretches drawn at random.

```python The receptionist of the registers
import random

block = [("c", "a", "b"), ("d", "c", "a"), ("e", "d", "b"), ("f", "e", "c"), ("g", "f", "d")]

def intervals(lines, needed):
    born, dies = {}, {}
    for t, (d, *read) in enumerate(lines, start=1):
        for x in read:
            born.setdefault(x, 0)
            dies[x] = t
        born[d] = t
    for x in needed:
        dies[x] = len(lines) + 1
    return {x: (born[x], dies.get(x, born[x] + 1)) for x in born}

def assign(lives):
    place, free, active, k = {}, [], [], 0
    for x, (start, a) in sorted(lives.items(), key=lambda v: v[1]):
        for y in [y for y in active if lives[y][1] <= start]:
            active.remove(y)
            free.append(place[y])
        if not free:
            free.append(k)
            k += 1
        place[x] = free.pop()
        active.append(x)
    return place, k

def crowd(lives):
    return max(sum(start <= t < a for start, a in lives.values()) for t in range(60))

lives = intervals(block, ["g"])
print(lives)
print(assign(lives), crowd(lives))

random.seed(3)
equal = 0
for _ in range(1000):
    v = {i: (s := random.randrange(50), s + random.randrange(1, 9)) for i in range(40)}
    equal += assign(v)[1] == crowd(v)
print("registers equal to the crowd:", equal, "of 1000")
>>> uscita
{'a': (0, 2), 'b': (0, 3), 'c': (1, 4), 'd': (2, 5), 'e': (3, 4), 'f': (4, 5), 'g': (5, 6)}
({'a': 0, 'b': 1, 'c': 2, 'd': 0, 'e': 1, 'f': 1, 'g': 1}, 3) 3
registers equal to the crowd: 1000 of 1000
```

The seven names fit in three registers, and in a thousand cases the receptionist used every time exactly as many as the most crowded night asks for. It is what the proof says, and here it has been seen with numbers.

## Common mistakes {#errori}

::: errore Reuse of a variable for different purposes
Reusing the same variable for three different purposes does not help the compiler, and confuses the reader. What counts is how many names are alive together, and the compiler separates by itself the different lives of the same name.
:::

::: errore Measurement limited to the warm-up phase
The first executions are interpreted, those in the middle pay for the translation, the last ones run fast. A measurement that averages them all tells of something that never happens.
:::

::: errore Memory leaks with a garbage collector
A dictionary that remembers every request received is reachable, and therefore stays, with everything it contains. The collector frees what nobody can reach; forgetting is the job of whoever writes the program.
:::

## Exercises {#esercizi}

::: esercizio Maximum of overlapping intervals [base]
Five names live in the intervals $a:[0,4)$, $b:[1,3)$, $c:[2,6)$, $d:[4,7)$, $e:[5,8)$. How many registers are needed? Assign them.
>>> soluzione
**The crowd.** Between $2$ and $3$ there are $a,b,c$; between $5$ and $6$ there are $c,d,e$. The maximum is $3$.
---
**The assignment.** $a\to r_1$, $b\to r_2$, $c\to r_3$. At $4$ $r_1$ and $r_2$ are free: $d\to r_1$, and $e\to r_2$.
:::

::: esercizio Threshold between interpretation and translation [base]
Interpreting costs $30$, running the translated code $5$, translating $1000$. (a) Find the break-even. (b) A function is called $25$ times: what is best? (c) And $400$ times? How much is saved?
>>> soluzione
**(a)** $1000/(30-5)=40$ executions. **(b)** Interpreting: $750$ against $1000+125$.
---
**(c)** Translating: $1000+2000=3000$ against $12\,000$. $9000$ are saved, three quarters.
:::

::: esercizio Cyclic interferences and number of registers [medio]
The interference graph is a cycle of four nodes, $a\,b\,c\,d$, and there are $k=2$ registers. (a) Can the rule "set aside whoever has fewer than $k$ neighbours" be applied? (b) If $a$ is set aside in hope, what happens to the others? (c) On its return does $a$ find a colour? And if the cycle had five nodes?
>>> soluzione
**(a)** No: all have two neighbours, and $2$ is not less than $2$.
---
**(b)** With $a$ removed, the chain $b\,c\,d$ remains: the ends have one neighbour and are set aside without trouble, then the last.
---
**(c)** $b$ and $d$ have the same colour, different from $c$: one is left for $a$, and the hope was right. With five nodes the cycle is odd, two colours are not enough, and someone goes to memory.
:::

::: esercizio Reachable objects [medio]
From the live names object A is reached. A leads to B and C, C leads to A, D leads to B, E leads to F and F leads to E. (a) What does the collector free? (b) A different method counts, for every object, how many references arrive at it, and frees it when they are zero. Which objects does it free? (c) What escapes it, and why?
>>> soluzione
**(a)** A, B, C are visited. D, E, F are freed.
---
**(b)** Nothing arrives at D: it is freed, and the count of B goes down from two to one.
---
**(c)** E and F hold each other: each has one incoming reference, from the other. The count looks only at the neighbours, and to notice a detached loop one must start from the live names. Python uses both methods.
:::

::: esercizio Circular intervals and registers [avanzato]
A loop has three points, $1,2,3$, and after $3$ we go back to $1$. The name $a$ is alive in the passage from $1$ to $2$ and in that from $2$ to $3$; $b$ from $2$ to $3$ and from $3$ to $1$; $c$ from $3$ to $1$ and from $1$ to $2$. (a) How many are alive in each passage? (b) How many registers are needed, if every name must always stay in the same one? (c) Why does the proof of the intervals fail here? (d) With one extra copy, `mov`, are two registers enough?
>>> soluzione
**(a)** From $1$ to $2$: $a,c$. From $2$ to $3$: $a,b$. From $3$ to $1$: $b,c$. Always two.
---
**(b)** Every pair meets in some passage: the graph is a triangle, and three colours are needed. The most crowded night said two.
---
**(c)** There we started from the top, where nothing was alive. On a circle there is no point to begin from: whoever is assigned first may find itself next to whoever is assigned last.
---
**(d)** Yes. With two registers: $a\to r_1$, $c\to r_2$ in the first passage; then $c$ ends and $b\to r_2$; then $a$ ends and $c\to r_1$. Coming back to point $1$, $c$ is in $r_1$ and should be in $r_2$: $b$ has just ended, and a copy from $r_1$ to $r_2$ puts things right. $\square$
:::

## Did you get it? {#domande}

::: domanda Sharing of a register
When can two names stay in the same register?
( ) When they appear on different lines. | A name may be needed even on lines where it does not appear.
(x) When at no point are both needed. | One leaves before the other arrives.
( ) When they always have the same value. | Much less is enough, and in that case one of the two is superfluous.
:::

::: domanda Delay of the translation
A just-in-time translator waits until a function has been run many times. Why does it not translate it at once?
( ) Because the processor must warm up. | It is a metaphor, and it is about the counts.
(x) Because translating costs, and many functions run only once. | Below the break-even time would be lost.
( ) Because at first the function might be wrong. | Correctness has nothing to do with the choice.
:::

::: domanda Reachability and future use
An object is reachable from a live name, and the program will never use it again. What does the collector do?
(x) It keeps it. | It looks at whether it can be reached, which is a question with an answer.
( ) It stops the program with a warning. | Keeping too much is allowed, and costs only space.
( ) It frees it, because it is useless. | To know that it would have to foresee the future of the program.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- Two names alive together want different registers: assigning is colouring a graph.
- In a stretch without jumps as many registers are enough as there are live names at the most crowded point.
- Translating pays beyond $C/(i-m)$ executions: this is why the hot spots are translated.
- The collector keeps what can be reached from the live names and frees the rest.
:::

**Before this lesson**: [Code optimisation](unit:compilatori-3), [Traversals, spanning trees, colourings](unit:grafi-e-alberi-3).

**After this lesson**: [Test design and coverage](unit:test-versioni-e-progettazione-1).

**Further reading**: G. J. Chaitin and others, *Register Allocation via Coloring*, 1981; K. Thompson, *Reflections on Trusting Trust*, 1984.

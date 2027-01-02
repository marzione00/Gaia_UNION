---
unit: concorrenza-1
titolo: Race conditions
sottotitolo: When two parts of a program move forward together, the result may depend on who gets there first
volume: Logimachina, galaxy of computer science
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Lost updates of a counter
A site counts its visits with a variable. To cope with the traffic two parts of the program work together, and each does `visits = visits + 1` a hundred thousand times. At the end of the trial the counter should say $200\,000$. It says $163\,482$. Another try: $171\,095$. The line is right, nobody has changed anything, and the number is different every time. Where have the visits gone?
:::

## The idea in words {#idea}

::: idea The number on the blackboard
Two shop assistants keep the count of customers on a blackboard. One reads $17$, turns round, does the sum, comes back and writes $18$. While they were turned, the other also read $17$, and writes $18$ too. Two customers came in and the count grew by one. Each worked well. The trouble lies in the time that passes **between reading and writing**, into which the other has slipped.
:::

The analogy has two limits.

- Two assistants see each other, and by the third time they talk. Two parts of a program ignore each other completely, unless someone writes how they must agree: it is the subject of the [next lesson](unit:concorrenza-2).
- The blackboard is one, and everyone sees the same number. In a computer every processor keeps copies in its [cache](unit:memoria-e-cache-4), and without an explicit agreement a write may appear to the others late.

## The guided experiment {#esperimento}

::: previsione Number of correct interleavings
Two threads each execute three lines: read `x`, add one to the copy, write `x` back. We start from $0$, and the right result is $2$. The lines of the two can alternate in $20$ ways. In how many is the result $2$?
( ) In all of them, except some rare case.
( ) In ten, half.
( ) In six.
(x) In two.
>>> esito
The count is right only when one thread finishes its three lines before the other starts: first all of one and then the other, or vice versa. In the other $18$ interleavings both read $0$ and both write $1$. In practice the bad interleavings happen rarely, because a thread executes many lines in a row before giving way: and this is worse, because the error escapes the tests.
:::

::: laboratorio fili
{"vista":"intrecci","scelte":[{"nome":"two increments","comuni":{"x":0},"fili":[["a = x","a = a + 1","x = a"],["b = x","b = b + 1","x = b"]],"mai":null},{"nome":"two withdrawals","comuni":{"balance":100,"paid":0},"fili":[["a = balance","if a >= 80: paid = paid + 80","if a >= 80: balance = a - 80"],["b = balance","if b >= 80: paid = paid + 80","if b >= 80: balance = b - 80"]],"mai":"paid > 100"},{"nome":"the last seat","comuni":{"seats":1,"sold":0},"fili":[["a = seats","if a > 0: seats = seats - 1","if a > 0: sold = sold + 1"],["b = seats","if b > 0: seats = seats - 1","if b > 0: sold = sold + 1"]],"mai":"seats < 0"},{"nome":"three threads","comuni":{"x":0},"fili":[["a = x","x = a + 1"],["b = x","x = b + 1"],["c = x","x = c + 1"]],"mai":null}]}
---
Play the part of chance yourself: move the threads forward until the count comes out wrong. In the second example, from an account with $100$ euros, how many came out?
:::

## The formalism {#formalismo}

A **thread** is an execution that goes forward on its own. Several threads of the same program share the memory, unlike [processes](unit:sistemi-operativi-2), which live in separate houses. On a single processor they take turns; on several processors they really move together. In both cases, what can be observed is an **interleaving**: a row in which all the actions appear, those of each thread in their own order.

::: definizione Race condition
An action is **atomic** if nobody else can see it halfway. There is a **race** when two threads touch the same variable, at least one writes it, and nothing establishes who goes first. The result then depends on the interleaving.
:::

The line `x = x + 1` looks like one, and it is three actions: read, add, write. It can be seen in the [instructions](unit:istruzioni-e-assembly-2) produced by a compiler.

::: lettura A visit that gets lost
{"w":474,"h":202,"items":[{"t":"text","p":[16,45],"s":"thread 1","c":"force2","size":16,"a":"start","parte":"a"},{"t":"text","p":[16,179],"s":"thread 2","c":"force4","size":16,"a":"start","parte":"b"},{"t":"poly","pts":[[96,92],[460,92],[460,128],[96,128]],"close":true,"c":"force","w":2.2,"parte":"x"},{"t":"text","p":[84,116],"s":"x","c":"force","size":19,"a":"end","parte":"x"},{"t":"text","p":[116,116],"s":"17","c":"force","size":17,"parte":"x"},{"t":"text","p":[300,116],"s":"17","c":"force","size":17,"parte":"x"},{"t":"text","p":[356,116],"s":"18","c":"force","size":17,"parte":"x"},{"t":"text","p":[432,116],"s":"18","c":"force","size":17,"parte":"x"},{"t":"poly","pts":[[100,22],[192,22],[192,56],[100,56]],"close":true,"c":"force2","w":2.0,"parte":"a"},{"t":"text","p":[146.0,44.25],"s":"reads 17","c":"force2","size":15,"parte":"a"},{"t":"arrow","p":[146,90,146,56],"c":"force2","w":2.4,"parte":"a"},{"t":"poly","pts":[[280,22],[372,22],[372,56],[280,56]],"close":true,"c":"force2","w":2.0,"parte":"a"},{"t":"text","p":[326.0,44.25],"s":"writes 18","c":"force2","size":15,"parte":"a"},{"t":"arrow","p":[326,56,326,90],"c":"force2","w":2.4,"parte":"a"},{"t":"poly","pts":[[166,156],[258,156],[258,190],[166,190]],"close":true,"c":"force4","w":2.0,"parte":"b"},{"t":"text","p":[212.0,178.25],"s":"reads 17","c":"force4","size":15,"parte":"b"},{"t":"arrow","p":[212,130,212,156],"c":"force4","w":2.4,"parte":"b"},{"t":"poly","pts":[[350,156],[442,156],[442,190],[350,190]],"close":true,"c":"force4","w":2.0,"parte":"b"},{"t":"text","p":[396.0,178.25],"s":"writes 18","c":"force4","size":15,"parte":"b"},{"t":"arrow","p":[396,156,396,130],"c":"force4","w":2.4,"parte":"b"}]}
---
$$\parte{a}{17\to18}\qquad\parte{b}{17\to18}\qquad\Longrightarrow\qquad\parte{x}{x}=18$$

[a] $17\to18$ : **thread 1** reads, and later writes
[b] $17\to18$ : **thread 2** read before that write, and wipes it out with its own
[x] $x$ : the **shared cell** grows by one instead of two
:::

::: legge Number of interleavings
A thread of $n$ actions and one of $m$ alternate in $\binom{n+m}{n}$ ways. With $k$ threads of $n$ actions each they are $\dfrac{(kn)!}{(n!)^k}$.
:::

With two threads of three actions they are $\binom63=20$. With two of thirty they are $\binom{60}{30}\approx1.18\cdot10^{17}$. Trying them all is out of the question, and one successful test has looked at **one**.

A result is considered correct if it equals that of **some** execution in a row, one thread whole and then the other. It is the same criterion as for [transactions](unit:basi-di-dati-4).

::: approfondimento Blackout of 2003
On $14$ August $2003$ a power failure left about fifty million people in the dark between the north-eastern United States and Canada. Among the causes was a program: in the control room of an Ohio company the alarm system had stopped more than an hour before, and the operators were looking at screens that seemed quiet. After weeks of analysis a race was found between parts of the program writing into the same data structure at the same moment. The system had worked for millions of hours. The window of time in which the fault could occur was thousandths of a second, and that day the alarms were many more than usual.
:::

## The proofs {#dimostrazione}

**Counting the interleavings.** An interleaving of $n$ and $m$ actions is a row of $n+m$ places. We choose the $n$ places of the first thread; their order is forced, and so is that of the others. They are $\binom{n+m}{n}$. $\square$

**The worst case is two.** Two threads each do $n\ge2$ increments, starting from $x=0$, and every increment is a read followed by a write. The smallest possible result is $2$, however large $n$ is.

**Two can be reached.** The first reads $0$ and stops. The second does $n-1$ complete increments. The first writes $1$, wiping them out. The second begins its last increment and reads $1$. The first completes its remaining $n-1$. The second writes $1+1=2$. $\square$

**Less than two is impossible.** The very last write belongs to the last increment of one thread. Before reading, that thread has already written at least once, because $n\ge2$. Every value written is at least $1$, and once $x$ has been written it never goes back to $0$. The last read therefore finds at least $1$, and the last write puts at least $2$. $\square$

## Worked examples {#esempi}

::: esempio Simultaneous withdrawals from an account
An account has $100$ euros. Two cash machines ask together for $80$ euros. Each reads the balance, checks that it is enough, hands out the money, writes the new balance.

**In a row.** The first reads $100$, hands out, writes $20$. The second reads $20$ and refuses. $80$ out, $20$ left.

**Interleaved.** Both read $100$ before anyone writes. Both hand out. Both write $20$. $160$ out, $20$ left: the bank has lost $60$ euros beyond the balance, and the balance looks in order.

**The defect has a shape.** First one checks and then one acts, and between the two moments the answer to the check can grow old. The same happens with "if the file does not exist, create it" and with the last seat at the theatre.
:::

A generator stops at every `yield`, so it can play the part of a thread that gives up its turn. The program tries all the interleavings and counts the endings.

```python All the interleavings
from collections import Counter
from itertools import combinations

def increment(m):
    a = m["x"]
    yield
    a = a + 1
    yield
    m["x"] = a

def double(m):
    b = m["x"]
    yield
    b = 2 * b
    yield
    m["x"] = b

def endings(first, second, start, actions=3):
    tally = Counter()
    for places in combinations(range(2 * actions), actions):
        m = {"x": start}
        threads = first(m), second(m)
        for k in range(2 * actions):
            next(threads[0 if k in places else 1], None)
        tally[m["x"]] += 1
    return dict(sorted(tally.items()))

print("+1, +1  :", endings(increment, increment, 0))
print("+1, *2  :", endings(increment, double, 3))
>>> uscita
+1, +1  : {1: 18, 2: 2}
+1, *2  : {4: 9, 6: 9, 7: 1, 8: 1}
```

In the first line the right count appears twice out of twenty. In the second, from $3$, in a row we get $(3+1)\cdot2=8$ or $3\cdot2+1=7$: both are acceptable. The other eighteen interleavings give $4$ or $6$, values in which the work of one of the two has vanished.

## Common mistakes {#errori}

::: errore Atomicity attributed to a line of code
`x += 1` is one line of text and several instructions. It may happen that a language executes it whole, it is a detail of the interpreter one has at that moment, and the next version may change it.
:::

::: errore Correctness inferred from many tests
A thousand trials look at a thousand interleavings, often always the same ones. A race is ruled out by reasoning about the shared variables: who touches them, who writes them, what puts the two things in order.
:::

::: errore Pause used as a remedy
A pause of one millisecond makes the accident rarer, therefore harder to find again. The wrong program stays wrong, and slow as well.
:::

## Exercises {#esercizi}

::: esercizio Counting the interleavings [base]
In how many ways do these alternate: (a) two threads of two actions; (b) one thread of four and one of two; (c) three threads of two actions?
>>> soluzione
**(a)** $\binom42=6$. **(b)** $\binom62=15$.
---
**(c)** $6!/(2!)^3=720/8=90$.
:::

::: esercizio Outcomes of two increments [base]
Two threads each execute `read x` and then `write x + 1`, from $0$. List the six interleavings, writing 1 and 2 to say whose turn it is, and say which give $2$.
>>> soluzione
**The list.** 1122, 1212, 1221, 2112, 2121, 2211.
---
**The results.** Only 1122 and 2211 give $2$, in which the second read comes after the first write. In the other four the two reads precede both writes, and the result is $1$.
:::

::: esercizio Detection of race conditions [medio]
Two threads work on `v`, `w`, `s`. The first: `s = v + 1`, then `t = w`. The second: `w = v * 2`, then `u = s`. Every name other than `v`, `w`, `s` is private. On which variables is there a race? And if the second thread started only when the first has finished?
>>> soluzione
**`v`** is read by both and written by nobody: no race.
---
**`s`** is written by the first and read by the second: race. **`w`** is written by the second and read by the first: race.
---
**In a row.** "The second starts when the first has finished" puts every pair of actions in order. The races vanish, and with them the advantage of having two threads.
:::

::: esercizio Concurrent addition and doubling [medio]
From $x=3$, one thread does `a = x`, `a = a + 1`, `x = a`; the other `b = x`, `b = 2 * b`, `x = b`. Which endings are possible? Which are acceptable? Give an interleaving for each of the wrong values.
>>> soluzione
**In a row.** $8$ if the sum comes first, $7$ if the doubling comes first: both acceptable.
---
**Interleaved.** If both read $3$, one prepares $4$ and the other $6$, and the last to write remains: the possible endings are $4,6,7,8$.
---
**Two examples.** 121212: both read $3$, and the last to write is the second, $6$. 212121: the last is the first, $4$.
:::

::: esercizio Two increments per thread [avanzato]
Two threads each do two increments, each made of a read and a write, from $x=0$. (a) How many interleavings are there? (b) Write one that gives $2$, following the proof. (c) How many give $4$? (d) The result $1$ is impossible: where does the proof fail if each thread does a single increment?
>>> soluzione
**(a)** Four actions each: $\binom84=70$.
---
**(b)** The first reads $0$; the second reads $0$ and writes $1$; the first writes $1$; the second reads $1$; the first reads $1$ and writes $2$; the second writes $2$. In turns: 12212112.
---
**(c)** No increment must be interrupted. The whole increments are arranged in a row in $\binom42=6$ ways.
---
**(d)** The proof says "before reading, that thread has already written at least once": with a single increment this is false, and the last read may find $0$. $\square$
:::

## Did you get it? {#domande}

::: domanda Conditions for a race condition
Two threads read the same list and nobody modifies it. Is there a race?
(x) No, because a write is missing. | In whatever order they read, they see the same thing.
( ) Yes, because the list is shared. | Sharing data that stay still is harmless.
( ) It depends on how long the list is. | The length changes the duration, and the result stays the same.
:::

::: domanda Intermittent error
A program with several threads goes wrong once in ten thousand times. What is the most likely explanation?
( ) A rounding error. | Roundings repeat identically at every run.
(x) A race: few interleavings give the wrong result. | The moment at which they swap varies from one run to the next.
( ) A defect of the processor. | It happens, and it is incomparably rarer than a defect of the program.
:::

::: domanda Non-atomic check and act
Two customers buy the last ticket together, and the program checks `if seats > 0` before selling. Why can it sell two?
( ) Because `seats` becomes negative. | That is a consequence, and it comes after the sale.
(x) Because between the check and the sale the other can slip in. | Both saw a free seat, and it was true.
( ) Because the check is badly written: it needed `>=`. | With `>=` it would be worse.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- Several threads share the memory, and their actions alternate in an enormous number of ways.
- `x = x + 1` reads, computes and writes: another can slip in between.
- There is a race when two threads touch the same data, one writes, and nothing puts them in order.
- Tests look at few of them: a race is ruled out by reasoning.
:::

**Before this lesson**: [Processes and context switching](unit:sistemi-operativi-1), [Encapsulation and invariants](unit:oggetti-e-funzioni-1).

**After this lesson**: [Mutual exclusion and deadlock](unit:concorrenza-2).

**Further reading**: M. Ben-Ari, *Principles of Concurrent and Distributed Programming*, 2006; M. Herlihy, N. Shavit, *The Art of Multiprocessor Programming*, 2020.

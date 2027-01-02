---
unit: concorrenza-2
titolo: Mutual exclusion and deadlock
sottotitolo: A lock puts in line those who want to pass; two locks taken in the wrong order stop everyone
volume: Logimachina, galaxy of computer science
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Deadlock between two threads
The visit counter has been corrected: whoever wants to change it takes a key and gives it back at the end. Since then the number has been right. One Friday at two minutes past $17$ the program stops responding. No error, processor at zero per cent, memory quiet. It has not crashed: **it is waiting**. It is waiting for itself.
:::

## The idea in words {#idea}

::: idea A key on the hook
The petrol station toilet has a single key, hanging on a hook. Whoever finds it goes in, whoever does not waits: inside there is at most one person, whatever happens outside. Now imagine two rooms with two keys, and a job that wants both. Ada takes the first and goes to look for the second. Alan has taken the second and comes to look for the first. They look at each other, each with a key in hand. Nobody is wicked, nobody yields, nobody goes in.
:::

The analogy has two limits.

- The toilet key closes a real door. A lock in a program is an agreement: whoever touches the data without taking it passes undisturbed, and makes it useless for everyone.
- Two stuck people talk after a minute. Two threads wait until someone switches the program off.

## The guided experiment {#esperimento}

::: previsione Locks taken in different orders
Thread 1 takes A, then B, and releases them. Thread 2 takes B, then A, and releases them. If their actions alternate, does the program get stuck?
( ) Never: every lock is sooner or later released.
( ) Always, whatever the interleaving.
(x) Only in some interleavings.
( ) Only if the two threads start at exactly the same instant.
>>> esito
If one of the two takes both locks before the other starts, all is well. If each takes one, each waits for the other's, and the end is out of reach. The fault happens rarely, and when it happens it is final.
:::

::: laboratorio fili
{"vista":"stallo","scelte":[{"nome":"opposite orders","fili":[["take A","take B","release B","release A"],["take B","take A","release A","release B"]]},{"nome":"same order","fili":[["take A","take B","release B","release A"],["take A","take B","release B","release A"]]},{"nome":"one at a time","fili":[["take A","release A","take B","release B"],["take B","release B","take A","release A"]]}]}
---
Bring the dot to the top right going through the free squares. Then look for the corner with no exit, and see which squares certainly lead there. Why does that corner vanish with the same order?
:::

## The formalism {#formalismo}

A **lock** has two actions. `take L` goes forward if L is free, otherwise it waits; `release L` frees it. Checking and taking are a single action, guaranteed by the processor. What lies between the two is called a **critical section**.

::: definizione Mutual exclusion and deadlock
There is **mutual exclusion** when at every moment at most one thread is in the critical section. There is a **deadlock** when some threads are each waiting for something held by another of them: none will ever be able to move.
:::

With a lock around reading, adding and writing, the twenty interleavings of the [previous lesson](unit:concorrenza-1) are reduced to two, and both give the right count. The same lock must protect **every** access to that data, reads included.

::: lettura The map of two threads
{"w":424,"h":246,"items":[{"t":"poly","pts":[[92,174],[129,174],[129,211],[92,211]],"close":true,"c":"muted","w":1.3},{"t":"poly","pts":[[92,134],[129,134],[129,171],[92,171]],"close":true,"c":"muted","w":1.3},{"t":"poly","pts":[[92,94],[129,94],[129,131],[92,131]],"close":true,"c":"muted","w":1.3},{"t":"poly","pts":[[92,54],[129,54],[129,91],[92,91]],"close":true,"c":"muted","w":1.3},{"t":"poly","pts":[[92,14],[129,14],[129,51],[92,51]],"close":true,"c":"muted","w":1.3},{"t":"poly","pts":[[132,174],[169,174],[169,211],[132,211]],"close":true,"c":"muted","w":1.3},{"t":"poly","pts":[[132,134],[169,134],[169,171],[132,171]],"close":true,"c":"force","w":3,"parte":"s"},{"t":"poly","pts":[[132,94],[169,94],[169,131],[132,131]],"close":true,"c":"force4","w":2.6,"parte":"v"},{"t":"line","p":[141,103,160,122],"c":"force4","w":2.2,"parte":"v"},{"t":"line","p":[160,103,141,122],"c":"force4","w":2.2,"parte":"v"},{"t":"poly","pts":[[132,54],[169,54],[169,91],[132,91]],"close":true,"c":"muted","w":1.3},{"t":"poly","pts":[[132,14],[169,14],[169,51],[132,51]],"close":true,"c":"muted","w":1.3},{"t":"poly","pts":[[172,174],[209,174],[209,211],[172,211]],"close":true,"c":"muted","w":1.3},{"t":"poly","pts":[[172,134],[209,134],[209,171],[172,171]],"close":true,"c":"force4","w":2.6,"parte":"v"},{"t":"line","p":[181,143,200,162],"c":"force4","w":2.2,"parte":"v"},{"t":"line","p":[200,143,181,162],"c":"force4","w":2.2,"parte":"v"},{"t":"poly","pts":[[172,94],[209,94],[209,131],[172,131]],"close":true,"c":"force4","w":2.6,"parte":"v"},{"t":"line","p":[181,103,200,122],"c":"force4","w":2.2,"parte":"v"},{"t":"line","p":[200,103,181,122],"c":"force4","w":2.2,"parte":"v"},{"t":"poly","pts":[[172,54],[209,54],[209,91],[172,91]],"close":true,"c":"force4","w":2.6,"parte":"v"},{"t":"line","p":[181,63,200,82],"c":"force4","w":2.2,"parte":"v"},{"t":"line","p":[200,63,181,82],"c":"force4","w":2.2,"parte":"v"},{"t":"poly","pts":[[172,14],[209,14],[209,51],[172,51]],"close":true,"c":"muted","w":1.3},{"t":"poly","pts":[[212,174],[249,174],[249,211],[212,211]],"close":true,"c":"muted","w":1.3},{"t":"poly","pts":[[212,134],[249,134],[249,171],[212,171]],"close":true,"c":"muted","w":1.3},{"t":"poly","pts":[[212,94],[249,94],[249,131],[212,131]],"close":true,"c":"force4","w":2.6,"parte":"v"},{"t":"line","p":[221,103,240,122],"c":"force4","w":2.2,"parte":"v"},{"t":"line","p":[240,103,221,122],"c":"force4","w":2.2,"parte":"v"},{"t":"poly","pts":[[212,54],[249,54],[249,91],[212,91]],"close":true,"c":"muted","w":1.3},{"t":"poly","pts":[[212,14],[249,14],[249,51],[212,51]],"close":true,"c":"muted","w":1.3},{"t":"poly","pts":[[252,174],[289,174],[289,211],[252,211]],"close":true,"c":"muted","w":1.3},{"t":"poly","pts":[[252,134],[289,134],[289,171],[252,171]],"close":true,"c":"muted","w":1.3},{"t":"poly","pts":[[252,94],[289,94],[289,131],[252,131]],"close":true,"c":"muted","w":1.3},{"t":"poly","pts":[[252,54],[289,54],[289,91],[252,91]],"close":true,"c":"muted","w":1.3},{"t":"poly","pts":[[252,14],[289,14],[289,51],[252,51]],"close":true,"c":"muted","w":1.3},{"t":"line","p":[110.5,192.5,150.5,192.5],"c":"force3","w":2.8,"parte":"b"},{"t":"line","p":[150.5,192.5,190.5,192.5],"c":"force3","w":2.8,"parte":"b"},{"t":"line","p":[190.5,192.5,230.5,192.5],"c":"force3","w":2.8,"parte":"b"},{"t":"line","p":[230.5,192.5,270.5,192.5],"c":"force3","w":2.8,"parte":"b"},{"t":"line","p":[270.5,192.5,270.5,152.5],"c":"force3","w":2.8,"parte":"b"},{"t":"line","p":[270.5,152.5,270.5,112.5],"c":"force3","w":2.8,"parte":"b"},{"t":"line","p":[270.5,112.5,270.5,72.5],"c":"force3","w":2.8,"parte":"b"},{"t":"arrow","p":[270.5,72.5,270.5,32.5],"c":"force3","w":2.8,"parte":"b"},{"t":"arrow","p":[110.5,152.5,138.5,152.5],"c":"force","w":2.4,"parte":"s"},{"t":"text","p":[192,234],"s":"thread 1 →","c":"ax","size":16},{"t":"text","p":[84,118],"s":"thread 2 ↑","c":"ax","size":16,"a":"end"},{"t":"text","p":[312,44],"s":"forbidden","c":"force4","size":16,"a":"start","parte":"v"},{"t":"text","p":[312,110],"s":"no way out","c":"force","size":16,"a":"start","parte":"s"},{"t":"text","p":[312,176],"s":"arrives","c":"force3","size":16,"a":"start","parte":"b"}]}
---
$$\parte{v}{\text{forbidden}}\qquad\quad\parte{s}{\text{deadlock}}\qquad\quad\parte{b}{\text{end}}$$

[v] ✕ : a lock would have **two owners**, and no path goes through here
[s] ▢ : one can only go up or to the right, and both moves are **forbidden**
[b] ⟶ : a path that goes **around** the zone reaches the end
:::

::: legge Necessary conditions for deadlock
A deadlock requires four things together: resources used by one at a time; someone who holds one **while** waiting for another; no way of snatching it away; a **closed loop** of waits. One fewer is enough, and deadlock is impossible.

The most common remedy removes the fourth: the locks are numbered, and everyone takes them in **increasing order**.
:::

**Seeing what happened before.** To go faster, compilers and processors may swap actions of the same thread, provided it does not notice. **Another** thread may notice: it sees the "ready" sign before the data it announces. Releasing a lock and then taking it elsewhere re-establishes the order: everything the first wrote before releasing it is visible to the second after taking it.

::: approfondimento Semaphores and the dining philosophers
Edsger Dijkstra proposed in $1965$ **semaphores**, counters on which a program can wait, and in the same year he set an examination problem about computers competing for a few tape drives. Told as a dinner it became famous: five philosophers around a table, five forks, two needed to eat. If all take the one on the left, all wait for the one on the right. Coffman, Elphick and Shoshani listed the four conditions in $1971$. There is also the road without locks: processors offer a single action, "if the value I read is still here, put this one, otherwise tell me". Whoever fails reads again and retries. Nobody waits for one that has stopped, and the reasoning becomes subtler.
:::

## The proofs {#dimostrazione}

**With increasing order the loop is impossible.** The locks are numbered, and every thread takes new ones only with a number greater than all those it holds. Suppose a deadlock: $T_1$ waits for a lock held by $T_2$, $T_2$ for one held by $T_3$, and so on up to $T_k$, which waits for one held by $T_1$. Call $s_i$ the number of the lock that $T_i$ is waiting for. $T_2$ holds $s_1$ and waits for $s_2$, so $s_1<s_2$. In the same way $s_2<s_3<\dots<s_k$. Finally $T_1$ holds $s_k$ and waits for $s_1$, so $s_k<s_1$. We obtain $s_1<s_1$: a contradiction. $\square$

**Finding a deadlock that has already happened.** Draw an arrow from every waiting thread to the one that has what it needs. Every thread waits for at most one lock, so it has at most one outgoing arrow: start from one, follow the arrows, and either we arrive at someone who is working, or we pass again through a thread already seen. In the second case the loop is the deadlock. It is what a database does when it announces that a transaction has been cancelled to let the others finish. $\square$

## Worked examples {#esempi}

::: esempio Transfer with two locks
Transferring money from account $x$ to account $y$ changes two balances, and the [promise](unit:oggetti-e-funzioni-1) is that the sum stays the same. The locks of both accounts are needed.

**The naive way.** Take that of $x$, then that of $y$. Ada sends $10$ euros from $17$ to $42$ while Alan sends $20$ from $42$ to $17$. Ada has $17$ and wants $42$, Alan has $42$ and wants $17$. Deadlock.

**The orderly way.** Take first the account with the smaller number, whoever is paying. Now both start from $17$: one gets it, the other waits **empty-handed**, and whoever waits empty-handed blocks nobody.

**The forgotten case.** If $x=y$ the same lock is taken twice, and a thread may end up waiting for itself. It must be checked separately.
:::

The program protects the counter with a real lock, then seats the philosophers at the table: each in turn makes a move, taking a fork or eating and putting them down.

```python A lock and five philosophers
from threading import Lock, Thread

visits, L = 0, Lock()

def count(times):
    global visits
    for _ in range(times):
        with L:
            visits += 1

threads = [Thread(target=count, args=(100_000,)) for _ in range(2)]
for t in threads:
    t.start()
for t in threads:
    t.join()
print("visits:", visits)

def table(orders):
    """orders[i]: the two forks of philosopher i, in the order they are taken."""
    owner, held, fed = {}, [0] * len(orders), []
    while len(fed) < len(orders):
        moved = False
        for i, f in enumerate(orders):
            if i in fed:
                continue
            if held[i] == 2:
                del owner[f[0]], owner[f[1]]
                fed.append(i)
            elif f[held[i]] not in owner:
                owner[f[held[i]]] = i
                held[i] += 1
            else:
                continue
            moved = True
        if not moved:
            return f"deadlock, fed {fed}"
    return f"all fed {fed}"

left_first = [(i, (i + 1) % 5) for i in range(5)]
print("left one first :", table(left_first))
print("lowest number :", table([tuple(sorted(f)) for f in left_first]))
>>> uscita
visits: 200000
left one first : deadlock, fed []
lowest number : all fed [3, 2, 1, 0, 4]
```

In the first case every philosopher has the fork with their own number and waits for the next: a loop of five waits. In the second the last philosopher, who sits between $4$ and $0$, starts from $0$ like the first. They find it taken, wait empty-handed, and $4$ stays free for their neighbour.

## Common mistakes {#errori}

::: errore Unprotected reads
Whoever reads without a lock can see a transfer halfway, with the money gone from one account and never arrived in the other. The sum read at that moment is false, even though no data have been spoiled.
:::

::: errore Lock held during a wait
Taking the lock, downloading a page from the network and then releasing it lines the whole program up behind a slow server. Download first, and take the lock only for the time needed to update the data.
:::

::: errore Distinct locks for the same resource
If every thread creates its own lock, each has their own key and the toilet stays open. It must be the same object for all, created before the threads start.
:::

## Exercises {#esercizi}

::: esercizio Cycle in the wait-for graph [base]
P waits for a lock held by Q, Q for one held by R, S for one held by P. R is working. Is there a deadlock? And if R starts waiting for a lock held by P?
>>> soluzione
**Not now.** From S we go to P, then to Q, then to R, who is working: when it finishes, the chain dissolves from the end.
---
**Then yes.** P, Q, R form a loop. S is outside the loop, and waits forever too.
:::

::: esercizio Extent of the critical section [base]
Two counters sell tickets with the lines: 1) `n = seats`; 2) `if n > 0:`; 3) `seats = n - 1`; 4) `print_ticket()`. Which lines must be in the critical section? Printing takes two seconds: is it worth including it?
>>> soluzione
**The lines.** From 1 to 3: reading, checking and writing must be a single gesture.
---
**The printing.** Outside. Inside the lock the other counter would wait two seconds per ticket. It is enough to remember in a private name whether the sale succeeded, and print afterwards.
:::

::: esercizio Deadlock among three threads [medio]
Three threads take the locks in this order: the first A, B; the second B, C; the third C, A. (a) Describe an interleaving that leads to deadlock. (b) Taken two at a time, can they get stuck? (c) Correct it by changing a single pair.
>>> soluzione
**(a)** Each takes its first lock: A, B, C are in three hands, and each waits for the next.
---
**(b)** No. The first and the second have only B in common, and a loop between two threads needs two locks. Trying the threads in pairs would have revealed nothing.
---
**(c)** The third becomes A, C. Everyone follows alphabetical order, and the proof guarantees.
:::

::: esercizio Limit imposed by a critical section [medio]
A request lasts $10$ milliseconds, and for $2$ of these the program holds the only lock. How many requests per second can be served at most, with (a) one thread, (b) four threads, (c) eight threads, assuming enough processors? Beyond what number of threads is adding more useless?
>>> soluzione
**Two limits.** With $k$ threads at most $k\cdot100$ requests per second can be completed. Through the lock one passes every $2$ milliseconds, so at most $500$ per second.
---
**The cases.** (a) $100$. (b) $400$. (c) $\min(800,500)=500$.
---
**The meeting point.** $100k=500$ gives $k=5$. From the sixth on someone is always in the queue. Halving the critical section is worth more than doubling the threads.
:::

::: esercizio Philosophers with one free seat [avanzato]
Around the table there are $n$ forks, and at most $n-1$ philosophers at a time are allowed to sit. Each takes first the left one and then the right one, and holds the left while waiting. Prove that at least one always manages to eat. Which of the four conditions has fallen?
>>> soluzione
**Counting.** Suppose that nobody eats and that all those seated are stuck. Whoever is stuck on the left fork finds it in the hand of the neighbour on the left, who holds it as their own right one: that neighbour has two forks and is eating, against the hypothesis. So each holds the left one and waits for the right one.
---
**One seat is empty.** Those seated are at most $n-1$: someone has a free chair on their right. Their right fork is the left one of that chair, and nobody holds it. They take it and eat: a contradiction. $\square$
---
**The fallen condition.** The fourth: with one empty chair the chain of waits has a beginning and an end, and the loop stays open.
:::

## Did you get it? {#domande}

::: domanda Critical section too short
Two threads do `a = x`, then take the lock, write `x = a + 1` and release it. Is the count right?
( ) Yes, the writes happen one at a time. | The trouble was already born before, in the read.
(x) No, both may have read the same value. | The read and the write must be in the same section.
( ) It depends on who takes the lock first. | The order of the writes is irrelevant: they write the same number.
:::

::: domanda Global lock ordering
All the threads take the locks in increasing order. Why is deadlock impossible?
(x) Because along a loop of waits the numbers should grow and return to the starting point. | It is the contradiction in the proof.
( ) Because the locks are released faster. | The duration is the same.
( ) Because no thread has to wait any more. | They still wait, and sooner or later they pass.
:::

::: domanda Diagnosis of a stopped program
A program stops responding, with the processor at zero per cent. What does it suggest?
(x) A deadlock, or waiting for something that is late. | Waiting costs the processor nothing.
( ) A race. | A race gives wrong results, and the program goes on.
( ) An endless loop. | The processor would be at its maximum.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- A lock lets one thread through at a time, provided everyone uses it, even for reading.
- A deadlock is a loop of waits: each has what the next one needs.
- Always taking the locks in the same order makes the loop impossible.
- A short critical section is worth more than many threads.
:::

**Before this lesson**: [Race conditions](unit:concorrenza-1), [Transactions](unit:basi-di-dati-4).

**After this lesson**: [Message passing](unit:concorrenza-3).

**Further reading**: E. W. Dijkstra, *Cooperating Sequential Processes*, 1965; E. G. Coffman, M. J. Elphick, A. Shoshani, *System Deadlocks*, 1971.

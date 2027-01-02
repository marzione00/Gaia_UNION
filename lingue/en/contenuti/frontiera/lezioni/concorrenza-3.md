---
unit: concorrenza-3
titolo: Message passing
sottotitolo: Instead of sharing a piece of data, handing it over: queues with a number of places, and a single thread waiting for many things at once
volume: Logimachina, galaxy of computer science
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Accumulation of work in a queue
A program receives photographs and prepares their thumbnails. One thread reads them from the network, another shrinks them, and between the two there is a list in which the first puts and the second takes. At night thousands of photos arrive, faster than they can be processed. The list grows, the memory rises, and at four the operating system closes the program. And yet the list is protected, without races and without deadlocks. What is missing?
:::

## The idea in words {#idea}

::: idea The serving hatch
Between the kitchen and the dining room there is a shelf that holds six plates. The cook puts down, the waiter picks up, and neither enters the other's room. If the shelf is full the cook stops: the dining room is telling them to slow down **without saying a word**. If it is empty the waiter stops. The number of places on the shelf decides how much of one's haste can be absorbed by the other's calm.
:::

The analogy has two limits.

- A shelf necessarily has a size. A list in memory seems infinite, and this is precisely what had made it dangerous: slowing down must be asked for explicitly.
- A plate that has been handed over is elsewhere. If the message is an object that the sender keeps modifying, the two are still sharing data, and the [races](unit:concorrenza-1) come back. After handing it over, the sender must let it go.

## The guided experiment {#esperimento}

::: previsione Queue capacity and total time
The producer takes $1$ second per item, the consumer $2$. There are eight items. With one place in the queue we finish at second $17$. And with eight places?
( ) At second $9$, about half.
( ) At second $13$.
(x) Still at second $17$.
( ) Later, because the queue has to be managed.
>>> esito
The pace is set by the slower one: eight items of $2$ seconds each, plus the first second of waiting. The queue lets the producer finish earlier, and the consumer has the same work ahead. A queue absorbs **bursts**; if the difference is there every day, it simply fills up.
:::

::: laboratorio fili
{"vista":"coda","scelte":[{"nome":"bursts","produce":[1,1,1,1,6,1,1,1,1,4],"consuma":[2,2,2,2,2,2,2,2,2,2],"posti":0},{"nome":"producing is faster","produce":[1,1,1,1,1,1,1,1],"consuma":[2,2,2,2,2,2,2,2],"posti":1},{"nome":"two hard items","produce":[1,1,1,6],"consuma":[3,3,1,1],"posti":0}]}
---
In the first example increase the places one at a time. From which number on does the time stop falling? The thin lines are waits: who makes them, and when?
:::

## The formalism {#formalismo}

A **bounded queue** with $k$ places has two actions. `put` waits if the queue is full, `get` waits if it is empty. Inside there is a lock, and whoever uses the queue may ignore it: the [promise](unit:oggetti-e-funzioni-1) is that every item put in comes out exactly once, in the order in which it entered.

::: definizione Message passing
Several threads **exchange messages** when each keeps its own data to itself and communicates only through queues. A piece of data belongs to one thread at a time: whoever puts it in the queue gives it up, whoever takes it becomes its owner.
:::

Two threads separated by a queue are a **producer** and a **consumer**. The slowing down that a full queue imposes on the producer is called **backpressure**. It is the part that was missing from the photograph program: with a hundred places, the reading thread would have stopped, and the network would have waited with it.

When can item $i$ be put in? When it is ready and when item $i-k$ has left, freeing a place. And when can it be taken? When it has entered and when the consumer has finished the previous one:

$$\text{in}_i=\max(\text{ready}_i,\ \text{out}_{i-k})\qquad\text{out}_i=\max(\text{in}_i,\ \text{done}_{i-1})$$

**One thread, many waits.** Often a program spends almost all its time waiting: for the network, the disk, a person. Waiting does not require one thread each. An **event loop** is a single thread with a list of suspended jobs: it resumes one, carries it forward until it must wait again, puts it back in the list, moves to the next one that is ready.

::: lettura Waiting together, working in line
{"w":462,"h":220,"items":[{"t":"text","p":[16,178],"s":"the thread","c":"force","size":16,"a":"start","parte":"f"},{"t":"line","p":[104,190,452,190],"c":"muted","w":1.4},{"t":"text","p":[84,36],"s":"A","c":"force2","size":18,"parte":"w"},{"t":"line","p":[108,30,222.4,30],"c":"force2","w":3,"dash":"6 5","parte":"w"},{"t":"poly","pts":[[108,160],[124,160],[124,188],[108,188]],"close":true,"c":"force2","w":2.4,"parte":"f"},{"t":"poly","pts":[[222.4,160],[252.4,160],[252.4,188],[222.4,188]],"close":true,"c":"force2","w":2.4,"parte":"f"},{"t":"arrow","p":[237.4,36,237.4,156],"c":"force2","w":1.8,"parte":"f"},{"t":"text","p":[84,76],"s":"B","c":"force3","size":18,"parte":"w"},{"t":"line","p":[126.2,70,378.40000000000003,70],"c":"force3","w":3,"dash":"6 5","parte":"w"},{"t":"poly","pts":[[126.2,160],[142.2,160],[142.2,188],[126.2,188]],"close":true,"c":"force3","w":2.4,"parte":"f"},{"t":"poly","pts":[[378.40000000000003,160],[408.40000000000003,160],[408.40000000000003,188],[378.40000000000003,188]],"close":true,"c":"force3","w":2.4,"parte":"f"},{"t":"arrow","p":[393.40000000000003,76,393.40000000000003,156],"c":"force3","w":1.8,"parte":"f"},{"t":"text","p":[84,116],"s":"C","c":"force4","size":18,"parte":"w"},{"t":"line","p":[144.4,110,284.79999999999995,110],"c":"force4","w":3,"dash":"6 5","parte":"w"},{"t":"poly","pts":[[144.4,160],[160.4,160],[160.4,188],[144.4,188]],"close":true,"c":"force4","w":2.4,"parte":"f"},{"t":"poly","pts":[[284.79999999999995,160],[314.79999999999995,160],[314.79999999999995,188],[284.79999999999995,188]],"close":true,"c":"force4","w":2.4,"parte":"f"},{"t":"arrow","p":[299.79999999999995,116,299.79999999999995,156],"c":"force4","w":1.8,"parte":"f"},{"t":"text","p":[446,212],"s":"time","c":"muted","size":14,"a":"end"}]}
---
$$\parte{w}{\max(\text{waits})}\;\;\le\;\;\text{duration}\;\;\le\;\;\parte{w}{\max(\text{waits})}+\parte{f}{\sum\text{work}}$$

[w] ⋯ : the **waits** all overlap, without occupying the thread
[f] ▢ : the real **work** goes through the thread one at a time
:::

In languages with `async` and `await`, a function declares the points at which it can be suspended. Between one `await` and the next nobody can step in: the possible interleavings are few and can be seen in the text.

::: approfondimento Communicating sequential processes
In $1978$ Tony Hoare proposed a mathematics in which programs have nothing in common but the exchange of messages, and a meeting between sender and receiver is the only way of agreeing. The language Go took its **channels** from it. A few years earlier, in $1973$, Carl Hewitt and his colleagues had described **actors**, each with its own mailbox. At Ericsson, in the nineteen-eighties, Joe Armstrong and his group built on a similar idea the language Erlang for telephone exchanges: millions of light processes that share nothing, and when one fails another restarts it. Exchanges that stay in service for years come from programs written knowing that every part, sooner or later, breaks down.
:::

## The proofs {#dimostrazione}

**More places make it finish earlier, or at the same time.** Compare a queue with $k$ places and one with $k+1$, with the same durations. We show by induction on $i$ that with more places every instant, `ready`, `in`, `out`, `done`, comes earlier or at the same time. Item $i$ starts being produced when the previous one has entered, so `ready` is early or even. `in` is the maximum of `ready` and the exit of item $i-k-1$ instead of $i-k$: an earlier item, which left earlier. `out` and `done` are maxima and sums of instants already early. The maximum of smaller numbers is smaller, or equal. $\square$

**Below a certain time it is impossible to go.** The producer must in any case make all the items, and the consumer process them all after the first: the duration is at least the greater of $\sum p_i+c_n$ and $p_1+\sum c_i$. In the second example of the laboratory the latter is $1+16=17$, and it is already reached with one place. $\square$

## Worked examples {#esempi}

::: esempio Producer and consumer with a single slot
The production times are $1,1,1,6$, the consumption times $3,3,1,1$. The queue has one place.

| item | ready | in | out | done |
|---|---|---|---|---|
| 1 | 1 | 1 | 1 | 4 |
| 2 | 2 | 2 | 4 | 7 |
| 3 | 3 | 4 | 7 | 8 |
| 4 | 10 | 10 | 10 | 11 |

**The point to look at.** The third item is ready at second $3$ and finds the place occupied by the second: it enters only at $4$. The producer has lost a second, and the long item started late.

**With two places** the third enters at $3$, the fourth is ready at $9$, and we finish at $10$. The limit is $\sum p_i+c_4=9+1=10$: adding more is useless.
:::

The program is an event loop in fifteen lines. Every job is a generator: `yield s` means "wake me up in $s$ seconds". The clock is simulated, so the result is always the same.

```python An event loop
import heapq

def run(*jobs):
    now, alarms = 0, [(0, k, job) for k, job in enumerate(jobs)]
    while alarms:
        when, k, job = heapq.heappop(alarms)
        now = max(now, when)
        try:
            what, length = job.send(None)
        except StopIteration:
            continue
        print(f"{now:4}  {k}: {what}")
        if what == "compute":
            now += length
            heapq.heappush(alarms, (now, k, job))
        else:
            heapq.heappush(alarms, (now + length, k, job))
    return now

def page(network, work):
    yield "request", network
    yield "compute", work

print("finished at", run(page(20, 1), page(50, 1), page(30, 1)))
print("one by one:", 20 + 1 + 50 + 1 + 30 + 1)
>>> uscita
   0  0: request
   0  1: request
   0  2: request
  20  0: compute
  30  2: compute
  50  1: compute
finished at 51
one by one: 103
```

Three pages requested at the same instant, with waits of $20$, $50$ and $30$, are ready at $51$ instead of $103$. Everything happened in a single thread, without locks: the gain comes from having overlapped the waits. If one page required a thousand units of computation, all the others would stand still until the end.

## Common mistakes {#errori}

::: errore Unbounded queue
It works perfectly in every trial and collapses on the night when work arrives faster. The limit must be chosen, and it must be decided what to do when it is reached: make them wait, refuse with a message, throw away the oldest.
:::

::: errore Long computation in the event loop
The thread is one. If a function computes for three seconds, for three seconds no button responds and no message leaves. Long computations are entrusted to other processors, and the result comes back to the loop.
:::

::: errore Modification of data already sent
`queue.put(v)` followed by `v.append(x)` hands over a list and then changes it under the eyes of the reader. Send a copy, or an immutable value.
:::

## Exercises {#esercizi}

::: esercizio Overlapping network waits [base]
Three files require waiting for the network for $2$, $5$ and $3$ seconds. How long does it take (a) downloading them one after the other; (b) asking for them together? (c) And if after each a second of computation is needed, on a single thread?
>>> soluzione
**(a)** $2+5+3=10$ seconds. **(b)** The longest: $5$.
---
**(c)** The first is ready at $2$ and is computed until $3$; at that moment the other arrives, from $3$ to $4$; the last arrives at $5$ and ends at $6$. One after the other they would be $13$.
:::

::: esercizio Blocking of the producer and the consumer [base]
A queue has $3$ places. For each situation say who waits: (a) the queue is empty and the consumer has finished; (b) it is full and the producer has an item ready; (c) it contains $2$ items, and both have just finished their job.
>>> soluzione
**(a)** The consumer waits. **(b)** The producer waits: it is backpressure.
---
**(c)** Nobody. There is a free place and there is something to take.
:::

::: esercizio Timetable of a queue [medio]
Production $1,1,4$, consumption $2,2,2$, one place. Fill in `ready`, `in`, `out`, `done` for the three items. Would adding places make it finish earlier? And removing the queue, handing over directly?
>>> soluzione
**The first.** $1,1,1,3$. **The second.** Ready at $2$, in at $2$ because the first left at $1$, out at $3$, done at $5$.
---
**The third.** It starts at $2$, ready at $6$, in and out at $6$, done at $8$.
---
**The places.** The limit is $\sum p_i+c_3=6+2=8$: already reached. Without a queue, the second item is handed over at $3$, the third starts at $3$ and is ready at $7$: we finish at $9$.
:::

::: esercizio Little's law [medio]
In a stable system the average number of requests present is $L=\lambda W$: arrivals per second times average time spent inside. (a) A server receives $200$ requests per second, and each stays $0.15$ seconds. How many does it have inside on average? (b) A queue contains $30$ items on average, and $12$ per second leave it. How long does an item wait? (c) Why does the queue of photographs fall outside the hypotheses?
>>> soluzione
**(a)** $L=200\cdot0.15=30$ requests: if every request occupied a thread, about thirty would be needed.
---
**(b)** In a stable system as many enter as leave: $W=30/12=2.5$ seconds.
---
**(c)** The arrivals exceed the departures: the number grows without stopping, and a long-term average does not exist.
:::

::: esercizio Deadlock with message passing [avanzato]
A sends to B through a queue of one place, and B sends to A through another of one place. Each first puts two messages, then takes two. (a) What happens? (b) How many places are needed at least for it always to work? (c) Several threads are in a row, and each sends only to those after it. Whoever wants to take accepts from any queue that has something, and waits only for messages that someone will send. Prove that deadlock is impossible.
>>> soluzione
**(a)** Each puts the first message, then finds the queue full and waits for the other to take. The other is doing the same. Deadlock, without a single lock in sight.
---
**(b)** Two places per queue: each completes its sends and moves on to taking. It is also enough to give two to only one of the queues: whoever uses it finishes sending and starts emptying the other.
---
**(c)** Suppose that all those who still have work to do are stuck. If someone is stuck on a send, take the last in the row among these: it waits for room in a full queue towards a thread $F$ further on. $F$ has something to take, so a take would go forward; and being stuck on a send goes against the choice. If all are stuck on a take, the first in the row waits for a message from one even earlier, which has work to do and so would be stuck too: against the choice. In every case someone moves. $\square$
:::

## Did you get it? {#domande}

::: domanda Function of a bounded queue
The producer is on average twice as fast as the consumer. Does doubling the places in the queue solve it?
( ) Yes, provided there is a lock. | The lock protects the queue, and the pace stays the same.
(x) No, it postpones the moment when it fills up. | Faster consumption is needed, or slower production.
( ) Yes, because there is more room. | The room fills up, and we are back where we were.
:::

::: domanda Concurrent waiting with a single thread
A server with a single thread keeps ten thousand connections open. How is it possible?
( ) Every connection has its own hidden thread. | They would be ten thousand threads, and the hypothesis says one.
(x) Almost all of them are waiting, and waiting does not occupy the thread. | The thread works for those that are ready.
( ) The processor executes ten thousand instructions at a time. | It executes a handful.
:::

::: domanda Ownership of data after delivery
A thread puts a list in the queue. What may it do with it afterwards?
(x) Nothing: it belongs to whoever will take it. | It is the rule that keeps races away.
( ) Modify it, provided it takes a lock. | If a lock were needed, one might as well have shared the data from the start.
( ) Read it and modify it, because it is its own. | The changes would be seen on the other side, at any moment.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- With messages a piece of data belongs to one thread at a time, and races vanish.
- A bounded queue slows down whoever runs too fast: it absorbs bursts, and the pace is set by the slowest.
- An event loop overlaps the waits in a single thread, and a long computation stops everyone.
- Queues too can form a loop of waits.
:::

**Before this lesson**: [Mutual exclusion and deadlock](unit:concorrenza-2), [Closures and pure functions](unit:oggetti-e-funzioni-3).

**After this lesson**: [Parallelism and limits of speed-up](unit:concorrenza-4).

**Further reading**: C. A. R. Hoare, *Communicating Sequential Processes*, 1978; J. Armstrong, *Programming Erlang*, 2013.

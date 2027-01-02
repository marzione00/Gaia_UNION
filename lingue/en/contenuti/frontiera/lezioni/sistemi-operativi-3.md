---
unit: sistemi-operativi-3
titolo: Page replacement policies
sottotitolo: When memory is full some page must leave, and choosing well is an exercise in forecasting
volume: Logimachina, galaxy of computer science
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Bélády's anomaly
A technician adds memory to a machine that has little, sure of speeding it up. The pages to be loaded from disk go from nine to **ten**. He measures again: ten. The program is the same, the requests are the same, and the room has increased by a third. How is it possible?
:::

The rule that decides which page to send away is to blame. Some rules have a hidden flaw, discovered in 1969, which shows up only with certain sequences of requests. Understanding which rules are free of it is the heart of the lesson.

## The idea in words {#idea}

::: idea A table too small
You work at a table that holds three books. The bookcase is at the end of the corridor. When a fourth is needed, one of the three must be taken back. Which? Being able to read the future, the one that will be needed **latest** of all. The future is unknown, and we fall back on the past: we take back the one that has not been opened for the longest time.
:::

The corridor is long. Reading a page from disk takes about a thousand times longer than reading it from memory. This is why it pays to spend some reasoning on the choice, while in a cache, where everything is decided in a nanosecond, the rule must be very simple.

The analogy has two limits.

- A book taken back is intact. A modified page must be written back to disk before giving up its place, and leaving costs two journeys.
- Whoever is working remembers when they opened each book. Noting the time of every memory access would cost more than the access, and the system makes do with a clue.

## The guided experiment {#esperimento}

::: previsione Replacement with three frames
Memory has three empty frames. The requests $1,2,3,4,1,2,5,1,2,3,4,5$ arrive, and the page that **entered longest ago** always leaves. The page faults are nine. With four frames, how many will they be?
( ) $5$, one for every different page.
( ) $8$
( ) $9$, because the requests are the same.
(x) $10$
>>> esito
With four frames the first four requests miss, then $1$ and $2$ are found. $5$ arrives and sends out $1$, which is needed right after; $1$ sends out $2$, which is needed right after, and so on to the end: six misses in a row. The extra frame has changed **when** the pages leave, and has made them leave at the worst moment.
:::

::: laboratorio sistema
{"vista":"pagine","richieste":[1,2,3,4,1,2,5,1,2,3,4,5],"scelte":[{"nome":"the oldest, three frames","regola":"fifo","quadri":3},{"nome":"the oldest, four frames","regola":"fifo","quadri":4},{"nome":"the least recently used","regola":"lru","quadri":4},{"nome":"the clock","regola":"orologio","quadri":4},{"nome":"seeing the future","regola":"ottima","quadri":4}]}
---
Compare the first two examples and find the request where the two stories part. Then see how many faults the other rules make with four frames. How far is the best feasible rule from the one that knows the future?
:::

With four frames: the oldest $10$, the least recently used $8$, seeing the future $6$. The different pages are five, hence five faults are inevitable, and the sixth is the price of the missing frame.

## The formalism {#formalismo}

When a process touches an absent page the system: looks for a free frame; if there is none, chooses a page to send out and, if it has been modified, writes it to disk; loads the requested page; updates the tables; has the instruction that had stopped repeated. In the meantime the processor works for others.

::: definizione Replacement policies
- **The oldest** (FIFO): whoever entered longest ago leaves.
- **The least recently used** (LRU): whoever was requested furthest back in time leaves.
- **The clock**: a hand goes round the frames; it erases the mark "used recently" from whoever has it and moves on; it sends away the first without one.
- **Optimal**: whoever will be requested latest, or never again, leaves. It requires the future, and serves as a yardstick for the others.
:::

The clock rule imitates LRU with a single bit per frame, which the processor sets by itself at every access. It is the one that, with variations, almost all systems use.

::: lettura A hand that forgives once
{"w":420,"h":244,"items":[{"t":"poly","pts":[[129.0,27.0],[171.0,27.0],[171.0,65.0],[129.0,65.0]],"close":true,"c":"force","w":2.2,"parte":"p"},{"t":"text","p":[150.0,52.0],"s":"3","c":"force","size":18,"parte":"p"},{"t":"circle","p":[178.0,30.0,5],"c":"force3","parte":"v"},{"t":"poly","pts":[[183.0,30.0],[183.0,29.6],[182.9,29.1],[182.8,28.7],[182.7,28.3],[182.5,27.9],[182.3,27.5],[182.1,27.1],[181.8,26.8],[181.5,26.5],[181.2,26.2],[180.9,25.9],[180.5,25.7],[180.1,25.5],[179.7,25.3],[179.3,25.2],[178.9,25.1],[178.4,25.0],[178.0,25.0],[177.6,25.0],[177.1,25.1],[176.7,25.2],[176.3,25.3],[175.9,25.5],[175.5,25.7],[175.1,25.9],[174.8,26.2],[174.5,26.5],[174.2,26.8],[173.9,27.1],[173.7,27.5],[173.5,27.9],[173.3,28.3],[173.2,28.7],[173.1,29.1],[173.0,29.6],[173.0,30.0],[173.0,30.4],[173.1,30.9],[173.2,31.3],[173.3,31.7],[173.5,32.1],[173.7,32.5],[173.9,32.9],[174.2,33.2],[174.5,33.5],[174.8,33.8],[175.1,34.1],[175.5,34.3],[175.9,34.5],[176.3,34.7],[176.7,34.8],[177.1,34.9],[177.6,35.0],[178.0,35.0],[178.4,35.0],[178.9,34.9],[179.3,34.8],[179.7,34.7],[180.1,34.5],[180.5,34.3],[180.9,34.1],[181.2,33.8],[181.5,33.5],[181.8,33.2],[182.1,32.9],[182.3,32.5],[182.5,32.1],[182.7,31.7],[182.8,31.3],[182.9,30.9],[183.0,30.4],[183.0,30.0]],"close":true,"c":"force3","w":1.6,"parte":"v"},{"t":"poly","pts":[[196.5,66.0],[238.5,66.0],[238.5,104.0],[196.5,104.0]],"close":true,"c":"force","w":2.2,"parte":"p"},{"t":"text","p":[217.5,91.0],"s":"7","c":"force","size":18,"parte":"p"},{"t":"circle","p":[245.5,69.0,5],"c":"force3","parte":"v"},{"t":"poly","pts":[[250.5,69.0],[250.5,68.6],[250.4,68.1],[250.3,67.7],[250.2,67.3],[250.0,66.9],[249.8,66.5],[249.6,66.1],[249.3,65.8],[249.0,65.5],[248.7,65.2],[248.4,64.9],[248.0,64.7],[247.6,64.5],[247.2,64.3],[246.8,64.2],[246.4,64.1],[245.9,64.0],[245.5,64.0],[245.1,64.0],[244.6,64.1],[244.2,64.2],[243.8,64.3],[243.4,64.5],[243.0,64.7],[242.6,64.9],[242.3,65.2],[242.0,65.5],[241.7,65.8],[241.4,66.1],[241.2,66.5],[241.0,66.9],[240.8,67.3],[240.7,67.7],[240.6,68.1],[240.5,68.6],[240.5,69.0],[240.5,69.4],[240.6,69.9],[240.7,70.3],[240.8,70.7],[241.0,71.1],[241.2,71.5],[241.4,71.9],[241.7,72.2],[242.0,72.5],[242.3,72.8],[242.6,73.1],[243.0,73.3],[243.4,73.5],[243.8,73.7],[244.2,73.8],[244.6,73.9],[245.1,74.0],[245.5,74.0],[245.9,74.0],[246.4,73.9],[246.8,73.8],[247.2,73.7],[247.6,73.5],[248.0,73.3],[248.4,73.1],[248.7,72.8],[249.0,72.5],[249.3,72.2],[249.6,71.9],[249.8,71.5],[250.0,71.1],[250.2,70.7],[250.3,70.3],[250.4,69.9],[250.5,69.4],[250.5,69.0]],"close":true,"c":"force3","w":1.6,"parte":"v"},{"t":"poly","pts":[[196.5,144.0],[238.5,144.0],[238.5,182.0],[196.5,182.0]],"close":true,"c":"force4","w":2.2,"parte":"x"},{"t":"text","p":[217.5,169.0],"s":"1","c":"force4","size":18,"parte":"x"},{"t":"circle","p":[245.5,147.0,5],"c":"body","parte":"v"},{"t":"poly","pts":[[250.5,147.0],[250.5,146.6],[250.4,146.1],[250.3,145.7],[250.2,145.3],[250.0,144.9],[249.8,144.5],[249.6,144.1],[249.3,143.8],[249.0,143.5],[248.7,143.2],[248.4,142.9],[248.0,142.7],[247.6,142.5],[247.2,142.3],[246.8,142.2],[246.4,142.1],[245.9,142.0],[245.5,142.0],[245.1,142.0],[244.6,142.1],[244.2,142.2],[243.8,142.3],[243.4,142.5],[243.0,142.7],[242.6,142.9],[242.3,143.2],[242.0,143.5],[241.7,143.8],[241.4,144.1],[241.2,144.5],[241.0,144.9],[240.8,145.3],[240.7,145.7],[240.6,146.1],[240.5,146.6],[240.5,147.0],[240.5,147.4],[240.6,147.9],[240.7,148.3],[240.8,148.7],[241.0,149.1],[241.2,149.5],[241.4,149.9],[241.7,150.2],[242.0,150.5],[242.3,150.8],[242.6,151.1],[243.0,151.3],[243.4,151.5],[243.8,151.7],[244.2,151.8],[244.6,151.9],[245.1,152.0],[245.5,152.0],[245.9,152.0],[246.4,151.9],[246.8,151.8],[247.2,151.7],[247.6,151.5],[248.0,151.3],[248.4,151.1],[248.7,150.8],[249.0,150.5],[249.3,150.2],[249.6,149.9],[249.8,149.5],[250.0,149.1],[250.2,148.7],[250.3,148.3],[250.4,147.9],[250.5,147.4],[250.5,147.0]],"close":true,"c":"force3","w":1.6,"parte":"v"},{"t":"poly","pts":[[129.0,183.0],[171.0,183.0],[171.0,221.0],[129.0,221.0]],"close":true,"c":"force","w":2.2,"parte":"p"},{"t":"text","p":[150.0,208.0],"s":"9","c":"force","size":18,"parte":"p"},{"t":"circle","p":[178.0,186.0,5],"c":"force3","parte":"v"},{"t":"poly","pts":[[183.0,186.0],[183.0,185.6],[182.9,185.1],[182.8,184.7],[182.7,184.3],[182.5,183.9],[182.3,183.5],[182.1,183.1],[181.8,182.8],[181.5,182.5],[181.2,182.2],[180.9,181.9],[180.5,181.7],[180.1,181.5],[179.7,181.3],[179.3,181.2],[178.9,181.1],[178.4,181.0],[178.0,181.0],[177.6,181.0],[177.1,181.1],[176.7,181.2],[176.3,181.3],[175.9,181.5],[175.5,181.7],[175.1,181.9],[174.8,182.2],[174.5,182.5],[174.2,182.8],[173.9,183.1],[173.7,183.5],[173.5,183.9],[173.3,184.3],[173.2,184.7],[173.1,185.1],[173.0,185.6],[173.0,186.0],[173.0,186.4],[173.1,186.9],[173.2,187.3],[173.3,187.7],[173.5,188.1],[173.7,188.5],[173.9,188.9],[174.2,189.2],[174.5,189.5],[174.8,189.8],[175.1,190.1],[175.5,190.3],[175.9,190.5],[176.3,190.7],[176.7,190.8],[177.1,190.9],[177.6,191.0],[178.0,191.0],[178.4,191.0],[178.9,190.9],[179.3,190.8],[179.7,190.7],[180.1,190.5],[180.5,190.3],[180.9,190.1],[181.2,189.8],[181.5,189.5],[181.8,189.2],[182.1,188.9],[182.3,188.5],[182.5,188.1],[182.7,187.7],[182.8,187.3],[182.9,186.9],[183.0,186.4],[183.0,186.0]],"close":true,"c":"force3","w":1.6,"parte":"v"},{"t":"poly","pts":[[61.5,144.0],[103.5,144.0],[103.5,182.0],[61.5,182.0]],"close":true,"c":"force","w":2.2,"parte":"p"},{"t":"text","p":[82.5,169.0],"s":"4","c":"force","size":18,"parte":"p"},{"t":"circle","p":[110.5,147.0,5],"c":"body","parte":"v"},{"t":"poly","pts":[[115.5,147.0],[115.5,146.6],[115.4,146.1],[115.3,145.7],[115.2,145.3],[115.0,144.9],[114.8,144.5],[114.6,144.1],[114.3,143.8],[114.0,143.5],[113.7,143.2],[113.4,142.9],[113.0,142.7],[112.6,142.5],[112.2,142.3],[111.8,142.2],[111.4,142.1],[110.9,142.0],[110.5,142.0],[110.1,142.0],[109.6,142.1],[109.2,142.2],[108.8,142.3],[108.4,142.5],[108.0,142.7],[107.6,142.9],[107.3,143.2],[107.0,143.5],[106.7,143.8],[106.4,144.1],[106.2,144.5],[106.0,144.9],[105.8,145.3],[105.7,145.7],[105.6,146.1],[105.5,146.6],[105.5,147.0],[105.5,147.4],[105.6,147.9],[105.7,148.3],[105.8,148.7],[106.0,149.1],[106.2,149.5],[106.4,149.9],[106.7,150.2],[107.0,150.5],[107.3,150.8],[107.6,151.1],[108.0,151.3],[108.4,151.5],[108.8,151.7],[109.2,151.8],[109.6,151.9],[110.1,152.0],[110.5,152.0],[110.9,152.0],[111.4,151.9],[111.8,151.8],[112.2,151.7],[112.6,151.5],[113.0,151.3],[113.4,151.1],[113.7,150.8],[114.0,150.5],[114.3,150.2],[114.6,149.9],[114.8,149.5],[115.0,149.1],[115.2,148.7],[115.3,148.3],[115.4,147.9],[115.5,147.4],[115.5,147.0]],"close":true,"c":"force3","w":1.6,"parte":"v"},{"t":"poly","pts":[[61.5,66.0],[103.5,66.0],[103.5,104.0],[61.5,104.0]],"close":true,"c":"force","w":2.2,"parte":"p"},{"t":"text","p":[82.5,91.0],"s":"6","c":"force","size":18,"parte":"p"},{"t":"circle","p":[110.5,69.0,5],"c":"force3","parte":"v"},{"t":"poly","pts":[[115.5,69.0],[115.5,68.6],[115.4,68.1],[115.3,67.7],[115.2,67.3],[115.0,66.9],[114.8,66.5],[114.6,66.1],[114.3,65.8],[114.0,65.5],[113.7,65.2],[113.4,64.9],[113.0,64.7],[112.6,64.5],[112.2,64.3],[111.8,64.2],[111.4,64.1],[110.9,64.0],[110.5,64.0],[110.1,64.0],[109.6,64.1],[109.2,64.2],[108.8,64.3],[108.4,64.5],[108.0,64.7],[107.6,64.9],[107.3,65.2],[107.0,65.5],[106.7,65.8],[106.4,66.1],[106.2,66.5],[106.0,66.9],[105.8,67.3],[105.7,67.7],[105.6,68.1],[105.5,68.6],[105.5,69.0],[105.5,69.4],[105.6,69.9],[105.7,70.3],[105.8,70.7],[106.0,71.1],[106.2,71.5],[106.4,71.9],[106.7,72.2],[107.0,72.5],[107.3,72.8],[107.6,73.1],[108.0,73.3],[108.4,73.5],[108.8,73.7],[109.2,73.8],[109.6,73.9],[110.1,74.0],[110.5,74.0],[110.9,74.0],[111.4,73.9],[111.8,73.8],[112.2,73.7],[112.6,73.5],[113.0,73.3],[113.4,73.1],[113.7,72.8],[114.0,72.5],[114.3,72.2],[114.6,71.9],[114.8,71.5],[115.0,71.1],[115.2,70.7],[115.3,70.3],[115.4,69.9],[115.5,69.4],[115.5,69.0]],"close":true,"c":"force3","w":1.6,"parte":"v"},{"t":"arrow","p":[150,124,150,74],"c":"force2","w":3,"parte":"l"},{"t":"poly","pts":[[158.5,91.1],[161.2,91.9],[163.9,93.0],[166.5,94.3],[168.9,95.8],[171.3,97.5],[173.4,99.4],[175.4,101.4],[177.3,103.7],[178.9,106.1],[180.3,108.6],[181.5,111.2],[182.5,113.9],[183.2,116.7],[183.7,119.5],[184.0,122.4],[184.0,125.3],[183.7,128.2],[183.3,131.0],[182.6,133.8],[181.6,136.5]],"c":"force2","w":1.8,"dash":true,"parte":"l"},{"t":"arrow","p":[183.3,131.0,181.6,136.5],"c":"force2","w":1.8,"parte":"l"},{"t":"text","p":[270,44],"s":"the hand starts here","c":"force2","size":14,"a":"start","parte":"l"},{"t":"text","p":[270,104],"s":"mark: used recently","c":"force3","size":14,"a":"start","parte":"v"},{"t":"text","p":[270,164],"s":"the first without","c":"force4","size":14,"a":"start","parte":"x"},{"t":"text","p":[270,184],"s":"a mark leaves","c":"force4","size":14,"a":"start","parte":"x"}]}
---
$$\parte{l}{\text{hand}}:\;\parte{p}{3}\to\parte{p}{7}\to\parte{x}{1}\qquad\parte{v}{1\to0}$$

[l] hand : it resumes from where it stopped last time
[v] $1\to0$ : $3$ and $7$ have been used recently: they lose the mark and stay
[x] $1$ : the first without a mark: it leaves, and the new page enters in its place
[p] $3,7,9,4,6$ : if at the next round $3$ is still without a mark, its turn will come
:::

::: legge Effective access time
If memory answers in $t$, a page from disk costs $D$ and a fraction $p$ of the accesses misses, the mean time is $t+p\,D$. With $t=100$ ns and $D=100\,000$ ns, to stay within $10\%$ $p\le10^{-4}$ is needed: one fault every ten thousand accesses.
:::

Every program in every phase uses a group of pages, its **working set**. If it all fits, faults are very rare. If the sum of the working sets exceeds memory, each steals frames from the others, all wait for the disk, and the machine seems dead while working without pause. The remedy is to stop some of them: with fewer programs we finish sooner.

::: approfondimento László Bélády and the optimal rule
László Bélády worked at IBM in the Sixties, when making a program fit in memory was a job for specialists. In 1966 he published a comparison of the rules for leaving, and proved how good the one that knows the future is. Three years later, with Robert Nelson and Gerald Shedler, he described the sequence you have just followed. Up to then everybody took it for granted that more memory could do no harm, and nobody had thought of proving it. Later the property that gives shelter was found: a rule is safe if what it keeps in $k$ frames is always contained in what it would keep in $k+1$. LRU has it, "the oldest" does not.
:::

## The proofs {#dimostrazione}

**LRU is safe.** With $k$ frames LRU always keeps the $k$ different pages requested most recently. With $k+1$ frames it keeps those and one more. A page found with $k$ frames is found with $k+1$ too: the faults cannot increase. $\square$

**Sending away whoever is needed latest is the best.** Take any sequence of choices $S$, and the first moment in which it departs from the optimal rule: this would send away $f$, requested latest, and $S$ sends away $e$. Build $S'$, equal to $S$ up to there, which sends away $f$ and keeps $e$. From that moment the two memories differ by one page: $S'$ has $e$ where $S$ has $f$. Let $S'$ do what $S$ does, until one of these things happens.

If $S$ sends away $f$, $S'$ sends away $e$, and the memories are equal again. If $e$ is requested, $S$ has a fault and $S'$ does not; even if $S$ to load it sent out another page, $S'$ can catch up by loading $f$ in its place, with one fault at most. The request for $f$ comes after that for $e$, by the choice of $f$. Hence $S'$ has at most the faults of $S$. Repeating we arrive at the optimal rule without ever getting worse. $\square$

## Worked examples {#esempi}

::: esempio Comparison of three rules
Three frames, requests $1,2,3,1,4,2,5,1,2,3$. Count the faults with the oldest, with LRU and with the optimal rule.

**The oldest.** $1,2,3$ enter. $1$ is there. $4$ drives out $1$; $2$ is there; $5$ drives out $2$; $1$ drives out $3$; $2$ drives out $4$; $3$ drives out $5$. Faults: $8$.

**LRU.** $4$ drives out $2$; $2$ drives out $3$; $5$ drives out $1$; $1$ drives out $4$; $2$ is there; $3$ drives out $5$. Faults: $8$.

**Optimal.** $4$ drives out $3$, which is needed last; $2$ is there; $5$ drives out $4$; $1$ and $2$ are there; $3$ enters. Faults: $6$.
:::

::: esempio Thrashing
A calculation touches in a circle $1001$ pages and the frames are $1000$, with LRU. How many faults are there per round? And if the frames were $1001$? What follows for the time, with a hundred accesses per page?

**One frame short.** The page that will be needed in a moment always leaves: $1001$ faults per round.

**All inside.** After the first round, none.

**The time.** Per page, a hundred accesses of $100$ ns are $10$ microseconds; a fault adds $100$. One frame less in a thousand makes the program eleven times slower.
:::

The program compares the four rules on Bélády's sequence, then looks at random for other examples in which one more frame makes things worse.

```python Four rules compared
import random

def faults(requests, k, rule):
    inside, mark, m, l = [], {}, 0, 0
    for i, p in enumerate(requests):
        if p in inside:
            if rule == "lru":
                inside.remove(p)
                inside.append(p)
        else:
            m += 1
            if len(inside) < k:
                inside.append(p)
            elif rule == "clock":
                while mark[inside[l]]:
                    mark[inside[l]] = False
                    l = (l + 1) % k
                inside[l] = p
                l = (l + 1) % k
            else:
                if rule == "optimal":
                    later = requests[i + 1 :]
                    inside.remove(max(inside, key=lambda q: later.index(q) if q in later else 999))
                else:
                    inside.pop(0)
                inside.append(p)
        mark[p] = True
    return m

R = [1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5]
for rule in ("fifo", "clock", "lru", "optimal"):
    print(rule, [faults(R, k, rule) for k in (3, 4, 5)])

random.seed(1)
trials = [[random.randint(1, 6) for _ in range(20)] for _ in range(20000)]
for rule in ("fifo", "lru"):
    print(rule, sum(faults(p, 4, rule) > faults(p, 3, rule) for p in trials))
>>> uscita
fifo [9, 10, 5]
clock [9, 10, 5]
lru [10, 8, 5]
optimal [7, 6, 5]
fifo 13
lru 0
```

On this sequence the clock gets worse too: here every page always has the mark, and the hand reduces to "the oldest". Among twenty thousand random sequences the unlucky cases are few and they exist; for LRU they are zero, as the proof says.

## Common mistakes {#errori}

::: errore Loading age and usage age
A page loaded at the start and used at every instant is the oldest and the most precious. FIFO sends it away, LRU keeps it. The difference between the two rules is all here.
:::

::: errore Full memory interpreted as a fault
A healthy system keeps memory almost always full: what is left over hosts copies of files read recently, ready to give up their place. The symptom to watch is the number of pages going to and from the disk.
:::

::: errore Increase of the load during thrashing
When the working sets exceed memory the processor appears almost idle, and there is a temptation to give it more to do. Every extra program takes frames away from the others and increases the faults.
:::

## Exercises {#esercizi}

::: esercizio FIFO and LRU with two frames [base]
With two frames and requests $1,2,1,3,1,2$, count the faults with the oldest and with LRU.
>>> soluzione
**The oldest.** $1$, $2$ enter; $1$ is there; $3$ drives out $1$; $1$ drives out $2$; $2$ drives out $3$. Five.
---
**LRU.** $3$ drives out $2$, because $1$ is more recent; $1$ is there; $2$ drives out $3$. Four.
:::

::: esercizio Mean cost of page faults [base]
Memory answers in $80$ ns, the disk in $0.2$ ms. How long does an access last on average with one fault every $100\,000$? And one every $1000$?
>>> soluzione
**Rare.** $80+200\,000/100\,000=82$ ns.
---
**Frequent.** $80+200=280$ ns: three and a half times slower, with $99.9\%$ of accesses successful.
:::

::: esercizio Clock algorithm [medio]
Three frames, clock rule, requests $1,2,3,2,4,2,5$. A page enters with its mark on. Follow frames, marks and hand. How many faults are there?
>>> soluzione
**Up to $4$.** $1,2,3$ enter, all marked; $2$ is there. $4$ arrives: the hand erases the marks of $1$, $2$, $3$, comes back to $1$ and drives it out. Now $4$ is marked, the hand is on $2$.
---
**Then.** $2$ is there and gets its mark back. $5$ arrives: the hand forgives $2$, finds $3$ without a mark and drives it out.
---
**The count.** $1,2,3,4,5$ miss: five, the minimum possible. "The oldest" would have driven out $2$.
:::

::: esercizio Sustainable degree of multiprogramming [medio]
A machine has $16$ GiB. The system uses $2$ of them, and every program has a working set of $1.5$ GiB. How many can run together without sinking? If twelve equal ones arrive, of one hour of work each, does it pay to start them all?
>>> soluzione
**The limit.** $14/1.5=9.3$: nine.
---
**Twelve.** $18$ GiB would be needed: the faults would multiply, and one access in a thousand is enough to double the times or worse. It pays to start nine and let the others begin as they finish.
:::

::: esercizio Competitiveness of LRU [avanzato]
With $k$ frames, divide the requests into stretches: a stretch ends just before the $(k+1)$-th different page since its beginning appears. Prove that in every stretch LRU has at most $k$ faults, and that any rule, even the optimal one, has at least one for every passage from one stretch to the next. What is the conclusion?
>>> soluzione
**LRU.** A stretch contains at most $k$ different pages. A page requested in the stretch stays among the $k$ most recent until the end of the stretch, hence it misses at most once: at most $k$ faults.
---
**Anybody.** Look from the second request of a stretch to the first of the next. The first page of the stretch is in memory, and in that interval $k$ others different from it are requested. In all they are $k+1$: at least one misses.
---
**The conclusion.** LRU makes at most about $k$ times the faults of the optimal rule. The case of the circle of $k+1$ pages reaches that ratio. Without knowing the future no fixed rule can guarantee better. $\square$
:::

## Did you get it? {#domande}

::: domanda Function of the optimal rule
What is the optimal rule for, which nobody can carry out?
( ) To run very important programs. | For them too the future is unknown.
(x) To know how much margin is left for the real rules. | If LRU is close to it, looking for better is wasted effort.
( ) Nothing, it is a curiosity. | A certain minimum is a precious yardstick.
:::

::: domanda Rules subject to the anomaly
With which rule can adding one frame increase the faults?
( ) Optimal | It is the minimum for every number of frames, and with more frames it can always behave as with fewer.
( ) LRU | What it keeps in $k$ frames is contained in what it keeps in $k+1$.
(x) The oldest | It is Bélády's anomaly.
:::

::: domanda Diagnosis of a slow machine
The processor is $5\%$ used, the disk works without pause and everything is very slow. What should be done?
(x) Close some programs, or add memory. | The working sets exceed the available frames.
( ) Buy a faster processor. | It would wait for the disk even longer, in proportion.
( ) Start more programs, since the processor is free. | They would take more frames from those who already have few.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- An absent page stops the instruction, arrives from the disk, and the instruction is repeated.
- The optimal rule sends away whoever is needed latest; LRU bets that the future resembles the recent past.
- With "the oldest" more memory can give more faults; with LRU never.
- If the working sets exceed memory it pays to run fewer programs.
:::

**Before this lesson**: [Virtual memory](unit:sistemi-operativi-2).

**After this lesson**: [Process creation and safe file writing](unit:sistemi-operativi-4).

**Further reading**: L. Bélády, R. Nelson and G. Shedler, *An Anomaly in Space-Time Characteristics of Certain Programs Running in a Paging Machine*, 1969; R. Arpaci-Dusseau and A. Arpaci-Dusseau, *Operating Systems: Three Easy Pieces*.

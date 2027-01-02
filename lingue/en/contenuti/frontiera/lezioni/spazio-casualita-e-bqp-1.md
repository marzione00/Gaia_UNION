---
unit: spazio-casualita-e-bqp-1
titolo: Space complexity
sottotitolo: Time goes by only once, memory is wiped and reused. This is why it is worth much more
volume: Logimachina, galaxy of computer science
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Exhaustive game search in little memory
You want to know whether at noughts and crosses the first player can always win. You decide to look at **all** the possible games: there are $255\,168$. A friend offers you a warehouse of paper to write them on. Do you really need it? And if the game were larger, and the games a billion billion?
:::

So far we have measured algorithms in steps. Here we measure them in **cells**: how much memory they use, counting every cell only once, even if it is rewritten a thousand times.

## The idea in words {#idea}

::: idea The blackboard and the calendar
A day gone by is torn off the calendar, and that sheet is of no more use. A blackboard is wiped and reused tomorrow, all year round. With a small blackboard and much patience very long calculations are done, because every line serves many times. To look at all the games of noughts and crosses it is enough to remember **the one in progress**, at most nine moves: when it ends, we rub out the last move and try the next.
:::

The analogy has two limits.

- A small blackboard wastes time, because calculations already wiped are done again. Memory and time are traded, and the designer chooses the point.
- A finite blackboard admits a finite number of drawings. Sooner or later one is repeated, and from there the calculation goes round in circles: patience too has a limit.

## The guided experiment {#esperimento}

::: previsione Order of the quantifiers in a game
Anna wants $x$ and $y$ to be equal, Bruno wants them different. Each chooses the value of one of the two. Who wins?
( ) Always Anna.
( ) Always Bruno.
( ) Whoever chooses first.
(x) Whoever chooses last.
>>> esito
Whoever comes second sees the other's value and acts accordingly. "For every $y$ there is $x$" is true, "there is $x$ for every $y$" is false: the formula is the same, and only the order of the quantifiers changes.
:::

::: laboratorio classi
{"vista":"gioco","scelte":[{"nome":"three turns, false wins","formula":"(x | y) & (!x | z) & (y | !z)","ordine":[["E","x"],["A","y"],["E","z"]]},{"nome":"three turns, true wins","formula":"(x | !y) & (y | z) & (!y | !z)","ordine":[["E","x"],["A","y"],["E","z"]]},{"nome":"for every y there is x","formula":"x <-> y","ordine":[["A","y"],["E","x"]]},{"nome":"there is x for every y","formula":"x <-> y","ordine":[["E","x"],["A","y"]]}],"passo":0}
---
Go forward one step at a time and watch the two counters: the endings seen grow, the values to remember stay few. How many would there be, with twenty turns?
:::

## The formalism {#formalismo}

The **memory** used by a machine is the number of cells in which it writes. The input can be read again as often as we like, and its cells stay out of the count.

::: definizione Classes PSPACE and L
**PSPACE** gathers the problems decided with a memory limited by a polynomial in $n$, with no limit on time. **L** gathers those for which $c\log n$ cells are enough.
:::

With $c\log n$ cells we keep a fixed number of **positions** in the input: a few bookmarks, and nothing else.

::: legge Relations between time and space
In $t$ steps at most $t$ cells are written. With $s\ge\log n$ cells, a computation that halts lasts at most $2^{cs}$ steps. Hence

$$L\subseteq P\subseteq NP\subseteq PSPACE\subseteq EXP.$$
:::

::: lettura How many drawings a blackboard has
{"w":400,"h":156,"items":[{"t":"poly","pts":[[120,60],[164,60],[164,104],[120,104]],"close":true,"c":"force2","w":1.8,"parte":"c"},{"t":"text","p":[142.0,89.7],"s":"0","c":"force2","size":22,"parte":"c"},{"t":"poly","pts":[[164,60],[208,60],[208,104],[164,104]],"close":true,"c":"force2","w":1.8,"parte":"c"},{"t":"text","p":[186.0,89.7],"s":"1","c":"force2","size":22,"parte":"c"},{"t":"poly","pts":[[208,60],[252,60],[252,104],[208,104]],"close":true,"c":"force2","w":1.8,"parte":"c"},{"t":"text","p":[230.0,89.7],"s":"1","c":"force2","size":22,"parte":"c"},{"t":"poly","pts":[[252,60],[296,60],[296,104],[252,104]],"close":true,"c":"force2","w":1.8,"parte":"c"},{"t":"text","p":[274.0,89.7],"s":"0","c":"force2","size":22,"parte":"c"},{"t":"poly","pts":[[296,60],[340,60],[340,104],[296,104]],"close":true,"c":"force2","w":1.8,"parte":"c"},{"t":"text","p":[318.0,89.7],"s":"1","c":"force2","size":22,"parte":"c"},{"t":"poly","pts":[[340,60],[384,60],[384,104],[340,104]],"close":true,"c":"force2","w":1.8,"parte":"c"},{"t":"text","p":[362.0,89.7],"s":"0","c":"force2","size":22,"parte":"c"},{"t":"arrow","p":[274,146,274,108],"c":"force","w":2.8,"parte":"p"},{"t":"text","p":[286,142],"s":"head","c":"force","size":14,"a":"start","parte":"p"},{"t":"arrow","p":[120,44,384,44],"c":"force2","w":2},{"t":"arrow","p":[384,44,120,44],"c":"force2","w":2},{"t":"text","p":[252,32],"s":"s cells","c":"force2","size":15,"parte":"c"},{"t":"poly","pts":[[20,58],[88,58],[88,106],[20,106]],"close":true,"c":"force3","w":2.4,"parte":"q"},{"t":"text","p":[54,90],"s":"q","c":"force3","size":22,"parte":"q"},{"t":"text","p":[54,126],"s":"state","c":"force3","size":14,"parte":"q"}]}
---
$$\text{situations}=\parte{q}{|Q|}\cdot\parte{p}{s}\cdot\parte{c}{2^{s}}$$

[q] $|Q|$ : the states of the machine
[p] $s$ : the places where the head can be
[c] $2^s$ : the possible contents of $s$ cells with two symbols
:::

::: definizione Formulas with quantifiers
A formula such as $\exists x\,\forall y\,\exists z\;\varphi(x,y,z)$, with no free variables, is true or false. The **TQBF** problem asks which of the two cases holds.
:::

::: legge Completeness of TQBF
TQBF is **PSPACE-complete**: it is in PSPACE, and every problem of PSPACE reduces to it in polynomial time.
:::

The certificate of SAT is a list of values. For a game we need a **strategy**, that is an answer to every move of the other, and writing it in full can take an enormous space. This is why PSPACE is thought to be larger than NP. Nobody has proved it: it is open even whether it differs from P.

::: approfondimento Generalised geography
One says "Naples", the other must say a city beginning with S, and so on without repetitions; whoever is left without words loses. On an arbitrary atlas, knowing who wins is a PSPACE-complete problem, as are the enlarged versions of many board games. The link between time and memory has had a recent surprise. Since $1975$ it had been known how to save only a little memory with respect to time. In $2025$ Ryan Williams proved that every computation of $t$ steps, on a machine with several tapes, can be redone with about $\sqrt{t\log t}$ cells: a calculation of a million steps, with a few thousand. Memory is even more precious than was believed.
:::

## The proofs {#dimostrazione}

**From space to time.** The situation of a machine is described by the state, the place of the heads and the content of the $s$ cells. They are at most $|Q|\cdot n\cdot s\cdot k^{s}$, with $k$ symbols, that is at most $2^{cs}$ if $s\ge\log n$. If a situation is repeated, the computation goes on in the same way and runs in circles forever. So a computation that halts goes through situations that are all different. $\square$

**$NP\subseteq PSPACE$.** We try the certificates one at a time, in the same place: we write the first, let the verifier work, wipe everything, write the second. The time is exponential, the memory is that of **one** trial. $\square$

**TQBF is in PSPACE.** For $\exists x\,\psi$ we compute $\psi$ with $x$ true, note the answer in one bit, wipe the rest, and compute with $x$ false. The depth is the number $n$ of variables, and at each level we remember a value and a bit. $\square$

**Every problem of PSPACE reduces to TQBF, the idea.** As in the theorem of Cook and Levin, a situation of the machine is described with a polynomial number of variables. Let $R_i(a,b)$ be the statement "from $a$ we reach $b$ in at most $2^i$ steps". Going through a situation $m$ half-way we would have $R_i(a,b)=\exists m\,\bigl(R_{i-1}(a,m)\land R_{i-1}(m,b)\bigr)$, which doubles in length at every level. A "for every" avoids the double copy:

$$R_i(a,b)=\exists m\;\forall (u,v)\in\{(a,m),(m,b)\}\;\;R_{i-1}(u,v).$$

Now every level **adds** a fixed length. $cs$ levels are enough to reach $2^{cs}$ steps, and the formula stays polynomial. $\square$

## Worked examples {#esempi}

::: esempio Palindromes in logarithmic space
**The problem.** Deciding whether a word $n$ long is a palindrome using logarithmic memory.

**The memory.** A counter $i$ from $1$ to $n$, and one symbol. The symmetric place $n+1-i$ is found by moving and counting, with a second counter.

**The count.** For a word of a million letters every counter asks for $20$ bits: about fifty bits in all, against the million letters needed to copy it.

**The price.** For every $i$ we cross the word: about $n^2$ steps in place of $n$.
:::

The program solves noughts and crosses in the two ways: redoing the calculations each time, or writing down every position already studied.

```python Memory or time
LINES = ((0, 1, 2), (3, 4, 5), (6, 7, 8), (0, 3, 6), (1, 4, 7), (2, 5, 8), (0, 4, 8), (2, 4, 6))

def play(grid, turn, notebook=None):
    """Who wins if both play well: +1 for X, 0 nobody, -1 for O."""
    key = "".join(grid)
    if notebook is not None and key in notebook:
        return notebook[key]
    counts["positions"] += 1
    counts["memory"] = max(counts["memory"], 9 - key.count("."))
    other = "O" if turn == "X" else "X"
    if any(all(grid[k] == other for k in line) for line in LINES):
        result = 1 if other == "X" else -1
        counts["games"] += 1
    elif "." not in grid:
        result = 0
        counts["games"] += 1
    else:
        results = []
        for k in range(9):
            if grid[k] == ".":
                grid[k] = turn
                results.append(play(grid, other, notebook))
                grid[k] = "."
        result = max(results) if turn == "X" else min(results)
    if notebook is not None:
        notebook[key] = result
    return result

counts = {"positions": 0, "games": 0, "memory": 0}
print("result:", play(["."] * 9, "X"), counts)
counts = {"positions": 0, "games": 0, "memory": 0}
notebook = {}
result = play(["."] * 9, "X", notebook)
print("result:", result, "with", len(notebook), "positions written down")
>>> uscita
result: 0 {'positions': 549946, 'games': 255168, 'memory': 9}
result: 0 with 5478 positions written down
```

Noughts and crosses ends in a draw. Without a notebook we visit more than half a million positions remembering nine moves; with the notebook a hundred times fewer are visited, and they must all be kept.

## Common mistakes {#errori}

::: errore Space confused with number of writes
A thousand writes in the same cell take up one cell. Time counts the writes, space counts the different cells.
:::

::: errore Exchange of alternating quantifiers
$\forall y\,\exists x$ lets $x$ be chosen **after** seeing $y$; $\exists x\,\forall y$ asks for a single $x$ good for all. The second statement implies the first, and the converse is false.
:::

::: errore Little memory and short time
With $s$ bits we can count up to $2^s$. Twenty cells allow a million steps without ever repeating; a hundred, more steps than any computer would make.
:::

## Exercises {#esercizi}

::: esercizio Number of configurations [base]
A machine has $5$ states, a tape of $10$ cells and two symbols. After how many steps, at most, must it halt or repeat itself?
>>> soluzione
**The situations.** State, place of the head, content: $5\cdot10\cdot2^{10}=51\,200$.
---
**The conclusion.** After $51\,200$ steps, if it is still moving, some situation has already appeared twice.
:::

::: esercizio Value of quantified formulas [base]
Decide: (a) $\exists x\,\forall y\,(x\lor y)$; (b) $\forall x\,\exists y\,\bigl((x\lor y)\land(\neg x\lor\neg y)\bigr)$; (c) $\exists y\,\forall x\,\bigl((x\lor y)\land(\neg x\lor\neg y)\bigr)$.
>>> soluzione
**(a)** True: $x$ true is enough.
---
**(b)** True: the formula asks $x\ne y$, and we take $y$ opposite to $x$.
---
**(c)** False: no $y$ differs from both true and false.
:::

::: esercizio Cost of forty quantifiers [medio]
A formula has $40$ variables with alternating quantifiers, and evaluating it for fixed values costs a billionth of a second. How long does the complete visit last? And with $80$ variables? How many values are remembered?
>>> soluzione
**Forty.** $2^{40}\approx1.1\cdot10^{12}$ endings: $1100$ seconds, about $18$ minutes.
---
**Eighty.** $2^{80}\approx1.2\cdot10^{24}$: $1.2\cdot10^{15}$ seconds, about $38$ million years.
---
**The memory.** $40$ values and then $80$. It doubles, while the time is squared.
:::

::: esercizio Addition in logarithmic space [medio]
Two numbers of $n$ digits are in the input. Describe a machine that writes the sum, one digit at a time on a write-only output, with logarithmic memory. How much memory does it take for $n=1000$?
>>> soluzione
**The method.** We start from the units. A counter says which digit we are at; we read the two digits in that position, add them with the carry, write the digit and keep the new carry.
---
**The memory.** The counter (and an auxiliary one to reach the position), one digit and the carry: for $n=1000$ about $10+10+4+1=25$ bits.
:::

::: esercizio Halting with bounded memory [avanzato]
[Halting](unit:indecidibilita-e-riduzioni-2) is undecidable in general. Prove that it is decidable for the machines which, on every input $n$ long, use at most $n^2$ cells.
>>> soluzione
**The limit.** The situations are at most $T=|Q|\cdot n^2\cdot k^{n^2}$, a number computed from $M$ and $n$.
---
**The procedure.** We simulate $M$ counting the steps. If it halts within $T$, the answer is yes. If it reaches step $T+1$, a situation has been repeated: it will run forever, and the answer is no.
---
**The moral.** Undecidability comes from **unlimited** memory. A real computer has finite memory, so in theory its halting is decidable; the steps to count, however, are so many that the theory is of no help. $\square$
:::

## Did you get it? {#domande}

::: domanda Inclusion of NP in PSPACE
The certificates to try are exponentially many. Why does the memory stay polynomial?
( ) Because only some are tried. | All of them are tried: it is time that grows.
(x) Because every trial reuses the space of the previous one. | We wipe and start again.
( ) Because the certificates are compressed. | Each already has polynomial length, and one at a time is enough.
:::

::: domanda Certificates and strategies
Why is there no evident short certificate for TQBF?
(x) Because the winner must have an answer to every move of the other. | The possible moves multiply at every turn.
( ) Because the problem is undecidable. | It is decided with little memory and much patience.
( ) Because the formula is longer. | The length is the same as in SAT.
:::

::: domanda Repetition of a configuration
A deterministic machine passes twice through the same situation: same state, same heads, same tape. What happens?
( ) It is about to halt. | If it halted, it would have done so the first time.
( ) It depends on how much time has passed. | The time elapsed is not part of the situation.
(x) It will go round in circles forever. | What follows depends only on the situation, and is repeated.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- Memory is reused, so with little space very long computations can be made.
- With $s$ cells a computation that halts lasts at most $2^{cs}$ steps.
- $L\subseteq P\subseteq NP\subseteq PSPACE\subseteq EXP$.
- Saying who wins a game with alternating choices is the typical problem of PSPACE.
:::

**Before this lesson**: [The Cook-Levin theorem](unit:p-np-e-np-completezza-3), [Connectives and quantifiers](unit:logica-2).

**After this lesson**: [Probabilistic algorithms and the class BPP](unit:spazio-casualita-e-bqp-2).

**Further reading**: S. Arora, B. Barak, *Computational Complexity: A Modern Approach*, 2009; R. Williams, *Simulating Time With Square-Root Space*, 2025.

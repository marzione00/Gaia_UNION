---
unit: fondamenti-di-programmazione-1
titolo: State, assignment, control structures
sottotitolo: Names, values, choices and repetitions: how a machine follows a program, and how to follow it with a pencil
volume: Logimachina, galaxy of computer science
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Change with the fewest coins
A vending machine must give back $87$ cents using few coins. A cashier does it without thinking: one of fifty, one of twenty, and so on. Now try to dictate the procedure to somebody who carries things out to the letter, who can only compare and subtract, and who forgets everything that is not written down. Which sentences are needed? How do we say "as long as it is needed"?
:::

Three kinds of sentence are enough: "write this value next to this name", "if this is true, do that", "repeat as long as this is true". With these three ingredients any program can be written. The hard part is another: predicting what happens when the sentences act **one after the other**.

## The idea in words {#idea}

::: idea A clerk with a whiteboard
Imagine a very fast clerk with no initiative. He has a whiteboard with some names and, next to each, a value. He keeps a finger on the line to be executed. A line such as `rest = rest - 50` tells him: read the value written next to `rest`, take away fifty, erase and write the result in the same place. Then the finger moves down.
:::

The sign `=` is therefore an **order**: on the right we calculate, on the left we write. Read as an equality, `rest = rest - 50` would be absurd.

The analogy has two limits.

- The clerk sees the whole whiteboard. A line sees only the names it mentions, and whoever reads a program must reconstruct the rest.
- On the whiteboard every name has its own space. In a program two names can point to the **same** object, and then whoever changes one changes the other too: this is discussed in [Functions and problem decomposition](unit:fondamenti-di-programmazione-3).

## The guided experiment {#esperimento}

::: previsione Copy of a value
Three lines: `a = 5`, then `b = a`, then `a = 7`. What is `b` worth at the end?
( ) $7$, because `b` is equal to `a`.
(x) $5$.
( ) $12$.
( ) It depends on the machine.
>>> esito
The second line reads the value of `a` at **that** moment, $5$, and writes it next to `b`. Then it forgets where it came from. The third line changes `a` and leaves `b` as it is. A line acts once, when the finger passes over it.
:::

::: laboratorio programma
{"scelte":[{"nome":"a copied value","codice":["a = 5","b = a","a = 7","b = b + a"]},{"nome":"change in coins","codice":["rest = 87","coins = 0","for m in [50, 20, 10, 5, 2, 1]:","    while rest >= m:","        rest = rest - m","        coins = coins + 1","print(coins)"]},{"nome":"the digits of a number","codice":["n = 2026","s = 0","while n > 0:","    s = s + n % 10","    n = n // 10","print(s)"]}]}
---
Before every step write on paper which name will change and what it will be worth. In the second example, how many times is the `while` line read before moving on to the next coin? What happens if the coin of $1$ is removed and we start from $88$?
:::

The `while` line is read once more than the rounds it causes: the last reading is the one that says enough. With $87$ five coins come out, $50+20+10+5+2$. Without the coin of $1$, starting from $88$, the program ends with one cent still to be given: no sentence told it to notice.

## The formalism {#formalismo}

::: definizione State and assignment
The **state** of a program is the function $\sigma$ that associates every name with its value, together with the line on which the finger lies. The **assignment** `x = e` calculates the value $v$ of the expression $e$ in the current state and produces the state $\sigma[x\mapsto v]$: equal to $\sigma$ for all names, except $x$, which now is worth $v$.
:::

::: lettura A table in place of memory
{"w":440,"h":190,"items":[{"t":"text","p":[75.0,34],"s":"rest","c":"muted","size":15},{"t":"text","p":[165.0,34],"s":"m","c":"muted","size":15},{"t":"text","p":[255.0,34],"s":"coins","c":"muted","size":15},{"t":"poly","pts":[[30,44],[120,44],[120,78],[30,78]],"close":true,"c":"force","w":1.4,"parte":"p"},{"t":"text","p":[75.0,67],"s":"87","c":"force","size":17,"parte":"p"},{"t":"poly","pts":[[120,44],[210,44],[210,78],[120,78]],"close":true,"c":"force","w":1.4,"parte":"p"},{"t":"text","p":[165.0,67],"s":"50","c":"force","size":17,"parte":"p"},{"t":"poly","pts":[[210,44],[300,44],[300,78],[210,78]],"close":true,"c":"force","w":1.4,"parte":"p"},{"t":"text","p":[255.0,67],"s":"0","c":"force","size":17,"parte":"p"},{"t":"poly","pts":[[30,78],[120,78],[120,112],[30,112]],"close":true,"c":"force2","w":2.2,"parte":"d"},{"t":"text","p":[75.0,101],"s":"37","c":"force2","size":17,"parte":"d"},{"t":"poly","pts":[[120,78],[210,78],[210,112],[120,112]],"close":true,"c":"muted","w":1.4},{"t":"text","p":[165.0,101],"s":"50","c":"muted","size":17},{"t":"poly","pts":[[210,78],[300,78],[300,112],[210,112]],"close":true,"c":"muted","w":1.4},{"t":"text","p":[255.0,101],"s":"0","c":"muted","size":17},{"t":"poly","pts":[[30,112],[120,112],[120,146],[30,146]],"close":true,"c":"muted","w":1.4},{"t":"text","p":[75.0,135],"s":"37","c":"muted","size":17},{"t":"poly","pts":[[120,112],[210,112],[210,146],[120,146]],"close":true,"c":"muted","w":1.4},{"t":"text","p":[165.0,135],"s":"50","c":"muted","size":17},{"t":"poly","pts":[[210,112],[300,112],[300,146],[210,146]],"close":true,"c":"muted","w":1.4},{"t":"text","p":[255.0,135],"s":"1","c":"muted","size":17},{"t":"poly","pts":[[30,146],[120,146],[120,180],[30,180]],"close":true,"c":"muted","w":1.4},{"t":"text","p":[75.0,169],"s":"37","c":"muted","size":17},{"t":"poly","pts":[[120,146],[210,146],[210,180],[120,180]],"close":true,"c":"muted","w":1.4},{"t":"text","p":[165.0,169],"s":"20","c":"muted","size":17},{"t":"poly","pts":[[210,146],[300,146],[300,180],[210,180]],"close":true,"c":"muted","w":1.4},{"t":"text","p":[255.0,169],"s":"1","c":"muted","size":17},{"t":"arrow","p":[308,61.0,308,89.0],"c":"force3","w":2,"parte":"r"},{"t":"text","p":[318,82],"s":"rest = rest − m","c":"force3","size":14,"a":"start","parte":"r"},{"t":"arrow","p":[308,95.0,308,123.0],"c":"muted","w":2},{"t":"text","p":[318,116],"s":"coins = coins + 1","c":"muted","size":14,"a":"start"},{"t":"arrow","p":[308,129.0,308,157.0],"c":"muted","w":2},{"t":"text","p":[318,150],"s":"m moves on to 20","c":"muted","size":14,"a":"start"}]}
---
$$\parte{p}{\sigma}\;\xrightarrow{\;\parte{r}{\texttt{rest = rest - m}}\;}\;\parte{d}{\sigma[\text{rest}\mapsto 37]}$$

[p] $\sigma$ : the state before: `rest` is $87$, `m` is $50$, `coins` is $0$
[r] the line : on the right of $=$ the state before is read: $87-50=37$
[d] $37$ : a single box has changed; the others are copied from the row above
:::

Following a program with a pencil means filling this table: one column per name, one row per step. It is slow, and it finds almost all the mistakes of beginners.

**Sequence, choice, loop.** Two instructions one after the other compose their transformations of the state. `if` looks at a condition, true or false, and chooses which block to run. `while` looks at the condition, runs the block, and **goes back to look**. The block is what is indented below the colon.

**The loop over a list.** `for x in data` makes one round for every element, and at every round writes the element next to `x`. `range(n)` is the list $0,1,\dots,n-1$: it starts from zero and stops **before** $n$, hence it makes $n$ rounds.

::: legge Structured program theorem
Every procedure described with jumps from one line to another, however tangled, can be rewritten with sequence, choice and the `while` loop, adding at most a few more names.
:::

::: approfondimento Böhm-Jacopini theorem
In the first languages the finger could jump anywhere, with an instruction called `goto`. A program of a thousand lines became a tangle in which it was impossible to know where one had come from. In $1966$ Corrado Böhm and Giuseppe Jacopini, in Rome, proved that free jumps are superfluous: sequence, choice and loop are enough. Two years later Edsger Dijkstra wrote a letter to a journal, and the editor published it with a title that has remained famous, "Go To Statement Considered Harmful". Dijkstra's argument was about people: to understand a program one must be able to say, looking at a line, what has happened **before** getting there. With nested blocks this is possible, with arbitrary jumps it is not. Almost all the languages born later have done without `goto`.
:::

## The proofs {#dimostrazione}

**Exchanging two values with three lines.** The program is `t = a`, `a = b`, `b = t`. Let $\alpha$ and $\beta$ be the initial values. After the first line $t=\alpha$. After the second $a=\beta$, while $t$ is still $\alpha$. After the third $b=t=\alpha$. At the end $a=\beta$ and $b=\alpha$, whatever the values. $\square$

The two lines `a = b`, `b = a` alone fail: the first erases $\alpha$, and no name keeps it any more.

**The change program ends and gives everything.** For every coin $m$, the inner loop takes away $m$ as long as `rest` $\ge m$. At every round `rest` decreases by at least $1$ and stays greater than or equal to zero: the rounds are at most as many as the initial cents. When the loop of $m$ ends, `rest` $<m$. The last coin is $1$, hence at the end `rest` $<1$, that is zero. $\square$

Whether the coins are also **few** is another question, and depends on their values: it is discussed in [Greedy algorithms](unit:progettazione-di-algoritmi-1).

## Worked examples {#esempi}

::: esempio Conditions for a leap year
A year is a leap year if it is divisible by $4$, except centuries, which are leap only if divisible by $400$. Write the condition and try it on $2024$, $1900$, $2000$, $2026$.

**Translating the words.** "Divisible by $4$" is `a % 4 == 0`: the remainder of the division is zero. The double equals sign **compares**, the single one writes.

**The condition.** `(a % 4 == 0 and a % 100 != 0) or a % 400 == 0`.

**The tests.** $2024$: divisible by $4$ and outside the centuries, true. $1900$: a century, and $1900=4\cdot400+300$, false. $2000=5\cdot400$, true. $2026=4\cdot506+2$, false. The four cases touch every part of the condition.
:::

::: esempio Sum of the digits of a number
How are the digits of $n$ added with operations on numbers? Follow the program of the laboratory for $n=2026$.

**Detaching a digit.** `n % 10` is the last digit, `n // 10` is the number without the last digit: `//` is integer division.

**The table.** $n$: $2026,202,20,2,0$. $s$: $0,6,8,8,10$.

**The order matters.** Exchanging the two lines of the loop the digit would be lost before being read: for $2026$ the result would be $2+0+2+0=4$.
:::

The program gathers the three examples and checks the change with a search of all the cases.

```python Change, digits, years
from itertools import product

def coins(rest, values=(50, 20, 10, 5, 2, 1)):
    given = []
    for m in values:
        while rest >= m:
            rest -= m
            given.append(m)
    return given

def digit_sum(n):
    s = 0
    while n > 0:
        s, n = s + n % 10, n // 10
    return s

def leap(a):
    return (a % 4 == 0 and a % 100 != 0) or a % 400 == 0

print(87, coins(87))
print([digit_sum(n) for n in (2026, 999, 1000)])
print([a for a in (1900, 2000, 2024, 2026, 2100) if leap(a)])
print(sum(leap(a) for a in range(2000, 2101)))

# the fewest coins for every change below one euro, trying everything
best = {}
for q in product(range(2), range(3), range(2), range(2), range(3), range(2)):
    v = sum(a * b for a, b in zip(q, (50, 20, 10, 5, 2, 1)))
    best[v] = min(best.get(v, 99), sum(q))
print(all(len(coins(v)) == best[v] for v in range(1, 100)))
>>> uscita
87 [50, 20, 10, 5, 2]
[10, 27, 1]
[2000, 2024]
25
True
```

The form `s, n = s + n % 10, n // 10` first calculates **all** the values on the right, then writes them: with a single line the order stops mattering. The last line confirms that with euro coins the cashier's rule is also the thriftiest.

## Common mistakes {#errori}

::: errore Assignment read as equality
`x = y` and `y = x` do different things: the first changes `x`, the second `y`. In mathematics an equality always holds; here it is an action that happens at an instant.
:::

::: errore Off-by-one error in the bounds
`range(1, 10)` gets to $9$. To add from $1$ to $10$ we need `range(1, 11)`. The remedy is to try the first and the last round by hand: they are where mistakes happen.
:::

::: errore Non-terminating loop
If in the block of a `while` no line brings the condition closer to false, the program turns forever. Forgetting `n = n // 10` is enough. For every loop it is worth asking which quantity decreases.
:::

## Exercises {#esercizi}

::: esercizio Swap without an auxiliary variable [base]
We start from `x` $=3$, `y` $=4$. We run `x = x + y`, `y = x - y`, `x = x - y`. What are they worth at the end? What do the three lines do with any values?
>>> soluzione
**The steps.** `x` $=7$; `y` $=7-4=3$; `x` $=7-3=4$.
---
**In general.** From $(\alpha,\beta)$ to $(\alpha+\beta,\beta)$, then $(\alpha+\beta,\alpha)$, then $(\beta,\alpha)$: an exchange without a third name. It is a curiosity; three names are easier to read.
:::

::: esercizio Number of iterations of nested loops [base]
How many times is the inner line of `for i in range(4):` with inside `for j in range(i):` executed? And with $n$ in place of $4$?
>>> soluzione
**With four.** For $i=0,1,2,3$ the inner loop makes $0,1,2,3$ rounds: $6$ in all.
---
**With $n$.** $0+1+\dots+(n-1)=\tfrac{n(n-1)}2$: the pairs that can be formed with $n$ objects.
:::

::: esercizio Maximum of a list and its position [medio]
Write a program that finds the largest value of a list `v` and the place where it first appears, with a single loop. How many comparisons does it make? What changes if we write `>=` in place of `>`?
>>> soluzione
**The program.** `k = 0`; `for i in range(1, len(v)):` with inside `if v[i] > v[k]:` and further inside `k = i`. At the end the place is `k`, the value `v[k]`.
---
**The comparisons.** One for every element after the first: $n-1$. Fewer is impossible: every element other than the maximum must lose at least one comparison.
---
**With `>=`.** For equal values we update all the same, and get the **last** appearance.
:::

::: esercizio Wrong initialisation of a maximum [medio]
The program `m = 0`, `for x in v:`, `    if x > m:`, `        m = x` should find the maximum of `v`. On which lists does it go wrong? How is it corrected?
>>> soluzione
**The bad case.** If all the values are negative, for example $[-3,-1,-7]$, the condition is always false and $0$ remains, which is missing from the list.
---
**The correction.** Start from a value that is there: `m = v[0]`.
---
**The empty list.** `v[0]` would give an error, and rightly so: the maximum of nothing does not exist. With the initial zero the program would have answered something false without warning.
:::

::: esercizio Termination of programs with `for` loops only [avanzato]
Prove that a program that uses only assignments, `if` and `for` loops over `range(…)` always ends, whatever the initial values. Why then is `while` needed too? Give an example in which the number of rounds is unknown before starting.
>>> soluzione
**The idea.** We reason on the nesting depth of the loops. A block without loops has a finite number of lines, and each is executed at most once: it ends.
---
**The step.** If blocks with at most $d$ levels of loops end, consider a `for` whose block has $d$ levels. The list of `range` is fixed on **entering** the loop and has a finite number $n$ of elements: $n$ blocks are executed, each of which ends. A sequence of pieces that end ends. By induction it holds for every depth. $\square$
---
**Why `while`.** When the number of rounds is discovered only by going round. For example, the smallest power of $2$ that begins with the digits $999$: it exists, and is found by doubling until it appears. The price of freedom is that the loop could last forever, and it is up to the writer to prove the contrary.
:::

## Did you get it? {#domande}

::: domanda State after a series of assignments
After `x = 10`, `y = x * 2`, `x = 1`, what is `y` worth?
( ) It stays without a value. | Every assigned name always has a precise value.
(x) $20$ | The calculation took place when `x` was $10$, once and for all.
( ) $2$ | `y` remembers the number calculated, and has forgotten the formula.
:::

::: domanda Evaluations of a loop condition
A `while` loop runs its block seven times. How many times has it looked at the condition?
( ) One. | With a single reading it would be an `if`.
( ) Seven. | The reading that found the condition false is missing.
(x) Eight. | Seven times true, and one false that made it leave.
:::

::: domanda Choice of test cases
A program finds the maximum of a list. Which test says more, after one with random numbers has been made?
( ) A much longer list, still random. | It repeats the situation already tested.
( ) The same list in another order. | It helps little: it touches the same roads of the program.
(x) A list of negative numbers only. | It is a case of a different nature, and reveals a wrong start.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- The state is a table of names and values; every line transforms it when the finger passes.
- `=` writes on the left what it has calculated on the right, once only.
- Sequence, choice and loop are enough for every procedure.
- For every `while` we look for a quantity that decreases.
:::

**Before this lesson**: [From the program to the instructions](unit:istruzioni-e-assembly-1), for those who want to know what lies underneath.

**After this lesson**: [Specification and correctness of a program](unit:fondamenti-di-programmazione-2). To write and try code there is [Ars Programmandi](https://marzione00.github.io/Ars_Programmandi/en/lab.html?language=python).

**Further reading**: C. Böhm and G. Jacopini, *Flow Diagrams, Turing Machines and Languages with Only Two Formation Rules*, 1966; J. V. Guttag, *Introduction to Computation and Programming Using Python*, first chapters.

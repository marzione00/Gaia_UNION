---
unit: oggetti-e-funzioni-3
titolo: Closures and pure functions
sottotitolo: Handing one function to another, composing transformations, computing only what is needed
volume: Logimachina, galaxy of computer science
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Variable shared by closures
A shop has three buttons: a discount of ten, twenty, thirty per cent. The program builds them in a loop, and at every turn it hands the button a small function that will apply the discount when someone presses it. The first button is tried on an item of $200$ euros and out come $140$: thirty per cent. The second does thirty too. The three functions were written with the right line. What do they **remember**?
:::

## The idea in words {#idea}

::: idea The backpack and the conveyor belt
A function created inside another sets off with a **backpack**: in it are the names it had around when it was born, and it finds them again even much later, when whoever created it has already finished. Functions can then be lined up like the stations of a **conveyor belt**: one discards, one transforms, one collects. The belt has a convenient property: it can move one piece at a time, and stop when the box at the end is full.
:::

The analogy has two limits.

- In the backpack there are the **names**, and with each name the value it has **now**. The three buttons have the same name in the backpack, which at the end of the loop is worth thirty.
- On a real belt the stations can be swapped only if their jobs are independent. With functions it is the same: the order and the number of the calls become irrelevant when the functions are **pure**, and we shall see it with a proof.

## The guided experiment {#esperimento}

::: previsione Lazy evaluation and number of computations
From eight numbers we keep the even ones, compute their square and take the first two results. The numbers are $3,8,5,12,7,10,4,9$. If each element goes through the whole chain before the next one starts, how many squares are computed?
( ) Eight, one per number.
( ) Four, one for each even number.
(x) Two, the ones that end up in the result.
( ) One, because the second can be guessed.
>>> esito
The $3$ stops at the filter, the $8$ gets to the end, the $5$ stops, the $12$ gets to the end: the box is full and the belt stops. Two squares and four checks, instead of four squares and eight checks.
:::

::: laboratorio oggetti
{"vista":"catena","scelte":[{"nome":"even, squares, two","valori":[3,8,5,12,7,10,4,9],"stadi":[{"fa":"filtra","con":"x % 2 == 0"},{"fa":"trasforma","con":"x * x"},{"fa":"prendi","con":2}],"pigra":false},{"nome":"the square first","valori":[3,8,5,12,7,10,4,9],"stadi":[{"fa":"trasforma","con":"x * x"},{"fa":"filtra","con":"x % 2 == 0"},{"fa":"prendi","con":2}],"pigra":false},{"nome":"without a limit","valori":[3,8,5,12,7,10,4,9],"stadi":[{"fa":"trasforma","con":"x + 1"},{"fa":"trasforma","con":"x * 2"},{"fa":"filtra","con":"x > 12"}],"pigra":true}]}
---
Compare the two modes with the tick "One item at a time". In the second example the result is the same: why? And in the third, where "take" is missing, who does fewer computations?
:::

## The formalism {#formalismo}

In Python, as in almost all languages of today, a function is a value: it is put in a list, handed to another function, returned. A function that receives or returns another is of **higher order**. Three of them are enough for a great many loops: `map` applies $f$ to every element, `filter` keeps those for which $p$ is true, `reduce` gathers everything into a single value, with an operation and a starting point.

::: definizione Closures and pure functions
A **closure** is a function together with the names that surrounded it when it was created. A function is **pure** if the result depends only on the arguments and if, apart from returning it, it leaves the world as it was: no outer name changed, nothing written, nothing read from the clock.
:::

A closure with a name that changes resembles an [object](unit:oggetti-e-funzioni-1): a state closed behind a single action. A counter can be written both ways, and whoever uses it could not tell which.

::: lettura Two orders for the same job
{"w":478,"h":164,"items":[{"t":"text","p":[120,20],"s":"the whole row","c":"force2","size":16,"parte":"s"},{"t":"poly","pts":[[20,34],[56,34],[56,64],[20,64]],"close":true,"c":"muted","w":1.4},{"t":"poly","pts":[[60,34],[96,34],[96,64],[60,64]],"close":true,"c":"muted","w":1.4},{"t":"poly","pts":[[100,34],[136,34],[136,64],[100,64]],"close":true,"c":"muted","w":1.4},{"t":"poly","pts":[[140,34],[176,34],[176,64],[140,64]],"close":true,"c":"muted","w":1.4},{"t":"poly","pts":[[180,34],[216,34],[216,64],[180,64]],"close":true,"c":"muted","w":1.4},{"t":"poly","pts":[[20,74],[56,74],[56,104],[20,104]],"close":true,"c":"muted","w":1.4},{"t":"poly","pts":[[60,74],[96,74],[96,104],[60,104]],"close":true,"c":"muted","w":1.4},{"t":"poly","pts":[[100,74],[136,74],[136,104],[100,104]],"close":true,"c":"muted","w":1.4},{"t":"poly","pts":[[140,74],[176,74],[176,104],[140,104]],"close":true,"c":"muted","w":1.4},{"t":"poly","pts":[[180,74],[216,74],[216,104],[180,104]],"close":true,"c":"muted","w":1.4},{"t":"poly","pts":[[20,114],[56,114],[56,144],[20,144]],"close":true,"c":"muted","w":1.4},{"t":"poly","pts":[[60,114],[96,114],[96,144],[60,144]],"close":true,"c":"muted","w":1.4},{"t":"poly","pts":[[100,114],[136,114],[136,144],[100,144]],"close":true,"c":"muted","w":1.4},{"t":"poly","pts":[[140,114],[176,114],[176,144],[140,144]],"close":true,"c":"muted","w":1.4},{"t":"poly","pts":[[180,114],[216,114],[216,144],[180,144]],"close":true,"c":"muted","w":1.4},{"t":"arrow","p":[28,49,210,49],"c":"force2","w":2.8,"parte":"s"},{"t":"arrow","p":[28,89,210,89],"c":"force2","w":2.8,"parte":"s"},{"t":"arrow","p":[28,129,210,129],"c":"force2","w":2.8,"parte":"s"},{"t":"text","p":[358,20],"s":"one at a time","c":"force3","size":16,"parte":"u"},{"t":"poly","pts":[[258,34],[294,34],[294,64],[258,64]],"close":true,"c":"muted","w":1.4},{"t":"poly","pts":[[298,34],[334,34],[334,64],[298,64]],"close":true,"c":"muted","w":1.4},{"t":"poly","pts":[[338,34],[374,34],[374,64],[338,64]],"close":true,"c":"muted","w":1.4},{"t":"poly","pts":[[378,34],[414,34],[414,64],[378,64]],"close":true,"c":"muted","w":1.4},{"t":"poly","pts":[[418,34],[454,34],[454,64],[418,64]],"close":true,"c":"muted","w":1.4},{"t":"poly","pts":[[258,74],[294,74],[294,104],[258,104]],"close":true,"c":"muted","w":1.4},{"t":"poly","pts":[[298,74],[334,74],[334,104],[298,104]],"close":true,"c":"muted","w":1.4},{"t":"poly","pts":[[338,74],[374,74],[374,104],[338,104]],"close":true,"c":"muted","w":1.4},{"t":"poly","pts":[[378,74],[414,74],[414,104],[378,104]],"close":true,"c":"muted","w":1.4},{"t":"poly","pts":[[418,74],[454,74],[454,104],[418,104]],"close":true,"c":"muted","w":1.4},{"t":"poly","pts":[[258,114],[294,114],[294,144],[258,144]],"close":true,"c":"muted","w":1.4},{"t":"poly","pts":[[298,114],[334,114],[334,144],[298,144]],"close":true,"c":"muted","w":1.4},{"t":"poly","pts":[[338,114],[374,114],[374,144],[338,144]],"close":true,"c":"muted","w":1.4},{"t":"poly","pts":[[378,114],[414,114],[414,144],[378,144]],"close":true,"c":"muted","w":1.4},{"t":"poly","pts":[[418,114],[454,114],[454,144],[418,144]],"close":true,"c":"muted","w":1.4},{"t":"arrow","p":[276,40,276,142],"c":"force3","w":2.8,"parte":"u"},{"t":"arrow","p":[316,40,316,142],"c":"force3","w":2.8,"parte":"u"},{"t":"arrow","p":[356,40,356,142],"c":"force3","w":2.8,"parte":"u"}]}
---
$$\parte{s}{\text{map}\,f\,(\text{map}\,g\;v)}=\parte{u}{\text{map}\,(f\circ g)\;v}$$

[s] $g,\,f$ : first **the whole row** before $g$, then the whole row before $f$
[u] $f\circ g$ : **one at a time**, an element goes through $g$ and immediately afterwards $f$
:::

::: legge Composition laws
If the functions are pure:

- two transformations in a row merge into one: $\text{map}\,f\circ\text{map}\,g=\text{map}\,(f\circ g)$;
- two filters in a row can be swapped;
- filtering after transforming is the same as filtering before with the question translated: $\text{filter}\,p\circ\text{map}\,f=\text{map}\,f\circ\text{filter}\,(p\circ f)$.
:::

**Lazy computation.** A **generator** produces a value when someone asks for it, then waits. This way a chain keeps one element at a time in memory, stops as soon as the result is ready, and can start from an **endless** row, such as all the integers.

::: approfondimento MapReduce model
The names `map` and `reduce` come from Lisp, the language that John McCarthy presented in $1960$ taking inspiration from the [lambda calculus](unit:lambda-calcolo-tipi-e-correttezza-1). In $2004$ Jeffrey Dean and Sanjay Ghemawat told how Google indexed the web with a system called MapReduce: the programmer writes two pure functions, and the system decides on which machines to run them, repeats them if one breaks, gathers the pieces. Purity is what makes repeating harmless. The language Haskell, born in $1990$, made a more radical choice: everything is pure and everything is lazy, and a program can define the infinite list of the prime numbers and then read ten of them.
:::

## The proofs {#dimostrazione}

**The merging.** We proceed by induction on the length of the list. On the empty list both sides give the empty list. A non-empty list is $x$ followed by $v$, and by definition $\text{map}\,g$ gives $g(x)$ followed by $\text{map}\,g\;v$. Applying $\text{map}\,f$ we obtain $f(g(x))$ followed by $\text{map}\,f(\text{map}\,g\;v)$. The first piece is $(f\circ g)(x)$; the second, by hypothesis, is $\text{map}\,(f\circ g)\;v$. Together they are $\text{map}\,(f\circ g)$ applied to the whole list. $\square$

**Where purity was used.** On the left the calls happen in the order $g,g,g,\dots,f,f,f$; on the right $g,f,g,f,\dots$ The proof speaks only of **values**, and takes for granted that $g(x)$ is the same number in both orders. If $g$ prints one line and $f$ another, the values coincide and the lines come out in a different order. If $g$ reads a counter that $f$ increases, the values change too. $\square$

## Worked examples {#esempi}

::: esempio Loop rewritten as a chain of transformations
From the receipts of a day we want the sum of those above twenty euros, without VAT. The amounts are $12$, $61$, $8$, $36.60$, $24.40$, and the price without VAT is obtained by dividing by $1.22$.

**The three questions.** Which ones? Those with $x>20$: $61$, $36.60$, $24.40$. What is done with them? $x/1.22$: $50$, $30$, $20$. How are they gathered? With the sum, starting from zero: $100$.

**What has been gained.** A loop answers the three questions in mixed lines. Here every answer sits in one place, and changes on its own: with the maximum in place of the sum we get the highest receipt, and the rest of the chain stays as it is.
:::

The program finds the fault of the three buttons again, corrects it, and then counts how many times each station of a chain starting from a million numbers works.

```python Backpacks and lazy chains
from itertools import islice

broken = [lambda p: p - p * s // 100 for s in (10, 20, 30)]
right = [lambda p, s=s: p - p * s // 100 for s in (10, 20, 30)]
print("broken:", [f(200) for f in broken], "right:", [f(200) for f in right])

def counter():
    n = 0

    def step():
        nonlocal n
        n += 1
        return n

    return step

a, b = counter(), counter()
print("two counters:", a(), a(), b(), a())

calls = {"even": 0, "square": 0}

def even(x):
    calls["even"] += 1
    return x % 2 == 0

def square(x):
    calls["square"] += 1
    return x * x

all_of = [square(x) for x in range(1, 1_000_001) if even(x)][:3]
print("all together:", all_of, calls)
calls = dict.fromkeys(calls, 0)
chain = map(square, filter(even, range(1, 1_000_001)))
print("one at a time:", list(islice(chain, 3)), calls)
print("who comes next:", next(chain))
>>> uscita
broken: [140, 140, 140] right: [180, 160, 140]
two counters: 1 2 1 3
all together: [4, 16, 36] {'even': 1000000, 'square': 500000}
one at a time: [4, 16, 36] {'even': 6, 'square': 3}
who comes next: 64
```

Writing `s=s` among the parameters photographs the value at the moment the function is born: it is a way of putting in the backpack the number instead of the name. The two counters have different backpacks, one for each call of whoever created them. The lazy chain looked at six numbers instead of a million, and then resumed from where it had stopped.

## Common mistakes {#errori}

::: errore Capture of a loop variable
All the functions born in the same stretch of program see the same name, and read it **when they are called**. The value must be fixed at birth, with a parameter already filled in or with a function that builds another.
:::

::: errore Generator traversed twice
A generator is used up. If the first pass computes the sum and the second counts the elements, the second finds zero, without any warning. If the data are needed twice they are kept in a list, or the chain is created again.
:::

::: errore Side effect in a transformation
If the function given to `map` sends a letter, a lazy chain sends as many as are needed, perhaps none. Transformations are kept pure, and effects are put in an explicit loop, at the end, where they can be seen.
:::

## Exercises {#esercizi}

::: esercizio Filter, map and reduce [base]
Write with filter, transformation and gathering: (a) the length of the longest word among those that start with a vowel; (b) how many numbers of a list are negative. Compute both on `["onda", "sale", "aquilone", "eco"]` and on $[3,-1,-4,0]$.
>>> soluzione
**(a)** Filter: starts with a vowel, leaving onda, aquilone, eco. Transformation: the length, $4,8,3$. Gathering: the maximum, $8$.
---
**(b)** Filter: $x<0$, leaving $-1$ and $-4$. Transformation: every element becomes $1$. Gathering: the sum, $2$.
:::

::: esercizio Values printed by a closure [base]
The function `times(k)` returns the function that sends $x$ to $k\,x$. We write `d = times(2)` and `t = times(3)`. What are `d(5)`, `t(5)`, `d(t(5))`? Does the composition of `d` and `t` depend on the order?
>>> soluzione
**The values.** $10$, $15$, $30$. Each function has its own $k$ in its backpack.
---
**The order.** Here it is irrelevant, because $2(3x)=3(2x)$. In general it matters: with $f(x)=x+1$ and $g(x)=2x$ we have $f(g(5))=11$ and $g(f(5))=12$.
:::

::: esercizio Number of calls in a lazy chain [medio]
From the numbers from $1$ to $1000$ we keep the multiples of $7$, compute their square, take the first $3$. How many calls to the filter and how many to the square, (a) with the whole row at a time, (b) one element at a time? (c) If the square is put before the filter, does the result change? And the counts of the lazy case?
>>> soluzione
**(a)** The filter looks at $1000$ numbers; the multiples of $7$ are $\lfloor1000/7\rfloor=142$, and as many are the squares. In all $1142$.
---
**(b)** The third multiple is $21$: $21$ checks and $3$ squares, in all $24$.
---
**(c)** $7$ is prime, so it divides $x^2$ if and only if it divides $x$: the result is the same. In the lazy case $21$ squares and $21$ checks are computed, $42$ in all. It pays to filter early.
:::

::: esercizio Recognition of pure functions [medio]
Which are pure? (a) the maximum of a list; (b) today's date; (c) a function that sorts the received list in place and returns it; (d) a function that remembers in a private dictionary the results already computed of a pure function. For each impure one say what breaks if it is called twice.
>>> soluzione
**(a)** Pure.
---
**(b)** Impure: it depends on the clock. Called before and after midnight it gives two results, and a document may come out with two dates.
---
**(c)** Impure: it changes the caller's list. The first call already spoils the original order for anyone looking at it.
---
**(d)** Inside it changes a dictionary, from outside the same result is always seen: for whoever uses it, it is pure. If we trust only what can be observed, the memory is invisible. It is the same trick as the [remembered subproblems](unit:progettazione-di-algoritmi-2).
:::

::: esercizio Parallel reduction and associativity [avanzato]
A list is split into two halves, each gathered with $\oplus$ on a different machine, then the two results are gathered together. (a) Prove that the result is the usual one for every list and every cut if $\oplus$ is associative. (b) With subtraction, what happens on $[1,2,3,4]$? (c) Is the average of two averages the average? Propose an associative gathering that makes it possible to compute the average.
>>> soluzione
**(a)** Write $R(v)$ for the gathering from the left. We show $R(u)\oplus R(v)=R(uv)$ by induction on the length of $v$. If $v$ is a single element it is the definition. If $v=wx$, then $R(u)\oplus R(wx)=R(u)\oplus(R(w)\oplus x)=(R(u)\oplus R(w))\oplus x=R(uw)\oplus x=R(uwx)$. The second step uses associativity, the third the hypothesis. $\square$
---
**(b)** From the left: $((1-2)-3)-4=-8$. By halves: $(1-2)-(3-4)=0$. Subtraction depends on the brackets.
---
**(c)** No: the averages of $[1]$ and $[2,3]$ are $1$ and $2.5$, the average of the averages $1.75$, the true one $2$. Instead we gather pairs (sum, how many) with $(s,n)\oplus(t,m)=(s+t,\,n+m)$, which is associative, and divide only once at the end.
:::

## Did you get it? {#domande}

::: domanda Value captured by a closure
A function born inside another uses an outer name. Which value does it find when it is called?
( ) The one the name had when the function was born. | It is what one expects of the three buttons, and to have it one must fix it.
(x) The one the name has at the moment of the call. | In the backpack there is the name.
( ) None, because the outer function has ended. | Its names stay alive as long as someone keeps them in a backpack.
:::

::: domanda Fusion of two maps
When can `map(f, map(g, v))` be replaced by a single transformation?
( ) Only if $f\circ g=g\circ f$. | The order between $f$ and $g$ stays the same: first $g$.
( ) Always. | If $f$ and $g$ write on the screen, the lines come out in another order.
(x) When $f$ and $g$ are pure. | Then only the values matter, and the values coincide.
:::

::: domanda Infinite sequences and lazy evaluation
From all the integers, one at a time, we filter the perfect squares and take five of them. What happens?
( ) The program runs forever, because the row is infinite. | It would if every stage wanted the whole row first.
(x) We get the first five, looking at few numbers. | The chain stops as soon as the fifth has arrived.
( ) The memory fills up. | One element at a time: very little is enough.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- A function is a value, and carries with it the names it had around at birth.
- Many loops are three questions: which elements, what to do with them, how to gather them.
- With pure functions the chain can be merged, split and repeated without changing the result.
- A lazy computation works on one element at a time and stops when the result is ready.
:::

**Before this lesson**: [Polymorphism and the substitution principle](unit:oggetti-e-funzioni-2), [Functions and problem decomposition](unit:fondamenti-di-programmazione-3).

**After this lesson**: [Extensibility of programs](unit:oggetti-e-funzioni-4).

**Further reading**: H. Abelson, G. J. Sussman, *Structure and Interpretation of Computer Programs*, 1996; J. Hughes, *Why Functional Programming Matters*, 1989.

---
unit: fondamenti-di-programmazione-3
titolo: Functions and problem decomposition
sottotitolo: Functions with a single task, names that point to objects, and a hunt for mistakes that is halved at every step
volume: Logimachina, galaxy of computer science
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Decomposition of a calendar problem
We want a program that, given a date of birth, says which day of the week it was and prints the whole month, with the days in columns. Whoever starts writing soon gets lost: leap years, months of different lengths, the first day to be shifted to the right. After a hundred lines something is wrong, and the mistake can be anywhere. How do we face a problem too large to be held in one's head all at once?
:::

As one eats anything large: in pieces. But cutting at random makes things worse. A good piece is understood on its own, tested on its own, and can be redone without touching the others.

## The idea in words {#idea}

::: idea The specialists and the counter
An office works because every clerk has a task and a counter. Whoever arrives hands in a request, waits, receives an answer. How the clerk works behind the counter is his own business: he can use a ledger or a computer, and nobody in the queue notices. A **function** is a counter: a name, what is handed in, what is received.
:::

The calendar problem becomes four counters: is this a leap year? how many days does this month have? which day of the week is this date? how is a month arranged in a grid? Each uses the previous ones, and each fits in five lines.

The analogy has two limits.

- A clerk remembers past customers. A well-made function forgets everything: same question, same answer.
- At the counter one hands in a copy of the document. A function is handed the **original**: if it modifies it, the modification remains.

## The guided experiment {#esperimento}

::: previsione Swapping parameters in a function
The function `swap(x, y)` runs `t = x`, `x = y`, `y = t` and nothing else. With `a = 1`, `b = 2`, what are `a` and `b` worth after `swap(a, b)`?
( ) $2$ and $1$.
(x) $1$ and $2$, as before.
( ) Both $2$.
( ) The program gives an error.
>>> esito
`x` and `y` are names **of the function**: they live as long as the call. At first they point to the same values as `a` and `b`, then they are exchanged with each other, and at the end they disappear. Nobody has touched `a` and `b`. To get something out of a function we need `return`.
:::

::: laboratorio programma
{"scelte":[{"nome":"an exchange that is lost","codice":["def swap(x, y):","    t = x","    x = y","    y = t","a = 1","b = 2","swap(a, b)","print(a, b)"]},{"nome":"an exchange that gets out","codice":["def swap(x, y):","    return y, x","a = 1","b = 2","a, b = swap(a, b)","print(a, b)"]},{"nome":"two names, one list","codice":["def add(v, x):","    v.append(x)","a = [3, 5]","b = a","c = a + []","add(b, 8)","c[0] = 9","print(a, b, c)"]}]}
---
Watch the spaces with the name of the function: when are they born, when do they disappear? In the third example follow the arrows and predict, before the last line, what `a`, `b` and `c` will print.
:::

`b = a` copies an **arrow**, and the two names point to the same list: what is added going through `b` is seen from `a` too. `a + []` instead builds a new list with the same elements, and from that moment `c` lives on its own.

## The formalism {#formalismo}

::: definizione Function, parameters, name space
A **function** associates a block of instructions with a list of **parameters**. A **call** calculates the arguments, creates a new name space in which every parameter points to the object received, runs the block and returns the value of `return`. Then the space disappears. The names assigned in the block belong to that space: outside there may be equal names, and they are different ones.
:::

::: lettura Two names for the same object
{"w":400,"h":184,"items":[{"t":"text","p":[74,30],"s":"program","c":"muted","size":14},{"t":"poly","pts":[[40,42],[108,42],[108,76],[40,76]],"close":true,"c":"force2","w":2,"parte":"a"},{"t":"text","p":[74,65],"s":"a","c":"force2","size":18,"parte":"a"},{"t":"text","p":[74,122],"s":"inside the function","c":"muted","size":14},{"t":"poly","pts":[[40,134],[108,134],[108,168],[40,168]],"close":true,"c":"force4","w":2,"parte":"v"},{"t":"text","p":[74,157],"s":"v","c":"force4","size":18,"parte":"v"},{"t":"arrow","p":[112,60,222,92],"c":"force2","w":2.4,"parte":"a"},{"t":"arrow","p":[112,150,222,118],"c":"force4","w":2.4,"parte":"v"},{"t":"text","p":[228,72],"s":"a single list","c":"force","size":14,"a":"start","parte":"o"},{"t":"poly","pts":[[228,84],[270,84],[270,126],[228,126]],"close":true,"c":"force","w":1.8,"parte":"o"},{"t":"text","p":[249.0,111.3],"s":"3","c":"force","size":18,"parte":"o"},{"t":"poly","pts":[[270,84],[312,84],[312,126],[270,126]],"close":true,"c":"force","w":1.8,"parte":"o"},{"t":"text","p":[291.0,111.3],"s":"5","c":"force","size":18,"parte":"o"},{"t":"poly","pts":[[312,84],[354,84],[354,126],[312,126]],"close":true,"c":"force3","w":1.8,"parte":"m"},{"t":"text","p":[333.0,111.3],"s":"8","c":"force3","size":18,"parte":"m"},{"t":"text","p":[333,148],"s":"append(8)","c":"force3","size":15,"parte":"m"}]}
---
$$\parte{a}{a}\to\parte{o}{\ell}\leftarrow\parte{v}{v}\qquad\qquad\parte{m}{\ell=[3,5]\;\longrightarrow\;\ell=[3,5,8]}$$

[a] $a$ : a name of the program, which points to the list $\ell$
[v] $v$ : the parameter of the function: during the call it points to the **same** object
[o] $\ell$ : the object, a single one: numbers and texts stay unchangeable, lists and dictionaries can change
[m] `append` : changes the object, and all the names that point to it notice
:::

Assigning to a name **moves its arrow**; modifying an object changes what lies at the end of the arrow. The whole difference between the two examples of the laboratory is here.

A function is **pure** if the result depends only on the arguments and if it leaves everything outside as it was. A pure function is tested with a table of questions and answers, without preparing anything.

::: legge Substitutability of functions
If two functions respect the same contract, one can take the place of the other in every program that relies only on the contract, and the program stays correct.
:::

It is the reason why it pays to hide the **how**. Whoever uses `days_in_month` must know the question and the answer. If tomorrow it becomes faster, no other piece notices.

**Where to cut.** Three signs say that a piece of code wants to become a function: it can be given a name that says **what** it does; it appears twice; to explain it one would write a comment.

::: approfondimento Information hiding
In $1972$ David Parnas took a small program, which produced an index of titles, and divided it in two ways. The first followed the order of the operations: read, rotate, sort, print. It was what anybody would have drawn on the blackboard. The second assigned to every piece a **decision** to be kept secret: how the lines are stored, how they are sorted. Then he imagined the likely changes. In the first way a different decision about memory forced almost all the pieces to be touched; in the second, only one. Since then the rule is this: list the decisions that could change, and shut one inside every piece. It is also how a network is made, where every layer ignores the work of the others.
:::

## The proofs {#dimostrazione}

**The replacement is safe.** Let $f$ have contract $\{P\}\,f\,\{Q\}$. The program that uses it is correct thanks to an argument that, at every call, proves $P$ and then uses $Q$. If $g$ satisfies $\{P\}\,g\,\{Q\}$, putting $g$ in place of $f$ every step of the argument stays valid, word for word. Hence the program is still correct. The hypothesis is that no step uses something that $f$ did and the contract kept silent about. $\square$

**Finding a mistake by halving.** A calculation has $n$ steps in a row. The initial datum is right, the result is wrong. We check the value half-way: if it is right the mistake lies in the second part, otherwise in the first. The invariant is "right at step $a$, wrong at step $b$". When $b=a+1$, the step from $a$ to $b$ has turned a right value into a wrong one: there it is. The interval is halved every time, hence $\lceil\log_2n\rceil$ checks are enough. $\square$

## Worked examples {#esempi}

::: esempio Computation of the day of the week
Give the counters of the calendar and find the day of $20$ July $1969$. $1$ January $1900$ was a Monday.

**The pieces.** `leap(y)`; `days_in_month(m, y)`, which uses it; `days_since_1900(d, m, y)`, which adds the whole years, the whole months and the days; `weekday(d, m, y)`, the remainder divided by $7$.

**The years.** From $1900$ to $1968$ there are $69$ years, of which $17$ leap ($1904,\dots,1968$): $69\cdot365+17=25\,202$ days.

**The months and the days.** From January to June $181$ days, plus $19$ of July already past: $25\,402=7\cdot3628+6$ in all. Six days after a Monday is **Sunday**: on that Sunday two men walked on the Moon.
:::

::: esempio Binary search for an error among versions
A program worked on Monday and today it is wrong. In between there are $300$ changes, each of them kept. How many tests are needed to find the guilty one?

**The count.** $2^8=256<300\le512=2^9$: nine. One test every five minutes, three quarters of an hour.

**What is needed.** Being able to go back to any version, and a test that says "right" or "wrong" without doubts. It is what the command `git bisect` does. Without small pieces and frequent versions the long road remains.
:::

The program puts the counters together, compares the result with the calendar of the language for two centuries, and prints a month.

```python A calendar in pieces
from datetime import date, timedelta

def leap(a):
    return (a % 4 == 0 and a % 100 != 0) or a % 400 == 0

def days_in_month(m, a):
    if m == 2:
        return 29 if leap(a) else 28
    return 30 if m in (4, 6, 9, 11) else 31

def weekday(g, m, a):
    """0 = Monday. Valid from 1900 on."""
    n = sum(366 if leap(x) else 365 for x in range(1900, a))
    n += sum(days_in_month(x, a) for x in range(1, m))
    return (n + g - 1) % 7

def month(m, a):
    boxes = [""] * weekday(1, m, a) + [str(g) for g in range(1, days_in_month(m, a) + 1)]
    return [" ".join(c.rjust(2) for c in boxes[k : k + 7]) for k in range(0, len(boxes), 7)]

names = "Mon Tue Wed Thu Fri Sat Sun".split()
print(names[weekday(20, 7, 1969)], names[weekday(1, 1, 2000)])
d, mistakes = date(1900, 1, 1), 0
while d.year < 2100:
    mistakes += weekday(d.day, d.month, d.year) != d.weekday()
    d += timedelta(days=1)
print("mistakes:", mistakes)
print("\n".join(month(2, 2027)))
>>> uscita
Sun Sat
mistakes: 0
 1  2  3  4  5  6  7
 8  9 10 11 12 13 14
15 16 17 18 19 20 21
22 23 24 25 26 27 28
```

February $2027$ starts on a Monday and has $28$ days: it fills a perfect rectangle. Every function could be tested on its own, and the last reads like a sentence.

## Common mistakes {#errori}

::: errore Function with two responsibilities
A function that calculates the average and prints it forces whoever only wanted the number to print. Calculating and showing are two tasks: two functions.
:::

::: errore Modification of the received data
A function that for convenience sorts the list received changes it also for the caller, perhaps a hundred lines away. Either we work on a copy, or the contract declares it.
:::

::: errore Dependence on a global variable
A function that reads an outside name, for example `discount`, gives different answers for equal arguments, and to test it one must rebuild the world. What is needed is passed as a parameter.
:::

## Exercises {#esercizi}

::: esercizio Rebinding and in-place modification [base]
`f(v)` runs `v = v + [1]`; `g(v)` runs `v += [1]`, which lengthens the list in place. With `a = [0]`, what does `a` contain after `f(a)`? And after `g(a)`?
>>> soluzione
**The first.** `v + [1]` is a new list, and the assignment moves the arrow of `v`. `a` stays $[0]$.
---
**The second.** The object itself gets longer: `a` becomes $[0,1]$. A difference of one sign, and two different contracts.
:::

::: esercizio Pure functions and functions with effects [base]
Which of these functions are pure: the area of a circle given the radius; the number of seconds since midnight; the list received, sorted in a copy; a random number; the printing of a line?
>>> soluzione
**Pure.** The area and the sorted copy: they depend on the arguments and leave everything as it was.
---
**Impure.** The seconds depend on the clock, the random number on a hidden state, the printing changes the world. They are useful: it pays to keep them at the edges, and pass their values to pure functions.
:::

::: esercizio Decomposition of a receipt computation [medio]
A program reads a list of products with price and quantity, applies "three for the price of two" to the marked products, adds the tax and prints the receipt. Propose the functions, with what they receive and return. Which are tested without printing anything?
>>> soluzione
**The pieces.** `paid(quantity, on_offer)` says how many pieces are paid for: $q-\lfloor q/3\rfloor$ if on offer. `line_total(product)` multiplies by the price. `total(products)` adds. `with_tax(amount, rate)`. `lines(products)` prepares the texts. Finally one line prints.
---
**The tests.** All except the printing are pure. For `paid` a few cases are enough: $0,1,2,3,5,6$ pieces give $0,1,2,2,4,4$.
---
**A change.** If tomorrow the offer becomes "five for three" a single function is touched.
:::

::: esercizio Number of paths to test [medio]
A single block contains ten independent `if` choices, one after the other. How many different roads go through it? If instead it is divided into ten functions with one choice each, how many tests are enough to walk every road of every function? What remains to be checked?
>>> soluzione
**All together.** Every choice doubles: $2^{10}=1024$ roads.
---
**Divided.** Two tests per function: $20$.
---
**What remains.** That the pieces talk to each other well: a few tests of the whole program, on the cases that go through several functions. The gain is there if the choices are really independent; if one depends on another the cut is in the wrong place.
:::

::: esercizio Correctness of the search with intermittent errors [avanzato]
The versions are $0,\dots,n$; number $0$ is right, number $n$ is wrong. Between the two the mistake may have appeared, disappeared and appeared again several times. Prove that the search by halves still finds a right version followed by a wrong one. What on the other hand may it miss?
>>> soluzione
**The invariant.** "Version $a$ is right and version $b$ is wrong", with $a<b$. It holds at the beginning.
---
**The step.** We test $m$ between $a$ and $b$. If it is right it becomes the new $a$, if it is wrong the new $b$: the sentence stays true in **every** case, without hypotheses on what happens elsewhere. The interval decreases, and when $b=a+1$ the pair is found. $\square$
---
**What it may miss.** If the changes from right to wrong are more than one, any one of them is found, which may be the first or another. The same argument proves that a continuous function negative at one end and positive at the other vanishes, and finds one zero among many.
:::

## Did you get it? {#domande}

::: domanda Returned value in the absence of `return`
A function calculates `r` and ends without `return`. Can the caller use `r`?
(x) No: the name disappeared with the call. | To hand over a value `return` is needed.
( ) Yes, if the function has been called only once. | The number of calls makes no difference.
( ) Yes, by writing the same name. | That name lives in the space of the call, which has disappeared.
:::

::: domanda Sharing of a reference
A list turns out to be modified, and no nearby line touches it. What is the first hypothesis?
( ) The memory is faulty. | It is the last hypothesis, after all the others.
(x) Another name points to the same object, and somebody modified it from there. | It happens when the list is passed to a function that alters it.
( ) Lists rearrange themselves. | A list changes only when a line orders it.
:::

::: domanda Criterion of a good decomposition
Which description indicates a well-cut piece?
( ) "It reads the data, corrects them and then sends the mail." | Three tasks: they will change for different reasons.
(x) "Given month and year, it returns how many days the month has." | One task, one input, one output: it is tested with a table.
( ) "Lines $100$ to $200$." | It is a stretch of text, and the task stays unknown.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- A function is a name, what it receives, what it returns; the how stays hidden.
- Its names are born and disappear with the call; the objects received are the originals.
- Pure functions are tested on their own. The rest is kept at the edges.
- A mistake is looked for by halving between a right point and a wrong one.
:::

**Before this lesson**: [Specification and correctness of a program](unit:fondamenti-di-programmazione-2). Under the bonnet, a call is explained in [The stack and calling conventions](unit:istruzioni-e-assembly-3).

**After this lesson**: [Parsing and validation of data](unit:fondamenti-di-programmazione-4), [Recursive definition of a function](unit:ricorsione-1).

**Further reading**: D. L. Parnas, *On the Criteria To Be Used in Decomposing Systems into Modules*, 1972; H. Abelson and G. J. Sussman, *Structure and Interpretation of Computer Programs*, first chapter.

---
unit: oggetti-e-funzioni-4
titolo: Extensibility of programs
sottotitolo: Why a choice made on the first day makes some novelties easy and others laborious
volume: Logimachina, galaxy of computer science
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Extension by types and by operations
Two teams start from the same drawing program, three shapes and three operations. The first writes one class per shape; the second one file per operation. After a year the first adds shapes in an afternoon, and to add "export to PDF" it had to reopen eighteen classes. The exact opposite happens to the second. Neither has programmed badly. What did they choose, on the first day, without knowing it?
:::

## The idea in words {#idea}

::: idea One archive, two filing cabinets
An office keeps, for each client, contracts, invoices and letters. It can keep **one binder per client**, with the three files inside, or **one binder per kind of document**, with all the clients inside. A new client arrives: in the first case one binder is bought, in the second three are opened. A new document arrives, the receipts: in the first case all the binders are opened, in the second one is bought. The sheets are the same. What changes is the side from which they were cut.
:::

The analogy has two limits.

- Opening a binder costs a minute. Reopening a file of working code means rereading it, testing it again, perhaps asking permission of those who look after it, and the file may belong to another company.
- The sheets of an office are independent. In code some cells resemble one another, and it pays to write them only once, in a common place.

## The guided experiment {#esperimento}

::: previsione Cost of an additional operation
A program has $4$ types and $3$ operations, with one class per type. One operation is added. How many existing files must be reopened?
( ) None, a new file is written.
( ) One.
( ) Three, one per operation.
(x) Four, one per type.
>>> esito
Every class must learn the new answer, and the classes are four. Adding a type instead means writing a single file, with three pieces inside, and the others stay closed.
:::

::: laboratorio oggetti
{"vista":"cresce","scelte":[{"nome":"small start","partenza":[2,2],"stile":"classi"},{"nome":"many types","partenza":[5,2],"stile":"classi"},{"nome":"many operations","partenza":[2,5],"stile":"funzioni"}]}
---
Add two types and two operations, in the order you like, with each of the two styles. Which order reopens fewer files with classes? And with functions?
:::

## The formalism {#formalismo}

Put the types on the rows and the operations on the columns of a table. Every cell is a piece of code: the area of the circle, the drawing of the square. A program with $T$ types and $O$ operations has $T\cdot O$ cells, however it is organised. A file is a way of **gathering neighbouring cells**, by rows or by columns.

::: lettura A new row, a new column
{"w":456,"h":198,"items":[{"t":"text","p":[148,26],"s":"area","c":"ax","size":16},{"t":"text","p":[232,26],"s":"draw","c":"ax","size":16},{"t":"text","p":[316,26],"s":"save","c":"ax","size":16},{"t":"text","p":[96,60],"s":"circle","c":"ax","size":16,"a":"end"},{"t":"poly","pts":[[110,40],[188,40],[188,72],[110,72]],"close":true,"c":"muted","w":1.4},{"t":"poly","pts":[[194,40],[272,40],[272,72],[194,72]],"close":true,"c":"muted","w":1.4},{"t":"poly","pts":[[278,40],[356,40],[356,72],[278,72]],"close":true,"c":"muted","w":1.4},{"t":"text","p":[96,98],"s":"square","c":"ax","size":16,"a":"end"},{"t":"poly","pts":[[110,78],[188,78],[188,110],[110,110]],"close":true,"c":"muted","w":1.4},{"t":"poly","pts":[[194,78],[272,78],[272,110],[194,110]],"close":true,"c":"muted","w":1.4},{"t":"poly","pts":[[278,78],[356,78],[356,110],[278,110]],"close":true,"c":"muted","w":1.4},{"t":"text","p":[96,136],"s":"rhombus","c":"ax","size":16,"a":"end"},{"t":"poly","pts":[[110,116],[188,116],[188,148],[110,148]],"close":true,"c":"muted","w":1.4},{"t":"poly","pts":[[194,116],[272,116],[272,148],[194,148]],"close":true,"c":"muted","w":1.4},{"t":"poly","pts":[[278,116],[356,116],[356,148],[278,148]],"close":true,"c":"muted","w":1.4},{"t":"text","p":[96,174],"s":"new","c":"force","size":16,"a":"end","parte":"t"},{"t":"poly","pts":[[110,154],[188,154],[188,186],[110,186]],"close":true,"c":"force","w":2.6,"parte":"t"},{"t":"poly","pts":[[194,154],[272,154],[272,186],[194,186]],"close":true,"c":"force","w":2.6,"parte":"t"},{"t":"poly","pts":[[278,154],[356,154],[356,186],[278,186]],"close":true,"c":"force","w":2.6,"parte":"t"},{"t":"text","p":[400,26],"s":"new","c":"force2","size":16,"parte":"o"},{"t":"poly","pts":[[362,40],[440,40],[440,72],[362,72]],"close":true,"c":"force2","w":2.6,"parte":"o"},{"t":"poly","pts":[[362,78],[440,78],[440,110],[362,110]],"close":true,"c":"force2","w":2.6,"parte":"o"},{"t":"poly","pts":[[362,116],[440,116],[440,148],[362,148]],"close":true,"c":"force2","w":2.6,"parte":"o"}]}
---
$$\parte{t}{T\to T+1}:\;O\text{ cells}\qquad\qquad\parte{o}{O\to O+1}:\;T\text{ cells}$$

[t] $T+1$ : one more **type** is a row; whoever cut by rows writes one file, whoever cut by columns reopens them all
[o] $O+1$ : one more **operation** is a column, and the roles are swapped
:::

::: legge Cost of an extension
| One adds | one class per type | one function per operation |
|---|---|---|
| a type | $1$ new, $0$ reopened | $0$ new, $O$ reopened |
| an operation | $0$ new, $T$ reopened | $1$ new, $0$ reopened |
:::

The useful question is a forecast: **what will arrive more often?** In a game characters arrive, and the actions are always the same: classes. In a compiler the kinds of instruction rarely change, and every month there is a new analysis: functions.

**Recipes with a name.** Some solutions come back so often that they have a name. Three can be understood with one line each:

- **strategy**: the part that varies is received as a [function](unit:oggetti-e-funzioni-3), for example the criterion by which to sort;
- **observer**: the one that changes keeps a list of functions to call, and does not know who put them there;
- **decorator**: an object with the same interface as the one it contains, like [Retry](unit:oggetti-e-funzioni-2), which adds a behaviour around it.

**Effects at the edges.** A program must after all read, write, ask the time. It pays to do so in a thin outer layer, and to have a heart of pure functions: they receive data, they return decisions. The heart is tested with one line, without a screen and without a network.

::: approfondimento Expression problem
John Reynolds described the two cuts in $1975$, and William Cook compared them again in $1990$. The name used today, "expression problem", comes from a message that Philip Wadler sent in $1998$ to a discussion list: to find a language in which both types and operations can be added, without reopening the existing files and without giving up type checking. Solutions exist. Multimethods choose the cell by looking at the row and the column together; Haskell's type classes and Rust's traits allow a cell to be written in a separate file. They cost some complication, and the count of the table remains useful for deciding when to pay for it. The recipes with a name were collected in a book of $1994$ by four authors, Gamma, Helm, Johnson and Vlissides.
:::

## The proofs {#dimostrazione}

**The order of the novelties matters.** We start from $T$ types and $O$ operations, with one class per type, and in some order $p$ types and $q$ operations arrive. A type reopens nothing. An operation reopens as many classes as there are at that moment, between $T$ and $T+p$. The total $R$ of the reopened files therefore satisfies

$$q\,T\;\le\;R\;\le\;q\,(T+p).$$

The minimum is reached when all the operations arrive before the types, the maximum when they arrive after. $\square$

**A new version that costs little.** If the data are immutable, "changing" means building a new version leaving the old one intact. In a binary tree, to change a node at depth $h$ we remake that node and its ancestors, because each must point to the new child: $h+1$ nodes in all. Every other subtree hangs, identical, from both versions. In a [balanced tree](unit:strutture-dati-3) of $n$ nodes that is about $\log_2n$ new nodes, and yesterday's version stays readable. $\square$

## Worked examples {#esempi}

::: esempio Comparison of two code organisations
We start from $T=3$ types and $O=4$ operations. In a year there arrive, in order: a type, a type, an operation, a type.

**One class per type.** The two types: nothing to reopen. The operation finds $5$ classes: $5$ files reopened. The last type: nothing. Total $5$.

**One function per operation.** The first type reopens $4$ files, the second another $4$. The operation is a new file. The last type finds $5$ operations: $5$ files reopened. Total $13$.

**In both cases** the cells written are the same: from $3\cdot4=12$ to $6\cdot5=30$, that is $18$. The difference lies in how many closed doors had to be reopened.
:::

The program builds an immutable tree of a thousand names, obtains from it a second version with one more name and counts how many nodes the two have in common.

```python Two versions that share almost everything
import random

def insert(node, x):
    """A node is (left, key, right), and nobody changes it."""
    if node is None:
        return (None, x, None)
    left, key, right = node
    if x < key:
        return (insert(left, x), key, right)
    return (left, key, insert(right, x))

def nodes(node):
    if node is None:
        return []
    return nodes(node[0]) + [node] + nodes(node[2])

random.seed(12)
keys = random.sample(range(10_000), 1000)
yesterday = None
for x in keys:
    yesterday = insert(yesterday, x)
today = insert(yesterday, 10_001)

old = {id(n) for n in nodes(yesterday)}
shared = sum(id(n) in old for n in nodes(today))
print(len(nodes(yesterday)), len(nodes(today)))
print("shared:", shared, "new:", len(nodes(today)) - shared)
print("yesterday intact:", [n[1] for n in nodes(yesterday)] == sorted(keys))
>>> uscita
1000 1001
shared: 994 new: 7
yesterday intact: True
```

Today's version has a thousand and one nodes, and almost all of them are the same objects as yesterday's: two names for the same thing, which here is harmless because nobody can change it. Undoing a change means taking back the old name. This is how the "undo" key of many programs works and, as we shall see, the [history of a project](unit:test-versioni-e-progettazione-3).

## Common mistakes {#errori}

::: errore Search for an always better style
The two cuts are symmetric: what one makes easy, the other makes laborious. The right question is about the project, and the forecast can be wrong: in that case it pays to transpose the table early, while it is still small.
:::

::: errore Superfluous design pattern
A strategy written with an interface, three classes and a factory in order to pass a sorting criterion is one line: `sorted(names, key=len)`. Many recipes were born in languages in which handing over a function was awkward.
:::

::: errore Premature generality
A program ready to grow in every direction pays the complication at once, and often the novelty that arrives is a different one. One prepares for what has already arrived twice.
:::

## Exercises {#esercizi}

::: esercizio Files modified by an extension [base]
A program has $6$ types and $2$ operations. How many files are reopened by adding three operations, (a) with one class per type, (b) with one function per operation? And how many cells are written?
>>> soluzione
**(a)** Each operation reopens $6$ classes: $18$. **(b)** None: three new files.
---
**The cells.** $3\cdot6=18$ in both cases.
:::

::: esercizio Choice of the code organisation [base]
Types or operations? Say what will grow and how you would cut: (a) a music player that opens more and more file formats, and always does the same three things with them; (b) a program that analyses chess games, with six fixed pieces and ever new statistics; (c) a calculator with four arithmetic operations, which one also wants to differentiate, simplify, draw.
>>> soluzione
**(a)** The formats grow, and they are the types: one class per format.
---
**(b)** The pieces have been fixed since the Renaissance, the analyses grow: one function per analysis.
---
**(c)** The kinds of node of the expression are few and stable, the things to do with them increase: one function for each. It is the example from which the problem takes its name.
:::

::: esercizio Separation of computation and effects [medio]
A function reads the time from the clock, decides between "Good morning" (before $13$), "Good afternoon" (before $18$) and "Good evening", adds the user's name read from a file and prints. Divide it into a pure heart and an edge. How many tests are enough for the heart, and which values is it best to choose?
>>> soluzione
**The heart.** `greeting(hour, name)` returns the text: no clock, no file, no screen.
---
**The edge.** One line reads the time, one the name, one prints what the heart has decided. It contains no choices.
---
**The tests.** The boundaries: $12$, $13$, $17$, $18$. Four tests also catch someone who had written `<=` in place of `<`. With the original function, to test $18$ one had to wait until $18$.
:::

::: esercizio Optimal order of the changes [medio]
We start from $3$ types and $2$ operations, and $2$ types and $2$ operations must arrive. With one class per type, how many files are reopened in the best and in the worst case? And with one function per operation? Is there an order that is best for both styles?
>>> soluzione
**Classes.** Best: the operations first, $2\cdot3=6$. Worst: after the types, $2\cdot5=10$.
---
**Functions.** Best: the types first, $2\cdot2=4$. Worst: after the operations, $2\cdot4=8$.
---
**No.** Classes want the operations first, functions the types first: each style prefers to deal early with what costs it, while the table is small.
:::

::: esercizio Persistent structures and sharing [avanzato]
An immutable balanced tree contains $n=2^{20}-1$ keys, so it has $20$ levels. $1000$ changes are made, one at a time, and all the versions are to be kept. (a) How many nodes are created at most? (b) How many would be needed by copying everything each time? (c) With an immutable linked list of $n$ elements, how much does it cost to change the first element, and how much the last?
>>> soluzione
**(a)** A change remakes at most one node per level, $20$. In all $1000\cdot20=20\,000$, about two per cent of the tree.
---
**(b)** $1000\,(2^{20}-1)=1\,048\,575\,000$: more than a billion nodes, fifty thousand times as many.
---
**(c)** The first: one new node pointing to the same rest. The last: every node before it must point to the new one, so all $n$. Sharing depends on how long the path from the root is: this is why immutable structures are almost always trees.
:::

## Did you get it? {#domande}

::: domanda Number of modules in the two styles
A program with $5$ types and $4$ operations is rewritten, moving from classes to functions. What stays the same?
( ) The effort needed to add a type. | That is exactly what gets swapped.
(x) The number of pieces of code to write. | They are the twenty cells of the table.
( ) The number of files. | There were $5$, they become $4$.
:::

::: domanda Pure core and effectful shell
Why is it worth pushing reads and writes towards the edge of a program?
( ) Because reading a file is slow. | The time stays the same, wherever the reading is done.
(x) So that the decisions can be tested by giving values and looking at the result. | Without a clock, without files, without a network.
( ) Because pure functions are forbidden elsewhere. | They can be used anywhere.
:::

::: domanda Safety of node sharing
Two versions of an immutable tree have almost all their nodes in common. Why is this harmless?
(x) Because nobody can change a node already built. | The risk of double names comes only from changes.
( ) Because the second version is a complete copy. | If it were, the shared nodes would be zero.
( ) Because the shared nodes are locked during reading. | To read what stays still nothing needs locking.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- A program is a table of types and operations, and the files cut it by rows or by columns.
- Classes make it easy to add a type, functions to add an operation.
- One chooses by forecasting what will arrive more often, and changes the cut while the table is small.
- With immutable data a new version costs few nodes and the old one stays intact.
:::

**Before this lesson**: [Closures and pure functions](unit:oggetti-e-funzioni-3), [Balanced search trees](unit:strutture-dati-3).

**After this lesson**: [Race conditions](unit:concorrenza-1).

**Further reading**: E. Gamma, R. Helm, R. Johnson, J. Vlissides, *Design Patterns*, 1994; C. Okasaki, *Purely Functional Data Structures*, 1998.

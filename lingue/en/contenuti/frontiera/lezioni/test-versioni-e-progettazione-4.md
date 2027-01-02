---
unit: test-versioni-e-progettazione-4
titolo: Cohesion, coupling, dependencies
sottotitolo: Dividing a project so that a change stays small, and measuring how far it reaches
volume: Logimachina, galaxy of computer science
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Propagation of a change
A company decides to write dates with the year first. One line is changed, in the module that writes them on the screen. The next day the invoices come out without a due date, the parcel labels are out of order and a monthly report adds days to years. The three broken pieces did not know they depended on that line, and nobody knew about them. Could one have **foreseen** where the change would reach?
:::

## The idea in words {#idea}

::: idea The load-bearing walls
Whoever renovates a house wants to know which walls hold something up. A partition is knocked down in an afternoon; a load-bearing wall is touched after calculating what rests on it, up to the roof. A good designer concentrates the weights on a few solid walls, and leaves all the rest free to change. A program has its load-bearing walls: the modules on which many others depend. The drawing of who rests on whom always exists; usually nobody has looked at it.
:::

The analogy has two limits.

- In a house gravity prevents the floor from resting on the roof. In a program two parts can hold each other up **mutually**, and nobody notices until someone tries to take one apart.
- A wall can be seen. A dependency can be hidden: a file format, a column name, an order that someone takes for granted. The dates were a dependency of this kind.

## The guided experiment {#esperimento}

::: previsione Dependency that creates a cycle
A shop has five modules. `screen` uses `orders` and `clients`; `orders` uses `prices` and `clients`; `clients` and `prices` use `store`; and `store`, for a detail, uses `orders`. We change `prices`. How many modules, itself included, can feel it?
( ) Two: `prices` and `orders`, which uses it.
( ) Three: also `screen`, which uses `orders`.
( ) Four.
(x) Five, all of them.
>>> esito
From `prices` we climb to `orders`, from there to `screen` and also to `store`, and from `store` to `clients`. The last arrow, the one for the detail, has tied four modules in a loop. Without it, the change to `prices` stops at three.
:::

::: laboratorio cantiere
{"vista":"dipendenze","scelte":[{"nome":"a hidden loop","moduli":{"screen":[50,4],"orders":[14,38],"clients":[86,38],"prices":[14,80],"store":[86,80]},"usa":{"screen":["orders","clients"],"orders":["prices","clients"],"clients":["store"],"prices":["store"],"store":["orders"]}},{"nome":"a module that does everything","moduli":{"helpers":[50,46],"dates":[8,10],"mail":[92,10],"print":[8,82],"network":[92,82]},"usa":{"helpers":["dates","network"],"dates":["helpers"],"mail":["helpers"],"print":["helpers"],"network":["helpers"]}},{"nome":"in layers","moduli":{"pages":[22,6],"reports":[78,6],"sales":[22,44],"clients":[78,44],"store":[50,84]},"usa":{"pages":["sales","clients"],"reports":["sales"],"sales":["store"],"clients":["store"],"store":[]}}]}
---
In the first example break the loop by removing a single arrow: more than one will do, which costs the shop least? Watch each time how far a change spreads.
:::

## The formalism {#formalismo}

A **module** is a part with an [interface](unit:oggetti-e-funzioni-1): what it promises the others. All the rest is its own business, and may change without notice. A module **depends** on another if it must know its promise in order to work.

::: definizione Dependencies and spread
The dependencies form a graph with an arrow from the one that uses to the one that is used. A change in $m$ can be felt in all the modules from which $m$ is **reached**. The **spread** is the share of pairs (who changes, who feels it) over the total $n^2$, counting every module with itself too.
:::

Two words guide the division. A part has **cohesion** if the things it contains change for the same reasons; two parts have little **coupling** if each knows of the other the bare minimum. Putting together what changes together raises the first and lowers the second.

::: lettura Layers, or a loop
{"w":440,"h":224,"items":[{"t":"arrow","p":[91.3,50.7,66.7,83.3],"c":"force3","w":2.4,"parte":"p"},{"t":"arrow","p":[116.7,50.7,141.3,83.3],"c":"force3","w":2.4,"parte":"p"},{"t":"arrow","p":[66.7,116.7,91.3,149.3],"c":"force3","w":2.4,"parte":"p"},{"t":"arrow","p":[141.3,116.7,116.7,149.3],"c":"force3","w":2.4,"parte":"p"},{"t":"circle","p":[104,34,18],"c":"force3","w":2,"vuoto":true,"fill":"none","parte":"p"},{"t":"text","p":[104,39.95],"s":"S","c":"force3","size":17,"parte":"p"},{"t":"circle","p":[54,100,18],"c":"force3","w":2,"vuoto":true,"fill":"none","parte":"p"},{"t":"text","p":[54,105.95],"s":"O","c":"force3","size":17,"parte":"p"},{"t":"circle","p":[154,100,18],"c":"force3","w":2,"vuoto":true,"fill":"none","parte":"p"},{"t":"text","p":[154,105.95],"s":"C","c":"force3","size":17,"parte":"p"},{"t":"circle","p":[104,166,18],"c":"force3","w":2,"vuoto":true,"fill":"none","parte":"p"},{"t":"text","p":[104,171.95],"s":"A","c":"force3","size":17,"parte":"p"},{"t":"arrow","p":[323.3,50.7,298.7,83.3],"c":"force4","w":2.4,"parte":"g"},{"t":"arrow","p":[348.7,50.7,373.3,83.3],"c":"force4","w":2.4,"parte":"g"},{"t":"arrow","p":[298.7,116.7,323.3,149.3],"c":"force4","w":2.4,"parte":"g"},{"t":"arrow","p":[373.3,116.7,348.7,149.3],"c":"force4","w":2.4,"parte":"g"},{"t":"arrow","p":[336,145,336,57],"c":"force4","w":3.4,"parte":"g"},{"t":"circle","p":[336,34,18],"c":"force4","w":2,"vuoto":true,"fill":"none","parte":"g"},{"t":"text","p":[336,39.95],"s":"S","c":"force4","size":17,"parte":"g"},{"t":"circle","p":[286,100,18],"c":"force4","w":2,"vuoto":true,"fill":"none","parte":"g"},{"t":"text","p":[286,105.95],"s":"O","c":"force4","size":17,"parte":"g"},{"t":"circle","p":[386,100,18],"c":"force4","w":2,"vuoto":true,"fill":"none","parte":"g"},{"t":"text","p":[386,105.95],"s":"C","c":"force4","size":17,"parte":"g"},{"t":"circle","p":[336,166,18],"c":"force4","w":2,"vuoto":true,"fill":"none","parte":"g"},{"t":"text","p":[336,171.95],"s":"A","c":"force4","size":17,"parte":"g"},{"t":"text","p":[104,212],"s":"three layers","c":"force3","size":16,"parte":"p"},{"t":"text","p":[336,212],"s":"a loop","c":"force4","size":16,"parte":"g"}]}
---
$$\parte{p}{\text{layer}(m)=1+\max_{m\to k}\text{layer}(k)}\qquad\qquad\parte{g}{m\to\dots\to m}$$

[p] $1+\max$ : without loops every module sits **one layer above** those it uses, and is tested after them
[g] $m\to\dots\to m$ : in a **loop** nobody comes first, and they are understood, tested and changed all together
:::

::: legge Inversion of a dependency
If $A$ uses $B$ and the arrow closes a loop, we can write an interface $I$ on $A$'s side, with what $A$ needs: now $A$ uses $I$, and $B$ implements it, so **$B$ too depends on $I$**. The arrow between $A$ and $B$ has vanished, and whoever builds the program hands $B$ to $A$.
:::

**Numbers that promise.** A library publishes its versions with three numbers, for example $2.4.1$. The third grows for a correction, the second for a novelty that leaves the earlier promises valid, the first when a promise changes. Whoever depends on $2.4.1$ accepts $2.4.7$ and $2.9.0$, and in front of $3.0.0$ stops to read.

**Merging often.** The longer two roads stay apart, the more conflicts are being prepared. In **continuous integration** everyone merges their work every day, a machine builds everything and repeats the [tests](unit:test-versioni-e-progettazione-1), and a version that breaks them is stopped at the door.

::: approfondimento left-pad incident
In March $2016$ a programmer, in a dispute with the public archive of JavaScript libraries, withdrew everything he had published there. Among the rest was a library of eleven lines that added spaces to the left of a text. Other libraries used it, used in turn by others still, and within a few hours thousands of projects around the world, some very famous, could no longer be built. Almost nobody knew they depended on those eleven lines. The archive put them back in place and changed its rules on withdrawal. Well before that, in $1968$, Melvin Conway had observed another force that draws dependencies: an organisation produces systems that trace the way its people talk to one another. Four groups working on a compiler will make a compiler in four phases.
:::

## The proofs {#dimostrazione}

**There are layers if and only if there are no loops.** If every module has a layer higher than those it uses, along a path of arrows the layer always goes down: returning to the starting point is impossible. Conversely, suppose there are no loops. Starting from a module and following the arrows we never pass again through one already seen, and the modules are finite: sooner or later we arrive at one that uses nobody. That one goes to layer $0$. We remove it, and the remaining graph is still without loops: repeat. The formula above assigns to each the length of the longest path going down from it. $\square$

**A large loop costs as much as a single piece.** If $k$ modules form a loop, each reaches all the others: they contribute $k^2$ pairs, the greatest possible. From the point of view of changes they are **one** large module, divided into $k$ files. Dividing it into layers, with a chain of $k$ modules, brings the pairs to $1+2+\dots+k=k(k+1)/2$, about half. $\square$

## Worked examples {#esempi}

::: esempio Removal of a dependency cycle
In the laboratory `store` uses `orders` because, when it writes an order, it calls a function of the latter to turn it into text.

**Before.** Four modules in a loop. The pairs in which a change is felt are $21$ out of $25$: $84$ per cent. To test `prices` almost everything must be built.

**The correction.** `store` receives a text already, and whoever calls it prepares it. The arrow from `store` to `orders` vanishes, and no other appears.

**After.** Four layers: `store`, then `clients` and `prices`, then `orders`, then `screen`. The pairs are $14$ out of $25$, $56$ per cent. `store` is the load-bearing wall, used by all and with nobody below: it must rarely change, and deserves the best tests.
:::

The program reads the dependencies, says in which order to test the modules and how far a change spreads, before and after the correction.

```python Who feels what
from graphlib import CycleError, TopologicalSorter

shop = {
    "screen": {"orders", "clients"},
    "orders": {"prices", "clients"},
    "clients": {"store"},
    "prices": {"store"},
    "store": {"orders"},
}

def reach(uses, m):
    seen, queue = {m}, [m]
    while queue:
        for k in uses[queue.pop()] - seen:
            seen.add(k)
            queue.append(k)
    return seen

def report(uses):
    pairs = sum(len(reach(uses, m)) for m in uses)
    print(f"spread {pairs}/{len(uses) ** 2} = {pairs / len(uses) ** 2:.0%}")
    order = TopologicalSorter({m: sorted(k) for m, k in uses.items()})
    try:
        order.prepare()
    except CycleError:
        loop = {m for m in uses if any(m in reach(uses, k) for k in uses[m])}
        print("in a loop:", *sorted(loop))
        return
    while order.is_active():
        layer = sorted(order.get_ready())
        print("to be tested:", *layer)
        order.done(*layer)

report(shop)
report(shop | {"store": set()})
>>> uscita
spread 21/25 = 84%
in a loop: clients orders prices store
spread 14/25 = 56%
to be tested: store
to be tested: clients prices
to be tested: orders
to be tested: screen
```

The same order tells the integrating machine how to work: first `store`, then two modules together, on two processors, and so on. It is the [critical path](unit:concorrenza-4) of a project, read from its graph.

## Common mistakes {#errori}

::: errore Module without cohesion
It collects everything nobody knew where to put: dates, network, colours. Everyone uses it, and it in turn uses half the project. Every change goes through it. Its parts must be given back to those who have a reason to change them.
:::

::: errore Division without dependency analysis
A hundred files that use one another are worse than a single one: the same amount of things to know, plus the trip between one file and the next. A division is good if one can work on a part forgetting the inside of the others.
:::

::: errore Incompatible change and version number
Those who depend on you update by themselves from $2.4.1$ to $2.4.2$, at night, in trust. If in that version a function returns a different result, the fault appears somewhere else and nobody thinks of you. A changed promise wants the first number.
:::

## Exercises {#esercizi}

::: esercizio Choice of the version number [base]
A library is at version $1.6.3$. Which will be the next if: (a) a rounding error is corrected; (b) a function is added; (c) a function is renamed; (d) the whole inside is rewritten and the promises stay?
>>> soluzione
**(a)** $1.6.4$. **(b)** $1.7.0$: the last numbers start again from zero.
---
**(c)** $2.0.0$: whoever calls it by the old name breaks. **(d)** $1.6.4$, however much work it was: the promises are what counts.
:::

::: esercizio Levels and propagation [base]
A uses B and C; B uses D; C uses D; D uses nobody. (a) Find the layers. (b) How many pairs spread, out of $16$? (c) What changes if D starts using A?
>>> soluzione
**(a)** D at layer $0$, B and C at $1$, A at $2$.
---
**(b)** Each reaches itself and those it uses: A reaches $4$, B and C $2$ each, D $1$. In all $9$, $56$ per cent.
---
**(c)** All four are in a loop: the layers vanish and the pairs become $16$ out of $16$.
:::

::: esercizio Application of dependency inversion [medio]
The module `orders` calls `mail.send(...)` when an order is ready, and `mail` reads from `orders` the list of lines to write in the message. (a) Why is there a loop? (b) Break it in two ways. (c) Which of the two allows `orders` to be tested without sending messages?
>>> soluzione
**(a)** `orders` uses `mail` and `mail` uses `orders`: neither works on its own.
---
**(b)** First way: `orders` prepares the text and passes it, `mail` stops knowing what an order is. Second: `orders` receives a function `notify(text)`, and whoever assembles the program hands it that of `mail`. Now the first arrow vanishes too.
---
**(c)** The second: in the test we hand over a function that appends the text to a list, and look at the list. It is the [strategy](unit:oggetti-e-funzioni-4) received as a function.
:::

::: esercizio Probability of a correct main branch [medio]
Every merge, on its own, has a $2$ per cent probability of breaking something. (a) If $50$ pieces of work are merged without testing, with what probability does everything work at the end? (b) If the tests stop $90$ per cent of the faulty merges, what does it become? (c) Why, having found the fault after $50$ merges, does it pay to have made them small?
>>> soluzione
**(a)** $0.98^{50}\approx0.364$: almost two times out of three the project is broken.
---
**(b)** $0.2$ per cent get through faulty: $0.998^{50}\approx0.905$.
---
**(c)** By halving, six tests are enough to know which merge is guilty. If it is twenty lines long it is read in a minute; if it is two thousand, the work begins now.
:::

::: esercizio Complexity of version selection [avanzato]
Every version of a library requires certain versions of others, and of each library **only one** can be installed. Prove that deciding whether there is a choice that satisfies everyone is at least as hard as satisfying a formula made of [clauses with three literals](unit:p-np-e-np-completezza-3).
>>> soluzione
**The variables.** For every variable $x$ a library $L_x$ with two versions, $1$ for true and $2$ for false. Installing only one means giving $x$ a single value.
---
**The clauses.** For every clause $c$ a library $K_c$ with three versions, one per literal. The version of the literal $x$ requires $L_x$ at version $1$, that of $\lnot x$ at version $2$. The project requires any version of each $K_c$.
---
**The equivalence.** A valid choice installs for every clause the version of a true literal: the formula is satisfied. Conversely, from values that satisfy it we choose for every clause a true literal. The construction is fast, so the problem is NP-hard; and it is in NP, because a choice is checked quickly. The programs that install libraries solve a hard problem every day, and usually get by. $\square$
:::

## Did you get it? {#domande}

::: domanda Internal change with an unchanged interface
A module changes the way it stores its data, and its interface stays identical. Who must worry?
(x) Only itself, if the others rely on the interface. | It is the reason why the interface exists.
( ) The modules it uses. | The arrows go the other way: they know nothing of it.
( ) Everyone who uses it. | They know the promise, and that has stayed.
:::

::: domanda Drawbacks of a dependency cycle
Why is a loop of dependencies a problem, if the program works?
(x) Because none of the parts can be understood, tested or changed on its own. | They are a single piece, divided into several files.
( ) Because the program becomes slow. | The speed is almost the same.
( ) Because languages forbid it. | Some do, many allow it.
:::

::: domanda Information in a major version change
The library you use goes from $2.9.4$ to $3.0.0$. What does it tell you?
( ) That it has become faster. | If the promises stay, the third number would be enough.
( ) That there are many novelties. | Novelties, on their own, make the second number grow.
(x) That at least one promise has changed: read which, before updating. | This is what the first number is for.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- A project is a graph of dependencies, and a change climbs up the arrows.
- Without loops there are layers: every part is tested after those on which it rests.
- An interface makes it possible to turn an arrow round and break a loop.
- Three numbers say what has happened to the promises, and merging often keeps the changes small.
:::

**Before this lesson**: [Version control](unit:test-versioni-e-progettazione-3), [Encapsulation and invariants](unit:oggetti-e-funzioni-1).

**Further reading**: J. Ousterhout, *A Philosophy of Software Design*, 2018; F. P. Brooks, *The Mythical Man-Month*, 1975.

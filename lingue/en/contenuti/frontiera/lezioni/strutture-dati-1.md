---
unit: strutture-dati-1
titolo: Arrays, lists, stacks and queues
sottotitolo: The same content, arranged in different ways, makes one operation instantaneous and another very slow
volume: Logimachina, galaxy of computer science
applica: formalismo esempi esercizi
---
## The problem {#problema}

::: problema Insertion into a long text
Open a novel of a million characters in a word processor and add a comma on page one. If the text is a row of boxes, all the characters that follow must move by one place: a million copies, at every key. And yet the comma appears at once. Where does that program keep the text?
:::

A program is made of operations and data, and the way data are arranged decides which operations will be easy. Choosing a **data structure** means choosing what one wants to do often.

## The idea in words {#idea}

::: idea The bookshelf and the treasure hunt
On a numbered bookshelf book $37$ is taken at once. Slipping a new one into third position forces all the others to be pushed on. In a treasure hunt every slip says where the next one is: inserting a stage means rewriting a single slip, and to get to stage $37$ one must go through the first thirty-six.
:::

The bookshelf is the **array**, the treasure hunt is the **linked list**. Neither is better: they give different prices to different operations.

The analogy has two limits.

- On the shelf a glance is enough to find a title. A program opens one box at a time: knowing the **place** and knowing the **content** are different things.
- The slips of a treasure hunt are all read with the same effort. In real memory neighbouring data arrive together, and the list pays for this too.

## The guided experiment {#esperimento}

::: previsione Exit order of stack and queue
$A$, $B$, $C$ enter a container in this order. A **stack** always lets out the last to arrive, a **queue** the first. If after one exit $D$ enters and then everything is emptied, in which order does one leave the stack?
( ) $A,B,C,D$
(x) $C,D,B,A$
( ) $C,B,A,D$
( ) $D,C,B,A$
>>> esito
$C$, the last, leaves. $D$ enters, is now the last and leaves right after. $B$ and $A$ remain. From the queue one would leave in the order $A,B,C,D$, however entrances and exits alternate: the queue preserves the order of arrival.
:::

::: laboratorio programma
{"scelte":[{"nome":"brackets and the stack","codice":["text = \"[a(b)c]\"","closes = {\")\": \"(\", \"]\": \"[\"}","stack = []","for c in text:","    if c in \"([\":","        stack.append(c)","    elif c in closes:","        print(c, stack.pop() == closes[c])","print(stack == [])"]},{"nome":"a turning queue","codice":["slots = [\"\", \"\", \"\", \"\"]","head = 0","size = 0","for x in [\"A\", \"B\", \"C\", \"-\", \"-\", \"D\", \"E\"]:","    if x == \"-\":","        head = (head + 1) % 4","        size = size - 1","    else:","        slots[(head + size) % 4] = x","        size = size + 1","print(slots[head], size)"]},{"nome":"a list of slips","codice":["value = [\"A\", \"B\", \"C\", \"D\"]","after = [1, 2, -1, -1]","after[3] = after[0]","after[0] = 3","k = 0","while k >= 0:","    print(value[k])","    k = after[k]"]}]}
---
In the second example where does $E$ end up? Which box contains a letter that has already left, and why is it no trouble? In the third how many arrows changed to slip $D$ in after $A$?
:::

$E$ goes back to the start of the row: box $0$ was free, because $A$ had left. The head moves forward and the remainder of the division brings it back, so nobody ever moves. In the list two arrows are enough, whatever the length.

## The formalism {#formalismo}

::: definizione Abstract structure and implementation
An **abstract structure** is a list of operations with their meaning. A **stack** has `push` and `pop`, and `pop` returns the last element pushed and still present. A **queue** returns the first. An **implementation** says how the data are arranged in memory and how much every operation costs.
:::

An array of elements $w$ bytes wide that starts at address $b$ puts element $i$ at $b+iw$: one multiplication and one addition, whatever $i$ is. A linked list keeps in every **node** a value and the address of the next node.

::: lettura Inserting: moving or restitching
{"w":420,"h":256,"items":[{"t":"text","p":[20,24],"s":"array","c":"muted","size":14,"a":"start"},{"t":"poly","pts":[[20,34],[58,34],[58,72],[20,72]],"close":true,"c":"force2","w":1.8},{"t":"text","p":[39.0,58.95],"s":"a","c":"force2","size":17},{"t":"poly","pts":[[58,34],[96,34],[96,72],[58,72]],"close":true,"c":"force2","w":1.8},{"t":"text","p":[77.0,58.95],"s":"b","c":"force2","size":17},{"t":"poly","pts":[[96,34],[134,34],[134,72],[96,72]],"close":true,"c":"force","w":1.8,"parte":"s"},{"t":"text","p":[115.0,58.95],"s":"X","c":"force","size":17,"parte":"s"},{"t":"poly","pts":[[134,34],[172,34],[172,72],[134,72]],"close":true,"c":"force4","w":1.8,"parte":"s"},{"t":"text","p":[153.0,58.95],"s":"c","c":"force4","size":17,"parte":"s"},{"t":"poly","pts":[[172,34],[210,34],[210,72],[172,72]],"close":true,"c":"force4","w":1.8,"parte":"s"},{"t":"text","p":[191.0,58.95],"s":"d","c":"force4","size":17,"parte":"s"},{"t":"poly","pts":[[210,34],[248,34],[248,72],[210,72]],"close":true,"c":"force4","w":1.8,"parte":"s"},{"t":"text","p":[229.0,58.95],"s":"e","c":"force4","size":17,"parte":"s"},{"t":"poly","pts":[[248,34],[286,34],[286,72],[248,72]],"close":true,"c":"force4","w":1.8,"parte":"s"},{"t":"text","p":[267.0,58.95],"s":"f","c":"force4","size":17,"parte":"s"},{"t":"arrow","p":[140,88,280,88],"c":"force4","w":2.2,"parte":"s"},{"t":"text","p":[290,92],"s":"all by one place","c":"force4","size":13,"a":"start","parte":"s"},{"t":"text","p":[20,126],"s":"list","c":"muted","size":14,"a":"start"},{"t":"poly","pts":[[20,136],[58,136],[58,174],[20,174]],"close":true,"c":"force2","w":1.8},{"t":"text","p":[39.0,160.95],"s":"a","c":"force2","size":17},{"t":"arrow","p":[62,155,108,155],"c":"force2","w":2.2},{"t":"poly","pts":[[112,136],[150,136],[150,174],[112,174]],"close":true,"c":"force2","w":1.8},{"t":"text","p":[131.0,160.95],"s":"b","c":"force2","size":17},{"t":"poly","pts":[[204,136],[242,136],[242,174],[204,174]],"close":true,"c":"force2","w":1.8},{"t":"text","p":[223.0,160.95],"s":"c","c":"force2","size":17},{"t":"arrow","p":[246,155,292,155],"c":"force2","w":2.2},{"t":"poly","pts":[[296,136],[334,136],[334,174],[296,174]],"close":true,"c":"force2","w":1.8},{"t":"text","p":[315.0,160.95],"s":"d","c":"force2","size":17},{"t":"poly","pts":[[158,206],[196,206],[196,244],[158,244]],"close":true,"c":"force","w":1.8,"parte":"r"},{"t":"text","p":[177.0,230.95],"s":"X","c":"force","size":17,"parte":"r"},{"t":"arrow","p":[136,178,162,202],"c":"force3","w":2.6,"parte":"r"},{"t":"arrow","p":[194,202,216,178],"c":"force3","w":2.6,"parte":"r"},{"t":"text","p":[222,230],"s":"two arrows","c":"force3","size":14,"a":"start","parte":"r"}]}
---
$$\parte{s}{n-i\ \text{moves}}\qquad\qquad\parte{r}{2\ \text{arrows}}$$

[s] $n-i$ : in the array, all the elements from place $i$ on move by one box
[r] $2$ : in the list the arrow of the node before and that of the new node change
:::

| Operation | Array | Linked list |
|---|---|---|
| reading element $i$ | $1$ | $i$ |
| inserting at the start | $n$ | $1$ |
| inserting after a node already reached | up to $n$ | $1$ |
| adding at the end | $1$, almost always | $1$, with a pointer to the end |
| looking for a value | $n$ | $n$ |

**The stack** is made with an array: one pushes and pops at the end. **The queue** with a fixed array of $m$ boxes, used in a circle: the head is at $t$, the elements are $q$, the next free place is

$$(t+q)\bmod m,\qquad q<m.$$

::: legge Recognition of balanced brackets
A text has well-nested brackets if and only if, reading it from the left, every opening bracket is pushed on a stack, every closing one finds its companion on top and pops it, and at the end the stack is empty.
:::

The same stack serves a browser for the "back" button, a word processor for "undo", a processor to remember where a function was called from. A queue lies between those who produce and those who consume at different rates: printers, network packets, mouse clicks.

::: approfondimento Gap buffer
A word processor famous among programmers keeps the text in an array with a **gap** at the point where one is writing. The new letters fill the gap, and nobody moves. When the cursor changes place, the gap is transferred, copying the stretch of text it has passed over: a writer moves little, so the copies are short. Other programs keep two stores, the original text never modified and the additions at the end of a second list, and a list of stretches: "from here to here from the first, then these from the second". Adding a comma splits a stretch into three. Undoing means putting back the list as it was, because no character has ever been erased. In both cases the idea is the same: observe **where** one really works, and make that point cheap.
:::

## Worked examples {#esempi}

::: esempio Postfix calculator
Calculate `3 4 + 2 *`, in which every operator follows its numbers: a number is pushed on the stack, an operator pops two numbers and pushes the result. Then write $(8-3)\cdot(2+5)$ this way.

**The first.** Stack: $3$; $3,4$; `+` pops $4$ and $3$, pushes $7$; $7,2$; `*` pushes $14$.

**The second.** `8 3 - 2 5 + *`. Stack: $8,3\to5$; $5,2,5\to5,7$; $\to35$. The order matters: the first to leave is the **second** operand, and $8-3$ differs from $3-8$.

**The advantage.** The brackets have disappeared. Many compilers translate expressions into exactly this form.
:::

::: esempio Circular queue
A queue uses an array of $5$ boxes, with head $t=3$ and $q=4$ elements. Where are the elements? Where does the next one enter? And after an exit?

**Occupied.** $3,4,0,1$: the row continues from the start.

**The next.** $(3+4)\bmod5=2$. Then $q=5=m$: the queue is full.

**After an exit.** $t=4$, $q=4$, and the free place is $(4+4)\bmod5=3$, the one just left.
:::

The program checks the brackets of fragments of code, explaining where they break, and measures how many boxes move when writing in the middle of a text, with a simple array and with an array that has a gap.

```python Brackets and gaps
def brackets(text):
    closes, stack = {")": "(", "]": "[", "}": "{"}, []
    for k, c in enumerate(text):
        if c in "([{":
            stack.append((c, k))
        elif c in closes:
            if not stack or stack.pop()[0] != closes[c]:
                return f"{c} at place {k} is out of place"
    return f"{stack[-1][0]} at place {stack[-1][1]} stays open" if stack else "in order"

for t in ("f(a[i], {b: 1})", "(a[i)]", "g((x)"):
    print(t.ljust(16), brackets(t))

def moves(length, keys):
    """keys: places where a letter is typed, one after the other"""
    simple = gap = 0
    where = length
    for p in keys:
        simple += length - p
        gap += abs(p - where)
        length, where = length + 1, p + 1
    return simple, gap

phrase = [500 + k for k in range(200)] + [90_000 + k for k in range(200)]
print(moves(1_000_000, phrase))
>>> uscita
f(a[i], {b: 1})  in order
(a[i)]           ) at place 4 is out of place
g((x)            ( at place 1 stays open
(381940000, 1088800)
```

Writing four hundred letters at two points of a novel, the simple array moves almost four hundred million characters, the one with the gap a little more than a million: all to get to the first point and to change place, none for the writing.

## Common mistakes {#errori}

::: errore List insertion without search cost
Inserting costs one step **if one is already there**. Finding the place by walking from the head costs $i$. A list pays when whoever inserts has already arrived, for example while going through it.
:::

::: errore Removal from the head of an array
In Python `v.pop(0)` moves all the other elements. A queue made this way, emptied completely, costs about $\tfrac{n^2}2$ moves. We use `collections.deque`, which removes from both ends in one step.
:::

::: errore Loss of a reference in a list
To insert a node one writes the arrow of the new node **first**, then that of the previous one. Inverting the two steps erases the address of the rest of the list, and all that followed is unreachable.
:::

## Exercises {#esercizi}

::: esercizio Trace of stack operations [base]
We run: push $1$, push $2$, pop, push $3$, push $4$, pop, pop. What comes out, in order, and what remains? And with a queue?
>>> soluzione
**The stack.** Out come $2,4,3$. $1$ remains.
---
**The queue.** Out come $1,2,3$. $4$ remains.
:::

::: esercizio Address of an array element [base]
An array of $4$-byte integers starts at address $2000$. Where is element $25$? A table with $10$ columns, written row after row in the same way, where does it put the element of row $3$ and column $7$?
>>> soluzione
**The array.** $2000+25\cdot4=2100$.
---
**The table.** Before it there are $3$ rows of $10$ and $7$ elements: place $37$, address $2000+148=2148$. We count from zero.
:::

::: esercizio Queue implemented with two stacks [medio]
You have two stacks, `in` and `out`. Whoever arrives is pushed on `in`. To let someone out: if `out` is empty the whole of `in` is poured into it, then we pop from `out`. Why is the order that of a queue? How many moves does every element make in all?
>>> soluzione
**The order.** Pouring a stack inverts its order: the oldest ends up on top of `out`. As long as `out` has elements, they all arrived before those in `in`.
---
**The moves.** Everyone enters `in`, leaves it, enters `out`, leaves it: four at most.
---
**The cost.** A single exit can cost a lot, if we must pour. Over $n$ elements the total is at most $4n$: on average a fixed number per operation.
:::

::: esercizio Reversal of a linked list [medio]
A linked list $A\to B\to C\to D$ must be reversed by changing only the arrows, in one pass. Which three names are needed? Write the invariant and follow the steps.
>>> soluzione
**The names.** `done`, the head of the part already reversed; `now`, the first node still to be treated; `next`, its successor, saved before changing the arrow.
---
**The invariant.** Starting from `done` we read, backwards, the nodes already visited; starting from `now` we read the rest, untouched.
---
**The steps.** `done`: empty, $A$, $B\to A$, $C\to B\to A$, $D\to C\to B\to A$. `now` gets to the end and `done` is the answer. Four rounds, fixed memory.
:::

::: esercizio Permutations obtainable with a stack [avanzato]
Wagons $1,2,3$ enter a dead-end track in this order, and may leave at any time, the last in first. Which exit orders are possible? Prove that with $n$ wagons it is impossible that $c$, then $a$, then $b$ leave with $a<b<c$. How many orders remain for $n=4$?
>>> soluzione
**Three wagons.** $123$, $132$, $213$, $231$, $321$: five out of six. $312$ is missing.
---
**The impossibility.** When $c$ leaves, $a$ and $b$, which have smaller numbers, have already entered, and neither has left. In the stack $b$ entered after $a$, so it lies above: $b$ leaves before $a$. The order $c,a,b$ is excluded. $\square$
---
**How many.** If wagon $1$ leaves in place $k$, before it $2,\dots,k$ have left in one of the orders of $k-1$ wagons, after it the other $n-k$: $C_n=\sum_{k=1}^nC_{k-1}C_{n-k}$. With $C_0=1$: $1,2,5$ and $C_4=5+2+2+5=14$ out of $24$. They are the same numbers that count well-nested brackets, because "enters" is an opening bracket and "leaves" a closing one.
:::

## Did you get it? {#domande}

::: domanda Random access by index
A program reads millions of times "element number $i$", with $i$ chosen at random, and never inserts anything. Which structure pays?
( ) The linked list. | Every reading would go through half the list on average.
( ) The stack. | It shows only the last element.
(x) The array. | The address is calculated with a multiplication and an addition.
:::

::: domanda Structure for the undo command
Which structure is needed by the "undo" command of a drawing program?
( ) A queue: the operations are undone in the order in which they were made. | The oldest would be undone first.
( ) An array sorted by importance. | Importance makes no difference here: time matters.
(x) A stack: the last operation is undone first. | The last to arrive is the first to leave.
:::

::: domanda Position in a circular queue
A queue uses $8$ boxes, the head is at $6$ and there are $3$ elements. Where does the next one enter?
(x) In box $1$. | $(6+3)\bmod8=1$: the occupied ones are $6,7,0$.
( ) Nowhere: the queue is full. | There are three elements in eight places.
( ) In box $9$. | The boxes go from $0$ to $7$.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- A data structure fixes the price of every operation.
- The array calculates the address and pays for insertions; the list restitches two arrows and pays for readings.
- The stack returns the last to arrive, the queue the first.
- An array used in a circle makes a queue without moving anybody.
:::

**Before this lesson**: [Functions and problem decomposition](unit:fondamenti-di-programmazione-3). The price of jumps in memory is measured in [Memory and performance limits](unit:memoria-e-cache-4).

**After this lesson**: [Hash tables](unit:strutture-dati-2).

**Further reading**: D. E. Knuth, *The Art of Computer Programming*, volume 1, the chapter on information structures; R. Sedgewick and K. Wayne, *Algorithms*, the sections on stacks and queues.

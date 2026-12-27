---
unit: compilatori-2
titolo: Translating a tree
sottotitolo: From an expression to a row of instructions, with a stack of values and the proof that the result is the same
volume: Logimachina, galaxy of computer science
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema A calculator without brackets
In $1972$ a pocket calculator for scientists arrived with two keys missing: the brackets and the equals sign. To compute $(3+4)\cdot5$ one pressed `3`, enter, `4`, `+`, `5`, `×`. Those who got used to it found it faster than all the others, and no formula gave it trouble. How can a row of keys, without brackets, say everything that a formula says?
:::

## The idea in words {#idea}

::: idea The ingredients first
In the kitchen ingredients are prepared and then mixed. A well-written recipe lists them **before** the gesture that uses them: flour, eggs, knead; sugar, butter, whisk; combine. The reader puts each thing on the table, in order, and at every verb takes the last two and leaves the result there. The table is a **stack**. The recipe has no need to say "the eggs from before": they are on top.
:::

The analogy has two limits.

- In the kitchen the order between two preparations is free. Here it decides who is below and who is above: $8-3$ and $3-8$ are different recipes.
- A used ingredient is gone. The value of a name can be copied onto the table as many times as one likes, and the original stays in its place.

## The guided experiment {#esperimento}

::: previsione How tall is the stack?
We compute $(a+b)\cdot(c+d)$ with a stack, from left to right. How many values are on the stack at the moment when it is tallest?
( ) Two, because every operation uses two.
(x) Three.
( ) Four, one for each letter.
( ) Seven, one for each instruction.
>>> esito
The first sum is done with two values and leaves **one**. That one waits at the bottom while $c$ and $d$ go up: three. Writing $a+(b+(c+d))$ the four letters all wait, and four are needed.
:::

::: laboratorio compilatore
{"vista":"pila","scelte":[{"nome":"a formula","codice":["y = (a + b) * (c + d)"],"valori":{"a":1,"b":2,"c":3,"d":4}},{"nome":"all to the right","codice":["y = a + (b + (c + d))"],"valori":{"a":1,"b":2,"c":3,"d":4}},{"nome":"a choice","codice":["if x > 0:","    y = x","else:","    y = 0 - x"],"valori":{"x":-5}},{"nome":"a loop","codice":["s = 0","i = 1","while i <= n:","    s = s + i * i","    i = i + 1"],"valori":{"n":4}}],"passo":0}
---
In the third example find the two jumps: which one serves to avoid the wrong branch and which to leave the right one? In the fourth, before starting, predict how many times instruction $5$ will act.
:::

## The formalism {#formalismo}

The machine has a stack of values, a list of names and six instructions: `put` a number on top, `load` a name and put its value on top, `store` the top into a name, `do` an operation between the two top values, `jump to` an instruction, `if false jump to`, which removes the top and decides.

::: definizione The translation of an expression
We write $C(e)$ for the instructions that compute $e$, and define it by travelling the tree:

$$C(n)=\text{put }n\qquad C(x)=\text{load }x\qquad C(a\circ b)=C(a)\;\,C(b)\;\,\text{do }\circ$$
:::

::: lettura First the children, then the parent
{"w":446,"h":186,"items":[{"t":"line","p":[98.4,50.3,77.6,79.7],"c":"muted","w":1.8},{"t":"line","p":[122.6,49.6,147.4,80.4],"c":"muted","w":1.8},{"t":"line","p":[57.3,114.0,44.7,140.0],"c":"muted","w":1.8},{"t":"line","p":[75.2,113.8,88.8,140.2],"c":"muted","w":1.8},{"t":"circle","p":[110,34,19],"c":"force","w":2,"vuoto":true,"fill":"none","parte":"o"},{"t":"text","p":[110,40.3],"s":"×","c":"force","size":18,"parte":"o"},{"t":"circle","p":[66,96,19],"c":"force2","w":2,"vuoto":true,"fill":"none","parte":"a"},{"t":"text","p":[66,102.3],"s":"+","c":"force2","size":18,"parte":"a"},{"t":"circle","p":[36,158,17],"c":"force2","w":2,"vuoto":true,"fill":"none","parte":"a"},{"t":"text","p":[36,163.95],"s":"a","c":"force2","size":17,"parte":"a"},{"t":"circle","p":[98,158,17],"c":"force2","w":2,"vuoto":true,"fill":"none","parte":"a"},{"t":"text","p":[98,163.95],"s":"b","c":"force2","size":17,"parte":"a"},{"t":"circle","p":[160,96,17],"c":"force3","w":2,"vuoto":true,"fill":"none","parte":"b"},{"t":"text","p":[160,101.95],"s":"c","c":"force3","size":17,"parte":"b"},{"t":"poly","pts":[[238,12],[356,12],[356,41],[238,41]],"close":true,"c":"force2","w":2.0,"parte":"a"},{"t":"text","p":[297.0,32.1],"s":"load a","c":"force2","size":16,"parte":"a"},{"t":"poly","pts":[[238,46],[356,46],[356,75],[238,75]],"close":true,"c":"force2","w":2.0,"parte":"a"},{"t":"text","p":[297.0,66.1],"s":"load b","c":"force2","size":16,"parte":"a"},{"t":"poly","pts":[[238,80],[356,80],[356,109],[238,109]],"close":true,"c":"force2","w":2.0,"parte":"a"},{"t":"text","p":[297.0,100.1],"s":"do +","c":"force2","size":16,"parte":"a"},{"t":"poly","pts":[[238,114],[356,114],[356,143],[238,143]],"close":true,"c":"force3","w":2.0,"parte":"b"},{"t":"text","p":[297.0,134.1],"s":"load c","c":"force3","size":16,"parte":"b"},{"t":"poly","pts":[[238,148],[356,148],[356,177],[238,177]],"close":true,"c":"force","w":2.0,"parte":"o"},{"t":"text","p":[297.0,168.1],"s":"do ×","c":"force","size":16,"parte":"o"},{"t":"arrow","p":[188,96,230,96],"c":"muted","w":2.4},{"t":"poly","pts":[[376,12],[405,12],[405,41],[376,41]],"close":true,"c":"force2","w":1.6},{"t":"text","p":[390.5,31.75],"s":"a","c":"force2","size":15},{"t":"poly","pts":[[376,46],[405,46],[405,75],[376,75]],"close":true,"c":"force2","w":1.6},{"t":"text","p":[390.5,65.75],"s":"a","c":"force2","size":15},{"t":"poly","pts":[[408,46],[437,46],[437,75],[408,75]],"close":true,"c":"force2","w":1.6},{"t":"text","p":[422.5,65.75],"s":"b","c":"force2","size":15},{"t":"poly","pts":[[376,80],[405,80],[405,109],[376,109]],"close":true,"c":"force2","w":1.6},{"t":"text","p":[390.5,99.75],"s":"s","c":"force2","size":15},{"t":"poly","pts":[[376,114],[405,114],[405,143],[376,143]],"close":true,"c":"force3","w":1.6},{"t":"text","p":[390.5,133.75],"s":"s","c":"force3","size":15},{"t":"poly","pts":[[408,114],[437,114],[437,143],[408,143]],"close":true,"c":"force3","w":1.6},{"t":"text","p":[422.5,133.75],"s":"c","c":"force3","size":15},{"t":"poly","pts":[[376,148],[405,148],[405,177],[376,177]],"close":true,"c":"force","w":1.6},{"t":"text","p":[390.5,167.75],"s":"r","c":"force","size":15}]}
---
$$C\big(\parte{a}{(a+b)}\parte{o}{\times}\parte{b}{c}\big)=\parte{a}{C(a+b)}\;\;\parte{b}{C(c)}\;\;\parte{o}{\text{do }\times}$$

[a] $a+b$ : the **left** child leaves a value on top
[b] $c$ : the **right** child leaves another above it
[o] $\times$ : the **parent** takes both and leaves the result
:::

It is the visit of the tree in which every node comes after its children. The resulting row is called **reverse Polish notation**, and brackets are superfluous: the position already says who goes with whom.

**The lines.** `x = e` becomes $C(e)$ followed by `store x`. A loop `while e: body` becomes:

| where | instructions |
|---|---|
| start | $C(e)$ |
| | `if false jump to` end |
| | the body, translated |
| | `jump to` start |
| end | what follows |

The address of "end" is unknown when the first jump is written: the place is left empty and filled in later.

::: legge The translation preserves the value
Running $C(e)$ starting from a stack $s$ ends with the stack $s$ and the value of $e$ on top; the names stay as they were.
:::

::: approfondimento A machine that does not exist
The notation without brackets comes from the logician Jan Łukasiewicz, who in the nineteen-twenties wrote the sign in front of the arguments; putting it after was an idea of the first years of computing, and in $1961$ Burroughs presented a real computer, the B5000, with the stack in place of the registers. Today the stack lives mostly in imaginary machines. Java, in $1995$, compiled for a stack machine that was the same everywhere, and every real computer imitated it: the same file ran on all of them. Python does the same, and its instructions can be read with the module `dis`. Since $2017$ the programs that browsers download in WebAssembly are instructions for a stack machine. The reason is always that one: translating towards a stack is easy and provable, and the dirty work with registers is postponed to the [fourth lesson](unit:compilatori-4).
:::

## The proofs {#dimostrazione}

**The translation is correct.** We proceed by induction on the tree. Call $v(e)$ the value of $e$ with the current names. If $e$ is a number or a name, $C(e)$ is a single instruction that puts $v(e)$ on top: true. Let $e=a\circ b$, and start from the stack $s$. By hypothesis $C(a)$ leads to $s$ with $v(a)$ on top, without touching the names. From there $C(b)$, again by hypothesis, adds $v(b)$: what was below stays still, and this is the point where the hypothesis is needed for **any** starting stack. `do` $\circ$ removes the two values and puts $v(a)\circ v(b)=v(e)$. $\square$

**How much the stack grows.** Let $h(e)$ be the maximum height reached. A leaf wants $1$. For $a\circ b$ we compute $a$ with height $h(a)$, then compute $b$ with one value already placed:

$$h(a\circ b)=\max\big(h(a),\;1+h(b)\big).$$

A sum of $n$ terms gathered to the left has $h=2$, gathered to the right $h=n$. The result is the same, the table needed is not. $\square$

## Worked examples {#esempi}

::: esempio An absolute value
`if x > 0: y = x` otherwise `y = 0 - x`, with $x=-5$. The instructions are eleven.

**The choice.** $1$ load x, $2$ put 0, $3$ do >, $4$ if false jump to $8$. The stack goes from $[-5]$ to $[-5,0]$ to $[\text{false}]$, and the jump empties it.

**The two branches.** $5$ load x, $6$ store y, $7$ jump to $12$, that is beyond the end. Then $8$ put 0, $9$ load x, $10$ do −, $11$ store y.

**The path.** With $x=-5$ eight are executed: $1,2,3,4,8,9,10,11$, and $y=5$. Without jump $7$, with $x$ positive the second branch would be executed too, and the first would be wiped out.
:::

The program translates Python expressions with the definition above, runs them on a stack, and puts the law to the test on a thousand expressions drawn at random.

```python A compiler in twenty lines
import ast
import operator
import random

SIGNS = {ast.Add: "+", ast.Sub: "-", ast.Mult: "*"}
DOES = {"+": operator.add, "-": operator.sub, "*": operator.mul}

def translate(e):
    match e:
        case ast.Constant(value=n):
            return [("put", n)]
        case ast.Name(id=x):
            return [("load", x)]
        case ast.BinOp(left=a, op=o, right=b):
            return translate(a) + translate(b) + [("do", SIGNS[type(o)])]

def run(code, names):
    stack, tallest = [], 0
    for what, x in code:
        if what == "do":
            b, a = stack.pop(), stack.pop()
            x = DOES[x](a, b)
        stack.append(names[x] if what == "load" else x)
        tallest = max(tallest, len(stack))
    return stack, tallest

def compiled(text):
    return translate(ast.parse(text, mode="eval").body)

def at_random(depth):
    if depth == 0 or random.random() < 0.2:
        return random.choice("abc123")
    return f"({at_random(depth - 1)} {random.choice('+-*')} {at_random(depth - 1)})"

names = {"a": 7, "b": -2, "c": 5}
print(" ".join(str(x) for _, x in compiled("(a + b) * (c - 3)")))
for text in ("((a + b) + c) + 1", "a + (b + (c + 1))"):
    print(text, *run(compiled(text), names))
random.seed(7)
trials = [at_random(5) for _ in range(1000)]
print(sum(run(compiled(t), names)[0] == [eval(t, dict(names))] for t in trials), "in a thousand")
>>> uscita
a b + c 3 - *
((a + b) + c) + 1 [11] 2
a + (b + (c + 1)) [11] 4
1000 in a thousand
```

The first line is the formula without brackets. The two sums give the same value, one with two places on the stack and the other with four. The thousand trials have confirmed a law already proved: they serve to check the **program**, which might have copied the definition badly.

## Common mistakes {#errori}

::: errore Taking the two values in the wrong order
The first to be removed is the one on the **right**: it went up last. With addition the mistake is invisible, with subtraction $8-3$ becomes $-5$.
:::

::: errore Forgetting the jump at the end of the first branch
An `if` with an `else` wants two jumps: one at the start to avoid the first branch, one at the end of the first to avoid the second. Without it, both are executed.
:::

::: errore Leaving values on the stack
After a whole line the stack must return to what it was. A translation that forgets one value at every turn of a loop works in short trials and fills the memory in long ones.
:::

## Exercises {#esercizi}

::: esercizio Removing the brackets [base]
Write in reverse Polish notation: (a) $(3+4)\cdot5$; (b) $3+4\cdot5$; (c) $(8-2)-(5-1)$. Then compute $7\;2\;3\;\times\;-$.
>>> soluzione
**(a)** $3\;4\;+\;5\;\times$. **(b)** $3\;4\;5\;\times\;+$. **(c)** $8\;2\;-\;5\;1\;-\;-$.
---
**The computation.** $2\cdot3=6$ takes the place of the two on top; then $7-6=1$.
:::

::: esercizio The height of the stack [base]
With $h(a\circ b)=\max(h(a),1+h(b))$ and $h=1$ for the leaves, compute the height of: (a) $a-b$; (b) $a\cdot b+c\cdot d$; (c) $a\cdot(b+c\cdot(d+e))$.
>>> soluzione
**(a)** $\max(1,2)=2$. **(b)** The two products have $2$: $\max(2,1+2)=3$.
---
**(c)** From inside: $d+e$ gives $2$; $c\cdot(\dots)$ gives $3$; $b+\dots$ gives $4$; $a\cdot\dots$ gives $5$. Every letter waits for the next one.
:::

::: esercizio Counting the instructions of a loop [medio]
The loop of the laboratory adds the squares from $1$ to $n$. The instructions are: $4$ for the first two lines, $4$ for the condition with its jump, $6$ for `s = s + i * i`, $4$ for `i = i + 1`, $1$ to go back. How many are executed as a function of $n$? Check with $n=4$.
>>> soluzione
**The count.** The condition is checked $n+1$ times, the body and the return $n$ times: $4+4(n+1)+(6+4+1)\,n=8+15n$.
---
**With $n=4$.** $8+60=68$, as in the laboratory. The instructions **written** are $19$ whatever $n$ is.
:::

::: esercizio Swapping the children [medio]
For $a\circ b$ with $\circ$ a sum or a product we can compute first $b$ and then $a$. (a) By which rule is the order chosen to keep the stack low? (b) By how much does the height of $a+(b+(c+d))$ fall? (c) When would the swap change the meaning, even with addition?
>>> soluzione
**(a)** First the child that wants more room. If $h(a)\ne h(b)$, the height becomes $\max(h(a),h(b))$; if they are equal it is $h(a)+1$.
---
**(b)** $c+d$ wants $2$; then $b$ and $a$ are added, one at a time, afterwards: $2$ instead of $4$. It is the rule of the [registers needed](unit:istruzioni-e-assembly-1).
---
**(c)** If the children are function calls with effects: `read() + read()` takes two lines from a file, and who goes first matters. We need to know that they are [pure](unit:oggetti-e-funzioni-3).
:::

::: esercizio Stopping halfway [avanzato]
`a and b` must compute `b` only if `a` is true. (a) Translate it with the six kinds of instruction, using jumps. (b) Prove that it leaves a single value on the stack, in every case. (c) Why would the law above, which always computes both children, be wrong for `n != 0 and s / n > 2`?
>>> soluzione
**(a)** $C(a)$; `if false jump to` F; $C(b)$; `jump to` E; F: `put false`; E: what follows.
---
**(b)** After $C(a)$ there is one extra value, and the jump removes it. If it was true, $C(b)$ adds one and we jump to E. If it was false, `put false` adds one. In both cases we reach E with one value above the starting stack, and it is the right one: $b$ if $a$ is true, false otherwise. $\square$
---
**(c)** With $n=0$ it would compute $s/n$ anyway and stop because of the division. The order is part of the meaning, and the translation must respect it.
:::

## Did you get it? {#domande}

::: domanda Why positions are enough
In $3\;4\;+\;5\;\times$ the brackets are missing. What replaces them?
( ) An agreement between writer and reader, case by case. | The rule is one for all formulas.
(x) The point at which each sign appears: it acts on the two values just before it. | Every sign finds its arguments on top of the stack.
( ) The precedence of $\times$ over $+$. | Here the precedences have vanished: the $+$ acts first.
:::

::: domanda The right hypothesis for the induction
In the proof, why do we speak of an arbitrary starting stack?
(x) Because the right child starts with the value of the left one already placed. | If the hypothesis held only for the empty stack, it would be missing there.
( ) Because the stack may be full. | The proof assumes that there is enough room.
( ) To make the statement more general, without a real reason. | With the less general statement the induction stops.
:::

::: domanda The jump to fill in
While a loop is being translated, why does the first jump stay without a destination for a while?
(x) Because the length of the body is still unknown. | We shall know where it ends after translating it.
( ) Because jumps are always written at the end. | The one going back to the start already knows its address.
( ) Because the condition has yet to be computed. | It is computed when the program runs; here we are translating.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- An expression is translated by visiting the tree: first the children, then the operation.
- The brackets vanish, because every operation finds its arguments on top of the stack.
- Choices and loops become jumps, some to be completed when the destination is known.
- That the translation preserves the value is proved by induction on the tree.
:::

**Before this lesson**: [From text to tree](unit:compilatori-1), [From the program to the instructions](unit:istruzioni-e-assembly-1).

**After this lesson**: [Improving without changing](unit:compilatori-3).

**Further reading**: R. Nystrom, *Crafting Interpreters*, 2021; J. McCarthy, J. Painter, *Correctness of a Compiler for Arithmetic Expressions*, 1967.

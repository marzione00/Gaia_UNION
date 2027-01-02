---
unit: ricorsione-4
titolo: Recursive structures and languages
sottotitolo: Expressions, powers, queens on the chessboard, curves that repeat
volume: Logimachina, galaxy of computer science
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Interpretation of an arithmetic expression
A calculator receives the line $2\cdot(3+4)-5$ and answers $9$. For a person it is easy: first the bracket, then the product, finally the difference. How do we explain it to a program, which has to cope even with brackets nested twenty levels deep?
:::

Reading from left to right falls short: on meeting $2\cdot$ the product has to be suspended until the value of the bracket is known. Inside the bracket there is another expression, which might contain still others.

The decisive observation concerns the form: **an expression is a number, or an operation between two expressions**. The definition contains itself. Structures defined in this way are everywhere: the folders of a disk, web pages, the sentences of a language, the branches of a tree or of a river. This lesson gathers four cases in which recursion is the natural tool.

## The idea in words {#idea}

::: idea The function takes the shape of the data
When the data are defined recursively, the function that processes them almost writes itself. For each way in which a piece of data can be made there is a case in the function, and where the data contain another piece of data of the same type the function contains a call to itself.
:::

To compute an expression two cases are therefore enough. If it is a number, the result is that number. If it is an operation, we compute the two expressions that make it up and apply the operation to the results. The brackets have already done their job when the structure was built: they say what is inside what.

Nesting dolls give an immediate picture. To know how many there are we open the first, count those it contains and add one. The last, which is solid, counts as one.

The analogy has two limits.

- A doll contains only one other doll. An expression contains two, and the structure that results is a tree.
- Opening the dolls we proceed in a forced order. In a tree we can choose whether to visit one branch first, the other, or the node, and the choice changes what we obtain.

## The guided experiment {#esperimento}

Let us start from a recursive structure hidden in a number. The exponent $13$ is halved like this: $13\to 6\to 3\to 1\to 0$. By following this chain a power is computed with very few multiplications.

::: previsione Number of multiplications for a power
To compute $2^{13}$ by multiplying $2$ by itself twelve multiplications are needed. Fast exponentiation halves the exponent at every call. How many calls does it open, counting the one with exponent $0$?
( ) Thirteen.
( ) Seven, that is, half.
(x) Five.
( ) Two.
>>> esito
The exponents are $13$, $6$, $3$, $1$ and $0$: five calls. On the way back each result is squared, and when the exponent is odd it is multiplied once more by the base. With an exponent of $1000$ digits the calls would be about $3300$, whereas the direct method would require more operations than there are atoms in the universe.
:::

::: laboratorio ricorsione
{"algoritmo":"potenza","valori":{"b":2,"e":13},"scelte":["potenza"]}
---
Follow the ascent: $1$, $2$, $8$, $64$, $8192$. Then try exponent $16$ and exponent $15$, and explain the difference in the number of multiplications.
:::

Fast exponentiation is one of the ingredients of cryptography. The RSA system, which has its own station in Vallarcana, raises numbers with hundreds of digits to equally large exponents, and without this method it would be unusable.

## The formalism {#formalismo}

::: definizione Binary tree
A **binary tree** is empty, or it is made of a node with a value and of two binary trees, the left subtree and the right subtree. A node with both subtrees empty is called a **leaf**.
:::

An arithmetic expression is a tree in which the leaves are numbers and the other nodes are operations.

::: lettura The value of a node
{"w":430,"h":244,"items":[{"t":"line","p":[250,32,150,92],"c":"force2","w":2.2,"parte":"s"},{"t":"line","p":[250,32,350,92],"c":"force3","w":2.2,"parte":"d"},{"t":"line","p":[150,92,80,152],"c":"force2","w":2.2,"parte":"s"},{"t":"line","p":[150,92,220,152],"c":"force2","w":2.2,"parte":"s"},{"t":"line","p":[220,152,170,212],"c":"force2","w":2.2,"parte":"s"},{"t":"line","p":[220,152,270,212],"c":"force2","w":2.2,"parte":"s"},{"t":"circle","p":[250,32,19],"c":"body","parte":"o"},{"t":"text","p":[250,39],"s":"−","size":21,"c":"force","parte":"o"},{"t":"circle","p":[150,92,19],"c":"body","parte":"s"},{"t":"text","p":[150,99],"s":"·","size":21,"c":"force2","parte":"s"},{"t":"circle","p":[350,92,19],"c":"body","parte":"d"},{"t":"text","p":[350,99],"s":"5","size":21,"c":"force3","parte":"d"},{"t":"circle","p":[80,152,19],"c":"body","parte":"s"},{"t":"text","p":[80,159],"s":"2","size":21,"c":"force2","parte":"s"},{"t":"circle","p":[220,152,19],"c":"body","parte":"s"},{"t":"text","p":[220,159],"s":"+","size":21,"c":"force2","parte":"s"},{"t":"circle","p":[170,212,19],"c":"body","parte":"s"},{"t":"text","p":[170,219],"s":"3","size":21,"c":"force2","parte":"s"},{"t":"circle","p":[270,212,19],"c":"body","parte":"s"},{"t":"text","p":[270,219],"s":"4","size":21,"c":"force2","parte":"s"},{"t":"text","p":[96,60],"s":"14","size":16,"c":"force2","parte":"s"},{"t":"text","p":[388,66],"s":"5","size":16,"c":"force3","parte":"d"},{"t":"text","p":[312,24],"s":"14 − 5 = 9","size":16,"c":"force","a":"start","parte":"o"}]}
---
$$v=\parte{s}{v_{\text{left}}}\;\parte{o}{\circ}\;\parte{d}{v_{\text{right}}}$$

The tree represents $2\cdot(3+4)-5$. The root is the last operation to be carried out.
[s] $v_{\text{left}}$ : the value of the left subtree, obtained with the same rule; here $14$
[o] $\circ$ : the operation written in the node; here subtraction
[d] $v_{\text{right}}$ : the value of the right subtree; here a leaf, which is worth $5$
:::

To visit a tree means to pass through all its nodes. The order depends on when the node is processed with respect to the two calls, and the three possibilities have a name.

| Visit | Order | Result on the example |
|---|---|---|
| preorder | node, left, right | $-\;\;\cdot\;\;2\;\;+\;\;3\;\;4\;\;5$ |
| inorder | left, node, right | $2\cdot 3+4-5$ |
| postorder | left, right, node | $2\;\;3\;\;4\;\;+\;\;\cdot\;\;5\;\;-$ |

The inorder visit returns the usual notation and loses the brackets. The postorder visit makes them unnecessary: each operation follows its two operands, and a machine can compute it by reading from left to right with the help of a stack.

A second scheme concerns searches that proceed by trial. In **backtracking** a solution is built one piece at a time. At each step we try a permitted choice, carry on with a recursive call and, on the way back, undo the choice in order to try the next. The call tree contains all the attempts, and a branch is abandoned as soon as we see that it cannot lead to a solution.

## The proof {#dimostrazione}

Recursive structures are reasoned about with **structural induction**: we prove the statement for the simplest cases, then show that, if it holds for the components, it holds for the whole.

::: legge Number of operations in an expression
An expression with $n$ numbers contains exactly $n-1$ operations, whatever the arrangement of the brackets.
:::

**Proof.** *Base.* An expression made of a single number has $n=1$ and no operations: $1-1=0$.

*Step.* A compound expression is an operation between two simpler expressions, with $a$ and $b$ numbers. By the induction hypothesis the two contain $a-1$ and $b-1$ operations. The whole expression contains $a+b$ numbers and $(a-1)+(b-1)+1=(a+b)-1$ operations. $\square$

::: legge Number of nodes and height
A binary tree of height $h$, counted in levels of nodes, has at most $2^h-1$ nodes.
:::

**Proof.** *Base.* The empty tree has height $0$ and zero nodes: $2^0-1=0$.

*Step.* In a tree of height $h\ge 1$ each subtree has height at most $h-1$, hence by hypothesis at most $2^{h-1}-1$ nodes. Altogether the nodes are at most $1+2(2^{h-1}-1)=2^h-1$. $\square$

The second result can also be read backwards: to hold a million nodes $20$ levels are enough, provided the tree is well filled. The structures that find one item among millions in a few steps rest on this.

## Worked examples {#esempi}

::: esempio Evaluation of an expression tree
Represent $2\cdot(3+4)-5$ and compute it.

**The representation.** A number is a number; an operation is a triple: symbol, left, right. The expression becomes `("-", ("*", 2, ("+", 3, 4)), 5)`.

**The function.** The cases are those of the definition.

```python The value of an expression
def value(e):
    if isinstance(e, int):
        return e
    symbol, left, right = e
    a, b = value(left), value(right)
    if symbol == "+":
        return a + b
    if symbol == "-":
        return a - b
    return a * b

def postorder(e):
    if isinstance(e, int):
        return str(e)
    symbol, left, right = e
    return postorder(left) + " " + postorder(right) + " " + symbol

expression = ("-", ("*", 2, ("+", 3, 4)), 5)
print(value(expression))
print(postorder(expression))
>>> uscita
9
2 3 4 + * 5 -
```

**The execution.** The root asks for the value of the product, which asks for that of $2$ and that of the sum. The sum answers $7$, the product $14$, the root $14-5=9$. The correct order of the operations emerges from the structure, without any additional rule.
:::

::: esempio Eight queens problem
In how many ways can eight queens be placed on a chessboard so that none attacks another? Two queens attack each other if they share a row, a column or a diagonal.

**The decision.** Each row contains exactly one queen. We proceed row by row, choosing the column.

**The check.** A column $c$ is free if no queen already placed stands in the same column or on the same diagonal. Two squares are on the same diagonal when the distance between the columns is equal to that between the rows.

**Retracing our steps.** After the recursive call the queen is removed, and the next column is tried.

```python The queens problem
def is_free(columns, c):
    r = len(columns)
    return all(c != d and abs(c - d) != r - i for i, d in enumerate(columns))

def queens(n, columns):
    if len(columns) == n:
        return 1
    total = 0
    for c in range(n):
        if is_free(columns, c):
            columns.append(c)
            total += queens(n, columns)
            columns.pop()
    return total

for n in range(4, 9):
    print(n, queens(n, []))
>>> uscita
4 2
5 10
6 4
7 40
8 92
```

**The saving.** With one queen per row the possible arrangements are $8^8=16\,777\,216$. The program opens only $2057$ calls, because it abandons an arrangement as soon as two queens attack each other.
:::

::: esempio Koch curve
The Koch curve is built like this: we divide a segment into three equal parts and replace the middle one with two segments of the same length, forming a spike. Then we repeat on each of the four segments obtained. Starting from the sides of an equilateral triangle we obtain a snowflake. How long is its outline?

**The recurrence.** At each step one segment becomes four segments, each a third as long. The length is multiplied by $\tfrac43$.

**The solution.** With initial side $1$ the perimeter after $n$ steps is $P_n=3\left(\tfrac43\right)^n$. After four steps it is $3\cdot\tfrac{256}{81}\approx 9.48$.

**The limit.** Since $\tfrac43>1$, the perimeter grows beyond every value. The figure nevertheless stays inside a circle slightly larger than the initial triangle: an outline of infinite length encloses a finite area, which the last exercise computes.
:::

## Common mistakes {#errori}

::: errore Excessive recursion depth
Python normally accepts about a thousand nested calls. A function that goes through a list of ten thousand elements with one call per element is interrupted, even if it is correct. It pays to reserve recursion for structures whose depth grows slowly, such as well-filled trees and halvings, and to use a loop to go through long sequences.
:::

::: errore Choice not undone in backtracking
In backtracking the list of choices is shared by all the calls. If after the return the line that removes the last queen is missing, the following attempts start from an already dirty chessboard and the count comes out wrong, without any error message. The pair “do, undo” should be written together, around the call.
:::

::: errore Graph visit without memory of the nodes
In a tree each node is reached by a single road. In a maze, or in a network of web pages, we can come back to the starting point, and a naive recursive visit goes on for ever. The remedy is to mark the places already visited before carrying on.
:::

## Exercises {#esercizi}

::: esercizio Traversals of a tree [base]
Draw the tree of $(1+2)\cdot 3$ and write the preorder, inorder and postorder visits.
>>> soluzione
**The tree.** The last operation is the product, which stands at the root. On the left there is the sum, with leaves $1$ and $2$; on the right the leaf $3$.
---
**Preorder.** Node, left, right: $\cdot\;+\;1\;2\;3$.
---
**Inorder.** Left, node, right: $1+2\cdot 3$. Without brackets the meaning changes: it would be worth $7$ instead of $9$.
---
**Postorder.** Left, right, node: $1\;2\;+\;3\;\cdot$. Here the brackets are unnecessary.
:::

::: esercizio Height of an expression tree [base]
Write the recursive definition of the height of an expression, in levels of nodes, and compute it for $2\cdot(3+4)-5$. Check the relation between numbers and operations.
>>> soluzione
**The definition.** A number has height $1$. An operation has height $1$ plus the greater of the heights of the two subtrees.
---
**The calculation.** $3+4$ has height $2$. The product has height $1+\max(1,2)=3$. The root has height $1+\max(3,1)=4$.
---
**The check.** There are four numbers and three operations. The nodes are $7$, fewer than the maximum $2^4-1=15$ allowed by the height.
:::

::: esercizio Area of a connected region [medio]
In a grid some squares are walls. Write a function that counts the squares reachable from a point, moving horizontally and vertically. Why must the visited squares be marked?
>>> soluzione
**The definition.** A square outside the grid, a wall or a square already visited contributes $0$. Any other contributes $1$ plus the contributions of its four neighbours.
---
**The mark.** Two neighbouring squares call each other. Without a mark the first would visit the second, which would visit the first, and so on.
---
**The code.**

```python Reachable squares
grid = [
    ". # . .",
    ". # # .",
    ". . . #",
    "# . # .",
]
squares = [row.split() for row in grid]

def stain(r, c):
    inside = 0 <= r < 4 and 0 <= c < 4
    if not inside or squares[r][c] != ".":
        return 0
    squares[r][c] = "o"
    return 1 + stain(r + 1, c) + stain(r - 1, c) + stain(r, c + 1) + stain(r, c - 1)

print(stain(0, 0))
>>> uscita
6
```
---
**The check.** From the top left corner we go down through three squares, then right by two, and find one more below: $3+2+1=6$. The squares at the top right and the one at the bottom right stay isolated.
:::

::: esercizio Perimeter of the Koch snowflake [medio]
A Koch snowflake starts from a triangle of side $1$. After how many steps does the perimeter exceed $100$? How many segments make it up at that point?
>>> soluzione
**The condition.** $3\left(\tfrac43\right)^n>100$, that is, $\left(\tfrac43\right)^n>33.3$.
---
**The logarithms.** $n>\dfrac{\ln 33.3}{\ln(4/3)}\approx\dfrac{3.507}{0.2877}\approx 12.2$. We need $13$ steps.
---
**The segments.** The number of segments is multiplied by $4$ at every step: $3\cdot 4^{13}=201\,326\,592$. Each is $3^{-13}$ long, about six ten-millionths.
:::

::: esercizio Area of the Koch snowflake [avanzato]
Let $A_0$ be the area of the initial triangle of the Koch snowflake. Find the area of the limiting figure.
>>> soluzione
**What is added.** At step $k$ a triangle is added on every existing segment. The segments before step $k$ are $3\cdot 4^{k-1}$.
---
**The area of each triangle.** The side of the triangles added at step $k$ is $3^{-k}$ times the initial one, so the area is $A_0/9^k$.
---
**The sum.** The area added at step $k$ is $3\cdot 4^{k-1}\cdot\dfrac{A_0}{9^k}=\dfrac34\left(\dfrac49\right)^k A_0$. Adding over all the steps gives a geometric series: $\dfrac34\cdot\dfrac{4/9}{1-4/9}=\dfrac34\cdot\dfrac45=\dfrac35$.
---
**The result.** The limiting area is $A_0+\tfrac35A_0=\tfrac85A_0$. The perimeter diverges because at each step it is multiplied by $\tfrac43$, the area converges because the contributions are multiplied by $\tfrac49$.
:::

## Did you get it? {#domande}

::: domanda Recursive data structure
A document contains paragraphs and sections, and each section contains in turn paragraphs and sections. Which function counts the paragraphs in the most natural way?
( ) One loop inside another, one for the sections and one for the paragraphs. | Two loops reach two levels. Sections can be nested to any depth.
(x) A function that adds up the direct paragraphs and calls itself on each section contained. | The function traces the definition: where the document contains a section, the function contains a call.
( ) A function that divides the document into two halves. | Halving is arbitrary: it might cut a section in two. The structure already suggests how to divide.
:::

::: domanda Evaluation of postfix notation
What is the value of the expression written in postorder form $5\;\;1\;\;2\;\;+\;\;\cdot$?
( ) $7$ | It would be $5\cdot 1+2$. In postorder form an operation acts on the two values that immediately precede it.
(x) $15$ | The sign $+$ acts on $1$ and $2$ and gives $3$; the sign $\cdot$ acts on $5$ and $3$.
( ) $11$ | It would be $5\cdot 2+1$. The addition concerns the two nearest values, $1$ and $2$.
:::

::: domanda Pruning of the search tree
In the queens problem, why does the program open only $2057$ calls instead of the millions of possible arrangements?
( ) Because it stores the results already computed. | The partial positions are all different, and the program keeps no record of the results.
( ) Because it tries only some columns chosen at random. | It tries all the permitted columns of every row: the count is complete.
(x) Because a partial arrangement with two queens attacking each other is discarded together with all its continuations. | A single check eliminates a whole subtree. The earlier the conflict appears, the greater the saving.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- If the data are defined recursively, the function that processes them has the same shape: one case for each way of building them.
- An expression is a tree. Its value is computed from the leaves towards the root, and the order of the visit decides the notation obtained.
- Backtracking explores a tree of choices: we try, carry on, undo. What counts is discarding early the branches with no future.
- Structural induction proves properties of trees with the same scheme as the functions that go through them.
- The depth of the recursion deserves attention: long sequences are gone through with a loop.
:::

**Before this lesson**: [Recursive design of algorithms](unit:ricorsione-3).

**Elsewhere in the cluster**: a parser builds the tree of an expression starting from the text, and the station *Grammars and parsers* explains how. The first step of that work, recognising numbers and symbols, is entrusted to [finite automata](unit:automi-1).

**To try the code**: [Ars Programmandi](https://marzione00.github.io/Ars_Programmandi/en/lab.html?language=python).

**Further reading**: R. Sedgewick and K. Wayne, *Algorithms*; B. Mandelbrot, *The Fractal Geometry of Nature*, for the Koch curve and figures that repeat.

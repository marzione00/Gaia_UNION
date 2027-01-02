---
unit: ricorsione-1
titolo: Recursive definition of a function
sottotitolo: Delegating a smaller problem of the same kind
volume: Logimachina, galaxy of computer science
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Counting files in nested folders
A folder contains files and other folders, which in turn contain files and folders, and so on. How many files are there altogether?
:::

With a loop it is easy to count the files on the first level. The second level needs a loop inside the loop, the third yet another one. The number of levels, however, changes from folder to folder and is discovered only by looking inside: any number of loops written in advance will be wrong for some folder.

The difficulty comes from the shape of the problem. A folder is made of pieces that resemble it, the subfolders, and a program that follows this shape must be able to apply to each piece the same procedure that it applies to the whole. **Recursion** is the tool that makes this possible.

## The idea in words {#idea}

::: idea Trusting whoever solves a smaller case
To count the files in a folder we count the ones we see at once, then ask each subfolder how many it contains and add up the answers. The subfolder uses the same procedure. The chain of questions stops at folders without subfolders, which can answer on their own.
:::

Whoever writes the function has to make a rather unnatural move: to suppose that the function, still unfinished, already works on smaller cases. The trust is justified if two things are true. The simplest case receives a direct answer. Every other case is reduced to strictly simpler cases.

An analogy: you are queuing at a counter and want to know your position without leaving the queue. You ask the person in front of you what their position is; to their number you will add one. They ask the same question of the person ahead. The question travels up the queue to the first person, who answers “one” without asking anybody. Then the answers come back, and each person adds one.

The analogy has two limits.

- In a queue all the people already exist. The calls of a function are born one at a time, and each takes up memory while it waits for its answer.
- Each person asks a single question. A function may ask two or more, and then the chain becomes a tree.

## The guided experiment {#esperimento}

The first lab runs the factorial, the product of the numbers from $1$ to $n$: $4!=4\cdot 3\cdot 2\cdot 1=24$. The function multiplies $n$ by the factorial of $n-1$.

::: previsione Order of the multiplications in the factorial
The function is called with $n=4$. When is the first multiplication performed?
( ) At once: $4\cdot 3$.
( ) At the second call.
(x) After the call with $n=0$ has been reached.
( ) Never: the computer only adds.
>>> esito
The call with $n=4$ needs the factorial of $3$, and waits until it has it. The same happens to $3$, $2$ and $1$. Only the call with $n=0$ answers at once, with $1$. The multiplications take place on the way back, from the innermost: $1\cdot 1$, then $2\cdot 1$, then $3\cdot 2$, finally $4\cdot 6$.
:::

::: laboratorio ricorsione
{"algoritmo":"fattoriale","valori":{"n":4},"scelte":["fattoriale"]}
---
Move one step at a time. On the left the line being executed, on the right the **call stack**, with the active call on top. Watch when the stack grows and when it empties.
:::

The descent opens the calls, the ascent closes them. The turning point is the case with $n=0$. Each call keeps its own value of $n$: the five variables have the same name and live separately, one for each open call.

::: previsione Double recursion of Fibonacci
Fibonacci numbers are obtained by adding the two previous ones: $0,1,1,2,3,5,\dots$ The function for the number in place $n$ calls itself twice, with $n-1$ and with $n-2$, and answers at once for $n=0$ and $n=1$. How many calls are needed in all for $n=4$?
( ) Five, one for each number from $0$ to $4$.
( ) Eight.
(x) Nine.
( ) Sixteen.
>>> esito
There are nine, and only five different values. The number in place $2$ is computed twice, the one in place $1$ three times. The waste grows quickly with $n$; the [third lesson](unit:ricorsione-3) shows how to avoid it.
:::

::: laboratorio ricorsione
{"algoritmo":"fibonacci","valori":{"n":4},"scelte":["fibonacci","fattoriale"]}
---
Go to the end and count the nodes of the tree. Then return to the beginning and watch the order: the program always goes down the left branch before opening the right one.
:::

## The formalism {#formalismo}

::: definizione Recursive function
A function is **recursive** if its definition contains the function itself, applied to other arguments. The cases in which the answer is direct are called **base cases**; those that call the function again form the **recursive step**.
:::

::: lettura The factorial, case by case
{"w":430,"h":236,"items":[{"t":"rect","vuoto":true,"p":[28,28,104,34],"c":"body","r":8},{"t":"text","p":[80,51],"s":"fact(3)","size":16,"c":"ax"},{"t":"arrow","p":[52,64,66,78],"c":"force2","w":2.6,"parte":"r"},{"t":"rect","vuoto":true,"p":[72,80,104,34],"c":"body","r":8},{"t":"text","p":[124,103],"s":"fact(2)","size":16,"c":"ax"},{"t":"arrow","p":[96,116,110,130],"c":"force2","w":2.6,"parte":"r"},{"t":"rect","vuoto":true,"p":[116,132,104,34],"c":"body","r":8},{"t":"text","p":[168,155],"s":"fact(1)","size":16,"c":"ax"},{"t":"arrow","p":[140,168,154,182],"c":"force2","w":2.6,"parte":"r"},{"t":"rect","vuoto":true,"p":[160,184,104,34],"c":"force3","r":8,"parte":"b"},{"t":"text","p":[212,207],"s":"fact(0)","size":16,"c":"force3","parte":"b"},{"t":"arrow","p":[194,90,150,54],"c":"force","w":2.6,"parte":"l"},{"t":"text","p":[204,70],"s":"3 · 2 = 6","size":15,"c":"force","a":"start","parte":"l"},{"t":"arrow","p":[238,142,194,106],"c":"force","w":2.6,"parte":"l"},{"t":"text","p":[248,122],"s":"2 · 1 = 2","size":15,"c":"force","a":"start","parte":"l"},{"t":"arrow","p":[282,194,238,158],"c":"force","w":2.6,"parte":"l"},{"t":"text","p":[292,174],"s":"1 · 1 = 1","size":15,"c":"force","a":"start","parte":"l"},{"t":"text","p":[292,207],"s":"→ 1","size":16,"c":"force3","a":"start","parte":"b"}]}
---
$$n!=\begin{cases}\parte{b}{1}&\text{if }n=0\\[4pt]\parte{l}{n}\cdot\parte{r}{(n-1)!}&\text{if }n>0\end{cases}$$

The figure shows the calls for $n=3$: down on the left, up on the right.
[b] $1$ : the base case; the answer is immediate, and the ascent starts here
[r] $(n-1)!$ : the same problem, smaller by one; it is the call that goes down
[l] $n\cdot$ : the work of this call, done when the answer comes back
:::

The definition translates into code line by line.

```python The factorial
def factorial(n):
    if n == 0:
        return 1
    return n * factorial(n - 1)

for n in range(6):
    print(n, factorial(n))
>>> uscita
0 1
1 1
2 2
3 6
4 24
5 120
```

Each call receives its own memory space, the **activation record**, with the arguments, the local variables and the point from which to resume. The records pile up: the last to open is the first to close. The greatest height reached by the stack is the **depth** of the recursion. For the factorial of $n$ it is $n+1$.

## The proof {#dimostrazione}

::: legge Correctness of the factorial function
For every integer $n\ge 0$ the call `factorial(n)` terminates, returns $n!$ and opens $n+1$ calls in all.
:::

**Proof.** We proceed by induction on $n$.

*Base.* For $n=0$ the condition on the second line is true and the function returns $1$, which is $0!$. A single call is opened, and $0+1=1$.

*Step.* Suppose the statement true for some $n\ge 0$ and consider `factorial(n + 1)`. Since $n+1>0$, the function executes the last line and calls `factorial(n)`. By hypothesis that call terminates, returns $n!$ and opens $n+1$ calls. The function multiplies the result by $n+1$ and returns $(n+1)\cdot n!=(n+1)!$. The calls opened are $n+1$ plus the initial one, that is, $n+2$. $\square$

The proof retraces the function: the base case of the program is the base of the induction, the recursive step is the inductive step. The [next lesson](unit:ricorsione-2) develops this correspondence.

## Worked examples {#esempi}

::: esempio Counting function on a folder tree
Write a function that counts the files in a folder with subfolders.

**The representation.** We describe a folder with a dictionary: each name corresponds to a size, if it is a file, or to another dictionary, if it is a folder.

**The cases.** For each element there are two possibilities. If it is a file we add $1$. If it is a folder we add the number of files it contains, obtained with the function itself.

**The base case.** It is hidden in the loop: a folder without subfolders executes only the branch for files, and an empty folder returns $0$ without entering the loop.

**Why it terminates.** Each call concerns a folder contained in the previous one, and folders have a finite number of levels.

```python Counting files at every level
def count_files(folder):
    total = 0
    for element in folder.values():
        if isinstance(element, dict):
            total += count_files(element)
        else:
            total += 1
    return total

course = {
    "notes.txt": 12,
    "exercises": {"a.py": 3, "b.py": 5, "old": {"c.py": 4}},
    "photos": {},
}
print(count_files(course))
>>> uscita
4
```

The four files are `notes.txt`, `a.py`, `b.py` and `c.py`. The function has gone through three levels, and the code contains a single loop.
:::

::: esempio Recursive sum of the digits
Write a function that adds up the digits of a positive integer, for instance $4725\to 18$.

**The smaller problem.** Removing the last digit leaves a shorter number: $472$. The sum we want is that of $472$ plus the last digit, $5$.

**The operations.** The last digit is the remainder of the division by $10$; the shortened number is the integer quotient.

**The base case.** A one-digit number is already its own sum.

```python The sum of the digits
def digit_sum(n):
    if n < 10:
        return n
    return digit_sum(n // 10) + n % 10

print(digit_sum(4725))
>>> uscita
18
```

**The trace.** `4725` calls `472`, which calls `47`, which calls `4`. The answer $4$ comes back up: $4+7=11$, then $11+2=13$, then $13+5=18$.
:::

## Common mistakes {#errori}

::: errore Omitted base case
If no case answers directly, the chain of calls goes on until the memory reserved for the stack runs out. Python stops the program with the error `RecursionError`.

```python Without a base case
def count(n):
    return count(n - 1)

try:
    count(3)
except RecursionError:
    print("stack exhausted")
>>> uscita
stack exhausted
```
:::

::: errore Unreachable base case
The base case may exist and remain out of reach. The function `factorial` called with $-1$ goes to $-2$, $-3$ and so on, moving away from $0$. With $2.5$ it goes to $1.5$, $0.5$, $-0.5$ and skips zero. It is wise to check the argument before starting, or to write the condition so that no value can slip through.
:::

::: errore Returned value not used
A recursive call returns a value, and that value must be used. Writing `digit_sum(n // 10)` on a line of its own, without `return` and without an assignment, performs the calculation and throws its result away. The mistake is insidious because the program terminates normally and returns `None`.
:::

## Exercises {#esercizi}

::: esercizio Trace of a recursive function [base]
What does `f(3)` return, and how many calls are opened?

```python A function to follow
def f(n):
    if n == 0:
        return 0
    return n + f(n - 1)

print(f(10))
>>> uscita
55
```
>>> soluzione
**The descent.** `f(3)` waits for `f(2)`, which waits for `f(1)`, which waits for `f(0)`.
---
**The ascent.** `f(0)` returns $0$. So `f(1)` $=1+0=1$, `f(2)` $=2+1=3$, `f(3)` $=3+3=6$.
---
**The calls.** There are four: the arguments $3$, $2$, $1$, $0$. The function adds up the numbers from $1$ to $n$: for $n=10$ it indeed gives $55$.
:::

::: esercizio Termination domain [base]
A function `g` returns $1$ if $n=1$, otherwise $n\cdot g(n-2)$. For which integers $n$ does it terminate? What does it compute when it terminates?
>>> soluzione
**The positive odd numbers.** Starting from $7$ we pass through $5$, $3$ and $1$: the base case is reached. This happens for every positive odd $n$.
---
**The even numbers.** Starting from $6$ we pass through $4$, $2$, $0$, $-2$: the value $1$ is skipped, and the calls go on without end. The same happens to negative numbers.
---
**What it computes.** The product of the odd numbers up to $n$: $g(7)=7\cdot 5\cdot 3\cdot 1=105$. To include the even numbers it is enough to add a second base case, for instance $g(0)=1$.
:::

::: esercizio Order of printing and calling [medio]
Two functions differ only in the position of `print`. What do they print with $n=3$?

```python Two positions for the same line
def before(n):
    if n > 0:
        print(n, end=" ")
        before(n - 1)

def after(n):
    if n > 0:
        after(n - 1)
        print(n, end=" ")

before(5)
print()
after(5)
>>> uscita
5 4 3 2 1 
1 2 3 4 5
```
>>> soluzione
**The first function.** It prints during the descent: each call writes its number and then delegates. With $n=3$ we get `3 2 1`.
---
**The second function.** It prints during the ascent: each call delegates and writes only when the answer has come back. With $n=3$ we get `1 2 3`.
---
**The rule.** What comes before the recursive call happens in the order of opening, what comes after it in the order of closing. It is the same reason why the multiplications of the factorial begin from the smallest number.
:::

::: esercizio Recursive reversal of a string [medio]
Write a recursive function that reverses a string, and follow its execution with `"star"`.
>>> soluzione
**The smaller problem.** If we know how to reverse the string without its first character, it is enough to add that character at the end.
---
**The base case.** The empty string is equal to its own reverse.
---
**The code.**

```python Reversing a string
def reverse(s):
    if s == "":
        return ""
    return reverse(s[1:]) + s[0]

print(reverse("star"))
>>> uscita
rats
```
---
**The trace.** The calls receive `star`, `tar`, `ar`, `r` and the empty string. On the way back they form `r`, `ra`, `rat`, `rats`.
:::

::: esercizio Ways to climb a staircase by ones and twos [avanzato]
A staircase has $n$ steps, and each stride covers one or two of them. In how many ways can we reach the top? Find a recursive definition and compute the result for $n=5$.
>>> soluzione
**The last stride.** To reach step $n$ we start from step $n-1$, with a stride of one, or from step $n-2$, with a stride of two. The two cases exclude each other and cover all the possibilities.
---
**The definition.** Calling $s(n)$ the number of ways, $s(n)=s(n-1)+s(n-2)$ for $n\ge 2$.
---
**The base cases.** $s(1)=1$. For $n=0$ we are already at the top, and there is only one way to stay where we are: $s(0)=1$.
---
**The calculation.** $s(2)=2$, $s(3)=3$, $s(4)=5$, $s(5)=8$. It is the Fibonacci sequence shifted by one place. Reasoning on the last stride is the most common way of finding a recursive definition in a counting problem.
:::

## Did you get it? {#domande}

::: domanda Consequences of removing the base case
What happens if the base case is removed from a correct recursive function?
( ) The result becomes wrong by one. | There is no result at all: without a call that answers on its own no answer can come back.
(x) Calls keep opening until the stack runs out. | The base case is the only point at which the descent stops. Without it every call opens another.
( ) The function becomes slower and gives the same result. | Time is the lesser matter: the function no longer terminates.
:::

::: domanda Maximum depth of the stack
While the factorial of $5$ is being computed, how many calls are open at the moment the base case is reached?
( ) One, because the previous ones have already finished. | The previous ones are waiting for the answer of the next: they all stay open.
( ) Five. | The call of the base case would be missing. The arguments go from $5$ to $0$, and there are six of them.
(x) Six. | The calls with argument $5$, $4$, $3$, $2$, $1$ and $0$ are open. The depth is $n+1$.
:::

::: domanda Local environment of each call
While `factorial(4)` is running there are several calls with a variable named `n`. How do they stay distinct?
(x) Each call has its own activation record, with its own `n`. | The name is the same, the memory space is different. When a call closes, the one below finds its own value intact.
( ) The value of `n` is overwritten and then recomputed on the way back. | If that were so, after the return of `factorial(0)` all calls would have $n=0$ and the product would be zero.
( ) Python renames the variables. | The name stays `n`. What tells them apart is their position in the stack.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- A recursive function solves a problem by delegating to itself smaller cases of the same kind.
- It needs a base case that answers directly and a step that always moves closer to the base case.
- Open calls form a stack; each keeps its own variables.
- What stands before the recursive call happens on the way down, what stands after it on the way up.
- Recursion is the natural choice when the data have a structure that repeats inside itself.
:::

**Before this lesson** you need functions, conditions and loops, which belong to the station *Foundations of programming*.

**After this lesson**: [Recursion and induction](unit:ricorsione-2), where you learn to prove that a recursive function is correct and to count its steps.

**To try the code**: the programs of this lesson can be edited and run in [Ars Programmandi](https://marzione00.github.io/Ars_Programmandi/en/lab.html?language=python).

**Further reading**: T. Cormen, C. Leiserson, R. Rivest and C. Stein, *Introduction to Algorithms*; H. Abelson and G. J. Sussman, *Structure and Interpretation of Computer Programs*, first chapter.

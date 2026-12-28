---
unit: fondamenti-di-programmazione-2
titolo: Specification and correctness of a program
sottotitolo: Conditions before and after, a sentence true at every round, a quantity that decreases: proving that a loop is right
volume: Logimachina, galaxy of computer science
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Nine years of error
Searching a sorted list by always opening it in the middle is an idea as old as dictionaries. The Java language had a version written by an expert, used by millions of programs, tested for years. In $2006$ it was discovered that on very long lists it stopped with an error: the sum of two places, calculated before dividing by two, went outside thirty-two bits. The tests had all gone well. How can one be **sure** of a program, if trying it out is not enough?
:::

Tests show that a program works on the cases tried, and the possible inputs are infinitely many. We need an argument that holds for all of them together. There is one, and it is an induction in disguise: we find a sentence that the loop preserves at every round.

## The idea in words {#idea}

::: idea A contract and a habit
A program is a contract. The user guarantees something **before**: "the list is sorted". The writer guarantees something **after**: "the place returned is the right one". In between there is a loop, and a loop is understood from its habit: a sentence true every time we return to the start of the round. Counting a pile of coins you say to yourself "those already moved are $k$". It is true after every coin, and this is why the number is right at the end.
:::

That sentence is called an **invariant**: everything changes, it stays true. The other half of the work is showing that the loop ends, by pointing to an integer quantity that decreases at every round and stays above zero.

The analogy has two limits.

- A contract is interpreted. A condition on a program is a formula, true or false.
- A habit is discovered by watching. The right invariant must be invented, and this is the creative part: it says **why** the loop works.

## The guided experiment {#esperimento}

::: previsione Which sentence holds
The loop adds the numbers: `s = 0`, `i = 0`, and as long as `i < n` it runs `s = s + i`, `i = i + 1`. Which sentence is true **every** time the condition is looked at?
( ) $s=n(n-1)/2$.
( ) $s=i(i+1)/2$.
(x) $s=i(i-1)/2$.
( ) $s>i$.
>>> esito
At the beginning $i=0$ and $s=0$. When $i$ gets to $3$ the numbers $0,1,2$ have been added, and $s=3=\tfrac{3\cdot2}2$. The first sentence is true only at the **end**, when $i=n$. The second counts $i$ too, which has yet to come in: it gives way already at the second check.
:::

::: laboratorio programma
{"scelte":[{"nome":"a promise kept","codice":["n = 6","s = 0","i = 0","while i < n:","    s = s + i","    i = i + 1"],"invariante":{"riga":4,"testo":"s == i * (i - 1) // 2"}},{"nome":"a promise broken","codice":["n = 6","s = 0","i = 0","while i < n:","    s = s + i","    i = i + 1"],"invariante":{"riga":4,"testo":"s == i * (i + 1) // 2"}},{"nome":"a division","codice":["a = 23","b = 5","q = 0","r = a","while r >= b:","    r = r - b","    q = q + 1"],"invariante":{"riga":5,"testo":"a == q * b + r"}}]}
---
Move forward and read the sentence every time the finger goes back to the `while`. In the third example does the property stay true **inside** the block too, between one line and the next? With which quantity do we prove that it ends?
:::

After `r = r - b` and before `q = q + 1` the equality $a=qb+r$ is false: $b$ units are missing. An invariant may be broken in the middle of the round, provided it is standing again when we return to the condition. What decreases is $r$, by $b$ at a time.

## The formalism {#formalismo}

::: definizione Hoare triple
The notation $\{P\}\;S\;\{Q\}$ says: if the state satisfies $P$ and $S$ is run, and if $S$ ends, the final state satisfies $Q$. $P$ is the **precondition**, $Q$ the **postcondition**.
:::

For an assignment we reason **backwards**: for $Q$ to hold after `x = e`, $Q$ with $e$ in place of $x$ must hold before. Wanting $x>10$ after `x = x + 3`, before it we need $x+3>10$, that is $x>7$.

::: lettura The rule of the loop
{"w":420,"h":232,"items":[{"t":"poly","pts":[[150,60],[270,60],[270,104],[150,104]],"close":true,"c":"force2","w":2.4,"parte":"i"},{"t":"text","p":[210,88],"s":"I","c":"force2","size":20,"parte":"i"},{"t":"poly","pts":[[150,170],[270,170],[270,214],[150,214]],"close":true,"c":"force","w":2,"parte":"g"},{"t":"text","p":[210,198],"s":"one round, S","c":"force","size":16,"parte":"g"},{"t":"arrow","p":[30,82,144,82],"c":"force2","w":2.4,"parte":"i"},{"t":"text","p":[34,68],"s":"we arrive","c":"force2","size":14,"a":"start","parte":"i"},{"t":"arrow","p":[180,106,180,164],"c":"force","w":2.2,"parte":"g"},{"t":"text","p":[172,140],"s":"c is true","c":"force","size":14,"a":"end","parte":"g"},{"t":"arrow","p":[240,168,240,110],"c":"force","w":2.2,"parte":"g"},{"t":"text","p":[250,140],"s":"I still holds","c":"force","size":14,"a":"start","parte":"g"},{"t":"arrow","p":[276,82,402,82],"c":"force3","w":2.4,"parte":"f"},{"t":"text","p":[340,68],"s":"c is false","c":"force3","size":14,"parte":"f"},{"t":"text","p":[340,108],"s":"I and not c","c":"force3","size":15,"parte":"f"}]}
---
$$\frac{\parte{g}{\{I\wedge c\}\;S\;\{I\}}}{\{\parte{i}{I}\}\;\texttt{while}\;c:\;S\;\;\{\parte{i}{I}\wedge\parte{f}{\lnot c}\}}$$

[i] $I$ : the invariant: true when we get to the loop and every time we go back to look at the condition
[g] $S$ : one round only: if $I$ and the condition hold before, $I$ holds after
[f] $\lnot c$ : we leave when the condition is false: together with the invariant it must give what we wanted
:::

For the division, $I$ is $a=qb+r$ with $r\ge0$, and on leaving $r<b$. Together they say that $q$ is the quotient and $r$ the remainder. The sum: $I$ is $s=\tfrac{i(i-1)}2$ with $i\le n$, on leaving $i\ge n$, hence $i=n$ and $s=\tfrac{n(n-1)}2$.

::: legge Total correctness
A loop is correct if we find an **invariant** $I$ and a **variant** $t$, an integer, such that: $I$ holds at the beginning; a round preserves $I$; at every round $t\ge0$ and then $t$ decreases; $I\wedge\lnot c$ implies the postcondition.
:::

In a real program the invariant can be written as an `assert`: the machine checks it at every round and stops at the first lie. It is a test, stricter than the others, because it denounces the mistake **where it is born**.

::: approfondimento Assigning a meaning
In $1967$ Robert Floyd proposed attaching to every arrow of a diagram a proposition, true every time the execution passes there. Two years later Tony Hoare turned it into a small system of rules, one for each construct, and wrote that a program can be treated as a mathematical object. For years it looked like a blackboard exercise: the proofs were longer than the programs, and who guaranteed the proofs? The turning point came when other programs checked them. Today kernels of operating systems, compilers, security protocols, the controls of driverless railway lines are proved correct. They are few, and expensive. For all the others the legacy is a way of thinking: before writing a loop, say in words what stays true.
:::

## The proofs {#dimostrazione}

**The rule of the loop.** Suppose $I$ true on arrival, and that every round preserves it. We show by induction on $k$ that $I$ is true after $k$ rounds. With $k=0$ it is the hypothesis. If it is true after $k$ rounds and another is made, the condition $c$ was true: $I$ and $c$ hold, and the round leads to $I$ again. If the loop leaves, it leaves after a certain number of rounds with $c$ false: $I$ and $\lnot c$ hold. $\square$

**Termination.** The variant starts from a value $t_0$, decreases by at least $1$ at every round, and is $\ge0$ at the start of each. An integer cannot go down more than $t_0+1$ times while staying above zero: the rounds are finite. $\square$

**The division is right.** At the beginning $q=0$, $r=a$: $a=0\cdot b+a$. A round starts with $r\ge b$ and leads to $q'=q+1$, $r'=r-b\ge0$, and $q'b+r'=qb+b+r-b=a$. The variant is $r$, which decreases by $b>0$. On leaving $0\le r<b$. The precondition is therefore $a\ge0$, $b>0$: with $b=0$ the loop turns forever, and the contract had excluded it. $\square$

## Worked examples {#esempi}

::: esempio Fast powers, explained by their invariant
To calculate $x^n$ we start from `r = 1`, `b = x`, `e = n`; as long as `e > 0`, if `e` is odd `r = r * b`, then `b = b * b` and `e = e // 2`. Why does it work? Follow it for $3^{13}$.

**The invariant.** $r\cdot b^e=x^n$. At the beginning it is $1\cdot x^n$.

**A round.** If $e$ is even, $b^e=(b^2)^{e/2}$. If it is odd, $r\,b^e=(rb)\,(b^2)^{(e-1)/2}$. In both cases the product stays equal.

**The values.** $e$: $13,6,3,1,0$. $b$: $3,9,81,6561,\dots$ $r$: $1,3,3,243,1\,594\,323$. On leaving $e=0$ and $r=x^n$. Four rounds in place of twelve multiplications.
:::

::: esempio The integer square root, built from the invariant
We look for the largest integer $a$ with $a^2\le n$. Write the loop starting from the sentence that must stay true.

**The sentence.** $a^2\le n<b^2$: the answer lies between $a$, included, and $b$, excluded. At the beginning $a=0$, $b=n+1$ will do.

**When to stop.** If $b=a+1$, the sentence says $a^2\le n<(a+1)^2$: it is the answer. The condition of the loop is therefore `b - a > 1`.

**The round.** We take $m$ in the middle. If $m^2\le n$, $a=m$ preserves the sentence; otherwise $b=m$ preserves it. For $n=200$ the interval is halved eight times and $a=14$ remains. The program has written itself, and without doubts about `<` or `<=`.
:::

The program puts the invariants inside the code and has them checked at every round, for thousands of inputs. Then it recreates the error of the problem with thirty-two-bit integers.

```python Promises checked
from math import isqrt

def power(x, n):
    r, b, e, rounds = 1, x, n, 0
    while e > 0:
        assert r * b**e == x**n
        if e % 2:
            r *= b
        b, e, rounds = b * b, e // 2, rounds + 1
    return r, rounds

def root(n):
    a, b, rounds = 0, n + 1, 0
    while b - a > 1:
        assert a * a <= n < b * b
        m = (a + b) // 2
        if m * m <= n:
            a = m
        else:
            b = m
        rounds += 1
    return a, rounds

print(power(3, 13), root(200))
print(all(power(x, n)[0] == x**n for x in range(8) for n in range(40)))
print(all(root(n)[0] == isqrt(n) for n in range(5000)))

def in_32_bits(v):
    return (v + 2**31) % 2**32 - 2**31

a, b = 1_500_000_000, 1_600_000_000
print(in_32_bits(a + b) // 2, a + in_32_bits(b - a) // 2)
>>> uscita
(1594323, 4) (14, 8)
True
True
-597483648 1550000000
```

The sum of the two places goes outside thirty-two bits and the middle place becomes negative. Written as $a+\tfrac{b-a}2$ the calculation always stays in range. The invariant of the search was right; a condition on the **size** of the numbers was missing.

## Common mistakes {#errori}

::: errore A true and useless invariant
$0\le i\le n$ stays true at every round of the sum, and on leaving it says $i=n$: nothing about $s$. An invariant must be **strong** enough to give, together with the exit, what we want.
:::

::: errore Forgetting to get to the end
A loop can keep its promise forever without ever ending. Invariant and variant are two different proofs, and both are needed.
:::

::: errore Apologising afterwards
A function that receives an unsorted list and searches by halves returns a wrong answer, and the fault lies with the caller. The contract must be written where the caller reads it: in the first line of the function, in words.
:::

## Exercises {#esercizi}

::: esercizio Reasoning backwards [base]
Which condition before `x = 2 * x + 1` guarantees $x>9$ after? And which, before `x = x + y`, guarantees $x=10$? And before `x = 5`, to have $x>3$?
>>> soluzione
**The first.** $2x+1>9$, that is $x>4$.
---
**The second.** $x+y=10$.
---
**The third.** $5>3$, always true: any initial state will do.
:::

::: esercizio The sentence of the maximum [base]
The program starts from `m = v[0]`, `i = 1`, and as long as `i < len(v)` it updates `m` if `v[i] > m` and increases `i`. Write the invariant and check that it gives the postcondition.
>>> soluzione
**The sentence.** `m` is the maximum of the first $i$ elements, and $i\le n$. At the beginning it is the maximum of a single element.
---
**On leaving.** $i\ge n$ and $i\le n$ give $i=n$: `m` is the maximum of all. The precondition is that the list has at least one element.
:::

::: esercizio Adding by counting [medio]
With `x = a`, `y = b`, as long as `y > 0` we run `x = x + 1`, `y = y - 1`. Find the invariant and the variant. For which $a,b$ does the program calculate $a+b$? What does it return for the others?
>>> soluzione
**The two sentences.** Invariant: $x+y=a+b$. Variant: $y$.
---
**The exit.** We leave with $y\le0$. If $b\ge0$, $y$ goes down by one at a time and stops at $0$: $x=a+b$.
---
**The other cases.** If $b<0$ the loop does not make even one round and $x=a$ remains. The precondition $b\ge0$ is necessary, and is needed in the invariant too: $y\ge0$.
:::

::: esercizio A polynomial without powers [medio]
To calculate $c_0x^n+c_1x^{n-1}+\dots+c_n$ we start from `r = 0` and for every coefficient `c`, from the first, we run `r = r * x + c`. Find the invariant. Calculate $2x^3-x+5$ for $x=3$. How many multiplications are needed?
>>> soluzione
**The sentence.** After the first $k$ coefficients, $r=c_0x^{k-1}+c_1x^{k-2}+\dots+c_{k-1}$. The next round multiplies everything by $x$, which raises every exponent by one, and adds the new term.
---
**The calculation.** Coefficients $2,0,-1,5$: $r=2$, $6$, $17$, $56$. Check: $54-3+5=56$.
---
**How many.** One per coefficient after the first: $n$. Calculating every power from scratch they would be about $\tfrac{n^2}2$.
:::

::: esercizio Going down stairs with landings [avanzato]
A program has two integers $m,n\ge0$. As long as $m>0$ or $n>0$: if $n>0$ it takes $1$ from $n$; otherwise it takes $1$ from $m$ and puts in $n$ **any** number, chosen by somebody else. Prove that it always ends. Why is it impossible to say beforehand how many rounds it will make?
>>> soluzione
**The right order.** The pairs are compared like words in a dictionary: $(m',n')<(m,n)$ if $m'<m$, or $m'=m$ and $n'<n$. Every round leads to a smaller pair.
---
**A descent ends.** By induction on $m$. With $m=0$ only $n$ decreases, and the rounds are $n$. If from every pair with first number $m-1$ we get to the bottom, from $(m,n)$ we make $n$ rounds, then one, and we are at $(m-1,n')$ with $n'$ finite: from there we end. $\square$
---
**How many rounds.** It depends on numbers that will be chosen during the execution, as large as one likes. Termination is certain and no limit fixed in advance holds: an integer variant is missing here, and in its place there is an order in which every descent is finite.
:::

## Did you get it? {#domande}

::: domanda When it must hold
At which moments must an invariant be true?
(x) Every time the condition of the loop is looked at. | On arrival and after every round, including the last.
( ) After every single line of the program. | Inside the block it may be broken, provided it is repaired.
( ) Only at the end of the loop. | At the end it is needed, and we get there because it held at every round.
:::

::: domanda Ten thousand successful tests
A program gives the right answer on ten thousand randomly chosen inputs. What can be concluded?
( ) That it is correct. | The inputs are infinitely many, and the tests touch ten thousand of them.
(x) That any mistakes concern rare cases, and remain possible. | The error of the problem appeared only with more than a billion elements.
( ) That random tests are useless. | They soon find the frequent mistakes, and that is a lot.
:::

::: domanda A piece is missing
Of a loop it has been proved that it preserves $I$ and that $I\wedge\lnot c$ gives the desired result. What is missing?
( ) A test on a large example. | An example adds little to a complete proof.
(x) That $I$ holds at the beginning, and that the loop ends. | They are the base and the end of the induction.
( ) Nothing. | If $I$ were false at the beginning, or the loop eternal, the argument would collapse.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- A program is a contract: conditions before, guarantees after.
- An invariant is true at every check of the loop, and explains why it works.
- A decreasing quantity proves that the loop ends.
- Starting from the sentence that must stay true helps to **write** the loop.
:::

**Before this lesson**: [State, assignment, control structures](unit:fondamenti-di-programmazione-1), [Strong induction and the least element principle](unit:induzione-e-ricorrenze-2).

**After this lesson**: [Functions and problem decomposition](unit:fondamenti-di-programmazione-3).

**Further reading**: C. A. R. Hoare, *An Axiomatic Basis for Computer Programming*, 1969; J. Bentley, *Programming Pearls*, the chapter on correctness; J. Bloch, *Nearly All Binary Searches and Mergesorts Are Broken*, 2006.

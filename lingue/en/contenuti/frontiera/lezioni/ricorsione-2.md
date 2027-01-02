---
unit: ricorsione-2
titolo: Recursion and induction
sottotitolo: Proving that a function is correct and counting its steps
volume: Logimachina, galaxy of computer science
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Tower of Hanoi
Three pegs and a pile of discs with a hole, from the largest at the bottom to the smallest at the top. The pile has to be moved to another peg by moving one disc at a time, without ever placing a disc on a smaller one.

With three discs seven moves are needed. How many with ten? With sixty-four? And how can we be sure that a method works with any number of discs, given that the trials we can make are always finite in number?
:::

The game was invented by the mathematician Édouard Lucas in 1883, along with a legend: in a temple some monks are moving sixty-four golden discs, and when they have finished the world will end. This lesson will allow us to establish how much time we have left.

Running the program on many cases increases our confidence and leaves the question open. To answer it we need two tools: an argument that covers all the values of $n$ at once, and an equation that counts the moves without performing them.

## The idea in words {#idea}

::: idea Two sides of the same argument
A recursive program goes down: to solve a case it leans on smaller cases, as far as one that is solved directly. A proof by induction goes up: it starts from the case solved directly and shows that each case rests on the previous one. The program and the proof climb the same ladder in opposite directions. This is why whoever writes a recursive function well already holds the proof that it works.
:::

For the tower the argument is short. The largest disc can move only when it is free, and the destination peg must be empty: all the other discs are on the third peg. So we move the $n-1$ upper discs to the spare peg, move the largest, and bring the $n-1$ discs back on top of it. The two operations on the $n-1$ discs are the same problem with one disc fewer.

An image often used for induction is a row of dominoes. The first falls, and each domino that falls knocks over the next: then they all fall.

The analogy has two limits.

- Dominoes fall one after the other, in time. A proof holds for all numbers together, and none of them has to wait its turn.
- Each domino is pushed only by its neighbour. In many proofs a case leans on several previous cases, even distant ones: this is strong induction, which is needed when a function halves the problem.

## The guided experiment {#esperimento}

::: previsione Growth of the number of moves
With three discs the method takes seven moves. How many does it take with four?
( ) Eight: one more disc, one more move.
( ) Fourteen: twice as many.
(x) Fifteen.
( ) Twenty-one: seven for each disc after the first.
>>> esito
With four discs we move the upper three, seven moves, then the largest, one move, then the upper three again, seven more: $7+1+7=15$. Each additional disc doubles the work and adds one.
:::

::: laboratorio ricorsione
{"algoritmo":"hanoi","valori":{"n":3},"scelte":["hanoi"]}
---
Follow the moves in the line at the bottom and check the prediction by changing $n$. In the tree every node with at least one disc corresponds to a move: count them for $n=1$, $2$ and $3$.
:::

The tree has a regular shape. Each call opens two, so at every level the nodes double. For $n=3$ the moves are $1+2+4=7$: one for the largest disc, two for the middle one, four for the smallest.

There is another quantity to observe, the height of the tree. With $n=3$ the stack holds at most four calls, one for each value from $3$ to $0$. The number of calls doubles with every disc, the depth grows by one. The first measures time, the second memory.

## The formalism {#formalismo}

::: definizione Principle of induction
Let $P(n)$ be a statement about an integer $n\ge 0$. If $P(0)$ is true, and if for every $n\ge 0$ the truth of $P(n)$ implies that of $P(n+1)$, then $P(n)$ is true for every $n\ge 0$.

In **strong induction** the step may use all the previous cases: from $P(0),\dots,P(n)$ we derive $P(n+1)$.
:::

To prove that a recursive function is correct we take as $P(n)$ the sentence “on the argument $n$ the function terminates and returns the right result”. The base cases of the function provide the base; the recursive step provides the step, using as hypothesis the correctness on smaller calls.

To count the steps we write a **recurrence equation**, which expresses the cost of a problem through that of smaller problems.

::: lettura The recurrence of the tower
{"w":470,"h":206,"items":[{"t":"line","p":[200,49,104,89],"c":"accent","w":2.6,"parte":"a"},{"t":"line","p":[200,49,296,89],"c":"accent","w":2.6,"parte":"a"},{"t":"line","p":[104,119,56,159],"c":"force2","parte":"t"},{"t":"line","p":[104,119,152,159],"c":"force2","parte":"t"},{"t":"line","p":[296,119,248,159],"c":"muted"},{"t":"line","p":[296,119,344,159],"c":"muted"},{"t":"rect","vuoto":true,"p":[162,19,76,30],"c":"force","r":8,"parte":"c"},{"t":"text","p":[200,39],"s":"disc 3","size":14,"c":"force","parte":"c"},{"t":"rect","vuoto":true,"p":[66,89,76,30],"c":"force2","r":8,"parte":"t"},{"t":"text","p":[104,109],"s":"disc 2","size":14,"c":"force2","parte":"t"},{"t":"rect","vuoto":true,"p":[258,89,76,30],"c":"body","r":8},{"t":"text","p":[296,109],"s":"disc 2","size":14,"c":"ax"},{"t":"rect","vuoto":true,"p":[18,159,76,30],"c":"force2","r":8,"parte":"t"},{"t":"text","p":[56,179],"s":"disc 1","size":14,"c":"force2","parte":"t"},{"t":"rect","vuoto":true,"p":[114,159,76,30],"c":"force2","r":8,"parte":"t"},{"t":"text","p":[152,179],"s":"disc 1","size":14,"c":"force2","parte":"t"},{"t":"rect","vuoto":true,"p":[210,159,76,30],"c":"body","r":8},{"t":"text","p":[248,179],"s":"disc 1","size":14,"c":"ax"},{"t":"rect","vuoto":true,"p":[306,159,76,30],"c":"body","r":8},{"t":"text","p":[344,179],"s":"disc 1","size":14,"c":"ax"},{"t":"text","p":[418,39],"s":"1 move","size":14,"c":"muted"},{"t":"text","p":[418,109],"s":"2 moves","size":14,"c":"muted"},{"t":"text","p":[418,179],"s":"4 moves","size":14,"c":"muted"}]}
---
$$T(n)=\parte{a}{2}\,\parte{t}{T(n-1)}+\parte{c}{1}$$

The figure shows the moves for $n=3$, level by level.
[a] $2$ : how many times the smaller problem is solved; it is the number of branches leaving each node
[t] $T(n-1)$ : the cost of each smaller problem; in the figure, the left subtree
[c] $1$ : the work of this call, here the move of the largest disc
:::

The recurrence is solved by **unrolling** it. Substituting several times,

$$T(n)=2T(n-1)+1=4T(n-2)+2+1=8T(n-3)+4+2+1=\dots$$

After $n$ substitutions $T(0)=0$ is left, and $T(n)=1+2+4+\dots+2^{n-1}=2^n-1$.

The most common recurrences have solutions worth recognising. In the table $c$ is a constant, and only the behaviour for large $n$ is given.

| Recurrence | Growth | Example |
|---|---|---|
| $T(n)=T(n-1)+c$ | $n$ | factorial |
| $T(n)=T(n-1)+c\,n$ | $n^2$ | selection sort |
| $T(n)=T(n/2)+c$ | $\log n$ | binary search |
| $T(n)=2T(n/2)+c\,n$ | $n\log n$ | merge sort |
| $T(n)=2T(n-1)+c$ | $2^n$ | tower of Hanoi |

Two details change everything. Subtracting one and halving lead to costs that are worlds apart. Opening one call or two, when the problem shrinks only by one, separates a cost proportional to $n$ from an exponential one.

## The proof {#dimostrazione}

::: legge Minimum number of moves
The recursive method moves $n$ discs in $2^n-1$ moves, and no other method uses fewer.
:::

**The method uses $2^n-1$ moves.** Induction on $n$. For $n=0$ no move is needed, and $2^0-1=0$. Suppose the formula true for $n-1$. The method makes $2^{n-1}-1$ moves, then one, then $2^{n-1}-1$ again. In total $2(2^{n-1}-1)+1=2^n-1$.

**The method obeys the rules.** The moves on the $n-1$ upper discs are legal by the induction hypothesis, and the presence of the largest disc below them is harmless, because every other disc may stand on it. When the largest moves, the destination peg is empty.

**Nobody can do better.** Let $m(n)$ be the minimum number of moves with $n$ discs. Any strategy must move the largest disc at least once. Before its first move the other $n-1$ discs must all be on one peg, different from the starting one and from the one to which the disc will go: taking them there requires at least $m(n-1)$ moves. After the last move of the largest disc the other $n-1$ are all on a peg different from the final one, and taking them on top of it requires at least another $m(n-1)$ moves. So $m(n)\ge 2m(n-1)+1$. With $m(0)=0$, by induction $m(n)\ge 2^n-1$. $\square$

The last part is a rare and precious kind of result: it concerns all possible methods, including those that nobody has imagined yet.

## Worked examples {#esempi}

::: esempio Recursive Euclidean algorithm
Euclid's algorithm computes the greatest common divisor with a single rule: $\gcd(a,b)=\gcd(b,\;a\bmod b)$, where $a\bmod b$ is the remainder of the division, and $\gcd(a,0)=a$. Prove that it is correct and apply it to $252$ and $105$.

**The rule preserves the common divisors.** Let $a=qb+r$. A number that divides $b$ and $r$ also divides $qb+r=a$. A number that divides $a$ and $b$ also divides $a-qb=r$. The pairs $(a,b)$ and $(b,r)$ therefore have the same common divisors, and the same greatest one.

**The function terminates.** The remainder is always less than the divisor: $r<b$. The second argument goes down at every call, stays greater than or equal to zero and therefore reaches $0$.

**The base case is right.** Every number divides $0$, so the common divisors of $a$ and $0$ are the divisors of $a$, and the greatest is $a$.

**The calculation.** $252=2\cdot 105+42$; $105=2\cdot 42+21$; $42=2\cdot 21+0$. The result is $21$.

```cpp Euclid's algorithm in C++
#include <iostream>
using namespace std;

int gcd(int a, int b) {
    if (b == 0)
        return a;
    return gcd(b, a % b);
}

int main() {
    cout << gcd(252, 105) << endl;
}
>>> uscita
21
```
:::

::: esempio Number of comparisons in binary search
To look for a name in a sorted list we look in the middle: if the name comes earlier we carry on in the first half, if later in the second. How many comparisons are needed at most with $n$ names?

**The recurrence.** One comparison leaves at most half of the list: $T(n)=T(n/2)+1$, with $T(1)=1$. For simplicity let $n=2^k$.

**The unrolling.** $T(2^k)=T(2^{k-1})+1=T(2^{k-2})+2=\dots=T(1)+k=k+1$.

**The formula.** Since $k=\log_2 n$, we have $T(n)=\log_2 n+1$.

**The numbers.** With a million names, a little less than $2^{20}=1\,048\,576$, about twenty comparisons are enough. Doubling the list adds one.
:::

::: esempio Estimate of an exponential time
The monks of the legend move one disc per second, without mistakes and without breaks. How long do they take with $64$ discs?

**The moves.** $2^{64}-1=18\,446\,744\,073\,709\,551\,615$, about $1.84\cdot 10^{19}$.

**The years.** A year lasts about $3.156\cdot 10^7$ seconds. The ratio is about $5.85\cdot 10^{11}$: almost $585$ billion years.

**The comparison.** The universe is about $13.8$ billion years old. The game would take more than forty times as long. Exponential growth puts out of reach a problem that with ten discs is solved in seventeen minutes.
:::

## Common mistakes {#errori}

::: errore Inductive step without a base case
Consider the false statement “$n=n+1$ for every $n$”. The inductive step works: if $n=n+1$, adding one to both sides gives $n+1=n+2$. The base is missing, because $0=1$ is false. Without the base the step says only that, *if* the first case were true, the others would be too.
:::

::: errore Number of calls confused with depth
For the tower of Hanoi with $20$ discs the moves are more than a million, and the stack holds at most $21$ calls. A program may be extremely slow and use very little memory. The two quantities are computed separately: the first adds up the costs of the branches, the second looks only at the longest branch.
:::

::: errore Exponential cost inferred from two calls
It depends on how much the problem shrinks. With two calls on $n-1$ the cost doubles at every level and there are $n$ levels: we reach $2^n$. With two calls on $n/2$ there are only $\log_2 n$ levels, and the total number of calls stays of the order of $n$.
:::

## Exercises {#esercizi}

::: esercizio Recurrence of the triangular numbers [base]
Compute $T(5)$ if $T(n)=T(n-1)+n$ and $T(0)=0$. Find a formula for $T(n)$.
>>> soluzione
**The first values.** $T(1)=1$, $T(2)=3$, $T(3)=6$, $T(4)=10$, $T(5)=15$.
---
**The unrolling.** $T(n)=n+(n-1)+\dots+2+1+T(0)$.
---
**The formula.** It is the sum of the numbers from $1$ to $n$: $T(n)=\dfrac{n(n+1)}{2}$. For $n=5$ we have $\frac{5\cdot 6}{2}=15$.
:::

::: esercizio Sum of powers by induction [base]
Prove by induction that $1+2+4+\dots+2^n=2^{n+1}-1$ for every $n\ge 0$.
>>> soluzione
**The base.** For $n=0$ the sum is $1$ and the formula gives $2-1=1$.
---
**The hypothesis.** Suppose $1+2+\dots+2^n=2^{n+1}-1$.
---
**The step.** Add $2^{n+1}$ to both sides: the sum up to $2^{n+1}$ is $2^{n+1}-1+2^{n+1}=2\cdot 2^{n+1}-1=2^{n+2}-1$. This is the formula with $n+1$ in place of $n$.
:::

::: esercizio Number of calls for Fibonacci [medio]
Let $C(n)$ be the number of calls opened to compute the Fibonacci number in place $n$, with $C(0)=C(1)=1$. Write the recurrence, compute $C(6)$ and verify that $C(n)=2F(n+1)-1$.
>>> soluzione
**The recurrence.** One call for itself, plus those of the two branches: $C(n)=1+C(n-1)+C(n-2)$.
---
**The values.** $C(2)=3$, $C(3)=5$, $C(4)=9$, $C(5)=15$, $C(6)=25$.
---
**The formula in the base cases.** With $F(1)=F(2)=1$ we have $2F(1)-1=1=C(0)$ and $2F(2)-1=1=C(1)$.
---
**The step.** If the formula holds for $n-1$ and $n-2$, then $C(n)=1+2F(n)-1+2F(n-1)-1=2\big(F(n)+F(n-1)\big)-1=2F(n+1)-1$. This is strong induction, because it uses two previous cases. For $n=6$: $2F(7)-1=2\cdot 13-1=25$.
:::

::: esercizio Correctness of fast exponentiation [medio]
A function computes $b^e$ like this: if $e=0$ it returns $1$; otherwise it computes $m=b^{\lfloor e/2\rfloor}$ with a recursive call and returns $m\cdot m$ if $e$ is even, $b\cdot m\cdot m$ if it is odd. Prove that it is correct and estimate the number of calls.
>>> soluzione
**The base.** $b^0=1$.
---
**The step.** For $e\ge 1$ we have $\lfloor e/2\rfloor<e$, so by strong induction the call returns $m=b^{\lfloor e/2\rfloor}$. If $e=2k$ then $m\cdot m=b^k b^k=b^{2k}=b^e$. If $e=2k+1$ then $b\cdot m\cdot m=b^{2k+1}=b^e$.
---
**The cost.** The exponent is halved at every call: $T(e)=T(\lfloor e/2\rfloor)+1$. The calls are $\lfloor\log_2 e\rfloor+2$, counting the one with exponent $0$.
---
**An example.** For $e=1000$ they are $9+2=11$ calls, against the thousand multiplications of the direct procedure.
:::

::: esercizio Complexity of Euclid's algorithm [avanzato]
Prove that, if $a\ge b>0$, the remainder $r=a\bmod b$ satisfies $r<a/2$. Deduce how many calls are needed at most for numbers of about $300$ digits.
>>> soluzione
**First case, $b\le a/2$.** The remainder is less than the divisor: $r<b\le a/2$.
---
**Second case, $b>a/2$.** The quotient is $1$, because $2b>a$. So $r=a-b<a-a/2=a/2$.
---
**Two calls halve it.** After one call the pair $(a,b)$ becomes $(b,r)$; after two, the first argument is $r<a/2$. Every two calls the first argument shrinks to less than half, so the calls are at most about $2\log_2 a$.
---
**The numbers.** With $300$ digits $a<10^{300}$, and $\log_2 10^{300}=300\log_2 10\approx 997$. At most about $2000$ calls are enough. Cryptography rests on this too: the greatest common divisor of huge numbers is computed in an instant, while factoring them stays hard.
:::

## Did you get it? {#domande}

::: domanda Meaning of the inductive hypothesis
In the step of a proof by induction the statement is supposed true for $n$. Why does the argument avoid going round in circles?
( ) Because the statement has already been checked by computer on many values. | Checks by computer stay outside the proof, which covers infinitely many cases.
(x) Because one case is supposed true and a different one, the next, is proved. | The step establishes a link between neighbouring cases. It is the base, proved separately, that makes the first one true.
( ) Because for large $n$ the difference between $n$ and $n+1$ is negligible. | The step holds for every $n$ exactly, without approximations.
:::

::: domanda Recurrence of a function
A function on a list of $n$ elements runs a loop over all the elements and then calls itself twice, on each of the two halves. Which recurrence describes it?
( ) $T(n)=2T(n-1)+c\,n$ | The calls concern half of the list: the argument is $n/2$.
( ) $T(n)=T(n/2)+c\,n$ | There are two calls, and their costs add up.
(x) $T(n)=2T(n/2)+c\,n$ | Two problems half as large, plus work proportional to $n$. The solution grows like $n\log n$.
:::

::: domanda Lower bound for the tower of Hanoi
A new method solves the tower of $n$ discs in $2^n-2$ moves, according to its author. What can we conclude?
( ) That it is slightly better than the recursive one. | The proof establishes that every method uses at least $2^n-1$ moves.
(x) That it contains a mistake, even without reading it. | The minimum number of moves is $2^n-1$ for any method. One that uses fewer breaks the rules or leaves the tower incomplete.
( ) That it must be tried on many values of $n$ before deciding. | A proof holds for all methods and for all values: the trial is superfluous.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- The correctness of a recursive function is proved by induction, with the same structure as the program.
- The cost is described by a recurrence: how many calls, how much smaller, how much work besides.
- Unrolling the recurrence reveals its solution, which is then confirmed by induction.
- The number of calls measures time, the depth measures the memory of the stack.
- Halving the problem leads to logarithmic costs; reducing it by one with two calls leads to exponential costs.
:::

**Before this lesson**: [Recursive definition of a function](unit:ricorsione-1).

**After this lesson**: [Recursive design of algorithms](unit:ricorsione-3), where counting steps guides the choices.

**Elsewhere in the cluster**: the Fibonacci recurrence is also solved with eigenvalues, in [Dynamical systems and stochastic matrices](unit:autovalori-4).

**Further reading**: R. Graham, D. Knuth and O. Patashnik, *Concrete Mathematics*, first chapter, devoted to the tower of Hanoi itself; T. Cormen and others, *Introduction to Algorithms*, the chapter on recurrences.

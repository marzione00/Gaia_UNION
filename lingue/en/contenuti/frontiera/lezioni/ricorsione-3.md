---
unit: ricorsione-3
titolo: Recursive design of algorithms
sottotitolo: Four questions, divide and conquer, results worth remembering
volume: Logimachina, galaxy of computer science
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Number of ways to make an amount
We have an unlimited number of coins of $1$, $2$, $5$, $10$, $20$ and $50$ cents. In how many different ways can one euro be made up?
:::

Listing the cases by hand is impractical: there are thousands of them. Six nested loops, one for each kind of coin, would work, and would have to be rewritten every time the set of coins changes. The problem, however, has a repetitive structure: after putting one coin on the table a smaller amount is left to pay, with the same rules.

The previous lessons showed how to read a recursive function and how to prove that it is correct. This one tackles the hardest step, namely finding it when we start from a blank page. The method consists of four questions, to be asked always in the same order.

## The idea in words {#idea}

::: idea One decision, then the same problem
To design a recursive function we isolate a single decision, the one that reduces the problem to smaller problems of the same kind. We suppose that the function can already solve the smaller ones and ask how to use their answers. Everything else, level after level, repeats by itself.
:::

With the coins the decision can be: do I use or avoid the largest coin? If I use it, a smaller amount is left with the same coins. If I avoid it, the same amount is left with one kind of coin fewer. The two cases exclude each other and together they cover everything: the number of ways is the sum of the two.

Someone in charge of a complex job proceeds in a similar way. They divide the task into parts, hand them to others with the same description as the original task, and deal only with putting the results together.

The analogy has two limits.

- The collaborators work at the same time. In an ordinary program the calls are executed one after the other, so the gain comes from the reduction of the problem.
- Two collaborators who receive the same assignment find out by talking. Two identical calls repeat the calculation without knowing it, unless the program keeps a record of the results.

## The guided experiment {#esperimento}

Binary search applies the method in the most economical way: one decision, a single problem, half as large.

::: previsione Binary search on eleven elements
The list contains $11$ sorted numbers, from $3$ to $59$, and we look for $40$, which is missing. How many numbers of the list are looked at before we can say so?
( ) All eleven, because we have to be certain.
( ) Six, that is, half of them.
(x) Four.
( ) One.
>>> esito
We look at $31$, in the middle: $40$ is larger and the left half is discarded. We look at $48$, then $37$, then $42$. At that point the interval is empty. Each look halves what is left: from $11$ to $5$, to $2$, to $1$, to nothing.
:::

::: laboratorio ricorsione
{"algoritmo":"ricerca","valori":{"x":40},"scelte":["ricerca"]}
---
Check the sequence, then look for $37$ and $3$. Notice that the stack grows very little: one call for each halving.
:::

With sorting the decisions change. We divide the list into two halves, sort them both and merge them: here there are two smaller problems, and both are needed.

::: laboratorio ricorsione
{"algoritmo":"fusione","valori":{"n":8},"scelte":["fusione","ricerca"]}
---
Follow the descent to the single elements and then the ascent. The tree has four levels, and no node appears twice: the smaller problems are all different.
:::

## The formalism {#formalismo}

::: metodo Design scheme
1. **What is the problem, stated precisely?** We write what the function receives and what it returns, in a sentence valid for every size.
2. **Which cases are solved at once?** These are the base cases. It pays to start from the smallest of all: empty list, number zero, amount zero.
3. **Which decision reduces the problem?** We look for problems of the same kind and strictly smaller, which together cover all the possibilities without repetitions.
4. **How are the answers combined?** We suppose that the smaller calls give the right result and write how to obtain the one we want.
:::

When the reduction divides the data into parts of size $n/b$, the method is called **divide and conquer**. The cost follows a recurrence that always has the same form.

::: lettura The cost, level by level
{"w":470,"h":222,"items":[{"t":"rect","vuoto":true,"p":[26.0,22,316.0,32],"r":7,"c":"force","parte":"f"},{"t":"text","p":[184.0,43],"s":"8","size":15,"c":"ax"},{"t":"text","p":[366,43],"s":"1 × 8 = 8","size":15,"c":"force","a":"start","parte":"f"},{"t":"rect","vuoto":true,"p":[26.0,74,156.0,32],"r":7,"c":"force2","parte":"b"},{"t":"text","p":[104.0,95],"s":"4","size":15,"c":"ax"},{"t":"rect","vuoto":true,"p":[186.0,74,156.0,32],"r":7,"c":"force2","parte":"b"},{"t":"text","p":[264.0,95],"s":"4","size":15,"c":"ax"},{"t":"text","p":[366,95],"s":"2 × 4 = 8","size":15,"c":"muted","a":"start"},{"t":"rect","vuoto":true,"p":[26.0,126,76.0,32],"r":7,"c":"body"},{"t":"text","p":[64.0,147],"s":"2","size":15,"c":"ax"},{"t":"rect","vuoto":true,"p":[106.0,126,76.0,32],"r":7,"c":"body"},{"t":"text","p":[144.0,147],"s":"2","size":15,"c":"ax"},{"t":"rect","vuoto":true,"p":[186.0,126,76.0,32],"r":7,"c":"body"},{"t":"text","p":[224.0,147],"s":"2","size":15,"c":"ax"},{"t":"rect","vuoto":true,"p":[266.0,126,76.0,32],"r":7,"c":"body"},{"t":"text","p":[304.0,147],"s":"2","size":15,"c":"ax"},{"t":"text","p":[366,147],"s":"4 × 2 = 8","size":15,"c":"muted","a":"start"},{"t":"rect","vuoto":true,"p":[26.0,178,36.0,32],"r":7,"c":"body"},{"t":"text","p":[44.0,199],"s":"1","size":15,"c":"ax"},{"t":"rect","vuoto":true,"p":[66.0,178,36.0,32],"r":7,"c":"body"},{"t":"text","p":[84.0,199],"s":"1","size":15,"c":"ax"},{"t":"rect","vuoto":true,"p":[106.0,178,36.0,32],"r":7,"c":"body"},{"t":"text","p":[124.0,199],"s":"1","size":15,"c":"ax"},{"t":"rect","vuoto":true,"p":[146.0,178,36.0,32],"r":7,"c":"body"},{"t":"text","p":[164.0,199],"s":"1","size":15,"c":"ax"},{"t":"rect","vuoto":true,"p":[186.0,178,36.0,32],"r":7,"c":"body"},{"t":"text","p":[204.0,199],"s":"1","size":15,"c":"ax"},{"t":"rect","vuoto":true,"p":[226.0,178,36.0,32],"r":7,"c":"body"},{"t":"text","p":[244.0,199],"s":"1","size":15,"c":"ax"},{"t":"rect","vuoto":true,"p":[266.0,178,36.0,32],"r":7,"c":"body"},{"t":"text","p":[284.0,199],"s":"1","size":15,"c":"ax"},{"t":"rect","vuoto":true,"p":[306.0,178,36.0,32],"r":7,"c":"body"},{"t":"text","p":[324.0,199],"s":"1","size":15,"c":"ax"},{"t":"text","p":[366,199],"s":"8 × 1 = 8","size":15,"c":"muted","a":"start"},{"t":"line","p":[184,54,104,74],"c":"accent","w":2.6,"parte":"a"},{"t":"line","p":[184,54,264,74],"c":"accent","w":2.6,"parte":"a"}]}
---
$$T(n)=\parte{a}{2}\,\parte{b}{T(n/2)}+\parte{f}{n}$$

The figure refers to the merging of $8$ elements: each level costs $8$ in all.
[a] $2$ : how many smaller problems are opened at each step
[b] $T(n/2)$ : the cost of each, on half of the data
[f] $n$ : the work to combine the answers; merging two sorted lists takes one pass over all the elements
:::

The total cost can be read off the tree. There are about $\log_2 n$ levels, because at every level the size is halved. Each level works on all the $n$ elements, divided into smaller and smaller blocks. The product is $n\log_2 n$. For a million elements this means about twenty million operations; a method that compares each element with all the others requires hundreds of billions.

When the smaller problems repeat, the tree contains many copies of the same calculation. The Fibonacci function is the best-known example. The remedy is **memoisation**: each result is stored the first time it is computed and then reused.

```python The same calculation with and without memory
def fib(n):
    global calls
    calls += 1
    if n < 2:
        return n
    return fib(n - 1) + fib(n - 2)

def fib_memo(n, known):
    global calls
    calls += 1
    if n < 2:
        return n
    if n not in known:
        known[n] = fib_memo(n - 1, known) + fib_memo(n - 2, known)
    return known[n]

calls = 0
print(fib(20), "with", calls, "calls")
calls = 0
print(fib_memo(20, {}), "with", calls, "calls")
>>> uscita
6765 with 21891 calls
6765 with 39 calls
```

For $n=40$ the calls without memory are more than $331$ million, with memory $79$. The mathematical definition is the same: only the number of times it is consulted has changed.

## The proof {#dimostrazione}

::: legge Cost of merge sort
If $n$ is a power of $2$, the recurrence $T(n)=2T(n/2)+n$ with $T(1)=0$ has solution $T(n)=n\log_2 n$.
:::

**Proof.** Let $n=2^k$ and proceed by induction on $k$.

*Base.* For $k=0$ we have $n=1$, and $1\cdot\log_2 1=0=T(1)$.

*Step.* Suppose $T(2^k)=2^k\cdot k$. Then

$$T(2^{k+1})=2\,T(2^k)+2^{k+1}=2\cdot 2^k k+2^{k+1}=2^{k+1}(k+1),$$

which is the formula with $k+1$ in place of $k$. $\square$

Correctness too is proved by induction, this time strong, on the length of the list. A list with at most one element is already sorted. For a longer list the two halves are shorter, so by hypothesis the calls return two sorted lists with the same elements. Merging compares the first remaining elements and takes the smaller. That element is the least of all those still to be placed, because each of the two lists is sorted. The final list is therefore built in order and contains all the elements.

## Worked examples {#esempi}

::: esempio Counting coin combinations
Apply the four questions to the initial problem.

**The problem.** `ways(amount, coins)` returns the number of ways of making up `amount` using only the coins in the list `coins`, each as many times as we like. The order in which they are laid down is irrelevant.

**The base cases.** An amount equal to zero is made up in a single way, without coins. If the amount is negative, or if there are no kinds of coin left and the amount is positive, there are zero ways.

**The decision.** We use at least one coin of the first kind, or none.

**The combination.** The two cases exclude each other, so the ways are added.

```python Counting the ways of paying
def ways(amount, coins):
    if amount == 0:
        return 1
    if amount < 0 or not coins:
        return 0
    return ways(amount - coins[0], coins) + ways(amount, coins[1:])

print(ways(10, [5, 2, 1]))
print(ways(100, [50, 20, 10, 5, 2, 1]))
>>> uscita
10
4562
```

**Why it terminates.** At every call either the amount or the number of kinds of coin decreases, and neither can go down for ever.

**Checking a small case.** For $10$ cents with coins of $5$, $2$ and $1$: with two $5$-cent coins there is one way; with one of them $5$ is left, which is made up with zero, one or two $2$-cent coins, three ways; without $5$-cent coins we use from zero to five $2$-cent coins, six ways. In all $1+3+6=10$.
:::

::: esempio Merge sort in C++
Write the sorting in C++, following the four questions.

**The problem.** `sorted(v)` returns a list with the same elements as `v`, from the smallest to the largest.

**The base case.** A list with zero elements or one is already in order.

**The decision.** We divide it in half. Both halves are strictly shorter as soon as there are at least two elements.

**The combination.** We compare the first elements of the two sorted lists and take the smaller, until one of the two is empty; then we add what is left of the other.

```cpp Merge sort
#include <iostream>
#include <vector>
using namespace std;

vector<int> merged(const vector<int>& l, const vector<int>& r) {
    vector<int> out;
    size_t i = 0, j = 0;
    while (i < l.size() && j < r.size())
        out.push_back(l[i] <= r[j] ? l[i++] : r[j++]);
    while (i < l.size()) out.push_back(l[i++]);
    while (j < r.size()) out.push_back(r[j++]);
    return out;
}

vector<int> sorted(const vector<int>& v) {
    if (v.size() <= 1)
        return v;
    auto half = v.begin() + v.size() / 2;
    return merged(sorted({v.begin(), half}), sorted({half, v.end()}));
}

int main() {
    for (int x : sorted({38, 27, 43, 3, 9, 82, 10, 5}))
        cout << x << " ";
    cout << endl;
}
>>> uscita
3 5 9 10 27 38 43 82
```

The sign `<=` in the comparison has a useful consequence: when values are equal the element on the left goes first, and equal elements keep their original order. A sort with this property is called **stable**.
:::

## Common mistakes {#errori}

::: errore Repeated counting of the same combinations
A first idea for the coins is: I choose any coin, then make up the rest. The code is short and the result is wrong, because it counts $2+1$ and $1+2$ as different ways. The possibilities considered by the decision must be disjoint. Proceeding one kind of coin at a time, without ever returning to a kind already abandoned, removes the repetitions.
:::

::: errore Copying of the data at every call
In Python `v[1:]` builds a new list and costs as much as its length. A function that goes through a list of $n$ elements passing `v[1:]` each time makes about $n^2/2$ copies. For large data it is better to pass the indices of the ends, as the binary search of the lab does.
:::

::: errore Memoisation without repeated subproblems
Memoisation helps only if the same arguments come back several times. In merge sort the subproblems are all different, and keeping a record of them takes up space without saving time. Before adding a memory it pays to draw the tree for a small case and look for equal nodes.
:::

## Exercises {#esercizi}

::: esercizio Trace of a binary search [base]
In the list $1,3,5,8,13,21,34,55$, with positions from $0$ to $7$, we look for $21$. Which positions are looked at, if the middle is the integer part of the average of the ends?
>>> soluzione
**First step.** The ends are $0$ and $7$, the middle is $3$. The number in position $3$ is $8$, less than $21$: we carry on to the right.
---
**Second step.** The ends are $4$ and $7$, the middle is $5$. The number in position $5$ is $21$: found.
---
**The count.** Two comparisons were enough. The maximum, with eight elements, is $\log_2 8+1=4$.
:::

::: esercizio Comparisons in a merge [base]
Merge the sorted lists $2,5,9$ and $1,6,7,8$. How many comparisons are needed?
>>> soluzione
**The sequence.** $2$ against $1$: $1$ goes through. $2$ against $6$: $2$ goes through. $5$ against $6$: $5$ goes through. $9$ against $6$, $7$ and $8$: $6$, $7$, $8$ go through.
---
**The tail.** The second list is empty and $9$ is added without comparisons. The result is $1,2,5,6,7,8,9$.
---
**The count.** The comparisons are $6$. In general they are at most the sum of the lengths minus one, here exactly $3+4-1=6$, because each comparison places one element and the last one places itself.
:::

::: esercizio Monotone paths in a grid [medio]
From one corner of a grid we reach the opposite corner by moving one step to the right or down, with $r$ steps down and $c$ to the right. Write a recursive definition of the number of paths $p(r,c)$, compute $p(3,3)$ and compare the number of calls with and without memory.
>>> soluzione
**The decision.** The last step comes from above or from the left: $p(r,c)=p(r-1,c)+p(r,c-1)$.
---
**The base cases.** Along an edge there is a single path: $p(0,c)=p(r,0)=1$.
---
**The calculation.** $p(1,1)=2$, $p(1,2)=3$, $p(2,2)=6$, $p(1,3)=4$, $p(2,3)=p(1,3)+p(2,2)=10$, $p(3,3)=2\cdot 10=20$.
---
**The calls.** Without memory the tree has one leaf for each path, hence $20$ leaves. A tree in which every internal node has two branches and there are $20$ leaves has $19$ internal nodes: $39$ calls in all. With memory the different calculations are at most as many as the crossings, $4\cdot 4=16$.
:::

::: esercizio Maximum by halving [medio]
To find the maximum of a list we can divide it in two, find the maximum of each half and compare them. How many comparisons are needed with $n$ elements? Is the method better than a loop?
>>> soluzione
**The recurrence.** One comparison to combine, plus those of the two halves: $T(n)=2T(n/2)+1$, with $T(1)=0$.
---
**The solution.** For $n=2,4,8$ we get $1,3,7$. Let us try $T(n)=n-1$: $2(n/2-1)+1=n-1$. The formula is confirmed.
---
**The comparison.** A loop uses exactly $n-1$ comparisons. There is no gain, and recursion adds the cost of the calls.
---
**The reason.** To know the maximum every element other than the maximum must lose at least one comparison, so $n-1$ comparisons are unavoidable. Dividing in half pays when the division allows us to discard something or to combine more cheaply.
:::

::: esercizio Karatsuba's algorithm [avanzato]
Two numbers with $n$ digits are written $x=a\cdot 10^{n/2}+b$ and $y=c\cdot 10^{n/2}+d$. The product requires $ac$, $ad+bc$ and $bd$, that is, four smaller products. Karatsuba observed that $ad+bc=(a+b)(c+d)-ac-bd$. Verify the identity, apply it to $12\cdot 34$ and compare the costs.
>>> soluzione
**The identity.** $(a+b)(c+d)=ac+ad+bc+bd$. Subtracting $ac$ and $bd$ leaves $ad+bc$.
---
**The example.** $a=1$, $b=2$, $c=3$, $d=4$: $ac=3$, $bd=8$, $(a+b)(c+d)=3\cdot 7=21$, so $ad+bc=21-3-8=10$. The product is $3\cdot 100+10\cdot 10+8=408$.
---
**The recurrences.** With four products $T(n)=4T(n/2)+c\,n$; with three $T(n)=3T(n/2)+c\,n$. At every level the problems are multiplied by $4$ or by $3$, and there are $\log_2 n$ levels.
---
**The comparison.** At the last level there are $4^{\log_2 n}=n^2$ problems in the first case and $3^{\log_2 n}=n^{\log_2 3}\approx n^{1.585}$ in the second. Saving one product out of four, repeated at every level, changes the exponent. For numbers with thousands of digits the difference is decisive.
:::

## Did you get it? {#domande}

::: domanda Conditions for memoisation
In which situation does storing the results of the calls save a great deal of time?
( ) In merge sort, because there are many calls. | There are many calls, all on different lists: no result would be reused.
(x) In counting the paths in a grid, because many paths go through the same crossing. | The number of paths from a crossing is needed several times, and computing it only once cuts the calls from thousands to a few dozen.
( ) In binary search, because the list is sorted. | The search opens a single chain of calls, each on a different interval.
:::

::: domanda Choice of the recursive decision
To count the ways of making up an amount someone proposes: “I choose the first coin among all kinds, then count the ways for the rest”. What does it produce?
( ) The correct result, with more calls. | The result changes: the cases considered overlap.
(x) The number of ordered sequences of coins, larger than the one we want. | $2+1$ and $1+2$ are counted separately. The function answers a different question, the one in which order matters.
( ) An endless recursion. | The amount decreases at every step, so the calls terminate.
:::

::: domanda Cost by levels of a recursion
A function divides the data into two halves, solves them both and then combines the results with a constant amount of work, independent of $n$. How does the cost grow?
( ) Like $n\log n$, as in merge sort. | In merging the work of combining is proportional to $n$. Here it is constant.
( ) Like $\log n$, because the data are halved. | They are halved, and there are two halves to solve: the problems double at every level.
(x) Like $n$. | The problems are $1+2+4+\dots+n\approx 2n$, each with a constant cost. It is the case of the maximum by halves.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- A recursive function is designed with four questions: the problem stated precisely, the base cases, the decision that reduces, the combination of the answers.
- The possibilities considered by the decision must be disjoint and cover everything.
- In divide and conquer the cost is read off the tree: number of levels times work on each level.
- If the same subproblems repeat, storing the results can turn an exponential cost into a small one.
- Recursion pays when it really reduces the work; otherwise a loop is simpler.
:::

**Before this lesson**: [Recursion and induction](unit:ricorsione-2).

**After this lesson**: [Recursive structures and languages](unit:ricorsione-4), with expressions, mazes and figures that repeat.

**To try the code**: [Ars Programmandi](https://marzione00.github.io/Ars_Programmandi/en/lab.html?language=python).

**Further reading**: J. Kleinberg and É. Tardos, *Algorithm Design*, the chapters on divide and conquer and on dynamic programming.

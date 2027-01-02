---
unit: insiemi-e-relazioni-1
titolo: Sets and operations
sottotitolo: The vocabulary in which all of mathematics is written
volume: Numerantia, galaxy of mathematics
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Comparison of two lists
An association has two files: $40\,000$ addresses of those who receive the magazine, $25\,000$ of those who have paid the fee. Both contain repetitions and are in random order. Who receives the magazine without having paid?
:::

Comparing every address of the first file with all those of the second takes a billion comparisons. And yet the question is simple, and the complication comes from two useless pieces of information: in which order the names are written, and how many times they appear. What counts is only **who is there**. A set is exactly this, a list from which order and repetitions have been removed. Membership remains, with a few operations that a computer carries out in an instant.

## The idea in words {#idea}

::: idea Only who is inside counts
A set is determined by its elements: two sets with the same elements are the same set. Every operation between sets translates a word of logic. Uniting is saying "or", intersecting is saying "and", removing is saying "not".
:::

A set resembles the guest list held by whoever stands at the door. To every person it answers yes or no. If a name is written twice the person enters only once, and the order of the list is irrelevant.

The analogy has two limits.

- A list is finite and written out in full. The set of even numbers is infinite, and is given by a rule that answers yes or no.
- A guest is a person. The elements of a set can be other sets, and a box that contains an empty box is different from an empty box.

## The guided experiment {#esperimento}

::: previsione Number of subsets
A pizzeria offers $10$ toppings, and each may be added or not. How many different pizzas can be ordered, including the plain one?
( ) $20$
( ) $100$
(x) $1024$
( ) $3\,628\,800$
>>> esito
For every topping there are two choices, independent of the others: $2\cdot 2\cdots 2=2^{10}=1024$. A pizza is a **subset** of the toppings. With $20$ toppings the pizzas exceed one million: every extra element doubles the subsets.
:::

::: laboratorio verita
{"vista":"confronto","scelte":[{"nome":"A∩(B∪C), (A∩B)∪(A∩C)","formule":["a & (b | c)","(a & b) | (a & c)"]},{"nome":"(A∪B)ᶜ, Aᶜ∩Bᶜ","formule":["!(a | b)","!a & !b"]},{"nome":"A∖B, B∖A","formule":["a & !b","b & !a"]},{"nome":"(A∖B)∪(B∖A), (A∪B)∖(A∩B)","formule":["(a & !b) | (b & !a)","(a | b) & !(a & b)"]}]}
---
The letter $a$ means "the element is in $A$". Every row of the table is a type of element, that is a zone of the drawing with circles that you will find further on. Which pairs of sets always coincide? For the one that differs, where do the elements that make the difference live?
:::

Two sets are equal when every element is in both or in neither, and this is checked zone by zone. The eight combinations of $a,b,c$ are the eight zones of three intersecting circles. An equality between sets and an equivalence between formulas are the same thing, seen from two sides.

## The formalism {#formalismo}

We write $x\in A$ for "$x$ is an element of $A$", $x\notin A$ for the contrary. A set is given by listing its elements, $\{1,2,3\}$, or by a property: $\{n\in\mathbb N : n>5\}$.

::: definizione Equality, inclusion, empty set
$A=B$ if they have the same elements. $A\subseteq B$, "$A$ is a **subset** of $B$", if every element of $A$ is in $B$. The **empty** set $\varnothing$ has no elements, and is a subset of every set.
:::

| Operation | Notation | $x$ belongs to it if |
|---|---|---|
| union | $A\cup B$ | $x\in A$ or $x\in B$ |
| intersection | $A\cap B$ | $x\in A$ and $x\in B$ |
| difference | $A\setminus B$ | $x\in A$ and $x\notin B$ |
| complement in $U$ | $A^c$ | $x\in U$ and $x\notin A$ |

The initial problem is written in three symbols: magazine $\setminus$ fee.

::: lettura Three circles, eight zones
{"w":420,"h":252,"items":[{"t":"poly","pts":[[248.0,100.0],[247.7,93.2],[246.8,86.5],[245.3,79.8],[243.3,73.3],[240.7,67.0],[237.5,61.0],[233.9,55.3],[229.8,49.9],[225.2,44.8],[220.1,40.2],[214.7,36.1],[209.0,32.5],[203.0,29.3],[196.7,26.7],[190.2,24.7],[183.5,23.2],[176.8,22.3],[170.0,22.0],[163.2,22.3],[156.5,23.2],[149.8,24.7],[143.3,26.7],[137.0,29.3],[131.0,32.5],[125.3,36.1],[119.9,40.2],[114.8,44.8],[110.2,49.9],[106.1,55.3],[102.5,61.0],[99.3,67.0],[96.7,73.3],[94.7,79.8],[93.2,86.5],[92.3,93.2],[92.0,100.0],[92.3,106.8],[93.2,113.5],[94.7,120.2],[96.7,126.7],[99.3,133.0],[102.5,139.0],[106.1,144.7],[110.2,150.1],[114.8,155.2],[119.9,159.8],[125.3,163.9],[131.0,167.5],[137.0,170.7],[143.3,173.3],[149.8,175.3],[156.5,176.8],[163.2,177.7],[170.0,178.0],[176.8,177.7],[183.5,176.8],[190.2,175.3],[196.7,173.3],[203.0,170.7],[209.0,167.5],[214.7,163.9],[220.1,159.8],[225.2,155.2],[229.8,150.1],[233.9,144.7],[237.5,139.0],[240.7,133.0],[243.3,126.7],[245.3,120.2],[246.8,113.5],[247.7,106.8],[248.0,100.0]],"close":true,"c":"force","w":3,"parte":"a"},{"t":"poly","pts":[[328.0,100.0],[327.7,93.2],[326.8,86.5],[325.3,79.8],[323.3,73.3],[320.7,67.0],[317.5,61.0],[313.9,55.3],[309.8,49.9],[305.2,44.8],[300.1,40.2],[294.7,36.1],[289.0,32.5],[283.0,29.3],[276.7,26.7],[270.2,24.7],[263.5,23.2],[256.8,22.3],[250.0,22.0],[243.2,22.3],[236.5,23.2],[229.8,24.7],[223.3,26.7],[217.0,29.3],[211.0,32.5],[205.3,36.1],[199.9,40.2],[194.8,44.8],[190.2,49.9],[186.1,55.3],[182.5,61.0],[179.3,67.0],[176.7,73.3],[174.7,79.8],[173.2,86.5],[172.3,93.2],[172.0,100.0],[172.3,106.8],[173.2,113.5],[174.7,120.2],[176.7,126.7],[179.3,133.0],[182.5,139.0],[186.1,144.7],[190.2,150.1],[194.8,155.2],[199.9,159.8],[205.3,163.9],[211.0,167.5],[217.0,170.7],[223.3,173.3],[229.8,175.3],[236.5,176.8],[243.2,177.7],[250.0,178.0],[256.8,177.7],[263.5,176.8],[270.2,175.3],[276.7,173.3],[283.0,170.7],[289.0,167.5],[294.7,163.9],[300.1,159.8],[305.2,155.2],[309.8,150.1],[313.9,144.7],[317.5,139.0],[320.7,133.0],[323.3,126.7],[325.3,120.2],[326.8,113.5],[327.7,106.8],[328.0,100.0]],"close":true,"c":"force2","w":3,"parte":"b"},{"t":"poly","pts":[[288.0,166.0],[287.7,159.2],[286.8,152.5],[285.3,145.8],[283.3,139.3],[280.7,133.0],[277.5,127.0],[273.9,121.3],[269.8,115.9],[265.2,110.8],[260.1,106.2],[254.7,102.1],[249.0,98.5],[243.0,95.3],[236.7,92.7],[230.2,90.7],[223.5,89.2],[216.8,88.3],[210.0,88.0],[203.2,88.3],[196.5,89.2],[189.8,90.7],[183.3,92.7],[177.0,95.3],[171.0,98.5],[165.3,102.1],[159.9,106.2],[154.8,110.8],[150.2,115.9],[146.1,121.3],[142.5,127.0],[139.3,133.0],[136.7,139.3],[134.7,145.8],[133.2,152.5],[132.3,159.2],[132.0,166.0],[132.3,172.8],[133.2,179.5],[134.7,186.2],[136.7,192.7],[139.3,199.0],[142.5,205.0],[146.1,210.7],[150.2,216.1],[154.8,221.2],[159.9,225.8],[165.3,229.9],[171.0,233.5],[177.0,236.7],[183.3,239.3],[189.8,241.3],[196.5,242.8],[203.2,243.7],[210.0,244.0],[216.8,243.7],[223.5,242.8],[230.2,241.3],[236.7,239.3],[243.0,236.7],[249.0,233.5],[254.7,229.9],[260.1,225.8],[265.2,221.2],[269.8,216.1],[273.9,210.7],[277.5,205.0],[280.7,199.0],[283.3,192.7],[285.3,186.2],[286.8,179.5],[287.7,172.8],[288.0,166.0]],"close":true,"c":"force3","w":3,"parte":"c"},{"t":"text","p":[84,40],"s":"A","c":"force","size":22,"i":true,"parte":"a"},{"t":"text","p":[336,40],"s":"B","c":"force2","size":22,"i":true,"parte":"b"},{"t":"text","p":[116,228],"s":"C","c":"force3","size":22,"i":true,"parte":"c"},{"t":"text","p":[128,90],"s":"100","c":"muted","size":17},{"t":"text","p":[292,90],"s":"010","c":"muted","size":17},{"t":"text","p":[210,218],"s":"001","c":"muted","size":17},{"t":"text","p":[210,76],"s":"110","c":"ax","size":17},{"t":"text","p":[158,152],"s":"101","c":"ax","size":17},{"t":"text","p":[262,152],"s":"011","c":"muted","size":17},{"t":"text","p":[210,128],"s":"111","c":"ax","size":17},{"t":"text","p":[356,232],"s":"000","c":"muted","size":17}]}
---
$$\parte{a}{A}\cap\big(\parte{b}{B}\cup\parte{c}{C}\big)=(A\cap B)\cup(A\cap C)$$

[a] $A$ : the top left circle; every zone carries three digits, and the first is $1$ inside $A$
[b] $B$ : the top right circle: second digit
[c] $C$ : the bottom circle: third digit. The equality says that the two sides cover zones $110$, $101$ and $111$
:::

::: legge Algebra of sets
Union and intersection behave like $\lor$ and $\land$: they are commutative and associative, each distributes over the other, and De Morgan's laws hold, $(A\cup B)^c=A^c\cap B^c$ and $(A\cap B)^c=A^c\cup B^c$.
:::

From given sets larger ones are built in two ways. The **power set** $\mathcal P(A)$ gathers all the subsets of $A$: for $A=\{1,2\}$ it is $\{\varnothing,\{1\},\{2\},\{1,2\}\}$. The **Cartesian product** $A\times B$ gathers all the ordered pairs $(a,b)$ with $a\in A$ and $b\in B$. In a pair the order counts: $(1,2)\neq(2,1)$, whereas $\{1,2\}=\{2,1\}$. The Cartesian plane is $\mathbb R\times\mathbb R$, and this is where the name comes from.

::: legge Cardinality of finite sets
If $A$ has $m$ elements and $B$ has $n$, then $|A\times B|=m\cdot n$ and $|\mathcal P(A)|=2^m$. If $A$ and $B$ are **disjoint**, that is $A\cap B=\varnothing$, then $|A\cup B|=m+n$.
:::

The symbols $\in$ and $\subseteq$ are often confused, and it is worth pausing. $\in$ links an element to its set, $\subseteq$ two sets. For $A=\{1,2\}$ it is true that $1\in A$ and $\{1\}\subseteq A$; $1\subseteq A$ and $\{1\}\in A$ are wrong sentences. For $B=\{1,\{1\}\}$, on the other hand, both are true: $\{1\}\in B$ because $\{1\}$ is one of the two elements, and $\{1\}\subseteq B$ because $1$ is the other.

::: approfondimento Set-theoretic construction of the naturals
Can mathematics be done with sets alone? Yes, and the natural numbers are the first step. John von Neumann proposed calling the empty set $0$, and every number the set of those that precede it: $1=\{0\}=\{\varnothing\}$, $2=\{0,1\}$, $3=\{0,1,2\}$. The number $n$ thus has exactly $n$ elements, and $m<n$ means $m\in n$. The ordered pair too is obtained from sets: $(a,b)=\{\{a\},\{a,b\}\}$, a trick of Kuratowski's, lets us recognise who comes first. Then come the integers, the fractions, the reals, the functions. Nobody thinks of $7$ as a set of sets while shopping. The construction serves another purpose: it shows that, if set theory is free of contradictions, so is everything that is built on top of it.
:::

## The proofs {#dimostrazione}

**One of De Morgan's laws.** Let $x\in U$. $x\in(A\cup B)^c$ means $\lnot(x\in A\lor x\in B)$, which by logic is equivalent to $x\notin A\land x\notin B$, that is $x\in A^c\cap B^c$. Every step holds in both directions, so the elements are the same. $\square$

**The subsets are $2^m$.** Line up the elements of $A$. To every subset corresponds a word of $m$ binary digits: $1$ where the element is present, $0$ where it is missing. Different words give different subsets, and every word gives one. The words are $2^m$. $\square$

**The empty set is unique.** If $\varnothing$ and $\varnothing'$ both have no elements, they have the same elements, none. Hence they are equal. $\square$

## Worked examples {#esempi}

::: esempio Operations on two address lists
Magazine: $R=\{\text{ada},\text{bo},\text{cy},\text{dan}\}$. Fee: $Q=\{\text{bo},\text{dan},\text{eva}\}$.

**Who receives without paying.** $R\setminus Q=\{\text{ada},\text{cy}\}$.

**Who pays without receiving.** $Q\setminus R=\{\text{eva}\}$: a mistake of the association, to be corrected.

**The check.** $|R\setminus Q|+|Q\setminus R|+|R\cap Q|=2+1+2=5=|R\cup Q|$: the three zones are disjoint and together make up the union.
:::

::: esempio Intersection of two conditions
Solve $x^2>4$ and $x<5$ among the real numbers.

**Two sets.** $A=(-\infty,-2)\cup(2,+\infty)$, $B=(-\infty,5)$.

**"And" means intersection.** $A\cap B=(-\infty,-2)\cup(2,5)$, by distributing.

**With "or".** The set would be $A\cup B=\mathbb R$: every number satisfies at least one of the two.
:::

::: esempio Permission profiles
A file can be read, written, executed. How many permission profiles exist, and how are they written?

**The subsets.** Of $\{r,w,x\}$ there are $2^3=8$.

**The binary words.** $r$ is worth $4$, $w$ is worth $2$, $x$ is worth $1$. The profile $\{r,x\}$ is $101$, that is $5$.

**In the system.** The command `chmod 750` assigns $\{r,w,x\}$ to the owner, $\{r,x\}$ to the group and $\varnothing$ to the others. The intersection of two profiles is the "and" operation between the digits.
:::

In Python sets are a data type, with the operations ready to use. The program compares the two files, checks a law on all subsets, and lists the power set.

```python Sets in practice
from itertools import combinations

magazine = ["ada", "bo", "cy", "bo", "dan", "ada"]
fee = ["eva", "dan", "bo", "dan"]
R, Q = set(magazine), set(fee)
print(sorted(R - Q), sorted(Q - R), sorted(R & Q), len(R | Q))

def power_set(A):
    return [set(c) for k in range(len(A) + 1) for c in combinations(sorted(A), k)]

U = {1, 2, 3, 4}
P = power_set(U)
print(len(P), all(U - (A | B) == (U - A) & (U - B) for A in P for B in P))
print([sum(x) for x in power_set({1, 2, 4})])
>>> uscita
['ada', 'cy'] ['eva'] ['bo', 'dan'] 5
16 True
[0, 1, 2, 4, 3, 5, 6, 7]
```

The second line has checked $16\cdot 16=256$ pairs of sets. The third shows the eight possible sums with $1,2,4$: they are the numbers from $0$ to $7$, each once only, and this is why binary notation works.

## Common mistakes {#errori}

::: errore Membership confused with inclusion
$\varnothing\subseteq\{1,2\}$ is true, $\varnothing\in\{1,2\}$ is false: the elements are $1$ and $2$. In $\mathcal P(\{1,2\})$, on the other hand, $\varnothing$ is an element.
:::

::: errore Double counting of the intersection
If $30$ students take the Python course and $25$ the Java one, those enrolled in at least one of the two are $55$ only if nobody takes both. The correct formula removes the duplicates, and the station on combinatorics extends it to many sets.
:::

::: errore Neglected universal set
"The complement of the even numbers" is the odd numbers if we speak of integers, and a crowd of other numbers if we speak of reals. $A^c$ makes sense after declaring $U$.
:::

## Exercises {#esercizi}

::: esercizio Operations on sets of integers [base]
With $U=\{1,\dots,10\}$, $A=\{2,4,6,8,10\}$, $B=\{3,6,9\}$, write $A\cap B$, $A\cup B$, $A\setminus B$ and $(A\cup B)^c$.
>>> soluzione
**The first two.** $\{6\}$ and $\{2,3,4,6,8,9,10\}$.
---
**The others.** $\{2,4,8,10\}$ and $\{1,5,7\}$, the numbers coprime to $6$.
:::

::: esercizio Membership and inclusion in a set of sets [base]
For $S=\{\varnothing,1,\{1,2\}\}$ say whether these are true: $\varnothing\in S$; $\varnothing\subseteq S$; $\{1\}\in S$; $\{1\}\subseteq S$; $2\in S$.
>>> soluzione
**True.** $\varnothing\in S$, because it is listed; $\varnothing\subseteq S$, always; $\{1\}\subseteq S$, because $1\in S$.
---
**False.** $\{1\}\in S$: the elements are $\varnothing$, $1$ and $\{1,2\}$. $2\in S$: the $2$ is inside an element, one level further down.
:::

::: esercizio Difference with respect to a union [medio]
Prove that $A\setminus(B\cup C)=(A\setminus B)\cap(A\setminus C)$. Then find the formula for $A\setminus(B\cap C)$.
>>> soluzione
**Translate.** $x\in A\land\lnot(x\in B\lor x\in C)$.
---
**De Morgan.** $x\in A\land x\notin B\land x\notin C$, which can be read as $(x\in A\land x\notin B)\land(x\in A\land x\notin C)$. $\square$
---
**The other.** In the same way $A\setminus(B\cap C)=(A\setminus B)\cup(A\setminus C)$: under subtraction, the operations are swapped.
:::

::: esercizio Cardinality of products and power sets [medio]
$A$ has $3$ elements and $B$ has $4$. How many elements do $A\times B$, $\mathcal P(A\times B)$, $\mathcal P(A)\times\mathcal P(B)$ have? How many subsets of $B$ contain a fixed element $b$?
>>> soluzione
**The counts.** $12$; $2^{12}=4096$; $8\cdot 16=128$.
---
**With $b$ fixed.** The other three remain to be decided: $2^3=8$, half of $16$. Every subset without $b$ has its twin with $b$.
:::

::: esercizio Symmetric difference [avanzato]
Set $A\,\triangle\,B=(A\setminus B)\cup(B\setminus A)$. Prove that $A\,\triangle\,B=\varnothing$ if and only if $A=B$, and solve $A\,\triangle\,X=B$ for the unknown $X$.
>>> soluzione
**In logic.** $x\in A\,\triangle\,B$ is equivalent to $(x\in A)\oplus(x\in B)$: true when the two values are different.
---
**The empty set.** It is empty if and only if for every $x$ the two values coincide, that is $A=B$. $\square$
---
**The equation.** $\oplus$ is associative and $A\,\triangle\,A=\varnothing$. Applying $A\,\triangle$ to both sides: $X=A\,\triangle\,B$, a unique solution.
---
**What has been discovered.** The subsets of $U$ with $\triangle$ form a structure in which every equation of this type can be solved: it is a group, and we shall speak of it again.
:::

## Did you get it? {#domande}

::: domanda Extensional equality
Which set is equal to $\{1,2,3\}$?
(x) $\{3,1,2,1\}$ | Order and repetitions are irrelevant.
( ) $\{\{1\},\{2\},\{3\}\}$ | Its elements are three sets, each with one number.
( ) $\{1,2,3,\varnothing\}$ | It has one more element, the empty set.
:::

::: domanda Translation of a request into operations
Which set gathers "the physics books that are neither on loan nor being restored"?
( ) $F\setminus(P\cap R)$ | It would remove only those on loan **and** being restored at once.
(x) $F\setminus(P\cup R)$ | "Neither one nor the other" is outside the union.
( ) $(F\setminus P)\cup(F\setminus R)$ | It contains the books on loan and in good condition, which are out of place.
:::

::: domanda Doubling of the subsets
By adding one element to a finite set, the number of its subsets:
( ) Increases by one. | The new element can be joined to each of the old subsets.
( ) Is squared. | That would happen by doubling the number of elements.
(x) Doubles. | Every old subset generates two, with and without the new element.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- A set is determined by what belongs to it: no order, no repetitions.
- $\cup$, $\cap$, complement are "or", "and", "not", with the same laws.
- $\in$ links an element to a set, $\subseteq$ two sets.
- $|A\times B|=m\cdot n$ and $|\mathcal P(A)|=2^m$.
:::

**Before this lesson**: [Connectives and quantifiers](unit:logica-2).

**After this lesson**: [Relations, functions, classes](unit:insiemi-e-relazioni-2), [Principles of counting](unit:combinatoria-1).

**Further reading**: P. Halmos, *Naive Set Theory*; H. Enderton, *Elements of Set Theory*.

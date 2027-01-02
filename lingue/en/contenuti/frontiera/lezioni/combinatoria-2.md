---
unit: combinatoria-2
titolo: Arrangements, combinations, coefficients
sottotitolo: Four ways of choosing, four formulas, and the numbers that appear in the powers of a binomial
volume: Numerantia, galaxy of mathematics
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Order and repetition in a selection
An ice-cream shop has $10$ flavours. We want an ice cream with $3$ scoops. How many different ice creams are there?
:::

The question has four answers. On a cone the scoops sit one on top of the other, and the order counts; in a cup it does not. The same flavour may be requested twice, or not. The four combinations give $1000$, $720$, $220$ and $120$. Before looking for a formula we must know which of the four situations we have before us, and almost all the mistakes of this chapter are born there.

## The idea in words {#idea}

::: idea Two questions before the formula
When choosing $k$ things from $n$, ask: **does the order count?** And then: **is repetition allowed?** The answers single out a cell of a table with two rows and two columns. Three cells are filled with the product and quotient rules. The fourth, without order and with repetition, needs a new idea.
:::

A podium, a delegation and a tray of pastries are all chosen as "three from a list". On the podium the places are different. In a delegation the people have the same role. On the tray there may be three equal pastries.

The analogy has two limits.

- The text of a problem rarely says "the order counts". It must be deduced, by asking whether swapping two elements gives a different object.
- A problem can mix the cases: a president and two councillors are one distinct role and two equal ones. It is built in stages, and every stage has its own cell.

## The guided experiment {#esperimento}

::: previsione Maximum of the binomial coefficient
From $20$ people a group is chosen. For which size are there more possible groups?
( ) $19$, because it is the most numerous.
(x) $10$
( ) $2$
( ) They are all equal.
>>> esito
The groups of $10$ are $184\,756$, those of $19$ only $20$: choosing who comes is equivalent to choosing who stays, and the single excluded person is chosen in twenty ways. The numbers grow up to the middle and then repeat backwards.
:::

::: laboratorio contare
{"vista":"tartaglia","n":5,"k":2,"scelte":[{"nome":"n = 5","n":5,"k":2},{"nome":"remainder by 2","n":16,"k":4,"modulo":2},{"nome":"remainder by 3","n":18,"k":9,"modulo":3}]}
---
In row $5$ read $1,5,10,10,5,1$. Expand $(a+b)^5$ by hand, or try with $(a+b)^2$ and $(a+b)^3$: where do you find these numbers again? Then colour the triangle by the remainder on division by $2$, by $3$, by $5$, and compare the drawings with those for $4$ and for $6$.
:::

The coefficients of $(a+b)^5$ are exactly row $5$. Colouring by the remainders, triangles appear inside the triangles, cleaner when the divisor is prime: in that case all the inner boxes of row $p$ are dark, and the drawing starts again further down.

## The formalism {#formalismo}

The **factorial** $n!=n(n-1)\cdots2\cdot1$ counts the orderings of $n$ different objects. By convention $0!=1$: an empty list is ordered in one way only.

::: definizione Binomial coefficient
$\dbinom nk=\dfrac{n!}{k!\,(n-k)!}$, read "$n$ choose $k$", is the number of subsets with $k$ elements of a set with $n$ elements. It is $0$ if $k>n$.
:::

::: legge Arrangements and combinations
- **Order yes, repetition yes** (arrangements with repetition): $n^k$.
- **Order yes, repetition no** (simple arrangements): $n(n-1)\cdots(n-k+1)=\dfrac{n!}{(n-k)!}$.
- **Order no, repetition no** (combinations): $\dbinom nk$.
- **Order no, repetition yes** (combinations with repetition): $\dbinom{n+k-1}k$.
:::

The last formula comes from a drawing. A cup with $3$ scoops from $10$ flavours is described by saying how many scoops each flavour has. Draw the scoops as circles and separate the flavours with bars.

::: lettura Balls and bars
{"w":420,"h":180,"items":[{"t":"poly","pts":[[29,40],[69,40],[69,96],[29,96]],"close":true,"c":"muted","w":1.2,"parte":"r"},{"t":"circle","p":[49,68,14],"c":"force","parte":"p"},{"t":"text","p":[49,28],"s":"1","c":"muted","size":13,"parte":"r"},{"t":"poly","pts":[[75,40],[115,40],[115,96],[75,96]],"close":true,"c":"muted","w":1.2,"parte":"r"},{"t":"circle","p":[95,68,14],"c":"force","parte":"p"},{"t":"text","p":[95,28],"s":"2","c":"muted","size":13,"parte":"r"},{"t":"poly","pts":[[121,40],[161,40],[161,96],[121,96]],"close":true,"c":"muted","w":1.2,"parte":"r"},{"t":"line","p":[141,46,141,90],"c":"ax","w":5,"parte":"s"},{"t":"text","p":[141,28],"s":"3","c":"muted","size":13,"parte":"r"},{"t":"poly","pts":[[167,40],[207,40],[207,96],[167,96]],"close":true,"c":"muted","w":1.2,"parte":"r"},{"t":"circle","p":[187,68,14],"c":"force2","parte":"p"},{"t":"text","p":[187,28],"s":"4","c":"muted","size":13,"parte":"r"},{"t":"poly","pts":[[213,40],[253,40],[253,96],[213,96]],"close":true,"c":"muted","w":1.2,"parte":"r"},{"t":"line","p":[233,46,233,90],"c":"ax","w":5,"parte":"s"},{"t":"text","p":[233,28],"s":"5","c":"muted","size":13,"parte":"r"},{"t":"poly","pts":[[259,40],[299,40],[299,96],[259,96]],"close":true,"c":"muted","w":1.2,"parte":"r"},{"t":"line","p":[279,46,279,90],"c":"ax","w":5,"parte":"s"},{"t":"text","p":[279,28],"s":"6","c":"muted","size":13,"parte":"r"},{"t":"poly","pts":[[305,40],[345,40],[345,96],[305,96]],"close":true,"c":"muted","w":1.2,"parte":"r"},{"t":"circle","p":[325,68,14],"c":"force4","parte":"p"},{"t":"text","p":[325,28],"s":"7","c":"muted","size":13,"parte":"r"},{"t":"poly","pts":[[351,40],[391,40],[391,96],[351,96]],"close":true,"c":"muted","w":1.2,"parte":"r"},{"t":"circle","p":[371,68,14],"c":"force4","parte":"p"},{"t":"text","p":[371,28],"s":"8","c":"muted","size":13,"parte":"r"},{"t":"text","p":[60,138],"s":"lemon","c":"force","size":16,"parte":"p"},{"t":"text","p":[60,164],"s":"2","c":"force","size":20,"parte":"p"},{"t":"text","p":[160,138],"s":"mint","c":"force2","size":16,"parte":"p"},{"t":"text","p":[160,164],"s":"1","c":"force2","size":20,"parte":"p"},{"t":"text","p":[260,138],"s":"coffee","c":"force3","size":16,"parte":"p"},{"t":"text","p":[260,164],"s":"0","c":"force3","size":20,"parte":"p"},{"t":"text","p":[360,138],"s":"strawberry","c":"force4","size":16,"parte":"p"},{"t":"text","p":[360,164],"s":"2","c":"force4","size":20,"parte":"p"}]}
---
$$\binom{\parte{s}{n-1}+\parte{p}{k}}{\parte{p}{k}}=\binom{3+5}{5}=56$$

[p] $k=5$ : the balls to be distributed, all equal
[s] $n-1=3$ : the bars that separate $4$ flavours
[r] $8$ : the places in a row: choosing where the balls go decides everything
:::

The coefficients take their name from a formula of algebra. Expanding $(a+b)^n$ we choose from each of the $n$ factors an $a$ or a $b$. The term $a^{n-k}b^k$ comes out as many times as there are ways of deciding from which $k$ factors to take the $b$.

::: legge Binomial theorem and Pascal's rule
$(a+b)^n=\displaystyle\sum_{k=0}^n\binom nk a^{n-k}b^k$. Moreover $\dbinom nk=\dbinom n{n-k}$ and $\dbinom nk=\dbinom{n-1}{k-1}+\dbinom{n-1}k$.
:::

When there are more than two groups to form we use the **multinomial coefficient**. Dividing $n$ objects into named groups, of sizes $k_1,\dots,k_m$, can be done in $\dfrac{n!}{k_1!\cdots k_m!}$ ways. It is the formula of anagrams: the groups are the places occupied by each letter.

To calculate $\binom nk$ by hand it is best to write $k$ factors above and $k$ below, starting from $n$ and from $k$, and simplify before multiplying: $\binom{12}4=\tfrac{12\cdot11\cdot10\cdot9}{4\cdot3\cdot2\cdot1}=495$. If $k$ is more than half of $n$ use the symmetry.

::: approfondimento History of the arithmetical triangle
In Italy the triangle bears the name of Niccolò Fontana, known as Tartaglia, who published it in the sixteenth century. In France and in English-speaking countries it is Blaise Pascal's, who in the seventeenth century wrote a treatise on it and used it for gambling problems. In Iran it is Omar Khayyam's, a mathematician and poet of the eleventh century; in China Yang Hui's, who in the thirteenth century attributed it to a still earlier author, Jia Xian. In India the rule for building it appears in medieval commentaries on an ancient text on the metre of verse. The same object has been found several times because several questions lead to it: extracting roots, counting the rhythms of a poem, expanding a power, dividing the stakes of an interrupted game. It is a good clue to the importance of a mathematical idea.
:::

## The proofs {#dimostrazione}

**The formula for $\binom nk$.** The lines of $k$ different elements are $\tfrac{n!}{(n-k)!}$. Every subset of $k$ elements gives $k!$ lines, all different. By the quotient rule the subsets are $\tfrac{n!}{(n-k)!\,k!}$. $\square$

**Pascal's rule.** Fix an element $x$. The subsets of $k$ elements that contain it are $\binom{n-1}{k-1}$, those that avoid it $\binom{n-1}k$. The two groups are disjoint and cover everything. $\square$

**Combinations with repetition.** A choice corresponds to a line of $k$ balls and $n-1$ bars: the balls before the first bar are of the first flavour, and so on. The correspondence is one-to-one, and the lines are counted by choosing the $k$ places of the balls among $n+k-1$. $\square$

## Worked examples {#esempi}

::: esempio Four counts for three scoops
$n=10$ flavours, $k=3$ scoops.

**Cone, flavours possibly repeated.** $10^3=1000$.

**Cone, different flavours.** $10\cdot9\cdot8=720$.

**Cup, different flavours.** $\binom{10}3=120$.

**Cup, flavours possibly repeated.** $\binom{12}3=220$. The check: three different flavours $120$, one double and one single $10\cdot9=90$, three equal $10$. The sum is $220$.
:::

::: esempio Composition of a committee
From $8$ teachers and $12$ students a committee is formed with $2$ teachers and $3$ students, one of whom acts as spokesperson.

**The teachers.** Without order: $\binom82=28$.

**The students.** $\binom{12}3=220$, then choose the spokesperson among the three: $660$. Or first the spokesperson, $12$, then two of the other eleven, $\binom{11}2=55$: again $660$.

**The total.** $28\cdot660=18\,480$. Two roads with the same result are the best check.
:::

::: esempio Integer solutions of an equation
How many triples of natural numbers satisfy $x+y+z=10$? And if each must be at least $1$?

**Balls and bars.** Ten units, two bars: $\binom{12}2=66$.

**With the constraint.** Give $1$ to each at once and distribute the $7$ units left: $\binom92=36$.

**Where it is used.** It is the number of ways to divide $10$ gigabytes among three services, or $10$ votes among three lists.
:::

The program fills the table by enumeration, then builds the triangle with sums only.

```python Four cells and a triangle
from itertools import combinations, combinations_with_replacement, permutations, product
from math import comb, perm

n, k = 10, 3
flavours = range(n)
print("order yes, repetition yes:", len(list(product(flavours, repeat=k))), n**k)
print("order yes, repetition no:", len(list(permutations(flavours, k))), perm(n, k))
print("order no, repetition no:", len(list(combinations(flavours, k))), comb(n, k))
print("order no, repetition yes:",
      len(list(combinations_with_replacement(flavours, k))), comb(n + k - 1, k))

row = [1]
for _ in range(7):
    print(*row)
    row = [1] + [a + b for a, b in zip(row, row[1:])] + [1]
>>> uscita
order yes, repetition yes: 1000 1000
order yes, repetition no: 720 720
order no, repetition no: 120 120
order no, repetition yes: 220 220
1
1 1
1 2 1
1 3 3 1
1 4 6 4 1
1 5 10 10 5 1
1 6 15 20 15 6 1
```

The functions of `itertools` have a name for each cell, and `math.comb` calculates the coefficients without going through enormous factorials. The two counts, the list and the formula, agree in all four.

## Common mistakes {#errori}

::: errore Formula chosen without analysing the problem
"Three prizes to $20$ competitors" may mean three equal prizes, three different prizes, prizes that can be accumulated. The answers go from $1140$ to $8000$. First write an example of an outcome, then swap two elements and see whether it has changed.
:::

::: errore Factorial used with repetitions
For the cup with repetitions we would get $\tfrac{1000}6$. The classes are unequal: three different flavours are rearranged in $6$ ways, three equal ones in one. Balls and bars are needed.
:::

::: errore Mixed terms omitted in a power
$(a+b)^2=a^2+b^2$ loses $2ab$. With $a=b=1$ it is seen at once: $4$ on one side, $2$ on the other.
:::

## Exercises {#esercizi}

::: esercizio Classification of selection problems [base]
For each say whether the order counts and whether repetition is allowed, then calculate: the podium of a race among $12$; a pair drawn from $90$ numbers; a $4$-digit code for a suitcase; $5$ pastries from a tray with $4$ types.
>>> soluzione
**Podium.** Order yes, repetition no: $12\cdot11\cdot10=1320$.
---
**Pair.** No, no: $\binom{90}2=4005$.
---
**Suitcase.** Yes, yes: $10^4$. It is called a combination, and in mathematics it is an arrangement.
---
**Pastries.** Order no, repetition yes: $\binom{4+5-1}5=56$.
:::

::: esercizio Coefficients of a binomial power [base]
Write $(x+2)^4$ and find the coefficient of $x^3$ in $(1+2x)^7$.
>>> soluzione
**The first.** Row $1,4,6,4,1$: $x^4+8x^3+24x^2+32x+16$.
---
**The second.** $\binom73\cdot2^3=35\cdot8=280$.
:::

::: esercizio Paths with a compulsory stop [medio]
We go from $(0,0)$ to $(7,5)$ with steps of one to the right or upwards. How many routes? How many pass through $(4,2)$? How many avoid it?
>>> soluzione
**All.** $\binom{12}5=792$.
---
**With the stop.** Up to $(4,2)$: $\binom62=15$. From there $3$ steps and $3$ are needed: $\binom63=20$. In all $300$.
---
**Avoiding it.** $792-300=492$.
:::

::: esercizio Distribution of books on three shelves [medio]
$9$ different books go on three shelves, $4$ on the first, $3$ on the second, $2$ on the third. How many ways, if only which book is on which shelf counts? And if the order on the shelf counts too?
>>> soluzione
**Only the shelf.** $\dfrac{9!}{4!\,3!\,2!}=\dfrac{362\,880}{288}=1260$.
---
**The order too.** We go back to $9!=362\,880$: it is enough to line the books up and cut after the fourth and the seventh.
:::

::: esercizio Selections without adjacent elements [avanzato]
In how many ways are $k$ chairs chosen from a row of $n$ so that no two chosen ones are adjacent? Apply the result to $n=10$, $k=3$, and sum over all $k$ for $n=5$.
>>> soluzione
**Start from the empty ones.** The empty chairs are $n-k$, in a row. They leave $n-k+1$ gaps, ends included.
---
**Insert the chosen ones.** At most one per gap: $\dbinom{n-k+1}k$.
---
**The application.** $\binom83=56$ ways.
---
**The sum.** For $n=5$: $\binom60+\binom51+\binom42+\binom33=1+5+6+1=13$, a Fibonacci number. They are indeed the binary words of $5$ digits without two adjacent $1$s.
:::

## Did you get it? {#domande}

::: domanda Meaning of $\binom{15}4$
$\binom{15}4$ is the number of:
( ) Rankings of the first four among $15$. | In a ranking the order counts: $15\cdot14\cdot13\cdot12$.
(x) Groups of four people among $15$. | No roles and no repetition.
( ) Codes of $4$ letters with an alphabet of $15$. | Letters may repeat: $15^4$.
:::

::: domanda Symmetry of the binomial coefficients
Why is $\binom{100}{98}=\binom{100}2$?
(x) Choosing $98$ elements is equivalent to choosing the $2$ excluded. | Between the two choices there is a one-to-one correspondence.
( ) It is a coincidence of large numbers. | It holds for every $n$ and $k$.
( ) Because $98!$ is almost equal to $100!$. | $100!$ is $9900$ times larger.
:::

::: domanda Distribution of identical objects
Six equal sweets are distributed among three children, and someone may get none. The ways are:
( ) $3^6=729$ | It would be right with six different sweets.
( ) $\binom63=20$ | It chooses three sweets out of six: it is another question.
(x) $\binom82=28$ | Six balls and two bars, eight places in a row.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- First the two questions: does the order count? is repetition allowed?
- $n^k$; $\tfrac{n!}{(n-k)!}$; $\binom nk$; $\binom{n+k-1}k$.
- $\binom nk$ counts subsets, routes, and the terms of $(a+b)^n$.
- Every box of the triangle is the sum of the two above it.
:::

**Before this lesson**: [Principles of counting](unit:combinatoria-1).

**After this lesson**: [Inclusion and exclusion](unit:combinatoria-3), [Variance and the main discrete distributions](unit:variabili-discrete-2).

**Further reading**: R. Graham, D. Knuth and O. Patashnik, *Concrete Mathematics*, chapter 5; A. W. F. Edwards, *Pascal's Arithmetical Triangle*.

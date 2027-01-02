---
unit: combinatoria-1
titolo: Principles of counting
sottotitolo: How many number plates, how many routes, how many handshakes: getting to the number without writing the list
volume: Numerantia, galaxy of mathematics
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Number of available number plates
An Italian number plate has two letters, three digits and two more letters. The permitted letters are $22$, because I, O, Q, U are excluded. About $40$ million cars circulate in Italy. How many plates can be made?
:::

Writing them all is out of the question. We reason about **how one of them is built**: four times a letter is chosen out of $22$, three times a digit out of $10$. The total is $22^4\cdot10^3=234\,256\,000$, about six times the cars in circulation. The same way of thinking serves to know how long a password resists, how many trials an experiment requires, how probable a hand of cards is. Counting well is the first step of probability and of the analysis of every algorithm.

## The idea in words {#idea}

::: idea Building one object at a time
To count the objects of a certain type, describe a way to build one, through successive choices. If the number of possibilities of each choice is always the same, whatever was chosen before, the numbers are **multiplied**. If there are alternative roads leading to different objects, they are **added**. If every object is built several times, we **divide**.
:::

It is like following the branches of a tree. From the root start as many branches as there are first choices, from each as many as the second ones, and the objects are the leaves. Nobody counts the leaves one by one, if every branch splits in the same way.

The analogy has two limits.

- On a real tree two leaves are always different. Here two leaves may represent the same object: choosing Ada and then Bo, or Bo and then Ada, gives the same pair.
- An irregular tree must be counted branch by branch. Multiplication holds when the number of choices stays constant at each level.

## The guided experiment {#esperimento}

::: previsione Unordered pairs
Ten people greet one another, and each shakes hands with all the others. How many handshakes in all?
( ) $90$
(x) $45$
( ) $100$
( ) $20$
>>> esito
Each shakes nine hands: $10\cdot9=90$. Every handshake, however, has been counted twice, once for each of the two. Divide: $45$. Counting too much, in a controlled way, and then correcting is often the shortest road.
:::

::: laboratorio contare
{"vista":"tartaglia","n":6,"k":2,"scelte":[{"nome":"six steps","n":6,"k":2},{"nome":"few steps","n":3,"k":1},{"nome":"at the bottom","n":9,"k":4}]}
---
We start from the top and at every step go down to one of the two boxes below. Every number says in how many ways one gets there. Tap a box and look at the two boxes above it. Why is the number their sum? How many routes arrive, in all, at row $6$?
:::

A box is entered only from the two above it, and the routes of the two types are different: they are added. At row $6$ arrive $64$ routes, $2^6$, because every step has two possibilities. The two counts, by sum and by product, check each other: $1+6+15+20+15+6+1=64$.

## The formalism {#formalismo}

::: legge Fundamental rules of counting
- **Product.** If a construction has $k$ successive choices, with $n_1,n_2,\dots,n_k$ possibilities, the outcomes are $n_1n_2\cdots n_k$.
- **Sum.** If the objects split into disjoint groups, the groups are added.
- **Complement.** The objects with a property are all of them minus those that lack it.
- **Quotient.** If every object has been built exactly $d$ times, divide by $d$.
:::

Each translates a fact about sets. The product is $|A\times B|=|A|\cdot|B|$, the sum is $|A\cup B|=|A|+|B|$ for disjoint sets, the quotient counts the classes of an equivalence that all have $d$ elements.

::: lettura From six lines to one group
{"w":420,"h":224,"items":[{"t":"poly","pts":[[20,22],[100,22],[100,62],[20,62]],"close":true,"c":"force","w":2,"parte":"f"},{"t":"text","p":[60,49],"s":"A B C","c":"force","size":19,"parte":"f"},{"t":"poly","pts":[[112,22],[192,22],[192,62],[112,62]],"close":true,"c":"force","w":2,"parte":"f"},{"t":"text","p":[152,49],"s":"A C B","c":"force","size":19,"parte":"f"},{"t":"poly","pts":[[20,78],[100,78],[100,118],[20,118]],"close":true,"c":"force","w":2,"parte":"f"},{"t":"text","p":[60,105],"s":"B A C","c":"force","size":19,"parte":"f"},{"t":"poly","pts":[[112,78],[192,78],[192,118],[112,118]],"close":true,"c":"force","w":2,"parte":"f"},{"t":"text","p":[152,105],"s":"B C A","c":"force","size":19,"parte":"f"},{"t":"poly","pts":[[20,134],[100,134],[100,174],[20,174]],"close":true,"c":"force","w":2,"parte":"f"},{"t":"text","p":[60,161],"s":"C A B","c":"force","size":19,"parte":"f"},{"t":"poly","pts":[[112,134],[192,134],[192,174],[112,174]],"close":true,"c":"force","w":2,"parte":"f"},{"t":"text","p":[152,161],"s":"C B A","c":"force","size":19,"parte":"f"},{"t":"arrow","p":[204,98,276,98],"c":"force3","w":3,"parte":"d"},{"t":"text","p":[240,82],"s":": 6","c":"force3","size":19,"parte":"d"},{"t":"poly","pts":[[390.0,98.0],[389.8,93.5],[389.2,89.0],[388.2,84.5],[386.9,80.2],[385.1,76.0],[383.0,72.0],[380.6,68.2],[377.8,64.6],[374.8,61.2],[371.4,58.2],[367.8,55.4],[364.0,53.0],[360.0,50.9],[355.8,49.1],[351.5,47.8],[347.0,46.8],[342.5,46.2],[338.0,46.0],[333.5,46.2],[329.0,46.8],[324.5,47.8],[320.2,49.1],[316.0,50.9],[312.0,53.0],[308.2,55.4],[304.6,58.2],[301.2,61.2],[298.2,64.6],[295.4,68.2],[293.0,72.0],[290.9,76.0],[289.1,80.2],[287.8,84.5],[286.8,89.0],[286.2,93.5],[286.0,98.0],[286.2,102.5],[286.8,107.0],[287.8,111.5],[289.1,115.8],[290.9,120.0],[293.0,124.0],[295.4,127.8],[298.2,131.4],[301.2,134.8],[304.6,137.8],[308.2,140.6],[312.0,143.0],[316.0,145.1],[320.2,146.9],[324.5,148.2],[329.0,149.2],[333.5,149.8],[338.0,150.0],[342.5,149.8],[347.0,149.2],[351.5,148.2],[355.8,146.9],[360.0,145.1],[364.0,143.0],[367.8,140.6],[371.4,137.8],[374.8,134.8],[377.8,131.4],[380.6,127.8],[383.0,124.0],[385.1,120.0],[386.9,115.8],[388.2,111.5],[389.2,107.0],[389.8,102.5],[390.0,98.0]],"close":true,"c":"force2","w":3,"parte":"g"},{"t":"text","p":[338,80],"s":"A","c":"force2","size":19,"parte":"g"},{"t":"text","p":[316,118],"s":"B","c":"force2","size":19,"parte":"g"},{"t":"text","p":[360,118],"s":"C","c":"force2","size":19,"parte":"g"},{"t":"text","p":[106,212],"s":"six lines","c":"force","size":15,"parte":"f"},{"t":"text","p":[338,212],"s":"a single group","c":"force2","size":15,"parte":"g"}]}
---
$$\parte{g}{\text{groups}}=\frac{\parte{f}{5\cdot4\cdot3}}{\parte{d}{3\cdot2\cdot1}}=\frac{60}6=10$$

[f] $5\cdot4\cdot3$ : the lines of three people chosen from five, with a first, a second and a third
[d] $3\cdot2\cdot1$ : in how many ways the same three people can be rearranged
[g] $10$ : the groups, where the order is irrelevant
:::

The decisive question is always the same: **do two different constructions give different objects?** If so, the product is enough. If not, we must know how many constructions lead to the same object, and whether that number is the same for all.

| What is counted | How it is built | How many |
|---|---|---|
| $5$-digit PINs | five free choices | $10^5$ |
| $5$-digit PINs, all digits different | every digit removes a possibility from the next | $10\cdot9\cdot8\cdot7\cdot6=30\,240$ |
| $5$-digit PINs with at least one repetition | all minus the previous ones | $69\,760$ |
| matches in a group of $8$ teams | $8\cdot7$ ordered pairs, every match twice | $28$ |
| diagonals of a polygon with $n$ sides | $n(n-3)$ ordered endpoints, each twice | $\tfrac{n(n-3)}2$ |

The third row shows the value of the complement. "At least one" would force us to distinguish one repetition, two, three, and the cases intertwine. The opposite, "none", is a single case.

::: approfondimento Boltzmann's statistical mechanics
In the second half of the nineteenth century Ludwig Boltzmann had a bold idea: the entropy of a gas is, up to a constant, the logarithm of the number of microscopic arrangements compatible with what is observed. Put $100$ molecules in a box divided in half. The arrangements are $2^{100}$, a choice between right and left for each. The one with all of them on the left is a single one; those with $50$ on each side are about $10^{29}$. The gas spreads out evenly without any force pushing it: the balanced arrangements are immensely more numerous. With a realistic number of molecules, a $1$ followed by twenty-three zeros, the difference becomes certainty. The second law of thermodynamics, seen this way, is a theorem about counting.
:::

## The proofs {#dimostrazione}

**The product rule.** By induction on the number $k$ of choices. With $k=1$ it is obvious. Suppose the first $k$ choices give $N=n_1\cdots n_k$ outcomes. The outcomes with $k+1$ choices split according to what happened before: $N$ disjoint groups, each with $n_{k+1}$ elements. By the sum rule they are $N\cdot n_{k+1}$. $\square$

**The quotient rule.** The constructions split into classes, one per object, and every class has $d$ of them. If the objects are $m$, the constructions are $m\cdot d$. Hence $m$ is the number of constructions divided by $d$. $\square$

The proof shows where the hypothesis lies: every class must have **the same** size. If some have fewer, dividing gives a wrong number, sometimes even with a decimal part, which is a useful alarm bell.

## Worked examples {#esempi}

::: esempio Lattice paths
To go to school one walks $4$ blocks east and $3$ north, never going back. How many routes?

**The construction.** A route is a word of $7$ letters with four E's and three N's. It is enough to say in which places the N's are.

**Choosing the places.** Three places in a row out of seven: $7\cdot6\cdot5=210$. The order in which they are chosen is irrelevant, and every choice comes out $3\cdot2\cdot1=6$ times.

**The result.** $210:6=35$, box $k=3$ of row $7$ of the triangle.
:::

::: esempio Anagrams with repeated letters
How many words, even meaningless ones, are obtained by rearranging the letters of MATEMATICA?

**As if they were different.** Ten letters: $10\cdot9\cdots1=3\,628\,800$ lines.

**The repetitions.** Swapping the two M's, the three A's or the two T's among themselves leaves the word as it is: every word comes out $2\cdot6\cdot2=24$ times.

**The result.** $3\,628\,800:24=151\,200$.
:::

::: esempio Necklaces and Burnside's lemma
$3$ beads, each white or black, are threaded on a ring that can rotate. How many different necklaces?

**The hasty count.** The lines are $2^3=8$, the rotations $3$: $\tfrac83$ is impossible.

**What does not add up.** The all-white necklace comes from a single line. The classes have different sizes.

**The right count.** By cases: no black, one, two, three. Four necklaces. Once the two of a single colour are removed $6$ lines remain, and $6:3=2$ confirms the others.
:::

The program lists everything, when possible, and compares with the rules.

```python Listing in order to check
from itertools import permutations, product

handshakes = {frozenset(c) for c in product(range(10), repeat=2) if c[0] != c[1]}
print("handshakes:", len(handshakes), 10 * 9 // 2)

pin = list(product("0123456789", repeat=4))
repeating = [p for p in pin if len(set(p)) < 4]
print("PIN:", len(pin), "with repetitions:", len(repeating), 10**4 - 10 * 9 * 8 * 7)

routes = {"".join(p) for p in permutations("EEEENNN")}
print("routes:", len(routes), 7 * 6 * 5 // (3 * 2 * 1))

necklaces = {min(p[i:] + p[:i] for i in range(3)) for p in product("BN", repeat=3)}
print("necklaces:", len(necklaces))
>>> uscita
handshakes: 45 45
PIN: 10000 with repetitions: 4960 4960
routes: 35 35
necklaces: 4
```

For the necklaces the program chooses a representative for each class, the rotation that comes first in alphabetical order. It is the safest way to count objects "up to" something, as long as the list is short.

## Common mistakes {#errori}

::: errore Product of dependent choices
"An even number of three different digits: $5$ choices for the last, $9$ for the first, $8$ for the second." If the last is $0$ the first has $9$ choices, otherwise it has $8$. Separate the two cases: $1\cdot9\cdot8+4\cdot8\cdot8=328$.
:::

::: errore Counting «at least one» with a fixed element
Words of $3$ letters, from an alphabet of $26$, with at least one A: choosing the place of the A and filling the others gives $3\cdot26^2=2028$, and counts AAB twice. The complement gives $26^3-25^3=1951$.
:::

::: errore Quotient with classes of different size
The quotient rule requires classes that are all equal. When some object has a symmetry, like the necklace of a single colour, the special cases are counted separately.
:::

## Exercises {#esercizi}

::: esercizio Product rule and sum rule [base]
A menu has $4$ first courses, $5$ second courses and $3$ desserts. How many full meals? How many meals of a single dish? How many with first and second course, and an optional dessert?
>>> soluzione
**Full.** $4\cdot5\cdot3=60$.
---
**A single dish.** $4+5+3=12$.
---
**Optional dessert.** "No dessert" is a fourth possibility: $4\cdot5\cdot4=80$.
:::

::: esercizio Number of short passwords [base]
How many passwords of $4$ characters are formed with the $26$ lower-case letters and the $10$ digits? And how many contain at least one digit?
>>> soluzione
**All.** $36^4=1\,679\,616$.
---
**Without digits.** $26^4=456\,976$.
---
**At least one.** The difference, $1\,222\,640$.
:::

::: esercizio Rectangles in a chessboard [medio]
How many rectangles, squares included, can be seen in an $8\times8$ chessboard?
>>> soluzione
**The construction.** A rectangle is given by two horizontal lines and two vertical lines of the grid, chosen from $9$ and $9$.
---
**The pairs.** $\tfrac{9\cdot8}2=36$ in each direction.
---
**The product.** $36^2=1296$. The squares are far fewer: $1+4+9+\dots+64=204$.
:::

::: esercizio Arrangements around a table [medio]
In how many ways do $6$ people sit at a round table, if only the right and left neighbours matter? And if right and left can be swapped too?
>>> soluzione
**In a line.** $6!=720$.
---
**The rotations.** Every arrangement at the table comes out $6$ times, and the people are all different, so the classes are equal: $120$.
---
**The mirror too.** Divide again by $2$: $60$. It is also the right count for bracelets of six different beads.
:::

::: esercizio Intersections of the diagonals of a polygon [avanzato]
In a convex polygon with $n$ vertices, where no three diagonals pass through the same interior point, how many meeting points of diagonals are there? And how many triangles have their vertices among those of the polygon and **no** side in common with it?
>>> soluzione
**The meetings.** Four vertices give a quadrilateral, and its two diagonals one point. Conversely every meeting point has four endpoints. The points are as many as the groups of $4$ vertices: $\tfrac{n(n-1)(n-2)(n-3)}{24}$.
---
**All the triangles.** $\tfrac{n(n-1)(n-2)}6$.
---
**With sides in common.** Two sides: $n$ triangles, one per vertex. One side only: $n(n-4)$, a side and a third vertex avoiding the four that are its endpoints or next to them.
---
**The difference.** $\tfrac{n(n-1)(n-2)}6-n-n(n-4)=\tfrac{n(n-4)(n-5)}6$. With $n=6$ it gives $2$: the two equilateral triangles of the hexagon.
:::

## Did you get it? {#domande}

::: domanda Choice between sum and product
From Rome to Milan there are $3$ suitable trains and $5$ suitable flights. For the outward and return journeys, with freely chosen means, the possibilities are:
( ) $16$ | It is the sum of two outward journeys: successive choices are multiplied.
( ) $15$ | It is train times flight: it forces one means per direction.
(x) $64$ | $(3+5)$ for the outward journey, as many for the return.
:::

::: domanda Condition for the quotient rule
Three equal medals are given to three different people chosen from $10$. We calculate $10\cdot9\cdot8$ and then:
( ) We leave it like that. | It would be right with gold, silver and bronze.
( ) We divide by $3$. | The rearrangements of three people are six.
(x) We divide by $6$. | Every trio has come out $3\cdot2\cdot1$ times: $120$.
:::

::: domanda Non-integer result of a count
A count by quotient gives $\tfrac{25}2$. What does it mean?
( ) That we round to $12$. | A wrong count stays wrong even when rounded.
(x) That some objects have been built a different number of times. | The special cases must be separated.
( ) That the objects are infinitely many. | The number of constructions is finite.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- Describe how to build one object: successive choices are multiplied, disjoint cases are added.
- "At least one" is counted by difference.
- If every object comes out $d$ times divide by $d$, after checking that this is so for all.
- On small cases we list, and the comparison reveals the mistakes.
:::

**Before this lesson**: [Sets and operations](unit:insiemi-e-relazioni-1).

**After this lesson**: [Arrangements, combinations, coefficients](unit:combinatoria-2).

**Further reading**: R. Graham, D. Knuth and O. Patashnik, *Concrete Mathematics*; M. Bóna, *A Walk Through Combinatorics*.

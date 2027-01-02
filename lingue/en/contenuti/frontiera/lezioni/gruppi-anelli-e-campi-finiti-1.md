---
unit: gruppi-anelli-e-campi-finiti-1
titolo: Symmetry groups
sottotitolo: Turning a square, flipping a mattress, swapping three objects: different moves with the same grammar
volume: Numerantia, galaxy of mathematics
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Klein group and cyclic group
A rectangular mattress must be changed in position every season, so as to use it in all four possible ways. Four car tyres must be rotated, so that each passes through all four places. Is there a single rule to repeat always the same, without writing anything down?
:::

For the tyres yes: each moves to the next place, and in four turns the round is complete. For the mattress no. The moves that put it back in the bed are three, plus that of leaving it where it is, and each done twice returns to the starting position. Four positions in both cases, and two different structures. The difference lies in the way the moves **combine**, and the mathematics that studies it is group theory.

## The idea in words {#idea}

::: idea What counts is the moves, and how they combine
A symmetry is a move that leaves the object the same as before. Doing two in a row gives another symmetry. Leaving everything still is a move too. Every move can be undone. A set of moves with these properties is a **group**. The moves may concern a square, a deck of cards or the hours of a clock: what counts is the table of their combinations.
:::

Whoever learns to command a robot soon discovers that "turn right, then go forward" and "go forward, then turn right" take it to different places. Moves have a grammar, and in that grammar the order of the words can change the sentence.

The analogy has two limits.

- A robot can move in infinitely many ways. The symmetries of a square are eight, and can all be listed.
- For the robot the path counts too. For a symmetry only where every point ends up counts: a full turn and standing still are the same move.

## The guided experiment {#esperimento}

::: previsione Non-commutativity of the symmetries of the square
A square is turned by a quarter and then flipped about the vertical axis. Is the same position obtained by flipping first and turning afterwards?
( ) Yes, the two moves are the same.
(x) No, the two positions are different.
( ) Yes, but only for the square.
( ) It depends on which vertex we look at.
>>> esito
With the vertices $A,B,C,D$ in clockwise order, turning and then flipping takes $A$ to the left; flipping and then turning takes it to the right. To obtain the same result, after the flip one must turn **the opposite way**. It is the rule that governs all the symmetries of polygons.
:::

::: laboratorio gruppi
{"vista":"simmetrie","lati":4,"mosse":["r"],"scelte":[{"nome":"square","lati":4,"mosse":["r"]},{"nome":"triangle","lati":3,"mosse":["r"]},{"nome":"hexagon","lati":6,"mosse":["r"]}]}
---
Press the moves one after another. How many times must one turn to return to the start? How many times flip? Try "turn, flip" and "flip, turn" and compare. Then look for two different long sequences that leave the square in the same position.
:::

Any sequence, even of twelve moves, reduces to one of the eight symmetries of the square, or of the six of the triangle. They are all written with two letters: $r$, turning by one vertex, and $s$, flipping. Turning four times changes nothing, $r^4=1$; flipping twice neither, $s^2=1$. Finally $r$ after $s$ is worth as much as $s$ after the opposite turn.

## The formalism {#formalismo}

Moves are composed by writing on the left the one done **afterwards**, as for functions: $s\,r$ means "first $r$, then $s$".

::: definizione Group
A **group** is a set $G$ with an operation $\cdot$ that to two elements associates a third of $G$, such that: $(a\cdot b)\cdot c=a\cdot(b\cdot c)$ for all $a,b,c$ (**associative**); there is an **identity** element $1$ with $1\cdot a=a\cdot1=a$; every $a$ has an **inverse** $a^{-1}$ with $a\cdot a^{-1}=a^{-1}\cdot a=1$.
:::

The definition deliberately omits the requirement $ab=ba$. When it holds for every pair the group is called **commutative**, or abelian. The hours of the clock with addition form a commutative group; the symmetries of the square, as we have seen, do not.

::: legge Symmetry group of a regular polygon
The regular polygon with $n$ sides has $2n$ symmetries: $1,r,\dots,r^{n-1}$ and $s,sr,\dots,sr^{n-1}$. The rules of calculation are $r^n=1$, $s^2=1$ and $rs=sr^{-1}$. The group is called **dihedral** and denoted $D_n$.
:::

::: lettura Two roads to the same position
{"w":420,"h":250,"items":[{"t":"poly","pts":[[56,94],[86,124],[56,154],[26,124]],"close":true,"c":"ax","w":2.4},{"t":"text","p":[56,86],"s":"A","c":"force","size":17},{"t":"text","p":[99,130],"s":"B","c":"force2","size":17},{"t":"text","p":[56,174],"s":"C","c":"force3","size":17},{"t":"text","p":[13,130],"s":"D","c":"force4","size":17},{"t":"poly","pts":[[210,22],[240,52],[210,82],[180,52]],"close":true,"c":"ax","w":2.4,"parte":"a"},{"t":"text","p":[210,14],"s":"A","c":"force","size":17,"parte":"a"},{"t":"text","p":[253,58],"s":"D","c":"force4","size":17,"parte":"a"},{"t":"text","p":[210,102],"s":"C","c":"force3","size":17,"parte":"a"},{"t":"text","p":[167,58],"s":"B","c":"force2","size":17,"parte":"a"},{"t":"poly","pts":[[210,166],[240,196],[210,226],[180,196]],"close":true,"c":"ax","w":2.4,"parte":"b"},{"t":"text","p":[210,158],"s":"B","c":"force2","size":17,"parte":"b"},{"t":"text","p":[253,202],"s":"C","c":"force3","size":17,"parte":"b"},{"t":"text","p":[210,246],"s":"D","c":"force4","size":17,"parte":"b"},{"t":"text","p":[167,202],"s":"A","c":"force","size":17,"parte":"b"},{"t":"poly","pts":[[364,94],[394,124],[364,154],[334,124]],"close":true,"c":"ax","w":2.4},{"t":"text","p":[364,86],"s":"B","c":"force2","size":17},{"t":"text","p":[407,130],"s":"A","c":"force","size":17},{"t":"text","p":[364,174],"s":"D","c":"force4","size":17},{"t":"text","p":[321,130],"s":"C","c":"force3","size":17},{"t":"arrow","p":[96,100,162,66],"c":"force","w":3,"parte":"a"},{"t":"arrow","p":[258,66,324,100],"c":"force","w":3,"parte":"a"},{"t":"arrow","p":[96,148,162,182],"c":"force2","w":3,"parte":"b"},{"t":"arrow","p":[258,182,324,148],"c":"force2","w":3,"parte":"b"},{"t":"text","p":[118,68],"s":"s  flip","c":"force","size":15,"parte":"a"},{"t":"text","p":[304,68],"s":"r  turn","c":"force","size":15,"parte":"a"},{"t":"text","p":[112,190],"s":"r⁻¹  turn","c":"force2","size":15,"parte":"b"},{"t":"text","p":[310,190],"s":"s  flip","c":"force2","size":15,"parte":"b"}]}
---
$$\parte{a}{r\,s}=\parte{b}{s\,r^{-1}}$$

[a] $r\,s$ : the upper road: first flip, then turn clockwise
[b] $s\,r^{-1}$ : the lower road: first turn anticlockwise, then flip. The arrival is the same
:::

A finite group can be written out entirely in a **table**: in row $a$ and column $b$ stands $a\cdot b$. In every row and in every column each element appears exactly once, as in a sudoku. The reason is that the equation $a\cdot x=b$ always has a solution, $x=a^{-1}b$, and only one.

| Object | Moves | How many | Do they commute? |
|---|---|---|---|
| clock with $n$ hours | forward by $k$ hours | $n$ | yes |
| rectangle, mattress | half turn, two flips | $4$ | yes |
| square | $r^k$ and $sr^k$ | $8$ | no |
| $n$ objects in a row | all rearrangements, $S_n$ | $n!$ | no, from $n=3$ |

The last row is the most general. A move that rearranges $n$ objects is called a **permutation**, and is written in cycles: $(1\,2\,3)$ sends $1$ to $2$, $2$ to $3$, $3$ to $1$. Numbering the vertices, every symmetry of a polygon becomes a permutation. For the triangle the permutations of the three vertices are $3!=6$ and the symmetries are $6$: $D_3$ and $S_3$ are the same group with two names.

::: approfondimento Évariste Galois and the origin of groups
The word "group", in this sense, is Évariste Galois's, who died at twenty after a duel in 1832. His question concerned equations. For the second degree there is a formula with the square root; in the sixteenth century formulas were found for the third and the fourth; for the fifth none, despite centuries of attempts. Niels Abel had proved that a general formula is impossible. Galois explained why. He associated to every equation the group of the permutations of its solutions that respect all the relations between them, and showed that the formula with radicals exists when that group can be taken apart into commutative pieces. That of the five solutions of a generic equation resists. A question of algebra found its answer by studying symmetries, and since then the method has passed to geometry, to particle physics, to crystallography, where groups classify the ways in which atoms can repeat in space: $230$ in all.
:::

## The proofs {#dimostrazione}

**The symmetries of a polygon are $2n$.** A symmetry is decided by where it sends vertex $A$, $n$ possibilities, and by which of the two neighbours of that position becomes the place of $B$, $2$ possibilities: then everything is forced. At most $2n$. The $2n$ moves $r^k$ and $sr^k$ are all different, because the first preserve the direction in which the vertices are read and the second reverse it. $\square$

**Identity and inverse are unique.** If $e$ and $e'$ are identities, $e=e\cdot e'=e'$. If $b$ and $c$ are inverses of $a$, $b=b(ac)=(ba)c=c$. Associativity was needed in the middle step. $\square$

## Worked examples {#esempi}

::: esempio Symbolic computation in the dihedral group
In the square, simplify $r\,s\,r^2\,s\,r$.

**Move the $s$ to the left.** $r^2s=sr^{-2}$, hence $s\,r^2\,s=s\,s\,r^{-2}=r^{-2}$.

**Collect.** $r\cdot r^{-2}\cdot r=r^0=1$.

**What it means.** Six moves that, done in a row, leave the square as it was. The laboratory confirms it: turn, flip, turn, turn, flip, turn.
:::

::: esempio Table of the Klein group
The moves are $1$, $a$ (half turn in place), $b$ (flip lengthways), $c$ (flip crossways).

**The squares.** $a^2=b^2=c^2=1$: repeating any move only goes back and forth.

**The products.** $ab=c$, $bc=a$, $ca=b$: two different moves give the third.

**The remedy.** No single move is enough. Alternating $a$ and $b$ all are visited: $1,a,c,b,1$. In autumn and spring one move, in winter and summer the other.
:::

::: esempio Symmetric group on three objects
Three glasses in a row. Move $x$ swaps the first two, move $y$ the last two. Which orders can be reached?

**Try the combinations.** $1,x,y,xy,yx,xyx$: six, and $xyx=yxy$.

**All of them.** $3!=6$: two swaps between neighbours are enough to generate every order.

**Where it is used.** Sorting a list by swapping only neighbours is possible for this reason, with any number of elements.
:::

The program represents the moves as permutations and generates the group starting from a few.

```python Generating a group
def after(p, q):
    """First q, then p."""
    return tuple(p[x] for x in q)

def group(*moves):
    one = tuple(range(len(moves[0])))
    G, new = {one}, [one]
    while new:
        new = [after(m, g) for g in new for m in moves if after(m, g) not in G]
        G |= set(new)
    return G

r, s = (1, 2, 3, 0), (0, 3, 2, 1)
a, b = (2, 3, 0, 1), (1, 0, 3, 2)
print("square", len(group(r, s)), "tyres", len(group(r)), "mattress", len(group(a, b)))
print("rs, sr:", after(r, s), after(s, r))
print("r s r r s r:", after(r, after(s, after(r, after(r, after(s, r))))))
print("three glasses", len(group((1, 0, 2), (0, 2, 1))))
>>> uscita
square 8 tyres 4 mattress 4
rs, sr: (1, 0, 3, 2) (3, 2, 1, 0)
r s r r s r: (0, 1, 2, 3)
three glasses 6
```

A permutation is the list of the arrival places: `r` sends vertex $0$ to place $1$, and so on.

## Common mistakes {#errori}

::: errore Composition read from left to right
In $s\,r$ the first move made is $r$. Some books use the opposite convention: before comparing two tables check which one is in use.
:::

::: errore Commutativity assumed
$(ab)^2=a\,b\,a\,b$, and becomes $a^2b^2$ only if $a$ and $b$ commute. In the same way $(ab)^{-1}=b^{-1}a^{-1}$: whoever has put on socks and shoes takes off the shoes first.
:::

::: errore Positions confused with operations
Tyres and mattress have four positions each. The structure lies in the table: in the first there is a move that visits them all, in the second it is missing.
:::

## Exercises {#esercizi}

::: esercizio Computations in the dihedral group $D_3$ [base]
In the group $D_3$ calculate $r^2\cdot r^2$, $s\cdot sr$, $r\cdot s\cdot r$, and the inverse of $sr$.
>>> soluzione
**The first two.** $r^4=r$. $s\cdot s\cdot r=r$.
---
**The third.** $rs=sr^{-1}$, hence $rsr=s$.
---
**The inverse.** $sr\cdot sr=s\,(rs)\,r=s\,s\,r^{-1}r=1$: $sr$ is its own inverse. It is a flip, about another axis.
:::

::: esercizio Verification of the group axioms [base]
Say whether these are groups: the integers with addition; the integers with multiplication; the even numbers with addition; the odd numbers with addition; $\{1,-1\}$ with multiplication.
>>> soluzione
**Yes.** Integers with addition, identity $0$, inverse $-a$. Even numbers with addition. $\{1,-1\}$.
---
**No.** Integers with multiplication: $2$ has no inverse. Odd numbers with addition: $1+1=2$ is outside, and zero is missing.
:::

::: esercizio Symmetries of the letters [medio]
Find the group of symmetries, turns and flips, of the capital letters A, H, S, F, X, drawn regularly. Which have the same structure as the mattress?
>>> soluzione
**F.** Only the null move.
---
**A and S.** Two moves: A has the flip about the vertical axis, S the half turn.
---
**H.** Four: half turn and two flips. It is the mattress group, called Klein's.
---
**X.** With perpendicular and equal arms it has all eight symmetries of the square; with narrower arms, four like H.
:::

::: esercizio Order of a permutation [medio]
A machine rearranges $6$ cards always in the same way: the card in place $1$ goes to $2$, the one in $2$ goes to $1$, $3$ goes to $4$, $4$ to $5$, $5$ to $3$, $6$ stays. After how many applications does the deck return to how it was?
>>> soluzione
**The cycles.** $(1\,2)(3\,4\,5)$, plus a fixed point.
---
**The return.** The first returns every $2$, the second every $3$: together every $6$, the least common multiple.
---
**An observation.** With $8$ cards the maximum is $15$, from cycles of length $3$ and $5$.
:::

::: esercizio Groups with elements of order two [avanzato]
Prove that if in a group $a^2=1$ for every element, the group is commutative. Then show that a finite group of this type has a number of elements that is a power of $2$.
>>> soluzione
**The first part.** $1=(ab)^2=abab$. Multiply on the left by $a$ and on the right by $b$: $ab=a(abab)b=(a^2)\,ba\,(b^2)=ba$. $\square$
---
**Growing by doubling.** Let $H$ be a group contained in $G$, and $x$ outside $H$. The set $H\cup xH$ is still a group, because the elements commute and $x^2=1$.
---
**The count.** $H$ and $xH$ are disjoint and equally numerous: the number doubles. Starting from $\{1\}$ we reach $G$ by doublings. $\square$
:::

## Did you get it? {#domande}

::: domanda Missing property of a structure
The positive fractions less than or equal to $1$, with multiplication, satisfy almost all the requirements of a group. Which one fails?
( ) The result stays in the set. | The product of two numbers between $0$ and $1$ is still between $0$ and $1$.
( ) The identity element. | It is $1$, which belongs to the set.
(x) The inverse. | The inverse of $\tfrac12$ is $2$, outside the set.
:::

::: domanda Rows of a group table
In a group with four elements every row of the table contains each element once. Why?
(x) The equation $ax=b$ has one solution and only one. | $x=a^{-1}b$.
( ) Because the group is commutative. | It holds also in groups where the order matters.
( ) It is a coincidence of small groups. | It holds for every group.
:::

::: domanda Inverse of a composition
First $a$ is applied, then $b$, then $c$. Which sequence returns to the start?
( ) First $a^{-1}$, then $b^{-1}$, then $c^{-1}$. | It works only if the moves commute.
(x) First $c^{-1}$, then $b^{-1}$, then $a^{-1}$. | The last move made is undone first.
( ) Repeat $a$, $b$, $c$. | It would work if the whole sequence were its own inverse.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- A group: combine, stand still, undo, without worrying about brackets.
- The order may matter: in the square $rs=sr^{-1}$.
- Same number of elements, different structures: tyres and mattress.
- To undo a sequence start from the last move: $(ab)^{-1}=b^{-1}a^{-1}$.
:::

**Before this lesson**: [Arithmetic of residue classes](unit:aritmetica-modulare-1).

**After this lesson**: [Groups, rings, fields](unit:gruppi-anelli-e-campi-finiti-2).

**Further reading**: M. Livio, *The Equation That Couldn't Be Solved*; N. Carter, *Visual Group Theory*.

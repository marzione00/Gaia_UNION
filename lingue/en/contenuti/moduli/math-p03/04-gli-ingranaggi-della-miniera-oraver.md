---
id: m04
titolo: The gears of the Fodina Oraver
sottotitolo: An analogy for the arithmetic of remainders; the drums of a screen that advance together, the toothed wheels that meet every so often, the greatest common divisor that decides which gaps a tooth can touch, the Chinese remainder theorem and the points where the mechanical image stops working
tipo: analogia
livello: base
minuti: 35
luogo: sito:miniera
concetti: congruences and residue classes; Euclid's algorithm; Bézout's identity and linear Diophantine equations; Chinese remainder theorem
fonti: Matematica di base, course book, advanced topic P03 “Complessi, aritmetica e polinomi”, paragraphs “Numeri diversi che lasciano lo stesso resto”, “Il MCD attraverso una catena di resti”, “Risalire ai coefficienti di Bézout” and “Ricostruire un numero da due resti”; the machine of the mine is invented
---
## A screen with two drums {#tamburi}

In the Fodina Oraver four people work, extracting ore and rare earths for the colony {{colonia}}. The crushed ore is loaded into crates, and a rover takes the crates to the colony, less than a kilometre away. Before loading each crate passes through a screen, a machine that separates the fragments by size. The screen has two rotating drums, marked in sectors: the first has 3 sectors, the second 5. Every time a crate passes, both drums advance by one sector.

Gaudenzio Spadavecchia, the head of the mine, explains to Smeralda Ricciotti’s class that the regulations require an inspection every time both drums show sector 0 at the same moment. Dalila Giacomazzi wants to know after how many crates this happens, and whether sooner or later all the combinations of sectors appear.

## Positions as remainders {#resti}

Smeralda proposes numbering the crates from zero. After $t$ crates the first drum shows sector $t \bmod 3$, the remainder of the division of $t$ by 3, and the second shows sector $t \bmod 5$. The drum is the image of a class of remainders: two crates with numbers congruent modulo 3 leave the first drum in the same position, and the number of sectors acts as the modulus. The integers wind round the drum like thread on a bobbin.

Dalila fills in the table of the first fifteen crates. The pairs of sectors are all different: $(0,0)$, $(1,1)$, $(2,2)$, $(0,3)$, $(1,4)$, $(2,0)$, $(0,1)$ and so on, up to $(2,4)$ for crate 14. With crate 15 $(0,0)$ appears again, and from there the table repeats. The possible combinations are $3\cdot5=15$, and each appears exactly once in every round of fifteen crates. The inspection therefore falls every fifteen crates.

Gaudenzio adds a practical case. A crate was recorded with the drums in position $(2,3)$, but the number written on its tag is illegible; all that is known is that it was one of the first fifteen. Dalila goes through the table: the crate is number 8. It is the Chinese remainder theorem seen inside a machine. When the numbers of sectors are coprime, the pair of positions identifies the crate within each round.

Dalila proposes adding a third drum with 7 sectors, coprime with 3 and with 5. The combinations become $3\cdot5\cdot7=105$, and the machine returns to its initial position after 105 crates. Smeralda asks her which crate, among the first 105, shows sectors $(2,3,2)$. Dalila looks among the crates with remainder 2 when divided by 7, that is 2, 9, 16, 23 and so on, for the one that respects the other two remainders too, and at the fourth attempt she finds 23: $23=7\cdot3+2=4\cdot5+3=3\cdot7+2$. Smeralda reveals to her that it is the same riddle as in an ancient Chinese manual, with the same answer.

## Two toothed wheels {#ruote}

In the motor of the screen two toothed wheels mesh with each other: one has 12 teeth, the other 18. A tooth of the small wheel is marked with paint, and so is a gap of the large wheel. When does the marked tooth enter the marked gap again?

With every tooth that passes, the point of contact advances by one place on both wheels. The marked tooth returns to its point of contact every 12 steps, the marked gap every 18. They meet again after the smallest number that is a multiple of both, the least common multiple, 36: the small wheel has made three turns, the large one two.

Dalila notes a more curious fact. The marked tooth enters the gaps of the large wheel at positions 0, 12, 24, and 24 corresponds to gap 6, because $24-18=6$. Then it returns to 0. Out of the 18 gaps of the large wheel, the marked tooth touches only three: 0, 6 and 12. Smeralda connects the observation with the greatest common divisor. The positions touched are the multiples of 12 reduced modulo 18, that is the numbers of the form $12x+18y$, and by Bézout they are exactly the multiples of $\gcd(12,18)=6$. With wheels of 12 and 17 teeth, whose greatest common divisor is 1, the marked tooth would touch all 17 gaps before repeating itself. Gaudenzio confirms that whoever designs gears often chooses coprime numbers of teeth, so that every tooth meets all the gaps of the other wheel and the wear is spread out.

## Drums that avoid each other {#evitano}

Smeralda asks what would happen with drums of 4 and 6 sectors. Dalila writes the table: the pair $(0,0)$ returns after 12 crates, the least common multiple, and in one round only 12 of the 24 possible combinations appear. The pair $(0,1)$, for example, is always missing. The reason is parity: if $t$ leaves remainder 0 when divided by 4 it is even, and then divided by 6 it leaves an even remainder. The two drums share the factor 2 and record the same information twice, the parity of the crate. This is why the Chinese remainder theorem requires coprime moduli.

## Where the image gives way {#limiti}

The image of the drums represents addition well: advancing by one sector is adding 1, advancing by seven sectors is adding 7. It represents the product badly. Multiplying by 3 modulo 7 shuffles the positions of the drum into a new order, and no single click forwards produces it. Inverses and zero divisors, which decide when a congruence can be divided, remain invisible in the machine.

Then there is size. The moduli used to protect communications have hundreds of digits, and no drum would have enough sectors. Finally, the arithmetic of remainders is exact, while a real machine slips, wears out and loses its step: if the screen skipped a sector, Dalila’s table would give the wrong crate without any warning signal. Gaudenzio admits that it has already happened, and that this is why the tags of the crates also bear the written number.

## What remains {#bilancio}

A drum with $n$ sectors is an image of the classes modulo $n$: the positions are the remainders, and two congruent numbers leave the drum in the same position. Two drums that advance together find themselves in the initial position again after the least common multiple of their sectors, and show all the combinations only if the numbers of sectors are coprime: it is the Chinese remainder theorem. Two toothed wheels show the greatest common divisor as the distance between the gaps that a tooth manages to touch. The image helps with addition and with cycles, and should be abandoned when the product, inverses and very large moduli come into play.

## Check questions {#controllo}

::: esercizio Drums of 4 and 7 sectors [base]
After how many crates do two drums of 4 and 7 sectors both return to 0? Do all the combinations appear?
>>> soluzione
After $\text{LCM}(4,7)=28$ crates. Since 4 and 7 are coprime, all $4\cdot7=28$ combinations appear, one per crate.
:::

::: esercizio The marked tooth [base]
Two wheels have 15 and 25 teeth. How many gaps of the large wheel does a marked tooth of the small wheel touch?
>>> soluzione
The positions touched are the multiples of $\gcd(15,25)=5$ between 0 and 24: 0, 5, 10, 15 and 20, that is five gaps out of twenty-five.
:::

::: esercizio An impossible combination [medio]
With drums of 6 and 9 sectors, can the pair $(1,2)$ appear?
>>> soluzione
We need $t\equiv1 \pmod 6$ and $t\equiv2 \pmod 9$. The first gives $t\equiv1 \pmod 3$, the second $t\equiv2 \pmod 3$: the two conditions are incompatible, and the pair is always missing.
:::

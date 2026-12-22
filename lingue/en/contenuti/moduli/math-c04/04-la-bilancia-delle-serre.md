---
id: m04
titolo: The balance of the greenhouses
sottotitolo: [sottotitolo] A two-pan balance in the Domus vitreae Solora as a picture of the equation, to understand why adding or removing the same quantity preserves the solutions, why multiplying by zero erases the information and where the analogy stops working
tipo: analogia
livello: base
minuti: 25
luogo: sito:serre
concetti: equality, identity and equation; equivalent transformations; linear equations; solution set
fonti: [fonti] Matematica di base, course book, chapter “Equations and systems”, paragraphs “Equality, identity and solution set” and “Equivalent transformations”
c-fl: flux
---
## [tit] Romolo’s balance {#bilancia}

In the Domus vitreae Solora three growers produce food for {{colonia}}. The star gives the greenhouses an energy flux {{fl|2}} times the one the Earth receives from the Sun, and the filtering panels let only a part of it through; a year on the planet lasts 258 Earth days, and the greenhouses follow seasons of their own. Romolo Bevilacqua, the oldest of the growers, still weighs seeds with a two-pan balance, because it works without electricity and without electronic calibration.

Ortensia Balestrieri takes the class to the greenhouses for a lesson on equations, and asks Romolo to prepare an experiment. On one pan Romolo puts three identical bags of seeds, of unknown mass, and a 20 gram weight; on the other a 50 gram weight and one bag like the others. The balance is in equilibrium. Livia Righini writes the situation on the portable board: with $x$ for the mass of a bag in grams,
$$3x+20=x+50.$$

## [tit] The moves that keep the balance {#mosse}

Romolo removes one bag from each pan. The balance stays in equilibrium, because he has removed the same mass from both sides: now one pan holds two bags and 20 grams, the other 50 grams, and the equation has become $2x+20=50$. Then he removes 20 grams from each side, replacing the 50 gram weight with a 30 gram one: two bags are left against 30 grams, that is $2x=30$. Finally he halves the content of both pans, removing one bag and 15 grams, and one bag is left against 15 grams: $x=15$.

Every move has kept the equilibrium, and therefore the answer: the mass of the bag is the same at the beginning and at the end. This is exactly what equivalent transformations do. Adding or subtracting the same quantity on both sides corresponds to placing or removing the same mass on the two pans. Multiplying or dividing by the same positive number corresponds to doubling, tripling or halving the content of both pans. Livia checks by substituting: $3\cdot15+20=65$ and $15+50=65$. Romolo checks in his own way, by weighing one bag on its own: 15 grams.

The picture also explains why the rule of “taking to the other side and changing the sign” works. Removing a bag from both pans makes $x$ disappear on the right and subtracts it on the left; anyone who looks only at the result sees a term that has changed side and sign. The rule is a summary of the move, and those who use it without remembering the move risk applying it where the move is not allowed.

## [tit] An empty balance {#vuota}

Ortensia asks Romolo to make one last move: multiply the content of the two pans by zero, that is empty them both. The balance is still in equilibrium, of course; but now the equilibrium no longer says anything about the bags. Whatever their mass, two empty pans balance. In algebra, multiplying by zero turns every equation into the identity $0=0$, true for every value: the solution set widens to all numbers, and the information is lost.

The reverse move, dividing by zero, has an even stranger picture: it would mean rebuilding the content of the pans starting from empty pans, an operation without a unique result. This is why dividing by an expression that may be zero loses solutions. Ortensia recalls the example of the previous lesson, $x^2=3x$: dividing by $x$ is legitimate only if $x$ is different from zero, and precisely $x=0$ is one of the solutions.

## [tit] Where the balance does not reach {#limiti}

Livia asks how to represent the equation $x+8=3$ on the balance. The solution is $x=-5$, and no bag has a negative mass. Romolo suggests a trick: a balloon that pulls the pan upwards, like a negative mass. The picture works, but it is already an extension of the analogy, and shows its first limit: the balance speaks of positive quantities, while equations work with all the real numbers.

The second limit concerns the operations without a physical equivalent. Squaring both sides corresponds to no move on the pans, and indeed it is the transformation that can add solutions. Multiplying by a negative number, too, which makes no sense on the balance, is legitimate in equations; it becomes delicate in inequalities, where the tilted balance is a natural picture and multiplying by a negative number reverses the direction of the tilt.

The third limit is subtler. The balance shows one unknown at a time, with identical bags. A system needs two kinds of bags and at least two different weighings, and the picture becomes a series of experiments that have to be combined. Romolo really does this, when he has to estimate the mass of two kinds of seeds with two mixed weighings; but for explaining Cramer’s rule the balance is no longer of help.

## [tit] Two kinds of seeds {#due}

Before the class leaves, Romolo shows how he uses the balance for two unknowns. He has two kinds of bags, of beans and of lentils, and wants to know their masses with only two weighings. In the first he puts two bags of beans and one of lentils against 50 grams; in the second one bag of beans and two of lentils against 40 grams. Livia writes $2f+l=50$ and $f+2l=40$. Adding the two weighings, three bags of each kind weigh 90 grams, so one bag of each kind weighs 30; removing this pair from the first weighing leaves one bag of beans of 20 grams, and the lentils weigh 10. Combined weighings correspond to the elimination in a system, and the balance, with a little ingenuity, still keeps up with the reasoning.

## What remains {#bilancio}

The two-pan balance makes visible what it means to transform an equation: changing the content of the pans without breaking the equilibrium, until the unknown is left alone. The legitimate moves are those that have an equivalent on the balance and that can be undone: removing what has been added, halving what has been doubled. Emptying the pans keeps the equilibrium and destroys the information, like multiplying by zero. Where the balance has no moves, for negative numbers or for squares, algebra goes on by itself, with its own rules and with the check by substitution.

## Check questions {#controllo}

::: esercizio [blocco] Three moves [base]
On one pan there are four equal bags and 10 grams, on the other one bag and 46 grams, in equilibrium. Describe the moves on the balance and write the corresponding equations down to the mass of one bag.
>>> soluzione
The initial equation is $4x+10=x+46$. Removing one bag from each side we have $3x+10=46$; removing 10 grams from each side, $3x=36$; taking a third of the content of each pan, $x=12$. Check: $48+10=58$ and $12+46=58$.
:::

::: esercizio [blocco] The empty balance [base]
Why is multiplying both sides of an equation by zero a transformation that is legitimate in calculation and useless in solving?
>>> soluzione
The result, $0=0$, is a true equality, so the calculation is correct. The equation obtained, however, is true for every value of the unknown: it has a solution set different from the starting one, and the transformation is not equivalent. On the balance it corresponds to emptying the pans, which stay in equilibrium without saying anything any more.
:::

::: esercizio [blocco] Beyond the balance [base]
The equation $x+12=7$ has solution $x=-5$. Why does the two-pan balance struggle to represent it? Which other transformation of equations has no equivalent on the balance?
>>> soluzione
The solution is negative, and on the balance masses are positive; we would need an object that pushes the pan upwards. Squaring both sides also corresponds to no move on the pans, and it is precisely the transformation that can add extraneous solutions.
:::

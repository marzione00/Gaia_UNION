---
id: m04
titolo: Pebbles in the holes
sottotitolo: Analogy told beside the marker of the first well, where a stone board with holes and a handful of pebbles become a model of solids, for counting microstates, understanding why heat passes from hot to cold and glimpsing the Boltzmann factor, together with the points at which the game ceases to resemble physics
tipo: analogia
livello: base
minuti: 25
luogo: minore:cippo
concetti: microstates and multiplicity; Boltzmann factor; heat and temperature; Einstein model
fonti: Book of the galaxy, chapter “Heat and heat capacity”, paragraph “Oscillators, microstates and the thermal properties of solids”
---
## The board on the marker {#cippo}

Beside the first well dug by the founders of {{colonia}} there is a basalt marker, and on its base somebody has carved a game board: two rows of three holes, which the children of the colony fill with pebbles. Lukas Steiner stops there with Itzel Ramírez during a break, and Itzel suggests using the board to understand something that in books seems abstract: what microstates are, and why heat always goes from hot to cold.

## The rules of the game {#regole}

Every hole represents an oscillator, one of the atoms of a solid vibrating around its position. Every pebble represents a quantum of energy: according to quantum mechanics an oscillator can have only a whole number of quanta, all equal. The pebbles are indistinguishable; what counts is only how many of them there are in each hole.

Itzel puts three pebbles into the three holes of the first row. The macrostate, that is what would be measured from outside, is “three quanta in three oscillators”, a certain total energy. The microstates are the different ways of producing it: three pebbles in a single hole, or two in one and one in another, or one per hole. Counting them all, Lukas finds ten of them: three ways with all the pebbles in the same hole, six with two in one hole and one in another, one with a pebble in each hole. The number of microstates of a macrostate is called its multiplicity.

## Two rows in contact {#contatto}

Now Itzel uses both rows. The first represents a small solid A, the second a solid B, each of three oscillators, in contact with each other. In all there are six pebbles, and the two solids can exchange them: it is the exchange of heat. If A has $q_A$ pebbles, B has $6 - q_A$ of them, and the number of microstates of the whole is the product of the multiplicities of the two rows.

Lukas counts patiently. If all six pebbles are in B, the microstates are 28. With one pebble in A and five in B, 63. With two and four, 90. With three and three, 100. Then the table repeats itself backwards: 90, 63, 28. In all, 462 microstates.

Itzel adds the fundamental hypothesis: if the pebbles move at random among the holes, as energy moves among atoms in collisions and in vibrations, every microstate of the whole is equally probable. Then the most probable division is the one with three pebbles on each side, which has 100 microstates out of 462, more than one in five. The two divisions with all the pebbles on one side, in A or in B, have just 28 each.

## Hot and cold {#caldo}

Lukas puts six pebbles in A and none in B, and asks Itzel to shake the board, moving one pebble at random at a time. After a few moves, the pebbles have spread over the two rows, and fluctuate around three on each side. Bringing them all back to A by chance is possible, but rare.

It is the statistical description of the passage of heat. A “hot” solid has many quanta per oscillator, a “cold” one few. When the two touch, energy moves at random among the atoms, and the whole almost always ends up in the macrostates with more microstates, those in which the energy per oscillator is about the same on both sides. Heat passes from hot to cold because there are many more ways of having the energy divided than concentrated.

With six pebbles equilibrium is only the most probable division, and the fluctuations are large. In a real solid, with billions of billions of atoms and of quanta, the peak of the multiplicity becomes so narrow that divisions far from equilibrium are never observed. The second row of three holes becomes a mountain of basalt, and the game becomes a law.

## Larger boards {#grandi}

Lukas wants to see the peak get narrower, and in the evening he does the calculations on the school’s computer with larger and larger imaginary boards, keeping one pebble per hole on average. With two rows of three holes and six pebbles, the probability that all the pebbles end up in row A is about 6 per cent, and the divisions that depart from the halfway point by at most ten per cent of the pebbles collect about 22 per cent of the microstates.

With two rows of ten holes and twenty pebbles, the probability that all the pebbles are in A drops to a little more than one in ten thousand, and the divisions close to equilibrium rise to 57 per cent. With two rows of a hundred holes and two hundred pebbles, the probability of finding them all in A is about $3 \times 10^{-38}$, and the divisions close to equilibrium collect 96 per cent of the microstates.

A grain of sand contains about $10^{19}$ atoms. For a grain, the probability of seeing heat spontaneously concentrate in one half of it is so small that waiting for many times the age of the universe would not be enough to observe it once.

## The pebbles that stay on the ground {#boltzmann}

Itzel suggests one last observation. If the second row becomes very long, with hundreds of holes and hundreds of pebbles, and we look at a single hole of the first row, we can ask how often that hole contains zero, one, two or three pebbles. The answer is that empty holes are the most frequent, and that every additional pebble makes the situation less probable by the same factor. The probability falls exponentially with the energy of the hole.

It is the form of the [Boltzmann factor](unit:physics-19#s-6-5): in a system in equilibrium with large surroundings at temperature $T$, the probability that an oscillator has an energy $E$ is proportional to $e^{-E/(k_BT)}$. The hotter the surroundings, the more slowly the probability falls, and the more often full holes are found.

## Where the game stops {#limiti}

The game resembles physics in many respects, and Itzel indicates three in which it departs from it.

The first concerns chance. In the game the pebbles are moved by a hand, which chooses the hole; in the solid energy passes from one atom to another because of the forces between neighbouring atoms, and the hypothesis that all microstates are equally probable is a physical hypothesis, which works because the motion of the atoms is highly disordered.

The second concerns distance. On the board a pebble can jump from any hole to any other; in a solid energy passes only between neighbouring atoms, and to get far it has to cross all those in between. Counting the microstates says where we arrive, and is silent about the time needed: that is decided by thermal conduction.

The third concerns the pebbles themselves. On the board all the pebbles are equal; in a real solid the ways of vibrating have different frequencies, and so quanta of different size. The model with quanta all equal is Einstein’s, and works well at temperatures that are not too low; for extreme cold Debye’s more refined model is needed.

## Summary {#riassunto}

In a solid modelled as a collection of oscillators, energy arrives in equal quanta, like pebbles in the holes. A macrostate is the total energy; the microstates are the ways of distributing it, and their number is the multiplicity. Two solids in contact exchange quanta at random, and almost always end up in the division with most microstates, the one with the same energy per oscillator: this is why heat goes from hot to cold. In a real solid, with enormous numbers, the most probable division becomes certain. An oscillator in equilibrium with large surroundings has a probability of having energy $E$ proportional to the Boltzmann factor, $e^{-E/(k_BT)}$.

## Check questions {#controllo}

::: esercizio Two pebbles in three holes [base]
In how many ways can two indistinguishable pebbles be put into three holes?
>>> soluzione
Six: three ways with the two pebbles in the same hole and three ways with two different holes occupied by one pebble each.
:::

::: esercizio The most probable division [base]
With Lukas’s numbers, what is the probability that the six pebbles are all in row A?
>>> soluzione
The division with six pebbles in A and zero in B has 28 microstates out of 462: about 6 per cent.
:::

::: esercizio The impossible return [medio]
Why in a real solid is heat never seen to return spontaneously from the cold body to the hot one, while on the board the pebbles sometimes concentrate again?
>>> soluzione
With enormous numbers of atoms and of quanta, the number of microstates of the divisions close to equilibrium exceeds that of the distant divisions by astronomical factors. A spontaneous return is possible in principle, but so improbable that it is never observed.
:::

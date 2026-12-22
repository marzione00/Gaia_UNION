---
id: m04
titolo: Enclosures in the greenhouses
sottotitolo: Guided analogy among the benches of a greenhouse of the colony, where the plants are grouped in overlapping enclosures, to see sets, intersections, unions and implications as regions of a drawing and to understand at which points the image of the enclosure stops working
tipo: analogia
livello: base
minuti: 25
luogo: sito:serre
concetti: sets and intervals; union, intersection and difference; necessary and sufficient conditions
fonti: Matematica di base, course book, chapter “Language and mathematical reasoning”, paragraphs “Sets and intervals” and “A conclusion must follow from the hypotheses”; J. Venn, On the Diagrammatic and Mechanical Representation of Propositions and Reasonings, Philosophical Magazine 10, 1880
---
## The benches of the Domus vitreae Verri {#bancali}

In the Domus vitreae Verri four growers produce part of the food of {{colonia}}. The star, of type K, gives at this distance about half the energy that the Earth receives from the Sun, and rows of red and blue lamps make up for the missing light. Cristoforo Zanardi, the oldest of the growers, organises the benches with coloured cords stretched between stakes: a red cord marks off the plants that need extra light, a blue cord those that receive water enriched with salts. The two enclosures overlap in a corner of the greenhouse.

Matilde Ferrabosco takes the class there for a lesson on sets, and Cristoforo gladly lends himself to it. “The red enclosure is a set”, says Matilde, “and every plant inside the cord is an element of it”. For an hour the greenhouse becomes a diagram.

## Where the image works {#funziona}

A set is a well-defined collection of objects: for every object it must be possible to say whether or not it belongs to the set. The enclosure makes it visible, because a plant is inside the cord or outside. Let us call $L$ the set of the plants with extra light and $S$ that of the plants with salty water.

The corner where the cords overlap contains the plants that have both treatments: it is the intersection $L\cap S$. All the plants enclosed by at least one cord form the union $L\cup S$. The plants inside the red cord and outside the blue one form the difference $L\setminus S$. The plants of the greenhouse outside both cords form the complement of the union with respect to the set of all the plants of the greenhouse, which in this context acts as the universe.

The drawing makes evident some properties that would otherwise require reasoning. The plants outside the union are exactly those outside the red and outside the blue; those outside the intersection are those outside the red or outside the blue. They are De Morgan’s two laws for sets:
$$\overline{L\cup S}=\overline{L}\cap\overline{S},\qquad \overline{L\cap S}=\overline{L}\cup\overline{S}.$$
Dario Pescarolo checks them by counting: in the greenhouse there are 120 plants, 45 in the red enclosure, 38 in the blue, 12 in the common corner. In the union there are $45+38-12=71$, because the 12 common plants would otherwise be counted twice, and outside both enclosures there remain $120-71=49$.

This type of drawing, with closed overlapping regions, bears the name of the English logician John Venn, who proposed it in an article of 1880, although similar drawings had been used earlier by Leonhard Euler.

## Enclosures inside enclosures {#inclusione}

Cristoforo has stretched a third cord, green, around the one-month-old seedlings: they all receive extra light, and the green cord lies entirely inside the red one. Matilde uses this enclosure to translate implication into an image. “If a plant is in the green enclosure, then it is in the red enclosure”: the inclusion $V\subseteq L$ is the set form of the implication “being a one-month-old seedling implies receiving extra light”.

The drawing shows at once which conclusions are allowed. A plant in the green is certainly in the red: the condition “being in the green” is sufficient for “being in the red”. A plant outside the red is certainly outside the green: it is the contrapositive. A plant in the red, instead, may be outside the green, because the red is larger: being in the red is necessary for being in the green, and not sufficient. Two enclosures with the same border would represent two equal sets, and then each condition would be necessary and sufficient for the other.

## Three enclosures and eight zones {#tre}

Cristoforo adds another cord, yellow, for the plants treated with an experimental fertiliser. Now the enclosures considered are three, and the greenhouse is divided into eight zones: the plants may be inside or outside each enclosure, and $2\cdot2\cdot2=8$. Every zone corresponds to a row of a truth table with three propositions, and the diagram with three overlapping circles is drawn precisely so as to show them all, including the central one, where the three enclosures overlap, and the outer one.

Counting the plants in the union of the three enclosures requires a more elaborate correction. Adding the plants of the three enclosures, those that lie in two enclosures are counted twice, and those that lie in all three are counted three times. We then subtract the three pairwise intersections, and in this way the plants of the central zone are subtracted three times, and must be added again once:
$$|L\cup S\cup G|=|L|+|S|+|G|-|L\cap S|-|L\cap G|-|S\cap G|+|L\cap S\cap G|.$$
It is the principle of inclusion and exclusion, and it generalises to any number of sets, alternating additions and subtractions. The chapter on combinatorics uses it to count configurations that satisfy several conditions together.

## Where the image stops working {#limiti}

The analogy has weak points, and Matilde asks the class to find them.

The first concerns the border. A cord has a thickness, and a plant resting right on the cord starts an argument. In mathematics the border of an interval is a precise number, and the convention decides: $[2,5]$ contains its ends, $(2,5)$ excludes them. No real cord distinguishes between a closed enclosure and an open one, while the number line does so with a full or an empty dot.

The second concerns the number of the elements. A greenhouse contains a finite number of plants, which can be counted. An interval of real numbers contains infinitely many of them, and between any two elements there are always others. Dario’s count, with the 12 common plants subtracted once, works for finite sets; for intervals we compare lengths, and the length of a single point is zero.

The third concerns the empty set. An enclosure that contains no plants is only a cord stretched on the ground, and someone might say that it does not exist. In mathematics the empty set $\varnothing$ is a set in its own right, and it is useful: the intersection of two disjoint sets is empty, and an equation without solutions has $\varnothing$ as its solution set.

The fourth concerns the elements themselves. A plant occupies only one greenhouse at a time, while a number belongs at the same time to a great many sets: 6 is even, is a multiple of 3, is a natural number, is a real number. Mathematical sets are descriptions of properties, more than physical places that exclude one another.

## What remains {#bilancio}

The image of the enclosure helps to remember the fundamental operations: the intersection as the common zone, the union as the overall territory, the difference as the reserved part, inclusion as an enclosure inside another enclosure, that is, as implication. It stops working on the borders, which in mathematics are decided by a precise convention; on infinite sets, where we measure instead of counting; on the empty set, which is a legitimate object; on multiple belonging, which for numbers is the rule. Cristoforo, at the end of the lesson, takes away the green cord: the seedlings have grown, and their set has become empty.

## Check questions {#controllo}

::: esercizio Counting with enclosures [base]
In a greenhouse of 90 plants, 34 receive extra light, 29 salty water, and 41 receive neither of the two treatments. How many plants receive both treatments?
>>> soluzione
The plants in the union are $90-41=49$. From $34+29-x=49$ we obtain $x=14$. Those who add $34+29=63$ and conclude that the common plants are $63-49=14$ do the same calculation in another order; those who forget to subtract the plants outside the enclosures obtain a negative value, the sign of an error.
:::

::: esercizio Enclosures and implications [base]
The green enclosure lies inside the red one. A plant is outside the green: what can we say about its belonging to the red?
>>> soluzione
Nothing certain: it may be in the red, in the part that does not contain the green, or outside both. Concluding that it is outside the red means using the inverse of the implication, which is not equivalent to the implication itself.
:::

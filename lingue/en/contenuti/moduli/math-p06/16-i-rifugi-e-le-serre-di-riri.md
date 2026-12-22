---
id: m16
titolo: The shelters and the Riri greenhouses
sottotitolo: Society and geometry around the choice of a shelter for every quarter during dust storms, with the abandoned Riri greenhouses turned into a third shelter; the Voronoi cells of the three shelters, the borders, the capacity, a gorge that lengthens the paths, the weights that shift the borders and the rule discussed in assembly
tipo: societa
livello: base
minuti: 35
luogo: sito:serre-abbandonate
concetti: Voronoi cells; Euler line; conics and quadratic forms
fonti: Matematica di base, course book, advanced topic P06 “Geometrie, trasformazioni e simmetrie”, paragraphs “La distanza disegna territori: le celle di Voronoi” and “Tre centri allineati: la retta di Eulero”; the shelters, the quarters and the assembly of the colony are invented
---
## Empty greenhouses and storms {#serre}

The Riri greenhouses were abandoned ten years ago, after a parasitic fungus had destroyed three crops in a row. With a star that gives less than half of the energy received by the Earth, the crops lived under lamps, and the electricity consumed was worth more than what the greenhouses produced. The large halls of the greenhouses, however, have thick walls and airtight doors, and the colony {{colonia}} has decided to turn them into a shelter for the dust storms, which in summer darken the sky for days. With the two shelters that already exist, in the central hall and in the workshops, the shelters become three.

The assembly of the colony has to establish which shelter each quarter goes to when the alarm sounds. Ubaldo Tramontin proposes a simple rule, and Domitilla Ciampolini takes the class to attend the discussion, because the rule is geometry and the objections are politics.

## The nearest shelter {#celle}

In Ubaldo’s coordinates, in kilometres, the shelter of the central hall is at $A=(0;0)$, that of the workshops at $B=(2;0)$, that of the Riri greenhouses at $C=(0;1.5)$. The rule proposed assigns every point to the nearest shelter as the crow flies. The border between two shelters is the perpendicular bisector of the segment that joins them: between $A$ and $B$ the line $x=1$, between $A$ and $C$ the line $y=0.75$, between $B$ and $C$ the line $4x-3y=1.75$, which is obtained by equating the squares of the distances. The three lines meet at the point $(1;0.75)$, equidistant from the three shelters, which is the circumcentre of the triangle $ABC$; since the triangle has a right angle at $A$, the circumcentre is the midpoint of the hypotenuse $BC$. The three regions are the Voronoi cells of the shelters.

Gisella Frassinelli works out where the six quarters of the colony go, represented by their centres, with the number of inhabitants of each.

| quarter | position (km) | inhabitants | nearest shelter |
|---|---|---|---|
| well blocks | $(0.3;0.2)$ | 120 | $A$ |
| market blocks | $(0.8;0.5)$ | 90 | $A$ |
| furnace blocks | $(1.4;0.3)$ | 110 | $B$ |
| workshops | $(2.3;0.4)$ | 60 | $B$ |
| new greenhouses | $(0.2;1.1)$ | 80 | $C$ |
| aerials | $(0.9;1.3)$ | 70 | $C$ |

The shelters take in respectively 210, 170 and 150 people. The capacities are 300 for the central hall, 200 for the workshops and 150 for the Riri greenhouses: everything seems to work, with the greenhouses full to the last place.

## The furnace gorge {#gola}

An inhabitant of the furnace blocks takes the floor. Between that quarter and the workshops runs a gorge that can be crossed only by a bridge, further north; on foot, with a pressure suit and dust in the eyes, the workshops are 1.4 kilometres away along a steep path, while the central hall is 1.43 away in a straight line, over flat ground. As the crow flies the workshops are at 0.67 kilometres, and Ubaldo’s rule assigns them. For the people of the quarter the nearest shelter is another.

Domitilla points out that geometry has answered precisely the question it was asked, that of distance as the crow flies. If the distance that counts is walking time, the cells change, and their borders stop being lines. Ubaldo recalculates with the walking times along the paths, and the furnace blocks pass to the central hall. But another problem arises: the central hall would have to take in $210+110=320$ people, twenty more than its capacity.

## Weights that shift the borders {#pesi}

Ubaldo proposes correcting the rule by assigning to every shelter a weight, which makes it more or less attractive. One possibility is to compare, instead of the distances, the distances reduced by a constant that is different for every shelter. Domitilla shows that then the borders become branches of hyperbolas, because the points for which the difference of the distances from two centres is constant form a hyperbola with the two centres as foci. Another possibility is to compare the squares of the distances reduced by a weight: the terms of second degree still cancel, and the borders remain lines, shifted parallel to the bisector. Between $A$ and $C$, with weights $w_A$ and $w_C$, the border becomes
$$y=0.75+\frac{w_A-w_C}{3}.$$
If the weight of the central hall is lowered with respect to the others, its territory shrinks, and the quarters at the margin pass to the neighbouring shelters.

Gisella observes that with weights any sum can be made to come out right, and asks who chooses the weights. It is the question that divides the assembly. The inhabitants of the market blocks fear being moved towards the Riri greenhouses, further away, to make room for those of the furnace. Others recall that some elderly people cannot walk for more than a few hundred metres, and that for them the rule of the nearest shelter is the only acceptable one. A technician proposes enlarging the central hall by thirty places, eliminating the problem instead of moving it.

## A rule that everyone can check {#assemblea}

In the end the assembly decides three things. The basic rule remains that of the nearest shelter, measured by walking time along the paths, because everyone can verify it with a map. The central hall is enlarged by thirty places, to avoid weights that nobody would feel to be fair. And the map of the cells, with the borders and the calculations, is hung in the central hall, so that anyone can check where they have to go and why. For the points that fall exactly on a border, the assembly chooses the rule that is easiest to remember: one goes to the larger shelter. Every year, at the beginning of the storm season, the map will be updated with the new blocks and with the paths opened or closed by landslides.

Domitilla comments with the class. Geometry has made the choices explicit: the type of distance, the treatment of ties on the borders, the use of weights. None of these choices is dictated by mathematics, and each has consequences for particular people. A rule expressed with cells and borders has a democratic merit: it can be discussed, criticised and verified, unlike a list of assignments decided without explanations.

## What remains {#bilancio}

Voronoi cells assign every point to the nearest centre, with straight borders and vertices at circumcentres, when the distance is the one as the crow flies. Changing distance or capacities changes the borders; weights shift them, leaving them straight if the squares of the distances are compared, bending them into hyperbolas if the distances are compared. What to count as distance and who decides the weights are choices of the community, which geometry makes visible.

## Check questions {#controllo}

::: esercizio A quarter on the border [base]
A new quarter will arise at $(1;0.2)$. Which shelter does the rule as the crow flies assign to it?
>>> soluzione
It is 1.02 kilometres from $A$ and from $B$, about: the squares of the distances are $1+0.04$ for both. It lies on the border between $A$ and $B$, and a rule for ties is needed; from $C$ it is $\sqrt{1+1.69}\approx1.64$ kilometres away.
:::

::: esercizio The border with weights [base]
With $w_A=0$ and $w_C=0.3$, where does the border between the central hall and the Riri greenhouses move to?
>>> soluzione
$y=0.75+(0-0.3)/3=0.65$: the border comes down by a hundred metres, and the territory of the greenhouses grows.
:::

::: esercizio The circumcentre of the shelters [medio]
Check that the point $(1;0.75)$ is equidistant from $A$, $B$ and $C$, and work out the centroid and the orthocentre of the triangle of the shelters. Do they lie on the Euler line?
>>> soluzione
The squared distances are $1+0.5625=1.5625$ for all three shelters, so the distance is 1.25 kilometres. The centroid is $(2/3;0.5)$ and the orthocentre, in a right-angled triangle, is the vertex of the right angle, $A$. The vector from $O$ to $G$ is $(-1/3;-0.25)$ and the one from $G$ to $H$ is $(-2/3;-0.5)$, twice as much: the three points are aligned.
:::

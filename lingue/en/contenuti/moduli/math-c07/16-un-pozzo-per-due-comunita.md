---
id: m16
titolo: A well for two communities
sottotitolo: [sottotitolo] The colony and the village want a shared well near the Scalae Ulcor; the perpendicular bisector of a segment describes the points at the same distance from the two communities, a circle bounds the aquifer, and the final choice between two separate branches and a single connection to the existing pipeline is up to the people
tipo: societa
livello: base
minuti: 30
luogo: raro:travertino
concetti: perpendicular bisector of a segment; geometric locus; distance between two points; distance of a point from a line; position of a line relative to a circle
fonti: [fonti] Matematica di base, course book, chapter “Geometria analitica”, paragraphs “Coordinate, distanze e punti medi”, “Equazioni di luoghi e appartenenza”, “Distanza di un punto da una retta” and “Circonferenze: distanza costante”; the coordinates and the distances are invented
---
## [tit] The terraces and the aquifer {#terrazze}

The Scalae Ulcor are eight travertine pools arranged in steps along a slope. They are fed by underground water rich in carbon dioxide, which dissolves the limestone along its way; when the water comes out into the open the gas is released and the calcium carbonate is deposited, faster on the edges of the pools. Under the terraces there is therefore an aquifer, and in the dry season the colony {{colonia}} and the {{villaggio}} have decided to dig a well together to draw on it.

Noralu, who for the village is already following the works on the water pipeline, and Ercole Canossa, for the colony, enter the data on the map used for the pipeline, with the coordinates in metres. The colony’s pumping station is at $P(100,50)$, the village cistern at $C(700,850)$, and the existing pipeline follows the segment $PC$, on the line $4x-3y-250=0$. The main spring of the terraces is at $S(800,300)$.

## [tit] The conditions of the well {#condizioni}

Saverio Lambertini, who knows the geology of the area, sets two conditions. The aquifer can be reached at a reasonable depth within 200 metres of the spring: the well must lie inside the circle with centre $S$ and radius 200. To protect the terraces, which grow only if the water goes on flowing out, the well must stay at least 100 metres from $S$. The allowed zone is therefore an annulus.

There remains a third condition, which concerns the way of dividing the work, and on this the two communities discuss two proposals.

## [tit] First proposal: at the same distance {#equidistanza}

Noralu proposes that each of the two communities should lay a branch of its own from the well to its own facilities, and that the two branches should have the same length, so that the work is divided into equal parts. The points at the same distance from $P$ and from $C$ form the perpendicular bisector of the segment $PC$, the line perpendicular to the segment at its midpoint. The midpoint is $M(400,450)$; the segment has gradient $\tfrac43$, so the bisector has gradient $-\tfrac34$:

$$y-450=-\frac34\,(x-400)\quad\Longleftrightarrow\quad 3x+4y-3000=0.$$

Fulvio Gherardesca checks the equation with the midpoint: $3\cdot400+4\cdot450=3000$.

The distance of the spring from the bisector is $|3\cdot800+4\cdot300-3000|/5=600/5=120$ metres. The bisector therefore passes outside the protected circle of radius 100 and crosses the circle of the aquifer. The foot of the perpendicular from $S$ to the bisector is $H(728,204)$; by Pythagoras’ theorem, the bisector stays inside the circle of the aquifer for $\sqrt{200^2-120^2}=160$ metres on either side of $H$. The ends of this stretch are $(600,300)$ and $(856,108)$.

The closer the well is to the midpoint $M$, the shorter the branches. The allowed point closest to $M$ is $W(600,300)$, and from there

$$|WP|=\sqrt{500^2+250^2}\approx559\ \text{m},\qquad |WC|=\sqrt{100^2+550^2}\approx559\ \text{m}.$$

The two branches together measure about 1118 metres.

## [tit] Second proposal: a single connection {#innesto}

Ercole remarks that the existing pipeline already passes between the two communities, and that its maintenance is already shared by agreement. It would be enough to bring the water of the well to the pipeline with a single pipe, the shortest possible. The spring is $|4\cdot800-3\cdot300-250|/5=410$ metres from the pipeline; the point of the allowed zone closest to the pipeline lies on the perpendicular from $S$, 200 metres from the spring, at $W'(640,420)$, and from there the pipe reaches the pipeline at $(472,546)$ after $410-200=210$ metres. The saving, compared with the two branches of the first proposal, exceeds 900 metres of pipe.

## [tit] Another criterion of fairness {#criteri}

During the discussion, Ludmilla Ghislieri proposes a variant to the class. Suppose that the colony uses two thirds of the water of the well and the village one third, and that the branches should have lengths proportional to the use: the colony’s branch twice as long as the village’s. The points with $|WP|=2\,|WC|$ still form a geometric locus. Squaring,

$$(x-100)^2+(y-50)^2=4\left[(x-700)^2+(y-850)^2\right],$$

and carrying out the calculations we arrive at $x^2+y^2-1800x-\tfrac{6700}3y+1{,}612{,}500=0$. It is a circle, with its centre at about $(900;1117)$ and a radius of about 667 metres. Loci of this type are called circles of Apollonius, from the name of the geometer who studied them; the perpendicular bisector of the segment is the special case in which the ratio is 1.

To know whether the variant allows a well inside the aquifer it is enough to compare the two circles. The distance between the centres, from $(900;1117)$ to $S(800,300)$, is about 823 metres; the sum of the radii is about 867 metres and their difference about 467. The distance between the centres lies between the difference and the sum, so the two circles cut each other, and the variant has allowed points too. Fulvio remarks that the criterion changes the shape of the locus, a line in one case and a circle in the other, and that the choice of the criterion comes before any calculation.

## [tit] What geometry decides {#decisione}

Geometry has given each proposal a length and has shown which points respect the conditions on the aquifer and on the terraces. The choice between the two proposals depends on other questions. With two separate branches, each community controls its own withdrawal and its own maintenance, and a fault on one branch leaves the other working. With a single connection a great deal of material is saved, and the water of the well enters the common pipeline: a meter for each community is then needed, along with a rule for dividing the water in times of scarcity and a valve that both can operate.

After the discussion, the colony’s assembly and the representatives of the village choose the connection, with two meters and a written rule for the dry season. Noralu asks that the rule should also provide for a limit on the total withdrawal, so as not to lower the aquifer that feeds the terraces, and the request enters the agreement.

## What remains {#bilancio}

The perpendicular bisector of a segment is the locus of the points equidistant from its ends, and is written as the perpendicular through the midpoint. The distance of a point from a line says whether the line crosses a circle, and Pythagoras’ theorem gives the length of the stretch inside. A criterion of proportionality changes the locus: the points whose distances from two fixed points are in a ratio other than 1 form a circle of Apollonius. Geometry measures the alternatives and checks their constraints; the criterion for choosing between fairness of work, saving and autonomy remains a decision for the communities.

## Check questions {#controllo}

::: esercizio [blocco] The other end [base]
Check that the point $(856,108)$ lies on the perpendicular bisector of $PC$ and 200 metres from $S$. Why does the first proposal discard it?
>>> soluzione
$3\cdot856+4\cdot108=2568+432=3000$, so it lies on the bisector. The distance from $S$ is $\sqrt{56^2+192^2}=\sqrt{40{,}000}=200$. From this point the branches would measure about 758 metres each, against 559: the proposal chooses the allowed point closest to the midpoint.
:::

::: esercizio [blocco] Another bisector [base]
Write the equation of the perpendicular bisector of the segment with ends $A(0,0)$ and $B(8,4)$.
>>> soluzione
The midpoint is $(4,2)$, the gradient of $AB$ is $\tfrac12$, that of the bisector $-2$: $y-2=-2(x-4)$, that is $2x+y-10=0$.
:::

::: esercizio [blocco] The saving [base]
By how many metres and by what percentage does the connection shorten the pipes compared with the two branches?
>>> soluzione
$1118-210=908$ metres, that is about 81% of the length of the two branches.
:::

::: esercizio [blocco] A point of the variant [base]
Check that the point $(900,450)$ is twice as far from $P$ as from $C$, and therefore belongs to the locus of the variant.
>>> soluzione
$|WP|=\sqrt{800^2+400^2}=\sqrt{800{,}000}\approx894$ metres; $|WC|=\sqrt{200^2+400^2}=\sqrt{200{,}000}\approx447$ metres. The ratio is 2.
:::

---
id: m02
titolo: The frames of the Rilo greenhouses
sottotitolo: An applied chapter on the Catalan numbers, starting from the hexagonal frames of a greenhouse to be stiffened with rods that do not cross; the parentheses of a product, Dyck paths, binary trees, the recurrence that counts them all together and the formula obtained with the reflection principle
tipo: capitolo
livello: applica
minuti: 50
luogo: sito:serre
concetti: Catalan numbers; Dyck paths and the reflection principle; one-to-one correspondence; recursive definition; formal series
fonti: Matematica di base, course book, advanced topic P01 “Ragionamento, conteggio e infinito”, paragraph “Parentesi, cammini e alberi: i numeri di Catalan”, with the sub-paragraphs “La riflessione separa i cammini ammessi da quelli esclusi” and “Una serie formale conserva tutti i conteggi”, and problems AV-P01.01 and AV-P01.02
---
## Frames to be stiffened {#telai}

The Domus vitreae Rilo produce part of the food of the colony {{colonia}}, and five growers work there. The roof is made of hexagonal metal frames that hold transparent panels. The storms that arrive from the sea push against the roof an air about twelve times as dense as that of the Earth, and a hexagonal frame with only its six sides, hinged at the corners, deforms: its angles can change without the sides lengthening. To make it rigid the growers divide it into triangles with diagonal rods, which go from one vertex to another without crossing. A triangle with fixed sides has fixed angles too, and a frame divided into triangles does not deform.

Nazzareno Pagliarani, who designs the spare frames, asks how many different arrangements of the rods are possible, because each one discharges the wind in a different way. Cesira Bellincioni brings the question to class.

## Counting the triangles {#triangolazioni}

The class starts from small polygons. A triangle is already divided: a single possibility. A convex quadrilateral is divided by one of its two diagonals: two possibilities. A pentagon is divided by two diagonals that start from the same vertex, and there are five vertices: five possibilities. For the hexagon the list becomes long, and Taoni proposes an argument instead of a list.

One side is fixed as the base. In every division into triangles the base belongs to a single triangle, and the third vertex of that triangle divides the rest of the figure into two smaller polygons, one on the left and one on the right, each to be divided on its own. In the hexagon, with the base between vertices 0 and 5, the third vertex can be 1, 2, 3 or 4. With vertex 1 a pentagon is left on the right and nothing on the left; with vertex 2 a triangle and a quadrilateral are left; with vertex 3 a quadrilateral and a triangle; with vertex 4 nothing and a pentagon. The possibilities are $5+1\cdot2+2\cdot1+5=14$.

Taoni notes that a convention is needed: when only one side is left in one part, that part is divided “in just one way”, without rods. Counting 1 for the empty part makes it possible to write all the cases with the same formula. Every division of the hexagon uses three rods, because a convex polygon with $n$ vertices is divided into $n-2$ triangles with $n-3$ diagonals: the spare frames always require three rods, and fourteen different arrangements.

## The parentheses of a product {#parentesi}

Nazzareno tells of a problem that seems far away. The program that controls the irrigation calculates products of four factors, $a\cdot b\cdot c\cdot d$, performing one multiplication at a time. The order of the multiplications is indicated with parentheses, and there are five possibilities:
$$((ab)c)d,\quad (a(bc))d,\quad (ab)(cd),\quad a((bc)d),\quad a(b(cd)).$$
For numbers the result is always the same, thanks to the associative property, but the number of operations may change when the factors are tables of numbers, and the program has to choose the most convenient order. Nazzareno gives an example with three tables of measurements, of sizes $10\times100$, $100\times5$ and $5\times50$. Multiplying first the first two and then the result by the third requires $10\cdot100\cdot5+10\cdot5\cdot50=7500$ multiplications between numbers; starting from the last two requires $100\cdot5\cdot50+10\cdot100\cdot50=75{,}000$, ten times as many. Before choosing the order it is good to know how many orders there are. Five, like the divisions of the pentagon.

Cesira proposes a third family: the correct strings of parentheses, in which every open parenthesis is closed and none is closed before it has been opened. With three pairs they are
$$((())),\quad (()()),\quad (())(),\quad ()(()),\quad ()()().$$
Five again. Taoni observes that three openings and three closings are an insufficient condition. The string $())(()$ has the same symbols and closes a parenthesis when none is open. The constraint concerns every initial stretch of the string, in which the openings must be at least as many as the closings.

## Paths that do not go below zero {#cammini}

To see the constraint, Cesira turns each string into a path. We start from the origin; an open parenthesis is an upward step, a closed one a downward step. The height reached counts the parentheses still open. A correct string of $n$ pairs becomes a path of $2n$ steps that ends at height zero and never goes below it. Conversely, every path of this type can be read as a correct string. These paths are called Dyck paths.

The transformation is a one-to-one correspondence: to each string a path, to each path a string, and two different objects on one side correspond to two different objects on the other. Counting the strings or counting the paths therefore gives the same number. It is the first tool of the chapter: when counting a family is difficult, look for a one-to-one correspondence with a family that is easier to count.

::: figura calcolo-math-p01
{"w":600,"h":250,"items":[{"t":"arrow","p":[42,192,588,192],"c":"ax","w":1.4,"head":9},{"t":"arrow","p":[46,196,46,20],"c":"ax","w":1.4,"head":9},{"t":"text","p":[588,226],"s":"steps","c":"ax","size":13,"a":"end"},{"t":"text","p":[55,28],"s":"height","c":"ax","size":13,"a":"start"},{"t":"line","p":[112,192,112,197],"c":"ax"},{"t":"text","p":[112,211],"s":"","c":"muted","size":12,"a":"middle"},{"t":"line","p":[178,192,178,197],"c":"ax"},{"t":"text","p":[178,211],"s":"","c":"muted","size":12,"a":"middle"},{"t":"line","p":[244,192,244,197],"c":"ax"},{"t":"text","p":[244,211],"s":"","c":"muted","size":12,"a":"middle"},{"t":"line","p":[310,192,310,197],"c":"ax"},{"t":"text","p":[310,211],"s":"","c":"muted","size":12,"a":"middle"},{"t":"line","p":[376,192,376,197],"c":"ax"},{"t":"text","p":[376,211],"s":"","c":"muted","size":12,"a":"middle"},{"t":"line","p":[442,192,442,197],"c":"ax"},{"t":"text","p":[442,211],"s":"","c":"muted","size":12,"a":"middle"},{"t":"line","p":[508,192,508,197],"c":"ax"},{"t":"text","p":[508,211],"s":"","c":"muted","size":12,"a":"middle"},{"t":"line","p":[574,192,574,197],"c":"ax"},{"t":"text","p":[574,211],"s":"","c":"muted","size":12,"a":"middle"},{"t":"line","p":[41,128.8,46,128.8],"c":"ax"},{"t":"text","p":[37,132.8],"s":"1","c":"muted","size":12,"a":"end"},{"t":"line","p":[41,65.6,46,65.6],"c":"ax"},{"t":"text","p":[37,69.6],"s":"2","c":"muted","size":12,"a":"end"},{"t":"poly","pts":[[46,192],[112,128.8],[178,65.6],[244,128.8],[310,65.6],[376,128.8],[442,192],[508,128.8],[574,192]],"c":"force2","w":2.8},{"t":"text","p":[79,218],"s":"(","c":"force3","size":20,"a":"middle"},{"t":"text","p":[145,218],"s":"(","c":"force3","size":20,"a":"middle"},{"t":"text","p":[211,218],"s":")","c":"force","size":20,"a":"middle"},{"t":"text","p":[277,218],"s":"(","c":"force3","size":20,"a":"middle"},{"t":"text","p":[343,218],"s":")","c":"force","size":20,"a":"middle"},{"t":"text","p":[409,218],"s":")","c":"force","size":20,"a":"middle"},{"t":"text","p":[475,218],"s":"(","c":"force3","size":20,"a":"middle"},{"t":"text","p":[541,218],"s":")","c":"force","size":20,"a":"middle"},{"t":"circle","p":[46,192,4],"c":"force2"},{"t":"circle","p":[112,128.8,4],"c":"force2"},{"t":"circle","p":[178,65.6,4],"c":"force2"},{"t":"circle","p":[244,128.8,4],"c":"force2"},{"t":"circle","p":[310,65.6,4],"c":"force2"},{"t":"circle","p":[376,128.8,4],"c":"force2"},{"t":"circle","p":[442,192,4],"c":"force2"},{"t":"circle","p":[508,128.8,4],"c":"force2"},{"t":"circle","p":[574,192,4],"c":"force2"}]}
---
The path of the string (()())(). Each open parenthesis is an upward step, each closed one a downward step; the height counts the parentheses still open and returns to zero at the end.
:::

## One recurrence for all the families {#ricorrenza}

Let $C_n$ be the number of correct strings with $n$ pairs, and let us set $C_0=1$: the empty string is one possibility. In a non-empty string the first open parenthesis is closed at a precise point, the one where the path returns to zero for the first time. The string then divides in a unique way in the form $(A)\,B$, where $A$ and $B$ are correct strings. If the total is $n+1$ pairs and $A$ has $k$ of them, $B$ has $n-k$. The choices for $A$ and for $B$ combine freely, and different values of $k$ give different strings. We obtain
$$C_0=1,\qquad C_{n+1}=\sum_{k=0}^{n}C_k\,C_{n-k}.$$
The first values are $C_1=1$, $C_2=2$, $C_3=2+1+2=5$, $C_4=5+2+2+5=14$, $C_5=14+5+4+5+14=42$. The sequence 1, 1, 2, 5, 14, 42, 132 is that of the Catalan numbers.

Taoni recognises the calculation for the hexagon: it was the same recurrence, with the third vertex in place of the first closed parenthesis. A hexagon has $6=4+2$ vertices and is divided in $C_4=14$ ways; a polygon with $n+2$ vertices is divided in $C_n$ ways. The parentheses of the product too follow the same decomposition, because the last multiplication performed divides the factors into a group on the left and one on the right. The coincidence of the first values was the sign of one and the same recursive construction, seen in three forms.

## Trees {#alberi}

The same decomposition is drawn as a tree. To the empty string there corresponds a leaf; to the string $(A)\,B$ a node with one branch on the left, the tree of $A$, and one on the right, the tree of $B$. We obtain a complete ordered binary tree: every inner node has exactly two children, and the left child is distinguished from the right one. The strings with $n$ pairs correspond to the trees with $n$ inner nodes and $n+1$ leaves. If the leaves are given the names of the factors $a$, $b$, $c$, $d$ and every inner node is a multiplication, the tree describes the order of the calculation: it is the form that the irrigation program uses internally.

## The formula by reflection {#riflessione}

The recurrence calculates every $C_n$, but it requires all the previous ones. For a direct formula the class first counts a larger family: all the paths with $n$ upward and $n$ downward steps, including those that go below zero. It is enough to choose the positions of the upward steps among $2n$ places, so there are $\binom{2n}{n}$ of them. From these the excluded paths have to be removed, those that go down at least once to height $-1$.

Cesira shows the trick. In an excluded path we stop at the first step that leads to $-1$, and swap upward and downward steps in the whole stretch up to that step, leaving the rest intact. The reversed stretch ends at height $+1$, and the whole path now has $n+1$ upward and $n-1$ downward steps: it ends at height 2. Conversely, every path that ends at height 2 passes through height 1, and reversing the stretch up to the first visit to 1 we find an excluded path again. The two operations are inverses of each other: the excluded paths are as many as the paths with $n-1$ downward steps, that is $\binom{2n}{n-1}$. So
$$C_n=\binom{2n}{n}-\binom{2n}{n-1}=\frac{1}{n+1}\binom{2n}{n}.$$
For $n=3$: twenty paths in all, fifteen excluded, five admitted. For $n=4$: $70/5=14$, like the recurrence.

## A series that preserves the counts {#serie}

Cesira ends with a way of holding all the Catalan numbers together: the expression $C(z)=C_0+C_1z+C_2z^2+\dots$, in which $z$ is a symbol and the coefficient of $z^n$ records the number of constructions of size $n$. Nobody assigns a numerical value to $z$, and no infinite sum is calculated. It is a formal series, an ordered label for a sequence of counts. With the rule for the product of series, the recurrence becomes a single equation, $C(z)=1+z\,C(z)^2$, where 1 represents the empty string and $z\,C(z)^2$ an outer pair of parentheses with two strings inside and after it. The module on limits will return to what these series say and what they leave unsaid.

## Fourteen frames, three shapes {#forme}

Nazzareno observes that many of the fourteen arrangements resemble one another: by rotating or flipping the frame, one becomes another. The arrangements fall into three shapes. In the first the three rods all start from the same vertex, like a fan, and there are six possible vertices. In the second the rods draw a zigzag, and these too are six. In the third the rods form an inner triangle that joins alternate vertices, and there are two possibilities. In all $6+6+2=14$. The growers choose the third shape, the only one that looks the same from three different sides, because it discharges the wind symmetrically whatever the direction of the gusts.

## What remains {#bilancio}

Divisions of a polygon into triangles, parentheses of a product, correct strings of parentheses, Dyck paths and binary trees are counted by the same numbers, because they decompose in the same way into two smaller pieces. A one-to-one correspondence transfers a count from one family to another. The recurrence of the Catalan numbers comes from a unique decomposition, and the reflection principle gives the direct formula. The spare frames of the greenhouses have three rods each, and fourteen possible arrangements.

## Check questions {#controllo}

::: esercizio The heptagon [medio]
In how many ways is a convex heptagon divided into triangles by diagonals that do not cross? How many diagonals are needed?
>>> soluzione
A polygon with $n+2$ vertices gives $C_n$: with 7 vertices, $C_5=42$ ways. $7-3=4$ diagonals are needed.
:::

::: esercizio The formula for five pairs [medio]
Check that the formula $\frac{1}{n+1}\binom{2n}{n}$ gives the same value as the recurrence for $n=5$.
>>> soluzione
$\binom{10}{5}=252$ and $252/6=42$; the recurrence gives $14+5+4+5+14=42$.
:::

::: esercizio The first outer pair [medio]
Among the correct strings of five pairs, how many have their first parenthesis closed only by the last symbol?
>>> soluzione
They have the form $(A)$ with $A$ a correct string of four pairs: $C_4=14$.
:::

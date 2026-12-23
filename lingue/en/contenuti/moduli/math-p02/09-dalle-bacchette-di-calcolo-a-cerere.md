---
id: m09
titolo: From counting rods to Ceres
sottotitolo: In the camp of the first expedition, four stories about how people learned to handle many quantities together; the systems solved on the board of the counting rods in the Nine chapters, the minor planet found again thanks to least squares, linear programming born in a plywood laboratory and the principal directions of a cloud of points
tipo: scoperta
livello: base
minuti: 30
luogo: sito:spedizione
concetti: elimination and matrices; least squares and orthogonal projection; linear programming and certificates; principal components; singular value decomposition
fonti: Matematica di base, course book, advanced topic P02 “Vettori, matrici, dati e vincoli”; Jiuzhang suanshu (Nine chapters on the mathematical art), chapter 8, with the commentary of Liu Hui (263); Adrien-Marie Legendre (1805) and Carl Friedrich Gauss, Theoria motus (1809); Leonid Kantorovich, Mathematical methods of organising and planning production (Leningrad, 1939); Karl Pearson, On lines and planes of closest fit (1901); Eugenio Beltrami (1873)
---
## Three people and many measurements {#campo}

Twenty-eight years ago three people lived for some months in the modules of the Castrum primae expeditionis, of which today the bent, dust-covered shells remain. They had to choose the site of the colony {{colonia}}, and to do so they collected measurements of every kind: the composition of the soil, the quantity of water in the ice, the radiation that reaches the ground through an almost absent air. Lamberto Lucchesini has found their tables, with columns of numbers of different quantities, and brings them to class. Romilda Ferracuti uses them as a pretext for telling how mathematics learned to work with many quantities together.

## The rods of the Nine chapters {#fangcheng}

The most influential of the ancient Chinese mathematical texts, the Nine chapters on the mathematical art, was composed by several generations of scholars and reached its form before the end of the first century; the oldest commentary preserved, by Liu Hui, is from 263. The eighth chapter is entitled fangcheng and solves eighteen systems of linear equations, all with the same procedure. The numbers were represented by counting rods arranged in squares on a board, and each equation occupied a column: it was a matrix, written with rods. The calculation proceeded by subtracting multiples of one column from the others, until a single unknown was left, and then climbing back up, as in the elimination that today bears the name of Gauss.

The first problem of the chapter concerns three qualities of cereals: three sheaves of the first quality, two of the second and one of the third give 39 measures of grain; two, three and one give 34; one, two and three give 26. Fosca Benvenuti notes that during the elimination negative quantities may appear, and Romilda confirms it: the same chapter gives the rules for operating with positive and negative numbers, distinguished by rods of different colours, many centuries before negative numbers were accepted in calculations in Europe.

## A minor planet found again {#cerere}

On the first of January 1801 the astronomer Giuseppe Piazzi, in Palermo, discovered a small body moving among the stars, and called it Ceres. He managed to follow it for about forty days, then Ceres drew close to the direction of the Sun and disappeared in its light. To find it again its orbit had to be calculated from a few observations, over a very short stretch, and the predictions of the astronomers led to nothing. A mathematician of twenty-four, Carl Friedrich Gauss, calculated an orbit very different from the others. On 7 December 1801 Franz Xaver von Zach pointed his telescope at the position indicated by Gauss and found Ceres not far off; the confirmation came at the end of the month, almost a year after the discovery.

To choose the orbit among the imprecise measurements, Gauss had used a criterion: minimising the sum of the squares of the deviations. But the first to publish the method of least squares was Adrien-Marie Legendre, in 1805, in an appendix to a work on the orbits of comets. Gauss published it in 1809, in his treatise on the motion of the heavenly bodies, stating that he had been using it since 1795, and a long dispute over priority arose. Romilda stresses the idea that both made explicit: when the measurements outnumber the unknowns and do not agree exactly, a criterion for choosing has to be stated, and the choice of squares leads to a linear calculation.

## A plywood problem {#kantorovich}

In 1938 Leonid Kantorovich, a young professor at the University of Leningrad, was consulted by the laboratory of a state plywood company. The task was to distribute the work among different machines so as to obtain the largest production. Kantorovich recognised a general mathematical problem, maximising a linear function with many linear constraints, and in 1939 he published a booklet with the method and its economic meaning. His method used multipliers, one for each resource, similar to the certificates with which the greenhouses of Ismo proved their optimum.

The work remained unknown in the West for many years. In the United States, after the Second World War, George Dantzig, who during the war had worked on logistic planning for the air force, developed independently the formulation of linear programming and a method of calculation, the simplex method, which goes through the vertices of the admissible region, improving at every step. In 1975 Kantorovich received the prize in economic sciences in memory of Alfred Nobel together with Tjalling Koopmans, for their contributions to the theory of the optimum allocation of resources.

## The name of matrices {#nome}

Romilda adds that the name “matrix” is much more recent than the calculations. It was introduced by the English mathematician James Joseph Sylvester in 1850, to indicate the rectangular table from which determinants are obtained, and a few years later, in 1858, Arthur Cayley published a memoir in which matrices became objects to be added and multiplied like numbers, with rules of their own: the product of two matrices, for example, depends on the order of the factors. Fosca notes that the rods of the Nine chapters were already arranged in a table, but almost two thousand years were needed for the table to become in its turn an object of mathematics.

## The directions of a cloud {#pearson}

In 1901 the English statistician Karl Pearson published an article on the lines and planes that best approximate a set of points in space. Unlike ordinary least squares, which measure deviations along one coordinate, Pearson measured the perpendicular distance of the points from the line, without favouring any variable. It is the idea of the principal components, which the statistician Harold Hotelling developed and called by this name in 1933. The calculation rests on the singular value decomposition, which Eugenio Beltrami and Camille Jordan had found independently in 1873 and in 1874, while studying bilinear forms.

Fosca observes that the four stories have one thing in common: in each of them a table of numbers becomes a single object, a matrix, a region, a cloud, and the question concerns the shape of that object more than the single numbers. Lamberto closes the expedition’s folder: three people, in a few months, had collected precisely the type of table that these methods know how to handle.

## What remains {#bilancio}

Elimination by columns was already systematic in the Nine chapters, with rules for negative numbers. Least squares were born of astronomy, to choose an orbit among discordant measurements, and were published by Legendre and by Gauss in a dispute over priority. Linear programming was born of problems of production and logistics, with Kantorovich and with Dantzig, and its multipliers have an economic meaning. The principal components of Pearson and Hotelling use the singular value decomposition, found in the nineteenth century by Beltrami and Jordan.

## Check questions {#controllo}

::: esercizio The problem of the cereals [base]
Solve the first problem of the fangcheng chapter: $3x+2y+z=39$, $2x+3y+z=34$, $x+2y+3z=26$.
>>> soluzione
Subtracting the second from the first: $x-y=5$. From the third, with $x=y+5$: $3y+3z=21$, that is $y+z=7$. From the second: $2(y+5)+3y+z=34$, that is $5y+z=24$. So $4y=17$, $y=4.25$, $z=2.75$, $x=9.25$.
:::

::: esercizio Legendre’s criterion [base]
Three measurements of the same quantity give 10.2, 10.6 and 10.1. Which value minimises the sum of the squares of the deviations? How much is that sum?
>>> soluzione
The mean, $30.9/3=10.3$. Deviations $-0.1$, $0.3$, $-0.2$: sum of the squares $0.01+0.09+0.04=0.14$.
:::

::: esercizio A plywood problem [base]
Two machines produce sheets of two types: the first type requires 1 hour on machine A and 2 on B, the second 2 hours on A and 1 on B; each machine works at most 6 hours. What is the maximum total number of sheets, if they may be fractional? Prove it by adding the constraints.
>>> soluzione
The vertices are $(0;0)$, $(3;0)$, $(2;2)$ and $(0;3)$; the maximum of $x+y$ is 4, at $(2;2)$. Adding $x+2y\le6$ and $2x+y\le6$ we obtain $3x+3y\le12$, that is $x+y\le4$.
:::

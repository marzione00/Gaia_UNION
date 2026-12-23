---
id: m18
titolo: Problems
sottotitolo: Fifteen problems on three levels, from a system of two equations to a least squares line, with the norms of a displacement, a plan protected from uncertainty, the layers of an image, a cloud of points, a maximum product and an almost singular system
tipo: problemi
livello: applica
minuti: 90
luogo: base
concetti: elimination and matrices; determinant as an area factor; null space and solution set; rank; eigenvectors and eigenvalues; feasible regions and convexity; linear programming and certificates; inequality of arithmetic and geometric means; norms and distances; median and mean as optimal choices; least squares and orthogonal projection; singular value decomposition; principal components; interval arithmetic and robust choices
fonti: Matematica di base, course book, advanced topic P02 “Vettori, matrici, dati e vincoli”, paragraph “Problemi del percorso” and problems AV-P02.01–AV-P02.08; original problems written for this planet
---
## The data {#dati}

Some of the problems concern the colony {{colonia}} and the places nearby, with simplified data. The quantities are given with their units when these are needed; in the abstract problems the numbers are pure. The measurements, the resources and the images of the problems are invented for the exercises.

## How to check a result {#verifica}

The solution of a system is substituted into the original equations. An eigenvector is checked by multiplying it by the matrix. An optimum of linear programming is checked with a certificate: a combination of the constraints with non-negative multipliers that gives the same value. A least squares line is checked by verifying that the residual is perpendicular to the columns of the model, that is that its scalar products with them are zero. An interval is compared with a few values calculated at chosen points, to see whether it is too wide.

## Basic level {#base}

::: esercizio Two equations [base]
Solve $x+y=7$, $2x-y=2$ by elimination and check the solution.
>>> soluzione
Adding: $3x=9$, $x=3$, $y=4$. Check: $3+4=7$, $6-4=2$.
:::

::: esercizio A parallelogram [base]
Work out the area of the parallelogram built on the vectors $(3;1)$ and $(1;2)$, and say whether the two vectors form a basis of the plane.
>>> soluzione
The determinant is $3\cdot2-1\cdot1=5$: area 5. Since it is different from zero, the vectors are independent and form a basis.
:::

::: esercizio Three norms [base]
Work out the Euclidean norm, that of the sum of the absolute values and that of the maximum for the displacement $(-6;8)$.
>>> soluzione
$\sqrt{36+64}=10$, $6+8=14$, $\max(6;8)=8$.
:::

::: esercizio Median and mean [base]
Five ice samples have masses of 2, 3, 3, 4 and 18 kg. Work out the median and the mean, and explain which of the two better describes a typical sample.
>>> soluzione
Median 3 kg, mean 6 kg. The median resists the 18 kg sample, which the mean follows: for a typical sample the median is more representative.
:::

::: esercizio The area of a slab [base]
A slab of ice has sides between 4.9 and 5.1 m and between 2.9 and 3.1 m. Between which values does its area lie?
>>> soluzione
Between $4.9\cdot2.9=14.21$ and $5.1\cdot3.1=15.81$ m².
:::

## Intermediate level {#medio}

::: esercizio A plane of solutions [medio]
Describe all the solutions of $x+2y-z=4$, $2x+4y-2z=8$. What is the rank of the matrix of the coefficients? How many free directions does the set of solutions have?
>>> soluzione
The second equation is twice the first: rank 1. With $y=s$ and $z=t$ free, $x=4-2s+t$: the solutions are $(4;0;0)+s\,(-2;1;0)+t\,(1;0;1)$, with $3-1=2$ free directions.
:::

::: esercizio Two eigenvectors [medio]
Check that $(1;1)$ and $(1;-2)$ are eigenvectors of $\begin{pmatrix}4&1\\2&3\end{pmatrix}$ and find the eigenvalues.
>>> soluzione
$(4+1;\,2+3)=(5;5)=5\,(1;1)$, eigenvalue 5. $(4-2;\,2-6)=(2;-4)=2\,(1;-2)$, eigenvalue 2.
:::

::: esercizio An optimum with its certificate [medio]
Maximise $5x+4y$ with $x+y\le5$, $2x+y\le8$, $x\ge0$, $y\ge0$, and certify the result.
>>> soluzione
Vertices $(0;0)$, $(4;0)$, $(3;2)$, $(0;5)$, with values 0, 20, 23, 20: the optimum is $(3;2)$. With multipliers 3 and 1: $3\,(x+y)+(2x+y)=5x+4y\le15+8=23$.
:::

::: esercizio A line for three points [medio]
Find the least squares line $y=a+bx$ for the points $(0;1)$, $(1;3)$, $(2;4)$ and check that the residual is perpendicular to the columns $(1;1;1)$ and $(0;1;2)$.
>>> soluzione
Normal equations: $3a+3b=8$, $3a+5b=11$, so $b=1.5$ and $a=\tfrac76$. Residuals $-\tfrac16$, $\tfrac13$, $-\tfrac16$: the sum is 0, and the sum weighted with 0, 1, 2 is $\tfrac13-\tfrac13=0$.
:::

::: esercizio A protected plan [medio]
With $x+y\le8$ and $ax+y\le12$, where $a$ is known only between 1 and 3, and $x$, $y$ positive or zero, find the maximum of $3x+2y$ in the nominal case $a=2$ and in the case protected for every admissible $a$.
>>> soluzione
Nominal: vertices $(6;0)$, $(4;4)$, $(0;8)$ with values 18, 20, 16: optimum 20. Protected, with $3x+y\le12$: vertices $(4;0)$, $(2;6)$, $(0;8)$ with values 12, 18, 16: optimum 18. The protection costs 2.
:::

## Advanced level {#avanzato}

::: esercizio The layers of an image [avanzato]
An image with 60 rows and 80 columns has non-zero singular values 9, 3 and 1. Work out, for ranks 1 and 2, the share of energy preserved, the Frobenius error and the number of values to be stored.
>>> soluzione
Total energy $81+9+1=91$. Rank 1: $81/91\approx89\%$, error $\sqrt{10}\approx3.16$, $1\cdot(60+80+1)=141$ values. Rank 2: $90/91\approx98.9\%$, error 1, 282 values, against the 4800 of the whole image.
:::

::: esercizio A cloud of six points [avanzato]
For the points $(3;3)$, $(1;1)$, $(-1;-1)$, $(-3;-3)$, $(1;-1)$, $(-1;1)$, already centred, find the first principal direction and the share of the spread that it explains.
>>> soluzione
$\sum x^2=\sum y^2=22$, $\sum xy=18$. The eigenvectors are $(1;1)$, with eigenvalue 40, and $(1;-1)$, with eigenvalue 4. The first direction is at 45° and explains $40/44\approx91\%$ of the spread.
:::

::: esercizio A maximum product [avanzato]
With $x$, $y$ positive or zero and $2x+3y=12$, find the maximum of $xy$ with the inequality between the means.
>>> soluzione
Applied to $2x$ and $3y$: $\tfrac{2x+3y}{2}\ge\sqrt{6xy}$, that is $6\ge\sqrt{6xy}$ and $xy\le6$. Equality requires $2x=3y=6$: $x=3$, $y=2$.
:::

::: esercizio An interval to be narrowed [avanzato]
For $x$ in $[1;3]$, work out $x^2-4x+5$ with the rules for intervals applied term by term, and then with the form $(x-2)^2+1$.
>>> soluzione
Term by term: $x^2$ in $[1;9]$, $4x$ in $[4;12]$, so $[1-12+5;\,9-4+5]=[-6;10]$. With the square: $(x-2)^2$ in $[0;1]$, the expression in $[1;2]$, which is the exact interval.
:::

::: esercizio An almost singular system [avanzato]
Solve $x+2y=3$, $1.001x+2y=3.001$, then with the second constant term equal to 3.002. Work out the determinant and explain the result.
>>> soluzione
Subtracting: $0.001x=0.001$, so $(1;1)$. With 3.002: $0.001x=0.002$, so $(2;\,0.5)$. The determinant is $2-2.002=-0.002$: the columns are almost parallel, and an error of one thousandth in the constant term shifts the solution by one unit.
:::

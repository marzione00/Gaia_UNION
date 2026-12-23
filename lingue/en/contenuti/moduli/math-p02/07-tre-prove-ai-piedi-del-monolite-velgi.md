---
id: m07
titolo: Three proofs at the foot of the Velgi monolith
sottotitolo: While the height of a granite monolith is being measured, three proofs that turn three recipes into theorems; the perpendicular residual that minimises the sum of the squares, the median that minimises the sum of the distances and the combination of the constraints that bounds every admissible plan
tipo: dimostrazione
livello: approfondisci
minuti: 40
luogo: raro:inselberg
concetti: least squares and orthogonal projection; median and mean as optimal choices; linear programming and certificates; feasible regions and convexity; norms and distances
fonti: Matematica di base, course book, advanced topic P02 “Vettori, matrici, dati e vincoli”, paragraphs “Tre misure, due parametri e una proiezione”, “Una sede centrale: mediana oppure media” and “Una regione costruita con semipiani”
---
## Three measurements of a height {#misure}

The Monolithus Velgi is a block of granite about forty metres high and 163 long, which has survived the erosion that consumed the surrounding, more fractured rocks. The rock of its base bears a pressure of about 1.1 MPa, the weight of the column of granite above it. Once free of the load of the vanished rocks, the granite relaxed slightly, and its outer layer peels off in curved shells. Lamberto Lucchesini is measuring the height of the monolith with a rangefinder from three different positions, for the map of the surroundings of the colony {{colonia}}, and obtains 39.6, 40.3 and 40.2 m.

Fosca Benvenuti proposes taking the mean, 40.03 m; a classmate proposes the median, 40.2 m. Romilda Ferracuti says that both proposals are the right answers to different questions, and that two proofs are needed to be sure of it. The third will concern the certificate of the greenhouses of Ismo.

## First proof: the perpendicular residual {#proiezione}

**Statement.** Let $y$ be a vector of $m$ measurements and let $P$ be the set of the predictions of a linear model, that is of the combinations of some columns $c_1,\dots,c_k$. If a prediction $\hat y$ of $P$ is such that the residual $r=y-\hat y$ is perpendicular to each column, then for every other prediction $p$ of $P$ we have $\|y-p\|^2=\|r\|^2+\|\hat y-p\|^2$, and so $\hat y$ is the only prediction that minimises the sum of the squares of the deviations.

**Proof.** The vector $\hat y-p$ is the difference of two combinations of the columns, so it too is a combination $a_1c_1+\dots+a_kc_k$. The residual is perpendicular to every column, that is $r\cdot c_j=0$ for every $j$, and consequently $r\cdot(\hat y-p)=a_1\,(r\cdot c_1)+\dots+a_k\,(r\cdot c_k)=0$. Writing $y-p=r+(\hat y-p)$ and expanding the square of the length,
$$\|y-p\|^2=\|r\|^2+2\,r\cdot(\hat y-p)+\|\hat y-p\|^2=\|r\|^2+\|\hat y-p\|^2.$$
The second term is positive for every $p$ different from $\hat y$, so every other prediction has a larger sum of the squares of the deviations. It is Pythagoras’ theorem in a space with $m$ dimensions.

For the three measurements of the monolith the model is a constant: the predictions are the vectors $a\,(1,1,1)$. The condition of perpendicularity asks for $r\cdot(1,1,1)=0$, that is that the sum of the deviations be zero, and this happens exactly when $a$ is the mean of the measurements. The mean is therefore the value that minimises the sum of the squares of the deviations. Romilda stresses that the proof has given a true minimum and its uniqueness without any differential calculus.

## Second proof: the median {#mediana}

**Statement.** Given $n$ ordered numbers $x_1\le x_2\le\dots\le x_n$, the sum $S(z)=|z-x_1|+\dots+|z-x_n|$ is minimal when $z$ is the median: the central value if $n$ is odd, any point between the two central values if $n$ is even.

**Proof.** For two numbers $a\le b$, the sum $|z-a|+|z-b|$ is at least $b-a$, because $z$ is at least as far from $a$ and from $b$ together as $a$ and $b$ are from each other, and it is exactly $b-a$ when $z$ lies between $a$ and $b$. The extreme data are paired: $x_1$ with $x_n$, $x_2$ with $x_{n-1}$, and so on. Each pair gives an interval $[x_i;x_{n+1-i}]$, and the intervals lie one inside the other, because they narrow towards the centre. If $n$ is even, the innermost interval is the one between the two central values, contained in all the others: every $z$ in it minimises every pair at the same time, and therefore the sum. If $n$ is odd, a central value is left without a partner; the point $z$ equal to that value lies in all the intervals and also makes the remaining term vanish. No other point does better, because every term is already at its minimum.

For the measurements of the monolith the median is 40.2 m. Fosca adds a fourth measurement, wrong because of an aiming error, of 44.0 m. The mean rises to 41.0 m, almost a metre more; the median becomes any value between 40.2 and 40.3, almost unchanged. The proof explains why: the median depends only on the order of the data, and an extreme value, however distant, counts as any other value on that side.

Fosca asks whether the median has a version in the plane, for example for choosing a point that minimises the sum of the distances from many places scattered over the map. Romilda answers that it exists and is called the geometric median. The proof by pairing, however, requires a different idea, because in the plane the points lack a natural order along a line. For three places the problem had already been studied in the seventeenth century, and the solution is a point from which the three places are seen, in many cases, under angles of 120°. For many places the position is calculated only with approximate procedures. The mean, instead, stays simple in any dimension: it is the centroid of the points.

## Third proof: a bound for every plan {#certificato}

In the greenhouses of Ismo a combination of the constraints had proved that no sowing plan exceeds 26.5. Romilda generalises the argument.

**Statement.** Let us look for values $x_1,\dots,x_n\ge0$ that maximise $c_1x_1+\dots+c_nx_n$, respecting constraints of the form $a_{i1}x_1+\dots+a_{in}x_n\le b_i$, for $i=1,\dots,m$. If there are multipliers $u_1,\dots,u_m\ge0$ such that, for every $j$, the sum $u_1a_{1j}+\dots+u_ma_{mj}$ is at least $c_j$, then for every admissible choice
$$c_1x_1+\dots+c_nx_n\le u_1b_1+\dots+u_mb_m.$$

**Proof.** Each constraint is multiplied by its $u_i$: since $u_i\ge0$, the inequality keeps its direction. Adding all the multiplied constraints, the right-hand side becomes $u_1b_1+\dots+u_mb_m$, and the left-hand side becomes a sum in which every $x_j$ has the coefficient $u_1a_{1j}+\dots+u_ma_{mj}$. This coefficient is at least $c_j$, and $x_j\ge0$: so the left-hand side is at least $c_1x_1+\dots+c_nx_n$. Chaining the two inequalities we obtain the statement.

In the greenhouses the multipliers 0, 2.5 and 0.5 for water, surface and work give the coefficients $0\cdot2+2.5+0.5=3$ for beans and $0+2.5+1.5=4$ for potatoes, exactly those of the crop, and the bound $2.5\cdot7+0.5\cdot18=26.5$. Fosca notes the role of the condition $x_j\ge0$: without it a coefficient greater than $c_j$ multiplied by a negative $x_j$ would give a smaller number, and the chain would break. Romilda adds that the theorem gives an upper bound for every choice of admissible multipliers; that the best bound coincides precisely with the optimum is a deeper result of linear programming, the duality theorem, which is assumed here.

## What remains {#bilancio}

The first proof shows that, in least squares, the residual perpendicular to the columns identifies the only minimum, and that for a constant model the minimum is the mean. The second shows that the median minimises the sum of the distances, with an argument by pairing that also explains its resistance to extreme data. The third shows that every combination of the constraints with non-negative multipliers that dominates the objective bounds its value. In all three geometry or order replaces differential calculus. Lamberto writes on the map a height of 40.2 m, with an indication of the criterion used.

## Check questions {#controllo}

::: esercizio The mean as a projection [avanzato]
For the measurements 2, 5, 8 and 9, check that the residual with respect to the mean is perpendicular to $(1,1,1,1)$ and work out the sum of the squares for $a$ equal to the mean and for $a=7$, checking Pythagoras’ relation.
>>> soluzione
Mean 6, residual $(-4,-1,2,3)$, sum 0. Sum of the squares with $a=6$: $16+1+4+9=30$. With $a=7$: $25+4+1+4=34=30+4\cdot1^2$, because $\|\hat y-p\|^2=4\cdot(7-6)^2=4$.
:::

::: esercizio Median of six measurements [avanzato]
Find all the values that minimise $|z-1|+|z-2|+|z-4|+|z-7|+|z-8|+|z-20|$ and the minimum value.
>>> soluzione
The median is the interval between 4 and 7. The pairs give $(20-1)+(8-2)+(7-4)=19+6+3=28$.
:::

::: esercizio A weaker certificate [avanzato]
In the greenhouses of Ismo, check that the multipliers 2 for the water, 0 for the surface and 1 for the work are admissible, and work out the bound they give. Why is it less useful than 26.5?
>>> soluzione
Coefficients: beans $2\cdot2+0+1=5\ge3$, potatoes $2\cdot1+0+3=5\ge4$. The bound is $2\cdot10+1\cdot18=38$, true but far from the optimum 26.5: it proves only that no plan exceeds 38.
:::

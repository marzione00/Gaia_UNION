---
id: m13
titolo: The water of the Marora mine
sottotitolo: In the tanks of a closed mine cheap salt water remains, in the active mine pure and expensive ice; the cheapest mixture that respects the salt limit, the certificate that proves it and gives a price to extra water, and the protected plan when the salinity of the tanks is known only within an interval
tipo: caso
livello: approfondisci
minuti: 40
luogo: sito:miniera-abbandonata
concetti: linear programming and certificates; feasible regions and convexity; interval arithmetic and robust choices; quantities, units and scales
fonti: Matematica di base, course book, advanced topic P02 “Vettori, matrici, dati e vincoli”, paragraphs “Una regione costruita con semipiani”, “Il segmento che rimane dentro”, “Misure incerte e calcoli con intervalli” and “Una scelta che resiste all’incertezza”; the case and its numbers are invented
---
## The case {#caso}

The Fodina Marora was closed eight years ago, when the vein of water ice ran out. Taking the ore into orbit by then cost more than it was worth, and so the tanks, the containers and the machines have stayed where they were. In the tanks there is still water, melted and refrozen several times, with a lot of salt dissolved from the rocks of the old vein. Agenore Mancinelli, who runs the Solten mine, the only one still active, proposes using it: melting the ice of the tanks costs little, while extracting new ice costs a great deal. But the colony {{colonia}} needs water with little salt, for people and above all for the greenhouses.

Agenore brings the case to Romilda Ferracuti’s class, with the numbers for the next winter. The colony requires at least 30 m³ of water a week. The water of the Marora tanks contains about 1.2 g of salt per litre, that of the Solten mine 0.2 g. The mixture must not exceed 0.5 g per litre. Every cubic metre from Marora costs 1 unit of work, every cubic metre from Solten 3. Solten can supply at most 25 m³ a week, the rovers can bring at most 15 m³ from Marora.

## The constraints {#vincoli}

With $x$ cubic metres a week from Marora and $y$ from Solten, Fosca Benvenuti writes the constraints and checks the units. The request is $x+y\ge30$. The total salt, in kilograms, is $1.2x+0.2y$, because one gram per litre corresponds to one kilogram per cubic metre; the limit asks that it should not exceed $0.5\,(x+y)$. Simplifying, $0.7x\le0.3y$, that is $7x\le3y$. Then $y\le25$, $x\le15$, and naturally $x\ge0$ and $y\ge0$. The cost $x+3y$ is to be minimised.

Romilda points out that the salt constraint, written as a ratio, seemed to escape linear methods, because the concentration of the mixture is a fraction, with $x$ and $y$ both above and below. Multiplying by the total quantity, which is positive, the constraint becomes linear. The admissible region is therefore an intersection of half-planes, convex, and the minimum of the cost is looked for at the vertices.

## The cheapest mixture {#ottimo}

The cost decreases by using more water from Marora, but beyond a certain share the salt prevents it. Along the salt line, $x=\tfrac37y$, the total quantity is $\tfrac{10}7y$, and to reach 30 m³ we need $y=21$ and $x=9$. The class checks the other constraints: $9\le15$ and $21\le25$. The cost is $9+63=72$ units a week. The vertex $(9;21)$ is where the line of the request meets that of the salt.

Agenore asks whether one can do better. Romilda builds the certificate. The constraint of the request, $x+y\ge30$, is multiplied by 2.4, and that of the salt, written as $3y-7x\ge0$, by 0.2, and they are added:
$$2.4\,(x+y)+0.2\,(3y-7x)=x+3y\ge2.4\cdot30+0.2\cdot0=72.$$
The multipliers are positive, and the combination gives exactly the cost. Every admissible plan costs at least 72. Fosca notes that here the problem is one of minimum, and the constraints are written with the sign “greater than or equal to”: the certificate gives a lower bound instead of an upper one, with the same logic as in the greenhouses of Ismo.

The multiplier of the request has a concrete meaning. If the colony asked for one more cubic metre a week, the minimum cost would grow by 2.4 units: the new optimum, still on the two lines, would be $(9.3;21.7)$, with cost $9.3+65.1=74.4$. It is the marginal price of water, useful for deciding whether it is worth reducing consumption.

## An uncertain salinity {#incertezza}

Lamberto Lucchesini, who has taken samples from three of the Marora tanks, warns that 1.2 g per litre is an average. The water of the tanks is stratified: the salt is concentrated at the bottom, and the salinity of what the rovers will bring may vary between 1.0 and 1.4 g per litre, according to the tank and to the height at which it is drawn.

Romilda asks for the plan $(9;21)$ to be checked with interval arithmetic. With salinity $s$ between 1.0 and 1.4, the concentration of the mixture is $(9s+0.2\cdot21)/30$, that is between $(9+4.2)/30=0.44$ and $(12.6+4.2)/30=0.56$ g per litre. In the worst case the limit of 0.5 is exceeded. The optimal plan for the average salinity is not protected.

For a plan that respects the limit with every admissible salinity, the constraint has to be written for the most unfavourable case, $s=1.4$, since $x$ is positive or zero: $1.4x+0.2y\le0.5\,(x+y)$, that is $0.9x\le0.3y$, that is $y\ge3x$. With the request of 30 m³, the new vertex is $x=7.5$, $y=22.5$, with cost $7.5+67.5=75$. The mixture now has a concentration between $(7.5+4.5)/30=0.40$ and $(10.5+4.5)/30=0.50$ g per litre: always within the limit.

The certificate of the protected plan is built as before. With the multipliers $p$ for the request and $q$ for the new salt constraint, $y-3x\ge0$, we need $p-3q=1$ and $p+q=3$: $q=0.5$ and $p=2.5$. The bound is $2.5\cdot30=75$. Protection against uncertainty costs 3 units a week, about 4%, and the marginal price of water rises from 2.4 to 2.5.

Fosca notes one last property of the admissible region. The protected plan $(7.5;22.5)$ and the plan $(5;25)$, which uses the whole capacity of Solten, are both protected, and so is every plan in between, such as their mean $(6.25;23.75)$: the region is convex, and the constraints hold for mixtures of admissible plans too. Romilda adds that this makes it possible to change the plan gradually during the winter, passing from one admissible choice to another without ever leaving the region, if conditions change.

## The decision {#decisione}

Agenore sums up for the council of the colony. Using the water of Marora pays: even the protected plan costs 75 units, against the 90 of a plan that used only Solten, if Solten could supply 30 m³. In reality Solten reaches 25, and without Marora the request would not be satisfied. The protected plan draws 7.5 m³ a week from the tanks. Lamberto estimates that about 200 usable m³ are left in the tanks: they are enough for about twenty-seven weeks, almost the whole winter.

Fosca adds a proposal: drawing from the tanks only the water of the upper layers, less salty. If a salinity of at most 1.2 g per litre could be guaranteed, the plan would go back to $(9;21)$, with cost 72. Romilda encourages her to work out how much the extra measurement needed to give that guarantee would cost: if it cost less than 3 units a week, it would pay.

## What remains {#bilancio}

A mixture problem is written with linear constraints, even when a limit on concentration seems to be a ratio: it is enough to multiply by the total quantity. The minimum of the cost lies at a vertex, and a combination of the active constraints with positive multipliers certifies it; the multipliers are marginal prices. When a coefficient is uncertain, interval arithmetic shows whether the optimal plan is still admissible, and the protected plan is obtained by writing the constraint for the worst case. The difference between the two costs is the price of safety, to be compared with the cost of reducing the uncertainty. The council approves the protected plan and the programme of measurements proposed by Fosca.

## Check questions {#controllo}

::: esercizio A more severe limit [avanzato]
If the salt limit fell to 0.4 g per litre, with the salinity of Marora equal to 1.2, what would be the cheapest mixture for 30 m³? Does it respect the capacity of Solten?
>>> soluzione
The constraint becomes $0.8x\le0.2y$, that is $y\ge4x$. With $x+y=30$: $x=6$, $y=24$, cost $6+72=78$. Solten supplies at most 25, so $y=24$ is admissible.
:::

::: esercizio The certificate of the severe limit [avanzato]
For the problem of the previous exercise, find the multipliers of the request and of the salt that certify the minimum cost.
>>> soluzione
With $p\,(x+y)+q\,(y-4x)$ we ask for $p-4q=1$ and $p+q=3$: $q=0.4$, $p=2.6$. The bound is $2.6\cdot30=78$.
:::

::: esercizio The concentration as an interval [avanzato]
For the plan $(8;22)$ and a salinity of Marora between 1.0 and 1.4 g per litre, work out the interval of the concentration of the mixture. Is the plan protected?
>>> soluzione
$(8s+4.4)/30$ with $s$ between 1.0 and 1.4: between $12.4/30\approx0.41$ and $15.6/30=0.52$. In the worst case it exceeds 0.5, and the plan is left exposed: indeed $22<3\cdot8=24$.
:::

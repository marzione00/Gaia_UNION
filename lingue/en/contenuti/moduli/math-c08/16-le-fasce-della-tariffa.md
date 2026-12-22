---
id: m16
titolo: The bands of the tariff
sottotitolo: [sottotitolo] In front of the greenhouses abandoned because the energy cost more than the harvest, the colony’s assembly discusses the energy tariff; three piecewise functions, flat, increasing by bands and decreasing by bands, give different bills to families and greenhouses, and the constraint of covering the costs ties the choices together
tipo: societa
livello: base
minuti: 30
luogo: sito:serre-abbandonate
concetti: piecewise-defined functions; increase and decrease; inverse function; constrained optimisation
fonti: [fonti] Matematica di base, course book, chapter “Funzioni”, paragraphs “Funzioni definite a tratti”, “Crescita, simmetrie e trasformazioni” and “Iniettività, suriettività e possibilità di invertire”; the consumption figures and the prices are invented
---
## [tit] The greenhouses of Tenmo {#tenmo}

The Domus vitreae Tenmo were abandoned eighteen years ago, after a parasitic fungus had destroyed three harvests in a row. There was another reason too: with {{flux|2}} times the light that the Earth receives from the Sun, the crops needed lamps, and the energy of the lamps cost more than the harvest was worth. Among the broken frames a few cultivated plants still grow, gone wild.

Now {{colonia}} wants to build new greenhouses, and the assembly has to decide the energy tariff. Ginevra Salimbeni has prepared the numbers, and Benedetta Marangoni has obtained permission for the class to attend the discussion. Ilvari also takes part in the meeting, because the tariff decided for the colony will be the reference for that of the village.

## [tit] The assembly’s numbers {#numeri}

Ginevra simplifies the colony into two types of users. There are 60 families, which consume on average 8 kWh a day each, and there will be the new greenhouses, which will consume about 300. Producing and distributing the energy costs the colony 0.25 credits per kilowatt-hour, and the tariff must cover this cost: the total consumption is $60\cdot8+300=780$ kWh a day, and the takings must reach $780\cdot0.25=195$ credits a day.

## [tit] Three tariffs {#tariffe}

**The flat tariff.** Each kilowatt-hour costs 0.25 credits, and the daily bill is $C(E)=0.25\,E$. A family pays 2 credits a day, the greenhouses 75. The function is linear, and the average price, $C(E)/E$, is 0.25 for everyone.

**The tariff increasing by bands.** The first 10 kWh of each user cost 0.15 credits, the following ones 0.30:
$$C(E)=\begin{cases}0.15\,E & 0\le E\le10,\\ 1.5+0.30\,(E-10) & E>10.\end{cases}$$
The two pieces join at $(10;1.5)$, and the graph is a broken line, steeper after the join. A family pays $0.15\cdot8=1.2$ credits, the greenhouses $1.5+0.30\cdot290=88.5$. The average price grows with consumption: whoever consumes little pays little for each kilowatt-hour.

**The tariff decreasing by bands.** The first 50 kWh cost 0.30 credits, the following ones 0.20:
$$C(E)=\begin{cases}0.30\,E & 0\le E\le50,\\ 15+0.20\,(E-50) & E>50.\end{cases}$$
A family pays 2.4 credits, the greenhouses $15+0.20\cdot250=65$. The average price decreases with consumption, and large consumers are favoured.

Tobia Ranuzzi notes that all three functions are increasing: in every tariff whoever consumes more pays more. What changes is the gradient of the pieces, that is the price of the last kilowatt-hour consumed, and with it the distribution of the cost among the users.

## [tit] The constraint of the costs {#vincolo}

Ginevra checks the takings. The flat tariff brings in $60\cdot2+75=195$ credits, exactly the cost. The increasing tariff brings in $60\cdot1.2+88.5=160.5$ credits, with a shortfall of 34.5. The decreasing tariff brings in $60\cdot2.4+65=209$, with a surplus of 14.

To balance the increasing tariff without changing the first band, the price of the second has to be raised. The families stay below 10 kWh and still pay 72 credits in all; the greenhouses must cover the remaining 123. From the condition $1.5+290\,p=123$ we obtain $p\approx0.42$ credits per kilowatt-hour. With this tariff the greenhouses would pay 123 credits a day, 64% more than with the flat tariff.

## [tit] The average price {#medio}

Tobia wants to understand why the increasing tariff favours those who consume little, and works out the average price, that is the bill divided by the consumption. For $0<E\le10$ the average price is constant, 0.15 credits. For $E>10$ it is
$$\frac{C(E)}E=\frac{1.5+0.30\,(E-10)}E=0.30-\frac{1.5}E.$$
The graph of this piece is that of the reciprocal $1/E$, stretched by a factor of 1.5, reflected in the horizontal axis and translated upwards by 0.30. The average price grows with consumption and approaches 0.30 without reaching it: the line of height 0.30 is an asymptote. At 300 kWh, the consumption of the greenhouses, it is $0.30-0.005=0.295$ credits.

For the decreasing tariff the same calculation gives, above 50 kWh, $0.20+5/E$: a reciprocal translated upwards, which falls towards 0.20. The two curves of the average price move in opposite directions, and show at a glance who is favoured by each tariff.

## [tit] The discussion {#discussione}

A member of the assembly defends the increasing tariff: it protects families, and rewards those who save. Ruggero Tassinari recalls the Domus vitreae Tenmo: a tariff that makes the greenhouses pay almost two thirds more risks closing them again, and the food they produce is needed by everyone. Ilvari remarks that the cost of the greenhouses falls on the families in any case, through the price of food: moving it from the bill to the market changes the route of the cost and leaves unchanged who pays it in the end.

Benedetta points out to the class that mathematics has made three things clear. Each tariff is a piecewise function, and the gradient of each piece says how much one more kilowatt-hour costs. The constraint of covering the costs ties the choices together: lowering the price for someone means raising it for someone else. The bills of each user are worked out for each tariff, before voting. The choice between the tariffs, on the other hand, depends on what the assembly considers fair, and mathematics leaves it to people.

## The decision {#decisione}

The assembly votes for a mixed solution. The families will have the increasing tariff, with the first band at 0.15 credits and the second at 0.30. The greenhouses will have a flat tariff at 0.25 credits, considered a common cost, because their produce feeds the whole colony. Ginevra works out the takings again: $72+75=147$ credits, with a shortfall of 48, which the assembly decides to cover with a fixed contribution of 0.8 credits a day from each family. Tobia checks: $60\cdot0.8=48$.

## What remains {#bilancio}

A tariff by bands is a piecewise function, increasing, with different gradients; the average price grows with consumption in increasing tariffs and decreases in decreasing ones. The constraint of covering the costs turns the choice of the tariff into a problem with an equation: once some prices are fixed, the others are determined. The average price of the increasing tariff is a reflected and translated reciprocal, which rises towards an asymptote. Mathematics works out the consequences of each choice for each user, and leaves to the assembly the judgement on what is fair.

## Check questions {#controllo}

::: esercizio [blocco] A bill by bands [base]
With the increasing tariff, how much does a family that consumes 15 kWh in one day pay?
>>> soluzione
The consumption exceeds 10: $1.5+0.30\cdot5=3$ credits.
:::

::: esercizio [tit] The average price [base]
Work out the average price per kilowatt-hour of the greenhouses with the initial increasing tariff and with the decreasing one.
>>> soluzione
Increasing tariff: $88.5/300=0.295$ credits. Decreasing tariff: $65/300\approx0.217$ credits.
:::

::: esercizio [blocco] How much energy with 3 credits [base]
With the decreasing tariff, how much energy does a family buy with 3 credits a day?
>>> soluzione
3 credits lie below the join, which is at 15: $0.30\,E=3$ gives $E=10$ kWh.
:::

::: esercizio [blocco] The average price for a family [base]
With the increasing tariff, work out the average price per kilowatt-hour for a consumption of 20 kWh.
>>> soluzione
Above 10 kWh the average price is $0.30-1.5/E$: with $E=20$ it is $0.30-0.075=0.225$ credits. Check: the bill is $1.5+0.30\cdot10=4.5$ credits, and $4.5/20=0.225$.
:::

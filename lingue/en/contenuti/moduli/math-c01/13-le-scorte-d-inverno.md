---
id: m13
titolo: The winter stores
sottotitolo: Case of the colony discussed at the water ice mine, where winter reduces production precisely when consumption stays the same, to compare three plans with compound percentage variations, declare the domain of the model and choose taking the constraints into account
tipo: caso
livello: approfondisci
minuti: 40
luogo: sito:miniera
concetti: percentages and successive changes; function as dependence; expressions and domain; approximation and error
fonti: Matematica di base, course book, chapter “Language and mathematical reasoning”, paragraphs “Percentages and successive variations”, “A quantity that depends on another” and “Expressions, domain and transformations”; the data on production and consumption are invented
c-inv: year/4
c-pw: 12*0.65
c-def: (10-pw)*inv
c-mo: inv/30
c-sub: 0.98^mo
c-st: def/sub
c-pa: pw*1.2
c-defa: (10-pa)*inv
c-defb: (9-pw)*inv
c-net: pa-9
c-rec: 100*(1/0.65-1)
c-ab: 100*(1-0.65*1.2)
---
## The mine and the winter {#miniera}

At the Fodina Marse six people extract water ice, and a rover carries the load to {{colonia}}, a kilometre and a half away. With a gravity of {{g|2}} m/s² the rover easily transports loads that on the Earth would weigh a third more, while winter poses another problem: in the cold the cutters jam more often, the shifts get shorter and production falls. Severina Locatelli has to prepare the plan of the water supplies for next winter, and she discusses it with Cristoforo Zanardi, today a grower at the greenhouses, who ran the mine for ten years, and with Dario Pescarolo, who acts as secretary.

The data that Severina brings are simple and rounded. In normal conditions the mine produces 12 tonnes of water a day. The colony consumes 10. Winter lasts about a quarter of the year of the planet, that is, about {{inv|0}} Earth days, and in winter production falls by 35%.

## The deficit {#deficit}

A decrease of 35% multiplies production by $1-0.35=0.65$:
$$12\cdot0.65={{pw|1}}\ \text{t per day}.$$
With a consumption of 10 t a day, every winter day about $10-{{pw|1}}$ tonnes are missing, and in the whole season the deficit is about
$$(10-{{pw|1}})\cdot{{inv|0}}\approx{{def|0}}\ \text{t}.$$
The reserve accumulated in autumn must cover this deficit. There is, however, a complication: stored ice sublimates slowly, because the air is very dry, and the stores lose about 2% of the reserve a month. The monthly losses compound like successive percentage variations. Over about {{mo|1}} months of winter the reserve is multiplied by 0.98 raised to {{mo|1}}, that is, by about {{sub|3}}, and so the initial reserve must be about ${{def|0}}/{{sub|3}}\approx{{st|0}}$ t. Simply adding the losses, about $3\cdot2\%=6\%$, would give a similar result, because the percentages are small; with large percentages or with many months the error would grow.

## Three plans {#piani}

Cristoforo and Severina propose three plans.

**Plan A: one more shift.** In winter a shift is added, and winter production grows by 20%. Careful: the 20% is calculated on production already reduced, and so the shift brings production to ${{pw|1}}\cdot1.2\approx{{pa|2}}$ t a day. With respect to normal production, the fall is still {{ab|0}}%: an increase of 20% after a fall of 35% recovers less than half of the loss. To go back to 12 t a day an increase of about {{rec|0}}% would be needed. With plan A the winter deficit goes down to about {{defa|0}} t.

**Plan B: rationing.** Consumption is reduced by 10%, from 10 to 9 t a day, giving up part of the water of the greenhouses and washing the filters with recycled water. The deficit goes down to about {{defb|0}} t.

**Plan C: both measures.** With the additional shift and rationing, winter production, {{pa|2}} t a day, exceeds consumption, 9 t a day, by about {{net|2}} t a day. The reserve would serve only as a margin against breakdowns.

## The domain of the model {#dominio}

Dario sums up the calculations in a function: the reserve $S(t)$ after $t$ winter days, starting from an initial reserve $S_0$, with daily production $p$ and consumption $c$, neglecting sublimation, is
$$S(t)=S_0-(c-p)\,t.$$
Severina asks him for the domain. The formula makes sense for $0\le t\le{{inv|0}}$, that is, during the winter, and only as long as $S(t)\ge0$: a negative reserve has no physical meaning, and the day on which the formula would give a negative value is the day on which the colony runs out of water. Outside that interval the formula goes on giving numbers, and describes nothing any more.

With plan B and an initial reserve of 80 t, for example, $S(t)=80-1.2\,t$ vanishes for $t\approx67$ days, before the end of the winter: plan B on its own requires a larger initial reserve. The domain, in this case, contains the most important information of the model.

## A plan for every winter {#inverni}

Dario points out that the length of the winter changes from one year to another: the seasons of the planet depend on the orbit and on the tilt of the axis, and the intense cold may begin earlier or end later. Severina proposes writing the deficit as a function of the length of the winter, $D(n)=(c-p)\,n$, where $n$ is the number of days of intense cold, $c$ the consumption and $p$ the winter production. For the central plan, with $c-p$ about equal to $10-{{pw|1}}$ tonnes a day, every additional day of winter adds about $10-{{pw|1}}$ tonnes to the deficit. The function is linear: doubling the length doubles the deficit.

Written in this way, the function answers questions that the calculation with a single number left open. With a reserve of 250 tonnes, how many days of winter can be faced with the central plan? It is enough to solve $D(n)\le250$, that is, $n\le250/(10-{{pw|1}})$. A function turns a calculation into a tool, and the domain, $n\ge0$ and $n$ at most equal to the length of the year, reminds us of which winters it makes sense to speak.

## The uncertainty of the data {#incertezza}

Severina’s numbers are rounded. Normal production may vary between 11 and 13 t a day, the winter fall between 30% and 40%, consumption by a few tonnes depending on the activities. Cristoforo proposes doing the calculation of plan A again in the worst case: production 11 t, fall of 40%, consumption 10.5 t. Winter production with the additional shift becomes $11\cdot0.6\cdot1.2\approx7.9$ t a day, and the deficit about $(10.5-7.9)\cdot{{inv|0}}$ t, much more than in the central case. A robust plan must also stand up to the unfavourable case, or else provide a margin.

## The choice {#scelta}

No calculation chooses on its own. Plan A requires the six miners to work an additional shift for the whole winter, with the cold and tiredness that increase breakdowns. Plan B asks the whole colony for a sacrifice and reduces the production of the greenhouses. Plan C distributes the burden, and leaves a margin. The council of the colony chooses a version of plan C with rationing reduced to 5%, and asks for an initial reserve calculated on the worst case. Dario puts Cristoforo’s observation in the minutes: percentages must always be referred to the quantity on which they are calculated, and a “plus 20%” after a “minus 35%” does not balance the accounts.

## Check questions {#controllo}

::: esercizio The additional shift [medio]
After a fall of 35%, what percentage increase brings production back to its initial value? Why is it greater than 35%?
>>> soluzione
A factor $1/0.65\approx1.54$ is needed, that is, an increase of about {{rec|0}}%. The increase is calculated on the reduced production, which is smaller than the initial one, and so to recover the same quantity of tonnes a higher percentage is needed.
:::

::: esercizio The day without water [medio]
With an initial reserve of 120 t, a production of 8 t a day and a consumption of 10 t a day, after how many days does the reserve run out? What is the domain of the function $S(t)$?
>>> soluzione
$S(t)=120-2t$ vanishes for $t=60$. The useful domain is $0\le t\le60$, and beyond that day the formula would give negative values without meaning. If the winter lasts more than 60 days, the plan is not sufficient.
:::

::: esercizio Losses that compound [avanzato]
A reserve loses 5% a month. What fraction of it remains after 6 months? What error is made by adding the percentages?
>>> soluzione
What remains is $0.95^6\approx0.735$, that is, about 73.5%. Adding the percentages we would say that 70% remains: the error is about 3.5 percentage points, and grows with the number of months, because every loss is applied to a reserve already reduced.
:::

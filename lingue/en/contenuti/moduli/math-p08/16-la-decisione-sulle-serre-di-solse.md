---
id: m16
titolo: The decision on the Solse greenhouses
sottotitolo: The choices of a community that relies on an iterative model and on the calculations of a machine; a fungus that dies out or settles according to a parameter close to a threshold, an ill-conditioned decision, two real cases in which small rounding errors had great consequences, and the public checking of calculations
tipo: societa
livello: base
minuti: 35
luogo: sito:serre-abbandonate
concetti: logistic map; bifurcations; conditioning; rounding and finite precision; certified intervals
fonti: Matematica di base, course book, advanced topic P08 “Iterazioni, stabilità e precisione numerica”, paragraphs “La parabola logistica e i suoi equilibri”, “Condizionamento: quanto cambia la soluzione se cambia il dato” and “Newton per la radice quadrata: una prova completa”; United States General Accounting Office, “Patriot Missile Defense: Software Problem Led to System Failure at Dhahran, Saudi Arabia”, report GAO/IMTEC-92-26 (1992); D. N. Arnold, “The Patriot Missile Failure”, University of Minnesota; Wikipedia, entry “Vancouver Stock Exchange”; the model of the fungus and the discussion are invented
---
## Greenhouses to be reopened {#serre}

The Solse greenhouses were abandoned years ago, after a parasitic fungus had destroyed three harvests in a row. The light of the star was enough for the crops, but the water came from the colony {{colonia}}, and after the lost harvests the community decided to concentrate it elsewhere. Among the broken frames some of the plants grown then still grow, gone wild. Today the colony’s assembly is discussing whether to reopen them, and Ausilia Bertoglio, a grower from the Vapa greenhouses, has asked Benvenuta Lazzarotto’s school to help it understand what the model prepared by the biologists says.

## A model for the fungus {#modello}

The model follows the fraction $i$ of infected plants from one season to another with the logistic map,
$$i_{n+1}=R\,i_n(1-i_n),$$
where $R$ indicates how many new plants are infected, on average, by each diseased plant at the beginning of the epidemic. Soravi, a student who comes from the {{villaggio}}, recognises the model of the pollinators of the Vapa greenhouses. Benvenuta recalls its behaviour: for $R<1$ every infection dies out, because $i_{n+1}<R\,i_n$; for $R$ between 1 and 3 the infection settles on the fraction $1-1/R$. The value $R=1$ is a threshold: on one side the fungus disappears, on the other it stays.

The biologists have estimated $R$ from the records of the lost harvests and from laboratory tests, and the result is $R=1.02$, with an uncertainty of about $0.08$. Soravi does the sums. With $R=0.94$ the fungus dies out; with $R=1.10$ it settles on about 9 per cent of the plants; with $R=1.02$ on about 2 per cent, but it takes a very large number of seasons to get there, because near the threshold the derivative at the fixed point is almost 1.

## An ill-conditioned decision {#soglia}

Benvenuta explains to the assembly that the question “will the fungus stay?” is ill conditioned. The datum, $R$, is known with an uncertainty that crosses the threshold, and a small change in the datum changes the answer completely. No more precise calculation can resolve the doubt: better data are needed, or a decision that does not depend on the side of the threshold on which the true value falls.

Ausilia proposes the second road. The biologists know that reducing the humidity under the membranes slows the spread of the spores and lowers $R$ by about 30 per cent. With this measure the estimated value falls to about $0.71$, and even the most unfavourable value compatible with the data, about $0.77$, stays far from the threshold. The decision becomes well conditioned: whatever the true value within the uncertainty, the fungus dies out. Benvenuta observes that often the best choice modifies the problem, instead of asking the numbers for a precision that they cannot give.

## Two errors that changed history {#casi}

Romualdo Pezzimenti, the computer technician, steps in with two real cases, to recall that even the simplest calculations, carried out by a machine, can deceive a community.

In January 1982 the Vancouver stock exchange, in Canada, introduced a new index, set initially at 1000 and updated after every trade, about three thousand times a day. At every update the value was truncated at the third decimal place instead of being rounded. Every truncation took away on average less than one thousandth, but the loss accumulated, about 25 points a month. In November 1983, after twenty-two months, the index stood at about 525 points; recalculated correctly, it was about 1099. For almost two years investors had read a falling market that in reality was growing.

The second case was tragic. On 25 February 1991, at Dhahran, in Saudi Arabia, a battery of Patriot missiles failed to intercept a Scud missile, which struck a barracks and killed 28 American soldiers. The report of the auditing office of the United States Congress attributed the failure to a precision problem in the software. The internal clock counted time in tenths of a second, and the program converted it into seconds by multiplying by one tenth, a number that in base 2 has infinitely many digits and that was stored with 24 binary digits. The error, about a tenth of a millionth for every tenth of a second, had grown after more than a hundred hours of continuous operation to about a third of a second, a time in which a Scud covers more than half a kilometre. The system looked for the target at the wrong point. A corrected version of the software had been prepared, but it arrived at Dhahran the following day.

Soravi notes that in both cases the error of every single operation was minuscule, and that what made it serious was repetition: thousands of updates a day, millions of tenths of a second. It is the same mechanism as that of iterations, in which the effect of a step depends on all those that precede it.

## Who checks the calculations {#controllo-pubblico}

The assembly discusses how to avoid similar errors in the colony’s decisions. Benvenuta proposes three rules. The first: every number used for deciding should be accompanied by its uncertainty and, when possible, by a certified interval, like those obtained with Newton for roots, built with outward rounding. The second: programs and data must be open to consultation, so that someone other than those who wrote them can repeat the calculations. The third: decisions close to a threshold should be recognised as such, and handled with caution or with measures that move away from the threshold.

Ausilia adds a concern: many members of the community do not know how to read a model, and have to trust those who present it. Benvenuta answers that precisely for this reason the way of communicating counts as much as the calculation: saying that the fungus “will stay” or “will disappear” hides the uncertainty, while saying that the estimated value lies right on the threshold, and that with reduced humidity it moves away from it, allows everyone to take part in the choice.

The assembly approves the reopening of two greenhouses, with reduced humidity and a check on the fungus at every season.

## What remains {#bilancio}

The model of the fungus shows that a decision taken close to a threshold is ill conditioned, and that the soundest choice often modifies the problem instead of refining the calculation. The cases of Vancouver and Dhahran show that minuscule errors, repeated millions of times, may have serious economic and human consequences. A community that relies on calculations needs declared uncertainties, programs that can be checked and a communication that allows everyone to understand on what basis decisions are taken.

## Check questions {#controllo}

::: esercizio The equilibrium of the infection [base]
With $R=1.25$, on what fraction of infected plants does the model settle?
>>> soluzione
$1-1/1.25=0.2$: 20 per cent of the plants.
:::

::: esercizio The measure against humidity [base]
If reducing the humidity lowers $R$ by 30 per cent, what maximum value of $R$ before the measure guarantees that the fungus dies out?
>>> soluzione
We need $0.7\,R<1$, that is $R<1/0.7\approx1.43$.
:::

::: esercizio The error of the clock [medio]
A tenth stored with an error of $9.5\cdot10^{-8}$ is multiplied by the number of tenths of a second that have passed in 100 hours. What error accumulates?
>>> soluzione
In 100 hours there are $100\cdot3600\cdot10=3.6\cdot10^6$ tenths of a second, and the error is $3.6\cdot10^6\cdot9.5\cdot10^{-8}\approx0.34$ seconds.
:::

::: esercizio A truncated index [medio]
An index is truncated at the third decimal place after every update, losing on average half a thousandth each time. With 2000 updates a day, how much does it lose in 20 days of trading?
>>> soluzione
$0.0005\cdot2000\cdot20=20$ points, without any single update having been wrong by more than one thousandth.
:::

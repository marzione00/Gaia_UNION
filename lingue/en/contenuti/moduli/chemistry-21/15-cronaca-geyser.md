---
id: m15
titolo: The week of the milky pool
sottotitolo: A chronicle of the colony after an eruption, read with alkalinity and with the titration curve
tipo: cronaca
livello: applica
minuti: 30
luogo: sito:faro
concetti: neutralisation and stoichiometry; strong acids and bases; carbonate equilibria and precipitation of limestone; pH and pOH; salts that change pH
fonti: Book of the galaxy, chapters “Acids, bases and pH” and “Buffer solutions”; D. K. Nordstrom, R. B. McCleskey, J. W. Ball, Applied Geochemistry 24 (2009) 191-207, on the formation of acid-sulfate waters; the bulletin is invented
c-vp: 800000
c-alk: 0.002
c-nalk: vp*alk
c-inp: 1200
c-tex: nalk/inp
c-exc: 2*inp-nalk
c-hx: exc/vp
c-phx: -log10(hx)
c-vm3: vp/1000
---
## Bulletin of {{colonia}}, first day {#giorno1}

At 6.40 in the morning, colony time, the lesser geyser downstream of the lighthouse had the longest eruption ever recorded: eleven minutes, with a column of steam visible from the landing place. No damage to the structures. The lighthouse team reports that, after the eruption, a new steam vent opened on the side of the hill, some fifty metres from the Lower Pool, the natural pool that the colony uses to wash the equipment of the mines. The steam smells of rotten eggs.

## Second day {#giorno2}

The Lower Pool has changed its appearance. The water, which is usually clear and pale blue, has become milky. The chemist Hana Rautio has measured the pH: 7.9, only a little lower than usual, which is 8.4. Yesterday evening’s measurements gave 8.2. The pool remains usable, but the mine teams are asked to wear gloves.

*Note for the student.* The smell of the new vent is that of hydrogen sulfide. In contact with dissolved oxygen the hydrogen sulfide is oxidised partly to elemental sulfur, which forms very fine particles suspended in the water and makes it milky, and partly, through successive steps in which micro-organisms also take part, to sulfuric acid. It is the same process that, on a longer scale, produces the acid-sulfate waters described in the register of the springs.

## Third day {#giorno3}

This morning the pH of the Lower Pool was 3.2. The colony’s Council has closed the pool. Many colonists ask how it is possible for the pH to have fallen by half a unit in one day and by almost five units in the following night. Hana Rautio has promised an explanation for the next bulletin.

## Fourth day: the explanation {#giorno4}

Hana Rautio writes for the bulletin.

“The Lower Pool contains about {{vm3|0}} cubic metres of water. Like all the waters of the geyser family, it is weakly basic because it contains hydrogencarbonate ions: about two millimoles per litre. This hydrogencarbonate is a base, and the set of bases present in a water, able to neutralise a strong acid, is called alkalinity. In the whole pool the alkalinity corresponds to about {{nalk|0}} moles of base.

The measurements at the new vent indicate that sulfuric acid is entering the pool in a quantity equivalent to about {{inp|0}} moles of hydronium ion per day. As long as there is hydrogencarbonate, every proton that enters is captured:

$$\mathrm{HCO_3^-} + \mathrm{H_3O^+} \rightarrow \mathrm{CO_2} + 2\,\mathrm{H_2O} .$$

The pH falls slowly, because the ratio between hydrogencarbonate and carbon dioxide changes little: it is what happens in a buffer solution, as the chapter [Buffer solutions](unit:chemistry-22#tampone) of the book explains. After about {{tex|1}} days of inflow, however, the alkalinity has run out. From that moment every extra proton stays free, and since very few of them were left in the water, a few hundred moles are enough to bring the pH down by several units. It is the same jump that is observed at the equivalence point of a titration, discussed in the section [Acid–base titrations](unit:chemistry-22#titolazioni).

At the end of the second day of inflow the excess acid is about {{exc|0}} moles, spread over {{vm3|0}} cubic metres: a concentration of about {{hx}} moles per litre, that is, a pH of about {{phx|1}}. It is close to the measured value, 3.2; the small difference falls within the uncertainty of the estimate of the inflow.”

## Fifth day {#giorno5}

The Council has discussed three proposals. The first, emptying the pool, was rejected: the pool would fill again with the same acidic water. The second, adding lime, was judged useful only as a temporary measure, because the inflow of acid continues and the lime would have to be added every day. The third, diverting the rivulet that descends from the new steam vent towards the limestone gravel channel built for the water of the abandoned mine, was approved. The technician Davide Orsini warns that the channel will have to be checked more often, because the extra acid will consume the limestone faster.

## Eighth day {#giorno8}

The rivulet was diverted yesterday evening. The pH of the Lower Pool has risen again to 4.1 thanks to the lime added during the night and to the clean water of the greater geyser. The pool will stay closed until the pH goes back above 7 for three days in a row. The Council thanks the lighthouse team, which reported the new vent in time.

## How alkalinity is measured {#misura}

The bulletin of the following week published, at the request of many colonists, the method with which Hana measures the alkalinity of the pools. A known volume of sample is taken, for example a hundred millilitres, and a solution of hydrochloric acid of known concentration is added to it drop by drop, stirring and following the pH with a glass electrode. At the beginning the pH falls slowly, because the acid turns the hydrogencarbonate into carbon dioxide. When almost all the hydrogencarbonate has been consumed the pH plunges, and the titration is stopped by convention at pH 4.5, where the bases of the sample have been neutralised. The volume of acid used, multiplied by its concentration and divided by the volume of the sample, gives the alkalinity in moles per litre.

Without a pH meter one uses an indicator that changes around that value, for example bromocresol green, and stops the addition at the colour change. The measurement takes a few minutes and a minimum of equipment, and makes it possible to know in advance how much more acid a pool can receive.

## What the chronicle teaches {#lezione}

The week of the milky pool contains in miniature two ideas of the chemistry of waters. The first is alkalinity: a water resists an acid as long as it has bases to consume, and the quantity of those bases counts more than its initial pH. A water with a pH of 8.4 and little alkalinity collapses before a water with a pH of 7.5 and a great deal of alkalinity. The second is the shape of the curve: the pH of a water that receives acid falls little for a long time and then plunges. Anyone who watches only the pH, neglecting the alkalinity, has the impression that the disaster comes all of a sudden; anyone who measures the alkalinity can foresee it.

## Check questions {#controllo}

::: esercizio The day of the collapse [base]
With an inflow of {{inp|0}} moles of hydronium ion per day and an alkalinity of {{nalk|0}} moles, after how long does the pool lose its ability to neutralise the acid? How long would it have resisted with an alkalinity of 5 millimoles per litre?
>>> soluzione
After ${{nalk|0}}/{{inp|0}} \approx {{tex|1}}$ days. With 5 millimoles per litre the alkalinity would be 4000 moles and the pool would have resisted for about 3.3 days.
:::

::: esercizio pH and alkalinity [medio]
Two pools have the same volume. The first has a pH of 8.4 and an alkalinity of 0.5 millimoles per litre, the second a pH of 7.6 and an alkalinity of 3 millimoles per litre. Which resists longer against the same inflow of strong acid? Why is the initial pH not enough to decide?
>>> soluzione
The second, which contains six times more base. The initial pH says in what ratio the forms of the hydrogencarbonate and carbon dioxide pair are found, while the resistance to acid depends on the total quantity of base present, that is, on the alkalinity.
:::

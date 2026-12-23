---
id: m09
titolo: The air on the mountain
sottotitolo: The story of the experiment with which in 1648 Pascal’s brother-in-law carried a tube of mercury to the top of the Puy de Dôme and proved that air has weight, repeated on a small scale by a student with a bottle barometer at the top of the monolith near the colony
tipo: scoperta
livello: base
minuti: 35
luogo: raro:inselberg
concetti: atmospheric pressure; manometers and barometers; Stevin's law; absolute and gauge pressure
fonti: Book of the galaxy, chapter “Fluids and pressure”, paragraph “Manometers and barometers”; B. Pascal, Récit de la grande expérience de l’équilibre des liqueurs (Paris, 1648); letter from F. Périer to B. Pascal of 22 September 1648
c-ra: pPa*(co2*0.044+(1-co2)*0.028)/(8.314*T)
c-dp: pPa*(co2*0.044+(1-co2)*0.028)/(8.314*T)*g*30
c-dh: pPa*(co2*0.044+(1-co2)*0.028)/(8.314*T)*g*30/(1000*g)*100
c-dm: pPa*(co2*0.044+(1-co2)*0.028)/(8.314*T)*g*30/(13534*g)*1000
c-de: 1.225*9.81*30/(13534*9.81)*1000
---
## The monolith {#monolite}

Half an hour’s walk from {{colonia}}, on the alluvial plain, rises a monolith of dark rock, about thirty metres tall, with steep walls on one side and a slope of boulders on the other, by which it is possible to climb to the top. One morning Jonah Petrakis climbs it with a glass bottle closed by a pierced stopper, a small U-tube full of coloured water and a ruler. He wants to repeat, on a small scale, one of the most famous experiments in the history of physics.

## The problem of the vacuum {#vuoto}

In the middle of the seventeenth century the question was open. In 1644 Evangelista Torricelli had shown that in a tube turned upside down mercury descends to about 76 centimetres, leaving above itself an empty space, and had proposed that the column was supported by the weight of the air. But many philosophers denied that a vacuum could exist, and attributed the phenomenon to a force inside the tube, or to nature’s “fear of the vacuum”, which would prevent the mercury from descending beyond a certain limit.

Blaise Pascal, in Paris, was looking for an experiment that would distinguish between the two explanations. If the column is supported by the weight of the air, he reasoned, on climbing a mountain, where less air remains above us, the column of mercury should drop; if it is supported by a fear of the vacuum, the mountain should make no difference. Pascal, whose health was frail, wrote in November 1647 to his brother-in-law, Florin Périer, who lived in Clermont, in Auvergne, at the foot of an extinct volcano almost one thousand five hundred metres high, the Puy de Dôme, and asked him to carry out the measurement.

## The great experiment {#esperienza}

Périer carried it out on 19 September 1648. In the morning, in the garden of the convent of the Minims, in the lower part of Clermont, he filled two equal tubes with mercury and measured the height of the two columns: they were identical, about 26 inches and 3 and a half lines, in the French units of the time, a little more than 71 centimetres. He left one of the tubes in the garden, entrusted to a friar who was to watch it all day, and with some witnesses carried the other to the top of the mountain, about a thousand metres higher up. Up there the column was a little more than 23 inches tall, about 63 centimetres: more than 8 centimetres less. During the descent, halfway down, the column was of intermediate height. Back at the convent, Périer found the tube left in the garden unchanged.

The control was essential. The tube left below showed that the difference did not depend on a change in the weather during the day; the intermediate measurements showed that the column dropped progressively on the way up. Pascal published the account by the end of the year, and drew the conclusion from it: air has weight, and the pressure that it exerts decreases with height. Informed of the result, Pascal repeated the measurement in Paris, at the top of a tower of about fifty metres, and found there too a difference that was small but measurable.

The experiment of the Puy de Dôme is often cited as one of the first examples of a crucial experiment, designed in advance to decide between two competing hypotheses, with a control group and repeated measurements.

## The bottle barometer {#bottiglia}

Jonah does not have a tube of mercury, and on the monolith thirty metres of difference in height are little compared with the thousand of the Puy de Dôme. But his bottle is a sensitive instrument. At the foot of the monolith, Jonah closes the bottle with the pierced stopper, in whose hole one arm of the small U-tube is inserted; the other arm is open. The coloured water stands at the same height in the two arms, because the air in the bottle and the outside air are at the same pressure. Then Jonah climbs, keeping the bottle wrapped in a cloth so that the sun does not heat the air in it.

On the way up, the outside air is less and less compressed; the air shut in the bottle keeps the pressure that it had below. The difference pushes the water of the small tube towards the open arm. By Stevin’s law applied to air, thirty metres of difference in height, with the planet’s air at about {{ra|2}} kg/m³, produce a difference in pressure of

$$\Delta p = \rho_\text{air}\, g\, h \approx {{dp|0}}\ \text{Pa},$$

which the water manometer translates into a difference in level of $\Delta p/(\rho_\text{water} g)$, about {{dh|1}} centimetres. At the top, Jonah reads on the ruler a difference in level of a little less than five centimetres. The small deviation from the calculation comes from the air in the bottle, which expands a little as it pushes the water into the small tube, and from the temperature, which at the top is a little lower.

A tube of mercury, over the same difference in height, would have dropped by just {{dm|1}} millimetres, a variation of the same order as the one that Pascal measured on his tower in Paris. The bottle barometer is more sensitive because it uses water, fourteen times less dense than mercury.

## A heavier air {#pesante}

Jonah compares his result with the one that he would obtain on Earth. The same climb of thirty metres, on Earth, would make a tube of mercury drop by about {{de|1}} millimetres. On the planet the effect is larger, although gravity is lower, because the air is denser: two thirds of it is carbon dioxide, and every cubic metre weighs more. With the bottle barometer Jonah has weighed, on a small scale, the same heavy air that makes his water barometers more than twelve metres tall.

## Check questions {#controllo}

::: esercizio The control group [base]
What was the purpose of the tube left in the garden of the convent during Périer’s climb?
>>> soluzione
To rule out that the difference was due to a change in atmospheric pressure during the day, that is to a change in the weather: the tube left below kept the same height.
:::

::: esercizio The cloth on the bottle [medio]
Why does Jonah wrap the bottle in a cloth during the climb? What would happen if the sun heated the air in it?
>>> soluzione
The air shut in the bottle, on being heated, would increase in pressure and would push the water of the small tube in the same direction as the decrease in the outside pressure, falsifying the measurement. The cloth keeps the temperature constant.
:::

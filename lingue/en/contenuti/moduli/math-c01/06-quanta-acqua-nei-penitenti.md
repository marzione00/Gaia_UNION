---
id: m06
titolo: How much water in the penitentes
sottotitolo: Fermi estimate in a field of blades of snow and ice carved by sublimation, to assess how much water they contain with declared hypotheses, units checked step by step and an honest uncertainty on the result
tipo: stima
livello: applica
minuti: 30
luogo: raro:penitenti
concetti: units of measurement and dimensional analysis; approximation and error; function as dependence
fonti: Matematica di base, course book, chapter “Language and mathematical reasoning”, paragraphs “Units of measurement and checking the results” and “A quantity that depends on another”; C. Darwin, Journal of Researches into the Geology and Natural History of the Various Countries Visited by H.M.S. Beagle, 1839, for the penitentes of the Andes
c-vol: 200*120*3/3
c-ma: vol*600/1000
c-lit: ma*1000
c-pg: lit/25
c-wn: ma*1000*g/1000
c-lo: 100*80*2/4*400/1000
c-hi: 300*160*4/2*800/1000
---
## A question from Severina {#domanda}

The Fodina Loten was abandoned eleven years ago, when the vein of water ice ran out, and today the water of {{colonia}} comes almost entirely from the Fodina Marse. Severina Locatelli, who is in charge of the supplies, wants to know how much an emergency reserve might be worth. South of the colony stretches the field of the Paenitentes Zaza: blades of snow and ice up to four and a half metres high, lined up in rows from east to west and tilted towards the midday star. How much water do they contain?

Nobody has measured the field with precision, and a complete measurement would take weeks. Severina asks Tobia Venturelli and Dario Pescarolo for an estimate in an afternoon, with a warning: every hypothesis must be written down, and the result must declare how wrong it may be.

## The hypotheses {#ipotesi}

A Fermi estimate breaks the question down into simpler factors, each estimated with a reasonable hypothesis, and multiplies. Tobia walks along the edge of the field with the rangefinder and Dario takes notes.

1. The field is a rectangle of about 200 m by 120 m. The real shape is irregular, and the rectangle that approximates it has a probable error of a few tens of metres on the sides.
2. The blades have an average height of about 3 m. The highest measures 4.5 m, while many are low, and 3 m is the value that Tobia reads by eye on the nearest row.
3. The blades take up about a third of the volume of the box that contains them: between one blade and another there is air. The value comes from the profile of a row, drawn in the notebook with squares of ten centimetres.
4. The material of the blades is a mixture of compact snow and ice, with an average density of about 600 kg/m³, intermediate between compact snow and pure ice, which has 917 kg/m³.

## The calculation with the units {#calcolo}

The volume of the box is the product of base area and height; the volume of the blades is a third of it:
$$V=200\ \text{m}\cdot120\ \text{m}\cdot3\ \text{m}\cdot\tfrac13\approx{{vol|0}}\ \text{m}^3.$$
Units are multiplied like numbers: metres times metres times metres give cubic metres. The mass is the product of volume and density:
$$m=\rho V\approx600\ \tfrac{\text{kg}}{\text{m}^3}\cdot{{vol|0}}\ \text{m}^3\approx{{ma|0}}\ \text{t}.$$
Here the cubic metres cancel out and the kilograms remain, converted into tonnes by dividing by a thousand. A cubic metre of liquid water weighs a tonne and contains a thousand litres; when the ice is melted the mass stays the same, and so the water that can be obtained is about {{lit}} litres. With a consumption of 25 litres per person per day, a prudent amount for a colony that recycles most of its water, the reserve is worth about {{pg}} person-days.

Checking the units, called dimensional analysis, is the first tool against errors. If Dario had forgotten the height, he would have obtained square metres times kilograms per cubic metre, that is, kilograms per metre: a quantity different from a mass. The wrong result would have revealed itself already from the units, before any comparison with experience.

## How wrong it may be {#incertezza}

Every hypothesis has a margin. Tobia and Dario build a low estimate and a high one, choosing for each factor a pessimistic and an optimistic value: sides of 100 m by 80 m and of 300 m by 160 m, average height of 2 m and of 4 m, filling of a quarter and of a half, density of 400 and of 800 kg/m³. With the low values the mass goes down to about {{lo|0}} t; with the high ones it rises to about {{hi|0}} t.

The interval is wide, almost a factor of fifty between the ends, and this is a result in its turn: it says that the central estimate, about {{ma|0}} t, is reliable only as an order of magnitude, that is, as a power of ten. The ends correspond to the improbable case in which all the hypotheses are wrong in the same direction; usually the errors partly compensate one another, and the true value falls closer to the centre. Severina notes “about ten thousand tonnes, perhaps a few thousand, perhaps some tens of thousands”, and the sentence describes the available knowledge better than a number with five digits.

Approximation is indicated by the symbol $\approx$, which distinguishes an estimated value from an exact equality. Writing that the field contains exactly {{ma|0}} t would be wrong twice: because the estimate is approximate, and because the digits written would suggest a precision that no hypothesis justifies.

## Enlarging a blade {#scala}

Dario asks what would happen if the blades were twice as high, with the same shape. It is a problem of scale, dealt with in the course book: if all the lengths of a figure are multiplied by a factor $k$, the areas are multiplied by $k^2$ and the volumes by $k^3$. With $k=2$ the volume of each blade becomes eight times larger. If, however, the whole field were enlarged with the same shape, the distances between the blades would double too, and the number of blades per square metre would be reduced four times. The total volume per unit of area, in that case, would only double: for the same area of the field and the same relative arrangement of the blades, the mass depends linearly on the average height.

This observation shows that a formula describes a dependence between quantities. The estimated mass is a function of the average height $h$: with the other hypotheses fixed, $m(h)=\rho\cdot A\cdot h\cdot\tfrac13$, where $A$ is the area of the field. Doubling $h$ doubles $m$. A quantity that depends proportionally on another has a straight graph that passes through the origin.

## The weight of a reserve {#peso}

A curiosity closes the afternoon. On the planet gravity is {{g|2}} m/s², and the same mass of {{ma|0}} t weighs about {{wn|0}} kN, that is, less than on the Earth. If the colony had to transport that snow with rovers, the effort of the engines would depend on the weight and on friction, while the water obtained would depend only on the mass. Mass and weight have different units, kilograms and newtons, and confusing them produces errors that dimensional analysis reveals at once.

The first scientific descriptions of the penitentes on the Earth are due to Charles Darwin, who met them in 1835 while crossing the Andes and described them in the account of the voyage of the Beagle. There they grow above 4000 metres, where the air is dry and cold as in this valley.

## The most famous estimate {#fermi}

Estimates of this type bear the name of Enrico Fermi, who practised them with his students and with his colleagues. The most quoted example dates back to 16 July 1945, during the first test of a nuclear device in the desert of New Mexico. Fermi, about sixteen kilometres from the point of the explosion, dropped some small pieces of paper before, during and after the passage of the shock wave, and measured by how much they were displaced. From that displacement, about two and a half metres, he obtained on the spot an energy equivalent to about ten thousand tonnes of TNT. The later analyses, with accurate instruments, gave a value about twice as large. For an estimate made in a few seconds with a handful of paper, an error of a factor of two is a success.

The method works because the errors of the different factors tend to compensate one another, and because an honest estimate declares its own hypotheses, which others can check and improve. Severina asks Dario to add to the report a table with the four hypotheses, the value chosen and the plausible interval of each: those who read the report in a year’s time will know where to start from for a real measurement.

## Check questions {#controllo}

::: esercizio The units of the estimate [base]
What unit does an estimate of mass written as “area of the field times density” produce? What is missing to obtain a mass?
>>> soluzione
Square metres times kilograms per cubic metre give kilograms per metre. A factor with the dimensions of a length is missing, the average height of the blades. A result with the wrong units is wrong even if the numbers are plausible.
:::

::: esercizio The scale factor [medio]
A model of a blade, on a scale of 1:10, has a volume of 1.5 litres. What volume does the real blade have? What is the ratio of the surfaces exposed to the light?
>>> soluzione
The lengths are in the ratio 10, the volumes in the ratio $10^3=1000$: the real blade has 1500 litres, that is, 1.5 m³. The surfaces are in the ratio $10^2=100$. Those who multiply the volume by 10 apply to cubic quantities the factor of the lengths.
:::

::: esercizio Rounding sensibly [medio]
The calculation of the central estimate gives {{ma|0}} t with hypotheses each uncertain by up to a factor of two. How would you write the result? Why would “14,397 t” be unsuitable even if it came out of the calculator?
>>> soluzione
“About $1\times10^4$ t”, that is, a single significant figure, or at most “about $1.4\times10^4$ t”. The additional digits would describe a precision absent from the hypotheses; a relative error of 50% on one factor deprives the digits from the second onwards of meaning.
:::

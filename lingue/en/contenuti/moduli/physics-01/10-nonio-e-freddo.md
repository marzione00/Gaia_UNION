---
id: m10
titolo: The vernier and the cold
sottotitolo: A biography of the caliper, from Nunes and Vernier to the colony’s workshop, where steel shrinks at {{Tc|0}} degrees
tipo: strumento
livello: applica
minuti: 35
luogo: minore:attrezzatura
concetti: resolution, sensitivity and calibration; thermal expansion of instruments; random errors and systematic errors; traceability of measurements
fonti: P. Nunes, De crepusculis (Lisbon, 1542); P. Vernier, La construction, l’usage, et les propriétés du quadrant nouveau de mathématiques (Brussels, 1631); ISO 1:2022, Geometrical product specifications. Standard reference temperature for the specification of geometrical and dimensional properties; coefficients of linear expansion from standard tables of materials engineering
c-al: 23e-6
c-st: 11.5e-6
c-dt: 20-Tc
c-lc: 100*(1-al*dt)
c-rd: lc/(1-st*dt)
c-er: (100-rd)*1000
c-ls: 100*(1-st*dt)
c-rs2: ls/(1-st*dt)
c-ec: 100*st*dt*1000
---
## A forgotten tool {#attrezzo}

Among the equipment abandoned by the first expedition, a few hundred metres from the base, Emeka Obi recovered a metal case with a steel caliper in it, a little rusty but intact. He cleaned it, compared it with the reference blocks of the laboratory and still uses it. The caliper is one of the commonest instruments of a workshop, and its most ingenious part, the small sliding scale called the vernier, has almost five centuries of history.

## A scale for reading between the marks {#principio}

A ruler with millimetre marks allows millimetres to be read; to estimate the tenths we have to guess by eye the position between two marks. The vernier solves the problem with a trick. Beside the main scale slides a second scale with ten divisions that, all together, are nine millimetres long: each division of the vernier is therefore nine tenths of a millimetre long, a tenth less than a main division.

When the zero of the vernier is aligned with a mark of the main scale, the first mark of the vernier is a tenth behind the next main mark, the second two tenths, and so on. If the vernier is moved by three tenths of a millimetre, it is the third mark of the vernier that coincides with a main mark. It is therefore enough to look for the mark of the vernier that is aligned: its number gives the tenths. With twenty divisions 39 millimetres long in all, twentieths are read, that is five hundredths; with fifty divisions, two hundredths. The principle exploits an ability of the human eye: it is much better at recognising the alignment of two lines than at estimating a fraction of an interval.

## Two inventors and a wrong name {#storia}

The starting idea is due to the Portuguese mathematician Pedro Nunes, who in the treatise *De crepusculis*, published in Lisbon in 1542, described a system of concentric scales for reading fractions of a degree on an astrolabe. His device was complicated to build and little used, but the Latinised name of the author, Nonius, stayed attached to the idea. In 1631 the Frenchman Pierre Vernier published in Brussels the description of a quadrant with a sliding scale like that of modern calipers, much simpler and more practical. In Italian the instrument bears the name of Nunes, in English and French that of Vernier.

For two centuries the vernier remained above all an instrument of astronomers and geodesists, mounted on quadrants, theodolites and sextants. In the nineteenth century, with the mechanical industry, it became the instrument of the workshop: steel vernier calipers, mass-produced, allowed every worker to measure parts to the hundredth of a millimetre, and the production of interchangeable parts, which are assembled without adjustments, depended on it.

## The reference temperature {#riferimento}

A steel caliper is calibrated at a precise temperature. International standards fix at 20 degrees the reference temperature for measurements of length of mechanical parts: a part “100 millimetres long” is so at 20 degrees. The reason is thermal expansion. Almost all materials lengthen when heated, and the relative variation of length is proportional to the variation of temperature:

$$\frac{\Delta L}{L} = \alpha\,\Delta T .$$

The coefficient $\alpha$ is about {{st}} per kelvin for steel and about {{al}} for aluminium. They seem tiny numbers, but the surface of {{pianeta}} is on average at {{Tc|0}} degrees, that is {{dt|0}} degrees below the reference temperature, and the colony’s workshop often works outdoors.

## Measuring in the cold {#freddo}

Emeka does an experiment with his students. An aluminium tube 100 millimetres long at 20 degrees is taken outside and measured with the steel caliper, which has also been left outside until it reached the temperature of the surface. In the cold the tube shrinks, to about {{lc|3}} millimetres. The caliper shrinks too, however, and an instrument with shorter divisions assigns to every length a slightly larger number of millimetres. The reading turns out to be about {{rd|3}} millimetres, that is about {{er|0}} micrometres less than the nominal length.

The error is five times as large as the resolution of the caliper. It is a systematic error, the same at every repetition, which is corrected only by calculation: knowing the coefficients of the two materials and the temperature, the reading is brought back to 20 degrees.

An interesting case is that of a steel part measured with the steel caliper, both in the cold. Part and caliper shrink in the same proportion, and the reading coincides with the length at 20 degrees: for a nominal part of 100 millimetres we read about {{rs2|3}}. The error cancels because the two materials have the same coefficient. It is the reason why the reference blocks of workshops are made of steel like the parts they serve to check.

The worst error arises when the temperatures are different. A caliper kept in a pocket, at the temperature of the habitat, measuring a steel part just brought in from the cold, is wrong by about {{ec|0}} micrometres in 100 millimetres, because only the part has shrunk. For this reason Nora Lindqvist’s laboratory asks for parts and instruments to stay together in the same room for a few hours before every precision measurement.

## The caliper today {#oggi}

Modern calipers often have a digital scale, with a capacitive sensor that reads the position and a screen that shows the hundredth. The reading is quicker and less subject to mistakes of interpretation, like that of Tomas’s pin in the outpost’s register. The principle of the measurement has stayed the same, and so have its limits: the force with which the jaws are tightened, the alignment of the instrument with the part, the temperature. A reading with three decimal places on a screen does not make the measurement more accurate than these limits allow.

## Check questions {#controllo}

::: esercizio The vernier with fifty divisions [base]
A vernier has 50 divisions that cover 49 mm in all. What is its resolution? If mark number 17 of the vernier is aligned and the zero falls between 23 and 24 mm, what length is read?
>>> soluzione
Each division of the vernier is 49/50 = 0.98 mm long, two hundredths less than a main division: the resolution is 0.02 mm. The reading is $23 + 17 \times 0.02 = 23.34$ mm.
:::

::: esercizio The correction to 20 degrees [medio]
An aluminium part measured in the cold, at {{Tc|0}} °C, with the steel caliper at the same temperature, gives 250.00 mm. How long is it at 20 °C?
>>> soluzione
The reading is shorter than the length at 20 °C by a factor $(1 - \alpha_\mathrm{Al}\Delta T)/(1 - \alpha_\mathrm{steel}\Delta T) \approx 1 - (\alpha_\mathrm{Al} - \alpha_\mathrm{steel})\Delta T$, that is by about 0.096%. The part measures about $250.00 \times 1.00096 \approx 250.24$ mm at 20 °C.
:::

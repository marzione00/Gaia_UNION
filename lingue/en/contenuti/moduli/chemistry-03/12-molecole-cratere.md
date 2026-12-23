---
id: m12
titolo: How many molecules in a crater
sottotitolo: Fermi estimate of the quantity of water in a shadowed crater, in tonnes, in moles and in molecules, and of how long it would last the colony
tipo: stima
livello: base
minuti: 25
luogo: minore:meteorite, raro:masso
concetti: orders of magnitude; conversions between mass, moles and particles; amount of substance; molar mass; significant figures in molar calculations
fonti: D. A. Paige et al., Diviner lunar radiometer observations of cold traps in the Moon’s south polar region, Science 330 (2010) 479-482, for cold traps in permanent shadow; A. Colaprete et al., Detection of water in the LCROSS ejecta plume, Science 330 (2010) 463-468; Book of the galaxy, chapter “The mole and the amount of substance”; the dimensions of the deposit and the ice fraction are stated assumptions
c-r: 500
c-ar: pi*r^2
c-h: 2
c-vol: ar*h
c-fi: 0.3
c-mice: vol*fi*920
c-n: mice*1000/18.015
c-nm: n*6.02214076e23
c-use: 60e3
c-rec: 0.1
c-net: use*rec+40e3
c-yrs: mice/net
c-yrsp: yrs*365.25/year
---
## The question {#domanda}

Near a dark boulder that the settlers call “the meteorite”, for its shape and for a legend nobody has ever verified, Elio Sartori stops the vehicle and points to the crater that opens a little further on. Its floor, about a kilometre wide, is always in shadow from the direct light of the star and stays at temperatures so low that ice has been preserved there for millions of years. A student asks how much water there is in that crater. Elio answers with another question: how much paper would it take to write down the number of its molecules? The estimate that follows gives both answers, with stated assumptions and rounded numbers.

## The hypotheses {#ipotesi}

1. The floor of the crater in permanent shadow is a disc about {{r|0}} metres in radius, that is, about {{ar|0}} square metres.
2. The useful icy regolith extends to a depth of about {{h|0}} metres; below that, the radar measurements show compact rock.
3. Ice occupies about {{fi|1}} of the volume of the icy regolith, that is, 30%; the rest is grains of rock and empty spaces. Ice has a density of about 920 kilograms per cubic metre.
4. Every terrestrial year the colony consumes about {{use|0}} kilograms of water for drinking, cooking, washing and irrigation, and recovers 90% of it by recycling; in addition it electrolyses about 40 tonnes a year for oxygen and hydrogen, which do not return as usable water.

## The calculation {#calcolo}

The volume of the icy regolith is about {{vol|0}} cubic metres. Ice occupies 30% of it, with a mass of about

$$m \approx {{vol|0}}\un{m^3} \times 0.3 \times 920\un{kg/m^3} \approx {{mice}}\un{kg} ,$$

that is, about {{mice}} kilograms, more than four hundred thousand tonnes. Dividing by the molar mass of water gives about {{n}} moles, and multiplying by the Avogadro number about {{nm}} molecules. A number of thirty-five digits: writing it out in full would take a whole line of this page.

## How long it lasts {#durata}

The colony’s net consumption, that is, the water that leaves the cycle and must be replaced with new ice, is the sum of the part lost in recycling and the electrolysed water: about {{net|0}} kilograms a year. The ice in the crater would therefore be enough for about {{yrs|0}} terrestrial years, that is, about {{yrsp|0}} years of the planet. Recycling makes the difference: without recovery, the colony would consume about 100 tonnes a year, and the crater would last less than half as long.

The estimate also shows where the uncertainties lie. The ice fraction in the regolith, 30%, is the most uncertain datum: measurements made from orbit on the Moon, for example, suggest concentrations in the polar craters ranging from a few per cent to a few tens, and the same uncertainty applies to {{pianeta}}. The useful thickness, two metres, is also an assumption: an ancient crater may have accumulated ice for tens of metres, a young one for a few decimetres. An error of a factor of two on each of the two data multiplies up, and the mass of ice could be from a quarter to four times the one estimated.

## What the estimate says {#conclusione}

Even on the most cautious assumption the crater contains water for more than two thousand years of the colony’s life, at the present rate. The result remains an estimate: it serves to decide whether it is worth investing in a coring campaign to measure the ice fraction properly. The colony’s council approved it precisely on the basis of an estimate of this kind.

The second conclusion concerns the mole. The three quantities calculated, the mass in kilograms, the amount in moles and the number of molecules, describe the same water on three different scales. The mass is what interests those who dig it, the amount in moles those who electrolyse it, the number of molecules those who want to picture the size of the Avogadro number. In a practical calculation only the first two are used; the number of molecules is the bridge between the two worlds, and serves as a reminder that behind every kilogram there are tens of millions of billions of billions of particles.

## Why the ice stays only in the shade {#ombra}

The estimate assumes that the ice stays where it is, and on {{pianeta}} this holds only in permanently shadowed craters. At the average temperature of the illuminated ground, about {{T|0}} kelvins, ice exposed to the vacuum sublimates: the molecules at the surface escape one by one, and without an atmosphere to push them back they do not return. The number of molecules leaving each square metre per second depends on the vapour pressure of ice, which grows very rapidly with temperature. At about two hundred kelvins an exposed layer of ice would lose metres of thickness in a year; at a hundred kelvins, the temperature of the shadowed floors, the loss falls to fractions of a millimetre in millions of years. It is the reason why the colony digs only in the craters: the same count of molecules that says how much water there is also says where it can have been preserved.

## A plausibility check {#plausibilita}

Elio asks the students to compare the result with something familiar. An Olympic swimming pool contains about 2500 cubic metres of water, that is, 2500 tonnes. The estimated ice of the crater is equivalent to about a hundred and seventy pools. The comparison makes the number more concrete and helps to uncover gross errors: if the estimate had given a single pool, or a hundred thousand, it would have been time to recheck the assumptions.

## Check questions {#controllo}

::: esercizio A smaller crater [base]
A second crater has a shadowed floor half as wide. With the other assumptions equal, how much ice does it contain compared with the first?
>>> soluzione
The area is proportional to the square of the radius: with half the radius the area is a quarter, and so is the ice. About a hundred thousand tonnes.
:::

::: esercizio Better recycling [medio]
If water recycling rose from 90 to 95%, by how much would the life of the crater increase?
>>> soluzione
The part not recycled falls from 6 to 3 tonnes a year, and the net consumption from about 46 to about 43 tonnes. The duration grows by about 7%: the gain is small because net consumption is dominated by the electrolysed water.
:::

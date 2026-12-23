---
id: m20
titolo: Problems on polymers
sottotitolo: Fourteen exercises of calculation and reasoning
tipo: problemi
livello: applica
minuti: 60
luogo: sito:relitto
concetti: degree of polymerisation; Carothers equation; number-average molar mass; weight-average molar mass; polydispersity index; crystallinity; glass transition temperature; cross-linking; degradation; recycling
fonti: R. J. Young, P. A. Lovell, Introduction to Polymers, 3rd edition, CRC Press, 2011, chapters 1-8; F. W. Billmeyer, Textbook of Polymer Science, 3rd edition, Wiley, 1984, chapters 6-12; G. Odian, Principles of Polymerization, 4th edition, Wiley, 2004, chapter 2; P. J. Flory, Principles of Polymer Chemistry, Cornell University Press, 1953, chapter 8; Book of the galaxy, chapter “Polymers and materials”, section “Long chains from almost complete reactions”
c-co2p: 100*co2
---

## The data that recur {#dati}

The problems use the conditions of {{pianeta}}, which it is worth keeping in view.

| Quantity | Value |
|---|---|
| atmospheric pressure | {{pBar|2}} bar |
| mean temperature | {{Tc|1}} °C |
| carbon dioxide | {{co2p|2}}% |
| energy cost of synthesis | 23 kWh/kg |
| energy cost of recycling | 1.1 kWh/kg |

The molar masses of the repeating units most used: ethene 28.05; propene 42.08; vinyl chloride 62.50; styrene 104.15; unit of the reference polyester 192.17; unit of the reference nylon 226.32.

## How a solution is presented {#presentazione}

The chain register asks three things of every solution.

The starting datum, written out in full with its units. The step that transforms it, with the relation used. The result with the number of significant figures that the data allow, which for almost all these problems is three.

## Problems {#esercizi}

::: esercizio The degree of polymerisation [base]
A polyethylene has a number-average molar mass of 112,200. How many repeating units does a chain contain on average?
>>> soluzione
$\bar{X}_n = 112{,}200 / 28.05 = 4000$ units.
:::

::: esercizio The conversion needed [base]
What conversion does a polycondensation need to reach an average degree of polymerisation of 200?
>>> soluzione
From $\bar{X}_n = 1/(1-p)$ follows $p = 1 - 1/200 = 0.995$, that is, 99.5 per cent.
:::

::: esercizio The imbalance allowed [medio]
Two bifunctional monomers are charged with a ratio $r = 0.98$. What degree of polymerisation is reached at complete conversion?
>>> soluzione
$\bar{X}_n = (1+r)/(1-r) = 1.98/0.02 = 99$ units, however long one goes on.
:::

::: esercizio The two averages from a blend [medio]
A blend contains 3.0 g of chains of 20,000 and 7.0 g of chains of 90,000. Calculate the two averages and the index.
>>> soluzione
$\bar{M}_n = 10.0/(3.0/20{,}000 + 7.0/90{,}000) = 10.0/2.278\times10^{-4} = 43{,}900$.
$\bar{M}_w = 0.30 \times 20{,}000 + 0.70 \times 90{,}000 = 69{,}000$.
Index $= 69{,}000/43{,}900 = 1.57$.
:::

::: esercizio The crystallinity from the heat [base]
A sample of polyethylene absorbs 173 J/g on melting. What is its crystallinity, if the perfect crystal would absorb 293?
>>> soluzione
$\chi = 173/293 = 0.590$, that is, 59.0 per cent.
:::

::: esercizio Density and crystallinity [avanzato]
A polyethylene has a density of 0.941 g/cm³. Knowing that the crystalline phase has a density of 1.000 and the amorphous one 0.855, calculate the crystalline fraction by volume and by mass.
>>> soluzione
By volume: $\phi = (0.941-0.855)/(1.000-0.855) = 0.086/0.145 = 0.593$.
By mass: $\chi = \phi \times 1.000/0.941 = 0.630$, that is, 63.0 per cent.
:::

::: esercizio The energy cost of a sheet [medio]
A greenhouse requires 420 m² of sheeting 180 micrometres thick, in polyethylene with a density of 0.920 g/cm³. How much energy does it cost to produce it from raw material?
>>> soluzione
Volume $= 420 \times 1.80\times10^{-4} = 0.0756$ m³, mass $= 0.0756 \times 920 = 69.6$ kg.
Energy $= 69.6 \times 23 = 1.60\times10^{3}$ kWh.
:::

::: esercizio The saving from recycling [medio]
The same sheeting, produced from sixty per cent recycled material: how much energy does it cost?
>>> soluzione
Virgin: $69.6 \times 0.40 \times 23 = 640$ kWh. Recycled: $69.6 \times 0.60 \times 1.1 = 45.9$ kWh.
Total 686 kWh, that is, 43 per cent of the cost from raw material.
:::

::: esercizio The Flory distribution [avanzato]
In a polycondensation taken to $p = 0.990$, what fraction by number of the molecules contains exactly one unit, that is, is unreacted monomer?
>>> soluzione
$P(1) = p^{0}(1-p) = 0.010$, that is, one per cent of the molecules. By mass the fraction is much smaller, because those molecules are the lightest.
:::

::: esercizio The cross-linking point [avanzato]
A rubber is cross-linked with one point every 180 repeating units of isoprene, whose unit has mass 68.12. What is the average molar mass between two cross-linking points?
>>> soluzione
$M_c = 180 \times 68.12 = 1.23\times10^{4}$ g/mol. The quantity governs the elastic modulus of the elastomer, which is inversely proportional to it.
:::

::: esercizio The life of the sheet [medio]
A sheet loses ten per cent of its remaining elongation every year, with an exponential trend. After how many years does it reach the replacement threshold of fifty per cent?
>>> soluzione
From $0.90^{n} = 0.50$ follows $n = \ln 0.50 / \ln 0.90 = 6.58$ years, that is, a little more than six and a half years.
:::

::: esercizio The balance of recycling [avanzato]
The colony consumes 134 t of polymers a year, collects 88 per cent of the material at the end of its life and recovers 92 per cent of it by mass. How much new material is needed, and how much energy does the whole cost?
>>> soluzione
Recovered $= 134 \times 0.88 \times 0.92 = 108$ t, new $= 134 - 108 = 26$ t.
Energy $= 26{,}000 \times 23 + 108{,}000 \times 1.1 = 5.98\times10^{5} + 1.19\times10^{5} = 7.2\times10^{5}$ kWh a year.
:::

::: esercizio The choice of material [medio]
A seal has to work between −20 and +60 °C and resist mineral oils. Between natural rubber, nitrile rubber and polystyrene, which is chosen and why are the other two ruled out?
>>> soluzione
Nitrile rubber, because it has its glass transition at −25 °C, so it stays elastic over the interval, with little margin in the cold, and it resists oils. Natural rubber has a suitable transition and gives way to oils; polystyrene has its transition at +100 °C, so it is rigid over the whole interval.
:::

::: esercizio Viscosity and mass [avanzato]
Two batches of polyethylene have weight-average masses of 120,000 and 150,000. By how much does their viscosity in the melt differ, knowing that it scales with the weight-average mass raised to 3.4?
>>> soluzione
$(150{,}000/120{,}000)^{3.4} = 1.25^{3.4} = 2.14$: the second batch is a little more than twice as viscous as the first.
:::

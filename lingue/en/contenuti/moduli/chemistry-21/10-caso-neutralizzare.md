---
id: m10
titolo: Limestone, lime or soda
sottotitolo: How to neutralise the water of the abandoned mine within the colony’s constraints
tipo: caso
livello: applica
minuti: 40
luogo: sito:miniera-abbandonata
concetti: neutralisation and stoichiometry; strong acids and bases; weak bases and base constant; carbonate equilibria and precipitation of limestone; salts that change pH; neutrality
fonti: Book of the galaxy, chapters “Acids, bases and pH” and “Stoichiometry and limiting reactant”; U.S. Environmental Protection Agency, Abandoned mine drainage, technical sheets on active and passive treatment systems; molar masses from IUPAC tables
c-qf: 2.0
c-acid: 0.006
c-nh: acid*qf*3600
c-nd: nh*dayH
c-mcc: nd/2*100.09/1000
c-mcc2: 2*mcc
c-mco: nd/2*56.08/1000
c-mch: nd/2*74.09/1000
c-mna: nd*40.00/1000
c-myr: mcc2*year/(dayH/24)/1000
---
## The problem {#problema}

The abandoned mine north of {{colonia}} was closed when the copper vein ran out. Its galleries have filled with water, and from a fracture in the rock a steady flow has been coming out ever since, about {{qf|1}} litres per second, which ends up in the stream from which the colony takes part of its water for the greenhouses. The water of the fracture has a pH of 2.6 and contains sulfuric acid, iron and aluminium. Davide Orsini has to design a plant that neutralises it before it reaches the stream.

The constraints are those of a colony far from Earth. Imported reagents cost a great deal and arrive a few times a year. The plant has to work with little maintenance, because the technical team is small. The discharge has to comply with the colony’s regulations, which ask for a pH between 6 and 9 measured at 25 degrees and forbid discharging sludge into the stream.

## How much base is needed {#quantita}

The first step is to measure the total acidity. The pH says how much free hydronium ion there is in the water, about $2.5 \times 10^{-3}$ moles per litre at pH 2.6, but part of the acidity is hidden in the iron and aluminium ions, which release protons when the pH rises and their hydroxides precipitate. To measure all the acidity Hana Rautio titrates a sample with a base up to pH 8.3, and finds that {{acid|3}} moles of base per litre are needed: more than twice what the pH suggested.

With the flow of the fracture, the quantity of acid to be neutralised is about {{nh|0}} moles per hour, and in one day of the planet, about {{dayH|1}} hours long, about {{nd|0}} moles. Every base neutralises a precise number of protons per mole, and from this one obtains the mass of reagent needed.

| Reagent | Reaction with the acid | Mass per day of the planet |
|---|---|---|
| Limestone, $\mathrm{CaCO_3}$ | $\mathrm{CaCO_3} + 2\,\mathrm{H_3O^+} \rightarrow \mathrm{Ca^{2+}} + \mathrm{CO_2} + 3\,\mathrm{H_2O}$ | about {{mcc|0}} kg |
| Quicklime, $\mathrm{CaO}$ | $\mathrm{CaO} + 2\,\mathrm{H_3O^+} \rightarrow \mathrm{Ca^{2+}} + 3\,\mathrm{H_2O}$ | about {{mco|0}} kg |
| Slaked lime, $\mathrm{Ca(OH)_2}$ | $\mathrm{Ca(OH)_2} + 2\,\mathrm{H_3O^+} \rightarrow \mathrm{Ca^{2+}} + 4\,\mathrm{H_2O}$ | about {{mch|0}} kg |
| Caustic soda, $\mathrm{NaOH}$ | $\mathrm{NaOH} + \mathrm{H_3O^+} \rightarrow \mathrm{Na^+} + 2\,\mathrm{H_2O}$ | about {{mna|0}} kg |

The masses are the theoretical ones, calculated on the assumption that all the base reacts. The differences depend on the molar masses and on the number of protons that each formula unit neutralises: limestone and the two forms of lime neutralise two, soda only one.

## Three solutions compared {#soluzioni}

**Limestone.** It is the cheapest and safest base: it is found on the planet, is hardly corrosive and is handled without special protection. It has a property that is precious for a plant with little supervision, because it is unable to make the water too basic. Calcium carbonate dissolves in the acidic water and stops when the water approaches neutrality, because at that point the carbonate ion forms and is consumed in equilibrium with the carbon dioxide produced. Limestone, however, has two defects. It reacts slowly, because the reaction takes place on the surface of the granules. Besides, in water rich in sulfate and iron, the granules become coated with a layer of gypsum and iron hydroxide that isolates them from the water: engineers speak of the armouring of limestone. In practice twice the theoretical quantity is often needed, that is, about {{mcc2|0}} kilograms per day of the planet.

**Lime.** It reacts in a few seconds and works even with very acidic waters. Its main defect is excess: a saturated suspension of calcium hydroxide has a pH above 12 at room temperature, and a wrong dose would make the discharge very basic. A control system is therefore needed, with a pH meter and a metering pump. Quicklime, moreover, reacts with water releasing a great deal of heat and has to be handled with goggles and gloves. Neutralisation with lime produces a sludge of iron and aluminium hydroxides and gypsum, which has to be collected in settling tanks.

**Caustic soda.** It is the simplest to dose, because it is very soluble and is used as a solution. It produces less sludge, since the sodium sulfate stays dissolved. But it is the most expensive per mole of acid neutralised, it is highly corrosive, and it leaves in the water all the sodium added: water rich in sodium is unsuitable for irrigating the greenhouses, because sodium damages the structure of the soil and the roots.

## Davide’s choice {#scelta}

Davide proposes a two-stage plant. The first is a channel filled with limestone gravel, in which the water runs slowly and rises to a pH close to 6: it does most of the work without energy and without the risk of excess. To limit the armouring, the channel is covered and kept full of water, so that the iron stays in the reduced form, which precipitates less on the granules. The second stage is a small tank dosed with lime, governed by a pH meter, which brings the water to between 7 and 8 and precipitates the residual iron and aluminium in a settling tank.

There remains a question of origin. The purest limestone in the area is the travertine of the terraces of Qualer, but the colony has decided to protect the terraces as a rare place. Selin Arıkan points out an outcrop of darker limestone a few kilometres away, less pure but sufficient. All things considered, with the factor of two due to armouring, the first stage consumes in one year of the planet about {{myr|0}} tonnes of limestone: a quantity that the outcrop can supply for decades.

## Questions for discussion {#discussione}

1. Why is measuring the pH not enough to decide how much base is needed, so that a titration is required?
2. The regulations ask for a pH between 6 and 9 measured at 25 degrees. What pH would the discharge have at {{Tc|0}} degrees, if at 25 degrees it is 7.5? What is it best to write in the regulations?
3. Which of the three solutions would you choose if the colony had only one technician and no spare pH meter?

## Check questions {#controllo}

::: esercizio The mass of limestone [base]
Verify the theoretical mass of limestone per day of the planet, starting from {{nd|0}} moles of acid and from the molar mass of calcium carbonate, 100.09 g/mol.
>>> soluzione
Every mole of calcium carbonate neutralises two moles of hydronium ion, so $\frac{1}{2} \times {{nd|0}}$ moles of carbonate are needed, that is, about ${{mcc|0}}$ kg.
:::

::: esercizio Limestone does not overdo it [medio]
Explain why a channel of limestone gravel cannot bring the discharge to pH 12, while an overdose of lime can.
>>> soluzione
Calcium carbonate is a weak, sparingly soluble base: as the water is neutralised, its dissolution slows down and stops close to neutrality, in equilibrium with the carbon dioxide that the reaction itself produces. Calcium hydroxide is a strong base and releases hydroxide ions as long as it dissolves: a saturated suspension of it has a pH above 12.
:::

::: esercizio Sodium in the greenhouses [base]
Why is caustic soda, although it produces less sludge, the worst choice for water destined for the greenhouses?
>>> soluzione
It leaves in the water one mole of sodium for every mole of acid neutralised, and the excess sodium damages the structure of the soil and the roots of the plants.
:::

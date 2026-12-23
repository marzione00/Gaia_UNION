---
id: m01
titolo: Metabolism and two laws
sottotitolo: How a living thing takes energy and why its order violates nothing
tipo: capitolo
livello: base
minuti: 55
luogo: colonia
concetti: metabolism; catabolism; anabolism; phototrophs and chemotrophs; autotrophs and heterotrophs; first law of thermodynamics; second law of thermodynamics; entropy
fonti: J. R. Morris et al., Biology: How Life Works, 2nd ed., §6.1-6.2; E. Schrödinger, What is Life?, 1944, chs. 6-7; Book of the galaxy, chapter “Energy, enzymes and catalysis”, sections “Metabolism and energy” and “The laws of thermodynamics in living things”
c-gr: g/9.81
c-co2p: 100*co2
---

Ilse Brandt begins the course with a question that the classes of {{colonia}} find obvious and get wrong: where does a colony take its energy from?

The correct answer concerns the main reactor, the panels and the hydrogen tanks; the answer that the classes give concerns the food from the greenhouses, which is stored energy instead of produced energy.

The module starts from that distinction, because it is the same one that separates catabolism and anabolism.

## What metabolism is {#metabolismo}

The set of the chemical reactions of a cell is called **metabolism**.

One part breaks down complex molecules and obtains energy from them, **catabolism**; the other builds complex molecules by consuming energy, **anabolism**.

The two parts are linked by a few molecules that carry energy, such as ATP, and electrons, such as NADH.

| Process | Direction | Example |
|---|---|---|
| catabolism | breaks down, releases energy | oxidation of glucose |
| anabolism | builds, consumes energy | synthesis of an amino acid |
| transport of energy | links the two parts | ATP and ADP |
| transport of electrons | links the two parts | NADH and NAD |

The structure is that of a chemical plant, and this is the reason why at {{colonia}} the comparison with the reactors works well: there too a few service streams, steam and hydrogen, link the units that consume to those that produce.

## How living things are classified {#classi}

Organisms are classified by their source of energy and their source of carbon.

**Phototrophs** obtain energy from light, **chemotrophs** from chemical reactions.

**Autotrophs** build their own molecules starting from carbon dioxide, **heterotrophs** use ready-made organic molecules.

| Category | Energy | Carbon | Example |
|---|---|---|---|
| photoautotrophs | light | carbon dioxide | plants, cyanobacteria |
| photoheterotrophs | light | organic molecules | some purple bacteria |
| chemoautotrophs | inorganic reactions | carbon dioxide | methanogens, iron oxidisers |
| chemoheterotrophs | organic molecules | organic molecules | animals, fungi |

The third row is the one that counts for astrobiology: chemoautotrophs obtain energy from reactions between inorganic substances, such as hydrogen and carbon dioxide, and they are the candidates most often cited as the first organisms.

For a planet without light, such as an ocean under a crust of ice, only chemotrophs would be possible, and the amount of life that could be sustained would depend on the sources of chemical energy available.

The question “how much energy is available?” therefore becomes one of the first to ask for any habitable environment, and the module on the estimate tackles it with the numbers of this planet.

## The first law {#primo}

The **first law** states that energy is conserved: it changes form, and the total amount stays the same.

A cell is unable to create energy. It takes it from the environment, as light or as energy-rich molecules, transforms it into chemical, mechanical and electrical work, and gives off heat.

The balance is written as for any plant.

$$E_{\text{in}} = E_{\text{work}} + E_{\text{accumulation}} + Q_{\text{given off}}$$

For an adult at rest the numbers are known: about 8,400 kilojoules per day of chemical energy from food.

Dividing by the 86,400 seconds of a day gives a power of

$$P = \frac{8.40\times10^{6}}{8.64\times10^{4}} = 97 \ \text{W} ,$$

that of an old incandescent light bulb.

Almost all of that energy ends up as heat given to the environment.

| Quantity | Value for an adult at rest |
|---|---|
| chemical energy taken in | 8,400 kJ/day |
| average power | 97 W |
| fraction that becomes heat | over 95% |
| external mechanical work | a few per cent |

At {{colonia}} the calculation has a practical use: the thirty-two inhabitants together dissipate about three kilowatts, and that heat enters the thermal balance of the living quarters, where it counts as much as a stove.

## The second law {#secondo}

The **second law** states that in every spontaneous transformation the total **entropy** of the universe increases.

Entropy measures the number of microscopic ways in which a system can realise the same macroscopic state: a gas spread through a room has more entropy than the same gas confined to a corner.

An organism is a very ordered system, and its growth seems to contradict the law.

The contradiction disappears when the environment is considered. An organism is an open system: it lowers its own entropy by raising, by a larger amount, that of what surrounds it, to which it gives heat and simple molecules.

In 1944 Erwin Schrödinger described living things as systems that feed on order.

The calculation makes the sentence quantitative. The heat given to the environment at temperature $T$ increases the entropy of the environment by $Q/T$.

For the 97 watts of an adult, at twenty degrees, the increase is

$$\frac{dS}{dt} = \frac{97}{293} = 0.33 \ \text{J/(K}\cdot\text{s)} ,$$

that is, about 29 kilojoules per kelvin per day.

The order that an organism maintains corresponds to a decrease of entropy much smaller than that, so the overall balance stays positive by a wide margin.

## Why the distinction counts {#conta}

The module closes with the point that the whole chapter will develop.

Knowing that a reaction is possible from the energy point of view says nothing about its rate.

| Question | Discipline | Quantity |
|---|---|---|
| can it happen? | thermodynamics | Gibbs energy |
| how fast does it happen? | kinetics | activation energy |
| how far does it go? | thermodynamics | equilibrium constant |
| what speeds it up? | kinetics | catalysts |

The two middle columns are independent, and confusing them is the mistake that the module on the mistake takes up.

Life needs both answers: reactions that are favourable in energy and fast enough to be of use.

Enzymes solve the second problem without touching the first, and this is the content of the following modules.

## The energy balance of the colony {#bilancio}

The comparison between a cell and a settlement holds well enough to deserve the numbers, and Hélène Dubois has collected them for the current season.

| Item | Power (kW) | Corresponding metabolic role |
|---|---|---|
| main reactor | 240 | primary energy source |
| photovoltaic panels | 31 | secondary source, intermittent |
| electrolysis of water | −95 | anabolism: builds hydrogen and oxygen |
| ammonia synthesis | −38 | anabolism |
| greenhouses, lighting and climate | −64 | maintenance of order |
| living quarters and workshops | −51 | maintenance of order |
| oxidation of organic waste | 14 | catabolism |
| metabolism of the inhabitants | 3.1 | catabolism |
| heat lost to the outside | −40 | entropy given to the environment |

The sum of the positive items is 288 kilowatts, that of the negative ones 288, and the closure of the balance is the check that the colony carries out every day.

The comparison has two limits that Dubois stresses.

**First limit.** A colony receives energy from a reactor, that is, from a source that no organism possesses; life uses chemical gradients or light.

**Second limit.** A colony can store energy in hydrogen tanks, while a cell stores very little: its reserve of ATP is enough for a few seconds of activity.

The second limit is the instructive one. A cell lives on flow instead of on stock, and this is the reason why death comes within minutes when the flow is interrupted.

The ratio between reserve and consumption is easily calculated: a human cell contains a few millimoles per litre of ATP and consumes about one per second, so the reserve lasts a few seconds.

The colony, with fourteen tonnes of hydrogen in its tanks and a consumption of a hundred kilograms per day, has a reserve of a hundred and forty days, that is, millions of times longer.

## The molecules that carry energy {#trasporto}

The link between catabolism and anabolism passes through a few molecules, and their small number is a remarkable fact.

| Molecule | What it carries | Where it is used |
|---|---|---|
| ATP | a high-energy phosphate group | almost every reaction that requires work |
| NADH | two electrons and a proton | biosynthetic reductions and respiration |
| NADPH | like NADH, with one more phosphate | reductions in biosynthesis |
| FADH₂ | two electrons and two protons | oxidations of fatty acids |
| coenzyme A | an acetyl group | carbon metabolism |
| proton gradient | charge and concentration | synthesis of ATP in membranes |

Six items cover almost all the energy traffic of any terrestrial cell, from bacteria to trees.

The uniformity has two readings.

**The first reading** considers it an inheritance: all cells descend from an ancestor that already used those molecules, and changing them would have been impossible because everything else had adapted to them.

**The second reading** considers it a chemical necessity: those molecules have properties that make them suitable, that is, an energy of hydrolysis high enough to be useful and low enough to be manageable.

The two readings make different predictions for astrobiology, and the difference is the reason why Dubois keeps them distinct in class.

If the first holds, a biology born elsewhere would use different molecules, and looking for ATP in an extraterrestrial sample would be looking for the wrong thing.

If the second holds, the same molecules, or very similar ones, would reappear everywhere, and ATP would become a biosignature.

The argument in favour of the second reading comes from the energy of hydrolysis. The value for ATP, about thirty kilojoules per mole under standard biochemical conditions, lies in the middle of a scale.

| Compound | Standard energy of hydrolysis (kJ/mol) |
|---|---|
| phosphoenolpyruvate | −61.9 |
| 1,3-bisphosphoglycerate | −49.4 |
| phosphocreatine | −43.1 |
| ATP to ADP | −30.5 |
| glucose-6-phosphate | −13.8 |
| glycerol-3-phosphate | −9.2 |

The intermediate position of ATP is what makes it useful: it can receive the phosphate from the compounds above it and give it to those below, that is, it works as an intermediary in both directions.

A carrier with too high an energy could not be recharged, one with too low an energy could not do work, and this argument is the strongest in favour of inevitability.

## Questions {#esercizi}

::: esercizio Classifying an organism [base]
A microorganism obtains energy by oxidising hydrogen and builds its own molecules from carbon dioxide. How is it classified?
>>> soluzione
Chemoautotroph: the energy comes from an inorganic chemical reaction, the carbon from carbon dioxide.
:::

::: esercizio The power of a colony [medio]
How much do thirty-two people at rest dissipate? And what fraction of the heat of an 8 kW living module do they represent?
>>> soluzione
$32 \times 97 = 3.1$ kilowatts, that is, 39 per cent of 8 kilowatts. The metabolic contribution is therefore far from negligible in the thermal balance.
:::

::: esercizio The entropy that is paid [avanzato]
Estimate the order maintained by a cell in terms of entropy and compare it with the entropy given to the environment.
>>> soluzione
A bacterial cell contains about $10^{10}$ atoms organised in $10^{8}$ molecules. The entropy associated with the order of their arrangement is of the order of $k_B \ln W$ with an enormous $W$, and yet it stays around a tenth of a joule per kelvin per gram of material. The heat that a bacterium gives off as it grows increases the entropy of the environment by some ten joules per kelvin per gram, that is, about a hundred times more.
:::

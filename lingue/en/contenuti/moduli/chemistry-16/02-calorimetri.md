---
id: m02
titolo: Measuring the heat of a reaction
sottotitolo: The constant-pressure calorimeter and the bomb calorimeter in the laboratory of the station on {{pianeta}}, the constant of the instrument that has to be determined before every series of measurements, the passage from measured heat to enthalpy per mole and the two corrections that separate a raw number from a usable one
tipo: capitolo
livello: applica
minuti: 60
luogo: sito:stazione
concetti: constant-pressure calorimeter; bomb calorimeter; heat capacity and specific heat; enthalpy and enthalpy change; first law of thermodynamics; exothermic and endothermic reactions
fonti: D. A. Skoog, D. M. West, F. J. Holler, S. R. Crouch, Fundamentals of Analytical Chemistry, 9th edition, Cengage, 2014, chapter 2; P. Atkins, J. de Paula, Physical Chemistry, 11th edition, Oxford University Press, 2018, chapter 2C; IUPAC, Compendium of Chemical Terminology (Gold Book), entries “calorimeter” and “enthalpy of combustion”; Book of the galaxy, chapter “Thermochemistry and calorimetry”, sections “The constant-pressure calorimeter” and “The bomb calorimeter”
c-rt: 8.314*T/1000
---
## The station’s laboratory {#laboratorio}

The weather station of {{pianeta}}, an hour by tunnel from {{colonia}}, houses Kiran Mehta’s calorimetry laboratory, because there the temperature of the surroundings is the steadiest in the colony. Two instruments occupy the bench: a cup calorimeter, which measures the heat of reactions in solution, and a bomb calorimeter, which measures that of combustions. The principle is the same for both, and Kiran states it in one sentence: the reaction is made to take place inside a known mass of matter, and one measures by how much that matter warms up.

## The constant-pressure calorimeter {#tazza}

The simplest calorimeter is an insulated container, open to the air, with a thermometer and a stirrer: in school laboratories it is made with two polystyrene cups, one inside the other, and this is why it is called a cup calorimeter. Being open, it works at constant pressure, and therefore the heat it measures is directly the change in enthalpy:

$$\Delta H = q_p = -\,m\,c\,\Delta T ,$$

where $m$ and $c$ are the mass and the specific heat of the solution and $\Delta T$ the change in temperature measured. The minus sign translates the convention: if the solution warms up, the heat has left the substances that react, and their enthalpy has decreased.

Kiran shows a measurement. Fifty millilitres of 1.00 molar hydrochloric acid and fifty of 1.00 molar sodium hydroxide, both at 18.0 degrees, are poured together into the cup. The temperature rises to 24.6 degrees. The solution weighs about a hundred grams and can be treated as water, with a specific heat of 4.186: the heat absorbed by the solution is $100 \times 4.186 \times 6.6 \approx 2760$ joules, and the reaction has given up as many.

The moles of water formed are 0.0500, so

$$\Delta H = -\frac{2760}{0.0500} \approx -55{,}000\ \text{joules per mole},$$

that is, about 55 kilojoules per mole. The value in the tables for the neutralisation of a strong acid with a strong base is $-57.3$ kilojoules per mole: the measurement is four per cent low, and the reason is the first of the two corrections.

::: figura libro-tazza
{"w":640,"h":270,"items":[{"t":"poly","pts":[[200,80],[230,250],[410,250],[440,80]],"c":"muted","w":2},{"t":"poly","pts":[[215,90],[242,238],[398,238],[425,90]],"c":"ax","w":2},{"t":"poly","pts":[[223,135],[247,225],[393,225],[417,135]],"close":true,"fill":true,"c":"body"},{"t":"rect","p":[190,64,260,18],"c":"muted","r":3},{"t":"line","p":[275,30,275,200],"c":"force4","w":3},{"t":"circle","p":[275,204,6],"c":"force4"},{"t":"line","p":[375,40,375,190],"c":"ax","w":2},{"t":"line","p":[355,190,395,190],"c":"ax","w":2.4},{"t":"text","p":[263,40],"s":"thermometer","c":"force4","size":12,"a":"end"},{"t":"text","p":[383,44],"s":"stirrer","c":"ax","size":12,"a":"start"},{"t":"text","p":[460,72],"s":"lid","c":"muted","size":12,"a":"start"},{"t":"text","p":[460,120],"s":"two polystyrene cups","c":"muted","size":12,"a":"start"},{"t":"text","p":[325,165],"s":"solution","c":"ax","size":13}]}
---
The constant-pressure calorimeter. The reaction takes place in aqueous solution inside two insulating cups; a thermometer records the temperature, a stirrer makes it uniform. The lid is not airtight, and the pressure stays atmospheric.
:::

## The calorimeter constant {#costante}

The calorimeter itself warms up. The cup, the thermometer and the stirrer absorb part of the heat, which does not appear in the sum done on the solution alone. Their overall heat capacity is called the calorimeter constant, $C_{\text{cal}}$, and has to be measured before a series of measurements, by mixing two masses of water at different temperatures and checking by how much the final temperature departs from the weighted average.

For the station’s calorimeter the constant is 15 joules per kelvin. The corrected sum becomes

$$q = (m\,c + C_{\text{cal}})\,\Delta T = (418.6 + 15) \times 6.6 \approx 2860\ \text{joules},$$

and the enthalpy of neutralisation turns out to be $-57$ kilojoules per mole, in agreement with the tables. Kiran insists on the point because it is the difference between an exercise and a measurement: the raw value is correct as far as it goes, and incomplete.

The second correction concerns the losses to the surroundings. Even the best insulated calorimeter exchanges heat with the air, and the temperature, after its maximum, begins to fall. This is why the final temperature is obtained by extrapolating the cooling curve back to the instant of mixing, instead of reading the highest value reached.

## An endothermic measurement {#endotermica}

Some measurements see the temperature fall. Kiran dissolves 5.00 grams of ammonium nitrate in a hundred millilitres of water: the temperature drops by 3.6 degrees. The moles are $5.00/80.04 = 0.0625$, and the heat absorbed by the reaction is

$$q = (105 \times 4.186 + 15) \times 3.6 \approx 1640\ \text{joules},$$

that is, $+26$ kilojoules per mole: a value close to the 25.7 of the tables. The solution cools because the energy needed to separate the ions of the lattice exceeds the energy released by their hydration, and the difference is taken from the water itself. It is the reaction of the cold pack in the first-aid box.

## The bomb calorimeter {#bomba}

Combustions need a closed, strong container, because they take place quickly and with an excess of oxygen at high pressure. The bomb calorimeter is a steel cylinder in which the sample, in a crucible, is ignited electrically with a cotton thread; the cylinder is immersed in a known mass of water, inside an insulated jacket, and a precision thermometer follows its temperature.

The important difference is the constant volume. At constant volume there is no work of expansion, and the heat measured is the change in internal energy:

$$q_V = \Delta U .$$

To pass to enthalpy, which is the tabulated quantity, one uses the relation of the previous module, $\Delta H = \Delta U + \Delta n_{\text{gas}} RT$, where at the temperature of the laboratory on {{pianeta}} the term $RT$ is {{rt|2}} kilojoules per mole of gas.

In the bomb the heat capacity is not calculated by adding those of the water, the steel and the accessories: it is measured as a whole, by burning a reference substance. The standard is benzoic acid, whose combustion releases 26.43 kilojoules per gram. Kiran burns one gram of it and the temperature rises by 2.59 degrees: the heat capacity of the whole instrument is

$$C = \frac{26.43}{2.59} \approx 10.2\ \text{kilojoules per kelvin}.$$

From that moment on every measurement is a multiplication. When 1.50 grams of the greenhouses’ sugar are burnt the temperature rises by 2.43 degrees, that is, $2.43 \times 10.2 = 24.8$ kilojoules, equal to 16.5 kilojoules per gram: the heating value of sugars, which in dietetics is expressed as four kilocalories per gram.

::: figura libro-bomba
{"w":640,"h":280,"items":[{"t":"rect","p":[150,50,340,215],"c":"muted","r":8},{"t":"rect","p":[180,80,280,170],"c":"body","r":4},{"t":"rect","p":[270,140,100,90],"c":"muted","r":12},{"t":"line","p":[300,80,300,150],"c":"ax","w":1.6},{"t":"line","p":[340,80,340,150],"c":"ax","w":1.6},{"t":"line","p":[300,180,340,180],"c":"force4","w":2},{"t":"circle","p":[320,200,7],"c":"force"},{"t":"line","p":[220,30,220,200],"c":"force4","w":3},{"t":"circle","p":[220,204,6],"c":"force4"},{"t":"line","p":[420,30,420,215],"c":"ax","w":2},{"t":"line","p":[402,215,438,215],"c":"ax","w":2.4},{"t":"text","p":[212,40],"s":"thermometer","c":"force4","size":12,"a":"end"},{"t":"text","p":[428,40],"s":"stirrer","c":"ax","size":12,"a":"start"},{"t":"text","p":[320,40],"s":"ignition wires","c":"ax","size":12},{"t":"text","p":[505,110],"s":"water","c":"force2","size":12,"a":"start"},{"t":"line","p":[460,106,500,106],"c":"force2","w":1.2},{"t":"text","p":[505,170],"s":"steel bomb","c":"muted","size":12,"a":"start"},{"t":"line","p":[370,166,500,166],"c":"muted","w":1.2},{"t":"text","p":[505,215],"s":"sample and O₂","c":"force","size":12,"a":"start"},{"t":"line","p":[330,206,500,210],"c":"force","w":1.2},{"t":"text","p":[505,255],"s":"insulating jacket","c":"muted","size":12,"a":"start"},{"t":"line","p":[490,250,500,252],"c":"muted","w":1.2}]}
---
Diagram of the bomb calorimeter. The combustion takes place in the closed steel vessel, at constant volume; the heat passes to the surrounding water, whose temperature is measured to within thousandths of a degree.
:::

## The corrections of the bomb {#correzioni}

The bomb too has its corrections, and Kiran lists them because they appear in every serious report. The ignition thread burns and releases a small quantity of heat, to be subtracted. Any nitrogen present in the oxygen forms traces of nitric acid, with a contribution to be corrected by titrating the water used to wash the bomb. The sample has to burn completely, and a residue of soot in the crucible invalidates the measurement. Finally the heat exchanged with the surroundings during the minutes of the measurement has to be corrected by extrapolating the curves, as in the cup calorimeter.

## Why neutralisation always gives the same number {#sempre}

Tiago Ferreira brings a question from the class to the laboratory: why is the enthalpy of neutralisation of a strong acid with a strong base 57.3 kilojoules per mole whatever acid and whatever base are used? With hydrochloric acid and sodium hydroxide, with nitric acid and potassium hydroxide, with hydrochloric acid and potassium hydroxide, the number is the same to within half a per cent.

Kiran replies by writing the net ionic equation. In solution strong acids and strong bases are completely dissociated, and the chloride, nitrate, sodium and potassium ions stay spectators: the only reaction that takes place is

$$\mathrm{H^+(aq) + OH^-(aq) \longrightarrow H_2O(l)} .$$

A single reaction, a single value of enthalpy. The calorimetric measurement, in this case, proves that the spectator ions stay out of the reaction; if they took part, the number would change from one pair to another.

The check is completed by the opposite case. With a weak acid, such as acetic acid, neutralisation releases less heat, around 55 kilojoules per mole: the difference goes into dissociating the acid molecules that in solution were still whole, an endothermic process. From the comparison between the two numbers one can therefore obtain the enthalpy of dissociation of the weak acid, which no instrument measures directly. It is the first example, in these modules, of the road that the next module will generalise with Hess’s law: obtaining an inaccessible enthalpy from the difference between two measurable ones.

## Which instrument for which measurement {#quale}

| Quantity | Cup | Bomb |
|---|---|---|
| condition | constant pressure | constant volume |
| measures directly | $\Delta H$ | $\Delta U$ |
| suited to | reactions in solution, dissolving, neutralisations | combustions, foods, fuels |
| instrument constant | small, to be measured | large, to be measured with a standard |
| order of the heat measured | from tens to hundreds of joules | from kilojoules to tens of kilojoules |

The choice depends on the reaction. A neutralisation in the bomb would be impossible to start and to control; a combustion in the cup would not take place at all, because the air of {{pianeta}} has no oxygen. In both cases the number that leaves the laboratory is the same type of number: joules per mole, ready to enter the calculations of the next module.

## How precise a calorimetric measurement is {#precisione}

The class’s last question concerns the uncertainty. Kiran breaks it down into its terms. The thermometer of the cup reads a tenth of a degree, and on a change of six degrees that is about 1.5 per cent; that of the bomb reads a thousandth, and on three degrees it is 0.03. The mass of the solution, measured with a graduated cylinder, brings in one per cent; weighed on the balance, less than a tenth. The calorimeter constant is known to five per cent in the cup and to one per cent in the bomb, where it is measured with a standard.

Adding the contributions, a measurement with the cup is good to a few per cent, one with the bomb to a few parts per thousand. It is the reason why the tabulated values of the enthalpies of combustion have four figures and those of the enthalpies of solution have three, and why the class, with the school cup, has to consider agreement within five per cent a good result.

## What is worth remembering {#ricordare}

A calorimetric measurement is a multiplication between a heat capacity and a change in temperature, followed by a division by the moles. The two pitfalls are the heat capacity of the instrument, which has to be measured instead of estimated, and the exchange with the surroundings, which is corrected by extrapolating. At constant pressure one obtains the enthalpy, at constant volume the internal energy, and the passage between the two needs only the number of moles of gas that appear or disappear.

## Questions {#esercizi}

::: esercizio The neutralisation [medio]
In a cup with a constant of 20 joules per kelvin one mixes 60 millilitres of acid and 60 of base, both 1.00 molar, and the temperature rises by 6.4 degrees. What is the enthalpy of neutralisation per mole of water formed?
>>> soluzione
$q = (120 \times 4.186 + 20) \times 6.4 \approx 3340$ joules for 0.0600 moles: about $-55.7$ kilojoules per mole.
:::

::: esercizio The calibrated bomb [medio]
A bomb with a heat capacity of 9.80 kilojoules per kelvin burns 0.850 grams of a fuel and the temperature rises by 3.55 degrees. What is the heating value of the fuel?
>>> soluzione
$3.55 \times 9.80 = 34.8$ kilojoules, that is, $34.8/0.850 \approx 40.9$ kilojoules per gram.
:::

::: esercizio The endothermic dissolving [medio]
In a cup with a constant of 18 joules per kelvin 4.00 grams of ammonium nitrate, molar mass 80.04, are dissolved in a hundred millilitres of water, and the temperature falls by 2.9 degrees. What enthalpy of solution is obtained per mole? Is the result consistent with the value of 25.7 kilojoules per mole in the tables?
>>> soluzione
The moles are 0.0500; the heat absorbed is $(104 \times 4.186 + 18) \times 2.9 \approx 1310$ joules, that is, $+26.2$ kilojoules per mole. It is consistent to within two per cent.
:::

---
id: m13
titolo: The capacitors that swelled
sottotitolo: Case of the outpost closed after three failures of the converter that fed its installations, reconstructed with the structure of electrolytic capacitors, the extremely thin oxide layer that acts as the dielectric, the energy that capacitors release when they give way and the rule that links their lifetime to temperature
tipo: caso
livello: applica
minuti: 40
luogo: sito:abbandonato
concetti: dielectrics and dielectric constant; dielectric strength and discharge in gases; capacity; parallel-plate capacitor; energy of the capacitor; capacitors in series and in parallel
fonti: Book of the galaxy, chapter “Electric potential and energy”, paragraphs “Potential, conductors, capacitance and dielectrics” and “Energy stored in a capacitor”; for the ten-degree rule, the technical notes of the manufacturers of electrolytic capacitors; the story of the outpost is invented
---
## The Mone outpost {#avamposto}

The Mone outpost was set up in the first years of the colony on a level stretch of gravel, halfway between the city and the southern mines, as a shelter and depot for rover convoys. It had a sealed living module, a generator with solar cells and a converter that turned the direct voltage of the panels and batteries into the alternating voltage for the pumps, the air exchange and the heating of the berths. To keep the inside of the cabin cool the converter had been mounted outside, in a metal cabinet set against the hull and cooled by the air of the planet.

Within two years the converter failed three times. The first time it stopped at night, and the settlers on duty spent ten hours with the air exchange running on the emergency batteries. The second time it broke down during a storm. The third, the technicians who arrived from {{colonia}} found the cabinet full of an acrid smell, the inner walls stained with a dark liquid and a row of capacitors with their lids swollen and torn open. The outpost was closed, and Nkechi Eze, who had only just arrived, was given the task of finding out what had happened.

## The electrolytic capacitor {#elettrolitico}

The capacitors of the converter were aluminium electrolytics, cylinders as large as a drinks can with capacitances of thousands of microfarads at a few hundred volts. Inside there is a rolled strip of aluminium, which acts as the first plate. Its surface has been chemically etched until it became a sponge of microscopic cavities, which multiply its area by tens of times. On it, by an electrochemical process, a layer of aluminium oxide is grown, an excellent insulator with a relative permittivity of about 9. The second plate is a conducting liquid, the electrolyte, which penetrates into all the cavities and fits the surface of the oxide as water fits the inside of a sponge.

The secret of the capacitance lies in the thickness of the oxide. The layer grows by a little more than a nanometre for every volt of the voltage with which it is formed: for a 450 V capacitor it is about six tenths of a micrometre thick. By the formula of the parallel-plate capacitor, every square metre of surface is worth

$$\frac{C}{A} = \frac{\varepsilon_r\varepsilon_0}{d} \approx \frac{9 \cdot 8.85 \times 10^{-12}}{6 \times 10^{-7}}\ \text{F/m}^2 \approx 1.3 \times 10^{-4}\ \text{F/m}^2,$$

and the area multiplied by the etching brings the capacitance of such a cylinder to thousands of microfarads. The field in the oxide, at the rated voltage, is enormous: $450\ \text{V}/6 \times 10^{-7}\ \text{m} \approx 7 \times 10^8$ V/m, more than two hundred times the dielectric strength of the air of Earth. The oxide withstands it because it is compact and free of defects; when it is damaged at one point, the small current that passes repairs it by making it grow again.

## What heat does {#calore}

The electrolyte is the weak point. It is a liquid, and with heat it slowly evaporates through the seals. As part of it is lost, the second plate stops wetting all the cavities, the capacitance falls and the internal resistance of the capacitor grows. A higher internal resistance heats the capacitor more at every cycle of charge and discharge, and the heat speeds up evaporation. The process feeds itself.

Manufacturers give for each model a maximum temperature, usually 85 or 105 degrees, and a guaranteed lifetime at that temperature, between a thousand and ten thousand hours. For other temperatures a practical rule is used, based on the law by which temperature speeds up chemical reactions: the lifetime doubles for every ten degrees less and halves for every ten degrees more.

Nkechi finds the decisive fact in the registers of the outpost. The capacitors fitted were 85-degree models with a lifetime of 2000 hours. In the outdoor cabinet the air came in already at {{Tc|0}} degrees, and the heat produced by the converter itself raised the temperature of the components by about ten degrees. At about 96 degrees the ten-degree rule reduces the lifetime to

$$2000\ \text{h} \cdot 2^{(85-96)/10} \approx 930\ \text{h},$$

less than forty days of continuous operation. The capacitors of the outpost were good components, but suited to another planet.

## The energy that gives way {#energia}

The cabinet contained four capacitors of 2200 µF connected in parallel, at a working voltage of 400 V. In parallel the capacitances add up, and the set stored

$$U = \tfrac12 \cdot 4 \cdot 2.2 \times 10^{-3}\ \text{F} \cdot (400\ \text{V})^2 \approx 700\ \text{J}.$$

When an aged capacitor gives way, the oxide is punctured at one point and the two plates come into contact through a channel of a few micrometres. The other capacitors in parallel also discharge through that channel, and hundreds of joules are released in a few milliseconds in a minute volume. The electrolyte boils and the pressure grows. The lids of capacitors have a cross-shaped groove made on purpose, which opens like a safety valve, and the swollen, torn lids found in the cabinet are the sign that the valves worked. The dark liquid on the walls was the expelled electrolyte.

## The conclusions {#conclusioni}

Nkechi’s report came to four recommendations, still in force. Every component to be mounted outside must be chosen for the temperature of the planet plus its own heating, with a margin; for a 105-degree electrolytic with a lifetime of 5000 hours, at the same temperature of 96 degrees, the ten-degree rule promises about 9300 hours, more than a year. Wherever possible, electrolytic capacitors must be replaced with plastic-film capacitors, which hold less but have no liquid to lose. Outdoor cabinets must be actively cooled, like that of the supercapacitors at the Solten outpost. And capacitors must be checked periodically by measuring their capacitance and internal resistance, because their ageing shows in the numbers long before it shows in the lids.

## Summary {#riassunto}

An aluminium electrolytic capacitor owes its large capacitance to an oxide dielectric about a nanometre thick per volt and to an etched plate of enormous area; the second plate is a liquid electrolyte. Heat makes the electrolyte evaporate, the capacitance falls and the internal resistance grows, and the process speeds up. The lifetime halves for every ten degrees more. At the Mone outpost 85-degree capacitors, mounted in a cabinet exposed to more than eighty degrees, lasted a few weeks; when they gave way, they released hundreds of joules in a few milliseconds.

## Check questions {#controllo}

::: esercizio The ten-degree rule [base]
A capacitor guaranteed for 4000 hours at 105 degrees works at 75 degrees. What lifetime can be expected?
>>> soluzione
Thirty degrees less are three doublings: $4000 \cdot 2^3 = 32{,}000$ hours, almost four years.
:::

::: esercizio The thickness of the oxide [medio]
With a growth of 1.3 nm per volt, how thick is the oxide of a capacitor formed at 100 V, and what capacitance per square metre does it have, with a relative permittivity of 9?
>>> soluzione
$d \approx 130$ nm; $C/A = 9 \cdot 8.85 \times 10^{-12}/1.3 \times 10^{-7} \approx 6.1 \times 10^{-4}$ F/m². A capacitor for lower voltages has a thinner oxide and more capacitance per unit area.
:::

::: esercizio Series or parallel [medio]
If the four capacitors had been connected in series instead of in parallel, what capacitance and what maximum voltage would the set have had, with 450 V each?
>>> soluzione
In series $C = 2200/4 = 550$ µF and the voltages add up to 1800 V, provided they are shared equally.
:::

---
id: m02
titolo: How deep things sink
sottotitolo: A field chapter on floating and on measurements of density, in the station’s laboratory where the volcanologist makes pumice float and weighs basalt in water, from the immersed fraction of a raft to the hydrostatic balance, from the hydrometer to the load line of ships that changes with the temperature of the water
tipo: capitolo
livello: applica
minuti: 55
luogo: sito:stazione
concetti: floating; immersed fraction; relative density; density measurements; apparent weight; hydrometer
fonti: Book of the galaxy, chapter “Buoyancy and Archimedes”, paragraphs “Floating: the immersed fraction” and “Apparent weight and measurements of density”; Merchant Shipping Act (London, 1876), on load lines
c-fl: 100*600/968
c-fp: 100*750/968
c-mr: 600*4*3*0.3
c-lr: (968-600)*4*3*0.3
c-rh: 968*0.500/(0.500-0.315)
c-r1: 1000*0.500/(0.500-0.315)
c-ds: 100*(1025/968-1)
c-dl: (0.012/968-0.012/1000)/(pi*0.004^2)*100
c-rx: 968*(0.500-0.290)/(0.500-0.315)
---
## The pumice that floats {#pomice}

The laboratory of the station of {{colonia}} takes up a whole floor of a block on piles, and is full of stones. Leilani Kahale, the volcanologist, collects the rocks emitted by the planet’s volcanoes, and of each of them measures the density first of all: it is the figure that says from what depth the magma comes, how much gas it contained and how it cooled. Tamar Ben-David helps her one afternoon a week.

The first experiment that Leilani shows her is a game. She puts into a basin of water a stone of dark basalt and a piece of pale pumice, twice as big. The basalt sinks; the pumice floats, with about three quarters of its volume below the surface of the water. Both are made of the same lava. The difference lies in the voids: pumice is a foam of volcanic glass, full of gas bubbles that were trapped when the lava cooled quickly, and its mean density, solid and bubbles together, is lower than that of water.

## The immersed fraction {#frazione}

A floating body is in equilibrium: its weight is equal to the buoyant force. The buoyant force, however, concerns only the immersed part, the volume $V_\text{in}$ of water displaced. At equilibrium

$$\rho_\text{body}\, V\, g = \rho_f\, V_\text{in}\, g \quad\Rightarrow\quad \frac{V_\text{in}}{V} = \frac{\rho_\text{body}}{\rho_f}.$$

It is the [immersed fraction](unit:physics-15#g-galleggiamento), equal to the ratio between the density of the body and that of the fluid, and independent of gravity and of the shape of the body. The ratio between the two densities is called relative density. For Leilani’s pumice, with a density of about 750 kg/m³, in the hot water of the basin, at 968 kg/m³, the immersed fraction is about {{fp|0}} per cent. For a wooden plank with a density of 600 kg/m³ it is about {{fl|0}} per cent.

On Earth the classic example is the iceberg. Ice has a density of about 917 kg/m³, sea water of about 1025, and the immersed fraction is almost 90 per cent: an iceberg shows a tenth of itself at the surface. On the planet, where the surface water is close to boiling, ice exists only in the colony’s freezers.

The immersed fraction of a floating body adjusts itself. If a piece of wood is pushed lower down, it displaces more water and receives a buoyant force greater than its weight, which brings it back up; if it is lifted, the buoyant force falls and the wood comes down again. The equilibrium of floating, at least for vertical movements, is stable.

## The load of a raft {#zattera}

The same formula says how much load a floating body can bear. A wooden raft 4 metres long, 3 wide and 30 centimetres thick, with a density of 600 kg/m³, has a mass of about {{mr|0}} kg. Completely immersed it would displace 3.6 cubic metres of hot water, that is about 3500 kg. The difference, about {{lr|0}} kg, is the greatest load that the raft can carry before its deck is level with the water.

The reasoning is the one with which a ship is measured. The mass of a ship is expressed by its displacement, the mass of the water that it displaces, and a loaded ship displaces more water than an empty one: the difference between the two draughts, multiplied by the area of the section at the waterline and by the density of the water, gives the mass of the load. By the same principle ports estimate the load of a ship by reading on the hull how far it has sunk.

## The load line {#linea}

The immersed fraction depends on the density of the fluid, and the density of water changes with the temperature and with the dissolved salt. Sea water, being salty, is denser than fresh water by about two and a half per cent; hot water is less dense than cold water. A ship passing from a cold sea to a warm river sinks lower, because it has to displace a larger volume of a lighter water to bear the same weight.

The problem has a history linked to the safety of sailors. In the nineteenth century many British ships set off overloaded, and many sank. The member of Parliament Samuel Plimsoll led a long campaign to impose a line painted on the hull, beyond which the ship must not sink; the Merchant Shipping Act of 1876 made it compulsory, and since then the line has borne his name. Modern ships carry several lines side by side, one for each type of water and of season: lower for the salty, cold winter water of the northern seas, higher for the fresh, warm water of tropical rivers.

On the planet, a boat calibrated on the Earth’s sea water, at 1025 kg/m³, would have an immersed volume about {{ds|1}} per cent greater in the hot water of the thermal lakes.

## The hydrostatic balance {#bilancia}

The second measurement that Leilani shows Tamar is the one that the volcanologist repeats every day. She hangs a fragment of basalt from the hook beneath the pan of an electronic balance, weighs it in air and then weighs it immersed in a glass of water, without letting it touch the walls. The balance, calibrated in kilograms, shows 0.500 in air and 0.315 in water.

The difference between the two readings, 0.185, is the mass of the displaced water, and so, divided by the density of the water, the volume of the stone. The density of the stone is

$$\rho = \rho_f\,\frac{m}{m - m_\text{app}} = 968 \times \frac{0.500}{0.185} \approx {{rh|0}}\ \text{kg/m}^3,$$

that of a vesicular basalt, with a few bubbles. Leilani insists on one detail: the density of the water has to be measured, or read in a table at the temperature of the glass. If Tamar had used the value for cold water, 1000 kg/m³, she would have found about {{r1|0}} kg/m³, an error of three per cent, enough to confuse two different rocks. It is the method of [apparent weight](unit:physics-15#g-densita), and its precision depends above all on how well the fluid is known.

The hydrostatic balance has a decisive advantage for a geologist: it measures the volume of an object of any shape, down to the most irregular fragment, without having to measure it with a ruler.

## The hydrometer {#densimetro}

The inverse method measures the density of a liquid with a known body. The hydrometer is a closed glass tube, ballasted at the bottom with lead or shot, with a thin graduated stem at the top. Immersed in a liquid, it floats upright and sinks until it displaces a weight of liquid equal to its own weight: in a dense liquid it sinks a little, in a light one further. The mark on the stem that coincides with the surface of the liquid gives the density.

The thin stem makes the instrument sensitive. For a hydrometer of 12 grams with a stem 8 millimetres in diameter, the difference in density between the hot water of the pool and the cold water of the tap is enough to shift the waterline by about {{dl|1}} centimetres along the stem: the 4 tenths of a cubic centimetre of extra water that the instrument has to displace are spread over a thin stem. It is the instrument that Tamar will build with a straw and a few lead pellets, and that the colony’s greenhouses use to check the concentration of the nutrient solutions.

## The stone as a probe {#sonda}

The hydrostatic balance also works the other way round, and Leilani uses it to measure the density of the liquids collected in the pools of the geysers, which are laden with salts. The fragment of basalt, whose volume she now knows, becomes a probe: she weighs it immersed in the water of a pool and obtains 0.290 instead of 0.315. The buoyant force is greater, because the liquid is denser. Since the volume of the stone is the same, the ratio between the two buoyant forces is equal to the ratio between the densities of the two liquids, and the density of the water of the pool is

$$\rho_\text{pool} = 968 \times \frac{0.500 - 0.290}{0.500 - 0.315} \approx {{rx|0}}\ \text{kg/m}^3.$$

The water of the geyser pool is denser than that of the cooling pool by more than ten per cent: it contains many dissolved salts, brought from the hot subsoil. Tamar observes that with a single stone and a balance all the liquids of the planet can be compared, provided the stone is insoluble and does not absorb the liquid into its pores; for this reason Leilani has varnished the fragment of basalt, closing its open bubbles, and always weighs it at the same temperature.

## Summary {#riassunto}

A floating body sinks until the weight of the displaced fluid equals its weight, and the immersed fraction is equal to the ratio between the density of the body and that of the fluid, independent of gravity. The load that a floating body can carry is the difference between the weight of the fluid that it would displace if completely immersed and its own weight. The immersed fraction changes with the density of the fluid, and so with the temperature and with the salt, and for this reason ships carry different load lines for different waters. The hydrostatic balance measures the density of a solid from its weight in air and immersed, provided the density of the fluid is known; the hydrometer measures the density of a liquid from the depth at which it floats.

## Check questions {#controllo}

::: esercizio Pumice and basalt [base]
A pumice has a density of 500 kg/m³. What fraction of its volume is above the surface of the hot water of the basin?
>>> soluzione
The immersed fraction is $500/968 \approx 0.52$, and the emerged one about 48 per cent.
:::

::: esercizio The loaded raft [medio]
Four people of 80 kg with 200 kg of tools climb onto the raft of the text. By how much does the raft sink compared with when it is empty?
>>> soluzione
The load is 520 kg, and has to displace 520 kg more water, that is $520/968 \approx 0.54$ m³. Divided by the area of the raft, 12 m², this gives about 4.5 cm.
:::

::: esercizio The balance and the temperature [medio]
A sample weighs 0.800 kg in air and 0.500 kg immersed in water at 25 °C, whose density is 997 kg/m³. Work out the density of the sample, and the error made by using 968 kg/m³.
>>> soluzione
$\rho = 997 \times 0.800/0.300 \approx 2660$ kg/m³; with 968 kg/m³ about 2580 kg/m³ would be obtained, three per cent less.
:::

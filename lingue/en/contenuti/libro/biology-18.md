---
unit: biology-18
titolo: Extremophiles
sottotitolo: Heat, cold, salt, acidity, pressure and radiation: the limits of known life and what they teach about other worlds
volume: Biology volume
fonte: Original text; main references A. M. Shaw, Astrochemistry, §1.3, 9.4; J. R. Morris et al., Biology: How Life Works, 2nd ed., §26.4, 26.5
---

## Before you start {#apertura}

In 1956, in a laboratory in Oregon, some cans of meat were sterilised with doses of gamma rays thousands of times higher than those lethal to a human being. After some time the meat went bad all the same. The culprit was a bacterium that had survived the irradiation, today called *Deinococcus radiodurans*, able to withstand doses of radiation that break its DNA into hundreds of pieces and to rebuild it in a few hours. A few years later, in 1966, Thomas Brock found bacteria growing in the hot springs of Yellowstone park at temperatures close to boiling; one of them, *Thermus aquaticus*, supplied the enzyme that made the multiplication of DNA in the laboratory possible.

Since then organisms have been discovered that live above a hundred degrees, in marine sediments kilometres deep, in water saturated with salt, in waters as acidic as gastric juice, in the brine veins of the permafrost. These organisms are called **extremophiles**. The term is anthropocentric: a bacterium that grows at a hundred degrees dies at room temperature, and for it the extreme environment is ours.

For astrobiology extremophiles are essential for two reasons. They show the physical and chemical limits within which life on Earth works, and therefore which environments of other planets might host it. They also show which organisms might survive a journey through space, on probes or in rocks, a problem that concerns both panspermia and planetary protection.

::: obiettivi
- classify extremophiles according to the environmental factor to which they are adapted;
- explain with what molecular adaptations cells withstand heat, cold, salt, acidity and pressure;
- use water activity and the boiling temperature under pressure to discuss the limits of life;
- describe inactivation by radiation with the decimal dose and calculate the surviving fraction;
- distinguish growth from survival in a state of dormancy;
- compare the limits of life on Earth with the conditions of Mars and of the icy moons.
:::

The chapter uses the pH of the chapter [Acids, bases and pH](unit:chemistry-21), the pressure of the chapter [Fluids and pressure](unit:physics-14) and the phase transitions of the chapter [States of matter and transitions](unit:chemistry-11).

## What extreme means {#definizioni}

Extremophiles are classified according to the environmental factor to which they are adapted. The definitions used most often are these.

| Name | Environment | Indicative criterion |
|---|---|---|
| hyperthermophile | hot | optimal growth at $80\ ^\circ\mathrm C$ or above |
| thermophile | hot | optimal growth between $45$ and $80\ ^\circ\mathrm C$ |
| psychrophile | cold | optimal growth below $15\ ^\circ\mathrm C$ |
| halophile | salty | requires at least $0.2$ mol/L of salt |
| acidophile | acidic | optimal growth at pH $3$ or below |
| alkaliphile | basic | optimal growth at pH $9$ or above |
| piezophile | high pressure | faster growth above $10$ MPa |
| xerophile | dry | growth at low water activity |
| radiotolerant | radiation | resistance to high doses of ionising radiation |

For temperature the groups are arranged along a range of almost a hundred and forty degrees (figure 1).

::: figura temperatura
{"w":820,"h":262,"items":[{"t":"text","p":[186,54],"s":"psychrophiles","c":"force2","size":12,"a":"end"},{"t":"rect","p":[220,41,140,18],"c":"force2","r":3},{"t":"text","p":[186,94],"s":"mesophiles","c":"force3","size":12,"a":"end"},{"t":"rect","p":[320,81,148,18],"c":"force3","r":3},{"t":"text","p":[186,134],"s":"thermophiles","c":"force4","size":12,"a":"end"},{"t":"rect","p":[440,121,160,18],"c":"force4","r":3},{"t":"text","p":[186,174],"s":"hyperthermophiles","c":"force","size":12,"a":"end"},{"t":"rect","p":[540,161,228,18],"c":"force","r":3},{"t":"line","p":[200,205,800,205],"c":"ax","w":1.4},{"t":"line","p":[200,205,200,211],"c":"ax","w":1.2},{"t":"text","p":[200,227],"s":"−20","c":"muted","size":10},{"t":"line","p":[280,205,280,211],"c":"ax","w":1.2},{"t":"text","p":[280,227],"s":"0","c":"muted","size":10},{"t":"line","p":[360,205,360,211],"c":"ax","w":1.2},{"t":"text","p":[360,227],"s":"20","c":"muted","size":10},{"t":"line","p":[440,205,440,211],"c":"ax","w":1.2},{"t":"text","p":[440,227],"s":"40","c":"muted","size":10},{"t":"line","p":[520,205,520,211],"c":"ax","w":1.2},{"t":"text","p":[520,227],"s":"60","c":"muted","size":10},{"t":"line","p":[600,205,600,211],"c":"ax","w":1.2},{"t":"text","p":[600,227],"s":"80","c":"muted","size":10},{"t":"line","p":[680,205,680,211],"c":"ax","w":1.2},{"t":"text","p":[680,227],"s":"100","c":"muted","size":10},{"t":"line","p":[760,205,760,211],"c":"ax","w":1.2},{"t":"text","p":[760,227],"s":"120","c":"muted","size":10},{"t":"text","p":[500,248],"s":"growth temperature, °C","c":"ax","size":11},{"t":"line","p":[220,28,220,196],"c":"muted","w":1,"dash":true},{"t":"text","p":[220,22],"s":"−15 °C","c":"muted","size":10},{"t":"line","p":[768,28,768,196],"c":"muted","w":1,"dash":true},{"t":"text","p":[768,22],"s":"122 °C","c":"muted","size":10},{"t":"line","p":[280,28,280,196],"c":"force2","w":1,"dash":true},{"t":"text","p":[280,22],"s":"0 °C","c":"force2","size":10},{"t":"line","p":[680,28,680,196],"c":"force4","w":1,"dash":true},{"t":"text","p":[680,22],"s":"100 °C","c":"force4","size":10}]}
---
Typical ranges of growth temperature of the four thermal groups, in schematic form. The outer dashed lines indicate the documented limits of growth, $-15$ and $122\ ^\circ\mathrm C$; the inner ones the freezing and boiling of water at atmospheric pressure.
:::

It is best to distinguish between **extremophiles**, which require the extreme condition to grow at their best, and **extremotolerant** organisms, which withstand it without preferring it. *Deinococcus radiodurans* is radiotolerant: it grows very well without radiation, which does not exist in nature at the doses it withstands. Many organisms are **polyextremophiles**, adapted to several factors together: the archaea of hot acid springs live at pH $2$ and at $80\ ^\circ\mathrm C$, many halophiles also withstand strong ultraviolet radiation.

A second distinction is between **growth** and **survival**. An organism grows when it multiplies; it survives when it stays alive, perhaps in a state of dormancy, without multiplying, and can start growing again when conditions improve. The limits of survival are much wider than those of growth: bacterial spores survive conditions in which no cell could divide. For the habitability of a planet what counts is the limits of growth; for the transport of life from one world to another, those of survival.

## Living in the heat {#caldo}

The organisms that grow best above eighty degrees are almost all archaea, together with a few bacteria such as *Aquifex* and *Thermotoga*, and live in submarine vents and in hot springs on land. The record for growth temperature belongs to a strain of the methanogenic archaeon *Methanopyrus kandleri*, isolated from a hydrothermal vent of the Central Indian Ridge, which in 2008 proved able to multiply at $122\ ^\circ\mathrm C$ under a pressure of $20$ MPa. *Pyrolobus fumarii* grows up to $113\ ^\circ\mathrm C$ and survives for an hour in an autoclave at $121\ ^\circ\mathrm C$, the temperature used to sterilise medical instruments.

Heat threatens all the molecules of the cell. Proteins unfold, membranes become too fluid and let protons through, DNA separates into its two strands, and small molecules such as ATP are hydrolysed spontaneously in a few minutes. Hyperthermophiles respond with many adaptations.

- **More rigid proteins.** Their proteins have more ionic bonds between charged amino acids, more compact hydrophobic cores and fewer flexible loops. Molecules called **chaperonins** help to refold those that unfold.
- **Membranes of different lipids.** The membranes of archaea are made of lipids with ether bonds, more resistant to hydrolysis than the ester bonds of bacteria, and in many hyperthermophiles the chains of the lipids cross the whole membrane, forming a single layer instead of two.
- **Protected DNA.** Many hyperthermophiles have reverse gyrase, an enzyme that winds DNA in the direction opposite to the normal one and makes it more difficult to separate, and proteins that bind it and stabilise it.

The upper limit of life is not known with certainty. In 2003 an archaeon called “strain 121” was described as able to grow at $121\ ^\circ\mathrm C$ and to survive at $130\ ^\circ\mathrm C$; the result, however, has not been confirmed by other laboratories. Many researchers estimate that the limit lies between $120$ and $150\ ^\circ\mathrm C$, the temperature beyond which ATP and other essential small molecules decompose faster than a cell can rebuild them.

To live at $122\ ^\circ\mathrm C$ liquid water is needed, and water stays liquid above a hundred degrees only under pressure. The boiling temperature grows with pressure: about $180\ ^\circ\mathrm C$ at $1$ MPa, $264\ ^\circ\mathrm C$ at $5$ MPa, $311\ ^\circ\mathrm C$ at $10$ MPa (figure 2). In the sea the pressure increases by about $1$ MPa every hundred metres, and below about $2.2$ kilometres it exceeds the critical pressure of water, $22.1$ MPa, beyond which the distinction between liquid and vapour disappears. This is why deep hydrothermal vents emit fluids at $350$ or $400\ ^\circ\mathrm C$ without boiling.

::: figura ebollizione
{"w":880,"h":330,"items":[{"t":"rect","p":[80,206.8,600,73.2],"c":"muted","r":0},{"t":"axes","o":[80,280],"x":[780,"pressure, MPa"],"y":[260,"temperature, °C"],"sx":24,"sy":0.6,"xt":[[0,"0"],[5,"5"],[10,"10"],[15,"15"],[20,"20"],[25,"25"]],"yt":[[0,"0"],[100,"100"],[200,"200"],[300,"300"],[400,"400"]]},{"t":"plot","o":[80,280],"sx":24,"sy":0.6,"pts":[[0.1013,100],[0.5,151.8],[1,179.9],[2,212.4],[5,263.9],[8.6,300],[10,311],[15,342.2],[20,365.8],[22.064,373.95]],"c":"force2","w":2.6},{"t":"circle","p":[609.5,55.6,5],"c":"force"},{"t":"text","p":[599.5,49.6],"s":"critical point","c":"force","size":11,"a":"end"},{"t":"text","p":[368,130],"s":"liquid","c":"ax","size":12},{"t":"text","p":[176,82],"s":"vapour","c":"ax","size":12},{"t":"text","p":[89.6,200.8],"s":"observed growth: up to 122 °C","c":"ax","size":11,"a":"start"},{"t":"text","p":[200,314],"s":"≈ 0.5 km","c":"muted","size":10},{"t":"text","p":[320,314],"s":"≈ 1 km","c":"muted","size":10},{"t":"text","p":[440,314],"s":"≈ 1.5 km","c":"muted","size":10},{"t":"text","p":[560,314],"s":"≈ 2 km","c":"muted","size":10}]}
---
Boiling temperature of water as a function of pressure, with the corresponding ocean depth. The regions above the curve are vapour, those below it liquid; the curve ends at the critical point, at $22.1$ MPa and $374\ ^\circ\mathrm C$. The coloured band indicates the temperatures at which the growth of microorganisms has been observed.
:::

::: esempio How deep a vent at 300 degrees is
A vent emits liquid water at $300\ ^\circ\mathrm C$. From the boiling curve, water stays liquid at this temperature if the pressure exceeds about $8.6$ MPa. In the sea the pressure grows by $\rho g\approx1025\cdot9.81\approx1.0\cdot10^4$ Pa per metre, and so the vent must be at more than

$$h\approx\frac{8.6\cdot10^6-1.0\cdot10^5}{1.0\cdot10^4}\ \mathrm m\approx850\ \mathrm m$$

of depth. Higher up the fluid would boil as it rises, as happens in geysers.
:::

## Living in the cold {#freddo}

More than three quarters of the biosphere of the Earth is permanently below five degrees: the deep oceans, the polar regions, the permafrost, the glaciers, the upper atmosphere. Cold slows down all chemical reactions, stiffens membranes and, above all, turns water into ice, whose crystals can tear cells apart.

**Psychrophiles** compensate in various ways. Their membranes contain more unsaturated or branched fatty acids, which stay fluid at low temperature, as seed oil stays liquid in the refrigerator while butter hardens. Their enzymes have more flexible structures, which work even when thermal agitation is scarce. Many produce **antifreeze** proteins, which bind to small ice crystals and prevent them from growing, and accumulate solutes such as sugars and amino acids that lower the freezing point of the cytoplasm.

The lower limit of growth is fixed above all by the availability of liquid water. In sea ice and in the permafrost liquid water survives in thin brine veins between the crystals, because the salt lowers its freezing point. In 2013 Nadia Mykytczuk and co-workers described the bacterium *Planococcus halocryophilus*, isolated from the permafrost of the Canadian Arctic, able to divide at $-15\ ^\circ\mathrm C$, the lowest temperature documented for growth, and to maintain a metabolic activity at $-25\ ^\circ\mathrm C$.

::: approfondimento The lake that does not freeze
In the Dry Valleys of Antarctica, one of the coldest and driest regions of the Earth, lies Don Juan Pond, about ten centimetres deep and so rich in calcium chloride that it stays liquid even at $-50\ ^\circ\mathrm C$. It is one of the places most similar to the brines that might form today on the surface of Mars. Whether active microorganisms live in the pond is still debated: there is microbial life around it, while in the water itself the evidence is ambiguous. The case shows that liquid water is necessary for life, and that it may not be enough when it is too salty.
:::

## Available water: salt and dryness {#sale}

A cell needs liquid water, and the water must be available, that is, not held too tightly by solutes. The quantity that measures this availability is **water activity**.

::: definizione Water activity
The water activity $a_w$ of a solution or of a material is the ratio of the pressure of the water vapour in equilibrium with it to that of pure water at the same temperature:

$$a_w=\frac{p}{p_0}.$$

It is $1$ for pure water and decreases when water is bound by solutes or surfaces; it coincides with the relative humidity of the air in equilibrium with the sample.
:::

For an ideal solution the water activity is equal to the mole fraction of the water, as Raoult’s law predicts. A litre of water contains about $55.5$ moles of molecules; dissolving in it one mole of sodium chloride, which separates into two moles of ions, the mole fraction of the water becomes $55.5/57.5\approx0.965$. Real concentrated solutions deviate from ideal behaviour: a saturated solution of sodium chloride has $a_w\approx0.75$, lower than Raoult’s law predicts (figure 3).

::: figura acqua
{"w":780,"h":210,"items":[{"t":"line","p":[60,150,760,150],"c":"ax","w":1.6},{"t":"line","p":[60,150,60,157],"c":"ax","w":1.2},{"t":"text","p":[60,173],"s":"0.5","c":"muted","size":10},{"t":"line","p":[200,150,200,157],"c":"ax","w":1.2},{"t":"text","p":[200,173],"s":"0.6","c":"muted","size":10},{"t":"line","p":[340,150,340,157],"c":"ax","w":1.2},{"t":"text","p":[340,173],"s":"0.7","c":"muted","size":10},{"t":"line","p":[480,150,480,157],"c":"ax","w":1.2},{"t":"text","p":[480,173],"s":"0.8","c":"muted","size":10},{"t":"line","p":[620,150,620,157],"c":"ax","w":1.2},{"t":"text","p":[620,173],"s":"0.9","c":"muted","size":10},{"t":"line","p":[760,150,760,157],"c":"ax","w":1.2},{"t":"text","p":[760,173],"s":"1.0","c":"muted","size":10},{"t":"text","p":[410,196],"s":"water activity","c":"ax","size":11},{"t":"rect","p":[417,112,343,12],"c":"force2","r":2},{"t":"text","p":[411,122],"s":"halophilic prokaryotes","c":"force2","size":11,"a":"end"},{"t":"rect","p":[214,86,546,12],"c":"force3","r":2},{"t":"text","p":[208,96],"s":"xerophilic moulds","c":"force3","size":11,"a":"end"},{"t":"line","p":[760,46,760,146],"c":"muted","w":1,"dash":true},{"t":"text","p":[758,40],"s":"pure water","c":"ax","size":11,"a":"end"},{"t":"line","p":[732,64,732,146],"c":"muted","w":1,"dash":true},{"t":"text","p":[730,58],"s":"sea water","c":"ax","size":11,"a":"end"},{"t":"line","p":[620,46,620,146],"c":"muted","w":1,"dash":true},{"t":"text","p":[620,40],"s":"limit of common yeast","c":"ax","size":11},{"t":"line","p":[417,64,417,146],"c":"muted","w":1,"dash":true},{"t":"text","p":[417,58],"s":"saturated salt","c":"ax","size":11},{"t":"line","p":[200,46,200,146],"c":"muted","w":1,"dash":true},{"t":"text","p":[200,40],"s":"honey","c":"ax","size":11},{"t":"line","p":[60,64,60,146],"c":"muted","w":1,"dash":true},{"t":"text","p":[66,58],"s":"special regions","c":"ax","size":11,"a":"start"}]}
---
Scale of water activity, with some materials and the growth limits of the most tolerant groups of microorganisms. Below about $0.6$ no known organism multiplies, even though many survive in a state of dormancy.
:::

When the external water activity is low, water tends to leave the cell by osmosis, and the cell becomes dehydrated. **Halophiles** use two strategies. The halophilic archaea of the group Haloarchaea accumulate in the cytoplasm potassium chloride at concentrations comparable to those of the external salt; to withstand this concentration, their proteins have surfaces rich in acidic, negatively charged amino acids, which keep them hydrated and which would make them precipitate in fresh water. Many bacteria and algae instead accumulate **compatible solutes**, small organic molecules such as glycine betaine, ectoine or glycerol, which balance the osmotic pressure without disturbing the proteins.

The most halophilic prokaryotes multiply in saturated salt, at water activity $0.755$; a 2015 study led by Andrew Stevenson and John Hallsworth estimated by extrapolation theoretical limits down to $0.611$ for the most tolerant. Some xerophilic moulds, which grow on jams and dried fruit, multiply at values just above $0.6$. The authors suggest that there is a common limit for the three domains, fixed by the physics of water and of macromolecules, around $0.6$.

## Living in acid and in base {#ph}

The pH of natural environments ranges from negative values, in some mine waters rich in sulfuric acid, to $12$ and beyond in alkaline lakes and in springs that cross mantle rocks. Cells, however, keep their cytoplasm close to neutral, because many enzymes and DNA are damaged at extreme pH; human blood too is regulated within a very narrow range, between $7.35$ and $7.45$.

Extreme **acidophiles** live in waters in which the concentration of hydrogen ions is millions of times that of their cytoplasm. The archaeon *Picrophilus torridus*, isolated from Japanese volcanic soils, grows at pH $0$, with an optimum at pH $0.7$ and at $60\ ^\circ\mathrm C$, keeping its cytoplasm around pH $4.6$. The membranes of acidophiles are only very slightly permeable to protons, and many reverse the electric potential of the membrane, making the inside positive to repel hydrogen ions. The river Tinto, in Spain, with iron-red waters at pH close to $2$, is studied as an analogue of the ancient acidic and iron-rich environments of Mars.

::: esempio The pH jump across a membrane
An acidophile lives at pH $1.0$ and keeps its cytoplasm at pH $6.0$. The difference is $5$ pH units, so the concentration of hydrogen ions outside is $10^5$, a hundred thousand times, that inside. The gradient pushes protons to enter, and the cell has to spend energy to expel them; it is also a resource, however, because the flow of protons through ATP synthase produces ATP, as we see in the chapter [Respiration, fermentation and chemosynthesis](unit:biology-19).
:::

**Alkaliphiles** face the opposite problem: outside protons are scarce, and the cell has to retain them or use sodium ions in their place to produce energy. *Alkaliphilus transvaalensis*, isolated from the waters of a South African gold mine more than three kilometres deep, grows up to pH $12.5$.

## Living under pressure {#pressione}

The pressure increases by about $10$ MPa for every kilometre of ocean depth. In the Mariana Trench, at almost $11$ kilometres, it exceeds $110$ MPa, more than a thousand times atmospheric pressure. Three quarters of the volume of the oceans is above $10$ MPa, the threshold beyond which we speak of high pressure. The pressure grows almost linearly with depth (figure 4).

::: figura pressione
{"w":880,"h":305,"items":[{"t":"axes","o":[80,270],"x":[780,"depth in the ocean, km"],"y":[250,"pressure, MPa"],"sx":55,"sy":1.6,"xt":[[0,"0"],[2,"2"],[4,"4"],[6,"6"],[8,"8"],[10,"10"],[12,"12"]],"yt":[[0,"0"],[20,"20"],[40,"40"],[60,"60"],[80,"80"],[100,"100"],[120,"120"],[140,"140"]]},{"t":"plot","o":[80,270],"sx":55,"sy":1.6,"pts":[[0,0.1],[0.1,1.106],[0.2,2.112],[0.3,3.118],[0.4,4.124],[0.5,5.13],[0.6,6.136],[0.7,7.142],[0.8,8.148],[0.9,9.154],[1,10.16],[1.1,11.166],[1.2,12.172],[1.3,13.178],[1.4,14.184],[1.5,15.19],[1.6,16.196],[1.7,17.202],[1.8,18.208],[1.9,19.214],[2,20.22],[2.1,21.226],[2.2,22.232],[2.3,23.238],[2.4,24.244],[2.5,25.25],[2.6,26.256],[2.7,27.262],[2.8,28.268],[2.9,29.274],[3,30.28],[3.1,31.286],[3.2,32.292],[3.3,33.298],[3.4,34.304],[3.5,35.31],[3.6,36.316],[3.7,37.322],[3.8,38.328],[3.9,39.334],[4,40.34],[4.1,41.346],[4.2,42.352],[4.3,43.358],[4.4,44.364],[4.5,45.37],[4.6,46.376],[4.7,47.382],[4.8,48.388],[4.9,49.394],[5,50.4],[5.1,51.406],[5.2,52.412],[5.3,53.418],[5.4,54.424],[5.5,55.43],[5.6,56.436],[5.7,57.442],[5.8,58.448],[5.9,59.454],[6,60.46],[6.1,61.466],[6.2,62.472],[6.3,63.478],[6.4,64.484],[6.5,65.49],[6.6,66.496],[6.7,67.502],[6.8,68.508],[6.9,69.514],[7,70.52],[7.1,71.526],[7.2,72.532],[7.3,73.538],[7.4,74.544],[7.5,75.55],[7.6,76.556],[7.7,77.562],[7.8,78.568],[7.9,79.574],[8,80.58],[8.1,81.586],[8.2,82.592],[8.3,83.598],[8.4,84.604],[8.5,85.61],[8.6,86.616],[8.7,87.622],[8.8,88.628],[8.9,89.634],[9,90.64],[9.1,91.646],[9.2,92.652],[9.3,93.658],[9.4,94.664],[9.5,95.67],[9.6,96.676],[9.7,97.682],[9.8,98.688],[9.9,99.694],[10,100.7],[10.1,101.706],[10.2,102.712],[10.3,103.718],[10.4,104.724],[10.5,105.73],[10.6,106.736],[10.7,107.742],[10.8,108.748],[10.9,109.754],[11,110.76],[11.1,111.766],[11.2,112.772],[11.3,113.778],[11.4,114.784],[11.5,115.79],[11.6,116.796],[11.7,117.802],[11.8,118.808],[11.9,119.814],[12,120.82]],"c":"force2","w":2.6},{"t":"line","p":[80,62,740,62],"c":"force","w":1.2,"dash":true},{"t":"text","p":[91,56],"s":"limit of growth, 130 MPa","c":"force","size":11,"a":"start"},{"t":"circle","p":[217.5,229.6,5],"c":"force4"},{"t":"text","p":[227.5,243.6],"s":"typical hydrothermal vents","c":"force4","size":11,"a":"start"},{"t":"circle","p":[352.8,190,5],"c":"force4"},{"t":"text","p":[362.8,204],"s":"Thermococcus piezophilus, 50 MPa","c":"force4","size":11,"a":"start"},{"t":"circle","p":[679.5,94.4,5],"c":"force4"},{"t":"text","p":[669.5,86.4],"s":"Mariana Trench","c":"force4","size":11,"a":"end"}]}
---
Pressure as a function of depth in the ocean, with some environments mentioned in the text. The dashed line indicates the highest pressure at which the growth of a microorganism has been observed.
:::

Pressure acts on life because it favours the states that occupy less volume, according to Le Chatelier’s principle of the chapter [Chemical equilibrium](unit:chemistry-19). It compresses membranes, which become less fluid, and can push proteins to unfold or to dissociate, because the unfolded protein, with the water that surrounds it, sometimes occupies a smaller volume. **Piezophiles** have membranes rich in unsaturated fatty acids, proteins less sensitive to compression, and accumulate solutes that stabilise the proteins.

The pressure record for growth belongs to *Thermococcus piezophilus*, an archaeon isolated in 2016 from a hydrothermal vent of the Caribbean Sea almost five kilometres deep, which grows best at $50$ MPa and $75\ ^\circ\mathrm C$, multiplies well up to at least $120$ MPa and with difficulty up to $130$ MPa.

::: nota The deep biosphere
Life does not stop at the bottom of the sea. Active microorganisms have been found in marine sediments down to about $2.5$ kilometres below the sea floor, in the waters of mines more than three kilometres deep, in the fractures of rocks at temperatures of tens of degrees. The most recent estimates indicate that the microorganisms of the continental and marine subsurface contain a considerable fraction of all the microbial biomass of the Earth. These ecosystems live extremely slowly, with cell turnover times of years or centuries, and obtain energy from reactions between rocks and water: they are the closest model to what might exist below the surface of Mars.
:::

## Withstanding radiation {#radiazione}

Ionising radiation, that is, gamma rays, X-rays and fast charged particles, gives up energy to the matter it crosses and breaks molecules, directly or by producing reactive radicals from the splitting of water. The amount of energy absorbed is measured in **grays**: $1\ \mathrm{Gy}$ corresponds to one joule absorbed by one kilogram of matter. For a human being a dose of about $4$ or $5\ \mathrm{Gy}$ received in a short time is lethal in half of the cases without treatment.

Microorganisms are much more resistant, and their sensitivity is measured with the **decimal dose** $D_{10}$, the dose that reduces tenfold the number of cells able to reproduce. If every equal dose kills the same fraction of the cells still alive, survival decreases exponentially, like the radioactive decay of the chapter [The first traces of life and geological time](unit:biology-16).

::: legge Survival under radiation
With a constant decimal dose $D_{10}$, the fraction $S$ of cells surviving after a dose $D$ is

$$S=10^{-D/D_{10}},$$

that is,

$$\log_{10}S=-\frac{D}{D_{10}}.$$

Every dose $D_{10}$ takes away a factor of ten; the logarithm of the survival decreases linearly with the dose.
:::

For common bacteria the decimal dose is of the order of a few hundred grays: for *Escherichia coli* about $0.3$ kGy. Bacterial spores have on average a $D_{10}$ of about $2$ kGy. *Deinococcus radiodurans* withstands $5$ kGy almost without losses, and its average decimal dose is around $10$ kGy (figure 5). Real curves often show an initial **shoulder**, a stretch of low doses in which survival decreases little because the damage is repaired, followed by the exponential stretch.

::: figura sopravvivenza
{"w":880,"h":305,"items":[{"t":"axes","o":[90,270],"x":[760,"dose, kGy"],"y":[250,"surviving fraction"],"sx":20,"sy":22,"xt":[[0,"0"],[5,"5"],[10,"10"],[15,"15"],[20,"20"],[25,"25"],[30,"30"]],"yt":[[10,"1"],[8,"10⁻²"],[6,"10⁻⁴"],[4,"10⁻⁶"],[2,"10⁻⁸"],[0,"10⁻¹⁰"]]},{"t":"plot","o":[90,270],"sx":20,"sy":22,"pts":[[0,10],[3,0]],"c":"force","w":2.6},{"t":"plot","o":[90,270],"sx":20,"sy":22,"pts":[[0,10],[20,0]],"c":"force3","w":2.6},{"t":"plot","o":[90,270],"sx":20,"sy":22,"pts":[[0,10],[30,7]],"c":"force2","w":2.6},{"t":"text","p":[158,268],"s":"common bacterium, 0.3 kGy","c":"force","size":11,"a":"start"},{"t":"text","p":[498,268],"s":"spores, 2 kGy","c":"force3","size":11,"a":"start"},{"t":"text","p":[686,134],"s":"Deinococcus, 10 kGy","c":"force2","size":11,"a":"end"}]}
---
Surviving fraction as a function of dose, on a logarithmic scale, for three values of the decimal dose typical of a common bacterium, of bacterial spores and of *Deinococcus radiodurans*. In the exponential model the curves are straight lines, with slope $-1/D_{10}$.
:::

::: esempio Ten kilograys
With $D_{10}=0.3$ kGy, a dose of $3$ kGy reduces the survivors $10^{3/0.3}=10^{10}$ times: of ten billion cells there remains, on average, one. With $D_{10}=10$ kGy, the same dose leaves $10^{-0.3}\approx0.5$, half of the cells. A dose of $10$ kGy, lethal to any animal, would reduce *Escherichia coli* by more than thirty orders of magnitude and *Deinococcus* by only one.
:::

The resistance of *Deinococcus* has several causes. Every cell contains from four to ten copies of the genome, so that a stretch damaged in one copy can be rebuilt by copying the others; the genome broken into hundreds of pieces is reassembled in a few hours by a very efficient repair system. The studies of Michael Daly and co-workers have shown that what counts above all is the protection of the proteins: the cell accumulates manganese complexes that neutralise oxygen radicals, and in this way the repair enzymes keep working even after enormous doses. In a sensitive bacterium the DNA may be repairable, while the enzymes that should repair it are already damaged.

In nature there are no doses of radiation like those that *Deinococcus* withstands. The most accepted explanation is that the resistance is a side effect of adaptation to desiccation, which produces similar damage: dry cells accumulate DNA breaks and oxidised proteins, and have to repair them when water returns.

## Surviving without growing {#quiescenza}

Many organisms get through adverse conditions by suspending their activity. The **endospores** of bacteria such as *Bacillus* and *Clostridium* are resting cells with a dehydrated core, rich in dipicolinic acid bound to calcium, and with the DNA coated by small proteins that protect it. They survive boiling, desiccation, many disinfectants, and can germinate after decades.

**Tardigrades**, animals half a millimetre long that live in mosses, withstand the almost complete loss of water by withdrawing into a compact form, called a tun, in which metabolism becomes undetectable. In this state of **anhydrobiosis** their cells are protected by sugars such as trehalose and by proteins without a fixed structure, which form a sort of glass around the delicate molecules. In 2007 some tardigrades exposed for ten days to the vacuum of space, on board a satellite in low orbit, survived and reproduced after their return; direct exposure to solar ultraviolet radiation, however, killed most of them.

Experiments in space have measured the resistance of spores. On NASA’s LDEF satellite, which stayed in orbit for almost six years between 1984 and 1990, up to $80\%$ of spores of *Bacillus subtilis* protected from sunlight survived; solar ultraviolet radiation, without protection, reduced survival by four orders of magnitude or more. The main enemy of spores in space is ultraviolet light, more than cosmic radiation or vacuum.

::: storia Spores millions of years old?
In 1995 Raúl Cano and Monica Borucki announced that they had made spores of *Bacillus* germinate that had been preserved in the gut of fossil bees in amber, between $25$ and $40$ million years old. In 2000 another group reported a bacterium revived from a salt crystal $250$ million years old. Both results are much debated: the genes of the revived bacteria are almost identical to those of present-day species, which is difficult to explain after so many millions of years of separate evolution, and contamination during extraction cannot be excluded. They are good examples of extraordinary claims that require extraordinary evidence, like those on the oldest traces of life.
:::

## The limits of known life {#limiti}

The table collects the extreme values at which the growth, that is, the multiplication, of an organism has been observed. The limits of survival are much wider.

| Factor | Limit of growth | Organism |
|---|---|---|
| maximum temperature | $122\ ^\circ\mathrm C$ | *Methanopyrus kandleri* |
| minimum temperature | $-15\ ^\circ\mathrm C$ | *Planococcus halocryophilus* |
| minimum pH | $0$ | *Picrophilus torridus* |
| maximum pH | $12.5$ | *Alkaliphilus transvaalensis* |
| pressure | $130$ MPa | *Thermococcus piezophilus* |
| water activity | $0.755$ for prokaryotes, about $0.6$ for some moulds | halophiles, xerophilic moulds |

Every limit was reached in favourable conditions for the other factors: the temperature record was measured with abundant water, neutral pH and nutrients, that of pressure at optimal temperatures. Combining several extreme factors narrows the range a great deal. This is why a diagram that shows where organisms really live is more useful than a list of records (figure 6).

::: figura mappa
{"w":860,"h":320,"items":[{"t":"axes","o":[90,280],"x":[730,"optimal temperature, °C"],"y":[260,"optimal pH"],"sx":3.6,"sy":18,"xt":[[0,"−20"],[20,"0"],[40,"20"],[60,"40"],[80,"60"],[100,"80"],[120,"100"],[140,"120"]],"yt":[[0,"0"],[2,"2"],[4,"4"],[6,"6"],[8,"8"],[10,"10"],[12,"12"]]},{"t":"line","p":[108,280,108,46],"c":"muted","w":1,"dash":true},{"t":"line","p":[601.2,280,601.2,46],"c":"muted","w":1,"dash":true},{"t":"line","p":[90,280,630,280],"c":"muted","w":1,"dash":true},{"t":"line","p":[90,55,630,55],"c":"muted","w":1,"dash":true},{"t":"circle","p":[378,267.4,5],"c":"force"},{"t":"text","p":[386,271.4],"s":"Picrophilus","c":"force","size":11,"a":"start"},{"t":"circle","p":[432,235,5],"c":"force"},{"t":"text","p":[440,239],"s":"Sulfolobus","c":"force","size":11,"a":"start"},{"t":"circle","p":[543.6,181,5],"c":"force4"},{"t":"text","p":[535.6,185],"s":"Pyrolobus","c":"force4","size":11,"a":"end"},{"t":"circle","p":[414,145,5],"c":"force3"},{"t":"text","p":[422,139],"s":"Thermus","c":"force3","size":11,"a":"start"},{"t":"circle","p":[295.2,154,5],"c":"force2"},{"t":"text","p":[287.2,148],"s":"E. coli","c":"force2","size":11,"a":"end"},{"t":"circle","p":[324,127,5],"c":"force3"},{"t":"text","p":[332,123],"s":"Natronomonas","c":"force3","size":11,"a":"start"},{"t":"circle","p":[306,100,5],"c":"force3"},{"t":"text","p":[314,104],"s":"Alkaliphilus","c":"force3","size":11,"a":"start"},{"t":"text","p":[595.2,49],"s":"limits of growth","c":"muted","size":10,"a":"end"}]}
---
Optimal growth temperature and pH of some microorganisms, with the known limits of growth indicated by the dashed lines. The most extreme acidophiles are also thermophiles; the most extreme hyperthermophiles live at a pH close to neutral.
:::

What do all these environments have in common? Liquid water, a source of chemical or light energy, and the elements necessary to build cells. Life on Earth has not been found where liquid water is missing for long times, and this fact guides the definition of the **habitable zone** of the chapter [The habitable zone](unit:biology-22). Extremophiles show, however, that as long as there is liquid water life adapts to an enormous range of temperature, salinity, acidity and pressure.

::: nota Extremophiles and the origin of life
In the molecular trees of Bacteria and Archaea the branches closest to the root are often occupied by anaerobic hyperthermophiles, and this has suggested that the first organisms lived in hot environments, such as hydrothermal vents. The interpretation is debated: the reconstructions of ancestral proteins give different results depending on the methods, and a hot environment for the ancestors does not imply a hot ocean, as we see in the chapters [Hydrothermal vents and early metabolism](unit:biology-09) and [The universal tree and LUCA](unit:biology-15).
:::

## Extremophiles and other worlds {#altrimondi}

The surface of Mars combines almost all the extreme factors: an average temperature of about $-60\ ^\circ\mathrm C$, a pressure of about six millibars, close to that of the triple point of water, at which ice tends to sublimate instead of melting, extreme aridity, oxidising salts such as perchlorates, unfiltered solar ultraviolet radiation and a dose of cosmic radiation that the RAD instrument of the Curiosity rover has measured at about $0.21$ milligrays a day. No known organism on Earth could grow steadily at the surface. The subsurface is more promising: a few metres down the radiation is much reduced, the temperature is stable, and there might be pockets of brine.

To protect Mars from contamination from the Earth, the Committee on Space Research, COSPAR, defines as **special regions** the places where the temperature exceeds $-28\ ^\circ\mathrm C$ and the water activity exceeds $0.5$, for periods identifiable within five hundred years. These values were chosen with a safety margin with respect to the known limits of growth, $-15\ ^\circ\mathrm C$ and about $0.6$, precisely because those limits might be exceeded by organisms not yet discovered. Probes bound for special regions must meet very strict cleanliness requirements, discussed in the chapter [Panspermia and planetary protection](unit:biology-34).

The oceans under the ice of Europa and Enceladus, discussed in the chapters [Europa and the oceans under the ice](unit:biology-28) and [Enceladus and its plumes](unit:biology-29), are closer to conditions on Earth than their distance from the Sun would suggest: liquid water at temperatures close to zero, moderate salinity, perhaps hydrothermal vents on the sea floor. The extreme factor is pressure, which depends on gravity and on depth. At the bottom of the ocean of Enceladus, a small moon, the pressure is a few megapascals; on Europa, which is much larger, it may exceed a hundred megapascals, close to the record for growth on Earth.

## An experiment: yeast and salt {#esperienza}

Brewer’s yeast, *Saccharomyces cerevisiae*, is a single-celled fungus that ferments sugars, producing carbon dioxide. The amount of gas produced in a fixed time measures its activity, and allows us to see how salt and temperature limit it.

::: metodo Balloons of yeast
**Materials.** Four identical small plastic bottles, four balloons, dried brewer’s yeast, sugar, kitchen salt, lukewarm water, a tape measure, a kitchen scale.

**Procedure.** Pour into every bottle $100$ millilitres of water at about $35\ ^\circ\mathrm C$, a tablespoon of sugar and a teaspoon of yeast. Add $0$, $2$, $5$ and $10$ grams of salt, one amount per bottle, stir and close every bottle with a balloon. After $30$ and $60$ minutes measure the circumference of the balloons. In a second trial, without salt, compare bottles kept in the refrigerator, at room temperature and in a water bath at $35$ and at $60\ ^\circ\mathrm C$.

**Analysis.** Estimate the water activity of every solution with Raoult’s law, neglecting the sugar, and plot the circumference of the balloons against the water activity. At what concentration of salt is the activity of the yeast visibly reduced? What happens at $60\ ^\circ\mathrm C$, and does the yeast start fermenting again when the bottle returns to $35\ ^\circ\mathrm C$?
:::

With $10$ grams of salt in $100$ millilitres, that is, about $1.7$ moles per litre and so $3.4$ moles of ions, Raoult’s law gives a water activity of about $55.5/58.9\approx0.94$; with $5$ grams about $0.97$. Common yeast stops growing around $0.9$, and already at $0.94$ fermentation slows down a great deal. At $60\ ^\circ\mathrm C$ the proteins of the yeast are denatured and fermentation stops without starting again: for yeast, a mesophile, that temperature is lethal.

## Common mistakes {#errori}

::: errore Believing that extremophiles prefer any difficult condition
Every extremophile is adapted to one factor or to a few. A hyperthermophile dies at room temperature, a halophile falls apart in fresh water: what is normal for us is extreme for them.
:::

::: errore Confusing growth and survival
A spore that withstands six years in space survives, without growing. For the habitability of an environment what counts is the limits of growth, much narrower than those of survival.
:::

::: errore Thinking that liquid water is always enough
In a very concentrated brine water is liquid and yet hardly available: below a water activity of about $0.6$ no known organism multiplies.
:::

::: errore Reading the decimal dose as a lethal dose
After a dose $D_{10}$ a tenth of the cells still survives. To reduce a population to one cell in a million a dose six times larger is needed.
:::

::: errore Concluding that resistance to radiation is an adaptation to radiation
On Earth there are no natural doses comparable to those that *Deinococcus* withstands. Its resistance is probably a side effect of adaptation to desiccation, which produces similar damage.
:::

## Summary {#sintesi}

::: sintesi In short
- Extremophiles require extreme conditions to grow at their best; extremotolerant organisms withstand them. They are classified according to the factor: temperature, salt, pH, pressure, aridity, radiation.
- Hyperthermophiles, almost all archaea, grow up to $122\ ^\circ\mathrm C$ with rigid proteins, membranes of ether-linked lipids and protected DNA; water stays liquid above a hundred degrees only under pressure.
- Psychrophiles grow down to $-15\ ^\circ\mathrm C$ in brine veins, with fluid membranes, flexible enzymes and antifreeze proteins.
- Water activity $a_w=p/p_0$ measures the available water; halophiles use the strategy of salt inside the cell or compatible solutes, and no known organism grows below about $0.6$.
- Acidophiles and alkaliphiles grow from pH $0$ to pH $12.5$ while keeping the cytoplasm close to neutral; piezophiles grow up to $130$ MPa.
- Survival under radiation follows $S=10^{-D/D_{10}}$; the decimal dose is about $0.3$ kGy for *Escherichia coli* and $10$ kGy for *Deinococcus*, which protects its proteins with manganese complexes and repairs its genome from several copies.
- Spores and tardigrades survive in dormancy conditions in which they could not grow, including the vacuum of space if they are protected from ultraviolet light.
- The surface of Mars is outside the known limits of growth; special regions, with a temperature above $-28\ ^\circ\mathrm C$ and a water activity above $0.5$, require particular protection.
:::

## Glossary {#glossario}

- **Halophile**: organism that requires high concentrations of salt.
- **Anhydrobiosis**: state of suspended life in the almost complete absence of water.
- **Water activity**: ratio of the pressure of the water vapour above a sample to that above pure water.
- **Decimal dose**: dose of radiation that reduces the number of living cells tenfold.
- **Endospore**: dehydrated resistant cell produced by some bacteria.
- **Extremophile**: organism that grows best in conditions that are extreme for human beings.
- **Gray**: unit of absorbed dose, equal to one joule per kilogram.
- **Hyperthermophile**: organism with an optimal growth temperature of at least $80\ ^\circ\mathrm C$.
- **Piezophile**: organism that grows faster at high pressure.
- **Psychrophile**: organism with an optimal growth temperature below $15\ ^\circ\mathrm C$.
- **Special region**: place on Mars where organisms from the Earth might multiply, protected by particular rules.
- **Compatible solute**: small organic molecule accumulated to balance the osmotic pressure without damaging the proteins.

## Exercises {#esercizi}

::: esercizio Classifying [base]
Classify the following organisms: an archaeon with optimal growth at $95\ ^\circ\mathrm C$ and pH $6$; a bacterium that grows best at $10\ ^\circ\mathrm C$; an archaeon that grows best at pH $1$ and $70\ ^\circ\mathrm C$; a bacterium that grows faster at $50$ MPa than at atmospheric pressure.
>>> soluzione
The first is a hyperthermophile; the second a psychrophile; the third a thermophilic acidophile, that is, a polyextremophile; the fourth a piezophile.
:::

::: esercizio Survival of spores [base]
A population of spores has $D_{10}=2$ kGy. What fraction survives at $6$ kGy?
>>> soluzione
$S=10^{-6/2}=10^{-3}$, one spore in a thousand.
:::

::: esercizio Protons inside and outside [base]
An acidophile lives at pH $2.0$ and keeps its cytoplasm at pH $6.5$. By how many times does the concentration of hydrogen ions outside exceed the internal one?
>>> soluzione
The difference is $4.5$ units, so the ratio is $10^{4.5}\approx3.2\cdot10^4$, about thirty thousand times.
:::

::: esercizio The pressure of a deep vent [base]
*Thermococcus piezophilus* was isolated at a depth of $4964$ metres. Calculate the pressure with $\rho=1025\ \mathrm{kg/m^3}$ and $g=9.81\ \mathrm{m/s^2}$ and compare it with its optimal growth pressure, $50$ MPa.
>>> soluzione
$$\begin{aligned}p&\approx0.1+1025\cdot9.81\cdot4964\cdot10^{-6}\\&\approx0.1+49.9\approx50.0\ \text{MPa}:\end{aligned}$$

the organism grows best precisely at the pressure of its natural environment.
:::

::: esercizio Raoult for salt and sugar [base]
Estimate with Raoult’s law the water activity of a solution with one mole of sodium chloride per litre and of one with one mole of glucose per litre. Why are they different?
>>> soluzione
For the salt, which gives two moles of ions, $a_w\approx55.5/57.5\approx0.965$; for glucose, which does not dissociate, $a_w\approx55.5/56.5\approx0.982$. What counts is the number of dissolved particles, and salt produces twice as many.
:::

::: esercizio Growth or survival? [base]
Which of the following data concern growth and which survival: *Methanopyrus kandleri* at $122\ ^\circ\mathrm C$; *Pyrolobus fumarii* after an hour at $121\ ^\circ\mathrm C$; spores of *Bacillus subtilis* after six years in orbit; *Planococcus halocryophilus* at $-15\ ^\circ\mathrm C$?
>>> soluzione
The first and the last concern growth, since the cells divide. The second and the third concern survival: the cells stay alive without multiplying.
:::

::: esercizio One in a million [medio]
What dose leaves one cell in a million for *Escherichia coli*, with $D_{10}=0.3$ kGy, and for *Deinococcus*, with $D_{10}=10$ kGy?
>>> soluzione
Six decimal doses are needed: $1.8$ kGy for *Escherichia coli* and $60$ kGy for *Deinococcus*.
:::

::: esercizio Radiation on Mars [medio]
On the surface of Mars the dose of cosmic radiation is about $0.21$ mGy a day. In how much time does a dose of $10$ kGy accumulate? What fraction of cells with $D_{10}=10$ kGy survives after a million years, if they stay inactive at the surface?
>>> soluzione
$10{,}000/(0.21\cdot10^{-3})\approx4.8\cdot10^7$ days, about $130{,}000$ years. In a million years the dose is $0.21\cdot10^{-3}\cdot365\cdot10^6\approx77$ kGy, and $10^{-7.7}\approx2\cdot10^{-8}$ of the cells survive. Under a few metres of soil the dose is much lower.
:::

::: esercizio A vent at 350 degrees [medio]
At $350\ ^\circ\mathrm C$ the vapour pressure of water is about $16.5$ MPa. At what minimum depth must a vent be that emits liquid water at this temperature?
>>> soluzione
$$h\approx\frac{(16.5-0.1)\cdot10^6}{1025\cdot9.81}\approx1630\ \text{m}.$$

Hydrothermal vents with fluids at $350\ ^\circ\mathrm C$ are in fact usually found at depths of two or three kilometres.
:::

::: esercizio Saturated salt [medio]
A saturated solution of sodium chloride contains about $6.15$ moles of salt per kilogram of water. Calculate the water activity according to Raoult’s law and compare it with the measured value, $0.755$. Why is the real value lower?
>>> soluzione
A kilogram of water contains $55.5$ moles; with $12.3$ moles of ions the mole fraction of the water is $55.5/67.8\approx0.82$. The real value is lower because the solution deviates from ideal behaviour. Many water molecules are tightly bound to the ions in their hydration shells and do not contribute to the vapour pressure.
:::

::: esercizio A curve with a shoulder [medio]
A strain withstands up to $5$ kGy without losses; beyond this dose survival decreases with $D_{10}=10$ kGy. What fraction survives at $25$ kGy? What fraction would the model without a shoulder predict?
>>> soluzione
With the shoulder only the dose beyond $5$ kGy counts: $S=10^{-20/10}=10^{-2}$. Without the shoulder $S=10^{-25/10}\approx3.2\cdot10^{-3}$, about three times less.
:::

::: esercizio The pressure in the oceans of the moons [medio]
Estimate the pressure at the bottom of the ocean of Enceladus, with gravity $0.113\ \mathrm{m/s^2}$ and a total depth of ice and water of $40$ kilometres, and of Europa, with gravity $1.31\ \mathrm{m/s^2}$ and a depth of $120$ kilometres. Use an average density of $1000\ \mathrm{kg/m^3}$ and neglect the variation of gravity with depth. Compare with the record on Earth of $130$ MPa.
>>> soluzione
For Enceladus $p\approx1000\cdot0.113\cdot40{,}000\approx4.5$ MPa, as at four hundred metres of depth in an ocean of the Earth. For Europa $p\approx1000\cdot1.31\cdot120{,}000\approx157$ MPa, just above the record for growth on Earth.
:::

::: esercizio Obtaining the decimal dose [avanzato]
In an experiment the surviving fraction is $1$, $0.40$, $0.16$ and $0.063$ after $0$, $2$, $4$ and $6$ kGy. Check that the data follow the exponential model and obtain the decimal dose.
>>> soluzione
The common logarithms are $0$, $-0.40$, $-0.80$ and $-1.20$, aligned on a straight line of slope $-0.20$ per kGy. The decimal dose is the reciprocal of the slope with its sign changed, $D_{10}=5$ kGy.
:::

::: esercizio Sterilising with a probability [avanzato]
An object carries $10^6$ spores with $D_{10}=2$ kGy. What dose makes the expected number of surviving spores equal to $10^{-3}$? What does an expected number smaller than one mean?
>>> soluzione
We need $10^6\cdot10^{-D/D_{10}}=10^{-3}$, that is, $D=9\,D_{10}=18$ kGy. An expected number of $10^{-3}$ means that, treating a thousand identical objects, on average only one would keep a living spore: sterility is always a probability, and the rules of planetary protection are expressed in these terms.
:::

::: esercizio The energy of the acid gradient [avanzato]
The contribution of the pH gradient to the free energy of a proton that enters the cell is $\Delta G=-2.303\,RT\,\Delta\mathrm{pH}$. Calculate it for *Picrophilus torridus*, which lives at pH $0.7$ and $60\ ^\circ\mathrm C$ with its cytoplasm at pH $4.6$, and compare it with the roughly $50$ kJ/mol necessary to synthesise a mole of ATP in cellular conditions.
>>> soluzione
With $T=333$ K and $\Delta\mathrm{pH}=3.9$ we have

$$\begin{aligned}\Delta G&\approx-2.303\cdot8.314\cdot333\cdot3.9\ \text{J/mol}\\&\approx-24.9\ \text{kJ/mol}.\end{aligned}$$

The pH gradient alone therefore supplies about half of the energy necessary for one ATP for every proton that enters, and two or three protons are enough to synthesise one: the acid environment is also an energy resource.
:::

::: esercizio Salt, ice and available water [avanzato]
Sea water contains about $0.6$ moles of sodium chloride per kilogram of water. Estimate with Raoult’s law the water activity and, with the cryoscopic constant of water, $1.86\ \mathrm{K\,kg/mol}$, the lowering of the freezing point. Compare with the real values, about $0.98$ and $-1.9\ ^\circ\mathrm C$, and explain why a calcium chloride brine can stay liquid at much lower temperatures.
>>> soluzione
The ions are $1.2$ moles, and $a_w\approx55.5/56.7\approx0.979$. The lowering is $\Delta T\approx2\cdot1.86\cdot0.6\approx2.2$ K, a little more than the real value. Calcium chloride is very soluble and releases three ions per formula unit: when concentrated, it lowers the freezing point by tens of degrees, and it also reduces the water activity, so that such a cold brine can be liquid and uninhabitable at the same time.
:::

## Sources {#fonti}

The text, figures, examples and exercises of this chapter are original. For the choice and order of the topics the main references are A. M. Shaw, *Astrochemistry: From Astronomy to Astrobiology*, Wiley, 2006, §1.3 (the conditions for life) and §9.4 (extremophiles, bacteria in space), and J. R. Morris, D. L. Hartl, A. H. Knoll and co-workers, *Biology: How Life Works*, 2nd edition, Macmillan, 2016, §26.4 (diversity of the Bacteria) and §26.5 (diversity of the Archaea). Some statements have been corrected: the pH of human blood is $7.4$, while Shaw gives $6.7$; the documented lower limit for bacterial growth is today $-15\ ^\circ\mathrm C$; the strain of *Methanopyrus kandleri* that grows at $122\ ^\circ\mathrm C$ comes from the Central Indian Ridge, while Morris places it in the Gulf of California. Data and experiments come from the following primary sources.

1. A. W. Anderson and co-workers, *Food Technology* 10, 575 (1956): the discovery of *Deinococcus radiodurans*; T. D. Brock, H. Freeze, *Journal of Bacteriology* 98, 289 (1969): *Thermus aquaticus*.
2. K. Takai and co-workers, *PNAS* 105, 10949 (2008); E. Blöchl and co-workers, *Extremophiles* 1, 14 (1997); K. Kashefi, D. R. Lovley, *Science* 301, 934 (2003): the limits of high temperature.
3. N. C. S. Mykytczuk and co-workers, *ISME Journal* 7, 1211 (2013): growth at $-15\ ^\circ\mathrm C$.
4. A. Stevenson and co-workers, *ISME Journal* 9, 1333 (2015): the limit of water activity.
5. C. Schleper and co-workers, *Nature* 375, 741 (1995): *Picrophilus*; K. Takai and co-workers, *International Journal of Systematic and Evolutionary Microbiology* 51, 1245 (2001): *Alkaliphilus transvaalensis*.
6. C. Dalmasso and co-workers, *Systematic and Applied Microbiology* 39, 440 (2016): *Thermococcus piezophilus*; F. Inagaki and co-workers, *Science* 349, 420 (2015): life in deep sediments.
7. M. J. Daly and co-workers, *Science* 306, 1025 (2004) and *PLOS Biology* 5, e92 (2007); K. Zahradka and co-workers, *Nature* 443, 569 (2006); V. Mattimore, J. R. Battista, *Journal of Bacteriology* 178, 633 (1996): the resistance of *Deinococcus*.
8. G. Horneck, H. Bücker, G. Reitz, *Advances in Space Research* 14(10), 41 (1994); K. I. Jönsson and co-workers, *Current Biology* 18, R729 (2008): spores and tardigrades in space.
9. R. J. Cano, M. K. Borucki, *Science* 268, 1060 (1995); R. H. Vreeland, W. D. Rosenzweig, D. W. Powers, *Nature* 407, 897 (2000): ancient spores.
10. D. M. Hassler and co-workers, *Science* 343, 1244797 (2014): radiation on the surface of Mars.
11. G. Kminek and co-workers, *Advances in Space Research* 46, 811 (2010); J. D. Rummel and co-workers, *Astrobiology* 14, 887 (2014): the special regions of Mars.

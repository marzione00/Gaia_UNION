---
id: m03
titolo: The terraces that grow a millimetre a day
sottotitolo: The carbonate system, degassing and the precipitation of travertine
tipo: capitolo
livello: approfondisci
minuti: 50
luogo: raro:travertino
concetti: polyprotic acids and carbonic acid; carbonate equilibria and precipitation of limestone; Henry's law; conjugate pairs; salts that change pH; neutrality
fonti: Intergovernmental Panel on Climate Change, Sixth Assessment Report, Working Group I (2021), chapter 5, on ocean acidification; K. E. Bargar, Geology and thermal history of Mammoth Hot Springs, Yellowstone National Park, Wyoming, U.S. Geological Survey Bulletin 1444 (1978); B. W. Fouke et al., Depositional facies and aqueous-solid geochemistry of travertine-depositing hot springs (Angel Terrace, Mammoth Hot Springs, Yellowstone National Park, USA), Journal of Sedimentary Research 70 (2000) 565-585; U.S. Geological Survey, Yellowstone Volcano Observatory, Travertine: Yellowstone’s hydrothermal timekeeper; L. N. Plummer, E. Busenberg, Geochimica et Cosmochimica Acta 46 (1982) 1011-1040
c-pkw: 12.598+(Tc-80)*(12.417-12.598)/10
c-pn: pkw/2
c-lk1: -356.3094-0.06091964*T+21834.37/T+126.8339*log10(T)-1684915/T^2
c-lk2: -107.8871-0.03252849*T+5151.79/T+38.92561*log10(T)-563713.9/T^2
c-pka1: -lk1
c-pka2: -lk2
c-k1: 10^lk1
c-k2: 10^lk2
c-lkc: -171.9065-0.077993*T+2839.319/T+71.595*log10(T)
c-ksp: 10^lkc
c-pksp: -lkc
c-ksp25: 10^(-171.9065-0.077993*298.15+2839.319/298.15+71.595*log10(298.15))
c-rks: ksp25/ksp
c-ca: 0.0015
c-hc: 0.005
c-co36: hc*k2/1e-6
c-om6: ca*co36/ksp
c-co38: hc*k2/1e-8
c-om8: ca*co38/ksp
c-rom: om8/om6
c-f05: 1e-10/(1e-10+k1*1e-5+k1*k2)
c-f15: k1*1e-5/(1e-10+k1*1e-5+k1*k2)
c-f07: 1e-14/(1e-14+k1*1e-7+k1*k2)
c-f17: k1*1e-7/(1e-14+k1*1e-7+k1*k2)
c-f27: k1*k2/(1e-14+k1*1e-7+k1*k2)
c-f09: 1e-18/(1e-18+k1*1e-9+k1*k2)
c-f19: k1*1e-9/(1e-18+k1*1e-9+k1*k2)
c-f29: k1*k2/(1e-18+k1*1e-9+k1*k2)
c-f011: 1e-22/(1e-22+k1*1e-11+k1*k2)
c-f111: k1*1e-11/(1e-22+k1*1e-11+k1*k2)
c-f211: k1*k2/(1e-22+k1*1e-11+k1*k2)
c-pm: (pka1+pka2)/2
c-mca: ca*40.08*1000
c-psat: 6-log10(om6)
---
## An archive of stone {#archivio}

East of {{colonia}} the ground descends towards a valley in a series of white and cream-coloured steps, each edged by a thin rim from which the water spills over in small falls. The Scalae Qualer are made of travertine, a rock of calcium carbonate deposited by hot waters. Selin Arıkan, the geologist who studies them, calls them an archive: every layer was laid down by a particular water, at a particular time, and its composition records the temperature and the chemistry of that moment.

On Earth the most famous terraces are those of Mammoth Hot Springs, in Yellowstone National Park. The water comes out there at about 73 degrees, after crossing limestone rocks at depth, and deposits travertine with surprising speed: according to the United States Geological Survey, about three millimetres a day, faster than a coral grows. At Qualer the water emerges at a temperature close to that of the surface, {{Tc|0}} degrees, and the mechanism is the same. To understand it one needs the carbonate system, that is, the set of acid–base equilibria of dissolved carbon dioxide, met in the module on the water of the weather station.

## Three forms of the same carbon {#forme}

Inorganic carbon dissolved in water appears in three forms, linked by two proton-transfer equilibria: dissolved carbon dioxide, $\mathrm{CO_2(aq)}$, which includes the little carbonic acid; the hydrogencarbonate ion, $\mathrm{HCO_3^-}$; the carbonate ion, $\mathrm{CO_3^{2-}}$. The constants of the two equilibria at {{Tc|0}} degrees have $\mathrm{p}K_1 \approx {{pka1|2}}$ and $\mathrm{p}K_2 \approx {{pka2|2}}$.

The proportions between the three forms depend only on the pH. From the expressions of the constants one obtains the ratios

$$\frac{[\mathrm{HCO_3^-}]}{[\mathrm{CO_2(aq)}]} = \frac{K_1}{[\mathrm{H_3O^+}]}, \qquad \frac{[\mathrm{CO_3^{2-}}]}{[\mathrm{HCO_3^-}]} = \frac{K_2}{[\mathrm{H_3O^+}]} .$$

When the pH is equal to $\mathrm{p}K_1$, that is, when $[\mathrm{H_3O^+}] = K_1$, carbon dioxide and hydrogencarbonate are present in equal quantities; when the pH is equal to $\mathrm{p}K_2$, so are hydrogencarbonate and carbonate. Every extra unit of pH multiplies by ten the ratio between the less protonated form and the more protonated one. The table gives the fractions of the total carbon in the three forms, calculated with the constants at {{Tc|0}} degrees.

| pH | $\mathrm{CO_2(aq)}$ | $\mathrm{HCO_3^-}$ | $\mathrm{CO_3^{2-}}$ |
|---|---|---|---|
| 5 | {{f05|3}} | {{f15|3}} | negligible |
| 7 | {{f07|3}} | {{f17|3}} | {{f27|4}} |
| 9 | {{f09|3}} | {{f19|3}} | {{f29|3}} |
| 11 | negligible | {{f111|3}} | {{f211|3}} |

The table shows a fact worth remembering: between pH 7 and pH 9, that is, in the range of the most common natural waters, almost all the dissolved carbon is hydrogencarbonate. The hydrogencarbonate ion prevails over a wide range because it is amphoteric: it can give up a proton and become carbonate, or accept one and go back to carbon dioxide, and the pH at which its fraction is greatest falls halfway between the two $\mathrm{p}K$ values, at about {{pm|1}}. It is also the pH of a solution of sodium hydrogencarbonate, as the section [Salts that change the pH](unit:chemistry-21#sali) of the book shows.

## What happens when the water comes out {#degassamento}

The water that feeds the terraces has travelled kilometres underground, at high pressure, in contact with limestone rocks and with volcanic gases rich in carbon dioxide. In those conditions it has dissolved a great deal of gas, has become acidic and has attacked the limestone:

$$\mathrm{CaCO_3(s)} + \mathrm{CO_2(aq)} + \mathrm{H_2O} \rightleftharpoons \mathrm{Ca^{2+}} + 2\,\mathrm{HCO_3^-} .$$

The reaction, towards the right, is the dissolution of limestone by acidic waters, the same that on Earth carves out karst caves. When the water emerges at the surface, the pressure falls to the atmospheric value and the water contains much more carbon dioxide than Henry’s law allows in equilibrium with the air. The gas escapes in tiny bubbles, as from a bottle that has just been opened. The concentration of $\mathrm{CO_2(aq)}$ falls, and the reaction shifts towards the left: the calcium and the hydrogencarbonate go back to forming calcium carbonate, which precipitates.

The same process can be read as an acid–base equilibrium. Taking away carbon dioxide means taking away the acid of the pair $\mathrm{CO_2/HCO_3^-}$. The pH rises, the ratio between carbonate and hydrogencarbonate grows ten times for every unit of pH, and the concentration of the carbonate ion, tiny in the acidic water of the depths, rises until it exceeds the solubility limit of calcium carbonate. The measurements made at Mammoth Hot Springs show that vigorous degassing raises the pH of the water by about two units along the way from the spring to the lowest pools.

## When a water deposits limestone {#saturazione}

Calcium carbonate is a sparingly soluble salt. Its solubility equilibrium is described by the solubility product:

$$\mathrm{CaCO_3(s)} \rightleftharpoons \mathrm{Ca^{2+}} + \mathrm{CO_3^{2-}}, \qquad K_\mathrm{s} = [\mathrm{Ca^{2+}}][\mathrm{CO_3^{2-}}] .$$

For calcite, the most common form, $K_\mathrm{s}$ is about {{ksp25}} at 25 degrees and about {{ksp}} at {{Tc|0}} degrees. The solubility of calcium carbonate decreases as the temperature increases, a behaviour called retrograde and opposite to that of most salts. At {{Tc|0}} degrees the constant is about {{rks|1}} times smaller than at 25 degrees.

To decide whether a water deposits limestone one compares the product of the concentrations actually present with the solubility product. The ratio between the two is called the degree of saturation, $\Omega$. If $\Omega$ is less than 1 the water is undersaturated and dissolves limestone; if it is greater than 1 it is supersaturated and can deposit it.

Consider a spring water with calcium at $1.5 \times 10^{-3}$ moles per litre, that is, about {{mca|0}} milligrams per litre, and hydrogencarbonate at $5.0 \times 10^{-3}$ moles per litre. At the outlet, still laden with gas, it has a pH of 6.0. The concentration of the carbonate is obtained from the second constant:

$$[\mathrm{CO_3^{2-}}] = \frac{K_2\,[\mathrm{HCO_3^-}]}{[\mathrm{H_3O^+}]} \approx {{co36}} \ \mathrm{mol/L}, \qquad \Omega = \frac{[\mathrm{Ca^{2+}}][\mathrm{CO_3^{2-}}]}{K_\mathrm{s}} \approx {{om6|2}} .$$

The water at the spring is undersaturated. A few tens of metres downstream, after losing most of the gas, it has a pH of 8.0. The hydrogencarbonate has changed little, because at that pH it remains the prevailing form, but the carbonate has grown a hundred times, and $\Omega$ is about {{om8|0}}. The water is strongly supersaturated and the limestone precipitates. The calculation is simplified: it neglects the calcium and the carbonate that have already precipitated and the fact that, in solutions with many ions, the effective concentrations are a little smaller than the analytical ones. The qualitative result remains valid: two more units of pH are enough to turn a water that dissolves limestone into a water that deposits it.

## Two crystals for the same formula {#aragonite}

Under the microscope the travertine of the hottest springs shows a surprise. Calcium carbonate appears in it in two different crystalline forms. Near the mouths of the springs at Mammoth, where the water is between 71 and 73 degrees, what is deposited is above all needles of aragonite, another crystalline form of the same compound, in which the calcium and carbonate ions are packed differently. Further downstream, in the pools below 30 degrees, calcite prevails. The same happens on the terraces of Qualer, where Selin finds tufts of white needles in the first metres of the path and stockier crystals in the distant pools.

Aragonite is a little more soluble than calcite under surface conditions, and therefore less stable: over geological times it tends to turn into calcite. If it forms all the same, it is because the rate of growth counts as much as stability. In hot and highly supersaturated waters, rich in magnesium or in other ions that disturb the growth of calcite, crystals of aragonite are born and grow faster. It is an example of an important distinction in chemistry: equilibrium says which product is the most stable, but kinetics decides which forms first.

## Why the terraces have rims {#bordi}

The shape remains to be explained. Travertine is deposited most where the water loses gas fastest, and the gas escapes fastest where the water is thin and agitated. On the rim of a pool the water speeds up, thins out and breaks into ripples: there the degassing is most intense, the pH rises most and the limestone precipitates fastest. The rim grows, the pool deepens and the water, in order to leave it, has to climb over a rim that is higher and higher, where the process is repeated. A small irregularity of the ground thus becomes a step, and a series of steps becomes a staircase.

Other factors contribute. The water cools as it descends, and on {{pianeta}} it gives up heat to the air more slowly than on Earth because the air is already hot; at Mammoth the cooling is more marked and, because of the retrograde solubility, it slows down the deposition a little in the lowest pools. On the rims grow mats of micro-organisms that offer surfaces on which crystals form more easily. The studies made at Mammoth have concluded, however, that the composition of the water and of the travertine is decided above all by physical and chemical processes, that is, by degassing and by temperature.

## The same chemistry, in reverse, in the oceans {#oceani}

The terraces show that taking carbon dioxide away from water raises the pH and favours the precipitation of calcium carbonate. The reverse process is under way in the oceans of the Earth. Since the beginning of the industrial era the oceans have absorbed a considerable part of the carbon dioxide emitted by human activities. The extra dissolved gas behaves as an acid: it lowers the pH of sea water, shifts the equilibrium between hydrogencarbonate and carbonate towards the protonated form and reduces the concentration of the carbonate ion. The average pH of the ocean surface has fallen by about a tenth of a unit compared with the pre-industrial period, and the degree of saturation of the carbonates has decreased.

For many marine organisms the decrease in the carbonate ion is more important than the pH in itself. Corals, molluscs and some planktonic algae build shells and skeletons of calcite or aragonite, and in water that is less supersaturated they spend more energy to lay down the same quantity of carbonate. Cold, deep waters, which dissolve more gas, are the first to approach undersaturation for aragonite. The carbonate system that builds the terraces of Qualer is the same that, shifted in the other direction, makes life harder for those who build a shell.

## Reading the archive {#leggere}

Selin takes cores of travertine with a small drill and cuts them into thin sections. The lighter, more porous layers formed when the water was abundant and the degassing rapid; the denser ones correspond to periods of slow flow, in which the limestone was deposited also inside the pores of the earlier layers. In the carbonate crystals small quantities of uranium remain trapped, which the water carried in solution. Uranium decays into thorium with a known time, and the ratio between the two elements makes it possible to date the layers, as laboratories on Earth do with travertines and stalactites.

The carbonate system therefore links three time scales. In a fraction of a second the protons pass from one species to another; in a few minutes the gas escapes from the water that runs over the terrace; over millennia an archive of stone builds up that records the history of the springs. On all three scales the key is the same shift of equilibrium: taking away carbon dioxide raises the pH and makes the limestone precipitate.

::: sintesi What to take away
- Dissolved inorganic carbon exists as $\mathrm{CO_2(aq)}$, $\mathrm{HCO_3^-}$ and $\mathrm{CO_3^{2-}}$; the proportions depend only on the pH.
- At a pH equal to $\mathrm{p}K_1$ or to $\mathrm{p}K_2$ the two forms involved have equal concentrations; between pH 7 and 9 hydrogencarbonate prevails.
- Degassing takes away the acid of the pair $\mathrm{CO_2/HCO_3^-}$: the pH rises and the carbonate ion increases ten times per unit of pH.
- The degree of saturation $\Omega = [\mathrm{Ca^{2+}}][\mathrm{CO_3^{2-}}]/K_\mathrm{s}$ decides whether a water dissolves or deposits limestone.
- The solubility of calcite decreases with temperature.
:::

## Check questions {#controllo}

::: esercizio The halfway pH [base]
At what pH, at {{Tc|0}} °C, do hydrogencarbonate and carbonate have the same concentration? And carbon dioxide and hydrogencarbonate?
>>> soluzione
At a pH equal to $\mathrm{p}K_2$, about {{pka2|2}}, for the second pair; at a pH equal to $\mathrm{p}K_1$, about {{pka1|2}}, for the first. In both cases the expression of the constant gives a ratio of 1 when $[\mathrm{H_3O^+}]$ is equal to the constant.
:::

::: esercizio The scale in the kettle [medio]
In the kettle of a house on Earth a crust of limescale forms. Explain the phenomenon with the two factors discussed in the module.
>>> soluzione
On heating the water the dissolved carbon dioxide escapes, because its solubility decreases with temperature: the pH rises and the carbonate ion increases. Besides, the solubility of calcium carbonate is retrograde and it too decreases on heating. Both effects increase the degree of saturation and the limestone precipitates on the walls.
:::

::: esercizio An undersaturated spring [avanzato]
With the data of the module, calculate the pH at which the water of the spring becomes exactly saturated, assuming that the calcium and the hydrogencarbonate stay unchanged.
>>> soluzione
What is required is $[\mathrm{Ca^{2+}}]\,K_2[\mathrm{HCO_3^-}]/[\mathrm{H_3O^+}] = K_\mathrm{s}$, that is, $[\mathrm{H_3O^+}] = [\mathrm{Ca^{2+}}]K_2[\mathrm{HCO_3^-}]/K_\mathrm{s}$. At pH 6.0 the degree of saturation is {{om6|2}}, and every unit of pH multiplies it by ten, so saturation is reached at $\mathrm{pH} = 6.0 - \log_{10}{{om6|2}} \approx {{psat|1}}$.
:::

::: esercizio The shell in cold water [medio]
Why are cold, deep ocean waters the first to become undersaturated for aragonite when the ocean absorbs carbon dioxide?
>>> soluzione
Cold water dissolves more carbon dioxide, because Henry’s constant is greater at low temperature, and deep waters accumulate more of it from the decomposition of organic matter. More carbon dioxide means a lower pH and less carbonate ion, hence a smaller degree of saturation. Besides, at low temperature and high pressure the solubility of the carbonates is greater.
:::

---
id: m03
titolo: Disequilibrium, false positives and false negatives
sottotitolo: Combinations of gases, processes that imitate them and invisible biospheres
tipo: capitolo
livello: approfondisci
minuti: 70
luogo: base
concetti: chemical disequilibrium; available Gibbs energy; anti-biosignature; false positive; false negative; dimer; ozone
fonti: notebook of the basins of {{colonia}}, module of the disequilibrium; J. Krissansen-Totton, D. S. Bergsman, D. C. Catling, On detecting biospheres from chemical thermodynamic disequilibrium, Astrobiology, 2016; Book of the galaxy, chapter “Biosignatures and false positives”, sections Chemical disequilibrium, False positives and False negatives
c-albp: 100*albedo
c-co2p: 100*co2
---

The second base of the analyses houses the thermodynamic calculator of the programme, and the session on the chemical disequilibrium is held there.

## The idea of the disequilibrium {#idea}

An inhabited planet modifies its own atmosphere and keeps it far from chemical equilibrium, because the metabolism produces continuously substances that would react among themselves. The classic example is the coexistence of oxygen and methane in the terrestrial air: the two gases react releasing about eight hundred and eighteen kilojoules per mole of methane, and at equilibrium with the current oxygen the abundance of the methane would be lower than one part in ten to the one hundred and fifty, that is, in the entire atmosphere not one molecule would remain. The Earth contains instead almost two parts per million of it.

$$\mathrm{CH_4}+2\,\mathrm{O_2}\longrightarrow\mathrm{CO_2}+2\,\mathrm{H_2O}$$

The coexistence indicates that something renews the two gases faster than they react, and the idea goes back to 1965, when James Lovelock proposed seeking life in the chemistry of the atmospheres.

## The measurement of the disequilibrium {#misura}

In 2016 Joshua Krissansen-Totton, David Bergsman and David Catling proposed quantifying the disequilibrium with a single quantity: the available Gibbs energy, that is, the difference between the Gibbs energy of the atmosphere observed and the one it would have if all its gases reacted to equilibrium, per mole of atmosphere.

| Body | Available Gibbs energy |
|---|---|
| Earth, atmosphere alone | about 1.5 joules per mole |
| Mars | about 136 |
| Earth, atmosphere with the ocean | about 2,300 |

The result surprised in part: the terrestrial atmosphere alone turns out to be less in disequilibrium than the Martian one, and the terrestrial primacy emerges only by including the ocean.

The principal contribution to the terrestrial disequilibrium comes from the nitrogen and the oxygen in the presence of liquid water, which at equilibrium should combine into dissolved nitrates: already in 1923 the chemist Gilbert Lewis observed that air and water should react forming nitric acid, and hoped that nature would never find a catalyst for that reaction. The contribution of the pair methane and oxygen turns out instead to be small in this measurement, because the methane is of low abundance: the disequilibrium measured in energy per mole weighs the quantities besides the differences of energy.

The disequilibrium of Mars, due to the monoxide of carbon and the oxygen produced by the photolysis of the dioxide of carbon, shows moreover that the photochemistry produces disequilibria with no life. The quantity on its own therefore does not distinguish an inhabited planet, and requires knowing which gases produce it.

::: figura libro-disequilibrio
{"w":760,"h":256,"items":[{"t":"text","p":[286,40],"s":"Earth, atmosphere and ocean","c":"ax","size":11,"a":"end"},{"t":"rect","p":[300,29,382,14],"c":"force3","r":3},{"t":"text","p":[690,40],"s":"2326 J/mol","c":"force3","size":10,"a":"start"},{"t":"text","p":[286,74],"s":"Mars","c":"ax","size":11,"a":"end"},{"t":"rect","p":[300,63,308,14],"c":"force4","r":3},{"t":"text","p":[616,74],"s":"136 J/mol","c":"force4","size":10,"a":"start"},{"t":"text","p":[286,108],"s":"Earth, atmosphere only","c":"ax","size":11,"a":"end"},{"t":"rect","p":[300,97,190.6,14],"c":"force2","r":3},{"t":"text","p":[498.6,108],"s":"1.5 J/mol","c":"force2","size":10,"a":"start"},{"t":"text","p":[286,142],"s":"Venus","c":"ax","size":11,"a":"end"},{"t":"rect","p":[300,131,106.7,14],"c":"force","r":3},{"t":"text","p":[414.7,142],"s":"0.06 J/mol","c":"force","size":10,"a":"start"},{"t":"text","p":[286,176],"s":"Jupiter","c":"ax","size":11,"a":"end"},{"t":"rect","p":[300,165,3,14],"c":"muted","r":3},{"t":"text","p":[311,176],"s":"0.001 J/mol","c":"muted","size":10,"a":"start"},{"t":"line","p":[300,206,720,206],"c":"ax","w":1.2},{"t":"line","p":[300,202,300,210],"c":"ax","w":1.2},{"t":"text","p":[300,224],"s":"10⁻³","c":"muted","size":10},{"t":"line","p":[360,202,360,210],"c":"ax","w":1.2},{"t":"text","p":[360,224],"s":"10⁻²","c":"muted","size":10},{"t":"line","p":[420,202,420,210],"c":"ax","w":1.2},{"t":"text","p":[420,224],"s":"10⁻¹","c":"muted","size":10},{"t":"line","p":[480,202,480,210],"c":"ax","w":1.2},{"t":"text","p":[480,224],"s":"10⁰","c":"muted","size":10},{"t":"line","p":[540,202,540,210],"c":"ax","w":1.2},{"t":"text","p":[540,224],"s":"10¹","c":"muted","size":10},{"t":"line","p":[600,202,600,210],"c":"ax","w":1.2},{"t":"text","p":[600,224],"s":"10²","c":"muted","size":10},{"t":"line","p":[660,202,660,210],"c":"ax","w":1.2},{"t":"text","p":[660,224],"s":"10³","c":"muted","size":10},{"t":"line","p":[720,202,720,210],"c":"ax","w":1.2},{"t":"text","p":[720,224],"s":"10⁴","c":"muted","size":10},{"t":"text","p":[510,244],"s":"available Gibbs energy, J/mol, logarithmic scale","c":"muted","size":11}]}
---
Available Gibbs energy, in joules per mole of atmosphere and on a logarithmic scale, for some bodies of the Solar System, according to J. Krissansen-Totton, D. S. Bergsman and D. C. Catling (2016). The disequilibrium of the Earth with its ocean exceeds by about seventeen times that of Mars, second in size; the atmosphere of the Earth alone is less in disequilibrium than the Martian one.
:::

## The anti-biosignatures {#anti}

In 2020 Nicholas Wogan and David Catling proposed considering a disequilibrium exploitable by the microorganisms as an indication contrary to life. The reasoning is simple: if an atmosphere contains a great deal of monoxide of carbon and hydrogen, two gases from which the metabolism obtains energy with ease, their survival suggests that nobody is consuming them.

| Situation | Reading |
|---|---|
| monoxide of carbon and hydrogen abundant | no consumer, indication contrary to life |
| monoxide of carbon scarce with methane abundant | consumption under way, favourable indication |
| photochemical disequilibrium with no edible gases | neutral |

The second row describes the situation of {{pianeta}}, where the monoxide of carbon stays at 0.9 parts per million even though the photolysis of the dioxide of carbon produces some of it continuously, and the module on the data reports the balance.

## The false positives of the oxygen {#falsi}

| Mechanism | Conditions | Recognisable trace |
|---|---|---|
| escape of the hydrogen after a runaway greenhouse effect | planets of the red dwarfs, luminous youthful phase | bands of the dimers of the oxygen |
| photolysis of the dioxide of carbon | dry and cold planets | a great deal of monoxide of carbon, little water |
| loss of the water vapour in atmospheres with little nitrogen | planets with a thin atmosphere | absence of the dimers of the nitrogen, low pressure |

The three mechanisms share the source, that is, the photolysis of molecules containing oxygen, and the loss of the hydrogen into space that prevents the recombination.

The first mechanism concerns the planets of the red dwarfs closely, because these stars stay highly luminous for hundreds of millions of years after the formation. A planet that will later be found in the habitable zone can pass through a phase with the ocean evaporated, during which the ultraviolet light splits the water vapour and the hydrogen escapes: Rodrigo Luger and Rory Barnes estimated in 2015 that in this way hundreds or thousands of bars of oxygen can be accumulated.

The dimers supply the decisive trace. Two molecules of oxygen that collide temporarily acquire a dipole moment and absorb, and the intensity of that absorption grows with the square of the pressure instead of in proportion to it: it therefore becomes striking only when the oxygen is very abundant. An atmosphere with hundreds of bars of oxygen shows the dimers, one with the terrestrial abundance does not.

::: figura libro-falsi
{"w":760,"h":305,"items":[{"t":"poly","pts":[[20,40],[250,40],[250,240],[20,240]],"close":true,"c":"force2","w":1.6},{"t":"text","p":[135,62],"s":"loss of water","c":"force2","size":12},{"t":"text","p":[135,88],"s":"very luminous young star","c":"ax","size":10.5},{"t":"text","p":[135,105],"s":"runaway greenhouse","c":"ax","size":10.5},{"t":"text","p":[135,122],"s":"photolysis of water vapour","c":"ax","size":10.5},{"t":"text","p":[135,139],"s":"escape of hydrogen","c":"ax","size":10.5},{"t":"line","p":[40,164,230,164],"c":"muted","w":0.8,"dash":true},{"t":"text","p":[135,182],"s":"traces","c":"force4","size":10.5},{"t":"text","p":[135,200],"s":"a great deal of O₂: O₂-O₂ dimers","c":"force4","size":10.5},{"t":"text","p":[135,216],"s":"little water","c":"force4","size":10.5},{"t":"poly","pts":[[265,40],[495,40],[495,240],[265,240]],"close":true,"c":"force2","w":1.6},{"t":"text","p":[380,62],"s":"dry planet","c":"force2","size":12},{"t":"text","p":[380,88],"s":"photolysis of CO₂","c":"ax","size":10.5},{"t":"text","p":[380,105],"s":"no water to supply","c":"ax","size":10.5},{"t":"text","p":[380,122],"s":"the radicals to recombine","c":"ax","size":10.5},{"t":"text","p":[380,139],"s":"CO e O₂","c":"ax","size":10.5},{"t":"line","p":[285,164,475,164],"c":"muted","w":0.8,"dash":true},{"t":"text","p":[380,182],"s":"traces","c":"force4","size":10.5},{"t":"text","p":[380,200],"s":"a great deal of CO","c":"force4","size":10.5},{"t":"text","p":[380,216],"s":"little water","c":"force4","size":10.5},{"t":"poly","pts":[[510,40],[740,40],[740,240],[510,240]],"close":true,"c":"force2","w":1.6},{"t":"text","p":[625,62],"s":"little nitrogen","c":"force2","size":12},{"t":"text","p":[625,88],"s":"tropopause not very cold","c":"ax","size":10.5},{"t":"text","p":[625,105],"s":"vapour in the stratosphere","c":"ax","size":10.5},{"t":"text","p":[625,122],"s":"photolysis of the vapour","c":"ax","size":10.5},{"t":"text","p":[625,139],"s":"escape of hydrogen","c":"ax","size":10.5},{"t":"line","p":[530,164,720,164],"c":"muted","w":0.8,"dash":true},{"t":"text","p":[625,182],"s":"traces","c":"force4","size":10.5},{"t":"text","p":[625,200],"s":"absence of the N₂-N₂ dimers","c":"force4","size":10.5},{"t":"text","p":[625,216],"s":"low pressure","c":"force4","size":10.5},{"t":"arrow","p":[380,282,380,248],"c":"force","w":1.6,"head":7},{"t":"text","p":[380,296],"s":"ultraviolet light of the star","c":"force","size":10.5}]}
---
Three ways of producing oxygen without life and the traces that make it possible to recognise them. In all cases the source is ultraviolet light that breaks oxygen-containing molecules, and the loss of hydrogen to space prevents recombination.
:::

## The false negatives {#negativi}

| Cause | Example |
|---|---|
| biosphere that is small or buried | oceans under the ice of Europa and Enceladus |
| gases consumed before accumulating | oxygen of the Archaean absorbed by the dissolved iron |
| clouds that hide the bands | flat spectra of the planets with hazes |
| rapid destruction by the star | gases with short lifetimes around active stars |
| metabolisms that do not produce accumulable gases | biospheres with no oxygenic photosynthesis |

The last row describes {{pianeta}}, whose microbial mats produce methane and no oxygen, and therefore no ozone.

The Earth supplies the historical case: for more than a billion years it was inhabited with no appreciable oxygen, and even after the great oxidation the abundance stayed low for a long interval. According to the estimates of Christopher Reinhard and collaborators it would have shown oxygen detectable from afar for only a part of its own history, and an observer who had studied it in the Proterozoic would have seen perhaps only a weak trace of ozone.

From this follows a rule of interpretation that the programme adopts: the absence of biosignatures makes life less probable only for a planet whose context is well understood. On a planet of which the history of the star, the inventory of the volatiles and the chemistry of the surface are unknown, the absence of signals supports no conclusion.

## How the available Gibbs energy is calculated {#calcolo}

The calculation proceeds in three steps and requires only the abundances of the gases and the tabulated energies of formation. The first step consists in determining the state of equilibrium: the elemental composition of the atmosphere being given, the combination of species that minimises the total Gibbs energy is sought, with the constraint of the conservation of the atoms. The second consists in calculating the Gibbs energy of the state observed, with the same abundances measured. The third consists in subtracting the first value from the second and dividing by the number of moles.

| Step | Operation | Difficulty |
|---|---|---|
| 1 | minimise the Gibbs energy at fixed elemental composition | it requires a computer |
| 2 | calculate the energy of the state observed | immediate |
| 3 | subtract and normalise per mole | immediate |

The first step requires numerical calculation, and its outcome depends on the list of the species considered, because including one more species can lower the minimum and therefore increase the disequilibrium calculated.

For {{pianeta}} the calculation gives a modest value. The atmosphere contains dioxide of carbon at {{co2p|1}} per cent, nitrogen for the rest, twelve parts per million of methane and 0.9 of monoxide of carbon, and the liquid water of the basins covers a minimal fraction of the surface. At equilibrium the methane and the monoxide of carbon should oxidise, and the quantity of oxidant available is, however, small: the resulting disequilibrium is worth about four joules per mole of atmosphere, of the same order as that of the terrestrial atmosphere alone.

| Atmosphere | Available Gibbs energy | Principal contribution |
|---|---|---|
| Earth, atmosphere alone | about 1.5 joules per mole | methane with oxygen |
| {{pianeta}} | about 4 | methane with dioxide of carbon and water |
| Mars | about 136 | monoxide of carbon with oxygen |
| Earth with the ocean | about 2,300 | nitrogen and oxygen with liquid water |

The second row shows that an inhabited planet can have a disequilibrium much lower than an uninhabited one, because the quantity weighs the quantities besides the differences of energy: Mars exceeds {{pianeta}} by thirty-four times without hosting any known biosphere.

## Questions {#esercizi}

::: esercizio The pair oxygen and methane [base]
Why does the coexistence of oxygen and methane indicate a continuous resupply?
>>> soluzione
Because the two gases react among themselves releasing energy, and at equilibrium with the terrestrial oxygen the methane would be present in a quantity lower than one molecule in the entire atmosphere.
:::

::: esercizio The Martian disequilibrium [medio]
Why does the atmosphere of Mars turn out to be more in disequilibrium than the terrestrial one?
>>> soluzione
Because the photolysis of the dioxide of carbon produces there monoxide of carbon and oxygen, which stay separate without recombining: the terrestrial disequilibrium exceeds the Martian one only by including the ocean, where nitrogen and oxygen should form nitrates.
:::

::: esercizio The dimers as proof [avanzato]
Why do the dimers of the oxygen distinguish an oxygen of abiotic origin?
>>> soluzione
Because their absorption grows with the square of the partial pressure instead of in proportion to it. Two molecules that collide acquire a temporary dipole moment and absorb, and the frequency of the collisions between two molecules of oxygen grows with the square of their density: the absorption therefore becomes striking only at partial pressures of many tens of bars. The scenario in which the escape of the hydrogen after a runaway greenhouse effect accumulates hundreds of bars of oxygen therefore produces evident bands of the dimers, while an atmosphere with the terrestrial abundance, that is, about 0.2 bars of oxygen, stays devoid of them. The presence of the dimers therefore constitutes an indication in favour of the abiotic origin, and their absence leaves both possibilities open.
:::

## Sources {#fonti}

Notebook of the basins of {{colonia}}, module of the disequilibrium. J. Krissansen-Totton, D. S. Bergsman, D. C. Catling, On detecting biospheres from chemical thermodynamic disequilibrium, Astrobiology, 2016. Book of the galaxy, chapter “Biosignatures and false positives”, sections Chemical disequilibrium, False positives and False negatives.

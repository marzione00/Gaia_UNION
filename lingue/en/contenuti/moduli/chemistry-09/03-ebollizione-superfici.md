---
id: m03
titolo: Boiling, surfaces and solubility
sottotitolo: How the forces between molecules decide the enthalpy of vaporisation, the boiling temperature under the dense air of {{pianeta}}, surface tension, capillarity, viscosity and solubility, and on to micelles and membranes
tipo: capitolo
livello: approfondisci
minuti: 70
luogo: sito:osservatorio
concetti: enthalpy of vaporisation and Trouton's rule; surface tension and capillarity; viscosity; solubility and the like-dissolves-like rule; micelles and membranes; attractions between permanent dipoles; thermal energy and comparison with RT
fonti: F. Trouton, On molecular latent heat, Philosophical Magazine 18 (1884) 54-57; J. N. Israelachvili, Intermolecular and Surface Forces, 3rd edition, Academic Press, 2011, chapters 2, 17 and 20; D. R. Lide (ed.), CRC Handbook of Chemistry and Physics, 85th edition, CRC Press, 2004, surface tensions, viscosities and solubilities; W. Wagner, A. Pruss, The IAPWS formulation 1995 for the thermodynamic properties of ordinary water substance, Journal of Physical and Chemical Reference Data 31 (2002) 387-535; Book of the galaxy, chapter “Intermolecular forces”, sections from “Comparing forces” to “Solubility: like dissolves like”
c-teb: 1/(1/373.15 - ln(pBar/1.01325)*8.314/40700) - 273.15
c-hcap: 2*0.072/(1000*g*0.0005)*100
---
## The observatory’s laboratory {#laboratorio}

In the observatory of {{colonia}}, besides the telescopes, there is a chemical analysis laboratory where Mireia Puigdomènech receives samples from the whole colony: liquids from the bioreactors, solvents, oils, water from the lagoon. To recognise them and predict their behaviour she needs a few quantities, all linked to the forces between molecules: the boiling temperature, the enthalpy of vaporisation, the surface tension, the viscosity, the solubility. This chapter examines them one by one, and shows how a single idea, the strength of the attractions between neighbouring molecules, holds them together.

## Predicting which boils highest {#ordine}

Dispersion forces act between all molecules; the others are added when the molecules have dipoles or groups capable of hydrogen bonds. To compare two substances, Mireia follows an order. First she checks whether they can form hydrogen bonds: other things being equal, these boil higher. Then she compares the sizes: more electrons mean stronger dispersion forces. Then the shape: among molecules with the same number of electrons, elongated ones attract one another more. Finally the dipole moments.

The order is a guide, and dispersion forces, often underestimated, are almost always the largest contribution. Hydrogen iodide is much less polar than hydrogen chloride, 0.45 against 1.11 debyes, and yet it boils at $-35$ degrees against $-85$: iodine has 53 electrons against chlorine’s 17. Where the sizes are similar, on the other hand, polarity makes itself felt: bromine, which is non-polar, and iodine monochloride, polar with 1.2 debyes, have almost equal masses, but the first boils at 59 degrees, the second at about 97.

## A sample from the bioreactors {#campione}

One day Nilufar Rashidova brings Mireia a liquid collected from the condensate of a bioreactor, smelling of fruit and alcohol. Before analysing it, Mireia tries to predict in what order its probable components would separate on heating. Acetone, with a high dipole moment but without hydrogens bound to the oxygen, ought to boil first: it boils at 56 degrees. Methanol and ethanol follow, small but capable of hydrogen bonds, at 65 and 78 degrees; then water, with the most extensive network of bonds, at 100; finally butanol, which has a single hydroxyl group but a longer chain and hence stronger dispersion forces, at 118. The prediction proves correct, and the observatory’s gas chromatograph, which separates substances precisely according to their attractions, confirms the composition. The exercise shows that the method works even when several forces add up: the hydrogen bond takes water and the alcohols high, the long chain takes butanol beyond water.

## Two dipoles compared {#dipoli}

How much is the attraction between two polar molecules worth? Two dipoles of moment $\mu$, aligned one behind the other at distance $r$, have energy

$$E = -\frac{2\mu^2}{4\pi\varepsilon_0\, r^3} .$$

For two molecules of hydrogen chloride, with $\mu = 1.11$ debyes, that is, $3.70\cdot10^{-30}$ coulomb metres, at 400 picometres, the energy is about $-3.8\cdot10^{-21}$ joules per pair, $-2.3$ kilojoules per mole: almost exactly $RT$ at 25 degrees. The molecules are oriented only partially, and the average attraction is appreciably smaller than that between perfectly aligned dipoles.

## The enthalpy of vaporisation {#trouton}

The boiling temperature is a convenient indicator, but the quantity that measures the forces between molecules most directly is the enthalpy of vaporisation, the energy needed to bring a mole of liquid to the vapour state. In 1884 Frederick Trouton noticed that for many liquids the ratio between the enthalpy of vaporisation and the boiling temperature in kelvins is almost constant, between 85 and 88 joules per mole per kelvin: 84 for hexane, 85 for carbon tetrachloride, 87 for benzene. Water and ethanol depart from it, with about 109: in liquids with hydrogen bonds the molecules are more ordered than in an ordinary liquid, and the passage to vapour entails a larger increase in disorder. Methane, with about 73, departs in the opposite direction, like other substances that boil at very low temperatures.

::: figura libro-trouton
{"w":640,"h":306,"items":[{"t":"axes","o":[80,250],"x":[530,""],"y":[210,""],"sx":1.25,"sy":4.6,"xt":[[100,"100"],[200,"200"],[300,"300"],[400,"400"]],"yt":[[10,"10"],[20,"20"],[30,"30"],[40,"40"]]},{"t":"text","p":[40,30],"s":"enthalpy of vaporisation (kJ/mol)","c":"ax","size":12,"a":"start"},{"t":"text","p":[610,292],"s":"boiling temperature (K)","c":"ax","size":13,"a":"end"},{"t":"plot","o":[80,250],"sx":1.25,"sy":4.6,"pts":[[0,0],[420,36.96]],"c":"force3","w":1.6,"dash":true},{"t":"text","p":[324,159],"s":"slope 88 J/(mol K)","c":"force3","size":11,"a":"end"},{"t":"circle","p":[219.6,212.3,4.5],"c":"force2"},{"t":"circle","p":[507.4,117.3,4.5],"c":"force2"},{"t":"circle","p":[521.5,108.7,4.5],"c":"force2"},{"t":"circle","p":[517.4,112.8,4.5],"c":"force2"},{"t":"text","p":[229.6,224.3],"s":"methane","c":"force2","size":12,"a":"start"},{"t":"text","p":[495.4,107.3],"s":"hexane, CCl₄, benzene","c":"force2","size":12,"a":"end"},{"t":"circle","p":[519.2,72.6,5],"c":"force4"},{"t":"text","p":[509.2,66.6],"s":"ethanol","c":"force4","size":12,"a":"end"},{"t":"circle","p":[546.4,63,5],"c":"force4"},{"t":"text","p":[556.4,57],"s":"water","c":"force4","size":12,"a":"start"}]}
---
Enthalpy of vaporisation at the boiling temperature as a function of the boiling temperature. The dashed line corresponds to Trouton’s rule; water and ethanol, whose liquids are ordered by hydrogen bonds, lie above the line.
:::

## Boiling under dense air {#pressione}

A liquid boils when the pressure of its vapour equals the external one, and the vapour pressure grows with temperature in a way that depends precisely on the enthalpy of vaporisation, according to the Clausius–Clapeyron relation:

$$\ln\frac{p_2}{p_1} = -\frac{\Delta_{\mathrm{vap}}H}{R}\left(\frac{1}{T_2} - \frac{1}{T_1}\right) .$$

Outdoors, under the pressure of {{pianeta}}, about {{pBar|1}} bars, water does not boil at 100 degrees. Starting from 100 degrees at one atmosphere and using an enthalpy of vaporisation of 40.7 kilojoules per mole, the relation gives a boiling temperature of about {{teb|0}} degrees. The value measured at the same pressure is close to 190 degrees. The pots of the colony’s outdoor plants are in effect pressure cookers.

## Surface tension {#tensione}

A molecule inside a liquid is attracted equally in all directions; a molecule at the surface has neighbours only on one side, and is pulled inwards. Increasing the area of the surface means bringing molecules from the inside to the surface, and hence doing work. The work needed to increase the surface by one square metre is the surface tension, which is measured in joules per square metre or in newtons per metre. At 25 degrees it is 72 millinewtons per metre for water, 22 for ethanol, 18 for hexane: the high value of water is another consequence of hydrogen bonds. Mercury, with 485, is a case apart, because metallic bonding acts between its atoms.

## Capillarity {#capillarita}

In a thin glass tube water rises, because its molecules are attracted by the glass, rich in groups capable of hydrogen bonds, more than they attract one another. The column rises until its weight balances the force of surface tension along the edge. For a liquid that wets the glass completely, in a tube of radius $r$,

$$h = \frac{2\gamma}{\rho\, g\, r} .$$

On {{pianeta}}, where the acceleration of gravity is about {{g|2}} metres per second squared, water rises in a tube of half a millimetre radius by about {{hcap|2}} centimetres, a little less than on Earth. Mercury, which does not wet glass, goes down instead, below the outside level.

## Viscosity {#viscosita}

Viscosity measures the resistance of a liquid to flowing, and grows with the strength of the forces between molecules and with their ability to become entangled. At 25 degrees it is 0.89 millipascal seconds for water, 0.30 for hexane; glycerine, with three hydroxyl groups per molecule, is about a thousand times more viscous than water. Viscosity decreases rapidly with temperature, because thermal agitation helps the molecules to overcome the attractions of their neighbours. In the colony’s bioreactors the viscosity of the culture liquid matters a great deal: a liquid that is too thick circulates badly in the pipes and exchanges little oxygen with the bubbles, and for this reason the bioreactor notebook records its value every morning, along with the temperature.

## Solubility {#solubilita}

Two substances mix spontaneously when the attractions between different molecules are comparable to those between identical molecules: the mixing costs no energy, and the disorder of the mixed molecules favours it. The practical rule says that like dissolves like. Ethanol and water mix in all proportions, because ethanol molecules form hydrogen bonds with water similar to those they form with one another. Hexane and water stay separate: to make room for a hexane molecule the water would have to break hydrogen bonds without receiving any in exchange. The linear alcohols show the passage from one behaviour to the other: methanol, ethanol and propanol mix with water in all proportions; of butanol about 7 grams dissolve in a hundred grams of water, of pentanol about 2, of octanol about 0.05.

## Two mixtures from the bioreactors {#miscele}

In the bioreactor notebook Nilufar notes two examples that the rule explains well. The oil produced by the algae cultures, made of long, almost non-polar molecules, separates from the water of the bioreactor and floats, and is collected with a simple separating funnel. The ethanol produced by fermentation, on the other hand, stays dissolved in the water, and to recover it the mixture has to be distilled, exploiting the difference between the boiling temperatures.

## Micelles and membranes {#micelle}

The molecules of a soap have a long hydrocarbon chain and an ionic end. In water they gather into small spheres, micelles, with the chains turned inwards and the ionic heads outwards. Grease dissolves in the interior of the micelles and is carried away by the rinsing. Similar molecules, with two chains instead of one, arrange themselves in a double layer with the chains facing each other: it is the structure of cell membranes and of the artificial membranes with which Nilufar Rashidova filters the liquids of the bioreactors.

## Questions {#esercizi}

::: esercizio Trouton’s rule [avanzato]
Benzene boils at 80 degrees. Use Trouton’s rule to estimate its enthalpy of vaporisation, and explain why for water the same estimate would give too low a value.
>>> soluzione
$\Delta_{\mathrm{vap}}H \approx 87 \times 353 \approx 30.7$ kilojoules per mole, close to the measured value of 30.7. For water the rule would give $87 \times 373 \approx 32$ kilojoules, against 40.7 measured: hydrogen bonds order the liquid and raise the ratio to about 109.
:::

::: esercizio The thinnest tube [avanzato]
How far does water rise in a tube of one tenth of a millimetre radius on {{pianeta}}, with a surface tension of 0.072 newtons per metre?
>>> soluzione
$h = 2 \times 0.072/(1000 \times {{g|2}} \times 10^{-4}) \approx$ five times the height in the half-millimetre tube, that is, about 13 centimetres.
:::

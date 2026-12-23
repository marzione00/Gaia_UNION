---
id: m17
titolo: The water that boils under pressure
sottotitolo: Laboratory report by Tavita Leota’s class, in the machine room of an abandoned mine on {{pianeta}}, on the boiling temperature of water from one to three bars, with the estimate of the enthalpy of vaporisation and the prediction for the outside air
tipo: relazione
livello: applica
minuti: 45
luogo: sito:miniera-abbandonata
concetti: enthalpy of vaporisation and Trouton's rule; hydrogen bond; thermal energy and comparison with RT; orders of magnitude
fonti: W. Wagner, A. Pruss, The IAPWS formulation 1995 for the thermodynamic properties of ordinary water substance, Journal of Physical and Chemical Reference Data 31 (2002) 387-535; P. Atkins, J. de Paula, J. Keeler, Atkins’ Physical Chemistry, 11th edition, Oxford University Press, 2018, chapter 4; NIST Chemistry WebBook, Standard Reference Database 69, entry “Water”, vapour pressure; Book of the galaxy, chapter “Intermolecular forces”, section “Boiling and vaporisation”
---
## Aim {#scopo}

To measure the boiling temperature of water at five pressures between one and three bars, obtain the enthalpy of vaporisation with the Clausius–Clapeyron relation and predict the boiling temperature at the pressure of the outside air of {{pianeta}}, about {{pBar|1}} bars. The experiment is carried out in the machine room of an abandoned mine, where the maintenance team has left a certified pressure vessel, with a gauge and a safety valve.

## Materials and safety {#materiali}

A five-litre steel vessel with a sealed lid, a pressure gauge with a full scale of five bars and a resolution of five hundredths of a bar, a temperature probe inserted in a well that dips into the water, an adjustable valve for letting out the steam and a safety valve set at four bars, an electric hotplate. The vessel is half filled with distilled water. Everyone wears goggles and gloves; pressurised steam causes severe burns, and the release valve is opened only with the long lever.

## Procedure {#procedura}

Heat the water with the release valve open until the steam comes out continuously and the air has been driven out of the vessel. Partly close the valve until the pressure reaches the desired value, and adjust the heating so that the pressure stays stable for two minutes while the steam comes out slowly. Under these conditions the water boils at the pressure read on the gauge, and the probe measures its temperature. Repeat at 1.0, 1.5, 2.0, 2.5 and 3.0 bars.

## Data {#dati}

| Pressure (bar) | Temperature (°C) | $1/T$ (K⁻¹) | $\ln p$ |
|---|---|---|---|
| 1.0 | 99.8 | 0.002,681 | 0.000 |
| 1.5 | 111.0 | 0.002,603 | 0.405 |
| 2.0 | 120.5 | 0.002,540 | 0.693 |
| 2.5 | 127.0 | 0.002,499 | 0.916 |
| 3.0 | 133.8 | 0.002,457 | 1.099 |

## Calculations {#calcoli}

The Clausius–Clapeyron relation predicts that the logarithm of the vapour pressure is a linear function of the inverse of the absolute temperature, with slope $-\Delta_{\mathrm{vap}}H/R$:

$$\ln p = -\frac{\Delta_{\mathrm{vap}}H}{R}\,\frac{1}{T} + \text{constant} .$$

The five points, plotted on a graph with $1/T$ on the horizontal axis and $\ln p$ on the vertical one, lie almost exactly on a straight line. The line that fits them best has a slope of about $-4910$ kelvins, whence

$$\Delta_{\mathrm{vap}}H \approx 4910 \times 8.314 \approx 40.8\ \text{kJ/mol} .$$

The value in the tables, over the same range of temperatures, is about 40.9 kilojoules per mole; the difference is less than one per cent.

## The comparison with hydrogen bonds {#confronto}

The measured enthalpy of vaporisation is about five times that of a non-polar liquid of similar molar mass, such as liquid methane, which has about 8. It is the energy needed to break the network of hydrogen bonds of the liquid: every water molecule, in the liquid, takes part on average in a little under four bonds, each shared with a neighbour. Dividing the enthalpy of vaporisation by two bonds per molecule gives about 20 kilojoules per bond, close to the energy of a hydrogen bond measured in the water dimer.

## The prediction for outside {#previsione}

Extending the line to the pressure of {{pianeta}}, about {{pBar|1}} bars, the class predicts a boiling temperature of about 188 degrees. The value in the steam tables at that pressure is about 190 degrees: the extension, to a pressure four times higher than those measured, is wrong by a couple of degrees, because the enthalpy of vaporisation decreases a little when the temperature rises. The practical conclusion is clear: an engine cooled by water in a circuit open to the air of {{pianeta}} would never bring its water to the boil, and a pan in the open cooks like a pressure cooker.

## The comparison with Trouton’s rule {#trouton}

The class compares the result with Trouton’s rule. Divided by the boiling temperature at one bar, 373 kelvins, the measured enthalpy gives a ratio of about 109 joules per mole per kelvin, far from the 85-88 of ordinary liquids and close to the values of ethanol and methanol. The measurement in the machine room thus finds again, with a pressure vessel and a thermometer, the signature of the hydrogen bonds that the station’s module had read in a table: a liquid more ordered than normal, which gains more disorder on becoming vapour.

## Uncertainties {#incertezze}

The reading of the gauge has an uncertainty of five hundredths of a bar, which weighs 5 per cent on the first point and less than 2 on the last; the temperature probe has an uncertainty of two tenths of a degree. The point at 1.0 bar feels the gauge error most, and indeed it is the one farthest from the line. Another source of error is the air left in the vessel, which adds its partial pressure to that of the steam: this is why the procedure requires letting the steam out for a long time before closing the valve.

## A check with ethanol {#etanolo}

One group of students repeated the measurements with ethanol, which boils at 78 degrees at one bar. Between one and two bars the boiling temperature rose by about eighteen degrees, against water’s twenty, and the slope of the line gave an enthalpy of vaporisation of about 39 kilojoules per mole, close to the values in the tables for that range of temperatures. Ethanol too, with its hydrogen bonds, has a high enthalpy for so small a molecule.

::: figura libro-trouton
{"w":640,"h":306,"items":[{"t":"axes","o":[80,250],"x":[530,""],"y":[210,""],"sx":1.25,"sy":4.6,"xt":[[100,"100"],[200,"200"],[300,"300"],[400,"400"]],"yt":[[10,"10"],[20,"20"],[30,"30"],[40,"40"]]},{"t":"text","p":[40,30],"s":"enthalpy of vaporisation (kJ/mol)","c":"ax","size":12,"a":"start"},{"t":"text","p":[610,292],"s":"boiling temperature (K)","c":"ax","size":13,"a":"end"},{"t":"plot","o":[80,250],"sx":1.25,"sy":4.6,"pts":[[0,0],[420,36.96]],"c":"force3","w":1.6,"dash":true},{"t":"text","p":[324,159],"s":"slope 88 J/(mol K)","c":"force3","size":11,"a":"end"},{"t":"circle","p":[219.6,212.3,4.5],"c":"force2"},{"t":"circle","p":[507.4,117.3,4.5],"c":"force2"},{"t":"circle","p":[521.5,108.7,4.5],"c":"force2"},{"t":"circle","p":[517.4,112.8,4.5],"c":"force2"},{"t":"text","p":[229.6,224.3],"s":"methane","c":"force2","size":12,"a":"start"},{"t":"text","p":[495.4,107.3],"s":"hexane, CCl₄, benzene","c":"force2","size":12,"a":"end"},{"t":"circle","p":[519.2,72.6,5],"c":"force4"},{"t":"text","p":[509.2,66.6],"s":"ethanol","c":"force4","size":12,"a":"end"},{"t":"circle","p":[546.4,63,5],"c":"force4"},{"t":"text","p":[556.4,57],"s":"water","c":"force4","size":12,"a":"start"}]}
---
Enthalpy of vaporisation at the boiling temperature as a function of the boiling temperature. The dashed line corresponds to Trouton’s rule; water and ethanol, whose liquids are ordered by hydrogen bonds, lie above the line.
:::

## Conclusions {#conclusioni}

Five measurements of pressure and temperature are enough to obtain the enthalpy of vaporisation of water with an error of less than one per cent, and to predict the boiling temperature under the air of {{pianeta}}. The high value of the enthalpy, compared with non-polar liquids of similar mass, is the direct measure of water’s network of hydrogen bonds.

## Questions {#esercizi}

::: esercizio The slope [medio]
Calculate the slope of the line using only the first and last points of the table, and obtain the enthalpy of vaporisation.
>>> soluzione
Slope $= (1.099 - 0)/(0.002{,}457 - 0.002{,}681) \approx -4900$ kelvins; $\Delta_{\mathrm{vap}}H \approx 4900 \times 8.314 \approx 40.8$ kilojoules per mole.
:::

::: esercizio Boiling at height [medio]
At what temperature would water boil at half a bar, according to the same relation with 40.8 kilojoules per mole and 100 degrees at one bar?
>>> soluzione
$1/T = 1/373.15 - \ln 0.5 \times 8.314/40{,}800 \approx 0.002{,}680 + 0.000{,}141 = 0.002{,}821$, that is, $T \approx 354.5$ kelvins, about 81 degrees.
:::

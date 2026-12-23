---
id: m17
titolo: The water that boils at every pressure
sottotitolo: Mariam Tchelidze’s laboratory report on the boiling temperatures of water measured in a vacuum chamber set up in the abandoned mine of {{pianeta}}, from one atmosphere down to the outside pressure, with the Clausius–Clapeyron line and the enthalpy of vaporisation
tipo: relazione
livello: applica
minuti: 45
luogo: sito:miniera-abbandonata
concetti: boiling and external pressure; Clausius-Clapeyron equation; evaporation and vapour pressure; latent heat; orders of magnitude
fonti: W. Wagner, A. Pruß, The IAPWS formulation 1995 for the thermodynamic properties of ordinary water substance, Journal of Physical and Chemical Reference Data 31 (2002) 387-535; D. R. Lide (ed.), CRC Handbook of Chemistry and Physics, 85th edition, CRC Press, 2004, section 6; Book of the galaxy, chapter “States of matter and transitions”, sections “The Clausius–Clapeyron equation” and “Boiling”
c-pmb: pBar*1000
---
## Aim {#scopo}

The abandoned mine east of {{colonia}} still has, a hundred metres from the entrance, an airtight steel chamber once used to dry rock samples under vacuum. The thermal laboratory has recovered it for a series of measurements. This report describes the first: the boiling temperature of water at eight different pressures, from one atmosphere down to the outside pressure, about {{pmb|0}} millibars. The aim is to verify the Clausius–Clapeyron equation and to obtain from it the enthalpy of vaporisation of water.

## Apparatus {#apparato}

A half-litre glass flask with two hundred millilitres of distilled water and a few fragments of porous ceramic, heated by an electric hotplate; a resistance thermometer with its tip immersed in the vapour, just above the liquid, with a resolution of a tenth of a degree; the vacuum chamber, which contains the flask, connected to a pump and to a regulating valve; an absolute pressure gauge with a resolution of a tenth of a millibar.

## Procedure {#procedura}

The chamber is brought to the desired pressure, the hotplate is switched on and the water is left until it boils regularly. The temperature is read when it stays stable for two minutes. One then goes on to the next pressure, a lower one, letting the water cool before heating it again. The thermometer is in the vapour, above the liquid, to avoid the error of superheating. The vapour leaving a liquid that boils regularly is at the equilibrium temperature, even when the liquid, at the bottom, is a few tenths of a degree hotter.

## Data {#dati}

| Pressure (mbar) | Temperature (°C) | $1000/T$ (K⁻¹) | $\ln P$ |
|---|---|---|---|
| 1013 | 100.0 | 2.680 | 6.921 |
| 800 | 93.5 | 2.727 | 6.685 |
| 600 | 86.0 | 2.784 | 6.397 |
| 400 | 75.9 | 2.865 | 5.991 |
| 200 | 60.1 | 3.001 | 5.298 |
| 100 | 45.8 | 3.135 | 4.605 |
| 50 | 32.9 | 3.267 | 3.912 |
| 22.4 | 19.4 | 3.418 | 3.109 |

## Analysis {#analisi}

The boiling temperature falls by eighty degrees when the pressure falls by a factor of forty-five. When the logarithm of the pressure is plotted against the inverse of the absolute temperature, the eight points lie on a straight line, with a maximum deviation of a few hundredths in the logarithm. The best line has a slope of about $-5150$ kelvins. Multiplying by $-R$:

$$\Delta H_{\mathrm{vap}} \approx 5150 \times 8.314 \approx 42.8\ \text{kJ/mol} .$$

The value is an average between those tabulated at a hundred degrees, 40.7, and at twenty degrees, 44.2: the line sums up a range of eighty degrees, over which the enthalpy of vaporisation changes by about eight per cent. This can also be seen by calculating the slope over different stretches: between 1013 and 400 millibars one obtains about 41.8 kilojoules per mole, between 100 and 22.4 millibars about 44.0. The points, looked at closely, trace a slightly concave curve, a sign that the enthalpy is not constant.

## The lowest point {#esterno}

The last point, at 22.4 millibars, is the outside pressure of {{pianeta}}. Water boils there at 19.4 degrees. The measurement confirms, with the colony’s water, what the previous modules had obtained from the tables: in the open liquid water can exist only between zero and about nineteen degrees, and beyond that it boils. At this pressure the boiling was lively even with the hotplate at minimum power, and the water in the flask cooled as soon as the hotplate was switched off, becoming covered with ice at the edges after a few minutes.

## Sources of error {#errori}

The pressure gauge has a resolution of a tenth of a millibar; at 22.4 millibars, an error of two tenths of a millibar shifts the boiling temperature by about a tenth of a degree. The thermometer in the vapour avoids superheating, but at low pressure the rising vapour cools in contact with the glass, and the reading might be a little low; to reduce the effect, the neck of the flask was wrapped in insulation. The air dissolved in the water, released in the first stages of the heating, might alter the pressure read: this is why, before every series, the water was boiled for a long time to degas it. The comparison with the water tables shows deviations of one or two tenths of a degree, within the stated precision.

## Conclusions {#conclusioni}

The Clausius–Clapeyron equation describes the relation between boiling temperature and pressure well over a range of eighty degrees, with an average enthalpy of vaporisation of about 43 kilojoules per mole. For precise calculations over wide ranges it is best to use the enthalpy for the stretch concerned, or the full tables. The chamber of the abandoned mine has proved suitable for measurements at controlled pressure, and the laboratory will also use it for the vapour pressures of ice.

## The comparison with the tables {#tabelle}

The international water tables, calculated with the IAPWS formulas from thousands of measurements, give boiling temperatures that differ from those measured by no more than two tenths of a degree. The largest deviation is found at 22.4 millibars, where the pressure is hardest to measure with relative precision. The comparison has a second use: it makes it possible to check the instrument. A thermometer that systematically read half a degree too much at every pressure would reveal a calibration error; a pressure gauge that was wrong by the same number of millibars at every pressure would produce deviations growing towards low pressures. The deviations observed are small and without a trend, and the report concludes that both instruments are reliable.

## Questions {#esercizi}

::: esercizio Two points are enough [medio]
With only the points at 1013 and 22.4 millibars, what enthalpy of vaporisation is obtained?
>>> soluzione
$\Delta H = R\ln(1013/22.4)/(1/292.55 - 1/373.15) = 8.314 \times 3.812/7.383\cdot10^{-4} \approx 42.9$ kilojoules per mole.
:::

::: esercizio An intermediate pressure [medio]
Using the line of the report, at what temperature does water boil at 300 millibars? Start from the point at 400 millibars and 75.9 degrees, with 42.8 kilojoules per mole.
>>> soluzione
$1/T = 1/349.05 - (8.314/42{,}800)\ln(300/400) \approx 0.0028649 + 0.0000559 = 0.0029208$, that is, $T \approx 342.4$ kelvins, about 69.2 degrees. The tables give 69.1.
:::

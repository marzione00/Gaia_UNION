---
id: m12
titolo: The road to the observatory
sottotitolo: The readings of barometer and thermometer taken along the road that climbs to the ruins of the observatory, analysed to obtain the scale height of the atmosphere, the molar mass of the air and, from this, the fraction of carbon dioxide that makes it unbreathable
tipo: dati
livello: applica
minuti: 40
luogo: sito:osservatorio
concetti: atmospheric pressure; manometers and barometers; Stevin's law; absolute and gauge pressure
fonti: Book of the galaxy, chapter “Fluids and pressure”, paragraph “Manometers and barometers”; the measurements are invented, built for the exercise from the planet’s data
c-co2p: 100*co2
c-d1: 1000*pBar-1000*pBar*(1-0.0065*300/T)^(g*(co2*0.044+(1-co2)*0.028)/(8.314*0.0065))
c-d5: 1000*pBar*(1-0.0065*1200/T)^(g*(co2*0.044+(1-co2)*0.028)/(8.314*0.0065))-1000*pBar*(1-0.0065*1500/T)^(g*(co2*0.044+(1-co2)*0.028)/(8.314*0.0065))
c-p0: 1000*pBar
c-p3: 1000*pBar*(1-0.0065*300/T)^(g*(co2*0.044+(1-co2)*0.028)/(8.314*0.0065))
c-p6: 1000*pBar*(1-0.0065*600/T)^(g*(co2*0.044+(1-co2)*0.028)/(8.314*0.0065))
c-p9: 1000*pBar*(1-0.0065*900/T)^(g*(co2*0.044+(1-co2)*0.028)/(8.314*0.0065))
c-p12: 1000*pBar*(1-0.0065*1200/T)^(g*(co2*0.044+(1-co2)*0.028)/(8.314*0.0065))
c-p15: 1000*pBar*(1-0.0065*1500/T)^(g*(co2*0.044+(1-co2)*0.028)/(8.314*0.0065))
c-t0: T-273.15
c-t3: T-273.15-0.0065*300
c-t6: T-273.15-0.0065*600
c-t9: T-273.15-0.0065*900
c-t12: T-273.15-0.0065*1200
c-t15: T-273.15-0.0065*1500
c-lr: ln((1-0.0065*1500/T)^(g*(co2*0.044+(1-co2)*0.028)/(8.314*0.0065)))
c-hh: -1500/ln((1-0.0065*1500/T)^(g*(co2*0.044+(1-co2)*0.028)/(8.314*0.0065)))
c-tm: T-0.0065*750
c-mm: 8.314*(T-0.0065*750)/(g*(-1500/ln((1-0.0065*1500/T)^(g*(co2*0.044+(1-co2)*0.028)/(8.314*0.0065)))))*1000
c-xx: 100*(8.314*(T-0.0065*750)/(g*(-1500/ln((1-0.0065*1500/T)^(g*(co2*0.044+(1-co2)*0.028)/(8.314*0.0065)))))*1000-28)/16
c-dz: 8.314*(T-0.0065*150)/((co2*0.044+(1-co2)*0.028)*g)*ln(1000*pBar/(1000*pBar*(1-0.0065*300/T)^(g*(co2*0.044+(1-co2)*0.028)/(8.314*0.0065))))
---
## The road {#strada}

The observatory was built by the first expedition on the top of a mountain to the north of {{colonia}}, one thousand five hundred metres above sea level, where the thinner, drier air made the images of the sky sharper. It was abandoned when the colony moved to the coast, and today what remains of the dome are the supporting arches and the base of the telescope. The road that climbs there, all hairpin bends, can still be travelled with a rover.

Jonah Petrakis drives along it on a windless morning with the station’s meteorologist, who brings a precision electronic barometer and a thermometer. Every three hundred metres of height, measured with the navigation receiver, they stop, wait a few minutes for the instruments to settle and write down the readings. The question of the day is the same as Pascal’s, with one more ambition: from the pressure that falls on the way up, is it possible to understand what the air is made of?

## The table {#tabella}

| height (m) | pressure (hPa) | temperature (°C) |
|---:|---:|---:|
| 0 | {{p0|1}} | {{t0|1}} |
| 300 | {{p3|1}} | {{t3|1}} |
| 600 | {{p6|1}} | {{t6|1}} |
| 900 | {{p9|1}} | {{t9|1}} |
| 1200 | {{p12|1}} | {{t12|1}} |
| 1500 | {{p15|1}} | {{t15|1}} |

## The first reading {#prima}

The pressure falls on the way up, as expected, and falls less and less: between 0 and 300 metres it loses about {{d1|1}} hectopascals, between 1200 and 1500 about {{d5|1}}. The decrease slows down because the air higher up is less dense, and every stretch of three hundred metres contains less air than the stretch below. The temperature falls too, by about two degrees every three hundred metres, as usually happens in the lower part of an atmosphere.

As a first check, Jonah applies Stevin’s law to the first stretch. A difference in pressure of about {{d1|1}} hectopascals over 300 metres, divided by $g$ and by the difference in height, gives a mean density of the air of about 1.7 kg/m³, almost one and a half times that of the Earth’s air at sea level.

## The logarithmic graph {#logaritmo}

For an atmosphere at constant temperature, the pressure decreases exponentially, $p = p_0 e^{-z/H}$. Taking the logarithm, the relation becomes linear: $\ln(p/p_0) = -z/H$. In a graph Jonah plots the logarithm of the ratio between each pressure and the one at sea level, as a function of the height. The six points lie almost on a straight line, which passes through the origin. At 1500 metres the logarithm is about {{lr|3}}, and the slope of the line gives a scale height

$$H = -\frac{z}{\ln(p/p_0)} \approx {{hh|0}}\ \text{m}.$$

The points deviate from the line by very little, because the temperature is not constant; to take account of it, in the following calculations Jonah uses the average temperature of the stretch, about {{tm|0}} kelvins.

## What the air is made of {#composizione}

The scale height depends on the molar mass of the air, $H = RT/(Mg)$. Turning the formula round, with $R = 8.314$ J/(mol K), the average temperature and the gravity of the planet, Jonah obtains

$$M = \frac{RT}{gH} \approx {{mm|1}}\ \text{g/mol}.$$

The Earth’s air, made of nitrogen and oxygen, has a molar mass of about 29 grams per mole. The planet’s air is much heavier. If we suppose that it is a mixture of nitrogen, 28 grams per mole, and of carbon dioxide, 44 grams per mole, the mole fraction $x$ of carbon dioxide is obtained from

$$M = 44\,x + 28\,(1-x) \quad\Rightarrow\quad x = \frac{M - 28}{16} \approx {{xx|0}}\ \%.$$

The chemical analyses of the air, carried out by the station, give about {{co2p|0}} per cent: with a barometer, a thermometer and an uphill road, Jonah has measured the composition of the atmosphere with an error of a few percentage points. The air is unbreathable, and the settlers who go up to the observatory wear a respirator, as on the plain.

## The sources of error {#errori}

The meteorologist points out to Jonah the limits of the method. The barometer measures the pressure with an uncertainty of a few tenths of a hectopascal, small compared with the measured differences. More delicate is the height: an error of ten metres on the height of the summit changes the scale height by almost one per cent, and the molar mass by as much. Temperature counts a great deal: if Jonah had used the temperature at sea level instead of the average, he would have overestimated the molar mass by almost two per cent. The wind, finally, produces dynamic pressure differences, and for this reason the measurements have to be taken on a calm day, like the one chosen.

The method also has a limit of principle: the mean molar mass does not distinguish between different mixtures with the same mean. An air made of oxygen, 32 grams per mole, and of a heavier gas would give the same result with different proportions. To know which gases make up the air chemical analyses are needed; the barometer says only how much, on average, one mole weighs.

## Check questions {#controllo}

::: esercizio The first stretch [base]
With Stevin’s law, find the mean density of the air between 0 and 300 metres from the data in the table.
>>> soluzione
$\rho = \Delta p/(g\,\Delta z) = ({{p0|1}} - {{p3|1}}) \times 100/({{g|2}} \times 300)$, about 1.7 kg/m³.
:::

::: esercizio The height from the barometer [medio]
A hiker reads {{p3|1}} hectopascals on the barometer, while the station at sea level shows {{p0|1}}. At what height is the hiker, with a scale height calculated at the temperature of the first stretch?
>>> soluzione
$z = H \ln(p_0/p)$, with $H = RT/(Mg)$ and the average temperature of the first stretch: about {{dz|0}} metres.
:::

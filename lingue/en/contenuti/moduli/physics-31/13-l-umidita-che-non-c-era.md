---
id: m13
titolo: The moisture that was not there
sottotitolo: Case of the Lira greenhouses, where for two weeks the soil sensors reported moist ground and the automatic irrigation stayed off while the plants wilted, reconstructed with the sensors themselves, which are small capacitors whose dielectric is the soil, with the water that multiplies their capacitance and with the dissolved salts that deceive them
tipo: caso
livello: applica
minuti: 35
luogo: sito:serre
concetti: dielectrics; capacitance and capacitors; conductors and Faraday cage
fonti: Book of the galaxy, chapter “Gauss’s law: shells, planets and capacitors”, paragraphs “Potential and capacitance” and “Dielectrics”; the greenhouses, names and measurements of the case are invented
---
## The wilted plants {#piante}

The Lira greenhouses are long pressurised sheds near the coast, a few kilometres from {{colonia}}, where vegetables from Earth are grown in beds of soil. Water reaches the roots through a drip system controlled by sensors pushed into the soil: when the sensors indicate that the ground has dried out, the system opens the valves. After the change to a new, more concentrated nutrient solution, Corrado Vannucchi, who runs the greenhouses, noticed that the plants of two bays were wilting, while the sensors went on indicating moist soil, and the irrigation stayed off. A check by hand, with a handful of soil squeezed in the fist, showed ground that was almost dry. Corrado called Amaranta Celli.

## A capacitor in the soil {#condensatore}

Amaranta pulled out one of the sensors and showed it to Corrado. It is a small plastic rod with two strips of copper side by side, insulated by a thin varnish, connected to a small circuit that charges and discharges them some tens of millions of times a second. The two strips form a capacitor, and the soil around them is its dielectric. The capacitance of a capacitor grows in proportion to the relative permittivity of the material between the plates: for a parallel-plate capacitor $C = \kappa\varepsilon_0 A/d$, and for two strips side by side the formula is different, but the proportionality to $\kappa$ remains.

The trick of the sensor lies in water. Dry soil, made of mineral grains and air, has a relative permittivity of about three or four; air has one, minerals four or five. Liquid water has a relative permittivity of about eighty, because its molecules are small dipoles that line up in the field. A little water in the pores is enough to increase the relative permittivity of the soil a great deal, and with it the capacitance of the sensor. The circuit measures the capacitance, and a calibration table translates it into moisture.

## The clue {#indizio}

Amaranta noticed a clue at once: the deceived sensors were all in the bays irrigated with the new solution, richer in salts. In the bays irrigated with the old solution, the readings were correct. Something in the new solution was making the sensors believe that the soil was moister.

## The cause {#causa}

Water with a lot of dissolved salts conducts electricity: the ions of the salt move in the field and carry current. An ideal capacitor, with a perfect dielectric, stores charge on its plates and gives it back without losses. A capacitor with a conducting dielectric is a leaky capacitor: part of the current that the circuit sends into the sensor passes through the soil instead of charging the plates. The circuit of the sensor, designed for an insulating dielectric, interprets this extra current as a larger capacitance, and the calibration table translates it into greater moisture.

Amaranta checked it with a simple test. She filled two pots with the same soil, dried in an oven and then wetted with the same amount of water, distilled in one and as salty as the new solution in the other. The sensor read a moisture of twenty per cent in the first and thirty-three per cent in the second. In the dry soil of the bays, the salts concentrated by the new solution and by evaporation made ground that had already dried out seem moist.

## The frequency {#frequenza}

Amaranta explained to Corrado why some sensors are more sensitive than others to this deception. The current that charges a capacitor grows with the frequency at which the circuit charges and discharges it, while the current that passes through a conducting dielectric depends little on frequency. At frequencies of a few million cycles per second, the conduction current weighs a lot compared with the charging current; at frequencies of hundreds of millions, much less. The cheap sensors of the Lira greenhouses worked at relatively low frequencies. Laboratory instruments, which measure the time that an electric pulse takes to travel along a rod pushed into the soil, work at even higher frequencies and are little affected by salts.

## The remedies {#rimedi}

The greenhouses adopted three measures. In the two bays affected irrigation was resumed by hand, and the plants recovered in a few days. The sensors were calibrated again with the nutrient solution actually used, and beside each group of sensors a conductivity sensor was installed, which measures the salts and allows the program to correct the moisture reading. Finally Corrado ordered for the most delicate bays sensors that work at higher frequencies. Amaranta observed that the same phenomenon also limits the radars that probe the subsoil and the ice: salty ground or ice with salt water absorb the waves and confuse the measurements.

## Summary {#riassunto}

The moisture sensors of the Lira greenhouses are capacitors whose dielectric is the soil. Water, with a relative permittivity of about 80 against 3 or 4 for dry soil, increases their capacitance a great deal, and the sensor translates capacitance into moisture. The new, saltier nutrient solution made the soil conduct: the sensor, designed for an insulating dielectric, mistook the conduction current for a larger capacitance, and reported as moist ground that was almost dry. A test with two pots, distilled water and salt water, confirmed the deception. The charging current grows with frequency and the conduction current does not, and higher-frequency sensors are less affected by salts. The remedies were a new calibration, conductivity sensors beside the moisture ones and faster sensors.

## Check questions {#controllo}

::: esercizio The sensor in air [base]
A sensor has a capacitance of 20 pF in air. What capacitance would it have immersed in a material with a relative permittivity of 4, if the whole field were in the material?
>>> soluzione
$C = 4 \times 20 = 80$ pF.
:::

::: esercizio The mixture [medio]
A simple model estimates the relative permittivity of a soil as the volume-weighted mean of those of its components. A soil is made up of 55 per cent minerals with $\kappa = 5$, 30 per cent air and 15 per cent water. What relative permittivity does it have, and what would it be if the water went down to 5 per cent, replaced by air?
>>> soluzione
With 15% water $\kappa \approx 0.55 \times 5 + 0.30 \times 1 + 0.15 \times 80 \approx 15$; with 5% $\kappa \approx 2.75 + 0.40 + 4 \approx 7.2$. The capacitance of the sensor is halved.
:::

::: esercizio The charging current [avanzato]
A 50 pF capacitor charged and discharged at a frequency $f$ with an oscillating voltage of amplitude $V$ carries a current of amplitude $2\pi fCV$. What is it with $V = 1$ V at 10 MHz and at 100 MHz? If the conduction current in the salty soil is 2 mA, in which case does it weigh more?
>>> soluzione
At 10 MHz $2\pi \times 10^{7} \times 5 \times 10^{-11} \times 1 \approx 3.1$ mA, at 100 MHz about 31 mA. With 2 mA of conduction, at 10 MHz the conduction is comparable with the charging current and deceives the sensor; at 100 MHz it weighs less than ten per cent.
:::

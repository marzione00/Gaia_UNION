---
id: m05
titolo: The heat of the travertine
sottotitolo: Experiment in calorimetry by mixing at the travertine terraces, where a sample of rock heated in the pool of a spring at a hundred and fifty degrees is dipped into the cool water of a vacuum flask, to measure its specific heat, calibrate the vessel, correct for the losses in surroundings hotter than the experiment and compare the result with the Dulong-Petit law
tipo: esperimento
livello: applica
minuti: 40
luogo: raro:travertino
concetti: calorimetry and energy balance; specific heat and heat capacity; Dulong-Petit law; Newton's cooling
fonti: Book of the galaxy, chapter “Heat and heat capacity”, paragraphs “Heat capacity, specific heat and changes of phase” and “Experimental activity: calorimetry by mixing”
c-cc: (0.2*4180*(70-49.3)/(49.3-30))-0.2*4180
c-cs: (0.4*4180+60)*(43.0-30)/(0.25*(150-43.0))
c-dp: 5*3*8.314/0.1001
c-rd: (0.4*4180+60)*(43.0-30)/(0.25*(150-43.0))/(5*3*8.314/0.1001)*100
---
## The terraces {#terrazze}

The Scalae Davel are a staircase of white pools on the side of a hill, built over thousands of years by the calcium carbonate that the water of a hot spring deposits as it cools. The water comes out of the rock at about 150 °C, liquid thanks to the pressure of the atmosphere, and goes down from pool to pool until it reaches the temperature of the air, {{Tc|0}} degrees, in the lowest pools.

Lukas Steiner wants to measure the specific heat of travertine, the rock of the terraces. Itzel Ramírez has given him a sample of 250 grams, a small cylinder cut with a saw, and Lukas has brought a vacuum flask, an electronic thermometer, a balance and a steel wire. The idea is that of calorimetry by mixing: heating the sample to a known temperature, dipping it into a known quantity of colder water and measuring the final temperature.

## Calibrating the flask {#taratura}

The flask itself absorbs heat, and first of all Lukas has to know how much. He does so with a calibration trial. He pours into the flask 200 grams of water at 30 °C, taken from the colony’s cool circuit, waits for walls and water to be in equilibrium, then adds 200 grams of water at 70 °C. The final temperature settles at 49.3 °C.

Without the flask, the water would have stopped at 50 °C, halfway. The difference is the heat absorbed by the walls. From the balance

$$0.2 \times 4180 \times (70 - 49.3) = (0.2 \times 4180 + C_\text{cal}) \times (49.3 - 30)$$

Lukas derives a heat capacity of the flask of about {{cc|0}} J/K: the vessel behaves like about fifteen more grams of water.

## The measurement {#misura}

Lukas hangs the sample from the steel wire and dips it into a pool high up on the terraces, near the mouth of the spring, where the thermometer reads 150 °C. He leaves it there for a quarter of an hour, so that the whole of the little cylinder reaches the temperature of the water. In the meantime he pours into the flask 400 grams of water at 30 °C.

Then he takes the sample out and lowers it into the flask in less than two seconds, closes the stopper and stirs gently. The temperature rises quickly and settles at 43.0 °C.

The calorimetry balance says that the heat given up by the sample is equal to that received by the water and by the flask:

$$m_s\,c_s\,(150 - T_f) = (m_w c_w + C_\text{cal})(T_f - 30).$$

With $m_s = 0.25$ kg, $m_w = 0.40$ kg, $C_\text{cal} \approx 60$ J/K and $T_f = 43.0$ °C we obtain

$$c_s = \frac{(0.40 \times 4180 + 60)(43.0 - 30)}{0.25\,(150 - 43.0)} \approx {{cs|0}}\ \text{J/(kg·K)}.$$

For calcium carbonate, at these temperatures, the tables give values between 800 and 900 J/(kg·K). Lukas’s measurement is in the right range.

## The corrections {#correzioni}

Itzel looks at the data and asks Lukas to think about three sources of error, all linked to an unusual fact: the experiment takes place in surroundings hotter than the water in the flask.

The first is the transfer. In the two seconds between the pool and the flask, the sample at 150 °C passes through dense, windy air at {{Tc|0}} degrees, and loses heat by convection much more quickly than in the Earth’s air. The sample arrives in the flask slightly colder than 150 °C, and the specific heat measured turns out slightly lower than the true one. To reduce the error the flask has to be kept beside the pool, and the transfer must be as rapid as possible.

The second is drift. The flask insulates well, but the air outside is at {{Tc|0}} degrees, and the water inside it, being colder, receives a little heat from outside for the whole duration of the experiment. Lukas records the temperature for five minutes before and ten minutes after the immersion: before, it rises by about 0.05 degrees a minute, afterwards by about 0.04. By extending the two lines to the instant of the immersion he obtains the final temperature that there would be without drift, a few hundredths of a degree lower than the one read. It is the method used in all calorimetry laboratories.

The third is the water that the sample brings with it. Travertine is porous, and the little cylinder comes out of the pool wet, with a few drops of water at 150 °C in its pores and on its surface. Those drops give up heat too, and make the specific heat seem greater than it is. Weighing the sample wet and dry makes it possible to estimate how much water it carries, and to correct the balance.

## The comparison with Dulong and Petit {#dulong}

In 1819 the Frenchmen Pierre Louis Dulong and Alexis Thérèse Petit observed that, for many solid elements, the product of the specific heat and the atomic mass is almost the same: about 25 J/(mol·K), that is $3R$ for every mole of atoms. The rule is explained by equipartition, as the module with the proof shows.

Lukas tries to apply it to travertine. One mole of calcium carbonate, CaCO₃, contains five moles of atoms and has a mass of about 100 grams. According to Dulong and Petit it ought to have a specific heat of about $5 \times 3R/0.1 \approx {{dp|0}}$ J/(kg·K). The value measured is just {{rd|0}} per cent of the one predicted.

The difference is instructive. The light atoms of carbon and oxygen, strongly bound, vibrate at frequencies so high that, at these temperatures, many of their modes of vibration receive little energy. It is the same reason why diamond, made of carbon alone, has a very low specific heat at room temperature: a riddle that Einstein solved in 1907.

## Summary {#riassunto}

Calorimetry by mixing measures the specific heat of a sample by dipping it, hot, into a known quantity of colder water, and using the balance between heat given up and heat received. The vessel has to be calibrated with a trial between waters at different temperatures, which gives its heat capacity. For the travertine of the terraces the measurement gives about {{cs|0}} J/(kg·K). The main corrections concern the heat lost in the transfer, the drift due to the surroundings and the water held by the porous sample. The value measured is lower than the one predicted by the Dulong-Petit law, because the vibrations of the light atoms are excited only in part.

## Check questions {#controllo}

::: esercizio Without the flask [base]
If Lukas had neglected the heat capacity of the flask, would the specific heat calculated have been greater or smaller?
>>> soluzione
Smaller. The heat absorbed by the flask would be ignored, and the sample would seem to have given up less heat than it really did.
:::

::: esercizio A sample of iron [medio]
A sample of iron of 250 g, with $c = 450$ J/(kg·K), heated to 150 °C, is dipped in under the same conditions. What final temperature do you expect?
>>> soluzione
$0.25 \times 450 \times (150 - T) = 1732 \times (T - 30)$, from which $T = (16{,}875 + 51{,}960)/1844.5 \approx 37.3$ °C.
:::

::: esercizio Drift [medio]
Why in Lukas’s experiment does drift make the temperature of the flask rise, while in a laboratory on Earth, with the water hotter than the surroundings, it makes it fall?
>>> soluzione
Heat always passes from the hotter body to the colder one. Here the surroundings are hotter than the water, and the flask receives heat; in a laboratory on Earth the hot water gives heat up to the colder surroundings.
:::

::: esercizio Copper according to Dulong and Petit [avanzato]
Estimate the specific heat of copper, with a molar mass of 63.5 g/mol, with the Dulong-Petit law, and compare it with the measured value of about 385 J/(kg·K).
>>> soluzione
$3R/0.0635 \approx 393$ J/(kg·K), about 2 per cent from the measured value: for a metal like copper the law works well already at room temperature.
:::

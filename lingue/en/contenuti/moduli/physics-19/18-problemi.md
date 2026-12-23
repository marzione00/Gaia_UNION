---
id: m18
titolo: [titolo] Heat problems on {{pianeta}}
sottotitolo: Fifteen problems on three levels, from the water of the tank heated in the kitchen to the ice melting in the juice, by way of the mycelium walls, the radiation of the suits, the cooling of a cup, the Dulong-Petit law, the Einstein model, Debye’s cube, the steam of the geysers and the emergency tank
tipo: problemi
livello: applica
minuti: 90
luogo: base
concetti: specific heat and heat capacity; molar heat capacities at constant volume and pressure; calorimetry and energy balance; latent heat and phase changes; thermal inertia; Dulong-Petit law; Einstein model; Debye model and phonons; thermal conduction; heat radiation; Newton's cooling
fonti: Book of the galaxy, chapter “Heat and heat capacity”, paragraph “Exercises”; original problems written for this planet
c-tb: round((1/(1/373.15-8.314/40660*ln(pPa/101325))-273.15)/10)*10
c-p1: 2*4180*(Tc-30)/1000
c-p3: 0.05*10*(Tc-30)/0.2
c-p4: 5.67e-8*T^4
c-p5: (Tc+2*30)/3
c-p7a: 0.5*4180*Tc/1000
c-p7t: (0.5*4180*Tc-0.1*334000)/(0.6*4180)
c-p9: 0.05*5.67e-8*2*(T^4-308^4)
c-p10: 3*8.314/0.027
c-p11: (500/T)^2*exp(500/T)/(exp(500/T)-1)^2*100
c-p12: 12*pi^4/5*8.314*(10/645)^3*1000
c-p13: 4700*(240-round((1/(1/373.15-8.314/40660*ln(pPa/101325))-273.15)/10)*10)/1890000*100
c-p15a: 2898/1450
c-p15b: 2898/T
---
## The data {#dati}

The problems use the planet’s data: air at {{pBar|1}} bar and {{Tc|0}} °C, that is {{T|0}} K, with water boiling at about {{tb|0}} °C. In the modules the temperature is 30 °C. Unless stated otherwise, we use for water $c = 4180$ J/(kg·K), for ice $L_f = 334$ kJ/kg, and $\sigma = 5.67 \times 10^{-8}$ W/(m²·K⁴).

## How to check a result {#verifica}

Before handing in a result it is best to make three checks. The sign: in a mixture without changes of phase the final temperature falls between the initial ones. The phases: before writing a balance with ice, check whether the heat available is enough to melt all of it. The temperatures of radiation: in the Stefan–Boltzmann law the temperature always goes in kelvins, and to the fourth power.

## Basic level {#base}

::: esercizio The water of the tank [base]
How much heat has to be taken from 2 litres of water from the outdoor tank to bring them from {{Tc|0}} to 30 °C?
>>> soluzione
$Q = mc\Delta T = 2 \times 4180 \times ({{Tc|0}} - 30) \approx {{p1|0}}$ kJ.
:::

::: esercizio The ice of the kitchen [base]
How much heat is needed to melt 200 grams of ice at 0 °C?
>>> soluzione
$Q = mL_f = 0.200 \times 334 = 66.8$ kJ.
:::

::: esercizio The mycelium wall [base]
A mycelium wall of 10 m², 20 cm thick, with $k = 0.05$ W/(m·K), separates the 30 °C of a module from the air outside. What power crosses it?
>>> soluzione
$\dot{Q} = kA\Delta T/L = 0.05 \times 10 \times ({{Tc|0}} - 30)/0.2 \approx {{p3|0}}$ W.
:::

::: esercizio One square metre of rock [base]
What power does one square metre of black rock, comparable to a black body, radiate at the temperature of the planet’s air?
>>> soluzione
$P = \sigma T^4 \approx {{p4|0}}$ W.
:::

::: esercizio The mixture of water [base]
We mix 1 kg of water at {{Tc|0}} °C and 2 kg of water at 30 °C. What temperature do they reach?
>>> soluzione
$T_f = ({{Tc|0}} + 2 \times 30)/3 \approx {{p5|0}}$ °C.
:::

## Intermediate level {#medio}

::: esercizio Helium at constant volume and at constant pressure [medio]
How much heat is needed to warm one mole of helium by 50 K at constant volume? And at constant pressure?
>>> soluzione
At constant volume $\tfrac{3}{2}R \times 50 \approx 624$ J; at constant pressure $\tfrac{5}{2}R \times 50 \approx 1039$ J. The difference, $R \times 50 \approx 416$ J, is the work of expansion.
:::

::: esercizio Ice in hot water [medio]
In an ideal vacuum flask we put 0.5 kg of water at {{Tc|0}} °C and 0.1 kg of ice at 0 °C. Does all the ice melt? What final temperature is reached?
>>> soluzione
On cooling to 0 °C, the water would give up about {{p7a|0}} kJ, more than the 33.4 kJ needed to melt the ice: it all melts. From the balance $0.5\,c\,({{Tc|0}} - T) = 0.1 L_f + 0.1\,c\,T$ we obtain $T \approx {{p7t|0}}$ °C.
:::

::: esercizio The cup that cools down [medio]
A cup with 250 g of water has a conductance of exchange with the air $hA = 0.5$ W/K. What is the characteristic time? In how long does the water go from 90 to 50 °C in a room at 30 °C?
>>> soluzione
$\tau = mc/(hA) = 0.25 \times 4180/0.5 \approx 2090$ s, about 35 minutes. The difference goes from 60 to 20 degrees, a factor of 3: $t = \tau\ln 3 \approx 2300$ s, about 38 minutes.
:::

::: esercizio The silvered suit [medio]
A suit of 2 m², with its surface at 35 °C and an emissivity of 0.05, is surrounded by walls at the temperature of the planet’s air. What net power does it receive by radiation?
>>> soluzione
$P = \varepsilon\sigma A(T_a^4 - T^4) \approx {{p9|0}}$ W.
:::

::: esercizio The aluminium of Dulong and Petit [medio]
With a molar mass of 27 g/mol, what specific heat does the Dulong-Petit law predict for aluminium? The measured value is about 900 J/(kg·K).
>>> soluzione
$3R/0.027 \approx {{p10|0}}$ J/(kg·K), about 3 per cent above the measured value.
:::

## Advanced level {#avanzato}

::: esercizio Einstein’s solid [avanzato]
A solid has an Einstein temperature of 500 K. What fraction of the Dulong-Petit value does its molar capacity reach at the planet’s temperature?
>>> soluzione
With $x = 500/{{T|0}}$, the fraction $x^2e^x/(e^x - 1)^2$ is about {{p11|0}} per cent.
:::

::: esercizio Silicon at 10 K [avanzato]
Silicon has a Debye temperature of about 645 K. Estimate with the cube law its molar capacity at 10 K.
>>> soluzione
$C_m \approx \tfrac{12\pi^4}{5}R\,(10/645)^3 \approx {{p12|1}}$ mJ/(mol·K), thousands of times less than $3R$.
:::

::: esercizio The steam of the well [avanzato]
The water of a well at 240 °C rises and comes to the pressure of the surface, where it boils at about {{tb|0}} °C. With $c \approx 4700$ J/(kg·K) and $L \approx 1890$ kJ/kg, what fraction vaporises?
>>> soluzione
$f = c\,(240 - {{tb|0}})/L \approx {{p13|1}}$ per cent.
:::

::: esercizio The emergency reserve [avanzato]
The colony has an emergency tank of 50 m³ of water at 30 °C, into which it can discharge the heat of the modules if the heat pumps stop. With a load of 30 kW, by how many degrees does the tank warm up in one hour?
>>> soluzione
$\Delta T = Pt/(mc) = 30{,}000 \times 3600/(50{,}000 \times 4180) \approx 0.52$ degrees an hour: in a day, about twelve degrees.
:::

::: esercizio Three of Wien’s maxima [avanzato]
Work out the wavelength of the maximum of emission of the lava at 1450 K, of the planet’s rocks and of human skin at 307 K. Which of the three maxima falls closest to the visible?
>>> soluzione
Lava $\approx {{p15a|1}}$ µm, rocks $\approx {{p15b|1}}$ µm, skin $\approx 9.4$ µm. The maximum of the lava is the closest to the visible, which ends at around 0.75 µm.
:::

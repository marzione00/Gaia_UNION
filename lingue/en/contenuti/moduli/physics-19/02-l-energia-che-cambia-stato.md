---
id: m02
titolo: Energy that changes state
sottotitolo: Field chapter at the weather station near the geysers, on changes of phase and latent heat, on the heating curve of water at twenty bar, on the steam that explodes from the mouths of the geysers and on the enormous thermal inertia of a dense atmosphere, which leaves the air almost unchanged during an eclipse
tipo: capitolo
livello: applica
minuti: 55
luogo: sito:stazione
concetti: latent heat and phase changes; heating curves; thermal inertia; specific heat and heat capacity; calorimetry and energy balance
fonti: Book of the galaxy, chapter “Heat and heat capacity”, paragraph “Heat capacity, specific heat and changes of phase”
c-tb: round((1/(1/373.15-8.314/40660*ln(pPa/101325))-273.15)/10)*10
c-qi: 2100*10/1000
c-qw: 4300*round((1/(1/373.15-8.314/40660*ln(pPa/101325))-273.15)/10)*10/1000
c-qt: (2100*10+334000+4300*round((1/(1/373.15-8.314/40660*ln(pPa/101325))-273.15)/10)*10+1890000+2000*10)/1e6
c-fv: 1890000/(2100*10+334000+4300*round((1/(1/373.15-8.314/40660*ln(pPa/101325))-273.15)/10)*10+1890000+2000*10)*100
c-fl: 4800*(260-round((1/(1/373.15-8.314/40660*ln(pPa/101325))-273.15)/10)*10)/1890000*100
c-fe: 4250*(125-100)/2257000*100
c-Cat: pPa/g*1040/1e8
c-Cea: 101325/9.81*1005/1e7
c-rat: (pPa/g*1040)/(101325/9.81*1005)
c-hw: pPa/g*1040/4.18e6
c-dTe: 750*3600/(pPa/g*1040)*1000
c-dTt: 750*3600/(101325/9.81*1005)
c-qj: 0.3*4000*(Tc-30)/1000
c-mi: 0.3*4000*(Tc-30)/(2100*10+334000+4180*30)*1000
c-nc: round(0.3*4000*(Tc-30)/(2100*10+334000+4180*30)*1000/20)
---
## The whistle of the geysers {#geyser}

The Statio tempestatum Pamar is a round module on a ridge of basalt, a few hundred metres from the field of geysers that the settlers call the Boiler. Itzel Ramírez works there almost every day: she measures the temperature of the water of the springs, the flow rate of the geysers and the composition of the steam. Lukas Steiner goes with her for the first time, and witnesses an eruption. First there is a gurgling, then a jet of water and steam rises for tens of metres with a continuous whistle, and after a few minutes everything calms down.

Lukas asks where so much energy comes from. Itzel answers that it comes from the hot rock, and that the geyser is a machine that suddenly transforms into steam the water that has been slowly heated deep down. To understand it we need to study changes of phase.

## The heat that does not warm {#latente}

When a substance changes state, passing from solid to liquid or from liquid to vapour, it absorbs heat without changing temperature. An ice cube melting in a glass stays at zero degrees until it has melted completely, even though it receives heat from the water around it. The energy received serves to break the bonds that hold the molecules in order in the crystal, and is given back when the liquid freezes again.

The heat needed to change state is proportional to the mass:

$$Q = m\,L,$$

where $L$ is the [latent heat](unit:physics-19#s-6-4) of the transformation. To melt ice about 334 kJ per kilogram are needed. To make water evaporate at the Earth’s atmospheric pressure, at 100 °C, about 2257 are needed: almost seven times more, because in the vapour the molecules separate completely and move far apart.

The latent heat of vaporisation depends on the temperature at which boiling takes place, and so on the pressure. At {{pBar|1}} bar water boils at about {{tb|0}} °C, and its latent heat drops to about 1890 kJ/kg. As the pressure rises still further, the latent heat goes on decreasing, until it vanishes at the critical point of water, at 374 °C and 221 bar, where liquid and vapour become the same thing.

## The heating curve at twenty bar {#curva}

Lukas imagines an experiment: taking a kilogram of ice from the kitchen freezer, at −10 °C, and heating it at constant power in a closed vessel at the colony’s pressure, until it has all been transformed into steam at 220 °C. The curve of the temperature as a function of the heat supplied has five stretches.

The first slopes: the ice warms up from −10 to 0 °C, with a specific heat of about 2100 J/(kg·K), and absorbs about {{qi|0}} kJ. The second is horizontal: the ice melts at 0 °C and absorbs 334 kJ. The third slopes again and is very long: the water warms up from 0 to about {{tb|0}} °C, absorbing about {{qw|0}} kJ. The fourth is horizontal: the water boils and absorbs about 1890 kJ. The last stretch, the steam warming up by a few degrees, is short.

In all about {{qt|2}} MJ are needed, and vaporisation alone requires {{fv|0}} per cent of them. On the curve the horizontal stretches mark the changes of phase; their length measures the latent heat. Lukas observes that at twenty bar the stretch of the liquid water is much longer than on Earth, because the water stays liquid up to a much higher temperature, and the boiling stretch a little shorter.

## How a geyser works {#caldaia}

Beneath the Boiler water goes down through fractures in the rock to a depth of a few hundred metres, where the rock is very hot. Down there the water holds up the weight of the column above it, and its pressure is much higher than that at the surface: it can heat up well beyond {{tb|0}} degrees without boiling. Itzel has measured, in a test well, water at about 260 °C.

When a little water turns into steam and pushes out part of the column, the pressure on the deep water falls all at once. The water finds itself superheated, that is hotter than its boiling temperature at the new pressure, and part of it vaporises instantly. The heat needed comes from the water itself, which cools down to its boiling temperature: a calorimetry balance with a change of phase.

If the water at 260 °C arrives at the surface, where it boils at about {{tb|0}} °C, the fraction that vaporises is

$$f = \frac{c\,(T - T_b)}{L} \approx \frac{4800 \times (260 - {{tb|0}})}{1{,}890{,}000} \approx {{fl|0}}\ \%.$$

The steam occupies a much greater volume than the liquid, and pushes all the rest out with violence. On Earth a typical geyser works with deep water that is a few tens of degrees above a hundred; for water at 125 °C arriving at the surface at 100, the fraction is just {{fe|1}} per cent. The planet’s geysers, being hotter, release larger fractions of steam.

## Arjun’s ice cubes {#cubetti}

Latent heat makes ice a precious coolant, and Arjun Pillai knows it well. In a colony where the water from the tank comes out at {{Tc|0}} degrees, a cool drink is a luxury that costs energy, and Arjun calculates carefully how many ice cubes are needed.

To cool a glass of juice, 300 grams with a specific heat of about 4000 J/(kg·K), from {{Tc|0}} to 30 °C, about {{qj|1}} kJ have to be taken from it. Every kilogram of ice taken from the freezer at −10 °C absorbs heat in three stages: about 21 kJ to warm up to zero, 334 kJ to melt and about 125 kJ for the meltwater to rise to 30 °C, in all about 480 kJ. So about {{mi|0}} grams of ice are enough, {{nc|0}} cubes of twenty grams. More than two thirds of the work is done by melting.

The same juice cooled with cold water at 5 °C, without a change of phase, would require a much greater mass of water, and the glass would overflow. Ice cools well because it hides, in its melting, a large quantity of energy. The other side of the coin can be read on Wanjiru Kamau’s meters: to produce that ice the kitchen freezer has to take the same energy from the water, and give it up to the hot air outside, and it is the machine that consumes most in the whole kitchen.

## The inertia of a dense atmosphere {#inerzia}

Back in the station, Itzel shows Lukas the curve of the temperature of the air during the last eclipse, when one of the two moons covered the star for forty minutes. The curve is almost flat. Lukas was expecting a fall of a few degrees, as on a cloudy day on Earth.

The explanation is the [thermal inertia](unit:physics-19#s-6-4) of the atmosphere, that is its heat capacity. On every square metre of ground there rests a column of air whose mass is the ratio between the pressure and gravity. The heat capacity of that column is

$$C = \frac{p}{g}\,c_P \approx {{Cat|2}} \times 10^{8}\ \text{J/(m}^2\text{K)},$$

about {{rat|0}} times that of the column of air on Earth, which is about {{Cea|2}} × 10⁷ J/(m²·K). It is the same heat capacity as that of a layer of water about {{hw|0}} metres deep.

If during the eclipse the column loses, for one hour, the 750 or so watts per square metre that it receives on average from the star, its average temperature falls by just {{dTe|0}} thousandths of a degree. On Earth, with the same loss, the column of air would cool by about {{dTt|2}} degrees, and the layer close to the ground by much more. On this planet the air is an enormous reservoir of heat, and nights and eclipses change its temperature very little. The only thing that really cools down during the eclipse is the surface of the exposed rocks, as another module shows.

## Summary {#riassunto}

During a change of phase a substance absorbs or gives up heat without changing temperature; the heat is $Q = mL$, with $L$ the latent heat. Melting ice requires 334 kJ/kg, vaporising water about 2257 kJ/kg at 100 °C and less at higher temperatures, down to zero at the critical point. On the heating curve the horizontal stretches mark the changes of phase; at twenty bar water stays liquid up to about {{tb|0}} °C. In geysers the water superheated deep down vaporises in part when the pressure falls, and the calorimetry balance says how much of it. A dense atmosphere has an enormous heat capacity, and eclipses and nights hardly change its temperature.

## Check questions {#controllo}

::: esercizio The ice in the glass [base]
How much heat is needed to melt 50 grams of ice at 0 °C?
>>> soluzione
$Q = mL = 0.050 \times 334{,}000 \approx 16.7$ kJ.
:::

::: esercizio The steam that scalds [medio]
Why is a burn from steam at 100 °C more serious than one from water at 100 °C?
>>> soluzione
The steam that condenses on the skin gives it its latent heat, about 2257 kJ/kg, on top of the heat of the cooling; water at the same temperature gives up only the latter.
:::

::: esercizio The fraction of steam [medio]
In a geyser on Earth the deep water is at 130 °C and at the surface it boils at 100 °C. With $c = 4250$ J/(kg·K) and $L = 2257$ kJ/kg, what fraction vaporises?
>>> soluzione
$f = 4250 \times 30/2{,}257{,}000 \approx 0.056$, a little less than 6 per cent.
:::

::: esercizio The equivalent water [avanzato]
Show that a layer of water 2.5 metres deep has roughly the same heat capacity per square metre as the column of air on Earth.
>>> soluzione
$2.5 \times 1000 \times 4180 \approx 1.05 \times 10^7$ J/(m²·K), close to $p\,c_P/g \approx {{Cea|2}} \times 10^7$ J/(m²·K).
:::

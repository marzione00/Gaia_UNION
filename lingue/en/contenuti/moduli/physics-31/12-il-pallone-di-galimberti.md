---
id: m12
titolo: Galimberti's balloon
sottotitolo: Data from the log kept at the camp of the first expedition, which on a clear morning launched a balloon with a field meter and recorded its readings as it rose to thirty kilometres, and an analysis that by adding up the field layer by layer obtains the voltage between the ground and the upper atmosphere, and from the fall of the field with altitude obtains how the conductivity of the air grows
tipo: dati
livello: applica
minuti: 35
luogo: sito:spedizione
concetti: global electric circuit; capacitance and capacitors; Gauss's law
fonti: Book of the galaxy, chapter “Gauss’s law: shells, planets and capacitors”, paragraph “The global capacitor: Earth and ionosphere”; the data of the log and the name of the person who kept it are invented
---
## The log of the balloon {#registro}

At the camp of the first expedition, among the abandoned modules on the grassy plain, the team from {{colonia}} has recovered the log of Renata Galimberti, the expedition’s atmospheric physicist. On a clear morning, far from thunderstorms, Galimberti had launched a balloon carrying a small electric field meter and a radio transmitter, and had recorded its readings up to an altitude of thirty kilometres, where the balloon had burst. Lucía Ibarra hands the data to Viola Sartirana with two questions: what is the voltage between the ground and the upper atmosphere, and why does the field fall with height?

## The data {#dati}

| Altitude (km) | Field (V/m) |
|---|---|
| 0 | 120 |
| 1 | 78 |
| 2 | 52 |
| 3 | 35 |
| 5 | 17 |
| 7 | 8.5 |
| 10 | 3.2 |
| 15 | 0.9 |
| 20 | 0.30 |
| 30 | 0.05 |

The field points downwards at all altitudes. Galimberti estimated the uncertainty of the readings at about five per cent.

## The voltage {#tensione}

The potential difference between two points is the sum of the field along the path, layer after layer: in each thin layer of thickness $\Delta z$ the potential changes by $E\,\Delta z$. Viola adds up with the trapezium method, interval by interval. Between the ground and one kilometre the mean field is 99 volts per metre, and the potential rises by 99,000 volts; between one and two kilometres it rises by 65,000; between two and three by 43,500; between three and five by 52,000; and so on, with smaller and smaller contributions. The sum up to thirty kilometres gives about 318,000 volts. Above thirty kilometres the field is so weak that it adds less than one per cent.

The trapezium method overestimates the sum a little, because the field falls along a convex curve and the chords of the trapezia lie above the curve. Viola estimates the correction with a simpler model: in the first kilometres the field halves about every 1.8 kilometres, like an exponential with a characteristic length $H$ of about 2.6 kilometres, and the sum of an exponential is $E_0 H$, that is $120 \times 2600 \approx 310{,}000$ volts. The voltage between the ground and the upper atmosphere is therefore about three hundred thousand volts, a little more than Earth’s 250,000.

## Why the field falls {#cala}

Lucía asks Viola to explain the shape of the curve. In clear air a vertical current comes down from the upper atmosphere to the ground, carried by ions. In steady conditions charge accumulates nowhere between the ground and the ionosphere, and the same current per square metre must cross every layer of air. By Ohm’s law in its local form, $J = \sigma E$, where $\sigma$ is the conductivity of the air: if $J$ is the same at all altitudes, the field is inversely proportional to the conductivity.

At the ground the Elva station measures a conductivity of about $1.5 \times 10^{-14}$ siemens per metre, and with 120 volts per metre the current is about 1.8 picoamperes per square metre. Viola divides the same current by the field at each altitude:

| Altitude (km) | 0 | 5 | 10 | 20 | 30 |
|---|---|---|---|---|---|
| Conductivity (10⁻¹⁴ S/m) | 1.5 | 11 | 56 | 600 | 3600 |

The conductivity grows more than two thousand times between the ground and thirty kilometres. The reason lies in the production of ions: near the ground ions are few and, in the dense air, move with difficulty; higher up, cosmic rays produce more ions and the rarefied air lets them move more freely.

## The charge in the air {#carica}

Viola notes one last consequence, which comes from Gauss’s law. If the field changes with altitude, there must be a charge between two altitudes: a flat box with one base at altitude $z$ and one at altitude $z + \Delta z$ has a flux $(E_{\text{basso}} - E_{\text{alto}})A$, downwards, and encloses the charge in the air between the two bases. Between the ground and one kilometre the field goes from 120 to 78 volts per metre, and the charge per square metre contained in that kilometre of air is $\varepsilon_0 \times 42 \approx 3.7 \times 10^{-10}$ coulombs, positive. The air near the ground contains a slight excess of positive ions, which balances a large part of the negative charge of the ground. Added up over the whole column up to thirty kilometres, the positive charge of the air is almost equal and opposite to that of the ground: the capacitor of the planet has its positive plate spread through the air, concentrated in the first few kilometres.

## A model with two numbers {#modello}

Viola tries to sum up all the data with a simple model. If the conductivity grows exponentially with altitude, doubling about every one thousand eight hundred metres, and the current stays the same at all altitudes, the field must fall exponentially with the same characteristic length, about 2.6 kilometres. Two numbers, the field at the ground and that length, are then enough to describe the whole column: the voltage is their product, about three hundred thousand volts, and the positive charge of the air is concentrated in the first two or three kilometres, where the field changes fastest. Galimberti’s data beyond ten kilometres depart a little from the model, because there the conductivity grows faster, but they contribute so little to the voltage that the approximation stays good to within a few percentage points.

## The days of thunderstorm {#temporale}

Galimberti’s log also contains a second launch, made on an afternoon with a thunderstorm a few tens of kilometres away. In the first kilometres the field was reversed and intense, thousands of volts per metre pointing upwards, under the negatively charged base of the clouds; higher up, once the edge of the cloud had been crossed, it went back to pointing downwards, weak as on clear days. Galimberti noted that the sum of the field along the climb gave the same voltage as on clear days, about three hundred thousand volts, only after passing the clouds: the ionosphere, a good conductor, is at the same potential over the whole planet, and each thunderstorm changes only the lower part, around itself.

## Summary {#riassunto}

Galimberti’s balloon records a fair-weather field that falls from 120 V/m at the ground to 0.05 V/m at 30 km. Adding up $E\,\Delta z$ layer by layer we obtain a voltage of about 318 kV, which the trapezium method overestimates a little; an exponential model with a characteristic length of about 2.6 km gives about 310 kV. The fair-weather current is the same at all altitudes, and by the law $J = \sigma E$ the field is inversely proportional to the conductivity, which grows more than two thousand times on the way up to 30 km. By Gauss’s law, the fall of the field reveals a positive charge spread through the air, concentrated in the first few kilometres, almost equal and opposite to that of the ground.

## Check questions {#controllo}

::: esercizio The first kilometre [base]
How much does the first kilometre weigh in the total voltage of about 310 kV?
>>> soluzione
About 99 kV out of 310, almost a third.
:::

::: esercizio The conductivity at 15 km [medio]
With the current of 1.8 pA/m² and the field of 0.9 V/m at 15 km, what is the conductivity at that altitude?
>>> soluzione
$\sigma = J/E = 1.8 \times 10^{-12}/0.9 = 2.0 \times 10^{-12}$ S/m, about 130 times that at the ground.
:::

::: esercizio The charge between 3 and 5 km [avanzato]
How much charge per square metre does the air between 3 and 5 km of altitude contain, and to how many excess positive ions per cubic centimetre does it correspond, if each carries the elementary charge $1.6 \times 10^{-19}$ C?
>>> soluzione
$\Delta q/A = \varepsilon_0(35 - 17) \approx 1.6 \times 10^{-10}$ C/m², spread over 2000 m of height: $8 \times 10^{-14}$ C/m³, that is about $5 \times 10^{5}$ excess ions per cubic metre, half an ion per cubic centimetre.
:::

::: esercizio The voltage up to 10 km [medio]
How much of the total voltage builds up in the first ten kilometres, adding up the contributions of the trapezia?
>>> soluzione
$99 + 65 + 43.5 + 52 + 25.5 + 17.6 \approx 303$ kV out of about 318, 95 per cent.
:::

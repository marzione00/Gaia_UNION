---
id: m06
titolo: The air of the mine
sottotitolo: Estimate in the pressurised tunnel of a mine, where the life-support engineer counts the moles of air, the oxygen consumed by the miners, the carbon dioxide that accumulates and the gas that escapes from the joints, and discovers which of the limits arrives first
tipo: stima
livello: applica
minuti: 35
luogo: sito:miniera
concetti: ideal gas equation; mole and Avogadro's number; partial pressures; gas laws
fonti: Book of the galaxy, chapter “Ideal gases”, paragraph “Kinetic theory of gases”
c-n: round(100000*1800/(8.314*288)/1000)*1000
c-no2: round(0.21*100000*1800/(8.314*288)/100)*100
c-ma: 100000*1800/(8.314*288)*0.029/1000
c-d18: round(3/21*0.21*100000*1800/(8.314*288)/100)*100
c-g18: 3/21*0.21*100000*1800/(8.314*288)/400
c-c5: round(0.005*100000*1800/(8.314*288)/10)*10
c-gc: 0.005*100000*1800/(8.314*288)/340
c-lk: round(0.2/100*100000*1800/(8.314*288)/10)*10
c-hpa: pPa/100
c-lkg: 0.2/100*100000*1800/(8.314*288)*0.029
c-F: (100000-pPa)*2/1000
c-Ft: (100000-pPa)*2/g/1000
c-F7: (70000-pPa)*2/1000
---
## The sealed tunnel {#galleria}

The Fodina Neten works a vein of metal ores beneath the coast, a few kilometres from {{colonia}}. The stretch in which the miners work is a lined, sealed tunnel, two hundred metres long, with a cross-section of about three metres by three; at its two ends, airlocks separate it from the rest of the mine, which stays at the pressure of the planet’s air. In the tunnel the miners work without suits, in the air of the modules.

Defne Kaya has to prepare the safety plan for a shift of ten miners, and she does it as she always does: by counting moles. The method is an estimate, with rounded numbers and declared hypotheses, and its purpose is to understand which limit arrives first.

## How much air there is {#aria}

The volume of the tunnel is about $200 \times 3 \times 3 = 1800$ cubic metres. The air is at 100 kPa, and in the rock the temperature stays around 15 °C, that is 288 K. With the ideal gas equation,

$$n = \frac{pV}{RT} = \frac{100{,}000 \times 1800}{8.314 \times 288} \approx {{n|0}}\ \text{moles}.$$

These are about {{ma|1}} tonnes of air. Of these moles, about 21 per cent are oxygen: about {{no2|0}} moles, with a partial pressure of 21 kPa.

## The oxygen {#ossigeno}

A person at rest consumes a little less than a kilogram of oxygen every day, about 26 moles; someone doing heavy physical work consumes more. For the miners the colony uses a cautious figure of 40 moles a day each, and for ten miners this makes 400 moles a day.

How much oxygen can be consumed before the air becomes dangerous? The colony’s regulations set a minimum of 18 kPa for the partial pressure of oxygen, against the initial 21. Three twenty-firsts of the oxygen present can be consumed, about {{d18|0}} moles. At the rate of 400 moles a day, the limit is reached in about {{g18|1}} days.

Five and a half days seem a comfortable margin, but Defne knows that the main problem is another.

## The carbon dioxide {#co2}

Every molecule of oxygen consumed by the human body produces a little less than one molecule of carbon dioxide: the ratio, which physiologists call the respiratory quotient, is about 0.85 for a mixed diet. Ten miners therefore produce about 340 moles of carbon dioxide a day.

In the air of the modules carbon dioxide has to be kept very low. The regulations set a limit of 0.5 kPa of partial pressure, half a per cent of the total pressure; above that value, with prolonged exposure, headaches and difficulty in concentrating may appear. Half a per cent of the tunnel is about {{c5|0}} moles. At the rate of 340 moles a day, the limit is reached in about {{gc|1}} days.

Carbon dioxide arrives at its limit five times sooner than oxygen. It is the reason why every closed environment of the colony has a scrubber that absorbs carbon dioxide, and why Defne checks the scrubbers before the oxygen cylinders. The estimate shows a general principle of life-support systems: in a closed volume, what suffocates first is the accumulation of the gas breathed out, long before the lack of the gas breathed in.

## The leaks {#perdite}

The tunnel loses air from the joints of its lining. Defne measures the fall in pressure over one day, with the scrubbers running and the miners outside: 0.2 kPa a day, at constant temperature. The number of moles is proportional to the pressure, and a fall of two tenths of a kilopascal in a hundred corresponds to two thousandths of the moles present, about {{lk|0}} moles a day, about {{lkg|1}} kilograms of air.

The loss has to be replaced with air from the cylinders, and the estimate says how much of it is needed in a year; it also says whether the leak is normal or whether a joint is giving way. Defne records it every week: a sudden increase is the first sign of a fault.

## The door of the airlock {#porta}

The last estimate concerns the door of the airlock, with an area of about two square metres. When the airlock is empty, the door has the air of the tunnel on one side and the planet’s air on the other, at {{hpa|0}} hectopascals. The difference in pressure is about 96 kPa, and the force on the door is

$$F = \Delta p\,A \approx {{F|0}}\ \text{kN},$$

equal to the weight, on this planet, of about {{Ft|0}} tonnes. No miner could open that door, and this is why the doors of airlocks open towards the side at the higher pressure: the difference in pressure keeps them closed, and they can be opened only after the pressures have been equalised.

## And if the pressure were lower? {#ridotta}

A colleague suggests keeping the tunnel at 70 kPa, with an oxygen fraction of 30 per cent: the partial pressure of the oxygen would still be 21 kPa, and the miners’ bodies would hardly notice the difference. Defne does the calculations again, and the result surprises her.

The safety limits are expressed as partial pressures, and the partial pressure of a gas in a fixed volume depends only on the number of moles of that gas and on the temperature. To make the oxygen drop from 21 to 18 kPa the same number of moles has to be consumed as before; to take the carbon dioxide to 0.5 kPa the same number of moles has to be produced. How long the air lasts, for the same volume, stays identical.

Other things change. The force on the door of the airlock drops to about {{F7|0}} kN, and the leaks from the joints, which grow with the difference in pressure, decrease. In exchange, air richer in oxygen makes materials burn more quickly, and the risk of fire grows. The choice of the pressure of a closed environment is a compromise between these requirements, and the colony has settled it by keeping the modules close to the Earth’s pressure.

## Summary {#riassunto}

An estimate with the ideal gas equation says how many moles of air a closed environment contains, and makes it possible to compare the consumption and the production of gases with the safety limits. In the mine tunnel, for ten miners, the oxygen would last a few days, while the carbon dioxide reaches its limit in about one day: the scrubbers are indispensable. The leaks are measured from the fall in pressure, which is proportional to the moles lost. The difference in pressure on the door of an airlock produces enormous forces, and the doors open towards the side at the higher pressure.

## Check questions {#controllo}

::: esercizio Twenty miners [base]
If twenty miners work in the tunnel instead of ten, in how long does the carbon dioxide reach its limit, without scrubbers?
>>> soluzione
In half the time, about half a day: the volume stays the same and the production doubles.
:::

::: esercizio The warmer tunnel [medio]
If the temperature of the tunnel were 25 °C instead of 15 °C, at the same pressure, would there be more moles of air or fewer? By how much?
>>> soluzione
Fewer, because $n \propto 1/T$: the ratio is $288/298 \approx 0.97$, about 3 per cent less.
:::

::: esercizio The door that opens outwards [medio]
Why would a door that opens outwards be dangerous in an airlock?
>>> soluzione
With the air of the tunnel inside and an almost complete vacuum outside, the difference in pressure would push the door open; a failure of the lock would fling it wide with violence. A door that opens inwards is instead pressed against its seal.
:::

::: esercizio The tunnel at 70 kPa [avanzato]
In the tunnel at 70 kPa with 30 per cent oxygen, how many moles of oxygen are there at the beginning? Compare them with those of the tunnel at 100 kPa.
>>> soluzione
The total moles are $70{,}000 \times 1800/(8.314 \times 288) \approx 52{,}600$, and those of oxygen 30 per cent, about 15,800: the same as in the tunnel at 100 kPa, because the partial pressure of the oxygen is the same.
:::

---
id: m12
titolo: The temperature that counts in a day
sottotitolo: An estimate made among the rock chimneys of {{pianeta}}: the temperature range between midday and night, the average of the temperatures compared with the average of the rates, and the reason why a reaction in the open takes place almost entirely in a few hours
tipo: stima
livello: applica
minuti: 40
luogo: raro:camini
concetti: Arrhenius equation; comparison between two temperatures; activation energy; distribution of molecular energies; orders of magnitude
fonti: P. Atkins, J. de Paula, Physical Chemistry, 11th edition, Oxford University Press, 2018, chapter 17D; B. J. Finlayson-Pitts, J. N. Pitts, Chemistry of the Upper and Lower Atmosphere, Academic Press, 2000, chapter 5; K. J. Laidler, Chemical Kinetics, 3rd edition, Harper and Row, 1987, chapter 4; Book of the galaxy, chapter “Temperature and activation”, section “Comparing two temperatures”
c-giorno: dayH
---
## The chimneys {#camini}

In a hollow south of the colony stand about ten pinnacles of soft rock, up to fifteen metres or so high, each protected at the top by a cap of harder rock. They are called fairy chimneys, and here they are useful to Olof Lindén for another reason: the survey team has left four recording thermometers there, one at the base, one halfway up, one at the top and one in the shade of the largest pinnacle.

Olof takes Ingvild Rasch’s class there with the table of one complete day, that is, of {{giorno|0}} hours.

## The data {#dati}

| Hour of the local day | Temperature at the ground (°C) |
|---|---|
| dawn | −38 |
| mid-morning | −14 |
| midday | +6 |
| mid-afternoon | −6 |
| dusk | −31 |
| night | −52 |

The arithmetic mean is minus twenty-two degrees, close to the annual mean of the area. The range, however, is fifty-eight degrees in one day, because the air is thin and holds back little heat.

## First step: the rate hour by hour {#ora}

The class calculates, for a reaction with an activation energy of 70 kilojoules per mole, the relative constant for each hour, taking midday as the reference.

| Temperature (°C) | $T$ (K) | Relative $k$ |
|---|---|---|
| +6 | 279 | 1.00 |
| −6 | 267 | 0.26 |
| −14 | 259 | 0.098 |
| −31 | 242 | 0.010 |
| −38 | 235 | 0.0035 |
| −52 | 221 | 0.00037 |

The numbers surprise the class. Between midday and night the rate changes by a factor of two thousand seven hundred, and the cold hours contribute almost nothing to the overall transformation.

## Second step: the average that counts {#media}

The interesting question follows: which temperature describes the day, from the point of view of a reaction?

It differs a great deal from the arithmetic mean. Taking the average of the relative constants in the table one obtains 0.23, and the temperature that would give that constant is minus seven degrees, that is, fifteen degrees above the arithmetic mean of the temperatures. The reaction, in other words, behaves as if the day were much warmer than the mean suggests.

The reason is the exponential: the average of an exponential is dominated by the largest values, and a few warm hours weigh more than many cold ones. The students recognise the same effect seen in the tails of the Boltzmann distribution, applied here to hours instead of molecules.

## Third step: how much transformation in each band {#fascia}

The class divides the day into three bands and calculates what share of the daily transformation takes place in each.

| Band | Hours | Share of the transformation |
|---|---|---|
| around midday | 3.5 | 79 per cent |
| morning and afternoon | 6 | 19 per cent |
| night | 9.5 | 2 per cent |

Three and a half hours out of nineteen bring four fifths of the reaction. Olof points out the practical consequence for exposed materials: the degradation of a coating, a sealant or a film is measured in hours of sunlight instead of in days, and it is the reason why the specimens on the rack have a temperature recorder beside them as well as a date.

## Fourth step: what the activation energy would change {#cambia}

The last sum shows how much the result depends on the barrier.

| $E_a$ (kJ mol⁻¹) | Ratio between midday and night | Effective temperature (°C) |
|---|---|---|
| 30 | 30 | −14 |
| 70 | 2700 | −7 |
| 120 | $7.8 \times 10^5$ | −3 |

The higher the barrier, the more the reaction is concentrated in the warm hours and the closer the effective temperature comes to the maximum of the day. For a reaction with a small barrier, on the other hand, the arithmetic mean is a good approximation.

The class draws from it a rule that holds on Earth too: when calculating the average rate of a process in surroundings whose temperature varies, one should average the constant and leave the temperature alone.

## A check with the specimens {#provini}

The estimate can be verified, and Saoirse Bannon has supplied the data. On the rack of exposed specimens, two identical samples of a sealant were put in different positions: one in full sun, one in the shade of the largest pinnacle, where the midday temperature stays twenty degrees lower.

After three hundred terrestrial days, the specimen in the sun has lost 34 per cent of its elasticity, the one in the shade 9. The ratio between the rates of degradation is therefore about 3.8.

The class checks with the sum. With an activation energy of 70 kilojoules per mole and the table of the hours, the specimen in the shade has an effective temperature of about minus twenty degrees against the minus seven of the specimen in the sun: the ratio predicted between the rates is $\exp[(70{,}000/8.314)(1/253 - 1/266)] = e^{1.62} = 5.1$.

The sum predicts 5.1 and the measurement gives 3.8: the agreement is reasonable for an estimate built on average temperatures for each band, and the difference is explained by the fact that the degradation depends on light as well as on temperature. Olof points out that agreement within thirty per cent, on a phenomenon that covers a factor of five, is a good result.

## Questions {#esercizi}

::: esercizio The relative constant [medio]
With $E_a = 70$ kilojoules per mole, what is the constant at minus twenty degrees with respect to that of midday, 279 kelvins?
>>> soluzione
$\exp[(70{,}000/8.314)(1/279 - 1/253)] = e^{-3.10} = 0.045$: four and a half per cent.
:::

::: esercizio The wrong average [medio]
Why does calculating the constant at the mean temperature of the day give a result that is too small?
>>> soluzione
Because the constant depends exponentially on the temperature, and the average of an exponential is greater than the exponential of the average.
:::

::: esercizio The band that counts [medio]
If the reaction had an activation energy of 30 instead of 70 kilojoules per mole, would the share of transformation in the central hours be greater or smaller than 79 per cent?
>>> soluzione
Smaller: with a lower barrier the ratio between the rates by day and by night is reduced, and the cold hours contribute more.
:::

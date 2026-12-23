---
id: m20
titolo: Problems on meteorites and comets
sottotitolo: Fourteen exercises of calculation and reasoning
tipo: problemi
livello: applica
minuti: 60
luogo: sito:relitto
concetti: classification of meteorites; carbonaceous chondrites; radiometric dating; deuterium-to-hydrogen ratio; origin of water; micrometeorites; supply of organic matter; amino acids in meteorites; contamination of samples; accretion
fonti: G. Faure, T. M. Mensing, Isotopes: Principles and Applications, 3rd edition, Wiley, 2005, chapters 10 and 16; A. N. Krot et al., Classification of Meteorites, in Treatise on Geochemistry, 2nd edition, Elsevier, 2014, volume 1, chapter 1.1; D. P. Glavin et al., The Origin and Evolution of Organic Matter in Carbonaceous Chondrites, in Primitive Meteorites and Asteroids, Elsevier, 2018, chapter 3; P. A. Bland et al., The Flux of Meteorites to the Earth over the Last 50 000 Years, Monthly Notices of the Royal Astronomical Society 283 (1996) 551-565; C. M. O. Alexander et al., The Provenances of Asteroids and Their Contributions to the Volatile Inventories of the Terrestrial Planets, Science 337 (2012) 721-723; C. F. Chyba, C. Sagan, Endogenous Production, Exogenous Delivery and Impact-Shock Synthesis of Organic Molecules, Nature 355 (1992) 125-132; Book of the galaxy, chapter “Meteorites, comets and asteroid samples”, section “Exercises”
c-gr: g/9.81
c-co2p: 100*co2
c-fluxp: 100*flux
---

## The data that recur {#dati}

| Quantity | Value |
|---|---|
| radius of {{pianeta}} | {{R|0}} km |
| gravity | {{g|2}} m/s², that is, {{gr|3}} times the terrestrial one |
| escape velocity | {{vesc|1}} km/s |
| atmospheric pressure | {{pBar|2}} bar |
| carbon dioxide | {{co2p|1}}% |
| mean temperature | {{Tc|1}} °C |
| year | {{year|0}} terrestrial days |

Constants for use: gas constant 8.314 J/(mol·K); Avogadro number $6.022\times10^{23}$; half-life of uranium-238 equal to 4.468 billion years; of aluminium-26 equal to 0.717 million years.

## How a solution is presented {#presentazione}

The register of the falls asks for the starting datum with its units, the relation used, the result with three significant figures, and an order-of-magnitude check for large numbers.

## Problems {#esercizi}

::: esercizio The surface of the planet [base]
Calculate the surface area of {{pianeta}}.
>>> soluzione
$S = 4\pi R^2 = 4\pi \times (5.352\times10^{3})^2 = 3.60\times10^{8}$ square kilometres.
:::

::: esercizio The flux of falls [medio]
With $2.2\times10^{-4}$ falls per km² a year, how many take place on the planet in one day?
>>> soluzione
$2.2\times10^{-4} \times 3.60\times10^{8} = 7.9\times10^{4}$ a year, that is, $7.9\times10^{4}/365 = 217$ a day.
:::

::: esercizio Dating [avanzato]
A sample has a ratio of lead-206 to uranium-238 of 0.620. What is its age?
>>> soluzione
$t = (1/\lambda)\ln(1+D/N)$ with $\lambda = \ln 2/4.468\times10^{9} = 1.551\times10^{-10}$ per year. So $t = \ln(1.620)/1.551\times10^{-10} = 0.4824/1.551\times10^{-10} = 3.11\times10^{9}$ years.
:::

::: esercizio Extinct aluminium [avanzato]
After how many half-lives does aluminium-26 fall to a thousandth?
>>> soluzione
$0.5^n = 10^{-3}$ gives $n = 3/\log_{10} 2 = 9.97$, that is, ten half-lives, equal to 7.17 million years.
:::

::: esercizio The weight of a meteorite [base]
A meteorite of 48 kg: how much does it weigh on this planet?
>>> soluzione
$P = mg = 48 \times {{g|2}} = 395$ newtons, equivalent to 40.3 terrestrial kilograms.
:::

::: esercizio The amino acids of a sample [medio]
A chondrite of 1.8 kg contains amino acids at 26 ppm. How many milligrams is that?
>>> soluzione
$1800 \times 26\times10^{-6} = 0.047$ grams, that is, 47 milligrams.
:::

::: esercizio Tolerable contamination [avanzato]
In the same sample, what contamination would change the content measured by five per cent?
>>> soluzione
Five per cent of 47 milligrams is 2.3 milligrams. Contamination of that order corresponds to visible biological material, so the tolerance limit for routine analyses is much stricter.
:::

::: esercizio The isotopic mixture [avanzato]
A planet has a D/H of $1.80\times10^{-4}$. With sources at 1.41 and 3.85, what fraction comes from the second?
>>> soluzione
From $1.80 = 3.85x + 1.41(1-x)$ it follows that $0.39 = 2.44x$, so $x = 0.16$, that is, sixteen per cent.
:::

::: esercizio The mass of a chondrule [avanzato]
A spherical chondrule 0.38 mm in diameter, with a density of 3,300 kg/m³: how much does it weigh?
>>> soluzione
$V = \frac{4}{3}\pi (1.9\times10^{-4})^3 = 2.87\times10^{-11}$ m³, so $m = 2.87\times10^{-11} \times 3300 = 9.5\times10^{-8}$ kg, that is, 95 micrograms.
:::

::: esercizio The number of chondrules [medio]
How many chondrules does a meteorite of 712 kg contain if they make up 28% of it by volume, with a mean density of 3,000 kg/m³?
>>> soluzione
The volume is $712/3000 = 0.237$ m³, of which 28 per cent is $0.0664$ m³. Dividing by the volume of a chondrule, $2.87\times10^{-11}$ m³, one obtains $2.3\times10^{9}$ chondrules.
:::

::: esercizio The rate of weathering [medio]
A meteorite 8 cm in diameter, with weathering that penetrates at 2 μm a year: in how long is it completely weathered?
>>> soluzione
The front has to travel 4 centimetres, that is, $4\times10^{4}$ micrometres, so $4\times10^{4}/2 = 2.0\times10^{4}$ years are needed.
:::

::: esercizio The organic delivery [avanzato]
With 2,700 t/year of dust at 7.5% of organic carbon and 9% survival, how much organic carbon arrives every year?
>>> soluzione
$2.7\times10^{6} \times 0.075 \times 0.09 = 1.8\times10^{4}$ kilograms a year.
:::

::: esercizio Escape fractionation [avanzato]
A planet has lost 40% of its water with $f = 0.6$. By how much has the D/H ratio grown?
>>> soluzione
$R/R_0 = (M/M_0)^{f-1} = 0.60^{-0.4} = 1.23$, that is, by twenty-three per cent.
:::

::: esercizio Two classes, two readings [medio]
A fragment contains metallic iron and no hydrated mineral. Is it a carbonaceous chondrite rich in water?
>>> soluzione
No. Carbonaceous chondrites rich in water have lost their metallic iron and contain hydrated minerals. The presence of the former and the absence of the latter indicate an ordinary chondrite or a differentiated body.
:::

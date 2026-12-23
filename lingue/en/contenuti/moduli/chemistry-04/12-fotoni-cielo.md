---
id: m12
titolo: How many photons fall from the sky?
sottotitolo: A midday estimate on the top of an inselberg on {{pianeta}}, from the power of the star to moles of photons, and on to the sugar a leaf can produce
tipo: stima
livello: applica
minuti: 35
luogo: raro:inselberg
concetti: energy of a mole of photons; photons and Planck's energy; black-body radiation and Wien's law; orders of magnitude
fonti: J. M. Frantz, G. Ritchie, Exploring the limits of crop productivity: beyond the limits of tipburn in lettuce, Journal of the American Society for Horticultural Science 129 (2004) 331-338; K. J. McCree, Test of current definitions of photosynthetically active radiation against leaf photosynthesis data, Agricultural Meteorology 10 (1972) 443-453; Book of the galaxy, chapter “Atomic levels and spectra”, section “Light as a stream of photons”
c-ph1: S/3.31e-19
c-mol: S/2.111e-19/6.022e23*1e6
c-par: mol*0.21
---
## The question {#domanda}

The inselberg is an isolated granite hill that rises from the plain south of {{colonia}}, and from its top the star can be seen rising and setting without obstacles. Andoni Iturbe climbs it with a group of students for a question that seems impossible: how many photons fall every second on a square metre of rock? And how much sugar could a leaf make from them? The answer needs no special instruments, only a few known data, Planck’s relation and the courage to round off. It is an estimate: the aim is to get the right order of magnitude and to understand which assumptions it depends on.

## First step: the power {#potenza}

At the distance of {{pianeta}} from its star, above the atmosphere, every square metre perpendicular to the rays receives about {{S|0}} watts. It is the starting datum, obtained from the luminosity of the star and the distance; for the Earth the corresponding value is about 1361 watts.

## Second step: the energy of a photon {#energia-media}

To go from watts to photons one needs the energy of a typical photon. A first, rough choice is a yellow-orange photon, around 600 nanometres, which carries about $3.3\cdot10^{-19}$ joules. Dividing the power by this energy gives about {{ph1}} photons per second per square metre.

The estimate can be refined. The light of the star, similar to that of a black body at {{teff|0}} kelvins, contains many infrared photons of low energy, and the average energy of a black-body photon is about $2.70\,k_BT$, that is, about $2.11\cdot10^{-19}$ joules, the energy of a photon of about 940 nanometres. With this value the photons become about $4.1\cdot10^{21}$ a second. The first estimate was low by a factor of 1.6, an acceptable error for an order of magnitude; but the comparison teaches that the choice of the typical photon matters, and that in a broad spectrum the average photon is redder than the colour one sees.

## Third step: in moles {#moli}

Counting billions of billions of photons is inconvenient, and the mole comes in useful here too. Dividing by the Avogadro constant, four thousand billion billion photons a second become about {{mol|0}} micromoles per second per square metre. Plants need only part of them, those between 400 and 700 nanometres, which form photosynthetically active radiation. For a spectrum like that of the star they are about 21 per cent of the total, that is, about {{par|0}} micromoles per second per square metre, above the atmosphere and with the star at the zenith. The fraction of energy in the same range is larger, about 36 per cent, because those photons are more energetic than the average.

## Fourth step: at the ground {#suolo}

The dense atmosphere of {{pianeta}} scatters part of the light, especially blue, and sends some of it back into space; the rest reaches the ground partly directly, partly as light diffused by the sky. At midday with a clear sky the weather station measures around a thousand micromoles per second per square metre of photosynthetically active radiation. During the day the star rises and sets, and the average intensity over all the hours of light is about two thirds of the midday value. With about sixteen hours of light, a clear day brings to the ground about

$$1000\un{\mu mol\,m^{-2}\,s^{-1}} \times \frac{2}{3} \times 57{,}600\un{s} \simeq 38\un{mol\,m^{-2}}.$$

The value is more than double what the greenhouse lettuce needs, and explains why the lamps are needed only in the cloudy months.

## Fifth step: from photons to sugar {#zucchero}

The last step links physics to the chemistry of the leaf. In photosynthesis at least eight absorbed photons are needed to reduce one molecule of carbon dioxide and release one molecule of oxygen; in real leaves it takes at least ten or so. A lettuce that receives seventeen moles of photons a day per square metre and absorbs 85 per cent of them can fix at most about

$$\frac{17 \times 0.85}{10} \simeq 1.4\un{mol}$$

of carbon dioxide a day per square metre. Each mole fixed becomes about 30 grams of carbohydrate, with the empirical formula $\mathrm{CH_2O}$: about 43 grams a day in all.

Real measurements are lower. Jonathan Frantz and Glen Ritchie, with lettuces in almost ideal conditions, measured about 19 grams of dry matter a day per square metre with 57.6 moles of photons, that is, about a third of a gram per mole. With seventeen moles one obtains about 5.6 grams, almost eight times less than the estimated limit. The difference has precise reasons: the plant respires and consumes part of the sugars it produces, some of the photons arrive when the leaves are already saturated with light, part of the energy is lost in side reactions. The calculated limit remains useful, because it says that no growing technique will ever be able to exceed it.

## What the estimate teaches {#bilancio}

The chain in this module goes from watts to photons, from photons to moles, from moles of photons to moles of carbon dioxide and finally to grams. Each step uses a relation already met and an assumption to be declared: the typical photon, the useful fraction, the transparency of the atmosphere, the number of photons per molecule. Changing one assumption shifts the estimate, but it stays within the same order of magnitude; and it is this very robustness that makes it reliable.

## Questions {#esercizi}

::: esercizio On Earth [base]
Repeat the first step for the Earth, with 1361 watts per square metre and a typical photon of 600 nanometres. How many photons per second per square metre does one obtain?
>>> soluzione
$1361/3.3\cdot10^{-19} \approx 4.1\cdot10^{21}$ photons a second: with the same rough assumption, about one and a half times as many as on {{pianeta}}.
:::

::: esercizio The greenhouse notebook [medio]
In the cloudy months the greenhouses receive eight moles per square metre a day. How many grams of dry matter a day per square metre can be expected, using the yield measured by Frantz and Ritchie? How many with seventeen moles?
>>> soluzione
At about 0.33 grams per mole: about 2.6 grams with eight moles and about 5.6 grams with seventeen.
:::

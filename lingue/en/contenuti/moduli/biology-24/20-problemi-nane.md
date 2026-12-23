---
id: m20
titolo: Problems on red dwarfs and their planets
sottotitolo: Fourteen exercises on the data of the census
tipo: problemi
livello: applica
minuti: 60
luogo: sito:relitto
concetti: Kepler's third law; orbital period; habitable zone; stellar mass; luminosity; synchronous rotation; synchronisation time; atmospheric loss; hydrodynamic escape; flare
fonti: register of the dwarfs of {{colonia}}; M. Gillon et al., Seven temperate terrestrial planets around the nearby ultracool dwarf star TRAPPIST-1, Nature, 2017; Book of the galaxy, chapter “Habitability around red dwarfs”, section “Exercises”
c-gr: g/9.81
---

The wreck of the descent module, preserved where it settled beside the crater, houses the station of calculation of the programme, and the data of these problems come from the register kept there.

## Reference data {#dati}

| Quantity | Value |
|---|---|
| mass of TRAPPIST-1 | 0.090 solar masses |
| luminosity of TRAPPIST-1 | 0.00055 solar luminosities |
| radius of TRAPPIST-1 | 0.119 solar radii |
| mass of Proxima Centauri | 0.122 solar masses |
| luminosity of Proxima Centauri | 0.0016 solar luminosities |
| semi-axis of Proxima b | 0.0485 astronomical units |

The first three rows serve the problems on TRAPPIST-1 and the others those on Proxima Centauri.

| Relation | Expression |
|---|---|
| third law of Kepler | $P=365.25\sqrt{a^3/M}$ days |
| flux in terrestrial units | $S/S_\oplus=L/a^2$ |
| distance of a limit | $a=\sqrt{L/S_{eff}}$ |
| relative time of synchronisation | $a^6/M^2$ |
| depth of the transit | $(R_p/R_\ast)^2$ |
| loss by hydrodynamic escape | $\dot M=\eta\pi FR^3/(GM)$ |

The six rows cover all the sums of this module, and the register of the dwarfs recommends verifying the units before every substitution.

## Constants and references {#costanti}

| Constant | Value |
|---|---|
| solar radius | 6.957×10⁸ metres |
| terrestrial radius | 6.371×10⁶ metres |
| terrestrial mass | 5.97×10²⁴ kilograms |
| gravitational constant | 6.674×10⁻¹¹ units of the international system |
| extreme ultraviolet flux at the Earth | 0.0046 watts per square metre |
| effective fluxes of the conservative limits | 1.107 and 0.356 |

The last two rows serve the problems on the atmospheric loss and on the habitable zone, and the register records that the effective fluxes are the same ones used in the chapter on the habitable zone.

## Method of resolution {#metodo}

| Step | Content |
|---|---|
| to identify the quantity required | with its unit |
| choose the relation | among the six of the table |
| verify the units | in particular masses and distances |
| to substitute and calculate | with three significant figures |
| to compare with the value measured | where the table reports it |

The second step decides the rest of the problem, and the register of the dwarfs recommends writing it out explicitly before substituting.

| Recurrent error | Effect |
|---|---|
| stellar mass in kilograms in the practical form of Kepler | result wrong by an enormous factor |
| distance in kilometres instead of in astronomical units | the same |
| radius of the planet confused with the one of the star | depth of the transit wrong |
| total flux confused with ultraviolet flux | atmospheric loss wrong by orders of magnitude |

The last row is the error specific to this chapter, and the register records that the two quantities differ by a factor of three hundred thousand for the Sun and by far less for a red dwarf.

## Exercises {#esercizi}

::: esercizio The period of TRAPPIST-1e [base]
Calculate the orbital period of the planet e, with a semi-axis of 0.02925 astronomical units.
>>> soluzione
$P=365.25\sqrt{0.02925^3/0.090}=365.25\cdot0.01667=6.09$ days.
:::

::: esercizio The flux of Proxima b [base]
Calculate the flux that Proxima b receives, in terrestrial units.
>>> soluzione
$S/S_\oplus=0.0016/0.0485^2=0.0016/0.002352=0.68$.
:::

::: esercizio The habitable zone of TRAPPIST-1 [base]
Calculate the conservative limits of the habitable zone of TRAPPIST-1.
>>> soluzione
$a_\text{int}=\sqrt{0.00055/1.107}=0.0223$ and $a_\text{ext}=\sqrt{0.00055/0.356}=0.0393$ astronomical units.
:::

::: esercizio The depth of the transit [base]
Calculate the depth of the transit of a planet of terrestrial radius in front of TRAPPIST-1.
>>> soluzione
$(6.371\times10^{6}/(0.119\cdot6.957\times10^{8}))^2=(0.0770)^2=0.00592$, that is, 0.59 per cent.
:::

::: esercizio The time of synchronisation [base]
Calculate the time of synchronisation of Proxima b relative to the terrestrial one.
>>> soluzione
$a^6/M^2=0.0485^6/0.122^2=1.30\times10^{-8}/0.01488=8.7\times10^{-7}$: about a million times more rapid.
:::

::: esercizio The period at the outer edge [medio]
Calculate the orbital period at the conservative outer edge of TRAPPIST-1.
>>> soluzione
With $a=0.0393$: $P=365.25\sqrt{0.0393^3/0.090}=9.5$ days.
:::

::: esercizio An intermediate red dwarf [medio]
A red dwarf has 0.15 solar masses and a luminosity of 0.0035 solar. Calculate the conservative inner edge and the corresponding period.
>>> soluzione
$a=\sqrt{0.0035/1.107}=0.0562$ astronomical units, so $P=365.25\sqrt{0.0562^3/0.15}=12.6$ days.
:::

::: esercizio The atmospheric loss [medio]
Calculate the loss by hydrodynamic escape of a terrestrial planet that receives thirty times the terrestrial extreme ultraviolet, with an efficiency of 0.1.
>>> soluzione
$\dot M=0.1\cdot\pi\cdot(30\cdot0.0046)\cdot(6.37\times10^{6})^3/(6.674\times10^{-11}\cdot5.97\times10^{24})=2.8\times10^{4}$ kilograms per second.
:::

::: esercizio The number of transits [medio]
How many transits of TRAPPIST-1e are observed in a terrestrial year?
>>> soluzione
$365.25/6.09=60$ transits, against the single annual transit of a planet at one astronomical unit from a star like the Sun.
:::

::: esercizio The frequency of the superflares [medio]
With 5.0 superflares per star and per year, calculate the mean interval between two events.
>>> soluzione
$365.25/5.0=73$ days.
:::

::: esercizio The comparison between the thresholds [avanzato]
Why are the red dwarfs overrepresented among the known planets and underrepresented among the known stars?
>>> soluzione
Because the two lists have different thresholds that depend on the same quantity. The visible stars are limited by the apparent luminosity: a star a thousand times less luminous than the Sun is detected over a volume thirty-two thousand times smaller. The planets are limited by the amplitude of the transit, which goes as the inverse of the square of the stellar radius: in front of TRAPPIST-1 a terrestrial planet produces a transit seventy-one times deeper than in front of the Sun. The same small radius penalises the star in one case and rewards it in the other.
:::

::: esercizio The time of synchronisation and the mass [avanzato]
Explain why the time of synchronisation depends on the stellar mass through two opposite routes.
>>> soluzione
The proportionality to $a^6/M^2$ contains the mass twice. In the denominator, a more massive star exerts more intense tides and shortens the time. Through the semi-axis, the edge of the zone lies at $\sqrt{L/S_{eff}}$ and for the small stars the luminosity goes as $M^{2.5}$, so the semi-axis goes as $M^{1.25}$ and its sixth power as $M^{7.5}$. The result goes as $M^{5.5}$: the distance prevails over the tides, and a more massive star synchronises its own habitable planets far more slowly.
:::

::: esercizio The paradox of the flux [avanzato]
Proxima b receives 0.68 times the terrestrial flux and about 250 times the X-rays. Explain how this is possible.
>>> soluzione
Because the two quantities depend on different factors. The total flux is the bolometric luminosity divided by the square of the distance: for Proxima b the first factor is worth 0.0016 and the second 0.0024, so they almost compensate for one another. The luminosity in X-rays follows the magnetic activity, which in the red dwarfs stays high for billions of years and is worth a fraction of the total luminosity far greater than in the Sun. That greater fraction, with the same reduction of distance, gives two hundred and fifty times the X-rays at an equal total flux.
:::

::: esercizio The pre-main sequence and the habitable zone [avanzato]
Why did a planet today in the habitable zone of a red dwarf enter it already dry?
>>> soluzione
Because the star was far more luminous in the phase of the pre-main sequence, which for a small red dwarf lasts hundreds of millions of years. The habitable zone lay further out then, so the planet was inside the inner edge and received a flux of runaway greenhouse. The vapour reached the high atmosphere, was dissociated by the extreme ultraviolet, up to three hundred times the terrestrial value, and the hydrogen escaped. The sum gives 1.9 oceans lost with an efficiency of 0.1: the planet enters the zone dry, and the only conceivable recovery is a late resupply from icy bodies.
:::

---
id: m12
titolo: The colours of the star
sottotitolo: Data from the log kept at the camp of the first expedition, which measured with a photometer above the atmosphere the light of the star at six wavelengths, and an analysis that obtains from the ratios between the colours its temperature, from the sum of the fluxes the power that arrives at the planet and from the comparison with Planck’s law the radius and the apparent diameter of the star
tipo: dati
livello: applica
minuti: 35
luogo: sito:spedizione
concetti: Planck's law and quanta; temperature, radius and luminosity of stars; Stefan-Boltzmann law; colour index and spectral classes
fonti: Book of the galaxy, chapter “Thermal radiation and starlight”, paragraphs “The Stefan-Boltzmann law”, “Temperature, radius and luminosity of stars” and “Colours and spectral classes”; the data of the log and the name of the person who kept it are invented
c-ss: flux*1361
c-dd: a*1.496e11/1e11
---
## The log of the photometer {#registro}

At the camp of the first expedition, beside the living modules now covered with frost, the team from {{colonia}} has recovered the log of Ottavio Brambati, the expedition’s physicist. Brambati had mounted a photometer on small sounding rockets that climbed to an altitude of thirty kilometres, above almost all of the planet’s atmosphere, and had measured the light of the star through six narrow filters, chosen away from the most intense hydrogen lines. His measurements give, for each filter, the power that arrives on one square metre for every nanometre of wavelength. Maddalena Ruspoli hands them to Samuele Vianello with a question: how hot is the star, and how large?

## The data {#dati}

| Wavelength (nm) | Flux (W/m² per nm) |
|---|---|
| 400 | 2.010 |
| 500 | 1.656 |
| 600 | 1.281 |
| 700 | 0.937 |
| 800 | 0.693 |
| 1000 | 0.389 |

The log estimates the uncertainty of each measurement at about one per cent.

## The shape of the curve {#forma}

Samuele plots the points. The flux falls from blue to infrared, without a maximum in the interval measured: the maximum of the star’s curve falls further off, in the ultraviolet. Wien’s law, which would give the temperature from the position of the maximum, therefore cannot be used directly. The shape of the curve is used instead, through the ratios between the fluxes, which are independent of the distance and of the radius of the star and depend only on its temperature.

## The temperature from the ratios {#temperatura}

The ratio between the flux at 400 and at 800 nanometres is $2.010/0.693 \approx 2.90$; that between 500 and 800 nanometres $1.656/0.693 \approx 2.39$. Samuele calculates the same ratios with Planck’s law for various temperatures:

| Temperature (K) | 400/800 | 500/800 |
|---|---|---|
| 7000 | 2.28 | 2.11 |
| 7500 | 2.67 | 2.31 |
| 8000 | 3.06 | 2.50 |
| 8500 | 3.44 | 2.68 |

The first ratio falls between 7500 and 8000 kelvin, close to 7800; the second a little lower, close to 7700. The mean gives about 7750 kelvin, with an uncertainty of about a hundred kelvin due to the one per cent uncertainty of the fluxes. It is the temperature of a star of class A7, in agreement with the spectrum.

## The power that arrives {#potenza}

To know how much power arrives at the planet in all, the flux has to be added up over all wavelengths. The measurements cover only the interval between 400 and 1000 nanometres, and the sum with the trapezium method gives about 631 watts per square metre. With the temperature found, Planck’s law says what fraction of the energy of a black body at 7750 kelvin falls between 400 and 1000 nanometres: about 55 per cent. The total power is therefore about $631/0.55 \approx 1150$ watts per square metre, in agreement to within one per cent with the value that the settlers measure today with the probes, about {{ss|0}}.

The same result is obtained in another way: for a black body the total power per square metre at the surface is $\sigma T^4$, and that which arrives at the planet is reduced by the factor $(R/d)^2$, where $R$ is the radius of the star and $d$ the distance. The two ways give the same number if the radius is the right one.

## The radius of the star {#raggio}

Samuele obtains the dilution factor $(R/d)^2$ from any one of the points. At 600 nanometres Planck’s law gives, for a black body at 7750 kelvin, a flux at the surface of the star $\pi B_\lambda$ of about $2.3 \times 10^{5}$ watts per square metre per nanometre; at the planet 1.281 of them arrive. The ratio is about $5.6 \times 10^{-6}$, and its square root, $R/d$, about $2.36 \times 10^{-3}$. The distance of the planet from the star is about {{dd|2}} × 10¹¹ metres, and the radius is about $1.2 \times 10^{9}$ metres, that is about 1.75 solar radii.

From the radius and the temperature the luminosity follows too: $L/L_\odot = (1.75)^2 \times (7750/5772)^4 \approx 3.06 \times 3.25 \approx 10$. The star is ten times as luminous as the Sun.

## The diameter in the sky {#diametro}

The ratio $R/d$ has a visible meaning: it is the angular radius of the star seen from the planet, in radians. The apparent diameter is about $2 \times 2.36 \times 10^{-3} \approx 4.7 \times 10^{-3}$ radians, that is about 16 arcminutes, half that of the Sun seen from Earth. Maddalena confirms it with a direct measurement: during eclipses, the planet’s moon takes a precise time to cover the disc of the star, and from the speed at which the moon moves across the sky an apparent diameter of about 16 arcminutes is obtained.

## Eclipses as a ruler {#eclissi}

Maddalena explains to Samuele how eclipses measure the diameter of the star without needing any law of radiation. When the planet’s moon passes in front of the star, its edge covers the stellar disc a little at a time: from first contact, at which the edge of the moon touches the edge of the star, to second contact, at which the star disappears completely, a precise time passes. In that time the edge of the moon travels across the sky exactly the apparent diameter of the star. If the moon moves relative to the star by a known angle per minute, measured from its positions on the previous nights, the apparent diameter is the product of its angular velocity and the duration of the phase. Brambati had recorded with a fast photometer the light of the star during two eclipses, and the gradual fall of the light in the initial phase gave a diameter of about 16 arcminutes. Two independent methods, one geometrical and one founded on Planck’s law, give the same number: it is the most convincing proof that the star behaves almost like a black body.

## Summary {#riassunto}

The log of the first expedition measures the flux of the star above the atmosphere at six wavelengths between 400 and 1000 nm. The maximum falls in the ultraviolet, outside the interval, and the temperature is obtained from the ratios between the fluxes, compared with Planck’s law: about 7750 K, an A7 star. The sum of the fluxes, corrected with the fraction of the energy of a black body that falls in the interval measured, about 55 per cent, gives about 1150 W/m². The ratio between the measured flux and Planck’s flux at the surface gives the factor $(R/d)^2$, from which come a radius of about 1.75 solar radii, a luminosity of about ten times the Sun’s and an apparent diameter of about 16 arcminutes, confirmed by the eclipses.

## Check questions {#controllo}

::: esercizio The ratio for the Sun [base]
The ratio between the radiance of a black body at 400 nm and at 800 nm is about 1.36 at 5772 K. Is the planet’s star bluer or redder than the Sun?
>>> soluzione
Bluer: its ratio, about 2.9, is more than double that of the Sun.
:::

::: esercizio The fraction outside the interval [medio]
If 55% of the energy of the star falls between 400 and 1000 nm, how much power per square metre arrives at the planet outside that interval?
>>> soluzione
About 45% of 1150 W/m², that is about 520 W/m², most of it in the near ultraviolet and in the infrared.
:::

::: esercizio The radius from the total power [avanzato]
With $S = 1142$ W/m², $T = 7760$ K and $d = 5.17 \times 10^{11}$ m, derive $R/d$ from the Stefan-Boltzmann law and then the radius of the star.
>>> soluzione
$(R/d)^2 = S/(\sigma T^4) = 1142/(5.67 \times 10^{-8} \times 3.63 \times 10^{15}) \approx 5.55 \times 10^{-6}$, so $R/d \approx 2.36 \times 10^{-3}$ and $R \approx 1.22 \times 10^{9}$ m, about 1.75 solar radii.
:::

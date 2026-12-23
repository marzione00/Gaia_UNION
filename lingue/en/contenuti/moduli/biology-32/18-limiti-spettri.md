---
id: m18
titolo: The limits of what we know
sottotitolo: Stars, clouds, models and the region that stays invisible
tipo: limiti
livello: approfondisci
minuti: 55
luogo: minore:meteorite
concetti: stellar contamination; spots and faculae; clouds and hazes; Bayesian inversion; significance
fonti: register of the occultations of {{colonia}}, methodological notes; B. Rackham, D. Apai, M. Giampapa, The transit light source effect, Astrophysical Journal, 2018; Book of the galaxy, chapter “Atmospheres of exoplanets and JWST”, section Stars, clouds and ambiguities
c-albp: 100*albedo
---

The site of the meteorite that fell in the basin keeps the crater used as an altimetric reference, and the session on the limits of the method is held there.

## The limit of the star {#stella}

The transit measures the ratio between the light blocked by the planet and the mean light of the stellar disc, so it depends on how much the strip covered differs from the rest of the disc. The stars have spots colder and faculae warmer than the mean photosphere, and the planet crosses only a part of them: the effect depends on the wavelength, because the contrast between spots and photosphere changes with the colour, and it can imitate or cancel an atmospheric band.

| Situation | Effect on the spectrum |
|---|---|
| spots outside the strip covered | transit deeper than it should be, with a spectral course |
| spots inside the strip covered | transit less deep, with the opposite course |
| faculae outside the strip | transit less deep |
| coverage variable over time | incoherent spectra between different transits |

In the red dwarfs the problem worsens, because the spots are cold enough to contain water vapour and produce bands of the water that belong to the star. In 2018 Benjamin Rackham, Dániel Apai and Mark Giampapa estimated that for the smaller red dwarfs the effect can exceed several times over the atmospheric signal of a rocky planet, and the first observations of TRAPPIST-1b in 2023 showed precisely a spectrum dominated by the contamination.

| Strategy of defence | Foundation |
|---|---|
| observe many transits at different moments | the spots change while the star rotates |
| measure the short wavelengths as well | the contrast of the spots is greater in the blue |
| compare two planets of the same system | they cross almost the same strip |
| measure the star with a dedicated instrument | the telescope Pandora, launched on 11 January 2026 |

The third row exploits a planet presumably devoid of an atmosphere as a reference, because its spectrum contains only the stellar contamination.

## The limit of the clouds {#nubi}

The clouds and the hazes cut the base of the bands, because above a certain altitude the atmosphere becomes opaque at all the wavelengths. The result flattens the spectrum and reduces the amplitude of the bands without changing their position, so the abundances obtained turn out to be underestimated if the altitude of the clouds is not included in the model.

| Observation | Compatible interpretations |
|---|---|
| weak bands | low abundances or high clouds |
| flat spectrum | absence of an atmosphere, heavy atmosphere, high clouds |
| steep slope towards the blue | Rayleigh scattering or haze of small particles |

The three rows show that the clouds introduce ambiguity instead of limiting themselves to reducing the signal, and their altitude becomes a parameter of the model to be determined together with the abundances.

## The limit of the interpretation {#interpretazione}

The Bayesian inversion supplies the probability of the parameters of a model given the data, so the result depends on the choices made in the model: the molecules included, the hypotheses about the clouds, the profile of temperature, the reduction of the data. Analyses of the same spectrum with different choices can lead to different conclusions.

| Choice of the model | Effect on the result |
|---|---|
| molecules included | a species absent from the model is attributed to others |
| treatment of the clouds | it shifts the abundances by a factor |
| profile of temperature | it shifts the altitudes and therefore the abundances |
| reduction of the data | it changes the weak spectral structures |

The first row describes the most insidious error, because a molecule not included in the model produces an absorption that the inversion attributes to the most similar species among those considered.

## The geometrical limit {#geometrico}

| Region of the planet | Accessible |
|---|---|
| ring of the terminator, high layers | to the transmission |
| daytime hemisphere, medium altitudes | to the emission |
| difference between the two hemispheres | to the phase curves |
| surface | to no current method |
| deep layers | to no current method |

The last two rows constitute the limit of principle, and no instrumental improvement removes it: the light that comes out of an atmosphere originates from the altitudes at which it becomes transparent, and for a dense atmosphere those altitudes lie much above the surface.

## The local limit {#locale}

| Limit of the station | Size |
|---|---|
| variability along the sunset | the profile turns out to be averaged over eleven minutes |
| minimum altitude that can be probed | 10 kilometres, through opacity |
| saturated bands | 6 out of 14 |
| verifications of the chain | 3 only |
| conversion to the exoplanetary cases | carried out for a single species |

The first row corresponds to a limit that the exoplanets present in an aggravated form, because there the mean concerns the entire terminator instead of a portion of it.

Kwame Osei-Bonsu observes that the comparison between the local limits and the astronomical ones has a precise didactic value: both derive from the geometry and from the opacity, and differ only in size. Whoever has measured a profile averaged over eleven minutes of sunset understands with no further explanations what an abundance averaged over an entire terminator means.

## What would stay open even with better instruments {#aperto}

Some limits depend on the sensitivity and are attenuated with larger instruments; others depend on the geometry and on the physics of the atmosphere, and remain. The distinction counts in the planning, because it determines which questions an instrumental investment can resolve.

| Limit | Is it attenuated with better instruments? |
|---|---|
| photon noise | yes |
| insufficient spectral resolution | yes |
| narrow spectral coverage | yes |
| stellar contamination | in part, with instruments dedicated to the star |
| clouds and hazes | in part, with wider intervals |
| inaccessibility of the surface | no |
| mean over the terminator | no |
| dependence on the model | no |

The last three rows are limits of principle, and none of the programmes foreseen removes them.

The mean over the terminator deserves a comment. A spectrum of transmission supplies an abundance averaged over the whole ring around the planet, and on a body in synchronous rotation the two sides of the terminator, the one that precedes and the one that follows in the direction of the motion, can have different compositions by virtue of the atmospheric circulation. There exists a technique for separating them, based on the deformation of the light curve during the ingress and the egress of the transit, and it requires signal-to-noise ratios that are unreachable today for the small planets.

| Information | How it would be obtained | Feasibility |
|---|---|---|
| composition of the side in ingress | form of the ingress of the transit | unreachable today for the small planets |
| composition of the side in egress | form of the egress | the same |
| difference between the two hemispheres | phase curves | practicable for the hot planets |
| vertical structure | form of the bands | practicable with high resolution |

The third row is practicable today only for planets that are hot and large, and the module on the emission reports the case of HD 189733 b.

## Questions {#esercizi}

::: esercizio The strip covered [base]
Why do the stellar spots alter the spectrum of a planet?
>>> soluzione
Because the transit compares the light blocked by the planet with the mean light of the disc: if the rest of the disc contains spots that the planet does not cover, the ratio changes in a way dependent on the wavelength.
:::

::: esercizio The reference planet [medio]
Why is it convenient to observe two planets of the same system?
>>> soluzione
Because they cross almost the same strip of the star, so they undergo the same contamination: the spectrum of a planet presumably devoid of an atmosphere supplies the measurement of the stellar contribution to be subtracted.
:::

::: esercizio The molecule missing from the model [avanzato]
Why does a species absent from the model produce an insidious error?
>>> soluzione
Because the Bayesian inversion seeks the combination of the parameters included that best reproduces the data, and if a real species is missing from the list its absorption is attributed to the species present with nearby bands. The result is a set of wrong abundances that reproduces the spectrum well, and therefore with a good quality of the agreement and with narrow intervals of confidence: nothing in the result signals the omission. The remedy consists in repeating the inversion with different lists of molecules and in verifying that the abundances stay stable, besides in checking the residuals for systematic structures. The case of the water vapour attributed to K2-18 b in 2019 and then recognised as methane belongs to this category, because the model did not include the methane among the species considered.
:::

## Sources {#fonti}

Register of the occultations of {{colonia}}, methodological notes. B. Rackham, D. Apai, M. Giampapa, The transit light source effect, Astrophysical Journal, 2018. Book of the galaxy, chapter “Atmospheres of exoplanets and JWST”, section Stars, clouds and ambiguities.

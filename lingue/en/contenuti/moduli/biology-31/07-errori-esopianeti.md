---
id: m07
titolo: Five errors about exoplanets
sottotitolo: Catalogues, minimum masses, depths, habitable zones and resolution
tipo: errore
livello: base
minuti: 50
luogo: sito:avamposto
concetti: minimum mass; transit depth; habitable zone; contrast; biases of a method
fonti: notebook of the observatory of {{colonia}}, didactic notes; Book of the galaxy, chapter “Discovering exoplanets”, section Common mistakes
c-albp: 100*albedo
---

The outpost halfway up the slope houses the didactic sessions of the programme, and on the wall of the room the list of the errors gathered in the first seasons is posted.

## The five errors {#cinque}

| Mistake | Correction |
|---|---|
| the planets discovered represent the real population | every method favours some types of planets |
| the radial velocities measure the mass | they measure the product of the mass by the sine of the inclination |
| the depth of the transit grows with the radius | it grows with its square |
| a planet in the habitable zone is habitable | the zone indicates one necessary condition among many |
| the telescopes do not see the planets for lack of resolution | the principal limit is the contrast |

The five rows appear in order of frequency, measured on the reports of the classes in the first three seasons.

## The error about the catalogues {#cataloghi}

A catalogue of exoplanets describes the Galaxy and the instruments that have observed it together, and separating the two contributions requires a calculation. The transits and the radial velocities favour planets that are large and close to the star, because for both the signal grows when the radius of the orbit diminishes; the microlenses favour planets at some astronomical units; the direct images favour young and distant giants. The real frequency of each type is obtained by dividing the count by the probability of detection, which depends on the method, on the instrument and on the star.

| Type of planet | Presence in the catalogues | Real frequency |
|---|---|---|
| hot Jupiters | abundant | around one per cent of the stars similar to the Sun |
| super-Earths and sub-Neptunes | abundant | the most common in the short orbits |
| cold planets at some astronomical units | few | common, according to the microlenses |
| planets similar to the Earth around stars similar to the Sun | very few | uncertain, at the limit of sensitivity |

The first row contains the textbook case: the hot Jupiters were the first found because they produce the greatest signals, and they turn out to be rare once the count is corrected.

## The error about the minimum mass {#massa}

The method of the radial velocities measures the component of the stellar motion along the line of sight, and therefore supplies the product of the mass of the planet by the sine of the inclination of the orbit with respect to the plane of the sky. Since the sine is worth at most one, the value measured constitutes a minimum mass, and the true mass exceeds it by a factor that depends on the inclination. For an orbit seen edge-on, like those of the planets that transit, the sine is worth almost one and the minimum mass almost coincides with the mass; for an orbit seen face-on the signal vanishes.

| Inclination | Sine | Ratio between true mass and minimum mass |
|---|---|---|
| 90 degrees, edge-on orbit | 1.00 | 1.00 |
| 60 degrees | 0.87 | 1.15 |
| 30 degrees | 0.50 | 2.00 |
| 10 degrees | 0.17 | 5.76 |

The distribution of the inclinations favours the high values in any case, because random orientations make the orbits seen edge-on more probable: the median value of the sine is worth about 0.87, so on average the true mass exceeds the minimum by about fifteen per cent.

## The last three errors {#ultimi}

The depth of the transit is the ratio between the areas of the discs, so it grows with the square of the radius of the planet: a double radius produces a transit four times deeper. The error arises from confusing the quantity measured, a ratio of areas, with the quantity sought, a ratio of radii.

The habitable zone indicates where a planet with a suitable atmosphere could have liquid water at the surface, and the condition stays necessary instead of sufficient. The mass, the composition of the atmosphere, the activity of the star and the history of the planet decide the rest, and for an exoplanet they are almost always unknown. {{pianeta}} supplies the contrary and equally instructive example: it is found two and a half times closer than the inner limit of the habitable zone, has a surface temperature of {{Tc|1}} degrees and hosts a colony, because the high albedo of its clouds reflects {{albp|1}} per cent of the arriving light.

The last error concerns the resolution. A space telescope with a mirror of 2.4 metres would in principle separate the Earth from the Sun at ten parsecs, and the stellar light scattered in the optics would hide the planet in any case, ten billion times less luminous. The limit therefore concerns the contrast, and the remedies are the coronagraphs and the starshades instead of larger mirrors.

## How the programme corrects the errors {#correzione}

The list posted at the outpost serves as a working instrument, and every field report is read by a member of the programme other than the author, with the list beside it. In the first three seasons the crossed reading found fifty-three occurrences in forty-one reports, with a clear prevalence of the first and of the fourth error, and in the fourth season the occurrences fell to eleven in thirty-two reports.

The reduction depends on a modification of the model of report, which now requires that it be indicated for every mass reported whether it is a mass or a minimum mass, and for every statement on the habitability whether it concerns the position in the habitable zone or a verified condition. The requirement makes it difficult to let an ambiguous statement pass, because the author has to choose between two boxes and neither suits a vague formulation.

| Error | Occurrences in the first three seasons | Occurrences in the fourth |
|---|---|---|
| the catalogues represent the population | 19 | 4 |
| the radial velocities give the mass | 11 | 2 |
| depth confused with radius | 6 | 1 |
| habitable zone confused with habitability | 14 | 3 |
| resolution confused with contrast | 3 | 1 |

The first error stays the most frequent even after the correction, and Awa Diagne explains the reason for it: it requires a calculation to be avoided, while the others require only a terminological distinction. As long as the correction of the preferences of the method stays a separate operation instead of part of the count, the reports will continue to report raw counts beside conclusions on the population.

The proposal for the following season foresees inserting in the chain of analysis the automatic calculation of the geometrical probability for every candidate, so that each row of the register carries its own statistical weight beside the count. The operation requires a few hours of programming and would transform a discretionary check into a datum produced by the instrument.

## Questions {#esercizi}

::: esercizio The hot Jupiters [base]
Why do the hot Jupiters abound in the catalogues?
>>> soluzione
Because they produce the greatest signals both in radial velocity and in transit, so they were the first to be found: in nature they concern about one per cent of the stars similar to the Sun.
:::

::: esercizio The median mass [medio]
By how much does the true mass exceed the minimum mass on average?
>>> soluzione
By about fifteen per cent: for random orientations the median value of the sine of the inclination is worth about 0.87, and the true mass is the minimum divided by that value.
:::

::: esercizio The habitable zone [avanzato]
Why does {{pianeta}} show that the habitable zone is a coarse criterion?
>>> soluzione
Because it is found at {{a|4}} astronomical units, that is, two and a half times closer than the inner limit of the habitable zone of {{stella}}, and has in any case a surface temperature of {{Tc|1}} degrees, compatible with a pressurised colony. The motive lies in the albedo: the clouds reflect {{albp|1}} per cent of the arriving light, so the planet absorbs much less than its distance would suggest, and the temperature of equilibrium falls to {{Teq|1}} kelvins. The criterion of the habitable zone assumes instead a typical albedo, and errs on the low or on the high side every time the real albedo departs from it. The same holds in the opposite direction for a dark planet placed in the habitable zone, which could turn out to be too hot.
:::

## Sources {#fonti}

Notebook of the observatory of {{colonia}}, didactic notes. Book of the galaxy, chapter “Discovering exoplanets”, section Common mistakes.

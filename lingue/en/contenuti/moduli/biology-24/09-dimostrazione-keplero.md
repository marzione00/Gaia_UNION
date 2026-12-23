---
id: m09
titolo: From Kepler's third law to periods of a few days
sottotitolo: Derivation of the law and of its practical form
tipo: dimostrazione
livello: approfondisci
minuti: 50
luogo: raro:arco
concetti: Kepler's third law; orbital period; stellar mass; habitable zone; red dwarf
fonti: P. W. Atkins, J. de Paula, Physical Chemistry, 11th ed., appendix; register of the dwarfs of {{colonia}}; Book of the galaxy, chapter “Habitability around red dwarfs”, section “Years of a few days”
c-gr: g/9.81
---

The arch of rock on the eastern edge of the crater offers the point from which the whole field of telescopes is observed, and the programme holds the exercises of calculation there in a suit.

## The starting point {#partenza}

| Element | Content |
|---|---|
| gravitational force | $GMm/a^2$ |
| centripetal force for a circular orbit | $m\omega^2a$ |
| angular velocity | $\omega=2\pi/P$ |
| condition of orbit | the two forces equal each other |

The fourth row is the condition that generates the law, and the register of the dwarfs records that it holds for circular orbits, while for elliptical ones $a$ is the semi-major axis.

## The derivation {#derivazione}

| Step | Result |
|---|---|
| equality of the forces | $GMm/a^2=m\omega^2a$ |
| simplification of the mass of the planet | $GM/a^2=\omega^2a$ |
| substitution of the angular velocity | $GM/a^2=4\pi^2a/P^2$ |
| solution for the period | $P^2=4\pi^2a^3/(GM)$ |

The second row contains the notable property of the derivation: the mass of the planet disappears, so the period depends only on the mass of the star and on the semi-axis.

| Dimensional check | Content |
|---|---|
| first member | seconds squared |
| second member | metres cubed divided by metres cubed per second to the minus two |
| outcome | the two parts have the same units |

The third row closes the control, and the notebook prescribes carrying it out before every numerical substitution.

## The practical form {#pratica}

| Step | Result |
|---|---|
| writing for the Earth | $P_\oplus^2=4\pi^2a_\oplus^3/(GM_\odot)$ |
| ratio between the two cases | $(P/P_\oplus)^2=(a/a_\oplus)^3(M_\odot/M)$ |
| with the opportune units | $P=365.25\sqrt{a^3/M}$ days |
| conditions | $a$ in astronomical units, $M$ in solar masses |

The third row is the form that the programme uses for every entry of the census, and the register of the dwarfs records that it eliminates all the physical constants.

| Quantity | Check on the Earth |
|---|---|
| semi-axis | 1 astronomical unit |
| stellar mass | 1 solar mass |
| period calculated | 365.25 days |
| outcome | the formula reduces to the identity |

The fourth row is the simplest control, and the notebook requires it every time the formula is rewritten from memory.

## The application to the red dwarfs {#applicazione}

| Star | Mass | Conservative inner edge | Period |
|---|---|---|---|
| TRAPPIST-1 | 0.090 solar masses | 0.0223 astronomical units | 4.1 days |
| Proxima Centauri | 0.122 | 0.038 | 7.7 |
| red dwarf of 0.3 solar masses | 0.30 | 0.139 | 34.7 |
| the Sun | 1.00 | 0.950 | 338 |

The four rows show that the period at the inner edge grows with the mass of the star, and the register of the dwarfs explains why in the following section.

| Step | Result |
|---|---|
| inner edge | $a=\sqrt{L/S_{eff}}$ |
| substitution in the third law | $P=365.25\sqrt{L^{3/2}/(S_{eff}^{3/2}M)}$ |
| relation between mass and luminosity for the small stars | $L\propto M^{2.5}$ about |
| outcome | $P\propto M^{1.375}$ |

The last row is the notable result of this combination: the period at the edge of the habitable zone grows almost as the stellar mass raised to the power three halves, so a star ten times less massive gives a period about twenty-four times shorter.

## Check on the data of the census {#verifica}

| Star | Mass | Period measured of the planet in the zone | Period foreseen by the relation |
|---|---|---|---|
| TRAPPIST-1 | 0.090 | 6.09 days | 5.9 |
| Proxima Centauri | 0.122 | 11.17 | 12.2 |
| an M3 of the census | 0.31 | 19.4 | 18.6 |
| an M1 of the census | 0.48 | 61.2 | 59.8 |

The four rows agree within nine per cent, and the register of the dwarfs records that the relation between mass and luminosity introduces the greatest dispersion.

## The hypotheses of the derivation {#ipotesi}

| Hypothesis | Content | Validity for the planets counted |
|---|---|---|
| circular orbit | simplification | good, median eccentricity 0.004 |
| mass of the planet negligible | it simplifies in any case | exact in the form used |
| no perturbation from other planets | approximation | weak, in the resonant systems |
| pointlike star | approximation | good beyond a few stellar radii |

The third row is the weakest hypothesis in systems like TRAPPIST-1, where the planets perturb one another, and the programme draws an advantage from it instead of suffering it.

| Consequence of the perturbations | Content |
|---|---|
| the times of transit vary | by minutes, with a periodicity of their own |
| the variations depend on the masses | yes |
| they can be inverted in order to obtain the masses | yes |
| precision obtainable on the masses | up to six per cent |

The last row is the result that no other method reaches on terrestrial planets, and the register of the dwarfs records that the violation of the hypothesis has become the principal instrument of measurement.

## A numerical check {#controllo}

| System | Semi-axis | Stellar mass | Period calculated | Period measured |
|---|---|---|---|---|
| Earth around the Sun | 1 astronomical unit | 1 solar mass | 365.25 days | 365.26 |
| Proxima b | 0.0485 | 0.122 | 11.17 | 11.19 |
| planet e of TRAPPIST-1 | 0.02925 | 0.090 | 6.09 | 6.10 |
| {{pianeta}} around {{stella}} | {{a|4}} | 1.88 | {{year|2}} | {{year|2}} |

The first three rows agree within two parts in a thousand, and the register of the dwarfs records that the relation holds because the mass of the planet is negligible with respect to the one of the star.

| Quantity | Proxima b | Planet e of TRAPPIST-1 |
|---|---|---|
| mass of the planet | about 1.1 terrestrial masses | about 0.69 |
| mass in units of stellar mass | 2.7×10⁻⁵ | 2.3×10⁻⁵ |
| error committed by neglecting it | 0.0013 per cent | 0.0011 |

The last row is lower than the error of measurement of the periods, and this justifies the simplified form of the relation.

## The practical form of the relation {#pratica}

| Form | Expression | Units |
|---|---|---|
| general | $P^2=4\pi^2 a^3/(GM)$ | seconds, metres, kilograms |
| practical | $P=365.25\sqrt{a^3/M}$ | days, astronomical units, solar masses |
| inverted for the semi-axis | $a=(P/365.25)^{2/3}M^{1/3}$ | the same |
| inverted for the mass | $M=a^3/(P/365.25)^2$ | the same |

The fourth row is the form that the programme uses most often, because the periods are measured with far greater precision than the stellar masses.

| Quantity | Typical precision in the census |
|---|---|
| orbital period | one part in a hundred thousand |
| semi-major axis | one per cent |
| stellar mass | from three to ten per cent |

The first row follows from the accumulation of many transits, and the register of the dwarfs records that the relation transfers that precision to the stellar mass when the semi-axis is known by another route.

## Questions {#esercizi}

::: esercizio The mass that disappears [base]
Why does the orbital period not depend on the mass of the planet?
>>> soluzione
Because it appears in both the members of the equality between gravitational force and centripetal force, and it simplifies.
:::

::: esercizio The period at the inner edge [medio]
Calculate the period at the conservative inner edge of a red dwarf of 0.3 solar masses and luminosity 0.0215 solar.
>>> soluzione
$a=\sqrt{0.0215/1.107}=0.139$ astronomical units, so $P=365.25\sqrt{0.139^3/0.30}=34.7$ days.
:::

::: esercizio The dependence on the mass [avanzato]
Why does the period at the edge of the habitable zone grow almost as the power three halves of the stellar mass?
>>> soluzione
Because two dependences compose. The distance of the edge scales as the root of the luminosity, and for the stars of small mass the luminosity scales as the mass raised to about 2.5, so the distance goes as $M^{1.25}$. The period scales as the root of the cube of the distance divided by the mass, that is, as $a^{1.5}M^{-0.5}$, and on substituting one obtains $M^{1.875}M^{-0.5}=M^{1.375}$ for the period. A star ten times less massive therefore gives a period about twenty-four times shorter.
:::

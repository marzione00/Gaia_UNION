---
id: m03
titolo: Recognising molecules a thousand light years away
sottotitolo: Rotational spectroscopy and chemistry at ten kelvin
tipo: capitolo
livello: approfondisci
minuti: 55
luogo: base
concetti: rotational spectroscopy; spectral lines; molecular transitions; low-temperature chemistry; ion-molecule reactions; activation energy
fonti: C. H. Townes, A. L. Schawlow, Microwave Spectroscopy, McGraw-Hill, 1955, chapters 1 and 4; A. G. G. M. Tielens, The Physics and Chemistry of the Interstellar Medium, Cambridge University Press, 2005, chapters 1, 4 and 10; E. Herbst, E. F. van Dishoeck, Complex Organic Interstellar Molecules, Annual Review of Astronomy and Astrophysics 47 (2009) 427-480; B. A. McGuire, 2021 Census of Interstellar Molecules, Astrophysical Journal Supplement 259 (2022) 30; Book of the galaxy, chapter “Elements and molecules of life in space”, sections “Recognising molecules from a distance” and “Chemistry at ten kelvin”
---

## The problem {#problema}

A molecular cloud lies thousands of light years away, has a density of a thousand particles per cubic centimetre and a temperature of ten kelvins.

Nobody can take a sample of it, and its composition is known more precisely than that of many terrestrial minerals.

The method is spectroscopy, and its power depends on one fact: every molecule has a spectrum of its own, determined by its structure, which no other molecule reproduces.

## The rotation of a molecule {#rotazione}

A molecule can rotate, and quantum mechanics requires the angular momentum to be quantised.

For a linear molecule, the energy of the rotational levels is

$$E_J = B\,J(J+1) , \qquad B = \frac{h^2}{8\pi^2 I} ,$$

with $J$ the rotational quantum number, a non-negative integer, and $I$ the moment of inertia.

The allowed transitions change $J$ by one unit, so the frequencies emitted are

$$\nu_{J \to J-1} = \frac{2BJ}{h} ,$$

that is, a succession of equally spaced lines, separated by $2B/h$.

The succession is the signature: by measuring the spacing one obtains the moment of inertia, and from this the mass and the geometry of the molecule.

## An example {#esempio}

Carbon monoxide is the molecule most used to trace the clouds, after molecular hydrogen, which is almost invisible.

Its moment of inertia is $1.45\times10^{-46}$ kg·m², so

$$\frac{2B}{h} = \frac{h}{4\pi^2 I} = \frac{6.626\times10^{-34}}{4\pi^2 \times 1.45\times10^{-46}} = 1.158\times10^{11} \ \text{Hz} ,$$

that is, 115.8 gigahertz.

The line observed, the transition from $J=1$ to $J=0$, lies at 115.271 gigahertz, and the difference of 0.5 per cent from the calculation derives from the zero-point vibration, which on average lengthens the bond with respect to the equilibrium distance used here.

The next transitions lie at 230.5, 345.8 and 461.0 gigahertz, that is, at whole multiples of the first, and the regularity is what makes the identification safe.

## Why microwaves are needed {#microonde}

Rotational energies are extremely small: the carbon monoxide transition corresponds to 5.5 kelvins of energy, that is, to a wavelength of 2.6 millimetres.

The lines therefore fall in the microwaves and in the submillimetre, intervals that require radio telescopes instead of optical telescopes.

The choice is a lucky one for two reasons.

**The clouds are transparent.** Dust absorbs ultraviolet and visible light and lets microwaves through, so one sees inside the clouds instead of only their surface.

**The molecules are excited.** At ten kelvins the low rotational levels are populated, so the molecules emit. Greater energies would require temperatures that the clouds do not have.

## Chemistry at ten kelvin {#chimica}

There remains the most difficult problem: how reactions can take place at ten kelvins.

The thermal energy at that temperature is $k_BT = 1.4\times10^{-22}$ joules, that is, 0.083 kilojoules per mole.

An ordinary reaction has an activation energy of tens of kilojoules per mole, so its rate at ten kelvins is nil for any practical purpose.

The Boltzmann factor for a barrier of 20 kilojoules per mole at 10 kelvins is

$$e^{-E_a/RT} = e^{-20{,}000/(8.314 \times 10)} = e^{-241} = 10^{-105} ,$$

a number that makes the reaction impossible even over cosmological times.

## The reactions that work {#funzionano}

The chemistry of the clouds proceeds through reactions without a barrier, and there are three classes of them.

**Ion-molecule reactions.** An ion polarises the neutral molecule that approaches, and the resulting attraction speeds up the encounter instead of hindering it. The rate is high and independent of temperature.

**Reactions between radicals.** Two species with unpaired electrons bond without a barrier, because the bond forms as soon as they touch.

**Reactions on surfaces.** The atoms deposited on the grains migrate and meet, and the grain absorbs the energy released.

| Type of reaction | Typical rate constant (cm³/s) | Dependence on temperature |
|---|---|---|
| ion-molecule | 10⁻⁹ | none or weak |
| radical-radical | 10⁻¹⁰ | none |
| neutral-neutral with a barrier | 10⁻³⁰ at 10 K | very strong |
| on a grain surface | depends on the migration | moderate |

The third row explains why the chemistry of the clouds is dominated by ions and radicals: ordinary reactions are twenty orders of magnitude slower.

## The chain of molecular hydrogen {#catena}

The starting point of almost all interstellar chemistry is the ion $\mathrm{H_3^+}$, which forms in two steps.

A cosmic ray ionises molecular hydrogen, producing $\mathrm{H_2^+}$, which reacts immediately with another hydrogen molecule giving $\mathrm{H_3^+}$ and a hydrogen atom.

The ion $\mathrm{H_3^+}$ easily gives up a proton to almost everything, and this starts the chains that produce water, ammonia, methanol and the more complex molecules.

The overall rate is limited by the ionisation rate from cosmic rays, measured at about $10^{-16}$ ionisations per molecule per second, that is, one every three hundred million years per molecule.

The number seems trifling and is enough all the same, because the clouds last a long time. In ten million years one molecule in thirty is ionised, and every ion reacts within a few years regenerating molecular hydrogen, so the cycle repeats.

## The balance of a species {#bilancio}

To know how much of a molecule there is in a cloud one needs a balance between formation and destruction, and the structure of the calculation is always the same.

The steady-state concentration is

$$n_X = \frac{\text{rate of formation}}{\text{destruction rate per molecule}} .$$

For a molecule formed by an ion-molecule reaction and destroyed by photodissociation, one obtains

$$n_X = \frac{k\,n_A n_B}{G\,e^{-\gamma A_V}} ,$$

with $G$ the photodissociation rate in the unshielded radiation field, $A_V$ the visual extinction and $\gamma$ a coefficient that depends on the molecule.

The exponential is the reason why molecules exist only inside the clouds: with $\gamma = 2$ and $A_V = 5$ magnitudes, the destruction rate falls by a factor of $e^{10} = 2.2\times10^{4}$.

## A complete calculation {#completo}

It is worth following one case.

Carbon monoxide forms, in a dense cloud, mainly from the reaction between the ion $\mathrm{HCO^+}$ and an electron, with a constant $k = 2.0\times10^{-7}$ cubic centimetres per second.

With a concentration of $\mathrm{HCO^+}$ of $10^{-4}$ per cubic centimetre and of electrons of $10^{-4}$, the rate of formation is $2.0\times10^{-15}$ molecules per cubic centimetre per second.

The destruction happens by photodissociation, with an unshielded rate of $2.0\times10^{-10}$ per second, reduced to $9.1\times10^{-15}$ at five magnitudes of extinction.

The steady-state concentration is therefore

$$n_{\mathrm{CO}} = \frac{2.0\times10^{-15}}{9.1\times10^{-15}} = 0.22 \ \text{cm}^{-3} ,$$

which for a cloud with $10^{3}$ hydrogen molecules per cubic centimetre corresponds to a relative abundance of $2.2\times10^{-4}$.

The value observed is $10^{-4}$, so the calculation, rough as it is, catches the order of magnitude.

Agreement within a factor of two is the kind that astrochemical models consider good, and the module on the limits explains why.

## The time to reach the steady state {#tempo}

A steady-state balance holds only if the system has had the time to reach it.

The characteristic time is the inverse of the destruction rate per molecule, that is, $1/(9.1\times10^{-15}) = 1.1\times10^{14}$ seconds, equal to 3.5 million years.

The clouds live for ten million years, so carbon monoxide has the time to reach equilibrium, just about.

For molecules with longer times the steady state is not reached, and the abundances observed depend on the history of the cloud instead of on the present conditions.

Fatima Al-Rashid teaches the rule as a reading criterion: before interpreting an abundance, one compares the equilibration time with the age of the region.

## The molecules the model gets wrong {#sbaglia}

Astrochemical models solve systems of thousands of coupled differential equations, one per species, with tens of thousands of reactions.

The comparison with observations gives very different results according to the class of molecules.

| Class | Agreement between model and observation |
|---|---|
| simple diatomic species | within a factor of 2 |
| species with 3-4 atoms | within a factor of 5 |
| species with 5-6 atoms | within a factor of 10 |
| species with 7 atoms or more | underestimated by 10-1,000 times |
| ions | within a factor of 3 |
| species containing sulfur | overestimated by 10-100 times |

The fourth row and the last are the open problems of the field.

**Large molecules.** The models produce them only in the hot phases, when the ices evaporate, and the observations find them also in cold cores that have never been heated.

**Sulfur.** In dense clouds one finds only one per cent of the sulfur expected from the cosmic abundances, and nobody knows where the rest is. The hypotheses include elemental sulfur in the grains and sulfur chains in the ices, neither of them confirmed.

Fatima Al-Rashid considers the sulfur problem the most embarrassing of the discipline, because it concerns an abundant element and a missing ninety-nine per cent.

## Why on large molecules the models err in one direction only {#verso}

The systematic underestimate of large molecules has a probable cause.

The models include the reactions measured in the laboratory, and the reactions measured are those that somebody thought of measuring.

A reaction that nobody has studied does not appear in the model, so the model produces less than nature does.

The error is therefore asymmetrical by construction, and this is the reason why astrochemists consider the underestimate a clue to missing reactions instead of to wrong observations.

In recent years several neutral-neutral reactions at low temperature, held to be impossible, have been measured in the laboratory and have turned out to be fast, thanks to bound intermediate states that get round the barrier.

Every reaction of this kind added to the model raises the predicted abundances, and the difference from the observations shrinks.

## Questions {#esercizi}

::: esercizio The equally spaced lines [avanzato]
Why is the rotational spectrum of a linear molecule a succession of equally spaced lines?
>>> soluzione
Because the energy of the levels is $BJ(J+1)$ and the allowed transitions change $J$ by one, so the frequency emitted is $2BJ/h$, proportional to $J$. The lines fall at whole multiples of the first.
:::

::: esercizio The frequency of carbon monoxide [avanzato]
Calculate the frequency of the transition $J=1 \to 0$ with $I = 1.45\times10^{-46}$ kg·m².
>>> soluzione
$\nu = h/(4\pi^2 I) = 6.626\times10^{-34}/(4\pi^2 \times 1.45\times10^{-46}) = 1.16\times10^{11}$ hertz, that is, 116 gigahertz, against the 115.271 observed.
:::

::: esercizio The impossible barrier [medio]
Why is a reaction with an activation energy of 20 kJ/mol impossible at 10 K?
>>> soluzione
Because the Boltzmann factor is $e^{-20{,}000/(8.314 \times 10)} = e^{-241}$, that is, about $10^{-105}$, a number that makes the reaction unobservable over any time.
:::

::: esercizio The ion that starts everything [medio]
How does the ion $\mathrm{H_3^+}$ form and why is it important?
>>> soluzione
A cosmic ray ionises molecular hydrogen giving $\mathrm{H_2^+}$, which reacts with another hydrogen molecule producing $\mathrm{H_3^+}$. The ion easily gives up a proton to almost all molecules, starting the chains that produce water, ammonia and complex molecules.
:::

---
id: m09
titolo: Where the Nernst equation comes from
sottotitolo: Two derivations and the meaning of the coefficient
tipo: dimostrazione
livello: approfondisci
minuti: 45
luogo: raro:cristalli
concetti: Nernst equation; Gibbs energy and electrochemistry; Faraday constant; electromotive force; standard reduction potential
fonti: W. Nernst, Die elektromotorische Wirksamkeit der Ionen, Zeitschrift für physikalische Chemie 4 (1889) 129-181; P. Atkins, J. de Paula, Physical Chemistry, 11th edition, Oxford University Press, 2018, chapter 6C; R. H. Petrucci et al., General Chemistry, 11th edition, Pearson, 2017, section 20-5; A. J. Bard, L. R. Faulkner, Electrochemical Methods, 2nd edition, Wiley, 2001, chapter 2; Book of the galaxy, chapter “Oxidation, reduction and electrochemistry”, section “The Nernst equation”
---

## The thermodynamic derivation {#termodinamica}

The shortest way starts from two relations already established on the previous planets.

The first links the Gibbs energy to the reaction quotient:

$$\Delta G = \Delta G^\circ + RT\ln Q .$$

The second links the Gibbs energy to the potential, and is the one that the chapter introduced:

$$\Delta G = -nFE, \qquad \Delta G^\circ = -nFE^\circ .$$

Substituting the second into the first:

$$-nFE = -nFE^\circ + RT\ln Q ,$$

and dividing everything by $-nF$:

$$E = E^\circ - \frac{RT}{nF}\ln Q .$$

The derivation takes up three lines, and its physical content lies entirely in the relation $\Delta G = -nFE$, that is, in the identification of the electrical work with the maximum work other than volume work.

## Why the electrical work is the maximum work {#massimo}

The step deserves to be justified, because it is the point at which thermodynamics enters electrochemistry.

The change in Gibbs energy of a process at constant temperature and pressure equals, with its sign changed, the maximum work that the process can do beyond that of expansion. The result is a theorem of thermodynamics, proved on the planet of thermochemistry.

In a galvanic cell, the work other than volume work is the electrical work: the charge $nF$ is carried across a potential difference $E$, and the work is the product.

The condition of maximum requires that the process be reversible, that is, that the current be infinitesimal. This explains why the electromotive force is measured at zero current, with a high-impedance voltmeter: at finite current, part of the work is dissipated in the resistances and in the overpotentials, and the voltage measured is smaller.

The electrode notebook gives the practical consequence: the open-circuit voltage of a cell is a thermodynamic quantity, the one under load is something else.

## The coefficient {#coefficiente}

The coefficient $RT/(nF)$ deserves attention, because its numerical value recurs throughout the chapter.

At 298.15 kelvins, $RT/F = 8.314 \times 298.15/96{,}485 = 0.02569$ volts. Multiplying by $\ln 10 = 2.303$ to pass to decimal logarithms one obtains 0.05916 volts, which is rounded to 0.0592.

The number has a direct physical meaning: it is the change in potential that corresponds to a factor of ten in the quotient, for one electron exchanged. For two electrons it is half, 0.0296 volts per decade.

The dependence on temperature is linear: at 273 kelvins the coefficient is 0.0542 volts, at 323 kelvins 0.0641. On {{pianeta}}, where the mean temperature is {{Tc|1}} degrees, the correct value is 0.0571 volts per decade, that is, three and a half per cent less than the one tabulated at twenty-five degrees.

The notebook prescribes using the value corrected for temperature in all precision measurements, and stating the temperature beside every potential reported.

## The derivation from the interfaces {#interfacce}

The second derivation starts from the equilibrium at the interface between metal and solution, and is the one that Walther Nernst followed in 1889.

A metal immersed in a solution of one of its own ions exchanges atoms with it in both directions: atoms that are oxidised and pass into solution, ions that are reduced and are deposited. At equilibrium the two rates become equal.

The passage of a charged ion from the solution to the metal requires work against the potential difference that has been established at the interface, and the condition of equilibrium requires that the electrochemical potential of the ion be equal in the two phases.

The electrochemical potential is the sum of the chemical potential and of the electrical term:

$$\tilde{\mu} = \mu^\circ + RT\ln a + zF\phi .$$

By imposing equality in the two phases and solving for the potential difference one obtains the Nernst equation, in the form for the single half-reaction.

The derivation is more laborious and says something more: it shows that the potential is a property of the interface, determined by the local equilibrium, and this explains why the potential of an electrode depends neither on its area nor on the quantity of metal.

## What the derivation does not cover {#tace}

Two limits have to be noted, and the module on the limits takes them up again.

The first concerns the current. The equation describes the condition of equilibrium, that is, the situation at zero current. When the current flows, the interface is away from equilibrium and the potential departs from the Nernst value by an amount called overpotential, which the equation does not predict.

The second concerns the couples that do not reach equilibrium. Some half-reactions are so slow that the electrode never reaches equilibrium with them, and the potential measured is determined by another couple present in solution, often dissolved oxygen. The potential of a platinum electrode in aerated water is about 0.8 volts, and it comes from the oxygen instead of from whatever one wanted to measure.

## Questions {#esercizi}

::: esercizio The coefficient [base]
What is the Nernst coefficient, in volts per decade, for a three-electron half-reaction at 25 degrees?
>>> soluzione
$0.0592/3 = 0.0197$ volts per decade.
:::

::: esercizio The open-circuit voltage [medio]
Why is the electromotive force measured at zero current?
>>> soluzione
Because the relation $\Delta G = -nFE$ holds for the maximum work, which requires a reversible process, that is, an infinitesimal current. At finite current part of the work is dissipated and the voltage measured is smaller than the thermodynamic one.
:::

::: esercizio The area that does not count [avanzato]
Why does the potential of an electrode not depend on its area?
>>> soluzione
Because it is determined by the local equilibrium at the interface between metal and solution, that is, by an intensive condition. The area determines the current that the electrode can carry, while the potential to which it settles stays the same.
:::

::: esercizio The correction for temperature [avanzato]
At {{Tc|1}} degrees, what is the Nernst coefficient for one electron, and by how much does it differ from the value at 25 degrees?
>>> soluzione
At {{T|1}} kelvins it is $2.303 \times 8.314 \times {{T|1}}/96{,}485 = 0.0571$ volts per decade, that is, 3.5 per cent less than the 0.0592 volts tabulated at 298 kelvins.
:::

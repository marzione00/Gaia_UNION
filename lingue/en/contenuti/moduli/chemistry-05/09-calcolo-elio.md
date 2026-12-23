---
id: m09
titolo: The calculation for helium
sottotitolo: Estimating the energy of the helium atom with the variational principle, obtaining an effective charge from the calculation and putting it to the test on ions with two electrons
tipo: dimostrazione
livello: approfondisci
minuti: 50
luogo: sito:abbandonato
concetti: orbital approximation; effective nuclear charge and Slater's rules; screening and penetration; ionisation energy
fonti: E. A. Hylleraas, Neue Berechnung der Energie des Heliums im Grundzustande, sowie des tiefsten Terms von Ortho-Helium, Zeitschrift für Physik 54 (1929) 347-366; P. W. Atkins, R. Friedman, Molecular Quantum Mechanics, 5th edition, Oxford University Press, 2011, chapter 7; A. Kramida, Yu. Ralchenko, J. Reader and NIST ASD Team, NIST Atomic Spectra Database, version 5, ionisation energies; Book of the galaxy, chapter “Periodicity and effective charge”, box “An estimate for helium”
---
## What we want to prove {#obiettivo}

In an abandoned storehouse near {{colonia}}, which the school uses as a classroom for lessons in the field, Matías Lagos writes the day’s aim on the blackboard. For the helium atom, with two electrons, there is no exact solution. But its energy can be estimated with a method that uses only the wave functions of hydrogen and one simple idea, and the calculation produces an effective nuclear charge by itself. We want to show that the estimate is close to the measured value, that the effective charge that comes out almost coincides with that of Slater’s rules, and where the method stops working.

## First attempt: ignoring the repulsion {#senza}

If the two electrons of helium did not repel each other, each would behave like the single electron of an ion with nuclear charge $Z = 2$, with energy $-13.6\un{eV} \times Z^2 = -54.4$ electronvolts. The total energy would be $-108.8$ electronvolts. The experimental value is obtained by adding the two ionisation energies of helium, 24.59 and 54.42 electronvolts, and changing sign: $-79.01$ electronvolts. The first attempt is off by 38 per cent. The repulsion between the electrons counts, and a great deal.

## The variational principle {#variazionale}

The variational method offers a better road. Its statement is simple: whatever trial wave function is chosen, the average energy calculated with it is greater than or equal to the true energy of the ground state. If the trial function contains an adjustable parameter, it is best to choose the value of the parameter that makes the energy smallest: this gives the best possible estimate with that form of function.

As the trial function one chooses the product of two hydrogen-like $1s$ orbitals, one per electron, with a charge $\zeta$ in place of $Z$. The physical idea is clear: each electron sees the nucleus partly screened by the other, and the charge $\zeta$ represents precisely that screening, to be determined by the calculation.

## The energy as a function of $\zeta$ {#funzione}

It is convenient to use as unit of energy the hartree, which is 27.211 electronvolts, twice the ionisation energy of hydrogen. In these units an electron in a $1s$ orbital of charge $\zeta$ has an average kinetic energy $\zeta^2/2$ and an average inverse distance from the nucleus $\langle 1/r\rangle = \zeta$. The average energy of the two electrons contains three terms: the kinetic energy, $2 \times \zeta^2/2$; the attraction towards the nucleus of real charge $Z$, $2 \times (-Z\zeta)$; the average repulsion between the two electrons, which a classic integral of the theory gives as $\tfrac58\zeta$. In all

$$E(\zeta) = \zeta^2 - 2Z\zeta + \frac58\,\zeta.$$

## Where the repulsion term comes from {#repulsione}

The third term deserves a comment. If each electron is pictured as a spherical cloud of charge distributed according to the $1s$ orbital, the repulsion between the two clouds is calculated like that between two charge distributions in classical physics, and the result is precisely $\tfrac58\zeta$ hartrees. The attraction of one electron towards the nucleus is $Z\zeta$: the comparison says that, on average, the two electrons repel each other with a strength a little over half that with which each is attracted by a unit charge placed at the nucleus. The electrons are often on opposite sides of the nucleus, and the distance between them is on average greater than the distance of each from the centre. But the estimate treats the two clouds as independent: it is here that the correlation between the positions of the two electrons is missing.

## The minimum {#minimo}

Setting the derivative with respect to $\zeta$ equal to zero one finds

$$2\zeta - 2Z + \frac58 = 0\qquad\Longrightarrow\qquad \zeta = Z - \frac{5}{16}.$$

Substituting in the expression for the energy gives $E = -\zeta^2$ hartrees. For helium, $\zeta = 2 - 0.3125 = 1.6875$, and the energy is $-2.848$ hartrees, that is, $-77.49$ electronvolts. The error with respect to the experimental value falls from 38 per cent to less than 2. A wave function built from the orbitals of hydrogen, with a single well-chosen parameter, describes the helium atom almost correctly.

## The effective charge that comes out of the calculation {#zeff}

The result contains a surprise. The optimal value $\zeta = Z - 0.3125$ says that each electron sees the nucleus as if its charge were reduced by about three tenths of a unit by the other electron. Slater’s rules, obtained in 1930 from spectra and from the sizes of atoms, assign to a $1s$ electron that screens another precisely the contribution 0.30. Two independent roads, a variational calculation and a set of empirical rules, lead to the same number: the effective charge is less arbitrary than it seems.

The small value of the screening also has a meaning. Two electrons in the same orbital are on average at the same distance from the nucleus, and each spends about half the time closer to the nucleus than the other: they screen each other little. It is the same reason why, along a period, the electrons of the same shell screen one another by only a fraction of a charge, and the effective charge grows.

## Ions with two electrons {#ioni}

The formula applies to all ions with two electrons. For the lithium ion $\mathrm{Li^+}$, with $Z = 3$, it gives $\zeta = 2.6875$ and an energy of $-196.5$ electronvolts, against the $-198.1$ measured: the error falls below one per cent. For the beryllium ion $\mathrm{Be^{2+}}$ the error is 0.4 per cent. The approximation improves as the nuclear charge grows, because the attraction of the nucleus dominates more and more over the repulsion between the electrons, and the part treated approximately weighs less and less.

For the hydride ion $\mathrm{H^-}$, with $Z = 1$, the calculation fails in an instructive way. It gives $\zeta = 0.6875$ and an energy of $-12.86$ electronvolts, higher than the $-13.61$ of a hydrogen atom with a free electron far away: the method predicts that the hydride ion does not exist. But the hydride ion does exist, bound by about 0.75 electronvolts, and is important in many compounds of the metals. The calculation neglects one effect: the two electrons avoid each other instant by instant, one close to the nucleus when the other is far away. This correlation between their positions is worth about one electronvolt, little for helium, decisive for the hydride ion.

## What stays outside {#correlazione}

In 1929 Egil Hylleraas introduced the distance between the two electrons into the trial function, and obtained the energy of helium with an error of a few parts in ten thousand. Today calculations of the same kind, with thousands of terms, reproduce the energy of helium with more figures than can be measured. The method is the same as on the blackboard: a trial function, a variational principle, a minimum. Only the richness of the function and the power of the computers have changed.

## Questions {#esercizi}

::: esercizio The beryllium ion [medio]
Calculate $\zeta$ and the estimated energy of the ion $\mathrm{Be^{2+}}$, with $Z = 4$, in hartrees and in electronvolts. Compare it with the experimental value, $-371.6$ electronvolts.
>>> soluzione
$\zeta = 4 - 0.3125 = 3.6875$; $E = -\zeta^2 \approx -13.60$ hartrees, that is, about $-370.0$ electronvolts: the error is 0.4 per cent.
:::

::: esercizio The first ionisation of helium [avanzato]
Use the variational estimate to calculate the first ionisation energy of helium, knowing that the ion $\mathrm{He^+}$ has energy $-54.4$ electronvolts. Compare it with the measured value, 24.59 electronvolts.
>>> soluzione
$I_1 = -54.4 - (-77.49) \approx 23.1$ electronvolts, about 6 per cent less than the measured value: a small error on the total energy becomes larger on a difference.
:::

---
id: m20
titolo: Problems
sottotitolo: Sixteen problems on three levels, from Lewis structures to formal charges, from bond enthalpies to infrared spectra, from the Morse function to molecular orbitals and to the oxygen plant of {{colonia}}
tipo: problemi
livello: applica
minuti: 90
luogo: base
concetti: Lewis structures; formal charge; resonance and delocalisation; multiple bonds and bond order; polar covalent bond and dipole moment; bond enthalpies and enthalpies of reaction; Morse function and molecular vibration; dissociation energy and zero-point energy; molecular orbitals and bond order; paramagnetism of oxygen; orders of magnitude
fonti: original problems written for this planet; thermochemical data from M. W. Chase Jr., NIST-JANAF Thermochemical Tables, 4th edition, 1998; spectroscopic constants from K. P. Huber, G. Herzberg, Constants of Diatomic Molecules, Van Nostrand Reinhold, 1979; Book of the galaxy, chapter “Covalent bonding and bond energy”, exercises
---
## The data {#dati}

Average bond enthalpies, in kilojoules per mole: H–H 436; C–H 413; C–C 348; C=C 614; C–O 358; C=O in carbon dioxide 799; O–H 463; O=O 498; N≡N 945; F–F 158; H–F 567; Cl–Cl 242; H–Cl 431. Pauling electronegativities: H 2.20; C 2.55; N 3.04; O 3.44; F 3.98; Cl 3.16; Br 2.96; I 2.66. Faraday constant 96,485 coulombs per mole; one debye is $3.336\cdot10^{-30}$ coulomb metres; a wavenumber of one inverse centimetre corresponds to 0.01196 kilojoules per mole; the energy of a mole of photons is $119{,}627/\lambda$ kilojoules per mole with $\lambda$ in nanometres.

## How to proceed {#procedere}

For a Lewis structure it is best first to count the valence electrons, connect the atoms with single bonds, complete the octets of the outer atoms and only at the end move lone pairs into multiple bonds if the central atom is left with fewer than eight electrons. Formal charges help in choosing between different structures: the preferable one has small charges and the negative charges on the more electronegative atoms. For estimates with bond enthalpies, the sign should be checked at the end: a reaction that forms stronger bonds than those it breaks releases energy, and the result is negative.

For the molecular orbitals of the diatomic molecules of the second period it is worth remembering the filling order. After the two sigma orbitals formed from the $2s$ orbitals, bonding and antibonding, come the orbitals formed from the $2p$ orbitals: up to nitrogen the two bonding pi orbitals lie below the bonding sigma orbital, from oxygen on the order is reversed. In both cases there follow the two antibonding pi orbitals and finally the antibonding sigma orbital. The bond order is calculated by counting the electrons in the bonding and in the antibonding orbitals, and the unpaired electrons are found by filling orbitals of the same energy one at a time, with parallel spins, before pairing them.

Two order-of-magnitude checks help. Reaction enthalpies per mole of fuel lie between a few hundred and a few thousand kilojoules; vibration frequencies lie between a few hundred and about 4400 wavenumbers, the highest value, that of molecular hydrogen.

## Basic level {#base}

::: esercizio Counting the electrons [base]
Count the valence electrons and give the number of bonds and of lone pairs in the Lewis structures of $\mathrm{HCN}$, $\mathrm{CO_2}$ and $\mathrm{H_2CO}$.
>>> soluzione
$\mathrm{HCN}$: 10 electrons, a single bond between hydrogen and carbon, a triple bond between carbon and nitrogen, one lone pair on the nitrogen. $\mathrm{CO_2}$: 16 electrons, two double bonds, two lone pairs on each oxygen. $\mathrm{H_2CO}$: 12 electrons, two single bonds between carbon and hydrogen, a double bond between carbon and oxygen, two lone pairs on the oxygen.
:::

::: esercizio The charges of the monoxide [base]
Carbon monoxide has a triple bond and one lone pair on each atom. Calculate the formal charges.
>>> soluzione
Carbon: $4 - 2 - 3 = -1$. Oxygen: $6 - 2 - 3 = +1$. The negative formal charge is on the less electronegative atom, and this is one of the reasons why the dipole moment of carbon monoxide is tiny.
:::

::: esercizio From polarity to order [base]
Arrange in order of increasing polarity the bonds H–I, H–Br, H–Cl and H–F, using the differences in electronegativity.
>>> soluzione
The differences are 0.46, 0.76, 0.96 and 1.78: H–I, H–Br, H–Cl, H–F.
:::

::: esercizio The colour that breaks chlorine [base]
What is the maximum wavelength of a photon able to break the bond of molecular chlorine?
>>> soluzione
$\lambda = 119{,}627/242 \approx 494$ nanometres, in the blue-green. This is why a mixture of hydrogen and chlorine can explode in blue or ultraviolet light.
:::

::: esercizio Fluorine and hydrogen [base]
Estimate with bond enthalpies the energy of the reaction $\mathrm{H_2} + \mathrm{F_2} \rightarrow 2\,\mathrm{HF}$.
>>> soluzione
Bonds broken: $436 + 158 = 594$; bonds formed: $2 \times 567 = 1134$. The reaction releases about 540 kilojoules; the measured value is 547.
:::

::: esercizio Three diatomic molecules [base]
With the molecular orbitals of the second period, calculate the bond order of $\mathrm{B_2}$, $\mathrm{C_2}$ and $\mathrm{Ne_2}$, and say which molecule does not exist.
>>> soluzione
$\mathrm{B_2}$, six valence electrons, order 1, with two unpaired electrons in the pi orbitals; $\mathrm{C_2}$, eight electrons, order 2; $\mathrm{Ne_2}$, sixteen electrons, order 0: the molecule does not form.
:::

## Intermediate level {#medio}

::: esercizio The carbonate ion [medio]
Write the resonance structures of the carbonate ion, $\mathrm{CO_3^{2-}}$, and calculate the order of each bond between carbon and oxygen and the average charge on each oxygen.
>>> soluzione
Three equivalent structures, each with one double bond and two single ones; the two oxygens with the single bond carry formal charge $-1$. The average order is $4/3$ and the average charge $-2/3$ per oxygen.
:::

::: esercizio Ionic character [medio]
Hydrogen chloride has a dipole moment of 1.08 debyes and a bond length of 1.27 angstroms. What fraction of the elementary charge does each atom carry?
>>> soluzione
$q = \mu/d = 1.08 \times 3.336\cdot10^{-30}/1.27\cdot10^{-10} \approx 2.84\cdot10^{-20}$ coulombs, that is, about 0.18 elementary charges: the bond is about one sixth ionic.
:::

::: esercizio Deuterium [medio]
A bond between carbon and hydrogen vibrates at 3000 per centimetre. At what wavenumber does the bond between carbon and deuterium vibrate, for the same force constant?
>>> soluzione
The wavenumber is inversely proportional to the square root of the reduced mass: $12/13 \approx 0.923$ and $24/14 \approx 1.714$. The new value is $3000\sqrt{0.923/1.714} \approx 2200$ per centimetre.
:::

::: esercizio The zero-point energy [medio]
Hydrogen chloride vibrates at 2886 per centimetre and has a dissociation energy of 427 kilojoules per mole. Calculate the zero-point energy and the depth of the well.
>>> soluzione
The zero-point energy is $\tfrac12 \times 2886 \times 0.011\,96 \approx 17.3$ kilojoules per mole; the depth of the well is about $427 + 17 = 444$.
:::

::: esercizio The combustion of ethylene [medio]
Estimate with bond enthalpies the energy of the reaction $\mathrm{C_2H_4} + 3\,\mathrm{O_2} \rightarrow 2\,\mathrm{CO_2} + 2\,\mathrm{H_2O}$ in the gas phase.
>>> soluzione
Bonds broken: $614 + 4 \times 413 + 3 \times 498 = 3760$; bonds formed: $4 \times 799 + 4 \times 463 = 5048$. The estimate is about $-1288$ kilojoules per mole; the value from the enthalpies of formation is $-1323$.
:::

::: esercizio The plant’s cell [medio]
How much electric charge is needed to produce one kilogram of oxygen by electrolysis of water, and how much energy does a cell working at 1.8 volts consume?
>>> soluzione
One kilogram of oxygen is 31.25 moles of $\mathrm{O_2}$, and each requires four moles of electrons: 125 moles, that is, $1.21\cdot10^7$ coulombs. At 1.8 volts it takes about 21.7 megajoules, 6.0 kilowatt-hours, against a thermodynamic minimum of about 15 megajoules.
:::

## Advanced level {#avanzato}

::: esercizio From Morse to the spring [avanzato]
For molecular hydrogen the Morse function has $D_e = 4.75$ electronvolts and $a = 1.94$ per angstrom. Calculate the force constant $k = 2D_e a^2$ and the vibration wavenumber.
>>> soluzione
$k = 2 \times 7.61\cdot10^{-19} \times (1.94\cdot10^{10})^2 \approx 573$ newtons per metre. With a reduced mass of $8.37\cdot10^{-28}$ kilograms, $\tilde\nu \approx 4390$ per centimetre, very close to the measured value of about 4400.
:::

::: esercizio A different reducing agent [avanzato]
With the enthalpies of formation, $-1239.2$ for ilmenite, $-944.0$ for titanium dioxide, $-110.5$ for carbon monoxide and $-393.5$ for carbon dioxide, calculate the enthalpy of the reaction $\mathrm{FeTiO_3} + \mathrm{CO} \rightarrow \mathrm{Fe} + \mathrm{TiO_2} + \mathrm{CO_2}$ and compare it with the reduction with hydrogen.
>>> soluzione
$\Delta H = (-944.0 - 393.5) - (-1239.2 - 110.5) \approx +12$ kilojoules per mole, less than the 53 of the reduction with hydrogen. The carbon, however, stays bound to the oxygen in the carbon dioxide, which has to be reduced again in order to recycle it.
:::

::: esercizio Removing an electron [avanzato]
On ionising molecular nitrogen the bond is weakened, on ionising molecular oxygen it is strengthened. Explain the difference with molecular orbitals and predict the bond orders of $\mathrm{N_2^+}$ and $\mathrm{O_2^+}$.
>>> soluzione
The outermost electron of nitrogen occupies a bonding orbital: removing it lowers the order from 3 to 2.5. That of oxygen occupies an antibonding pi orbital: removing it raises the order from 2 to 2.5. The measured dissociation energies confirm it: about 945 and 841 kilojoules per mole for nitrogen and its ion, about 498 and 643 for oxygen and its ion.
:::

::: esercizio The shuttle’s tank [avanzato]
A shuttle takes on 2000 kilograms of liquid hydrogen and oxygen in the ratio of 5.9 kilograms of oxygen per kilogram of hydrogen. How much chemical energy can the combustion release, if every mole of gaseous water formed releases 241.8 kilojoules?
>>> soluzione
The oxygen is $2000 \times 5.9/6.9 \approx 1710$ kilograms, that is, about 53,400 moles of $\mathrm{O_2}$, which form about 106,900 moles of water with the hydrogen in excess. The energy is about 25.8 gigajoules, a little less than the 26.8 of the stoichiometric mixture of the same mass.
:::

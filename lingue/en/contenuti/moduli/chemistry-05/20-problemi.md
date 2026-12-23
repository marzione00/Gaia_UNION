---
id: m20
titolo: Problems
sottotitolo: Fifteen problems on three levels, from Moseley’s law to the configurations of atoms and ions, from effective charge to the trends in radii, energies and electronegativity
tipo: problemi
livello: applica
minuti: 85
luogo: base
concetti: atomic number and Moseley's law; effective nuclear charge and Slater's rules; Aufbau principle and Madelung rule; Hund's rule; electron configurations of atoms; configurations of ions; paramagnetism and diamagnetism; atomic radius; ionic radius and isoelectronic series; lanthanide contraction; ionisation energy; successive ionisation energies; electron affinity; electronegativity; orders of magnitude
fonti: original problems written for this planet; ionisation energies and electron affinities from A. Kramida, Yu. Ralchenko, J. Reader and NIST ASD Team, NIST Atomic Spectra Database, version 5; ionic radii from R. D. Shannon, Acta Crystallographica A 32 (1976) 751-767; Book of the galaxy, chapter “Periodicity and effective charge”, exercises
---
## The data {#dati}

Moseley’s law for the $\mathrm{K}\alpha$ line: $E \simeq 10.2\un{eV}\,(Z-1)^2$. Energy of an electron in a hydrogen-like orbital: $E = -13.6\un{eV}\,Z_\mathrm{eff}^2/n^2$. Slater’s rules: 0.35 for every other electron in the same group, 0.30 in the $(1s)$ group; 0.85 for every electron of shell $n - 1$; 1.00 for every electron further in; for $d$ and $f$ electrons, 1.00 for all the electrons of the preceding groups. Spin-only moment: $\mu = \sqrt{n(n+2)}\,\mu_\mathrm{B}$. One electronvolt per atom corresponds to 96.485 kilojoules per mole; one hartree is 27.211 electronvolts.

## How to work {#metodo}

The problems on this planet almost always ask you to go from the position of an element in the table to its configuration, and from the configuration to its properties. It is always worth writing the complete configuration before answering, with the core of the preceding noble gas, and stating which electrons are valence electrons. For the ions of the transition metals, the electrons of the shell with the highest $n$ are removed first. When a problem asks for a comparison, it is worth asking whether the elements are in the same period, in the same group or in an isoelectronic series: each case has its own rule.

Two checks help. An effective charge for an outer electron is always between one and a few units; a value greater than the charge of the nucleus or less than one signals a counting mistake. Among successive ionisation energies the largest jump is always a single one, and its place tells the number of valence electrons.

## Basic level {#base}

::: esercizio An element from X-rays [base]
A sample emits a $\mathrm{K}\alpha$ line of 6.93 keV. Which element is it?
>>> soluzione
$Z - 1 \approx \sqrt{6930/10.2} \approx 26.1$, hence $Z = 27$: cobalt.
:::

::: esercizio Three configurations [base]
Write the configurations of phosphorus, titanium and bromine, and count the unpaired electrons.
>>> soluzione
Phosphorus $[\mathrm{Ne}]\,3s^2\,3p^3$, three unpaired. Titanium $[\mathrm{Ar}]\,3d^2\,4s^2$, two unpaired. Bromine $[\mathrm{Ar}]\,3d^{10}\,4s^2\,4p^5$, one unpaired.
:::

::: esercizio Slater for sulfur [base]
Calculate with Slater’s rules the effective charge of a $3p$ electron of sulfur.
>>> soluzione
The other five electrons of the third shell give 1.75, the eight of the second 6.80, the two of the first 2.00: $S = 10.55$ and $Z_\mathrm{eff} = 16 - 10.55 = 5.45$.
:::

::: esercizio Four radii [base]
Arrange sodium, magnesium, potassium and chlorine in order of increasing atomic radius.
>>> soluzione
Chlorine < magnesium < sodium < potassium: in the third period the radius decreases to the right, and potassium has one more shell.
:::

::: esercizio The nickel ion [base]
Write the configuration of the ion $\mathrm{Ni^{2+}}$ and predict its spin-only magnetic moment.
>>> soluzione
Nickel is $[\mathrm{Ar}]\,3d^8\,4s^2$; the ion loses the two $4s$ electrons and is $[\mathrm{Ar}]\,3d^8$, with two unpaired electrons and a moment of about 2.83 Bohr magnetons.
:::

## Intermediate level {#medio}

::: esercizio The charge of potassium [medio]
The first ionisation energy of potassium is 4.34 electronvolts. Obtain the effective charge of the $4s$ electron with the hydrogen-like formula and compare it with Slater’s estimate, 2.20.
>>> soluzione
$Z_\mathrm{eff} = 4\sqrt{4.34/13.6} \approx 2.26$, close to Slater’s estimate.
:::

::: esercizio An element of the third period [medio]
An element of the third period has ionisation energies 738, 1451, 7733 and 10,543 kilojoules per mole. Which element is it? Which ion does it form?
>>> soluzione
The jump falls between the second and third energies: two valence electrons, group 2. It is magnesium, which forms $\mathrm{Mg^{2+}}$.
:::

::: esercizio The neon series [medio]
Arrange in order of decreasing radius the ions $\mathrm{N^{3-}}$, $\mathrm{O^{2-}}$, $\mathrm{F^-}$, $\mathrm{Na^+}$ and $\mathrm{Mg^{2+}}$, and explain why they all have the configuration of neon.
>>> soluzione
They all have ten electrons, $1s^2\,2s^2\,2p^6$. The radius decreases as the nuclear charge grows: $\mathrm{N^{3-}} > \mathrm{O^{2-}} > \mathrm{F^-} > \mathrm{Na^+} > \mathrm{Mg^{2+}}$.
:::

::: esercizio Two magnetic moments [medio]
Predict the spin-only magnetic moment of the ions $\mathrm{Mn^{3+}}$ and $\mathrm{Zn^{2+}}$. Which of the two is diamagnetic?
>>> soluzione
$\mathrm{Mn^{3+}}$ is $[\mathrm{Ar}]\,3d^4$, with four unpaired electrons and about 4.90 Bohr magnetons. $\mathrm{Zn^{2+}}$ is $[\mathrm{Ar}]\,3d^{10}$, with all its electrons paired: it is diamagnetic.
:::

::: esercizio Gaseous ions [medio]
Calculate the energy needed to turn a mole of potassium atoms and one of fluorine atoms, gaseous, into gaseous ions $\mathrm{K^+}$ and $\mathrm{F^-}$ far apart, knowing that the ionisation energy of potassium is 419 kilojoules per mole and the electron affinity of fluorine 328. Compare it with that of the sodium and chlorine pair, 147.
>>> soluzione
$419 - 328 = 91$ kilojoules per mole: less than the sodium and chlorine pair, because potassium gives up its electron more easily than sodium, even though fluorine takes it in less willingly than chlorine.
:::

## Advanced level {#avanzato}

::: esercizio Mulliken for oxygen [avanzato]
Oxygen has an ionisation energy of 13.62 electronvolts and an electron affinity of 1.46. Calculate its Mulliken electronegativity and compare it with that of fluorine, 10.41.
>>> soluzione
$(13.62 + 1.46)/2 \approx 7.54$ electronvolts, less than fluorine, in the same order as on Pauling’s scale, 3.44 against 3.98.
:::

::: esercizio The ionisation of the lithium ion [avanzato]
With the variational estimate, the ion $\mathrm{Li^+}$ has energy $-(3 - 5/16)^2$ hartrees. The ion $\mathrm{Li^{2+}}$, with a single electron, has energy $-13.6 \times 9$ electronvolts. Estimate the second ionisation energy of lithium and compare it with the measured value, 75.64 electronvolts.
>>> soluzione
$\mathrm{Li^+}$: $-7.223$ hartrees, that is, about $-196.5$ electronvolts; $\mathrm{Li^{2+}}$: $-122.4$ electronvolts. The difference is about 74.1 electronvolts, 2 per cent less than the measured value.
:::

::: esercizio Moseley for molybdenum [avanzato]
Calculate with Moseley’s law the energy of the $\mathrm{K}\alpha$ line of molybdenum, $Z = 42$, and compare it with the measured value, 17.48 keV. How does the deviation change with respect to copper, where it is 0.6 per cent?
>>> soluzione
$10.2 \times 41^2 \approx 17.15$ keV, 1.9 per cent less than the measured value. The deviation grows with $Z$, because the real screening and relativistic effects move away from the assumptions of the model.
:::

::: esercizio The contraction [avanzato]
Suppose that the radius of the trivalent ions decreases uniformly from lanthanum, 103 picometres, to lutetium, 86, in fourteen steps. Estimate the radius of the gadolinium ion, seven steps after lanthanum, and compare it with the tabulated value, 93.8.
>>> soluzione
Each step reduces the radius by about 1.21 picometres; after seven steps $103 - 8.5 \approx 94.5$ picometres, close to the tabulated value.
:::

::: esercizio Platinum [avanzato]
Estimate the speed of a $1s$ electron of platinum, $Z = 78$, as a fraction of the speed of light, and the relativistic factor $\gamma$. By what proportion does the radius of its orbital contract?
>>> soluzione
$v/c \approx 78/137 \approx 0.57$; $\gamma \approx 1.22$; the radius is reduced by the factor $1/\gamma$, that is, by about 18 per cent.
:::

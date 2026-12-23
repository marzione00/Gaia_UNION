---
id: m09
titolo: Where the van 't Hoff equation comes from
sottotitolo: Two derivations and their meaning
tipo: dimostrazione
livello: approfondisci
minuti: 45
luogo: sito:osservatorio
concetti: van 't Hoff equation; standard enthalpy of reaction; equilibrium constant; exothermic reaction; endothermic reaction
fonti: J. H. van ’t Hoff, Études de dynamique chimique, Frederik Muller, Amsterdam, 1884; P. Atkins, J. de Paula, Physical Chemistry, 11th edition, Oxford University Press, 2018, chapter 6B; R. H. Petrucci et al., General Chemistry, 11th edition, Pearson, 2017, section 13-5; M. W. Chase, NIST-JANAF Thermochemical Tables, 4th edition, 1998; Book of the galaxy, chapter “Disturbing the equilibrium”, section “The van ’t Hoff equation”
---

## The thermodynamic derivation {#termodinamica}

One starts from the two relations that the previous planet and the thermochemistry one established:

$$\Delta G^\circ = -RT\ln K, \qquad \Delta G^\circ = \Delta H^\circ - T\Delta S^\circ .$$

Equating them and dividing by $-RT$:

$$\ln K = -\frac{\Delta H^\circ}{RT} + \frac{\Delta S^\circ}{R} .$$

The expression already says everything. The logarithm of the constant is a linear function of the reciprocal of the temperature, with slope $-\Delta H^\circ/R$ and intercept $\Delta S^\circ/R$.

Differentiating with respect to temperature, on the assumption that enthalpy and entropy stay constant over the interval, one obtains the differential form:

$$\frac{\mathrm{d}\ln K}{\mathrm{d}T} = \frac{\Delta H^\circ}{RT^2} ,$$

and integrating between two temperatures the form used in calculations.

## What the intercept says {#intercetta}

The derivation supplies a result that the integrated form hides: the van ’t Hoff plot also gives the entropy of reaction, from the intercept.

The fact has a practical use. By measuring the constant at four or five temperatures one obtains together the standard enthalpy and entropy of the reaction, without a calorimeter. For many reactions in solution this is the most accurate route, and for slow reactions it is the only practicable one.

The intercept, however, requires an extrapolation as far as $1/T = 0$, that is, to infinite temperature, so its uncertainty is much greater than that of the slope. Ingrid Solberg prescribes that the entropy be reported with one significant figure fewer than the enthalpy, and that the interval of temperatures over which the line was drawn be stated.

## The kinetic derivation {#cinetica}

The second derivation starts from the relation between equilibrium constant and rate constants, established on the previous planet, and from the Arrhenius equation of the temperature planet.

One has $K = k_d/k_i$, with

$$k_d = A_d \exp\!\left(-\frac{E_d}{RT}\right), \qquad k_i = A_i \exp\!\left(-\frac{E_i}{RT}\right) .$$

The ratio is

$$K = \frac{A_d}{A_i}\exp\!\left(-\frac{E_d - E_i}{RT}\right) ,$$

and by comparison with the thermodynamic form $E_d - E_i$ is identified with the enthalpy of reaction, and the ratio of the pre-exponential factors with the exponential of the entropy of reaction divided by $R$.

The result has an immediate geometrical content. The difference between the forward barrier and the reverse one is the drop between reactants and products, that is, the enthalpy of reaction. The energy profile along the reaction path shows the three quantities together: two heights from the top to the two valleys, and the drop between the valleys.

## Why the two derivations agree {#accordo}

The agreement is not obvious and deserves a comment, because the two derivations start from different assumptions.

The thermodynamic one assumes nothing about the mechanism, and holds for any reaction, elementary or in several steps. The kinetic one assumes that the reaction is elementary in both directions, and is extended to complex mechanisms by way of detailed balance.

The agreement follows from the fact that enthalpy is a state function: the drop between reactants and products does not depend on the path followed, so the difference between the barriers of any mechanism must coincide with the enthalpy of reaction.

Kwame Adjei has the students verify it on a two-step mechanism, as an exercise. The sum of the differences between the barriers of the single steps must give the overall enthalpy, and the calculation comes out by construction because the intermediates cancel.

## The limit of the assumption {#limite}

The integration of the equation presupposes that the enthalpy of reaction stays constant over the interval of temperatures, and the check is made with Kirchhoff’s law:

$$\Delta H^\circ(T_2) = \Delta H^\circ(T_1) + \Delta C_p\,(T_2 - T_1) .$$

For the synthesis of ammonia the difference in heat capacity is about minus 25 joules per mole per kelvin, so between 600 and 800 kelvins the enthalpy changes by 5 kilojoules per mole out of 92, that is, by five per cent. The correction is of the order of the experimental uncertainty, and for larger intervals it should be made.

The notebook gives the rule that the station applies: up to an interval of a hundred degrees one integrates with constant enthalpy, beyond that one uses the corrected form, and above three hundred degrees one measures again.

## A numerical check {#controllo}

The derivation is checked on the data, and the check is an exercise that Kwame assigns every year.

For the dimerisation of nitrogen dioxide, the forward rate constant at 25 degrees is $4.5\times10^{8}$ litres per mole per second, and that of the dissociation of the dimer $2.1\times10^{6}$ per second. The ratio is $2.1\times10^{2}$ litres per mole, which is the equilibrium constant measured at that temperature.

The activation energies measured are 2 kilojoules per mole for the dimerisation, which is practically without a barrier, and 59 for the dissociation. The difference is minus 57 kilojoules per mole, in agreement with the tabulated enthalpy of reaction of minus 57.2.

The agreement is the content of the kinetic derivation, verified on two independent measurements: the rate constants on one side, the enthalpies of formation on the other.

The case is also instructive for the shape of the profile. A forward barrier of almost zero means that two dioxide molecules that meet with the right orientation bind without having to get over anything, and that the reverse reaction has instead to pay for the whole bond. It is the typical profile of a reaction of association between radicals.

## What the derivation does not give {#tace}

Two limits should be marked, and the notebook gives them beside the derivation.

The first concerns the pre-exponential factors. The derivation identifies them with the exponential of the entropy of reaction, and this holds for elementary reactions; for a mechanism in several steps the ratio of the factors also contains the constants of the intermediate steps, and the identification requires caution.

The second concerns the direction of the inference. From the rate constants one obtains the equilibrium constant, while the reverse path requires one more measurement, for example the relaxation time.

## Questions {#esercizi}

::: esercizio The linear form [base]
From the relation $\ln K = -\Delta H^\circ/(RT) + \Delta S^\circ/R$, what do the slope and the intercept of a graph of $\ln K$ against $1/T$ give?
>>> soluzione
The slope is $-\Delta H^\circ/R$, so it gives the standard enthalpy of reaction; the intercept is $\Delta S^\circ/R$ and gives the standard entropy.
:::

::: esercizio The less precise entropy [medio]
Why is the entropy obtained from the graph less precise than the enthalpy?
>>> soluzione
Because it requires extrapolating the line as far as $1/T = 0$, that is, very far from the data, while the slope is determined within the interval measured.
:::

::: esercizio The two barriers [avanzato]
Why does the difference between the forward and the reverse activation energy coincide with the enthalpy of reaction?
>>> soluzione
Because both are measured from the same top: the first from the valley of the reactants, the second from that of the products. Their difference is the drop between the two valleys, that is, the enthalpy of reaction, which is a state function.
:::

::: esercizio Kirchhoff’s correction [avanzato]
For the synthesis of ammonia, with $\Delta C_p = -25$ J/(mol·K), by how much does the enthalpy of reaction change between 600 and 800 kelvins?
>>> soluzione
$\Delta H^\circ$ changes by $-25 \times 200 = -5000$ joules per mole, that is, it becomes more negative by 5 kilojoules per mole out of 92, equal to five per cent.
:::

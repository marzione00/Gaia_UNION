---
id: m09
titolo: Where rotational lines come from
sottotitolo: From the quantisation of angular momentum to the spectrum
tipo: dimostrazione
livello: approfondisci
minuti: 50
luogo: raro:inselberg
concetti: rotational spectroscopy; spectral lines; molecular transitions; low-temperature chemistry
fonti: C. H. Townes, A. L. Schawlow, Microwave Spectroscopy, McGraw-Hill, 1955, chapters 1 and 4; P. Atkins, J. de Paula, Physical Chemistry, 11th edition, Oxford University Press, 2018, chapters 11 and 17; A. G. G. M. Tielens, The Physics and Chemistry of the Interstellar Medium, Cambridge University Press, 2005, chapters 4, 6 and 10; Book of the galaxy, chapter “Elements and molecules of life in space”, section “Recognising molecules from a distance”
---

## The rigid rotor {#rotatore}

Consider a diatomic molecule as two masses $m_1$ and $m_2$ at a fixed distance $r$, free to rotate about its own centre of mass.

The moment of inertia is

$$I = \mu r^2 , \qquad \mu = \frac{m_1 m_2}{m_1+m_2} ,$$

with $\mu$ the reduced mass.

The kinetic energy of rotation, as a function of the angular momentum $L$, is

$$E = \frac{L^2}{2I} .$$

## Quantisation {#quantizzazione}

Quantum mechanics requires the square of the angular momentum to take only the values

$$L^2 = J(J+1)\hbar^2 , \qquad J = 0, 1, 2, \dots$$

Substituting:

$$E_J = \frac{J(J+1)\hbar^2}{2I} = h c B\, J(J+1) ,$$

where the rotational constant, expressed in wavenumbers, is

$$B = \frac{h}{8\pi^2 c I} .$$

The levels move progressively further apart, because the difference between successive levels grows linearly with $J$.

$$E_J - E_{J-1} = hcB\left[J(J+1) - (J-1)J\right] = 2hcBJ .$$

## The allowed transitions {#permesse}

The selection rule for the pure rotational spectrum is $\Delta J = \pm 1$, and it requires the molecule to have a permanent dipole moment.

The second condition has an important consequence. Molecular hydrogen is symmetrical, so it has no dipole and no pure rotational spectrum.

The most abundant species in the universe therefore stays almost invisible in cold clouds, and for this reason carbon monoxide is used as a tracer.

The frequencies of the allowed lines are therefore

$$\nu_{J \to J-1} = 2cBJ ,$$

that is, a succession of equally spaced lines with spacing $2cB$.

## The distribution over the levels {#distribuzione}

The intensity of each line depends on how many molecules are in the starting level.

The relative population follows the Boltzmann distribution, multiplied by the degeneracy of the level, which is $2J+1$:

$$\frac{N_J}{N_0} = (2J+1)\,e^{-hcBJ(J+1)/k_BT} .$$

The product of a growing factor and a decreasing one gives a maximum, and the most populated level is found by differentiating:

$$J_{\max} \approx \sqrt{\frac{k_BT}{2hcB}} - \frac{1}{2} .$$

For carbon monoxide, with $B = 1.931$ cm⁻¹, at ten kelvins one obtains

$$J_{\max} = \sqrt{\frac{1.381\times10^{-23} \times 10}{2 \times 6.626\times10^{-34} \times 3\times10^{10} \times 1.931}} - 0.5 = \sqrt{1.80} - 0.5 = 0.84 ,$$

that is, the most populated level is $J = 1$.

The result explains why in cold clouds one observes above all the transition from $J=1$ to $J=0$, while in hot regions the higher transitions appear.

## Measuring the temperature {#temperatura}

The relation is used the other way round, and this is the most important application.

By measuring the intensities of two lines of the same molecule one obtains the ratio of the populations of the two levels, and from this the temperature:

$$T = \frac{hcB[J_2(J_2+1) - J_1(J_1+1)]}{k_B \ln\left[\frac{(2J_2+1)N_1}{(2J_1+1)N_2}\right]} .$$

The method is called the rotation diagram and supplies a temperature without any assumption about the distance or the quantity of matter.

The outpost’s antenna uses it as a reference measurement, and the register of lines gives the result for the nearby cloud: $11.4 \pm 0.6$ kelvins, from seven transitions of carbon monoxide and of its isotope with carbon-13.

## The non-rigid rotor correction {#nonrigido}

The model assumes the distance between the nuclei to be constant, and rotation lengthens it slightly by the centrifugal effect.

The correction adds a negative term:

$$E_J = hcB\,J(J+1) - hcD\,J^2(J+1)^2 ,$$

with $D$ the centrifugal distortion constant, typically $10^{-6}$ times $B$.

The effect is small for the first levels and grows with the fourth power of $J$, so it becomes measurable for the high transitions.

On the first line of carbon monoxide the correction is only a few parts per million, so the difference of 0.5 per cent found in the third module has another cause: the zero-point vibration, which on average lengthens the bond with respect to the equilibrium distance.

For identifications, centrifugal distortion is a resource: two molecules with similar rotational constants have different distortions, so their successions of lines diverge at high frequencies.

## Questions {#esercizi}

::: esercizio Invisible hydrogen [medio]
Why does molecular hydrogen have no pure rotational spectrum?
>>> soluzione
Because it is a symmetrical molecule, without a permanent dipole moment, which is the necessary condition for rotational transitions to be allowed.
:::

::: esercizio The levels that are not equally spaced [base]
Why do the rotational levels move apart as $J$ grows?
>>> soluzione
Because the energy is $hcBJ(J+1)$, so the difference between successive levels is $2hcBJ$, which grows linearly with $J$.
:::

::: esercizio The most populated level [avanzato]
Calculate $J_{\max}$ for carbon monoxide at 10 K, with $B = 1.931$ cm⁻¹.
>>> soluzione
$J_{\max} = \sqrt{k_BT/(2hcB)} - 1/2 = \sqrt{1.381\times10^{-22}/(7.68\times10^{-23})} - 0.5 = \sqrt{1.80} - 0.5 = 0.84$, so level 1.
:::

::: esercizio Distortion as a resource [avanzato]
Why does centrifugal distortion help to tell two similar molecules apart?
>>> soluzione
Because it grows with the fourth power of $J$ and depends on the stiffness of the bond, so two molecules with almost equal rotational constants have successions of lines that diverge progressively at high frequencies.
:::

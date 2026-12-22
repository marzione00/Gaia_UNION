---
id: m08
titolo: The flooded notes of the Neel outpost
sottotitolo: Seven frequent mistakes about oscillations and their consequences, found in the notebooks left in an outpost invaded by water; frequency and angular frequency, the maximum of the resonance, the quality factor with mixed units, the counting of the modes, the permanent dipole, the reading of the wave function and the superposition mistaken for a mixture
tipo: errore
livello: base
minuti: 30
luogo: sito:abbandonato
concetti: forced oscillations and resonance; peak width and quality factor; counting vibrational modes; infrared activity and derivative of the dipole; probability density and Born's rule; superposition of states and time phase
fonti: Matematica di base, course book, advanced topic P12 “Oscillazioni, molecole e quantizzazione”, paragraphs “Smorzamento e forza periodica”, “La larghezza del massimo”, “Coordinate interne e frequenze”, “Il dipolo seleziona le vibrazioni visibili nell’infrarosso” and “La fase temporale e l’interferenza fra stati”; the notebooks of the outpost and their content are invented
---
## Notebooks under the salt {#quaderni}

The Neel outpost was abandoned after a storm surge flooded its lower floors. The salt has ruined the systems, while many instruments have stayed where they were, and in a cupboard on the upper floor Clementina Bertolini found a pile of exercise books, with their pages stuck together and the lines partly faded. Whoever wrote them was studying oscillations, and among the correct calculations there appear some mistakes that Clementina knows well, because she finds them every year in the homework of the school of the colony {{colonia}}. She has decided to collect them in a list. For each she gives the symptom, that is the result that should arouse suspicion, the cause, and a check that allows it to be noticed before the work is handed in.

## First mistake: frequency in place of angular frequency {#pulsazione}

One page calculates the period of a floating platform as $1/\sqrt{k/m}$ and obtains 0.22 seconds, while the platform rocks in a little more than a second. The quantity $\sqrt{k/m}$ is an angular frequency, measured in radians per second; the frequency is obtained by dividing it by $2\pi$, and the period is $2\pi\sqrt{m/k}$. The quickest check is a comparison with experience: a difference of a factor of six should arouse suspicion. Clementina advises always writing the unit beside the symbol, radians per second for $\omega$ and hertz for $f$.

## Second mistake: the maximum always at the natural angular frequency {#massimo}

Another exercise states that the displacement of a forced oscillator is largest when the force has the natural angular frequency $\omega_0$. It is true for the amplitude of the velocity, and for the displacement only in the absence of friction. With damping the maximum of the displacement moves to $\sqrt{\omega_0^2-2\gamma^2}$, and disappears altogether if the friction is strong enough. The notebook used precisely a heavily damped oscillator, with a mass of one kilogram, a constant of 36 newtons per metre and a friction of 9 kilograms per second: the square of the friction, 81, exceeds $2mk=72$, and the forced displacement decreases as the angular frequency grows without any maximum. The notebook instead indicated a peak at 6 radians per second, which does not exist. The rule is always to ask which quantity’s maximum is being sought: displacement, velocity, power or charge.

## Third mistake: mixed units in the quality factor {#qualita}

A corroded page calculates the quality factor of a circuit by dividing the natural angular frequency, $1.58\cdot10^6$ radians per second, by the width of the peak measured in hertz, 4000. The result, about 400, is six times too large. Numerator and denominator must have the same unit: either frequency over width in hertz, or angular frequency over width in radians per second. With consistent units the factor is about 63, and coincides with $\tfrac1R\sqrt{L/C}$. A second check, independent of the units, consists in counting the free oscillations after the generator is switched off: in a time in which the amplitude is reduced by a factor $e$ the circuit completes about $Q/\pi$ of them, some twenty, and a quality factor of 400 would require more than a hundred.

## Fourth mistake: the modes of a linear molecule {#modi}

One exercise counts the vibrational modes of carbon dioxide as $3\cdot3-6=3$. The molecule is linear: rotations about the axis do not move the nuclei, and the modes are $3N-5=4$. The mistake is often accompanied by a second one: forgetting that the two bends have the same frequency and appear in the spectrum as a single band. Counting the bands and counting the modes are different operations, and the bands may be fewer than the modes.

## Fifth mistake: the permanent dipole as a criterion {#dipolo}

A sentence underlined twice says that carbon dioxide is transparent to infrared because the molecule does not have a permanent dipole. The spectrum of the Vapa station shows the opposite: two intense bands, at 667 and at 2349 waves per centimetre. The criterion for a fundamental concerns the derivative of the dipole with respect to the coordinate of the mode. The symmetric stretch leaves the dipole zero and is inactive; the antisymmetric stretch and the bends make it oscillate and absorb. Conversely, possessing a permanent dipole does not guarantee that every mode is active.

## Sixth mistake: the wave function as a probability {#born}

The last notebook writes that in the ground state of a box the probability of finding the particle at the point $x$ is $\sqrt{2/L}\sin(\pi x/L)$. These are two mistakes in one. The wave function can be negative or complex, and Born’s rule gives the meaning of probability density to its squared modulus. In addition, for a continuous variable the probability of a single point is zero, and only the probability of an interval makes sense, obtained by integrating the density. On the same page the density is drawn as the path of the particle bouncing between the walls: this reading too has to be discarded, because the density describes the distribution of the results of many measurements repeated on systems prepared in the same way.

## Seventh mistake: superposition and mixture {#miscela}

The last legible page treats a particle prepared in the superposition of the first two levels of the box, with equal coefficients, as if it were a particle that is half of the time in the first level and half in the second. For energy measurements the two descriptions give the same results: one half for each value. For position, however, they differ. In the superposition the density contains a cross term that depends on the relative phase of the two states and oscillates in time, moving the probability from one half of the box to the other; in the mixture the density is the mean of the two stationary densities and stays still. The check consists in calculating the density at two different instants.

Rosolino Landolfi, who leafed through the notebooks together with Clementina, notes that all seven mistakes have one trait in common: they arise from a formula remembered without the question it answers.

::: esercizio Find the mistake in the period [base]
A piece of homework calculates the frequency of a pendulum 1.0 metres long, with $g=10.4$ metres per second squared, as $\sqrt{g/\ell}\approx3.2$ hertz. Correct the result.
>>> soluzione
$\sqrt{g/\ell}\approx3.2$ is the angular frequency in radians per second. The frequency is $3.2/(2\pi)\approx0.51$ hertz and the period about 1.95 seconds.
:::

::: esercizio Bands and modes [base]
A linear molecule of four nuclei has two pairs of degenerate bends. How many modes does it possess, and how many distinct frequencies at most?
>>> soluzione
The modes are $3\cdot4-5=7$. Two degenerate pairs reduce the distinct frequencies to $7-2=5$ at most.
:::

::: esercizio An interval instead of a point [medio]
In the ground state of a box of length $L$, is the probability of finding the particle in the left half greater than, less than or equal to $1/2$? Justify it by symmetry and without calculating integrals.
>>> soluzione
The density $\frac2L\sin^2(\pi x/L)$ is symmetric with respect to the centre of the box, so the two halves have the same probability, that is $1/2$.
:::

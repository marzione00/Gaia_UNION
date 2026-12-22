---
id: m03
titolo: X-rays on the Lervel crystals
sottotitolo: An advanced chapter on diffraction, starting from a fragment of the great gypsum crystals examined with a portable diffractometer; phasors and interference, the sum of a row of scatterers, Bragg’s law, the reciprocal lattice, the structure factor with extinctions, the phase problem and the autocorrelation that remains accessible
tipo: capitolo
livello: approfondisci
minuti: 55
luogo: raro:cristalli
concetti: phasors, interference and beats; Bragg's law; reciprocal lattice and geometric sums; structure factor and phase problem; roots of unity and orthogonality; translations, phases and filters
fonti: Matematica di base, course book, advanced topic P09 “Onde, frequenze e ricostruzione”, paragraphs “Fasi che si accordano e traiettorie che ruotano”, “Dalla differenza di cammino alla legge di Bragg”, “Il reticolo reciproco e la somma geometrica” and “La cella elementare, le estinzioni e le fasi mancanti”, and problems AV-P09.05 and AV-P09.06; RRUFF Project, record of gypsum R060509, powder diffraction data calculated from the structure of P. F. Schofield, K. S. Knight and I. C. Stretton, American Mineralogist 81 (1996); the fragment and the measurement on the spot are invented
---
## Crystals in a cavity {#cristalli}

A few kilometres from the colony {{colonia}} erosion has opened a cavity in which gypsum crystals up to eight metres long have grown. They formed over hundreds of thousands of years in water saturated with calcium sulphate, at an almost constant temperature: below about 58 degrees gypsum is more stable than anhydrite, which dissolves slowly and gives up its sulphate to the crystals. Their flat faces already reveal, to the naked eye, the regular order of the atoms inside. Ernestina Malvezzi, a researcher at the outpost that studies the layers of the mesas, brings to the cavity a portable diffractometer, an instrument that sends X-rays onto a sample and measures in which directions they are scattered. Gelsomina Rapisarda and her class accompany her. Olindo Ceccarelli asks how distances of a few tenths of a billionth of a metre can be measured with an instrument the size of a suitcase. Gelsomina answers that the instrument measures angles, and that it is the phases of the waves scattered by the atoms that translate distances into angles: the calculation that links the two quantities is the same as that of the sums of roots of unity.

## Contributions that add up {#fasori}

Gelsomina begins with interference. An oscillation $A\cos(\omega t+\varphi)$ is the real part of $Ae^{i\varphi}e^{i\omega t}$; the complex number $Ae^{i\varphi}$, which carries amplitude and phase, is called a phasor. Two oscillations with the same angular frequency have the factor $e^{i\omega t}$ in common, and to add them it is enough to add the phasors. The square of the resulting amplitude is
$$|Ae^{i\alpha}+Be^{i\beta}|^2=A^2+B^2+2AB\cos(\alpha-\beta).$$
With equal phases the amplitude is $A+B$, with opposite phases $|A-B|$; two equal and opposite contributions cancel at every instant. For example $\cos t+\cos(t+\pi/3)=\sqrt3\cos(t+\pi/6)$: the diagonal of the parallelogram of the two phasors gives the amplitude and phase of the sum. When the angular frequencies are different the phasors rotate with respect to each other, and for nearby frequencies the sum is a fast oscillation modulated by a slow one: these are beats.

A crystal scatters X-rays from each of its atoms, and the wave collected by the detector is the sum of very many contributions with different phases. Gelsomina adopts the simplest model, called kinematic: every atom scatters only once, the radiation is monochromatic and coherent, the lattice is perfect and the atoms are still. Absorption, multiple scattering and thermal agitation would require corrections.

## The sum of a row {#fila}

Consider a row of $N$ equal atoms, a distance $a$ apart. Between one atom and the next the contribution scattered in a certain direction acquires a phase $\phi$, which depends on the direction and on the wavelength. The total amplitude, apart from a common factor, is the geometric sum
$$S_N(\phi)=\sum_{j=0}^{N-1}e^{-ij\phi}=e^{-i(N-1)\phi/2}\,\frac{\sin(N\phi/2)}{\sin(\phi/2)},$$
when the denominator is different from zero. If $\phi$ is a multiple of $2\pi$ all the contributions have the same phase and $S_N=N$, so the intensity is $N^2$. Away from those values the contributions balance one another, like the roots of unity, and the first zeros around a maximum are $2\pi/N$ away in phase. Olindo notes the consequence: the more atoms the row has, the narrower the maxima are. Ernestina confirms that the width of the measured peaks allows the size of the smallest crystals to be estimated, while for a crystal of metres the peaks are as narrow as the instrument allows.

## Bragg’s law {#bragg}

In three dimensions the atoms form families of parallel planes, a distance $d$ apart. A ray that forms an angle $\theta$ with the planes and is scattered in the symmetrical direction travels, when it is reflected by the lower plane, a path longer by $2d\sin\theta$. The phases agree when this difference is a whole multiple of the wavelength:
$$2d\sin\theta=n\lambda.$$
It is Bragg’s law. The angle between the incident ray and the scattered one is $2\theta$, and the instrument measures precisely this: confusing the two angles leads to wrong distances, even with correct trigonometry.

Ernestina’s diffractometer uses the X-rays emitted by a copper target, with a wavelength of about 0.154 nanometres. On the gypsum fragment the first strong peak appears at $2\theta\approx11.6$ degrees. With $\theta\approx5.8$ degrees the law gives
$$d=\frac{\lambda}{2\sin\theta}\approx\frac{0.154}{2\cdot0.101}\approx0.76\ \text{nanometres},$$
the distance between the planes of a characteristic family of gypsum. The second order of the same family appears at $2\theta\approx23.4$ degrees, where the law predicts $\sin\theta=2\cdot0.154/(2\cdot0.76)\approx0.203$. Ernestina compares the two angles with the tables of gypsum, calculated from the known structure of the mineral, and finds agreement within a few hundredths of a degree: the fragment is gypsum, as expected, while anhydrite would have peaks at different positions. For the outpost’s geologists the distinction counts, because it says at what temperature the crystals formed. The possible orders are limited by the condition $n\lambda\le2d$, which here allows up to the ninth order; the law shows where the phases agree, but the actual intensity in that direction also depends on the contents of the cell.

## The reciprocal lattice {#reciproco}

Gelsomina gives the law a form that links crystals to frequencies. The translations of a lattice are integer combinations of three vectors $a_1$, $a_2$, $a_3$, and the reciprocal vectors $b_j$ are defined by the conditions $a_i\cdot b_j=2\pi$ if $i=j$ and zero otherwise. The reciprocal lattice is the set of the integer combinations $G=hb_1+kb_2+\ell b_3$: for every translation $R$ of the lattice we have $e^{-iG\cdot R}=1$, and all the cells contribute with the same phase. For a rectangular lattice with spacings $a$ and $b$ the reciprocal spacings are $2\pi/a$ and $2\pi/b$: a large real distance corresponds to a small reciprocal distance, as a slow oscillation corresponds to a low frequency. For the family of planes measured on gypsum, 0.76 nanometres apart, the shortest reciprocal vector has modulus $2\pi/0.76\approx8.3$ per nanometre, and its multiples correspond to the successive orders of Bragg’s law.

Scattering is strong when the change in the wave vector, $q$, of modulus $(4\pi/\lambda)\sin\theta$, coincides with a vector of the reciprocal lattice. For a family of planes with shortest reciprocal vector $G_0$ the distance between planes is $d=2\pi/|G_0|$, and the condition $q=nG_0$ gives back Bragg’s law. The geometrical construction of the rays and the cancellation of the sums are two descriptions of the same condition.

## The contents of the cell {#struttura}

A cell of the lattice may contain several atoms. If in the cell there are scattering centres at the positions $r_s$, with scattering factors $f_s$, the amplitude scattered by a cell is the structure factor
$$F(q)=\sum_sf_s\,e^{-iq\cdot r_s}.$$
The sum over the whole crystal separates into the product of $F$ and the sum over the cells: the second factor says where the cells agree, the first what each cell contains.

Gelsomina takes a cell of length $a$ with two equal centres at the positions $0$ and $a/2$. At the frequencies of the lattice, $q_h=2\pi h/a$, we obtain
$$F_h=f\,(1+e^{-i\pi h})=f\,(1+(-1)^h).$$
For even $h$ the amplitude is $2f$, for odd $h$ it is zero: the lattice would allow the odd directions, but the two centres of the cell cancel. Ernestina recognises the phenomenon in the gypsum data: along the direction of the planes measured, the peak at $2\theta\approx5.8$ degrees, which would correspond to twice the distance, is missing. In the gypsum cell, at half its length in that direction, an equivalent copy of the contents is repeated, and the reflections with odd index are extinguished. The first peak observed is therefore the one with index two. If the two centres were different, with factors $f_A$ and $f_B$, the odd reflections would have amplitude $f_A-f_B$ and would only be weakened.

## The missing phases {#fasi}

In the ideal model the structure factors are the Fourier coefficients of the electron density of the cell. Knowing their moduli and phases, the inverse series would reconstruct the position of all the atoms. The detector, however, measures intensities, proportional to $|F|^2$, and the phase of every coefficient is lost. It is the phase problem. Olindo recalls the rule of translations: when the density is shifted, the coefficients are multiplied by a factor of modulus 1, and the intensities stay identical. From the moduli alone we cannot find out where the origin is.

Gelsomina shows what remains accessible. For a discrete circular density $\rho_j$, with transform $F_k$, the sequence
$$P_m=\sum_j\rho_j\,\rho_{j+m}$$
has $|F_k|^2$ as its transform. The inverse of the intensities therefore gives back an autocorrelation, which counts the distances between the contributions instead of their positions. With four sites and $\rho=(1,2,0,0)$ we have $F=(3,\,1-2i,\,-1,\,1+2i)$, intensities $(9,5,1,5)$, and autocorrelation $P=(5,2,0,2)$; the translated density $(0,1,2,0)$ gives the same intensities and the same autocorrelation. Olindo reads the three numbers: the zero shift adds the squares, $1+4=5$; the shifts by one site, forwards or backwards, gather the product $1\cdot2=2$ of the two neighbouring contributions; the shift by two sites finds no overlap. The autocorrelation says that the two contributions are adjacent, and nothing about the site where they are. In crystallography this function takes the name of Patterson. To reconstruct the phases additional information is needed: the positivity of the density, the chemical composition, symmetry, supplementary measurements.

## Check questions {#controllo}

::: esercizio Two phasors [base]
Work out the amplitude of the sum of two oscillations of amplitude 3 and 4 with the same angular frequency, out of phase by a right angle.
>>> soluzione
$\sqrt{9+16+2\cdot3\cdot4\cos(\pi/2)}=\sqrt{25}=5$.
:::

::: esercizio A distance from degrees [base]
With $\lambda=0.150$ nanometres, a first-order reflection appears at $2\theta=60$ degrees. What is $d$? How many positive orders are possible?
>>> soluzione
$\theta=30$ degrees, so $d=0.150/(2\cdot0.5)=0.150$ nanometres. The condition $n\lambda\le2d$ gives $n\le2$; the second order corresponds to the limiting case $\theta=90$ degrees, backward scattering.
:::

::: esercizio Two species in the cell [medio]
A cell contains scatterers with factors $f_A=3$ and $f_B=1$ at the positions $0$ and $a/2$. What is the ratio between the intensities of the even and the odd reflections?
>>> soluzione
$F_{\text{even}}=3+1=4$ and $F_{\text{odd}}=3-1=2$, so the ratio of the intensities is $16/4=4$.
:::

::: esercizio The width of a peak [avanzato]
For a row of $N$ scatterers, the first zeros around a maximum are $2\pi/N$ away in phase. By how much does the maximum narrow when we go from 100 to 400 scatterers?
>>> soluzione
The distance between the first zeros is inversely proportional to $N$: with 400 scatterers the maximum is four times narrower, while its intensity grows sixteen times.
:::

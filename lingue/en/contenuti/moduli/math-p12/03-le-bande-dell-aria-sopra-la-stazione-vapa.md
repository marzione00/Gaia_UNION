---
id: m03
titolo: The bands of the air above the Vapa station
sottotitolo: A chapter on collective vibrations, starting from the infrared spectrum of the air recorded in a weather station; two coupled masses and their normal modes, the mass matrix and the generalised eigenvalue problem, the reduced mass and the effect of an isotope, the counting of the modes, the stretches of a linear molecule, the dipole that chooses the visible bands and the symmetry of the modes of water
tipo: capitolo
livello: approfondisci
minuti: 55
luogo: sito:stazione
concetti: normal modes of coupled oscillators; generalised problem and mass matrix; reduced mass and isotope effect; counting vibrational modes; symmetric and antisymmetric stretching; infrared activity and derivative of the dipole; symmetry of vibrational modes
fonti: Matematica di base, course book, advanced topic P12 “Oscillazioni, molecole e quantizzazione”, paragraphs “Due masse e due movimenti collettivi”, “La matrice delle masse e il problema generalizzato”, “Coordinate interne e frequenze”, “Una molecola lineare a tre nuclei” and “Il dipolo seleziona le vibrazioni visibili nell’infrarosso”; fundamental wavenumbers of carbon dioxide, water and carbon monoxide from the table of vibrational modes of the HITRAN database; the station’s spectrometer is invented
---
## A spectrum above the station {#spettro}

The Vapa weather station records temperature and pressure every day, and its data confirm a conclusion already known to the colonists of {{colonia}}: the greenhouse effect of the atmosphere raises the mean temperature at the ground by about fifty degrees compared with the one the planet would have without air. Nazario Crisafulli, the chemist who works with infrared light, has added to the station a spectrometer pointed at the sky, which measures the infrared radiation emitted by the air towards the ground. The spectrum is uneven. It shows an intense band around 667 waves per centimetre, that is at a wavelength of 15 micrometres, another at 2349, and a set of bands due to water vapour. Clementina Bertolini proposes to the class the question that guides the module: why do carbon dioxide and water absorb and emit precisely at those frequencies, while other molecules of the air stay almost transparent?

The wavenumber $\tilde\nu$, the inverse of the wavelength, is proportional to the frequency, and is the usual unit of spectroscopy. A molecule vibrates with frequencies of tens of thousands of billions of oscillations per second, and infrared light can exchange energy with its vibrations. To understand which vibrations exist we must first study systems with several coupled coordinates.

## Two masses and two collective movements {#due}

Consider two equal trolleys of mass $m$ on a rail, joined to each other and to the two walls by three equal springs of constant $k$. With $x_1$ and $x_2$ the displacements from equilibrium, the equations of motion are
$$m\ddot x_1=-2kx_1+kx_2,\qquad m\ddot x_2=kx_1-2kx_2.$$
Each equation contains both coordinates: the motion of one trolley influences the other through the central spring. Adding and subtracting, however, the equations separate. The coordinate $Q_+=(x_1+x_2)/\sqrt2$ obeys $m\ddot Q_+=-kQ_+$, the coordinate $Q_-=(x_1-x_2)/\sqrt2$ obeys $m\ddot Q_-=-3kQ_-$. They are two independent oscillators, with angular frequencies $\sqrt{k/m}$ and $\sqrt{3k/m}$.

A normal mode is a collective movement in which all the coordinates oscillate with the same angular frequency and with fixed ratios between the amplitudes. In the first mode the trolleys move together, the central spring does no work and the rhythm is slower. In the second they move in opposite directions, the central spring is deformed by twice as much and the rhythm is faster. If only the first trolley is displaced and released, both modes are excited, and their superposition produces a striking phenomenon: the energy passes slowly from the first trolley to the second and then returns, with a rhythm fixed by the difference between the two angular frequencies.

## The mass matrix {#masse}

In general, for $s$ coordinates gathered in the vector $x$, the kinetic energy is $\tfrac12\dot x^TM\dot x$ and the potential energy, in the harmonic approximation around a minimum, $\tfrac12x^TKx$. The matrices $M$ and $K$ are symmetric, $M$ is positive definite and $K$ positive semidefinite. The equations of motion become $M\ddot x+Kx=0$, and looking for solutions of the form $x=v\cos(\omega t+\varphi)$ we obtain
$$Kv=\omega^2Mv.$$
It is a generalised eigenvalue problem, because the masses appear in a matrix instead of in a single number. To bring it back to an ordinary problem we define the symmetric square root $M^{1/2}$, which for Cartesian masses is the diagonal matrix of the roots, and set $u=M^{1/2}v$:
$$M^{-1/2}KM^{-1/2}\,u=\omega^2u.$$
The matrix on the left is symmetric, so its eigenvalues are real and its eigenvectors can be chosen orthonormal. Returning to the vectors $v$, the ordinary orthogonality of the $u$ becomes orthogonality with respect to the masses: $v_i^TMv_j=0$ for distinct modes. The eigenvalues are $\omega^2\ge0$; zero eigenvalues correspond to movements without deformation of the springs, like the rigid translation of a free molecule.

Rosolino Landolfi asks why the weight of the masses is necessary. Nazario answers with an example that we shall see shortly: in a molecule with atoms of different masses two vibrations may have displacement vectors that are not perpendicular in the ordinary sense, and they stay independent because they are perpendicular in the weighted product.

## Reduced mass and the isotope effect {#isotopi}

The simplest molecule has two nuclei, of masses $m_1$ and $m_2$, joined by a bond that behaves like a spring of constant $k$ around the equilibrium distance. The motion separates into a translation of the centre of mass and a vibration of the relative distance, with angular frequency
$$\omega=\sqrt{\frac k\mu},\qquad \mu=\frac{m_1m_2}{m_1+m_2}.$$
The reduced mass $\mu$ is smaller than both masses and is dominated by the lighter one. The constant $k$ is fixed by the electrons: in the approximation that separates the slow motion of the nuclei from the rapid motion of the electrons, the potential energy depends only on the positions of the nuclei, whatever their mass. The isotope effect follows. When a nucleus is replaced by one of its isotopes the constant stays the same, the reduced mass changes, and the frequency scales as $1/\sqrt\mu$.

The most common carbon monoxide vibrates at 2143 waves per centimetre. When carbon-12 is replaced by carbon-13 the reduced mass goes from about 6.86 to 7.17 atomic units, and the frequency predicted falls to about 2095. The same calculation, turned round, gives the constant of the bond: with the reduced mass of the most common monoxide it turns out to be about 1860 newtons per metre, a spring much stiffer than any laboratory spring.

## Counting the modes {#conteggio}

A molecule of $N$ nuclei has $3N$ Cartesian coordinates. Three combinations describe rigid translation and three rigid rotation, which do not deform the bonds; there remain $3N-6$ vibrational modes. For a linear molecule rotations about the axis do not move the nuclei, so the effective rotations are two and the vibrational modes $3N-5$. Water, which is bent, has three modes. Carbon dioxide, which is linear, has four: two stretches along the axis and two bends, one in the plane of the page and one perpendicular to it, which have the same frequency by symmetry and are called degenerate.

## A linear molecule with three nuclei {#triatomica}

A useful model is a free chain of three masses $m$, $M$, $m$ joined by two equal springs of constant $k$, which represents the stretches of carbon dioxide. The generalised problem has three solutions. The first has zero angular frequency and vector $(1,1,1)$: it is the translation. The second has vector $(1,0,-1)$, with the central nucleus still and the outer ones moving apart and together, and angular frequency $\sqrt{k/m}$: it is the symmetric stretch. The third has vector $(1,-2m/M,1)$, with the outer nuclei moving in the same direction and the central one in the opposite direction, and angular frequency
$$\omega_a=\sqrt{\frac km\left(1+\frac{2m}M\right)}.$$
It is the antisymmetric stretch. If $M\neq m$ the two vectors have an ordinary scalar product different from zero; the check with the mass matrix gives instead $m\cdot1+M\cdot0+m\cdot(-1)=0$, and the same holds between the antisymmetric stretch and the translation.

With the masses of oxygen and carbon the model predicts a ratio between the two frequencies of about 1.91. The real spectrum gives 2349 for the antisymmetric one and 1388 for the symmetric one, with a ratio of 1.69. The model captures the order and the shape of the movements, while the true frequencies depend on a more complicated potential, which couples the two bonds with each other and with the bend. Nazario stresses the lesson: the real frequencies are not obtained by putting in masses and a single spring constant.

## The dipole chooses the vibrations {#dipolo}

An oscillating electric field exchanges energy with a molecule, in the dipole approximation, through the electric dipole moment $\mu_d$. Expanding the dipole in the normal coordinate $Q$ of a mode,
$$\mu_d(Q)=\mu_d(0)+\left(\frac{\partial\mu_d}{\partial Q}\right)_0Q+\dots,$$
the constant term does not depend on the vibration, while the linear one oscillates with the frequency of the mode. A fundamental is infrared active, to first order, if the derivative of the dipole with respect to its coordinate is different from zero.

In the symmetric stretch of carbon dioxide the molecule keeps its centre of symmetry, the dipole stays zero at every instant and the mode is infrared inactive; it is observed instead with Raman scattering. The antisymmetric stretch and the bends move the charges asymmetrically, create an oscillating dipole and absorb at 2349 and at 667 waves per centimetre. A diatomic molecule with two equal nuclei, like nitrogen, keeps the symmetry in its only vibration and is inactive. The criterion therefore concerns the variation of the dipole: carbon dioxide has no permanent dipole and absorbs, water possesses one and absorbs with all three modes.

The band at 667 waves per centimetre has a special role. The ground, at about 294 kelvin, emits thermal radiation with its maximum near 10 micrometres, and the band at 15 micrometres falls in a region where the emission is still intense. The air absorbs it and re-emits it partly downwards, and it is this radiation that the station’s spectrometer records.

## The symmetry of the modes {#simmetria}

Water has the symmetry of a group with four operations: the identity, a half-turn rotation about the axis that divides the angle between the bonds, and two reflections in planes that contain that axis. Every vibrational mode behaves in a definite way under these operations: its coordinate stays unchanged, with character $+1$, or changes sign, with character $-1$. The two modes that keep all the symmetries, the symmetric stretch at 3657 and the bend at 1595 waves per centimetre, belong to the species $A_1$; the antisymmetric stretch at 3756 changes sign under the rotation and under one of the reflections and belongs to the species $B_1$. We write $2A_1+B_1$. The three components of the dipole belong to definite species too, and a fundamental is active when its species coincides with that of a component of the dipole; for water this happens for all three modes. The character table thus turns a physical question into a combinatorial check, which can be made before any measurement.

::: esercizio Counting the modes [base]
Find the number of vibrational modes of ammonia, with four nuclei and a pyramidal geometry, of hydrogen cyanide, linear with three nuclei, and of methane, with five nuclei.
>>> soluzione
Ammonia $3\cdot4-6=6$, hydrogen cyanide $3\cdot3-5=4$, methane $3\cdot5-6=9$. Some modes may be degenerate, so the number of distinct frequencies may be smaller.
:::

::: esercizio An isotope of oxygen [medio]
Estimate the wavenumber of carbon monoxide with oxygen-18, knowing that the one with oxygen-16 vibrates at 2143 waves per centimetre. Use masses of 12.000, 15.995 and 17.999 atomic units.
>>> soluzione
The reduced masses are about 6.856 and 7.200 units; the ratio of the frequencies is $\sqrt{6.856/7.200}\approx0.976$, and the wavenumber predicted about 2091.
:::

::: esercizio Weighted orthogonality [avanzato]
In the chain $m$, $M$, $m$ check that the antisymmetric stretch $(1,-2m/M,1)$ is orthogonal to the translation in the product weighted by the masses, and work out its ordinary scalar product with the translation.
>>> soluzione
The weighted product is $m-2m+m=0$. The ordinary product is $2-2m/M$, different from zero if $M\neq m$; for carbon dioxide it is about $-0.67$. The independence of the modes requires the weight of the masses.
:::

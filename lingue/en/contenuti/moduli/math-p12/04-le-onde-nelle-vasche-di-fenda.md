---
id: m04
titolo: The waves in the Fenda pools
sottotitolo: An analogy between the water that oscillates from one side to the other of the travertine pools, the notes of a stretched string and the levels of a particle closed in a box; what the boundary conditions impose in all three cases, and the point at which the analogy ceases to hold
tipo: analogia
livello: base
minuti: 30
luogo: raro:travertino
concetti: standing waves and boundary conditions; particle in a box and energy levels; superposition of states and time phase
fonti: Matematica di base, course book, advanced topic P12 “Oscillazioni, molecole e quantizzazione”, paragraphs “Le condizioni al bordo scelgono i modi”, “La particella in una scatola infinita” and “La fase temporale e l’interferenza fra stati”; Merian’s formula for the period of seiches in a closed rectangular basin; the measurements of the pools are invented
---
## The water that comes and goes {#scena}

The Fenda terraces are eight travertine pools that descend one from another along a slope, a few hours’ walk from the colony {{colonia}}. The carbonate is deposited mainly along the rims, which as they grow hold back the water. When Rosolino Landolfi rests a foot on the rim of the largest pool, the surface begins to tilt from one side to the other: the water rises at one end while it falls at the other, then the movement is reversed, with a slow and regular rhythm of about five seconds. Clementina Bertolini explains that on lakes and in harbours this movement is called a seiche, and is a standing wave. Then she proposes comparing it with two systems that seem extremely distant, a string stretched between two nails and a particle closed in a box, asking for each comparison what stays the same and what changes. A useful analogy, she says, should be used like a map: it helps us to find our way as long as we know where the territory changes.

## What the edges impose {#bordi}

In a rectangular pool of length $L$ and depth $h$, if the waves are much longer than the depth, the surface moves with the speed $c=\sqrt{gh}$. At the walls the water cannot cross the travertine, so the horizontal velocity must vanish. The waves that travel back and forth are added together, and only the shapes that respect this condition at both ends survive. The wavelengths admitted are $2L/n$, and the periods follow Merian’s formula:
$$T_n=\frac{2L}{n\sqrt{gh}},\qquad n=1,2,3,\dots$$
For the large pool, 4 metres long and 25 centimetres deep, the speed is about 1.6 metres per second and the fundamental period about 5 seconds; the second mode, with the level rising at the two edges while it falls in the centre, has half the period.

Rosolino uses the formula in reverse. With a stopwatch he measures five seconds for the fundamental mode, he knows the length of the pool, and he obtains the speed of the waves, $2L/T_1=1.6$ metres per second, and from this the mean depth, $c^2/g\approx25$ centimetres. A graduated rod dipped at three points confirms the value to within a couple of centimetres. The period of a seiche thus becomes an instrument for estimating the depth of a basin without entering it.

A guitar string fixed at its two ends follows the same logic. The displacement must be zero at the nails, the wavelengths allowed are again $2L/n$, and the frequencies $f_n=nv/(2L)$ are multiples of the fundamental. In both cases the boundary conditions select the shapes and the frequencies of the normal modes, and leave the amplitude free.

A pool that is open instead, with a low rim that connects it with the much larger pool below, changes its condition at that end: there the level stays almost still. The shapes allowed become those of a pipe closed on one side only, with wavelengths $4L/(2n+1)$, and the fundamental period is double that of the closed pool of the same length.

## The box {#scatola}

In quantum mechanics a particle of mass $m$ confined in a segment of length $L$, with impenetrable walls, is described by a wave function $\psi(x)$ that must vanish at the edges. The stationary Schrödinger equation inside is
$$-\frac{\hbar^2}{2m}\psi''=E\psi,$$
formally similar to the equation of the shapes of the string. The solutions that vanish at the two ends are again the sines with $n$ half wavelengths in the box, $\psi_n\propto\sin(n\pi x/L)$. The shapes are the same as those of the string: the resemblance is real, and is produced by the same boundary condition.

## Where the analogy breaks {#limiti}

The difference appears in the numbers. For the string and for the pool the frequency is proportional to the wavenumber, and so to $n$. For the box the energy is
$$E_n=\frac{n^2\pi^2\hbar^2}{2mL^2},$$
and grows like $n^2$: the second level has four times the energy of the first, the third nine times. The reason lies in the equation of motion: the wave of the string has a second derivative in time, the Schrödinger equation has a first one, and the relation between frequency and wavenumber changes.

The meaning of the quantities changes too. In the pool the amplitude of a mode can have any value, and the energy of a wave is adjusted continuously by pushing harder or more gently. In the box the energy of a stationary state is one of the values $E_n$, the wave function has to be normalised, and its squared modulus is a probability density of finding the particle at a point, which describes no material displacement. Clementina recalls that the box requires a new postulate, Born’s rule, which no observation of the water can suggest.

The lowest level also marks a difference. The pool can be perfectly still, with all the modes at zero amplitude. In the box the value $n=0$ would give a function identically zero, that is no particle, and the lowest state has energy $E_1>0$: a confined particle always keeps a minimum kinetic energy, the larger the narrower the box and the lighter the particle. For an electron in a box one nanometre long the first level is about 0.38 electronvolts, and the jump between the first two about 1.1 electronvolts, an energy comparable with that of visible light or of the near infrared. For a grain of sand of one microgram in a box of one millimetre, by contrast, the levels are separated by a quantity so small, around $10^{-52}$ joules, that no measurement could tell them apart, and quantisation in effect disappears.

There remains an unexpected point of contact. If Rosolino excites the first two modes of the pool together, the shape of the surface changes in time with a rhythm given by the difference between the two frequencies. In a box, the superposition of the two lowest states produces a probability density that oscillates from one side to the other with frequency $(E_2-E_1)/h$, because the two states carry phase factors $e^{-iE_nt/\hbar}$ that rotate at different speeds. In both cases it is the difference that counts: a factor common to all the parts changes nothing observable.

::: esercizio A smaller pool [base]
A closed pool is 3 metres long and 20 centimetres deep. With $g=10.4$ metres per second squared find the speed of the long waves and the periods of the first two modes.
>>> soluzione
$c=\sqrt{10.4\cdot0.20}\approx1.44$ metres per second, $T_1=6/1.44\approx4.2$ seconds, $T_2\approx2.1$ seconds.
:::

::: esercizio Notes and levels [base]
A string 65 centimetres long has a fundamental of 200 hertz. Find the speed of the waves and the first three frequencies, and compare the ratios with those of the first three levels of a box.
>>> soluzione
$v=2Lf_1=260$ metres per second; frequencies 200, 400 and 600 hertz, in the ratio 1, 2, 3. In the box the ratios of the energies are 1, 4, 9.
:::

::: esercizio The open edge [medio]
Let the pool of the previous exercise communicate on one side with a much larger pool, where the level stays still. Estimate the new fundamental period and explain why it increases.
>>> soluzione
With one end open the fundamental wavelength is $4L=12$ metres, and the period $12/1.44\approx8.3$ seconds, twice that of the closed pool: only a quarter of a wavelength fits into the pool.
:::

---
id: m09
titolo: The Madelung constant
sottotitolo: Adding up the attractions and repulsions of infinitely many ions, first in a row, then in the crystal, and deriving the Born–Landé equation from the energy minimum
tipo: dimostrazione
livello: approfondisci
minuti: 55
luogo: sito:abbandonato
concetti: Madelung constant and Born-Landé equation; Coulomb's law; lattice energy; crystal lattice and unit cell
fonti: E. Madelung, Das elektrische Feld in Systemen von regelmäßig angeordneten Punktladungen, Physikalische Zeitschrift 19 (1918) 524-532; H. M. Evjen, On the stability of certain heteropolar crystals, Physical Review 39 (1932) 675-687; C. Kittel, Introduction to Solid State Physics, 8th edition, Wiley, 2005, chapter 3 and appendix B; Book of the galaxy, chapter “Ionic bonding and electrostatic interactions”, box “The calculated lattice energy”
---
## What we want to prove {#obiettivo}

In an abandoned shed of the first saltworks of {{colonia}}, which the school uses as a classroom for lessons in the field, Kenji Moriyama traces on the concrete floor a row of alternating circles, white and black. The lesson has three aims. To show that the energy of an ion in a crystal is obtained by adding up its interactions with all the others, and that the sum gives the energy of a pair multiplied by a number, the Madelung constant. To calculate that number for a row of ions, and to see why for the three-dimensional crystal the calculation requires a trick. Finally, to derive the Born–Landé equation from the condition that the energy of the crystal is a minimum.

## A row of ions {#fila}

Consider an infinite row of ions with alternating charges $+e$ and $-e$, at a distance $r$ from one another. A positive ion has two negative neighbours at distance $r$, two positive ones at $2r$, two negative ones at $3r$, and so on. Its electrostatic energy is the sum of the Coulomb energies with all of them:

$$E = -\frac{e^2}{4\pi\varepsilon_0 r}\cdot 2\left(1 - \frac12 + \frac13 - \frac14 + \dots\right).$$

The series in brackets is the alternating harmonic series, which converges to the natural logarithm of two. The energy is therefore $-M e^2/(4\pi\varepsilon_0 r)$ with $M = 2\ln 2 \simeq 1.386$: an ion in the row is bound about 39 per cent more strongly than an ion in an isolated pair at the same distance. The attractions of the neighbours prevail over the repulsions of the ions further away, which have the same sign but are more distant.

## A slow convergence {#convergenza}

The series converges, but slowly. Stopping at the first term gives 2, with two terms 1, with three about 1.67, with ten about 1.29. Each added term makes the sum oscillate around the final value, and the oscillation dies down only as the inverse of the number of terms. It is the sign of a physical fact: Coulomb interactions decrease slowly with distance, and even very distant ions count.

## The three-dimensional crystal {#cubo}

For the rock salt lattice the central ion has six neighbours of opposite charge at distance $r$, twelve of the same charge at $r\sqrt2$, eight of opposite charge at $r\sqrt3$, six of the same charge at $2r$, twenty-four of opposite charge at $r\sqrt5$, and so on. Adding shell by shell gives the partial sums 6, then $6 - 12/\sqrt2 \simeq -2.49$, then 2.13, then $-0.87$, then 9.87: the numbers swing more and more widely and the sum does not approach any value. The reason is that each shell contains many ions of a single sign, and from one shell to the next the total charge included in the sum changes abruptly.

The trick, proposed by Harry Evjen in 1932, consists in summing over electrically neutral cubes. One takes a cube centred on the ion and counts the ions on its faces, edges and corners with weights of one half, one quarter and one eighth, as in counting the ions of a unit cell. For the smallest cube, of side $2r$, the six neighbours on the faces give $6 \times \tfrac12 = 3$, the twelve on the edges $-12 \times \tfrac14/\sqrt2 \simeq -2.12$, the eight at the corners $8 \times \tfrac18/\sqrt3 \simeq 0.58$: about 1.46 in all. The next cube gives about 1.75, and still larger cubes converge rapidly to the exact value, $M = 1.7476$. The value is greater than that for the row, because in the crystal every ion has more neighbours attracting it.

## A number that depends only on geometry {#geometria}

The Madelung constant is independent of the charges and sizes of the ions, and depends only on the geometrical arrangement. For this reason it is the same for all crystals with the rock salt structure, from lithium fluoride to barium oxide, and this planet’s table of fourteen salts was able to use a single factor. Different structures have different constants: 1.7627 for caesium chloride, where every ion has eight neighbours a little further away, and 1.6381 for zinc blende, zinc sulfide, where every ion has only four. The differences are small, and explain why the choice between one structure and another depends mainly on the ratio between the radii of the ions, which decides how many neighbours can fit around each without ions of the same charge touching.

## The energy minimum {#minimo}

The electrostatic energy per mole of formula units, with charges $z_+e$ and $z_-e$, is $-A/r$, with $A = N_A M |z_+z_-| e^2/(4\pi\varepsilon_0)$. By itself it would become infinitely negative as the ions approached. Born added to it a short-range repulsion of the form $B/r^n$, with large $n$, which represents the resistance of the electron clouds to overlapping:

$$E(r) = -\frac{A}{r} + \frac{B}{r^n}.$$

At equilibrium the derivative vanishes: $A/r_0^2 - nB/r_0^{n+1} = 0$, from which $B = A r_0^{n-1}/n$. Substituting in the energy,

$$E(r_0) = -\frac{A}{r_0}\left(1 - \frac1n\right).$$

The lattice energy is the opposite of this energy, and this is the Born–Landé equation. The repulsion, at the minimum, reduces the attraction by only the fraction $1/n$: with $n$ around 8, one eighth. The value of $n$ is obtained from the compressibility of the crystal, that is, from how much its volume decreases under pressure, because a steeper repulsion makes the crystal harder to compress.

## The numbers for rock salt {#numeri}

With $M = 1.7476$, $r_0 = 282$ picometres and $n = 8$, and with the product of the constants $N_A e^2/(4\pi\varepsilon_0) \simeq 1.389\cdot10^{5}$ kilojoule picometres per mole, one obtains

$$U \simeq \frac{1.389\cdot10^{5} \times 1.7476}{282} \times \frac78 \simeq 753\un{kJ/mol}.$$

The Born–Haber cycle, built with independent measurements, gives 787. A model of point charges with a simple repulsion reproduces the energy of the crystal to within four per cent. The remaining difference comes from the weak attractions between the electron clouds, which the model neglects, and from a small amount of shared bonding between the ions.

## What it leaves out {#fuori}

The proof treats the ions as rigid spheres with a charge concentrated at the centre, and ignores the vibrations of the ions around their positions and their deformability. For the alkali halides these approximations work well; for the salts of silver or copper, with more deformable ions, the agreement with the cycle worsens, as the module on the limits of the ionic model discusses.

## Questions {#esercizi}

::: esercizio The row with four terms [base]
Calculate the partial sum of the series for the row with four terms and compare it with $2\ln 2$. By how much does it differ?
>>> soluzione
$2(1 - \tfrac12 + \tfrac13 - \tfrac14) \approx 1.167$, about 16 per cent less than 1.386.
:::

::: esercizio Caesium chloride [avanzato]
Caesium chloride has Madelung constant 1.7627, a distance between neighbouring ions of 357 picometres and a Born exponent of about 10.5. Estimate its lattice energy with the Born–Landé equation.
>>> soluzione
$U \approx 1.389\cdot10^{5} \times 1.7627/357 \times (1 - 1/10.5) \approx 620$ kilojoules per mole, close to the value from the cycle, about 650.
:::

::: esercizio Double charges [medio]
Magnesium oxide has the structure of rock salt with a distance between neighbouring ions of 211 picometres and a Born exponent of about 7. Estimate the lattice energy with the Born–Landé equation and compare it with the value from the cycle, about 3790.
>>> soluzione
$U \approx 1.389\cdot10^{5} \times 1.7476 \times 4/211 \times 6/7 \approx 3950$ kilojoules per mole, 4 per cent more than the value from the cycle.
:::

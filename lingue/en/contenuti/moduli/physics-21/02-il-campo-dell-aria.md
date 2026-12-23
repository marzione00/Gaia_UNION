---
id: m02
titolo: The field of the air
sottotitolo: Field chapter at the weather station, where a rotating sensor measures the electric field that is always present in clear air, on the passage from force to field, on the field of a point charge, on the superposition principle, on field lines, on the dipole and on the charge hidden in the surface of a whole planet
tipo: capitolo
livello: applica
minuti: 55
luogo: sito:stazione
concetti: electric field; superposition principle; field lines; electric dipole; Coulomb's law
fonti: Book of the galaxy, chapter “Charges and the electric field”, paragraphs “From forces to the field: why a local theory is needed” and “Electric charge, force and field”
c-e1: 8.99e9*1e-9/0.1^2
c-es: 8.99e9*2e-9/0.05^2
c-et: 2*8.99e9*2e-9/0.05^2
c-sg: 8.854e-12*120*1e9
c-qp: 8.854e-12*120*4*pi*(R*1000)^2/1e5
c-fe: 1.602e-19*120*1e17
---
## The spinning sensor {#sensore}

The Statio tempestatum Oralo is a platform of cultivated timber on a headland above the fjord, a few kilometres from {{colonia}}. Among its instruments there is a metal box with a segmented lid that turns continuously, like a flat fan facing the sky. Dariusz Wrona, the meteorologist, explains to Nicola Barbieri that this sensor measures something nobody sees or feels: the electric field of the air. On clear days it reads about 120 volts per metre, directed downwards, and it changes little from one hour to the next.

Nicola does not understand what an electric field means, if there is no visible charge around. Dariusz suggests that he begin with the charges that can be seen, and come to the sky at the end.

## From force to field {#forza}

Coulomb’s law says what force two charges exert on each other. There is another way of describing the same situation, though, which turned out to be far more fruitful. A charge $Q$ modifies the space around it, creating at every point an [electric field](unit:physics-21#s-7-2); a second charge $q$, placed at that point, feels a force proportional to the field:

$$\vec{F} = q\,\vec{E}.$$

The field is the force per unit charge that a small test charge would experience, and it is measured in newtons per coulomb or, equivalently, in volts per metre. It has a direction and a sense: those of the force on a positive charge. Its merit is that it describes the effect of a source independently of whoever feels it: the same field pushes an electron one way and a proton the opposite way, with forces proportional to their charges.

The idea of the field was introduced by Michael Faraday in the nineteenth century and made mathematical by James Clerk Maxwell. The book of the galaxy explains why it is more than a convenience: electrical interactions are not instantaneous, and something must carry them from one point to another.

## The field of a charge {#puntiforme}

From Coulomb’s law we obtain the field of a point charge $Q$, at a distance $r$:

$$E = k\,\frac{|Q|}{r^2}.$$

It is directed along the straight line through the charge, outwards if $Q$ is positive, inwards if it is negative. Ten centimetres from a charge of one nanocoulomb the field is about {{e1|0}} N/C. The field falls with the square of the distance: at twenty centimetres it is a quarter.

## Superposition {#sovrapposizione}

If there is more than one charge, the field at a point is the vector sum of the fields that each would produce on its own. This is the superposition principle, and it holds exactly for electric fields in a vacuum. Each charge plays its part, ignoring the others.

Nicola tries it with two charges: $+2$ nC and $-2$ nC, ten centimetres apart. At the midpoint, five centimetres from both, each produces a field of about {{es|0}} N/C. The field of the positive charge points away from it, that is towards the negative one; the field of the negative charge points towards it, that is again towards the negative one. The two fields have the same sense, and the total field is about {{et|0}} N/C. If the two charges were both positive, the fields would cancel at the midpoint.

## Field lines {#linee}

Faraday imagined the field as a set of lines filling space. Field lines are curves tangent to the field at every point; they start from positive charges and end on negative ones, or at infinity; they never cross, because at every point the field has a single direction; and where they are denser the field is stronger.

For an isolated charge the lines are rays that go out or come in uniformly in all directions. For two opposite charges close together they form arcs running from the positive to the negative one. Between two parallel plates with opposite charges they are parallel, equally spaced straight lines: the field is uniform. Field lines are a drawing, with no physical existence of their own; but a drawing that says a great deal at a glance.

## Seeing the lines {#semi}

Dariusz shows Nicola a way of seeing field lines with his own eyes. Into a glass tray he pours a little castor oil, a layer a few millimetres deep, and scatters over it a handful of very fine grass seeds. Then he dips into the oil two metal electrodes, connected to a generator that charges them with opposite signs to a few thousand volts.

In a few seconds the seeds move and line up. Each seed, in the field, is polarised like a minute dipole and turns until it lies along the field; neighbouring seeds attract each other end to end and form little chains. Between the two electrodes arcs appear that run from one to the other, dense near the electrodes and sparser far away: Faraday’s drawing, traced by nature. With two electrodes of the same sign the chains move away from the middle region, where the field cancels. It is the same principle by which iron filings draw the field lines of a magnet.

## The dipole {#dipolo}

A pair of equal and opposite charges, $+q$ and $-q$, a small distance $d$ apart, is called an electric dipole. It is described by the dipole moment, a vector of magnitude $p = qd$ directed from the negative charge to the positive one. Many molecules are dipoles: in the water molecule the electrons stay closer to the oxygen than to the hydrogens, and the molecule has a dipole moment of about $6.2 \times 10^{-30}$ C·m.

Far from the dipole the fields of the two charges almost cancel, and the resulting field falls with the cube of the distance, faster than that of an isolated charge. In a uniform field a dipole feels no net force, because the two forces on its charges are equal and opposite; it does feel a torque that tends to align it with the field. This is how water molecules orient themselves in an electric field, and how the little pieces of paper, once polarised, line up before jumping towards the balloon.

## The charge of the planet {#pianeta}

Dariusz comes back to the sensor. A field of 120 V/m directed downwards means that the ground has a negative charge and that in the air above it there is a corresponding positive charge. For a conducting ground, the surface charge density is $\sigma = \varepsilon_0 E$, about {{sg|2}} nanocoulombs per square metre: very little for each square metre. But the planet has an enormous surface, and multiplied by the whole surface the charge of the ground comes to about {{qp|1}} × 10⁵ coulombs.

On Earth the field of clear air is of the same order, around a hundred volts per metre, and it is maintained by thunderstorms, which work as generators and charge the ground negatively while the air, weakly conducting, discharges it all the time. On the colony’s planet thunderstorms are rare, and Dariusz suspects that part of the charge comes from the upper atmosphere, where the auroras light up; it is one of the questions the station is trying to answer.

Nicola asks why he does not feel the field, if it is so large. Dariusz answers that the human body is a conductor in contact with the ground: the field lines end on his skin, and inside him the field is almost zero. On a single electron, besides, a field of 120 V/m exerts a force of just {{fe|1}} × 10⁻¹⁷ newtons.

## Summary {#riassunto}

The electric field is the force per unit charge that a test charge would feel at a point, $\vec{E} = \vec{F}/q$; it is measured in N/C or V/m. A point charge produces a radial field of magnitude $kQ/r^2$. The field of several charges is the vector sum of the fields of each, by the superposition principle. Field lines start from positive charges and end on negative ones, always stay separate and are denser where the field is stronger. A dipole, a pair of opposite charges close together, has a field that falls with the cube of the distance and tends to align with an external field. In clear air there is a field of a hundred or so volts per metre, the sign of a negative charge spread over the ground of the planet.

## Check questions {#controllo}

::: esercizio The force from the field [base]
At a point the electric field is 500 N/C towards the east. What force acts on a charge of $-4$ µC placed at that point?
>>> soluzione
$F = qE = 4 \times 10^{-6} \times 500 = 2 \times 10^{-3}$ N, towards the west, because the charge is negative.
:::

::: esercizio Two equal charges [base]
Two charges of $+3$ nC are 20 cm apart. What is the field at the midpoint?
>>> soluzione
Zero: the two fields have the same magnitude and opposite senses.
:::

::: esercizio The lines that cross [medio]
Why can two field lines never cross?
>>> soluzione
At the crossing point the field would have two different directions, whereas at every point the field is a single vector and has one direction only.
:::

::: esercizio The distant dipole [medio]
If you move away from a dipole from 1 m to 2 m, along its axis, by how much does the field fall? And for an isolated charge?
>>> soluzione
For the dipole the field falls with the cube of the distance: by a factor of 8. For an isolated charge, with the square: by a factor of 4.
:::

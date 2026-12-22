---
id: m14
titolo: How far the rigid body holds
sottotitolo: The limits of the model used in the modules of the planet, studied beside the wreck of a probe that spun badly: bodies that deform, axes that wobble, planets braked by tides and an angular momentum that no top possesses
tipo: limiti
livello: approfondisci
minuti: 45
luogo: sito:sonda
concetti: rigid body; angular momentum; conservation of angular momentum; moment of inertia; rotational kinetic energy; rotation of the planet; gyroscopes and precession
fonti: Book of the galaxy, chapter “Rotation and moment of inertia”, paragraphs “Angular kinematics and rigid bodies” and “Conservation of angular momentum”; R. N. Bracewell, O. K. Garriott, “Rotation of artificial Earth satellites”, Nature 182 (1958), 760; P. W. Likins, Effects of Energy Dissipation on the Free Body Motions of Spacecraft, JPL Technical Report 32-860 (1966); F. R. Stephenson, L. V. Morrison, C. Y. Hohenkerk, “Measurement of the Earth’s rotation: 720 BC to AD 2015”, Proceedings of the Royal Society A 472 (2016), 20160404; J. O. Dickey and others, “Lunar Laser Ranging: a continuing legacy of the Apollo program”, Science 265 (1994), 482
c-lh: 0.5*0.15*0.035^2*120/1.0546e-34/1e32
---
## The wreck of the probe {#sonda}

In the dune desert to the west of {{colonia}} lies the wreck of an atmospheric probe launched by the first settlers to study the high-altitude winds. It is a long, thin cylinder, with four flexible aerials that stuck out from the body like whips. According to the notebooks of the group that built it, the probe was meant to spin about its own long axis, in order to stay stable like a top. A few hours after the launch, instead, it began to rotate crosswise, with its ends describing circles, and its aerial stopped pointing towards the colony. Ravi Menon has read the notebooks and wants to understand what was wrong with the calculations. The answer leads to the limits of the model used in all the modules of the planet, the rigid body rotating about a fixed axis.

## The model and its hypotheses {#ipotesi}

The model supposes three things. The body is rigid: the distances between its pieces do not change. The axis of rotation is fixed, or else the angular momentum is parallel to the angular velocity. The quantities involved are so large compared with the atomic scale that classical physics is enough. Each hypothesis has a domain of validity, and the probe broke the first.

## Bodies that deform {#deformano}

For a body rotating about an axis with moment of inertia $I$, the kinetic energy can be written as a function of the angular momentum,

$$ K = \frac{L^2}{2I} . $$

A body rotating freely in space conserves its angular momentum, because no external torque acts on it. If, however, it is slightly deformable, like the probe with its flexible aerials, every small oscillation of the moving parts dissipates energy as heat. For constant angular momentum, the energy can decrease only if the moment of inertia about the axis of rotation increases. The body slides slowly towards rotation about the axis of greatest moment of inertia, the one that, for a long cylinder, is perpendicular to the long axis. The probe, which had started by spinning about the axis of smallest moment of inertia, toppled over.

On Earth the same fate befell Explorer 1 in 1958, the first satellite of the United States: a long, thin cylinder with four whip aerials, set spinning about its own long axis, which shortly after the launch passed to a crosswise rotation. The radio astronomer Ronald Bracewell and Owen Garriott explained the phenomenon in an article in Nature the same year, and the engineers of the Jet Propulsion Laboratory drew from it the rule that since then has guided the design of spin-stabilised satellites: a body that dissipates energy can spin stably only about the axis of greatest moment of inertia.

## Axes that wobble {#assi}

The second hypothesis falls for bodies without symmetry with respect to the axis. In a general body the angular momentum and the angular velocity point in different directions, and the link between the two vectors is given by the inertia tensor, a table of nine numbers that replaces the single moment of inertia. There always exist three perpendicular directions, the principal axes, about which the two vectors are parallel. If a body rotates about a fixed axis different from a principal axis, the angular momentum turns with the body, and to make it turn a torque is needed that the bearings have to supply at every revolution. It is the reason why the wheels of a car have to be balanced with small weights: an unbalanced wheel shakes the steering wheel, because its axis of rotation is slightly different from a principal axis.

## Braked planets {#maree}

A planet too deforms. The gravity of the Moon raises on the Earth two tidal bulges, which the Earth’s rotation drags a little ahead of the direction of the Moon. The Moon pulls the nearer bulge back, and this torque slows down the rotation of the Earth. The total angular momentum of the system is conserved: what the Earth loses in its rotation, the Moon gains in its orbital motion, and it moves away. Measurements with lasers aimed at the reflectors left by the Apollo missions show that the average distance of the Moon grows by about 3.8 cm a year. The calculation based on the tides predicts a lengthening of the day of about 2.3 thousandths of a second a century; the records of ancient eclipses, analysed by Stephenson, Morrison and Hohenkerk in 2016, indicate an average lengthening of about 1.8 thousandths of a second a century over the last twenty-seven centuries, because other effects, such as the slow rising of the crust freed from the ice, speed up the rotation a little.

The Moon, which is smaller, has already completed this process: the tides raised by the Earth braked it until it turned on itself in the same time in which it goes round the Earth, and for this reason it always shows the same face. On a planet without a large moon nearby, the tides are due almost only to the star, and the brake on the rotation is much weaker.

## An angular momentum without rotation {#spin}

The third hypothesis falls on the atomic scale. The angular momentum of particles is quantised: its components take only multiples of the reduced Planck constant, $\hbar \approx 1.05 \times 10^{-34}$ J·s, or of half of it. The electron possesses an intrinsic angular momentum, spin, equal to $\hbar/2$, which has nothing to do with the rotation of a rigid body: an electron imagined as a small spinning ball would need a surface faster than light to produce it. For macroscopic bodies the quantisation is invisible. Ravi’s top has an angular momentum equal to about {{lh|1}} × 10³² times $\hbar$, and the jumps between one value and the next are too small to be observed.

## What remains valid {#valido}

Outside the domain of the rigid body the tools of calculation change: the inertia tensor, the equations of deformable bodies, quantum mechanics. The conservation of angular momentum, instead, holds in all the cases seen: in the probe that topples over, in the planet braked by tides, in atoms. It is one of the most general laws of physics, linked to the fact that space has the same properties in all directions.

## Check questions {#controllo}

::: esercizio Energy at constant angular momentum [base]
A free body passes, conserving its angular momentum, from a rotation about an axis with moment of inertia 2 kg·m² to a rotation about an axis with moment of inertia 5 kg·m². What fraction of its kinetic energy does it keep?
>>> soluzione
$K = L^2/(2I)$: for the same $L$, the energy passes from $L^2/4$ to $L^2/10$, that is to two fifths.
:::

::: esercizio The Moon in a century [medio]
By how much does the Moon move away in a century, at the rate measured with the lasers?
>>> soluzione
About $3.8 \times 100 = 380$ cm, a little less than four metres.
:::

::: esercizio The probe designed well [avanzato]
How should the settlers have designed the probe so that its rotation would be stable even with the flexible aerials?
>>> soluzione
By making it rotate about the axis of greatest moment of inertia: for example with a disc shape, wider than it is long, or else by eliminating the dissipation in the aerials and controlling the attitude with small rockets.
:::

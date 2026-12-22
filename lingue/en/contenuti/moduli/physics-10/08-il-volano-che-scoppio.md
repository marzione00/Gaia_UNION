---
id: m08
titolo: The flywheel that burst
sottotitolo: The log of a wreck tells how a technician doubled the revolutions of a flywheel to double its energy, and how two mistakes in calculation, one on the units and one on the proportionality, ended with the flywheel in pieces
tipo: errore
livello: base
minuti: 30
luogo: sito:relitto
concetti: rotational kinetic energy; flywheels and energy storage; moment of inertia; notable moments of inertia; angular position and velocity; relation between angular and linear quantities
fonti: Book of the galaxy, chapter “Rotation and moment of inertia”, paragraph “Rotational energy and rolling”; S. Timoshenko, J. N. Goodier, Theory of Elasticity (McGraw-Hill, 1970), on the rotating disc; the log of the wreck is invented
---
## The burst casing {#cassa}

The wreck on the beach to the west of {{colonia}} is the hull of a cargo ship that ran aground in the years of the foundation. Henrik Aalto and Ravi Menon visit it to recover bearings and cables, and in the engine room they find a steel casing burst open from the inside: it contained the flywheel of the emergency system, a steel disc that, by spinning, stored energy to be given back to the engines in case of failure. Fragments of the disc are embedded in the opposite wall. In the ship’s log, on a page dated a few days before the stranding, a technician noted down the calculations by which he had decided to modify it.

## The calculation in the log {#conto}

The technician writes that the flywheel is a solid disc of 50 kg and 30 cm in radius, with moment of inertia $\tfrac12 M R^2 = 2.25$ kg·m², and that it spins at 6000 revolutions per minute. He calculates the energy like this:

$$ K = \tfrac12 \times 2.25 \times 6000^2 = 4.05 \times 10^7\ \text{J} . $$

Then he notes that forty megajoules are too few for the new pumps, which demand twice as much, and concludes: to double the energy it is enough to double the revolutions. The governor is set to 12,000 revolutions per minute. Three days later the log reports the bursting of the flywheel during the trial.

## The first mistake {#unita}

Ravi finds the first mistake at once: the technician has put into the formula the revolutions per minute in place of the angular velocity in radians per second. One revolution is $2\pi$ radians and one minute sixty seconds, so 6000 revolutions per minute correspond to $6000 \times 2\pi/60 \approx 628$ rad/s. The true energy was

$$ K = \tfrac12 \times 2.25 \times 628^2 \approx 4.4 \times 10^5\ \text{J} , $$

about ninety times less than what is written in the log. The factor of error is $(60/2\pi)^2$, about 91. The flywheel contained less than half a megajoule, and the pumps could never have counted on forty. The mistake on the units, by itself, was harmless for the flywheel; it led the technician, however, to look for an enormous increase in energy.

## The second mistake {#proporzione}

The second mistake is more insidious. The energy of rotation is proportional to the square of the angular velocity: when the revolutions double, the energy becomes four times as large. At 12,000 revolutions per minute the flywheel contained about 1.8 MJ, four times the starting energy. The technician wanted twice the energy and obtained four times as much, and with four times the energy the mechanical stress in the disc grew in the same proportion.

## Why the disc gives way {#sforzo}

Every piece of the disc, in order to go round in a circle, needs a centripetal force, which the rest of the disc supplies by pulling it towards the axis. The material is therefore in tension, and the stress grows with the square of the velocity of the rim. For a thin ring the internal stress is about $\rho v^2$, where $\rho$ is the density and $v$ the velocity of the rim; for a solid disc the maximum stress, at the centre, is about four tenths of that value, according to the theory of elasticity.

At 6000 revolutions per minute the rim of the flywheel was travelling at about 188 m/s, and the maximum stress in the disc was about 115 million pascals, bearable for a structural steel, which begins to deform permanently at around 250 million pascals. At 12,000 revolutions per minute the rim was travelling at 377 m/s, and the maximum stress rose to about 460 million pascals, well beyond the limit. The disc deformed, cracked and split into fragments that flew off along the tangent to their circular trajectory, with a total energy of almost two megajoules.

## The correction {#correzione}

To double the energy without changing the disc, it was enough to increase the angular velocity by the factor $\sqrt2$, to about 8500 revolutions per minute, with a stress double the initial one, about 230 million pascals, at the limit of the material. The prudent choice was a second identical flywheel, or else a larger flywheel, because the moment of inertia grows with the square of the radius. For a flywheel meant to spin very fast, moreover, the material counts: the energy that a flywheel can contain for every kilogram depends on the ratio between the strength of the material and its density, and the module on the design of a flywheel shows how far carbon fibres outdo steel.

## How a flywheel is protected {#protezione}

Henrik shows Ravi what was missing from the casing of the wreck. A carefully designed flywheel has several defences. The first is a speed limiter independent of the governor, which disconnects the motor if the speed slightly exceeds the design value: in the wreck it had been set together with the governor, with the same mistake. The second is the container, a thick steel cylinder, sized to absorb the energy of the fragments in the worst case, that is the total energy of the flywheel at the maximum speed allowed. The third is inspection: a disc that spins for years accumulates load cycles, and small cracks, grown at every start and at every stop, can make it give way at speeds lower than that calculated for the intact material.

Finally, the position counts. Flywheels of great energy are installed below floor level, so that any fragments, flying off along the tangent, end up in the ground and far from people. The engine room of the wreck, with the flywheel mounted beside the wall, broke all these rules.

## Mistakes of the same family {#famiglia}

For Ravi’s class Henrik collects other mistakes that are met in calculations on rotation. Using the diameter in place of the radius in the moment of inertia, and being wrong by a factor of four. Using $MR^2$ for a solid disc, and doubling the moment of inertia. Forgetting that the energy grows with the square of the angular velocity, and greatly underestimating the risk of an increase in revolutions. All of them are discovered with the same check: an order of magnitude estimated in one’s head before trusting the result.

## Check questions {#controllo}

::: esercizio The conversion [base]
Convert 3000 revolutions per minute into radians per second.
>>> soluzione
$3000 \times 2\pi/60 \approx 314$ rad/s.
:::

::: esercizio The diameter [base]
A student calculates the moment of inertia of a disc of 50 kg using the diameter of 0.60 m in place of the radius. By how much are they wrong?
>>> soluzione
They obtain $\tfrac12 \times 50 \times 0.36 = 9$ kg·m² instead of 2.25 kg·m², four times the correct value.
:::

::: esercizio Three times the revolutions [medio]
If the technician had tripled the revolutions, by how much would the energy and the maximum stress in the disc have grown?
>>> soluzione
Both nine times: the energy to about 4 MJ, the maximum stress to about 1000 million pascals, four times the limit of structural steel.
:::

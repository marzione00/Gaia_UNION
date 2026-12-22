---
id: m02
titolo: The moment of inertia
sottotitolo: The energy of a rotating body, the quantity that measures its resistance to a change of rotation and the torque that changes it, studied on the drum of the mine winch
tipo: capitolo
livello: applica
minuti: 55
luogo: sito:miniera
concetti: rotational kinetic energy; moment of inertia; notable moments of inertia; parallel-axis theorem; torque and angular acceleration; rigid body
fonti: Book of the galaxy, chapter “Rotation and moment of inertia”, paragraphs “Angular kinematics and rigid bodies” and “Notable moments of inertia”; D. Kleppner, R. Kolenkow, An Introduction to Mechanics (Cambridge University Press, 2014), chapter 7
c-id: 0.5*600*0.8^2
c-ie: 0.5*600*0.8^2/0.8^2
c-aa: 300*g/(300+0.5*600*0.8^2/0.8^2)
c-tt: 300*(g-300*g/(300+0.5*600*0.8^2/0.8^2))
c-tq: 300*(g-300*g/(300+0.5*600*0.8^2/0.8^2))*0.8
c-al: 300*g/(300+0.5*600*0.8^2/0.8^2)/0.8
c-vv: sqrt(2*300*g/(300+0.5*600*0.8^2/0.8^2)*5)
c-kb: 0.5*300*2*300*g/(300+0.5*600*0.8^2/0.8^2)*5
c-ut: 300*g*5
c-ir: 600*0.8^2
c-ar: 300*g/(300+600)
c-ip: 0.5*600*0.8^2+600*0.3^2
c-l1: 100*g/400
c-a5: 50*g/350
c-t5: sqrt(4/(50*g/350))
c-kg: sqrt(0.5*0.8^2)
---
## The drum of the winch {#tamburo}

In the shaft of the working mine, to the west of {{colonia}}, a winch raises the ore in steel buckets hung from a cable. The cable winds onto a drum, a steel cylinder eighty centimetres in radius and six hundred kilograms in mass, which a motor turns. Henrik Aalto, called in for a problem with the brake, explains to Ravi Menon what would happen if the brake gave way with a full bucket hanging: the bucket would come down, the cable would unwind, the drum would turn faster and faster. But how fast? The answer requires a quantity that describes how a body resists a change in its own rotation.

## The energy of a rotating body {#energia}

A rotating rigid body possesses kinetic energy, even if as a whole it stays where it is: every piece of it moves along a circle. A small piece of mass $m_i$, at a distance $r_i$ from the axis, has a velocity $\omega\, r_i$ and a kinetic energy $\tfrac12 m_i \omega^2 r_i^2$. Adding up over all the pieces, and observing that the angular velocity is the same for all, the kinetic energy of the body is

$$ K = \tfrac12\, I\, \omega^2 , \qquad I = \sum_i m_i\, r_i^2 . $$

The quantity $I$ is the moment of inertia of the body with respect to the axis of rotation, and is measured in kilogram metres squared. In the formula for the energy it takes the place that mass takes in the kinetic energy of translation, and angular velocity takes the place of velocity.

## The mass and its distance {#distanza}

The moment of inertia depends on the mass, but also on where the mass is. Every piece counts with the square of its distance from the axis: one kilogram at one metre from the axis counts as much as four kilograms at half a metre. Two bodies of the same mass may have very different moments of inertia.

The drum of the winch is a solid cylinder. If its mass were all concentrated on the rim, as in a thin ring, its moment of inertia would be the mass times the square of the radius, about {{ir|0}} kg·m². In a solid cylinder, instead, a lot of mass is near the axis, and the calculation, which adds up the contributions of concentric rings of growing radius, gives half: $I = \tfrac12 M R^2$, about {{id|0}} kg·m². For a solid sphere the factor falls to two fifths, because a sphere has even more mass near the axis; for a thin rod rotating about its centre it is a twelfth of the mass times the square of the length.

The book of the galaxy collects in a table the moments of inertia of the most common bodies. They all have the same form: the mass times the square of a characteristic length, multiplied by a pure number that depends on the shape and on the axis.

## Parallel axes {#assi}

The moment of inertia also depends on the axis. The drum, mounted on a shaft that passes through its centre, has the moment of inertia calculated above. If the same drum rotated about a parallel axis, shifted by thirty centimetres from the centre, its moment of inertia would increase. The parallel-axis theorem says by how much: the moment of inertia with respect to any axis is that with respect to a parallel axis passing through the centre of mass, plus the mass times the square of the distance between the two axes,

$$ I = I_\text{cm} + M\, d^2 . $$

For the drum shifted by thirty centimetres, the moment of inertia would rise to about {{ip|0}} kg·m². The theorem explains why a drum mounted off centre is dangerous: besides requiring more energy to turn, it shakes the shaft at every revolution, because its centre of mass describes a circle. One module of the planet gives the proof of it.

## Torque {#momento}

To make a body turn, or to change its rotation, what counts, besides the magnitude of a force, is the point and the direction in which it is applied. A door opens easily if it is pushed near the handle, with difficulty if it is pushed near the hinges, not at all if it is pushed towards the hinges. The quantity that measures how effective a force is in making a body rotate about an axis is the torque of the force,

$$ \tau = r\, F \sin\varphi , $$

where $r$ is the distance from the axis of the point at which the force is applied and $\varphi$ the angle between the force and the segment that goes from the axis to the point. The torque is greatest when the force is perpendicular to the segment, zero when the force points towards the axis. It is measured in newton metres.

## The second law of rotation {#seconda}

For a rigid body rotating about a fixed axis, the resultant torque of the forces is equal to the moment of inertia times the angular acceleration:

$$ \tau = I\, \alpha . $$

It is Newton’s second law for rotation, and it is derived by applying the second law to every piece of the body and adding up: the internal forces between the pieces, equal and opposite and along the same straight line, give torques that cancel. The moment of inertia, in this law, takes the place of the mass: a body with a large moment of inertia requires a large torque to change its rotation, as a heavy body requires a large force to change its velocity.

## The brake that gives way {#freno}

Now Henrik can be answered. A bucket of 300 kilograms hangs from the cable, which is wound on the drum. If the brake gives way, the bucket comes down with an acceleration $a$, and the drum turns with an angular acceleration $\alpha = a/R$, because the cable does not slip. The bucket is acted on by the weight, downwards, and by the tension of the cable, upwards: $m g - T = m a$. The drum is acted on by the torque of the tension, $T R$: $T R = I \alpha = I a/R$. Putting the two equations together,

$$ a = \frac{m g}{m + I/R^2} . $$

The drum behaves like an additional mass, equal to its moment of inertia divided by the square of the radius, which the weight of the bucket has to drag along. For the drum of the winch, this equivalent mass is about {{ie|0}} kg, the same as that of the bucket, and the bucket comes down with an acceleration of about {{aa|2}} m/s², half of gravity. The tension of the cable is about {{tt|0}} N, the torque on the drum about {{tq|0}} N·m, the angular acceleration about {{al|2}} rad/s².

If the drum were a thin ring of the same mass, the equivalent mass would be double, and the bucket would come down more slowly, at about {{ar|2}} m/s². The shape of the drum counts as much as its mass.

## Measuring the moment of inertia {#misurare}

The calculation of $\tfrac12 MR^2$ assumes a uniform cylinder, and the real drum has a hub, two flanges and a shaft. Henrik prefers to measure. He hangs from the cable a standard mass of 50 kilograms, lets it come down from rest for two metres, with the brake off, and measures the time with a stopwatch. From the law of uniformly accelerated motion he obtains the acceleration, $a = 2h/t^2$, and from the relation found above he obtains the moment of inertia,

$$ I = m R^2 \left( \frac{g}{a} - 1 \right) . $$

If the drum really were a uniform cylinder, the standard mass would come down with an acceleration of about {{a5|2}} m/s² and would take about {{t5|2}} s for the two metres. A longer time indicates a greater moment of inertia, that is mass shifted towards the rim, as happens with heavy flanges. The method has a weak point that Henrik knows: the friction in the bearings brakes the drum and makes the moment of inertia seem larger than it is. To correct for it, he repeats the trial with two different masses and compares the results, because friction counts for more in the trial with the light mass.

A compact way of summing up the distribution of the mass is the radius of gyration, the distance from the axis at which all the mass would have to be concentrated in order to obtain the same moment of inertia: $k = \sqrt{I/M}$. For a solid cylinder it is the radius divided by the square root of two, about {{kg|2}} m for the drum; for a thin ring it coincides with the radius.

## Orders of magnitude {#ordini}

At the end of the day at the mine Ravi compiles a table of the moments of inertia that he has met in the colony, to get an idea of the quantities involved. A bicycle wheel is about a tenth of a kg·m². The door of the winch room, a steel plate one metre wide, about sixty. The drum of the winch, as calculated above, almost two hundred. The rotor of one of the large turbines of the power station, with its three blades fifty metres long, tens of millions. The planet, finally, a number with thirty-eight digits.

The table shows that the moment of inertia grows much faster than the mass, because every dimension counts squared. A rotor ten times longer, with the same shape and the same material, has a mass a thousand times greater and a moment of inertia a hundred thousand times greater. For this reason large turbines speed up and slow down slowly, and for this reason flywheels are built wide and with their mass on the rim.

## Where the energy goes {#dove}

After falling five metres, the bucket travels at about {{vv|2}} m/s. Its kinetic energy is about {{kb|0}} J, and the drum, which turns with the corresponding angular velocity, has exactly the same kinetic energy of rotation, because its equivalent mass is equal to that of the bucket. The sum, about {{ut|0}} J, is the potential energy lost by the bucket in five metres. The conservation of energy holds for rotating bodies too, provided the energy of rotation is counted: a part of the energy of the falling bucket goes into the drum, and this is why the bucket comes down more slowly than a stone.

## What to take with you {#portare}

A rotating body has a kinetic energy $\tfrac12 I \omega^2$, where the moment of inertia $I$ adds up the masses of its pieces times the square of their distance from the axis. The moment of inertia depends on the mass, on its distribution and on the axis; the parallel-axis theorem calculates it for a shifted axis. The torque of a force measures its capacity to make things rotate, and the second law of rotation, $\tau = I\alpha$, links the resultant torque to the angular acceleration. The table of the notable moments of inertia is in the paragraph of the book [“Notable moments of inertia”](unit:physics-10#g-momenti-notevoli).

## Check questions {#controllo}

::: esercizio Two wheels [base]
A bicycle wheel of 1.2 kg, with almost all its mass on the rim of radius 0.33 m, and a solid disc of the same mass and the same radius. Which of the two has the greater moment of inertia, and by how much?
>>> soluzione
The wheel, like a ring: $1.2 \times 0.33^2 \approx 0.131$ kg·m². The disc: half, about 0.065 kg·m².
:::

::: esercizio The door [base]
A door 0.9 m wide is pushed with 20 N, at right angles, first on the edge opposite the hinges and then 30 cm from the hinges. What is the torque in the two cases?
>>> soluzione
On the edge: $0.9 \times 20 = 18$ N·m. At 30 cm: $0.3 \times 20 = 6$ N·m, a third.
:::

::: esercizio The lighter bucket [medio]
With the same drum, a bucket of 100 kg comes down freely. What acceleration does it reach? Why is it smaller than that of the 300 kg bucket?
>>> soluzione
$a = 100\,g/(100 + 300) = g/4$, about {{l1|2}} m/s². The drum, with its equivalent mass of 300 kg, counts for more than the light bucket, which has to drag it along.
:::

---
id: m04
titolo: The whirlwind on the dunes
sottotitolo: Analogy told among the barchans of Osnor, while a dust devil crosses the plain, to understand with the wind that turns around its centre how the magnetic field turns around a wire, why outside the wire it falls as the inverse of the distance and inside it grows with it, what circulation means and where the comparison with the wind stops working
tipo: analogia
livello: base
minuti: 25
luogo: raro:barcane
concetti: field of a wire and of a loop; Ampère's law; forces between currents
fonti: Book of the galaxy, chapter “Currents, dipoles and planetary dynamos”, paragraphs “Currents that generate fields: the Biot-Savart law”, “Forces between currents” and “Ampère’s law”
---
The barchans of Osnor are crescent-shaped dunes of dark sand that dot a plain to the south of {{colonia}}. In the hottest hours of the day the surface warms up so much that the thin air above it rises in swirling columns, and the plain fills with dust devils, whirlwinds hundreds of metres tall that wander slowly among the dunes. Ngozi Okeke takes Edoardo Caprioli there in the rover, to replace an anemometer of the village’s network. The settlers look on the whirlwinds with affection, because as they pass over the roof of solar panels they sweep the dust off it. A whirlwind approaches, and Ngozi stops the rover at a safe distance.

## The wind that turns {#vento}

Ngozi shows Edoardo the readings of three anemometers of the network, which the whirlwind has just crossed. The wind turns around the centre of the whirlwind, always perpendicular to the direction of the centre. Outside the core, a column of about five metres radius, the speed falls with the distance: at five metres 15 metres per second, at ten metres about 7.5, at twenty about 3.7. The speed is inversely proportional to the distance from the centre. Inside the core, instead, the air turns like a rigid body, and the speed grows from the centre, where it is zero, to the edge.

Edoardo recognises the magnetic field of a thick wire carrying a current. Outside the wire the field turns around it, perpendicular to the direction of the wire, and falls as $\mu_0 I/(2\pi r)$; inside the wire, if the current is spread uniformly, it grows linearly from the centre to the surface. The whirlwind draws in the air the same pattern that iron filings draw around a cable.

## Circulation {#circuitazione}

Ngozi proposes a sum. Imagine travelling round a circle about the whirlwind, multiplying the speed of the wind by the length of the circle. At five metres we obtain $15\times2\pi\times5$, about 470 square metres per second; at ten metres $7.5\times2\pi\times10$, the same number; at twenty, the same again. Outside the core the product does not change, and fluid dynamicists call it the circulation of the vortex. Inside the core it is smaller, and grows with the area of the circle.

It is the exact equivalent of Ampère’s law. The circulation of the field around a wire is $B\cdot2\pi r = \mu_0 I$ for any circle that encloses all the current, and for a circle inside the wire it is $\mu_0$ times the enclosed current alone. In the whirlwind the part of the wind that counts is the rotation enclosed by the circle, in the wire the current enclosed. Edoardo notes that, in the comparison, the current corresponds to the rotation of the core, and Ngozi approves: as a current makes the field turn around itself, the rotating core makes the air around it turn.

## A measurement on foot {#camminando}

Ngozi tells Edoardo how the village’s meteorologists measure the strength of a whirlwind without going into it. They set up a ring of anemometers around the point where the whirlwind passes, at different distances, and for each anemometer they multiply the component of the wind tangent to the ring by the stretch of ring that the anemometer represents. The sum gives the circulation even with the whirlwind off the centre of the ring, because where it is closer the wind is stronger, where it is further away weaker, and the two effects compensate in the sum. Edoardo recognises the clamp meter, which measures the current of a cable whatever its position between the jaws. For cables too thick for a clamp, Ngozi adds, technicians do just as the meteorologists do: they place a few field sensors around the cable, add up the tangent components multiplied by the stretches, and from Ampère’s law obtain the current. The more sensors they use, the closer the sum comes to the true circulation.

## Where the wind is wrong {#limite}

The whirlwind passes a hundred metres or so away and moves off towards the dunes, and Ngozi sets off again with the rover. Along the way she lists for Edoardo the points at which the analogy stops working. Wind is air that really moves and carries dust with it; the magnetic field has no matter in motion, and its lines are only a way of representing it. The whirlwind, besides, sucks in air from below and pushes it upwards, and so its motion also has a radial part and a vertical part; the field of a wire is circular only. Finally whirlwinds and wires interact in different ways. Two whirlwinds that turn in the same direction, close together, rotate around each other; two wires carrying currents in the same direction attract and, if they are free to move, come together until they touch. The forces between currents have a law of their own, which the wind does not imitate.

Edoardo asks whether the comparison also holds for the shape of the field far from a loop. Ngozi thinks about it and answers that a smoke ring, which turns on itself as it advances, produces around itself a flow of air with the same shape as the field of a loop carrying a current, and that the physicists of the nineteenth century used this very resemblance to imagine fields. The wind helps to see the geometry; for the numbers the laws of the field are needed.

## What remains {#bilancio}

The wind of a whirlwind turns around the centre like the field around a wire: outside the core it falls as the inverse of the distance, inside it grows linearly, and the product of the speed and the length of an outer circle, the circulation, stays constant like the circulation of the field, $\mu_0 I$. The comparison shows the shape of the field and the meaning of Ampère’s law. It is wrong about the nature of the field, which carries no matter, about the vertical and radial motion of the whirlwind and about forces: two currents in the same direction attract, while two whirlwinds turning the same way rotate around each other.

## Check questions {#controllo}

::: esercizio The circulation of the whirlwind [base]
8.0 m from the centre of a whirlwind the wind blows at 6.0 m/s. What is the circulation, and what speed do you expect at 16 m?
>>> soluzione
The circulation is $6.0\times2\pi\times8.0 \approx 300$ m²/s. At 16 m the speed is half as much, 3.0 m/s.
:::

::: esercizio The wire from the field [medio]
Around a cable the field is 50 µT at 4.0 cm from its axis. What current does the cable carry?
>>> soluzione
From Ampère’s law $I = 2\pi rB/\mu_0 = 2\pi\times0.040\times5.0\times10^{-5}/(4\pi\times10^{-7}) = 10$ A.
:::

::: esercizio Inside the core [avanzato]
A cable of 1.0 cm radius carries 200 A spread uniformly. What current does a circle of 0.40 cm radius enclose, and what is the field on it? What is the equivalent in the whirlwind?
>>> soluzione
The current enclosed is $200\times(0.40/1.0)^2 = 32$ A, and $B = \mu_0\times32/(2\pi\times0.0040) = 1.6\times10^{-3}$ T. In the whirlwind it corresponds to the rotation enclosed by a circle inside the core, where the speed grows with the distance from the centre.
:::

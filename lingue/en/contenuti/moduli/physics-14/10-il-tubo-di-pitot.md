---
id: m10
titolo: The Pitot tube
sottotitolo: The biography of an instrument, from the bent tube with which Henri Pitot measured the current of the Seine in 1732 to the probe that measures the velocity of aircraft, read in the log of a descent probe that crashed near the colony
tipo: strumento
livello: applica
minuti: 35
luogo: sito:sonda
concetti: Bernoulli's equation; Venturi effect; manometers and barometers; absolute and gauge pressure; limits of the ideal fluid
fonti: Book of the galaxy, chapter “Fluids and pressure”, paragraph “Fluids in motion: applications of Bernoulli’s equation”; H. Pitot, “Description d’une machine pour mesurer la vitesse des eaux courantes”, Histoire de l’Académie royale des sciences (Paris, 1732)
c-ra: pPa*(co2*0.044+(1-co2)*0.028)/(8.314*T)
c-qd: 0.5*pPa*(co2*0.044+(1-co2)*0.028)/(8.314*T)*20^2
c-hd: 0.5*pPa*(co2*0.044+(1-co2)*0.028)/(8.314*T)*20^2/(1000*g)*100
c-ve: sqrt(2*0.5*pPa*(co2*0.044+(1-co2)*0.028)/(8.314*T)*20^2/1.225)
c-vs: sqrt(2*900/(pPa*(co2*0.044+(1-co2)*0.028)/(8.314*T)))
c-hr: 0.5*1000*0.8^2/(1000*g)*100
---
## The probe {#sonda}

To the south of {{colonia}}, in a hollow of fine sand, lies what remains of a descent probe, launched from orbit in the years of exploration to measure the planet’s atmosphere before the settlers arrived. The torn parachute is still caught among the rocks; the shell, dented, keeps in its nose a small projecting metal tube, bent at a right angle, with a hole facing forwards. Jonah Petrakis recognises it: it is a Pitot tube, the instrument that the probe used to measure its own velocity with respect to the air. Lieke Vermeulen, who recovered the memory of the probe years ago, shows him the log of the last measurements.

## Pitot’s idea {#pitot}

In 1732 the French engineer Henri Pitot presented to the Academy of Sciences in Paris a simple device for measuring the velocity of the current of a river: a glass tube bent at a right angle, with its lower end immersed in the water and facing the current, and its upper end vertical, above the surface of the water. The water that enters the tube stops, and climbs in the vertical stretch beyond the level of the river. Pitot used the device to measure the current of the Seine, in Paris, at different depths.

The principle can be understood with Bernoulli’s equation, which Daniel Bernoulli would publish six years later. A thread of water that arrives with velocity $v$ at the mouth of the tube comes to a halt there, and at the stopping point, the stagnation point, its kinetic energy has been transformed into pressure:

$$p_0 = p + \tfrac12 \rho v^2.$$

The stagnation pressure $p_0$ exceeds the static pressure $p$ of the river by the dynamic pressure $\tfrac12 \rho v^2$, and the water in the tube climbs above the free surface by a height $h = v^2/(2g)$. For a current of 0.8 m/s, on the planet, the difference in level is about {{hr|1}} centimetres: by measuring $h$ we obtain $v = \sqrt{2gh}$, the same formula as Torricelli’s read in reverse.

## From the river to the air {#aria}

For air, the Pitot tube has to be combined with a second opening, at the side, which measures the static pressure of the air flowing past the instrument, without stopping it. The difference between the stagnation pressure and the static pressure, measured by a manometer, gives the dynamic pressure, and from this the velocity:

$$v = \sqrt{\frac{2(p_0 - p)}{\rho}}.$$

In the course of the nineteenth and twentieth centuries the instrument was improved several times, up to the combined tube, with the front opening and the side openings in the same tapered body, which today projects from the nose or from the wings of almost all aircraft. The instruments on board transform the difference in pressure into the velocity that the pilot reads on the dial.

## The missing density {#densita}

The formula contains an important detail: the density of the air. One of the colony’s drones flying at 20 metres per second, in the dense air of the planet, produces in its Pitot tube a dynamic pressure of about {{qd|0}} pascals, which a water manometer would translate into a difference in level of about {{hd|1}} centimetres. On Earth, at sea level, the same dynamic pressure would correspond to a velocity of about {{ve|1}} m/s, because the air is less dense.

Aircraft on Earth have always lived with this problem. The main dial of an aircraft shows an indicated velocity, calculated with the density of the air at sea level; at height, where the air is thinner, the true velocity with respect to the air is higher than the indicated one. The indicated velocity, however, has a merit: it measures directly the dynamic pressure, that is the quantity on which the lift of the wings and the resistance of the air depend. A pilot flying at a certain indicated velocity knows how the aircraft will respond, whatever the height.

## The log of the probe {#registro}

The log of the probe covers the last minutes of the descent. Under the parachute, the Pitot tube measures a dynamic pressure of about 900 pascals, and the probe calculates its velocity with respect to the air, about {{vs|0}} m/s, a regular descent. Then, two kilometres from the ground, the dynamic pressure collapses to zero in a few seconds, while the accelerometer on board goes on recording the same braking force of the parachute. The probe’s computer, convinced that it has stopped, releases the parachute to prepare for landing with the retrorockets; the probe falls, and the retrorockets fire too late.

Lieke explains to Jonah what had happened: the front opening of the Pitot tube had been blocked, probably by the sand raised by a storm that the probe was crossing. With the hole closed, the air in the tube ceases to be renewed by the stream, and the measured pressure becomes the one that has remained trapped, which depends on the height and on the temperature and ceases to say anything about the velocity.

The episode has a real and tragic precedent. On 1 June 2009 an airliner flying from Rio de Janeiro to Paris crossed, at night, an area of storm clouds above the Atlantic; its Pitot tubes were blocked for some tens of seconds by ice crystals, the indicated velocities became inconsistent, the autopilot disengaged and the crew did not manage to regain control of the aircraft, which fell into the sea. After the accident the Pitot tubes of that model were replaced, and the training of pilots for unreliable velocity indications was revised.

## What it really measures {#misura}

In his notebook Jonah writes that the Pitot tube measures a difference in pressure, and that the velocity is a consequence deduced with a theory and with a value for the density. If the theory ceases to hold, as when the air goes as fast as sound and becomes compressible, or if the density is wrong, or if the hole is blocked, the calculated velocity is wrong. For this reason probes and aircraft carry several Pitot tubes, and their computers compare the velocities with those obtained from other instruments, such as navigation receivers and accelerometers.

## Check questions {#controllo}

::: esercizio The Pitot tube in the river [base]
A Pitot tube immersed in the river shows the water 5 centimetres above the free surface. What is the velocity of the current, on the planet?
>>> soluzione
$v = \sqrt{2gh} = \sqrt{2 \times {{g|2}} \times 0.05} \approx 0.93$ m/s.
:::

::: esercizio The indicated velocity [medio]
A drone with its Pitot tube calibrated for the Earth’s air at sea level, 1.225 kg/m³, flies on the planet at 20 m/s. What velocity does it indicate?
>>> soluzione
The true dynamic pressure is about {{qd|0}} Pa; the instrument calculates $v = \sqrt{2 \times {{qd|0}}/1.225} \approx {{ve|1}}$ m/s, a higher velocity than the real one.
:::

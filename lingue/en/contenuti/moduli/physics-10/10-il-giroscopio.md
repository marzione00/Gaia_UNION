---
id: m10
titolo: The gyroscope
sottotitolo: How a navigation gyroscope found in a crate of equipment is made and how it works, from Foucault’s suspended top to the gyrocompass of ships as far as the tiny vibrating sensors of phones
tipo: strumento
livello: applica
minuti: 40
luogo: minore:attrezzatura
concetti: gyroscopes and precession; angular momentum; conservation of angular momentum; torque and angular acceleration; rotation of the planet; moment of inertia
fonti: Book of the galaxy, chapter “Rotation and moment of inertia”, paragraph “Conservation of angular momentum”; Encyclopaedia Britannica, entries “Gyrocompass” and “Elmer Ambrose Sperry”; EBSCO Research Starters, “Anschütz-Kaempfe Invents the First Practical Gyrocompass”
c-ir: 0.8*2*0.05^2*1000
c-om: 20000*2*pi/60
c-ll: 0.8*2*0.05^2*20000*2*pi/60
c-dr: 1e-4/(0.8*2*0.05^2*20000*2*pi/60)*180/pi*3600
c-pl: 360/dayH
c-pr: 360/dayH*sin(40*pi/180)
c-fr: (24/dayH-1)*100
c-ra: (360/dayH*sin(40*pi/180))/(1e-4/(0.8*2*0.05^2*20000*2*pi/60)*180/pi*3600)
c-tw: 0.05*g*0.1
c-ow: 0.05*g*0.1/(0.8*2*0.05^2*20000*2*pi/60)*1000
c-tg: 2*pi/(0.05*g*0.1/(0.8*2*0.05^2*20000*2*pi/60))/60
---
## The instrument in the crate {#cassa}

Among the equipment of an old dismantled ship, Ravi Menon finds a wooden box with a laboratory gyroscope inside. At the centre there is a brass rotor, a disc with a thickened rim, two kilograms in mass and five centimetres in radius, mounted on an axis that turns in two precision bearings. The axis is fixed to a ring, which in its turn can rotate inside a second ring, and the second ring inside a frame. It is the gimbal mounting: the three axes of rotation of the rings are perpendicular to one another, and the rotor can take up any orientation without the frame dragging it along. A small electric motor brings the rotor to twenty thousand revolutions per minute.

## How it works {#funziona}

With its thickened rim, the rotor has a moment of inertia of about eight tenths of $m r^2$, that is about {{ir|1}} thousandths of a kg·m². At twenty thousand revolutions per minute, about {{om|0}} rad/s, its angular momentum is about {{ll|1}} kg·m²/s, directed along the axis.

Ravi lifts the frame and turns it in every direction, and the axis of the rotor stays pointed at the same spot in the room. The gimbal mounting passes on to the rotor only the small torques due to the friction of the pivots, and by the law $\vec\tau = \mathrm d\vec L/\mathrm d t$ a small torque changes a large angular momentum only slightly. A friction torque of one ten-thousandth of a newton metre makes the axis drift by about {{dr|1}} degrees an hour. Without spin, the same torque would make the rotor turn freely; with the spin, the effect is reduced to a slow precession.

## Seeing the planet turn {#pianeta}

The axis of a well-built gyroscope stays fixed with respect to the stars, like the plane of a Foucault pendulum at the pole. Someone looking at it from the floor sees it instead rotate slowly, because the floor turns with the planet. Foucault showed it in 1852, a year after the pendulum, and chose for the instrument a Greek name that means “observing the rotation”. The planet turns by about {{pl|1}} degrees an hour; at forty degrees of latitude the horizontal axis of a free gyroscope seems to rotate around the vertical by about {{pr|1}} degrees an hour. To see it, the drift due to friction has to be much smaller: for the gyroscope in the box the ratio between the apparent rotation and the drift is about {{ra|0}}, sufficient for a demonstration of a few hours, provided the drift is taken into account.

## The gyroscope as a top {#trottola}

Ravi also tries disturbing the gyroscope on purpose. He locks the outer ring, so that the axis of the rotor stays horizontal and can turn only around the vertical, and hangs a weight of fifty grams from one end of the axis, ten centimetres from the centre. If it were not spinning, the rotor would tilt towards the weight at once. When it is spinning, the axis begins instead to turn slowly in a horizontal plane, like the top at the observatory: the torque of the weight, about {{tw|3}} N·m, changes the direction of the angular momentum without lowering it. The angular velocity of precession is the torque divided by the angular momentum, about {{ow|1}} thousandths of a radian per second, and the axis completes a turn in about {{tg|0}} minutes. When he doubles the weight, Ravi measures a precession twice as fast, as the formula predicts.

## The gyrocompass {#bussola}

A free gyroscope keeps its direction, but the initial direction has to be chosen. A gyrocompass finds it by itself. The idea is to constrain the axis of the rotor to the horizontal plane, for example with a weight hung beneath the rotor. When the planet turns, the horizontal plane rotates with it, and the constraint exerts on the rotor a torque that makes it precess towards the meridian. With suitable damping, the axis settles down pointing towards the geographical pole, regardless of the magnetic field.

The first gyrocompass suited to use at sea was built in Germany in 1908 by the firm of Hermann Anschütz-Kaempfe, with the principles developed by Max Schuler. In the United States Elmer Sperry produced one that was simpler to manufacture, installed in 1911 on the battleship Delaware. On a steel ship the magnetic compass is disturbed by the hull and by the electrical circuits; the gyrocompass is immune to this, and for this reason it became the main instrument of ships and submarines.

The effect that orients the compass is proportional to the angular velocity of the planet and to the cosine of the latitude. It is strongest at the equator and vanishes at the poles, where the gyrocompass loses the ability to find north. On {{pianeta}}, which turns faster than the Earth, the effect is stronger by about {{fr|0}} percentage points at the same latitude.

## Without a rotor {#vibranti}

The gyroscopes of phones and drones have lost the rotor. They are silicon structures a few millimetres across, made with the techniques of microelectronics, in which a tiny mass vibrates back and forth along one direction. If the sensor rotates, the Coriolis force pushes the vibrating mass in a perpendicular direction, and the displacement, measured by facing electrodes, is proportional to the angular velocity. These sensors measure the velocity of rotation and do not keep a direction; to reconstruct the orientation their measurements have to be integrated over time, and the small errors build up into a drift that, for the cheapest sensors, reaches many degrees an hour. The most precise navigation instruments use light instead, making two beams go round a ring in opposite directions and measuring the difference between their travel times.

## Using the instrument {#usare}

Before every measurement, Ravi lets the rotor reach its running speed, checking it with an optical rev counter, because the angular momentum, and so the sensitivity to disturbances, depends on the speed. During the measurement he avoids knocking the frame: a knock passes on to the rotor a brief torque that makes it oscillate around its direction, nutation, and confuses the reading for a few seconds. At the end he switches off the motor and lets the rotor slow down by itself, because an abrupt braking strains the bearings.

## Check questions {#controllo}

::: esercizio The angular momentum [base]
A rotor with a moment of inertia of 0.002 kg·m² spins at 30,000 revolutions per minute. What is its angular momentum?
>>> soluzione
$\omega = 30{,}000 \times 2\pi/60 \approx 3140$ rad/s, $L = I\omega \approx 6.3$ kg·m²/s.
:::

::: esercizio The drift [medio]
For the gyroscope in the box, what friction torque would give a drift equal to the apparent rotation of the planet at forty degrees of latitude?
>>> soluzione
The drift is proportional to the torque: it is enough to multiply one ten-thousandth of a N·m by the ratio between the apparent rotation and the drift produced by that torque, about {{ra|1}} ten-thousandths of a N·m.
:::

::: esercizio At the pole [medio]
Why does a gyrocompass cease to work near the poles, while a free gyroscope shows the rotation of the planet at the pole in the clearest way?
>>> soluzione
The compass makes use of the horizontal component of the planet’s rotation, proportional to the cosine of the latitude, which vanishes at the poles. The free gyroscope shows the vertical component, proportional to the sine, which is greatest at the poles.
:::

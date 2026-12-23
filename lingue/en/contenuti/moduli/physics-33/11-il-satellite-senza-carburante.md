---
id: m11
titolo: The satellite without fuel
sottotitolo: A dialogue at the Elmo station, during a pass of the village’s small satellite over the aerial, between a student and the engineer who steers it, who discover together how three coils of wire are enough to turn a satellite in the planet’s field, why those coils cannot make it turn about the direction of the field and what reaction wheels are for, then
tipo: dialogo
livello: applica
minuti: 30
luogo: sito:stazione
concetti: magnetic orientation of satellites; magnetic moment and torque; dipole field; solenoids and toroids
fonti: Book of the galaxy, chapter “Currents, dipoles and planetary dynamos”, paragraphs “Loops and magnetic dipoles” and “Coils that orient satellites”; the dialogue is invented
c-bo: 34*(R/(R+500))^3
---
## The scene {#scena}

The Elmo station stands on a plateau to the north of {{colonia}}, and on its roof turns the aerial that talks to the village’s satellites. Ngozi Okeke spends there the nights on which one of them passes over the station, and tonight Edoardo Caprioli is keeping her company in front of the screens. The satellite, as large as an elongated shoebox and weighing four kilograms, has to turn to point its camera at a crater. Edoardo expects to hear talk of rockets and gas jets, and instead Ngozi types three numbers on the terminal: three currents, in milliamperes.

## The dialogue {#dialogo}

**Edoardo.** Three currents? Doesn’t the satellite have engines?

**Ngozi.** It has three coils. They’re three small rods of magnetic material, as long as a pencil, wound with hundreds of turns of wire, set along three perpendicular axes. When current passes through a coil, the satellite becomes a small magnet, with a magnetic moment along that coil.

**Edoardo.** And the planet’s field makes it turn, like a compass.

**Ngozi.** Just so. On a dipole of moment $\vec\mu$ in a field $\vec B$ there acts the torque $\vec\mu\times\vec B$, which tends to line the dipole up with the field. By choosing the three currents, the computer chooses the direction of the magnetic moment, and so that of the torque.

**Edoardo.** How strong is the field up there?

**Ngozi.** The satellite flies at an altitude of 500 kilometres. The dipole field falls as the cube of the distance from the centre, and above the magnetic equator, where at the ground it is 34 microteslas, at that altitude it is about {{bo|0}} microteslas. Above the poles twice as much.

**Edoardo.** And how much moment do the coils give?

**Ngozi.** At most about 0.2 ampere square metres each. So the torque is a few millionths of a newton metre. It’s the weight of a grain of sand resting on the end of a ruler.

**Edoardo.** So little? And that’s enough?

**Ngozi.** It’s enough, because up there there’s no friction. The satellite has a moment of inertia of a few hundredths of a kilogram square metre. With five millionths of a newton metre it accelerates at a little more than a ten-thousandth of a radian per second squared, and by speeding up for half of the time and slowing down for the other half it turns through ninety degrees in less than four minutes. To point the camera we have ten.

**Edoardo.** And it doesn’t use anything up?

**Ngozi.** It uses a little electrical energy, a few tenths of a watt, which the panels produce. Fuel, none. That’s why almost all small satellites in low orbit have magnetic coils. Even the Hubble space telescope, which is as large as a bus, uses magnetic bars and leans on Earth’s field.

**Edoardo.** Then I can turn the satellite as I like.

**Ngozi.** Almost. The torque is a vector product, and it’s always perpendicular to the field. Whatever current you choose, the satellite receives no push to turn about the direction of the field.

**Edoardo.** So there’s an axis that the coils don’t control.

**Ngozi.** At every instant, yes: the axis along the local field. But the field changes direction while the satellite travels along its orbit, because the lines of the dipole are inclined differently at different latitudes. In half an orbit the forbidden axis moves, and in the end you can obtain any rotation. It takes time.

**Edoardo.** And if you need a fast rotation, about any axis?

**Ngozi.** Then the reaction wheels come in, three flywheels driven by electric motors. If the computer spins a flywheel one way, the satellite turns the opposite way, because the total angular momentum stays the same. The wheels are fast and precise.

**Edoardo.** Then the coils are no longer needed.

**Ngozi.** They’re still needed. The satellite undergoes small disturbances, the pressure of the star’s light, the traces of air, gravity pulling more strongly on the nearest part. The wheels compensate for them by spinning faster and faster, and sooner or later they’d reach their speed limit. The coils, with the planet’s field, apply an external torque that makes it possible to slow the wheels down without turning the satellite. They unload the angular momentum that has built up.

**Edoardo.** Like emptying a bucket that keeps filling.

**Ngozi.** A fine image. There’s another moment when the coils are precious: just after launch, when the satellite separates from the rocket and tumbles. With the magnetometer the computer measures how the field seen by the satellite changes, and gives the coils currents that oppose the rotation. In a few hours the satellite comes to rest.

**Edoardo.** And how does the computer know which way the satellite is facing?

**Ngozi.** Partly with the same field. The on-board magnetometer measures the three components of the field, and the computer compares them with the field that the dipole model predicts at that point of the orbit. The difference says how the satellite is oriented relative to the field. For the angle about the field, which the magnetometer doesn’t see, it uses a sensor that finds the direction of the star.

**Edoardo.** And during storms, when the field changes?

**Ngozi.** Then the measurements get worse, because the true field departs from the model by a few hundred nanoteslas. At 500 kilometres, out of 27 microteslas, it’s an error of less than a degree, and for the camera that’s still acceptable.

**Edoardo.** The satellite is in view. Are you sending the currents?

**Ngozi.** I’m sending them. Watch the camera turn.

## What remains {#bilancio}

A coil carrying a current has a magnetic moment $\mu = NIA$, and in a field it undergoes the torque $\vec\mu\times\vec B$. Three perpendicular coils make it possible to choose the direction of a satellite’s magnetic moment and to turn it in the planet’s field without fuel. The torque, of a few millionths of a newton metre, is enough in the absence of friction to turn a small satellite in a few minutes. It is always perpendicular to the local field, and rotation about the field is obtained only by waiting for the field to change direction along the orbit. Reaction wheels give fast rotations, and the coils unload the angular momentum that builds up in them.

## Check questions {#controllo}

::: esercizio The field at 500 km [base]
What is the dipole field above the magnetic equator at an altitude of 500 km, if at the ground it is 34 µT and the radius of the planet is 6244 km?
>>> soluzione
$B = 34\times(6244/6744)^3 \approx 34\times0.794 \approx 27$ µT.
:::

::: esercizio The rotation through ninety degrees [medio]
With a torque of $5.4\times10^{-6}$ N·m and a moment of inertia of 0.042 kg·m², how long does it take to turn through 90°, speeding up for half of the angle and slowing down for the other half?
>>> soluzione
The angular acceleration is $\alpha = \tau/I \approx 1.29\times10^{-4}$ rad/s². For half of the angle, $\pi/4$, we need $t = \sqrt{2\times0.785/1.29\times10^{-4}} \approx 110$ s, and the total time is twice as long, about 220 s.
:::

::: esercizio Stopping the tumbling [avanzato]
After separation the satellite rotates at 5° per second about the axis with moment of inertia 0.042 kg·m². How long would it take to stop it with a constant torque of $5.4\times10^{-6}$ N·m always opposed to the rotation? Why does it take longer in practice?
>>> soluzione
The angular momentum is $0.042\times0.0873 \approx 3.7\times10^{-3}$ kg·m²/s, and the time $3.7\times10^{-3}/5.4\times10^{-6} \approx 680$ s, about 11 minutes. In practice the useful torque is smaller, because it is always perpendicular to the field and only a part of it opposes the rotation: hours are needed.
:::

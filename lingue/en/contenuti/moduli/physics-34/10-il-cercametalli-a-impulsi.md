---
id: m10
titolo: The pulse metal detector
sottotitolo: Instrument taken into the Eldu mine, where before every new drilling the miners sweep the wall with a metal detector that suddenly switches off the current of a coil and listens for the magnetic echo of hidden metals, to understand how the currents induced in a conducting object die away in a time that reveals its size, why the range of the instrument grows so little with power and how the same principle, on a large scale, looks for water under the ground
tipo: strumento
livello: applica
minuti: 35
luogo: sito:miniera
concetti: Faraday's law; Lenz's law; inductance and RL circuits; induction sounding
fonti: Book of the galaxy, chapter “Induction, oscillating circuits and radio”, paragraphs “Faraday’s law and Lenz’s law”, “Induced electric fields” and “Inductance and RL circuits”
---
## Before drilling {#perforare}

The Eldu mine works a seam of nickel ore in a hill north of {{colonia}}. Its oldest tunnels were opened by the first expedition, which left incomplete maps, and in the rock there remain buried cables, pipes, broken drill bits. Hitting them with a drill means breaking the bit and, if the cable is live, risking an accident. Before every new drilling, the miners sweep the wall with a metal detector: a plastic disc thirty centimetres wide, with a coil inside, connected to a box of electronics with a loudspeaker. Yuki Hasegawa goes down into the tunnel with Matilde Rovelli to show her the instrument, which uses the same principle as her soundings of the subsoil, on a small scale.

## The pulse and the silence {#impulso}

The Eldu metal detector works in pulses. Hundreds of times a second, a current of a few amperes runs through the coil, producing a magnetic field in the rock in front of the disc. Then the current is cut off suddenly, in a few microseconds. The collapsing field induces, by Faraday’s law, currents in every conductor within its reach. If in front of the coil there is only rock, which conducts little, those currents are weak and die away almost at once. If there is a piece of metal, eddy currents spring up in it which, by Lenz’s law, flow so as to keep up the field that is vanishing. These currents fade gradually, with a characteristic time, like the current in an RL circuit, and as they fade they in turn produce a changing field. The coil of the metal detector, by now switched off, acts as a receiving aerial: in it appears a small voltage induced by the field of the metal, which the electronics measures some tens of microseconds after the switch-off. It is the magnetic echo of the metal.

## The time of fading {#tempo}

Matilde asks what the duration of the echo depends on. Yuki suggests thinking of the object as a closed loop, with an inductance and a resistance of its own: the currents die away with a time constant $\tau = L/R$. A large object has a large inductance; a good conductor has a small resistance. For a metal ring of radius $a$, with cross-section $s$ and conductivity $\sigma$, the inductance grows roughly as the radius and the resistance as the radius divided by $\sigma s$, and the time constant grows with $\sigma s$: more metal and a better conductor, a longer echo. A coin gives an echo of some tens of microseconds; a steel drill bit, a few hundred; a long pipe or a plate, milliseconds. By measuring the echo at several instants after the switch-off, the instrument tells a small object from a large one, and rock from metal.

## The range {#portata}

The Eldu metal detector finds a coin at about thirty centimetres and a pipe at two or three metres. Matilde asks why one cannot see further simply by increasing the current. Yuki works out the distances. The field that the coil produces falls, far from the disc, as the inverse of the cube of the distance, because the coil is a dipole. The currents induced in the object are proportional to that field, and the object in turn becomes a small dipole, whose field comes back to the coil falling once more as the inverse of the cube. The signal received therefore falls as the sixth power of the distance:

$$V \propto \frac{1}{d^6}.$$

To double the range one would have to make the instrument sixty-four times more sensitive, or the current sixty-four times stronger. A larger coil helps more, because its field falls more slowly near the disc, but it loses the ability to pick out small objects. This is why the miners of Eldu use two discs, a small one for the walls and a large one, a metre wide, for the floors.

## The rock that answers {#roccia}

In the tunnels of Eldu there is another complication. The ore contains magnetite, which is magnetised in the field of the coil and loses its magnetisation slowly after the switch-off, producing an echo of its own. The metal detector recognises it because it has a different shape: the echo of metals falls exponentially, with a time constant, while that of magnetite falls more slowly, as the inverse of the time. By comparing the signal at two different instants, the electronics subtracts the answer of the rock. Yuki remarks that on the dry, poorly conducting soils of {{pianeta}} the metal detector works better than on the beaches of Earth, where salt water conducts and produces an echo of its own.

## Iron meteorites {#meteoriti}

Matilde tells Yuki that, after the latest shower, some of the colony’s youngsters went looking for meteorite fragments on the plain, with Eldu’s large disc. Yuki approves: on the dry and barely magnetic soil of {{pianeta}} an iron-nickel meteorite the size of a fist gives a long, clear echo down to a depth of one metre. The time of fading tells the metal of the meteorite from the basalt stones, and the shape of the echo also tells it from the metal splinters left by the first expedition, which are thinner and have a shorter echo.

## The same principle on a large scale {#grande}

Yuki takes Matilde to the mouth of the tunnel and shows her a roll of cable as wide as an arm is long. It is the coil of her instrument for the subsoil: a square of cable a hundred metres on a side, laid out on the plain, through which she passes tens of amperes and then cuts off the current. The physics is that of the metal detector: the collapsing field induces currents in the conducting layers of the subsoil, and their echo, measured from milliseconds to tens of milliseconds after the switch-off, tells at what depth they lie. The deeper layers answer later, because the induced currents go down into the ground like a widening smoke ring. This method, called time-domain electromagnetics, is used on Earth to look for groundwater, fresh and salty, and for metal deposits. On {{pianeta}}, Yuki uses it to look, in the first few hundred metres, for veins of salty water that have risen from the deep layer her magnetometers found under Nemo.

## Summary {#riassunto}

A pulse metal detector passes a current through a coil and cuts it off suddenly; the collapsing field induces eddy currents in nearby conductors, which by Lenz’s law tend to keep it up and die away with a time constant $L/R$, greater for objects that are large and conduct well. Their field induces in the switched-off coil a voltage, the magnetic echo, measured some tens of microseconds later. The signal falls as the sixth power of the distance, and the range grows little with power. The magnetite of the ground gives an echo of a different shape, which can be subtracted. On a large scale, the same principle sounds the subsoil down to hundreds of metres.

## Check questions {#controllo}

::: esercizio The sixth-power law [base]
An object at 20 cm gives a signal of 64 mV. What signal would it give at 40 cm?
>>> soluzione
The signal goes as $d^{-6}$: when the distance is doubled it is divided by $2^6 = 64$, and becomes 1 mV.
:::

::: esercizio The echo of the coin [medio]
The echo of a coin falls with a time constant of 20 µs. By how much has it shrunk 60 µs after the switch-off? And the echo of a pipe, with a time constant of 2.0 ms?
>>> soluzione
The coin to $e^{-60/20} = e^{-3} \approx 0.05$, that is to 5 per cent. The pipe to $e^{-0.06/2.0} \approx 0.97$: almost intact. In a measurement at 60 µs the pipe dominates over the coin.
:::

::: esercizio Doubling the range [avanzato]
To double the range of a metal detector the current of the coil is increased. By how much must the current grow? By how much does the power dissipated in the coil then grow?
>>> soluzione
The signal is proportional to the current and goes as $d^{-6}$: to double the distance the current must grow 64 times. The power dissipated, $RI^2$, grows $64^2 \approx 4100$ times.
:::

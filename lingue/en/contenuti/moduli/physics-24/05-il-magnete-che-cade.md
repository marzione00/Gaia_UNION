---
id: m05
titolo: The falling magnet
sottotitolo: Experiment on the bench of the greenhouses, where a small magnet dropped through a coil draws on the screen of a recorder two voltage pulses of opposite sign, and where the same magnet, dropped inside a copper tube, comes down with surprising slowness, to check Faraday’s law, Lenz’s law and the effect of eddy currents
tipo: esperimento
livello: applica
minuti: 40
luogo: sito:serre
concetti: magnetic flux and Faraday's law; Lenz's law and eddy currents; magnetic forces on currents; magnetic materials and magnetisation
fonti: Book of the galaxy, chapter “Electromagnetic induction”, paragraph “Case studies and experimental activities”, activity “Induction in a coil”; the measured values are invented
c-tf: sqrt(2/g)
---
## The bench in the greenhouses {#bancone}

In the Rine greenhouses, under the domes of living fibre where the laboratory algae grow, there is a bench that the settlers use for repairs. On it Tommaso Rizzi has set up a vertical plastic tube one metre long, with a coil of 200 turns wound around it at half height and connected to a voltage recorder that samples a thousand times a second. Beside it there are a small cylindrical neodymium magnet, a copper tube and an aluminium one of the same size as the plastic one.

## Two pulses {#impulsi}

Tommaso drops the magnet inside the plastic tube, with its north pole downwards. On the screen two pulses appear a short time apart: the first positive, the second negative, almost symmetrical. The first arises while the magnet approaches the coil and the flux through it grows; the second while the magnet moves away and the flux falls. By Faraday’s law the voltage is proportional to the rate of change of the flux, and changes sign when the change does. Between the two pulses, when the magnet is at the centre of the coil and the flux is greatest, the voltage passes through zero: at that instant the flux is not changing.

The second pulse is a little taller and narrower than the first, because the magnet speeds up as it falls: it crosses the second half of the coil faster than the first.

## Speed and area {#area}

Tommaso repeats the test by dropping the magnet from different heights above the coil, and notes the amplitude of the first pulse and its area, calculated by the recorder by adding up the samples:

| Drop height (cm) | Peak of the first pulse (V) | Area of the first pulse (mV·s) |
|---|---|---|
| 10 | 0.32 | 4.1 |
| 20 | 0.45 | 4.0 |
| 40 | 0.64 | 4.0 |

The peak grows with the height: quadrupling the height doubles it, like the speed with which the magnet reaches the coil, which grows with the square root of the height. The area, on the other hand, stays the same. The reason lies in Faraday’s law: the area of the pulse is the integral of the voltage over time, and

$$\int \mathcal{E}\,\mathrm{d}t = -\int \frac{\mathrm{d}(N\Phi)}{\mathrm{d}t}\,\mathrm{d}t = -\Delta(N\Phi).$$

The area measures the change of the flux linkage between before and after the arrival of the magnet, which does not depend on the speed. A fast magnet produces a tall, narrow pulse, a slow one a low, wide pulse, with the same area. Dividing the area, 4.0 mV·s, by the 200 turns, the flux of the magnet at the centre of the coil turns out to be about $2 \times 10^{-5}$ Wb.

With a coil of 400 turns, wound on top of the first, the peak and the area double: the voltage is proportional to the number of turns, as the law requires.

## The copper tube {#rame}

Then Tommaso drops the magnet inside the copper tube. The magnet disappears into the tube and for a few seconds all is quiet; then, after more than four seconds, it comes out at the bottom, slowly, as if it were sinking through a thick liquid. In the plastic tube, from the same height of one metre, the fall lasts {{tf|2}} seconds.

| Tube | Fall time (s) |
|---|---|
| plastic | 0.45 |
| aluminium | 2.6 |
| copper | 4.2 |

Copper has no appreciable magnetic properties, and a magnet resting on the tube slides over it without sticking. The braking comes from eddy currents. The tube is a conductor, and can be thought of as a stack of rings. While the magnet falls, the flux through the rings below it grows and that through the rings above it falls, and in each ring a current is induced. By Lenz’s law those currents oppose the change: the rings below repel the magnet, those above attract it, and in both cases the force is directed upwards. The faster the magnet falls, the larger the currents and the braking force. Soon the force equals the weight, and the magnet comes down at constant speed, its terminal speed.

## Copper and aluminium {#confronto}

With aluminium the magnet falls faster than with copper. For the same speed, the induced currents are proportional to the conductivity of the metal, and the conductivity of aluminium is about six tenths of that of copper: the braking force is smaller, and the terminal speed greater. The ratio between the fall times, $4.2/2.6 \approx 1.6$, is just the ratio between the conductivities of the two metals. The terminal speed in copper is estimated by dividing the length of the tube by the time, neglecting the short initial stretch of acceleration: about 24 centimetres per second.

One last check closes the experiment. Tommaso cuts a copper tube along its whole length with a thin slit, interrupting the rings. The magnet falls much faster: the currents can no longer go round the tube, and the braking almost disappears. It is the same principle as the thin sheets in the cores of transformers.

## The brake of the cranes {#gru}

Tommaso recognises in the copper tube the principle of the brakes that Thandiwe has shown him on the cranes in the harbour of {{colonia}}. In the winch of each hook an aluminium disc turns between the poles of an electromagnet when the load comes down. The eddy currents induced in the disc brake it with a force proportional to the speed, as in the tube: the load comes down at constant speed, without jolts and without wearing out brake pads, and the energy of the descent becomes heat in the disc, which a fan cools. With the hook at rest the brake is inert, because without motion the flux stays constant; to hold a load suspended a traditional mechanical brake is needed, which comes into action when the disc stops.

::: esercizio The power of the brake [medio]
A crate of 200 kg comes down at 0.50 m/s braked by the disc. What power is dissipated in the disc, with $g$ equal to {{g|2}} m/s²?
>>> soluzione
At constant speed the braking force equals the weight, and the power is $mgv \approx 200 \cdot 9.8 \cdot 0.50 \approx 980$ W.
:::

## Summary {#riassunto}

A magnet passing through a coil induces in it two voltage pulses of opposite sign, while the flux grows and while it falls. The height of the pulses grows with the speed of the magnet, while their area stays constant, because it is equal to the change in the flux linkage; the voltage is proportional to the number of turns. In a tube of non-magnetic metal the magnet falls slowly, braked by the eddy currents induced in the rings of the tube, which by Lenz’s law oppose its motion; the braking is proportional to the conductivity of the metal and disappears if the tube is cut.

## Check questions {#controllo}

::: esercizio The flux of the magnet [base]
With a coil of 500 turns the area of the first pulse is 10 mV·s. What is the flux of the magnet at the centre of the coil?
>>> soluzione
$\Phi = 10 \times 10^{-3}/500 = 2.0 \times 10^{-5}$ Wb.
:::

::: esercizio The reversed pole [base]
What changes in the pulses if the magnet falls with its south pole downwards?
>>> soluzione
The two pulses change sign: the first becomes negative and the second positive, because the flux changes sign.
:::

::: esercizio The braking force [medio]
The magnet has a mass of 20 g. What average braking force do the eddy currents exert when the magnet comes down at constant speed in the copper tube?
>>> soluzione
At constant speed the braking force equals the weight: $0.020 \cdot g \approx 0.20$ N.
:::

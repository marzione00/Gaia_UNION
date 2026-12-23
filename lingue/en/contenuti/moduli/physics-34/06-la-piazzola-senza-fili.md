---
id: m06
titolo: The wireless pad
sottotitolo: Estimate made on the rim of the Savel crater, where the colony wants to recharge its rovers with two coils facing each other through the dust in place of plugs and sockets, to estimate by orders of magnitude the mutual inductance between the coils, the induced voltage, the frequency to use, the capacitor that compensates the coil and the field to which anyone passing nearby is exposed during the charge
tipo: stima
livello: applica
minuti: 35
luogo: raro:cratere
concetti: mutual inductance and transformers; Faraday's law; resonance and quality factor; alternating current and impedance
fonti: Book of the galaxy, chapter “Induction, oscillating circuits and radio”, paragraphs “Faraday’s law and Lenz’s law”, “The energy of the magnetic field”, “Damping and resonance” and “Alternating current and power”
---
## Dust in the sockets {#polvere}

The Savel crater is a basin a few kilometres wide, dug by a meteorite that fell recently by geological standards, with its rim covered in dark blocks. On the side facing the colony, {{colonia}} has installed there the solar panels that power the rovers of the mines. The rovers are recharged with a plug, but the regolith of the airless planet is an extremely fine powder, charged with static electricity, that sticks to everything: the contacts get dirty, wear out and sometimes fail to close the circuit. Duccio Vannini proposes replacing them with induction pads, like those that on Earth charge some electric cars: a coil buried under the pad, a second coil under the rover, no contacts. Matilde Rovelli helps him estimate whether the idea holds up.

## The two coils {#bobine}

Duccio imagines two identical flat coils, 40 centimetres in radius, with ten turns each, one above the other at a distance of 20 centimetres: the space between the pad and the underside of the rover. An alternating current $I_1$ in the coil of the pad produces a field that also crosses the coil of the rover. The ratio between the flux linked with the second coil and the current in the first is called the **mutual inductance**, $M$, and the electromotive force induced in the second is $-M\,dI_1/dt$.

To estimate $M$, Matilde uses the field on the axis of the first coil, at the distance of the second,

$$B \approx \frac{\mu_0 N_1 I_1 a^2}{2\,(a^2 + d^2)^{3/2}},$$

and multiplies it by the area and by the number of turns of the second. The true field is weaker away from the axis, and the estimate is a little generous, but it will do for the order of magnitude:

$$M \approx \frac{\mu_0 N_1 N_2\,\pi a^4}{2\,(a^2 + d^2)^{3/2}} \approx 6\times10^{-5}\ \text{H}.$$

About 60 microhenries. The inductance of each coil, with a wire a few millimetres thick, is about 250 microhenries: only about a quarter of the flux of the first coil crosses the second. The rest closes up around the wire of the first without reaching the rover.

## The frequency {#frequenza}

With a sinusoidal current of amplitude $I_1$ and angular frequency $\omega$, the electromotive force induced in the rover has amplitude $\omega MI_1$. Matilde tries the frequency of the grid, 50 hertz, and a current of 10 amperes: about 0.2 volts, of no use at all. At 85 kilohertz, the frequency chosen on Earth for recharging cars, the same current induces about 300 volts. The gain comes entirely from the speed of the variation: Faraday’s law rewards high frequencies. Duccio adds that raising the frequency further has a price, because the current crowds onto the surface of the wires and their resistance grows, and because the electronics has to switch faster.

## The compensating capacitor {#compensazione}

There is an obstacle. The coil of the rover has a reactance $\omega L_2$, which at 85 kilohertz is about 130 ohms, and that reactance limits the current that the induced voltage manages to drive. Duccio puts in series with the rover’s coil a capacitor chosen so that the circuit resonates at exactly 85 kilohertz:

$$C_2 = \frac{1}{\omega^2L_2} \approx \frac{1}{(5.3\times10^{5})^2\times2.5\times10^{-4}}\ \text{F} \approx 14\ \text{nF}.$$

At resonance the two reactances cancel, and the current is limited only by the resistance of the load, the battery with its converter. With an induced voltage of about 300 volts and an equivalent load of about thirty ohms, the power transferred is of the order of a couple of kilowatts, enough to recharge a rover overnight. The coil of the pad is compensated with a capacitor too, so that the generator is spared the current that serves only to magnetise the coil.

## The badly parked rover {#allineamento}

Matilde asks what happens if the rover stops off to one side. If the centre of the rover’s coil shifts by 20 centimetres, half its radius, some of the field lines cross the coil the opposite way, in the outermost zone, and the net flux drops. She estimates that the mutual inductance falls to about half, and the induced voltage with it. Duccio explains that real systems adjust the current of the pad to compensate, within certain limits, and that beyond those limits the rover receives a message: reposition. On the airless planet, he adds, the rover does it by itself, guided by three small measuring coils that sense the field of the pad.

## The field near the pad {#esposizione}

Last comes safety. At the centre of the coil of the pad, with 10 turns and 10 amperes, the field is

$$B = \frac{\mu_0 N I}{2a} \approx \frac{4\pi\times10^{-7}\times10\times10}{0.80}\ \text{T} \approx 160\ \mu\text{T},$$

a field that changes 85 thousand times a second. The international recommendations on the exposure of the public to magnetic fields of this frequency set reference levels of a few tens of microtesla. Under the rover, where the field is strongest, nobody passes; one metre from the edge of the pad the field drops to a few microtesla. The rule Duccio proposes is simple: during the charge nobody comes closer than one metre, and the pad switches itself off if a sensor detects a person or a metal object under the rover, which would be heated by the induced currents like a pan on an induction hob.

## The comparison with the plug {#spina}

Matilde asks how much is lost with the coils compared with a plug. Duccio estimates that the best induction systems on Earth transfer more than ninety per cent of the energy, when the coils are well aligned, against the ninety-eight or ninety-nine per cent of a cable with a good socket. The difference turns into heat in the coils and in the electronics. On the airless planet that heat has to be got rid of with radiators, because there is no air to carry it away. The gain, though, is the end of sockets worn out by dust and of rovers held up by a dirty contact.

## What the estimates teach {#bilancio}

Two coils of 40 centimetres at a distance of 20 centimetres have a mutual inductance of a few tens of microhenries. At 50 hertz they induce fractions of a volt; at 85 kilohertz hundreds of volts, because the electromotive force grows with the frequency. A capacitor that makes the circuit resonate at the working frequency removes the reactance of the coils, and the power transferred reaches a couple of kilowatts. The mutual inductance drops quickly with misalignment and with distance. The field at the centre of the pad exceeds the levels recommended for the public, and passers-by must keep their distance during the charge.

## Check questions {#controllo}

::: esercizio The induced voltage [base]
With a mutual inductance of 60 µH and a current of 10 A in amplitude at 85 kHz, what peak electromotive force appears in the coil of the rover?
>>> soluzione
$\omega MI = 2\pi\times8.5\times10^{4}\times6.0\times10^{-5}\times10 \approx 320$ V.
:::

::: esercizio The capacitor [medio]
Which capacitor makes a 250 µH coil resonate at 85 kHz? What is the reactance of the coil at that frequency?
>>> soluzione
$\omega = 2\pi\times8.5\times10^{4} \approx 5.34\times10^{5}$ rad/s; $X_L = \omega L \approx 134$ Ω and $C = 1/(\omega^2L) \approx 1/(2.85\times10^{11}\times2.5\times10^{-4}) \approx 14$ nF.
:::

::: esercizio Twice the distance [avanzato]
If the rover had taller wheels and the coils were 40 cm apart instead of 20 cm, by how much would the mutual inductance change according to the formula of the estimate?
>>> soluzione
$M$ goes as $(a^2 + d^2)^{-3/2}$: with $a = 0.40$ m it passes from $(0.16 + 0.04)^{-3/2} \approx 11.2$ to $(0.16 + 0.16)^{-3/2} \approx 5.5$ m⁻³, and the mutual inductance is roughly halved.
:::

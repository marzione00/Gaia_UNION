---
id: m10
titolo: The probe in the tunnel
sottotitolo: Instrument taken into the Dudu mine, where a Hall-effect probe as small as a fingernail measures the magnetic field along the walls to follow a vein of magnetite, to understand how charges flowing in a thin plate are pushed sideways until they create a transverse voltage, why sensors are made with semiconductors and how the errors of so small a measurement are corrected
tipo: strumento
livello: applica
minuti: 35
luogo: sito:miniera
concetti: Hall effect; Lorentz force; velocity selector
fonti: Book of the galaxy, chapter “Charged particles in magnetic fields”, paragraphs “The magnetic field and the Lorentz force” and “The Hall effect”; for the history, Edwin Hall’s paper published in 1879 in the American Journal of Mathematics
c-vs: 1e-3*42e-6/(1e21*1.602e-19*1e-5)*1e6
---
## The black vein {#vena}

The Dudu mine is dug into the side of a hill south of {{colonia}}, in a dark rock crossed by veins of magnetite, an iron oxide that the base uses for its pigments and for foundry tests. Magnetite is the most magnetic mineral found in nature, and its veins deform the planet’s field around them. Ascanio Ferrucci takes Leandro Bassetti into the tunnel with a portable meter: a handle with a display, a cable and, at the tip, a flat probe the size of a fingernail. Brought close to the wall, the probe shows 42 microteslas; in front of the vein the value rises to 55, to 70, and at one point it exceeds 90. In this way the miners follow the vein inside the rock, without digging at random.

## Charges pushed sideways {#principio}

Inside the probe there is a thin plate of semiconductor carrying a constant current. Ascanio draws the plate in Leandro’s notebook: long in the direction of the current, of width $w$ and thickness $t$, with the field $\vec B$ perpendicular to its face. The charge carriers that form the current move along the plate with a mean drift velocity $v_d$, and the field pushes them sideways with the Lorentz force $qv_dB$. The charges accumulate on one edge of the plate, and the opposite charges remain in excess on the other. A transverse electric field thus arises, which pushes the carriers the opposite way. The accumulation stops when the two forces balance,

$$qE_H = qv_dB, \qquad E_H = v_dB,$$

the same condition as in Thomson’s selector: the carriers go back to flowing straight along the plate, and between the two edges there remains a potential difference, the **Hall voltage**, $V_H = E_Hw = v_dBw$.

## The formula of the probe {#formula}

The drift velocity is obtained from the current. If in every cubic metre there are $n$ carriers of charge $q$, the current is $I = nqv_dwt$, and so

$$V_H = \frac{IB}{nqt}.$$

The voltage is proportional to the field, and the probe behaves like a linear magnetometer. It grows with the current and falls with the thickness and with the number of carriers. The sign of $V_H$ also says whether the carriers are positive or negative, because the two species, for the same current, move in opposite directions and are pushed to the same side. Leandro asks what a positive carrier means in a solid, where only the electrons move. Ascanio explains to him that in many semiconductors the current is carried in part by empty places left by electrons in the lattice, holes, which behave like positive charges: the Hall effect is the tool with which materials physicists have identified them.

## Why a semiconductor {#semiconduttore}

Edwin Hall discovered the effect in 1879 at Johns Hopkins University, with a strip of gold leaf fixed on a glass plate between the poles of an electromagnet, and he measured a voltage barely detectable with the galvanometer. In a metal the number of carriers is enormous, about $8.5\times10^{28}$ per cubic metre in copper, and the Hall voltage is minute: a copper plate a tenth of a millimetre thick, with 5 amperes and a field of one tesla, gives less than four microvolts. In a doped semiconductor the carriers are millions of times less numerous, and the voltage grows in proportion. Ascanio’s probe uses a plate of silicon with about $10^{21}$ carriers per cubic metre, ten micrometres thick, supplied with one milliampere. In the planet’s field, Leandro calculates a voltage of about {{vs|0}} microvolts, which an amplifier easily brings to readable values.

## The zero that shifts {#zero}

Ascanio warns Leandro that the probe has a defect. Even without a field, a small voltage appears between the two edges, because the contacts are never perfectly aligned and the current itself produces a voltage drop between them. This offset voltage changes with temperature, and in a mine the temperature changes. The remedy is simple. The voltage is measured with the probe in one position, then the probe is turned through 180 degrees about its axis: the field changes sign relative to the plate, the offset voltage does not. If $V_1 = SB + V_0$ and $V_2 = -SB + V_0$, with $S$ the sensitivity of the probe and $V_0$ the offset voltage, the field is

$$B = \frac{V_1 - V_2}{2S}.$$

Leandro tries it on the wall of the vein: he reads on the plate first 61, then 23 microvolts, and with the sensitivity of 0.62 microvolts per microtesla he finds a field of about 31 microteslas along the axis of the probe at that point. The offset voltage, 42 microvolts, would have been enough on its own to falsify the measurement.

## Hall everywhere {#ovunque}

On the way out of the mine Ascanio lists for Leandro the Hall sensors that the base uses every day. In the motors of the pumps and conveyor belts a small magnet on the shaft passes in front of a sensor at every turn, and the sensor counts the turns. In the clamp meters of the hangar an iron ring gathers the field produced by the cable and a Hall sensor in a slot in the ring measures it, and from the field one works back to the current without cutting the cable. Many telephones contain three-axis magnetometers, and in several models they are Hall sensors integrated in a chip: that is the compass in the maps. In the thrusters of the shuttles, finally, the same balance between electric force and magnetic force makes the electrons turn around the channel, and Hall’s name comes back in the engine.

## Summary {#riassunto}

In a plate carrying a current and immersed in a perpendicular magnetic field, the Lorentz force pushes the carriers towards one edge; a transverse field forms and stops growing when $qE_H = qv_dB$, as in the velocity selector. The Hall voltage is $V_H = IB/(nqt)$: it grows with the current and with the field, falls with the thickness and with the density of the carriers, and its sign reveals the sign of the carriers. In metals it is a few microvolts, and sensors are made with semiconductors. The offset voltage of the contacts is eliminated by turning the probe through 180 degrees and taking half the difference of the two readings.

## Check questions {#controllo}

::: esercizio The silicon plate [base]
Calculate the Hall voltage in a plate with $10^{21}$ carriers per m³, 10 µm thick, carrying 1.0 mA in a field of 1.0 mT.
>>> soluzione
$V_H = IB/(nqt) = 10^{-3}\times10^{-3}/(10^{21}\times1.60\times10^{-19}\times10^{-5}) \approx 6.2\times10^{-4}$ V, that is about 0.62 mV.
:::

::: esercizio The drift velocity [medio]
In the same plate, 0.50 mm wide, what is the drift velocity of the carriers? What is the Hall electric field with 1.0 mT?
>>> soluzione
$v_d = I/(nqwt) = 10^{-3}/(10^{21}\times1.6\times10^{-19}\times5\times10^{-4}\times10^{-5}) \approx 1.25\times10^{3}$ m/s; $E_H = v_dB \approx 1.25$ V/m, and $V_H = E_Hw \approx 0.62$ mV, as in the previous exercise.
:::

::: esercizio The density of the carriers [avanzato]
An unknown plate, 0.20 mm thick and carrying 20 mA, gives a Hall voltage of 2.5 mV in a field of 0.10 T, with negative carriers. How many carriers per cubic metre does it contain?
>>> soluzione
$n = IB/(qtV_H) = 0.020\times0.10/(1.60\times10^{-19}\times2.0\times10^{-4}\times2.5\times10^{-3}) = 2.5\times10^{22}$ carriers per m³, electrons, as in an n-type doped semiconductor.
:::

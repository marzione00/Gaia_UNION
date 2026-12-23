---
id: m14
titolo: When the circuit becomes an antenna
sottotitolo: Limits discussed in the abandoned mine of Arlo, between an old winch with its transformer and kilometres of cables left in the tunnels, to see where the simple laws of circuits with coils and capacitors stop holding: when the wires become as long as the waves, when the current flows only at the surface, when iron saturates, when a coil behaves like a capacitor and when resistance disappears altogether
tipo: limiti
livello: approfondisci
minuti: 40
luogo: sito:miniera-abbandonata
concetti: inductance and RL circuits; alternating current and impedance; LC oscillations; mutual inductance and transformers; energy of the magnetic field; induction sounding
fonti: Book of the galaxy, chapter “Induction, oscillating circuits and radio”, paragraphs “Inductance and RL circuits”, “The energy of the magnetic field”, “Alternating current and power” and “Receivers for radio astronomy”
c-dcu50: 66/sqrt(50)
---
## The abandoned winch {#argano}

The Arlo mine was closed when the copper seam ran out, and in its tunnels south-east of {{colonia}} there remain a large electric winch with its transformer and kilometres of cables hanging from the walls. Duccio Vannini takes Matilde Rovelli there to salvage the copper of the transformer, and makes use of the place for a talk he has been putting off for some time. For months Matilde has used the formulas of circuits with resistors, coils and capacitors. Duccio wants to show her where those formulas stop being true.

## Wires as long as the waves {#onde}

The laws of circuits treat every component as a point: the current that enters a wire leaves the other end at the same instant, and the voltage is the same all along an ideal wire. It is an approximation, valid as long as the circuit is small compared with the wavelength of the oscillations. At 50 hertz the wavelength is six thousand kilometres, and any installation of the colony is tiny in comparison. At 100 megahertz it is three metres, and a wire half a metre long stops being a simple connection, because the current along it changes from point to point, the wire radiates energy into space, and it becomes an aerial. This is why, Duccio recalls, at the hydrogen line, at 1420 megahertz, radio telescopes use resonant cavities and waveguides in place of coils and capacitors: the components would be too small, and the wires too long.

The cables in the tunnels of Arlo show the opposite case. A cable two kilometres long, at 50 hertz, is still short compared with the wavelength. But during the storms of the stellar wind, when the field at the ground changes, the cable and the rock form a gigantic loop, and the induced electric field drives slow currents just as in the power grids of Earth.

## The current at the surface {#pelle}

The second limit concerns the wires themselves. With direct current the current spreads uniformly over the whole cross-section of the conductor. With alternating current, the varying magnetic field inside the wire induces eddy currents that oppose the current at the centre and reinforce it at the surface: the current is concentrated in an outer layer of thickness $\delta = \sqrt{2/(\mu_0\sigma\omega)}$, the same penetration depth as in the soundings of the subsoil. In copper it is about 66 millimetres divided by the square root of the frequency in hertz: about {{dcu50|1}} millimetres at 50 hertz, 66 micrometres at one megahertz, two micrometres at one gigahertz. At high frequencies the resistance of a wire grows, because the current uses only a thin film. This is why the coils of receivers are often wound with a wire made of many thin strands, insulated and braided together, and microwave conductors are silver-plated: only the surface counts.

## Disobedient iron {#ferro}

The transformer of the winch has an iron core. Matilde has learned that the inductance depends only on the geometry of the coil, and Duccio reminds her that this holds for a coil in air. With an iron core the inductance is thousands of times greater, but it is no longer constant. Iron is magnetised in proportion to the field only as long as the field is weak; beyond about one and a half or two tesla it saturates, and an increase in current produces almost no further increase in flux. A transformer that is switched on at the wrong moment of the sine wave can drive its core into saturation for a few cycles, and draw a current many times greater than the normal one. At every cycle, moreover, iron dissipates energy by hysteresis, because magnetising it one way and then the other takes work that is never given back. The linear formulas of circuits hold only if the iron works far from saturation.

## The coil that becomes a capacitor {#parassita}

There is a subtler limit. The turns of a coil are close together, separated by a thin insulator, and every pair of neighbouring turns forms a small capacitor. Together, these stray capacitances sit in parallel with the coil. At low frequency they are of no account. At a certain frequency, called the self-resonant frequency, the inductance of the coil and its stray capacitance resonate with each other, and above that frequency the coil behaves like a capacitor. A 100-microhenry coil like that of Matilde’s radio, with a few picofarads of stray capacitance, resonates with itself at around ten megahertz. The manufacturer of a component always states this frequency, and a careful designer never uses a coil beyond that limit.

## The resistance that disappears {#superconduttori}

Finally, the limit at the opposite extreme: superconducting materials, which below a critical temperature lose their resistance completely. A current in a superconducting coil closed on itself circulates for years without a source, and the time constant $L/R$ becomes practically infinite. This is the principle of the magnets of resonance scanners and of the great accelerators. The energy stored is enormous, though, and if part of the coil loses its superconductivity, that part suddenly acquires a resistance and the energy is discharged there. In September 2008, a few days after the start-up of the Large Hadron Collider, a faulty electrical joint between two magnets gave way: the electric arc that followed pierced the vessel of the liquid helium, and the repair took more than a year. Since then every joint has been monitored and protected by systems that discharge the energy of the magnets into large external resistors in a fraction of a second.

## The limits of the sounding {#sondaggio}

Before going back up, Duccio adds a limit that concerns Yuki Hasegawa and her magnetometers. Induction soundings are interpreted with models in which the subsoil is made of uniform horizontal layers, or of spherical shells. The real subsoil has veins, faults and lenses of ore, and the induced currents follow the most conductive paths, as in this mine where the abandoned cables conduct far better than the rock. An elongated conductor near the measuring station can imitate a deep layer. This is why Yuki uses several stations and compares the direction of the induced currents: if the subsoil were really made of uniform layers, the answer would be the same for every direction of the oscillations.

## Summary {#riassunto}

The laws of lumped-component circuits hold as long as the circuit is small compared with the wavelength; beyond that, the wires radiate and cavities and waveguides are needed. With alternating current the current is concentrated in a surface layer of thickness $\sqrt{2/(\mu_0\sigma\omega)}$, and the resistance grows with the frequency. Iron multiplies the inductance but saturates and dissipates by hysteresis, making the circuit non-linear. The capacitances between the turns make a coil resonate with itself, and above that frequency the coil behaves like a capacitor. In superconductors resistance disappears and the stored energy has to be guarded against. Induction soundings assume a regular subsoil, which reality often contradicts.

## Check questions {#controllo}

::: esercizio The wavelength [base]
What wavelength corresponds to 50 Hz, to 100 MHz and to 1420 MHz?
>>> soluzione
$\lambda = c/f$: $3.0\times10^{8}/50 = 6.0\times10^{6}$ m, that is 6000 km; $3.0$ m; about 21 cm.
:::

::: esercizio The layer of current [medio]
Work out the penetration depth in copper, with $\sigma = 5.8\times10^{7}$ S/m, at 50 Hz and at 1.0 MHz.
>>> soluzione
At 50 Hz: $\delta = \sqrt{2/(4\pi\times10^{-7}\times5.8\times10^{7}\times314)} \approx 9.3$ mm. At 1.0 MHz the frequency is twenty thousand times greater and $\delta$ becomes $\sqrt{20{,}000} \approx 141$ times smaller, about 66 µm.
:::

::: esercizio Self-resonance [avanzato]
A 100 µH coil has a stray capacitance of 3.0 pF. At what frequency does it resonate with itself? Up to what frequency would you use it in Matilde’s radio?
>>> soluzione
$f = 1/(2\pi\sqrt{10^{-4}\times3.0\times10^{-12}}) = 1/(2\pi\times1.73\times10^{-8}) \approx 9.2$ MHz. It is wise to stay well below, at a few megahertz, where the stray capacitance is small compared with that of the tuning capacitor.
:::

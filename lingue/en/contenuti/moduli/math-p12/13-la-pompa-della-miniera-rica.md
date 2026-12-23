---
id: m13
titolo: The pump of the Rica mine
sottotitolo: The case of a pump that vibrated on its frame in a mine now abandoned; the diagnosis of a resonance with the speed of the motor, four remedies compared with the model of the forced oscillator, and the tuned mass damper that adds a normal mode to take the motion away from the machine
tipo: caso
livello: approfondisci
minuti: 40
luogo: sito:miniera-abbandonata
concetti: forced oscillations and resonance; normal modes of coupled oscillators; damping and free response
fonti: Matematica di base, course book, advanced topic P12 “Oscillazioni, molecole e quantizzazione”, paragraphs “Smorzamento e forza periodica” and “Due masse e due movimenti collettivi”; historical information on the tuned mass damper proposed by Hermann Frahm in 1909 and on the 660-tonne damper of the Taipei 101 skyscraper; the pump, the frame and the registers of the mine are invented
---
## A register inside a container {#registro}

The Rica mine was abandoned when the vein of the coastal seabed ran out, and since then there remain tanks, containers and machines at a standstill. In one of the containers Filiberto Ferrigno, who worked there as a maintenance man when he was young, found the register of the repairs. A sequence of pages tells of a problem that lasted for weeks: the main pump, which drew the water from the galleries, vibrated so much on its frame that it loosened the bolts at every shift. Filiberto brings the register to the school of the colony {{colonia}} and uses it as a case study, because the solution adopted then contains almost all the theory of forced oscillations.

## The diagnosis {#diagnosi}

The motor of the pump turned at 1470 revolutions a minute, that is 24.5 revolutions a second. A rotor that is not perfectly balanced produces a force that rotates with it, and its vertical component is a periodic force with angular frequency $\Omega=2\pi\cdot24.5\approx154$ radians per second. The amplitude of the force is $m_ee\,\Omega^2$, where $m_ee$ measures the unbalance: with an unbalance equivalent to two kilograms off centre by one millimetre, that is $m_ee=2\cdot10^{-3}$ kilogram metres, we obtain about 47 newtons.

After one of the many stops, the technicians struck the frame with a rubber hammer and recorded its free response: an oscillation at 25.0 hertz, with a damping ratio of about 0.02. The natural frequency of the frame with the pump was therefore two per cent away from the frequency of the force. With a vibrating mass of about 400 kilograms the stiffness of the frame was about $10^7$ newtons per metre, and the static displacement under 47 newtons only five micrometres. The forced oscillator, with a frequency ratio $r=0.98$, amplifies that displacement by the factor
$$\frac1{\sqrt{(1-r^2)^2+(2\zeta r)^2}}\approx18,$$
and the amplitude becomes about 86 micrometres. Rosolino Landolfi objects that less than a tenth of a millimetre seems little. Filiberto answers that at 24.5 oscillations a second it corresponds to a speed of 13 millimetres per second and an acceleration of about two metres per second squared: enough to loosen the bolts and make the whole structure sing.

## Four remedies {#rimedi}

The register lists the possibilities discussed then, and Filiberto compares them with the model.

**Changing the speed.** A slower motor would move the force away from resonance and would also reduce the force, which grows with the square of the speed. The pump, however, had been chosen for that flow, and a different motor would have taken weeks.

**Stiffening the frame.** Doubling the stiffness with reinforcing beams, the natural frequency rises by a factor $\sqrt2$, to about 35 hertz. The frequency ratio falls to 0.69, the amplification factor to about 1.9, and the displacement to about five micrometres. It is an effective solution, provided that no other frequency of the machine falls near the new value.

**Adding damping.** With dissipative joints that brought the damping ratio to 0.1, the factor at the same frequency would fall to about 5, and the displacement to 24 micrometres. The improvement is real but partial, and the resonance remains.

**A tuned mass damper.** The solution chosen was the most elegant. Under the frame there was hung, with calibrated springs, a mass of 20 kilograms, five per cent of the vibrating mass, with a natural frequency adjusted to exactly 24.5 hertz.

## One more mode {#massa-accordata}

With the added mass the system has two coordinates, the displacement of the frame and that of the mass, and becomes a problem of coupled oscillators. Its equations, with the force applied to the frame, are
$$m_1\ddot x_1=-k_1x_1-k_2(x_1-x_2)+F_0\cos\Omega t,\qquad m_2\ddot x_2=-k_2(x_2-x_1).$$
Looking for a response at the angular frequency $\Omega$ we find a remarkable result. If $k_2/m_2=\Omega^2$, the second equation obliges the added mass to oscillate with an amplitude such that its spring exerts on the frame a force equal and opposite to that of the rotor. The displacement of the frame vanishes, in the model without friction, while the added mass oscillates with amplitude $F_0/k_2$, about a tenth of a millimetre. The motion is transferred from the machine to an object built on purpose to move.

Clementina Bertolini asks what happens to the natural frequencies. The generalised problem with the two masses gives two modes, at about 22.2 and 27.7 hertz: the original frequency of 25 hertz has split in two, one below and one above the speed of the motor. In the slow mode the added mass moves in the same direction as the frame with an amplitude 5.5 times as large; in the fast mode in the opposite direction, with an amplitude 3.7 times as large. Here lies the limit of the remedy. If the motor changed its speed by a few revolutions a second, it would end up close to one of the two new modes; for this reason real dampers also have a dissipative element, which widens and lowers the two peaks. In the mine the speed of the motor was fixed, and the solution worked until the closure.

Filiberto recalls a side effect that the register notes with care. At start-up the motor set out from rest and accelerated to 24.5 revolutions a second, crossing for a few instants the frequency of the slow mode, 22.2 hertz. For a couple of seconds the machine vibrated, then it calmed down; when it was switched off the same thing happened. The passage was brief, and the response had no time to grow to its steady-state value, because a lightly damped oscillator takes many cycles to reach the stationary amplitude. The technicians learned all the same to start the pump with a rapid ramp, to stay as little as possible near the slow mode.

## A longer story {#storia}

The idea goes back to 1909, when the German engineer Hermann Frahm proposed a device of this type to damp the oscillations of ships. Today tuned mass dampers are found in skyscrapers too: in Taipei 101 a steel sphere of 660 tonnes, hung near the top, oscillates so as to reduce the oscillations of the building caused by the wind. The mass is large in absolute terms, but small compared with the building, like the twenty kilograms of the mine compared with the frame.

::: esercizio The amplification factor [base]
Work out the amplification factor for a frequency ratio $r=0.5$ and a negligible damping, and for $r=2$.
>>> soluzione
For $r=0.5$: $1/(1-0.25)\approx1.33$. For $r=2$: $1/|1-4|\approx0.33$. Above resonance the displacement is smaller than the static one.
:::

::: esercizio Tuning the mass [medio]
A 15-kilogram damper has to be tuned to a force at 30 hertz. Find the constant of its spring and the amplitude of its motion if the force has an amplitude of 60 newtons.
>>> soluzione
$k_2=m_2\Omega^2=15\cdot(2\pi\cdot30)^2\approx5.3\cdot10^5$ newtons per metre; amplitude $F_0/k_2\approx0.11$ millimetres.
:::

::: esercizio Checking the cancellation [avanzato]
In the equations of the system with the tuned mass, substitute $x_1=0$ and $x_2=X_2\cos\Omega t$. Obtain $X_2$ from the first equation and show that the second is satisfied if and only if $k_2=m_2\Omega^2$.
>>> soluzione
The first gives $0=k_2X_2+F_0$, so $X_2=-F_0/k_2$. The second becomes $-m_2\Omega^2X_2=-k_2X_2$, true with $X_2\neq0$ only if $k_2=m_2\Omega^2$.
:::

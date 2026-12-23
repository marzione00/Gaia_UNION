---
id: m07
titolo: From the solenoid to the energy of the field
sottotitolo: Proof written in the shade of the Gicor monolith, while waiting for the shuttle, to derive the inductance of a solenoid, the law by which the current grows in an RL circuit, the energy stored in a coil and its density in the field, and to show that in an LC circuit the total energy stays constant while it passes from one field to the other
tipo: dimostrazione
livello: approfondisci
minuti: 45
luogo: raro:inselberg
concetti: inductance and RL circuits; energy of the magnetic field; LC oscillations; resonance and quality factor; mutual inductance and transformers
fonti: Book of the galaxy, chapter “Induction, oscillating circuits and radio”, paragraphs “Inductance and RL circuits”, “The energy of the magnetic field”, “LC oscillations” and “Damping and resonance”
---
The Gicor monolith is a tower of pale rock as tall as a block of flats, standing alone on the plain west of {{colonia}}, where the observatory’s shuttle makes a stop. Tiziana Moretto and Matilde Rovelli wait there for the shuttle to come by, sitting in the rover with the notebook open. For weeks Matilde has used the formulas for the inductance, the RL circuit and the energy of the coil, and Tiziana suggests deriving them one after the other.

## The inductance of a solenoid {#induttanza}

A solenoid of length $\ell$, with $N$ turns of cross-section $A$, that is $n = N/\ell$ turns per metre, carrying the current $I$, has inside it a uniform field $B = \mu_0 nI$. The flux through one turn is $BA = \mu_0 nIA$, and the flux linked with all the $N$ turns is

$$N\Phi_B = n\ell\cdot\mu_0 nIA = \mu_0 n^2A\ell\,I.$$

The linked flux is proportional to the current, and the constant of proportionality is the **inductance**,

$$L = \frac{N\Phi_B}{I} = \mu_0 n^2A\ell.$$

Matilde notices that the inductance depends only on the geometry of the coil: it grows with the square of the number of turns per metre, because more turns produce more field and the same field crosses more turns. A solenoid 10 centimetres long, with 1000 turns and 2 centimetres in diameter, has an inductance of about 4 millihenries.

## The growth of the current {#rl}

Let the solenoid be connected, with a resistance $R$, to a battery of electromotive force $\mathcal E$. Going round the circuit, the sum of the electromotive forces is equal to the voltage drop across the resistance; the coil contributes with the self-induced electromotive force $-L\,dI/dt$. One obtains

$$\mathcal E - L\frac{dI}{dt} = RI.$$

Tiziana suggests solving it with a substitution. With $u = \mathcal E/R - I$, the difference between the final current and the present one, the equation becomes $du/dt = -(R/L)\,u$: the rate at which $u$ falls is proportional to $u$ itself. It is the equation of exponential decay, and the solution with $u = \mathcal E/R$ at the initial instant is $u = (\mathcal E/R)\,e^{-t/\tau}$, with $\tau = L/R$. Going back to the current,

$$I(t) = \frac{\mathcal E}{R}\left(1 - e^{-t/\tau}\right).$$

After a time $\tau$ the difference from the final value has shrunk to $1/e$ of the initial one, about 37 per cent, and the current has reached 63 per cent of the final value. If the battery is then disconnected and the circuit is closed on the resistance, the equation becomes $L\,dI/dt = -RI$, and the current falls as $e^{-t/\tau}$, with the same time constant.

## The energy of the coil {#energia}

To make the current grow, the battery has to work against the self-induced electromotive force. In an interval $dt$ the power spent against it is $LI\,dI/dt$, and the work $LI\,dI$. Adding up from zero to the final current $I$,

$$U = \int_0^I LI'\,dI' = \tfrac12LI^2.$$

Matilde recognises the same form as the kinetic energy, $\tfrac12mv^2$, and the energy of a capacitor, $\tfrac12q^2/C$. That energy stays available, and when the current dies away the coil gives it back to the circuit, and the resistance turns it into heat.

## The energy density {#densita}

Where is the energy? Tiziana suggests writing it for the solenoid as a function of the field. With $L = \mu_0 n^2A\ell$ and $I = B/(\mu_0 n)$,

$$U = \tfrac12\mu_0 n^2A\ell\cdot\frac{B^2}{\mu_0^2n^2} = \frac{B^2}{2\mu_0}\,A\ell.$$

The product $A\ell$ is the internal volume of the solenoid, where the field is. The energy is therefore spread through the volume with a density

$$u_B = \frac{B^2}{2\mu_0},$$

that depends only on the field. The result, derived for a solenoid, holds in general: every region of space with a magnetic field contains energy, just as every region with an electric field contains $\varepsilon_0E^2/2$ of it. In a field of one tesla the density is about 400 thousand joules per cubic metre; in the field of the stellar wind, a few tens of nanotesla, a few tenths of a billionth of a joule per cubic metre.

## The capacitor, for comparison {#condensatore}

Matilde wants to check that the capacitor follows the same logic. To charge it, the battery carries a charge $dq$ through the potential difference $q/C$ that the capacitor has already reached, and does the work $(q/C)\,dq$. Adding up from zero to the final charge $Q_0$ one obtains $Q_0^2/(2C)$, that is $\tfrac12CV^2$. For a parallel-plate capacitor with plates of area $A$ at a distance $d$, with $C = \varepsilon_0A/d$ and $V = Ed$, the energy becomes $\tfrac12\varepsilon_0E^2\,Ad$: the volume between the plates multiplied by the density $\varepsilon_0E^2/2$. The two energy densities, $\varepsilon_0E^2/2$ and $B^2/(2\mu_0)$, have the same form, and Tiziana mentions in advance that in an electromagnetic wave in vacuum they are equal at every instant.

## The oscillation that conserves energy {#lc}

Finally the LC circuit. With the capacitor of capacitance $C$ in place of the battery, the voltage across the capacitor $q/C$ equals the electromotive force of the coil, and with $I = dq/dt$ one obtains

$$L\frac{d^2q}{dt^2} + \frac{q}{C} = 0.$$

The solution is $q = q_0\cos\omega_0 t$, with $\omega_0 = 1/\sqrt{LC}$, and the current is $I = -\omega_0q_0\sin\omega_0 t$. Matilde works out the two energies. In the capacitor $q^2/(2C) = (q_0^2/2C)\cos^2\omega_0 t$; in the coil $\tfrac12LI^2 = \tfrac12L\omega_0^2q_0^2\sin^2\omega_0 t$, and since $L\omega_0^2 = 1/C$, it is $(q_0^2/2C)\sin^2\omega_0 t$. The sum is

$$\frac{q_0^2}{2C}\left(\cos^2\omega_0 t + \sin^2\omega_0 t\right) = \frac{q_0^2}{2C},$$

constant. The energy passes from the capacitor to the coil and back twice per period, and the total stays the same.

## The resistance that damps {#smorzamento}

With a resistance in series the equation gains a term $R\,dq/dt$, and the energy decreases, because the resistance dissipates the power $RI^2$. If the resistance is small, the solution is an oscillation whose amplitude falls as $e^{-Rt/(2L)}$, and the energy, proportional to the square of the amplitude, as $e^{-Rt/L}$. In one period $T = 2\pi/\omega_0$ the fraction $RT/L$ of the energy is lost, and the ratio between the energy stored and that lost in one cycle, multiplied by $2\pi$, is

$$Q = 2\pi\,\frac{L}{RT} = \frac{\omega_0L}{R} = \frac{1}{R}\sqrt{\frac{L}{C}}.$$

It is the quality factor that Matilde measured in the resonance curve.

## Two coils on the same tube {#mutua}

With no sign of the shuttle yet, Matilde asks to derive the mutual inductance as well. Tiziana chooses the simplest case: a second coil of $N_2$ turns wound over the solenoid, on the same cross-section $A$. The current $I_1$ of the solenoid produces the field $\mu_0 n_1I_1$, which crosses all the turns of the second coil, and the flux linked with it is $N_2\mu_0 n_1I_1A$. The mutual inductance is the ratio between this flux and the current,

$$M = \mu_0 n_1N_2A.$$

If instead a current is passed through the second coil, the calculation is harder, because a short coil has a less uniform field; the result, however, is the same coefficient, and the mutual inductance is always symmetrical, as an argument on the energy of two coupled coils shows. With the same flux per turn, the electromotive forces in the two coils are in the ratio of the numbers of turns, $\mathcal E_2/\mathcal E_1 = N_2/N_1$: it is the law of the ideal transformer, which Matilde meets again without having looked for it. Tiziana adds that in a real transformer some of the field lines escape the second coil, and an iron core closed in a ring is there precisely to guide them all through both.

## What remains {#bilancio}

The inductance of a solenoid is $\mu_0 n^2A\ell$ and depends only on the geometry. In an RL circuit the equation $\mathcal E - L\,dI/dt = RI$ gives a current that approaches its final value exponentially with time constant $L/R$. The work done against the self-induced electromotive force accumulates as energy $\tfrac12LI^2$, spread through the field with density $B^2/(2\mu_0)$. In an LC circuit the sum of the energies of the capacitor and the coil stays constant, and with a resistance the energy is lost at a rate that defines the quality factor $\omega_0L/R$.

## Check questions {#controllo}

::: esercizio The solenoid [base]
Work out the inductance of a solenoid 10 cm long, with 1000 turns and 2.0 cm in diameter.
>>> soluzione
$n = 10^{4}$ turns/m, $A = \pi\times(0.010)^2 \approx 3.14\times10^{-4}$ m², and $L = \mu_0n^2A\ell = 4\pi\times10^{-7}\times10^{8}\times3.14\times10^{-4}\times0.10 \approx 3.9\times10^{-3}$ H.
:::

::: esercizio The energy in the field [medio]
With 2.0 A in the solenoid of the previous exercise, what is the internal field? Check that $\tfrac12LI^2$ coincides with the energy density times the volume.
>>> soluzione
$B = \mu_0nI \approx 2.5\times10^{-2}$ T. On one side $\tfrac12LI^2 \approx 0.5\times3.9\times10^{-3}\times4 \approx 7.9\times10^{-3}$ J; on the other $B^2/(2\mu_0)\times A\ell \approx 250\times3.14\times10^{-5} \approx 7.9\times10^{-3}$ J.
:::

::: esercizio The current halfway [avanzato]
In an RL circuit with time constant $\tau$, after how long does the current reach half its final value? And the energy of the coil half its final one?
>>> soluzione
From $1 - e^{-t/\tau} = 0.5$ one has $t = \tau\ln2 \approx 0.69\,\tau$. The energy, proportional to $I^2$, is half when $I = I_f/\sqrt2$: $e^{-t/\tau} = 1 - 0.707 = 0.293$, and $t \approx 1.23\,\tau$.
:::

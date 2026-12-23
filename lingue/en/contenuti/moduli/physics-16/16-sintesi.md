---
id: m16
titolo: Summary of the harmonic oscillator
sottotitolo: Formulas, units, concept map and the planet’s numbers on one page
tipo: sintesi
livello: base
minuti: 15
luogo: base
concetti: restoring force and equilibrium position; Hooke's law and spring constant; equation of harmonic motion; amplitude, angular frequency, phase; period and frequency; kinetic energy and elastic potential energy; simple pendulum; natural frequency and resonance
fonti: Book of the galaxy, chapter “Harmonic oscillations”, reasoned formulary and glossary
c-P1: 2*pi*sqrt(1/g)
c-P1E: 2*pi*sqrt(1/g0)
c-Ls: g/pi^2
---
## The formulas {#formule}

| Quantity | Formula | Unit |
|---|---|---|
| Restoring force (Hooke’s law) | $F = -kx$ | N |
| Equation of motion | $a = -\omega^2 x$ | m/s² |
| Angular frequency of a mass on a spring | $\omega = \sqrt{k/m}$ | rad/s |
| Law of motion | $x(t) = A\cos(\omega t + \varphi)$ | m |
| Velocity | $v(t) = -\omega A\sin(\omega t + \varphi)$ | m/s |
| Period and frequency | $T = 2\pi/\omega$, $f = 1/T$ | s, Hz |
| Elastic potential energy | $U = \frac12 k x^2$ | J |
| Total energy | $E = \frac12 k A^2 = \frac12 m v_{\max}^2$ | J |
| Velocity as a function of the position | $v = \pm\omega\sqrt{A^2 - x^2}$ | m/s |
| Period of the simple pendulum | $T = 2\pi\sqrt{L/g}$ | s |
| Period of the physical pendulum | $T = 2\pi\sqrt{I/(mgd)}$ | s |
| Period of a buoy | $T = 2\pi\sqrt{d/g}$ | s |
| Gravity from a pendulum | $g = 4\pi^2 L/T^2$ | m/s² |

## What depends on what {#dipendenze}

The period of an oscillator depends on its “spring” and on its “inertia”, never on the amplitude as long as the harmonic model holds. For a mass on a spring the spring is the constant $k$ and the inertia the mass: the planet’s gravity shifts the equilibrium but leaves the rhythm unchanged. For a pendulum the “spring” is gravity and the place of the inertia is taken by the length: the mass cancels. For a buoy the restoring action is the weight of the displaced water, and the period depends on the depth of immersion and on gravity. The energy of the oscillator depends instead on the amplitude, with its square.

## The numbers of {{pianeta}} {#numeri}

- Gravity: $g = {{g|2}}\un{m/s^2}$, equal to {{gRel|2}} times the Earth’s.
- Pendulum one metre long: period {{P1|3}} s, against {{P1E|3}} s on Earth.
- Seconds pendulum, with a period of two seconds: {{Ls|3}} m long.
- Pendulum clock regulated on Earth: it runs slower by the factor $\sqrt{g/g_0}$ and loses a few hours a day.
- Masses on springs, tuning forks and quartz crystals: same rhythm as on Earth.

## The map of the concepts {#mappa}

1. **Stable equilibrium and restoring force** (chapter “The force that brings things back”): everything starts from here.
2. **Hooke’s law and equation of motion**: a force proportional to the displacement gives an acceleration proportional to the displacement.
3. **Solution and quantities of the motion**: amplitude and phase depend on the initial conditions, the angular frequency on the system (module “Why the cosine”).
4. **Isochronism**: a direct consequence of proportionality; the basis of all clocks (modules on the history and on the biography of the clock).
5. **Energy**: exchange between kinetic and potential, phase portrait (chapter “Energy changing hands”).
6. **Pendulum**: a harmonic oscillator for small angles, with gravity as the restoring action (chapter on the pendulum, experiment at the marker, diary of the expedition).
7. **Limits of the model**: large amplitudes, friction, distributed masses (module “When the pendulum stops being harmonic”, register of the anemometer).
8. **Resonance**: a periodic push with the natural frequency accumulates energy (walkways, swings, jellyfish, greenhouse gases).

## The most frequent errors {#errori}

- Thinking that a wider oscillation lasts longer: the period is independent of the amplitude in the harmonic model.
- Thinking that a larger mass makes a pendulum slower: the mass cancels.
- Confusing period and frequency, each of which is the inverse of the other.
- Using degrees instead of radians in the formula of the pendulum or in the approximation $\sin\theta \approx \theta$.
- Forgetting that the energy depends on the square of the amplitude.
- Applying the small-angle formula to oscillations of tens of degrees without correction.

## Check questions {#controllo}

::: esercizio A single sentence [base]
Sum up in one sentence what decides the period of a mass on a spring and what decides that of a pendulum.
>>> soluzione
The period of a mass on a spring depends on the mass and on the elastic constant, and gravity makes no difference; that of a pendulum depends on the length and on gravity, and the mass makes no difference.
:::

---
id: m11
titolo: The parachute of the Toar probe
sottotitolo: A dialogue on the oscillations recorded by a probe during its descent by parachute; the pendulum hanging from the canopy, the difference between resonance with a periodic force, the response to an irregular wind and an oscillation that feeds itself, and the case of the Tacoma Narrows bridge
tipo: dialogo
livello: approfondisci
minuti: 35
luogo: sito:sonda
concetti: forced oscillations and resonance; damping and free response; harmonic approximation of a minimum
fonti: Matematica di base, course book, advanced topic P12 “Oscillazioni, molecole e quantizzazione”, paragraphs “Dal potenziale alla legge di richiamo” and “Smorzamento e forza periodica”; K. Y. Billah and R. H. Scanlan, “Resonance, Tacoma Narrows bridge failure, and undergraduate physics textbooks”, American Journal of Physics 59 (1991), pages 118-124; the data of the probe are invented
---
## The scene {#scena}

The Toar probe was launched from the colony {{colonia}} to study the atmosphere and lost contact twenty years ago, coming down by parachute to the ground. During the descent it transmitted pressure and temperature, and its data are still in the archive. Rosolino Landolfi has reopened them and noticed a detail: superimposed on the regular growth of the pressure there is a periodic ripple, with a period of about 6.2 seconds and an amplitude that for long stretches does not fall. With the class he went to see the remains of the probe, still hooked to the torn canopy, and asked Filiberto Ferrigno and Giacinta Pittaluga to help him interpret the recording.

## The dialogue {#dialogo}

**Rosolino.** I think the probe was swinging under the parachute, and the wind was driving it into resonance.

**Filiberto.** That it was swinging is likely. A load hanging from a canopy is a pendulum, and the pressure sensor goes up and down with the probe. With a period of 6.2 seconds and a gravity of 10.4 metres per second squared, the pendulum formula gives a length of about ten metres, a reasonable distance between the canopy and the load. On resonance, though, I would go slowly.

**Rosolino.** Why? The natural angular frequency is that one, and the oscillation is large.

**Filiberto.** Resonance, in the precise sense of the model, requires a periodic force with an angular frequency of its own, which comes close to the natural one. The wind of a real atmosphere is turbulent: gusts of different durations, without a dominant period.

**Giacinta.** But an oscillator struck by irregular gusts responds mainly at its own frequency. In the lighthouse circuit, if I excite it with a noise that contains all frequencies, the current oscillates almost only around 252 kilohertz, in a band as wide as the peak. The circuit filters the noise.

**Filiberto.** Exactly, and it is a different situation from resonance with a periodic force. With noise the amplitude changes irregularly, grows and falls without a rule, and the frequency stays close to the natural one within the width $\omega_0/Q$. With a periodic force, by contrast, in the steady state the amplitude is constant and the frequency is that of the force, even if it differs from the natural one.

**Rosolino.** In the data the amplitude stays almost constant for tens of oscillations. So was it a periodic force?

**Filiberto.** Or there is a third possibility, the most interesting. The pendulum and the parachute are not an oscillator with a given external force. The force of the air on the canopy depends on the motion of the canopy itself: on the angle, on the speed at which it swings. If in certain conditions that force pushes in the direction of the motion, the energy balance changes sign.

**Giacinta.** Like a negative damping. If in the equation $m\ddot x+b\dot x+kx=0$ the coefficient $b$ becomes negative, the power $-b\dot x^2$ is positive and the energy grows at every cycle.

**Filiberto.** And the oscillation grows exponentially from a very small amplitude, until some non-linear effect limits it, for example because the force of the air changes with the angle and the harmonic approximation ceases to hold. We arrive at a stable oscillation, with an amplitude fixed by the system and independent of how it began. It is called a self-excited oscillation.

**Rosolino.** How do I tell it from a resonance?

**Filiberto.** By looking at its birth and at its frequency. A forced resonance has an amplitude proportional to the force and a frequency equal to that of the force. A self-excited oscillation is born from nothing with an exponential growth, oscillates close to the natural frequency, and its final amplitude depends on the non-linear terms. In your data, at the beginning of the descent, does the ripple grow or does it appear already large?

**Rosolino.** It grows. In the first thirty seconds the amplitude doubles about every two oscillations, then it becomes stable.

**Giacinta.** And does the period change a little when the amplitude is large?

**Rosolino.** Yes, in the stable part it is longer by a few hundredths of a second.

**Filiberto.** That detail confirms that the oscillation is large. For a pendulum with an amplitude of thirty degrees the period grows by about one point seven per cent with respect to the value for small oscillations, because the true potential energy is lower than the parabola. It is the harmonic approximation showing its limit.

**Giacinta.** It reminds me of the Tacoma Narrows bridge, in the United States, which collapsed in November 1940. Many books cited it as an example of resonance.

**Filiberto.** And it is an instructive example precisely because the current explanation was wrong. In 1991 two engineering scholars, Billah and Scanlan, published an article in a journal devoted to the teaching of physics to correct the textbooks. The wind was blowing almost constantly, without a period that coincided with that of the bridge. The twisting of the deck modified the aerodynamic forces so as to supply it with energy at every cycle, like a negative damping. They called it flutter, an aeroelastic instability.

**Rosolino.** So the right word for the probe might be the same.

**Filiberto.** It might. To be sure we would need the data of the wind during the descent, which the probe did not measure. The recording is compatible with a self-excited oscillation, and hardly with a forced resonance.

## What remains {#resta}

The conversation separates three mechanisms that produce large oscillations. A periodic force close to the natural angular frequency gives a forced response, with a frequency imposed by the force and an amplitude limited by the damping. An irregular excitation gives a response concentrated around the natural frequency, with an amplitude that fluctuates. A force that depends on the motion can make the damping negative and produce a self-excited oscillation, which grows until non-linearity stops it. The first mechanism is described completely by the linear model; the other two use a part of it and show its borders. Rosolino notes a rule in his notebook: before saying resonance, look for the periodic force.

::: esercizio The length of the pendulum [base]
Find the length of a simple pendulum that oscillates with a period of 6.2 seconds in a gravity of 10.4 metres per second squared.
>>> soluzione
$\ell=g\,(T/2\pi)^2=10.4\cdot(0.987)^2\approx10.1$ metres.
:::

::: esercizio An exponential growth [medio]
The amplitude of a self-excited oscillation doubles every two periods of 6.2 seconds. Find the growth coefficient and the time needed to go from one degree to sixteen degrees, supposing the growth still exponential.
>>> soluzione
$|\gamma|=\ln2/12.4\approx0.056$ per second. From one to sixteen degrees four doublings are needed, that is eight periods, about 50 seconds.
:::

::: esercizio Which mechanism [medio]
An aerial oscillates with an amplitude that fluctuates irregularly, always close to the same frequency, while the wind changes continually. Which of the three mechanisms is the most likely? What would change if the amplitude stayed constant and the frequency followed that of a nearby motor?
>>> soluzione
A response to an irregular excitation, filtered by the resonance of the aerial. With a constant amplitude and a frequency equal to that of the motor it would be a forced response, possibly close to resonance.
:::

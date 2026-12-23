---
id: m13
titolo: When the pendulum stops being harmonic
sottotitolo: Large amplitudes, the full turn and the criteria for judging a model
tipo: limiti
livello: approfondisci
minuti: 35
luogo: minore:faro, raro:arco
concetti: small-angle approximation; limits of the ideal model (large amplitudes, friction); isochronism; conservation of energy and phase portrait; uncertainty of a time measurement
fonti: Book of the galaxy, chapter “Harmonic oscillations”, section “Limits of the harmonic approximation”; M. Abramowitz, I. A. Stegun, Handbook of Mathematical Functions (1964), chapter 17 on elliptic integrals
c-L: 6
c-P0: 2*pi*sqrt(L/g)
c-P30: P0*1.01741
c-P90: P0*1.18034
c-dP30: P30-P0
c-vtop: sqrt(4*g*L)
c-vloop: sqrt(5*g*L)
---
## The lantern of the lighthouse {#lanterna}

On the area’s navigation lighthouse, the lantern hangs from a chain beneath a canopy, so that in case of a fault it can be lowered by hand. On stormy nights the wind makes it swing with amplitudes that reach thirty degrees and more. A technician of the colony, who uses the rhythm of the lantern to estimate the strength of the wind, has noticed that in the widest swings the period lengthens: in a full storm the lantern seems to “hold back” at the extremes. The technician is right, and the fact is a good occasion to examine precisely where and why the model of the harmonic pendulum ceases to work.

The module has two purposes. The first is quantitative: to establish by how much the true period deviates from that of the formula $2\pi\sqrt{L/g}$ as the amplitude grows. The second is about method: to learn to decide when an approximate model is “good enough”, a judgement that depends on what we want to do with the result.

## Why wide swings are slower {#perche}

In the pendulum the restoring force is proportional to $\sin\theta$, while in the harmonic model it is proportional to $\theta$. For large angles the sine grows less than the angle: at thirty degrees, that is 0.524 radians, the sine is 0.500, about 5% less. At the extremes of a wide swing the force that brings the pendulum back is therefore weaker than the one that the harmonic model attributes to it. The pendulum accelerates less, reaches the centre later, and the period lengthens.

The series expansion of the sine, $\sin\theta = \theta - \theta^3/6 + \dots$, shows that the first correction is proportional to the cube of the angle. A calculation that carries this correction into the equation of motion, worked out in textbooks of mechanics, gives for the period the approximate formula

$$T \approx 2\pi\sqrt{\frac{L}{g}}\left(1 + \frac{\theta_0^2}{16} + \frac{11\,\theta_0^4}{3072} + \dots\right),$$

with the amplitude $\theta_0$ in radians. The exact period is expressed with a special function, the complete elliptic integral of the first kind, which is calculated numerically.

## The table of corrections {#tabella}

| Amplitude | Exact period divided by $2\pi\sqrt{L/g}$ | With the correction $\theta_0^2/16$ |
|---|---|---|
| 5° | 1.00048 | 1.00048 |
| 10° | 1.00191 | 1.00190 |
| 20° | 1.00767 | 1.00762 |
| 30° | 1.01741 | 1.01713 |
| 45° | 1.03997 | 1.03855 |
| 60° | 1.07318 | 1.06854 |
| 90° | 1.18034 | 1.15421 |
| 120° | 1.37288 | 1.27416 |
| 150° | 1.76220 | 1.42837 |
| 170° | 2.43936 | 1.55022 |

The table contains three pieces of information. Up to about twenty degrees the small-angle formula is wrong by less than one per cent. The correction $\theta_0^2/16$ is excellent up to thirty degrees and acceptable up to sixty. Beyond ninety degrees the period grows rapidly and every approximate formula becomes useless: when the amplitude approaches 180°, with the pendulum almost upside down, the period tends to infinity, because the pendulum takes a longer and longer time to leave the position of unstable equilibrium at the top.

For the lantern, hanging from a chain of {{L}} m, the small-angle period is {{P0|3}} s; at thirty degrees it becomes {{P30|3}} s, longer by {{dP30|3}} s. The lighthouse technician, timing ten swings, measures a difference of almost one second: enough to notice.

## Beyond half a turn: the pendulum that goes round {#giro}

The phase portrait, introduced in the second field chapter, makes clear what happens at higher energies. For small amplitudes the curves are ellipses. As the energy grows they are deformed, flattening at the extremes, where the pendulum slows down more than a harmonic oscillator would. There is a critical energy, the one needed to bring the pendulum exactly to the top, beyond which the motion changes its nature: the pendulum ceases to swing and begins to go round always in the same direction. The curve that separates the two behaviours is called the separatrix.

For a pendulum with a chain or a thread, which may go slack, going round requires more: at the top the tension must not vanish, and the velocity at the lowest point must be at least $\sqrt{5gL}$, that is {{vloop|1}} m/s for the lantern. A rigid rod, which does not bend, already goes round with $\sqrt{4gL} = {{vtop|1}}\un{m/s}$. The detail shows that passing from the model of the simple pendulum to that of a real body may change the conclusions precisely in extreme regimes.

## The other limits of the model {#altri}

Amplitude is the most studied limit, but there are others. The model of the simple pendulum also neglects:

- **the mass of the thread or of the chain**, which shifts the centre of mass towards the point of suspension and shortens the effective length; for the lantern, with a heavy chain, the measured period is a little shorter than the one calculated with the total length;
- **the dimensions of the hanging body**, which make the pendulum a physical pendulum; for a large lantern the distance to be used is that of the centre of mass, corrected for the moment of inertia;
- **the friction of the air and of the pivot**, which damps the oscillations and, for a high quality factor, changes the period very little;
- **the elasticity of the thread**, which couples the angular oscillation to a small oscillation in length;
- **the wind**, which on the lantern becomes the main force on stormy nights.

For a spring similar limits hold: beyond the elastic limit Hooke’s law ceases to hold; a heavy spring has an effective mass that is added to the hanging one, about a third of its own; a buoy pushed so far that it comes out of the water or sinks completely loses the proportionality between buoyant force and displacement.

## When a model is good enough {#criterio}

The question “is the model of the harmonic pendulum correct?” has no absolute answer. It has an answer relative to its use. A practical criterion compares the error of the model with the uncertainty of the measurements with which we want to compare it. In the experiment at the marker gravity was measured with a relative uncertainty of about 1.3%, and the period enters squared in the formula for $g$: an error of the model on the period of one part in a thousand produces an error of two parts in a thousand on $g$, well below the uncertainty of the measurement. From the table, the error on the period stays below 0.2% up to about ten degrees: with amplitudes of that kind the harmonic model is more than adequate.

For a precision clock the criterion is much more severe: an error in the period of one part in ten thousand corresponds to almost nine seconds a day. For this reason clockmakers use swings of one or two degrees and keep the amplitude as constant as possible. The same model is therefore excellent for a school measurement and insufficient for a clock, without contradiction, because the judgement on a model depends on the precision required.

## Check questions {#controllo}

::: esercizio The limit of twenty degrees [medio]
Using the table, establish the greatest amplitude for which the error of the small-angle formula in the calculation of $g$ stays below 1%.
>>> soluzione
Since $g \propto T^{-2}$, a relative error $\epsilon$ on the period becomes about $2\epsilon$ on $g$. An error on the period below 0.5% is therefore needed: from the table it is 0.19% at 10° and 0.77% at 20°. The limit falls at about 16°, and a prudent rule is to stay below 15°.
:::

::: esercizio Slower or faster [base]
The lantern swings at 45° on a stormy night. The technician uses the formula $2\pi\sqrt{L/g}$ to predict the period. Will the prediction be too long or too short, and by how much?
>>> soluzione
Too short: at large amplitudes the true period is longer. At 45° the correction factor is about 1.040, so the formula underestimates the period by 4%.
:::

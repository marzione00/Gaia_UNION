---
id: m10
titolo: The quartz clock of the Duora observatory
sottotitolo: The instrument that gave the time to the measurements of the first expedition; a quartz tuning fork that oscillates at 32,768 hertz, the equivalent circuit through which the electronics see it, the quality factor of tens of thousands, the binary division down to the second and the errors due to tolerance and temperature
tipo: strumento
livello: applica
minuti: 35
luogo: sito:osservatorio
concetti: forced oscillations and resonance; peak width and quality factor; RLC circuit and energy balance; normal modes of coupled oscillators
fonti: Matematica di base, course book, advanced topic P12 “Oscillazioni, molecole e quantizzazione”, paragraphs “L’impedenza e la risonanza della corrente” and “La larghezza del massimo”; data sheets of commercial tuning-fork crystals at 32.768 kilohertz, with a tolerance of 20 parts per million at 25 degrees, a typical temperature coefficient of 0.034 parts per million per degree squared, a typical motional capacitance of 0.0035 picofarads and typical quality factors between 30,000 and 90,000; the observatory’s clock is invented
---
## A chronometer under the dome {#scena}

The Duora observatory was built by the first expedition, and from there the length of the year and the distance of the planet from the star were measured. When the colony {{colonia}} built an observatory of its own, the telescope was transferred and the dome, abandoned, collapsed. Among the debris Giacinta Pittaluga has found the chronometer that gave the time to the observations: a metal box with a display, a flat battery and, on the circuit board, a tiny silvered cylinder a few millimetres long. Inside the cylinder there is a quartz tuning fork, which oscillates 32,768 times a second. Giacinta offers it to the class as the most precise instrument that can be kept in a pocket, and asks them to understand where that precision comes from.

## A tuning fork that talks to a circuit {#piezo}

Quartz is a piezoelectric crystal: when it is deformed electric charges appear on its faces, and when a voltage is applied to it it is deformed. Two thin electrodes are deposited on the tuning fork, and so the mechanical oscillation of the prongs and the current in the circuit become two aspects of the same phenomenon. An amplifier picks up the signal of the crystal and sends it back in phase, supplying at every cycle the energy that the crystal loses. In the energy balance the source compensates the dissipation, and the oscillation is maintained with constant amplitude at the frequency at which the crystal responds best.

The tuning-fork shape has a precise reason. The two prongs vibrate in opposite directions, like the trolleys of the laboratory in the opposite-phase mode. In this normal mode the centre of mass stays still and the base of the fork hardly moves, so very little energy passes to the support. It is the first reason for the quality of the crystal.

## The equivalent circuit {#equivalente}

For the electronics the crystal behaves like a circuit with a resistor, an inductor and a capacitor in series, called motional because they represent the mechanical motion, with a small capacitance due to the electrodes in parallel. The vibrating mass corresponds to the inductance, the elasticity of the quartz to the inverse of the capacitance, the losses to the resistance. The data sheets of a commercial crystal give a motional capacitance of about 0.0035 picofarads and a resistance of some tens of kilohms. From the resonance condition $\omega_0^2=1/(L_1C_1)$ we obtain the inductance:
$$L_1=\frac1{(2\pi\cdot32{,}768)^2\cdot3.5\cdot10^{-15}}\approx6.7\cdot10^3\ \text{henries}.$$
Rosolino Landolfi finds the number absurd, because an inductor of almost seven thousand henries would be an enormous object, while the crystal weighs a fraction of a gram. Giacinta explains that no winding really exists; the number expresses only how much the crystal resists changes of current, through its mechanical inertia.

## An enormous quality factor {#qualita}

With a motional resistance of 35 kilohms the quality factor is
$$Q=\frac1{R_1}\sqrt{\frac{L_1}{C_1}}\approx\frac{1.39\cdot10^9}{3.5\cdot10^4}\approx4\cdot10^4.$$
The data sheets give typical values between thirty thousand and ninety thousand. The resonance peak is $f_0/Q$ wide, less than one hertz in 32,768: the crystal responds only in an interval of frequencies of a few tens of parts per million. If the amplifier and the capacitors of the circuit change a little, the frequency of oscillation shifts by very little, because it is the narrow peak of the crystal that fixes it. Clementina Bertolini compares the quality factors met on the planet: about 4.5 for the harbour platform, 63 for the lighthouse circuit, tens of thousands for the quartz.

## From the crystal to the second {#divisione}

The number 32,768 is equal to $2^{15}$. An elementary logic circuit, called a divide-by-two, produces one pulse for every two pulses received; fifteen dividers in cascade bring the frequency from 32,768 hertz to one, and the display advances by one second. The choice of a power of two makes the division simple and economical. The relatively low frequency reduces the consumption, and a crystal of this size can oscillate for years on a small battery.

## The errors of the clock {#errori}

The precision has limits, and the data sheets declare them. The manufacturing tolerance is typically 20 parts per million at 25 degrees. A relative error of $2\cdot10^{-5}$ produces, in a day of 86,400 seconds, a deviation of about 1.7 seconds, and in a month of some fifty seconds.

Temperature is more insidious. For a tuning-fork crystal the relative deviation of frequency follows an inverted parabola around a turnover temperature close to 25 degrees:
$$\frac{\Delta f}f\approx-0.034\cdot10^{-6}\,(T-25)^2,$$
with $T$ in degrees. At the mean temperature of the planet, 21 degrees, the deviation is about half a part per million, negligible. In the unheated dome, during a winter night at ten degrees below zero, it rises to about 42 parts per million, and the clock loses almost four seconds a day. The deviation is always negative: any departure from the turnover temperature makes the clock run slow. Giacinta tells how the expedition’s astronomers compared the chronometer with the time signals of the radio lighthouse.

## Ageing and the planet’s year {#invecchiamento}

There is a third error, slower. As the months pass the crystal changes slightly, because of small variations of the material and of the electrodes and because of the stresses of the support, and its frequency drifts. The data sheets indicate for the first year a maximum drift of about 3 parts per million. Added up over a whole year, it corresponds to about a minute and a half.

Rosolino asks how much these errors weighed on the observatory’s most important measurement, the length of the year. Giacinta answers that the relative error of the clock passes unchanged into the duration measured. With 20 parts per million, over 406 days, the deviation would be about twelve minutes, that is two hundred-thousandths of the duration: more than enough to link the year to the distance from the star with Kepler’s third law. For measurements of greater precision, like the times at which stars cross the meridian, the astronomers corrected the clock every evening.

## What the instrument teaches {#lezione}

The quartz clock brings together almost all the themes of the planet: a normal mode chosen so as not to scatter energy, a mechanical oscillator that the electronics see as a resonant circuit, a quality factor that makes the peak extremely narrow, a source that compensates the dissipation. Its precision comes from the minimal width of the resonance, and its errors from the small variations of the mechanical parameters of the crystal.

::: esercizio Dividers in cascade [base]
How many divide-by-two circuits are needed to obtain one hertz from a crystal at 32,768 hertz? And from one at 4,194,304 hertz?
>>> soluzione
$32{,}768=2^{15}$, so fifteen dividers; $4{,}194{,}304=2^{22}$, so twenty-two.
:::

::: esercizio The deviation of a month [base]
A clock has a constant relative error of 12 parts per million. How many seconds does it accumulate in 30 days?
>>> soluzione
$12\cdot10^{-6}\cdot30\cdot86{,}400\approx31$ seconds.
:::

::: esercizio A crystal with greater losses [medio]
With the same motional capacitance of 0.0035 picofarads and a resistance of 50 kilohms, work out the quality factor and the width of the peak in hertz.
>>> soluzione
The inductance is still about 6740 henries and $\sqrt{L_1/C_1}\approx1.39\cdot10^9$ ohms; $Q\approx1.39\cdot10^9/5\cdot10^4\approx2.8\cdot10^4$, width $32{,}768/(2.8\cdot10^4)\approx1.2$ hertz.
:::

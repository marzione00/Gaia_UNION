---
id: m11
titolo: Biography of a clock
sottotitolo: From the pendulum to the quartz crystal to the caesium atom, following the oscillator that beats time
tipo: strumento
livello: base
minuti: 30
luogo: sito:sonda, sito:osservatorio
concetti: clocks, from the pendulum to quartz and the atom; natural frequency and resonance; period and frequency; isochronism; dependence of the period on g and on the length
fonti: APS News, This Month in Physics History, 16 June 1657 (2017); W. A. Marrison, The evolution of the quartz crystal clock, Bell System Technical Journal 27 (1948); Bureau international des poids et mesures, The International System of Units, 9th edition (2019), definition of the second; National Physical Laboratory, history of the caesium atomic clock (1955)
c-pend: 2*pi*sqrt(0.25/g)
---
## The probe and its clock {#sonda}

The probe abandoned in the area was the first human object to touch the ground of {{pianeta}}. It came down with a parachute, transmitted for a few months and then fell silent. When the first expedition found it again, it opened its electronics compartment and took out the smallest and most important component: the oscillator that beat the time of all the measurements, a quartz crystal as big as a grain of rice. The crystal was still working.

This module tells the life of the clock as if it were the biography of a person: its origins, its changes, its limits. The guiding thread is always the same, the oscillator. Every clock contains something that oscillates with a period as constant as possible, and a mechanism that counts the oscillations. The history of clocks is the history of the search for oscillators that are faster and faster, more stable and less sensitive to their surroundings.

## Childhood: the pendulum {#pendolo}

Until the middle of the seventeenth century mechanical clocks were regulated by a foliot, a bar that swung back and forth pushed by the mechanism, without a well-defined period of its own: its rhythm depended on the force of the spring or of the weight that pushed it. Huygens’s pendulum, from 1656, changed everything, because its period is fixed by the length and by gravity and is almost independent of the push. Errors came down from a quarter of an hour to a few seconds a day.

The pendulum has a flaw, however, that on {{pianeta}} is evident: it depends on gravity. A pendulum that beats seconds on Earth, when brought here, slows down; a pendulum clock on a rolling ship loses step at every wave. For navigation at sea clocks were needed that were independent of gravity and of movement, and in the eighteenth century marine chronometers arrived, regulated by a balance wheel with a spiral spring: a mass–spring oscillator, rotating instead of linear, whose period depends on the moment of inertia of the balance wheel and on the stiffness of the spring, and not at all on gravity.

## Youth: quartz {#quarzo}

In 1880 the brothers Pierre and Jacques Curie discovered piezoelectricity: certain crystals, quartz among them, produce an electric voltage when they are deformed and, conversely, are deformed when they are subjected to a voltage. A quartz crystal cut to the right shape is a very stiff and very light elastic oscillator: it vibrates at high frequencies, from thousands to millions of oscillations per second, and loses very little energy at every cycle. Piezoelectricity makes it possible to keep it vibrating with an electric circuit and to count the oscillations.

The first quartz clock was built in 1927 at Bell Laboratories, in the United States, by Warren Marrison and J. W. Horton. It was an apparatus as big as a wardrobe, but more stable than the best pendulum clocks of the observatories. In the following decades quartz replaced the pendulum as the time reference of laboratories, and in 1969 the Japanese firm Seiko put on sale the first quartz wristwatch.

Today almost all electronic clocks contain a small quartz tuning fork that vibrates at 32,768 oscillations per second. The number is chosen with care, because it is $2^{15}$. A circuit that halves the frequency fifteen times in a row obtains exactly one pulse per second, and halving a frequency is one of the simplest operations for a digital circuit. A typical quartz wristwatch is wrong by about fifteen seconds a month, much less than a good mechanical watch.

::: nota Why quartz works on every planet
The quartz tuning fork is an elastic oscillator: its frequency depends on the stiffness and on the mass of its prongs, like that of a mass on a spring, and gravity does not appear in it. For this reason the crystal of the probe measured time on {{pianeta}} exactly as it would have done on Earth. Its enemy is temperature, which changes the stiffness of the crystal a little: the tuning forks of watches are cut so that the error is smallest around 25 °C, the temperature of a wrist, and on a cold or hot planet they have to be compensated.
:::

## Maturity: the atom {#atomo}

A crystal too, however stable, ages, becomes contaminated and changes temperature: two crystals cut in the same way never oscillate at exactly the same frequency. For a truly universal reference an oscillator identical in every copy was needed. Nature offers one: atoms. The electrons of an atom can absorb or emit radiation only at precise frequencies, determined by the structure of the atom and equal for all the atoms of the same element.

The first practical caesium atomic clock was built in 1955 at the British National Physical Laboratory by Louis Essen and Jack Parry. In a caesium clock an electronic microwave oscillator is adjusted until its frequency coincides with that of a transition of the atoms of caesium 133, recognisable because the atoms absorb it. The electronic oscillator acts as the pendulum, the atoms as the standard that keeps it in step. In 1967 the General Conference on Weights and Measures redefined the second as the duration of 9,192,631,770 periods of the radiation of that transition. Since then the second has been linked to a property of the atom, and the motion of the Earth around the Sun or on itself has ceased to define it.

The caesium clocks of metrology laboratories are wrong by less than one second in millions of years. Optical clocks, which are more recent, use transitions at frequencies tens of thousands of times higher, in visible light, and are more precise still: the module “Redefining the second” of this planet discusses the proposal to redefine the second with them.

## What stays the same {#continuita}

Followed over four centuries, the biography of the clock shows a surprising continuity. Every generation has replaced the oscillator with a faster, more stable one, but the structure has remained the same: an oscillator with a period of its own, a source of energy that makes up for the losses, a counter. Huygens’s pendulum, the balance wheel of chronometers, the quartz tuning fork and the oscillator regulated by caesium atoms all obey, in substance, the equation of harmonic motion. What changes is the “spring” and the “mass”: gravity and length, the elasticity of steel, the elasticity of the crystal, the structure of the atom.

The quality factor changes too, which measures how long an oscillator keeps its rhythm without help. A well-made pendulum has a quality factor of a few thousand; quartz reaches tens or hundreds of thousands; an atomic transition exceeds both by many orders of magnitude. The higher the quality factor, the sharper the rhythm of the oscillator and the smaller the error that the mechanism introduces by pushing it.

On {{pianeta}} the colony uses all three instruments. The school has a pendulum clock, shortened for the planet’s gravity, for teaching physics; every electronic device has its quartz; the weather station receives the time from an atomic clock on board the ship in orbit. A pendulum 25 centimetres long swings here with period {{pend|2}} s, while quartz and caesium behave as on Earth.

## Check questions {#controllo}

::: esercizio The number of halvings [base]
Why do the tuning forks of watches vibrate at 32,768 Hz? How many halvings are needed to arrive at one pulse per second?
>>> soluzione
Because $32{,}768 = 2^{15}$: fifteen successive halvings of the frequency give exactly 1 Hz, and halving a frequency is an elementary operation for a digital circuit.
:::

::: esercizio Which clock to take [medio]
An explorer has to take a clock to a planet with a different gravity and extreme temperatures. Between a pendulum, uncompensated quartz and an atomic clock, which should be chosen and why?
>>> soluzione
The pendulum is to be ruled out, because its period depends on gravity. Quartz is independent of gravity but sensitive to temperature, so without compensation it would accumulate errors in the heat and in the cold. The atomic clock is the best reference; if it is too bulky, a temperature-compensated quartz is the practical compromise.
:::

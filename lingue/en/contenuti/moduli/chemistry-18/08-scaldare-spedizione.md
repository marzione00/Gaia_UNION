---
id: m08
titolo: Heating just enough
sottotitolo: A dialogue at the camp of an expedition on {{pianeta}} between the head of energy and a chemist who has to make a sample react on the spot: how much energy it costs to bring a small reactor to forty-eight degrees, how much is gained in time, and the point at which it is best to stop
tipo: dialogo
livello: applica
minuti: 40
luogo: sito:spedizione
concetti: Arrhenius equation; comparison between two temperatures; activation energy; ten-degree rule; orders of magnitude
fonti: P. Atkins, J. de Paula, Physical Chemistry, 11th edition, Oxford University Press, 2018, chapter 17D; ASHRAE Handbook, Fundamentals, 2021, chapter 18; K. J. Laidler, Chemical Kinetics, 3rd edition, Harper and Row, 1987, chapter 4; Book of the galaxy, chapter “Temperature and activation”, section “Comparing two temperatures”
c-tc: Tc
---
## The scene {#scena}

The expedition’s camp is a rigid module anchored to the rock, three days by rover from {{colonia}}. The team has to analyse on the spot the samples from a mineral vein, and the analysis needs a reaction that at twenty degrees takes two hours. Outside it is {{tc|0}} degrees. Chiara, the team’s chemist, is talking to Bakary Traoré, who from the colony keeps account of the energy.

## The dialogue {#dialogo}

**Chiara.** I’ve got the two-litre reactor and its heater. The reaction has an activation energy of 68 kilojoules per mole. At what temperature do I run it?

**Bakary.** First tell me how much time you have.

**Chiara.** I’d like to finish one sample an hour, and I have twelve.

**Bakary.** Then you need a factor of two compared with the two hours of reference. How far do you have to go up?

**Chiara.** $\ln 2 = (68{,}000/8.314)(1/293 - 1/T)$, from which $1/T = 1/293 - 8.47 \times 10^{-5}$, that is, $T = 300$ kelvins, seven degrees higher.

**Bakary.** Seven degrees above the temperature of the cabin. It costs almost nothing: the reactor and its contents are equivalent to three kilograms of water, and heating them by seven degrees takes eighty-eight kilojoules, plus the losses.

**Chiara.** What if I wanted to finish in ten minutes?

**Bakary.** Factor of twelve. Do the sum again.

**Chiara.** $\ln 12 = 2.48$, so $1/T = 1/293 - 3.04 \times 10^{-4}$, that is, $T = 322$ kelvins: forty-eight degrees, twenty-eight above the cabin.

**Bakary.** Which in energy is about 350 kilojoules for the heating, plus the losses, which at twenty-eight degrees of difference get serious. Twelve samples, perhaps six megajoules in all. You have an eight-hundred-watt generator: two hours of generator.

**Chiara.** So I can.

**Bakary.** You can, and look at the overall balance. By heating a little you finish in twelve hours and spend little; by heating a lot you finish in two hours and spend six megajoules. The question is what’s worth more, ten hours of time or six megajoules.

## The best point to stop {#convenienza}

**Chiara.** Is there an optimum temperature?

**Bakary.** It depends on what you’re paying. The energy for heating grows linearly with the temperature difference, and so do the losses; the time falls exponentially. At the beginning, then, it always pays to heat: a few degrees buy a lot of time. Then the gain in time thins out, because with every extra degree the time falls by the same fraction of a time that’s getting smaller and smaller.

**Chiara.** So the absolute gain falls, while the cost per degree stays.

**Bakary.** Exactly. The best point is where the time saved by one more degree is worth as much as the energy of that degree. In your case, with a generator you already have and twelve samples to do before evening, heat to forty-eight degrees and settle the matter.

## The safety margin {#sicurezza}

**Chiara.** One last thing. The reactor goes up to ninety degrees. Why not go to the maximum?

**Bakary.** Three reasons. The first is selectivity: at high temperatures the side reactions speed up too, often more than the one you’re interested in, because they have higher barriers. You risk a dirty analysis.

**Chiara.** The second?

**Bakary.** The evaporation of the solvent, which at ninety degrees in a field reactor changes your concentrations while you’re measuring.

**Chiara.** And the third?

**Bakary.** The consumption. The losses grow with the temperature difference, and outside it’s {{tc|0}} degrees: every extra degree is paid for in every minute of the reaction, in an isolated module like ours.

**Chiara.** Forty-eight, then.

**Bakary.** Forty-eight, and write the actual temperature beside every result. An analysis without the temperature, in kinetics, is half an analysis.

## The final sum {#finale}

| Choice | Temperature | Time per sample | Energy for twelve |
|---|---|---|---|
| no heating | 20 °C | 2 h | 0 |
| minimum | 27 °C | 1 h | about 1.5 MJ |
| chosen | 48 °C | 10 min | about 6 MJ |
| maximum | 90 °C | less than 1 min | over 20 MJ, with risks |

Chiara notes in the temperature log the sentence that Bakary repeats on every expedition: heating is the most expensive and the surest way of speeding up a reaction, and it should be used as sparingly as fuel.

## The sum for the whole expedition {#intera}

**Chiara.** I’m doing one last sum for the report. Twelve samples at ten minutes are two hours’ work, against the twenty-four hours without heating. What does it mean for the expedition?

**Bakary.** It means you can analyse on the spot instead of taking the samples back. Weigh up the difference.

**Chiara.** Twelve sealed samples are eight kilograms, plus the cases. And they’d get back to the colony after nine days, with the risk that something changes in the meantime.

**Bakary.** And the six megajoules you spend?

**Chiara.** The generator makes them in two hours, and the fuel it needs weighs less than half a kilogram.

**Bakary.** So analysing on the spot costs half a kilogram and saves eight, and gives you the results nine days earlier. It’s the kind of sum that kinetics makes possible, and that without the Arrhenius equation would remain an opinion.

**Chiara.** One question, though. If I analyse on the spot and a result is strange, how do I repeat the analysis in the colony?

**Bakary.** For that you keep a portion of every sample, a small one, in the cold. You analyse everything on the spot and take back a tenth of each: less than a kilogram instead of eight, and the possibility of checking.

**Chiara.** I’ll put it in the plan.

## Questions {#esercizi}

::: esercizio The temperature for a factor of ten [medio]
With $E_a = 68$ kilojoules per mole, at what temperature does the reaction go ten times faster than at 293 kelvins?
>>> soluzione
$\ln 10 = 2.30 = (68{,}000/8.314)(1/293 - 1/T)$, from which $1/T = 3.131 \times 10^{-3}$ and $T = 319$ kelvins, that is, 46 degrees.
:::

::: esercizio The cost of the heating [medio]
How much energy is needed to bring the equivalent of three kilograms of water from 20 to 48 degrees, neglecting the losses?
>>> soluzione
$3000 \times 4.186 \times 28 \approx 3.5 \times 10^5$ joules, that is, 350 kilojoules.
:::

::: esercizio Analysing on the spot [medio]
Analysing twelve samples on the spot costs six megajoules and half a kilogram of fuel; taking them back costs eight kilograms of mass. All else being equal, which is better, and what would change the answer?
>>> soluzione
It is better to analyse on the spot, for mass and for time. The answer would change if the analysis needed instruments too heavy to carry, or if the samples were stable and the rover had plenty of room.
:::

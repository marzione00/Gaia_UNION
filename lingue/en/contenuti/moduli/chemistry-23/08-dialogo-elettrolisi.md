---
id: m08
titolo: Sizing an electrolytic cell
sottotitolo: A dialogue about current, voltage and efficiencies
tipo: dialogo
livello: applica
minuti: 45
luogo: sito:osservatorio
concetti: electrolysis; Faraday's laws; Faraday constant; overpotential; electromotive force; anode; cathode
fonti: F. A. Lowenheim, Electroplating, McGraw-Hill, 1978, chapters 1 and 5; A. J. Bard, L. R. Faulkner, Electrochemical Methods, 2nd edition, Wiley, 2001, chapter 1; R. H. Petrucci et al., General Chemistry, 11th edition, Pearson, 2017, section 20-8; Book of the galaxy, chapter “Oxidation, reduction and electrochemistry”, section “Electrolysis”
---

## The request {#richiesta}

**Beatrix.** The workshop is asking for a zinc plating line for the spare parts. They want to treat two hundred parts a month, with a thickness of twenty-five micrometres. They’re asking how much current is needed and how much it costs.

**Student.** Do we start from the mass?

**Beatrix.** We always start from the mass. How much do we deposit?

**Student.** I need the surface area of the parts and the density of zinc.

**Beatrix.** Mean area 0.18 square metres per part, density 7.14 grams per cubic centimetre.

**Student.** Then the volume per part is $0.18 \times 25\times10^{-6} = 4.5\times10^{-6}$ cubic metres, that is, 4.5 cubic centimetres, which times 7.14 makes 32.1 grams.

**Beatrix.** For two hundred parts?

**Student.** 6.43 kilograms a month.

## From the mass to the current {#corrente}

**Beatrix.** Now Faraday. How much charge?

**Student.** Zinc is deposited as $\mathrm{Zn^{2+}} + 2\,\mathrm{e^-} \rightarrow \mathrm{Zn}$, so two electrons, and the molar mass is 65.38. The charge is $Q = mnF/M = 6430 \times 2 \times 96{,}485/65.38 = 1.90\times10^{7}$ coulombs.

**Beatrix.** In how much time?

**Student.** If we work eight hours a day for twenty days a month, that’s 576,000 seconds. The current is $1.90\times10^{7}/576{,}000 = 33$ amperes.

**Beatrix.** That isn’t enough. What’s the current efficiency of zinc plating?

**Student.** I don’t know.

**Beatrix.** In an acidic bath, around ninety-five per cent; in an alkaline cyanide bath, which we don’t use here, it falls to seventy. Take ninety-five, so 35 amperes.

## The voltage {#tensione}

**Beatrix.** The current isn’t enough for the cost. You need the voltage.

**Student.** The minimum voltage is the thermodynamic one, that is, the difference between the potentials of the two electrodes.

**Beatrix.** Which are?

**Student.** At the cathode zinc is deposited, minus 0.76 volts. At the anode, if we use soluble zinc, zinc dissolves, so it’s the same half-reaction: the thermodynamic voltage is zero.

**Beatrix.** And so the real voltage?

**Student.** Losses only.

**Beatrix.** Three contributions. The ohmic drop in the electrolyte, which for our geometry is 0.9 volts at 35 amperes. The overpotentials at the two electrodes, about 0.25 volts each for zinc. The drop at the contacts, 0.1 volts. In all, 1.5 volts.

**Student.** So the energy is $1.5 \times 35 \times 576{,}000 = 3.0\times10^{7}$ joules a month, that is, 8.4 kilowatt hours.

**Beatrix.** For 6.43 kilograms of zinc. That makes 1.3 kilowatt hours per kilogram.

## The comparison {#confronto}

**Student.** Is that a lot or a little?

**Beatrix.** Extracting zinc from the ore, by electrolysis, costs 3.3 kilowatt hours per kilogram, because there the cell voltage is 3.6 volts instead of 1.5: the overall reaction is a true reduction, with evolution of oxygen at the anode.

**Student.** So plating costs less than extraction.

**Beatrix.** In energy, yes. In material, no, because the zinc we deposit is extracted zinc, so the overall cost is the sum. Plating adds 40 per cent to the energy cost of the zinc it consumes.

**Student.** And the bath? Does it get used up?

**Beatrix.** With a soluble anode, the zinc deposited at the cathode comes from the anode, so the concentration of the bath stays constant. What gets used up is the anode, which is zinc, and the additives.

## The additives {#additivi}

**Student.** Which additives?

**Beatrix.** Two families. Brighteners, which modify the growth of the deposit and make it smooth instead of spongy. And buffers, because a little hydrogen evolves at the cathode and the local pH rises.

**Student.** Buffers, as on the previous planet.

**Beatrix.** The very same. An acidic zinc plating bath works at pH 5.0 and uses boric acid as a buffer, at 25 grams per litre. Without it, the pH at the surface of the cathode rises to 7 or more and the zinc precipitates as hydroxide, giving a dark, porous deposit.

**Student.** So the buffer capacity is needed locally, in the layer at the surface, more than in the whole bath.

**Beatrix.** Exactly. At pH 5 boric acid is far from its pKa, and in the bath it buffers little; it comes into play in the layer of a few tens of micrometres at the surface, where the stirring doesn’t reach and the pH rises. That’s why the concentration is so high.

## The decision {#decisione}

**Beatrix.** Sum up.

**Student.** 35 amperes, 1.5 volts, 8.4 kilowatt hours a month. A 50 ampere, 5 volt rectifier is enough with a margin. The bath is zinc sulfate with boric acid at pH 5, soluble zinc anodes, brighteners.

**Beatrix.** And what’s missing?

**Student.** The check. The thickness has to be measured.

**Beatrix.** With what?

**Student.** By weighing, if the parts are simple. Otherwise by magnetic induction, which measures the thickness of a non-magnetic coating on a magnetic base.

**Beatrix.** Right. Write the purchase request for the rectifier and the thickness gauge, and add a line: acceptance includes checking the sign of the connections.

## Questions {#esercizi}

::: esercizio From the mass to the charge [medio]
How much charge is needed to deposit 6.43 kilograms of zinc, with $n = 2$ and a molar mass of 65.38?
>>> soluzione
$Q = mnF/M = 6430 \times 2 \times 96{,}485/65.38 = 1.90\times10^{7}$ coulombs.
:::

::: esercizio The zero thermodynamic voltage [medio]
Why does zinc plating with a soluble zinc anode have a thermodynamic voltage of zero?
>>> soluzione
Because the same half-reaction happens in the two directions at the two electrodes: zinc dissolves at the anode and is deposited at the cathode. The overall reaction is a transport of metal, and its Gibbs energy is nil.
:::

::: esercizio The local buffer [avanzato]
Why does a zinc plating bath require a buffer at a high concentration, 25 grams per litre of boric acid?
>>> soluzione
Because the consumption of hydrogen ions is concentrated in the diffusion layer at the surface of the cathode, a few tens of micrometres thick, where the stirring does not renew the solution. There the buffer has to sustain a local load much greater than the average one of the bath.
:::

::: esercizio The comparison in energy [avanzato]
Why does zinc plating cost 1.3 kilowatt hours per kilogram and extraction 3.3?
>>> soluzione
Because in plating the overall reaction is a transport of zinc between two electrodes, with a thermodynamic voltage of zero and 1.5 volts of losses alone; in extraction it is a true reduction, with evolution of oxygen at the anode, and the cell voltage is 3.6 volts.
:::

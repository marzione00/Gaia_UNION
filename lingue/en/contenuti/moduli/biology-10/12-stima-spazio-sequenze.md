---
id: m12
titolo: How many sequences must be tried
sottotitolo: Estimating the density of functional molecules in the space of sequences
tipo: stima
livello: applica
minuti: 40
luogo: minore:meteorite
concetti: sequence space; aptamer; test-tube evolution; polymerase ribozyme
fonti: D. S. Wilson, J. W. Szostak, Annual Review of Biochemistry 68, 611 (1999); J. Attwater et al., Nature Chemistry 5, 1011 (2013); Book of the galaxy, chapter “The RNA world”, section “Evolution in a test tube”
c-gr: g/9.81
---

The fragment of iron meteorite on display beside the entrance of the laboratory weighs four hundred kilograms, and Lena Vogt uses it as a unit of comparison in the mass estimates that open this module.

## The problem {#problema}

A selection library contains at most $10^{15}$ molecules, while the space of sequences of length one hundred contains $4^{100}$ possibilities.

The ratio between the two numbers is so small that selection would seem impossible, yet it works regularly.

The estimate that follows explains why.

## First estimate: the mass of the space {#massa}

An RNA molecule of one hundred nucleotides has a molar mass of about 32,000 g/mol, that is, $5.3\times10^{-20}$ grams.

To have one copy of each of the $4^{100} = 1.6\times10^{60}$ sequences one would need a mass of

$$m = 1.6\times10^{60} \times 5.3\times10^{-20}\ \text{g} = 8.5\times10^{40}\ \text{g} = 8.5\times10^{37}\ \text{kg}$$

| Comparison | Mass |
|---|---|
| complete library of 100-mers | 8.5×10³⁷ kg |
| {{pianeta}} | 1.1×10²⁵ kg |
| Sun | 2.0×10³⁰ kg |
| Milky Way in stars | 2.4×10⁴¹ kg |

The first row is worth more than forty million Suns, that is, a third of a thousandth of the stellar mass of the Galaxy, so complete sampling is out of the question for any interesting length.

The fragment of meteorite, in this comparison, corresponds to $7.5\times10^{24}$ molecules of RNA, that is, to a library twenty-five billion times larger than that of the laboratory and still infinitesimal with respect to the space.

## Second estimate: the density of the functional ones {#densita}

The useful question is another: how many sequences, among all of them, have the function sought.

The experimental method consists in selecting from libraries of increasing size and counting how many functional molecules emerge.

| Size of the library | Aptamers found for ATP | Estimated frequency |
|---|---|---|
| 10¹¹ | 0 | less than 10⁻¹¹ |
| 10¹³ | 2 | 2×10⁻¹³ |
| 10¹⁴ | 17 | 1.7×10⁻¹³ |
| 10¹⁵ | 160 | 1.6×10⁻¹³ |

The last three rows agree on a frequency of about two in ten to the thirteenth, that is, one functional sequence every five thousand billion.

| Function sought | Frequency measured |
|---|---|
| aptamer for ATP | 2×10⁻¹³ |
| aptamer for a dye | 10⁻¹⁰ |
| RNA ligase | 10⁻¹³ |
| rudimentary RNA polymerase | less than 10⁻¹⁵ |

The frequency depends on how demanding the function is: binding a small molecule is easy, catalysing a reaction is difficult, copying a chain is extremely difficult.

## Third estimate: why selection works {#funziona}

With frequency $f$ and a library of $N$ molecules, the expected number of functional ones is $fN$.

$$f N = 2\times10^{-13} \times 3\times10^{14} = 60$$

Sixty functional molecules out of three hundred thousand billion: very few, and enough for the selection to find them, because the affinity column holds those and lets the others go.

The conceptual point is that the space of sequences contains numerous functional islands instead of a single peak: finding the best sequence is unnecessary, it is enough to find any one among many equivalent ones.

| Image of the space | Consequence for the selection |
|---|---|
| a single peak in a desert | selection impossible |
| many scattered islands | selection possible with large libraries |
| islands connected by ridges | gradual improvement possible |

The third row describes the real situation: once an island has been found, successive mutations allow one to climb towards the top, and this is the reason why selection cycles with errors work.

## Fourth estimate: prebiotic time {#tempo}

The same arithmetic applies to a pond.

| Quantity | Estimated value |
|---|---|
| volume of a pond | 10⁶ L |
| concentration of RNA | 10⁻⁶ mol/L |
| molecules of RNA present | 6×10²³ |
| frequency of a ligase | 10⁻¹³ |
| ligases expected in the pond | 6×10¹⁰ |

The last row shows that a pond with RNA at a micromolar concentration would contain tens of billions of ligases, that is, many more than will ever be needed.

The prebiotic bottleneck therefore lies elsewhere, in the synthesis of RNA at that concentration, and the module on limits returns to it.

## The balance of a pond {#bilancio}

The previous estimate shows that functional sequences would be numerous in a pond with RNA at a micromolar concentration, and it leaves open the question of whether that concentration can be reached.

| Quantity | Value assumed |
|---|---|
| volume of the pond | 10⁶ L, that is, 1,000 m³ |
| surface area, with a depth of one metre | 1,000 m² |
| target concentration of 100-mers | 10⁻⁶ mol/L |
| corresponding molecules | 6.0×10²³, that is, one mole |
| nucleotides needed | 100 mol |
| corresponding mass of RNA | 32 kg |

The last row is a surprisingly small number: thirty-two kilograms of RNA in a thousand cubic metres of water are enough to make the presence of tens of billions of ribozymes likely.

The problem is the time needed to accumulate them.

| Quantity | Value assumed |
|---|---|
| arrival of precursors from the atmosphere | 10⁻³ mol per square metre per year |
| total supply to the pond | 1 mol of nucleotides per year |
| time to accumulate 100 mol | 100 years |
| half-life of RNA at 0 °C | 4 years |
| corresponding mean life | 5.8 years |

The last two rows change the result, because RNA degrades while it accumulates.

In the steady state the quantity present is the yearly supply multiplied by the mean life, that is,

$$n = 1\ \text{mol/year} \times 5.8\ \text{years} = 5.8\ \text{mol}$$

The value is five point eight per cent of the target, so a pond fed by the atmosphere alone would remain seventeen times below the required concentration.

The way out is evaporation: reducing the volume seventeen times brings the concentration to the desired value, and for a shallow pond in a dry climate that factor is reached in one season.

Lena Vogt observes that the estimate reverses the usual ranking of the problems: the rarity of functional sequences, which seems the greatest obstacle, turns out to be secondary, while the degradation of RNA, which seems a chemical detail, fixes by itself the concentration that can be reached.

## Questions {#esercizi}

::: esercizio The complete library [base]
How many molecules would be needed to have one copy of every sequence of 40 nucleotides?
>>> soluzione
$4^{40} = 1.2\times10^{24}$ molecules, that is, about two moles, with a mass of about twenty-six kilograms: feasible in principle, on an industrial scale.
:::

::: esercizio The expected functional ones [medio]
With frequency 10⁻¹³ and a library of 10¹⁴ molecules, how many functional molecules are expected, and what changes with 10¹² molecules?
>>> soluzione
With 10¹⁴ one expects 10 of them, a number large enough for the selection to succeed. With 10¹² one expects 0.1, so nine experiments in ten would find nothing.
:::

::: esercizio Islands and ridges [avanzato]
Why does the structure of the space of sequences decide whether selection can improve a molecule that has been found?
>>> soluzione
Because improvement proceeds by single mutations, so it requires better sequences to exist one or two substitutions away from the one found. If the functional sequences were isolated, every mutant of an active molecule would be inactive, and selection with errors would destroy the activity instead of improving it: the only strategy would be to sample larger and larger libraries.
:::

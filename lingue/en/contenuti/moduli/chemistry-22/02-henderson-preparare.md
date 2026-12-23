---
id: m02
titolo: The Henderson–Hasselbalch equation
sottotitolo: The pH of a buffer, the useful range and how one is prepared
tipo: capitolo
livello: applica
minuti: 55
luogo: base
concetti: Henderson-Hasselbalch equation; pKa; buffering range; preparing a buffer; conjugate pair; dilution of a buffer; phosphate buffer
fonti: L. J. Henderson, Concerning the Relationship between the Strength of Acids and their Capacity to Preserve Neutrality, American Journal of Physiology 21 (1908) 173-179; K. A. Hasselbalch, Die Berechnung der Wasserstoffzahl des Blutes, Biochemische Zeitschrift 78 (1916) 112-144; R. H. Petrucci et al., General Chemistry, 11th edition, Pearson, 2017, section 17-2; D. A. Skoog, D. M. West, F. J. Holler, S. R. Crouch, Fundamentals of Analytical Chemistry, 9th edition, Cengage, 2014, chapter 9; Book of the galaxy, chapter “Buffer solutions”, sections “The Henderson–Hasselbalch equation” and “Preparing a buffer”
---

## From the constant to the pH {#dalla}

The dissociation constant of a weak acid is written

$$K_a = \frac{[\mathrm{H^+}][\mathrm{A^-}]}{[\mathrm{HA}]} .$$

Isolating the concentration of hydrogen ions:

$$[\mathrm{H^+}] = K_a\,\frac{[\mathrm{HA}]}{[\mathrm{A^-}]} ,$$

and taking the logarithm of both sides with the sign changed one obtains the equation that bears the names of Henderson and Hasselbalch:

$$\mathrm{pH} = \mathrm{p}K_a + \log\frac{[\mathrm{A^-}]}{[\mathrm{HA}]} .$$

The equation says three things, and it is best to fix them before using it.

The pH of a buffer is determined by the constant of the acid and by the ratio between conjugate base and acid, instead of by their absolute concentrations.

When the two species are present in equal quantities, the logarithm vanishes and the pH equals the pKa. It is the quickest way of knowing at what pH a pair works.

The ratio enters the equation through its logarithm, so a factor of ten in the ratio is needed to shift the pH by one unit.

::: figura libro-henderson
{"w":660,"h":290,"items":[{"t":"line","p":[80,250,620,250],"c":"ax","w":1.4},{"t":"arrow","p":[330,282,330,22],"c":"ax","w":1.6,"head":9},{"t":"text","p":[338,30],"s":"pH","c":"ax","size":13,"a":"start"},{"t":"text","p":[618,236],"s":"log([A⁻]/[HA])","c":"ax","size":12,"a":"end"},{"t":"line","p":[130,246,130,254],"c":"ax","w":1.2},{"t":"text","p":[130,270],"s":"−2","c":"muted","size":11},{"t":"line","p":[230,246,230,254],"c":"ax","w":1.2},{"t":"text","p":[230,270],"s":"−1","c":"muted","size":11},{"t":"line","p":[430,246,430,254],"c":"ax","w":1.2},{"t":"text","p":[430,270],"s":"1","c":"muted","size":11},{"t":"line","p":[530,246,530,254],"c":"ax","w":1.2},{"t":"text","p":[530,270],"s":"2","c":"muted","size":11},{"t":"line","p":[326,190,334,190],"c":"ax","w":1.2},{"t":"text","p":[320,194],"s":"3","c":"muted","size":11,"a":"end"},{"t":"line","p":[326,150,334,150],"c":"ax","w":1.2},{"t":"text","p":[320,154],"s":"4","c":"muted","size":11,"a":"end"},{"t":"line","p":[326,110,334,110],"c":"ax","w":1.2},{"t":"text","p":[320,114],"s":"5","c":"muted","size":11,"a":"end"},{"t":"line","p":[326,70,334,70],"c":"ax","w":1.2},{"t":"text","p":[320,74],"s":"6","c":"muted","size":11,"a":"end"},{"t":"line","p":[326,30,334,30],"c":"ax","w":1.2},{"t":"text","p":[320,34],"s":"7","c":"muted","size":11,"a":"end"},{"t":"poly","pts":[[230,80.2],[430,80.2],[430,160.2],[230,160.2]],"close":true,"c":"force3","w":1.4,"dash":true},{"t":"plot","o":[330,250],"sx":100,"sy":40,"pts":[[-2.4,0.8447275],[2.4,5.6447275]],"c":"force2","w":2.6},{"t":"circle","p":[330,120.2,5],"c":"force4"},{"t":"text","p":[342,146.2],"s":"pH = pKₐ = 4.74","c":"force4","size":12,"a":"start"},{"t":"text","p":[234,72.2],"s":"useful range of the buffer","c":"force3","size":11,"a":"start"}]}
---
pH of an acetic acid–acetate buffer as a function of the logarithm of the ratio between conjugate base and acid. The line has slope $1$ and passes through $\mathrm pK_\mathrm a=4.74$. The dashed box marks the interval in which the ratio lies between $0.1$ and $10$, the useful range of the buffer.
:::

## Why the ratio instead of the concentrations {#rapporto}

The most useful consequence of the equation is that diluting a buffer does not change its pH, because dilution divides both concentrations by the same factor and leaves the ratio unchanged.

The statement holds within limits. On diluting a great deal, the concentrations of the two species approach that of the hydrogen and hydroxide ions of water, and the approximation contained in the equation falls. In practice, a buffer remains reliable as long as its concentrations stay above the millimolar level.

An opposite practical consequence also holds. Since the pH depends on the ratio, an error in weighing one of the two components shifts the pH; an error in measuring the volume of the final solution leaves it where it is, because it dilutes both.

From it Pietro Sandri draws the rule of the laboratory of {{colonia}}: the components of a buffer are weighed on the analytical balance, and the volume is made up to the mark of the volumetric flask without particular care, because the error in the volume does not enter the pH.

## The buffering range {#intervallo}

A buffer works as long as both species are present in comparable quantities, and this limits the useful range of pH.

By convention one accepts a ratio between one to ten and ten to one, that is,

$$\mathrm{p}K_a - 1 \le \mathrm{pH} \le \mathrm{p}K_a + 1 .$$

Outside that range one of the two species is present in a quantity ten times smaller than the other, and the corresponding reservoir soon runs out.

The table gathers the pairs that {{colonia}} keeps in the warehouse, with their ranges.

| Pair | pKa | Useful range |
|---|---|---|
| formic acid and formate | 3.75 | 2.75 - 4.75 |
| acetic acid and acetate | 4.74 | 3.74 - 5.74 |
| dihydrogenphosphate and hydrogenphosphate | 7.20 | 6.20 - 8.20 |
| boric acid and borate | 9.24 | 8.24 - 10.24 |
| hydrogencarbonate and carbonate | 10.33 | 9.33 - 11.33 |

The choice of the pair is the first step in preparing a buffer, and consists in looking for a pKa close to the pH wanted. For the greenhouse circuit, which works at pH 6.0, the phosphate pair is the least unsuitable of those in the warehouse, although it works just outside its range.

## How it is prepared {#prepara}

The procedure has four steps, and the buffer register gives it at the head of the section on recipes.

**The pair is chosen** with the pKa closest to the pH wanted. The acceptable distance is one unit, and half a unit is better.

**The ratio is calculated** from the equation: $[\mathrm{A^-}]/[\mathrm{HA}] = 10^{\mathrm{pH} - \mathrm{p}K_a}$.

**The total concentration is chosen** on the basis of the quantity of acid or base that the buffer will have to absorb. The module on capacity gives the criterion.

**The two components are weighed** and made up to volume.

For the greenhouse circuit, at pH 6.0 with the phosphate pair, the ratio is $10^{6.0-7.2} = 10^{-1.2} = 0.063$. With a total concentration of 0.050 molar, the hydrogenphosphate is $0.050 \times 0.063/1.063 = 2.96\times10^{-3}$ molar and the dihydrogenphosphate $4.70\times10^{-2}$.

In practice, for ten litres of solution, one weighs 64.0 grams of potassium dihydrogenphosphate and 5.2 grams of dipotassium hydrogenphosphate.

## The check and the correction {#controllo}

A buffer prepared by weighing must always be checked with the pH meter, and the measured value usually departs by a few hundredths from the calculated one.

The reasons for the departure are three, and the module on the limits deals with them: tabulated pKa values hold at zero ionic strength, salts contain water of crystallisation in varying quantities, and the pH meter has its own calibration.

The correction is made by adding small quantities of one of the two components, or of strong acid or base, checking after every addition. The register prescribes not exceeding five per cent of the total concentration in corrections, because beyond that threshold it is best to redo the preparation.

For precision buffers the laboratory uses the reverse method: one prepares the solution of the acid component alone, at the total concentration wanted, and brings it to the pH wanted by adding strong base under the control of the pH meter. The method takes longer and gives the exact pH without calculations.

## What to do when the right pair is missing {#manca}

The case often arises in a colony, and the register lists four ways.

**Mixing two pairs.** Two pairs with different pKa values, used together, give a capacity spread over a wider range than that of each. The universal buffer that the laboratory uses for calibrations contains citrate, phosphate and borate together, and covers the range from 2 to 12 with an almost uniform capacity.

**Using a polyprotic acid.** An acid with several constants is equivalent to several pairs, and citric acid, with pKa values at 3.13, 4.76 and 6.40, by itself covers four units of pH.

**Synthesising the pair.** It is the way that takes longest, and Pietro Sandri’s laboratory uses it for the compounds that hydroponics requires and that the warehouse does not have.

**Accepting a smaller capacity and correcting more often.** It is the way that the module on the estimate describes: when the right pair is missing, one uses the one available with frequent checks.

The choice between the four depends on the time available and on how critical the application is. For a one-day experiment one corrects; for a circuit that has to work for years one synthesises.

## The universal buffer {#universale}

It is worth describing the universal buffer, because it shows what happens when capacities are added.

The recipe used by the laboratory contains, per litre, 0.04 moles of citric acid, 0.04 of potassium dihydrogenphosphate and 0.04 of boric acid, plus sodium hydroxide up to the pH wanted.

The constants in play are six: three of the citric acid, at 3.13, 4.76 and 6.40; one of the phosphate usable in the range, at 7.20; one of the boric acid, at 9.24; and the last of the phosphate, at 12.35.

The overall capacity is the sum of the contributions of the six pairs, each calculated with Van Slyke’s formula. The result is a capacity that stays between 0.012 and 0.038 moles per litre per unit of pH over the whole range from 3 to 10, that is, within a factor of three, against the factor of almost eight hundred that a single pair, centred halfway, shows over the same range.

| pH | Calculated capacity | Dominant pair |
|---|---|---|
| 3.0 | 0.024 | citrate, first |
| 4.0 | 0.022 | citrate, first and second |
| 5.0 | 0.027 | citrate, second |
| 6.0 | 0.029 | citrate, third |
| 7.0 | 0.038 | phosphate and citrate |
| 8.0 | 0.018 | phosphate and borate |
| 9.0 | 0.023 | borate |
| 10.0 | 0.012 | borate |

The universal buffer has a defect that limits its use: it contains many species, so it interferes with analyses and with biological systems more than a buffer with a single pair. The laboratory uses it for calibrations and for preliminary trials, and prefers the single pair for everything else.

## What must be written on the label {#etichetta}

The register prescribes seven entries for the label of every buffer prepared, and the prescription comes from an episode in which a buffer without a date was used after eight months.

The pair, with the names of the two salts or of the salt and the acid.

The total concentration of the pair, in moles per litre.

The pH, stating whether it is calculated or measured, and the temperature of measurement.

The date of preparation and the expiry date.

The name of the person who prepared it.

The ionic strength, when the buffer contains other salts.

The intended use, because a buffer prepared for a calibration and one prepared for a culture have different purity requirements.

## Questions {#esercizi}

::: esercizio The pH at a ratio of one [base]
What is the pH of a buffer in which acid and conjugate base have the same concentration?
>>> soluzione
It is the pKa of the acid, because the logarithm of the ratio vanishes.
:::

::: esercizio Dilution [medio]
Why does diluting a buffer ten times leave its pH almost unchanged?
>>> soluzione
Because the equation contains the ratio between the two species, and dilution divides both by the same factor. The invariance falls only when the concentrations become so low that they approach those of the ions of water.
:::

::: esercizio The choice of the pair [medio]
A buffer has to be prepared at pH 9.0. Which pair in the table is best, and with what ratio?
>>> soluzione
Boric acid and borate, with pKa 9.24. The ratio is $10^{9.0-9.24} = 10^{-0.24} = 0.575$, that is, a little more acidic than the equimolar mixture.
:::

::: esercizio The greenhouse buffer [avanzato]
Calculate the concentrations of the two species for a 0.050 molar phosphate buffer at pH 6.5.
>>> soluzione
The ratio is $10^{6.5-7.2} = 0.200$. So hydrogenphosphate $= 0.050 \times 0.200/1.200 = 8.32\times10^{-3}$ molar and dihydrogenphosphate $= 4.17\times10^{-2}$ molar.
:::

---
id: m05
titolo: The pipelines of the colony
sottotitolo: Six years of corrosion measurements, and what they say
tipo: dati
livello: applica
minuti: 45
luogo: sito:sonda
concetti: corrosion; cathodic protection; standard reduction potential; Nernst equation; oxidant; reductant
fonti: D. A. Jones, Principles and Prevention of Corrosion, 2nd edition, Prentice Hall, 1996, chapters 1 and 4; A. J. Bard, L. R. Faulkner, Electrochemical Methods, 2nd edition, Wiley, 2001, chapter 1; R. H. Petrucci et al., General Chemistry, 11th edition, Pearson, 2017, section 20-7; Book of the galaxy, chapter “Oxidation, reduction and electrochemistry”, section “Corrosion”
---

## What is measured {#cosa}

{{colonia}} has eleven kilometres of buried pipelines, which carry water, brine and process solutions between the mine, the electrolytic plant and the settlement. Ivan Horvat measures their corrosion with three methods.

Mass-loss probes are samples of the material of the pipe, buried beside it and weighed at intervals. They give the mean corrosion rate between two weighings.

Electrical resistance probes measure continuously the residual cross-section of a wire of the material, through its resistance, and give the instantaneous rate.

Measurements of potential with respect to a buried reference electrode say whether the pipe is cathodically protected and with what margin.

| Section | Material | Soil | Rate (µm/year) | Potential (V vs Cu/CuSO₄) | Protection |
|---|---|---|---|---|---|
| A, mine to plant | carbon steel | moist regolith | 118 | −0.58 | none |
| B, plant to settlement | carbon steel | dry regolith | 23 | −0.61 | none |
| C, brine | stainless steel | moist regolith | 8 | −0.21 | none |
| D, drinking water | galvanised steel | dry regolith | 11 | −0.94 | sacrificial |
| E, acid process | carbon steel | moist regolith | 14 | −0.89 | impressed |
| F, drain | polyethylene | moist regolith | 0 | n.a. | none |

The rate is expressed in micrometres of thickness lost per terrestrial year, and the potential with respect to the copper and copper sulfate reference electrode, which is the standard of the pipeline industry.

## First observation: moisture {#umidita}

The comparison between sections A and B isolates the effect of the soil, because the material is the same and the difference lies in the moisture.

The rate goes from 118 to 23 micrometres per year, that is, by a factor of five. Corrosion is an electrochemical process, and requires an electrolyte: dry soil conducts badly, so the corrosion currents are small.

The figure explains a design choice that the colony made after the first years: new pipelines pass above the level of the seasonal meltwater, even when this requires longer routes.

## Second observation: the two ways of protecting {#proteggere}

Sections D and E are protected with different methods, and the comparison illustrates them.

Section D is galvanised, that is, coated with zinc. Zinc has a more negative potential than iron, so it is oxidised in its place: it is a **sacrificial anode**, and the potential measured, minus 0.94 volts, is that of the zinc instead of the iron.

Section E is protected with an **impressed current**, that is, connected to the negative pole of a power supply whose positive pole goes to a buried inert anode. The current forces the potential of the pipe down, bringing it to minus 0.89 volts.

Both methods do the same thing: they lower the potential of the pipe to a value at which iron is not oxidised. The industry criterion is minus 0.85 volts with respect to the copper and copper sulfate electrode, and both protected sections meet it.

## Third observation: the residual corrosion {#residua}

The protected sections have corrosion rates of 11 and 14 micrometres per year, that is, different from zero.

The fact requires an explanation, because the criterion of minus 0.85 volts ought to bring corrosion to zero. The explanations are two, and Ivan distinguishes them with the resistance probes.

In section D, the rate measured is that of the zinc being consumed, instead of the iron. The mass-loss probe is of galvanised steel, and its fall in weight is the sacrifice of the anode, which is the intended behaviour. The zinc coating, 80 micrometres thick, therefore lasts seven years.

In section E, the rate is that of the iron at the points that the protection reaches badly. The impressed current is distributed unevenly, and the points screened by other structures stay above the criterion. The continuous measurement shows that the rate is concentrated in short periods, corresponding to the failures of the power supply.

## Fourth observation: stainless steel {#inossidabile}

Section C, in stainless steel, has the lowest rate among the metals and a much less negative potential, minus 0.21 volts.

The reason is passivation: the chromium of stainless steel forms a compact layer of oxide, a few nanometres thick, which isolates the metal from its surroundings. The potential measured is that of the passivated surface.

Passivation has a weak point that section C shows: the rate of 8 micrometres per year is an average, and the resistance probes show that the corrosion of stainless steel is localised instead of uniform. Where the film breaks, in the presence of chlorides, corrosion proceeds in depth, forming pits.

A uniform loss of 8 micrometres per year is irrelevant on a 4 millimetre wall; a pit that advances by 300 micrometres per year pierces it in thirteen years, and section C has had two of them.

## Fifth observation: what is missing {#manca}

Ivan closes the analysis with the list of the information that the table does not contain.

The distribution of the rates. All the numbers are averages, and for localised corrosion the average is the least useful quantity: what is needed is the maximum depth of the pits.

The composition of the soil. The resistivity, the chloride content and the pH of the soil determine its corrosiveness much more than moisture by itself, and the table gives only the latter.

Stray currents. The electrolytic plant works with currents of hundreds of amperes, and a tiny fraction leaking into the soil produces intense localised corrosion. No measurement rules it out.

Tove Lindqvist uses the last point in class to discuss the meaning of a negative finding: nobody has found stray currents because nobody has looked for them, and the absence of data is no datum.

## Questions {#esercizi}

::: esercizio The effect of moisture [base]
Why does a dry soil corrode five times less than a moist one, for the same material?
>>> soluzione
Because corrosion is an electrochemical process and requires an electrolyte to close the circuit between the anodic and cathodic areas. A dry soil has a high resistivity, so the corrosion currents are small.
:::

::: esercizio The two methods [medio]
What is the difference between a sacrificial anode and an impressed current, and what do they have in common?
>>> soluzione
The first uses a metal with a more negative potential that is oxidised in place of the structure; the second uses a power supply that forces the potential. Both lower the potential of the structure below the value at which the metal is oxidised.
:::

::: esercizio The residual speed [avanzato]
In section D the rate measured is 11 micrometres per year in spite of the protection. What is corroding, and how long will the coating last?
>>> soluzione
It is the zinc of the coating that is corroding, and it is the sacrificial anode: this is the intended behaviour. With a thickness of 80 micrometres and a rate of 11, the coating lasts about seven years.
:::

::: esercizio The useless average [avanzato]
Why is the mean corrosion rate the least useful quantity for stainless steel?
>>> soluzione
Because its corrosion is localised: the passive film holds almost everywhere and gives way at isolated points, where the penetration is much faster than the average. The useful quantity is the maximum depth of the pits.
:::

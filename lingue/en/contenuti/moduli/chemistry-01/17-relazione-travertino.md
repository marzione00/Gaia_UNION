---
id: m17
titolo: Field report on the travertine
sottotitolo: Bulk density, grain density and porosity of a rock full of holes, with the brief for the report and the marking grid
tipo: relazione
livello: approfondisci
minuti: 90
luogo: raro:travertino
concetti: measuring the density of solids and liquids; Archimedes' principle; uncertainty and significant figures; propagation of uncertainty in a ratio; density of mixtures
fonti: UNI EN 1936:2007, Test methods for natural stone. Determination of real density and apparent density, and of total and open porosity; ASTM C97/C97M-18, Standard Test Methods for Absorption and Bulk Specific Gravity of Dimension Stone; Book of the galaxy, chapter “Matter, properties and density”, paragraph “Archimedes’ method”
c-md: 512.4
c-ms: 531.0
c-mi: 318.9
c-vb: (ms-mi)/0.9972
c-rb: md/vb
c-po: (ms-md)/(ms-mi)*100
c-rg: md/(md-mi)*0.9972
c-pt: (1-rb/2.71)*100
c-pc: pt-po
---
## The context {#contesto}

Not far from the hot spring, a travertine deposit forms a series of pale terraces. Travertine is a limestone that precipitates from carbonate-rich waters, and grows in porous layers full of cavities, of channels and of imprints of algae and bubbles. The colony would like to use it as building stone for the walls of a new warehouse, but a porous material absorbs water, and the water that freezes on the coldest nights of the high ground can split it. Before choosing, three numbers are needed: how dense the block is as a whole, how dense the mineral grains that form it are and how much of its volume is occupied by pores open to the outside.

This module is a scientific writing assignment. It describes the measurement, supplies the data collected by a group from the school of {{colonia}} and asks for a complete report, marked with the grid given at the end.

## The method of the three weighings {#metodo}

The method, codified in the European and American standards on natural stone, requires just a balance, a container of water and a support for hydrostatic weighing. Three weighings are made on every sample.

1. Dry mass $m_s$: the sample is dried in an oven at 70 degrees to constant mass, then weighed.
2. Saturated mass $m_{sat}$: the sample is immersed in water until the open pores fill, usually for two days, then taken out, surface-dried with a damp cloth and weighed at once.
3. Immersed mass $m_i$: the saturated sample is weighed hanging beneath the balance, completely immersed.

From the three weighings three volumes are obtained. The external volume of the sample, pores included, is that of the water displaced by the saturated sample: $V_{ap} = (m_{sat} - m_i)/\rho_w$. The volume of the open pores is that of the water absorbed: $V_p = (m_{sat} - m_s)/\rho_w$. The volume of the grains, including any closed pores the water cannot reach, is the difference: $V_g = (m_s - m_i)/\rho_w$.

From them follow the three quantities sought:

$$\rho_{ap} = \frac{m_s}{V_{ap}}, \qquad \rho_g = \frac{m_s}{V_g}, \qquad \phi_o = \frac{V_p}{V_{ap}} = \frac{m_{sat} - m_s}{m_{sat} - m_i} .$$

The first is the bulk density, that of the block as it presents itself. The second is the grain density, which the standards call real density when it is measured on fine powder. The third is the open porosity, the fraction of the external volume occupied by pores that water can reach.

## The data {#dati}

The group collected the sample on a terrace halfway up, squared it into a small block about six centimetres on a side and measured it at {{Tc|0}} degrees, with distilled water of density 0.9972 grams per cubic centimetre and a balance with a resolution of a tenth of a gram.

| Weighing | Mass (g) |
|---|---:|
| Dry | {{md|1}} |
| Saturated | {{ms|1}} |
| Immersed | {{mi|1}} |

With these data the external volume comes out at about {{vb|1}} cubic centimetres, the bulk density at {{rb|3}} grams per cubic centimetre, the open porosity at about {{po|1}}% and the grain density at {{rg|3}} grams per cubic centimetre.

A further comparison is useful. The mineral that forms travertine, calcite, has a density of 2.71 grams per cubic centimetre. If all the pores were open, the grain density measured would coincide with that of calcite. It is instead lower: some of the pores are closed, isolated inside the grains, and the water does not reach them. The total porosity, calculated from the comparison between the bulk density and that of calcite, is about {{pt|1}}%, and the closed porosity about {{pc|1}}%.

## The brief {#consegna}

Write a report at most four pages long, containing:

- a title and an aim, formulated as a question that the measurement answers;
- the description of the method, with the formulas and the meaning of every symbol;
- the raw data in a table, with the units and the resolutions of the instruments;
- the processing, with the steps that lead from the three weighings to the three quantities;
- an estimate of the uncertainty of the open porosity, considering that the three weighings have an uncertainty of a tenth of a gram and that the surface drying of the saturated sample can leave or remove up to half a gram of water;
- a discussion that compares the grain density with that of calcite and explains the difference;
- a conclusion that answers the colony’s question: is the travertine of this terrace suitable for the walls of the warehouse, given that the standards regard as little affected by frost stones with an open porosity below a few per cent?

## The marking grid {#griglia}

| Criterion | What is looked at | Marks |
|---|---|---:|
| Aim and structure | Clear question, sections in the order indicated, text understandable to someone who did not witness the measurement | 3 |
| Method | Correct formulas, symbols defined, explanation of the role of each weighing | 4 |
| Data and processing | Table with units, calculations that can be checked, significant figures consistent with the uncertainties | 4 |
| Uncertainties | Distinction between the uncertainty of the weighings and the systematic error of the drying, with the effect of each on the porosity | 4 |
| Discussion | Interpretation of the difference between grain density and the density of calcite | 3 |
| Conclusion | Reasoned answer to the colony’s question, with the limits of a measurement on a single sample | 2 |

The total is twenty marks. A report that gives the results without saying from which formulas and with which data they were obtained loses the marks for method and processing, even if the numbers are right.

## Check questions {#controllo}

::: esercizio Drying [avanzato]
If in drying the saturated sample half a gram of extra water stays on the surface, how do the bulk density and the open porosity change?
>>> soluzione
The saturated mass grows by 0.5 grams. The calculated external volume grows by about 0.5 cubic centimetres, and the bulk density decreases by about 0.2%. The volume of the pores grows by the same amount, and the open porosity rises from about {{po|1}}% to about 9.0%: the relative error on the porosity is much larger than that on the density.
:::

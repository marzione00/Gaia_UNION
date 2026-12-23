---
id: m02
titolo: The isochron and the time scale
sottotitolo: How the initial daughter is measured and how the history of a planet is ordered
tipo: capitolo
livello: applica
minuti: 55
luogo: base
concetti: isochron; isotope ratio; parent nuclide; daughter nuclide; closed system; radiometric dating; geological time scale; zircon
fonti: G. Faure, T. M. Mensing, Isotopes: Principles and Applications, 3rd ed., chapters 4-5; J. R. Morris et al., Biology: How Life Works, 2nd ed., §22.6; Book of the galaxy, chapter “The first traces of life and geological time”, section “The isochron method”
c-gr: g/9.81
c-dayh: dayH
---

The base of the geological surveys occupies a container on the northern escarpment, and the notebook of the ages records the isochrons there before the samples return to {{colonia}}.

## The problem of the initial daughter {#problema}

| Situation | Age derivable from a single mineral |
|---|---|
| initial daughter absent | yes, from the direct formula |
| initial daughter known | yes, by subtracting it |
| initial daughter unknown | no |

The third row describes the usual condition in ancient rocks, because the mineral incorporated at crystallisation a quantity of daughter coming from the magma, and no present measurement tells it apart from the one produced by the decay.

| System | Initial daughter |
|---|---|
| uranium-lead in zircons | almost absent, the lattice rejects lead |
| potassium-argon in lavas | absent, the gas escapes on solidification |
| rubidium-strontium in rocks | present and unknown |

The third row is the case that requires the isochron, and the method resolves it by measuring several minerals of the same rock instead of one alone.

## The method {#metodo}

In different minerals of the same rock one measures the ratio between parent and a stable isotope of the daughter, and the ratio between radiogenic daughter and the same stable isotope. This gives

$$\left(\frac{^{87}\mathrm{Sr}}{^{86}\mathrm{Sr}}\right)_{\text{today}}=\left(\frac{^{87}\mathrm{Sr}}{^{86}\mathrm{Sr}}\right)_{0}+\frac{^{87}\mathrm{Rb}}{^{86}\mathrm{Sr}}\left(\mathrm e^{\lambda t}-1\right)$$

that is, the equation of a straight line, with slope $m=\mathrm e^{\lambda t}-1$ and intercept equal to the initial ratio.

| Element of the graph | Meaning |
|---|---|
| abscissa | ratio between parent and stable isotope of the daughter |
| ordinate | ratio between daughter and stable isotope of the daughter |
| slope | grows with the age |
| intercept | initial ratio, the same for all the minerals |

The fourth row is the result that makes the method self-sufficient: the initial ratio is read from the graph instead of being assumed.

The age is derived from

$$t=\frac{t_{1/2}}{\ln 2}\,\ln(1+m)$$

## An isochron of the northern escarpment {#esempio}

| Mineral | Ratio of rubidium to strontium-86 | Ratio of strontium-87 to strontium-86 |
|---|---|---|
| plagioclase | 0.12 | 0.70505 |
| whole rock | 0.85 | 0.71264 |
| fine biotite | 1.60 | 0.72043 |
| coarse biotite | 2.40 | 0.72875 |

The four points lie on a straight line, and this alignment is the first check of the method: minerals that closed the system at different moments would arrange themselves off the line.

| Step | Operation | Result |
|---|---|---|
| slope | $(0.72875-0.70505)/(2.40-0.12)$ | 0.010395 |
| age | $(49.6/\ln 2)\ln(1.010395)$ | 0.740 billion years |
| intercept | extrapolation to zero abscissa | 0.70380 |

The third row supplies the initial ratio of the strontium in the magma of origin, a figure that is of interest in itself, because it depends on the provenance of the magma.

| Check | Outcome |
|---|---|
| alignment of the four points | within the uncertainty of measurement |
| consistency with the potassium-argon dating | 740 against 740 ± 12 million years |
| intercept plausible for a mantle magma | yes |

The second row is the check that the notebook of the ages requires before accepting an age: two independent systems that agree rule out the violations of the closed system, because they would act differently on the two clocks.

::: figura libro-isocrona
{"w":740,"h":305,"items":[{"t":"axes","o":[90,270],"x":[640,"rubidium-87 / strontium-86"],"y":[250,"strontium-87 / strontium-86"],"sx":150,"sy":1100,"xt":[[0,"0"],[1,"1"],[2,"2"],[3,"3"]],"yt":[[0.02,"0.70"],[0.07,"0.75"],[0.12,"0.80"],[0.17,"0.85"]]},{"t":"plot","o":[90,270],"sx":150,"sy":1100,"pts":[[0,0.0205],[3.3,0.18583]],"c":"force2","w":2.4},{"t":"plot","o":[90,270],"sx":150,"sy":1100,"pts":[[0,0.0205],[3.3,0.0205]],"c":"muted","w":1.4,"dash":true},{"t":"circle","p":[105,247.5,4],"c":"muted"},{"t":"circle","p":[105,241.9,5],"c":"force2"},{"t":"circle","p":[240,247.5,4],"c":"muted"},{"t":"arrow","p":[240,241.5,240,200.3],"c":"force3","w":1.4,"head":6},{"t":"circle","p":[240,192.3,5],"c":"force2"},{"t":"circle","p":[540,247.5,4],"c":"muted"},{"t":"arrow","p":[540,241.5,540,90.1],"c":"force3","w":1.4,"head":6},{"t":"circle","p":[540,82.1,5],"c":"force2"},{"t":"text","p":[390,239.5],"s":"at the beginning","c":"muted","size":11},{"t":"text","p":[579,55.6],"s":"today","c":"force2","size":11,"a":"end"},{"t":"text","p":[378,123.2],"s":"slope = e^(λt) − 1","c":"force2","size":11,"a":"end"},{"t":"text","p":[100,264.5],"s":"intercept: initial composition","c":"force4","size":11,"a":"start"},{"t":"circle","p":[90,247.5,5],"c":"force4"}]}
---
Rubidium-strontium isochron of three minerals of the same rock. At the moment of crystallisation the three points were on a horizontal line; with time each rises in proportion to its rubidium, and the line rotates about the intercept. The slope measures the age.
:::

## The time scale {#scala}

| Element of the scale | Definition |
|---|---|
| eon, era, period | successive divisions of geological history |
| boundary between divisions | event recognisable in the rocks |
| absolute age of the boundary | measured radiometrically |
| correlation between localities | by fossils, by marker beds, by datings |

The second row carries the distinction between the relative scale, built from the order of the beds, and the absolute scale, built from the datings: the first is a century older and stays the structure onto which the dates are grafted.

To make the durations manageable, the programme sets the history of {{pianeta}} on one local year, which lasts {{year|1}} terrestrial days, that is, 33.7 local days of {{dayh|1}} hours.

| Unit of the analogy | Real time |
|---|---|
| one local year | 4.55 billion years |
| one local day | 135 million years |
| one local hour | 7.3 million years |

The third row gives the resolution of the analogy: everything that has happened in the last seven million years sits in one hour of the last day.

| Event dated by the programme | Position in the local year |
|---|---|
| formation of the planetary system | the first instant |
| zircon of the high outcrop, 3.42 billion | day 8.4 |
| flow of the northern escarpment, 740 million | day 28.2 |
| flow of the eastern plain, 14 million | day 33.6 |
| carbonate crust of the bank, 9,400 years | the last minute |

The last row shows the effect that the analogy produces in the classroom: the crust on which the colony walks formed in the last minute of the year, and its dating with carbon-14 is accurate to one per cent.

## What the isochron checks by itself {#verifica}

The method supplies three pieces of information instead of one, and the notebook reports all three.

| Information | Where it is read from |
|---|---|
| age | from the slope |
| initial ratio of the daughter | from the intercept |
| respect of the closed system | from the alignment of the points |

The third row is the reason why the programme prefers the isochron even when the initial daughter could be estimated: the method contains the check of its own main assumption.

| Configuration of the points | Interpretation |
|---|---|
| narrow line, many minerals | reliable age |
| line with two points only | age calculable, check absent |
| points scattered with no line | open system, age not derivable |
| two distinct lines | two episodes of closure |

The last row occurred once on the samples of the mine, where primary minerals and alteration minerals produced two alignments, and the programme deposited two ages instead of averaging them.

| Number of minerals measured | Isochrons deposited by the programme |
|---|---|
| 2 | 4 |
| 3 to 4 | 17 |
| 5 to 8 | 11 |
| over 8 | 2 |

The first row gathers the isochrons that the notebook marks as provisional, because two points always define a line and therefore leave the check with no material to work on. The programme deposits them all the same, with the marking, because a provisional age guides the sampling of the following season, and two of the four two-point isochrons were completed the year after with additional minerals from the same outcrop. In one case the line held, in the other the third point fell off it and the age was withdrawn.

## The interval between two events {#intervallo}

| Quantity | Value for the northern escarpment |
|---|---|
| age of the flow | 740 ± 12 million years |
| age of the zircon included in the flow | 3.42 ± 0.02 billion years |
| difference | 2.68 billion years |

The third row measures the time elapsed between the crystallisation of the zircon and the eruption that carried it to the surface: the zircon comes from an ancient rock that the magma crossed and partly melted.

| Uncertainty on the difference | Calculation |
|---|---|
| contribution of the zircon | ± 20 million years |
| contribution of the flow | ± 12 million years |
| sum in quadrature | ± 23 million years |

The last row shows how the uncertainties combine: the root of the sum of the squares is lower than the simple sum, because the errors of the two measurements are independent.

Mbeki notes in the notebook that the inherited minerals are the main complication of geochronology on this planet, where the active volcanism continually puts ancient material back into circulation, and that their presence is at once a problem and the only route to the most ancient rocks, which no longer crop out at the surface.

## The relative scale on the spot {#relativa}

Before any dating the programme reconstructs the order of the events with the classical criteria of field survey.

| Criterion | Statement |
|---|---|
| superposition | in an undisturbed succession the lower bed is the more ancient |
| cross-cutting | what cuts is younger than what is cut |
| inclusion | an included fragment is more ancient than the rock that contains it |
| lateral continuity | a bed originally extended beyond its present limits |

The third row is the criterion that allowed the inherited zircons to be recognised even before they were dated, because a crystal included in a flow necessarily belongs to an earlier rock.

| Succession of the northern escarpment | Relative order |
|---|---|
| basement with zircons | the most ancient |
| main flow | cuts the basement |
| dyke that crosses the flow | younger than the flow |
| carbonate crusts | deposited on everything |

The order derived from the four criteria turned out consistent with the radiometric datings in all eighteen profiles surveyed, and the notebook reports the coincidence as a reciprocal check of the two methods.

| Advantage of the relative scale | Content |
|---|---|
| it is derived on the spot | no laboratory analysis |
| it covers rocks that cannot be dated too | mudstones, crusts, loose deposits |
| it constrains the datings | an age out of order signals a mistake |

The third row describes the use that the programme makes of it in practice: two ages inverted with respect to the stratigraphic order indicate a problem in one of the two measurements, and the notebook prescribes repeating both before accepting them. In the eighteen profiles surveyed the case occurred three times, and in all three the repetition identified a contamination in the preparation of the younger sample.

## Questions {#esercizi}

::: esercizio What the intercept gives [base]
What does the intercept of an isochron represent?
>>> soluzione
The initial isotopic ratio of the daughter, the same in all the minerals of the rock at the moment of the closure of the system.
:::

::: esercizio Calculating an age [medio]
An isochron on rubidium and strontium has a slope of 0.0208. Calculate the age.
>>> soluzione
$t=(49.6/\ln 2)\ln(1.0208)=71.55\cdot 0.020587=1.47$ billion years.
:::

::: esercizio Points off the line [avanzato]
What does a point that departs clearly from the line indicate?
>>> soluzione
That that mineral has violated the condition of a closed system: it has lost or gained parent or daughter after the crystallisation, for example during a later heating. The isochron makes the violation visible, which in a dating on a single mineral would stay invisible and would produce a wrong age with no sign at all.
:::

---
id: m01
titolo: Exponential growth and doubling time
sottotitolo: Binary fission, specific rate and semilogarithmic reading
tipo: capitolo
livello: base
minuti: 60
luogo: colonia
concetti: binary fission; doubling time; specific growth rate; exponential growth; semi-logarithmic scale
fonti: J. R. Morris et al., Biology: How Life Works, 2nd ed., §46.1; register of the cultures of {{colonia}}; Book of the galaxy, chapter “Growth of microbial populations”, section “Exponential growth”
c-gr: g/9.81
c-dayh: dayH
---

{{colonia}} counts cells every day, because the treatment of the waste water depends on populations kept in active growth, and the register of the cultures opens with the quantities that this module defines.

## The division and the doubling {#divisione}

| Element | Content |
|---|---|
| mode of reproduction | binary fission |
| result of one division | two daughter cells |
| time of generation | interval between two successive divisions |
| consequence over many generations | population proportional to a power of two |

The fourth row contains the fact that makes microbial growth different from every other kind: every cell produced becomes a producer in its turn, so the increase is proportional to the population already present.

| Generations | Cells starting from one |
|---|---|
| 0 | 1 |
| 5 | 32 |
| 10 | 1,024 |
| 20 | 1 048,576 |
| 30 | 1 073,741,824 |

The last row passes the billion after thirty divisions, and with a time of generation of two hours this corresponds to sixty hours, that is, to less than a day and a half locally of {{dayh|2}} hours each.

## The two forms of the law {#forme}

| Form | Expression | When it is used |
|---|---|---|
| per generations | $N=N_0 2^{t/g}$ | synchronous divisions |
| continuous | $N=N_0 e^{rt}$ | real population |
| relation between the two | $r=\ln 2/g$ | always |

The third row allows the passage from one quantity to the other, and the register of the cultures reports both of them because the doubling time is communicated more easily and the specific rate enters the equations.

| Doubling time | Specific rate |
|---|---|
| 20 minutes | 2.10 per hour |
| 1 hour | 0.693 |
| 2 hours | 0.347 |
| 24 hours | 0.0289 |

The four rows cover the interval of the laboratory cultures, and the programme works as a rule around the third, with a doubling time of two hours in the reactors of the treatment.

## The semilogarithmic reading {#semilog}

| Quantity on the abscissa | Quantity on the ordinate | Shape of the curve |
|---|---|---|
| time | number of cells | exponential, illegible over several decades |
| time | logarithm of the number of cells | straight line, with a slope proportional to the rate |

The second row describes the representation that the programme always uses, because a population that passes from ten thousand to a billion covers five decades and on a linear scale shows the last one alone.

| Quantity obtained from the graph | How it is obtained |
|---|---|
| specific rate | slope of the straight line multiplied by the natural logarithm of ten |
| doubling time | time in which the ordinate increases by 0.301 |
| start of the exponential phase | point at which the curve becomes rectilinear |
| end of the exponential phase | point at which the curve bends |

The second row offers the most rapid method for estimating the doubling time by eye, because the decimal logarithm of two is worth 0.301 and it suffices to measure the interval corresponding to that jump.

::: figura libro-esponenziale
{"w":830,"h":275,"items":[{"t":"axes","o":[60,240],"x":[330,"time, min"],"y":[220,"cells"],"sx":1.1,"sy":0.19047619047619047,"xt":[[0,"0"],[50,"50"],[100,"100"],[150,"150"],[200,"200"]],"yt":[[0,"0"],[250,"250"],[500,"500"],[750,"750"],[1000,"1000"]]},{"t":"plot","o":[60,240],"sx":1.1,"sy":0.19047619047619047,"pts":[[0,1],[2,1.0717735],[4,1.1486984],[6,1.2311444],[8,1.3195079],[10,1.4142136],[12,1.5157166],[14,1.6245048],[16,1.7411011],[18,1.866066],[20,2],[22,2.1435469],[24,2.2973967],[26,2.4622888],[28,2.6390158],[30,2.8284271],[32,3.0314331],[34,3.2490096],[36,3.4822023],[38,3.732132],[40,4],[42,4.2870939],[44,4.5947934],[46,4.9245777],[48,5.2780316],[50,5.6568542],[52,6.0628663],[54,6.4980192],[56,6.9644045],[58,7.4642639],[60,8],[62,8.5741877],[64,9.1895868],[66,9.8491553],[68,10.5560633],[70,11.3137085],[72,12.1257325],[74,12.9960383],[76,13.928809],[78,14.9285279],[80,16],[82,17.1483754],[84,18.3791737],[86,19.6983106],[88,21.1121266],[90,22.627417],[92,24.2514651],[94,25.9920767],[96,27.857618],[98,29.8570557],[100,32],[102,34.2967508],[104,36.7583474],[106,39.3966212],[108,42.2242531],[110,45.254834],[112,48.5029301],[114,51.9841534],[116,55.7152361],[118,59.7141115],[120,64],[122,68.5935016],[124,73.5166947],[126,78.7932425],[128,84.4485063],[130,90.509668],[132,97.0058603],[134,103.9683067],[136,111.4304721],[138,119.4282229],[140,128],[142,137.1870032],[144,147.0333894],[146,157.5864849],[148,168.8970126],[150,181.019336],[152,194.0117205],[154,207.9366135],[156,222.8609442],[158,238.8564458],[160,256],[162,274.3740064],[164,294.0667789],[166,315.1729698],[168,337.7940252],[170,362.038672],[172,388.023441],[174,415.8732269],[176,445.7218884],[178,477.7128917],[180,512],[182,548.7480128],[184,588.1335578],[186,630.3459396],[188,675.5880503],[190,724.0773439],[192,776.0468821],[194,831.7464539],[196,891.4437768],[198,955.4257833],[200,1024]],"c":"force2","w":2.6},{"t":"text","p":[170,125.7],"s":"linear scale","c":"muted","size":11},{"t":"axes","o":[480,240],"x":[330,"time, min"],"y":[220,"cells, logarithmic scale"],"sx":1.1,"sy":64.51612903225806,"xt":[[0,"0"],[50,"50"],[100,"100"],[150,"150"],[200,"200"]],"yt":[[0,"1"],[1,"10"],[2,"100"],[3,"1000"]]},{"t":"plot","o":[480,240],"sx":1.1,"sy":64.51612903225806,"pts":[[0,0],[2,0.030103],[4,0.060206],[6,0.090309],[8,0.120412],[10,0.150515],[12,0.180618],[14,0.210721],[16,0.240824],[18,0.270927],[20,0.30103],[22,0.331133],[24,0.361236],[26,0.391339],[28,0.421442],[30,0.451545],[32,0.481648],[34,0.511751],[36,0.541854],[38,0.571957],[40,0.60206],[42,0.632163],[44,0.662266],[46,0.692369],[48,0.722472],[50,0.752575],[52,0.782678],[54,0.812781],[56,0.842884],[58,0.872987],[60,0.90309],[62,0.933193],[64,0.963296],[66,0.993399],[68,1.023502],[70,1.053605],[72,1.083708],[74,1.113811],[76,1.143914],[78,1.174017],[80,1.20412],[82,1.234223],[84,1.264326],[86,1.294429],[88,1.324532],[90,1.354635],[92,1.384738],[94,1.414841],[96,1.444944],[98,1.475047],[100,1.50515],[102,1.535253],[104,1.565356],[106,1.595459],[108,1.625562],[110,1.655665],[112,1.685768],[114,1.715871],[116,1.745974],[118,1.776077],[120,1.80618],[122,1.836283],[124,1.866386],[126,1.896489],[128,1.926592],[130,1.956695],[132,1.986798],[134,2.016901],[136,2.047004],[138,2.077107],[140,2.10721],[142,2.137313],[144,2.167416],[146,2.197519],[148,2.227622],[150,2.257725],[152,2.287828],[154,2.317931],[156,2.348034],[158,2.378137],[160,2.40824],[162,2.438343],[164,2.468446],[166,2.498549],[168,2.528652],[170,2.558755],[172,2.588858],[174,2.618961],[176,2.649064],[178,2.679167],[180,2.70927],[182,2.739373],[184,2.769476],[186,2.799579],[188,2.829682],[190,2.859785],[192,2.889888],[194,2.919991],[196,2.950094],[198,2.980197],[200,3.0103]],"c":"force2","w":2.6},{"t":"text","p":[612,72.3],"s":"logarithmic scale","c":"muted","size":11},{"t":"text","p":[644,118.1],"s":"slope 0.301/g","c":"force2","size":11,"a":"start"}]}
---
A population that doubles every $20$ minutes, starting from one cell, on a linear scale (left) and on a logarithmic scale (right). On the logarithmic scale exponential growth is a straight line, with slope equal to $0.301$ divided by the doubling time.
:::

## A calculation on the reactor {#conto}

| Quantity | Value |
|---|---|
| initial population after the inoculum | 1.0×10⁴ cells per millilitre |
| specific rate measured | 0.35 per hour |
| duration of the exponential phase | 20 hours |
| final population calculated | 1.10×10⁷ per millilitre |

The last row follows from the continuous law with the values of the three preceding rows, and the value measured in the reactor is worth 9.4×10⁶, lower by fourteen per cent.

| Explanation of the discrepancy | Contribution |
|---|---|
| initial phase of latency | about 40 minutes |
| cells inoculated that are not viable | 5 per cent |
| uncertainty of the count on a plate | 15 per cent |

The first row explains most of the difference, because forty minutes of latency correspond to a third of a generation and reduce the final population by a factor of 1.26.

## Why the rate counts more than the biomass {#tasso}

| Objective of the treatment | Relevant quantity |
|---|---|
| to degrade the waste water arriving | speed of consumption of the substrate |
| speed of consumption | proportional to the active biomass and to the rate |
| biomass accumulated in the stationary phase | high, with a rate close to zero |
| operational choice | to keep the culture in the exponential phase |

The third row describes the condition that the programme avoids, because a tank full of idle cells treats less waste water than a tank that is less populated yet in active growth.

| Condition of the reactor | Biomass | Rate | Waste water treated per local day |
|---|---|---|---|
| controlled exponential phase | 4.1×10⁶ per millilitre | 0.35 per hour | 1,420 litres |
| stationary phase | 2.8×10⁸ | 0.0011 | 310 litres |

The last row shows a biomass seventy times greater and a capacity of treatment four and a half times lower, and Ismael Ouedraogo cites this comparison every time somebody proposes to let the tanks fill up.

## What fixes the time of generation {#fissa}

| Factor | Effect on the time of generation |
|---|---|
| temperature | minimum around the optimum, growing at the two extremes |
| concentration of the limiting nutrient | decreasing up to saturation |
| composition of the medium | shorter with nutrients already prepared |
| species | interval from twenty minutes to several days |
| previous history of the cells | it affects the latency instead of the rate |

The last row contains a distinction that the register of the cultures recalls often, because a culture that comes from a prolonged fast starts later with no slower growth once it has started.

| Medium of the reactor | Time of generation |
|---|---|
| waste water as it is | 3.4 hours |
| waste water with an addition of nitrogen | 2.1 |
| waste water with nitrogen and phosphorus | 1.9 |
| rich laboratory medium | 1.2 |

The four rows cover a factor of three, and the programme works as a rule with the second, because the addition of phosphorus costs more than the gain that it produces.

## The limit of the exponential model {#limite}

| Hypothesis of the model | Verified in the reactor |
|---|---|
| rate constant over time | only during the exponential phase |
| unlimited nutrient | only as long as it stays in excess |
| no accumulation of unfavourable products | only at the beginning |
| all the cells capable of dividing | approximately |

The first three rows have an expiry in common: they hold for a limited interval, and the whole module describes that interval.

| Duration of the validity | Reactor of the treatment | Laboratory culture |
|---|---|---|
| phase of latency | from 30 to 60 minutes | from 20 to 40 minutes |
| exponential phase | from 18 to 24 hours | from 6 to 10 hours |
| start of the departure | around 10⁷ cells per millilitre | around 10⁸ |

The last row differs by a factor of ten between the two columns, because the waste water contains less nutrient than the laboratory medium and the growth halts earlier.

## The count as part of the measurement {#conteggio}

| Method | What it counts | Time required |
|---|---|---|
| count on a plate | cells capable of forming colonies | from 1 to 2 days |
| count under the microscope | all the cells | 30 minutes |
| turbidity | overall biomass | 2 minutes |
| flow cytometry | cells one at a time | 10 minutes |

The third row describes the method that the programme uses in order to follow a curve in real time, and the others serve to calibrate it, because the turbidity measures biomass instead of number.

| Quantity in the reactor | Count on a plate | Turbidity converted |
|---|---|---|
| start of the exponential phase | 1.0×10⁴ | 1.2×10⁴ |
| middle | 3.1×10⁵ | 3.4×10⁵ |
| end | 9.4×10⁶ | 1.4×10⁷ |

The last row shows a discrepancy of forty-nine per cent, higher than that of the preceding rows, and Thorsen attributes it to the cells that have stopped dividing while keeping volume and therefore turbidity.

## The container as a local condition {#contenitore}

| Environment | Volume | Nutrient available |
|---|---|---|
| reactor of the treatment | 1,400 litres | waste water arriving, continuous |
| discontinuous laboratory culture | 0.25 litres | fixed at the beginning |
| tank of the pressurised greenhouses | 220 litres | replenished at every cycle |
| flooded gallery of the mine | about 9,000 cubic metres | minerals and residual organic matter |

The last row is the only environment of {{pianeta}} that the programme did not design, and its carrying capacity stays unknown because the nutrient comes from the alteration of the rocks instead of from a measurable addition.

| Consequence of the absence of an atmosphere | Content |
|---|---|
| no population in the open | the surface is devoid of liquid water |
| every culture in a closed volume | carrying capacity calculable |
| contamination limited to the containers | except in the galleries |

The last row contains the exception that motivates the surveillance, because the galleries have liquid water and a moderate temperature and constitute the only environment in which an introduced population could grow outside the containers.

## The calculation that no culture carries out {#conto-limite}

| Hypothesis | Value |
|---|---|
| time of generation | 20 minutes |
| duration | one terrestrial day |
| generations | 72 |
| cells starting from one | 4.7×10²¹ |
| mass, at one picogram per cell | about 4,700 tonnes |

The last row shows the outcome of an exponential growth kept up for a single day, and the register of the cultures reports it because no culture behaves like that, while the law that predicts it is correct.

| Factor that halts the growth | Moment of the intervention |
|---|---|
| exhaustion of the limiting nutrient | the most frequent in the reactors |
| accumulation of products of the metabolism | in the fermentations |
| exhaustion of the acceptor of electrons | in the poorly aerated tanks |
| space available | only in the cultures on a solid surface |

The first row is the ordinary case of the treatment, and the module on logistic growth describes its quantitative consequence.

## Two quantities to be kept apart {#confondere}

| Quantity | What it describes | Unit |
|---|---|---|
| specific rate of growth | relative increase per unit of time | inverse of the time |
| speed of growth | absolute increase per unit of time | cells per unit of time |
| doubling time | time to pass from a population to its double | time |

The second row depends on the population present, while the first and the third are independent of it, and the register of the cultures requires that which of the three is being reported be indicated always.

| Example in the reactor | Population | Specific rate | Speed |
|---|---|---|---|
| start of the exponential phase | 1.0×10⁴ | 0.35 per hour | 3.5×10³ per hour |
| middle | 3.1×10⁵ | 0.35 | 1.1×10⁵ |
| end | 9.4×10⁶ | 0.35 | 3.3×10⁶ |

The three rows show a constant rate and a speed that increases by three orders of magnitude, and this is exactly the property that defines exponential growth.

## The strain of the reactors {#ceppo}

| Characteristic | Value |
|---|---|
| origin | freeze-dried culture brought by the expedition |
| generations elapsed since the arrival | over four thousand |
| initial maximum rate | 0.28 per hour |
| present maximum rate | 0.42 |
| interpretation | spontaneous selection on the local waste water |

The fourth row exceeds the third by fifty per cent, and the register of the cultures attributes the improvement to the adaptation of the strain instead of to modifications of the protocol.

| Check of the adaptation | Content |
|---|---|
| reference culture kept freeze-dried | rate 0.28 per hour |
| present culture | 0.42 |
| present culture on a standard laboratory medium | 0.44 |
| reference culture on a standard medium | 0.43 |

The last two rows coincide within the uncertainty, and this shows that the adaptation concerns the local waste water instead of a general increase of the speed of growth.

## Questions {#esercizi}

::: esercizio From the doubling to the rate [base]
An organism doubles every three hours. How much is its specific rate worth?
>>> soluzione
$r=\ln 2/g=0.693/3=0.231$ per hour.
:::

::: esercizio Thirty generations [medio]
Why do thirty divisions suffice to pass from one cell to over a billion?
>>> soluzione
Because the population doubles at every generation, so after thirty it is worth $2^{30}$, that is, about 1.07 billion: the growth is proportional to the population already present, and this produces an exponential increase instead of a constant one.
:::

::: esercizio Rate and biomass [avanzato]
Why does the treatment of the waste water require a culture in the exponential phase instead of a dense tank?
>>> soluzione
Because the speed of consumption of the substrate is the product of the active biomass by the specific rate. In the stationary phase the biomass is large and the rate almost nil, so the product is small; in the controlled exponential phase the biomass is seventy times smaller and the rate over three hundred times greater, and the result is a capacity of treatment higher by a factor of four and a half. A dense tank accumulates cells instead of work done.
:::

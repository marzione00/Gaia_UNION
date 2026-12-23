---
id: m02
titolo: The two-cover model
sottotitolo: How two species with different albedo stabilise the temperature of a planet
tipo: capitolo
livello: applica
minuti: 90
luogo: base
concetti: Daisyworld model; negative feedback; equilibrium point; stability; control parameter
fonti: notebook of the albedo of {{colonia}}, models of the fifth and sixth seasons; A. J. Watson and J. E. Lovelock, Biological homeostasis of the global environment, Tellus B, 1983; Book of the galaxy, chapter “Biosphere, albedo and Daisyworld”, section “Daisyworld”
c-albp: 100*albedo
c-fluxp: 100*flux
---

The base of the stations collects the series of the twelve albedometers, and in the room of calculation the two-cover model that Watson and Lovelock published in 1983 under the name of Daisyworld has been running for two seasons.

## The setting of the model {#impianto}

The model describes a planet on which two living covers with different reflectance grow, one darker and one paler than the soil. Each one grows according to the local temperature that it itself contributes to determining, and the question is what happens to the global temperature when the luminosity of the star changes.

| Element | Content |
|---|---|
| bare surface | albedo {{albedo|4}}, the one measured on {{pianeta}} |
| dark cover | albedo 0.16 |
| pale cover | albedo 0.42 |
| optimal temperature of growth | 14 degrees |
| interval of growth | from minus 3.5 to 31.5 degrees |
| rate of disappearance | 0.3 per unit of time |
| parameter of transport of the heat | $2.0\times10^{9}$ kelvins to the fourth |

The fourth and the fifth rows define the curve of growth, and the model assumes it equal for both the covers: the difference between the two lies in the albedo alone.

The growth of each cover follows

$$\beta_i=1-k\,(T_{opt}-T_i)^2$$

with $k=0.003265$ per degree squared, chosen so that $\beta$ vanishes at seventeen and a half degrees from the optimum. The variation of the area occupied follows

$$\frac{d\alpha_i}{dt}=\alpha_i\,(x\,\beta_i-\gamma)$$

where $x$ is the fraction of free soil and $\gamma$ the rate of disappearance.

::: figura libro-crescita
{"w":780,"h":285,"items":[{"t":"axes","o":[80,250],"x":[640,"local temperature, °C"],"y":[220,"growth rate β"],"sx":10,"sy":200,"xt":[[0,"0"],[5,"5"],[10,"10"],[15,"15"],[20,"20"],[25,"25"],[30,"30"],[35,"35"],[40,"40"]],"yt":[[0,"0"],[0.3,"0.3"],[0.5,"0.5"],[1,"1"]]},{"t":"plot","o":[80,250],"sx":10,"sy":200,"pts":[[0,0],[0.1,0],[0.2,0],[0.3,0],[0.4,0],[0.5,0],[0.6,0],[0.7,0],[0.8,0],[0.9,0],[1,0],[1.1,0],[1.2,0],[1.3,0],[1.4,0],[1.5,0],[1.6,0],[1.7,0],[1.8,0],[1.9,0],[2,0],[2.1,0],[2.2,0],[2.3,0],[2.4,0],[2.5,0],[2.6,0],[2.7,0],[2.8,0],[2.9,0],[3,0],[3.1,0],[3.2,0],[3.3,0],[3.4,0],[3.5,0],[3.6,0],[3.7,0],[3.8,0],[3.9,0],[4,0],[4.1,0],[4.2,0],[4.3,0],[4.4,0],[4.5,0],[4.6,0],[4.7,0],[4.8,0],[4.9,0],[5,0.0000938],[5.1,0.0114886],[5.2,0.0228181],[5.3,0.0340824],[5.4,0.0452813],[5.5,0.056415],[5.6,0.0674834],[5.7,0.0784864],[5.8,0.0894242],[5.9,0.1002966],[6,0.1111037],[6.1,0.1218456],[6.2,0.1325222],[6.3,0.1431334],[6.4,0.1536793],[6.5,0.16416],[6.6,0.1745754],[6.7,0.1849254],[6.8,0.1952102],[6.9,0.2054296],[7,0.2155837],[7.1,0.2256726],[7.2,0.2356961],[7.3,0.2456544],[7.4,0.2555473],[7.5,0.265375],[7.6,0.2751373],[7.7,0.2848344],[7.8,0.2944662],[7.9,0.3040326],[8,0.3135337],[8.1,0.3229696],[8.2,0.3323401],[8.3,0.3416454],[8.4,0.3508853],[8.5,0.36006],[8.6,0.3691693],[8.7,0.3782134],[8.8,0.3871922],[8.9,0.3961056],[9,0.4049538],[9.1,0.4137366],[9.2,0.4224541],[9.3,0.4311064],[9.4,0.4396933],[9.5,0.448215],[9.6,0.4566714],[9.7,0.4650624],[9.8,0.4733882],[9.9,0.4816486],[10,0.4898438],[10.1,0.4979736],[10.2,0.5060381],[10.3,0.5140374],[10.4,0.5219714],[10.5,0.52984],[10.6,0.5376433],[10.7,0.5453814],[10.8,0.5530542],[10.9,0.5606616],[11,0.5682038],[11.1,0.5756806],[11.2,0.5830921],[11.3,0.5904384],[11.4,0.5977193],[11.5,0.604935],[11.6,0.6120853],[11.7,0.6191704],[11.8,0.6261902],[11.9,0.6331446],[12,0.6400337],[12.1,0.6468576],[12.2,0.6536161],[12.3,0.6603094],[12.4,0.6669373],[12.5,0.6735],[12.6,0.6799974],[12.7,0.6864294],[12.8,0.6927961],[12.9,0.6990976],[13,0.7053337],[13.1,0.7115046],[13.2,0.7176101],[13.3,0.7236504],[13.4,0.7296254],[13.5,0.735535],[13.6,0.7413793],[13.7,0.7471584],[13.8,0.7528722],[13.9,0.7585206],[14,0.7641037],[14.1,0.7696216],[14.2,0.7750741],[14.3,0.7804614],[14.4,0.7857833],[14.5,0.79104],[14.6,0.7962314],[14.7,0.8013574],[14.8,0.8064182],[14.9,0.8114136],[15,0.8163438],[15.1,0.8212086],[15.2,0.8260081],[15.3,0.8307424],[15.4,0.8354113],[15.5,0.840015],[15.6,0.8445533],[15.7,0.8490264],[15.8,0.8534342],[15.9,0.8577766],[16,0.8620538],[16.1,0.8662656],[16.2,0.8704121],[16.3,0.8744934],[16.4,0.8785093],[16.5,0.88246],[16.6,0.8863454],[16.7,0.8901654],[16.8,0.8939202],[16.9,0.8976096],[17,0.9012338],[17.1,0.9047926],[17.2,0.9082862],[17.3,0.9117144],[17.4,0.9150773],[17.5,0.918375],[17.6,0.9216074],[17.7,0.9247744],[17.8,0.9278762],[17.9,0.9309126],[18,0.9338838],[18.1,0.9367896],[18.2,0.9396301],[18.3,0.9424054],[18.4,0.9451153],[18.5,0.94776],[18.6,0.9503394],[18.7,0.9528534],[18.8,0.9553022],[18.9,0.9576856],[19,0.9600038],[19.1,0.9622566],[19.2,0.9644441],[19.3,0.9665664],[19.4,0.9686233],[19.5,0.970615],[19.6,0.9725413],[19.7,0.9744024],[19.8,0.9761981],[19.9,0.9779286],[20,0.9795938],[20.1,0.9811936],[20.2,0.9827282],[20.3,0.9841974],[20.4,0.9856013],[20.5,0.98694],[20.6,0.9882133],[20.7,0.9894214],[20.8,0.9905641],[20.9,0.9916416],[21,0.9926538],[21.1,0.9936006],[21.2,0.9944821],[21.3,0.9952984],[21.4,0.9960493],[21.5,0.996735],[21.6,0.9973553],[21.7,0.9979104],[21.8,0.9984002],[21.9,0.9988246],[22,0.9991838],[22.1,0.9994776],[22.2,0.9997061],[22.3,0.9998694],[22.4,0.9999674],[22.5,1],[22.6,0.9999674],[22.7,0.9998694],[22.8,0.9997061],[22.9,0.9994776],[23,0.9991838],[23.1,0.9988246],[23.2,0.9984002],[23.3,0.9979104],[23.4,0.9973553],[23.5,0.996735],[23.6,0.9960493],[23.7,0.9952984],[23.8,0.9944821],[23.9,0.9936006],[24,0.9926538],[24.1,0.9916416],[24.2,0.9905641],[24.3,0.9894214],[24.4,0.9882133],[24.5,0.98694],[24.6,0.9856013],[24.7,0.9841974],[24.8,0.9827282],[24.9,0.9811936],[25,0.9795938],[25.1,0.9779286],[25.2,0.9761981],[25.3,0.9744024],[25.4,0.9725413],[25.5,0.970615],[25.6,0.9686233],[25.7,0.9665664],[25.8,0.9644441],[25.9,0.9622566],[26,0.9600038],[26.1,0.9576856],[26.2,0.9553022],[26.3,0.9528534],[26.4,0.9503394],[26.5,0.94776],[26.6,0.9451153],[26.7,0.9424054],[26.8,0.9396301],[26.9,0.9367896],[27,0.9338838],[27.1,0.9309126],[27.2,0.9278762],[27.3,0.9247744],[27.4,0.9216074],[27.5,0.918375],[27.6,0.9150773],[27.7,0.9117144],[27.8,0.9082862],[27.9,0.9047926],[28,0.9012338],[28.1,0.8976096],[28.2,0.8939202],[28.3,0.8901654],[28.4,0.8863454],[28.5,0.88246],[28.6,0.8785093],[28.7,0.8744934],[28.8,0.8704121],[28.9,0.8662656],[29,0.8620538],[29.1,0.8577766],[29.2,0.8534342],[29.3,0.8490264],[29.4,0.8445534],[29.5,0.840015],[29.6,0.8354113],[29.7,0.8307424],[29.8,0.8260081],[29.9,0.8212086],[30,0.8163438],[30.1,0.8114136],[30.2,0.8064182],[30.3,0.8013574],[30.4,0.7962314],[30.5,0.79104],[30.6,0.7857833],[30.7,0.7804614],[30.8,0.7750741],[30.9,0.7696216],[31,0.7641037],[31.1,0.7585206],[31.2,0.7528722],[31.3,0.7471584],[31.4,0.7413794],[31.5,0.735535],[31.6,0.7296253],[31.7,0.7236504],[31.8,0.7176101],[31.9,0.7115046],[32,0.7053337],[32.1,0.6990976],[32.2,0.6927961],[32.3,0.6864294],[32.4,0.6799974],[32.5,0.6735],[32.6,0.6669373],[32.7,0.6603094],[32.8,0.6536162],[32.9,0.6468576],[33,0.6400337],[33.1,0.6331446],[33.2,0.6261901],[33.3,0.6191704],[33.4,0.6120854],[33.5,0.604935],[33.6,0.5977193],[33.7,0.5904384],[33.8,0.5830922],[33.9,0.5756806],[34,0.5682038],[34.1,0.5606616],[34.2,0.5530541],[34.3,0.5453814],[34.4,0.5376434],[34.5,0.52984],[34.6,0.5219713],[34.7,0.5140374],[34.8,0.5060382],[34.9,0.4979736],[35,0.4898438],[35.1,0.4816486],[35.2,0.4733881],[35.3,0.4650624],[35.4,0.4566714],[35.5,0.448215],[35.6,0.4396933],[35.7,0.4311064],[35.8,0.4224542],[35.9,0.4137366],[36,0.4049538],[36.1,0.3961056],[36.2,0.3871921],[36.3,0.3782134],[36.4,0.3691694],[36.5,0.36006],[36.6,0.3508853],[36.7,0.3416454],[36.8,0.3323402],[36.9,0.3229696],[37,0.3135337],[37.1,0.3040326],[37.2,0.2944661],[37.3,0.2848344],[37.4,0.2751374],[37.5,0.265375],[37.6,0.2555473],[37.7,0.2456544],[37.8,0.2356962],[37.9,0.2256726],[38,0.2155837],[38.1,0.2054296],[38.2,0.1952101],[38.3,0.1849254],[38.4,0.1745754],[38.5,0.16416],[38.6,0.1536793],[38.7,0.1431334],[38.8,0.1325222],[38.9,0.1218456],[39,0.1111037],[39.1,0.1002966],[39.2,0.0894241],[39.3,0.0784864],[39.4,0.0674834],[39.5,0.056415],[39.6,0.0452813],[39.7,0.0340824],[39.8,0.0228182],[39.9,0.0114886],[40,0.0000938],[40.1,0],[40.2,0],[40.3,0],[40.4,0],[40.5,0],[40.6,0],[40.7,0],[40.8,0],[40.9,0],[41,0],[41.1,0],[41.2,0],[41.3,0],[41.4,0],[41.5,0],[41.6,0],[41.7,0],[41.8,0],[41.9,0],[42,0],[42.1,0],[42.2,0],[42.3,0],[42.4,0],[42.5,0],[42.6,0],[42.7,0],[42.8,0],[42.9,0],[43,0],[43.1,0],[43.2,0],[43.3,0],[43.4,0],[43.5,0],[43.6,0],[43.7,0],[43.8,0],[43.9,0],[44,0],[44.1,0],[44.2,0],[44.3,0],[44.4,0],[44.5,0],[44.6,0],[44.7,0],[44.8,0],[44.9,0],[45,0]],"c":"force3","w":2.6},{"t":"line","p":[80,190,530,190],"c":"force4","w":1.4,"dash":true},{"t":"text","p":[536,190],"s":"γ = 0.3","c":"force4","size":10,"a":"start"},{"t":"circle","p":[305,50,5],"c":"force3"},{"t":"text","p":[305,40],"s":"optimum, 22.5 °C","c":"force3","size":11}]}
---
Growth rate of the daisies as a function of the local temperature, $\beta=1-0.003265\,(22.5-T)^2$. Outside the range between $5$ and $40$ °C the daisies do not grow. The dashed line indicates the death rate $\gamma=0.3$.
:::

## The local temperature {#locale}

Every cover experiences a temperature of its own, different from the planetary mean, because it absorbs a different fraction of the incident radiation. The model calculates it with

$$T_i^4=q\,(A_p-A_i)+T_{eq}^4$$

where $A_p$ is the planetary albedo, $A_i$ the one of the cover and $q$ the parameter of transport. A null value of $q$ corresponds to a planet that redistributes no heat, an infinite value to a perfectly uniform planet.

| Cover | Albedo | Local temperature with a planetary albedo of {{albedo|4}} |
|---|---|---|
| dark | 0.16 | 261.81 kelvins, that is, 13.21 degrees |
| bare | {{albedo|4}} | {{Teq|2}} kelvins, that is, {{Tc|2}} degrees |
| pale | 0.42 | 254.24 kelvins, that is, 5.64 degrees |

The difference between the first and the third rows is worth 7.57 kelvins, and it is the quantity that allows the two covers to compete: at one same global temperature, the dark one is found closer to its own optimum.

| Cover | Local temperature | Departure from the optimum | Growth $\beta$ |
|---|---|---|---|
| dark | 13.21 degrees | 0.79 | 0.998 |
| pale | 5.64 | 8.36 | 0.772 |

The second row shows a growth lower by a quarter, and the model therefore foresees that at this temperature the dark cover extends at the expense of the pale one.

## The regulation {#regolazione}

The central result of the model is obtained by making the luminosity of the star vary and letting the system reach equilibrium at each value. The table reports the areas of equilibrium and the resulting temperature, compared with the one that the same planet would have with no living covers.

| Relative luminosity | Dark area | Pale area | Albedo | Temperature | Temperature with no life |
|---|---|---|---|---|---|
| 0.70 | none | none | {{albedo|4}} | minus 12.27 degrees | minus 12.27 |
| 0.75 | none | none | {{albedo|4}} | minus 8.16 | minus 8.16 |
| 0.80 | 0.473 | none | 0.2238 | 0.47 | minus 4.25 |
| 0.90 | 0.692 | none | 0.1973 | 10.07 | 3.06 |
| 1.00 | 0.660 | 0.028 | 0.2050 | 16.34 | 9.77 |
| 1.10 | 0.269 | 0.418 | 0.3065 | 13.62 | 16.00 |
| 1.20 | 0.001 | 0.691 | 0.3769 | 12.31 | 21.82 |
| 1.25 | none | 0.700 | 0.3783 | 14.84 | 24.60 |
| 1.30 | none | 0.694 | 0.3775 | 17.52 | 27.29 |
| 1.35 | none | 0.671 | 0.3742 | 20.39 | 29.90 |
| 1.40 | none | none | {{albedo|4}} | 32.45 | 32.45 |

The rows from 0.80 to 1.35 contain the result: while the luminosity grows by sixty-nine per cent, the temperature stays between 0.47 and 20.39 degrees, instead of passing from minus 4.25 to 29.90.

| Quantity in the interval from 0.80 to 1.35 | With the covers | Without |
|---|---|---|
| minimum temperature | 0.47 degrees | minus 4.25 |
| maximum temperature | 20.39 | 29.90 |
| excursion | 19.92 kelvins | 34.15 |
| ratio between the excursions | 0.58 | not applicable |

The last row measures the regulation: the excursion is reduced by a little over a third, and the model does not cancel it.

## How it works {#funziona}

| Phase | What happens |
|---|---|
| low luminosity | the dark cover prevails, the albedo falls, the planet warms |
| intermediate luminosity | the two covers coexist, the albedo is intermediate |
| high luminosity | the pale cover prevails, the albedo rises, the planet cools |
| beyond the limit | neither of the two grows, the albedo returns to the one of the soil |

The third row is the mechanism of the regulation: the cover that reflects more prospers precisely when cooling is needed, because at high temperatures its lower local temperature brings it closer to the optimum while it takes the competitor away from it.

| Direction of the perturbation | Response of the system | Type of feedback |
|---|---|---|
| the temperature rises | the pale area grows, the albedo rises, the temperature falls | negative |
| the temperature falls | the dark area grows, the albedo falls, the temperature rises | negative |

The two rows have the same structure, and this symmetry is the reason why the system possesses a stable point of equilibrium instead of a drift.

## The limits of the result {#limiti}

| Fact | Consequence |
|---|---|
| the regulation ceases below 0.80 and above 1.35 | the field of action is limited |
| the residual excursion is worth 19.92 kelvins | the regulation is partial |
| the collapse beyond the limit is abrupt | one passes from 20.39 to 32.45 degrees |
| the model has two species alone | no realistic competition |

The third row is the property that the notebook of the albedo signals as the most instructive, because a regulated system stays exposed: it stops regulating all at once.

| Quantity at the upper limit | Value |
|---|---|
| last luminosity regulated | 1.35 |
| temperature before the collapse | 20.39 degrees |
| temperature after | 32.45 |
| jump | 12.06 kelvins |

The last row is the jump that is observed for a variation of luminosity of 3.7 per cent, and Sandvik records in the notebook of the albedo that a system of this kind gives no forewarning.

## The trajectory towards the equilibrium {#traiettoria}

The model reaches the equilibrium through a trajectory that is worth following step by step, because it shows the feedback in action instead of the final result alone. The table reports the case with unit luminosity, starting from an almost bare planet.

| Step | Dark area | Pale area | Albedo | Temperature |
|---|---|---|---|---|
| beginning | 0.010 | 0.010 | 0.2811 | 9.76 degrees |
| first quarter | 0.180 | 0.012 | 0.2608 | 11.56 |
| half | 0.420 | 0.016 | 0.2323 | 14.03 |
| third quarter | 0.610 | 0.022 | 0.2102 | 15.90 |
| equilibrium | 0.660 | 0.028 | 0.2050 | 16.34 |

The fourth column falls monotonically while the fifth rises, and this is the effect of the dark cover that extends: every step makes the planet darker and therefore warmer.

| Quantity along the trajectory | Beginning | Equilibrium |
|---|---|---|
| growth of the dark cover | 0.998 | 0.959 |
| growth of the pale cover | 0.771 | 0.957 |
| free soil | 0.980 | 0.312 |
| product between free soil and growth, dark cover | 0.978 | 0.299 |

The last row shows how the equilibrium establishes itself: the growth halts when that product falls to the value of the rate of disappearance, that is, 0.3, while the favourable conditions remain.

## The parameter of transport {#trasporto}

The value of $q$ decides how much the local temperatures differ from the mean, and with it the strength of the competition between the two covers. The model treats it as a parameter, because on a real planet it depends on the atmospheric and oceanic circulation.

| Value of $q$ | Difference between the local temperatures | Outcome |
|---|---|---|
| null | none | no competition, no regulation |
| $1.0\times10^{9}$ | 3.78 kelvins | weak regulation |
| $2.0\times10^{9}$ | 7.57 | the case adopted |
| $4.0\times10^{9}$ | 15.21 | strong regulation, wider interval |

The first row is the limiting case that the notebook of the albedo cites in order to clarify the mechanism: with no local differences the two covers grow in the same way and the planetary albedo does not respond to the temperature.

| Quantity | $q=1.0\times10^{9}$ | $q=2.0\times10^{9}$ | $q=4.0\times10^{9}$ |
|---|---|---|---|
| interval of luminosity regulated | from 0.83 to 1.35 | from 0.80 to 1.38 | from 0.75 to 1.45 |
| width of the interval | 0.52 | 0.58 | 0.70 |

The second row grows with the parameter, and the model draws from it that a planet with inefficient transport of heat would admit a regulation over a wider interval of luminosity, at the price of a very inhomogeneous climate.

## What the model does not assert {#nonafferma}

| Statement | State |
|---|---|
| the covers regulate the temperature to their own advantage | not contained in the model |
| each cover grows where it suits it | contained, it is the only hypothesis |
| the regulation is an effect of the competition | result of the model |
| the planet maintains the optimal temperature | wrong, the excursion stays of twenty kelvins |

The second row is the entire biological content of the model, and the third is what derives from it without having been assumed: this distinction is the reason why the model was built.

## Questions {#esercizi}

::: esercizio The local temperature [base]
Calculate the local temperature of the dark cover with a planetary albedo of {{albedo|4}}.
>>> soluzione
$T^4=2.0\times10^{9}\cdot(0.2809-0.16)+258.371^4=2.418\times10^{8}+4.457\times10^{9}=4.698\times10^{9}$, so $T=261.81$ kelvins.
:::

::: esercizio The growth of the pale cover [medio]
Calculate the growth of the pale cover at its local temperature of 5.64 degrees.
>>> soluzione
$\beta=1-0.003265\cdot(14-5.64)^2=1-0.003265\cdot69.9=0.772$.
:::

::: esercizio Why the regulation is partial [avanzato]
Why does the model reduce the thermal excursion without cancelling it?
>>> soluzione
Because the areas of equilibrium are limited by two constraints. The first is the free soil: the growth halts when $x\beta$ equals the rate of disappearance, and with $\gamma=0.3$ a fraction of uncovered soil always remains. The second is the interval of the albedos available: the two covers are worth 0.16 and 0.42, so the planetary albedo can shift at most within that interval, that is, by 0.26, which is worth twenty-three kelvins. A complete regulation would require areas close to unity and a wider interval of albedo, and neither of the two conditions is realised.
:::

## Sources {#fonti}

Notebook of the albedo of {{colonia}}, models of the fifth and of the sixth season. A. J. Watson and J. E. Lovelock, Biological homeostasis of the global environment: the parable of Daisyworld, Tellus B, 1983. T. M. Lenton and M. van Oijen, Gaia as a complex adaptive system, Philosophical Transactions of the Royal Society B, 2002. Book of the galaxy, chapter “Biosphere, albedo and Daisyworld”, section “Daisyworld”.

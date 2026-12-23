---
id: m02
titolo: Compressing and expanding
sottotitolo: The effect of volume, of total pressure and of inert gases
tipo: capitolo
livello: applica
minuti: 55
luogo: base
concetti: change of volume; change of total pressure; inert gas at constant volume; inert gas at constant pressure; Le Chatelier's principle; reaction quotient; pressure constant
fonti: H. Le Chatelier, Sur un énoncé général des lois des équilibres chimiques, Comptes rendus de l’Académie des sciences 99 (1884) 786-789; R. H. Petrucci et al., General Chemistry, 11th edition, Pearson, 2017, section 15-6; P. Atkins, J. de Paula, Physical Chemistry, 11th edition, Oxford University Press, 2018, chapter 6B; M. Appl, Ammonia, Wiley-VCH, 1999, chapter 3; Book of the galaxy, chapter “Disturbing the equilibrium”, section “Compressing and expanding”
c-patm: pBar
---

## Why volume counts {#conta}

On {{pianeta}} compressing is the cheapest operation a plant can perform, because one starts from {{patm|1}} bars instead of from one. The module serves to know when compression pays.

Consider the reaction

$$2\,\mathrm{SO_2} + \mathrm{O_2} \rightleftharpoons 2\,\mathrm{SO_3} ,$$

which the station’s contact plant carries out every day. Three moles of gas become two.

When the volume is halved, all the concentrations double. The quotient, which is $[\mathrm{SO_3}]^2/([\mathrm{SO_2}]^2[\mathrm{O_2}])$, changes by a factor $2^2/(2^2 \times 2) = 1/2$: it becomes half, hence smaller than the constant, and the system shifts towards the products.

The result is the one that Le Chatelier’s principle predicts. On compression, the system shifts in the direction that reduces the number of gas molecules, that is, in the direction that softens the increase in pressure.

## The general rule {#regola}

The sum can be generalised. If the volume is reduced by a factor $f$, all the concentrations are multiplied by $f$, and the quotient is multiplied by $f^{\Delta n}$, where $\Delta n$ is the difference between the moles of gas of the products and those of the reactants.

Three cases follow.

If $\Delta n$ is negative, that is, if the products take up fewer moles, the quotient decreases on compression and the system shifts towards the products. It is the case of the synthesis of ammonia, with $\Delta n = -2$, and of the oxidation of sulfur dioxide, with $\Delta n = -1$.

If $\Delta n$ is positive, the quotient grows on compression and the system shifts towards the reactants. It is the case of the decomposition of phosphorus pentachloride, with $\Delta n = +1$.

If $\Delta n$ is zero, the quotient stays unchanged and compression shifts nothing. It is the case of the formation of hydrogen iodide from hydrogen and iodine, with two moles that become two.

The third case deserves attention because students find it hard to accept. On compression, all the concentrations grow, and the ratio that appears in the constant stays identical because the factors cancel. The rates of the two reactions both increase, equilibrium is reached faster, and the relative composition stays the same.

## How much is gained {#quanto}

The rule gives the direction, and the size can be calculated. For the synthesis of ammonia at 450 degrees, with the constant of $6.4\times10^{-5}$ bars to the power minus two, the table of amounts gives the fraction of ammonia at equilibrium as a function of the total pressure.

| Pressure (bar) | Fraction of ammonia |
|---|---|
| 1 | 0.26 % |
| 10 | 2.5 % |
| 50 | 10.4 % |
| 100 | 17.6 % |
| 200 | 27.4 % |
| 400 | 38.9 % |

The table shows two things. The first is that the effect is large: two orders of magnitude in the pressure gain almost two in the fraction of product. The second is that the gain slows down: from 1 to 10 bars the fraction is multiplied by ten, from 100 to 200 by one and a half.

The slowing down has a reason. When the fraction of product approaches one there is little left to gain, because the system tends to complete conversion asymptotically. In the initial region, on the other hand, the fraction of product is proportional to the pressure raised to a power that depends on the stoichiometry.

Mateo Arrieta uses the table to justify the pressure of his plant, which works at a hundred and twenty bars. Above that value the gain in yield does not make up for the cost of the vessels, and he redoes the calculation every time the price of steel changes.

## The inert gas: two opposite cases {#inerte}

Adding a gas that takes no part in the reaction is the case in which Le Chatelier’s principle, applied without making the conditions clear, gives the wrong answer. It is worth working it out in full, because it is the most frequent mistake of the chapter.

**At constant volume.** Argon is added to a closed reactor of fixed volume. The concentrations of the participants do not change, because neither their number of moles nor the volume has changed. The quotient stays what it was, and the system does not shift.

The total pressure, meanwhile, has increased. Anyone who applies the principle by looking at the total pressure concludes that the system shifts towards the smaller number of moles, and is wrong.

**At constant pressure.** Argon is added to a reactor with a movable piston, keeping the total pressure. The volume increases to make room for the argon, so the concentrations of the participants decrease. The quotient changes by a factor $f^{\Delta n}$ with $f$ less than one, and the system shifts towards the greater number of moles, that is, as if it had been expanded.

The two cases give opposite effects, and the lesson is that the disturbance has to be defined by saying what is kept constant. The disturbance notebook gives the rule in two lines: at constant volume an inert gas does nothing, at constant pressure it is equivalent to an expansion.

## A case with solids {#solidi}

In heterogeneous equilibria the sum is done on the gaseous species alone, because solids have unit activity.

The decomposition of calcium carbonate, $\mathrm{CaCO_3(s)} \rightleftharpoons \mathrm{CaO(s)} + \mathrm{CO_2(g)}$, has $\Delta n = +1$ counting only the gases. On compression, the system shifts towards the solid, that is, the oxide takes up carbon dioxide again.

The effect is the reason why on {{pianeta}}, with {{patm|1}} bars of ambient pressure, it does not pay to run a lime kiln open to the atmosphere: the equilibrium pressure of the carbon dioxide would have to exceed the outside one, and the temperature needed would exceed eleven hundred degrees. The station’s kilns work in depressurised chambers, and the cost of the vacuum pump is the main item in the lime balance.

## A calculation worked out in full {#svolto}

The case serves as a model for all compression calculations, and it is best to follow it step by step.

A ten-litre vessel contains, at equilibrium at 20 degrees, 0.200 moles of dinitrogen tetroxide and 0.0800 moles of nitrogen dioxide. It is compressed to five litres, keeping the temperature. What composition is reached?

**The constant.** From the initial conditions, $[\mathrm{N_2O_4}] = 0.0200$ and $[\mathrm{NO_2}] = 0.00800$ molar, so

$$K_c = \frac{[\mathrm{NO_2}]^2}{[\mathrm{N_2O_4}]} = \frac{0.00800^2}{0.0200} = 3.20\times10^{-3} \ \text{mol/L} .$$

**The direction.** When the volume is halved the concentrations double, so the quotient is multiplied by $2^{2-1} = 2$: it becomes $6.40\times10^{-3}$, greater than the constant. The system shifts towards the tetroxide, that is, towards the smaller number of moles, as the principle predicts.

**The table in moles.** Let $y$ be the number of moles of dioxide that dimerise. At equilibrium: tetroxide $0.200 + y/2$, dioxide $0.0800 - y$, in five litres.

**The equation.**

$$3.20\times10^{-3} = \frac{[(0.0800-y)/5]^2}{(0.200+y/2)/5} = \frac{(0.0800-y)^2}{5\,(0.200+y/2)} ,$$

which gives $y = 0.0219$ moles.

**The result.** At equilibrium the vessel contains 0.211 moles of tetroxide and 0.0581 of dioxide, in five litres: concentrations of 0.0422 and 0.0116 molar.

**The checks.** The recalculated quotient is $0.0116^2/0.0422 = 3.20\times10^{-3}$, that is, the constant. The total number of moles has gone from 0.280 to 0.269, that is, it has fallen, as compression requires.

**The reading.** The concentration of dioxide has gone from 0.00800 to 0.0116 molar: it has increased, because the volume has been halved, and by less than double, because part of it has dimerised. The principle says that the disturbance is softened without being cancelled, and the sum says by how much: fifty-five per cent of the increase has been reabsorbed.

## When pressure costs {#costa}

On {{pianeta}} compression starts from {{patm|1}} bars, and this changes the arithmetic of the decisions.

The work of isothermal compression of one mole is $RT\ln(p_2/p_1)$, so it depends on the ratio between the pressures instead of on their difference. Bringing a gas from 44.1 to 120 bars takes less work than bringing it from 1 to 3 bars, although the difference in pressure is almost forty times greater.

| From (bar) | To (bar) | Ratio | Relative work |
|---|---|---|---|
| 1 | 3 | 3.0 | 1.10 |
| 1 | 120 | 120 | 4.79 |
| {{patm|1}} | 120 | 2.72 | 1.00 |
| {{patm|1}} | 400 | 9.07 | 2.20 |

The column of the relative work is normalised to the case of the plant. A terrestrial plant that wants a hundred and twenty bars spends almost five times what the station spends, and this is the advantage that has brought the pressure plants here.

The advantage has a limit. The work of compression is a fraction of the cost of a pressure plant, and the rest lies in the vessels, whose wall depends on the absolute pressure instead of on the ratio. A reactor for a hundred and twenty bars costs the same steel here and on Earth.

## Questions {#esercizi}

::: esercizio The direction of compression [base]
In which direction does $\mathrm{PCl_5} \rightleftharpoons \mathrm{PCl_3} + \mathrm{Cl_2}$ shift if the volume is halved?
>>> soluzione
Towards the reactants, that is, towards the pentachloride, because $\Delta n = +1$ and the system shifts in the direction that reduces the number of moles of gas.
:::

::: esercizio The neutral case [medio]
Why does compression not shift the equilibrium of $\mathrm{H_2} + \mathrm{I_2} \rightleftharpoons 2\,\mathrm{HI}$?
>>> soluzione
Because $\Delta n = 0$: the quotient is multiplied by $f^0 = 1$, so it stays equal to the constant. The rates in the two directions both increase and the relative composition stays the same.
:::

::: esercizio The two inert gases [avanzato]
Explain why adding argon at constant volume and at constant pressure produces opposite effects.
>>> soluzione
At constant volume the concentrations of the participants stay unchanged, so the quotient does not change and the system stays still. At constant pressure the volume increases, the concentrations decrease and the system shifts towards the greater number of moles, as in an expansion.
:::

::: esercizio The gain that slows down [avanzato]
From the table, calculate the relative gain in the fraction of ammonia in going from 10 to 20 bars and from 200 to 400 bars, and explain the difference.
>>> soluzione
From 10 to 20 bars the fraction goes from 2.5 to 4.7 per cent, almost doubling; from 200 to 400 it goes from 27.4 to 38.9, that is, it grows by forty-two per cent. As complete conversion is approached there is less margin left, so the return on compression decreases.
:::

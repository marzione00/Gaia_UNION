---
unit: chemistry-20
titolo: Disturbing the equilibrium
sottotitolo: Le Chatelier’s principle, effects of concentration, pressure and temperature, van ’t Hoff equation, synthesis of ammonia
volume: Chemistry volume
fonte: Original text; main reference Petrucci et al., General Chemistry, 11th ed., §15-6, 13-6 and 13-7
---

## Before you start {#apertura}

At the beginning of the twentieth century nitrogen fertilisers and explosives depended almost entirely on the sodium nitrate mined in the deserts of northern Chile, a source that was distant, disputed and destined to run out. Nitrogen is extremely abundant: it makes up almost four fifths of the air. What was missing was a way of turning it into usable compounds, because the nitrogen molecule, with its triple bond, is among the most inert in chemistry. Between 1909 and 1913 the chemist Fritz Haber and the engineer Carl Bosch succeeded in producing ammonia from the nitrogen of the air and hydrogen, on an industrial scale. The main difficulty was to persuade an equilibrium that is unfavourable, at the temperatures needed for the reaction to be fast enough, to shift towards the product. Today the fertilisers produced by that process sustain the production of food for about half of the world’s population.

The chapter [Chemical equilibrium](unit:chemistry-19) described the state of equilibrium and the constant that characterises it. This chapter studies what happens when equilibrium is disturbed: by adding or removing a substance, by compressing or expanding a gas mixture, by heating or cooling. The qualitative guide is the principle formulated in 1884 by Henry Le Chatelier; the quantitative guide is the comparison between reaction quotient and constant, together with the van ’t Hoff equation, which describes how the constant changes with temperature.

::: obiettivi
- state Le Chatelier’s principle and use it to predict the response of an equilibrium to a disturbance;
- justify the predictions with the comparison between $Q$ and $K$, and calculate the new equilibrium composition;
- distinguish the disturbances that change the constant from those that leave it unchanged;
- predict the effect of pressure and volume from the change in the number of moles of gas;
- use the van ’t Hoff equation to calculate the constant at another temperature or the enthalpy of reaction;
- explain the choices of temperature, pressure and catalyst in the industrial synthesis of ammonia.
:::

The chapter uses the equilibrium constant, the reaction quotient and the relation $\Delta G^\circ=-RT\ln K$ of the chapter [Chemical equilibrium](unit:chemistry-19), the enthalpy and entropy of reaction of the chapter [Thermochemistry and calorimetry](unit:chemistry-16) and the role of catalysts discussed in the chapter [Temperature and activation](unit:chemistry-18).

## Le Chatelier’s principle {#principio}

A system at equilibrium stays so as long as nobody disturbs it. If one of the conditions is changed, the composition alters until a new equilibrium is reached. Le Chatelier summed up the direction of this response in a general statement.

::: legge Le Chatelier’s principle
When a system at equilibrium undergoes a disturbance, such as a change in concentration, pressure or temperature, the reaction proceeds in the direction that partly opposes the disturbance, until a new equilibrium is established.
:::

The principle says which way the equilibrium shifts. If a reactant is added, the reaction consumes part of it; if a product is removed, the reaction forms more of it; if a gas mixture is compressed, the reaction reduces the number of molecules; if it is heated, the reaction absorbs heat. In every case the compensation is partial: the new equilibrium keeps a trace of the disturbance.

The principle is a qualitative rule, useful for predicting quickly the direction of the response. The rigorous justification, and the calculations, come from the comparison between the reaction quotient $Q$ and the constant $K$. A disturbance can act in two distinct ways:

- it changes $Q$ and leaves $K$ unchanged: this is the case for additions and removals of substances and for changes in volume at constant temperature;
- it changes $K$: this is the case, and the only one, for changes in temperature.

In both cases, immediately after the disturbance $Q$ and $K$ are different, and the reaction proceeds until they become equal again.

## Adding or removing a substance {#concentrazione}

Consider the equilibrium between nitrogen tetroxide and dioxide of the previous chapter, in a $1.00\un{L}$ container at $25\,^\circ\mathrm C$, with $[\mathrm{N_2O_4}]=0.0330\un{M}$ and $[\mathrm{NO_2}]=0.0140\un{M}$, and with $K_c=5.99\times10^{-3}$. We quickly add $0.0100\un{mol}$ of nitrogen dioxide. Immediately after the addition the quotient is

$$Q=\frac{0.0240^2}{0.0330}=1.75\times10^{-2},$$

almost three times the constant. Since $Q>K$, the reaction proceeds to the left: the dioxide dimerises. If $y$ is the concentration of tetroxide that forms, at equilibrium

$$\frac{(0.0240-2y)^2}{0.0330+y}=5.99\times10^{-3},$$

with solution $y\simeq4.5\times10^{-3}\un{M}$. The new concentrations are $[\mathrm{N_2O_4}]\simeq0.0375\un{M}$ and $[\mathrm{NO_2}]\simeq0.0150\un{M}$.

::: figura disturbo
{"w":660,"h":306,"items":[{"t":"axes","o":[80,250],"x":[540,""],"y":[215,""],"sx":100,"sy":5000,"xt":[],"yt":[[0.01,"0.01"],[0.02,"0.02"],[0.03,"0.03"],[0.04,"0.04"]]},{"t":"text","p":[40,28],"s":"concentration (mol/L)","c":"ax","size":12,"a":"start"},{"t":"text","p":[630,292],"s":"time","c":"ax","size":13,"a":"end"},{"t":"plot","o":[80,250],"sx":100,"sy":5000,"pts":[[0,0.033],[0.02,0.033],[0.04,0.033],[0.06,0.033],[0.08,0.033],[0.1,0.033],[0.12,0.033],[0.14,0.033],[0.16,0.033],[0.18,0.033],[0.2,0.033],[0.22,0.033],[0.24,0.033],[0.26,0.033],[0.28,0.033],[0.3,0.033],[0.32,0.033],[0.34,0.033],[0.36,0.033],[0.38,0.033],[0.4,0.033],[0.42,0.033],[0.44,0.033],[0.46,0.033],[0.48,0.033],[0.5,0.033],[0.52,0.033],[0.54,0.033],[0.56,0.033],[0.58,0.033],[0.6,0.033],[0.62,0.033],[0.64,0.033],[0.66,0.033],[0.68,0.033],[0.7,0.033],[0.72,0.033],[0.74,0.033],[0.76,0.033],[0.78,0.033],[0.8,0.033],[0.82,0.033],[0.84,0.033],[0.86,0.033],[0.88,0.033],[0.9,0.033],[0.92,0.033],[0.94,0.033],[0.96,0.033],[0.98,0.033],[1,0.033],[1.02,0.0332499],[1.04,0.033486],[1.06,0.0337089],[1.08,0.0339195],[1.1,0.0341184],[1.12,0.0343062],[1.14,0.0344836],[1.16,0.0346511],[1.18,0.0348093],[1.2,0.0349588],[1.22,0.0350999],[1.24,0.0352332],[1.26,0.0353591],[1.28,0.035478],[1.3,0.0355903],[1.32,0.0356964],[1.34,0.0357966],[1.36,0.0358912],[1.38,0.0359805],[1.4,0.0360649],[1.42,0.0361446],[1.44,0.0362199],[1.46,0.036291],[1.48,0.0363582],[1.5,0.0364216],[1.52,0.0364815],[1.54,0.036538],[1.56,0.0365915],[1.58,0.0366419],[1.6,0.0366896],[1.62,0.0367346],[1.64,0.0367771],[1.66,0.0368173],[1.68,0.0368552],[1.7,0.036891],[1.72,0.0369248],[1.74,0.0369568],[1.76,0.0369869],[1.78,0.0370154],[1.8,0.0370423],[1.82,0.0370678],[1.84,0.0370918],[1.86,0.0371144],[1.88,0.0371359],[1.9,0.0371561],[1.92,0.0371752],[1.94,0.0371932],[1.96,0.0372103],[1.98,0.0372264],[2,0.0372416],[2.02,0.0372559],[2.04,0.0372695],[2.06,0.0372823],[2.08,0.0372944],[2.1,0.0373058],[2.12,0.0373166],[2.14,0.0373268],[2.16,0.0373364],[2.18,0.0373455],[2.2,0.0373541],[2.22,0.0373622],[2.24,0.0373698],[2.26,0.037377],[2.28,0.0373839],[2.3,0.0373903],[2.32,0.0373964],[2.34,0.0374022],[2.36,0.0374076],[2.38,0.0374127],[2.4,0.0374176],[2.42,0.0374222],[2.44,0.0374265],[2.46,0.0374306],[2.48,0.0374344],[2.5,0.0374381],[2.52,0.0374415],[2.54,0.0374448],[2.56,0.0374478],[2.58,0.0374507],[2.6,0.0374535],[2.62,0.037456],[2.64,0.0374585],[2.66,0.0374608],[2.68,0.037463],[2.7,0.037465],[2.72,0.037467],[2.74,0.0374688],[2.76,0.0374705],[2.78,0.0374722],[2.8,0.0374737],[2.82,0.0374752],[2.84,0.0374766],[2.86,0.0374779],[2.88,0.0374791],[2.9,0.0374802],[2.92,0.0374813],[2.94,0.0374824],[2.96,0.0374834],[2.98,0.0374843],[3,0.0374852],[3.02,0.037486],[3.04,0.0374868],[3.06,0.0374875],[3.08,0.0374882],[3.1,0.0374888],[3.12,0.0374895],[3.14,0.0374901],[3.16,0.0374906],[3.18,0.0374911],[3.2,0.0374916],[3.22,0.0374921],[3.24,0.0374925],[3.26,0.0374929],[3.28,0.0374933],[3.3,0.0374937],[3.32,0.0374941],[3.34,0.0374944],[3.36,0.0374947],[3.38,0.037495],[3.4,0.0374953],[3.42,0.0374955],[3.44,0.0374958],[3.46,0.037496],[3.48,0.0374962],[3.5,0.0374964],[3.52,0.0374966],[3.54,0.0374968],[3.56,0.037497],[3.58,0.0374972],[3.6,0.0374973],[3.62,0.0374975],[3.64,0.0374976],[3.66,0.0374977],[3.68,0.0374979],[3.7,0.037498],[3.72,0.0374981],[3.74,0.0374982],[3.76,0.0374983],[3.78,0.0374984],[3.8,0.0374985],[3.82,0.0374986],[3.84,0.0374987],[3.86,0.0374987],[3.88,0.0374988],[3.9,0.0374989],[3.92,0.0374989],[3.94,0.037499],[3.96,0.037499],[3.98,0.0374991],[4,0.0374991],[4.02,0.0374992],[4.04,0.0374992],[4.06,0.0374993],[4.08,0.0374993],[4.1,0.0374994],[4.12,0.0374994],[4.14,0.0374994],[4.16,0.0374995],[4.18,0.0374995],[4.2,0.0374995],[4.22,0.0374995],[4.24,0.0374996],[4.26,0.0374996],[4.28,0.0374996],[4.3,0.0374996],[4.32,0.0374997],[4.34,0.0374997],[4.36,0.0374997],[4.38,0.0374997],[4.4,0.0374997],[4.42,0.0374997],[4.44,0.0374998],[4.46,0.0374998],[4.48,0.0374998],[4.5,0.0374998],[4.52,0.0374998],[4.54,0.0374998],[4.56,0.0374998],[4.58,0.0374998],[4.6,0.0374998],[4.62,0.0374999],[4.64,0.0374999],[4.66,0.0374999],[4.68,0.0374999],[4.7,0.0374999],[4.72,0.0374999],[4.74,0.0374999],[4.76,0.0374999],[4.78,0.0374999],[4.8,0.0374999],[4.82,0.0374999],[4.84,0.0374999],[4.86,0.0374999],[4.88,0.0374999],[4.9,0.0374999],[4.92,0.0374999],[4.94,0.0374999],[4.96,0.0374999],[4.98,0.0374999],[5,0.0375],[5.02,0.0375],[5.04,0.0375],[5.06,0.0375],[5.08,0.0375],[5.1,0.0375],[5.12,0.0375],[5.14,0.0375],[5.16,0.0375],[5.18,0.0375],[5.2,0.0375],[5.22,0.0375],[5.24,0.0375],[5.26,0.0375],[5.28,0.0375],[5.3,0.0375],[5.32,0.0375],[5.34,0.0375],[5.36,0.0375],[5.38,0.0375],[5.4,0.0375]],"c":"force4","w":2.4},{"t":"plot","o":[80,250],"sx":100,"sy":5000,"pts":[[0,0.014],[0.02,0.014],[0.04,0.014],[0.06,0.014],[0.08,0.014],[0.1,0.014],[0.12,0.014],[0.14,0.014],[0.16,0.014],[0.18,0.014],[0.2,0.014],[0.22,0.014],[0.24,0.014],[0.26,0.014],[0.28,0.014],[0.3,0.014],[0.32,0.014],[0.34,0.014],[0.36,0.014],[0.38,0.014],[0.4,0.014],[0.42,0.014],[0.44,0.014],[0.46,0.014],[0.48,0.014],[0.5,0.014],[0.52,0.014],[0.54,0.014],[0.56,0.014],[0.58,0.014],[0.6,0.014],[0.62,0.014],[0.64,0.014],[0.66,0.014],[0.68,0.014],[0.7,0.014],[0.72,0.014],[0.74,0.014],[0.76,0.014],[0.78,0.014],[0.8,0.014],[0.82,0.014],[0.84,0.014],[0.86,0.014],[0.88,0.014],[0.9,0.014],[0.92,0.014],[0.94,0.014],[0.96,0.014],[0.98,0.014],[1,0.014]],"c":"force2","w":2.4},{"t":"plot","o":[80,250],"sx":100,"sy":5000,"pts":[[1,0.014],[1,0.024]],"c":"force2","w":1.4,"dash":true},{"t":"plot","o":[80,250],"sx":100,"sy":5000,"pts":[[1,0.024],[1.02,0.0235001],[1.04,0.023028],[1.06,0.0225821],[1.08,0.022161],[1.1,0.0217633],[1.12,0.0213877],[1.14,0.0210329],[1.16,0.0206978],[1.18,0.0203813],[1.2,0.0200825],[1.22,0.0198002],[1.24,0.0195336],[1.26,0.0192818],[1.28,0.019044],[1.3,0.0188194],[1.32,0.0186072],[1.34,0.0184069],[1.36,0.0182177],[1.38,0.0180389],[1.4,0.0178702],[1.42,0.0177107],[1.44,0.0175602],[1.46,0.017418],[1.48,0.0172837],[1.5,0.0171569],[1.52,0.0170371],[1.54,0.0169239],[1.56,0.0168171],[1.58,0.0167161],[1.6,0.0166208],[1.62,0.0165308],[1.64,0.0164458],[1.66,0.0163655],[1.68,0.0162896],[1.7,0.016218],[1.72,0.0161504],[1.74,0.0160865],[1.76,0.0160261],[1.78,0.0159691],[1.8,0.0159153],[1.82,0.0158645],[1.84,0.0158165],[1.86,0.0157711],[1.88,0.0157283],[1.9,0.0156878],[1.92,0.0156496],[1.94,0.0156136],[1.96,0.0155795],[1.98,0.0155473],[2,0.0155169],[2.02,0.0154882],[2.04,0.0154611],[2.06,0.0154355],[2.08,0.0154113],[2.1,0.0153884],[2.12,0.0153669],[2.14,0.0153465],[2.16,0.0153272],[2.18,0.0153091],[2.2,0.0152919],[2.22,0.0152757],[2.24,0.0152604],[2.26,0.0152459],[2.28,0.0152323],[2.3,0.0152194],[2.32,0.0152072],[2.34,0.0151957],[2.36,0.0151848],[2.38,0.0151745],[2.4,0.0151648],[2.42,0.0151557],[2.44,0.015147],[2.46,0.0151389],[2.48,0.0151312],[2.5,0.0151239],[2.52,0.015117],[2.54,0.0151105],[2.56,0.0151044],[2.58,0.0150986],[2.6,0.0150931],[2.62,0.0150879],[2.64,0.015083],[2.66,0.0150784],[2.68,0.0150741],[2.7,0.01507],[2.72,0.0150661],[2.74,0.0150624],[2.76,0.0150589],[2.78,0.0150557],[2.8,0.0150526],[2.82,0.0150496],[2.84,0.0150469],[2.86,0.0150443],[2.88,0.0150418],[2.9,0.0150395],[2.92,0.0150373],[2.94,0.0150352],[2.96,0.0150333],[2.98,0.0150314],[3,0.0150297],[3.02,0.015028],[3.04,0.0150265],[3.06,0.015025],[3.08,0.0150236],[3.1,0.0150223],[3.12,0.0150211],[3.14,0.0150199],[3.16,0.0150188],[3.18,0.0150178],[3.2,0.0150168],[3.22,0.0150158],[3.24,0.015015],[3.26,0.0150141],[3.28,0.0150133],[3.3,0.0150126],[3.32,0.0150119],[3.34,0.0150112],[3.36,0.0150106],[3.38,0.01501],[3.4,0.0150095],[3.42,0.0150089],[3.44,0.0150084],[3.46,0.015008],[3.48,0.0150075],[3.5,0.0150071],[3.52,0.0150067],[3.54,0.0150063],[3.56,0.015006],[3.58,0.0150057],[3.6,0.0150053],[3.62,0.015005],[3.64,0.0150048],[3.66,0.0150045],[3.68,0.0150043],[3.7,0.015004],[3.72,0.0150038],[3.74,0.0150036],[3.76,0.0150034],[3.78,0.0150032],[3.8,0.015003],[3.82,0.0150029],[3.84,0.0150027],[3.86,0.0150025],[3.88,0.0150024],[3.9,0.0150023],[3.92,0.0150021],[3.94,0.015002],[3.96,0.0150019],[3.98,0.0150018],[4,0.0150017],[4.02,0.0150016],[4.04,0.0150015],[4.06,0.0150014],[4.08,0.0150014],[4.1,0.0150013],[4.12,0.0150012],[4.14,0.0150011],[4.16,0.0150011],[4.18,0.015001],[4.2,0.015001],[4.22,0.0150009],[4.24,0.0150009],[4.26,0.0150008],[4.28,0.0150008],[4.3,0.0150007],[4.32,0.0150007],[4.34,0.0150006],[4.36,0.0150006],[4.38,0.0150006],[4.4,0.0150005],[4.42,0.0150005],[4.44,0.0150005],[4.46,0.0150005],[4.48,0.0150004],[4.5,0.0150004],[4.52,0.0150004],[4.54,0.0150004],[4.56,0.0150003],[4.58,0.0150003],[4.6,0.0150003],[4.62,0.0150003],[4.64,0.0150003],[4.66,0.0150003],[4.68,0.0150002],[4.7,0.0150002],[4.72,0.0150002],[4.74,0.0150002],[4.76,0.0150002],[4.78,0.0150002],[4.8,0.0150002],[4.82,0.0150002],[4.84,0.0150002],[4.86,0.0150001],[4.88,0.0150001],[4.9,0.0150001],[4.92,0.0150001],[4.94,0.0150001],[4.96,0.0150001],[4.98,0.0150001],[5,0.0150001],[5.02,0.0150001],[5.04,0.0150001],[5.06,0.0150001],[5.08,0.0150001],[5.1,0.0150001],[5.12,0.0150001],[5.14,0.0150001],[5.16,0.0150001],[5.18,0.0150001],[5.2,0.0150001],[5.22,0.0150001],[5.24,0.015],[5.26,0.015],[5.28,0.015],[5.3,0.015],[5.32,0.015],[5.34,0.015],[5.36,0.015],[5.38,0.015],[5.4,0.015]],"c":"force2","w":2.4},{"t":"text","p":[90,77],"s":"N₂O₄","c":"force4","size":12,"a":"start"},{"t":"text","p":[90,172],"s":"NO₂","c":"force2","size":12,"a":"start"},{"t":"text","p":[188,130],"s":"NO₂ is added","c":"ax","size":11,"a":"start"},{"t":"text","p":[624,54.5],"s":"0.0375","c":"force4","size":11,"a":"end"},{"t":"text","p":[624,167],"s":"0.0150","c":"force2","size":11,"a":"end"},{"t":"text","p":[400,137.5],"s":"new equilibrium","c":"force3","size":12}]}
---
Response of the equilibrium $\mathrm{N_2O_4}\rightleftharpoons2\,\mathrm{NO_2}$ to the addition of nitrogen dioxide, at $25\,^\circ\mathrm C$. The dioxide added is partly transformed into tetroxide; at the new equilibrium both concentrations are higher than before, and the ratio $[\mathrm{NO_2}]^2/[\mathrm{N_2O_4}]$ is once again equal to the constant.
:::

The result illustrates well the meaning of the principle. Of the $0.0100\un{mol/L}$ of dioxide added, about $0.009$ have dimerised; an excess of $0.0010\un{mol/L}$ is left with respect to the previous equilibrium. The reaction has opposed the addition without cancelling it.

Removing a substance has the opposite effect, and is a tool widely used in practice. If a product is continually removed, the quotient always stays smaller than the constant and the reaction continues to proceed, until it has consumed the reactants. This is the principle by which the esterification of the previous chapter is driven to completion, distilling off the ester or removing the water as it forms; by which lime kilns remove the carbon dioxide from the decomposing limestone; by which ammonia plants condense the product. In solution the same effect is obtained when a product precipitates or escapes as a gas, as in the precipitation reactions of the chapter [Solubility and heterogeneous equilibrium](unit:chemistry-13).

The addition of a pure solid or liquid that takes part in the equilibrium does not shift it, because these substances do not appear in the expression of $Q$. Adding calcium oxide to a container in which limestone is in equilibrium with its own gaseous product leaves the pressure of carbon dioxide unchanged.

## Compressing and expanding {#pressione}

For an equilibrium between gases, a change in volume at constant temperature changes all the partial pressures in the same proportion. If the volume is halved, every partial pressure doubles. The quotient written with pressures contains a factor $p$ for each molecule of product in the numerator and for each molecule of reactant in the denominator; doubling all the pressures, $Q$ is multiplied by $2^{\Delta n}$, where $\Delta n$ is the change in the number of moles of gas in the reaction.

- If $\Delta n<0$, as in the synthesis of ammonia, $\mathrm{N_2}+3\,\mathrm{H_2}\rightleftharpoons2\,\mathrm{NH_3}$, with $\Delta n=-2$, compression makes $Q$ smaller than $K$, and the reaction proceeds towards the products, which take up fewer moles of gas.
- If $\Delta n>0$, as in the dissociation of dinitrogen tetroxide, compression makes $Q$ greater than $K$, and the reaction proceeds towards the reactants.
- If $\Delta n=0$, as in $\mathrm{N_2}+\mathrm{O_2}\rightleftharpoons2\,\mathrm{NO}$, compression leaves $Q$ unchanged, and the equilibrium does not shift.

In every case compression favours the side with fewer molecules of gas, in agreement with Le Chatelier’s principle: by reducing the number of molecules, the system softens the increase in pressure. For dinitrogen tetroxide, the previous chapter showed that at $25\,^\circ\mathrm C$ the fraction dissociated is $\alpha=\sqrt{K_p/(K_p+4P)}$: it is $0.189$ at $1\un{bar}$ of total pressure and $0.520$ at $0.10\un{bar}$.

A case that is often misleading is the addition of an inert gas, which takes no part in the reaction, such as argon. If it is added at constant volume, the total pressure increases and the partial pressures of the reacting gases stay the same: $Q$ does not change, and the equilibrium stays where it was. If it is added keeping the total pressure constant, the volume increases and the partial pressures of the reacting gases decrease: the effect is that of an expansion, which favours the side with more molecules of gas.

## Changing the temperature {#temperatura}

The disturbances seen so far leave the constant unchanged. Temperature is different: it changes the constant itself. The direction is predicted by considering heat as if it were a reactant or a product. In an exothermic reaction heat is a product; heating is equivalent to adding a product, and the equilibrium shifts towards the reactants. In an endothermic reaction heat is a reactant, and heating shifts the equilibrium towards the products.

::: legge Temperature and equilibrium constant
For an endothermic reaction ($\Delta H^\circ>0$) the equilibrium constant increases with temperature; for an exothermic reaction ($\Delta H^\circ<0$) it decreases.
:::

The dissociation of dinitrogen tetroxide is endothermic, with $\Delta H^\circ=+57.2\un{kJ}$: breaking the bond between the two $\mathrm{NO_2}$ groups requires energy. Nitrogen dioxide is a reddish-brown gas, the tetroxide is colourless; a sealed bulb containing the mixture is almost colourless in an ice bath and turns deep brown in boiling water. It is one of the most classic demonstrations of Le Chatelier’s principle.

::: figura dissociazione
{"w":660,"h":306,"items":[{"t":"axes","o":[80,250],"x":[560,""],"y":[225,""],"sx":5.2,"sy":215,"xt":[[20,"20"],[40,"40"],[60,"60"],[80,"80"],[100,"100"]],"yt":[[0.25,"0.25"],[0.5,"0.50"],[0.75,"0.75"],[1,"1.00"]]},{"t":"text","p":[96,28],"s":"fraction of N₂O₄ dissociated at 1 bar","c":"ax","size":12,"a":"start"},{"t":"text","p":[630,292],"s":"temperature (°C)","c":"ax","size":13,"a":"end"},{"t":"plot","o":[80,250],"sx":5.2,"sy":215,"pts":[[0,0.066847],[2,0.0732219],[4,0.0800922],[6,0.0874859],[8,0.0954308],[10,0.1039553],[12,0.1130878],[14,0.1228563],[16,0.1332883],[18,0.1444103],[20,0.1562475],[22,0.1688234],[24,0.1821589],[26,0.1962721],[28,0.2111773],[30,0.2268844],[32,0.2433982],[34,0.2607174],[36,0.2788339],[38,0.2977318],[40,0.3173868],[42,0.3377655],[44,0.3588245],[46,0.3805106],[48,0.4027601],[50,0.4254991],[52,0.4486441],[54,0.4721027],[56,0.4957748],[58,0.5195539],[60,0.5433293],[62,0.566988],[64,0.5904171],[66,0.6135059],[68,0.6361485],[70,0.6582462],[72,0.679709],[74,0.7004572],[76,0.720423],[78,0.7395512],[80,0.7577991],[82,0.775137],[84,0.791547],[86,0.8070229],[88,0.8215689],[90,0.8351981],[92,0.8479316],[94,0.8597969],[96,0.8708268],[98,0.8810579],[100,0.8905298]],"c":"force4","w":2.6},{"t":"circle","p":[80,235.6,4.5],"c":"force2"},{"t":"text","p":[88,227.6],"s":"0.07","c":"ax","size":11,"a":"start"},{"t":"circle","p":[210,209.3,4.5],"c":"force2"},{"t":"text","p":[218,221.3],"s":"0.19","c":"ax","size":11,"a":"start"},{"t":"circle","p":[340,158.5,4.5],"c":"force2"},{"t":"text","p":[348,170.5],"s":"0.43","c":"ax","size":11,"a":"start"},{"t":"circle","p":[600,58.5,4.5],"c":"force2"},{"t":"text","p":[608,70.5],"s":"0.89","c":"ax","size":11,"a":"start"},{"t":"text","p":[366,67.2],"s":"more NO₂: browner gas","c":"force4","size":12,"a":"end"}]}
---
Fraction of dinitrogen tetroxide dissociated into nitrogen dioxide, at a total pressure of $1\un{bar}$, as a function of temperature. The values are estimated from the constant at $25\,^\circ\mathrm C$ with the van ’t Hoff equation, assuming constant $\Delta H^\circ$. The brown colour of the mixture deepens at higher temperatures.
:::

The synthesis of ammonia is instead exothermic, with $\Delta H^\circ=-92.2\un{kJ}$ at $25\,^\circ\mathrm C$, and its constant decreases rapidly on heating. With pressures in atmospheres, the constant $K_p$ of the reaction $\mathrm{N_2}+3\,\mathrm{H_2}\rightleftharpoons2\,\mathrm{NH_3}$ measured at high temperature is:

- $4.34\times10^{-3}$ at $300\,^\circ\mathrm C$;
- $1.64\times10^{-4}$ at $400\,^\circ\mathrm C$;
- $4.51\times10^{-5}$ at $450\,^\circ\mathrm C$;
- $1.45\times10^{-5}$ at $500\,^\circ\mathrm C$;
- $5.38\times10^{-6}$ at $550\,^\circ\mathrm C$;
- $2.25\times10^{-6}$ at $600\,^\circ\mathrm C$.

Over three hundred degrees the constant decreases more than a thousandfold.

## The van ’t Hoff equation {#van-t-hoff}

The dependence of the constant on temperature follows from the relation between standard Gibbs energy and constant. Combining $\Delta G^\circ=-RT\ln K$ with $\Delta G^\circ=\Delta H^\circ-T\Delta S^\circ$ we obtain

$$\ln K=-\frac{\Delta H^\circ}{R}\cdot\frac1T+\frac{\Delta S^\circ}{R}.$$

If $\Delta H^\circ$ and $\Delta S^\circ$ vary little over the temperature interval considered, the graph of $\ln K$ as a function of $1/T$ is a straight line with slope $-\Delta H^\circ/R$ and intercept $\Delta S^\circ/R$. Writing the equation at two temperatures and subtracting, the entropy cancels.

::: legge Van ’t Hoff equation
If $K_1$ and $K_2$ are the equilibrium constants at the temperatures $T_1$ and $T_2$,
$$\ln\frac{K_2}{K_1}=-\frac{\Delta H^\circ}{R}\left(\frac1{T_2}-\frac1{T_1}\right).$$
:::

The form is identical to that of the Arrhenius equation of the chapter [Temperature and activation](unit:chemistry-18), with the enthalpy of reaction in place of the activation energy. There is a reason for the resemblance: the equilibrium constant is the ratio between the rate constants of the forward and reverse reactions, and the difference between the two activation energies is precisely the enthalpy of reaction.

::: esempio Dinitrogen tetroxide at 50 °C
At $25\,^\circ\mathrm C$ the dissociation of the tetroxide has $K_p=0.148$ and $\Delta H^\circ=+57.2\un{kJ}$. Estimate the constant at $50\,^\circ\mathrm C$ and the fraction dissociated at $1\un{bar}$.

$$\ln\frac{K_2}{0.148}=-\frac{57{,}200}{8.314}\left(\frac1{323.15}-\frac1{298.15}\right)=1.785,$$

so $K_2=0.148\times e^{1.785}\simeq0.88$. Twenty-five degrees more multiply the constant by about six. The fraction dissociated rises from $0.19$ to $\sqrt{0.88/4.88}\simeq0.43$.
:::

::: figura vanthoff
{"w":640,"h":306,"items":[{"t":"axes","o":[80,250],"x":[340,""],"y":[215,""],"sx":420,"sy":15.5,"xt":[[0.2,"1.2"],[0.4,"1.4"],[0.6,"1.6"]],"yt":[[0.5,"−14"],[2.5,"−12"],[4.5,"−10"],[6.5,"−8"],[8.5,"−6"]]},{"t":"text","p":[40,28],"s":"ln Kₚ","c":"ax","size":12,"a":"start"},{"t":"text","p":[420,292],"s":"1000/T (1/K)","c":"ax","size":13,"a":"end"},{"t":"plot","o":[80,250],"sx":420,"sy":15.5,"pts":[[0.12,1.1725231],[0.77,9.3776111]],"c":"force3","w":1.6,"dash":true},{"t":"circle","p":[392.8,109.6,5],"c":"force2"},{"t":"text","p":[400.8,125.6],"s":"300 °C","c":"ax","size":11,"a":"start"},{"t":"circle","p":[283.9,160.3,5],"c":"force2"},{"t":"text","p":[291.9,176.3],"s":"400 °C","c":"ax","size":11,"a":"start"},{"t":"circle","p":[240.8,180.4,5],"c":"force2"},{"t":"text","p":[248.8,196.4],"s":"450 °C","c":"ax","size":11,"a":"start"},{"t":"circle","p":[203.2,197.9,5],"c":"force2"},{"t":"text","p":[211.2,213.9],"s":"500 °C","c":"ax","size":11,"a":"start"},{"t":"circle","p":[170.2,213.3,5],"c":"force2"},{"t":"text","p":[178.2,229.3],"s":"550 °C","c":"ax","size":11,"a":"start"},{"t":"circle","p":[141,226.8,5],"c":"force2"},{"t":"text","p":[149,242.8],"s":"600 °C","c":"ax","size":11,"a":"start"},{"t":"text","p":[440,200],"s":"slope = −ΔH°/R","c":"force3","size":12,"a":"start"},{"t":"text","p":[440,222],"s":"ΔH° ≈ −105 kJ","c":"force3","size":12,"a":"start"}]}
---
Van ’t Hoff plot for the synthesis of ammonia, with the constants measured between $300$ and $600\,^\circ\mathrm C$ (pressures in atmospheres). The points lie almost on a straight line of positive slope, as expected for an exothermic reaction; the slope corresponds to $\Delta H^\circ\simeq-105\un{kJ}$.
:::

The value derived from the graph, about $-105\un{kJ}$, is more negative than the value at $25\,^\circ\mathrm C$, $-92.2\un{kJ}$. The difference is real: the enthalpy of reaction changes with temperature, because the heat capacities of the reactants and products are different. The thermodynamic tables give, at $700\un{K}$, an enthalpy of formation of ammonia of $-52.6\un{kJ/mol}$, that is, $-105.2\un{kJ}$ for the reaction written with two moles, in excellent agreement with the graph. The approximation of constant $\Delta H^\circ$ works well over intervals of a few tens of degrees; over intervals of hundreds of degrees it is better to use data measured at the temperature of interest.

## What leaves the equilibrium where it is {#invarianti}

Some changes, important at first sight, do not shift the equilibrium.

- **A catalyst.** It lowers to the same extent the barriers of the forward reaction and of the reverse one; the system reaches equilibrium sooner, in the same position.
- **An inert gas added at constant volume.** The partial pressures of the reacting gases stay the same.
- **An extra amount of a pure solid or liquid** that takes part in the equilibrium, provided that some of it is left.
- **A change in volume when $\Delta n=0$.**

The constant, for its part, depends only on temperature. The concentrations at equilibrium change every time the amounts or the volume change; the constant stays the same as long as the temperature stays the same.

::: approfondimento When the principle misleads
Le Chatelier’s principle is a qualitative rule, and in some special cases it is wrong. The best-known example concerns the synthesis of ammonia itself. Consider at $450\,^\circ\mathrm C$ and $200\un{atm}$ a mixture at equilibrium that is very rich in nitrogen: $6.88\un{mol}$ of nitrogen, $0.646\un{mol}$ of hydrogen and $0.236\un{mol}$ of ammonia, that is, $88.6\%$ nitrogen. We add $0.50\un{mol}$ of nitrogen while keeping the total pressure constant. The principle would suggest that more ammonia forms. The calculation of the quotient says the opposite: the addition increases the total number of moles and decreases the mole fractions of hydrogen and ammonia, and the quotient goes from $4.51\times10^{-5}$ to $4.76\times10^{-5}$, above the constant. A small part of the ammonia decomposes. It can be shown that, for this reaction at constant pressure, the addition of nitrogen shifts the equilibrium towards the reactants whenever the mole fraction of nitrogen exceeds $1/2$. The comparison between $Q$ and $K$ always gives the right answer; the principle almost always gives it.
:::

## The synthesis of ammonia {#haber}

The reaction

$$\mathrm{N_2(g)}+3\,\mathrm{H_2(g)}\rightleftharpoons2\,\mathrm{NH_3(g)},\qquad\Delta H^\circ=-92.2\un{kJ},\quad\Delta S^\circ=-198.7\un{J/K},$$

is an almost perfect example of the compromises between equilibrium and rate. At $25\,^\circ\mathrm C$ its standard Gibbs energy is $-32.9\un{kJ}$ and the constant about $6\times10^5$: the equilibrium is shifted clearly towards ammonia. At that temperature, however, the reaction is too slow to be observed, even with a catalyst, because the triple bond of nitrogen, with an energy of $945\un{kJ/mol}$, must be broken and the barrier is extremely high. To have useful rates we must heat, and on heating the constant collapses. With the enthalpy and entropy at $25\,^\circ\mathrm C$ the constant is $1$ at around $190\,^\circ\mathrm C$; at $450\,^\circ\mathrm C$ it has already fallen to $4.5\times10^{-5}$.

The industrial choices follow from this tension.

- **Temperature.** The process works between about $400$ and $500\,^\circ\mathrm C$, the lowest temperature at which the catalyst makes the reaction fast enough. A higher temperature would give greater rates and too little ammonia at equilibrium; a lower one, the opposite.
- **Pressure.** Since the reaction reduces the number of moles of gas from four to two, compression shifts the equilibrium towards ammonia. The plants typically work between $150$ and $300\un{atm}$; greater pressures would increase the yield, with rising costs for the compressors and the steel vessels.
- **Catalyst.** An iron-based catalyst, with small additions of oxides of aluminium, potassium and calcium that improve its activity and its duration, lowers the barrier. It leaves the constant unchanged and makes it possible to work at temperatures where the constant is still acceptable.
- **Removal of the product.** The gas leaving the reactor is cooled: ammonia, which liquefies much more easily than nitrogen and hydrogen, condenses and separates. The unreacted gases return to the reactor.

::: figura resa
{"w":680,"h":306,"items":[{"t":"axes","o":[80,250],"x":[560,""],"y":[215,""],"sx":1.35,"sy":4.2,"xt":[[100,"100"],[200,"200"],[300,"300"],[400,"400"]],"yt":[[10,"10"],[20,"20"],[30,"30"],[40,"40"]]},{"t":"text","p":[40,28],"s":"ammonia at equilibrium (%)","c":"ax","size":12,"a":"start"},{"t":"text","p":[630,292],"s":"pressure (atm)","c":"ax","size":13,"a":"end"},{"t":"plot","o":[80,250],"sx":1.35,"sy":4.2,"pts":[[1,0.4124713],[10,3.845256],[20,7.1681607],[30,10.086773],[40,12.6834398],[50,15.0178882],[60,17.1348112],[70,19.0685153],[80,20.8458997],[90,22.4884386],[100,24.0135421],[110,25.4355156],[120,26.7662531],[130,28.015746],[140,29.1924666],[150,30.3036579],[160,31.3555591],[170,32.3535814],[180,33.3024464],[190,34.2062979],[200,35.0687912],[210,35.8931664],[220,36.6823081],[230,37.4387953],[240,38.1649421],[250,38.8628329],[260,39.5343508],[270,40.1812031],[280,40.8049416],[290,41.4069812],[300,41.9886149],[310,42.5510274],[320,43.0953067],[330,43.6224542],[340,44.1333936],[350,44.6289782],[360,45.1099984],[370,45.5771871],[380,46.0312253],[390,46.4727469],[400,46.9023427]],"c":"force2","w":2.4},{"t":"text","p":[626,57],"s":"400 °C","c":"force2","size":12,"a":"start"},{"t":"plot","o":[80,250],"sx":1.35,"sy":4.2,"pts":[[1,0.2171511],[10,2.0907293],[20,4.0184254],[30,5.8052963],[40,7.4693289],[50,9.0252964],[60,10.4854815],[70,11.8602069],[80,13.1582304],[90,14.3870463],[100,15.5531165],[110,16.6620513],[120,17.7187528],[130,18.7275282],[140,19.6921825],[150,20.6160931],[160,21.5022712],[170,22.3534127],[180,23.1719405],[190,23.9600397],[200,24.7196881],[210,25.4526806],[220,26.1606518],[230,26.8450937],[240,27.507372],[250,28.1487399],[260,28.7703498],[270,29.3732639],[280,29.9584633],[290,30.5268559],[300,31.0792833],[310,31.6165274],[320,32.1393154],[330,32.6483253],[340,33.1441895],[350,33.6274994],[360,34.0988085],[370,34.5586355],[380,35.0074672],[390,35.4457612],[400,35.8739477]],"c":"force3","w":2.4},{"t":"text","p":[626,103.3],"s":"450 °C","c":"force3","size":12,"a":"start"},{"t":"plot","o":[80,250],"sx":1.35,"sy":4.2,"pts":[[1,0.1233598],[10,1.2069755],[20,2.3580281],[30,3.4578124],[40,4.5104283],[50,5.5195061],[60,6.4882755],[70,7.4196229],[80,8.316138],[90,9.1801534],[100,10.0137776],[110,10.8189226],[120,11.5973278],[130,12.3505798],[140,13.0801303],[150,13.7873103],[160,14.4733436],[170,15.1393577],[180,15.7863939],[190,16.4154154],[200,17.0273154],[210,17.6229232],[220,18.2030105],[230,18.7682966],[240,19.3194525],[250,19.8571059],[260,20.3818442],[270,20.894218],[280,21.3947443],[290,21.8839091],[300,22.3621696],[310,22.8299565],[320,23.2876763],[330,23.7357126],[340,24.174428],[350,24.6041658],[360,25.025251],[370,25.4379916],[380,25.84268],[390,26.2395938],[400,26.6289968]],"c":"force4","w":2.4},{"t":"text","p":[626,142.2],"s":"500 °C","c":"force4","size":12,"a":"start"},{"t":"plot","o":[80,250],"sx":1.35,"sy":4.2,"pts":[[200,0],[200,24.7196881]],"c":"muted","w":1,"dash":true},{"t":"circle","p":[350,146.2,5],"c":"force"},{"t":"text","p":[342,136.2],"s":"typical conditions","c":"ax","size":11,"a":"end"}]}
---
Percentage of ammonia at equilibrium for a mixture of nitrogen and hydrogen in the ratio $1:3$, as a function of pressure, at three temperatures. The curves are calculated with the measured constants and the ideal gas model; at the highest pressures the real values are a few percentage points higher. The dot marks typical conditions of a plant, $450\,^\circ\mathrm C$ and $200\un{atm}$, with about $25\%$ ammonia at equilibrium.
:::

In a single passage through the reactor the mixture does not even reach equilibrium, and only a fraction around $15\%$ of the gases is converted into ammonia. The problem is solved by recycling the gases left unchanged. By passing over the catalyst many times, almost all the nitrogen and hydrogen fed in end up being transformed, and the overall conversion exceeds $95\%$. A small part of the recycle gas is discharged at every turn, to prevent the build-up of the argon and methane present as impurities.

::: figura ciclo
{"w":660,"h":260,"items":[{"t":"rect","p":[30,90,120,64],"c":"body","r":6},{"t":"poly","pts":[[30,90],[150,90],[150,154],[30,154]],"close":true,"c":"force2","w":1.6},{"t":"text","p":[90,118],"s":"compressor","c":"ax","size":13},{"t":"text","p":[90,136],"s":"up to ~200 atm","c":"muted","size":11},{"t":"rect","p":[220,90,150,64],"c":"body","r":6},{"t":"poly","pts":[[220,90],[370,90],[370,154],[220,154]],"close":true,"c":"force","w":1.6},{"t":"text","p":[295,118],"s":"reactor","c":"ax","size":13},{"t":"text","p":[295,136],"s":"iron, 400–500 °C","c":"muted","size":11},{"t":"rect","p":[440,90,150,64],"c":"body","r":6},{"t":"poly","pts":[[440,90],[590,90],[590,154],[440,154]],"close":true,"c":"force2","w":1.6},{"t":"text","p":[515,118],"s":"capacitor","c":"ax","size":13},{"t":"text","p":[515,136],"s":"cooling","c":"muted","size":11},{"t":"text","p":[24,62],"s":"N₂ + 3 H₂","c":"force3","size":13,"a":"start"},{"t":"arrow","p":[52,68,60,88],"c":"force3","w":2,"head":8},{"t":"arrow","p":[152,122,218,122],"c":"ax","w":2,"head":9},{"t":"arrow","p":[372,122,438,122],"c":"ax","w":2,"head":9},{"t":"text","p":[405,112],"s":"~15% NH₃","c":"muted","size":11},{"t":"arrow","p":[515,156,515,214],"c":"force4","w":2.2,"head":9},{"t":"text","p":[525,236],"s":"liquid ammonia","c":"force4","size":13,"a":"start"},{"t":"poly","pts":[[590,122],[630,122],[630,40],[120,40],[120,60]],"c":"force3","w":1.8,"dash":true},{"t":"arrow","p":[120,58,120,88],"c":"force3","w":1.8,"head":8},{"t":"text","p":[360,32],"s":"unreacted gases recycled","c":"force3","size":12}]}
---
Diagram of the synthesis cycle of ammonia. The mixture of nitrogen and hydrogen is compressed, goes through the reactor with the catalyst and is cooled in the condenser, where the ammonia separates in the liquid state; the unreacted gases return to the compressor together with the fresh mixture.
:::

Today almost all the hydrogen is obtained from methane, by reaction with steam; the nitrogen from the air. According to the International Energy Agency, the production of ammonia absorbs about $2\%$ of the final energy consumption of the world. In 2024, according to the United States Geological Survey, world production reached about $150$ million tonnes of nitrogen, that is, about $180$ million tonnes of ammonia, most of it for fertilisers. Research on “green” ammonia, with hydrogen produced by the electrolysis of water with renewable energy, seeks to reduce the carbon dioxide emissions linked to the process.

## Sulfur trioxide and sulfuric acid {#contatto}

Sulfuric acid is the chemical compound produced in the largest amount in the world, and almost all of it is obtained by the **contact process**. Sulfur, burned in air, gives sulfur dioxide; this is oxidised to sulfur trioxide,

$$2\,\mathrm{SO_2(g)}+\mathrm{O_2(g)}\rightleftharpoons2\,\mathrm{SO_3(g)},\qquad\Delta H^\circ=-197.8\un{kJ},$$

and the trioxide, absorbed in concentrated sulfuric acid, is transformed into acid. This reaction too is exothermic and reduces the number of moles of gas, like the synthesis of ammonia; the industrial choices are, however, different, because the constant is much larger. With the standard enthalpy and entropy, $\Delta S^\circ=-187.9\un{J/K}$, assumed constant, at $450\,^\circ\mathrm C$ we estimate $\Delta G^\circ\simeq-62\un{kJ}$ and $K_p\simeq3\times10^4$. A mixture with $10\%$ sulfur dioxide and $11\%$ oxygen, the rest nitrogen, at $1\un{bar}$ is converted at equilibrium by about $98\%$. Compression is superfluous, and the plants work at pressures just above atmospheric pressure, between $400$ and $600\,^\circ\mathrm C$, with a catalyst based on vanadium pentoxide that makes the reaction fast enough.

To exceed a conversion of $99.5\%$, as required by the limits on sulfur dioxide emissions, Le Chatelier’s principle is used once more. The gas goes through several layers of catalyst, cooling between one layer and the next because the exothermic reaction heats it and would shift the equilibrium towards the reactants; then the trioxide already formed is absorbed, and the residual gas, freed from the product, returns to the catalyst. In this second passage the reaction quotient is again much smaller than the constant, and almost all the sulfur dioxide left is transformed. The technique, known as double absorption, is today the standard of the plants.

::: quotidiano At high altitude
The haemoglobin of red blood cells carries oxygen by binding it reversibly, according to an equilibrium that can be sketched as $\mathrm{Hb}+\mathrm{O_2}\rightleftharpoons\mathrm{HbO_2}$. In the lungs the pressure of oxygen is high and the equilibrium shifts towards oxygenated haemoglobin; in the tissues, where oxygen is consumed, the equilibrium shifts to the left and oxygen is released. High in the mountains the air pressure decreases, and with it the partial pressure of oxygen: at about $5500\un{m}$ it is half that at sea level. Less oxygen in the lungs means less oxygenated haemoglobin, and the shortness of breath of mountaineers. Over weeks spent at altitude the body responds by producing more red blood cells: the amount of haemoglobin increases, and with it the amount of oxygen bound, as Le Chatelier’s principle would have it. Carbon monoxide is dangerous for the opposite reason: it binds to haemoglobin much more strongly than oxygen, about two hundred times more, and takes it away from transport. The treatment consists in having the patient breathe pure oxygen, sometimes in a hyperbaric chamber, to shift the equilibrium towards oxygenated haemoglobin and release the monoxide.
:::

::: storia Le Chatelier, Haber and Bosch
Henry Louis Le Chatelier, a French chemist and mining engineer, stated his principle in 1884, in a note to the Academy of Sciences; the German physicist Karl Ferdinand Braun gave a similar formulation of it in 1887, and the principle is sometimes named after both Le Chatelier and Braun. In the same period van ’t Hoff was deriving from thermodynamics the dependence of the constants on temperature. At the beginning of the twentieth century the sodium nitrate of Chile was a strategic resource, so much so that possession of the deposits had been one of the causes of the War of the Pacific between Chile, Peru and Bolivia (1879–1884). In 1909 Fritz Haber, with his co-worker Robert Le Rossignol, demonstrated in Karlsruhe a laboratory apparatus that produced ammonia from nitrogen and hydrogen, at the rate of about a glass an hour, using an osmium catalyst at high pressure. The company BASF entrusted Carl Bosch with the task of turning it into an industrial plant: this needed steel reactors able to withstand hot hydrogen at high pressure, and an inexpensive catalyst, which Alwin Mittasch found in iron with small additions of other oxides after thousands of tests. The first plant started operating at Oppau in 1913. Haber received the Nobel Prize in Chemistry in 1918, Bosch in 1931. The figure of Haber remains controversial: during the First World War he directed the German chemical weapons programme and organised the first attack with chlorine, at Ypres in 1915.
:::

## Common mistakes {#errori}

::: errore Adding a reactant changes the constant
Adding a reactant changes the reaction quotient; the constant stays the same. The system evolves until the quotient is once again equal to the constant, with equilibrium concentrations different from the initial ones.
:::

::: errore The equilibrium cancels the disturbance completely
The compensation is always partial. On adding nitrogen dioxide to the equilibrium with the tetroxide, part of the dioxide dimerises, and at the new equilibrium its concentration stays higher than before.
:::

::: errore Pressure always shifts the equilibrium
Compression shifts the equilibrium only if the reaction changes the number of moles of gas. If $\Delta n=0$, or if the increase in pressure is due to an inert gas added at constant volume, the equilibrium stays where it was.
:::

::: errore Heating always favours the products
Heating favours endothermic reactions. For an exothermic reaction, such as the synthesis of ammonia, a high temperature reduces the constant and the yield at equilibrium; it is used to increase the rate, accepting a smaller yield.
:::

::: errore The catalyst increases the yield
The catalyst shortens the time needed to reach equilibrium and leaves its composition unchanged. In the synthesis of ammonia it makes it possible to work at a lower temperature, and it is by this indirect route that it improves the yield.
:::

## Summary {#sintesi}

::: sintesi What to take with you
- A system at equilibrium that is disturbed reacts so as to oppose the disturbance in part (Le Chatelier’s principle).
- Adding or removing substances and changing the volume alters $Q$ and leaves $K$ unchanged; the reaction proceeds until $Q=K$.
- Removing a product drives the reaction towards completion.
- Compressing a gas mixture favours the side with fewer moles of gas; with $\Delta n=0$ pressure has no effect; an inert gas at constant volume has no effect.
- Temperature changes $K$: it increases it for endothermic reactions and decreases it for exothermic ones.
- Van ’t Hoff equation: $\ln(K_2/K_1)=-(\Delta H^\circ/R)(1/T_2-1/T_1)$.
- Catalysts make the system reach equilibrium sooner without shifting it.
- In the synthesis of ammonia temperature, pressure, catalyst, removal of the product and recycling are a compromise between yield at equilibrium and rate.
:::

## Glossary {#glossario}

- **Disturbance**: change in a condition of a system at equilibrium, such as a concentration, the volume or the temperature.
- **Le Chatelier’s principle**: a system at equilibrium that is disturbed evolves in the direction that partly opposes the disturbance.
- **Shift of the equilibrium**: change in the equilibrium composition following a disturbance; it is said to be to the right if products form, to the left if reactants form.
- **Change in the number of moles of gas** ($\Delta n$): difference between the sum of the coefficients of the gaseous products and that of the gaseous reactants.
- **Inert gas**: gas present in the mixture that takes no part in the reaction.
- **Van ’t Hoff equation**: relation between the equilibrium constants at two temperatures and the standard enthalpy of reaction.
- **Van ’t Hoff plot**: graph of $\ln K$ as a function of $1/T$, with slope $-\Delta H^\circ/R$.
- **Haber–Bosch process**: industrial synthesis of ammonia from nitrogen and hydrogen on an iron catalyst, at high temperature and high pressure.
- **Recycling**: return to the reactor of the reactants that did not react in one passage.
- **Purge**: discharge of a small part of the recycle gas, to prevent the build-up of inert impurities.

## Exercises {#esercizi}

The exercises are divided into three levels. Where needed use $R=8.314\un{J/(mol\,K)}$ and the data in the text; for the synthesis of ammonia the pressures are in atmospheres.

::: esercizio Qualitative predictions [base]
For the equilibrium $2\,\mathrm{SO_2(g)}+\mathrm{O_2(g)}\rightleftharpoons2\,\mathrm{SO_3(g)}$, with $\Delta H^\circ=-197.8\un{kJ}$, predict the effect on the amount of sulfur trioxide at equilibrium of: (a) adding oxygen; (b) removing trioxide; (c) compressing the mixture; (d) raising the temperature; (e) adding a catalyst; (f) adding argon at constant volume.
>>> soluzione
(a) it increases; (b) the reaction forms more trioxide, although the amount present stays smaller than before the removal; (c) it increases, because the reaction goes from three to two moles of gas; (d) it decreases, because the reaction is exothermic; (e) no effect on the equilibrium; (f) no effect, because the partial pressures stay the same.
:::

::: esercizio Which equilibria feel the pressure [base]
State for each equilibrium the effect of a compression: $\mathrm{N_2}+\mathrm{O_2}\rightleftharpoons2\,\mathrm{NO}$; $\mathrm{CaCO_3(s)}\rightleftharpoons\mathrm{CaO(s)}+\mathrm{CO_2(g)}$; $\mathrm{C(s)}+\mathrm{H_2O(g)}\rightleftharpoons\mathrm{CO(g)}+\mathrm{H_2(g)}$; $\mathrm{N_2}+3\,\mathrm{H_2}\rightleftharpoons2\,\mathrm{NH_3}$.
>>> soluzione
For nitrogen monoxide $\Delta n=0$: no effect. For the decomposition of limestone $\Delta n=+1$ (only the gases count): compression favours the carbonate. For the reaction of carbon with steam $\Delta n=+1$: it favours the reactants. For ammonia $\Delta n=-2$: it favours ammonia.
:::

::: esercizio Endothermic or exothermic [base]
The constant of a reaction is $0.148$ at $25\,^\circ\mathrm C$ and $0.88$ at $50\,^\circ\mathrm C$. Is the reaction endothermic or exothermic? How will the constant change at $0\,^\circ\mathrm C$?
>>> soluzione
The constant increases with temperature: the reaction is endothermic. At $0\,^\circ\mathrm C$ the constant will be smaller than $0.148$.
:::

::: esercizio The extra solid [base]
In a closed container calcium carbonate is in equilibrium with calcium oxide and carbon dioxide. What happens to the pressure of the gas if (a) more calcium oxide is added; (b) part of the gas is drawn off; (c) the volume of the container is halved at constant temperature?
>>> soluzione
(a) Nothing: the solid does not appear in the constant. (b) More carbonate decomposes until the pressure returns to the equilibrium value. (c) Immediately after the compression the pressure doubles; then part of the gas recombines with the oxide, until the pressure returns to the equilibrium value. In all cases, as long as both solids are left, the final pressure is $K_p$.
:::

::: esercizio The quotient after a compression [base]
At $25\,^\circ\mathrm C$ and $1\un{bar}$ a mixture at equilibrium contains nitrogen dioxide at $0.318\un{bar}$ and tetroxide at $0.682\un{bar}$ ($K_p=0.148$). The volume is halved. Calculate the quotient immediately after the compression and say in which direction the mixture evolves.
>>> soluzione
The partial pressures double, to $0.636$ and $1.364\un{bar}$, and $Q=0.636^2/1.364\simeq0.297$, twice $K_p$. Since $Q>K_p$, part of the dioxide dimerises, reducing the number of molecules of gas.
:::

::: esercizio Adding tetroxide [medio]
To the equilibrium at $25\,^\circ\mathrm C$ with $[\mathrm{N_2O_4}]=0.0330\un{M}$ and $[\mathrm{NO_2}]=0.0140\un{M}$ ($K_c=5.99\times10^{-3}$) we add $0.0100\un{mol/L}$ of tetroxide. Calculate the new equilibrium composition.
>>> soluzione
Immediately after the addition $Q=0.0140^2/0.0430=4.6\times10^{-3}$, smaller than $K_c$: more tetroxide dissociates. With $y$ moles per litre dissociated,
$$\frac{(0.0140+2y)^2}{0.0430-y}=5.99\times10^{-3},$$
with solution $y\simeq9.3\times10^{-4}\un{M}$. At equilibrium $[\mathrm{N_2O_4}]\simeq0.0421\un{M}$ and $[\mathrm{NO_2}]\simeq0.0159\un{M}$.
:::

::: esercizio Tetroxide in ice [medio]
With the van ’t Hoff equation, $K_p=0.148$ at $25\,^\circ\mathrm C$ and $\Delta H^\circ=+57.2\un{kJ}$, estimate the dissociation constant of dinitrogen tetroxide at $0\,^\circ\mathrm C$ and the fraction dissociated at $1\un{bar}$.
>>> soluzione
$$\ln\frac{K_2}{0.148}=-\frac{57{,}200}{8.314}\left(\frac1{273.15}-\frac1{298.15}\right)=-2.11,$$
so $K_2\simeq0.148\times e^{-2.11}\simeq0.018$. The fraction dissociated is $\sqrt{0.018/4.018}\simeq0.067$: less than $7\%$, and the gas looks almost colourless.
:::

::: esercizio Enthalpy from two constants [medio]
With the constants of the synthesis of ammonia at $400$ and $500\,^\circ\mathrm C$, $1.64\times10^{-4}$ and $1.45\times10^{-5}$, calculate the enthalpy of reaction in that temperature interval.
>>> soluzione
$$\Delta H^\circ=-\frac{R\ln(K_2/K_1)}{1/T_2-1/T_1}=-\frac{8.314\times\ln(1.45\times10^{-5}/1.64\times10^{-4})}{1/773.15-1/673.15}.$$
The numerator is $8.314\times(-2.426)=-20.17\un{J/(mol\,K)}$, the denominator $-1.921\times10^{-4}\un{K^{-1}}$, and $\Delta H^\circ\simeq-1.05\times10^5\un{J}=-105\un{kJ}$.
:::

::: esercizio Dissociation at 2 bar [medio]
Calculate the fraction of dinitrogen tetroxide dissociated at $25\,^\circ\mathrm C$ and at a total pressure of $2.0\un{bar}$, with $K_p=0.148$ and $\alpha=\sqrt{K_p/(K_p+4P)}$. Compare it with the value at $1\un{bar}$.
>>> soluzione
$\alpha=\sqrt{0.148/8.148}\simeq0.135$, against $0.189$ at $1\un{bar}$. Doubling the pressure decreases the dissociation, because compression favours the side with fewer molecules of gas.
:::

::: esercizio Checking a yield [medio]
At $450\,^\circ\mathrm C$ and $200\un{atm}$ a mixture of nitrogen and hydrogen in the ratio $1:3$ reaches, in the ideal gas model, $24.7\%$ ammonia. Check that the value is compatible with $K_p=4.51\times10^{-5}$.
>>> soluzione
The rest of the mixture, $75.3\%$, is divided between nitrogen and hydrogen in the ratio $1:3$: the mole fractions are $0.188$ and $0.565$. The partial pressures are these fractions multiplied by $200\un{atm}$, and
$$K_p=\frac{0.247^2}{0.188\times0.565^3\times200^2}\simeq4.5\times10^{-5}.$$
The value coincides with the constant.
:::

::: esercizio Where the constant is one [avanzato]
With $\Delta H^\circ=-92.2\un{kJ}$ and $\Delta S^\circ=-198.7\un{J/K}$, assumed constant, estimate the temperature at which the constant of the synthesis of ammonia is $1$. Why do the plants work at much higher temperatures?
>>> soluzione
The constant is $1$ when $\Delta G^\circ=0$, that is, at $T=\Delta H^\circ/\Delta S^\circ$. The ratio is $92{,}200/198.7\simeq464\un{K}$, about $190\,^\circ\mathrm C$. Below this temperature the equilibrium favours ammonia, though the reaction is too slow even with the catalyst; the plants choose the lowest temperature compatible with a useful rate, and compensate for the unfavourable constant with pressure and recycling.
:::

::: esercizio The principle put to the test [avanzato]
Check the numbers in the box on the limits of the principle: a mixture at $450\,^\circ\mathrm C$ and $200\un{atm}$ contains $6.88\un{mol}$ of nitrogen, $0.646$ of hydrogen and $0.236$ of ammonia. Calculate the quotient before and after the addition of $0.50\un{mol}$ of nitrogen at constant pressure.
>>> soluzione
Before: the total moles are $7.762$, the mole fractions $0.886$, $0.0832$ and $0.0304$, and
$$Q=\frac{0.0304^2}{0.886\times0.0832^3\times200^2}\simeq4.5\times10^{-5},$$
equal to the constant. After: the total moles are $8.262$, the mole fractions $0.893$, $0.0782$ and $0.0286$, and $Q\simeq4.8\times10^{-5}$, greater than the constant: part of the ammonia decomposes. The addition of nitrogen has diluted hydrogen and ammonia more than it has increased the fraction of nitrogen itself, which was already close to one.
:::

::: esercizio Half dissociated [avanzato]
At what temperature is dinitrogen tetroxide half dissociated at a total pressure of $1\un{bar}$? Use $K_p=0.148$ at $25\,^\circ\mathrm C$ and $\Delta H^\circ=+57.2\un{kJ}$.
>>> soluzione
With $\alpha=0.5$, $K_p=4\alpha^2P/(1-\alpha^2)=1/0.75\simeq1.33$. From the van ’t Hoff equation,
$$\frac1{T_2}=\frac1{298.15}-\frac{8.314\ln(1.33/0.148)}{57{,}200},$$
from which $T_2\simeq330\un{K}$, about $56\,^\circ\mathrm C$.
:::

::: esercizio Recycling [avanzato]
In a synthesis cycle of ammonia each passage through the reactor converts $15\%$ of the gas that enters it. The unreacted gas returns to the reactor, except for $0.5\%$ that is discharged at every turn. Calculate, in the steady state, the ratio between the gas entering the reactor and the fresh mixture, and the overall conversion. Repeat with a discharge of $2\%$.
>>> soluzione
Let $F$ be the fresh flow rate and $E$ that entering the reactor. The recycled gas is $0.995\times0.85\,E=0.846\,E$, and $E=F+0.846\,E$, so $E=F/0.154\simeq6.5\,F$. The amount converted is $0.15\,E\simeq0.97\,F$: the overall conversion is about $97\%$. With a discharge of $2\%$ the recycle is $0.833\,E$, $E\simeq6.0\,F$ and the conversion falls to about $90\%$.
:::

::: esercizio Calculated and measured constants [avanzato]
Estimate the constant of the synthesis of ammonia at $450\,^\circ\mathrm C$ with $\Delta H^\circ=-92.2\un{kJ}$ and $\Delta S^\circ=-198.7\un{J/K}$, assumed constant, and compare it with the measured value, $4.51\times10^{-5}$. Where does the difference come from?
>>> soluzione
At $723.15\un{K}$ the standard Gibbs energy is $-92.2+723.15\times0.1987$, that is, about $51.5\un{kJ}$, and
$$K=\exp\!\left(-\frac{51{,}500}{8.314\times723.15}\right)\simeq1.9\times10^{-4},$$
about four times the measured value. The difference comes from the variation of $\Delta H^\circ$ and $\Delta S^\circ$ with temperature: at $450\,^\circ\mathrm C$ the reaction is more exothermic than at $25\,^\circ\mathrm C$, as the van ’t Hoff plot shows. The difference between the standard pressure of $1\un{bar}$ and the unit of $1\un{atm}$ counts much less, a few percentage points.
:::

## Sources {#fonti}

The text, figures, examples and exercises of this chapter are original; the trend in time of the figure on the disturbance is schematic, the compositions of the mixtures in the exercises are illustrative, and the ammonia yields of the figure are calculated with the ideal gas model. For the choice and order of the topics the main reference is the textbook by R. H. Petrucci, F. G. Herring, J. D. Madura and C. Bissonnette, *General Chemistry: Principles and Modern Applications*, 11th edition, Pearson Canada, Toronto, 2017, sections 15-6, 13-6 and 13-7. The numerical data come from the following sources.

1. Gas constant: CODATA 2022 recommended value.
2. Standard enthalpies, Gibbs energies of formation and entropies of $\mathrm{NO_2}$, $\mathrm{N_2O_4}$, $\mathrm{NH_3}$, $\mathrm{N_2}$, $\mathrm{H_2}$, $\mathrm{SO_2}$ and $\mathrm{SO_3}$: tables in appendix D of the textbook by Petrucci et al., consistent with the NBS tables (D. D. Wagman et al., J. Phys. Chem. Ref. Data 11, 1982, supplement 2). Bond energy of nitrogen: value used in the chapter [Covalent bonding and bond energy](unit:chemistry-07).
3. Equilibrium constants of the synthesis of ammonia between $300$ and $600\,^\circ\mathrm C$, with pressures in atmospheres: classic values from the technical literature, reported among other places in the “Haber process” entry of the English-language Wikipedia together with the conversion per passage and the overall conversion of the plants. The values agree, to within about $10\%$, with those calculated from the NIST-JANAF tables (M. W. Chase, J. Phys. Chem. Ref. Data, Monograph 9, 1998), which are also the source of the enthalpy of formation of ammonia at $700\un{K}$.
4. World production of ammonia: U.S. Geological Survey, Mineral Commodity Summaries 2025, Nitrogen (fixed), ammonia. Energy consumption: International Energy Agency, *Ammonia Technology Roadmap*, Paris, 2021. Share of the world population fed thanks to synthetic fertilisers: J. W. Erisman et al., Nature Geoscience 1 (2008) 636.
5. Atmospheric pressure at altitude: International Standard Atmosphere ISO 2533. Affinity of carbon monoxide for haemoglobin: literature of physiology and clinical toxicology.
6. For the history: H. Le Chatelier, C. R. Acad. Sci. 99 (1884) 786; F. Braun, Z. Phys. Chem. 1 (1887) 259; F. Haber, Nobel Lecture (1920); C. Bosch, Nobel Lecture (1932); V. Smil, *Enriching the Earth*, MIT Press, 2001.

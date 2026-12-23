---
id: m07
titolo: Efficiency proved
sottotitolo: Proof, in the shade of a rock arch, of the law of adiabatics starting from the first law and of the efficiency of the Carnot cycle for an ideal gas, followed by the argument that proves that every reversible engine between the same temperatures has the same efficiency, whatever the substance that makes it run
tipo: dimostrazione
livello: approfondisci
minuti: 45
luogo: raro:arco
concetti: adiabatic processes; Carnot cycle; heat engines and efficiency; second law; Clausius entropy; isothermal processes
fonti: Book of the galaxy, chapter “Thermodynamics and efficiency”, paragraphs “Four ideal processes read on the $p$–$V$ plane” and “Cycles, engines, refrigerators and heat pumps”
c-ec: (1-340/993)*100
c-rv: (993/340)^(1/(1.4-1))
---
## Beneath the arch {#arco}

The Arcus Bemi is a bridge of red rock, about thirty metres tall, carved by the wind in a sandstone ridge an hour’s rover journey from {{colonia}}. Beneath its vault is the only shade on the plain, and settlers who pass that way stop there. Tendai Moyo stops there with Fatou Ndiaye, who has asked him to prove the formula of the Carnot efficiency to her instead of telling it as a story. Tendai takes his notebook and proceeds in three steps.

## First step: the adiabatic {#adiabatica}

The first step is to derive the law of the adiabatic transformations of an ideal gas. In a small quasi-static adiabatic transformation the gas exchanges no heat, and the first law says that the variation of internal energy is equal to the work with its sign changed:

$$dU = -p\,dV.$$

For $n$ moles of ideal gas $dU = nC_{V,m}\,dT$, and the pressure is $p = nRT/V$. Substituting and dividing by $nT$:

$$C_{V,m}\,\frac{dT}{T} = -R\,\frac{dV}{V}.$$

Integrating between two states:

$$C_{V,m}\ln\frac{T_2}{T_1} = -R\ln\frac{V_2}{V_1},$$

that is $TV^{R/C_{V,m}} = \text{constant}$. Since $C_{P,m} - C_{V,m} = R$, the exponent is $R/C_{V,m} = \gamma - 1$, and the law becomes

$$T\,V^{\gamma-1} = \text{constant}.$$

Substituting $T = pV/(nR)$ we obtain the better-known form, $pV^\gamma = \text{constant}$.

## Second step: the Carnot cycle {#ciclo}

The second step is the cycle. An ideal gas goes through four reversible transformations, starting from the volume $V_1$ at temperature $T_h$.

In the first it expands isothermally to $V_2$, in contact with the hot reservoir. The internal energy stays the same, and the heat received is equal to the work done:

$$Q_h = nRT_h\ln\frac{V_2}{V_1}.$$

In the second it expands adiabatically from $V_2$ to $V_3$, and its temperature drops from $T_h$ to $T_c$. By the law of the first step, $T_h V_2^{\gamma-1} = T_c V_3^{\gamma-1}$.

In the third it is compressed isothermally from $V_3$ to $V_4$, in contact with the cold reservoir, and gives up the heat

$$Q_c = nRT_c\ln\frac{V_3}{V_4}.$$

In the fourth it is compressed adiabatically from $V_4$ to the initial volume $V_1$, and returns to temperature $T_h$: $T_c V_4^{\gamma-1} = T_h V_1^{\gamma-1}$.

Dividing the two relations of the adiabatics member by member, the temperatures cancel:

$$\left(\frac{V_2}{V_1}\right)^{\gamma-1} = \left(\frac{V_3}{V_4}\right)^{\gamma-1}, \qquad \text{that is} \qquad \frac{V_2}{V_1} = \frac{V_3}{V_4}.$$

The two logarithms in the expressions of $Q_h$ and of $Q_c$ are therefore equal, and the ratio between the heats is the ratio between the temperatures:

$$\frac{Q_c}{Q_h} = \frac{T_c}{T_h}.$$

The efficiency of the cycle is

$$\eta_C = 1 - \frac{Q_c}{Q_h} = 1 - \frac{T_c}{T_h}.$$

The same relation can be written as $Q_h/T_h = Q_c/T_c$: in the reversible cycle the entropy that the gas receives from the hot reservoir is equal to the entropy that it gives up to the cold reservoir.

## A number about the cycle {#numero}

For the engines of the power station, between 993 and 340 K, the ideal efficiency is about {{ec|0}} per cent. The first step also says how much the adiabatics have to expand to pass from one temperature to the other. With $\gamma = 1.4$, the ratio of the volumes along an adiabatic that takes the gas from 993 to 340 K is $(993/340)^{1/(\gamma-1)} \approx {{rv|0}}$. A true Carnot cycle between those temperatures would require enormous expansions, and it is one of the reasons why real engines use different cycles, like that of Stirling, which with a good regenerator reaches the same ideal efficiency with much smaller variations of volume.

## Third step: universality {#universale}

Fatou objects that the proof holds for an ideal gas. What happens with steam, or with the hydrogen of the Stirling engines, which at high pressures is not ideal?

Tendai answers with the argument that Carnot himself had sensed and that Clausius and Kelvin made rigorous. Let us suppose that there is a reversible engine $X$, made with any substance, with an efficiency greater than that of an ideal-gas Carnot engine $C$ between the same reservoirs. We make $C$ run backwards, as a refrigerator, using part of the work produced by $X$, in such a way that $C$ gives back to the hot reservoir exactly the heat that $X$ takes from it.

The hot reservoir does not change. Since $X$ is more efficient, it produces more work than $C$ consumes, and the work in excess all comes from the heat taken from the cold reservoir. The pair of machines turns into work the heat of a single reservoir, against the second law in Kelvin’s form. The engine $X$ cannot exist.

The same reasoning, with the roles exchanged, excludes a reversible engine less efficient than $C$. All reversible engines between the same two temperatures therefore have the same efficiency, $1 - T_c/T_h$, and no irreversible engine can exceed it. The formula derived for the ideal gas holds for every substance.

## The Stirling cycle {#stirling}

Fatou asks to see the cycle of the power station’s engines too. Tendai derives it with the same tools. The ideal Stirling cycle is made of two isothermals, at $T_h$ and at $T_c$, between the volumes $V_1$ and $V_2$, and of two isochorics that connect them. In the hot isothermal the gas receives $Q_h = nRT_h\ln(V_2/V_1)$; in the cold one it gives up $Q_c = nRT_c\ln(V_2/V_1)$, with the same logarithm because the extreme volumes are the same.

In the two isochorics the gas exchanges heat without doing work: in the one that cools it from $T_h$ to $T_c$ it gives up $nC_{V,m}(T_h - T_c)$, in the one that warms it it receives just as much. If that heat were taken from the reservoirs and given back to them, the efficiency would be lower than Carnot’s. The regenerator keeps it: it absorbs it during the cooling and gives it back during the warming, at temperatures that vary continuously from one end of the metal sponge to the other. With a perfect regenerator, the reservoirs exchange only $Q_h$ and $Q_c$, and the efficiency is

$$\eta = 1 - \frac{Q_c}{Q_h} = 1 - \frac{T_c}{T_h},$$

the same as Carnot’s. The real regenerator is not perfect, and part of the heat of the isochorics passes through the reservoirs all the same: it is one of the reasons why the engines of the power station stop a little below sixty per cent of the limit.

## The Clausius inequality {#disuguaglianza}

The argument about universality has a corollary that Clausius wrote in a general form. For any engine working between two reservoirs, reversible or irreversible, the efficiency stays at most that of Carnot, $1 - Q_c/Q_h \le 1 - T_c/T_h$, that is

$$\frac{Q_h}{T_h} - \frac{Q_c}{T_c} \le 0.$$

Counting the heats received as positive and those given up as negative, the relation extends to a cycle that exchanges heat with many reservoirs, at different temperatures: the sum of the heats exchanged divided by the temperatures of the reservoirs is always less than or equal to zero, and is zero only for reversible cycles. It is the Clausius inequality.

From it entropy is born. For reversible cycles the sum is zero, and this means that the sum of the $\delta Q/T$ along a reversible transformation between two states depends only on the states, and defines a state function. For real cycles the sum is negative: the engine gives up to its surroundings more entropy than it receives, and the difference is the entropy produced by its irreversibilities. A real engine, at every turn, leaves in the world a little more disorder than it finds there.

## Summary {#riassunto}

From the first law, for a quasi-static adiabatic transformation of an ideal gas, we obtain $TV^{\gamma-1} = \text{constant}$, and so $pV^\gamma = \text{constant}$. In the ideal-gas Carnot cycle the two adiabatics impose that the ratios of the volumes of the two isothermals are equal; from this follow $Q_c/Q_h = T_c/T_h$ and the efficiency $1 - T_c/T_h$. The same equality says that the entropy received from the hot reservoir is equal to that given up to the cold one. By combining a hypothetical, more efficient reversible engine with a reversed Carnot cycle we would obtain a machine that violates the second law: all reversible engines between the same temperatures have the same efficiency, whatever the substance.

## Check questions {#controllo}

::: esercizio The adiabatic of helium [base]
For helium $\gamma = 5/3$. If an adiabatic halves its volume, by how much does the absolute temperature grow?
>>> soluzione
$T_2/T_1 = (V_1/V_2)^{\gamma-1} = 2^{2/3} \approx 1.59$.
:::

::: esercizio The work of the cycle [medio]
In a Carnot cycle between 600 and 300 K the gas receives 1000 J in the hot isothermal expansion. How much heat does it give up, how much work does it produce, how much entropy does it carry?
>>> soluzione
$Q_c = 1000 \times 300/600 = 500$ J; $W = 500$ J; the entropy is $1000/600 \approx 1.67$ J/K, equal to $500/300$.
:::

::: esercizio The impossible engine [avanzato]
An inventor claims an engine that, between 500 and 300 K, receives 1000 J and produces 450 J of work. Show that the invention violates the second law.
>>> soluzione
The efficiency claimed is 0.45, greater than Carnot’s, $1 - 300/500 = 0.40$. In terms of entropy, the engine would receive $1000/500 = 2$ J/K and would give up $550/300 \approx 1.83$ J/K: the total entropy would decrease at every cycle.
:::

---
id: m01
titolo: The pump that heats
sottotitolo: Field chapter in the colony’s modules, where a hand pump heats up as it inflates a ball and the compressor of the airlock recovers the air before every outing, on the first law of thermodynamics, on the work of a gas, on internal energy as a state function and on the four elementary transformations read on the pressure–volume plane
tipo: capitolo
livello: base
minuti: 55
luogo: colonia
concetti: first law of thermodynamics; thermodynamic work; isobaric and isochoric processes; isothermal processes; adiabatic processes
fonti: Book of the galaxy, chapter “Thermodynamics and efficiency”, paragraph “First law and thermodynamic work”
c-t2: 295*3^(0.4/1.4)
c-t2c: 295*3^(0.4/1.4)-273.15
c-wib: 1e5*0.002*ln(3)
c-ws: 1e5*10*(1-pPa/1e5-pPa/1e5*ln(1e5/pPa))/1000
c-ns: 1e5*10/(8.314*295)
c-ms: 1e5*10/(8.314*295)*0.029
c-wsx: 1e5*10*(1-pPa/1e5-pPa/1e5*ln(1e5/pPa))/(1e5*10/(8.314*295)*0.029)/1000
---
## Fatou’s ball {#pallone}

In the common room of {{colonia}} Fatou Ndiaye is inflating a ball for the evening’s match with a hand pump. After about thirty strokes the pump is hot to the touch, especially near the valve. Hamid Rahimi, the heat-pump technician, passes by and asks her whether she knows why. Fatou thinks of the friction of the piston against the cylinder. Hamid answers that friction has little to do with it: what heats the pump is above all the air itself, which warms up when it is compressed.

To understand this we need two concepts that the physics of heat had left separate, heat and work, and the law that puts them into the same balance.

## Internal energy {#energia}

Every system has an internal energy $U$, the sum of the energies of its particles: the kinetic energy of their disordered motion and the potential energy of their interactions. For an ideal gas, in which interactions are negligible, the internal energy depends only on the temperature and on the quantity of gas: $U = nC_{V,m}T$.

Internal energy is a state function. Its value depends only on the state of the system, that is on its pressure, its volume and its temperature; the history by which the system got there is irrelevant. A litre of air at 22 °C and 100 kPa has the same internal energy, whether it has been warmed in the sun or compressed by a pump.

## Two ways of changing the energy {#modi}

The internal energy of a system can change in two ways. The first is heat $Q$, the energy that enters or leaves because of a difference in temperature. The second is work $W$, the energy that the system exchanges with its surroundings through forces that move its boundaries: a piston pushed, a propeller made to turn, a membrane that swells.

The [first law of thermodynamics](unit:physics-20#s-6-7) says that energy is conserved in these exchanges too. With the convention that $W$ is the work done by the system on its surroundings,

$$\Delta U = Q - W.$$

The internal energy grows by the heat received and falls by the work done. The opposite convention, in which the work done on the system is counted, is just as correct: it is enough to declare it and to keep to it to the end.

In Fatou’s pump the piston pushes the air and does work on it: the work done by the air is negative. The compression is rapid, the air has little time to give up heat to the walls, and $Q$ is almost zero. The first law then says that $\Delta U = -W > 0$: the internal energy of the air grows, and with it its temperature. The hot air then heats the cylinder.

## No energy from nothing {#perpetuo}

The first law excludes a whole family of inventions that for centuries have fascinated craftsmen and dreamers: perpetual motion machines of the first kind, capable of producing work without receiving either heat or other energy. A machine that returns every time to its initial state, completing a cycle, has at the end the same internal energy as at the beginning: $\Delta U = 0$. The work that it does in a cycle is then equal to the heat that it receives, $W = Q$, and without heat coming in the work is zero.

The law was born in the middle of the nineteenth century, when James Prescott Joule, Julius Robert Mayer and Hermann von Helmholtz showed, with different measurements and arguments, that heat and work are two forms of transfer of the same quantity, energy. Joule measured how much mechanical work is needed to warm a certain quantity of water by turning a paddle wheel immersed in it, and found the value that today we express by saying that one calorie is 4.184 joules.

## The work of a gas {#lavoro}

A gas enclosed in a cylinder by a piston, which expands by a small volume $dV$ against an external pressure $p_\text{ext}$, does a work $p_\text{ext}\,dV$. For a finite expansion the work is the sum of these contributions:

$$W = \int_{V_i}^{V_f} p_\text{ext}\,dV.$$

If the transformation is slow, quasi-static, the pressure of the gas stays at every instant equal to the external one, and the work is the area under the curve of the transformation on the pressure–volume plane. If the gas expands, the work is positive; if it is compressed, it is negative.

Work depends on the path. Two transformations that take the gas from the same initial state to the same final state may have different areas under the curve, and so different amounts of work. The heat exchanged depends on the path too. Their difference, instead, is always the same, because it is the variation of the internal energy, a state function.

## The four transformations {#trasformazioni}

For Fatou, Hamid draws the pressure–volume plane on a sheet of paper, and traces on it the four elementary transformations of an ideal gas.

The isochoric transformation takes place at constant volume, and is a vertical line. The work of the gas is zero, and all the heat received goes into internal energy: $Q = \Delta U = nC_{V,m}\Delta T$. It is what happens to the air in a cylinder left in the sun.

The isobaric transformation takes place at constant pressure, and is a horizontal line. The gas expands doing a work $W = p\,\Delta V$, and the heat received is greater than the variation of internal energy: $Q = nC_{P,m}\Delta T$. It is the transformation of a balloon that warms up slowly in the sun, with the external pressure constant.

The isothermal transformation takes place at constant temperature, and is a branch of a hyperbola, $pV = \text{constant}$. The internal energy of an ideal gas stays the same, and the heat received is equal to the work done:

$$Q = W = nRT\,\ln\frac{V_f}{V_i}.$$

A very slow compression, in a cylinder that exchanges heat well with its surroundings, comes close to an isothermal.

The adiabatic transformation takes place without exchanges of heat, $Q = 0$. All the work is done at the expense of the internal energy, or feeds it: a gas that expands adiabatically cools down, one that is compressed warms up. For an ideal gas, in a quasi-static adiabatic transformation,

$$pV^\gamma = \text{constant}, \qquad \gamma = \frac{C_{P,m}}{C_{V,m}}.$$

On the plane the adiabatic curve drops more steeply than the isothermal, because during the expansion the pressure falls both because of the increase in volume and because of the cooling.

## How much the air in the pump heats up {#conto}

Fatou uses the formulas. The air of the modules is at 295 K and 100 kPa, with $\gamma = 1.4$. In the last stroke of the pump the piston compresses it up to 300 kPa, the pressure of the ball. In an adiabatic transformation temperature and pressure are linked by $T \propto p^{(\gamma-1)/\gamma}$, and the final temperature is

$$T_2 = 295 \times 3^{0.4/1.4} \approx {{t2|0}}\ \text{K},$$

about {{t2c|0}} °C. The air that enters the ball, at the end of every stroke, is much hotter than the pump, and heats it little by little. If instead Fatou pumped very slowly, leaving the air time to give up heat to the walls, the compression would come close to an isothermal, and the pump would stay almost cold.

## The compressor of the airlock {#camera}

Hamid then takes Fatou to the main airlock, a room of ten cubic metres between the modules and the outside. Before every outing, the airlock has to be emptied down to the outside pressure, {{pBar|3}} bar. Letting the air out would be a waste: in ten cubic metres at 100 kPa and 295 K there are about {{ns|0}} moles of air, almost {{ms|0}} kilograms. A compressor draws it in and pushes it back into the modules.

The work of the compressor is considerable. Even in the ideal case of an isothermal compression, every portion of air drawn from the airlock at a pressure $p$ has to be compressed up to the 100 kPa of the modules, and the work needed grows as the airlock empties. Adding up all the contributions, Hamid finds for the whole emptying about {{ws|0}} kJ, about {{wsx|0}} kJ for every kilogram of air recovered. A real compressor, which does not work isothermally and has its losses, consumes almost twice as much. It is one of the reasons why the colony’s outings are scheduled and grouped together.

## Summary {#riassunto}

The internal energy of a system is a state function; for an ideal gas it depends only on the temperature. It can change through heat or through work, and the first law of thermodynamics, $\Delta U = Q - W$, says that energy is conserved in these exchanges. The work of a gas is the area under the curve of the transformation on the pressure–volume plane, and depends on the path. In isochoric transformations the work is zero, in isobaric ones it is $p\Delta V$, in isothermal ones the internal energy does not change and the heat equals the work, in adiabatic ones the heat is zero and $pV^\gamma$ is constant. A rapid, almost adiabatic compression warms the gas: it is the reason why Fatou’s pump gets hot.

## Check questions {#controllo}

::: esercizio The sign of the work [base]
A gas receives 500 J of heat and does 200 J of work on its surroundings. How does its internal energy change?
>>> soluzione
$\Delta U = Q - W = 500 - 200 = 300$ J: it grows by 300 J.
:::

::: esercizio The cylinder in the sun [base]
A rigid cylinder of air warms up in the sun. How much work does the air do? Where does the heat received go?
>>> soluzione
The volume does not change, and the work is zero. All the heat received increases the internal energy of the air, which warms up and rises in pressure.
:::

::: esercizio Isothermal work [medio]
Two litres of air at 100 kPa are compressed slowly, at constant temperature, to a third of the volume. How much work is needed?
>>> soluzione
The work done by the gas is $nRT\ln(V_f/V_i) = pV\ln(1/3) \approx -{{wib|0}}$ J. So an external work of about {{wib|0}} J is needed, and the gas gives up the same quantity of heat to its surroundings.
:::

::: esercizio Adiabatic and isothermal [medio]
Starting from the same state, a gas expands to twice its volume once isothermally and once adiabatically. In which case is the final pressure lower? Why?
>>> soluzione
In the adiabatic: the gas cools as it expands, and the pressure falls both because of the increase in volume and because of the decrease in temperature. In the isothermal the pressure is only halved.
:::

---
id: m01
titolo: The kitchen at twenty bar
sottotitolo: Field chapter in the colony’s kitchen, where water arrives already hot from the tank and has to rise above two hundred degrees to boil, on the difference between heat and temperature, on specific heat, on heat capacity, on the molar capacities of gases and on calorimetry balances
tipo: capitolo
livello: base
minuti: 50
luogo: colonia
concetti: heat and temperature; specific heat and heat capacity; molar heat capacities at constant volume and pressure; calorimetry and energy balance
fonti: Book of the galaxy, chapter “Heat and heat capacity”, paragraph “Heat capacity, specific heat and changes of phase”
c-tb: round((1/(1/373.15-8.314/40660*ln(pPa/101325))-273.15)/10)*10
c-qa: 4330*(round((1/(1/373.15-8.314/40660*ln(pPa/101325))-273.15)/10)*10-Tc)/1000
c-ts: 4330*(round((1/(1/373.15-8.314/40660*ln(pPa/101325))-273.15)/10)*10-Tc)/2000/60
c-q12: 4250*(120-Tc)/1000
c-mix: (2*30+3*Tc)/5
c-cvhe: 1.5*8.314
c-cphe: 2.5*8.314
c-cvn: 2.5*8.314
c-cpn: 3.5*8.314
c-che: 2.5*8.314/0.004
c-cn: 3.5*8.314/0.028
c-tp: (Tc*12540+30*900)/13440
c-kh: 200*2.5e6*4.184/86400
---
## A pot that does not boil {#pentola}

The kitchen of {{colonia}} is a long room, with walls of cultivated wood and a ceiling of mycelium panels, where Arjun Pillai prepares food every day for two hundred people. Lukas Steiner, who spends the afternoon there to lend a hand, at once notices something strange. The water that comes out of the outdoor tank is already at {{Tc|0}} degrees, almost as much as that of a pot on Earth about to boil; and yet, on the stove, the water goes on heating up for an extremely long time without making a bubble.

Arjun explains to him that the kitchen, like the whole colony, is at ambient pressure, about {{pBar|1}} bar. At that pressure water boils only at about {{tb|0}} degrees. For pasta it is enough for him to keep it at around 120 degrees, far below boiling; if he waited for the bubbles, he would cook it too quickly and turn it to mush.

Lukas’s question is simple: why does water take so long to heat up, while the oil in the pan beside it rises in temperature much more quickly? To answer we need to distinguish two quantities that are confused in everyday language.

## Heat and temperature {#distinzione}

Temperature is a property of a body, a state variable that the thermometer measures and that, as the modules on gases show, measures the average energy of the disordered motion of the molecules. Heat is instead energy in transit: the energy that passes from one body to another because of a difference in temperature. A body possesses a temperature and an internal energy; heat is the passage of energy from one body to another, like a bank transfer compared with the balance of an account.

The distinction has practical consequences. Two bodies at the same temperature may contain very different energies, and the same quantity of heat may raise the temperature of one body a great deal and that of another only a little. The link between the heat received and the increase in temperature depends on the substance and on the quantity.

## Specific heat {#specifico}

When a body warms up without changing state, the heat received is proportional to the mass and to the increase in temperature:

$$Q = m\,c\,\Delta T.$$

The constant $c$ is the [specific heat](unit:physics-19#s-6-4) of the substance: the heat needed to raise one kilogram of that substance by one kelvin. It is measured in joules per kilogram and per kelvin.

Liquid water has a specific heat of about 4180 J/(kg·K) at room temperature, one of the highest among common substances; at the temperatures of Arjun’s kitchen it rises a little, towards 4300. Cooking oil has about half of that, the iron of a pot about 450, the basalt of the plateau around 840. For the same mass and the same heat received, oil rises in temperature about twice as quickly as water: it is the answer to Lukas’s question.

To take a litre of water from the tank, at {{Tc|0}} degrees, up to boiling, at about {{tb|0}}, we need about

$$Q = m\,c\,\Delta T \approx 1 \times 4330 \times ({{tb|0}} - {{Tc|0}}) \approx {{qa|0}}\ \text{kJ}.$$

With a stove that transfers 2 kW to the water, it takes about {{ts|1}} minutes. To reach only the 120 degrees of the pasta about {{q12|0}} kJ are enough, because the jump in temperature is much smaller.

## Heat capacity {#capacita}

The product $C = mc$ is called the heat capacity of the body: the heat needed to raise its temperature by one kelvin, in joules per kelvin. A pot with ten litres of water has a heat capacity of more than 40,000 J/K, and once hot it stays hot for a long time; an iron pan of one kilogram has about 450, and heats up and cools down quickly.

For gases molar heat capacities are usually used, referred to one mole. For a gas the value depends on how it is heated. At constant volume, all the heat goes to increase the internal energy, and the molar capacity is indicated by $C_{V,m}$. At constant pressure, the gas expands and does work on its surroundings, and more heat is needed for the same increase in temperature: the capacity $C_{P,m}$ is greater. For an ideal gas the difference is exactly the gas constant, $C_{P,m} - C_{V,m} = R$.

## Helium and nitrogen {#gas}

Lukas finds the numbers for the two gases that matter most in the colony. Helium, which the settlers breathe mixed with oxygen, is a gas of single atoms: by equipartition it has $C_{V,m} = \tfrac{3}{2}R \approx {{cvhe|1}}$ J/(mol·K) and $C_{P,m} = \tfrac{5}{2}R \approx {{cphe|1}}$ J/(mol·K). The nitrogen of the air outside, which is diatomic, has $C_{V,m} = \tfrac{5}{2}R \approx {{cvn|1}}$ and $C_{P,m} = \tfrac{7}{2}R \approx {{cpn|1}}$ J/(mol·K).

Per mole, nitrogen has the greater heat capacity. Per kilogram, the comparison is reversed: a kilogram of helium contains seven times more moles than a kilogram of nitrogen, and its specific heat at constant pressure is about {{che|0}} J/(kg·K), against about {{cn|0}} for nitrogen. It is one of the reasons why helium quickly carries heat away from the body of those who breathe it, and why the colony keeps its modules at around thirty degrees instead of the usual twenty.

## The calorimetry balance {#bilancio}

When two bodies at different temperatures are put into contact in an insulated vessel, the heat given up by one is equal to that received by the other. With the convention that heat received is positive and heat given up is negative, the sum of all the heats is zero:

$$\sum_i Q_i = 0.$$

Arjun uses the balance every day. To wash the vegetables he needs lukewarm water, and he obtains it by mixing cold water from the cooling circuit, at 30 degrees, with water from the outdoor tank, at {{Tc|0}}. With two kilograms of the first and three of the second, the balance gives

$$2\,c\,(T_f - 30) + 3\,c\,(T_f - {{Tc|0}}) = 0 \quad\Rightarrow\quad T_f = \frac{2 \times 30 + 3 \times {{Tc|0}}}{5} \approx {{mix|0}}\ {}^\circ\text{C}.$$

The specific heat cancels, because the two masses are of the same substance. If one of the two were oil or an iron pot, the balance would have to take this into account, and the same holds for the vessel, which absorbs or gives up its own share of heat.

## The calorie {#caloria}

On the labels of the sacks of flour that arrive with the shuttles, Lukas finds a unit missing from the physics modules, the calorie. It is a unit older than the joule, born when heat was measured by heating water: one calorie is the heat that raises one gram of water by one degree, and today it is by definition 4.184 joules. The specific heat of water, in these units, is simply one calorie per gram and per degree, and the choice of unit makes calorimetry calculations with water very convenient.

The calories of foods are in reality kilocalories: the “2500 calories” of a daily ration are 2500 kcal, about ten million joules. Arjun uses them to balance the meals, and Lukas does a curious calculation: the chemical energy that a person takes in in one day would be enough to heat about thirty litres of water from 20 to 100 degrees.

## The heat that stays in the kitchen {#carico}

Wanjiru Kamau, the cooling engineer, passes through the kitchen every evening to read the meters. All the energy that goes into the stoves, the ovens and the refrigerators ends up, sooner or later, as heat in the air of the modules, together with the heat that the settlers themselves produce as they digest their food. Two hundred people who eat 2500 kcal a day release on average about {{kh|0}} watts, the heat of a good many electric heaters left on without a break.

On Earth that heat would go out by itself towards the colder air outside. On this planet the air outside is hotter than the modules, and the heat has to be pushed out with refrigerating machines, against its natural direction. Every joule produced in the kitchen is a joule that Wanjiru has to pay for twice: once to produce it, once to throw it out.

## Summary {#riassunto}

Temperature is a state variable; heat is energy transferred because of a difference in temperature. Without changes of phase, the heat received by a body is $Q = mc\Delta T$, where $c$ is the specific heat of the substance; water has one of the highest, and this is why it warms up slowly. The heat capacity of a body is $C = mc$. For gases the molar capacities at constant volume and at constant pressure are used, which for an ideal gas differ by $R$; helium, being light, has a very high specific heat per kilogram. In an insulated vessel the sum of the heats exchanged is zero, and the balance makes it possible to predict the final temperature of a mixture.

## Check questions {#controllo}

::: esercizio Water and oil [base]
A litre of water and a litre of oil, with a density of 0.92 kg/L and a specific heat of 2000 J/(kg·K), receive 50 kJ each. By how much does each of them warm up?
>>> soluzione
Water: $\Delta T = 50{,}000/(1 \times 4180) \approx 12$ K. Oil: $\Delta T = 50{,}000/(0.92 \times 2000) \approx 27$ K.
:::

::: esercizio The iron pot [base]
An iron pot of 2 kg contains 5 litres of water. What is the heat capacity of the whole?
>>> soluzione
$C = 2 \times 450 + 5 \times 4180 \approx 21{,}800$ J/K; the iron counts for about 4 per cent.
:::

::: esercizio Volume or pressure [medio]
Why is more heat needed to warm a mole of gas by one kelvin at constant pressure than at constant volume?
>>> soluzione
At constant pressure the gas expands and does work by pushing its surroundings; part of the heat goes into that work, and for the same increase in internal energy more heat is needed, by $R$ per mole and per kelvin in the ideal case.
:::

::: esercizio The balance with the pot [medio]
Arjun pours 3 kg of water at {{Tc|0}} °C into an iron pot of 2 kg which is at 30 °C. Neglecting losses, what temperature do they reach?
>>> soluzione
$3 \times 4180 \times (T - {{Tc|0}}) + 2 \times 450 \times (T - 30) = 0$, from which $T \approx ({{Tc|0}} \times 12{,}540 + 30 \times 900)/13{,}440 \approx {{tp|1}}$ °C, a few degrees below the initial temperature of the water.
:::

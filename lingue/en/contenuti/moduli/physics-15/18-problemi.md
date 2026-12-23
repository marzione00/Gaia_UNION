---
id: m18
titolo: [titolo] Buoyancy problems on {{pianeta}}
sottotitolo: Fifteen problems on three levels, from the apparent weight of a stone to the stability of a raft, by way of the immersed fraction, the hydrostatic balance, the hydrometer, balloons in hot air, lava, terminal velocity and the gravity current of a heavy gas
tipo: problemi
livello: applica
minuti: 90
luogo: base
concetti: Archimedes' buoyant force; displaced volume; apparent weight; effective weight; floating; immersed fraction; relative density; density measurements; hydrometer; floating in gases; aerostats; centre of gravity and centre of buoyancy; stability of floating; metacentre; terminal velocity of an immersed body
fonti: Book of the galaxy, chapter “Buoyancy and Archimedes”, paragraph “Exercises”; original problems written for this planet
c-ra: pPa*(co2*0.044+(1-co2)*0.028)/(8.314*T)
c-p1f: 968*g*0.0015
c-p1a: 4*g-968*g*0.0015
c-p2: 100*450/968
c-p3: (968-450)*0.25*1000/1000
c-p4: 968*0.640/(0.640-0.410)
c-p5: 100*917/1025
c-p6a: (pPa*(co2*0.044+(1-co2)*0.028)/(8.314*T)-pPa*0.004/(8.314*T))*1000
c-p7: 100*500/2700
c-p9: (11340-968)*g*4/3*pi*0.005^3
c-p10: sqrt(2*(11340-968)*g*4/3*pi*0.005^3/(0.47*968*pi*0.005^2))
c-p11: 2^2/(12*0.3)
c-p12: 2/9*(2650-968)*g*(0.00001)^2/0.00032*1000
c-p13: (pPa*(co2*0.044+(1-co2)*0.028)/(8.314*T)-pPa*0.004/(8.314*T))*4/3*pi*0.15^3*1000
c-p14: 1000*pPa*(co2*0.044+(1-co2)*0.028)/8.314*(1/T-1/(T+30))
c-p15: g*(pPa*0.044/(8.314*T)-pPa*(co2*0.044+(1-co2)*0.028)/(8.314*T))/(pPa*0.044/(8.314*T))
---
## The data {#dati}

The problems use the planet’s data: gravity {{g|2}} m/s², pressure of the air {{pBar|3}} bar, average temperature {{Tc|0}} °C, density of the air about {{ra|3}} kg/m³. Where nothing else is said, the hot water of the lakes and of the pools has a density of 968 kg/m³, lava 2700 kg/m³, lead 11,340 kg/m³.

## How to check a result {#verifica}

Three questions help to check the results. The right fluid: the buoyant force depends on the density of the fluid in which the body is immersed, and hot or salty water changes the result by a few percentage points. Gravity: in problems of floating gravity often cancels, and if a result about the immersed fraction depends on $g$ there is an error. The sign: a negative effective weight means that the body rises.

## Basic level {#base}

::: esercizio The stone in the pool [base]
A stone of 4 kg with a volume of 1.5 litres is hung from a dynamometer and immersed in the pool. Work out the buoyant force and the reading of the dynamometer.
>>> soluzione
The buoyant force is $\rho g V \approx {{p1f|1}}$ N; the dynamometer shows the weight minus the buoyant force, about {{p1a|1}} N.
:::

::: esercizio Wood on hot water [base]
What fraction of its volume does a wooden plank of density 450 kg/m³ keep immersed when it floats on the water of the pool?
>>> soluzione
$\rho_\text{wood}/\rho_\text{water} = 450/968$, about {{p2|0}} per cent.
:::

::: esercizio The load of the board [base]
A wooden board of 450 kg/m³ has a volume of 0.25 m³. What is the greatest load that it can carry without sinking completely?
>>> soluzione
$(\rho_\text{water} - \rho_\text{wood})V \approx {{p3|0}}$ kg.
:::

::: esercizio The density of a stone [base]
A stone makes a balance show 0.640 kg in air and 0.410 kg immersed in the water of the pool. Work out its density.
>>> soluzione
$\rho = 968 \times 0.640/0.230 \approx {{p4|0}}$ kg/m³.
:::

::: esercizio The Earth’s iceberg [base]
What fraction of an iceberg, of density 917 kg/m³, is below the surface of a sea on Earth at 1025 kg/m³? Would it change on the planet, for the same densities?
>>> soluzione
About {{p5|0}} per cent. On the planet the fraction would be the same: gravity cancels.
:::

## Intermediate level {#medio}

::: esercizio A helium balloon [medio]
On the planet, how much load does a cubic metre of helium lift, at the pressure and the temperature of the air?
>>> soluzione
The difference in density between air and helium, about {{p6a|0}} grams per cubic metre.
:::

::: esercizio Pumice on lava [medio]
What fraction of its volume does a block of pumice of density 500 kg/m³ keep immersed when it floats on lava?
>>> soluzione
$500/2700$, about {{p7|0}} per cent.
:::

::: esercizio The ballast of the float [medio]
A float with a volume of 1 litre, of density 850 kg/m³, has to stay suspended in the pool. What mass of ballast, of negligible volume, must be added?
>>> soluzione
The total mass has to be $968 \times 0.001 = 0.968$ kg; the float has 0.850 of it, and the ballast must be about 118 grams.
:::

::: esercizio The effective weight of a pellet [medio]
Work out the effective weight of a lead pellet 1 cm in diameter immersed in the pool.
>>> soluzione
$(\rho_\text{Pb} - \rho_\text{water})\,g\,V \approx {{p9|4}}$ N.
:::

::: esercizio The terminal velocity of the pellet [medio]
With a drag coefficient of 0.47, what terminal velocity does the pellet of the previous problem reach on going down in the pool?
>>> soluzione
$v_t = \sqrt{2W_\text{eff}/(C_D \rho A)} \approx {{p10|2}}$ m/s.
:::

## Advanced level {#avanzato}

::: esercizio The narrow raft [avanzato]
A box-shaped raft 2 metres wide is immersed by 30 centimetres. What is the distance between the centre of buoyancy and the metacentre? If the centre of gravity is 50 cm above the centre of buoyancy, is the raft stable?
>>> soluzione
$BM = b^2/(12d) \approx {{p11|2}}$ m. The metacentre is about 1.1 m above the centre of buoyancy, above the centre of gravity: the raft is stable, with a metacentric height of about 0.6 m.
:::

::: esercizio The grain that goes down [avanzato]
A grain of quartz 0.02 mm in diameter, of density 2650 kg/m³, goes down in hot water, whose viscosity is 0.32 thousandths of a pascal second. With Stokes’s law, work out its terminal velocity.
>>> soluzione
$v = \tfrac29\,\Delta\rho\, g r^2/\eta \approx {{p12|1}}$ mm/s. The Reynolds number, about 0.08, confirms that Stokes’s law is applicable.
:::

::: esercizio The party balloon [avanzato]
On the planet, how much load does a helium balloon 30 cm in diameter lift, envelope included?
>>> soluzione
The volume is about 14 litres, and the load $(\rho_\text{air} - \rho_\text{He})V \approx {{p13|1}}$ grams.
:::

::: esercizio The planet’s hot-air balloon [avanzato]
How much load does a cubic metre of air lift when it is heated to 30 degrees above the temperature of the planet’s air, at the same pressure?
>>> soluzione
The difference in density is $\tfrac{pM}{R}\left(\tfrac1T - \tfrac1{T+30}\right)$, about {{p14|0}} grams per cubic metre.
:::

::: esercizio The cloud of gas [avanzato]
Work out the reduced gravity $g' = g(\rho_\text{CO}_2 - \rho_\text{air})/\rho_\text{CO}_2$ for a layer of carbon dioxide flowing beneath the planet’s air.
>>> soluzione
With the densities of the gas and of the air at ground temperature, $g' \approx {{p15|2}}$ m/s².
:::

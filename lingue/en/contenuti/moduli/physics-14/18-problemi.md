---
id: m18
titolo: [titolo] Fluid problems on {{pianeta}}
sottotitolo: Fifteen problems on three levels, from the pressure at the bottom of a tank to the power of a pump, by way of barometers, the hydraulic press, continuity, Torricelli’s jet, the Venturi meter, the Pitot tube, the dam, the Reynolds number, water hammer and the siphon
tipo: problemi
livello: applica
minuti: 90
luogo: base
concetti: pressure; Stevin's law; absolute and gauge pressure; manometers and barometers; atmospheric pressure; Pascal's principle; hydraulic machines; flow rate and continuity equation; Bernoulli's equation; Venturi effect; efflux speed; Reynolds number; viscosity
fonti: Book of the galaxy, chapter “Fluids and pressure”, paragraph “Exercises”; original problems written for this planet
c-ra: pPa*(co2*0.044+(1-co2)*0.028)/(8.314*T)
c-p1r: 1000*g*3/1000
c-p1a: (pPa+1000*g*3)/1e5
c-p2: 1020*g*4*0.06
c-p3w: pPa/(1000*g)
c-p3m: pPa/(13534*g)*1000
c-p4f: 900*g*3/300
c-p4d: 10*300/3/100
c-p5a: 0.0003/(pi*0.01^2)
c-p5b: 0.0003/(pi*0.0025^2)
c-p6v: sqrt(2*g*3)
c-p6q: 0.6*pi*0.01^2*sqrt(2*g*3)*1000
c-p7a: 0.015/(pi*0.05^2)
c-p7b: 0.015/(pi*0.025^2)
c-p7: 0.5*1000*((0.015/(pi*0.025^2))^2-(0.015/(pi*0.05^2))^2)/1000
c-p8: sqrt(2*500/(pPa*(co2*0.044+(1-co2)*0.028)/(8.314*T)))
c-p9h: 8.314*T/((co2*0.044+(1-co2)*0.028)*g)/1000
c-p9: pBar*exp(-2/(8.314*T/((co2*0.044+(1-co2)*0.028)*g)/1000))
c-p10: 2*pPa/(1020*g)
c-p11: 1000*g*15^2/2*40/1e6
c-p12: 1060*0.3*0.025/0.0035
c-p13: 1000*400*2/1e5
c-p14: 1000*g*0.005*30/0.7/1000
c-p15h: (pPa-3000)/(1000*g)
c-p15v: sqrt(2*g*2)
---
## The data {#dati}

The problems use the planet’s data: gravity {{g|2}} m/s², pressure of the air at the ground {{pBar|3}} bar, density of the air about {{ra|2}} kg/m³, average temperature {{Tc|0}} °C. Where nothing else is said, fresh water has a density of 1000 kg/m³, the water of the harbour 1020 kg/m³, mercury 13,534 kg/m³; the viscosity of water is about 0.9 thousandths of a pascal second, and its vapour pressure about 3 kPa.

## How to check a result {#verifica}

Three checks help to track down errors. The first concerns units: pressures come out in pascals if metres, kilograms and seconds are used, and it is best to convert them to bar only at the end. The second concerns the type of pressure: for a force on a wall with air on the other side the gauge pressure is needed, for a gas the absolute pressure. The third concerns comparisons: a result should always be set beside a known number, such as the twelve and a half metres of the water barometer or the bar of the air.

## Basic level {#base}

::: esercizio The bottom of the tank [base]
A tank contains fresh water 3 metres deep. Work out the gauge pressure and the absolute pressure at the bottom.
>>> soluzione
The gauge pressure is $\rho g h \approx {{p1r|1}}$ kPa; the absolute pressure, adding the pressure of the air, about {{p1a|2}} bar.
:::

::: esercizio The harbour porthole [base]
A porthole of 20 by 30 centimetres has its centre 4 metres below the surface of the water of the harbour. With what net force does the water push it, if inside there is air at atmospheric pressure?
>>> soluzione
$F = \rho g h A = 1020 \times {{g|2}} \times 4 \times 0.06 \approx {{p2|0}}$ N.
:::

::: esercizio Two barometers [base]
On the planet, how tall are the column of a water barometer and that of a mercury barometer?
>>> soluzione
$h = p/(\rho g)$: about {{p3w|2}} m for water and about {{p3m|0}} mm for mercury.
:::

::: esercizio The workshop lift [base]
A hydraulic lift has pistons of 3 cm² and 300 cm². With what force must the small piston be pushed to lift a load of 900 kg, and by how much must it go down to raise it by 10 cm?
>>> soluzione
$F_1 = mg\,A_1/A_2 \approx {{p4f|0}}$ N. The small piston has to go down by $10 \times 300/3$ cm, that is by {{p4d|0}} metres, divided into many strokes of the pump.
:::

::: esercizio The thumb on the hose [base]
A garden hose 2 cm in diameter carries 0.3 litres per second. What is the velocity of the water in the hose, and what is it at the outlet of a 5-millimetre nozzle?
>>> soluzione
In the hose $v = Q/A \approx {{p5a|2}}$ m/s; in the nozzle, with a section sixteen times smaller, about {{p5b|1}} m/s.
:::

## Intermediate level {#medio}

::: esercizio The hole in the cistern [medio]
A cistern has a hole 2 cm in diameter 3 metres below the surface. Work out the velocity of the jet and the flow rate, with a discharge coefficient of 0.6.
>>> soluzione
$v = \sqrt{2gh} \approx {{p6v|2}}$ m/s; $Q = 0.6 \times \pi \times 0.01^2 \times v \approx {{p6q|2}}$ litres per second.
:::

::: esercizio The Venturi meter [medio]
In a pipe 10 cm in diameter 15 litres of water flow per second; a constriction reduces the diameter to 5 cm. Work out the two velocities and the difference in pressure.
>>> soluzione
The velocities are about {{p7a|2}} m/s and {{p7b|2}} m/s. By Bernoulli, $\Delta p = \tfrac12\rho(v_2^2 - v_1^2) \approx {{p7|1}}$ kPa.
:::

::: esercizio The drone and the Pitot tube [medio]
The Pitot tube of a drone measures a dynamic pressure of 500 Pa. What is its velocity with respect to the planet’s air?
>>> soluzione
$v = \sqrt{2 \times 500/\rho} \approx {{p8|1}}$ m/s.
:::

::: esercizio On the top of the mountain [medio]
With a scale height of about {{p9h|1}} km, what pressure is measured at a height of 2000 metres, neglecting the variation in temperature?
>>> soluzione
$p = p_0 e^{-z/H} \approx {{p9|3}}$ bar.
:::

::: esercizio Three times the pressure [medio]
At what depth, in the water of the harbour, is the absolute pressure three times that at the surface?
>>> soluzione
A gauge pressure twice that of the air is needed: $h = 2p_\text{atm}/(\rho g) \approx {{p10|1}}$ m.
:::

## Advanced level {#avanzato}

::: esercizio The barrier of the canal [avanzato]
A barrier 40 metres wide holds back fresh water 15 metres deep. Work out the total force and the height of its point of application.
>>> soluzione
$F = \tfrac12\rho g h^2 W \approx {{p11|1}}$ MN, applied at a third of the height from the bottom, that is at 5 metres.
:::

::: esercizio The blood in the aorta [avanzato]
Blood, with density 1060 kg/m³ and viscosity 3.5 thousandths of a pascal second, flows in the aorta, 2.5 cm in diameter, at an average velocity of 0.3 m/s. Work out the Reynolds number and comment on the result.
>>> soluzione
$\text{Re} = \rho v D/\eta \approx {{p12|0}}$, close to the threshold of turbulence. In the aorta the flow, which is pulsating, becomes partly turbulent at the moments of greatest velocity.
:::

::: esercizio Water hammer [avanzato]
In a plastic pipeline, where the pressure wave travels at 400 m/s, water flows at 2 m/s. What overpressure does the instantaneous closing of a valve produce?
>>> soluzione
With Zhukovsky’s formula, $\Delta p = \rho a \Delta v = 1000 \times 400 \times 2$ Pa, about {{p13|0}} bar.
:::

::: esercizio The roof pump [avanzato]
A pump has to raise 5 litres of water per second to a tank 30 metres higher up, with an efficiency of 70%. What electrical power does it absorb?
>>> soluzione
$P = \rho g Q h/\eta = 1000 \times {{g|2}} \times 0.005 \times 30/0.7 \approx {{p14|2}}$ kW.
:::

::: esercizio The siphon [avanzato]
A siphon transfers water from one tank to another, lower one. Up to what height above the surface of the high tank can the tube rise, at most, and with what velocity does the water come out if the outlet is 2 metres below that surface?
>>> soluzione
At the highest point the pressure must stay above the vapour pressure: $h_\text{max} = (p_\text{atm} - p_\text{vap})/(\rho g) \approx {{p15h|1}}$ m, less in practice. The outlet velocity, by Torricelli, is $\sqrt{2g \times 2} \approx {{p15v|2}}$ m/s, neglecting friction.
:::

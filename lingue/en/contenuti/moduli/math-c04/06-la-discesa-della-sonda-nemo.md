---
id: m06
titolo: The descent of the Bolis Nemo
sottotitolo: [sottotitolo] Fermi estimate of the speed at which a probe came down to the ground hanging from its parachute, obtaining the density of the air from a linear equation and the speed from a pure quadratic equation, with the hypotheses declared and the uncertainty that follows from them
tipo: stima
livello: applica
minuti: 30
luogo: sito:sonda
concetti: from the text to the equation; linear equations; quadratic formula and discriminant; solution set; proportions
fonti: [fonti] Matematica di base, course book, chapter “Equations and systems”, paragraphs “Building the equation from the text” and “Linear equations and parameters”; the data of the probe are those recorded on the ground
c-mm: co2*0.044+(1-co2)*0.028
c-pm: pPa/1e6
c-rho: pPa*(co2*0.044+(1-co2)*0.028)/(8.314*T)
c-v: sqrt(2*50*g/((pPa*(co2*0.044+(1-co2)*0.028)/(8.314*T))*1.4*12.566))
c-vt: sqrt(2*50*9.81/(1.225*1.4*12.566))
c-tk: 1000/sqrt(2*50*g/((pPa*(co2*0.044+(1-co2)*0.028)/(8.314*T))*1.4*12.566))/60
---
## [tit] The probe in the plain {#sonda}

The Bolis Nemo had been launched from {{colonia}} to study the atmosphere. Six years ago it lost contact and came down by parachute; during the descent it measured pressure and temperature all the way to the ground, where it recorded {{pBar|2}} bar and {{Tc|0}} degrees. Today it lies in a plain of ash, with the parachute still spread out beside it. Arrigo Sacchetti and Livia Righini reach it to recover the memory of its instruments, and Livia wonders at what speed the probe touched the ground.

Arrigo suggests a Fermi estimate. The exact data of the probe are in the colony’s archive, but before consulting them he wants to see how much can be understood with a simple model, declared hypotheses and a couple of equations.

## [tit] The hypotheses {#ipotesi}

1. In the last few metres the probe was coming down at constant speed: its weight was balanced by the drag of the air on the parachute. This is the terminal velocity, reached in a few seconds when the air is dense.
2. The mass of the probe with its parachute was about 50 kg, a typical value for instruments of this class; the uncertainty is large, perhaps from 30 to 80 kg.
3. The parachute, when open, was a disc about 4 metres in diameter, with an area of about 12.6 m², and a drag coefficient of about 1.4, a common value for hemispherical canopies.
4. The air is an ideal gas, made almost entirely of nitrogen with a small fraction of carbon dioxide.

## [tit] The density of the air {#densita}

The ideal gas law links pressure $p$, density $\rho$, absolute temperature $T$ and molar mass $M$:
$$p=\frac{\rho R T}{M},$$
with $R=8.314$ J/(mol·K). With respect to the density, the equation is linear: multiplying by $M$ and dividing by $RT$, both positive, we obtain
$$\rho=\frac{pM}{RT}.$$
The mean molar mass of the air, with the planet’s fractions, is about {{mm|4}} kg/mol. With $p\approx{{pm|2}}\cdot10^6$ Pa and $T\approx{{T|0}}$ K the density is about {{rho|1}} kg/m³, almost sixteen times that of the Earth’s air at sea level, 1.225 kg/m³. This figure already explains half of the answer: a parachute that pushes against such dense air brakes much more.

## [tit] The equation of terminal velocity {#velocita}

At constant speed the forces balance. The drag of the air on a parachute grows with the square of the speed, $F=\tfrac12\rho C A v^2$, where $C$ is the drag coefficient and $A$ the area. The weight is $mg$. The balance gives the equation
$$\frac12\rho C A\,v^2=mg,$$
of the second degree in the unknown $v$ and without the term of the first degree. Isolating the square, $v^2=2mg/(\rho CA)$, and the solutions are two opposite numbers. The magnitude of the velocity is positive, and the negative solution only describes a motion in the opposite direction, which for a descending probe has no physical meaning. What is left is
$$v=\sqrt{\frac{2mg}{\rho CA}}.$$
With $m=50$ kg, $g={{g|2}}$ m/s², $\rho\approx{{rho|1}}$ kg/m³, $C=1.4$ and $A\approx12.6$ m², we obtain $v\approx{{v|1}}$ m/s, little more than a slow walking pace. The last kilometre of the descent would have taken about {{tk|0}} minutes, if the density had stayed constant; in fact higher up the air is a little less dense and the probe came down a little faster.

## [tit] The uncertainty {#incertezza}

The mass is the most uncertain figure, between 30 and 80 kg. The speed is proportional to the square root of the mass, so the interval of masses, spanning a factor $80/30\approx2.7$, becomes an interval of speeds spanning $\sqrt{2.7}\approx1.6$: the speed lies between about 1.5 and 2.4 m/s. The same holds for the area of the parachute: an area half the one supposed would increase the speed by a factor $\sqrt2$. The root dampens relative uncertainties, and this is why the estimate remains useful even with rough hypotheses.

The result is written “about 2 metres per second, with an uncertainty of a few tenths”. Writing more digits would suggest a knowledge of the mass and of the parachute that the estimate does not have.

## [tit] The check on the units {#unita}

Before trusting the number, Livia checks that the formula really gives a speed. The radicand contains a mass times an acceleration, that is a force in newtons, divided by a density times an area: $\text{kg}\cdot\text{m}\,\text{s}^{-2}$ divided by $\text{kg}\,\text{m}^{-3}\cdot\text{m}^2$, that is $\text{m}^2\,\text{s}^{-2}$. The square root gives metres per second. The drag coefficient is a pure number and does not change the units. The same check, applied to the gas law, gives kilograms per cubic metre for the density. A mistake in setting up the equations, such as a density in place of a pressure, would be discovered here before any calculation.

## [tit] The comparison with the Earth {#terra}

On Earth, with the same probe and the same parachute, the terminal velocity at sea level would be about {{vt|1}} m/s. The ratio of the two speeds can be predicted without redoing the calculation, because $v$ is proportional to $\sqrt{g/\rho}$: the planet’s stronger gravity speeds up the descent by a factor $\sqrt{1.29}\approx1.14$, the denser air slows it by a factor of about $\sqrt{16}=4$. The effect of the air wins, and on the planet the probe comes down about three and a half times more slowly than on Earth.

Arrigo adds a practical remark. At two metres per second the energy of the impact is equivalent to that of a free fall from about 15 centimetres. The hull of the probe is indeed intact, and the memory of the instruments, which went on recording during the descent, has a good chance of still being readable.

## What remains {#bilancio}

The estimate has used two equations: a linear one, the gas law solved for the density, and a pure quadratic one, the balance of weight and drag solved for the speed. In both the transformation was legitimate because the quantities by which we divided were certainly positive, and in the second the physical meaning chose one of the two solutions. The uncertainty on the hypotheses was reduced by passing through a root, and the comparison with the Earth was made with a proportion. When Livia, back at the colony, consults the archive, she finds recorded a final speed a little below two metres per second.

## Check questions {#controllo}

::: esercizio [blocco] A smaller parachute [medio]
If the parachute had a diameter of 2 metres instead of 4, all the rest being equal, what terminal velocity would you expect? Reason with proportions before calculating.
>>> soluzione
The area depends on the square of the diameter: halving the diameter, the area becomes a quarter. The speed is proportional to $1/\sqrt A$, so it doubles: about 4 metres per second instead of about 2.
:::

::: esercizio [blocco] The negative solution [medio]
The equation $\tfrac12\rho CA\,v^2=mg$ has two solutions. Explain why only one of them is kept, and in which problem the negative solution would have a meaning.
>>> soluzione
The two solutions are opposite. If $v$ denotes the magnitude of the velocity, it must be positive, and the negative solution has to be discarded. If instead $v$ denoted the vertical component with a fixed direction, for example positive upwards, the negative solution would be precisely the right one for a descent: the meaning depends on how the unknown has been defined.
:::

::: esercizio [blocco] The density on another planet [medio]
On a planet with the same composition of the air, a pressure of 5 bar and a temperature of 300 K, what density would the air have? Use the gas law as a linear equation in $\rho$.
>>> soluzione
With $\rho=pM/(RT)$, $p=5\cdot10^5$ Pa, $M\approx0.028$ kg/mol, $R=8.314$ and $T=300$ K, we obtain $\rho\approx5.6$ kg/m³. The check on the units: Pa times kg/mol divided by J/mol gives kg/m³, because a pascal is a joule per cubic metre.
:::

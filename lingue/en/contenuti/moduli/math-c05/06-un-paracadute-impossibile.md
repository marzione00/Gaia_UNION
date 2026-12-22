---
id: m06
titolo: An impossible parachute
sottotitolo: [sottotitolo] Fermi estimate on the Bolis Tenmar, which came down on retrorockets alone; an inequality says how large a parachute would have had to be for a safe landing in the thin air, and a chain of inequalities shows that the conclusion holds even under the most favourable hypotheses
tipo: stima
livello: applica
minuti: 30
luogo: sito:sonda
concetti: linear inequalities; quadratic inequalities; transformations that keep or reverse the direction; intervals, intersection and union; geometric constraints
fonti: [fonti] Matematica di base, course book, chapter “Inequalities”, paragraphs “Order, transformations and domain” and “Geometric constraints and discrete quantities”; the data of the probe are those recorded on the ground
c-mm: co2*0.044+(1-co2)*0.028
c-rho: pPa*(co2*0.044+(1-co2)*0.028)/(8.314*T)
c-A: 2*50*g/((pPa*(co2*0.044+(1-co2)*0.028)/(8.314*T))*1.4*25)
c-D: sqrt(4*2*50*g/((pPa*(co2*0.044+(1-co2)*0.028)/(8.314*T))*1.4*25)/3.14159265)
c-v4: sqrt(2*50*g/((pPa*(co2*0.044+(1-co2)*0.028)/(8.314*T))*1.4*12.566))
c-A30: 2*30*g/((pPa*(co2*0.044+(1-co2)*0.028)/(8.314*T))*1.4*25)
c-W: 50*g
---
## [tit] The retrorocket probe {#sonda}

The Bolis Tenmar had been launched from {{colonia}} to study the atmosphere. Fourteen years ago it lost contact and came down on retrorockets alone, because the air was too thin for a parachute. During the descent it measured pressure and temperature all the way to the ground, where it recorded {{pBar|3}} bar and {{Tc|0}} degrees. Galeazzo Malaspina, visiting the wreck of the probe with Vanni Brancaleoni, reads the phrase “too thin for a parachute” and asks how thin the air has to be for a parachute to become useless.

Vanni suggests turning the question round: instead of asking whether a parachute works, ask how large it would have to be to work. The answer will be an inequality, and the estimate will show whether the result is reasonable.

## [tit] The hypotheses {#ipotesi}

1. A landing is safe if the speed at the ground does not exceed 5 metres per second, the typical limit for sturdy instruments.
2. The mass of the probe is about 50 kg, with a wide uncertainty, from 30 to 80 kg.
3. The parachute is a canopy with a drag coefficient of about 1.4.
4. In the last few metres the probe comes down at terminal velocity, when the drag of the air balances the weight.
5. The air is an ideal gas, made up of over 90% carbon dioxide and for the rest of nitrogen.

## [tit] The density of the air {#densita}

By the ideal gas law, the density is $\rho=pM/(RT)$. The mean molar mass of the mixture is about {{mm|4}} kg/mol, higher than that of the Earth’s air because carbon dioxide is heavier than nitrogen. With a pressure of about 3300 pascals and a temperature of about {{T|0}} kelvin, the density is about {{rho|4}} kg/m³: about sixteen times less than the Earth’s air at sea level.

## [tit] The inequality for the area {#area}

At terminal velocity the drag is $\tfrac12\rho C A v^2$ and equals the weight $mg$, so $v^2=2mg/(\rho CA)$. The safety requirement is $v\le5$, and since speeds are positive we can square without changing the direction: $v^2\le25$, that is
$$\frac{2mg}{\rho C A}\le25.$$
All the quantities are positive, and we can multiply both sides by $A$ and divide them by 25 preserving the direction:
$$A\ge\frac{2mg}{25\,\rho C}.$$
With $m=50$ kg, $g={{g|2}}$ m/s² and the planet’s density we obtain $A\ge{{A|0}}$ m², that is a disc at least {{D|0}} metres in diameter. A four-metre parachute, like those used on Earth for probes of this mass, would let the probe reach the ground at about {{v4|0}} metres per second, more than a hundred kilometres per hour.

Galeazzo notices the form of the answer: a minimum area, a half-line $[A_{\min};+\infty)$. Any larger parachute would do, in theory; in practice the half-line has to be intersected with another constraint, the greatest size of a parachute that a 50 kg probe can carry folded and open without tearing it. The colony’s engineers estimate it at a few tens of square metres. The intersection of $A\ge{{A|0}}$ and $A\le50$, for example, is empty: the system of inequalities is impossible, and the parachute cannot be made.

## [tit] Does the conclusion hold? {#robustezza}

An estimate is worth little if the result depends on fragile hypotheses. Vanni suggests looking for the hypotheses most favourable to the parachute and seeing whether the conclusion changes. The smallest mass, 30 kg, reduces the minimum area to about {{A30|0}} m². A very high drag coefficient, 2, would reduce it further by a factor $1.4/2=0.7$. A landing speed of 8 metres per second, acceptable only for reinforced instruments, would reduce it by a factor $(5/8)^2\approx0.39$. Combining the three favourable choices, the minimum area is still over 60 m².

The argument is a chain of inequalities: each favourable hypothesis lowers the lower limit, but the lowest limit possible is still above the practical constraint. When a conclusion survives even the most optimistic hypotheses, the estimate is robust. Galeazzo remarks that the same conclusion could be guessed from the density: air sixteen times as thin requires, all else being equal, a parachute sixteen times as large.

## [tit] A shortcut with proportions {#proporzioni}

Galeazzo notes that the full calculation could have been avoided with a proportion. The minimum area is inversely proportional to the density of the air, for the same mass, gravity and landing speed. On Earth, at sea level, for a 50 kg probe and a landing at 5 metres per second a parachute of about 23 square metres would be enough, as the same formula gives with the Earth’s density and the Earth’s gravity. On this planet the density is about sixteen times smaller and gravity a little greater, and the minimum area grows by a factor of about $16\cdot1.11\approx18$, to over 400 square metres. The proportion gives the order of magnitude of the result in one line, and the full calculation confirms it.

## [tit] The retrorockets {#retrorazzi}

Without a parachute, the retrorockets have to do all the work. To hover the probe needs a thrust at least equal to its weight, $F\ge mg\approx{{W|0}}$ newtons. To brake, the thrust must exceed the weight: if the probe is coming down at 100 metres per second and has to stop within 500 metres, the deceleration needed is at least $v^2/(2h)=10$ metres per second squared, and the thrust must be at least $m(g+10)$, about 1040 newtons. Here too the answer is a minimum threshold, and the design of the engines starts from that inequality.

Vanni adds a remark about height. The pressure at the ground is the highest value in the atmosphere; going up, the air becomes thinner still, and a parachute opened at altitude brakes even less. The inequality calculated at the ground is therefore the most favourable to the parachute: if it fails there, it fails everywhere along the descent.

## What remains {#bilancio}

The question “does a parachute work?” has become an inequality for the area, solved with transformations that preserve the direction because all the quantities were positive. The solution set is a half-line, which intersected with a practical constraint gives the empty set. The robustness of the conclusion was tested by pushing each hypothesis towards the most favourable case. On the plain of the wreck Galeazzo still finds the nozzles of the retrorockets, blackened, and understands why the probe had no parachute in its load.

## Check questions {#controllo}

::: esercizio [blocco] A higher speed [medio]
If the probe could land at 10 metres per second, by how much would the minimum area of the parachute be reduced compared with the limit of 5 metres per second?
>>> soluzione
The minimum area is inversely proportional to the square of the speed allowed. Doubling the speed, the area is reduced to a quarter: about 103 m² instead of about 412. The parachute would still be too large for a 50 kg probe.
:::

::: esercizio [blocco] The direction preserved [medio]
In the inequality $2mg/(\rho CA)\le25$ we multiplied by $A$ without reversing the direction. Why is this legitimate? What would happen if the sign of $A$ were unknown?
>>> soluzione
The area is positive, and multiplying by a positive number preserves the direction. If the sign were unknown, we would have to separate the cases: with a negative factor the direction would be reversed. In a physical problem the meaning of the quantity often fixes the sign and makes the discussion unnecessary.
:::

::: esercizio [blocco] An impossible system [medio]
Write the system formed by the safety condition $A\ge412$ and by the practical constraint $A\le50$, and explain why it is impossible. Which practical constraint would make the system possible?
>>> soluzione
The system requires $A\ge412$ and $A\le50$ together: the two half-lines have no common points, because the first begins to the right of where the second ends. The system would become possible only with a practical constraint of at least 412 m², that is a parachute about 23 metres in diameter.
:::

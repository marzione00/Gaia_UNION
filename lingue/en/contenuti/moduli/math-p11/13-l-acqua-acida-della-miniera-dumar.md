---
id: m13
titolo: The acid water of the Dumar mine
sottotitolo: A case study on the water obtained by melting the ice of a mine now closed, which reached the colony acidic enough to corrode the copper fittings; the pressure needed to melt the ice, the carbon dioxide dissolved according to Henry’s law, the equilibrium of carbonic acid, the pH in an open system and the solution with a degassing column and a limestone filter
tipo: caso
livello: approfondisci
minuti: 45
luogo: sito:miniera-abbandonata
concetti: pH and equilibrium of a weak acid; buffer solutions and Henderson-Hasselbalch relation; equilibrium constant and composition; Gibbs free energy and reaction quotient
fonti: Matematica di base, course book, advanced topic P11 “Scala, energia, equilibrio e trasformazioni”, paragraphs “Composizione, attività e minimo di Gibbs”, “Un equilibrio conduce a un’equazione quadratica” and “Una coppia coniugata e la resistenza alle perturbazioni”; London South Bank University, Water Structure and Science, page on carbon dioxide; the measurements of the mine are invented
---
## An ice mine {#miniera}

The Dumar mine extracted water ice, the main water reserve of the colony {{colonia}}. It has been closed for eleven years, since the vein ran out; at the entrance there remain tanks, containers and machines at a standstill. Ambrogina Tomasello, who at that time looked after the quality of the water, tells Tecla Pedrazzini’s class about an episode from the first months of activity. The water delivered to the colony was clear and odourless, but after a few weeks blue-green stains appeared under the taps in the bathrooms, and some copper fittings of the system began to leak. The water had a slightly sour taste, and the pH measured was about 4.0. The case is instructive because the cause lay in the planet’s air, and the calculations for finding it are those of the equilibrium of a weak acid.

## Why the tanks were pressurised {#pressione}

With an outside pressure of {{pBar|2}} bar liquid water exists only in a narrow interval of temperatures: it boils already at about 33 degrees, and melting the ice in an open container would have lost a great deal of water as vapour. To melt the ice and pump the water, the miners melted it in closed tanks heated to about 20 degrees, kept at a pressure of one bar. To pressurise them they used the gas closest to hand: the planet’s air, compressed twenty times. That air is about three quarters carbon dioxide, and in the tanks the partial pressure of the carbon dioxide was therefore about 0.73 bar, more than a thousand times that of the Earth’s air.

## How much carbon dioxide dissolves {#henry}

A gas dissolves in a liquid in a quantity proportional to its partial pressure above the liquid: this is Henry’s law, valid for dilute solutions. For carbon dioxide in water at 20 degrees the constant is about 0.039 moles per litre and per atmosphere. With a partial pressure of 0.72 atmospheres, the concentration of the carbon dioxide dissolved in the tanks was
$$C=0.039\cdot0.72\approx0.028\ \text{moles per litre}.$$
Arcangelo Iacobelli points out that it is an enormous value compared with water on Earth exposed to the air, which contains less than a thousandth of this quantity: the water of the tanks was, in practice, sparkling water.

## Carbonic acid and pH {#ph}

A small part of the dissolved carbon dioxide reacts with the water forming carbonic acid, which gives up hydrogen ions. For the calculations an overall equilibrium is used,
$$\mathrm{CO_2}+\mathrm{H_2O}\rightleftharpoons\mathrm H^++\mathrm{HCO_3^-},\qquad K_{a1}=\frac{a_{\mathrm H^+}a_{\mathrm{HCO_3^-}}}{a_{\mathrm{CO_2}}},$$
with $pK_{a1}\approx6.38$ at 20 degrees. In the approximation of an ideal dilute solution, with the concentrations divided by one mole per litre and neglecting the ions produced by the water itself, electroneutrality requires the concentrations of hydrogen ions and of bicarbonate ions to be equal, $x$.

Here an important difference appears with respect to the weak acid of a laboratory exercise. In a closed container with a fixed quantity of acid, the part that dissociates is taken away from the undissociated acid, and the equilibrium leads to the quadratic equation $x^2/(C-x)=K_a$. In the tanks, by contrast, the carbon dioxide that reacts is at once replaced by more that dissolves from the gas above, and its concentration stays fixed by Henry’s law. The system is open towards the gas, and the equilibrium becomes simply
$$\frac{x^2}C=K_{a1},\qquad x=\sqrt{K_{a1}C}\approx\sqrt{4.17\cdot10^{-7}\cdot0.028}\approx1.08\cdot10^{-4}.$$
The pH is $-\log_{10}x\approx3.97$, in agreement with the value measured. The same calculation for water exposed to the planet’s open air, with a partial pressure of 0.036 atmospheres, gives a pH of about 4.6; for water exposed to the Earth’s air, with about 0.00042 atmospheres of carbon dioxide, it gives about 5.6, the known value of unpolluted rain. Ambrogina observes that the result depends on the square root of the pressure: multiplying the partial pressure by a hundred lowers the pH by a single unit.

## Why the copper was dissolving {#rame}

Water so acidic and rich in free carbon dioxide slowly dissolves the copper of the pipes and fittings: the metal is oxidised and passes into solution as copper ions, which with the bicarbonate form blue-green deposits where the water stands or evaporates. The leaks appeared at the soldered joints and in the bends, where the wall is thinner or the water more turbulent. The dissolved copper, besides damaging the system, gave the water a metallic taste and was undesirable to drink for long.

## The solutions discussed {#soluzioni}

Ambrogina’s team discussed three interventions. The first was to pressurise the tanks with another gas, for example nitrogen separated from the planet’s air. The idea solved the problem at the root, but the separation of the gases required a plant that the mine did not have. The second was to remove the carbon dioxide from the water before distribution, making it run down a column where it met a flow of air from the colony, poor in carbon dioxide: the dissolved gas passed into the air, as happens with a fizzy drink left open. With the column the concentration fell to about $2\cdot10^{-4}$ moles per litre, and the pH rose again to around 5. It was an improvement, but the water remained aggressive.

The third intervention, adopted together with the second, was a limestone filter: the water passed through a column of calcium carbonate, which reacts with the remaining carbon dioxide according to $\mathrm{CaCO_3}+\mathrm{CO_2}+\mathrm{H_2O}\to\mathrm{Ca^{2+}}+2\,\mathrm{HCO_3^-}$. Every millimole of limestone dissolved consumes a millimole of carbon dioxide and produces two millimoles of bicarbonate. Ambrogina adjusted the filter so that at the outlet the bicarbonate was about 1.6 millimoles per litre, dissolving about 80 milligrams of limestone per litre, while the residual carbon dioxide stayed around 0.2 millimoles per litre. The water then contained a weak acid and its conjugate base in comparable quantities: it was a buffer solution, and the Henderson-Hasselbalch relation gave
$$\mathrm{pH}=pK_{a1}+\log_{10}\frac{[\mathrm{HCO_3^-}]}{[\mathrm{CO_2}]}=6.38+\log_{10}8\approx7.3.$$
The dissolved calcium also helped to form a thin protective layer on the walls of the pipes. After a few months the stains stopped appearing.

## What the case teaches {#lezione}

Tecla sums up three lessons. The first concerns the model: the same equilibrium of carbonic acid leads to a quadratic equation in a closed container and to a square root in a system open towards the gas, and choosing the right model means asking what stays fixed. The second concerns the environment of the planet: an atmosphere of carbon dioxide makes acidic any water that stays exposed to it, and technical choices that seem neutral, like the gas used to pressurise a tank, may have chemical consequences. The third concerns the buffer: with a weak acid and its conjugate base both present, small variations of the carbon dioxide shift the pH only a little, because they enter through the logarithm of their ratio.

## Questions on the case {#esercizi}

::: esercizio The pressure halved [base]
If the tanks had been pressurised to half a bar, with the same air, by how much would the pH of the water have changed?
>>> soluzione
The concentration of carbon dioxide is halved, and $x=\sqrt{K_{a1}C}$ is reduced by a factor $\sqrt2$. The pH increases by $\log_{10}\sqrt2\approx0.15$, from about 3.97 to about 4.12.
:::

::: esercizio A richer buffer [medio]
With a longer filter the bicarbonate reaches 2.4 millimoles per litre and the residual carbon dioxide falls to 0.15 millimoles per litre. What is the pH? How much more limestone dissolves per litre than with the filter of the module?
>>> soluzione
$\mathrm{pH}=6.38+\log_{10}(2.4/0.15)=6.38+\log_{10}16\approx7.58$. The bicarbonate has increased by 0.8 millimoles per litre, which correspond to 0.4 millimoles of limestone, about 40 milligrams more per litre.
:::

::: esercizio Closed or open [avanzato]
A sample of water with 0.028 moles per litre of carbon dioxide is closed in a full bottle, without gas above. Write the equation for $x$ and compare the solution with that of the open system.
>>> soluzione
Now the carbon dioxide that reacts is taken away from the total, and $x^2/(0.028-x)=4.17\cdot10^{-7}$, that is $x^2+4.17\cdot10^{-7}x-1.17\cdot10^{-8}=0$. The positive root is about $1.08\cdot10^{-4}$, practically equal to the open system, because the dissociated fraction is only 0.4 per cent. The difference between the two models becomes important when the dissociated fraction is large.
:::

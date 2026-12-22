---
id: m15
titolo: The margin of the Monolithus Lergi
sottotitolo: [sottotitolo] A granite monolith bears its own weight with an enormous margin; the bridge to engineering goes through the safety factor, which turns every design into an inequality, and arrives at an aerial mast whose length limit is an inequality with a root
tipo: ponte
livello: applica
minuti: 35
luogo: raro:inselberg
concetti: linear inequalities; inequalities with radicals; geometric constraints; transformations that keep or reverse the direction; systems of inequalities
fonti: [fonti] Matematica di base, course book, chapter “Inequalities”, paragraphs “Order, transformations and domain”, “Radicals: first the sign, then the square” and “Geometric constraints and discrete quantities”; Leonhard Euler, Methodus inveniendi lineas curvas, Lausanne, 1744, appendix on elastic curves
c-pb: 2700*g*58/1e6
c-hmax: 150e6/(2700*g)
c-hfs: 150e6/(2700*g)/3
c-rat: 150/(2700*g*58/1e6)
c-Lmax: 3.14159265*sqrt(200e9*3.14159265*0.05^4/4/(20e3*3))
c-mk: 20e3/g
---
## [tit] The monolith {#monolite}

The Monolithus Lergi is a block of granite 58 metres high and 186 long, left standing while erosion removed the more fractured rocks around it. At its base the rock bears the weight of the column above: with a density of 2700 kg/m³ and a gravity {{gRel|2}} times the Earth’s, the pressure is $\rho gh\approx{{pb|1}}$ megapascals. Relieved of the weight of the eroded rocks, the granite expands slightly and peels off in curved sheets parallel to the surface, like the layers of an onion.

Fiammetta Folengo takes Galeazzo Malaspina to the foot of the monolith. She has to design for {{colonia}} an aerial mast to be installed on top of a nearby hill, and wants to show him how engineers turn every design into a series of inequalities. The monolith is a good starting point, because it is a structure that has been standing by itself for a long time.

## [tit] How much granite can bear {#granito}

Sound granite withstands compressions of the order of 100-250 megapascals, depending on the type and the state of the rock. Fiammetta uses a mean value, 150. The condition for the base of a granite column not to shatter is
$$\rho g h\le\sigma,$$
where $\sigma$ is the strength. All the quantities are positive, and dividing by $\rho g$ the direction is preserved: $h\le\sigma/(\rho g)$. With the planet’s values the limit is about {{hmax|0}} metres: a granite column taller than five kilometres would be crushed under its own weight. The monolith, with its 58 metres, has a pressure at its base about {{rat|0}} times smaller than the strength.

Galeazzo remarks that the limit depends on the strength chosen, and Fiammetta invites him to write the interval: with $100\le\sigma\le250$ megapascals, the height limit lies between about 3.4 and 8.5 kilometres. The monolith is in any case very far from the limit, and its stability depends on other things: the fractures, the erosion at its base, earthquakes.

## [tit] The safety factor {#sicurezza}

No engineer designs a structure to work at the limit of its strength. Materials have defects, loads may be greater than expected, measurements have errors. For this reason design codes require the stress to stay below the strength divided by a number greater than 1, the safety factor $S$:
$$\text{stress}\le\frac{\sigma}{S}.$$
With $S=3$, the granite column could be at most about {{hfs|0}} metres high. The inequality stays the same, with a smaller right-hand side. The factor comes from experience more than from mathematics: from past accidents, from the seriousness of the consequences of a failure, and it is higher for a bridge than for a shelf.

## [tit] Codes and numbers {#norme}

Galeazzo asks who decides the safety factor. Fiammetta answers that it is set by technical codes, written by committees of engineers on the basis of experience, and that the value changes with the type of structure, with the material and with the consequences of a failure. For an element whose breaking would endanger people higher factors are chosen; for an element that is easy to inspect and to replace, lower ones. The uncertainty on the loads counts too: the wind on a mast is more variable than its own weight, and the codes treat it with a larger factor. Every choice is still an inequality, but the right-hand side carries within it the memory of past mistakes.

## [tit] The aerial mast {#traliccio}

The aerial mast will have a vertical steel member, a solid bar 10 centimetres in diameter, which bears a load of 20 kilonewtons, the weight of about {{mk|0}} kilograms on this planet. There are two conditions to be respected.

**Crushing.** The stress in the member, the force divided by the area of the cross-section, must stay below the strength of the steel divided by the safety factor. The area of a circle of radius 5 centimetres is about 79 square centimetres, and the stress is about 2.5 megapascals, a hundred times less than the 250 megapascals that a structural steel withstands. This inequality is amply satisfied.

**Instability.** A long thin member may bend sideways long before it is crushed. In 1744 Leonhard Euler calculated the critical load of an elastic rod loaded at its tip, which for a rod with its ends free to rotate is
$$F_{\text{cr}}=\frac{\pi^2EI}{L^2},$$
where $E$ is the elastic modulus of the material, $I$ a quantity that depends on the shape of the cross-section and $L$ the length. With the safety factor the condition is $F\cdot S\le\pi^2EI/L^2$. Fiammetta asks Galeazzo to obtain the length limit.

Galeazzo multiplies both sides by $L^2$, positive, and divides by $F\cdot S$, positive: $L^2\le\pi^2EI/(F S)$. Since $L$ is positive, we can take the root preserving the direction, as the rule for inequalities with radicals teaches: among positive or zero numbers the square and the root preserve the order. We obtain
$$L\le\pi\sqrt{\frac{EI}{FS}}.$$
With $E=200$ gigapascals for the steel, $I=\pi r^4/4$ for a solid circular cross-section, $F=20$ kilonewtons and $S=3$, the limit is about {{Lmax|1}} metres. The member of the design, 8 metres high, respects both conditions; a 15-metre member made of the same bar would violate the second, while still being very far from crushing.

## [tit] A system of conditions {#sistema}

The design is therefore a system of inequalities: one for crushing, one for instability, others for the wind and for the foundations. The solution is the intersection of the sets allowed, and often a single condition decides: here instability, which fixes the maximum length. Galeazzo notices an instructive detail: the length limit grows with the square root of $E$ and of $I$, and so with the square of the radius, because $I$ grows with the fourth power of the radius. Doubling the diameter of the bar makes the length allowed four times as great.

## What remains {#bilancio}

An engineering design is a system of inequalities, each with a safety factor that reduces the right-hand side. The transformations used are those of inequalities: dividing and multiplying by positive quantities, taking roots of positive numbers. The monolith stands with a margin of almost ninety times; the mast, with its thin member, is limited by another inequality, that of instability, which contains a root. Fiammetta signs the design with a member of 8 metres and a safety factor of 3.

## Check questions {#controllo}

::: esercizio [blocco] The granite column [medio]
With a strength of 200 megapascals and a safety factor of 4, what is the maximum height of a granite column on this planet?
>>> soluzione
The condition is $\rho gh\le\sigma/S$, that is $h\le\sigma/(S\rho g)=200\cdot10^6/(4\cdot2700\cdot10.87)\approx1700$ metres. The result is a quarter of the limit we would have with the same strength and without a safety factor, about 6800 metres.
:::

::: esercizio [blocco] The root in the limit [medio]
Why is the direction preserved in passing from $L^2\le\pi^2EI/(FS)$ to $L\le\pi\sqrt{EI/(FS)}$? In which case would the step not be legitimate?
>>> soluzione
Both $L$ and the right-hand side are positive, and among positive numbers the square root preserves the order. If $L$ could be negative, from $L^2\le c$ it would follow only that $-\sqrt c\le L\le\sqrt c$, and taking the root would have to be done with the absolute value.
:::

::: esercizio [blocco] A thicker bar [medio]
With a solid bar 20 centimetres in diameter, all else being equal, what would be the maximum length for instability?
>>> soluzione
$I$ grows with the fourth power of the radius: doubling the radius, $I$ becomes sixteen times as great, and its root four times. The maximum length goes from about 12.7 to about 51 metres.
:::

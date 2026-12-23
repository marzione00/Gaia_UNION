---
id: m09
titolo: From one concentration to another
sottotitolo: In an abandoned outpost of {{pianeta}}, Teresa Oyelaran derives on the wall of a cabin the formulas that link percentage by mass, molarity, molality and mole fraction, and the rule for mixing two solutions, checking them with the laboratory’s concentrated acid
tipo: dimostrazione
livello: approfondisci
minuti: 45
luogo: sito:abbandonato
concetti: molarity; mole fraction and molality; percentages by mass and by volume; dilution; orders of magnitude
fonti: D. C. Harris, Quantitative Chemical Analysis, 9th edition, Freeman, 2015, chapter 1; P. Atkins, J. de Paula, J. Keeler, Atkins’ Physical Chemistry, 11th edition, Oxford University Press, 2018, section 5A; Book of the galaxy, chapter “Solutions and concentration”, section “Mole fraction and molality”
---
## The wall of the outpost {#avamposto}

In an abandoned outpost, a pressurised cabin half a day from {{colonia}} used in the early years for prospecting, Teresa Oyelaran and Park Joon-ho are waiting for a technician to repair their vehicle. Park says that his students get lost when they have to pass from a percentage to a molarity. Teresa picks up a marker and, on a white panel of the cabin, shows that all the conversions arise from three definitions and one further quantity, density.

## The definitions {#definizioni}

Consider a solution of a solute, with molar mass $M$ in grams per mole, in water. The four measures are:

$$w = \frac{m_{\text{solute}}}{m_{\text{solution}}} , \qquad c = \frac{n_{\text{solute}}}{V_{\text{solution}}} , \qquad b = \frac{n_{\text{solute}}}{m_{\text{solvent}}} , \qquad x = \frac{n_{\text{solute}}}{n_{\text{solute}} + n_{\text{solvent}}} ,$$

that is, the mass fraction, the molarity in moles per litre, the molality in moles per kilogram and the mole fraction. The density $\rho$, in grams per millilitre, links the mass of the solution to its volume.

## From mass fraction to molarity {#w-c}

Teresa chooses a litre of solution as the basis. Its mass is $1000\,\rho$ grams, of which $1000\,\rho\,w$ are solute, that is, $1000\,\rho\,w/M$ moles. Dividing by a litre:

$$c = \frac{1000\,\rho\,w}{M} .$$

For hydrochloric acid at 37 per cent, with density 1.18: $c = 1000 \times 1.18 \times 0.37/36.46 \approx 12.0$ M. For sulfuric acid at 96 per cent, with density 1.84: $c \approx 18.0$ M.

## From molarity to molality {#c-b}

Again in a litre of solution there are $c$ moles of solute, with a mass of $cM$ grams. The solvent weighs the difference between the mass of the solution and that of the solute, $1000\,\rho - cM$ grams. The molality, in moles per kilogram of solvent, is therefore

$$b = \frac{1000\,c}{1000\,\rho - c\,M} .$$

For concentrated hydrochloric acid: $b = 1000 \times 12.0/(1180 - 12.0 \times 36.46) \approx 16.1$ moles per kilogram. Inverting the formula one goes back to the molarity:

$$c = \frac{1000\,\rho\,b}{1000 + b\,M} .$$

## The case of dilute solutions {#diluite}

Park asks when the two quantities coincide. Teresa points to the denominator. If the solution is dilute, the mass of the solute in a litre, $cM$, is small compared with a thousand grams, and the density is close to one: then $b \approx c$. For a 0.100 M solution of sodium chloride, with density 1.0024, the difference between molarity and molality is about three and a half parts in a thousand. For the concentrated acid, on the other hand, the molality exceeds the molarity by a third. The practical rule is that the two measures can be exchanged for dilute aqueous solutions, and never for concentrated ones.

## From molality to mole fraction {#b-x}

In a kilogram of solvent there are $b$ moles of solute and $1000/M_{\text{solvent}}$ moles of solvent, 55.5 for water. The mole fraction of the solute is

$$x = \frac{b}{b + 1000/M_{\text{solvent}}} .$$

For the concentrated acid: $x = 16.1/(16.1 + 55.5) \approx 0.22$. For a very dilute solution, $x \approx b/55.5$: a 0.1 molal solution has a mole fraction of about 0.0018.

## When the solute is the majority {#maggioranza}

Park tries the formulas on sulfuric acid at 96 per cent, which in the laboratory stands beside the hydrochloric acid. The molarity, about 18.0, is reasonable. The molality, on the other hand, comes out at about 245 moles per kilogram: in a hundred grams of acid there are 96 grams of sulfuric acid and only four of water, and referring the moles of acid to four grams of water gives an enormous number. The mole fraction clarifies the situation: the sulfuric acid is about 0.82, the water 0.18. In this solution the solute is the main component, and calling water the solvent is only a habit of the label. Teresa draws a rule from this: molality is useful for dilute or moderately concentrated solutions, the mole fraction for all of them, and in particular when two liquids are mixed in similar proportions. The formulas stay exact in every case; it is the choice of the quantity that makes them more or less readable.

## From molarity to mass fraction {#c-w}

Inverting the first formula gives the mass fraction starting from the molarity, $w = cM/(1000\,\rho)$. It is needed, for example, to write on a label the percentage of a solution prepared in moles per litre. A 0.154 M solution of sodium chloride, with a density of about 1.005, has $w = 0.154 \times 58.44/1005 \approx 0.0090$, that is, 0.90 per cent by mass: saline solution.

## Mixing two solutions {#mescolamento}

Finally Teresa derives the rule for mixing. If a volume $V_1$ of a solution of molarity $c_1$ is mixed with a volume $V_2$ of a solution of the same solute of molarity $c_2$, the moles of solute add up, $c_1V_1 + c_2V_2$. If the volumes add up too, the final molarity is

$$c = \frac{c_1V_1 + c_2V_2}{V_1 + V_2} ,$$

an average weighted by the volumes. Dilution is the special case in which the second solution is pure solvent, with $c_2 = 0$: then $c = c_1V_1/(V_1 + V_2)$, which is the rule $c_1V_1 = cV$. The hypothesis that the volumes add up holds well for dilute solutions; for concentrated ones, such as sulfuric acid mixed with water, the final volume can be smaller than the sum by a few per cent, and the formula becomes an approximation.

## What the proof required {#richiesto}

The formulas use only the definitions, the molar masses and the density, and no new physical law. This is why they hold for any solution, provided the density is known. The only approximations appear in the case of dilute solutions, where molarity and molality are treated as one, and in mixing, where the volumes are added. Before setting off again, Park photographs the wall: he will use it as a worksheet for his students.

## Parts per million in the same frame {#ppm}

Park asks where parts per million fit in. Teresa replies that they are a mass fraction multiplied by a million: $\text{ppm} = 10^6\,w$. The first formula therefore becomes $c = \rho\,\text{ppm}/(1000\,M)$, with the concentration in moles per litre and the molar mass in grams per mole. For fresh water, with a density of almost one, one finds the practical rule again: parts per million coincide with milligrams per litre, and the molarity is obtained by dividing the milligrams per litre by a thousand times the molar mass. For a dense brine, on the other hand, the density has to be put in explicitly, as the calculation for the probe’s brine shows.

## Questions {#esercizi}

::: esercizio Molal sodium chloride [avanzato]
A 1.00 molal solution of sodium chloride has a density of 1.037 grams per millilitre. Calculate the molarity.
>>> soluzione
$c = 1000 \times 1.037 \times 1.00/(1000 + 1.00 \times 58.44) \approx 0.980$ M.
:::

::: esercizio Two solutions mixed [medio]
Two hundred millilitres of 0.500 M sodium chloride and 300 millilitres of 0.100 M sodium chloride are mixed. What is the final molarity, if the volumes add up?
>>> soluzione
The moles are $0.100 + 0.030 = 0.130$ in 0.500 litres: the molarity is 0.260 M.
:::

::: esercizio The mass fraction [medio]
A 0.278 M solution of glucose has a density of 1.017 grams per millilitre. What is its mass fraction?
>>> soluzione
$w = cM/(1000\,\rho) = 0.278 \times 180.16/1017 \approx 0.049$, about 4.9 per cent by mass.
:::

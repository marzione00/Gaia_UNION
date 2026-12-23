---
id: m01
titolo: [titolo] Neutral at {{Tc|0}} degrees
sottotitolo: The ionic product of water, neutrality and pH when the water is hot
tipo: capitolo
livello: base
minuti: 40
luogo: colonia
concetti: Arrhenius acids and bases; Brønsted-Lowry acids and bases; autoionisation and ionic product of water; temperature dependence of the ionic product; neutrality; pH and pOH; strong acids and bases; measuring pH with the glass electrode
fonti: A. V. Bandura, S. N. Lvov, The ionization constant of water over wide ranges of temperature and density, Journal of Physical and Chemical Reference Data 35 (2006) 15-30; Book of the galaxy, chapter “Acids, bases and pH”; IUPAC, Measurement of pH. Definition, standards, and procedures, Pure and Applied Chemistry 74 (2002) 2169-2200
c-pkw: 12.598+(Tc-80)*(12.417-12.598)/10
c-kw: 10^(-pkw)
c-pn: pkw/2
c-hn: 10^(-pn)
c-rk: kw/1e-14
c-pb: pkw-3
c-sl: 0.1984*T
c-sl25: 0.1984*298.15
c-dph: 7-pn
c-poh7: pkw-7
c-oh7: 10^(-poh7)
c-r7: oh7/1e-7
c-pk2: pkw-3.699
c-ri: sqrt(rk)
---
## A water too pure to be true {#domanda}

On her first day of work in the laboratory of {{colonia}}, Hana Rautio checks the distilled water of the colony’s plant. The measurement is made as the procedures require, directly in the tank, at the temperature at which the water leaves the still and at which it is kept, insulated from the outside heat, that is, about {{Tc|0}} degrees. The pH meter reads {{pn|2}}. The technician who is with her shakes his head: in his view the water is acidic, perhaps contaminated by the carbon dioxide of the air, and should be thrown away.

Hana asks for the measurement to be repeated in a closed cell, after bubbling through the water a gas free of carbon dioxide. The result does not change. The water is extremely pure, and its pH of {{pn|2}} is exactly what a chemist expects at that temperature. To understand why, one has to go back to what the words acid, base and neutral mean, and to remember that the number 7, associated with neutrality by generations of students, holds only at 25 degrees.

## What makes a solution acidic {#definizioni}

The first modern definition was proposed by Svante Arrhenius at the end of the nineteenth century: an acid is a substance that, dissolved in water, releases hydrogen ions; a base is a substance that releases hydroxide ions. The definition works well for hydrochloric acid and for sodium hydroxide, but it has two limits. The free hydrogen ion, that is, a bare proton, binds at once in water to a molecule of the solvent and forms the hydronium ion, $\mathrm{H_3O^+}$. Besides, substances such as ammonia make water basic without containing hydroxide ions.

In 1923 Johannes Brønsted and Thomas Lowry independently proposed a more general definition, discussed in the section [Acids and bases according to Brønsted and Lowry](unit:chemistry-21#bronsted) of the book: an acid is a species that gives up a proton, a base is a species that accepts it. An acid and a base always act as a pair, because a proton given up has to be accepted by somebody. Seen in this way water is a special substance: it can behave as an acid, giving up a proton and becoming $\mathrm{OH^-}$, and as a base, accepting one and becoming $\mathrm{H_3O^+}$. Substances with this double behaviour are called amphoteric.

## Water that reacts with itself {#autoionizzazione}

Since water is amphoteric, two of its molecules can exchange a proton:

$$\mathrm{H_2O(l)} + \mathrm{H_2O(l)} \rightleftharpoons \mathrm{H_3O^+(aq)} + \mathrm{OH^-(aq)} .$$

The equilibrium lies far to the left: in a litre of pure water at 25 degrees, which contains about 55 moles of molecules, there are only one ten-millionth of a mole of hydronium ions and as many hydroxide ions. The equilibrium constant, written without the concentration of the water, which as a solvent stays practically constant, is called the ionic product of water:

$$K_\mathrm{w} = [\mathrm{H_3O^+}][\mathrm{OH^-}] .$$

At 25 degrees it is $1.0 \times 10^{-14}$. This is the number that fixes neutrality at pH 7: in pure water the two concentrations are equal, and each is the square root of the product, $10^{-7}$ moles per litre.

The ionic product, however, is an equilibrium constant, and like all equilibrium constants it depends on temperature. The self-ionisation reaction absorbs heat: breaking a bond between a proton and one water molecule to carry it to another requires energy. Le Chatelier’s principle, discussed in the chapter [Disturbing the equilibrium](unit:chemistry-20#temperatura), predicts that an increase in temperature shifts the equilibrium in the direction that absorbs heat, that is, towards the ions. The van ’t Hoff equation makes the prediction quantitative, and the measurements confirm it.

| Temperature | $K_\mathrm{w}$ | $\mathrm{p}K_\mathrm{w}$ | neutral pH |
|---|---|---|---|
| 0 °C | $1.1 \times 10^{-15}$ | 14.94 | 7.47 |
| 25 °C | $1.0 \times 10^{-14}$ | 14.00 | 7.00 |
| 37 °C | $2.4 \times 10^{-14}$ | 13.62 | 6.81 |
| {{Tc|0}} °C, {{pianeta}} | ${{kw}}$ | {{pkw|2}} | {{pn|2}} |
| 100 °C | $5.6 \times 10^{-13}$ | 12.25 | 6.13 |

At {{Tc|0}} degrees the ionic product is about {{rk|0}} times greater than at 25 degrees. In the water of the tank at {{colonia}} there are therefore many more hydronium ions than in pure water on Earth at room temperature, and as many extra hydroxide ions.

## Neutrality is not a number {#neutralita}

The decisive point is the definition of a neutral solution. A solution is neutral when the concentrations of the hydronium ion and of the hydroxide ion are equal; it is acidic when the first prevails, basic when the second prevails. The definition mentions no pH value. In pure water the two concentrations are equal by construction, because every molecule that becomes $\mathrm{H_3O^+}$ makes another become $\mathrm{OH^-}$: pure water is neutral at any temperature.

The pH of neutral water is obtained from the root of the ionic product:

$$[\mathrm{H_3O^+}] = \sqrt{K_\mathrm{w}} \qquad \Rightarrow \qquad \mathrm{pH}_\text{neutral} = \tfrac{1}{2}\,\mathrm{p}K_\mathrm{w} .$$

At {{Tc|0}} degrees the concentration of the hydronium ion in pure water is about ${{hn}}$ moles per litre, and the pH is {{pn|2}}. The technician had compared the value with 7 and concluded that the water was acidic. The right comparison was with {{pn|2}}, and the water turned out perfectly neutral. Water with a pH of 7 at that temperature would instead be slightly basic: its concentration of hydronium ion would be {{dph|2}} logarithmic units below the neutral one, and the hydroxide ion would prevail.

## pH and pOH on the planet {#poh}

From the ionic product one obtains a relation that the book writes for 25 degrees. Taking the negative logarithm of the two sides of $K_\mathrm{w} = [\mathrm{H_3O^+}][\mathrm{OH^-}]$ gives

$$\mathrm{pH} + \mathrm{pOH} = \mathrm{p}K_\mathrm{w} ,$$

which at 25 degrees gives the familiar 14, and at {{Tc|0}} degrees gives about {{pkw|2}}. The difference counts in calculations. A solution of sodium hydroxide with a concentration of $1.0 \times 10^{-3}$ moles per litre, which is a strong base and dissociates completely, has a pOH of 3 at any temperature, because the concentration of the hydroxide ion depends only on how much base has been dissolved. Its pH, however, is 11 at 25 degrees and about {{pb|2}} in the colony’s tanks. For a strong acid the opposite happens: a solution of hydrochloric acid of $1.0 \times 10^{-3}$ moles per litre has a pH of 3 at any temperature, and its pOH changes.

The practical rule is simple. For strong acids the pH is calculated directly from the concentration of the acid; for strong bases one calculates the pOH and passes to the pH by subtracting it from $\mathrm{p}K_\mathrm{w}$, with the value of $\mathrm{p}K_\mathrm{w}$ at the temperature of the solution. Anyone who uses 14 out of habit, on the planet, is wrong by more than one and a half units.

## Counting ions with a current {#conducibilita}

How is such a small concentration of ions measured? The historical method, which Hana still uses to check the still, is electrical conductivity. A current passes through a solution because the ions move towards the electrodes; water without ions would be a perfect insulator. At the end of the nineteenth century Friedrich Kohlrausch and his collaborators distilled water repeatedly, in closed vessels, until they obtained a liquid that conducted less and less. At a certain point the conductivity stopped decreasing: what remained was the current carried by the ions that water produces by itself. From that minimum value, knowing how fast the hydronium ion and the hydroxide ion move, one obtains their concentration, and hence the ionic product.

Today the ultrapure water of laboratories is certified in exactly this way: at 25 degrees its resistivity is about 18.2 megaohm centimetres (MΩ·cm), the limiting value due to self-ionisation alone. Every ionic impurity lowers the resistivity. In the laboratory of {{colonia}} the instrument on the still shows a much lower resistivity, and an inexperienced colleague might think of a contamination. The reason is once again temperature: at {{Tc|0}} degrees the ions produced by the water are about {{ri|1}} times more numerous, because their concentration grows as the root of the ionic product, and they move faster in a less viscous liquid. Both effects increase the conductivity. To compare hot water with terrestrial specifications, the instrument has to bring the measurement back to the reference temperature, with a correction that for almost pure water is particularly large.

## What the pH meter really measures {#strumento}

The colony’s pH meter measures a potential difference between a glass electrode, sensitive to the hydronium ion, and a reference electrode. The theory, developed in the chapter [Oxidation, reduction and electrochemistry](unit:chemistry-23#nernst), says that the potential changes by a fixed amount for every unit of pH, and that this amount is proportional to the absolute temperature: about {{sl25|1}} millivolts per unit at 25 degrees, about {{sl|1}} millivolts at {{Tc|0}} degrees. An instrument calibrated at 25 degrees and used on a hot sample would get the conversion from millivolts to pH wrong.

This is why modern pH meters have a temperature probe and automatic compensation. It is important to understand what it compensates for: the compensation corrects the response of the electrode, that is, the number of millivolts per unit of pH. It does not correct the sample. If a solution is measured hot and then cold, its real pH changes, because the ionic product and the equilibria of the dissolved acids and bases change; an instrument with automatic compensation will correctly show two different values. The colony’s procedures, which follow the international recommendations on the measurement of pH, require every value to be reported together with the temperature of measurement, in the form “pH {{pn|2}} at {{Tc|0}} °C”.

## Why life does not notice {#biologia}

One may ask whether neutral water with a pH of {{pn|2}} is less suited to life than neutral water with a pH of 7. Cells respond to the concentrations of the ions and to their ratio, and the pH number is only the way in which we write them. The enzymes of an organism that lives at {{Tc|0}} degrees are adapted to that temperature and to that ionic product, as human enzymes are adapted to the 37 degrees of the body, where neutrality corresponds to pH 6.81 and blood, with its pH of 7.4, is therefore slightly basic. The biological crusts that cover the hot rocks around {{colonia}} thrive in waters that, read with terrestrial habits, would look acidic.

::: sintesi What to take away
- A Brønsted acid gives up a proton, a base accepts it; water can do both.
- The ionic product $K_\mathrm{w} = [\mathrm{H_3O^+}][\mathrm{OH^-}]$ grows with temperature, because self-ionisation absorbs heat.
- A solution is neutral when $[\mathrm{H_3O^+}] = [\mathrm{OH^-}]$; the neutral pH is $\frac{1}{2}\mathrm{p}K_\mathrm{w}$, that is, 7 at 25 degrees and about {{pn|2}} at {{Tc|0}} degrees.
- $\mathrm{pH} + \mathrm{pOH} = \mathrm{p}K_\mathrm{w}$ at the temperature of the solution.
- A pH value without a temperature is incomplete information.
:::

## Check questions {#controllo}

::: esercizio pH 7 when hot [base]
A solution has a pH of 7.00 at {{Tc|0}} °C. Is it acidic, neutral or basic? Calculate the ratio between the concentration of the hydroxide ion and that of the hydronium ion.
>>> soluzione
It is basic, because the neutral pH at that temperature is about {{pn|2}}. The pOH is ${{pkw|2}} - 7.00 \approx {{poh7|2}}$, so $[\mathrm{OH^-}] \approx {{oh7}}$ M against $[\mathrm{H_3O^+}] = 1.0 \times 10^{-7}$ M: the hydroxide ion is about {{r7|0}} times more abundant.
:::

::: esercizio The strong base in the tank [base]
Calculate the pH of a solution of potassium hydroxide $2.0 \times 10^{-4}$ M at 25 °C and at {{Tc|0}} °C.
>>> soluzione
Potassium hydroxide is a strong base, so $[\mathrm{OH^-}] = 2.0 \times 10^{-4}$ M and the pOH is 3.70 at both temperatures. The pH is $14.00 - 3.70 = 10.30$ at 25 °C and about ${{pkw|2}} - 3.70 \approx {{pk2|2}}$ at {{Tc|0}} °C.
:::

::: esercizio The technician’s reasoning [medio]
The technician maintains that the water in the tank, with a pH of {{pn|2}}, is acidic “because the pH is less than 7”. Write the correction in three lines, using the definition of neutrality.
>>> soluzione
A solution is neutral when the concentrations of hydronium ion and hydroxide ion are equal. In pure water they are equal at every temperature, and at {{Tc|0}} °C this happens at pH {{pn|2}}, half of $\mathrm{p}K_\mathrm{w} \approx {{pkw|2}}$. The value 7 as a threshold holds only at 25 °C.
:::

::: esercizio The conductivity of the still [medio]
Why does pure water at {{Tc|0}} °C conduct the current better than pure water at 25 °C? Point out the two effects and estimate the first with the ratio between the ionic products.
>>> soluzione
The first effect is the number of ions: the concentration of each is $\sqrt{K_\mathrm{w}}$, and the ratio between the ionic products, about {{rk|0}}, gives a factor $\sqrt{{{rk|0}}} \approx {{ri|1}}$ in the concentrations. The second is mobility: in hot water, which is less viscous, the ions move faster towards the electrodes.
:::

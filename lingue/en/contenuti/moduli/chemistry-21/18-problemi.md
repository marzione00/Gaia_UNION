---
id: m18
titolo: Problem bank on acids, bases and pH
sottotitolo: Twelve problems on three levels, with the waters and the numbers of {{pianeta}}
tipo: problemi
livello: applica
minuti: 75
luogo: base
concetti: pH and pOH; neutrality; temperature dependence of the ionic product; strong acids and bases; weak acids and acid constant; weak bases and base constant; relation between Ka and Kb; Henry's law; carbonate equilibria and precipitation of limestone; neutralisation and stoichiometry; dilution and pH; indicators and transition range
fonti: Book of the galaxy, chapter “Acids, bases and pH”; L. N. Plummer, E. Busenberg, Geochimica et Cosmochimica Acta 46 (1982) 1011-1040; A. V. Bandura, S. N. Lvov, Journal of Physical and Chemical Reference Data 35 (2006) 15-30; original problems written for this planet
c-pkw: 12.598+(Tc-80)*(12.417-12.598)/10
c-pn: pkw/2
c-p4: pkw-2.4
c-hac: sqrt(1.8e-5*0.050)
c-phac: -log10(hac)
c-kb: 1e-14/1.8e-5
c-ohb: sqrt(kb*0.10)
c-phb: 14+log10(ohb)
c-lkh: 108.3865+0.01985076*T-6919.53/T-40.45154*log10(T)+669365/T^2
c-kh: 10^lkh
c-pco2: co2*pBar/1.01325
c-cq: kh*pco2
---
## How to use the bank {#uso}

The problems are divided into three levels. The basic ones require a definition or one step; the intermediate ones an equilibrium or a balance; the advanced ones reasoning in several steps or the assessment of an approximation. Where it is needed, the temperature is given: in the absence of indications, the values refer to 25 °C.

## Basic level {#base}

::: esercizio From pH to concentration [base]
A water has a pH of 3.40. Calculate $[\mathrm{H_3O^+}]$ and, at 25 °C, $[\mathrm{OH^-}]$.
>>> soluzione
$[\mathrm{H_3O^+}] = 10^{-3.40} \approx 4.0 \times 10^{-4}$ M; $[\mathrm{OH^-}] = 10^{-14}/4.0 \times 10^{-4} = 2.5 \times 10^{-11}$ M.
:::

::: esercizio Neutrality on the planet [base]
What is the pH of pure water at {{Tc|0}} °C, if $\mathrm{p}K_\mathrm{w}$ is {{pkw|2}}? Is a sample with a pH of 6.5 at that temperature acidic or basic?
>>> soluzione
Neutral pH $= {{pkw|2}}/2 \approx {{pn|2}}$. The sample, with a pH greater than the neutral value, is slightly basic.
:::

::: esercizio Conjugate pairs [base]
Write the conjugate base of $\mathrm{HSO_4^-}$, $\mathrm{NH_4^+}$, $\mathrm{H_2O}$ and the conjugate acid of $\mathrm{CO_3^{2-}}$, $\mathrm{NH_3}$, $\mathrm{H_2O}$.
>>> soluzione
Conjugate bases: $\mathrm{SO_4^{2-}}$, $\mathrm{NH_3}$, $\mathrm{OH^-}$. Conjugate acids: $\mathrm{HCO_3^-}$, $\mathrm{NH_4^+}$, $\mathrm{H_3O^+}$.
:::

::: esercizio A hot strong base [base]
Calculate the pH of a 0.0040 M solution of sodium hydroxide at 25 °C and at {{Tc|0}} °C.
>>> soluzione
pOH $= -\log 0.0040 \approx 2.40$ at both temperatures. pH $= 11.60$ at 25 °C and about ${{pkw|2}} - 2.40 \approx {{p4|2}}$ at {{Tc|0}} °C.
:::

## Intermediate level {#intermedio}

::: esercizio The canteen vinegar [medio]
Calculate the pH of a 0.050 M solution of acetic acid ($K_\mathrm{a} = 1.8 \times 10^{-5}$) and check the approximation.
>>> soluzione
$[\mathrm{H_3O^+}] \approx \sqrt{1.8 \times 10^{-5} \times 0.050} \approx {{hac}}$ M, pH about {{phac|2}}. The degree of dissociation is about 1.9%, below 5%: the approximation holds.
:::

::: esercizio Sodium acetate [medio]
Calculate the pH of a 0.10 M solution of sodium acetate at 25 °C.
>>> soluzione
$K_\mathrm{b} = K_\mathrm{w}/K_\mathrm{a} \approx {{kb}}$; $[\mathrm{OH^-}] \approx \sqrt{K_\mathrm{b} \times 0.10} \approx {{ohb}}$ M; pOH about 5.13 and pH about {{phb|2}}.
:::

::: esercizio The gas in the tank [medio]
With Henry’s constant at {{Tc|0}} °C, about {{kh|4}} mol/(L·atm), and the partial pressure of carbon dioxide, about {{pco2|4}} atm, calculate the concentration of $\mathrm{CO_2(aq)}$ in water in the open.
>>> soluzione
$[\mathrm{CO_2(aq)}] = K_\mathrm{H}\,p_\mathrm{CO_2} \approx {{cq}}$ mol/L.
:::

::: esercizio A titration in the field [medio]
To titrate 25.0 mL of a mine water to pH 8.3, 21.0 mL of 0.0050 M sodium hydroxide are needed. Calculate the total acidity and the theoretical mass of limestone for neutralising one cubic metre of that water.
>>> soluzione
Moles of base: $0.0210 \times 0.0050 = 1.05 \times 10^{-4}$; acidity $= 1.05 \times 10^{-4}/0.0250 = 4.2 \times 10^{-3}$ mol/L. For a thousand litres there are 4.2 moles of hydronium ion to be neutralised, that is, 2.1 moles of calcium carbonate are needed, about 210 g.
:::

## Advanced level {#avanzato}

::: esercizio Hydrogencarbonate at two temperatures [avanzato]
Calculate the pH of a solution of sodium hydrogencarbonate with $\mathrm{p}K_1 = 6.35$ and $\mathrm{p}K_2 = 10.33$ at 25 °C, and with $\mathrm{p}K_1 = 6.36$ and $\mathrm{p}K_2 = 10.13$ at {{Tc|0}} °C. State the condition that makes the formula valid.
>>> soluzione
$\mathrm{pH} = \frac{1}{2}(\mathrm{p}K_1 + \mathrm{p}K_2)$: about 8.34 at 25 °C and about 8.25 at {{Tc|0}} °C. The formula holds if the concentration of the hydrogencarbonate is much greater than $K_1$ and if $K_2 C$ is much greater than $K_\mathrm{w}$.
:::

::: esercizio Saturated or not [avanzato]
A water at {{Tc|0}} °C contains calcium at $2.0 \times 10^{-3}$ M and hydrogencarbonate at $3.0 \times 10^{-3}$ M, and has a pH of 7.5. With $\mathrm{p}K_2 = 10.13$ and $K_\mathrm{s} = 8.4 \times 10^{-10}$, decide whether it deposits calcite.
>>> soluzione
$[\mathrm{CO_3^{2-}}] = 3.0 \times 10^{-3} \times 10^{7.5 - 10.13} \approx 7.0 \times 10^{-6}$ M; $\Omega = 2.0 \times 10^{-3} \times 7.0 \times 10^{-6}/8.4 \times 10^{-10} \approx 17$. The water is supersaturated and can deposit calcite.
:::

::: esercizio The extremely dilute acid [avanzato]
Calculate the pH of a $5.0 \times 10^{-8}$ M solution of nitric acid at 25 °C. Why is the answer 7.30 wrong?
>>> soluzione
One uses $[\mathrm{H_3O^+}] = C/2 + \sqrt{C^2/4 + K_\mathrm{w}}$, which gives about $1.28 \times 10^{-7}$ M and a pH of about 6.89. The value 7.30 ignores the hydronium ions of the water and would describe a basic solution obtained by adding an acid.
:::

::: esercizio Judging the indicator [avanzato]
A technician uses bromothymol blue (transition range 6.0-7.6 at 25 °C) directly in the water of a spring at {{Tc|0}} °C and concludes from the colour that the water is neutral. Point out two reasons why the conclusion is doubtful.
>>> soluzione
The transition range was determined at 25 °C, and the constant of the indicator changes with temperature. Besides, neutrality at {{Tc|0}} °C corresponds to a pH of about {{pn|2}}, and an intermediate colour at that temperature may indicate a basic water.
:::

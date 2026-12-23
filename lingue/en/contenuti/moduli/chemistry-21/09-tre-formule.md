---
id: m09
titolo: Three formulas and where they come from
sottotitolo: The product of the constants of a conjugate pair, the square root of weak acids and the pH of amphoteric species
tipo: dimostrazione
livello: approfondisci
minuti: 40
luogo: sito:osservatorio
concetti: relation between Ka and Kb; weak acids and acid constant; weak bases and base constant; autoionisation and ionic product of water; polyprotic acids and carbonic acid; conjugate pairs
fonti: Book of the galaxy, chapter “Acids, bases and pH”, sections on weak acids, on conjugate pairs and on polyprotic acids; D. C. Harris, Quantitative Chemical Analysis, chapters on monoprotic and polyprotic acid–base equilibria; L. N. Plummer, E. Busenberg, Geochimica et Cosmochimica Acta 46 (1982) 1011-1040, for the constants of carbonic acid
c-lk1: -356.3094-0.06091964*T+21834.37/T+126.8339*log10(T)-1684915/T^2
c-lk2: -107.8871-0.03252849*T+5151.79/T+38.92561*log10(T)-563713.9/T^2
c-pka1: -lk1
c-pka2: -lk2
c-phb: (pka1+pka2)/2
c-pkw: 12.598+(Tc-80)*(12.417-12.598)/10
c-pkb: pkw-pka2
c-rat: 10^(7.3-pka1)
c-rat8: 10^(8-pka1)
---
## Why prove anything {#scopo}

In the ruined observatory on the ridge, where Selin’s team has set up a small field laboratory, Hana Rautio gives a lesson for the colony’s technicians. The pH calculations they use every day are based on three formulas: $K_\mathrm{a} K_\mathrm{b} = K_\mathrm{w}$, $[\mathrm{H_3O^+}] = \sqrt{K_\mathrm{a} C}$ and $\mathrm{pH} = \frac{1}{2}(\mathrm{p}K_1 + \mathrm{p}K_2)$. The three formulas have a very different status. The first is exact. The second is an approximation, valid under precise conditions. The third is an approximation of an approximation. Knowing how they are derived makes it possible to know when to use them without fear and when to distrust them.

## First formula: the constants of a conjugate pair {#kakb}

Consider a weak acid HA and its conjugate base $\mathrm{A^-}$. The acid gives up a proton to the water, the base receives one from the water:

$$\mathrm{HA} + \mathrm{H_2O} \rightleftharpoons \mathrm{H_3O^+} + \mathrm{A^-}, \qquad K_\mathrm{a} = \frac{[\mathrm{H_3O^+}][\mathrm{A^-}]}{[\mathrm{HA}]} ,$$

$$\mathrm{A^-} + \mathrm{H_2O} \rightleftharpoons \mathrm{HA} + \mathrm{OH^-}, \qquad K_\mathrm{b} = \frac{[\mathrm{HA}][\mathrm{OH^-}]}{[\mathrm{A^-}]} .$$

When the two expressions are multiplied, the concentrations of HA and of $\mathrm{A^-}$ cancel:

$$K_\mathrm{a} K_\mathrm{b} = \frac{[\mathrm{H_3O^+}][\mathrm{A^-}]}{[\mathrm{HA}]} \cdot \frac{[\mathrm{HA}][\mathrm{OH^-}]}{[\mathrm{A^-}]} = [\mathrm{H_3O^+}][\mathrm{OH^-}] = K_\mathrm{w} .$$

The result also has a chemical reading. Adding the two reactions gives the self-ionisation of water, and the constant of a sum of reactions is the product of the constants. No approximation has been made: the relation holds at every temperature, provided that all three constants refer to the same temperature. On a logarithmic scale it follows that $\mathrm{p}K_\mathrm{a} + \mathrm{p}K_\mathrm{b} = \mathrm{p}K_\mathrm{w}$, that is, 14 at 25 degrees and about {{pkw|2}} at {{Tc|0}} degrees. The carbonate ion, the conjugate base of hydrogencarbonate, therefore has at {{Tc|0}} degrees a $\mathrm{p}K_\mathrm{b}$ of about {{pkb|2}}.

::: figura libro-coppie
{"w":660,"h":250,"items":[{"t":"text","p":[90,130],"s":"HA","c":"force4","size":20},{"t":"text","p":[90,158],"s":"acid","c":"muted","size":11},{"t":"text","p":[240,130],"s":"H₂O","c":"force2","size":20},{"t":"text","p":[240,158],"s":"base","c":"muted","size":11},{"t":"text","p":[420,130],"s":"A⁻","c":"force2","size":20},{"t":"text","p":[420,158],"s":"conjugate base","c":"muted","size":11},{"t":"text","p":[570,130],"s":"H₃O⁺","c":"force4","size":20},{"t":"text","p":[570,158],"s":"conjugate acid","c":"muted","size":11},{"t":"text","p":[165,130],"s":"+","c":"ax","size":18},{"t":"text","p":[495,130],"s":"+","c":"ax","size":18},{"t":"text","p":[330,130],"s":"⇌","c":"ax","size":22},{"t":"poly","pts":[[90,100],[90,70],[420,70],[420,100]],"c":"force3","w":1.6},{"t":"text","p":[255,62],"s":"conjugate pair 1","c":"force3","size":12},{"t":"poly","pts":[[240,176],[240,206],[570,206],[570,176]],"c":"force","w":1.6},{"t":"text","p":[405,226],"s":"conjugate pair 2","c":"force","size":12},{"t":"arrow","p":[110,112,220,112],"c":"accent","w":1.6,"head":7},{"t":"text","p":[165,96],"s":"H⁺","c":"accent","size":12}]}
---
The two conjugate pairs in the reaction of an acid $\mathrm{HA}$ with water. The acid donates the proton to water, which behaves as a base; the products are the conjugate base of the acid and the conjugate acid of water.
:::

## Second formula: the square root {#radice}

A solution contains a weak acid HA with analytical concentration $C$, that is, the quantity of acid dissolved per litre. The unknowns are four: $[\mathrm{HA}]$, $[\mathrm{A^-}]$, $[\mathrm{H_3O^+}]$ and $[\mathrm{OH^-}]$. Four equations are needed.

1. The acidity constant, written above.
2. The ionic product, $K_\mathrm{w} = [\mathrm{H_3O^+}][\mathrm{OH^-}]$.
3. The mass balance: all the acid dissolved is either undissociated or dissociated, $C = [\mathrm{HA}] + [\mathrm{A^-}]$.
4. The charge balance: $[\mathrm{H_3O^+}] = [\mathrm{A^-}] + [\mathrm{OH^-}]$.

The system is exact and leads to an equation of third degree in $x = [\mathrm{H_3O^+}]$. It is simplified with two assumptions, each of which is checked at the end.

**First assumption: the hydronium ions of the water are negligible.** If the acid is concentrated enough, $[\mathrm{OH^-}]$ is much smaller than $[\mathrm{A^-}]$ and the charge balance becomes $x = [\mathrm{A^-}]$. The mass balance gives $[\mathrm{HA}] = C - x$, and the constant becomes

$$K_\mathrm{a} = \frac{x^2}{C - x} \qquad \Rightarrow \qquad x^2 + K_\mathrm{a} x - K_\mathrm{a} C = 0 ,$$

an equation of second degree with a single positive solution. The assumption is good when $K_\mathrm{a} C$ is much greater than $K_\mathrm{w}$: for a weak acid at {{Tc|0}} degrees, where $K_\mathrm{w}$ is about thirty times greater than at 25, the condition is a little more restrictive.

**Second assumption: the acid dissociates little.** If $x$ is much smaller than $C$, the denominator $C - x$ can be replaced by $C$, and one obtains

$$x^2 = K_\mathrm{a} C \qquad \Rightarrow \qquad [\mathrm{H_3O^+}] = \sqrt{K_\mathrm{a} C} .$$

The degree of dissociation, $\alpha = x/C$, is then $\sqrt{K_\mathrm{a}/C}$. The chemists’ practical rule accepts the approximation if $\alpha$ is less than 5%, that is, if $K_\mathrm{a}/C$ is less than about 0.0025. When the rule is not satisfied, as for the sulfur dioxide of the dialogue on the lava lake, one goes back to the equation of second degree.

The derivation also explains a fact observed in the mistake at the mine: on diluting a weak acid, $C$ decreases, $\alpha$ increases and the pH rises by half a unit for every factor of ten, as long as the second assumption holds. When the dilution is taken to the point where $\alpha$ is close to 1, the weak acid behaves like a strong one.

## Third formula: the pH of an amphoteric species {#anfotera}

The hydrogencarbonate ion, present in the travertine springs and in sodium hydrogencarbonate, can give up a proton and accept one. A solution of sodium hydrogencarbonate of concentration $C$ therefore contains carbon dioxide, hydrogencarbonate, carbonate, hydronium ion and hydroxide ion. To find the pH it is best to use a proton balance: every proton gained by somebody has been lost by somebody else. Compared with the starting species, $\mathrm{HCO_3^-}$ and $\mathrm{H_2O}$, a proton has been gained by $\mathrm{CO_2(aq)}$ and $\mathrm{H_3O^+}$, and lost by $\mathrm{CO_3^{2-}}$ and $\mathrm{OH^-}$:

$$[\mathrm{CO_2(aq)}] + [\mathrm{H_3O^+}] = [\mathrm{CO_3^{2-}}] + [\mathrm{OH^-}] .$$

The species are expressed with the constants, calling $h = [\mathrm{H_3O^+}]$ and supposing that almost all the carbon remains hydrogencarbonate, $[\mathrm{HCO_3^-}] \approx C$:

$$\frac{hC}{K_1} + h = \frac{K_2 C}{h} + \frac{K_\mathrm{w}}{h} .$$

Multiplying by $h$ and collecting terms:

$$h^2\left(\frac{C}{K_1} + 1\right) = K_2 C + K_\mathrm{w} \qquad \Rightarrow \qquad h = \sqrt{\frac{K_1 (K_2 C + K_\mathrm{w})}{C + K_1}} .$$

If the concentration is much greater than $K_1$ and $K_2 C$ is much greater than $K_\mathrm{w}$, the sums reduce to the larger terms and what remains is

$$h = \sqrt{K_1 K_2} \qquad \Rightarrow \qquad \mathrm{pH} = \tfrac{1}{2}\left(\mathrm{p}K_1 + \mathrm{p}K_2\right) .$$

The result is remarkable because it is independent of the concentration: a dilute hydrogencarbonate solution and a concentrated one have the same pH, provided that neither of the two final approximations falls. At 25 degrees the value is about 8.3; at {{Tc|0}} degrees, with the planet’s constants, about {{phb|2}}. For very dilute solutions the term $K_\mathrm{w}$ and the term $K_1$ in the denominator become important again, and the pH approaches the neutral one.

## A check on the planet’s springs {#controllo-sorgenti}

Hana closes the lesson with an application. A technician measured the pH of the Travertine Mouth and found a value close to 7.3, much lower than the pH of a hydrogencarbonate solution, which at {{Tc|0}} degrees ought to be about {{phb|2}}. The water of the spring does indeed contain a great deal of hydrogencarbonate. Where does the difference lie?

The third formula presupposes that the only source of carbon dioxide is the hydrogencarbonate ion itself, which turns partly into acid and partly into carbonate. The water of the spring, instead, arrives from underground laden with excess carbon dioxide, dissolved at high pressure. The proton balance written above no longer holds, because the solution contains carbon dioxide that no hydrogencarbonate ion has produced. In this case it is best to use directly the ratio between acid and conjugate base:

$$\mathrm{pH} = \mathrm{p}K_1 + \log\frac{[\mathrm{HCO_3^-}]}{[\mathrm{CO_2(aq)}]} ,$$

which is obtained by taking the logarithm of the expression of $K_1$ and which the chapter [Buffer solutions](unit:chemistry-22#henderson) of the book presents as the Henderson–Hasselbalch equation. With a pH of 7.3 and $\mathrm{p}K_1$ of about {{pka1|2}}, the ratio is about {{rat|0}}: for every molecule of dissolved carbon dioxide there are about {{rat|0}} hydrogencarbonate ions. As the gas escapes along the terraces the ratio grows and the pH rises towards the value of pure hydrogencarbonate, which the water reaches only after losing almost all the excess gas. Formulas and measurement are therefore consistent, because they describe two different situations, and choosing the right one requires knowing where the water comes from.

## What has been learnt {#conclusione}

The three formulas are born of the same ingredients: equilibrium constants, ionic product, balances of mass, charge or protons. Every time one simplifies, one makes an assumption about which terms are small, and every assumption is verified at the end by comparing the values found. This habit distinguishes a reasoned pH calculation from a formula applied from memory.

## Check questions {#controllo}

::: esercizio The constant of the base [base]
Acetic acid has $K_\mathrm{a} = 1.8 \times 10^{-5}$ at 25 °C. Calculate $K_\mathrm{b}$ of the acetate ion at the same temperature.
>>> soluzione
$K_\mathrm{b} = K_\mathrm{w}/K_\mathrm{a} = 1.0 \times 10^{-14}/1.8 \times 10^{-5} \approx 5.6 \times 10^{-10}$.
:::

::: esercizio The 5% criterion [medio]
For what concentrations of acetic acid is the approximation $[\mathrm{H_3O^+}] = \sqrt{K_\mathrm{a} C}$ acceptable according to the 5% rule?
>>> soluzione
What is required is $\sqrt{K_\mathrm{a}/C} < 0.05$, that is, $C > K_\mathrm{a}/0.0025 = 1.8 \times 10^{-5}/0.0025 \approx 7 \times 10^{-3}$ mol/L. For more dilute solutions the equation of second degree is best.
:::

::: esercizio Dilute hydrogencarbonate [avanzato]
Using the complete formula for the hydrogencarbonate ion, explain why a $1.0 \times 10^{-6}$ mol/L solution of sodium hydrogencarbonate has a pH close to the neutral one and far from 8.3.
>>> soluzione
With $C = 10^{-6}$ mol/L the term $C$ in the denominator exceeds $K_1 \approx 4.5 \times 10^{-7}$ by a factor of 2 only, and above all $K_2 C \approx 5 \times 10^{-17}$ is much smaller than $K_\mathrm{w}$. The formula becomes approximately $h = \sqrt{K_1 K_\mathrm{w}/(C + K_1)}$, which at 25 °C gives $h \approx 5.5 \times 10^{-8}$ mol/L and a pH of about 7.3: the solution is so dilute that its pH is dominated by the water.
:::

::: esercizio The ratio at the spring [medio]
Further down the terraces the water has a pH of 8.0 at {{Tc|0}} °C. Calculate the ratio between hydrogencarbonate and dissolved carbon dioxide and compare it with that at the mouth of the spring.
>>> soluzione
$[\mathrm{HCO_3^-}]/[\mathrm{CO_2(aq)}] = 10^{8.0 - {{pka1|2}}} \approx {{rat8|0}}$. At the mouth, with a pH of 7.3, the ratio was about {{rat|0}}: degassing has multiplied it by $10^{0.7} \approx 5$.
:::

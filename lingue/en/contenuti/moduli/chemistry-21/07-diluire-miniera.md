---
id: m07
titolo: Just add water
sottotitolo: The plan to dilute the acidic water of the mine, and the three mistakes it contains
tipo: errore
livello: base
minuti: 25
luogo: sito:miniera
concetti: dilution and pH; strong acids and bases; weak acids and acid constant; autoionisation and ionic product of water; neutrality; neutralisation and stoichiometry
fonti: Book of the galaxy, chapters “Solutions and concentration” and “Acids, bases and pH”; A. V. Bandura, S. N. Lvov, Journal of Physical and Chemical Reference Data 35 (2006) 15-30, for the ionic product of water at high temperature
c-pkw: 12.598+(Tc-80)*(12.417-12.598)/10
c-kw: 10^(-pkw)
c-pn: pkw/2
c-c0: 10^(-2.5)
c-c3: c0/1000
c-h3: c3/2+sqrt(c3^2/4+kw)
c-ph3: -log10(h3)
c-c4: c0/10000
c-h4: c4/2+sqrt(c4^2/4+kw)
c-ph4: -log10(h4)
c-c6: c0/1000000
c-h6: c6/2+sqrt(c6^2/4+kw)
c-ph6: -log10(h6)
c-qm: 1.5
c-qd: qm*10000/1000
c-mol: c0*qm*3600
c-mold: mol*dayH
---
## The plan {#piano}

From the lowest gallery of the working mine of {{colonia}} comes a trickle of orange water, about {{qm|1}} litres per second, with a pH of 2.5. It is water that has crossed rocks rich in iron sulfides: in contact with air and water the sulfides are oxidised, produce sulfuric acid and dissolve the iron, which then precipitates as hydroxide and colours the trickle. The colony’s regulations forbid discharging such acidic water into the nearby stream.

Ilya Varga, the shift foreman, proposes a simple solution. “Every time I dilute it ten times, the pH goes up by one unit. If I mix the water from the gallery with a thousand times its volume of water from the stream I get to pH 5.5; with ten thousand times I get to 6.5, and the water even turns basic. No lime to buy, just add water.”

## Why it seems right {#plausibile}

The reasoning starts from a true fact. For a highly concentrated strong acid, the concentration of the hydronium ion is equal to that of the acid; diluting ten times divides the concentration by ten, and the pH, which is the negative logarithm, increases by one unit. Textbook exercises on dilutions often use precisely this case, and the rule “ten times, one unit” becomes a habit. Ilya’s plan, however, contains three mistakes, each linked to a different idea.

## First mistake: going beyond neutrality {#neutralita}

The rule holds as long as the hydronium ion of the acid is much more abundant than that produced by the water itself. When the dilution is extreme, the self-ionisation of water begins to count and the rule ceases to hold. The exact calculation, for a strong acid of concentration $C$, starts from the charge balance and from the ionic product:

$$[\mathrm{H_3O^+}] = C + [\mathrm{OH^-}] = C + \frac{K_\mathrm{w}}{[\mathrm{H_3O^+}]} \qquad \Rightarrow \qquad [\mathrm{H_3O^+}] = \frac{C}{2} + \sqrt{\frac{C^2}{4} + K_\mathrm{w}} .$$

When $C$ is large the root is about $C/2$ and one finds $[\mathrm{H_3O^+}] = C$ again. When $C$ becomes small, the solution tends to $\sqrt{K_\mathrm{w}}$, that is, to neutrality. With the ionic product at {{Tc|0}} degrees the values are these.

| Dilution | pH according to Ilya | calculated pH |
|---|---|---|
| 1000 times | 5.5 | {{ph3|2}} |
| 10,000 times | 6.5 | {{ph4|2}} |
| a million times | 8.5 | {{ph6|2}} |

By diluting an acid one can only come closer to neutrality, which at {{Tc|0}} degrees corresponds to pH {{pn|2}}, without ever going beyond it: to make a solution basic one needs a base. Ilya’s first mistake is therefore a double one. He applied the rule outside its field of validity, and he used the number 7 as the threshold of neutrality, while at that temperature the threshold is lower.

## Second mistake: not all the acid is strong {#deboli}

The water of the gallery contains more than sulfuric acid. The dissolved iron, in the form of trivalent iron ion, behaves as a weak acid: small, highly charged metal ions attract the electrons of the water molecules that surround them and release protons from them. The aluminium dissolved from the clays does the same. Part of the acidity of mine water is therefore weak acidity, which does not behave like the strong kind.

For a slightly dissociated weak acid the approximation discussed in the section [Weak acids and the acidity constant](unit:chemistry-21#deboli) of the book holds:

$$[\mathrm{H_3O^+}] \approx \sqrt{K_\mathrm{a}\,C} \qquad \Rightarrow \qquad \mathrm{pH} \approx \tfrac{1}{2}\left(\mathrm{p}K_\mathrm{a} - \log C\right) .$$

Diluting ten times decreases $\log C$ by one unit and increases the pH by only half a unit. When the solution is diluted, the weak acid dissociates more and partly replaces the hydronium ions lost. In the practice of treatment plants this means that mine water rich in metals resists dilution much more than Ilya’s rule predicts. What is more, once mixed with the water of the stream, which is less acidic, the water of the gallery precipitates hydroxides of iron and aluminium that cover the stream bed with an orange mud, harmful to the organisms that live there.

## Third mistake: the acid remains {#quantita}

The most important mistake is the third. Dilution changes the concentration, but leaves the quantity of acid unchanged. Every hour the gallery discharges about {{mol|0}} moles of hydronium ion due to the strong acid, and after dilution the same moles are still in the stream, spread over a larger volume. Whatever base they meet further downstream, carbonates in the rocks, hydrogencarbonate ions from the springs or shells of organisms, the acid will consume it in the same quantity.

There is also a problem of numbers. Diluting {{qm|1}} litres per second ten thousand times requires {{qd|0}} cubic metres of water per second: the flow of a river, much more than a mountain stream carries. The plan is impossible even before it is wrong.

## The correction {#correzione}

Hana Rautio sums up the correction in three sentences, which Ilya hangs up in the mine hut.

1. Diluting an acid brings it closer to neutrality without going beyond it; to make an acidic water neutral or basic one needs a base, in a quantity proportional to the acid present.
2. The rule “ten times, one unit” holds only for strong acids and far from neutrality; for weak acids and for waters rich in metals the pH rises less.
3. Neutrality depends on temperature: at {{Tc|0}} degrees it corresponds to pH {{pn|2}}.

The right way to treat the water of the mine is to neutralise it, and it is the subject of the case of the abandoned mine, where the colony had to face the same problem on a larger scale.

## Check questions {#controllo}

::: esercizio Half a unit at a time [base]
A weak acid with $\mathrm{p}K_\mathrm{a} = 4.8$ has a concentration of 0.10 mol/L. Calculate the approximate pH before and after a hundredfold dilution.
>>> soluzione
Before: $\mathrm{pH} \approx \frac{1}{2}(4.8 + 1.0) = 2.9$. Afterwards: $C = 0.0010$ mol/L and $\mathrm{pH} \approx \frac{1}{2}(4.8 + 3.0) = 3.9$. A hundredfold dilution raises the pH by one unit only instead of two.
:::

::: esercizio The limit of dilution [base]
Why does a solution of hydrochloric acid of $1.0 \times 10^{-9}$ mol/L not have a pH of 9, either at 25 °C or at {{Tc|0}} °C?
>>> soluzione
At that concentration the hydronium ions produced by the water are much more numerous than those of the acid: the solution is practically pure water, with a pH just below the neutral one, that is, about 7.0 at 25 °C and about {{pn|2}} at {{Tc|0}} °C. An acid, however dilute, leaves the solution on the acidic side of neutrality.
:::

::: esercizio The moles in the stream [medio]
How many moles of hydronium ion due to the strong acid reach the stream in one day of the planet, which lasts about {{dayH|1}} hours, if the water of the gallery is diluted? And if it is not?
>>> soluzione
In both cases the same quantity: about {{mol|0}} moles per hour for {{dayH|1}} hours, that is, about {{mold|0}} moles. Dilution changes the concentration, leaving unchanged the number of moles that the stream will have to neutralise.
:::

---
id: m02
titolo: The air that acidifies the water
sottotitolo: Carbon dioxide, Henry’s law and carbonic acid in the water that condenses at the weather station
tipo: capitolo
livello: applica
minuti: 45
luogo: sito:stazione
concetti: Henry's law; weak acids and acid constant; polyprotic acids and carbonic acid; autoionisation and ionic product of water; pH and pOH; neutrality
fonti: L. N. Plummer, E. Busenberg, The solubilities of calcite, aragonite and vaterite in CO2-H2O solutions between 0 and 90 °C, Geochimica et Cosmochimica Acta 46 (1982) 1011-1040; R. Sander, Compilation of Henry’s law constants for water as solvent, Atmospheric Chemistry and Physics 15 (2015) 4399-4981; Book of the galaxy, chapters “Solutions and concentration” and “Acids, bases and pH”
c-pkw: 12.598+(Tc-80)*(12.417-12.598)/10
c-pn: pkw/2
c-co2p: 100*co2
c-pco2: co2*pBar/1.01325
c-pce: 0.00042
c-rp: pco2/pce
c-lkh: 108.3865+0.01985076*T-6919.53/T-40.45154*log10(T)+669365/T^2
c-kh: 10^lkh
c-lk1: -356.3094-0.06091964*T+21834.37/T+126.8339*log10(T)-1684915/T^2
c-pka1: -lk1
c-k1: 10^lk1
c-lk2: -107.8871-0.03252849*T+5151.79/T+38.92561*log10(T)-563713.9/T^2
c-pka2: -lk2
c-kh25: 10^(108.3865+0.01985076*298.15-6919.53/298.15-40.45154*log10(298.15)+669365/298.15^2)
c-k125: 10^(-356.3094-0.06091964*298.15+21834.37/298.15+126.8339*log10(298.15)-1684915/298.15^2)
c-pk125: -log10(k125)
c-caq: kh*pco2
c-mg: caq*44.01*1000
c-hh: sqrt(k1*caq+10^(-pkw))
c-phc: -log10(hh)
c-ion: 100*hh/caq
c-ce: kh25*pce
c-mge: ce*44.01*1000
c-phe: -log10(sqrt(k125*ce+1e-14))
c-c25: kh25*pco2
c-ph25: -log10(sqrt(k125*c25+1e-14))
c-cs: kh25*3
c-phs: -log10(sqrt(k125*cs))
c-rkh: kh25/kh
c-dn: pn-phc
c-ohc: 10^(-pkw)/hh
c-hn0: 10^(-pn)
c-rn: 10^dn
---
## The water from the condenser {#condensatore}

The weather station a few kilometres from {{colonia}} measures more than wind and temperature. On the roof a condenser cools the planet’s moist air and collects its water: an emergency reserve, in case the main plant breaks down. Davide Orsini, the technician who looks after the station, has a problem with the copper pipes that carry the water to the tank. After a few months they show greenish stains and small leaks. The water from the condenser, freshly collected, has a pH of about 4.5, and even after a few hours in the tank, at the outside temperature, it stays around 4.7.

Davide thinks of a contamination of the plant. Hana Rautio, called in to give an opinion, points out to him that the water was condensed from the air of {{pianeta}}, and that the air of {{pianeta}} contains {{co2p|1}}% carbon dioxide. The whole explanation of the acidity lies in that number, in a law of dissolved gases and in an acid–base equilibrium.

## How much gas dissolves: Henry’s law {#henry}

A gas in contact with a liquid partly dissolves in it, until the molecules that enter the liquid and those that leave it balance. Henry’s law, presented in the chapter [Solutions and concentration](unit:chemistry-12#henry) of the book, says that at equilibrium the concentration of the dissolved gas is proportional to its partial pressure:

$$[\mathrm{CO_2(aq)}] = K_\mathrm{H}\, p_\mathrm{CO_2} .$$

The constant $K_\mathrm{H}$ depends on the gas, on the solvent and on the temperature. For carbon dioxide in water at 25 degrees it is about {{kh25|4}} moles per litre per atmosphere. The partial pressure is the product of the fraction of the gas and the total pressure. On Earth the fraction of carbon dioxide is about 0.042%, and the partial pressure is about {{pce|5}} atmospheres. On {{pianeta}} the fraction is {{co2p|1}}% and the total pressure is {{pBar|2}} bars, so the partial pressure is about {{pco2|4}} atmospheres: about {{rp|0}} times the terrestrial one.

Henry’s constant decreases as the temperature increases, as anyone knows who has opened a lukewarm fizzy drink. The gas releases heat as it dissolves, and Le Chatelier’s principle predicts that heating shifts the equilibrium towards the free gas. Laboratory measurements, gathered in formulas that describe the constant between 0 and 90 degrees, give at {{Tc|0}} degrees a value of about {{kh|4}} moles per litre per atmosphere, about {{rkh|1}} times smaller than the one at 25 degrees.

The result for water left in the open on {{pianeta}} is a concentration of dissolved carbon dioxide of about

$$[\mathrm{CO_2(aq)}] = {{kh|4}} \times {{pco2|4}} \approx {{caq}} \ \mathrm{mol/L},$$

that is, about {{mg|0}} milligrams per litre. Water on Earth in equilibrium with the air at 25 degrees contains about {{ce}} moles per litre of it, less than a milligram per litre.

## The acid born of the gas {#carbonico}

Dissolved carbon dioxide reacts to a small extent with water and forms carbonic acid, $\mathrm{H_2CO_3}$. The two species are in rapid equilibrium and, since it is hard to tell them apart in solution, chemists treat them together as a single species, written $\mathrm{CO_2(aq)}$ or $\mathrm{H_2CO_3^*}$. This species is a weak Brønsted acid, and a diprotic one too, that is, able to give up two protons one after the other:

$$\mathrm{CO_2(aq)} + 2\,\mathrm{H_2O} \rightleftharpoons \mathrm{H_3O^+} + \mathrm{HCO_3^-} \qquad K_1 ,$$

$$\mathrm{HCO_3^-} + \mathrm{H_2O} \rightleftharpoons \mathrm{H_3O^+} + \mathrm{CO_3^{2-}} \qquad K_2 .$$

As for the other polyprotic acids discussed in the section [Polyprotic acids](unit:chemistry-21#poliprotici), the second constant is much smaller than the first. At {{Tc|0}} degrees $\mathrm{p}K_1$ is about {{pka1|2}} and $\mathrm{p}K_2$ about {{pka2|2}}. At 25 degrees the corresponding values are 6.35 and 10.33: temperature changes the first constant little, much less than it changes the solubility of the gas.

The hydrogencarbonate ion, $\mathrm{HCO_3^-}$, is the conjugate base of carbonic acid and at the same time the conjugate acid of the carbonate ion. It is therefore amphoteric like water. This double nature will have a central role in the travertine terraces, discussed in another module.

## The pH of water in equilibrium with the air {#calcolo}

The calculation follows the scheme of the section [Weak acids and the acidity constant](unit:chemistry-21#deboli) of the book, with one important difference. In a solution of acetic acid prepared in the laboratory the total quantity of acid is fixed, and part of it dissociates. In water in contact with the air what is fixed is instead the concentration of dissolved carbon dioxide, because the atmosphere always supplies more in place of what dissociates. The calculation, for this reason, is simpler.

For now the second dissociation and the self-ionisation of water are neglected. Every molecule that dissociates produces one hydronium ion and one hydrogencarbonate ion, so the two concentrations are equal. The expression of the constant becomes

$$K_1 = \frac{[\mathrm{H_3O^+}][\mathrm{HCO_3^-}]}{[\mathrm{CO_2(aq)}]} = \frac{[\mathrm{H_3O^+}]^2}{[\mathrm{CO_2(aq)}]} \qquad \Rightarrow \qquad [\mathrm{H_3O^+}] = \sqrt{K_1\,[\mathrm{CO_2(aq)}]} .$$

With the values for {{pianeta}} at {{Tc|0}} degrees one obtains a concentration of hydronium ion of about {{hh}} moles per litre, that is, a pH of about {{phc|2}}. It is the value that Davide finds in the tank after a few hours in the open.

The two approximations have to be checked. The second dissociation produces carbonate ion in a quantity of about $K_2$, that is, of the order of $10^{-10}$ moles per litre: more than a hundred thousand times less than the hydrogencarbonate, a negligible quantity. The self-ionisation of water would by itself produce hydronium ions at a concentration of about {{hn0}} moles per litre, but in a solution that is already acidic it is pushed back by the hydronium ions of the acid, and the concentration of the hydroxide ion falls to about {{ohc}} moles per litre. Its contribution to the hydronium ions is just as small. Finally one can check how much of the dissolved carbon dioxide is in ionised form: about {{ion|1}}%, a small fraction, as befits a weak acid.

## An acid stronger than it looks {#idratazione}

The value of $\mathrm{p}K_1$ used in the calculation, about 6.4, would make carbonic acid a weaker acid than acetic acid, which has a $\mathrm{p}K_\mathrm{a}$ of 4.76. The comparison is deceptive. The constant $K_1$ refers to all the dissolved carbon dioxide, but only a small part of it, about two molecules in a thousand at 25 degrees, is really in the form of carbonic acid, $\mathrm{H_2CO_3}$; the rest is carbon dioxide surrounded by water molecules, which as such gives up no protons. The hydration reaction,

$$\mathrm{CO_2(aq)} + \mathrm{H_2O} \rightleftharpoons \mathrm{H_2CO_3} ,$$

is slow as well: it takes tens of seconds to reach equilibrium, a very long time compared with proton transfers, which take place in fractions of a microsecond.

If one considers only the small hydrated fraction, true carbonic acid has a $\mathrm{p}K_\mathrm{a}$ close to 3.5, and is therefore stronger than acetic acid. The apparent constant $K_1$ is the product of the hydration constant and of the dissociation constant of the true acid. For calculations on natural waters it is best to use the apparent constant, because analyses measure the total dissolved carbon dioxide and not the single forms. The distinction becomes important in biology: in red blood cells an enzyme, carbonic anhydrase, speeds up the hydration millions of times, and without it the blood would not manage to unload in the lungs the carbon dioxide collected in the tissues in the short time in which it passes through the capillaries.

## The check on the charge {#carica}

An independent way of verifying the calculation is the charge balance. A solution is always electrically neutral: the sum of the positive charges must equal that of the negative ones. In the water of the tank the only charged species are the hydronium ion, the hydrogencarbonate ion, the carbonate ion and the hydroxide ion, so

$$[\mathrm{H_3O^+}] = [\mathrm{HCO_3^-}] + 2\,[\mathrm{CO_3^{2-}}] + [\mathrm{OH^-}] .$$

The coefficient 2 appears because every carbonate ion carries two negative charges. With the values found, the second and the third term on the right-hand side are a thousand times smaller than the first, or more, and the equality reduces to $[\mathrm{H_3O^+}] = [\mathrm{HCO_3^-}]$, the assumption from which we started. The charge balance is a general tool: in the waters of the springs, rich in calcium, sodium and chloride ions, it will contain many more terms, and it will be the key to understanding why some springs are acidic and others basic.

## Three waters compared {#confronto}

The same calculation, repeated in different conditions, shows which of the factors weighs most.

| Water | Temperature | $p_\mathrm{CO_2}$ (atm) | $[\mathrm{CO_2(aq)}]$ (mol/L) | pH |
|---|---|---|---|---|
| Clean rain on Earth | 25 °C | {{pce|5}} | {{ce}} | {{phe|2}} |
| Condenser on {{pianeta}}, freshly collected | 25 °C | {{pco2|4}} | {{c25}} | {{ph25|2}} |
| Open-air tank on {{pianeta}} | {{Tc|0}} °C | {{pco2|4}} | {{caq}} | {{phc|2}} |

The first value, about 5.6, is the one that atmospheric chemists use as a reference for clean rain; one speaks of acid rain only for lower values, due to sulfur dioxide and nitrogen oxides. The second value explains the water that has just left the condenser, which cools to about 25 degrees and in those conditions dissolves more gas. The third is the water that, warming up in the tank, loses part of its carbon dioxide and rises again by a few tenths of a unit.

It is best to compare the pH of the tank with neutrality at the same temperature. At {{Tc|0}} degrees neutral water has a pH of {{pn|2}}; the water of the tank has a pH of {{phc|2}}, that is, {{dn|1}} units lower. The concentration of hydronium ion is about {{rn|0}} times that of hot neutral water, a real difference and enough to corrode copper. Soda water, saturated with carbon dioxide at about three atmospheres, has a pH close to {{phs|1}}: the corrosiveness of the water of {{pianeta}} is halfway between terrestrial rain and a fizzy drink.

## What to do with the pipes {#rimedi}

Hana’s conclusion is that the installer chose the pipes thinking of terrestrial water. Copper corrodes slowly in water that is slightly acidic and poor in salts, because the hydronium ion attacks the layer of oxide that would protect it. The possible solutions are three, and each has a cost.

The first is to change material and use pipes of plastic or stainless steel, insensitive to water with a pH of around 4.7. The second is to take away the gas: water heated and stirred in the air loses carbon dioxide, but on {{pianeta}} the air itself is rich in it, and the water cannot go below the concentration fixed by Henry’s law. The third is to add a base: letting the water run over granules of limestone neutralises it in part and enriches it with calcium and hydrogencarbonate ions, which also make it more suitable for drinking. It is the same solution used by many desalination plants on Earth, where the water produced is too poor in salts and has to be remineralised. Davide chooses the third, and the module on the case of the mine shows how to calculate how much base is needed.

::: sintesi What to take away
- Henry’s law links the concentration of a dissolved gas to its partial pressure; the constant decreases with temperature.
- Dissolved carbon dioxide is a weak diprotic acid: $\mathrm{p}K_1 \approx {{pka1|2}}$ and $\mathrm{p}K_2 \approx {{pka2|2}}$ at {{Tc|0}} °C.
- In equilibrium with the air the concentration of $\mathrm{CO_2(aq)}$ is fixed, and $[\mathrm{H_3O^+}] = \sqrt{K_1[\mathrm{CO_2(aq)}]}$.
- Water in the open on {{pianeta}} has a pH of about {{phc|2}}, more acidic than terrestrial rain and than neutrality at that temperature.
:::

## Check questions {#controllo}

::: esercizio The partial pressure [base]
Calculate the partial pressure of carbon dioxide on {{pianeta}} and its ratio to the terrestrial one, knowing that the fraction is {{co2p|1}}%, the total pressure {{pBar|2}} bars and that on Earth the fraction is 0.042% of about one atmosphere.
>>> soluzione
$p_\mathrm{CO_2} = {{co2|4}} \times {{pBar|2}}\ \mathrm{bar} \approx {{pco2|4}}$ atm, bearing in mind that one atmosphere is 1.013 bars. The ratio to the terrestrial value, {{pce|5}} atm, is about {{rp|0}}.
:::

::: esercizio Cooling the tank [medio]
If the water of the tank were cooled to 25 °C and left once more in equilibrium with the planet’s air, would the pH rise or fall? Explain the role of Henry’s constant and of $K_1$.
>>> soluzione
It would fall, to about {{ph25|2}}. At 25 °C Henry’s constant is about {{rkh|1}} times greater, so more gas dissolves; $K_1$ changes little ({{pk125|2}} against {{pka1|2}} on a logarithmic scale). Since $[\mathrm{H_3O^+}]$ is proportional to the root of $K_1[\mathrm{CO_2(aq)}]$, the increase in the dissolved gas prevails.
:::

::: esercizio An approximation to be checked [medio]
In calculating the pH of the tank the second dissociation was neglected. Estimate the concentration of the carbonate ion and compare it with that of the hydrogencarbonate ion.
>>> soluzione
With $[\mathrm{HCO_3^-}] = [\mathrm{H_3O^+}]$ the expression of $K_2$ gives $[\mathrm{CO_3^{2-}}] = K_2 \approx 10^{-{{pka2|1}}}$ mol/L, about $10^{-10}$. The hydrogencarbonate ion is about {{hh}} mol/L: the carbonate is more than a hundred thousand times less abundant and its contribution to the hydronium ions is negligible.
:::

::: esercizio Carbonic acid and acetic acid [avanzato]
Explain why carbonic acid, with an apparent constant $\mathrm{p}K_1 \approx 6.4$, is in reality a stronger acid than acetic acid. What does the apparent constant measure?
>>> soluzione
Only about two molecules in a thousand of dissolved carbon dioxide are hydrated to $\mathrm{H_2CO_3}$, and only these give up protons. The apparent constant refers to all the dissolved carbon dioxide and is the product of the hydration constant, about $2 \times 10^{-3}$, and that of the true acid, which has a $\mathrm{p}K_\mathrm{a}$ close to 3.5, less than 4.76.
:::

---
id: m06
titolo: The hydrogen and sulfur of the Tosol mine
sottotitolo: An estimate of the quantities that pass through the processing of the ores extracted in a mine, with the balance of atoms alone; the hydrogen needed to reduce a tonne of iron, the water obtained from it and the minimum energy to produce it, the sulfur of chalcopyrite that becomes sulfur dioxide and the reactant that limits the daily production
tipo: stima
livello: applica
minuti: 40
luogo: sito:miniera
concetti: stoichiometric vector and null space; extent of reaction and limiting reactant; composition matrix and balancing; conserved quantities and left null space
fonti: Matematica di base, course book, advanced topic P10 “Reti, conservazione e strategie”, paragraphs “Le colonne sono specie, le righe sono elementi” and “Le colonne diventano reazioni”; E. Spatolisano and others, Green Hydrogen Production for Decarbonizing the Steel Industry, Energies 19 (2026) 717; the quantities produced by the mine are invented
---
## The ore and its atoms {#minerale}

In the Tosol mine twelve people extract copper and iron ore, which a rover takes to the colony {{colonia}}, little more than a kilometre away. With a gravity {{gRel|2}} times that of the Earth, ten tonnes of ore weigh as much as 7.9 tonnes on Earth; the mass stays the same, and it is masses that count in chemical balances. Erminio Tirelli, who is in charge of the mine, has to present to the colony an estimate of the quantities involved in two projects. The first is to obtain iron from haematite using hydrogen produced with the energy of the panels; the second is to extract copper from chalcopyrite, a mineral that contains copper, iron and sulfur. He asks for help from Guendalina Carandini, who suggests that he start from the count of the atoms, the only datum that does not depend on the details of the plants.

The molar masses needed are, rounded: 55.85 grams per mole for iron, 16.00 for oxygen, 1.008 for hydrogen, 32.06 for sulfur and 63.55 for copper. An estimate does not require more digits than these, and the results should be rounded at the end to two or three significant digits.

## The hydrogen for a tonne of iron {#idrogeno}

Haematite is an iron oxide, $\mathrm{Fe_2O_3}$. Hydrogen takes the oxygen away from it, forming water and leaving metallic iron. With the species $\mathrm{Fe_2O_3}$, $\mathrm{H_2}$, $\mathrm{Fe}$, $\mathrm{H_2O}$ and the rows of iron, oxygen and hydrogen, the composition matrix is
$$E=\begin{pmatrix}2&0&1&0\\3&0&0&1\\0&2&0&2\end{pmatrix}.$$
With $\nu=(-a,-b,c,d)^T$, iron gives $c=2a$, oxygen $d=3a$ and hydrogen $b=d=3a$. The null space has dimension one, and the balanced reaction is
$$\mathrm{Fe_2O_3}+3\,\mathrm{H_2}\longrightarrow2\,\mathrm{Fe}+3\,\mathrm{H_2O}.$$
For every two atoms of iron three molecules of hydrogen are needed, that is one and a half molecules per atom. A tonne of iron contains $10^6/55.85\approx17{,}900$ moles of atoms, and so requires about $26{,}900$ moles of hydrogen, which weigh
$$26{,}900\cdot2.016\ \mathrm g\approx54\ \mathrm{kg}.$$
Erminio compares the number with those of the plants on Earth that reduce ore with hydrogen: technical studies give a consumption of 50-60 kilograms of hydrogen per tonne of steel. The estimate based on the atoms alone falls within that range. The differences depend on the details of the plants, and for an estimate the coincidence of the order of magnitude is the check that counts.

The same count gives the by-products. As many moles of water form as of hydrogen, about $26{,}900\cdot18\ \mathrm g\approx480$ kg per tonne of iron: the water can return to the electrolyser that produces the hydrogen. The haematite consumed is half of the moles of iron, about $8950$ moles, which weigh 1.43 tonnes. If the mine’s ore contains 60 per cent of haematite, for a tonne of iron about 2.4 tonnes of it are needed.

The sum of the masses checks the calculation. On the left of the reaction there are $159.7+3\cdot2.016=165.7$ grams per mole of reaction, on the right $2\cdot55.85+3\cdot18.02=165.7$. Mass is conserved because atoms are conserved, and every estimate that violated this check would contain a mistake.

## The minimum energy {#energia}

To produce hydrogen from water the molecules have to be broken, and the minimum energy is the one released when hydrogen burns forming liquid water, about 286 kilojoules per mole. For $26{,}900$ moles, then, at least
$$26{,}900\cdot286\ \mathrm{kJ}\approx7.7\ \mathrm{GJ}\approx2.1\ \mathrm{MWh},$$
that is about 39 kilowatt-hours per kilogram of hydrogen. A real electrolyser consumes more, because no process has a perfect efficiency. The datum of the estimate is therefore a lower limit: any project that claimed to produce a tonne of iron with less than two megawatt-hours for the hydrogen should be checked again.

## The sulfur of chalcopyrite {#zolfo}

Chalcopyrite has formula $\mathrm{CuFeS_2}$ and molar mass $63.55+55.85+2\cdot32.06\approx183.5$ grams per mole. Copper is obtained from it through a series of steps at high temperature, and in almost all of them the sulfur combines with oxygen forming sulfur dioxide, $\mathrm{SO_2}$, an irritant gas that has to be captured. Writing all the intermediate reactions would be long and uncertain, and Guendalina shows that for the estimate there is no need. One conserved quantity is enough: the number of atoms of sulfur. Whatever the sequence of the reactions, if all the sulfur ends up in sulfur dioxide, every atom of sulfur of the chalcopyrite becomes a molecule of $\mathrm{SO_2}$.

A tonne of chalcopyrite contains about $5450$ moles of mineral and so $10{,}900$ moles of atoms of sulfur, that is 35 per cent of the mass. The molecules of sulfur dioxide are just as many, with a molar mass of 64.06 grams per mole:
$$10{,}900\cdot64.06\ \mathrm g\approx0.70\ \mathrm t.$$
The most useful ratio is obtained by referring everything to copper: in chalcopyrite there are two atoms of sulfur for every atom of copper, so for every tonne of copper $2\cdot64.06/63.55\approx2.0$ tonnes of sulfur dioxide form. Corradino Scarpellini, who is following the calculation, asks whether the reactions do not have to be known in order to be sure. Erminio answers that the reactions would be needed to know how much energy is required and in what order the transformations happen; to count the sulfur it is enough to know where it starts and where it arrives.

The argument is an application of the left null space. Whatever set of balanced reactions has the stoichiometric matrix $S$, the sulfur row in the composition matrix satisfies $S^T\ell=0$, and the total quantity of sulfur stays constant. The additional hypothesis, that all the sulfur leaves as sulfur dioxide, is of a chemical nature and has to be checked at the plant: a part may remain in the slag.

## What limits production {#limitante}

Finally Erminio prepares a daily plan. The mine can supply a tonne of ore a day, with 60 per cent of haematite, and the electrolyser planned produces 20 kilograms of hydrogen a day. Which of them limits the production of iron?

The 600 kg of haematite correspond to $600{,}000/159.7\approx3760$ moles, which would require $3\cdot3760=11{,}300$ moles of hydrogen, about 22.7 kg. The 20 kg available are about $9920$ moles. With an extent $\xi$ the reaction consumes $\xi$ moles of haematite and $3\xi$ of hydrogen, so $\xi\le3760$ for the haematite and $\xi\le3307$ for the hydrogen. The limiting reactant is hydrogen: the iron produced is at most $2\cdot3307\approx6610$ moles, about 370 kg a day, while the haematite would allow 420 kg. To exploit all the ore an electrolyser about 14 per cent larger would be needed. As always, the calculation gives a maximum; the actual yield depends on how far the reaction proceeds in the furnace.

## To check the estimate {#verifica}

::: esercizio The water of the furnace [base]
How much water forms when 370 kg of iron are produced with hydrogen?
>>> soluzione
The moles of iron are $370{,}000/55.85\approx6620$; the water is one and a half moles per mole of iron, about 9940 moles, that is $9940\cdot18\ \mathrm g\approx179$ kg.
:::

::: esercizio With carbon monoxide [medio]
In blast furnaces on Earth haematite is reduced mostly by carbon monoxide: $\mathrm{Fe_2O_3}+3\,\mathrm{CO}\to2\,\mathrm{Fe}+3\,\mathrm{CO_2}$. Check the balancing and estimate the carbon dioxide produced per tonne of iron.
>>> soluzione
Iron: 2 and 2. Carbon: 3 and 3. Oxygen: $3+3=6$ on the left and $3\cdot2=6$ on the right. Per tonne of iron, that is about 17,900 moles, $1.5\cdot17{,}900\approx26{,}900$ moles of carbon dioxide form, with mass $26{,}900\cdot44.01\ \mathrm g\approx1.18$ t. It is a lower limit, because the carbon also serves to heat the furnace.
:::

::: esercizio A poor ore [medio]
Ten tonnes of ore contain 2 per cent of chalcopyrite. Estimate the copper that can be obtained from it and the sulfur dioxide that forms if all the sulfur leaves in this form.
>>> soluzione
The chalcopyrite is 200 kg, that is about 1090 moles. The copper is one mole per mole of mineral, about $1090\cdot63.55\ \mathrm g\approx69$ kg; the sulfur dioxide is two moles per mole, about $2180\cdot64.06\ \mathrm g\approx140$ kg. The ratio between the two masses is about 2, as expected.
:::

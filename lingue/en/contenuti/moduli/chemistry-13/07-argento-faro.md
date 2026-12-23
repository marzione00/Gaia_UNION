---
id: m07
titolo: The silver cartridge of the lighthouse
sottotitolo: Two mistakes in the register of the lighthouse of {{pianeta}}: a silver salt chosen by comparing the solubility products of salts with different formulas, which releases into the water twenty times more silver than expected, and a calculation that had forgotten the chloride already present in the tank
tipo: errore
livello: base
minuti: 30
luogo: sito:faro
concetti: comparison of solubilities; molar solubility; common-ion effect; solubility product
fonti: World Health Organization, Guidelines for Drinking-water Quality, 4th edition with addenda, 2022, entry on silver; D. R. Lide (ed.), CRC Handbook of Chemistry and Physics, 85th edition, CRC Press, 2004, section 8; Book of the galaxy, chapter “Solubility and heterogeneous equilibrium”, sections “Comparing solubilities”, “The common ion effect” and “Common mistakes”
---
## The first note {#annotazione}

The lighthouse that marks the landing strip of {{colonia}} has a tank of water for the keeper, filled once a month. To prevent bacteria from growing in it, the manual provides for a cartridge containing a sparingly soluble silver salt: the silver ions that dissolve in the water, in minute quantities, are enough to disinfect it. The guidelines for drinking water consider up to about a tenth of a milligram of silver per litre acceptable. The store offers two salts: silver chloride, with a solubility product of $1.77\cdot10^{-10}$, and silver carbonate, with $8.5\cdot10^{-12}$. The keeper chooses the carbonate, and notes in the register: “Chosen the salt with the smaller solubility product, it releases less silver.” A month later, the analysis of the water finds about thirty milligrams of silver per litre, three hundred times the limit.

## Where the mistake lies {#errore}

The solubility products of salts with different formulas are not compared directly. Silver chloride releases one silver for every chloride, and $K_{\mathrm{sp}} = s^2$; silver carbonate, $\mathrm{Ag_2CO_3}$, releases two silvers for every carbonate, and $K_{\mathrm{sp}} = (2s)^2 s = 4s^3$. Calculating the solubilities:

$$s_{\mathrm{AgCl}} = \sqrt{1.77\cdot10^{-10}} \approx 1.3\cdot10^{-5}\ \text{mol/L} , \qquad s_{\mathrm{Ag_2CO_3}} = \sqrt[3]{\frac{8.5\cdot10^{-12}}{4}} \approx 1.3\cdot10^{-4}\ \text{mol/L} .$$

The carbonate dissolves ten times more, in moles. And since every unit of carbonate releases two silvers, the silver in solution is $2.6\cdot10^{-4}$ moles per litre, about 28 milligrams, against about 1.4 for the chloride: twenty times more. The solubility product of the carbonate is smaller because it contains a concentration squared, and the square of a small number is smaller still; but the solubility is larger.

::: figura libro-ione-comune
{"w":640,"h":306,"items":[{"t":"axes","o":[90,250],"x":[520,""],"y":[200,""],"sx":80,"sy":30,"xt":[[1,"−6"],[2,"−5"],[3,"−4"],[4,"−3"],[5,"−2"],[6,"−1"],[7,"0"]],"yt":[[1,"−9"],[2,"−8"],[3,"−7"],[4,"−6"],[5,"−5"]]},{"t":"text","p":[40,30],"s":"log s (s in mol/L)","c":"ax","size":12,"a":"start"},{"t":"text","p":[610,292],"s":"log [Cl⁻] added","c":"ax","size":13,"a":"end"},{"t":"plot","o":[90,250],"sx":80,"sy":30,"pts":[[0,5.1223545],[0.05333,5.1221412],[0.10667,5.1219001],[0.16,5.1216274],[0.21333,5.1213192],[0.26667,5.1209706],[0.32,5.1205766],[0.37333,5.120131],[0.42667,5.1196272],[0.48,5.1190576],[0.53333,5.1184136],[0.58667,5.1176855],[0.64,5.1168622],[0.69333,5.1159314],[0.74667,5.1148791],[0.8,5.1136892],[0.85333,5.1123441],[0.90667,5.1108232],[0.96,5.1091039],[1.01333,5.1071602],[1.06667,5.1049629],[1.12,5.1024791],[1.17333,5.0996716],[1.22667,5.0964986],[1.28,5.0929126],[1.33333,5.0888607],[1.38667,5.0842831],[1.44,5.0791126],[1.49333,5.0732742],[1.54667,5.066684],[1.6,5.0592485],[1.65333,5.0508641],[1.70667,5.0414169],[1.76,5.0307817],[1.81333,5.0188231],[1.86667,5.005396],[1.92,4.990347],[1.97333,4.9735177],[2.02667,4.9547486],[2.08,4.9338847],[2.13333,4.9107829],[2.18667,4.8853207],[2.24,4.8574053],[2.29333,4.8269833],[2.34667,4.7940478],[2.4,4.7586433],[2.45333,4.7208653],[2.50667,4.6808563],[2.56,4.6387965],[2.61333,4.5948918],[2.66667,4.5493612],[2.72,4.5024244],[2.77333,4.4542916],[2.82667,4.4051565],[2.88,4.3551921],[2.93333,4.3045487],[2.98667,4.2533544],[3.04,4.2017162],[3.09333,4.1497228],[3.14667,4.0974462],[3.2,4.0449449],[3.25333,3.9922657],[3.30667,3.9394461],[3.36,3.8865159],[3.41333,3.8334987],[3.46667,3.7804131],[3.52,3.7272739],[3.57333,3.6740926],[3.62667,3.6208783],[3.68,3.5676381],[3.73333,3.5143777],[3.78667,3.4611014],[3.84,3.4078128],[3.89333,3.3545144],[3.94667,3.3012084],[4,3.2478964],[4.05333,3.1945798],[4.10667,3.1412596],[4.16,3.0879365],[4.21333,3.0346112],[4.26667,2.9812841],[4.32,2.9279557],[4.37333,2.8746262],[4.42667,2.8212958],[4.48,2.7679648],[4.53333,2.7146333],[4.58667,2.6613014],[4.64,2.6079692],[4.69333,2.5546368],[4.74667,2.5013041],[4.8,2.4479713],[4.85333,2.3946384],[4.90667,2.3413054],[4.96,2.2879723],[5.01333,2.2346392],[5.06667,2.181306],[5.12,2.1279728],[5.17333,2.0746396],[5.22667,2.0213063],[5.28,1.9679731],[5.33333,1.9146398],[5.38667,1.8613065],[5.44,1.8079732],[5.49333,1.7546399],[5.54667,1.7013065],[5.6,1.6479732],[5.65333,1.5946399],[5.70667,1.5413066],[5.76,1.4879732],[5.81333,1.4346399],[5.86667,1.3813066],[5.92,1.3279733],[5.97333,1.2746399],[6.02667,1.2213066],[6.08,1.1679733],[6.13333,1.1146399],[6.18667,1.0613066],[6.24,1.0079733],[6.29333,0.9546399],[6.34667,0.9013066],[6.4,0.8479733]],"c":"force2","w":2.4},{"t":"plot","o":[90,250],"sx":80,"sy":30,"pts":[[0,5.1239866],[6.4,5.1239866]],"c":"muted","w":1.2,"dash":true},{"t":"text","p":[98,88.3],"s":"pure water: 1.33×10⁻⁵ M","c":"muted","size":11,"a":"start"},{"t":"circle","p":[570,212.6,5],"c":"force4"},{"t":"text","p":[560,216.6],"s":"NaCl 0.10 M: 1.8×10⁻⁹ M","c":"force4","size":11,"a":"end"}]}
---
Solubility of silver chloride as a function of the concentration of added chloride ion, on a logarithmic scale, calculated with the solubility product alone. As long as the added chloride is much less than $1.3\times10^{-5}\un{M}$ the solubility stays the same as in pure water; beyond that, the concentration of free silver ions decreases tenfold for every tenfold increase in chloride.
:::

## The second note {#seconda}

The keeper replaces the cartridge with silver chloride, and calculates that the water will contain 1.4 milligrams of silver per litre: still fourteen times the limit. A worried note says that an even less soluble salt will have to be found. But the next analysis finds only two hundredths of a milligram per litre, seventy times less than the calculation. This time the mistake is in the calculation, and on the side of safety.

## Where the second mistake lies {#ione-comune}

The water in the tank is not pure water. It comes from the colony’s plant and contains about 35 milligrams of chloride per litre, that is, about a thousandth of a mole per litre. The chloride already present is a common ion, and reduces the solubility of silver chloride. The concentration of silver at equilibrium is

$$[\mathrm{Ag^+}] = \frac{K_{\mathrm{sp}}}{[\mathrm{Cl^-}]} = \frac{1.77\cdot10^{-10}}{1.0\cdot10^{-3}} \approx 1.8\cdot10^{-7}\ \text{mol/L} ,$$

about 0.019 milligrams per litre, in agreement with the analysis. The calculation for pure water holds only for pure water; in a water that already contains one of the ions of the salt, the solubility can be tens or thousands of times lower.

## A common-sense check {#buonsenso}

Iker Olabarria, who takes the class to the lighthouse, asks how the keeper could have noticed the first mistake with a quick check. The answer is to look at the formulas before the numbers: two salts with formulas of different types, one to one and two to one, are compared only after their solubilities have been calculated. For the second mistake the check is to ask what is already in the water: a complete analysis of the tank, with chloride, sulfate and carbonate, would have shown the common ion at once.

## The correction in the register {#correzione}

Beneath the two notes, the person in charge of maintenance has added two lines. To compare the solubility of salts with different formulas one calculates the solubilities, instead of reading the solubility products. And the solubility of a salt is calculated in the water in which the salt will work, with the ions that water already contains.

## The same mistake elsewhere {#altrove}

The same two mistakes reappear in many fields. In pharmacy, a poorly soluble drug given as a salt with a different formula can dissolve much more or much less than expected, if the solubility products are compared without calculating the solubilities. In medicine, the solubility of calcium oxalate in the kidneys depends on the calcium and the oxalate already present in the urine, and a calculation made for pure water would underestimate the risk of stones. In geology, the solubility of a mineral in a groundwater depends on all the ions that water contains, and the tables for pure water give only a starting point. In each of these cases the two rules of the lighthouse register hold without change.

## Questions {#esercizi}

::: esercizio The chromate and the chloride [base]
Silver chromate has $K_{\mathrm{sp}} = 1.12\cdot10^{-12}$. Calculate the concentration of silver in a saturated solution in pure water, and compare it with that for silver chloride.
>>> soluzione
$s = \sqrt[3]{1.12\cdot10^{-12}/4} \approx 6.5\cdot10^{-5}$ moles per litre, and $[\mathrm{Ag^+}] = 2s \approx 1.3\cdot10^{-4}$: about ten times that for silver chloride, $1.3\cdot10^{-5}$.
:::

::: esercizio More chloride [base]
If the water in the tank contained 70 milligrams of chloride per litre, how much silver would the silver chloride cartridge dissolve?
>>> soluzione
The chloride is about $2.0\cdot10^{-3}$ moles per litre: $[\mathrm{Ag^+}] \approx 8.9\cdot10^{-8}$ moles per litre, about 0.010 milligrams per litre, half as much as before.
:::

::: esercizio The corrected solubility [base]
In a water with $5.0\cdot10^{-4}$ moles per litre of chloride, how much silver does a silver chloride cartridge dissolve?
>>> soluzione
$[\mathrm{Ag^+}] = 1.77\cdot10^{-10}/5.0\cdot10^{-4} \approx 3.5\cdot10^{-7}$ moles per litre, about 0.038 milligrams per litre.
:::

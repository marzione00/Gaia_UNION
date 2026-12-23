---
id: m09
titolo: Equal volumes, equal numbers
sottotitolo: From the empirical gas laws to the equation of state, Avogadro’s law, the molar volume and the molar mass of a gas obtained from its density
tipo: dimostrazione
livello: approfondisci
minuti: 40
luogo: sito:osservatorio
concetti: Avogadro's law; molar volume of gases; molar mass; amount of substance; significant figures in molar calculations
fonti: A. Avogadro, Essai d’une manière de déterminer les masses relatives des molécules élémentaires des corps, et les proportions selon lesquelles elles entrent dans ces combinaisons, Journal de physique 73 (1811) 58-76; J. L. Gay-Lussac, Mémoire sur la combinaison des substances gazeuses, les unes avec les autres, Mémoires de la Société d’Arcueil 2 (1809) 207-234; P. Atkins, J. de Paula, J. Keeler, Atkins’ Physical Chemistry, 11th edition, Oxford University Press, 2018, chapter “The properties of gases”; Book of the galaxy, chapter “The mole and the amount of substance”, paragraph “A look at gases: the molar volume”
c-vm: 8.314462618*273.15/1e5*1000
c-vm25: 8.314462618*298.15/1e5*1000
c-vmc: 8.314462618*T/1e5*1000
c-mg: 0.0657*8.314*293.15/(1e5*1e-4)
c-um: mg*sqrt((0.0002/0.0657)^2+(0.1/100)^2+(0.2/293.15)^2+(0.001/1)^2)
---
## The problem {#problema}

In the laboratory beside the observatory at {{colonia}}, Bastien Leclerc has received a glass bulb full of a gas collected during the melting of a block of ice from a new working face. The ice of cold craters traps, besides water, small quantities of other volatile substances, and Bastien wants to know which gas this is. All he has is a balance, a thermometer and a pressure gauge. The road he follows is the one opened at the beginning of the nineteenth century by Gay-Lussac and Avogadro, and it rests on a result worth proving: at the same temperature and pressure, equal volumes of different gases contain the same number of molecules.

## The empirical laws {#leggi}

Between the seventeenth century and the beginning of the nineteenth, three regularities were discovered in the behaviour of gases at low pressure. Robert Boyle found that, at constant temperature, the volume of a fixed quantity of gas is inversely proportional to the pressure: $pV = \text{constant}$. Jacques Charles and Gay-Lussac found that, at constant pressure, the volume grows linearly with the temperature, and would vanish, by extrapolation, at about minus 273 degrees: expressed with the absolute temperature, $V/T = \text{constant}$. Finally the volume, at fixed temperature and pressure, is proportional to the quantity of gas: doubling the gas doubles the volume.

The three regularities combine in a single relation. The volume is proportional to the quantity of gas and to the absolute temperature, and inversely proportional to the pressure:

$$V \propto \frac{n\,T}{p} \quad\Rightarrow\quad pV = nRT ,$$

where the constant of proportionality $R$, the gas constant, is determined by experiment and is about 8.314 joules per mole per kelvin.

## The crucial step {#cruciale}

The form of the relation hides an important assumption: that the constant $R$ is the same for all gases when the quantity is measured in moles. That this should be so is not obvious. If the quantity of gas were measured in grams, the constant would change from one gas to another: a gram of hydrogen occupies a volume sixteen times larger than a gram of oxygen under the same conditions. Measuring in moles, that is, in number of molecules, the constant turns out to be the same for hydrogen, oxygen, nitrogen, carbon dioxide and every other gas, within the deviations due to non-ideal behaviour.

From here follows Avogadro’s law. Take any two gases at the same temperature and pressure, in equal volumes. For both, $n = pV/(RT)$, and since $p$, $V$, $T$ and $R$ are equal, $n$ is equal too:

$$n_1 = \frac{pV}{RT} = n_2 .$$

Equal volumes of different gases, under the same conditions, contain the same number of molecules. Avogadro proposed it in 1811 as a hypothesis, to explain Gay-Lussac’s observations on the simple ratios between the volumes of gases that react: two volumes of hydrogen with one of oxygen give two volumes of water vapour. The hypothesis was accepted only half a century later, when Stanislao Cannizzaro showed its power at the Karlsruhe congress.

## The molar volume {#volume-molare}

From the same equation it follows that a mole of any ideal gas occupies, at given temperature and pressure, the same volume, the molar volume $V_m = RT/p$. At zero degrees and one bar it is about {{vm|2}} litres; at 25 degrees and one bar about {{vm25|2}}; at the ground temperature of {{pianeta}}, {{T|0}} kelvins, and at the same pressure, about {{vmc|1}}. The old value of 22.4 litres, which appears in many books, refers to zero degrees and one atmosphere, that is, 1.01325 bar.

## Molar mass from density {#massa}

The most useful result for Bastien is another. If a volume $V$ of gas, at temperature $T$ and pressure $p$, holds a mass $m$, the amount of substance is $n = pV/(RT)$, and the molar mass is

$$M = \frac{m}{n} = \frac{m\,R\,T}{p\,V} = \frac{\rho R T}{p} .$$

The molar mass of a gas can therefore be obtained from its density, measured at known temperature and pressure. It is the method used in the nineteenth century by Jean-Baptiste Dumas to determine the molar masses of volatile substances, and it rests entirely on Avogadro’s law.

Bastien’s bulb has an internal volume of 100.0 millilitres. From empty to full of the gas at 20.0 degrees and 1.000 bar, its mass increases by 0.0657 grams. The molar mass comes out as

$$M = \frac{0.0657 \times 8.314 \times 293.15}{1.000\cdot10^{5} \times 1.000\cdot10^{-4}} \approx {{mg|2}}\un{g/mol} .$$

The value corresponds to methane, $\mathrm{CH_4}$, with molar mass 16.04. Methane is one of the gases most often trapped by the ices of the cold bodies of the solar system, and its presence in the ice of the new face is an important piece of information for the safety of the plant, because the methane released on melting forms flammable mixtures with the air of the domes.

## How precise the measurement is {#incertezza}

The mass of the gas is the difference between two weighings, with an uncertainty of about two tenths of a milligram in 65.7 milligrams, that is, about 0.3%: it is the largest contribution. Volume, temperature and pressure are known to one part in a thousand or better. Adding the relative contributions in quadrature, the uncertainty on the molar mass is about {{um|2}} grams per mole. The measured value distinguishes methane without ambiguity from ammonia, at 17.03, and from water, at 18.02; two gases with closer molar masses would need a more accurate measurement or a different method, such as the mass spectrometer.

## When the law holds less well {#limiti}

The proof rests on the ideal gas equation, which describes gases well at low pressure and at temperatures far from that of condensation. Real molecules attract one another a little and take up a volume of their own, and these two properties shift the behaviour of the gas away from the ideal one. The deviation is measured with the compressibility factor $Z = pV/(nRT)$, equal to one for an ideal gas. For methane at 20 degrees and one bar $Z$ differs from one by about two parts in a thousand, less than the uncertainty of Bastien’s measurement. For an easily condensable gas, such as ammonia, or for any gas close to its condensation temperature, the deviation grows. On {{pianeta}}, where the outdoor tanks stand at {{T|0}} kelvins, compressed gases depart from ideality more than in a laboratory at room temperature, and Avogadro’s law must be applied with the corrections from the tables.

## Check questions {#controllo}

::: esercizio A heavier gas [medio]
Another bulb of the same volume, under the same conditions, contains 0.1806 grams of gas. What is the molar mass? Which common gas might it be?
>>> soluzione
$M = 0.1806 \times 8.314 \times 293.15/10 \approx 44.0$ grams per mole: carbon dioxide, or else nitrous oxide or propane, which have almost the same molar mass. Density alone does not distinguish gases whose molar masses are equal within the uncertainty.
:::

::: esercizio The ratio of the densities [avanzato]
Prove that, at the same temperature and pressure, the ratio between the densities of two gases equals the ratio between their molar masses.
>>> soluzione
From $\rho = pM/(RT)$, with $p$ and $T$ equal, the densities are proportional to the molar masses: $\rho_1/\rho_2 = M_1/M_2$. It is a direct consequence of Avogadro’s law, because equal volumes contain the same number of molecules and the mass of each volume is proportional to the mass of one molecule.
:::

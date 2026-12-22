---
unit: biology-19
titolo: Respiration, fermentation and chemosynthesis
sottotitolo: How cells obtain energy from redox reactions, from glucose to the hydrogen of hydrothermal vents
volume: Biology volume
fonte: Original text; main references A. M. Shaw, Astrochemistry, §9.4; J. R. Morris et al., Biology: How Life Works, 2nd ed., §7.1-7.7, 26.2-26.3
---

## Before you start {#apertura}

Every living cell is a small chemical machine that is always active. It builds proteins, copies DNA, pumps ions across membranes, moves. All this work requires energy, and the energy comes from chemical reactions that the cell couples to its processes. Almost all known forms of life use the same scheme: they transfer electrons from a substance that gives them up to one that accepts them, use the energy released to pump protons across a membrane, and let the protons return through a molecular turbine that produces ATP.

The variety lies in the substances. We burn sugars with oxygen; a yeast without oxygen turns sugar into alcohol; some bacteria respire nitrates or sulfates; others obtain energy from hydrogen, from sulfur or from the iron of rocks, without needing either light or organic food. These last, the **chemolithotrophs**, are decisive for astrobiology, because they show that life can prosper far from the Sun, at the bottom of an ocean or in the rocks of the subsurface, fed only by the chemistry between water and minerals. The probes that found molecular hydrogen in the plumes of Enceladus were looking precisely for a source of energy of this type.

This chapter describes energy metabolism as a ladder of redox reactions, from fermentation to aerobic respiration, from anaerobic respiration to chemosynthesis, and uses the Gibbs free energy to understand which reactions can sustain life in an environment.

::: obiettivi
- describe energy metabolism as a transfer of electrons from a donor to an acceptor;
- calculate the free energy of a redox reaction from the standard potentials;
- describe glycolysis, fermentation, the Krebs cycle and the electron transport chain;
- explain chemiosmosis and the operation of ATP synthase;
- compare the ATP yield of fermentation and of respiration;
- describe anaerobic respiration, chemosynthesis and the succession of acceptors in natural environments;
- assess the availability of chemical energy as a criterion of habitability.
:::

The chapter uses the free energy and the redox potentials of the chapters [Thermochemistry and calorimetry](unit:chemistry-16) and [Oxidation, reduction and electrochemistry](unit:chemistry-23), the enzymes of the chapter [Energy, enzymes and catalysis](unit:biology-08) and the hydrothermal vents of the chapter [Hydrothermal vents and early metabolism](unit:biology-09).

## Energy from electrons {#redox}

A **redox** reaction transfers electrons from a **donor**, which is oxidised, to an **acceptor**, which is reduced. The tendency of a substance to accept electrons is measured by its **reduction potential**. In biology the standard potentials at pH $7$ are used, denoted by $E^{\circ\prime}$: the more positive the potential, the more the oxidised form attracts electrons; the more negative it is, the more readily the reduced form gives them up.

| Couple (oxidised form / reduced form) | $E^{\circ\prime}$ (V) |
|---|---|
| $\mathrm{O_2}$ / $\mathrm{H_2O}$ | $+0.82$ |
| $\mathrm{NO_3^-}$ / $\mathrm{N_2}$ | $+0.74$ |
| $\mathrm{NO_3^-}$ / $\mathrm{NO_2^-}$ | $+0.42$ |
| fumarate / succinate | $+0.03$ |
| pyruvate / lactate | $-0.19$ |
| $\mathrm{SO_4^{2-}}$ / $\mathrm{HS^-}$ | $-0.22$ |
| $\mathrm{CO_2}$ / $\mathrm{CH_4}$ | $-0.24$ |
| $\mathrm{NAD^+}$ / NADH | $-0.32$ |
| $\mathrm{H^+}$ / $\mathrm{H_2}$ | $-0.41$ |

Arranging the couples on a vertical scale we obtain an **electron tower** (figure 1). Electrons “fall” spontaneously from a couple high up, with a more negative potential, to one lower down, with a more positive potential, and the potential difference measures the energy released.

::: legge Free energy of a redox reaction
If $n$ moles of electrons pass from a donor to an acceptor with a potential difference $\Delta E^{\circ\prime}=E^{\circ\prime}_\text{acceptor}-E^{\circ\prime}_\text{donor}$, the standard free energy change is

$$\Delta G^{\circ\prime}=-nF\,\Delta E^{\circ\prime},$$

where $F=96{,}485\ \mathrm{C/mol}$ is the Faraday constant. A positive difference gives a negative free energy: the reaction is spontaneous.
:::

::: figura torre
{"w":760,"h":480,"items":[{"t":"line","p":[330,50,330,435.7],"c":"ax","w":2},{"t":"line","p":[320,418.3,330,418.3],"c":"force3","w":2},{"t":"text","p":[314,422.3],"s":"O₂ / H₂O   +0.82","c":"force3","size":11,"a":"end"},{"t":"line","p":[320,302.3,330,302.3],"c":"force3","w":2},{"t":"text","p":[314,306.3],"s":"NO₃⁻ / NO₂⁻   +0.42","c":"force3","size":11,"a":"end"},{"t":"line","p":[320,125.4,330,125.4],"c":"muted","w":2},{"t":"text","p":[314,129.4],"s":"pyruvate / lactate   −0.19","c":"muted","size":11,"a":"end"},{"t":"line","p":[320,87.7,330,87.7],"c":"force","w":2},{"t":"text","p":[314,91.7],"s":"NAD⁺ / NADH   −0.32","c":"force","size":11,"a":"end"},{"t":"line","p":[330,395.1,340,395.1],"c":"force3","w":2},{"t":"text","p":[356,399.1],"s":"NO₃⁻ / N₂   +0.74","c":"force3","size":11,"a":"start"},{"t":"line","p":[330,189.2,340,189.2],"c":"muted","w":2},{"t":"text","p":[356,193.2],"s":"fumarate / succinate   +0.03","c":"muted","size":11,"a":"start"},{"t":"line","p":[330,116.7,340,116.7],"c":"force4","w":2},{"t":"line","p":[340,116.7,352,122.7],"c":"muted","w":1},{"t":"text","p":[356,126.7],"s":"SO₄²⁻ / HS⁻   −0.22","c":"force4","size":11,"a":"start"},{"t":"line","p":[330,110.9,340,110.9],"c":"force4","w":2},{"t":"line","p":[340,110.9,352,88.9],"c":"muted","w":1},{"t":"text","p":[356,92.9],"s":"CO₂ / CH₄   −0.24","c":"force4","size":11,"a":"start"},{"t":"line","p":[330,61.6,340,61.6],"c":"force","w":2},{"t":"text","p":[356,65.6],"s":"H⁺ / H₂   −0.41","c":"force","size":11,"a":"start"},{"t":"arrow","p":[560,87.7,560,412.3],"c":"force2","w":1.8,"head":8},{"t":"text","p":[570,253],"s":"ΔE = 1.14 V","c":"force2","size":12,"a":"start"},{"t":"text","p":[570,271],"s":"from NADH to oxygen","c":"force2","size":11,"a":"start"},{"t":"text","p":[330,30],"s":"more negative potential: donors","c":"ax","size":11},{"t":"text","p":[330,457.7],"s":"more positive potential: acceptors","c":"ax","size":11}]}
---
The electron tower: redox couples ordered by standard potential at pH $7$. A donor high up can give up electrons to an acceptor lower down; the energy released is proportional to the drop. Oxygen is the most energetic acceptor among those used by life.
:::

::: esempio From NADH to oxygen
In respiration NADH gives up two electrons that finally reach oxygen. The potential difference is $\Delta E^{\circ\prime}=0.82-(-0.32)=1.14$ V, and

$$\begin{aligned}\Delta G^{\circ\prime}&=-2\cdot96{,}485\cdot1.14\ \mathrm{J/mol}\\&\approx-220\ \mathrm{kJ/mol}.\end{aligned}$$

If the same electrons went to sulfate, the difference would be $-0.22-(-0.32)=0.10$ V, and the energy released about $19$ kJ/mol: more than ten times less.
:::

The tower explains why aerobic respiration is so advantageous and why, where oxygen is missing, organisms use acceptors that are less and less energetic. It also explains chemosynthesis: a bacterium that oxidises hydrogen, at the top of the tower, with oxygen or nitrate, at the bottom, obtains energy without any organic substance.

## ATP, the energy currency {#atp}

Before using it, the cell converts the energy of redox reactions into a universal form, **adenosine triphosphate**, or ATP. The hydrolysis of ATP into ADP and phosphate releases $30.5$ kJ/mol in standard conditions, and in the real conditions of the cell, where the ratio of ATP to ADP is kept very high, about $50$ or $60$ kJ/mol. By coupling this hydrolysis to reactions that would not take place on their own, the cell makes them possible, as we see in the chapter [Energy, enzymes and catalysis](unit:biology-08).

ATP is consumed as soon as it is produced. A cell contains a stock that is enough for a few seconds or minutes of activity, and regenerates it continually. A human being at rest consumes about a quarter of a litre of oxygen a minute; from this value it is estimated that every day an amount of ATP of the order of tens of kilograms is regenerated, comparable to the mass of the body, always using the same stock of about a hundred grams.

## Glycolysis {#glicolisi}

The breakdown of glucose begins in the cytoplasm with **glycolysis**, a sequence of ten reactions catalysed by enzymes that splits a molecule of glucose, with six carbon atoms, into two molecules of **pyruvate**, with three atoms each. In the first part the cell invests two ATP to activate the sugar; in the second it recovers four, and also obtains two molecules of NADH, which carry high-energy electrons. The net balance is

$$\begin{aligned}&\mathrm{glucose}+2\,\mathrm{NAD^+}+2\,\mathrm{ADP}+2\,\mathrm P_i\\&\quad\longrightarrow2\,\mathrm{pyruvate}+2\,\mathrm{NADH}+2\,\mathrm{ATP}.\end{aligned}$$

Glycolysis does not use oxygen and is present, with few variants, in almost all organisms, from bacteria to human beings. This universality suggests that it is a very ancient pathway, born when oxygen was missing. The ATP produced in glycolysis is formed by **substrate-level phosphorylation**: an enzyme transfers a phosphate group directly from an energy-rich molecule to ADP, without membranes or gradients.

## Fermentation {#fermentazione}

Glycolysis consumes NAD$^+$ and turns it into NADH. If the NADH is not oxidised again, the stock of NAD$^+$ is quickly exhausted and glycolysis stops. Without an external electron acceptor, the cell solves the problem by giving the electrons of NADH to pyruvate itself, or to a molecule that derives from it: this is **fermentation**.

- In **lactic fermentation**, carried out by many bacteria and by human muscles under effort, pyruvate is reduced to lactate.
- In **alcoholic fermentation**, carried out by yeast, pyruvate loses carbon dioxide and becomes acetaldehyde, which is reduced to ethanol.

In both cases the cell obtains only the two ATP of glycolysis for every glucose. Much of the chemical energy stays in the products: ethanol burns, and lactate can be oxidised by other cells. The transformation of glucose into two molecules of lactate releases about $196$ kJ/mol in standard conditions, against the $2870$ kJ/mol of its complete oxidation with oxygen.

::: errore Fermentation and anaerobic respiration
Fermentation and anaerobic respiration both take place without oxygen, and they are sometimes confused. In fermentation there is no external acceptor: the electrons return to a molecule derived from the same substrate, and the ATP comes only from glycolysis. In anaerobic respiration a transport chain gives the electrons to an external acceptor other than oxygen, such as nitrate or sulfate, and produces ATP with a proton gradient.
:::

## Aerobic respiration {#respirazione}

In the presence of oxygen the cell obtains much more energy from glucose, oxidising it completely to carbon dioxide. The overall process is

$$\mathrm{C_6H_{12}O_6}+6\,\mathrm{O_2}\longrightarrow6\,\mathrm{CO_2}+6\,\mathrm{H_2O},$$

with $\Delta G^{\circ\prime}\approx-2870$ kJ/mol,

and takes place in three stages. In eukaryotes the last two take place in the mitochondria, in bacteria on the cell membrane.

1. **Oxidation of pyruvate.** Every pyruvate loses a molecule of carbon dioxide and becomes an acetyl group bound to coenzyme A, producing one NADH.
2. **Krebs cycle.** The acetyl group enters a cycle of eight reactions that oxidises it completely to two molecules of carbon dioxide. For every acetyl the cycle produces three NADH, one FADH$_2$, another electron carrier, and one ATP, or an equivalent GTP.
3. **Electron transport chain.** NADH and FADH$_2$ give up their electrons to a series of protein complexes inserted in the inner membrane of the mitochondrion. The electrons pass from one complex to the next, going down the tower of potentials, as far as oxygen, which is reduced to water.

The energy released in the fall of the electrons does not produce ATP directly. Three of the complexes use it to pump protons from the inside of the mitochondrion to the space between the two membranes, creating a concentration difference and a difference of electric potential. Together, these form the **proton-motive force**, which in mitochondria is about $0.15$-$0.20$ volts.

The protons return through **ATP synthase**, a molecular machine that works like a turbine: the flow of protons makes a part of the enzyme rotate, and the rotation changes the shape of the catalytic sites, which join ADP and phosphate into ATP (figure 2). This mechanism, called **chemiosmosis**, was proposed in 1961 by Peter Mitchell, who had to convince a sceptical community and received the Nobel prize in 1978. In 1997 a Japanese group led by Masasuke Yoshida and Kazuhiko Kinosita filmed under the microscope the rotation of the catalytic part of the enzyme, by attaching a fluorescent filament to it.

::: figura chemiosmosi
{"w":740,"h":315,"items":[{"t":"rect","p":[40,140,660,50],"c":"muted","r":0},{"t":"text","p":[370,60],"s":"space between the membranes: many protons","c":"ax","size":11},{"t":"text","p":[370,300],"s":"inside of the mitochondrion","c":"ax","size":11},{"t":"poly","pts":[[90,125],[150,125],[150,205],[90,205]],"close":true,"c":"force2","w":2},{"t":"text","p":[120,170],"s":"I","c":"force2","size":14},{"t":"arrow","p":[160,235,160,95],"c":"force4","w":1.6,"head":7},{"t":"text","p":[168,90],"s":"H⁺","c":"force4","size":11,"a":"start"},{"t":"poly","pts":[[230,125],[290,125],[290,205],[230,205]],"close":true,"c":"force2","w":2},{"t":"text","p":[260,170],"s":"III","c":"force2","size":14},{"t":"arrow","p":[300,235,300,95],"c":"force4","w":1.6,"head":7},{"t":"text","p":[308,90],"s":"H⁺","c":"force4","size":11,"a":"start"},{"t":"poly","pts":[[370,125],[430,125],[430,205],[370,205]],"close":true,"c":"force2","w":2},{"t":"text","p":[400,170],"s":"IV","c":"force2","size":14},{"t":"arrow","p":[440,235,440,95],"c":"force4","w":1.6,"head":7},{"t":"text","p":[448,90],"s":"H⁺","c":"force4","size":11,"a":"start"},{"t":"arrow","p":[150,250,226,250],"c":"force3","w":1.6,"head":7},{"t":"arrow","p":[290,250,366,250],"c":"force3","w":1.6,"head":7},{"t":"text","p":[188,244],"s":"e⁻","c":"force3","size":11},{"t":"text","p":[328,244],"s":"e⁻","c":"force3","size":11},{"t":"text","p":[90,272],"s":"NADH → NAD⁺","c":"force3","size":11},{"t":"text","p":[440,254],"s":"O₂ → H₂O","c":"force3","size":11,"a":"start"},{"t":"poly","pts":[[560,125],[600,125],[600,205],[560,205]],"close":true,"c":"force","w":2},{"t":"circle","p":[580,236,20],"c":"body"},{"t":"poly","pts":[[600,236],[599.3,241.2],[597.3,246],[594.1,250.1],[590,253.3],[585.2,255.3],[580,256],[574.8,255.3],[570,253.3],[565.9,250.1],[562.7,246],[560.7,241.2],[560,236],[560.7,230.8],[562.7,226],[565.9,221.9],[570,218.7],[574.8,216.7],[580,216],[585.2,216.7],[590,218.7],[594.1,221.9],[597.3,226],[599.3,230.8],[600,236]],"c":"force","w":2},{"t":"arrow","p":[620,95,620,230],"c":"force4","w":1.6,"head":7},{"t":"text","p":[628,90],"s":"H⁺","c":"force4","size":11,"a":"start"},{"t":"text","p":[580,175],"s":"ATP","c":"force","size":10},{"t":"text","p":[580,112],"s":"ATP synthase","c":"force","size":11},{"t":"text","p":[580,282],"s":"ADP + phosphate → ATP","c":"force","size":11}]}
---
Diagram of chemiosmosis. The electrons given up by NADH pass along the complexes of the transport chain as far as oxygen; three complexes use the energy to pump protons across the membrane. The protons return through ATP synthase, which uses them to produce ATP.
:::

The final balance depends on how many protons are needed for every ATP and on how the electrons of cytoplasmic NADH enter the mitochondrion. Present estimates give about $2.5$ ATP for every NADH and $1.5$ for every FADH$_2$, and in all about $30$-$32$ ATP per glucose, against the $2$ of fermentation (figure 3). Less recent books give $36$ or $38$, values calculated with assumptions that have now been superseded.

::: figura bilancio
{"w":820,"h":305,"items":[{"t":"axes","o":[80,270],"x":[720,"glucose consumed, mmol"],"y":[260,"ATP obtained, mmol"],"sx":50,"sy":0.75,"xt":[[0,"0"],[2,"2"],[4,"4"],[6,"6"],[8,"8"],[10,"10"]],"yt":[[0,"0"],[50,"50"],[100,"100"],[150,"150"],[200,"200"],[250,"250"],[300,"300"]]},{"t":"plot","o":[80,270],"sx":50,"sy":0.75,"pts":[[0,0],[10,300]],"c":"force2","w":2.6},{"t":"plot","o":[80,270],"sx":50,"sy":0.75,"pts":[[0,0],[10,20]],"c":"force","w":2.6},{"t":"circle","p":[180,225,5],"c":"force2"},{"t":"circle","p":[180,267,5],"c":"force"},{"t":"text","p":[190,229],"s":"60 mmol","c":"force2","size":11,"a":"start"},{"t":"text","p":[186,257],"s":"4 mmol","c":"force","size":11,"a":"start"},{"t":"text","p":[574,35],"s":"respiration, 30 ATP per glucose","c":"force2","size":11,"a":"end"},{"t":"text","p":[574,245],"s":"fermentation, 2 ATP per glucose","c":"force","size":11,"a":"end"}]}
---
ATP obtained as a function of the glucose consumed, with the yield of aerobic respiration, about $30$ ATP per glucose, and that of fermentation, $2$. To obtain the same amount of ATP an organism that ferments has to consume about fifteen times more glucose.
:::

::: esempio How much energy ends up in ATP
With $30$ ATP per glucose and $30.5$ kJ/mol per ATP in standard conditions, the energy conserved is $30\cdot30.5\approx915$ kJ/mol, about $32\%$ of the $2870$ kJ/mol available. Using the cellular value of about $50$ kJ/mol per ATP, the fraction rises to about $50\%$. The rest is dispersed as heat, the heat that maintains the temperature of our bodies.
:::

## Breathing without oxygen {#accettori}

Many prokaryotes have transport chains that give electrons to acceptors other than oxygen. This **anaerobic respiration** produces ATP with the same chemiosmotic mechanism, and with less energy, because the alternative acceptors are higher up in the tower of potentials.

- **Nitrate.** Denitrifying bacteria reduce nitrate as far as molecular nitrogen, returning it to the atmosphere. The yield is close to that of aerobic respiration.
- **Manganese and iron oxides.** Some bacteria transfer electrons to solid minerals, such as the oxides of ferric iron, through proteins of the cell surface or conducting filaments.
- **Sulfate.** Sulfate-reducing bacteria and archaea produce hydrogen sulfide; they are extremely ancient, and their isotopic fingerprint in sulfur goes back about three and a half billion years.
- **Carbon dioxide.** Methanogenic archaea reduce carbon dioxide to methane using hydrogen as a donor; acetogens reduce it to acetate.

In natural environments these metabolisms are arranged in a precise order. In a lake or marine sediment oxygen is consumed in the first millimetres or centimetres; below, organisms use nitrate, then the oxides of manganese and iron, then sulfate, and finally, when sulfate too is exhausted, methanogenesis prevails. Every group wins the competition as long as its acceptor is available, because it obtains more energy from the same donors. The result is a **redox zonation** that can be read in the chemical profiles of the pore water (figure 4).

::: figura sedimento
{"w":640,"h":345,"items":[{"t":"line","p":[110,60,570,60],"c":"ax","w":1.4},{"t":"line","p":[110,60,110,340],"c":"ax","w":1.4},{"t":"text","p":[570,50],"s":"relative concentration","c":"ax","size":11,"a":"end"},{"t":"text","p":[100,340],"s":"depth","c":"ax","size":11,"a":"end"},{"t":"poly","pts":[[550,60],[508.1,61.4],[470.2,62.7],[436,64],[404.9,65.4],[376.9,66.8],[351.5,68.1],[328.5,69.5],[307.7,70.8],[288.9,72.2],[271.9,73.5],[256.5,74.8],[242.5,76.2],[229.9,77.5],[218.5,78.9],[208.2,80.2],[198.8,81.6],[190.4,83],[182.7,84.3],[175.8,85.7],[169.5,87],[163.9,88.3],[158.8,89.7],[154.1,91],[149.9,92.4],[146.1,93.8],[142.7,95.1],[139.6,96.5],[136.8,97.8],[134.2,99.2],[131.9,100.5],[129.8,101.8],[127.9,103.2],[126.2,104.5],[124.7,105.9],[123.3,107.2],[122,108.6],[120.9,110],[119.8,111.3],[118.9,112.7],[118.1,114],[117.3,115.3],[116.6,116.7],[116,118],[115.4,119.4],[114.9,120.8],[114.4,122.1],[114,123.5],[113.6,124.8],[113.3,126.2],[113,127.5],[112.7,128.8],[112.4,130.2],[112.2,131.6],[112,132.9],[111.8,134.2],[111.6,135.6],[111.5,136.9],[111.3,138.3],[111.2,139.7],[111.1,141],[111,142.3],[110.9,143.7],[110.8,145.1],[110.7,146.4],[110.7,147.8],[110.6,149.1],[110.5,150.4],[110.5,151.8],[110.4,153.2],[110.4,154.5],[110.4,155.8],[110.3,157.2],[110.3,158.6],[110.3,159.9],[110.2,161.2],[110.2,162.6],[110.2,163.9],[110.2,165.3],[110.2,166.7],[110.1,168],[110.1,169.3],[110.1,170.7],[110.1,172.1],[110.1,173.4],[110.1,174.8],[110.1,176.1],[110.1,177.4],[110.1,178.8],[110.1,180.2],[110.1,181.5],[110,182.8],[110,184.2],[110,185.6],[110,186.9],[110,188.2],[110,189.6],[110,190.9],[110,192.3],[110,193.7],[110,195],[110,196.3],[110,197.7],[110,199.1],[110,200.4],[110,201.8],[110,203.1],[110,204.4],[110,205.8],[110,207.2],[110,208.5],[110,209.8],[110,211.2],[110,212.6],[110,213.9],[110,215.2],[110,216.6],[110,217.9],[110,219.3],[110,220.7],[110,222],[110,223.3],[110,224.7],[110,226.1],[110,227.4],[110,228.8],[110,230.1],[110,231.4],[110,232.8],[110,234.2],[110,235.5],[110,236.8],[110,238.2],[110,239.6],[110,240.9],[110,242.2],[110,243.6],[110,244.9],[110,246.3],[110,247.7],[110,249],[110,250.3],[110,251.7],[110,253.1],[110,254.4],[110,255.8],[110,257.1],[110,258.4],[110,259.8],[110,261.1],[110,262.5],[110,263.9],[110,265.2],[110,266.6],[110,267.9],[110,269.2],[110,270.6],[110,271.9],[110,273.3],[110,274.6],[110,276],[110,277.4],[110,278.7],[110,280.1],[110,281.4],[110,282.8],[110,284.1],[110,285.4],[110,286.8],[110,288.1],[110,289.5],[110,290.9],[110,292.2],[110,293.6],[110,294.9],[110,296.2],[110,297.6],[110,298.9],[110,300.3],[110,301.6],[110,303],[110,304.4],[110,305.7],[110,307.1],[110,308.4],[110,309.8],[110,311.1],[110,312.4],[110,313.8],[110,315.1],[110,316.5],[110,317.9],[110,319.2],[110,320.6],[110,321.9],[110,323.2],[110,324.6],[110,325.9],[110,327.3],[110,328.6],[110,330]],"c":"force3","w":2.2},{"t":"poly","pts":[[374,60],[373.8,61.4],[373.2,62.7],[372.2,64],[370.8,65.4],[369,66.8],[366.8,68.1],[364.2,69.5],[361.3,70.8],[358,72.2],[354.4,73.5],[350.5,74.8],[346.2,76.2],[341.7,77.5],[336.9,78.9],[331.9,80.2],[326.7,81.6],[321.2,83],[315.6,84.3],[309.8,85.7],[303.9,87],[297.9,88.3],[291.7,89.7],[285.5,91],[279.3,92.4],[273,93.8],[266.7,95.1],[260.4,96.5],[254.2,97.8],[248,99.2],[241.8,100.5],[235.8,101.8],[229.8,103.2],[223.9,104.5],[218.2,105.9],[212.6,107.2],[207.1,108.6],[201.8,110],[196.6,111.3],[191.6,112.7],[186.8,114],[182.2,115.3],[177.7,116.7],[173.4,118],[169.3,119.4],[165.3,120.8],[161.6,122.1],[158,123.5],[154.6,124.8],[151.4,126.2],[148.4,127.5],[145.5,128.8],[142.8,130.2],[140.2,131.6],[137.8,132.9],[135.6,134.2],[133.5,135.6],[131.5,136.9],[129.7,138.3],[128,139.7],[126.4,141],[125,142.3],[123.6,143.7],[122.3,145.1],[121.2,146.4],[120.1,147.8],[119.2,149.1],[118.3,150.4],[117.4,151.8],[116.7,153.2],[116,154.5],[115.4,155.8],[114.8,157.2],[114.3,158.6],[113.9,159.9],[113.4,161.2],[113.1,162.6],[112.7,163.9],[112.4,165.3],[112.1,166.7],[111.9,168],[111.7,169.3],[111.5,170.7],[111.3,172.1],[111.1,173.4],[111,174.8],[110.9,176.1],[110.8,177.4],[110.7,178.8],[110.6,180.2],[110.5,181.5],[110.4,182.8],[110.4,184.2],[110.3,185.6],[110.3,186.9],[110.2,188.2],[110.2,189.6],[110.2,190.9],[110.2,192.3],[110.1,193.7],[110.1,195],[110.1,196.3],[110.1,197.7],[110.1,199.1],[110.1,200.4],[110.1,201.8],[110,203.1],[110,204.4],[110,205.8],[110,207.2],[110,208.5],[110,209.8],[110,211.2],[110,212.6],[110,213.9],[110,215.2],[110,216.6],[110,217.9],[110,219.3],[110,220.7],[110,222],[110,223.3],[110,224.7],[110,226.1],[110,227.4],[110,228.8],[110,230.1],[110,231.4],[110,232.8],[110,234.2],[110,235.5],[110,236.8],[110,238.2],[110,239.6],[110,240.9],[110,242.2],[110,243.6],[110,244.9],[110,246.3],[110,247.7],[110,249],[110,250.3],[110,251.7],[110,253.1],[110,254.4],[110,255.8],[110,257.1],[110,258.4],[110,259.8],[110,261.1],[110,262.5],[110,263.9],[110,265.2],[110,266.6],[110,267.9],[110,269.2],[110,270.6],[110,271.9],[110,273.3],[110,274.6],[110,276],[110,277.4],[110,278.7],[110,280.1],[110,281.4],[110,282.8],[110,284.1],[110,285.4],[110,286.8],[110,288.1],[110,289.5],[110,290.9],[110,292.2],[110,293.6],[110,294.9],[110,296.2],[110,297.6],[110,298.9],[110,300.3],[110,301.6],[110,303],[110,304.4],[110,305.7],[110,307.1],[110,308.4],[110,309.8],[110,311.1],[110,312.4],[110,313.8],[110,315.1],[110,316.5],[110,317.9],[110,319.2],[110,320.6],[110,321.9],[110,323.2],[110,324.6],[110,325.9],[110,327.3],[110,328.6],[110,330]],"c":"force2","w":2.2},{"t":"poly","pts":[[110.4,60],[110.5,61.4],[110.6,62.7],[110.8,64],[111,65.4],[111.2,66.8],[111.4,68.1],[111.7,69.5],[112,70.8],[112.4,72.2],[112.9,73.5],[113.4,74.8],[114,76.2],[114.8,77.5],[115.6,78.9],[116.5,80.2],[117.6,81.6],[118.9,83],[120.3,84.3],[121.9,85.7],[123.7,87],[125.7,88.3],[127.9,89.7],[130.4,91],[133.2,92.4],[136.2,93.8],[139.6,95.1],[143.2,96.5],[147.2,97.8],[151.5,99.2],[156.1,100.5],[161.1,101.8],[166.4,103.2],[172.1,104.5],[178,105.9],[184.3,107.2],[190.9,108.6],[197.8,110],[204.9,111.3],[212.3,112.7],[219.9,114],[227.6,115.3],[235.4,116.7],[243.2,118],[251.1,119.4],[258.9,120.8],[266.5,122.1],[274.1,123.5],[281.3,124.8],[288.3,126.2],[294.9,127.5],[301.1,128.8],[306.9,130.2],[312.1,131.6],[316.7,132.9],[320.7,134.2],[324,135.6],[326.6,136.9],[328.5,138.3],[329.6,139.7],[330,141],[329.6,142.3],[328.5,143.7],[326.6,145.1],[324,146.4],[320.7,147.8],[316.7,149.1],[312.1,150.4],[306.9,151.8],[301.1,153.2],[294.9,154.5],[288.3,155.8],[281.3,157.2],[274.1,158.6],[266.5,159.9],[258.9,161.2],[251.1,162.6],[243.2,163.9],[235.4,165.3],[227.6,166.7],[219.9,168],[212.3,169.3],[204.9,170.7],[197.8,172.1],[190.9,173.4],[184.3,174.8],[178,176.1],[172.1,177.4],[166.4,178.8],[161.1,180.2],[156.1,181.5],[151.5,182.8],[147.2,184.2],[143.2,185.6],[139.6,186.9],[136.2,188.2],[133.2,189.6],[130.4,190.9],[127.9,192.3],[125.7,193.7],[123.7,195],[121.9,196.3],[120.3,197.7],[118.9,199.1],[117.6,200.4],[116.5,201.8],[115.6,203.1],[114.8,204.4],[114,205.8],[113.4,207.2],[112.9,208.5],[112.4,209.8],[112,211.2],[111.7,212.6],[111.4,213.9],[111.2,215.2],[111,216.6],[110.8,217.9],[110.6,219.3],[110.5,220.7],[110.4,222],[110.3,223.3],[110.3,224.7],[110.2,226.1],[110.2,227.4],[110.1,228.8],[110.1,230.1],[110.1,231.4],[110.1,232.8],[110.1,234.2],[110,235.5],[110,236.8],[110,238.2],[110,239.6],[110,240.9],[110,242.2],[110,243.6],[110,244.9],[110,246.3],[110,247.7],[110,249],[110,250.3],[110,251.7],[110,253.1],[110,254.4],[110,255.8],[110,257.1],[110,258.4],[110,259.8],[110,261.1],[110,262.5],[110,263.9],[110,265.2],[110,266.6],[110,267.9],[110,269.2],[110,270.6],[110,271.9],[110,273.3],[110,274.6],[110,276],[110,277.4],[110,278.7],[110,280.1],[110,281.4],[110,282.8],[110,284.1],[110,285.4],[110,286.8],[110,288.1],[110,289.5],[110,290.9],[110,292.2],[110,293.6],[110,294.9],[110,296.2],[110,297.6],[110,298.9],[110,300.3],[110,301.6],[110,303],[110,304.4],[110,305.7],[110,307.1],[110,308.4],[110,309.8],[110,311.1],[110,312.4],[110,313.8],[110,315.1],[110,316.5],[110,317.9],[110,319.2],[110,320.6],[110,321.9],[110,323.2],[110,324.6],[110,325.9],[110,327.3],[110,328.6],[110,330]],"c":"force4","w":2.2},{"t":"poly","pts":[[505.8,60],[505.8,61.4],[505.8,62.7],[505.7,64],[505.7,65.4],[505.7,66.8],[505.7,68.1],[505.7,69.5],[505.6,70.8],[505.6,72.2],[505.6,73.5],[505.6,74.8],[505.5,76.2],[505.5,77.5],[505.5,78.9],[505.4,80.2],[505.4,81.6],[505.4,83],[505.3,84.3],[505.3,85.7],[505.2,87],[505.2,88.3],[505.1,89.7],[505.1,91],[505,92.4],[505,93.8],[504.9,95.1],[504.8,96.5],[504.7,97.8],[504.7,99.2],[504.6,100.5],[504.5,101.8],[504.4,103.2],[504.3,104.5],[504.2,105.9],[504.1,107.2],[503.9,108.6],[503.8,110],[503.7,111.3],[503.5,112.7],[503.3,114],[503.2,115.3],[503,116.7],[502.8,118],[502.6,119.4],[502.4,120.8],[502.2,122.1],[501.9,123.5],[501.6,124.8],[501.4,126.2],[501.1,127.5],[500.8,128.8],[500.4,130.2],[500.1,131.6],[499.7,132.9],[499.3,134.2],[498.9,135.6],[498.4,136.9],[497.9,138.3],[497.4,139.7],[496.9,141],[496.3,142.3],[495.7,143.7],[495.1,145.1],[494.4,146.4],[493.7,147.8],[492.9,149.1],[492.1,150.4],[491.2,151.8],[490.3,153.2],[489.3,154.5],[488.3,155.8],[487.2,157.2],[486.1,158.6],[484.9,159.9],[483.6,161.2],[482.2,162.6],[480.8,163.9],[479.3,165.3],[477.6,166.7],[476,168],[474.2,169.3],[472.3,170.7],[470.3,172.1],[468.2,173.4],[466.1,174.8],[463.8,176.1],[461.3,177.4],[458.8,178.8],[456.1,180.2],[453.3,181.5],[450.4,182.8],[447.4,184.2],[444.2,185.6],[440.9,186.9],[437.4,188.2],[433.8,189.6],[430,190.9],[426.1,192.3],[422,193.7],[417.8,195],[413.5,196.3],[408.9,197.7],[404.3,199.1],[399.5,200.4],[394.6,201.8],[389.5,203.1],[384.3,204.4],[379,205.8],[373.5,207.2],[367.9,208.5],[362.3,209.8],[356.5,211.2],[350.6,212.6],[344.7,213.9],[338.7,215.2],[332.6,216.6],[326.5,217.9],[320.4,219.3],[314.2,220.7],[308,222],[301.8,223.3],[295.6,224.7],[289.5,226.1],[283.4,227.4],[277.3,228.8],[271.3,230.1],[265.4,231.4],[259.5,232.8],[253.7,234.2],[248.1,235.5],[242.5,236.8],[237,238.2],[231.7,239.6],[226.5,240.9],[221.4,242.2],[216.5,243.6],[211.7,244.9],[207.1,246.3],[202.5,247.7],[198.2,249],[194,250.3],[189.9,251.7],[186,253.1],[182.2,254.4],[178.6,255.8],[175.1,257.1],[171.8,258.4],[168.6,259.8],[165.6,261.1],[162.7,262.5],[159.9,263.9],[157.2,265.2],[154.7,266.6],[152.2,267.9],[149.9,269.2],[147.8,270.6],[145.7,271.9],[143.7,273.3],[141.8,274.6],[140,276],[138.4,277.4],[136.7,278.7],[135.2,280.1],[133.8,281.4],[132.4,282.8],[131.1,284.1],[129.9,285.4],[128.8,286.8],[127.7,288.1],[126.7,289.5],[125.7,290.9],[124.8,292.2],[123.9,293.6],[123.1,294.9],[122.3,296.2],[121.6,297.6],[120.9,298.9],[120.3,300.3],[119.7,301.6],[119.1,303],[118.6,304.4],[118.1,305.7],[117.6,307.1],[117.1,308.4],[116.7,309.8],[116.3,311.1],[115.9,312.4],[115.6,313.8],[115.2,315.1],[114.9,316.5],[114.6,317.9],[114.4,319.2],[114.1,320.6],[113.8,321.9],[113.6,323.2],[113.4,324.6],[113.2,325.9],[113,327.3],[112.8,328.6],[112.7,330]],"c":"accent","w":2.2},{"t":"poly","pts":[[110,60],[110,61.4],[110,62.7],[110,64],[110,65.4],[110,66.8],[110,68.1],[110,69.5],[110,70.8],[110,72.2],[110,73.5],[110,74.8],[110,76.2],[110,77.5],[110,78.9],[110,80.2],[110,81.6],[110,83],[110,84.3],[110,85.7],[110,87],[110,88.3],[110,89.7],[110,91],[110,92.4],[110,93.8],[110,95.1],[110,96.5],[110,97.8],[110,99.2],[110,100.5],[110,101.8],[110,103.2],[110,104.5],[110,105.9],[110,107.2],[110,108.6],[110,110],[110,111.3],[110,112.7],[110,114],[110,115.3],[110,116.7],[110,118],[110,119.4],[110.1,120.8],[110.1,122.1],[110.1,123.5],[110.1,124.8],[110.1,126.2],[110.2,127.5],[110.2,128.8],[110.2,130.2],[110.3,131.6],[110.3,132.9],[110.4,134.2],[110.4,135.6],[110.5,136.9],[110.6,138.3],[110.7,139.7],[110.8,141],[111,142.3],[111.1,143.7],[111.3,145.1],[111.5,146.4],[111.8,147.8],[112.1,149.1],[112.4,150.4],[112.8,151.8],[113.2,153.2],[113.7,154.5],[114.2,155.8],[114.8,157.2],[115.5,158.6],[116.3,159.9],[117.1,161.2],[118.1,162.6],[119.2,163.9],[120.3,165.3],[121.6,166.7],[123.1,168],[124.7,169.3],[126.4,170.7],[128.3,172.1],[130.4,173.4],[132.7,174.8],[135.1,176.1],[137.8,177.4],[140.7,178.8],[143.8,180.2],[147.2,181.5],[150.8,182.8],[154.6,184.2],[158.7,185.6],[163.1,186.9],[167.7,188.2],[172.5,189.6],[177.7,190.9],[183.1,192.3],[188.7,193.7],[194.6,195],[200.8,196.3],[207.1,197.7],[213.7,199.1],[220.5,200.4],[227.4,201.8],[234.6,203.1],[241.8,204.4],[249.2,205.8],[256.7,207.2],[264.2,208.5],[271.7,209.8],[279.3,211.2],[286.8,212.6],[294.2,213.9],[301.5,215.2],[308.6,216.6],[315.6,217.9],[322.3,219.3],[328.8,220.7],[335,222],[340.8,223.3],[346.2,224.7],[351.3,226.1],[355.9,227.4],[360,228.8],[363.6,230.1],[366.8,231.4],[369.3,232.8],[371.4,234.2],[372.8,235.5],[373.7,236.8],[374,238.2],[373.7,239.6],[372.8,240.9],[371.4,242.2],[369.3,243.6],[366.8,244.9],[363.6,246.3],[360,247.7],[355.9,249],[351.3,250.3],[346.2,251.7],[340.8,253.1],[335,254.4],[328.8,255.8],[322.3,257.1],[315.6,258.4],[308.6,259.8],[301.5,261.1],[294.2,262.5],[286.8,263.9],[279.3,265.2],[271.7,266.6],[264.2,267.9],[256.7,269.2],[249.2,270.6],[241.8,271.9],[234.6,273.3],[227.4,274.6],[220.5,276],[213.7,277.4],[207.1,278.7],[200.8,280.1],[194.6,281.4],[188.7,282.8],[183.1,284.1],[177.7,285.4],[172.5,286.8],[167.7,288.1],[163.1,289.5],[158.7,290.9],[154.6,292.2],[150.8,293.6],[147.2,294.9],[143.8,296.2],[140.7,297.6],[137.8,298.9],[135.1,300.3],[132.7,301.6],[130.4,303],[128.3,304.4],[126.4,305.7],[124.7,307.1],[123.1,308.4],[121.6,309.8],[120.3,311.1],[119.2,312.4],[118.1,313.8],[117.1,315.1],[116.3,316.5],[115.5,317.9],[114.8,319.2],[114.2,320.6],[113.7,321.9],[113.2,323.2],[112.8,324.6],[112.4,325.9],[112.1,327.3],[111.8,328.6],[111.5,330]],"c":"muted","w":2.2},{"t":"poly","pts":[[110,60],[110,61.4],[110,62.7],[110,64],[110,65.4],[110,66.8],[110,68.1],[110,69.5],[110,70.8],[110,72.2],[110,73.5],[110,74.8],[110,76.2],[110,77.5],[110,78.9],[110,80.2],[110,81.6],[110,83],[110,84.3],[110,85.7],[110,87],[110,88.3],[110,89.7],[110,91],[110,92.4],[110,93.8],[110,95.1],[110,96.5],[110,97.8],[110,99.2],[110,100.5],[110,101.8],[110,103.2],[110,104.5],[110,105.9],[110,107.2],[110,108.6],[110,110],[110,111.3],[110,112.7],[110,114],[110,115.3],[110,116.7],[110,118],[110,119.4],[110,120.8],[110,122.1],[110,123.5],[110,124.8],[110,126.2],[110,127.5],[110,128.8],[110,130.2],[110,131.6],[110,132.9],[110,134.2],[110,135.6],[110.1,136.9],[110.1,138.3],[110.1,139.7],[110.1,141],[110.1,142.3],[110.1,143.7],[110.1,145.1],[110.1,146.4],[110.1,147.8],[110.1,149.1],[110.1,150.4],[110.1,151.8],[110.1,153.2],[110.2,154.5],[110.2,155.8],[110.2,157.2],[110.2,158.6],[110.2,159.9],[110.2,161.2],[110.3,162.6],[110.3,163.9],[110.3,165.3],[110.3,166.7],[110.4,168],[110.4,169.3],[110.4,170.7],[110.5,172.1],[110.5,173.4],[110.5,174.8],[110.6,176.1],[110.6,177.4],[110.7,178.8],[110.8,180.2],[110.8,181.5],[110.9,182.8],[111,184.2],[111.1,185.6],[111.2,186.9],[111.3,188.2],[111.4,189.6],[111.5,190.9],[111.6,192.3],[111.8,193.7],[111.9,195],[112.1,196.3],[112.2,197.7],[112.4,199.1],[112.7,200.4],[112.9,201.8],[113.1,203.1],[113.4,204.4],[113.7,205.8],[114,207.2],[114.4,208.5],[114.7,209.8],[115.1,211.2],[115.6,212.6],[116,213.9],[116.6,215.2],[117.1,216.6],[117.7,217.9],[118.4,219.3],[119.1,220.7],[119.9,222],[120.7,223.3],[121.6,224.7],[122.6,226.1],[123.6,227.4],[124.8,228.8],[126,230.1],[127.3,231.4],[128.8,232.8],[130.3,234.2],[132,235.5],[133.8,236.8],[135.7,238.2],[137.8,239.6],[140,240.9],[142.4,242.2],[145,243.6],[147.8,244.9],[150.7,246.3],[153.8,247.7],[157.2,249],[160.8,250.3],[164.6,251.7],[168.6,253.1],[172.9,254.4],[177.4,255.8],[182.2,257.1],[187.3,258.4],[192.6,259.8],[198.2,261.1],[204,262.5],[210.1,263.9],[216.5,265.2],[223.1,266.6],[230,267.9],[237,269.2],[244.3,270.6],[251.8,271.9],[259.5,273.3],[267.3,274.6],[275.3,276],[283.4,277.4],[291.5,278.7],[299.8,280.1],[308,281.4],[316.2,282.8],[324.5,284.1],[332.6,285.4],[340.7,286.8],[348.7,288.1],[356.5,289.5],[364.2,290.9],[371.7,292.2],[379,293.6],[386,294.9],[392.9,296.2],[399.5,297.6],[405.9,298.9],[412,300.3],[417.8,301.6],[423.4,303],[428.7,304.4],[433.8,305.7],[438.6,307.1],[443.1,308.4],[447.4,309.8],[451.4,311.1],[455.2,312.4],[458.8,313.8],[462.2,315.1],[465.3,316.5],[468.2,317.9],[471,319.2],[473.6,320.6],[476,321.9],[478.2,323.2],[480.3,324.6],[482.2,325.9],[484,327.3],[485.7,328.6],[487.2,330]],"c":"force","w":2.2},{"t":"text","p":[140,77.5],"s":"O₂","c":"force3","size":12,"a":"start"},{"t":"text","p":[390.8,80.2],"s":"NO₃⁻","c":"force2","size":12,"a":"start"},{"t":"text","p":[346.8,145],"s":"Fe²⁺","c":"force4","size":12,"a":"start"},{"t":"text","p":[496.4,182.8],"s":"SO₄²⁻","c":"accent","size":12,"a":"start"},{"t":"text","p":[390.8,247.6],"s":"HS⁻","c":"muted","size":12,"a":"start"},{"t":"text","p":[514,317.8],"s":"CH₄","c":"force","size":12,"a":"start"}]}
---
Schematic profiles of the substances dissolved in a marine sediment as a function of depth. The electron acceptors are consumed in the order of the tower of potentials: first oxygen, then nitrate, iron and sulfate; lower down sulfide and methane accumulate. The real depths vary from millimetres to metres.
:::

## Chemosynthesis {#chemiosintesi}

In 1887 the Russian microbiologist Sergei Winogradsky observed that the bacterium *Beggiatoa*, which lives in sulfurous waters, accumulates granules of sulfur and consumes them, and proposed that it obtained energy from the oxidation of sulfur. This was the discovery of **chemolithotrophy**: the ability to obtain energy from reduced inorganic substances. Many chemolithotrophs are also **autotrophs**, that is, they build their molecules from carbon dioxide; together they form the base of ecosystems completely independent of light, which carry out **chemosynthesis**.

| Donor | Typical acceptor | Organisms |
|---|---|---|
| $\mathrm{H_2}$ | $\mathrm{O_2}$, $\mathrm{SO_4^{2-}}$, $\mathrm{CO_2}$ | hydrogen oxidisers, sulfate reducers, methanogens |
| $\mathrm{H_2S}$, $\mathrm S$ | $\mathrm{O_2}$, $\mathrm{NO_3^-}$ | sulfur oxidisers, such as *Beggiatoa* |
| $\mathrm{NH_4^+}$, $\mathrm{NO_2^-}$ | $\mathrm{O_2}$ | nitrifiers |
| $\mathrm{Fe^{2+}}$ | $\mathrm{O_2}$, $\mathrm{NO_3^-}$ | iron oxidisers |
| $\mathrm{CH_4}$ | $\mathrm{O_2}$, $\mathrm{SO_4^{2-}}$ | methanotrophs |

The most spectacular examples are found around deep hydrothermal vents, discovered in 1977 at the Galápagos. The giant tube worm *Riftia pachyptila*, up to two metres long, has neither mouth nor gut. It hosts in a specialised organ billions of sulfur-oxidising bacteria, to which it carries hydrogen sulfide, oxygen and carbon dioxide with its blood, and from which it receives organic substances. Chemosynthesis is widespread well beyond the abyss, however: the nitrifying bacteria of the soil, the sulfur oxidisers of marshes and the hydrogen oxidisers of the subsurface are everywhere.

To fix carbon dioxide cells use at least six different pathways. Besides the Calvin cycle of plants and cyanobacteria, many prokaryotes use the Krebs cycle run in reverse, or the **acetyl-coenzyme A pathway**, also known as the Wood-Ljungdahl pathway, which reduces carbon dioxide with hydrogen through enzymes rich in iron, nickel and sulfur. This last one, the cheapest in terms of energy, is used by methanogens and acetogens and is often proposed as the oldest pathway, linked to the chemistry of alkaline hydrothermal vents.

## How much energy is enough to live {#soglia}

Standard potentials refer to concentrations of $1$ mol/L and pressures of $1$ bar, very different from natural ones. The free energy actually available depends on the concentrations, according to the relation of the chapter [Chemical equilibrium](unit:chemistry-19):

$$\Delta G=\Delta G^{\circ\prime}+RT\ln Q,$$

where $Q$ is the reaction quotient, the ratio of the activities of the products to those of the reactants, each raised to its own coefficient.

::: esempio Methanogenesis with little hydrogen
Methanogenesis $4\,\mathrm{H_2}+\mathrm{CO_2}\rightarrow\mathrm{CH_4}+2\,\mathrm{H_2O}$ has $\Delta G^{\circ\prime}\approx-131$ kJ per mole of methane. In a sediment with partial pressures of $10^{-4}$ bar of hydrogen and $0.1$ bar of both carbon dioxide and methane, the quotient is

$$Q=\frac{p_\mathrm{CH_4}}{p_\mathrm{H_2}^4\,p_\mathrm{CO_2}}=\frac{0.1}{(10^{-4})^4\cdot0.1}=10^{16},$$

and at $25\ ^\circ\mathrm C$, with $RT\approx2.48$ kJ/mol,

$$\begin{aligned}\Delta G&\approx-131+2.48\cdot\ln10^{16}\\&\approx-131+91\approx-40\ \mathrm{kJ/mol}.\end{aligned}$$

The scarcity of hydrogen reduces the available energy to less than a third of the standard value.
:::

Since hydrogen appears to the fourth power, the energy of methanogenesis depends strongly on its concentration (figure 5). Below about $10^{-5}$ bar of hydrogen the available energy falls below $20$ kJ/mol, a value close to the **minimum energy threshold** estimated for life: to synthesise one ATP the cell has to accumulate the energy of several reactions, and below about ten or twenty kilojoules per mole of reaction growth becomes impossible. In natural environments the concentrations of hydrogen are often kept precisely close to this threshold, because microorganisms consume it as long as they obtain energy from it.

::: figura metanogenesi
{"w":840,"h":320,"items":[{"t":"rect","p":[90,85,480,15],"c":"muted","r":0},{"t":"axes","o":[90,280],"x":[720,"log₁₀ of the H₂ pressure (bar)"],"y":[260,"ΔG, kJ/mol"],"sx":80,"sy":1.5,"xt":[[0,"−6"],[1,"−5"],[2,"−4"],[3,"−3"],[4,"−2"],[5,"−1"],[6,"0"]],"yt":[[0,"−140"],[40,"−100"],[80,"−60"],[120,"−20"],[160,"20"]]},{"t":"line","p":[90,70,570,70],"c":"ax","w":1,"dash":true},{"t":"plot","o":[90,280],"sx":80,"sy":1.5,"pts":[[0,145.9922281],[0.1,143.7090243],[0.2,141.4258205],[0.3,139.1426167],[0.4,136.8594129],[0.5,134.5762091],[0.6,132.2930053],[0.7,130.0098015],[0.8,127.7265977],[0.9,125.4433938],[1,123.16019],[1.1,120.8769862],[1.2,118.5937824],[1.3,116.3105786],[1.4,114.0273748],[1.5,111.744171],[1.6,109.4609672],[1.7,107.1777634],[1.8,104.8945596],[1.9,102.6113558],[2,100.328152],[2.1,98.0449482],[2.2,95.7617444],[2.3,93.4785406],[2.4,91.1953368],[2.5,88.912133],[2.6,86.6289292],[2.7,84.3457254],[2.8,82.0625216],[2.9,79.7793178],[3,77.496114],[3.1,75.2129102],[3.2,72.9297064],[3.3,70.6465026],[3.4,68.3632988],[3.5,66.080095],[3.6,63.7968912],[3.7,61.5136874],[3.8,59.2304836],[3.9,56.9472798],[4,54.664076],[4.1,52.3808722],[4.2,50.0976684],[4.3,47.8144646],[4.4,45.5312608],[4.5,43.248057],[4.6,40.9648532],[4.7,38.6816494],[4.8,36.3984456],[4.9,34.1152418],[5,31.832038],[5.1,29.5488342],[5.2,27.2656304],[5.3,24.9824266],[5.4,22.6992228],[5.5,20.416019],[5.6,18.1328152],[5.7,15.8496114],[5.8,13.5664076],[5.9,11.2832038],[6,9]],"c":"force2","w":2.6},{"t":"circle","p":[250,129.5,5],"c":"force"},{"t":"text","p":[260,123.5],"s":"example: −40 kJ/mol","c":"force","size":11,"a":"start"},{"t":"text","p":[554,96.5],"s":"minimum threshold for life","c":"ax","size":11,"a":"end"}]}
---
Free energy of methanogenesis from hydrogen and carbon dioxide, at $25\ ^\circ\mathrm C$, as a function of the partial pressure of hydrogen, with carbon dioxide and methane at $0.1$ bar. The band indicates the estimated range of the minimum energy threshold for life.
:::

## The cycles of the elements {#cicli}

The redox reactions of microorganisms, added up over the whole planet, move the great **biogeochemical cycles**. In the carbon cycle photosynthesis and chemosynthesis reduce carbon dioxide, respiration and fermentation return it, methanogenesis and methanotrophy regulate methane. In the sulfur cycle sulfate reducers produce sulfides and sulfur oxidisers oxidise them again.

The nitrogen cycle is dominated by prokaryotes. The molecular nitrogen of the atmosphere, with its triple bond, is almost inert, and only some bacteria and archaea are able to turn it into ammonia, with the enzyme **nitrogenase**:

$$\begin{aligned}&\mathrm{N_2}+8\,\mathrm{H^+}+8\,e^-+16\,\mathrm{ATP}\\&\quad\longrightarrow2\,\mathrm{NH_3}+\mathrm{H_2}+16\,\mathrm{ADP}+16\,\mathrm P_i.\end{aligned}$$

The cost, sixteen ATP per molecule of nitrogen, shows how difficult it is to break that bond. Nitrifiers then oxidise ammonia to nitrite and nitrate, and denitrifiers reduce nitrate to molecular nitrogen, closing the cycle. Without prokaryotes the nitrogen available to build proteins and nucleic acids would be extremely scarce.

These cycles leave traces in the atmosphere. The methane, the nitrous oxide and the oxygen of the Earth are produced largely by life, and their simultaneous presence, far from chemical equilibrium, is one of the biosignatures sought on the planets of other stars, as is discussed in the chapter [Biosignatures and false positives](unit:biology-33).

## Energy and habitability {#astrobiologia}

For astrobiology the question “is there liquid water?” is only the first. The second is: “is there a source of energy that an organism can exploit?”. On a world without sunlight, such as an ocean under kilometres of ice, the only energy available is that of reactions between substances far from chemical equilibrium, such as an electron donor and an acceptor that meet.

In 2015 the Cassini probe crossed the plume of Enceladus less than fifty kilometres from the surface. In 2017 Hunter Waite and co-workers reported that they had measured in it molecular hydrogen up to $1.4\%$ by volume and carbon dioxide up to $0.8\%$. The hydrogen is probably produced by the reactions between hot water and the rocks of the core, as in the hydrothermal vents of the Earth, and its coexistence with carbon dioxide represents a chemical disequilibrium sufficient, according to the authors, to sustain methanogenesis. Enceladus therefore offers water, salts, organic molecules and a source of chemical energy, as is discussed in the chapter [Enceladus and its plumes](unit:biology-29).

On Europa the icy surface is bombarded by the charged particles of Jupiter’s magnetosphere, which produce oxidants such as oxygen and hydrogen peroxide. If these oxidants reach the ocean, and if the sea floor releases reducing substances such as hydrogen, the ocean could host a complete electron tower, from above and from below. On Mars the perchlorates discovered by the Phoenix lander in 2008, toxic to many organisms, are also electron acceptors used by some bacteria on Earth, and the ferrous minerals of the subsurface might produce hydrogen.

::: nota Energy and power
A reaction has to release energy fast enough. A cell also consumes energy to maintain itself, repairing its proteins and keeping up the gradients of its membranes, and if the flow of energy is too low it does not manage to grow. In the poorest environments of the Earth’s subsurface cells live with powers so low that their estimated turnover time is centuries. Assessing the habitability of a world therefore means estimating, besides the presence of chemical energy, its flow as well.
:::

## An experiment: the Winogradsky column {#esperienza}

A layered ecosystem of microorganisms, with the zonation of acceptors described in this chapter, can be built in a bottle.

::: metodo A column of mud
**Materials.** A transparent plastic bottle of one and a half litres, dark mud from a pond or a ditch, shredded newspaper, a hard-boiled egg yolk or a teaspoon of plaster of Paris, a teaspoon of powdered blackboard chalk, that is, calcium carbonate, water from the same pond, cling film.

**Procedure.** Mix about half of the mud with the paper, which supplies cellulose as a source of carbon, with the yolk or the calcium sulfate, which supply sulfur, and with the carbonate. Fill a third of the bottle with this mixture, pressing it down to remove the bubbles, and another third with the remaining mud; top up with the pond water, leaving a few centimetres of air, and cover with the cling film. Keep the column near a window, out of direct sunlight, for six to eight weeks, observing every week the colours that appear. Open the bottle only outdoors, because hydrogen sulfide forms, and dispose of the contents with organic waste; wash your hands after handling it.

**Analysis.** Draw the column indicating the layers and their colours. Which layer forms first? Where do the black zones appear, and where the green, red and purple ones? Connect every layer with the electron donors and acceptors available at that depth.
:::

Over the weeks coloured layers form (figure 6). At the top, where light and oxygen arrive, green algae and cyanobacteria grow. At the bottom the decomposition of cellulose consumes the oxygen, and sulfate-reducing bacteria produce hydrogen sulfide, which reacts with iron, forming black iron sulfide. Between the two zones, where light arrives and there is hydrogen sulfide with little oxygen, the green and purple photosynthetic sulfur bacteria grow, which use hydrogen sulfide as an electron donor, like the oldest photosynthesisers of the chapter [Oxygen, endosymbiosis and complex cells](unit:biology-17).

::: figura colonna
{"w":620,"h":350,"items":[{"t":"line","p":[354,55,384,55],"c":"muted","w":1},{"t":"text","p":[390,59],"s":"air","c":"ax","size":11,"a":"start"},{"t":"rect","p":[230,70,120,80],"c":"force2","r":0},{"t":"line","p":[354,110,384,110],"c":"muted","w":1},{"t":"text","p":[390,114],"s":"water and cyanobacteria","c":"ax","size":11,"a":"start"},{"t":"rect","p":[230,150,120,25],"c":"force4","r":0},{"t":"line","p":[354,162.5,384,162.5],"c":"muted","w":1},{"t":"text","p":[390,166.5],"s":"purple bacteria","c":"ax","size":11,"a":"start"},{"t":"rect","p":[230,175,120,25],"c":"force3","r":0},{"t":"line","p":[354,187.5,384,187.5],"c":"muted","w":1},{"t":"text","p":[390,191.5],"s":"green sulfur bacteria","c":"ax","size":11,"a":"start"},{"t":"rect","p":[230,200,120,130],"c":"muted","r":0},{"t":"line","p":[354,265,384,265],"c":"muted","w":1},{"t":"text","p":[390,269],"s":"black mud: sulfate reducers","c":"ax","size":11,"a":"start"},{"t":"poly","pts":[[230,40],[350,40],[350,330],[230,330]],"close":true,"c":"ax","w":2},{"t":"arrow","p":[150,60,150,190],"c":"force3","w":1.8,"head":8},{"t":"text","p":[142,70],"s":"light","c":"force3","size":11,"a":"end"},{"t":"text","p":[142,86],"s":"oxygen","c":"force3","size":11,"a":"end"},{"t":"arrow","p":[190,320,190,170],"c":"force4","w":1.8,"head":8},{"t":"text","p":[182,316],"s":"hydrogen","c":"force4","size":11,"a":"end"},{"t":"text","p":[182,332],"s":"sulfide","c":"force4","size":11,"a":"end"}]}
---
Diagram of a Winogradsky column after a few weeks. Oxygen diffuses from above, hydrogen sulfide from below; the microorganisms arrange themselves according to the gradients of light, oxygen and sulfide.
:::

## Common mistakes {#errori}

::: errore Believing that only animals respire
Plants, fungi and a great many bacteria respire too, day and night. Respiration is a cellular process, distinct from the ventilation of the lungs, which serves only to carry oxygen to the cells.
:::

::: errore Thinking that ATP is an energy store
ATP is a currency of exchange, continually regenerated from a minimal stock. The energy stores are fats, starch and glycogen.
:::

::: errore Saying that the transport chain produces ATP
The transport chain uses the energy of the electrons to pump protons. It is ATP synthase that produces ATP, exploiting the return of the protons across the membrane.
:::

::: errore Believing that life requires light or organic food
Autotrophic chemolithotrophs obtain energy and carbon from inorganic substances. Whole ecosystems, such as those of hydrothermal vents and of the deep subsurface, live without sunlight.
:::

::: errore Using standard potentials as real energies
The energy available in an environment depends on the actual concentrations of reactants and products. A reaction that is very favourable in standard conditions can become marginal when a reactant is scarce.
:::

## Summary {#sintesi}

::: sintesi In short
- Energy metabolism transfers electrons from a donor to an acceptor; with $n$ electrons and a potential difference $\Delta E^{\circ\prime}$ the free energy is $\Delta G^{\circ\prime}=-nF\Delta E^{\circ\prime}$.
- The cell converts this energy into ATP, the universal currency, which it continually regenerates from a minimal stock.
- Glycolysis splits glucose into two pyruvates with a net gain of two ATP and two NADH; fermentation regenerates NAD$^+$ by giving the electrons to pyruvate or to one of its derivatives.
- Aerobic respiration oxidises glucose completely with the Krebs cycle and the transport chain; chemiosmosis and ATP synthase produce about $30$-$32$ ATP per glucose, fifteen times fermentation.
- Anaerobic respiration uses acceptors such as nitrate, metal oxides, sulfate and carbon dioxide; in natural environments the acceptors are consumed in the order of the tower of potentials.
- Chemolithotrophs obtain energy from hydrogen, sulfur, ammonia or iron, and sustain ecosystems without light; the acetyl-coenzyme A pathway is perhaps the oldest pathway of carbon fixation.
- The real energy depends on the concentrations, $\Delta G=\Delta G^{\circ\prime}+RT\ln Q$; life seems to require at least $10$-$20$ kJ per mole of reaction.
- A source of chemical energy is a requirement for habitability: the hydrogen in the plumes of Enceladus is its first example measured outside the Earth.
:::

## Glossary {#glossario}

- **Electron acceptor**: substance that is reduced by receiving electrons.
- **ATP synthase**: membrane enzyme that produces ATP by exploiting the flow of protons.
- **Autotroph**: organism that builds its molecules from carbon dioxide.
- **Chemolithotroph**: organism that obtains energy from the oxidation of inorganic substances.
- **Chemiosmosis**: production of ATP by exploiting a proton gradient across a membrane.
- **Krebs cycle**: cycle of reactions that oxidises the acetyl group completely to carbon dioxide.
- **Electron donor**: substance that is oxidised by giving up electrons.
- **Fermentation**: metabolic pathway without an external acceptor, in which the electrons return to a derivative of the substrate.
- **Proton-motive force**: energy stored in the gradient of concentration and charge of the protons.
- **Glycolysis**: sequence of reactions that splits glucose into two molecules of pyruvate.
- **Reduction potential**: measure of the tendency of a substance to gain electrons.
- **Anaerobic respiration**: respiration with a final acceptor other than oxygen.

## Exercises {#esercizi}

::: esercizio Hydrogen and oxygen [base]
Calculate $\Delta G^{\circ\prime}$ for the oxidation of hydrogen with oxygen, for two electrons, with the potentials of the table.
>>> soluzione
$\Delta E^{\circ\prime}=0.82-(-0.41)=1.23$ V, and

$$\begin{aligned}\Delta G^{\circ\prime}&=-2\cdot96{,}485\cdot1.23\ \mathrm{J/mol}\\&\approx-237\ \mathrm{kJ/mol},\end{aligned}$$

equal to the free energy of formation of water.
:::

::: esercizio The same ATP [base]
An aerobic organism consumes $1$ mmol of glucose with a yield of $30$ ATP per glucose. How much glucose must an organism that ferments, with yield $2$, consume to obtain the same ATP?
>>> soluzione
The aerobic organism obtains $30$ mmol of ATP; with yield $2$, $15$ mmol of glucose are needed, fifteen times more.
:::

::: esercizio Fermentation or anaerobic respiration? [base]
Classify the following processes: a yeast that produces ethanol; a bacterium that reduces nitrate to molecular nitrogen; a muscle that produces lactate; an archaeon that produces methane from hydrogen and carbon dioxide.
>>> soluzione
The yeast and the muscle ferment: the electrons return to a derivative of pyruvate. The denitrifying bacterium and the methanogenic archaeon respire without oxygen, with nitrate and carbon dioxide as external acceptors.
:::

::: esercizio The layers of a sediment [base]
In what order are the electron acceptors in a sediment consumed, from top to bottom: sulfate, oxygen, nitrate, iron oxides? Why?
>>> soluzione
Oxygen, nitrate, iron oxides, sulfate. This is the order of the reduction potentials: the organisms that use the most energetic acceptor available obtain more energy from the same donors and prevail until that acceptor is exhausted.
:::

::: esercizio NAD in glycolysis [base]
Why can a yeast without oxygen not be content with glycolysis, eliminating pyruvate without transforming it?
>>> soluzione
Glycolysis consumes NAD$^+$, turning it into NADH. Without a way of oxidising NADH again the stock of NAD$^+$ would be exhausted and glycolysis would stop. By reducing pyruvate or acetaldehyde, fermentation regenerates NAD$^+$.
:::

::: esercizio Bacteria without light [base]
A bacterium of hydrothermal vents oxidises hydrogen sulfide with oxygen and builds its molecules from carbon dioxide. How is it classified?
>>> soluzione
It is a chemolithotroph, because it obtains energy from an inorganic substance, and an autotroph, because its carbon comes from carbon dioxide.
:::

::: esercizio Counting ATP [medio]
For every glucose glycolysis produces $2$ ATP and $2$ NADH; the oxidation of the two pyruvates $2$ NADH; the two turns of the Krebs cycle $6$ NADH, $2$ FADH$_2$ and $2$ ATP. With $2.5$ ATP per NADH and $1.5$ per FADH$_2$, how many ATP are obtained? How many if the two NADH of glycolysis yield only $1.5$ ATP each, because they enter the mitochondrion by a less efficient route?
>>> soluzione
There are $10$ NADH and they give $25$ ATP; the FADH$_2$ give $3$; $4$ direct ATP are added, for a total of $32$. If two NADH yield $1.5$ instead of $2.5$, $2$ ATP are lost, and the total is $30$.
:::

::: esercizio The efficiency in cellular conditions [medio]
With $32$ ATP per glucose and about $50$ kJ/mol per ATP in cellular conditions, what fraction of the $2870$ kJ/mol of glucose is conserved? Where does the rest go?
>>> soluzione
$32\cdot50/2870\approx0.56$, about $56\%$. The rest is dispersed as heat, which in warm-blooded animals helps to maintain the body temperature.
:::

::: esercizio Methanogenesis with more hydrogen [medio]
Repeat the calculation of the example with a partial pressure of hydrogen of $10^{-3}$ bar, leaving carbon dioxide and methane at $0.1$ bar.
>>> soluzione
$Q=0.1/((10^{-3})^4\cdot0.1)=10^{12}$, and

$$\begin{aligned}\Delta G&\approx-131+2.48\cdot\ln10^{12}\\&\approx-131+68.5\approx-62.5\ \mathrm{kJ/mol}.\end{aligned}$$
:::

::: esercizio Hydrogen with two acceptors [medio]
Calculate the standard free energy for two electrons given up by hydrogen to sulfate, which is reduced to sulfide, and compare it with that for oxygen in the exercise “Hydrogen and oxygen”. What is it for one mole of sulfate, which requires eight electrons?
>>> soluzione
$\Delta E^{\circ\prime}=-0.22-(-0.41)=0.19$ V, and for two electrons $\Delta G^{\circ\prime}\approx-37$ kJ/mol, about six and a half times less than with oxygen. For one mole of sulfate, with eight electrons, we obtain about $-147$ kJ/mol.
:::

::: esercizio How much ATP in a day [medio]
A human being at rest consumes about $0.25$ litres of oxygen a minute, measured at $0\ ^\circ\mathrm C$ and $1$ atm. With $2.5$ ATP for every pair of electrons given to an oxygen atom, how many moles of ATP are produced in a day? How many kilograms, if the molar mass of ATP is $507$ g/mol?
>>> soluzione
In a day the consumption is $0.25\cdot1440=360$ litres, that is, about $360/22.4\approx16$ moles of molecular oxygen, $32$ moles of atoms. The ATP is about $32\cdot2.5=80$ moles, that is, $80\cdot507\ \mathrm g\approx41$ kg.
:::

::: esercizio The price of nitrogen [medio]
Nitrogenase consumes $16$ ATP for every molecule of nitrogen reduced to two molecules of ammonia. How much glucose must a bacterium that fixes one mole of nitrogen oxidise aerobically, with $30$ ATP per glucose? How many grams of glucose are needed for every mole of ammonia, with a molar mass of glucose of $180$ g/mol?
>>> soluzione
We need $16/30\approx0.53$ moles of glucose per mole of nitrogen, that is, about $0.27$ moles per mole of ammonia, equal to about $48$ grams.
:::

::: esercizio The hydrogen threshold [avanzato]
With carbon dioxide and methane at $0.1$ bar and $25\ ^\circ\mathrm C$, at what partial pressure of hydrogen does the energy of methanogenesis fall to $-20$ kJ/mol?
>>> soluzione
With these pressures $\Delta G=-131-4RT\ln p_\mathrm{H_2}$. Requiring $-20=-131-4\cdot2.48\ln p_\mathrm{H_2}$ we obtain $\ln p_\mathrm{H_2}\approx-11.2$, that is, $p_\mathrm{H_2}\approx1.4\cdot10^{-5}$ bar. The concentrations of hydrogen measured in methanogenic sediments are often of this order.
:::

::: esercizio How many protons for one ATP [avanzato]
The free energy given up by one mole of protons that crosses a membrane with proton-motive force $\Delta p$ is $F\,\Delta p$. Calculate it for $\Delta p=0.18$ V and estimate how many protons are needed, at the least, to synthesise one ATP costing $50$ kJ/mol.
>>> soluzione
$F\,\Delta p=96{,}485\cdot0.18\ \mathrm{J/mol}\approx17.4$ kJ/mol. At least $50/17.4\approx2.9$ protons per ATP are needed. The measured values, including the transport of ADP and phosphate into the mitochondrion, are about $3.7$ protons per ATP, consistent with about $2.5$ ATP per NADH, which pumps $10$ protons.
:::

::: esercizio An ocean richer in hydrogen [avanzato]
In an extraterrestrial ocean dissolved hydrogen is a hundred times more concentrated than in the sediment of the example, while the other conditions stay the same. By how much does the energy of methanogenesis change? Why does the answer depend so strongly on hydrogen?
>>> soluzione
The quotient decreases $100^4=10^8$ times, and $\Delta G$ becomes more negative by $RT\ln10^8\approx2.48\cdot18.4\approx46$ kJ/mol, going from about $-40$ to about $-85$ kJ/mol. The dependence is strong because in the reaction hydrogen appears with coefficient four, and therefore to the fourth power in the quotient.
:::

::: esercizio The scale of acceptors for NADH [avanzato]
Calculate $\Delta G^{\circ\prime}$ for two electrons given up by NADH to oxygen, to nitrate that becomes nitrite, to fumarate and to sulfate. What does the result on sulfate suggest, knowing that the synthesis of one ATP requires about $50$ kJ/mol?
>>> soluzione
The potential differences are $1.14$, $0.74$, $0.35$ and $0.10$ V, and the energies about $-220$, $-143$, $-68$ and $-19$ kJ/mol. With sulfate NADH releases too little for one ATP: sulfate reducers use more energetic donors, such as hydrogen or lactate, and mechanisms that combine the energy of several reactions.
:::

## Sources {#fonti}

The text, figures, examples and exercises of this chapter are original. For the choice and order of the topics the main references are A. M. Shaw, *Astrochemistry: From Astronomy to Astrobiology*, Wiley, 2006, §9.4 (energy sources of autotrophs), and J. R. Morris, D. L. Hartl, A. H. Knoll and co-workers, *Biology: How Life Works*, 2nd edition, Macmillan, 2016, §7.1-7.7 (cellular respiration and fermentation), §26.2 (metabolic diversity of prokaryotes) and §26.3 (biogeochemical cycles). The potentials and the free energies are taken from the following primary sources, together with the data and experiments cited.

1. R. K. Thauer, K. Jungermann, K. Decker, *Bacteriological Reviews* 41, 100 (1977): energetics of chemotrophic bacteria and standard potentials.
2. P. Mitchell, *Nature* 191, 144 (1961): the chemiosmotic hypothesis.
3. H. Noji, R. Yasuda, M. Yoshida, K. Kinosita, *Nature* 386, 299 (1997): the rotation of ATP synthase.
4. P. C. Hinkle, *Biochimica et Biophysica Acta* 1706, 1 (2005): the ratios of phosphate to oxygen.
5. S. Winogradsky, *Botanische Zeitung* 45, 489 (1887): sulfur bacteria and chemolithotrophy.
6. C. M. Cavanaugh and co-workers, *Science* 213, 340 (1981): the symbionts of *Riftia*.
7. Y. Shen, R. Buick, D. E. Canfield, *Nature* 410, 77 (2001): microbial sulfate reduction $3.47$ billion years ago.
8. I. A. Berg, *Applied and Environmental Microbiology* 77, 1925 (2011): the pathways of carbon fixation.
9. T. M. Hoehler, B. B. Jørgensen, *Nature Reviews Microbiology* 11, 83 (2013): life with extremely little energy.
10. J. H. Waite and co-workers, *Science* 356, 155 (2017): the hydrogen in the plume of Enceladus.
11. J. D. Coates, L. A. Achenbach, *Nature Reviews Microbiology* 2, 569 (2004): microbial reduction of perchlorate.

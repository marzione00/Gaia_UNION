---
unit: chemistry-10
titolo: Gases and the gaseous state
sottotitolo: Pressure, gas laws, equation of state, mixtures and real gases
volume: Chemistry volume
fonte: Original text; main reference Petrucci et al., General Chemistry, 11th ed., §6-1–6-9
---

## Before you start {#apertura}

A sounding balloon left in the sun swells; at night it goes limp. A gas cylinder that is heated can explode. A capped syringe resists when the plunger is pushed, and pushes it back as soon as it is released. Behind these behaviours there are a few laws, discovered between the seventeenth and nineteenth centuries, that link pressure, volume, temperature and amount of gas.

A gas is made of particles far apart with respect to their size, which move in every direction and strike the walls of the container. This is why gases have common properties, absent in liquids and solids: they fill any container, they are easily compressed, they mix in every proportion. And this is why the gas laws hold, as a first approximation, for any gas, whatever the chemical nature of its molecules. The station on the volcanic planet uses them to measure the amount of gas emitted by the fumaroles, to calculate how much oxygen its cylinders contain and to understand how the atmosphere changes with altitude.

::: obiettivi
- define pressure, measure it with a barometer and convert it between pascals, bars, atmospheres and millimetres of mercury;
- state the laws of Boyle, Charles and Avogadro and derive from them the equation of state of ideal gases;
- use the equation of state to calculate amounts, densities and molar masses of gases;
- apply stoichiometry to reactions that consume or produce gases;
- describe gas mixtures with partial pressures and mole fractions;
- interpret pressure and temperature with the kinetic model, calculate molecular speeds and compare rates of effusion;
- recognise when a gas deviates from ideal behaviour and describe it with the van der Waals equation.
:::

The intermolecular forces of the chapter [Intermolecular forces](unit:chemistry-09) explain why real gases deviate from the laws of this chapter. The kinetic model is treated from the physical point of view in the physics volume, in the chapter [Ideal gases](unit:physics-18), with the Maxwell–Boltzmann distribution of speeds.

## Pressure {#pressione}

**Pressure** is the force exerted perpendicularly on a surface, divided by the area of the surface:
$$P=\frac FA.$$
In the International System it is measured in pascals: $1\un{Pa}=1\un{N/m^2}$. It is a small unit, the pressure of a sheet of paper resting on a table, and in practice the kilopascal and the **bar**, $1\un{bar}=10^5\un{Pa}$, are often used; since 1982 the bar has been the standard pressure of chemical thermodynamics.

The pressure of the atmosphere was measured for the first time in 1644 by Evangelista Torricelli, a pupil of Galileo. He filled with mercury a glass tube about one metre long, closed at one end, and turned it upside down in a bowl also full of mercury. The mercury fell in the tube and stopped at a height of about $76\un{cm}$ above the level in the bowl, leaving an empty space above it. The weight of the column of mercury is balanced by the pressure of the air on the free surface of the bowl.

::: figura barometro
{"w":560,"h":336,"items":[{"t":"rect","p":[150,250,260,50],"c":"muted","r":4},{"t":"rect","p":[256,60,48,212],"c":"muted","r":2},{"t":"rect","p":[258,118,44,180],"c":"force2","r":1},{"t":"rect","p":[152,262,256,36],"c":"force2","r":2},{"t":"poly","pts":[[254,58],[306,58],[306,272],[254,272]],"close":true,"c":"ax","w":2},{"t":"text","p":[280,92],"s":"vacuum","c":"ax","size":12},{"t":"arrow","p":[370,196,370,256],"c":"force","w":2.4,"head":9},{"t":"text","p":[370,170],"s":"atmospheric","c":"force","size":12},{"t":"text","p":[370,186],"s":"pressure","c":"force","size":12},{"t":"line","p":[232,118,232,262],"c":"ax","w":1.4},{"t":"line","p":[224,118,240,118],"c":"ax","w":1.4},{"t":"line","p":[224,262,240,262],"c":"ax","w":1.4},{"t":"text","p":[222,182],"s":"760 mm","c":"ax","size":13,"a":"end"},{"t":"text","p":[222,200],"s":"at sea level","c":"muted","size":11,"a":"end"},{"t":"text","p":[280,322],"s":"mercury","c":"force2","size":12}]}
---
Torricelli’s barometer. The pressure of the atmosphere on the surface of the mercury in the bowl supports a column about $760\un{mm}$ high; above the column there is a vacuum.
:::

The pressure exerted by a column of liquid of density $\rho$ and height $h$ is $P=\rho gh$. A column of mercury, $\rho=13.595\un{g/cm^3}$ at $0\,^\circ\mathrm{C}$, with a height of $760\un{mm}$ exerts a pressure of $101{,}325\un{Pa}$, which is called the **standard atmosphere**. The most common units of pressure are therefore linked by

$$1\un{atm}=101.325\un{kPa}=1.01325\un{bar}=760\un{mmHg}.$$

The millimetre of mercury is also called the torr, in honour of Torricelli. With water, thirteen and a half times less dense than mercury, the same pressure supports a column of more than ten metres; this is why a diver, on going down ten metres in the sea, feels the pressure increase by about one bar.

Atmospheric pressure decreases with altitude, because the weight of the air above decreases. In 1648, at the suggestion of Blaise Pascal, Florin Périer carried a barometer to the top of the Puy de Dôme, in central France, and measured a column about eight centimetres lower. At the summit of Everest the pressure is about one third of that at sea level.

## Volume and pressure: Boyle’s law {#boyle}

In 1662 Robert Boyle, with the help of Robert Hooke, studied how the volume of a fixed amount of air varies with pressure, trapping it in the closed arm of a J-shaped tube and adding mercury to the other arm. He found that, at constant temperature, the volume is inversely proportional to the pressure: doubling the pressure halves the volume. **Boyle’s law** is written

$$PV=\text{constant}\qquad(n,\ T\ \text{constant}),$$

or, for two states of the same sample, $P_1V_1=P_2V_2$.

::: figura boyle
{"w":640,"h":306,"items":[{"t":"axes","o":[80,250],"x":[520,""],"y":[210,""],"sx":12,"sy":52,"xt":[[10,"10"],[20,"20"],[30,"30"],[40,"40"]],"yt":[[1,"1"],[2,"2"],[3,"3"]]},{"t":"text","p":[40,30],"s":"pressure (bar)","c":"ax","size":12,"a":"start"},{"t":"text","p":[600,292],"s":"volume (L)","c":"ax","size":13,"a":"end"},{"t":"plot","o":[80,250],"sx":12,"sy":52,"pts":[[7.5,3.0281273],[7.75,2.9304458],[8,2.8388693],[8.25,2.752843],[8.5,2.671877],[8.75,2.5955377],[9,2.5234394],[9.25,2.4552383],[9.5,2.3906268],[9.75,2.3293287],[10,2.2710955],[10.25,2.2157029],[10.5,2.1629481],[10.75,2.1126469],[11,2.0646322],[11.25,2.0187515],[11.5,1.9748656],[11.75,1.9328472],[12,1.8925796],[12.25,1.8539555],[12.5,1.8168764],[12.75,1.7812513],[13,1.7469965],[13.25,1.7140343],[13.5,1.6822929],[13.75,1.6517058],[14,1.622211],[14.25,1.5937512],[14.5,1.5662727],[14.75,1.5397257],[15,1.5140636],[15.25,1.4892429],[15.5,1.4652229],[15.75,1.4419654],[16,1.4194347],[16.25,1.3975972],[16.5,1.3764215],[16.75,1.3558779],[17,1.3359385],[17.25,1.3165771],[17.5,1.2977688],[17.75,1.2794904],[18,1.2617197],[18.25,1.2444359],[18.5,1.2276192],[18.75,1.2112509],[19,1.1953134],[19.25,1.1797899],[19.5,1.1646643],[19.75,1.1499218],[20,1.1355477],[20.25,1.1215286],[20.5,1.1078514],[20.75,1.0945038],[21,1.081474],[21.25,1.0687508],[21.5,1.0563235],[21.75,1.0441818],[22,1.0323161],[22.25,1.0207171],[22.5,1.0093758],[22.75,0.9982837],[23,0.9874328],[23.25,0.9768153],[23.5,0.9664236],[23.75,0.9562507],[24,0.9462898],[24.25,0.9365342],[24.5,0.9269777],[24.75,0.9176143],[25,0.9084382],[25.25,0.8994437],[25.5,0.8906257],[25.75,0.8819788],[26,0.8734983],[26.25,0.8651792],[26.5,0.8570172],[26.75,0.8490077],[27,0.8411465],[27.25,0.8334295],[27.5,0.8258529],[27.75,0.8184128],[28,0.8111055],[28.25,0.8039276],[28.5,0.7968756],[28.75,0.7899462],[29,0.7831364],[29.25,0.7764429],[29.5,0.7698629],[29.75,0.7633934],[30,0.7570318],[30.25,0.7507754],[30.5,0.7446215],[30.75,0.7385676],[31,0.7326114],[31.25,0.7267505],[31.5,0.7209827],[31.75,0.7153057],[32,0.7097173],[32.25,0.7042156],[32.5,0.6987986],[32.75,0.6934643],[33,0.6882107],[33.25,0.6830362],[33.5,0.6779389],[33.75,0.6729172],[34,0.6679693],[34.25,0.6630936],[34.5,0.6582885],[34.75,0.6535527],[35,0.6488844],[35.25,0.6442824],[35.5,0.6397452],[35.75,0.6352715],[36,0.6308599],[36.25,0.6265091],[36.5,0.6222179],[36.75,0.6179852],[37,0.6138096],[37.25,0.6096901],[37.5,0.6056255],[37.75,0.6016147],[38,0.5976567],[38.25,0.5937504],[38.5,0.5898949],[38.75,0.5860892],[39,0.5823322],[39.25,0.578623],[39.5,0.5749609],[39.75,0.5713448],[40,0.5677739],[40.25,0.5642473],[40.5,0.5607643],[40.75,0.557324],[41,0.5539257],[41.25,0.5505686],[41.5,0.5472519],[41.75,0.543975],[42,0.540737],[42.25,0.5375374],[42.5,0.5343754],[42.75,0.5312504],[43,0.5281617],[43.25,0.5251088],[43.5,0.5220909],[43.75,0.5191075],[44,0.5161581],[44.25,0.5132419],[44.5,0.5103585],[44.75,0.5075074],[45,0.5046879]],"c":"force2","w":2.4},{"t":"text","p":[560,240.5],"s":"0 °C","c":"force2","size":12},{"t":"plot","o":[80,250],"sx":12,"sy":52,"pts":[[8,3.8781772],[8.25,3.7606566],[8.5,3.6500491],[8.75,3.545762],[9,3.4472686],[9.25,3.3540992],[9.5,3.2658334],[9.75,3.1820941],[10,3.1025417],[10.25,3.02687],[10.5,2.9548016],[10.75,2.8860853],[11,2.8204925],[11.25,2.7578149],[11.5,2.6978624],[11.75,2.640461],[12,2.5854514],[12.25,2.5326871],[12.5,2.4820334],[12.75,2.4333661],[13,2.3865706],[13.25,2.3415409],[13.5,2.2981791],[13.75,2.256394],[14,2.2161012],[14.25,2.1772223],[14.5,2.1396839],[14.75,2.1034181],[15,2.0683612],[15.25,2.0344536],[15.5,2.0016398],[15.75,1.9698678],[16,1.9390886],[16.25,1.9092564],[16.5,1.8803283],[16.75,1.8522637],[17,1.8250245],[17.25,1.7985749],[17.5,1.772881],[17.75,1.7479108],[18,1.7236343],[18.25,1.7000229],[18.5,1.6770496],[18.75,1.6546889],[19,1.6329167],[19.25,1.61171],[19.5,1.591047],[19.75,1.5709072],[20,1.5512709],[20.25,1.5321194],[20.5,1.513435],[20.75,1.4952008],[21,1.4774008],[21.25,1.4600196],[21.5,1.4430427],[21.75,1.426456],[22,1.4102462],[22.25,1.3944008],[22.5,1.3789074],[22.75,1.3637546],[23,1.3489312],[23.25,1.3344265],[23.5,1.3202305],[23.75,1.3063334],[24,1.2927257],[24.25,1.2793986],[24.5,1.2663436],[24.75,1.2535522],[25,1.2410167],[25.25,1.2287294],[25.5,1.216683],[25.75,1.2048706],[26,1.1932853],[26.25,1.1819207],[26.5,1.1707705],[26.75,1.1598287],[27,1.1490895],[27.25,1.1385474],[27.5,1.128197],[27.75,1.1180331],[28,1.1080506],[28.25,1.0982449],[28.5,1.0886111],[28.75,1.0791449],[29,1.069842],[29.25,1.060698],[29.5,1.0517091],[29.75,1.0428712],[30,1.0341806],[30.25,1.0256336],[30.5,1.0172268],[30.75,1.0089567],[31,1.0008199],[31.25,0.9928134],[31.5,0.9849339],[31.75,0.9771785],[32,0.9695443],[32.25,0.9620284],[32.5,0.9546282],[32.75,0.947341],[33,0.9401642],[33.25,0.9330953],[33.5,0.9261319],[33.75,0.9192716],[34,0.9125123],[34.25,0.9058516],[34.5,0.8992875],[34.75,0.8928178],[35,0.8864405],[35.25,0.8801537],[35.5,0.8739554],[35.75,0.8678438],[36,0.8618171],[36.25,0.8558736],[36.5,0.8500114],[36.75,0.844229],[37,0.8385248],[37.25,0.8328971],[37.5,0.8273445],[37.75,0.8218654],[38,0.8164583],[38.25,0.811122],[38.5,0.805855],[38.75,0.8006559],[39,0.7955235],[39.25,0.7904565],[39.5,0.7854536],[39.75,0.7805136],[40,0.7756354],[40.25,0.7708178],[40.5,0.7660597],[40.75,0.7613599],[41,0.7567175],[41.25,0.7521313],[41.5,0.7476004],[41.75,0.7431238],[42,0.7387004],[42.25,0.7343294],[42.5,0.7300098],[42.75,0.7257408],[43,0.7215213],[43.25,0.7173507],[43.5,0.713228],[43.75,0.7091524],[44,0.7051231],[44.25,0.7011394],[44.5,0.6972004],[44.75,0.6933054],[45,0.6894537]],"c":"force4","w":2.4},{"t":"text","p":[214,92.4],"s":"100 °C","c":"force4","size":12,"a":"start"},{"t":"circle","p":[352.5,198,5],"c":"force2"},{"t":"circle","p":[216.3,146,5],"c":"force2"},{"t":"text","p":[358.5,216],"s":"22.7 L · 1 bar","c":"ax","size":11,"a":"start"},{"t":"text","p":[224.3,138],"s":"11.4 L · 2 bar","c":"ax","size":11,"a":"start"},{"t":"text","p":[330,40],"s":"one mole of ideal gas: PV constant at fixed T","c":"muted","size":11}]}
---
Isotherms of one mole of ideal gas at $0\,^\circ\mathrm{C}$ and at $100\,^\circ\mathrm{C}$. On each curve the product $PV$ is constant; at a higher temperature the curve shifts upwards.
:::

Boyle’s law explains how the lungs work: when the diaphragm is lowered, the volume of the chest cavity increases, the pressure of the air in the lungs falls below that outside and air enters. It also explains why a diver breathing compressed air at depth must breathe out while coming up: holding the breath, the air in the lungs would expand as the pressure decreases and could tear them.

## Volume and temperature: Charles’s law {#charles}

A gas heated at constant pressure expands. The first accurate measurements were made by Jacques Charles around 1787, without publishing them, and by Joseph Louis Gay-Lussac in 1802. At constant pressure the volume of a gas grows linearly with temperature, and the straight line has the same intercept for all gases: extended towards low temperatures, it reaches zero volume at $-273.15\,^\circ\mathrm{C}$.

::: figura charles
{"w":640,"h":300,"items":[{"t":"line","p":[60,250,600,250],"c":"ax","w":1.6},{"t":"arrow","p":[360,262,360,40],"c":"ax","w":1.6,"head":9},{"t":"text","p":[368,46],"s":"volume (L)","c":"ax","size":12,"a":"start"},{"t":"text","p":[600,292],"s":"temperature (°C)","c":"ax","size":13,"a":"end"},{"t":"line","p":[140,250,140,255],"c":"ax","w":1.2},{"t":"text","p":[140,270],"s":"−200","c":"muted","size":12},{"t":"line","p":[250,250,250,255],"c":"ax","w":1.2},{"t":"text","p":[250,270],"s":"−100","c":"muted","size":12},{"t":"line","p":[360,250,360,255],"c":"ax","w":1.2},{"t":"text","p":[360,270],"s":"0","c":"muted","size":12},{"t":"line","p":[470,250,470,255],"c":"ax","w":1.2},{"t":"text","p":[470,270],"s":"100","c":"muted","size":12},{"t":"line","p":[580,250,580,255],"c":"ax","w":1.2},{"t":"text","p":[580,270],"s":"200","c":"muted","size":12},{"t":"line","p":[355,204,360,204],"c":"ax","w":1.2},{"t":"text","p":[351,208],"s":"10","c":"muted","size":12,"a":"end"},{"t":"line","p":[355,158,360,158],"c":"ax","w":1.2},{"t":"text","p":[351,162],"s":"20","c":"muted","size":12,"a":"end"},{"t":"line","p":[355,112,360,112],"c":"ax","w":1.2},{"t":"text","p":[351,116],"s":"30","c":"muted","size":12,"a":"end"},{"t":"line","p":[355,66,360,66],"c":"ax","w":1.2},{"t":"text","p":[351,70],"s":"40","c":"muted","size":12,"a":"end"},{"t":"plot","o":[360,250],"sx":1.1,"sy":4.6,"pts":[[-50,18.5537233],[200,39.3398799]],"c":"force2","w":2.6},{"t":"plot","o":[360,250],"sx":1.1,"sy":4.6,"pts":[[-273.15,0],[-50,18.5537233]],"c":"force2","w":1.6,"dash":true},{"t":"text","p":[588,73],"s":"1 bar","c":"force2","size":12,"a":"start"},{"t":"plot","o":[360,250],"sx":1.1,"sy":4.6,"pts":[[-50,9.2768617],[200,19.6699399]],"c":"force3","w":2.6},{"t":"plot","o":[360,250],"sx":1.1,"sy":4.6,"pts":[[-273.15,0],[-50,9.2768617]],"c":"force3","w":1.6,"dash":true},{"t":"text","p":[588,163.5],"s":"2 bar","c":"force3","size":12,"a":"start"},{"t":"plot","o":[360,250],"sx":1.1,"sy":4.6,"pts":[[-50,4.6384308],[200,9.83497]],"c":"force","w":2.6},{"t":"plot","o":[360,250],"sx":1.1,"sy":4.6,"pts":[[-273.15,0],[-50,4.6384308]],"c":"force","w":1.6,"dash":true},{"t":"text","p":[588,208.8],"s":"4 bar","c":"force","size":12,"a":"start"},{"t":"circle","p":[59.5,250,5],"c":"force4"},{"t":"text","p":[59.5,270],"s":"−273.15","c":"force4","size":12},{"t":"text","p":[150,60],"s":"solid part: measurements","c":"muted","size":11},{"t":"text","p":[150,76],"s":"dashed: extrapolation","c":"muted","size":11}]}
---
Volume of one mole of ideal gas as a function of temperature, at three different pressures. The extended lines all meet at the same point, at $-273.15\,^\circ\mathrm{C}$; no real gas gets that far, because it condenses first.
:::

No gas really reaches zero volume: it first condenses into a liquid. The temperature towards which the lines converge has, however, a precise meaning: it is **absolute zero**, the lowest possible temperature. In 1848 William Thomson, later Lord Kelvin, proposed a temperature scale with its zero at that point. On the **Kelvin scale** the temperature is obtained from the Celsius one by adding $273.15$:

$$T/\mathrm{K}=t/{}^\circ\mathrm{C}+273.15.$$

With absolute temperature **Charles’s law** becomes a direct proportionality:

$$\frac VT=\text{constant}\qquad(n,\ P\ \text{constant}).$$

In the same way, at constant volume, the pressure of a gas is proportional to the absolute temperature. This is why a cylinder exposed to fire can explode, and why the pressure of tyres should be checked when they are cold.

## Volume and amount: Avogadro’s law {#avogadro}

In 1808 Gay-Lussac observed that the volumes of gases that react with one another, measured at the same temperature and pressure, are in ratios of small whole numbers: two volumes of hydrogen react with one volume of oxygen and give two volumes of water vapour. In 1811 Amedeo Avogadro, a teacher in Vercelli, proposed the explanation: **equal volumes of different gases, at the same temperature and pressure, contain the same number of molecules**. For the volumes to work out, Avogadro had to admit that elementary gases such as hydrogen and oxygen were made of molecules of two atoms, an idea that the chemical community accepted only in 1860, when Stanislao Cannizzaro put it forward again at the Karlsruhe congress.

**Avogadro’s law** is written

$$\frac Vn=\text{constant}\qquad(P,\ T\ \text{constant}).$$

The volume occupied by one mole of gas, the **molar volume**, is therefore the same for all ideal gases under the same conditions. It is $22.711\un{L}$ at $0\,^\circ\mathrm{C}$ and $1\un{bar}$, $24.790\un{L}$ at $25\,^\circ\mathrm{C}$ and $1\un{bar}$, and $22.414\un{L}$ at $0\,^\circ\mathrm{C}$ and $1\un{atm}$, the value for the normal conditions used in older texts.

## The equation of state of ideal gases {#stato}

The three laws come together in a single relation. The volume is proportional to $n$ and to $T$, and inversely proportional to $P$; the constant of proportionality is the same for all gases, and is called the **gas constant**, $R$. The **equation of state of ideal gases** is

::: legge Equation of state of ideal gases
$$PV=nRT$$
with $R=8.314\un{J/(mol\,K)}$, that is, $0.08314\un{L\,bar/(mol\,K)}$ or $0.08206\un{L\,atm/(mol\,K)}$.
:::

An **ideal gas** is a gas that obeys this equation exactly. No real gas does so at all pressures and temperatures, but at pressures of the order of one bar and at temperatures well above the boiling temperature the deviations are smaller than one per cent, and often than one part per thousand. For nitrogen at $25\,^\circ\mathrm{C}$ and $1\un{bar}$ the product $PV$ differs from $nRT$ by about two parts in ten thousand.

When a fixed amount of gas passes from one state to another, the equation gives the relation

$$\frac{P_1V_1}{T_1}=\frac{P_2V_2}{T_2},$$

which contains the three laws as particular cases.

::: esempio The diver’s cylinder
A $12.0\un{L}$ cylinder is filled with air at $200\un{bar}$ and $20\,^\circ\mathrm{C}$. Calculate how many moles of air it contains, their mass, with an average molar mass of air of $28.96\un{g/mol}$, and the volume that the air would occupy at a pressure of $1\un{bar}$ and at the same temperature.

With $P=200\un{bar}$, $V=12.0\un{L}$ and $T=293.15\un{K}$ we obtain $n=PV/(RT)\simeq98.5\un{mol}$, that is, about $2.85\un{kg}$ of air. At the same temperature and at $1\un{bar}$ the volume would be two hundred times larger, $2400\un{L}$. At such high pressures air is no longer entirely ideal, and the result should be corrected by a few per cent.
:::

::: esempio The tyre after the journey
The gauge at a filling station shows $2.2\un{bar}$ for a tyre at $10\,^\circ\mathrm{C}$. After a long motorway journey the air in the tyre is at $40\,^\circ\mathrm{C}$. What does the gauge show, if the volume does not change and the atmospheric pressure is $1.013\un{bar}$?

The gauge measures the **gauge pressure**, the difference between the internal pressure and the atmospheric one. The gas laws need the absolute pressure, $2.2+1.013=3.21\un{bar}$. At constant volume the absolute pressure is proportional to the absolute temperature, and becomes $3.21\times313.15/283.15\simeq3.55\un{bar}$. The gauge then shows about $2.5\un{bar}$. Using the gauge pressure directly would lead to $2.43\un{bar}$, a small error in this case, though one that becomes large when the gauge pressure is close to zero.
:::

::: errore Temperatures in degrees Celsius
In the gas laws the temperature must always be expressed in kelvins. A gas that goes from $10$ to $20\,^\circ\mathrm{C}$ at constant pressure increases in volume by $3.5\%$, the ratio between $293.15$ and $283.15$; its volume doubles only if the absolute temperature doubles, for example from $10$ to $293\,^\circ\mathrm{C}$.
:::

## Density and molar mass {#densita}

Since $n=m/M$, the equation of state can be written in terms of mass and density $\rho=m/V$:

$$\rho=\frac{PM}{RT}.$$

The density of a gas is proportional to its molar mass and to the pressure, and inversely proportional to the temperature. At $25\,^\circ\mathrm{C}$ and $1\un{bar}$ air has a density of $1.17\un{g/L}$, helium $0.16\un{g/L}$: a litre of helium displaces a litre of air that weighs about a gram more, and this difference makes balloons rise. Carbon dioxide, with $44\un{g/mol}$, is denser than air, and accumulates in closed, low places, such as the cellars where must ferments or volcanic caves.

By measuring the density of a gas at a known temperature and pressure we derive its molar mass, $M=\rho RT/P$. This was the method by which, in the nineteenth century, the molar masses of many volatile substances were determined, and by which in 1894 John William Strutt, Lord Rayleigh, discovered that nitrogen extracted from air was denser than that obtained by chemical means: the difference, half a per cent, was due to argon, a gas unknown until then.

## Gases in chemical reactions {#reazioni}

The equation of state links volume and chemical amount, and makes it possible to apply stoichiometry to reactions in which gases appear. When gaseous reactants and products are measured at the same temperature and pressure, their volumes are in the same ratios as the stoichiometric coefficients, as Gay-Lussac had observed: in the combustion of propane,

$$\mathrm{C_3H_8(g)}+5\,\mathrm{O_2(g)}\longrightarrow3\,\mathrm{CO_2(g)}+4\,\mathrm{H_2O(g)},$$

one litre of propane consumes five litres of oxygen and produces three litres of carbon dioxide, if all the volumes are measured under the same conditions.

::: esempio The electrolysis of water
Calculate the volumes of hydrogen and oxygen obtained, at $25\,^\circ\mathrm{C}$ and $1\un{bar}$, by decomposing $1.00\un{g}$ of water by electrolysis according to the reaction $2\,\mathrm{H_2O(l)}\to2\,\mathrm{H_2(g)}+\mathrm{O_2(g)}$.

One gram of water corresponds to $1.00/18.015=0.0555\un{mol}$. This forms $0.0555\un{mol}$ of hydrogen and half as much, $0.0278\un{mol}$, of oxygen. With the molar volume at $25\,^\circ\mathrm{C}$ and $1\un{bar}$, $24.79\un{L/mol}$, the volumes are $1.38\un{L}$ of hydrogen and $0.688\un{L}$ of oxygen. One gram of liquid produces almost two litres of gas: the volume grows about two thousand times.
:::

## Gas mixtures {#miscele}

In a mixture of gases that do not react with one another, each component behaves as if it were alone in the container. The pressure that a component would exert if it occupied the whole volume by itself, at the same temperature, is called its **partial pressure**. In 1801 John Dalton observed that the total pressure of a mixture is the sum of the partial pressures of the components:

$$P_\mathrm{tot}=P_\mathrm{A}+P_\mathrm{B}+P_\mathrm{C}+\cdots$$

Since each partial pressure is proportional to the number of moles of the component, $P_\mathrm{A}=n_\mathrm{A}RT/V$, the ratio between partial pressure and total pressure is equal to the **mole fraction** of the component, $x_\mathrm{A}=n_\mathrm{A}/n_\mathrm{tot}$:

$$P_\mathrm{A}=x_\mathrm{A}\,P_\mathrm{tot}.$$

Dry air contains by volume, and hence in moles, $78.08\%$ nitrogen, $20.95\%$ oxygen, $0.93\%$ argon and about $0.04\%$ carbon dioxide, whose fraction grows every year because of the burning of fossil fuels and in 2023 exceeded $420$ parts per million. At sea level the partial pressure of oxygen is therefore about $21.2\un{kPa}$.

::: figura aria
{"w":660,"h":246,"items":[{"t":"text","p":[330,24],"s":"partial pressures of dry air (kPa)","c":"ax","size":12},{"t":"text","p":[140,74],"s":"sea level","c":"ax","size":12,"a":"end"},{"t":"rect","p":[150,58,316.4,26],"c":"force2","r":1},{"t":"text","p":[308.2,102],"s":"N₂ 79.1","c":"ax","size":11},{"t":"rect","p":[466.4,58,84.9,26],"c":"force4","r":1},{"t":"text","p":[508.8,102],"s":"O₂ 21.2","c":"ax","size":11},{"t":"rect","p":[551.3,58,3.8,26],"c":"force3","r":1},{"t":"text","p":[563,76],"s":"total 101.3","c":"muted","size":11,"a":"start"},{"t":"text","p":[140,164],"s":"summit of Everest","c":"ax","size":12,"a":"end"},{"t":"rect","p":[150,148,105.3,26],"c":"force2","r":1},{"t":"text","p":[202.6,192],"s":"N₂ 26.3","c":"ax","size":11},{"t":"rect","p":[255.3,148,28.2,26],"c":"force4","r":1},{"t":"text","p":[269.4,192],"s":"O₂ 7.1","c":"ax","size":11},{"t":"rect","p":[283.5,148,1.3,26],"c":"force3","r":1},{"t":"text","p":[292.7,166],"s":"total 33.7","c":"muted","size":11,"a":"start"},{"t":"text","p":[330,232],"s":"the mole fraction of each gas stays the same; the total pressure changes","c":"muted","size":11}]}
---
Partial pressures of the components of dry air at sea level and at the summit of Everest. The mole fractions are the same; the partial pressure of oxygen at the summit, about $7.1\un{kPa}$, is one third of that to which the human body is accustomed.
:::

When a gas produced in the laboratory is collected by bubbling it into an upturned vessel full of water, the gas collected also contains water vapour. Its partial pressure is the **vapour pressure** of water at the temperature of the experiment, $3.17\un{kPa}$ at $25\,^\circ\mathrm{C}$, and must be subtracted from the total pressure to obtain that of the gas collected.

::: quotidiano The diver’s partial pressures
Going down in the sea the pressure grows by about one bar every ten metres, and the air breathed from the cylinder is delivered at the pressure of the surrounding water. At thirty metres the total pressure is about $4\un{bar}$, and the partial pressure of oxygen, four times that at the surface, is about $0.84\un{bar}$. Oxygen becomes toxic to the nervous system when its partial pressure exceeds $1.4$–$1.6\un{bar}$, and nitrogen, at partial pressures of a few bars, causes nitrogen narcosis, an intoxication similar to that of alcohol. This is why deep dives are made with mixtures other than air: mixtures richer in oxygen, called nitrox, for repeated dives at moderate depths, mixtures with helium in place of part of the nitrogen for deeper dives. The maximum depths for each mixture are calculated with Dalton’s law.
:::

## The kinetic model {#cinetico}

The gas laws find their explanation in a microscopic model, the **kinetic theory of gases**, developed in the nineteenth century by Rudolf Clausius, James Clerk Maxwell and Ludwig Boltzmann. It makes four hypotheses.

- A gas is made of an enormous number of molecules in continuous, disordered motion.
- The volume of the molecules is negligible with respect to the volume of the container.
- Between one collision and the next the molecules move in straight lines, neither attracting nor repelling one another.
- The collisions between molecules and with the walls are elastic.

Pressure is the average effect of the collisions of the molecules with the walls. Calculating the momentum transferred to the wall per unit time and per unit surface we obtain

$$PV=\tfrac13\,N m\,\overline{v^2},$$

where $N$ is the number of molecules, $m$ the mass of each and $\overline{v^2}$ the average of the squares of the speeds. Comparing with $PV=nRT$ we find that the average translational kinetic energy of one mole of molecules is

$$E_\mathrm{c}=\tfrac32RT.$$

The absolute temperature is therefore a measure of the average kinetic energy of the molecules, and this energy is the same for all gases at the same temperature: at $25\,^\circ\mathrm{C}$ it is $3.72\un{kJ/mol}$, for hydrogen as for carbon dioxide. For equal energy, lighter molecules are faster. The **root-mean-square speed**, the square root of $\overline{v^2}$, is

$$v_\mathrm{qm}=\sqrt{\frac{3RT}{M}},$$

with $M$ in kilograms per mole.

::: figura velocita
{"w":660,"h":250,"items":[{"t":"text","p":[330,22],"s":"root-mean-square speed at 25 °C (m/s)","c":"ax","size":12},{"t":"text","p":[120,54],"s":"H₂","c":"ax","size":13,"a":"end"},{"t":"text","p":[128,54],"s":"2.0 g/mol","c":"muted","size":10,"a":"start"},{"t":"rect","p":[200,40,403.3,22],"c":"force2","r":1},{"t":"text","p":[609.3,56],"s":"1921","c":"ax","size":11,"a":"start"},{"t":"text","p":[120,88],"s":"He","c":"ax","size":13,"a":"end"},{"t":"text","p":[128,88],"s":"4.0 g/mol","c":"muted","size":10,"a":"start"},{"t":"rect","p":[200,74,286.2,22],"c":"force2","r":1},{"t":"text","p":[492.2,90],"s":"1363","c":"ax","size":11,"a":"start"},{"t":"text","p":[120,122],"s":"H₂O","c":"ax","size":13,"a":"end"},{"t":"text","p":[128,122],"s":"18.0 g/mol","c":"muted","size":10,"a":"start"},{"t":"rect","p":[200,108,134.9,22],"c":"force2","r":1},{"t":"text","p":[340.9,124],"s":"643","c":"ax","size":11,"a":"start"},{"t":"text","p":[120,156],"s":"N₂","c":"ax","size":13,"a":"end"},{"t":"text","p":[128,156],"s":"28.0 g/mol","c":"muted","size":10,"a":"start"},{"t":"rect","p":[200,142,108.2,22],"c":"force2","r":1},{"t":"text","p":[314.2,158],"s":"515","c":"ax","size":11,"a":"start"},{"t":"text","p":[120,190],"s":"O₂","c":"ax","size":13,"a":"end"},{"t":"text","p":[128,190],"s":"32.0 g/mol","c":"muted","size":10,"a":"start"},{"t":"rect","p":[200,176,101.2,22],"c":"force2","r":1},{"t":"text","p":[307.2,192],"s":"482","c":"ax","size":11,"a":"start"},{"t":"text","p":[120,224],"s":"CO₂","c":"ax","size":13,"a":"end"},{"t":"text","p":[128,224],"s":"44.0 g/mol","c":"muted","size":10,"a":"start"},{"t":"rect","p":[200,210,86.3,22],"c":"force2","r":1},{"t":"text","p":[292.3,226],"s":"411","c":"ax","size":11,"a":"start"}]}
---
Root-mean-square speeds of some molecules at $25\,^\circ\mathrm{C}$. They all have the same average kinetic energy; the speed is inversely proportional to the square root of the molar mass.
:::

The nitrogen molecules of the air we breathe move on average at about $500\un{m/s}$, faster than sound, which in air at $25\,^\circ\mathrm{C}$ travels at $346\un{m/s}$. The speeds of the single molecules are distributed around this value, and the shape of the distribution, derived by Maxwell in 1860, is described in the chapter [Ideal gases](unit:physics-18) of the physics volume.

::: approfondimento How much space there is in a gas
At $25\,^\circ\mathrm{C}$ and $1\un{bar}$ each molecule has on average a volume $kT/P\simeq4.1\times10^{-26}\un{m^3}$ at its disposal, a cube of side $3.4\un{nm}$, about ten times the diameter of a nitrogen molecule, $0.37\un{nm}$. The molecules occupy less than one part per thousand of the volume of the gas, and this justifies the second hypothesis of the model.

Between one collision and the next a molecule covers on average a distance called the **mean free path**,
$$\lambda=\frac{kT}{\sqrt2\,\pi d^2P},$$
where $d$ is the molecular diameter. For nitrogen at $25\,^\circ\mathrm{C}$ and $1\un{bar}$ we obtain about $68\un{nm}$, two hundred times the diameter of the molecule. With a mean speed of $475\un{m/s}$, each molecule undergoes about seven billion collisions per second. The mean free path is inversely proportional to the pressure: in a laboratory vacuum at one millionth of a bar it becomes a few centimetres, comparable to the size of the container.
:::

## Effusion and diffusion {#effusione}

**Effusion** is the passage of a gas through a tiny hole in a thin wall, towards a region at lower pressure. The number of molecules that pass per unit time is proportional to their mean speed, and hence inversely proportional to the square root of the molar mass. Thomas Graham discovered it experimentally in 1846; **Graham’s law** is written, for two gases under the same conditions,

$$\frac{\text{rate of effusion of A}}{\text{rate of effusion of B}}=\sqrt{\frac{M_\mathrm{B}}{M_\mathrm{A}}}.$$

Helium effuses $\sqrt{28.0/4.00}\simeq2.65$ times faster than nitrogen, and this is why a rubber balloon inflated with helium goes down in a day, while one inflated by mouth stays up for days. **Diffusion**, the spontaneous mixing of one gas with another, follows a similar law, although it is slower, because each molecule proceeds in zigzags between billions of collisions: the scent from an open bottle takes minutes, instead of milliseconds, to cross a room, and in practice it is carried mainly by air currents.

Graham’s law has had a historic application in the separation of the isotopes of uranium. Natural uranium contains $0.72\%$ of uranium-$235$, the fissile isotope, and the rest is almost all uranium-$238$. Transformed into the hexafluoride $\mathrm{UF_6}$, a volatile compound, uranium was enriched by effusion through porous membranes in the plants built in the United States from 1945. At each passage the fraction of the lighter isotope increases by a tiny factor, and hundreds of stages in series are needed.

::: storia Gay-Lussac in a balloon
On 16 September 1804 Joseph Louis Gay-Lussac set off alone, in a hydrogen balloon, from the garden of the Conservatoire des arts et métiers in Paris. He was carrying barometers, thermometers, hygrometers, a compass and some empty flasks. He rose to about $7000\un{m}$, where the pressure fell to less than half of that on the ground and the temperature below zero; he measured temperature and pressure at different altitudes and filled the flasks with air. Back on the ground, he analysed the samples and found that the air at altitude contained the same proportion of oxygen as the air on the ground. The altitude record stood for more than fifty years. Four years later Gay-Lussac himself stated the law of the combining volumes of gases.
:::

## Real gases {#reali}

The equation of state of ideal gases holds when the molecules are far apart, that is, at low pressures and high temperatures. To measure how much a real gas deviates from it we use the **compressibility factor**

$$Z=\frac{PV}{nRT},$$

which is exactly $1$ for an ideal gas. Values smaller than $1$ indicate that the gas occupies less volume than an ideal gas, because the attractions between the molecules keep them closer together; values greater than $1$ indicate that the volume of the molecules themselves prevails, which at high pressures is no longer negligible.

::: figura z
{"w":660,"h":306,"items":[{"t":"axes","o":[80,250],"x":[520,""],"y":[200,""],"sx":1.2,"sy":260,"xt":[[100,"100"],[200,"200"],[300,"300"],[400,"400"]],"yt":[[0.15,"0.8"],[0.35,"1.0"],[0.55,"1.2"],[0.75,"1.4"]]},{"t":"text","p":[40,30],"s":"Z = PV/(nRT)","c":"ax","size":12,"a":"start"},{"t":"text","p":[600,292],"s":"pressure (bar)","c":"ax","size":13,"a":"end"},{"t":"plot","o":[80,250],"sx":1.2,"sy":260,"pts":[[0,0.35],[420,0.35]],"c":"muted","w":1.4,"dash":true},{"t":"text","p":[582,151],"s":"ideal gas","c":"muted","size":11,"a":"end"},{"t":"plot","o":[80,250],"sx":1.2,"sy":260,"pts":[[1,0.3506695],[5,0.3533615],[10,0.3567572],[15,0.3601866],[20,0.3636496],[25,0.3671456],[30,0.3706743],[35,0.3742353],[40,0.3778282],[45,0.3814527],[50,0.3851083],[55,0.3887946],[60,0.3925113],[65,0.3962579],[70,0.400034],[75,0.4038393],[80,0.4076733],[85,0.4115357],[90,0.4154259],[95,0.4193436],[100,0.4232885],[105,0.42726],[110,0.4312579],[115,0.4352816],[120,0.4393308],[125,0.4434051],[130,0.4475041],[135,0.4516274],[140,0.4557746],[145,0.4599453],[150,0.4641392],[155,0.4683558],[160,0.4725947],[165,0.4768557],[170,0.4811383],[175,0.4854421],[180,0.4897668],[185,0.4941121],[190,0.4984775],[195,0.5028627],[200,0.5072674],[205,0.5116912],[210,0.5161337],[215,0.5205947],[220,0.5250739],[225,0.5295708],[230,0.5340851],[235,0.5386166],[240,0.5431649],[245,0.5477298],[250,0.5523108],[255,0.5569078],[260,0.5615203],[265,0.5661482],[270,0.5707912],[275,0.5754489],[280,0.580121],[285,0.5848074],[290,0.5895077],[295,0.5942218],[300,0.5989492],[305,0.6036898],[310,0.6084432],[315,0.6132094],[320,0.617988],[325,0.6227788],[330,0.6275815],[335,0.6323959],[340,0.6372219],[345,0.6420591],[350,0.6469074],[355,0.6517666],[360,0.6566364],[365,0.6615166],[370,0.6664071],[375,0.6713076],[380,0.6762179],[385,0.6811379],[390,0.6860674],[395,0.6910062],[400,0.695954],[405,0.7009108],[410,0.7058764],[415,0.7108505],[420,0.7158331]],"c":"force3","w":2.4},{"t":"text","p":[590,67.9],"s":"H₂","c":"force3","size":12,"a":"start"},{"t":"plot","o":[80,250],"sx":1.2,"sy":260,"pts":[[1,0.3493515],[5,0.3467984],[10,0.3437019],[15,0.340717],[20,0.3378497],[25,0.3351068],[30,0.3324949],[35,0.3300206],[40,0.3276908],[45,0.3255123],[50,0.3234921],[55,0.3216368],[60,0.3199532],[65,0.3184478],[70,0.317127],[75,0.315997],[80,0.3150636],[85,0.3143322],[90,0.3138078],[95,0.3134952],[100,0.3133984],[105,0.313521],[110,0.313866],[115,0.3144358],[120,0.3152321],[125,0.3162561],[130,0.3175082],[135,0.3189884],[140,0.3206957],[145,0.3226288],[150,0.3247857],[155,0.3271638],[160,0.3297602],[165,0.3325711],[170,0.3355927],[175,0.3388205],[180,0.34225],[185,0.3458759],[190,0.3496933],[195,0.3536965],[200,0.35788],[205,0.3622381],[210,0.366765],[215,0.371455],[220,0.3763022],[225,0.3813009],[230,0.3864452],[235,0.3917297],[240,0.3971487],[245,0.4026967],[250,0.4083686],[255,0.414159],[260,0.4200631],[265,0.4260758],[270,0.4321925],[275,0.4384087],[280,0.4447199],[285,0.4511219],[290,0.4576107],[295,0.4641824],[300,0.4708331],[305,0.4775594],[310,0.4843577],[315,0.4912249],[320,0.4981577],[325,0.5051532],[330,0.5122085],[335,0.5193208],[340,0.5264875],[345,0.5337062],[350,0.5409744],[355,0.54829],[360,0.5556506],[365,0.5630543],[370,0.5704991],[375,0.5779832],[380,0.5855046],[385,0.5930618],[390,0.6006532],[395,0.6082771],[400,0.615932],[405,0.6236167],[410,0.6313297],[415,0.6390698],[420,0.6468357]],"c":"force2","w":2.4},{"t":"text","p":[590,85.8],"s":"N₂","c":"force2","size":12,"a":"start"},{"t":"plot","o":[80,250],"sx":1.2,"sy":260,"pts":[[1,0.3480218],[5,0.3400913],[10,0.330142],[15,0.3201594],[20,0.3101521],[25,0.3001308],[30,0.2901078],[35,0.2800979],[40,0.2701184],[45,0.2601896],[50,0.2503351],[55,0.2405821],[60,0.2309622],[65,0.2215111],[70,0.2122694],[75,0.2032821],[80,0.1945991],[85,0.1862743],[90,0.1783651],[95,0.1709312],[100,0.1640328],[105,0.157729],[110,0.1520751],[115,0.1471207],[120,0.1429071],[125,0.1394653],[130,0.1368152],[135,0.1349647],[140,0.1339097],[145,0.1336357],[150,0.1341184],[155,0.1353264],[160,0.1372222],[165,0.139765],[170,0.1429117],[175,0.1466186],[180,0.1508426],[185,0.1555418],[190,0.1606765],[195,0.1662092],[200,0.1721049],[205,0.1783315],[210,0.1848593],[215,0.1916611],[220,0.1987123],[225,0.2059902],[230,0.2134747],[235,0.2211471],[240,0.2289907],[245,0.2369904],[250,0.2451325],[255,0.2534046],[260,0.2617954],[265,0.2702946],[270,0.2788932],[275,0.2875826],[280,0.2963553],[285,0.3052043],[290,0.3141233],[295,0.3231066],[300,0.3321488],[305,0.3412453],[310,0.3503916],[315,0.3595836],[320,0.3688178],[325,0.3780907],[330,0.3873993],[335,0.3967407],[340,0.4061123],[345,0.4155116],[350,0.4249365],[355,0.4343849],[360,0.4438549],[365,0.4533448],[370,0.4628528],[375,0.4723777],[380,0.4819178],[385,0.491472],[390,0.501039],[395,0.5106178],[400,0.5202074],[405,0.5298066],[410,0.5394148],[415,0.5490309],[420,0.5586543]],"c":"force","w":2.4},{"t":"text","p":[590,108.7],"s":"CH₄","c":"force","size":12,"a":"start"}]}
---
Compressibility factor of hydrogen, nitrogen and methane at $300\un{K}$, calculated with the van der Waals equation, which reproduces the qualitative trend of the measurements. For methane, with more intense dispersion forces, the attractions prevail at moderate pressures; for hydrogen the molecular volume already prevails at low pressures.
:::

In 1873 Johannes van der Waals proposed correcting the ideal gas equation with two parameters characteristic of each gas. The volume available to the molecules is $V-nb$, smaller than $V$, where $b$ is the volume excluded by one mole of molecules. The measured pressure is lower than it would be without attractions, because each molecule about to strike the wall is held back by its neighbours; the correction is proportional to the square of the concentration, $an^2/V^2$. The **van der Waals equation** is

$$\left(P+\frac{an^2}{V^2}\right)\left(V-nb\right)=nRT.$$

The parameter $a$ measures the intensity of the attractions between the molecules, and grows with the boiling temperature, which depends on the same forces; the parameter $b$ is linked to the size of the molecules.

::: figura vdw-a
{"w":640,"h":306,"items":[{"t":"axes","o":[80,250],"x":[520,""],"y":[210,""],"sx":1.25,"sy":34,"xt":[[100,"100"],[200,"200"],[300,"300"],[400,"400"]],"yt":[[1,"1"],[2,"2"],[3,"3"],[4,"4"],[5,"5"]]},{"t":"text","p":[40,26],"s":"a (bar L²/mol²)","c":"ax","size":12,"a":"start"},{"t":"text","p":[600,292],"s":"boiling temperature (K)","c":"ax","size":13,"a":"end"},{"t":"circle","p":[85.2,248.8,5],"c":"force"},{"t":"text","p":[93.2,242.8],"s":"He","c":"ax","size":12,"a":"start"},{"t":"circle","p":[176.8,203.4,5],"c":"force"},{"t":"text","p":[168.8,195.4],"s":"N₂","c":"ax","size":12,"a":"end"},{"t":"circle","p":[189.1,203.9,5],"c":"force"},{"t":"text","p":[197.1,215.9],"s":"Ar","c":"ax","size":12,"a":"start"},{"t":"circle","p":[219.6,171.7,5],"c":"force"},{"t":"text","p":[227.6,165.7],"s":"CH₄","c":"ax","size":12,"a":"start"},{"t":"circle","p":[286.4,107.5,5],"c":"force"},{"t":"text","p":[278.4,101.5],"s":"Xe","c":"ax","size":12,"a":"end"},{"t":"circle","p":[379.8,106.4,5],"c":"force"},{"t":"text","p":[387.8,118.4],"s":"NH₃","c":"ax","size":12,"a":"start"},{"t":"circle","p":[546.4,61.8,5],"c":"force"},{"t":"text","p":[538.4,53.8],"s":"H₂O","c":"ax","size":12,"a":"end"}]}
---
The parameter $a$ of the van der Waals equation as a function of the boiling temperature. Substances with more intense intermolecular forces have larger values of $a$ and boil at higher temperatures.
:::

The attractive forces are also the reason why gases can be liquefied. When a gas is compressed at constant temperature, the molecules come closer together, and if the thermal energy is not enough to overcome the attractions the gas condenses. Above a temperature characteristic of each substance, the **critical temperature**, the thermal energy is too great and no compression produces a liquid distinct from the gas. For carbon dioxide the critical temperature is $31.0\,^\circ\mathrm{C}$, which is why at room temperature it can be kept liquid in a cylinder under pressure; for nitrogen it is $-147\,^\circ\mathrm{C}$, and nitrogen liquefies only after being cooled below this temperature. Behaviour near the critical point is described in the chapter [States of matter and transitions](unit:chemistry-11).

## Common mistakes {#errori}

::: errore The molar volume is always 22.4 litres
The molar volume depends on temperature and pressure: $22.4\un{L}$ is the value at $0\,^\circ\mathrm{C}$ and $1\un{atm}$. At $25\,^\circ\mathrm{C}$ and $1\un{bar}$, conditions closer to those of a laboratory, it is $24.8\un{L}$, $10\%$ more.
:::

::: errore Heavy molecules are slow because they have less energy
At the same temperature all the molecules of a gas have the same average kinetic energy. Heavy molecules are slower because, for equal energy, a larger mass corresponds to a lower speed.
:::

::: errore Partial pressure and percentage by mass
The partial pressure is proportional to the mole fraction of the component, and the mass fraction is another quantity. In air oxygen makes up $20.95\%$ of the molecules and $23.1\%$ of the mass, because its molecules are heavier than those of nitrogen.
:::

::: errore Real gases always occupy less space than ideal gases
The compressibility factor of a real gas is smaller than $1$ when the attractions prevail, at moderate pressures, and greater than $1$ when the volume of the molecules prevails, at high pressures. For hydrogen and helium at room temperature the second effect already prevails at a few bars.
:::

::: errore Absolute zero can be reached by cooling enough
Absolute zero is a limit. The most advanced cooling techniques have reached temperatures below a billionth of a kelvin, without ever touching it; the third law of thermodynamics establishes that it cannot be reached with a finite number of operations.
:::

## Summary {#sintesi}

::: sintesi What to take with you
- Pressure is force per unit surface: $1\un{atm}=101.325\un{kPa}=760\un{mmHg}$, $1\un{bar}=100\un{kPa}$.
- At constant temperature $PV$ is constant (Boyle); at constant pressure $V/T$ is constant, with $T$ in kelvins (Charles); at constant $P$ and $T$ $V/n$ is constant (Avogadro).
- The three laws come together in the equation of state $PV=nRT$, with $R=8.314\un{J/(mol\,K)}$, equal to $0.08314\un{L\,bar/(mol\,K)}$.
- The molar volume is $22.7\un{L}$ at $0\,^\circ\mathrm{C}$ and $1\un{bar}$, $24.8\un{L}$ at $25\,^\circ\mathrm{C}$ and $1\un{bar}$.
- The density of a gas is $\rho=PM/(RT)$, and makes it possible to derive its molar mass.
- In a mixture the total pressure is the sum of the partial pressures, and $P_\mathrm{A}=x_\mathrm{A}P_\mathrm{tot}$.
- In the kinetic model pressure arises from the collisions of the molecules and the average kinetic energy is $\tfrac32RT$ per mole; the root-mean-square speed is $\sqrt{3RT/M}$.
- The rates of effusion are in the inverse ratio of the square roots of the molar masses (Graham).
- Real gases deviate from ideal behaviour because of the attractions between molecules and because of their volume; the van der Waals equation takes account of this with the parameters $a$ and $b$.
:::

## Glossary {#glossario}

- **Pressure**: perpendicular force per unit surface.
- **Barometer**: instrument for measuring atmospheric pressure.
- **Standard atmosphere**: pressure of $101{,}325\un{Pa}$, equal to that of a column of mercury $760\un{mm}$ high.
- **Boyle’s law**: at constant temperature the volume of a fixed amount of gas is inversely proportional to the pressure.
- **Charles’s law**: at constant pressure the volume of a fixed amount of gas is proportional to the absolute temperature.
- **Avogadro’s law**: equal volumes of gas at the same temperature and pressure contain the same number of molecules.
- **Absolute zero**: the lowest possible temperature, $0\un{K}=-273.15\,^\circ\mathrm{C}$.
- **Molar volume**: volume occupied by one mole of gas at a specified temperature and pressure.
- **Ideal gas**: gas that obeys the equation $PV=nRT$ exactly.
- **Partial pressure**: pressure that a component of a mixture would exert by itself in the same volume and at the same temperature.
- **Mole fraction**: ratio between the moles of a component and the total moles of the mixture.
- **Root-mean-square speed**: square root of the average of the squares of the speeds of the molecules.
- **Effusion**: passage of a gas through a tiny hole towards a region at lower pressure.
- **Mean free path**: average distance covered by a molecule between two successive collisions.
- **Compressibility factor**: ratio $PV/(nRT)$, equal to $1$ for an ideal gas.
- **Critical temperature**: temperature above which a gas cannot be liquefied by compression alone.

## Exercises {#esercizi}

Useful data: $R=8.314\un{J/(mol\,K)}$, equal to $0.08314\un{L\,bar/(mol\,K)}$; $1\un{atm}=101.325\un{kPa}=760\un{mmHg}$; $k=1.381\times10^{-23}\un{J/K}$; molar volume at $25\,^\circ\mathrm{C}$ and $1\un{bar}$: $24.79\un{L/mol}$; vapour pressure of water at $25\,^\circ\mathrm{C}$: $3.17\un{kPa}$.

::: esercizio Units of pressure [base]
A barometer reads $745\un{mmHg}$. Express the pressure in kilopascals, in atmospheres and in bars.
>>> soluzione
$745\times101.325/760\simeq99.3\un{kPa}$, that is, $745/760\simeq0.980\un{atm}$ and $0.993\un{bar}$.
:::

::: esercizio Compressing a syringe [base]
In a capped syringe there are $20.0\un{mL}$ of air at $1.00\un{bar}$. On pushing the plunger the volume falls to $8.0\un{mL}$ with no change in temperature. What is the new pressure?
>>> soluzione
By Boyle’s law $P_2=P_1V_1/V_2$, that is, $1.00\times20.0/8.0=2.5\un{bar}$.
:::

::: esercizio A balloon in the freezer [base]
A balloon contains $3.0\un{L}$ of air at $20\,^\circ\mathrm{C}$. What volume does it have in the freezer, at $-15\,^\circ\mathrm{C}$, at the same pressure?
>>> soluzione
With absolute temperatures, $V_2=3.0\times258.15/293.15\simeq2.6\un{L}$. Writing the ratios with the temperatures in degrees Celsius would give a negative volume, which makes no sense.
:::

::: esercizio How many moles in a container [base]
A $5.0\un{L}$ container holds carbon dioxide at $25\,^\circ\mathrm{C}$ and $1.00\un{bar}$. Calculate the chemical amount and the mass of the gas.
>>> soluzione
$n=PV/(RT)\simeq0.202\un{mol}$, that is, $0.202\times44.01\simeq8.9\un{g}$.
:::

::: esercizio Oxygen in the mountains [base]
In an Alpine refuge the atmospheric pressure is $70.0\un{kPa}$. Calculate the partial pressure of oxygen, knowing that its mole fraction in dry air is $0.2095$, and compare it with that at sea level.
>>> soluzione
$P_{\mathrm{O_2}}=0.2095\times70.0\simeq14.7\un{kPa}$, against $21.2\un{kPa}$ at sea level: $31\%$ less, even though the composition of the air is the same.
:::

::: esercizio Recognising a gas from its density [medio]
A colourless gas has a density of $1.80\un{g/L}$ at $25\,^\circ\mathrm{C}$ and $1.00\un{bar}$. Calculate its molar mass and propose which gas it might be. Which additional measurement would make it possible to decide?
>>> soluzione
$M=\rho RT/P\simeq44.6\un{g/mol}$. Carbon dioxide, $44.01$, nitrous oxide, $44.01$, and propane, $44.10\un{g/mol}$, have similar molar masses. Chemical tests are enough: propane burns, carbon dioxide turns limewater cloudy, nitrous oxide revives the combustion of a splint of wood.
:::

::: esercizio Oxygen collected over water [medio]
A volume of $250\un{mL}$ of oxygen is collected over water at $25\,^\circ\mathrm{C}$; the total pressure in the container is $100.8\un{kPa}$. Calculate the mass of oxygen collected.
>>> soluzione
The partial pressure of oxygen is $100.8-3.17=97.6\un{kPa}$. With $V=2.50\times10^{-4}\un{m^3}$, $n=PV/(RT)\simeq9.85\times10^{-3}\un{mol}$, that is, about $0.315\un{g}$.
:::

::: esercizio Combining volumes [medio]
Calculate the volume of oxygen needed to burn $2.5\un{L}$ of propane completely and the volumes of carbon dioxide and water vapour produced, all measured at $150\,^\circ\mathrm{C}$ and at the same pressure. How does the result for water change if the products cool to $25\,^\circ\mathrm{C}$?
>>> soluzione
The volumes are in the ratio of the coefficients: $12.5\un{L}$ of oxygen, $7.5\un{L}$ of carbon dioxide and $10\un{L}$ of vapour. At $25\,^\circ\mathrm{C}$ almost all the water condenses, and the gaseous volumes must moreover be recalculated for the new temperature.
:::

::: esercizio The hot-air balloon [medio]
Calculate the density of air, $M=28.96\un{g/mol}$, at $101.3\un{kPa}$ and at temperatures of $20$ and $100\,^\circ\mathrm{C}$. What mass can a balloon of $2800\un{m^3}$ filled with air at $100\,^\circ\mathrm{C}$ lift in surroundings at $20\,^\circ\mathrm{C}$?
>>> soluzione
$\rho=PM/(RT)$ is $1.204\un{kg/m^3}$ at $20\,^\circ\mathrm{C}$ and $0.946\un{kg/m^3}$ at $100\,^\circ\mathrm{C}$. Each cubic metre of hot air weighs $0.258\un{kg}$ less than the air it displaces, and the balloon can lift about $720\un{kg}$, including its structure and its envelope.
:::

::: esercizio Helium and nitrogen [medio]
Calculate the root-mean-square speed of helium and of nitrogen at $25\,^\circ\mathrm{C}$ and the ratio between their rates of effusion.
>>> soluzione
$v_\mathrm{qm}=\sqrt{3RT/M}$: for helium, $M=4.003\times10^{-3}\un{kg/mol}$, about $1363\un{m/s}$; for nitrogen, $M=28.01\times10^{-3}\un{kg/mol}$, about $515\un{m/s}$. The ratio of the rates of effusion is $\sqrt{28.01/4.003}\simeq2.65$.
:::

::: esercizio Van der Waals for carbon dioxide [avanzato]
Calculate the pressure of $1.000\un{mol}$ of carbon dioxide in a $1.000\un{L}$ container at $300\un{K}$ with the ideal gas equation and with the van der Waals one, with $a=3.640\un{L^2\,bar/mol^2}$ and $b=0.04267\un{L/mol}$. Which of the two corrections weighs more?
>>> soluzione
Ideal gas: $P=0.08314\times300/1.000\simeq24.94\un{bar}$. Van der Waals: the first term, $nRT/(V-nb)$, is $24.94/0.9573\simeq26.06\un{bar}$, more than the ideal value because the available volume is smaller; subtracting $an^2/V^2=3.64\un{bar}$ we obtain $22.42\un{bar}$. The correction for the attractions, $3.6\un{bar}$, exceeds that for the volume, $1.1\un{bar}$: at this density carbon dioxide is more compressible than an ideal gas, and $Z\simeq0.90$.
:::

::: esercizio Collisions between molecules [avanzato]
Calculate the mean free path of nitrogen molecules, $d=0.37\un{nm}$, at $25\,^\circ\mathrm{C}$ and $1\un{bar}$, and the number of collisions per second of each molecule, with a mean speed of $475\un{m/s}$. Repeat the calculation for a pressure of $10^{-6}\un{bar}$.
>>> soluzione
$\lambda=kT/(\sqrt2\pi d^2P)$: with $kT=4.12\times10^{-21}\un{J}$ and $\sqrt2\pi d^2P=6.08\times10^{-14}\un{N}$ we obtain $\lambda\simeq6.8\times10^{-8}\un{m}$, that is, $68\un{nm}$, and about $475/6.8\times10^{-8}\simeq7\times10^{9}$ collisions per second. At $10^{-6}\un{bar}$ the mean free path is a million times greater, about $7\un{cm}$, and the collisions become about seven thousand per second.
:::

::: esercizio Enriching uranium [avanzato]
The ratio between the rates of effusion of $\mathrm{^{235}UF_6}$, $M=349.03\un{g/mol}$, and $\mathrm{^{238}UF_6}$, $M=352.04\un{g/mol}$, is the ideal separation factor of one stage. Calculate it. The ratio between the amounts of the two isotopes is multiplied by this factor at each stage: how many ideal stages are needed to go from $0.72\%$ to $4.0\%$ of uranium-$235$?
>>> soluzione
The factor is $\sqrt{352.04/349.03}\simeq1.0043$. The ratio between the isotopes goes from $0.0072/0.9928\simeq0.00725$ to $0.040/0.960\simeq0.0417$, that is, it grows $5.75$ times. The number of stages is $\ln5.75/\ln1.0043\simeq410$. Real stages, less efficient than ideal ones, are many more.
:::

::: esercizio Maximum depth [avanzato]
In the sea the total pressure at depth $d$, in metres, is about $P=1.013+0.1006\,d$ in bars. Calculate the depth at which the partial pressure of oxygen reaches $1.4\un{bar}$ when breathing air, with $x_{\mathrm{O_2}}=0.2095$, and when breathing a nitrox mixture with $32\%$ oxygen.
>>> soluzione
With air the total pressure must be $1.4/0.2095\simeq6.68\un{bar}$, reached at $(6.68-1.013)/0.1006\simeq56\un{m}$. With $32\%$ nitrox $1.4/0.32\simeq4.38\un{bar}$ is enough, reached at about $33\un{m}$. The mixture richer in oxygen reduces the nitrogen breathed, but limits the depth.
:::

::: esercizio The empty space of a gas [avanzato]
Calculate the average volume available to one molecule of an ideal gas at $25\,^\circ\mathrm{C}$ and $1\un{bar}$, and the side of the corresponding cube. Compare that volume with the volume of a nitrogen molecule considered as a sphere of diameter $0.37\un{nm}$. Repeat the comparison for liquid nitrogen, density $0.807\un{g/cm^3}$.
>>> soluzione
$kT/P\simeq4.12\times10^{-26}\un{m^3}$, a cube of side about $3.45\un{nm}$. The sphere, of radius $0.185\un{nm}$, has volume $\tfrac43\pi r^3\simeq2.65\times10^{-29}\un{m^3}$, $0.064\%$ of the volume available. In the liquid each molecule has a volume $M/(\rho N_A)\simeq5.8\times10^{-23}\un{cm^3}$, that is, $5.8\times10^{-29}\un{m^3}$, at its disposal, and the sphere occupies almost half of it.
:::

## Sources {#fonti}

The text, figures, examples and exercises of this chapter are original. For the choice and order of the topics the main reference is the textbook by R. H. Petrucci, F. G. Herring, J. D. Madura and C. Bissonnette, *General Chemistry: Principles and Modern Applications*, 11th edition, Pearson Canada, Toronto, 2017, sections 6-1–6-9. The numerical data come from the following sources.

1. Fundamental constants and gas constant: CODATA 2022. Density of mercury and molar volumes: current tables of physics and chemistry; definition of the standard atmosphere and of the IUPAC standard pressure.
2. Composition of dry air: reference values of the US Standard Atmosphere; fraction of carbon dioxide: NOAA Global Monitoring Laboratory, annual means at Mauna Loa. Pressure at the summit of Everest: J. B. West and others, J. Appl. Physiol. 55 (1983) 678.
3. Van der Waals parameters, critical temperatures and boiling temperatures: CRC Handbook of Chemistry and Physics. Isotopic masses of uranium and fluorine: AME 2020.
4. Limits on the partial pressure of oxygen for diving: manuals of the main diver training organisations and US Navy Diving Manual.
5. For the history: E. Torricelli, letter to M. Ricci (1644); R. Boyle (1662); J. L. Gay-Lussac (1802, 1804, 1808); A. Avogadro, J. Phys. 73 (1811) 58; J. Dalton (1801); T. Graham (1846); J. D. van der Waals (1873); Lord Rayleigh and W. Ramsay (1895).

---
unit: chemistry-18
titolo: Temperature and activation
sottotitolo: Activation energy, distribution of energies, Arrhenius equation, mechanisms and catalysts
volume: Chemistry volume
fonte: Original text; main reference Petrucci et al., General Chemistry, 11th ed., §20-8–20-11
---

## Before you start {#apertura}

Milk left on the table on a summer’s day turns sour in less than a day; in the refrigerator it keeps for a week. A firefly flashes faster on warm nights than on cool ones, and a lizard in the sun is much more agile than the same lizard at dawn. A match stays inert for years in its box and burns in an instant when it is struck. In all these cases a small difference in temperature, or a brief local heating, greatly changes the rate of chemical reactions.

The chapter [Reaction rate](unit:chemistry-17) showed how the rate depends on the concentrations, through the rate law $v=k[\mathrm A]^m[\mathrm B]^n$. Temperature acts on another factor, the rate constant $k$, which grows very rapidly on heating. This chapter explains the origin of this growth: to be transformed, the reactants must overcome an energy barrier, and only a small fraction of the molecules has enough energy. The fraction depends exponentially on temperature, and its quantitative expression is the Arrhenius equation. The same ideas explain how catalysts act, the substances that speed up a reaction without being consumed: from the catalytic converter of a car to the enzymes of cells.

::: obiettivi
- describe the energy profile of a reaction and link activation energy, activated complex and enthalpy of reaction;
- explain with the distribution of molecular energies why the rate grows rapidly with temperature;
- use the Arrhenius equation, in its exponential form and in its logarithmic one, and derive the activation energy from measurements at two or more temperatures;
- assess when the rule of thumb of doubling every ten degrees holds;
- distinguish intermediates and transition states in a mechanism with several steps;
- explain how homogeneous, heterogeneous and enzymatic catalysts act, and what a catalyst leaves unchanged.
:::

The chapter uses collision theory and the rate law of the chapter [Reaction rate](unit:chemistry-17), the enthalpy of reaction of the chapter [Thermochemistry and calorimetry](unit:chemistry-16) and the distribution of molecular speeds introduced in the physics chapter [Ideal gases](unit:physics-18). We need the natural logarithm and the exponential function; the gas constant is $R=8.314\un{J/(mol\,K)}$, and in the formulas the temperature is always the absolute one, in kelvins.

## The energy barrier {#barriera}

A chemical reaction breaks some bonds and forms new ones. Even when the overall balance releases energy, the passage from the reactants to the products requires an initial expense: the old bonds must weaken before the new ones have formed, the atoms must approach by overcoming the repulsion of the electron clouds, the molecules must deform. There is therefore an intermediate configuration of maximum energy, which the system must go through.

The trend is represented by an **energy profile** (or reaction diagram): the horizontal axis carries a coordinate that describes the progress of the transformation, such as the distance between two atoms that separate, and the vertical axis the energy of the system. The profile starts from the level of the reactants, rises to a maximum and descends to the level of the products. The difference between the maximum and the level of the reactants is the **activation energy** $E_\mathrm a$, expressed in $\mathrm{kJ/mol}$; the difference between the level of the products and that of the reactants is the enthalpy of reaction $\Delta H$.

::: figura profilo
{"w":640,"h":306,"items":[{"t":"arrow","p":[70,280,70,20],"c":"muted","w":1.4,"head":8},{"t":"text","p":[78,28],"s":"energy","c":"muted","size":12,"a":"start"},{"t":"arrow","p":[70,280,620,280],"c":"muted","w":1.4,"head":8},{"t":"text","p":[616,300],"s":"progress of the reaction","c":"muted","size":12,"a":"end"},{"t":"poly","pts":[[110,170],[114.6,170],[119.2,170],[123.8,170],[128.4,170.1],[133,170.2],[137.6,170.4],[142.2,170.5],[146.8,170.6],[151.4,170.7],[156,170.8],[160.6,170.9],[165.2,170.9],[169.8,170.8],[174.4,170.6],[179,170.2],[183.6,169.8],[188.2,169.1],[192.8,168.2],[197.4,167],[202,165.6],[206.6,163.8],[211.2,161.6],[215.8,159.1],[220.4,156.1],[225,152.7],[229.6,148.8],[234.2,144.5],[238.8,139.8],[243.4,134.7],[248,129.2],[252.6,123.3],[257.2,117.3],[261.8,111],[266.4,104.8],[271,98.5],[275.6,92.5],[280.2,86.7],[284.8,81.4],[289.4,76.5],[294,72.4],[298.6,69],[303.2,66.6],[307.8,65],[312.4,64.5],[317,65],[321.6,66.6],[326.2,69.2],[330.8,72.8],[335.4,77.3],[340,82.8],[344.6,89],[349.2,95.8],[353.8,103.2],[358.4,111],[363,119],[367.6,127.3],[372.2,135.5],[376.8,143.7],[381.4,151.7],[386,159.4],[390.6,166.8],[395.2,173.8],[399.8,180.3],[404.4,186.4],[409,192],[413.6,197.2],[418.2,201.8],[422.8,206],[427.4,209.8],[432,213.2],[436.6,216.1],[441.2,218.8],[445.8,221.1],[450.4,223.2],[455,225.1],[459.6,226.7],[464.2,228.1],[468.8,229.4],[473.4,230.6],[478,231.6],[482.6,232.5],[487.2,233.4],[491.8,234.1],[496.4,234.8],[501,235.5],[505.6,236.1],[510.2,236.6],[514.8,237.1],[519.4,237.6],[524,238],[528.6,238.4],[533.2,238.7],[537.8,239],[542.4,239.3],[547,239.5],[551.6,239.7],[556.2,239.8],[560.8,239.9],[565.4,240],[570,240]],"c":"force2","w":2.6},{"t":"poly","pts":[[110,170],[114.6,170],[119.2,170],[123.8,170.1],[128.4,170.2],[133,170.4],[137.6,170.5],[142.2,170.7],[146.8,170.9],[151.4,171.1],[156,171.3],[160.6,171.5],[165.2,171.6],[169.8,171.8],[174.4,171.9],[179,171.9],[183.6,171.8],[188.2,171.7],[192.8,171.4],[197.4,170.9],[202,170.3],[206.6,169.6],[211.2,168.6],[215.8,167.4],[220.4,165.9],[225,164.2],[229.6,162.3],[234.2,160.1],[238.8,157.6],[243.4,154.9],[248,152],[252.6,148.9],[257.2,145.7],[261.8,142.4],[266.4,139.1],[271,135.7],[275.6,132.6],[280.2,129.5],[284.8,126.8],[289.4,124.3],[294,122.3],[298.6,120.7],[303.2,119.7],[307.8,119.2],[312.4,119.3],[317,120],[321.6,121.4],[326.2,123.3],[330.8,125.9],[335.4,129],[340,132.7],[344.6,136.7],[349.2,141.2],[353.8,146],[358.4,151.1],[363,156.3],[367.6,161.5],[372.2,166.9],[376.8,172.1],[381.4,177.3],[386,182.2],[390.6,187],[395.2,191.6],[399.8,195.8],[404.4,199.8],[409,203.6],[413.6,207],[418.2,210.1],[422.8,213],[427.4,215.6],[432,217.9],[436.6,220.1],[441.2,222],[445.8,223.7],[450.4,225.3],[455,226.7],[459.6,228],[464.2,229.1],[468.8,230.2],[473.4,231.2],[478,232.1],[482.6,232.9],[487.2,233.6],[491.8,234.3],[496.4,235],[501,235.6],[505.6,236.2],[510.2,236.7],[514.8,237.2],[519.4,237.6],[524,238],[528.6,238.4],[533.2,238.7],[537.8,239],[542.4,239.3],[547,239.5],[551.6,239.7],[556.2,239.8],[560.8,239.9],[565.4,240],[570,240]],"c":"force3","w":2.2,"dash":true},{"t":"line","p":[90,170,160,170],"c":"muted","w":1,"dash":true},{"t":"line","p":[500,240,600,240],"c":"muted","w":1,"dash":true},{"t":"text","p":[100,164],"s":"reactants","c":"ax","size":12,"a":"start"},{"t":"text","p":[612,260],"s":"products","c":"ax","size":12,"a":"end"},{"t":"arrow","p":[220,168,220,70],"c":"force4","w":1.8,"head":7},{"t":"text","p":[226,120],"s":"Eₐ","c":"force4","size":13,"a":"start"},{"t":"arrow","p":[300,168,300,124],"c":"force3","w":1.8,"head":7},{"t":"text","p":[300,192],"s":"Eₐ with catalyst","c":"force3","size":11},{"t":"arrow","p":[560,170,560,236],"c":"force","w":1.8,"head":7},{"t":"text","p":[552,206],"s":"ΔH","c":"force","size":13,"a":"end"},{"t":"text","p":[317,52],"s":"activated complex","c":"force2","size":12}]}
---
Energy profile of an exothermic reaction, without a catalyst (solid line) and with a catalyst (dashed line). The activation energy $E_\mathrm a$ is the height between the reactants and the maximum; $\Delta H$ is the height between reactants and products, equal on the two paths. The catalyst lowers the barrier and leaves unchanged the starting and arrival levels. The proportions are illustrative.
:::

The most effective image is that of a boulder in a valley, separated from a lower valley by a hill. The boulder would gladly reach the lower valley, because its potential energy would decrease; to get there, however, it must first be pushed to the top of the hill. The height of the valley of arrival with respect to that of departure decides how much energy is released in the end; the height of the hill decides how difficult it is to start. The two quantities are independent: a highly exothermic reaction can have a very high barrier, like the combustion of wood at room temperature, and an endothermic reaction can have a low one.

The profile can also be read from right to left. The inverse reaction starts from the products and must climb the same hill, whose height, with respect to its starting point, is $E_\mathrm a$ plus the difference in level between the two valleys.

::: legge Barriers of the forward and reverse reactions
For a reaction with enthalpy $\Delta H$ and forward activation energy $E_\mathrm a$, the activation energy of the reverse reaction is
$$E_\mathrm a'=E_\mathrm a-\Delta H.$$
In an exothermic reaction ($\Delta H<0$) the reverse barrier is higher than the forward one; in an endothermic reaction it is lower.
:::

For a reaction with $E_\mathrm a=120\un{kJ/mol}$ and $\Delta H=-40\un{kJ/mol}$, the reverse reaction must overcome $160\un{kJ/mol}$. In an endothermic reaction, on the contrary, the forward barrier is always at least equal to $\Delta H$, because to climb into a higher valley one must at least reach its height.

## The activated complex {#complesso}

The configuration that corresponds to the top of the profile is called the **activated complex** or **transition state**. In it the bonds that are breaking are stretched and weakened, those that are forming are sketched out; the aggregate of atoms exists for an extremely short time, of the order of the duration of a molecular vibration, around $10^{-13}\un{s}$, and then goes on towards the products or falls back towards the reactants.

A clear example is the reaction between the hydroxide ion and bromomethane in solution,

$$\mathrm{OH^-}+\mathrm{CH_3Br}\longrightarrow\mathrm{CH_3OH}+\mathrm{Br^-}.$$

The hydroxide ion approaches the carbon atom from the side opposite to that of the bromine. While the new carbon–oxygen bond is forming, the carbon–bromine bond lengthens; in the transition state the carbon atom is half bonded to both, and the three hydrogen atoms lie almost in a plane, like the ribs of an umbrella turning inside out in the wind. Beyond this point the bromide ion moves away and the methanol molecule settles with its three hydrogens flipped to the opposite side. This inversion of the geometry, observed with asymmetric molecules since the end of the nineteenth century, is one of the most direct proofs that the reaction goes through a single transition state, with both groups bonded to the carbon at the same instant.

The transition state also explains the **orientation factor** of collision theory. A collision in which the hydroxide ion strikes bromomethane on the side of the bromine does not lead to the right configuration, even if the energy is sufficient. Among all the possible orientations only a small part leads towards the activated complex, and this reduces the fraction of effective collisions to an extent that depends on the complexity of the molecules.

::: approfondimento Transition state theory
In 1935 Henry Eyring, and independently Meredith Evans and Michael Polanyi, proposed calculating the rate of reaction by treating the activated complex as a species in equilibrium with the reactants, which is transformed into the products with a universal frequency, equal to $k_\mathrm BT/h$, where $k_\mathrm B$ is the Boltzmann constant and $h$ the Planck constant. At $298\un{K}$ this frequency is about $6\times10^{12}\un{s^{-1}}$. The theory links the rate constant to thermodynamic quantities of the activated complex, the enthalpy and entropy of activation, and makes it possible to interpret the orientation factor as a loss of entropy: to form the complex the molecules must give up many of the possible arrangements. Today the energies of transition states are calculated with the methods of quantum chemistry, and the results are compared with kinetic measurements.
:::

## How many molecules get over the barrier {#distribuzione}

In a gas, or in a liquid, the molecules have different energies. Collisions continually redistribute the energy: at a given instant some molecules are almost still, most have an energy close to the average value, a few have a much higher energy. The distribution, calculated by James Clerk Maxwell and Ludwig Boltzmann in the second half of the nineteenth century, has an asymmetric shape, with a long tail towards high energies. The physics chapter [Ideal gases](unit:physics-18) presents it for the speeds; here we are interested in the distribution of the energies.

::: figura maxwell
{"w":640,"h":306,"items":[{"t":"axes","o":[80,250],"x":[520,""],"y":[200,""],"sx":22,"sy":700,"xt":[[5,"5"],[10,"10"],[15,"15"],[20,"20"]],"yt":[]},{"t":"text","p":[40,30],"s":"fraction of molecules","c":"ax","size":12,"a":"start"},{"t":"text","p":[610,292],"s":"kinetic energy (kJ/mol)","c":"ax","size":13,"a":"end"},{"t":"plot","o":[80,250],"sx":22,"sy":700,"pts":[[0.1,0.0870183],[0.2,0.1182264],[0.3,0.139107],[0.4,0.1543146],[0.5,0.165749],[0.6,0.1744337],[0.7,0.1810058],[0.8,0.1858991],[0.9,0.1894272],[1,0.191827],[1.1,0.1932836],[1.2,0.1939448],[1.3,0.1939313],[1.4,0.1933433],[1.5,0.1922646],[1.6,0.1907667],[1.7,0.1889104],[1.8,0.1867482],[1.9,0.1843256],[2,0.1816824],[2.1,0.178853],[2.2,0.1758679],[2.3,0.172754],[2.4,0.1695347],[2.5,0.1662309],[2.6,0.162861],[2.7,0.1594414],[2.8,0.1559865],[2.9,0.1525092],[3,0.1490206],[3.1,0.1455309],[3.2,0.142049],[3.3,0.1385827],[3.4,0.1351389],[3.5,0.1317236],[3.6,0.1283423],[3.7,0.1249995],[3.8,0.1216992],[3.9,0.1184451],[4,0.1152401],[4.1,0.1120868],[4.2,0.1089873],[4.3,0.1059435],[4.4,0.1029568],[4.5,0.1000285],[4.6,0.0971595],[4.7,0.0943505],[4.8,0.0916019],[4.9,0.0889141],[5,0.0862872],[5.1,0.0837212],[5.2,0.0812159],[5.3,0.0787709],[5.4,0.076386],[5.5,0.0740605],[5.6,0.071794],[5.7,0.0695858],[5.8,0.0674351],[5.9,0.0653411],[6,0.0633031],[6.1,0.0613201],[6.2,0.0593913],[6.3,0.0575157],[6.4,0.0556922],[6.5,0.05392],[6.6,0.052198],[6.7,0.0505252],[6.8,0.0489006],[6.9,0.0473231],[7,0.0457917],[7.1,0.0443053],[7.2,0.0428629],[7.3,0.0414634],[7.4,0.0401059],[7.5,0.0387893],[7.6,0.0375126],[7.7,0.0362747],[7.8,0.0350748],[7.9,0.0339117],[8,0.0327846],[8.1,0.0316925],[8.2,0.0306344],[8.3,0.0296095],[8.4,0.0286167],[8.5,0.0276553],[8.6,0.0267244],[8.7,0.025823],[8.8,0.0249504],[8.9,0.0241057],[9,0.0232881],[9.1,0.0224969],[9.2,0.0217313],[9.3,0.0209904],[9.4,0.0202737],[9.5,0.0195803],[9.6,0.0189096],[9.7,0.0182608],[9.8,0.0176334],[9.9,0.0170267],[10,0.01644],[10.1,0.0158727],[10.2,0.0153242],[10.3,0.014794],[10.4,0.0142815],[10.5,0.013786],[10.6,0.0133072],[10.7,0.0128444],[10.8,0.0123972],[10.9,0.011965],[11,0.0115474],[11.1,0.011144],[11.2,0.0107541],[11.3,0.0103775],[11.4,0.0100138],[11.5,0.0096623],[11.6,0.0093229],[11.7,0.0089951],[11.8,0.0086784],[11.9,0.0083726],[12,0.0080773],[12.1,0.0077922],[12.2,0.0075168],[12.3,0.007251],[12.4,0.0069943],[12.5,0.0067465],[12.6,0.0065072],[12.7,0.0062763],[12.8,0.0060533],[12.9,0.0058381],[13,0.0056304],[13.1,0.0054299],[13.2,0.0052364],[13.3,0.0050496],[13.4,0.0048694],[13.5,0.0046954],[13.6,0.0045276],[13.7,0.0043656],[13.8,0.0042093],[13.9,0.0040586],[14,0.0039131],[14.1,0.0037727],[14.2,0.0036373],[14.3,0.0035066],[14.4,0.0033806],[14.5,0.003259],[14.6,0.0031417],[14.7,0.0030285],[14.8,0.0029194],[14.9,0.0028141],[15,0.0027126],[15.1,0.0026147],[15.2,0.0025202],[15.3,0.0024291],[15.4,0.0023413],[15.5,0.0022566],[15.6,0.0021749],[15.7,0.0020961],[15.8,0.0020201],[15.9,0.0019469],[16,0.0018762],[16.1,0.0018081],[16.2,0.0017425],[16.3,0.0016791],[16.4,0.0016181],[16.5,0.0015592],[16.6,0.0015025],[16.7,0.0014478],[16.8,0.0013951],[16.9,0.0013442],[17,0.0012952],[17.1,0.001248],[17.2,0.0012024],[17.3,0.0011585],[17.4,0.0011162],[17.5,0.0010754],[17.6,0.0010361],[17.7,0.0009982],[17.8,0.0009617],[17.9,0.0009265],[18,0.0008926],[18.1,0.0008599],[18.2,0.0008284],[18.3,0.000798],[18.4,0.0007687],[18.5,0.0007405],[18.6,0.0007133],[18.7,0.0006871],[18.8,0.0006619],[18.9,0.0006376],[19,0.0006141],[19.1,0.0005916],[19.2,0.0005698],[19.3,0.0005488],[19.4,0.0005286],[19.5,0.0005092],[19.6,0.0004904],[19.7,0.0004723],[19.8,0.0004549],[19.9,0.0004381],[20,0.000422],[20.1,0.0004064],[20.2,0.0003914],[20.3,0.000377],[20.4,0.000363],[20.5,0.0003496],[20.6,0.0003367],[20.7,0.0003243],[20.8,0.0003123],[20.9,0.0003007],[21,0.0002896],[21.1,0.0002789],[21.2,0.0002685],[21.3,0.0002586],[21.4,0.000249],[21.5,0.0002398],[21.6,0.0002309],[21.7,0.0002223],[21.8,0.0002141],[21.9,0.0002062],[22,0.0001985],[22.1,0.0001911],[22.2,0.000184],[22.3,0.0001772],[22.4,0.0001706],[22.5,0.0001643],[22.6,0.0001582],[22.7,0.0001523],[22.8,0.0001466],[22.9,0.0001412],[23,0.0001359]],"c":"force2","w":2.4},{"t":"plot","o":[80,250],"sx":22,"sy":700,"pts":[[0.1,0.0313886],[0.2,0.0435092],[0.3,0.0522301],[0.4,0.0591132],[0.5,0.0647789],[0.6,0.0695535],[0.7,0.0736354],[0.8,0.0771573],[0.9,0.0802135],[1,0.0828745],[1.1,0.0851945],[1.2,0.0872168],[1.3,0.0889766],[1.4,0.0905029],[1.5,0.0918203],[1.6,0.0929495],[1.7,0.0939088],[1.8,0.0947136],[1.9,0.0953778],[2,0.0959135],[2.1,0.0963316],[2.2,0.0966418],[2.3,0.0968527],[2.4,0.0969724],[2.5,0.0970078],[2.6,0.0969656],[2.7,0.0968518],[2.8,0.0966716],[2.9,0.0964303],[3,0.0961323],[3.1,0.095782],[3.2,0.0953834],[3.3,0.0949399],[3.4,0.0944552],[3.5,0.0939323],[3.6,0.0933741],[3.7,0.0927834],[3.8,0.0921628],[3.9,0.0915147],[4,0.0908412],[4.1,0.0901445],[4.2,0.0894265],[4.3,0.0886891],[4.4,0.087934],[4.5,0.0871628],[4.6,0.086377],[4.7,0.0855781],[4.8,0.0847673],[4.9,0.0839461],[5,0.0831154],[5.1,0.0822766],[5.2,0.0814305],[5.3,0.0805783],[5.4,0.0797207],[5.5,0.0788588],[5.6,0.0779933],[5.7,0.077125],[5.8,0.0762546],[5.9,0.0753828],[6,0.0745103],[6.1,0.0736377],[6.2,0.0727655],[6.3,0.0718943],[6.4,0.0710245],[6.5,0.0701567],[6.6,0.0692914],[6.7,0.0684288],[6.8,0.0675694],[6.9,0.0667137],[7,0.0658618],[7.1,0.0650142],[7.2,0.0641711],[7.3,0.0633329],[7.4,0.0624997],[7.5,0.0616719],[7.6,0.0608496],[7.7,0.0600331],[7.8,0.0592226],[7.9,0.0584181],[8,0.0576201],[8.1,0.0568284],[8.2,0.0560434],[8.3,0.0552651],[8.4,0.0544936],[8.5,0.0537292],[8.6,0.0529717],[8.7,0.0522215],[8.8,0.0514784],[8.9,0.0507427],[9,0.0500143],[9.1,0.0492933],[9.2,0.0485798],[9.3,0.0478737],[9.4,0.0471752],[9.5,0.0464843],[9.6,0.045801],[9.7,0.0451252],[9.8,0.0444571],[9.9,0.0437965],[10,0.0431436],[10.1,0.0424983],[10.2,0.0418606],[10.3,0.0412305],[10.4,0.0406079],[10.5,0.0399929],[10.6,0.0393855],[10.7,0.0387855],[10.8,0.038193],[10.9,0.0376079],[11,0.0370303],[11.1,0.03646],[11.2,0.035897],[11.3,0.0353413],[11.4,0.0347929],[11.5,0.0342516],[11.6,0.0337175],[11.7,0.0331905],[11.8,0.0326706],[11.9,0.0321576],[12,0.0316516],[12.1,0.0311524],[12.2,0.0306601],[12.3,0.0301745],[12.4,0.0296957],[12.5,0.0292235],[12.6,0.0287578],[12.7,0.0282987],[12.8,0.0278461],[12.9,0.0273999],[13,0.02696],[13.1,0.0265264],[13.2,0.026099],[13.3,0.0256778],[13.4,0.0252626],[13.5,0.0248535],[13.6,0.0244503],[13.7,0.024053],[13.8,0.0236615],[13.9,0.0232758],[14,0.0228958],[14.1,0.0225215],[14.2,0.0221526],[14.3,0.0217893],[14.4,0.0214314],[14.5,0.0210789],[14.6,0.0207317],[14.7,0.0203897],[14.8,0.020053],[14.9,0.0197213],[15,0.0193947],[15.1,0.019073],[15.2,0.0187563],[15.3,0.0184444],[15.4,0.0181374],[15.5,0.017835],[15.6,0.0175374],[15.7,0.0172444],[15.8,0.0169559],[15.9,0.0166719],[16,0.0163923],[16.1,0.0161171],[16.2,0.0158463],[16.3,0.0155796],[16.4,0.0153172],[16.5,0.0150589],[16.6,0.0148047],[16.7,0.0145546],[16.8,0.0143084],[16.9,0.0140661],[17,0.0138277],[17.1,0.013593],[17.2,0.0133622],[17.3,0.013135],[17.4,0.0129115],[17.5,0.0126916],[17.6,0.0124752],[17.7,0.0122623],[17.8,0.0120528],[17.9,0.0118468],[18,0.0116441],[18.1,0.0114446],[18.2,0.0112485],[18.3,0.0110555],[18.4,0.0108656],[18.5,0.0106789],[18.6,0.0104952],[18.7,0.0103145],[18.8,0.0101368],[18.9,0.0099621],[19,0.0097901],[19.1,0.0096211],[19.2,0.0094548],[19.3,0.0092912],[19.4,0.0091304],[19.5,0.0089723],[19.6,0.0088167],[19.7,0.0086638],[19.8,0.0085133],[19.9,0.0083654],[20,0.00822],[20.1,0.008077],[20.2,0.0079363],[20.3,0.0077981],[20.4,0.0076621],[20.5,0.0075284],[20.6,0.007397],[20.7,0.0072678],[20.8,0.0071407],[20.9,0.0070158],[21,0.006893],[21.1,0.0067723],[21.2,0.0066536],[21.3,0.0065369],[21.4,0.0064222],[21.5,0.0063094],[21.6,0.0061986],[21.7,0.0060896],[21.8,0.0059825],[21.9,0.0058772],[22,0.0057737],[22.1,0.005672],[22.2,0.005572],[22.3,0.0054737],[22.4,0.0053771],[22.5,0.0052821],[22.6,0.0051888],[22.7,0.005097],[22.8,0.0050069],[22.9,0.0049183],[23,0.0048312]],"c":"force4","w":2.4},{"t":"text","p":[132,112.8],"s":"300 K","c":"force2","size":12,"a":"start"},{"t":"text","p":[231,192.9],"s":"600 K","c":"force4","size":12,"a":"start"},{"t":"plot","o":[80,250],"sx":22,"sy":700,"pts":[[15,0],[15,0.2]],"c":"force3","w":1.6,"dash":true},{"t":"text","p":[416,114],"s":"threshold Eₐ","c":"force3","size":12,"a":"start"},{"t":"text","p":[418,208],"s":"molecules able to react","c":"muted","size":11,"a":"start"}]}
---
Distribution of molecular kinetic energies in a gas at $300\un{K}$ and at $600\un{K}$. At a higher temperature the maximum becomes lower and shifts to the right, and the tail lengthens. The molecules able to react are those to the right of the threshold $E_\mathrm a$, set here for illustration at $15\un{kJ/mol}$; their fraction grows about twenty times. Real activation energies are usually much higher, and the corresponding fraction is much smaller.
:::

On heating, the curve widens and shifts towards higher energies. The area under the curve, which represents the total number of molecules, stays the same. The decisive part for the reaction is the tail to the right of the threshold $E_\mathrm a$: only collisions with at least this energy can reach the activated complex. A calculation based on collision theory, which considers the energy of the component of the motion along the line joining the centres of the two molecules, shows that the fraction $f$ of collisions with enough energy is

$$f=e^{-E_\mathrm a/(RT)}.$$

The factor $RT$ is an energy per mole, of the order of the average thermal energy: at $300\un{K}$ it is $2.49\un{kJ/mol}$. When the activation energy is many times $RT$, as is almost always the case, the fraction is tiny and very sensitive to temperature. For a reaction with $E_\mathrm a=50\un{kJ/mol}$ the fraction is

$$\begin{aligned}
f(298.15\un{K})&=e^{-20.17}=1.74\times10^{-9},\\
f(308.15\un{K})&=e^{-19.52}=3.35\times10^{-9}.
\end{aligned}$$

Fewer than two collisions in a billion have enough energy, and ten degrees more are enough almost to double this fraction, which grows by a factor of $1.92$. In the same interval the frequency of collisions, proportional to the mean speed of the molecules and hence to $\sqrt T$, increases by only $1.7\%$. The effect of temperature on the rate of reaction is due almost entirely to the lengthening of the tail of the distribution.

::: nota Why the tail is so sensitive
The function $e^{-x}$ decreases rapidly as $x$ grows. If $E_\mathrm a/(RT)=20$, an increase in temperature of $3\%$ reduces this ratio by about $0.6$, and the exponential function increases by a factor of $e^{0.6}\simeq1.8$. The small relative change in temperature is amplified by the ratio $E_\mathrm a/(RT)$: the higher the barrier, the more sensitive the rate is to temperature.
:::

## The Arrhenius equation {#arrhenius}

The rate constant is the product of three factors: the frequency of collisions, the fraction of collisions with the right orientation and the fraction of collisions with enough energy. The first two vary little with temperature and are gathered into a single constant; the third is the exponential factor just discussed.

::: legge Arrhenius equation
The rate constant of a reaction depends on the absolute temperature $T$ according to
$$k=A\,e^{-E_\mathrm a/(RT)},$$
where $E_\mathrm a$ is the activation energy and $A$, called the **pre-exponential factor** or frequency factor, has the same units as $k$.
:::

The pre-exponential factor represents the rate constant there would be if every collision with the right orientation were effective, that is, in the absence of a barrier. For reactions between two molecules in the gas phase the frequency of collisions corresponds to values of $A$ around $10^{11}\un{L/(mol\,s)}$; the measured values are often lower by several orders of magnitude when the molecules are complex and orientation counts a lot. For unimolecular reactions, such as the decomposition or rearrangement of a single molecule, $A$ has the unit $\mathrm{s^{-1}}$ and typical values between $10^{12}$ and $10^{15}\un{s^{-1}}$, close to the vibration frequencies of bonds.

The equation shows compactly the two ways of speeding up a reaction: raising the temperature, which reduces the ratio $E_\mathrm a/(RT)$ in the exponent, or lowering the activation energy, which is the task of catalysts. It also shows why some highly exothermic reactions are in fact blocked at room temperature. For a barrier of $100\un{kJ/mol}$ the exponential factor is $3.9\times10^{-18}$ at $300\un{K}$ and $6.0\times10^{-6}$ at $1000\un{K}$: in the flame, for equal collisions, the molecules react more than a thousand billion times faster. A spark or the flame of a match brings a small region of gas to a very high temperature; if the reaction releases enough heat to keep the neighbouring region hot, the combustion spreads by itself.

## The Arrhenius plot {#grafico}

Taking the natural logarithm of the two sides, the Arrhenius equation becomes

$$\ln k=\ln A-\frac{E_\mathrm a}{R}\cdot\frac1T.$$

This is the equation of a straight line in the variables $1/T$ and $\ln k$: the slope is $-E_\mathrm a/R$ and the intercept $\ln A$. By measuring the rate constant at different temperatures and plotting $\ln k$ as a function of $1/T$, we obtain an **Arrhenius plot**. If the points lie on a straight line, the reaction follows the Arrhenius equation in the interval studied, and the activation energy is derived from the slope.

::: figura arrhenius
{"w":640,"h":306,"items":[{"t":"axes","o":[80,250],"x":[520,""],"y":[205,""],"sx":1300,"sy":40,"xt":[[0.05,"2.9"],[0.15,"3.0"],[0.25,"3.1"],[0.35,"3.2"],[0.45,"3.3"]],"yt":[[1,"−1"],[2,"0"],[3,"1"],[4,"2"]]},{"t":"text","p":[40,30],"s":"ln k","c":"ax","size":12,"a":"start"},{"t":"text","p":[610,292],"s":"1000/T (1/K)","c":"ax","size":13,"a":"end"},{"t":"plot","o":[80,250],"sx":1300,"sy":40,"pts":[[0.03,4.242788],[0.4,1.5727417]],"c":"force3","w":1.6,"dash":true},{"t":"circle","p":[708.3,211.1,5],"c":"force2"},{"t":"text","p":[716.3,205.1],"s":"300 K","c":"ax","size":11,"a":"start"},{"t":"circle","p":[568.5,180.1,5],"c":"force2"},{"t":"text","p":[576.5,174.1],"s":"310 K","c":"ax","size":11,"a":"start"},{"t":"circle","p":[437.5,151,5],"c":"force2"},{"t":"text","p":[445.5,145],"s":"320 K","c":"ax","size":11,"a":"start"},{"t":"circle","p":[314.4,123.7,5],"c":"force2"},{"t":"text","p":[322.4,117.7],"s":"330 K","c":"ax","size":11,"a":"start"},{"t":"circle","p":[198.5,97.9,5],"c":"force2"},{"t":"text","p":[206.5,91.9],"s":"340 K","c":"ax","size":11,"a":"start"},{"t":"text","p":[430,190],"s":"slope = −Eₐ/R","c":"force3","size":12}]}
---
Arrhenius plot for a unimolecular reaction with $E_\mathrm a=60\un{kJ/mol}$ and $A=1\times10^{10}\un{s^{-1}}$ (illustrative values), between $310$ and $340\un{K}$. The horizontal axis carries $1000/T$, to have convenient numbers: the temperature grows towards the left. The slope of the line is $-E_\mathrm a/R$.
:::

::: esempio From the slope to the activation energy
The points of the figure at $310\un{K}$ and $340\un{K}$ have $\ln k=-0.253$ and $\ln k=1.801$, with $k$ in $\mathrm{s^{-1}}$. The slope of the line is
$$\frac{1.801-(-0.253)}{\dfrac1{340\un{K}}-\dfrac1{310\un{K}}}=\frac{2.054}{-2.846\times10^{-4}\un{K^{-1}}}=-7.22\times10^3\un{K}.$$
The activation energy is
$$E_\mathrm a=7.22\times10^3\un{K}\times8.314\un{J/(mol\,K)}=6.00\times10^4\un{J/mol}=60.0\un{kJ/mol}.$$
:::

Using data at several temperatures has two advantages over using only two measurements: the errors of measurement compensate one another in the line that best fits the points, and the linearity of the graph tests the validity of the model. A curved graph indicates that something changes with temperature: the mechanism, the rate-determining step or, in enzymatic reactions, the very structure of the catalyst.

## Comparing two temperatures {#due-temperature}

If the rate constants $k_1$ and $k_2$ at two temperatures $T_1$ and $T_2$ are known, we write the logarithmic form for each and subtract. The pre-exponential factor cancels and we are left with

$$\ln\frac{k_2}{k_1}=\frac{E_\mathrm a}{R}\left(\frac1{T_1}-\frac1{T_2}\right).$$

The formula serves in two directions: from the ratio of the constants we derive the activation energy, or from the activation energy we predict by how much the rate changes on passing from one temperature to the other. Since initial rates and half-lives are linked directly to $k$, the ratio $k_2/k_1$ is also the ratio of the rates at equal concentrations, and the inverse of the ratio of the times needed to reach the same extent.

::: esempio A reagent that decomposes faster
A reagent in solution decomposes with first-order kinetics and has a half-life of $2.0\un{h}$ at $25\,^\circ\mathrm C$. The activation energy is $90\un{kJ/mol}$. What happens in a laboratory at $35\,^\circ\mathrm C$?

The ratio of the constants is
$$\ln\frac{k_2}{k_1}=\frac{90{,}000}{8.314}\left(\frac1{298.15}-\frac1{308.15}\right)=1.178,$$
so $k_2/k_1=3.25$. The half-life shrinks by the same factor, from $120\un{min}$ to about $37\un{min}$. Ten degrees more make half of the reagent disappear in little more than half an hour.
:::

::: quotidiano Milk and the refrigerator
Pasteurised milk turns sour because the bacteria that survived pasteurisation transform lactose into lactic acid; the rate of the process depends on a chain of enzymatic reactions and on the growth of the bacteria. Suppose that an open carton stays good for about a day at $22\,^\circ\mathrm C$ and for about a week at $4\,^\circ\mathrm C$: the process is seven times slower in the refrigerator. Applying the formula with $k_2/k_1=7$, $T_1=277.15\un{K}$ and $T_2=295.15\un{K}$, we find
$$E_\mathrm a=\frac{8.314\times\ln7}{\dfrac1{277.15}-\dfrac1{295.15}}\un{J/mol}\simeq73.5\un{kJ/mol}.$$
The value does not describe a single reaction, because bacterial growth is a complex process; it is an **apparent activation energy**, which sums up the overall sensitivity to temperature. It is precisely this sensitivity that makes the cold chain so effective: every degree less slows down the deterioration by about $10\%$ in this interval.
:::

## The ten-degree rule {#dieci-gradi}

A rule of thumb, known since the work of Jacobus van ’t Hoff in the 1880s, states that the rate of many reactions doubles or triples for each increase in temperature of ten degrees. The rule has a foundation in the Arrhenius equation, which also makes it possible to establish its limits.

The factor of increase between $25$ and $35\,^\circ\mathrm C$ depends only on the activation energy. An exact doubling corresponds to

$$E_\mathrm a=\frac{R\ln2}{\dfrac1{298.15\un{K}}-\dfrac1{308.15\un{K}}}\simeq52.9\un{kJ/mol},$$

a typical value for many reactions in solution. With different barriers the factor changes a lot, as the table shows.

| $E_\mathrm a$ (kJ/mol) | factor between $25$ and $35\,^\circ\mathrm C$ |
|---|---|
| $20$ | $1.30$ |
| $50$ | $1.92$ |
| $100$ | $3.70$ |
| $150$ | $7.13$ |

::: figura raddoppio
{"w":640,"h":306,"items":[{"t":"axes","o":[80,250],"x":[520,""],"y":[222,""],"sx":3.2,"sy":26,"xt":[[25,"25"],[50,"50"],[75,"75"],[100,"100"],[125,"125"],[150,"150"]],"yt":[[2,"2"],[4,"4"],[6,"6"],[8,"8"]]},{"t":"text","p":[96,30],"s":"increase in rate from 25 to 35 °C","c":"ax","size":12,"a":"start"},{"t":"text","p":[610,292],"s":"activation energy (kJ/mol)","c":"ax","size":13,"a":"end"},{"t":"plot","o":[80,250],"sx":3.2,"sy":26,"pts":[[0,1],[2,1.0265275],[4,1.0537587],[6,1.0817123],[8,1.1104075],[10,1.1398638],[12,1.1701016],[14,1.2011415],[16,1.2330047],[18,1.2657133],[20,1.2992895],[22,1.3337564],[24,1.3691377],[26,1.4054575],[28,1.4427408],[30,1.4810131],[32,1.5203007],[34,1.5606305],[36,1.6020301],[38,1.644528],[40,1.6881533],[42,1.7329358],[44,1.7789062],[46,1.8260962],[48,1.874538],[50,1.9242648],[52,1.9753108],[54,2.0277109],[56,2.081501],[58,2.136718],[60,2.1933998],[62,2.2515853],[64,2.3113142],[66,2.3726277],[68,2.4355676],[70,2.5001771],[72,2.5665006],[74,2.6345835],[76,2.7044724],[78,2.7762153],[80,2.8498614],[82,2.9254612],[84,3.0030664],[86,3.0827302],[88,3.1645074],[90,3.2484539],[92,3.3346273],[94,3.4230867],[96,3.5138927],[98,3.6071075],[100,3.7027951],[102,3.801021],[104,3.9018527],[106,4.0053591],[108,4.1116113],[110,4.2206821],[112,4.3326463],[114,4.4475807],[116,4.5655639],[118,4.686677],[120,4.8110028],[122,4.9386268],[124,5.0696363],[126,5.2041211],[128,5.3421735],[130,5.4838881],[132,5.629362],[134,5.7786949],[136,5.9319893],[138,6.0893503],[140,6.2508856],[142,6.416706],[144,6.5869253],[146,6.76166],[148,6.94103],[150,7.1251583],[152,7.314171],[154,7.5081978]],"c":"force2","w":2.6},{"t":"plot","o":[80,250],"sx":3.2,"sy":26,"pts":[[0,2],[53,2]],"c":"muted","w":1.1,"dash":true},{"t":"plot","o":[80,250],"sx":3.2,"sy":26,"pts":[[53,0],[53,2]],"c":"muted","w":1.1,"dash":true},{"t":"circle","p":[249.6,198,5],"c":"force4"},{"t":"text","p":[241.6,184],"s":"doubling: Eₐ ≈ 53 kJ/mol","c":"ax","size":11,"a":"end"}]}
---
Factor of increase of the rate constant for a heating from $25$ to $35\,^\circ\mathrm C$, as a function of the activation energy. The doubling of the rule of thumb corresponds to a barrier of about $53\un{kJ/mol}$; reactions with a higher barrier are much more sensitive to temperature.
:::

The rule also depends on the starting temperature. The term $1/T_1-1/T_2$, for a fixed interval of ten degrees, is about $10/T^2$ and decreases as the temperature grows: at $100\,^\circ\mathrm C$, to obtain a doubling between $100$ and $110\,^\circ\mathrm C$, an activation energy of about $82\un{kJ/mol}$ is needed. For the same barrier, ten degrees more count less at a high temperature than at a low one.

In biology the sensitivity to temperature is expressed by the **$Q_{10}$ coefficient**, the ratio between the rates of a process at two temperatures ten degrees apart. For many physiological processes of cold-blooded animals, from the heart rate to the rhythm of the flashes of fireflies, $Q_{10}$ lies between $2$ and $3$; for physical processes such as diffusion it is close to $1.3$, the value that corresponds to low barriers. The ten-degree rule is therefore a useful indication for a first orientation, to be used with caution.

## Intermediates and transition states {#intermedi}

The previous chapter described reactions that take place in several elementary steps. Each step has its own transition state and its own activation energy, and the overall energy profile has as many maxima as there are steps. Between two successive maxima the profile descends into a minimum: this corresponds to a **reaction intermediate**, a species that forms in one step and is consumed in the next.

Intermediate and transition state are distinct concepts. The transition state lies on a maximum, has no appreciable duration and cannot be isolated. The intermediate lies in a minimum, even if a shallow one: it is a real species, with a mean lifetime that can range from fractions of a microsecond to many seconds, and it can often be observed with spectroscopic methods. In most mechanisms the intermediates are free atoms or radicals, unstable ions or unusual molecules, present in very low concentrations.

The rate-determining step is the one with the highest transition state along the profile, measured from the level of the reactants. The system must reach that height in any case, and once it has been reached the lower maxima are no longer an obstacle. When the slow step is preceded by a fast equilibrium, as in the mechanism

$$\begin{aligned}
\mathrm A+\mathrm B&\rightleftharpoons\mathrm I\quad\text{(fast)},\\
\mathrm I+\mathrm C&\longrightarrow\mathrm P\quad\text{(slow)},
\end{aligned}$$

the rate is that of the second step, $v=k_2[\mathrm I][\mathrm C]$. The concentration of the intermediate is derived from the equilibrium of the first step, $[\mathrm I]=K_1[\mathrm A][\mathrm B]$, and the overall rate law becomes $v=k_2K_1[\mathrm A][\mathrm B][\mathrm C]$: the reaction appears to be of the third order even though no step involves three molecules. The measured activation energy is the sum of the barrier of the slow step and of the enthalpy of the first equilibrium. If the first step is exothermic, the apparent activation energy can turn out to be small, and in some cases even negative: the reaction slows down on heating, because the intermediate becomes scarcer faster than the slow step speeds up.

## Catalysts {#catalizzatori}

A **catalyst** is a substance that increases the rate of a reaction and is found unchanged at the end. It takes part in the reaction, because it binds to the reactants or reacts with them in one step, and is given back in a later step: it appears in the mechanism and disappears from the overall equation. This is why small amounts are enough, and a single particle of catalyst can transform an enormous number of reactant molecules.

The catalyst offers the reaction a different path, with a lower activation energy. The figure of the energy profile at the beginning of the chapter shows the essential point: the levels of the reactants and products stay the same, and only the height of the pass to be crossed changes. The gain is calculated with the Arrhenius equation. If the pre-exponential factor stays about the same, lowering the barrier by $20\un{kJ/mol}$ multiplies the rate constant by

$$e^{20{,}000/(8.314\times298.15)}=e^{8.07}\simeq3.2\times10^3$$

at $25\,^\circ\mathrm C$. To obtain the same result by heating, a reaction with a barrier of $75\un{kJ/mol}$ would have to be taken from $25$ to about $130\,^\circ\mathrm C$.

::: definizione Catalyst
A substance that increases the rate of a reaction by offering a mechanism with a lower activation energy, and that is found chemically unchanged at the end of the reaction. A catalyst leaves unchanged the enthalpy and the equilibrium composition of the reaction, and speeds up the forward and the reverse reactions to the same extent.
:::

The last property deserves attention. Since the difference in level between reactants and products does not change, lowering the hill by a certain amount lowers by the same amount the barrier seen from the two sides. The catalyst therefore speeds up the forward and the reverse reactions by the same factor, and the system reaches equilibrium sooner, in the same position it would have reached without a catalyst. A reaction that does not proceed because it is unfavourable from the point of view of energy and entropy remains so even with the best catalyst: the chapter [Chemical equilibrium](unit:chemistry-19) will treat the equilibrium composition, which depends only on the levels of the figure.

A catalyst can also choose between different paths. The same reactants can give different products depending on the catalyst, because each one lowers the barrier of only one of the possible reactions. This **selectivity**, discussed in the chapter [Yield and mass balances](unit:chemistry-15) for the synthesis of ethylene oxide, is often more important than the rate itself.

## Homogeneous catalysis {#omogenea}

In **homogeneous catalysis** the catalyst is in the same phase as the reactants, usually dissolved in the same solution or mixed with the same gas. A laboratory example is the decomposition of hydrogen peroxide,

$$2\,\mathrm{H_2O_2(aq)}\longrightarrow2\,\mathrm{H_2O(l)}+\mathrm{O_2(g)},\qquad\Delta H^\circ\simeq-189\un{kJ}.$$

The reaction is highly exothermic, though at room temperature, in the absence of catalysts and impurities, it proceeds very slowly: its activation energy is about $75\un{kJ/mol}$. On adding a small amount of potassium iodide, the solution rapidly releases oxygen. The proposed mechanism has two steps:

$$\begin{aligned}
\mathrm{H_2O_2}+\mathrm{I^-}&\longrightarrow\mathrm{H_2O}+\mathrm{IO^-}\quad\text{(slow)},\\
\mathrm{H_2O_2}+\mathrm{IO^-}&\longrightarrow\mathrm{H_2O}+\mathrm{O_2}+\mathrm{I^-}\quad\text{(fast)}.
\end{aligned}$$

The iodide ion is consumed in the first step and forms again in the second: it is the catalyst. The hypoiodite ion $\mathrm{IO^-}$ forms in the first and is consumed in the second: it is an intermediate. The sum of the two steps gives back the overall reaction, and the measured rate law, $v=k[\mathrm{H_2O_2}][\mathrm{I^-}]$, is that of the slow step: the rate is proportional to the concentration of the catalyst. With iodide the activation energy falls to about $56\un{kJ/mol}$; with the same pre-exponential factor, at $25\,^\circ\mathrm C$ the constant would be about two thousand times larger.

A case of homogeneous catalysis with planetary consequences is the destruction of stratospheric ozone. The molecules of chlorofluorocarbons, stable in the lower atmosphere, rise slowly into the stratosphere, where ultraviolet radiation breaks them and releases chlorine atoms. Each chlorine atom starts a cycle of two steps.

::: figura ozono
{"w":660,"h":234,"items":[{"t":"circle","p":[190,100,34],"c":"body"},{"t":"text","p":[190,106],"s":"Cl","c":"force3","size":16},{"t":"circle","p":[470,100,34],"c":"body"},{"t":"text","p":[470,106],"s":"ClO","c":"force4","size":16},{"t":"arrow","p":[232,78,428,78],"c":"force2","w":2.2,"head":9},{"t":"arrow","p":[428,122,232,122],"c":"force2","w":2.2,"head":9},{"t":"text","p":[330,64],"s":"Cl + O₃ → ClO + O₂","c":"ax","size":13},{"t":"text","p":[330,146],"s":"ClO + O → Cl + O₂","c":"ax","size":13},{"t":"text","p":[330,190],"s":"balance: O₃ + O → 2 O₂","c":"force3","size":13},{"t":"text","p":[330,214],"s":"the chlorine atom comes out intact and starts the cycle again","c":"muted","size":11}]}
---
Catalytic cycle of chlorine in the stratosphere. In the first step the chlorine atom takes an oxygen atom from ozone; in the second chlorine monoxide reacts with an oxygen atom and gives back the chlorine. The balance is the transformation of one molecule of ozone and one oxygen atom into two molecules of oxygen.
:::

The chlorine atom is the catalyst, chlorine monoxide is the intermediate. Since the chlorine is regenerated at every turn, a single atom can destroy tens of thousands of ozone molecules, according to some estimates up to a hundred thousand, before being removed from the cycle by a reaction that binds it in an inactive form, for example as hydrogen chloride. The mechanism was proposed in 1974 by Mario Molina and Frank Sherwood Rowland; together with Paul Crutzen, who had studied a similar cycle of nitrogen oxides, they received the Nobel Prize in Chemistry in 1995. The Montreal Protocol of 1987 started the elimination of chlorofluorocarbons, and the ozone layer shows signs of slow recovery.

## Heterogeneous catalysis {#eterogenea}

In **heterogeneous catalysis** the catalyst is in a phase different from that of the reactants: almost always it is a solid, in contact with gaseous or liquid reactants. The reaction takes place on the surface, in a sequence of steps:

1. the reactant molecules bind to the surface, a phenomenon called **adsorption**;
2. the internal bonds of the adsorbed molecules weaken, and some break into fragments bound to the surface;
3. the fragments move over the surface, meet and react;
4. the products leave the surface, freeing the place for new molecules.

The hydrogenation of carbon–carbon double bonds on nickel, palladium or platinum is a typical example. The hydrogen molecule, adsorbed on the metal, splits into two atoms bound to the surface; the molecule with the double bond is adsorbed nearby, and receives the hydrogen atoms one at a time. The reaction transforms vegetable oils into solid fats and was long used to produce margarine. The French chemist Paul Sabatier, who studied its principles, received the Nobel Prize in Chemistry in 1912.

Since the reaction takes place on the surface, the activity of a heterogeneous catalyst depends on the area exposed. Industrial catalysts are prepared as very fine powders, porous granules or thin layers of metal deposited on a ceramic support, with surfaces of tens or hundreds of square metres per gram. For the same reason a heterogeneous catalyst can be **poisoned**: a substance that binds to the surface more strongly than the reactants occupies its active sites and makes it unusable.

The catalytic converter of a petrol car contains a honeycomb ceramic support, crossed by thousands of thin channels and coated with a thin layer of platinum, palladium and rhodium. On the surface two processes take place at the same time: the oxidation of carbon monoxide and unburned hydrocarbons to carbon dioxide and water, and the reduction of nitrogen oxides to molecular nitrogen. The catalyst works only after reaching a few hundred degrees, and this is why most of the emissions of a short journey are concentrated in the first minutes, with a cold engine. Lead, added for decades to petrol as an anti-knock agent, poisons the metals of the converter: the introduction of catalysts, compulsory in Europe on new cars since the early 1990s, went along with the elimination of leaded petrol.

The two great industrial processes of nitrogen are also catalytic. The synthesis of ammonia from nitrogen and hydrogen uses an iron-based catalyst, at temperatures between $400$ and $500\,^\circ\mathrm C$; the oxidation of ammonia to nitrogen monoxide, the first step towards nitric acid and nitrate fertilisers, takes place on platinum and rhodium gauzes. It is estimated that most of the products of the chemical industry go through at least one catalytic step.

## Enzymes {#enzimi}

**Enzymes** are the catalysts of living things: almost always proteins, molecules made of hundreds of amino acids, folded into a precise three-dimensional shape. A small region of the enzyme, the **active site**, receives the molecule on which it acts, called the **substrate**, and transforms it. The idea of a close match between the shape of the substrate and that of the active site was proposed by Emil Fischer in 1894 with the image of the key and the lock; in 1958 Daniel Koshland completed it with the induced-fit model, in which the active site changes shape when the substrate binds, wrapping round it and deforming it towards the transition state.

The effectiveness of enzymes far exceeds that of artificial catalysts. Catalase, present in the liver, in the blood and in almost all cells that use oxygen, decomposes the hydrogen peroxide that forms as a by-product of metabolism: each molecule of enzyme transforms millions of molecules of it per second. The activation energies reported for the decomposition of hydrogen peroxide sum up the comparison: about $75\un{kJ/mol}$ without a catalyst, $56$ with iodide, $49$ with colloidal platinum, $23$ with catalase.

The rate of an enzymatic reaction depends on the concentration of the substrate in a characteristic way. At low concentrations the rate is proportional to $[\mathrm S]$; at high concentrations all the active sites are occupied, the enzyme works at its maximum rate $v_\text{max}$ and the rate no longer grows, as in a zero-order reaction. Leonor Michaelis and Maud Menten described this behaviour in 1913 with the equation

$$v=\frac{v_\text{max}[\mathrm S]}{K_\mathrm M+[\mathrm S]},$$

where $K_\mathrm M$, the **Michaelis constant**, is the concentration of substrate at which the rate is half the maximum.

Temperature has a double effect on enzymes. Up to a certain temperature the rate grows according to the Arrhenius equation; beyond it, the structure of the protein begins to come apart, the active site loses its shape and the enzyme stops working. This process, **denaturation**, is often irreversible, as happens to the white of a cooked egg. Human enzymes have a maximum of activity around body temperature; the enzymes of bacteria that live in hot springs withstand much higher temperatures. The polymerase of the bacterium *Thermus aquaticus*, discovered in a spring in Yellowstone Park, works at about $72\,^\circ\mathrm C$ and is the enzyme that makes possible the polymerase chain reaction, the technique used to copy DNA in diagnostic tests.

::: quotidiano Hydrogen peroxide on a wound
The $3\%$ hydrogen peroxide sold in pharmacies foams when it is poured on a graze. The bubbles are oxygen: the catalase of the cells and of the blood decomposes the hydrogen peroxide in a few seconds. The same solution, in the sink, stays calm, and in its dark bottle it keeps for months. The same contrast is seen on putting a drop of it on a slice of raw potato and on a slice of boiled potato: in the second, cooking has denatured the enzyme, and no foam appears.
:::

::: storia Arrhenius, van ’t Hoff and temperature
In 1884 the Dutch chemist Jacobus Henricus van ’t Hoff published the *Études de dynamique chimique*, in which he collected measurements of rates at different temperatures and proposed a relation between the rate constant and temperature, derived by analogy with the dependence of equilibrium constants. Five years later the Swede Svante Arrhenius, studying the hydrolysis of sugar catalysed by acids, interpreted the exponential relation with the idea that only a small part of the molecules, the “active” ones, takes part in the reaction, and that their proportion grows with temperature according to Boltzmann’s distribution law. The model of activated molecules, so natural today, was slow to be accepted; it found a justification in the collision theory of the 1910s and in the transition state theory of 1935. Van ’t Hoff received the first Nobel Prize in Chemistry in 1901, Arrhenius that of 1903, for the theory of electrolytic dissociation.
:::

## Common mistakes {#errori}

::: errore The catalyst shifts the equilibrium
A catalyst speeds up the forward and the reverse reactions to the same extent, and leaves the equilibrium composition unchanged. It makes the system reach equilibrium sooner and leaves the point of arrival unchanged; to obtain more product one must change the conditions, such as the temperature, the pressure or the concentrations.
:::

::: errore The catalyst stays out of the reaction
The catalyst takes part in the mechanism: it binds to the reactants, reacts with them, forms intermediates. Its distinguishing feature is that it is given back at the end of every cycle, and this is why it is absent from the overall equation. In the decomposition of hydrogen peroxide catalysed by iodide, the rate is proportional to the concentration of the catalyst.
:::

::: errore The rate always doubles every ten degrees
The ten-degree rule holds for activation energies around $50\un{kJ/mol}$ and at temperatures close to room temperature. With low barriers the rate changes little; with high barriers it can increase many times. At higher temperatures, for the same barrier, the effect of ten degrees is smaller.
:::

::: errore The activation energy coincides with the enthalpy of reaction
The activation energy measures the height of the barrier; the enthalpy of reaction measures the difference in level between reactants and products. A highly exothermic reaction can be extremely slow, like the combustion of paper at room temperature, and an endothermic reaction can be fast.
:::

::: errore Heating mainly increases the collisions
Between $25$ and $35\,^\circ\mathrm C$ the frequency of collisions increases by less than $2\%$, while the rate of a typical reaction almost doubles. The main effect of temperature is the increase in the fraction of collisions with an energy above the barrier.
:::

## Summary {#sintesi}

::: sintesi What to take with you
- To be transformed the reactants must overcome an energy barrier, the activation energy, which corresponds to the transition state or activated complex.
- The barrier of the reverse reaction is $E_\mathrm a'=E_\mathrm a-\Delta H$.
- Only a fraction $e^{-E_\mathrm a/(RT)}$ of the collisions has enough energy; this fraction, which is tiny, grows rapidly with temperature.
- The Arrhenius equation $k=A\,e^{-E_\mathrm a/(RT)}$ links the rate constant to temperature; the graph of $\ln k$ as a function of $1/T$ is a straight line of slope $-E_\mathrm a/R$.
- From two measurements, $\ln(k_2/k_1)=(E_\mathrm a/R)(1/T_1-1/T_2)$.
- Doubling every ten degrees at room temperature corresponds to $E_\mathrm a\simeq53\un{kJ/mol}$.
- At intermediates the profile has a minimum, at transition states a maximum; the rate-determining step has the highest transition state.
- A catalyst lowers the activation energy and leaves unchanged $\Delta H$ and the equilibrium; catalysis can be homogeneous, heterogeneous or enzymatic.
:::

## Glossary {#glossario}

- **Activation energy**: height of the energy barrier that separates the reactants from the transition state, in $\mathrm{kJ/mol}$.
- **Energy profile**: graph of the energy of the system as a function of the progress of the reaction.
- **Transition state** or **activated complex**: configuration of maximum energy along the reaction path.
- **Pre-exponential factor**: constant $A$ of the Arrhenius equation, linked to the frequency of collisions and to their orientation.
- **Arrhenius equation**: relation $k=A\,e^{-E_\mathrm a/(RT)}$ between rate constant and temperature.
- **Arrhenius plot**: graph of $\ln k$ as a function of $1/T$, a straight line of slope $-E_\mathrm a/R$.
- **Reaction intermediate**: species that forms in one step of the mechanism and is consumed in a later step.
- **Catalyst**: substance that speeds up a reaction by lowering its activation energy, and is found unchanged at the end.
- **Homogeneous catalysis**: catalysis in which catalyst and reactants are in the same phase.
- **Heterogeneous catalysis**: catalysis that takes place on the surface of a catalyst in a phase different from that of the reactants.
- **Adsorption**: binding of molecules to the surface of a solid.
- **Poisoning**: loss of activity of a catalyst caused by substances that occupy its active sites.
- **Enzyme**: biological catalyst, almost always a protein.
- **Active site**: region of the enzyme in which the substrate binds and is transformed.
- **Michaelis constant**: concentration of substrate at which the rate of an enzymatic reaction is half the maximum.
- **Denaturation**: loss of the three-dimensional structure of a protein, which cancels its activity.
- **$Q_{10}$ coefficient**: ratio between the rates of a process at two temperatures ten degrees apart.

## Exercises {#esercizi}

The exercises are divided into three levels. Unless otherwise stated, use $R=8.314\un{J/(mol\,K)}$ and assume that the pre-exponential factor changes neither with temperature nor with the catalyst.

::: esercizio The barrier backwards [base]
A reaction has an activation energy of $120\un{kJ/mol}$ and an enthalpy of reaction of $-40\un{kJ/mol}$. Calculate the activation energy of the reverse reaction. A catalyst lowers the forward barrier to $90\un{kJ/mol}$: what is the reverse barrier now?
>>> soluzione
The reverse barrier is $E_\mathrm a'=E_\mathrm a-\Delta H$, that is, $120-(-40)=160\un{kJ/mol}$. With the catalyst the difference in level between reactants and products stays the same, and the reverse barrier becomes $90+40=130\un{kJ/mol}$; it is lowered by the same $30\un{kJ/mol}$ as the forward barrier.
:::

::: esercizio What a catalyst changes [base]
For each quantity say whether a catalyst changes it: activation energy of the forward reaction; activation energy of the reverse reaction; enthalpy of reaction; rate constant of the forward reaction; composition of the mixture at equilibrium; time needed to reach equilibrium.
>>> soluzione
The catalyst lowers the two activation energies, by the same amount, increases the forward rate constant (and the reverse one) and reduces the time needed to reach equilibrium. It leaves unchanged the enthalpy of reaction and the equilibrium composition, which depend only on the initial and final states.
:::

::: esercizio Ten degrees at a time [base]
A reaction doubles its rate for each increase in temperature of $10\,^\circ\mathrm C$. By what factor does the rate change on going from $20$ to $50\,^\circ\mathrm C$? And on going from $20$ to $0\,^\circ\mathrm C$?
>>> soluzione
From $20$ to $50\,^\circ\mathrm C$ there are three intervals of ten degrees: the rate increases by a factor of $2^3=8$. From $20$ to $0\,^\circ\mathrm C$ there are two intervals backwards: the rate is reduced to $1/2^2=1/4$. The calculation assumes that the rule holds over the whole interval, which the Arrhenius equation guarantees only approximately.
:::

::: esercizio A tiny fraction [base]
Calculate the fraction $e^{-E_\mathrm a/(RT)}$ for a barrier of $40\un{kJ/mol}$ at $300\un{K}$ and at $600\un{K}$. By how many times does it increase?
>>> soluzione
At $300\un{K}$ the ratio $E_\mathrm a/(RT)$ is $40{,}000/(8.314\times300)=16.04$, and the fraction is $e^{-16.04}\simeq1.1\times10^{-7}$. At $600\un{K}$ the exponent is halved, $8.02$, and the fraction is $3.3\times10^{-4}$. Doubling the absolute temperature increases the fraction by about $3\times10^3$ times.
:::

::: esercizio The cycle of nitrogen oxides [base]
In the stratosphere nitrogen monoxide takes part in the mechanism
$$\begin{aligned}
\mathrm{NO}+\mathrm{O_3}&\longrightarrow\mathrm{NO_2}+\mathrm{O_2},\\
\mathrm{NO_2}+\mathrm O&\longrightarrow\mathrm{NO}+\mathrm{O_2}.
\end{aligned}$$
Write the overall reaction and identify the catalyst and the intermediate.
>>> soluzione
Adding the two steps and cancelling the species that appear on both sides we obtain $\mathrm{O_3}+\mathrm O\to2\,\mathrm{O_2}$, the same overall reaction as the chlorine cycle. Nitrogen monoxide is consumed in the first step and forms again in the second: it is the catalyst. Nitrogen dioxide forms in the first and is consumed in the second: it is the intermediate.
:::

::: esercizio Activation energy from two measurements [medio]
The rate constant of a reaction is $2.0\times10^{-3}\un{s^{-1}}$ at $300\un{K}$ and $8.0\times10^{-3}\un{s^{-1}}$ at $320\un{K}$. Calculate the activation energy.
>>> soluzione
From the two-temperature formula,
$$E_\mathrm a=\frac{R\ln(k_2/k_1)}{1/T_1-1/T_2}=\frac{8.314\times\ln4}{\dfrac1{300}-\dfrac1{320}}\un{J/mol}.$$
The numerator is $11.53\un{J/(mol\,K)}$, the denominator $2.083\times10^{-4}\un{K^{-1}}$, and $E_\mathrm a\simeq5.53\times10^4\un{J/mol}=55.3\un{kJ/mol}$.
:::

::: esercizio How much faster [medio]
A reaction has an activation energy of $80\un{kJ/mol}$. By how many times does the rate constant increase on going from $25$ to $45\,^\circ\mathrm C$? What would the rule of doubling every ten degrees predict?
>>> soluzione
$$\ln\frac{k_2}{k_1}=\frac{80{,}000}{8.314}\left(\frac1{298.15}-\frac1{318.15}\right)=2.029,$$
so $k_2/k_1\simeq7.6$. The doubling rule would predict $2^2=4$: with a barrier of $80\un{kJ/mol}$, higher than $53\un{kJ/mol}$, the reaction is more sensitive to temperature than the rule suggests.
:::

::: esercizio Platinum and enzyme [medio]
For the decomposition of hydrogen peroxide the reported activation energies are $75\un{kJ/mol}$ without a catalyst, $49\un{kJ/mol}$ with colloidal platinum and $23\un{kJ/mol}$ with catalase. Estimate by how many times the two catalysts increase the rate constant at $25\,^\circ\mathrm C$, assuming an unchanged pre-exponential factor.
>>> soluzione
With platinum the barrier falls by $26\un{kJ/mol}$; the exponent is $26{,}000/(8.314\times298.15)=10.49$, and the factor is $e^{10.49}\simeq3.6\times10^4$. With catalase it falls by $52\un{kJ/mol}$, and the factor is $e^{20.98}\simeq1.3\times10^9$. The estimate is rough, because the pre-exponential factor changes from one path to the other; the order of magnitude shows nevertheless the enormous advantage of the enzyme.
:::

::: esercizio Accelerated stability [medio]
To estimate how long a drug keeps, it is stored at $40\,^\circ\mathrm C$ and is found to lose $5\%$ of its active ingredient in $6$ months. The degradation has an activation energy of $85\un{kJ/mol}$. In how much time would the same loss occur at $25\,^\circ\mathrm C$?
>>> soluzione
The ratio between the constants at $40$ and at $25\,^\circ\mathrm C$ is
$$\exp\!\left[\frac{85{,}000}{8.314}\left(\frac1{298.15}-\frac1{313.15}\right)\right]=e^{1.643}\simeq5.2.$$
At $25\,^\circ\mathrm C$ the degradation is about five times slower, and the same loss requires about $6\times5.2\simeq31$ months, a little more than two and a half years. The accelerated stability tests of the pharmaceutical industry are based on this type of extrapolation, which holds only if the mechanism of degradation does not change between the two temperatures.
:::

::: esercizio A profile with two humps [medio]
In a two-step mechanism, measured from the level of the reactants, the first transition state is at $+60\un{kJ/mol}$, the intermediate at $+20\un{kJ/mol}$, the second transition state at $+45\un{kJ/mol}$ and the products at $-30\un{kJ/mol}$. Which is the rate-determining step? What are the enthalpy of reaction and the overall activation energy? What barrier must the reverse reaction overcome?
>>> soluzione
The rate-determining step is the first, which has the highest transition state. The enthalpy of reaction is $-30\un{kJ/mol}$ and the overall activation energy $60\un{kJ/mol}$. The reverse reaction starts from the products and must reach the highest transition state: $60-(-30)=90\un{kJ/mol}$. In the reverse direction the slow step stays the same, travelled backwards.
:::

::: esercizio When the rule holds [avanzato]
Calculate the activation energy for which the rate constant doubles exactly between $25$ and $35\,^\circ\mathrm C$, and that for which it doubles between $100$ and $110\,^\circ\mathrm C$. Explain the difference.
>>> soluzione
$$\begin{aligned}
E_\mathrm a(25\to35)&=\frac{8.314\ln2}{1/298.15-1/308.15}\simeq52.9\un{kJ/mol},\\
E_\mathrm a(100\to110)&=\frac{8.314\ln2}{1/373.15-1/383.15}\simeq82.4\un{kJ/mol}.
\end{aligned}$$
The difference $1/T_1-1/T_2$ for a fixed interval of ten degrees is about $10/T^2$ and decreases at high temperature: to obtain the same doubling a higher barrier is needed.
:::

::: esercizio Fever [avanzato]
An enzymatic process has an apparent activation energy of $50\un{kJ/mol}$. By how much does its rate increase when body temperature goes from $37$ to $40\,^\circ\mathrm C$, if the enzyme stays intact? Why does the rate decrease at much higher temperatures?
>>> soluzione
$$\ln\frac{k_2}{k_1}=\frac{50{,}000}{8.314}\left(\frac1{310.15}-\frac1{313.15}\right)=0.186,$$
so the rate grows by about $20\%$. At much higher temperatures denaturation prevails: the protein loses the shape of its active site, and the number of active enzyme molecules decreases faster than the rate constant of each one grows.
:::

::: esercizio Reading an Arrhenius plot [avanzato]
The straight line of the Arrhenius plot of a unimolecular reaction has slope $-7.22\times10^3\un{K}$ and intercept $\ln A=23.0$, with $k$ in $\mathrm{s^{-1}}$. Calculate the activation energy, the pre-exponential factor and the rate constant at $25\,^\circ\mathrm C$.
>>> soluzione
The activation energy is the product of $R$ and the slope with its sign changed, $7.22\times10^3\un{K}$, and is $E_\mathrm a\simeq60.0\un{kJ/mol}$. The pre-exponential factor is $A=e^{23.0}\simeq9.7\times10^9\un{s^{-1}}$. At $298.15\un{K}$, $\ln k=23.0-7220/298.15=-1.22$, and $k\simeq0.30\un{s^{-1}}$. The values correspond to the reaction of the figure of the Arrhenius plot.
:::

::: esercizio A reaction that slows down on heating [avanzato]
In a mechanism with a fast equilibrium followed by a slow step, the enthalpy of the first equilibrium is $-30\un{kJ/mol}$ and the activation energy of the slow step is $20\un{kJ/mol}$. What is the apparent activation energy? By what factor does the rate change between $25$ and $35\,^\circ\mathrm C$?
>>> soluzione
The apparent activation energy is the sum $20+(-30)=-10\un{kJ/mol}$. The factor is
$$\exp\!\left[\frac{-10{,}000}{8.314}\left(\frac1{298.15}-\frac1{308.15}\right)\right]=e^{-0.131}\simeq0.88:$$
the rate decreases by about $12\%$. On heating, the exothermic equilibrium shifts towards the reactants and the intermediate becomes scarcer, which prevails over the acceleration of the slow step.
:::

::: esercizio An enzyme that becomes saturated [avanzato]
Using the Michaelis–Menten equation, calculate the rate of an enzymatic reaction, as a fraction of $v_\text{max}$, for substrate concentrations equal to $0.1$, $1$, $4$ and $9$ times $K_\mathrm M$. Explain why the reaction is approximately of the first order at low concentrations and approximately of order zero at high ones.
>>> soluzione
The fraction $v/v_\text{max}=[\mathrm S]/(K_\mathrm M+[\mathrm S])$ is $0.1/1.1\simeq0.091$, $0.5$, $0.8$ and $0.9$. When $[\mathrm S]\ll K_\mathrm M$ the denominator is almost equal to $K_\mathrm M$, and $v\simeq(v_\text{max}/K_\mathrm M)[\mathrm S]$: first order. When $[\mathrm S]\gg K_\mathrm M$ the denominator is almost equal to $[\mathrm S]$, and $v\simeq v_\text{max}$, independent of the concentration: order zero, because all the active sites are occupied.
:::

## Sources {#fonti}

The text, figures, examples and exercises of this chapter are original; the data on the reaction of the Arrhenius plot, the decomposing reagent, the drug and the profiles with several steps are illustrative, as is the duration of the milk in the example of the cold chain. For the choice and order of the topics the main reference is the textbook by R. H. Petrucci, F. G. Herring, J. D. Madura and C. Bissonnette, *General Chemistry: Principles and Modern Applications*, 11th edition, Pearson Canada, Toronto, 2017, sections 20-8–20-11. The numerical data come from the following sources.

1. Gas constant, Boltzmann constant and Planck constant: CODATA 2022 recommended values.
2. Enthalpy of decomposition of hydrogen peroxide in solution: standard enthalpies of formation of $\mathrm{H_2O_2(aq)}$ and $\mathrm{H_2O(l)}$ from the NBS tables, D. D. Wagman et al., J. Phys. Chem. Ref. Data 11 (1982), supplement 2.
3. Activation energies of the decomposition of hydrogen peroxide without a catalyst and with iodide, colloidal platinum and catalase: E. A. Moelwyn-Hughes, *Physical Chemistry*, Pergamon Press, in the compilation reported by F. Senese, General Chemistry Online, Frostburg State University.
4. Catalytic cycle of chlorine and number of ozone molecules destroyed by one chlorine atom: M. J. Molina and F. S. Rowland, Nature 249 (1974) 810; U.S. Environmental Protection Agency, materials on the science of ozone; World Meteorological Organization, Scientific Assessment of Ozone Depletion 2022.
5. For the history and the models: J. H. van ’t Hoff, *Études de dynamique chimique*, Amsterdam, 1884; S. Arrhenius, Z. Phys. Chem. 4 (1889) 226; H. Eyring, J. Chem. Phys. 3 (1935) 107; M. G. Evans and M. Polanyi, Trans. Faraday Soc. 31 (1935) 875; E. Fischer, Ber. Dtsch. Chem. Ges. 27 (1894) 2985; D. E. Koshland, Proc. Natl. Acad. Sci. USA 44 (1958) 98; L. Michaelis and M. L. Menten, Biochem. Z. 49 (1913) 333; T. D. Brock and H. Freeze, J. Bacteriol. 98 (1969) 289; Nobel Prizes in Chemistry 1901, 1903, 1912 and 1995.

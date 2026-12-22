---
unit: chemistry-06
titolo: Ionic bonding and electrostatic interactions
sottotitolo: Ions, crystals and lattice energy
volume: Chemistry volume
fonte: Original text; main reference Petrucci et al., General Chemistry, 11th ed., §3-1, 3-5, 9-2, 10-1, 12-6, 12-7
---

## Before you start {#apertura}

On the shores of a salt lake on the volcanic planet the station collects white crystals shaped like small cubes. In the solid state they do not conduct electric current; dissolved in water they give a solution that conducts it well; they melt only at temperatures of several hundred degrees, and when struck with a hammer they break along flat surfaces. These are the typical properties of **ionic compounds**, and sodium chloride, common table salt, which melts at $801\,^\circ\mathrm{C}$, is the best-known example.

The chapter [Periodicity and effective charge](unit:chemistry-05) showed that tearing an electron from a sodium atom requires energy, and that a chlorine atom releases some on capturing it, but less than is needed for the sodium. Yet sodium and chlorine react violently, and the product is one of the most stable solids known. The key lies in the attraction between ions of opposite charge, which once formed arrange themselves in an ordered crystal and release much more energy than was spent to form them. This chapter follows the energy balance from the isolated atom to the crystal, and shows how the charge and size of the ions determine its properties.

::: obiettivi
- identify the valence electrons and write the Lewis symbols of the representative elements;
- predict the charge of the ions of the main groups and write the formulas and names of ionic compounds;
- calculate the energy of a pair of ions with Coulomb’s law;
- describe the lattice of sodium chloride and calculate the density of a crystal from its cell;
- construct a Born–Haber cycle and derive the lattice energy from it;
- explain how the charge and radius of the ions affect lattice energy and melting temperature;
- place a bond between ionic and covalent on the basis of the difference in electronegativity.
:::

The chapter uses ionisation energies, electron affinities and ionic radii from the previous chapter, and the enthalpies of formation of [Thermochemistry and calorimetry](unit:chemistry-16). The bond in which electrons are shared instead of transferred is the subject of [Covalent bonding and bond energy](unit:chemistry-07).

## Valence electrons and Lewis symbols {#valenza}

The chemistry of an element depends mainly on the electrons of the outermost shell, the **valence electrons**. For the main group elements their number is read from the periodic table: one for the alkali metals, two for the alkaline earth metals, and in the groups from $13$ to $18$ the group number minus ten. The inner electrons, which form the core with the configuration of the preceding noble gas, do not take part in ordinary bonds.

In 1916, independently, the American chemist Gilbert Newton Lewis and the German physicist Walther Kossel observed that atoms tend to lose, gain or share electrons until they reach the configuration of a noble gas, that is, eight electrons in the outer shell for almost all the elements, two for hydrogen and lithium. This is the **octet rule**, an empirical rule with numerous exceptions but extremely useful for the elements of the second and third periods.

Lewis introduced a compact notation: the **Lewis symbol** of an element is its chemical symbol surrounded by as many dots as it has valence electrons. The dots are arranged on the four sides of the symbol, one per side as long as possible, and then in pairs.

::: figura lewis
{"w":640,"h":250,"items":[{"t":"text","p":[70,67],"s":"Li","c":"ax","size":20},{"t":"circle","p":[70,40,2.6],"c":"force"},{"t":"text","p":[142,67],"s":"Be","c":"ax","size":20},{"t":"circle","p":[142,40,2.6],"c":"force"},{"t":"circle","p":[162,60,2.6],"c":"force"},{"t":"text","p":[214,67],"s":"B","c":"ax","size":20},{"t":"circle","p":[214,40,2.6],"c":"force"},{"t":"circle","p":[234,60,2.6],"c":"force"},{"t":"circle","p":[214,80,2.6],"c":"force"},{"t":"text","p":[286,67],"s":"C","c":"ax","size":20},{"t":"circle","p":[286,40,2.6],"c":"force"},{"t":"circle","p":[306,60,2.6],"c":"force"},{"t":"circle","p":[286,80,2.6],"c":"force"},{"t":"circle","p":[266,60,2.6],"c":"force"},{"t":"text","p":[358,67],"s":"N","c":"ax","size":20},{"t":"circle","p":[354,40,2.6],"c":"force"},{"t":"circle","p":[362,40,2.6],"c":"force"},{"t":"circle","p":[378,60,2.6],"c":"force"},{"t":"circle","p":[358,80,2.6],"c":"force"},{"t":"circle","p":[338,60,2.6],"c":"force"},{"t":"text","p":[430,67],"s":"O","c":"ax","size":20},{"t":"circle","p":[426,40,2.6],"c":"force"},{"t":"circle","p":[434,40,2.6],"c":"force"},{"t":"circle","p":[450,56,2.6],"c":"force"},{"t":"circle","p":[450,64,2.6],"c":"force"},{"t":"circle","p":[430,80,2.6],"c":"force"},{"t":"circle","p":[410,60,2.6],"c":"force"},{"t":"text","p":[502,67],"s":"F","c":"ax","size":20},{"t":"circle","p":[498,40,2.6],"c":"force"},{"t":"circle","p":[506,40,2.6],"c":"force"},{"t":"circle","p":[522,56,2.6],"c":"force"},{"t":"circle","p":[522,64,2.6],"c":"force"},{"t":"circle","p":[498,80,2.6],"c":"force"},{"t":"circle","p":[506,80,2.6],"c":"force"},{"t":"circle","p":[482,60,2.6],"c":"force"},{"t":"text","p":[574,67],"s":"Ne","c":"ax","size":20},{"t":"circle","p":[570,40,2.6],"c":"force"},{"t":"circle","p":[578,40,2.6],"c":"force"},{"t":"circle","p":[594,56,2.6],"c":"force"},{"t":"circle","p":[594,64,2.6],"c":"force"},{"t":"circle","p":[570,80,2.6],"c":"force"},{"t":"circle","p":[578,80,2.6],"c":"force"},{"t":"circle","p":[554,56,2.6],"c":"force"},{"t":"circle","p":[554,64,2.6],"c":"force"},{"t":"text","p":[70,157],"s":"Na","c":"ax","size":20},{"t":"circle","p":[70,130,2.6],"c":"force"},{"t":"text","p":[142,157],"s":"Mg","c":"ax","size":20},{"t":"circle","p":[142,130,2.6],"c":"force"},{"t":"circle","p":[162,150,2.6],"c":"force"},{"t":"text","p":[214,157],"s":"Al","c":"ax","size":20},{"t":"circle","p":[214,130,2.6],"c":"force"},{"t":"circle","p":[234,150,2.6],"c":"force"},{"t":"circle","p":[214,170,2.6],"c":"force"},{"t":"text","p":[286,157],"s":"Si","c":"ax","size":20},{"t":"circle","p":[286,130,2.6],"c":"force"},{"t":"circle","p":[306,150,2.6],"c":"force"},{"t":"circle","p":[286,170,2.6],"c":"force"},{"t":"circle","p":[266,150,2.6],"c":"force"},{"t":"text","p":[358,157],"s":"P","c":"ax","size":20},{"t":"circle","p":[354,130,2.6],"c":"force"},{"t":"circle","p":[362,130,2.6],"c":"force"},{"t":"circle","p":[378,150,2.6],"c":"force"},{"t":"circle","p":[358,170,2.6],"c":"force"},{"t":"circle","p":[338,150,2.6],"c":"force"},{"t":"text","p":[430,157],"s":"S","c":"ax","size":20},{"t":"circle","p":[426,130,2.6],"c":"force"},{"t":"circle","p":[434,130,2.6],"c":"force"},{"t":"circle","p":[450,146,2.6],"c":"force"},{"t":"circle","p":[450,154,2.6],"c":"force"},{"t":"circle","p":[430,170,2.6],"c":"force"},{"t":"circle","p":[410,150,2.6],"c":"force"},{"t":"text","p":[502,157],"s":"Cl","c":"ax","size":20},{"t":"circle","p":[498,130,2.6],"c":"force"},{"t":"circle","p":[506,130,2.6],"c":"force"},{"t":"circle","p":[522,146,2.6],"c":"force"},{"t":"circle","p":[522,154,2.6],"c":"force"},{"t":"circle","p":[498,170,2.6],"c":"force"},{"t":"circle","p":[506,170,2.6],"c":"force"},{"t":"circle","p":[482,150,2.6],"c":"force"},{"t":"text","p":[574,157],"s":"Ar","c":"ax","size":20},{"t":"circle","p":[570,130,2.6],"c":"force"},{"t":"circle","p":[578,130,2.6],"c":"force"},{"t":"circle","p":[594,146,2.6],"c":"force"},{"t":"circle","p":[594,154,2.6],"c":"force"},{"t":"circle","p":[570,170,2.6],"c":"force"},{"t":"circle","p":[578,170,2.6],"c":"force"},{"t":"circle","p":[554,146,2.6],"c":"force"},{"t":"circle","p":[554,154,2.6],"c":"force"},{"t":"text","p":[20,64],"s":"2","c":"muted","size":12},{"t":"text","p":[20,154],"s":"3","c":"muted","size":12},{"t":"text","p":[70,212],"s":"1","c":"muted","size":11},{"t":"text","p":[142,212],"s":"2","c":"muted","size":11},{"t":"text","p":[214,212],"s":"13","c":"muted","size":11},{"t":"text","p":[286,212],"s":"14","c":"muted","size":11},{"t":"text","p":[358,212],"s":"15","c":"muted","size":11},{"t":"text","p":[430,212],"s":"16","c":"muted","size":11},{"t":"text","p":[502,212],"s":"17","c":"muted","size":11},{"t":"text","p":[574,212],"s":"18","c":"muted","size":11},{"t":"text","p":[320,236],"s":"group","c":"muted","size":11}]}
---
The Lewis symbols of the elements of the second and third periods. The elements of the same group have the same number of valence electrons and the same symbol, apart from the letter; the noble gases have the complete octet.
:::

## The ions of the representative elements {#ioni}

A metal with few valence electrons and a low ionisation energy gives them up easily, and becomes a cation with the configuration of the preceding noble gas. A non-metal with many valence electrons and a high electron affinity acquires some until it completes the octet, and becomes an anion with the configuration of the following noble gas. The charges of the most common monatomic ions can therefore be read from the position in the table.

| Group | valence electrons | typical ion | examples |
|---|---|---|---|
| $1$ | $1$ | $\mathrm{M^+}$ | $\mathrm{Li^+}$, $\mathrm{Na^+}$, $\mathrm{K^+}$ |
| $2$ | $2$ | $\mathrm{M^{2+}}$ | $\mathrm{Mg^{2+}}$, $\mathrm{Ca^{2+}}$, $\mathrm{Ba^{2+}}$ |
| $13$ | $3$ | $\mathrm{M^{3+}}$ | $\mathrm{Al^{3+}}$ |
| $15$ | $5$ | $\mathrm{X^{3-}}$ | $\mathrm{N^{3-}}$ |
| $16$ | $6$ | $\mathrm{X^{2-}}$ | $\mathrm{O^{2-}}$, $\mathrm{S^{2-}}$ |
| $17$ | $7$ | $\mathrm{X^-}$ | $\mathrm{F^-}$, $\mathrm{Cl^-}$, $\mathrm{Br^-}$ |

The upper limit to the charge of a cation is fixed by the successive ionisation energies, which the previous chapter showed to jump abruptly when the core is reached. Magnesium stops at $\mathrm{Mg^{2+}}$, because the third electron would belong to the complete $2p$ shell. For anions the limit is the opposite one: adding electrons to an ion that is already negative costs energy, and only the presence of the cations in the crystal makes ions such as $\mathrm{O^{2-}}$ and $\mathrm{N^{3-}}$ possible.

Transition metals often form ions of different charge, because they first lose the $ns$ electrons and then a variable number of $(n-1)d$ electrons: iron forms $\mathrm{Fe^{2+}}$ and $\mathrm{Fe^{3+}}$, copper $\mathrm{Cu^+}$ and $\mathrm{Cu^{2+}}$. These ions in general do not have the configuration of a noble gas, and the octet rule does not apply.

Many ionic compounds contain **polyatomic ions**, groups of atoms covalently bound to one another that carry an overall charge. The most common are the ammonium ion $\mathrm{NH_4^+}$, hydroxide $\mathrm{OH^-}$, nitrate $\mathrm{NO_3^-}$, carbonate $\mathrm{CO_3^{2-}}$, sulfate $\mathrm{SO_4^{2-}}$ and phosphate $\mathrm{PO_4^{3-}}$. In the solid and in solution they behave as a single entity.

::: figura trasferimento
{"w":640,"h":175,"items":[{"t":"text","p":[70,90],"s":"Na","c":"ax","size":24},{"t":"circle","p":[96,82,3],"c":"force"},{"t":"text","p":[150,90],"s":"+","c":"muted","size":22},{"t":"text","p":[230,90],"s":"Cl","c":"ax","size":24},{"t":"circle","p":[234,58,3],"c":"force2"},{"t":"circle","p":[242,58,3],"c":"force2"},{"t":"circle","p":[260,76,3],"c":"force2"},{"t":"circle","p":[260,88,3],"c":"force2"},{"t":"circle","p":[234,104,3],"c":"force2"},{"t":"circle","p":[242,104,3],"c":"force2"},{"t":"circle","p":[210,80,3],"c":"force2"},{"t":"poly","pts":[[98,76],[140,40],[195,52],[204,76]],"c":"force","w":1.4},{"t":"arrow","p":[200,70,205,78],"c":"force","w":1.4,"head":6},{"t":"arrow","p":[290,82,350,82],"c":"ax","w":2,"head":9},{"t":"text","p":[400,90],"s":"Na⁺","c":"ax","size":24},{"t":"text","p":[470,90],"s":"[","c":"ax","size":30},{"t":"text","p":[510,90],"s":"Cl","c":"ax","size":24},{"t":"text","p":[560,90],"s":"]⁻","c":"ax","size":30},{"t":"circle","p":[510,58,3],"c":"force2"},{"t":"circle","p":[518,58,3],"c":"force2"},{"t":"circle","p":[538,78,3],"c":"force2"},{"t":"circle","p":[538,86,3],"c":"force2"},{"t":"circle","p":[510,104,3],"c":"force2"},{"t":"circle","p":[518,104,3],"c":"force2"},{"t":"circle","p":[490,78,3],"c":"force2"},{"t":"circle","p":[490,86,3],"c":"force"},{"t":"text","p":[70,150],"s":"[Ne] 3s¹","c":"muted","size":12},{"t":"text","p":[230,150],"s":"[Ne] 3s² 3p⁵","c":"muted","size":12},{"t":"text","p":[400,150],"s":"[Ne]","c":"muted","size":12},{"t":"text","p":[515,150],"s":"[Ar]","c":"muted","size":12}]}
---
The formation of sodium chloride described with Lewis symbols. Sodium gives up its valence electron to chlorine; both ions reach the configuration of a noble gas, neon for sodium and argon for chlorine.
:::

## Formulas and names of ionic compounds {#formule}

An ionic compound is electrically neutral: the sum of the positive charges is equal to the sum of the negative charges. The **formula** of an ionic compound therefore gives the simplest ratio between the numbers of cations and anions that guarantees neutrality. Calcium forms $\mathrm{Ca^{2+}}$, chlorine $\mathrm{Cl^-}$: two chloride ions are needed for each calcium ion, and the formula is $\mathrm{CaCl_2}$. Aluminium and oxygen form $\mathrm{Al^{3+}}$ and $\mathrm{O^{2-}}$; the least common multiple of the charges is $6$, and the formula is $\mathrm{Al_2O_3}$. A polyatomic ion that is repeated is enclosed in brackets: ammonium sulfate is $(\mathrm{NH_4})_2\mathrm{SO_4}$.

The formula of an ionic compound does not describe a molecule. In the crystal of sodium chloride there are no isolated $\mathrm{Na{-}Cl}$ pairs, because each ion is surrounded by many ions of opposite charge, and the formula indicates only the ratio of one to one. This is why, when speaking of ionic compounds, the term **formula unit** is preferred to that of molecule.

The names follow simple rules. The name of the cation comes before that of the anion: for monatomic anions the root of the element takes the suffix “-ide”: sodium chloride, calcium fluoride, potassium sulfide, magnesium nitride, aluminium oxide. For metals that form several cations the charge is indicated by a Roman numeral in brackets, according to the notation proposed by Alfred Stock: iron(II) chloride, $\mathrm{FeCl_2}$, and iron(III) chloride, $\mathrm{FeCl_3}$. The traditional names, still in use, distinguish the two charges with the suffixes “-ous” and “-ic”: ferrous chloride and ferric chloride.

::: esempio Formulas from charges
Write the formula and name of the compounds formed by magnesium and nitrogen, by potassium and sulfur, and by sodium and the phosphate ion.

Magnesium forms $\mathrm{Mg^{2+}}$, nitrogen $\mathrm{N^{3-}}$: for neutrality three magnesium ions, charge $+6$, and two nitride ions, charge $-6$, are needed. The formula is $\mathrm{Mg_3N_2}$, magnesium nitride. Potassium forms $\mathrm{K^+}$, sulfur $\mathrm{S^{2-}}$: $\mathrm{K_2S}$, potassium sulfide. The phosphate ion has charge $-3$: $\mathrm{Na_3PO_4}$, sodium phosphate.
:::

## The attraction between ions {#coulomb}

Two electric charges $q_1$ and $q_2$ at a distance $r$ attract or repel each other with a potential energy given by **Coulomb’s law**:

$$E=\frac{1}{4\pi\varepsilon_0}\,\frac{q_1q_2}{r},\qquad\frac{1}{4\pi\varepsilon_0}=8.988\times10^{9}\un{N\,m^2/C^2}.$$

For opposite charges $E$ is negative and becomes more negative as the distance decreases: the charges attract. The absolute value grows with the product of the charges and decreases with distance, as $1/r$.

For an isolated pair of ions $\mathrm{Na^+}$ and $\mathrm{Cl^-}$ in the gas phase the equilibrium distance between the nuclei is about $236\un{pm}$. At that distance the Coulomb energy is
$$E=-\frac{8.988\times10^9\times(1.602\times10^{-19})^2}{2.36\times10^{-10}}\un{J}\simeq-9.78\times10^{-19}\un{J},$$
that is, $-6.10\un{eV}$ per pair and about $-589\un{kJ}$ per mole of pairs. The previous chapter calculated that transforming one mole of gaseous atoms of sodium and of chlorine into gaseous ions far apart costs $147\un{kJ}$; bringing the ions together gives back four times as much, and the pair of ions is distinctly more stable than the separate atoms.

The ions, however, cannot come closer indefinitely. When the electron clouds begin to overlap, the Pauli principle and the repulsion between the nuclei produce a repulsive force that grows very rapidly as the distance decreases. The equilibrium distance is the one at which attraction and repulsion balance, and the energy is at its minimum.

::: figura coulomb
{"w":640,"h":265,"items":[{"t":"line","p":[80,60,600,60],"c":"ax","w":1.2},{"t":"arrow","p":[80,250,80,20],"c":"ax","w":1.6,"head":9},{"t":"text","p":[88,26],"s":"energy (kJ/mol)","c":"ax","size":13,"a":"start"},{"t":"text","p":[598,82],"s":"distance (pm)","c":"ax","size":13,"a":"end"},{"t":"line","p":[125,56,125,64],"c":"ax","w":1.2},{"t":"text","p":[125,48],"s":"200","c":"muted","size":11},{"t":"line","p":[215,56,215,64],"c":"ax","w":1.2},{"t":"text","p":[215,48],"s":"300","c":"muted","size":11},{"t":"line","p":[305,56,305,64],"c":"ax","w":1.2},{"t":"text","p":[305,48],"s":"400","c":"muted","size":11},{"t":"line","p":[395,56,395,64],"c":"ax","w":1.2},{"t":"text","p":[395,48],"s":"500","c":"muted","size":11},{"t":"line","p":[76,126,84,126],"c":"ax","w":1.2},{"t":"text","p":[72,130],"s":"−200","c":"muted","size":11,"a":"end"},{"t":"line","p":[76,192,84,192],"c":"ax","w":1.2},{"t":"text","p":[72,196],"s":"−400","c":"muted","size":11,"a":"end"},{"t":"line","p":[76,258,84,258],"c":"ax","w":1.2},{"t":"text","p":[72,262],"s":"−600","c":"muted","size":11,"a":"end"},{"t":"plot","o":[80,60],"sx":0.9,"sy":0.33,"pts":[[75,-617.4909227],[80,-604.067207],[85,-591.2147132],[90,-578.89774],[95,-567.0835004],[100,-555.7418304],[105,-544.8449318],[110,-534.3671446],[115,-524.2847457],[120,-514.5757689],[125,-505.2198458],[130,-496.1980629],[135,-487.4928337],[140,-479.0877848],[145,-470.9676529],[150,-463.118192],[155,-455.5260905],[160,-448.1788955],[165,-441.0649448],[170,-434.173305],[175,-427.4937157],[180,-421.0165382],[185,-414.7327093],[190,-408.6336988],[195,-402.7114713],[200,-396.9584503],[205,-391.3674862],[210,-385.9318267],[215,-380.6450893],[220,-375.5012368],[225,-370.4945536],[230,-365.6196253],[235,-360.8713184],[240,-356.2447631],[245,-351.7353357],[250,-347.338644],[255,-343.0505126],[260,-338.8669698],[265,-334.7842352],[270,-330.7987086],[275,-326.9069591],[280,-323.1057153],[285,-319.3918566],[290,-315.7624036],[295,-312.2145115],[300,-308.7454613],[305,-305.3526541],[310,-302.0336035],[315,-298.7859303],[320,-295.6073566],[325,-292.4957002],[330,-289.44887],[335,-286.464861],[340,-283.5417502],[345,-280.6776921],[350,-277.8709152],[355,-275.119718],[360,-272.4224659],[365,-269.7775876],[370,-267.1835723],[375,-264.6389669],[380,-262.1423728],[385,-259.6924441],[390,-257.2878844],[395,-254.9274451],[400,-252.6099229],[405,-250.3341578],[410,-248.0990314],[415,-245.9034648],[420,-243.7464168],[425,-241.6268828],[430,-239.5438924],[435,-237.4965087],[440,-235.4838264],[445,-233.5049708],[450,-231.559096],[455,-229.6453845],[460,-227.7630452],[465,-225.9113132],[470,-224.0894477],[475,-222.2967322],[480,-220.5324724],[485,-218.7959962],[490,-217.0866525],[495,-215.4038102],[500,-213.7468578],[505,-212.1152024],[510,-210.5082691],[515,-208.9255002],[520,-207.3663546],[525,-205.8303076],[530,-204.3168494],[535,-202.8254855],[540,-201.3557357],[545,-199.9071332],[550,-198.4792251],[555,-197.0715711],[560,-195.6837431],[565,-194.3153253],[570,-192.9659133]],"c":"force2","w":1.6,"dash":true},{"t":"plot","o":[80,60],"sx":0.9,"sy":0.33,"pts":[[55,-445.4164742],[58,-464.1155585],[61,-479.2674517],[64,-491.418156],[67,-501.0267889],[70,-508.4802288],[73,-514.1051431],[76,-518.1778932],[79,-520.9327129],[82,-522.5684783],[85,-523.2543252],[88,-523.1343215],[91,-522.3313632],[94,-520.950429],[97,-519.0813069],[100,-516.8008813],[103,-514.1750577],[106,-511.2603831],[109,-508.1054155],[112,-504.7518815],[115,-501.2356577],[118,-497.5876039],[121,-493.8342714],[124,-489.9985075],[127,-486.0999696],[130,-482.1555662],[133,-478.1798337],[136,-474.1852593],[139,-470.1825585],[142,-466.1809138],[145,-462.1881795],[148,-458.2110595],[151,-454.2552592],[154,-450.3256183],[157,-446.4262243],[160,-442.5605122],[163,-438.7313494],[166,-434.9411108],[169,-431.1917435],[172,-427.4848224],[175,-423.8216],[178,-420.2030481],[181,-416.6298961],[184,-413.1026622],[187,-409.6216827],[190,-406.1871361],[193,-402.799065],[196,-399.4573948],[199,-396.1619503],[202,-392.9124703],[205,-389.7086197],[208,-386.5500013],[211,-383.4361648],[214,-380.3666158],[217,-377.3408228],[220,-374.358224],[223,-371.4182325],[226,-368.5202419],[229,-365.6636302],[232,-362.8477635],[235,-360.0719996],[238,-357.3356905],[241,-354.6381853],[244,-351.9788319],[247,-349.3569792],[250,-346.7719786],[253,-344.2231853],[256,-341.7099594],[259,-339.2316675],[262,-336.7876826],[265,-334.3773857],[268,-332.0001659],[271,-329.6554209],[274,-327.3425577],[277,-325.0609927],[280,-322.810152],[283,-320.5894718],[286,-318.3983979],[289,-316.2363867],[292,-314.1029046],[295,-311.9974281],[298,-309.9194441],[301,-307.8684494],[304,-305.8439511],[307,-303.8454663],[310,-301.8725218],[313,-299.9246543],[316,-298.0014102],[319,-296.1023453],[322,-294.2270249],[325,-292.3750233],[328,-290.5459241],[331,-288.7393196],[334,-286.9548108],[337,-285.1920075],[340,-283.4505277],[343,-281.7299976],[346,-280.0300514],[349,-278.3503314],[352,-276.6904873],[355,-275.0501765],[358,-273.4290637],[361,-271.8268209],[364,-270.243127],[367,-268.6776679],[370,-267.130136],[373,-265.6002304],[376,-264.0876567],[379,-262.5921266],[382,-261.1133579],[385,-259.6510744],[388,-258.2050057],[391,-256.7748872],[394,-255.3604596],[397,-253.9614692],[400,-252.5776675],[403,-251.2088112],[406,-249.854662],[409,-248.5149865],[412,-247.189556],[415,-245.8781467],[418,-244.5805392],[421,-243.2965185],[424,-242.0258742],[427,-240.7683998],[430,-239.5238931],[433,-238.2921561],[436,-237.0729945],[439,-235.866218],[442,-234.6716399],[445,-233.4890775],[448,-232.3183512],[451,-231.1592853],[454,-230.0117074],[457,-228.8754484],[460,-227.7503425],[463,-226.636227],[466,-225.5329424],[469,-224.4403322],[472,-223.358243],[475,-222.286524],[478,-221.2250276],[481,-220.1736086],[484,-219.1321247],[487,-218.1004364],[490,-217.0784064],[493,-216.0659003],[496,-215.062786],[499,-214.0689337],[502,-213.0842161],[505,-212.1085083],[508,-211.1416874],[511,-210.183633],[514,-209.2342265],[517,-208.2933518],[520,-207.3608946],[523,-206.4367427],[526,-205.5207858],[529,-204.6129157],[532,-203.713026],[535,-202.821012],[538,-201.9367711],[541,-201.0602022],[544,-200.1912062],[547,-199.3296854],[550,-198.475544],[553,-197.6286877],[556,-196.7890239],[559,-195.9564614],[562,-195.1309107],[565,-194.3122836],[568,-193.5004937]],"c":"force4","w":2.4},{"t":"circle","p":[157.4,232.7,4.5],"c":"force"},{"t":"text","p":[167.4,250.7],"s":"minimum at 236 pm","c":"force","size":12,"a":"start"},{"t":"text","p":[449,165.9],"s":"Coulomb attraction only","c":"force2","size":11},{"t":"text","p":[315,200.4],"s":"attraction + repulsion","c":"force4","size":11,"a":"start"}]}
---
The energy of a pair of ions $\mathrm{Na^+}$ and $\mathrm{Cl^-}$ as a function of the distance between the nuclei, in a simple model. The dashed curve is the Coulomb attraction alone; the solid curve adds a short-range repulsion, and has its minimum at the equilibrium distance of $236\un{pm}$.
:::

## The ionic crystal {#reticolo}

In a macroscopic sample the ions do not form isolated pairs. Each cation attracts all the anions around it and repels the other cations, and the most stable arrangement is a three-dimensional **crystal lattice** in which each ion is surrounded by ions of opposite charge and kept away from those of the same charge.

In 1913 William Lawrence Bragg, just twenty-three years old, determined the structure of sodium chloride by X-ray diffraction, the first crystal structure to be solved. The ions $\mathrm{Na^+}$ and $\mathrm{Cl^-}$ alternate along three perpendicular directions, like the white and black squares of a three-dimensional chessboard. Each ion has six neighbours of opposite charge, arranged at the vertices of an octahedron: it is said to have a **coordination number** of $6$. The **unit cell**, the smallest block that when repeated in the three directions reproduces the crystal, is a cube of side $a=564.0\un{pm}$, and the distance between a cation and the nearest anion is half of that, $282\un{pm}$.

::: figura reticolo
{"w":640,"h":290,"items":[{"t":"circle","p":[120,30,11],"c":"force2"},{"t":"circle","p":[120,76,18],"c":"body"},{"t":"circle","p":[120,122,11],"c":"force2"},{"t":"circle","p":[120,168,18],"c":"body"},{"t":"circle","p":[120,214,11],"c":"force2"},{"t":"circle","p":[166,30,18],"c":"body"},{"t":"circle","p":[166,76,11],"c":"force2"},{"t":"circle","p":[166,122,18],"c":"body"},{"t":"circle","p":[166,168,11],"c":"force2"},{"t":"circle","p":[166,214,18],"c":"body"},{"t":"circle","p":[212,30,11],"c":"force2"},{"t":"circle","p":[212,76,18],"c":"body"},{"t":"circle","p":[212,122,11],"c":"force2"},{"t":"circle","p":[212,168,18],"c":"body"},{"t":"circle","p":[212,214,11],"c":"force2"},{"t":"circle","p":[258,30,18],"c":"body"},{"t":"circle","p":[258,76,11],"c":"force2"},{"t":"circle","p":[258,122,18],"c":"body"},{"t":"circle","p":[258,168,11],"c":"force2"},{"t":"circle","p":[258,214,18],"c":"body"},{"t":"circle","p":[304,30,11],"c":"force2"},{"t":"circle","p":[304,76,18],"c":"body"},{"t":"circle","p":[304,122,11],"c":"force2"},{"t":"circle","p":[304,168,18],"c":"body"},{"t":"circle","p":[304,214,11],"c":"force2"},{"t":"circle","p":[350,30,18],"c":"body"},{"t":"circle","p":[350,76,11],"c":"force2"},{"t":"circle","p":[350,122,18],"c":"body"},{"t":"circle","p":[350,168,11],"c":"force2"},{"t":"circle","p":[350,214,18],"c":"body"},{"t":"poly","pts":[[120,30],[212,30],[212,122],[120,122]],"close":true,"c":"force","w":1.8,"dash":true},{"t":"line","p":[120,244,212,244],"c":"force","w":1.6},{"t":"text","p":[166,262],"s":"a = 564 pm","c":"force","size":12},{"t":"line","p":[380,30,380,76],"c":"force3","w":1.6},{"t":"text","p":[386,57],"s":"282 pm","c":"force3","size":12,"a":"start"},{"t":"circle","p":[500,70,11],"c":"force2"},{"t":"text","p":[518,75],"s":"Na⁺","c":"ax","size":12,"a":"start"},{"t":"circle","p":[500,110,18],"c":"body"},{"t":"text","p":[526,115],"s":"Cl⁻","c":"ax","size":12,"a":"start"},{"t":"text","p":[470,170],"s":"each ion has six neighbours","c":"muted","size":11,"a":"start"},{"t":"text","p":[470,186],"s":"of opposite charge","c":"muted","size":11,"a":"start"}]}
---
A layer of the sodium chloride crystal. Sodium ions, small, and chloride ions, large, alternate; the dashed square is one face of the cubic unit cell, of side $564\un{pm}$. In the three-dimensional crystal each ion has six neighbours of opposite charge, four in the layer and two in the layers above and below.
:::

The distance between neighbouring ions in the crystal, $282\un{pm}$, is greater than that in the isolated pair, $236\un{pm}$: in the crystal each ion is attracted by six neighbours instead of one, and the repulsion between the electron clouds of all the neighbours keeps it slightly further from each of them.

Other compounds adopt different structures, according to the ratio between the radii of the cation and the anion. In caesium chloride the ion $\mathrm{Cs^+}$, very large, is surrounded by eight chloride ions at the vertices of a cube. In calcium fluoride, $\mathrm{CaF_2}$, each $\mathrm{Ca^{2+}}$ has eight fluoride ions around it and each fluoride four calcium ions, as the ratio of two to one in the formula requires.

::: esempio The density of salt from its cell
The unit cell of sodium chloride contains the equivalent of four $\mathrm{NaCl}$ formula units, of molar mass $58.44\un{g/mol}$, and has side $564.0\un{pm}$. Calculate the density of the crystal.

The mass of the cell is $4\times58.44\un{g/mol}$ divided by $N_A$, that is, $3.882\times10^{-22}\un{g}$. The volume is $(5.640\times10^{-8}\un{cm})^3$, about $1.794\times10^{-22}\un{cm^3}$. The density is
$$\rho=\frac{3.882\times10^{-22}\un{g}}{1.794\times10^{-22}\un{cm^3}}\simeq2.16\un{g/cm^3},$$
in agreement with the value measured on crystals of rock salt, $2.165\un{g/cm^3}$. The inverse calculation, from the density and the side of the cell to the Avogadro constant, is one of the methods by which that constant has been measured.
:::

## Lattice energy and the Born–Haber cycle {#energia-reticolare}

The stability of an ionic crystal is measured by the **lattice energy** $U$, the energy needed to separate one mole of the solid into its gaseous ions, taken to an infinite distance:

$$\mathrm{NaCl(s)}\longrightarrow\mathrm{Na^+(g)}+\mathrm{Cl^-(g)},\qquad\Delta H=U.$$

The lattice energy cannot be measured directly, because no experiment transforms a crystal into isolated gaseous ions. In 1919 Max Born and Fritz Haber showed how to derive it from Hess’s law, with a cycle of transformations, all measurable, that lead from the elements to the crystal by two different routes. For sodium chloride:

1. solid sodium is sublimed, $\mathrm{Na(s)}\to\mathrm{Na(g)}$, with $\Delta H=+107.3\un{kJ/mol}$;
2. half a mole of chlorine is dissociated, $\tfrac12\mathrm{Cl_2(g)}\to\mathrm{Cl(g)}$, with $\Delta H=+121.7\un{kJ/mol}$;
3. the sodium is ionised, $\mathrm{Na(g)}\to\mathrm{Na^+(g)}+e^-$, with the ionisation energy $+495.8\un{kJ/mol}$;
4. the chlorine captures the electron, $\mathrm{Cl(g)}+e^-\to\mathrm{Cl^-(g)}$, releasing the electron affinity, $\Delta H\simeq-348.6\un{kJ/mol}$;
5. the gaseous ions form the crystal, with $\Delta H=-U$.

The sum of the five steps leads from $\mathrm{Na(s)}+\tfrac12\mathrm{Cl_2(g)}$ to $\mathrm{NaCl(s)}$, and must therefore be equal to the enthalpy of formation of sodium chloride, $-411.2\un{kJ/mol}$:

$$107.3+121.7+495.8-348.6-U=-411.2\quad\Longrightarrow\quad U\simeq787\un{kJ/mol}.$$

::: figura born-haber
{"w":680,"h":285,"items":[{"t":"arrow","p":[40,270,40,20],"c":"muted","w":1.4,"head":7},{"t":"text","p":[46,26],"s":"H","c":"muted","size":13,"a":"start"},{"t":"line","p":[70,262,190,262],"c":"ax","w":2.4},{"t":"text","p":[196,266],"s":"NaCl(s)","c":"ax","size":11,"a":"start"},{"t":"line","p":[70,179.8,190,179.8],"c":"ax","w":2.4},{"t":"text","p":[196,183.8],"s":"Na(s) + ½ Cl₂(g)","c":"ax","size":11,"a":"start"},{"t":"line","p":[150,158.3,270,158.3],"c":"ax","w":2.4},{"t":"text","p":[276,162.3],"s":"Na(g) + ½ Cl₂(g)","c":"ax","size":11,"a":"start"},{"t":"line","p":[230,134,350,134],"c":"ax","w":2.4},{"t":"text","p":[356,138],"s":"Na(g) + Cl(g)","c":"ax","size":11,"a":"start"},{"t":"line","p":[310,34.8,450,34.8],"c":"ax","w":2.4},{"t":"text","p":[456,38.8],"s":"Na⁺(g) + e⁻ + Cl(g)","c":"ax","size":11,"a":"start"},{"t":"line","p":[390,104.5,510,104.5],"c":"ax","w":2.4},{"t":"text","p":[516,108.5],"s":"Na⁺(g) + Cl⁻(g)","c":"ax","size":11,"a":"start"},{"t":"arrow","p":[80,182.8,80,259],"c":"force4","w":2,"head":7},{"t":"text","p":[85,224.9],"s":"−411","c":"force4","size":11,"a":"start"},{"t":"arrow","p":[160,176.8,160,161.3],"c":"force3","w":2,"head":7},{"t":"text","p":[165,173],"s":"+107","c":"force3","size":11,"a":"start"},{"t":"arrow","p":[240,155.3,240,137],"c":"force3","w":2,"head":7},{"t":"text","p":[245,150.1],"s":"+122","c":"force3","size":11,"a":"start"},{"t":"arrow","p":[320,131,320,37.8],"c":"force3","w":2,"head":7},{"t":"text","p":[325,88.4],"s":"+496","c":"force3","size":11,"a":"start"},{"t":"arrow","p":[470,37.8,470,101.5],"c":"force4","w":2,"head":7},{"t":"text","p":[475,73.7],"s":"−349","c":"force4","size":11,"a":"start"},{"t":"arrow","p":[600,107.5,600,259],"c":"force2","w":2,"head":7},{"t":"text","p":[605,187.3],"s":"−787","c":"force2","size":11,"a":"start"}]}
---
The Born–Haber cycle for sodium chloride, with the values in kilojoules per mole. The upward arrows require energy, the downward ones release it; the arrow on the right, the formation of the lattice from the gaseous ions, is $-U$.
:::

The cycle makes the role of each step evident. The first three require $725\un{kJ}$ in all; the capture of the electron gives back less than half of this, and the gaseous ions lie $376\un{kJ}$ higher than the starting elements. It is the formation of the lattice, with its $787\un{kJ}$, that makes the overall process strongly exothermic. The ionic bond is, in essence, an electrostatic attraction that repays the cost of forming the ions with an ample margin.

The same cycle applied to magnesium oxide, $\mathrm{MgO}$, requires us to form $\mathrm{Mg^{2+}}$, with an expenditure of $738+1451=2189\un{kJ/mol}$ for the first two ionisations, and $\mathrm{O^{2-}}$, for which the first electron affinity releases $141\un{kJ/mol}$ but the second costs about $744$. With the enthalpy of formation of $\mathrm{Mg(g)}$, $147.1\un{kJ/mol}$, that of $\mathrm{O(g)}$, $249.2\un{kJ/mol}$, and that of $\mathrm{MgO(s)}$, $-601.7\un{kJ/mol}$, the cycle gives a lattice energy of about $3790\un{kJ/mol}$, almost five times that of sodium chloride. In reality the second affinity of oxygen escapes direct measurement, because the isolated ion $\mathrm{O^{2-}}$ is unstable, and its value is derived precisely by comparing the Born–Haber cycles of many oxides with calculated lattice energies.

## Charge and size of the ions {#tendenze}

Coulomb’s law suggests how the lattice energy depends on the properties of the ions: it must grow with the product of the charges and decrease with the distance between the centres of the ions, that is, with the sum of the radii of the cation and the anion. In approximate form,

$$U\propto\frac{|z_+z_-|}{r_++r_-},$$

where $z_+$ and $z_-$ are the charges of the ions in units of $e$. The figure compares the lattice energies derived from Born–Haber cycles for some alkali halides.

::: figura tendenze
{"w":640,"h":275,"items":[{"t":"text","p":[320,22],"s":"lattice energy from the Born–Haber cycle (kJ/mol)","c":"ax","size":12},{"t":"text","p":[70,58],"s":"NaF","c":"ax","size":12,"a":"end"},{"t":"rect","p":[78,44,389.6,22],"c":"force2","r":1},{"t":"text","p":[473.6,60],"s":"928","c":"ax","size":11,"a":"start"},{"t":"text","p":[620,60],"s":"melts at 993 °C","c":"muted","size":11,"a":"end"},{"t":"text","p":[70,92],"s":"NaCl","c":"ax","size":12,"a":"end"},{"t":"rect","p":[78,78,330.7,22],"c":"force2","r":1},{"t":"text","p":[414.7,94],"s":"787","c":"ax","size":11,"a":"start"},{"t":"text","p":[620,94],"s":"melts at 801 °C","c":"muted","size":11,"a":"end"},{"t":"text","p":[70,126],"s":"NaBr","c":"ax","size":12,"a":"end"},{"t":"rect","p":[78,112,315.7,22],"c":"force2","r":1},{"t":"text","p":[399.7,128],"s":"752","c":"ax","size":11,"a":"start"},{"t":"text","p":[620,128],"s":"melts at 747 °C","c":"muted","size":11,"a":"end"},{"t":"text","p":[70,160],"s":"NaI","c":"ax","size":12,"a":"end"},{"t":"rect","p":[78,146,295.1,22],"c":"force2","r":1},{"t":"text","p":[379.1,162],"s":"703","c":"ax","size":11,"a":"start"},{"t":"text","p":[620,162],"s":"melts at 661 °C","c":"muted","size":11,"a":"end"},{"t":"text","p":[70,194],"s":"KCl","c":"ax","size":12,"a":"end"},{"t":"rect","p":[78,180,301.5,22],"c":"force2","r":1},{"t":"text","p":[385.5,196],"s":"718","c":"ax","size":11,"a":"start"},{"t":"text","p":[70,228],"s":"LiCl","c":"ax","size":12,"a":"end"},{"t":"rect","p":[78,214,361.7,22],"c":"force2","r":1},{"t":"text","p":[445.7,230],"s":"861","c":"ax","size":11,"a":"start"},{"t":"text","p":[320,262],"s":"MgO, with doubly charged ions: about 3790 kJ/mol","c":"force4","size":12}]}
---
Lattice energies of some alkali halides, calculated with Born–Haber cycles, and melting temperatures of the sodium halides. Going down from the fluoride to the iodide the anion becomes larger and the lattice energy decreases; the same happens for the cations from lithium to potassium.
:::

The sodium halides show the effect of the size of the anion: from the fluoride, with the ion $\mathrm{F^-}$ of $133\un{pm}$, to the iodide, with $\mathrm{I^-}$ of $220\un{pm}$, the lattice energy falls from $928$ to $703\un{kJ/mol}$, and the melting temperature from $993$ to $661\,^\circ\mathrm{C}$. The chlorides of lithium, sodium and potassium show the effect of the cation: $861$, $787$ and $718\un{kJ/mol}$. The effect of the charge is even stronger: on passing from singly charged ions to doubly charged ions the numerator quadruples, and magnesium oxide, with a lattice energy of about $3790\un{kJ/mol}$, melts at about $2800\,^\circ\mathrm{C}$. Because of this property it is used as a refractory material in the linings of industrial furnaces.

::: approfondimento The calculated lattice energy
In the crystal each ion interacts with all the others: the six neighbours of opposite charge attract it, the twelve ions of the same charge at the next distance repel it, and so on. Adding up all the contributions for the sodium chloride structure gives the Coulomb energy of a pair of ions multiplied by a geometrical factor, the **Madelung constant**, which for this structure is $M=1.7476$. By adding a short-range repulsion proportional to $1/r^n$, Max Born and Alfred Landé obtained the expression
$$U=\frac{N_AM|z_+z_-|e^2}{4\pi\varepsilon_0r_0}\left(1-\frac1n\right),$$
where $r_0$ is the distance between neighbouring ions and $n$, the Born exponent, is about $8$ for sodium chloride. With $r_0=282\un{pm}$, and with the product of the constants $N_Ae^2/(4\pi\varepsilon_0)$ equal to $1.389\times10^{5}\un{kJ\,pm/mol}$, we obtain
$$U\simeq\frac{1.389\times10^5\times1.7476}{282}\times\frac78\simeq753\un{kJ/mol}.$$
The value from the Born–Haber cycle, $787\un{kJ/mol}$, is about $4\%$ higher. The difference comes from contributions neglected by the model, such as the dispersion attractions between the electron clouds and a small covalent character of the bond; the agreement nevertheless confirms that the bond in sodium chloride is essentially electrostatic.
:::

## Why magnesium forms MgCl₂ {#stechiometria}

The Born–Haber cycle also explains why each metal forms ions of a precise charge. Magnesium could in principle give up a single electron and form $\mathrm{MgCl}$, with ions $\mathrm{Mg^+}$ and $\mathrm{Cl^-}$ in a lattice similar to that of sodium chloride. The comparison between the two compounds, one real and one hypothetical, shows why only the first is found in nature.

For real magnesium chloride, $\mathrm{MgCl_2}$, with enthalpy of formation $-641.3\un{kJ/mol}$, the cycle requires $147.1\un{kJ/mol}$ to vaporise the magnesium, $2\times121.7\un{kJ/mol}$ for two chlorine atoms and $2188.4\un{kJ/mol}$ for the two ionisations, and gives back $2\times348.6\un{kJ/mol}$ with the capture of the two electrons. The result is a lattice energy of about $2523\un{kJ/mol}$: the ion $\mathrm{Mg^{2+}}$, small and doubly charged, binds the chloride ions much more strongly than a singly charged ion, and amply repays the cost of the second ionisation.

For the hypothetical $\mathrm{MgCl}$ we can estimate a lattice energy similar to that of sodium chloride, about $760\un{kJ/mol}$, because the size of the ion $\mathrm{Mg^+}$ would be close to that of $\mathrm{Na^+}$. With a single ionisation, of $737.7\un{kJ/mol}$, the enthalpy of formation would be about $-102\un{kJ/mol}$. The compound would therefore be stable with respect to the elements, but unstable with respect to the transformation $2\,\mathrm{MgCl}\to\mathrm{Mg}+\mathrm{MgCl_2}$, which would release about $437\un{kJ}$. Monovalent magnesium would transform spontaneously into metallic magnesium and magnesium chloride, and this is why its ordinary compounds always contain the ion $\mathrm{Mg^{2+}}$.

The same type of balance explains why aluminium forms $\mathrm{Al^{3+}}$ and why no alkali metal forms doubly charged ions: the preferred charge is the highest that can be reached without attacking the core, because up to that point the increase in lattice energy exceeds the cost of the additional ionisations.

## The properties of ionic compounds {#proprieta}

The macroscopic properties of ionic compounds follow from the structure of the lattice.

- **High melting temperatures.** To melt the crystal the order of the lattice must be broken by overcoming intense electrostatic attractions between many ions. The sodium halides melt between $661$ and $993\,^\circ\mathrm{C}$, magnesium oxide at about $2800\,^\circ\mathrm{C}$.
- **Hardness and brittleness.** Ionic crystals are hard, because they resist deformation, but brittle. A blow that makes one layer of ions slide over another by even half a step brings ions of the same charge face to face: the repulsion splits the crystal along a plane, and the fragments have smooth faces.
- **Electrical conductivity.** In the solid the ions are fixed in the lattice and do not carry charge. In the molten compound and in aqueous solutions the ions become mobile, and the liquid conducts current: this is why solutions of salts are called **electrolytes**.
- **Solubility in water.** Many ionic compounds dissolve in water, because water molecules, which are polar, surround the ions and compensate for their mutual attraction. Others, with very high lattice energies, such as magnesium oxide or calcium phosphate, are only slightly soluble. The balance between lattice energy and interaction with water will be taken up again in the chapter [Solubility and heterogeneous equilibrium](unit:chemistry-13).

::: storia Davy and the metals hidden in salts
At the beginning of the nineteenth century caustic soda and caustic potash, the hydroxides of sodium and potassium, were considered elements, because no chemical reagent managed to break them down. In 1807 Humphry Davy, at the Royal Institution in London, passed the current of a large voltaic pile through molten caustic potash, and saw shiny metallic droplets form at the cathode and catch fire on contact with the air. He had isolated potassium; a few days later he obtained sodium from caustic soda. The electrolysis of molten compounds, possible precisely because the ions become mobile in the liquid, is still today the method by which sodium, magnesium and aluminium are produced industrially.
:::

::: quotidiano Bones, teeth and fluoride
Tooth enamel is almost entirely an ionic crystal, hydroxyapatite, $\mathrm{Ca_5(PO_4)_3OH}$, made of calcium, phosphate and hydroxide ions. The acids produced by plaque bacteria react with the hydroxide and phosphate ions and slowly dissolve the crystal. The fluoride ions in toothpastes can replace the hydroxide ions, similar in size, in the lattice, forming fluorapatite, $\mathrm{Ca_5(PO_4)_3F}$, which resists acids better. It is an example of how the substitution of a single type of ion changes the properties of a material.
:::

## Between ionic and covalent bonding {#polarita}

The complete transfer of electrons is a limiting case. When an atom with low electronegativity bonds to one with high electronegativity, the bonding pair of electrons is displaced almost entirely towards the second, and the bond is well described as ionic. When the two atoms have similar electronegativities, the electrons are shared almost equally, and the bond is covalent. Between the two extremes there is a continuous range of **polar covalent bonds**, in which the electrons are shared unequally.

Pauling proposed estimating the **ionic character** of a bond from the difference in electronegativity $\Delta\chi$ of the two atoms, with the empirical expression
$$\text{ionic character}\simeq1-e^{-(\Delta\chi)^2/4}.$$
For sodium chloride, with $\Delta\chi=3.16-0.93=2.23$, we obtain about $71\%$; for potassium fluoride, $\Delta\chi=3.16$, about $92\%$; for gaseous hydrogen chloride, $\Delta\chi=0.96$, about $21\%$. As a practical rule, bonds with $\Delta\chi$ greater than about $1.7$ are considered mainly ionic. The thresholds are conventional, and it is best to look above all at the properties: a compound that melts at a high temperature and conducts in the molten state behaves as an ionic compound, whatever the number that describes it.

## Common mistakes {#errori}

::: errore The sodium chloride molecule
The formula $\mathrm{NaCl}$ does not indicate a molecule. In the crystal each sodium ion is surrounded by six chloride ions, and none of them is bound to the sodium more than the others. The formula expresses only the ratio between the ions.
:::

::: errore Atoms want the octet
We often read that sodium “wants” to give up an electron to reach the octet. An isolated sodium atom holds on to its electron, and $496\un{kJ/mol}$ are needed to tear it away. The ionic compound forms because the attraction between the ions in the crystal releases more energy than their formation costs. The octet rule describes the result and leaves its cause unexplained.
:::

::: errore Charges in the formula
To write the formula we use the charges to obtain neutrality, and then reduce the coefficients to the smallest whole numbers: calcium oxide is written $\mathrm{CaO}$, with the coefficients reduced, even though the charges are $+2$ and $-2$. The charges of the ions do not appear in the formula of the neutral compound.
:::

::: errore Lattice energy and sign
Some texts define the lattice energy as the energy released by the formation of the crystal, with a negative sign, others as the energy needed to separate it, with a positive sign. The absolute value is the same; before inserting it into a Born–Haber cycle we must establish in which direction the step is being taken.
:::

::: errore The crystal that conducts
A salt crystal is an insulator. It conducts current only when the ions can move, that is, in the molten state or in solution. The presence of ions is necessary and their mobility is just as indispensable.
:::

## Summary {#sintesi}

::: sintesi What to take with you
- The valence electrons determine the chemistry of the representative elements; Lewis symbols represent them as dots around the symbol.
- The metals of groups $1$, $2$ and $13$ form cations with a charge equal to the number of valence electrons; the non-metals of the groups from $15$ to $17$ form anions with a charge equal to the number of electrons missing from the octet.
- The formula of an ionic compound guarantees neutrality with the smallest whole numbers; the name puts the cation before the anion.
- The energy of a pair of ions follows Coulomb’s law, $E\propto q_1q_2/r$; a short-range repulsion fixes the equilibrium distance.
- In the sodium chloride crystal each ion has six neighbours of opposite charge; the unit cell is a cube of side $564\un{pm}$.
- The lattice energy is derived from the Born–Haber cycle; for sodium chloride it is about $787\un{kJ/mol}$, and it grows with the charge of the ions and as their size decreases.
- Ionic compounds melt at high temperature, are brittle and conduct current only when molten or dissolved.
- The ionic character of a bond grows with the difference in electronegativity of the atoms.
:::

## Glossary {#glossario}

- **Valence electrons**: electrons of the outermost shell of an atom, which take part in bonds.
- **Lewis symbol**: symbol of the element surrounded by as many dots as it has valence electrons.
- **Octet rule**: tendency of atoms to reach eight electrons in the outer shell by losing, gaining or sharing electrons.
- **Cation**: positive ion.
- **Anion**: negative ion.
- **Polyatomic ion**: group of covalently bound atoms that carries an overall charge.
- **Ionic compound**: compound made of cations and anions held together by electrostatic attractions.
- **Formula unit**: set of ions indicated by the formula of an ionic compound.
- **Coulomb’s law**: the energy of two charges is proportional to their product and inversely proportional to their distance.
- **Crystal lattice**: regular, periodic arrangement of ions, atoms or molecules in a solid.
- **Coordination number**: number of nearest neighbours of an ion in the lattice.
- **Unit cell**: the smallest unit that, repeated in the three directions, reproduces the crystal.
- **Lattice energy** ($U$): energy needed to separate one mole of an ionic solid into its gaseous ions.
- **Born–Haber cycle**: thermochemical cycle that derives the lattice energy from Hess’s law.
- **Madelung constant**: geometrical factor that adds up the Coulomb interactions of an ion with all the other ions of the crystal.
- **Electrolyte**: substance that, molten or dissolved, conducts current because it contains mobile ions.
- **Polar covalent bond**: bond in which the pair of electrons is shared unequally.

## Exercises {#esercizi}

Useful data: $1/(4\pi\varepsilon_0)=8.988\times10^9\un{N\,m^2/C^2}$; $e=1.602\times10^{-19}\un{C}$; $N_A=6.022\times10^{23}\un{mol^{-1}}$; $N_Ae^2/(4\pi\varepsilon_0)=1.389\times10^{5}\un{kJ\,pm/mol}$. Ionisation energies, electron affinities, ionic radii and electronegativities are found in the chapter [Periodicity and effective charge](unit:chemistry-05).

::: esercizio Lewis symbols [base]
Write the Lewis symbols of nitrogen, magnesium, chlorine, argon and calcium, stating the number of valence electrons.
>>> soluzione
Nitrogen, five electrons: single dots or pairs on the sides up to five, with three unpaired. Magnesium and calcium, two dots. Chlorine, seven dots, three pairs and one single dot. Argon, eight dots, four pairs.
:::

::: esercizio Predicting ions [base]
State the most common ion formed by lithium, calcium, aluminium, nitrogen, oxygen, fluorine and sulfur, and the noble gas with whose configuration each is isoelectronic.
>>> soluzione
$\mathrm{Li^+}$, like helium; $\mathrm{Ca^{2+}}$, like argon; $\mathrm{Al^{3+}}$, like neon; $\mathrm{N^{3-}}$, $\mathrm{O^{2-}}$ and $\mathrm{F^-}$, like neon; $\mathrm{S^{2-}}$, like argon.
:::

::: esercizio Writing formulas [base]
Write the formula of the compounds formed by calcium and chlorine, aluminium and oxygen, magnesium and nitrogen, potassium and sulfur, sodium and the sulfate ion.
>>> soluzione
$\mathrm{CaCl_2}$, $\mathrm{Al_2O_3}$, $\mathrm{Mg_3N_2}$, $\mathrm{K_2S}$, $\mathrm{Na_2SO_4}$.
:::

::: esercizio Naming [base]
Name $\mathrm{MgO}$, $\mathrm{CaF_2}$, $\mathrm{FeCl_3}$, $\mathrm{CuSO_4}$, $\mathrm{NH_4NO_3}$ and $\mathrm{Li_2O}$.
>>> soluzione
Magnesium oxide, calcium fluoride, iron(III) chloride, copper(II) sulfate, ammonium nitrate, lithium oxide.
:::

::: esercizio Which ones conduct [base]
Which of the following samples conduct electric current, and why: solid sodium chloride, molten sodium chloride, an aqueous solution of sodium chloride, an aqueous solution of sugar?
>>> soluzione
The molten salt and the salt solution conduct, because their ions are mobile. The solid salt has ions fixed in the lattice; the sugar solution contains neutral molecules and hardly any ions.
:::

::: esercizio Energy of a pair of ions [medio]
Calculate in $\mathrm{kJ/mol}$ the Coulomb energy of a $\mathrm{Na^+}$, $\mathrm{Cl^-}$ pair at a distance of $282\un{pm}$, that of the crystal, and compare it with the value at $236\un{pm}$.
>>> soluzione
$E=-1.389\times10^5/282\simeq-493\un{kJ/mol}$, against about $-589\un{kJ/mol}$ at $236\un{pm}$. At a greater distance the attraction of a single pair is smaller; in the crystal the many neighbours compensate for it.
:::

::: esercizio The cycle for potassium chloride [medio]
Calculate the lattice energy of potassium chloride with the data: $\Delta_\mathrm{f}H^\circ(\mathrm{K,g})=89.2\un{kJ/mol}$, $\Delta_\mathrm{f}H^\circ(\mathrm{Cl,g})=121.7\un{kJ/mol}$, ionisation energy of potassium $418.8\un{kJ/mol}$, electron affinity of chlorine $348.6\un{kJ/mol}$, $\Delta_\mathrm{f}H^\circ(\mathrm{KCl,s})=-436.7\un{kJ/mol}$.
>>> soluzione
Adding $89.2+121.7+418.8-348.6+436.7$ we obtain $U\simeq718\un{kJ/mol}$, smaller than that of sodium chloride because the potassium ion is larger.
:::

::: esercizio Ordering lattice energies [medio]
Order $\mathrm{KI}$, $\mathrm{NaCl}$, $\mathrm{MgO}$ and $\mathrm{NaF}$ by increasing lattice energy, and predict the order of the melting temperatures.
>>> soluzione
$\mathrm{KI}<\mathrm{NaCl}<\mathrm{NaF}<\mathrm{MgO}$. Potassium iodide has the largest ions, magnesium oxide double charges. The melting temperatures follow the same order.
:::

::: esercizio Density from the lattice [medio]
Recalculate the density of sodium chloride with a cell side of $564.0\un{pm}$ and four formula units per cell, and estimate how many formula units a small cube of salt one millimetre on a side contains.
>>> soluzione
The density is about $2.16\un{g/cm^3}$. A cubic millimetre has mass $2.16\times10^{-3}\un{g}$, that is, $3.70\times10^{-5}\un{mol}$, and contains about $2.2\times10^{19}$ formula units.
:::

::: esercizio Ionic character [medio]
Use Pauling’s expression to estimate the ionic character of the bonds in $\mathrm{NaCl}$, $\mathrm{KF}$, $\mathrm{MgO}$ and $\mathrm{HCl}$, with the electronegativities $\mathrm{Na}$ $0.93$, $\mathrm{K}$ $0.82$, $\mathrm{Mg}$ $1.31$, $\mathrm{H}$ $2.20$, $\mathrm{O}$ $3.44$, $\mathrm{Cl}$ $3.16$, $\mathrm{F}$ $3.98$.
>>> soluzione
$\mathrm{NaCl}$: $\Delta\chi=2.23$, about $71\%$. $\mathrm{KF}$: $3.16$, about $92\%$. $\mathrm{MgO}$: $2.13$, about $68\%$. $\mathrm{HCl}$: $0.96$, about $21\%$, a polar covalent bond.
:::

::: esercizio The cycle for magnesium oxide [avanzato]
Derive the lattice energy of magnesium oxide with: $\Delta_\mathrm{f}H^\circ(\mathrm{Mg,g})=147.1\un{kJ/mol}$; $\Delta_\mathrm{f}H^\circ(\mathrm{O,g})=249.2\un{kJ/mol}$; first and second ionisation energies of magnesium $737.7$ and $1450.7\un{kJ/mol}$; first electron affinity of oxygen $141.0\un{kJ/mol}$, energy of the second capture $+744\un{kJ/mol}$; $\Delta_\mathrm{f}H^\circ(\mathrm{MgO,s})=-601.7\un{kJ/mol}$. Why does the result depend on a value that is not measured directly?
>>> soluzione
The gaseous ions lie $3187.7\un{kJ/mol}$ above the elements, the sum of $147.1$, $249.2$, $737.7$, $1450.7$, $-141.0$ and $744$. Adding the $601.7\un{kJ/mol}$ that separate the elements from the solid we obtain $U\simeq3789\un{kJ/mol}$. The isolated ion $\mathrm{O^{2-}}$ is not stable, and the energy of the second capture is itself derived from cycles of this type.
:::

::: esercizio The Born–Landé energy [avanzato]
Calculate the lattice energy of sodium chloride with the Born–Landé expression, $M=1.7476$, $r_0=282\un{pm}$, $n=8$, and compare it with the value from the cycle, $787\un{kJ/mol}$.
>>> soluzione
The product $1.389\times10^5\times1.7476/282$ is about $861\un{kJ/mol}$, and multiplied by $1-1/8$ it gives $U\simeq753\un{kJ/mol}$, $4\%$ less than the cycle. The model neglects the dispersion attractions and the small covalent character of the bond.
:::

::: esercizio Why NaCl₂ does not exist [avanzato]
To form a hypothetical $\mathrm{NaCl_2}$ the ion $\mathrm{Na^{2+}}$ would be needed. Calculate the energy needed to form it from the gaseous atom, with ionisation energies $495.8$ and $4562\un{kJ/mol}$, and compare it with the lattice energy of a compound with ions of charge $2+$ and $1-$, which can be estimated to be of the order of $2500\un{kJ/mol}$. What do we conclude?
>>> soluzione
The energy needed is $495.8+4562\simeq5058\un{kJ/mol}$, about twice the lattice energy that the crystal could give back. The compound would be enormously unstable with respect to $\mathrm{NaCl}$ plus chlorine: the second ionisation attacks the core of sodium, and no attraction between ions is enough to compensate for it.
:::

::: esercizio Calcium oxide [avanzato]
Calculate the lattice energy of calcium oxide with $\Delta_\mathrm{f}H^\circ(\mathrm{Ca,g})=177.8\un{kJ/mol}$, ionisation energies of calcium $589.8$ and $1145.4\un{kJ/mol}$, $\Delta_\mathrm{f}H^\circ(\mathrm{CaO,s})=-635.1\un{kJ/mol}$ and the same data for oxygen as in the exercise on magnesium oxide. Explain why the result is smaller than that for magnesium oxide.
>>> soluzione
The gaseous ions lie $2765.2\un{kJ/mol}$ above the elements, the sum of $177.8$, $249.2$, $589.8$, $1145.4$, $-141.0$ and $744$; with the $635.1\un{kJ/mol}$ of the solid, $U\simeq3400\un{kJ/mol}$. The ion $\mathrm{Ca^{2+}}$, $100\un{pm}$, is larger than $\mathrm{Mg^{2+}}$, $72\un{pm}$, and the distance between the ions in the crystal is greater.
:::

::: esercizio Energy and distance [avanzato]
The lattice energies of $\mathrm{LiCl}$, $\mathrm{NaCl}$ and $\mathrm{KCl}$ are $861$, $787$ and $718\un{kJ/mol}$; the radii of $\mathrm{Li^+}$, $\mathrm{Na^+}$ and $\mathrm{K^+}$ are $76$, $102$ and $138\un{pm}$, that of $\mathrm{Cl^-}$ $181\un{pm}$. Verify whether the product $U(r_++r_-)$ is approximately constant, as Coulomb’s law suggests.
>>> soluzione
The products are about $861\times257\simeq2.21\times10^5$, $787\times283\simeq2.23\times10^5$ and $718\times319\simeq2.29\times10^5\un{kJ\,pm/mol}$: constant to within $4\%$. The dependence $U\propto1/(r_++r_-)$ describes the trend well.
:::

## Sources {#fonti}

The text, figures, examples and exercises of this chapter are original. For the choice and order of the topics the main reference is the textbook by R. H. Petrucci, F. G. Herring, J. D. Madura and C. Bissonnette, *General Chemistry: Principles and Modern Applications*, 11th edition, Pearson Canada, Toronto, 2017, sections 3-1, 3-5, 9-2, 10-1, 12-6 and 12-7. The numerical data come from the following sources.

1. Standard enthalpies of formation of gaseous atoms and ionic solids: table D.2 in the appendix of the same textbook; for $\mathrm{Mg(g)}$ and $\mathrm{Ca(g)}$, J. D. Cox, D. D. Wagman, V. A. Medvedev, *CODATA Key Values for Thermodynamics*, Hemisphere, 1989.
2. Ionisation energies: NIST Atomic Spectra Database. Electron affinities: laser photodetachment measurements, as in the previous chapter; energy of the second capture by oxygen from current data collections.
3. Ionic radii: R. D. Shannon, Acta Crystallographica A32 (1976) 751. Electronegativity: Pauling scale in the revision of A. L. Allred (1961).
4. Side of the sodium chloride cell, internuclear distance of the gaseous $\mathrm{NaCl}$ molecule, Madelung constant and melting temperatures from current tables of inorganic chemistry; fundamental constants from CODATA 2022.
5. For the history: H. Davy (1807); G. N. Lewis and W. Kossel (1916); W. L. Bragg (1913); M. Born and F. Haber (1919); M. Born and A. Landé (1918); A. Stock, nomenclature of the compounds of metals with several oxidation states.

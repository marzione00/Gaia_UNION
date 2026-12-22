---
unit: chemistry-07
titolo: Covalent bonding and bond energy
sottotitolo: Shared pairs, multiple bonds, polarity and molecular orbitals
volume: Chemistry volume
fonte: Original text; main reference Petrucci et al., General Chemistry, 11th ed., §10-2–10-6, 10-8, 10-9, 11-2, 11-5
---

## Before you start {#apertura}

In the atmosphere of the volcanic planet the station detects hydrogen molecules, $\mathrm{H_2}$. Two equal atoms cannot exchange electrons as sodium and chlorine do, because neither attracts them more than the other. Yet they stay together, and $432\un{kJ}$ per mole of molecules are needed to separate them. The bond that holds them together is the **covalent bond**: the two atoms put a pair of electrons in common, and each of the two nuclei is attracted by the shared pair.

The covalent bond is the bond of the chemistry of carbon, of air, of water, of the molecules of life. This chapter first describes its simplest and most widely used representation, Lewis structures, and the measurable quantities that characterise it: length, energy, polarity. It then shows its quantum origin, in the overlap of atomic orbitals and in molecular orbitals, which also explain facts inaccessible to Lewis structures, such as the magnetism of liquid oxygen.

::: obiettivi
- describe the energy curve of a diatomic molecule and distinguish bond length, dissociation energy and zero-point energy;
- write Lewis structures of molecules and ions, with multiple bonds, formal charges and resonance structures;
- recognise the exceptions to the octet rule;
- link bond order, bond length and bond energy;
- estimate the partial charges of a polar bond from the dipole moment;
- describe the bond with the overlap of orbitals and with molecular orbitals, and calculate the bond order;
- use bond energies to estimate the enthalpy of reactions in the gas phase.
:::

The chapter assumes the Lewis symbols and the difference in electronegativity from the chapter [Ionic bonding and electrostatic interactions](unit:chemistry-06) and the atomic orbitals of [Atomic levels and spectra](unit:chemistry-04). Bond enthalpies were introduced from the thermochemical point of view in [Thermochemistry and calorimetry](unit:chemistry-16). The three-dimensional shape of molecules is the subject of the next chapter, [Molecular geometry and VSEPR](unit:chemistry-08).

## Two atoms that stay together {#condivisione}

Imagine slowly bringing two hydrogen atoms together, starting from a great distance. As long as they are far apart they do not interact, and the energy of the system is the sum of the energies of the two atoms, which is taken as zero. When their electron clouds begin to overlap, each electron is also attracted by the nucleus of the other atom, and the electron density accumulates in the region between the two nuclei. The energy decreases. At even smaller distances the repulsion between the two protons prevails, and the energy rises abruptly again.

::: figura h2
{"w":640,"h":282,"items":[{"t":"line","p":[70,40,620,40],"c":"ax","w":1.2},{"t":"arrow","p":[70,250,70,18],"c":"ax","w":1.6,"head":9},{"t":"text","p":[78,24],"s":"energy (kJ/mol)","c":"ax","size":13,"a":"start"},{"t":"text","p":[618,62],"s":"distance between the nuclei (pm)","c":"ax","size":13,"a":"end"},{"t":"line","p":[235,36,235,44],"c":"ax","w":1.2},{"t":"text","p":[235,30],"s":"100","c":"muted","size":11},{"t":"line","p":[400,36,400,44],"c":"ax","w":1.2},{"t":"text","p":[400,30],"s":"200","c":"muted","size":11},{"t":"line","p":[565,36,565,44],"c":"ax","w":1.2},{"t":"text","p":[565,30],"s":"300","c":"muted","size":11},{"t":"line","p":[66,124,74,124],"c":"ax","w":1.2},{"t":"text","p":[62,128],"s":"−200","c":"muted","size":11,"a":"end"},{"t":"line","p":[66,208,74,208],"c":"ax","w":1.2},{"t":"text","p":[62,212],"s":"−400","c":"muted","size":11,"a":"end"},{"t":"plot","o":[70,40],"sx":1.65,"sy":0.42,"pts":[[37.5,36.2958589],[38,17.7003755],[38.5,-0.3639092],[39,-17.9088986],[39.5,-34.9462507],[40,-51.4873828],[40.5,-67.5434767],[41,-83.1254829],[41.5,-98.2441257],[42,-112.9099074],[42.5,-127.1331126],[43,-140.923813],[43.5,-154.2918713],[44,-167.2469453],[44.5,-179.7984923],[45,-191.9557728],[45.5,-203.7278547],[46,-215.123617],[46.5,-226.1517534],[47,-236.8207764],[47.5,-247.1390208],[48,-257.1146468],[48.5,-266.7556443],[49,-276.0698356],[49.5,-285.0648791],[50,-293.7482725],[50.5,-302.1273563],[51,-310.2093163],[51.5,-318.0011874],[52,-325.5098561],[52.5,-332.742064],[53,-339.7044102],[53.5,-346.4033545],[54,-352.8452199],[54.5,-359.0361959],[55,-364.9823405],[55.5,-370.6895833],[56,-376.163728],[56.5,-381.4104549],[57,-386.4353233],[57.5,-391.2437742],[58,-395.8411323],[58.5,-400.2326088],[59,-404.4233034],[59.5,-408.4182065],[60,-412.2222017],[60.5,-415.8400676],[61,-419.2764803],[61.5,-422.5360152],[62,-425.6231491],[62.5,-428.5422624],[63,-431.2976408],[63.5,-433.8934773],[64,-436.333874],[64.5,-438.6228442],[65,-440.7643141],[65.5,-442.7621243],[66,-444.6200319],[66.5,-446.3417122],[67,-447.9307601],[67.5,-449.3906917],[68,-450.7249464],[68.5,-451.936888],[69,-453.0298065],[69.5,-454.0069193],[70,-454.8713731],[70.5,-455.626245],[71,-456.2745442],[71.5,-456.8192132],[72,-457.2631291],[72.5,-457.6091053],[73,-457.8598924],[73.5,-458.0181797],[74,-458.0865966],[74.5,-458.0677134],[75,-457.9640429],[75.5,-457.7780416],[76,-457.5121105],[76.5,-457.1685967],[77,-456.7497941],[77.5,-456.2579447],[78,-455.6952399],[78.5,-455.063821],[79,-454.3657807],[79.5,-453.603164],[80,-452.7779691],[80.5,-451.8921485],[81,-450.9476096],[81.5,-449.9462163],[82,-448.8897892],[82.5,-447.780107],[83,-446.6189072],[83.5,-445.4078868],[84,-444.1487034],[84.5,-442.842976],[85,-441.4922857],[85.5,-440.0981764],[86,-438.6621558],[86.5,-437.1856961],[87,-435.6702347],[87.5,-434.1171749],[88,-432.5278868],[88.5,-430.9037078],[89,-429.2459432],[89.5,-427.5558672],[90,-425.8347235],[90.5,-424.0837255],[91,-422.3040577],[91.5,-420.4968756],[92,-418.6633066],[92.5,-416.8044509],[93,-414.9213815],[93.5,-413.0151451],[94,-411.0867628],[94.5,-409.1372303],[95,-407.1675187],[95.5,-405.178575],[96,-403.1713225],[96.5,-401.1466613],[97,-399.1054689],[97.5,-397.0486009],[98,-394.9768908],[98.5,-392.8911513],[99,-390.7921741],[99.5,-388.6807307],[100,-386.5575727],[100.5,-384.4234325],[101,-382.2790232],[101.5,-380.1250394],[102,-377.9621576],[102.5,-375.7910365],[103,-373.6123173],[103.5,-371.4266242],[104,-369.234565],[104.5,-367.0367309],[105,-364.8336973],[105.5,-362.626024],[106,-360.4142557],[106.5,-358.1989222],[107,-355.9805384],[107.5,-353.7596054],[108,-351.5366102],[108.5,-349.3120261],[109,-347.0863132],[109.5,-344.8599186],[110,-342.6332765],[110.5,-340.406809],[111,-338.1809257],[111.5,-335.9560245],[112,-333.7324916],[112.5,-331.5107018],[113,-329.2910191],[113.5,-327.0737962],[114,-324.8593756],[114.5,-322.6480891],[115,-320.4402586],[115.5,-318.2361961],[116,-316.0362038],[116.5,-313.8405746],[117,-311.6495921],[117.5,-309.4635308],[118,-307.2826565],[118.5,-305.1072263],[119,-302.9374892],[119.5,-300.7736855],[120,-298.6160478],[120.5,-296.4648008],[121,-294.3201617],[121.5,-292.1823398],[122,-290.0515376],[122.5,-287.9279502],[123,-285.8117658],[123.5,-283.7031659],[124,-281.6023251],[124.5,-279.5094119],[125,-277.4245883],[125.5,-275.34801],[126,-273.279827],[126.5,-271.2201832],[127,-269.1692168],[127.5,-267.1270605],[128,-265.0938414],[128.5,-263.0696814],[129,-261.0546973],[129.5,-259.0490005],[130,-257.0526978],[130.5,-255.0658911],[131,-253.0886774],[131.5,-251.1211495],[132,-249.1633953],[132.5,-247.2154988],[133,-245.2775393],[133.5,-243.3495923],[134,-241.4317291],[134.5,-239.5240171],[135,-237.62652],[135.5,-235.7392976],[136,-233.8624061],[136.5,-231.9958982],[137,-230.1398232],[137.5,-228.2942269],[138,-226.4591519],[138.5,-224.6346378],[139,-222.8207207],[139.5,-221.017434],[140,-219.224808],[140.5,-217.4428703],[141,-215.6716457],[141.5,-213.911156],[142,-212.1614208],[142.5,-210.4224568],[143,-208.6942783],[143.5,-206.9768974],[144,-205.2703235],[144.5,-203.5745639],[145,-201.8896237],[145.5,-200.2155058],[146,-198.5522109],[146.5,-196.8997379],[147,-195.2580834],[147.5,-193.6272424],[148,-192.0072077],[148.5,-190.3979707],[149,-188.7995206],[149.5,-187.2118453],[150,-185.6349307],[150.5,-184.0687614],[151,-182.5133202],[151.5,-180.9685884],[152,-179.4345461],[152.5,-177.9111718],[153,-176.3984425],[153.5,-174.8963342],[154,-173.4048213],[154.5,-171.9238771],[155,-170.4534738],[155.5,-168.9935823],[156,-167.5441723],[156.5,-166.1052127],[157,-164.676671],[157.5,-163.258514],[158,-161.8507073],[158.5,-160.4532157],[159,-159.066003],[159.5,-157.6890322],[160,-156.3222653],[160.5,-154.9656638],[161,-153.6191882],[161.5,-152.2827981],[162,-150.9564527],[162.5,-149.6401104],[163,-148.3337287],[163.5,-147.0372648],[164,-145.7506751],[164.5,-144.4739155],[165,-143.2069412],[165.5,-141.949707],[166,-140.7021672],[166.5,-139.4642754],[167,-138.235985],[167.5,-137.0172488],[168,-135.8080192],[168.5,-134.6082482],[169,-133.4178874],[169.5,-132.2368882],[170,-131.0652013],[170.5,-129.9027775],[171,-128.749567],[171.5,-127.6055198],[172,-126.4705856],[172.5,-125.3447139],[173,-124.227854],[173.5,-123.1199549],[174,-122.0209654],[174.5,-120.9308341],[175,-119.8495095],[175.5,-118.7769399],[176,-117.7130735],[176.5,-116.6578582],[177,-115.6112419],[177.5,-114.5731726],[178,-113.5435978],[178.5,-112.5224653],[179,-111.5097225],[179.5,-110.505317],[180,-109.5091962],[180.5,-108.5213076],[181,-107.5415986],[181.5,-106.5700165],[182,-105.6065088],[182.5,-104.6510229],[183,-103.7035061],[183.5,-102.763906],[184,-101.83217],[184.5,-100.9082456],[185,-99.9920804],[185.5,-99.0836221],[186,-98.1828184],[186.5,-97.289617],[187,-96.4039658],[187.5,-95.5258128],[188,-94.655106],[188.5,-93.7917936],[189,-92.935824],[189.5,-92.0871454],[190,-91.2457064],[190.5,-90.4114558],[191,-89.5843421],[191.5,-88.7643145],[192,-87.9513219],[192.5,-87.1453137],[193,-86.3462391],[193.5,-85.5540479],[194,-84.7686896],[194.5,-83.9901141],[195,-83.2182717],[195.5,-82.4531124],[196,-81.6945868],[196.5,-80.9426455],[197,-80.1972392],[197.5,-79.458319],[198,-78.7258362],[198.5,-77.9997421],[199,-77.2799884],[199.5,-76.5665269],[200,-75.8593096],[200.5,-75.1582889],[201,-74.4634171],[201.5,-73.774647],[202,-73.0919315],[202.5,-72.4152238],[203,-71.7444772],[203.5,-71.0796454],[204,-70.4206821],[204.5,-69.7675415],[205,-69.1201779],[205.5,-68.4785457],[206,-67.8425998],[206.5,-67.2122953],[207,-66.5875873],[207.5,-65.9684314],[208,-65.3547833],[208.5,-64.746599],[209,-64.1438348],[209.5,-63.5464472],[210,-62.9543929],[210.5,-62.3676289],[211,-61.7861125],[211.5,-61.2098011],[212,-60.6386524],[212.5,-60.0726246],[213,-59.5116758],[213.5,-58.9557645],[214,-58.4048496],[214.5,-57.85889],[215,-57.3178449],[215.5,-56.781674],[216,-56.250337],[216.5,-55.7237939],[217,-55.2020051],[217.5,-54.684931],[218,-54.1725325],[218.5,-53.6647706],[219,-53.1616067],[219.5,-52.6630023],[220,-52.1689193],[220.5,-51.6793197],[221,-51.1941658],[221.5,-50.7134203],[222,-50.2370461],[222.5,-49.7650061],[223,-49.2972637],[223.5,-48.8337826],[224,-48.3745266],[224.5,-47.9194598],[225,-47.4685466],[225.5,-47.0217516],[226,-46.5790396],[226.5,-46.1403758],[227,-45.7057254],[227.5,-45.2750542],[228,-44.848328],[228.5,-44.4255128],[229,-44.0065751],[229.5,-43.5914813],[230,-43.1801984],[230.5,-42.7726934],[231,-42.3689337],[231.5,-41.9688867],[232,-41.5725204],[232.5,-41.1798027],[233,-40.7907019],[233.5,-40.4051866],[234,-40.0232256],[234.5,-39.6447877],[235,-39.2698422],[235.5,-38.8983586],[236,-38.5303067],[236.5,-38.1656562],[237,-37.8043774],[237.5,-37.4464407],[238,-37.0918166],[238.5,-36.740476],[239,-36.3923901],[239.5,-36.04753],[240,-35.7058673],[240.5,-35.3673738],[241,-35.0320213],[241.5,-34.6997822],[242,-34.3706287],[242.5,-34.0445336],[243,-33.7214696],[243.5,-33.4014098],[244,-33.0843275],[244.5,-32.7701962],[245,-32.4589895],[245.5,-32.1506814],[246,-31.845246],[246.5,-31.5426576],[247,-31.2428908],[247.5,-30.9459202],[248,-30.6517209],[248.5,-30.360268],[249,-30.0715368],[249.5,-29.7855029],[250,-29.502142],[250.5,-29.2214302],[251,-28.9433435],[251.5,-28.6678583],[252,-28.3949511],[252.5,-28.1245987],[253,-27.856778],[253.5,-27.5914661],[254,-27.3286404],[254.5,-27.0682783],[255,-26.8103575],[255.5,-26.5548559],[256,-26.3017516],[256.5,-26.0510228],[257,-25.8026479],[257.5,-25.5566056],[258,-25.3128745],[258.5,-25.0714338],[259,-24.8322625],[259.5,-24.59534],[260,-24.3606457],[260.5,-24.1281593],[261,-23.8978608],[261.5,-23.66973],[262,-23.4437472],[262.5,-23.2198927],[263,-22.9981471],[263.5,-22.7784911],[264,-22.5609054],[264.5,-22.3453712],[265,-22.1318696],[265.5,-21.920382],[266,-21.7108898],[266.5,-21.5033748],[267,-21.2978188],[267.5,-21.0942037],[268,-20.8925117],[268.5,-20.6927251],[269,-20.4948263],[269.5,-20.2987979],[270,-20.1046228],[270.5,-19.9122837],[271,-19.7217639],[271.5,-19.5330463],[272,-19.3461145],[272.5,-19.1609518],[273,-18.977542],[273.5,-18.7958689],[274,-18.6159162],[274.5,-18.4376682],[275,-18.261109],[275.5,-18.086223],[276,-17.9129947],[276.5,-17.7414086],[277,-17.5714495],[277.5,-17.4031024],[278,-17.2363523],[278.5,-17.0711843],[279,-16.9075837],[279.5,-16.7455359],[280,-16.5850265],[280.5,-16.4260412],[281,-16.2685658],[281.5,-16.1125862],[282,-15.9580884],[282.5,-15.8050588],[283,-15.6534835],[283.5,-15.503349],[284,-15.3546419],[284.5,-15.2073488],[285,-15.0614565],[285.5,-14.916952],[286,-14.7738222],[286.5,-14.6320544],[287,-14.4916358],[287.5,-14.3525537],[288,-14.2147956],[288.5,-14.0783493],[289,-13.9432022],[289.5,-13.8093424],[290,-13.6767578],[290.5,-13.5454363],[291,-13.4153661],[291.5,-13.2865356],[292,-13.158933],[292.5,-13.0325468],[293,-12.9073657],[293.5,-12.7833783],[294,-12.6605734],[294.5,-12.5389398],[295,-12.4184666],[295.5,-12.2991429],[296,-12.1809578],[296.5,-12.0639007],[297,-11.9479609],[297.5,-11.8331278],[298,-11.7193912],[298.5,-11.6067406],[299,-11.4951658],[299.5,-11.3846567],[300,-11.2752032],[300.5,-11.1667954],[301,-11.0594235],[301.5,-10.9530776],[302,-10.847748],[302.5,-10.7434252],[303,-10.6400997],[303.5,-10.5377621],[304,-10.436403],[304.5,-10.3360131],[305,-10.2365834],[305.5,-10.1381047],[306,-10.0405681],[306.5,-9.9439646],[307,-9.8482854],[307.5,-9.7535218],[308,-9.6596651],[308.5,-9.5667068],[309,-9.4746382],[309.5,-9.3834511],[310,-9.293137],[310.5,-9.2036877],[311,-9.115095],[311.5,-9.0273507],[312,-8.9404469],[312.5,-8.8543755],[313,-8.7691286],[313.5,-8.6846986],[314,-8.6010775],[314.5,-8.5182577],[315,-8.4362316],[315.5,-8.3549918],[316,-8.2745306],[316.5,-8.1948408],[317,-8.1159149],[317.5,-8.0377458],[318,-7.9603262],[318.5,-7.8836491],[319,-7.8077073],[319.5,-7.7324939],[320,-7.658002],[320.5,-7.5842247],[321,-7.5111551],[321.5,-7.4387866],[322,-7.3671126],[322.5,-7.2961263],[323,-7.2258212],[323.5,-7.1561909],[324,-7.0872289],[324.5,-7.0189289],[325,-6.9512846],[325.5,-6.8842897],[326,-6.817938],[326.5,-6.7522234],[327,-6.6871399],[327.5,-6.6226814],[328,-6.5588419],[328.5,-6.4956156],[329,-6.4329966],[329.5,-6.3709792],[330,-6.3095575]],"c":"force4","w":2.4},{"t":"line","p":[162.4,221.5,238.3,221.5],"c":"force3","w":1.8},{"t":"text","p":[241.6,225.5],"s":"lowest energy level","c":"force3","size":11,"a":"start"},{"t":"arrow","p":[482.5,234.4,482.5,42],"c":"force2","w":1.6,"head":7},{"t":"text","p":[488.5,136.6],"s":"Dₑ = 458 kJ/mol","c":"force2","size":12,"a":"start"},{"t":"arrow","p":[400,223.5,400,42],"c":"force","w":1.6,"head":7},{"t":"text","p":[394,124],"s":"D₀ = 432","c":"force","size":12,"a":"end"},{"t":"line","p":[192.3,230.4,192.3,252.4],"c":"muted","w":1.2,"dash":true},{"t":"text","p":[192.3,264.4],"s":"74 pm","c":"muted","size":11},{"t":"line","p":[192.3,232.4,482.5,232.4],"c":"muted","w":1,"dash":true}]}
---
The energy of two hydrogen atoms as a function of the distance between the nuclei, described with a Morse function fitted to the spectroscopic data. The minimum falls at $74\un{pm}$; the depth of the well is $D_e$, and the energy needed to separate the atoms from the lowest level actually occupied is $D_0$.
:::

The curve has its minimum at the **bond length**, the equilibrium distance between the nuclei, which for $\mathrm{H_2}$ is $74.14\un{pm}$. The depth of the well, measured from the minimum, is $D_e=458\un{kJ/mol}$, equal to $4.75\un{eV}$ per molecule. A real molecule, however, is never at rest at the bottom of the well. Even at absolute zero the nuclei vibrate, by the uncertainty principle met in the chapter on atomic levels, and the lowest vibrational level lies about $26\un{kJ/mol}$ above the minimum. The energy needed to separate the atoms starting from that level, the **dissociation energy** $D_0$, is the one that is measured: $432.07\un{kJ/mol}$, that is, $4.478\un{eV}$.

The first quantum explanation of the bond in the hydrogen molecule was given in 1927 by Walter Heitler and Fritz London, a few months after the publication of the Schrödinger equation. Their calculation showed that the bond arises from the wave behaviour of electrons: when the two electrons have opposite spins, the wave function of the molecule concentrates the charge density between the nuclei, lowering the energy; with parallel spins the density between the nuclei decreases, and the atoms repel each other. The pair of electrons with opposite spins in the covalent bond therefore has a precise quantum foundation, linked to the Pauli principle.

## Lewis structures {#lewis}

In 1916, in the same work in which he proposed the octet rule, Gilbert N. Lewis suggested that two atoms can bond by sharing a pair of electrons, which counts towards the octet of both. In the **Lewis structure** of a molecule the shared pairs, or **bonding pairs**, are represented by a line between the two atoms; the pairs that belong to a single atom, the **lone pairs** or unshared pairs, are represented by two dots.

In the chlorine molecule each atom, with seven valence electrons, puts one in common: the shared pair brings both to eight electrons, and each atom also has three lone pairs. In water the oxygen, with six valence electrons, forms two bonds with two hydrogen atoms and keeps two lone pairs; each hydrogen reaches the configuration of helium with two electrons.

::: metodo Writing a Lewis structure
1. Count the valence electrons of all the atoms; for an ion, add one electron for each negative charge and remove one for each positive charge.
2. Choose the central atom, usually the least electronegative and hardly ever hydrogen or fluorine, and connect it to the others with single bonds.
3. Complete the octet of the outer atoms with lone pairs.
4. Place the remaining electrons on the central atom, in pairs.
5. If the central atom has fewer than eight electrons, transform lone pairs of the neighbouring atoms into bonding pairs, forming double or triple bonds.
6. Check that the total number of electrons is that of point 1.
:::

For carbon dioxide the valence electrons are $4+2\times6=16$. With the carbon at the centre and two single bonds twelve electrons remain, which complete the octets of the two oxygens; the carbon, however, has only four. By transforming one lone pair of each oxygen into a second bonding pair we obtain two **double bonds**, $\mathrm{O{=}C{=}O}$, and all three atoms have the octet. In the nitrogen molecule the ten valence electrons give a **triple bond**, $\mathrm{N{\equiv}N}$, with one lone pair on each atom.

::: figura lewis-molecole
{"w":660,"h":230,"items":[{"t":"text","p":[80,100],"s":"O","c":"ax","size":22},{"t":"text","p":[40,138],"s":"H","c":"ax","size":20},{"t":"text","p":[120,138],"s":"H","c":"ax","size":20},{"t":"line","p":[70,104,48,124],"c":"ax","w":2},{"t":"line","p":[90,104,112,124],"c":"ax","w":2},{"t":"circle","p":[76,70,2.4],"c":"force"},{"t":"circle","p":[84,70,2.4],"c":"force"},{"t":"circle","p":[56,88,2.4],"c":"force"},{"t":"circle","p":[56,96,2.4],"c":"force"},{"t":"text","p":[80,180],"s":"H₂O","c":"muted","size":12},{"t":"text","p":[230,100],"s":"N","c":"ax","size":22},{"t":"text","p":[190,138],"s":"H","c":"ax","size":20},{"t":"text","p":[270,138],"s":"H","c":"ax","size":20},{"t":"text","p":[230,150],"s":"H","c":"ax","size":20},{"t":"line","p":[220,104,198,124],"c":"ax","w":2},{"t":"line","p":[240,104,262,124],"c":"ax","w":2},{"t":"line","p":[230,106,230,132],"c":"ax","w":2},{"t":"circle","p":[226,70,2.4],"c":"force"},{"t":"circle","p":[234,70,2.4],"c":"force"},{"t":"text","p":[230,180],"s":"NH₃","c":"muted","size":12},{"t":"text","p":[360,100],"s":"O","c":"ax","size":22},{"t":"text","p":[420,100],"s":"C","c":"ax","size":22},{"t":"text","p":[480,100],"s":"O","c":"ax","size":22},{"t":"line","p":[372,90,408,90],"c":"ax","w":2},{"t":"line","p":[372,99,408,99],"c":"ax","w":2},{"t":"line","p":[432,90,468,90],"c":"ax","w":2},{"t":"line","p":[432,99,468,99],"c":"ax","w":2},{"t":"circle","p":[356,70,2.4],"c":"force"},{"t":"circle","p":[364,70,2.4],"c":"force"},{"t":"circle","p":[476,70,2.4],"c":"force"},{"t":"circle","p":[484,70,2.4],"c":"force"},{"t":"circle","p":[356,120,2.4],"c":"force"},{"t":"circle","p":[364,120,2.4],"c":"force"},{"t":"circle","p":[476,120,2.4],"c":"force"},{"t":"circle","p":[484,120,2.4],"c":"force"},{"t":"text","p":[420,180],"s":"CO₂","c":"muted","size":12},{"t":"text","p":[550,100],"s":"N","c":"ax","size":22},{"t":"text","p":[610,100],"s":"N","c":"ax","size":22},{"t":"line","p":[562,86,598,86],"c":"ax","w":2},{"t":"line","p":[562,94,598,94],"c":"ax","w":2},{"t":"line","p":[562,102,598,102],"c":"ax","w":2},{"t":"circle","p":[530,90,2.4],"c":"force"},{"t":"circle","p":[530,98,2.4],"c":"force"},{"t":"circle","p":[630,90,2.4],"c":"force"},{"t":"circle","p":[630,98,2.4],"c":"force"},{"t":"text","p":[580,180],"s":"N₂","c":"muted","size":12},{"t":"text","p":[310,215],"s":"line: bonding pair","c":"muted","size":11,"a":"end"},{"t":"text","p":[330,215],"s":"dots: lone pairs","c":"muted","size":11,"a":"start"}]}
---
Lewis structures of water, ammonia, carbon dioxide and nitrogen. Each line represents a shared pair of electrons, each pair of dots a lone pair; in all the molecules the atoms other than hydrogen have eight electrons around them.
:::

## Multiple bonds: order, length, energy {#multipli}

The number of pairs shared between two atoms is called the **bond order**: one for a single bond, two for a double, three for a triple. More shared pairs keep the nuclei closer together and bind them more strongly. The three carbon-carbon bonds of ethane, ethylene and acetylene show this clearly: the lengths are about $154$, $134$ and $120\un{pm}$.

The diatomic molecules of the second period offer the most direct comparison, because for them the bond length and energy are measured without ambiguity.

::: figura ordine
{"w":640,"h":235,"items":[{"t":"text","p":[170,24],"s":"bond length (pm)","c":"ax","size":12},{"t":"text","p":[480,24],"s":"bond energy (kJ/mol)","c":"ax","size":12},{"t":"text","p":[70,66],"s":"N₂","c":"ax","size":14,"a":"end"},{"t":"text","p":[70,82],"s":"triple","c":"muted","size":10,"a":"end"},{"t":"rect","p":[80,52,164.7,24],"c":"force2","r":1},{"t":"text","p":[250.7,69],"s":"109.8","c":"ax","size":11,"a":"start"},{"t":"rect","p":[370,52,226.8,24],"c":"force","r":1},{"t":"text","p":[602.8,69],"s":"945","c":"ax","size":11,"a":"start"},{"t":"text","p":[70,122],"s":"O₂","c":"ax","size":14,"a":"end"},{"t":"text","p":[70,138],"s":"double","c":"muted","size":10,"a":"end"},{"t":"rect","p":[80,108,181.1,24],"c":"force2","r":1},{"t":"text","p":[267.1,125],"s":"120.7","c":"ax","size":11,"a":"start"},{"t":"rect","p":[370,108,119.5,24],"c":"force","r":1},{"t":"text","p":[495.5,125],"s":"498","c":"ax","size":11,"a":"start"},{"t":"text","p":[70,178],"s":"F₂","c":"ax","size":14,"a":"end"},{"t":"text","p":[70,194],"s":"single","c":"muted","size":10,"a":"end"},{"t":"rect","p":[80,164,211.8,24],"c":"force2","r":1},{"t":"text","p":[297.8,181],"s":"141.2","c":"ax","size":11,"a":"start"},{"t":"rect","p":[370,164,37.9,24],"c":"force","r":1},{"t":"text","p":[413.9,181],"s":"158","c":"ax","size":11,"a":"start"},{"t":"text","p":[320,222],"s":"more shared pairs: shorter, stronger bond","c":"muted","size":12}]}
---
Bond lengths and bond enthalpies at $25\,^\circ\mathrm{C}$ of nitrogen, oxygen and fluorine. On passing from the triple bond of nitrogen to the single bond of fluorine the distance between the nuclei increases by a third and the energy needed to separate the atoms decreases six times.
:::

The energy of the triple bond of nitrogen, $945\un{kJ/mol}$, is among the largest in chemistry, and explains the inertness of atmospheric nitrogen: to make it react, in the industrial synthesis of ammonia as in the root nodules of legumes, catalysts and a lot of energy are needed. The bond of fluorine, at the opposite extreme, is exceptionally weak, $158\un{kJ/mol}$, because the lone pairs of the two atoms, very close together, repel each other; this is why molecular fluorine is the most reactive element in the periodic table.

The energy of a double bond is greater than that of the corresponding single bond, but in general it is not twice as large. The second and third bonds are formed by electrons distributed in regions different from the first, as we shall see when speaking of $\sigma$ and $\pi$ bonds, and their strength depends on the pair of atoms. From the enthalpies of formation we find, for example, that the single oxygen-oxygen bond of hydrogen peroxide is about $144\un{kJ/mol}$, while the double bond of the oxygen molecule is $498$, more than three times as much.

## Formal charge {#carica-formale}

For many molecules several Lewis structures that respect the octet can be written. To choose the most representative one we use the **formal charge**, the charge that an atom would have if the electrons of each bond were divided equally between the two atoms:

$$\text{formal charge}=\text{valence electrons}-\text{unshared electrons}-\tfrac12\,\text{shared electrons}.$$

The sum of the formal charges is equal to the charge of the species, zero for a neutral molecule. Among several possible structures the preferred one has small formal charges, with any negative charges on the more electronegative atoms.

::: esempio The structure of carbon dioxide
Compare the structure $\mathrm{O{=}C{=}O}$ with the alternative structure $\mathrm{{}^-O{-}C{\equiv}O^+}$, in which one oxygen forms a single bond and has three lone pairs, the other a triple bond and one lone pair.

In the first structure each oxygen has four unshared electrons and four shared ones, and hence formal charge $6-4-2=0$. The carbon has eight shared electrons: $4-0-4=0$. In the second the oxygen with the single bond has $6-6-1=-1$, the one with the triple bond $6-2-3=+1$, the carbon $0$. The first structure, without formal charges, is the most representative, and is confirmed by experiment: the two carbon-oxygen bonds of carbon dioxide are equal, $116\un{pm}$ long.
:::

## Resonance {#risonanza}

For some molecules and ions no single Lewis structure is satisfactory. In the nitrate ion, $\mathrm{NO_3^-}$, with $24$ valence electrons, the central nitrogen reaches the octet only if it forms a double bond with one of the three oxygens. Three equivalent structures can be written, which differ only in the position of the double bond. If just one of them were correct, the ion should have one bond shorter than the other two; measurements show instead three identical bonds, of length intermediate between a single and a double.

The real structure is an average of the three, and is said to be a **resonance hybrid**. The equivalent Lewis structures are written separated by a double-headed arrow, $\leftrightarrow$, which does not indicate an equilibrium. The molecule has the same distribution of electrons at every instant, and none of the Lewis structures, taken alone, manages to represent it. In the nitrate ion each nitrogen-oxygen bond has order $1\tfrac13$, because four bonding pairs are distributed over three bonds.

The most famous example is benzene, $\mathrm{C_6H_6}$, a ring of six carbon atoms. The two structures with alternating single and double bonds proposed by August Kekulé in 1865 would predict bonds of two different lengths; the six carbon-carbon bonds of benzene are instead all equal, about $140\un{pm}$ long, between the $154$ of a single bond and the $134$ of a double. The electrons of the double bonds are **delocalised** over the whole ring, and this delocalisation makes benzene more stable than its Lewis structures would lead us to expect.

## Exceptions to the octet rule {#eccezioni}

The octet rule has three types of exceptions.

- **Molecules with an odd number of electrons**, called radicals. Nitric oxide, $\mathrm{NO}$, has eleven valence electrons, and one of the two atoms necessarily remains with seven electrons. Radicals are generally very reactive; nitric oxide is also a signalling molecule in the cardiovascular system.
- **Incomplete octets.** Boron trifluoride, $\mathrm{BF_3}$, has a boron atom with only six electrons. The structures with a boron-fluorine double bond, which would give the octet, put a positive formal charge on fluorine, the most electronegative of the elements, and contribute little. The shortage of electrons makes $\mathrm{BF_3}$ eager for a pair from another species: it reacts with ammonia, forming a bond in which both electrons come from the nitrogen.
- **Expanded octets.** Elements of the third period and beyond form compounds in which the central atom is surrounded by more than four pairs: phosphorus pentachloride, $\mathrm{PCl_5}$, with five bonds, sulfur hexafluoride, $\mathrm{SF_6}$, with six. The traditional description attributed the phenomenon to the $d$ orbitals available from the third period; modern calculations show that their contribution is small, and that what counts most is the greater size of the central atom, which can accommodate more neighbouring atoms, together with the strong polarity of the bonds with very electronegative atoms.

## Polar bonds and dipole moment {#polarita}

In the hydrogen molecule the bonding pair is shared perfectly equally. In hydrogen fluoride, $\mathrm{HF}$, fluorine is much more electronegative than hydrogen, and the electron density of the bond is displaced towards it. The fluorine carries a small negative charge, the hydrogen a small positive charge, indicated by $\delta-$ and $\delta+$. The bond is a **polar covalent bond**, halfway between the pure covalent bond and the ionic bond described in the previous chapter.

A pair of charges $+q$ and $-q$ at a distance $d$ forms an **electric dipole**, characterised by the **dipole moment** $\mu=q\,d$. Polar molecules orient themselves in an electric field, and $\mu$ is derived from the measurement of this behaviour. Chemistry still uses a traditional unit, the debye, named after the physicist Peter Debye:

$$1\un{D}=3.33564\times10^{-30}\un{C\,m}.$$

An electron and a proton at a distance of $100\un{pm}$ would form a dipole of $4.80\un{D}$. Comparing the measured dipole moment with the one that there would be if the charge were a whole electron, we derive the **partial charge** of the atoms, in units of the elementary charge:

$$\delta=\frac{\mu}{e\,d}.$$

::: esempio The partial charge in hydrogen fluoride
The dipole moment of gaseous $\mathrm{HF}$ is $1.83\un{D}$ and the bond length $91.7\un{pm}$. Calculate the partial charge.

In units of the International System the dipole moment is $\mu\simeq6.09\times10^{-30}\un{C\,m}$. A whole electron at a distance of $91.7\un{pm}$ would give $e\,d\simeq1.47\times10^{-29}\un{C\,m}$. The ratio is $\delta\simeq0.41$: the fluorine carries about two fifths of the charge of an electron, and the bond has a considerable ionic character, while remaining covalent.
:::

In the series of the hydrogen halides the difference in electronegativity decreases from fluorine to iodine, and with it the partial charge.

::: figura dipolo
{"w":640,"h":298,"items":[{"t":"axes","o":[90,245],"x":[470,""],"y":[222,"dipole moment (D)"],"sx":1,"sy":95,"xt":[],"yt":[[0.5,"0.5"],[1,"1.0"],[1.5,"1.5"]]},{"t":"rect","p":[128,71.2,44,173.8],"c":"force3","r":1},{"t":"text","p":[150,63.2],"s":"1.83 D","c":"ax","size":11},{"t":"text","p":[150,266],"s":"HF","c":"ax","size":13},{"t":"text","p":[150,284],"s":"δ ≈ 0.41","c":"muted","size":11},{"t":"rect","p":[238,139.6,44,105.5],"c":"force3","r":1},{"t":"text","p":[260,131.6],"s":"1.11 D","c":"ax","size":11},{"t":"text","p":[260,266],"s":"HCl","c":"ax","size":13},{"t":"text","p":[260,284],"s":"δ ≈ 0.18","c":"muted","size":11},{"t":"rect","p":[348,166.2,44,78.8],"c":"force3","r":1},{"t":"text","p":[370,158.2],"s":"0.83 D","c":"ax","size":11},{"t":"text","p":[370,266],"s":"HBr","c":"ax","size":13},{"t":"text","p":[370,284],"s":"δ ≈ 0.12","c":"muted","size":11},{"t":"rect","p":[458,202.2,44,42.8],"c":"force3","r":1},{"t":"text","p":[480,194.2],"s":"0.45 D","c":"ax","size":11},{"t":"text","p":[480,266],"s":"HI","c":"ax","size":13},{"t":"text","p":[480,284],"s":"δ ≈ 0.06","c":"muted","size":11}]}
---
Dipole moments and partial charges of the gaseous hydrogen halides. From fluorine to iodine the bond length grows from $92$ to $161\un{pm}$, and yet the dipole moment decreases four times, because the partial charge is reduced seven times.
:::

The polarity of a bond does not coincide with the polarity of the molecule. In carbon dioxide both carbon-oxygen bonds are polar, but the two dipoles have opposite directions and cancel out, because the molecule is linear; in water the two dipoles of the oxygen-hydrogen bonds form an angle, and the molecule has a dipole moment of $1.85\un{D}$. To decide whether a molecule is polar we therefore need its geometry, which is the subject of the chapter [Molecular geometry and VSEPR](unit:chemistry-08).

## The shape of the potential well {#morse}

The curve in the figure on the bond of the hydrogen molecule contains more information than is needed to define bond length and bond energy. Its curvature at the minimum determines the frequency with which the molecule vibrates, its asymmetry describes how the vibration changes when the energy grows.

::: approfondimento The Morse function
In 1929 Philip Morse proposed describing the energy of a diatomic molecule with the function
$$V(r)=D_e\left[1-e^{-a(r-r_e)}\right]^2-D_e,$$
which is $-D_e$ at the minimum, at $r=r_e$, and tends to zero at a great distance. The parameter $a$ fixes the width of the well; for hydrogen, with $D_e=4.748\un{eV}$, it is $a=0.01944\un{pm^{-1}}$.

Close to the minimum the function behaves like the energy of a spring. Expanding the exponential to first order we find $V\simeq-D_e+\tfrac12k(r-r_e)^2$, with elastic constant
$$k=2D_ea^2\simeq575\un{N/m}.$$
The masses that vibrate are the two protons, and in the relative motion what counts is the **reduced mass** $m_\mathrm{r}=m_1m_2/(m_1+m_2)$, half the mass of a hydrogen atom. The angular frequency of the vibration is $\omega=\sqrt{k/m_\mathrm{r}}\simeq8.29\times10^{14}\un{rad/s}$.

Quantum mechanics assigns to the harmonic oscillator energy levels $(v+\tfrac12)\hbar\omega$, with $v=0,1,2,\dots$, and the lowest level has energy $\tfrac12\hbar\omega$. For one mole of molecules this is about $26.3\un{kJ/mol}$, close to the measured difference between $D_e$ and $D_0$, $26.0\un{kJ/mol}$. The small discrepancy arises from the fact that the real well widens on going upwards more than a parabola would, and the vibrational levels crowd together.

In the deuterium molecule, $\mathrm{D_2}$, the energy curve is practically the same, because it depends on the electrons and on the charges of the nuclei; the reduced mass, however, is double, and the zero-point energy smaller by a factor $\sqrt2$. This is why the $\mathrm{D{-}D}$ bond requires a few kilojoules more to be broken, and reactions that break bonds with deuterium are slower than those with hydrogen.
:::

## Bond energies and reactions {#energie}

The dissociation energy of a bond is measured for diatomic molecules by spectroscopy, or is derived from the enthalpies of formation of the gaseous atoms, as in the chapter [Thermochemistry and calorimetry](unit:chemistry-16). The two routes give slightly different values, because spectroscopy gives the energy $D_0$ at absolute zero and thermochemistry the enthalpy at $25\,^\circ\mathrm{C}$: for hydrogen $432.1$ and $436.0\un{kJ/mol}$. In calculations on reactions the second is used.

Bond enthalpies make it possible to understand where the energy of a reaction comes from. In the reaction between gaseous hydrogen and chlorine,

$$\mathrm{H_2(g)}+\mathrm{Cl_2(g)}\longrightarrow2\,\mathrm{HCl(g)},$$

one $\mathrm{H{-}H}$ bond, $436.0\un{kJ/mol}$, and one $\mathrm{Cl{-}Cl}$ bond, $243.4\un{kJ/mol}$, are broken, and two $\mathrm{H{-}Cl}$ bonds, $432.0\un{kJ/mol}$ each, are formed. The balance is

$$\Delta_\mathrm{r}H=436.0+243.4-2\times432.0=-184.6\un{kJ},$$

exactly twice the enthalpy of formation of $\mathrm{HCl}$. The reaction releases energy because in place of the weak chlorine bond a second $\mathrm{H{-}Cl}$ bond is formed, almost as strong as that of hydrogen.

For polyatomic molecules the situation is more complicated, because bonds of the same type are not equivalent. The four energies needed to detach the hydrogen atoms of methane one after the other are all different, and vary between about $340$ and about $460\un{kJ/mol}$; their average, $416\un{kJ/mol}$, is the **mean bond enthalpy** $\mathrm{C{-}H}$. For the reaction

$$\mathrm{CH_4(g)}+\mathrm{Cl_2(g)}\longrightarrow\mathrm{CH_3Cl(g)}+\mathrm{HCl(g)},$$

it is best to use the energy of the bond that is really broken, the first $\mathrm{C{-}H}$ of methane, about $439\un{kJ/mol}$, and that of the bond that forms, $\mathrm{C{-}Cl}$ in chloromethane, about $350\un{kJ/mol}$. The estimate, $439+243-350-432\simeq-100\un{kJ}$, coincides with the value derived from the enthalpies of formation.

Bond enthalpies also show the effect of the repulsion between lone pairs. From the enthalpy of formation of gaseous hydrogen peroxide we derive an $\mathrm{O{-}O}$ bond of about $144\un{kJ/mol}$, one of the weakest of those met in organic and biological molecules. This is the reason why peroxides decompose easily and are used as bleaching agents and as initiators of polymerisation reactions.

## The bond as an overlap of orbitals {#valenza}

The theory of Heitler and London, extended in the following years by Linus Pauling and John Slater, is known as **valence bond theory**. It describes the covalent bond as the **overlap** of two atomic orbitals, each occupied by one electron, in the region between the two nuclei. The two electrons, with opposite spins, together occupy the overlap region, and their attraction towards both nuclei holds the molecule together. The greater the overlap, the stronger the bond.

Overlap can take place in two different ways.

- In the **$\sigma$ bond** the orbitals overlap along the axis joining the nuclei, and the electron density of the bond has cylindrical symmetry around the axis. The $\sigma$ bonds include that of the hydrogen molecule, between two $1s$ orbitals, that of hydrogen chloride, between the $1s$ orbital of hydrogen and a $3p$ orbital of chlorine, and that of the chlorine molecule, between two $3p$ orbitals pointing towards each other.
- In the **$\pi$ bond** two parallel $p$ orbitals overlap sideways, above and below the axis. The electron density is concentrated in two lobes, and on the axis itself it is zero.

::: figura sovrapposizione
{"w":640,"h":185,"items":[{"t":"poly","pts":[[100,80],[99.6,84.7],[98.5,89.3],[96.7,93.6],[94.3,97.6],[91.2,101.2],[87.6,104.3],[83.6,106.7],[79.3,108.5],[74.7,109.6],[70,110],[65.3,109.6],[60.7,108.5],[56.4,106.7],[52.4,104.3],[48.8,101.2],[45.7,97.6],[43.3,93.6],[41.5,89.3],[40.4,84.7],[40,80],[40.4,75.3],[41.5,70.7],[43.3,66.4],[45.7,62.4],[48.8,58.8],[52.4,55.7],[56.4,53.3],[60.7,51.5],[65.3,50.4],[70,50],[74.7,50.4],[79.3,51.5],[83.6,53.3],[87.6,55.7],[91.2,58.8],[94.3,62.4],[96.7,66.4],[98.5,70.7],[99.6,75.3],[100,80]],"c":"force2","w":1.8,"close":true},{"t":"poly","pts":[[145,80],[144.6,84.7],[143.5,89.3],[141.7,93.6],[139.3,97.6],[136.2,101.2],[132.6,104.3],[128.6,106.7],[124.3,108.5],[119.7,109.6],[115,110],[110.3,109.6],[105.7,108.5],[101.4,106.7],[97.4,104.3],[93.8,101.2],[90.7,97.6],[88.3,93.6],[86.5,89.3],[85.4,84.7],[85,80],[85.4,75.3],[86.5,70.7],[88.3,66.4],[90.7,62.4],[93.8,58.8],[97.4,55.7],[101.4,53.3],[105.7,51.5],[110.3,50.4],[115,50],[119.7,50.4],[124.3,51.5],[128.6,53.3],[132.6,55.7],[136.2,58.8],[139.3,62.4],[141.7,66.4],[143.5,70.7],[144.6,75.3],[145,80]],"c":"force2","w":1.8,"close":true},{"t":"circle","p":[70,80,3],"c":"ax"},{"t":"circle","p":[115,80,3],"c":"ax"},{"t":"text","p":[92,140],"s":"σ from two s orbitals","c":"muted","size":11},{"t":"poly","pts":[[251,80],[250.7,82.5],[249.7,84.9],[248.2,87.3],[246,89.4],[243.4,91.3],[240.3,92.9],[236.8,94.3],[233,95.2],[229.1,95.8],[225,96],[220.9,95.8],[217,95.2],[213.2,94.3],[209.7,92.9],[206.6,91.3],[204,89.4],[201.8,87.3],[200.3,84.9],[199.3,82.5],[199,80],[199.3,77.5],[200.3,75.1],[201.8,72.7],[204,70.6],[206.6,68.7],[209.7,67.1],[213.2,65.7],[217,64.8],[220.9,64.2],[225,64],[229.1,64.2],[233,64.8],[236.8,65.7],[240.3,67.1],[243.4,68.7],[246,70.6],[248.2,72.7],[249.7,75.1],[250.7,77.5],[251,80]],"c":"force2","w":1.8,"close":true},{"t":"poly","pts":[[303,80],[302.7,82.5],[301.7,84.9],[300.2,87.3],[298,89.4],[295.4,91.3],[292.3,92.9],[288.8,94.3],[285,95.2],[281.1,95.8],[277,96],[272.9,95.8],[269,95.2],[265.2,94.3],[261.7,92.9],[258.6,91.3],[256,89.4],[253.8,87.3],[252.3,84.9],[251.3,82.5],[251,80],[251.3,77.5],[252.3,75.1],[253.8,72.7],[256,70.6],[258.6,68.7],[261.7,67.1],[265.2,65.7],[269,64.8],[272.9,64.2],[277,64],[281.1,64.2],[285,64.8],[288.8,65.7],[292.3,67.1],[295.4,68.7],[298,70.6],[300.2,72.7],[301.7,75.1],[302.7,77.5],[303,80]],"c":"force","w":1.8,"close":true},{"t":"poly","pts":[[349,80],[348.7,82.5],[347.7,84.9],[346.2,87.3],[344,89.4],[341.4,91.3],[338.3,92.9],[334.8,94.3],[331,95.2],[327.1,95.8],[323,96],[318.9,95.8],[315,95.2],[311.2,94.3],[307.7,92.9],[304.6,91.3],[302,89.4],[299.8,87.3],[298.3,84.9],[297.3,82.5],[297,80],[297.3,77.5],[298.3,75.1],[299.8,72.7],[302,70.6],[304.6,68.7],[307.7,67.1],[311.2,65.7],[315,64.8],[318.9,64.2],[323,64],[327.1,64.2],[331,64.8],[334.8,65.7],[338.3,67.1],[341.4,68.7],[344,70.6],[346.2,72.7],[347.7,75.1],[348.7,77.5],[349,80]],"c":"force2","w":1.8,"close":true},{"t":"poly","pts":[[401,80],[400.7,82.5],[399.7,84.9],[398.2,87.3],[396,89.4],[393.4,91.3],[390.3,92.9],[386.8,94.3],[383,95.2],[379.1,95.8],[375,96],[370.9,95.8],[367,95.2],[363.2,94.3],[359.7,92.9],[356.6,91.3],[354,89.4],[351.8,87.3],[350.3,84.9],[349.3,82.5],[349,80],[349.3,77.5],[350.3,75.1],[351.8,72.7],[354,70.6],[356.6,68.7],[359.7,67.1],[363.2,65.7],[367,64.8],[370.9,64.2],[375,64],[379.1,64.2],[383,64.8],[386.8,65.7],[390.3,67.1],[393.4,68.7],[396,70.6],[398.2,72.7],[399.7,75.1],[400.7,77.5],[401,80]],"c":"force","w":1.8,"close":true},{"t":"circle","p":[251,80,3],"c":"ax"},{"t":"circle","p":[349,80,3],"c":"ax"},{"t":"text","p":[300,140],"s":"σ from two aligned p orbitals","c":"muted","size":11},{"t":"poly","pts":[[494,58],[493.8,61.4],[493.3,64.8],[492.5,68],[491.3,70.9],[489.9,73.6],[488.2,75.8],[486.4,77.6],[484.3,78.9],[482.2,79.7],[480,80],[477.8,79.7],[475.7,78.9],[473.6,77.6],[471.8,75.8],[470.1,73.6],[468.7,70.9],[467.5,68],[466.7,64.8],[466.2,61.4],[466,58],[466.2,54.6],[466.7,51.2],[467.5,48],[468.7,45.1],[470.1,42.4],[471.8,40.2],[473.6,38.4],[475.7,37.1],[477.8,36.3],[480,36],[482.2,36.3],[484.3,37.1],[486.4,38.4],[488.2,40.2],[489.9,42.4],[491.3,45.1],[492.5,48],[493.3,51.2],[493.8,54.6],[494,58]],"c":"force2","w":1.8,"close":true},{"t":"poly","pts":[[494,102],[493.8,105.4],[493.3,108.8],[492.5,112],[491.3,114.9],[489.9,117.6],[488.2,119.8],[486.4,121.6],[484.3,122.9],[482.2,123.7],[480,124],[477.8,123.7],[475.7,122.9],[473.6,121.6],[471.8,119.8],[470.1,117.6],[468.7,114.9],[467.5,112],[466.7,108.8],[466.2,105.4],[466,102],[466.2,98.6],[466.7,95.2],[467.5,92],[468.7,89.1],[470.1,86.4],[471.8,84.2],[473.6,82.4],[475.7,81.1],[477.8,80.3],[480,80],[482.2,80.3],[484.3,81.1],[486.4,82.4],[488.2,84.2],[489.9,86.4],[491.3,89.1],[492.5,92],[493.3,95.2],[493.8,98.6],[494,102]],"c":"force","w":1.8,"close":true},{"t":"poly","pts":[[574,58],[573.8,61.4],[573.3,64.8],[572.5,68],[571.3,70.9],[569.9,73.6],[568.2,75.8],[566.4,77.6],[564.3,78.9],[562.2,79.7],[560,80],[557.8,79.7],[555.7,78.9],[553.6,77.6],[551.8,75.8],[550.1,73.6],[548.7,70.9],[547.5,68],[546.7,64.8],[546.2,61.4],[546,58],[546.2,54.6],[546.7,51.2],[547.5,48],[548.7,45.1],[550.1,42.4],[551.8,40.2],[553.6,38.4],[555.7,37.1],[557.8,36.3],[560,36],[562.2,36.3],[564.3,37.1],[566.4,38.4],[568.2,40.2],[569.9,42.4],[571.3,45.1],[572.5,48],[573.3,51.2],[573.8,54.6],[574,58]],"c":"force2","w":1.8,"close":true},{"t":"poly","pts":[[574,102],[573.8,105.4],[573.3,108.8],[572.5,112],[571.3,114.9],[569.9,117.6],[568.2,119.8],[566.4,121.6],[564.3,122.9],[562.2,123.7],[560,124],[557.8,123.7],[555.7,122.9],[553.6,121.6],[551.8,119.8],[550.1,117.6],[548.7,114.9],[547.5,112],[546.7,108.8],[546.2,105.4],[546,102],[546.2,98.6],[546.7,95.2],[547.5,92],[548.7,89.1],[550.1,86.4],[551.8,84.2],[553.6,82.4],[555.7,81.1],[557.8,80.3],[560,80],[562.2,80.3],[564.3,81.1],[566.4,82.4],[568.2,84.2],[569.9,86.4],[571.3,89.1],[572.5,92],[573.3,95.2],[573.8,98.6],[574,102]],"c":"force","w":1.8,"close":true},{"t":"circle","p":[480,80,3],"c":"ax"},{"t":"circle","p":[560,80,3],"c":"ax"},{"t":"poly","pts":[[480,36],[520,30],[560,36]],"c":"force2","w":1.2,"dash":true},{"t":"poly","pts":[[480,124],[520,130],[560,124]],"c":"force","w":1.2,"dash":true},{"t":"text","p":[520,140],"s":"π from two parallel p orbitals","c":"muted","size":11},{"t":"text","p":[320,172],"s":"the colours indicate the sign of the wave function","c":"muted","size":11}]}
---
Three ways in which atomic orbitals overlap. Two $s$ orbitals, or two $p$ orbitals pointing towards each other, form a $\sigma$ bond along the axis; two parallel $p$ orbitals form a $\pi$ bond, with the electron density above and below the axis.
:::

A single bond is always a $\sigma$ bond. In multiple bonds the first bond is $\sigma$, and the others are $\pi$: a double bond contains one $\sigma$ bond and one $\pi$, a triple bond one $\sigma$ and two $\pi$, perpendicular to each other. In the nitrogen molecule each atom has three $2p$ orbitals with one electron: those directed along the axis form the $\sigma$ bond, the two pairs of orbitals perpendicular to the axis form the two $\pi$ bonds.

Sideways overlap is less effective than head-on overlap, and a $\pi$ bond is usually weaker than the $\sigma$ bond between the same atoms. The $\pi$ bond has, however, an important structural consequence: to preserve the sideways overlap, the $p$ orbitals must remain parallel, and rotation around a double bond is blocked. To rotate the two halves of ethylene by ninety degrees the $\pi$ bond must be broken, at a cost of about $270\un{kJ/mol}$; at room temperature the rotation does not take place, and molecules that differ only in the arrangement of the groups around a double bond are different compounds, with different properties.

To explain through overlap the geometry of polyatomic molecules, for example the four equivalent bonds of methane, Pauling introduced in 1931 the idea of **hybrid orbitals**, combinations of the $s$ and $p$ orbitals of a single atom oriented in the directions of the bonds. Hybrid orbitals are described in the chapter [Molecular geometry and VSEPR](unit:chemistry-08).

::: quotidiano Seeing with a double bond
In the retina of the eye light is captured by a molecule, retinal, bound to a protein. Retinal contains a chain of carbon-carbon double bonds, and in the resting state one of them has its groups arranged so as to bend the chain. When it absorbs a photon of visible light, the molecule passes to an excited state in which the $\pi$ bond is weakened, and the chain rotates around the double bond and straightens in less than a thousandth of a billionth of a second. The change of shape modifies the protein and starts the nerve signal. Every image we see begins with the rotation around a bond that, in the dark, would remain blocked for extremely long times.
:::

## Molecular orbitals {#orbitali-molecolari}

Valence bond theory keeps Lewis’s idea of pairs localised between two atoms. An alternative description, developed in the same years by Friedrich Hund and Robert Mulliken, treats the molecule as a whole. The electrons occupy **molecular orbitals**, extended over all the nuclei, which are built by combining the atomic orbitals and are filled with the same rules as atomic orbitals: in order of increasing energy, with at most two electrons of opposite spin per orbital, and with parallel spins when several orbitals have the same energy.

Two $1s$ orbitals of two hydrogen atoms can be combined in two ways. On adding them, the waves reinforce each other in the region between the nuclei, and a **bonding orbital** $\sigma_{1s}$ is obtained, with a lower energy than the atomic orbitals. On subtracting them, the waves cancel out halfway, and an **antibonding orbital** $\sigma^*_{1s}$ is obtained, with a nodal plane between the nuclei and a higher energy. An electron in the bonding orbital holds the nuclei together, an electron in the antibonding orbital pushes them apart.

::: figura mo-h2
{"w":640,"h":260,"items":[{"t":"text","p":[80,30],"s":"H","c":"ax","size":14},{"t":"text","p":[320,30],"s":"H₂","c":"ax","size":14},{"t":"text","p":[560,30],"s":"H","c":"ax","size":14},{"t":"line","p":[50,150,110,150],"c":"ax","w":2.4},{"t":"line","p":[530,150,590,150],"c":"ax","w":2.4},{"t":"text","p":[80,172],"s":"1s","c":"muted","size":12},{"t":"text","p":[560,172],"s":"1s","c":"muted","size":12},{"t":"line","p":[290,200,350,200],"c":"force2","w":2.4},{"t":"text","p":[360,205],"s":"σ bonding","c":"force2","size":12,"a":"start"},{"t":"line","p":[290,105,350,105],"c":"force4","w":2.4},{"t":"text","p":[360,110],"s":"σ* antibonding","c":"force4","size":12,"a":"start"},{"t":"line","p":[110,150,290,200],"c":"muted","w":1,"dash":true},{"t":"line","p":[110,150,290,105],"c":"muted","w":1,"dash":true},{"t":"line","p":[530,150,350,200],"c":"muted","w":1,"dash":true},{"t":"line","p":[530,150,350,105],"c":"muted","w":1,"dash":true},{"t":"arrow","p":[80,162,80,138],"c":"force","w":1.8,"head":6},{"t":"arrow","p":[560,138,560,162],"c":"force2","w":1.8,"head":6},{"t":"arrow","p":[312,212,312,188],"c":"force","w":1.8,"head":6},{"t":"arrow","p":[328,188,328,212],"c":"force2","w":1.8,"head":6},{"t":"arrow","p":[30,230,30,50],"c":"muted","w":1.2,"head":7},{"t":"text","p":[36,56],"s":"E","c":"muted","size":12,"a":"start"},{"t":"text","p":[320,245],"s":"bond order = (2 − 0)/2 = 1","c":"ax","size":12}]}
---
Molecular orbital diagram of the hydrogen molecule. The two electrons occupy the bonding orbital $\sigma_{1s}$ with opposite spins; the antibonding orbital $\sigma^*_{1s}$ remains empty, and the bond order is one.
:::

The **bond order** is defined as

$$\text{bond order}=\tfrac12\left(n_\mathrm{l}-n_\mathrm{a}\right),$$

where $n_\mathrm{l}$ and $n_\mathrm{a}$ are the electrons in the bonding and antibonding orbitals. For the hydrogen molecule it is one, as in the Lewis structure. The theory, however, also predicts bonds of fractional order. The ion $\mathrm{H_2^+}$, with a single electron in the bonding orbital, has order $\tfrac12$: it exists, and its dissociation energy, $256\un{kJ/mol}$, is slightly more than half that of $\mathrm{H_2}$, with a longer bond, $106\un{pm}$. Two helium atoms, with four electrons, would fill both the bonding and the antibonding orbital, with order zero: the molecule $\mathrm{He_2}$ does not form under ordinary conditions, while the ion $\mathrm{He_2^+}$, with order $\tfrac12$, is bound by about $229\un{kJ/mol}$.

For the diatomic molecules of the second period the $2s$ and $2p$ orbitals are combined. The two $2s$ orbitals give $\sigma_{2s}$ and $\sigma^*_{2s}$; the two $2p$ orbitals directed along the axis give $\sigma_{2p}$ and $\sigma^*_{2p}$; the two pairs of perpendicular $2p$ orbitals give two bonding $\pi_{2p}$ orbitals and two antibonding $\pi^*_{2p}$, equal in energy two by two. For oxygen and fluorine the order of energy is $\sigma_{2s}<\sigma^*_{2s}<\sigma_{2p}<\pi_{2p}<\pi^*_{2p}<\sigma^*_{2p}$; for the molecules from lithium to nitrogen the $\sigma_{2p}$ orbital lies above the $\pi_{2p}$, through the effect of mixing with the $2s$ orbitals.

::: esempio Oxygen is magnetic
Distribute the twelve valence electrons of the $\mathrm{O_2}$ molecule among the molecular orbitals, calculate the bond order and count the unpaired electrons.

The electrons occupy, in order, $\sigma_{2s}$ with two, $\sigma^*_{2s}$ with two, $\sigma_{2p}$ with two, the two $\pi_{2p}$ with four. Two electrons remain for the two $\pi^*_{2p}$ orbitals, of equal energy: by Hund’s rule they occupy different orbitals with parallel spins. There are eight bonding electrons and four antibonding ones, and the bond order is $\tfrac12(8-4)=2$, in agreement with the double bond of the Lewis structure. The molecule, however, has two unpaired electrons, which the Lewis structure, with all its pairs complete, does not predict.
:::

A substance with unpaired electrons is **paramagnetic**: it is attracted by a magnet, because the magnetic moments of its electrons align with the field. Liquid oxygen, poured between the poles of a powerful magnet, remains suspended there; liquid nitrogen, with all its electrons paired, flows away. The paramagnetism of oxygen was one of the first successes of molecular orbital theory, and remains the simplest example of a property that Lewis structures cannot explain.

The theory also makes it possible to predict how the bond changes when electrons are added or removed. Removing an electron from oxygen takes it from an antibonding orbital: the ion $\mathrm{O_2^+}$ has order $2\tfrac12$ and a shorter bond, $112\un{pm}$ against $121$. Adding electrons fills the $\pi^*_{2p}$ orbitals: the superoxide ion $\mathrm{O_2^-}$ has order $1\tfrac12$, the peroxide ion $\mathrm{O_2^{2-}}$ order $1$, and their bonds are longer and longer.

::: storia Lewis, Langmuir and the word “covalent”
As early as 1902, in notes for his lectures at Harvard, Gilbert Lewis imagined an atom shaped like a cube, with the valence electrons at the vertices; two cubes that share an edge put a pair of electrons in common. He published the idea only in 1916, in the article “The Atom and the Molecule”. The American chemist Irving Langmuir took it up in 1919, applied it to hundreds of compounds and coined the term **covalence** for the number of pairs that an atom shares with its neighbours. Langmuir’s lectures made the theory so popular that for a few years it was called the Lewis–Langmuir theory, to some annoyance on Lewis’s part. A few years later quantum mechanics showed that the shared pair was far more than a graphic device, and Linus Pauling gathered the whole construction in the book *The Nature of the Chemical Bond*, of 1939.
:::

## Common mistakes {#errori}

::: errore Breaking a bond releases energy
Breaking a bond always requires energy; energy is released when a bond forms. A reaction is exothermic when the bonds formed are, taken together, stronger than those broken. A fuel does not contain energy in its bonds like a wound-up spring. It releases energy because the bonds of the products, carbon dioxide and water, are stronger than the bonds of the reactants.
:::

::: errore Resonance as oscillation
The nitrate ion does not pass from one Lewis structure to another. Resonance structures are partial descriptions of a single distribution of electrons, intermediate between all of them. The mule, a cross between a horse and a donkey, is at every moment a mule; no one would describe it as an animal that for half of the time is a horse and for the other half a donkey.
:::

::: errore A double bond is worth two single bonds
The energy of a double bond is greater than that of the corresponding single bond, but the ratio varies a great deal from pair to pair. For oxygen the double bond is worth more than three times the single; for carbon it is worth less than twice. The second bond is a $\pi$ bond, different from the first.
:::

::: errore The formal charge is the charge of the atom
The formal charge is a bookkeeping rule, based on the hypothesis that the bonding electrons are divided in half. The real distribution of charge depends on electronegativity. In the ammonium ion the positive formal charge is on the nitrogen, yet nitrogen, more electronegative than hydrogen, carries a negative partial charge, and the positive charge of the ion is distributed over the four hydrogens.
:::

::: errore Polar bonds, polar molecule
A molecule with polar bonds can be non-polar, if the dipoles of the bonds cancel out by symmetry. Carbon dioxide and carbon tetrachloride have polar bonds and zero dipole moment.
:::

## Summary {#sintesi}

::: sintesi What to take with you
- In a covalent bond two atoms share a pair of electrons with opposite spins; the energy of the molecule has its minimum at the bond length.
- The dissociation energy $D_0$ is smaller than the depth of the well $D_e$ because of the zero-point energy of the vibration, about $26\un{kJ/mol}$ for $\mathrm{H_2}$.
- Lewis structures represent bonding pairs and lone pairs; the formal charge helps to choose between several structures, resonance describes the molecules that no single structure represents.
- There are molecules with an odd number of electrons, with incomplete octets and with more than eight electrons around the central atom.
- As the bond order grows the length decreases and the energy increases.
- The difference in electronegativity makes bonds polar; from the dipole moment, $\mu=\delta e\,d$, the partial charges are derived.
- Bond enthalpies explain the energy of reactions: the energy released comes from the formation of bonds stronger than those broken.
- In valence bond theory bonds arise from the overlap of atomic orbitals; a multiple bond contains one $\sigma$ bond and one or two $\pi$ bonds.
- In molecular orbital theory the bond order is half the difference between bonding and antibonding electrons; the theory explains the paramagnetism of oxygen.
:::

## Glossary {#glossario}

- **Covalent bond**: bond formed by the sharing of one or more pairs of electrons between two atoms.
- **Bond length**: equilibrium distance between the nuclei of two bonded atoms.
- **Dissociation energy** ($D_0$): energy needed to separate one mole of diatomic molecules into atoms from their lowest level.
- **Zero-point energy**: vibrational energy that a molecule keeps even at absolute zero.
- **Lewis structure**: representation of a molecule with the bonding pairs as lines and the lone pairs as dots.
- **Lone pair**: pair of valence electrons that belongs to a single atom.
- **Bond order**: number of pairs shared between two atoms; in molecular orbital theory, half the difference between bonding and antibonding electrons.
- **Formal charge**: charge assigned to an atom by dividing the electrons of its bonds in half.
- **Resonance**: description of a molecule as an average of several Lewis structures that differ only in the position of the electrons.
- **Radical**: species with one or more unpaired electrons.
- **Polar covalent bond**: bond in which the pair of electrons is displaced towards the more electronegative atom.
- **Dipole moment** ($\mu$): product of charge and distance in a pair of opposite charges; it is measured in debyes.
- **Mean bond enthalpy**: average of the dissociation enthalpies of one type of bond in different molecules.
- **$\sigma$ bond**: bond with the electron density concentrated along the axis between the nuclei.
- **$\pi$ bond**: bond formed by the sideways overlap of $p$ orbitals, with the electron density above and below the axis.
- **Molecular orbital**: orbital extended over the whole molecule; it can be bonding or antibonding.
- **Paramagnetism**: attraction towards a magnetic field due to unpaired electrons.

## Exercises {#esercizi}

Useful data: $1\un{D}=3.33564\times10^{-30}\un{C\,m}$; $e=1.602\times10^{-19}\un{C}$; $N_A=6.022\times10^{23}\un{mol^{-1}}$; $h=6.626\times10^{-34}\un{J\,s}$; $c=2.998\times10^8\un{m/s}$; $\hbar=1.0546\times10^{-34}\un{J\,s}$; $1\un{u}=1.6605\times10^{-27}\un{kg}$. Pauling electronegativities: H $2.20$, C $2.55$, N $3.04$, O $3.44$, F $3.98$, Cl $3.16$, Br $2.96$, I $2.66$.

::: esercizio Counting pairs [base]
Write the Lewis structures of $\mathrm{H_2S}$, $\mathrm{PH_3}$, $\mathrm{SiH_4}$ and $\mathrm{HBr}$, and state for each how many bonding pairs and how many lone pairs the atom other than hydrogen has.
>>> soluzione
The sulfur of $\mathrm{H_2S}$, with six valence electrons, forms two bonds and has two lone pairs, like the oxygen of water. The phosphorus of $\mathrm{PH_3}$ forms three bonds and has one lone pair, like the nitrogen of ammonia. The silicon of $\mathrm{SiH_4}$ forms four bonds, without lone pairs. The bromine of $\mathrm{HBr}$ forms one bond and has three lone pairs.
:::

::: esercizio Multiple bonds [base]
Write the Lewis structures of $\mathrm{HCN}$, $\mathrm{C_2H_2}$ and $\mathrm{CS_2}$, after counting the valence electrons of each molecule.
>>> soluzione
$\mathrm{HCN}$ has $1+4+5=10$ electrons: $\mathrm{H{-}C{\equiv}N}$, with one lone pair on the nitrogen. $\mathrm{C_2H_2}$ has $2\times4+2=10$ electrons: $\mathrm{H{-}C{\equiv}C{-}H}$, without lone pairs. $\mathrm{CS_2}$ has $4+2\times6=16$ electrons, like carbon dioxide: $\mathrm{S{=}C{=}S}$, with two lone pairs on each sulfur.
:::

::: esercizio Three carbon-carbon bonds [base]
The lengths of the carbon-carbon bonds in ethane, ethylene and acetylene are, in no particular order, $120$, $134$ and $154\un{pm}$. Match each length to its molecule and order the three bonds by increasing energy.
>>> soluzione
Ethane has a single bond, $154\un{pm}$; ethylene a double, $134\un{pm}$; acetylene a triple, $120\un{pm}$. The energy grows with the bond order: single, double, triple.
:::

::: esercizio Polar or non-polar [base]
Order the bonds $\mathrm{H{-}H}$, $\mathrm{C{-}H}$, $\mathrm{H{-}Cl}$, $\mathrm{O{-}H}$ and $\mathrm{Cl{-}Cl}$ by increasing polarity, and state for each polar bond which atom carries the negative partial charge.
>>> soluzione
The differences in electronegativity are $0$ for $\mathrm{H{-}H}$ and $\mathrm{Cl{-}Cl}$, $0.35$ for $\mathrm{C{-}H}$, $0.96$ for $\mathrm{H{-}Cl}$ and $1.24$ for $\mathrm{O{-}H}$. The two bonds between equal atoms are non-polar; next come $\mathrm{C{-}H}$, weakly polar with the carbon negative, $\mathrm{H{-}Cl}$, with the chlorine negative, and $\mathrm{O{-}H}$, with the oxygen negative.
:::

::: esercizio Formal charges [base]
Calculate the formal charges of the atoms in the ammonium ion, $\mathrm{NH_4^+}$, and in carbon monoxide written as $\mathrm{C{\equiv}O}$, with one lone pair on each atom.
>>> soluzione
In the ammonium ion the nitrogen has eight shared electrons and no unshared ones: $5-0-4=+1$; each hydrogen has $1-0-1=0$. The sum is $+1$, the charge of the ion. In carbon monoxide the carbon has $4-2-3=-1$, the oxygen $6-2-3=+1$.
:::

::: esercizio The partial charge of hydrogen chloride [medio]
The dipole moment of $\mathrm{HCl}$ is $1.109\un{D}$ and the bond length $127.5\un{pm}$. Calculate the partial charge and compare it with that of $\mathrm{HF}$, $0.41$.
>>> soluzione
The dipole moment is $\mu\simeq3.70\times10^{-30}\un{C\,m}$; a whole electron at $127.5\un{pm}$ would give $e\,d\simeq2.04\times10^{-29}\un{C\,m}$. The ratio gives $\delta\simeq0.18$, less than half that of $\mathrm{HF}$, in agreement with the smaller difference in electronegativity.
:::

::: esercizio The carbonate ion [medio]
Write the Lewis structures of the carbonate ion, $\mathrm{CO_3^{2-}}$, calculate the formal charges and the order of each carbon-oxygen bond in the resonance hybrid.
>>> soluzione
The valence electrons are $4+3\times6+2=24$. The carbon reaches the octet with one double bond and two single ones, and the position of the double can fall on any of the three oxygens: three equivalent structures. In each of them the oxygen with the double bond has formal charge $0$, the other two $-1$, the carbon $0$, for a total of $-2$. In the hybrid four bonding pairs are divided over three bonds, and each bond has order $1\tfrac13$.
:::

::: esercizio Hydrogen and bromine [medio]
With the bond enthalpies $D(\mathrm{H{-}H})=436.0$, $D(\mathrm{Br{-}Br})=192.9$ and $D(\mathrm{H{-}Br})=366.3\un{kJ/mol}$, calculate the enthalpy of the reaction $\mathrm{H_2(g)}+\mathrm{Br_2(g)}\to2\,\mathrm{HBr(g)}$ and compare it with that between hydrogen and chlorine, $-184.6\un{kJ}$.
>>> soluzione
The bonds broken amount to $628.9\un{kJ}$ in all, the bonds formed to $732.6\un{kJ}$, and therefore $\Delta_\mathrm{r}H=-103.7\un{kJ}$. The reaction with bromine releases about half the energy of the one with chlorine, because the two $\mathrm{H{-}Br}$ bonds formed are worth $131\un{kJ}$ less in all than the two $\mathrm{H{-}Cl}$ bonds, while the $\mathrm{Br{-}Br}$ bond costs only $51\un{kJ}$ less than $\mathrm{Cl{-}Cl}$.
:::

::: esercizio The peroxide bond [medio]
Estimate the enthalpy of the $\mathrm{O{-}O}$ bond in hydrogen peroxide, $\mathrm{H{-}O{-}O{-}H}$, with $\Delta_\mathrm{f}H^\circ(\mathrm{H_2O_2,g})=-136.3\un{kJ/mol}$, $\Delta_\mathrm{f}H^\circ(\mathrm{H,g})=218.0\un{kJ/mol}$, $\Delta_\mathrm{f}H^\circ(\mathrm{O,g})=249.2\un{kJ/mol}$ and a mean enthalpy of the $\mathrm{O{-}H}$ bond of $463.5\un{kJ/mol}$. Compare it with that of the double bond of $\mathrm{O_2}$, $498.4\un{kJ/mol}$.
>>> soluzione
Complete atomisation requires $1070.7\un{kJ/mol}$, the sum of $2\times218.0$, $2\times249.2$ and $136.3$. Taking away two $\mathrm{O{-}H}$ bonds, $927.0\un{kJ/mol}$, leaves $D(\mathrm{O{-}O})\simeq143.7\un{kJ/mol}$. The double bond is worth about $3.5$ times the single: in the single bond the lone pairs of the two oxygens, close together, repel each other.
:::

::: esercizio The zero-point energy [medio]
For the hydrogen molecule $D_e=458.1\un{kJ/mol}$ and $D_0=432.1\un{kJ/mol}$. Calculate the zero-point energy per molecule, in electronvolts, and compare it with the thermal energy $RT$ at $25\,^\circ\mathrm{C}$.
>>> soluzione
The zero-point energy is $26.0\un{kJ/mol}$, and dividing by $N_A$ and by $1.602\times10^{-19}\un{J/eV}$ we obtain about $0.27\un{eV}$ per molecule. $RT$ is $2.48\un{kJ/mol}$, about a tenth: at room temperature almost all hydrogen molecules remain in the lowest vibrational level.
:::

::: esercizio Hydrogen and deuterium [avanzato]
The elastic constant of the bond in the hydrogen molecule is $k=575\un{N/m}$. Calculate the harmonic zero-point energy, $\tfrac12\hbar\sqrt{k/m_\mathrm{r}}$, for $\mathrm{H_2}$, with $m_\mathrm{r}=0.5039\un{u}$, and for $\mathrm{D_2}$, with $m_\mathrm{r}=1.0071\un{u}$. Knowing that the depth of the well is the same for the two molecules, $D_e=458.1\un{kJ/mol}$, estimate $D_0$ for deuterium and compare it with the measured value, $439.6\un{kJ/mol}$.
>>> soluzione
For $\mathrm{H_2}$, $m_\mathrm{r}=8.368\times10^{-28}\un{kg}$, $\omega=\sqrt{k/m_\mathrm{r}}\simeq8.29\times10^{14}\un{rad/s}$, and $\tfrac12\hbar\omega\simeq4.37\times10^{-20}\un{J}$, that is, $26.3\un{kJ/mol}$. For $\mathrm{D_2}$ the reduced mass is about double and the zero-point energy smaller by $\sqrt2$: $18.6\un{kJ/mol}$. The estimate $D_0\simeq458.1-18.6=439.5\un{kJ/mol}$ coincides with the measurement to within $0.1\un{kJ/mol}$.
:::

::: esercizio Fractional bond orders [avanzato]
With the diagram of the molecular orbitals formed by two $1s$ orbitals, calculate the bond order of $\mathrm{H_2^+}$, $\mathrm{H_2}$, $\mathrm{H_2^-}$, $\mathrm{He_2^+}$ and $\mathrm{He_2}$. Which species should exist?
>>> soluzione
The electrons are one, two, three, three and four. The bond orders are $\tfrac12$, $1$, $\tfrac12(2-1)=\tfrac12$, $\tfrac12$ and $0$. All the species with a positive order are bound: $\mathrm{H_2^+}$ and $\mathrm{He_2^+}$ are known and have been studied spectroscopically, with dissociation energies of about $256$ and $229\un{kJ/mol}$. $\mathrm{He_2}$, with order zero, does not form a chemical bond.
:::

::: esercizio The oxygen family [avanzato]
Calculate the bond order and the number of unpaired electrons of $\mathrm{O_2^+}$, $\mathrm{O_2}$, $\mathrm{O_2^-}$ and $\mathrm{O_2^{2-}}$. Match the four species to the bond lengths, in no particular order, $121$, $149$, $112$ and about $133\un{pm}$. Which species are paramagnetic?
>>> soluzione
The electrons in the $\pi^*_{2p}$ orbitals are one, two, three and four; the bond orders are $2\tfrac12$, $2$, $1\tfrac12$ and $1$, and the lengths grow in the same direction: $112$, $121$, about $133$ and $149\un{pm}$. The unpaired electrons are one, two, one and zero: all are paramagnetic except the peroxide ion.
:::

::: esercizio One photon to break hydrogen [avanzato]
The dissociation energy of the hydrogen molecule is $D_0=4.478\un{eV}$. Calculate the wavelength of a photon that carries exactly this energy. Hydrogen molecules dissociate by direct absorption of light only at much shorter wavelengths; propose an explanation.
>>> soluzione
The energy is $E=7.175\times10^{-19}\un{J}$, and $\lambda=hc/E\simeq2.769\times10^{-7}\un{m}$, that is, $276.9\un{nm}$, in the ultraviolet. A photon cannot simply move the nuclei apart. It must take the molecule to an excited electronic state, and the first excited state that can be reached by absorption lies more than $10\un{eV}$ above the ground state. This is why hydrogen is transparent to visible light and to the near ultraviolet.
:::

::: esercizio The series of the hydrogen halides [avanzato]
With the data in the table, calculate the partial charge of each molecule and the difference in electronegativity of the two atoms. What do we observe?

| molecule | $\mu$ (D) | $d$ (pm) | $D$ (kJ/mol) |
|---|---|---|---|
| $\mathrm{HF}$ | $1.826$ | $91.7$ | $568$ |
| $\mathrm{HBr}$ | $0.827$ | $141.4$ | $366$ |
| $\mathrm{HI}$ | $0.448$ | $160.9$ | $298$ |
>>> soluzione
With $\delta=\mu/(e\,d)$ we obtain $0.41$, $0.12$ and $0.06$; the differences in electronegativity are $1.78$, $0.76$ and $0.46$. The partial charge grows with the difference in electronegativity, more rapidly than in proportion. The bond energy grows in the same direction: from iodine to fluorine the bond becomes shorter, more polar and almost doubles its energy.
:::

## Sources {#fonti}

The text, figures, examples and exercises of this chapter are original. For the choice and order of the topics the main reference is the textbook by R. H. Petrucci, F. G. Herring, J. D. Madura and C. Bissonnette, *General Chemistry: Principles and Modern Applications*, 11th edition, Pearson Canada, Toronto, 2017, sections 10-2–10-6, 10-8, 10-9, 11-2 and 11-5. The numerical data come from the following sources.

1. Constants of diatomic molecules ($r_e$, $D_0$, $D_e$, vibration frequencies) for $\mathrm{H_2}$, $\mathrm{D_2}$, $\mathrm{N_2}$, $\mathrm{O_2}$, $\mathrm{O_2^+}$, $\mathrm{F_2}$ and the hydrogen halides: K. P. Huber and G. Herzberg, *Constants of Diatomic Molecules*, Van Nostrand Reinhold, 1979, in the version of the NIST Chemistry WebBook. $\mathrm{H_2^+}$ and $\mathrm{He_2^+}$: recent spectroscopic measurements, including Phys. Rev. A 112 (2025) 022815 for $\mathrm{He_2^+}$.
2. Standard enthalpies of formation of gaseous atoms and molecules: table D.2 in the appendix of the same textbook; chloromethane from the NIST Chemistry WebBook. Dissociation enthalpies of specific bonds from the collections of Y.-R. Luo, *Comprehensive Handbook of Chemical Bond Energies*, CRC Press, 2007.
3. Dipole moments: tables of the CRC Handbook of Chemistry and Physics. Electronegativity: Pauling scale in the revision of A. L. Allred (1961). Lengths of the carbon-carbon bonds and of benzene from structural determinations in the gas phase.
4. Fundamental constants: CODATA 2022.
5. For the history: G. N. Lewis, J. Am. Chem. Soc. 38 (1916) 762; I. Langmuir, J. Am. Chem. Soc. 41 (1919) 868; W. Heitler and F. London, Z. Phys. 44 (1927) 455; P. M. Morse, Phys. Rev. 34 (1929) 57; L. Pauling, J. Am. Chem. Soc. 53 (1931) 1367 and *The Nature of the Chemical Bond*, Cornell University Press, 1939; F. Hund and R. S. Mulliken for molecular orbitals (1927–1932).

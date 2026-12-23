---
id: m03
titolo: Muons under seven atmospheres
sottotitolo: Research chapter at the outpost where a detector counts the muons of cosmic rays under air eight times heavier than the Earth’s, to calculate how long they must live and how much energy they must have to reach the ground, and to discover that the muon and whoever counts it tell the same story in two ways, with time that dilates or with air that shortens
tipo: capitolo
livello: approfondisci
minuti: 55
luogo: sito:avamposto
concetti: time dilation; length contraction; relativistic momentum and energy
fonti: Book of the galaxy, chapter “Special relativity”, paragraphs “Before you start”, “Time dilation”, “Length contraction” and “Momentum and energy”
c-col: pPa/g
c-colg: pPa/g/10
c-rat: pPa/g/10/1030
c-mwe: pPa/g/1000
c-eloss: 2*pPa/g/10/1000
---
## The Vapa counter {#contatore}

The Vapa outpost is an inhabited module on a hill north of {{colonia}}, above the forest line, where the storm winds sweep away the leaves and the pollen that elsewhere cover everything. Ofelia Sperandio has installed a muon detector there: two sheets of scintillating plastic, half a metre on a side and placed one above the other ten centimetres apart, which give off a flash of light when a charged particle crosses them. A circuit records an event only when the two sheets light up together, within a few billionths of a second: in this way it counts the particles that arrive from above and discards random flashes.

On Earth, at sea level, a horizontal detector counts about one muon per square centimetre per minute. The Vapa counter counts some twenty times fewer. Ofelia has also tilted the sheets, to count the muons that arrive slantwise. A muon coming down at an angle $\theta$ to the vertical crosses a layer of air longer by a factor $1/\cos\theta$, and on Earth the flux decreases roughly as $\cos^2\theta$. On the planet, with so much more air to cross, slanting muons are rarer still: at 60 degrees from the vertical the counter stays silent for long minutes. Ivano Calamai, who followed Velio Gherardini’s lesson on the muons of Mount Washington, has asked Ofelia to explain why.

## How much the air weighs {#colonna}

Ofelia starts from the pressure. The pressure at the ground is the weight of the column of air that stands above every square metre. Dividing the pressure by the gravity gives the mass of that column: on the planet it is about {{col|0}} kilograms per square metre, that is {{colg|0}} grams per square centimetre. On Earth the same column weighs about 1030 grams per square centimetre. A particle that comes down from above, here, crosses {{rat|1}} times more matter: as if on Earth it had to pass, in place of the air, under {{mwe|0}} metres of water.

This mass matters for two reasons. The first is that primary cosmic rays, mostly protons, hit the nuclei of the air after crossing about a hundred grams per square centimetre of it, and there the particles are born that later decay into muons. On Earth this happens at an altitude of some fifteen kilometres. On the planet the air is denser and its density falls more slowly with altitude, and the measurements made with the sounding balloons of the Rais station indicate that the first hundred grams per square centimetre are met at about 40 kilometres. The muons are therefore born much higher up. The second reason is that every muon, as it crosses the air, loses energy by ionising the molecules it meets.

Ofelia reminds Ivano that the first experimental proof of time dilation with muons came before that of Frisch and Smith. In 1940 Bruno Rossi and David Hall measured how many muons survived in coming down from Echo Lake, at 3240 metres, to Denver, at 1616 metres, in Colorado, and found that the faster muons decayed more slowly, as relativity predicts. In those days muons were called mesotrons, and their mean life was still being measured.

## How long a muon has to live {#vita}

A muon at rest lives on average 2.2 microseconds. Even travelling at almost the speed of light, to come down 40 kilometres it takes about 133 microseconds, measured from the ground: sixty mean lives. Without relativity, the fraction of muons surviving the journey would be $e^{-60}$, a number with twenty-six zeros after the decimal point.

With time dilation, the mean life measured from the ground becomes $\gamma\times2.2$ microseconds, and the average distance the muon travels before decaying becomes $\gamma c\tau$, about $\gamma\times660$ metres. A muon with $\gamma=60$ travels on average about 40 kilometres, and a little over a third of them reach the ground; one with $\gamma=200$ travels on average 130 kilometres, and three out of four arrive. On Earth, with 15 kilometres to cover, a Lorentz factor of a few tens is enough; here larger ones are needed.

## The energy required {#energia}

Ofelia then turns to energy. According to relativity, a particle of mass $m$ with Lorentz factor $\gamma$ has total energy and momentum

$$E=\gamma mc^2,\qquad p=\gamma mv,$$

linked by the relation $E^2=(pc)^2+(mc^2)^2$. The rest energy of the muon, $mc^2$, is about 106 million electronvolts. A muon with $\gamma=60$ therefore has an energy of about 6.3 billion electronvolts, and one with $\gamma=200$ of about 21. Close to the speed of light $E\approx pc$, and Ofelia uses either quantity without distinction.

A charged particle crossing matter loses energy by ionising it, about 2 million electronvolts for every gram per square centimetre crossed, in the case of fast muons. On Earth a muon that comes down vertically thus loses about 2 billion electronvolts; on the planet about {{eloss|0}} billion. A muon born with 6 billion electronvolts reaches the ground on Earth with 4, and in fact the average energy of muons at sea level is about 4 billion electronvolts; here it would stop partway down. As it slows, moreover, its $\gamma$ falls and its life shortens, and the muon decays before stopping. Only muons born with more than some twenty billion electronvolts reach the ground of the planet, and they are a small part of those produced. This is why the Vapa counter counts so few.

## From the muon’s point of view {#contrazione}

Ivano asks how the muon sees things. In its own frame of reference it is at rest and lives its 2.2 microseconds; it is the atmosphere that rushes to meet it at almost the speed of light. To reach the ground in so little time, the layer of air it has to cross must be thinner. This is **length contraction**: an object of length $L_0$ in the frame in which it is at rest, its **proper length**, has, when measured by someone who sees it move along its length, the length

$$L=\frac{L_0}{\gamma}.$$

For a muon with $\gamma=200$, the 40 kilometres of air become 200 metres, which it crosses in two thirds of a microsecond, less than a mean life. The dimensions perpendicular to the motion stay the same, and the grains of pollen the muon meets appear squashed to it only in the direction of its flight.

The two descriptions are equivalent. For someone on the ground the muon lives longer and the road is long; for the muon its life is the usual one and the road is short. The number of muons that reach the ground, which is a fact and can be counted, is the same in both. Ofelia points out to Ivano that the energy lost in the air is also the same in the two accounts: for someone on the ground the muon crosses a great deal of thin air, for the muon it crosses a little compressed air, and the mass of air met, which is what counts for ionisation, is equal.

::: figura libro-muoni
{"w":760,"h":285,"items":[{"t":"axes","o":[90,250],"x":[660,"distance covered, km"],"y":[225,"surviving fraction"],"sx":40,"sy":200,"xt":[[0,"0"],[5,"5"],[10,"10"]],"yt":[[0,"0"],[0.5,"0.5"],[1,"1"]]},{"t":"plot","o":[90,250],"sx":40,"sy":200,"pts":[[0,1],[0.1,0.8584816],[0.2,0.7369907],[0.3,0.6326929],[0.4,0.5431552],[0.5,0.4662888],[0.6,0.4003003],[0.7,0.3436505],[0.8,0.2950176],[0.9,0.2532672],[1,0.2174252],[1.1,0.1866556],[1.2,0.1602404],[1.3,0.1375634],[1.4,0.1180956],[1.5,0.1013829],[1.6,0.0870354],[1.7,0.0747183],[1.8,0.0641443],[1.9,0.0550667],[2,0.0472737],[2.1,0.0405836],[2.2,0.0348403],[2.3,0.0299098],[2.4,0.025677],[2.5,0.0220432],[2.6,0.0189237],[2.7,0.0162456],[2.8,0.0139466],[2.9,0.0119729],[3,0.0102785],[3.1,0.0088239],[3.2,0.0075752],[3.3,0.0065031],[3.4,0.0055828],[3.5,0.0047927],[3.6,0.0041145],[3.7,0.0035322],[3.8,0.0030323],[3.9,0.0026032],[4,0.0022348],[4.1,0.0019185],[4.2,0.001647],[4.3,0.0014139],[4.4,0.0012138],[4.5,0.0010421],[4.6,0.0008946],[4.7,0.000768],[4.8,0.0006593],[4.9,0.000566],[5,0.0004859],[5.1,0.0004171],[5.2,0.0003581],[5.3,0.0003074],[5.4,0.0002639],[5.5,0.0002266],[5.6,0.0001945],[5.7,0.000167],[5.8,0.0001433],[5.9,0.0001231],[6,0.0001056],[6.1,0.0000907],[6.2,0.0000779],[6.3,0.0000668],[6.4,0.0000574],[6.5,0.0000493],[6.6,0.0000423],[6.7,0.0000363],[6.8,0.0000312],[6.9,0.0000268],[7,0.000023],[7.1,0.0000197],[7.2,0.0000169],[7.3,0.0000145],[7.4,0.0000125],[7.5,0.0000107],[7.6,0.0000092],[7.7,0.0000079],[7.8,0.0000068],[7.9,0.0000058],[8,0.000005],[8.1,0.0000043],[8.2,0.0000037],[8.3,0.0000032],[8.4,0.0000027],[8.5,0.0000023],[8.6,0.000002],[8.7,0.0000017],[8.8,0.0000015],[8.9,0.0000013],[9,0.0000011],[9.1,9e-7],[9.2,8e-7],[9.3,7e-7],[9.4,6e-7],[9.5,5e-7],[9.6,4e-7],[9.7,4e-7],[9.8,3e-7],[9.9,3e-7],[10,2e-7],[10.1,2e-7],[10.2,2e-7],[10.3,1e-7],[10.4,1e-7],[10.5,1e-7],[10.6,1e-7],[10.7,1e-7],[10.8,1e-7],[10.9,1e-7],[11,1e-7],[11.1,0],[11.2,0],[11.3,0],[11.4,0],[11.5,0],[11.6,0],[11.7,0],[11.8,0],[11.9,0],[12,0],[12.1,0],[12.2,0],[12.3,0],[12.4,0],[12.5,0],[12.6,0],[12.7,0],[12.8,0],[12.9,0],[13,0],[13.1,0],[13.2,0],[13.3,0],[13.4,0],[13.5,0],[13.6,0],[13.7,0],[13.8,0],[13.9,0],[14,0],[14.1,0],[14.2,0],[14.3,0],[14.4,0],[14.5,0],[14.6,0],[14.7,0],[14.8,0],[14.9,0],[15,0]],"c":"force4","w":2.4},{"t":"plot","o":[90,250],"sx":40,"sy":200,"pts":[[0,1],[0.1,0.9848756],[0.2,0.96998],[0.3,0.9553096],[0.4,0.9408612],[0.5,0.9266312],[0.6,0.9126165],[0.7,0.8988138],[0.8,0.8852198],[0.9,0.8718314],[1,0.8586455],[1.1,0.845659],[1.2,0.8328689],[1.3,0.8202723],[1.4,0.8078662],[1.5,0.7956477],[1.6,0.783614],[1.7,0.7717624],[1.8,0.7600899],[1.9,0.7485941],[2,0.737272],[2.1,0.7261213],[2.2,0.7151391],[2.3,0.7043231],[2.4,0.6936706],[2.5,0.6831793],[2.6,0.6728466],[2.7,0.6626703],[2.8,0.6526478],[2.9,0.6427769],[3,0.6330553],[3.1,0.6234807],[3.2,0.614051],[3.3,0.6047638],[3.4,0.5956171],[3.5,0.5866088],[3.6,0.5777367],[3.7,0.5689988],[3.8,0.5603931],[3.9,0.5519175],[4,0.5435701],[4.1,0.5353489],[4.2,0.5272521],[4.3,0.5192777],[4.4,0.511424],[4.5,0.503689],[4.6,0.496071],[4.7,0.4885682],[4.8,0.481179],[4.9,0.4739014],[5,0.466734],[5.1,0.4596749],[5.2,0.4527226],[5.3,0.4458755],[5.4,0.4391319],[5.5,0.4324903],[5.6,0.4259491],[5.7,0.4195069],[5.8,0.4131621],[5.9,0.4069133],[6,0.400759],[6.1,0.3946978],[6.2,0.3887282],[6.3,0.3828489],[6.4,0.3770586],[6.5,0.3713558],[6.6,0.3657393],[6.7,0.3602077],[6.8,0.3547598],[6.9,0.3493943],[7,0.3441099],[7.1,0.3389054],[7.2,0.3337797],[7.3,0.3287315],[7.4,0.3237596],[7.5,0.318863],[7.6,0.3140404],[7.7,0.3092907],[7.8,0.3046129],[7.9,0.3000058],[8,0.2954684],[8.1,0.2909996],[8.2,0.2865984],[8.3,0.2822638],[8.4,0.2779947],[8.5,0.2737903],[8.6,0.2696493],[8.7,0.2655711],[8.8,0.2615545],[8.9,0.2575986],[9,0.2537026],[9.1,0.2498655],[9.2,0.2460864],[9.3,0.2423645],[9.4,0.2386989],[9.5,0.2350888],[9.6,0.2315332],[9.7,0.2280314],[9.8,0.2245826],[9.9,0.2211859],[10,0.2178406],[10.1,0.2145459],[10.2,0.211301],[10.3,0.2081052],[10.4,0.2049578],[10.5,0.2018579],[10.6,0.1988049],[10.7,0.1957981],[10.8,0.1928368],[10.9,0.1899203],[11,0.1870478],[11.1,0.1842189],[11.2,0.1814327],[11.3,0.1786886],[11.4,0.175986],[11.5,0.1733244],[11.6,0.1707029],[11.7,0.1681212],[11.8,0.1655784],[11.9,0.1630742],[12,0.1606078],[12.1,0.1581787],[12.2,0.1557863],[12.3,0.1534302],[12.4,0.1511096],[12.5,0.1488242],[12.6,0.1465733],[12.7,0.1443565],[12.8,0.1421732],[12.9,0.1400229],[13,0.1379051],[13.1,0.1358194],[13.2,0.1337652],[13.3,0.1317421],[13.4,0.1297496],[13.5,0.1277872],[13.6,0.1258545],[13.7,0.123951],[13.8,0.1220764],[13.9,0.12023],[14,0.1184116],[14.1,0.1166207],[14.2,0.1148569],[14.3,0.1131198],[14.4,0.1114089],[14.5,0.1097239],[14.6,0.1080644],[14.7,0.10643],[14.8,0.1048203],[14.9,0.103235],[15,0.1016736]],"c":"force2","w":2.4},{"t":"text","p":[130,190],"s":"without dilation","c":"force4","size":10,"a":"start"},{"t":"text","p":[414,180.9],"s":"with γ ≈ 10","c":"force2","size":10,"a":"start"},{"t":"circle","p":[690,229.7,5],"c":"accent"},{"t":"text","p":[684,219.7],"s":"about 10 %","c":"accent","size":10,"a":"end"}]}
---
Fraction of surviving muons as a function of the distance covered in the atmosphere, for muons at $0.995\,c$ with a proper mean lifetime of $2.2$ μs. Without time dilation the fraction collapses after a few hundred metres; with dilation, $\gamma\approx10$, about one muon in ten survives $15$ km of atmosphere.
:::

## A detector beneath the forest {#foresta}

The Vapa counter also has a practical use. Since the muons that reach the ground are few and energetic, Ofelia can count how many cross a hill from above, by placing the detector in a tunnel of the Cato mine, and compare them with those that arrive in the open: the difference tells how much rock there is overhead, and makes it possible to look for cavities without digging. On Earth the same method, muon radiography, has made it possible to explore the interior of volcanoes and pyramids. In the 1960s Luis Alvarez and his colleagues placed muon detectors in a chamber at the base of the pyramid of Khafre, at Giza, and showed that above them the pyramid was solid, without the hidden rooms that some had supposed. In 2017 the ScanPyramids project announced, with the same principle and more modern detectors, a large unknown void above the Grand Gallery of the pyramid of Khufu. On the planet the muons are rarer but more penetrating, and the measurements call for more patience.

## Summary {#riassunto}

The air of the planet weighs about {{colg|0}} grams per square centimetre, {{rat|1}} times that of the Earth. The muons are born at an altitude of about 40 kilometres and, to reach the ground, have to live for tens of mean lives: they succeed only thanks to time dilation, with Lorentz factors in the hundreds. They also lose about 2 million electronvolts per gram per square centimetre, in all about {{eloss|0}} billion electronvolts, and only those born with more than some twenty billion reach the ground: this is why the flux is some twenty times lower than on Earth. In the muon’s frame, the same story is told with length contraction, $L=L_0/\gamma$. Relativistic energy and momentum are $\gamma mc^2$ and $\gamma mv$.

## Check questions {#controllo}

::: esercizio The column of air [base]
With a pressure at the ground of {{pPa|0}} Pa and a gravity of {{g|2}} m/s², what mass of air stands above every square metre?
>>> soluzione
$m=p/g\approx{{col|0}}$ kg, that is {{colg|0}} g per square centimetre.
:::

::: esercizio The muon with gamma sixty [medio]
A muon has $\gamma=60$. What is its energy, if $mc^2=106$ MeV? What distance does it travel on average before decaying, with a proper life of 2.2 μs?
>>> soluzione
$E=60\times106\approx6.4$ GeV; the average distance is $\gamma c\tau\approx60\times3.0\times10^8\times2.2\times10^{-6}\approx40$ km.
:::

::: esercizio The shortened air [avanzato]
For a muon with $\gamma=200$, how thick is the 40 km layer of air? In how much time, in the muon’s frame, does it cross it? What fraction of the muons with this $\gamma$ survives?
>>> soluzione
$L=40/200=0.20$ km, crossed in $200/(3.0\times10^8)\approx0.67$ μs. The surviving fraction is $e^{-0.67/2.2}\approx0.74$.
:::

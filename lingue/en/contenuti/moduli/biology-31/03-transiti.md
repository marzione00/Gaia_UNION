---
id: m03
titolo: Transits
sottotitolo: Depth, duration, probability and false positives
tipo: capitolo
livello: approfondisci
minuti: 70
luogo: base
concetti: transit; transit depth; transit duration; transit probability; light curve; limb darkening; false positive; statistical vetting
fonti: notebook of the observatory of {{colonia}}, module of the transits; Book of the galaxy, chapter “Discovering exoplanets”, section Transits
c-albp: 100*albedo
---

The second instrumental base houses the photometers of the programme, and the session on the transits is held there.

## The three quantities {#grandezze}

| Quantity | Relation | What it supplies |
|---|---|---|
| depth | $\delta=(R_p/R_s)^2$ | the ratio between the radii |
| duration of a central transit | $T\approx\dfrac{P}{\pi}\dfrac{R_s}{a}$ | a constraint on the density of the star |
| probability of alignment | about $R_s/a$ | how many stars to observe |

The three rows all depend on the ratio between the radius of the star and a length, and this is the reason why the small stars favour the method.

| System | Depth | Duration | Probability |
|---|---|---|---|
| Earth in front of the Sun | 84 parts per million | about thirteen hours | 0.47 per cent |
| Jupiter in front of the Sun | about one per cent | about thirty hours | 0.09 per cent |
| {{pianeta}} in front of {{stella}} | 2,641 parts per million | 54 minutes | 4.47 per cent |

The last row exceeds the first by thirty-one times on the depth and by nine and a half times on the probability, and the module on the estimate carries out the calculations.

The comparison explains a strategic choice of the recent missions. Seeking an Earth around a star like the Sun requires a photometric precision of some tens of parts per million, maintained for years, and the verification of one transit a year; seeking a similar planet around a red dwarf requires a precision a hundred times lower and supplies tens of transits in a few months. The price concerns the environment of the planet, because the habitable zones of the red dwarfs are narrow and close to the star, with the consequences that the volume discusses elsewhere.

::: figura libro-profondita
{"w":760,"h":290,"items":[{"t":"axes","o":[80,250],"x":[640,"Rₚ, Earth radii"],"y":[230,"depth, ppm"],"sx":30,"sy":45,"xt":[[0,"0"],[3,"3"],[6,"6"],[9,"9"],[12,"12"],[15,"15"]],"yt":[[0,"10¹"],[1,"10²"],[2,"10³"],[3,"10⁴"],[4,"10⁵"]]},{"t":"plot","o":[80,250],"sx":30,"sy":45,"pts":[[0.5,0.3215112],[0.6,0.4798737],[0.7,0.6137673],[0.8,0.7297512],[0.9,0.8320562],[1,0.9235712],[1.1,1.0063566],[1.2,1.0819337],[1.3,1.1514579],[1.4,1.2158273],[1.5,1.2757537],[1.6,1.3318112],[1.7,1.384469],[1.8,1.4341162],[1.9,1.4810784],[2,1.5256312],[2.1,1.5680098],[2.2,1.6084166],[2.3,1.6470269],[2.4,1.6839937],[2.5,1.7194512],[2.6,1.7535179],[2.7,1.7862987],[2.8,1.8178873],[2.9,1.8483672],[3,1.8778137],[3.1,1.9062946],[3.2,1.9338712],[3.3,1.9605991],[3.4,1.986529],[3.5,2.0117073],[3.6,2.0361762],[3.7,2.0599747],[3.8,2.0831384],[3.9,2.1057004],[4,2.1276912],[4.1,2.1491389],[4.2,2.1700698],[4.3,2.1905081],[4.4,2.2104766],[4.5,2.2299962],[4.6,2.2490869],[4.7,2.2677669],[4.8,2.2860537],[4.9,2.3039634],[5,2.3215112],[5.1,2.3387116],[5.2,2.3555779],[5.3,2.3721229],[5.4,2.3883587],[5.5,2.4042966],[5.6,2.4199473],[5.7,2.4353209],[5.8,2.4504272],[5.9,2.4652752],[6,2.4798737],[6.1,2.4942309],[6.2,2.5083546],[6.3,2.5222523],[6.4,2.5359312],[6.5,2.5493979],[6.6,2.5626591],[6.7,2.5757208],[6.8,2.588589],[6.9,2.6012694],[7,2.6137673],[7.1,2.6260879],[7.2,2.6382362],[7.3,2.6502169],[7.4,2.6620346],[7.5,2.6736937],[7.6,2.6851984],[7.7,2.6965527],[7.8,2.7077604],[7.9,2.7188254],[8,2.7297512],[8.1,2.7405412],[8.2,2.7511989],[8.3,2.7617274],[8.4,2.7721298],[8.5,2.7824091],[8.6,2.7925681],[8.7,2.8026097],[8.8,2.8125365],[8.9,2.8223512],[9,2.8320562],[9.1,2.841654],[9.2,2.8511469],[9.3,2.8605371],[9.4,2.8698269],[9.5,2.8790184],[9.6,2.8881137],[9.7,2.8971147],[9.8,2.9060234],[9.9,2.9148416],[10,2.9235712],[10.1,2.932214],[10.2,2.9407715],[10.3,2.9492457],[10.4,2.9576379],[10.5,2.9659498],[10.6,2.9741829],[10.7,2.9823388],[10.8,2.9904187],[10.9,2.9984242],[11,3.0063566],[11.1,3.0142172],[11.2,3.0220072],[11.3,3.0297281],[11.4,3.0373809],[11.5,3.0449669],[11.6,3.0524872],[11.7,3.0599429],[11.8,3.0673352],[11.9,3.0746651],[12,3.0819337],[12.1,3.0891419],[12.2,3.0962909],[12.3,3.1033814],[12.4,3.1104146],[12.5,3.1173912],[12.6,3.1243123],[12.7,3.1311786],[12.8,3.1379911],[12.9,3.1447506],[13,3.1514579],[13.1,3.1581138],[13.2,3.1647191],[13.3,3.1712745],[13.4,3.1777808],[13.5,3.1842387],[13.6,3.190649],[13.7,3.1970123],[13.8,3.2033294],[13.9,3.2096008],[14,3.2158273],[14.1,3.2220094],[14.2,3.2281479],[14.3,3.2342433],[14.4,3.2402962],[14.5,3.2463072],[14.6,3.2522769],[14.7,3.2582059],[14.8,3.2640946],[14.9,3.2699437],[15,3.2757537]],"c":"force2","w":2.4},{"t":"text","p":[536,106.6],"s":"Rₛ = 1","c":"force2","size":10,"a":"start"},{"t":"plot","o":[80,250],"sx":30,"sy":45,"pts":[[0.5,0.9235712],[0.6,1.0819337],[0.7,1.2158273],[0.8,1.3318112],[0.9,1.4341162],[1,1.5256312],[1.1,1.6084166],[1.2,1.6839937],[1.3,1.7535179],[1.4,1.8178873],[1.5,1.8778137],[1.6,1.9338712],[1.7,1.986529],[1.8,2.0361762],[1.9,2.0831384],[2,2.1276912],[2.1,2.1700698],[2.2,2.2104766],[2.3,2.2490869],[2.4,2.2860537],[2.5,2.3215112],[2.6,2.3555779],[2.7,2.3883587],[2.8,2.4199473],[2.9,2.4504272],[3,2.4798737],[3.1,2.5083546],[3.2,2.5359312],[3.3,2.5626591],[3.4,2.588589],[3.5,2.6137673],[3.6,2.6382362],[3.7,2.6620346],[3.8,2.6851984],[3.9,2.7077604],[4,2.7297512],[4.1,2.7511989],[4.2,2.7721298],[4.3,2.7925681],[4.4,2.8125365],[4.5,2.8320562],[4.6,2.8511469],[4.7,2.8698269],[4.8,2.8881137],[4.9,2.9060234],[5,2.9235712],[5.1,2.9407715],[5.2,2.9576379],[5.3,2.9741829],[5.4,2.9904187],[5.5,3.0063566],[5.6,3.0220072],[5.7,3.0373809],[5.8,3.0524872],[5.9,3.0673352],[6,3.0819337],[6.1,3.0962909],[6.2,3.1104146],[6.3,3.1243123],[6.4,3.1379911],[6.5,3.1514579],[6.6,3.1647191],[6.7,3.1777808],[6.8,3.190649],[6.9,3.2033294],[7,3.2158273],[7.1,3.2281479],[7.2,3.2402962],[7.3,3.2522769],[7.4,3.2640946],[7.5,3.2757537],[7.6,3.2872584],[7.7,3.2986126],[7.8,3.3098204],[7.9,3.3208854],[8,3.3318112],[8.1,3.3426012],[8.2,3.3532589],[8.3,3.3637874],[8.4,3.3741898],[8.5,3.384469],[8.6,3.3946281],[8.7,3.4046697],[8.8,3.4145965],[8.9,3.4244112],[9,3.4341162],[9.1,3.443714],[9.2,3.4532068],[9.3,3.4625971],[9.4,3.4718869],[9.5,3.4810784],[9.6,3.4901737],[9.7,3.4991747],[9.8,3.5080833],[9.9,3.5169016],[10,3.5256312],[10.1,3.5342739],[10.2,3.5428315],[10.3,3.5513056],[10.4,3.5596979],[10.5,3.5680098],[10.6,3.5762429],[10.7,3.5843988],[10.8,3.5924787],[10.9,3.6004842],[11,3.6084166],[11.1,3.6162772],[11.2,3.6240672],[11.3,3.6317881],[11.4,3.6394409],[11.5,3.6470269],[11.6,3.6545472],[11.7,3.6620029],[11.8,3.6693952],[11.9,3.6767251],[12,3.6839937],[12.1,3.6912019],[12.2,3.6983509],[12.3,3.7054414],[12.4,3.7124746],[12.5,3.7194512],[12.6,3.7263723],[12.7,3.7332386],[12.8,3.7400511],[12.9,3.7468106],[13,3.7535179],[13.1,3.7601738],[13.2,3.7667791],[13.3,3.7733345],[13.4,3.7798408],[13.5,3.7862987],[13.6,3.792709],[13.7,3.7990723],[13.8,3.8053894],[13.9,3.8116608],[14,3.8178873],[14.1,3.8240694],[14.2,3.8302079],[14.3,3.8363033],[14.4,3.8423562],[14.5,3.8483672],[14.6,3.8543369],[14.7,3.8602659],[14.8,3.8661546],[14.9,3.8720037],[15,3.8778137]],"c":"force3","w":2.4},{"t":"text","p":[536,79.5],"s":"Rₛ = 0.5","c":"force3","size":10,"a":"start"},{"t":"plot","o":[80,250],"sx":30,"sy":45,"pts":[[0.5,2.1631487],[0.6,2.3215112],[0.7,2.4554048],[0.8,2.5713887],[0.9,2.6736937],[1,2.7652087],[1.1,2.8479941],[1.2,2.9235712],[1.3,2.9930954],[1.4,3.0574648],[1.5,3.1173912],[1.6,3.1734487],[1.7,3.2261066],[1.8,3.2757537],[1.9,3.3227159],[2,3.3672687],[2.1,3.4096473],[2.2,3.4500541],[2.3,3.4886644],[2.4,3.5256312],[2.5,3.5610887],[2.6,3.5951554],[2.7,3.6279362],[2.8,3.6595248],[2.9,3.6900047],[3,3.7194512],[3.1,3.7479321],[3.2,3.7755087],[3.3,3.8022366],[3.4,3.8281665],[3.5,3.8533448],[3.6,3.8778137],[3.7,3.9016122],[3.8,3.9247759],[3.9,3.9473379],[4,3.9693287],[4.1,3.9907764],[4.2,4.0117073],[4.3,4.0321456]],"c":"force4","w":2.4},{"t":"text","p":[215,72.6],"s":"Rₛ = 0.12","c":"force4","size":10,"a":"start"},{"t":"line","p":[110,250,110,70],"c":"muted","w":1,"dash":true},{"t":"text","p":[114,244],"s":"Earth","c":"muted","size":10,"a":"start"},{"t":"line","p":[196.4,250,196.4,70],"c":"muted","w":1,"dash":true},{"t":"text","p":[200.4,244],"s":"Neptune","c":"muted","size":10,"a":"start"},{"t":"line","p":[416,250,416,70],"c":"muted","w":1,"dash":true},{"t":"text","p":[420,244],"s":"Jupiter","c":"muted","size":10,"a":"start"}]}
---
Depth of the transit as a function of the radius of the planet, $\delta=(R_p/R_s)^2$, for stars of $1$, $0.5$ and $0.12$ solar radii, on a logarithmic scale. The radii of the Earth, of Neptune and of Jupiter are indicated. An Earth in front of an ultracool red dwarf produces a transit seventy times deeper than in front of the Sun.
:::

## The form of the light curve {#forma}

A light curve of transit has four phases: the ingress, during which the disc of the planet enters the stellar disc; the bottom, during which the planet is entirely projected on the star; the egress, mirroring the ingress; the level outside the transit. The ingress and the egress each last the time that the planet takes to travel its own diameter with respect to the stellar edge, so their duration related to the total one supplies the parameter of impact, that is, how far the path passes from the centre of the disc.

The bottom is not flat. The brightness of a star diminishes from the centre of the disc towards the edge, because at the edge the line of sight crosses higher and colder layers of the stellar atmosphere: the phenomenon takes the name of limb darkening, and it means that a planet that crosses the centre blocks more light than one that passes close to the edge. The curvature of the bottom therefore allows the parameter of impact to be estimated independently, and its size depends on the wavelength, because the darkening is more marked in the blue.

| Element of the curve | Quantity that it supplies |
|---|---|
| depth | ratio between the radii |
| total duration | combination of period, stellar density and parameter of impact |
| duration of ingress and egress | parameter of impact |
| curvature of the bottom | parameter of impact, dependence on the wavelength |
| level outside the transit | reference, contamination from nearby stars |

The last row matters for the false positives, because an extraneous star in the same pixel dilutes the depth measured.

::: figura libro-transito
{"w":760,"h":300,"items":[{"t":"line","p":[80,40,576,40],"c":"muted","w":1},{"t":"poly","pts":[[80,40],[81.5,40],[83.1,40],[84.7,40],[86.2,40],[87.8,40],[89.3,40],[90.8,40],[92.4,40],[94,40],[95.5,40],[97,40],[98.6,40],[100.2,40],[101.7,40],[103.2,40],[104.8,40],[106.3,40],[107.9,40],[109.5,40],[111,40],[112.5,40],[114.1,40],[115.7,40],[117.2,40],[118.8,40],[120.3,40],[121.8,40],[123.4,40],[125,40],[126.5,40],[128.1,40],[129.6,40],[131.2,40],[132.7,40],[134.2,40],[135.8,40],[137.3,40],[138.9,40],[140.4,40],[142,40],[143.6,40],[145.1,40],[146.7,40],[148.2,40],[149.8,40],[151.3,40],[152.8,40],[154.4,40],[155.9,40],[157.5,40],[159.1,40],[160.6,40],[162.2,40],[163.7,40],[165.2,40],[166.8,40],[168.3,40],[169.9,40],[171.4,40],[173,40],[174.6,40],[176.1,40],[177.7,40],[179.2,40],[180.8,40],[182.3,40],[183.8,40],[185.4,40],[186.9,40],[188.5,40],[190.1,40],[191.6,40],[193.2,40],[194.7,40],[196.2,40],[197.8,40],[199.3,40],[200.9,40],[202.4,40],[204,40],[205.6,44.7],[207.1,49.4],[208.7,54.1],[210.2,58.8],[211.8,63.4],[213.3,68.1],[214.8,72.8],[216.4,77.5],[218,82.2],[219.5,86.9],[221,91.6],[222.6,96.2],[224.2,100.9],[225.7,105.6],[227.2,110.3],[228.8,115],[230.3,115.8],[231.9,116.5],[233.5,117.3],[235,118],[236.5,118.8],[238.1,119.5],[239.7,120.2],[241.2,120.9],[242.8,121.5],[244.3,122.2],[245.8,122.9],[247.4,123.5],[249,124.1],[250.5,124.7],[252,125.3],[253.6,125.9],[255.2,126.5],[256.7,127.1],[258.2,127.6],[259.8,128.2],[261.4,128.7],[262.9,129.2],[264.5,129.7],[266,130.2],[267.5,130.7],[269.1,131.2],[270.6,131.6],[272.2,132.1],[273.8,132.5],[275.3,132.9],[276.9,133.4],[278.4,133.8],[280,134.1],[281.5,134.5],[283,134.9],[284.6,135.2],[286.1,135.6],[287.7,135.9],[289.2,136.2],[290.8,136.5],[292.4,136.8],[293.9,137],[295.5,137.3],[297,137.6],[298.5,137.8],[300.1,138],[301.6,138.2],[303.2,138.4],[304.8,138.6],[306.3,138.8],[307.9,139],[309.4,139.1],[311,139.3],[312.5,139.4],[314,139.5],[315.6,139.6],[317.1,139.7],[318.7,139.8],[320.2,139.8],[321.8,139.9],[323.4,139.9],[324.9,140],[326.5,140],[328,140],[329.6,140],[331.1,140],[332.6,139.9],[334.2,139.9],[335.8,139.8],[337.3,139.8],[338.8,139.7],[340.4,139.6],[341.9,139.5],[343.5,139.4],[345.1,139.3],[346.6,139.1],[348.2,139],[349.7,138.8],[351.2,138.6],[352.8,138.4],[354.3,138.2],[355.9,138],[357.4,137.8],[359,137.6],[360.6,137.3],[362.1,137],[363.7,136.8],[365.2,136.5],[366.8,136.2],[368.3,135.9],[369.8,135.6],[371.4,135.2],[372.9,134.9],[374.5,134.5],[376.1,134.1],[377.6,133.8],[379.2,133.4],[380.7,132.9],[382.2,132.5],[383.8,132.1],[385.3,131.6],[386.9,131.2],[388.4,130.7],[390,130.2],[391.6,129.7],[393.1,129.2],[394.7,128.7],[396.2,128.2],[397.8,127.6],[399.3,127.1],[400.8,126.5],[402.4,125.9],[403.9,125.3],[405.5,124.7],[407.1,124.1],[408.6,123.5],[410.2,122.9],[411.7,122.2],[413.2,121.5],[414.8,120.9],[416.3,120.2],[417.9,119.5],[419.4,118.8],[421,118],[422.6,117.3],[424.1,116.5],[425.7,115.8],[427.2,115],[428.8,110.3],[430.3,105.6],[431.8,100.9],[433.4,96.2],[434.9,91.6],[436.5,86.9],[438.1,82.2],[439.6,77.5],[441.2,72.8],[442.7,68.1],[444.2,63.4],[445.8,58.8],[447.3,54.1],[448.9,49.4],[450.4,44.7],[452,40],[453.6,40],[455.1,40],[456.7,40],[458.2,40],[459.8,40],[461.3,40],[462.8,40],[464.4,40],[465.9,40],[467.5,40],[469.1,40],[470.6,40],[472.2,40],[473.7,40],[475.2,40],[476.8,40],[478.3,40],[479.9,40],[481.4,40],[483,40],[484.6,40],[486.1,40],[487.7,40],[489.2,40],[490.8,40],[492.3,40],[493.8,40],[495.4,40],[496.9,40],[498.5,40],[500.1,40],[501.6,40],[503.2,40],[504.7,40],[506.2,40],[507.8,40],[509.3,40],[510.9,40],[512.5,40],[514,40],[515.5,40],[517.1,40],[518.7,40],[520.2,40],[521.8,40],[523.3,40],[524.8,40],[526.4,40],[528,40],[529.5,40],[531,40],[532.6,40],[534.2,40],[535.7,40],[537.2,40],[538.8,40],[540.3,40],[541.9,40],[543.5,40],[545,40],[546.5,40],[548.1,40],[549.7,40],[551.2,40],[552.8,40],[554.3,40],[555.8,40],[557.4,40],[559,40],[560.5,40],[562,40],[563.6,40],[565.2,40],[566.7,40],[568.2,40],[569.8,40],[571.3,40],[572.9,40],[574.5,40],[576,40]],"c":"force2","w":2.6},{"t":"line","p":[80,40,204,40],"c":"force2","w":2.6},{"t":"line","p":[452,40,576,40],"c":"force2","w":2.6},{"t":"arrow","p":[489.2,40,489.2,140],"c":"force","w":1.4,"head":6},{"t":"arrow","p":[489.2,140,489.2,40],"c":"force","w":1.4,"head":6},{"t":"text","p":[497.2,96],"s":"depth δ = (Rₚ/Rₛ)²","c":"force","size":11,"a":"start"},{"t":"arrow","p":[204,170,452,170],"c":"muted","w":1.4,"head":6},{"t":"arrow","p":[452,170,204,170],"c":"muted","w":1.4,"head":6},{"t":"text","p":[328,188],"s":"duration","c":"muted","size":11},{"t":"text","p":[216.4,130],"s":"ingress","c":"muted","size":10,"a":"end"},{"t":"text","p":[439.6,130],"s":"egress","c":"muted","size":10,"a":"start"},{"t":"text","p":[40,44],"s":"light","c":"muted","size":10,"a":"end"},{"t":"circle","p":[129.6,250,22],"c":"force"},{"t":"circle","p":[89.6,250,6],"c":"ax"},{"t":"circle","p":[266,250,22],"c":"force"},{"t":"circle","p":[258,250,6],"c":"ax"},{"t":"circle","p":[390,250,22],"c":"force"},{"t":"circle","p":[398,250,6],"c":"ax"},{"t":"circle","p":[526.4,250,22],"c":"force"},{"t":"circle","p":[566.4,250,6],"c":"ax"},{"t":"text","p":[328,288],"s":"the planet passes in front of the disc of the star; depth greatly exaggerated","c":"muted","size":10}]}
---
Schematic light curve of a transit: the light of the star falls by $\delta=(R_p/R_s)^2$ while the planet passes in front of the disc. Ingress and egress are gradual because the disc of the planet crosses the edge of the star as it enters and leaves; the bottom is curved because of limb darkening, exaggerated here.
:::

## The false positives {#falsi}

| Scenario | How it imitates a transit |
|---|---|
| grazing eclipsing binary | two stars that graze each other produce a shallow fall |
| companion of small mass or brown dwarf | radii similar to that of Jupiter, and therefore a plausible depth |
| background eclipsing binary in the same pixel | the light of the principal star dilutes a deep fall |
| stellar spots with the rotation | periodic variation of a different form |

The third row was the most frequent among the candidates of Kepler, whose pixels covered about four seconds of arc.

The verifications proceed by exclusion. The form of the fall distinguishes a planet, with an almost flat bottom, from a grazing eclipse, with a V profile. The comparison between even and odd transits reveals a binary with a double period and two alternating eclipses of different depth. The search for a secondary eclipse that is too deep excludes a planet, because a planet reflects and emits much less than a star. The displacement of the centre of light during the fall indicates that the variable source is another one, nearby. The images at high resolution seek companions not resolved by the photometry. The measurement of the radial velocity, when the star is bright enough, closes the verification by supplying the mass.

When the star is too faint for the radial velocities one resorts to the statistical validation: the probability of each alternative scenario is calculated, taking account of how many binaries and background stars are expected in that direction of the sky, and the planet is accepted if its probability prevails by a great deal. The systems with several candidates turn out to be particularly reliable, because the accumulation of several independent false positives on the same star is improbable: in 2014 Jason Rowe and collaborators validated in one go more than seven hundred planets in multiple systems, and in 2016 Timothy Morton and collaborators, extending the method to the single candidates, another one thousand two hundred and eighty-four.

## Mass, radius and density {#densita}

The transit supplies the radius and the radial velocities the mass, and therefore the mean density and an indication of the composition. A planet of one terrestrial mass and one terrestrial radius is rocky; one of five terrestrial masses and two and a half radii probably has an envelope of gas or a great deal of water.

| Planet | Mass | Radius | Density | Reading |
|---|---|---|---|---|
| Earth | 1 | 1 | 5.51 grams per cubic centimetre | rocky |
| {{pianeta}} | {{MRel|3}} | 1.1 | 5.51 | rocky |
| example of a sub-Neptune | 5 | 2.5 | 1.76 | gaseous envelope or water |

The second row shows that {{pianeta}} has the same mean density as the Earth, and therefore a similar composition, despite the highly different position in its own system.

The density on its own leaves several compositions open, because a thin envelope of hydrogen and a thick layer of water produce similar effects on the radius. The distinction requires the spectroscopy of the atmosphere, which the following chapter of the volume treats, or independent constraints on the history of the system.

## The missions {#missioni}

| Mission | Period of activity | Contribution |
|---|---|---|
| CoRoT | from 2006 to 2013 | first search for transits from space |
| Kepler | from 2009 to 2013, then K2 until 2018 | more than two thousand six hundred confirmed planets |
| TESS | from April 2018 | almost all the sky, nearby and bright stars |

Kepler observed about one hundred and fifty thousand stars in a region between the Swan and the Lyre, measuring their light every half hour with a precision of some tens of parts per million.

## What the duration tells of the star {#durata}

The duration of a transit depends on the period, on the radius of the star, on the radius of the orbit and on the parameter of impact, and the radius of the orbit is obtained from the period and from the stellar mass with the third law of Kepler. Combining the relations, the duration and the period together supply the mean density of the star, that is, its mass divided by the volume, independently of the distance at which it is found. The result is useful because the stellar density can be compared with the one foreseen by the models of evolution, and a discordance signals an error in the parameters assumed or an eccentric orbit.

The eccentricity introduces in fact an ambiguity. A planet that transits close to the perihelion moves more rapidly, so the transit lasts less than a circular orbit with the same period would foresee, and the stellar density deduced turns out to be too great; close to the aphelion the contrary happens. The comparison between the density deduced from the transit and the one deduced from the asteroseismology therefore supplies an estimate of the eccentricity, a technique used currently on the candidates of Kepler for which the stellar oscillations were measurable.

On the observatory of {{colonia}} the technique serves as an exercise, because the two inner planets of the system both transit in front of {{stella}} and their durations supply two independent estimates of the same stellar density. In the measurements of the third season the two estimates agree within fifteen per cent, and Ileana Scordato attributes the residual difference to the uncertainty on the parameter of impact of the outer planet, whose transit is grazing and therefore of a duration highly sensitive to the geometry.

| Quantity obtained | From what |
|---|---|
| mean density of the star | duration and period of the transit |
| parameter of impact | ratio between the duration of ingress and the total one |
| eccentricity | comparison with the density from asteroseismology |
| radius of the planet | depth and stellar radius |

The fourth row recalls that the absolute radius of the planet depends on the stellar radius, and therefore on a model of the star.

## Questions {#esercizi}

::: esercizio The depth [base]
Why does a planet of double radius produce a transit four times deeper?
>>> soluzione
Because the depth is the ratio between the areas of the discs, and therefore the square of the ratio between the radii.
:::

::: esercizio The geometrical price [medio]
Why is it necessary to observe a great many stars to find planets with the transits?
>>> soluzione
Because the probability that the orbit be aligned is worth about the ratio between the stellar radius and the radius of the orbit: 0.47 per cent for the Earth in front of the Sun and 4.47 for {{pianeta}}, so the great majority of the planets stay invisible to this method.
:::

::: esercizio Dilution [avanzato]
Why does a background eclipsing binary imitate a shallow transit?
>>> soluzione
Because the photometry sums the light of all the sources inside the pixel, and the pixels of Kepler covered about four seconds of arc. A binary that eclipses producing a fall of twenty per cent of its own light, if it contributes a twentieth of the total light of the pixel, produces a fall of one per cent of the signal measured, that is, a depth compatible with a giant planet. The dilution is recognised from the displacement of the centre of light during the fall, from the images at high resolution that resolve the pair and, when possible, from the comparison of the depth between different spectral bands, because a binary composed of stars of different colour produces different depths.
:::

## Sources {#fonti}

Notebook of the observatory of {{colonia}}, module of the transits. Book of the galaxy, chapter “Discovering exoplanets”, section Transits.

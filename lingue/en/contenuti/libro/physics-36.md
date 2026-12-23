---
unit: physics-36
titolo: Special relativity
sottotitolo: How two simple postulates change time and space, why the muons produced by cosmic rays reach the ground, how velocities, frequencies and energies transform, and why without relativity GPS would be wrong by kilometres per day
volume: Physics volume
fonte: Original text; main reference D. Halliday, R. Resnick, J. Walker, Fundamentals of Physics, 12th ed., modules 37.1-37.6
---

## Before you start {#apertura}

The cosmic rays that strike the upper atmosphere produce, at an altitude of some fifteen kilometres, showers of particles that include **muons**, heavy relatives of the electron. A muon at rest lives on average $2.2$ μs and then decays. Even travelling at almost the speed of light, in $2.2$ μs it would cover little more than $600$ m: hardly any muon should reach the ground. Yet at sea level about one arrives per square centimetre per minute, and detectors count them without difficulty.

In 1963 David Frisch and James Smith measured the phenomenon quantitatively. At the top of Mount Washington, in New Hampshire, at an altitude of $1907$ m, they counted $568$ muons in one hour with velocities close to $0.99\,c$. Without relativistic effects, $27$ of them should have arrived at sea level; $412$ did. For the moving muons time had flowed about nine times more slowly than for the experimenters. The phenomenon, **time dilation**, is one of the predictions of the theory that Albert Einstein published in 1905, **special relativity**.

This chapter starts from Einstein’s two postulates and derives their consequences: the relativity of simultaneity, time dilation, length contraction, the Lorentz transformations, the new rule for composing velocities, the relativistic Doppler effect and the relation between mass and energy. Along the way we meet atomic clocks flying round the world, GPS satellites, the jets of active galaxies that seem faster than light and the mass that the Sun loses every second by shining.

::: obiettivi
- state the postulates of special relativity and discuss the Michelson and Morley experiment;
- explain the relativity of simultaneity;
- calculate time dilation and apply it to cosmic muons and moving clocks;
- calculate length contraction;
- use the Lorentz transformations and the Minkowski diagram;
- compose relativistic velocities;
- apply the relativistic Doppler effect to the redshift of astronomical sources;
- calculate relativistic momentum and energy and use $E=mc^2$.
:::

## Einstein’s postulates {#postulati}

At the end of the nineteenth century light was considered a wave that propagates in a medium, the ether, and the Earth, moving around the Sun at $30$ km/s, should have felt an ether wind. In 1887 Albert Michelson and Edward Morley looked for this wind with the interferometer described in the chapter [Interference and interferometers](unit:physics-28): one light ray travelled along the motion of the Earth, the other perpendicularly, and a delay between the two would have shifted the fringes. The expected shift was about four tenths of a fringe; the one measured was less than a twentieth, and probably less than a fortieth. Repeated in many variants and with ever greater precision, the experiment has always given the same result, and the speed of light has turned out to be independent of the motion of the Earth. Modern versions use resonant optical cavities mounted on rotating platforms, and by comparing the frequencies of two perpendicular cavities they have ruled out variations of the speed of light with direction larger than about one part in $10^{17}$.

In 1905 Einstein turned the result into a principle. The theory rests on two postulates.

::: legge Postulates of special relativity
1. **Principle of relativity**: the laws of physics have the same form in all inertial reference frames; no experiment can establish which one is “at rest”.
2. **Constancy of the speed of light**: the speed of light in a vacuum has the same value $c=299{,}792{,}458$ m/s in all inertial frames, independently of the motion of the source and of the observer.
:::

The first postulate extends to the laws of electromagnetism a principle that Galileo had stated for mechanics. The second seems at odds with everyday experience: a passenger walking on a train has, with respect to the rails, the sum of the two velocities, while a light ray emitted by the train travels at $c$ both with respect to the train and with respect to the rails. To reconcile the two postulates we must give up the idea that time flows in the same way for all observers. The speed of light, moreover, is today the foundation of the units of measurement: since 1983 the metre has been defined as the distance travelled by light in a vacuum in $1/299{,}792{,}458$ of a second.

## The relativity of simultaneity {#simultaneita}

Imagine a long carriage travelling at constant velocity, with a light bulb exactly at its centre. When the bulb is switched on, the light reaches the two opposite walls. For a passenger, who sees the carriage at rest, the light covers the same distance at the same speed in the two directions and reaches the two walls at the same instant. For an observer on the ground the light still travels at $c$ in both directions, but the rear wall moves towards it and the front one moves away: the light reaches the rear wall first.

::: figura simultaneita
{"w":760,"h":260,"items":[{"t":"rect","p":[40,110,300,70],"c":"muted","r":2},{"t":"circle","p":[190,145,7],"c":"force"},{"t":"arrow","p":[190,145,70,145],"c":"force","w":2,"head":8},{"t":"arrow","p":[190,145,310,145],"c":"force","w":2,"head":8},{"t":"text","p":[40,205],"s":"together","c":"force4","size":10,"a":"start"},{"t":"text","p":[340,205],"s":"together","c":"force2","size":10,"a":"end"},{"t":"text","p":[190,240],"s":"frame of the carriage","c":"ax","size":11},{"t":"rect","p":[410,110,300,70],"c":"muted","r":2},{"t":"circle","p":[560,145,7],"c":"force"},{"t":"arrow","p":[530,95,590,95],"c":"ax","w":1.8,"head":8},{"t":"text","p":[560,86],"s":"v","c":"ax","size":11},{"t":"arrow","p":[560,145,470,145],"c":"force","w":2,"head":8},{"t":"arrow","p":[560,145,660,145],"c":"force","w":2,"head":8},{"t":"line","p":[440,110,440,180],"c":"force4","w":3},{"t":"line","p":[710,110,710,180],"c":"force2","w":3},{"t":"text","p":[440,205],"s":"before","c":"force4","size":10},{"t":"text","p":[710,205],"s":"after","c":"force2","size":10},{"t":"text","p":[560,240],"s":"frame of the rails","c":"ax","size":11},{"t":"line","p":[410,190,710,190],"c":"ax","w":1.2}]}
---
A flash at the centre of a moving carriage. In the frame of the carriage, on the left, the light reaches the two walls at the same instant. In the frame of the rails, on the right, the light travels at the same speed in both directions, but the rear wall moves towards it: the two arrivals take place at different instants.
:::

Two events that are simultaneous in one reference frame are not, in general, simultaneous in another frame moving with respect to the first, as figure 1 shows. Neither observer is wrong: the simultaneity of distant events depends on the reference frame. What remains absolute is the order of events that can influence each other, because a signal has time to go from one to the other, and the coincidence of events that take place at the same point.

## Time dilation {#tempi}

A very simple clock consists of two parallel mirrors at distance $D$, between which a pulse of light bounces; each round trip is a tick, of duration $\Delta t_0=2D/c$ for whoever sees the clock at rest. If the clock moves with velocity $v$ parallel to the mirrors, an observer who sees it pass observes the light covering a diagonal, longer path. Since for this observer too the light travels at $c$, the tick lasts longer. Applying Pythagoras’ theorem to the triangle formed by the distance between the mirrors and the displacement of the clock we find the general result.

::: legge Time dilation
If a time interval $\Delta t_0$ separates two events that take place at the same point of a reference frame, the **proper time**, an observer with respect to whom that frame moves with velocity $v$ measures the interval
$$\begin{aligned}\Delta t&=\gamma\,\Delta t_0,\\ \gamma&=\frac1{\sqrt{1-\beta^2}},\qquad\beta=\frac vc.\end{aligned}$$
:::

The **Lorentz factor** $\gamma$ is $1$ for a body at rest and grows without limit as $v$ approaches $c$, as figure 2 shows, which represents the model in the lab of this unit. At ordinary velocities the effect is tiny: for an aeroplane at $250$ m/s, $\gamma-1$ is about $3\cdot10^{-13}$. At $0.5\,c$ it is about $1.15$, at $0.9\,c$ about $2.3$, at $0.99\,c$ about $7.1$.

::: figura gamma
{"w":760,"h":285,"items":[{"t":"axes","o":[90,250],"x":[650,"velocity v/c"],"y":[225,"measured time, μs"],"sx":580,"sy":28,"xt":[[0,"0"],[0.25,"0.25"],[0.5,"0.5"],[0.75,"0.75"]],"yt":[[0,"0"],[2,"2"],[4,"4"],[6,"6"]]},{"t":"plot","o":[90,250],"sx":580,"sy":28,"pts":[[0,1],[0.005,1.0000125],[0.01,1.00005],[0.015,1.0001125],[0.02,1.0002001],[0.025,1.0003126],[0.03,1.0004503],[0.035,1.0006131],[0.04,1.000801],[0.045,1.001014],[0.05,1.0012523],[0.055,1.0015159],[0.06,1.0018049],[0.065,1.0021192],[0.07,1.002459],[0.075,1.0028244],[0.08,1.0032154],[0.085,1.0036322],[0.09,1.0040748],[0.095,1.0045433],[0.1,1.0050378],[0.105,1.0055585],[0.11,1.0061055],[0.115,1.0066788],[0.12,1.0072787],[0.125,1.0079053],[0.13,1.0085586],[0.135,1.009239],[0.14,1.0099465],[0.145,1.0106812],[0.15,1.0114435],[0.155,1.0122334],[0.16,1.0130511],[0.165,1.0138969],[0.17,1.0147709],[0.175,1.0156734],[0.18,1.0166046],[0.185,1.0175647],[0.19,1.0185539],[0.195,1.0195725],[0.2,1.0206207],[0.205,1.0216989],[0.21,1.0228072],[0.215,1.023946],[0.22,1.0251155],[0.225,1.026316],[0.23,1.0275479],[0.235,1.0288115],[0.24,1.0301071],[0.245,1.031435],[0.25,1.0327956],[0.255,1.0341892],[0.26,1.0356163],[0.265,1.0370772],[0.27,1.0385722],[0.275,1.0401019],[0.28,1.0416667],[0.285,1.0432669],[0.29,1.044903],[0.295,1.0465755],[0.3,1.0482848],[0.305,1.0500315],[0.31,1.0518161],[0.315,1.053639],[0.32,1.0555008],[0.325,1.0574021],[0.33,1.0593434],[0.335,1.0613254],[0.34,1.0633485],[0.345,1.0654135],[0.35,1.067521],[0.355,1.0696717],[0.36,1.0718662],[0.365,1.0741052],[0.37,1.0763895],[0.375,1.0787198],[0.38,1.0810969],[0.385,1.0835216],[0.39,1.0859946],[0.395,1.088517],[0.4,1.0910895],[0.405,1.093713],[0.41,1.0963884],[0.415,1.0991168],[0.42,1.1018991],[0.425,1.1047364],[0.43,1.1076296],[0.435,1.1105799],[0.44,1.1135885],[0.445,1.1166565],[0.45,1.119785],[0.455,1.1229754],[0.46,1.126229],[0.465,1.129547],[0.47,1.1329308],[0.475,1.136382],[0.48,1.1399019],[0.485,1.1434921],[0.49,1.1471541],[0.495,1.1508897],[0.5,1.1547005],[0.505,1.1585883],[0.51,1.1625549],[0.515,1.1666023],[0.52,1.1707323],[0.525,1.174947],[0.53,1.1792486],[0.535,1.1836392],[0.54,1.1881211],[0.545,1.1926968],[0.55,1.1973687],[0.555,1.2021393],[0.56,1.2070114],[0.565,1.2119877],[0.57,1.2170711],[0.575,1.2222647],[0.58,1.2275715],[0.585,1.232995],[0.59,1.2385385],[0.595,1.2442056],[0.6,1.25],[0.605,1.2559257],[0.61,1.2619866],[0.615,1.2681872],[0.62,1.2745319],[0.625,1.2810252],[0.63,1.2876722],[0.635,1.294478],[0.64,1.301448],[0.645,1.3085878],[0.65,1.3159034],[0.655,1.323401],[0.66,1.3310872],[0.665,1.3389689],[0.67,1.3470533],[0.675,1.3553483],[0.68,1.3638618],[0.685,1.3726025],[0.69,1.3815792],[0.695,1.3908018],[0.7,1.4002801],[0.705,1.410025],[0.71,1.4200477],[0.715,1.4303605],[0.72,1.440976],[0.725,1.451908],[0.73,1.4631709],[0.735,1.4747803],[0.74,1.4867526],[0.745,1.4991055],[0.75,1.5118579],[0.755,1.52503],[0.76,1.5386436],[0.765,1.552722],[0.77,1.5672903],[0.775,1.5823755],[0.78,1.5980069],[0.785,1.614216],[0.79,1.6310371],[0.795,1.6485072],[0.8,1.6666667],[0.805,1.6855595],[0.81,1.7052337],[0.815,1.7257418],[0.82,1.7471414],[0.825,1.7694958],[0.83,1.7928749],[0.835,1.8173559],[0.84,1.8430245],[0.845,1.8699757],[0.85,1.898316],[0.855,1.9281643],[0.86,1.9596545],[0.865,1.9929376],[0.87,2.0281848],[0.875,2.0655911],[0.88,2.1053798],[0.885,2.1478077],[0.89,2.1931723],[0.895,2.24182],[0.9,2.2941573],[0.905,2.3506648],[0.91,2.4119154],[0.915,2.4785983],[0.92,2.5515518],[0.925,2.6318068],[0.93,2.7206478],[0.935,2.8196996],[0.94,2.9310519],[0.945,3.0574464],[0.95,3.2025631],[0.955,3.3714782],[0.96,3.5714286],[0.965,3.8131571],[0.97,4.1134503],[0.975,4.5003516],[0.98,5.0251891],[0.985,5.7952759],[0.99,7.0888121]],"c":"force2","w":2.4},{"t":"text","p":[123,214],"s":"proper time 1 μs","c":"force2","size":10,"a":"start"},{"t":"plot","o":[90,250],"sx":580,"sy":28,"pts":[[0,2.2],[0.005,2.2000275],[0.01,2.20011],[0.015,2.2002475],[0.02,2.2004401],[0.025,2.2006878],[0.03,2.2009907],[0.035,2.2013487],[0.04,2.2017621],[0.045,2.2022309],[0.05,2.2027552],[0.055,2.2033351],[0.06,2.2039707],[0.065,2.2046623],[0.07,2.2054099],[0.075,2.2062137],[0.08,2.207074],[0.085,2.2079908],[0.09,2.2089645],[0.095,2.2099952],[0.1,2.2110832],[0.105,2.2122287],[0.11,2.213432],[0.115,2.2146934],[0.12,2.2160132],[0.125,2.2173916],[0.13,2.218829],[0.135,2.2203258],[0.14,2.2218822],[0.145,2.2234987],[0.15,2.2251756],[0.155,2.2269134],[0.16,2.2287125],[0.165,2.2305732],[0.17,2.2324961],[0.175,2.2344816],[0.18,2.2365301],[0.185,2.2386423],[0.19,2.2408185],[0.195,2.2430595],[0.2,2.2453656],[0.205,2.2477375],[0.21,2.2501758],[0.215,2.2526811],[0.22,2.255254],[0.225,2.2578952],[0.23,2.2606054],[0.235,2.2633853],[0.24,2.2662355],[0.245,2.2691569],[0.25,2.2721502],[0.255,2.2752163],[0.26,2.2783558],[0.265,2.2815697],[0.27,2.2848589],[0.275,2.2882243],[0.28,2.2916667],[0.285,2.2951871],[0.29,2.2987866],[0.295,2.3024661],[0.3,2.3062266],[0.305,2.3100694],[0.31,2.3139954],[0.315,2.3180058],[0.32,2.3221018],[0.325,2.3262847],[0.33,2.3305555],[0.335,2.3349158],[0.34,2.3393668],[0.345,2.3439098],[0.35,2.3485463],[0.355,2.3532777],[0.36,2.3581055],[0.365,2.3630314],[0.37,2.3680568],[0.375,2.3731835],[0.38,2.3784131],[0.385,2.3837474],[0.39,2.3891882],[0.395,2.3947374],[0.4,2.4003968],[0.405,2.4061685],[0.41,2.4120545],[0.415,2.418057],[0.42,2.424178],[0.425,2.43042],[0.43,2.4367851],[0.435,2.4432759],[0.44,2.4498947],[0.445,2.4566442],[0.45,2.463527],[0.455,2.4705459],[0.46,2.4777037],[0.465,2.4850033],[0.47,2.4924478],[0.475,2.5000404],[0.48,2.5077841],[0.485,2.5156826],[0.49,2.5237391],[0.495,2.5319574],[0.5,2.5403412],[0.505,2.5488943],[0.51,2.5576209],[0.515,2.566525],[0.52,2.575611],[0.525,2.5848834],[0.53,2.5943468],[0.535,2.6040062],[0.54,2.6138665],[0.545,2.623933],[0.55,2.6342111],[0.555,2.6447065],[0.56,2.655425],[0.565,2.6663729],[0.57,2.6775564],[0.575,2.6889823],[0.58,2.7006574],[0.585,2.712589],[0.59,2.7247847],[0.595,2.7372523],[0.6,2.75],[0.605,2.7630365],[0.61,2.7763706],[0.615,2.7900119],[0.62,2.8039701],[0.625,2.8182555],[0.63,2.8328789],[0.635,2.8478517],[0.64,2.8631856],[0.645,2.8788932],[0.65,2.8949875],[0.655,2.9114822],[0.66,2.9283918],[0.665,2.9457315],[0.67,2.9635174],[0.675,2.9817662],[0.68,3.000496],[0.685,3.0197254],[0.69,3.0394743],[0.695,3.0597639],[0.7,3.0806162],[0.705,3.1020549],[0.71,3.124105],[0.715,3.1467931],[0.72,3.1701473],[0.725,3.1941976],[0.73,3.2189761],[0.735,3.2445166],[0.74,3.2708557],[0.745,3.2980321],[0.75,3.3260874],[0.755,3.3550661],[0.76,3.385016],[0.765,3.4159885],[0.77,3.4480387],[0.775,3.4812262],[0.78,3.5156152],[0.785,3.5512753],[0.79,3.5882816],[0.795,3.6267158],[0.8,3.6666667],[0.805,3.7082309],[0.81,3.7515142],[0.815,3.796632],[0.82,3.8437111],[0.825,3.8928908],[0.83,3.9443248],[0.835,3.9981831],[0.84,4.0546538],[0.845,4.1139466],[0.85,4.1762952],[0.855,4.2419615],[0.86,4.3112399],[0.865,4.3844627],[0.87,4.4620065],[0.875,4.5443005],[0.88,4.6318356],[0.885,4.725177],[0.89,4.8249791],[0.895,4.932004],[0.9,5.0471461],[0.905,5.1714626],[0.91,5.3062138],[0.915,5.4529163],[0.92,5.613414],[0.925,5.7899749],[0.93,5.9854252],[0.935,6.203339],[0.94,6.4483142],[0.945,6.7263821],[0.95,7.0456388],[0.955,7.4172521]],"c":"force","w":2.4},{"t":"text","p":[123,180.4],"s":"muon, 2.2 μs","c":"force","size":10,"a":"start"}]}
---
Time interval measured by an observer who sees a clock moving, as a function of the velocity of the clock in units of $c$, for a proper time of $1$ μs and of $2.2$ μs, the mean lifetime of the muon. Up to a few tenths of $c$ the effect is small; close to $c$ the interval grows without limit.
:::

A muon at $0.995\,c$ has $\gamma\approx10$: its mean lifetime, measured from the ground, is about $22$ μs, enough to cover more than $6$ km. The most precise verification with particles came in 1977 from CERN’s muon storage ring. Muons with $\gamma=29.33$, travelling round a circular orbit, lived on average $64.4$ μs, in agreement with the prediction to within two parts in a thousand. The result also shows that the enormous centripetal acceleration, about $10^{18}$ times that of gravity, leaves the rate of the clock unchanged, since it depends only on the velocity.

In 1971 Joseph Hafele and Richard Keating took four caesium atomic clocks round the world on ordinary scheduled flights, once eastwards and once westwards, and compared them with those left at the United States Naval Observatory. The clocks flown eastwards lost about $59$ ns, those flown westwards gained about $273$, in agreement with the predictions, $-40\pm23$ and $+275\pm21$ ns, which added the effect of velocity, predicted by special relativity, and that of altitude, predicted by general relativity.

## Length contraction {#lunghezze}

Let us consider the muon again, this time from its own point of view. In its reference frame the muon is at rest and lives its $2.2$ μs; it is the atmosphere that rushes towards it at $0.995\,c$. To reach the ground in so short a time, the layer of air it must cross has to be thinner: instead of $15$ km, about $1.5$ km.

::: legge Length contraction
An object of length $L_0$ in the frame in which it is at rest, the **proper length**, measured by an observer with respect to whom it moves with velocity $v$ along its length, has length
$$L=\frac{L_0}{\gamma}.$$
The dimensions perpendicular to the motion do not change.
:::

Time dilation and length contraction describe the same phenomenon from two different frames: for the observer on the ground the muon lives longer, for the muon the road is shorter, and the number of muons that reach the ground is the same. Figure 3 compares the fractions of surviving muons with and without the relativistic effects.

::: figura muoni
{"w":760,"h":285,"items":[{"t":"axes","o":[90,250],"x":[660,"distance covered, km"],"y":[225,"surviving fraction"],"sx":40,"sy":200,"xt":[[0,"0"],[5,"5"],[10,"10"]],"yt":[[0,"0"],[0.5,"0.5"],[1,"1"]]},{"t":"plot","o":[90,250],"sx":40,"sy":200,"pts":[[0,1],[0.1,0.8584816],[0.2,0.7369907],[0.3,0.6326929],[0.4,0.5431552],[0.5,0.4662888],[0.6,0.4003003],[0.7,0.3436505],[0.8,0.2950176],[0.9,0.2532672],[1,0.2174252],[1.1,0.1866556],[1.2,0.1602404],[1.3,0.1375634],[1.4,0.1180956],[1.5,0.1013829],[1.6,0.0870354],[1.7,0.0747183],[1.8,0.0641443],[1.9,0.0550667],[2,0.0472737],[2.1,0.0405836],[2.2,0.0348403],[2.3,0.0299098],[2.4,0.025677],[2.5,0.0220432],[2.6,0.0189237],[2.7,0.0162456],[2.8,0.0139466],[2.9,0.0119729],[3,0.0102785],[3.1,0.0088239],[3.2,0.0075752],[3.3,0.0065031],[3.4,0.0055828],[3.5,0.0047927],[3.6,0.0041145],[3.7,0.0035322],[3.8,0.0030323],[3.9,0.0026032],[4,0.0022348],[4.1,0.0019185],[4.2,0.001647],[4.3,0.0014139],[4.4,0.0012138],[4.5,0.0010421],[4.6,0.0008946],[4.7,0.000768],[4.8,0.0006593],[4.9,0.000566],[5,0.0004859],[5.1,0.0004171],[5.2,0.0003581],[5.3,0.0003074],[5.4,0.0002639],[5.5,0.0002266],[5.6,0.0001945],[5.7,0.000167],[5.8,0.0001433],[5.9,0.0001231],[6,0.0001056],[6.1,0.0000907],[6.2,0.0000779],[6.3,0.0000668],[6.4,0.0000574],[6.5,0.0000493],[6.6,0.0000423],[6.7,0.0000363],[6.8,0.0000312],[6.9,0.0000268],[7,0.000023],[7.1,0.0000197],[7.2,0.0000169],[7.3,0.0000145],[7.4,0.0000125],[7.5,0.0000107],[7.6,0.0000092],[7.7,0.0000079],[7.8,0.0000068],[7.9,0.0000058],[8,0.000005],[8.1,0.0000043],[8.2,0.0000037],[8.3,0.0000032],[8.4,0.0000027],[8.5,0.0000023],[8.6,0.000002],[8.7,0.0000017],[8.8,0.0000015],[8.9,0.0000013],[9,0.0000011],[9.1,9e-7],[9.2,8e-7],[9.3,7e-7],[9.4,6e-7],[9.5,5e-7],[9.6,4e-7],[9.7,4e-7],[9.8,3e-7],[9.9,3e-7],[10,2e-7],[10.1,2e-7],[10.2,2e-7],[10.3,1e-7],[10.4,1e-7],[10.5,1e-7],[10.6,1e-7],[10.7,1e-7],[10.8,1e-7],[10.9,1e-7],[11,1e-7],[11.1,0],[11.2,0],[11.3,0],[11.4,0],[11.5,0],[11.6,0],[11.7,0],[11.8,0],[11.9,0],[12,0],[12.1,0],[12.2,0],[12.3,0],[12.4,0],[12.5,0],[12.6,0],[12.7,0],[12.8,0],[12.9,0],[13,0],[13.1,0],[13.2,0],[13.3,0],[13.4,0],[13.5,0],[13.6,0],[13.7,0],[13.8,0],[13.9,0],[14,0],[14.1,0],[14.2,0],[14.3,0],[14.4,0],[14.5,0],[14.6,0],[14.7,0],[14.8,0],[14.9,0],[15,0]],"c":"force4","w":2.4},{"t":"plot","o":[90,250],"sx":40,"sy":200,"pts":[[0,1],[0.1,0.9848756],[0.2,0.96998],[0.3,0.9553096],[0.4,0.9408612],[0.5,0.9266312],[0.6,0.9126165],[0.7,0.8988138],[0.8,0.8852198],[0.9,0.8718314],[1,0.8586455],[1.1,0.845659],[1.2,0.8328689],[1.3,0.8202723],[1.4,0.8078662],[1.5,0.7956477],[1.6,0.783614],[1.7,0.7717624],[1.8,0.7600899],[1.9,0.7485941],[2,0.737272],[2.1,0.7261213],[2.2,0.7151391],[2.3,0.7043231],[2.4,0.6936706],[2.5,0.6831793],[2.6,0.6728466],[2.7,0.6626703],[2.8,0.6526478],[2.9,0.6427769],[3,0.6330553],[3.1,0.6234807],[3.2,0.614051],[3.3,0.6047638],[3.4,0.5956171],[3.5,0.5866088],[3.6,0.5777367],[3.7,0.5689988],[3.8,0.5603931],[3.9,0.5519175],[4,0.5435701],[4.1,0.5353489],[4.2,0.5272521],[4.3,0.5192777],[4.4,0.511424],[4.5,0.503689],[4.6,0.496071],[4.7,0.4885682],[4.8,0.481179],[4.9,0.4739014],[5,0.466734],[5.1,0.4596749],[5.2,0.4527226],[5.3,0.4458755],[5.4,0.4391319],[5.5,0.4324903],[5.6,0.4259491],[5.7,0.4195069],[5.8,0.4131621],[5.9,0.4069133],[6,0.400759],[6.1,0.3946978],[6.2,0.3887282],[6.3,0.3828489],[6.4,0.3770586],[6.5,0.3713558],[6.6,0.3657393],[6.7,0.3602077],[6.8,0.3547598],[6.9,0.3493943],[7,0.3441099],[7.1,0.3389054],[7.2,0.3337797],[7.3,0.3287315],[7.4,0.3237596],[7.5,0.318863],[7.6,0.3140404],[7.7,0.3092907],[7.8,0.3046129],[7.9,0.3000058],[8,0.2954684],[8.1,0.2909996],[8.2,0.2865984],[8.3,0.2822638],[8.4,0.2779947],[8.5,0.2737903],[8.6,0.2696493],[8.7,0.2655711],[8.8,0.2615545],[8.9,0.2575986],[9,0.2537026],[9.1,0.2498655],[9.2,0.2460864],[9.3,0.2423645],[9.4,0.2386989],[9.5,0.2350888],[9.6,0.2315332],[9.7,0.2280314],[9.8,0.2245826],[9.9,0.2211859],[10,0.2178406],[10.1,0.2145459],[10.2,0.211301],[10.3,0.2081052],[10.4,0.2049578],[10.5,0.2018579],[10.6,0.1988049],[10.7,0.1957981],[10.8,0.1928368],[10.9,0.1899203],[11,0.1870478],[11.1,0.1842189],[11.2,0.1814327],[11.3,0.1786886],[11.4,0.175986],[11.5,0.1733244],[11.6,0.1707029],[11.7,0.1681212],[11.8,0.1655784],[11.9,0.1630742],[12,0.1606078],[12.1,0.1581787],[12.2,0.1557863],[12.3,0.1534302],[12.4,0.1511096],[12.5,0.1488242],[12.6,0.1465733],[12.7,0.1443565],[12.8,0.1421732],[12.9,0.1400229],[13,0.1379051],[13.1,0.1358194],[13.2,0.1337652],[13.3,0.1317421],[13.4,0.1297496],[13.5,0.1277872],[13.6,0.1258545],[13.7,0.123951],[13.8,0.1220764],[13.9,0.12023],[14,0.1184116],[14.1,0.1166207],[14.2,0.1148569],[14.3,0.1131198],[14.4,0.1114089],[14.5,0.1097239],[14.6,0.1080644],[14.7,0.10643],[14.8,0.1048203],[14.9,0.103235],[15,0.1016736]],"c":"force2","w":2.4},{"t":"text","p":[130,190],"s":"without dilation","c":"force4","size":10,"a":"start"},{"t":"text","p":[414,180.9],"s":"with γ ≈ 10","c":"force2","size":10,"a":"start"},{"t":"circle","p":[690,229.7,5],"c":"accent"},{"t":"text","p":[684,219.7],"s":"about 10 %","c":"accent","size":10,"a":"end"}]}
---
Fraction of surviving muons as a function of the distance covered in the atmosphere, for muons at $0.995\,c$ with a proper mean lifetime of $2.2$ μs. Without time dilation the fraction collapses after a few hundred metres; with dilation, $\gamma\approx10$, about one muon in ten survives $15$ km of atmosphere.
:::

## The Lorentz transformations {#lorentz}

To connect the coordinates of an event in two inertial frames, $S$ and $S'$, with $S'$ moving at velocity $v$ along the $x$ axis, Galileo’s physics used $x'=x-vt$ and $t'=t$. The transformations compatible with the two postulates are instead those that Hendrik Lorentz had found while studying Maxwell’s equations, and that Einstein reinterpreted.

::: legge Lorentz transformations
$$\begin{aligned}x'&=\gamma\,(x-vt),\\ t'&=\gamma\left(t-\frac{vx}{c^2}\right),\\ y'&=y,\qquad z'=z.\end{aligned}$$
:::

For velocities small compared with $c$, $\gamma\approx1$ and the term $vx/c^2$ is negligible: the Galilean transformations are recovered. The term $vx/c^2$ in the transformation of time is the relativity of simultaneity: events with the same $t$ but different $x$ have different times in $S'$. Time dilation and length contraction are also derived from the transformation.

The **Minkowski diagram** represents events in a plane with time, multiplied by $c$, on the vertical axis and space on the horizontal one, as in figure 4. Light follows lines at $45°$; the axes of the frame $S'$ appear inclined towards the light line, and the straight lines parallel to the $x'$ axis, which join events simultaneous for $S'$, are inclined with respect to those of $S$. What stays equal for all observers is the **interval** $(c\Delta t)^2-(\Delta x)^2$: it is the distance of spacetime, and its sign distinguishes the events that can influence each other from those that cannot.

::: figura minkowski
{"w":760,"h":285,"items":[{"t":"arrow","p":[120,260,640,260],"c":"ax","w":1.6,"head":8},{"t":"text","p":[642,264],"s":"x","c":"ax","size":12,"a":"start"},{"t":"arrow","p":[380,260,380,20],"c":"ax","w":1.6,"head":8},{"t":"text","p":[386,24],"s":"ct","c":"ax","size":12,"a":"start"},{"t":"line","p":[380,260,610,30],"c":"force","w":1.6,"dash":true},{"t":"line","p":[380,260,150,30],"c":"force","w":1.6,"dash":true},{"t":"text","p":[580,40],"s":"light","c":"force","size":10,"a":"start"},{"t":"arrow","p":[380,260,495,30],"c":"force2","w":2,"head":8},{"t":"text","p":[501,34],"s":"ct'","c":"force2","size":12,"a":"start"},{"t":"arrow","p":[380,260,630,135],"c":"force2","w":2,"head":8},{"t":"text","p":[634,135],"s":"x'","c":"force2","size":12,"a":"start"},{"t":"circle","p":[230,140,5],"c":"accent"},{"t":"text","p":[230,128],"s":"A","c":"accent","size":12},{"t":"circle","p":[530,140,5],"c":"accent"},{"t":"text","p":[530,128],"s":"B","c":"accent","size":12},{"t":"line","p":[180,140,580,140],"c":"muted","w":1.2,"dash":true},{"t":"text","p":[175,144],"s":"simultaneous in S","c":"muted","size":10,"a":"end"},{"t":"line","p":[170,170,290,110],"c":"force2","w":1.2,"dash":true},{"t":"line","p":[470,170,590,110],"c":"force2","w":1.2,"dash":true},{"t":"text","p":[595,100],"s":"simultaneous in S’","c":"force2","size":10,"a":"start"}]}
---
Minkowski diagram. The axes $ct$ and $x$ belong to the frame $S$; the axes $ct'$ and $x'$, inclined symmetrically towards the light line, to the frame $S'$ moving at $0.5\,c$. The lines at $45°$ are light rays, the same for both; the two events A and B, simultaneous in $S$, are not simultaneous in $S'$.
:::

## The composition of velocities {#velocita}

If a spaceship moves away from the Earth at $0.8\,c$ and launches a probe forwards at $0.8\,c$ with respect to itself, the probe does not travel at $1.6\,c$ with respect to the Earth. The relativistic rule is derived from the Lorentz transformations.

::: legge Relativistic composition of velocities
If a body has velocity $u'$ along $x$ in the frame $S'$, which moves at velocity $v$ with respect to $S$, its velocity in $S$ is
$$u=\frac{u'+v}{1+u'v/c^2}.$$
:::

With $u'=v=0.8\,c$ we obtain $u=1.6\,c/1.64$, about $0.976\,c$. Composing velocities below $c$ always gives a velocity below $c$, and if $u'=c$ we obtain $u=c$ for any $v$: this is the second postulate. For small velocities the denominator is almost $1$ and Galileo’s sum is recovered.

## The relativistic Doppler effect {#doppler}

For sound, the Doppler effect depends on the motion of the source and of the observer with respect to the air. For light there is no medium, and only the relative velocity counts. Combining the classical effect with the time dilation of the source gives a formula that depends only on $\beta$.

::: legge Relativistic Doppler effect
A source that emits at frequency $f_0$ and moves away from the observer with velocity $v=\beta c$ along the line of sight is received at the frequency
$$f=f_0\sqrt{\frac{1-\beta}{1+\beta}}.$$
If the source approaches, $\beta$ changes sign. The **redshift** is measured by $z=(\lambda-\lambda_0)/\lambda_0$, and $1+z=\sqrt{(1+\beta)/(1-\beta)}$.
:::

For small velocities $z\approx\beta$, the formula used in the chapter [Diffraction and resolving power](unit:physics-29) for the radial velocities of stars. At large velocities the two formulas separate, as figure 5 shows: a source moving away at $0.5\,c$ has $z\approx0.73$, while the approximate formula would give $0.5$. There is also a **transverse** Doppler effect, absent from classical physics: a source that moves perpendicularly to the line of sight appears redshifted by the factor $\gamma$, through time dilation alone. Herbert Ives and George Stilwell measured it in 1938 with beams of fast hydrogen ions.

::: figura doppler
{"w":760,"h":285,"items":[{"t":"axes","o":[90,250],"x":[660,"β = v/c"],"y":[225,"z"],"sx":600,"sy":50,"xt":[[0,"0"],[0.25,"0.25"],[0.5,"0.5"],[0.75,"0.75"]],"yt":[[0,"0"],[1,"1"],[2,"2"],[3,"3"],[4,"4"]]},{"t":"plot","o":[90,250],"sx":600,"sy":50,"pts":[[0,0],[0.005,0.0050126],[0.01,0.0100505],[0.015,0.0151142],[0.02,0.0202041],[0.025,0.0253205],[0.03,0.0304638],[0.035,0.0356345],[0.04,0.040833],[0.045,0.0460597],[0.05,0.051315],[0.055,0.0565993],[0.06,0.0619132],[0.065,0.067257],[0.07,0.0726312],[0.075,0.0780363],[0.08,0.0834727],[0.085,0.0889409],[0.09,0.0944415],[0.095,0.0999749],[0.1,0.1055416],[0.105,0.1111421],[0.11,0.1167771],[0.115,0.1224469],[0.12,0.1281521],[0.125,0.1338934],[0.13,0.1396713],[0.135,0.1454862],[0.14,0.151339],[0.145,0.15723],[0.15,0.16316],[0.155,0.1691296],[0.16,0.1751393],[0.165,0.1811899],[0.17,0.187282],[0.175,0.1934163],[0.18,0.1995934],[0.185,0.2058141],[0.19,0.2120791],[0.195,0.2183891],[0.2,0.2247449],[0.205,0.2311471],[0.21,0.2375967],[0.215,0.2440943],[0.22,0.2506409],[0.225,0.2572371],[0.23,0.2638839],[0.235,0.2705822],[0.24,0.2773327],[0.245,0.2841365],[0.25,0.2909944],[0.255,0.2979075],[0.26,0.3048765],[0.265,0.3119026],[0.27,0.3189867],[0.275,0.32613],[0.28,0.3333333],[0.285,0.3405979],[0.29,0.3479249],[0.295,0.3553153],[0.3,0.3627703],[0.305,0.3702912],[0.31,0.3778791],[0.315,0.3855353],[0.32,0.3932611],[0.325,0.4010578],[0.33,0.4089268],[0.335,0.4168694],[0.34,0.424887],[0.345,0.4329812],[0.35,0.4411534],[0.355,0.4494051],[0.36,0.457738],[0.365,0.4661536],[0.37,0.4746536],[0.375,0.4832397],[0.38,0.4919137],[0.385,0.5006774],[0.39,0.5095326],[0.395,0.5184812],[0.4,0.5275252],[0.405,0.5366667],[0.41,0.5459077],[0.415,0.5552503],[0.42,0.5646967],[0.425,0.5742493],[0.43,0.5839103],[0.435,0.5936822],[0.44,0.6035675],[0.445,0.6135686],[0.45,0.6236883],[0.455,0.6339292],[0.46,0.6442943],[0.465,0.6547863],[0.47,0.6654083],[0.475,0.6761634],[0.48,0.6870548],[0.485,0.6980857],[0.49,0.7092597],[0.495,0.7205801],[0.5,0.7320508],[0.505,0.7436754],[0.51,0.755458],[0.515,0.7674024],[0.52,0.779513],[0.525,0.7917942],[0.53,0.8042503],[0.535,0.8168861],[0.54,0.8297066],[0.545,0.8427166],[0.55,0.8559215],[0.555,0.8693266],[0.56,0.8829377],[0.565,0.8967607],[0.57,0.9108016],[0.575,0.9250668],[0.58,0.939563],[0.585,0.9542971],[0.59,0.9692762],[0.595,0.9845079],[0.6,1],[0.605,1.0157607],[0.61,1.0317985],[0.615,1.0481224],[0.62,1.0647416],[0.625,1.081666],[0.63,1.0989058],[0.635,1.1164716],[0.64,1.1343747],[0.645,1.152627],[0.65,1.1712406],[0.655,1.1902286],[0.66,1.2096047],[0.665,1.2293832],[0.67,1.2495791],[0.675,1.2702084],[0.68,1.2912878],[0.685,1.3128351],[0.69,1.3348689],[0.695,1.357409],[0.7,1.3804761],[0.705,1.4040926],[0.71,1.4282816],[0.715,1.4530683],[0.72,1.4784788],[0.725,1.5045413],[0.73,1.5312857],[0.735,1.5587438],[0.74,1.5869495],[0.745,1.6159391],[0.75,1.6457513],[0.755,1.6764277],[0.76,1.7080128],[0.765,1.7405544],[0.77,1.7741039],[0.775,1.8087166],[0.78,1.8444523],[0.785,1.8813756],[0.79,1.9195564],[0.795,1.9590704],[0.8,2],[0.805,2.0424349],[0.81,2.086473],[0.815,2.1322214],[0.82,2.1797973],[0.825,2.2293299],[0.83,2.2809611],[0.835,2.3348481],[0.84,2.391165],[0.845,2.4501052],[0.85,2.5118846],[0.855,2.5767448],[0.86,2.6449574],[0.865,2.7168286],[0.87,2.7927055],[0.875,2.8729833],[0.88,2.958114],[0.885,3.0486176],[0.89,3.1450957],[0.895,3.2482489],[0.9,3.3588989],[0.905,3.4780165],[0.91,3.6067583],[0.915,3.7465157],[0.92,3.8989795],[0.925,4.0662281],[0.93,4.2508503]],"c":"force2","w":2.6},{"t":"plot","o":[90,250],"sx":600,"sy":50,"pts":[[0,0],[0.95,0.95]],"c":"force","w":2,"dash":true},{"t":"text","p":[562,150],"s":"relativistic","c":"force2","size":10,"a":"end"},{"t":"text","p":[606,219.5],"s":"z ≈ β","c":"force","size":10,"a":"start"},{"t":"circle","p":[390,213.4,5],"c":"accent"},{"t":"text","p":[380,205.4],"s":"z = 0.73","c":"accent","size":10,"a":"end"}]}
---
Redshift $z$ of a source moving away, as a function of $\beta$: relativistic formula and approximation $z\approx\beta$. The two curves coincide at low velocities; close to $c$ the relativistic shift grows without limit.
:::

The most distant quasars have redshifts above $7$. For distant galaxies, however, the shift comes from a phenomenon different from motion through space, namely the expansion of the universe, which stretches the wavelengths during the journey of the light, as we shall see in the chapter on the Big Bang. The relativistic formula holds for sources moving through space, such as close binary stars, the jets of active galaxies and the gas falling into black holes.

## Momentum and energy {#energia}

For momentum to be conserved in all inertial frames, its definition must be modified: $\vec p=\gamma m\vec v$. A constant force cannot take a particle beyond $c$, because the momentum grows without limit as $v$ approaches $c$. Energy too changes form.

::: legge Relativistic energy
A particle of mass $m$ and velocity $v$ has total energy and kinetic energy
$$E=\gamma mc^2,\qquad K=(\gamma-1)\,mc^2,$$
and the total energy is linked to the momentum by $E^2=(pc)^2+(mc^2)^2$. At rest the **rest energy** $E_0=mc^2$ remains.
:::

For small velocities $(\gamma-1)\approx\beta^2/2$ and $K=\tfrac12mv^2$ is recovered. For large velocities the relativistic kinetic energy is much greater: an electron at $0.99\,c$ has $K\approx3.1$ MeV, against the $0.25$ MeV of the classical formula. At the LHC the $6.8$ TeV protons have $\gamma\approx7250$ and travel slower than light by less than $3$ m/s. For photons, which have no mass, $E=pc$.

The relation $E_0=mc^2$ states that mass is a form of energy. Every time a system emits energy, its mass decreases by $\Delta E/c^2$. For chemical reactions the difference is too small to be measured; for nuclear reactions it is a few thousandths of the mass, and it is the source of the energy of the stars and of nuclear power stations, as we shall see in the next chapters. The Sun, which emits $3.83\cdot10^{26}$ W, loses as light about $4.3$ million tonnes of mass per second; in $4.6$ billion years it has lost in this way about three ten-thousandths of its mass.

## The twin paradox and interstellar travel {#gemelli}

A twin sister leaves for Proxima Centauri, $4.24$ light years away, at $0.9\,c$, while her brother stays on the Earth. For the brother the outward journey lasts $4.24/0.9$, about $4.7$ years; for the traveller, who measures proper time on her own clock, it lasts $4.7/\gamma$ with $\gamma\approx2.29$, that is, about $2.1$ years. On her return she is more than five years younger than he is. The argument seems symmetrical, because each sees the other moving; the symmetry breaks, however, because only the traveller changes inertial frame when she reverses course, and the two paths through spacetime are different. Hafele and Keating’s clocks and CERN’s muons, which return to the starting point after each round, are real versions of this experiment.

Relativity thus makes possible, in principle, very long journeys in short proper times; the energy required, however, makes them extremely difficult. Taking a one-tonne spacecraft to $0.9\,c$ requires a kinetic energy $(\gamma-1)mc^2$ of about $1.2\cdot10^{20}$ J, almost one fifth of the primary energy consumed every year by the whole of humanity. The Breakthrough Starshot project instead studies probes of a few grams, pushed by lasers on extremely light sails up to about $20$ per cent of $c$: they would reach Proxima Centauri in about twenty-one years, with relativistic effects of a mere two per cent.

## Relativity in orbit: GPS {#gps}

The satellites of the GPS system orbit at an altitude of about $20{,}200$ km, at about $3.87$ km/s, and transmit signals regulated by atomic clocks. A receiver calculates its position from the arrival times of the signals of at least four satellites: an error of one nanosecond in time corresponds to an error of $30$ cm in distance.

According to special relativity the clocks in orbit, which are moving, lose about $7$ μs per day with respect to those on the ground. According to general relativity, which will be touched on in the chapter on the Big Bang, clocks further from the mass of the Earth tick faster, and gain about $46$ μs per day. The net effect is a gain of about $38$ μs per day, which without corrections would produce a position error of more than $10$ km per day. This is why the clocks of the satellites are set before launch to a slightly lower frequency, so that in orbit they tick at the same rate as those on the ground. Relativity has become an engineering correction used every day by billions of phones. The same corrections are applied by the other satellite navigation systems, from the European Galileo to the Russian GLONASS and the Chinese BeiDou.

## Relativistic jets and superluminal motions {#getti}

In 1971 the first very-long-baseline interferometric observations of the quasar 3C 279 showed two components separating with an apparent velocity several times that of light. The phenomenon, called **superluminal motion**, is compatible with relativity, because it comes from an effect of perspective. A plasma jet travelling at velocity $\beta c$ towards the observer, at a small angle $\theta$ to the line of sight, chases the light it has already emitted; the signals emitted at successive instants arrive almost together, and the displacement on the sky seems to take place in a shorter time.

The apparent transverse velocity is $\beta_{\rm app}=\beta\sin\theta/(1-\beta\cos\theta)$, shown in figure 6. The maximum, reached for $\cos\theta=\beta$, is $\gamma\beta$: for a jet at $0.99\,c$ about $7$. The Hubble telescope has measured in the jet of the galaxy M87 apparent velocities of up to about six times that of light, and radio interferometry observes larger ones in many quasars: the jets of active galaxies start from the surroundings of supermassive black holes with Lorentz factors of tens.

::: figura getti
{"w":760,"h":285,"items":[{"t":"axes","o":[90,250],"x":[660,"angle with the line of sight, degrees"],"y":[225,"apparent velocity / c"],"sx":6.2,"sy":28,"xt":[[0,"0"],[30,"30"],[60,"60"]],"yt":[[0,"0"],[2,"2"],[4,"4"],[6,"6"]]},{"t":"plot","o":[90,250],"sx":6.2,"sy":28,"pts":[[0.1,0.0157077],[0.3,0.0471179],[0.5,0.0785119],[0.7,0.1098792],[0.9,0.1412091],[1.1,0.1724909],[1.3,0.2037141],[1.5,0.2348682],[1.7,0.2659427],[1.9,0.2969274],[2.1,0.3278119],[2.3,0.3585862],[2.5,0.3892403],[2.7,0.4197641],[2.9,0.4501481],[3.1,0.4803827],[3.3,0.5104583],[3.5,0.5403658],[3.7,0.5700961],[3.9,0.5996402],[4.1,0.6289895],[4.3,0.6581355],[4.5,0.6870698],[4.7,0.7157844],[4.9,0.7442715],[5.1,0.7725233],[5.3,0.8005326],[5.5,0.8282921],[5.7,0.855795],[5.9,0.8830345],[6.1,0.9100042],[6.3,0.936698],[6.5,0.9631098],[6.7,0.9892342],[6.9,1.0150656],[7.1,1.0405989],[7.3,1.0658292],[7.5,1.0907519],[7.7,1.1153626],[7.9,1.1396573],[8.1,1.163632],[8.3,1.1872831],[8.5,1.2106074],[8.7,1.2336017],[8.9,1.2562633],[9.1,1.2785894],[9.3,1.3005779],[9.5,1.3222266],[9.7,1.3435336],[9.9,1.3644973],[10.1,1.3851164],[10.3,1.4053897],[10.5,1.4253163],[10.7,1.4448953],[10.9,1.4641265],[11.1,1.4830093],[11.3,1.5015438],[11.5,1.5197301],[11.7,1.5375685],[11.9,1.5550594],[12.1,1.5722036],[12.3,1.5890019],[12.5,1.6054552],[12.7,1.6215649],[12.9,1.6373322],[13.1,1.6527587],[13.3,1.667846],[13.5,1.6825959],[13.7,1.6970104],[13.9,1.7110914],[14.1,1.7248412],[14.3,1.7382621],[14.5,1.7513565],[14.7,1.7641269],[14.9,1.7765761],[15.1,1.7887066],[15.3,1.8005213],[15.5,1.8120232],[15.7,1.8232152],[15.9,1.8341004],[16.1,1.844682],[16.3,1.8549631],[16.5,1.864947],[16.7,1.8746371],[16.9,1.8840366],[17.1,1.8931492],[17.3,1.9019781],[17.5,1.910527],[17.7,1.9187994],[17.9,1.9267989],[18.1,1.9345291],[18.3,1.9419935],[18.5,1.949196],[18.7,1.9561401],[18.9,1.9628295],[19.1,1.969268],[19.3,1.9754592],[19.5,1.9814069],[19.7,1.9871147],[19.9,1.9925864],[20.1,1.9978257],[20.3,2.0028362],[20.5,2.0076218],[20.7,2.012186],[20.9,2.0165326],[21.1,2.0206652],[21.3,2.0245874],[21.5,2.0283028],[21.7,2.0318152],[21.9,2.0351279],[22.1,2.0382447],[22.3,2.041169],[22.5,2.0439043],[22.7,2.0464541],[22.9,2.0488219],[23.1,2.0510111],[23.3,2.053025],[23.5,2.054867],[23.7,2.0565404],[23.9,2.0580486],[24.1,2.0593947],[24.3,2.0605819],[24.5,2.0616136],[24.7,2.0624927],[24.9,2.0632224],[25.1,2.0638058],[25.3,2.0642459],[25.5,2.0645457],[25.7,2.0647081],[25.9,2.064736],[26.1,2.0646324],[26.3,2.0644],[26.5,2.0640416],[26.7,2.0635601],[26.9,2.062958],[27.1,2.0622381],[27.3,2.061403],[27.5,2.0604553],[27.7,2.0593976],[27.9,2.0582323],[28.1,2.056962],[28.3,2.055589],[28.5,2.0541157],[28.7,2.0525446],[28.9,2.0508779],[29.1,2.049118],[29.3,2.0472669],[29.5,2.045327],[29.7,2.0433004],[29.9,2.0411893],[30.1,2.0389956],[30.3,2.0367216],[30.5,2.0343691],[30.7,2.0319401],[30.9,2.0294367],[31.1,2.0268606],[31.3,2.0242139],[31.5,2.0214982],[31.7,2.0187155],[31.9,2.0158675],[32.1,2.0129558],[32.3,2.0099823],[32.5,2.0069486],[32.7,2.0038563],[32.9,2.000707],[33.1,1.9975024],[33.3,1.9942439],[33.5,1.990933],[33.7,1.9875713],[33.9,1.9841602],[34.1,1.9807011],[34.3,1.9771955],[34.5,1.9736446],[34.7,1.9700498],[34.9,1.9664125],[35.1,1.9627339],[35.3,1.9590152],[35.5,1.9552578],[35.7,1.9514628],[35.9,1.9476314],[36.1,1.9437648],[36.3,1.939864],[36.5,1.9359302],[36.7,1.9319645],[36.9,1.927968],[37.1,1.9239416],[37.3,1.9198864],[37.5,1.9158034],[37.7,1.9116936],[37.9,1.9075579],[38.1,1.9033972],[38.3,1.8992125],[38.5,1.8950047],[38.7,1.8907745],[38.9,1.886523],[39.1,1.8822508],[39.3,1.8779588],[39.5,1.8736479],[39.7,1.8693187],[39.9,1.8649721],[40.1,1.8606088],[40.3,1.8562295],[40.5,1.851835],[40.7,1.8474258],[40.9,1.8430028],[41.1,1.8385665],[41.3,1.8341176],[41.5,1.8296567],[41.7,1.8251845],[41.9,1.8207016],[42.1,1.8162085],[42.3,1.8117058],[42.5,1.8071941],[42.7,1.802674],[42.9,1.7981459],[43.1,1.7936104],[43.3,1.7890679],[43.5,1.7845191],[43.7,1.7799643],[43.9,1.7754041],[44.1,1.7708389],[44.3,1.7662692],[44.5,1.7616953],[44.7,1.7571178],[44.9,1.752537],[45.1,1.7479534],[45.3,1.7433673],[45.5,1.7387792],[45.7,1.7341894],[45.9,1.7295983],[46.1,1.7250062],[46.3,1.7204135],[46.5,1.7158206],[46.7,1.7112277],[46.9,1.7066352],[47.1,1.7020435],[47.3,1.6974527],[47.5,1.6928633],[47.7,1.6882754],[47.9,1.6836895],[48.1,1.6791057],[48.3,1.6745243],[48.5,1.6699457],[48.7,1.66537],[48.9,1.6607975],[49.1,1.6562284],[49.3,1.6516631],[49.5,1.6471016],[49.7,1.6425442],[49.9,1.6379912],[50.1,1.6334428],[50.3,1.6288991],[50.5,1.6243603],[50.7,1.6198267],[50.9,1.6152985],[51.1,1.6107757],[51.3,1.6062586],[51.5,1.6017474],[51.7,1.5972423],[51.9,1.5927433],[52.1,1.5882507],[52.3,1.5837645],[52.5,1.579285],[52.7,1.5748123],[52.9,1.5703466],[53.1,1.5658879],[53.3,1.5614363],[53.5,1.5569921],[53.7,1.5525554],[53.9,1.5481262],[54.1,1.5437046],[54.3,1.5392909],[54.5,1.534885],[54.7,1.5304871],[54.9,1.5260973],[55.1,1.5217157],[55.3,1.5173424],[55.5,1.5129774],[55.7,1.5086209],[55.9,1.504273],[56.1,1.4999336],[56.3,1.495603],[56.5,1.4912811],[56.7,1.4869681],[56.9,1.482664],[57.1,1.4783688],[57.3,1.4740827],[57.5,1.4698057],[57.7,1.4655379],[57.9,1.4612793],[58.1,1.45703],[58.3,1.4527899],[58.5,1.4485593],[58.7,1.444338],[58.9,1.4401263],[59.1,1.435924],[59.3,1.4317313],[59.5,1.4275482],[59.7,1.4233746],[59.9,1.4192108],[60.1,1.4150566],[60.3,1.4109122],[60.5,1.4067775],[60.7,1.4026525],[60.9,1.3985374],[61.1,1.3944321],[61.3,1.3903366],[61.5,1.3862511],[61.7,1.3821754],[61.9,1.3781096],[62.1,1.3740537],[62.3,1.3700077],[62.5,1.3659718],[62.7,1.3619457],[62.9,1.3579297],[63.1,1.3539236],[63.3,1.3499275],[63.5,1.3459414],[63.7,1.3419654],[63.9,1.3379993],[64.1,1.3340432],[64.3,1.3300972],[64.5,1.3261611],[64.7,1.3222351],[64.9,1.3183191],[65.1,1.3144131],[65.3,1.3105171],[65.5,1.3066311],[65.7,1.3027552],[65.9,1.2988892],[66.1,1.2950332],[66.3,1.2911872],[66.5,1.2873511],[66.7,1.283525],[66.9,1.2797089],[67.1,1.2759028],[67.3,1.2721065],[67.5,1.2683202],[67.7,1.2645438],[67.9,1.2607773],[68.1,1.2570206],[68.3,1.2532739],[68.5,1.249537],[68.7,1.2458099],[68.9,1.2420926],[69.1,1.2383852],[69.3,1.2346875],[69.5,1.2309996],[69.7,1.2273215],[69.9,1.223653],[70.1,1.2199943],[70.3,1.2163453],[70.5,1.2127059],[70.7,1.2090762],[70.9,1.2054562],[71.1,1.2018457],[71.3,1.1982448],[71.5,1.1946535],[71.7,1.1910717],[71.9,1.1874994],[72.1,1.1839367],[72.3,1.1803833],[72.5,1.1768395],[72.7,1.173305],[72.9,1.1697799],[73.1,1.1662642],[73.3,1.1627579],[73.5,1.1592608],[73.7,1.1557731],[73.9,1.1522946],[74.1,1.1488253],[74.3,1.1453653],[74.5,1.1419144],[74.7,1.1384727],[74.9,1.1350401],[75.1,1.1316166],[75.3,1.1282022],[75.5,1.1247969],[75.7,1.1214005],[75.9,1.1180131],[76.1,1.1146347],[76.3,1.1112652],[76.5,1.1079046],[76.7,1.1045529],[76.9,1.10121],[77.1,1.0978759],[77.3,1.0945506],[77.5,1.0912341],[77.7,1.0879262],[77.9,1.0846271],[78.1,1.0813366],[78.3,1.0780548],[78.5,1.0747815],[78.7,1.0715168],[78.9,1.0682607],[79.1,1.065013],[79.3,1.0617739],[79.5,1.0585432],[79.7,1.0553209],[79.9,1.052107],[80.1,1.0489014],[80.3,1.0457042],[80.5,1.0425152],[80.7,1.0393345],[80.9,1.0361621],[81.1,1.0329978],[81.3,1.0298417],[81.5,1.0266938],[81.7,1.0235539],[81.9,1.0204222],[82.1,1.0172984],[82.3,1.0141827],[82.5,1.011075],[82.7,1.0079752],[82.9,1.0048833],[83.1,1.0017993],[83.3,0.9987232],[83.5,0.9956549],[83.7,0.9925944],[83.9,0.9895416],[84.1,0.9864966],[84.3,0.9834592],[84.5,0.9804296],[84.7,0.9774076],[84.9,0.9743932],[85.1,0.9713863],[85.3,0.968387],[85.5,0.9653952],[85.7,0.9624109],[85.9,0.9594341],[86.1,0.9564647],[86.3,0.9535026],[86.5,0.9505479],[86.7,0.9476006],[86.9,0.9446605],[87.1,0.9417277],[87.3,0.9388022],[87.5,0.9358838],[87.7,0.9329726],[87.9,0.9300686],[88.1,0.9271717],[88.3,0.9242818],[88.5,0.9213991],[88.7,0.9185233],[88.9,0.9156545],[89.1,0.9127927],[89.3,0.9099379],[89.5,0.9070899],[89.7,0.9042488],[89.9,0.9014146]],"c":"force","w":2.4},{"t":"circle","p":[250.2,192.2,4],"c":"force"},{"t":"text","p":[258.2,186.2],"s":"β = 0.9, maximum 2.1","c":"force","size":10,"a":"start"},{"t":"plot","o":[90,250],"sx":6.2,"sy":28,"pts":[[0.1,0.1727615],[0.3,0.5176579],[0.5,0.8606826],[0.7,1.2006125],[0.9,1.5362615],[1.1,1.8664936],[1.3,2.1902352],[1.5,2.5064858],[1.7,2.8143271],[1.9,3.1129302],[2.1,3.4015607],[2.3,3.6795828],[2.5,3.94646],[2.7,4.2017557],[2.9,4.4451312],[3.1,4.6763424],[3.3,4.895236],[3.5,5.1017432],[3.7,5.2958747],[3.9,5.477713],[4.1,5.6474061],[4.3,5.8051597],[4.5,5.9512304],[4.7,6.0859181],[4.9,6.2095594],[5.1,6.3225211],[5.3,6.4251936],[5.5,6.5179857],[5.7,6.601319],[5.9,6.6756234],[6.1,6.7413327],[6.3,6.798881],[6.5,6.8486996],[6.7,6.891214],[6.9,6.9268414],[7.1,6.9559893],[7.3,6.9790535],[7.5,6.9964168],[7.7,7.0084483],[7.9,7.0155025],[8.1,7.017919],[8.3,7.0160219],[8.5,7.0101201],[8.7,7.0005071],[8.9,6.9874612],[9.1,6.9712456],[9.3,6.9521092],[9.5,6.9302866],[9.7,6.9059984],[9.9,6.8794524],[10.1,6.8508434],[10.3,6.8203542],[10.5,6.7881558],[10.7,6.7544082],[10.9,6.7192611],[11.1,6.6828538],[11.3,6.6453167],[11.5,6.6067708],[11.7,6.567329],[11.9,6.5270962],[12.1,6.4861697],[12.3,6.4446401],[12.5,6.4025912],[12.7,6.3601007],[12.9,6.3172405],[13.1,6.2740772],[13.3,6.2306723],[13.5,6.1870825],[13.7,6.1433602],[13.9,6.0995536],[14.1,6.0557072],[14.3,6.0118617],[14.5,5.9680547],[14.7,5.9243205],[14.9,5.8806907],[15.1,5.837194],[15.3,5.7938568],[15.5,5.7507031],[15.7,5.7077547],[15.9,5.6650313],[16.1,5.6225511],[16.3,5.5803301],[16.5,5.538383],[16.7,5.4967231],[16.9,5.4553619],[17.1,5.4143101],[17.3,5.3735768],[17.5,5.3331705],[17.7,5.2930981],[17.9,5.253366],[18.1,5.2139797],[18.3,5.1749436],[18.5,5.1362616],[18.7,5.097937],[18.9,5.0599722],[19.1,5.0223693],[19.3,4.9851297],[19.5,4.9482544],[19.7,4.9117437],[19.9,4.875598],[20.1,4.8398167],[20.3,4.8043994],[20.5,4.769345],[20.7,4.7346524],[20.9,4.7003199],[21.1,4.6663459],[21.3,4.6327285],[21.5,4.5994653],[21.7,4.5665541],[21.9,4.5339924],[22.1,4.5017776],[22.3,4.4699068],[22.5,4.4383771],[22.7,4.4071856],[22.9,4.3763291],[23.1,4.3458045],[23.3,4.3156086],[23.5,4.2857379],[23.7,4.2561893],[23.9,4.2269592],[24.1,4.1980442],[24.3,4.1694408],[24.5,4.1411456],[24.7,4.1131551],[24.9,4.0854656],[25.1,4.0580738],[25.3,4.0309759],[25.5,4.0041686],[25.7,3.9776483],[25.9,3.9514114],[26.1,3.9254545],[26.3,3.8997741],[26.5,3.8743666],[26.7,3.8492286],[26.9,3.8243567],[27.1,3.7997475],[27.3,3.7753975],[27.5,3.7513035],[27.7,3.7274621],[27.9,3.7038699],[28.1,3.6805238],[28.3,3.6574204],[28.5,3.6345566],[28.7,3.6119292],[28.9,3.5895351],[29.1,3.5673711],[29.3,3.5454343],[29.5,3.5237214],[29.7,3.5022297],[29.9,3.4809561],[30.1,3.4598976],[30.3,3.4390515],[30.5,3.4184148],[30.7,3.3979847],[30.9,3.3777586],[31.1,3.3577335],[31.3,3.3379069],[31.5,3.3182761],[31.7,3.2988385],[31.9,3.2795914],[32.1,3.2605323],[32.3,3.2416587],[32.5,3.2229681],[32.7,3.2044581],[32.9,3.1861262],[33.1,3.1679702],[33.3,3.1499875],[33.5,3.132176],[33.7,3.1145334],[33.9,3.0970573],[34.1,3.0797457],[34.3,3.0625964],[34.5,3.0456071],[34.7,3.0287758],[34.9,3.0121005],[35.1,2.995579],[35.3,2.9792093],[35.5,2.9629895],[35.7,2.9469176],[35.9,2.9309917],[36.1,2.9152099],[36.3,2.8995703],[36.5,2.8840711],[36.7,2.8687104],[36.9,2.8534865],[37.1,2.8383977],[37.3,2.8234421],[37.5,2.8086181],[37.7,2.793924],[37.9,2.7793582],[38.1,2.764919],[38.3,2.7506048],[38.5,2.736414],[38.7,2.7223452],[38.9,2.7083967],[39.1,2.694567],[39.3,2.6808547],[39.5,2.6672583],[39.7,2.6537763],[39.9,2.6404074],[40.1,2.6271501],[40.3,2.614003],[40.5,2.6009649],[40.7,2.5880343],[40.9,2.57521],[41.1,2.5624906],[41.3,2.549875],[41.5,2.5373617],[41.7,2.5249496],[41.9,2.5126374],[42.1,2.500424],[42.3,2.4883082],[42.5,2.4762888],[42.7,2.4643646],[42.9,2.4525346],[43.1,2.4407975],[43.3,2.4291524],[43.5,2.4175981],[43.7,2.4061335],[43.9,2.3947576],[44.1,2.3834694],[44.3,2.3722678],[44.5,2.3611519],[44.7,2.3501206],[44.9,2.3391729],[45.1,2.328308],[45.3,2.3175248],[45.5,2.3068224],[45.7,2.2961999],[45.9,2.2856564],[46.1,2.2751909],[46.3,2.2648027],[46.5,2.2544908],[46.7,2.2442543],[46.9,2.2340925],[47.1,2.2240044],[47.3,2.2139894],[47.5,2.2040464],[47.7,2.1941748],[47.9,2.1843738],[48.1,2.1746426],[48.3,2.1649803],[48.5,2.1553863],[48.7,2.1458599],[48.9,2.1364002],[49.1,2.1270066],[49.3,2.1176783],[49.5,2.1084146],[49.7,2.0992148],[49.9,2.0900784],[50.1,2.0810044],[50.3,2.0719924],[50.5,2.0630416],[50.7,2.0541514],[50.9,2.0453212],[51.1,2.0365503],[51.3,2.027838],[51.5,2.0191839],[51.7,2.0105872],[51.9,2.0020474],[52.1,1.9935638],[52.3,1.985136],[52.5,1.9767633],[52.7,1.9684451],[52.9,1.9601809],[53.1,1.9519701],[53.3,1.9438123],[53.5,1.9357068],[53.7,1.927653],[53.9,1.9196506],[54.1,1.911699],[54.3,1.9037976],[54.5,1.895946],[54.7,1.8881436],[54.9,1.88039],[55.1,1.8726847],[55.3,1.8650272],[55.5,1.8574169],[55.7,1.8498536],[55.9,1.8423366],[56.1,1.8348656],[56.3,1.8274401],[56.5,1.8200596],[56.7,1.8127237],[56.9,1.805432],[57.1,1.798184],[57.3,1.7909793],[57.5,1.7838176],[57.7,1.7766983],[57.9,1.7696211],[58.1,1.7625856],[58.3,1.7555913],[58.5,1.748638],[58.7,1.7417251],[58.9,1.7348524],[59.1,1.7280194],[59.3,1.7212258],[59.5,1.7144712],[59.7,1.7077551],[59.9,1.7010774],[60.1,1.6944376],[60.3,1.6878353],[60.5,1.6812703],[60.7,1.6747421],[60.9,1.6682504],[61.1,1.6617949],[61.3,1.6553753],[61.5,1.6489913],[61.7,1.6426424],[61.9,1.6363284],[62.1,1.630049],[62.3,1.6238039],[62.5,1.6175927],[62.7,1.6114152],[62.9,1.605271],[63.1,1.5991598],[63.3,1.5930814],[63.5,1.5870354],[63.7,1.5810217],[63.9,1.5750398],[64.1,1.5690895],[64.3,1.5631705],[64.5,1.5572826],[64.7,1.5514255],[64.9,1.5455988],[65.1,1.5398024],[65.3,1.534036],[65.5,1.5282993],[65.7,1.522592],[65.9,1.516914],[66.1,1.5112649],[66.3,1.5056445],[66.5,1.5000526],[66.7,1.4944889],[66.9,1.4889532],[67.1,1.4834451],[67.3,1.4779646],[67.5,1.4725114],[67.7,1.4670852],[67.9,1.4616858],[68.1,1.456313],[68.3,1.4509665],[68.5,1.4456462],[68.7,1.4403518],[68.9,1.4350831],[69.1,1.4298399],[69.3,1.4246219],[69.5,1.4194291],[69.7,1.414261],[69.9,1.4091177],[70.1,1.4039988],[70.3,1.3989042],[70.5,1.3938336],[70.7,1.3887868],[70.9,1.3837638],[71.1,1.3787642],[71.3,1.3737879],[71.5,1.3688347],[71.7,1.3639043],[71.9,1.3589967],[72.1,1.3541117],[72.3,1.349249],[72.5,1.3444085],[72.7,1.33959],[72.9,1.3347933],[73.1,1.3300183],[73.3,1.3252647],[73.5,1.3205325],[73.7,1.3158214],[73.9,1.3111313],[74.1,1.306462],[74.3,1.3018134],[74.5,1.2971853],[74.7,1.2925774],[74.9,1.2879898],[75.1,1.2834221],[75.3,1.2788744],[75.5,1.2743463],[75.7,1.2698378],[75.9,1.2653486],[76.1,1.2608788],[76.3,1.256428],[76.5,1.2519962],[76.7,1.2475832],[76.9,1.2431889],[77.1,1.2388131],[77.3,1.2344557],[77.5,1.2301165],[77.7,1.2257955],[77.9,1.2214924],[78.1,1.2172072],[78.3,1.2129396],[78.5,1.2086897],[78.7,1.2044572],[78.9,1.2002419],[79.1,1.1960439],[79.3,1.1918629],[79.5,1.1876989],[79.7,1.1835516],[79.9,1.179421],[80.1,1.175307],[80.3,1.1712094],[80.5,1.1671281],[80.7,1.163063],[80.9,1.159014],[81.1,1.1549809],[81.3,1.1509637],[81.5,1.1469622],[81.7,1.1429763],[81.9,1.1390059],[82.1,1.1350509],[82.3,1.1311111],[82.5,1.1271865],[82.7,1.123277],[82.9,1.1193824],[83.1,1.1155026],[83.3,1.1116376],[83.5,1.1077872],[83.7,1.1039513],[83.9,1.1001298],[84.1,1.0963226],[84.3,1.0925297],[84.5,1.0887509],[84.7,1.084986],[84.9,1.0812351],[85.1,1.077498],[85.3,1.0737747],[85.5,1.0700649],[85.7,1.0663687],[85.9,1.0626859],[86.1,1.0590165],[86.3,1.0553602],[86.5,1.0517172],[86.7,1.0480872],[86.9,1.0444702],[87.1,1.040866],[87.3,1.0372747],[87.5,1.033696],[87.7,1.03013],[87.9,1.0265765],[88.1,1.0230354],[88.3,1.0195067],[88.5,1.0159903],[88.7,1.0124861],[88.9,1.008994],[89.1,1.0055139],[89.3,1.0020457],[89.5,0.9985894],[89.7,0.9951449],[89.9,0.991712]],"c":"force2","w":2.4},{"t":"circle","p":[140.3,53.5,4],"c":"force2"},{"t":"text","p":[148.3,47.5],"s":"β = 0.99, maximum 7.0","c":"force2","size":10,"a":"start"},{"t":"plot","o":[90,250],"sx":6.2,"sy":28,"pts":[[0,1],[90,1]],"c":"muted","w":1.2,"dash":true},{"t":"text","p":[555,238],"s":"v = c","c":"muted","size":10,"a":"end"}]}
---
Apparent transverse velocity, in units of $c$, of a jet moving at $0.9\,c$ and at $0.99\,c$, as a function of the angle between the jet and the line of sight. For small angles the apparent velocity exceeds $c$; the maximum is $\gamma\beta$, about $2.1$ and $7.0$ in the two cases.
:::

## An experiment: seeing muons in a cloud chamber {#esperienza}

The muons that pass through our bodies at every instant can be seen with a home-made cloud chamber, the instrument with which Carl Anderson and Seth Neddermeyer discovered the muon in 1936.

::: metodo A dry-ice cloud chamber
1. Obtain a transparent plastic or glass container with a flat bottom, a metal plate painted matt black to act as the base, a piece of felt or a sponge to be glued inside the upturned bottom of the container, isopropyl alcohol and a block of dry ice.
2. Work in a well-ventilated room, far from flames: the alcohol is flammable and dry ice, at $-78$ °C, releases carbon dioxide. Handle the dry ice only with thick gloves.
3. Soak the felt in alcohol, rest the inverted container on the metal plate and place the plate on the dry ice. The alcohol vapour descends from the warm felt towards the cold plate and forms a layer of supersaturated vapour near the bottom.
4. Switch off the lights and illuminate the layer from the side with a torch. After a few minutes thin, straight tracks appear, a few centimetres long, which form and vanish within a second: they are mostly muons. The shorter, thicker tracks are alpha particles from natural radioactivity, the thin, twisted ones electrons.
5. Count the straight tracks over a few minutes and estimate the flux per unit area, to be compared with the typical value at sea level, about one muon per square centimetre per minute.
:::

Each straight track is the evidence of a muon born at an altitude of some fifteen kilometres, which has survived thanks to time dilation. A fast charged particle ionises the molecules along its path, and the supersaturated vapour condenses around the ions like the trail of an aeroplane. A cosmic-ray counter taken up a mountain or on an aeroplane shows that the flux grows with altitude: the particles of the shower are absorbed and decay as they come down, and only a fraction reaches sea level.

## Common mistakes {#errori}

::: errore Thinking that time dilation is a defect of clocks
Every process slows down, from atomic clocks to the decay of muons to heartbeats: it is a property of time, which depends on the reference frame in which it is measured.
:::

::: errore Believing that length contraction is a material compression
The object undergoes neither stress nor deformation. In the frame in which it is at rest it keeps its proper length; the smaller length measured by another observer is due to the different way of establishing which ends are simultaneous.
:::

::: errore Adding velocities as in classical mechanics
Close to $c$ Galileo’s sum is wrong. Two velocities of $0.8\,c$ compose to about $0.976\,c$, and no combination of velocities below $c$ exceeds the speed of light.
:::

::: errore Thinking that the superluminal motion of jets violates relativity
The apparent velocity above $c$ is a geometric effect of the arrival times of the light, for fast sources directed almost towards us. The true velocity of the plasma stays below $c$.
:::

::: errore Believing that $E=mc^2$ concerns only nuclear reactions
Every change in the energy of a system changes its mass by $\Delta E/c^2$: even a charged battery weighs more than a flat one and a cup of hot tea more than a cold one, by amounts too small to be measured. In nuclear reactions the change becomes significant.
:::

## Summary {#sintesi}

::: sintesi In short
- The laws of physics are the same in all inertial frames and the speed of light in a vacuum is $c$ for all observers.
- The simultaneity of distant events depends on the reference frame.
- An interval of proper time $\Delta t_0$ appears dilated to $\gamma\Delta t_0$, with $\gamma=1/\sqrt{1-\beta^2}$: cosmic muons reach the ground, and clocks in flight and in orbit run slow.
- A proper length $L_0$ appears contracted to $L_0/\gamma$ in the direction of motion.
- The Lorentz transformations connect the coordinates of two inertial frames; the interval $(c\Delta t)^2-(\Delta x)^2$ is the same for all.
- Velocities compose according to $u=(u'+v)/(1+u'v/c^2)$, without ever exceeding $c$.
- The relativistic Doppler effect gives $1+z=\sqrt{(1+\beta)/(1-\beta)}$; apparent superluminal motions reveal jets with high Lorentz factors.
- Energy and momentum are $\gamma mc^2$ and $\gamma mv$; the rest energy $mc^2$ shows that mass is a form of energy.
- GPS corrects about $38$ μs per day of relativistic effects.
:::

## Glossary {#glossario}

- **Inertial frame**: reference frame in which a body not subject to forces moves in uniform straight-line motion.
- **Postulates of relativity**: principle of relativity and constancy of the speed of light.
- **Simultaneity**: coincidence in time of two events, which for distant events depends on the reference frame.
- **Proper time**: interval between two events measured in the frame in which they take place at the same point.
- **Lorentz factor**: $\gamma=1/\sqrt{1-v^2/c^2}$.
- **Time dilation**: lengthening of the time intervals measured for a moving clock.
- **Proper length**: length of an object measured in the frame in which it is at rest.
- **Length contraction**: shortening of the length of a moving object along the direction of motion.
- **Lorentz transformations**: equations that connect the space and time coordinates of an event in two inertial frames.
- **Minkowski diagram**: graphical representation of events in spacetime.
- **Redshift**: relative increase in the wavelength, $z=(\lambda-\lambda_0)/\lambda_0$.
- **Rest energy**: energy $mc^2$ of a particle at rest.
- **Twin paradox**: difference in age between a traveller who leaves and returns and someone who stays at rest, due to the different paths through spacetime.
- **Spacetime interval**: quantity $(c\Delta t)^2-(\Delta x)^2$ between two events, equal for all inertial observers.
- **Apparent superluminal motion**: apparent transverse velocity above $c$ of relativistic sources directed almost towards the observer.

## Exercises {#esercizi}

::: esercizio The Lorentz factor [base]
Calculate the Lorentz factor for velocities of $0.6\,c$ and $0.8\,c$.
>>> soluzione
With $\beta=0.6$ we have $\gamma=1/\sqrt{1-0.36}=1/0.8=1.25$. With $\beta=0.8$ we have $\gamma=1/\sqrt{0.36}=1/0.6$, about $1.67$.
:::

::: esercizio A fast muon [base]
A muon, with a proper mean lifetime of $2.2$ μs, travels at $0.98\,c$. Calculate the mean lifetime measured from the ground and the distance covered in that time.
>>> soluzione
We have $\gamma=1/\sqrt{1-0.9604}$, about $5.03$, and the mean lifetime is about $11.1$ μs. In that time the muon covers $0.98\cdot3\cdot10^8\cdot1.11\cdot10^{-5}$ m, about $3.2$ km.
:::

::: esercizio A shorter spaceship [base]
A spaceship $100$ m long in its own frame passes the Earth at $0.6\,c$. How long is it for an observer on the Earth?
>>> soluzione
We have $L=L_0/\gamma=100/1.25$ m, that is, $80$ m.
:::

::: esercizio Nanoseconds and kilometres [base]
What distance error corresponds to an error of $1$ ns in GPS times? And to an error of $38$ μs?
>>> soluzione
Light covers $c\Delta t$: in $1$ ns about $0.30$ m, in $38$ μs about $11$ km.
:::

::: esercizio The rest energy of the electron [base]
Calculate the rest energy of the electron in joules and in MeV, with $m_e=9.109\cdot10^{-31}$ kg.
>>> soluzione
We have $E_0=m_ec^2$, that is, $9.109\cdot10^{-31}\cdot(2.998\cdot10^8)^2$ J, about $8.19\cdot10^{-14}$ J. Dividing by $1.602\cdot10^{-13}$ J/MeV gives about $0.511$ MeV.
:::

::: esercizio Two velocities [base]
A spaceship moves away from the Earth at $0.5\,c$ and launches a probe forwards at $0.5\,c$ with respect to itself. Calculate the velocity of the probe with respect to the Earth.
>>> soluzione
We have $u=(0.5+0.5)c/(1+0.25)=0.8\,c$, instead of $1.0\,c$.
:::

::: esercizio Six months on the Space Station [medio]
The International Space Station orbits at about $7.66$ km/s. Considering only special relativity, by how much does an astronaut’s clock run slow after six months, $182.5$ days? Use $\gamma-1\approx\beta^2/2$.
>>> soluzione
We have $\beta=7660/2.998\cdot10^8\approx2.56\cdot10^{-5}$ and $\beta^2/2\approx3.3\cdot10^{-10}$. In $182.5\cdot86{,}400$ s, about $1.58\cdot10^7$ s, the delay is about $5$ ms.
:::

::: esercizio A star around a black hole [medio]
A star in a close orbit around a black hole moves away from us at $0.10\,c$. Calculate the observed wavelength of the $\mathrm{H}\alpha$ line, emitted at $656.3$ nm, with the relativistic formula and with the approximate one $z\approx\beta$.
>>> soluzione
With the relativistic formula $1+z=\sqrt{1.1/0.9}\approx1.1055$ and $\lambda\approx725.6$ nm. With the approximate one $\lambda=656.3\cdot1.1$, about $721.9$ nm: the difference, about $3.6$ nm, is easily measurable.
:::

::: esercizio A relativistic electron [medio]
An electron travels at $0.99\,c$. Calculate the Lorentz factor, the kinetic energy and the momentum in MeV/$c$, and compare the kinetic energy with the classical value.
>>> soluzione
We have $\gamma\approx7.09$, $K=(\gamma-1)\cdot0.511$ MeV, about $3.11$ MeV, and $pc=\gamma\beta mc^2\approx3.59$ MeV. The classical formula would give $\tfrac12\cdot0.511\cdot0.99^2$ MeV, about $0.25$ MeV, more than twelve times less.
:::

::: esercizio The mass that the Sun radiates [medio]
The Sun emits $3.83\cdot10^{26}$ W. Calculate the mass it loses every second and every year in the form of light.
>>> soluzione
We have $\Delta m/\Delta t=L/c^2$, that is, $3.83\cdot10^{26}/(9\cdot10^{16})$ kg/s, about $4.3\cdot10^9$ kg/s. In a year, about $3.16\cdot10^7$ s, this makes about $1.3\cdot10^{17}$ kg.
:::

::: esercizio CERN’s muons [medio]
In CERN’s ring the muons had $\gamma=29.33$ and a proper mean lifetime of $2.197$ μs. Calculate the mean lifetime in the laboratory, the velocity and the number of turns made in that time in a ring $14$ m in diameter.
>>> soluzione
The mean lifetime is $29.33\cdot2.197$ μs, about $64.4$ μs; the velocity $\beta=\sqrt{1-1/\gamma^2}\approx0.99942$. In $64.4$ μs the muons cover about $19.3$ km, that is, about $440$ turns of a ring about $44$ m long.
:::

::: esercizio How slow the protons of the LHC are [medio]
A $6.8$ TeV proton, with rest energy $938.3$ MeV, has $\gamma=E/(mc^2)$. Calculate $\gamma$ and the difference between $c$ and its velocity, using $1-\beta\approx1/(2\gamma^2)$.
>>> soluzione
We have $\gamma=6.8\cdot10^{12}/9.383\cdot10^8$, about $7250$. The difference is $c/(2\gamma^2)\approx3\cdot10^8/(1.05\cdot10^8)$ m/s, about $2.9$ m/s: the speed of a person walking briskly.
:::

::: esercizio The Frisch and Smith experiment [avanzato]
Muons at $0.995\,c$, with a proper mean lifetime of $2.2$ μs, descend by $1907$ m. Out of $568$ muons, how many would survive without time dilation and how many with $\gamma=10$? Frisch and Smith counted $412$: which dilation factor corresponds to this number?
>>> soluzione
The time of flight is $1907/(0.995\cdot3\cdot10^8)$ s, about $6.39$ μs. Without dilation $568\,e^{-6.39/2.2}$ survive, about $31$ muons; with $\gamma=10$ about $568\,e^{-6.39/22}$, that is, about $425$. From the $412$ observed we derive $\gamma=6.39/[2.2\ln(568/412)]$, about $9$. The simple exponential model gives $31$ instead of the $27$ calculated by Frisch and Smith with the measured decay curve.
:::

::: esercizio A superluminal jet [avanzato]
A jet travels at $0.99\,c$ at an angle of $10°$ to the line of sight. Calculate the apparent transverse velocity, the angle that makes it greatest and the maximum value.
>>> soluzione
We have $\beta_{\rm app}=0.99\sin10°/(1-0.99\cos10°)$, about $6.9$. The maximum occurs for $\cos\theta=0.99$, that is, $\theta\approx8.1°$, and is $\gamma\beta\approx7.0$.
:::

::: esercizio The electrical energy of a country [avanzato]
Italy consumes about $300$ TWh of electrical energy every year. What mass corresponds to this energy according to $E=mc^2$?
>>> soluzione
We have $300\cdot10^{12}\cdot3600$ J, that is, $1.08\cdot10^{18}$ J, and $m=E/c^2\approx12$ kg. In nuclear fission power stations about one thousandth of the mass of the fuel is transformed into energy, in chemical combustion a few parts in ten billion.
:::

::: esercizio The most energetic cosmic ray [avanzato]
In 1991 the Fly’s Eye detector recorded a cosmic ray, probably a proton, with an energy of about $3.2\cdot10^{20}$ eV. Calculate its Lorentz factor and the proper time it would take to cross the Galaxy, about $100{,}000$ light years wide.
>>> soluzione
We have $\gamma=3.2\cdot10^{20}/9.383\cdot10^8$, about $3.4\cdot10^{11}$. The journey lasts about $100{,}000$ years for an observer in the Galaxy, and for the proton $10^5\cdot3.16\cdot10^7/3.4\cdot10^{11}$ s, about $9$ s.
:::

## Sources {#fonti}

The text, figures, examples and exercises of this chapter are original. For the choice and order of the topics the main reference is D. Halliday, R. Resnick, J. Walker, *Fundamentals of Physics*, 12th extended edition, Wiley, 2022, modules 37.1 (simultaneity and time dilation), 37.2 (relativity of length), 37.3 (Lorentz transformations), 37.4 (relativity of velocities), 37.5 (Doppler effect for light) and 37.6 (momentum and energy); the astrophysical orientation and the data come from the following primary sources.

1. A. Einstein, *Annalen der Physik* 17, 891 (1905): the electrodynamics of moving bodies; A. A. Michelson, E. W. Morley, *American Journal of Science* 34, 333 (1887): the relative motion of the Earth and the ether; BIPM: the 1983 definition of the metre.
2. D. H. Frisch, J. H. Smith, *American Journal of Physics* 31, 342 (1963): the time dilation of muons; J. Bailey and co-workers, *Nature* 268, 301 (1977): muons in CERN’s storage ring; J. C. Hafele, R. E. Keating, *Science* 177, 166 and 168 (1972): atomic clocks round the world; H. E. Ives, G. R. Stilwell, *Journal of the Optical Society of America* 28, 215 (1938): the transverse Doppler effect.
3. N. Ashby, *Living Reviews in Relativity* 6, 1 (2003): relativity in the GPS system.
4. A. R. Whitney and co-workers, *Science* 173, 225 (1971): the superluminal motion of 3C 279; J. A. Biretta, W. B. Sparks, F. Macchetto, *Astrophysical Journal* 520, 621 (1999): superluminal motions in the jet of M87; E. Bañados and co-workers, *Nature* 553, 473 (2018): a quasar at $z=7.54$.
5. S. Herrmann and co-workers, *Physical Review D* 80, 105011 (2009): a modern version of the Michelson and Morley experiment with rotating optical cavities; Energy Institute, *Statistical Review of World Energy* (2024): world consumption of primary energy; Breakthrough Initiatives, Starshot project.
6. D. J. Bird and co-workers, *Astrophysical Journal* 441, 144 (1995): the cosmic ray of $3.2\cdot10^{20}$ eV; S. H. Neddermeyer, C. D. Anderson, *Physical Review* 51, 884 (1937): the discovery of the muon.

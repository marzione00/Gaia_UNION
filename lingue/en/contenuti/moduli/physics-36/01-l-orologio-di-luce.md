---
id: m01
titolo: The light clock
sottotitolo: School chapter in the colony among the trees, where a cable-car cabin and a clock made of two mirrors are enough to understand Einstein’s two postulates, why two flashes that are simultaneous for a passenger are not so for someone on the ground and by how much time slows down for those who move
tipo: capitolo
livello: base
minuti: 50
luogo: colonia
concetti: postulates of relativity; relativity of simultaneity; time dilation
fonti: Book of the galaxy, chapter “Special relativity”, paragraphs “Before you start”, “Einstein’s postulates”, “The relativity of simultaneity” and “Time dilation”
c-vo: 2*pi*a*1.496e11/(year*86400)/1000
c-dg: (vo*1000/299792458)^2/2
c-dg9: dg*1e9
c-lag: dg*year*86400
c-vrot: 2*pi*R*1000/(dayH*3600)
c-drot: (vrot/299792458)^2/2*86400*1e9
---
## A question under the eclipses {#domanda}

In the school of {{colonia}}, a round hall built around the trunk of a large palm tree, Velio Gherardini gives a lesson every month on the instruments he looks after: the atomic clocks and the satellites of the navigation network. This time he begins with a question from Ivano Calamai, one of the students. During the last eclipse, when one of the two moons covered the star, Ivano worked out that the planet races around the star at about {{vo|1}} kilometres per second. If light travelled in a medium at rest with respect to the star, it ought to seem slower when measured in the direction of the planet’s motion, and faster when measured in the opposite direction. Can the difference be measured?

Velio answers that on Earth someone tried, with great care, and that the result changed the way we think about time.

## The missing wind {#vento}

At the end of the nineteenth century light was regarded as a wave that propagates in an invisible medium, the ether, like sound in air. The Earth, which races around the Sun at about 30 kilometres per second, ought to have felt an ether wind. In 1887 Albert Michelson and Edward Morley looked for it with an interferometer mounted on a slab of stone floating in mercury, so that it could be turned gently. One ray of light travelled along the motion of the Earth, the other at right angles to it; when the instrument was turned, an ether wind would have shifted the interference fringes by about four tenths of a fringe. The shift measured was less than a twentieth, and probably less than a fortieth.

The experiment was repeated in many variants, in different seasons, on mountains and in laboratories, always with the same outcome. Modern versions compare the frequencies of two perpendicular optical cavities mounted on a rotating platform, and have ruled out differences in the speed of light with direction larger than about one part in $10^{17}$. Ivano concludes that on his planet, which travels at a speed similar to the Earth’s, the result would be the same.

## Two postulates {#postulati}

In 1905 Albert Einstein turned the result into a principle and built a theory on two postulates. The first, the **principle of relativity**, states that the laws of physics have the same form in all inertial frames of reference, those in which a free body moves in uniform straight-line motion: no experiment shut inside a cabin that travels without jolts can tell whether the cabin is at rest or in motion. Galileo had already stated it for mechanics; Einstein extended it to electromagnetism and to light. The second postulate states that the **speed of light** in vacuum is $c=299{,}792{,}458$ metres per second for all inertial observers, whatever the motion of the source and of whoever measures it.

The second postulate contradicts everyday experience. A passenger walking forward on a vehicle has, with respect to the ground, the sum of their own speed and that of the vehicle; a ray of light switched on from a moving vehicle, by contrast, travels at $c$ both with respect to the vehicle and with respect to the ground. To reconcile the two postulates, Velio explains, one has to give up the idea that time flows in the same way for everybody. Since then the speed of light has become the foundation of measurement: since 1983 the metre has been the distance travelled by light in vacuum in $1/299{,}792{,}458$ of a second.

## The flash in the cabin {#simultaneita}

To show the first consequence, Velio uses the cable car that links the high platforms of the colony. Imagine a long cabin, travelling at constant speed along the cable, with a light bulb exactly at its centre. When the bulb is switched on, the light runs towards the two end walls. For a passenger, the cabin is at rest, the light travels the same distance both ways at the same speed and reaches the two walls at the same instant. For someone watching from the ground, the light still travels at $c$ both ways, but the rear wall comes to meet it and the front one moves away: the light reaches the rear wall first.

Neither of the two observers is mistaken. Two distant events that are simultaneous in one frame of reference happen, in general, at different instants in a frame that moves with respect to the first. This is the **relativity of simultaneity**. What stays the same for everybody is the coincidence of two events at the same point and the order of two events that can influence each other, that is such that a signal has time to go from one to the other.

::: figura libro-simultaneita
{"w":760,"h":260,"items":[{"t":"rect","p":[40,110,300,70],"c":"muted","r":2},{"t":"circle","p":[190,145,7],"c":"force"},{"t":"arrow","p":[190,145,70,145],"c":"force","w":2,"head":8},{"t":"arrow","p":[190,145,310,145],"c":"force","w":2,"head":8},{"t":"text","p":[40,205],"s":"together","c":"force4","size":10,"a":"start"},{"t":"text","p":[340,205],"s":"together","c":"force2","size":10,"a":"end"},{"t":"text","p":[190,240],"s":"frame of the carriage","c":"ax","size":11},{"t":"rect","p":[410,110,300,70],"c":"muted","r":2},{"t":"circle","p":[560,145,7],"c":"force"},{"t":"arrow","p":[530,95,590,95],"c":"ax","w":1.8,"head":8},{"t":"text","p":[560,86],"s":"v","c":"ax","size":11},{"t":"arrow","p":[560,145,470,145],"c":"force","w":2,"head":8},{"t":"arrow","p":[560,145,660,145],"c":"force","w":2,"head":8},{"t":"line","p":[440,110,440,180],"c":"force4","w":3},{"t":"line","p":[710,110,710,180],"c":"force2","w":3},{"t":"text","p":[440,205],"s":"before","c":"force4","size":10},{"t":"text","p":[710,205],"s":"after","c":"force2","size":10},{"t":"text","p":[560,240],"s":"frame of the rails","c":"ax","size":11},{"t":"line","p":[410,190,710,190],"c":"ax","w":1.2}]}
---
A flash at the centre of a moving carriage. In the frame of the carriage, on the left, the light reaches the two walls at the same instant. In the frame of the rails, on the right, the light travels at the same speed in both directions, but the rear wall moves towards it: the two arrivals take place at different instants.
:::

## The light clock {#orologio}

The second consequence can be seen with the simplest clock imaginable. Two parallel mirrors, at a distance $D$, send a pulse of light back and forth; every round trip is a tick. For someone who sees the clock at rest, the tick lasts $\Delta t_0=2D/c$.

Now the clock travels in the cable-car cabin at speed $v$, parallel to the mirrors. Anyone watching from the ground sees the pulse follow a zigzag path: while the light goes from one mirror to the other, the mirrors move along. In half a tick, lasting $\Delta t/2$, the light travels the hypotenuse of a right-angled triangle, with one leg $D$ and the other $v\Delta t/2$. Since the light travels at $c$ for someone on the ground as well, Pythagoras’ theorem gives

$$\left(\frac{c\,\Delta t}{2}\right)^2=D^2+\left(\frac{v\,\Delta t}{2}\right)^2,$$

and solving

$$\Delta t=\frac{\Delta t_0}{\sqrt{1-v^2/c^2}}=\gamma\,\Delta t_0.$$

The **proper time** $\Delta t_0$ is the interval measured in the frame in which the clock is at rest; anyone who sees the clock moving measures a longer interval, by a factor $\gamma$, the **Lorentz factor**. This is **time dilation**. Velio insists on one point: the argument holds for any clock, because a mechanical clock shut in the same cabin must stay in agreement with the light clock, otherwise the passenger could become aware of the motion by comparing them, against the first postulate. It is time itself that slows down, with all the processes that take place in it.

::: figura libro-gamma
{"w":760,"h":285,"items":[{"t":"axes","o":[90,250],"x":[650,"velocity v/c"],"y":[225,"measured time, μs"],"sx":580,"sy":28,"xt":[[0,"0"],[0.25,"0.25"],[0.5,"0.5"],[0.75,"0.75"]],"yt":[[0,"0"],[2,"2"],[4,"4"],[6,"6"]]},{"t":"plot","o":[90,250],"sx":580,"sy":28,"pts":[[0,1],[0.005,1.0000125],[0.01,1.00005],[0.015,1.0001125],[0.02,1.0002001],[0.025,1.0003126],[0.03,1.0004503],[0.035,1.0006131],[0.04,1.000801],[0.045,1.001014],[0.05,1.0012523],[0.055,1.0015159],[0.06,1.0018049],[0.065,1.0021192],[0.07,1.002459],[0.075,1.0028244],[0.08,1.0032154],[0.085,1.0036322],[0.09,1.0040748],[0.095,1.0045433],[0.1,1.0050378],[0.105,1.0055585],[0.11,1.0061055],[0.115,1.0066788],[0.12,1.0072787],[0.125,1.0079053],[0.13,1.0085586],[0.135,1.009239],[0.14,1.0099465],[0.145,1.0106812],[0.15,1.0114435],[0.155,1.0122334],[0.16,1.0130511],[0.165,1.0138969],[0.17,1.0147709],[0.175,1.0156734],[0.18,1.0166046],[0.185,1.0175647],[0.19,1.0185539],[0.195,1.0195725],[0.2,1.0206207],[0.205,1.0216989],[0.21,1.0228072],[0.215,1.023946],[0.22,1.0251155],[0.225,1.026316],[0.23,1.0275479],[0.235,1.0288115],[0.24,1.0301071],[0.245,1.031435],[0.25,1.0327956],[0.255,1.0341892],[0.26,1.0356163],[0.265,1.0370772],[0.27,1.0385722],[0.275,1.0401019],[0.28,1.0416667],[0.285,1.0432669],[0.29,1.044903],[0.295,1.0465755],[0.3,1.0482848],[0.305,1.0500315],[0.31,1.0518161],[0.315,1.053639],[0.32,1.0555008],[0.325,1.0574021],[0.33,1.0593434],[0.335,1.0613254],[0.34,1.0633485],[0.345,1.0654135],[0.35,1.067521],[0.355,1.0696717],[0.36,1.0718662],[0.365,1.0741052],[0.37,1.0763895],[0.375,1.0787198],[0.38,1.0810969],[0.385,1.0835216],[0.39,1.0859946],[0.395,1.088517],[0.4,1.0910895],[0.405,1.093713],[0.41,1.0963884],[0.415,1.0991168],[0.42,1.1018991],[0.425,1.1047364],[0.43,1.1076296],[0.435,1.1105799],[0.44,1.1135885],[0.445,1.1166565],[0.45,1.119785],[0.455,1.1229754],[0.46,1.126229],[0.465,1.129547],[0.47,1.1329308],[0.475,1.136382],[0.48,1.1399019],[0.485,1.1434921],[0.49,1.1471541],[0.495,1.1508897],[0.5,1.1547005],[0.505,1.1585883],[0.51,1.1625549],[0.515,1.1666023],[0.52,1.1707323],[0.525,1.174947],[0.53,1.1792486],[0.535,1.1836392],[0.54,1.1881211],[0.545,1.1926968],[0.55,1.1973687],[0.555,1.2021393],[0.56,1.2070114],[0.565,1.2119877],[0.57,1.2170711],[0.575,1.2222647],[0.58,1.2275715],[0.585,1.232995],[0.59,1.2385385],[0.595,1.2442056],[0.6,1.25],[0.605,1.2559257],[0.61,1.2619866],[0.615,1.2681872],[0.62,1.2745319],[0.625,1.2810252],[0.63,1.2876722],[0.635,1.294478],[0.64,1.301448],[0.645,1.3085878],[0.65,1.3159034],[0.655,1.323401],[0.66,1.3310872],[0.665,1.3389689],[0.67,1.3470533],[0.675,1.3553483],[0.68,1.3638618],[0.685,1.3726025],[0.69,1.3815792],[0.695,1.3908018],[0.7,1.4002801],[0.705,1.410025],[0.71,1.4200477],[0.715,1.4303605],[0.72,1.440976],[0.725,1.451908],[0.73,1.4631709],[0.735,1.4747803],[0.74,1.4867526],[0.745,1.4991055],[0.75,1.5118579],[0.755,1.52503],[0.76,1.5386436],[0.765,1.552722],[0.77,1.5672903],[0.775,1.5823755],[0.78,1.5980069],[0.785,1.614216],[0.79,1.6310371],[0.795,1.6485072],[0.8,1.6666667],[0.805,1.6855595],[0.81,1.7052337],[0.815,1.7257418],[0.82,1.7471414],[0.825,1.7694958],[0.83,1.7928749],[0.835,1.8173559],[0.84,1.8430245],[0.845,1.8699757],[0.85,1.898316],[0.855,1.9281643],[0.86,1.9596545],[0.865,1.9929376],[0.87,2.0281848],[0.875,2.0655911],[0.88,2.1053798],[0.885,2.1478077],[0.89,2.1931723],[0.895,2.24182],[0.9,2.2941573],[0.905,2.3506648],[0.91,2.4119154],[0.915,2.4785983],[0.92,2.5515518],[0.925,2.6318068],[0.93,2.7206478],[0.935,2.8196996],[0.94,2.9310519],[0.945,3.0574464],[0.95,3.2025631],[0.955,3.3714782],[0.96,3.5714286],[0.965,3.8131571],[0.97,4.1134503],[0.975,4.5003516],[0.98,5.0251891],[0.985,5.7952759],[0.99,7.0888121]],"c":"force2","w":2.4},{"t":"text","p":[123,214],"s":"proper time 1 μs","c":"force2","size":10,"a":"start"},{"t":"plot","o":[90,250],"sx":580,"sy":28,"pts":[[0,2.2],[0.005,2.2000275],[0.01,2.20011],[0.015,2.2002475],[0.02,2.2004401],[0.025,2.2006878],[0.03,2.2009907],[0.035,2.2013487],[0.04,2.2017621],[0.045,2.2022309],[0.05,2.2027552],[0.055,2.2033351],[0.06,2.2039707],[0.065,2.2046623],[0.07,2.2054099],[0.075,2.2062137],[0.08,2.207074],[0.085,2.2079908],[0.09,2.2089645],[0.095,2.2099952],[0.1,2.2110832],[0.105,2.2122287],[0.11,2.213432],[0.115,2.2146934],[0.12,2.2160132],[0.125,2.2173916],[0.13,2.218829],[0.135,2.2203258],[0.14,2.2218822],[0.145,2.2234987],[0.15,2.2251756],[0.155,2.2269134],[0.16,2.2287125],[0.165,2.2305732],[0.17,2.2324961],[0.175,2.2344816],[0.18,2.2365301],[0.185,2.2386423],[0.19,2.2408185],[0.195,2.2430595],[0.2,2.2453656],[0.205,2.2477375],[0.21,2.2501758],[0.215,2.2526811],[0.22,2.255254],[0.225,2.2578952],[0.23,2.2606054],[0.235,2.2633853],[0.24,2.2662355],[0.245,2.2691569],[0.25,2.2721502],[0.255,2.2752163],[0.26,2.2783558],[0.265,2.2815697],[0.27,2.2848589],[0.275,2.2882243],[0.28,2.2916667],[0.285,2.2951871],[0.29,2.2987866],[0.295,2.3024661],[0.3,2.3062266],[0.305,2.3100694],[0.31,2.3139954],[0.315,2.3180058],[0.32,2.3221018],[0.325,2.3262847],[0.33,2.3305555],[0.335,2.3349158],[0.34,2.3393668],[0.345,2.3439098],[0.35,2.3485463],[0.355,2.3532777],[0.36,2.3581055],[0.365,2.3630314],[0.37,2.3680568],[0.375,2.3731835],[0.38,2.3784131],[0.385,2.3837474],[0.39,2.3891882],[0.395,2.3947374],[0.4,2.4003968],[0.405,2.4061685],[0.41,2.4120545],[0.415,2.418057],[0.42,2.424178],[0.425,2.43042],[0.43,2.4367851],[0.435,2.4432759],[0.44,2.4498947],[0.445,2.4566442],[0.45,2.463527],[0.455,2.4705459],[0.46,2.4777037],[0.465,2.4850033],[0.47,2.4924478],[0.475,2.5000404],[0.48,2.5077841],[0.485,2.5156826],[0.49,2.5237391],[0.495,2.5319574],[0.5,2.5403412],[0.505,2.5488943],[0.51,2.5576209],[0.515,2.566525],[0.52,2.575611],[0.525,2.5848834],[0.53,2.5943468],[0.535,2.6040062],[0.54,2.6138665],[0.545,2.623933],[0.55,2.6342111],[0.555,2.6447065],[0.56,2.655425],[0.565,2.6663729],[0.57,2.6775564],[0.575,2.6889823],[0.58,2.7006574],[0.585,2.712589],[0.59,2.7247847],[0.595,2.7372523],[0.6,2.75],[0.605,2.7630365],[0.61,2.7763706],[0.615,2.7900119],[0.62,2.8039701],[0.625,2.8182555],[0.63,2.8328789],[0.635,2.8478517],[0.64,2.8631856],[0.645,2.8788932],[0.65,2.8949875],[0.655,2.9114822],[0.66,2.9283918],[0.665,2.9457315],[0.67,2.9635174],[0.675,2.9817662],[0.68,3.000496],[0.685,3.0197254],[0.69,3.0394743],[0.695,3.0597639],[0.7,3.0806162],[0.705,3.1020549],[0.71,3.124105],[0.715,3.1467931],[0.72,3.1701473],[0.725,3.1941976],[0.73,3.2189761],[0.735,3.2445166],[0.74,3.2708557],[0.745,3.2980321],[0.75,3.3260874],[0.755,3.3550661],[0.76,3.385016],[0.765,3.4159885],[0.77,3.4480387],[0.775,3.4812262],[0.78,3.5156152],[0.785,3.5512753],[0.79,3.5882816],[0.795,3.6267158],[0.8,3.6666667],[0.805,3.7082309],[0.81,3.7515142],[0.815,3.796632],[0.82,3.8437111],[0.825,3.8928908],[0.83,3.9443248],[0.835,3.9981831],[0.84,4.0546538],[0.845,4.1139466],[0.85,4.1762952],[0.855,4.2419615],[0.86,4.3112399],[0.865,4.3844627],[0.87,4.4620065],[0.875,4.5443005],[0.88,4.6318356],[0.885,4.725177],[0.89,4.8249791],[0.895,4.932004],[0.9,5.0471461],[0.905,5.1714626],[0.91,5.3062138],[0.915,5.4529163],[0.92,5.613414],[0.925,5.7899749],[0.93,5.9854252],[0.935,6.203339],[0.94,6.4483142],[0.945,6.7263821],[0.95,7.0456388],[0.955,7.4172521]],"c":"force","w":2.4},{"t":"text","p":[123,180.4],"s":"muon, 2.2 μs","c":"force","size":10,"a":"start"}]}
---
Time interval measured by an observer who sees a clock moving, as a function of the velocity of the clock in units of $c$, for a proper time of $1$ μs and of $2.2$ μs, the mean lifetime of the muon. Up to a few tenths of $c$ the effect is small; close to $c$ the interval grows without limit.
:::

## How large gamma is {#gamma}

At ordinary speeds the effect is minute. For an aeroplane at 250 metres per second, $\gamma-1$ is about $3\times10^{-13}$. For the planet of {{colonia}}, which travels at {{vo|1}} kilometres per second, it is about {{dg9|1}} billionths: a clock carried along with the planet, compared with one at rest with respect to the star, would fall behind by about {{lag|2}} seconds in one of the planet’s years. The rotation of the planet makes its contribution too. A clock on the equator turns with the ground at about {{vrot|0}} metres per second, and compared with one motionless at the centre of the planet it loses about {{drot|0}} nanoseconds a day: a quantity that no wristwatch could ever reveal, and that the atomic clocks of the colony do measure. For an object at half the speed of light $\gamma$ is about 1.15, at $0.9\,c$ about 2.3, at $0.99\,c$ about 7.1, and as the speed approaches $c$ the factor grows without limit.

## The proof from the sky {#muoni}

Ivano asks whether anyone has ever seen time slow down. Velio answers that nature offers a proof every minute. The cosmic rays that strike the upper atmosphere produce particles called **muons**, heavy relatives of the electron, which live on average 2.2 microseconds and then decay. Even at the speed of light, in 2.2 microseconds a muon would travel little more than 600 metres.

In 1963 David Frisch and James Smith measured the phenomenon on Earth. At the top of Mount Washington, in New Hampshire, at an altitude of 1907 metres, they counted in one hour 568 muons with speeds close to $0.99\,c$. Without time dilation, 27 of them should have reached sea level; 412 arrived. For the muons in flight time had passed about nine times more slowly than for the experimenters.

Velio adds that on their planet the proof is harder, because the air is much thicker, and that Ofelia Sperandio, at the Vapa outpost, counts the muons that manage to reach the ground all the same. It will be the subject of another module.

## Summary {#riassunto}

Experiments of the type of that of Michelson and Morley show that the speed of light is the same in all directions, whatever the motion of the laboratory. Special relativity rests on two postulates: the laws of physics are the same in all inertial frames, and the speed of light in vacuum is $c$ for everybody. It follows that the simultaneity of distant events depends on the frame of reference, and that an interval of proper time $\Delta t_0$ is measured as $\gamma\,\Delta t_0$ by anyone who sees the clock in motion, with $\gamma=1/\sqrt{1-v^2/c^2}$. The effect is minute at ordinary speeds and large close to $c$, as the muons of cosmic rays show.

## Check questions {#controllo}

::: esercizio The muon at six tenths [base]
What is $\gamma$ for an object at $0.60\,c$? How long, measured from the ground, is the mean life of 2.2 μs of a muon at that speed?
>>> soluzione
$\gamma=1/\sqrt{1-0.36}=1/0.80=1.25$, and the measured mean life is $1.25\times2.2=2.75$ μs.
:::

::: esercizio The racing planet [medio]
For small speeds $\gamma-1\approx\beta^2/2$. With the orbital speed of the planet, {{vo|1}} km/s, what is $\gamma-1$, and by how much does a clock travelling with the planet fall behind in one of the planet’s years, of {{year|1}} days?
>>> soluzione
$\beta^2/2$ is about {{dg9|1}} billionths; multiplying by the length of the year in seconds one obtains about {{lag|2}} s.
:::

::: esercizio The muons of Mount Washington [avanzato]
Frisch and Smith’s muons took about 6.4 μs to come down 1907 m. Of the 568 counted at the top 412 arrived. Assuming exponential decay with a mean life of $\gamma\times2.2$ μs, what was $\gamma$?
>>> soluzione
$412/568\approx0.725=e^{-6.4/(2.2\gamma)}$; therefore $6.4/(2.2\gamma)\approx0.32$ and $\gamma\approx9$.
:::

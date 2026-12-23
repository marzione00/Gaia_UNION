---
id: m02
titolo: The circle and the spiral
sottotitolo: Field chapter at the Vasol station, where a magnetometer records day and night the variations of the planet’s field and the data of a satellite measure the wind of the star, to understand why a charge in a uniform field turns with a period independent of its velocity, how a component along the field turns the circle into a helix, what magnetic rigidity is and where the planet’s field stops the wind
tipo: capitolo
livello: applica
minuti: 50
luogo: sito:stazione
concetti: cyclotron frequency; Larmor radius; helical motion; magnetic rigidity; stellar wind and magnetosphere
fonti: Book of the galaxy, chapter “Charged particles in magnetic fields”, paragraphs “Circular motion: radius and cyclotron frequency”, “Spirals and magnetic rigidity” and “The solar wind and the magnetosphere”
c-fe: 1.759e11*42e-6/(2*pi)/1e6
c-fp: 9.579e7*42e-6/(2*pi)
c-rl: 1.673e-27*4.2e5/(1.602e-19*2.8e-8)/1e3
c-mp: (2*(2.6e-5)^2/(4*pi*1e-7*35e6*1.673e-27*(4.2e5)^2))^(1/6)
c-mpk: mp*R/1000
c-dh: dayH
---
## The station on the headland {#stazione}

The Vasol station stands on a headland of bare rock, far from the cables and machines of {{colonia}}, which with their currents would disturb the measurements. Ginevra Montaldi takes Leandro Bassetti there on a windless afternoon. In a sunken hut, on a stone pillar, is the magnetometer: three coils wound around cores of magnetic alloy, oriented along three perpendicular directions, which measure the three components of the field with a precision of a tenth of a nanotesla. On the screen runs the record of the planet’s last day, {{dh|1}} hours long. The field is about 42 microteslas and oscillates by a few tens of nanoteslas, following a pattern that repeats every day. Beside it, a second screen receives the data of the satellite that the base keeps outside the magnetosphere, on the line between the planet and the star: the velocity of the stellar wind, its density and the magnetic field that it carries.

## The period that does not change {#periodo}

Ginevra takes up again the circle seen in the classroom. A charge with its velocity perpendicular to a uniform field travels round a circle of radius $r = mv/(|q|B)$. Dividing the length of the circle by the velocity we obtain the duration of one turn:

$$T = \frac{2\pi r}{v} = \frac{2\pi m}{|q|B}.$$

The velocity has disappeared. A faster particle travels round a larger circle, in exact proportion to its velocity, and takes the same time as a slower one. The corresponding frequency,

$$f = \frac{|q|B}{2\pi m},$$

is called the **cyclotron frequency** and depends only on the ratio of charge to mass and on the field. For an electron it is about 28 gigahertz per tesla, for a proton 15.2 megahertz per tesla. Leandro calculates the values in the field of the station: an electron turns about {{fe|2}} million times a second, a proton about {{fp|0}} times. The cyclotron frequency of electrons falls in the medium-wave radio band, and in certain plasmas the turning electrons emit at that very frequency; on Jupiter, where the field near the clouds is some thirty times more intense than Earth’s field, the emission reaches tens of megahertz.

## Large radii and small radii {#raggi}

The Larmor radius, instead, depends on the momentum. Ginevra shows Leandro the data from the satellite: the wind of the star is blowing today at 420 kilometres per second, with about 35 protons per cubic centimetre and a field of 28 nanoteslas. A proton with that velocity, perpendicular to the field, travels round circles of about {{rl|0}} kilometres radius. An electron at the same velocity, with a mass 1836 times smaller, travels round circles of less than a hundred metres. In the field of the station, about fifteen hundred times more intense, the same proton would turn on a circle of about a hundred metres. Leandro observes that the radii are small compared with the distances of the planetary system, and Ginevra draws the main consequence from this: in space charged particles stay tied to the field lines, around which they turn closely, and they can move away from them by only a few Larmor radii.

## The helix {#elica}

A particle that moves obliquely to the field has a velocity that can be split into two parts. The component parallel to the field, $v_\parallel$, stays constant, because the field exerts a force only perpendicularly to itself. The perpendicular component, $v_\perp$, produces the circular motion. The combination of the two motions is a **helix** wound around the field line, like the thread of a screw. The radius of the helix depends only on the perpendicular component,

$$r = \frac{m v_\perp}{|q|B},$$

and the pitch, the distance travelled along the field in one turn, is $p = v_\parallel T$. The angle $\alpha$ between the velocity and the field is called the **pitch angle**: with $\alpha$ close to 90 degrees the helix is almost a circle, with small $\alpha$ it is a very elongated spiral. Leandro draws in his notebook a stretched spring and a compressed spring, and Ginevra approves: the field lines act as rails, and along them the particles slide freely.

::: figura libro-elica
{"w":760,"h":270,"items":[{"t":"arrow","p":[40,150,720,150],"c":"muted","w":1.6,"head":9},{"t":"text","p":[725,154],"s":"B","c":"muted","size":13,"a":"start"},{"t":"poly","pts":[[70,95],[71.8,95.3],[73.7,96.2],[75.5,97.7],[77.3,99.8],[79.2,102.4],[81,105.5],[82.8,109.1],[84.7,113.2],[86.5,117.7],[88.3,122.5],[90.2,127.6],[92,133],[93.8,138.6],[95.7,144.3],[97.5,150],[99.3,155.7],[101.2,161.4],[103,167],[104.8,172.4],[106.7,177.5],[108.5,182.3],[110.3,186.8],[112.2,190.9],[114,194.5],[115.8,197.6],[117.7,200.2],[119.5,202.3],[121.3,203.8],[123.2,204.7],[125,205]],"c":"force2","w":2.2},{"t":"poly","pts":[[125,205],[126.8,204.7],[128.7,203.8],[130.5,202.3],[132.3,200.2],[134.2,197.6],[136,194.5],[137.8,190.9],[139.7,186.8],[141.5,182.3],[143.3,177.5],[145.2,172.4],[147,167],[148.8,161.4],[150.7,155.7],[152.5,150],[154.3,144.3],[156.2,138.6],[158,133],[159.8,127.6],[161.7,122.5],[163.5,117.7],[165.3,113.2],[167.2,109.1],[169,105.5],[170.8,102.4],[172.7,99.8],[174.5,97.7],[176.3,96.2],[178.2,95.3],[180,95]],"c":"muted","w":1.4,"dash":true},{"t":"poly","pts":[[180,95],[181.8,95.3],[183.7,96.2],[185.5,97.7],[187.3,99.8],[189.2,102.4],[191,105.5],[192.8,109.1],[194.7,113.2],[196.5,117.7],[198.3,122.5],[200.2,127.6],[202,133],[203.8,138.6],[205.7,144.3],[207.5,150],[209.3,155.7],[211.2,161.4],[213,167],[214.8,172.4],[216.7,177.5],[218.5,182.3],[220.3,186.8],[222.2,190.9],[224,194.5],[225.8,197.6],[227.7,200.2],[229.5,202.3],[231.3,203.8],[233.2,204.7],[235,205]],"c":"force2","w":2.2},{"t":"poly","pts":[[235,205],[236.8,204.7],[238.7,203.8],[240.5,202.3],[242.3,200.2],[244.2,197.6],[246,194.5],[247.8,190.9],[249.7,186.8],[251.5,182.3],[253.3,177.5],[255.2,172.4],[257,167],[258.8,161.4],[260.7,155.7],[262.5,150],[264.3,144.3],[266.2,138.6],[268,133],[269.8,127.6],[271.7,122.5],[273.5,117.7],[275.3,113.2],[277.2,109.1],[279,105.5],[280.8,102.4],[282.7,99.8],[284.5,97.7],[286.3,96.2],[288.2,95.3],[290,95]],"c":"muted","w":1.4,"dash":true},{"t":"poly","pts":[[290,95],[291.8,95.3],[293.7,96.2],[295.5,97.7],[297.3,99.8],[299.2,102.4],[301,105.5],[302.8,109.1],[304.7,113.2],[306.5,117.7],[308.3,122.5],[310.2,127.6],[312,133],[313.8,138.6],[315.7,144.3],[317.5,150],[319.3,155.7],[321.2,161.4],[323,167],[324.8,172.4],[326.7,177.5],[328.5,182.3],[330.3,186.8],[332.2,190.9],[334,194.5],[335.8,197.6],[337.7,200.2],[339.5,202.3],[341.3,203.8],[343.2,204.7],[345,205]],"c":"force2","w":2.2},{"t":"poly","pts":[[345,205],[346.8,204.7],[348.7,203.8],[350.5,202.3],[352.3,200.2],[354.2,197.6],[356,194.5],[357.8,190.9],[359.7,186.8],[361.5,182.3],[363.3,177.5],[365.2,172.4],[367,167],[368.8,161.4],[370.7,155.7],[372.5,150],[374.3,144.3],[376.2,138.6],[378,133],[379.8,127.6],[381.7,122.5],[383.5,117.7],[385.3,113.2],[387.2,109.1],[389,105.5],[390.8,102.4],[392.7,99.8],[394.5,97.7],[396.3,96.2],[398.2,95.3],[400,95]],"c":"muted","w":1.4,"dash":true},{"t":"poly","pts":[[400,95],[401.8,95.3],[403.7,96.2],[405.5,97.7],[407.3,99.8],[409.2,102.4],[411,105.5],[412.8,109.1],[414.7,113.2],[416.5,117.7],[418.3,122.5],[420.2,127.6],[422,133],[423.8,138.6],[425.7,144.3],[427.5,150],[429.3,155.7],[431.2,161.4],[433,167],[434.8,172.4],[436.7,177.5],[438.5,182.3],[440.3,186.8],[442.2,190.9],[444,194.5],[445.8,197.6],[447.7,200.2],[449.5,202.3],[451.3,203.8],[453.2,204.7],[455,205]],"c":"force2","w":2.2},{"t":"poly","pts":[[455,205],[456.8,204.7],[458.7,203.8],[460.5,202.3],[462.3,200.2],[464.2,197.6],[466,194.5],[467.8,190.9],[469.7,186.8],[471.5,182.3],[473.3,177.5],[475.2,172.4],[477,167],[478.8,161.4],[480.7,155.7],[482.5,150],[484.3,144.3],[486.2,138.6],[488,133],[489.8,127.6],[491.7,122.5],[493.5,117.7],[495.3,113.2],[497.2,109.1],[499,105.5],[500.8,102.4],[502.7,99.8],[504.5,97.7],[506.3,96.2],[508.2,95.3],[510,95]],"c":"muted","w":1.4,"dash":true},{"t":"poly","pts":[[510,95],[511.8,95.3],[513.7,96.2],[515.5,97.7],[517.3,99.8],[519.2,102.4],[521,105.5],[522.8,109.1],[524.7,113.2],[526.5,117.7],[528.3,122.5],[530.2,127.6],[532,133],[533.8,138.6],[535.7,144.3],[537.5,150],[539.3,155.7],[541.2,161.4],[543,167],[544.8,172.4],[546.7,177.5],[548.5,182.3],[550.3,186.8],[552.2,190.9],[554,194.5],[555.8,197.6],[557.7,200.2],[559.5,202.3],[561.3,203.8],[563.2,204.7],[565,205]],"c":"force2","w":2.2},{"t":"poly","pts":[[565,205],[566.8,204.7],[568.7,203.8],[570.5,202.3],[572.3,200.2],[574.2,197.6],[576,194.5],[577.8,190.9],[579.7,186.8],[581.5,182.3],[583.3,177.5],[585.2,172.4],[587,167],[588.8,161.4],[590.7,155.7],[592.5,150],[594.3,144.3],[596.2,138.6],[598,133],[599.8,127.6],[601.7,122.5],[603.5,117.7],[605.3,113.2],[607.2,109.1],[609,105.5],[610.8,102.4],[612.7,99.8],[614.5,97.7],[616.3,96.2],[618.2,95.3],[620,95]],"c":"muted","w":1.4,"dash":true},{"t":"line","p":[70,232,180,232],"c":"ax","w":1.4},{"t":"line","p":[70,226,70,238],"c":"ax","w":1.4},{"t":"line","p":[180,226,180,238],"c":"ax","w":1.4},{"t":"text","p":[125,252],"s":"pitch","c":"ax","size":11},{"t":"line","p":[620,150,620,95],"c":"force","w":1.6},{"t":"text","p":[628,128],"s":"r","c":"force","size":12,"a":"start"},{"t":"text","p":[380,40],"s":"v∥ constant along the field, v⊥ produces the circle","c":"ax","size":11}]}
---
Helical motion of a charge in a uniform magnetic field. The component of the velocity parallel to the field stays constant and carries the charge along the field lines; the perpendicular component produces the circular motion. The pitch of the helix is the distance covered along the field in one cyclotron period.
:::

## Magnetic rigidity {#rigidita}

In space one meets particles of every type, from electrons to iron nuclei, with energies that go from a few electronvolts to billions of billions of electronvolts. To compare them **magnetic rigidity** is used, the ratio of momentum to charge, expressed in volts by multiplying by the speed of light:

$$R = \frac{pc}{|q|}.$$

The Larmor radius is then written $r = R/(cB)$: two particles with the same rigidity follow the same trajectory in any magnetic field, even if they have different masses and charges. A helium nucleus with twice the momentum of a proton and twice the charge curves exactly like the proton. Ginevra writes on the board the value for a proton with a kinetic energy of one gigaelectronvolt, about 1.7 gigavolts, and Leandro calculates its radius in the wind of the star: with 28 nanoteslas, about two hundred thousand kilometres. A radius like that greatly exceeds the size of the planet’s magnetosphere, and cosmic rays of that energy do not follow the field lines as the slow protons of the wind do.

## The wind of the star {#vento}

The wind that the satellite measures is born in the corona of the star, the outer atmosphere at more than a million kelvin, which like the Sun’s corona cannot stay bound to the star and expands into space. In 1958 Eugene Parker predicted this flow for the Sun and showed that it had to become supersonic; in 1962 the Mariner 2 probe measured it directly. The plasma of the wind conducts electricity so well that the particles and the field lines move together, as if the field were frozen into the plasma: the star, as it rotates, winds the lines into a spiral, and the wind drags them as far as the planet. The star of {{pianeta}} is smaller and less luminous than the Sun, and its wind, at the distance of the planet, has velocities similar to those of the solar wind near Earth and a density several times greater, because the planet orbits much closer in.

## Where the wind stops {#magnetopausa}

The planet’s field deflects the wind and hollows out a cavity in space, the **magnetosphere**. Its boundary towards the star, the magnetopause, lies where the pressure of the wind equals the magnetic pressure of the planetary field. The dynamic pressure of the wind is $\rho v^2$, with $\rho$ the mass density; the magnetic pressure is $B^2/(2\mu_0)$. The field of a dipole falls as the cube of the distance, $B = B_0 (R_p/r)^3$, with $B_0$ the field at the magnetic equator on the surface, and at the boundary the currents of the magnetopause roughly double it. Setting the two pressures equal we obtain

$$\frac{r_{\rm mp}}{R_p} = \left(\frac{2B_0^2}{\mu_0\rho v^2}\right)^{1/6}.$$

Ginevra puts in the values of the planet, with $B_0$ of about 26 microteslas at the equator and the data of the satellite, and Leandro obtains about {{mpk|0}} thousand kilometres, equal to {{mp|1}} planetary radii. For Earth the same calculation gives about ten Earth radii. Leandro notes the exponent: to push the magnetopause to half the distance, the pressure of the wind would have to grow sixty-four times. The magnetosphere resists gusts well, and is seriously compressed only in the most violent storms.

## Why the planet keeps its air {#aria}

Inside the magnetopause the protons of the wind, with Larmor radii of some hundreds of kilometres, slide around the magnetosphere following the field lines and rarely reach the atmosphere. Ginevra reminds Leandro of the case of Mars, which lost its global field about four billion years ago: there the solar wind touches the upper atmosphere directly and tears ions from it, and the MAVEN probe, in orbit since 2014, has shown that this escape has helped to thin the Martian atmosphere. The field of {{pianeta}} protects its dense air from a nearby star and from its dense wind. This is why, says Ginevra, the Vasol station watches over the field with the same care with which it watches over the rains.

## Summary {#riassunto}

In a uniform field a charge with perpendicular velocity turns with period $2\pi m/(|q|B)$ and cyclotron frequency $|q|B/(2\pi m)$, independent of the velocity; the Larmor radius $mv/(|q|B)$ grows instead with the momentum. With a parallel component, which stays constant, the motion becomes a helix of radius $mv_\perp/(|q|B)$ and pitch $v_\parallel T$; the angle between velocity and field is the pitch angle. The rigidity $R = pc/|q|$ fixes the trajectory independently of mass and charge, with $r = R/(cB)$. The wind of the star carries a field frozen into the plasma; the magnetopause lies where the pressure $\rho v^2$ equals the magnetic pressure of the dipole, at about {{mp|1}} planetary radii.

## Check questions {#controllo}

::: esercizio The frequency of the proton [base]
What is the cyclotron frequency of a proton in a field of 28 nT? How long does one turn last?
>>> soluzione
$f = 15.2\times10^{6}\times2.8\times10^{-8} \approx 0.43$ Hz, and one turn lasts $1/f \approx 2.3$ s.
:::

::: esercizio The electron’s helix [medio]
An electron at $2.0\times10^{6}$ m/s moves with a pitch angle of 45° in a field of 42 µT. Calculate the radius and the pitch of the helix.
>>> soluzione
$\omega = (e/m_e)B = 1.759\times10^{11}\times4.2\times10^{-5} \approx 7.39\times10^{6}$ rad/s. The radius is $v\sin45°/\omega \approx 1.41\times10^{6}/7.39\times10^{6} \approx 0.19$ m; the period $2\pi/\omega \approx 8.5\times10^{-7}$ s, and the pitch $v\cos45°\,T \approx 1.2$ m.
:::

::: esercizio The magnetopause in a storm [avanzato]
During a storm the wind of the star reaches 750 km/s with 90 protons per cm³. By how much does the dynamic pressure grow compared with today’s values, 420 km/s and 35 protons per cm³, and where does the magnetopause move to?
>>> soluzione
The ratio of the pressures is $(90/35)\times(750/420)^2 \approx 2.57\times3.19 \approx 8.2$. The distance falls as the power $-1/6$ of the pressure: $8.2^{-1/6} \approx 0.70$, and the magnetopause goes down from about {{mp|1}} to about 4.8 planetary radii.
:::

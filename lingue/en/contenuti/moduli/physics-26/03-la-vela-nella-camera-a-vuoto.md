---
id: m03
titolo: The sail in the vacuum chamber
sottotitolo: Field chapter at the Seto outpost, where an engineer tests in a vacuum chamber the samples of the colony’s solar sail, to derive the momentum of light, the pressure on a surface that absorbs, that reflects or that is tilted, the acceleration of a sail and its ratio to the gravity of the star, which around this bright star becomes almost equal to one
tipo: capitolo
livello: approfondisci
minuti: 50
luogo: sito:avamposto
concetti: momentum of light; radiation pressure; solar sails; ratio of light pressure to gravity; intensity and Poynting vector; luminosity of stars
fonti: Book of the galaxy, chapter “Electromagnetic waves and light pressure”, paragraphs “Light pushes: radiation pressure”, “Dust, comets and the ratio between light and gravity” and “Solar sails”
c-wm: flux*1361
c-pa: flux*1361/3e8*1e6
c-pr: 2*flux*1361/3e8*1e6
c-ac: 2*flux*1361/(3e8*0.010)*1000
c-dv: 2*flux*1361/(3e8*0.010)*86400
c-ms: a^3/(year/365.25)^2
c-gs: 5.93e-3*ms/a^2*1000
c-lb: ac/gs
c-sc: 10*lb
c-bd: 0.57*Lstar/ms
c-st: 0.57*Lstar/ms/(2.5*0.5)
---
## The Seto vacuum chamber {#camera}

The Seto outpost, half a day by rover from {{colonia}}, houses the materials laboratory of the colony’s space programme. In its shed there is a cylindrical vacuum chamber, three metres long, in which Tomasz Wiśniewski tests the samples of the solar sail that the yard is preparing: sheets of plastic a few micrometres thick, covered with a layer of aluminium of a tenth of a micrometre that makes them mirrors. A powerful lamp, behind a quartz window, lights the samples hanging from an extremely thin thread, and a laser beam reflected by a small mirror measures how much the thread twists. Benedetta Ruggeri, who has come to watch, asks what is being measured. Tomasz answers: the push of light.

## The momentum of light {#quantita}

An electromagnetic wave that strikes a material sets its charges in motion. The electric field of the wave makes them oscillate along its own direction; the magnetic field, which is perpendicular, acts on those moving charges with the Lorentz force $q\vec v \times \vec B$, which points along the propagation of the wave. Averaged over many oscillations, this force pushes the material in the direction in which the light travels.

The complete calculation, which uses Maxwell’s equations, gives a simple and general result: a wave that carries an energy $U$ also carries a momentum

$$p = \frac{U}{c}.$$

It is the same relation that holds for a photon, whose energy $h\nu$ corresponds to a momentum $h\nu/c$, and that special relativity extends to every particle without mass.

## Absorbing or reflecting {#riflettere}

A beam of intensity $I$ brings to every square metre an energy $I$ per second, and so a momentum $I/c$ per second. If the surface, perpendicular to the beam, absorbs all the light, it receives all that momentum, and the force per unit area, the radiation pressure, is

$$p_{\text{abs}} = \frac{I}{c}.$$

If instead it reflects all of it, the momentum of the light is reversed and the change is double:

$$p_{\text{refl}} = \frac{2I}{c}.$$

With the light of the star at the edge of the planet’s atmosphere, about {{wm|0}} watts per square metre, a black surface receives about {{pa|2}} micropascals and a perfect mirror about {{pr|2}}. In the Seto chamber the lamp gives a similar intensity on a sample of ten square centimetres, and the force to be measured is a few billionths of a newton. This is why the sample hangs from a quartz thread as thin as a hair, which twists by a measurable angle under forces as small as these.

## Slanting light {#obliqua}

A sail is not always perpendicular to the light. If the normal to the sail makes an angle $\theta$ with the direction of the light, two factors come into play. The sail intercepts less light, because its cross-section as seen from the star is reduced by the factor $\cos\theta$. And for a perfect mirror the force is always perpendicular to the sail, because reflection reverses only the component of the momentum along the normal, and that component is reduced by another factor $\cos\theta$. The pressure along the normal therefore becomes

$$p = \frac{2I}{c}\cos^2\theta.$$

At 45 degrees the push is halved, but it is inclined at 45 degrees to the direction of the light. This possibility of directing the force sideways is what makes a sail steerable.

## The colony’s sail {#vela}

The acceleration of a sail depends on a single design figure, the areal density $\sigma$, that is the total mass, sail plus payload, divided by the area of the sail. For a perfectly reflecting sail perpendicular to the light,

$$a = \frac{2I}{c\,\sigma}.$$

The yard’s sail has an overall areal density of ten grams per square metre. At the distance of the planet its acceleration is about {{ac|2}} millimetres per second squared. It seems nothing, but the push lasts as long as the sail stays lit: in one day the speed grows by about {{dv|0}} metres per second, and in a few months by several kilometres per second, without using any propellant.

::: figura libro-vela
{"w":760,"h":300,"items":[{"t":"axes","o":[90,262],"x":[640,"distance from the Sun, AU"],"y":[240,"acceleration, mm/s²"],"sx":110,"sy":46,"xt":[[0,"0"],[1,"1"],[2,"2"],[3,"3"],[4,"4"]],"yt":[[0,"10⁻³"],[1,"10⁻²"],[2,"10⁻¹"],[3,"10⁰"],[4,"10¹"]]},{"t":"plot","o":[90,262],"sx":110,"sy":46,"pts":[[0.3,4.3048549],[0.35,4.1709613],[0.4,4.0549774],[0.45,3.9526724],[0.5,3.8611574],[0.55,3.778372],[0.6,3.7027949],[0.65,3.6332707],[0.7,3.5689013],[0.75,3.5089749],[0.8,3.4529174],[0.85,3.4002596],[0.9,3.3506124],[0.95,3.3036502],[1,3.2590974],[1.05,3.2167188],[1.1,3.176312],[1.15,3.1377017],[1.2,3.1007349],[1.25,3.0652774],[1.3,3.0312107],[1.35,2.9984299],[1.4,2.9668413],[1.45,2.9363614],[1.5,2.9069149],[1.55,2.878434],[1.6,2.8508574],[1.65,2.8241295],[1.7,2.7981996],[1.75,2.7730213],[1.8,2.7485524],[1.85,2.724754],[1.9,2.7015902],[1.95,2.6790282],[2,2.6570374],[2.05,2.6355897],[2.1,2.6146588],[2.15,2.5942205],[2.2,2.5742521],[2.25,2.5547324],[2.3,2.5356417],[2.35,2.5169617],[2.4,2.4986749],[2.45,2.4807652],[2.5,2.4632174],[2.55,2.4460171],[2.6,2.4291507],[2.65,2.4126057],[2.7,2.3963699],[2.75,2.380432],[2.8,2.3647814],[2.85,2.3494077],[2.9,2.3343014],[2.95,2.3194534],[3,2.3048549],[3.05,2.2904977],[3.1,2.276374],[3.15,2.2624763],[3.2,2.2487975],[3.25,2.2353307],[3.3,2.2220695],[3.35,2.2090078],[3.4,2.1961396],[3.45,2.1834592],[3.5,2.1709613],[3.55,2.1586407],[3.6,2.1464924],[3.65,2.1345117],[3.7,2.122694],[3.75,2.1110349],[3.8,2.0995302],[3.85,2.088176],[3.9,2.0769682],[3.95,2.0659032],[4,2.0549774],[4.05,2.0441874],[4.1,2.0335297],[4.15,2.0230012],[4.2,2.0125988],[4.25,2.0023196],[4.3,1.9921605],[4.35,1.9821189],[4.4,1.9721921],[4.45,1.9623774],[4.5,1.9526724],[4.55,1.9430746],[4.6,1.9335818],[4.65,1.9241915],[4.7,1.9149017],[4.75,1.9057102],[4.8,1.8966149],[4.85,1.8876139],[4.9,1.8787053],[4.95,1.869887],[5,1.8611574]],"c":"force","w":2.2},{"t":"text","p":[637.8,168.2],"s":"σ = 5 g/m²","c":"force","size":10,"a":"end"},{"t":"plot","o":[90,262],"sx":110,"sy":46,"pts":[[0.3,4.0038249],[0.35,3.8699313],[0.4,3.7539474],[0.45,3.6516424],[0.5,3.5601274],[0.55,3.477342],[0.6,3.4017649],[0.65,3.3322407],[0.7,3.2678713],[0.75,3.2079449],[0.8,3.1518874],[0.85,3.0992296],[0.9,3.0495824],[0.95,3.0026202],[1,2.9580674],[1.05,2.9156888],[1.1,2.875282],[1.15,2.8366717],[1.2,2.7997049],[1.25,2.7642474],[1.3,2.7301807],[1.35,2.6973999],[1.4,2.6658113],[1.45,2.6353314],[1.5,2.6058849],[1.55,2.577404],[1.6,2.5498275],[1.65,2.5230995],[1.7,2.4971696],[1.75,2.4719913],[1.8,2.4475224],[1.85,2.423724],[1.9,2.4005602],[1.95,2.3779982],[2,2.3560074],[2.05,2.3345597],[2.1,2.3136288],[2.15,2.2931905],[2.2,2.2732221],[2.25,2.2537024],[2.3,2.2346117],[2.35,2.2159317],[2.4,2.1976449],[2.45,2.1797352],[2.5,2.1621874],[2.55,2.1449871],[2.6,2.1281207],[2.65,2.1115757],[2.7,2.0953399],[2.75,2.079402],[2.8,2.0637514],[2.85,2.0483777],[2.9,2.0332714],[2.95,2.0184234],[3,2.0038249],[3.05,1.9894677],[3.1,1.975344],[3.15,1.9614463],[3.2,1.9477675],[3.25,1.9343007],[3.3,1.9210395],[3.35,1.9079778],[3.4,1.8951096],[3.45,1.8824292],[3.5,1.8699313],[3.55,1.8576107],[3.6,1.8454624],[3.65,1.8334817],[3.7,1.821664],[3.75,1.8100049],[3.8,1.7985002],[3.85,1.787146],[3.9,1.7759382],[3.95,1.7648732],[4,1.7539474],[4.05,1.7431574],[4.1,1.7324997],[4.15,1.7219712],[4.2,1.7115688],[4.25,1.7012896],[4.3,1.6911305],[4.35,1.6810889],[4.4,1.6711621],[4.45,1.6613474],[4.5,1.6516424],[4.55,1.6420446],[4.6,1.6325518],[4.65,1.6231615],[4.7,1.6138717],[4.75,1.6046802],[4.8,1.5955849],[4.85,1.5865839],[4.9,1.5776753],[4.95,1.568857],[5,1.5601274]],"c":"force2","w":2.2},{"t":"text","p":[486,193.1],"s":"σ = 10 g/m²","c":"force2","size":10},{"t":"plot","o":[90,262],"sx":110,"sy":46,"pts":[[0.3,3.3048549],[0.35,3.1709613],[0.4,3.0549774],[0.45,2.9526724],[0.5,2.8611574],[0.55,2.778372],[0.6,2.7027949],[0.65,2.6332707],[0.7,2.5689013],[0.75,2.5089749],[0.8,2.4529174],[0.85,2.4002596],[0.9,2.3506124],[0.95,2.3036502],[1,2.2590974],[1.05,2.2167188],[1.1,2.176312],[1.15,2.1377017],[1.2,2.1007349],[1.25,2.0652774],[1.3,2.0312107],[1.35,1.9984299],[1.4,1.9668413],[1.45,1.9363614],[1.5,1.9069149],[1.55,1.878434],[1.6,1.8508574],[1.65,1.8241295],[1.7,1.7981996],[1.75,1.7730213],[1.8,1.7485524],[1.85,1.724754],[1.9,1.7015902],[1.95,1.6790282],[2,1.6570374],[2.05,1.6355897],[2.1,1.6146588],[2.15,1.5942205],[2.2,1.5742521],[2.25,1.5547324],[2.3,1.5356417],[2.35,1.5169617],[2.4,1.4986749],[2.45,1.4807652],[2.5,1.4632174],[2.55,1.4460171],[2.6,1.4291507],[2.65,1.4126057],[2.7,1.3963699],[2.75,1.380432],[2.8,1.3647814],[2.85,1.3494077],[2.9,1.3343014],[2.95,1.3194534],[3,1.3048549],[3.05,1.2904977],[3.1,1.276374],[3.15,1.2624763],[3.2,1.2487975],[3.25,1.2353307],[3.3,1.2220695],[3.35,1.2090078],[3.4,1.1961396],[3.45,1.1834592],[3.5,1.1709613],[3.55,1.1586407],[3.6,1.1464924],[3.65,1.1345117],[3.7,1.122694],[3.75,1.1110349],[3.8,1.0995302],[3.85,1.088176],[3.9,1.0769682],[3.95,1.0659032],[4,1.0549774],[4.05,1.0441874],[4.1,1.0335297],[4.15,1.0230012],[4.2,1.0125988],[4.25,1.0023196],[4.3,0.9921605],[4.35,0.9821189],[4.4,0.9721921],[4.45,0.9623774],[4.5,0.9526724],[4.55,0.9430746],[4.6,0.9335818],[4.65,0.9241915],[4.7,0.9149017],[4.75,0.9057102],[4.8,0.8966149],[4.85,0.8876139],[4.9,0.8787053],[4.95,0.869887],[5,0.8611574]],"c":"force4","w":2.2},{"t":"text","p":[637.8,214.2],"s":"σ = 50 g/m²","c":"force4","size":10,"a":"end"},{"t":"circle","p":[200,236.7,5],"c":"accent"},{"t":"text","p":[210,240.7],"s":"IKAROS, measured thrust","c":"accent","size":10,"a":"start"}]}
---
Acceleration of an ideal sail, perfectly reflecting and perpendicular to the light, as a function of the distance from the Sun for areal densities of $5$, $10$ and $50$ g/m². The scale is logarithmic. The model in the lab of the unit calculates the same curve.
:::

## Lighter than gravity {#leggerezza}

Tomasz shows Benedetta the calculation that makes this project special. The gravity of the star also falls with the square of the distance, exactly like the flux of light. The ratio between the push of light and the attraction of the star, which designers call the lightness number, is therefore the same at every distance and depends only on the sail and on the star: it is proportional to the ratio between the luminosity and the mass of the star, and inversely proportional to the areal density.

The mass of the star is obtained from the orbit of the planet with Kepler’s third law: with the semi-major axis in astronomical units and the period in years, $M = a^3/T^2$ solar masses, that is about {{ms|2}} solar masses. At the distance of the planet the star attracts every kilogram with a force that produces an acceleration of about {{gs|2}} millimetres per second squared. The lightness number of the colony’s sail is therefore about {{lb|2}}.

Around the Sun the same sail would have a lightness number of about 0.15, because for every kilogram of its mass the Sun emits almost six times less light than this star. Here the sail is almost in balance with gravity: with an areal density of about {{sc|1}} grams per square metre the ratio would become one, and a sail facing the star would stay suspended in the vacuum, neither attracted nor repelled.

## Dust as a sail {#polvere}

The same calculation holds for a grain of dust, which is a minute, solid sail. For a spherical grain of radius $s$ and density $\rho$ the cross-section grows as $s^2$ and the mass as $s^3$, and so the ratio between the push of light and gravity grows as $1/(\rho s)$: the smallest grains are the lightest. Around the Sun, with $\rho$ in grams per cubic centimetre and $s$ in micrometres, the ratio is about $0.57/(\rho s)$; around this star, because of its ratio between luminosity and mass, it is about {{bd|1}}$/(\rho s)$.

A grain that comes away from a body in a circular orbit becomes unbound when the ratio exceeds one half. For a grain of rock, with a density of 2.5 grams per cubic centimetre, the threshold falls around the Sun at a radius of about half a micrometre, around this star at about {{st|1}} micrometres. The planet’s star sweeps away into interstellar space a much coarser dust than the Sun manages to expel, and Chidinma expects the zodiacal light, the glow of the dust between the planets, to be fainter here than on Earth.

## Tacking with light {#virare}

A sail is unable to head straight for the star, and yet it can change its own orbit both ways. If the sail is tilted so that the push has a component in the direction of the orbital motion, it gains energy and climbs towards more distant orbits; if it is tilted so that the component is opposite to the motion, it loses energy and goes down towards the star. It is the same strategy used in 2019 by the small satellite LightSail 2, which in orbit round Earth turned its sail towards the Sun in one half of the orbit and edge-on in the other, and raised the highest point of its orbit by about one thousand seven hundred metres in four days.

## Real sails {#vere}

The first solar sail to fly between the planets was IKAROS, of the Japanese space agency, launched in May 2010 towards Venus, with a square sail fourteen metres on a side. The tracking of the probe measured a push of a little more than one millinewton, equal to the one expected. The probe had a mass of about three hundred kilograms, and its overall areal density was much higher than that of a sail for fast travel: the purpose of IKAROS was to demonstrate the principle.

Benedetta observes that the sample in the chamber hardly twists at all, and asks how anyone can be sure that it is pushed by light rather than by the residual gas heated by the lamp. Tomasz answers that it is the problem that tormented the first experimenters, and that this is why the chamber is emptied to a pressure billions of times lower than that of the planet’s air.

## Summary {#riassunto}

A wave that carries an energy $U$ carries a momentum $U/c$. A surface perpendicular to a beam of intensity $I$ receives a pressure $I/c$ if it absorbs and $2I/c$ if it reflects; for a mirror tilted by $\theta$ the pressure is $(2I/c)\cos^2\theta$, directed along the normal. A sail with areal density $\sigma$ accelerates at $2I/(c\sigma)$. The push of light and gravity both fall with the square of the distance, and their ratio depends only on the sail and on the ratio between luminosity and mass of the star: around this star of about {{ms|1}} solar masses, ten times as luminous as the Sun, a sail of 10 g/m² reaches about {{lb|2}}. Tilting the sail changes the energy of the orbit.

## Check questions {#controllo}

::: esercizio The pressure at Earth [base]
What pressure does the light of the Sun, 1361 W/m², exert on a perfect mirror perpendicular to the rays?
>>> soluzione
$p = 2I/c = 2 \times 1361/(3.00 \times 10^{8}) \approx 9.1 \times 10^{-6}$ Pa.
:::

::: esercizio The tilted sail [medio]
By what factor is the push on a perfect mirror tilted by 30° to the light reduced?
>>> soluzione
$\cos^2 30° = 0.75$: the push falls to 75% of the perpendicular one.
:::

::: esercizio The force on IKAROS [medio]
With 200 m² of perfectly reflecting sail at one astronomical unit from the Sun, what force would be obtained? Compare it with the measured push of about 1.1 mN.
>>> soluzione
$F = 2IA/c = 2 \times 1361 \times 200/(3.00 \times 10^{8}) \approx 1.8$ mN. The measured push is about 60% of the ideal one, because the real sail does not reflect all the light and is not perfectly flat.
:::

::: esercizio The mass of the star [medio]
A planet orbits a star at 4.0 astronomical units in 6.0 years. What is the mass of the star?
>>> soluzione
$M = a^3/T^2 = 64/36 \approx 1.8$ solar masses.
:::

::: esercizio The hovering sail [avanzato]
Around the Sun, what areal density should a perfectly reflecting sail have in order to hover, given that at one astronomical unit the gravity of the Sun gives 5.93 mm/s²?
>>> soluzione
We need $2I/(c\sigma) = 5.93 \times 10^{-3}$ m/s², so $\sigma = 2 \times 1361/(3.00 \times 10^{8} \times 5.93 \times 10^{-3}) \approx 1.5 \times 10^{-3}$ kg/m², that is 1.5 g/m².
:::

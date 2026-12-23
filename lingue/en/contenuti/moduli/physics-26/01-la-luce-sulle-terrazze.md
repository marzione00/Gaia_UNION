---
id: m01
titolo: Light on the terraces
sottotitolo: Field chapter on the terraces of the city, at dawn, where the light of the star arrives after half an hour’s journey, to understand what an electromagnetic wave is, why it travels without needing a medium, what its wavelength and its frequency measure, how much energy it carries and why the flux of a star falls with the square of the distance
tipo: capitolo
livello: base
minuti: 45
luogo: colonia
concetti: propagating fields; speed of light and vacuum constants; electromagnetic spectrum; intensity and Poynting vector; inverse-square law; solar constant and flux of the planets; luminosity of stars
fonti: Book of the galaxy, chapter “Electromagnetic waves and light pressure”, paragraphs “Fields that propagate”, “The electromagnetic spectrum and the windows of the sky”, “The energy carried and the intensity” and “The inverse square and the solar constant”
c-tl: a*1.496e11/3e8/60
c-wm: flux*1361
c-em: sqrt(2*flux*1361/(3e8*8.854e-12))
c-bm: sqrt(2*flux*1361/(3e8*8.854e-12))/3e8*1e6
c-ds: sqrt(Lstar)
c-pr: flux*1361/3e8*1e6
c-fx: 100*flux
---
## Dawn on the terraces {#alba}

The terraces of {{colonia}} look east, and at dawn the settlers who go up to work in the greenhouses see the star rise over the sea. Benedetta Ruggeri goes up there every morning with Chidinma Nnamdi, the observatory’s astronomer, who has set her an exercise: to understand what it is, exactly, that arrives when the light of the star touches the terraces. Chidinma’s answer is that a wave arrives, made of electric and magnetic fields, which left the star about {{tl|0}} minutes earlier. Between the star and the planet no matter vibrates, and light crosses the vacuum on its own.

## A wave made of fields {#campi}

An electric field that changes in time produces a magnetic field, and a magnetic field that changes in time produces an electric field. The second statement is Faraday’s law, which makes the colony’s generators work; the first is Maxwell’s contribution, the displacement current. Together they allow the two fields to sustain each other and to move away from the source: an oscillating electric field generates an oscillating magnetic field, which in its turn regenerates the electric field a little further on.

In an electromagnetic wave travelling in a vacuum the two fields are perpendicular to each other and perpendicular to the direction of propagation: the wave is transverse. They oscillate in phase, reaching their maximum at the same points and at the same instants, and the ratio between their amplitudes is fixed:

$$E = cB.$$

The direction of propagation is that of the cross product $\vec E \times \vec B$. Benedetta asks how a wave can propagate without a medium, given that sound, on the planet, needs air. Chidinma answers that sound is a wave of matter, a succession of compressions of the air, while light is a wave of fields, and fields exist in a vacuum too. For two centuries physicists had looked for an invisible medium that carried light, the ether, without ever finding it.

::: figura libro-onda
{"w":760,"h":295,"items":[{"t":"arrow","p":[70,150,730,150],"c":"ax","w":1.8,"head":8},{"t":"text","p":[734,168],"s":"x","c":"ax","size":13,"a":"start"},{"t":"poly","pts":[[70,150],[74,142.4],[78,134.8],[82,127.4],[86,120.1],[90,113.1],[94,106.4],[98,100],[102,94.1],[106,88.6],[110,83.5],[114,79.1],[118,75.1],[122,71.8],[126,69.2],[130,67.1],[134,65.8],[138,65.1],[142,65.1],[146,65.8],[150,67.1],[154,69.2],[158,71.8],[162,75.1],[166,79.1],[170,83.5],[174,88.6],[178,94.1],[182,100],[186,106.4],[190,113.1],[194,120.1],[198,127.4],[202,134.8],[206,142.4],[210,150],[214,157.6],[218,165.2],[222,172.6],[226,179.9],[230,186.9],[234,193.6],[238,200],[242,205.9],[246,211.4],[250,216.5],[254,220.9],[258,224.9],[262,228.2],[266,230.8],[270,232.9],[274,234.2],[278,234.9],[282,234.9],[286,234.2],[290,232.9],[294,230.8],[298,228.2],[302,224.9],[306,220.9],[310,216.5],[314,211.4],[318,205.9],[322,200],[326,193.6],[330,186.9],[334,179.9],[338,172.6],[342,165.2],[346,157.6],[350,150],[354,142.4],[358,134.8],[362,127.4],[366,120.1],[370,113.1],[374,106.4],[378,100],[382,94.1],[386,88.6],[390,83.5],[394,79.1],[398,75.1],[402,71.8],[406,69.2],[410,67.1],[414,65.8],[418,65.1],[422,65.1],[426,65.8],[430,67.1],[434,69.2],[438,71.8],[442,75.1],[446,79.1],[450,83.5],[454,88.6],[458,94.1],[462,100],[466,106.4],[470,113.1],[474,120.1],[478,127.4],[482,134.8],[486,142.4],[490,150],[494,157.6],[498,165.2],[502,172.6],[506,179.9],[510,186.9],[514,193.6],[518,200],[522,205.9],[526,211.4],[530,216.5],[534,220.9],[538,224.9],[542,228.2],[546,230.8],[550,232.9],[554,234.2],[558,234.9],[562,234.9],[566,234.2],[570,232.9],[574,230.8],[578,228.2],[582,224.9],[586,220.9],[590,216.5],[594,211.4],[598,205.9],[602,200],[606,193.6],[610,186.9],[614,179.9],[618,172.6],[622,165.2],[626,157.6],[630,150],[634,142.4],[638,134.8],[642,127.4],[646,120.1],[650,113.1],[654,106.4],[658,100],[662,94.1],[666,88.6],[670,83.5],[674,79.1],[678,75.1],[682,71.8],[686,69.2],[690,67.1],[694,65.8],[698,65.1]],"c":"force","w":2.4},{"t":"poly","pts":[[70,150],[71,152.4],[72.1,154.8],[73.2,157.2],[74.4,159.5],[75.7,161.7],[77.1,163.8],[78.6,165.9],[80.3,167.8],[82.1,169.5],[84.2,171.1],[86.5,172.5],[88.9,173.8],[91.7,174.8],[94.6,175.7],[97.8,176.3],[101.3,176.8],[105,177],[109,177],[113.3,176.8],[117.8,176.3],[122.6,175.7],[127.7,174.8],[132.9,173.8],[138.5,172.5],[144.2,171.1],[150.1,169.5],[156.3,167.8],[162.6,165.9],[169.1,163.8],[175.7,161.7],[182.4,159.5],[189.2,157.2],[196.1,154.8],[203,152.4],[210,150],[217,147.6],[223.9,145.2],[230.8,142.8],[237.6,140.5],[244.3,138.3],[250.9,136.2],[257.4,134.1],[263.7,132.2],[269.9,130.5],[275.8,128.9],[281.5,127.5],[287.1,126.2],[292.3,125.2],[297.4,124.3],[302.2,123.7],[306.7,123.2],[311,123],[315,123],[318.7,123.2],[322.2,123.7],[325.4,124.3],[328.3,125.2],[331.1,126.2],[333.5,127.5],[335.8,128.9],[337.9,130.5],[339.7,132.2],[341.4,134.1],[342.9,136.2],[344.3,138.3],[345.6,140.5],[346.8,142.8],[347.9,145.2],[349,147.6],[350,150],[351,152.4],[352.1,154.8],[353.2,157.2],[354.4,159.5],[355.7,161.7],[357.1,163.8],[358.6,165.9],[360.3,167.8],[362.1,169.5],[364.2,171.1],[366.5,172.5],[368.9,173.8],[371.7,174.8],[374.6,175.7],[377.8,176.3],[381.3,176.8],[385,177],[389,177],[393.3,176.8],[397.8,176.3],[402.6,175.7],[407.7,174.8],[412.9,173.8],[418.5,172.5],[424.2,171.1],[430.1,169.5],[436.3,167.8],[442.6,165.9],[449.1,163.8],[455.7,161.7],[462.4,159.5],[469.2,157.2],[476.1,154.8],[483,152.4],[490,150],[497,147.6],[503.9,145.2],[510.8,142.8],[517.6,140.5],[524.3,138.3],[530.9,136.2],[537.4,134.1],[543.7,132.2],[549.9,130.5],[555.8,128.9],[561.5,127.5],[567.1,126.2],[572.3,125.2],[577.4,124.3],[582.2,123.7],[586.7,123.2],[591,123],[595,123],[598.7,123.2],[602.2,123.7],[605.4,124.3],[608.3,125.2],[611.1,126.2],[613.5,127.5],[615.8,128.9],[617.9,130.5],[619.7,132.2],[621.4,134.1],[622.9,136.2],[624.3,138.3],[625.6,140.5],[626.8,142.8],[627.9,145.2],[629,147.6],[630,150],[631,152.4],[632.1,154.8],[633.2,157.2],[634.4,159.5],[635.7,161.7],[637.1,163.8],[638.6,165.9],[640.3,167.8],[642.1,169.5],[644.2,171.1],[646.5,172.5],[648.9,173.8],[651.7,174.8],[654.6,175.7],[657.8,176.3],[661.3,176.8],[665,177]],"c":"force2","w":2.4},{"t":"arrow","p":[105,150,105,89.9],"c":"force","w":1.3,"head":6},{"t":"arrow","p":[105,150,81.7,169.1],"c":"force2","w":1.3,"head":6},{"t":"arrow","p":[140,150,140,65],"c":"force","w":1.3,"head":6},{"t":"arrow","p":[140,150,107,177],"c":"force2","w":1.3,"head":6},{"t":"arrow","p":[175,150,175,89.9],"c":"force","w":1.3,"head":6},{"t":"arrow","p":[175,150,151.7,169.1],"c":"force2","w":1.3,"head":6},{"t":"arrow","p":[245,150,245,210.1],"c":"force","w":1.3,"head":6},{"t":"arrow","p":[245,150,268.3,130.9],"c":"force2","w":1.3,"head":6},{"t":"arrow","p":[280,150,280,235],"c":"force","w":1.3,"head":6},{"t":"arrow","p":[280,150,313,123],"c":"force2","w":1.3,"head":6},{"t":"arrow","p":[315,150,315,210.1],"c":"force","w":1.3,"head":6},{"t":"arrow","p":[315,150,338.3,130.9],"c":"force2","w":1.3,"head":6},{"t":"arrow","p":[385,150,385,89.9],"c":"force","w":1.3,"head":6},{"t":"arrow","p":[385,150,361.7,169.1],"c":"force2","w":1.3,"head":6},{"t":"arrow","p":[420,150,420,65],"c":"force","w":1.3,"head":6},{"t":"arrow","p":[420,150,387,177],"c":"force2","w":1.3,"head":6},{"t":"arrow","p":[455,150,455,89.9],"c":"force","w":1.3,"head":6},{"t":"arrow","p":[455,150,431.7,169.1],"c":"force2","w":1.3,"head":6},{"t":"arrow","p":[525,150,525,210.1],"c":"force","w":1.3,"head":6},{"t":"arrow","p":[525,150,548.3,130.9],"c":"force2","w":1.3,"head":6},{"t":"arrow","p":[560,150,560,235],"c":"force","w":1.3,"head":6},{"t":"arrow","p":[560,150,593,123],"c":"force2","w":1.3,"head":6},{"t":"arrow","p":[595,150,595,210.1],"c":"force","w":1.3,"head":6},{"t":"arrow","p":[595,150,618.3,130.9],"c":"force2","w":1.3,"head":6},{"t":"arrow","p":[665,150,665,89.9],"c":"force","w":1.3,"head":6},{"t":"arrow","p":[665,150,641.7,169.1],"c":"force2","w":1.3,"head":6},{"t":"text","p":[140,55],"s":"E","c":"force","size":15},{"t":"text","p":[108,198],"s":"B","c":"force2","size":15},{"t":"line","p":[280,50,560,50],"c":"muted","w":1.2},{"t":"line","p":[280,44,280,56],"c":"muted","w":1.2},{"t":"line","p":[560,44,560,56],"c":"muted","w":1.2},{"t":"text","p":[420,40],"s":"λ","c":"muted","size":13},{"t":"arrow","p":[560,262,660,262],"c":"accent","w":2.2,"head":8},{"t":"text","p":[610,282],"s":"propagation at speed c","c":"accent","size":11},{"t":"text","p":[150,262],"s":"E ⊥ B ⊥ direction of propagation,  E/B = c","c":"ax","size":11,"a":"start"}]}
---
A plane electromagnetic wave propagating along $x$. The electric field oscillates in the vertical plane, the magnetic field in the horizontal plane; the two fields are in phase and their values are in the ratio $E/B=c$. The relative amplitudes are chosen for legibility.
:::

## The speed of light {#velocita}

From Maxwell’s equations the speed of the wave turns out to be fixed by two constants that are measured in the laboratory with capacitors and coils, the permittivity of free space $\varepsilon_0$ and the permeability of free space $\mu_0$:

$$c = \frac{1}{\sqrt{\mu_0\varepsilon_0}} = \frac{1}{\sqrt{4\pi \times 10^{-7} \times 8.854 \times 10^{-12}}} \approx 3.00 \times 10^{8}\ \text{m/s}.$$

When Maxwell did this calculation, in 1864, he found a number extremely close to the speed of light measured by astronomers and physicists, and concluded that light itself is an electromagnetic wave. With that discovery optics became a part of electromagnetism.

The light of the star, which lies about {{a|2}} times as far from the planet as the Sun does from Earth, takes about {{tl|0}} minutes to arrive. The star that Benedetta sees rising is the star of half an hour ago.

## Wavelength and frequency {#spettro}

A wave that oscillates with frequency $f$ and travels at speed $c$ covers, in one period, one wavelength

$$\lambda = \frac{c}{f}.$$

Visible light has wavelengths between about 400 nanometres, violet, and 700 nanometres, red, and frequencies of some hundreds of thousands of billions of hertz. But electromagnetic waves are all of the same nature, and differ in their wavelength alone. From the longest to the shortest they are called radio waves, microwaves, infrared, visible light, ultraviolet, X-rays and gamma rays. The aerials of the weather station receive waves tens of centimetres long, the microwave ovens of the colony’s kitchens use waves of about twelve centimetres, medical instruments use X-rays of a fraction of a nanometre.

A star emits in all these bands, with a maximum that depends on the temperature of its surface. The star of the planet, hotter than the Sun, has its emission maximum at around 370 nanometres, just beyond violet, and emits a much larger share of ultraviolet than the Sun does. This is why the settlers’ visors filter ultraviolet with care.

## How much energy light carries {#intensita}

As well as propagating, the wave carries energy. The quantity that matters to whoever receives the light is the intensity, the energy that crosses, every second, one square metre perpendicular to the direction of propagation, measured in watts per square metre. At each instant the flow of energy is described by the Poynting vector,

$$\vec S = \frac{1}{\mu_0}\,\vec E \times \vec B,$$

which points in the direction of propagation and whose magnitude is the power per unit area. The time average of its magnitude is the intensity, which for a sinusoidal wave with amplitude $E_0$ of the electric field is

$$I = \tfrac12 c\,\varepsilon_0 E_0^2.$$

At the edge of the planet’s atmosphere the light of the star brings about {{wm|0}} watts per square metre. If it were a single sinusoidal wave, its electric field would have an amplitude of about {{em|0}} volts per metre and its magnetic field one of about {{bm|1}} microtesla. In reality the light of the star is the sum of a great many waves of different frequencies and field directions, but the order of magnitude of the fields is that. The electric field is intense, comparable to the one measured under a power line; the magnetic field is weaker than Earth’s magnetic field.

## The inverse square {#quadrato}

The star emits a fixed energy every second, its luminosity, which for the star of the planet is about {{Lstar|0}} times that of the Sun. At distance $r$ that energy crosses a sphere of surface area $4\pi r^2$, and so the flux, the power per unit area, is

$$F = \frac{L}{4\pi r^2}.$$

Doubling the distance divides the flux by four, tripling it by nine. The inverse-square law is a consequence of geometry and of the conservation of energy: nothing is lost in the vacuum, but the same energy is spread over larger and larger surfaces.

At Earth’s distance from the Sun, the flux of the Sun is about 1361 watts per square metre, the value called the solar constant. For a star ten times as luminous, the same flux is received at a distance $\sqrt{10}$ times as great, about {{ds|2}} astronomical units. The planet orbits a little further out, at about {{a|2}} astronomical units, and so receives about {{fx|0}}% of Earth’s flux, that is {{wm|0}} watts per square metre.

The same reasoning explains why the zone in which a planet can have liquid water lies further out around more luminous stars. Around a star ten times as luminous as the Sun, a planet at Earth’s distance would receive ten times the flux, and would be a furnace.

## From the edge of the atmosphere to the ground {#suolo}

Not all the light that arrives at the edge of the atmosphere reaches the ground. The air of the planet, thin but made almost entirely of carbon dioxide, absorbs part of the infrared in precise bands and scatters a little of the blue light, which colours the sky. At noon, with the star high and the sky clear, about eighty or ninety per cent of the light at the edge of the atmosphere arrives on the terraces; at dawn, when the light passes through a much longer stretch of air, a smaller and redder fraction arrives. The greenhouses and the solar panels of the colony are oriented so as to receive the rays as nearly perpendicular as possible, because a surface tilted at an angle $\theta$ to the perpendicular intercepts only the fraction $\cos\theta$ of the flux.

During eclipses the planet’s moon covers the star, and in a few minutes the flux on the terraces collapses. In those minutes the observatory measures the light arriving from the edges of the star’s disc, and from the way it falls draws information about the atmosphere of the star itself.

## Light pushes {#spinta}

Chidinma closes the walk with a remark that Benedetta did not expect. Light also carries momentum: a black surface that absorbs the light of the star receives a pressure equal to the intensity divided by the speed of light, about {{pr|1}} micropascals. It is a tiny pressure, almost ten billion times smaller than that of the planet’s air, but on a large, light sail, far from the atmosphere, it is enough to push a satellite from planet to planet. The colony’s yard is building one.

## Summary {#riassunto}

Light is an electromagnetic wave: an electric field and a magnetic field, perpendicular and in phase, which regenerate each other and travel in a vacuum at the speed $c = 1/\sqrt{\mu_0\varepsilon_0} \approx 3.00 \times 10^{8}$ m/s, with $E = cB$. Wavelength and frequency are linked by $\lambda = c/f$, and the spectrum runs from radio waves to gamma rays. The intensity, the average of the Poynting vector, is $\tfrac12 c\varepsilon_0E_0^2$. The flux of a star falls as $L/(4\pi r^2)$: the planet, at about {{a|2}} astronomical units from a star ten times as luminous as the Sun, receives about {{wm|0}} W/m². Light also carries momentum, and exerts a pressure $I/c$.

## Check questions {#controllo}

::: esercizio The frequency of green [base]
What is the frequency of green light of 530 nm?
>>> soluzione
$f = c/\lambda = 3.00 \times 10^{8}/5.30 \times 10^{-7} \approx 5.66 \times 10^{14}$ Hz.
:::

::: esercizio The magnetic field of the wave [base]
In a wave the electric field has an amplitude of 600 V/m. What is the amplitude of the magnetic field that accompanies it?
>>> soluzione
$B = E/c = 600/(3.00 \times 10^{8}) = 2.0 \times 10^{-6}$ T, that is 2 µT.
:::

::: esercizio Twice the distance [base]
How many watts per square metre would a planet at twice the distance from this star receive?
>>> soluzione
A quarter of the present flux, about 245 W/m².
:::

::: esercizio The tilted panel [medio]
A panel of 2.0 m² receives the light of the star at an angle of 40° to the perpendicular, with an intensity at the ground of 850 W/m². How much power does it intercept?
>>> soluzione
$P = IA\cos\theta = 850 \times 2.0 \times 0.766 \approx 1.3$ kW.
:::

::: esercizio The distance of Mars [medio]
What is the flux of the Sun on Mars, at 1.52 astronomical units?
>>> soluzione
$1361/1.52^2 \approx 589$ W/m², about 43% of Earth’s.
:::

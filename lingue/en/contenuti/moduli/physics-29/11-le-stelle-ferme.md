---
id: m11
titolo: The still stars
sottotitolo: A night-time dialogue on the Terza boulder between the astronomer of the base and a student who has recently arrived from Earth, who is amazed to see stars that stand still and do not twinkle, and they discover together where the quivering of the stars seen from Earth comes from, why the large telescopes on Earth see as much as a small one and how adaptive optics and artificial stars give them back their sharpness
tipo: dialogo
livello: applica
minuti: 30
luogo: raro:masso
concetti: turbulence and adaptive optics; Rayleigh criterion; Airy disc
fonti: Book of the galaxy, chapter “Diffraction and resolving power”, paragraphs “The Rayleigh criterion” and “Turbulence and adaptive optics”; the dialogue is invented
---
## The scene {#scena}

The Terza boulder is a block of rock as large as a house, set down by an ancient impact on the plain north of {{colonia}}. Its flat top is an observation point loved by those who work at the base. Ludovica Ferrandi takes Ettore Valsecchi there on a moonless night, in suits and helmets, for his first observation with the naked eye far from the lights of the modules. They lie down on the cold rock and look at the black sky, full of stars.

## The dialogue {#dialogo}

**Ettore.** There’s something strange about this sky, and it took me a minute to work out what. The stars stand still. At home, on Earth, the ones low on the horizon quivered and changed colour.

**Ludovica.** That quivering is the air. Here there isn’t a breath of it, and the stars stay as fixed points. Do you know where twinkling comes from?

**Ettore.** From the wind, I suppose. The air moves and shifts the light.

**Ludovica.** The wind has something to do with it, but the key point is temperature. Earth’s atmosphere is a mosaic of cells of air at barely different temperatures, stirred by the wind and by currents. The refractive index of air depends on temperature, and each cell deflects the light a little. The wavefront of a star, flat when it arrives above the atmosphere, reaches the ground rippled like the surface of a pond.

**Ettore.** And the pupil of the eye receives a piece of that rippled front.

**Ludovica.** A small piece, a few millimetres. The smallest cells, a few centimetres across, sometimes concentrate the light on the pupil a little and sometimes disperse it, and the star seems to light up and go out many times a second. Near the horizon the light passes through more air and the twinkling grows; and since air disperses colours a little, the star may flash red and blue.

**Ettore.** I remember that the planets quivered less than the stars. Jupiter was a steady light.

**Ludovica.** Because a planet has a small disc, and its light arrives from many slightly different points, each of which twinkles on its own account. The variations average out, and the disc looks almost still. A star is a point, and its variations reach the eye whole.

**Ettore.** For the eye it’s a fine sight. For a telescope it seems to me a disaster.

**Ludovica.** It is. Astronomers describe turbulence by a length, the Fried parameter: the scale over which the wavefront stays almost flat. At the best sites on Earth it is ten or twenty centimetres in visible light. A telescope smaller than that scale sees an almost flat front, and gets close to its diffraction limit, with an image that dances a little. A larger telescope receives many pieces of the front tilted in different ways, and the image of a star breaks up into speckles that move all the time.

**Ettore.** And in a long photograph those speckles add up.

**Ludovica.** Into a patch about as wide as the wavelength divided by the Fried parameter: half an arcsecond or one arcsecond at the best sites. An eight-metre telescope, which by diffraction would distinguish a sixtieth of an arcsecond, in a long exposure sees as much as a telescope of about twenty centimetres. It gathers much more light, but it sees the same details.

**Ettore.** Then why build them so large?

**Ludovica.** For the light, first of all, and then because sharpness can be recovered. The first way is to climb above the air, as Hubble and Webb did, or as we do here. The second is adaptive optics. A sensor looks at a bright star near the object to be observed and measures hundreds or thousands of times a second how its wavefront is deformed. A thin mirror, pushed from behind by hundreds or thousands of small actuators, is deformed in the opposite way and straightens the front.

**Ettore.** And if there’s no bright star near the object?

**Ludovica.** Then you light one. A yellow laser, at the wavelength of sodium, points at the sky and excites the sodium atoms in a thin layer at an altitude of about ninety kilometres, left by meteors that burn up in the atmosphere. The sodium re-emits the light, and a small artificial star appears in the sky, which the sensor uses as a reference.

**Ettore.** Does it work the same way with all colours?

**Ludovica.** It works better in the infrared. The Fried parameter grows with the wavelength, a little more than in proportion, and in the infrared the front stays flat over larger scales: fewer corrections are needed, and slower ones. The European telescope under construction in Chile, with a mirror of thirty-nine metres, has adaptive optics inside the telescope itself: one of its mirrors, two metres forty across, is deformable.

**Ettore.** So there are two ways: climb above the air or straighten the light.

**Ludovica.** There’s a third, patience. Thousands of extremely short exposures are recorded, of a few hundredths of a second, in which the turbulence is frozen, and only those are kept in which the air above the telescope was almost still for an instant. Astronomers call it lucky imaging, and it works well with small telescopes.

**Ettore.** Here there’s no need for any of this.

**Ludovica.** Here our telescope of a metre twenty reaches its diffraction limit every night, a tenth of an arcsecond. Our colleagues on Earth envy us our sky. We envy them their mild nights: our mirrors go from a hundred degrees below zero to tens of degrees above, and keeping them steady in the right shape is our way of fighting turbulence.

## What remains {#bilancio}

The twinkling of stars arises from cells of air at different temperatures, which deform the wavefront: the small cells concentrate and disperse the light on the pupil, and planets, with their disc, twinkle less. The Fried parameter, ten or twenty centimetres at the best sites in visible light, sets sharpness from the ground at about $\lambda/r_0$, half an arcsecond or one arcsecond, and an eight-metre telescope without corrections sees as much as one of twenty centimetres. Sharpness is recovered by climbing above the air, with adaptive optics guided by natural stars or by artificial ones, lit in the layer of sodium at about ninety kilometres, or by choosing the lucky exposures. On the airless planet telescopes reach the diffraction limit, and the difficulty becomes the temperature of the mirrors.

## Check questions {#controllo}

::: esercizio The seeing of a site [base]
At a site with a Fried parameter of 15 cm at 500 nm, how sharp is an image in a long exposure?
>>> soluzione
$\lambda/r_0 = 500 \times 10^{-9}/0.15 \approx 3.3 \times 10^{-6}$ rad, about $0.69''$.
:::

::: esercizio The equivalent telescope [medio]
What diameter would a diffraction-limited telescope have that, according to the Rayleigh criterion, distinguishes as much as the turbulence of the previous exercise?
>>> soluzione
We need $1.22\lambda/D = 3.3 \times 10^{-6}$ rad, that is $D \approx 1.22 \times 0.15 \approx 0.18$ m.
:::

::: esercizio In the infrared [avanzato]
The Fried parameter grows as $\lambda^{6/5}$. What is it at 2.2 µm at the same site, and what is $\lambda/r_0$ then?
>>> soluzione
$r_0 = 0.15 \times (2.2/0.5)^{1.2} \approx 0.15 \times 5.9 \approx 0.89$ m, and $\lambda/r_0 \approx 2.2 \times 10^{-6}/0.89 \approx 2.5 \times 10^{-6}$ rad, about $0.51''$: sharpness from the ground improves little, and the corrections work over much larger scales, with fewer actuators.
:::

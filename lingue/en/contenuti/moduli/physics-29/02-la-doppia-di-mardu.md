---
id: m02
titolo: The Mardu double star
sottotitolo: Field chapter among the ruins of the Mardu observatory, where the old telescope of the first expedition separates the two stars of a close pair only with the blue filter, to understand what the image of a star is like in a perfect telescope, when two neighbouring stars can be told apart, why colour matters and how much the eye, the telescopes of the base and radio telescopes can see
tipo: capitolo
livello: applica
minuti: 50
luogo: sito:osservatorio
concetti: Airy disc; Rayleigh criterion; resolution of the eye and of instruments; turbulence and adaptive optics
fonti: Book of the galaxy, chapter “Diffraction and resolving power”, paragraphs “The circular aperture and the Airy disc”, “The Rayleigh criterion” and “Turbulence and adaptive optics”
---
## The ruins of Mardu {#rovine}

The Mardu observatory was built by the first expedition on a height a few hours by rover from {{colonia}}, and abandoned when the base built larger telescopes. The dome was smashed in by an old impact, but the telescope, a forty-centimetre reflector, still works. Ludovica Ferrandi takes Ettore Valsecchi there on a moonless night, to observe a pair of stars that to the naked eye looks like a single star. Through the telescope, with a red filter, Ettore sees an elongated patch, like a peanut. With a blue filter he sees two distinct little points, each surrounded by a thin ring. Ludovica asks him to explain why the colour of the filter changes what the telescope manages to separate.

## The image of a star {#airy}

A star is so far away that for a telescope it is to all intents and purposes a point. If light travelled as rays, a perfect parabolic mirror would concentrate its light at a point. In 1835 the English astronomer George Biddell Airy calculated what really happens. The wave arriving from the star is cut off by the circular edge of the mirror, and in passing through that aperture it opens out as if through a slit. In the focal plane the image becomes a bright disc surrounded by fainter and fainter rings: the Airy disc. The first dark ring falls at an angle

$$\sin\theta_1 = 1.22\,\frac{\lambda}{D},$$

where $D$ is the diameter of the mirror. The factor 1.22, a little more than one, comes from the circular shape of the aperture: near its edges a circle is narrower than a square, and the waves arriving from the edges count for less. The central disc contains about 84 per cent of the light, the first bright ring about 7 per cent.

The size of the disc depends only on the wavelength and on the diameter. In the focal plane of a telescope of focal length $f$ the radius of the disc is $1.22\lambda f/D$, and so it depends on the focal ratio $f/D$. The Mardu reflector has a focal ratio of 10: in green light, at 550 nanometres, its Airy disc has a radius of about 6.7 micrometres, comparable to the pixels of a modern sensor.

## When two stars are two {#rayleigh}

Two stars close together in the sky give in the telescope two Airy discs that overlap. In 1879 Lord Rayleigh proposed a criterion for saying when they can be told apart: when the centre of one disc falls on the first dark ring of the other. At that separation the profile of the light shows two peaks, with a dip of about a quarter between them, enough to recognise two sources. The smallest angle resolved is

$$\theta_R = 1.22\,\frac{\lambda}{D},$$

in radians; multiplied by 206,265 it is obtained in arcseconds. The criterion is a convention. Some years before Rayleigh, the English astronomer William Dawes had found by experience that two equal stars can be separated by eye down to about $11.6/D$ arcseconds, with $D$ in centimetres, a little better than the Rayleigh criterion.

::: figura libro-risoluzione
{"w":760,"h":290,"items":[{"t":"axes","o":[90,255],"x":[660,"diameter D, m"],"y":[240,"smallest angle, arcseconds"],"sx":165,"sy":40,"xt":[[0,"0.01"],[1,"0.1"],[2,"1"],[3,"10"]],"yt":[[0,"10⁻³"],[1,"10⁻²"],[2,"10⁻¹"],[3,"10⁰"],[4,"10¹"],[5,"10²"]]},{"t":"rect","p":[90,135,602.2,12],"c":"muted","r":0},{"t":"text","p":[106.5,145],"s":"seeing at the best sites","c":"ax","size":10,"a":"start"},{"t":"plot","o":[90,255],"sx":165,"sy":40,"pts":[[0,4.1411481],[0.05,4.0911481],[0.1,4.0411481],[0.15,3.9911481],[0.2,3.9411481],[0.25,3.8911481],[0.3,3.8411481],[0.35,3.7911481],[0.4,3.7411481],[0.45,3.6911481],[0.5,3.6411481],[0.55,3.5911481],[0.6,3.5411481],[0.65,3.4911481],[0.7,3.4411481],[0.75,3.3911481],[0.8,3.3411481],[0.85,3.2911481],[0.9,3.2411481],[0.95,3.1911481],[1,3.1411481],[1.05,3.0911481],[1.1,3.0411481],[1.15,2.9911481],[1.2,2.9411481],[1.25,2.8911481],[1.3,2.8411481],[1.35,2.7911481],[1.4,2.7411481],[1.45,2.6911481],[1.5,2.6411481],[1.55,2.5911481],[1.6,2.5411481],[1.65,2.4911481],[1.7,2.4411481],[1.75,2.3911481],[1.8,2.3411481],[1.85,2.2911481],[1.9,2.2411481],[1.95,2.1911481],[2,2.1411481],[2.05,2.0911481],[2.1,2.0411481],[2.15,1.9911481],[2.2,1.9411481],[2.25,1.8911481],[2.3,1.8411481],[2.35,1.7911481],[2.4,1.7411481],[2.45,1.6911481],[2.5,1.6411481],[2.55,1.5911481],[2.6,1.5411481],[2.65,1.4911481],[2.7,1.4411481],[2.75,1.3911481],[2.8,1.3411481],[2.85,1.2911481],[2.9,1.2411481],[2.95,1.1911481],[3,1.1411481],[3.05,1.0911481],[3.1,1.0411481],[3.15,0.9911481],[3.2,0.9411481],[3.25,0.8911481],[3.3,0.8411481],[3.35,0.7911481],[3.4,0.7411481],[3.45,0.6911481],[3.5,0.6411481],[3.55,0.5911481],[3.6,0.5411481],[3.65,0.4911481]],"c":"force2","w":2.4},{"t":"text","p":[160,121.4],"s":"0.55 μm","c":"force2","size":10,"a":"start"},{"t":"plot","o":[90,255],"sx":165,"sy":40,"pts":[[0,4.7432081],[0.05,4.6932081],[0.1,4.6432081],[0.15,4.5932081],[0.2,4.5432081],[0.25,4.4932081],[0.3,4.4432081],[0.35,4.3932081],[0.4,4.3432081],[0.45,4.2932081],[0.5,4.2432081],[0.55,4.1932081],[0.6,4.1432081],[0.65,4.0932081],[0.7,4.0432081],[0.75,3.9932081],[0.8,3.9432081],[0.85,3.8932081],[0.9,3.8432081],[0.95,3.7932081],[1,3.7432081],[1.05,3.6932081],[1.1,3.6432081],[1.15,3.5932081],[1.2,3.5432081],[1.25,3.4932081],[1.3,3.4432081],[1.35,3.3932081],[1.4,3.3432081],[1.45,3.2932081],[1.5,3.2432081],[1.55,3.1932081],[1.6,3.1432081],[1.65,3.0932081],[1.7,3.0432081],[1.75,2.9932081],[1.8,2.9432081],[1.85,2.8932081],[1.9,2.8432081],[1.95,2.7932081],[2,2.7432081],[2.05,2.6932081],[2.1,2.6432081],[2.15,2.5932081],[2.2,2.5432081],[2.25,2.4932081],[2.3,2.4432081],[2.35,2.3932081],[2.4,2.3432081],[2.45,2.2932081],[2.5,2.2432081],[2.55,2.1932081],[2.6,2.1432081],[2.65,2.0932081],[2.7,2.0432081],[2.75,1.9932081],[2.8,1.9432081],[2.85,1.8932081],[2.9,1.8432081],[2.95,1.7932081],[3,1.7432081],[3.05,1.6932081],[3.1,1.6432081],[3.15,1.5932081],[3.2,1.5432081],[3.25,1.4932081],[3.3,1.4432081],[3.35,1.3932081],[3.4,1.3432081],[3.45,1.2932081],[3.5,1.2432081],[3.55,1.1932081],[3.6,1.1432081],[3.65,1.0932081]],"c":"force","w":2.4},{"t":"text","p":[160,71.3],"s":"2.2 μm","c":"force","size":10,"a":"start"},{"t":"circle","p":[482.7,184.6,5],"c":"accent"},{"t":"text","p":[490.7,198.6],"s":"Hubble","c":"accent","size":10,"a":"start"},{"t":"circle","p":[554.1,177.8,5],"c":"accent"},{"t":"text","p":[562.1,191.8],"s":"Webb","c":"accent","size":10,"a":"start"},{"t":"circle","p":[682.5,208.9,5],"c":"accent"},{"t":"text","p":[690.5,222.9],"s":"ELT","c":"accent","size":10,"a":"start"}]}
---
Smallest angle resolved according to the Rayleigh criterion as a function of the diameter of the aperture, on logarithmic scales, for visible light at $0.55$ μm and infrared at $2.2$ μm. The grey band indicates the typical sharpness imposed by atmospheric turbulence at the best sites. The model in the lab calculates the same curve.
:::

## The colour of the filter {#colore}

Now Ettore can explain the observation. For the forty-centimetre mirror, in red light of 650 nanometres the Rayleigh limit is

$$\theta_R = 1.22 \times \frac{650 \times 10^{-9}}{0.40} \times 206{,}265 \approx 0.41'',$$

in blue light of 450 nanometres about $0.28''$. The pair of stars has a separation of about a third of an arcsecond: it is wider than the blue limit and narrower than the red limit. In red the two discs merge into a peanut, in blue they separate. For the same diameter, light of shorter wavelength gives sharper images.

The same rule explains why infrared telescopes have to be large. The James Webb space telescope, with a mirror of 6.5 metres, at 2 micrometres resolves about $0.08''$, as much as Hubble in the visible with its 2.4 metres; at 20 micrometres only about $0.8''$. In radio the situation is even more severe: a radio telescope of a hundred metres, at the 21-centimetre wavelength of hydrogen, resolves about nine arcminutes, less than the human eye. This is why radio astronomers combine dishes kilometres or thousands of kilometres apart.

## A faint companion {#compagna}

The Rayleigh criterion holds for two stars of equal brightness. If one of the two is much fainter, the problem changes. The rings of the Airy disc of the bright star, which contain a few per cent of its light, can be brighter than the whole disc of the companion, and hide it even when the two stars are several times $\lambda/D$ apart. At the Mardu telescope Ettore tries with a bright star that the catalogue shows accompanied by a star a thousand times fainter, one arcsecond away, that is three and a half times $\lambda/D$: he can hardly see it, as a thickening of the third ring. To discover even fainter companions, down to planets, astronomers have invented instruments that switch off the light of the main star before its rings form.

## The advantage of a sky without air {#aria}

On Earth the Rayleigh criterion holds only for small telescopes. The atmosphere is crossed by cells of air at slightly different temperatures, which deform the wavefront of the light, and at the best sites the image of a star in a long exposure is a patch of half an arcsecond or one arcsecond. An eight-metre telescope, which by diffraction would resolve about $0.017''$, without corrections sees as much as one of about twenty centimetres. Astronomers on Earth have reacted by sending telescopes into space and by inventing adaptive optics, which measures and corrects the deformation hundreds of times a second.

On the planet there is no air, and the problem disappears. The Mardu reflector reaches its diffraction limit every night, and the new telescope of the base, with a mirror of one metre twenty, resolves about $0.115''$ at 550 nanometres, like a space telescope. The price to be paid is another: without air to damp its swings, the temperature of the mirrors goes up and down a great deal between day and night, and they lose their shape. To stay close to the diffraction limit, the surface of a mirror has to keep to the designed shape to within some tens of nanometres, a small fraction of the wavelength, and the base regulates the temperature of the telescope with screens and heaters.

## The eye as a telescope {#occhio}

The eye too is a telescope with its aperture, the pupil. By day the pupil is about three millimetres wide, and the Rayleigh limit at 550 nanometres is

$$\theta_R = 1.22 \times \frac{550 \times 10^{-9}}{3 \times 10^{-3}} \times 206{,}265 \approx 46''.$$

The practical limit of eyesight is a little worse, about one arcminute, because the sensitive cells of the retina are too far apart to sample a smaller disc: the eye is built so that optics and retina perform alike. One arcminute corresponds to separating two points a millimetre apart at a distance of three and a half metres, or the two headlamps of a rover, two metres apart, at about seven kilometres. Ettore tries to calculate which pair of stars he can separate with the naked eye, and discovers that separations of at least one arcminute are needed: the close pairs of the Mardu catalogue all stay beyond his eyesight.

## What decides sharpness {#nitidezza}

Ludovica sums up for Ettore the three quantities that decide how much a telescope sees. The diameter of the mirror sets the light gathered and, through diffraction, the finest detail. The wavelength sets the scale of diffraction: the same mirror sees more finely in blue than in red. The quality of the mirror and of its surroundings decides whether the telescope reaches its limit: on Earth it is above all the air that counts, on the planet the temperature. A telescope that reaches the diffraction limit is called diffraction-limited, and that is the most that optics can give.

## Summary {#riassunto}

A perfect telescope turns the image of a star into an Airy disc, with its first dark ring at $1.22\lambda/D$ and 84 per cent of the light in the central disc; in the focal plane the radius is $1.22\lambda f/D$. According to the Rayleigh criterion two stars are separated if they are more than $1.22\lambda/D$ apart: the Mardu reflector, of 40 cm, resolves about $0.41''$ in red and $0.28''$ in blue, and this is why a close pair is separated only with the blue filter. In radio enormous dishes are needed. On Earth turbulence limits sharpness to about half an arcsecond, while on the airless planet telescopes reach the diffraction limit and the difficulty becomes the temperature of the mirrors. The eye, with its 3 mm pupil, resolves in practice about one arcminute.

## Check questions {#controllo}

::: esercizio The new telescope in red [base]
What is the smallest separation that the 1.20 m telescope of the base resolves in red light of 650 nm?
>>> soluzione
$\theta_R = 1.22 \times 650 \times 10^{-9}/1.20 \times 206{,}265 \approx 0.14''$.
:::

::: esercizio The disc in the focal plane [medio]
A camera with a focal ratio of 4 photographs a star at 550 nm. How large is the radius of the Airy disc on the sensor, and how many 3.8 µm pixels does its diameter cover?
>>> soluzione
The radius is $1.22 \times 550 \times 10^{-9} \times 4 \approx 2.7$ µm, the diameter about 5.4 µm, a little less than a pixel and a half.
:::

::: esercizio The pair in radio [avanzato]
Two radio sources are 3 arcminutes apart. What diameter must a radio telescope have to separate them at 21 cm, and what baseline must a pair of dishes have to separate them by the rule $\theta \approx \lambda/B$?
>>> soluzione
$3' = 8.7 \times 10^{-4}$ rad, so $D = 1.22 \times 0.21/8.7 \times 10^{-4} \approx 290$ m, while for two dishes $B \approx 0.21/8.7 \times 10^{-4} \approx 240$ m is enough.
:::

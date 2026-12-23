---
id: m03
titolo: The Raca telescope
sottotitolo: Field chapter in the optics laboratory of the Raca outpost, where an optician is grinding, pass after pass, a thirty-centimetre mirror for the colony’s first large telescope, to understand how the lens telescope and the mirror telescope work, what magnification, image scale and focal ratio decide, why mirrors have beaten lenses, how much light an aperture gathers and how giant telescopes are built
tipo: capitolo
livello: approfondisci
minuti: 50
luogo: sito:avamposto
concetti: refracting telescope; reflecting telescope; spherical mirrors; light gathering and limiting magnitude; aberrations; magnification; thin lenses and conjugate points
fonti: Book of the galaxy, chapter “Mirrors, lenses and telescopes”, paragraphs “Spherical mirrors”, “The telescope”, “Gathering light” and “Ever larger mirrors”
c-gl: (300/7)^2
c-ml: 6+5*log10(300/7)
---
## The Raca laboratory {#laboratorio}

The Raca outpost stands on the hills above the lagoon, where the air is stiller and drier, and houses the optics laboratory of {{colonia}}. For months Sakura Hayashi has been working there on a glass mirror thirty centimetres in diameter, which will become the heart of the colony’s first large telescope. The mirror rests on a bench, and Sakura works it by rubbing it with another disc of glass and a finer and finer abrasive paste, turning it a little at each pass. Eitan Mizrahi, who has just built a telescope with two lenses, asks her why large telescopes use mirrors instead of lenses.

## The two-lens telescope {#cannocchiale}

The simplest telescope, proposed by Kepler in 1611, has two converging lenses. The objective, with a long focal length $f_{\text{ob}}$, forms at its own focus a real, inverted image of a distant object. The eyepiece, with a short focal length $f_{\text{oc}}$, is placed so that that image falls at its focus, and it sends out rays that are parallel again, which the eye sees as if they came from a distant object but under a larger angle. The angular magnification is

$$M = -\frac{f_{\text{ob}}}{f_{\text{oc}}}.$$

Eitan’s telescope has an objective of 90 centimetres and an eyepiece of 2.5 centimetres, and it magnifies 36 times. Sakura explains to him that magnification is the least important quantity of a telescope: it is changed by replacing the eyepiece, and beyond a certain value it shows nothing more, because it only magnifies the blurred image.

::: figura libro-telescopio
{"w":760,"h":330,"items":[{"t":"line","p":[40,150,740,150],"c":"ax","w":1.2},{"t":"poly","pts":[[112,55],[120,47],[128,55],[128,245],[120,253],[112,245]],"c":"body","w":2.2,"close":true},{"t":"poly","pts":[[642,105],[650,97],[658,105],[658,195],[650,203],[642,195]],"c":"body","w":2.2,"close":true},{"t":"line","p":[540,40,540,260],"c":"muted","w":1.2,"dash":true},{"t":"line","p":[40,73.7,120,80],"c":"force","w":1.4},{"t":"line","p":[120,80,540,183.1],"c":"force","w":1.4},{"t":"line","p":[40,143.7,120,150],"c":"force","w":1.4},{"t":"line","p":[120,150,540,183.1],"c":"force","w":1.4},{"t":"line","p":[40,213.7,120,220],"c":"force","w":1.4},{"t":"line","p":[120,220,540,183.1],"c":"force","w":1.4},{"t":"line","p":[540,183.1,650,120],"c":"force2","w":1.4},{"t":"line","p":[650,120,770,83.9],"c":"force2","w":1.4},{"t":"line","p":[540,183.1,650,150],"c":"force2","w":1.4},{"t":"line","p":[650,150,770,113.9],"c":"force2","w":1.4},{"t":"line","p":[540,183.1,650,180],"c":"force2","w":1.4},{"t":"line","p":[650,180,770,143.9],"c":"force2","w":1.4},{"t":"text","p":[120,35],"s":"objective, f_ob","c":"body","size":11},{"t":"text","p":[650,88],"s":"eyepiece, f_oc","c":"body","size":11},{"t":"text","p":[540,278],"s":"common focus","c":"muted","size":10},{"t":"line","p":[120,315,540,315],"c":"muted","w":1.2},{"t":"text","p":[330,308],"s":"f_ob","c":"muted","size":11},{"t":"line","p":[540,315,650,315],"c":"muted","w":1.2},{"t":"text","p":[595,308],"s":"f_oc","c":"muted","size":11},{"t":"text","p":[40,255],"s":"light from a star","c":"force","size":11,"a":"start"}]}
---
Layout of a Keplerian telescope. The objective forms at the common focus a real, inverted image of a distant object; the eyepiece turns it back into parallel rays, inclined at a larger angle. The angular magnification is the ratio between the two focal lengths.
:::

## The image scale {#scala}

In modern telescopes the eye is replaced by a sensor placed in the focal plane of the objective, and what counts is the image scale. An object that subtends an angle $\theta$, in radians, forms at the focus an image of size $s = f\theta$. A telescope with a focal length of one and a half metres forms the image of a moon half a degree wide, that is 0.0087 radians, as a small disc of about 13 millimetres. The ratio between focal length and diameter, the focal ratio $f/D$, sets instead the brightness of the image of an extended object: a telescope with a small focal ratio spreads the light of a nebula over a smaller and therefore brighter image.

## Spherical mirrors {#specchi}

A concave mirror does what a converging lens does. A spherical mirror of radius of curvature $R$ concentrates parallel rays close to the axis at a focus at distance $f = R/2$, and for objects at a finite distance the same equation as for lenses holds, $1/p + 1/q = 1/f$, with the distances measured in front of the mirror. But a spherical mirror has a defect: the parallel rays that strike it far from the axis are reflected a little closer to the mirror than the central ones, and the image of a star becomes a blot. It is spherical aberration. A parabolic surface, instead, concentrates all the rays parallel to the axis at exactly the same point.

Sakura’s mirror will have a focal length of a metre and a half, with a focal ratio of five. The difference between a paraboloid with these measurements and the sphere that comes closest to it is a little more than half a micrometre, about one wavelength of light. Sakura obtains it in the last hours of work, with longer passes at the centre, and checks it with a test that uses a blade and a point source placed at the centre of curvature: the shadows that the blade casts on the mirror reveal differences in shape of a fraction of a wavelength.

## Where to put the eye {#schemi}

A concave mirror forms the image in front of itself, in the path of the arriving light, and the observer’s head would cover it. Isaac Newton solved the problem in 1668 with a small plane mirror tilted at 45 degrees, placed near the focus, which turns the light sideways towards an eyepiece mounted on the side of the tube: it is the design that Sakura will use. In the Cassegrain design, preferred in large observatories, a second, convex mirror sends the light back through a hole at the centre of the primary, and fits a longer focal length into a short tube. In both cases the secondary mirror shades a small part of the aperture, and its supports produce the bright crosses that are seen around bright stars in astronomical photographs.

## Why mirrors won {#vinto}

Sakura lists for Eitan the reasons why all large modern telescopes use mirrors. The first is colour. A lens refracts different colours differently, because the index of glass changes with the wavelength, and the colours come to a focus at different distances: it is chromatic aberration, which surrounds stars with coloured haloes. Reflection, instead, is the same for all colours. The second is support. A lens can be supported only by its edge, because light has to pass through it, and a lens more than a metre across sags under its own weight; a mirror is supported from behind at many points. The third is the material. A mirror must have the right shape only at its surface, where it carries an extremely thin layer of aluminium or silver, while the glass behind may have bubbles, be opaque or be lightened by cavities.

The largest lens telescope ever built, that of the Yerkes observatory, inaugurated in 1897, has an objective of a little more than one metre. Mirrors have gone far beyond that.

## How much light it gathers {#luce}

For an astronomer the main task of a telescope is to gather light. A distant star stays a point even in the largest telescopes, and what counts is how much of its light ends up on the detector, which is proportional to the area of the aperture, that is to the square of the diameter. Sakura’s mirror gathers $(300/7)^2$, about {{gl|0}} times as much light as the pupil of an eye adapted to the dark, about seven millimetres wide.

The brightness of stars is measured in magnitudes: a difference of five magnitudes corresponds to a factor of a hundred in the flux, and the faintest stars have the larger magnitudes. If the naked eye, under a dark sky, reaches the sixth magnitude, a telescope of diameter $D$ used with the eye reaches

$$m_{\text{lim}} = 6 + 5\log_{10}\frac{D}{7\ \text{mm}},$$

and for Sakura’s mirror about magnitude {{ml|1}}, about two thousand times fainter than the faintest stars visible to the naked eye. With an electronic sensor, which records most of the photons and accumulates light for minutes or hours, the limit shifts much further still.

::: figura libro-raccolta
{"w":760,"h":290,"items":[{"t":"axes","o":[90,255],"x":[660,"diameter D, cm"],"y":[240,"limiting magnitude"],"sx":200,"sy":9,"xt":[[0,"1"],[1,"10"],[2,"100"]],"yt":[[0,"0"],[5,"5"],[10,"10"],[15,"15"],[20,"20"],[25,"25"]]},{"t":"plot","o":[90,255],"sx":200,"sy":9,"pts":[[0,6.7745098],[0.05,7.0245098],[0.1,7.2745098],[0.15,7.5245098],[0.2,7.7745098],[0.25,8.0245098],[0.3,8.2745098],[0.35,8.5245098],[0.4,8.7745098],[0.45,9.0245098],[0.5,9.2745098],[0.55,9.5245098],[0.6,9.7745098],[0.65,10.0245098],[0.7,10.2745098],[0.75,10.5245098],[0.8,10.7745098],[0.85,11.0245098],[0.9,11.2745098],[0.95,11.5245098],[1,11.7745098],[1.05,12.0245098],[1.1,12.2745098],[1.15,12.5245098],[1.2,12.7745098],[1.25,13.0245098],[1.3,13.2745098],[1.35,13.5245098],[1.4,13.7745098],[1.45,14.0245098],[1.5,14.2745098],[1.55,14.5245098],[1.6,14.7745098],[1.65,15.0245098],[1.7,15.2745098],[1.75,15.5245098],[1.8,15.7745098],[1.85,16.0245098],[1.9,16.2745098],[1.95,16.5245098],[2,16.7745098],[2.05,17.0245098],[2.1,17.2745098],[2.15,17.5245098],[2.2,17.7745098],[2.25,18.0245098],[2.3,18.2745098],[2.35,18.5245098],[2.4,18.7745098],[2.45,19.0245098],[2.5,19.2745098],[2.55,19.5245098],[2.6,19.7745098],[2.65,20.0245098],[2.7,20.2745098],[2.75,20.5245098],[2.8,20.7745098],[2.85,21.0245098],[2.9,21.2745098],[2.95,21.5245098],[3,21.7745098]],"c":"force2","w":2.4},{"t":"text","p":[550,80.5],"s":"dark sky","c":"force2","size":10},{"t":"plot","o":[90,255],"sx":200,"sy":9,"pts":[[0,4.7745098],[0.05,5.0245098],[0.1,5.2745098],[0.15,5.5245098],[0.2,5.7745098],[0.25,6.0245098],[0.3,6.2745098],[0.35,6.5245098],[0.4,6.7745098],[0.45,7.0245098],[0.5,7.2745098],[0.55,7.5245098],[0.6,7.7745098],[0.65,8.0245098],[0.7,8.2745098],[0.75,8.5245098],[0.8,8.7745098],[0.85,9.0245098],[0.9,9.2745098],[0.95,9.5245098],[1,9.7745098],[1.05,10.0245098],[1.1,10.2745098],[1.15,10.5245098],[1.2,10.7745098],[1.25,11.0245098],[1.3,11.2745098],[1.35,11.5245098],[1.4,11.7745098],[1.45,12.0245098],[1.5,12.2745098],[1.55,12.5245098],[1.6,12.7745098],[1.65,13.0245098],[1.7,13.2745098],[1.75,13.5245098],[1.8,13.7745098],[1.85,14.0245098],[1.9,14.2745098],[1.95,14.5245098],[2,14.7745098],[2.05,15.0245098],[2.1,15.2745098],[2.15,15.5245098],[2.2,15.7745098],[2.25,16.0245098],[2.3,16.2745098],[2.35,16.5245098],[2.4,16.7745098],[2.45,17.0245098],[2.5,17.2745098],[2.55,17.5245098],[2.6,17.7745098],[2.65,18.0245098],[2.7,18.2745098],[2.75,18.5245098],[2.8,18.7745098],[2.85,19.0245098],[2.9,19.2745098],[2.95,19.5245098],[3,19.7745098]],"c":"force4","w":2.4},{"t":"text","p":[550,132.5],"s":"city sky","c":"force4","size":10},{"t":"circle","p":[229.8,162.6,4],"c":"force"},{"t":"text","p":[221.8,154.6],"s":"binoculars","c":"ax","size":10,"a":"end"},{"t":"circle","p":[290,149,4],"c":"force"},{"t":"text","p":[282,141],"s":"10 cm","c":"ax","size":10,"a":"end"},{"t":"circle","p":[490,104,4],"c":"force"},{"t":"text","p":[482,96],"s":"1 m","c":"ax","size":10,"a":"end"}]}
---
Limiting magnitude as a function of the diameter of the objective, on a logarithmic scale, for an eye that unaided reaches magnitude $6$ under a dark sky and magnitude $4$ under a city sky. Every factor of ten in the diameter gains five magnitudes, that is, a factor of one hundred in flux.
:::

## The giant mirrors {#giganti}

In the twentieth century the race for large telescopes was a race for mirrors. The mirror of the Hale telescope on Mount Palomar, five metres in diameter, inaugurated in 1948, remained for decades the largest in the world: a much larger mirror in a single piece becomes too heavy and is deformed by temperature and by tilting. The solution was to divide the mirror into segments. The Keck telescopes, in Hawaii, have ten-metre mirrors formed of 36 hexagonal segments, kept aligned by sensors and actuators with a precision of a few nanometres. The James Webb space telescope, launched on 25 December 2021, has a mirror of six and a half metres formed of eighteen beryllium segments covered with gold, which reflects infrared well. The Extremely Large Telescope of the European observatory, under construction in the Atacama desert, will have a mirror of 39 metres formed of 798 segments.

From the ground, though, a large telescope gathers more light but does not automatically see more detail. The turbulence of the air deforms the images of stars many times a second, and spreads them to about one arcsecond. Large telescopes correct it with adaptive optics, a deformable mirror controlled hundreds of times a second by the measurements of a reference star. Sakura chose the Raca hills precisely because above them the air is stiller than over the lagoon.

## The sky of Raca {#cielo}

When the mirror is finished, the telescope will serve three programmes. The first will follow the eclipses of the planet’s moon, measuring the exact time of the contacts in order to refine its orbit. The second will photograph the auroras that light up the night sky, with a wide-field camera mounted parallel to the tube. The third, the most ambitious, will look for other planets around the star, measuring the minute variations of its light when a planet passes in front of it. For this last one a lot of light must be gathered and measured precisely, more than magnified: it is the task for which a large mirror is really needed.

## Summary {#riassunto}

Kepler’s telescope has an objective that forms a real image and an eyepiece that observes it, with angular magnification $-f_{\text{ob}}/f_{\text{oc}}$. In the focal plane the scale is $s = f\theta$, and the focal ratio sets the brightness of extended images. A concave spherical mirror has its focus at $R/2$ and spherical aberration, which the paraboloid eliminates. Mirrors have won because they reflect all colours alike, are supported from behind and need the right shape only at the surface. The light gathered grows with the square of the diameter, and the limiting magnitude with $5\log_{10}(D/7\ \text{mm})$. Giant mirrors are segmented, and adaptive optics corrects their images for turbulence.

## Check questions {#controllo}

::: esercizio The shorter eyepiece [base]
With an objective of 90 cm, what eyepiece gives a magnification of 90 times?
>>> soluzione
$f_{\text{oc}} = 90/90 = 1.0$ cm.
:::

::: esercizio The focus of the mirror [base]
A concave mirror has a radius of curvature of 3.0 m. Where does the image of a star form?
>>> soluzione
At the focus, $R/2 = 1.5$ m from the mirror.
:::

::: esercizio The scale [medio]
A telescope has a focal length of 10 m. How large in the focal plane is the image of an object one arcsecond wide, $4.85 \times 10^{-6}$ rad?
>>> soluzione
$s = f\theta = 10 \times 4.85 \times 10^{-6} \approx 4.9 \times 10^{-5}$ m, about 49 µm.
:::

::: esercizio The binoculars [medio]
How many magnitudes does a pair of binoculars with 50 mm objectives gain over the naked eye?
>>> soluzione
$5\log_{10}(50/7) \approx 5 \times 0.854 \approx 4.3$ magnitudes.
:::

::: esercizio The four-metre mirror [avanzato]
How many times as much light does a 4 m mirror gather as Sakura’s 30 cm one, and what limiting magnitude does it reach by eye?
>>> soluzione
$(400/30)^2 \approx 178$ times. $m_{\text{lim}} = 6 + 5\log_{10}(4000/7) \approx 6 + 13.8 = 19.8$, a value that by eye is only theoretical, because the background of the sky becomes the limit.
:::

::: esercizio The transit [avanzato]
A planet as large as Earth passes in front of a star with a radius 1.75 times that of the Sun. By what fraction does the light of the star fall? The radius of the Sun is about 109 times that of Earth.
>>> soluzione
The fraction is the ratio between the areas of the discs: $(1/(1.75 \times 109))^2 \approx 2.7 \times 10^{-5}$, about three parts in a hundred thousand.
:::

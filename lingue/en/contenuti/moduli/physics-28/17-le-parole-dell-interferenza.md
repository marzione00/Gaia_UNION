---
id: m17
titolo: The words of interference
sottotitolo: Thirty terms of the interference of light, from superposition to the gravitational wave, each with the meaning it has in these modules and, where it helps, with the misunderstanding people fall into most often between two slits, a soap bubble and an interferometer kilometres long
tipo: glossario
livello: base
minuti: 25
luogo: base
concetti: superposition and phase; path difference; coherence; Young's experiment; intensity of the fringes; interference in thin films; antireflection layers and dielectric mirrors; Michelson interferometer; length measurements with light; gravitational waves; astronomical interferometers; structural colours
fonti: Book of the galaxy, chapter “Interference and interferometers”, from the paragraph “Phase, path and coherence” to the paragraph “Astronomical interferometers”, glossary and summary
---
## How the entries are ordered {#ordine}

The entries follow the path of the planet’s modules: the sum of two waves, coherence, the fringes of the two slits, thin films, interferometers and their limits. Marisol Quintero has collected them for the apprentices of the coatings laboratory of {{colonia}}, who before depositing their first antireflection coating must be able to say why a layer thinner than a micrometre changes the colour of a pane of glass.

## Waves and phase {#fase}

**Superposition.** The principle by which, where two waves meet, the resulting field is the sum of the fields of the single waves. It holds for light in almost all ordinary conditions.

**Phase.** The position of a wave within its cycle, measured in radians or in degrees: a complete cycle is $2\pi$.

**Phase difference.** The gap between the phases of two waves at the same point. It decides whether the waves reinforce or weaken each other.

**Path difference.** The difference between the distances travelled by two waves that have left the same source. A difference of one wavelength is equivalent to a phase difference of $2\pi$.

**Optical path.** The product of the distance travelled and the refractive index of the medium, which counts how many wavelengths fit along the way. In a glass of index 1.5 one millimetre is a millimetre and a half of optical path.

**Constructive interference.** The superposition of waves in phase, with a path difference equal to a whole number of wavelengths; the intensity exceeds the sum of the separate intensities.

**Destructive interference.** The superposition of waves in antiphase, with a path difference equal to an odd number of half wavelengths. *Common misunderstanding:* believing that energy is lost where the waves cancel; it moves to the zones of reinforcement, and the mean is still the sum of the intensities.

## Coherence {#coerenza}

**Coherence.** The property of two waves of keeping a phase relation that is stable in time, a condition for observing steady fringes.

**Coherence length.** The greatest path difference within which a source still produces fringes, about $\lambda^2/\Delta\lambda$: one micrometre for white light, kilometres for a stabilised laser.

**Spatial coherence.** The phase relation between the light arriving at different points of a wavefront. It is reduced when the source is extended, and its measurement gives the diameter of stars.

**Fringe contrast.** The ratio between the difference and the sum of the greatest and the smallest intensity, also called visibility. It is one for perfect fringes and zero where the fringes disappear.

## The fringes of the two slits {#young}

**Fringes.** The bright and dark stripes produced by interference on a screen or on a detector, lines of equal path difference.

**Young’s experiment.** The experiment, presented by Thomas Young at the beginning of the nineteenth century, in which the light of two neighbouring slits produces fringes; it was a decisive proof of the wave nature of light.

**Fringe spacing.** The distance between two consecutive bright fringes, equal to $\lambda L/d$ for two slits a distance $d$ apart and a screen at distance $L$. *Common misunderstanding:* thinking that slits closer together give more closely packed fringes; when they are brought together, the fringes widen.

**Order of a fringe.** The whole number of wavelengths that separates the two paths at a bright fringe: zero for the central fringe.

::: figura libro-young
{"w":760,"h":290,"items":[{"t":"line","p":[150,40,150,110],"c":"ax","w":4},{"t":"line","p":[150,130,150,170],"c":"ax","w":4},{"t":"line","p":[150,190,150,260],"c":"ax","w":4},{"t":"line","p":[680,40,680,260],"c":"ax","w":2.4},{"t":"line","p":[150,120,680,80],"c":"force","w":1.6},{"t":"line","p":[150,180,680,80],"c":"force2","w":1.6},{"t":"line","p":[150,150,680,150],"c":"muted","w":1.2,"dash":true},{"t":"line","p":[150,150,680,80],"c":"muted","w":1.2,"dash":true},{"t":"line","p":[150,120,160.9,177.9],"c":"force4","w":1.4},{"t":"line","p":[150,180,160.9,177.9],"c":"force4","w":3},{"t":"text","p":[174.9,199.9],"s":"d sin θ","c":"force4","size":12,"a":"start"},{"t":"text","p":[138,154],"s":"d","c":"ax","size":13,"a":"end"},{"t":"text","p":[688,84],"s":"P","c":"ax","size":13,"a":"start"},{"t":"text","p":[415,272],"s":"D","c":"ax","size":13},{"t":"line","p":[150,262,680,262],"c":"muted","w":1},{"t":"text","p":[270,140],"s":"θ","c":"muted","size":13},{"t":"text","p":[688,154],"s":"centre","c":"muted","size":11,"a":"start"},{"t":"text","p":[60,150],"s":"plane wave","c":"force3","size":11},{"t":"line","p":[70,60,70,240],"c":"force3","w":1.2},{"t":"line","p":[90,60,90,240],"c":"force3","w":1.2},{"t":"line","p":[110,60,110,240],"c":"force3","w":1.2}]}
---
Geometry of Young’s experiment. For a distant screen the rays that leave the two slits towards the same point are almost parallel, and the path difference is $d\sin\theta$. On the screen bright fringes, where the difference is a whole multiple of the wavelength, alternate with dark fringes.
:::

::: figura libro-frange
{"w":760,"h":285,"items":[{"t":"axes","o":[80,250],"x":[640,"distance from the centre, fringes"],"y":[225,"I/I₀"],"sx":70,"sy":50,"xt":[[0,"−3"],[1,"−2"],[2,"−1"],[3,"0"],[4,"1"],[5,"2"],[6,"3"]],"yt":[[0,"0"],[1,"1"],[2,"2"],[3,"3"],[4,"4"]]},{"t":"plot","o":[80,250],"sx":70,"sy":50,"pts":[[0,4],[0.02,3.9842294],[0.04,3.9371663],[0.06,3.859553],[0.08,3.7526134],[0.1,3.618034],[0.12,3.4579373],[0.14,3.274848],[0.16,3.0716536],[0.18,2.8515586],[0.2,2.618034],[0.22,2.3747626],[0.24,2.125581],[0.26,1.874419],[0.28,1.6252374],[0.3,1.381966],[0.32,1.1484414],[0.34,0.9283464],[0.36,0.725152],[0.38,0.5420627],[0.4,0.381966],[0.42,0.2473866],[0.44,0.140447],[0.46,0.0628337],[0.48,0.0157706],[0.5,0],[0.52,0.0157706],[0.54,0.0628337],[0.56,0.140447],[0.58,0.2473866],[0.6,0.381966],[0.62,0.5420627],[0.64,0.725152],[0.66,0.9283464],[0.68,1.1484414],[0.7,1.381966],[0.72,1.6252374],[0.74,1.874419],[0.76,2.125581],[0.78,2.3747626],[0.8,2.618034],[0.82,2.8515586],[0.84,3.0716536],[0.86,3.274848],[0.88,3.4579373],[0.9,3.618034],[0.92,3.7526134],[0.94,3.859553],[0.96,3.9371663],[0.98,3.9842294],[1,4],[1.02,3.9842294],[1.04,3.9371663],[1.06,3.859553],[1.08,3.7526134],[1.1,3.618034],[1.12,3.4579373],[1.14,3.274848],[1.16,3.0716536],[1.18,2.8515586],[1.2,2.618034],[1.22,2.3747626],[1.24,2.125581],[1.26,1.874419],[1.28,1.6252374],[1.3,1.381966],[1.32,1.1484414],[1.34,0.9283464],[1.36,0.725152],[1.38,0.5420627],[1.4,0.381966],[1.42,0.2473866],[1.44,0.140447],[1.46,0.0628337],[1.48,0.0157706],[1.5,0],[1.52,0.0157706],[1.54,0.0628337],[1.56,0.140447],[1.58,0.2473866],[1.6,0.381966],[1.62,0.5420627],[1.64,0.725152],[1.66,0.9283464],[1.68,1.1484414],[1.7,1.381966],[1.72,1.6252374],[1.74,1.874419],[1.76,2.125581],[1.78,2.3747626],[1.8,2.618034],[1.82,2.8515586],[1.84,3.0716536],[1.86,3.274848],[1.88,3.4579373],[1.9,3.618034],[1.92,3.7526134],[1.94,3.859553],[1.96,3.9371663],[1.98,3.9842294],[2,4],[2.02,3.9842294],[2.04,3.9371663],[2.06,3.859553],[2.08,3.7526134],[2.1,3.618034],[2.12,3.4579373],[2.14,3.274848],[2.16,3.0716536],[2.18,2.8515586],[2.2,2.618034],[2.22,2.3747626],[2.24,2.125581],[2.26,1.874419],[2.28,1.6252374],[2.3,1.381966],[2.32,1.1484414],[2.34,0.9283464],[2.36,0.725152],[2.38,0.5420627],[2.4,0.381966],[2.42,0.2473866],[2.44,0.140447],[2.46,0.0628337],[2.48,0.0157706],[2.5,0],[2.52,0.0157706],[2.54,0.0628337],[2.56,0.140447],[2.58,0.2473866],[2.6,0.381966],[2.62,0.5420627],[2.64,0.725152],[2.66,0.9283464],[2.68,1.1484414],[2.7,1.381966],[2.72,1.6252374],[2.74,1.874419],[2.76,2.125581],[2.78,2.3747626],[2.8,2.618034],[2.82,2.8515586],[2.84,3.0716536],[2.86,3.274848],[2.88,3.4579373],[2.9,3.618034],[2.92,3.7526134],[2.94,3.859553],[2.96,3.9371663],[2.98,3.9842294],[3,4],[3.02,3.9842294],[3.04,3.9371663],[3.06,3.859553],[3.08,3.7526134],[3.1,3.618034],[3.12,3.4579373],[3.14,3.274848],[3.16,3.0716536],[3.18,2.8515586],[3.2,2.618034],[3.22,2.3747626],[3.24,2.125581],[3.26,1.874419],[3.28,1.6252374],[3.3,1.381966],[3.32,1.1484414],[3.34,0.9283464],[3.36,0.725152],[3.38,0.5420627],[3.4,0.381966],[3.42,0.2473866],[3.44,0.140447],[3.46,0.0628337],[3.48,0.0157706],[3.5,0],[3.52,0.0157706],[3.54,0.0628337],[3.56,0.140447],[3.58,0.2473866],[3.6,0.381966],[3.62,0.5420627],[3.64,0.725152],[3.66,0.9283464],[3.68,1.1484414],[3.7,1.381966],[3.72,1.6252374],[3.74,1.874419],[3.76,2.125581],[3.78,2.3747626],[3.8,2.618034],[3.82,2.8515586],[3.84,3.0716536],[3.86,3.274848],[3.88,3.4579373],[3.9,3.618034],[3.92,3.7526134],[3.94,3.859553],[3.96,3.9371663],[3.98,3.9842294],[4,4],[4.02,3.9842294],[4.04,3.9371663],[4.06,3.859553],[4.08,3.7526134],[4.1,3.618034],[4.12,3.4579373],[4.14,3.274848],[4.16,3.0716536],[4.18,2.8515586],[4.2,2.618034],[4.22,2.3747626],[4.24,2.125581],[4.26,1.874419],[4.28,1.6252374],[4.3,1.381966],[4.32,1.1484414],[4.34,0.9283464],[4.36,0.725152],[4.38,0.5420627],[4.4,0.381966],[4.42,0.2473866],[4.44,0.140447],[4.46,0.0628337],[4.48,0.0157706],[4.5,0],[4.52,0.0157706],[4.54,0.0628337],[4.56,0.140447],[4.58,0.2473866],[4.6,0.381966],[4.62,0.5420627],[4.64,0.725152],[4.66,0.9283464],[4.68,1.1484414],[4.7,1.381966],[4.72,1.6252374],[4.74,1.874419],[4.76,2.125581],[4.78,2.3747626],[4.8,2.618034],[4.82,2.8515586],[4.84,3.0716536],[4.86,3.274848],[4.88,3.4579373],[4.9,3.618034],[4.92,3.7526134],[4.94,3.859553],[4.96,3.9371663],[4.98,3.9842294],[5,4],[5.02,3.9842294],[5.04,3.9371663],[5.06,3.859553],[5.08,3.7526134],[5.1,3.618034],[5.12,3.4579373],[5.14,3.274848],[5.16,3.0716536],[5.18,2.8515586],[5.2,2.618034],[5.22,2.3747626],[5.24,2.125581],[5.26,1.874419],[5.28,1.6252374],[5.3,1.381966],[5.32,1.1484414],[5.34,0.9283464],[5.36,0.725152],[5.38,0.5420627],[5.4,0.381966],[5.42,0.2473866],[5.44,0.140447],[5.46,0.0628337],[5.48,0.0157706],[5.5,0],[5.52,0.0157706],[5.54,0.0628337],[5.56,0.140447],[5.58,0.2473866],[5.6,0.381966],[5.62,0.5420627],[5.64,0.725152],[5.66,0.9283464],[5.68,1.1484414],[5.7,1.381966],[5.72,1.6252374],[5.74,1.874419],[5.76,2.125581],[5.78,2.3747626],[5.8,2.618034],[5.82,2.8515586],[5.84,3.0716536],[5.86,3.274848],[5.88,3.4579373],[5.9,3.618034],[5.92,3.7526134],[5.94,3.859553],[5.96,3.9371663],[5.98,3.9842294],[6,4]],"c":"force2","w":2.4},{"t":"plot","o":[80,250],"sx":70,"sy":50,"pts":[[0,2],[6,2]],"c":"muted","w":1.6,"dash":true},{"t":"text","p":[525,150],"s":"average 2I₀","c":"muted","size":10,"a":"start"},{"t":"text","p":[300,54],"s":"4I₀","c":"force2","size":10,"a":"start"}]}
---
Intensity on the screen in Young’s experiment, in units of the intensity $I_0$ of a single slit, as a function of the distance from the centre measured in fringes. The maxima are $4I_0$, the minima zero; the dashed line is the average, $2I_0$, equal to the sum of the two waves without interference.
:::

## Thin films {#film}

**Thin film.** A transparent layer as thick as a few wavelengths or less, such as a soap bubble or a film of oil; the reflections at its two faces interfere.

**Phase inversion on reflection.** The turning upside down of the reflected wave when light passes towards a medium with a higher index, equivalent to an extra half wavelength of path.

**Antireflection coating.** A layer with a thickness equal to a quarter of the wavelength in the material, with an intermediate index, which makes the two reflections cancel. *Common misunderstanding:* believing that the coating absorbs the reflected light; the light that is not reflected is transmitted.

**Dielectric mirror.** A stack of layers of alternately high and low index, each a quarter of a wavelength thick, which reflects almost all the light in a chosen band and shifts that band towards blue when the light arrives at a slant.

**Structural colour.** A colour produced by interference in regular transparent structures, as in the wings of *Morpho* butterflies or in the feathers of the peacock, which changes with the angle of observation.

**Newton’s rings.** The bright and dark rings that appear around the point of contact between a convex lens and a sheet of glass, where the layer of air grows thicker away from the centre.

## Interferometers {#interferometri}

**Beam splitter.** A half-silvered plate that divides a beam into two parts, one reflected and one transmitted, and recombines them on their return.

**Michelson interferometer.** The instrument in which two beams travel along two perpendicular arms and recombine at the splitter; a displacement of a mirror by half a wavelength makes one fringe pass.

**Delay line.** A carriage with mirrors that lengthens or shortens the path of a beam, used in stellar interferometers to make equal the paths of the light of distant telescopes.

**Stellar interferometer.** A set of distant telescopes whose light is combined with equal paths, to obtain the resolving power of a telescope as large as the distance between them.

**Sagnac effect.** The path difference between two beams that travel in opposite directions round a rotating ring, proportional to the area of the ring and to the angular velocity; it is the principle of fibre-optic gyroscopes.

**Interferogram.** The map of the fringes produced by comparing two waves or two images, like the radar images of the ground taken from the same orbit at different times.

## Measurements and limits {#limiti}

**Shot noise.** The random fluctuation of the number of photons that reach the detector, which limits the precision of the phase to about $1/\sqrt N$ for $N$ photons.

**Synthetic wavelength.** The length $\lambda_1\lambda_2/|\lambda_1-\lambda_2|$ as which two neighbouring wavelengths used together behave, which makes it possible to measure absolute distances without counting all the fringes.

**Gravitational wave.** A deformation of space that propagates at the speed of light, alternately lengthening and shortening the arms of an interferometer; LIGO revealed the first one in 2015.

## To check the entries {#verifica}

::: esercizio The fringe spacing [base]
Two slits 0.25 mm apart are lit with light of 600 nm. How far apart are the bright fringes on a screen 2.0 m away?
>>> soluzione
$\lambda L/d = 600 \times 10^{-9} \times 2.0/0.25 \times 10^{-3} = 4.8 \times 10^{-3}$ m, about 4.8 mm.
:::

::: esercizio The quarter-wave coating [base]
How thick must an antireflection coating of index 1.38 be for light of 550 nm?
>>> soluzione
$d = \lambda/(4n) = 550/(4 \times 1.38) \approx 100$ nm.
:::

---
unit: physics-28
titolo: Interference and interferometers
sottotitolo: Light as a wave superposed on itself, from Young’s experiment to thin films, from the Michelson interferometer to gravitational-wave detectors and radio telescopes as large as the Earth
volume: Physics volume
fonte: Original text; main reference D. Halliday, R. Resnick, J. Walker, Fundamentals of Physics, 12th ed., modules 35.1-35.5
---

## Before you start {#apertura}

On 14 September 2015, at 9:50:45 universal time, the two detectors of the LIGO observatory, at Hanford in Washington State and at Livingston in Louisiana, recorded the same signal within seven thousandths of a second of each other: an oscillation that in two tenths of a second rose in frequency from $35$ to $250$ Hz and then died out. It was the passage of a gravitational wave produced, more than a billion light years away, by the merger of two black holes of about $36$ and $29$ solar masses. The wave had lengthened and shortened the four-kilometre arms of the detectors by a few thousandths of the diameter of a proton.

The instrument that made such a small measurement possible is a nineteenth-century idea: the **interferometer**, which divides a beam of light in two, sends it along two paths and then recombines it. If the paths change by a fraction of a wavelength, the light that comes out changes. The interferometer transforms a difference in length into a difference in intensity, and the wavelength of light becomes the ruler.

This chapter deals with **interference**, the phenomenon by which two coherent waves that are superposed reinforce or cancel each other according to their phase difference. We start from the experiment with which Thomas Young demonstrated the wave nature of light at the beginning of the nineteenth century, move on to the colours of thin films and to the antireflection coatings of telescope optics, to the Michelson interferometer and to gravitational-wave detectors, and arrive at astronomical interferometers, which combine the light of telescopes thousands of kilometres apart. The chapter [Waves and superposition](unit:physics-17) introduced the superposition of mechanical waves; [Electromagnetic waves and the pressure of light](unit:physics-26) showed that light is an electromagnetic wave.

::: obiettivi
- calculate the phase difference produced by a path difference and by a medium of index $n$;
- explain why interference requires coherent sources and estimate the coherence length;
- apply the conditions for maxima and minima in Young’s experiment and calculate the distance between the fringes;
- calculate the intensity of the fringes with the law $I=4I_0\cos^2(\phi/2)$;
- use the interference conditions in thin films and design an antireflection coating;
- describe the Michelson interferometer and calculate the shift of the fringes;
- estimate the change in length produced by a gravitational wave in the arms of LIGO and Virgo;
- calculate the resolution of an astronomical interferometer and apply it to the Event Horizon Telescope.
:::

## Phase, path and coherence {#fase}

In the seventeenth century Christiaan Huygens proposed describing the propagation of light with a geometric principle: every point of a wavefront behaves as a source of secondary spherical waves, and the new wavefront is the envelope of these waves. The principle explains reflection and refraction; applied to a medium in which light is slower, it leads to Snell’s law if the speed in the medium is $c/n$. In a medium of index $n$ the frequency of the light stays the same and the wavelength shortens to $\lambda/n$.

Two waves of the same frequency that arrive at a point after covering different paths have a **phase difference** proportional to the path difference $\Delta L$:

$$\phi=2\pi\,\frac{\Delta L}{\lambda}.$$

If $\Delta L$ is a whole multiple of $\lambda$, the waves arrive in phase and reinforce each other: **constructive interference**. If it is an odd multiple of $\lambda/2$, they arrive in antiphase and cancel: **destructive interference**. If the waves cross different media what counts is the **optical path**, the product $nL$ of the thickness and the refractive index, because a stretch of glass contains $n$ times more wavelengths than the same stretch of vacuum.

Interference is observed only if the phase difference between the two waves stays constant in time. Two separate light bulbs produce waves that are superposed without stable fringes: each atom emits short wave trains, with random phases, and the fringes shift billions of times per second, disappearing in the average. Waves able to interfere are called **coherent**, and in practice they are obtained by dividing in two the light of the same source. Even so interference has a limit: a wave train has a finite length, the **coherence length**, approximately $\lambda^2/\Delta\lambda$ for a source of spectral width $\Delta\lambda$. For white light, with $\Delta\lambda\approx300$ nm around $550$ nm, it is about one micrometre; for the red line of a neon lamp a few centimetres; for a stabilised laser it can exceed kilometres. The two halves of the beam must cover paths that differ by less than the coherence length.

## Young’s experiment {#young}

Between 1801 and 1803 Thomas Young illuminated two small, closely spaced slits with sunlight that had passed through a pinhole, and observed a series of light and dark bands on a screen. The two slits behave as two coherent sources, because they receive the light from the same wavefront; at each point of the screen two waves arrive that have covered different paths.

If the slits are $d$ apart and the screen is at a much greater distance $D$, the rays that reach a point of the screen at angle $\theta$ are almost parallel, and the path difference is $d\sin\theta$, as figure 1 shows.

::: figura young
{"w":760,"h":290,"items":[{"t":"line","p":[150,40,150,110],"c":"ax","w":4},{"t":"line","p":[150,130,150,170],"c":"ax","w":4},{"t":"line","p":[150,190,150,260],"c":"ax","w":4},{"t":"line","p":[680,40,680,260],"c":"ax","w":2.4},{"t":"line","p":[150,120,680,80],"c":"force","w":1.6},{"t":"line","p":[150,180,680,80],"c":"force2","w":1.6},{"t":"line","p":[150,150,680,150],"c":"muted","w":1.2,"dash":true},{"t":"line","p":[150,150,680,80],"c":"muted","w":1.2,"dash":true},{"t":"line","p":[150,120,160.9,177.9],"c":"force4","w":1.4},{"t":"line","p":[150,180,160.9,177.9],"c":"force4","w":3},{"t":"text","p":[174.9,199.9],"s":"d sin θ","c":"force4","size":12,"a":"start"},{"t":"text","p":[138,154],"s":"d","c":"ax","size":13,"a":"end"},{"t":"text","p":[688,84],"s":"P","c":"ax","size":13,"a":"start"},{"t":"text","p":[415,272],"s":"D","c":"ax","size":13},{"t":"line","p":[150,262,680,262],"c":"muted","w":1},{"t":"text","p":[270,140],"s":"θ","c":"muted","size":13},{"t":"text","p":[688,154],"s":"centre","c":"muted","size":11,"a":"start"},{"t":"text","p":[60,150],"s":"plane wave","c":"force3","size":11},{"t":"line","p":[70,60,70,240],"c":"force3","w":1.2},{"t":"line","p":[90,60,90,240],"c":"force3","w":1.2},{"t":"line","p":[110,60,110,240],"c":"force3","w":1.2}]}
---
Geometry of Young’s experiment. For a distant screen the rays that leave the two slits towards the same point are almost parallel, and the path difference is $d\sin\theta$. On the screen bright fringes, where the difference is a whole multiple of the wavelength, alternate with dark fringes.
:::

::: legge Young’s fringes
The intensity maxima are at the angles for which

$$d\sin\theta=m\lambda,\qquad m=0,\pm1,\pm2,\dots$$

and the minima where $d\sin\theta=(m+\tfrac12)\lambda$. For small angles the bright fringes on the screen are equally spaced, with separation

$$\Delta y=\frac{\lambda D}{d}.$$
:::

With red light of $633$ nm, slits $0.25$ mm apart and a screen at $1$ m, the fringes are about $2.5$ mm apart: enough to see them with the naked eye. By measuring $\Delta y$, $D$ and $d$, Young obtained the first measurement of the wavelength of visible light, and found values of about half a micrometre, too small to have been suspected before. With white light the central fringe is white, because for $m=0$ all the colours are in phase, and the side fringes take on colours and quickly blend together.

For a century the wave theory had to compete with Newton’s corpuscular theory. Young’s experiment, then Augustin Fresnel’s theory of diffraction and the measurement by Léon Foucault, who in 1850 showed that light is slower in water than in air as the wave theory predicted, closed the question for the whole of the nineteenth century. The twentieth would reopen it with photons: today Young’s experiment is also carried out by sending one photon at a time, and the fringes appear slowly, point after point, as a probability distribution.

## The intensity of the fringes {#intensita}

Young’s fringes shade off gradually: the intensity varies continuously between maxima and minima. If each slit alone produces the intensity $I_0$ on the screen, the two waves have fields of equal amplitude $E_0$ out of phase by $\phi=2\pi d\sin\theta/\lambda$. The resultant field is the sum of two sinusoids out of phase, which has amplitude $2E_0\cos(\phi/2)$; the intensity, proportional to the square of the amplitude, is therefore:

::: legge Intensity in two-wave interference
$$I=4I_0\cos^2\frac{\phi}{2},\qquad \phi=\frac{2\pi d}{\lambda}\sin\theta .$$

At the maxima the intensity is four times that of a single wave, at the minima it is zero, and the average over many fringes is $2I_0$.
:::

The factor of four seems to create energy from nothing, and the average resolves the paradox: the energy missing from the dark fringes is found in the bright ones, and on average the screen receives $2I_0$, the sum of the two waves. Interference neither creates nor destroys energy; it redistributes it in space. Figure 2 shows the trend.

::: figura frange
{"w":760,"h":285,"items":[{"t":"axes","o":[80,250],"x":[640,"distance from the centre, fringes"],"y":[225,"I/I₀"],"sx":70,"sy":50,"xt":[[0,"−3"],[1,"−2"],[2,"−1"],[3,"0"],[4,"1"],[5,"2"],[6,"3"]],"yt":[[0,"0"],[1,"1"],[2,"2"],[3,"3"],[4,"4"]]},{"t":"plot","o":[80,250],"sx":70,"sy":50,"pts":[[0,4],[0.02,3.9842294],[0.04,3.9371663],[0.06,3.859553],[0.08,3.7526134],[0.1,3.618034],[0.12,3.4579373],[0.14,3.274848],[0.16,3.0716536],[0.18,2.8515586],[0.2,2.618034],[0.22,2.3747626],[0.24,2.125581],[0.26,1.874419],[0.28,1.6252374],[0.3,1.381966],[0.32,1.1484414],[0.34,0.9283464],[0.36,0.725152],[0.38,0.5420627],[0.4,0.381966],[0.42,0.2473866],[0.44,0.140447],[0.46,0.0628337],[0.48,0.0157706],[0.5,0],[0.52,0.0157706],[0.54,0.0628337],[0.56,0.140447],[0.58,0.2473866],[0.6,0.381966],[0.62,0.5420627],[0.64,0.725152],[0.66,0.9283464],[0.68,1.1484414],[0.7,1.381966],[0.72,1.6252374],[0.74,1.874419],[0.76,2.125581],[0.78,2.3747626],[0.8,2.618034],[0.82,2.8515586],[0.84,3.0716536],[0.86,3.274848],[0.88,3.4579373],[0.9,3.618034],[0.92,3.7526134],[0.94,3.859553],[0.96,3.9371663],[0.98,3.9842294],[1,4],[1.02,3.9842294],[1.04,3.9371663],[1.06,3.859553],[1.08,3.7526134],[1.1,3.618034],[1.12,3.4579373],[1.14,3.274848],[1.16,3.0716536],[1.18,2.8515586],[1.2,2.618034],[1.22,2.3747626],[1.24,2.125581],[1.26,1.874419],[1.28,1.6252374],[1.3,1.381966],[1.32,1.1484414],[1.34,0.9283464],[1.36,0.725152],[1.38,0.5420627],[1.4,0.381966],[1.42,0.2473866],[1.44,0.140447],[1.46,0.0628337],[1.48,0.0157706],[1.5,0],[1.52,0.0157706],[1.54,0.0628337],[1.56,0.140447],[1.58,0.2473866],[1.6,0.381966],[1.62,0.5420627],[1.64,0.725152],[1.66,0.9283464],[1.68,1.1484414],[1.7,1.381966],[1.72,1.6252374],[1.74,1.874419],[1.76,2.125581],[1.78,2.3747626],[1.8,2.618034],[1.82,2.8515586],[1.84,3.0716536],[1.86,3.274848],[1.88,3.4579373],[1.9,3.618034],[1.92,3.7526134],[1.94,3.859553],[1.96,3.9371663],[1.98,3.9842294],[2,4],[2.02,3.9842294],[2.04,3.9371663],[2.06,3.859553],[2.08,3.7526134],[2.1,3.618034],[2.12,3.4579373],[2.14,3.274848],[2.16,3.0716536],[2.18,2.8515586],[2.2,2.618034],[2.22,2.3747626],[2.24,2.125581],[2.26,1.874419],[2.28,1.6252374],[2.3,1.381966],[2.32,1.1484414],[2.34,0.9283464],[2.36,0.725152],[2.38,0.5420627],[2.4,0.381966],[2.42,0.2473866],[2.44,0.140447],[2.46,0.0628337],[2.48,0.0157706],[2.5,0],[2.52,0.0157706],[2.54,0.0628337],[2.56,0.140447],[2.58,0.2473866],[2.6,0.381966],[2.62,0.5420627],[2.64,0.725152],[2.66,0.9283464],[2.68,1.1484414],[2.7,1.381966],[2.72,1.6252374],[2.74,1.874419],[2.76,2.125581],[2.78,2.3747626],[2.8,2.618034],[2.82,2.8515586],[2.84,3.0716536],[2.86,3.274848],[2.88,3.4579373],[2.9,3.618034],[2.92,3.7526134],[2.94,3.859553],[2.96,3.9371663],[2.98,3.9842294],[3,4],[3.02,3.9842294],[3.04,3.9371663],[3.06,3.859553],[3.08,3.7526134],[3.1,3.618034],[3.12,3.4579373],[3.14,3.274848],[3.16,3.0716536],[3.18,2.8515586],[3.2,2.618034],[3.22,2.3747626],[3.24,2.125581],[3.26,1.874419],[3.28,1.6252374],[3.3,1.381966],[3.32,1.1484414],[3.34,0.9283464],[3.36,0.725152],[3.38,0.5420627],[3.4,0.381966],[3.42,0.2473866],[3.44,0.140447],[3.46,0.0628337],[3.48,0.0157706],[3.5,0],[3.52,0.0157706],[3.54,0.0628337],[3.56,0.140447],[3.58,0.2473866],[3.6,0.381966],[3.62,0.5420627],[3.64,0.725152],[3.66,0.9283464],[3.68,1.1484414],[3.7,1.381966],[3.72,1.6252374],[3.74,1.874419],[3.76,2.125581],[3.78,2.3747626],[3.8,2.618034],[3.82,2.8515586],[3.84,3.0716536],[3.86,3.274848],[3.88,3.4579373],[3.9,3.618034],[3.92,3.7526134],[3.94,3.859553],[3.96,3.9371663],[3.98,3.9842294],[4,4],[4.02,3.9842294],[4.04,3.9371663],[4.06,3.859553],[4.08,3.7526134],[4.1,3.618034],[4.12,3.4579373],[4.14,3.274848],[4.16,3.0716536],[4.18,2.8515586],[4.2,2.618034],[4.22,2.3747626],[4.24,2.125581],[4.26,1.874419],[4.28,1.6252374],[4.3,1.381966],[4.32,1.1484414],[4.34,0.9283464],[4.36,0.725152],[4.38,0.5420627],[4.4,0.381966],[4.42,0.2473866],[4.44,0.140447],[4.46,0.0628337],[4.48,0.0157706],[4.5,0],[4.52,0.0157706],[4.54,0.0628337],[4.56,0.140447],[4.58,0.2473866],[4.6,0.381966],[4.62,0.5420627],[4.64,0.725152],[4.66,0.9283464],[4.68,1.1484414],[4.7,1.381966],[4.72,1.6252374],[4.74,1.874419],[4.76,2.125581],[4.78,2.3747626],[4.8,2.618034],[4.82,2.8515586],[4.84,3.0716536],[4.86,3.274848],[4.88,3.4579373],[4.9,3.618034],[4.92,3.7526134],[4.94,3.859553],[4.96,3.9371663],[4.98,3.9842294],[5,4],[5.02,3.9842294],[5.04,3.9371663],[5.06,3.859553],[5.08,3.7526134],[5.1,3.618034],[5.12,3.4579373],[5.14,3.274848],[5.16,3.0716536],[5.18,2.8515586],[5.2,2.618034],[5.22,2.3747626],[5.24,2.125581],[5.26,1.874419],[5.28,1.6252374],[5.3,1.381966],[5.32,1.1484414],[5.34,0.9283464],[5.36,0.725152],[5.38,0.5420627],[5.4,0.381966],[5.42,0.2473866],[5.44,0.140447],[5.46,0.0628337],[5.48,0.0157706],[5.5,0],[5.52,0.0157706],[5.54,0.0628337],[5.56,0.140447],[5.58,0.2473866],[5.6,0.381966],[5.62,0.5420627],[5.64,0.725152],[5.66,0.9283464],[5.68,1.1484414],[5.7,1.381966],[5.72,1.6252374],[5.74,1.874419],[5.76,2.125581],[5.78,2.3747626],[5.8,2.618034],[5.82,2.8515586],[5.84,3.0716536],[5.86,3.274848],[5.88,3.4579373],[5.9,3.618034],[5.92,3.7526134],[5.94,3.859553],[5.96,3.9371663],[5.98,3.9842294],[6,4]],"c":"force2","w":2.4},{"t":"plot","o":[80,250],"sx":70,"sy":50,"pts":[[0,2],[6,2]],"c":"muted","w":1.6,"dash":true},{"t":"text","p":[525,150],"s":"average 2I₀","c":"muted","size":10,"a":"start"},{"t":"text","p":[300,54],"s":"4I₀","c":"force2","size":10,"a":"start"}]}
---
Intensity on the screen in Young’s experiment, in units of the intensity $I_0$ of a single slit, as a function of the distance from the centre measured in fringes. The maxima are $4I_0$, the minima zero; the dashed line is the average, $2I_0$, equal to the sum of the two waves without interference.
:::

If the two waves have different amplitudes, the minima are no longer zero and the contrast of the fringes decreases. The contrast, or **visibility**, $V=(I_{\max}-I_{\min})/(I_{\max}+I_{\min})$, is $1$ for equal, perfectly coherent waves and decreases if the waves are different or not very coherent. In astronomy the visibility of the fringes produced by the light of a star in two telescopes is precisely the quantity measured, because it depends on the shape and size of the star.

## Thin films {#film}

Soap bubbles, oil stains on wet asphalt and the wings of some insects show colours that change with the angle of observation. They are interference colours: the light is reflected partly at the upper surface of a thin layer and partly at the lower one, and the two reflected waves are superposed.

To calculate the phase difference we need two ingredients. The first is the path: at almost perpendicular incidence the wave reflected by the lower surface covers the thickness $L$ twice more, in the medium of index $n$, so the additional optical path is $2nL$. The second is the reflection: a wave that is reflected by a medium with a larger index than the one it comes from undergoes a phase jump of half a cycle, like a string fixed at one end; when it is reflected by a medium of smaller index it does not.

::: legge Interference in a thin film
At perpendicular incidence, if only one of the two reflections involves the half-cycle jump, as in a soap bubble in air, the reflected light has maxima for

$$2nL=\left(m+\tfrac12\right)\lambda$$

and minima for $2nL=m\lambda$. If the reflections with a jump are two, or none, the conditions are exchanged.
:::

A soap film with index $1.33$ and thickness $100$ nm reinforces by reflection light of wavelength $4nL/(2m+1)$, that is, about $532$ nm for $m=0$: it appears green. Where the film thins out, at the top of a bubble about to burst, it becomes black, because with $L$ much smaller than the wavelength the path difference is negligible and only the phase jump remains, which makes the interference destructive for every colour.

The same physics serves to eliminate reflections. Each uncoated glass surface reflects about $4$ per cent of the light; a telescope or a camera with ten surfaces would lose a third of the light and would produce ghost images. An **antireflection coating** is a transparent layer of index intermediate between air and glass, such as magnesium fluoride with $n=1.38$, a quarter of a wavelength thick in the material: $L=\lambda/(4n)$. Both reflections take place at a more refractive medium and undergo the same phase jump; the path difference $2nL=\lambda/2$ puts them in antiphase, and the reflected light cancels, almost entirely for the design wavelength. For $550$ nm the thickness is about $100$ nm. The light removed from the reflection passes into the glass, and the coating increases the transmission. Figure 3 shows the two cases.

::: figura film
{"w":760,"h":245,"items":[{"t":"text","p":[190,20],"s":"soap film in air","c":"ax","size":12},{"t":"rect","p":[40,80,300,40],"c":"muted","r":0},{"t":"poly","pts":[[40,120],[340,120],[340,180],[40,180]],"close":true,"c":"ax","w":1},{"t":"line","p":[40,80,340,80],"c":"ax","w":1.2},{"t":"line","p":[40,120,340,120],"c":"ax","w":1.2},{"t":"arrow","p":[80,45,115,80],"c":"force","w":2,"head":8},{"t":"arrow","p":[115,80,150,45],"c":"force3","w":2,"head":8},{"t":"line","p":[115,80,150,120],"c":"force","w":1.6},{"t":"line","p":[150,120,185,80],"c":"force","w":1.6},{"t":"arrow","p":[185,80,220,45],"c":"force2","w":2,"head":8},{"t":"text","p":[158,42],"s":"1","c":"force3","size":12},{"t":"text","p":[228,42],"s":"2","c":"force2","size":12},{"t":"text","p":[332,105],"s":"soap, n = 1.33","c":"force2","size":11,"a":"end"},{"t":"text","p":[332,155],"s":"air","c":"ax","size":11,"a":"end"},{"t":"text","p":[190,205],"s":"phase jump only in wave 1","c":"muted","size":11},{"t":"text","p":[190,225],"s":"thickness L, additional path 2nL","c":"muted","size":10},{"t":"text","p":[570,20],"s":"antireflection on glass","c":"ax","size":12},{"t":"rect","p":[420,80,300,40],"c":"muted","r":0},{"t":"poly","pts":[[420,120],[720,120],[720,180],[420,180]],"close":true,"c":"ax","w":1},{"t":"line","p":[420,80,720,80],"c":"ax","w":1.2},{"t":"line","p":[420,120,720,120],"c":"ax","w":1.2},{"t":"arrow","p":[460,45,495,80],"c":"force","w":2,"head":8},{"t":"arrow","p":[495,80,530,45],"c":"force3","w":2,"head":8},{"t":"line","p":[495,80,530,120],"c":"force","w":1.6},{"t":"line","p":[530,120,565,80],"c":"force","w":1.6},{"t":"arrow","p":[565,80,600,45],"c":"force2","w":2,"head":8},{"t":"text","p":[538,42],"s":"1","c":"force3","size":12},{"t":"text","p":[608,42],"s":"2","c":"force2","size":12},{"t":"text","p":[712,105],"s":"MgF₂, n = 1.38","c":"force4","size":11,"a":"end"},{"t":"text","p":[712,155],"s":"glass, n = 1.5","c":"ax","size":11,"a":"end"},{"t":"text","p":[570,205],"s":"phase jump in both waves","c":"muted","size":11},{"t":"text","p":[570,225],"s":"thickness L, additional path 2nL","c":"muted","size":10}]}
---
Reflections at a thin layer. On the left a soap film in air: only one reflection inverts the phase. On the right an antireflection coating on glass: both reflections invert the phase, and a thickness of a quarter of a wavelength in the material puts the two reflected waves in antiphase.
:::

The optics of telescopes and astronomical instruments use multilayer coatings, designed to reduce reflections over wide ranges of wavelength, and interference filters, stacks of dozens of layers that transmit only a narrow band around a spectral line, such as the red line of hydrogen at $656$ nm. With these filters the nebulae of ionised hydrogen and the prominences of the Sun are photographed.

## The Michelson interferometer {#michelson}

In 1881 Albert Michelson built an instrument destined to become one of the most important in physics. A beam of light strikes a half-reflecting plate, the beam splitter, inclined at $45°$: half of the light continues towards a mirror, half is reflected towards a second mirror placed along a perpendicular arm. The two beams come back, recombine at the splitter and reach a detector. Figure 4 shows the layout.

::: figura michelson
{"w":760,"h":320,"items":[{"t":"rect","p":[40,155,70,30],"c":"force","r":4},{"t":"text","p":[75,205],"s":"laser","c":"force","size":11},{"t":"line","p":[308,192,352,148],"c":"ax","w":3.2},{"t":"text","p":[360,204],"s":"splitter","c":"ax","size":11,"a":"start"},{"t":"line","p":[650,140,650,200],"c":"body","w":5},{"t":"text","p":[650,215],"s":"mirror 1","c":"body","size":11},{"t":"line","p":[300,40,360,40],"c":"body","w":5},{"t":"text","p":[372,44],"s":"mirror 2","c":"body","size":11,"a":"start"},{"t":"rect","p":[310,290,40,18],"c":"force3","r":3},{"t":"text","p":[372,304],"s":"detector","c":"force3","size":11,"a":"start"},{"t":"line","p":[110,170,330,170],"c":"force","w":2},{"t":"line","p":[330,170,650,170],"c":"force","w":2},{"t":"line","p":[330,170,330,40],"c":"force2","w":2},{"t":"line","p":[330,170,330,290],"c":"force3","w":2.2},{"t":"text","p":[490,160],"s":"arm L₁","c":"force","size":11},{"t":"text","p":[300,100],"s":"arm L₂","c":"force2","size":11,"a":"end"},{"t":"arrow","p":[660,170,700,170],"c":"muted","w":1.4,"head":8},{"t":"text","p":[700,190],"s":"λ/4","c":"muted","size":11}]}
---
Layout of the Michelson interferometer. The beam splitter separates the laser light along two perpendicular arms; the mirrors send it back and the two beams recombine at the detector. If one arm lengthens by $\lambda/4$, the path difference changes by $\lambda/2$ and a bright fringe becomes dark.
:::

If the two arms have lengths $L_1$ and $L_2$, the path difference is $\Delta=2(L_1-L_2)$, because each arm is covered twice. With ideal arms and beams of equal intensity, the intensity at the detector is:

::: legge Output of a Michelson interferometer
$$I=I_0\cos^2\frac{\pi\Delta}{\lambda},\qquad \Delta=2(L_1-L_2).$$

Moving a mirror by $\lambda/2$ changes the path difference by one wavelength and a whole fringe passes at the detector. By counting $N$ fringes a displacement $N\lambda/2$ is measured.
:::

With a $1064$ nm laser, the wavelength of the lasers of gravitational-wave detectors, a path difference of $266$ nm, a quarter of a wavelength, halves the intensity; $532$ nm cancel it. This is the model in the lab of this unit.

In 1887 Michelson and Edward Morley used an interferometer mounted on a slab of stone floating in mercury, with a path lengthened by multiple reflections to about $11$ m, to look for the difference in the speed of light in the two arms due to the motion of the Earth through the ether, the hypothetical medium of light waves. They expected a shift of about $0.4$ fringes on rotating the instrument; they measured less than a twentieth of that value. The null result was one of the clues from which special relativity was born, the theme of the chapter [Special relativity](unit:physics-36). Michelson then used the interferometer to compare the standard metre with the wavelength of the red line of cadmium, opening the way to the definition of the metre based on light.

## Gravitational waves: LIGO and Virgo {#ligo}

General relativity predicts that accelerated masses produce **gravitational waves**, disturbances of spacetime that travel at the speed of light. A wave that crosses an interferometer perpendicularly to the plane of the arms lengthens one arm and shortens the other, then reverses the effect half a period later. The amplitude of the wave is expressed by the **strain** $h$, the relative change in length: an arm of length $L$ changes by about $hL/2$, and the difference between the two arms by about $hL$.

The waves that reach the Earth from the most intense sources, the mergers of black holes and neutron stars, have $h\approx10^{-21}$. With $4$ km arms the difference in length is a few $10^{-18}$ m. To measure it, the LIGO interferometers are Michelson interferometers with three decisive refinements. Each arm contains an optical cavity in which the light bounces between two mirrors some hundreds of times before returning to the splitter, multiplying the effect. The laser power is built up by a mirror that sends back into the interferometer the light coming out on the laser side, and hundreds of kilowatts circulate in the cavities. The mirrors, cylinders of fused silica weighing $40$ kg, hang from multiple pendulums that isolate them from the vibrations of the ground, in high-vacuum tubes kilometres long. The interferometer works close to a dark fringe, where a small change in path produces a measurable variation of light.

After the first signal of September 2015, called GW150914, observations have multiplied. In 2017 the European interferometer Virgo, at Cascina near Pisa, with $3$ km arms, joined the network, and the trio of detectors made it possible to locate the sources in the sky. On 17 August 2017 the detectors recorded the merger of two neutron stars, GW170817; $1.7$ seconds later the Fermi satellite observed a flash of gamma rays, and in the following hours telescopes found the light of the explosion in a galaxy about $40$ megaparsecs away. The time difference between the two signals, after a journey of more than a hundred million years, showed that gravitational waves travel at the speed of light to within one part in $10^{15}$. In the catalogue published in August 2025 by the LIGO, Virgo and KAGRA collaborations, which includes the first part of the fourth observing period, there are $218$ candidates. Figure 5 compares the scales involved.

::: figura ligo
{"w":760,"h":235,"items":[{"t":"line","p":[50,170,717,170],"c":"ax","w":1.6},{"t":"line","p":[79,170,79,176],"c":"ax","w":1.2},{"t":"text","p":[79,194],"s":"10⁻¹⁸ m","c":"ax","size":10},{"t":"line","p":[137,170,137,176],"c":"ax","w":1.2},{"t":"text","p":[137,194],"s":"10⁻¹⁶ m","c":"ax","size":10},{"t":"line","p":[195,170,195,176],"c":"ax","w":1.2},{"t":"text","p":[195,194],"s":"10⁻¹⁴ m","c":"ax","size":10},{"t":"line","p":[253,170,253,176],"c":"ax","w":1.2},{"t":"text","p":[253,194],"s":"10⁻¹² m","c":"ax","size":10},{"t":"line","p":[311,170,311,176],"c":"ax","w":1.2},{"t":"text","p":[311,194],"s":"10⁻¹⁰ m","c":"ax","size":10},{"t":"line","p":[369,170,369,176],"c":"ax","w":1.2},{"t":"text","p":[369,194],"s":"10⁻⁸ m","c":"ax","size":10},{"t":"line","p":[427,170,427,176],"c":"ax","w":1.2},{"t":"text","p":[427,194],"s":"10⁻⁶ m","c":"ax","size":10},{"t":"line","p":[485,170,485,176],"c":"ax","w":1.2},{"t":"text","p":[485,194],"s":"10⁻⁴ m","c":"ax","size":10},{"t":"line","p":[543,170,543,176],"c":"ax","w":1.2},{"t":"text","p":[543,194],"s":"10⁻² m","c":"ax","size":10},{"t":"line","p":[601,170,601,176],"c":"ax","w":1.2},{"t":"text","p":[601,194],"s":"10⁰ m","c":"ax","size":10},{"t":"line","p":[659,170,659,176],"c":"ax","w":1.2},{"t":"text","p":[659,194],"s":"10² m","c":"ax","size":10},{"t":"line","p":[717,170,717,176],"c":"ax","w":1.2},{"t":"text","p":[717,194],"s":"10⁴ m","c":"ax","size":10},{"t":"line","p":[705.5,170,705.5,108],"c":"force2","w":1.6},{"t":"circle","p":[705.5,170,4.5],"c":"force2"},{"t":"text","p":[713.5,100],"s":"LIGO arm, 4 km","c":"force2","size":11,"a":"end"},{"t":"line","p":[427.8,170,427.8,138],"c":"force","w":1.6},{"t":"circle","p":[427.8,170,4.5],"c":"force"},{"t":"text","p":[427.8,130],"s":"laser, 1064 nm","c":"force","size":11},{"t":"line","p":[311,170,311,108],"c":"muted","w":1.6},{"t":"circle","p":[311,170,4.5],"c":"muted"},{"t":"text","p":[311,100],"s":"atom, 10⁻¹⁰ m","c":"muted","size":11},{"t":"line","p":[172.7,170,172.7,138],"c":"muted","w":1.6},{"t":"circle","p":[172.7,170,4.5],"c":"muted"},{"t":"text","p":[172.7,130],"s":"proton, 1.7·10⁻¹⁵ m","c":"muted","size":11},{"t":"line","p":[96.5,170,96.5,108],"c":"force4","w":1.6},{"t":"circle","p":[96.5,170,4.5],"c":"force4"},{"t":"text","p":[96.5,100],"s":"change hL, 4·10⁻¹⁸ m","c":"force4","size":11,"a":"start"},{"t":"text","p":[717,220],"s":"length","c":"ax","size":11,"a":"end"}]}
---
Lengths involved in detecting a gravitational wave, on a logarithmic scale: the LIGO arm, the wavelength of the laser, the diameter of an atom and of a proton, and the change in length produced by a wave with $h=10^{-21}$, a few thousandths of the diameter of a proton.
:::

Detectors on the ground cannot observe waves with a frequency below a few hertz, because the vibrations of the ground and the variations of local gravity mask them. For low-frequency waves, produced by black holes of millions of solar masses at the centres of galaxies, the European Space Agency approved the LISA mission in January 2024: three satellites in orbit around the Sun, $2.5$ million kilometres from one another, exchanging laser beams, with launch planned for around 2035.

## Astronomical interferometers {#stelle}

A telescope of diameter $D$ does not distinguish details smaller than an angle of the order of $\lambda/D$, because of the diffraction treated in the chapter [Diffraction and resolving power](unit:physics-29). Combining the light of two telescopes $B$ apart gives fringes whose visibility depends on the structure of the source on angular scales of the order of $\lambda/B$. An interferometer with baseline $B$ therefore has a resolution comparable to that of a telescope of diameter $B$.

::: legge Resolution of an interferometer
An interferometer with baseline $B$ distinguishes structures with angular scale

$$\theta\approx\frac{\lambda}{B}\quad\text{in radians}.$$

Multiplying by $206{,}265$ gives arcseconds.
:::

In December 1920 Michelson and Francis Pease mounted on the $2.5$ m telescope of Mount Wilson a steel beam $6$ m long with two pairs of movable mirrors, and measured the distance between the mirrors at which the fringes produced by the light of Betelgeuse disappeared. From it they derived an angular diameter of about $0.047''$: for the first time the size of a star other than the Sun was measured. Today the interferometer of ESO’s Very Large Telescope, in Chile, combines the light of telescopes up to more than a hundred metres apart and measures the shape of stars and the orbits of the stars around the black hole at the centre of the Galaxy.

In radio astronomy interferometry is the rule, because the wavelength is long and a single radio telescope sees few details. A $100$ m antenna at $21$ cm resolves about $9'$; the Very Large Array, in New Mexico, combines $27$ antennas over baselines of up to $36$ km; ALMA, at an altitude of $5000$ m in the Atacama desert, combines $66$ antennas for millimetre waves over baselines of up to $16$ km. With the VLBI technique, in which the signals of distant radio telescopes are recorded with atomic clocks and combined later, the baseline becomes as large as the Earth.

The Event Horizon Telescope is a VLBI network of radio telescopes spread over several continents, from Hawaii to Antarctica, which observes at $1.3$ mm. With baselines of almost $11{,}000$ km it reaches a resolution of about $25$ millionths of an arcsecond, enough to read a newspaper in New York from Paris. On 10 April 2019 the collaboration presented the first image of the shadow of a black hole, the one of about six and a half billion solar masses at the centre of the galaxy M87: a ring of about $42$ microarcseconds. In May 2022 it presented the image of Sagittarius A*, the black hole of four million solar masses at the centre of the Milky Way, with a ring of about $52$ microarcseconds. Figure 6 shows the resolution as a function of the baseline, the model of this section.

::: figura risoluzione
{"w":760,"h":290,"items":[{"t":"axes","o":[90,255],"x":[660,"baseline B, m"],"y":[240,"resolution, arcseconds"],"sx":80,"sy":17,"xt":[[0,"10¹"],[1,"10²"],[2,"10³"],[3,"10⁴"],[4,"10⁵"],[5,"10⁶"],[6,"10⁷"]],"yt":[[0,"10⁻⁶"],[2,"10⁻⁴"],[4,"10⁻²"],[6,"10⁰"],[8,"10²"]]},{"t":"plot","o":[90,255],"sx":80,"sy":17,"pts":[[0,9.6366448],[0.2,9.4366448],[0.4,9.2366448],[0.6,9.0366448],[0.8,8.8366448],[1,8.6366448],[1.2,8.4366448],[1.4,8.2366448],[1.6,8.0366448],[1.8,7.8366448],[2,7.6366448],[2.2,7.4366448],[2.4,7.2366448],[2.6,7.0366448],[2.8,6.8366448],[3,6.6366448],[3.2,6.4366448],[3.4,6.2366448],[3.6,6.0366448],[3.8,5.8366448],[4,5.6366448],[4.2,5.4366448],[4.4,5.2366448],[4.6,5.0366448],[4.8,4.8366448],[5,4.6366448],[5.2,4.4366448],[5.4,4.2366448],[5.6,4.0366448],[5.8,3.8366448],[6,3.6366448],[6.2,3.4366448],[6.4,3.2366448]],"c":"force4","w":2.2},{"t":"text","p":[96,83.2],"s":"21 cm","c":"force4","size":10,"a":"start"},{"t":"plot","o":[90,255],"sx":80,"sy":17,"pts":[[0,7.4283689],[0.2,7.2283689],[0.4,7.0283689],[0.6,6.8283689],[0.8,6.6283689],[1,6.4283689],[1.2,6.2283689],[1.4,6.0283689],[1.6,5.8283689],[1.8,5.6283689],[2,5.4283689],[2.2,5.2283689],[2.4,5.0283689],[2.6,4.8283689],[2.8,4.6283689],[3,4.4283689],[3.2,4.2283689],[3.4,4.0283689],[3.6,3.8283689],[3.8,3.6283689],[4,3.4283689],[4.2,3.2283689],[4.4,3.0283689],[4.6,2.8283689],[4.8,2.6283689],[5,2.4283689],[5.2,2.2283689],[5.4,2.0283689],[5.6,1.8283689],[5.8,1.6283689],[6,1.4283689],[6.2,1.2283689],[6.4,1.0283689]],"c":"force2","w":2.2},{"t":"text","p":[96,120.7],"s":"1.3 mm","c":"force2","size":10,"a":"start"},{"t":"plot","o":[90,255],"sx":80,"sy":17,"pts":[[0,4.6568482],[0.2,4.4568482],[0.4,4.2568482],[0.6,4.0568482],[0.8,3.8568482],[1,3.6568482],[1.2,3.4568482],[1.4,3.2568482],[1.6,3.0568482],[1.8,2.8568482],[2,2.6568482],[2.2,2.4568482],[2.4,2.2568482],[2.6,2.0568482],[2.8,1.8568482],[3,1.6568482],[3.2,1.4568482],[3.4,1.2568482],[3.6,1.0568482],[3.8,0.8568482],[4,0.6568482],[4.2,0.4568482],[4.4,0.2568482],[4.6,0.0568482]],"c":"force","w":2.2},{"t":"text","p":[96,167.8],"s":"2.2 μm","c":"force","size":10,"a":"start"},{"t":"circle","p":[374.5,151.6,5],"c":"accent"},{"t":"text","p":[366.5,167.6],"s":"VLA","c":"accent","size":10,"a":"end"},{"t":"circle","p":[346.3,183.2,5],"c":"accent"},{"t":"text","p":[338.3,199.2],"s":"ALMA","c":"accent","size":10,"a":"end"},{"t":"circle","p":[572.4,231.2,5],"c":"accent"},{"t":"text","p":[564.4,247.2],"s":"EHT","c":"accent","size":10,"a":"end"},{"t":"circle","p":[179.1,194.8,5],"c":"accent"},{"t":"text","p":[171.1,210.8],"s":"VLTI","c":"accent","size":10,"a":"end"}]}
---
Resolution $\lambda/B$ of an interferometer as a function of the baseline, on logarithmic scales, for three wavelengths: $21$ cm, neutral hydrogen; $1.3$ mm, the Event Horizon Telescope; $2.2$ μm, the infrared of the large optical interferometers. The points indicate some real instruments.
:::

## An experiment: the fringes of two slits {#esperienza}

Young’s fringes can be produced at home with a laser pointer and two slits cut by hand. The laser must be used with care: a class 2 pointer, with a power of no more than $1$ mW, must never be pointed at the eyes, either directly or after a reflection from a shiny surface.

::: metodo Two slits and a laser pointer
1. Blacken a microscope slide with the flame of a candle, or use a sheet of kitchen foil stretched over a cardboard frame.
2. Holding two razor blades side by side with a sheet of paper between them as a spacer, cut two parallel lines in the soot or in the foil with a single movement. The distance between the lines is about the thickness of the sheet, $0.1$ mm, or a few tenths of a millimetre with more sheets.
3. In a dark room, illuminate the slits with the pointer and observe the pattern on a wall $2$-$3$ m away: a series of equally spaced bright spots inside a broader patch, the envelope of the diffraction of each slit.
4. Measure the distance $D$ between slits and wall and the distance across ten consecutive fringes, and derive $\Delta y$.
5. Measure $d$ with a magnifying glass and a millimetre ruler, or by photographing the slits next to the ruler with a phone and enlarging the image.
6. Calculate the wavelength with $\lambda=d\,\Delta y/D$ and compare it with the one stated on the pointer, usually $650$ nm for red lasers and $532$ nm for green ones.
:::

With $d=0.2$ mm, $D=2.5$ m and $\lambda=650$ nm the fringes are about $8$ mm apart. The experiment reproduces with everyday tools the first measurement of the wavelength of light.

## Common mistakes {#errori}

::: errore Thinking that destructive interference destroys energy
The energy missing from the dark fringes is found in the bright ones: the average over the screen is the sum of the intensities of the two waves. In a Michelson interferometer the light missing from one output comes out of the other, towards the laser.
:::

::: errore Expecting interference between two independent sources
Two separate bulbs or stars produce waves with phases that change at random, and the fringes average to zero. To observe interference the light of the same source must be divided in two, within the coherence length.
:::

::: errore Forgetting the phase jump in reflection
In thin films the result depends on how many reflections take place at a more refractive medium. A soap bubble and an antireflection coating have opposite conditions for the same optical thickness.
:::

::: errore Using the geometric thickness instead of the optical path
Inside a medium of index $n$ the wavelength is $\lambda/n$: the phase difference depends on the product $nL$, and a layer of glass counts more than a layer of air of the same thickness.
:::

::: errore Believing that an astronomical interferometer gathers the light of a telescope as large as its baseline
The interferometer reaches the resolution of a telescope with a diameter equal to the baseline, but gathers only the light of its antennas or mirrors. This is why it observes bright sources and reconstructs the images by combining measurements made with many different baselines.
:::

## Summary {#sintesi}

::: sintesi In short
- Two coherent waves with path difference $\Delta L$ have phase difference $2\pi\Delta L/\lambda$; in media what counts is the optical path $nL$.
- Coherence requires waves obtained from the same source; the coherence length is about $\lambda^2/\Delta\lambda$.
- In Young’s experiment the maxima fall where $d\sin\theta=m\lambda$; the fringes are $\lambda D/d$ apart and the intensity follows $4I_0\cos^2(\phi/2)$.
- In thin films the additional path $2nL$ and the phase jumps in the reflections fix the colours; a quarter-wavelength layer of magnesium fluoride reduces reflections.
- The Michelson interferometer transforms a path difference into intensity, $I_0\cos^2(\pi\Delta/\lambda)$; the Michelson and Morley experiment did not find the ether.
- LIGO and Virgo measure changes in length of a few $10^{-18}$ m: since 2015 they have recorded hundreds of mergers of black holes and neutron stars.
- An interferometer with baseline $B$ has a resolution of about $\lambda/B$; the Event Horizon Telescope has photographed the shadows of the black holes of M87 and of the Milky Way.
:::

## Glossary {#glossario}

- **Interference**: superposition of coherent waves that reinforce or cancel each other according to the phase difference.
- **Coherence**: phase relation between two waves that is constant in time.
- **Coherence length**: maximum path difference within which two parts of the same beam interfere.
- **Optical path**: product of the thickness crossed and the refractive index.
- **Fringes**: light and dark bands produced by interference.
- **Visibility**: contrast of the fringes, $(I_{\max}-I_{\min})/(I_{\max}+I_{\min})$.
- **Thin film**: transparent layer with a thickness comparable to the wavelength.
- **Antireflection coating**: thin layer that cancels by interference the light reflected by an optical surface.
- **Michelson interferometer**: instrument that divides a beam along two perpendicular arms and recombines it.
- **Gravitational wave**: disturbance of spacetime that propagates at the speed of light.
- **Strain**: relative change in length produced by a gravitational wave.
- **Baseline**: distance between two telescopes of an astronomical interferometer.
- **VLBI**: very-long-baseline interferometry, with recording of the signals and atomic clocks.

## Exercises {#esercizi}

::: esercizio Green fringes [base]
A green $532$ nm laser illuminates two slits $0.30$ mm apart; the screen is at $2.0$ m. Calculate the distance between the bright fringes.
>>> soluzione
We use $\Delta y=\lambda D/d$:

$$\Delta y=\frac{532\cdot10^{-9}\cdot2.0}{0.30\cdot10^{-3}}\ {\rm m}\approx3.5\ {\rm mm}.$$
:::

::: esercizio Measuring a wavelength [base]
With slits $0.15$ mm apart and a screen at $1.0$ m the bright fringes are $4.0$ mm apart. Calculate the wavelength.
>>> soluzione
From $\Delta y=\lambda D/d$ we derive $\lambda=d\,\Delta y/D$:

$$\begin{aligned}\lambda&=\frac{0.15\cdot10^{-3}\cdot4.0\cdot10^{-3}}{1.0}\ {\rm m}\\&=6.0\cdot10^{-7}\ {\rm m},\end{aligned}$$

that is, $600$ nm: orange light.
:::

::: esercizio Constructive or destructive [base]
Two coherent waves of $500$ nm arrive at a point with a path difference of $1.5$ μm. Calculate the phase difference and say what type of interference is observed.
>>> soluzione
The path difference is three wavelengths, so $\phi=2\pi\cdot3=6\pi$: the waves arrive in phase and the interference is constructive.
:::

::: esercizio Light in glass [base]
Light of $600$ nm in a vacuum enters a glass with $n=1.5$. Calculate the frequency and the wavelength in the glass.
>>> soluzione
The frequency stays the same, $f=c/\lambda=5.0\cdot10^{14}$ Hz. The wavelength in the glass is $\lambda/n=400$ nm.
:::

::: esercizio An antireflection layer [base]
Calculate the minimum thickness of a layer of magnesium fluoride, $n=1.38$, that cancels reflections at $550$ nm on a glass lens.
>>> soluzione
The thickness is a quarter of the wavelength in the material: $L=\lambda/(4n)=550/(4\cdot1.38)$ nm, about $100$ nm.
:::

::: esercizio Counting fringes [base]
In a Michelson interferometer with a $633$ nm laser a mirror is moved by $0.10$ mm. How many fringes pass at the detector?
>>> soluzione
Each fringe corresponds to a displacement of $\lambda/2$, so $N=2\cdot0.10\cdot10^{-3}/(633\cdot10^{-9})\approx316$ fringes.
:::

::: esercizio A quarter of a fringe [medio]
In Young’s experiment, what is the intensity at a point of the screen a quarter of the distance between two bright fringes from the centre, in units of the intensity $I_0$ of one slit?
>>> soluzione
At a quarter of a fringe the phase difference is $\phi=\pi/2$, so $I=4I_0\cos^2(\pi/4)=2I_0$: exactly the average, as if the waves did not interfere.
:::

::: esercizio The thickness of a bubble [medio]
A soap bubble, $n=1.33$, strongly reflects light of $600$ nm at perpendicular incidence. Calculate the two smallest thicknesses compatible with this observation.
>>> soluzione
With a single phase jump the maxima require $2nL=(m+\tfrac12)\lambda$, that is, $L=(2m+1)\lambda/(4n)$. For $m=0$ we obtain about $113$ nm, for $m=1$ about $338$ nm.
:::

::: esercizio The coherence of an LED [medio]
A red LED emits around $630$ nm with a spectral width of $20$ nm. Estimate the coherence length and say whether fringes can be observed with an interferometer whose arms differ by $1$ mm.
>>> soluzione
The coherence length is about $\lambda^2/\Delta\lambda=630^2/20$ nm, about $20$ μm. A difference between the arms of $1$ mm gives a path difference of $2$ mm, a hundred times larger: the fringes disappear, and with an LED the arms must be made equal to within a few micrometres.
:::

::: esercizio The LIGO arm [medio]
A gravitational wave with $h=1.0\cdot10^{-21}$ changes by about $hL$ the difference in length between two $4.0$ km arms. Calculate this change and compare it with the wavelength of the laser, $1064$ nm, and with the diameter of a proton, about $1.7\cdot10^{-15}$ m.
>>> soluzione
The change is $hL=4.0\cdot10^{-18}$ m, about $4\cdot10^{-12}$ times the wavelength and about $2.4\cdot10^{-3}$ times the diameter of the proton.
:::

::: esercizio ALMA and VLA [medio]
Calculate the resolution $\lambda/B$ of ALMA at $1.3$ mm with the $16$ km baseline and of the Very Large Array at $21$ cm with the $36$ km baseline, in arcseconds.
>>> soluzione
For ALMA $\lambda/B=8.1\cdot10^{-8}$ rad, about $0.017''$; for the VLA $5.8\cdot10^{-6}$ rad, about $1.2''$. For the same baseline, short wavelengths give more detailed images.
:::

::: esercizio Light and gravity in a race [medio]
The gravitational waves of GW170817 and the gamma-ray flash observed $1.7$ s later travelled for about $130$ million years. Estimate the maximum relative difference between the two speeds compatible with the delay.
>>> soluzione
The travel time is about $1.3\cdot10^8\cdot3.156\cdot10^7\approx4.1\cdot10^{15}$ s, and the relative difference is at most

$$\frac{1.7\ {\rm s}}{4.1\cdot10^{15}\ {\rm s}}\approx4\cdot10^{-16}.$$

The delay is explained by the physics of the explosion, and the limit shows that the two speeds coincide to within one part in $10^{15}$.
:::

::: esercizio The shadow of M87 [avanzato]
The angular diameter of the shadow of a black hole is about $2\sqrt{27}\,GM/(c^2d)$. Calculate it for M87, with $M=6.5\cdot10^9$ solar masses and $d=16.8$ Mpc, and compare it with the resolution of the Event Horizon Telescope at $1.3$ mm with a baseline of $10{,}700$ km.
>>> soluzione
With $GM_\odot/c^2\approx1477$ m we obtain $GM/c^2\approx9.6\cdot10^{12}$ m and a shadow diameter of about $1.0\cdot10^{14}$ m. Divided by $d=5.18\cdot10^{23}$ m this gives

$$\theta\approx1.9\cdot10^{-10}\ {\rm rad}\approx40\ \mu{\rm as},$$

close to the measured ring, $42$ μas. The resolution is $\lambda/B\approx1.2\cdot10^{-10}$ rad, about $25$ μas: only just sufficient.
:::

::: esercizio The shift expected by Michelson and Morley [avanzato]
On rotating the interferometer by $90°$, the ether theory predicted a shift of $N\approx2Lv^2/(\lambda c^2)$ fringes. Calculate it with a path $L=11$ m, $v=30$ km/s, the orbital velocity of the Earth, and $\lambda=500$ nm.
>>> soluzione
We obtain

$$N\approx\frac{2\cdot11\cdot(3\cdot10^4)^2}{5\cdot10^{-7}\cdot(3\cdot10^8)^2}\approx0.44,$$

a shift that is easy to see. Michelson and Morley observed less than a twentieth of it.
:::

::: esercizio Ten surfaces [avanzato]
An uncoated glass surface with $n=1.5$ reflects the fraction $((n-1)/(n+1))^2$ of the light; with an ideal layer of magnesium fluoride the fraction becomes $((n-n_f^2)/(n+n_f^2))^2$ with $n_f=1.38$. Calculate the light transmitted by a system of ten surfaces in the two cases, neglecting absorption.
>>> soluzione
Without the coating each surface reflects $4.0$ per cent and the system transmits $0.96^{10}\approx0.66$. With the coating the reflection falls to about $1.4$ per cent and the transmission rises to $0.986^{10}\approx0.87$.
:::

::: esercizio The diameter of Betelgeuse [avanzato]
The fringes of a uniform disc disappear when the baseline is $1.22\lambda/\theta$. Michelson and Pease measured $\theta=0.047''$ for Betelgeuse with light of about $575$ nm. Calculate the corresponding baseline and the diameter of the star at a distance of about $170$ pc, in solar diameters, $1.39\cdot10^9$ m.
>>> soluzione
The angle is $0.047/206{,}265\approx2.28\cdot10^{-7}$ rad, and the baseline is $1.22\cdot575\cdot10^{-9}/2.28\cdot10^{-7}$ m, about $3.1$ m, within the $6$ m beam. At $170$ pc, $5.25\cdot10^{18}$ m, the diameter is about $1.2\cdot10^{12}$ m, about $860$ solar diameters.
:::

## Sources {#fonti}

The text, figures, examples and exercises of this chapter are original. For the choice and order of the topics the main reference is D. Halliday, R. Resnick, J. Walker, *Fundamentals of Physics*, 12th extended edition, Wiley, 2022, modules 35.1 (light as a wave), 35.2 (Young’s experiment), 35.3 (intensity of the fringes), 35.4 (thin films) and 35.5 (Michelson interferometer); the astrophysical orientation and the data come from the following primary sources.

1. T. Young, *Philosophical Transactions of the Royal Society* 94, 1 (1804): the interference experiments; A. A. Michelson, E. W. Morley, *American Journal of Science* 34, 333 (1887): the relative motion of the Earth and the ether.
2. A. A. Michelson, F. G. Pease, *Astrophysical Journal* 53, 249 (1921): the diameter of Betelgeuse; M. Joyce and co-workers, *Astrophysical Journal* 902, 63 (2020): the distance of Betelgeuse.
3. B. P. Abbott and co-workers, *Physical Review Letters* 116, 061102 (2016): GW150914; B. P. Abbott and co-workers, *Astrophysical Journal Letters* 848, L13 (2017): GW170817 and the gamma-ray flash.
4. LIGO, Virgo and KAGRA Collaboration, *Astrophysical Journal Letters* 1004, L22 (2026): the GWTC-4.0 catalogue.
5. ESA, press release of 25 January 2024: the approval of the LISA mission.
6. Event Horizon Telescope Collaboration, *Astrophysical Journal Letters* 875, L1 (2019): the shadow of the black hole of M87; *Astrophysical Journal Letters* 930, L12 (2022): the image of Sagittarius A*.

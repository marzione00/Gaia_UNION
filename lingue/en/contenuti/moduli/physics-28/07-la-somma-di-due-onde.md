---
id: m07
titolo: The sum of two waves
sottotitolo: Proof written in the shadow of the Rinrin monolith, to derive from the sum of the fields of two coherent waves the intensity of Young’s fringes, check that the mean energy is conserved, and then apply the same calculation to the two reflections of a thin film, with the phase jump that accompanies reflection from a denser material, down to the condition for a coating that cancels reflections
tipo: dimostrazione
livello: approfondisci
minuti: 40
luogo: raro:inselberg
concetti: superposition and phase; intensity of the fringes; interference in thin films; antireflection layers and dielectric mirrors; path difference
fonti: Book of the galaxy, chapter “Interference and interferometers”, paragraphs “Phase, path and coherence”, “The intensity of the fringes” and “Thin films”
---
## In the shadow of the monolith {#ombra}

The Rinrin monolith is a dome of dark rock about a hundred metres high, standing alone on the plain east of {{colonia}}. Without air, its shadow is black and sharp like a piece of night sky laid on the ground, and inside the shadow suits cool down in a few minutes. Marisol Quintero, the technician of the optical coatings, stops there with Nicolò Arena during a round of checks on the telescopes, and on the tablet of her suit she shows him where the formulas she uses every day come from.

## Two fields that add up {#campi}

At a point of the screen two waves arrive with the same frequency and the same amplitude $E_0$, having travelled different paths. Their fields oscillate as

$$E_1 = E_0\cos(\omega t), \qquad E_2 = E_0\cos(\omega t + \varphi),$$

where $\varphi = 2\pi\Delta/\lambda$ is the phase difference due to the path difference $\Delta$. By the superposition principle the total field is the sum. Using the sum-to-product formula $\cos a + \cos b = 2\cos\frac{a - b}{2}\cos\frac{a + b}{2}$:

$$E = 2E_0\cos\frac{\varphi}{2}\,\cos\left(\omega t + \frac{\varphi}{2}\right).$$

The total field oscillates at the same frequency, with an amplitude $2E_0\cos(\varphi/2)$ that depends on the phase difference.

## The intensity {#intensita}

The intensity is proportional to the square of the amplitude. If $I_0$ is the intensity of a single wave,

$$I = 4I_0\cos^2\frac{\varphi}{2} = 4I_0\cos^2\frac{\pi\Delta}{\lambda}.$$

For $\Delta = m\lambda$ the intensity is greatest, four times that of a single wave; for $\Delta = (m + \tfrac12)\lambda$ it is zero. With the two slits, $\Delta = d\sin\theta \approx dy/L$, and the bright fringes fall at $y = m\lambda L/d$, separated by $\lambda L/d$.

Marisol points out a detail to Nicolò. The mean value of $\cos^2$ over many fringes is one half, and the mean intensity on the screen is $2I_0$: exactly the sum of the intensities of the two waves taken separately. Interference neither creates nor destroys energy. It moves it from the dark fringes, where it is missing, to the bright ones, where it is twice the mean.

::: figura libro-frange
{"w":760,"h":285,"items":[{"t":"axes","o":[80,250],"x":[640,"distance from the centre, fringes"],"y":[225,"I/I₀"],"sx":70,"sy":50,"xt":[[0,"−3"],[1,"−2"],[2,"−1"],[3,"0"],[4,"1"],[5,"2"],[6,"3"]],"yt":[[0,"0"],[1,"1"],[2,"2"],[3,"3"],[4,"4"]]},{"t":"plot","o":[80,250],"sx":70,"sy":50,"pts":[[0,4],[0.02,3.9842294],[0.04,3.9371663],[0.06,3.859553],[0.08,3.7526134],[0.1,3.618034],[0.12,3.4579373],[0.14,3.274848],[0.16,3.0716536],[0.18,2.8515586],[0.2,2.618034],[0.22,2.3747626],[0.24,2.125581],[0.26,1.874419],[0.28,1.6252374],[0.3,1.381966],[0.32,1.1484414],[0.34,0.9283464],[0.36,0.725152],[0.38,0.5420627],[0.4,0.381966],[0.42,0.2473866],[0.44,0.140447],[0.46,0.0628337],[0.48,0.0157706],[0.5,0],[0.52,0.0157706],[0.54,0.0628337],[0.56,0.140447],[0.58,0.2473866],[0.6,0.381966],[0.62,0.5420627],[0.64,0.725152],[0.66,0.9283464],[0.68,1.1484414],[0.7,1.381966],[0.72,1.6252374],[0.74,1.874419],[0.76,2.125581],[0.78,2.3747626],[0.8,2.618034],[0.82,2.8515586],[0.84,3.0716536],[0.86,3.274848],[0.88,3.4579373],[0.9,3.618034],[0.92,3.7526134],[0.94,3.859553],[0.96,3.9371663],[0.98,3.9842294],[1,4],[1.02,3.9842294],[1.04,3.9371663],[1.06,3.859553],[1.08,3.7526134],[1.1,3.618034],[1.12,3.4579373],[1.14,3.274848],[1.16,3.0716536],[1.18,2.8515586],[1.2,2.618034],[1.22,2.3747626],[1.24,2.125581],[1.26,1.874419],[1.28,1.6252374],[1.3,1.381966],[1.32,1.1484414],[1.34,0.9283464],[1.36,0.725152],[1.38,0.5420627],[1.4,0.381966],[1.42,0.2473866],[1.44,0.140447],[1.46,0.0628337],[1.48,0.0157706],[1.5,0],[1.52,0.0157706],[1.54,0.0628337],[1.56,0.140447],[1.58,0.2473866],[1.6,0.381966],[1.62,0.5420627],[1.64,0.725152],[1.66,0.9283464],[1.68,1.1484414],[1.7,1.381966],[1.72,1.6252374],[1.74,1.874419],[1.76,2.125581],[1.78,2.3747626],[1.8,2.618034],[1.82,2.8515586],[1.84,3.0716536],[1.86,3.274848],[1.88,3.4579373],[1.9,3.618034],[1.92,3.7526134],[1.94,3.859553],[1.96,3.9371663],[1.98,3.9842294],[2,4],[2.02,3.9842294],[2.04,3.9371663],[2.06,3.859553],[2.08,3.7526134],[2.1,3.618034],[2.12,3.4579373],[2.14,3.274848],[2.16,3.0716536],[2.18,2.8515586],[2.2,2.618034],[2.22,2.3747626],[2.24,2.125581],[2.26,1.874419],[2.28,1.6252374],[2.3,1.381966],[2.32,1.1484414],[2.34,0.9283464],[2.36,0.725152],[2.38,0.5420627],[2.4,0.381966],[2.42,0.2473866],[2.44,0.140447],[2.46,0.0628337],[2.48,0.0157706],[2.5,0],[2.52,0.0157706],[2.54,0.0628337],[2.56,0.140447],[2.58,0.2473866],[2.6,0.381966],[2.62,0.5420627],[2.64,0.725152],[2.66,0.9283464],[2.68,1.1484414],[2.7,1.381966],[2.72,1.6252374],[2.74,1.874419],[2.76,2.125581],[2.78,2.3747626],[2.8,2.618034],[2.82,2.8515586],[2.84,3.0716536],[2.86,3.274848],[2.88,3.4579373],[2.9,3.618034],[2.92,3.7526134],[2.94,3.859553],[2.96,3.9371663],[2.98,3.9842294],[3,4],[3.02,3.9842294],[3.04,3.9371663],[3.06,3.859553],[3.08,3.7526134],[3.1,3.618034],[3.12,3.4579373],[3.14,3.274848],[3.16,3.0716536],[3.18,2.8515586],[3.2,2.618034],[3.22,2.3747626],[3.24,2.125581],[3.26,1.874419],[3.28,1.6252374],[3.3,1.381966],[3.32,1.1484414],[3.34,0.9283464],[3.36,0.725152],[3.38,0.5420627],[3.4,0.381966],[3.42,0.2473866],[3.44,0.140447],[3.46,0.0628337],[3.48,0.0157706],[3.5,0],[3.52,0.0157706],[3.54,0.0628337],[3.56,0.140447],[3.58,0.2473866],[3.6,0.381966],[3.62,0.5420627],[3.64,0.725152],[3.66,0.9283464],[3.68,1.1484414],[3.7,1.381966],[3.72,1.6252374],[3.74,1.874419],[3.76,2.125581],[3.78,2.3747626],[3.8,2.618034],[3.82,2.8515586],[3.84,3.0716536],[3.86,3.274848],[3.88,3.4579373],[3.9,3.618034],[3.92,3.7526134],[3.94,3.859553],[3.96,3.9371663],[3.98,3.9842294],[4,4],[4.02,3.9842294],[4.04,3.9371663],[4.06,3.859553],[4.08,3.7526134],[4.1,3.618034],[4.12,3.4579373],[4.14,3.274848],[4.16,3.0716536],[4.18,2.8515586],[4.2,2.618034],[4.22,2.3747626],[4.24,2.125581],[4.26,1.874419],[4.28,1.6252374],[4.3,1.381966],[4.32,1.1484414],[4.34,0.9283464],[4.36,0.725152],[4.38,0.5420627],[4.4,0.381966],[4.42,0.2473866],[4.44,0.140447],[4.46,0.0628337],[4.48,0.0157706],[4.5,0],[4.52,0.0157706],[4.54,0.0628337],[4.56,0.140447],[4.58,0.2473866],[4.6,0.381966],[4.62,0.5420627],[4.64,0.725152],[4.66,0.9283464],[4.68,1.1484414],[4.7,1.381966],[4.72,1.6252374],[4.74,1.874419],[4.76,2.125581],[4.78,2.3747626],[4.8,2.618034],[4.82,2.8515586],[4.84,3.0716536],[4.86,3.274848],[4.88,3.4579373],[4.9,3.618034],[4.92,3.7526134],[4.94,3.859553],[4.96,3.9371663],[4.98,3.9842294],[5,4],[5.02,3.9842294],[5.04,3.9371663],[5.06,3.859553],[5.08,3.7526134],[5.1,3.618034],[5.12,3.4579373],[5.14,3.274848],[5.16,3.0716536],[5.18,2.8515586],[5.2,2.618034],[5.22,2.3747626],[5.24,2.125581],[5.26,1.874419],[5.28,1.6252374],[5.3,1.381966],[5.32,1.1484414],[5.34,0.9283464],[5.36,0.725152],[5.38,0.5420627],[5.4,0.381966],[5.42,0.2473866],[5.44,0.140447],[5.46,0.0628337],[5.48,0.0157706],[5.5,0],[5.52,0.0157706],[5.54,0.0628337],[5.56,0.140447],[5.58,0.2473866],[5.6,0.381966],[5.62,0.5420627],[5.64,0.725152],[5.66,0.9283464],[5.68,1.1484414],[5.7,1.381966],[5.72,1.6252374],[5.74,1.874419],[5.76,2.125581],[5.78,2.3747626],[5.8,2.618034],[5.82,2.8515586],[5.84,3.0716536],[5.86,3.274848],[5.88,3.4579373],[5.9,3.618034],[5.92,3.7526134],[5.94,3.859553],[5.96,3.9371663],[5.98,3.9842294],[6,4]],"c":"force2","w":2.4},{"t":"plot","o":[80,250],"sx":70,"sy":50,"pts":[[0,2],[6,2]],"c":"muted","w":1.6,"dash":true},{"t":"text","p":[525,150],"s":"average 2I₀","c":"muted","size":10,"a":"start"},{"t":"text","p":[300,54],"s":"4I₀","c":"force2","size":10,"a":"start"}]}
---
Intensity on the screen in Young’s experiment, in units of the intensity $I_0$ of a single slit, as a function of the distance from the centre measured in fringes. The maxima are $4I_0$, the minima zero; the dashed line is the average, $2I_0$, equal to the sum of the two waves without interference.
:::

## The sum with arrows {#fasori}

The same result is obtained with a drawing, which many find clearer than trigonometric formulas. Each wave oscillating at a point is represented by an arrow, as long as its amplitude and inclined at an angle equal to its phase; all the arrows rotate together at the frequency of the light, and what counts is the angle between them. The resulting field corresponds to the sum of the arrows, made by placing them one after the other. Two equal arrows, of length $E_0$, that form an angle $\Delta\varphi$ give a resultant that closes an isosceles triangle; its length is $2E_0\cos(\Delta\varphi/2)$, as we see by drawing the height that falls on the resultant from the point where the two arrows join. Squaring, we find $4E_0^2\cos^2(\Delta\varphi/2)$ again, proportional to the intensity of the fringes.

The drawing makes the extreme cases obvious. With the arrows aligned the resultant is twice as long, and the intensity quadruples; with the arrows opposite the resultant is zero. The method extends without effort to more waves: three, ten or a thousand arrows placed one after the other, each rotated relative to the one before, curl round in an arc of a circle, and the distance between the tail of the first and the tip of the last gives the resulting field. It is the tool with which gratings and diffraction are studied, which follow the same logic with many sources instead of two.

## Two incoherent waves {#incoerenti}

If the phase difference $\varphi$ changes at random in time, as for two independent lamps, the intensity observed is the average of $4I_0\cos^2(\varphi/2)$ over all the values of $\varphi$, that is $2I_0$ at every point. The fringes disappear, and the intensities simply add up. It is the difference between coherent and incoherent light, reduced to a single average.

## The two reflections of a film {#film}

A thin film of thickness $t$ and index $n$, for example a soap film in air, reflects light twice: at the upper surface and at the lower one. For light arriving almost perpendicularly, the wave reflected by the lower surface travels in addition twice the thickness inside the film, with an optical path difference $2nt$.

There is, however, a second ingredient. When light is reflected in passing from a less dense material to a denser one, that is with a higher index, the reflected wave is turned upside down: it acquires a phase jump of half a period, $\pi$, equivalent to half a wavelength of path. When it is reflected by a less dense material, it stays the same way up. In the soap film the first reflection, from air to soapy water, is inverted; the second, from water to air, is not. The total phase difference is therefore

$$\varphi = 2\pi\frac{2nt}{\lambda} + \pi,$$

and the reflection is greatest when $2nt = (m + \tfrac12)\lambda$, smallest when $2nt = m\lambda$. A film much thinner than the wavelength, with $t \to 0$, reflects almost nothing: this is why the uppermost part of a bubble, which thins before it bursts, becomes black.

::: figura libro-film
{"w":760,"h":245,"items":[{"t":"text","p":[190,20],"s":"soap film in air","c":"ax","size":12},{"t":"rect","p":[40,80,300,40],"c":"muted","r":0},{"t":"poly","pts":[[40,120],[340,120],[340,180],[40,180]],"close":true,"c":"ax","w":1},{"t":"line","p":[40,80,340,80],"c":"ax","w":1.2},{"t":"line","p":[40,120,340,120],"c":"ax","w":1.2},{"t":"arrow","p":[80,45,115,80],"c":"force","w":2,"head":8},{"t":"arrow","p":[115,80,150,45],"c":"force3","w":2,"head":8},{"t":"line","p":[115,80,150,120],"c":"force","w":1.6},{"t":"line","p":[150,120,185,80],"c":"force","w":1.6},{"t":"arrow","p":[185,80,220,45],"c":"force2","w":2,"head":8},{"t":"text","p":[158,42],"s":"1","c":"force3","size":12},{"t":"text","p":[228,42],"s":"2","c":"force2","size":12},{"t":"text","p":[332,105],"s":"soap, n = 1.33","c":"force2","size":11,"a":"end"},{"t":"text","p":[332,155],"s":"air","c":"ax","size":11,"a":"end"},{"t":"text","p":[190,205],"s":"phase jump only in wave 1","c":"muted","size":11},{"t":"text","p":[190,225],"s":"thickness L, additional path 2nL","c":"muted","size":10},{"t":"text","p":[570,20],"s":"antireflection on glass","c":"ax","size":12},{"t":"rect","p":[420,80,300,40],"c":"muted","r":0},{"t":"poly","pts":[[420,120],[720,120],[720,180],[420,180]],"close":true,"c":"ax","w":1},{"t":"line","p":[420,80,720,80],"c":"ax","w":1.2},{"t":"line","p":[420,120,720,120],"c":"ax","w":1.2},{"t":"arrow","p":[460,45,495,80],"c":"force","w":2,"head":8},{"t":"arrow","p":[495,80,530,45],"c":"force3","w":2,"head":8},{"t":"line","p":[495,80,530,120],"c":"force","w":1.6},{"t":"line","p":[530,120,565,80],"c":"force","w":1.6},{"t":"arrow","p":[565,80,600,45],"c":"force2","w":2,"head":8},{"t":"text","p":[538,42],"s":"1","c":"force3","size":12},{"t":"text","p":[608,42],"s":"2","c":"force2","size":12},{"t":"text","p":[712,105],"s":"MgF₂, n = 1.38","c":"force4","size":11,"a":"end"},{"t":"text","p":[712,155],"s":"glass, n = 1.5","c":"ax","size":11,"a":"end"},{"t":"text","p":[570,205],"s":"phase jump in both waves","c":"muted","size":11},{"t":"text","p":[570,225],"s":"thickness L, additional path 2nL","c":"muted","size":10}]}
---
Reflections at a thin layer. On the left a soap film in air: only one reflection inverts the phase. On the right an antireflection coating on glass: both reflections invert the phase, and a thickness of a quarter of a wavelength in the material puts the two reflected waves in antiphase.
:::

## The coating that cancels reflections {#antiriflesso}

On a glass lens, with index 1.52, a thin layer is deposited of a material with an intermediate index, for example magnesium fluoride with index 1.38. Now both reflections, from air to the coating and from the coating to the glass, take place towards a denser material, and both are inverted: the two phase jumps compensate each other. What remains is the path difference $2nt$, and the two reflected waves cancel when

$$2nt = \frac{\lambda}{2}, \qquad t = \frac{\lambda}{4n}.$$

For green light, at 550 nanometres, the coating must be about 100 nanometres thick. The cancellation is complete only if the two reflected waves have the same amplitude, that is if the index of the coating is the geometric mean of those of air and glass, $\sqrt{1.52} \approx 1.23$. Magnesium fluoride does not get that low, and a single layer reduces reflection from four per cent to a little more than one per cent. Multiple layers, alternating materials with high and low indices, do better: they can cancel reflections almost entirely over the whole visible range or, with thicknesses chosen to reinforce the reflections, build mirrors that reflect more than ninety-nine per cent of one colour. These are the dielectric mirrors of the lasers and of the visors that Marisol prepares.

## Summary {#riassunto}

The sum of two coherent waves of equal amplitude with phase difference $\varphi = 2\pi\Delta/\lambda$ has amplitude $2E_0\cos(\varphi/2)$ and intensity $4I_0\cos^2(\pi\Delta/\lambda)$; the mean over the fringes is $2I_0$, and energy is only redistributed. With random phases the intensity is $2I_0$ everywhere and the fringes disappear. In a thin film the two reflections differ by $2nt$ in path, plus a jump of $\pi$ for each reflection towards a denser material: for a soap film the reflection is greatest at $2nt = (m + \tfrac12)\lambda$, and an extremely thin film is black. An antireflection coating of thickness $\lambda/(4n)$ cancels reflections, completely if its index is $\sqrt{n_{\text{glass}}}$.

## Check questions {#controllo}

::: esercizio At a quarter of a wavelength [base]
Two coherent waves of equal intensity $I_0$ differ by a quarter of a wavelength in path. What intensity do they produce together?
>>> soluzione
$4I_0\cos^2(\pi/4) = 2I_0$.
:::

::: esercizio The coloured bubble [medio]
What is the smallest thickness that a film of soapy water, with index 1.33, must have in order to reflect light of 600 nm most strongly?
>>> soluzione
With $m = 0$: $2nt = \lambda/2$, so $t = 600/(4 \times 1.33) \approx 113$ nm.
:::

::: esercizio The coating for red [medio]
How thick must a coating of magnesium fluoride be to cancel as well as possible the reflections of light of 650 nm?
>>> soluzione
$t = 650/(4 \times 1.38) \approx 118$ nm.
:::

::: esercizio Different amplitudes [avanzato]
If the two waves have different amplitudes $E_1$ and $E_2$, what are the greatest and the smallest intensity of the fringes, in proportion?
>>> soluzione
The total amplitude goes from $E_1 + E_2$ to $|E_1 - E_2|$, and the intensity from $(E_1 + E_2)^2$ to $(E_1 - E_2)^2$: the dark fringes are no longer black, and the contrast is reduced.
:::

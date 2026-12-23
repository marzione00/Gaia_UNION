---
id: m08
titolo: Empty magnification
sottotitolo: Error discussed in the cabin of the Risol wreck, in front of the shuttle’s on-board telescope with a zoom eyepiece going up to three hundred times, on the idea that magnifying more always lets one see more detail, and on why beyond a certain point the image only becomes larger, darker and more blurred
tipo: errore
livello: base
minuti: 25
luogo: sito:relitto
concetti: Rayleigh criterion; resolution of the eye and of instruments; sampling and pixels
fonti: Book of the galaxy, chapter “Diffraction and resolving power”, paragraphs “The Rayleigh criterion”, “Pixels and sampling” and “Common mistakes”
---
## The telescope of the wreck {#cannocchiale}

The Risol wreck is a transport shuttle of the first expedition, which came down badly and was abandoned on a slope a few hours from {{colonia}}. In the cockpit there remains an on-board telescope, with a sixty-millimetre objective and a zoom eyepiece that goes from twenty to three hundred times. Ettore Valsecchi points it at the larger of the two moons, low on the horizon, and turns the zoom to the maximum, convinced that he will discover craters that cannot be seen at twenty times. At three hundred times the moon fills the field, but the image is pale and smeared, and the craters he could see at a hundred times have become blots with soft outlines. Ludovica Ferrandi, who is with him, tells him that he has just met empty magnification.

## The error {#errore}

The error lies in thinking that the magnification of an instrument decides how much detail is seen. It is a natural idea: enlarging a photograph seems to show hidden particulars in it, and a telescope that magnifies three hundred times seems ten times more powerful than one that magnifies thirty. In advertisements for cheap telescopes the maximum magnification is often the number written largest.

## Why it is wrong {#perche}

The details that an instrument distinguishes are fixed by the diameter of its objective, through diffraction. The objective of the telescope, sixty millimetres wide, turns each point of the moon into a small Airy disc, and two neighbouring points are separated only if they are further apart than

$$\theta_R = 1.22 \times \frac{550 \times 10^{-9}}{0.060} \times 206{,}265 \approx 2.3''.$$

All the smaller details are already merged in the image that the objective forms in its focal plane. The eyepiece is a magnifying glass that looks at that image: it magnifies all of it, Airy discs included, and what the objective has already fused stays fused. Beyond a certain magnification, the eye sees the Airy discs become larger and larger blots, and no new detail appears.

## How much it is worth magnifying {#quanto}

Calculating the useful magnification is simple. The eye separates in practice about one arcminute, sixty arcseconds. To bring the telescope’s limit, 2.3 arcseconds, up to sixty, it is enough to magnify about twenty-six times: this is the smallest magnification that shows all the details of the objective. A magnification two or four times greater makes those details more comfortable to see, and for long observations people like to work between fifty and a hundred times. An amateur astronomers’ rule sums it up: the greatest useful magnification is about twice the diameter of the objective expressed in millimetres. For the Risol telescope that is a hundred and twenty times. Of the zoom’s three hundred, more than half are empty.

Magnifying too much also has a cost. The light gathered by the objective stays the same, but it is spread over a larger image, and the brightness of an extended object like a moon falls with the square of the magnification. The beam that leaves the eyepiece, the exit pupil, has a diameter equal to the diameter of the objective divided by the magnification: at three hundred times just two tenths of a millimetre. With so narrow a beam the pupil of the eye becomes in its turn a minute aperture, which adds its own diffraction, and one begins to see the shadows of the corpuscles that float in the eye.

## The opposite error {#opposto}

Ludovica also warns Ettore of the contrary error. At twenty times the telescope shows a bright, sharp image, but a smaller one than is needed: details of two or three arcseconds become angles of forty or sixty arcseconds, at the limit of eyesight, and the eye does not manage to pick them out. Too low a magnification wastes the resolving power of the objective. The good observer chooses the magnification according to the object: low for wide fields and faint objects, around twice the diameter in millimetres to separate double stars and the details of the moons.

## The rover’s binoculars {#binocolo}

Before leaving the wreck, Ludovica shows Ettore the on-board binoculars, a 10 × 50 pair: ten times magnification and objectives of fifty millimetres. Their diffraction limit is about 2.8 arcseconds, and ten times magnification brings it to 28 arcseconds, less than the eye’s one arcminute. The binoculars therefore show only part of the detail that their objective could separate, and in exchange they offer a wide, bright field, with an exit pupil of five millimetres that almost fills the pupil of the eye in the dark. It is an instrument chosen for another purpose: finding objects, following them, seeing a lot of light. From this Ludovica draws a general rule: the right magnification depends on what one wants to see, and lies between the smallest, which reveals the details of the objective, and the greatest, beyond which one magnifies emptiness.

## The zoom of photographs {#zoom}

The same error is repeated with photographs. Enlarging a digital photograph on the screen shows larger and larger pixels, and no detail that the sensor has not recorded. The digital zoom of a camera cuts out part of the image and enlarges it: the information is still that of the pixels cut out. The optical zoom, which changes the focal length, magnifies the image before it reaches the sensor and spreads the same details over more pixels; but in this case too no zoom goes beyond the limit set by the diameter of the objective. Programs that enlarge images by “inventing” the missing details produce plausible particulars, which may be false.

## Summary {#riassunto}

The details that a telescope shows depend on the diameter of the objective, which by diffraction separates at best $1.22\lambda/D$, about 2.3 arcseconds for 60 mm. The eyepiece magnifies the image already formed, Airy discs included. The useful magnification goes from about twenty-six times, which brings the limit of the objective up to the eye’s one arcminute, to about twice the diameter in millimetres; beyond that there is empty magnification, with darker images and an exit pupil so narrow that it adds diffraction. Too low a magnification wastes resolving power. The digital zoom of photographs repeats the same error.

## Check questions {#controllo}

::: esercizio The exit pupil [base]
What exit pupil does the 60 mm telescope have at 30 and at 120 times?
>>> soluzione
$60/30 = 2$ mm and $60/120 = 0.5$ mm.
:::

::: esercizio The darker moon [medio]
By how much does the surface brightness of the moon fall in going from 100 to 300 times?
>>> soluzione
It falls with the square of the magnification: by a factor of $(300/100)^2 = 9$.
:::

::: esercizio The telescope of the base [avanzato]
What is the smallest magnification needed, with the 1.20 m telescope of the base, to bring its Rayleigh limit at 550 nm up to the eye’s one arcminute? Is it useful to magnify 2400 times?
>>> soluzione
The limit is about $0.115''$, and $60/0.115 \approx 520$ times. The rule of twice per millimetre gives 2400 as the upper limit: on the planet, without turbulence, it is still a useful magnification, though the image becomes very dark.
:::

::: esercizio The smallest magnification [medio]
What is the smallest magnification needed with a 150 mm telescope to bring its Rayleigh limit at 550 nm up to the eye’s one arcminute?
>>> soluzione
The limit is $1.22 \times 550 \times 10^{-9}/0.150 \times 206{,}265 \approx 0.92''$, and about $60/0.92 \approx 65$ times is needed.
:::

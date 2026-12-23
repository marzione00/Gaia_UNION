---
id: m01
titolo: Light beyond the edge
sottotitolo: Field chapter in the classroom of the base, where a laser pointer shining through the gap between two razor blades draws on the wall an elongated patch with dark bands at its sides, to understand what happens to a wave that passes through an aperture, where the minima of its pattern fall, why light seems to travel in a straight line while sound turns corners, and how the thickness of a hair is measured by its shadow
tipo: capitolo
livello: base
minuti: 50
luogo: colonia
concetti: single-slit diffraction; Babinet's principle; resolution of the eye and of instruments
fonti: Book of the galaxy, chapter “Diffraction and resolving power”, paragraphs “Before you start”, “Diffraction by a slit” and “Common mistakes”
c-fe: 2*2*633e-9/1e-4*100
---
## The patch on the wall {#macchia}

In the classroom of {{colonia}}, a module buried under the regolith and without windows, Ludovica Ferrandi turns off the lights and hands Ettore Valsecchi a red laser pointer, two razor blades and a glass microscope slide. Ettore glues the blades to the glass with their edges facing, leaving a thin gap between them, and points the laser through the gap at the wall, two metres away. He expects to see on the wall a red line, as thin as the gap. He sees instead an elongated patch, two or three centimetres wide, perpendicular to the gap and flanked by fainter patches, separated by dark bands. When he brings the blades closer together, the patch widens. Ludovica tells him that he is looking at diffraction, the phenomenon that sets the limit of sharpness of every telescope of the base.

## A wave that opens out {#onda}

To understand what is happening, Ludovica starts from waves on water. A straight sea wave that arrives at a breakwater with a narrow opening, as wide as the distance between two crests, spreads out beyond the breakwater in semicircles, as if the opening were a new source. An opening many wavelengths wide lets through an almost straight wave, which spreads little and only at the edges. Light is a wave, and does the same. Whether it spreads a little or a lot depends on the ratio between the width of the opening and the wavelength.

The wavelength of the red light of the laser is about 633 nanometres, six ten-thousandths of a millimetre. Ettore’s gap is about a tenth of a millimetre wide, a hundred and fifty times as much: narrow enough for the light to spread visibly, wide enough for the spreading to stay small, a few thousandths of a radian.

## Huygens’s principle {#huygens}

In the seventeenth century the Dutchman Christiaan Huygens proposed a way of following the propagation of a wave: each point reached by a wave behaves like a source of secondary waves, and the next wavefront is the envelope of all those waves. For a free wave the secondary waves add up so as to rebuild the same front a little further on. When the wave passes through a slit, only the points of the slit emit secondary waves, and their sum, beyond the slit, depends on the direction. In the straight-ahead direction the waves from all the points of the slit arrive in phase and reinforce each other: it is the bright centre of the patch. In oblique directions the waves that have left different points travel different paths, and can cancel.

## Where the first darkness falls {#minimo}

Ludovica shows Ettore how to find the first dark band with an argument of two lines. The slit, of width $a$, is divided into two halves. Each point of the upper half has a partner in the lower half, at a distance $a/2$. In a direction inclined at an angle $\theta$, the waves of the two partners differ in path by $(a/2)\sin\theta$. If this difference is half a wavelength, the two waves cancel, and with them every pair of partners: the light in that direction is zero. The condition $(a/2)\sin\theta = \lambda/2$ gives the first minimum. Dividing the slit into four, six, eight parts we find the others, and in general

$$a\sin\theta = m\lambda, \qquad m = \pm 1, \pm 2, \dots$$

The formula has the same form as the one for the fringes of two slits, with the opposite meaning: here it indicates the dark bands, and the direction $m = 0$ is the bright centre.

With the 633-nanometre laser and a slit of a tenth of a millimetre, the first minimum falls at $\sin\theta = 6.3 \times 10^{-3}$. On the wall two metres away, the two first minima are about a centimetre and a quarter each from the centre, and the central patch is about {{fe|1}} centimetres wide. Ettore measures it with a ruler and finds 2.6 centimetres: the slit is a little less than a tenth of a millimetre wide.

## The shape of the patch {#forma}

The central patch is bright and twice as wide as the side patches, which are much fainter: the first is about 4.7 per cent of the central one, the second about 1.6 per cent. Almost all the light therefore goes into the central patch, which widens when the slit narrows. With a slit as wide as the wavelength, the first minimum would fall at ninety degrees, and the light would spread in all directions in front of the slit. With a slit of one millimetre, the spreading goes down to a few ten-thousandths of a radian, and on the wall two metres away an almost sharp line is seen.

Ettore notices a detail: the patch is elongated in the direction perpendicular to the slit. A long, narrow slit limits the wave only across its width, and the light opens out in that direction; along the slit, which is a centimetre long, the aperture is large and the light stays concentrated.

## Straight light and sound that turns {#suono}

If light opens out when it passes through an aperture, why do the shadows of everyday objects look sharp and why does light seem to travel in a straight line? Because everyday openings and objects are millions of times wider than the wavelength of light, and the spreading is minute. Sound has wavelengths of tenths of a metre and of metres, comparable to doors and corridors, and it turns corners: in the corridors of the base one hears the voice of someone speaking in the next module without seeing them. Outside the base, in the vacuum, sound does not propagate at all, and the rovers communicate by radio waves. These too behave like light or like sound according to their wavelength. Long radio waves, of tens of metres, get round hills a little by diffraction; the microwaves of the fast links, of a few centimetres, stop behind every ridge, and this is why the base has placed relays on the heights.

## The shadow of a hair {#capello}

Ludovica takes away the blades and puts in the path of the laser one of Ettore’s hairs, stretched on a frame. On the wall almost the same pattern as for the slit appears: an elongated central patch, with dark bands and faint patches at the sides. It is Babinet’s principle, stated by the French physicist Jacques Babinet in the nineteenth century: an obstacle and an aperture of the same shape and size produce, outside the direction of the direct beam, the same diffraction pattern. The waves that pass beside the hair and those that would pass through a slit as wide as the hair complete each other, and off the axis their patterns coincide.

Ettore measures the distance between the two first minima: 5.8 centimetres on the wall two metres away. The first minimum therefore falls at $\sin\theta \approx 1.45 \times 10^{-2}$, and the thickness of the hair is

$$a = \frac{\lambda}{\sin\theta} \approx \frac{633 \times 10^{-9}}{1.45 \times 10^{-2}} \approx 44\ \mu\text{m},$$

a typical value for a fine hair. The method is used in industry to check the diameter of thin wires while they are being drawn, without touching them.

## The limit of every instrument {#limite}

Ludovica ends with the reason why diffraction matters to a base full of telescopes. Every optical instrument looks through an aperture: the pupil of the eye, the objective of a camera, the mirror of a telescope. Every aperture spreads light a little, and the image of a star, which for ray optics would be a point, becomes a small patch. Two stars that are too close give two overlapping patches, which merge into one. No perfect working of the mirrors makes that patch smaller: it is set only by the wavelength and the diameter of the aperture. On a planet without air, where no turbulence blurs the images, this is the very limit that the telescopes of the base reach every night.

## Summary {#riassunto}

A wave that passes through an aperture spreads out, the more so the narrower the aperture is compared with the wavelength: this is diffraction. Huygens’s principle explains it as the sum of the secondary waves emitted by the points of the aperture. In a slit of width $a$ the minima fall at $a\sin\theta = m\lambda$; the central patch is twice as wide as the side ones, which are 4.7 and 1.6 per cent. Light seems to travel straight because everyday apertures are enormous compared with its wavelength, while sound and long radio waves get round obstacles. By Babinet’s principle a hair diffracts like a slit of the same width, and its thickness can be measured. Diffraction sets the limit of sharpness of every optical instrument.

## Check questions {#controllo}

::: esercizio The narrower gap [base]
If Ettore’s gap is narrowed from 0.10 to 0.05 mm, how does the width of the central patch change?
>>> soluzione
It doubles: the first minimum falls at twice the angle, because $\sin\theta = \lambda/a$, and the patch goes from about 2.5 to about 5 cm on the wall two metres away.
:::

::: esercizio The green laser [medio]
With the same gap of 0.10 mm and a green laser of 532 nm, how wide is the central patch on the wall 2.0 m away?
>>> soluzione
$\sin\theta = 532 \times 10^{-9}/10^{-4} = 5.32 \times 10^{-3}$, and the patch is $2 \times 2.0 \times 5.32 \times 10^{-3} \approx 2.1$ cm wide.
:::

::: esercizio The steel wire [avanzato]
A thin wire lit with the 633 nm laser gives, on a screen at 1.50 m, a distance of 19.0 mm between the first and the third minimum on the same side. How thick is the wire?
>>> soluzione
Between the first and the third minimum there are two intervals, so each interval is 9.5 mm and corresponds to $\sin\theta \approx 9.5/1500 = 6.33 \times 10^{-3}$ for $m = 1$. The thickness is $a = \lambda/\sin\theta \approx 633 \times 10^{-9}/6.33 \times 10^{-3} = 0.10$ mm.
:::

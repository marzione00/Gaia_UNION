---
id: m07
titolo: The spiral of arrows
sottotitolo: Proof written in a notebook resting against the Gibe monolith, to derive with the sum of many small arrows the intensity of the pattern of a slit, find where its minima fall and how much the side maxima weigh, and then move on to a grating of many slits, obtaining the width of its lines, its resolving power and the orders that are missing
tipo: dimostrazione
livello: approfondisci
minuti: 45
luogo: raro:inselberg
concetti: single-slit diffraction; diffraction gratings; resolving power of a grating
fonti: Book of the galaxy, chapter “Diffraction and resolving power”, paragraphs “Diffraction by a slit” and “Diffraction gratings”
---
## The notebook on the monolith {#quaderno}

The Gibe monolith is a column of black rock that rises alone on the plain, half a day by rover from {{colonia}}. Iñaki Echeverría stops there with Ettore Valsecchi during a break, and in the notebook resting against the rock he invites him to derive for himself the two formulas he uses every day: the pattern of a slit and the lines of a grating. There is a single tool, the sum of waves represented as arrows.

## The arrows of a slit {#frecce}

A slit of width $a$ is divided into a great many thin strips, all equal. Each sends towards the screen a weak wave, which is represented by a short arrow, as long as its amplitude and oriented according to its phase. In the straight-ahead direction, $\theta = 0$, all the waves arrive in phase: the arrows line up one behind the other along a straight line, and their sum is an arrow of length $E_0$, the greatest field.

In a direction inclined at $\theta$, two neighbouring strips, a distance $\delta$ apart, send waves with a path difference $\delta\sin\theta$, and each arrow is rotated by a small angle relative to the one before. Placed end to end, the arrows leave the straight line and curve into an arc of a circle. The length of the arc is still $E_0$, because the arrows are the same; the angle through which the last arrow is rotated relative to the first is the phase difference between the two edges of the slit,

$$\beta = \frac{2\pi}{\lambda}\,a\sin\theta.$$

The resulting field is the chord that joins the beginning and the end of the arc. An arc of length $E_0$ that turns through an angle $\beta$ belongs to a circle of radius $r = E_0/\beta$, and its chord is $2r\sin(\beta/2)$. If we call $\alpha = \beta/2 = \pi a\sin\theta/\lambda$, the field is

$$E = E_0\,\frac{\sin\alpha}{\alpha},$$

and the intensity, proportional to the square of the field,

$$I = I_{\max}\left(\frac{\sin\alpha}{\alpha}\right)^{2}.$$

## Minima and maxima {#minimi}

The intensity vanishes when the chord vanishes, that is when the arc closes into a complete circle, or into two, or into three: $\beta = 2\pi m$, or in other words $\alpha = m\pi$. In terms of the angle, $a\sin\theta = m\lambda$ with $m$ a whole number other than zero. This is the formula for the minima, found again with a drawing: at the first minimum the slit contains exactly one wavelength of path difference between its edges, and the arrows make one whole turn.

Between two minima the arc winds through a turn and a half, two turns and a half, and the chord reaches a maximum. The exact calculation requires solving the equation $\tan\alpha = \alpha$, which gives $\alpha \approx 1.43\pi$ and $\alpha \approx 2.46\pi$, a little before the midpoints. The first side maximum is $(\sin\alpha/\alpha)^2 \approx 0.047$ of the central one, the second about $0.016$. The central maximum goes from $\alpha = -\pi$ to $\alpha = +\pi$, and is twice as wide as the side ones, which go from one multiple of $\pi$ to the next. The arrows also show why the side maxima are so weak: when the chord is greatest, a large part of the arc is wound into complete turns that cancel out, and only the last half-turn contributes.

## A round aperture {#rotonda}

Ettore asks where the factor 1.22 of the Airy disc comes from. Iñaki answers with the same arrows. A circular aperture can be divided into parallel strips, like a slit, with one difference: the strips have different lengths. Those near the centre are as long as the diameter, those near the edge are extremely short. The arrows of the strips therefore have different lengths, large at the centre of the arc and small at the ends. For the sum to vanish, the arc has to wind a little more than one complete turn, so that the long arrows of the centre are compensated by the short ones of the edges, and the first minimum arrives at an angle a little larger than that of a slit as wide as the diameter: $1.22\lambda/D$ instead of $\lambda/D$. The exact calculation requires Bessel functions, which Airy calculated by hand in 1835; the arrows explain the sign and the order of magnitude of the correction.

## Many slits {#reticolo}

Now Iñaki adds a second level. A grating has $N$ equal slits, a distance $d$ apart. Each slit, on its own, gives a field $E_1$ with the pattern just found. The $N$ slits add up like $N$ equal arrows, of length $E_1$, each rotated relative to the one before by the phase difference between neighbouring slits,

$$\varphi = \frac{2\pi}{\lambda}\,d\sin\theta.$$

When $\varphi$ is a multiple of $2\pi$ the $N$ arrows are aligned, the sum is $NE_1$ and the intensity $N^2$ times that of a single slit: these are the lines, at $d\sin\theta = m\lambda$. The $N$ arrows form a regular polygon, and its chord is $E_1\sin(N\varphi/2)/\sin(\varphi/2)$, a formula obtained like that of the arc. A small change of $\varphi$ is enough for the polygon to close: the sum vanishes for the first time when the arrows make one complete turn, that is for $N\varphi = 2\pi$ more than at the line. The line is therefore, in terms of $\varphi$, only $2\pi/N$ wide on each side: more slits, thinner lines. Between two lines there appear $N - 1$ zeros and $N - 2$ weak secondary maxima.

## Resolving power {#potere}

Ettore now has everything he needs to prove the formula for resolving power. Two wavelengths, $\lambda$ and $\lambda + \Delta\lambda$, give lines of order $m$ at neighbouring angles. According to the Rayleigh criterion they can be told apart when the line of the second falls on the first zero of the first. The line of the second is where $d\sin\theta = m(\lambda + \Delta\lambda)$; the first zero of the first, beside its line, is where the path difference between neighbouring slits exceeds $m\lambda$ by $\lambda/N$, that is $d\sin\theta = m\lambda + \lambda/N$. Setting them equal,

$$m\,\Delta\lambda = \frac{\lambda}{N}, \qquad R = \frac{\lambda}{\Delta\lambda} = Nm.$$

The resolving power grows with the number of slits lit and with the order, and is independent of the spacing: a wide grating and a high order separate lines that are extremely close.

## The missing orders {#mancanti}

The intensity of a grating is the product of the two factors: that of the $N$ slits, which decides where the lines fall, and that of the single slit, which acts as an envelope and decides how bright each line is. If a line falls right on a minimum of the envelope, it is missing. This happens when $d\sin\theta = m\lambda$ and at the same time $a\sin\theta = m'\lambda$, that is when $d/a = m/m'$. With slits half as wide as the spacing, $d = 2a$, all the even orders are missing: the second, the fourth, the sixth. Iñaki recalls that the makers of gratings play precisely with the shape of the grooves to shift the envelope and send the light into the order they want.

## Summary {#riassunto}

If a slit is divided into many strips and their waves are added up as arrows, the arrows lie along an arc of a circle of length $E_0$, and the field is the chord: $E = E_0\sin\alpha/\alpha$ with $\alpha = \pi a\sin\theta/\lambda$. The intensity vanishes when the arc closes, $a\sin\theta = m\lambda$; the side maxima, close to $\alpha = 1.43\pi$ and $2.46\pi$, are 4.7 and 1.6 per cent. For a grating of $N$ slits the arrows form a polygon: the lines fall at $d\sin\theta = m\lambda$, with a width proportional to $1/N$, and the Rayleigh criterion gives $R = Nm$. The pattern of the single slit acts as an envelope, and for rational $d/a$ some orders are missing.

## Check questions {#controllo}

::: esercizio Half a turn [base]
In a direction in which the phase difference between the edges of the slit is $\beta = \pi$, what shape is the arc of the arrows and what is the intensity compared with the maximum?
>>> soluzione
The arc is a semicircle; the chord is the diameter, $2E_0/\pi$, and the intensity is $(2/\pi)^2 \approx 0.41$ of the maximum.
:::

::: esercizio The zeros between two lines [medio]
A grating with 5 slits lit: how many zeros and how many secondary maxima are there between two consecutive lines?
>>> soluzione
$N - 1 = 4$ zeros and $N - 2 = 3$ secondary maxima.
:::

::: esercizio The missing third order [avanzato]
In a grating the slits are a third as wide as the spacing. Which orders are missing, and what fraction of the greatest intensity does the first order have relative to the zero order?
>>> soluzione
With $d = 3a$ orders 3, 6, 9 are missing. In the first order $\sin\theta = \lambda/d$, so $\alpha = \pi a/d = \pi/3$, and the envelope is $(\sin(\pi/3)/(\pi/3))^2 \approx (0.866/1.047)^2 \approx 0.68$.
:::

::: esercizio The first maximum in degrees [medio]
For a slit 20 µm wide lit at 600 nm, at about what angle does the first side maximum fall, close to $\alpha = 1.43\pi$?
>>> soluzione
From $\alpha = \pi a\sin\theta/\lambda = 1.43\pi$ it follows that $\sin\theta = 1.43 \times 600 \times 10^{-9}/2.0 \times 10^{-5} \approx 0.043$, that is $\theta \approx 2.5°$.
:::

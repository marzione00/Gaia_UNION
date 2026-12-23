---
id: m13
titolo: The heat of dawn
sottotitolo: Case of the Moar greenhouses, where for weeks the cooling plant worked flat out in the hours after dawn and before sunset, reconstructed with the layered coating of the panes, which turns back the heat of the star when the light arrives head-on and lets it through when it arrives at a grazing angle, and with the solutions discussed to correct it
tipo: caso
livello: applica
minuti: 35
luogo: sito:serre
concetti: antireflection layers and dielectric mirrors; interference in thin films; path difference; structural colours
fonti: Book of the galaxy, chapter “Interference and interferometers”, paragraph “Thin films”; the greenhouses, names and measurements of the case are invented
c-wq: flux*1361*0.05*cos(75*pi/180)
c-wn: flux*1361*0.05
---
## The hot weeks {#settimane}

The Moar greenhouses are long pressurised tunnels, a few kilometres from {{colonia}}, with an almost flat roof made of glass panels. The glass carries a layered coating that turns back part of the near infrared of the star, the part of its heat that plants do not use to grow. After the panels of a whole greenhouse had been replaced, Iselda Corradini, who runs the crops, noticed an anomaly repeated every day: in the two hours after dawn and in the two hours before sunset the temperature inside rose more than expected, and the cooling plant worked flat out. In the middle of the day, with the star high and the light at its most intense, everything went back within limits.

## The first hypotheses {#ipotesi}

The first hypothesis was a defect in the coating. A sample of glass was taken to the colony’s optical laboratory and measured with the spectrophotometer, which lights the sample head-on: the reflected band went from 760 to 1150 nanometres, exactly as designed. The second hypothesis was a fault in the sensors, and this one fell too: three different thermometers gave the same curve. A third hypothesis blamed the cooling plant, which in the middle of the day, however, disposed of a larger load without effort.

## The red clue {#indizio}

The key came from a sensor that nobody was looking at. The greenhouses also measure red light, the light that chlorophyll absorbs most, at around 660 nanometres. At dawn and at sunset that sensor showed a drop that the geometry of grazing light explained only in part. Marisol Quintero, who designs the colony’s optical coatings, understood at once what it meant: the band reflected by the glass, when the light arrived at a steep slant, had shifted towards short wavelengths and had entered the red.

## The band that slides {#banda}

A layered coating reflects because the waves sent back by its many interfaces come out in phase. For a layer of index $n$ and thickness $d$ the delay between two successive reflections is $2nd\cos\theta_t$, where $\theta_t$ is the angle of the ray inside the layer. When the light arrives at a slant, $\cos\theta_t$ decreases, the delay gets shorter, and the condition for reinforcement is satisfied by shorter wavelengths. For a coating with effective index $n_e$ the band shifts roughly according to

$$\lambda(\theta) \approx \lambda_0\sqrt{1-\frac{\sin^2\theta}{n_e^2}},$$

where $\theta$ is the angle of incidence on the glass. With an effective index of about 1.8, at 75° the factor is about 0.84. Marisol tilted the sample in the spectrophotometer and measured the band at that angle: it went from about 640 to about 970 nanometres. The coating now also turned back part of the visible red, and let through the near infrared between 970 and 1150 nanometres.

## How much heat {#calore}

The star, of type A with a surface at about 7760 kelvin, emits a lot of its energy in the blue and in the near ultraviolet, and about 16% in the band between 760 and 1150 nanometres. The part between 970 and 1150 nanometres, which the coating let through for grazing light, is about 5% of the total: a third of what the glass should have turned back. For a beam arriving head-on, that 5% corresponds to about {{wn|0}} watts per square metre. On a flat roof, with the star 75° from the vertical, the light is spread over a surface four times as large, and the extra infrared is about {{wq|0}} watts per square metre of roof. For a greenhouse of a thousand square metres that means tens of extra kilowatts, in the very hours in which the plant, designed with the coating measured head-on, expected a low load.

## Two bands instead of one {#polarizzazione}

By tilting the sample, Marisol found a second effect. Light arriving obliquely at a surface behaves differently according to the direction in which its electric field oscillates: perpendicular to the plane of incidence or parallel to it. For the first polarisation the reflections at the surfaces between the layers grow with the angle, and the reflected band widens; for the second they weaken, because they approach Brewster’s angle, and the band narrows. The light of the star is unpolarised, and contains the two components in equal parts. At 75° the glass turned back the first well and the second badly, and part of the infrared that still fell inside the band passed all the same. The calculations made with the shifted band alone therefore underestimated the extra heat, and the measurement in grazing light, made with a power sensor behind the sample, gave a value for it a little larger than the one estimated.

## The role of the missing air {#aria}

On Earth the same coating would have caused a much smaller problem. When the Sun is low, its light passes through several times as much air as at noon, and arrives weakened and reddened. On a planet without an atmosphere the light of dawn has the same intensity and the same colour as the light of noon, and only its inclination changes. The designers had used tables prepared for greenhouses on Earth, in which the grazing hours count for little.

## The precedent on Earth {#precedente}

The shift of the bands with the angle is well known to those who build interference filters. Phone cameras, for example, have in front of the sensor a filter that cuts out the near infrared; with wide-angle lenses the light that reaches the edges of the sensor arrives at a steep slant, the cut-off of the filter shifts towards blue, and the edges of the image can take on a colour cast. Many manufacturers combine the layered filter with a glass that absorbs infrared, whose behaviour depends little on the angle.

## The solutions {#soluzioni}

Iselda and Marisol’s group proposed three remedies. The first widens the designed band towards long wavelengths, up to about 1350 nanometres, so that at 75° it still covers up to 1150: more layers are needed and the glass costs more. The second uses materials with a higher index, which raise the effective index and reduce the shift. The third adds a glass that absorbs infrared: it is independent of the angle, but the heat absorbed warms the glass, which radiates part of it inwards. The colony chose the first remedy for the new greenhouses and, for those already built, a reflecting blind that is spread over the roof in the grazing hours.

## Summary {#riassunto}

In the Moar greenhouses the anomalous heat of dawn and sunset came from a layered coating tested only with perpendicular light. In an interference coating the delay between the reflections is $2nd\cos\theta_t$ and decreases with the slant, and the reflected band shifts towards short wavelengths: at 75° it went from 760–1150 to about 640–970 nanometres, letting in about 5% of the power of the star. Without an atmosphere grazing light keeps its intensity and colour, and the defect weighs more than on Earth. The solutions widen the band, raise the indices or add an absorber.

## Check questions {#controllo}

::: esercizio The edge at 60° [base]
With an effective index of 1.8, where at 60° of incidence is the edge of the band designed at 1150 nm?
>>> soluzione
The factor is $\sqrt{1-0.75/3.24} \approx 0.877$, and the edge goes down to about 1010 nm.
:::

::: esercizio The wider band [medio]
Up to what wavelength must the band reach, measured head-on, in order to cover up to 1150 nm at 75° as well?
>>> soluzione
We need $\lambda_0 \times 0.844 = 1150$ nm, that is $\lambda_0 \approx 1360$ nm, in agreement with the 1350 nm or so of the first remedy.
:::

::: esercizio The higher index [avanzato]
With an effective index of 2.2, by how much does the edge designed at 1150 nm shift at 75°? Compare it with the case of 1.8.
>>> soluzione
The factor is $\sqrt{1-0.933/4.84} \approx 0.898$ and the edge goes down to about 1030 nm, a shift of about 120 nm against the 180 nm or so of the case of 1.8.
:::

---
id: m04
titolo: Three methods for a stone
sottotitolo: The density of a sample from the outcrop measured with a calliper, with a graduated cylinder and with hydrostatic weighing, and the uncertainties of each method
tipo: laboratorio
livello: applica
minuti: 40
luogo: minore:affioramento, sito:campo
concetti: measuring the density of solids and liquids; uncertainty and significant figures; propagation of uncertainty in a ratio; Archimedes' principle
fonti: JCGM 100:2008, Evaluation of measurement data. Guide to the expression of uncertainty in measurement (GUM), BIPM, 2008; J. R. Taylor, An Introduction to Error Analysis, 2nd edition, University Science Books, 1997, chapters 2 and 3; Book of the galaxy, chapter “Matter, properties and density”, paragraphs “Measuring density” and “How reliable a density is”
c-m: 73.6
c-a1: 3.02
c-a2: 2.98
c-a3: 3.05
c-v1: a1*a2*a3
c-r1: m/v1
c-u1: r1*sqrt(3*(0.02/3)^2+(0.1/m)^2)
c-v2: 77.5-50.0
c-uv2: sqrt(2)*0.5
c-r2: m/v2
c-u2: r2*sqrt((uv2/v2)^2+(0.1/m)^2)
c-ma: 46.1
c-loss: m-ma
c-v3: loss/0.9972
c-r3: m/loss*0.9972
c-u3: r3*sqrt((0.1/m)^2+(sqrt(2)*0.1/loss)^2)
c-p1: u1/r1*100
c-p2: u2/r2*100
c-p3: u3/r3*100
---
## The question {#domanda}

Pietro Lanzi has brought to the laboratory a grey fragment broken off the outcrop closest to {{colonia}}. He maintains that it is the same rock as the seam that the colony works further down the valley, and he wants to know without waiting for the chemical analysis. Tomás Echeverría proposes a quick test: measuring the density of the fragment with three different methods and seeing whether the results agree with one another and with the density of the rock of the seam, which the mine register sets at 2.67 grams per cubic centimetre with an uncertainty of 0.02.

The precise question for the laboratory is therefore this: with the colony’s instruments, which method measures the density of the fragment with the smallest uncertainty, and is the result compatible with the value of the seam?

## The material {#materiale}

The fragment has been squared with a stone saw into an almost cubic block, with rather irregular faces. The laboratory has:

- a balance with a resolution of a tenth of a gram, calibrated in {{colonia}} with standard masses;
- a calliper with a resolution of five hundredths of a millimetre, which on the irregular faces, however, allows measurements repeatable only to within two tenths of a millimetre;
- a 100-millilitre graduated cylinder with marks every millilitre;
- a thin thread, a support that allows the sample to be hung beneath the pan of the balance, and distilled water at {{Tc|0}} degrees, with a density of 0.9972 grams per millilitre.

The mass of the sample in air is {{m|1}} grams, with an uncertainty of a tenth of a gram.

## First method: the calliper {#calibro}

The three dimensions measured are {{a1|2}}, {{a2|2}} and {{a3|2}} centimetres, each with an uncertainty of two hundredths of a centimetre. The volume is the product, {{v1|2}} cubic centimetres, and the density is {{r1|3}} grams per cubic centimetre.

To estimate the uncertainty one uses the rule for products and quotients of independent quantities: the relative uncertainties add in quadrature,

$$\frac{u_\rho}{\rho} = \sqrt{\left(\frac{u_m}{m}\right)^2 + \left(\frac{u_{a_1}}{a_1}\right)^2 + \left(\frac{u_{a_2}}{a_2}\right)^2 + \left(\frac{u_{a_3}}{a_3}\right)^2} .$$

Each side contributes about 0.67%, the mass 0.14%. The relative uncertainty on the density is about {{p1|1}}%, that is {{u1|3}} grams per cubic centimetre. The contribution of the mass is negligible: in this method it is geometry that counts. Then there is a systematic error that the formula does not see, because the irregular faces make the sample different from a perfect block; the true volume is usually a little smaller than the one calculated from the maximum sides, and the true density a little greater.

## Second method: the graduated cylinder {#cilindro}

The cylinder contains 50.0 millilitres of water. When the sample is immersed, the level rises to 77.5 millilitres. The volume of the sample is {{v2|1}} millilitres and the density is {{r2|3}} grams per cubic centimetre.

Every reading of the meniscus has an uncertainty of about half a millilitre, half the distance between two marks. The volume is the difference between two readings, and for a difference the absolute uncertainties add in quadrature: $u_V = \sqrt{0.5^2 + 0.5^2} \approx {{uv2|2}}$ millilitres. The relative uncertainty on the density rises to about {{p2|1}}%, that is {{u2|3}} grams per cubic centimetre. The method is quick and works with any shape, but the marks of the cylinder are too far apart for so small a sample: the same reading error weighs less on a large sample, which displaces much more water.

## Third method: hydrostatic weighing {#idrostatica}

The sample is hung with the thread beneath the pan of the balance and immersed in a beaker of water, without touching the bottom or the walls. The balance shows {{ma|1}} grams: the difference from the weighing in air, {{loss|1}} grams, is the mass of the water displaced. The volume of the sample is therefore {{v3|2}} cubic centimetres, and the density

$$\rho = \frac{m}{m - m_{\mathrm{in}}}\,\rho_{\mathrm{water}} \approx {{r3|3}}\un{g/cm^3} .$$

The two weighings each have an uncertainty of a tenth of a gram. The loss of weight, a difference between two weighings, has an uncertainty of about 0.14 grams, and the relative uncertainty on the density comes out at about {{p3|1}}%, that is {{u3|3}} grams per cubic centimetre. It is the most precise of the three methods, because the balance measures masses with a relative uncertainty much smaller than that with which the calliper measures the sides or the cylinder the volumes.

Three precautions make the weighing reliable. The thread must be thin, because its immersed volume receives a buoyant force too. The air bubbles that stay attached to the surface of the stone must be removed with a brush, because they increase the apparent volume. Porous rocks absorb water for a few minutes after immersion: the reading must be taken when it has settled.

::: figura libro-archimede
{"w":640,"h":290,"items":[{"t":"line","p":[150,20,150,40],"c":"ax","w":2},{"t":"rect","p":[130,40,40,70],"c":"muted","r":4},{"t":"line","p":[150,110,150,150],"c":"ax","w":1.6},{"t":"text","p":[180,80],"s":"152.4 g","c":"force","size":13,"a":"start"},{"t":"rect","p":[128,150,44,36],"c":"force","r":3},{"t":"text","p":[150,250],"s":"in air","c":"ax","size":13},{"t":"line","p":[450,20,450,40],"c":"ax","w":2},{"t":"rect","p":[430,40,40,70],"c":"muted","r":4},{"t":"line","p":[450,110,450,150],"c":"ax","w":1.6},{"t":"text","p":[480,80],"s":"122.0 g","c":"force","size":13,"a":"start"},{"t":"rect","p":[428,150,44,36],"c":"force","r":3},{"t":"text","p":[450,250],"s":"immersed in water","c":"ax","size":13},{"t":"poly","pts":[[370,130],[370,232],[530,232],[530,130]],"c":"ax","w":2},{"t":"rect","p":[372,140,156,90],"c":"body","r":0},{"t":"rect","p":[428,150,44,36],"c":"force","r":3},{"t":"arrow","p":[495,205,495,165],"c":"force3","w":2,"head":8},{"t":"text","p":[502,190],"s":"buoyant force","c":"force3","size":12,"a":"start"},{"t":"text","p":[320,276],"s":"apparent loss of mass: 30.4 g, that is, the volume of the sample in cm³ (for a water density ρ ≈ 1)","c":"muted","size":11}]}
---
The hydrostatic weighing of the laboratory’s rock sample. Immersed in water, the sample receives a buoyant force, and the balance shows a smaller apparent mass; the difference between the two readings is the mass of the water displaced.
:::

## The comparison {#confronto}

| Method | Density (g/cm³) | Uncertainty (g/cm³) | Relative uncertainty |
|---|---:|---:|---:|
| Calliper | {{r1|3}} | {{u1|3}} | {{p1|1}}% |
| Cylinder | {{r2|3}} | {{u2|3}} | {{p2|1}}% |
| Hydrostatic weighing | {{r3|3}} | {{u3|3}} | {{p3|1}}% |

The three results agree within their respective uncertainties: the intervals all overlap. Hydrostatic weighing gives the most precise value, and its interval, from {{r3|3}} minus {{u3|3}} to {{r3|3}} plus {{u3|3}}, overlaps that of the rock of the seam, from 2.65 to 2.69. The measurement is therefore compatible with Pietro’s hypothesis. A compatible measurement is still far from a proof, because many different rocks have densities between 2.6 and 2.7, from granite to compact limestone. Density rules out some hypotheses, for example a rock rich in iron minerals, but to identify the rock other tests are needed.

The result is written with a number of figures suited to the uncertainty. With an uncertainty of about one hundredth, the density from the hydrostatic weighing is written with three significant figures, that is with two decimals; writing four would give an impression of precision that the measurement does not have.

## Check questions {#controllo}

::: esercizio A larger sample [medio]
With a sample ten times larger in volume, would the cylinder method become more precise than the calliper? Reason on the relative uncertainties.
>>> soluzione
The absolute uncertainty on the volume measured with the cylinder stays at about 0.7 millilitres, while the volume becomes ten times larger: the relative uncertainty drops from about 2.6% to about 0.26%, provided the sample fits into a cylinder with marks at the same spacing. With the calliper the relative uncertainty of each side drops only by a factor equal to the growth of the side, that is about 2.15. With a large sample the cylinder therefore becomes competitive. Anyone who answers that the uncertainty stays the same because the instrument is the same is confusing absolute uncertainty with relative uncertainty.
:::

::: esercizio A forgotten bubble [base]
During the hydrostatic weighing an air bubble of 0.2 cubic centimetres stays attached to the stone. Does the value of the density come out larger or smaller than the true one? By how much, roughly?
>>> soluzione
The bubble increases the immersed volume, so the buoyant force and the apparent loss of weight grow by about 0.2 grams. The calculated volume grows by about 0.7% and the density comes out about 0.7% smaller, that is by about 0.02 grams per cubic centimetre, more than the estimated uncertainty. It is a systematic error, which repeating the measurement does not reveal.
:::

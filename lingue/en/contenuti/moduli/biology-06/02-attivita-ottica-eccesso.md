---
id: m02
titolo: Optical activity and enantiomeric excess
sottotitolo: The polarimeter, specific rotation and the measurement of how unbalanced a mixture is
tipo: capitolo
livello: applica
minuti: 55
luogo: base
concetti: polarised light; optical activity; polarimeter; specific rotation; racemic mixture; enantiomeric excess
fonti: A. M. Shaw, Astrochemistry, §1.3; P. Atkins, J. de Paula, Physical Chemistry, 11th ed., ch. 12; Book of the galaxy, chapter “Chirality and homochirality”, sections “Optical activity” and “The enantiomeric excess”
c-gr: g/9.81
---

Tomás Ferreira keeps the polarimeter in a room without windows, three metres below ground level, because the temperature has to stay constant within half a degree.

The instrument measures an angle, and the angle says how unbalanced a mixture is towards one of the two forms.

## Polarised light {#polarizzata}

Light is an electromagnetic wave, and the electric field vibrates perpendicularly to the direction of propagation.

In ordinary light the direction of vibration changes at random from one wave train to the next, so all the directions perpendicular to the ray are equally represented.

A polarising filter lets through only the component that vibrates in a fixed plane, and the light that comes out is called **linearly polarised**.

The fraction that passes through a second filter, rotated by an angle $\theta$ with respect to the first, follows Malus’s law:

$$I = I_0 \cos^2\theta .$$

At ninety degrees the transmission vanishes, and this extinction position is the one the polarimeter uses, because the eye and the detector judge a minimum better than a maximum.

| θ (degrees) | cos²θ | Transmission |
|---|---|---|
| 0 | 1.000 | 100 % |
| 30 | 0.750 | 75.0 % |
| 45 | 0.500 | 50.0 % |
| 60 | 0.250 | 25.0 % |
| 85 | 0.0076 | 0.76 % |
| 90 | 0.000 | 0 % |

The last row but one explains the choice: close to extinction a rotation of five degrees changes the transmission from zero to less than one per cent, so the position of the minimum is located precisely.

## What a chiral solution does {#ruota}

When linearly polarised light passes through a solution of a chiral substance, the plane of vibration comes out rotated by an angle $\alpha$.

The phenomenon is called **optical activity** and was discovered by Jean-Baptiste Biot in 1815, thirty years before Pasteur found its molecular cause.

The modern explanation is that linearly polarised light can be decomposed into two circularly polarised components, one right-handed and one left-handed, and that a chiral substance has slightly different refractive indices for the two: the two components advance at different speeds, and their recombination at the exit gives a rotated plane.

The two enantiomers rotate the plane by equal and opposite angles.

The one that rotates clockwise, looking towards the source, is called **dextrorotatory** and is indicated with a plus sign; the one that rotates anticlockwise is called **laevorotatory** and is indicated with a minus sign.

The module insists on a point that creates confusion: the sign of the rotation has no fixed relation with the letters D and L. D-glucose is dextrorotatory, D-fructose is laevorotatory, and both belong to the D series.

The reason is that the rotation depends on the whole molecule and on the wavelength, while the Fischer letter depends on the configuration of a single reference carbon.

::: figura libro-polarimetro
{"w":640,"h":210,"items":[{"t":"circle","p":[50,120,22],"c":"accent"},{"t":"text","p":[50,162],"s":"lamp","c":"accent","size":11},{"t":"arrow","p":[75,120,600,120],"c":"ax","w":1.2,"head":8},{"t":"rect","p":[134,72,12,96],"c":"body","r":3},{"t":"poly","pts":[[134,72],[146,72],[146,168],[134,168]],"close":true,"c":"force2","w":1.6},{"t":"line","p":[140,90,140,150],"c":"force2","w":2.4},{"t":"text","p":[140,186],"s":"polariser","c":"force2","size":11},{"t":"rect","p":[220,94,200,52],"c":"body","r":6},{"t":"poly","pts":[[220,94],[420,94],[420,146],[220,146]],"close":true,"c":"force3","w":1.6},{"t":"text","p":[320,124],"s":"chiral solution","c":"force3","size":12},{"t":"text","p":[320,186],"s":"length l, concentration c","c":"muted","size":11},{"t":"rect","p":[494,72,12,96],"c":"body","r":3},{"t":"poly","pts":[[494,72],[506,72],[506,168],[494,168]],"close":true,"c":"force2","w":1.6},{"t":"line","p":[487.3,92.8,512.7,147.2],"c":"force2","w":2.4},{"t":"text","p":[500,186],"s":"analyser","c":"force2","size":11},{"t":"line","p":[500,64,500,44],"c":"muted","w":1},{"t":"line","p":[500,120,516.9,83.7],"c":"force","w":1.6,"dash":true},{"t":"text","p":[530,60],"s":"α","c":"force","size":14},{"t":"text","p":[600,106],"s":"eye","c":"ax","size":11,"a":"end"}]}
---
Diagram of a polarimeter. The polariser selects a plane of vibration; the chiral solution rotates it by an angle $\alpha$; the analyser, turned by the same angle, lets the light through again.
:::

## Specific rotation {#specifica}

The rotation measured grows with the quantity of substance that the light meets, so with the concentration and with the length of the tube.

::: legge Specific rotation
$$[\alpha] = \frac{\alpha}{l\,c}$$
with $\alpha$ in degrees, $l$ in decimetres and $c$ in grams per millilitre. The value usually refers to the yellow sodium line and to twenty degrees.
:::

Sucrose has a specific rotation of plus 66.5 degrees.

A solution with thirty grams in a hundred millilitres, that is, $c = 0.30$ grams per millilitre, in a tube of one decimetre, rotates the plane by

$$\alpha = 66.5 \times 1 \times 0.30 = 19.95 \approx 20^\circ .$$

The relation is linear, so doubling the concentration doubles the angle, and the same holds for the length of the tube.

| c (g/mL) | l (dm) | α of sucrose (degrees) |
|---|---|---|
| 0.10 | 1 | 6.65 |
| 0.30 | 1 | 19.95 |
| 0.30 | 2 | 39.90 |
| 0.05 | 2 | 6.65 |
| 0.30 | 0.5 | 9.98 |

The first and the fourth rows show that a longer tube compensates for a more dilute solution, and this is the way to follow when there is little sample.

## The racemate {#racemo}

A mixture in equal parts of the two enantiomers is called a **racemate**, or racemic mixture. A mixture of this kind leaves the plane of the light where it finds it, because the two contributions cancel out.

The name comes from the racemic acid of wine barrels, the substance that Pasteur separated.

A racemate is obtained almost always when a chiral molecule forms from achiral reagents without chiral catalysts: the two forms have the same energy and form through mirror-image transition states, so they have the same probability.

This is the reason why the homochirality of life requires an explanation: ordinary chemistry does not produce it.

## The enantiomeric excess {#eccesso}

To measure how far a mixture departs from the racemate one uses the enantiomeric excess.

::: definizione Enantiomeric excess
$$ee = \frac{L - D}{L + D}$$
where $L$ and $D$ are the quantities of the two enantiomers. It is zero for a racemate, one for the pure L form, minus one for the pure D form.
:::

A mixture with 75 per cent of the L form and 25 per cent of the D form has

$$ee = \frac{75 - 25}{100} = 0.50 = 50 \ \% .$$

The mixture can be read as half racemate and half pure L form: the excess molecules are those left without a mirror companion.

The inverse relation is needed just as often: the fraction of the L form is

$$f_L = \frac{1 + ee}{2} ,$$

so an excess of 30 per cent corresponds to 65 per cent of the L form.

| ee | L fraction | D fraction |
|---|---|---|
| 0 % | 50.0 % | 50.0 % |
| 1 % | 50.5 % | 49.5 % |
| 10 % | 55.0 % | 45.0 % |
| 18.5 % | 59.25 % | 40.75 % |
| 50 % | 75.0 % | 25.0 % |
| 99 % | 99.5 % | 0.5 % |

The fourth row corresponds to the excess measured for isovaline in the Murchison meteorite, and shows how far an excess of eighteen per cent is from homochirality: four molecules in ten are still of the opposite form.

::: figura libro-eccesso
{"w":640,"h":290,"items":[{"t":"axes","o":[90,250],"x":[520,"fraction of L form (%)"],"y":[230,"ee (%)"],"sx":3.6,"sy":1.1,"xt":[[0,"0"],[25,"25"],[50,"50"],[75,"75"],[100,"100"]],"yt":[[0,"−100"],[50,"−50"],[100,"0"],[150,"50"],[200,"100"]]},{"t":"plot","o":[90,250],"sx":3.6,"sy":1.1,"pts":[[0,0],[100,200]],"c":"force2","w":2.4},{"t":"line","p":[90,140,450,140],"c":"muted","w":0.8,"dash":true},{"t":"circle","p":[270,140,5],"c":"muted"},{"t":"text","p":[278,156],"s":"racemate","c":"muted","size":11,"a":"start"},{"t":"circle","p":[360,85,5],"c":"force"},{"t":"text","p":[350,79],"s":"75 % L: ee = 50 %","c":"force","size":11,"a":"end"},{"t":"circle","p":[450,30,5],"c":"force"},{"t":"text","p":[440,34],"s":"pure L","c":"force","size":11,"a":"end"},{"t":"circle","p":[90,250,5],"c":"force"},{"t":"text","p":[100,254],"s":"pure D","c":"force","size":11,"a":"start"}]}
---
Enantiomeric excess as a function of the fraction of L form in the mixture. The racemate, with $50\%$ of each form, has zero excess; the pure substance has an excess of $100\%$.
:::

## From the rotation to the excess {#purezza}

Since the rotation is proportional to the excess, the ratio between the rotation of a mixture and that of the pure enantiomer gives the excess directly, a quantity also called optical purity.

A solution of sucrose that showed a specific rotation of plus 13.3 degrees would have

$$ee = \frac{13.3}{66.5} = 0.20 = 20 \ \% .$$

The method is simple and has a limit of sensitivity.

To measure an excess of one per cent on a substance with a specific rotation of fifteen degrees, in a tube of one decimetre with a concentration of 0.01 grams per millilitre, the angle to be measured is

$$\alpha = 15 \times 1 \times 0.01 \times 0.01 = 1.5\times10^{-3} \ \text{degrees} ,$$

that is, five seconds of arc, at the limit of what a laboratory polarimeter distinguishes.

The excesses in meteorites, a few per cent on quantities of micrograms, are therefore out of reach of polarimetry, and are measured by first separating the two enantiomers with chromatography on a chiral stationary phase and then counting them with the mass spectrometer.

## What the colony measures {#misura}

The laboratory of {{colonia}} uses the polarimeter for the checks and chromatography for the real samples.

The polarimeter serves to verify the standards: a solution of pure L-alanine in dilute hydrochloric acid must give plus 14.5 degrees of specific rotation, and any deviation signals a weighing error or contamination.

The ice samples give quantities that are too small, so they go to chromatography.

The control procedure that Ferreira has imposed requires every chromatographic series to include a synthetic racemate prepared in the laboratory: if the column returns for that racemate an excess different from zero beyond the uncertainty, the whole series is suspect, because the column is introducing an asymmetry of its own.

In the last two years this check has discarded three series out of forty-one.

## Optical rotatory dispersion {#dispersione}

The specific rotation depends on the wavelength, and the dependence carries information.

Far from any absorption band, the rotation grows as the wavelength decreases, according to the Drude relation:

$$[\alpha] = \frac{K}{\lambda^2 - \lambda_0^2} ,$$

where $\lambda_0$ is the wavelength of the nearest absorption band and $K$ a constant of the substance.

| λ (nm) | [α] of sucrose (degrees) |
|---|---|
| 656 | +53.0 |
| 589 | +66.5 |
| 546 | +78.2 |
| 486 | +98.0 |
| 436 | +121.0 |

The values grow by a factor of 2.3 in going from red to violet, so the wavelength always has to be specified.

The choice of the yellow sodium line at 589 nanometres is historical and practical: the sodium lamp is stable, cheap and almost monochromatic.

Measurement at several wavelengths is called optical rotatory dispersion, and makes it possible to estimate the position of the absorption band, that is, to obtain structural information.

For sucrose, fitting the five values of the table to the Drude relation gives $\lambda_0$ around 150 nanometres, consistent with the absorption of the hydroxyl groups in the far ultraviolet.

## Circular dichroism {#dicroismo}

There is a second technique, more informative, that measures the difference in absorption between the two circular components instead of the difference in refractive index.

It is called circular dichroism, and the quantity measured is

$$\Delta A = A_{\text{s}} - A_{\text{d}} ,$$

that is, the difference between the absorbances for left-handed and right-handed circularly polarised light.

The technique works only inside an absorption band, so it requires knowing the spectrum of the substance, and in exchange it gives a spectrum instead of a number.

| Technique | Where it works | What it gives |
|---|---|---|
| polarimetry | far from the bands | one number per wavelength |
| optical rotatory dispersion | far from the bands | a curve, position of the band |
| circular dichroism | inside the bands | a spectrum, secondary structure |

The most common use of circular dichroism concerns proteins: the alpha helix, the beta sheet and the random coil have characteristic spectra in the far ultraviolet, so the technique measures the structural composition of a protein in solution.

The laboratory of {{colonia}} does not have the instrument, because it requires an intense ultraviolet source and a photoelastic modulator, and this is one of the gaps that the annual report points out.

## Questions {#esercizi}

::: esercizio A rotation to calculate [base]
A solution of a substance with a specific rotation of plus 45 degrees, a concentration of 0.20 grams per millilitre, in a tube of 2 decimetres. What angle is measured?
>>> soluzione
$\alpha = 45 \times 2 \times 0.20 = 18$ degrees.
:::

::: esercizio Malus’s law [medio]
An analyser is rotated by 88 degrees with respect to the polariser. By how much does the transmission change if it is rotated by one more degree, up to 89?
>>> soluzione
At 88 degrees $\cos^2 88^\circ = 1.22\times10^{-3}$, at 89 degrees $\cos^2 89^\circ = 3.05\times10^{-4}$. The transmission goes from 0.122 per cent to 0.0305 per cent, that is, it falls to a quarter. Close to extinction the sensitivity is greatest, and this justifies the choice of working at the minimum.
:::

::: esercizio The check with the racemate [avanzato]
Why might a chiral chromatographic column return a non-zero excess for a true racemate, and how is the problem corrected?
>>> soluzione
Because the two enantiomers come out at different times and their peaks can have different shapes: if one of the two broadens through secondary interactions with the stationary phase, the area calculated depends on how the peak is integrated, so the apparent excess is not zero.
:::

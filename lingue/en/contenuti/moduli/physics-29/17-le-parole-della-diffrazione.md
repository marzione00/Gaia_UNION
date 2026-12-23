---
id: m17
titolo: The words of diffraction
sottotitolo: Thirty terms of diffraction and resolution, from the slit to Bragg’s law, each with the meaning it has in these modules and, where it helps, with the misunderstanding people fall into most often between the shadow of a hair, the image of a star and the spectrum of a grating
tipo: glossario
livello: base
minuti: 25
luogo: base
concetti: single-slit diffraction; Babinet's principle; Airy disc; Rayleigh criterion; resolution of the eye and of instruments; turbulence and adaptive optics; sampling and pixels; coronagraphs and extrasolar planets; diffraction gratings; resolving power of a grating; spectrographs and radial velocities; Bragg's law and X-rays
fonti: Book of the galaxy, chapter “Diffraction and resolving power”, from the paragraph “Before you start” to the paragraph “An experiment: a CD as a grating”, glossary and summary
---
## How the entries are ordered {#ordine}

The entries follow the path of the planet’s modules: the waves that pass through apertures, telescopes and their limit, the air that makes it worse, the pixels that record it, the gratings that separate colours and the X-rays that read crystals. Ludovica Ferrandi has collected them for the students of the school of {{colonia}}, who before their first shift at the telescope must be able to say why a star never becomes a point.

## Waves and apertures {#aperture}

**Diffraction.** The spreading of a wave that passes through an aperture or goes round the edge of an obstacle, the greater the narrower the aperture is compared with the wavelength. The name goes back to Grimaldi, in the seventeenth century.

**Huygens’s principle.** The idea that each point reached by a wave behaves as a source of secondary waves, whose sum forms the next wavefront.

**Slit.** A long, narrow aperture, a few tens or hundreds of wavelengths wide, which spreads light in the direction of its width.

**Diffraction minimum.** A direction in which the waves of a slit of width $a$ cancel, at $a\sin\theta = m\lambda$ with $m$ a whole number other than zero. *Common misunderstanding:* confusing this formula with that of the lines of a grating, which has the same form and indicates the maxima instead.

**Central maximum.** The bright patch in the straight-ahead direction after a slit, twice as wide as the side patches, which are 4.7 and 1.6 per cent of its intensity.

**Babinet’s principle.** The rule by which an aperture and an obstacle of the same shape produce, outside the direction of the direct beam, the same diffraction pattern; it allows a hair to be measured like a slit.

::: figura libro-fenditura
{"w":760,"h":285,"items":[{"t":"axes","o":[47.5,250],"x":[700,"sin θ, in units of λ/a"],"y":[225,"I/I_max"],"sx":95,"sy":215,"xt":[[0.5,"−3"],[1.5,"−2"],[2.5,"−1"],[3.5,"0"],[4.5,"1"],[5.5,"2"]],"yt":[[0,"0"],[0.5,"0.5"],[1,"1"]]},{"t":"plot","o":[47.5,250],"sx":95,"sy":215,"pts":[[0,0.0082711],[0.01,0.0083104],[0.02,0.0083335],[0.03,0.0083402],[0.04,0.0083305],[0.05,0.0083043],[0.06,0.0082615],[0.07,0.0082023],[0.08,0.0081268],[0.09,0.0080353],[0.1,0.0079278],[0.11,0.0078049],[0.12,0.007667],[0.13,0.0075144],[0.14,0.0073477],[0.15,0.0071676],[0.16,0.0069746],[0.17,0.0067695],[0.18,0.0065531],[0.19,0.0063262],[0.2,0.0060896],[0.21,0.0058443],[0.22,0.0055913],[0.23,0.0053316],[0.24,0.0050662],[0.25,0.0047963],[0.26,0.0045229],[0.27,0.0042473],[0.28,0.0039705],[0.29,0.0036939],[0.3,0.0034185],[0.31,0.0031457],[0.32,0.0028767],[0.33,0.0026127],[0.34,0.0023549],[0.35,0.0021046],[0.36,0.001863],[0.37,0.0016312],[0.38,0.0014105],[0.39,0.001202],[0.4,0.0010068],[0.41,0.000826],[0.42,0.0006606],[0.43,0.0005116],[0.44,0.0003799],[0.45,0.0002665],[0.46,0.0001722],[0.47,0.0000977],[0.48,0.0000438],[0.49,0.000011],[0.5,0],[0.51,0.0000112],[0.52,0.000045],[0.53,0.0001017],[0.54,0.0001817],[0.55,0.0002849],[0.56,0.0004116],[0.57,0.0005616],[0.58,0.0007349],[0.59,0.0009313],[0.6,0.0011505],[0.61,0.001392],[0.62,0.0016554],[0.63,0.0019402],[0.64,0.0022456],[0.65,0.002571],[0.66,0.0029155],[0.67,0.0032782],[0.68,0.0036581],[0.69,0.004054],[0.7,0.004465],[0.71,0.0048897],[0.72,0.0053268],[0.73,0.005775],[0.74,0.0062329],[0.75,0.0066989],[0.76,0.0071716],[0.77,0.0076494],[0.78,0.0081306],[0.79,0.0086136],[0.8,0.0090968],[0.81,0.0095784],[0.82,0.0100566],[0.83,0.0105299],[0.84,0.0109964],[0.85,0.0114543],[0.86,0.0119021],[0.87,0.0123379],[0.88,0.0127601],[0.89,0.013167],[0.9,0.0135571],[0.91,0.0139286],[0.92,0.0142802],[0.93,0.0146103],[0.94,0.0149175],[0.95,0.0152006],[0.96,0.0154581],[0.97,0.015689],[0.98,0.0158922],[0.99,0.0160666],[1,0.0162114],[1.01,0.0163257],[1.02,0.016409],[1.03,0.0164605],[1.04,0.0164799],[1.05,0.0164668],[1.06,0.0164209],[1.07,0.0163423],[1.08,0.0162309],[1.09,0.016087],[1.1,0.0159107],[1.11,0.0157027],[1.12,0.0154633],[1.13,0.0151935],[1.14,0.0148939],[1.15,0.0145655],[1.16,0.0142096],[1.17,0.0138272],[1.18,0.0134198],[1.19,0.0129889],[1.2,0.012536],[1.21,0.012063],[1.22,0.0115715],[1.23,0.0110637],[1.24,0.0105415],[1.25,0.010007],[1.26,0.0094626],[1.27,0.0089105],[1.28,0.0083532],[1.29,0.007793],[1.3,0.0072326],[1.31,0.0066744],[1.32,0.0061212],[1.33,0.0055755],[1.34,0.0050401],[1.35,0.0045177],[1.36,0.0040109],[1.37,0.0035225],[1.38,0.003055],[1.39,0.0026113],[1.4,0.0021939],[1.41,0.0018055],[1.42,0.0014484],[1.43,0.0011252],[1.44,0.0008383],[1.45,0.00059],[1.46,0.0003824],[1.47,0.0002178],[1.48,0.0000979],[1.49,0.0000247],[1.5,0],[1.51,0.0000252],[1.52,0.0001019],[1.53,0.0002312],[1.54,0.0004143],[1.55,0.0006521],[1.56,0.0009453],[1.57,0.0012944],[1.58,0.0016999],[1.59,0.0021618],[1.6,0.0026801],[1.61,0.0032546],[1.62,0.0038848],[1.63,0.0045701],[1.64,0.0053094],[1.65,0.0061017],[1.66,0.0069457],[1.67,0.0078398],[1.68,0.0087823],[1.69,0.0097711],[1.7,0.0108042],[1.71,0.0118791],[1.72,0.0129932],[1.73,0.0141438],[1.74,0.0153279],[1.75,0.0165422],[1.76,0.0177836],[1.77,0.0190484],[1.78,0.0203331],[1.79,0.0216338],[1.8,0.0229466],[1.81,0.0242674],[1.82,0.025592],[1.83,0.0269162],[1.84,0.0282356],[1.85,0.0295457],[1.86,0.0308421],[1.87,0.0321202],[1.88,0.0333755],[1.89,0.0346033],[1.9,0.0357992],[1.91,0.0369585],[1.92,0.0380768],[1.93,0.0391495],[1.94,0.0401724],[1.95,0.0411412],[1.96,0.0420516],[1.97,0.0428997],[1.98,0.0436815],[1.99,0.0443933],[2,0.0450316],[2.01,0.0455931],[2.02,0.0460746],[2.03,0.0464732],[2.04,0.0467863],[2.05,0.0470115],[2.06,0.0471468],[2.07,0.0471904],[2.08,0.0471408],[2.09,0.046997],[2.1,0.0467581],[2.11,0.0464237],[2.12,0.0459938],[2.13,0.0454687],[2.14,0.0448491],[2.15,0.0441362],[2.16,0.0433314],[2.17,0.0424368],[2.18,0.0414548],[2.19,0.0403881],[2.2,0.03924],[2.21,0.0380142],[2.22,0.0367147],[2.23,0.0353463],[2.24,0.0339138],[2.25,0.0324228],[2.26,0.030879],[2.27,0.0292889],[2.28,0.0276591],[2.29,0.0259967],[2.3,0.0243095],[2.31,0.0226052],[2.32,0.0208922],[2.33,0.0191794],[2.34,0.0174757],[2.35,0.0157906],[2.36,0.0141338],[2.37,0.0125155],[2.38,0.010946],[2.39,0.0094359],[2.4,0.0079961],[2.41,0.0066379],[2.42,0.0053724],[2.43,0.0042113],[2.44,0.0031662],[2.45,0.002249],[2.46,0.0014715],[2.47,0.0008458],[2.48,0.000384],[2.49,0.000098],[2.5,0],[2.51,0.000102],[2.52,0.0004159],[2.53,0.0009537],[2.54,0.001727],[2.55,0.0027474],[2.56,0.0040262],[2.57,0.0055747],[2.58,0.0074036],[2.59,0.0095235],[2.6,0.0119448],[2.61,0.0146774],[2.62,0.0177306],[2.63,0.0211138],[2.64,0.0248355],[2.65,0.0289039],[2.66,0.0333267],[2.67,0.038111],[2.68,0.0432635],[2.69,0.0487901],[2.7,0.0546963],[2.71,0.0609867],[2.72,0.0676656],[2.73,0.0747363],[2.74,0.0822015],[2.75,0.0900633],[2.76,0.0983229],[2.77,0.1069808],[2.78,0.1160367],[2.79,0.1254897],[2.8,0.1353379],[2.81,0.1455787],[2.82,0.1562085],[2.83,0.1672233],[2.84,0.1786178],[2.85,0.1903861],[2.86,0.2025217],[2.87,0.2150168],[2.88,0.2278631],[2.89,0.2410515],[2.9,0.2545719],[2.91,0.2684135],[2.92,0.2825648],[2.93,0.2970134],[2.94,0.3117462],[2.95,0.3267493],[2.96,0.3420082],[2.97,0.3575075],[2.98,0.3732312],[2.99,0.3891627],[3,0.4052847],[3.01,0.4215794],[3.02,0.4380283],[3.03,0.4546122],[3.04,0.4713119],[3.05,0.4881071],[3.06,0.5049774],[3.07,0.5219019],[3.08,0.5388594],[3.09,0.5558283],[3.1,0.5727867],[3.11,0.5897124],[3.12,0.6065829],[3.13,0.6233758],[3.14,0.6400684],[3.15,0.6566379],[3.16,0.6730614],[3.17,0.6893161],[3.18,0.7053791],[3.19,0.7212279],[3.2,0.7368397],[3.21,0.7521923],[3.22,0.7672633],[3.23,0.7820308],[3.24,0.7964733],[3.25,0.8105695],[3.26,0.8242984],[3.27,0.8376396],[3.28,0.8505732],[3.29,0.8630797],[3.3,0.8751402],[3.31,0.8867364],[3.32,0.8978506],[3.33,0.9084659],[3.34,0.918566],[3.35,0.9281352],[3.36,0.9371589],[3.37,0.9456231],[3.38,0.9535146],[3.39,0.9608211],[3.4,0.9675312],[3.41,0.9736345],[3.42,0.9791214],[3.43,0.9839832],[3.44,0.9882124],[3.45,0.9918023],[3.46,0.9947473],[3.47,0.9970426],[3.48,0.9986847],[3.49,0.9996711],[3.5,1],[3.51,0.9996711],[3.52,0.9986847],[3.53,0.9970426],[3.54,0.9947473],[3.55,0.9918023],[3.56,0.9882124],[3.57,0.9839832],[3.58,0.9791214],[3.59,0.9736345],[3.6,0.9675312],[3.61,0.9608211],[3.62,0.9535146],[3.63,0.9456231],[3.64,0.9371589],[3.65,0.9281352],[3.66,0.918566],[3.67,0.9084659],[3.68,0.8978506],[3.69,0.8867364],[3.7,0.8751402],[3.71,0.8630797],[3.72,0.8505732],[3.73,0.8376396],[3.74,0.8242984],[3.75,0.8105695],[3.76,0.7964733],[3.77,0.7820308],[3.78,0.7672633],[3.79,0.7521923],[3.8,0.7368397],[3.81,0.7212279],[3.82,0.7053791],[3.83,0.6893161],[3.84,0.6730614],[3.85,0.6566379],[3.86,0.6400684],[3.87,0.6233758],[3.88,0.6065829],[3.89,0.5897124],[3.9,0.5727867],[3.91,0.5558283],[3.92,0.5388594],[3.93,0.5219019],[3.94,0.5049774],[3.95,0.4881071],[3.96,0.4713119],[3.97,0.4546122],[3.98,0.4380283],[3.99,0.4215794],[4,0.4052847],[4.01,0.3891627],[4.02,0.3732312],[4.03,0.3575075],[4.04,0.3420082],[4.05,0.3267493],[4.06,0.3117462],[4.07,0.2970134],[4.08,0.2825648],[4.09,0.2684135],[4.1,0.2545719],[4.11,0.2410515],[4.12,0.2278631],[4.13,0.2150168],[4.14,0.2025217],[4.15,0.1903861],[4.16,0.1786178],[4.17,0.1672233],[4.18,0.1562085],[4.19,0.1455787],[4.2,0.1353379],[4.21,0.1254897],[4.22,0.1160367],[4.23,0.1069808],[4.24,0.0983229],[4.25,0.0900633],[4.26,0.0822015],[4.27,0.0747363],[4.28,0.0676656],[4.29,0.0609867],[4.3,0.0546963],[4.31,0.0487901],[4.32,0.0432635],[4.33,0.038111],[4.34,0.0333267],[4.35,0.0289039],[4.36,0.0248355],[4.37,0.0211138],[4.38,0.0177306],[4.39,0.0146774],[4.4,0.0119448],[4.41,0.0095235],[4.42,0.0074036],[4.43,0.0055747],[4.44,0.0040262],[4.45,0.0027474],[4.46,0.001727],[4.47,0.0009537],[4.48,0.0004159],[4.49,0.000102],[4.5,0],[4.51,0.000098],[4.52,0.000384],[4.53,0.0008458],[4.54,0.0014715],[4.55,0.002249],[4.56,0.0031662],[4.57,0.0042113],[4.58,0.0053724],[4.59,0.0066379],[4.6,0.0079961],[4.61,0.0094359],[4.62,0.010946],[4.63,0.0125155],[4.64,0.0141338],[4.65,0.0157906],[4.66,0.0174757],[4.67,0.0191794],[4.68,0.0208922],[4.69,0.0226052],[4.7,0.0243095],[4.71,0.0259967],[4.72,0.0276591],[4.73,0.0292889],[4.74,0.030879],[4.75,0.0324228],[4.76,0.0339138],[4.77,0.0353463],[4.78,0.0367147],[4.79,0.0380142],[4.8,0.03924],[4.81,0.0403881],[4.82,0.0414548],[4.83,0.0424368],[4.84,0.0433314],[4.85,0.0441362],[4.86,0.0448491],[4.87,0.0454687],[4.88,0.0459938],[4.89,0.0464237],[4.9,0.0467581],[4.91,0.046997],[4.92,0.0471408],[4.93,0.0471904],[4.94,0.0471468],[4.95,0.0470115],[4.96,0.0467863],[4.97,0.0464732],[4.98,0.0460746],[4.99,0.0455931],[5,0.0450316],[5.01,0.0443933],[5.02,0.0436815],[5.03,0.0428997],[5.04,0.0420516],[5.05,0.0411412],[5.06,0.0401724],[5.07,0.0391495],[5.08,0.0380768],[5.09,0.0369585],[5.1,0.0357992],[5.11,0.0346033],[5.12,0.0333755],[5.13,0.0321202],[5.14,0.0308421],[5.15,0.0295457],[5.16,0.0282356],[5.17,0.0269162],[5.18,0.025592],[5.19,0.0242674],[5.2,0.0229466],[5.21,0.0216338],[5.22,0.0203331],[5.23,0.0190484],[5.24,0.0177836],[5.25,0.0165422],[5.26,0.0153279],[5.27,0.0141438],[5.28,0.0129932],[5.29,0.0118791],[5.3,0.0108042],[5.31,0.0097711],[5.32,0.0087823],[5.33,0.0078398],[5.34,0.0069457],[5.35,0.0061017],[5.36,0.0053094],[5.37,0.0045701],[5.38,0.0038848],[5.39,0.0032546],[5.4,0.0026801],[5.41,0.0021618],[5.42,0.0016999],[5.43,0.0012944],[5.44,0.0009453],[5.45,0.0006521],[5.46,0.0004143],[5.47,0.0002312],[5.48,0.0001019],[5.49,0.0000252],[5.5,0],[5.51,0.0000247],[5.52,0.0000979],[5.53,0.0002178],[5.54,0.0003824],[5.55,0.00059],[5.56,0.0008383],[5.57,0.0011252],[5.58,0.0014484],[5.59,0.0018055],[5.6,0.0021939],[5.61,0.0026113],[5.62,0.003055],[5.63,0.0035225],[5.64,0.0040109],[5.65,0.0045177],[5.66,0.0050401],[5.67,0.0055755],[5.68,0.0061212],[5.69,0.0066744],[5.7,0.0072326],[5.71,0.007793],[5.72,0.0083532],[5.73,0.0089105],[5.74,0.0094626],[5.75,0.010007],[5.76,0.0105415],[5.77,0.0110637],[5.78,0.0115715],[5.79,0.012063],[5.8,0.012536],[5.81,0.0129889],[5.82,0.0134198],[5.83,0.0138272],[5.84,0.0142096],[5.85,0.0145655],[5.86,0.0148939],[5.87,0.0151935],[5.88,0.0154633],[5.89,0.0157027],[5.9,0.0159107],[5.91,0.016087],[5.92,0.0162309],[5.93,0.0163423],[5.94,0.0164209],[5.95,0.0164668],[5.96,0.0164799],[5.97,0.0164605],[5.98,0.016409],[5.99,0.0163257],[6,0.0162114],[6.01,0.0160666],[6.02,0.0158922],[6.03,0.015689],[6.04,0.0154581],[6.05,0.0152006],[6.06,0.0149175],[6.07,0.0146103],[6.08,0.0142802],[6.09,0.0139286],[6.1,0.0135571],[6.11,0.013167],[6.12,0.0127601],[6.13,0.0123379],[6.14,0.0119021],[6.15,0.0114543],[6.16,0.0109964],[6.17,0.0105299],[6.18,0.0100566],[6.19,0.0095784],[6.2,0.0090968],[6.21,0.0086136],[6.22,0.0081306],[6.23,0.0076494],[6.24,0.0071716],[6.25,0.0066989],[6.26,0.0062329],[6.27,0.005775],[6.28,0.0053268],[6.29,0.0048897],[6.3,0.004465],[6.31,0.004054],[6.32,0.0036581],[6.33,0.0032782],[6.34,0.0029155],[6.35,0.002571],[6.36,0.0022456],[6.37,0.0019402],[6.38,0.0016554],[6.39,0.001392],[6.4,0.0011505],[6.41,0.0009313],[6.42,0.0007349],[6.43,0.0005616],[6.44,0.0004116],[6.45,0.0002849],[6.46,0.0001817],[6.47,0.0001017],[6.48,0.000045],[6.49,0.0000112],[6.5,0],[6.51,0.000011],[6.52,0.0000438],[6.53,0.0000977],[6.54,0.0001722],[6.55,0.0002665],[6.56,0.0003799],[6.57,0.0005116],[6.58,0.0006606],[6.59,0.000826],[6.6,0.0010068],[6.61,0.001202],[6.62,0.0014105],[6.63,0.0016312],[6.64,0.001863],[6.65,0.0021046],[6.66,0.0023549],[6.67,0.0026127],[6.68,0.0028767],[6.69,0.0031457],[6.7,0.0034185],[6.71,0.0036939],[6.72,0.0039705],[6.73,0.0042473],[6.74,0.0045229],[6.75,0.0047963],[6.76,0.0050662],[6.77,0.0053316],[6.78,0.0055913],[6.79,0.0058443],[6.8,0.0060896]],"c":"force2","w":2.4},{"t":"text","p":[517.8,229.9],"s":"4.7 %","c":"force","size":10},{"t":"text","p":[390,39],"s":"central maximum","c":"force2","size":10,"a":"start"}]}
---
Intensity of the diffraction pattern of a slit of width $a$ as a function of $\sin\theta$ measured in units of $\lambda/a$. The minima fall at whole multiples; the central maximum is twice as wide as the side ones, and the first side maximum is about $4.7$ per cent of the central one.
:::

## Telescopes and resolution {#telescopi}

**Airy disc.** The image of a point source given by a perfect circular aperture: a disc with 84 per cent of the light, surrounded by rings, with the first dark ring at $1.22\lambda/D$. *Common misunderstanding:* believing that a perfect mirror gives a point-like image; even the best workmanship leaves the Airy disc.

**Rayleigh criterion.** The convention by which two sources of equal brightness can be told apart when the centre of one Airy disc falls on the first dark ring of the other, at $1.22\lambda/D$.

**Sparrow criterion.** A less strict criterion, by which two sources can be told apart as long as any dip at all remains between their peaks, at about $0.95\lambda/D$.

**Angular resolving power.** The smallest angle between two sources that an instrument distinguishes; it is said to be better when it is smaller.

**Diffraction-limited.** Said of an instrument whose images reach the sharpness set by diffraction, without optical defects or turbulence to make it worse.

**Abbe limit.** The resolution of a microscope, about $\lambda/(2\,\mathrm{NA})$, where NA is the numerical aperture of the objective: about 200 nanometres in green light with an oil objective.

**Empty magnification.** A magnification beyond about twice the diameter of the objective in millimetres, which makes the image larger and darker without showing new details. *Common misunderstanding:* judging a telescope by its maximum magnification; the visible details are set by its diameter.

**Coronagraph.** An instrument that blocks the light of a star and the light diffracted by the edges of the mirror, in order to observe faint nearby objects such as planets; it was invented by Bernard Lyot in 1930 for the corona of the Sun.

## The air {#aria}

**Scintillation.** The quivering of stars seen through the atmosphere, produced by the small cells of air that concentrate and disperse the light on the pupil; planets, with their disc, twinkle less.

**Fried parameter.** The scale over which the wavefront of a star, after crossing the atmosphere, stays almost flat: ten or twenty centimetres in visible light at the best sites, more in the infrared.

**Seeing.** The sharpness of star images imposed by atmospheric turbulence, about $\lambda/r_0$, between half an arcsecond and one arcsecond at the best sites. *Common misunderstanding:* thinking that a larger telescope always gives sharper images from the ground; beyond $r_0$ it gains light, and it gains sharpness only with corrections.

**Adaptive optics.** A system that measures hundreds or thousands of times a second the deformation of the wavefront and compensates for it with a deformable mirror.

**Artificial star.** A bright point lit in the sky by a laser that excites sodium atoms at an altitude of about ninety kilometres, used as a reference by adaptive optics.

## Pixels {#pixel}

**Nyquist sampling.** The condition $p \le \lambda/(2D)$ on the angular size of the pixels, for the sensor to record all the information that the optics transmits.

**Aliasing.** The appearance of slow structures that do not exist when a signal or an image is sampled too sparsely, like the wheels that in films seem to turn backwards.

**Dithering.** The shifting of the telescope by fractions of a pixel between one exposure and the next, to sample the image more closely and reconstruct it on a finer grid.

## Gratings and spectra {#reticoli}

**Diffraction grating.** A surface with many parallel, equally spaced slits or grooves, which separates light into lines of different colours.

**Order.** The whole number $m$ that identifies the lines of a grating, in the relation $d\sin\theta = m\lambda$; the zero order contains all the colours without separating them.

**Resolving power of a grating.** The ratio $\lambda/\Delta\lambda = Nm$, which depends on the number of grooves lit and on the order. *Common misunderstanding:* believing that a finer spacing is enough; what counts is the number of grooves in use.

**Echelle grating.** A ladder grating, with grooves tilted like steps, which works in high orders and reaches resolving powers of hundreds of thousands.

**Blaze angle.** The inclination of the faces of the grooves of a grating, chosen to concentrate light in one order and in one interval of wavelengths.

**Radial velocity.** The component of the velocity of a star along the line of sight, measured by the Doppler shift of its lines, $\Delta\lambda/\lambda = v/c$.

## X-rays {#raggix}

**Bragg’s law.** The condition $2d\sin\theta = m\lambda$ by which the reflections of X-rays from the planes of a crystal a distance $d$ apart add up in phase, with $\theta$ measured from the planes.

**Diffractometer.** The instrument that irradiates a crystal or a powder with X-rays and measures the angles of the diffracted rays, in order to recognise minerals by the distances between their planes.

## To check the entries {#verifica}

::: esercizio The disc of a small telescope [base]
What Rayleigh limit does a 10 cm telescope have at 550 nm?
>>> soluzione
$1.22 \times 550 \times 10^{-9}/0.10 \times 206{,}265 \approx 1.4''$.
:::

::: esercizio The grating for sodium [base]
How many grooves lit are needed in the first order to separate two lines at 589.0 and 589.6 nm?
>>> soluzione
$R = 589.3/0.6 \approx 1000$, so about a thousand grooves.
:::

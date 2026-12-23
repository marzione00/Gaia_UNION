---
id: m03
titolo: The light of other stars and the red edge
sottotitolo: Wien’s law, possible pigments and spectral biosignatures
tipo: capitolo
livello: approfondisci
minuti: 60
luogo: base
concetti: Wien's law; stellar spectrum; pigment; absorption spectrum; red edge; spectral biosignature; vegetation index; quantum yield
fonti: N. Y. Kiang et al., Spectral signatures of photosynthesis, Astrobiology, 2007; J. R. Morris et al., Biology: How Life Works, 2nd ed., §26.4; Book of the galaxy, chapter “Photosynthesis and the light of other stars”, section “The light of other stars”
c-fluxp: 100*flux
c-gr: g/9.81
---

The second container of the base houses the spectroradiometer with which Eustachio Ferranti measures the light at the ground, and the notebook of the light records there one complete spectrum every season.

## Wien’s law {#wien}

The maximum of emission of a black body depends on the temperature alone:

$$\lambda_\text{max}=\frac{b}{T},\qquad b\approx 2.898\times10^{-3}\ \mathrm{m\,K}$$

| Spectral type | Temperature | Maximum of emission |
|---|---|---|
| A | 9,000 kelvins | 322 nanometres |
| F, like {{stella}} | {{teff|0}} kelvins | 442 nanometres |
| G, like the Sun | 5,772 kelvins | 502 nanometres |
| K | 4,440 kelvins | 653 nanometres |
| M | 3,200 kelvins | 906 nanometres |

The last row falls in the near infrared, outside the interval that the terrestrial pigments use, and the chapter dedicates the section on the possible pigments to this case.

| Quantity | Value for {{stella}} |
|---|---|
| fraction of the energy between 400 and 700 nanometres | 42 per cent |
| fraction below 400 nanometres | 17 per cent |
| fraction beyond 700 nanometres | 41 per cent |
| ratio between blue and red photons | 1.7 |

The last row is the datum that distinguishes this planet: under the Sun the same ratio is worth 1.1, so the local light contains proportionally many more photons of high energy.

## What changes for the pigments {#pigmentistelle}

| Type of star | Problem for the photosynthesis | Plausible adaptation |
|---|---|---|
| A and F | excess of ultraviolet and of blue | abundant protective pigments |
| G | none, the terrestrial case | chlorophylls |
| K | shift towards the red | chlorophylls, with a slight advantage |
| M | maximum in the infrared | pigments that absorb beyond 700 nanometres |

The last row describes the most debated case of the literature brought by the colony: under a red dwarf oxygenic photosynthesis would require more photons per electron, because each one carries less energy.

| Quantity under a red dwarf | Value |
|---|---|
| energy of a photon at 1,000 nanometres | 1.99×10⁻¹⁹ joules |
| ratio with a photon at 680 nanometres | 0.68 |
| photons required per electron, estimated | from 3 to 4 instead of 2 |

The last row implies from twelve to sixteen photons per molecule of carbon dioxide instead of eight, and the chapter records that terrestrial pigments with absorption beyond the seven hundred nanometres already exist, in the purple bacteria and in some cyanobacteria.

| Pigment | Maximum of absorption | Organism |
|---|---|---|
| bacteriochlorophyll a | 805 and 865 nanometres | purple bacteria |
| bacteriochlorophyll b | 1,020 nanometres | some purple bacteria |
| chlorophyll d | 710 nanometres | one cyanobacterium |
| chlorophyll f | 720 nanometres | cyanobacteria in shady environments |

The second row carries the maximum furthest shifted into the infrared among the known pigments, and its existence shows that the chemistry allows absorption at those wavelengths.

::: figura libro-assorbimento
{"w":790,"h":295,"items":[{"t":"axes","o":[70,260],"x":[690,"wavelength, nm"],"y":[240,"relative absorption"],"sx":0.85,"sy":200,"xt":[[50,"400"],[150,"500"],[250,"600"],[350,"700"],[450,"800"],[550,"900"]],"yt":[]},{"t":"plot","o":[70,260],"sx":0.85,"sy":200,"pts":[[0,0.0000018],[3,0.0000048],[6,0.0000122],[9,0.00003],[12,0.0000709],[15,0.0001618],[18,0.0003554],[21,0.0007525],[24,0.0015348],[27,0.0030163],[30,0.0057114],[33,0.0104198],[36,0.0183156],[39,0.0310195],[42,0.0506168],[45,0.0795801],[48,0.1205486],[51,0.1759416],[54,0.2474135],[57,0.3352177],[60,0.4376016],[63,0.5504014],[66,0.6670044],[69,0.7788008],[72,0.8761382],[75,0.9496584],[78,0.9917696],[81,0.997936],[84,0.9674826],[87,0.9037164],[90,0.8133355],[93,0.7052707],[96,0.5892377],[99,0.4743225],[102,0.3678794],[105,0.274907],[108,0.1979314],[111,0.1373068],[114,0.0917737],[117,0.0591007],[120,0.0366704],[123,0.0219224],[126,0.0126272],[129,0.0070077],[132,0.0037471],[135,0.0019305],[138,0.0009582],[141,0.0004583],[144,0.0002112],[147,0.0000938],[150,0.0000401],[153,0.0000165],[156,0.0000066],[159,0.0000025],[162,9e-7],[165,3e-7],[168,1e-7],[171,0],[174,0],[177,0],[180,0],[183,0],[186,0],[189,0],[192,0],[195,0],[198,0],[201,0],[204,0],[207,0],[210,0],[213,0],[216,0],[219,0],[222,0],[225,0],[228,0],[231,0],[234,0],[237,0],[240,0],[243,0],[246,0],[249,0],[252,0],[255,0],[258,3e-7],[261,0.0000013],[264,0.0000059],[267,0.0000244],[270,0.0000926],[273,0.0003198],[276,0.0010079],[279,0.0028978],[282,0.0076007],[285,0.0181866],[288,0.0396979],[291,0.0790494],[294,0.1435972],[297,0.2379627],[300,0.3597392],[303,0.4961151],[306,0.6241556],[309,0.7163399],[312,0.75],[315,0.7163399],[318,0.6241556],[321,0.4961151],[324,0.3597392],[327,0.2379627],[330,0.1435972],[333,0.0790494],[336,0.0396979],[339,0.0181866],[342,0.0076007],[345,0.0028978],[348,0.0010079],[351,0.0003198],[354,0.0000926],[357,0.0000244],[360,0.0000059],[363,0.0000013],[366,3e-7],[369,0],[372,0],[375,0],[378,0],[381,0],[384,0],[387,0],[390,0],[393,0],[396,0],[399,0],[402,0],[405,0],[408,0],[411,0],[414,0],[417,0],[420,0],[423,0],[426,0],[429,0],[432,0],[435,0],[438,0],[441,0],[444,0],[447,0],[450,0],[453,0],[456,0],[459,0],[462,0],[465,0],[468,0],[471,0],[474,0],[477,0],[480,0],[483,0],[486,0],[489,0],[492,0],[495,0],[498,0],[501,0],[504,0],[507,0],[510,0],[513,0],[516,0],[519,0],[522,0],[525,0],[528,0],[531,0],[534,0],[537,0],[540,0],[543,0],[546,0],[549,0],[552,0],[555,0],[558,0],[561,0],[564,0],[567,0],[570,0],[573,0],[576,0],[579,0],[582,0],[585,0],[588,0],[591,0],[594,0],[597,0],[600,0]],"c":"force3","w":2.2},{"t":"plot","o":[70,260],"sx":0.85,"sy":200,"pts":[[0,0],[3,1e-7],[6,3e-7],[9,8e-7],[12,0.0000019],[15,0.0000044],[18,0.00001],[21,0.0000221],[24,0.0000474],[27,0.0000987],[30,0.0001999],[33,0.0003934],[36,0.000752],[39,0.0013968],[42,0.0025209],[45,0.0044203],[48,0.0075309],[51,0.0124661],[54,0.0200497],[57,0.0313311],[60,0.0475704],[63,0.0701764],[66,0.1005859],[69,0.1400797],[72,0.1895422],[75,0.249189],[78,0.3183055],[81,0.3950498],[84,0.476378],[87,0.5581411],[90,0.6353727],[93,0.7027574],[96,0.755222],[99,0.7885625],[102,0.8],[105,0.7885625],[108,0.755222],[111,0.7027574],[114,0.6353727],[117,0.5581411],[120,0.476378],[123,0.5607366],[126,0.6442843],[129,0.7002752],[132,0.72],[135,0.7002752],[138,0.6442843],[141,0.5607366],[144,0.4616499],[147,0.3595333],[150,0.2648732],[153,0.1845905],[156,0.1216896],[159,0.0758874],[162,0.0447671],[165,0.0249816],[168,0.0131873],[171,0.0065851],[174,0.0031106],[177,0.0013899],[180,0.0005875],[183,0.0002349],[186,0.0000889],[189,0.0000318],[192,0.0000108],[195,0.0000034],[198,0.000001],[201,3e-7],[204,1e-7],[207,0],[210,0],[213,0],[216,0],[219,0],[222,0],[225,0],[228,0],[231,0],[234,0],[237,0],[240,0],[243,0],[246,0],[249,0],[252,0],[255,0],[258,0],[261,0],[264,0],[267,0],[270,0],[273,0],[276,0],[279,0],[282,0],[285,0],[288,0],[291,0],[294,0],[297,0],[300,0],[303,0],[306,0],[309,0],[312,0],[315,0],[318,0],[321,0],[324,0],[327,0],[330,0],[333,0],[336,0],[339,0],[342,0],[345,0],[348,0],[351,0],[354,0],[357,0],[360,0],[363,0],[366,0],[369,0],[372,0],[375,0],[378,0],[381,0],[384,0],[387,0],[390,0],[393,0],[396,0],[399,0],[402,0],[405,0],[408,0],[411,0],[414,0],[417,0],[420,0],[423,0],[426,0],[429,0],[432,0],[435,0],[438,0],[441,0],[444,0],[447,0],[450,0],[453,0],[456,0],[459,0],[462,0],[465,0],[468,0],[471,0],[474,0],[477,0],[480,0],[483,0],[486,0],[489,0],[492,0],[495,0],[498,0],[501,0],[504,0],[507,0],[510,0],[513,0],[516,0],[519,0],[522,0],[525,0],[528,0],[531,0],[534,0],[537,0],[540,0],[543,0],[546,0],[549,0],[552,0],[555,0],[558,0],[561,0],[564,0],[567,0],[570,0],[573,0],[576,0],[579,0],[582,0],[585,0],[588,0],[591,0],[594,0],[597,0],[600,0]],"c":"force","w":2.2},{"t":"plot","o":[70,260],"sx":0.85,"sy":200,"pts":[[0,0.0003637],[3,0.0008115],[6,0.0017308],[9,0.0035292],[12,0.0068797],[15,0.0128209],[18,0.0228415],[21,0.0389033],[24,0.063344],[27,0.0986009],[30,0.146728],[33,0.2087381],[36,0.2838882],[39,0.3691047],[42,0.4587844],[45,0.5451605],[48,0.6192941],[51,0.6725526],[54,0.6982522],[57,0.6930349],[60,0.6575891],[63,0.5965007],[66,0.5172779],[69,0.4288385],[72,0.3398758],[75,0.2575156],[78,0.1865278],[81,0.1291637],[84,0.0855055],[87,0.0541133],[90,0.0327394],[93,0.0189363],[96,0.0104707],[99,0.0055349],[102,0.0027971],[105,0.0013513],[108,0.0006241],[111,0.0002756],[114,0.0001163],[117,0.0000469],[120,0.0000181],[123,0.0000067],[126,0.0000024],[129,8e-7],[132,3e-7],[135,1e-7],[138,0],[141,0],[144,0],[147,0],[150,0],[153,0],[156,0],[159,0],[162,0],[165,0],[168,0],[171,0],[174,0],[177,0],[180,0],[183,0],[186,0],[189,0],[192,0],[195,0],[198,0],[201,0],[204,0],[207,0],[210,0],[213,0],[216,0],[219,0],[222,0],[225,0],[228,0],[231,0],[234,0],[237,0],[240,0],[243,0],[246,0],[249,0],[252,0],[255,0],[258,0],[261,0],[264,0],[267,0],[270,0],[273,0],[276,0],[279,0],[282,0],[285,0],[288,0],[291,0],[294,0],[297,2e-7],[300,7e-7],[303,0.000003],[306,0.000012],[309,0.0000436],[312,0.0001466],[315,0.0004554],[318,0.0013058],[321,0.0034562],[324,0.0084444],[327,0.0190456],[330,0.039653],[333,0.0762106],[336,0.1352107],[339,0.2214435],[342,0.334789],[345,0.4672358],[348,0.6019457],[351,0.7158715],[354,0.7859035],[357,0.7964523],[360,0.7450867],[363,0.6434433],[366,0.5129443],[369,0.3774736],[372,0.2564244],[375,0.160801],[378,0.0930838],[381,0.0497412],[384,0.0245366],[387,0.011173],[390,0.0046966],[393,0.0018224],[396,0.0006528],[399,0.0002159],[402,0.0000659],[405,0.0000186],[408,0.0000048],[411,0.0000012],[414,3e-7],[417,1e-7],[420,0],[423,0],[426,0],[429,0],[432,0],[435,0],[438,0],[441,0],[444,0],[447,0],[450,0],[453,0],[456,0],[459,0],[462,0],[465,0],[468,0],[471,0],[474,0],[477,0],[480,0],[483,0],[486,0],[489,0],[492,0],[495,0],[498,0],[501,0],[504,0],[507,0],[510,0],[513,0],[516,0],[519,0],[522,0],[525,0],[528,0],[531,0],[534,0],[537,0],[540,0],[543,0],[546,0],[549,0],[552,0],[555,0],[558,0],[561,0],[564,0],[567,0],[570,0],[573,0],[576,0],[579,0],[582,0],[585,0],[588,0],[591,0],[594,0],[597,0],[600,0]],"c":"force4","w":2.2},{"t":"plot","o":[70,260],"sx":0.85,"sy":200,"pts":[[0,0.2207277],[3,0.2765882],[6,0.3367462],[9,0.3983495],[12,0.4578445],[15,0.5112863],[18,0.5547567],[21,0.5848349],[24,0.5990408],[27,0.5961723],[30,0.5764737],[33,0.541601],[36,0.4943925],[39,0.4384868],[42,0.3778622],[45,0.3163755],[48,0.2573738],[51,0.2034316],[54,0.1562301],[57,0.1165744],[60,0.0845151],[63,0.0595329],[66,0.0407449],[69,0.0270945],[72,0.0175058],[75,0.0109894],[78,0.0067028],[81,0.0039722],[84,0.0022872],[87,0.0012796],[90,0.0006955],[93,0.0003673],[96,0.0001885],[99,0.000094],[102,0.0000455],[105,0.0000214],[108,0.0000098],[111,0.0000044],[114,0.0000019],[117,8e-7],[120,3e-7],[123,1e-7],[126,0],[129,0],[132,0],[135,0],[138,0],[141,0],[144,0],[147,0],[150,0],[153,0],[156,0],[159,0],[162,0],[165,0],[168,0],[171,0],[174,0],[177,0],[180,0],[183,0],[186,0],[189,0],[192,0],[195,0],[198,0],[201,0],[204,0],[207,0],[210,0],[213,0],[216,0],[219,0],[222,0],[225,0],[228,0],[231,0],[234,0],[237,0],[240,0],[243,0],[246,0],[249,0],[252,0],[255,0],[258,0],[261,0],[264,0],[267,0],[270,0],[273,0],[276,0],[279,0],[282,0],[285,0],[288,0],[291,0],[294,0],[297,0],[300,0],[303,0],[306,0],[309,0],[312,0],[315,0],[318,0],[321,0],[324,0],[327,0],[330,0],[333,0],[336,0],[339,0],[342,0],[345,0],[348,1e-7],[351,1e-7],[354,4e-7],[357,9e-7],[360,0.0000021],[363,0.000005],[366,0.0000113],[369,0.0000248],[372,0.0000533],[375,0.0001111],[378,0.0002249],[381,0.0004425],[384,0.000846],[387,0.0015714],[390,0.002836],[393,0.0049729],[396,0.0084722],[399,0.0140243],[402,0.0225559],[405,0.0352475],[408,0.0535168],[411,0.0789484],[414,0.1131591],[417,0.1575897],[420,0.213235],[423,0.2803376],[426,0.3580937],[429,0.444431],[432,0.5359253],[435,0.6279087],[438,0.7147943],[441,0.7906021],[444,0.8496247],[447,0.8871329],[450,0.9],[453,0.8871329],[456,0.8496247],[459,0.7906021],[462,0.7147943],[465,0.6279087],[468,0.5359253],[471,0.444431],[474,0.3580937],[477,0.2803376],[480,0.213235],[483,0.1575897],[486,0.1131591],[489,0.0789484],[492,0.0535168],[495,0.0352475],[498,0.0225559],[501,0.0140243],[504,0.0084722],[507,0.0049729],[510,0.002836],[513,0.0015714],[516,0.000846],[519,0.0004425],[522,0.0002249],[525,0.0001111],[528,0.0000533],[531,0.0000248],[534,0.0000113],[537,0.000005],[540,0.0000021],[543,9e-7],[546,4e-7],[549,1e-7],[552,1e-7],[555,0],[558,0],[561,0],[564,0],[567,0],[570,0],[573,0],[576,0],[579,0],[582,0],[585,0],[588,0],[591,0],[594,0],[597,0],[600,0]],"c":"force2","w":2.2},{"t":"text","p":[138,52],"s":"chlorophyll a","c":"force3","size":11},{"t":"text","p":[203.5,136],"s":"carotenoids","c":"force","size":11,"a":"start"},{"t":"text","p":[372.6,92],"s":"chlorophyll f","c":"force4","size":11},{"t":"text","p":[452.5,72],"s":"bacteriochlorophyll a","c":"force2","size":11}]}
---
Schematic absorption spectra of some photosynthetic pigments. Chlorophyll a absorbs in the blue and in the red; chlorophylls d and f, present in some cyanobacteria, shift the absorption towards the far red; the bacteriochlorophylls of anoxygenic photosynthesisers absorb in the near infrared. The positions of the peaks are indicative, because in cells they depend on the proteins to which the pigments are bound.
:::

## The red edge {#bordorosso}

| Characteristic | Value |
|---|---|
| reflectance of the vegetation in the red | from 3 to 8 per cent |
| reflectance in the near infrared | from 40 to 60 per cent |
| transition between the two | between 690 and 740 nanometres |
| name of the transition | red edge |

The third row describes the sharpest jump of the spectrum of reflectance of a leaf, and its origin is double: the chlorophyll absorbs in the red and the internal structure of the leaf scatters the infrared.

| Index | Formula | Use |
|---|---|---|
| normalised vegetation index | $\dfrac{R_\text{NIR}-R_\text{red}}{R_\text{NIR}+R_\text{red}}$ | measure of the vegetal cover |

| Surface | Reflectance in the red | In the infrared | Index |
|---|---|---|---|
| dense vegetation | 0.04 | 0.50 | 0.85 |
| sparse vegetation | 0.15 | 0.30 | 0.33 |
| bare soil | 0.25 | 0.30 | 0.09 |
| water | 0.04 | 0.02 | −0.33 |

The last row has a negative index, because the water absorbs the infrared more than the red, and this property makes it immediately distinguishable from the vegetation.

::: figura libro-bordo
{"w":740,"h":295,"items":[{"t":"axes","o":[70,260],"x":[680,"wavelength, nm"],"y":[240,"reflectance"],"sx":0.8,"sy":400,"xt":[[0,"400"],[100,"500"],[200,"600"],[300,"700"],[400,"800"],[500,"900"],[600,"1000"]],"yt":[[0,"0"],[0.1,"0.1"],[0.2,"0.2"],[0.3,"0.3"],[0.4,"0.4"],[0.5,"0.5"]]},{"t":"plot","o":[70,260],"sx":0.8,"sy":400,"pts":[[0,0.04],[4,0.04],[8,0.04],[12,0.04],[16,0.04],[20,0.0400001],[24,0.0400002],[28,0.0400004],[32,0.0400008],[36,0.0400017],[40,0.0400036],[44,0.0400073],[48,0.0400143],[52,0.0400276],[56,0.0400516],[60,0.0400941],[64,0.0401671],[68,0.0402892],[72,0.0404877],[76,0.0408011],[80,0.0412821],[84,0.0419989],[88,0.043036],[92,0.0444923],[96,0.0464759],[100,0.0490946],[104,0.0524429],[108,0.056585],[112,0.0615359],[116,0.0672437],[120,0.0735757],[124,0.0803124],[128,0.0871529],[132,0.0937319],[136,0.0996502],[140,0.1045129],[144,0.1079731],[148,0.1097722],[152,0.1097724],[156,0.1079736],[160,0.1045139],[164,0.0996516],[168,0.093734],[172,0.0871559],[176,0.0803167],[180,0.0735816],[184,0.067252],[188,0.0615475],[192,0.0566012],[196,0.0524656],[200,0.0491263],[204,0.0465201],[208,0.044554],[212,0.0431221],[216,0.042119],[220,0.0414498],[224,0.0410351],[228,0.0408142],[232,0.0407447],[236,0.0408025],[240,0.0409804],[244,0.0412876],[248,0.0417507],[252,0.0424156],[256,0.0433516],[260,0.0446576],[264,0.046471],[268,0.0489794],[272,0.052435],[276,0.0571705],[280,0.0636145],[284,0.0723007],[288,0.0838608],[292,0.0989875],[296,0.118349],[300,0.1424421],[304,0.1713933],[308,0.2047563],[312,0.2413988],[316,0.2795778],[320,0.3172353],[324,0.3524222],[328,0.3836772],[332,0.410215],[336,0.4318983],[340,0.4490654],[344,0.4623211],[348,0.4723601],[352,0.479852],[356,0.4853818],[360,0.4894304],[364,0.4923769],[368,0.494512],[372,0.4960544],[376,0.4971659],[380,0.4979657],[384,0.4985406],[388,0.4989533],[392,0.4992495],[396,0.499462],[400,0.4996144],[404,0.4997236],[408,0.4998019],[412,0.4998581],[416,0.4998983],[420,0.4999271],[424,0.4999478],[428,0.4999626],[432,0.4999732],[436,0.4999808],[440,0.4999862],[444,0.4999901],[448,0.4999929],[452,0.4999949],[456,0.4999964],[460,0.4999974],[464,0.4999981],[468,0.4999987],[472,0.499999],[476,0.4999993],[480,0.4999995],[484,0.4999996],[488,0.4999997],[492,0.4999998],[496,0.4999999],[500,0.4999999],[504,0.4999999],[508,0.5],[512,0.5],[516,0.5],[520,0.5],[524,0.5],[528,0.5],[532,0.5],[536,0.5],[540,0.5],[544,0.5],[548,0.5],[552,0.5],[556,0.5],[560,0.5],[564,0.5],[568,0.5],[572,0.5],[576,0.5],[580,0.5],[584,0.5],[588,0.5],[592,0.5],[596,0.5],[600,0.5]],"c":"force3","w":2.6},{"t":"plot","o":[70,260],"sx":0.8,"sy":400,"pts":[[0,0.1],[600,0.35]],"c":"force","w":2.2},{"t":"plot","o":[70,260],"sx":0.8,"sy":400,"pts":[[0,0.075],[10,0.0722553],[20,0.0696181],[30,0.0670844],[40,0.0646501],[50,0.0623112],[60,0.060064],[70,0.0579049],[80,0.0558304],[90,0.0538373],[100,0.0519224],[110,0.0500825],[120,0.0483148],[130,0.0466164],[140,0.0449846],[150,0.0434168],[160,0.0419105],[170,0.0404632],[180,0.0390727],[190,0.0377366],[200,0.036453],[210,0.0352197],[220,0.0340348],[230,0.0328963],[240,0.0318025],[250,0.0307516],[260,0.0297418],[270,0.0287717],[280,0.0278396],[290,0.026944],[300,0.0260836],[310,0.0252569],[320,0.0244626],[330,0.0236995],[340,0.0229663],[350,0.0222618],[360,0.0215849],[370,0.0209346],[380,0.0203098],[390,0.0197095],[400,0.0191328],[410,0.0185786],[420,0.0180462],[430,0.0175346],[440,0.0170431],[450,0.0165709],[460,0.0161172],[470,0.0156813],[480,0.0152625],[490,0.0148601],[500,0.0144735],[510,0.014102],[520,0.0137451],[530,0.0134022],[540,0.0130728],[550,0.0127562],[560,0.0124521],[570,0.0121599],[580,0.0118792],[590,0.0116094],[600,0.0113503]],"c":"force2","w":2.2},{"t":"text","p":[550,52],"s":"leaf","c":"force3","size":11,"a":"end"},{"t":"text","p":[550,112],"s":"soil","c":"force","size":11,"a":"end"},{"t":"text","p":[550,244],"s":"water","c":"force2","size":11,"a":"end"},{"t":"line","p":[294,52,350,52],"c":"ax","w":1.2},{"t":"text","p":[322,44],"s":"red edge","c":"ax","size":11}]}
---
Schematic reflectance of a green leaf, of bare soil and of water as a function of wavelength. The red edge is the rapid increase in the reflectance of vegetation between about $680$ and $750$ nm.
:::

## The red edge as a biosignature {#biosegnatura}

| Advantage | Content |
|---|---|
| strong signal | a jump of reflectance of a factor of ten |
| hard to imitate | no known mineral produces it with that shape |
| observable at a distance | measurable in the reflected spectrum of a planet |

The second row is the reason why the red edge is considered a promising biosignature, and the chapter reports the objections in the following table.

| Objection | Content |
|---|---|
| it depends on the terrestrial pigments | under other stars the transition would fall elsewhere |
| it requires an extensive vegetal cover | a microbial biosphere does not produce it |
| some minerals produce similar jumps | with a different shape, but confusable at low resolution |
| the position expected is not predictable | it depends on the local evolution |

The last row is the objection that the chapter considers most serious: looking for a jump at seven hundred and twenty nanometres presupposes pigments similar to the terrestrial ones, while under a different star the edge could fall at wavelengths that nobody is observing.

| Strategy proposed | Content |
|---|---|
| to look for a jump in any position | it requires spectra of high resolution |
| to look for the shape instead of the position | the vegetal transition is steeper than the mineral ones |
| to combine it with the atmospheric oxygen | two independent observables |

The third row is the combination that the programme considers most solid, because the two signals have different physical origins and cannot be imitated by the same abiotic process.

Ferranti records in the notebook of the light that the measurement of the local spectra serves this purpose as well: a planet with clouds at sixty-eight per cent would show a red edge attenuated by a factor of three, and the same attenuation would apply to any observation at a distance.

## The evolution of the photosynthesis {#evoluzione}

| Stage | Content |
|---|---|
| anoxygenic photosynthesis | one photosystem alone, donors other than water |
| appearance of the second photosystem | it allows water to be used |
| oxygenic photosynthesis in the cyanobacteria | before 2.7 billion years ago |
| transfer by endosymbiosis | chloroplasts of the algae and of the plants |

The second row is the decisive passage, and its rarity is notable: the coupling of the two photosystems seems to have happened once alone in the history of terrestrial life.

| Why the water is a difficult donor | Content |
|---|---|
| high reduction potential | +0.82 volts |
| it requires a complex with four manganeses | structure unique in biology |
| it produces a toxic by-product | the oxygen |

The third row connects the chapter to the one on the oxygen: the success of oxygenic photosynthesis transformed the atmosphere of the planet on which it appeared.

| Advantage of the universal donor | Content |
|---|---|
| water available everywhere | yes |
| no dependence on local sources | yes |
| consequence | oxygenic photosynthesis has colonised all the illuminated environments |

The last row explains the present prevalence: the anoxygenic phototrophs stay confined where they find their own donors, while the oxygenic ones grow wherever there is light and water.

## The spectra measured at the ground {#misurati}

| Condition of the sky | Useful irradiance | Fraction in the blue |
|---|---|---|
| complete cover | 3,400 micromoles | 39 per cent |
| gap in the clouds | 4,300 | 44 per cent |
| local dawn and dusk | 900 | 31 per cent |
| under a selective screen | 1,950 | 27 per cent |

The second row shows the effect of the clouds on the spectrum as well as on the intensity: the scattering by the droplets is more effective at short wavelengths, so the cover reddens the light transmitted.

| Quantity | At the top of the atmosphere | At the ground, overcast sky |
|---|---|---|
| fraction below 400 nanometres | 17 per cent | 6 per cent |
| fraction between 400 and 500 | 25 per cent | 21 per cent |
| fraction beyond 700 | 41 per cent | 48 per cent |

The first row is the most important protection that the clouds supply, and the notebook of the light records that with no such protection the screens of the greenhouses would have to cut the ultraviolet by a factor of ten instead of three.

## What the programme could observe {#osservare}

| Observable | Instrument required | Available at {{colonia}} |
|---|---|---|
| reflected spectrum of the ground | spectroradiometer | yes |
| reflected spectrum of the greenhouses from outside | same instrument, from above | partly |
| red edge of the crops | measurement at two bands | yes |
| vegetation index | two bands and a calculation | yes |

The third row is the measurement that the programme has carried out for two seasons on the greenhouses, and it serves as a term of comparison for what an external observer would see.

| Quantity measured on the greenhouses | Value |
|---|---|
| vegetation index of the crops | 0.79 |
| index of the surrounding regolith | 0.06 |
| area of the greenhouses out of the total visible | 0.004 per cent |
| mean index of the area | 0.06 |

The last row is the result that the notebook of the light considers instructive: a biosphere that occupies four parts in a hundred thousand of the surface is invisible in the mean index, and the same holds for any localised biosphere observed from far away. For this reason the programme reports, beside every index, the fraction of surface over which it was measured.

## The light at the ground {#suolo}

| Step | Factor | Cumulative value |
|---|---|---|
| stellar flux at the planet | {{fluxp|0}} per cent of the terrestrial one | 6.995 |
| photosynthetically active fraction | 0.42 | 2.938 |
| atmospheric transmission at midday | 0.78 | 2.292 |
| reflection and scattering of the clouds | variable | from 0.8 to 2.2 |

The third row takes account of the absorption by the carbon dioxide and the vapour, which on {{pianeta}} concerns above all the infrared and leaves the useful band almost intact.

| Band | Atmospheric transmission |
|---|---|
| from 400 to 500 nanometres | 0.74 |
| 500 to 600 | 0.80 |
| 600 to 700 | 0.81 |
| 700 to 1 100 | 0.69 |

The first row is the most penalised by the scattering, which grows as the wavelength decreases, and this attenuates in part the shift towards the blue of the spectrum of {{stella}}.

## Questions {#esercizi}

::: esercizio The maximum of emission [base]
Where does the maximum of emission of a star at 3,200 kelvins fall?
>>> soluzione
At 906 nanometres, in the near infrared: from Wien’s law, 2.898×10⁻³ divided by 3,200.
:::

::: esercizio More photons per electron [medio]
Why would more photons per molecule of carbon dioxide be needed under a red dwarf?
>>> soluzione
Because each photon carries less energy: at a thousand nanometres it carries 68 per cent of one at 680, so from three to four photons per electron are needed instead of two, that is, from twelve to sixteen per molecule instead of eight.
:::

::: esercizio The principal objection [avanzato]
Why is the expected position of the red edge the most serious objection?
>>> soluzione
Because the transition falls where the local pigments stop absorbing, and that position depends on the star under which the pigments evolved. Looking for a jump at seven hundred and twenty nanometres presupposes a biosphere adapted to a star similar to the Sun: under a red dwarf the pigments would absorb further into the infrared and the edge would fall at different wavelengths, where nobody is looking for it. The alternative strategy is to look for the steep shape of the transition in any position.
:::

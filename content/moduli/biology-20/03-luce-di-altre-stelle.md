---
id: m03
titolo: La luce di altre stelle e il bordo rosso
sottotitolo: Legge di Wien, pigmenti possibili e biosegnature spettrali
tipo: capitolo
livello: approfondisci
minuti: 60
luogo: base
concetti: legge di Wien; spettro stellare; pigmento; spettro di assorbimento; bordo rosso; biosegnatura spettrale; indice di vegetazione; rendimento quantico
fonti: N. Y. Kiang et al., Spectral signatures of photosynthesis, Astrobiology, 2007; J. R. Morris et al., Biology: How Life Works, 2ª ed., §26.4; Libro della galassia, capitolo «Fotosintesi e luce di altre stelle», sezione La luce di altre stelle
c-fluxp: 100*flux
c-gr: g/9.81
---

Il secondo container della base ospita lo spettroradiometro con cui Eustachio Ferranti misura la luce al suolo, e il quaderno della luce vi registra uno spettro completo a ogni stagione.

## La legge di Wien {#wien}

Il massimo di emissione di un corpo nero dipende dalla sola temperatura:

$$\lambda_\text{max}=\frac{b}{T},\qquad b\approx 2{,}898\times10^{-3}\ \mathrm{m\,K}$$

| Tipo spettrale | Temperatura | Massimo di emissione |
|---|---|---|
| A | 9 000 kelvin | 322 nanometri |
| F, come {{stella}} | {{teff|0}} kelvin | 442 nanometri |
| G, come il Sole | 5 772 kelvin | 502 nanometri |
| K | 4 440 kelvin | 653 nanometri |
| M | 3 200 kelvin | 906 nanometri |

L'ultima riga cade nell'infrarosso vicino, fuori dall'intervallo che i pigmenti terrestri utilizzano, e il capitolo dedica a questo caso la sezione sui pigmenti possibili.

| Grandezza | Valore per {{stella}} |
|---|---|
| frazione dell'energia fra 400 e 700 nanometri | 42 per cento |
| frazione sotto 400 nanometri | 17 per cento |
| frazione oltre 700 nanometri | 41 per cento |
| rapporto fra fotoni blu e rossi | 1,7 |

L'ultima riga è il dato che distingue questo pianeta: sotto il Sole lo stesso rapporto vale 1,1, quindi la luce locale contiene proporzionalmente molti più fotoni ad alta energia.

## Che cosa cambia per i pigmenti {#pigmentistelle}

| Tipo di stella | Problema per la fotosintesi | Adattamento plausibile |
|---|---|---|
| A e F | eccesso di ultravioletto e di blu | pigmenti protettivi abbondanti |
| G | nessuno, il caso terrestre | clorofille |
| K | spostamento verso il rosso | clorofille, con lieve vantaggio |
| M | massimo nell'infrarosso | pigmenti che assorbono oltre 700 nanometri |

L'ultima riga descrive il caso più discusso della letteratura portata dalla colonia: sotto una nana rossa la fotosintesi ossigenica richiederebbe più fotoni per elettrone, perché ciascuno porta meno energia.

| Grandezza sotto una nana rossa | Valore |
|---|---|
| energia di un fotone a 1 000 nanometri | 1,99×10⁻¹⁹ joule |
| rapporto con un fotone a 680 nanometri | 0,68 |
| fotoni richiesti per elettrone, stimati | da 3 a 4 invece di 2 |

L'ultima riga implica da dodici a sedici fotoni per molecola di anidride carbonica invece di otto, e il capitolo annota che pigmenti terrestri con assorbimento oltre i settecento nanometri esistono già, nei batteri purpurei e in alcuni cianobatteri.

| Pigmento | Massimo di assorbimento | Organismo |
|---|---|---|
| batterioclorofilla a | 805 e 865 nanometri | batteri purpurei |
| batterioclorofilla b | 1 020 nanometri | alcuni batteri purpurei |
| clorofilla d | 710 nanometri | un cianobatterio |
| clorofilla f | 720 nanometri | cianobatteri in ambienti ombrosi |

La seconda riga porta il massimo più spostato nell'infrarosso fra i pigmenti noti, e la sua esistenza mostra che la chimica consente l'assorbimento a quelle lunghezze d'onda.

::: figura libro-assorbimento
{"w":790,"h":295,"items":[{"t":"axes","o":[70,260],"x":[690,"lunghezza d'onda, nm"],"y":[240,"assorbimento relativo"],"sx":0.85,"sy":200,"xt":[[50,"400"],[150,"500"],[250,"600"],[350,"700"],[450,"800"],[550,"900"]],"yt":[]},{"t":"plot","o":[70,260],"sx":0.85,"sy":200,"pts":[[0,1.8e-06],[3,4.8e-06],[6,1.22e-05],[9,3e-05],[12,7.09e-05],[15,0.0001618],[18,0.0003554],[21,0.0007525],[24,0.0015348],[27,0.0030163],[30,0.0057114],[33,0.0104198],[36,0.0183156],[39,0.0310195],[42,0.0506168],[45,0.0795801],[48,0.1205486],[51,0.1759416],[54,0.2474135],[57,0.3352177],[60,0.4376016],[63,0.5504014],[66,0.6670044],[69,0.7788008],[72,0.8761382],[75,0.9496584],[78,0.9917696],[81,0.997936],[84,0.9674826],[87,0.9037164],[90,0.8133355],[93,0.7052707],[96,0.5892377],[99,0.4743225],[102,0.3678794],[105,0.274907],[108,0.1979314],[111,0.1373068],[114,0.0917737],[117,0.0591007],[120,0.0366704],[123,0.0219224],[126,0.0126272],[129,0.0070077],[132,0.0037471],[135,0.0019305],[138,0.0009582],[141,0.0004583],[144,0.0002112],[147,9.38e-05],[150,4.01e-05],[153,1.65e-05],[156,6.6e-06],[159,2.5e-06],[162,9e-07],[165,3e-07],[168,1e-07],[171,0.0],[174,0.0],[177,0.0],[180,0.0],[183,0.0],[186,0.0],[189,0.0],[192,0.0],[195,0.0],[198,0.0],[201,0.0],[204,0.0],[207,0.0],[210,0.0],[213,0.0],[216,0.0],[219,0.0],[222,0.0],[225,0.0],[228,0.0],[231,0.0],[234,0.0],[237,0.0],[240,0.0],[243,0.0],[246,0.0],[249,0.0],[252,0.0],[255,0.0],[258,3e-07],[261,1.3e-06],[264,5.9e-06],[267,2.44e-05],[270,9.26e-05],[273,0.0003198],[276,0.0010079],[279,0.0028978],[282,0.0076007],[285,0.0181866],[288,0.0396979],[291,0.0790494],[294,0.1435972],[297,0.2379627],[300,0.3597392],[303,0.4961151],[306,0.6241556],[309,0.7163399],[312,0.75],[315,0.7163399],[318,0.6241556],[321,0.4961151],[324,0.3597392],[327,0.2379627],[330,0.1435972],[333,0.0790494],[336,0.0396979],[339,0.0181866],[342,0.0076007],[345,0.0028978],[348,0.0010079],[351,0.0003198],[354,9.26e-05],[357,2.44e-05],[360,5.9e-06],[363,1.3e-06],[366,3e-07],[369,0.0],[372,0.0],[375,0.0],[378,0.0],[381,0.0],[384,0.0],[387,0.0],[390,0.0],[393,0.0],[396,0.0],[399,0.0],[402,0.0],[405,0.0],[408,0.0],[411,0.0],[414,0.0],[417,0.0],[420,0.0],[423,0.0],[426,0.0],[429,0.0],[432,0.0],[435,0.0],[438,0.0],[441,0.0],[444,0.0],[447,0.0],[450,0.0],[453,0.0],[456,0.0],[459,0.0],[462,0.0],[465,0.0],[468,0.0],[471,0.0],[474,0.0],[477,0.0],[480,0.0],[483,0.0],[486,0.0],[489,0.0],[492,0.0],[495,0.0],[498,0.0],[501,0.0],[504,0.0],[507,0.0],[510,0.0],[513,0.0],[516,0.0],[519,0.0],[522,0.0],[525,0.0],[528,0.0],[531,0.0],[534,0.0],[537,0.0],[540,0.0],[543,0.0],[546,0.0],[549,0.0],[552,0.0],[555,0.0],[558,0.0],[561,0.0],[564,0.0],[567,0.0],[570,0.0],[573,0.0],[576,0.0],[579,0.0],[582,0.0],[585,0.0],[588,0.0],[591,0.0],[594,0.0],[597,0.0],[600,0.0]],"c":"force3","w":2.2},{"t":"plot","o":[70,260],"sx":0.85,"sy":200,"pts":[[0,0.0],[3,1e-07],[6,3e-07],[9,8e-07],[12,1.9e-06],[15,4.4e-06],[18,1e-05],[21,2.21e-05],[24,4.74e-05],[27,9.87e-05],[30,0.0001999],[33,0.0003934],[36,0.000752],[39,0.0013968],[42,0.0025209],[45,0.0044203],[48,0.0075309],[51,0.0124661],[54,0.0200497],[57,0.0313311],[60,0.0475704],[63,0.0701764],[66,0.1005859],[69,0.1400797],[72,0.1895422],[75,0.249189],[78,0.3183055],[81,0.3950498],[84,0.476378],[87,0.5581411],[90,0.6353727],[93,0.7027574],[96,0.755222],[99,0.7885625],[102,0.8],[105,0.7885625],[108,0.755222],[111,0.7027574],[114,0.6353727],[117,0.5581411],[120,0.476378],[123,0.5607366],[126,0.6442843],[129,0.7002752],[132,0.72],[135,0.7002752],[138,0.6442843],[141,0.5607366],[144,0.4616499],[147,0.3595333],[150,0.2648732],[153,0.1845905],[156,0.1216896],[159,0.0758874],[162,0.0447671],[165,0.0249816],[168,0.0131873],[171,0.0065851],[174,0.0031106],[177,0.0013899],[180,0.0005875],[183,0.0002349],[186,8.89e-05],[189,3.18e-05],[192,1.08e-05],[195,3.4e-06],[198,1e-06],[201,3e-07],[204,1e-07],[207,0.0],[210,0.0],[213,0.0],[216,0.0],[219,0.0],[222,0.0],[225,0.0],[228,0.0],[231,0.0],[234,0.0],[237,0.0],[240,0.0],[243,0.0],[246,0.0],[249,0.0],[252,0.0],[255,0.0],[258,0.0],[261,0.0],[264,0.0],[267,0.0],[270,0.0],[273,0.0],[276,0.0],[279,0.0],[282,0.0],[285,0.0],[288,0.0],[291,0.0],[294,0.0],[297,0.0],[300,0.0],[303,0.0],[306,0.0],[309,0.0],[312,0.0],[315,0.0],[318,0.0],[321,0.0],[324,0.0],[327,0.0],[330,0.0],[333,0.0],[336,0.0],[339,0.0],[342,0.0],[345,0.0],[348,0.0],[351,0.0],[354,0.0],[357,0.0],[360,0.0],[363,0.0],[366,0.0],[369,0.0],[372,0.0],[375,0.0],[378,0.0],[381,0.0],[384,0.0],[387,0.0],[390,0.0],[393,0.0],[396,0.0],[399,0.0],[402,0.0],[405,0.0],[408,0.0],[411,0.0],[414,0.0],[417,0.0],[420,0.0],[423,0.0],[426,0.0],[429,0.0],[432,0.0],[435,0.0],[438,0.0],[441,0.0],[444,0.0],[447,0.0],[450,0.0],[453,0.0],[456,0.0],[459,0.0],[462,0.0],[465,0.0],[468,0.0],[471,0.0],[474,0.0],[477,0.0],[480,0.0],[483,0.0],[486,0.0],[489,0.0],[492,0.0],[495,0.0],[498,0.0],[501,0.0],[504,0.0],[507,0.0],[510,0.0],[513,0.0],[516,0.0],[519,0.0],[522,0.0],[525,0.0],[528,0.0],[531,0.0],[534,0.0],[537,0.0],[540,0.0],[543,0.0],[546,0.0],[549,0.0],[552,0.0],[555,0.0],[558,0.0],[561,0.0],[564,0.0],[567,0.0],[570,0.0],[573,0.0],[576,0.0],[579,0.0],[582,0.0],[585,0.0],[588,0.0],[591,0.0],[594,0.0],[597,0.0],[600,0.0]],"c":"force","w":2.2},{"t":"plot","o":[70,260],"sx":0.85,"sy":200,"pts":[[0,0.0003637],[3,0.0008115],[6,0.0017308],[9,0.0035292],[12,0.0068797],[15,0.0128209],[18,0.0228415],[21,0.0389033],[24,0.063344],[27,0.0986009],[30,0.146728],[33,0.2087381],[36,0.2838882],[39,0.3691047],[42,0.4587844],[45,0.5451605],[48,0.6192941],[51,0.6725526],[54,0.6982522],[57,0.6930349],[60,0.6575891],[63,0.5965007],[66,0.5172779],[69,0.4288385],[72,0.3398758],[75,0.2575156],[78,0.1865278],[81,0.1291637],[84,0.0855055],[87,0.0541133],[90,0.0327394],[93,0.0189363],[96,0.0104707],[99,0.0055349],[102,0.0027971],[105,0.0013513],[108,0.0006241],[111,0.0002756],[114,0.0001163],[117,4.69e-05],[120,1.81e-05],[123,6.7e-06],[126,2.4e-06],[129,8e-07],[132,3e-07],[135,1e-07],[138,0.0],[141,0.0],[144,0.0],[147,0.0],[150,0.0],[153,0.0],[156,0.0],[159,0.0],[162,0.0],[165,0.0],[168,0.0],[171,0.0],[174,0.0],[177,0.0],[180,0.0],[183,0.0],[186,0.0],[189,0.0],[192,0.0],[195,0.0],[198,0.0],[201,0.0],[204,0.0],[207,0.0],[210,0.0],[213,0.0],[216,0.0],[219,0.0],[222,0.0],[225,0.0],[228,0.0],[231,0.0],[234,0.0],[237,0.0],[240,0.0],[243,0.0],[246,0.0],[249,0.0],[252,0.0],[255,0.0],[258,0.0],[261,0.0],[264,0.0],[267,0.0],[270,0.0],[273,0.0],[276,0.0],[279,0.0],[282,0.0],[285,0.0],[288,0.0],[291,0.0],[294,0.0],[297,2e-07],[300,7e-07],[303,3e-06],[306,1.2e-05],[309,4.36e-05],[312,0.0001466],[315,0.0004554],[318,0.0013058],[321,0.0034562],[324,0.0084444],[327,0.0190456],[330,0.039653],[333,0.0762106],[336,0.1352107],[339,0.2214435],[342,0.334789],[345,0.4672358],[348,0.6019457],[351,0.7158715],[354,0.7859035],[357,0.7964523],[360,0.7450867],[363,0.6434433],[366,0.5129443],[369,0.3774736],[372,0.2564244],[375,0.160801],[378,0.0930838],[381,0.0497412],[384,0.0245366],[387,0.011173],[390,0.0046966],[393,0.0018224],[396,0.0006528],[399,0.0002159],[402,6.59e-05],[405,1.86e-05],[408,4.8e-06],[411,1.2e-06],[414,3e-07],[417,1e-07],[420,0.0],[423,0.0],[426,0.0],[429,0.0],[432,0.0],[435,0.0],[438,0.0],[441,0.0],[444,0.0],[447,0.0],[450,0.0],[453,0.0],[456,0.0],[459,0.0],[462,0.0],[465,0.0],[468,0.0],[471,0.0],[474,0.0],[477,0.0],[480,0.0],[483,0.0],[486,0.0],[489,0.0],[492,0.0],[495,0.0],[498,0.0],[501,0.0],[504,0.0],[507,0.0],[510,0.0],[513,0.0],[516,0.0],[519,0.0],[522,0.0],[525,0.0],[528,0.0],[531,0.0],[534,0.0],[537,0.0],[540,0.0],[543,0.0],[546,0.0],[549,0.0],[552,0.0],[555,0.0],[558,0.0],[561,0.0],[564,0.0],[567,0.0],[570,0.0],[573,0.0],[576,0.0],[579,0.0],[582,0.0],[585,0.0],[588,0.0],[591,0.0],[594,0.0],[597,0.0],[600,0.0]],"c":"force4","w":2.2},{"t":"plot","o":[70,260],"sx":0.85,"sy":200,"pts":[[0,0.2207277],[3,0.2765882],[6,0.3367462],[9,0.3983495],[12,0.4578445],[15,0.5112863],[18,0.5547567],[21,0.5848349],[24,0.5990408],[27,0.5961723],[30,0.5764737],[33,0.541601],[36,0.4943925],[39,0.4384868],[42,0.3778622],[45,0.3163755],[48,0.2573738],[51,0.2034316],[54,0.1562301],[57,0.1165744],[60,0.0845151],[63,0.0595329],[66,0.0407449],[69,0.0270945],[72,0.0175058],[75,0.0109894],[78,0.0067028],[81,0.0039722],[84,0.0022872],[87,0.0012796],[90,0.0006955],[93,0.0003673],[96,0.0001885],[99,9.4e-05],[102,4.55e-05],[105,2.14e-05],[108,9.8e-06],[111,4.4e-06],[114,1.9e-06],[117,8e-07],[120,3e-07],[123,1e-07],[126,0.0],[129,0.0],[132,0.0],[135,0.0],[138,0.0],[141,0.0],[144,0.0],[147,0.0],[150,0.0],[153,0.0],[156,0.0],[159,0.0],[162,0.0],[165,0.0],[168,0.0],[171,0.0],[174,0.0],[177,0.0],[180,0.0],[183,0.0],[186,0.0],[189,0.0],[192,0.0],[195,0.0],[198,0.0],[201,0.0],[204,0.0],[207,0.0],[210,0.0],[213,0.0],[216,0.0],[219,0.0],[222,0.0],[225,0.0],[228,0.0],[231,0.0],[234,0.0],[237,0.0],[240,0.0],[243,0.0],[246,0.0],[249,0.0],[252,0.0],[255,0.0],[258,0.0],[261,0.0],[264,0.0],[267,0.0],[270,0.0],[273,0.0],[276,0.0],[279,0.0],[282,0.0],[285,0.0],[288,0.0],[291,0.0],[294,0.0],[297,0.0],[300,0.0],[303,0.0],[306,0.0],[309,0.0],[312,0.0],[315,0.0],[318,0.0],[321,0.0],[324,0.0],[327,0.0],[330,0.0],[333,0.0],[336,0.0],[339,0.0],[342,0.0],[345,0.0],[348,1e-07],[351,1e-07],[354,4e-07],[357,9e-07],[360,2.1e-06],[363,5e-06],[366,1.13e-05],[369,2.48e-05],[372,5.33e-05],[375,0.0001111],[378,0.0002249],[381,0.0004425],[384,0.000846],[387,0.0015714],[390,0.002836],[393,0.0049729],[396,0.0084722],[399,0.0140243],[402,0.0225559],[405,0.0352475],[408,0.0535168],[411,0.0789484],[414,0.1131591],[417,0.1575897],[420,0.213235],[423,0.2803376],[426,0.3580937],[429,0.444431],[432,0.5359253],[435,0.6279087],[438,0.7147943],[441,0.7906021],[444,0.8496247],[447,0.8871329],[450,0.9],[453,0.8871329],[456,0.8496247],[459,0.7906021],[462,0.7147943],[465,0.6279087],[468,0.5359253],[471,0.444431],[474,0.3580937],[477,0.2803376],[480,0.213235],[483,0.1575897],[486,0.1131591],[489,0.0789484],[492,0.0535168],[495,0.0352475],[498,0.0225559],[501,0.0140243],[504,0.0084722],[507,0.0049729],[510,0.002836],[513,0.0015714],[516,0.000846],[519,0.0004425],[522,0.0002249],[525,0.0001111],[528,5.33e-05],[531,2.48e-05],[534,1.13e-05],[537,5e-06],[540,2.1e-06],[543,9e-07],[546,4e-07],[549,1e-07],[552,1e-07],[555,0.0],[558,0.0],[561,0.0],[564,0.0],[567,0.0],[570,0.0],[573,0.0],[576,0.0],[579,0.0],[582,0.0],[585,0.0],[588,0.0],[591,0.0],[594,0.0],[597,0.0],[600,0.0]],"c":"force2","w":2.2},{"t":"text","p":[138.0,52.0],"s":"clorofilla a","c":"force3","size":11},{"t":"text","p":[203.5,136.0],"s":"carotenoidi","c":"force","size":11,"a":"start"},{"t":"text","p":[372.6,92.0],"s":"clorofilla f","c":"force4","size":11},{"t":"text","p":[452.5,72.0],"s":"batterioclorofilla a","c":"force2","size":11}]}
---
Spettri di assorbimento schematici di alcuni pigmenti fotosintetici. La clorofilla a assorbe nel blu e nel rosso; le clorofille d e f, presenti in alcuni cianobatteri, spostano l'assorbimento verso il rosso lontano; le batterioclorofille dei fotosintetici anossigenici assorbono nel vicino infrarosso. Le posizioni dei picchi sono indicative, perché nelle cellule dipendono dalle proteine a cui i pigmenti sono legati.
:::

## Il bordo rosso {#bordorosso}

| Caratteristica | Valore |
|---|---|
| riflettanza della vegetazione nel rosso | dal 3 al 8 per cento |
| riflettanza nell'infrarosso vicino | dal 40 al 60 per cento |
| transizione fra le due | fra 690 e 740 nanometri |
| nome della transizione | bordo rosso |

La terza riga descrive il salto più netto dello spettro di riflettanza di una foglia, e la sua origine è doppia: la clorofilla assorbe nel rosso e la struttura interna della foglia diffonde l'infrarosso.

| Indice | Formula | Uso |
|---|---|---|
| indice di vegetazione normalizzato | $\dfrac{R_\text{NIR}-R_\text{rosso}}{R_\text{NIR}+R_\text{rosso}}$ | misura della copertura vegetale |

| Superficie | Riflettanza nel rosso | Nell'infrarosso | Indice |
|---|---|---|---|
| vegetazione densa | 0,04 | 0,50 | 0,85 |
| vegetazione rada | 0,15 | 0,30 | 0,33 |
| suolo nudo | 0,25 | 0,30 | 0,09 |
| acqua | 0,04 | 0,02 | −0,33 |

L'ultima riga ha indice negativo, perché l'acqua assorbe l'infrarosso più del rosso, e questa proprietà la rende immediatamente distinguibile dalla vegetazione.

::: figura libro-bordo
{"w":740,"h":295,"items":[{"t":"axes","o":[70,260],"x":[680,"lunghezza d'onda, nm"],"y":[240,"riflettanza"],"sx":0.8,"sy":400,"xt":[[0,"400"],[100,"500"],[200,"600"],[300,"700"],[400,"800"],[500,"900"],[600,"1000"]],"yt":[[0,"0"],[0.1,"0,1"],[0.2,"0,2"],[0.3,"0,3"],[0.4,"0,4"],[0.5,"0,5"]]},{"t":"plot","o":[70,260],"sx":0.8,"sy":400,"pts":[[0,0.04],[4,0.04],[8,0.04],[12,0.04],[16,0.04],[20,0.0400001],[24,0.0400002],[28,0.0400004],[32,0.0400008],[36,0.0400017],[40,0.0400036],[44,0.0400073],[48,0.0400143],[52,0.0400276],[56,0.0400516],[60,0.0400941],[64,0.0401671],[68,0.0402892],[72,0.0404877],[76,0.0408011],[80,0.0412821],[84,0.0419989],[88,0.043036],[92,0.0444923],[96,0.0464759],[100,0.0490946],[104,0.0524429],[108,0.056585],[112,0.0615359],[116,0.0672437],[120,0.0735757],[124,0.0803124],[128,0.0871529],[132,0.0937319],[136,0.0996502],[140,0.1045129],[144,0.1079731],[148,0.1097722],[152,0.1097724],[156,0.1079736],[160,0.1045139],[164,0.0996516],[168,0.093734],[172,0.0871559],[176,0.0803167],[180,0.0735816],[184,0.067252],[188,0.0615475],[192,0.0566012],[196,0.0524656],[200,0.0491263],[204,0.0465201],[208,0.044554],[212,0.0431221],[216,0.042119],[220,0.0414498],[224,0.0410351],[228,0.0408142],[232,0.0407447],[236,0.0408025],[240,0.0409804],[244,0.0412876],[248,0.0417507],[252,0.0424156],[256,0.0433516],[260,0.0446576],[264,0.046471],[268,0.0489794],[272,0.052435],[276,0.0571705],[280,0.0636145],[284,0.0723007],[288,0.0838608],[292,0.0989875],[296,0.118349],[300,0.1424421],[304,0.1713933],[308,0.2047563],[312,0.2413988],[316,0.2795778],[320,0.3172353],[324,0.3524222],[328,0.3836772],[332,0.410215],[336,0.4318983],[340,0.4490654],[344,0.4623211],[348,0.4723601],[352,0.479852],[356,0.4853818],[360,0.4894304],[364,0.4923769],[368,0.494512],[372,0.4960544],[376,0.4971659],[380,0.4979657],[384,0.4985406],[388,0.4989533],[392,0.4992495],[396,0.499462],[400,0.4996144],[404,0.4997236],[408,0.4998019],[412,0.4998581],[416,0.4998983],[420,0.4999271],[424,0.4999478],[428,0.4999626],[432,0.4999732],[436,0.4999808],[440,0.4999862],[444,0.4999901],[448,0.4999929],[452,0.4999949],[456,0.4999964],[460,0.4999974],[464,0.4999981],[468,0.4999987],[472,0.499999],[476,0.4999993],[480,0.4999995],[484,0.4999996],[488,0.4999997],[492,0.4999998],[496,0.4999999],[500,0.4999999],[504,0.4999999],[508,0.5],[512,0.5],[516,0.5],[520,0.5],[524,0.5],[528,0.5],[532,0.5],[536,0.5],[540,0.5],[544,0.5],[548,0.5],[552,0.5],[556,0.5],[560,0.5],[564,0.5],[568,0.5],[572,0.5],[576,0.5],[580,0.5],[584,0.5],[588,0.5],[592,0.5],[596,0.5],[600,0.5]],"c":"force3","w":2.6},{"t":"plot","o":[70,260],"sx":0.8,"sy":400,"pts":[[0,0.1],[600,0.35]],"c":"force","w":2.2},{"t":"plot","o":[70,260],"sx":0.8,"sy":400,"pts":[[0,0.075],[10,0.0722553],[20,0.0696181],[30,0.0670844],[40,0.0646501],[50,0.0623112],[60,0.060064],[70,0.0579049],[80,0.0558304],[90,0.0538373],[100,0.0519224],[110,0.0500825],[120,0.0483148],[130,0.0466164],[140,0.0449846],[150,0.0434168],[160,0.0419105],[170,0.0404632],[180,0.0390727],[190,0.0377366],[200,0.036453],[210,0.0352197],[220,0.0340348],[230,0.0328963],[240,0.0318025],[250,0.0307516],[260,0.0297418],[270,0.0287717],[280,0.0278396],[290,0.026944],[300,0.0260836],[310,0.0252569],[320,0.0244626],[330,0.0236995],[340,0.0229663],[350,0.0222618],[360,0.0215849],[370,0.0209346],[380,0.0203098],[390,0.0197095],[400,0.0191328],[410,0.0185786],[420,0.0180462],[430,0.0175346],[440,0.0170431],[450,0.0165709],[460,0.0161172],[470,0.0156813],[480,0.0152625],[490,0.0148601],[500,0.0144735],[510,0.014102],[520,0.0137451],[530,0.0134022],[540,0.0130728],[550,0.0127562],[560,0.0124521],[570,0.0121599],[580,0.0118792],[590,0.0116094],[600,0.0113503]],"c":"force2","w":2.2},{"t":"text","p":[550.0,52.0],"s":"foglia","c":"force3","size":11,"a":"end"},{"t":"text","p":[550.0,112.0],"s":"suolo","c":"force","size":11,"a":"end"},{"t":"text","p":[550.0,244.0],"s":"acqua","c":"force2","size":11,"a":"end"},{"t":"line","p":[294.0,52.0,350.0,52.0],"c":"ax","w":1.2},{"t":"text","p":[322.0,44.0],"s":"bordo rosso","c":"ax","size":11}]}
---
Riflettanza schematica di una foglia verde, di un suolo nudo e dell'acqua in funzione della lunghezza d'onda. Il bordo rosso è il rapido aumento della riflettanza della vegetazione fra circa $680$ e $750$ nm.
:::

## Il bordo rosso come biosegnatura {#biosegnatura}

| Vantaggio | Contenuto |
|---|---|
| segnale forte | un salto di riflettanza di un fattore dieci |
| difficile da imitare | nessun minerale noto lo produce con quella forma |
| osservabile a distanza | misurabile nello spettro riflesso di un pianeta |

La seconda riga è il motivo per cui il bordo rosso è considerato una biosegnatura promettente, e il capitolo riporta le obiezioni nella tabella successiva.

| Obiezione | Contenuto |
|---|---|
| dipende dai pigmenti terrestri | sotto altre stelle la transizione cadrebbe altrove |
| richiede copertura vegetale estesa | una biosfera microbica non lo produce |
| alcuni minerali producono salti simili | con forma diversa, ma confondibili a bassa risoluzione |
| la posizione attesa non è prevedibile | dipende dall'evoluzione locale |

L'ultima riga è l'obiezione che il capitolo considera più seria: cercare un salto a settecentoventi nanometri presuppone pigmenti simili a quelli terrestri, mentre sotto una stella diversa il bordo potrebbe cadere a lunghezze d'onda che nessuno sta osservando.

| Strategia proposta | Contenuto |
|---|---|
| cercare un salto in qualunque posizione | richiede spettri ad alta risoluzione |
| cercare la forma invece della posizione | la transizione vegetale è più ripida di quelle minerali |
| combinare con l'ossigeno atmosferico | due osservabili indipendenti |

La terza riga è la combinazione che il programma considera più solida, perché i due segnali hanno origini fisiche diverse e non possono essere imitati dallo stesso processo abiotico.

Ferranti annota nel quaderno della luce che la misura degli spettri locali serve anche a questo: un pianeta con nubi al sessantotto per cento mostrerebbe un bordo rosso attenuato di un fattore tre, e la stessa attenuazione si applicherebbe a qualunque osservazione a distanza.

## L'evoluzione della fotosintesi {#evoluzione}

| Tappa | Contenuto |
|---|---|
| fotosintesi anossigenica | un solo fotosistema, donatori diversi dall'acqua |
| comparsa del secondo fotosistema | consente di usare l'acqua |
| fotosintesi ossigenica nei cianobatteri | prima di 2,7 miliardi di anni fa |
| trasferimento per endosimbiosi | cloroplasti delle alghe e delle piante |

La seconda riga è il passaggio decisivo, e la sua rarità è notevole: l'accoppiamento dei due fotosistemi sembra essere avvenuto una volta sola nella storia della vita terrestre.

| Perché l'acqua è un donatore difficile | Contenuto |
|---|---|
| potenziale di riduzione elevato | +0,82 volt |
| richiede un complesso a quattro manganesi | struttura unica in biologia |
| produce un sottoprodotto tossico | l'ossigeno |

La terza riga collega il capitolo a quello sull'ossigeno: il successo della fotosintesi ossigenica ha trasformato l'atmosfera del pianeta su cui è comparsa.

| Vantaggio del donatore universale | Contenuto |
|---|---|
| acqua disponibile ovunque | sì |
| nessuna dipendenza da sorgenti locali | sì |
| conseguenza | la fotosintesi ossigenica ha colonizzato tutti gli ambienti illuminati |

L'ultima riga spiega la prevalenza attuale: i fototrofi anossigenici restano confinati dove trovano i propri donatori, mentre quelli ossigenici crescono ovunque ci sia luce e acqua.

## Gli spettri misurati al suolo {#misurati}

| Condizione del cielo | Irradianza utile | Frazione nel blu |
|---|---|---|
| copertura completa | 3 400 micromoli | 39 per cento |
| squarcio nelle nubi | 4 300 | 44 per cento |
| alba e tramonto locali | 900 | 31 per cento |
| sotto schermo selettivo | 1 950 | 27 per cento |

La seconda riga mostra l'effetto delle nubi sullo spettro oltre che sull'intensità: la diffusione da parte delle goccioline è più efficace alle lunghezze d'onda corte, quindi la copertura arrossa la luce trasmessa.

| Grandezza | In cima all'atmosfera | Al suolo, cielo coperto |
|---|---|---|
| frazione sotto 400 nanometri | 17 per cento | 6 per cento |
| frazione fra 400 e 500 | 25 per cento | 21 per cento |
| frazione oltre 700 | 41 per cento | 48 per cento |

La prima riga è la protezione più importante che le nubi forniscono, e il quaderno della luce annota che senza di essa gli schermi delle serre dovrebbero tagliare l'ultravioletto di un fattore dieci invece di tre.

## Che cosa il programma potrebbe osservare {#osservare}

| Osservabile | Strumento richiesto | Disponibile a {{colonia}} |
|---|---|---|
| spettro riflesso del suolo | spettroradiometro | sì |
| spettro riflesso delle serre dall'esterno | stesso strumento, dall'alto | parzialmente |
| bordo rosso delle colture | misura a due bande | sì |
| indice di vegetazione | due bande e un calcolo | sì |

La terza riga è la misura che il programma esegue da due stagioni sulle serre, e serve come termine di confronto per quanto un osservatore esterno vedrebbe.

| Grandezza misurata sulle serre | Valore |
|---|---|
| indice di vegetazione delle colture | 0,79 |
| indice della regolite circostante | 0,06 |
| area delle serre sul totale visibile | 0,004 per cento |
| indice medio dell'area | 0,06 |

L'ultima riga è il risultato che il quaderno della luce considera istruttivo: una biosfera che occupa quattro parti su centomila della superficie è invisibile nell'indice medio, e lo stesso vale per qualunque biosfera localizzata osservata da lontano. Il programma riporta per questa ragione, accanto a ogni indice, la frazione di superficie su cui è stato misurato.

## La luce al suolo {#suolo}

| Passaggio | Fattore | Valore cumulato |
|---|---|---|
| flusso stellare al pianeta | {{fluxp|0}} per cento di quello terrestre | 6,995 |
| frazione fotosinteticamente attiva | 0,42 | 2,938 |
| trasmissione atmosferica a mezzogiorno | 0,78 | 2,292 |
| riflessione e diffusione delle nubi | variabile | da 0,8 a 2,2 |

La terza riga tiene conto dell'assorbimento dell'anidride carbonica e del vapore, che su {{pianeta}} riguarda soprattutto l'infrarosso e lascia quasi intatta la banda utile.

| Banda | Trasmissione atmosferica |
|---|---|
| da 400 a 500 nanometri | 0,74 |
| da 500 a 600 | 0,80 |
| da 600 a 700 | 0,81 |
| da 700 a 1 100 | 0,69 |

La prima riga è la più penalizzata dalla diffusione, che cresce al diminuire della lunghezza d'onda, e questo attenua in parte lo spostamento verso il blu dello spettro di {{stella}}.

## Domande {#esercizi}

::: esercizio Il massimo di emissione [base]
Dove cade il massimo di emissione di una stella a 3 200 kelvin?
>>> soluzione
A 906 nanometri, nell'infrarosso vicino: dalla legge di Wien, 2,898×10⁻³ diviso 3 200.
:::

::: esercizio Più fotoni per elettrone [medio]
Perché sotto una nana rossa servirebbero più fotoni per molecola di anidride carbonica?
>>> soluzione
Perché ciascun fotone porta meno energia: a mille nanometri ne porta il 68 per cento di uno a 680, quindi servono da tre a quattro fotoni per elettrone invece di due, cioè da dodici a sedici per molecola invece di otto.
:::

::: esercizio L'obiezione principale [avanzato]
Perché la posizione attesa del bordo rosso è l'obiezione più seria?
>>> soluzione
Perché la transizione cade dove i pigmenti locali smettono di assorbire, e quella posizione dipende dalla stella sotto cui i pigmenti si sono evoluti. Cercare un salto a settecentoventi nanometri presuppone una biosfera adattata a una stella simile al Sole: sotto una nana rossa i pigmenti assorbirebbero più in là nell'infrarosso e il bordo cadrebbe a lunghezze d'onda diverse, dove nessuno lo sta cercando. La strategia alternativa è cercare la forma ripida della transizione in qualunque posizione.
:::

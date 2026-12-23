---
unit: biology-20
titolo: Photosynthesis and the light of other stars
sottotitolo: From chlorophyll to the Calvin cycle, from the light response curve to the plants possible around red dwarfs and the red edge of vegetation
volume: Biology volume
fonte: Original text; main references A. M. Shaw, Astrochemistry, §7.11; J. R. Morris et al., Biology: How Life Works, 2nd ed., §8.1-8.5
---

## Before you start {#apertura}

Almost all the energy that sustains the biosphere of the Earth arrives from the Sun and is captured by photosynthesis. Plants, algae and cyanobacteria fix every year about a hundred billion tonnes of carbon, a little more than half on land and the rest in the oceans, and release the oxygen we breathe. Photosynthesis is also the reason why the Earth, seen from far away, has a biological appearance: an atmosphere rich in oxygen and continents that reflect near-infrared light in a particular way.

The most common stars in the Galaxy are different from the Sun. About three stars in four are red dwarfs, which are cooler and emit most of their light in the red and in the infrared, where our plants hardly absorb. A planet in the habitable zone of a red dwarf receives as much energy as the Earth, in a different colour. Could it sustain photosynthesis? With what pigments? And how would we recognise it from a distance?

This chapter describes oxygenic photosynthesis, from the light reactions to the Calvin cycle, its efficiency and its dependence on the intensity and colour of the light, its evolutionary history, and finally the predictions and experiments on photosynthesis around other stars and the **red edge**, the spectral signature of vegetation.

::: obiettivi
- describe the light reactions and the Calvin cycle and their balance;
- calculate the energy of photons and the theoretical efficiency of photosynthesis;
- use the light response curve to find the compensation point and discuss saturation;
- explain the colour of plants with the absorption spectrum of the pigments;
- use Wien’s law to compare the light of the Sun and that of red dwarfs;
- describe the red edge as a surface biosignature and its limits.
:::

The chapter uses the energy of photons of the chapter [Photons and quantised energy](unit:physics-25), the respiration and chemiosmosis of the chapter [Respiration, fermentation and chemosynthesis](unit:biology-19) and the history of oxygen of the chapter [Oxygen, endosymbiosis and complex cells](unit:biology-17).

## The two stages of photosynthesis {#fasi}

In the chloroplasts of plants and algae, as in the cyanobacteria from which they derive, oxygenic photosynthesis takes place in two connected stages. The overall balance, for one mole of carbon dioxide fixed, is

$$\mathrm{CO_2}+\mathrm{H_2O}+\text{light}\longrightarrow\mathrm{CH_2O}+\mathrm{O_2},$$

where $\mathrm{CH_2O}$ denotes one unit of carbohydrate.

In the **light reactions**, which take place in the thylakoid membranes, pigments absorb photons and the energy reaches two complexes called photosystems. **Photosystem II** uses the energy of a photon to tear an electron from the chlorophyll of its reaction centre, and replaces the electron by taking it from water: four electrons removed from two water molecules release one molecule of oxygen and four protons. The electrons pass along a transport chain, similar to that of respiration, which pumps protons and feeds an ATP synthase. **Photosystem I** absorbs a second photon and pushes the electrons to an energy sufficient to reduce NADP$^+$ to NADPH.

The two successive pushes are represented by the **Z scheme**: the first photon takes the electron from the level of water, at $+0.82$ volts in the tower of potentials, to an intermediate level; the electron goes down along the transport chain and the second photon takes it beyond $-1$ volt, high enough to reduce NADP$^+$, at $-0.32$ V (figure 1).

::: figura schemaz
{"w":560,"h":420,"items":[{"t":"line","p":[30,40,30,383.8],"c":"ax","w":1.4},{"t":"line","p":[30,96.2,36,96.2],"c":"ax","w":1},{"t":"text","p":[24,100.2],"s":"−1.0","c":"muted","size":10,"a":"end"},{"t":"line","p":[30,158.8,36,158.8],"c":"ax","w":1},{"t":"text","p":[24,162.8],"s":"−0.5","c":"muted","size":10,"a":"end"},{"t":"line","p":[30,221.2,36,221.2],"c":"ax","w":1},{"t":"text","p":[24,225.2],"s":"0","c":"muted","size":10,"a":"end"},{"t":"line","p":[30,283.8,36,283.8],"c":"ax","w":1},{"t":"text","p":[24,287.8],"s":"0.5","c":"muted","size":10,"a":"end"},{"t":"line","p":[30,346.2,36,346.2],"c":"ax","w":1},{"t":"text","p":[24,350.2],"s":"1.0","c":"muted","size":10,"a":"end"},{"t":"text","p":[30,24],"s":"potential, V","c":"ax","size":11,"a":"start"},{"t":"line","p":[60,323.8,130,371.2],"c":"force3","w":2},{"t":"arrow","p":[130,371.2,130,127.5],"c":"force","w":2.4,"head":9},{"t":"text","p":[138,258.8],"s":"light","c":"force","size":11,"a":"start"},{"t":"poly","pts":[[130,127.5],[190,158.8],[250,221.2],[310,258.8],[370,277.5]],"c":"force3","w":2},{"t":"arrow","p":[370,277.5,370,58.7],"c":"force","w":2.4,"head":9},{"t":"text","p":[378,183.8],"s":"light","c":"force","size":11,"a":"start"},{"t":"poly","pts":[[370,58.7],[430,167.5],[500,181.2]],"c":"force3","w":2},{"t":"circle","p":[60,323.8,4],"c":"force3"},{"t":"text","p":[60,341.8],"s":"H₂O","c":"ax","size":11},{"t":"circle","p":[130,371.2,4],"c":"force3"},{"t":"text","p":[130,389.2],"s":"P680","c":"ax","size":11},{"t":"circle","p":[130,127.5,4],"c":"force3"},{"t":"text","p":[130,117.5],"s":"P680*","c":"ax","size":11},{"t":"circle","p":[190,158.8,4],"c":"force3"},{"t":"circle","p":[250,221.2,4],"c":"force3"},{"t":"circle","p":[310,258.8,4],"c":"force3"},{"t":"circle","p":[370,277.5,4],"c":"force3"},{"t":"text","p":[370,295.5],"s":"P700","c":"ax","size":11},{"t":"circle","p":[370,58.7,4],"c":"force3"},{"t":"text","p":[370,48.7],"s":"P700*","c":"ax","size":11},{"t":"circle","p":[430,167.5,4],"c":"force3"},{"t":"circle","p":[500,181.2,4],"c":"force3"},{"t":"text","p":[500,171.2],"s":"NADP⁺","c":"ax","size":11},{"t":"text","p":[60,357.8],"s":"→ O₂","c":"force3","size":11},{"t":"text","p":[225,298.8],"s":"transport chain","c":"muted","size":10},{"t":"text","p":[225,313.8],"s":"protons pumped","c":"muted","size":10},{"t":"text","p":[160,411.2],"s":"photosystem II","c":"force2","size":11},{"t":"text","p":[400,317.5],"s":"photosystem I","c":"force2","size":11}]}
---
Z scheme of oxygenic photosynthesis. The vertical axis is the reduction potential, more negative at the top. Two photons, absorbed by photosystem II and by photosystem I, raise every electron from water to the level necessary to reduce NADP$^+$; between the two jumps the electron goes down along a transport chain that pumps protons.
:::

In the **Calvin cycle**, which takes place in the stroma of the chloroplast, the ATP and NADPH produced by light serve to fix carbon dioxide. The enzyme **RuBisCO** binds a molecule of carbon dioxide to a sugar with five carbon atoms, ribulose bisphosphate; the product splits into two molecules with three atoms, which are reduced with ATP and NADPH to glyceraldehyde phosphate. Much of this is used to regenerate ribulose bisphosphate; the rest leaves the cycle and serves to build sugars, starch and cellulose. For every three molecules of carbon dioxide fixed the cycle consumes nine ATP and six NADPH and produces one molecule of glyceraldehyde phosphate.

::: approfondimento A slow and absent-minded enzyme
RuBisCO is probably the most abundant protein on Earth, for a precise reason. It is an extremely slow catalyst, which fixes only a few molecules of carbon dioxide a second, and leaves have to contain a great deal of it. Moreover it sometimes mistakes oxygen for carbon dioxide, and binds oxygen to produce a useless molecule that the plant has to dispose of by spending energy, a process called **photorespiration**. The mistake is the sign of an ancient origin: RuBisCO evolved in an atmosphere almost without oxygen, when it did not have to distinguish between the two gases. Plants that live in hot, dry environments, such as maize and sugar cane, have developed mechanisms that concentrate carbon dioxide around the enzyme, called C4 and CAM photosynthesis.
:::

## Photons and efficiency {#fotoni}

Light arrives in quanta, photons, each with an energy that depends on the wavelength according to the relation $E=hc/\lambda$. A red photon of $680$ nanometres, the wavelength absorbed by the reaction centre of photosystem II, carries

$$\begin{aligned}E=\frac{hc}{\lambda}&=\frac{6.63\cdot10^{-34}\cdot3.00\cdot10^8}{680\cdot10^{-9}}\ \mathrm J\\&\approx2.92\cdot10^{-19}\ \mathrm J,\end{aligned}$$

that is, about $176$ kJ per mole of photons. Blue photons, which are more energetic, are absorbed by the pigments, and the excess energy is lost as heat before it reaches the reaction centres: for photosynthesis what counts is the number of photons absorbed, more than their energy. This is why the intensity of useful light is measured in moles of photons per square metre per second, in the band between $400$ and $700$ nanometres called **photosynthetically active radiation**. The Sun at noon in summer supplies about $2000$ micromoles per square metre per second of it.

Every electron goes through the Z scheme with two photons, and to release one molecule of oxygen four electrons are needed: at least eight photons for every molecule of oxygen and for every molecule of carbon dioxide fixed. Measurements give slightly higher values, nine or ten photons.

::: esempio The theoretical efficiency
Eight moles of photons at $680$ nm carry $8\cdot176\approx1410$ kJ. One mole of carbon dioxide fixed into glucose stores a sixth of the energy of glucose, $2870/6\approx478$ kJ. The maximum efficiency of the conversion is therefore

$$\eta=\frac{478}{1410}\approx0.34.$$

This is the efficiency on the photons absorbed at the most favourable wavelength. Relative to the whole of sunlight the efficiency is much lower: half of the solar energy falls outside the photosynthetically active band, part of the light is reflected or absorbed by non-photosynthetic structures, and the plant consumes energy with photorespiration and respiration. In 2008 Xin-Guang Zhu, Stephen Long and Donald Ort estimated a theoretical maximum of $4.6\%$ for C3 plants and of $6\%$ for C4 plants; real crops, over a season, usually reach $1$-$2\%$.
:::

## Pigments and colours {#pigmenti}

The colour of a plant is the colour of the light that its pigments do not absorb. **Chlorophyll a**, the pigment of the reaction centres of all organisms with oxygenic photosynthesis, absorbs strongly in the blue, around $430$ nm, and in the red, around $660$-$680$ nm, and little in the green: leaves reflect and transmit green light, and look green to us. **Chlorophyll b** and the **carotenoids** absorb other parts of the blue and of the blue-green and pass the energy to chlorophyll a; carotenoids also protect the photosynthetic apparatus from excess light (figure 2).

::: figura assorbimento
{"w":790,"h":295,"items":[{"t":"axes","o":[70,260],"x":[690,"wavelength, nm"],"y":[240,"relative absorption"],"sx":0.85,"sy":200,"xt":[[50,"400"],[150,"500"],[250,"600"],[350,"700"],[450,"800"],[550,"900"]],"yt":[]},{"t":"plot","o":[70,260],"sx":0.85,"sy":200,"pts":[[0,0.0000018],[3,0.0000048],[6,0.0000122],[9,0.00003],[12,0.0000709],[15,0.0001618],[18,0.0003554],[21,0.0007525],[24,0.0015348],[27,0.0030163],[30,0.0057114],[33,0.0104198],[36,0.0183156],[39,0.0310195],[42,0.0506168],[45,0.0795801],[48,0.1205486],[51,0.1759416],[54,0.2474135],[57,0.3352177],[60,0.4376016],[63,0.5504014],[66,0.6670044],[69,0.7788008],[72,0.8761382],[75,0.9496584],[78,0.9917696],[81,0.997936],[84,0.9674826],[87,0.9037164],[90,0.8133355],[93,0.7052707],[96,0.5892377],[99,0.4743225],[102,0.3678794],[105,0.274907],[108,0.1979314],[111,0.1373068],[114,0.0917737],[117,0.0591007],[120,0.0366704],[123,0.0219224],[126,0.0126272],[129,0.0070077],[132,0.0037471],[135,0.0019305],[138,0.0009582],[141,0.0004583],[144,0.0002112],[147,0.0000938],[150,0.0000401],[153,0.0000165],[156,0.0000066],[159,0.0000025],[162,9e-7],[165,3e-7],[168,1e-7],[171,0],[174,0],[177,0],[180,0],[183,0],[186,0],[189,0],[192,0],[195,0],[198,0],[201,0],[204,0],[207,0],[210,0],[213,0],[216,0],[219,0],[222,0],[225,0],[228,0],[231,0],[234,0],[237,0],[240,0],[243,0],[246,0],[249,0],[252,0],[255,0],[258,3e-7],[261,0.0000013],[264,0.0000059],[267,0.0000244],[270,0.0000926],[273,0.0003198],[276,0.0010079],[279,0.0028978],[282,0.0076007],[285,0.0181866],[288,0.0396979],[291,0.0790494],[294,0.1435972],[297,0.2379627],[300,0.3597392],[303,0.4961151],[306,0.6241556],[309,0.7163399],[312,0.75],[315,0.7163399],[318,0.6241556],[321,0.4961151],[324,0.3597392],[327,0.2379627],[330,0.1435972],[333,0.0790494],[336,0.0396979],[339,0.0181866],[342,0.0076007],[345,0.0028978],[348,0.0010079],[351,0.0003198],[354,0.0000926],[357,0.0000244],[360,0.0000059],[363,0.0000013],[366,3e-7],[369,0],[372,0],[375,0],[378,0],[381,0],[384,0],[387,0],[390,0],[393,0],[396,0],[399,0],[402,0],[405,0],[408,0],[411,0],[414,0],[417,0],[420,0],[423,0],[426,0],[429,0],[432,0],[435,0],[438,0],[441,0],[444,0],[447,0],[450,0],[453,0],[456,0],[459,0],[462,0],[465,0],[468,0],[471,0],[474,0],[477,0],[480,0],[483,0],[486,0],[489,0],[492,0],[495,0],[498,0],[501,0],[504,0],[507,0],[510,0],[513,0],[516,0],[519,0],[522,0],[525,0],[528,0],[531,0],[534,0],[537,0],[540,0],[543,0],[546,0],[549,0],[552,0],[555,0],[558,0],[561,0],[564,0],[567,0],[570,0],[573,0],[576,0],[579,0],[582,0],[585,0],[588,0],[591,0],[594,0],[597,0],[600,0]],"c":"force3","w":2.2},{"t":"plot","o":[70,260],"sx":0.85,"sy":200,"pts":[[0,0],[3,1e-7],[6,3e-7],[9,8e-7],[12,0.0000019],[15,0.0000044],[18,0.00001],[21,0.0000221],[24,0.0000474],[27,0.0000987],[30,0.0001999],[33,0.0003934],[36,0.000752],[39,0.0013968],[42,0.0025209],[45,0.0044203],[48,0.0075309],[51,0.0124661],[54,0.0200497],[57,0.0313311],[60,0.0475704],[63,0.0701764],[66,0.1005859],[69,0.1400797],[72,0.1895422],[75,0.249189],[78,0.3183055],[81,0.3950498],[84,0.476378],[87,0.5581411],[90,0.6353727],[93,0.7027574],[96,0.755222],[99,0.7885625],[102,0.8],[105,0.7885625],[108,0.755222],[111,0.7027574],[114,0.6353727],[117,0.5581411],[120,0.476378],[123,0.5607366],[126,0.6442843],[129,0.7002752],[132,0.72],[135,0.7002752],[138,0.6442843],[141,0.5607366],[144,0.4616499],[147,0.3595333],[150,0.2648732],[153,0.1845905],[156,0.1216896],[159,0.0758874],[162,0.0447671],[165,0.0249816],[168,0.0131873],[171,0.0065851],[174,0.0031106],[177,0.0013899],[180,0.0005875],[183,0.0002349],[186,0.0000889],[189,0.0000318],[192,0.0000108],[195,0.0000034],[198,0.000001],[201,3e-7],[204,1e-7],[207,0],[210,0],[213,0],[216,0],[219,0],[222,0],[225,0],[228,0],[231,0],[234,0],[237,0],[240,0],[243,0],[246,0],[249,0],[252,0],[255,0],[258,0],[261,0],[264,0],[267,0],[270,0],[273,0],[276,0],[279,0],[282,0],[285,0],[288,0],[291,0],[294,0],[297,0],[300,0],[303,0],[306,0],[309,0],[312,0],[315,0],[318,0],[321,0],[324,0],[327,0],[330,0],[333,0],[336,0],[339,0],[342,0],[345,0],[348,0],[351,0],[354,0],[357,0],[360,0],[363,0],[366,0],[369,0],[372,0],[375,0],[378,0],[381,0],[384,0],[387,0],[390,0],[393,0],[396,0],[399,0],[402,0],[405,0],[408,0],[411,0],[414,0],[417,0],[420,0],[423,0],[426,0],[429,0],[432,0],[435,0],[438,0],[441,0],[444,0],[447,0],[450,0],[453,0],[456,0],[459,0],[462,0],[465,0],[468,0],[471,0],[474,0],[477,0],[480,0],[483,0],[486,0],[489,0],[492,0],[495,0],[498,0],[501,0],[504,0],[507,0],[510,0],[513,0],[516,0],[519,0],[522,0],[525,0],[528,0],[531,0],[534,0],[537,0],[540,0],[543,0],[546,0],[549,0],[552,0],[555,0],[558,0],[561,0],[564,0],[567,0],[570,0],[573,0],[576,0],[579,0],[582,0],[585,0],[588,0],[591,0],[594,0],[597,0],[600,0]],"c":"force","w":2.2},{"t":"plot","o":[70,260],"sx":0.85,"sy":200,"pts":[[0,0.0003637],[3,0.0008115],[6,0.0017308],[9,0.0035292],[12,0.0068797],[15,0.0128209],[18,0.0228415],[21,0.0389033],[24,0.063344],[27,0.0986009],[30,0.146728],[33,0.2087381],[36,0.2838882],[39,0.3691047],[42,0.4587844],[45,0.5451605],[48,0.6192941],[51,0.6725526],[54,0.6982522],[57,0.6930349],[60,0.6575891],[63,0.5965007],[66,0.5172779],[69,0.4288385],[72,0.3398758],[75,0.2575156],[78,0.1865278],[81,0.1291637],[84,0.0855055],[87,0.0541133],[90,0.0327394],[93,0.0189363],[96,0.0104707],[99,0.0055349],[102,0.0027971],[105,0.0013513],[108,0.0006241],[111,0.0002756],[114,0.0001163],[117,0.0000469],[120,0.0000181],[123,0.0000067],[126,0.0000024],[129,8e-7],[132,3e-7],[135,1e-7],[138,0],[141,0],[144,0],[147,0],[150,0],[153,0],[156,0],[159,0],[162,0],[165,0],[168,0],[171,0],[174,0],[177,0],[180,0],[183,0],[186,0],[189,0],[192,0],[195,0],[198,0],[201,0],[204,0],[207,0],[210,0],[213,0],[216,0],[219,0],[222,0],[225,0],[228,0],[231,0],[234,0],[237,0],[240,0],[243,0],[246,0],[249,0],[252,0],[255,0],[258,0],[261,0],[264,0],[267,0],[270,0],[273,0],[276,0],[279,0],[282,0],[285,0],[288,0],[291,0],[294,0],[297,2e-7],[300,7e-7],[303,0.000003],[306,0.000012],[309,0.0000436],[312,0.0001466],[315,0.0004554],[318,0.0013058],[321,0.0034562],[324,0.0084444],[327,0.0190456],[330,0.039653],[333,0.0762106],[336,0.1352107],[339,0.2214435],[342,0.334789],[345,0.4672358],[348,0.6019457],[351,0.7158715],[354,0.7859035],[357,0.7964523],[360,0.7450867],[363,0.6434433],[366,0.5129443],[369,0.3774736],[372,0.2564244],[375,0.160801],[378,0.0930838],[381,0.0497412],[384,0.0245366],[387,0.011173],[390,0.0046966],[393,0.0018224],[396,0.0006528],[399,0.0002159],[402,0.0000659],[405,0.0000186],[408,0.0000048],[411,0.0000012],[414,3e-7],[417,1e-7],[420,0],[423,0],[426,0],[429,0],[432,0],[435,0],[438,0],[441,0],[444,0],[447,0],[450,0],[453,0],[456,0],[459,0],[462,0],[465,0],[468,0],[471,0],[474,0],[477,0],[480,0],[483,0],[486,0],[489,0],[492,0],[495,0],[498,0],[501,0],[504,0],[507,0],[510,0],[513,0],[516,0],[519,0],[522,0],[525,0],[528,0],[531,0],[534,0],[537,0],[540,0],[543,0],[546,0],[549,0],[552,0],[555,0],[558,0],[561,0],[564,0],[567,0],[570,0],[573,0],[576,0],[579,0],[582,0],[585,0],[588,0],[591,0],[594,0],[597,0],[600,0]],"c":"force4","w":2.2},{"t":"plot","o":[70,260],"sx":0.85,"sy":200,"pts":[[0,0.2207277],[3,0.2765882],[6,0.3367462],[9,0.3983495],[12,0.4578445],[15,0.5112863],[18,0.5547567],[21,0.5848349],[24,0.5990408],[27,0.5961723],[30,0.5764737],[33,0.541601],[36,0.4943925],[39,0.4384868],[42,0.3778622],[45,0.3163755],[48,0.2573738],[51,0.2034316],[54,0.1562301],[57,0.1165744],[60,0.0845151],[63,0.0595329],[66,0.0407449],[69,0.0270945],[72,0.0175058],[75,0.0109894],[78,0.0067028],[81,0.0039722],[84,0.0022872],[87,0.0012796],[90,0.0006955],[93,0.0003673],[96,0.0001885],[99,0.000094],[102,0.0000455],[105,0.0000214],[108,0.0000098],[111,0.0000044],[114,0.0000019],[117,8e-7],[120,3e-7],[123,1e-7],[126,0],[129,0],[132,0],[135,0],[138,0],[141,0],[144,0],[147,0],[150,0],[153,0],[156,0],[159,0],[162,0],[165,0],[168,0],[171,0],[174,0],[177,0],[180,0],[183,0],[186,0],[189,0],[192,0],[195,0],[198,0],[201,0],[204,0],[207,0],[210,0],[213,0],[216,0],[219,0],[222,0],[225,0],[228,0],[231,0],[234,0],[237,0],[240,0],[243,0],[246,0],[249,0],[252,0],[255,0],[258,0],[261,0],[264,0],[267,0],[270,0],[273,0],[276,0],[279,0],[282,0],[285,0],[288,0],[291,0],[294,0],[297,0],[300,0],[303,0],[306,0],[309,0],[312,0],[315,0],[318,0],[321,0],[324,0],[327,0],[330,0],[333,0],[336,0],[339,0],[342,0],[345,0],[348,1e-7],[351,1e-7],[354,4e-7],[357,9e-7],[360,0.0000021],[363,0.000005],[366,0.0000113],[369,0.0000248],[372,0.0000533],[375,0.0001111],[378,0.0002249],[381,0.0004425],[384,0.000846],[387,0.0015714],[390,0.002836],[393,0.0049729],[396,0.0084722],[399,0.0140243],[402,0.0225559],[405,0.0352475],[408,0.0535168],[411,0.0789484],[414,0.1131591],[417,0.1575897],[420,0.213235],[423,0.2803376],[426,0.3580937],[429,0.444431],[432,0.5359253],[435,0.6279087],[438,0.7147943],[441,0.7906021],[444,0.8496247],[447,0.8871329],[450,0.9],[453,0.8871329],[456,0.8496247],[459,0.7906021],[462,0.7147943],[465,0.6279087],[468,0.5359253],[471,0.444431],[474,0.3580937],[477,0.2803376],[480,0.213235],[483,0.1575897],[486,0.1131591],[489,0.0789484],[492,0.0535168],[495,0.0352475],[498,0.0225559],[501,0.0140243],[504,0.0084722],[507,0.0049729],[510,0.002836],[513,0.0015714],[516,0.000846],[519,0.0004425],[522,0.0002249],[525,0.0001111],[528,0.0000533],[531,0.0000248],[534,0.0000113],[537,0.000005],[540,0.0000021],[543,9e-7],[546,4e-7],[549,1e-7],[552,1e-7],[555,0],[558,0],[561,0],[564,0],[567,0],[570,0],[573,0],[576,0],[579,0],[582,0],[585,0],[588,0],[591,0],[594,0],[597,0],[600,0]],"c":"force2","w":2.2},{"t":"text","p":[138,52],"s":"chlorophyll a","c":"force3","size":11},{"t":"text","p":[203.5,136],"s":"carotenoids","c":"force","size":11,"a":"start"},{"t":"text","p":[372.6,92],"s":"chlorophyll f","c":"force4","size":11},{"t":"text","p":[452.5,72],"s":"bacteriochlorophyll a","c":"force2","size":11}]}
---
Schematic absorption spectra of some photosynthetic pigments. Chlorophyll a absorbs in the blue and in the red; chlorophylls d and f, present in some cyanobacteria, shift the absorption towards the far red; the bacteriochlorophylls of anoxygenic photosynthesisers absorb in the near infrared. The positions of the peaks are indicative, because in cells they depend on the proteins to which the pigments are bound.
:::

The green of plants is hardly an optimal choice for capturing the light of the Sun, whose spectrum has its maximum precisely in the green. There are several hypotheses to explain it: a compromise between light harvesting and protection from excess, the inheritance of the first cyanobacteria, which lived under layers of water and of other organisms, or simply the evolutionary history of chlorophyll, which once fixed in the photosynthetic machinery was difficult to replace.

Some organisms use light of longer wavelength. Anoxygenic photosynthesisers, such as purple and green sulfur bacteria, use **bacteriochlorophylls** that absorb up to $800$-$1000$ nm; their reaction centres, without the complex that oxidises water, use easier donors such as hydrogen sulfide. Among oxygenic photosynthesisers, the cyanobacterium *Acaryochloris marina* uses as its main pigment **chlorophyll d**, with an absorption around $710$ nm in cells. In 2010 Min Chen and co-workers discovered **chlorophyll f** in a cyanobacterium of the stromatolites of Shark Bay, with an absorption maximum at $706$ nm in solution: the pigment shifted furthest towards the red among those of oxygenic photosynthesisers. Many cyanobacteria are able to produce chlorophylls d and f only when they are in the shade of other organisms, and then rebuild part of their photosystems to use light between $700$ and $750$ nm.

## The light response curve {#curva}

In the dark a leaf respires and loses carbon dioxide. With little light it begins to fix some, while it still loses more through respiration. Increasing the light we reach the **compensation point**, at which fixation and respiration balance and net assimilation is zero. Beyond this point assimilation grows, first in proportion to the light, then more and more slowly, until it saturates: the enzymes of the Calvin cycle, RuBisCO in particular, do not manage to use all the ATP and NADPH produced, and the excess light is dissipated as heat.

::: legge Light response curve
A simple empirical model describes the net assimilation $A$ as a function of the light intensity $I$ as

$$A=\frac{A_\text{max}\,I}{K+I}-R_d,$$

where $A_\text{max}$ is the maximum gross assimilation, $K$ is the intensity at which gross assimilation reaches half of the maximum and $R_d$ is dark respiration. The compensation point is

$$I_c=\frac{K\,R_d}{A_\text{max}-R_d}.$$
:::

The shape of the curve is the same as that of the Michaelis and Menten law for the enzymes of the chapter [Energy, enzymes and catalysis](unit:biology-08): a linear growth at low intensity followed by saturation (figure 3).

::: figura curva
{"w":800,"h":285,"items":[{"t":"axes","o":[80,250],"x":[680,"light, μmol of photons/(m² s)"],"y":[230,"net assimilation"],"sx":0.42,"sy":9,"xt":[[0,"0"],[200,"200"],[400,"400"],[600,"600"],[800,"800"],[1000,"1000"]],"yt":[[0,"−4"],[4,"0"],[8,"4"],[12,"8"],[16,"12"],[20,"16"],[24,"20"]]},{"t":"line","p":[80,214,500,214],"c":"ax","w":1,"dash":true},{"t":"line","p":[80,52,500,52],"c":"muted","w":1,"dash":true},{"t":"text","p":[500,46],"s":"net maximum, 18","c":"muted","size":10,"a":"end"},{"t":"plot","o":[80,250],"sx":0.42,"sy":9,"pts":[[0,2],[5,2.4878049],[10,2.952381],[15,3.3953488],[20,3.8181818],[25,4.2222222],[30,4.6086957],[35,4.9787234],[40,5.3333333],[45,5.6734694],[50,6],[55,6.3137255],[60,6.6153846],[65,6.9056604],[70,7.1851852],[75,7.4545455],[80,7.7142857],[85,7.9649123],[90,8.2068966],[95,8.440678],[100,8.6666667],[105,8.8852459],[110,9.0967742],[115,9.3015873],[120,9.5],[125,9.6923077],[130,9.8787879],[135,10.0597015],[140,10.2352941],[145,10.4057971],[150,10.5714286],[155,10.7323944],[160,10.8888889],[165,11.0410959],[170,11.1891892],[175,11.3333333],[180,11.4736842],[185,11.6103896],[190,11.7435897],[195,11.8734177],[200,12],[205,12.1234568],[210,12.2439024],[215,12.3614458],[220,12.4761905],[225,12.5882353],[230,12.6976744],[235,12.8045977],[240,12.9090909],[245,13.011236],[250,13.1111111],[255,13.2087912],[260,13.3043478],[265,13.3978495],[270,13.4893617],[275,13.5789474],[280,13.6666667],[285,13.7525773],[290,13.8367347],[295,13.9191919],[300,14],[305,14.0792079],[310,14.1568627],[315,14.2330097],[320,14.3076923],[325,14.3809524],[330,14.4528302],[335,14.5233645],[340,14.5925926],[345,14.6605505],[350,14.7272727],[355,14.7927928],[360,14.8571429],[365,14.920354],[370,14.9824561],[375,15.0434783],[380,15.1034483],[385,15.1623932],[390,15.220339],[395,15.2773109],[400,15.3333333],[405,15.3884298],[410,15.442623],[415,15.495935],[420,15.5483871],[425,15.6],[430,15.6507937],[435,15.7007874],[440,15.75],[445,15.7984496],[450,15.8461538],[455,15.8931298],[460,15.9393939],[465,15.9849624],[470,16.0298507],[475,16.0740741],[480,16.1176471],[485,16.1605839],[490,16.2028986],[495,16.2446043],[500,16.2857143],[505,16.3262411],[510,16.3661972],[515,16.4055944],[520,16.4444444],[525,16.4827586],[530,16.5205479],[535,16.5578231],[540,16.5945946],[545,16.6308725],[550,16.6666667],[555,16.7019868],[560,16.7368421],[565,16.7712418],[570,16.8051948],[575,16.8387097],[580,16.8717949],[585,16.9044586],[590,16.9367089],[595,16.9685535],[600,17],[605,17.0310559],[610,17.0617284],[615,17.0920245],[620,17.1219512],[625,17.1515152],[630,17.1807229],[635,17.2095808],[640,17.2380952],[645,17.2662722],[650,17.2941176],[655,17.3216374],[660,17.3488372],[665,17.3757225],[670,17.4022989],[675,17.4285714],[680,17.4545455],[685,17.480226],[690,17.505618],[695,17.5307263],[700,17.5555556],[705,17.5801105],[710,17.6043956],[715,17.6284153],[720,17.6521739],[725,17.6756757],[730,17.6989247],[735,17.7219251],[740,17.7446809],[745,17.7671958],[750,17.7894737],[755,17.8115183],[760,17.8333333],[765,17.8549223],[770,17.8762887],[775,17.8974359],[780,17.9183673],[785,17.9390863],[790,17.959596],[795,17.9798995],[800,18],[805,18.0199005],[810,18.039604],[815,18.0591133],[820,18.0784314],[825,18.097561],[830,18.1165049],[835,18.1352657],[840,18.1538462],[845,18.1722488],[850,18.1904762],[855,18.2085308],[860,18.2264151],[865,18.2441315],[870,18.2616822],[875,18.2790698],[880,18.2962963],[885,18.3133641],[890,18.3302752],[895,18.347032],[900,18.3636364],[905,18.3800905],[910,18.3963964],[915,18.4125561],[920,18.4285714],[925,18.4444444],[930,18.460177],[935,18.4757709],[940,18.4912281],[945,18.5065502],[950,18.5217391],[955,18.5367965],[960,18.5517241],[965,18.5665236],[970,18.5811966],[975,18.5957447],[980,18.6101695],[985,18.6244726],[990,18.6386555],[995,18.6527197],[1000,18.6666667]],"c":"force2","w":2.6},{"t":"circle","p":[89.3,214,5],"c":"force2"},{"t":"plot","o":[80,250],"sx":0.42,"sy":9,"pts":[[0,2],[5,2.2469136],[10,2.4878049],[15,2.7228916],[20,2.952381],[25,3.1764706],[30,3.3953488],[35,3.6091954],[40,3.8181818],[45,4.0224719],[50,4.2222222],[55,4.4175824],[60,4.6086957],[65,4.7956989],[70,4.9787234],[75,5.1578947],[80,5.3333333],[85,5.5051546],[90,5.6734694],[95,5.8383838],[100,6],[105,6.1584158],[110,6.3137255],[115,6.4660194],[120,6.6153846],[125,6.7619048],[130,6.9056604],[135,7.046729],[140,7.1851852],[145,7.3211009],[150,7.4545455],[155,7.5855856],[160,7.7142857],[165,7.840708],[170,7.9649123],[175,8.0869565],[180,8.2068966],[185,8.3247863],[190,8.440678],[195,8.5546218],[200,8.6666667],[205,8.7768595],[210,8.8852459],[215,8.9918699],[220,9.0967742],[225,9.2],[230,9.3015873],[235,9.4015748],[240,9.5],[245,9.5968992],[250,9.6923077],[255,9.7862595],[260,9.8787879],[265,9.9699248],[270,10.0597015],[275,10.1481481],[280,10.2352941],[285,10.3211679],[290,10.4057971],[295,10.4892086],[300,10.5714286],[305,10.6524823],[310,10.7323944],[315,10.8111888],[320,10.8888889],[325,10.9655172],[330,11.0410959],[335,11.1156463],[340,11.1891892],[345,11.261745],[350,11.3333333],[355,11.4039735],[360,11.4736842],[365,11.5424837],[370,11.6103896],[375,11.6774194],[380,11.7435897],[385,11.8089172],[390,11.8734177],[395,11.9371069],[400,12],[405,12.0621118],[410,12.1234568],[415,12.1840491],[420,12.2439024],[425,12.3030303],[430,12.3614458],[435,12.4191617],[440,12.4761905],[445,12.5325444],[450,12.5882353],[455,12.6432749],[460,12.6976744],[465,12.7514451],[470,12.8045977],[475,12.8571429],[480,12.9090909],[485,12.960452],[490,13.011236],[495,13.0614525],[500,13.1111111],[505,13.160221],[510,13.2087912],[515,13.2568306],[520,13.3043478],[525,13.3513514],[530,13.3978495],[535,13.4438503],[540,13.4893617],[545,13.5343915],[550,13.5789474],[555,13.6230366],[560,13.6666667],[565,13.7098446],[570,13.7525773],[575,13.7948718],[580,13.8367347],[585,13.8781726],[590,13.9191919],[595,13.959799],[600,14],[605,14.039801],[610,14.0792079],[615,14.1182266],[620,14.1568627],[625,14.195122],[630,14.2330097],[635,14.2705314],[640,14.3076923],[645,14.3444976],[650,14.3809524],[655,14.4170616],[660,14.4528302],[665,14.4882629],[670,14.5233645],[675,14.5581395],[680,14.5925926],[685,14.6267281],[690,14.6605505],[695,14.6940639],[700,14.7272727],[705,14.760181],[710,14.7927928],[715,14.8251121],[720,14.8571429],[725,14.8888889],[730,14.920354],[735,14.9515419],[740,14.9824561],[745,15.0131004],[750,15.0434783],[755,15.0735931],[760,15.1034483],[765,15.1330472],[770,15.1623932],[775,15.1914894],[780,15.220339],[785,15.2489451],[790,15.2773109],[795,15.3054393],[800,15.3333333],[805,15.3609959],[810,15.3884298],[815,15.4156379],[820,15.442623],[825,15.4693878],[830,15.495935],[835,15.5222672],[840,15.5483871],[845,15.5742972],[850,15.6],[855,15.625498],[860,15.6507937],[865,15.6758893],[870,15.7007874],[875,15.7254902],[880,15.75],[885,15.7743191],[890,15.7984496],[895,15.8223938],[900,15.8461538],[905,15.8697318],[910,15.8931298],[915,15.9163498],[920,15.9393939],[925,15.9622642],[930,15.9849624],[935,16.0074906],[940,16.0298507],[945,16.0520446],[950,16.0740741],[955,16.095941],[960,16.1176471],[965,16.1391941],[970,16.1605839],[975,16.1818182],[980,16.2028986],[985,16.2238267],[990,16.2446043],[995,16.265233],[1000,16.2857143]],"c":"force","w":2.6},{"t":"circle","p":[98.7,214,5],"c":"force"},{"t":"text","p":[156,132],"s":"K = 200","c":"force2","size":11,"a":"end"},{"t":"circle","p":[164,142,4],"c":"force2"},{"t":"text","p":[332,142],"s":"K = 400","c":"force","size":11},{"t":"text","p":[99.3,230],"s":"compensation point","c":"ax","size":10,"a":"start"}]}
---
Light response curve with $A_\text{max}=20$, $R_d=2$ and two values of $K$, all in micromoles per square metre per second. The compensation point, where the curve crosses zero, moves to the right when $K$ increases, as in a leaf less suited to the light available.
:::

::: esempio A leaf in the shade
With $A_\text{max}=20$, $K=200$ and $R_d=2$ micromoles per square metre per second, at $I=200$ the net assimilation is

$$A=\frac{20\cdot200}{200+200}-2=8\ \mu\mathrm{mol/(m^2\,s)}.$$

The compensation point is $I_c=200\cdot2/18\approx22$ micromoles of photons per square metre per second, about a hundredth of full sunlight. With $K=400$ it doubles, to about $44$.
:::

Plants adapted to shade, such as those of the undergrowth, have low respiration and reach the compensation point with very little light; plants of full sun have higher values of $A_\text{max}$ and saturate at higher intensities. Many algae and cyanobacteria grow with extremely faint light: in 2005 a group led by Thomas Beatty isolated from a hydrothermal vent at a depth of about $2400$ metres, in the Pacific, a green sulfur bacterium that seems to use the faint radiation emitted by the hot fluids, the only known photosynthetic organism that does not live on the light of the Sun.

## How photosynthesis evolved {#evoluzione}

Oxygenic photosynthesis is the end point of a long history. The oldest forms used a single type of reaction centre and electron donors that were easy to oxidise, such as hydrogen sulfide, hydrogen or ferrous iron, without producing oxygen. Today there are two families of reaction centres: those of type II, similar to photosystem II, present in purple bacteria, and those of type I, similar to photosystem I, present in green sulfur bacteria and in heliobacteria. Only cyanobacteria have both types, connected in series in the Z scheme, and only they have added to photosystem II a small group of manganese and calcium atoms able to oxidise water.

How cyanobacteria brought the two photosystems together is debated: by horizontal transfer of genes between different bacteria, or by duplication of a single ancestral photosystem followed by divergence. When it happened is equally debated, as we see in the chapter [Oxygen, endosymbiosis and complex cells](unit:biology-17): oxygenic photosynthesis certainly existed $2.4$ billion years ago and, according to many clues, already a few hundred million years earlier.

All photosynthetic eukaryotes obtained photosynthesis from an engulfed cyanobacterium, which became the chloroplast. The chloroplast of plants preserves the double membrane, the circular DNA and the same photosynthetic machinery as the cyanobacterium from which it derives: plants are, in a literal sense, organisms that cultivate cyanobacteria inside themselves.

## The light of other stars {#stelle}

The spectrum of a star resembles in a first approximation that of a black body at its surface temperature. **Wien’s law** says that the maximum of the energy emission is at the wavelength

$$\lambda_\text{max}=\frac{b}{T},\qquad b\approx2.898\cdot10^{-3}\ \mathrm{m\,K}.$$

For the Sun, with $T\approx5772$ K, the maximum falls around $500$ nm, in the green. For a red dwarf of $3000$ K it falls around $970$ nm, in the near infrared, and for TRAPPIST-1, with about $2570$ K, beyond $1100$ nm. Wien’s law concerns the energy emitted per interval of wavelength; for photosynthesis what counts is the number of photons, whose distribution has its maximum at wavelengths longer by about a quarter, with the constant $3.67\cdot10^{-3}$ m K in place of $b$: about $640$ nm for the Sun and $1220$ nm for the red dwarf (figure 4).

::: figura stelle
{"w":800,"h":285,"items":[{"t":"rect","p":[100,40,90,210],"c":"muted","r":0},{"t":"rect","p":[190,40,15,210],"c":"force4","r":0},{"t":"axes","o":[70,250],"x":[680,"wavelength, nm"],"y":[240,"photons, normalised"],"sx":0.3,"sy":200,"xt":[[100,"400"],[500,"800"],[900,"1200"],[1300,"1600"],[1700,"2000"]],"yt":[[0,"0"],[0.5,"0.5"],[1,"1"]]},{"t":"plot","o":[70,250],"sx":0.3,"sy":200,"pts":[[0,0.2456875],[10,0.2817464],[20,0.3190613],[30,0.3572574],[40,0.3959704],[50,0.4348543],[60,0.4735874],[70,0.5118756],[80,0.5494556],[90,0.5860957],[100,0.6215959],[110,0.655787],[120,0.6885296],[130,0.7197121],[140,0.7492486],[150,0.7770767],[160,0.8031551],[170,0.8274615],[180,0.8499898],[190,0.8707486],[200,0.8897588],[210,0.9070516],[220,0.9226672],[230,0.9366525],[240,0.9490606],[250,0.9599487],[260,0.9693776],[270,0.9774103],[280,0.9841115],[290,0.9895464],[300,0.9937806],[310,0.9968793],[320,0.9989069],[330,0.9999266],[340,1],[350,0.9991872],[360,0.9975464],[370,0.9951336],[380,0.9920027],[390,0.9882054],[400,0.9837912],[410,0.9788074],[420,0.9732989],[430,0.9673084],[440,0.9608763],[450,0.9540411],[460,0.946839],[470,0.9393041],[480,0.9314687],[490,0.9233632],[500,0.9150159],[510,0.9064537],[520,0.8977016],[530,0.888783],[540,0.87972],[550,0.8705329],[560,0.861241],[570,0.851862],[580,0.8424125],[590,0.8329078],[600,0.8233624],[610,0.8137894],[620,0.8042012],[630,0.7946091],[640,0.7850235],[650,0.7754542],[660,0.7659101],[670,0.7563993],[680,0.7469293],[690,0.7375071],[700,0.7281388],[710,0.7188303],[720,0.7095868],[730,0.7004129],[740,0.691313],[750,0.6822908],[760,0.6733499],[770,0.6644933],[780,0.6557238],[790,0.6470438],[800,0.6384554],[810,0.6299605],[820,0.6215608],[830,0.6132574],[840,0.6050517],[850,0.5969445],[860,0.5889366],[870,0.5810286],[880,0.5732208],[890,0.5655135],[900,0.557907],[910,0.5504011],[920,0.5429957],[930,0.5356907],[940,0.5284856],[950,0.5213802],[960,0.5143739],[970,0.5074661],[980,0.5006562],[990,0.4939435],[1000,0.4873273],[1010,0.4808067],[1020,0.4743809],[1030,0.468049],[1040,0.4618101],[1050,0.4556632],[1060,0.4496074],[1070,0.4436416],[1080,0.4377647],[1090,0.4319758],[1100,0.4262738],[1110,0.4206575],[1120,0.415126],[1130,0.409678],[1140,0.4043125],[1150,0.3990283],[1160,0.3938245],[1170,0.3886997],[1180,0.3836529],[1190,0.3786831],[1200,0.373789],[1210,0.3689696],[1220,0.3642238],[1230,0.3595504],[1240,0.3549483],[1250,0.3504166],[1260,0.3459541],[1270,0.3415597],[1280,0.3372324],[1290,0.3329711],[1300,0.3287748],[1310,0.3246424],[1320,0.320573],[1330,0.3165655],[1340,0.312619],[1350,0.3087324],[1360,0.3049048],[1370,0.3011352],[1380,0.2974227],[1390,0.2937663],[1400,0.2901652],[1410,0.2866184],[1420,0.283125],[1430,0.2796842],[1440,0.2762951],[1450,0.2729567],[1460,0.2696684],[1470,0.2664292],[1480,0.2632383],[1490,0.260095],[1500,0.2569983],[1510,0.2539477],[1520,0.2509422],[1530,0.2479812],[1540,0.2450639],[1550,0.2421895],[1560,0.2393574],[1570,0.2365668],[1580,0.2338171],[1590,0.2311075],[1600,0.2284375],[1610,0.2258062],[1620,0.2232132],[1630,0.2206577],[1640,0.2181391],[1650,0.2156569],[1660,0.2132104],[1670,0.2107989],[1680,0.208422],[1690,0.2060791],[1700,0.2037695],[1710,0.2014928],[1720,0.1992484],[1730,0.1970358],[1740,0.1948544],[1750,0.1927037],[1760,0.1905832],[1770,0.1884925],[1780,0.186431],[1790,0.1843982],[1800,0.1823938],[1810,0.1804171],[1820,0.1784678],[1830,0.1765454],[1840,0.1746496],[1850,0.1727797],[1860,0.1709355],[1870,0.1691165],[1880,0.1673223],[1890,0.1655525],[1900,0.1638067],[1910,0.1620846],[1920,0.1603856],[1930,0.1587096],[1940,0.1570561],[1950,0.1554247],[1960,0.1538151],[1970,0.1522269],[1980,0.1506599],[1990,0.1491136],[2000,0.1475877],[2010,0.146082],[2020,0.1445961],[2030,0.1431297],[2040,0.1416824],[2050,0.1402541],[2060,0.1388443],[2070,0.1374529],[2080,0.1360794],[2090,0.1347237],[2100,0.1333854]],"c":"force2","w":2.6},{"t":"plot","o":[70,250],"sx":0.3,"sy":200,"pts":[[0,0.0015588],[10,0.0022897],[20,0.0032704],[30,0.0045539],[40,0.0061967],[50,0.0082571],[60,0.0107944],[70,0.0138666],[80,0.01753],[90,0.0218374],[100,0.0268372],[110,0.032572],[120,0.0390786],[130,0.0463866],[140,0.0545186],[150,0.0634894],[160,0.0733066],[170,0.0839702],[180,0.0954729],[190,0.1078006],[200,0.120933],[210,0.1348436],[220,0.1495008],[230,0.164868],[240,0.1809047],[250,0.1975669],[260,0.2148075],[270,0.2325774],[280,0.2508257],[290,0.2695001],[300,0.2885479],[310,0.3079161],[320,0.3275519],[330,0.3474031],[340,0.3674184],[350,0.3875478],[360,0.4077427],[370,0.4279562],[380,0.4481433],[390,0.468261],[400,0.4882685],[410,0.5081272],[420,0.5278006],[430,0.5472547],[440,0.5664578],[450,0.5853805],[460,0.6039957],[470,0.6222785],[480,0.6402064],[490,0.6577589],[500,0.6749177],[510,0.6916663],[520,0.7079905],[530,0.7238778],[540,0.7393173],[550,0.7543],[560,0.7688186],[570,0.7828669],[580,0.7964407],[590,0.8095365],[600,0.8221527],[610,0.8342883],[620,0.8459437],[630,0.8571202],[640,0.8678201],[650,0.8780465],[660,0.8878033],[670,0.897095],[680,0.9059269],[690,0.9143049],[700,0.9222353],[710,0.9297249],[720,0.936781],[730,0.9434111],[740,0.9496233],[750,0.9554257],[760,0.9608268],[770,0.9658353],[780,0.97046],[790,0.9747098],[800,0.9785938],[810,0.9821211],[820,0.9853009],[830,0.9881425],[840,0.990655],[850,0.9928476],[860,0.9947295],[870,0.9963098],[880,0.9975975],[890,0.9986016],[900,0.9993308],[910,0.9997941],[920,1],[930,0.999957],[940,0.9996736],[950,0.9991579],[960,0.998418],[970,0.997462],[980,0.9962977],[990,0.9949325],[1000,0.9933742],[1010,0.9916299],[1020,0.9897068],[1030,0.987612],[1040,0.9853522],[1050,0.9829342],[1060,0.9803643],[1070,0.977649],[1080,0.9747945],[1090,0.9718066],[1100,0.9686914],[1110,0.9654544],[1120,0.9621011],[1130,0.9586371],[1140,0.9550674],[1150,0.9513971],[1160,0.9476312],[1170,0.9437743],[1180,0.9398312],[1190,0.9358064],[1200,0.931704],[1210,0.9275284],[1220,0.9232836],[1230,0.9189736],[1240,0.9146022],[1250,0.910173],[1260,0.9056896],[1270,0.9011555],[1280,0.8965739],[1290,0.8919482],[1300,0.8872814],[1310,0.8825765],[1320,0.8778363],[1330,0.8730638],[1340,0.8682615],[1350,0.8634322],[1360,0.8585781],[1370,0.8537019],[1380,0.8488057],[1390,0.8438919],[1400,0.8389626],[1410,0.8340198],[1420,0.8290655],[1430,0.8241017],[1440,0.8191302],[1450,0.8141528],[1460,0.8091711],[1470,0.8041867],[1480,0.7992014],[1490,0.7942164],[1500,0.7892334],[1510,0.7842536],[1520,0.7792784],[1530,0.7743091],[1540,0.7693469],[1550,0.7643928],[1560,0.7594482],[1570,0.7545139],[1580,0.749591],[1590,0.7446805],[1600,0.7397834],[1610,0.7349004],[1620,0.7300324],[1630,0.7251803],[1640,0.7203448],[1650,0.7155266],[1660,0.7107264],[1670,0.7059449],[1680,0.7011827],[1690,0.6964403],[1700,0.6917184],[1710,0.6870175],[1720,0.6823381],[1730,0.6776805],[1740,0.6730454],[1750,0.6684331],[1760,0.663844],[1770,0.6592784],[1780,0.6547368],[1790,0.6502194],[1800,0.6457266],[1810,0.6412586],[1820,0.6368157],[1830,0.6323982],[1840,0.6280062],[1850,0.62364],[1860,0.6192998],[1870,0.6149857],[1880,0.610698],[1890,0.6064367],[1900,0.6022019],[1910,0.5979939],[1920,0.5938126],[1930,0.5896583],[1940,0.5855309],[1950,0.5814305],[1960,0.5773572],[1970,0.5733111],[1980,0.5692921],[1990,0.5653002],[2000,0.5613356],[2010,0.5573982],[2020,0.553488],[2030,0.5496049],[2040,0.545749],[2050,0.5419203],[2060,0.5381186],[2070,0.534344],[2080,0.5305963],[2090,0.5268756],[2100,0.5231818]],"c":"force","w":2.6},{"t":"text","p":[145,34],"s":"400–700 nm","c":"ax","size":10},{"t":"text","p":[430,44],"s":"red dwarf, 3000 K","c":"force","size":11,"a":"start"},{"t":"text","p":[258,140],"s":"Sun, 5772 K","c":"force2","size":11,"a":"start"}]}
---
Number of photons emitted per interval of wavelength by black bodies at the temperatures of the Sun and of a red dwarf of $3000$ K, each normalised to its own maximum. The bands indicate the photosynthetically active band, between $400$ and $700$ nm, and the far red used by chlorophylls d and f, between $700$ and $750$ nm. The real spectra of red dwarfs have deep molecular bands that the black body does not reproduce.
:::

A planet in the habitable zone of a red dwarf receives a flux of energy similar to that of the Earth, and yet a much smaller fraction of its photons falls in the band used by our plants. For a black body at $5772$ K about $22\%$ of the photons emitted have a wavelength between $400$ and $700$ nm; at $3000$ K less than $3\%$, at $2570$ K about $1\%$ (figure 5). For the same energy received, the photons of a cool star are more numerous, because each carries less energy, while very few are suited to chlorophyll a.

::: figura frazioni
{"w":720,"h":290,"items":[{"t":"text","p":[216,74],"s":"Sun, 5772 K","c":"ax","size":12,"a":"end"},{"t":"rect","p":[230,60,347.2,14],"c":"force3","r":2},{"t":"text","p":[583.2,72],"s":"21.7%","c":"force3","size":11,"a":"start"},{"t":"rect","p":[230,78,409.6,14],"c":"force4","r":2},{"t":"text","p":[645.6,90],"s":"25.6%","c":"force4","size":11,"a":"start"},{"t":"text","p":[216,144],"s":"red dwarf, 3000 K","c":"ax","size":12,"a":"end"},{"t":"rect","p":[230,130,43.2,14],"c":"force3","r":2},{"t":"text","p":[279.2,142],"s":"2.7%","c":"force3","size":11,"a":"start"},{"t":"rect","p":[230,148,60.8,14],"c":"force4","r":2},{"t":"text","p":[296.8,160],"s":"3.8%","c":"force4","size":11,"a":"start"},{"t":"text","p":[216,214],"s":"TRAPPIST-1, 2566 K","c":"ax","size":12,"a":"end"},{"t":"rect","p":[230,200,17.6,14],"c":"force3","r":2},{"t":"text","p":[253.6,212],"s":"1.1%","c":"force3","size":11,"a":"start"},{"t":"rect","p":[230,218,27.2,14],"c":"force4","r":2},{"t":"text","p":[263.2,230],"s":"1.7%","c":"force4","size":11,"a":"start"},{"t":"rect","p":[230,262,14,10],"c":"force3","r":2},{"t":"text","p":[250,271],"s":"400–700 nm","c":"ax","size":11,"a":"start"},{"t":"rect","p":[370,262,14,10],"c":"force4","r":2},{"t":"text","p":[390,271],"s":"400–750 nm","c":"ax","size":11,"a":"start"}]}
---
Fraction of the photons of a black body that falls in the band between $400$ and $700$ nm and between $400$ and $750$ nm, for the temperatures of the Sun, of a red dwarf of $3000$ K and of TRAPPIST-1. Extension to the far red increases by $40$-$50\%$ the useful fraction of the cooler stars, against $18\%$ for the Sun.
:::

What can life do in these conditions? In 2007 Nancy Kiang and co-workers proposed that the pigments of other worlds are adapted to the colour of the light available at the surface, and that around red dwarfs photosynthesis may use near-infrared photons, perhaps combining three instead of two for every electron, as Ray Wolstencroft and John Raven had suggested in 2002. Experiments are beginning to answer. In 2021 a group from the Astronomical Observatory and the University of Padua, led by Riccardo Claudi and Nicoletta La Rocca, cultured some cyanobacteria under a simulator that reproduces the spectrum of a red dwarf: all of them grew and carried out photosynthesis, both those able to produce chlorophylls d and f and, surprisingly, those that are not, exploiting the little visible light available. Later studies by the same group have measured the production of oxygen in these conditions, even in an atmosphere without oxygen similar to that of the early Earth.

::: nota The problem of flares
Young red dwarfs emit frequent flares, with very intense peaks of ultraviolet radiation, as is discussed in the chapter [Habitability around red dwarfs](unit:biology-24). For photosynthetic organisms, which have to expose themselves to light, this is an additional problem. On the early Earth, without an ozone layer, cyanobacteria protected themselves with pigments that absorb ultraviolet light, with water and with sediments; similar strategies might work elsewhere too.
:::

## The red edge {#bordorosso}

A leaf absorbs almost all red light, and strongly reflects the near infrared, from about $700$ nm upwards: chlorophyll no longer absorbs, and the internal structure of the leaf, with its air-filled cavities, scatters the light. In the passage between $680$ and $750$ nm the reflectance rises from a few per cent to almost fifty per cent. This jump, called the **red edge**, has no equal among common minerals, and is used by satellites to measure the vegetation of the Earth (figure 6).

::: figura bordo
{"w":740,"h":295,"items":[{"t":"axes","o":[70,260],"x":[680,"wavelength, nm"],"y":[240,"reflectance"],"sx":0.8,"sy":400,"xt":[[0,"400"],[100,"500"],[200,"600"],[300,"700"],[400,"800"],[500,"900"],[600,"1000"]],"yt":[[0,"0"],[0.1,"0.1"],[0.2,"0.2"],[0.3,"0.3"],[0.4,"0.4"],[0.5,"0.5"]]},{"t":"plot","o":[70,260],"sx":0.8,"sy":400,"pts":[[0,0.04],[4,0.04],[8,0.04],[12,0.04],[16,0.04],[20,0.0400001],[24,0.0400002],[28,0.0400004],[32,0.0400008],[36,0.0400017],[40,0.0400036],[44,0.0400073],[48,0.0400143],[52,0.0400276],[56,0.0400516],[60,0.0400941],[64,0.0401671],[68,0.0402892],[72,0.0404877],[76,0.0408011],[80,0.0412821],[84,0.0419989],[88,0.043036],[92,0.0444923],[96,0.0464759],[100,0.0490946],[104,0.0524429],[108,0.056585],[112,0.0615359],[116,0.0672437],[120,0.0735757],[124,0.0803124],[128,0.0871529],[132,0.0937319],[136,0.0996502],[140,0.1045129],[144,0.1079731],[148,0.1097722],[152,0.1097724],[156,0.1079736],[160,0.1045139],[164,0.0996516],[168,0.093734],[172,0.0871559],[176,0.0803167],[180,0.0735816],[184,0.067252],[188,0.0615475],[192,0.0566012],[196,0.0524656],[200,0.0491263],[204,0.0465201],[208,0.044554],[212,0.0431221],[216,0.042119],[220,0.0414498],[224,0.0410351],[228,0.0408142],[232,0.0407447],[236,0.0408025],[240,0.0409804],[244,0.0412876],[248,0.0417507],[252,0.0424156],[256,0.0433516],[260,0.0446576],[264,0.046471],[268,0.0489794],[272,0.052435],[276,0.0571705],[280,0.0636145],[284,0.0723007],[288,0.0838608],[292,0.0989875],[296,0.118349],[300,0.1424421],[304,0.1713933],[308,0.2047563],[312,0.2413988],[316,0.2795778],[320,0.3172353],[324,0.3524222],[328,0.3836772],[332,0.410215],[336,0.4318983],[340,0.4490654],[344,0.4623211],[348,0.4723601],[352,0.479852],[356,0.4853818],[360,0.4894304],[364,0.4923769],[368,0.494512],[372,0.4960544],[376,0.4971659],[380,0.4979657],[384,0.4985406],[388,0.4989533],[392,0.4992495],[396,0.499462],[400,0.4996144],[404,0.4997236],[408,0.4998019],[412,0.4998581],[416,0.4998983],[420,0.4999271],[424,0.4999478],[428,0.4999626],[432,0.4999732],[436,0.4999808],[440,0.4999862],[444,0.4999901],[448,0.4999929],[452,0.4999949],[456,0.4999964],[460,0.4999974],[464,0.4999981],[468,0.4999987],[472,0.499999],[476,0.4999993],[480,0.4999995],[484,0.4999996],[488,0.4999997],[492,0.4999998],[496,0.4999999],[500,0.4999999],[504,0.4999999],[508,0.5],[512,0.5],[516,0.5],[520,0.5],[524,0.5],[528,0.5],[532,0.5],[536,0.5],[540,0.5],[544,0.5],[548,0.5],[552,0.5],[556,0.5],[560,0.5],[564,0.5],[568,0.5],[572,0.5],[576,0.5],[580,0.5],[584,0.5],[588,0.5],[592,0.5],[596,0.5],[600,0.5]],"c":"force3","w":2.6},{"t":"plot","o":[70,260],"sx":0.8,"sy":400,"pts":[[0,0.1],[600,0.35]],"c":"force","w":2.2},{"t":"plot","o":[70,260],"sx":0.8,"sy":400,"pts":[[0,0.075],[10,0.0722553],[20,0.0696181],[30,0.0670844],[40,0.0646501],[50,0.0623112],[60,0.060064],[70,0.0579049],[80,0.0558304],[90,0.0538373],[100,0.0519224],[110,0.0500825],[120,0.0483148],[130,0.0466164],[140,0.0449846],[150,0.0434168],[160,0.0419105],[170,0.0404632],[180,0.0390727],[190,0.0377366],[200,0.036453],[210,0.0352197],[220,0.0340348],[230,0.0328963],[240,0.0318025],[250,0.0307516],[260,0.0297418],[270,0.0287717],[280,0.0278396],[290,0.026944],[300,0.0260836],[310,0.0252569],[320,0.0244626],[330,0.0236995],[340,0.0229663],[350,0.0222618],[360,0.0215849],[370,0.0209346],[380,0.0203098],[390,0.0197095],[400,0.0191328],[410,0.0185786],[420,0.0180462],[430,0.0175346],[440,0.0170431],[450,0.0165709],[460,0.0161172],[470,0.0156813],[480,0.0152625],[490,0.0148601],[500,0.0144735],[510,0.014102],[520,0.0137451],[530,0.0134022],[540,0.0130728],[550,0.0127562],[560,0.0124521],[570,0.0121599],[580,0.0118792],[590,0.0116094],[600,0.0113503]],"c":"force2","w":2.2},{"t":"text","p":[550,52],"s":"leaf","c":"force3","size":11,"a":"end"},{"t":"text","p":[550,112],"s":"soil","c":"force","size":11,"a":"end"},{"t":"text","p":[550,244],"s":"water","c":"force2","size":11,"a":"end"},{"t":"line","p":[294,52,350,52],"c":"ax","w":1.2},{"t":"text","p":[322,44],"s":"red edge","c":"ax","size":11}]}
---
Schematic reflectance of a green leaf, of bare soil and of water as a function of wavelength. The red edge is the rapid increase in the reflectance of vegetation between about $680$ and $750$ nm.
:::

In December 1990 the Galileo probe, bound for Jupiter, passed close to the Earth. Carl Sagan and co-workers used its instruments for a control experiment: recognising life on Earth as if it were an unknown planet. Among the signs found were oxygen and methane together in the atmosphere, modulated radio emissions and a strong increase in reflectance in the near infrared above the continents, the red edge. Since then the red edge has also been measured in the **earthshine** of the Moon, the light of the Earth reflected by the part of our satellite in shadow, which makes it possible to observe the whole Earth as a point of light.

On a distant planet the red edge would be difficult to recognise: the signal of the whole Earth, averaged over clouds, oceans and deserts, is a few per cent. Around another star, moreover, the edge might be at different wavelengths, if the pigments are adapted to a different light. It nonetheless remains one of the few known **surface biosignatures**, complementary to the atmospheric biosignatures discussed in the chapter [Biosignatures and false positives](unit:biology-33).

## An experiment: leaf discs that float {#esperienza}

A light response curve can be measured in class with spinach leaves, bicarbonate and a lamp.

::: metodo The leaf discs
**Materials.** Fresh spinach leaves, a wide straw, a $20$ millilitre syringe without its needle, sodium bicarbonate, a drop of washing-up liquid, transparent glasses, an LED lamp, a tape measure, a stopwatch; optionally an application for measuring illuminance with a telephone and sheets of red, green and blue coloured plastic.

**Procedure.** Prepare a solution with an eighth of a teaspoon of bicarbonate and a drop of washing-up liquid in $300$ millilitres of water. With the straw cut out about ten discs per glass, avoiding the large veins. Put the discs into the syringe with a little solution; by blocking the outlet with a finger and pulling the plunger, create a vacuum that draws the air out of the spaces of the leaf, until the discs sink. Pour the discs into a glass with the solution, switch on the lamp at a fixed distance and count every minute how many discs have come back to the surface. Repeat at different distances and, if possible, with the coloured sheets in front of the lamp.

**Analysis.** The bicarbonate supplies carbon dioxide; the oxygen produced by photosynthesis fills the spaces of the leaf and makes it float. For every condition measure the time $t_{50}$ after which half of the discs are floating, and use $1/t_{50}$ as a measure of the rate of photosynthesis. Plot the rate against the intensity, which decreases with the square of the distance from the lamp. Does the curve saturate? With which colour do the discs float most slowly?
:::

Close to the lamp the discs float in a few minutes, far from it much more slowly, and the rate grows with the intensity at first rapidly and then less and less, as the light response curve predicts. With the green filter photosynthesis slows down a great deal, because chlorophyll absorbs little green; with red and blue it proceeds faster. In the dark the discs stay at the bottom: respiration consumes oxygen instead of producing it.

## Common mistakes {#errori}

::: errore Believing that plants do not respire
Plants respire day and night, like every aerobic organism. By day photosynthesis exceeds respiration and the plant releases oxygen; by night, and below the compensation point, the plant consumes oxygen.
:::

::: errore Thinking that plants absorb green light
Plants are green because chlorophyll absorbs little green light and reflects or transmits it. The colour we see is the one the leaf discards.
:::

::: errore Saying that the most energetic light is the most useful
For photosynthesis what counts is the number of photons absorbed: a blue photon does the same work as a red photon, and the extra energy is lost as heat. This is why intensity is measured in moles of photons.
:::

::: errore Confusing the Calvin cycle and a dark phase
The Calvin cycle uses light indirectly: it depends on the ATP and NADPH produced by light, and many of its enzymes are activated by light itself. At night it stops.
:::

::: errore Concluding that around red dwarfs photosynthesis is impossible
The visible light of red dwarfs is scarce and nonetheless present, and some cyanobacteria use the far red up to $750$ nm. Experiments with simulated light show growth and photosynthesis; the limits due to intensity, flares and synchronous rotation remain open.
:::

## Summary {#sintesi}

::: sintesi In short
- Oxygenic photosynthesis uses light to move electrons from water to NADP$^+$; the two photosystems in series of the Z scheme produce oxygen, ATP and NADPH.
- The Calvin cycle fixes carbon dioxide with RuBisCO, consuming nine ATP and six NADPH for every three molecules fixed; RuBisCO is slow and also binds oxygen.
- A photon of $680$ nm carries about $176$ kJ per mole; at least eight photons per molecule of oxygen are needed, with a maximum efficiency of $34\%$ on the photons absorbed and of a few per cent on total sunlight.
- Chlorophyll a absorbs in the blue and in the red; chlorophylls d and f extend oxygenic photosynthesis to about $750$ nm, anoxygenic bacteriochlorophylls to the near infrared.
- The light response curve $A=A_\text{max}I/(K+I)-R_d$ has a compensation point $I_c=KR_d/(A_\text{max}-R_d)$ and saturates at high intensity.
- By Wien’s law the emission maximum of red dwarfs falls in the near infrared; less than $3\%$ of the photons of a star of $3000$ K falls between $400$ and $700$ nm, against $22\%$ for the Sun, and yet some cyanobacteria grow under simulated red dwarf light.
- The red edge, the jump in the reflectance of leaves between $680$ and $750$ nm, is a surface biosignature observed on the Earth by the Galileo probe.
:::

## Glossary {#glossario}

- **Bacteriochlorophyll**: pigment of anoxygenic photosynthesisers, which absorbs in the far red and in the near infrared.
- **Red edge**: abrupt increase in the reflectance of vegetation between about $680$ and $750$ nm.
- **Calvin cycle**: cycle of reactions that fixes carbon dioxide using ATP and NADPH.
- **Chlorophyll**: green pigment of oxygenic photosynthesisers; the forms d and f absorb in the far red.
- **Photorespiration**: reaction of RuBisCO with oxygen, which wastes energy and carbon.
- **Photosystem**: complex of pigments and proteins that converts the energy of light into a flow of electrons.
- **Wien’s law**: relation between the temperature of a black body and the wavelength of its emission maximum.
- **Compensation point**: light intensity at which photosynthesis and respiration balance.
- **Photosynthetically active radiation**: light between $400$ and $700$ nm, measured in moles of photons per unit area and time.
- **RuBisCO**: enzyme that binds carbon dioxide to ribulose bisphosphate in the Calvin cycle.
- **Z scheme**: representation of the two energy jumps of the electrons in photosystems II and I.

## Exercises {#esercizi}

::: esercizio A blue photon [base]
Calculate the energy of a photon of $450$ nm and of one mole of these photons, with $h=6.63\cdot10^{-34}$ J s, $c=3.00\cdot10^8$ m/s and $N_A=6.02\cdot10^{23}$.
>>> soluzione
$E=hc/\lambda\approx4.42\cdot10^{-19}$ J; for one mole about $266$ kJ, more than the $176$ kJ of the red photons of $680$ nm.
:::

::: esercizio The cost of a glucose [base]
The Calvin cycle consumes nine ATP and six NADPH for every three molecules of carbon dioxide fixed. How many are needed for one molecule of glucose?
>>> soluzione
One glucose requires six molecules of carbon dioxide, so $18$ ATP and $12$ NADPH.
:::

::: esercizio Darkness and full light [base]
With $A_\text{max}=20$, $K=200$ and $R_d=2$ micromoles per square metre per second, what is the net assimilation in the dark and at $I=1000$?
>>> soluzione
In the dark $A=-2$: the leaf loses carbon dioxide through respiration. At $I=1000$ we have $A=20\cdot1000/1200-2\approx14.7$.
:::

::: esercizio A lower respiration [base]
With $A_\text{max}=20$ and $K=200$, where is the compensation point if dark respiration falls from $2$ to $1$?
>>> soluzione
$I_c=200\cdot1/19\approx10.5$ micromoles per square metre per second, about half: a leaf that respires less compensates with less light, like the plants of the undergrowth.
:::

::: esercizio An orange star [base]
Where does the maximum of the energy emission of a star of $4000$ K fall?
>>> soluzione
$\lambda_\text{max}=2.898\cdot10^{-3}/4000\ \mathrm m\approx724$ nm, just beyond visible red.
:::

::: esercizio Why leaves are green [base]
Explain with the absorption spectrum of chlorophyll a why leaves look green and why in autumn many turn yellow or orange.
>>> soluzione
Chlorophyll a absorbs blue and red and little green, which is reflected or transmitted. In autumn chlorophyll is degraded before the carotenoids, which absorb blue and blue-green and reflect yellow and orange, and which thus become visible.
:::

::: esercizio The photon limit [medio]
A leaf in full sun receives $2000$ micromoles of photons per square metre per second and absorbs $85\%$ of them. If exactly eight photons per molecule of oxygen were needed, what would the maximum rate of oxygen production be? Real leaves rarely exceed $30$ micromoles per square metre per second: what does the comparison indicate?
>>> soluzione
$2000\cdot0.85/8\approx210$ micromoles of oxygen per square metre per second, about seven times more than the real value. In full light the limiting factor of photosynthesis is the Calvin cycle, more than the photons: the leaf is saturated, and the excess light is dissipated.
:::

::: esercizio Ten photons [medio]
Measurements indicate that about ten photons are needed per molecule of carbon dioxide fixed. Recalculate the efficiency of the example with photons of $680$ nm.
>>> soluzione
$\eta=478/(10\cdot176)\approx0.27$, that is, $27\%$.
:::

::: esercizio Useful photons [medio]
For a black body $21.7\%$ of the photons fall between $400$ and $700$ nm at $5772$ K and $2.7\%$ at $3000$ K; extending the band to $750$ nm the fractions become $25.6\%$ and $3.8\%$. By how many times is the useful fraction of the red dwarf smaller in the two cases?
>>> soluzione
About $8.0$ times for the band up to $700$ nm and $6.7$ times up to $750$ nm: the far red reduces the disadvantage of cool stars, without eliminating it.
:::

::: esercizio The lamp of the experiment [medio]
In the experiment with the discs the lamp is moved from $20$ to $40$ centimetres. By how much does the light intensity change, assuming that it decreases with the square of the distance? What is expected for the rate of photosynthesis, if at $20$ centimetres the leaf is close to saturation?
>>> soluzione
The intensity becomes a quarter. If at $20$ centimetres the leaf is close to saturation, the rate decreases by less than a factor of four, because on the flat stretch of the curve photosynthesis depends little on the light.
:::

::: esercizio Ninety per cent [medio]
With $A_\text{max}=20$, $K=200$ and $R_d=2$, at what intensity does net assimilation reach $90\%$ of its maximum value, $A_\text{max}-R_d=18$?
>>> soluzione
We require $20I/(200+I)-2=16.2$, that is, $20I=18.2(200+I)$, from which $1.8\,I=3640$ and $I\approx2020$ micromoles per square metre per second, about full sunlight: complete saturation requires a great deal of light.
:::

::: esercizio A vegetation index [medio]
The normalised difference vegetation index is

$$\mathrm{NDVI}=\frac{R_\text{NIR}-R_\text{red}}{R_\text{NIR}+R_\text{red}},$$

where the $R$ are the reflectances in the near infrared and in the red. Calculate it for a leaf with $R_\text{NIR}=0.50$ and $R_\text{red}=0.05$ and for a soil with $0.30$ and $0.25$.
>>> soluzione
For the leaf $\mathrm{NDVI}=0.45/0.55\approx0.82$; for the soil $0.05/0.55\approx0.09$. The red edge makes the index much higher where there is vegetation.
:::

::: esercizio The compensation point [avanzato]
Obtain the formula for the compensation point from the light response curve, and show that it exists only if $A_\text{max}>R_d$.
>>> soluzione
Requiring $A=0$ we have $A_\text{max}I/(K+I)=R_d$, that is, $A_\text{max}I=R_dK+R_dI$, from which $I_c=KR_d/(A_\text{max}-R_d)$. The value is positive only if $A_\text{max}>R_d$: otherwise not even the most intense light compensates for respiration, and the leaf always loses carbon.
:::

::: esercizio Three photons in the near infrared [avanzato]
To take an electron from water to NADP$^+$ a jump of at least $0.82+0.32=1.14$ volts is needed, that is, $1.14$ eV per electron. A photon of wavelength $\lambda$ carries an energy in electronvolts equal to about $1240/\lambda$, with $\lambda$ in nanometres. Compare the energy of two photons of $680$ nm, of two photons of $1000$ nm and of three photons of $1000$ nm, and discuss why three-photon chains have been proposed for the planets of red dwarfs.
>>> soluzione
A photon of $680$ nm carries about $1.82$ eV, two carry $3.65$; a photon of $1000$ nm carries $1.24$ eV, two $2.48$, three $3.72$. The inevitable losses of real photosystems, which use more than three times the minimum energy, suggest that two near-infrared photons are not enough; three photons supply the same energy as two red photons, at the price of one more photosystem.
:::

::: esercizio The photic zone [avanzato]
In a clear ocean the light intensity decreases with depth as $I=I_0\,\mathrm e^{-kz}$, with $k\approx0.04\ \mathrm m^{-1}$. At what depth does the intensity fall to $1\%$ of that at the surface, the conventional limit of the photic zone? And in turbid coastal waters with $k\approx0.5\ \mathrm m^{-1}$?
>>> soluzione
$z=\ln100/k\approx4.6/0.04\approx115$ metres in the open sea, and $4.6/0.5\approx9$ metres in turbid waters. Below the photic zone photosynthesis does not compensate for respiration, and life depends on the organic matter that falls from above or on chemosynthesis.
:::

::: esercizio The light on TRAPPIST-1e [avanzato]
The planet TRAPPIST-1e receives about two thirds of the energy that the Earth receives from the Sun. For a black body the average energy of a photon is about $2.70\,k_BT$, proportional to the temperature. Using the fractions of photons between $400$ and $700$ nm of $21.7\%$ at $5772$ K and $1.1\%$ at $2566$ K, estimate the ratio of the useful photons received by TRAPPIST-1e to those received by the Earth, at the top of the atmosphere.
>>> soluzione
The total number of photons is proportional to the energy divided by the average energy of a photon: the ratio is $0.67\cdot5772/2566\approx1.5$. The photons between $400$ and $700$ nm are in the ratio $1.5\cdot0.011/0.217\approx0.076$, about $8\%$ of those received by the Earth: more or less the light of a very cloudy day, enough for many algae and shade plants.
:::

## Sources {#fonti}

The text, figures, examples and exercises of this chapter are original. For the choice and order of the topics the main references are A. M. Shaw, *Astrochemistry: From Astronomy to Astrobiology*, Wiley, 2006, §7.11 (biomarkers in the atmosphere and the photic zone), and J. R. Morris, D. L. Hartl, A. H. Knoll and co-workers, *Biology: How Life Works*, 2nd edition, Macmillan, 2016, §8.1-8.5 (photosynthesis). Data and experiments come from the following primary sources.

1. C. B. Field and co-workers, *Science* 281, 237 (1998): global primary production.
2. X.-G. Zhu, S. P. Long, D. R. Ort, *Current Opinion in Biotechnology* 19, 153 (2008): the maximum efficiency of photosynthesis.
3. H. Miyashita and co-workers, *Nature* 383, 402 (1996): the chlorophyll d of *Acaryochloris*; M. Chen and co-workers, *Science* 329, 1318 (2010): chlorophyll f; F. Gan and co-workers, *Science* 345, 1312 (2014): photosynthesis in the far red.
4. J. T. Beatty and co-workers, *PNAS* 102, 9306 (2005): a photosynthesiser from hydrothermal vents.
5. R. Wolstencroft, J. Raven, *Icarus* 157, 535 (2002); N. Y. Kiang and co-workers, *Astrobiology* 7, 222 (2007): photosynthesis around other stars.
6. R. Claudi and co-workers, *Life* 11, 10 (2021); M. Battistuzzi and co-workers, *Frontiers in Plant Science* (2023): cyanobacteria under simulated red dwarf light.
7. C. Sagan and co-workers, *Nature* 365, 715 (1993): the search for life on Earth with the Galileo probe.
8. S. Seager and co-workers, *Astrobiology* 5, 372 (2005); L. Arnold and co-workers, *Astronomy & Astrophysics* 392, 231 (2002): the red edge and earthshine.

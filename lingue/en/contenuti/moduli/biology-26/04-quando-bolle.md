---
id: m04
titolo: At what pressure the water in the body boils
sottotitolo: The equation of Clausius and Clapeyron with the numbers of the habitat, of the suits and of the Armstrong limit
tipo: esempio
livello: applica
minuti: 35
luogo: sito:stazione
concetti: vapour pressure and boiling; phase diagram of water; triple point
fonti: W. Wagner, A. Pruß, Journal of Physical and Chemical Reference Data 31 (2002) 387-535, for the properties of water; NASA, Exploration Atmospheres Working Group, recommendation of an atmosphere at 8.2 psia and 34% oxygen for the surface missions; Book of the galaxy, chapter “Mars: water and past habitability”, paragraph on the water that boils at room temperature
c-lv: 42000
c-p37: 101.3*exp(-lv/8.314*(1/310.15-1/373.15))
c-pv37: 10^(8.07131-1730.63/(233.426+37))*133.322/1000
c-p43: 101.3*exp(-lv/8.314*(1/T-1/373.15))
c-tb: 1/(1/373.15-8.314/lv*ln(56.5/101.3))-273.15
c-po2: 0.34*56.5
c-tbm: 1/(1/373.15-8.314/lv*ln(0.6/101.3))-273.15
c-err: 100*(p37-pv37)/pv37
---
## The problem {#problema}

In the meteorological station, a few kilometres from {{colonia}}, a maintenance of the antennas is being prepared. Two technicians will work outside with pressurised suits. During the course of safety a pupil asks what would happen if a suit lost pressure. Mara Okafor answers with a calculation, because one of the most feared consequences, the boiling of the liquids of the body, can be foreseen with an equation of thermodynamics.

The calculation follows three questions. At what pressure does water boil at 37 degrees, the temperature of the human body? At what temperature does it boil in the atmosphere of the habitat, which for technical reasons has a pressure lower than the terrestrial one? What happens to the same equation when it is applied to the pressure of Mars?

## The instrument: the equation of Clausius and Clapeyron {#equazione}

The vapour pressure of a liquid grows with the temperature in an exponential way. The equation of Clausius and Clapeyron, in the integrated form and with the approximation that the heat of evaporation stays constant, connects the vapour pressures at two temperatures:

$$\ln\frac{p_2}{p_1} = -\frac{L}{R}\left(\frac{1}{T_2} - \frac{1}{T_1}\right) .$$

Here $L$ is the molar heat of evaporation, which for water is worth about 41 kilojoules per mole at 100 degrees and about 44 at 25 degrees; in the calculation a mean value of {{lv|0}} joules per mole is used. $R$ is the constant of the gases, 8.314 joules per mole and per kelvin; the temperatures are in kelvins. As a point of reference the boiling at sea level is used: at 373.15 kelvins the vapour pressure of water is worth 101.3 kilopascals.

## First calculation: the Armstrong limit {#armstrong}

For $T_2 = 310.15$ kelvins, that is, 37 degrees:

$$\ln\frac{p_2}{101.3\ \mathrm{kPa}} = -\frac{42{,}000}{8.314}\left(\frac{1}{310.15} - \frac{1}{373.15}\right) \qquad \Rightarrow \qquad p_2 \approx {{p37|2}}\ \mathrm{kPa} .$$

The value measured is about {{pv37|2}} kilopascals: the approximation of the constant heat errs by about {{err|0}}%, a result more than acceptable for a calculation of this kind. Below a pressure of about 6.3 kilopascals the water at 37 degrees boils. This value is called the Armstrong limit, after the United States military physician Harry Armstrong, who in the nineteen-thirties studied the effects of high altitude on pilots; in the terrestrial atmosphere it is reached between 18 and 19 kilometres of altitude.

What does it mean for a body exposed to a lower pressure? The exposed liquids boil, such as the saliva, the tears and the water in the lungs. The blood in the arteries and in the veins stays liquid longer, because the heart and the walls of the vessels keep it at a pressure higher than the external one by several kilopascals. The tissues swell through the formation of vapour, a condition called ebullism. The loss of consciousness, however, arrives first for another reason: with no external pressure the oxygen abandons the lungs and the blood, and in some fifteen seconds the brain is left with no oxygen. The space suits for this reason maintain an internal pressure of about 30 kilopascals of almost pure oxygen, well above the Armstrong limit.

## Second calculation: the water in the habitat {#habitat}

The habitat of {{colonia}} does not have the pressure of a terrestrial house. A lower internal pressure reduces the losses through the walls and the times of preparation for the exits, because the passage from the pressure of the habitat to the one of the suits is less abrupt. The habitat follows the recommendation formulated by NASA for the future surface bases: 56.5 kilopascals, a little over half the terrestrial pressure, with 34% of oxygen. The partial pressure of the oxygen is therefore about {{po2|1}} kilopascals, close to the 21 of sea level, and the colonists breathe with no difficulty.

At what temperature does water boil in the kitchen of the habitat? The equation is solved with respect to $T_2$:

$$\frac{1}{T_2} = \frac{1}{373.15\ \mathrm{K}} - \frac{R}{L}\ln\frac{56.5}{101.3} \qquad \Rightarrow \qquad T_2 - 273.15 \approx {{tb|0}}\ ^\circ\mathrm{C}.$$

The water boils at about {{tb|0}} degrees, as in a terrestrial locality at almost five thousand metres of altitude. The cooks of the colony lengthen the times of cooking of the pasta and of the pulses and use pressure cookers for the long cooking.

## Third calculation: at the pressure of Mars {#marte}

Let the same formula be applied to the mean pressure of Mars, about 0.6 kilopascals. The calculation gives a temperature of boiling of about {{tbm|0}} degrees. The result is below zero, and it is devoid of physical meaning: the equation describes the equilibrium between liquid and vapour, and below the pressure of the triple point, 0.61 kilopascals, the liquid phase does not exist. The equation follows the curve of evaporation beyond the triple point, where that curve is no longer there and its place is taken by the curve of sublimation between ice and vapour.

The example shows a useful habit: after every calculation it is worth asking whether the result falls inside the field of validity of the model. The phase diagram, discussed in the chapter on the water that cannot stay, says where the equation can be used. At the pressure of Mars, as on the surface of {{pianeta}}, the ice passes directly to vapour.

::: figura libro-fasi
{"w":760,"h":300,"items":[{"t":"rect","p":[80,107.8,261,32.5],"c":"muted","r":0},{"t":"axes","o":[80,250],"x":[640,"temperature, K"],"y":[235,"pressure, Pa"],"sx":1.8,"sy":28,"xt":[[0,"150"],[50,"200"],[100,"250"],[150,"300"],[200,"350"],[250,"400"]],"yt":[[0,"0.01"],[2,"1"],[4,"100"],[6,"10⁴"],[8,"10⁶"]]},{"t":"plot","o":[80,250],"sx":1.8,"sy":28,"pts":[[33.5,0.0140338],[34,0.0534328],[34.5,0.092621],[35,0.1316001],[35.5,0.1703716],[36,0.2089373],[36.5,0.2472988],[37,0.2854577],[37.5,0.3234156],[38,0.3611741],[38.5,0.3987346],[39,0.4360988],[39.5,0.4732682],[40,0.5102443],[40.5,0.5470286],[41,0.5836226],[41.5,0.6200276],[42,0.6562453],[42.5,0.692277],[43,0.7281241],[43.5,0.763788],[44,0.7992702],[44.5,0.8345719],[45,0.8696947],[45.5,0.9046397],[46,0.9394084],[46.5,0.974002],[47,1.0084219],[47.5,1.0426694],[48,1.0767457],[48.5,1.1106522],[49,1.14439],[49.5,1.1779604],[50,1.2113647],[50.5,1.2446041],[51,1.2776797],[51.5,1.3105928],[52,1.3433445],[52.5,1.3759361],[53,1.4083687],[53.5,1.4406433],[54,1.4727613],[54.5,1.5047237],[55,1.5365315],[55.5,1.568186],[56,1.5996882],[56.5,1.6310392],[57,1.6622401],[57.5,1.693292],[58,1.7241958],[58.5,1.7549526],[59,1.7855635],[59.5,1.8160295],[60,1.8463516],[60.5,1.8765309],[61,1.9065682],[61.5,1.9364646],[62,1.9662211],[62.5,1.9958386],[63,2.0253181],[63.5,2.0546606],[64,2.0838669],[64.5,2.1129381],[65,2.141875],[65.5,2.1706786],[66,2.1993497],[66.5,2.2278893],[67,2.2562982],[67.5,2.2845774],[68,2.3127277],[68.5,2.3407499],[69,2.368645],[69.5,2.3964138],[70,2.4240571],[70.5,2.4515758],[71,2.4789706],[71.5,2.5062425],[72,2.5333922],[72.5,2.5604205],[73,2.5873283],[73.5,2.6141163],[74,2.6407853],[74.5,2.6673361],[75,2.6937694],[75.5,2.720086],[76,2.7462868],[76.5,2.7723723],[77,2.7983435],[77.5,2.8242009],[78,2.8499454],[78.5,2.8755777],[79,2.9010984],[79.5,2.9265083],[80,2.9518082],[80.5,2.9769987],[81,3.0020804],[81.5,3.0270542],[82,3.0519206],[82.5,3.0766804],[83,3.1013342],[83.5,3.1258827],[84,3.1503266],[84.5,3.1746664],[85,3.1989029],[85.5,3.2230367],[86,3.2470685],[86.5,3.2709988],[87,3.2948283],[87.5,3.3185576],[88,3.3421873],[88.5,3.3657181],[89,3.3891506],[89.5,3.4124853],[90,3.4357228],[90.5,3.4588638],[91,3.4819088],[91.5,3.5048585],[92,3.5277133],[92.5,3.5504739],[93,3.5731408],[93.5,3.5957146],[94,3.6181959],[94.5,3.6405852],[95,3.662883],[95.5,3.68509],[96,3.7072065],[96.5,3.7292333],[97,3.7511708],[97.5,3.7730195],[98,3.7947801],[98.5,3.8164528],[99,3.8380384],[99.5,3.8595374],[100,3.8809501],[100.5,3.9022772],[101,3.923519],[101.5,3.9446763],[102,3.9657493],[102.5,3.9867386],[103,4.0076447],[103.5,4.0284681],[104,4.0492093],[104.5,4.0698686],[105,4.0904467],[105.5,4.1109438],[106,4.1313607],[106.5,4.1516975],[107,4.171955],[107.5,4.1921333],[108,4.2122332],[108.5,4.2322549],[109,4.2521989],[109.5,4.2720656],[110,4.2918556],[110.5,4.3115692],[111,4.3312068],[111.5,4.3507689],[112,4.3702559],[112.5,4.3896682],[113,4.4090062],[113.5,4.4282704],[114,4.4474611],[114.5,4.4665788],[115,4.4856238],[115.5,4.5045966],[116,4.5234975],[116.5,4.542327],[117,4.5610855],[117.5,4.5797732],[118,4.5983907],[118.5,4.6169383],[119,4.6354164],[119.5,4.6538253],[120,4.6721654],[120.5,4.6904372],[121,4.7086409],[121.5,4.7267769],[122,4.7448457],[122.5,4.7628475],[123,4.7807827],[123.16,4.786508]],"c":"force3","w":2.4},{"t":"plot","o":[80,250],"sx":1.8,"sy":28,"pts":[[123.16,4.786508],[124,4.8129199],[125,4.8441265],[126,4.8750791],[127,4.9057806],[128,4.9362338],[129,4.9664413],[130,4.9964061],[131,5.0261308],[132,5.0556179],[133,5.0848703],[134,5.1138903],[135,5.1426807],[136,5.1712438],[137,5.1995823],[138,5.2276984],[139,5.2555947],[140,5.2832734],[141,5.3107371],[142,5.3379879],[143,5.3650282],[144,5.3918602],[145,5.4184861],[146,5.4449081],[147,5.4711284],[148,5.4971492],[149,5.5229725],[150,5.5486004],[151,5.574035],[152,5.5992782],[153,5.6243322],[154,5.6491988],[155,5.6738801],[156,5.6983778],[157,5.7226941],[158,5.7468306],[159,5.7707893],[160,5.7945719],[161,5.8181804],[162,5.8416164],[163,5.8648818],[164,5.8879782],[165,5.9109074],[166,5.9336711],[167,5.9562709],[168,5.9787085],[169,6.0009855],[170,6.0231036],[171,6.0450643],[172,6.0668691],[173,6.0885197],[174,6.1100176],[175,6.1313643],[176,6.1525612],[177,6.1736099],[178,6.1945118],[179,6.2152684],[180,6.2358811],[181,6.2563512],[182,6.2766802],[183,6.2968695],[184,6.3169204],[185,6.3368342],[186,6.3566123],[187,6.3762559],[188,6.3957665],[189,6.4151452],[190,6.4343933],[191,6.4535121],[192,6.4725027],[193,6.4913665],[194,6.5101046],[195,6.5287182],[196,6.5472085],[197,6.5655767],[198,6.5838238],[199,6.6019511],[200,6.6199597],[201,6.6378506],[202,6.655625],[203,6.673284],[204,6.6908286],[205,6.7082599],[206,6.7255789],[207,6.7427867],[208,6.7598844],[209,6.7768728],[210,6.7937531],[211,6.8105262],[212,6.8271931],[213,6.8437547],[214,6.8602121],[215,6.8765661],[216,6.8928178],[217,6.908968],[218,6.9250177],[219,6.9409677],[220,6.956819],[221,6.9725724],[222,6.9882288],[223,7.0037892],[224,7.0192543],[225,7.034625],[226,7.0499022],[227,7.0650866],[228,7.0801791],[229,7.0951805],[230,7.1100917],[231,7.1249133],[232,7.1396463],[233,7.1542913],[234,7.1688492],[235,7.1833206],[236,7.1977065],[237,7.2120074],[238,7.2262242],[239,7.2403576],[240,7.2544083],[241,7.268377],[242,7.2822644],[243,7.2960713],[244,7.3097983],[245,7.323446],[246,7.3370153],[247,7.3505067],[248,7.3639209],[249,7.3772587],[250,7.3905205]],"c":"force4","w":2.4},{"t":"plot","o":[80,250],"sx":1.8,"sy":28,"pts":[[123.16,4.786508],[123.16,8]],"c":"ax","w":2},{"t":"circle","p":[301.7,116,5],"c":"force"},{"t":"text","p":[309.7,132],"s":"triple point","c":"force","size":10,"a":"start"},{"t":"circle","p":[188,116,5],"c":"force2"},{"t":"text","p":[188,102],"s":"Mars, average values","c":"force2","size":10},{"t":"circle","p":[328.4,53.8,5],"c":"force4"},{"t":"text","p":[336.4,57.8],"s":"Earth","c":"force4","size":10,"a":"start"},{"t":"text","p":[161,65.2],"s":"ice","c":"ax","size":12},{"t":"text","p":[350,34.4],"s":"liquid water","c":"ax","size":12},{"t":"text","p":[431,177.2],"s":"vapour","c":"ax","size":12},{"t":"text","p":[83.6,162.6],"s":"conditions of Mars","c":"force2","size":10,"a":"start"}]}
---
Phase diagram of water, with the pressure on a logarithmic scale. The curves separate ice, liquid water and vapour; they meet at the triple point, at $273.16$ K and $611.657$ Pa. The band indicates the conditions of the surface of Mars, with an average pressure close to that of the triple point; the point indicates the Earth.
:::

## What has been learnt {#lezione}

A simple equation, with a single constant taken from the tables, allows the limit of pressure for the safety of the suits, the temperature of boiling in a habitat and the point at which water stops being able to be liquid to be estimated. The error of the approximation, a few per cent, is small with respect to the margins of safety that the engineers adopt. At {{Tc|0}} degrees, the mean temperature of the surface of {{pianeta}}, the same equation gives a vapour pressure of about {{p43|1}} kilopascals: it is the pressure that a tank of water exposed to the temperature of the surface would have to bear in order to stay liquid.

## Check questions {#controllo}

::: esercizio The altitude of the pot [base]
Why do the cooks of the colony use the pressure cooker for the pulses? Express the answer with the vapour pressure.
>>> soluzione
In the closed pot the pressure grows above the one of the habitat, and the water boils when its vapour pressure reaches that higher value, that is, at a temperature greater than {{tb|0}} °C. The pulses cook in hotter water and therefore more quickly.
:::

::: esercizio The limit in a suit [medio]
A suit maintains 30 kPa of oxygen. By how much would the pressure have to fall, as a percentage, before reaching the Armstrong limit?
>>> soluzione
The limit is about 6.3 kPa: the pressure would have to fall by $(30 - 6.3)/30 \approx 79\%$. The problem of a loss of pressure, far earlier, is the lack of oxygen, because the partial pressure of the oxygen falls with the total one.
:::

::: esercizio Outside the field of validity [medio]
Explain why the result of {{tbm|0}} °C for the boiling at the pressure of Mars is to be discarded, even though the calculation was made correctly.
>>> soluzione
The equation describes the equilibrium between liquid and vapour, which exists only above the pressure of the triple point, 611 Pa. At 600 Pa the liquid is unstable at every temperature and the ice sublimates: the result comes from an extrapolation beyond the field of validity of the model.
:::

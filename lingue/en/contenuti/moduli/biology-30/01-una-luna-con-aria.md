---
id: m01
titolo: A moon with an atmosphere
sottotitolo: Why a body smaller than Mercury holds more air than the Earth
tipo: capitolo
livello: base
minuti: 65
luogo: colonia
concetti: nitrogen atmosphere; scale height; density of the atmosphere; escape velocity
fonti: register of the pools of {{colonia}}, opening notebook; A. M. Shaw, Astrochemistry, chapter 10; Book of the galaxy, chapter “Titan, chemistry without water”, section An atmosphere denser than ours
c-gr: g/9.81
c-co2p: 100*co2
c-dayh: dayH
---

{{colonia}} stands on a sedimentary plain fourteen kilometres from the pools, and the first module of the programme is held in the offices of the port, where the pressure profiles of the two bodies compared are on display.

## The quantities of Titan {#grandezze}

| Quantity | Value |
|---|---|
| radius | 2,574.7 kilometres |
| mass | $1.345\times10^{23}$ kilograms |
| mean density | 1.88 grams per cubic centimetre |
| gravity at the surface | 1.352 metres per second squared |
| escape velocity | 2.64 kilometres per second |
| distance from Saturn | about 1.22 million kilometres |
| orbital period | a little less than sixteen days |
| temperature at the ground | 93.65 kelvins |
| pressure at the ground | 1,467 hectopascals |

The mean density of 1.88 grams per cubic centimetre indicates a body composed of about half rock and half water ice, a structure similar to that of Ganymede and of Callisto.

The comparison with Mercury clarifies the particularity of the satellite. Titan has a radius greater than that of Mercury, 2,574.7 kilometres against 2,439.7, and a mass less than half, because half of its volume is occupied by ice instead of by rock and metal. Mercury, with a gravity almost three times greater, has a negligible atmosphere; Titan, with a gravity lower than that of the Moon, has the most massive atmosphere of all the solid bodies of the solar system after Venus. The explanation requires two distinct elements: the temperature, which makes the escape of the gases slow, and the origin of the nitrogen, which is to be sought in the ices from which the satellite formed.

## Why the gas stays {#resta}

The escape of an atmosphere depends on the ratio between the typical velocity of the molecules and the escape velocity of the body. At ninety-four kelvins the root mean square velocity of the molecules of nitrogen is worth about two hundred and ninety metres per second, against the two thousand six hundred and forty of the escape velocity of Titan: the ratio is about nine to one, and the fast tail of the distribution of Maxwell contains a very small fraction of molecules. In these conditions the loss by thermal escape becomes negligible over the times of the age of the solar system.

| Body | Temperature | Root mean square velocity of the nitrogen | Escape velocity | Ratio |
|---|---|---|---|---|
| Titan | 94 kelvins | 290 metres per second | 2.64 kilometres per second | 9.1 |
| Earth | 288 kelvins | 507 | 11.19 | 22.1 |
| Mars | 210 kelvins | 433 | 5.03 | 11.6 |
| {{pianeta}} | {{T|0}} kelvins | 505 | {{vesc|2}} | 28.0 |

The fourth row shows that {{pianeta}} holds the nitrogen better than the Earth, because its escape velocity is greater while the temperature is similar.

The ratio on its own leaves the question of the origin open. The atmosphere of Titan could have been captured from the nebula during the formation, or produced by the ices of the satellite itself. The spectrometer of Huygens decided between the two hypotheses by measuring the argon. Primordial argon, captured as a gas, would be present in a quantity comparable with that of the nitrogen, and turns out instead to be almost absent. The ratio between nitrogen fourteen and nitrogen fifteen, about one hundred and sixty-eight, is moreover lower than the terrestrial one, a sign that the light nitrogen has in part escaped over time or that the source had a different composition. The prevailing interpretation attributes the nitrogen to the ammonia contained in the original ices, transformed into molecular nitrogen by the light, by the impacts or by the internal heat.

## The scale height {#altezza}

The pressure of an atmosphere in hydrostatic equilibrium decreases with altitude according to

$$p(z)=p_0\,\mathrm e^{-z/H},\qquad H=\frac{RT}{Mg}$$

where $H$ takes the name of scale height and is the altitude over which the pressure reduces by a factor equal to the base of the natural logarithms. The expression shows that the atmosphere extends when the temperature is high, when the molecules are light and when the gravity is weak.

| Body | Temperature | Molar mass | Gravity | Scale height |
|---|---|---|---|---|
| Titan | 94 kelvins | 28 grams per mole | 1.352 | 20.6 kilometres |
| Earth | 288 | 29 | 9.81 | 8.4 |
| {{pianeta}} | {{T|0}} | 42 | {{g|2}} | 4.56 |

The last row describes the atmosphere of {{pianeta}}, the most flattened of the three: heavy molecules and high gravity reduce the scale height to a little more than a fifth of that of Titan.

The cold of Titan acts in the direction opposite to the weak gravity, and the gravity prevails: the atmosphere turns out to be tall, with a pressure that diminishes slowly going up. For this reason the organic haze extends for hundreds of kilometres above the surface and the upper layer of the atmosphere is found beyond a thousand kilometres of altitude. On {{pianeta}} the contrary happens, and a climb of three kilometres halves the pressure: the teams that work on the plateau north of the pools carry respirators, because at that altitude the partial pressure of the oxygen produced by the plants falls below the useful threshold.

::: figura libro-pressione
{"w":760,"h":285,"items":[{"t":"axes","o":[80,250],"x":[640,"altitude, km"],"y":[230,"pressure, bar"],"sx":5,"sy":140,"xt":[[0,"0"],[10,"10"],[20,"20"],[30,"30"],[40,"40"],[50,"50"],[60,"60"],[70,"70"],[80,"80"],[90,"90"]],"yt":[[0,"0"],[0.5,"0.5"],[1,"1"],[1.5,"1.5"]]},{"t":"plot","o":[80,250],"sx":5,"sy":140,"pts":[[0,1.467],[1,1.3974873],[2,1.3312683],[3,1.2681871],[4,1.208095],[5,1.1508503],[6,1.0963181],[7,1.0443698],[8,0.9948831],[9,0.9477413],[10,0.9028333],[11,0.8600532],[12,0.8193002],[13,0.7804782],[14,0.7434958],[15,0.7082658],[16,0.6747051],[17,0.6427347],[18,0.6122792],[19,0.5832668],[20,0.5556291],[21,0.529301],[22,0.5042205],[23,0.4803283],[24,0.4575683],[25,0.4358868],[26,0.4152326],[27,0.3955571],[28,0.3768139],[29,0.3589589],[30,0.3419499],[31,0.3257468],[32,0.3103115],[33,0.2956076],[34,0.2816005],[35,0.268257],[36,0.2555459],[37,0.243437],[38,0.2319019],[39,0.2209134],[40,0.2104456],[41,0.2004738],[42,0.1909745],[43,0.1819253],[44,0.1733049],[45,0.165093],[46,0.1572702],[47,0.149818],[48,0.142719],[49,0.1359564],[50,0.1295142],[51,0.1233772],[52,0.1175311],[53,0.111962],[54,0.1066567],[55,0.1016029],[56,0.0967885],[57,0.0922022],[58,0.0878333],[59,0.0836714],[60,0.0797067],[61,0.0759298],[62,0.072332],[63,0.0689046],[64,0.0656396],[65,0.0625293],[66,0.0595664],[67,0.0567439],[68,0.0540551],[69,0.0514937],[70,0.0490537],[71,0.0467294],[72,0.0445151],[73,0.0424058],[74,0.0403964],[75,0.0384823],[76,0.0366588],[77,0.0349218],[78,0.033267],[79,0.0316907],[80,0.0301891],[81,0.0287586],[82,0.0273959],[83,0.0260977],[84,0.0248611],[85,0.0236831],[86,0.0225609],[87,0.0214919],[88,0.0204735],[89,0.0195034],[90,0.0185792]],"c":"force","w":2.6},{"t":"plot","o":[80,250],"sx":5,"sy":140,"pts":[[0,1.013],[1,0.8993065],[2,0.7983733],[3,0.7087683],[4,0.62922],[5,0.5585999],[6,0.4959057],[7,0.440248],[8,0.390837],[9,0.3469716],[10,0.3080294],[11,0.2734579],[12,0.2427665],[13,0.2155197],[14,0.191331],[15,0.1698571],[16,0.1507932],[17,0.133869],[18,0.1188443],[19,0.1055059],[20,0.0936645],[21,0.0831521],[22,0.0738196],[23,0.0655345],[24,0.0581792],[25,0.0516495],[26,0.0458527],[27,0.0407064],[28,0.0361378],[29,0.0320819],[30,0.0284812],[31,0.0252846],[32,0.0224468],[33,0.0199275],[34,0.0176909],[35,0.0157054],[36,0.0139427],[37,0.0123779],[38,0.0109886],[39,0.0097553],[40,0.0086605],[41,0.0076884],[42,0.0068255],[43,0.0060595],[44,0.0053794],[45,0.0047756],[46,0.0042397],[47,0.0037638],[48,0.0033414],[49,0.0029664],[50,0.0026334],[51,0.0023379],[52,0.0020755],[53,0.0018425],[54,0.0016357],[55,0.0014522],[56,0.0012892],[57,0.0011445],[58,0.001016],[59,0.000902],[60,0.0008008],[61,0.0007109],[62,0.0006311],[63,0.0005603],[64,0.0004974],[65,0.0004416],[66,0.000392],[67,0.000348],[68,0.000309],[69,0.0002743],[70,0.0002435],[71,0.0002162],[72,0.0001919],[73,0.0001704],[74,0.0001512],[75,0.0001343],[76,0.0001192],[77,0.0001058],[78,0.0000939],[79,0.0000834],[80,0.000074],[81,0.0000657],[82,0.0000584],[83,0.0000518],[84,0.000046],[85,0.0000408],[86,0.0000362],[87,0.0000322],[88,0.0000286],[89,0.0000254],[90,0.0000225]],"c":"force2","w":2.6},{"t":"text","p":[236,194.1],"s":"Titan, H about 20.6 km","c":"force","size":10,"a":"start"},{"t":"text","p":[158,219.2],"s":"Earth, H about 8.4 km","c":"force2","size":10,"a":"start"}]}
---
Pressure as a function of altitude for an isothermal atmosphere, $p=p_0\mathrm e^{-z/H}$, with the values at the ground and the scale heights of Titan, about $20.6$ km, and of the Earth, about $8.4$ km. The model neglects the variation of temperature with altitude, and is indicative for the first kilometres.
:::

## The air mass {#massa}

The mass of atmosphere above every square metre of surface is worth $p/g$, because the pressure at the ground is the weight of the column divided by its area. The relation separates the pressure, which is measured, from the quantity of gas, which matters for the chemistry.

| Body | Pressure at the ground | Gravity | Mass of air per square metre |
|---|---|---|---|
| Titan | 1,467 hectopascals | 1.352 | 108,500 kilograms |
| Earth | 1,013 | 9.81 | 10,300 |
| {{pianeta}} | {{pBar|3}} bars | {{g|2}} | 3,320 |

The first row exceeds the second by more than ten times, and the third is about a third of it: the column of air of Titan contains 32.7 times the gas of that of {{pianeta}} for the same area.

The density of the air at the ground follows from the law of the gases, $\rho=pM/(RT)$, and is worth about 5.2 kilograms per cubic metre on Titan, 1.22 on the Earth and 0.73 on {{pianeta}}. The three figures have immediate practical consequences: on Titan an object in flight receives from the rotors a lift four times greater than on the Earth at the same velocity, while on {{pianeta}} it receives sixty per cent of it. Together with the gravity, this fixes the power needed to sustain a drone, a question that the module on the estimate treats with the numbers of the two missions and of the aircraft of the colony.

## The composition {#composizione}

| Component | Fraction by volume near the ground |
|---|---|
| molecular nitrogen | about 95 per cent |
| methane | about 5.7 |
| hydrogen, argon, hydrocarbons | minor fractions |

The methane falls to about one and a half per cent in the stratosphere, where the ultraviolet light destroys it, and the module on the photochemistry follows the fate of the fragments.

The atmosphere of {{pianeta}} has an entirely different composition, with {{co2p|1}} per cent of dioxide of carbon and the rest almost all nitrogen, so a direct chemical analogy is lacking. It offers instead an analogy of method, because the same relations, the law of the gases, the hydrostatic equilibrium and the scale height, describe both atmospheres with different parameters. Oddveig Sandnes uses this formal resemblance in the opening sessions: the teams calculate the local quantities, which they can verify with their own instruments, and then apply the same procedure to the data of Huygens, which nobody can verify on the spot.

## What the chapter prepares {#prepara}

| Question | Module that develops it |
|---|---|
| fate of the methane destroyed by the light | photochemistry and hazes |
| temperature of the surface | greenhouse and anti-greenhouse |
| lakes, rains and dunes | cycle of the methane |
| velocity of the reactions in the cold | chemistry in the cold |
| state of the interior | the discovery of 2025 |
| possibility of a life without water | the dialogue on the solvents |

The six rows follow the order of the chapter of the Book of the galaxy, and the programme treats them in the same order because each one uses the results of the preceding one.

## Questions {#esercizi}

::: esercizio The comparison with Mercury [base]
Why does Titan hold a dense atmosphere while Mercury is almost devoid of one?
>>> soluzione
Because of the temperature: at ninety-four kelvins the root mean square velocity of the molecules of nitrogen is worth about two hundred and ninety metres per second against an escape velocity of 2.64 kilometres per second, so the thermal escape becomes negligible. On Mercury, much hotter, the gases escape rapidly despite the greater gravity.
:::

::: esercizio The scale height [medio]
Why is the atmosphere of {{pianeta}} more flattened than that of Titan?
>>> soluzione
Because $H=RT/(Mg)$ depends on three factors that here all act in the same direction: the molar mass is 42 grams per mole against 28, the gravity is {{g|2}} metres per second squared against 1.352, and the temperature higher by three times is insufficient to compensate. The scale height turns out to be 4.56 kilometres against 20.6.
:::

::: esercizio Pressure and quantity of gas [avanzato]
Why does the pressure at the ground of Titan, one and a half times the terrestrial one, correspond to ten times the mass of air?
>>> soluzione
Because the pressure measures the weight of the column of air per unit of area, that is, the product of the mass by the gravity, and the gravity of Titan is worth 1.352 metres per second squared against 9.81. The mass per square metre, $p/g$, therefore turns out to be 108,500 kilograms against 10,300: at the same pressure a gravity seven times smaller requires seven times more gas. The distinction matters for the chemistry, because the reactions depend on the number of molecules available instead of on the pressure.
:::

## Sources {#fonti}

Register of the pools of {{colonia}}, opening notebook of the first season. A. M. Shaw, Astrochemistry, chapter 10, paragraphs 10.1 and 10.2. Book of the galaxy, chapter “Titan, chemistry without water”, section An atmosphere denser than ours.

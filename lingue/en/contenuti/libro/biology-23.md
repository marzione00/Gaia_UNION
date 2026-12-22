---
unit: biology-23
titolo: Atmospheres, greenhouse effect and climate
sottotitolo: How an atmosphere retains heat, why Venus, the Earth and Mars have such different climates and how the Earth has stayed habitable for four billion years
volume: Biology volume
fonte: Original text; main references A. M. Shaw, Astrochemistry, §7.9-7.10; J. R. Morris et al., Biology: How Life Works, 2nd ed., §25.1-25.2, §48.1
---

## Before you start {#apertura}

Venus, the Earth and Mars formed in the same region of the Solar System, from similar materials, more than four and a half billion years ago. Today they are extremely different worlds. The surface of Venus is at about $737$ K, $464$ °C, under a carbon dioxide atmosphere with a pressure of $92$ bar; that of Mars is on average at about $210$ K, $-63$ °C, under a carbon dioxide atmosphere with a pressure more than a hundred times smaller than that of the Earth. In between, the Earth has an average temperature of $15$ °C, oceans that have been liquid for more than four billion years and an atmosphere of nitrogen and oxygen.

The distance from the Sun explains only part of the difference. The chapter [The habitable zone](unit:biology-22) showed that the equilibrium temperatures of the three planets, calculated from the solar flux and the albedo, are close: about $227$, $255$ and $210$ K. The rest is done by the atmospheres: how thick they are, what they are made of, how they retain infrared radiation and how they have changed in time.

This chapter studies planetary atmospheres as physical and chemical systems. It starts from pressure and composition, explains why some gases absorb infrared and others do not, builds a quantitative model of the greenhouse effect, examines the feedbacks that amplify or damp changes, and retraces the diverging history of the three planets. At the end it returns to the young Sun paradox and to the geological thermostat that has kept the Earth habitable, a theme that directly concerns the search for life on other planets.

::: obiettivi
- calculate the surface pressure and the scale height of an atmosphere;
- explain which molecules absorb infrared and in which bands;
- use the grey atmosphere model to connect optical depth and surface temperature;
- describe the temperature profile, convection and the emission level;
- distinguish positive and negative feedbacks in the climate system and estimate the forcing of carbon dioxide;
- reconstruct the history of Venus, of the Earth and of Mars and the role of the carbonate-silicate cycle.
:::

The chapter uses the fluid pressure of the chapter [Fluids and pressure](unit:physics-14), the gases of the chapter [Gases and the gaseous state](unit:chemistry-10), the geometry of molecules of the chapter [Molecular geometry and VSEPR](unit:chemistry-08) and the equilibrium temperature of the chapter [The habitable zone](unit:biology-22).

## Pressure and composition {#composizione}

An atmosphere is a layer of gas held by gravity. The pressure at the surface is the weight of the column of air above divided by the area of its base. For an atmosphere of mass $M_\text{atm}$ on a planet of radius $R$ with gravitational acceleration $g$ we therefore have

$$p_0=\frac{M_\text{atm}\,g}{4\pi R^2}.$$

Reversing the formula, from the average pressure of $1.013$ bar we obtain that the atmosphere of the Earth has a mass of about $5\cdot10^{18}$ kg, less than a millionth of the mass of the Earth. The atmosphere of Venus has a mass almost a hundred times larger, that of Mars about two hundred times smaller.

The pressure decreases with altitude, because every layer supports only the weight of the air above it. In an atmosphere at uniform temperature the decrease is exponential:

$$p(z)=p_0\,\mathrm e^{-z/H},\qquad H=\frac{RT}{\mathcal Mg},$$

where $\mathcal M$ is the mean molar mass of the gas and $H$ is called the **scale height**: going up by $H$ the pressure falls by a factor of $\mathrm e\approx2.72$. For the Earth, with $T=288$ K and $\mathcal M=0.029$ kg/mol, the scale height is about $8.4$ km; at the altitude of the summit of Everest, $8.85$ km, the pressure is about a third of that at sea level. For Venus, hotter and with heavier molecules, the scale height is about $16$ km; for Mars, with low gravity, about $11$ km (figure 1).

::: figura pressione
{"w":740,"h":285,"items":[{"t":"axes","o":[80,250],"x":[620,"altitude, km"],"y":[225,"pressure, bar"],"sx":8,"sy":36,"xt":[[0,"0"],[10,"10"],[20,"20"],[30,"30"],[40,"40"],[50,"50"],[60,"60"]],"yt":[[0,"0.001"],[1,"0.01"],[2,"0.1"],[3,"1"],[4,"10"],[5,"100"]]},{"t":"plot","o":[80,250],"sx":8,"sy":36,"pts":[[0,4.9637878],[1,4.9364737],[2,4.9091596],[3,4.8818455],[4,4.8545314],[5,4.8272172],[6,4.7999031],[7,4.772589],[8,4.7452749],[9,4.7179608],[10,4.6906466],[11,4.6633325],[12,4.6360184],[13,4.6087043],[14,4.5813902],[15,4.5540761],[16,4.5267619],[17,4.4994478],[18,4.4721337],[19,4.4448196],[20,4.4175055],[21,4.3901913],[22,4.3628772],[23,4.3355631],[24,4.308249],[25,4.2809349],[26,4.2536208],[27,4.2263066],[28,4.1989925],[29,4.1716784],[30,4.1443643],[31,4.1170502],[32,4.089736],[33,4.0624219],[34,4.0351078],[35,4.0077937],[36,3.9804796],[37,3.9531654],[38,3.9258513],[39,3.8985372],[40,3.8712231],[41,3.843909],[42,3.8165949],[43,3.7892807],[44,3.7619666],[45,3.7346525],[46,3.7073384],[47,3.6800243],[48,3.6527101],[49,3.625396],[50,3.5980819],[51,3.5707678],[52,3.5434537],[53,3.5161396],[54,3.4888254],[55,3.4615113],[56,3.4341972],[57,3.4068831],[58,3.379569],[59,3.3522548],[60,3.3249407]],"c":"force","w":2.6},{"t":"plot","o":[80,250],"sx":8,"sy":36,"pts":[[0,3.0056094],[1,2.9539077],[2,2.902206],[3,2.8505043],[4,2.7988025],[5,2.7471008],[6,2.6953991],[7,2.6436974],[8,2.5919957],[9,2.5402939],[10,2.4885922],[11,2.4368905],[12,2.3851888],[13,2.333487],[14,2.2817853],[15,2.2300836],[16,2.1783819],[17,2.1266801],[18,2.0749784],[19,2.0232767],[20,1.971575],[21,1.9198732],[22,1.8681715],[23,1.8164698],[24,1.7647681],[25,1.7130663],[26,1.6613646],[27,1.6096629],[28,1.5579612],[29,1.5062594],[30,1.4545577],[31,1.402856],[32,1.3511543],[33,1.2994526],[34,1.2477508],[35,1.1960491],[36,1.1443474],[37,1.0926457],[38,1.0409439],[39,0.9892422],[40,0.9375405],[41,0.8858388],[42,0.834137],[43,0.7824353],[44,0.7307336],[45,0.6790319],[46,0.6273301],[47,0.5756284],[48,0.5239267],[49,0.472225],[50,0.4205232],[51,0.3688215],[52,0.3171198],[53,0.2654181],[54,0.2137163],[55,0.1620146],[56,0.1103129],[57,0.0586112],[58,0.0069095]],"c":"force2","w":2.6},{"t":"plot","o":[80,250],"sx":8,"sy":36,"pts":[[0,0.7853298],[1,0.7454863],[2,0.7056428],[3,0.6657992],[4,0.6259557],[5,0.5861122],[6,0.5462687],[7,0.5064251],[8,0.4665816],[9,0.4267381],[10,0.3868945],[11,0.347051],[12,0.3072075],[13,0.2673639],[14,0.2275204],[15,0.1876769],[16,0.1478333],[17,0.1079898],[18,0.0681463],[19,0.0283028]],"c":"force3","w":2.6},{"t":"text","p":[150,71.2],"s":"Venus","c":"force","size":11,"a":"start"},{"t":"text","p":[150,148.7],"s":"Earth","c":"force2","size":11,"a":"start"},{"t":"text","p":[102,216.6],"s":"Mars","c":"force3","size":11,"a":"start"}]}
---
Pressure as a function of altitude for Venus, the Earth and Mars, on a logarithmic scale, calculated with the scale heights at the surface. The pressure at the ground on Venus is $92$ bar, that on Mars about $0.006$ bar: at an altitude of $40$ km on Venus the pressure is still higher than at the ground on Mars.
:::

The compositions are very different (table below, with the values of the NASA fact sheets). The atmosphere of the Earth is made up of $78\%$ nitrogen, $21\%$ oxygen and almost $1\%$ argon; carbon dioxide is barely $0.04\%$, and water vapour varies from almost zero to a few per cent. The atmospheres of Venus and Mars are instead made up of $95$-$97\%$ carbon dioxide, with a few per cent of nitrogen and argon.

| Quantity | Venus | Earth | Mars |
|---|---|---|---|
| pressure at the ground | $92$ bar | $1.013$ bar | about $0.006$ bar |
| carbon dioxide | $96.5\%$ | $0.04\%$ | $95\%$ |
| nitrogen | $3.5\%$ | $78\%$ | $2.8\%$ |
| oxygen | traces | $21\%$ | traces |
| average temperature | $737$ K | $288$ K | $210$ K |

The most striking difference concerns carbon dioxide. On the Earth almost all the carbon is in the rocks: limestones and the other carbonate rocks contain an amount of it that, released as gas, would give a carbon dioxide atmosphere of tens of bars, comparable to that of Venus. The Earth therefore has a carbon inventory similar to that of Venus; the difference lies in where it keeps it. The same holds for oxygen: the Earth has so much of it in the air because photosynthesis produces it continually, as we saw in the chapter [Oxygen, endosymbiosis and complex cells](unit:biology-17).

## Why some gases retain heat {#assorbimento}

The Sun emits above all visible light and near infrared, with a maximum around $0.5$ micrometres; the Earth, at $288$ K, emits in the thermal infrared, with a maximum around $10$ micrometres, according to Wien’s law. The two radiations occupy almost separate bands, and a gas can be transparent to the first and opaque to the second. It is this asymmetry that produces the greenhouse effect.

A molecule absorbs infrared radiation when the frequency of the radiation coincides with that of one of its vibrations and the vibration makes the distribution of the charges oscillate, that is, the electric **dipole moment**. Diatomic molecules formed of two identical atoms, such as nitrogen and oxygen, vibrate symmetrically and stay without a dipole: they are almost transparent to infrared, even though they make up $99\%$ of the air. Carbon dioxide is linear and has no permanent dipole, and yet two of its modes of vibration create one: the bending mode, which bends the molecule, absorbs around $15$ micrometres, very close to the maximum of the Earth’s emission; the asymmetric stretching mode absorbs around $4.3$ micrometres. Water, a bent molecule with a permanent dipole, absorbs in a band around $6.3$ micrometres and, with its rotations, in almost all the infrared beyond $20$ micrometres. Methane absorbs around $7.7$ micrometres, ozone around $9.6$.

Between about $8$ and $13$ micrometres the humid atmosphere of the Earth is relatively transparent: this is the **atmospheric window**, through which part of the infrared of the surface escapes directly into space (figure 2). Gases that absorb in the window, such as ozone and many industrial compounds, have a very large greenhouse effect per molecule; those that absorb where the atmosphere is already opaque have a smaller effect, because they add absorption to a band that is already almost saturated.

::: figura spettro
{"w":800,"h":305,"items":[{"t":"rect","p":[91,96.6,28,173.4],"c":"muted","r":0},{"t":"rect","p":[117.6,96.6,8.4,173.4],"c":"muted","r":0},{"t":"rect","p":[145.6,96.6,7,173.4],"c":"muted","r":0},{"t":"rect","p":[203,96.6,49,173.4],"c":"muted","r":0},{"t":"rect","p":[294,96.6,280,173.4],"c":"muted","r":0},{"t":"text","p":[105,86.4],"s":"H₂O","c":"ax","size":10},{"t":"text","p":[121.8,66],"s":"CH₄","c":"ax","size":10},{"t":"text","p":[149.1,86.4],"s":"O₃","c":"ax","size":10},{"t":"text","p":[227.5,86.4],"s":"CO₂","c":"ax","size":10},{"t":"text","p":[434,86.4],"s":"H₂O","c":"ax","size":10},{"t":"axes","o":[70,270],"x":[700,"wavelength, μm"],"y":[245,"emission, normalised"],"sx":14,"sy":170,"xt":[[0,"4"],[6,"10"],[16,"20"],[26,"30"],[36,"40"]],"yt":[[0,"0"],[0.5,"0.5"],[1,"1"]]},{"t":"plot","o":[70,270],"sx":14,"sy":170,"pts":[[0,0.0539897],[0.2,0.0766752],[0.4,0.1043394],[0.6,0.1368724],[0.8,0.1739514],[1,0.2150766],[1.2,0.2596153],[1.4,0.3068475],[1.6,0.3560094],[1.8,0.4063313],[2,0.4570688],[2.2,0.5075261],[2.4,0.5570737],[2.6,0.6051578],[2.8,0.6513065],[3,0.6951301],[3.2,0.7363189],[3.4,0.7746388],[3.6,0.8099251],[3.8,0.8420748],[4,0.8710399],[4.2,0.8968191],[4.4,0.9194511],[4.6,0.9390069],[4.8,0.9555845],[5,0.9693021],[5.2,0.9802939],[5.4,0.988705],[5.6,0.9946883],[5.8,0.9984005],[6,1],[6.2,0.9996442],[6.4,0.9974882],[6.6,0.9936829],[6.8,0.9883742],[7,0.9817019],[7.2,0.9737995],[7.4,0.9647934],[7.6,0.9548028],[7.8,0.9439398],[8,0.9323092],[8.2,0.9200085],[8.4,0.9071284],[8.6,0.8937528],[8.8,0.879959],[9,0.8658183],[9.2,0.8513958],[9.4,0.8367514],[9.6,0.8219394],[9.8,0.8070092],[10,0.7920059],[10.2,0.7769699],[10.4,0.7619379],[10.6,0.7469425],[10.8,0.7320133],[11,0.7171764],[11.2,0.7024552],[11.4,0.6878701],[11.6,0.6734394],[11.8,0.6591787],[12,0.645102],[12.2,0.631221],[12.4,0.6175459],[12.6,0.6040853],[12.8,0.5908462],[13,0.5778345],[13.2,0.5650548],[13.4,0.5525108],[13.6,0.5402052],[13.8,0.5281396],[14,0.5163151],[14.2,0.504732],[14.4,0.4933901],[14.6,0.4822884],[14.8,0.4714257],[15,0.4608003],[15.2,0.4504098],[15.4,0.440252],[15.6,0.4303241],[15.8,0.4206229],[16,0.4111454],[16.2,0.4018881],[16.4,0.3928474],[16.6,0.3840196],[16.8,0.3754011],[17,0.3669878],[17.2,0.3587759],[17.4,0.3507613],[17.6,0.34294],[17.8,0.3353081],[18,0.3278613],[18.2,0.3205958],[18.4,0.3135075],[18.6,0.3065924],[18.8,0.2998464],[19,0.2932658],[19.2,0.2868465],[19.4,0.2805848],[19.6,0.2744768],[19.8,0.2685188],[20,0.2627071],[20.2,0.2570382],[20.4,0.2515084],[20.6,0.2461144],[20.8,0.2408526],[21,0.2357197],[21.2,0.2307125],[21.4,0.2258277],[21.6,0.2210622],[21.8,0.2164129],[22,0.2118769],[22.2,0.2074511],[22.4,0.2031328],[22.6,0.1989191],[22.8,0.1948073],[23,0.1907948],[23.2,0.186879],[23.4,0.1830572],[23.6,0.1793272],[23.8,0.1756864],[24,0.1721326],[24.2,0.1686634],[24.4,0.1652766],[24.6,0.1619701],[24.8,0.1587418],[25,0.1555897],[25.2,0.1525116],[25.4,0.1495058],[25.6,0.1465702],[25.8,0.1437031],[26,0.1409028],[26.2,0.1381673],[26.4,0.1354952],[26.6,0.1328846],[26.8,0.1303341],[27,0.127842],[27.2,0.1254069],[27.4,0.1230273],[27.6,0.1207017],[27.8,0.1184288],[28,0.1162072],[28.2,0.1140356],[28.4,0.1119127],[28.6,0.1098372],[28.8,0.1078081],[29,0.105824],[29.2,0.1038839],[29.4,0.1019866],[29.6,0.100131],[29.8,0.0983162],[30,0.096541],[30.2,0.0948045],[30.4,0.0931057],[30.6,0.0914437],[30.8,0.0898176],[31,0.0882264],[31.2,0.0866693],[31.4,0.0851455],[31.6,0.0836542],[31.8,0.0821945],[32,0.0807656],[32.2,0.0793669],[32.4,0.0779975],[32.6,0.0766569],[32.8,0.0753442],[33,0.0740588],[33.2,0.0728],[33.4,0.0715672],[33.6,0.0703599],[33.8,0.0691773],[34,0.0680189],[34.2,0.066884],[34.4,0.0657723],[34.6,0.064683],[34.8,0.0636158],[35,0.0625699],[35.2,0.0615451],[35.4,0.0605407],[35.6,0.0595563],[35.8,0.0585914],[36,0.0576457]],"c":"force","w":2.6},{"t":"text","p":[177.8,219],"s":"window","c":"force2","size":11},{"t":"text","p":[177.8,233],"s":"8-13 μm","c":"force2","size":10}]}
---
Emission of a black body at $288$ K as a function of wavelength, with the main absorption bands of the atmosphere of the Earth indicated schematically. Between about $8$ and $13$ micrometres the atmospheric window opens, interrupted by the ozone band.
:::

::: nota The saturation of the bands
At the centre of the band at $15$ micrometres carbon dioxide already absorbs almost all the infrared in the first metres of air. Adding gas, however, broadens the band towards its wings, where the absorption is incomplete, and moves higher up the level from which the radiation escapes to space. This is why the effect of an increase in carbon dioxide grows with the logarithm of the concentration: every doubling adds about the same forcing.
:::

## A model of the greenhouse effect {#eddington}

The one-layer model of the chapter [The habitable zone](unit:biology-22) treats the atmosphere as a single slab. A real atmosphere is thick: the infrared radiation emitted by the ground is absorbed at a certain altitude, emitted again in all directions, absorbed once more higher up, and so on many times before escaping into space. To describe this process we need the **optical depth**.

A beam of radiation that crosses an absorbing layer is attenuated exponentially, according to the law of Beer and Lambert: $I=I_0\,\mathrm e^{-\tau}$. The dimensionless quantity $\tau$ measures how opaque the layer is. With $\tau=1$, $37\%$ of the radiation passes, with $\tau=0.5$, $61\%$ of it, with $\tau=5$ less than $1\%$. An atmosphere with an infrared optical depth $\tau$ much greater than one is opaque: the radiation of the ground does not reach space directly, and the planet radiates from its upper layers.

The simplest case is a **grey atmosphere**, which absorbs in the same way at all infrared wavelengths and lets the light of the star through. For an atmosphere of this type in radiative equilibrium, Arthur Eddington obtained in the 1920s, while studying the outer layers of stars, an approximate solution that also applies to planets.

::: legge Grey atmosphere
In a grey atmosphere with total infrared optical depth $\tau$, transparent to the light of the star, the temperature of the surface is about

$$T_s=T_\text{eq}\left(1+\frac34\tau\right)^{1/4},$$

where $T_\text{eq}$ is the equilibrium temperature of the planet.
:::

Without an atmosphere, $\tau=0$, the surface is at the equilibrium temperature. With $\tau=1$ and $T_\text{eq}=255$ K, the values of the Earth, the surface is at about $293$ K, $20$ °C. Reversing the formula we estimate the optical depth that explains the observed temperatures: for the Earth, with $288$ K, about $0.84$; for Mars, with a greenhouse effect of a few degrees, about $0.1$; for Venus, with $737$ K and an equilibrium temperature of $227$ K, almost $150$ (figure 3).

::: figura eddington
{"w":800,"h":290,"items":[{"t":"axes","o":[80,250],"x":[640,"optical depth τ"],"y":[225,"surface temperature, K"],"sx":120,"sy":0.27,"xt":[[0,"0.01"],[1,"0.1"],[2,"1"],[3,"10"],[4,"100"]],"yt":[[50,"200"],[250,"400"],[450,"600"],[650,"800"],[800,""]]},{"t":"plot","o":[80,250],"sx":120,"sy":0.27,"pts":[[0,77.0236852],[0.02,77.0435945],[0.04,77.0644364],[0.06,77.0862544],[0.08,77.1090939],[0.1,77.1330024],[0.12,77.1580296],[0.14,77.1842275],[0.16,77.2116503],[0.18,77.2403548],[0.2,77.2704005],[0.22,77.3018495],[0.24,77.3347666],[0.26,77.3692197],[0.28,77.4052798],[0.3,77.443021],[0.32,77.4825207],[0.34,77.5238599],[0.36,77.5671233],[0.38,77.6123991],[0.4,77.6597799],[0.42,77.7093619],[0.44,77.7612459],[0.46,77.8155372],[0.48,77.8723456],[0.5,77.9317858],[0.52,77.9939775],[0.54,78.0590457],[0.56,78.1271209],[0.58,78.198339],[0.6,78.2728422],[0.62,78.3507785],[0.64,78.4323024],[0.66,78.517575],[0.68,78.6067641],[0.7,78.7000448],[0.72,78.7975995],[0.74,78.8996183],[0.76,79.0062991],[0.78,79.117848],[0.8,79.2344797],[0.82,79.3564176],[0.84,79.4838941],[0.86,79.6171511],[0.88,79.7564401],[0.9,79.9020226],[0.92,80.0541703],[0.94,80.2131657],[0.96,80.3793019],[0.98,80.5528836],[1,80.7342266],[1.02,80.9236589],[1.04,81.1215205],[1.06,81.3281639],[1.08,81.5439541],[1.1,81.7692694],[1.12,82.0045014],[1.14,82.250055],[1.16,82.5063491],[1.18,82.7738167],[1.2,83.052905],[1.22,83.3440756],[1.24,83.647805],[1.26,83.9645842],[1.28,84.2949195],[1.3,84.6393319],[1.32,84.9983579],[1.34,85.3725489],[1.36,85.7624715],[1.38,86.1687077],[1.4,86.5918543],[1.42,87.0325232],[1.44,87.4913412],[1.46,87.9689493],[1.48,88.4660034],[1.5,88.983173],[1.52,89.5211414],[1.54,90.0806054],[1.56,90.6622741],[1.58,91.2668693],[1.6,91.8951242],[1.62,92.5477833],[1.64,93.225601],[1.66,93.9293418],[1.68,94.6597785],[1.7,95.4176921],[1.72,96.2038704],[1.74,97.0191073],[1.76,97.8642018],[1.78,98.7399566],[1.8,99.6471775],[1.82,100.5866718],[1.84,101.5592477],[1.86,102.5657126],[1.88,103.606872],[1.9,104.6835288],[1.92,105.7964813],[1.94,106.9465229],[1.96,108.13444],[1.98,109.3610115],[2,110.6270076],[2.02,111.9331883],[2.04,113.2803026],[2.06,114.6690878],[2.08,116.1002678],[2.1,117.5745529],[2.12,119.0926387],[2.14,120.6552054],[2.16,122.2629169],[2.18,123.9164206],[2.2,125.6163465],[2.22,127.3633073],[2.24,129.1578974],[2.26,131.0006933],[2.28,132.8922531],[2.3,134.8331164],[2.32,136.8238048],[2.34,138.8648214],[2.36,140.9566515],[2.38,143.0997627],[2.4,145.2946052],[2.42,147.5416127],[2.44,149.8412023],[2.46,152.1937754],[2.48,154.5997186],[2.5,157.0594039],[2.52,159.5731899],[2.54,162.1414222],[2.56,164.7644347],[2.58,167.44255],[2.6,170.1760808],[2.62,172.9653302],[2.64,175.8105932],[2.66,178.7121573],[2.68,181.6703035],[2.7,184.6853073],[2.72,187.7574398],[2.74,190.8869681],[2.76,194.0741567],[2.78,197.3192683],[2.8,200.6225646],[2.82,203.984307],[2.84,207.4047578],[2.86,210.8841806],[2.88,214.4228416],[2.9,218.0210097],[2.92,221.6789577],[2.94,225.3969627],[2.96,229.175307],[2.98,233.0142785],[3,236.9141715],[3.02,240.8752872],[3.04,244.8979338],[3.06,248.9824279],[3.08,253.129094],[3.1,257.3382657],[3.12,261.6102856],[3.14,265.9455059],[3.16,270.3442889],[3.18,274.8070069],[3.2,279.334043],[3.22,283.9257911],[3.24,288.5826561],[3.26,293.3050544],[3.28,298.093414],[3.3,302.9481747],[3.32,307.8697881],[3.34,312.8587183],[3.36,317.9154413],[3.38,323.040446],[3.4,328.2342336],[3.42,333.4973181],[3.44,338.8302263],[3.46,344.2334981],[3.48,349.7076861],[3.5,355.2533563],[3.52,360.8710877],[3.54,366.5614726],[3.56,372.3251167],[3.58,378.1626389],[3.6,384.0746717],[3.62,390.0618609],[3.64,396.124866],[3.66,402.26436],[3.68,408.4810295],[3.7,414.7755748],[3.72,421.1487098],[3.74,427.6011622],[3.76,434.1336736],[3.78,440.7469991],[3.8,447.4419081],[3.82,454.2191834],[3.84,461.0796221],[3.86,468.0240351],[3.88,475.0532475],[3.9,482.1680983],[3.92,489.3694406],[3.94,496.6581417],[3.96,504.0350831],[3.98,511.5011607],[4,519.0572846],[4.02,526.7043792],[4.04,534.4433833],[4.06,542.2752505],[4.08,550.2009487],[4.1,558.2214605],[4.12,566.337783],[4.14,574.5509285],[4.16,582.8619237],[4.18,591.2718106],[4.2,599.7816458],[4.22,608.3925015],[4.24,617.1054646],[4.26,625.9216375],[4.28,634.8421381],[4.3,643.8680994],[4.32,653.0006704],[4.34,662.2410154],[4.36,671.5903146],[4.38,681.0497643],[4.4,690.6205765],[4.42,700.3039795],[4.44,710.1012177],[4.46,720.0135521],[4.48,730.04226],[4.5,740.1886354]],"c":"force","w":2.4},{"t":"text","p":[626,50.1],"s":"Venus, 227 K","c":"force","size":10,"a":"start"},{"t":"plot","o":[80,250],"sx":120,"sy":0.27,"pts":[[0,105.4767861],[0.02,105.4991906],[0.04,105.5226446],[0.06,105.5471971],[0.08,105.5728991],[0.1,105.5998041],[0.12,105.627968],[0.14,105.6574493],[0.16,105.688309],[0.18,105.7206111],[0.2,105.7544225],[0.22,105.789813],[0.24,105.8268556],[0.26,105.8656268],[0.28,105.9062063],[0.3,105.9486776],[0.32,105.9931279],[0.34,106.0396482],[0.36,106.0883338],[0.38,106.1392841],[0.4,106.1926031],[0.42,106.2483993],[0.44,106.306786],[0.46,106.3678817],[0.48,106.4318099],[0.5,106.4986998],[0.52,106.5686861],[0.54,106.6419093],[0.56,106.7185164],[0.58,106.7986604],[0.6,106.8825012],[0.62,106.9702053],[0.64,107.0619467],[0.66,107.1579065],[0.68,107.2582738],[0.7,107.3632455],[0.72,107.4730268],[0.74,107.5878317],[0.76,107.7078829],[0.78,107.8334124],[0.8,107.9646616],[0.82,108.1018821],[0.84,108.2453354],[0.86,108.3952936],[0.88,108.5520398],[0.9,108.7158683],[0.92,108.8870849],[0.94,109.0660073],[0.96,109.2529655],[0.98,109.4483023],[1,109.6523733],[1.02,109.8655473],[1.04,110.0882071],[1.06,110.3207493],[1.08,110.5635847],[1.1,110.817139],[1.12,111.0818528],[1.14,111.3581819],[1.16,111.6465976],[1.18,111.9475872],[1.2,112.2616539],[1.22,112.5893172],[1.24,112.9311133],[1.26,113.2875948],[1.28,113.6593313],[1.3,114.0469093],[1.32,114.4509323],[1.34,114.872021],[1.36,115.3108131],[1.38,115.7679632],[1.4,116.2441432],[1.42,116.7400416],[1.44,117.2563636],[1.46,117.7938309],[1.48,118.3531812],[1.5,118.9351682],[1.52,119.5405608],[1.54,120.1701428],[1.56,120.8247127],[1.58,121.5050824],[1.6,122.2120771],[1.62,122.9465346],[1.64,123.7093039],[1.66,124.5012451],[1.68,125.3232282],[1.7,126.1761318],[1.72,127.0608427],[1.74,127.9782541],[1.76,128.929265],[1.78,129.9147791],[1.8,130.9357028],[1.82,131.9929449],[1.84,133.0874147],[1.86,134.2200208],[1.88,135.3916698],[1.9,136.603265],[1.92,137.855705],[1.94,139.1498823],[1.96,140.4866822],[1.98,141.8669812],[2,143.2916458],[2.02,144.7615314],[2.04,146.2774809],[2.06,147.8403238],[2.08,149.450875],[2.1,151.1099338],[2.12,152.8182828],[2.14,154.5766875],[2.16,156.385895],[2.18,158.2466339],[2.2,160.1596133],[2.22,162.1255223],[2.24,164.1450302],[2.26,166.2187855],[2.28,168.3474163],[2.3,170.53153],[2.32,172.7717133],[2.34,175.0685325],[2.36,177.4225337],[2.38,179.8342431],[2.4,182.3041674],[2.42,184.8327945],[2.44,187.4205939],[2.46,190.0680174],[2.48,192.7754998],[2.5,195.5434598],[2.52,198.372301],[2.54,201.2624124],[2.56,204.2141696],[2.58,207.2279358],[2.6,210.3040626],[2.62,213.4428914],[2.64,216.644754],[2.66,219.909974],[2.68,223.2388675],[2.7,226.6317448],[2.72,230.0889106],[2.74,233.6106658],[2.76,237.1973079],[2.78,240.8491325],[2.8,244.5664341],[2.82,248.349507],[2.84,252.1986462],[2.86,256.1141486],[2.88,260.0963134],[2.9,264.1454434],[2.92,268.2618456],[2.94,272.4458318],[2.96,276.6977197],[2.98,281.0178333],[3,285.4065037],[3.02,289.8640698],[3.04,294.3908787],[3.06,298.9872864],[3.08,303.6536583],[3.1,308.3903696],[3.12,313.1978059],[3.14,318.0763637],[3.16,323.0264504],[3.18,328.0484853],[3.2,333.1428993],[3.22,338.3101356],[3.24,343.5506501],[3.26,348.8649112],[3.28,354.2534006],[3.3,359.7166132],[3.32,365.2550573],[3.34,370.8692549],[3.36,376.559742],[3.38,382.3270686],[3.4,388.1717986],[3.42,394.0945107],[3.44,400.0957975],[3.46,406.1762666],[3.48,412.3365399],[3.5,418.5772544],[3.52,424.8990616],[3.54,431.302628],[3.56,437.7886353],[3.58,444.3577799],[3.6,451.0107735],[3.62,457.748343],[3.64,464.5712305],[3.66,471.4801933],[3.68,478.4760041],[3.7,485.5594509],[3.72,492.7313372],[3.74,499.9924818],[3.76,507.3437192],[3.78,514.7858993],[3.8,522.3198877],[3.82,529.9465656],[3.84,537.6668298],[3.86,545.4815929],[3.88,553.3917834],[3.9,561.3983454],[3.92,569.5022389],[3.94,577.7044401],[3.96,586.0059409],[3.98,594.4077493],[4,602.9108896],[4.02,611.516402],[4.04,620.2253431],[4.06,629.0387859],[4.08,637.9578196],[4.1,646.9835499],[4.12,656.1170992],[4.14,665.3596062],[4.16,674.7122266],[4.18,684.1761328],[4.2,693.7525141],[4.22,703.4425767],[4.24,713.247544],[4.26,723.1686565],[4.28,733.2071722],[4.3,743.3643661],[4.32,753.6415311],[4.34,764.0399776],[4.36,774.5610337],[4.38,785.2060454],[4.4,795.9763769],[4.42,806.8734103],[4.44,817.898546],[4.46,829.053203],[4.48,840.3388186],[4.5,851.7568492]],"c":"force2","w":2.4},{"t":"text","p":[626,20],"s":"Earth, 255 K","c":"force2","size":10,"a":"start"},{"t":"plot","o":[80,250],"sx":120,"sy":0.27,"pts":[[0,60.1922734],[0.02,60.2107066],[0.04,60.2300033],[0.06,60.2502037],[0.08,60.2713499],[0.1,60.2934859],[0.12,60.3166576],[0.14,60.3409132],[0.16,60.3663029],[0.18,60.3928793],[0.2,60.4206974],[0.22,60.4498147],[0.24,60.4802914],[0.26,60.5121902],[0.28,60.5455768],[0.3,60.5805198],[0.32,60.6170911],[0.34,60.6553654],[0.36,60.6954213],[0.38,60.7373404],[0.4,60.7812084],[0.42,60.8271144],[0.44,60.8751518],[0.46,60.9254179],[0.48,60.9780146],[0.5,61.0330479],[0.52,61.0906288],[0.54,61.1508729],[0.56,61.213901],[0.58,61.2798391],[0.6,61.3488186],[0.62,61.4209768],[0.64,61.4964565],[0.66,61.575407],[0.68,61.6579837],[0.7,61.7443486],[0.72,61.8346707],[0.74,61.9291259],[0.76,62.0278974],[0.78,62.1311761],[0.8,62.2391608],[0.82,62.3520583],[0.84,62.4700838],[0.86,62.5934612],[0.88,62.7224234],[0.9,62.8572124],[0.92,62.99808],[0.94,63.1452876],[0.96,63.2991065],[0.98,63.4598189],[1,63.6277173],[1.02,63.8031052],[1.04,63.9862975],[1.06,64.1776204],[1.08,64.3774121],[1.1,64.5860226],[1.12,64.8038146],[1.14,65.031163],[1.16,65.2684556],[1.18,65.5160933],[1.2,65.7744901],[1.22,66.0440735],[1.24,66.3252846],[1.26,66.618578],[1.28,66.9244223],[1.3,67.2433002],[1.32,67.5757082],[1.34,67.9221569],[1.36,68.2831709],[1.38,68.659289],[1.4,69.0510637],[1.42,69.4590617],[1.44,69.8838631],[1.46,70.3260616],[1.48,70.7862644],[1.5,71.2650913],[1.52,71.7631751],[1.54,72.2811607],[1.56,72.8197048],[1.58,73.3794756],[1.6,73.9611521],[1.62,74.5654233],[1.64,75.1929881],[1.66,75.8445539],[1.68,76.5208364],[1.7,77.2225587],[1.72,77.9504502],[1.74,78.7052459],[1.76,79.4876855],[1.78,80.2985123],[1.8,81.1384724],[1.82,82.0083131],[1.84,82.9087828],[1.86,83.8406289],[1.88,84.8045973],[1.9,85.8014313],[1.92,86.8318702],[1.94,87.8966483],[1.96,88.9964939],[1.98,90.1321281],[2,91.3042639],[2.02,92.513605],[2.04,93.7608451],[2.06,95.0466664],[2.08,96.3717395],[2.1,97.736722],[2.12,99.1422578],[2.14,100.5889766],[2.16,102.0774932],[2.18,103.608407],[2.2,105.1823014],[2.22,106.7997435],[2.24,108.4612837],[2.26,110.1674557],[2.28,111.9187762],[2.3,113.7157451],[2.32,115.5588449],[2.34,117.4485416],[2.36,119.3852846],[2.38,121.3695066],[2.4,123.4016248],[2.42,125.4820404],[2.44,127.6111396],[2.46,129.7892943],[2.48,132.0168622],[2.5,134.2941877],[2.52,136.621603],[2.54,138.999428],[2.56,141.4279717],[2.58,143.9075331],[2.6,146.4384013],[2.62,149.0208573],[2.64,151.6551741],[2.66,154.3416178],[2.68,157.0804487],[2.7,159.8719218],[2.72,162.716288],[2.74,165.6137948],[2.76,168.564687],[2.78,171.5692078],[2.8,174.6275995],[2.82,177.7401042],[2.84,180.9069646],[2.86,184.128425],[2.88,187.4047316],[2.9,190.7361334],[2.92,194.1228831],[2.94,197.5652373],[2.96,201.0634572],[2.98,204.6178095],[3,208.2285666],[3.02,211.8960073],[3.04,215.6204171],[3.06,219.402089],[3.08,223.2413236],[3.1,227.1384296],[3.12,231.0937243],[3.14,235.1075337],[3.16,239.1801934],[3.18,243.3120479],[3.2,247.503452],[3.22,251.7547704],[3.24,256.066378],[3.26,260.4386603],[3.28,264.8720135],[3.3,269.3668449],[3.32,273.9235726],[3.34,278.5426262],[3.36,283.2244466],[3.38,287.9694862],[3.4,292.7782092],[3.42,297.6510915],[3.44,302.5886208],[3.46,307.591297],[3.48,312.6596317],[3.5,317.7941489],[3.52,322.9953848],[3.54,328.2638877],[3.56,333.6002183],[3.58,339.0049499],[3.6,344.4786678],[3.62,350.0219701],[3.64,355.6354673],[3.66,361.3197826],[3.68,367.0755516],[3.7,372.9034228],[3.72,378.804057],[3.74,384.7781281],[3.76,390.8263227],[3.78,396.9493399],[3.8,403.1478919],[3.82,409.4227038],[3.84,415.7745133],[3.86,422.2040714],[3.88,428.7121418],[3.9,435.2995014],[3.92,441.9669401],[3.94,448.7152609],[3.96,455.54528],[3.98,462.4578267],[4,469.4537436],[4.02,476.5338868],[4.04,483.6991254],[4.06,490.9503423],[4.08,498.2884335],[4.1,505.7143089],[4.12,513.2288918],[4.14,520.8331191],[4.16,528.5279417],[4.18,536.3143242],[4.2,544.1932449],[4.22,552.1656964],[4.24,560.2326852],[4.26,568.3952319],[4.28,576.6543715],[4.3,585.011153],[4.32,593.4666401],[4.34,602.021911],[4.36,610.6780583],[4.38,619.4361895],[4.4,628.297427],[4.42,637.2629077],[4.44,646.3337841],[4.46,655.5112235],[4.48,664.7964084],[4.5,674.1905371]],"c":"force3","w":2.4},{"t":"text","p":[626,68],"s":"Mars, 210 K","c":"force3","size":10,"a":"start"},{"t":"circle","p":[310.7,212.7,5],"c":"force2"},{"t":"text","p":[302.7,204.7],"s":"Earth","c":"force2","size":11,"a":"end"},{"t":"circle","p":[580.4,91.5,5],"c":"force"},{"t":"text","p":[572.4,83.5],"s":"Venus","c":"force","size":11,"a":"end"}]}
---
Surface temperature in the grey atmosphere model, as a function of the infrared optical depth on a logarithmic scale, for the equilibrium temperatures of Venus, of the Earth and of Mars. The points indicate the Earth and Venus with the observed temperatures.
:::

::: esempio How opaque the atmosphere of a cold planet must be
A planet has an equilibrium temperature of $210$ K, like Mars. To bring the surface to $273.15$ K we need

$$1+\frac34\tau=\left(\frac{273.15}{210}\right)^4\approx2.86,$$

that is, $\tau\approx2.5$, three times the optical depth of the atmosphere of the Earth. The carbonate cycle, by accumulating carbon dioxide, might in principle reach it, if the planet has enough carbon, active volcanoes and a gravity sufficient to hold a dense atmosphere.
:::

Eddington’s formula captures the central idea of the greenhouse effect: the temperature of the surface grows with the optical thickness of the atmosphere, and for very opaque atmospheres such as that of Venus it grows as the fourth root of $\tau$. Its limits are just as clear. Real atmospheres absorb in bands separated by windows, very different from a grey absorber. They lack a purely radiative equilibrium, because in the lower layers heat is transported above all by convection. And clouds reflect the light of the star, changing the albedo, while they retain infrared.

## Convection and the emission level {#convezione}

In the lower part of the atmosphere of the Earth, the **troposphere**, the temperature decreases with altitude by about $6.5$ degrees per kilometre on average. The reason is convection. Air heated by the ground rises, expands because the pressure decreases, and cools; an expansion without exchange of heat, that is, an **adiabatic** one, cools dry air by $g/c_p\approx9.8$ degrees per kilometre, where $c_p$ is the specific heat at constant pressure. When humid air rises, the vapour condenses and releases latent heat, and the cooling is slower. The decrease of temperature with altitude is called the **lapse rate**.

This structure suggests an intuitive way of understanding the greenhouse effect. A planet must radiate to space as much energy as it absorbs from the star, and therefore radiates, as a whole, at the equilibrium temperature. The radiation that reaches space, however, starts on average from an altitude at which the atmosphere above has become transparent enough, the **emission level**. For the Earth the temperature of $255$ K is found at an altitude of about $5$ km: with a lapse rate of $6.5$ degrees per kilometre the surface, five kilometres lower down, is about $33$ degrees warmer (figure 4).

::: figura profilo
{"w":680,"h":285,"items":[{"t":"axes","o":[80,250],"x":[560,"temperature, K"],"y":[220,"altitude, km"],"sx":4.2,"sy":18,"xt":[[0,"200"],[20,"220"],[40,"240"],[60,"260"],[80,"280"],[100,"300"]],"yt":[[0,"0"],[2,"2"],[4,"4"],[6,"6"],[8,"8"],[10,"10"],[12,"12"]]},{"t":"plot","o":[80,250],"sx":4.2,"sy":18,"pts":[[88,0],[16.5,11]],"c":"force2","w":2.6},{"t":"plot","o":[80,250],"sx":4.2,"sy":18,"pts":[[91,0],[19.5,11]],"c":"force","w":2.2,"dash":true},{"t":"line","p":[80,158.6,311,158.6],"c":"muted","w":1,"dash":true},{"t":"circle","p":[311,158.6,5],"c":"force2"},{"t":"text","p":[92.6,150.6],"s":"emission level, 255 K","c":"force2","size":11,"a":"start"},{"t":"circle","p":[311,150.3,5],"c":"force"},{"t":"text","p":[321,142.3],"s":"more greenhouse gas: emission from higher up","c":"force","size":10,"a":"start"},{"t":"text","p":[411.8,241],"s":"288 K at the ground","c":"force2","size":10,"a":"end"},{"t":"text","p":[468.2,242],"s":"291 K","c":"force","size":10,"a":"start"}]}
---
Temperature profile of the troposphere with a lapse rate of $6.5$ K/km. The planet radiates into space like a body at $255$ K from the emission level, at about $5$ km. If an additional greenhouse gas raises the emission level, the temperature at that level stays $255$ K and the whole profile moves towards higher temperatures.
:::

If the atmosphere becomes more opaque, the emission level rises. To stay in equilibrium the planet has to go on radiating like a body at $255$ K; for the same lapse rate, the new emission altitude can have $255$ K only if the whole profile moves towards higher temperatures. Every additional hundred metres of the emission level correspond to about $0.65$ degrees more at the ground.

Above the troposphere, in the **stratosphere** of the Earth, the temperature starts growing again with altitude, because ozone absorbs the ultraviolet radiation of the Sun. On Venus and Mars, which have no ozone layer, this inversion is absent or very weak. This too is a trace of life: the ozone layer exists because photosynthesis has filled the atmosphere with oxygen.

## Feedbacks and climate sensitivity {#retroazioni}

The climate of a planet reacts to changes through **feedbacks**, processes triggered by a variation of temperature that in turn amplify it or damp it.

The most important negative feedback is the Planck feedback: a warmer planet radiates more, according to the law of Stefan and Boltzmann, and cools. For the Earth one degree more in the emission temperature increases the radiation to space by about $3.2$ watts per square metre, according to the estimates of the sixth IPCC report; the derivative of the black-body law, $4\sigma T^3$ at $255$ K, gives a similar value, about $3.8$. Among the positive feedbacks are **water vapour**, because a warmer atmosphere contains more of it, about $7\%$ per degree, and vapour is a greenhouse gas; and **ice**, because a colder planet is covered with snow and ice, reflects more light and cools further. **Clouds** act in both directions, reflecting light and retaining infrared, and are the main source of uncertainty in climate models.

The effect of a change is measured by the **radiative forcing**, the variation of the energy balance at the top of the atmosphere, in watts per square metre. For carbon dioxide an approximate formula, proposed by Gunnar Myhre and co-workers in 1998, gives

$$\Delta F\approx5.35\,\ln\frac{C}{C_0}\ \mathrm{W/m^2},$$

where $C$ and $C_0$ are the final and initial concentrations. A doubling produces about $3.7$ watts per square metre. Without other feedbacks besides the Planck one, the warming would be about $3.7/3.2\approx1.2$ degrees; with the feedbacks of vapour, ice and clouds, the sixth IPCC report, of 2021, estimates for a doubling an equilibrium warming likely to be between $2.5$ and $4$ degrees, with a central value of $3$.

::: approfondimento The climate of the Earth today
The concentration of carbon dioxide in the air, which in Antarctic ice cores has oscillated between about $170$ and $300$ parts per million over the last eight hundred thousand years and was about $280$ before the industrial revolution, has exceeded $420$ parts per million, above all because of the burning of coal, oil and gas. The corresponding forcing, relative to $280$ parts per million, is about $5.35\ln(420/280)\approx2.2$ watts per square metre. According to the IPCC the global mean temperature in the decade 2011-2020 was about $1.1$ degrees higher than that of the period 1850-1900. The same physical laws that explain the climate of Venus and Mars also explain this change.
:::

A very strong positive feedback can take the climate to a different state. If ice reaches low latitudes, the albedo grows so much that the planet can freeze completely. The rocks of the end of the Proterozoic, with glacial deposits close to the equator of that time, indicate that this happened at least twice, between about $720$ and $635$ million years ago: it is the **snowball Earth**, proposed by Joseph Kirschvink in 1992 and developed by Paul Hoffman and co-workers in 1998. The Earth came out of it because volcanoes went on emitting carbon dioxide, which with a frozen surface was no longer removed by the weathering of the rocks; after millions of years the greenhouse effect became strong enough to melt the ice. At the opposite extreme, the water vapour feedback can become unstoppable: this is the runaway greenhouse of the chapter [The habitable zone](unit:biology-22).

## Three planets, three histories {#divergenza}

**Venus** receives almost twice the solar flux of the Earth. If it had oceans in its youth, when the Sun was fainter, it lost them: the water vapour reached the upper atmosphere, ultraviolet radiation split it and the hydrogen escaped into space. A trace of this escape is the ratio of deuterium to hydrogen. Deuterium, which is heavier, escapes more slowly and accumulates; in 1982 Thomas Donahue and co-workers measured with the Pioneer Venus probe a ratio about a hundred times higher than in the oceans of the Earth, the sign of an enormous loss of water. Whether Venus ever had oceans at its surface is debated: in 2016 Michael Way and co-workers found with climate models that a young, slowly rotating Venus could stay temperate thanks to its clouds, while in 2021 Martin Turbet and co-workers concluded that the vapour of the young Venus never managed to condense. Without liquid water the weathering of the rocks stops, and carbon dioxide stays in the atmosphere; the $92$ bar of Venus are, in good part, the carbon that on the Earth is in the limestones.

**Mars** is a small planet, with a tenth of the mass of the Earth. It cooled quickly and lost its global magnetic field about four billion years ago, as the magnetised rocks of its oldest crust show. Without the magnetic shield, the solar wind has eroded the upper atmosphere. The MAVEN probe has measured this loss: in 2017 Bruce Jakosky and co-workers estimated from the ratios of argon isotopes that about two thirds of the atmospheric argon of Mars have escaped into space. The ratio of deuterium to hydrogen, measured by the Curiosity rover in 2013, is about six times that of the Earth. And yet river valleys, deltas and clay minerals show that more than three and a half billion years ago Mars had liquid water at its surface, as is discussed in the chapter [Mars: water and past habitability](unit:biology-26).

The **Earth** has kept its oceans for three main reasons. It is far enough from the Sun not to have entered the moist greenhouse. It is large enough to retain a dense atmosphere and to keep plate tectonics and the magnetic field active. And its troposphere, cold at the top, works as a **cold trap**: vapour condenses before it reaches the stratosphere, where it would be split, and very little hydrogen escapes into space. Life, in turn, has changed the atmosphere, adding oxygen and methane and modifying the rate at which rocks weather.

::: nota Why atmospheres escape
The molecules of a gas have a distribution of velocities. In the highest layers, where collisions are rare, the fastest molecules can exceed the escape velocity of the planet, $11.2$ km/s for the Earth, $10.4$ for Venus, $5.0$ for Mars. Light molecules, such as hydrogen, are the fastest at the same temperature and escape more easily. To this **thermal escape** other processes are added, called non-thermal, such as chemical reactions that release fast atoms, ions dragged by the solar wind, collisions of charged particles. For small planets without a magnetic field the non-thermal processes are often the most important.
:::

## The faint young Sun {#solegiovane}

Four billion years ago the Sun had about $74\%$ of its present luminosity, and the equilibrium temperature of the Earth, with today’s albedo, was about $236$ K. With the present optical depth, about $0.84$, the grey atmosphere model gives a surface temperature of about $267$ K, six degrees below zero: much of the oceans would have been frozen. The rocks tell another story. The zircons $4.4$ billion years old carry traces of liquid water, and the sedimentary rocks of Isua, in Greenland, $3.8$ billion years old, were laid down in water. This is the **faint young Sun paradox**, formulated in 1972 by Carl Sagan and George Mullen.

To keep the surface at $288$ K an optical depth of about $1.6$ was needed four billion years ago, almost twice the present one (figure 5). The solutions proposed are various and do not exclude one another. Much more **carbon dioxide**, accumulated by the carbonate cycle, is the most natural candidate; fossil soils $2.2$-$2.75$ billion years old set an upper limit, however, because with too much carbon dioxide minerals would have formed that are not found in them. **Methane**, produced by methanogenic archaea in a world without oxygen, is a very effective greenhouse gas. An atmosphere with a great deal of **hydrogen** and nitrogen, according to Robin Wordsworth and Raymond Pierrehumbert, would have added a greenhouse effect due to collisions between molecules. A lower **albedo**, with fewer continents and different clouds, would have made the planet absorb more light.

::: figura solegiovane
{"w":780,"h":285,"items":[{"t":"axes","o":[80,250],"x":[660,"time, billions of years ago"],"y":[225,"optical depth needed"],"sx":110,"sy":110,"xt":[[0,"4"],[1,"3"],[2,"2"],[3,"1"],[4,"0"]],"yt":[[0,"0.0"],[0.5,"0.5"],[1,"1.0"],[1.5,"1.5"],[2,"2.0"]]},{"t":"plot","o":[80,250],"sx":110,"sy":110,"pts":[[0,1.6141004],[0.05,1.6045464],[0.1,1.5949923],[0.15,1.5854382],[0.2,1.5758841],[0.25,1.56633],[0.3,1.5567759],[0.35,1.5472219],[0.4,1.5376678],[0.45,1.5281137],[0.5,1.5185596],[0.55,1.5090055],[0.6,1.4994515],[0.65,1.4898974],[0.7,1.4803433],[0.75,1.4707892],[0.8,1.4612351],[0.85,1.4516811],[0.9,1.442127],[0.95,1.4325729],[1,1.4230188],[1.05,1.4134647],[1.1,1.4039107],[1.15,1.3943566],[1.2,1.3848025],[1.25,1.3752484],[1.3,1.3656943],[1.35,1.3561403],[1.4,1.3465862],[1.45,1.3370321],[1.5,1.327478],[1.55,1.3179239],[1.6,1.3083699],[1.65,1.2988158],[1.7,1.2892617],[1.75,1.2797076],[1.8,1.2701535],[1.85,1.2605995],[1.9,1.2510454],[1.95,1.2414913],[2,1.2319372],[2.05,1.2223831],[2.1,1.2128291],[2.15,1.203275],[2.2,1.1937209],[2.25,1.1841668],[2.3,1.1746127],[2.35,1.1650587],[2.4,1.1555046],[2.45,1.1459505],[2.5,1.1363964],[2.55,1.1268423],[2.6,1.1172883],[2.65,1.1077342],[2.7,1.0981801],[2.75,1.088626],[2.8,1.0790719],[2.85,1.0695179],[2.9,1.0599638],[2.95,1.0504097],[3,1.0408556],[3.05,1.0313015],[3.1,1.0217475],[3.15,1.0121934],[3.2,1.0026393],[3.25,0.9930852],[3.3,0.9835311],[3.35,0.9739771],[3.4,0.964423],[3.45,0.9548689],[3.5,0.9453148],[3.55,0.9357607],[3.6,0.9262067],[3.65,0.9166526],[3.7,0.9070985],[3.75,0.8975444],[3.8,0.8879903],[3.85,0.8784363],[3.9,0.8688822],[3.95,0.8593281],[4,0.849774]],"c":"force","w":2.6},{"t":"line","p":[80,158,520,158],"c":"muted","w":1.2,"dash":true},{"t":"text","p":[526,158],"s":"today, 0.84","c":"muted","size":10,"a":"start"},{"t":"circle","p":[80,72.4,5],"c":"force"},{"t":"text","p":[90,66.4],"s":"4 billion years ago, 1.6","c":"force","size":11,"a":"start"}]}
---
Infrared optical depth needed, in the grey atmosphere model, to keep the surface of the Earth at $288$ K, as a function of time, with the solar luminosity of Gough’s formula and a constant albedo of $0.30$. At the formation of the Earth about twice the present optical depth was needed.
:::

The role of methane links climate to the history of life. Around $2.4$ billion years ago, when the oxygen produced by cyanobacteria accumulated in the atmosphere, methane was rapidly oxidised; many researchers connect with this loss of greenhouse effect the Huronian glaciations, which covered much of the planet with ice. Oxygenic photosynthesis, which has made the Earth recognisable from far away, also came close to freezing it.

## The carbonate-silicate thermostat {#carbonati}

Over times of hundreds of thousands of years the amount of carbon dioxide in the air is regulated by a geological cycle. Rain, slightly acidic because it dissolves carbon dioxide, weathers the silicate rocks of the continents. For a calcium silicate the overall reaction is written

$$\begin{aligned}&\mathrm{CaSiO_3+2\,CO_2+H_2O}\\&\quad\mathrm{\to Ca^{2+}+2\,HCO_3^-+SiO_2}.\end{aligned}$$

The ions reach the sea with the rivers, and there organisms, such as corals, molluscs and calcareous plankton, and partly spontaneous chemical reactions turn them into calcium carbonate, which is deposited on the sea floor:

$$\begin{aligned}&\mathrm{Ca^{2+}+2\,HCO_3^-}\\&\quad\mathrm{\to CaCO_3+CO_2+H_2O}.\end{aligned}$$

The net balance, $\mathrm{CaSiO_3+CO_2\to CaCO_3+SiO_2}$, transfers a molecule of carbon dioxide from the air to the rocks. The movement of the plates drags the sediments into the mantle, where heat and pressure release the carbon dioxide again, which volcanoes return to the atmosphere (figure 6).

::: figura carbonati
{"w":760,"h":280,"items":[{"t":"poly","pts":[[280,20],[480,20],[480,68],[280,68]],"close":true,"c":"force2","w":1.8},{"t":"text","p":[380,40],"s":"atmosphere","c":"force2","size":12},{"t":"text","p":[380,57],"s":"carbon dioxide","c":"muted","size":10},{"t":"poly","pts":[[540,120],[730,120],[730,168],[540,168]],"close":true,"c":"force3","w":1.8},{"t":"text","p":[635,140],"s":"ocean","c":"force3","size":12},{"t":"text","p":[635,157],"s":"bicarbonate and calcium","c":"muted","size":10},{"t":"poly","pts":[[280,215],[480,215],[480,263],[280,263]],"close":true,"c":"force","w":1.8},{"t":"text","p":[380,235],"s":"sediments","c":"force","size":12},{"t":"text","p":[380,252],"s":"carbonates on the sea floor","c":"muted","size":10},{"t":"poly","pts":[[20,120],[210,120],[210,168],[20,168]],"close":true,"c":"force4","w":1.8},{"t":"text","p":[115,140],"s":"mantle","c":"force4","size":12},{"t":"text","p":[115,157],"s":"subducted carbon","c":"muted","size":10},{"t":"arrow","p":[480,50,600,118],"c":"force3","w":2,"head":8},{"t":"text","p":[585,70],"s":"rain and weathering","c":"ax","size":10,"a":"start"},{"t":"text","p":[585,84],"s":"of the silicates","c":"ax","size":10,"a":"start"},{"t":"arrow","p":[600,170,480,232],"c":"force","w":2,"head":8},{"t":"text","p":[585,216],"s":"calcareous organisms","c":"ax","size":10,"a":"start"},{"t":"arrow","p":[280,240,150,170],"c":"force4","w":2,"head":8},{"t":"text","p":[170,232],"s":"subduction","c":"ax","size":10,"a":"end"},{"t":"arrow","p":[150,118,280,50],"c":"force2","w":2,"head":8},{"t":"text","p":[170,72],"s":"volcanoes","c":"ax","size":10,"a":"end"}]}
---
The carbonate-silicate cycle. The weathering of silicate rocks removes carbon dioxide from the atmosphere and carries it into the oceans; carbonates are deposited on the sea floor, are dragged into the mantle by subduction and return carbon dioxide through volcanoes.
:::

The cycle works as a thermostat because weathering depends on the climate. With a warmer climate it rains more and the reactions are faster, and carbon dioxide is removed more quickly; the climate cools. With a colder climate weathering slows down, and the carbon dioxide of the volcanoes accumulates; the climate warms. James Walker, Paul Hays and James Kasting proposed this mechanism in 1981, and it is the reason why the outer edge of the habitable zone is at the maximum greenhouse of carbon dioxide.

Life intervenes in the thermostat. Plant roots and soil fungi speed up the weathering of rocks, and Robert Berner has connected the spread of land plants, in the Devonian, with a strong decrease in atmospheric carbon dioxide. Calcareous plankton turns much of the carbon into sediments. The thermostat is slow, however. The natural fluxes of carbon due to the weathering of silicates are estimated at little more than a tenth of a billion tonnes a year, while human activities emit about ten billion: the geological cycle will bring carbon dioxide back to pre-industrial values only in hundreds of thousands of years, and in the meantime the rebalancing is left to the oceans and to the biosphere.

For an exoplanet the thermostat requires liquid water, exposed silicate rocks and a way of recycling carbon. A planet entirely covered by a deep ocean, or a planet without plate tectonics, might regulate its climate in a different way or not regulate it at all. This is why the models of the habitable zone are hypotheses about the working of geology, as well as about the transfer of radiation.

## An experiment: measuring an optical depth {#esperienza}

The law of Beer and Lambert, $I=I_0\,\mathrm e^{-\tau}$, holds for any layer that absorbs or scatters radiation, from the atmosphere of a planet to a sheet of paper. A smartphone with an application that reads the light sensor makes it possible to measure it.

::: metodo Sheets of paper and light
**Materials.** A smartphone with a free application that shows the illuminance in lux, a desk lamp, about ten identical sheets of baking paper or tracing paper, some adhesive tape, a ruler.

**Procedure.** Lay the smartphone on the table with the sensor, usually near the front camera, facing upwards, and fix the lamp above it at about $30$ cm, in a dimly lit room. Read the value without sheets, $I_0$. Lay a sheet over the sensor, covering it well, and read again; then two sheets, three, and so on up to eight or ten, repeating every reading three times and noting the average. Lamp and telephone must not be moved during the measurement.

**Analysis.** For every number $n$ of sheets calculate the value of $\ln(I/I_0)$ and plot it against $n$. If the points are on a straight line, the slope, with its sign changed, is the optical depth of one sheet. How many sheets are needed to reach a total optical depth of one, that is, to let $37\%$ of the light through? Do the first points deviate from the line? Why does paper, which above all scatters light, follow the same law as a gas that absorbs it?
:::

The experiment shows the meaning of optical depth: a quantity that adds up layer by layer and that reduces radiation exponentially. In the atmosphere of a planet the role of the sheets is played by the molecules of carbon dioxide and water vapour, and the radiation that counts for the climate is infrared, invisible to the naked eye and to the sensor of the telephone.

## Common mistakes {#errori}

::: errore Believing that the greenhouse effect is harmful in itself
The natural greenhouse effect takes the surface of the Earth from about $255$ to $288$ K and makes liquid water possible. The present climate problem concerns its rapid growth, due to human emissions of carbon dioxide and other gases.
:::

::: errore Thinking that nitrogen and oxygen retain heat
Diatomic molecules of two identical atoms stay without a dipole even when they vibrate, and absorb very little infrared. The greenhouse effect of the Earth is due to gases present in small amounts, such as water vapour, carbon dioxide, methane and ozone, and to clouds.
:::

::: errore Explaining the greenhouse effect with the glass of a greenhouse
In a garden greenhouse the warming depends above all on the blocking of convection: the warm air cannot rise and mix with the air outside. In the atmosphere what counts is instead the absorption and re-emission of infrared radiation, and the name is only a metaphor.
:::

::: errore Attributing the climate of Venus only to its closeness to the Sun
The equilibrium temperature of Venus, about $227$ K, is lower than that of the Earth, because the clouds reflect much of the light. The $737$ K of the surface are due to the carbon dioxide atmosphere at $92$ bar, which has an enormous infrared optical depth.
:::

::: errore Believing that the carbonate cycle quickly compensates for emissions
The geological thermostat acts over hundreds of thousands of years and moves every year an amount of carbon tens of times smaller than human emissions. On human timescales the excess carbon dioxide is absorbed partly by the oceans and by the biosphere, and the rest accumulates in the air.
:::

## Summary {#sintesi}

::: sintesi In short
- The pressure at the surface is the weight of the atmosphere per unit area; at uniform temperature it decreases exponentially with altitude, with scale height $H=RT/(\mathcal Mg)$, about $8.4$ km for the Earth.
- Gases absorb infrared when their vibrations make the dipole oscillate: carbon dioxide at $15$ and $4.3$ micrometres, water at $6.3$ and beyond $20$, methane at $7.7$, ozone at $9.6$; between $8$ and $13$ micrometres the atmospheric window opens.
- In a grey atmosphere the temperature of the surface is $T_s=T_\text{eq}(1+3\tau/4)^{1/4}$; the infrared optical depth is about $0.84$ for the Earth and almost $150$ for Venus.
- In the troposphere the temperature decreases by about $6.5$ degrees per kilometre; an additional greenhouse gas raises the emission level and warms the surface.
- The Planck feedback stabilises the climate; water vapour and ice amplify changes; clouds are the main source of uncertainty. A doubling of carbon dioxide produces a forcing of about $3.7$ W/m$^2$ and, according to the IPCC, a warming likely to be between $2.5$ and $4$ degrees.
- Venus has lost its water and keeps its carbon in the atmosphere; Mars has lost much of its atmosphere; the Earth has kept oceans, tectonics and a geological thermostat.
- The faint young Sun paradox requires a stronger greenhouse effect in the Archaean, with carbon dioxide, methane and perhaps hydrogen.
- The carbonate-silicate cycle regulates carbon dioxide over hundreds of thousands of years and is at the basis of the habitable zone.
:::

## Glossary {#glossario}

- **Scale height**: altitude over which the pressure of an isothermal atmosphere falls by a factor of $\mathrm e$.
- **Grey atmosphere**: ideal atmosphere that absorbs infrared in the same way at all wavelengths.
- **Atmospheric window**: range of wavelengths, between about $8$ and $13$ micrometres, in which the atmosphere of the Earth is relatively transparent to infrared.
- **Radiative forcing**: variation of the energy balance at the top of the atmosphere produced by a change, in watts per square metre.
- **Lapse rate**: decrease of the temperature with altitude in the troposphere.
- **Emission level**: average altitude from which the infrared radiation of the planet escapes into space.
- **Optical depth**: dimensionless quantity that measures the opacity of a layer; the radiation that crosses it is reduced by the factor $\mathrm e^{-\tau}$.
- **Feedback**: process triggered by a climate change that amplifies it, if positive, or damps it, if negative.
- **Climate sensitivity**: equilibrium warming produced by a doubling of carbon dioxide.
- **Snowball Earth**: state in which the planet is covered with ice down to low latitudes.
- **Cold trap**: cold region at the top of the troposphere in which vapour condenses and does not reach the stratosphere.
- **Troposphere**: lowest layer of the atmosphere, in which the temperature decreases with altitude and heat is transported by convection.

## Exercises {#esercizi}

::: esercizio The mass of the atmosphere [base]
Calculate the mass of the atmosphere of the Earth from the average pressure at the ground, $101{,}325$ Pa, with an Earth radius of $6.371\cdot10^6$ m and $g=9.81$ m/s$^2$.
>>> soluzione
From the formula for the pressure at the ground

$$\begin{aligned}M&=\frac{4\pi R^2p_0}{g}\\&=\frac{4\pi\cdot(6.371\cdot10^6)^2\cdot101{,}325}{9.81}\ \mathrm{kg}\\&\approx5.3\cdot10^{18}\ \mathrm{kg}.\end{aligned}$$

The accurate value, which takes into account the relief and the variation of $g$, is about $5.1\cdot10^{18}$ kg.
:::

::: esercizio The pressure in the mountains [base]
With a scale height of $8.4$ km and a pressure of $1.013$ bar at sea level, estimate the pressure at an altitude of $5$ km.
>>> soluzione
$p=1.013\cdot\mathrm e^{-5/8.4}$ bar, that is, about $1.013\cdot0.55\approx0.56$ bar, a little more than half of the pressure at sea level.
:::

::: esercizio Opaque layers [base]
What fraction of a radiation passes through layers with optical depth $0.5$, $1$ and $2$?
>>> soluzione
$\mathrm e^{-0.5}\approx0.61$, $\mathrm e^{-1}\approx0.37$ and $\mathrm e^{-2}\approx0.14$: il $61\%$, il $37\%$ and il $14\%$.
:::

::: esercizio The grey Earth [base]
With $T_\text{eq}=255$ K, calculate the temperature of the surface in the grey atmosphere model for $\tau=0$ and $\tau=1$.
>>> soluzione
For $\tau=0$ we have $255$ K. For $\tau=1$ we have $255\cdot1.75^{1/4}\approx293$ K, about $20$ °C.
:::

::: esercizio Where a planet emits [base]
With Wien’s law, $\lambda_\text{max}\approx2898/T$ micrometres with $T$ in kelvins, find the wavelength of maximum emission for the surface of the Earth at $288$ K, for that of Venus at $737$ K and for the Sun at $5772$ K.
>>> soluzione
About $10$ micrometres for the Earth, $3.9$ for Venus and $0.50$ for the Sun. The Earth emits precisely in the region of the carbon dioxide band at $15$ micrometres and of the atmospheric window.
:::

::: esercizio The lapse rate [base]
With a temperature at the ground of $288$ K and a lapse rate of $6.5$ K/km, at what altitude is the temperature $255$ K? What is the temperature at $10$ km?
>>> soluzione
$(288-255)/6.5\approx5.1$ km. At $10$ km the temperature is $288-65=223$ K, about $-50$ °C, close to that of the top of the troposphere at middle latitudes.
:::

::: esercizio The optical depth of two planets [medio]
From the formula for the grey atmosphere estimate the infrared optical depth of the Earth, with $T_\text{eq}=255$ K and $T_s=288$ K, and of Venus, with $T_\text{eq}=226.6$ K and $T_s=737$ K.
>>> soluzione
From $\tau=\tfrac43[(T_s/T_\text{eq})^4-1]$ we obtain about $0.84$ for the Earth and about $148$ for Venus. The atmosphere of Venus is almost two hundred times more opaque to infrared than that of the Earth.
:::

::: esercizio A cold planet [medio]
What optical depth does a planet with $T_\text{eq}=210$ K need to have its surface at $0$ °C? How might it reach it?
>>> soluzione
$(273.15/210)^4\approx2.86$, so $\tau=\tfrac43\cdot1.86\approx2.5$. The carbonate cycle can accumulate carbon dioxide if the planet has active volcanoes and liquid water at least in part; a small planet such as Mars, which loses its atmosphere to space, struggles to keep it.
:::

::: esercizio The forcing of carbon dioxide [medio]
With $\Delta F=5.35\ln(C/C_0)$ W/m$^2$, calculate the forcing of a doubling and of the passage from $280$ to $420$ parts per million, and the corresponding warming with the Planck feedback alone, $3.2$ W/m$^2$ per degree.
>>> soluzione
The doubling gives $5.35\ln2\approx3.7$ W/m$^2$ and about $1.2$ degrees; the passage from $280$ to $420$ ppm gives $5.35\ln1.5\approx2.2$ W/m$^2$ and about $0.7$ degrees. The feedbacks of water vapour and of ice take the equilibrium warming to higher values.
:::

::: esercizio Raising the emission level [medio]
If an increase in greenhouse gases raises the emission level by $150$ m, by how much does the temperature of the surface grow, with a constant lapse rate of $6.5$ K/km?
>>> soluzione
$0.15\cdot6.5\approx0.98$ K, about one degree. The argument assumes that the temperature at the emission level stays $255$ K and that the lapse rate does not change.
:::

::: esercizio The young Sun [medio]
Four billion years ago the equilibrium temperature of the Earth was about $236$ K. Calculate the temperature of the surface with the present optical depth, $0.84$, and the optical depth necessary to have $288$ K.
>>> soluzione
$236\cdot(1+0.63)^{1/4}\approx267$ K, about $-6$ °C, with oceans largely frozen. For $288$ K we need $\tau=\tfrac43[(288/236)^4-1]\approx1.6$, almost twice that of today.
:::

::: esercizio Escape velocity and hydrogen [medio]
Calculate the escape velocity of Mars, $v=\sqrt{2GM/R}$, with $M=6.42\cdot10^{23}$ kg, $R=3.39\cdot10^6$ m and $G=6.67\cdot10^{-11}$ SI units, and compare it with the root mean square speed of hydrogen atoms at $1000$ K, $\sqrt{3kT/m}$, with $m=1.67\cdot10^{-27}$ kg.
>>> soluzione
The escape velocity is about $5.0$ km/s; the root mean square speed of hydrogen at $1000$ K is also about $5.0$ km/s. A considerable part of the hydrogen atoms in the upper layers exceeds the escape velocity, and Mars loses hydrogen easily. For nitrogen, twenty-eight times heavier, the root mean square speed is about $0.94$ km/s.
:::

::: esercizio Logarithmic saturation [avanzato]
Calculate the forcing for the passages from $280$ to $560$ ppm, from $560$ to $1120$ ppm and from $280$ to $1120$ ppm. What does the comparison show, and on what physical phenomenon does it depend?
>>> soluzione
The first two passages both give $5.35\ln2\approx3.7$ W/m$^2$, the third $5.35\ln4\approx7.4$ W/m$^2$. Every doubling adds the same forcing: the centre of the band at $15$ micrometres is saturated, and the added gas acts on the wings of the band and on the height of the emission level.
:::

::: esercizio An even more opaque Venus [avanzato]
In the grey atmosphere model, for $\tau\gg1$, the temperature of the surface grows as $\tau^{1/4}$. Calculate the temperature of the surface of Venus if the optical depth went from $148$ to $300$, with $T_\text{eq}=226.6$ K. By what factor does it grow?
>>> soluzione
With $\tau=148$ we find about $737$ K again; with $\tau=300$ we obtain $226.6\cdot226^{1/4}\approx879$ K. The ratio is about $1.19\approx2^{1/4}$: doubling the optical depth of an atmosphere that is already extremely opaque increases the absolute temperature by about a fifth.
:::

::: esercizio Coming out of the snowball [avanzato]
A frozen Earth has an albedo of about $0.6$. Calculate the equilibrium temperature with $S=1361$ W/m$^2$, the temperature of the surface with the present optical depth, $0.84$, and the optical depth necessary to reach $273$ K.
>>> soluzione
$T_\text{eq}=[0.4\cdot1361/(4\sigma)]^{1/4}\approx221$ K. With $\tau=0.84$ the surface is at about $250$ K, and the ice stays stable. For $273$ K we need $\tau=\tfrac43[(273/221)^4-1]\approx1.8$, more than twice the present one: the carbon dioxide of the volcanoes has to accumulate for millions of years before the ice melts.
:::

::: esercizio How much water Venus has lost [avanzato]
Suppose that Venus has lost hydrogen and very little deuterium, and that the ratio of deuterium to hydrogen of its water has increased a hundredfold. What fraction of the initial water is left, and what fraction has been lost? Why is the estimate a lower limit of the loss?
>>> soluzione
If the deuterium stays, its amount is constant and the ratio D/H grows as the reciprocal of the hydrogen left: with a hundredfold increase about $1\%$ of the water is left, and $99\%$ of it has been lost. If part of the deuterium has escaped too, to obtain the same enrichment the loss must be even greater, and the water of volcanoes and comets that arrived later dilutes the signal.
:::

## Sources {#fonti}

The text, figures, examples and exercises of this chapter are original. For the choice and order of the topics the main references are A. M. Shaw, *Astrochemistry: From Astronomy to Astrobiology*, Wiley, 2006, §7.9-7.10 (planetary atmospheres and photochemistry), and J. R. Morris, D. L. Hartl, A. H. Knoll and co-workers, *Biology: How Life Works*, 2nd edition, Macmillan, 2016, §25.1-25.2 (the short-term and long-term carbon cycle) and §48.1 (physical basis of climate). In the formula for the pressure at the ground Shaw gives the mass of the planet in place of that of the atmosphere, and calls the mass of the Earth the $5.3\cdot10^{18}$ kg that are the mass of the atmosphere; he places in the near infrared the emission of the Earth at $9.7$ micrometres, which belongs to the thermal infrared; he attributes the climate of Venus above all to water vapour, while the greenhouse effect of Venus is due to the carbon dioxide at $92$ bar and to the clouds. The planetary quantities come from the NASA fact sheets.

1. A. S. Eddington, *The Internal Constitution of the Stars*, Cambridge University Press (1926): the radiative equilibrium of a grey atmosphere.
2. G. A. Schmidt and co-workers, *Journal of Geophysical Research* 115, D20106 (2010): the contributions to the greenhouse effect of the Earth.
3. G. Myhre and co-workers, *Geophysical Research Letters* 25, 2715 (1998): the forcing of carbon dioxide.
4. IPCC, *Climate Change 2021: The Physical Science Basis*, Cambridge University Press (2021): feedbacks, climate sensitivity and observed warming.
5. D. Lüthi and co-workers, *Nature* 453, 379 (2008): carbon dioxide over the last eight hundred thousand years.
6. J. L. Kirschvink, in *The Proterozoic Biosphere*, Cambridge University Press (1992); P. F. Hoffman and co-workers, *Science* 281, 1342 (1998): the snowball Earth.
7. T. M. Donahue and co-workers, *Science* 216, 630 (1982): deuterium on Venus; M. J. Way and co-workers, *Geophysical Research Letters* 43, 8376 (2016); M. Turbet and co-workers, *Nature* 598, 276 (2021): the oceans of Venus.
8. B. M. Jakosky and co-workers, *Science* 355, 1408 (2017): the loss of the atmosphere of Mars; C. R. Webster and co-workers, *Science* 341, 260 (2013): the isotopes of hydrogen on Mars.
9. C. Sagan, G. Mullen, *Science* 177, 52 (1972): the faint young Sun; R. Rye, P. H. Kuo, H. D. Holland, *Nature* 378, 603 (1995): limits on carbon dioxide from fossil soils; R. Wordsworth, R. Pierrehumbert, *Science* 339, 64 (2013); M. T. Rosing and co-workers, *Nature* 464, 744 (2010).
10. J. C. G. Walker, P. B. Hays, J. F. Kasting, *Journal of Geophysical Research* 86, 9776 (1981): the carbonate-silicate thermostat; R. A. Berner, *Science* 276, 544 (1997): plants and carbon dioxide in the Palaeozoic.
11. J. Gaillardet, A. Galy, *Science* 320, 1727 (2008): the carbon fluxes of weathering; P. Friedlingstein and co-workers, *Earth System Science Data* (2023): the global carbon budget.

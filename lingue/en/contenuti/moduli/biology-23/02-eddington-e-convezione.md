---
id: m02
titolo: The grey atmosphere and the emission level
sottotitolo: From the model of Eddington to the vertical gradient
tipo: capitolo
livello: applica
minuti: 60
luogo: base
concetti: grey atmosphere; optical depth; greenhouse effect; vertical temperature gradient; adiabatic gradient; emission level; convection; equilibrium temperature
fonti: J. F. Kasting, Runaway and moist greenhouse atmospheres and the evolution of Earth and Venus, Icarus, 1988; notebook of the climate of {{colonia}}; Book of the galaxy, chapter “Atmospheres, greenhouse effect and climate”, section “A model of the greenhouse effect”
c-gr: g/9.81
c-co2p: 100*co2
---

The base of sounding on the margin of the plain launches twelve atmospheric profiles per season, and this module compares their measurements with the two models that the chapter proposes.

## The model of a grey atmosphere {#grigia}

| Hypothesis | Content |
|---|---|
| absorption equal at all the infrared wavelengths | simplification |
| transparency to the radiation of the star | good approximation in the visible |
| purely radiative equilibrium | no convection |
| approximate solution | $T_s=T_{eq}(1+3\tau/4)^{1/4}$ |

The fourth row is the formula that the programme uses as a reference, and the third is the hypothesis that the low layers of the atmosphere violate on almost all the planets.

| Optical depth | Factor $(1+3\tau/4)^{1/4}$ | Surface temperature on {{pianeta}} |
|---|---|---|
| 0 | 1.000 | 217.2 kelvins |
| 0.207 | 1.0367 | 225.2 |
| 1 | 1.1502 | 249.8 |
| 2 | 1.2574 | 273.1 |
| 10 | 1.7075 | 370.8 |

The fourth row is the value that would take {{pianeta}} exactly to the point of fusion of the water, and it requires an optical depth ten times the present one.

## The calculation for {{pianeta}} {#conto}

| Quantity | Value |
|---|---|
| equilibrium temperature | {{Teq|2}} kelvins |
| surface temperature measured | {{T|2}} kelvins |
| ratio | 1.0368 |
| optical depth obtained | 0.207 |
| greenhouse effect | 7.99 degrees |

The fourth row follows from the inversion of the formula, and the value coincides with the one measured by the two radiometric methods within five per cent.

| Comparison | Optical depth | Greenhouse effect |
|---|---|---|
| {{pianeta}} | 0.207 | 7.99 degrees |
| Mars | about 0.1 | about 5 |
| Earth | 0.84 | 32.7 |
| Venus | almost 150 | over 500 |

The last row shows the growth as the fourth root of the optical depth for very opaque atmospheres, and the notebook of the climate reports it in order to frame the interval in which the model stays usable.

## The vertical gradient {#gradiente}

| Element | Content |
|---|---|
| dry adiabatic gradient | $g/c_p$ |
| specific heat of the carbon dioxide at constant pressure | 844 joules per kilogram and kelvin |
| gravity of {{pianeta}} | {{g|2}} metres per second squared |
| gradient calculated | 13.5 kelvins per kilometre |

The fourth row exceeds by a long way the terrestrial value of 9.8 kelvins per kilometre, because the gravity is greater and the specific heat of the carbon dioxide is lower than that of the air.

| Planet | Gravity | Specific heat | Dry adiabatic gradient |
|---|---|---|---|
| {{pianeta}} | {{g|2}} metres per second squared | 844 joules per kilogram and kelvin | 13.5 kelvins per kilometre |
| Earth | 9.81 | 1,005 | 9.8 |
| Mars | 3.72 | 844 | 4.4 |
| Venus | 8.87 | 1,180, at high pressure | 7.5 |

The four rows show that the gradient depends on the planet through two quantities alone, and the notebook of the climate records that neither of them concerns the quantity of greenhouse gas.

## The level of emission {#livello}

| Element | Content |
|---|---|
| the planet radiates towards space at the equilibrium temperature | for the overall balance |
| the radiation departs from the altitude at which the atmosphere becomes transparent | level of emission |
| the surface is hotter than that level | through the vertical gradient |
| greenhouse effect | product of the gradient by the altitude of the level |

The fourth row offers an alternative reading of the greenhouse effect, and on {{pianeta}} it gives 7.99 degrees with a level at 0.59 kilometres.

| Planet | Gradient | Altitude of the level of emission | Greenhouse effect |
|---|---|---|---|
| {{pianeta}} | 13.5 kelvins per kilometre | 0.59 kilometres | 7.99 degrees |
| Earth | 6.5 | 5.0 | 32.7 |
| Venus | 7.5 | about 65 | over 500 |

The second row shows the Earth with a smaller gradient and a level eight times higher, and the product of the two columns reproduces the greenhouse effect observed in all three cases.

::: figura libro-profilo
{"w":680,"h":285,"items":[{"t":"axes","o":[80,250],"x":[560,"temperature, K"],"y":[220,"altitude, km"],"sx":4.2,"sy":18,"xt":[[0,"200"],[20,"220"],[40,"240"],[60,"260"],[80,"280"],[100,"300"]],"yt":[[0,"0"],[2,"2"],[4,"4"],[6,"6"],[8,"8"],[10,"10"],[12,"12"]]},{"t":"plot","o":[80,250],"sx":4.2,"sy":18,"pts":[[88,0],[16.5,11]],"c":"force2","w":2.6},{"t":"plot","o":[80,250],"sx":4.2,"sy":18,"pts":[[91,0],[19.5,11]],"c":"force","w":2.2,"dash":true},{"t":"line","p":[80,158.6,311,158.6],"c":"muted","w":1,"dash":true},{"t":"circle","p":[311,158.6,5],"c":"force2"},{"t":"text","p":[92.6,150.6],"s":"emission level, 255 K","c":"force2","size":11,"a":"start"},{"t":"circle","p":[311,150.3,5],"c":"force"},{"t":"text","p":[321,142.3],"s":"more greenhouse gas: emission from higher up","c":"force","size":10,"a":"start"},{"t":"text","p":[411.8,241],"s":"288 K at the ground","c":"force2","size":10,"a":"end"},{"t":"text","p":[468.2,242],"s":"291 K","c":"force","size":10,"a":"start"}]}
---
Temperature profile of the troposphere with a lapse rate of $6.5$ K/km. The planet radiates into space like a body at $255$ K from the emission level, at about $5$ km. If an additional greenhouse gas raises the emission level, the temperature at that level stays $255$ K and the whole profile moves towards higher temperatures.
:::

## The two models compared {#confronto}

| Model | Quantity that it requires | Outcome on {{pianeta}} |
|---|---|---|
| grey atmosphere | optical depth | 225.2 kelvins, correct |
| level of emission | gradient and altitude of the level | 225.2 kelvins, correct |
| conceptual difference | the first is radiative, the second includes the convection | not applicable |

The third row is the reason why the two models coincide here: on {{pianeta}} the atmosphere is too rarefied to sustain vigorous convection, so the distinction loses importance.

| Quantity measured by the soundings | Value |
|---|---|
| mean gradient in the first two kilometres | 11.8 kelvins per kilometre |
| dry adiabatic gradient calculated | 13.5 |
| ratio | 0.874 |
| interpretation | convection present yet weak |

The last row is the conclusion that the notebook of the climate records: the gradient measured stays below the adiabatic one, so the convection intervenes without dominating, and this is coherent with an atmosphere of fifteen millibar.

## The profiles measured {#profili}

| Altitude | Pressure | Mean temperature of the twelve profiles |
|---|---|---|
| ground | 15.3 millibar | 225.2 kelvins |
| 1 kilometre | 13.6 | 213.6 |
| 2 | 12.1 | 201.6 |
| 5 | 8.5 | 172.4 |
| 10 | 4.7 | 148.2 |
| 20 | 1.4 | 131.5 |

The first three rows give the gradient of 11.8 kelvins per kilometre cited above, and from the fourth on the gradient is reduced progressively down to 1.7 kelvins per kilometre in the last stretch.

| Interval of altitude | Gradient measured | Ratio with the adiabatic one |
|---|---|---|
| from 0 to 2 kilometres | 11.8 kelvins per kilometre | 0.874 |
| 2 to 5 | 9.7 | 0.719 |
| 5 to 10 | 4.8 | 0.356 |
| 10 to 20 | 1.7 | 0.126 |

The last row describes an almost isothermal region, and the notebook of the climate identifies it with the local stratosphere, where the transport happens by radiation alone.

## Why the model works here {#funziona}

| Condition | On {{pianeta}} | On the Earth |
|---|---|---|
| grey atmosphere | approximated, one absorbing gas alone | badly, many bands and windows |
| radiative equilibrium in the low layers | almost, weak convection | no, dominant convection |
| absence of clouds | yes | no |
| absence of water vapour | yes | no |

The four rows show that {{pianeta}} satisfies all the hypotheses of the grey model much better than the Earth, and the notebook of the climate records it as the reason why the formula of Eddington works there with one parameter alone.

| Quantity | Prediction of the model | Measurement |
|---|---|---|
| surface temperature | 225.2 kelvins | 225.2 |
| temperature at 1 kilometre | 213.0 | 213.6 |
| temperature at 5 kilometres | 176.1 | 172.4 |
| altitude of the level of emission | 0.59 kilometres | 0.61 from the soundings |

The last row is the independent check, because the altitude of the level of emission is obtained from the transmittance measured profile by profile instead of from the formula.

## The limits of the grey model {#limiti}

| Limit | Content | Extent on {{pianeta}} |
|---|---|---|
| the real atmospheres absorb in bands separated by windows | yes | reduced, one absorbing gas alone |
| in the low layers the convection transports heat | yes | reduced, weak convection |
| the clouds change the albedo and hold the infrared | yes | null, no cloud |
| the absorption of the stellar radiation in the atmosphere | yes | reduced, rarefied atmosphere |

The four rows are all present on a planet with a dense atmosphere, and their attenuation on {{pianeta}} is what makes the model usable with one parameter alone.

| Planet | Error of the grey model on the surface temperature |
|---|---|
| {{pianeta}} | below one degree |
| Mars | about two degrees |
| Earth | over ten |
| Venus | usable as an order of magnitude alone |

The last row follows from the optical depth of almost a hundred and fifty, and the notebook of the climate records that for atmospheres so opaque the formula catches the course as the fourth root without reproducing the value.

::: figura libro-eddington
{"w":800,"h":290,"items":[{"t":"axes","o":[80,250],"x":[640,"optical depth τ"],"y":[225,"surface temperature, K"],"sx":120,"sy":0.27,"xt":[[0,"0.01"],[1,"0.1"],[2,"1"],[3,"10"],[4,"100"]],"yt":[[50,"200"],[250,"400"],[450,"600"],[650,"800"],[800,""]]},{"t":"plot","o":[80,250],"sx":120,"sy":0.27,"pts":[[0,77.0236852],[0.02,77.0435945],[0.04,77.0644364],[0.06,77.0862544],[0.08,77.1090939],[0.1,77.1330024],[0.12,77.1580296],[0.14,77.1842275],[0.16,77.2116503],[0.18,77.2403548],[0.2,77.2704005],[0.22,77.3018495],[0.24,77.3347666],[0.26,77.3692197],[0.28,77.4052798],[0.3,77.443021],[0.32,77.4825207],[0.34,77.5238599],[0.36,77.5671233],[0.38,77.6123991],[0.4,77.6597799],[0.42,77.7093619],[0.44,77.7612459],[0.46,77.8155372],[0.48,77.8723456],[0.5,77.9317858],[0.52,77.9939775],[0.54,78.0590457],[0.56,78.1271209],[0.58,78.198339],[0.6,78.2728422],[0.62,78.3507785],[0.64,78.4323024],[0.66,78.517575],[0.68,78.6067641],[0.7,78.7000448],[0.72,78.7975995],[0.74,78.8996183],[0.76,79.0062991],[0.78,79.117848],[0.8,79.2344797],[0.82,79.3564176],[0.84,79.4838941],[0.86,79.6171511],[0.88,79.7564401],[0.9,79.9020226],[0.92,80.0541703],[0.94,80.2131657],[0.96,80.3793019],[0.98,80.5528836],[1,80.7342266],[1.02,80.9236589],[1.04,81.1215205],[1.06,81.3281639],[1.08,81.5439541],[1.1,81.7692694],[1.12,82.0045014],[1.14,82.250055],[1.16,82.5063491],[1.18,82.7738167],[1.2,83.052905],[1.22,83.3440756],[1.24,83.647805],[1.26,83.9645842],[1.28,84.2949195],[1.3,84.6393319],[1.32,84.9983579],[1.34,85.3725489],[1.36,85.7624715],[1.38,86.1687077],[1.4,86.5918543],[1.42,87.0325232],[1.44,87.4913412],[1.46,87.9689493],[1.48,88.4660034],[1.5,88.983173],[1.52,89.5211414],[1.54,90.0806054],[1.56,90.6622741],[1.58,91.2668693],[1.6,91.8951242],[1.62,92.5477833],[1.64,93.225601],[1.66,93.9293418],[1.68,94.6597785],[1.7,95.4176921],[1.72,96.2038704],[1.74,97.0191073],[1.76,97.8642018],[1.78,98.7399566],[1.8,99.6471775],[1.82,100.5866718],[1.84,101.5592477],[1.86,102.5657126],[1.88,103.606872],[1.9,104.6835288],[1.92,105.7964813],[1.94,106.9465229],[1.96,108.13444],[1.98,109.3610115],[2,110.6270076],[2.02,111.9331883],[2.04,113.2803026],[2.06,114.6690878],[2.08,116.1002678],[2.1,117.5745529],[2.12,119.0926387],[2.14,120.6552054],[2.16,122.2629169],[2.18,123.9164206],[2.2,125.6163465],[2.22,127.3633073],[2.24,129.1578974],[2.26,131.0006933],[2.28,132.8922531],[2.3,134.8331164],[2.32,136.8238048],[2.34,138.8648214],[2.36,140.9566515],[2.38,143.0997627],[2.4,145.2946052],[2.42,147.5416127],[2.44,149.8412023],[2.46,152.1937754],[2.48,154.5997186],[2.5,157.0594039],[2.52,159.5731899],[2.54,162.1414222],[2.56,164.7644347],[2.58,167.44255],[2.6,170.1760808],[2.62,172.9653302],[2.64,175.8105932],[2.66,178.7121573],[2.68,181.6703035],[2.7,184.6853073],[2.72,187.7574398],[2.74,190.8869681],[2.76,194.0741567],[2.78,197.3192683],[2.8,200.6225646],[2.82,203.984307],[2.84,207.4047578],[2.86,210.8841806],[2.88,214.4228416],[2.9,218.0210097],[2.92,221.6789577],[2.94,225.3969627],[2.96,229.175307],[2.98,233.0142785],[3,236.9141715],[3.02,240.8752872],[3.04,244.8979338],[3.06,248.9824279],[3.08,253.129094],[3.1,257.3382657],[3.12,261.6102856],[3.14,265.9455059],[3.16,270.3442889],[3.18,274.8070069],[3.2,279.334043],[3.22,283.9257911],[3.24,288.5826561],[3.26,293.3050544],[3.28,298.093414],[3.3,302.9481747],[3.32,307.8697881],[3.34,312.8587183],[3.36,317.9154413],[3.38,323.040446],[3.4,328.2342336],[3.42,333.4973181],[3.44,338.8302263],[3.46,344.2334981],[3.48,349.7076861],[3.5,355.2533563],[3.52,360.8710877],[3.54,366.5614726],[3.56,372.3251167],[3.58,378.1626389],[3.6,384.0746717],[3.62,390.0618609],[3.64,396.124866],[3.66,402.26436],[3.68,408.4810295],[3.7,414.7755748],[3.72,421.1487098],[3.74,427.6011622],[3.76,434.1336736],[3.78,440.7469991],[3.8,447.4419081],[3.82,454.2191834],[3.84,461.0796221],[3.86,468.0240351],[3.88,475.0532475],[3.9,482.1680983],[3.92,489.3694406],[3.94,496.6581417],[3.96,504.0350831],[3.98,511.5011607],[4,519.0572846],[4.02,526.7043792],[4.04,534.4433833],[4.06,542.2752505],[4.08,550.2009487],[4.1,558.2214605],[4.12,566.337783],[4.14,574.5509285],[4.16,582.8619237],[4.18,591.2718106],[4.2,599.7816458],[4.22,608.3925015],[4.24,617.1054646],[4.26,625.9216375],[4.28,634.8421381],[4.3,643.8680994],[4.32,653.0006704],[4.34,662.2410154],[4.36,671.5903146],[4.38,681.0497643],[4.4,690.6205765],[4.42,700.3039795],[4.44,710.1012177],[4.46,720.0135521],[4.48,730.04226],[4.5,740.1886354]],"c":"force","w":2.4},{"t":"text","p":[626,50.1],"s":"Venus, 227 K","c":"force","size":10,"a":"start"},{"t":"plot","o":[80,250],"sx":120,"sy":0.27,"pts":[[0,105.4767861],[0.02,105.4991906],[0.04,105.5226446],[0.06,105.5471971],[0.08,105.5728991],[0.1,105.5998041],[0.12,105.627968],[0.14,105.6574493],[0.16,105.688309],[0.18,105.7206111],[0.2,105.7544225],[0.22,105.789813],[0.24,105.8268556],[0.26,105.8656268],[0.28,105.9062063],[0.3,105.9486776],[0.32,105.9931279],[0.34,106.0396482],[0.36,106.0883338],[0.38,106.1392841],[0.4,106.1926031],[0.42,106.2483993],[0.44,106.306786],[0.46,106.3678817],[0.48,106.4318099],[0.5,106.4986998],[0.52,106.5686861],[0.54,106.6419093],[0.56,106.7185164],[0.58,106.7986604],[0.6,106.8825012],[0.62,106.9702053],[0.64,107.0619467],[0.66,107.1579065],[0.68,107.2582738],[0.7,107.3632455],[0.72,107.4730268],[0.74,107.5878317],[0.76,107.7078829],[0.78,107.8334124],[0.8,107.9646616],[0.82,108.1018821],[0.84,108.2453354],[0.86,108.3952936],[0.88,108.5520398],[0.9,108.7158683],[0.92,108.8870849],[0.94,109.0660073],[0.96,109.2529655],[0.98,109.4483023],[1,109.6523733],[1.02,109.8655473],[1.04,110.0882071],[1.06,110.3207493],[1.08,110.5635847],[1.1,110.817139],[1.12,111.0818528],[1.14,111.3581819],[1.16,111.6465976],[1.18,111.9475872],[1.2,112.2616539],[1.22,112.5893172],[1.24,112.9311133],[1.26,113.2875948],[1.28,113.6593313],[1.3,114.0469093],[1.32,114.4509323],[1.34,114.872021],[1.36,115.3108131],[1.38,115.7679632],[1.4,116.2441432],[1.42,116.7400416],[1.44,117.2563636],[1.46,117.7938309],[1.48,118.3531812],[1.5,118.9351682],[1.52,119.5405608],[1.54,120.1701428],[1.56,120.8247127],[1.58,121.5050824],[1.6,122.2120771],[1.62,122.9465346],[1.64,123.7093039],[1.66,124.5012451],[1.68,125.3232282],[1.7,126.1761318],[1.72,127.0608427],[1.74,127.9782541],[1.76,128.929265],[1.78,129.9147791],[1.8,130.9357028],[1.82,131.9929449],[1.84,133.0874147],[1.86,134.2200208],[1.88,135.3916698],[1.9,136.603265],[1.92,137.855705],[1.94,139.1498823],[1.96,140.4866822],[1.98,141.8669812],[2,143.2916458],[2.02,144.7615314],[2.04,146.2774809],[2.06,147.8403238],[2.08,149.450875],[2.1,151.1099338],[2.12,152.8182828],[2.14,154.5766875],[2.16,156.385895],[2.18,158.2466339],[2.2,160.1596133],[2.22,162.1255223],[2.24,164.1450302],[2.26,166.2187855],[2.28,168.3474163],[2.3,170.53153],[2.32,172.7717133],[2.34,175.0685325],[2.36,177.4225337],[2.38,179.8342431],[2.4,182.3041674],[2.42,184.8327945],[2.44,187.4205939],[2.46,190.0680174],[2.48,192.7754998],[2.5,195.5434598],[2.52,198.372301],[2.54,201.2624124],[2.56,204.2141696],[2.58,207.2279358],[2.6,210.3040626],[2.62,213.4428914],[2.64,216.644754],[2.66,219.909974],[2.68,223.2388675],[2.7,226.6317448],[2.72,230.0889106],[2.74,233.6106658],[2.76,237.1973079],[2.78,240.8491325],[2.8,244.5664341],[2.82,248.349507],[2.84,252.1986462],[2.86,256.1141486],[2.88,260.0963134],[2.9,264.1454434],[2.92,268.2618456],[2.94,272.4458318],[2.96,276.6977197],[2.98,281.0178333],[3,285.4065037],[3.02,289.8640698],[3.04,294.3908787],[3.06,298.9872864],[3.08,303.6536583],[3.1,308.3903696],[3.12,313.1978059],[3.14,318.0763637],[3.16,323.0264504],[3.18,328.0484853],[3.2,333.1428993],[3.22,338.3101356],[3.24,343.5506501],[3.26,348.8649112],[3.28,354.2534006],[3.3,359.7166132],[3.32,365.2550573],[3.34,370.8692549],[3.36,376.559742],[3.38,382.3270686],[3.4,388.1717986],[3.42,394.0945107],[3.44,400.0957975],[3.46,406.1762666],[3.48,412.3365399],[3.5,418.5772544],[3.52,424.8990616],[3.54,431.302628],[3.56,437.7886353],[3.58,444.3577799],[3.6,451.0107735],[3.62,457.748343],[3.64,464.5712305],[3.66,471.4801933],[3.68,478.4760041],[3.7,485.5594509],[3.72,492.7313372],[3.74,499.9924818],[3.76,507.3437192],[3.78,514.7858993],[3.8,522.3198877],[3.82,529.9465656],[3.84,537.6668298],[3.86,545.4815929],[3.88,553.3917834],[3.9,561.3983454],[3.92,569.5022389],[3.94,577.7044401],[3.96,586.0059409],[3.98,594.4077493],[4,602.9108896],[4.02,611.516402],[4.04,620.2253431],[4.06,629.0387859],[4.08,637.9578196],[4.1,646.9835499],[4.12,656.1170992],[4.14,665.3596062],[4.16,674.7122266],[4.18,684.1761328],[4.2,693.7525141],[4.22,703.4425767],[4.24,713.247544],[4.26,723.1686565],[4.28,733.2071722],[4.3,743.3643661],[4.32,753.6415311],[4.34,764.0399776],[4.36,774.5610337],[4.38,785.2060454],[4.4,795.9763769],[4.42,806.8734103],[4.44,817.898546],[4.46,829.053203],[4.48,840.3388186],[4.5,851.7568492]],"c":"force2","w":2.4},{"t":"text","p":[626,20],"s":"Earth, 255 K","c":"force2","size":10,"a":"start"},{"t":"plot","o":[80,250],"sx":120,"sy":0.27,"pts":[[0,60.1922734],[0.02,60.2107066],[0.04,60.2300033],[0.06,60.2502037],[0.08,60.2713499],[0.1,60.2934859],[0.12,60.3166576],[0.14,60.3409132],[0.16,60.3663029],[0.18,60.3928793],[0.2,60.4206974],[0.22,60.4498147],[0.24,60.4802914],[0.26,60.5121902],[0.28,60.5455768],[0.3,60.5805198],[0.32,60.6170911],[0.34,60.6553654],[0.36,60.6954213],[0.38,60.7373404],[0.4,60.7812084],[0.42,60.8271144],[0.44,60.8751518],[0.46,60.9254179],[0.48,60.9780146],[0.5,61.0330479],[0.52,61.0906288],[0.54,61.1508729],[0.56,61.213901],[0.58,61.2798391],[0.6,61.3488186],[0.62,61.4209768],[0.64,61.4964565],[0.66,61.575407],[0.68,61.6579837],[0.7,61.7443486],[0.72,61.8346707],[0.74,61.9291259],[0.76,62.0278974],[0.78,62.1311761],[0.8,62.2391608],[0.82,62.3520583],[0.84,62.4700838],[0.86,62.5934612],[0.88,62.7224234],[0.9,62.8572124],[0.92,62.99808],[0.94,63.1452876],[0.96,63.2991065],[0.98,63.4598189],[1,63.6277173],[1.02,63.8031052],[1.04,63.9862975],[1.06,64.1776204],[1.08,64.3774121],[1.1,64.5860226],[1.12,64.8038146],[1.14,65.031163],[1.16,65.2684556],[1.18,65.5160933],[1.2,65.7744901],[1.22,66.0440735],[1.24,66.3252846],[1.26,66.618578],[1.28,66.9244223],[1.3,67.2433002],[1.32,67.5757082],[1.34,67.9221569],[1.36,68.2831709],[1.38,68.659289],[1.4,69.0510637],[1.42,69.4590617],[1.44,69.8838631],[1.46,70.3260616],[1.48,70.7862644],[1.5,71.2650913],[1.52,71.7631751],[1.54,72.2811607],[1.56,72.8197048],[1.58,73.3794756],[1.6,73.9611521],[1.62,74.5654233],[1.64,75.1929881],[1.66,75.8445539],[1.68,76.5208364],[1.7,77.2225587],[1.72,77.9504502],[1.74,78.7052459],[1.76,79.4876855],[1.78,80.2985123],[1.8,81.1384724],[1.82,82.0083131],[1.84,82.9087828],[1.86,83.8406289],[1.88,84.8045973],[1.9,85.8014313],[1.92,86.8318702],[1.94,87.8966483],[1.96,88.9964939],[1.98,90.1321281],[2,91.3042639],[2.02,92.513605],[2.04,93.7608451],[2.06,95.0466664],[2.08,96.3717395],[2.1,97.736722],[2.12,99.1422578],[2.14,100.5889766],[2.16,102.0774932],[2.18,103.608407],[2.2,105.1823014],[2.22,106.7997435],[2.24,108.4612837],[2.26,110.1674557],[2.28,111.9187762],[2.3,113.7157451],[2.32,115.5588449],[2.34,117.4485416],[2.36,119.3852846],[2.38,121.3695066],[2.4,123.4016248],[2.42,125.4820404],[2.44,127.6111396],[2.46,129.7892943],[2.48,132.0168622],[2.5,134.2941877],[2.52,136.621603],[2.54,138.999428],[2.56,141.4279717],[2.58,143.9075331],[2.6,146.4384013],[2.62,149.0208573],[2.64,151.6551741],[2.66,154.3416178],[2.68,157.0804487],[2.7,159.8719218],[2.72,162.716288],[2.74,165.6137948],[2.76,168.564687],[2.78,171.5692078],[2.8,174.6275995],[2.82,177.7401042],[2.84,180.9069646],[2.86,184.128425],[2.88,187.4047316],[2.9,190.7361334],[2.92,194.1228831],[2.94,197.5652373],[2.96,201.0634572],[2.98,204.6178095],[3,208.2285666],[3.02,211.8960073],[3.04,215.6204171],[3.06,219.402089],[3.08,223.2413236],[3.1,227.1384296],[3.12,231.0937243],[3.14,235.1075337],[3.16,239.1801934],[3.18,243.3120479],[3.2,247.503452],[3.22,251.7547704],[3.24,256.066378],[3.26,260.4386603],[3.28,264.8720135],[3.3,269.3668449],[3.32,273.9235726],[3.34,278.5426262],[3.36,283.2244466],[3.38,287.9694862],[3.4,292.7782092],[3.42,297.6510915],[3.44,302.5886208],[3.46,307.591297],[3.48,312.6596317],[3.5,317.7941489],[3.52,322.9953848],[3.54,328.2638877],[3.56,333.6002183],[3.58,339.0049499],[3.6,344.4786678],[3.62,350.0219701],[3.64,355.6354673],[3.66,361.3197826],[3.68,367.0755516],[3.7,372.9034228],[3.72,378.804057],[3.74,384.7781281],[3.76,390.8263227],[3.78,396.9493399],[3.8,403.1478919],[3.82,409.4227038],[3.84,415.7745133],[3.86,422.2040714],[3.88,428.7121418],[3.9,435.2995014],[3.92,441.9669401],[3.94,448.7152609],[3.96,455.54528],[3.98,462.4578267],[4,469.4537436],[4.02,476.5338868],[4.04,483.6991254],[4.06,490.9503423],[4.08,498.2884335],[4.1,505.7143089],[4.12,513.2288918],[4.14,520.8331191],[4.16,528.5279417],[4.18,536.3143242],[4.2,544.1932449],[4.22,552.1656964],[4.24,560.2326852],[4.26,568.3952319],[4.28,576.6543715],[4.3,585.011153],[4.32,593.4666401],[4.34,602.021911],[4.36,610.6780583],[4.38,619.4361895],[4.4,628.297427],[4.42,637.2629077],[4.44,646.3337841],[4.46,655.5112235],[4.48,664.7964084],[4.5,674.1905371]],"c":"force3","w":2.4},{"t":"text","p":[626,68],"s":"Mars, 210 K","c":"force3","size":10,"a":"start"},{"t":"circle","p":[310.7,212.7,5],"c":"force2"},{"t":"text","p":[302.7,204.7],"s":"Earth","c":"force2","size":11,"a":"end"},{"t":"circle","p":[580.4,91.5,5],"c":"force"},{"t":"text","p":[572.4,83.5],"s":"Venus","c":"force","size":11,"a":"end"}]}
---
Surface temperature in the grey atmosphere model, as a function of the infrared optical depth on a logarithmic scale, for the equilibrium temperatures of Venus, of the Earth and of Mars. The points indicate the Earth and Venus with the observed temperatures.
:::

## The local stratosphere {#stratosfera}

| Characteristic | Value on {{pianeta}} |
|---|---|
| altitude of the start | about 11 kilometres |
| gradient | 1.7 kelvins per kilometre |
| temperature | from 148 to 131 kelvins |
| mechanism of transport | radiation alone |

The fourth row distinguishes the stratosphere from the troposphere, and the notebook of the climate records that on {{pianeta}} the passage happens at an altitude much lower than the terrestrial one because the atmosphere is rarefied.

| Planet | Altitude of the tropopause | Pressure at that altitude |
|---|---|---|
| {{pianeta}} | 11 kilometres | 0.42 millibar |
| Earth | from 8 to 17 | from 100 to 250 |
| Mars | badly defined | not applicable |

The third row describes a case in which the distinction loses meaning, because the Martian atmosphere is almost entirely in radiative equilibrium, and {{pianeta}} is placed between the two cases.

## What the soundings measure {#sondaggi}

| Quantity recorded | Instrument on board the balloon | Uncertainty |
|---|---|---|
| pressure | capacitance barometer | 0.8 per cent |
| temperature | shielded thermistor | 0.4 kelvins |
| altitude | from the profile of pressure and from the hydrostatic law | 2 per cent |
| infrared transmittance | radiometer at two bands | 6 per cent |

The third row is not a direct measurement, and the notebook of the climate prescribes obtaining the altitude from the pressure instead of from the time of ascent, because the velocity of the balloon varies with the density.

| Derived quantity | From | Use |
|---|---|---|
| vertical gradient | temperatures at successive altitudes | comparison with the adiabatic one |
| altitude of the level of emission | cumulated transmittance | check of the model |
| total optical depth | transmittance at the summit | comparison with the inversion |
| scale of height | from the profile of pressure | 3.7 kilometres |

The last row follows from the ratio between the mean temperature and the product of the gravity by the molar mass, and the notebook of the climate compares it with the terrestrial 8.5 kilometres: the greater gravity and the heavier molecule reduce it by over a half.

## The radiative balance checked {#bilancio}

| Term | Value |
|---|---|
| stellar flux at the planet | {{S|0}} watts per square metre |
| fraction absorbed | 0.44 |
| flux absorbed, averaged over the sphere | 126.1 |
| flux emitted towards space, measured from orbit | 125 |
| discrepancy | 0.9 per cent |

The last row falls within the combined uncertainty of the two measurements, and the notebook of the climate reports it as the most direct check that the planet is in radiative equilibrium.

| Quantity | Value |
|---|---|
| maximum imbalance compatible with the measurements | 1.1 watts per square metre |
| variation of temperature implied in one local year | below 0.9 kelvins |
| effective thermal capacity of the surface and of the ice cap | 2.3×10⁸ joules per square metre and kelvin |

The last row is dominated by the ice, which stores heat without changing temperature until it melts, and the notebook of the climate records that this makes the local climate extremely slow to respond to any perturbation.

## Why the convection stays weak {#debole}

| Condition for the convection | On {{pianeta}} |
|---|---|
| radiative gradient higher than the adiabatic one | yes, in the low layers |
| density sufficient to transport heat | marginal, 0.036 kilograms per cubic metre at the ground |
| absence of stable stratification | yes, below the tropopause |
| temporal scale of the mixing | long, local days |

The second row is the condition that limits the process, because a rarefied mass of air transports little heat even while moving rapidly.

| Planet | Density at the ground | Fraction of the flux transported by convection |
|---|---|---|
| Earth | 1.22 kilograms per cubic metre | about 0.45 |
| {{pianeta}} | 0.036 | 0.13 |
| Mars | 0.020 | about 0.05 |

The second row places {{pianeta}} between the two cases, and the notebook of the climate records that the fraction transported follows the density at the ground roughly.

## The comparison with the hot planet {#confronto-caldo}

| Quantity | The planet inside the inner edge | {{pianeta}} |
|---|---|---|
| model adequate | at one layer | grey with optical depth |
| optical depth | 0.035 | 0.207 |
| emissivity in the one-layer model | 0.070 | 0.27 |
| greenhouse effect | 2.84 degrees | 7.99 |
| adiabatic gradient | 9.6 kelvins per kilometre | 13.5 |

The third row shows that the two models use different parameters for the same atmosphere, and the notebook of the climate records that the relation between emissivity and optical depth is worth $\varepsilon=1-e^{-\tau}$ for an isothermal layer alone.

| Quantity | Relation |
|---|---|
| from optical depth to emissivity of one layer | $\varepsilon=1-e^{-\tau}$ |
| for {{pianeta}} | 0.187 |
| value that reproduces the greenhouse effect in the one-layer model | 0.27 |
| reason for the difference | the atmosphere is not isothermal |

The last row is the reason why the programme prefers the grey model: it takes account of the variation of temperature with the altitude, which on {{pianeta}} is worth almost twelve kelvins per kilometre.

## Questions {#esercizi}

::: esercizio The local optical depth [base]
Obtain the optical depth of {{pianeta}} from the two temperatures.
>>> soluzione
From the ratio $225.16/217.17=1.0368$ one obtains $1+3\tau/4=1.0368^4=1.1554$, so $\tau=4(0.1554)/3=0.207$.
:::

::: esercizio The greater gradient [medio]
Why does the adiabatic gradient of {{pianeta}} exceed the terrestrial one by thirty-eight per cent?
>>> soluzione
Because it is worth $g/c_p$: the gravity is greater by sixteen per cent and the specific heat of the carbon dioxide is lower by sixteen per cent than that of the air, and the two effects multiply.
:::

::: esercizio Two models, one result [avanzato]
Why do the two models give the same surface temperature on {{pianeta}}?
>>> soluzione
Because they describe the same balance from two points of view. The grey model calculates by how much the infrared opacity raises the surface with respect to the equilibrium; the model of the level of emission observes that the planet radiates at the equilibrium temperature from a certain altitude, and that the surface is hotter through the vertical gradient. On a planet with vigorous convection the two diverge, because the real gradient stays well below the radiative one. On {{pianeta}}, with fifteen millibar of atmosphere, the convection is weak and the gradient measured stays at 87 per cent of the adiabatic one, so the two readings coincide.
:::

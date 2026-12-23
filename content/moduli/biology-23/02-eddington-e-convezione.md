---
id: m02
titolo: L'atmosfera grigia e il livello di emissione
sottotitolo: Dal modello di Eddington al gradiente verticale
tipo: capitolo
livello: applica
minuti: 60
luogo: base
concetti: atmosfera grigia; profondità ottica; effetto serra; gradiente termico verticale; gradiente adiabatico; livello di emissione; convezione; temperatura di equilibrio
fonti: J. F. Kasting, Runaway and moist greenhouse atmospheres and the evolution of Earth and Venus, Icarus, 1988; quaderno del clima di {{colonia}}; Libro della galassia, capitolo «Atmosfere, effetto serra e clima», sezione Un modello di effetto serra
c-gr: g/9.81
c-co2p: 100*co2
---

La base di sondaggio sul margine della piana lancia dodici profili atmosferici per stagione, e questo modulo confronta le loro misure con i due modelli che il capitolo propone.

## Il modello di atmosfera grigia {#grigia}

| Ipotesi | Contenuto |
|---|---|
| assorbimento uguale a tutte le lunghezze d'onda infrarosse | semplificazione |
| trasparenza alla radiazione della stella | approssimazione buona nel visibile |
| equilibrio puramente radiativo | nessuna convezione |
| soluzione approssimata | $T_s=T_{eq}(1+3\tau/4)^{1/4}$ |

La quarta riga è la formula che il programma usa come riferimento, e la terza è l'ipotesi che gli strati bassi dell'atmosfera violano su quasi tutti i pianeti.

| Profondità ottica | Fattore $(1+3\tau/4)^{1/4}$ | Temperatura superficiale su {{pianeta}} |
|---|---|---|
| 0 | 1,000 | 217,2 kelvin |
| 0,207 | 1,0367 | 225,2 |
| 1 | 1,1502 | 249,8 |
| 2 | 1,2574 | 273,1 |
| 10 | 1,7075 | 370,8 |

La quarta riga è il valore che porterebbe {{pianeta}} esattamente al punto di fusione dell'acqua, e richiede una profondità ottica dieci volte l'attuale.

## Il conto per {{pianeta}} {#conto}

| Grandezza | Valore |
|---|---|
| temperatura di equilibrio | {{Teq|2}} kelvin |
| temperatura superficiale misurata | {{T|2}} kelvin |
| rapporto | 1,0368 |
| profondità ottica ricavata | 0,207 |
| effetto serra | 7,99 gradi |

La quarta riga discende dall'inversione della formula, e il valore coincide con quello misurato dai due metodi radiometrici entro il cinque per cento.

| Confronto | Profondità ottica | Effetto serra |
|---|---|---|
| {{pianeta}} | 0,207 | 7,99 gradi |
| Marte | circa 0,1 | circa 5 |
| Terra | 0,84 | 32,7 |
| Venere | quasi 150 | oltre 500 |

L'ultima riga mostra la crescita come la radice quarta della profondità ottica per atmosfere molto opache, e il quaderno del clima la riporta per inquadrare l'intervallo in cui il modello resta utilizzabile.

## Il gradiente verticale {#gradiente}

| Elemento | Contenuto |
|---|---|
| gradiente adiabatico secco | $g/c_p$ |
| calore specifico dell'anidride carbonica a pressione costante | 844 joule per chilogrammo e kelvin |
| gravità di {{pianeta}} | {{g|2}} metri al secondo quadrato |
| gradiente calcolato | 13,5 kelvin al chilometro |

La quarta riga eccede di molto il valore terrestre di 9,8 kelvin al chilometro, perché la gravità è maggiore e il calore specifico dell'anidride carbonica è inferiore a quello dell'aria.

| Pianeta | Gravità | Calore specifico | Gradiente adiabatico secco |
|---|---|---|---|
| {{pianeta}} | {{g|2}} metri al secondo quadrato | 844 joule per chilogrammo e kelvin | 13,5 kelvin al chilometro |
| Terra | 9,81 | 1 005 | 9,8 |
| Marte | 3,72 | 844 | 4,4 |
| Venere | 8,87 | 1 180, ad alta pressione | 7,5 |

Le quattro righe mostrano che il gradiente dipende dal pianeta attraverso due grandezze soltanto, e il quaderno del clima annota che nessuna di esse riguarda la quantità di gas serra.

## Il livello di emissione {#livello}

| Elemento | Contenuto |
|---|---|
| il pianeta irraggia verso lo spazio alla temperatura di equilibrio | per il bilancio complessivo |
| la radiazione parte dalla quota in cui l'atmosfera diventa trasparente | livello di emissione |
| la superficie è più calda di quel livello | per il gradiente verticale |
| effetto serra | prodotto del gradiente per la quota del livello |

La quarta riga offre una lettura alternativa dell'effetto serra, e su {{pianeta}} dà 7,99 gradi con un livello a 0,59 chilometri.

| Pianeta | Gradiente | Quota del livello di emissione | Effetto serra |
|---|---|---|---|
| {{pianeta}} | 13,5 kelvin al chilometro | 0,59 chilometri | 7,99 gradi |
| Terra | 6,5 | 5,0 | 32,7 |
| Venere | 7,5 | circa 65 | oltre 500 |

La seconda riga mostra la Terra con un gradiente minore e un livello otto volte più alto, e il prodotto delle due colonne riproduce l'effetto serra osservato in tutti e tre i casi.

::: figura libro-profilo
{"w":680,"h":285,"items":[{"t":"axes","o":[80,250],"x":[560,"temperatura, K"],"y":[220,"quota, km"],"sx":4.2,"sy":18,"xt":[[0,"200"],[20,"220"],[40,"240"],[60,"260"],[80,"280"],[100,"300"]],"yt":[[0,"0"],[2,"2"],[4,"4"],[6,"6"],[8,"8"],[10,"10"],[12,"12"]]},{"t":"plot","o":[80,250],"sx":4.2,"sy":18,"pts":[[88.0,0],[16.5,11]],"c":"force2","w":2.6},{"t":"plot","o":[80,250],"sx":4.2,"sy":18,"pts":[[91.0,0],[19.5,11]],"c":"force","w":2.2,"dash":true},{"t":"line","p":[80.0,158.6,311.0,158.6],"c":"muted","w":1,"dash":true},{"t":"circle","p":[311.0,158.6,5],"c":"force2"},{"t":"text","p":[92.6,150.6],"s":"livello di emissione, 255 K","c":"force2","size":11,"a":"start"},{"t":"circle","p":[311.0,150.3,5],"c":"force"},{"t":"text","p":[321.0,142.3],"s":"più gas serra: emissione più in alto","c":"force","size":10,"a":"start"},{"t":"text","p":[411.8,241.0],"s":"288 K al suolo","c":"force2","size":10,"a":"end"},{"t":"text","p":[468.2,242],"s":"291 K","c":"force","size":10,"a":"start"}]}
---
Profilo di temperatura della troposfera con un gradiente di $6{,}5$ K/km. Il pianeta irraggia nello spazio come un corpo a $255$ K dal livello di emissione, a circa $5$ km. Se un gas serra in più alza il livello di emissione, la temperatura a quel livello resta $255$ K e l'intero profilo si sposta verso temperature più alte.
:::

## I due modelli a confronto {#confronto}

| Modello | Grandezza che richiede | Esito su {{pianeta}} |
|---|---|---|
| atmosfera grigia | profondità ottica | 225,2 kelvin, corretto |
| livello di emissione | gradiente e quota del livello | 225,2 kelvin, corretto |
| differenza concettuale | il primo è radiativo, il secondo include la convezione | non applicabile |

La terza riga è la ragione per cui i due modelli coincidono qui: su {{pianeta}} l'atmosfera è troppo rarefatta per sostenere convezione vigorosa, quindi la distinzione perde importanza.

| Grandezza misurata dai sondaggi | Valore |
|---|---|
| gradiente medio nei primi due chilometri | 11,8 kelvin al chilometro |
| gradiente adiabatico secco calcolato | 13,5 |
| rapporto | 0,874 |
| interpretazione | convezione presente ma debole |

L'ultima riga è la conclusione che il quaderno del clima registra: il gradiente misurato resta sotto l'adiabatico, quindi la convezione interviene senza dominare, e questo è coerente con un'atmosfera di quindici millibar.

## I profili misurati {#profili}

| Quota | Pressione | Temperatura media dei dodici profili |
|---|---|---|
| suolo | 15,3 millibar | 225,2 kelvin |
| 1 chilometro | 13,6 | 213,6 |
| 2 | 12,1 | 201,6 |
| 5 | 8,5 | 172,4 |
| 10 | 4,7 | 148,2 |
| 20 | 1,4 | 131,5 |

Le prime tre righe danno il gradiente di 11,8 kelvin al chilometro citato sopra, e dalla quarta in poi il gradiente si riduce progressivamente fino a 1,7 kelvin al chilometro nell'ultimo tratto.

| Intervallo di quota | Gradiente misurato | Rapporto con l'adiabatico |
|---|---|---|
| da 0 a 2 chilometri | 11,8 kelvin al chilometro | 0,874 |
| da 2 a 5 | 9,7 | 0,719 |
| da 5 a 10 | 4,8 | 0,356 |
| da 10 a 20 | 1,7 | 0,126 |

L'ultima riga descrive una regione quasi isoterma, e il quaderno del clima la identifica con la stratosfera locale, dove il trasporto avviene per sola radiazione.

## Perché il modello funziona qui {#funziona}

| Condizione | Su {{pianeta}} | Sulla Terra |
|---|---|---|
| atmosfera grigia | approssimata, un solo gas assorbente | male, molte bande e finestre |
| equilibrio radiativo negli strati bassi | quasi, convezione debole | no, convezione dominante |
| assenza di nubi | sì | no |
| assenza di vapore acqueo | sì | no |

Le quattro righe mostrano che {{pianeta}} soddisfa tutte le ipotesi del modello grigio molto meglio della Terra, e il quaderno del clima lo registra come il motivo per cui la formula di Eddington vi funziona con un solo parametro.

| Grandezza | Previsione del modello | Misura |
|---|---|---|
| temperatura superficiale | 225,2 kelvin | 225,2 |
| temperatura a 1 chilometro | 213,0 | 213,6 |
| temperatura a 5 chilometri | 176,1 | 172,4 |
| quota del livello di emissione | 0,59 chilometri | 0,61 dai sondaggi |

L'ultima riga è la verifica indipendente, perché la quota del livello di emissione si ricava dalla trasmittanza misurata profilo per profilo invece che dalla formula.

## I limiti del modello grigio {#limiti}

| Limite | Contenuto | Entità su {{pianeta}} |
|---|---|---|
| le atmosfere reali assorbono in bande separate da finestre | sì | ridotta, un solo gas assorbente |
| negli strati bassi la convezione trasporta calore | sì | ridotta, convezione debole |
| le nubi cambiano l'albedo e trattengono l'infrarosso | sì | nulla, nessuna nube |
| l'assorbimento della radiazione stellare in atmosfera | sì | ridotto, atmosfera rarefatta |

Le quattro righe sono tutte presenti su un pianeta con atmosfera densa, e la loro attenuazione su {{pianeta}} è ciò che rende il modello utilizzabile con un solo parametro.

| Pianeta | Errore del modello grigio sulla temperatura superficiale |
|---|---|
| {{pianeta}} | sotto un grado |
| Marte | circa due gradi |
| Terra | oltre dieci |
| Venere | utilizzabile solo come ordine di grandezza |

L'ultima riga discende dalla profondità ottica di quasi centocinquanta, e il quaderno del clima annota che per atmosfere così opache la formula coglie l'andamento come radice quarta senza riprodurre il valore.

::: figura libro-eddington
{"w":800,"h":290,"items":[{"t":"axes","o":[80,250],"x":[640,"profondità ottica τ"],"y":[225,"temperatura della superficie, K"],"sx":120,"sy":0.27,"xt":[[0,"0,01"],[1,"0,1"],[2,"1"],[3,"10"],[4,"100"]],"yt":[[50,"200"],[250,"400"],[450,"600"],[650,"800"],[800,""]]},{"t":"plot","o":[80,250],"sx":120,"sy":0.27,"pts":[[0.0,77.0236852],[0.02,77.0435945],[0.04,77.0644364],[0.06,77.0862544],[0.08,77.1090939],[0.1,77.1330024],[0.12,77.1580296],[0.14,77.1842275],[0.16,77.2116503],[0.18,77.2403548],[0.2,77.2704005],[0.22,77.3018495],[0.24,77.3347666],[0.26,77.3692197],[0.28,77.4052798],[0.3,77.443021],[0.32,77.4825207],[0.34,77.5238599],[0.36,77.5671233],[0.38,77.6123991],[0.4,77.6597799],[0.42,77.7093619],[0.44,77.7612459],[0.46,77.8155372],[0.48,77.8723456],[0.5,77.9317858],[0.52,77.9939775],[0.54,78.0590457],[0.56,78.1271209],[0.58,78.198339],[0.6,78.2728422],[0.62,78.3507785],[0.64,78.4323024],[0.66,78.517575],[0.68,78.6067641],[0.7,78.7000448],[0.72,78.7975995],[0.74,78.8996183],[0.76,79.0062991],[0.78,79.117848],[0.8,79.2344797],[0.82,79.3564176],[0.84,79.4838941],[0.86,79.6171511],[0.88,79.7564401],[0.9,79.9020226],[0.92,80.0541703],[0.94,80.2131657],[0.96,80.3793019],[0.98,80.5528836],[1.0,80.7342266],[1.02,80.9236589],[1.04,81.1215205],[1.06,81.3281639],[1.08,81.5439541],[1.1,81.7692694],[1.12,82.0045014],[1.14,82.250055],[1.16,82.5063491],[1.18,82.7738167],[1.2,83.052905],[1.22,83.3440756],[1.24,83.647805],[1.26,83.9645842],[1.28,84.2949195],[1.3,84.6393319],[1.32,84.9983579],[1.34,85.3725489],[1.36,85.7624715],[1.38,86.1687077],[1.4,86.5918543],[1.42,87.0325232],[1.44,87.4913412],[1.46,87.9689493],[1.48,88.4660034],[1.5,88.983173],[1.52,89.5211414],[1.54,90.0806054],[1.56,90.6622741],[1.58,91.2668693],[1.6,91.8951242],[1.62,92.5477833],[1.64,93.225601],[1.66,93.9293418],[1.68,94.6597785],[1.7,95.4176921],[1.72,96.2038704],[1.74,97.0191073],[1.76,97.8642018],[1.78,98.7399566],[1.8,99.6471775],[1.82,100.5866718],[1.84,101.5592477],[1.86,102.5657126],[1.88,103.606872],[1.9,104.6835288],[1.92,105.7964813],[1.94,106.9465229],[1.96,108.13444],[1.98,109.3610115],[2.0,110.6270076],[2.02,111.9331883],[2.04,113.2803026],[2.06,114.6690878],[2.08,116.1002678],[2.1,117.5745529],[2.12,119.0926387],[2.14,120.6552054],[2.16,122.2629169],[2.18,123.9164206],[2.2,125.6163465],[2.22,127.3633073],[2.24,129.1578974],[2.26,131.0006933],[2.28,132.8922531],[2.3,134.8331164],[2.32,136.8238048],[2.34,138.8648214],[2.36,140.9566515],[2.38,143.0997627],[2.4,145.2946052],[2.42,147.5416127],[2.44,149.8412023],[2.46,152.1937754],[2.48,154.5997186],[2.5,157.0594039],[2.52,159.5731899],[2.54,162.1414222],[2.56,164.7644347],[2.58,167.44255],[2.6,170.1760808],[2.62,172.9653302],[2.64,175.8105932],[2.66,178.7121573],[2.68,181.6703035],[2.7,184.6853073],[2.72,187.7574398],[2.74,190.8869681],[2.76,194.0741567],[2.78,197.3192683],[2.8,200.6225646],[2.82,203.984307],[2.84,207.4047578],[2.86,210.8841806],[2.88,214.4228416],[2.9,218.0210097],[2.92,221.6789577],[2.94,225.3969627],[2.96,229.175307],[2.98,233.0142785],[3.0,236.9141715],[3.02,240.8752872],[3.04,244.8979338],[3.06,248.9824279],[3.08,253.129094],[3.1,257.3382657],[3.12,261.6102856],[3.14,265.9455059],[3.16,270.3442889],[3.18,274.8070069],[3.2,279.334043],[3.22,283.9257911],[3.24,288.5826561],[3.26,293.3050544],[3.28,298.093414],[3.3,302.9481747],[3.32,307.8697881],[3.34,312.8587183],[3.36,317.9154413],[3.38,323.040446],[3.4,328.2342336],[3.42,333.4973181],[3.44,338.8302263],[3.46,344.2334981],[3.48,349.7076861],[3.5,355.2533563],[3.52,360.8710877],[3.54,366.5614726],[3.56,372.3251167],[3.58,378.1626389],[3.6,384.0746717],[3.62,390.0618609],[3.64,396.124866],[3.66,402.26436],[3.68,408.4810295],[3.7,414.7755748],[3.72,421.1487098],[3.74,427.6011622],[3.76,434.1336736],[3.78,440.7469991],[3.8,447.4419081],[3.82,454.2191834],[3.84,461.0796221],[3.86,468.0240351],[3.88,475.0532475],[3.9,482.1680983],[3.92,489.3694406],[3.94,496.6581417],[3.96,504.0350831],[3.98,511.5011607],[4.0,519.0572846],[4.02,526.7043792],[4.04,534.4433833],[4.06,542.2752505],[4.08,550.2009487],[4.1,558.2214605],[4.12,566.337783],[4.14,574.5509285],[4.16,582.8619237],[4.18,591.2718106],[4.2,599.7816458],[4.22,608.3925015],[4.24,617.1054646],[4.26,625.9216375],[4.28,634.8421381],[4.3,643.8680994],[4.32,653.0006704],[4.34,662.2410154],[4.36,671.5903146],[4.38,681.0497643],[4.4,690.6205765],[4.42,700.3039795],[4.44,710.1012177],[4.46,720.0135521],[4.48,730.04226],[4.5,740.1886354]],"c":"force","w":2.4},{"t":"text","p":[626.0,50.1],"s":"Venere, 227 K","c":"force","size":10,"a":"start"},{"t":"plot","o":[80,250],"sx":120,"sy":0.27,"pts":[[0.0,105.4767861],[0.02,105.4991906],[0.04,105.5226446],[0.06,105.5471971],[0.08,105.5728991],[0.1,105.5998041],[0.12,105.627968],[0.14,105.6574493],[0.16,105.688309],[0.18,105.7206111],[0.2,105.7544225],[0.22,105.789813],[0.24,105.8268556],[0.26,105.8656268],[0.28,105.9062063],[0.3,105.9486776],[0.32,105.9931279],[0.34,106.0396482],[0.36,106.0883338],[0.38,106.1392841],[0.4,106.1926031],[0.42,106.2483993],[0.44,106.306786],[0.46,106.3678817],[0.48,106.4318099],[0.5,106.4986998],[0.52,106.5686861],[0.54,106.6419093],[0.56,106.7185164],[0.58,106.7986604],[0.6,106.8825012],[0.62,106.9702053],[0.64,107.0619467],[0.66,107.1579065],[0.68,107.2582738],[0.7,107.3632455],[0.72,107.4730268],[0.74,107.5878317],[0.76,107.7078829],[0.78,107.8334124],[0.8,107.9646616],[0.82,108.1018821],[0.84,108.2453354],[0.86,108.3952936],[0.88,108.5520398],[0.9,108.7158683],[0.92,108.8870849],[0.94,109.0660073],[0.96,109.2529655],[0.98,109.4483023],[1.0,109.6523733],[1.02,109.8655473],[1.04,110.0882071],[1.06,110.3207493],[1.08,110.5635847],[1.1,110.817139],[1.12,111.0818528],[1.14,111.3581819],[1.16,111.6465976],[1.18,111.9475872],[1.2,112.2616539],[1.22,112.5893172],[1.24,112.9311133],[1.26,113.2875948],[1.28,113.6593313],[1.3,114.0469093],[1.32,114.4509323],[1.34,114.872021],[1.36,115.3108131],[1.38,115.7679632],[1.4,116.2441432],[1.42,116.7400416],[1.44,117.2563636],[1.46,117.7938309],[1.48,118.3531812],[1.5,118.9351682],[1.52,119.5405608],[1.54,120.1701428],[1.56,120.8247127],[1.58,121.5050824],[1.6,122.2120771],[1.62,122.9465346],[1.64,123.7093039],[1.66,124.5012451],[1.68,125.3232282],[1.7,126.1761318],[1.72,127.0608427],[1.74,127.9782541],[1.76,128.929265],[1.78,129.9147791],[1.8,130.9357028],[1.82,131.9929449],[1.84,133.0874147],[1.86,134.2200208],[1.88,135.3916698],[1.9,136.603265],[1.92,137.855705],[1.94,139.1498823],[1.96,140.4866822],[1.98,141.8669812],[2.0,143.2916458],[2.02,144.7615314],[2.04,146.2774809],[2.06,147.8403238],[2.08,149.450875],[2.1,151.1099338],[2.12,152.8182828],[2.14,154.5766875],[2.16,156.385895],[2.18,158.2466339],[2.2,160.1596133],[2.22,162.1255223],[2.24,164.1450302],[2.26,166.2187855],[2.28,168.3474163],[2.3,170.53153],[2.32,172.7717133],[2.34,175.0685325],[2.36,177.4225337],[2.38,179.8342431],[2.4,182.3041674],[2.42,184.8327945],[2.44,187.4205939],[2.46,190.0680174],[2.48,192.7754998],[2.5,195.5434598],[2.52,198.372301],[2.54,201.2624124],[2.56,204.2141696],[2.58,207.2279358],[2.6,210.3040626],[2.62,213.4428914],[2.64,216.644754],[2.66,219.909974],[2.68,223.2388675],[2.7,226.6317448],[2.72,230.0889106],[2.74,233.6106658],[2.76,237.1973079],[2.78,240.8491325],[2.8,244.5664341],[2.82,248.349507],[2.84,252.1986462],[2.86,256.1141486],[2.88,260.0963134],[2.9,264.1454434],[2.92,268.2618456],[2.94,272.4458318],[2.96,276.6977197],[2.98,281.0178333],[3.0,285.4065037],[3.02,289.8640698],[3.04,294.3908787],[3.06,298.9872864],[3.08,303.6536583],[3.1,308.3903696],[3.12,313.1978059],[3.14,318.0763637],[3.16,323.0264504],[3.18,328.0484853],[3.2,333.1428993],[3.22,338.3101356],[3.24,343.5506501],[3.26,348.8649112],[3.28,354.2534006],[3.3,359.7166132],[3.32,365.2550573],[3.34,370.8692549],[3.36,376.559742],[3.38,382.3270686],[3.4,388.1717986],[3.42,394.0945107],[3.44,400.0957975],[3.46,406.1762666],[3.48,412.3365399],[3.5,418.5772544],[3.52,424.8990616],[3.54,431.302628],[3.56,437.7886353],[3.58,444.3577799],[3.6,451.0107735],[3.62,457.748343],[3.64,464.5712305],[3.66,471.4801933],[3.68,478.4760041],[3.7,485.5594509],[3.72,492.7313372],[3.74,499.9924818],[3.76,507.3437192],[3.78,514.7858993],[3.8,522.3198877],[3.82,529.9465656],[3.84,537.6668298],[3.86,545.4815929],[3.88,553.3917834],[3.9,561.3983454],[3.92,569.5022389],[3.94,577.7044401],[3.96,586.0059409],[3.98,594.4077493],[4.0,602.9108896],[4.02,611.516402],[4.04,620.2253431],[4.06,629.0387859],[4.08,637.9578196],[4.1,646.9835499],[4.12,656.1170992],[4.14,665.3596062],[4.16,674.7122266],[4.18,684.1761328],[4.2,693.7525141],[4.22,703.4425767],[4.24,713.247544],[4.26,723.1686565],[4.28,733.2071722],[4.3,743.3643661],[4.32,753.6415311],[4.34,764.0399776],[4.36,774.5610337],[4.38,785.2060454],[4.4,795.9763769],[4.42,806.8734103],[4.44,817.898546],[4.46,829.053203],[4.48,840.3388186],[4.5,851.7568492]],"c":"force2","w":2.4},{"t":"text","p":[626.0,20.0],"s":"Terra, 255 K","c":"force2","size":10,"a":"start"},{"t":"plot","o":[80,250],"sx":120,"sy":0.27,"pts":[[0.0,60.1922734],[0.02,60.2107066],[0.04,60.2300033],[0.06,60.2502037],[0.08,60.2713499],[0.1,60.2934859],[0.12,60.3166576],[0.14,60.3409132],[0.16,60.3663029],[0.18,60.3928793],[0.2,60.4206974],[0.22,60.4498147],[0.24,60.4802914],[0.26,60.5121902],[0.28,60.5455768],[0.3,60.5805198],[0.32,60.6170911],[0.34,60.6553654],[0.36,60.6954213],[0.38,60.7373404],[0.4,60.7812084],[0.42,60.8271144],[0.44,60.8751518],[0.46,60.9254179],[0.48,60.9780146],[0.5,61.0330479],[0.52,61.0906288],[0.54,61.1508729],[0.56,61.213901],[0.58,61.2798391],[0.6,61.3488186],[0.62,61.4209768],[0.64,61.4964565],[0.66,61.575407],[0.68,61.6579837],[0.7,61.7443486],[0.72,61.8346707],[0.74,61.9291259],[0.76,62.0278974],[0.78,62.1311761],[0.8,62.2391608],[0.82,62.3520583],[0.84,62.4700838],[0.86,62.5934612],[0.88,62.7224234],[0.9,62.8572124],[0.92,62.99808],[0.94,63.1452876],[0.96,63.2991065],[0.98,63.4598189],[1.0,63.6277173],[1.02,63.8031052],[1.04,63.9862975],[1.06,64.1776204],[1.08,64.3774121],[1.1,64.5860226],[1.12,64.8038146],[1.14,65.031163],[1.16,65.2684556],[1.18,65.5160933],[1.2,65.7744901],[1.22,66.0440735],[1.24,66.3252846],[1.26,66.618578],[1.28,66.9244223],[1.3,67.2433002],[1.32,67.5757082],[1.34,67.9221569],[1.36,68.2831709],[1.38,68.659289],[1.4,69.0510637],[1.42,69.4590617],[1.44,69.8838631],[1.46,70.3260616],[1.48,70.7862644],[1.5,71.2650913],[1.52,71.7631751],[1.54,72.2811607],[1.56,72.8197048],[1.58,73.3794756],[1.6,73.9611521],[1.62,74.5654233],[1.64,75.1929881],[1.66,75.8445539],[1.68,76.5208364],[1.7,77.2225587],[1.72,77.9504502],[1.74,78.7052459],[1.76,79.4876855],[1.78,80.2985123],[1.8,81.1384724],[1.82,82.0083131],[1.84,82.9087828],[1.86,83.8406289],[1.88,84.8045973],[1.9,85.8014313],[1.92,86.8318702],[1.94,87.8966483],[1.96,88.9964939],[1.98,90.1321281],[2.0,91.3042639],[2.02,92.513605],[2.04,93.7608451],[2.06,95.0466664],[2.08,96.3717395],[2.1,97.736722],[2.12,99.1422578],[2.14,100.5889766],[2.16,102.0774932],[2.18,103.608407],[2.2,105.1823014],[2.22,106.7997435],[2.24,108.4612837],[2.26,110.1674557],[2.28,111.9187762],[2.3,113.7157451],[2.32,115.5588449],[2.34,117.4485416],[2.36,119.3852846],[2.38,121.3695066],[2.4,123.4016248],[2.42,125.4820404],[2.44,127.6111396],[2.46,129.7892943],[2.48,132.0168622],[2.5,134.2941877],[2.52,136.621603],[2.54,138.999428],[2.56,141.4279717],[2.58,143.9075331],[2.6,146.4384013],[2.62,149.0208573],[2.64,151.6551741],[2.66,154.3416178],[2.68,157.0804487],[2.7,159.8719218],[2.72,162.716288],[2.74,165.6137948],[2.76,168.564687],[2.78,171.5692078],[2.8,174.6275995],[2.82,177.7401042],[2.84,180.9069646],[2.86,184.128425],[2.88,187.4047316],[2.9,190.7361334],[2.92,194.1228831],[2.94,197.5652373],[2.96,201.0634572],[2.98,204.6178095],[3.0,208.2285666],[3.02,211.8960073],[3.04,215.6204171],[3.06,219.402089],[3.08,223.2413236],[3.1,227.1384296],[3.12,231.0937243],[3.14,235.1075337],[3.16,239.1801934],[3.18,243.3120479],[3.2,247.503452],[3.22,251.7547704],[3.24,256.066378],[3.26,260.4386603],[3.28,264.8720135],[3.3,269.3668449],[3.32,273.9235726],[3.34,278.5426262],[3.36,283.2244466],[3.38,287.9694862],[3.4,292.7782092],[3.42,297.6510915],[3.44,302.5886208],[3.46,307.591297],[3.48,312.6596317],[3.5,317.7941489],[3.52,322.9953848],[3.54,328.2638877],[3.56,333.6002183],[3.58,339.0049499],[3.6,344.4786678],[3.62,350.0219701],[3.64,355.6354673],[3.66,361.3197826],[3.68,367.0755516],[3.7,372.9034228],[3.72,378.804057],[3.74,384.7781281],[3.76,390.8263227],[3.78,396.9493399],[3.8,403.1478919],[3.82,409.4227038],[3.84,415.7745133],[3.86,422.2040714],[3.88,428.7121418],[3.9,435.2995014],[3.92,441.9669401],[3.94,448.7152609],[3.96,455.54528],[3.98,462.4578267],[4.0,469.4537436],[4.02,476.5338868],[4.04,483.6991254],[4.06,490.9503423],[4.08,498.2884335],[4.1,505.7143089],[4.12,513.2288918],[4.14,520.8331191],[4.16,528.5279417],[4.18,536.3143242],[4.2,544.1932449],[4.22,552.1656964],[4.24,560.2326852],[4.26,568.3952319],[4.28,576.6543715],[4.3,585.011153],[4.32,593.4666401],[4.34,602.021911],[4.36,610.6780583],[4.38,619.4361895],[4.4,628.297427],[4.42,637.2629077],[4.44,646.3337841],[4.46,655.5112235],[4.48,664.7964084],[4.5,674.1905371]],"c":"force3","w":2.4},{"t":"text","p":[626.0,68.0],"s":"Marte, 210 K","c":"force3","size":10,"a":"start"},{"t":"circle","p":[310.7,212.7,5],"c":"force2"},{"t":"text","p":[302.7,204.7],"s":"Terra","c":"force2","size":11,"a":"end"},{"t":"circle","p":[580.4,91.5,5],"c":"force"},{"t":"text","p":[572.4,83.5],"s":"Venere","c":"force","size":11,"a":"end"}]}
---
Temperatura della superficie nel modello di atmosfera grigia, in funzione della profondità ottica infrarossa in scala logaritmica, per le temperature di equilibrio di Venere, della Terra e di Marte. I punti indicano la Terra e Venere con le temperature osservate.
:::

## La stratosfera locale {#stratosfera}

| Caratteristica | Valore su {{pianeta}} |
|---|---|
| quota di inizio | circa 11 chilometri |
| gradiente | 1,7 kelvin al chilometro |
| temperatura | da 148 a 131 kelvin |
| meccanismo di trasporto | sola radiazione |

La quarta riga distingue la stratosfera dalla troposfera, e il quaderno del clima annota che su {{pianeta}} il passaggio avviene a quota molto inferiore a quella terrestre perché l'atmosfera è rarefatta.

| Pianeta | Quota della tropopausa | Pressione a quella quota |
|---|---|---|
| {{pianeta}} | 11 chilometri | 0,42 millibar |
| Terra | da 8 a 17 | da 100 a 250 |
| Marte | mal definita | non applicabile |

La terza riga descrive un caso in cui la distinzione perde significato, perché l'atmosfera marziana è quasi interamente in equilibrio radiativo, e {{pianeta}} si colloca fra i due casi.

## Che cosa i sondaggi misurano {#sondaggi}

| Grandezza registrata | Strumento a bordo del pallone | Incertezza |
|---|---|---|
| pressione | barometro a capacità | 0,8 per cento |
| temperatura | termistore schermato | 0,4 kelvin |
| quota | dal profilo di pressione e dalla legge idrostatica | 2 per cento |
| trasmittanza infrarossa | radiometro a due bande | 6 per cento |

La terza riga non è una misura diretta, e il quaderno del clima prescrive di ricavare la quota dalla pressione invece che dal tempo di salita, perché la velocità del pallone varia con la densità.

| Grandezza derivata | Da | Uso |
|---|---|---|
| gradiente verticale | temperature a quote successive | confronto con l'adiabatico |
| quota del livello di emissione | trasmittanza cumulata | verifica del modello |
| profondità ottica totale | trasmittanza alla sommità | confronto con l'inversione |
| scala di altezza | dal profilo di pressione | 3,7 chilometri |

L'ultima riga discende dal rapporto fra la temperatura media e il prodotto della gravità per la massa molare, e il quaderno del clima la confronta con gli 8,5 chilometri terrestri: la gravità maggiore e la molecola più pesante la riducono di oltre la metà.

## Il bilancio radiativo verificato {#bilancio}

| Termine | Valore |
|---|---|
| flusso stellare al pianeta | {{S|0}} watt al metro quadrato |
| frazione assorbita | 0,44 |
| flusso assorbito, mediato sulla sfera | 126,1 |
| flusso emesso verso lo spazio, misurato dall'orbita | 125 |
| scarto | 0,9 per cento |

L'ultima riga rientra nell'incertezza combinata delle due misure, e il quaderno del clima la riporta come la verifica più diretta che il pianeta sia in equilibrio radiativo.

| Grandezza | Valore |
|---|---|
| squilibrio massimo compatibile con le misure | 1,1 watt al metro quadrato |
| variazione di temperatura implicata in un anno locale | sotto 0,9 kelvin |
| capacità termica efficace della superficie e della calotta | 2,3×10⁸ joule al metro quadrato e kelvin |

L'ultima riga è dominata dal ghiaccio, che immagazzina calore senza cambiare temperatura finché non fonde, e il quaderno del clima annota che questo rende il clima locale lentissimo a rispondere a qualunque perturbazione.

## Perché la convezione resta debole {#debole}

| Condizione per la convezione | Su {{pianeta}} |
|---|---|
| gradiente radiativo superiore all'adiabatico | sì, negli strati bassi |
| densità sufficiente a trasportare calore | marginale, 0,036 chilogrammi al metro cubo al suolo |
| assenza di stratificazione stabile | sì, sotto la tropopausa |
| scala temporale del rimescolamento | lunga, giorni locali |

La seconda riga è la condizione che limita il processo, perché una massa d'aria rarefatta trasporta poco calore anche muovendosi rapidamente.

| Pianeta | Densità al suolo | Frazione del flusso trasportata per convezione |
|---|---|---|
| Terra | 1,22 chilogrammi al metro cubo | circa 0,45 |
| {{pianeta}} | 0,036 | 0,13 |
| Marte | 0,020 | circa 0,05 |

La seconda riga colloca {{pianeta}} fra i due casi, e il quaderno del clima annota che la frazione trasportata segue grosso modo la densità al suolo.

## Il confronto con il pianeta caldo {#confronto-caldo}

| Grandezza | Il pianeta dentro il bordo interno | {{pianeta}} |
|---|---|---|
| modello adeguato | a uno strato | grigio con profondità ottica |
| profondità ottica | 0,035 | 0,207 |
| emissività nel modello a uno strato | 0,070 | 0,27 |
| effetto serra | 2,84 gradi | 7,99 |
| gradiente adiabatico | 9,6 kelvin al chilometro | 13,5 |

La terza riga mostra che i due modelli usano parametri diversi per la stessa atmosfera, e il quaderno del clima annota che la relazione fra emissività e profondità ottica vale $\varepsilon=1-e^{-\tau}$ soltanto per uno strato isotermo.

| Grandezza | Relazione |
|---|---|
| da profondità ottica a emissività di uno strato | $\varepsilon=1-e^{-\tau}$ |
| per {{pianeta}} | 0,187 |
| valore che riproduce l'effetto serra nel modello a uno strato | 0,27 |
| motivo della differenza | l'atmosfera non è isoterma |

L'ultima riga è la ragione per cui il programma preferisce il modello grigio: tiene conto della variazione di temperatura con la quota, che su {{pianeta}} vale quasi dodici kelvin al chilometro.

## Domande {#esercizi}

::: esercizio La profondità ottica locale [base]
Ricava la profondità ottica di {{pianeta}} dalle due temperature.
>>> soluzione
Dal rapporto $225{,}16/217{,}17=1{,}0368$ si ottiene $1+3\tau/4=1{,}0368^4=1{,}1554$, quindi $\tau=4(0{,}1554)/3=0{,}207$.
:::

::: esercizio Il gradiente maggiore [medio]
Perché il gradiente adiabatico di {{pianeta}} eccede quello terrestre del trentotto per cento?
>>> soluzione
Perché vale $g/c_p$: la gravità è maggiore del sedici per cento e il calore specifico dell'anidride carbonica è inferiore del sedici per cento a quello dell'aria, e i due effetti si moltiplicano.
:::

::: esercizio Due modelli, un risultato [avanzato]
Perché i due modelli danno la stessa temperatura superficiale su {{pianeta}}?
>>> soluzione
Perché descrivono lo stesso bilancio da due punti di vista. Il modello grigio calcola di quanto l'opacità infrarossa innalzi la superficie rispetto all'equilibrio; il modello del livello di emissione osserva che il pianeta irraggia alla temperatura di equilibrio da una certa quota, e che la superficie è più calda per il gradiente verticale. Su un pianeta con convezione vigorosa i due divergono, perché il gradiente reale resta ben sotto quello radiativo. Su {{pianeta}}, con quindici millibar di atmosfera, la convezione è debole e il gradiente misurato resta all'87 per cento dell'adiabatico, quindi le due letture coincidono.
:::

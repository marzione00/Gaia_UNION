---
id: m02
titolo: Energia chimica nel buio
sottotitolo: Donatori, accettori e il conto della metanogenesi fuori dallo standard
tipo: capitolo
livello: applica
minuti: 60
luogo: base
concetti: chemiosintesi; chemioautotrofi; donatore di elettroni; accettore di elettroni; metanogenesi; acetogenesi; energia di Gibbs in condizioni non standard; legge di Henry; soglia energetica minima; sintrofia
fonti: A. M. Shaw, Astrochemistry, §8.8; B. Schink, Microbiology and Molecular Biology Reviews 61, 262 (1997); Libro della galassia, capitolo «Sorgenti idrotermali e metabolismo primordiale», sezioni Energia chimica nel buio, La metanogenesi fuori dallo standard e Temperatura e favore termodinamico
c-gr: g/9.81
---

La base delle stazioni di {{pianeta}} ospita il laboratorio di geochimica, dove Gunnar Eliasson tiene appesa una sola curva: l'energia della metanogenesi in funzione della pressione di idrogeno.

Il modulo spiega come quella curva si costruisce e perché decide quali organismi vivono dove.

## Donatori e accettori {#donatori}

Ogni reazione che fornisce energia a un chemioautotrofo è un'ossidoriduzione.

Una sostanza, il **donatore di elettroni**, si ossida cedendo elettroni; un'altra, l'**accettore**, si riduce accettandoli.

La differenza fra i potenziali di riduzione stabilisce quanta energia la reazione può fornire:

$$\Delta G = -nF(E_{\text{accettore}} - E_{\text{donatore}}) ,$$

con la costante di Faraday pari a 96 485 coulomb per mole.

| Metabolismo | Donatore | Accettore | Richiede ossigeno |
|---|---|---|---|
| ossidazione dell'idrogeno | H₂ | O₂ | sì |
| ossidazione dei solfuri | H₂S | O₂ oppure nitrato | sì o quasi |
| ossidazione del ferro | Fe²⁺ | O₂ | sì |
| riduzione del solfato | H₂ | solfato | no |
| metanogenesi | H₂ | CO₂ | no |
| acetogenesi | H₂ | CO₂ | no |

Le ultime tre righe sono le sole possibili su un pianeta senza ossigeno libero, e fra queste la metanogenesi e l'acetogenesi usano i due gas che la geologia fornisce in abbondanza.

Il confronto quantitativo chiarisce perché i metanogeni vivano soltanto dove l'ossigeno manca.

A pH 7 i potenziali standard valgono circa meno 0,41 volt per la coppia dell'idrogeno, meno 0,24 per quella fra anidride carbonica e metano, più 0,82 per quella dell'ossigeno.

La metanogenesi trasferisce otto elettroni per molecola di metano:

$$\Delta G = -8 \times 96\,485 \times 0{,}17 = -131 \ \text{kJ/mol} .$$

Le stesse quattro molecole di idrogeno ossidate dall'ossigeno trasferiscono otto elettroni con una differenza di 1,23 volt, cioè circa meno 950 chilojoule per mole, più di sette volte tanto.

## La metanogenesi fuori dallo standard {#fuori}

La reazione dei metanogeni idrogenotrofi si scrive

$$\mathrm{CO_2} + 4\,\mathrm{H_2} \longrightarrow \mathrm{CH_4} + 2\,\mathrm{H_2O} ,$$

e con le energie di Gibbs standard di formazione dà meno 130,6 chilojoule per mole a venticinque gradi.

Il valore standard si riferisce a gas a un bar, condizione lontanissima da qualunque ambiente naturale, dove l'idrogeno è scarso.

Il quoziente di reazione si scrive con le pressioni parziali, e l'attività dell'acqua liquida vale uno:

$$Q = \frac{p_{\mathrm{CH_4}}}{p_{\mathrm{CO_2}} \, p_{\mathrm{H_2}}^4} .$$

Per un gas disciolto la pressione da usare è quella con cui la soluzione sarebbe in equilibrio, legata alla concentrazione dalla legge di Henry: a venticinque gradi un litro d'acqua in equilibrio con idrogeno a un bar ne contiene circa 0,78 millimoli.

::: legge Energia di Gibbs della metanogenesi
$$\Delta G = \Delta G^\circ + RT\ln 10 \, \log_{10}\frac{p_{\mathrm{CH_4}}}{p_{\mathrm{CO_2}}} - 4RT\ln 10 \, \log_{10} p_{\mathrm{H_2}}$$
A venticinque gradi il fattore $RT\ln 10$ vale 5,71 chilojoule per mole, quindi ogni riduzione di un fattore dieci dell'idrogeno rende l'energia meno negativa di 22,8 chilojoule per mole.
:::

La dipendenza dall'idrogeno è forte perché ne servono quattro molecole, quindi compare alla quarta potenza.

| pH₂ (bar) | ΔG (kJ/mol), con metano e anidride carbonica alla stessa pressione |
|---|---|
| 1 | −130,6 |
| 10⁻² | −85,0 |
| 10⁻³ | −62,1 |
| 10⁻⁴ | −39,3 |
| 10⁻⁵ | −16,5 |
| 10⁻⁶ | +6,4 |

La penultima riga è già sotto la soglia utile, e l'ultima mostra l'inversione: sotto circa due milionesimi di bar la reazione procede al contrario, e il metano tende a reagire con l'acqua producendo idrogeno e anidride carbonica.

::: figura libro-metanogenesi
{"w":760,"h":330,"items":[{"t":"axes","o":[90,300],"x":[620,"log₁₀ p(H₂/bar)"],"y":[275,"ΔG (kJ/mol)"],"sx":60,"sy":1.0,"xt":[[0,"-8"],[1,"-7"],[2,"-6"],[3,"-5"],[4,"-4"],[5,"-3"],[6,"-2"],[7,"-1"],[8,"0"]],"yt":[[0,"−180"],[40,"−140"],[80,"−100"],[120,"−60"],[160,"−20"],[200,"20"],[240,"60"]]},{"t":"line","p":[90,120.0,570,120.0],"c":"muted","w":1.2},{"t":"text","p":[576,124.0],"s":"0","c":"muted","size":11,"a":"start"},{"t":"line","p":[90,140.0,570,140.0],"c":"force","w":1.2,"dash":true},{"t":"text","p":[414.0,134.0],"s":"minimo per una cellula","c":"force","size":11,"a":"start"},{"t":"plot","o":[90,300],"sx":60,"sy":1.0,"pts":[[0.2,238.8859155],[0.3,236.6027117],[0.4,234.3195079],[0.5,232.0363041],[0.6,229.7531003],[0.7,227.4698965],[0.8,225.1866927],[0.9,222.9034889],[1.0,220.6202851],[1.1,218.3370813],[1.2,216.0538775],[1.3,213.7706737],[1.4,211.4874699],[1.5,209.2042661],[1.6,206.9210623],[1.7,204.6378585],[1.8,202.3546547],[1.9,200.0714509],[2.0,197.7882471],[2.1,195.5050433],[2.2,193.2218395],[2.3,190.9386357],[2.4,188.6554319],[2.5,186.3722281],[2.6,184.0890243],[2.7,181.8058205],[2.8,179.5226167],[2.9,177.2394129],[3.0,174.9562091],[3.1,172.6730053],[3.2,170.3898015],[3.3,168.1065977],[3.4,165.8233938],[3.5,163.54019],[3.6,161.2569862],[3.7,158.9737824],[3.8,156.6905786],[3.9,154.4073748],[4.0,152.124171],[4.1,149.8409672],[4.2,147.5577634],[4.3,145.2745596],[4.4,142.9913558],[4.5,140.708152],[4.6,138.4249482],[4.7,136.1417444],[4.8,133.8585406],[4.9,131.5753368],[5.0,129.292133],[5.1,127.0089292],[5.2,124.7257254],[5.3,122.4425216],[5.4,120.1593178],[5.5,117.876114],[5.6,115.5929102],[5.7,113.3097064],[5.8,111.0265026],[5.9,108.7432988],[6.0,106.460095],[6.1,104.1768912],[6.2,101.8936874],[6.3,99.6104836],[6.4,97.3272798],[6.5,95.044076],[6.6,92.7608722],[6.7,90.4776684],[6.8,88.1944646],[6.9,85.9112608],[7.0,83.628057],[7.1,81.3448532],[7.2,79.0616494],[7.3,76.7784456],[7.4,74.4952418],[7.5,72.212038],[7.6,69.9288342],[7.7,67.6456304],[7.8,65.3624266],[7.9,63.0792228],[8.0,60.796019]],"c":"force3","w":2.4},{"t":"text","p":[576.0,243.2],"s":"CH₄/CO₂ = 100","c":"force3","size":11,"a":"start"},{"t":"plot","o":[90,300],"sx":60,"sy":1.0,"pts":[[0.0,232.0363041],[0.1,229.7531003],[0.2,227.4698965],[0.3,225.1866927],[0.4,222.9034889],[0.5,220.6202851],[0.6,218.3370813],[0.7,216.0538775],[0.8,213.7706737],[0.9,211.4874699],[1.0,209.2042661],[1.1,206.9210623],[1.2,204.6378585],[1.3,202.3546547],[1.4,200.0714509],[1.5,197.7882471],[1.6,195.5050433],[1.7,193.2218395],[1.8,190.9386357],[1.9,188.6554319],[2.0,186.3722281],[2.1,184.0890243],[2.2,181.8058205],[2.3,179.5226167],[2.4,177.2394129],[2.5,174.9562091],[2.6,172.6730053],[2.7,170.3898015],[2.8,168.1065977],[2.9,165.8233938],[3.0,163.54019],[3.1,161.2569862],[3.2,158.9737824],[3.3,156.6905786],[3.4,154.4073748],[3.5,152.124171],[3.6,149.8409672],[3.7,147.5577634],[3.8,145.2745596],[3.9,142.9913558],[4.0,140.708152],[4.1,138.4249482],[4.2,136.1417444],[4.3,133.8585406],[4.4,131.5753368],[4.5,129.292133],[4.6,127.0089292],[4.7,124.7257254],[4.8,122.4425216],[4.9,120.1593178],[5.0,117.876114],[5.1,115.5929102],[5.2,113.3097064],[5.3,111.0265026],[5.4,108.7432988],[5.5,106.460095],[5.6,104.1768912],[5.7,101.8936874],[5.8,99.6104836],[5.9,97.3272798],[6.0,95.044076],[6.1,92.7608722],[6.2,90.4776684],[6.3,88.1944646],[6.4,85.9112608],[6.5,83.628057],[6.6,81.3448532],[6.7,79.0616494],[6.8,76.7784456],[6.9,74.4952418],[7.0,72.212038],[7.1,69.9288342],[7.2,67.6456304],[7.3,65.3624266],[7.4,63.0792228],[7.5,60.796019],[7.6,58.5128152],[7.7,56.2296114],[7.8,53.9464076],[7.9,51.6632038],[8.0,49.38]],"c":"force2","w":2.4},{"t":"text","p":[576.0,254.6],"s":"CH₄/CO₂ = 1","c":"force2","size":11,"a":"start"},{"t":"plot","o":[90,300],"sx":60,"sy":1.0,"pts":[[0.0,220.6202851],[0.1,218.3370813],[0.2,216.0538775],[0.3,213.7706737],[0.4,211.4874699],[0.5,209.2042661],[0.6,206.9210623],[0.7,204.6378585],[0.8,202.3546547],[0.9,200.0714509],[1.0,197.7882471],[1.1,195.5050433],[1.2,193.2218395],[1.3,190.9386357],[1.4,188.6554319],[1.5,186.3722281],[1.6,184.0890243],[1.7,181.8058205],[1.8,179.5226167],[1.9,177.2394129],[2.0,174.9562091],[2.1,172.6730053],[2.2,170.3898015],[2.3,168.1065977],[2.4,165.8233938],[2.5,163.54019],[2.6,161.2569862],[2.7,158.9737824],[2.8,156.6905786],[2.9,154.4073748],[3.0,152.124171],[3.1,149.8409672],[3.2,147.5577634],[3.3,145.2745596],[3.4,142.9913558],[3.5,140.708152],[3.6,138.4249482],[3.7,136.1417444],[3.8,133.8585406],[3.9,131.5753368],[4.0,129.292133],[4.1,127.0089292],[4.2,124.7257254],[4.3,122.4425216],[4.4,120.1593178],[4.5,117.876114],[4.6,115.5929102],[4.7,113.3097064],[4.8,111.0265026],[4.9,108.7432988],[5.0,106.460095],[5.1,104.1768912],[5.2,101.8936874],[5.3,99.6104836],[5.4,97.3272798],[5.5,95.044076],[5.6,92.7608722],[5.7,90.4776684],[5.8,88.1944646],[5.9,85.9112608],[6.0,83.628057],[6.1,81.3448532],[6.2,79.0616494],[6.3,76.7784456],[6.4,74.4952418],[6.5,72.212038],[6.6,69.9288342],[6.7,67.6456304],[6.8,65.3624266],[6.9,63.0792228],[7.0,60.796019],[7.1,58.5128152],[7.2,56.2296114],[7.3,53.9464076],[7.4,51.6632038],[7.5,49.38],[7.6,47.0967962],[7.7,44.8135924],[7.8,42.5303886],[7.9,40.2471848],[8.0,37.963981]],"c":"force4","w":2.4},{"t":"text","p":[576.0,266.0],"s":"CH₄/CO₂ = 0,01","c":"force4","size":11,"a":"start"},{"t":"circle","p":[330,159.3,5],"c":"force2"}]}
---
Energia di Gibbs della metanogenesi a $25\,^\circ\mathrm C$ in funzione della pressione di idrogeno, per tre rapporti fra le pressioni di metano e di diossido di carbonio. Ogni diminuzione di dieci volte dell'idrogeno alza la retta di circa $22{,}8\un{kJ/mol}$. La linea tratteggiata indica l'energia minima che, secondo le stime classiche, una cellula riesce a usare; il punto corrisponde a $10^{-4}\un{bar}$ di idrogeno, dove $\Delta G\simeq-39\un{kJ/mol}$.
:::

## La soglia energetica minima {#soglia}

Una reazione esoergonica è utile a una cellula solo se libera abbastanza energia da essere accoppiata alla sintesi dell'ATP.

Nelle cellule quella sintesi richiede fra cinquanta e settanta chilojoule per mole, e l'ATP sintasi usa il passaggio di tre o quattro protoni.

L'energia minima utilizzabile corrisponde quindi a un protone, cioè circa un terzo di quella necessaria per un ATP: Bernhard Schink, nel 1997, la stimò in circa venti chilojoule per mole, e in alcuni sedimenti sono stati osservati organismi attivi attorno a dieci.

Con metano e anidride carbonica alla stessa pressione, il limite di venti chilojoule per mole si raggiunge per

$$\log_{10} p_{\mathrm{H_2}} = \frac{-130{,}6 + 20}{22{,}83} = -4{,}84 ,$$

cioè una pressione di $1{,}4\times10^{-5}$ bar, corrispondente a una concentrazione disciolta di circa undici nanomoli per litro.

Nei sedimenti terrestri in cui prevale la metanogenesi l'idrogeno disciolto si mantiene proprio attorno a una decina di nanomoli per litro.

Dove c'è solfato, i batteri che lo riducono ricavano più energia da ogni molecola di idrogeno e lo abbassano a uno o due nanomoli per litro, sotto la soglia dei metanogeni.

La competizione per l'idrogeno è quindi una competizione termodinamica, e la vincono gli organismi che riescono a lavorare con la concentrazione più bassa.

## Le sintrofie {#sintrofie}

Il quoziente di reazione lavora per la cellula.

Il metano prodotto si allontana e l'anidride carbonica è spesso abbondante: entrambe le cose rendono il quoziente piccolo e aiutano la reazione.

Lo stesso principio permette ai metanogeni di aiutare altri organismi.

Un batterio che fermenta acidi grassi e libera idrogeno ricava energia solo se l'idrogeno resta scarsissimo; un metanogeno vicino, che lo consuma, rende possibile la sua reazione e ne ricava il proprio nutrimento.

Queste collaborazioni si chiamano **sintrofie**, e il registro dei camini ne riporta due misurate nei biofilm locali.

| Coppia sintrofica | Reazione del donatore | Soglia di idrogeno |
|---|---|---|
| fermentatore di propionato con metanogeno | propionato in acetato, anidride carbonica e idrogeno | sotto 10 Pa |
| ossidatore di acetato con metanogeno | acetato in anidride carbonica e idrogeno | sotto 1 Pa |

La seconda riga è notevole perché inverte il verso abituale: l'acetato, di solito prodotto, viene qui ossidato, e la reazione è possibile solo perché il metanogeno tiene l'idrogeno al di sotto di un pascal.

## L'effetto della temperatura {#temperatura}

La metanogenesi trasforma cinque molecole di gas in una di gas e due di liquido, quindi riduce molto l'entropia.

Con le entalpie e le entropie standard si trova meno 253,0 chilojoule per mole e meno 410,4 joule per mole e per kelvin.

Il termine entropico è positivo e cresce con la temperatura, quindi scaldare rende la reazione meno favorevole.

A cento gradi, trascurando la variazione dei due parametri con la temperatura:

$$\Delta G^\circ = -253{,}0 + 373{,}15 \times 0{,}4104 = -99{,}9 \ \text{kJ/mol} ,$$

e il valore si annulla attorno a

$$T = \frac{\Delta H^\circ}{\Delta S^\circ} = \frac{253\,000}{410{,}4} = 616 \ \text{K} ,$$

cioè 343 gradi.

Quando la pressione di idrogeno è bassa, i due effetti si sommano, perché anche il termine logaritmico cresce con la temperatura.

| pH₂ (bar) | Temperatura oltre cui la reazione smette di rendere |
|---|---|
| 1 | 343 °C |
| 10⁻² | 176 °C |
| 10⁻⁴ | 80 °C |

Un metanogeno ipertermofilo che vive a cento gradi ha bisogno di molto più idrogeno di uno dei sedimenti freddi, e lo trova soltanto vicino a fluidi ricchi di gas.

Il registro dei camini annota la conseguenza locale: nella zona di mescolamento del campo di Pagus Urtalha, dove il fluido è diluito cento volte, la metanogenesi rende ancora circa centoquindici chilojoule per mole, cioè quasi sei volte la soglia.

::: figura libro-temperatura
{"w":800,"h":300,"items":[{"t":"axes","o":[90,270],"x":[660,"temperatura (°C)"],"y":[250,"ΔG (kJ/mol)"],"sx":1.5,"sy":1.2,"xt":[[0,"0"],[50,"50"],[100,"100"],[150,"150"],[200,"200"],[250,"250"],[300,"300"],[350,"350"]],"yt":[[0,"−160"],[40,"−120"],[80,"−80"],[120,"−40"],[160,"0"],[200,"40"]]},{"t":"line","p":[90.0,78.0,615.0,78.0],"c":"muted","w":1.2},{"t":"plot","o":[90,270],"sx":1.5,"sy":1.2,"pts":[[0,19.1380285],[5,21.1899785],[10,23.2419285],[15,25.2938785],[20,27.3458285],[25,29.3977785],[30,31.4497285],[35,33.5016785],[40,35.5536285],[45,37.6055785],[50,39.6575285],[55,41.7094785],[60,43.7614285],[65,45.8133785],[70,47.8653285],[75,49.9172785],[80,51.9692285],[85,54.0211785],[90,56.0731285],[95,58.1250785],[100,60.1770285],[105,62.2289785],[110,64.2809285],[115,66.3328785],[120,68.3848285],[125,70.4367785],[130,72.4887285],[135,74.5406785],[140,76.5926285],[145,78.6445785],[150,80.6965285],[155,82.7484785],[160,84.8004285],[165,86.8523785],[170,88.9043285],[175,90.9562785],[180,93.0082285],[185,95.0601785],[190,97.1121285],[195,99.1640785],[200,101.2160285],[205,103.2679785],[210,105.3199285],[215,107.3718785],[220,109.4238285],[225,111.4757785],[230,113.5277285],[235,115.5796785],[240,117.6316285],[245,119.6835785],[250,121.7355285],[255,123.7874785],[260,125.8394285],[265,127.8913785],[270,129.9433285],[275,131.9952785],[280,134.0472285],[285,136.0991785],[290,138.1511285],[295,140.2030785],[300,142.2550285],[305,144.3069785],[310,146.3589285],[315,148.4108785],[320,150.4628285],[325,152.5147785],[330,154.5667285],[335,156.6186785],[340,158.6706285],[345,160.7225785],[350,162.7745285]],"c":"force3","w":2.4},{"t":"circle","p":[604.9,78.0,4],"c":"force3"},{"t":"text","p":[621.0,78.7],"s":"p(H₂) = 1 bar","c":"force3","size":11,"a":"start"},{"t":"plot","o":[90,270],"sx":1.5,"sy":1.2,"pts":[[0,60.973153],[5,63.7908933],[10,66.6086336],[15,69.4263739],[20,72.2441142],[25,75.0618545],[30,77.8795948],[35,80.6973351],[40,83.5150754],[45,86.3328157],[50,89.1505561],[55,91.9682964],[60,94.7860367],[65,97.603777],[70,100.4215173],[75,103.2392576],[80,106.0569979],[85,108.8747382],[90,111.6924785],[95,114.5102188],[100,117.3279591],[105,120.1456994],[110,122.9634397],[115,125.78118],[120,128.5989204],[125,131.4166607],[130,134.234401],[135,137.0521413],[140,139.8698816],[145,142.6876219],[150,145.5053622],[155,148.3231025],[160,151.1408428],[165,153.9585831],[170,156.7763234],[175,159.5940637],[180,162.411804],[185,165.2295444],[190,168.0472847],[195,170.865025],[200,173.6827653],[205,176.5005056],[210,179.3182459],[215,182.1359862],[220,184.9537265],[225,187.7714668],[230,190.5892071],[235,193.4069474],[240,196.2246877],[245,199.042428]],"c":"force2","w":2.4},{"t":"circle","p":[353.6,78.0,4],"c":"force2"},{"t":"text","p":[463.5,35.1],"s":"p(H₂) = 10⁻² bar","c":"force2","size":11,"a":"start"},{"t":"plot","o":[90,270],"sx":1.5,"sy":1.2,"pts":[[0,102.8082775],[5,106.3918081],[10,109.9753387],[15,113.5588693],[20,117.1423999],[25,120.7259305],[30,124.3094612],[35,127.8929918],[40,131.4765224],[45,135.060053],[50,138.6435836],[55,142.2271142],[60,145.8106448],[65,149.3941755],[70,152.9777061],[75,156.5612367],[80,160.1447673],[85,163.7282979],[90,167.3118285],[95,170.8953591],[100,174.4788898],[105,178.0624204],[110,181.645951],[115,185.2294816],[120,188.8130122],[125,192.3965428],[130,195.9800734],[135,199.5636041]],"c":"force","w":2.4},{"t":"circle","p":[209.7,78.0,4],"c":"force"},{"t":"text","p":[298.5,34.5],"s":"p(H₂) = 10⁻⁴ bar","c":"force","size":11,"a":"start"}]}
---
Energia di Gibbs della metanogenesi in funzione della temperatura, con metano e diossido di carbonio alla stessa pressione e tre pressioni di idrogeno, nell'approssimazione di entalpia ed entropia costanti. I punti indicano le temperature oltre le quali la reazione smette di fornire energia: circa $343$, $176$ e $80\,^\circ\mathrm C$.
:::

## Dalla concentrazione alla pressione {#henry}

Il passaggio che le classi sbagliano più spesso riguarda l'uso della legge di Henry.

Le misure sul campo danno concentrazioni disciolte, in millimoli per chilogrammo di fluido; il quoziente di reazione richiede pressioni parziali in bar.

::: legge Legge di Henry
$$c = k_H \, p$$
dove $k_H$ è la costante di Henry del gas nel solvente, dipendente dalla temperatura.
:::

| Gas | kH a 25 °C (mmol/(L·bar)) | kH a 60 °C | kH a 90 °C |
|---|---|---|---|
| idrogeno | 0,78 | 0,71 | 0,70 |
| metano | 1,4 | 0,88 | 0,74 |
| anidride carbonica | 34 | 15 | 9,4 |

La riga dell'anidride carbonica mostra la dipendenza più forte: la sua solubilità cala di un fattore tre e mezzo fra venticinque e novanta gradi, mentre quella dell'idrogeno resta quasi costante.

Per i fluidi del campo di Pagus Urtalha, a 54 gradi, il calcolo dà:

| Specie | Concentrazione misurata (mmol/kg) | Pressione parziale (bar) |
|---|---|---|
| idrogeno | 6,1 | 8,4 |
| metano | 1,3 | 1,4 |
| anidride carbonica | 0,42 | 0,025 |

La pressione parziale dell'idrogeno supera gli otto bar, un valore enorme rispetto alle pressioni dei sedimenti, e questo spiega l'energia disponibile calcolata nella sezione precedente.

Il quoziente di reazione vale

$$Q = \frac{1{,}4}{0{,}025 \times 8{,}4^4} = 1{,}1\times10^{-2} ,$$

e il termine logaritmico, a 327 kelvin,

$$RT\ln Q = 8{,}314\times10^{-3} \times 327 \times \ln(1{,}1\times10^{-2}) = -12{,}2 \ \text{kJ/mol} .$$

Sommato al valore standard alla stessa temperatura, meno 118,8 chilojoule per mole, dà meno 131 chilojoule per mole.

Il valore è maggiore di quello riportato nella sezione precedente, centoquindici chilojoule per mole, perché quel numero si riferisce alla zona di mescolamento, dove il fluido si diluisce con l'acqua di mare e la pressione di idrogeno scende di due ordini di grandezza.

Il registro dei camini annota la lezione: l'energia disponibile dipende da dove si misura, e un valore riferito alla bocca del camino sovrastima quello che un organismo trova nel poro dove vive.

## Domande {#esercizi}

::: esercizio L'effetto di un fattore dieci [base]
Di quanto cambia l'energia della metanogenesi se la pressione di idrogeno scende di un fattore cento, a 25 gradi?
>>> soluzione
Due fattori dieci, quindi $2 \times 22{,}8 = 45{,}6$ chilojoule per mole in meno di favore.
:::

::: esercizio La soglia dei solfato-riduttori [medio]
Perché i riduttori del solfato escludono i metanogeni dove il solfato è abbondante?
>>> soluzione
Perché ricavano più energia da ogni molecola di idrogeno, quindi restano attivi a concentrazioni più basse e abbassano l'idrogeno disciolto a uno o due nanomoli per litro, sotto la soglia che i metanogeni richiedono.
:::

::: esercizio Temperatura e idrogeno insieme [avanzato]
Un metanogeno vive a 90 gradi con idrogeno a 10⁻³ bar. La reazione gli rende abbastanza?
>>> soluzione
Il termine entalpico ed entropico a 363 kelvin dà $-253{,}0 + 363 \times 0{,}4104 = -104{,}0$ chilojoule per mole. Il termine logaritmico vale $-4RT\ln 10 \log_{10}(10^{-3}) = 12 \times 8{,}314\times10^{-3} \times 363 \times 2{,}303 = 83{,}4$ chilojoule per mole, quindi l'energia complessiva vale meno 20,6 chilojoule per mole.
:::

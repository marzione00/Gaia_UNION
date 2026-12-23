---
id: m09
titolo: Da dove viene la formula dell'età
sottotitolo: Dal decadimento esponenziale all'equazione dell'isocrona
tipo: dimostrazione
livello: approfondisci
minuti: 55
luogo: raro:travertino
concetti: decadimento radioattivo; costante di decadimento; tempo di dimezzamento; nuclide padre; nuclide figlio; isocrona; rapporto isotopico
fonti: G. Faure, T. M. Mensing, Isotopes: Principles and Applications, 3ª ed., capitolo 4; Libro della galassia, capitolo «Le prime tracce della vita e il tempo geologico», sezione Il metodo dell'isocrona
c-gr: g/9.81
---

La terrazza di travertino presso la sorgente principale offre le superfici piane su cui il programma scrive le derivazioni durante i rilievi, e questa è la prima del quaderno.

## L'equazione di partenza {#partenza}

Il numero di decadimenti nell'unità di tempo è proporzionale al numero di nuclei padre presenti:

$$\frac{\mathrm dP}{\mathrm dt}=-\lambda P$$

| Elemento | Significato |
|---|---|
| $P$ | numero di nuclei padre |
| $\lambda$ | costante di decadimento |
| segno negativo | il padre diminuisce |

La proporzionalità della prima riga è l'unica ipotesi fisica della derivazione, e discende dall'indipendenza del decadimento di ciascun nucleo da quello degli altri.

| Passaggio | Risultato |
|---|---|
| separazione delle variabili | $\mathrm dP/P=-\lambda\,\mathrm dt$ |
| integrazione | $\ln P=-\lambda t+\text{costante}$ |
| condizione iniziale $P(0)=P_0$ | $P(t)=P_0\mathrm e^{-\lambda t}$ |

La terza riga è la legge del decadimento, e da essa discende tutto il resto per sostituzione.

## Il tempo di dimezzamento {#dimezzamento}

Imponendo $P=P_0/2$ si ottiene

$$t_{1/2}=\frac{\ln 2}{\lambda}$$

| Grandezza | Relazione |
|---|---|
| $\lambda$ grande | dimezzamento breve |
| $\lambda$ piccolo | dimezzamento lungo |
| prodotto $\lambda\,t_{1/2}$ | costante, pari a $\ln 2$ |

La terza riga è la relazione che consente di passare da una grandezza all'altra, e le tabelle riportano l'una o l'altra a seconda dell'uso.

## Dall'accumulo del figlio all'età {#eta}

Ogni nucleo padre decaduto produce un nucleo figlio, quindi

$$D=P_0-P=P\left(\mathrm e^{\lambda t}-1\right)$$

| Passaggio | Risultato |
|---|---|
| sostituzione di $P_0=P\mathrm e^{\lambda t}$ | $D=P(\mathrm e^{\lambda t}-1)$ |
| divisione per $P$ | $D/P=\mathrm e^{\lambda t}-1$ |
| logaritmo | $t=\frac1\lambda\ln(1+D/P)$ |
| in funzione del dimezzamento | $t=\frac{t_{1/2}}{\ln 2}\ln(1+D/P)$ |

La seconda riga mostra perché si misuri un rapporto invece di quantità assolute: il numero di atomi del campione si semplifica, quindi la massa prelevata non entra nel risultato.

::: figura libro-decadimento
{"w":860,"h":290,"items":[{"t":"axes","o":[80,250],"x":[760,"tempo, in tempi di dimezzamento"],"y":[240,"frazione dei nuclei"],"sx":100,"sy":200,"xt":[[0,"0"],[1,"1"],[2,"2"],[3,"3"],[4,"4"],[5,"5"]],"yt":[[0,"0"],[0.25,"0,25"],[0.5,"0,50"],[0.75,"0,75"],[1,"1"]]},{"t":"plot","o":[80,250],"sx":100,"sy":200,"pts":[[0.0,1.0],[0.02,0.9862327],[0.04,0.9726549],[0.06,0.9592641],[0.08,0.9460576],[0.1,0.933033],[0.12,0.9201877],[0.14,0.9075192],[0.16,0.8950251],[0.18,0.882703],[0.2,0.8705506],[0.22,0.8585654],[0.24,0.8467453],[0.26,0.8350879],[0.28,0.823591],[0.3,0.8122524],[0.32,0.8010699],[0.34,0.7900413],[0.36,0.7791646],[0.38,0.7684376],[0.4,0.7578583],[0.42,0.7474246],[0.44,0.7371346],[0.46,0.7269863],[0.48,0.7169776],[0.5,0.7071068],[0.52,0.6973718],[0.54,0.6877709],[0.56,0.6783022],[0.58,0.6689638],[0.6,0.659754],[0.62,0.6506709],[0.64,0.6417129],[0.66,0.6328783],[0.68,0.6241653],[0.7,0.6155722],[0.72,0.6070974],[0.74,0.5987394],[0.76,0.5904963],[0.78,0.5823668],[0.8,0.5743492],[0.82,0.5664419],[0.84,0.5586436],[0.86,0.5509526],[0.88,0.5433674],[0.9,0.5358867],[0.92,0.528509],[0.94,0.5212329],[0.96,0.5140569],[0.98,0.5069797],[1.0,0.5],[1.02,0.4931164],[1.04,0.4863275],[1.06,0.4796321],[1.08,0.4730288],[1.1,0.4665165],[1.12,0.4600938],[1.14,0.4537596],[1.16,0.4475125],[1.18,0.4413515],[1.2,0.4352753],[1.22,0.4292827],[1.24,0.4233727],[1.26,0.417544],[1.28,0.4117955],[1.3,0.4061262],[1.32,0.4005349],[1.34,0.3950207],[1.36,0.3895823],[1.38,0.3842188],[1.4,0.3789291],[1.42,0.3737123],[1.44,0.3685673],[1.46,0.3634931],[1.48,0.3584888],[1.5,0.3535534],[1.52,0.3486859],[1.54,0.3438855],[1.56,0.3391511],[1.58,0.3344819],[1.6,0.329877],[1.62,0.3253355],[1.64,0.3208565],[1.66,0.3164391],[1.68,0.3120826],[1.7,0.3077861],[1.72,0.3035487],[1.74,0.2993697],[1.76,0.2952482],[1.78,0.2911834],[1.8,0.2871746],[1.82,0.283221],[1.84,0.2793218],[1.86,0.2754763],[1.88,0.2716837],[1.9,0.2679434],[1.92,0.2642545],[1.94,0.2606164],[1.96,0.2570285],[1.98,0.2534899],[2.0,0.25],[2.02,0.2465582],[2.04,0.2431637],[2.06,0.239816],[2.08,0.2365144],[2.1,0.2332582],[2.12,0.2300469],[2.14,0.2268798],[2.16,0.2237563],[2.18,0.2206757],[2.2,0.2176376],[2.22,0.2146414],[2.24,0.2116863],[2.26,0.208772],[2.28,0.2058978],[2.3,0.2030631],[2.32,0.2002675],[2.34,0.1975103],[2.36,0.1947911],[2.38,0.1921094],[2.4,0.1894646],[2.42,0.1868562],[2.44,0.1842837],[2.46,0.1817466],[2.48,0.1792444],[2.5,0.1767767],[2.52,0.174343],[2.54,0.1719427],[2.56,0.1695755],[2.58,0.1672409],[2.6,0.1649385],[2.62,0.1626677],[2.64,0.1604282],[2.66,0.1582196],[2.68,0.1560413],[2.7,0.1538931],[2.72,0.1517744],[2.74,0.1496848],[2.76,0.1476241],[2.78,0.1455917],[2.8,0.1435873],[2.82,0.1416105],[2.84,0.1396609],[2.86,0.1377381],[2.88,0.1358419],[2.9,0.1339717],[2.92,0.1321273],[2.94,0.1303082],[2.96,0.1285142],[2.98,0.1267449],[3.0,0.125],[3.02,0.1232791],[3.04,0.1215819],[3.06,0.119908],[3.08,0.1182572],[3.1,0.1166291],[3.12,0.1150235],[3.14,0.1134399],[3.16,0.1118781],[3.18,0.1103379],[3.2,0.1088188],[3.22,0.1073207],[3.24,0.1058432],[3.26,0.104386],[3.28,0.1029489],[3.3,0.1015315],[3.32,0.1001337],[3.34,0.0987552],[3.36,0.0973956],[3.38,0.0960547],[3.4,0.0947323],[3.42,0.0934281],[3.44,0.0921418],[3.46,0.0908733],[3.48,0.0896222],[3.5,0.0883883],[3.52,0.0871715],[3.54,0.0859714],[3.56,0.0847878],[3.58,0.0836205],[3.6,0.0824692],[3.62,0.0813339],[3.64,0.0802141],[3.66,0.0791098],[3.68,0.0780207],[3.7,0.0769465],[3.72,0.0758872],[3.74,0.0748424],[3.76,0.073812],[3.78,0.0727958],[3.8,0.0717936],[3.82,0.0708052],[3.84,0.0698304],[3.86,0.0688691],[3.88,0.0679209],[3.9,0.0669858],[3.92,0.0660636],[3.94,0.0651541],[3.96,0.0642571],[3.98,0.0633725],[4.0,0.0625],[4.02,0.0616395],[4.04,0.0607909],[4.06,0.059954],[4.08,0.0591286],[4.1,0.0583146],[4.12,0.0575117],[4.14,0.0567199],[4.16,0.0559391],[4.18,0.0551689],[4.2,0.0544094],[4.22,0.0536603],[4.24,0.0529216],[4.26,0.052193],[4.28,0.0514744],[4.3,0.0507658],[4.32,0.0500669],[4.34,0.0493776],[4.36,0.0486978],[4.38,0.0480273],[4.4,0.0473661],[4.42,0.046714],[4.44,0.0460709],[4.46,0.0454366],[4.48,0.0448111],[4.5,0.0441942],[4.52,0.0435857],[4.54,0.0429857],[4.56,0.0423939],[4.58,0.0418102],[4.6,0.0412346],[4.62,0.0406669],[4.64,0.0401071],[4.66,0.0395549],[4.68,0.0390103],[4.7,0.0384733],[4.72,0.0379436],[4.74,0.0374212],[4.76,0.036906],[4.78,0.0363979],[4.8,0.0358968],[4.82,0.0354026],[4.84,0.0349152],[4.86,0.0344345],[4.88,0.0339605],[4.9,0.0334929],[4.92,0.0330318],[4.94,0.0325771],[4.96,0.0321286],[4.98,0.0316862],[5.0,0.03125]],"c":"force2","w":2.6},{"t":"plot","o":[80,250],"sx":100,"sy":200,"pts":[[0.0,0.0],[0.02,0.0137673],[0.04,0.0273451],[0.06,0.0407359],[0.08,0.0539424],[0.1,0.066967],[0.12,0.0798123],[0.14,0.0924808],[0.16,0.1049749],[0.18,0.117297],[0.2,0.1294494],[0.22,0.1414346],[0.24,0.1532547],[0.26,0.1649121],[0.28,0.176409],[0.3,0.1877476],[0.32,0.1989301],[0.34,0.2099587],[0.36,0.2208354],[0.38,0.2315624],[0.4,0.2421417],[0.42,0.2525754],[0.44,0.2628654],[0.46,0.2730137],[0.48,0.2830224],[0.5,0.2928932],[0.52,0.3026282],[0.54,0.3122291],[0.56,0.3216978],[0.58,0.3310362],[0.6,0.340246],[0.62,0.3493291],[0.64,0.3582871],[0.66,0.3671217],[0.68,0.3758347],[0.7,0.3844278],[0.72,0.3929026],[0.74,0.4012606],[0.76,0.4095037],[0.78,0.4176332],[0.8,0.4256508],[0.82,0.4335581],[0.84,0.4413564],[0.86,0.4490474],[0.88,0.4566326],[0.9,0.4641133],[0.92,0.471491],[0.94,0.4787671],[0.96,0.4859431],[0.98,0.4930203],[1.0,0.5],[1.02,0.5068836],[1.04,0.5136725],[1.06,0.5203679],[1.08,0.5269712],[1.1,0.5334835],[1.12,0.5399062],[1.14,0.5462404],[1.16,0.5524875],[1.18,0.5586485],[1.2,0.5647247],[1.22,0.5707173],[1.24,0.5766273],[1.26,0.582456],[1.28,0.5882045],[1.3,0.5938738],[1.32,0.5994651],[1.34,0.6049793],[1.36,0.6104177],[1.38,0.6157812],[1.4,0.6210709],[1.42,0.6262877],[1.44,0.6314327],[1.46,0.6365069],[1.48,0.6415112],[1.5,0.6464466],[1.52,0.6513141],[1.54,0.6561145],[1.56,0.6608489],[1.58,0.6655181],[1.6,0.670123],[1.62,0.6746645],[1.64,0.6791435],[1.66,0.6835609],[1.68,0.6879174],[1.7,0.6922139],[1.72,0.6964513],[1.74,0.7006303],[1.76,0.7047518],[1.78,0.7088166],[1.8,0.7128254],[1.82,0.716779],[1.84,0.7206782],[1.86,0.7245237],[1.88,0.7283163],[1.9,0.7320566],[1.92,0.7357455],[1.94,0.7393836],[1.96,0.7429715],[1.98,0.7465101],[2.0,0.75],[2.02,0.7534418],[2.04,0.7568363],[2.06,0.760184],[2.08,0.7634856],[2.1,0.7667418],[2.12,0.7699531],[2.14,0.7731202],[2.16,0.7762437],[2.18,0.7793243],[2.2,0.7823624],[2.22,0.7853586],[2.24,0.7883137],[2.26,0.791228],[2.28,0.7941022],[2.3,0.7969369],[2.32,0.7997325],[2.34,0.8024897],[2.36,0.8052089],[2.38,0.8078906],[2.4,0.8105354],[2.42,0.8131438],[2.44,0.8157163],[2.46,0.8182534],[2.48,0.8207556],[2.5,0.8232233],[2.52,0.825657],[2.54,0.8280573],[2.56,0.8304245],[2.58,0.8327591],[2.6,0.8350615],[2.62,0.8373323],[2.64,0.8395718],[2.66,0.8417804],[2.68,0.8439587],[2.7,0.8461069],[2.72,0.8482256],[2.74,0.8503152],[2.76,0.8523759],[2.78,0.8544083],[2.8,0.8564127],[2.82,0.8583895],[2.84,0.8603391],[2.86,0.8622619],[2.88,0.8641581],[2.9,0.8660283],[2.92,0.8678727],[2.94,0.8696918],[2.96,0.8714858],[2.98,0.8732551],[3.0,0.875],[3.02,0.8767209],[3.04,0.8784181],[3.06,0.880092],[3.08,0.8817428],[3.1,0.8833709],[3.12,0.8849765],[3.14,0.8865601],[3.16,0.8881219],[3.18,0.8896621],[3.2,0.8911812],[3.22,0.8926793],[3.24,0.8941568],[3.26,0.895614],[3.28,0.8970511],[3.3,0.8984685],[3.32,0.8998663],[3.34,0.9012448],[3.36,0.9026044],[3.38,0.9039453],[3.4,0.9052677],[3.42,0.9065719],[3.44,0.9078582],[3.46,0.9091267],[3.48,0.9103778],[3.5,0.9116117],[3.52,0.9128285],[3.54,0.9140286],[3.56,0.9152122],[3.58,0.9163795],[3.6,0.9175308],[3.62,0.9186661],[3.64,0.9197859],[3.66,0.9208902],[3.68,0.9219793],[3.7,0.9230535],[3.72,0.9241128],[3.74,0.9251576],[3.76,0.926188],[3.78,0.9272042],[3.8,0.9282064],[3.82,0.9291948],[3.84,0.9301696],[3.86,0.9311309],[3.88,0.9320791],[3.9,0.9330142],[3.92,0.9339364],[3.94,0.9348459],[3.96,0.9357429],[3.98,0.9366275],[4.0,0.9375],[4.02,0.9383605],[4.04,0.9392091],[4.06,0.940046],[4.08,0.9408714],[4.1,0.9416854],[4.12,0.9424883],[4.14,0.9432801],[4.16,0.9440609],[4.18,0.9448311],[4.2,0.9455906],[4.22,0.9463397],[4.24,0.9470784],[4.26,0.947807],[4.28,0.9485256],[4.3,0.9492342],[4.32,0.9499331],[4.34,0.9506224],[4.36,0.9513022],[4.38,0.9519727],[4.4,0.9526339],[4.42,0.953286],[4.44,0.9539291],[4.46,0.9545634],[4.48,0.9551889],[4.5,0.9558058],[4.52,0.9564143],[4.54,0.9570143],[4.56,0.9576061],[4.58,0.9581898],[4.6,0.9587654],[4.62,0.9593331],[4.64,0.9598929],[4.66,0.9604451],[4.68,0.9609897],[4.7,0.9615267],[4.72,0.9620564],[4.74,0.9625788],[4.76,0.963094],[4.78,0.9636021],[4.8,0.9641032],[4.82,0.9645974],[4.84,0.9650848],[4.86,0.9655655],[4.88,0.9660395],[4.9,0.9665071],[4.92,0.9669682],[4.94,0.9674229],[4.96,0.9678714],[4.98,0.9683138],[5.0,0.96875]],"c":"force","w":2.6},{"t":"line","p":[180,250,180,150.0],"c":"muted","w":1,"dash":true},{"t":"line","p":[280,250,280,100.0],"c":"muted","w":1,"dash":true},{"t":"line","p":[380,250,380,75.0],"c":"muted","w":1,"dash":true},{"t":"circle","p":[180,150.0,5],"c":"force4"},{"t":"text","p":[200,154.0],"s":"padri = figli","c":"force4","size":11,"a":"start"},{"t":"circle","p":[280,200.0,4],"c":"force2"},{"t":"circle","p":[280,100.0,4],"c":"force"},{"t":"text","p":[288,192.0],"s":"1/4","c":"force2","size":11,"a":"start"},{"t":"text","p":[288,116.0],"s":"3/4","c":"force","size":11,"a":"start"},{"t":"circle","p":[380,225.0,4],"c":"force2"},{"t":"text","p":[388,217.0],"s":"1/8","c":"force2","size":11,"a":"start"},{"t":"text","p":[540.0,229.8],"s":"padri P","c":"force2","size":12},{"t":"text","p":[540.0,76.2],"s":"figli D","c":"force","size":12}]}
---
Frazione di nuclei padri e di nuclei figli in un sistema chiuso, in funzione del tempo misurato in tempi di dimezzamento. Dopo un tempo di dimezzamento padri e figli sono in numero uguale; dopo due i figli sono tre volte i padri.
:::

## Il figlio iniziale {#iniziale}

Se il minerale conteneva già figlio alla chiusura, la quantità misurata è

$$D_\text{mis}=D_0+P\left(\mathrm e^{\lambda t}-1\right)$$

| Conseguenza | Contenuto |
|---|---|
| due incognite, $D_0$ e $t$ | una sola equazione |
| soluzione da un solo minerale | impossibile |
| soluzione da più minerali | possibile, se $D_0$ è comune |

La terza riga è l'idea dell'isocrona: minerali cristallizzati insieme dallo stesso fuso hanno lo stesso rapporto isotopico iniziale, anche quando contengono quantità molto diverse di padre.

## La forma lineare {#lineare}

Dividendo tutto per un isotopo stabile del figlio, che non partecipa al decadimento, si ottiene

$$\frac{D_\text{mis}}{S}=\frac{D_0}{S}+\frac PS\left(\mathrm e^{\lambda t}-1\right)$$

| Elemento | Corrispondenza con la retta |
|---|---|
| $D_\text{mis}/S$ | ordinata |
| $P/S$ | ascissa |
| $D_0/S$ | intercetta, comune a tutti i minerali |
| $\mathrm e^{\lambda t}-1$ | pendenza, comune a tutti i minerali |

Le ultime due righe contengono il punto della dimostrazione: entrambe le costanti sono comuni, quindi i minerali di una stessa roccia si dispongono su una retta, e due quantità incognite si leggono da un unico grafico.

| Perché serve l'isotopo stabile | Motivo |
|---|---|
| rende adimensionali i rapporti | elimina la massa del campione |
| è misurabile insieme al figlio | stesso spettro di massa |
| non cambia nel tempo | resta un riferimento fisso |

La terza riga è la proprietà necessaria: un denominatore che variasse nel tempo trasformerebbe la retta in una curva.

## La rotazione dell'isocrona {#rotazione}

| Tempo trascorso | Pendenza |
|---|---|
| 0 | 0, tutti i punti sulla stessa orizzontale |
| crescente | pendenza crescente |
| un tempo di dimezzamento | pendenza pari a 1 |

La terza riga fornisce un controllo immediato: una pendenza prossima all'unità indica un'età prossima al tempo di dimezzamento del sistema, che per il rubidio è di 49,6 miliardi di anni e quindi non si incontra mai nella pratica geologica.

| Pendenza misurata sul pianeta | Età corrispondente |
|---|---|
| 0,0044 | 0,31 miliardi di anni |
| 0,0104 | 0,74 miliardi di anni |
| 0,0446 | 3,12 miliardi di anni |

L'ultima riga corrisponde all'isocrona più antica ottenuta dal programma, e la pendenza resta molto inferiore all'unità, come atteso per un sistema con tempo di dimezzamento oltre tre volte l'età dell'universo.

## Che cosa la derivazione richiede alla roccia {#richiede}

Ogni passaggio della derivazione corrisponde a una richiesta sul campione, e il quaderno le elenca accanto ai passaggi.

| Passaggio | Richiesta corrispondente |
|---|---|
| proporzionalità fra decadimenti e padre | nessuna, è fisica del nucleo |
| condizione iniziale $P(0)=P_0$ | esiste un istante di chiusura definito |
| conservazione dei nuclei figlio | nessuna perdita dal sistema |
| rapporto iniziale comune | i minerali hanno cristallizzato insieme |
| isotopo stabile come riferimento | nessun frazionamento chimico fra gli isotopi del figlio |

La quarta riga è la richiesta che l'isocrona verifica da sola, perché minerali con rapporti iniziali diversi non si disporrebbero su una retta.

| Violazione | Effetto sul grafico |
|---|---|
| perdita di figlio in un minerale | punto sotto la retta |
| acquisto di figlio | punto sopra la retta |
| cristallizzazione in due episodi | due rette distinte |
| mescolanza di due sorgenti | retta con significato di mescolanza invece che di età |

L'ultima riga è il caso più insidioso, perché produce un allineamento perfetto senza che la pendenza corrisponda a un'età: una roccia formata mescolando due magmi con rapporti diversi dà punti allineati fin dal primo istante.

| Come si distingue una retta di mescolanza | Criterio |
|---|---|
| confronto con un secondo sistema isotopico | le due età coincidono soltanto se sono età |
| esame petrografico | cerca evidenze di mescolanza |
| posizione dell'intercetta | valori anomali destano sospetto |

La prima riga è il controllo che il programma applica, e il quaderno riporta per questa ragione almeno due sistemi su ogni roccia antica depositata.

## Il caso del carbonio-14 {#carbonio}

Il sistema del carbonio-14 richiede una derivazione diversa, perché il padre viene continuamente prodotto nell'atmosfera invece di essere stato fissato una volta per tutte.

| Differenza | Contenuto |
|---|---|
| produzione continua del padre | raggi cosmici sull'azoto atmosferico |
| equilibrio fra produzione e decadimento | fissa la concentrazione nell'atmosfera |
| chiusura del sistema | morte dell'organismo |
| misura | confronto con la concentrazione atmosferica |

La terza riga sposta l'istante iniziale: l'orologio parte quando l'organismo smette di scambiare carbonio con l'ambiente, e la quantità iniziale è quella atmosferica invece di zero.

La formula diventa

$$t=\frac{t_{1/2}}{\ln 2}\,\ln\left(\frac{A_0}{A}\right)$$

con $A_0$ attività iniziale, pari a quella atmosferica, e $A$ attività misurata.

| Elemento | Differenza rispetto al caso generale |
|---|---|
| si misura il solo padre | il figlio è azoto, indistinguibile da quello dell'aria |
| serve la concentrazione iniziale | presa dall'atmosfera |
| la concentrazione atmosferica varia | richiede una calibrazione |

La terza riga è il motivo per cui le datazioni al carbonio-14 si esprimono su una curva di calibrazione: su questo pianeta il programma ha dovuto costruirne una propria, usando le croste a lamine annuali come riferimento.

## Domande {#esercizi}

::: esercizio L'unica ipotesi fisica [base]
Su quale ipotesi poggia l'intera derivazione?
>>> soluzione
Che il numero di decadimenti per unità di tempo sia proporzionale al numero di nuclei padre presenti, cioè che ciascun nucleo decada indipendentemente dagli altri.
:::

::: esercizio Perché un rapporto [medio]
Perché l'età dipende dal rapporto fra figlio e padre invece che dalle quantità assolute?
>>> soluzione
Perché nel passaggio da $D=P(\mathrm e^{\lambda t}-1)$ alla formula dell'età si divide per $P$: il numero di atomi presenti nel campione si semplifica, quindi la massa prelevata non influisce sul risultato.
:::

::: esercizio Pendenza e età [avanzato]
Verifica che una pendenza di 0,0446 corrisponda a 3,12 miliardi di anni.
>>> soluzione
Dalla pendenza si ricava $t=(t_{1/2}/\ln 2)\ln(1+m)$ con $t_{1/2}=49{,}6$ miliardi di anni: $\ln(1{,}0446)=0{,}04363$ e $49{,}6/0{,}6931=71{,}55$, quindi $t=71{,}55\cdot 0{,}04363=3{,}12$ miliardi di anni, che è il valore depositato.
:::

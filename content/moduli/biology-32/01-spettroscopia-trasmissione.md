---
id: m01
titolo: La spettroscopia di trasmissione
sottotitolo: L'anello di gas che allarga il disco di un pianeta
tipo: capitolo
livello: base
minuti: 65
luogo: colonia
concetti: spettro di trasmissione; altezza di scala; massa molare media; anello atmosferico; terminatore
fonti: registro delle occultazioni di {{colonia}}, modulo di apertura; A. M. Shaw, Astrochemistry, paragrafo 7.8; Libro della galassia, capitolo «Atmosfere degli esopianeti e JWST», sezione La spettroscopia di trasmissione
c-gr: g/9.81
c-albp: 100*albedo
c-co2p: 100*co2
---

{{colonia}} sorge sul bordo di un antico bacino, e il primo modulo del programma si tiene nella sala della cella a lungo cammino, dove la geometria del percorso ottico è disegnata sulla parete.

## La geometria {#geometria}

Durante un transito il disco opaco del pianeta blocca una frazione della luce stellare pari al rapporto fra le aree dei dischi. Attorno a quel disco si trova però un anello di gas, e la sua opacità dipende dalla lunghezza d'onda. Negli strati bassi l'atmosfera è tanto densa da fermare la luce a qualunque lunghezza d'onda, quindi si comporta come parte del disco; salendo la densità diminuisce e il gas diventa trasparente. La quota alla quale avviene il passaggio cade più in alto dove una molecola assorbe fortemente, e il pianeta appare perciò più grande in quelle bande.

| Elemento | Contenuto |
|---|---|
| grandezza misurata | profondità del transito in funzione della lunghezza d'onda |
| nome della misura | spettro di trasmissione |
| regione sondata | anello attorno al terminatore |
| quote sondate | strati alti, a pressioni di qualche millibar o meno |
| lunghezza del percorso nella luce | corda tangente di centinaia o migliaia di chilometri |

L'ultima riga spiega la sensibilità del metodo: la luce attraversa una lunghezza di gas assai maggiore dello spessore verticale dell'atmosfera, quindi anche un gas rarefatto produce assorbimenti misurabili.

::: figura libro-anello
{"w":760,"h":300,"items":[{"t":"circle","p":[120,150,100],"c":"force"},{"t":"text","p":[120,274],"s":"stella","c":"force","size":11},{"t":"poly","pts":[[479.0,150.0],[478.9,153.2],[478.6,156.4],[478.1,159.6],[477.3,162.7],[476.4,165.8],[475.3,168.8],[473.9,171.7],[472.4,174.5],[470.7,177.2],[468.9,179.8],[466.8,182.3],[464.6,184.6],[462.3,186.8],[459.8,188.9],[457.2,190.7],[454.5,192.4],[451.7,193.9],[448.8,195.3],[445.8,196.4],[442.7,197.3],[439.6,198.1],[436.4,198.6],[433.2,198.9],[430.0,199.0],[426.8,198.9],[423.6,198.6],[420.4,198.1],[417.3,197.3],[414.2,196.4],[411.2,195.3],[408.3,193.9],[405.5,192.4],[402.8,190.7],[400.2,188.9],[397.7,186.8],[395.4,184.6],[393.2,182.3],[391.1,179.8],[389.3,177.2],[387.6,174.5],[386.1,171.7],[384.7,168.8],[383.6,165.8],[382.7,162.7],[381.9,159.6],[381.4,156.4],[381.1,153.2],[381.0,150.0],[381.1,146.8],[381.4,143.6],[381.9,140.4],[382.7,137.3],[383.6,134.2],[384.7,131.2],[386.1,128.3],[387.6,125.5],[389.3,122.8],[391.1,120.2],[393.2,117.7],[395.4,115.4],[397.7,113.2],[400.2,111.1],[402.8,109.3],[405.5,107.6],[408.3,106.1],[411.2,104.7],[414.2,103.6],[417.3,102.7],[420.4,101.9],[423.6,101.4],[426.8,101.1],[430.0,101.0],[433.2,101.1],[436.4,101.4],[439.6,101.9],[442.7,102.7],[445.8,103.6],[448.8,104.7],[451.7,106.1],[454.5,107.6],[457.2,109.3],[459.8,111.1],[462.3,113.2],[464.6,115.4],[466.8,117.7],[468.9,120.2],[470.7,122.8],[472.4,125.5],[473.9,128.3],[475.3,131.2],[476.4,134.2],[477.3,137.3],[478.1,140.4],[478.6,143.6],[478.9,146.8]],"c":"force2","w":18,"close":true},{"t":"circle","p":[430,150,40],"c":"muted"},{"t":"poly","pts":[[475.0,150.0],[474.9,152.9],[474.6,155.9],[474.1,158.8],[473.5,161.6],[472.6,164.5],[471.6,167.2],[470.4,169.9],[469.0,172.5],[467.4,175.0],[465.7,177.4],[463.8,179.7],[461.8,181.8],[459.7,183.8],[457.4,185.7],[455.0,187.4],[452.5,189.0],[449.9,190.4],[447.2,191.6],[444.5,192.6],[441.6,193.5],[438.8,194.1],[435.9,194.6],[432.9,194.9],[430.0,195.0],[427.1,194.9],[424.1,194.6],[421.2,194.1],[418.4,193.5],[415.5,192.6],[412.8,191.6],[410.1,190.4],[407.5,189.0],[405.0,187.4],[402.6,185.7],[400.3,183.8],[398.2,181.8],[396.2,179.7],[394.3,177.4],[392.6,175.0],[391.0,172.5],[389.6,169.9],[388.4,167.2],[387.4,164.5],[386.5,161.6],[385.9,158.8],[385.4,155.9],[385.1,152.9],[385.0,150.0],[385.1,147.1],[385.4,144.1],[385.9,141.2],[386.5,138.4],[387.4,135.5],[388.4,132.8],[389.6,130.1],[391.0,127.5],[392.6,125.0],[394.3,122.6],[396.2,120.3],[398.2,118.2],[400.3,116.2],[402.6,114.3],[405.0,112.6],[407.5,111.0],[410.1,109.6],[412.8,108.4],[415.5,107.4],[418.4,106.5],[421.2,105.9],[424.1,105.4],[427.1,105.1],[430.0,105.0],[432.9,105.1],[435.9,105.4],[438.8,105.9],[441.6,106.5],[444.5,107.4],[447.2,108.4],[449.9,109.6],[452.5,111.0],[455.0,112.6],[457.4,114.3],[459.7,116.2],[461.8,118.2],[463.8,120.3],[465.7,122.6],[467.4,125.0],[469.0,127.5],[470.4,130.1],[471.6,132.8],[472.6,135.5],[473.5,138.4],[474.1,141.2],[474.6,144.1],[474.9,147.1]],"c":"force3","w":1.4,"close":true,"dash":true},{"t":"poly","pts":[[486.0,150.0],[485.9,153.7],[485.5,157.3],[484.9,160.9],[484.1,164.5],[483.0,168.0],[481.7,171.4],[480.2,174.8],[478.5,178.0],[476.6,181.1],[474.4,184.1],[472.1,186.9],[469.6,189.6],[466.9,192.1],[464.1,194.4],[461.1,196.6],[458.0,198.5],[454.8,200.2],[451.4,201.7],[448.0,203.0],[444.5,204.1],[440.9,204.9],[437.3,205.5],[433.7,205.9],[430.0,206.0],[426.3,205.9],[422.7,205.5],[419.1,204.9],[415.5,204.1],[412.0,203.0],[408.6,201.7],[405.2,200.2],[402.0,198.5],[398.9,196.6],[395.9,194.4],[393.1,192.1],[390.4,189.6],[387.9,186.9],[385.6,184.1],[383.4,181.1],[381.5,178.0],[379.8,174.8],[378.3,171.4],[377.0,168.0],[375.9,164.5],[375.1,160.9],[374.5,157.3],[374.1,153.7],[374.0,150.0],[374.1,146.3],[374.5,142.7],[375.1,139.1],[375.9,135.5],[377.0,132.0],[378.3,128.6],[379.8,125.2],[381.5,122.0],[383.4,118.9],[385.6,115.9],[387.9,113.1],[390.4,110.4],[393.1,107.9],[395.9,105.6],[398.9,103.4],[402.0,101.5],[405.2,99.8],[408.6,98.3],[412.0,97.0],[415.5,95.9],[419.1,95.1],[422.7,94.5],[426.3,94.1],[430.0,94.0],[433.7,94.1],[437.3,94.5],[440.9,95.1],[444.5,95.9],[448.0,97.0],[451.4,98.3],[454.8,99.8],[458.0,101.5],[461.1,103.4],[464.1,105.6],[466.9,107.9],[469.6,110.4],[472.1,113.1],[474.4,115.9],[476.6,118.9],[478.5,122.0],[480.2,125.2],[481.7,128.6],[483.0,132.0],[484.1,135.5],[484.9,139.1],[485.5,142.7],[485.9,146.3]],"c":"force4","w":1.4,"close":true,"dash":true},{"t":"text","p":[430,236],"s":"pianeta, raggio Rₚ","c":"ax","size":11},{"t":"arrow","p":[225,100,735,100],"c":"force","w":1.4,"head":7},{"t":"arrow","p":[225,200,735,200],"c":"force","w":1.4,"head":7},{"t":"text","p":[640,78],"s":"luce della stella che attraversa","c":"force","size":10},{"t":"text","p":[640,92],"s":"l'anello atmosferico","c":"force","size":10},{"t":"line","p":[470,58,470,92],"c":"muted","w":1},{"t":"text","p":[474,52],"s":"anello di gas: alcune altezze di scala","c":"muted","size":10,"a":"start"},{"t":"line","p":[484,164,510,176],"c":"force4","w":1},{"t":"text","p":[514,180],"s":"opaco fin qui nelle bande","c":"force4","size":10,"a":"start"},{"t":"line","p":[473,138,510,128],"c":"force3","w":1},{"t":"text","p":[514,132],"s":"opaco fin qui fuori dalle bande","c":"force3","size":10,"a":"start"},{"t":"text","p":[380,292],"s":"lo spessore dell'anello è molto esagerato rispetto al raggio del pianeta","c":"muted","size":10}]}
---
La geometria della spettroscopia di trasmissione, con proporzioni indicative. La luce della stella attraversa l'anello atmosferico lungo il terminatore, la linea che separa il giorno dalla notte del pianeta. Alle lunghezze d'onda assorbite dal gas l'atmosfera è opaca fino a quote maggiori, e il disco apparente del pianeta si allarga di alcune altezze di scala.
:::

## Il segnale {#segnale}

L'ordine di grandezza del segnale si ricava dall'altezza di scala, la quota sulla quale la pressione di un'atmosfera isoterma si riduce di un fattore pari alla base dei logaritmi naturali. Un anello di spessore pari a un'altezza di scala attorno a un disco di raggio $R_p$ ha area circa $2\pi R_pH$, e divisa per l'area del disco stellare dà la variazione della profondità:

$$\Delta\delta\approx\frac{2HR_p}{R_s^2},\qquad H=\frac{RT}{\mathcal M g}$$

dove $\mathcal M$ è la massa molare media dell'atmosfera e $g$ la gravità del pianeta.

La relazione contiene quasi tutta la strategia della ricerca. Il segnale cresce con la temperatura dell'atmosfera, diminuisce con la gravità e con la massa molare media, e dipende dal quadrato del raggio stellare. Da qui tre conseguenze pratiche: le atmosfere leggere e calde producono segnali grandi, i pianeti massicci li producono piccoli, e le stelle piccole li amplificano.

| Bersaglio | Massa molare media | Altezza di scala | Segnale di un'altezza di scala |
|---|---|---|---|
| gioviano caldo con idrogeno ed elio | 2,3 grammi per mole | circa 550 chilometri | circa 170 parti per milione |
| {{pianeta}} davanti a {{stella}} | 40,2 | 5,11 | 4,4 |
| Terra davanti al Sole | 29 | 8,5 | 0,22 |
| Terra davanti a una nana rossa di 0,12 raggi solari | 29 | 8,5 | circa 16 |

La quarta riga spiega la strategia delle ricerche attuali: lo stesso pianeta davanti a una stella piccola produce un segnale settanta volte maggiore, alla portata degli strumenti spaziali con molti transiti sommati.

::: figura libro-segnali
{"w":760,"h":278,"items":[{"t":"text","p":[286,40],"s":"WASP-39 b, idrogeno ed elio, 1100 K","c":"ax","size":11,"a":"end"},{"t":"rect","p":[300,29,359.5,14],"c":"force","r":3},{"t":"text","p":[667.5,40],"s":"393","c":"force","size":10,"a":"start"},{"t":"text","p":[286,72],"s":"TRAPPIST-1e con idrogeno ed elio, 250 K","c":"ax","size":11,"a":"end"},{"t":"rect","p":[300,61,328.5,14],"c":"force3","r":3},{"t":"text","p":[636.5,72],"s":"193","c":"force3","size":10,"a":"start"},{"t":"text","p":[286,104],"s":"HD 209458 b, idrogeno ed elio, 1400 K","c":"ax","size":11,"a":"end"},{"t":"rect","p":[300,93,321.9,14],"c":"force","r":3},{"t":"text","p":[629.9,104],"s":"166","c":"force","size":10,"a":"start"},{"t":"text","p":[286,136],"s":"K2-18 b, idrogeno ed elio, 255 K","c":"ax","size":11,"a":"end"},{"t":"rect","p":[300,125,241.2,14],"c":"force3","r":3},{"t":"text","p":[549.2,136],"s":"26","c":"force3","size":10,"a":"start"},{"t":"text","p":[286,168],"s":"TRAPPIST-1e con azoto, 250 K","c":"ax","size":11,"a":"end"},{"t":"rect","p":[300,157,219.9,14],"c":"force2","r":3},{"t":"text","p":[527.9,168],"s":"16","c":"force2","size":10,"a":"start"},{"t":"text","p":[286,200],"s":"Terra davanti al Sole, aria","c":"ax","size":11,"a":"end"},{"t":"rect","p":[300,189,35.0,14],"c":"force4","r":3},{"t":"text","p":[343.0,200],"s":"0,22","c":"force4","size":10,"a":"start"},{"t":"line","p":[300,228,700,228],"c":"ax","w":1.2},{"t":"line","p":[300.0,224,300.0,232],"c":"ax","w":1.2},{"t":"text","p":[300.0,246],"s":"0,1","c":"muted","size":10},{"t":"line","p":[400.0,224,400.0,232],"c":"ax","w":1.2},{"t":"text","p":[400.0,246],"s":"1","c":"muted","size":10},{"t":"line","p":[500.0,224,500.0,232],"c":"ax","w":1.2},{"t":"text","p":[500.0,246],"s":"10","c":"muted","size":10},{"t":"line","p":[600.0,224,600.0,232],"c":"ax","w":1.2},{"t":"text","p":[600.0,246],"s":"100","c":"muted","size":10},{"t":"line","p":[700.0,224,700.0,232],"c":"ax","w":1.2},{"t":"text","p":[700.0,246],"s":"1000","c":"muted","size":10},{"t":"text","p":[500.0,266],"s":"segnale di un'altezza di scala, ppm, scala logaritmica","c":"muted","size":11}]}
---
Segnale di trasmissione di un'altezza di scala, $2HR_p/R_s^2$, per alcuni pianeti, in parti per milione e in scala logaritmica. Le altezze di scala sono calcolate con $H=RT/(\mathcal Mg)$, con le temperature indicate e con gravità ricavate dalle masse e dai raggi dei pianeti: $\mathcal M=2{,}3$ g/mol per le atmosfere di idrogeno ed elio, $28$ g/mol per quella di azoto; per la Terra $H=8{,}5$ km. Lo stesso pianeta roccioso attorno a TRAPPIST-1 darebbe un segnale dodici volte maggiore con un'atmosfera di idrogeno che con una di azoto.
:::

## La massa molare media {#massa}

A parità di temperatura e di gravità, un'atmosfera di idrogeno ed elio ha un'altezza di scala circa dodici volte maggiore di una di azoto e circa diciannove volte maggiore di una di anidride carbonica. Il parametro decide quindi la visibilità di un'atmosfera assai più del suo spessore, e questa circostanza produce un'asimmetria nelle conclusioni: le misure di trasmissione escludono con facilità le atmosfere leggere e faticano con quelle pesanti.

| Atmosfera | Massa molare media | Altezza di scala relativa |
|---|---|---|
| idrogeno ed elio | 2,3 grammi per mole | 1 |
| azoto | 28 | 0,082 |
| anidride carbonica | 44 | 0,052 |
| atmosfera di {{pianeta}} | 40,2 | 0,057 |

L'ultima riga colloca l'atmosfera locale fra le più difficili da rilevare, perché il {{co2p|1}} per cento di anidride carbonica ne appesantisce la miscela.

L'asimmetria ha una conseguenza logica che il modulo sugli errori riprende: uno spettro piatto è compatibile con tre situazioni diverse, cioè un pianeta privo di atmosfera, un'atmosfera pesante e compatta, oppure nubi alte che nascondono gli strati sottostanti. Le tre si distinguono soltanto con misure a più lunghezze d'onda oppure con l'emissione termica.

## Il rumore {#rumore}

La precisione di una misura di trasmissione dipende soprattutto dal numero di fotoni raccolti, e il rumore relativo decresce come la radice quadrata di quel numero, quindi come la radice del numero di transiti osservati. Per dimezzare il rumore servono quattro transiti, per ridurlo di dieci volte cento.

| Numero di transiti sommati | Riduzione del rumore |
|---|---|
| 1 | riferimento |
| 4 | metà |
| 25 | un quinto |
| 100 | un decimo |

Le stelle brillanti e vicine, che forniscono molti fotoni, e i pianeti con periodi brevi, che transitano spesso, sono quindi i bersagli convenienti. Per sceglierli si usano indici che combinano questi fattori, come la metrica di spettroscopia di trasmissione proposta nel 2018 da Eliza Kempton e collaboratori, proporzionale al segnale di un'altezza di scala e alla luminosità della stella nell'infrarosso.

## Che cosa il metodo lascia fuori {#fuori}

| Regione del pianeta | Accessibile alla trasmissione |
|---|---|
| anello del terminatore, strati alti | sì |
| emisfero diurno | no |
| emisfero notturno | no |
| superficie | no |
| nubi basse | no |

Le quattro righe negative motivano i metodi dell'emissione termica e delle curve di fase, che il terzo capitolo del programma affronta.

## L'occultazione locale {#occultazione}

La stazione a seimila metri riproduce la geometria del metodo sulla propria atmosfera. Quando {{stella}} tramonta dietro il lembo del pianeta, la sua luce attraversa una corda tangente di circa cinquecentosettanta chilometri, e il suo spettro registra le bande dei gas incontrati lungo quel percorso. La misura fornisce quindi uno spettro di trasmissione dell'atmosfera locale, confrontabile con quello che un osservatore lontano otterrebbe durante un transito di {{pianeta}}.

| Grandezza | Valore locale |
|---|---|
| quota della stazione | 6 000 metri |
| lunghezza della corda tangente a un'altezza di scala | circa 570 chilometri |
| durata del tramonto utile | circa undici minuti |
| bande registrate | anidride carbonica, vapore acqueo, tracce minori |

Kwame Osei-Bonsu, che conduce le misure, sottolinea la differenza decisiva rispetto al caso astronomico: qui si conosce la composizione per misura diretta, quindi lo spettro serve a verificare il metodo invece che a scoprire la composizione.

## Come si costruisce uno spettro di trasmissione {#costruzione}

La misura procede per confronto fra due stati dello stesso sistema. Si registra lo spettro della stella fuori transito, che fornisce il riferimento, e lo spettro durante il transito, in cui manca la luce bloccata dal pianeta: il rapporto fra i due, calcolato a ciascuna lunghezza d'onda, fornisce la profondità del transito in quella banda. La procedura cancella tutto ciò che resta identico fra le due registrazioni, compresa la forma dello spettro stellare e gran parte della risposta dello strumento, e lascia soltanto il contributo del pianeta e gli effetti che dipendono dalla lunghezza d'onda e variano nel tempo.

La riduzione dei dati comprende diversi passaggi, e ciascuno può introdurre un errore dipendente dalla lunghezza d'onda. Dalle immagini del rivelatore si estrae lo spettro sommando la luce lungo la direzione perpendicolare alla dispersione; si sottrae il fondo; si corregge la risposta di ciascun pixel; si allineano gli spettri successivi, che possono spostarsi di frazioni di pixel per effetto di derive termiche; si raggruppano le lunghezze d'onda in bande abbastanza larghe da contenere fotoni sufficienti. Analisi indipendenti degli stessi dati con scelte diverse in questi passaggi producono spettri leggermente diversi, e il modulo sui limiti riprende la questione.

| Passaggio della riduzione | Errore che può introdurre |
|---|---|
| estrazione dello spettro | perdita di luce dipendente dalla posizione |
| sottrazione del fondo | offset dipendente dalla lunghezza d'onda |
| correzione pixel per pixel | residui periodici nello spettro |
| allineamento degli spettri | falsa pendenza se la deriva è sistematica |
| raggruppamento in bande | diluizione di bande strette |

L'ultima riga impone un compromesso: bande larghe riducono il rumore e cancellano le strutture spettrali strette, bande strette le conservano e hanno più rumore.

Ilario Bevilacqua, che cura i rivelatori della stazione, osserva che gli stessi passaggi si applicano alle occultazioni locali, con una differenza a favore: qui la misura si ripete ogni giorno, quindi un errore sistematico si individua confrontando le serie invece che ragionando su un singolo evento. Un transito di un esopianeta, in confronto, fornisce poche ore di dati ogni molti giorni.

## Perché la geometria amplifica il segnale {#amplifica}

Un'atmosfera di pochi chilometri di altezza di scala produce assorbimenti misurabili perché la luce la attraversa lungo una corda tangente lunga centinaia di chilometri invece che verticalmente. Il guadagno si calcola: la corda che resta entro un'altezza di scala dalla quota di tangenza misura il doppio della radice del prodotto fra il diametro del pianeta e l'altezza di scala, quindi per {{pianeta}}, con 5,11 chilometri di altezza di scala e {{R|0}} di raggio, vale circa cinquecentosettanta chilometri. Il rapporto fra questa lunghezza e l'altezza di scala stessa vale centododici, e misura l'amplificazione geometrica.

| Grandezza | Valore per {{pianeta}} |
|---|---|
| altezza di scala | 5,11 chilometri |
| lunghezza della corda tangente | circa 570 chilometri |
| rapporto fra le due | 112 |
| conseguenza | un gas trasparente in verticale diventa opaco in tangenza |

L'ultima riga spiega perché la spettroscopia di trasmissione funzioni su atmosfere che, osservate dall'alto, risulterebbero quasi trasparenti.

Lo stesso fattore spiega una caratteristica degli spettri: le bande deboli, che in verticale produrrebbero assorbimenti di qualche per cento, lungo la tangente si saturano. Nelle occultazioni locali sei bande su quattordici risultano sature proprio per questo, e lo stesso accade negli spettri degli esopianeti per le specie abbondanti. La misura delle abbondanze passa quindi per le bande deboli, mentre quelle intense stabiliscono soltanto una presenza.

Il fattore cresce con la radice del raggio del pianeta, quindi i pianeti grandi godono di un'amplificazione maggiore, e cresce anche con la radice dell'altezza di scala, quindi le atmosfere leggere e calde ne beneficiano due volte: una per l'anello più spesso e una per la corda più lunga. L'effetto combinato è il motivo per cui i gioviani caldi dominano la letteratura sugli spettri atmosferici.

## Domande {#esercizi}

::: esercizio Perché l'anello conta [base]
Perché un pianeta appare più grande nelle bande assorbite?
>>> soluzione
Perché dove una molecola assorbe fortemente l'atmosfera resta opaca fino a quote alte e rarefatte, quindi il disco apparente del pianeta si allarga di alcune altezze di scala.
:::

::: esercizio Il peso della massa molare [medio]
Perché un'atmosfera di anidride carbonica è più difficile da rilevare di una di idrogeno?
>>> soluzione
Perché l'altezza di scala è inversamente proporzionale alla massa molare media: 44 grammi per mole contro 2,3 danno un'altezza di scala diciannove volte minore, quindi un segnale diciannove volte più piccolo.
:::

::: esercizio Lo spettro piatto [avanzato]
Perché uno spettro di trasmissione piatto ammette tre interpretazioni?
>>> soluzione
Perché tre situazioni producono la stessa assenza di bande. Un pianeta privo di atmosfera non ha anello di gas, quindi la profondità resta costante con la lunghezza d'onda. Un'atmosfera pesante, come una di azoto o di anidride carbonica, ha un'altezza di scala tanto piccola da produrre bande sotto il rumore: per {{pianeta}} il segnale di un'altezza di scala vale 4,4 parti per milione su una profondità di 3 449. Uno strato di nubi alte blocca la luce a tutte le lunghezze d'onda sopra una certa quota, quindi taglia la base delle bande e lascia uno spettro quasi piatto. Le tre si distinguono con l'emissione termica, che misura la temperatura dell'emisfero diurno, oppure con misure a lunghezze d'onda assai diverse, dove le nubi hanno opacità differenti.
:::

## Fonti {#fonti}

Registro delle occultazioni di {{colonia}}, modulo di apertura. A. M. Shaw, Astrochemistry, paragrafo 7.8. Libro della galassia, capitolo «Atmosfere degli esopianeti e JWST», sezione La spettroscopia di trasmissione.

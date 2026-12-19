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

Un'atmosfera di pochi chilometri di altezza di scala produce assorbimenti misurabili perché la luce la attraversa lungo una corda tangente lunga centinaia di chilometri invece che verticalmente. Il guadagno si calcola: la corda che resta entro un'altezza di scala dalla quota di tangenza misura il doppio della radice del prodotto fra il raggio del pianeta e l'altezza di scala, quindi per {{pianeta}}, con 5,11 chilometri di altezza di scala e {{R|0}} di raggio, vale circa cinquecentosettanta chilometri. Il rapporto fra questa lunghezza e l'altezza di scala stessa vale centododici, e misura l'amplificazione geometrica.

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

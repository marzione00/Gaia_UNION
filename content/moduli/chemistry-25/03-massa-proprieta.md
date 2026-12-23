---
id: m03
titolo: Le medie e le proprietà
sottotitolo: Massa molare media, dispersione e che cosa decide il comportamento di un materiale
tipo: capitolo
livello: approfondisci
minuti: 60
luogo: base
concetti: massa molare media numerale; massa molare media ponderale; indice di polidispersione; temperatura di transizione vetrosa; cristallinità; termoplastico; termoindurente; elastomero; reticolazione
fonti: P. J. Flory, Principles of Polymer Chemistry, Cornell University Press, 1953, capitoli 7 e 8; R. J. Young, P. A. Lovell, Introduction to Polymers, 3ª edizione, CRC Press, 2011, capitoli 4 e 5; F. W. Billmeyer, Textbook of Polymer Science, 3ª edizione, Wiley, 1984, capitoli 3 e 8; Libro della galassia, capitolo «Polimeri e materiali», sezioni «La massa molare media» e «Dalla struttura alle proprietà»
---

## Perché serve una media {#media}

Un campione di polietilene contiene catene di lunghezze diverse. Un polimero con tutte le catene uguali è irrealizzabile, perché la polimerizzazione è un processo statistico e il prodotto è una distribuzione.

La conseguenza è che la massa molare di un polimero è una media, e che medie diverse danno numeri diversi sullo stesso campione.

## Le due medie {#due}

Le due medie in uso rispondono a domande diverse.

La **massa molare media numerale** è la media aritmetica sulle molecole:

$$\bar{M}_n = \frac{\sum_i N_i M_i}{\sum_i N_i} ,$$

dove $N_i$ è il numero di molecole con massa $M_i$. Conta ogni molecola una volta, quindi pesa le catene corte quanto le lunghe.

La **massa molare media ponderale** è la media pesata sulla massa:

$$\bar{M}_w = \frac{\sum_i N_i M_i^2}{\sum_i N_i M_i} ,$$

dove ogni molecola conta in proporzione alla propria massa, quindi le catene lunghe pesano di più.

La seconda è sempre maggiore o uguale alla prima, e l'uguaglianza vale soltanto se tutte le catene hanno la stessa lunghezza.

## Un esempio numerico {#esempio}

Il registro delle catene riporta un esempio costruito apposta, con due sole popolazioni, perché mostra la differenza in modo netto.

Un campione contiene 100 catene da 10 000 e 10 catene da 100 000.

La media numerale vale

$$\bar{M}_n = \frac{100 \times 10\,000 + 10 \times 100\,000}{110} = \frac{2\,000\,000}{110} = 18\,182 .$$

La media ponderale vale

$$\bar{M}_w = \frac{100 \times 10\,000^2 + 10 \times 100\,000^2}{2\,000\,000} = \frac{1{,}1\times10^{11}}{2\times10^{6}} = 55\,000 .$$

Le due medie differiscono di un fattore tre, sullo stesso campione, e nessuna delle due è sbagliata: rispondono a domande diverse.

Il rapporto fra le due si chiama **indice di polidispersione**:

$$D = \frac{\bar{M}_w}{\bar{M}_n} ,$$

e vale 3,03 per l'esempio. Un valore vicino a uno indica catene di lunghezza uniforme, un valore elevato una distribuzione larga.

::: figura libro-distribuzione
{"w":680,"h":306,"items":[{"t":"axes","o":[80,250],"x":[560,""],"y":[215,""],"sx":0.25,"sy":110000,"xt":[[400,"400"],[800,"800"],[1200,"1200"],[1600,"1600"],[2000,"2000"]],"yt":[]},{"t":"text","p":[40,28],"s":"frazione in massa","c":"ax","size":12,"a":"start"},{"t":"text","p":[630,292],"s":"unità per catena","c":"ax","size":13,"a":"end"},{"t":"plot","o":[80,250],"sx":0.25,"sy":110000,"pts":[[1,2.5e-05],[11,0.0002616],[21,0.0004749],[31,0.0006668],[41,0.0008388],[51,0.0009923],[61,0.0011289],[71,0.0012497],[81,0.001356],[91,0.001449],[101,0.0015296],[111,0.0015988],[121,0.0016577],[131,0.0017069],[141,0.0017474],[151,0.0017798],[161,0.0018049],[171,0.0018233],[181,0.0018356],[191,0.0018423],[201,0.001844],[211,0.0018411],[221,0.001834],[231,0.0018233],[241,0.0018092],[251,0.0017922],[261,0.0017725],[271,0.0017504],[281,0.0017263],[291,0.0017003],[301,0.0016727],[311,0.0016438],[321,0.0016137],[331,0.0015826],[341,0.0015508],[351,0.0015182],[361,0.0014851],[371,0.0014516],[381,0.0014179],[391,0.0013839],[401,0.0013499],[411,0.001316],[421,0.0012821],[431,0.0012484],[441,0.0012149],[451,0.0011817],[461,0.0011488],[471,0.0011164],[481,0.0010843],[491,0.0010528],[501,0.0010217],[511,0.0009911],[521,0.0009611],[531,0.0009317],[541,0.0009028],[551,0.0008746],[561,0.0008469],[571,0.0008198],[581,0.0007934],[591,0.0007676],[601,0.0007424],[611,0.0007179],[621,0.000694],[631,0.0006707],[641,0.000648],[651,0.0006259],[661,0.0006045],[671,0.0005836],[681,0.0005634],[691,0.0005437],[701,0.0005246],[711,0.0005061],[721,0.0004881],[731,0.0004707],[741,0.0004538],[751,0.0004374],[761,0.0004216],[771,0.0004062],[781,0.0003914],[791,0.000377],[801,0.0003631],[811,0.0003497],[821,0.0003367],[831,0.0003241],[841,0.000312],[851,0.0003003],[861,0.0002889],[871,0.000278],[881,0.0002674],[891,0.0002573],[901,0.0002474],[911,0.0002379],[921,0.0002288],[931,0.00022],[941,0.0002115],[951,0.0002033],[961,0.0001954],[971,0.0001877],[981,0.0001804],[991,0.0001733],[1001,0.0001665],[1011,0.00016],[1021,0.0001536],[1031,0.0001476],[1041,0.0001417],[1051,0.0001361],[1061,0.0001307],[1071,0.0001254],[1081,0.0001204],[1091,0.0001156],[1101,0.0001109],[1111,0.0001065],[1121,0.0001022],[1131,9.81e-05],[1141,9.41e-05],[1151,9.03e-05],[1161,8.66e-05],[1171,8.31e-05],[1181,7.97e-05],[1191,7.64e-05],[1201,7.33e-05],[1211,7.03e-05],[1221,6.74e-05],[1231,6.47e-05],[1241,6.2e-05],[1251,5.94e-05],[1261,5.7e-05],[1271,5.46e-05],[1281,5.24e-05],[1291,5.02e-05],[1301,4.81e-05],[1311,4.61e-05],[1321,4.42e-05],[1331,4.23e-05],[1341,4.06e-05],[1351,3.89e-05],[1361,3.73e-05],[1371,3.57e-05],[1381,3.42e-05],[1391,3.28e-05],[1401,3.14e-05],[1411,3.01e-05],[1421,2.88e-05],[1431,2.76e-05],[1441,2.64e-05],[1451,2.53e-05],[1461,2.42e-05],[1471,2.32e-05],[1481,2.22e-05],[1491,2.13e-05],[1501,2.04e-05],[1511,1.95e-05],[1521,1.87e-05],[1531,1.79e-05],[1541,1.71e-05],[1551,1.64e-05],[1561,1.57e-05],[1571,1.5e-05],[1581,1.44e-05],[1591,1.38e-05],[1601,1.32e-05],[1611,1.26e-05],[1621,1.21e-05],[1631,1.15e-05],[1641,1.1e-05],[1651,1.06e-05],[1661,1.01e-05],[1671,9.7e-06],[1681,9.3e-06],[1691,8.9e-06],[1701,8.5e-06],[1711,8.1e-06],[1721,7.8e-06],[1731,7.4e-06],[1741,7.1e-06],[1751,6.8e-06],[1761,6.5e-06],[1771,6.2e-06],[1781,5.9e-06],[1791,5.7e-06],[1801,5.4e-06],[1811,5.2e-06],[1821,5e-06],[1831,4.8e-06],[1841,4.5e-06],[1851,4.3e-06],[1861,4.2e-06],[1871,4e-06],[1881,3.8e-06],[1891,3.6e-06],[1901,3.5e-06],[1911,3.3e-06],[1921,3.2e-06],[1931,3e-06],[1941,2.9e-06],[1951,2.8e-06],[1961,2.7e-06],[1971,2.5e-06],[1981,2.4e-06],[1991,2.3e-06],[2001,2.2e-06],[2011,2.1e-06],[2021,2e-06],[2031,1.9e-06],[2041,1.8e-06],[2051,1.8e-06],[2061,1.7e-06],[2071,1.6e-06],[2081,1.5e-06],[2091,1.5e-06],[2101,1.4e-06],[2111,1.3e-06],[2121,1.3e-06],[2131,1.2e-06],[2141,1.2e-06],[2151,1.1e-06],[2161,1.1e-06],[2171,1e-06],[2181,1e-06],[2191,9e-07]],"c":"force2","w":2.6},{"t":"plot","o":[80,250],"sx":0.25,"sy":110000,"pts":[[200.0,0],[200.0,0.001844]],"c":"force4","w":1.4,"dash":true},{"t":"plot","o":[80,250],"sx":0.25,"sy":110000,"pts":[[399.0,0],[399.0,0.0013567]],"c":"force3","w":1.4,"dash":true},{"t":"text","p":[420,92],"s":"media numerica Mₙ ≈ 200 unità","c":"force4","size":12,"a":"start"},{"t":"text","p":[420,114],"s":"media ponderale Mw ≈ 400 unità","c":"force3","size":12,"a":"start"}]}
---
Distribuzione in massa delle lunghezze di catena in un polimero di condensazione con il $99{,}5\%$ dei gruppi reagiti, calcolata con la distribuzione statistica proposta da Paul Flory. La media numerica è di $200$ unità, quella ponderale di circa $400$: la dispersità tende a $2$, un valore tipico dei polimeri di condensazione.
:::

## Quali valori si incontrano {#valori}

La tabella raccoglie gli indici tipici per i processi che l'impianto di {{colonia}} usa.

| Processo | Indice di polidispersione |
|---|---|
| polimerizzazione anionica controllata | 1,02-1,10 |
| policondensazione ideale | 2,0 |
| polimerizzazione radicalica | 1,5-5 |
| polimerizzazione Ziegler-Natta | 4-10 |
| polimerizzazione radicalica con ramificazioni | fino a 50 |

Il valore 2,0 della policondensazione ideale è un risultato teorico, dovuto a Paul Flory: per una condensazione in cui tutti i gruppi funzionali hanno la stessa reattività, la distribuzione delle lunghezze è completamente determinata e l'indice vale esattamente due.

## Quale media per quale proprietà {#quale}

La distinzione fra le due medie conta perché le proprietà dipendono da medie diverse, e il registro delle catene riporta la corrispondenza.

**Le proprietà colligative** dipendono dalla media numerale, perché contano le molecole: l'abbassamento crioscopico e la pressione osmotica di una soluzione di polimero danno $\bar{M}_n$.

**La viscosità del fuso** dipende dalla media ponderale, perché le catene lunghe contribuiscono in modo sproporzionato all'intreccio.

**La resistenza meccanica** dipende soprattutto dalla media ponderale, e in particolare dalla coda delle catene lunghe: poche catene molto lunghe tengono insieme il materiale.

**La fragilità** dipende dalla coda delle catene corte, perché una catena troppo corta per intrecciarsi con le vicine è un punto debole.

La conseguenza pratica è che un materiale con un indice di polidispersione elevato ha sia catene lunghe sia catene corte, quindi è contemporaneamente viscoso da lavorare e fragile all'uso. Il controllo della distribuzione, oltre a quello della media, è ciò che distingue un polimero di qualità.

## Le quattro classi di materiali {#classi}

La struttura delle catene determina la classe del materiale, e le classi sono quattro.

**I termoplastici.** Catene lineari o ramificate, senza legami fra una catena e l'altra. Scaldando, le catene scorrono e il materiale rammollisce; raffreddando, si risolidifica. Il processo è reversibile e il materiale si può rifondere e riciclare. Polietilene, polipropilene, cloruro di polivinile e nylon sono termoplastici.

**I termoindurenti.** Catene legate fra loro da numerosi legami covalenti, cioè reticolate in modo fitto. Il materiale è una sola molecola gigante, che scaldandola si decompone invece di fondere. Resine fenoliche ed epossidiche sono termoindurenti.

**Gli elastomeri.** Catene reticolate in modo rado, con la transizione vetrosa sotto la temperatura di esercizio. Le catene fra due punti di reticolazione sono libere di muoversi, quindi il materiale si allunga molto, e i punti di reticolazione lo riportano alla forma iniziale. Le gomme sono elastomeri.

**Le fibre.** Catene lineari molto orientate e cristalline, ottenute per stiramento. La resistenza lungo l'asse è altissima e trasversalmente bassa.

La distinzione fra elastomero e termoindurente è quantitativa: entrambi sono reticolati, e la differenza sta nella densità di reticolazione e nella posizione della transizione vetrosa.

::: figura libro-struttura
{"w":660,"h":225,"items":[{"t":"poly","pts":[[30,50.0],[50,56.3],[70,57.8],[90,53.4],[110,46.5],[130,42.2],[150,43.8],[170,50.1],[190,56.3]],"c":"force2","w":2.2},{"t":"poly","pts":[[30,78.0],[50,84.3],[70,85.8],[90,81.4],[110,74.5],[130,70.2],[150,71.8],[170,78.1],[190,84.3]],"c":"force2","w":2.2},{"t":"poly","pts":[[30,106.0],[50,112.3],[70,113.8],[90,109.4],[110,102.5],[130,98.2],[150,99.8],[170,106.1],[190,112.3]],"c":"force2","w":2.2},{"t":"poly","pts":[[30,134.0],[50,140.3],[70,141.8],[90,137.4],[110,130.5],[130,126.2],[150,127.8],[170,134.1],[190,140.3]],"c":"force2","w":2.2},{"t":"text","p":[110,190],"s":"lineare","c":"ax","size":12},{"t":"text","p":[110,208],"s":"(polietilene ad alta densità)","c":"muted","size":11},{"t":"poly","pts":[[250,60.0],[270,64.7],[290,65.8],[310,62.6],[330,57.3],[350,54.1],[370,55.4],[390,60.1],[410,64.8]],"c":"force3","w":2.2},{"t":"poly","pts":[[290,65.8],[298,81.8],[310,87.8]],"c":"force3","w":2},{"t":"poly","pts":[[350,54.1],[358,70.1],[370,76.1]],"c":"force3","w":2},{"t":"poly","pts":[[250,100.0],[270,104.7],[290,105.8],[310,102.6],[330,97.3],[350,94.1],[370,95.4],[390,100.1],[410,104.8]],"c":"force3","w":2.2},{"t":"poly","pts":[[290,105.8],[298,121.8],[310,127.8]],"c":"force3","w":2},{"t":"poly","pts":[[350,94.1],[358,110.1],[370,116.1]],"c":"force3","w":2},{"t":"poly","pts":[[250,140.0],[270,144.7],[290,145.8],[310,142.6],[330,137.3],[350,134.1],[370,135.4],[390,140.1],[410,144.8]],"c":"force3","w":2.2},{"t":"poly","pts":[[290,145.8],[298,161.8],[310,167.8]],"c":"force3","w":2},{"t":"poly","pts":[[350,134.1],[358,150.1],[370,156.1]],"c":"force3","w":2},{"t":"text","p":[330,190],"s":"ramificato","c":"ax","size":12},{"t":"text","p":[330,208],"s":"(polietilene a bassa densità)","c":"muted","size":11},{"t":"poly","pts":[[470,60.0],[490,64.7],[510,65.8],[530,62.6],[550,57.3],[570,54.1],[590,55.4],[610,60.1],[630,64.8]],"c":"force","w":2.2},{"t":"poly","pts":[[470,105.0],[490,109.7],[510,110.8],[530,107.6],[550,102.3],[570,99.1],[590,100.4],[610,105.1],[630,109.8]],"c":"force","w":2.2},{"t":"poly","pts":[[470,150.0],[490,154.7],[510,155.8],[530,152.6],[550,147.3],[570,144.1],[590,145.4],[610,150.1],[630,154.8]],"c":"force","w":2.2},{"t":"line","p":[490,64.7,490,109.7],"c":"force4","w":2.2},{"t":"line","p":[490,109.7,490,154.7],"c":"force4","w":2.2},{"t":"line","p":[550,57.3,550,102.3],"c":"force4","w":2.2},{"t":"line","p":[550,102.3,550,147.3],"c":"force4","w":2.2},{"t":"line","p":[610,60.1,610,105.1],"c":"force4","w":2.2},{"t":"line","p":[610,105.1,610,150.1],"c":"force4","w":2.2},{"t":"text","p":[550,190],"s":"reticolato","c":"ax","size":12},{"t":"text","p":[550,208],"s":"(gomma vulcanizzata, resine)","c":"muted","size":11}]}
---
Tre architetture di catena. Le catene lineari si allineano e formano regioni cristalline; le ramificazioni ostacolano l'ordine e abbassano densità e rigidità; i legami covalenti fra catene diverse, nella reticolazione, formano un'unica rete tridimensionale che non fonde.
:::

## Il quadro riassuntivo {#quadro}

Il registro delle catene chiude il capitolo con la tabella che Kasper Nygaard tiene appesa in laboratorio, e che lega cinque grandezze strutturali a cinque proprietà.

| Grandezza strutturale | Proprietà che determina |
|---|---|
| massa molare media | resistenza meccanica, viscosità del fuso |
| indice di polidispersione | lavorabilità e fragilità insieme |
| cristallinità | rigidità, opacità, resistenza ai solventi |
| temperatura di transizione vetrosa | temperatura minima di esercizio |
| densità di reticolazione | classe del materiale, elasticità |

Kasper fa notare che le cinque grandezze si misurano tutte in laboratorio, con strumenti che l'avamposto possiede, e che un materiale caratterizzato su tutte e cinque è un materiale di cui si sa prevedere il comportamento.

## Come si misurano le due medie {#misure}

Le due medie si ottengono con tecniche diverse, e la differenza fra le tecniche spiega perché le due grandezze esistano separatamente.

**La media numerale si misura contando le molecole**, attraverso una proprietà colligativa. L'osmometria a membrana misura la pressione osmotica di una soluzione diluita del polimero: la pressione dipende dal numero di particelle per unità di volume, indipendentemente dalla loro dimensione, quindi dà direttamente il numero di molecole e, nota la massa disciolta, la media numerale.

Il metodo ha un limite inferiore e uno superiore. Sotto i cinquemila, le catene attraversano la membrana e la misura fallisce; sopra i cinquecentomila, la pressione diventa troppo piccola per essere misurata con precisione.

**La media ponderale si misura con la diffusione della luce.** Una soluzione di polimero diffonde la luce in misura proporzionale alla massa delle particelle, quindi le catene lunghe contribuiscono più di quelle corte, e il risultato è pesato sulla massa.

**La cromatografia a esclusione dimensionale dà entrambe.** La soluzione attraversa una colonna riempita di un solido poroso, le catene grandi non entrano nei pori e passano subito, quelle piccole vi entrano e si attardano. Il rivelatore all'uscita registra la concentrazione in funzione del tempo, e la curva così ottenuta è la distribuzione completa, dalla quale si calcolano entrambe le medie e l'indice.

La tecnica richiede una taratura con campioni di massa nota, e la taratura vale per il polimero su cui è stata fatta. Il registro delle catene riporta che il reparto mantiene tre tarature, una per il polietilene in triclorobenzene a centoquaranta gradi, una per il polistirene in tetraidrofurano a trentacinque, una per i poliesteri in esafluoroisopropanolo.

## La viscosità come misura rapida {#viscosimetria}

Esiste una quarta via, più rapida delle tre precedenti, che l'impianto usa come controllo di produzione.

La viscosità di una soluzione diluita di polimero cresce con la lunghezza delle catene, secondo una relazione che Staudinger stabilì e che oggi si scrive

$$[\eta] = K \bar{M}_v^{a} ,$$

dove $[\eta]$ è la viscosità intrinseca, cioè l'aumento di viscosità per unità di concentrazione estrapolato a diluizione infinita, mentre $K$ e $a$ sono costanti del sistema polimero-solvente-temperatura.

L'esponente $a$ vale fra 0,5 e 0,8 per i polimeri flessibili e arriva a uno e oltre per quelli rigidi, perché una catena rigida occupa un volume maggiore a parità di massa.

La media che ne risulta, detta viscosimetrica, sta fra la numerale e la ponderale, più vicina alla seconda.

| Metodo | Media ottenuta | Tempo per misura | Taratura necessaria |
|---|---|---|---|
| osmometria | numerale | 4-8 ore | no |
| diffusione della luce | ponderale | 2 ore | no |
| cromatografia | entrambe e la curva | 1 ora | sì |
| viscosimetria | viscosimetrica | 20 minuti | sì |

Il reparto usa la viscosimetria per il controllo di ogni lotto e la cromatografia una volta a settimana, per verificare che la relazione fra viscosità e massa non sia cambiata.

## Un errore di lettura ricorrente {#lettura}

Il registro delle catene dedica una nota a un fraintendimento che si ripresenta.

Due lotti di polietilene hanno la stessa media ponderale, 150 000, e indici rispettivamente di 2,2 e 6,8. Una lettura affrettata conclude che si tratta dello stesso materiale con una dispersione diversa, e la conclusione sbaglia nei fatti.

Le medie numerali valgono 68 000 e 22 100, quindi il secondo lotto contiene una frazione molto maggiore di catene corte, che abbassano la temperatura di rammollimento, migrano in superficie e peggiorano la resistenza alla fessurazione.

Contiene anche, per forza, una frazione di catene molto più lunghe della media, che alzano la viscosità del fuso alle basse velocità di deformazione e rendono difficile lo stampaggio di pezzi sottili.

I due lotti hanno quindi comportamenti diversi in lavorazione e in servizio, pur avendo la stessa media ponderale, e il registro conclude che una media sola descrive un lotto soltanto quando l'indice è noto e stabile.

## Domande {#esercizi}

::: esercizio Le due medie [base]
Perché la massa molare media ponderale è sempre maggiore o uguale a quella numerale?
>>> soluzione
Perché pesa ogni molecola in proporzione alla propria massa, quindi le catene lunghe contribuiscono di più. L'uguaglianza vale soltanto se tutte le catene hanno la stessa lunghezza.
:::

::: esercizio L'indice di polidispersione [medio]
Un campione ha $\bar{M}_n = 40\,000$ e $\bar{M}_w = 120\,000$. Quanto vale l'indice, e che cosa indica?
>>> soluzione
$D = 3{,}0$, cioè una distribuzione larga: il campione contiene sia catene molto lunghe sia catene corte, quindi sarà viscoso da lavorare e fragile all'uso.
:::

::: esercizio Elastomero e termoindurente [medio]
Che cosa distingue un elastomero da un termoindurente, se entrambi sono reticolati?
>>> soluzione
La densità di reticolazione, rada nel primo e fitta nel secondo, e la posizione della transizione vetrosa, che per un elastomero sta sotto la temperatura di esercizio e per un termoindurente sopra.
:::

::: esercizio Le due code [avanzato]
Perché un materiale con indice di polidispersione elevato è insieme viscoso e fragile?
>>> soluzione
Perché contiene entrambe le code della distribuzione: le catene molto lunghe aumentano la viscosità del fuso, rendendolo difficile da lavorare, e le catene corte, troppo brevi per intrecciarsi, costituiscono punti deboli che innescano la frattura.
:::

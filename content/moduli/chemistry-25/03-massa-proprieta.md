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

L'esponente $a$ vale fra 0,5 e 0,8 per i polimeri flessibili e si avvicina a uno per quelli rigidi, perché una catena rigida occupa un volume maggiore a parità di massa.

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

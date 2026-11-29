---
id: m05
titolo: La corda di Melde
sottotitolo: Esperimento nelle serre della colonia, dove una liutaia e uno studente fanno vibrare un filo teso da un peso con un vibratore a frequenza fissa, cercano i pesi che producono uno, due, tre e più fusi, verificano la legge della velocità su una corda e ne ricavano, con un filo di massa nota, la gravità del pianeta
tipo: esperimento
livello: applica
minuti: 45
luogo: sito:serre
concetti: onde stazionarie e modi normali; velocità su una corda; lunghezza d'onda, frequenza e velocità; riflessione; sovrapposizione e interferenza
fonti: Libro della galassia, capitolo «Onde e sovrapposizione», paragrafi «Onde meccaniche: propagazione e trasporto di energia» e «Sovrapposizione, riflessione e onde stazionarie»; F. Melde, sulle vibrazioni delle corde tese (Marburgo, 1860); misure di Davi Brandão, dati di fantasia costruiti per l'esercizio
c-m1: 5e-4*(2*1.2*60)^2/g*1000
c-m2: 5e-4*(2*1.2*60)^2/(4*g)*1000
c-m3: 5e-4*(2*1.2*60)^2/(9*g)*1000
c-m4: 5e-4*(2*1.2*60)^2/(16*g)*1000
c-m5: 5e-4*(2*1.2*60)^2/(25*g)*1000
c-sl: 5e-4*(2*1.2*60)^2/g
c-gg: 5e-4*(2*1.2*60)^2/(5e-4*(2*1.2*60)^2/g)
c-me: 5e-4*(2*1.2*60)^2/9.81*1000
---
## Il banco delle serre {#banco}

Le serre di {{colonia}} sono lunghe gallerie pressurizzate, illuminate e riscaldate, dove l'aria è quella dei blocchi abitativi e si lavora senza tuta. In un angolo, accanto ai tavoli dei semenzai, Mira Sandoval ha un banco da lavoro per gli strumenti musicali della scuola, e vi prepara con Davi Brandão un esperimento classico, ideato nell'Ottocento dal fisico tedesco Franz Melde.

Il dispositivo è semplice. Un vibratore elettrico, una lamina che oscilla avanti e indietro sessanta volte al secondo, tiene legata l'estremità di un filo sottile di nylon. Il filo corre orizzontale per 1,20 metri, passa su una carrucola e regge un piattello su cui si possono appoggiare dei pesi. La tensione del filo è il peso del piattello e dei pesi. Una lampada stroboscopica, che lampeggia sessanta volte al secondo, permette di vedere il filo come fermo.

## L'idea {#idea}

Il vibratore produce sul filo un'onda trasversale di frequenza fissa, 60 hertz. L'onda corre fino alla carrucola, dove il filo non può muoversi, si riflette capovolta e torna indietro; si riflette di nuovo, quasi del tutto, vicino al vibratore, la cui ampiezza è piccolissima. Le onde che vanno e quelle che tornano si sovrappongono. Per la maggior parte delle tensioni il risultato è un tremolio confuso; ma per certe tensioni la sovrapposizione produce un'onda stazionaria, con il filo diviso in fusi, tratti che oscillano con grande ampiezza separati da nodi immobili.

La condizione per l'onda stazionaria è che la lunghezza del filo contenga un numero intero di mezze lunghezze d'onda, $L = n\lambda/2$. La lunghezza d'onda, a frequenza fissa, dipende dalla velocità, $\lambda = v/f$, e la velocità dalla tensione, $v = \sqrt{T/\mu}$. Mettendo insieme le tre relazioni, la tensione che produce $n$ fusi vale

$$T_n = \mu\,\frac{(2Lf)^2}{n^2}.$$

Con un filo di massa per unità di lunghezza $\mu$ nota, la massa da appendere per avere $n$ fusi è $T_n/g$, dove $g$ è la gravità del pianeta.

## Le misure {#misure}

Davi pesa un tratto lungo del filo e ottiene una massa per unità di lunghezza di 0,50 grammi per metro. Poi aggiunge e toglie pesi sul piattello finché il filo si divide in fusi netti e immobili alla luce dello stroboscopio, e annota la massa totale, piattello compreso.

| fusi $n$ | massa appesa misurata (g) | massa prevista (g) |
|---:|---:|---:|
| 1 | 835 | {{m1|0}} |
| 2 | 206 | {{m2|0}} |
| 3 | 93 | {{m3|0}} |
| 4 | 52 | {{m4|0}} |
| 5 | 33 | {{m5|0}} |

L'ultima colonna è calcolata con la gravità del pianeta, {{g|2}} m/s². Le misure seguono la previsione entro qualche grammo, l'incertezza con cui Davi riesce a giudicare quando i fusi sono più netti.

## L'analisi {#analisi}

La previsione dice che la massa appesa è inversamente proporzionale al quadrato del numero di fusi. Davi lo verifica riportando le masse in funzione di $1/n^2$: i cinque punti stanno su una retta che passa per l'origine, con una pendenza di circa {{sl|3}} kg. La relazione è confermata: dimezzando il numero di fusi, la tensione deve quadruplicare, perché la velocità deve raddoppiare.

Mira propone allora di usare l'esperimento al contrario. La pendenza della retta vale $\mu(2Lf)^2/g$. Se si conoscono la massa del filo, la sua lunghezza e la frequenza, la pendenza dà la gravità:

$$g = \frac{\mu\,(2Lf)^2}{\text{pendenza}}.$$

Con i numeri di Davi si ottiene circa {{gg|2}} m/s², la gravità del pianeta. Un filo, un vibratore e qualche peso hanno misurato la stessa grandezza che la prima spedizione misurò con un pendolo. Sulla Terra, con lo stesso filo e la stessa frequenza, per un solo fuso sarebbero serviti circa {{me|0}} grammi: la gravità più forte del pianeta rende ogni peso più efficace a tendere il filo.

## Il filo girato di novanta gradi {#longitudinale}

Mira propone una variante che Melde stesso aveva studiato. Gira il vibratore di novanta gradi, in modo che la lamina oscilli lungo il filo invece che di traverso. Ora il vibratore tira e allenta il filo sessanta volte al secondo, e la tensione oscilla attorno al valore medio. Davi si aspetta che non accada nulla di interessante; invece, con certi pesi, il filo si divide di nuovo in fusi, ma con pesi quattro volte più piccoli di prima per lo stesso numero di fusi.

La spiegazione sta nella frequenza. Il filo, tirato e allentato, oscilla di traverso una volta ogni due cicli del vibratore: si gonfia da una parte quando la tensione cala, torna indietro quando cresce, e si gonfia dall'altra parte al ciclo successivo. La sua frequenza di oscillazione è dunque trenta hertz, metà di quella del vibratore, e per ottenere gli stessi fusi con una frequenza dimezzata basta una velocità dimezzata, quindi una tensione quattro volte più piccola. È un primo esempio di oscillazione parametrica, in cui un sistema viene eccitato facendo variare periodicamente una sua proprietà, qui la tensione, invece di spingerlo direttamente.

## Le fonti d'errore {#errori}

Davi elenca i limiti della misura. La frequenza del vibratore è nota con precisione, ma la sua lamina si muove un poco, e l'estremo del filo vicino al vibratore è un nodo soltanto approssimativo: la lunghezza efficace del filo è un poco diversa da 1,20 metri. Il filo di nylon si allunga sotto tensione, e la sua massa per unità di lunghezza diminuisce un poco quando la tensione cresce; per i pesi più grandi, l'errore è di qualche millesimo. L'attrito della carrucola fa sì che la tensione del filo differisca un poco dal peso appeso. Infine, il giudizio su quale peso dia i fusi più netti è soggettivo: Davi ha ripetuto ogni misura tre volte, aggiungendo e togliendo pesi, e ha preso la media.

Mira aggiunge un'osservazione da liutaia. Il nylon delle corde degli strumenti si comporta allo stesso modo, e una corda appena montata, che si allunga nei primi giorni, perde tensione e scende di nota: per questo le chitarre nuove vanno riaccordate spesso.

## Domande di controllo {#controllo}

::: esercizio Sei fusi [base]
Quale massa bisogna appendere, con lo stesso filo e la stessa frequenza, per ottenere sei fusi?
>>> soluzione
La massa è inversamente proporzionale a $n^2$: $835/36$, circa 23 grammi.
:::

::: esercizio Una frequenza doppia [medio]
Se il vibratore oscillasse a 120 Hz, quale massa produrrebbe un solo fuso?
>>> soluzione
La tensione è proporzionale a $f^2$: con frequenza doppia serve una tensione quadrupla, circa $4 \times 835$ g, cioè più di 3 kg.
:::

::: esercizio Il filo più pesante [medio]
Con un filo di massa doppia per unità di lunghezza, a parità di frequenza e di numero di fusi, come cambia la massa da appendere?
>>> soluzione
Raddoppia: la tensione necessaria è proporzionale a $\mu$, per mantenere la stessa velocità $\sqrt{T/\mu}$.
:::

::: esercizio La gravità dal filo [avanzato]
Su un altro pianeta, con lo stesso filo e lo stesso vibratore, il fuso singolo si ottiene con 600 g appesi. Quanto vale la gravità di quel pianeta?
>>> soluzione
La tensione necessaria è la stessa, circa {{m1|0}} g per {{g|2}} m/s², cioè circa 10,4 N; divisa per 0,600 kg dà circa 17 m/s².
:::

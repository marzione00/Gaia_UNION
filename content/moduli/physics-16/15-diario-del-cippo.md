---
id: m15
titolo: Tre giorni al cippo
sottotitolo: Dal diario di bordo della prima spedizione
tipo: diario
livello: applica
minuti: 15
luogo: minore:cippo, minore:grotta
concetti: misura di g con un pendolo; incertezza di una misura di tempo; dipendenza del periodo da g e dalla lunghezza; pendolo semplice
fonti: Libro della galassia, capitolo «Oscillazioni armoniche», sezione 5.5; il diario e l'equipaggio sono di fantasia
c-Ld: 1
c-Pd: 2*pi*sqrt(Ld/g)
c-n50: 50*Pd
c-bad: 49*Pd
c-gbad: g*(50/49)^2
c-gd: 4*pi^2*Ld/Pd^2
c-dgd: gd*(0.003/Ld+2*0.2/n50)
---
## Giorno 36 {#giorno36}

Vento da ovest per tutta la mattina, raffiche fino a dodici metri al secondo secondo l'anemometro portatile. Abbiamo rinunciato alla misura e abbiamo usato le ore per costruire il riparo: un muretto di pietre a secco alto un metro e mezzo, a semicerchio, aperto verso est. Le pietre si trovano facilmente sul pendio, piatte, di una roccia scura che si spacca in lastre. Mirela dice che il muretto è eccessivo per un filo e un sasso. Le ho ricordato che la misura serve a qualcosa: i sensori inerziali della navetta danno una gravità che ci sembra troppo bassa, e prima di ricalibrarli vogliamo un valore indipendente, ottenuto con un metodo che non dipenda da nessuna elettronica.

Abbiamo piantato fra le pietre l'asta di riserva dell'antenna e vi abbiamo fissato un gancio. Il filo è quello della cassetta delle riparazioni, intrecciato, poco elastico. Il sasso è una sfera quasi perfetta raccolta nel letto del torrente asciutto, di circa trecento grammi.

## Giorno 37 {#giorno37}

Aria calma all'alba. Abbiamo regolato la lunghezza fino al centro della sfera a un metro esatto, controllando tre volte con il metro a nastro: l'incertezza sulla posizione del centro è di circa tre millimetri. Prima serie: cinquanta oscillazioni, ampiezza di pochi gradi, cronometro a mano. Mirela conta, io cronometro.

Il primo tempo è di {{bad|1}} secondi. Ne ricaviamo una gravità di {{gbad|2}} metri al secondo quadrato, più alta del valore dei sensori. Sembra la conferma del nostro sospetto, e Daran propone di ricalibrare subito i sensori. Poi Mirela si accorge di aver contato «uno» al primo passaggio invece di «zero»: le oscillazioni cronometrate erano quarantanove. Con il conteggio corretto il periodo si allunga e la gravità scende. Annoto l'errore perché chi verrà dopo lo eviti: si conta «zero» quando si avvia il cronometro.

Seconda e terza serie, con il conteggio corretto: cinquanta oscillazioni in {{n50|1}} secondi, con scarti di due decimi fra le prove. Il periodo è {{Pd|3}} secondi. Sulla Terra, con lo stesso filo, sarebbe circa due secondi: il pianeta ci rallenta.

## Giorno 38 {#giorno38}

Conti finali, fatti a mano e poi ricontrollati con il calcolatore. Dalla formula $g = 4\pi^2 L/T^2$ otteniamo $g = {{gd|2}}\un{m/s^2}$. L'incertezza viene soprattutto dal cronometro: due decimi di secondo su {{n50|0}} secondi, che contano il doppio perché il periodo è al quadrato, più tre millimetri su un metro. In totale circa {{dgd|2}} metri al secondo quadrato.

Il valore concorda con quello dei sensori inerziali entro l'incertezza. La gravità sembrava bassa perché è bassa: questo pianeta ne ha poco più di tre quarti di quella terrestre. Abbiamo deciso di non ricalibrare nulla.

Prima di ripartire abbiamo trasformato il riparo in un cippo: abbiamo chiuso il semicerchio di pietre attorno all'asta e fissato una targa con la data, il nostro nome e il risultato. Mirela ha inciso sotto il valore la formula del pendolo, perché chi passerà di qui possa rifare la misura senza strumenti. Il filo e il sasso li abbiamo lasciati nella cassetta sotto le pietre.

## Commento per lo studente {#commento}

Il diario è inventato, ma ogni dettaglio corrisponde a un problema reale delle misure con il pendolo. Il vento è un disturbo che si evita invece di correggerlo. La lunghezza si misura fino al centro della massa. L'errore di conteggio di un'oscillazione su cinquanta sposta il risultato di circa il 4%, perché il periodo entra al quadrato, e nel diario andava proprio nella direzione che l'equipaggio si aspettava: un errore che conferma un sospetto è il più insidioso, perché nessuno lo cerca. Resta un errore grossolano, che si riconosce confrontando il risultato con le aspettative e che non va confuso con l'incertezza della misura. Infine, la conclusione dell'equipaggio è un esempio corretto di confronto fra due misure indipendenti: i due valori concordano entro le incertezze, e quindi nessuno dei due strumenti va corretto.

## Domanda di controllo {#controllo}

::: esercizio L'errore di Mirela [medio]
Perché contare «uno» al primo passaggio fa sovrastimare $g$ di circa il 4%?
>>> soluzione
Al conteggio «cinquanta» sono trascorse soltanto 49 oscillazioni, ma il tempo viene diviso per 50: il periodo calcolato è più corto del vero di un fattore $49/50$, cioè del 2%. Poiché $g \propto 1/T^2$, l'errore su $g$ è circa il doppio, il 4%, per eccesso.
:::

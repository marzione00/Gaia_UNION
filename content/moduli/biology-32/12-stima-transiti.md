---
id: m12
titolo: Quanti transiti servono
sottotitolo: Dal segnale atteso al tempo di telescopio
tipo: stima
livello: applica
minuti: 55
luogo: minore:grotta
concetti: rapporto segnale-rumore; spettro di trasmissione; eclissi secondaria
fonti: registro delle occultazioni di {{colonia}}, quaderno di calcolo; Libro della galassia, capitolo «Atmosfere degli esopianeti e JWST», sezione La spettroscopia di trasmissione
c-gr: g/9.81
c-albp: 100*albedo
---

La grotta sotto la stazione ospita le sessioni di calcolo, dove la temperatura costante permette di usare i terminali portatili senza derive.

## Lo schema {#schema}

| Passo | Operazione |
|---|---|
| 1 | calcolare il segnale atteso, in parti per milione |
| 2 | stimare il rumore per singolo transito, dalla luminosità della stella |
| 3 | dividere il segnale per il rumore per ottenere il rapporto su un transito |
| 4 | elevare al quadrato il rapporto voluto diviso quello ottenuto, per avere il numero di transiti |

Il quarto passo deriva dalla dipendenza del rumore dalla radice del numero di fotoni, quindi dalla radice del numero di transiti.

Il rumore per singolo transito dipende dal numero di fotoni raccolti durante il transito stesso, quindi dalla luminosità apparente della stella nell'infrarosso, dall'area dello specchio, dall'efficienza dello strumento e dalla durata del transito. Per una stella vicina e brillante osservata con uno specchio di sei metri e mezzo, il rumore in una banda larga raggiunge poche decine di parti per milione per transito.

## I numeri {#numeri}

| Bersaglio | Segnale atteso | Rumore per transito | Transiti per cinque deviazioni standard |
|---|---|---|---|
| gioviano caldo, banda dell'acqua | 500 parti per milione | 30 | meno di uno |
| sub-Nettuno con atmosfera leggera | 150 | 40 | 2 |
| pianeta roccioso con atmosfera di azoto | 20 | 30 | 57 |
| {{pianeta}} visto da fuori, banda satura | 22 | 30 | 47 |

L'ultima riga assume un segnale di cinque altezze di scala, cioè 22 parti per milione, e un rumore di trenta: servirebbero quarantasette transiti per una rivelazione a cinque deviazioni standard.

| Grandezza | Valore per {{pianeta}} |
|---|---|
| durata di un transito | 112 minuti |
| periodo | {{year|4}} giorni |
| transiti osservabili in un anno terrestre | circa 15 |
| tempo di osservazione per quarantasette transiti | circa 88 ore, distribuite su oltre tre anni |

L'ultima riga mostra il vero ostacolo: il tempo di calendario supera il tempo di telescopio, perché i transiti si ripetono ogni ventitré giorni e mezzo.

## Il confronto con l'eclissi {#eclissi}

| Metodo | Segnale | Rumore per evento | Eventi necessari |
|---|---|---|---|
| trasmissione, cinque altezze di scala | 22 parti per milione | 30 | 47 |
| eclissi a quindici micrometri, differenza fra atmosfera e roccia nuda | 32 | 25 | 16 |

La seconda riga richiede un terzo degli eventi, e per questo i programmi dedicati ai pianeti rocciosi misurano le eclissi invece degli spettri di trasmissione.

La differenza fra i due metodi merita una nota di principio. In trasmissione si cerca una variazione della profondità con la lunghezza d'onda, quindi il segnale è la differenza fra due bande dello stesso spettro e molti errori comuni si cancellano. In emissione si cerca invece una profondità assoluta a una lunghezza d'onda, da confrontare con una previsione: il confronto dipende dal modello della stella e dall'albedo assunta per il pianeta, quindi il risultato ha un'incertezza sistematica che nessun numero di eventi riduce.

## La scelta dei bersagli {#bersagli}

| Fattore | Effetto sul numero di transiti necessari |
|---|---|
| luminosità della stella | il rumore decresce come la radice del flusso |
| raggio della stella | il segnale cresce con il suo inverso al quadrato |
| massa molare media dell'atmosfera | il segnale decresce in proporzione |
| periodo orbitale | fissa quanti transiti si ottengono per anno |
| durata del transito | fissa i fotoni raccolti per evento |

Le cinque righe entrano nelle metriche usate per ordinare i bersagli, come quella proposta nel 2018 da Eliza Kempton e collaboratori, proporzionale al segnale di un'altezza di scala e alla luminosità della stella nell'infrarosso.

Il programma di {{colonia}} applica lo stesso schema alle proprie misure, con una differenza che semplifica il conto: la sorgente è la stella del sistema, osservata attraverso il lembo, quindi il flusso è enorme e il rumore fotonico trascurabile. Il limite locale viene invece dalla stabilità dello strumento e dalla variabilità dell'atmosfera lungo il tramonto, e il registro delle occultazioni riporta per ciascuna misura quale dei due domini.

## Che cosa il conto trascura {#trascura}

Lo schema in quattro passi fornisce un ordine di grandezza e trascura tre elementi che in pratica aumentano il tempo richiesto. Il primo è il tempo di osservazione fuori transito, necessario per stabilire il livello di riferimento e per caratterizzare le derive strumentali: raddoppia all'incirca il tempo per evento. Il secondo è la frazione di osservazioni perdute per ragioni tecniche o per sovrapposizione con altri vincoli di puntamento, stimata attorno al dieci per cento. Il terzo è l'esclusione dei primi minuti di ogni serie, per via della persistenza dei rivelatori.

| Elemento trascurato | Effetto sul tempo richiesto |
|---|---|
| osservazione fuori transito | circa il doppio |
| osservazioni perdute | più dieci per cento |
| esclusione dei primi minuti | più qualche per cento |
| sovrapposizione con altri programmi | variabile |

Il prodotto dei primi tre fattori porta le ottantotto ore stimate per {{pianeta}} a circa duecento ore effettive, valore che cambia la valutazione di fattibilità di un programma.

Il conto trascura inoltre un elemento di segno opposto: la possibilità di misurare più bande nella stessa osservazione. Uno strumento che copra simultaneamente da uno a cinque micrometri fornisce in un solo transito le bande dell'acqua, del metano e dell'anidride carbonica, quindi il tempo si divide fra più obiettivi invece di sommarsi. La scelta della modalità osservativa, cioè quale intervallo coprire con quale risoluzione, diventa perciò parte del dimensionamento.

| Scelta | Vantaggio | Svantaggio |
|---|---|---|
| intervallo ampio, risoluzione bassa | più bande per transito | strutture fini non risolte |
| intervallo stretto, risoluzione alta | forma delle bande | una banda per programma |
| due strumenti in osservazioni separate | copertura completa | doppio tempo |

La terza riga descrive la strategia adottata per i bersagli più importanti, e spiega perché alcuni pianeti abbiano richiesto decine di ore ciascuno.

Il programma di {{colonia}} applica lo stesso ragionamento alle proprie campagne, dove il vincolo è il numero di tramonti utili per stagione invece delle ore di telescopio. Un tramonto fornisce undici minuti di misura, e la stagione di osservazione ne offre circa centoventi: la scelta fra coprire molte bande con risoluzione bassa o poche bande con risoluzione alta si ripresenta identica, e il registro la documenta per ogni campagna.

## Domande {#esercizi}

::: esercizio La radice del numero [base]
Perché il numero di transiti cresce con il quadrato del rapporto segnale-rumore voluto?
>>> soluzione
Perché il rumore decresce come la radice del numero di fotoni, quindi come la radice del numero di transiti: per migliorare di un fattore cinque servono venticinque volte più transiti.
:::

::: esercizio Il tempo di calendario [medio]
Perché per {{pianeta}} il tempo di calendario supera di molto quello di telescopio?
>>> soluzione
Perché ogni transito dura 112 minuti e si ripete ogni {{year|4}} giorni: quarantasette transiti richiedono circa ottantotto ore di osservazione distribuite su oltre tre anni.
:::

::: esercizio L'errore sistematico dell'emissione [avanzato]
Perché la misura in emissione ha un'incertezza che il numero di eventi non riduce?
>>> soluzione
Perché il risultato consiste nel confronto fra una profondità misurata e una previsione, e la previsione dipende da grandezze assunte. La profondità dell'eclissi contiene il rapporto fra le radianze del pianeta e della stella, quindi richiede un modello dello spettro stellare, che per una nana rossa si discosta da un corpo nero nell'infrarosso medio. Richiede inoltre un'albedo assunta per il pianeta, perché la temperatura dell'emisfero diurno dipende da quanta radiazione viene assorbita. Sommare più eclissi riduce il rumore statistico e lascia intatti questi contributi sistematici, che vanno affrontati con misure indipendenti dello spettro stellare e con osservazioni a più lunghezze d'onda. In trasmissione il problema si attenua, perché la misura è una differenza fra bande dello stesso spettro e gli errori comuni si cancellano.
:::

## Fonti {#fonti}

Registro delle occultazioni di {{colonia}}, quaderno di calcolo. Libro della galassia, capitolo «Atmosfere degli esopianeti e JWST», sezione La spettroscopia di trasmissione.

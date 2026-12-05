---
id: m04
titolo: Il registro della stazione Lisol
sottotitolo: Il registro orario di una stazione meteorologica come immagine di una funzione: a ogni ora una sola temperatura, con un codominio più ampio dei valori registrati, una lettura al contrario che smette di essere una funzione e una catena di conversioni che anticipa la composizione
tipo: analogia
livello: base
minuti: 30
luogo: sito:stazione
concetti: funzione, dominio e codominio; immagine; funzione inversa; composizione di funzioni
fonti: Matematica di base, dispensa del corso, capitolo «Funzioni», paragrafi «Dominio, codominio e immagine», «Iniettività, suriettività e possibilità di invertire» e «Comporre funzioni e controllare gli ingressi»; per il termometro a resistenza di platino, la norma internazionale IEC 60751
---
## Il registro {#registro}

La Stazione meteorologica Lisol lavora da sola, e i tecnici di {{colonia}} la visitano una volta al mese per scaricare i dati e pulire i sensori. Al suolo misura in media {{Tc|0}} gradi e {{pBar|2}} bar. Questo mese Benedetta Marangoni e Tobia Ranuzzi accompagnano il tecnico di turno, e Benedetta usa il registro della stazione per spiegare che cos'è una funzione senza scrivere formule.

Il registro di una giornata riporta una temperatura ogni due ore dell'orologio della colonia:

| ora | 0 | 2 | 4 | 6 | 8 | 10 | 12 | 14 |
|---|---|---|---|---|---|---|---|---|
| °C | 6,8 | 6,1 | 7,5 | 12,4 | 15,0 | 13,1 | 9,6 | 7,5 |

## Un'ora, un valore {#definizione}

Il registro è un'immagine fedele della definizione di funzione. Ogni riga ha un'ora e una sola temperatura: la stazione non scrive mai due valori accanto alla stessa ora. Le ore sono gli ingressi, le temperature le uscite, e la regola che lega le une alle altre è la misura del sensore.

Tobia nota che alle 4 e alle 14 il registro riporta lo stesso valore, 7,5 gradi. Benedetta risponde che anche questo è compatibile con la definizione: due ingressi diversi possono avere la stessa uscita. Vietato sarebbe il contrario, cioè due temperature diverse scritte accanto alla stessa ora. Se succedesse, il tecnico penserebbe a un guasto, perché in un dato istante l'aria intorno al sensore ha una sola temperatura.

Il dominio di questa funzione è l'insieme delle ore registrate. Se il sensore si guasta per qualche ora, quelle ore escono dal dominio: per loro manca un valore, e chi legge il registro non può inventarlo. Tobia pensa a una formula che eviti il problema, e Benedetta lo ferma: una formula potrebbe stimare i valori mancanti, ma la stima va dichiarata, perché il registro contiene soltanto ciò che è stato misurato.

## Il codominio e i valori registrati {#immagine}

La colonna delle temperature potrebbe contenere in teoria qualunque numero dell'intervallo che il sensore sa misurare, dai $-50$ ai $+60$ gradi. Questo insieme di valori possibili corrisponde al codominio. I valori effettivamente scritti nella giornata, da 6,1 a 15,0 gradi, formano l'immagine, molto più piccola. Il codominio dice di che tipo sono le uscite; l'immagine dice quali sono state raggiunte.

## Leggere al contrario {#inversa}

Il tecnico chiede a Tobia a che ora la temperatura era di 7,5 gradi. Il registro dà due risposte, le 4 e le 14. La lettura al contrario, dalla temperatura all'ora, assegna due uscite allo stesso ingresso, e quindi non definisce una funzione. Per poter leggere il registro al contrario senza ambiguità bisognerebbe che ogni temperatura comparisse una sola volta, cioè che la funzione fosse iniettiva.

Benedetta suggerisce un rimedio. Se si considerano soltanto le ore del mattino, dalle 2 alle 8, le temperature crescono a ogni riga: 6,1, 7,5, 12,4, 15,0. Su quell'intervallo ogni temperatura compare una volta sola, e la lettura al contrario diventa una funzione: a 7,5 gradi corrisponde soltanto l'ora 4. Restringere il dominio a un tratto in cui i valori crescono, o calano, è il modo abituale per rendere invertibile una funzione.

## Una catena di conversioni {#catena}

Il tecnico apre il sensore e mostra un filo di platino. La stazione misura la resistenza elettrica del filo, che cresce con la temperatura; per i termometri di questo tipo, chiamati Pt100, la norma internazionale fissa una resistenza di 100 ohm a zero gradi, e nell'intervallo delle temperature ambientali la relazione è quasi lineare:
$$R(T)\approx100\,(1+0{,}00385\,T)\ \text{ohm}.$$
La stazione conosce la resistenza e deve ricavare la temperatura, quindi usa la funzione inversa: $T=(R/100-1)/0{,}00385$. A 104,8 ohm corrispondono circa 12,5 gradi.

La colonia, a sua volta, usa la temperatura per calcolare quanta energia serve a riscaldare i baccelli abitativi. Dalla resistenza alla temperatura, dalla temperatura al riscaldamento: ogni passaggio è una funzione che riceve l'uscita del passaggio precedente. Benedetta chiama questa catena composizione, e anticipa la regola che la governa: ogni anello deve ricevere un ingresso ammesso. Una resistenza fuori dall'intervallo di taratura produrrebbe una temperatura senza significato, e il riscaldamento calcolato da quella temperatura sarebbe sbagliato.

## Un registro con due colonne {#due}

Il registro completo della stazione ha anche una colonna per la pressione. Temperatura e pressione sono due funzioni con lo stesso dominio, le ore registrate, e ciascuna supera da sola la prova della definizione. Tobia prova a mettere in relazione direttamente le due colonne, la pressione in funzione della temperatura, e scopre che la stessa temperatura, 7,5 gradi, compare accanto a due pressioni diverse, una al mattino e una al pomeriggio. La relazione fra le due colonne non è una funzione della temperatura. Benedetta spiega che due grandezze legate allo stesso ingresso, l'ora, possono restare prive di un legame diretto: il legame passa attraverso il tempo, e va letto riga per riga.

## Dove il registro non basta {#limiti}

Benedetta chiede alla classe di cercare i limiti dell'analogia. Il registro contiene un numero finito di righe, mentre una funzione definita da una formula può avere infiniti ingressi, come tutti gli istanti di una giornata. Il registro riporta valori misurati, con un errore di qualche decimo di grado, mentre una funzione matematica assegna valori esatti. Il registro, infine, si limita a elencare i valori e tace sulla regola che li produce: la stessa colonna di numeri potrebbe provenire da leggi diverse, e fra le 4 e le 6 la temperatura potrebbe essere salita in modo regolare oppure con un balzo. Per passare dal registro a una formula serve un'ipotesi sul tipo di legge, da controllare con nuove misure.

## Che cosa resta {#bilancio}

Una funzione associa a ogni ingresso una sola uscita, come un registro che accanto a ogni ora scrive una sola temperatura. Le ore senza misura stanno fuori dal dominio, il codominio raccoglie i valori possibili e l'immagine quelli raggiunti. La lettura al contrario è una funzione soltanto se ogni uscita compare una volta, e restringere il dominio a un tratto monotono la rende possibile. La catena dal sensore al riscaldamento anticipa la composizione. Due colonne con lo stesso ingresso restano, in generale, prive di un legame funzionale diretto. L'analogia si ferma davanti agli infiniti ingressi di una formula, ai valori esatti e alla regola che il registro tace. Prima di ripartire, il tecnico scarica il registro del mese e lo invia alla colonia.

## Domande di controllo {#controllo}

::: esercizio Dominio e immagine del registro [base]
Indica dominio e immagine della funzione descritta dal registro della giornata.
>>> soluzione
Il dominio è l'insieme delle ore $\{0,2,4,6,8,10,12,14\}$. L'immagine è l'insieme dei valori registrati $\{6{,}1;\,6{,}8;\,7{,}5;\,9{,}6;\,12{,}4;\,13{,}1;\,15{,}0\}$: sette valori, perché 7,5 compare due volte.
:::

::: esercizio La resistenza [base]
Quale resistenza misura il sensore a 20 gradi? E quale temperatura corrisponde a 96,15 ohm?
>>> soluzione
$R(20)=100\,(1+0{,}077)=107{,}7$ ohm. Con l'inversa, $T=(0{,}9615-1)/0{,}00385=-10$ gradi.
:::

::: esercizio Una lettura al contrario [base]
Nel tratto pomeridiano, dalle 8 alle 14, la lettura al contrario è una funzione? Perché?
>>> soluzione
Sì: dalle 8 alle 14 le temperature calano a ogni riga, 15,0, 13,1, 9,6 e 7,5, e ogni valore compare una sola volta. A 7,5 gradi corrisponde, in quel tratto, soltanto l'ora 14.
:::

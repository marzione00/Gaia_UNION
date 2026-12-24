# Arrivo sulla superficie

Questo file è generato da `node scripts/documenti/arrivo.mjs`; `tests/mondi/arrivo.test.mjs` ne controlla la forma e la coerenza. Misura il 2026-11-29, Node.js 22.23.4, 2 processori Intel(R) Xeon(R) Processor @ 2.10GHz.

Dalla 1.81.0 la superficie di un pianeta si prepara in un worker del browser, un secondo thread accanto a quello che disegna la scena. Il worker riceve la richiesta mentre sullo schermo c'è l'orbita del pianeta e costruisce la superficie con la zona, le prime 3 griglie del terreno attorno alla vista delle stazioni e le maglie delle specie, degli edifici, degli abitanti, dei lampioni e delle condotte della colonia e del rover. All'atterraggio il thread principale riceve questi dati con i buffer trasferiti, senza copiarli, e carica le maglie. Dopo l'atterraggio il worker costruisce anche i modelli dei siti, dei luoghi rari e dei luoghi minori via via che la camera si avvicina, al più 4 lavori fra quelli in corso e quelli in coda. Senza worker, come nei test in Node o in un browser che li rifiuta, tutto si costruisce sul thread principale come fino alla 1.80.0.

La misura apre 13 superfici, un pianeta ogni dieci, nei due modi, e disegna 240 fotogrammi dopo ciascun atterraggio con la camera delle stazioni. L'orologio conta il tempo del thread principale, esclusi il caricamento delle maglie sulla scheda grafica e il lavoro svolto nel worker. In Node il worker è un oggetto con la stessa interfaccia, che esegue i lavori fra un fotogramma e l'altro, fuori dall'orologio; l'orologio conta la ricezione dei risultati, fatta con `structuredClone` e i buffer trasferiti come in `postMessage`.

Senza worker il thread principale si ferma all'atterraggio da 374 ms a 924 ms, in mediana 574 ms, e nei fotogrammi seguenti 12 fotogrammi su 3120 superano 33 ms; il peggiore dura 48,9 ms. Con il worker la ricezione e l'apertura della superficie richiedono da 28 ms a 73 ms, in mediana 52 ms, e nessuno dei 3120 fotogrammi supera 33 ms; il peggiore dura 19,9 ms. Il worker impiega da 374 ms a 860 ms per una superficie, in mediana 546 ms, e la ricezione di un modello richiede al più 0,2 ms.

| Pianeta | Senza worker: attesa | Peggior fotogramma | Oltre 33 ms | Con il worker: ricezione | Apertura | Peggior fotogramma | Oltre 33 ms | Superficie nel worker | Modelli ricevuti |
|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 619 ms | 43,9 ms | 2 | 4 ms | 49 ms | 13,6 ms | 0 | 597 ms | 20 |
| 11 | 690 ms | 41,4 ms | 1 | 3 ms | 69 ms | 16,4 ms | 0 | 598 ms | 30 |
| 21 | 755 ms | 48,9 ms | 2 | 3 ms | 31 ms | 18,6 ms | 0 | 860 ms | 21 |
| 31 | 924 ms | 31,2 ms | 0 | 3 ms | 32 ms | 12,5 ms | 0 | 374 ms | 32 |
| 41 | 632 ms | 33,8 ms | 1 | 3 ms | 52 ms | 12,6 ms | 0 | 515 ms | 26 |
| 51 | 572 ms | 27,4 ms | 0 | 4 ms | 69 ms | 19,9 ms | 0 | 563 ms | 18 |
| 61 | 513 ms | 39,7 ms | 1 | 12 ms | 29 ms | 15,4 ms | 0 | 606 ms | 18 |
| 71 | 544 ms | 32,8 ms | 0 | 5 ms | 37 ms | 13,7 ms | 0 | 457 ms | 18 |
| 81 | 543 ms | 20,8 ms | 0 | 4 ms | 48 ms | 14,5 ms | 0 | 587 ms | 31 |
| 91 | 374 ms | 34,4 ms | 1 | 3 ms | 48 ms | 12,8 ms | 0 | 383 ms | 28 |
| 101 | 574 ms | 30,0 ms | 0 | 3 ms | 65 ms | 15,5 ms | 0 | 405 ms | 31 |
| 111 | 509 ms | 41,3 ms | 2 | 3 ms | 35 ms | 12,6 ms | 0 | 546 ms | 36 |
| 121 | 613 ms | 35,6 ms | 2 | 3 ms | 25 ms | 12,4 ms | 0 | 481 ms | 28 |

# Prestazioni misurate della serie «Mondi vivi»

Questo documento è generato da `node scripts/documenti/prestazioni-mondi.mjs`; `tests/mondi/mondi.test.mjs` ne controlla la struttura e i limiti. Le superfici di 125 pianeti sono state costruite e disegnate dal codice del sito, con la camera delle stazioni, con la camera che segue l'esploratore mentre corre vicino alla base e con quella che segue il rover a 1,3 km dalla base, alle tre impostazioni grafiche, con l'ecosistema e il giorno in movimento e con la nave dell'esploratore sulla piazzola della base, in discesa con i getti e la polvere nella vista delle stazioni, a terra con la rampa aperta nelle altre due; per ogni vista si misurano 60 fotogrammi da 1/60 di secondo dopo 20 fotogrammi di assestamento. Al posto della scheda grafica c'è il contatore di `scripts/documenti/prestazioni.mjs`, che applica le regole di `src/renderer.js`: chiamate di disegno, triangoli e istanze sono quelli che il sito invia alla scheda. I tempi sono quelli del processore che prepara il fotogramma, misurati su Intel(R) Xeon(R) Processor @ 2.10GHz, Node v22.23.4. I tempi della scheda grafica si misurano nel browser aprendo il sito con `?diagnostica` nell'indirizzo.

## Un fotogramma di superficie

| Vista | Grafica | Tempo medio | 95° percentile | Peggiore | Chiamate di disegno (media / massimo) | Triangoli (massimo) | Istanze (massimo) |
|---|---|---|---|---|---|---|---|
| camera delle stazioni | dettaglio alto | 0,25 ms | 1,22 ms | 116,4 ms | 67 / 98 | 1,14 milioni | 4287 |
| camera delle stazioni | bilanciato | 0,07 ms | 0,20 ms | 7,4 ms | 65 / 96 | 0,85 milioni | 3129 |
| camera delle stazioni | leggero | 0,07 ms | 0,20 ms | 4,9 ms | 62 / 85 | 0,65 milioni | 1968 |
| esploratore in corsa | dettaglio alto | 0,26 ms | 1,83 ms | 11,0 ms | 81 / 113 | 1,20 milioni | 4233 |
| esploratore in corsa | bilanciato | 0,23 ms | 1,67 ms | 5,9 ms | 79 / 111 | 0,92 milioni | 3077 |
| esploratore in corsa | leggero | 0,21 ms | 1,68 ms | 6,3 ms | 76 / 105 | 0,67 milioni | 1917 |
| rover a 1,3 km dalla base | dettaglio alto | 0,64 ms | 3,59 ms | 30,5 ms | 65 / 94 | 0,72 milioni | 2891 |
| rover a 1,3 km dalla base | bilanciato | 0,61 ms | 3,28 ms | 11,9 ms | 64 / 91 | 0,69 milioni | 2677 |
| rover a 1,3 km dalla base | leggero | 0,59 ms | 3,32 ms | 11,2 ms | 62 / 85 | 0,66 milioni | 2468 |

Il tempo medio è la media sui pianeti del tempo medio di ciascuno; il 95° percentile e il peggiore riguardano i singoli fotogrammi. Il pianeta più lento da preparare è «Onde di materia, atomi e righe spettrali» (pianeta 122), con 2,57 ms in media (camera delle stazioni, dettaglio alto); il più ricco di triangoli è «Sorgenti idrotermali e metabolismo primordiale» (pianeta 84), con 1,20 milioni, e quello con più chiamate di disegno «Dagli zeri alla struttura di un polinomio» (pianeta 12), con 113. Con il dettaglio alto la preparazione richiede in media 0,25 ms con la camera delle stazioni, 0,26 ms con l'esploratore e 0,64 ms con il rover lontano, su 16,7 ms di un fotogramma a 60 al secondo. In corsa l'esploratore sposta la camera e gli individui si ridistribuiscono fra i due livelli di dettaglio ogni 6 unità; dalla 1.70.0 il terreno segue la camera, e il rover a 10 m/s ricostruisce la griglia più fine ogni 2 unità, cioè circa tre volte al secondo, calcolando soltanto le file di punti nuove. Dalla 1.71.0 ogni punto fuori dal quadrato delle stazioni somma le forme dei biomi vicini, e le rocce dei biomi si rigenerano quando la camera entra in un nuovo gruppo di 64 unità; dalla 1.72.0 negli stessi gruppi nascono le piante e gli animali della zona, che si aggiungono alle istanze delle loro specie. Dalla 1.73.0 i siti della zona entro 1050 unità dalla camera hanno un modello semplificato, costruito uno per fotogramma a partire dal più vicino, e quello dettagliato entro 200 unità. Dalla 1.74.0 lo stesso vale per i luoghi rari, e i modelli semplificati di siti e luoghi rari di ogni quarto della zona sono uniti in una sola mesh: costano al più quattro chiamate di disegno, più una per ogni modello dettagliato entro 70 unità dalla camera.

Le impostazioni più leggere disegnano sette o quattro individui su dieci e avvicinano i modelli dettagliati alla camera, quindi riducono i triangoli e le istanze; le chiamate di disegno cambiano poco, perché ogni specie, ogni tipo di edificio e ogni figura di abitanti è una chiamata con istanze per livello. I limiti controllati dai test per un fotogramma di superficie sono 120 chiamate di disegno, 1,30 milioni di triangoli e 6000 istanze.

## Costruzione di una superficie

Alla prima visita di un pianeta il sito costruisce la superficie dalla carta d'identità (terreno, mari, luoghi, colonia e villaggio, specie) e poi le maglie dei modelli, che carica sulla scheda grafica. Le ultime 3 superfici visitate restano in memoria: tornando su una di esse il sito rifà le maglie e riusa la superficie. Dalla 1.77.0 le tre griglie esterne del terreno, oltre 256 unità dal centro della vista, si costruiscono nei fotogrammi seguenti, 10 ms per fotogramma: da 14 a 49 fotogrammi, in mediana 20.

| Fase | Minimo | Mediana | Massimo |
|---|---|---|---|
| Superficie dalla carta | 148 ms | 229 ms | 519 ms |
| Maglie dei modelli | 179 ms | 296 ms | 546 ms |
| Terreno lontano, nei fotogrammi seguenti | 141 ms | 200 ms | 563 ms |
| Memoria delle maglie e delle istanze | 17,5 MiB | 19,5 MiB | 22,4 MiB |

La superficie più lunga da costruire è quella di «Elementi e molecole della vita nello spazio» (pianeta 79), con 932 ms in tutto, la più pesante in memoria quella di «Membrane e protocellule» (pianeta 78), con 22,4 MiB. La memoria conta 4 byte per ogni numero dei vertici e degli indici e 32 byte per ogni istanza. I limiti dei test sono 1500 ms per la costruzione e 64 MiB per la memoria di una superficie.

## Catalogo dei modelli dei mondi

Il catalogo 3D elenca 3430 modelli dei mondi, ricavati in 3 ms dall'indice `content/worlds/modelli.json` e dalle specie delle carte, che la prima volta si calcolano per tutti i pianeti in 252 ms; un modello si costruisce quando lo si apre, prima nella versione semplificata e poi in quella dettagliata.

| Genere | Modelli | Triangoli, dettaglio (min / mediana / max) | Triangoli, versione semplificata (min / mediana / max) | Costruzione (mediana / max) |
|---|---|---|---|---|
| Specie | 1950 | 144 / 564 / 1403 | 60 / 120 / 376 | 0,13 / 2,3 ms |
| Edifici delle colonie | 1201 | 432 / 2067 / 5936 | 196 / 512 / 1356 | 5,11 / 32,8 ms |
| Edifici dei villaggi | 200 | 520 / 868 / 1268 | 114 / 268 / 508 | 0,53 / 2,3 ms |
| Popoli nativi | 40 | 1097 / 1151 / 1319 | 267 / 294 / 342 | 0,32 / 1,9 ms |
| Coloni | 36 | 1232 / 1512 / 1701 | 488 / 536 / 648 | 0,81 / 2,3 ms |
| Rover | 3 | 2292 / 2292 / 2432 | 716 / 716 / 744 | 3,59 / 4,1 ms |

## Esploratore

Un passo dell'esploratore in corsa, con il controllo del suolo, delle pendenze, dell'acqua e degli edifici, richiede 2,0 µs. Il salto si calcola con una formula esatta: 49 cm sulla Terra, da 38 a 69 cm sui 125 pianeti.

## Pianeti uno per uno

Tempo medio di preparazione e chiamate di disegno massime per fotogramma con il dettaglio alto, triangoli massimi e costruzione della superficie.

| Pianeta | Stazioni | Esploratore | Rover lontano | Triangoli (massimo) | Costruzione |
|---|---|---|---|---|---|
| 1 | 0,48 ms · 63 | 0,42 ms · 77 | 0,92 ms · 60 | 0,66 milioni | 886 ms |
| 2 | 0,32 ms · 73 | 0,50 ms · 94 | 1,35 ms · 69 | 1,10 milioni | 892 ms |
| 3 | 0,36 ms · 60 | 0,23 ms · 69 | 0,59 ms · 55 | 0,51 milioni | 574 ms |
| 4 | 0,38 ms · 61 | 0,47 ms · 78 | 0,97 ms · 62 | 0,71 milioni | 556 ms |
| 5 | 0,24 ms · 58 | 0,24 ms · 73 | 0,57 ms · 57 | 0,59 milioni | 684 ms |
| 6 | 0,37 ms · 55 | 0,17 ms · 67 | 0,67 ms · 59 | 0,56 milioni | 430 ms |
| 7 | 0,22 ms · 84 | 0,40 ms · 106 | 0,83 ms · 80 | 1,03 milioni | 647 ms |
| 8 | 0,25 ms · 84 | 0,26 ms · 110 | 0,47 ms · 77 | 0,94 milioni | 511 ms |
| 9 | 0,27 ms · 86 | 0,12 ms · 98 | 0,49 ms · 79 | 1,04 milioni | 562 ms |
| 10 | 0,18 ms · 87 | 0,26 ms · 103 | 0,78 ms · 78 | 0,92 milioni | 431 ms |
| 11 | 0,31 ms · 46 | 0,47 ms · 59 | 0,40 ms · 45 | 0,41 milioni | 454 ms |
| 12 | 0,26 ms · 85 | 0,29 ms · 113 | 0,69 ms · 79 | 1,13 milioni | 804 ms |
| 13 | 0,38 ms · 56 | 0,37 ms · 67 | 0,52 ms · 52 | 0,54 milioni | 531 ms |
| 14 | 0,22 ms · 89 | 0,42 ms · 100 | 0,78 ms · 77 | 1,06 milioni | 559 ms |
| 15 | 0,08 ms · 59 | 0,18 ms · 79 | 0,85 ms · 66 | 0,57 milioni | 396 ms |
| 16 | 0,32 ms · 47 | 0,20 ms · 60 | 0,58 ms · 49 | 0,42 milioni | 478 ms |
| 17 | 0,16 ms · 64 | 0,35 ms · 76 | 0,55 ms · 67 | 0,73 milioni | 610 ms |
| 18 | 0,15 ms · 82 | 0,35 ms · 103 | 0,90 ms · 84 | 1,00 milioni | 484 ms |
| 19 | 0,42 ms · 60 | 0,30 ms · 79 | 0,24 ms · 64 | 0,65 milioni | 377 ms |
| 20 | 0,16 ms · 49 | 0,15 ms · 60 | 0,46 ms · 56 | 0,45 milioni | 438 ms |
| 21 | 0,12 ms · 83 | 0,20 ms · 95 | 0,65 ms · 75 | 0,93 milioni | 857 ms |
| 22 | 0,31 ms · 63 | 0,24 ms · 75 | 0,53 ms · 63 | 0,68 milioni | 746 ms |
| 23 | 0,19 ms · 89 | 0,24 ms · 105 | 0,73 ms · 85 | 1,17 milioni | 526 ms |
| 24 | 0,06 ms · 63 | 0,19 ms · 76 | 0,74 ms · 64 | 0,68 milioni | 476 ms |
| 25 | 0,24 ms · 88 | 0,25 ms · 99 | 0,63 ms · 76 | 1,05 milioni | 469 ms |
| 26 | 0,27 ms · 55 | 0,22 ms · 59 | 0,84 ms · 51 | 0,43 milioni | 673 ms |
| 27 | 0,31 ms · 59 | 0,22 ms · 70 | 0,66 ms · 60 | 0,57 milioni | 541 ms |
| 28 | 0,17 ms · 65 | 0,22 ms · 81 | 0,55 ms · 69 | 0,67 milioni | 577 ms |
| 29 | 0,13 ms · 84 | 0,32 ms · 96 | 0,83 ms · 71 | 1,07 milioni | 700 ms |
| 30 | 0,23 ms · 86 | 0,22 ms · 104 | 0,61 ms · 79 | 1,00 milioni | 460 ms |
| 31 | 0,29 ms · 61 | 0,19 ms · 70 | 0,57 ms · 61 | 0,57 milioni | 345 ms |
| 32 | 0,17 ms · 69 | 0,23 ms · 86 | 1,27 ms · 74 | 0,74 milioni | 706 ms |
| 33 | 0,04 ms · 60 | 0,26 ms · 76 | 0,30 ms · 65 | 0,57 milioni | 516 ms |
| 34 | 0,21 ms · 78 | 0,40 ms · 97 | 1,19 ms · 80 | 0,92 milioni | 567 ms |
| 35 | 0,32 ms · 63 | 0,19 ms · 76 | 0,56 ms · 69 | 0,62 milioni | 677 ms |
| 36 | 0,13 ms · 76 | 0,27 ms · 86 | 0,66 ms · 69 | 0,74 milioni | 515 ms |
| 37 | 0,10 ms · 89 | 0,21 ms · 104 | 0,20 ms · 70 | 0,97 milioni | 419 ms |
| 38 | 0,26 ms · 48 | 0,21 ms · 62 | 0,54 ms · 52 | 0,41 milioni | 564 ms |
| 39 | 0,26 ms · 75 | 0,24 ms · 96 | 1,00 ms · 54 | 0,92 milioni | 616 ms |
| 40 | 0,08 ms · 58 | 0,36 ms · 76 | 0,94 ms · 59 | 0,74 milioni | 677 ms |
| 41 | 0,19 ms · 79 | 0,22 ms · 92 | 0,76 ms · 75 | 0,87 milioni | 710 ms |
| 42 | 0,45 ms · 62 | 0,37 ms · 74 | 0,77 ms · 64 | 0,65 milioni | 388 ms |
| 43 | 0,17 ms · 60 | 0,19 ms · 80 | 0,88 ms · 66 | 0,67 milioni | 422 ms |
| 44 | 0,17 ms · 71 | 0,23 ms · 83 | 0,57 ms · 74 | 0,84 milioni | 394 ms |
| 45 | 0,22 ms · 58 | 0,17 ms · 77 | 0,57 ms · 61 | 0,59 milioni | 426 ms |
| 46 | 0,08 ms · 86 | 0,21 ms · 99 | 0,30 ms · 79 | 1,00 milioni | 675 ms |
| 47 | 0,24 ms · 68 | 0,27 ms · 86 | 0,67 ms · 66 | 0,78 milioni | 495 ms |
| 48 | 0,21 ms · 59 | 0,20 ms · 67 | 0,18 ms · 62 | 0,55 milioni | 387 ms |
| 49 | 0,17 ms · 85 | 0,47 ms · 98 | 0,31 ms · 79 | 0,97 milioni | 503 ms |
| 50 | 0,14 ms · 62 | 0,21 ms · 76 | 0,55 ms · 65 | 0,68 milioni | 445 ms |
| 51 | 0,26 ms · 85 | 0,89 ms · 95 | 0,39 ms · 51 | 0,97 milioni | 720 ms |
| 52 | 0,29 ms · 54 | 0,20 ms · 61 | 0,61 ms · 55 | 0,49 milioni | 714 ms |
| 53 | 0,26 ms · 46 | 0,33 ms · 59 | 0,49 ms · 52 | 0,40 milioni | 569 ms |
| 54 | 0,16 ms · 90 | 0,22 ms · 108 | 0,64 ms · 82 | 1,14 milioni | 710 ms |
| 55 | 0,14 ms · 61 | 0,27 ms · 76 | 0,48 ms · 65 | 0,67 milioni | 487 ms |
| 56 | 0,28 ms · 62 | 0,31 ms · 80 | 1,03 ms · 70 | 0,58 milioni | 510 ms |
| 57 | 0,20 ms · 44 | 0,19 ms · 54 | 0,48 ms · 45 | 0,41 milioni | 629 ms |
| 58 | 0,08 ms · 62 | 0,19 ms · 85 | 0,70 ms · 65 | 0,73 milioni | 446 ms |
| 59 | 0,46 ms · 85 | 0,40 ms · 96 | 0,72 ms · 71 | 1,10 milioni | 616 ms |
| 60 | 0,27 ms · 88 | 0,46 ms · 98 | 0,63 ms · 69 | 1,03 milioni | 659 ms |
| 61 | 0,03 ms · 63 | 0,20 ms · 68 | 0,85 ms · 61 | 0,57 milioni | 718 ms |
| 62 | 0,14 ms · 45 | 0,21 ms · 57 | 1,03 ms · 44 | 0,41 milioni | 440 ms |
| 63 | 1,29 ms · 63 | 0,18 ms · 75 | 0,49 ms · 58 | 0,58 milioni | 415 ms |
| 64 | 0,19 ms · 84 | 0,20 ms · 97 | 0,46 ms · 80 | 1,02 milioni | 512 ms |
| 65 | 0,21 ms · 53 | 0,17 ms · 61 | 0,51 ms · 54 | 0,42 milioni | 375 ms |
| 66 | 0,34 ms · 90 | 0,45 ms · 108 | 0,58 ms · 77 | 1,10 milioni | 600 ms |
| 67 | 0,31 ms · 47 | 0,27 ms · 62 | 0,50 ms · 50 | 0,43 milioni | 688 ms |
| 68 | 0,24 ms · 55 | 0,20 ms · 71 | 0,65 ms · 58 | 0,69 milioni | 584 ms |
| 69 | 0,15 ms · 83 | 0,32 ms · 94 | 0,95 ms · 73 | 1,05 milioni | 732 ms |
| 70 | 0,09 ms · 66 | 0,21 ms · 78 | 0,53 ms · 70 | 0,80 milioni | 553 ms |
| 71 | 0,09 ms · 67 | 0,24 ms · 79 | 0,57 ms · 70 | 0,74 milioni | 648 ms |
| 72 | 0,31 ms · 47 | 0,22 ms · 64 | 0,71 ms · 50 | 0,42 milioni | 644 ms |
| 73 | 0,25 ms · 86 | 0,23 ms · 105 | 0,76 ms · 80 | 1,03 milioni | 530 ms |
| 74 | 0,41 ms · 64 | 0,30 ms · 81 | 0,27 ms · 62 | 0,71 milioni | 673 ms |
| 75 | 0,08 ms · 74 | 0,25 ms · 97 | 0,84 ms · 71 | 0,86 milioni | 868 ms |
| 76 | 0,23 ms · 65 | 0,20 ms · 84 | 0,51 ms · 71 | 0,79 milioni | 520 ms |
| 77 | 0,24 ms · 64 | 0,19 ms · 79 | 0,71 ms · 71 | 0,65 milioni | 649 ms |
| 78 | 0,11 ms · 68 | 0,29 ms · 86 | 0,71 ms · 70 | 0,78 milioni | 569 ms |
| 79 | 0,28 ms · 63 | 0,22 ms · 79 | 0,58 ms · 63 | 0,68 milioni | 932 ms |
| 80 | 0,13 ms · 88 | 0,24 ms · 108 | 0,76 ms · 90 | 1,05 milioni | 494 ms |
| 81 | 0,19 ms · 44 | 0,18 ms · 64 | 0,58 ms · 49 | 0,40 milioni | 809 ms |
| 82 | 0,11 ms · 74 | 0,19 ms · 89 | 0,57 ms · 65 | 0,76 milioni | 420 ms |
| 83 | 0,22 ms · 56 | 0,27 ms · 68 | 0,84 ms · 54 | 0,68 milioni | 580 ms |
| 84 | 0,20 ms · 98 | 0,21 ms · 113 | 0,45 ms · 94 | 1,20 milioni | 562 ms |
| 85 | 0,22 ms · 55 | 0,21 ms · 65 | 0,29 ms · 59 | 0,50 milioni | 431 ms |
| 86 | 0,23 ms · 60 | 0,45 ms · 81 | 0,57 ms · 67 | 0,63 milioni | 474 ms |
| 87 | 0,25 ms · 46 | 0,14 ms · 55 | 0,53 ms · 49 | 0,42 milioni | 500 ms |
| 88 | 0,09 ms · 65 | 0,23 ms · 79 | 0,52 ms · 67 | 0,70 milioni | 572 ms |
| 89 | 0,23 ms · 54 | 0,16 ms · 60 | 0,55 ms · 58 | 0,50 milioni | 491 ms |
| 90 | 0,23 ms · 80 | 0,36 ms · 98 | 0,83 ms · 71 | 0,84 milioni | 578 ms |
| 91 | 0,24 ms · 61 | 0,19 ms · 79 | 0,56 ms · 65 | 0,67 milioni | 449 ms |
| 92 | 0,42 ms · 48 | 0,42 ms · 60 | 0,41 ms · 54 | 0,48 milioni | 559 ms |
| 93 | 0,16 ms · 61 | 0,16 ms · 78 | 0,45 ms · 63 | 0,61 milioni | 388 ms |
| 94 | 0,20 ms · 62 | 0,19 ms · 75 | 0,30 ms · 60 | 0,65 milioni | 429 ms |
| 95 | 0,18 ms · 69 | 0,28 ms · 78 | 0,53 ms · 61 | 0,81 milioni | 749 ms |
| 96 | 0,24 ms · 47 | 0,17 ms · 53 | 0,53 ms · 49 | 0,41 milioni | 488 ms |
| 97 | 0,19 ms · 59 | 0,19 ms · 64 | 0,58 ms · 55 | 0,52 milioni | 622 ms |
| 98 | 0,22 ms · 59 | 0,19 ms · 69 | 0,46 ms · 62 | 0,58 milioni | 474 ms |
| 99 | 0,23 ms · 50 | 0,21 ms · 62 | 0,55 ms · 51 | 0,42 milioni | 385 ms |
| 100 | 0,29 ms · 85 | 0,29 ms · 101 | 0,66 ms · 85 | 1,06 milioni | 548 ms |
| 101 | 0,24 ms · 47 | 0,18 ms · 60 | 0,64 ms · 46 | 0,43 milioni | 554 ms |
| 102 | 0,22 ms · 47 | 0,19 ms · 57 | 0,54 ms · 46 | 0,41 milioni | 652 ms |
| 103 | 0,21 ms · 65 | 0,18 ms · 79 | 0,53 ms · 70 | 0,80 milioni | 489 ms |
| 104 | 0,06 ms · 81 | 0,26 ms · 99 | 0,33 ms · 84 | 1,04 milioni | 717 ms |
| 105 | 0,34 ms · 89 | 0,38 ms · 113 | 0,75 ms · 81 | 1,06 milioni | 533 ms |
| 106 | 0,10 ms · 68 | 0,22 ms · 79 | 0,74 ms · 68 | 1,02 milioni | 450 ms |
| 107 | 0,20 ms · 79 | 0,25 ms · 97 | 0,67 ms · 52 | 1,11 milioni | 793 ms |
| 108 | 0,23 ms · 82 | 0,31 ms · 104 | 0,85 ms · 81 | 0,92 milioni | 454 ms |
| 109 | 0,26 ms · 60 | 0,19 ms · 63 | 0,20 ms · 58 | 0,54 milioni | 607 ms |
| 110 | 0,17 ms · 51 | 0,17 ms · 61 | 0,26 ms · 53 | 0,59 milioni | 499 ms |
| 111 | 0,31 ms · 75 | 0,23 ms · 97 | 0,85 ms · 74 | 0,89 milioni | 639 ms |
| 112 | 0,13 ms · 70 | 0,31 ms · 92 | 0,89 ms · 70 | 0,89 milioni | 678 ms |
| 113 | 0,22 ms · 48 | 0,16 ms · 65 | 0,14 ms · 55 | 0,51 milioni | 460 ms |
| 114 | 0,17 ms · 46 | 0,14 ms · 59 | 0,47 ms · 51 | 0,50 milioni | 482 ms |
| 115 | 0,31 ms · 63 | 0,34 ms · 75 | 0,66 ms · 60 | 0,65 milioni | 407 ms |
| 116 | 0,48 ms · 87 | 0,31 ms · 111 | 0,58 ms · 77 | 1,08 milioni | 462 ms |
| 117 | 0,22 ms · 78 | 0,28 ms · 92 | 0,98 ms · 77 | 0,83 milioni | 594 ms |
| 118 | 0,39 ms · 57 | 0,22 ms · 71 | 0,84 ms · 64 | 0,58 milioni | 657 ms |
| 119 | 0,20 ms · 48 | 0,29 ms · 58 | 0,97 ms · 46 | 0,41 milioni | 547 ms |
| 120 | 0,12 ms · 57 | 0,22 ms · 74 | 0,51 ms · 55 | 0,64 milioni | 404 ms |
| 121 | 0,30 ms · 79 | 0,24 ms · 99 | 0,65 ms · 83 | 1,08 milioni | 570 ms |
| 122 | 2,57 ms · 67 | 0,38 ms · 82 | 0,49 ms · 61 | 0,69 milioni | 385 ms |
| 123 | 0,19 ms · 55 | 0,17 ms · 67 | 0,50 ms · 57 | 0,48 milioni | 405 ms |
| 124 | 0,19 ms · 71 | 0,22 ms · 82 | 1,47 ms · 67 | 0,81 milioni | 484 ms |
| 125 | 0,25 ms · 81 | 0,35 ms · 101 | 1,01 ms · 72 | 0,91 milioni | 616 ms |

---
id: m16
titolo: Glossario del clima planetario
sottotitolo: Le parole del quaderno del clima, con i valori di {{pianeta}}
tipo: glossario
livello: base
minuti: 35
luogo: minore:attrezzatura
concetti: pressione atmosferica; composizione atmosferica; profondità ottica; legge di Beer e Lambert; atmosfera grigia; effetto serra; emissività; gradiente termico verticale; gradiente adiabatico; livello di emissione; convezione; retroazione del ghiaccio e dell'albedo; retroazione del vapore acqueo; sensibilità climatica; equilibri multipli; ciclo dei carbonati e dei silicati; albedo
fonti: quaderno del clima di {{colonia}}; J. F. Kasting, Runaway and moist greenhouse atmospheres and the evolution of Earth and Venus, Icarus, 1988; Libro della galassia, capitolo «Atmosfere, effetto serra e clima», sezione Glossario
c-gr: g/9.81
c-albp: 100*albedo
c-co2p: 100*co2
---

Il deposito dell'attrezzatura atmosferica conserva gli strumenti citati in queste voci, e il glossario riporta per ciascuna il valore misurato su {{pianeta}}.

## Le grandezze dell'atmosfera {#atmosfera}

| Termine | Definizione | Valore locale |
|---|---|---|
| pressione superficiale | peso della colonna per unità di area | {{pBar|4}} bar |
| massa per unità di area | pressione divisa per la gravità | 134 chilogrammi al metro quadrato |
| composizione | frazione in volume dei componenti | {{co2p|1}} per cento di anidride carbonica |
| scala di altezza | quota in cui la pressione cala di un fattore e | 3,7 chilometri |

L'ultima riga discende dalla temperatura media, dalla gravità e dalla massa molare, e il quaderno del clima la confronta con gli 8,5 chilometri terrestri.

| Termine | Definizione |
|---|---|
| profondità ottica | grandezza adimensionale che misura l'opacità di uno strato |
| legge di Beer e Lambert | l'intensità trasmessa cala come l'esponenziale della profondità ottica |
| coefficiente di assorbimento | profondità ottica per unità di massa e di percorso |
| atmosfera grigia | che assorbe allo stesso modo a ogni lunghezza d'onda infrarossa |

L'ultima riga è l'idealizzazione su cui poggia la formula di Eddington, e su {{pianeta}} l'approssimazione regge meglio che sulla Terra perché l'atmosfera contiene un solo gas assorbente.

## Le grandezze termiche {#termiche}

| Termine | Definizione | Valore locale |
|---|---|---|
| temperatura di equilibrio | quella che bilancia assorbimento ed emissione | {{Teq|2}} kelvin |
| temperatura superficiale | quella misurata al suolo | {{T|2}} kelvin |
| effetto serra | differenza fra le due | 7,99 gradi |
| gradiente termico verticale | diminuzione della temperatura con la quota | 11,8 kelvin al chilometro |
| gradiente adiabatico secco | $g/c_p$ | 13,5 kelvin al chilometro |
| livello di emissione | quota da cui il pianeta irraggia verso lo spazio | 0,61 chilometri |

La quarta riga e la quinta differiscono del tredici per cento, e il rapporto fra le due misura quanto la convezione contribuisca al trasporto verticale.

## Le retroazioni {#retroazioni}

| Termine | Segno | Attiva su {{pianeta}} |
|---|---|---|
| retroazione del ghiaccio e dell'albedo | positiva | sì, dominante |
| retroazione del vapore acqueo | positiva | no, atmosfera troppo fredda |
| retroazione delle nubi | incerto | no, nessuna nube |
| emissione di corpo nero | negativa | sì |
| ciclo dei carbonati e dei silicati | negativa | no, manca acqua liquida |

La quarta riga è l'unica retroazione negativa attiva, e da sola stabilizza il clima senza riportarlo sopra il punto di fusione.

| Termine | Definizione | Valore locale |
|---|---|---|
| sensibilità climatica | variazione di temperatura per un raddoppio dell'anidride carbonica | 3,4 gradi |
| fattore di amplificazione | rapporto fra sensibilità con e senza retroazioni | 1,1 |
| equilibri multipli | più stati stabili a parità di condizioni esterne | due, con uno instabile fra essi |
| isteresi | dipendenza dello stato dalla storia | intervallo da 1 035 a 2 484 watt al metro quadrato |

L'ultima riga comprende il flusso attuale di {{S|0}} watt al metro quadrato, e il quaderno del clima la riporta come la definizione operativa di un pianeta a due stati.

## Le grandezze del bilancio {#bilancio}

| Termine | Definizione | Valore locale |
|---|---|---|
| albedo | frazione del flusso riflessa senza essere assorbita | {{albp|0}} per cento |
| flusso stellare | potenza per unità di superficie perpendicolare ai raggi | {{S|0}} watt al metro quadrato |
| emissività | frazione dell'emissione di corpo nero irraggiata | 0,96 per il ghiaccio |
| bilancio radiativo | uguaglianza fra energia assorbita ed emessa | verificato entro l'1 per cento |

La terza riga riguarda la superficie invece dell'atmosfera, e il quaderno del clima raccomanda di non confonderla con la profondità ottica, che descrive il cammino attraverso il gas.

| Termine | Definizione |
|---|---|
| convezione | trasporto di calore per movimento di massa |
| troposfera | regione in cui la convezione contribuisce al trasporto |
| stratosfera | regione in equilibrio radiativo, quasi isoterma |
| tropopausa | quota di passaggio fra le due |

L'ultima riga su {{pianeta}} sta a 11,2 chilometri, e il quaderno annota che la sua definizione è meno netta che sulla Terra perché la convezione locale è debole.

## Gli strumenti citati {#strumenti}

| Strumento | Grandezza | Incertezza |
|---|---|---|
| barometro a capacità | pressione superficiale | 1,2 per cento |
| spettrometro di massa | composizione | 0,8 per cento |
| radiometro infrarosso a bande | profondità ottica | 7 per cento |
| albedometro | albedo locale | 4 per cento |
| rete di sonde nel ghiaccio | temperatura superficiale | 0,2 gradi |
| radiosonde su pallone | profilo verticale | 0,4 kelvin |
| radar da terra e orbitale | spessore della calotta | 20 per cento |

L'ultima riga ha l'incertezza maggiore dell'insieme, e il quaderno del clima annota che deriva dalla densità del ghiaccio, nota male perché contiene polvere in proporzione variabile.

| Grandezza derivata | Strumenti | Incertezza risultante |
|---|---|---|
| temperatura di equilibrio | radiometro e albedometro | 1,4 kelvin |
| effetto serra | sonde e grandezza precedente | 0,5 kelvin |
| gradiente verticale | radiosonde | 0,6 kelvin al chilometro |
| posizione dello stato instabile | albedo per fasce e modello | 0,03 in albedo |

L'ultima riga è la determinazione più elaborata dell'elenco, perché richiede sia le misure di albedo per fasce sia un modello climatico che le colleghi.

## Le relazioni principali {#relazioni}

| Relazione | Espressione | Dove si usa |
|---|---|---|
| legge di Beer e Lambert | $I=I_0e^{-\tau}$ | attenuazione lungo un cammino |
| atmosfera grigia | $T_s=T_{eq}(1+3\tau/4)^{1/4}$ | temperatura superficiale |
| gradiente adiabatico secco | $g/c_p$ | struttura verticale |
| scala di altezza | $RT/(Mg)$ | profilo di pressione |
| massa per unità di area | $p/g$ | quantità di gas in colonna |
| effetto serra per livelli | gradiente per quota del livello | lettura alternativa |

Le sei righe compongono l'insieme minimo che il quaderno del clima richiede a chi lavora sui dati, e la seconda è l'unica che presupponga un modello invece di una legge fisica.

| Relazione | Ipotesi necessarie |
|---|---|
| legge di Beer e Lambert | assorbimento proporzionale al cammino |
| atmosfera grigia | assorbimento uguale a ogni lunghezza d'onda, equilibrio radiativo |
| gradiente adiabatico | espansione senza scambi di calore |
| scala di altezza | atmosfera isoterma |

L'ultima riga è un'ipotesi che nessuna atmosfera reale soddisfa, e il quaderno annota che la scala di altezza va quindi intesa come valore locale invece che come costante del pianeta.

## Domande {#esercizi}

::: esercizio Profondità ottica ed emissività [base]
Qual è la differenza fra profondità ottica ed emissività?
>>> soluzione
La profondità ottica descrive l'opacità di un cammino attraverso il gas; l'emissività descrive quanta parte dell'emissione di corpo nero una superficie irraggia.
:::

::: esercizio I due gradienti [medio]
Che cosa misura il rapporto fra gradiente misurato e gradiente adiabatico?
>>> soluzione
Quanto la convezione contribuisce al trasporto verticale: su {{pianeta}} vale 0,874, quindi il gradiente resta sotto l'adiabatico e la convezione interviene senza dominare.
:::

::: esercizio L'isteresi come definizione [avanzato]
Perché l'intervallo di isteresi definisce un pianeta a due stati?
>>> soluzione
Perché un pianeta ha due stati stabili esattamente quando il flusso che riceve cade dentro quell'intervallo. Sopra il limite superiore solo lo stato libero dal ghiaccio è stabile, perché la calotta si scioglierebbe comunque; sotto il limite inferiore solo lo stato ghiacciato lo è, perché la calotta si formerebbe comunque. Dentro l'intervallo entrambi resistono, e quale si realizzi dipende dalla storia. Su {{pianeta}} l'intervallo va da 1 035 a 2 484 watt al metro quadrato e il flusso attuale vale {{S|0}}, quindi il pianeta si trova nella condizione in cui la posizione orbitale non determina il clima.
:::

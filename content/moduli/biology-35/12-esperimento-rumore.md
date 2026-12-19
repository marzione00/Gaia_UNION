---
id: m12
titolo: Misurare il rumore di fondo
sottotitolo: Un'antenna, un ricevitore e la carta del cielo radio
tipo: esperimento
livello: base
minuti: 55
luogo: sito:spedizione
concetti: temperatura di sistema; rapporto segnale rumore; interferenza di origine umana
fonti: registro dell'osservatorio di {{colonia}}, protocollo didattico; Libro della galassia, capitolo «Tecnofirme, SETI ed equazione di Drake», sezione Un'esperienza: misurare il rumore di fondo
c-gr: g/9.81
c-dayh: dayH
---

Il campo della spedizione a dodici chilometri dall'osservatorio, allestito per le uscite di rilevamento, ospita l'esercitazione sul rumore di fondo, perché la sua distanza dalla colonia riduce le interferenze.

## Che cosa si misura {#misura}

L'esercitazione misura la temperatura di rumore che un'antenna raccoglie in funzione della direzione, costruendo una carta grossolana del cielo radio. Il risultato mostra che il fondo non è uniforme, e che la sua variazione segue la struttura della Galassia.

| Materiale | Funzione |
|---|---|
| dipolo accordato su 150 megahertz | antenna |
| ricevitore con misuratore di potenza | misura |
| carico resistivo a temperatura nota | calibrazione |
| supporto orientabile con scala graduata | puntamento |
| cronometro | registrazione dei tempi |

La terza riga costituisce l'elemento essenziale, perché un misuratore di potenza fornisce un numero arbitrario e la conversione in temperatura richiede un riferimento.

## La calibrazione {#calibrazione}

| Passo | Operazione |
|---|---|
| 1 | collegare il carico a temperatura ambiente e registrare la lettura |
| 2 | raffreddare il carico esponendolo all'esterno e registrare la seconda lettura |
| 3 | costruire la retta fra le due letture e le due temperature |
| 4 | collegare l'antenna e convertire le letture in temperatura con quella retta |

Il secondo passo sfrutta una circostanza locale, perché l'esterno si trova a {{T|1}} kelvin e fornisce un secondo punto di calibrazione distante dal primo senza bisogno di azoto liquido.

| Punto di calibrazione | Temperatura | Lettura tipica |
|---|---|---|
| carico interno | 293 kelvin | 1 000 unità |
| carico esterno | 185 kelvin | 712 unità |
| differenza | 108 kelvin | 288 unità |
| scala risultante | 0,375 kelvin per unità | derivata dalle due letture |

L'ultima riga fornisce il fattore di conversione, e la sua incertezza dipende dalla stabilità della lettura durante i dieci minuti necessari a stabilizzare il carico esterno.

## Le misure {#misure}

| Direzione | Temperatura misurata a 150 megahertz |
|---|---|
| zenit, lontano dal piano galattico | da 180 a 220 kelvin |
| verso il piano galattico | da 400 a 700 |
| verso il centro della Galassia | oltre 1 000 |
| verso il suolo | 185, la temperatura della superficie |
| verso la colonia | fuori scala, interferenze |

Le prime tre righe mostrano l'effetto cercato, cioè l'emissione di sincrotrone della Galassia, che a 150 megahertz domina il fondo e varia di un fattore cinque fra le direzioni.

La quarta riga fornisce una verifica utile della calibrazione, perché la superficie si comporta come un corpo nero alla propria temperatura e la lettura deve corrispondere a {{T|1}} kelvin: uno scostamento indica un errore nella retta di calibrazione.

## Il collegamento con la ricerca {#collegamento}

| Risultato dell'esercitazione | Corrispondente nel programma |
|---|---|
| il fondo dipende dalla direzione | la sensibilità di una ricerca varia con il puntamento |
| il fondo cala con la frequenza | la banda dell'acqua è scelta per il suo minimo |
| le interferenze dominano vicino alla colonia | l'osservatorio è schermato da un rilievo |
| la calibrazione richiede un riferimento noto | ogni sessione comincia con una misura di calibrazione |

La prima riga ha una conseguenza pratica che il programma applica: le stelle che si proiettano vicino al piano galattico vengono osservate più a lungo, perché il fondo maggiore richiede più tempo per raggiungere la stessa sensibilità.

| Posizione della stella | Temperatura di sistema effettiva | Tempo per la sensibilità di riferimento |
|---|---|---|
| lontano dal piano galattico | 25 kelvin | 300 secondi |
| a venti gradi dal piano | 29 | 400 |
| sul piano galattico | 38 | 690 |
| verso il centro galattico | 55 | 1 450 |

Le quattro righe mostrano che il tempo cresce con il quadrato della temperatura di sistema, conseguenza diretta dell'equazione del radiometro, e che osservare verso il centro della Galassia costa quasi cinque volte il tempo necessario altrove.

## La variante sulla frequenza {#frequenza}

Per le classi avanzate il protocollo prevede una seconda parte, che misura come il fondo dipenda dalla frequenza invece che dalla direzione. L'esercitazione usa tre dipoli accordati su frequenze diverse e ripete la misura allo zenit, ottenendo la legge di decrescita del fondo galattico.

| Frequenza | Temperatura misurata allo zenit | Contributo galattico previsto |
|---|---|---|
| 50 megahertz | 3 500 kelvin | 3 480 |
| 150 | 200 | 200 |
| 400 | 18 | 15,6 |
| 1 420 | 3,3 | 0,6 |

La quarta riga si discosta dalla previsione, perché a quella frequenza il contributo galattico allo zenit è sceso sotto quello del fondo cosmico a microonde, che vale 2,7 kelvin e che sommato ai 0,6 previsti dà esattamente i 3,3 misurati.

La legge che collega le prime tre righe esprime una decrescita con la frequenza elevata a un esponente prossimo a 2,6, e la sua origine sta nello spettro degli elettroni che producono l'emissione di sincrotrone. Le classi la ricavano riportando i dati su carta logaritmica e misurando la pendenza della retta sui primi tre punti, esercizio che fornisce 2,53 con un'incertezza di circa 0,1, valore compatibile con quello misurato dalle campagne di radioastronomia.

| Passo dell'analisi | Operazione |
|---|---|
| 1 | riportare temperatura e frequenza su scale logaritmiche |
| 2 | tracciare la retta che meglio si accorda ai quattro punti |
| 3 | misurarne la pendenza |
| 4 | confrontare con il valore atteso |

Il quarto passo fornisce l'occasione per discutere il motivo per cui il punto a 1 420 megahertz vada escluso dalla retta, e la ragione sta nel fondo cosmico, che segue una legge diversa e che alle frequenze alte solleva i punti sopra di essa.

Esther Kibaki conclude l'esercitazione con l'osservazione che la lega al ciclo. Il fondo misurato costituisce il rumore contro cui ogni ricerca lavora, e la sua decrescita rapida con la frequenza spiega perché nessuno cerchi segnali deliberati a cinquanta megahertz: a quella frequenza la temperatura di sistema sarebbe dominata dal cielo e supererebbe i tremilacinquecento kelvin, cioè centoquaranta volte quella della parabola nella banda dell'acqua.

## Che cosa l'esercitazione non misura {#nonmisura}

Il protocollo si chiude con l'elenco di quanto la prova lascia fuori, perché le classi tendono a considerarla una versione in piccolo del lavoro dell'osservatorio mentre ne riproduce soltanto una parte.

| Elemento del lavoro reale | Presente nell'esercitazione |
|---|---|
| misura della temperatura di rumore | sì |
| dipendenza dalla direzione e dalla frequenza | sì |
| calibrazione con riferimenti noti | sì |
| separazione in canali stretti | no, il misuratore integra su tutta la banda |
| ricerca di segnali dentro il rumore | no |
| verifica incrociata fra strumenti | no |

Le ultime tre righe descrivono la parte del lavoro che richiede il calcolo, e la loro assenza spiega perché l'esercitazione si svolga in una mattina mentre una sessione di osservazione produce dati per settimane di analisi.

La riga sulla separazione in canali merita un dettaglio, perché costituisce la differenza concettuale maggiore. Il misuratore di potenza dell'esercitazione fornisce un numero per l'intera banda del dipolo, larga alcuni megahertz, quindi un segnale a banda stretta dentro quella banda contribuirebbe per una frazione minima della lettura e resterebbe invisibile. Riprodurre quella parte del lavoro richiederebbe un convertitore e un calcolatore, strumenti che l'esercitazione non impiega per ragioni di tempo.

| Grandezza | Esercitazione | Osservatorio |
|---|---|---|
| larghezza di banda analizzata insieme | alcuni megahertz | 1 hertz per canale |
| numero di canali | 1 | 300 milioni |
| durata di una misura | pochi secondi | 300 secondi |
| sensibilità a un segnale da 1 hertz | nulla in pratica | ottimale |

L'ultima riga chiarisce il punto, e Esther Kibaki la usa per introdurre la sessione successiva sulla ricerca nei dati: misurare il rumore è il primo passo, e cercarvi dentro un segnale è un problema di natura diversa.

## Domande {#esercizi}

::: esercizio Il ruolo del carico [base]
Perché l'esercitazione comincia con un carico a temperatura nota?
>>> soluzione
Perché il misuratore di potenza fornisce un numero arbitrario: servono due punti a temperatura nota per costruire la retta che converte le letture in temperatura.
:::

::: esercizio La variazione del fondo [medio]
Perché la temperatura misurata cambia con la direzione?
>>> soluzione
Per l'emissione di sincrotrone della Galassia, prodotta dagli elettroni che spiraleggiano nei campi magnetici: a 150 megahertz domina il fondo e varia di un fattore cinque fra lo zenit e il centro galattico.
:::

::: esercizio Il costo delle stelle sul piano galattico [avanzato]
Perché osservare verso il centro della Galassia richiede quasi cinque volte più tempo?
>>> soluzione
Perché la sensibilità dipende dalla temperatura di sistema in proporzione diretta e dal tempo di integrazione con la radice, quindi raggiungere la stessa sensibilità con una temperatura maggiore richiede un tempo proporzionale al quadrato del rapporto fra le temperature. Verso il centro galattico il fondo porta la temperatura di sistema effettiva da venticinque a cinquantacinque kelvin, cioè un fattore 2,2, e il tempo necessario cresce quindi di un fattore 4,8: trecento secondi diventano millequattrocentocinquanta. Il programma ne tiene conto nella pianificazione, assegnando tempi diversi alle stelle secondo la loro posizione rispetto al piano galattico, e questo spiega perché l'elenco delle stelle osservate non sia ordinato per sola distanza.
:::

## Fonti {#fonti}

Registro dell'osservatorio di {{colonia}}, protocollo didattico. Libro della galassia, capitolo «Tecnofirme, SETI ed equazione di Drake», sezione Un'esperienza: misurare il rumore di fondo.

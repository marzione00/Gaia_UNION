---
id: m05
titolo: I valori di sostegno di cinque stagioni
sottotitolo: Dati sul bootstrap degli alberi depositati nel registro dei rami
tipo: dati
livello: applica
minuti: 40
luogo: sito:stazione
concetti: sostegno dei rami; nodo; albero filogenetico; allineamento; massima verosimiglianza
fonti: J. Felsenstein, Confidence limits on phylogenies, Evolution, 1985; Libro della galassia, capitolo «L'albero universale e LUCA», sezione Costruire un albero
c-gr: g/9.81
---

La stazione conserva i valori di sostegno di tutti gli alberi depositati, e la tabella che segue li riassume per stagione.

## I numeri {#numeri}

| Stagione | Alberi depositati | Nodi totali | Nodi oltre 70 | Nodi sotto 50 |
|---|---|---|---|---|
| prima | 41 | 712 | 418 | 164 |
| seconda | 58 | 1 043 | 659 | 191 |
| terza | 67 | 1 258 | 854 | 182 |
| quarta | 74 | 1 401 | 1 008 | 157 |
| quinta | 78 | 1 492 | 1 118 | 140 |

La quarta colonna cresce dal 59 al 75 per cento dei nodi, e la quinta cala dal 23 al 9 per cento, quindi gli alberi sono diventati più risolti nel corso delle stagioni.

| Causa del miglioramento | Contributo stimato |
|---|---|
| sequenze più lunghe, da 600 a 1 500 posizioni | circa metà |
| più campioni per gruppo | circa un terzo |
| passaggio alla massima verosimiglianza | il resto |

La prima riga pesa più delle altre due messe insieme, e il dato giustifica la scelta di sequenziare l'intero gene ribosomiale invece di una sua regione.

## La distribuzione {#distribuzione}

| Intervallo di bootstrap | Nodi della quinta stagione | Frazione |
|---|---|---|
| sotto 50 | 140 | 9,4 % |
| 50-70 | 234 | 15,7 % |
| 70-95 | 411 | 27,5 % |
| oltre 95 | 707 | 47,4 % |

L'ultima riga raccoglie quasi metà dei nodi, e sono quelli che separano gruppi noti, dove l'esito era prevedibile; i nodi interessanti stanno nelle due righe centrali.

| Posizione del nodo nell'albero | Bootstrap mediano |
|---|---|
| vicino alle punte | 97 |
| intermedio | 81 |
| profondo, vicino alla radice | 62 |

La terza riga è la regolarità principale di questi dati: i nodi profondi sono i meno sostenuti, perché corrispondono a separazioni antiche, dove la saturazione ha cancellato parte del segnale.

## Le verifiche {#verifiche}

| Controllo | Alberi sottoposti | Topologia riprodotta |
|---|---|---|
| ricostruzione da un secondo operatore | 41 | 38 |
| ricostruzione con metodo diverso | 112 | 104 |
| ricostruzione dopo un anno | 23 | 23 |

La terza riga riguarda alberi rifatti sugli stessi allineamenti archiviati, e il risultato perfetto è atteso, perché verifica la conservazione dei dati invece della robustezza del metodo.

| Discordanza | Casi | Bootstrap del nodo discordante |
|---|---|---|
| fra operatori | 3 | sotto 50 in tutti e tre |
| fra metodi | 8 | sotto 70 in sette casi su otto |

Il caso rimanente della seconda riga riguardava un nodo con bootstrap 88 e si è rivelato un errore di allineamento in una regione ripetuta, corretto il quale i metodi hanno concordato.

| Grandezza | Valore |
|---|---|
| alberi depositati in totale | 318 |
| nodi complessivi | 5 906 |
| nodi collassati in politomia | 834 |
| frazione collassata | 14,1 % |

L'ultima riga è la misura di quanto il protocollo rinunci a concludere: un nodo su sette resta irrisolto nelle figure del programma, e il registro considera questa frazione un indice di onestà invece che di insuccesso.

## Il costo del bootstrap {#costo}

Il ricampionamento richiede di ricostruire l'albero molte volte, e la stazione misura quanto costa.

| Numero di repliche | Tempo di calcolo per albero | Variazione tipica dei valori |
|---|---|---|
| 100 | 40 secondi | ±4 |
| 500 | 3 minuti | ±2 |
| 1 000 | 7 minuti | ±1 |
| 10 000 | 70 minuti | sotto 1 |

La seconda riga è il compromesso che il protocollo adotta per il lavoro di routine, e la quarta viene riservata agli alberi destinati alle relazioni, dove un valore vicino alla soglia di settanta va risolto senza ambiguità.

| Grandezza che influisce sul tempo | Effetto |
|---|---|
| numero di sequenze | cresce più che linearmente |
| lunghezza dell'allineamento | cresce linearmente |
| metodo di ricostruzione | dalla distanza alla verosimiglianza, fattore cento |

La terza riga spiega perché la stazione ricostruisca l'albero di base con la verosimiglianza e calcoli il bootstrap su un metodo più rapido, riportando entrambe le scelte nel registro.

## Che cosa il bootstrap non misura {#limiti}

| Fonte di errore | Rilevata dal bootstrap |
|---|---|
| campione di colonne insufficiente | sì |
| allineamento sbagliato | no |
| modello di sostituzione inadeguato | no |
| paraloghi inclusi per errore | no |
| attrazione dei rami lunghi | no, anzi la conferma |

L'ultima riga è il caso più insidioso: un errore sistematico presente in tutte le colonne compare in tutte le repliche, quindi il nodo sbagliato riceve un sostegno alto, e il registro prescrive per questa ragione di affiancare sempre al bootstrap il confronto fra metodi diversi.

## Il seguito dei nodi deboli {#seguito}

La stazione tiene traccia dei nodi collassati per vedere quanti si risolvano con materiale nuovo.

| Esito dopo due stagioni | Nodi su 834 collassati |
|---|---|
| risolti con sequenze più lunghe | 291 |
| risolti con nuovi campioni dello stesso gruppo | 178 |
| ancora irrisolti | 365 |

La terza riga resta la più numerosa, e il programma la interpreta come il limite del materiale disponibile invece che del metodo, perché i nodi che vi appartengono separano gruppi la cui divergenza è troppo antica per il solo gene ribosomiale.

| Rimedio previsto per i nodi irrisolti | Stato |
|---|---|
| sequenziare altri geni informazionali | avviato su 40 campioni |
| concatenare più geni nello stesso allineamento | previsto |
| sequenziare genomi completi | fuori dalle possibilità della colonia |

L'ultima riga chiude l'elenco con una limitazione pratica, e il registro dei rami la riporta senza commento, come un dato di fatto della stazione.

## Il confronto fra le soglie {#soglie}

Il protocollo usa le soglie di cinquanta e settanta, e la stazione ne ha misurato l'effetto sulle conclusioni depositate.

| Soglia adottata | Nodi riportati come ramificazioni | Nodi collassati |
|---|---|---|
| nessuna | 5 906 | 0 |
| 50 | 5 072 | 834 |
| 70 | 4 020 | 1 886 |
| 95 | 2 946 | 2 960 |

L'ultima riga dimezzerebbe le ramificazioni riportate, e il registro dei rami ha scartato quella scelta perché molte ramificazioni fra gruppi noti e indipendentemente confermate cadono fra 70 e 95.

| Conseguenza della soglia a 95 | Valutazione |
|---|---|
| perdita di ramificazioni confermate da altri caratteri | grave |
| riduzione delle conclusioni errate | nulla nei dati esaminati |
| allungamento delle relazioni | moderato |

La seconda riga è il dato che ha deciso: nessuna delle conclusioni corrette negli ultimi tre anni dipendeva da nodi fra 70 e 95 e nessuna delle due conclusioni errate aveva un nodo sopra 70, quindi la soglia più severa avrebbe tolto informazione senza togliere errori.

## Domande {#esercizi}

::: esercizio Leggere la crescita [base]
Di quanto è cresciuta la frazione di nodi con bootstrap oltre 70 fra la prima e la quinta stagione?
>>> soluzione
Dal 59 per cento (418 su 712) al 75 per cento (1 118 su 1 492), quindi di sedici punti percentuali.
:::

::: esercizio Nodi profondi [medio]
Perché i nodi profondi hanno bootstrap mediano più basso?
>>> soluzione
Perché separano linee divergenti da molto tempo: la saturazione ha cancellato parte delle differenze accumulate, quindi le colonne dell'allineamento che sostengono quei nodi sono poche, e il ricampionamento del bootstrap le omette spesso.
:::

::: esercizio Il caso anomalo [avanzato]
Perché una discordanza su un nodo con bootstrap 88 ha richiesto di rivedere l'allineamento?
>>> soluzione
Perché il bootstrap misura quanto i dati sostengano un nodo, e assume che i dati siano corretti: ricampiona le colonne dell'allineamento, quindi un errore sistematico presente in tutte le repliche produce un valore alto per un nodo sbagliato. Un bootstrap alto con metodi discordanti indica allora un problema a monte, nell'allineamento, invece che una ramificazione incerta.
:::

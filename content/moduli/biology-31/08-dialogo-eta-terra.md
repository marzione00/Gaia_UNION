---
id: m08
titolo: Quanti mondi come il nostro
sottotitolo: Quattro posizioni sulla grandezza più incerta del campo
tipo: dialogo
livello: approfondisci
minuti: 55
luogo: sito:stazione
concetti: preferenze di un metodo; zona abitabile; validazione statistica
fonti: quaderno della specola di {{colonia}}, verbale della riunione di stagione; Libro della galassia, capitolo «Scoprire gli esopianeti», sezione Che cosa abbiamo trovato
c-albp: 100*albedo
---

La stazione di raccolta dati sul versante nord ospita le riunioni di stagione, e il verbale della terza registra una discussione sulla frequenza dei pianeti simili alla Terra.

## Le posizioni {#posizioni}

| Voce | Posizione |
|---|---|
| Awa Diagne | la grandezza si stima soltanto con una correzione esplicita delle preferenze del metodo |
| Ileana Scordato | le incertezze sui raggi stellari dominano, e vanno ridotte prima di ogni stima |
| Taavi Rinne | le velocità radiali potranno confermare i candidati soltanto per le stelle brillanti |
| Bruno Zaccagnini | il valore va presentato alle classi come intervallo invece che come numero |

Le quattro posizioni riguardano il metodo di stima, e nessuna propone un valore preciso.

## Di che cosa si parla {#definizione}

La grandezza in questione è la frazione di stelle che possiede almeno un pianeta roccioso nella zona abitabile, e la sua definizione contiene tre scelte che ne determinano il valore. La prima riguarda i limiti della zona abitabile, che variano fra gli autori di qualche decimo di unità astronomica per una stella come il Sole. La seconda riguarda la definizione di roccioso, che in pratica si riduce a un intervallo di raggi oppure di densità. La terza riguarda il tipo di stelle su cui si calcola la frazione, perché le nane rosse e le stelle simili al Sole danno risultati diversi.

| Scelta | Effetto sul risultato |
|---|---|
| limiti della zona abitabile | fino a un fattore due |
| intervallo di raggi considerato roccioso | fino a un fattore due |
| tipo di stelle | le nane rosse danno frequenze maggiori |
| trattamento dei candidati non confermati | fino a qualche decina per cento |

La prima riga spiega perché valori pubblicati apparentemente discordanti possano riferirsi a popolazioni diverse, e il verbale raccomanda di riportare sempre le tre scelte accanto al numero.

## La correzione delle preferenze {#correzione}

Awa Diagne espone il procedimento in quattro passi. Primo: contare i pianeti rilevati in ciascuna cella di un reticolo di raggio e periodo. Secondo: dividere per la probabilità geometrica di transito, pari al rapporto fra il raggio stellare e quello dell'orbita, che per un periodo annuale attorno a una stella come il Sole vale circa lo 0,47 per cento. Terzo: dividere per l'efficienza della ricerca, cioè per la frazione di pianeti di quella cella che l'algoritmo avrebbe effettivamente trovato nei dati, stimata iniettando transiti artificiali nelle curve di luce reali. Quarto: estrapolare alle celle prive di rilevazioni, operazione che introduce l'incertezza maggiore.

| Passo | Fattore tipico per un pianeta terrestre annuale |
|---|---|
| probabilità geometrica | circa 200 |
| efficienza di rilevazione | fra 2 e 10 |
| prodotto | fra 400 e 2 000 |

L'ultima riga mostra la natura del problema: ogni pianeta rilevato rappresenta fra quattrocento e duemila pianeti reali, quindi un conteggio di pochi oggetti produce una stima con un'incertezza grande.

## Il nodo della discussione {#nodo}

Ileana Scordato sposta l'attenzione sui raggi stellari. La profondità del transito fornisce il rapporto fra i raggi, quindi il raggio del pianeta richiede il raggio della stella, che si ricava da modelli calibrati su parallassi, colori e spettri. Un errore del dieci per cento sul raggio stellare sposta il raggio del pianeta del dieci per cento, e poiché la valle dei raggi separa popolazioni distanti appena il trentatré per cento in raggio, un errore sistematico sposterebbe pianeti da una popolazione all'altra. Il lavoro di Benjamin Fulton e collaboratori del 2017 poggiò proprio su una rideterminazione dei raggi stellari con spettri ad alta risoluzione.

Taavi Rinne aggiunge il vincolo strumentale. La conferma di un candidato terrestre richiede una misura di velocità radiale con precisione di qualche decina di centimetri al secondo, raggiungibile soltanto su stelle brillanti e quiete: la maggior parte delle stelle di Kepler è troppo debole, quindi i candidati restano validati per via statistica invece che confermati per via dinamica. La distinzione conta, perché la validazione statistica assegna una probabilità e lascia una frazione di falsi positivi residui.

## La conclusione della riunione {#conclusione}

Il verbale registra tre decisioni. La prima è presentare sempre la grandezza come intervallo, accompagnato dalle tre scelte di definizione. La seconda è dedicare la stagione successiva alla misura dei raggi delle stelle del campione locale con l'astrosismologia, dove le oscillazioni sono misurabili. La terza è mantenere separati nei registri i pianeti confermati dinamicamente e quelli validati statisticamente, conteggiandoli in due colonne distinte.

| Categoria nei registri del programma | Criterio |
|---|---|
| confermato | massa misurata con velocità radiali o con variazioni dei tempi di transito |
| validato | probabilità degli scenari alternativi stimata e trascurabile |
| candidato | segnale di transito senza verifica completa |

Le tre righe corrispondono alla pratica degli archivi astronomici, e il programma le adotta per rendere confrontabili i propri conteggi con quelli pubblicati.

## Che cosa le nane rosse cambiano nel conto {#nane}

La frazione di stelle con pianeti rocciosi nella zona abitabile assume valori assai diversi secondo il tipo di stella, e le nane rosse presentano tre vantaggi di misura e un problema di interpretazione. Il primo vantaggio è la profondità dei transiti, che cresce con l'inverso del quadrato del raggio stellare: davanti a una stella di 0,196 raggi solari un pianeta terrestre produce un transito di 2 200 parti per milione invece di 84. Il secondo è la brevità dei periodi, perché la zona abitabile cade a frazioni di unità astronomica e i transiti si ripetono ogni pochi giorni. Il terzo è la probabilità geometrica, maggiore per orbite strette.

| Grandezza per un pianeta terrestre nella zona abitabile | Stella simile al Sole | Nana rossa di 0,196 raggi solari |
|---|---|---|
| profondità del transito | 84 parti per milione | circa 2 200 |
| periodo orbitale | un anno | pochi giorni |
| probabilità di allineamento | 0,47 per cento | qualche per cento |
| transiti osservabili in un anno | 1 | decine |

Le quattro righe insieme producono un guadagno di diversi ordini di grandezza nella facilità di rilevazione, e spiegano perché le statistiche sulle nane rosse siano meglio vincolate di quelle sulle stelle solari.

Il problema di interpretazione riguarda l'ambiente. Una zona abitabile stretta e vicina alla stella comporta rotazione sincrona probabile, esposizione a brillamenti intensi e una storia iniziale in cui la stella era assai più luminosa per centinaia di milioni di anni. La frazione misurata riguarda quindi pianeti che si trovano alla distanza giusta, e la domanda sull'abitabilità effettiva resta aperta in modo diverso rispetto alle stelle solari.

Awa Diagne riassume la situazione con una distinzione che il verbale riporta: le nane rosse forniscono la statistica migliore sulla grandezza più facile da misurare, e la grandezza più facile da misurare è anche quella che dice meno sull'abitabilità. Il programma mantiene perciò conteggi separati per tipo spettrale, invece di aggregare il campione.

## Domande {#esercizi}

::: esercizio Le tre scelte [base]
Quali scelte di definizione influenzano la frazione di stelle con pianeti rocciosi nella zona abitabile?
>>> soluzione
I limiti della zona abitabile, l'intervallo di raggi considerato roccioso e il tipo di stelle su cui si calcola la frazione.
:::

::: esercizio Il peso di una rilevazione [medio]
Perché ogni pianeta terrestre rilevato rappresenta centinaia di pianeti reali?
>>> soluzione
Perché il conteggio va diviso per la probabilità geometrica di transito, circa un duecentesimo per un'orbita annuale attorno a una stella come il Sole, e per l'efficienza di rilevazione, fra un mezzo e un decimo: il prodotto dei due fattori sta fra quattrocento e duemila.
:::

::: esercizio I raggi stellari [avanzato]
Perché l'incertezza sui raggi stellari limita lo studio delle popolazioni planetarie?
>>> soluzione
Perché il transito fornisce soltanto il rapporto fra il raggio del pianeta e quello della stella, quindi ogni errore sul secondo si trasferisce per intero al primo. La valle dei raggi, che separa i pianeti rocciosi da quelli con involucro gassoso, cade fra circa 1,5 e 2 raggi terrestri, cioè fra due valori distanti appena il trentatré per cento: un errore sistematico del dieci per cento sui raggi stellari sposterebbe una frazione apprezzabile di pianeti da una popolazione all'altra, riempiendo o svuotando la valle. Per questo le missioni recenti misurano le stelle con l'astrosismologia, che dalle oscillazioni della luce fornisce raggio, massa ed età con precisioni di qualche parte per cento.
:::

## Fonti {#fonti}

Quaderno della specola di {{colonia}}, verbale della riunione di stagione. Libro della galassia, capitolo «Scoprire gli esopianeti», sezione Che cosa abbiamo trovato.

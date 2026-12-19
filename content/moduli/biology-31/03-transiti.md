---
id: m03
titolo: I transiti
sottotitolo: Profondità, durata, probabilità e falsi positivi
tipo: capitolo
livello: approfondisci
minuti: 70
luogo: base
concetti: transito; profondità del transito; durata del transito; probabilità di transito; curva di luce; oscuramento al bordo; falso positivo; validazione statistica
fonti: quaderno della specola di {{colonia}}, modulo dei transiti; Libro della galassia, capitolo «Scoprire gli esopianeti», sezione I transiti
c-albp: 100*albedo
---

La seconda base strumentale ospita i fotometri del programma, e vi si tiene la sessione sui transiti.

## Le tre grandezze {#grandezze}

| Grandezza | Relazione | Che cosa fornisce |
|---|---|---|
| profondità | $\delta=(R_p/R_s)^2$ | il rapporto fra i raggi |
| durata di un transito centrale | $T\approx\dfrac{P}{\pi}\dfrac{R_s}{a}$ | un vincolo sulla densità della stella |
| probabilità di allineamento | circa $R_s/a$ | quante stelle osservare |

Le tre righe dipendono tutte dal rapporto fra il raggio della stella e una lunghezza, e questa è la ragione per cui le stelle piccole favoriscono il metodo.

| Sistema | Profondità | Durata | Probabilità |
|---|---|---|---|
| Terra davanti al Sole | 84 parti per milione | circa tredici ore | 0,47 per cento |
| Giove davanti al Sole | circa l'uno per cento | circa trenta ore | 0,09 per cento |
| {{pianeta}} davanti a {{stella}} | 2 641 parti per milione | 54 minuti | 4,47 per cento |

L'ultima riga supera la prima di trentuno volte sulla profondità e di nove volte e mezzo sulla probabilità, e il modulo sulla stima svolge i calcoli.

Il confronto spiega una scelta strategica delle missioni recenti. Cercare una Terra attorno a una stella come il Sole richiede una precisione fotometrica di qualche decina di parti per milione, mantenuta per anni, e la verifica di un transito all'anno; cercare un pianeta simile attorno a una nana rossa richiede una precisione cento volte minore e fornisce decine di transiti in pochi mesi. Il prezzo riguarda l'ambiente del pianeta, perché le zone abitabili delle nane rosse sono strette e vicine alla stella, con le conseguenze che il volume discute altrove.

## La forma della curva di luce {#forma}

Una curva di luce di transito ha quattro fasi: l'ingresso, durante il quale il disco del pianeta entra nel disco stellare; il fondo, durante il quale il pianeta è interamente proiettato sulla stella; l'uscita, speculare all'ingresso; il livello fuori transito. L'ingresso e l'uscita durano ciascuno il tempo che il pianeta impiega a percorrere il proprio diametro rispetto al bordo stellare, quindi la loro durata rapportata a quella totale fornisce il parametro di impatto, cioè quanto il percorso passi lontano dal centro del disco.

Il fondo non è piatto. La brillanza di una stella diminuisce dal centro del disco verso il bordo, perché al bordo la linea di vista attraversa strati più alti e più freddi dell'atmosfera stellare: il fenomeno prende il nome di oscuramento al bordo, e fa sì che un pianeta che attraversa il centro blocchi più luce di uno che passa vicino al bordo. La curvatura del fondo permette quindi di stimare il parametro di impatto in modo indipendente, e la sua entità dipende dalla lunghezza d'onda, perché l'oscuramento è più marcato nel blu.

| Elemento della curva | Grandezza che fornisce |
|---|---|
| profondità | rapporto fra i raggi |
| durata totale | combinazione di periodo, densità stellare e parametro di impatto |
| durata di ingresso e uscita | parametro di impatto |
| curvatura del fondo | parametro di impatto, dipendenza dalla lunghezza d'onda |
| livello fuori transito | riferimento, contaminazione da stelle vicine |

L'ultima riga importa per i falsi positivi, perché una stella estranea nello stesso pixel diluisce la profondità misurata.

## I falsi positivi {#falsi}

| Scenario | Come imita un transito |
|---|---|
| binaria a eclisse radente | due stelle che si sfiorano producono un calo poco profondo |
| compagna di piccola massa o nana bruna | raggi simili a quello di Giove, quindi profondità plausibile |
| binaria a eclisse di sfondo nello stesso pixel | la luce della stella principale diluisce un calo profondo |
| macchie stellari con la rotazione | variazione periodica di forma diversa |

La terza riga fu la più frequente fra i candidati di Kepler, i cui pixel coprivano circa quattro secondi d'arco.

Gli accertamenti procedono per esclusione. La forma del calo distingue un pianeta, con fondo quasi piatto, da un'eclisse radente, con profilo a V. Il confronto fra transiti pari e dispari rivela una binaria con periodo doppio e due eclissi alternate di profondità diversa. La ricerca di un'eclisse secondaria troppo profonda esclude un pianeta, perché un pianeta riflette ed emette assai meno di una stella. Lo spostamento del centro di luce durante il calo indica che la sorgente variabile è un'altra, vicina. Le immagini ad alta risoluzione cercano compagne non risolte dalla fotometria. La misura della velocità radiale, quando la stella è abbastanza brillante, chiude la verifica fornendo la massa.

Quando la stella è troppo debole per le velocità radiali si ricorre alla validazione statistica: si calcola la probabilità di ciascuno scenario alternativo, tenendo conto di quante binarie e stelle di sfondo ci si attende in quella direzione del cielo, e si accetta il pianeta se la sua probabilità prevale di molto. I sistemi con più candidati risultano particolarmente affidabili, perché l'accumulo di più falsi positivi indipendenti sulla stessa stella è improbabile: nel 2014 Jason Rowe e collaboratori validarono in una volta sola più di settecento pianeti in sistemi multipli, e nel 2016 Timothy Morton e collaboratori, estendendo il metodo ai candidati singoli, altri milleduecentottantaquattro.

## Massa, raggio e densità {#densita}

Il transito fornisce il raggio e le velocità radiali la massa, quindi la densità media e un'indicazione della composizione. Un pianeta di una massa terrestre e un raggio terrestre è roccioso; uno di cinque masse terrestri e due raggi e mezzo ha probabilmente un involucro di gas oppure molta acqua.

| Pianeta | Massa | Raggio | Densità | Lettura |
|---|---|---|---|---|
| Terra | 1 | 1 | 5,51 grammi al centimetro cubo | roccioso |
| {{pianeta}} | {{MRel|3}} | 1,1 | 5,51 | roccioso |
| esempio di sub-Nettuno | 5 | 2,5 | 1,76 | involucro gassoso oppure acqua |

La seconda riga mostra che {{pianeta}} ha la stessa densità media della Terra, quindi una composizione simile, malgrado la posizione assai diversa nel proprio sistema.

La densità da sola lascia aperte più composizioni, perché un involucro di idrogeno sottile e uno strato d'acqua spesso producono effetti simili sul raggio. La distinzione richiede la spettroscopia dell'atmosfera, che il capitolo successivo del volume affronta, oppure vincoli indipendenti sulla storia del sistema.

## Le missioni {#missioni}

| Missione | Periodo di attività | Contributo |
|---|---|---|
| CoRoT | dal 2006 al 2013 | prima ricerca di transiti dallo spazio |
| Kepler | dal 2009 al 2013, poi K2 fino al 2018 | oltre duemilaseicento pianeti confermati |
| TESS | dall'aprile 2018 | quasi tutto il cielo, stelle vicine e brillanti |

Kepler osservò circa centocinquantamila stelle in una regione fra il Cigno e la Lira, misurandone la luce ogni mezz'ora con una precisione di qualche decina di parti per milione.

## Che cosa la durata racconta della stella {#durata}

La durata di un transito dipende dal periodo, dal raggio della stella, dal raggio dell'orbita e dal parametro di impatto, e il raggio dell'orbita si ricava dal periodo e dalla massa stellare con la terza legge di Keplero. Combinando le relazioni, la durata e il periodo insieme forniscono la densità media della stella, cioè la sua massa divisa per il volume, indipendentemente dalla distanza a cui si trova. Il risultato è utile perché la densità stellare si può confrontare con quella prevista dai modelli di evoluzione, e una discordanza segnala un errore nei parametri assunti oppure un'orbita eccentrica.

L'eccentricità introduce infatti un'ambiguità. Un pianeta che transita vicino al perielio si muove più rapidamente, quindi il transito dura meno di quanto un'orbita circolare con lo stesso periodo prevederebbe, e la densità stellare dedotta risulta troppo grande; vicino all'afelio accade il contrario. Il confronto fra la densità dedotta dal transito e quella dedotta dall'astrosismologia fornisce perciò una stima dell'eccentricità, tecnica usata correntemente sui candidati di Kepler per i quali le oscillazioni stellari erano misurabili.

Sulla specola di {{colonia}} la tecnica serve da esercizio, perché i due pianeti interni del sistema transitano entrambi davanti a {{stella}} e le loro durate forniscono due stime indipendenti della stessa densità stellare. Nelle misure della terza stagione le due stime concordano entro il quindici per cento, e Ileana Scordato attribuisce lo scarto residuo all'incertezza sul parametro di impatto del pianeta esterno, il cui transito è radente e quindi di durata assai sensibile alla geometria.

| Grandezza ricavata | Da che cosa |
|---|---|
| densità media della stella | durata e periodo del transito |
| parametro di impatto | rapporto fra la durata di ingresso e quella totale |
| eccentricità | confronto con la densità da astrosismologia |
| raggio del pianeta | profondità e raggio stellare |

La quarta riga ricorda che il raggio assoluto del pianeta dipende dal raggio stellare, quindi da un modello della stella.

## Domande {#esercizi}

::: esercizio La profondità [base]
Perché un pianeta di raggio doppio produce un transito quattro volte più profondo?
>>> soluzione
Perché la profondità è il rapporto fra le aree dei dischi, quindi il quadrato del rapporto fra i raggi.
:::

::: esercizio Il prezzo geometrico [medio]
Perché per trovare pianeti con i transiti occorre osservare moltissime stelle?
>>> soluzione
Perché la probabilità che l'orbita sia allineata vale circa il rapporto fra il raggio stellare e il raggio dell'orbita: 0,47 per cento per la Terra davanti al Sole e 4,47 per {{pianeta}}, quindi la grande maggioranza dei pianeti resta invisibile a questo metodo.
:::

::: esercizio La diluizione [avanzato]
Perché una binaria a eclisse di sfondo imita un transito poco profondo?
>>> soluzione
Perché la fotometria somma la luce di tutte le sorgenti dentro il pixel, e i pixel di Kepler coprivano circa quattro secondi d'arco. Una binaria che si eclissa producendo un calo del venti per cento della propria luce, se contribuisce un ventesimo della luce totale del pixel, produce un calo dell'uno per cento del segnale misurato, cioè una profondità compatibile con un pianeta gigante. La diluizione si riconosce dallo spostamento del centro di luce durante il calo, dalle immagini ad alta risoluzione che risolvono la coppia e, quando possibile, dal confronto della profondità fra bande spettrali diverse, perché una binaria composta di stelle di colore diverso produce profondità diverse.
:::

## Fonti {#fonti}

Quaderno della specola di {{colonia}}, modulo dei transiti. Libro della galassia, capitolo «Scoprire gli esopianeti», sezione I transiti.

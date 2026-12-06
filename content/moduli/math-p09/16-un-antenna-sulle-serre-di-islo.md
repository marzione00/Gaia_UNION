---
id: m16
titolo: Un'antenna sulle serre di Islo
sottotitolo: Le scelte di una comunità che deve dividere le frequenze radio fra i suoi insediamenti, lette con le frequenze; la banda che ogni trasmissione occupa, le bande di guardia, le interferenze, le priorità per le emergenze, il precedente delle regole internazionali terrestri e la scelta della frequenza di campionamento per la musica
tipo: societa
livello: base
minuti: 35
luogo: sito:serre-abbandonate
concetti: campionamento e aliasing; traslazioni, fasi e filtri; fasori, interferenza e battimenti; trasformata discreta di Fourier
fonti: Matematica di base, dispensa del corso, argomento avanzato P09 «Onde, frequenze e ricostruzione», paragrafi «La stessa energia in coordinate diverse», «Fasi che si accordano e traiettorie che ruotano» e «Misure regolari e frequenze indistinguibili»; Unione Internazionale delle Telecomunicazioni, pagine istituzionali sulla storia dell'ente e sul Regolamento delle radiocomunicazioni; la rete radio della colonia e la discussione sono di fantasia
---
## Una torre fra i telai {#serre}

Le serre di Islo furono abbandonate quattordici anni fa, dopo che un fungo parassita aveva distrutto tre raccolti di fila; la luce della stella bastava alle colture, ma l'acqua arrivava dalla colonia {{colonia}}, e la comunità decise di concentrarla altrove. Dentro i telai sfondati le piante di allora si sono riprodotte da sole, senza cure. Le serre sorgono su un'altura, e l'assemblea della colonia propone di montarvi una torre radio che colleghi la città, le miniere, gli avamposti e le stazioni meteorologiche. Arduino Tamburrini, il tecnico delle comunicazioni, deve presentare un piano per dividere le frequenze fra gli utenti, e chiede aiuto alla classe di Gelsomina Rapisarda.

## Ogni trasmissione occupa una banda {#banda}

Arduino spiega il problema con le frequenze. Una trasmissione radio sposta il proprio segnale attorno a una frequenza portante, e il segnale, come ogni segnale che cambia nel tempo, è una somma di oscillazioni. Più rapidamente cambia il segnale, più frequenze contiene: una voce ha bisogno di qualche migliaio di cicli al secondo, un flusso di dati veloce di molti di più. Attorno alla portante la trasmissione occupa quindi una banda di frequenze di larghezza proporzionale alla quantità di informazione trasmessa ogni secondo.

Olindo Ceccarelli ricorda il ricevitore del faro Isver: due trasmissioni si separano bene soltanto se le loro bande non si sovrappongono, e se il ricevitore ascolta abbastanza a lungo da distinguere le frequenze. Se due trasmissioni usano frequenze sovrapposte, i loro contributi si sommano nel ricevitore come fasori, e producono interferenza: battimenti, fruscii, messaggi incomprensibili. Per questo fra un canale e l'altro si lascia una banda di guardia, uno spazio libero che tiene conto dei filtri imperfetti, capaci soltanto di attenuare gradualmente le frequenze indesiderate.

## Chi riceve quanto {#ripartizione}

La torre può usare una certa fascia di frequenze, e la somma delle bande richieste supera lo spazio disponibile. Gli utenti presentano le loro richieste all'assemblea. Le miniere vogliono trasmettere i riassunti delle vibrazioni delle macchine, che dopo l'incidente della miniera Vaora sono considerati indispensabili; l'avamposto di Ernestina Malvezzi vuole inviare fotografie delle mesa e delle dune; le serre chiedono un canale per i sensori di umidità; la colonia vuole un canale di voce sempre libero per le emergenze.

Gelsomina propone di distinguere le esigenze. Alcune richieste si possono ridurre senza perdere ciò che conta: le fotografie si comprimono, conservando i coefficienti delle frequenze basse; le vibrazioni si riassumono con i picchi dello spettro calcolato sul posto. Altre si possono distribuire nel tempo: le fotografie dell'avamposto possono viaggiare di notte, quando le miniere sono ferme. Il canale delle emergenze, invece, deve restare libero e riservato, anche se resta inutilizzato quasi sempre. Nevio Bortolotti osserva che un canale vuoto sembra uno spreco finché non arriva l'emergenza.

L'assemblea discute anche un principio di equità. Arduino calcola che, secondo il volume dei dati, le miniere avrebbero diritto a quasi metà della banda; Filomena Zappalà, coltivatrice delle serre di Pamar, osserva che i sensori delle serre trasmettono poco ma riguardano il cibo di tutti, e chiede che il loro canale abbia la stessa protezione dalle interferenze di quello delle miniere. Gelsomina fa notare che la matematica dice quanta banda serve a ciascuna trasmissione e quanto spazio va lasciato fra i canali; quale uso abbia la precedenza resta una decisione della comunità.

## Il precedente terrestre {#terra}

Arduino racconta come il problema fu affrontato sulla Terra. Nel 1865 venti stati europei fondarono a Parigi l'Unione telegrafica internazionale, per accordarsi sulle regole delle linee telegrafiche che attraversavano i confini. Con l'arrivo della radio l'ente si occupò anche delle onde, e oggi, con il nome di Unione Internazionale delle Telecomunicazioni, è un'agenzia delle Nazioni Unite. Ogni pochi anni una conferenza mondiale aggiorna il Regolamento delle radiocomunicazioni, un trattato che stabilisce quali bande siano destinate alla navigazione aerea e marittima, alle trasmissioni televisive, ai satelliti, alla radioastronomia, alle emergenze. Dentro quelle regole ogni stato assegna poi le frequenze ai propri utenti.

Olindo osserva che anche sulla Terra le frequenze sono una risorsa comune e limitata, come l'acqua delle serre, e che una trasmissione disturbante danneggia tutti quelli che usano la stessa banda, anche lontano. Gelsomina aggiunge che la radioastronomia ha bande protette in cui nessuno deve trasmettere, perché i segnali dal cielo sono milioni di volte più deboli di quelli terrestri: un esempio di uso che non produce profitto e che la comunità internazionale ha deciso di tutelare.

## La musica della colonia {#musica}

Durante la discussione qualcuno chiede se la torre potrà trasmettere anche musica. Arduino coglie l'occasione per un altro esempio di scelta tecnica con conseguenze per tutti. L'orecchio umano percepisce suoni fino a circa ventimila cicli al secondo, e per registrare la musica in forma numerica bisogna campionarla a più del doppio di quella frequenza. I compact disc, introdotti sulla Terra all'inizio degli anni Ottanta, usano 44 100 campioni al secondo, un po' più del doppio di ventimila, con un filtro che elimina prima del campionamento le frequenze più alte, per evitare che si travestano da suoni udibili.

Per trasmettere la musica con poca banda si usano compressioni che scartano le frequenze meno percepibili, sfruttando le proprietà dell'udito. Gelsomina fa notare che anche questa è una decisione con conseguenze: chi progetta la compressione decide che cosa ascolteranno tutti gli altri, e ciò che viene scartato non si recupera.

## Che cosa resta {#bilancio}

Le frequenze radio sono una risorsa comune, divisa in bande la cui larghezza dipende dalla quantità di informazione trasmessa. Le bande di guardia, i filtri e la scelta dei tempi di trasmissione derivano dalle proprietà delle frequenze; le priorità, la protezione delle emergenze e l'equità fra gli utenti sono decisioni della comunità, che sulla Terra si prendono con accordi internazionali. La matematica rende chiare le conseguenze di ogni scelta, e la scelta resta a chi ne subisce gli effetti.

## Domande di controllo {#controllo}

::: esercizio Canali in una fascia [base]
Una fascia di 100 000 cicli al secondo deve ospitare canali di voce larghi 4000 cicli al secondo, separati da bande di guardia di 1000. Quanti canali ci stanno?
>>> soluzione
Ogni canale con la sua banda di guardia occupa 5000 cicli al secondo, quindi ci stanno $100\,000/5000=20$ canali.
:::

::: esercizio Il campionamento dei compact disc [base]
Con 44 100 campioni al secondo, qual è la frequenza più alta rappresentata fedelmente? Quanto margine resta sopra i 20 000 cicli al secondo?
>>> soluzione
La metà della frequenza di campionamento, 22 050 cicli al secondo; il margine è di 2050 cicli al secondo, lo spazio in cui il filtro passa dalla trasmissione all'attenuazione.
:::

::: esercizio Un suono travestito [medio]
Se un suono a 30 000 cicli al secondo arrivasse al registratore senza filtro, con 44 100 campioni al secondo, quale frequenza udibile produrrebbe?
>>> soluzione
$44\,100-30\,000=14\,100$ cicli al secondo, un suono acuto ben udibile che nella musica originale non c'era.
:::

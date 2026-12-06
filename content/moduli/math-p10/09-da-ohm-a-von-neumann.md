---
id: m09
titolo: Da Ohm a von Neumann
sottotitolo: Come le idee di questo pianeta entrarono nella scienza: la legge di Ohm e il ponte di Christie, le leggi di Kirchhoff e gli alberi dei circuiti, la conservazione della massa e la stechiometria di Richter, le strategie miste di Borel e il teorema di von Neumann, la programmazione lineare di Dantzig e la dualità, le passeggiate casuali di Pólya e il loro legame con le reti elettriche
tipo: scoperta
livello: base
minuti: 35
luogo: sito:spedizione
concetti: legge di Ohm e legge dei nodi di Kirchhoff; matrice di composizione e bilanciamento; teorema minimax e valore del gioco; dualità della programmazione lineare; passeggiata casuale e probabilità di arrivo; matrice di incidenza e fattorizzazione del laplaciano
fonti: Matematica di base, dispensa del corso, argomento avanzato P10 «Reti, conservazione e strategie»; E. C. Kirby e altri, What Kirchhoff Actually did Concerning Spanning Trees in Electrical Networks, Croatica Chemica Acta 89 (2016); G. B. Dantzig, Origins of the Simplex Method, Stanford University, 1987; B. von Stengel, Zero-Sum Games and Linear Programming Duality, 2023; P. G. Doyle, J. L. Snell, Random Walks and Electric Networks, 1984
---
## Un campo per misurare {#campo}

Trentotto anni fa quattro persone arrivarono su questo pianeta per preparare la fondazione della colonia {{colonia}}. Vissero per alcuni mesi in pochi moduli, misurando il suolo, l'acqua e la radiazione per decidere dove costruire. Dei moduli oggi restano gli scafi, piegati dal tempo e coperti di polvere. Rosalinda Sanfelice porta qui la classe per la lezione di storia, perché anche le idee di questo percorso nacquero da persone che misuravano: correnti in fili di metallo, pesi di sostanze che reagiscono, partite giocate a carte. Ogni idea, prima di diventare un capitolo di un libro, fu una risposta a una domanda precisa.

## La corrente nei fili {#ohm}

Nel 1827 Georg Simon Ohm pubblicò a Berlino uno studio matematico della catena galvanica, il circuito formato da una pila e da un filo. Ne usciva una legge semplice: la corrente in un conduttore è proporzionale alla differenza di potenziale fra i suoi estremi, e la costante di proporzionalità dipende dal materiale, dalla lunghezza e dalla sezione del filo. Nel giro di pochi decenni la legge divenne la base di tutta l'elettrotecnica.

Pochi anni dopo, nel 1833, il matematico Samuel Hunter Christie descrisse un metodo per confrontare le resistenze di fili di spessori diversi: quattro conduttori disposti a rombo, con uno strumento sensibile lungo una diagonale. Il metodo rimase quasi sconosciuto per un decennio, finché nel 1843 Charles Wheatstone lo presentò alla Royal Society per misurare resistenze sconosciute. Wheatstone ne attribuì l'idea a Christie, ma il dispositivo porta oggi il suo nome. Un modulo di questo percorso ne mostra l'uso in una stazione meteorologica.

## Le leggi dei nodi e dei circuiti {#kirchhoff}

Nel 1845 Gustav Kirchhoff, ancora studente all'università di Königsberg, dove frequentava il seminario di matematica e fisica di Franz Neumann e Carl Jacobi, formulò le due leggi che portano il suo nome. La prima dice che in ogni nodo di una rete la somma delle correnti entranti eguaglia quella delle uscenti; la seconda che, lungo ogni circuito chiuso, le differenze di potenziale hanno somma zero. Con queste leggi, insieme a quella di Ohm, si poteva calcolare la corrente in ogni ramo di una rete qualunque, per quanto intricata.

Due anni dopo, nel 1847, Kirchhoff pubblicò un lavoro su come scegliere le equazioni indipendenti. Per applicare la legge dei circuiti senza ripetizioni scelse un insieme di cammini che collegano tutti i nodi senza formare anelli, quelli che oggi si chiamano alberi ricoprenti, e ricavò da ciascun arco escluso un circuito fondamentale. Un teorema celebre, che conta gli alberi ricoprenti di un grafo con un determinante estratto dalla matrice laplaciana, porta il nome di Kirchhoff; uno studio del 2016 ha mostrato, rileggendo l'articolo originale, che lui non contò mai esplicitamente gli alberi, benché le matrici del suo lavoro contengano già quel risultato. Corradino Scarpellini trova curioso che un teorema prenda il nome da chi non lo enunciò, e Rosalinda gli risponde che in matematica accade spesso.

## Gli atomi che si conservano {#chimica}

Nel 1789 Antoine Lavoisier pubblicò il suo trattato elementare di chimica, in cui la conservazione della massa nelle reazioni diventava un principio di lavoro: pesando con cura reagenti e prodotti, la massa totale restava la stessa. Negli stessi anni, fra il 1792 e il 1794, il chimico tedesco Jeremias Benjamin Richter pubblicò i tre volumi dei suoi principi di stechiometria, una parola che coniò lui stesso dal greco: misura degli elementi. Richter cercava i rapporti fissi in cui gli acidi neutralizzano le basi, ed era convinto che la chimica fosse un ramo della matematica applicata. L'idea che gli atomi si conservino, e che il bilanciamento sia un problema di conteggio, si consolidò con la teoria atomica dell'Ottocento; la sua scrittura come nucleo di una matrice è una formulazione moderna dello stesso principio.

## Le strategie miste {#giochi}

Fra il 1921 e il 1927 il matematico francese Émile Borel pubblicò alcune note sui giochi in cui due giocatori scelgono simultaneamente. Vi compariva per la prima volta, in forma moderna, l'idea di strategia mista: scegliere a caso le proprie mosse, con probabilità calcolate. Borel trovò le soluzioni di alcuni giochi con tre o cinque mosse, ma dubitava che un risultato generale valesse per giochi più grandi.

Nel 1928 John von Neumann, allora a Berlino, dimostrò il teorema minimax nell'articolo «Sulla teoria dei giochi di società»: in ogni gioco a somma zero fra due giocatori con un numero finito di mosse, le strategie miste rendono uguali la migliore garanzia dell'uno e il miglior limite dell'altro. Il teorema è considerato l'atto di nascita della teoria dei giochi. Nel 1944 von Neumann e l'economista Oskar Morgenstern pubblicarono il libro sulla teoria dei giochi e il comportamento economico, che portò queste idee nell'economia e nelle scienze sociali.

## La programmazione lineare e la dualità {#dualita}

Nell'estate del 1947 George Dantzig, che lavorava per l'aviazione statunitense alla pianificazione delle risorse, formulò il problema della programmazione lineare e il metodo del simplesso per risolverlo. Nell'ottobre dello stesso anno descrisse le sue idee a von Neumann, e secondo il racconto di Dantzig ne ricevette in risposta una lezione improvvisata sulla teoria della dualità. Von Neumann aveva riconosciuto nel problema la stessa struttura dei giochi a somma zero e intuito che il teorema minimax e la dualità fossero due aspetti di una stessa idea. Il legame è oggi uno dei capitoli classici dell'ottimizzazione, anche se uno studio recente ha mostrato che l'equivalenza fra i due teoremi richiede più cautela di quanto si pensasse.

## Le passeggiate e le reti {#passeggiate}

Nel 1921 George Pólya dimostrò un teorema sulle passeggiate casuali su un reticolo infinito: in una o due dimensioni il camminatore torna quasi certamente al punto di partenza, mentre in tre dimensioni ha una probabilità positiva di non tornare mai. Il matematico Shizuo Kakutani lo riassumeva dicendo che un ubriaco ritrova la strada di casa, mentre un uccello ubriaco può perdersi per sempre. Nel 1944 lo stesso Kakutani collegò il moto browniano al problema di Dirichlet: la soluzione di quel problema si può leggere come una probabilità di uscita da una regione attraverso una parte del bordo.

Il legame con le reti elettriche fu reso accessibile a tutti nel 1984 da Peter Doyle e Laurie Snell, nel libro sulle passeggiate casuali e le reti elettriche. Vi si mostra che le probabilità di arrivo di una passeggiata e i potenziali di una rete risolvono le stesse equazioni, e che il teorema di Pólya equivale a una domanda di elettrotecnica: la resistenza fra un punto e l'infinito, in un reticolo infinito di resistori uguali, è finita o infinita? In due dimensioni è infinita, e il camminatore torna; in tre è finita, e può perdersi.

## Che cosa insegna la storia {#lezione}

Corradino nota che le idee di questo percorso vengono da campi lontani: l'elettrotecnica, la chimica, la teoria dei giochi, la probabilità. Rosalinda sottolinea che i collegamenti fra quei campi furono scoperti molto dopo le idee stesse. Ohm e Kirchhoff non pensavano alle passeggiate casuali, Richter ignorava le matrici, Borel non conosceva la programmazione lineare. Gli stessi sistemi lineari erano nascosti in problemi diversi, e riconoscerli richiese ogni volta qualcuno che guardasse due campi insieme.

## Per ripercorrere la storia {#esercizi}

::: esercizio La legge di Ohm in numeri [base]
Un filo collegato a una differenza di potenziale di 12 V è attraversato da 0,4 A. Qual è la sua resistenza? Quale corrente passerebbe con 9 V?
>>> soluzione
La resistenza è $12/0{,}4=30$ ohm. Con 9 V la corrente sarebbe $9/30=0{,}3$ A, se il filo resta ohmico.
:::

::: esercizio Gli alberi di un triangolo [base]
Un grafo è un triangolo con tre vertici e tre archi. Quanti alberi ricoprenti ha? Quanti circuiti fondamentali si ottengono da ciascun albero?
>>> soluzione
Un albero ricoprente collega i tre vertici con due archi senza formare anelli: si ottiene togliendo uno qualunque dei tre archi, quindi gli alberi sono tre. Per ciascun albero resta escluso un solo arco, che chiude un solo circuito fondamentale, il triangolo stesso.
:::

::: esercizio La parola di Richter [medio]
Richter coniò il termine stechiometria dalle parole greche per elemento e per misura. Spiega in che senso il bilanciamento con la matrice di composizione è una misura degli elementi, usando l'esempio $2\,\mathrm H_2+\mathrm O_2\to2\,\mathrm H_2\mathrm O$.
>>> soluzione
La matrice di composizione misura, specie per specie, quanti atomi di ogni elemento contiene una molecola: per $\mathrm H_2$, $\mathrm O_2$, $\mathrm H_2\mathrm O$ le colonne sono $(2,0)$, $(0,2)$, $(2,1)$ nelle righe dell'idrogeno e dell'ossigeno. Il vettore $(-2,-1,2)$ dà $-4+0+4=0$ per l'idrogeno e $0-2+2=0$ per l'ossigeno: la misura degli elementi è la stessa prima e dopo la reazione.
:::

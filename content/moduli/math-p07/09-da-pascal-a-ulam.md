---
id: m09
titolo: Da Pascal a Ulam
sottotitolo: Come le idee di questo pianeta entrarono nella matematica: la partita interrotta di Pascal e Fermat con il valore atteso di Huygens, la regolarità delle frequenze da Jacob Bernoulli a de Moivre e Laplace, la probabilità delle cause di Bayes, l'ago di Buffon e le corde di Bertrand, le catene di Markov e la passeggiata di Pólya, l'informazione di Shannon con i codici di Kraft e di Huffman, e il metodo Monte Carlo
tipo: scoperta
livello: base
minuti: 35
luogo: sito:spedizione
concetti: valore atteso e linearità; legge dei grandi numeri; teorema centrale del limite; aggiornamento bayesiano e probabilità predittiva; paradosso di Bertrand; catene di Markov e distribuzione stazionaria; passeggiata aleatoria; autoinformazione ed entropia; codici prefissi e algoritmo di Huffman; metodo Monte Carlo
fonti: Matematica di base, dispensa del corso, argomento avanzato P07 «Probabilità, informazione e fenomeni collettivi»; B. Hayes, «First Links in the Markov Chain», American Scientist 101 (2013); N. Metropolis, «The Beginning of the Monte Carlo Method», Los Alamos Science 15 (1987); R. Eckhardt, «Stan Ulam, John von Neumann, and the Monte Carlo Method», Los Alamos Science 15 (1987); I. Pivkina, «Discovery of Huffman Codes», MAA Convergence; C. E. Shannon, «A Mathematical Theory of Communication», Bell System Technical Journal 27 (1948)
---
## Una scelta fatta con pochi dati {#campo}

Ventisei anni fa sei persone vissero per alcuni mesi in questo campo, per decidere dove sarebbe sorta la colonia {{colonia}}. Misurarono il suolo, l'acqua e la radiazione in un numero limitato di punti, e dai campioni dovettero dedurre quale sito fosse il migliore. Dei loro moduli restano gli scafi piegati, coperti di polvere. Speranza Cavalcanti porta qui la classe per raccontare la storia delle idee incontrate sul pianeta, e Zelinda Rocchetti le chiede di cominciare dal problema che ciascuna idea doveva risolvere.

## Una partita interrotta {#pascal}

Nel 1654 Blaise Pascal e Pierre de Fermat si scambiarono una serie di lettere su un problema che circolava fra i giocatori: come dividere la posta di una partita interrotta prima della fine, quando uno dei giocatori è in vantaggio. Entrambi arrivarono alla stessa regola per strade diverse. La posta va divisa in proporzione alle probabilità che ciascuno avrebbe avuto di vincere se la partita fosse continuata. Nel 1657 Christiaan Huygens pubblicò un breve trattato sui giochi di dadi, in cui il valore di una scommessa veniva calcolato come media dei guadagni pesata con le loro probabilità: è il valore atteso, il primo concetto con cui la classe ha lavorato nel nodo di comando.

## La regolarità delle frequenze {#bernoulli}

Jacob Bernoulli lavorò per vent'anni a una domanda diversa: una frequenza osservata in molte prove si avvicina davvero alla probabilità? La sua risposta, una prima legge dei grandi numeri, uscì nel 1713 nell'«Ars Conjectandi», pubblicata dal nipote Nicolaus otto anni dopo la sua morte. Nel 1733 Abraham de Moivre, un ugonotto francese che viveva a Londra dando lezioni private, mostrò che le probabilità binomiali, per molte prove, seguono una curva a campana. Pierre-Simon Laplace estese il risultato e lo raccolse nel 1812 nella «Théorie analytique des probabilités»; la versione generale del teorema centrale del limite fu completata soltanto nel Novecento. A metà dell'Ottocento Irénée-Jules Bienaymé e poi Pafnutij Chebyshev trovarono la disuguaglianza della varianza, che rende breve la dimostrazione della legge di Bernoulli.

## Dalle conseguenze alle cause {#bayes}

Thomas Bayes, un pastore presbiteriano inglese, si chiese come risalire da un numero di successi osservati alla probabilità che li aveva prodotti. Il suo saggio fu trovato fra le carte dopo la morte da Richard Price, che lo presentò alla Royal Society nel 1763. Laplace arrivò indipendentemente alla stessa idea e la trasformò in un metodo generale. È il ragionamento con cui Ercolino Sgambati, nelle serre di Isca, giudica un lotto di semi dopo ogni germoglio.

## Aghi e corde {#buffon}

Georges-Louis Leclerc, conte di Buffon, naturalista e direttore del giardino botanico reale di Parigi, propose il problema dell'ago gettato su un pavimento di assi parallele e lo pubblicò nel 1777, nell'«Essai d'arithmétique morale». Fu il primo esempio di una probabilità calcolata con la geometria, e più tardi qualcuno lo usò per stimare $\pi$ contando le cadute. Nel 1889 Joseph Bertrand, nel suo «Calcul des probabilités», mostrò con le corde di un cerchio che la parola «a caso» non basta a definire una probabilità quando gli esiti sono infiniti. La difficoltà fu sistemata nel 1933, quando Andrej Kolmogorov fondò la probabilità su assiomi, chiedendo di specificare sempre lo spazio degli esiti e la misura che vi si usa.

## Catene e passeggiate {#markov}

Andrej Markov, a San Pietroburgo, voleva mostrare che la legge dei grandi numeri vale anche per prove che dipendono l'una dall'altra. Nel 1906 introdusse le successioni che oggi portano il suo nome, e nel gennaio del 1913 presentò all'Accademia delle Scienze un'analisi delle prime ventimila lettere dell'«Evgenij Onegin» di Puškin: le classificò in vocali e consonanti e mostrò che la probabilità di una vocale dipende dalla lettera precedente. Le vocali erano circa il 43 per cento. Nel 1921 George Pólya dimostrò che un passeggiatore che si muove a caso su una griglia torna con certezza al punto di partenza se la griglia ha una o due dimensioni, mentre in tre dimensioni ha una probabilità positiva di non tornare mai.

## Misurare l'informazione {#shannon}

Nel 1948 Claude Shannon, ingegnere dei laboratori Bell, pubblicò «A Mathematical Theory of Communication». Vi definiva l'entropia di una sorgente e dimostrava che nessun codice può comprimere i messaggi, in media, sotto quella soglia. L'anno dopo Leon Kraft, in una tesi discussa al Massachusetts Institute of Technology, enunciò la disuguaglianza sulle lunghezze dei codici prefissi. Nel 1951 Robert Fano propose agli studenti del suo corso di teoria dell'informazione una scelta: sostenere l'esame finale oppure scrivere una relazione sul codice binario più efficiente. David Huffman scelse la relazione e trovò l'algoritmo che costruisce l'albero dal basso, migliore del metodo che lo stesso Fano aveva elaborato con Shannon; lo pubblicò nel 1952.

## Il caso come strumento di calcolo {#montecarlo}

Nel 1946 Stanisław Ulam, convalescente dopo una malattia, giocava a solitario e si chiese con quale probabilità un solitario disposto con 52 carte riuscisse. Il calcolo esatto era proibitivo, e gli venne in mente di giocare molte partite e contare i successi. Ne parlò con John von Neumann, che vide subito come applicare l'idea alla diffusione dei neutroni, un problema studiato a Los Alamos. Nicholas Metropolis propose il nome, Monte Carlo, ricordando uno zio di Ulam che chiedeva denaro ai parenti per andare al casinò. Il metodo nacque insieme ai primi calcolatori elettronici, che rendevano possibile generare in fretta migliaia di prove.

## Che cosa resta {#bilancio}

Quasi ogni idea è nata da un problema pratico: una partita interrotta, una frequenza da giustificare, una causa da dedurre, un testo da analizzare, un messaggio da trasmettere, un calcolo troppo lungo. Speranza fa notare che la prima spedizione, con pochi campioni di suolo e d'acqua, si trovò davanti a una domanda simile a quella di Bayes e di Bernoulli: quanto ci si possa fidare di ciò che i dati suggeriscono.

## Domande di controllo {#controllo}

::: esercizio La posta divisa [base]
Due giocatori giocano a chi vince per primo tre partite, ciascuna vinta da uno dei due con uguale probabilità. Il primo conduce per 2 a 1 quando il gioco si interrompe. Come va divisa la posta secondo la regola di Pascal e Fermat?
>>> soluzione
Il secondo vince soltanto se vince le due partite successive, con probabilità $\frac14$. Il primo deve ricevere $\frac34$ della posta, il secondo $\frac14$.
:::

::: esercizio Le vocali di Markov [base]
Su ventimila lettere, quante erano circa le vocali, se rappresentavano il 43 per cento?
>>> soluzione
Circa $0{,}43\cdot20\,000=8600$ vocali.
:::

::: esercizio Una stima di Buffon [medio]
Con aghi lunghi quanto metà della distanza fra le assi, la probabilità di attraversamento è $1/\pi$. Se in 1000 cadute si contano 320 attraversamenti, quale stima di $\pi$ si ottiene?
>>> soluzione
$\pi\approx1000/320=3{,}125$.
:::

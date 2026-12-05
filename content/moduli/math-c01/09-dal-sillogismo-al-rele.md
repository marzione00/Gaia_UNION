---
id: m09
titolo: Dal sillogismo al relè
sottotitolo: Storia di una scoperta raccontata nel campo della prima spedizione, fra gli strumenti che misuravano suolo, acqua e radiazione, per seguire la logica da Aristotele a Boole e da Boole ai circuiti di Shannon, cioè il lungo viaggio che ha trasformato il ragionamento in calcolo
tipo: scoperta
livello: base
minuti: 30
luogo: sito:spedizione
concetti: proposizioni ed enunciati aperti; connettivi e tavole di verità; quantificatori
fonti: Matematica di base, dispensa del corso, capitolo «Linguaggio e ragionamento matematico»; G. Boole, The Mathematical Analysis of Logic, Cambridge, 1847, e An Investigation of the Laws of Thought, Londra, 1854; G. Frege, Begriffsschrift, Halle, 1879; C. E. Shannon, A Symbolic Analysis of Relay and Switching Circuits, Transactions of the American Institute of Electrical Engineers 57, 1938, dalla tesi del 1937 al Massachusetts Institute of Technology
---
## Il campo dei tre {#campo}

Trentasette anni fa tre persone della prima spedizione vissero alcuni mesi in questo campo per scegliere il luogo dove sarebbe sorta {{colonia}}. Misurarono il suolo, l'acqua e la radiazione, e ogni sera trasmettevano i dati alla nave in orbita. Gli scafi dei loro moduli sono ancora qui, piegati dal vento e grigi di polvere. In uno di essi Dario Pescarolo ha trovato la scheda di un contatore di radiazione: una piastra con decine di minuscoli componenti, ciascuno dei quali, spiega Matilde Ferrabosco, esegue un'operazione logica. La scheda decideva se un impulso era una particella vera oppure rumore, combinando segnali con «e», «oppure» e «non».

Matilde racconta come un'idea nata per giudicare i ragionamenti sia finita dentro una scheda elettronica. La storia dura più di duemila anni.

## Aristotele e la forma del ragionamento {#aristotele}

Aristotele, vissuto fra il 384 e il 322 a.C., studiò negli Analitici primi i sillogismi, ragionamenti in cui da due premesse segue una conclusione. «Ogni uomo è mortale; ogni greco è uomo; dunque ogni greco è mortale.» La scoperta decisiva fu che la correttezza del passaggio dipende soltanto dalla forma delle frasi, qualunque sia il loro argomento: sostituendo «uomo», «mortale» e «greco» con altre parole qualsiasi, il ragionamento resta valido. Nella Metafisica Aristotele formulò anche il principio di non contraddizione, secondo cui una cosa non può insieme essere e non essere nello stesso senso, che ancora oggi sostiene ogni dimostrazione per assurdo.

Per circa duemila anni la logica studiata nelle università europee fu quella di Aristotele, arricchita dai logici medievali. Era una disciplina di parole, insegnata insieme alla retorica. Il sogno di trattarla come un calcolo, espresso da Gottfried Wilhelm Leibniz alla fine del Seicento, rimase un sogno.

## George Boole e l'algebra della logica {#boole}

George Boole nacque a Lincoln, in Inghilterra, nel 1815, figlio di un calzolaio appassionato di strumenti ottici. Imparò da solo il latino, il greco e la matematica, e a sedici anni insegnava già in una scuola per mantenere la famiglia. Nel 1847 pubblicò un libretto, The Mathematical Analysis of Logic, nello stesso anno in cui Augustus De Morgan pubblicava il suo Formal Logic. Nel 1849 divenne professore di matematica al Queen's College di Cork, in Irlanda, pur senza una laurea, e nel 1854 pubblicò l'opera maggiore, An Investigation of the Laws of Thought.

L'idea di Boole fu trattare le classi di oggetti come se fossero numeri. Indicò con $x$ la classe degli oggetti con una proprietà e con $xy$ la classe di quelli che hanno entrambe le proprietà, cioè l'intersezione. Prendere due volte la stessa classe non cambia nulla, e quindi vale una legge sconosciuta all'aritmetica ordinaria:
$$x\cdot x=x.$$
Fra i numeri soltanto 0 e 1 la soddisfano, e Boole ne concluse che la logica è un'algebra con due soli valori: 1 per l'universo, o per il vero, e 0 per la classe vuota, o per il falso. La negazione diventa $1-x$, e il principio di non contraddizione si scrive come un'equazione,
$$x(1-x)=0,$$
che dice che nulla appartiene insieme a una classe e al suo complementare. Ragionare diventava risolvere equazioni.

## Augustus De Morgan {#demorgan}

Nello stesso anno del libretto di Boole uscì il Formal Logic di Augustus De Morgan, che diede il nome alle due leggi sulla negazione della congiunzione e della disgiunzione. De Morgan era nato nel 1806 a Madurai, in India, dove il padre prestava servizio nell'esercito della Compagnia delle Indie orientali, e nel 1828, a ventun anni, divenne il primo professore di matematica della nuova università di Londra, l'odierno University College. Fu un insegnante celebre e un polemista instancabile, e con Boole mantenne un'amicizia e una corrispondenza durate tutta la vita.

De Morgan si interessò anche delle relazioni fra oggetti, come «essere padre di» o «essere maggiore di», che la logica di Aristotele non sapeva trattare. Notò che un ragionamento come «ogni cavallo è un animale, quindi ogni testa di cavallo è una testa di animale» è evidentemente corretto e sfugge alla forma del sillogismo. La logica delle relazioni, sviluppata poi da Peirce e da Frege, è quella che serve per scrivere frasi come «per ogni numero esiste un numero maggiore», dove una relazione lega due variabili quantificate.

## Frege e i quantificatori {#frege}

L'algebra di Boole trattava bene i connettivi, ma faticava con frasi come «ogni numero ha un successivo», in cui una variabile percorre un insieme intero. Nel 1879 Gottlob Frege pubblicò a Halle la Begriffsschrift, una «scrittura dei concetti», dove per la prima volta compaiono i quantificatori come strumenti formali, con regole precise per combinarli e negarli. La notazione di Frege era bidimensionale e scomoda; il simbolo $\exists$ fu introdotto da Giuseppe Peano alla fine dell'Ottocento, il simbolo $\forall$ da Gerhard Gentzen nel 1935. Con i quantificatori la logica poteva finalmente esprimere le definizioni dell'analisi matematica, come quella di limite.

## Dalle classi agli interruttori {#shannon}

Per quasi un secolo l'algebra di Boole restò un argomento per filosofi e matematici. Nel 1886 il logico americano Charles Sanders Peirce osservò in una lettera che le operazioni logiche si sarebbero potute eseguire con circuiti elettrici, ma l'osservazione rimase isolata.

Nel 1937 Claude Shannon, uno studente di ventun anni del Massachusetts Institute of Technology, discusse una tesi di laurea magistrale intitolata A Symbolic Analysis of Relay and Switching Circuits, pubblicata l'anno seguente. Shannon lavorava con i relè, interruttori azionati da un elettromagnete, usati nelle centrali telefoniche e nelle prime macchine da calcolo. Notò che due interruttori in serie lasciano passare la corrente soltanto se sono entrambi chiusi, come la congiunzione; due interruttori in parallelo la lasciano passare se almeno uno è chiuso, come la disgiunzione. Un circuito di relè era quindi un'espressione dell'algebra di Boole, e semplificare l'espressione significava risparmiare relè.

La tesi di Shannon è considerata l'atto di nascita del progetto logico dei circuiti digitali. I calcolatori elettronici costruiti nei decenni seguenti eseguono ogni operazione, anche un'addizione, combinando miliardi di porte logiche che realizzano «e», «oppure» e «non». La scheda trovata da Dario contiene la stessa idea in miniatura.

## Che cosa resta {#bilancio}

La storia ha quattro tappe. Aristotele scoprì che la validità di un ragionamento dipende dalla sua forma. Boole trasformò quella forma in un'algebra a due valori, dove la congiunzione è un prodotto e la negazione è $1-x$. Frege aggiunse i quantificatori, e con loro la possibilità di parlare di infiniti oggetti insieme. Shannon mostrò che l'algebra di Boole descrive i circuiti a interruttori. Dario rimette la scheda nel modulo da dove l'ha presa: è un reperto della spedizione, e lo resterà.

## Domande di controllo {#controllo}

::: esercizio La legge di Boole [base]
Verifica che $x\cdot x=x$ vale per $x=0$ e $x=1$ e per nessun altro numero reale.
>>> soluzione
$0\cdot0=0$ e $1\cdot1=1$. Da $x^2=x$ segue $x(x-1)=0$, che ha soltanto le soluzioni 0 e 1. Per esempio $2\cdot2=4\neq2$.
:::

::: esercizio Serie e parallelo [base]
Due interruttori $A$ e $B$ sono in serie, e il gruppo è in parallelo con un terzo interruttore $C$. Quale espressione logica descrive il passaggio della corrente? Passa corrente con $A$ chiuso, $B$ aperto e $C$ chiuso?
>>> soluzione
L'espressione è $(A\wedge B)\vee C$. Con $A$ chiuso, $B$ aperto e $C$ chiuso la serie è interrotta, ma il ramo di $C$ lascia passare la corrente: l'espressione vale vero.
:::

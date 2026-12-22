---
id: m09
titolo: Dalle tavolette babilonesi al caos
sottotitolo: Come le idee di questo pianeta entrarono nella matematica: la radice di due su una tavoletta babilonese e la media di Erone, la tangente di Newton e Raphson, le radici nel piano complesso da Cayley a Julia, le contrazioni di Banach, la popolazione logistica da Verhulst a May, il condizionamento di Turing con l'analisi degli arrotondamenti, e le derivate automatiche da Clifford a Wengert
tipo: scoperta
livello: base
minuti: 35
luogo: sito:spedizione
concetti: metodo di Newton e convergenza quadratica; contrazioni e stime dell'errore; bacini di attrazione nel piano complesso; mappa logistica; biforcazioni; sensibilità alle condizioni iniziali; condizionamento; stabilità all'indietro; numeri duali e derivazione automatica
fonti: Matematica di base, dispensa del corso, argomento avanzato P08 «Iterazioni, stabilità e precisione numerica»; A. Cayley, «The Newton-Fourier imaginary problem», American Journal of Mathematics 2 (1879); G. Julia, «Mémoire sur l'itération des fonctions rationnelles», Journal de Mathématiques Pures et Appliquées (1918); R. M. May, «Simple mathematical models with very complicated dynamics», Nature 261 (1976); A. M. Turing, «Rounding-off errors in matrix processes», Quarterly Journal of Mechanics and Applied Mathematics 1 (1948); R. E. Wengert, «A simple automatic derivative evaluation program», Communications of the ACM 7 (1964); N. J. Higham, «Who Invented the Matrix Condition Number?» (2019)
---
## Nove persone e un sito da scegliere {#campo}

Sedici anni fa nove persone vissero per alcuni mesi in questo campo, per scegliere il luogo in cui sarebbe sorta la colonia {{colonia}}. Misurarono il suolo, l'acqua e la radiazione, e dei loro moduli restano gli scafi, piegati e coperti di polvere. Benvenuta Lazzarotto porta qui la classe per raccontare come le idee del percorso entrarono nella matematica. Soravi, studente che viene dal {{villaggio}}, chiede di cominciare dalla più antica.

## Una radice sulla tavoletta {#babilonia}

In una collezione dell'università di Yale si conserva una piccola tavoletta d'argilla babilonese, catalogata come YBC 7289, scritta nella prima metà del secondo millennio prima di Cristo. Vi è disegnato un quadrato con le diagonali, e accanto alla diagonale è scritto, in numerazione sessagesimale, il numero 1;24,51,10, cioè circa 1,41421296: la radice di 2 con cinque cifre decimali corrette. Non sappiamo con certezza come gli scribi lo avessero ottenuto. Un procedimento che produce valori di questo tipo è descritto molti secoli dopo da Erone di Alessandria, nel primo secolo dopo Cristo: per la radice di un numero si prende un valore approssimato e lo si sostituisce con la media fra il valore e il numero diviso per il valore. È esattamente il metodo di Newton per la radice quadrata, scritto circa sedici secoli prima di Newton.

## La tangente di Newton {#newton}

Isaac Newton descrisse il suo metodo nel 1669, in un manoscritto intitolato «De analysi», che fu pubblicato soltanto nel 1711. L'esempio era l'equazione $x^3-2x-5=0$: partendo dal valore 2, Newton scriveva $x=2+p$, trascurava le potenze di $p$ più alte della prima, ricavava una correzione e ripeteva il procedimento sul nuovo polinomio. Nel 1690 Joseph Raphson pubblicò una versione più semplice, che lavorava sempre sul polinomio di partenza, e nel Settecento Thomas Simpson diede la formulazione generale con le derivate, valida anche per funzioni che non sono polinomi. Il nome con cui il metodo è oggi conosciuto ricorda sia Newton sia Raphson.

## Le radici nel piano complesso {#cayley}

Nel 1879 Arthur Cayley si chiese da quali punti del piano complesso il metodo di Newton converga a ciascuna radice di un polinomio. Per un polinomio di secondo grado la risposta è semplice: il piano si divide in due metà, separate dall'asse del segmento che unisce le radici. Per $z^3-1$ Cayley ammise di non essere riuscito a trovare la divisione. Il problema fu ripreso nel 1918 da Gaston Julia e, negli stessi anni, da Pierre Fatou, che studiarono le iterazioni delle funzioni razionali del piano complesso. Le frontiere dei bacini di Newton per $z^3-1$ sono oggi esempi tipici degli insiemi che portano il nome di Julia, e le figure al calcolatore ne hanno reso visibile la struttura intricata soltanto negli anni Ottanta. Nel 2001 John Hubbard, Dierk Schleicher e Scott Sutherland mostrarono come scegliere un insieme finito di punti iniziali da cui Newton trovi tutte le radici di un polinomio.

## Punti fissi e contrazioni {#banach}

L'idea di approssimare una soluzione con iterazioni successive era usata nel 1890 da Émile Picard per dimostrare l'esistenza delle soluzioni delle equazioni differenziali. Nel 1922 il matematico polacco Stefan Banach, nella sua tesi di dottorato, ne isolò il principio in forma astratta: una contrazione di uno spazio completo in sé stesso ha un unico punto fisso, raggiunto da ogni orbita. Il teorema delle contrazioni è uno dei risultati più usati dell'analisi, perché trasforma molte domande di esistenza in domande sulla convergenza di un'iterazione.

## Dalla popolazione al caos {#caos}

Nel 1838 il matematico belga Pierre-François Verhulst propose l'equazione logistica per descrivere una popolazione che cresce fino a un limite, in una versione a tempo continuo. La versione a tempo discreto divenne celebre nel 1976 con un articolo di Robert May sulla rivista «Nature», intitolato «Simple mathematical models with very complicated dynamics»: May mostrava ai biologi che un modello semplicissimo può produrre equilibri, cicli e comportamenti irregolari al variare di un solo parametro. L'anno prima Tien-Yien Li e James Yorke avevano pubblicato un articolo dal titolo «Period three implies chaos», e nella seconda metà degli anni Settanta Mitchell Feigenbaum scoprì che gli intervalli fra le biforcazioni successive si riducono con un rapporto che tende a circa 4,669, lo stesso per molte famiglie di funzioni con un solo massimo. Già nel 1963 il meteorologo Edward Lorenz aveva osservato, in un modello dell'atmosfera, la sensibilità alle condizioni iniziali che rende impossibili le previsioni a lungo termine.

## Errori di arrotondamento {#arrotondamento}

Con i primi calcolatori elettronici gli errori di arrotondamento divennero un problema pratico. Nel 1948 Alan Turing pubblicò «Rounding-off errors in matrix processes», in cui introduceva il termine «numero di condizionamento» per misurare la sensibilità di un sistema lineare. James Wilkinson, che aveva lavorato con Turing, sviluppò negli anni Cinquanta e Sessanta l'analisi all'indietro degli errori, raccolta nel 1963 nel libro «Rounding Errors in Algebraic Processes»: invece di seguire ogni errore in avanti, si mostra che il risultato calcolato è la soluzione esatta di un problema vicino. Nel 1985 fu adottato lo standard IEEE 754 per l'aritmetica in virgola mobile, al quale contribuì in modo decisivo William Kahan, che fissò regole comuni di arrotondamento per i calcolatori di tutto il mondo.

## Derivare con le macchine {#duali}

Nel 1873 William Clifford introdusse, studiando la geometria dei movimenti nello spazio, numeri della forma $a+b\epsilon$ con $\epsilon^2=0$, oggi chiamati numeri duali. Il loro uso per calcolare derivate al calcolatore arrivò quasi un secolo dopo. Nel 1964 Robert Wengert, ingegnere della General Electric, pubblicò un articolo di due pagine intitolato «A simple automatic derivative evaluation program»: scomponendo una funzione in operazioni elementari, il programma calcolava la derivata insieme al valore. È la derivazione automatica in avanti, che oggi, insieme alla sua versione all'indietro, sostiene l'addestramento delle reti neurali.

## Che cosa resta {#bilancio}

Benvenuta fa notare che molte idee hanno atteso a lungo la loro forma definitiva: la media di Erone è diventata il metodo di Newton, il problema di Cayley ha atteso i calcolatori per essere visto, i numeri di Clifford hanno trovato un uso pratico novant'anni dopo. Soravi osserva che la prima spedizione, scegliendo un sito con poche misure, aveva fatto a sua volta un'iterazione: una scelta provvisoria, corretta dai dati, fino a una decisione abbastanza stabile.

## Domande di controllo {#controllo}

::: esercizio La media di Erone [base]
Applica due volte il metodo di Erone per la radice di 2 partendo da 1. Quale errore ha il secondo valore?
>>> soluzione
Il primo passo dà $\frac12(1+2)=\frac32$, il secondo $\frac12(\frac32+\frac43)=\frac{17}{12}\approx1{,}41667$, con un errore di circa $0{,}0025$.
:::

::: esercizio La tavoletta in decimali [base]
Converti in decimale il numero sessagesimale 1;24,51,10, cioè $1+\frac{24}{60}+\frac{51}{60^2}+\frac{10}{60^3}$.
>>> soluzione
$1+0{,}4+0{,}0141667+0{,}0000463\approx1{,}4142130$.
:::

::: esercizio Il primo passo di Newton [medio]
Esegui un passo del metodo di Newton per $x^3-2x-5=0$ partendo da $x_0=2$.
>>> soluzione
$f(2)=8-4-5=-1$ e $f'(2)=12-2=10$, quindi $x_1=2+\frac1{10}=2{,}1$.
:::

::: esercizio Il caso semplice di Cayley [medio]
Applica due passi di Newton a $z^2-1$ partendo da $z_0=2$. A quale radice converge l'orbita, e in quale metà del piano si trova il punto iniziale?
>>> soluzione
Il passo è $z_{n+1}=\frac12(z_n+1/z_n)$: $z_1=\frac12(2+\frac12)=1{,}25$ e $z_2=\frac12(1{,}25+0{,}8)=1{,}025$. L'orbita converge a 1, e il punto iniziale sta nel semipiano a destra dell'asse immaginario, che è il bacino della radice 1.
:::

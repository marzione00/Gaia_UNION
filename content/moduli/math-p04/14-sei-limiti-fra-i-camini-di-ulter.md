---
id: m14
titolo: Sei limiti fra gli Obelisci Ulter
sottotitolo: Sei punti in cui gli strumenti del calcolo smettono di funzionare o richiedono cautela; una tangente usata troppo lontano, un salto che cancella la derivata, un collo di roccia che si spezza in un tempo finito, derivate parziali che non bastano, una risonanza ideale che cresce senza fine e una funzione che i rettangoli non riescono a misurare
tipo: limiti
livello: approfondisci
minuti: 40
luogo: raro:camini
concetti: derivata come approssimazione lineare; continuità e teorema dei valori intermedi; equazioni separabili, esistenza e unicità; derivate parziali e gradiente; oscillazioni ed equazioni del secondo ordine; somme di Riemann e integrale
fonti: Matematica di base, dispensa del corso, argomento avanzato P04 «Limiti, variazione e accumulazione», paragrafi «La derivata come parte lineare della variazione», «I reali, la continuità e i valori che vengono raggiunti», «Quando l'incognita è una funzione del tempo», «Equazioni del secondo ordine e oscillazioni», «Più variabili e la lingua delle equazioni di campo» e «Rettangoli, sezioni e integrale di Riemann»; i modelli dell'erosione sono di fantasia
---
## Pinnacoli con il cappello {#camini}

Gli Obelisci Ulter sono nove pinnacoli di roccia tenera, alti fino a ventiquattro metri, ciascuno protetto da un cappello di roccia più dura. Finché il cappello tiene, la colonna sottostante è al riparo; quando il cappello cade, la roccia tenera si sgretola rapidamente fino a ridursi a un cumulo conico di frammenti. La sabbia sollevata dal vento colpisce più spesso vicino al suolo, dove i granelli saltellano, e per questo diversi pinnacoli sono più stretti in basso che in alto. Gilberta Mazzocchi porta qui la classe della colonia {{colonia}} per discutere ciò che il calcolo non garantisce. Olimpia Sbaraglia, che ha misurato i pinnacoli per anni, fornisce gli esempi.

## Primo limite: una tangente troppo lunga {#tangente}

Olimpia ha misurato un pinnacolo senza cappello, che negli ultimi cinque anni si è abbassato di 4 cm all'anno. Ninfa Bellagamba prolunga la tangente: alto 6 m, scomparirebbe in 150 anni. Olimpia scuote la testa. Una colonna senza cappello si consuma sempre più in fretta, perché la sua cima diventa più stretta e friabile, e la velocità di 4 cm all'anno vale soltanto ora. La tangente è la migliore approssimazione lineare vicino al punto di contatto, e il suo errore cresce con il quadrato della distanza da quel punto: per i prossimi anni la previsione è buona, per i prossimi secoli è priva di fondamento. Una derivata descrive una variazione locale, e nessuna derivata, da sola, dice quanto lontano si possa estrapolare.

## Secondo limite: un salto {#salto}

Quando il cappello di un pinnacolo cade, la sua altezza diminuisce in un istante di un paio di metri. Come funzione del tempo, l'altezza ha un salto. In quell'istante la derivata manca, e il teorema dei valori intermedi cade, perché l'altezza passa da 18 m a 16 m senza assumere i valori intermedi. Ninfa osserva che l'integrale, invece, sopravvive ai salti: l'altezza media in un secolo si calcola lo stesso, sommando il tratto prima del salto e quello dopo, perché una funzione con un numero finito di salti è ancora integrabile. Gilberta aggiunge che molti fenomeni naturali sono continui per lunghi tratti e discontinui in pochi istanti, e che i modelli devono indicare dove stanno quegli istanti.

## Terzo limite: un collo che si spezza {#collo}

Il pinnacolo più sottile ha alla base un collo di soli 40 cm di raggio. Olimpia propone un modello di fantasia per la sua erosione: più il collo è sottile, più il vento lo consuma in fretta, con una velocità inversamente proporzionale al raggio, $r'=-k/r$. È un'equazione separabile: $r\,r'=-k$, cioè $r^2=r_0^2-2kt$. Il raggio arriva a zero nel tempo finito $T=r_0^2/(2k)$, e da quel momento la formula, che darebbe la radice di un numero negativo, perde senso. Fisicamente il pinnacolo crolla prima, quando il collo non regge più il peso. Gilberta collega il caso all'equazione $y'=y^2$, la cui soluzione diverge in un tempo finito: in entrambi i casi la legge locale è regolare, e la soluzione smette di esistere dopo un tempo limitato. Un teorema di esistenza garantisce una soluzione per un po' di tempo, e lascia aperta la questione di quanto a lungo.

## Quarto limite: derivate parziali che non bastano {#parziali}

Olimpia descrive la densità della sabbia trasportata dal vento come una funzione di due variabili, l'altezza dal suolo e la distanza dal pinnacolo. Gilberta introduce le derivate parziali: la derivata rispetto a una variabile si calcola tenendo ferma l'altra. Il vettore delle due derivate parziali, il gradiente, indica la direzione in cui la funzione cresce più in fretta, ed è perpendicolare alle curve di livello. Quando le derivate parziali sono continue, la funzione è approssimata bene da una parte lineare in tutte le direzioni.

Il limite sta nella parola continue. Gilberta mostra la funzione $f(x,y)=xy/(x^2+y^2)$, con $f(0,0)=0$. Sugli assi è sempre nulla, quindi in origine le due derivate parziali esistono e valgono zero. Lungo la diagonale $y=x$, però, vale sempre $\tfrac12$, e la funzione non è nemmeno continua in origine. Le derivate parziali in un punto guardano soltanto lungo due direzioni, e da sole lasciano scoperte tutte le altre. Per usare il gradiente servono derivate parziali continue in un intorno.

## Quinto limite: una risonanza ideale {#risonanza}

Olimpia racconta che il vento fa oscillare appena i pinnacoli più snelli, e che gli ingegneri temono la risonanza. Gilberta scrive il modello ideale di un oscillatore senza attrito spinto con la sua stessa frequenza, $y''+y=\cos t$. Una soluzione è $y=\tfrac12\,t\sin t$, come si verifica derivando due volte: la sua ampiezza cresce senza limite. Ninfa chiede se allora il pinnacolo crollerà di sicuro. Gilberta risponde che il modello ha tolto l'attrito, e che con un attrito anche piccolo l'ampiezza smette di crescere e si stabilizza; inoltre il vento non soffia con una frequenza perfettamente costante. La crescita illimitata segnala un rischio reale, e il suo valore numerico, proiettato all'infinito, descrive soltanto il modello.

## Sesto limite: una funzione che i rettangoli non misurano {#dirichlet}

L'ultimo limite è puramente matematico. Gilberta considera la funzione che vale 1 nei numeri razionali e 0 negli irrazionali, sull'intervallo da 0 a 1. In ogni piccolo intervallo ci sono sia razionali sia irrazionali, quindi ogni somma superiore vale 1 e ogni somma inferiore vale 0, per quanto fine sia la partizione. Le somme di Riemann non si avvicinano a un numero comune, e la funzione non è integrabile nel senso di Riemann. Ninfa nota che nessuna misura reale potrebbe distinguere razionali e irrazionali, e Gilberta conferma: l'esempio descrive un oggetto matematico privo di riscontro fisico, e mostra che la definizione di integrale ha un dominio di validità, che comprende le funzioni continue e quelle con un numero finito di salti.

## Che cosa resta {#bilancio}

La derivata descrive una variazione vicino a un punto, e la tangente vale soltanto lì. Un salto cancella la derivata e il teorema dei valori intermedi, mentre l'integrale lo sopporta. Una soluzione di un'equazione differenziale può smettere di esistere in un tempo finito, anche quando la legge è regolare. Le derivate parziali garantiscono un'approssimazione lineare soltanto se sono continue in un intorno del punto. Un modello senza attrito può prevedere crescite illimitate che un sistema reale non raggiunge. E alcune funzioni sfuggono all'integrale di Riemann. Come i pinnacoli dipendono dal loro cappello, ogni strumento dipende dalle sue ipotesi.

## Domande di controllo {#controllo}

::: esercizio Il collo del pinnacolo [base]
Con $r_0=0{,}4$ m e $k=0{,}0008$ m² all'anno, dopo quanto tempo il modello prevede che il raggio si annulli? Che cosa succede a metà di quel tempo?
>>> soluzione
$T=0{,}16/0{,}0016=100$ anni. A metà tempo $r^2=0{,}16-0{,}08=0{,}08$, quindi $r\approx0{,}28$ m: il raggio è sceso soltanto del 29%, e il resto della discesa è sempre più rapido.
:::

::: esercizio La risonanza ideale [medio]
Verifica che $y=\tfrac12t\sin t$ risolve $y''+y=\cos t$.
>>> soluzione
$y'=\tfrac12\sin t+\tfrac12t\cos t$, $y''=\cos t-\tfrac12t\sin t$. Allora $y''+y=\cos t$.
:::

::: esercizio Un gradiente [medio]
Calcola il gradiente di $f(x,y)=x^2+xy$ nel punto $(1;2)$ e la variazione approssimata di $f$ per uno spostamento di $(0{,}1;-0{,}1)$.
>>> soluzione
$f_x=2x+y=4$, $f_y=x=1$. La variazione è circa $4\cdot0{,}1+1\cdot(-0{,}1)=0{,}3$; il valore esatto è $f(1{,}1;1{,}9)-f(1;2)=3{,}30-3=0{,}30$, perché il resto $h^2+hk$ vale $0{,}01-0{,}01=0$.
:::

::: esercizio Un salto e un integrale [base]
L'altezza di un pinnacolo vale 18 m per 40 anni, poi il cappello cade e vale 16 m per altri 60 anni. Quanto vale l'altezza media sul secolo? Esiste un istante in cui l'altezza vale 17 m?
>>> soluzione
La media è $(18\cdot40+16\cdot60)/100=16{,}8$ m: l'integrale sopporta il salto. Nessun istante ha altezza 17 m, perché la funzione salta da 18 a 16 senza valori intermedi.
:::

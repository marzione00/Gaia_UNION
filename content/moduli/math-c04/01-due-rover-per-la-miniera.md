---
id: m01
titolo: Due rover per la miniera
sottotitolo: Capitolo di campo nella città adattata, dove la scelta fra due rover per il trasporto dello zolfo diventa un'equazione, per imparare che cosa distingue un'identità da un'equazione, quali trasformazioni conservano le soluzioni e come si discute un'equazione lineare con un parametro
tipo: capitolo
livello: base
minuti: 45
luogo: colonia
concetti: uguaglianza, identità ed equazione; insieme soluzione; trasformazioni equivalenti; equazioni lineari; equazioni con parametro; equazioni frazionarie e dominio
fonti: Matematica di base, dispensa del corso, capitolo «Equazioni e sistemi», paragrafi «Uguaglianza, identità e insieme soluzione», «Trasformazioni equivalenti» ed «Equazioni lineari e parametri»; unità «Equazioni e sistemi» del percorso guidato
c-p10: 10*gRel
---
## Due rover per la miniera {#rover}

La colonia {{colonia}} è costruita su blocchi sollevati da piloni e su terrazze a gradoni, collegati da passerelle chiuse. Fuori l'aria è densa e calda, con una pressione di {{pBar|1}} bar e una media di {{Tc|0}} gradi, e i coloni escono con la maschera e per tempi brevi. Il minerale ricco di zolfo arriva dalle miniere su rover automatici. Con una gravità di {{gRel|2}} volte quella terrestre, dieci tonnellate di minerale pesano quanto {{p10|1}} tonnellate sulla Terra: la massa è la stessa, il peso cambia, e con il peso cambiano l'attrito sulle ruote e l'energia consumata.

Il consiglio deve scegliere fra due modelli di rover per una nuova linea di trasporto. Il primo consuma 5 chilowattora per la partenza, fra riscaldamento dei motori e controlli, e poi 2 chilowattora per ogni chilometro. Il secondo ha una partenza più costosa, 11 chilowattora, e consuma 1 chilowattora al chilometro. Ortensia Balestrieri porta la domanda in classe: per quale distanza i due rover consumano la stessa energia?

Livia Righini indica con $x$ la distanza in chilometri, con $x\ge0$, e scrive i due consumi: $5+2x$ e $11+x$. La domanda diventa
$$5+2x=11+x.$$
Sottraendo $x$ e poi 5 da entrambi i membri resta $x=6$. A sei chilometri i due rover consumano entrambi 17 chilowattora. Livia controlla subito sostituendo: $5+12=17$ e $11+6=17$. Il procedimento è corretto, ma Ortensia chiede alla classe di fermarsi a capire che cosa si è fatto, perché le stesse mosse, applicate senza attenzione, possono far perdere soluzioni o crearne di false.

## Uguaglianze, identità, equazioni {#uguaglianze}

Un'uguaglianza confronta due espressioni. Alcune uguaglianze sono vere per ogni valore ammesso delle lettere: sono le identità, come
$$(x+1)^2=x^2+2x+1,$$
che si verifica sviluppando il quadrato e vale per ogni numero reale. Un'equazione, invece, è una domanda: per quali valori dell'incognita l'uguaglianza è vera? L'insieme di quei valori, nel dominio scelto, si chiama insieme soluzione.

L'insieme soluzione può avere forme molto diverse. Può contenere un solo elemento, come per $5+2x=11+x$. Può essere vuoto: l'equazione $0\cdot x=5$ chiede un numero che moltiplicato per zero dia 5, e nessun numero lo fa. Può contenere tutti i numeri reali: $0\cdot x=0$ è vera per ogni $x$. Può anche contenere infiniti numeri senza contenerli tutti: l'equazione $|x|=x$ è vera per ogni numero positivo o nullo e falsa per ogni negativo. Ha infinite soluzioni, eppure è diversa da un'identità sui reali, perché esistono valori che la rendono falsa.

Il dominio fa parte della domanda. Nel problema dei rover la distanza è positiva o nulla, e un'eventuale soluzione negativa andrebbe scartata anche se l'algebra la producesse. Un'equazione scritta per un problema concreto porta con sé le condizioni del problema, e il risultato va confrontato con esse.

## Le trasformazioni equivalenti {#equivalenti}

Due equazioni sono equivalenti, nel dominio considerato, quando hanno lo stesso insieme soluzione. Risolvere un'equazione significa sostituirla con equazioni equivalenti sempre più semplici, fino a una che si legge direttamente, come $x=6$. Le trasformazioni lecite sono due famiglie.

La prima consiste nell'aggiungere o sottrarre ai due membri la stessa espressione, purché sia definita in tutto il dominio. È ciò che Livia ha fatto sottraendo $x$ e 5. La regola pratica del «portare un termine dall'altra parte cambiando segno» è soltanto un modo abbreviato di descrivere questa operazione.

La seconda consiste nel moltiplicare o dividere i due membri per la stessa quantità, purché sia sicuramente diversa da zero. La condizione è essenziale. Ortensia scrive alla lavagna l'equazione $x(x-2)=0$ e chiede alla classe di risolverla. Un allievo divide per $x$ e trova $x-2=0$, cioè $x=2$. Il risultato è incompleto: anche $x=0$ annulla il prodotto, e la divisione per $x$, che poteva valere zero, l'ha fatta sparire. Il modo corretto usa la legge di annullamento del prodotto: un prodotto è zero se e soltanto se almeno un fattore è zero, quindi $x=0$ oppure $x=2$.

Esistono poi trasformazioni che conservano le soluzioni e ne possono aggiungere altre. Da $x=2$ segue $x^2=4$, ma la seconda equazione ha anche la soluzione $-2$. Elevare al quadrato è reversibile soltanto se i due membri hanno lo stesso segno; altrimenti le soluzioni trovate sono candidati da verificare. La verifica per sostituzione scopre le soluzioni aggiunte, mentre quelle perse dividendo per zero restano perse: per questo le condizioni vanno controllate durante il calcolo, e un controllo finale non basta.

## L'equazione lineare {#lineare}

L'equazione dei rover, dopo le trasformazioni, ha la forma $ax+b=0$, con $a=1$ e $b=-6$. È un'equazione lineare, o di primo grado. Se $a\neq0$ si può dividere per $a$, e l'unica soluzione è
$$x=-\frac ba.$$
Se $a=0$, la divisione è vietata e bisogna guardare $b$. Con $b=0$ l'equazione diventa $0=0$, vera per ogni valore del dominio; con $b\neq0$ diventa una falsità come $-6=0$, e l'insieme soluzione è vuoto.

I tre casi hanno un'immagine geometrica. L'espressione $ax+b$ è la quota di una retta sul piano, e risolvere l'equazione significa cercare dove la retta incontra l'asse orizzontale. Una retta inclinata lo incontra in un solo punto; una retta orizzontale sopra o sotto l'asse non lo incontra mai; una retta orizzontale che coincide con l'asse lo incontra ovunque. Nel problema dei rover le due rette dei consumi, $y=5+2x$ e $y=11+x$, si incontrano nel punto di ascissa 6 e ordinata 17. Prima di quel punto il primo rover consuma meno, dopo consuma di più.

Le unità di misura offrono un controllo ulteriore. Nei due membri compaiono chilowattora: i numeri 5 e 11 sono chilowattora, i coefficienti 2 e 1 sono chilowattora al chilometro, e moltiplicati per una distanza in chilometri danno di nuovo chilowattora. Un'equazione che sommasse chilowattora e chilometri sarebbe sbagliata prima ancora di essere risolta, e il controllo delle unità la scoprirebbe senza fare un solo calcolo.

## Un parametro {#parametro}

Il consumo al chilometro del secondo rover dipende dal carico. Clelia Tornabuoni, l'ingegnera della miniera, propone di scriverlo come $1+m$ chilowattora al chilometro, dove $m$ è un numero che cresce con il carico. Il parametro $m$ è un numero lasciato variabile per descrivere una famiglia di situazioni, e resta distinto dall'incognita: per ogni valore di $m$ si ottiene un'equazione diversa in $x$. L'uguaglianza dei consumi diventa
$$5+2x=11+(1+m)x,\qquad\text{cioè}\qquad(1-m)\,x=6.$$
Prima di dividere per $1-m$ bisogna separare il caso in cui il coefficiente si annulla. Per $m=1$ l'equazione diventa $0=6$, impossibile: i due rover hanno lo stesso consumo al chilometro, le loro rette sono parallele, e il primo, che parte con meno energia, consuma sempre meno. Per $m\neq1$ la soluzione è
$$x=\frac{6}{1-m}.$$
Il dominio del problema aggiunge un'altra condizione. La distanza deve essere positiva, quindi serve $1-m>0$, cioè $m<1$. Per $m>1$ la formula restituisce una distanza negativa, priva di significato nel problema, perché il secondo rover consuma più del primo a ogni distanza. Con $m=0{,}5$, per esempio, il pareggio si sposta a 12 chilometri. La discussione completa di un'equazione con parametro elenca tutti i casi, compreso quello in cui l'equazione perde il suo termine in $x$.

## Equazioni frazionarie {#frazionarie}

Alla miniera, Clelia deve arricchire un carico. Dieci tonnellate di minerale contengono 3 tonnellate di zolfo, e la fonderia chiede un minerale con almeno metà del peso in zolfo. Clelia può aggiungere minerale scelto, quasi zolfo puro. Indicando con $x$ le tonnellate aggiunte, la frazione di zolfo nel carico diventa
$$\frac{3+x}{10+x}=\frac12.$$
Un'equazione con l'incognita al denominatore richiede per prima cosa il dominio: il denominatore deve essere diverso da zero, quindi $x\neq-10$; il problema chiede anche $x\ge0$. Su questo dominio $10+x$ è positivo, e si possono moltiplicare i due membri per $2(10+x)$ senza rischi: $6+2x=10+x$, cioè $x=4$. Il valore è ammesso, e la verifica conferma: $7/14=1/2$. Bastano quattro tonnellate di minerale scelto.

La dispensa del corso propone un esempio simile senza contesto, $(x-1)/(x+2)=2$. Si esclude $x=-2$, si moltiplica per $x+2$, che nel dominio è diverso da zero, e si ottiene $x-1=2x+4$, cioè $x=-5$. Il valore è diverso da $-2$, quindi accettabile, e sostituito dà $-6/(-3)=2$. In un problema fisico un valore negativo potrebbe essere da scartare; in un'equazione senza contesto, con il solo dominio algebrico, è una soluzione legittima.

## Un'equazione dal testo {#testo}

Prima di chiudere la lezione, Ortensia propone un problema da tradurre. Un rover parte dalla colonia con il serbatoio carico al 90% e consuma il 4% della carica per ogni chilometro; un secondo rover parte con l'80% e consuma il 3% al chilometro. Dopo quanti chilometri i due hanno la stessa carica? Livia scrive le due cariche, $90-4x$ e $80-3x$, e l'equazione $90-4x=80-3x$, con soluzione $x=10$. Poi controlla il significato: dopo 10 chilometri entrambi i rover hanno il 50% della carica, un valore sensato. Se la soluzione avesse dato una carica negativa, il problema avrebbe chiesto una situazione impossibile, perché nessun rover viaggia con il serbatoio sotto lo zero. Tradurre un testo in un'equazione richiede di scegliere l'incognita, scrivere le grandezze in funzione di essa, uguagliare ciò che il testo dichiara uguale, e infine confrontare la soluzione con le condizioni del problema.

## Che cosa resta {#bilancio}

Un'equazione è una domanda con un dominio, e la sua risposta è un insieme. Le trasformazioni lecite sono aggiungere la stessa espressione definita e moltiplicare per una quantità sicuramente diversa da zero; dividere per un'espressione che può annullarsi fa perdere soluzioni, ed elevare al quadrato può aggiungerne. Un'equazione lineare ha una soluzione, nessuna o infinite, secondo che il coefficiente dell'incognita sia diverso da zero o nullo. Con un parametro, il caso nullo si separa prima di dividere, e il dominio del problema decide quali soluzioni hanno senso. Il consiglio della colonia, intanto, sceglie il primo rover per le tratte brevi e il secondo per le miniere oltre i sei chilometri.

## Domande di controllo {#controllo}

::: esercizio Identità o equazione [base]
Stabilisci quali fra $2(x+3)=2x+6$, $2(x+3)=2x+5$ e $2x+6=10$ sono identità, quali equazioni impossibili e quali equazioni con una soluzione.
>>> soluzione
La prima, sviluppata, dà $2x+6=2x+6$, vera per ogni $x$: è un'identità. La seconda si riduce a $6=5$, falsa per ogni $x$: è impossibile. La terza ha l'unica soluzione $x=2$. Il controllo si fa riducendo tutto alla forma $ax+b=0$ e guardando il coefficiente $a$ e il termine $b$.
:::

::: esercizio La soluzione perduta [base]
Risolvi $x^2=3x$ senza perdere soluzioni, e spiega che cosa succede a chi divide subito per $x$.
>>> soluzione
Si porta tutto a sinistra e si raccoglie: $x(x-3)=0$, quindi $x=0$ oppure $x=3$. Chi divide per $x$ ottiene $x=3$ e perde $x=0$, perché ha diviso per una quantità che poteva valere zero. La verifica per sostituzione conferma entrambe le soluzioni.
:::

::: esercizio Un parametro [base]
Discuti l'equazione $(k-2)x=4$ al variare del parametro $k$.
>>> soluzione
Per $k=2$ il coefficiente si annulla e l'equazione diventa $0=4$, impossibile. Per $k\neq2$ si divide e si ottiene l'unica soluzione $x=4/(k-2)$, positiva per $k>2$ e negativa per $k<2$. Il caso $k=2$ va separato prima della divisione.
:::

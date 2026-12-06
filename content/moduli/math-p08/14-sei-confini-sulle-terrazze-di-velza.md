---
id: m14
titolo: Sei confini sulle terrazze di Velza
sottotitolo: Sei situazioni in cui gli strumenti del percorso smettono di garantire il risultato; una convergenza soltanto locale, una precisione che nessun metodo supera, un problema che nessun algoritmo rende stabile, un'orbita calcolata che dimentica quella vera, un disegno che non dimostra e una derivata automatica nei punti sbagliati
tipo: limiti
livello: approfondisci
minuti: 45
luogo: raro:travertino
concetti: bacini di attrazione nel piano complesso; arrotondamento e precisione finita; condizionamento; radici multiple; sensibilità alle condizioni iniziali; biforcazioni; numeri duali e derivazione automatica
fonti: Matematica di base, dispensa del corso, argomento avanzato P08 «Iterazioni, stabilità e precisione numerica», paragrafi «Biforcazioni e limiti dell'esplorazione numerica», «Condizionamento: quanto cambia la soluzione se cambia il dato», «Tre radici e una trasformazione del piano complesso» e «Numeri duali: il valore e la sua variazione nello stesso calcolo»; le osservazioni alle terrazze sono di fantasia
---
## Vasche che crescono dai bordi {#terrazze}

Le terrazze di Velza sono otto vasche di travertino a gradini, scese l'una dall'altra lungo un pendio a qualche chilometro dalla colonia {{colonia}}. L'acqua sotterranea, ricca di anidride carbonica, scioglie il calcare in profondità; quando sgorga perde il gas, e il carbonato di calcio si deposita. Il deposito cresce più in fretta sui bordi, dove l'acqua scorre veloce e perde più gas: i bordi si alzano e le vasche restano piene. Benvenuta Lazzarotto porta qui la classe per l'ultimo esame degli strumenti del percorso. Indica un bordo appena più alto degli altri: cresce più in fretta perché è già più alto, e una piccola differenza iniziale si amplifica. In quali situazioni le iterazioni, la precisione e le garanzie studiate smettono di funzionare?

## Primo confine: una garanzia che vale vicino {#locale}

Il metodo di Newton converge quadraticamente vicino a una radice semplice, e per $z^3-1$ la dimostrazione ha delimitato dischi di raggio $\frac14$ attorno alle tre radici in cui la convergenza è sicura. Fuori da quei dischi la situazione cambia. I bacini di attrazione delle tre radici si estendono molto oltre, ma le loro frontiere si intrecciano: vicino a ogni punto di frontiera si trovano punti dei tre bacini, su scale sempre più piccole. Un punto iniziale scelto vicino alla frontiera può portare a una radice qualunque, e un errore minimo nel punto iniziale cambia la radice trovata.

Soravi, studente che viene dal {{villaggio}}, chiede se esista un punto iniziale sempre buono. Benvenuta risponde che per un polinomio generico nessun singolo punto garantisce la convergenza a una radice, e che esistono punti da cui Newton cicla, come lo zero per $x^3-2x+2$. Per trovare tutte le radici servono insiemi di punti iniziali scelti con un'analisi dei bacini: la garanzia locale non diventa globale da sola.

## Secondo confine: la precisione dell'aritmetica {#precisione}

Con un calcolatore che conserva circa sedici cifre decimali, come la maggior parte dei calcolatori della colonia, nessun metodo fornisce un risultato con diciassette cifre corrette. Romualdo Pezzimenti, che accompagna la classe, mostra Newton per la radice di 2: gli errori scendono da $10^{-1}$ a $10^{-3}$, poi a $10^{-6}$, poi a $10^{-12}$, e al passo successivo dovrebbero arrivare a $10^{-24}$; invece si fermano intorno a $10^{-16}$, e gli iterati successivi oscillano nell'ultima cifra. La convergenza quadratica descrive l'algoritmo esatto e smette di valere quando l'errore raggiunge la risoluzione delle operazioni.

Lo stesso confine tocca i criteri di arresto. Un programma che chiede una differenza fra iterati inferiore a $10^{-20}$ non si fermerà mai, perché due numeri distinti rappresentabili vicino a 1 differiscono almeno di circa $10^{-16}$. Una tolleranza va scelta in rapporto alla precisione dell'aritmetica e alla scala della soluzione.

## Terzo confine: un problema che amplifica {#condizionamento}

Il condizionamento appartiene al problema. Per la radice doppia di $x^2-2x+1$, una perturbazione di $10^{-16}$ nel termine noto, inevitabile in un calcolatore, sposta le radici di circa $10^{-8}$: metà delle cifre si perde prima di qualunque algoritmo. James Wilkinson mostrò alla fine degli anni Cinquanta che anche le radici semplici e ben separate di un polinomio di grado venti, gli interi da 1 a 20, possono spostarsi enormemente per una perturbazione minima di uno dei coefficienti. Un algoritmo stabile all'indietro restituisce la soluzione esatta di un problema vicino; se il problema è mal condizionato, quella soluzione può essere lontana dalla soluzione cercata.

Benvenuta indica il rimedio possibile: riformulare il problema. Se le radici di un polinomio servono per descrivere una grandezza fisica, a volte conviene lavorare con i dati originali, per esempio con una matrice, invece che con i coefficienti, che possono essere molto più sensibili.

## Quarto confine: un'orbita calcolata che dimentica {#caos}

Per la mappa logistica con $r=4$ la formula $x_n=\sin^2(2^n\theta_0)$ mostra che ogni passo raddoppia l'angolo, e in termini di cifre binarie sposta di un posto la rappresentazione dell'angolo. Un calcolatore che conserva circa 53 cifre binarie perde una cifra a ogni passo: dopo una cinquantina di iterazioni l'orbita calcolata non ha più alcuna cifra in comune con l'orbita vera che parte dallo stesso numero. Romualdo lo verifica calcolando la stessa orbita con due precisioni diverse: le due sequenze restano vicine per una cinquantina di passi e poi si separano del tutto.

Soravi chiede se allora le simulazioni di sistemi caotici siano inutili. Benvenuta distingue: l'orbita calcolata è sbagliata come previsione punto per punto, ma per molti sistemi caotici resta vicina a qualche orbita vera con un punto iniziale leggermente diverso, e le proprietà medie, come la frazione di tempo trascorsa in un intervallo, possono essere calcolate in modo affidabile. Dimostrare queste proprietà richiede teoremi che vanno oltre il percorso.

## Quinto confine: un disegno che non dimostra {#disegni}

Il diagramma di biforcazione della logistica si costruisce con un numero finito di parametri, un numero finito di iterazioni e punti di dimensione finita. Un ciclo di periodo 64 e un'orbita senza periodo producono nel disegno la stessa nuvola di punti; un transitorio lungo può sembrare un comportamento definitivo. Lo stesso vale per le figure dei bacini di Newton: una griglia di punti colorati suggerisce le frontiere, ma non le risolve, e un punto non classificato può convergere lentamente, finire su una singolarità o appartenere a un ciclo.

Benvenuta fissa la regola: le figure servono a formulare domande, e le risposte richiedono argomenti. La nascita del ciclo di periodo due della logistica è dimostrata dall'algebra del moltiplicatore; la periodicità osservata a $r=3{,}83$ richiede un controllo esplicito per diventare un teorema.

## Sesto confine: derivate nei punti sbagliati {#derivate}

I numeri duali calcolano la derivata della funzione che il programma esegue. Se il programma contiene $|x|$ e viene valutato in zero, manca una derivata da trasportare, e il risultato dipende da come è stata programmata la funzione valore assoluto. Se il programma sceglie un ramo con una condizione, la derivata del ramo eseguito ignora il salto che può esserci sul confine. Se un ciclo si ferma quando la differenza fra iterati scende sotto una tolleranza, il numero di passi cambia a salti al variare dei dati, e la funzione calcolata può essere discontinua anche quando la soluzione esatta è regolare.

Romualdo cita un esempio: derivando automaticamente un programma che risolve un'equazione con dieci passi di Newton si ottiene la derivata dei dieci passi, che vicino alla soluzione approssima bene la derivata della soluzione, ma può differirne molto se i passi non sono ancora arrivati vicino alla radice. Derivare l'algoritmo e derivare la soluzione sono operazioni diverse.

## Che cosa resta {#bilancio}

I sei confini indicano che cosa controllare prima di fidarsi di un numero: se il punto iniziale cade dove la garanzia vale, se la precisione richiesta è compatibile con l'aritmetica, se il problema stesso amplifica gli errori, se la previsione supera l'orizzonte permesso dalla sensibilità, se una figura viene usata come prova, se la derivata calcolata corrisponde alla funzione che interessa. Ogni confine ha una via d'uscita parziale: insiemi di punti iniziali, tolleranze adeguate, riformulazioni, proprietà medie, dimostrazioni, controlli sui rami e sul numero di passi.

## Domande di controllo {#controllo}

::: esercizio Una tolleranza impossibile [base]
Un programma con circa sedici cifre significative cerca una radice vicina a 1000 e si ferma quando due iterati differiscono meno di $10^{-15}$. Perché può non fermarsi mai?
>>> soluzione
Vicino a 1000 due numeri rappresentabili distinti differiscono di circa $1000\cdot10^{-16}=10^{-13}$, più della tolleranza: la tolleranza va scelta relativa alla scala della soluzione.
:::

::: esercizio L'orizzonte della logistica [base]
Con un'aritmetica a 24 cifre binarie, dopo quante iterazioni di $x\mapsto4x(1-x)$ l'orbita calcolata perde ogni cifra corretta?
>>> soluzione
Si perde circa una cifra binaria per iterazione: dopo circa 24 iterazioni.
:::

::: esercizio La radice doppia perturbata [medio]
Di quanto si separano le radici di $x^2-2x+1-\delta$ per $\delta=10^{-12}$? Quante cifre della radice si perdono rispetto alla precisione del dato?
>>> soluzione
Le radici sono $1\pm\sqrt\delta=1\pm10^{-6}$, separate di $2\cdot10^{-6}$. Una perturbazione alla dodicesima cifra sposta la radice alla sesta: si perde metà delle cifre.
:::

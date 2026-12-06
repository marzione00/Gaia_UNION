---
id: m17
titolo: Le parole delle iterazioni
sottotitolo: Glossario ragionato dei termini incontrati nei moduli del pianeta, dall'orbita alla derivazione automatica, con il significato di ogni termine, un esempio preso dai luoghi visitati e l'equivoco più frequente
tipo: glossario
livello: base
minuti: 25
luogo: base
concetti: orbite e punti fissi; costruzione a ragnatela; contrazioni e stime dell'errore; mappa logistica; stabilità e derivata nel punto fisso; cicli e moltiplicatore; biforcazioni; sensibilità alle condizioni iniziali; residuo ed errore in avanti; condizionamento; radici multiple; cancellazione numerica; arrotondamento e precisione finita; metodo di Newton e convergenza quadratica; intervalli certificati; stabilità all'indietro; bacini di attrazione nel piano complesso; numeri duali e derivazione automatica
fonti: Matematica di base, dispensa del corso, argomento avanzato P08 «Iterazioni, stabilità e precisione numerica», paragrafi da «Orbite, punti fissi e costruzione a ragnatela» a «Numeri duali: il valore e la sua variazione nello stesso calcolo»
---
Alla fine del percorso Soravi, studente che viene dal {{villaggio}}, ha proposto di raccogliere in un elenco i termini che la classe aveva usato più spesso, perché i compagni arrivati dopo potessero ritrovarli. Con Benvenuta Lazzarotto ha scritto trenta voci per la scuola della colonia {{colonia}}. Accanto alla definizione, ogni voce indica un luogo del pianeta in cui il termine è servito e l'errore in cui è più facile cadere.

## Come sono ordinate le voci {#ordine}

Le voci formano cinque gruppi di sei. Si parte dalle parole che descrivono una funzione ripetuta e i suoi punti fissi; seguono quelle della stabilità e dei comportamenti che cambiano al variare di un parametro, poi quelle che misurano gli errori e la sensibilità dei problemi. Il quarto gruppo riguarda l'aritmetica con un numero limitato di cifre, il quinto il metodo di Newton, i suoi bacini e le derivate calcolate dai programmi. Chi legge un gruppo trova già spiegati, nei gruppi precedenti, i termini di cui ha bisogno.

## Funzioni ripetute {#iterazioni}

**Orbita.** La successione $x_0$, $f(x_0)$, $f(f(x_0))$ e così via, ottenuta ripetendo una funzione a partire da un valore iniziale. La concentrazione della vasca dei bioreattori, $0$, $\frac23$, $\frac89$, ne è un esempio. La funzione deve mandare il proprio dominio in sé stesso, altrimenti l'orbita si interrompe.

**Punto fisso.** Un valore $p$ con $f(p)=p$, da cui l'orbita non si muove. Per la vasca è la concentrazione 1. Un punto fisso può attirare le orbite vicine oppure respingerle: l'esistenza da sola non dice nulla sulla stabilità.

**Costruzione a ragnatela.** Il disegno che alterna segmenti verticali fino al grafico e orizzontali fino alla bisettrice, e fa leggere l'orbita sul piano. Le intersezioni del grafico con la bisettrice sono i punti fissi. Il disegno suggerisce il comportamento e non sostituisce una dimostrazione.

**Ciclo.** Un insieme di punti visitati a turno da un'orbita che ritorna al punto di partenza dopo $k$ passi. Gli impollinatori delle serre di Vapa, con fertilità 3,2, alternano due valori. La scrittura $f^k$ indica la funzione ripetuta $k$ volte, mentre $[f(x)]^k$ è una potenza.

**Contrazione.** Una funzione che manda un intervallo chiuso in sé stesso e avvicina due punti qualunque almeno di un fattore fisso $q<1$. Ha un unico punto fisso, raggiunto da ogni orbita. La mappa stesa sotto l'arco di Besa, in scala 1 a 500, è una contrazione con $q=1/500$.

**Stima a posteriori.** La disuguaglianza $|x_n-p|\le\frac q{1-q}|x_n-x_{n-1}|$, che trasforma la differenza fra due iterati in una garanzia sull'errore. Per il termometro della stazione Elsol, con $q=0{,}8$, moltiplica la differenza per 4. Senza conoscere $q$, due iterati vicini non garantiscono nulla.

## Stabilità e comportamenti {#dinamica}

**Punto fisso attrattivo.** Un punto fisso verso cui convergono tutte le orbite che partono abbastanza vicino. Per una funzione derivabile lo è se $|f'(p)|<1$, ed è repulsivo se $|f'(p)|>1$. Il masso di Corcor, che torna al suo posto dopo piccole spinte, ne è un'immagine; una spinta grande esce dal raggio della garanzia.

**Moltiplicatore.** Il prodotto delle derivate nei punti di un ciclo, che misura come cambia una piccola perturbazione dopo un giro completo. Per il ciclo di periodo due della logistica vale $4+2r-r^2$, e con $r=3{,}2$ vale $0{,}16$. Un moltiplicatore nullo indica un'attrazione molto forte, senza garantire che ogni orbita raggiunga subito il ciclo.

**Mappa logistica.** La funzione $f_r(x)=rx(1-x)$ su $[0,1]$, con $0\le r\le4$, usata per gli impollinatori e per il fungo delle serre di Solse. Mostra equilibri, cicli e comportamenti irregolari al variare di $r$. È un modello molto semplificato, e la sua validità per una popolazione reale va controllata con i dati.

**Biforcazione.** Il cambiamento qualitativo del comportamento delle orbite quando un parametro supera una soglia. A $r=3$ il punto fisso positivo della logistica diventa repulsivo e nasce un ciclo di periodo due. Le pompe della miniera Riri hanno mostrato una biforcazione simile al crescere del fattore di correzione.

**Diagramma di biforcazione.** La figura che riporta, sopra ciascun valore del parametro, i punti di una lunga orbita dopo aver scartato il tratto iniziale. Rende visibili i raddoppi di periodo e le finestre periodiche. Punti sovrapposti non distinguono un periodo lungo da un comportamento senza periodo.

**Sensibilità alle condizioni iniziali.** La proprietà per cui orbite che partono vicine si separano rapidamente. Per la logistica con $r=4$ la distanza raddoppia in media a ogni passo, e un errore di un milionesimo diventa grande come l'intervallo dopo una ventina di generazioni. Ogni cifra in più nei dati allunga di poco l'orizzonte della previsione.

## Errori e sensibilità {#errori}

**Residuo.** Il valore $f(\tilde x)$ della funzione in un'approssimazione $\tilde x$ di una radice. Misura quanto l'equazione è lontana dall'essere soddisfatta. Dipende dalla scala in cui l'equazione è scritta: moltiplicando l'equazione per una costante, il residuo cambia e la radice resta la stessa.

**Errore in avanti.** La distanza $\tilde x-\alpha$ fra l'approssimazione e la soluzione. Si ricava dal residuo dividendo per un limite inferiore della pendenza, come per l'equazione di Keplero dell'osservatorio Arca. Un residuo piccolo con una pendenza piccola può nascondere un errore grande.

**Condizionamento.** La sensibilità della soluzione di un problema alle variazioni dei dati, indipendente dall'algoritmo usato. La temperatura di ebollizione della sorgente Corda è ben condizionata rispetto alla pressione, mentre il problema rovesciato amplifica gli errori di più di tredici volte.

**Numero di condizionamento.** Un numero che limita l'amplificazione relativa degli errori; per una matrice invertibile è il rapporto fra il valore singolare massimo e il minimo. Nella discesa del gradiente il rapporto fra curvature fissa il numero dei passi. Un numero grande indica un problema sensibile, anche con una matrice invertibile.

**Radice multipla.** Una radice in cui si annulla anche la derivata, come 1 per $(x-1)^2$. È molto sensibile alle perturbazioni: un cambiamento di $10^{-8}$ nel termine noto sposta le radici di $10^{-4}$ o le porta fuori dai numeri reali. Newton vi converge soltanto linearmente.

**Stabilità all'indietro.** La proprietà di un procedimento il cui risultato è la soluzione esatta di un problema con dati vicini a quelli assegnati. Per la radice quadrata, $\tilde x$ è la radice esatta di $\tilde x^2$. Un algoritmo stabile non elimina la sensibilità di un problema mal condizionato.

## Aritmetica con poche cifre {#aritmetica}

**Arrotondamento.** La sostituzione di un numero con il più vicino fra quelli rappresentabili dal calcolatore. Con sei cifre significative, 10000,00005 diventa 10000,0. Il troncamento, che scarta le cifre senza arrotondare, introduce un errore sempre nello stesso verso, che si accumula.

**Cancellazione.** La perdita di cifre significative nella sottrazione di due numeri quasi uguali, che amplifica gli errori già presenti nei termini. Il bilancio netto della foresta dell'avamposto Verlo, differenza di due flussi grandi, ne è un esempio. La sottrazione in sé è esatta: il problema sta nei dati arrotondati.

**Errore di troncamento.** L'errore dovuto all'aver sostituito un procedimento infinito o un limite con un calcolo finito, come il rapporto incrementale al posto della derivata. Diminuisce con il passo $h$, mentre l'errore di arrotondamento cresce: rendere $h$ sempre più piccolo peggiora il risultato oltre un certo punto.

**Precisione finita.** Il numero limitato di cifre con cui un calcolatore rappresenta i numeri, che fissa un limite sotto il quale l'errore non scende. Con quattro cifre, Newton per la radice cubica del galleggiante della miniera Marri si ferma a 0,8420. Una tolleranza più piccola della precisione non viene mai raggiunta.

**Intervallo certificato.** Un intervallo di cui si dimostra che contiene la soluzione, come $[\frac{816}{577},\frac{577}{408}]$ per $\sqrt2$. In un calcolo arrotondato l'estremo inferiore va arrotondato verso il basso e quello superiore verso l'alto. Le cifre stabili sullo schermo, prese da sole, mancano di ogni valore di certificato.

**Bisezione.** Il procedimento che dimezza a ogni passo un intervallo agli estremi del quale una funzione continua ha segni opposti. Guadagna una cifra binaria per passo e certifica sempre il risultato. È lento rispetto a Newton, ma la sua garanzia non dipende dal punto di partenza.

## Newton e derivate {#newton}

**Metodo di Newton.** L'iterazione $x_{n+1}=x_n-f(x_n)/f'(x_n)$, che sostituisce il grafico con la tangente. Ha la propria dinamica: può convergere, ciclare, come per $x^3-2x+2$ partendo da zero, o allontanarsi. Una derivata diversa da zero rende il passo definito, ma la convergenza richiede altre ipotesi.

**Convergenza quadratica.** Il comportamento in cui l'errore successivo è proporzionale al quadrato del precedente, e le cifre corrette circa raddoppiano a ogni passo. È quella di Newton vicino a una radice semplice. Vale finché l'errore resta sopra la precisione del calcolatore.

**Convergenza lineare.** Il comportamento in cui l'errore si moltiplica a ogni passo per un fattore fisso minore di 1, come per la cometa dell'osservatorio Arca con il procedimento di punto fisso. Il fattore effettivo è la pendenza vicino alla soluzione, spesso più piccola del fattore usato nelle stime.

**Bacino di attrazione.** L'insieme dei punti iniziali le cui orbite convergono a un dato punto fisso. Per Newton su $z^3-1$ i bacini delle tre radici hanno frontiere intrecciate su ogni scala. Le figure al calcolatore li suggeriscono; le garanzie vengono da dischi dimostrati, come quelli di raggio $\frac14$.

**Numero duale.** Un'espressione $a+b\epsilon$ con $\epsilon^2=0$. Il coefficiente di $\epsilon$ nel prodotto di due duali segue la regola del prodotto delle derivate. Il simbolo $\epsilon$ è privo di inverso, e un duale è invertibile soltanto se $a\ne0$.

**Derivazione automatica.** Il calcolo delle derivate di una funzione eseguito dal programma stesso, operazione per operazione: in avanti con i numeri duali, come nel software della sonda Duver, oppure all'indietro, come nell'addestramento delle reti neurali. Evita la scelta del passo del rapporto incrementale; nei rami condizionali e nei punti non derivabili richiede attenzione.

## Per verificare le voci {#verifica}

::: esercizio Residuo o errore [base]
Per l'equazione $0{,}001(x-5)=0$ e l'approssimazione $\tilde x=5{,}4$, calcola il residuo e l'errore in avanti. Quale voce spiega la differenza?
>>> soluzione
Il residuo è $0{,}001\cdot0{,}4=0{,}0004$, l'errore in avanti è $0{,}4$. La voce sul residuo: dipende dalla scala, e va diviso per la pendenza $0{,}001$ per ottenere l'errore.
:::

::: esercizio Attrattivo o repulsivo [base]
La funzione $f(x)=x^2$ ha punti fissi 0 e 1. Quale dei due è attrattivo? Usa la voce sul punto fisso attrattivo.
>>> soluzione
$f'(x)=2x$: in 0 vale 0, e il punto è attrattivo; in 1 vale 2, e il punto è repulsivo.
:::
